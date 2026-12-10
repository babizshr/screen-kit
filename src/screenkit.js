// Entry point: import this one file to get the Stage plus every platform.
export { Stage, registerApp, apps, BACKGROUNDS } from './core.js';
import './platforms/claude-desktop.js';
import './platforms/whatsapp-desktop.js';
import './platforms/chrome.js';
import './platforms/signal-desktop.js';
import './platforms/iterm.js';
import './platforms/gmail.js';
import './platforms/google-calendar.js';
import './platforms/google-sheets.js';
import './platforms/google-docs.js';
import './platforms/x-web.js';
import './platforms/ios-apps.js';
import './platforms/social-wall.js';
export * as macos from './platforms/macos.js';
export * as ios from './platforms/ios.js';

/** Load a flow file (JSON). Relative image paths stay relative to the repo root. */
export async function loadFlow(path) {
  const r = await fetch(path, { cache: 'no-store' });
  if (!r.ok) throw new Error(`Cannot load ${path} (${r.status})`);
  return r.json();
}
