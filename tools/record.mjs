#!/usr/bin/env node
// Record a flow to MP4 with headless Chrome (no npm packages: Chrome DevTools Protocol over WebSocket + ffmpeg).
//   node tools/record.mjs flows/claude-schedule.json out.mp4 [--port 8765] [--fps 30] [--tail 1200] [--bg URL]
// Needs: a local web server on the repo root (python3 -m http.server 8765), google-chrome/chromium, ffmpeg.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(`--${k}`); return i >= 0 ? argv.splice(i, 2)[1] : d; };
const port = opt('port', '8765'), fps = Number(opt('fps', '30')), tail = Number(opt('tail', '1200')), bg = opt('bg', '');
const [flow, out = 'flow.mp4'] = argv;
if (!flow) { console.error('usage: node tools/record.mjs flows/x.json out.mp4'); process.exit(1); }

const chromeBin = ['google-chrome', 'chromium', 'chromium-browser'].find((b) => spawnSync('which', [b]).status === 0);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sk-rec-'));
const frames = path.join(tmp, 'frames'); fs.mkdirSync(frames);
const chrome = spawn(chromeBin, ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=0', `--user-data-dir=${tmp}/profile`, '--window-size=1920,1080', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wsUrl = await new Promise((res, rej) => { let buf = ''; chrome.stderr.on('data', (d) => { buf += d; const m = buf.match(/ws:\/\/\S+/); if (m) res(m[0]); }); setTimeout(() => rej(new Error('Chrome did not start')), 15000); });

const ws = new WebSocket(wsUrl); await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(), handlers = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); } else handlers.forEach((h) => h(m)); });
const send = (method, params = {}, sessionId) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });

const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
const S = (m, p) => send(m, p, sessionId);
await S('Page.enable'); await S('Runtime.enable');
await S('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
const url = `http://127.0.0.1:${port}/play.html?flow=${encodeURIComponent(flow)}&autoplay=0${bg ? `&bg=${encodeURIComponent(bg)}` : ''}`;
await S('Page.navigate', { url });
const evalJs = async (expr) => (await S('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value;
const waitFor = async (expr, ms = 120000) => { const t0 = Date.now(); for (;;) { const v = await evalJs(expr); if (v) return v; if (Date.now() - t0 > ms) throw new Error(`timeout waiting for ${expr}`); await new Promise((r) => setTimeout(r, 100)); } };
await waitFor("window.__sk && (window.__sk.state==='ready' || window.__sk.error) && document.fonts.status==='loaded'");
const startErr = await evalJs('window.__sk.error'); if (startErr) throw new Error(startErr);

const list = [];
handlers.push((m) => {
  if (m.method !== 'Page.screencastFrame' || m.sessionId !== sessionId) return;
  const f = path.join(frames, `${String(list.length).padStart(6, '0')}.jpg`);
  fs.writeFileSync(f, Buffer.from(m.params.data, 'base64')); list.push({ f, t: m.params.metadata.timestamp });
  S('Page.screencastFrameAck', { sessionId: m.params.sessionId }).catch(() => {});
});
await S('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080 });
await new Promise((r) => setTimeout(r, 400));
await evalJs('window.__skRun()');
const result = await waitFor("window.__sk && (window.__sk.state==='done' || window.__sk.error) && window.__sk", 600000);
await new Promise((r) => setTimeout(r, tail));
await S('Page.stopScreencast');
if (result.error) console.error('Flow error:', result.error);

const endT = Date.now() / 1000; let txt = 'ffconcat version 1.0\n';
list.forEach((x, i) => { const next = i + 1 < list.length ? list[i + 1].t : Math.max(x.t + tail / 1000, endT); txt += `file '${x.f}'\nduration ${Math.max(0.001, next - x.t).toFixed(4)}\n`; });
if (list.length) txt += `file '${list[list.length - 1].f}'\n`;
fs.writeFileSync(path.join(tmp, 'list.txt'), txt);
const ff = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'), '-vf', `fps=${fps},format=yuv420p`, '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', out], { stdio: 'inherit' });
ws.close(); chrome.kill();
fs.rmSync(tmp, { recursive: true, force: true });
if (ff.status !== 0) process.exit(ff.status || 1);
console.log(`${out}  (${list.length} frames${result.error ? ', flow had an error' : ''})`);
