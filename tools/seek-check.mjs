#!/usr/bin/env node
// Seek-mode check: for each flow, compare the virtual-clock duration with real-time playback, and seek stills against
// real-time screenshots at the same moments.
//   node tools/seek-check.mjs [flows/x.json ...] [--port 8765] [--out dir] [--times 0.3,0.5,0.8]
// Writes <out>/<flow>-<t>-seek.png and -real.png pairs plus a report.json.
import fs from 'node:fs'; import path from 'node:path';
import { launch } from './cdp.mjs';
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(`--${k}`); return i >= 0 ? argv.splice(i, 2)[1] : d; };
const port = opt('port', '8765'), out = opt('out', 'out/seek-check'), fracs = opt('times', '0.25,0.5,0.75').split(',').map(Number);
let flows = argv.length ? argv : JSON.parse(fs.readFileSync('flows/index.json', 'utf8')).map((f) => f.file);
fs.mkdirSync(out, { recursive: true });
const base = `http://127.0.0.1:${port}/play.html`;
const report = [];
const b = await launch();
try {
  for (const flow of flows) {
    const name = path.basename(flow, '.json'); const row = { flow };
    try {
      // 1) seek mode: duration + per-step timing + timing of a seek
      await b.goto(`${base}?flow=${encodeURIComponent(flow)}&t=0`);
      await b.waitFor("window.__sk && (window.__sk.state==='ready' || window.__sk.error)");
      const sk = await b.evalJs('window.__sk'); if (sk.error) throw new Error(sk.error);
      row.duration = sk.duration;
      const t0 = Date.now(); for (const f of [0.1, 0.5, 0.9, 0.3]) await b.evalJs(`window.__skSeek(${sk.duration * f})`); row.msPerSeek = Math.round((Date.now() - t0) / 4);
      // backwards/forwards scrub must leave no leftovers: seek to end, then to t, compare with a fresh seek to t
      const times = fracs.map((f) => +(sk.duration * f).toFixed(3));
      row.seekShots = [];
      for (const t of times) { await b.evalJs(`window.__skSeek(${t})`); const file = `${out}/${name}-${t}-seek.png`; await b.screenshot(file); row.seekShots.push(file); }
      await b.evalJs(`window.__skSeek(${sk.duration})`); await b.evalJs(`window.__skSeek(${times[0]})`);
      const again = await b.screenshot(); row.scrubSame = Buffer.compare(again, fs.readFileSync(row.seekShots[0])) === 0;
      // 2) real time: play once, screenshot at the same moments (measured from run start), measure the real duration
      await b.goto(`${base}?flow=${encodeURIComponent(flow)}&autoplay=0`);
      await b.waitFor("window.__sk && window.__sk.state==='ready' && document.fonts.status==='loaded'");
      await b.evalJs('window.__skRun()'); const start = Date.now();
      row.realShots = [];
      for (const t of times) { const wait = start + t * 1000 - Date.now(); if (wait > 0) await new Promise((r) => setTimeout(r, wait)); const file = `${out}/${name}-${t}-real.png`; row.realShots.push({ file, late: Date.now() - start - t * 1000 }); await b.screenshot(file); }
      await b.waitFor("window.__sk.state==='done' || window.__sk.error", 300000);
      row.realDuration = (Date.now() - start) / 1000;
    } catch (e) { row.error = e.message; }
    report.push(row);
    console.log(`${name.padEnd(22)} ${row.error ? 'ERROR ' + row.error : `seek ${row.duration?.toFixed(2)}s  real ${row.realDuration?.toFixed(2)}s  ${row.msPerSeek}ms/seek  scrub-clean:${row.scrubSame}`}`);
  }
} finally { b.close(); }
fs.writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 2));
