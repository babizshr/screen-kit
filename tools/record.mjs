#!/usr/bin/env node
// Record a flow to MP4 (Chrome + ffmpeg, no npm packages).
//   node tools/record.mjs flows/claude-schedule.json out.mp4 [--exact] [--fps 30] [--tail 1200] [--bg URL] [--port 8765]
// Default (real time): plays the flow live and captures the screen (Chrome screencast), like a screen recording.
// --exact (seek mode): draws every frame from time alone (t = i / fps). No dropped frames, same result on any machine.
// Needs a local web server on the repo root: python3 -m http.server 8765
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';
import { launch } from './cdp.mjs';

const argv = process.argv.slice(2);
const flag = (k) => { const i = argv.indexOf(`--${k}`); if (i < 0) return false; argv.splice(i, 1); return true; };
const opt = (k, d) => { const i = argv.indexOf(`--${k}`); return i >= 0 ? argv.splice(i, 2)[1] : d; };
const exact = flag('exact');
const port = opt('port', '8765'), fps = Number(opt('fps', '30')), tail = Number(opt('tail', '1200')), bg = opt('bg', '');
const [flow, out = 'flow.mp4'] = argv;
if (!flow) { console.error('usage: node tools/record.mjs flows/x.json out.mp4 [--exact]'); process.exit(1); }
const base = `http://127.0.0.1:${port}/play.html?flow=${encodeURIComponent(flow)}${bg ? `&bg=${encodeURIComponent(bg)}` : ''}`;

const b = await launch();
try {
  if (exact) {
    await b.goto(`${base}&t=0`);
    await b.waitFor("window.__sk && (window.__sk.state==='ready' || window.__sk.error)");
    const sk = await b.evalJs('window.__sk'); if (sk.error) throw new Error(sk.error);
    const total = sk.duration + tail / 1000, n = Math.round(total * fps);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-vf', 'format=yuv420p', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', '-r', String(fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((res) => ff.on('close', res));
    const t0 = Date.now();
    for (let i = 0; i < n; i++) {
      await b.evalJs(`window.__skSeek(${Math.min(i / fps, sk.duration)})`);
      const jpg = await b.screenshot(null, 'jpeg', 95);
      if (!ff.stdin.write(jpg)) await new Promise((r) => ff.stdin.once('drain', r));
      if (i % fps === 0) process.stderr.write(`\r${(i / fps).toFixed(0)}/${total.toFixed(0)} s`);
    }
    ff.stdin.end(); const code = await done; process.stderr.write('\n');
    if (code !== 0) throw new Error(`ffmpeg exited ${code}`);
    console.log(`${out}  (${n} frames, ${(n / fps).toFixed(2)} s, exact, rendered in ${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  } else {
    const frames = path.join(b.tmp, 'frames'); fs.mkdirSync(frames);
    await b.goto(`${base}&autoplay=0`);
    await b.waitFor("window.__sk && (window.__sk.state==='ready' || window.__sk.error) && document.fonts.status==='loaded'");
    const startErr = await b.evalJs('window.__sk.error'); if (startErr) throw new Error(startErr);
    const list = [];
    b.handlers.push((m) => {
      if (m.method !== 'Page.screencastFrame' || m.sessionId !== b.sessionId) return;
      const f = path.join(frames, `${String(list.length).padStart(6, '0')}.jpg`);
      fs.writeFileSync(f, Buffer.from(m.params.data, 'base64')); list.push({ f, t: m.params.metadata.timestamp });
      b.S('Page.screencastFrameAck', { sessionId: m.params.sessionId }).catch(() => {});
    });
    await b.S('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080 });
    await new Promise((r) => setTimeout(r, 400));
    await b.evalJs('window.__skRun()');
    const result = await b.waitFor("window.__sk && (window.__sk.state==='done' || window.__sk.error) && window.__sk", 600000);
    await new Promise((r) => setTimeout(r, tail));
    await b.S('Page.stopScreencast');
    if (result.error) console.error('Flow error:', result.error);
    const endT = Date.now() / 1000; let txt = 'ffconcat version 1.0\n';
    list.forEach((x, i) => { const next = i + 1 < list.length ? list[i + 1].t : Math.max(x.t + tail / 1000, endT); txt += `file '${x.f}'\nduration ${Math.max(0.001, next - x.t).toFixed(4)}\n`; });
    if (list.length) txt += `file '${list[list.length - 1].f}'\n`;
    fs.writeFileSync(path.join(b.tmp, 'list.txt'), txt);
    const ff = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(b.tmp, 'list.txt'), '-vf', `fps=${fps},format=yuv420p`, '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', out], { stdio: 'inherit' });
    if (ff.status !== 0) throw new Error('ffmpeg failed');
    console.log(`${out}  (${list.length} frames, real time${result.error ? ', flow had an error' : ''})`);
  }
} finally { b.close(); }
