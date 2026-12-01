# Plan: video mode + seek mode (HyperFrames)

Status: planned. Hand this file to Claude Code: *"Read docs/plans/seek-mode.md and implement it, phase by phase. Verify each phase before moving on."*

## Goal

The same flow file can be used two ways:

1. **Video mode** (exists): the flow plays in real time. You screen-record it or export an MP4 (`tools/record.mjs`) and drop the MP4 into any editor, HeyGen or HyperFrames as a normal video clip.
2. **Seek mode** (new): ScreenKit can draw the exact screen for any time `t`, with no clock running. HyperFrames renders by seeking a paused timeline frame by frame, so in seek mode a flow becomes a HyperFrames timeline: live in the HyperFrames preview, frame-exact, and timed against the voiceover in the same project.

Both modes must give the same picture at the same time `t`.

## Why the current engine can't be seeked

All timing in `src/core.js` runs on the wall clock:

- `sleep()` uses `setTimeout` (line ~146)
- `anim()` uses the Web Animations API and waits on `.finished`
- `scroll()` uses `requestAnimationFrame` + `performance.now()`
- `clickFx()` and `notify()` remove elements with `setTimeout`
- CSS keyframe animations (caret blink, typing dots, spinners: about 30 rules across `styles/`) and CSS `transition`s run on their own clock
- `loadFlow()` uses `fetch()` (HyperFrames forbids network fetches at render time)

Good news: platform files contain no timers. Every app action already times itself only through `ctx.sleep()` and `ctx.rerender()`, and typing uses a seeded `rng`. So the change is contained in `core.js` plus a small CSS rule.

## Design

### 1. One clock abstraction in `Stage`

Route every timed primitive through the stage clock. Two clocks:

- **RealClock** (default, today's behaviour): `sleep` = `setTimeout`, `anim` = WAAPI. Video mode keeps working unchanged.
- **VirtualClock** (seek mode): has `now` (ms) and a `deadline` (ms).
  - `sleep(ms)`: if `now + ms <= deadline`, add `ms` to `now` and resolve **immediately** (already-resolved promise, no timers). Otherwise set `now = deadline` and throw a private `Halt` signal.
  - `anim(el, frames, ms, easing)`: if it finishes before the deadline, apply the last frame's styles and add `ms`. If the deadline falls inside, compute the progress `p = (deadline - now) / ms`, apply the easing to `p`, write the **interpolated** styles (transform, opacity, left/top/width/height: write a small interpolator for the value types ScreenKit uses: numbers with px, `translate(x,y) scale(s)`, plain numbers), then throw `Halt`. Tip: you can let WAAPI interpolate for you: create the animation, `pause()` it, set `currentTime = p * ms`, read `getComputedStyle`, write those values inline, then `cancel()`.
  - `speed` divides durations in both clocks.
- Rewrite `scroll()` as an `anim`-style tween on `scrollTop` (custom progress loop through the clock), `clickFx()`'s ripple as an `anim` (scale/opacity) that is removed when done, and `notify()`'s auto-hide as a clock-scheduled effect (see 2).
- `type()`: keep the per-character sleeps. When a `Halt` happens mid-word the text typed so far is already on screen, which is exactly the right frame. Make sure the caret class is on at that moment.
- `play()` catches `Halt` and stops cleanly (no error shown).

### 2. Timed effects that outlive their step

`notify` hides itself after `ms`, and the ripple fades after the click step has moved on. Add a tiny scheduler: `clock.after(ms, fn)` registers `{at: now + ms, fn}`. RealClock uses `setTimeout`. VirtualClock runs every due callback whose `at <= deadline` in order, synchronously, when a sleep or anim advances `now` past it (and at the end of a seek). Callbacks that depend on progress (fade-out) use `anim` too, so they also stop at the right frame.

### 3. `stage.seek(t)` and `stage.duration()`

- `seek(tSeconds)`: `load(scene)` fresh, switch to VirtualClock with `deadline = t * 1000`, run `play(flow.flow)` until `Halt` or the end, then sync CSS animations (4). Seeking is a full replay from 0. That is fine for flows (50 steps, at most a few hundred redraws). Target: under 30 ms per seek for the example flows; measure it and print it in the Studio.
  - Optimisation only if needed: cache the end state of the last fully-finished step and resume from it when `t` moves forward.
- `duration()`: run the flow once with `deadline = Infinity`, return `now` in seconds. Also return per-step timings `[{i, start, end}]` (record `now` before and after each step). Studio and HyperFrames both use these.
- Seek must produce a frame with **no pending async work** beyond already-resolved promises. All awaits inside a seek resolve in the microtask queue, which drains before the browser takes the next task, so a screenshot taken after `seek()` returns and microtasks run is correct. Expose `seek()` as `async` and also set `window.__skSeeked = t` when done, so tools can wait for it.
- Fit: call `fit()` synchronously in `load()` (the `ResizeObserver` is async).

### 4. CSS animations and transitions in seek mode

- While seeking, add class `sk-seek` on the stage root. In `styles/screenkit.css`: `.sk-seek, .sk-seek * { transition: none !important; }`.
- After each seek: `stage.host.getAnimations({subtree: true}).forEach(a => { a.pause(); a.currentTime = t * 1000; })`. Infinite loops (caret blink, typing dots, spinner) then show the right phase for time `t`. Check that every platform's looping animation looks right in a scrubbed sequence.

### 5. No fetch in seek mode

`loadFlow(path)` stays for the Studio and player. For HyperFrames, flows are passed as an object (inline JSON in a `<script type="application/json">` tag, or a JS module that exports the flow).

### 6. HyperFrames adapter: `src/hyperframes.js`

```js
import { Stage } from './screenkit.js';
/** Mount a flow in an element and return a paused GSAP timeline that drives it. */
export function screenkitTimeline(el, flow, { gsap, id }) { ... }
```

- Create the `Stage` on `el`, compute `duration()`.
- Build `gsap.timeline({ paused: true })` with one tween of `duration` seconds, `ease: 'none'`, on a **setter target**:
  `const target = { get t() { return cur; }, set t(v) { cur = v; stage.seek(v); } };`
  `tl.to(target, { t: duration, duration, ease: 'none' }, 0);`
  Don't rely on `onUpdate`: GSAP's `seek()` suppresses events by default, but it always writes properties, so the setter always runs.
- Register `window.__timelines[id] = tl` if `id` is given, and return `tl` so a parent composition can nest it (`parentTl.add(tl, startSeconds)`).
- Export step timings too, so a composition can put a caption or zoom exactly on "the moment Send is clicked".

### 7. HyperFrames example project: `examples/hyperframes/`

- `npx hyperframes init examples/hyperframes --skip-skills` (or hand-write the minimal files).
- Copy ScreenKit into `assets/screenkit/` with a script `tools/hf-sync.sh <hyperframes-project>` (copies `src/`, `styles/`, `fonts/`, `assets/`; HyperFrames wants every asset path to start with `assets/`).
- One scene composition: a `class="clip"` host with `data-start`/`data-duration` = the flow's duration, ScreenKit stage inside, the flow inline, a module script that calls `screenkitTimeline(...)` and registers it under the composition id.
- Add a caption or zoom on a step time to show the alignment.
- Must pass `npx hyperframes check --json` with no errors, and `npx hyperframes snapshot --at 1.5` (and a few more times) must match ScreenKit's own `play.html?step=` / seek output.
- Render a short MP4 with `npx hyperframes render` and look at it.

### 8. Video mode improvements (share the same engine)

- `tools/record.mjs --exact`: frame-exact export without real time. For `i` in `0..duration*fps`: `seek(i / fps)`, wait for `__skSeeked`, take a `Page.captureScreenshot`, then encode with ffmpeg at exactly `fps`. No dropped frames, the same output on any machine, faster than real time on a fast machine. Keep the current real-time screencast as the default or as `--realtime`.
- `play.html?t=3.2`: seek to a time and stop (next to the existing `step=N`).
- Studio: a timeline scrubber under the stage (drag = `seek(t)`), showing step boundaries, current time and total duration. Clicking a step jumps to its start time.

## Acceptance checks

1. All 17 flows in `flows/index.json`: `duration()` returns the same total as real-time playback (within 1 frame per step).
2. For each flow, a still from `seek(t)` matches a real-time screenshot at the same `t` for at least 5 times (start, mid-typing, mid-cursor-move, mid-camera-zoom, end). Compare visually and with a pixel diff; small anti-aliasing differences are fine.
3. Scrubbing backwards and forwards in the Studio never leaves leftovers (ripples, notifications, half-typed text from a later time).
4. `node tools/record.mjs --exact flows/chrome-over-claude.json out.mp4` gives an MP4 whose length = `duration()` and which plays smoothly at 30 fps.
5. The HyperFrames example passes `check`, its snapshots match, and the render looks the same as the ScreenKit MP4.
6. Real-time playback (player, Studio Play button, current `record.mjs`) behaves exactly as before.
7. No timers, `Date.now()`, unseeded randomness or fetches run while seeking (grep plus a runtime guard in dev: wrap `setTimeout` while seeking and throw if called).

## Docs to update

- `README.md`: "Use with HyperFrames" section (both ways: MP4 clip, or seek mode with the adapter).
- `docs/FLOW.md`: timing model (durations add up; `duration()`; step timings).
- `docs/HYPERFRAMES.md` (new): the adapter API, the sync script, the example project, pitfalls (asset paths, inline flow, no fetch).
- `AGENTS.md`: new platforms must time everything through `ctx.sleep` / stage clock; no timers or CSS transitions that matter for meaning.
