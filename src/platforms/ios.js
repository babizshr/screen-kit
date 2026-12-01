// iOS device parts: iPhone frame, status bar, home indicator, notification banner, keyboard.
// Screen is 393 x 852 points (iPhone 15/16). Apps on iOS render into that box; the core scales the phone to the canvas.
import { esc } from '../util.js';

export const meta = { platform: 'ios', status: 'inferred', note: 'iPhone 15/16 frame, status bar, banner and keyboard from memory. Send screenshots to make them exact.' };
export const SCREEN = { w: 393, h: 852 };
export const SAFE = { top: 59, bottom: 34 };

const bars = '<svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>';
const wifi = '<svg width="17" height="12" viewBox="0 0 17 12"><path d="M8.5 11.6l2.3-2.8a3.6 3.6 0 0 0-4.6 0zM3.5 6l1.6 1.9a5.4 5.4 0 0 1 6.8 0L13.5 6a7.9 7.9 0 0 0-10 0zM.6 2.5l1.6 1.9a10 10 0 0 1 12.6 0l1.6-1.9a12.5 12.5 0 0 0-15.8 0z"/></svg>';
const batt = (p = 100) => `<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="${20 * p / 100}" height="9" rx="2.5"/><path d="M25 4.5v4a2 2 0 0 0 0-4z" opacity=".4"/></svg>`;

/** tone: 'dark' = black text (light app), 'light' = white text (dark app) */
export function statusBar({ time = '9:41', tone = 'dark', battery = 100 } = {}) {
  return `<div class="ios-sb ${tone}" data-sk="statusbar"><span class="t" data-sk="clock">${esc(time)}</span><span class="r">${bars}${wifi}${batt(battery)}</span></div>`;
}
export const island = () => '<div class="ios-island"></div>';
export const homeIndicator = (tone = 'dark') => `<div class="ios-home ${tone}"></div>`;

export function banner({ app = 'Messages', icon = '', title = '', text = '', when = 'now', color = '#34c759' } = {}) {
  return `<div class="ios-nt" data-sk="notification"><span class="ic" style="background:${esc(color)}">${icon || esc(app[0])}</span><div class="b"><div class="h"><b>${esc(title || app)}</b><small>${esc(when)}</small></div><div class="t">${esc(text)}</div></div></div>`;
}

/** iOS keyboard (light or dark). Put it at the bottom of an app screen when data.keyboard is true. */
export function keyboard({ dark = false, returnKey = 'return' } = {}) {
  const row = (keys, cls = '') => `<div class="row ${cls}">${keys.map((k) => `<span data-sk="key.${esc(k)}">${esc(k)}</span>`).join('')}</div>`;
  return `<div class="ios-kb ${dark ? 'dark' : ''}" data-sk="keyboard">${row('qwertyuiop'.split(''))}${row('asdfghjkl'.split(''), 'r2')}
    <div class="row"><span class="fn">⇧</span>${'zxcvbnm'.split('').map((k) => `<span data-sk="key.${k}">${k}</span>`).join('')}<span class="fn">⌫</span></div>
    <div class="row r4"><span class="fn w">123</span><span class="fn">☺</span><span class="sp" data-sk="key.space">space</span><span class="fn w ret" data-sk="key.return">${esc(returnKey)}</span></div><div class="kb-bot"></div></div>`;
}
