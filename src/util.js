export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Seeded random (deterministic flows). */
export const rng = (seed) => { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/** Tiny markdown: **bold**, *italic*, `code`, [link](url), lines starting "1. " / "- " become lists, blank line = paragraph. */
export function md(src) {
  const inline = (t) => esc(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<i>$2</i>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a>$1</a>');
  const blocks = String(src ?? '').split(/\n{2,}/);
  return blocks.map((b) => {
    const lines = b.split('\n');
    if (lines.every((l) => /^\d+\.\s/.test(l))) return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\.\s/, ''))}</li>`).join('')}</ol>`;
    if (lines.every((l) => /^[-*]\s/.test(l))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
    return `<p>${lines.map(inline).join('<br>')}</p>`;
  }).join('');
}

/** Line icons (own drawings, 16px grid, stroke = currentColor). */
const P = {
  plus: '<path d="M8 3v10M3 8h10"/>', search: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/>',
  back: '<path d="M13 8H3M7 4L3 8l4 4"/>', fwd: '<path d="M3 8h10M9 4l4 4-4 4"/>', reload: '<path d="M13 8a5 5 0 1 1-1.5-3.6M13 3v3h-3"/>',
  side: '<rect x="2" y="3" width="12" height="10" rx="2"/><path d="M6 3v10"/>', menu: '<path d="M2 4h12M2 8h12M2 12h12"/>',
  chat: '<path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z"/>', code: '<path d="M5 4L1.5 8 5 12M11 4l3.5 4L11 12"/>',
  clock: '<circle cx="8" cy="8" r="6"/><path d="M8 4.5V8l2.5 1.5"/>', folder: '<path d="M2 4.5h4l1.5 1.5H14V13H2z"/>',
  box: '<path d="M2.5 5L8 2.5 13.5 5v6L8 13.5 2.5 11z"/><path d="M2.5 5L8 7.5 13.5 5M8 7.5v6"/>', sliders: '<path d="M3 5h6M12 5h1M3 11h1M7 11h6"/><circle cx="10.5" cy="5" r="1.5"/><circle cx="5.5" cy="11" r="1.5"/>',
  chevd: '<path d="M4 6l4 4 4-4"/>', chevr: '<path d="M6 4l4 4-4 4"/>', chevl: '<path d="M10 4L6 8l4 4"/>', mic: '<rect x="6" y="2" width="4" height="7" rx="2"/><path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2"/>',
  dots: '<circle cx="3.5" cy="8" r=".9"/><circle cx="8" cy="8" r=".9"/><circle cx="12.5" cy="8" r=".9"/>', vdots: '<circle cx="8" cy="3.5" r=".9"/><circle cx="8" cy="8" r=".9"/><circle cx="8" cy="12.5" r=".9"/>',
  gear: '<circle cx="8" cy="8" r="2.2"/><path d="M8 1.8v2M8 12.2v2M1.8 8h2M12.2 8h2M3.6 3.6L5 5M11 11l1.4 1.4M3.6 12.4L5 11M11 5l1.4-1.4"/>',
  lock: '<rect x="4" y="7" width="8" height="6.5" rx="1.5"/><path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7"/>', star: '<path d="M8 2.5l1.7 3.5 3.8.5-2.8 2.6.7 3.8L8 11.1l-3.4 1.8.7-3.8L2.5 6.5l3.8-.5z"/>',
  x: '<path d="M4 4l8 8M12 4l-8 8"/>', check: '<path d="M3 8.5l3 3 7-7"/>', send: '<path d="M2.5 8L13.5 3l-3 10-2.5-4z"/>', stop: '<rect x="4.5" y="4.5" width="7" height="7" rx="1.2"/>',
  phone: '<path d="M4 2.5h2.2l1 3-1.5 1a7 7 0 0 0 3.8 3.8l1-1.5 3 1V12a1.5 1.5 0 0 1-1.5 1.5A10.5 10.5 0 0 1 2.5 4 1.5 1.5 0 0 1 4 2.5z"/>',
  video: '<rect x="1.8" y="4.2" width="9" height="7.6" rx="1.6"/><path d="M10.8 7l3.4-2v6l-3.4-2"/>', smile: '<circle cx="8" cy="8" r="6"/><path d="M5.5 9.5a3 3 0 0 0 5 0"/><circle cx="6" cy="6.5" r=".5"/><circle cx="10" cy="6.5" r=".5"/>',
  clip: '<path d="M10.5 5L6 9.5a1.4 1.4 0 0 0 2 2L13 6.5a2.8 2.8 0 0 0-4-4L4 7.5a4.2 4.2 0 0 0 6 6l3-3"/>', edit: '<path d="M3 13h3L13 6l-3-3-7 7z"/>',
  filter: '<path d="M2.5 3.5h11l-4.2 5v4l-2.6 1.2V8.5z"/>', terminal: '<rect x="2" y="3" width="12" height="10" rx="1.5"/><path d="M5 7l2 1.5L5 10M8.5 10.5h2.5"/>',
  globe: '<circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12"/>', ext: '<path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9"/>',
};
export function ic(name, { s = 16, w = 1.5, cls = '' } = {}) {
  return `<svg class="ic ${cls}" width="${s}" height="${s}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${P[name] || ''}</svg>`;
}
export const lights = (cls = '') => `<div class="sk-lights ${cls}"><i></i><i></i><i></i></div>`;
export const initials = (n) => String(n || '?').trim().split(/\s+/).map((x) => x[0]).slice(0, 2).join('').toUpperCase();
