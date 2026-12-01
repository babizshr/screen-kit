// iOS device parts: iPhone frame, status bar, home indicator, notification banner, keyboard, app icons.
// Screen is 393 x 852 points (iPhone 15/16). Apps on iOS render into that box; the core scales the phone to the canvas.
import { esc } from '../util.js';

export const meta = { platform: 'ios', status: 'inferred', note: 'iPhone 15/16 frame, status bar, banner, keyboard and app icons from memory (own drawings, not vendor artwork). Send screenshots to make them exact.' };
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

/** Banner. `icon` may be raw HTML or the name of a built-in app icon (see appIcon), e.g. "whatsapp". */
export function banner({ app = 'Messages', icon = '', title = '', text = '', when = 'now', color = '#34c759' } = {}) {
  const named = icon && ICONS[icon];
  return `<div class="ios-nt" data-sk="notification"><span class="ic" style="background:${named ? 'none' : esc(color)}">${named ? appIcon(icon, { size: 38 }) : (icon || esc(app[0]))}</span><div class="b"><div class="h"><b>${esc(title || app)}</b><small>${esc(when)}</small></div><div class="t">${esc(text)}</div></div></div>`;
}

/** iOS keyboard (light or dark). Put it at the bottom of an app screen when data.keyboard is true. */
export function keyboard({ dark = false, returnKey = 'return' } = {}) {
  const row = (keys, cls = '') => `<div class="row ${cls}">${keys.map((k) => `<span data-sk="key.${esc(k)}">${esc(k)}</span>`).join('')}</div>`;
  const emoji = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9.2"/><path d="M8 14.2a4.8 4.8 0 0 0 8 0"/><circle cx="9" cy="9.6" r=".9" fill="currentColor"/><circle cx="15" cy="9.6" r=".9" fill="currentColor"/></svg>';
  const mic = '<svg width="24" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="8.6" y="2.5" width="6.8" height="12" rx="3.4"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5"/></svg>';
  return `<div class="ios-kb ${dark ? 'dark' : ''}" data-sk="keyboard">${row('qwertyuiop'.split(''))}${row('asdfghjkl'.split(''), 'r2')}
    <div class="row"><span class="fn">⇧</span>${'zxcvbnm'.split('').map((k) => `<span data-sk="key.${k}">${k}</span>`).join('')}<span class="fn">⌫</span></div>
    <div class="row r4"><span class="fn w">123</span><span class="sp" data-sk="key.space">space</span><span class="fn w ret" data-sk="key.return">${esc(returnKey)}</span></div><div class="kb-bot"><i class="kb-emo">${emoji}</i><i class="kb-mic">${mic}</i></div></div>`;
}

// ---------- app icons (own simplified drawings on a 60x60 grid; no vendor artwork) ----------
const W = '#fff';
const spark = (c = W, r = 17, cx = 30, cy = 30, sw = 4.2) => {
  const L = [1, .78, .95, .7, 1, .82, .92, .74, 1, .8, .9, .72];
  return `<g stroke="${c}" stroke-width="${sw}" stroke-linecap="round">${L.map((l, i) => { const a = (i / L.length) * Math.PI * 2 + .2; const x = (cx + Math.cos(a) * r * l).toFixed(1), y = (cy + Math.sin(a) * r * l).toFixed(1); return `<path d="M${cx} ${cy}L${x} ${y}"/>`; }).join('')}</g>`;
};
export { spark as sparkPaths };
const ICONS = {
  whatsapp: { bg: 'linear-gradient(180deg,#5cf37a,#21c15a)', svg: `<path d="M16.4 44.6l2.3-7.3A14.4 14.4 0 1 1 24 42.1z" fill="none" stroke="${W}" stroke-width="3.2" stroke-linejoin="round"/><path d="M24.2 22.3c.6-.6 1.6-.5 2 .2l1.5 2.6c.3.6.2 1.2-.3 1.7l-1 .9c.9 2 2.5 3.6 4.5 4.5l.9-1c.4-.5 1.1-.6 1.7-.3l2.6 1.5c.7.4.8 1.4.2 2l-1.2 1.2c-1 1-2.6 1.3-3.9.6-3.5-1.7-6.3-4.5-8-8-.7-1.3-.4-2.9.6-3.9z" fill="${W}"/>` },
  signal: { bg: '#3b76f0', svg: `<circle cx="30" cy="30" r="17" fill="none" stroke="${W}" stroke-width="2.6" stroke-dasharray="6.2 2.7"/><path d="M30 17.5a12.5 12.5 0 1 1-6.3 23.3l-6 1.6 1.6-5.8A12.5 12.5 0 0 1 30 17.5z" fill="${W}"/>` },
  claude: { bg: '#d97757', svg: spark(W, 18, 30, 30, 4.4) },
  messages: { bg: 'linear-gradient(180deg,#6cf47f,#13c63c)', svg: `<path d="M30 13.5c-10.5 0-18.5 6.8-18.5 15.2 0 4.9 2.7 9.2 7 12-.4 2.4-1.7 4.6-3.6 6.1 3.8.1 7-1.2 9.1-3.3 1.9.5 3.9.7 6 .7 10.5 0 18.5-6.8 18.5-15.5S40.5 13.5 30 13.5z" fill="${W}"/>` },
  phone: { bg: 'linear-gradient(180deg,#6cf47f,#13c63c)', svg: `<path d="M19.5 14.5c1-1 2.6-.9 3.4.3l3 4.6c.6.9.4 2.1-.4 2.8l-2 1.7c1.6 3.6 4.5 6.5 8.1 8.1l1.7-2c.7-.8 1.9-1 2.8-.4l4.6 3c1.2.8 1.3 2.4.3 3.4l-2.2 2.2c-1.8 1.8-4.5 2.3-6.8 1.2-6.3-3-11.3-8-14.3-14.3-1.1-2.3-.6-5 1.2-6.8z" fill="${W}"/>` },
  facetime: { bg: 'linear-gradient(180deg,#6cf47f,#13c63c)', svg: `<rect x="12" y="20" width="24" height="20" rx="5" fill="${W}"/><path d="M38 27.5l9.5-6v17l-9.5-6z" fill="${W}"/>` },
  safari: { bg: 'linear-gradient(180deg,#ffffff,#e9e9ee)', svg: `<circle cx="30" cy="30" r="22" fill="#1b8cf5"/><circle cx="30" cy="30" r="19" fill="none" stroke="${W}" stroke-width="1.2" stroke-dasharray="1 2.3" opacity=".8"/><path d="M41 19L32.4 32.4 19 41l8.6-13.4z" fill="${W}"/><path d="M41 19L32.4 32.4l-4.8-4.8z" fill="#ff3b30"/>` },
  music: { bg: 'linear-gradient(180deg,#ff6b7d,#fa233b)', svg: `<path d="M25 40.5V20l16-3.5v20" fill="none" stroke="${W}" stroke-width="3.2" stroke-linejoin="round"/><ellipse cx="21" cy="40.5" rx="4.6" ry="3.8" fill="${W}"/><ellipse cx="37" cy="37" rx="4.6" ry="3.8" fill="${W}"/>` },
  mail: { bg: 'linear-gradient(180deg,#22b9ff,#1a6fe6)', svg: `<rect x="11" y="17" width="38" height="26" rx="3.5" fill="${W}"/><path d="M12 18.5l18 14 18-14" fill="none" stroke="#1d86ee" stroke-width="2.2" stroke-linejoin="round"/>` },
  gmail: { bg: '#ffffff', svg: `<path d="M12 22v20h7V27z" fill="#4285f4"/><path d="M41 27v15h7V22z" fill="#34a853"/><path d="M12 22l18 13.5L48 22l-4-4.5-14 10.5-14-10.5z" fill="#ea4335"/><path d="M48 22l-7 5v-8.5c1.7-1.3 4.1-1 5.6.6z" fill="#fbbc04"/><path d="M12 22l7 5v-8.5c-1.7-1.3-4.1-1-5.6.6z" fill="#c5221f"/>` },
  calendar: { bg: '#ffffff', svg: '' }, // drawn with text, see appIcon
  photos: { bg: '#ffffff', svg: ['#fdbb2f', '#f97e27', '#ee3d43', '#c33f9d', '#7a51c6', '#3a87f2', '#2fbfa0', '#7bcb3a'].map((c, i) => `<ellipse cx="30" cy="19.5" rx="5.6" ry="10" fill="${c}" opacity=".85" transform="rotate(${i * 45} 30 30)" style="mix-blend-mode:multiply"/>`).join('') },
  camera: { bg: 'linear-gradient(180deg,#e9e9ec,#a9a9ae)', svg: `<path d="M13 23a3 3 0 0 1 3-3h5l2.6-3.5h12.8L39 20h5a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3z" fill="#2c2c2e"/><circle cx="30" cy="30" r="7.2" fill="#d8d8dc"/><circle cx="30" cy="30" r="4.4" fill="#2c2c2e"/>` },
  settings: { bg: 'linear-gradient(180deg,#c9c9ce,#8e8e93)', svg: `<g fill="#3a3a3c">${Array.from({ length: 12 }, (_, i) => `<rect x="28" y="9" width="4" height="9" rx="1.5" transform="rotate(${i * 30} 30 30)"/>`).join('')}</g><circle cx="30" cy="30" r="15" fill="#3a3a3c"/><circle cx="30" cy="30" r="11" fill="#c2c2c7"/><circle cx="30" cy="30" r="4" fill="#3a3a3c"/>` },
  notes: { bg: 'linear-gradient(180deg,#ffd84a 0,#ffcc1f 27%,#fbfbf8 27%)', svg: `<g stroke="#d6d6d6" stroke-width="1.2"><path d="M8 28h44M8 36h44M8 44h44M8 52h44"/></g><g fill="#e8b800" opacity=".55"><circle cx="12" cy="20" r="1"/><circle cx="16" cy="20" r="1"/><circle cx="20" cy="20" r="1"/></g>` },
  maps: { bg: 'linear-gradient(135deg,#bfe6a5 0%,#f2eedd 55%,#d9ecc7 100%)', svg: `<path d="M0 44L60 18" stroke="#fff" stroke-width="7"/><path d="M0 44L60 18" stroke="#f5c04a" stroke-width="3"/><path d="M22 0v60" stroke="#fff" stroke-width="5"/><circle cx="38" cy="33" r="8" fill="#0a84ff" stroke="#fff" stroke-width="3"/><path d="M38 28.5l3.5 8-3.5-2-3.5 2z" fill="#fff"/>` },
  weather: { bg: 'linear-gradient(180deg,#2a85ee,#76c3ff)', svg: `<circle cx="23" cy="24" r="9" fill="#ffd60a"/><path d="M19 46h21a8 8 0 0 0 0-16 11 11 0 0 0-21 3 6.6 6.6 0 0 0 0 13z" fill="#fff"/>` },
  clock: { bg: '#1c1c1e', svg: `<circle cx="30" cy="30" r="22" fill="#fff"/><g stroke="#1c1c1e" stroke-width="1.4">${Array.from({ length: 12 }, (_, i) => `<path d="M30 10.5v3" transform="rotate(${i * 30} 30 30)"/>`).join('')}</g><path d="M30 30V18M30 30l8.5 5" stroke="#1c1c1e" stroke-width="2.4" stroke-linecap="round"/><path d="M30 30L19 41" stroke="#ff9500" stroke-width="1.2"/><circle cx="30" cy="30" r="1.8" fill="#ff9500"/>` },
  appstore: { bg: 'linear-gradient(180deg,#1ccaff,#1a6cff)', svg: `<g stroke="#fff" stroke-width="3.6" stroke-linecap="round"><path d="M33.5 14.5L21 36.5M26.5 14.5L39 36.5M15 36.5h30M18 42.5l-1.6 2.7M42 42.5l1.6 2.7"/></g>` },
  files: { bg: '#ffffff', svg: `<path d="M10 20a3 3 0 0 1 3-3h10l3 3h21a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#1a8cff"/><path d="M10 25h40v17a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#4fb2ff"/>` },
  reminders: { bg: '#ffffff', svg: ['#0a84ff', '#ff3b30', '#ff9500'].map((c, i) => `<circle cx="17" cy="${18 + i * 12}" r="4" fill="${c}"/><rect x="25" y="${16.8 + i * 12}" width="22" height="2.4" rx="1.2" fill="#d1d1d6"/>`).join('') },
  wallet: { bg: '#000000', svg: `<rect x="11" y="14" width="38" height="12" rx="3" fill="#2ea8f5"/><rect x="11" y="19" width="38" height="12" rx="3" fill="#f6b73c"/><rect x="11" y="24" width="38" height="12" rx="3" fill="#43c463"/><rect x="11" y="29" width="38" height="12" rx="3" fill="#f2574f"/><path d="M9 33h16a5 5 0 0 0 10 0h16v12a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#d7d7d7"/>` },
  slack: { bg: '#ffffff', svg: `<g stroke-linecap="round" stroke-width="6.5"><path d="M25 14v14" stroke="#36c5f0"/><path d="M46 25H32" stroke="#2eb67d"/><path d="M35 46V32" stroke="#ecb22e"/><path d="M14 35h14" stroke="#e01e5a"/></g>` },
};
export const APP_LABELS = { whatsapp: 'WhatsApp', signal: 'Signal', claude: 'Claude', messages: 'Messages', phone: 'Phone', facetime: 'FaceTime', safari: 'Safari', music: 'Music', mail: 'Mail', gmail: 'Gmail', calendar: 'Calendar', photos: 'Photos', camera: 'Camera', settings: 'Settings', notes: 'Notes', maps: 'Maps', weather: 'Weather', clock: 'Clock', appstore: 'App Store', files: 'Files', reminders: 'Reminders', wallet: 'Wallet', slack: 'Slack' };

/** App icon tile (rounded square). name: whatsapp, signal, claude, messages, phone, facetime, safari, music, mail, gmail, calendar, photos, camera,
 *  settings, notes, maps, weather, clock, appstore, files, reminders, wallet, slack. Unknown names get a grey tile with the first letter. */
export function appIcon(name, { size = 62, weekday = 'Tuesday', date = '1', image = '' } = {}) {
  const def = ICONS[name]; const r = Math.round(size * 0.225);
  const box = `width:${size}px;height:${size}px;border-radius:${r}px;flex:none;position:relative;overflow:hidden;display:inline-block;vertical-align:top;box-shadow:inset 0 0 0 .5px rgba(0,0,0,.08)`;
  if (image) return `<span class="ios-icon" style="${box};background:#fff url('${esc(image)}') center/cover"></span>`;
  if (!def) return `<span class="ios-icon" style="${box};background:linear-gradient(180deg,#8e8e93,#636366);color:#fff;font:600 ${Math.round(size * .45)}px/${size}px Inter,sans-serif;text-align:center">${esc(String(name || '?')[0].toUpperCase())}</span>`;
  let svg = def.svg;
  if (name === 'calendar') svg = `<text x="30" y="17" text-anchor="middle" font-family="Inter,sans-serif" font-size="8.6" font-weight="600" fill="#ff3b30">${esc(weekday)}</text><text x="30" y="47" text-anchor="middle" font-family="Inter,sans-serif" font-size="30" font-weight="400" fill="#1c1c1e" letter-spacing="-1">${esc(date)}</text>`;
  return `<span class="ios-icon" style="${box};background:${def.bg}"><svg width="${size}" height="${size}" viewBox="0 0 60 60" style="display:block">${svg}</svg></span>`;
}
