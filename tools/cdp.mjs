// Minimal Chrome DevTools Protocol helper (no npm packages): start headless Chrome, open a page, evaluate, screenshot.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';

export async function launch({ width = 1920, height = 1080 } = {}) {
  const bin = ['google-chrome', 'chromium', 'chromium-browser'].find((b) => spawnSync('which', [b]).status === 0);
  if (!bin) throw new Error('Chrome/Chromium not found');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sk-cdp-'));
  const chrome = spawn(bin, ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=0', `--user-data-dir=${tmp}/profile`, `--window-size=${width},${height}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const wsUrl = await new Promise((res, rej) => { let buf = ''; chrome.stderr.on('data', (d) => { buf += d; const m = buf.match(/ws:\/\/\S+/); if (m) res(m[0]); }); setTimeout(() => rej(new Error('Chrome did not start')), 15000); });
  const ws = new WebSocket(wsUrl); await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0; const pending = new Map(), handlers = [];
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); } else handlers.forEach((h) => h(m)); });
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const S = (m, p) => send(m, p, sessionId);
  await S('Page.enable'); await S('Runtime.enable');
  await S('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  const evalJs = async (expr) => { const r = await S('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const waitFor = async (expr, ms = 120000) => { const t0 = Date.now(); for (;;) { const v = await evalJs(expr); if (v) return v; if (Date.now() - t0 > ms) throw new Error(`timeout waiting for ${expr}`); await new Promise((r) => setTimeout(r, 50)); } };
  const goto = async (url) => { await S('Page.navigate', { url }); };
  const screenshot = async (file, format = 'png', quality) => { const r = await S('Page.captureScreenshot', { format, quality, captureBeyondViewport: false }); const buf = Buffer.from(r.data, 'base64'); if (file) fs.writeFileSync(file, buf); return buf; };
  const close = () => { try { ws.close(); } catch {} chrome.kill(); fs.rmSync(tmp, { recursive: true, force: true }); };
  return { S, sessionId, handlers, evalJs, waitFor, goto, screenshot, close, tmp };
}
