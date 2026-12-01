// Entry point: import this one file to get the Stage plus every platform.
export { Stage, registerApp, apps, BACKGROUNDS } from './core.js';
import './platforms/claude-desktop.js';
import './platforms/whatsapp-desktop.js';
import './platforms/chrome.js';
export * as macos from './platforms/macos.js';

/** Load a flow file (JSON). Relative image paths stay relative to the repo root. */
export async function loadFlow(path) {
  const r = await fetch(path, { cache: 'no-store' });
  if (!r.ok) throw new Error(`Cannot load ${path} (${r.status})`);
  return r.json();
}
