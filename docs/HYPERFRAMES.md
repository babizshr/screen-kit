# Use ScreenKit with HyperFrames

There are two ways. Both use the same flow file.

| | Video clip | Seek mode |
|---|---|---|
| How | Export an MP4, drop it in as a `<video>` clip | HyperFrames drives the flow frame by frame |
| Live in the HyperFrames preview | No (a fixed video) | Yes |
| Change text or timing | Edit the flow, export again | Edit the flow, regenerate the scene |
| Line up captions/zooms with the screen | By eye | Exact: step times are printed for you |
| Works in any editor (HeyGen, Premiere, CapCut) | Yes | HyperFrames only |

## 1. Video clip

```bash
python3 -m http.server 8765 &                          # in the ScreenKit repo
node tools/record.mjs flows/claude-schedule.json claude.mp4 --exact
```

`--exact` draws every frame from time alone: no dropped frames, the same file on any machine. Without it, the recorder captures a live real-time playback (like a screen recording).

In HyperFrames:

```html
<video id="sk1" class="clip" src="assets/claude.mp4" data-start="4" data-duration="17.5" muted></video>
```

## 2. Seek mode

```bash
python3 -m http.server 8765 &                                   # in the ScreenKit repo
node tools/hf-scene.mjs ~/videos/my-film flows/whatsapp-chat.json --id wa
```

This:

1. copies ScreenKit into `my-film/assets/screenkit/` (one script file `dist/screenkit.iife.js`, styles, fonts, images),
2. adds `<script src="assets/screenkit/dist/screenkit.iife.js"></script>` to `index.html`'s `<head>` (once),
3. writes `compositions/wa.html` (the stage, the flow inline, the timeline),
4. prints the host `<div>` to paste into `index.html` and every step's start time:

```
Host for index.html (set data-start where it should begin):
  <div id="wa" data-composition-id="wa" data-composition-src="compositions/wa.html" data-start="0" data-duration="10.700" ...></div>

Step start times (s, from the scene start):
    3    3.00  {"click":"wa:input"}
    4    3.81  {"type":"wa:input","text":"Approve v3. Keep row 8.","cps":15}
    5    5.32  {"click":"wa:send","do":"wa.send","after":600}
```

Put a caption, zoom or sound on a step by using its time (plus the host's `data-start`). After editing the flow, run the command again.

### Doing it by hand

```html
<!-- index.html <head> -->
<script src="assets/screenkit/dist/screenkit.iife.js"></script>

<!-- compositions/wa.html -->
<template>
  <link rel="stylesheet" href="assets/screenkit/styles/screenkit.css" />
  <style>#wa, #wa-stage { position: absolute; inset: 0; }</style>
  <div id="wa" data-composition-id="wa" data-width="1920" data-height="1080">
    <div id="wa-stage" class="clip" data-start="0" data-duration="10.7" data-track-index="0"></div>
  </div>
  <script type="application/json" id="wa-flow">{ ...the flow... }</script>
  <script>
    (async () => {
      const flow = JSON.parse(document.getElementById("wa-flow").textContent);
      const { tl } = await ScreenKit.screenkitTimeline(document.getElementById("wa-stage"), flow, { gsap, base: "assets/screenkit/" });
      window.__timelines["wa"] = tl;
    })();
  </script>
</template>
```

`screenkitTimeline(el, flow, { gsap, base, start })` returns `{ tl, duration, steps, stage }`.

### Rules (learned the hard way)

- **Classic script, not ES modules.** HyperFrames' preview serves pages in a sandbox (`Content-Security-Policy: sandbox allow-scripts`), and browsers block ES module imports from a sandboxed page. Use `dist/screenkit.iife.js` (`window.ScreenKit`). Rebuild it with `tools/build.sh` after changing `src/`.
- **Register the timeline in the scene's own `<script>`.** HyperFrames gives each scene script a scoped `window`; a timeline registered from inside a library lands on the wrong object.
- **Register last**, after `await screenkitTimeline(...)` (HyperFrames allows async builds that register at the end).
- **Flow inline.** No `fetch` at render time.
- **Paths.** `base: "assets/screenkit/"` rewrites the flow's `assets/...` paths (wallpapers, page screenshots) so they resolve inside the HyperFrames project.

## How seek mode works

All ScreenKit timing goes through four primitives in `src/core.js` (`sleep`, `anim`, `tween`, `background`). In seek mode they run on a virtual clock: time jumps instead of waiting, and the step in progress at time `t` is drawn part-way (cursor 60 % of the way, 14 of 22 characters typed, camera mid-zoom), then the run stops. CSS loops (caret blink, typing dots) are set to their phase at `t`. A seek replays the flow from 0, which takes about 20–130 ms.

Checks: `node tools/seek-check.mjs` compares seek frames with real-time playback for every flow.
