// HyperFrames adapter: drive a ScreenKit flow from a HyperFrames (GSAP) timeline in seek mode.
//
//   const { tl, duration, steps } = await screenkitTimeline(el, flow, { gsap, id: 'main', base: 'assets/screenkit/' });
//
// - el:    the element the stage fills (give it a size, e.g. position:absolute; inset:0)
// - flow:  the flow object (inline it; HyperFrames forbids fetch at render time)
// - gsap:  the page's gsap
// - id:    registers window.__timelines[id] = tl on the global window. In a HyperFrames sub-composition, omit it and
//          register in the scene's own <script> instead (`window.__timelines["x"] = tl`): scene scripts get a scoped window.
// - start: seconds into the timeline where the flow starts (default 0)
// - base:  where ScreenKit's files live, so relative "assets/..." paths in the flow still resolve
// Returns the paused timeline, the flow duration (s) and per-step timings [{i, start, end, step}] (s, relative to the flow).
import { Stage, DEFAULT_BG } from './core.js';
import './screenkit.js';

/** Prefix relative "assets/..." strings in a flow with base (deep copy). */
export function rebase(flow, base = '') {
  if (!base) return structuredClone(flow);
  const walk = (v) => {
    if (typeof v === 'string') return v.startsWith('assets/') ? base + v : v;
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  const out = walk(flow);
  out.background ??= walk(DEFAULT_BG);
  return out;
}

export async function screenkitTimeline(el, flow, { gsap, id, start = 0, base = '' } = {}) {
  if (!gsap) throw new Error('screenkitTimeline: pass { gsap }');
  if (el.__skStage) el.__skStage.run++; // host re-ran this scene's script: retire the old stage
  const stage = new Stage(el); stage.setFlow(rebase(flow, base)); el.__skStage = stage;
  const timing = await stage.timing();
  const duration = timing.duration;
  // The tween writes `t` through a setter on every render, including seeks (GSAP may suppress callbacks on seek, never property writes).
  let cur = 0;
  const target = { get t() { return cur; }, set t(v) { cur = v; stage.seek(Math.max(0, Math.min(v, duration))); } };
  const tl = gsap.timeline({ paused: true });
  tl.fromTo(target, { t: 0 }, { t: duration, duration, ease: 'none', immediateRender: false }, start);
  // HyperFrames seek protocol: let the capture wait until this frame is fully drawn.
  window.addEventListener('hf-seek', (e) => e.detail?.waitUntil?.(Promise.resolve().then(() => stage._seeking)));
  await document.fonts.ready;
  await stage.seek(0);
  if (id) { window.__timelines = window.__timelines || {}; window.__timelines[id] = tl; }
  return { tl, stage, duration, steps: timing.steps };
}
