#!/usr/bin/env node
// Make a HyperFrames scene from a ScreenKit flow (seek mode).
//   node tools/hf-scene.mjs <hyperframes-project> flows/claude-schedule.json [--id claude] [--port 8765]
// 1. Copies ScreenKit (dist bundle, styles, fonts, assets) into <project>/assets/screenkit/ and adds the script tag to index.html.
//    Run tools/build.sh first if src/ changed.
// 2. Writes <project>/compositions/<id>.html: the stage, the flow inline (no fetch at render time), the timeline.
// 3. Prints the host <div> to paste into index.html, the flow duration and each step's start time (for captions, zooms, VO).
// Needs a local web server on the ScreenKit repo root (python3 -m http.server 8765) to measure the flow's timing.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { launch } from './cdp.mjs';

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(`--${k}`); return i >= 0 ? argv.splice(i, 2)[1] : d; };
const port = opt('port', '8765');
const [project, flowPath] = argv;
if (!project || !flowPath) { console.error('usage: node tools/hf-scene.mjs <hyperframes-project> flows/x.json [--id name]'); process.exit(1); }
const id = opt('id', path.basename(flowPath, '.json').replace(/[^a-z0-9-]/gi, '-'));
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dest = path.join(project, 'assets', 'screenkit');

// 1. sync
fs.rmSync(dest, { recursive: true, force: true });
for (const d of ['dist', 'styles', 'fonts', 'assets']) fs.cpSync(path.join(repo, d), path.join(dest, d), { recursive: true, filter: (p) => !p.includes(`${path.sep}local`) });

// timing from the real engine
const b = await launch();
let sk;
try {
  await b.goto(`http://127.0.0.1:${port}/play.html?flow=${encodeURIComponent(flowPath)}&t=0`);
  await b.waitFor("window.__sk && (window.__sk.state==='ready' || window.__sk.error)");
  sk = await b.evalJs('window.__sk'); if (sk.error) throw new Error(sk.error);
} finally { b.close(); }
const flow = JSON.parse(fs.readFileSync(path.join(repo, flowPath), 'utf8'));
const dur = Math.ceil(sk.duration * 30 + 1) / 30; // whole frames, plus one held frame

// 2. composition
fs.mkdirSync(path.join(project, 'compositions'), { recursive: true });
const json = JSON.stringify(flow).replace(/</g, '\\u003c');
fs.writeFileSync(path.join(project, 'compositions', `${id}.html`), `<template>
  <link rel="stylesheet" href="assets/screenkit/styles/screenkit.css" />
  <style>
    #${id} { position: absolute; inset: 0; }
    #${id}-stage { position: absolute; inset: 0; }
  </style>
  <div id="${id}" data-composition-id="${id}" data-width="1920" data-height="1080">
    <div id="${id}-stage" class="clip" data-start="0" data-duration="${dur.toFixed(3)}" data-track-index="0"></div>
  </div>
  <script type="application/json" id="${id}-flow">${json}</script>
  <script>
    // ScreenKit flow "${flow.title || id}" in seek mode: every frame is drawn from the timeline time.
    // window.ScreenKit comes from assets/screenkit/dist/screenkit.iife.js, loaded in index.html's <head>.
    (async () => {
      const flow = JSON.parse(document.getElementById("${id}-flow").textContent);
      const { tl } = await ScreenKit.screenkitTimeline(document.getElementById("${id}-stage"), flow, { gsap, base: "assets/screenkit/" });
      window.__timelines["${id}"] = tl; // registered last, after the async build
    })();
  </script>
</template>
`);

// index.html needs the ScreenKit script once, in <head> (classic script: HyperFrames' sandboxed preview blocks ES modules)
const indexPath = path.join(project, 'index.html');
const tag = '<script src="assets/screenkit/dist/screenkit.iife.js"></script>';
if (fs.existsSync(indexPath)) {
  const html = fs.readFileSync(indexPath, 'utf8');
  if (!html.includes('screenkit.iife.js')) fs.writeFileSync(indexPath, html.replace('</head>', `    ${tag}\n  </head>`));
}

// 3. report
console.log(`Scene: ${path.join(project, 'compositions', `${id}.html`)}  (${dur.toFixed(2)} s)\n`);
console.log('Host for index.html (set data-start where it should begin):');
console.log(`  <div id="${id}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="0" data-duration="${dur.toFixed(3)}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div>\n`);
console.log('Step start times (s, from the scene start):');
for (const s of sk.steps) console.log(`  ${String(s.i + 1).padStart(3)}  ${s.start.toFixed(2).padStart(6)}  ${JSON.stringify(flow.flow[s.i]).slice(0, 90)}`);
