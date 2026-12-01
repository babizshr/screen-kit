// macOS desktop parts: menu bar, Dock, notification banner, app icons.
// Icons are our own simplified drawings (no Apple or vendor artwork). Swap in real icons locally with dock.icons = {name: "path.png"}.
import { esc, ic } from '../util.js';

export const meta = { platform: 'macos', status: 'inferred', note: 'Sonoma-style menu bar, Dock and banner. No reference screenshot yet.' };

const apple = `<svg width="15" height="18" viewBox="0 0 22 26"><path d="M11 7c1.6-2 4-2.2 4-2.2S15 7 12.5 8c3 0 6.5 2.5 6.5 7 0 4.5-3 8-5.5 8-1.3 0-1.8-.8-3-.8s-1.7.8-3 .8C5 23 2 19 2 14.5S5 8 8.5 8C9.8 8 10.3 9 11 7z" fill="currentColor"/></svg>`;

export function menubar({ app = 'Finder', menus, time = 'Tue 2 Dec  9:41', theme = 'dark' } = {}) {
  const m = menus || ['File', 'Edit', 'View', 'Window', 'Help'];
  return `<div class="mac-mb ${theme === 'light' ? 'light' : ''}" data-sk="menubar"><span class="ap">${apple}</span><b data-sk="menubar.app">${esc(app)}</b>${m.map((x) => `<span data-sk="menu.${esc(x.toLowerCase())}">${esc(x)}</span>`).join('')}<span class="sp"></span>
  <span class="st">${ic('search', { s: 15, w: 1.8 })}<svg width="26" height="13" viewBox="0 0 26 13"><rect x=".8" y=".8" width="21" height="11.4" rx="3.4" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".55"/><rect x="2.6" y="2.6" width="15" height="7.8" rx="1.8" fill="currentColor"/><rect x="23" y="4.3" width="2" height="4.4" rx="1" fill="currentColor" opacity=".55"/></svg><svg width="17" height="13" viewBox="0 0 17 13"><path d="M8.5 12.2l2.2-2.7a3.4 3.4 0 0 0-4.4 0zM3.7 6.8l1.5 1.8a5.2 5.2 0 0 1 6.6 0l1.5-1.8a7.6 7.6 0 0 0-9.6 0zM.9 3.4l1.5 1.8a9.7 9.7 0 0 1 12.2 0l1.5-1.8A12 12 0 0 0 .9 3.4z" fill="currentColor"/></svg><span data-sk="clock">${esc(time)}</span></span></div>`;
}

export function appIcon(kind, s = 64, custom) {
  if (custom && custom[kind]) return `<img class="mac-aic" src="${esc(custom[kind])}" width="${s}" height="${s}" alt="">`;
  const r = s * 0.225, c = s / 2;
  const bg = (a, b) => `<defs><linearGradient id="g${kind}${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${s}" height="${s}" rx="${r}" fill="url(#g${kind}${s})"/>`;
  const G = {
    finder: bg('#6ec6ff', '#1f7be0') + `<path d="M${c} 0v${s}" stroke="#0f4fa8" stroke-width="${s * .02}"/><rect x="${c}" width="${c}" height="${s}" rx="0" fill="#e9f3ff" opacity=".9" clip-path="inset(0 round ${r}px)"/><path d="M${s * .3} ${s * .36}v${s * .1}M${s * .66} ${s * .36}v${s * .1}" stroke="#0b2a55" stroke-width="${s * .05}" stroke-linecap="round"/><path d="M${s * .28} ${s * .66}q${s * .22} ${s * .14} ${s * .44} 0" stroke="#0b2a55" stroke-width="${s * .04}" fill="none" stroke-linecap="round"/>`,
    chrome: bg('#ffffff', '#eceff3') + [[210, 330, '#db4437'], [330, 450, '#f4b400'], [90, 210, '#0f9d58']].map(([a0, a1, col]) => { const R = s * .34, p = (a) => `${c + R * Math.cos(a * Math.PI / 180)} ${c + R * Math.sin(a * Math.PI / 180)}`; return `<path d="M${c} ${c}L${p(a0)}A${R} ${R} 0 0 1 ${p(a1)}z" fill="${col}"/>`; }).join('') + `<circle cx="${c}" cy="${c}" r="${s * .16}" fill="#fff"/><circle cx="${c}" cy="${c}" r="${s * .12}" fill="#4285f4"/>`,
    claude: bg('#d97757', '#c4603f') + `<g stroke="#fff" stroke-width="${s * .055}" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, l = i % 2 ? .3 : .36; return `<path d="M${c + s * .07 * Math.cos(a)} ${c + s * .07 * Math.sin(a)}L${c + s * l * Math.cos(a)} ${c + s * l * Math.sin(a)}"/>`; }).join('')}</g>`,
    whatsapp: bg('#5ff27e', '#21b84a') + `<path d="M${c} ${s * .2}a${s * .3} ${s * .3} 0 0 0-${s * .26} ${s * .45}l-${s * .04} ${s * .15} ${s * .15}-${s * .04}A${s * .3} ${s * .3} 0 1 0 ${c} ${s * .2}z" fill="none" stroke="#fff" stroke-width="${s * .05}" stroke-linejoin="round"/><path d="M${s * .41} ${s * .38}c0 ${s * .12} ${s * .1} ${s * .22} ${s * .22} ${s * .22}" stroke="#fff" stroke-width="${s * .06}" stroke-linecap="round" fill="none"/>`,
    notes: bg('#fff8d6', '#fbe9a4') + `<rect width="${s}" height="${s * .22}" rx="${r}" fill="#f8c53a"/><g stroke="#c9b98a" stroke-width="${s * .02}">${[.42, .56, .7, .84].map((y) => `<path d="M${s * .14} ${s * y}h${s * .72}"/>`).join('')}</g>`,
    mail: bg('#5fb4ff', '#1a73e8') + `<rect x="${s * .18}" y="${s * .3}" width="${s * .64}" height="${s * .42}" rx="${s * .05}" fill="#fff"/><path d="M${s * .2} ${s * .33}l${s * .3} ${s * .22} ${s * .3}-${s * .22}" stroke="#1a73e8" stroke-width="${s * .04}" fill="none"/>`,
    terminal: bg('#3b3b3f', '#1c1c1e') + `<path d="M${s * .24} ${s * .36}l${s * .14} ${s * .12}-${s * .14} ${s * .12}M${s * .44} ${s * .64}h${s * .2}" stroke="#e6e6e6" stroke-width="${s * .05}" stroke-linecap="round" fill="none"/>`,
    settings: bg('#b8bcc4', '#7c818b') + `<g transform="translate(${c} ${c})"><circle r="${s * .26}" fill="#5b6069"/><circle r="${s * .17}" fill="#c9ccd2"/><circle r="${s * .07}" fill="#5b6069"/></g>`,
    slack: bg('#ffffff', '#f2f2f2') + `<g stroke-width="${s * .1}" stroke-linecap="round"><path d="M${s * .38} ${s * .22}v${s * .2}" stroke="#36c5f0"/><path d="M${s * .78} ${s * .38}h-${s * .2}" stroke="#2eb67d"/><path d="M${s * .62} ${s * .78}v-${s * .2}" stroke="#ecb22e"/><path d="M${s * .22} ${s * .62}h${s * .2}" stroke="#e01e5a"/></g>`,
    trash: `<rect x="${s * .2}" y="${s * .14}" width="${s * .6}" height="${s * .76}" rx="${s * .08}" fill="rgba(255,255,255,.35)" stroke="rgba(255,255,255,.6)"/><g stroke="rgba(0,0,0,.25)" stroke-width="${s * .02}">${[.34, .5, .66].map((x) => `<path d="M${s * x} ${s * .24}v${s * .58}"/>`).join('')}</g>`,
    signal: bg('#4a87f5', '#2c6bed') + `<circle cx="${c}" cy="${c}" r="${s * .27}" fill="none" stroke="#fff" stroke-width="${s * .045}" stroke-dasharray="${s * .09} ${s * .05}"/><path d="M${c} ${s * .32}a${s * .18} ${s * .18} 0 1 1-${s * .11} ${s * .33}l-${s * .07} ${s * .02} ${s * .02}-${s * .07}A${s * .18} ${s * .18} 0 0 1 ${c} ${s * .32}z" fill="#fff"/>`,
    iterm: bg('#2b2b2b', '#0e0e0e') + `<rect x="${s * .12}" y="${s * .16}" width="${s * .76}" height="${s * .62}" rx="${s * .06}" fill="#000" stroke="#4a4a4a" stroke-width="${s * .02}"/><text x="${s * .2}" y="${s * .44}" font-family="JetBrains Mono,monospace" font-size="${s * .2}" fill="#3be36b">$_</text>`,
    generic: bg('#9aa3b2', '#5e6676'),
  };
  return `<svg class="mac-aic" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">${G[kind] || G.generic}</svg>`;
}

export const DOCK = ['finder', 'chrome', 'claude', 'whatsapp', 'signal', 'iterm', 'notes', 'mail', 'settings'];
export function dock({ apps = DOCK, running = [], size = 64, icons, trash = true } = {}) {
  const item = (k) => `<div class="mac-dk-i" data-sk="dock.${esc(k)}">${appIcon(k, size, icons)}${running.includes(k) ? '<i></i>' : ''}</div>`;
  return `<div class="mac-dk" data-sk="dock"><div class="mac-dk-in">${apps.map(item).join('')}${trash ? `<span class="mac-dk-sep"></span>${item('trash')}` : ''}</div></div>`;
}

export function notification({ app = 'Messages', icon = 'generic', title = '', text = '', when = 'now', icons } = {}) {
  return `<div class="mac-nt" data-sk="notification">${appIcon(icon, 40, icons)}<div class="b"><div class="h"><b>${esc(title || app)}</b><small>${esc(when)}</small></div><div class="t">${esc(text)}</div></div></div>`;
}
