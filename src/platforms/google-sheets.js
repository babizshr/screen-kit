// Google Sheets (web, Material 3 2024+ light theme). Renders inside the ScreenKit Chrome window (page.app = 'google-sheets') or standalone.
// Built from memory of the current Google Sheets web UI: status 'inferred' until a real screenshot is added to reference/google-sheets/.
import { registerApp } from '../core.js';
import { esc, initials } from '../util.js';

const I = {
  star: 'M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z',
  folder: 'M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z',
  cloud: 'M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.99 5.99 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95A5.47 5.47 0 0 1 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11A2.98 2.98 0 0 1 22 15c0 1.65-1.35 3-3 3zm-9-3.82l-2.09-2.09L6.5 13.5 10 17l6.01-6.01-1.41-1.41z',
  history: 'M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.95 8.95 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z',
  comment: 'M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM20 4v13.17L18.83 16H4V4h16zM6 12h12v2H6zm0-3h12v2H6zm0-3h12v2H6z',
  video: 'M15 8v8H5V8h10m1-2H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4V7c0-.55-.45-1-1-1z',
  caret: 'M7 10l5 5 5-5z',
  lock: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z',
  search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  undo: 'M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z',
  redo: 'M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 16c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 16h9V7l-3.6 3.6z',
  print: 'M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z',
  paint: 'M18 4V3c0-.55-.45-1-1-1H5c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h12c.55 0 1-.45 1-1V6h1v4H9v11c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-9h8V4h-3z',
  bold: 'M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42zM10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3v-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5z',
  italic: 'M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z',
  strike: 'M10 19h4v-3h-4v3zM5 4v3h5v3h4V7h5V4H5zM3 14h18v-2H3v2z',
  fill: 'M16.56 8.94L7.62 0 6.21 1.41l2.38 2.38-5.15 5.15a1.49 1.49 0 0 0 0 2.12l5.5 5.5c.29.29.68.44 1.06.44s.77-.15 1.06-.44l5.5-5.5c.59-.58.59-1.53 0-2.12zM5.21 10L10 5.21 14.79 10H5.21zM19 11.5s-2 2.17-2 3.5c0 1.1.9 2 2 2s2-.9 2-2c0-1.33-2-3.5-2-3.5z',
  borders: 'M3 3v18h18V3H3zm8 16H5v-6h6v6zm0-8H5V5h6v6zm8 8h-6v-6h6v6zm0-8h-6V5h6v6z',
  merge: 'M5 4h14v2H5zm0 14h14v2H5zM8 9l-3 3 3 3v-2h8v2l3-3-3-3v2H8z',
  alignL: 'M15 15H3v2h12v-2zm0-8H3v2h12V7zM3 13h18v-2H3v2zm0 8h18v-2H3v2zM3 3v2h18V3H3z',
  valign: 'M16 13h-3V3h-2v10H8l4 4 4-4zM4 19v2h16v-2H4z',
  wrap: 'M4 19h6v-2H4v2zM20 5H4v2h16V5zm-3 6H4v2h13.25c1.1 0 2 .9 2 2s-.9 2-2 2H15v-2l-3 3 3 3v-2h2c2.21 0 4-1.79 4-4s-1.79-4-4-4z',
  link: 'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z',
  addComment: 'M22 4c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4V4zm-2 13.17L18.83 16H4V4h16v13.17zM13 5h-2v4H7v2h4v4h2v-4h4V9h-4z',
  chart: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 10h2v7H7zm4-3h2v10h-2zm4 6h2v4h-2z',
  filter: 'M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z',
  sigma: 'M18 4H6v2l6.5 6L6 18v2h12v-3h-7l5-5-5-5h7z',
  up: 'M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  minus: 'M19 13H5v-2h14v2z',
  menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
  spark: 'M12 2c.4 5.4 4.6 9.6 10 10-5.4.4-9.6 4.6-10 10-.4-5.4-4.6-9.6-10-10 5.4-.4 9.6-4.6 10-10z',
  left: 'M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z',
  right: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  people: 'M16.5 13c-1.2 0-3.07.34-4.5 1-1.43-.67-3.3-1-4.5-1C5.33 13 1 14.08 1 16.25V19h22v-2.75c0-2.17-4.33-3.25-6.5-3.25zm-4 4.5h-10v-1.25c0-.54 2.56-1.75 5-1.75s5 1.21 5 1.75v1.25zm9 0H14v-1.25c0-.46-.2-.86-.52-1.22.88-.3 1.96-.53 3.02-.53 2.44 0 5 1.21 5 1.75v1.25zM7.5 12c1.93 0 3.5-1.57 3.5-3.5S9.43 5 7.5 5 4 6.57 4 8.5 5.57 12 7.5 12zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 5.5c1.93 0 3.5-1.57 3.5-3.5S18.43 5 16.5 5 13 6.57 13 8.5s1.57 3.5 3.5 3.5zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z',
};
const mi = (n, s = 20, cls = '') => `<svg class="gs-i ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="${I[n]}"/></svg>`;
// Own-drawn Sheets file icon approximation.
const ICON = `<svg width="28" height="38" viewBox="0 0 28 38"><path d="M2.5 0H18l10 10v25.5a2.5 2.5 0 0 1-2.5 2.5h-23A2.5 2.5 0 0 1 0 35.5v-33A2.5 2.5 0 0 1 2.5 0z" fill="#0f9d58"/><path d="M18 0l10 10h-7.5A2.5 2.5 0 0 1 18 7.5z" fill="#87ceac"/><path d="M6 17h16v12H6zm2 2v2h5v-2zm7 0v2h5v-2zm-7 4v2h5v-2zm7 0v2h5v-2z" fill="#f1f1f1" fill-rule="evenodd"/></svg>`;

const COLS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''); // A..Z rendered; the view clips what doesn't fit
const RH = 21, HW = 46, DW = 100; // row height, row-header width, default column width
const tint = (t) => esc(t).replace(/([A-Z]+\d+(?::[A-Z]+\d+)?)/g, '<span class="gs-ref">$1</span>'); // formula refs in colour
const MENUS = ['File', 'Edit', 'View', 'Insert', 'Format', 'Data', 'Tools', 'Extensions', 'Help'];

export const defaults = {
  title: 'Q4 Budget',
  cells: {
    A1: 'Category', B1: 'Budget', C1: 'Spent', D1: 'Remaining',
    A2: 'Design', B2: 12000, C2: 9800, D2: '=B2-C2',
    A3: 'Engineering', B3: 48000, C3: 41250, D3: '=B3-C3',
    A4: 'Marketing', B4: 18500, C4: 15900, D4: '=B4-C4',
    A5: 'Events', B5: 7200, C5: 6400, D5: '=B5-C5',
    A6: 'Total',
  },
  rows: null, // alternative to cells: [["Name","Score"],["Priya",42]] from A1. Replaces cells; row 1 bold; formats via rowFormats {B:'currency'}
  formats: { B: 'currency', C: 'currency', D: 'currency' }, // column or cell -> currency | number | percent
  bold: ['A1', 'B1', 'C1', 'D1', 'A6'],
  fills: { A1: '#e6f4ea', B1: '#e6f4ea', C1: '#e6f4ea', D1: '#e6f4ea' },
  colWidths: { A: 140 },
  selected: 'B6',
  edit: null, // edit buffer: string while a cell is being edited (shown in the cell and the formula bar)
  range: null, // e.g. "B2:B5" highlighted range
  sheets: ['Sheet1'], activeSheet: 0,
  rowCount: 40,
  users: [{ name: 'Priya Nair', color: '#e8710a' }],
  user: { name: 'Alex Morgan' },
};

const parse = (ref) => { const m = /^([A-Z]+)(\d+)$/.exec(String(ref).toUpperCase()); return m ? { c: COLS.indexOf(m[1]), r: Number(m[2]) } : null; };
const ref = (c, r) => `${COLS[c]}${r}`;
function cellsOf(d) {
  if (!d.rows) return d.cells || {};
  const out = {}; /* rows replace cells entirely */ d.rows.forEach((row, r) => row.forEach((v, c) => { if (v !== '' && v != null) out[ref(c, r + 1)] = v; })); return out;
}
function expand(a, b) {
  const p = parse(a), q = parse(b); if (!p || !q) return [];
  const out = []; for (let r = Math.min(p.r, q.r); r <= Math.max(p.r, q.r); r++) for (let c = Math.min(p.c, q.c); c <= Math.max(p.c, q.c); c++) out.push(ref(c, r));
  return out;
}
/** Evaluate a cell: numbers, text, and simple formulas (=SUM/AVERAGE/MIN/MAX/COUNT of ranges, + - * / with refs). */
export function evaluate(raw, cells, depth = 0) {
  if (typeof raw !== 'string' || raw[0] !== '=') return raw;
  if (depth > 20) return '#REF!';
  const val = (r) => { const v = evaluate(cells[r], cells, depth + 1); const n = typeof v === 'number' ? v : parseFloat(v); return Number.isFinite(n) ? n : 0; };
  const nums = (args) => args.split(',').flatMap((a) => { a = a.trim(); const m = /^([A-Z]+\d+):([A-Z]+\d+)$/.exec(a); if (m) return expand(m[1], m[2]).filter((r) => cells[r] !== undefined && cells[r] !== '').map(val); if (/^[A-Z]+\d+$/.test(a)) return [val(a)]; const n = parseFloat(a); return Number.isFinite(n) ? [n] : []; });
  const FN = { SUM: (a) => a.reduce((x, y) => x + y, 0), AVERAGE: (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0), MIN: (a) => Math.min(...a), MAX: (a) => Math.max(...a), COUNT: (a) => a.length };
  let ex = raw.slice(1).toUpperCase();
  ex = ex.replace(/\b(SUM|AVERAGE|MIN|MAX|COUNT)\(([^()]*)\)/g, (_, f, args) => String(FN[f](nums(args))));
  ex = ex.replace(/\b([A-Z]+\d+)\b/g, (r) => String(val(r)));
  if (!/^[\d+\-*/(). eE]+$/.test(ex)) return '#ERROR!';
  try { const v = Function(`"use strict";return (${ex})`)(); return Number.isFinite(v) ? Math.round(v * 1e10) / 1e10 : '#DIV/0!'; } catch { return '#ERROR!'; }
}
function show(v, f) {
  if (typeof v !== 'number') return esc(v ?? '');
  if (f === 'currency') return (v < 0 ? '-$' : '$') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (f === 'percent') return (v * 100).toFixed(2) + '%';
  if (f === 'number') return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return String(v);
}

function top(d) {
  const users = (d.users || []).map((u) => `<span class="gs-av" style="background:${esc(u.color)};box-shadow:0 0 0 2px ${esc(u.color)}">${esc(initials(u.name).slice(0, 1))}</span>`).join('');
  return `<header class="gs-top"><span class="gs-logo">${ICON}</span>
    <div class="gs-tt"><div class="gs-t1"><span class="gs-title" data-sk="title">${esc(d.title)}</span>${mi('star', 20)}${mi('folder', 20)}${mi('cloud', 20)}</div>
      <div class="gs-menus">${MENUS.map((m) => `<span data-sk="menu.${m.toLowerCase()}">${m}</span>`).join('')}</div></div>
    <span class="gs-sp"></span>${users}<span class="gs-ib">${mi('history', 24)}</span><span class="gs-ib">${mi('comment', 24)}</span><span class="gs-meet">${mi('video', 24)}${mi('caret', 20)}</span>
    <span class="gs-share" data-sk="share">${mi('lock', 18)}<span>Share</span></span><span class="gs-ib gs-gem">${mi('spark', 22)}</span><span class="gs-av me">${esc(initials(d.user?.name || 'A').slice(0, 1))}</span></header>`;
}

function toolbar() {
  const b = (n) => `<span class="gs-tb">${mi(n, 20)}</span>`, sep = '<span class="gs-sep"></span>';
  return `<div class="gs-tools"><span class="gs-menuq">${mi('search', 20)}<span>Menus</span></span>${b('undo')}${b('redo')}${b('print')}${b('paint')}<span class="gs-dd">100%${mi('caret', 18)}</span>${sep}
    <span class="gs-tx">$</span><span class="gs-tx">%</span><span class="gs-tx sm">.0<sub>←</sub></span><span class="gs-tx sm">.00<sub>→</sub></span><span class="gs-dd">123${mi('caret', 18)}</span>${sep}
    <span class="gs-dd wide">Defaults (Ari…${mi('caret', 18)}</span>${sep}<span class="gs-tb">${mi('minus', 18)}</span><span class="gs-size">10</span><span class="gs-tb">${mi('plus', 18)}</span>${sep}
    ${b('bold')}${b('italic')}${b('strike')}<span class="gs-tb gs-a">A<i></i></span>${sep}${b('fill')}${b('borders')}${b('merge')}${sep}${b('alignL')}${b('valign')}${b('wrap')}${sep}${b('link')}${b('addComment')}${b('chart')}${b('filter')}${b('sigma')}
    <span class="gs-sp"></span>${b('up')}</div>`;
}

export function render(d) {
  const cells = cellsOf(d);
  // With rows, the demo styling of the default sheet is ignored: header row bold, formats from rowFormats.
  const fmts = d.rows ? d.rowFormats || {} : d.formats || {};
  const bold = new Set(d.rows ? (d.rows[0] || []).map((_, c) => ref(c, 1)) : d.bold || []);
  const fills = d.rows ? {} : d.fills || {};
  const widths = COLS.map((c) => (d.colWidths || {})[c] || DW);
  const xs = widths.reduce((a, w) => (a.push(a[a.length - 1] + w), a), [0]);
  const N = d.rowCount || 40; const sel = parse(d.selected) || { c: 0, r: 1 };
  const editing = d.edit != null;
  const raw = cells[d.selected];
  const fx = editing ? d.edit : raw ?? '';
  const rng = d.range || (editing && /([A-Z]+\d+):([A-Z]+\d+)/.exec(String(d.edit).toUpperCase())?.[0]) || null;
  const colHead = COLS.map((c, i) => `<div class="gs-ch${i === sel.c ? ' on' : ''}" style="left:${HW + xs[i]}px;width:${widths[i]}px" data-sk="col.${c}">${c}</div>`).join('');
  const rowHead = [...Array(N)].map((_, r) => `<div class="gs-rh${r + 1 === sel.r ? ' on' : ''}" style="top:${r * RH}px" data-sk="row.${r + 1}">${r + 1}</div>`).join('');
  let body = '';
  for (let r = 1; r <= N; r++) for (let c = 0; c < COLS.length; c++) {
    const k = ref(c, r); const v = cells[k]; const has = v !== undefined && v !== '';
    const val = has ? evaluate(v, cells) : '';
    const num = typeof val === 'number';
    const f = fmts[k] || fmts[COLS[c]];
    const style = `left:${xs[c]}px;top:${(r - 1) * RH}px;width:${widths[c]}px${fills[k] ? `;background:${esc(fills[k])}` : ''}`;
    body += `<div class="gs-c${num ? ' n' : ''}${bold.has(k) ? ' b' : ''}${String(val).startsWith('#') ? ' err' : ''}" style="${style}" data-sk="cell.${k}">${has ? (num ? show(val, r === 1 ? null : f) : esc(val)) : ''}</div>`;
  }
  let rangeBox = '';
  if (rng) { const [a, b] = rng.split(':').map(parse); if (a && b) { const c0 = Math.min(a.c, b.c), c1 = Math.max(a.c, b.c), r0 = Math.min(a.r, b.r), r1 = Math.max(a.r, b.r); rangeBox = `<div class="gs-range${editing ? ' f' : ''}" style="left:${xs[c0]}px;top:${(r0 - 1) * RH}px;width:${xs[c1 + 1] - xs[c0]}px;height:${(r1 - r0 + 1) * RH}px"></div>`; } }
  const sx = xs[sel.c], sy = (sel.r - 1) * RH, sw = widths[sel.c];
  const selBox = `<div class="gs-sel${editing ? ' ed' : ''}" style="left:${sx}px;top:${sy}px;width:${sw}px;height:${RH}px">${editing ? '' : '<i></i>'}</div>`;
  const editor = editing ? `<div class="gs-editor" style="left:${sx}px;top:${sy}px;min-width:${sw}px" data-sk="editor" data-sk-bind="edit" data-placeholder="">${String(d.edit).startsWith('=') ? tint(d.edit) : esc(d.edit)}</div>` : '';
  const hint = editing && /^=\s*SUM\(/i.test(d.edit || '') ? `<div class="gs-hint" style="left:${sx}px;top:${sy + RH + 6}px"><b>SUM</b>(value1, [value2, …])</div>` : '';
  const sheets = (d.sheets || ['Sheet1']).map((s, i) => `<span class="gs-sheet${i === (d.activeSheet || 0) ? ' on' : ''}" data-sk="sheet.${i}">${esc(s)}${mi('caret', 18)}</span>`).join('');
  return `<div class="gs">${top(d)}${toolbar()}
    <div class="gs-fbar"><span class="gs-name" data-sk="namebox">${esc(d.selected || '')}${mi('caret', 18)}</span><span class="gs-fx">fx</span>
      <div class="gs-formula" data-sk="formula" data-sk-bind="edit" data-placeholder="">${editing && String(fx).startsWith('=') ? tint(fx) : esc(fx)}</div></div>
    <div class="gs-wrap"><div class="gs-sheetv" data-sk="grid">
      <div class="gs-corner"></div><div class="gs-colh">${colHead}</div><div class="gs-rowh">${rowHead}</div>
      <div class="gs-body" style="width:${xs[xs.length - 1]}px">${body}${rangeBox}${selBox}${editor}${hint}</div></div>
      <aside class="gs-rail"><span class="gs-ra" style="background:#1a73e8"><b>31</b></span><span class="gs-ra" style="background:#fbbc04">${mi('spark', 14)}</span><span class="gs-ra" style="background:#1a73e8"><i class="gs-chk"></i></span><span class="gs-ra" style="background:#1a73e8">${mi('people', 14)}</span><span class="gs-rd"></span>${mi('plus', 20)}</aside></div>
    <footer class="gs-foot"><span class="gs-ib sm" data-sk="addsheet">${mi('plus', 20)}</span><span class="gs-ib sm">${mi('menu', 20)}</span>${sheets}<span class="gs-sp"></span><span class="gs-explore">${mi('spark', 18)}</span><span class="gs-ib sm">${mi('right', 20)}</span></footer></div>`;
}

const ensureCells = (d) => {
  if (d.rows) { d.formats = d.rowFormats || {}; d.bold = (d.rows[0] || []).map((_, c) => ref(c, 1)); d.fills = {}; d.cells = cellsOf(d); d.rows = null; }
  d.cells ||= {}; return d.cells;
};
export const actions = {
  /** Select a cell (ends editing). args: {cell} */
  async select(ctx, { cell = 'A1' } = {}) { const d = ctx.data; d.selected = cell.toUpperCase(); d.edit = null; ctx.rerender(); },
  /** Start editing the selected cell (or {cell}); then type into "editor" or "formula". args: {cell, text} */
  async edit(ctx, { cell, text = '' } = {}) { const d = ctx.data; if (cell) d.selected = cell.toUpperCase(); d.edit = text; ctx.rerender(); },
  /** Write the edit buffer into the selected cell (formulas like =SUM(B2:B5) are evaluated). args: {move: down|right|none} */
  async commit(ctx, { move = 'down' } = {}) {
    const d = ctx.data; if (d.edit == null) return; const cells = ensureCells(d);
    const t = String(d.edit); const n = Number(t.replace(/[$,]/g, ''));
    cells[d.selected] = t.trim() !== '' && !t.startsWith('=') && Number.isFinite(n) ? n : t;
    d.edit = null; d.range = null;
    const p = parse(d.selected); if (p && move === 'down') d.selected = ref(p.c, p.r + 1); else if (p && move === 'right' && p.c < COLS.length - 1) d.selected = ref(p.c + 1, p.r);
    ctx.rerender();
  },
  /** Cancel editing. */
  async cancel(ctx) { ctx.data.edit = null; ctx.rerender(); },
  /** Highlight a range. args: {range: "B2:B5"} (null clears) */
  async range(ctx, { range = null } = {}) { ctx.data.range = range; ctx.rerender(); },
  async set(ctx, args) { Object.assign(ctx.data, args); ctx.rerender(); },
};

const NOTE = 'Built from memory of the 2024+ Material 3 Google Sheets web UI. Needs a real screenshot (reference/google-sheets/) to be trusted.';
export const screens = {
  sheet: { status: 'inferred', reference: null, note: NOTE, example: {} },
  editing: { status: 'inferred', reference: null, note: NOTE + ' Cell editor + formula bar while typing a formula.', example: { selected: 'B6', edit: '=SUM(B2:B5)' } },
};

registerApp('google-sheets', {
  label: 'Google Sheets', dockIcon: 'chrome', menus: ['File', 'Edit', 'View', 'History', 'Bookmarks', 'Profiles', 'Tab', 'Window', 'Help'],
  defaults, render, actions, screens, size: [1440, 860],
});
