// Entry for the classic-script bundle (dist/screenkit.iife.js -> window.ScreenKit).
// Use it where ES modules can't load, e.g. HyperFrames (its preview runs pages in a sandbox, which blocks module imports).
export { Stage, registerApp, apps, BACKGROUNDS, DEFAULT_BG } from './core.js';
export { loadFlow, macos, ios } from './screenkit.js';
export { screenkitTimeline, rebase } from './hyperframes.js';
