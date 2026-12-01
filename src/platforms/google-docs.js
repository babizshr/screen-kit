// Google Docs (web, Material 3 2024+ light theme). Renders inside the ScreenKit Chrome window (page.app = 'google-docs') or standalone.
// Built from memory of the current Google Docs web UI: status 'inferred' until a real screenshot is added to reference/google-docs/.
import { registerApp } from '../core.js';
import { esc, initials } from '../util.js';

const I = {
  star: 'M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z',
  folder: 'M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z',
  cloud: 'M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.99 5.99 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.790-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95A5.47 5.47 0 0 1 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11A2.98 2.98 0 0 1 22 15c0 1.65-1.35 3-3 3zm-9-3.82l-2.09-2.09L6.5 13.5 10 17l6.01-6.01-1.41-1.41z',
  history: 'M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.95 8.95 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z',
  comment: 'M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM20 4v13.17L18.83 16H4V4h16zM6 12h12v2H6zm0-3h12v2H6zm0-3h12v2H6z',
  video: 'M15 8v8H5V8h10m1-2H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4V7c0-.55-.45-1-1-1z',
  caret: 'M7 10l5 5 5-5z',
  lock: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z',
  search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  undo: 'M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z',
  redo: 'M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 16c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 16h9V7l-3.6 3.6z',
  print: 'M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z',
  spell: 'M12.45 16h2.09L9.43 3H7.57L2.46 16h2.09l1.12-3h5.64l1.14 3zm-6.02-5L8.5 5.48 10.57 11H6.43zm15.16.59l-8.09 8.09L9.83 16l-1.41 1.41 5.09 5.09L23 13l-1.41-1.41z',
  paint: 'M18 4V3c0-.55-.45-1-1-1H5c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h12c.55 0 1-.45 1-1V6h1v4H9v11c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-9h8V4h-3z',
  bold: 'M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42zM10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3v-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5z',
  italic: 'M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z',
  under: 'M12 17c3.31 0 6-2.69 6-6V3h-2.5v8c0 1.93-1.57 3.5-3.5 3.5S8.5 12.93 8.5 11V3H6v8c0 3.31 2.69 6 6 6zm-7 2v2h14v-2H5z',
  hilite: 'M17.75 7L14 3.25l-10 10V17h3.75l10-10zm2.96-2.96a1 1 0 0 0 0-1.41L18.37.29a1 1 0 0 0-1.41 0L15 2.25 18.75 6l1.96-1.96z',
  link: 'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z',
  addComment: 'M22 4c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4V4zm-2 13.17L18.83 16H4V4h16v13.17zM13 5h-2v4H7v2h4v4h2v-4h4V9h-4z',
  image: 'M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4.86 8.86l-3 3.87L9 13.14 6 17h12l-3.86-5.14z',
  alignL: 'M15 15H3v2h12v-2zm0-8H3v2h12V7zM3 13h18v-2H3v2zm0 8h18v-2H3v2zM3 3v2h18V3H3z',
  spacing: 'M6 7h2.5L5 3.5 1.5 7H4v10H1.5L5 20.5 8.5 17H6V7zm4-2v2h12V5H10zm0 14h12v-2H10v2zm0-6h12v-2H10v2z',
  checklist: 'M22 7h-9v2h9V7zm0 8h-9v2h9v-2zM5.54 11L2 7.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41L5.54 11zm0 8L2 15.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41L5.54 19z',
  bullets: 'M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z',
  numbers: 'M2 17h2v.5H3v1h1v.5H2v1h3v-4H2v1zm1-9h1V4H2v1h1v3zm-1 3h1.8L2 13.1v.9h3v-1H3.2L5 10.9V10H2v1zm5-6v2h14V5H7zm0 14h14v-2H7v2zm0-6h14v-2H7v2z',
  outdent: 'M11 17h10v-2H11v2zm-8-5l4 4V8l-4 4zm0 9h18v-2H3v2zM3 3v2h18V3H3zm8 6h10V7H11v2zm0 4h10v-2H11v2z',
  indent: 'M3 21h18v-2H3v2zM3 8v8l4-4-4-4zm8 9h10v-2H11v2zM3 3v2h18V3H3zm8 6h10V7H11v2zm0 4h10v-2H11v2z',
  clear: 'M3.27 5L2 6.27l6.97 6.97L6.5 19h3l1.57-3.66L16.73 21 18 19.73 3.55 5.27 3.27 5zM6 5v.18L8.82 8h2.4l-.72 1.68 2.1 2.1L14.21 8H20V5H6z',
  pencil: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
  up: 'M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  minus: 'M19 13H5v-2h14v2z',
  tabs: 'M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z',
  spark: 'M12 2c.4 5.4 4.6 9.6 10 10-5.4.4-9.6 4.6-10 10-.4-5.4-4.6-9.6-10-10 5.4-.4 9.6-4.6 10-10z',
  people: 'M16.5 13c-1.2 0-3.07.34-4.5 1-1.43-.67-3.3-1-4.5-1C5.33 13 1 14.08 1 16.25V19h22v-2.75c0-2.17-4.33-3.25-6.5-3.25zm-4 4.5h-10v-1.25c0-.54 2.56-1.75 5-1.75s5 1.21 5 1.75v1.25zm9 0H14v-1.25c0-.46-.2-.86-.52-1.22.88-.3 1.96-.53 3.02-.53 2.44 0 5 1.21 5 1.75v1.25zM7.5 12c1.93 0 3.5-1.57 3.5-3.5S9.43 5 7.5 5 4 6.57 4 8.5 5.57 12 7.5 12zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 5.5c1.93 0 3.5-1.57 3.5-3.5S18.43 5 16.5 5 13 6.57 13 8.5s1.57 3.5 3.5 3.5zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z',
};
const mi = (n, s = 20, cls = '') => `<svg class="gd-i ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="${I[n]}"/></svg>`;
// Own-drawn Docs file icon approximation.
const ICON = `<svg width="28" height="38" viewBox="0 0 28 38"><path d="M2.5 0H18l10 10v25.5a2.5 2.5 0 0 1-2.5 2.5h-23A2.5 2.5 0 0 1 0 35.5v-33A2.5 2.5 0 0 1 2.5 0z" fill="#4285f4"/><path d="M18 0l10 10h-7.5A2.5 2.5 0 0 1 18 7.5z" fill="#a1c2fa"/><path d="M7 17h14v2H7zm0 4h14v2H7zm0 4h14v2H7zm0 4h10v2H7z" fill="#f1f1f1"/></svg>`;
const MENUS = ['File', 'Edit', 'View', 'Insert', 'Format', 'Tools', 'Extensions', 'Help'];
const STYLE = { title: 'Title', h1: 'Heading 1', h2: 'Heading 2', h3: 'Heading 3', p: 'Normal text', li: 'Normal text' };

export const defaults = {
  title: 'Project brief',
  blocks: [
    { type: 'h1', text: 'Q4 launch: project brief' },
    { type: 'p', text: 'This brief covers the goals, scope and timeline for the Q4 launch of the new onboarding flow. It replaces the draft shared in October.' },
    { type: 'h2', text: 'Goals' },
    { type: 'li', text: 'Cut time-to-first-project from 9 minutes to under 4.' },
    { type: 'li', text: 'Lift week-one retention by 5 points.' },
    { type: 'li', text: 'Ship to 100% of new sign-ups by December 15.' },
    { type: 'h2', text: 'Timeline' },
  ],
  draft: '', // text being typed at the end of the document (target "body")
  draftType: 'p', // style of the draft paragraph: p | h1 | h2 | h3 | li | title
  caret: true, // blinking caret at the end of the draft
  collaborators: [{ name: 'Priya Nair', color: '#e8710a' }, { name: 'Dev Patel', color: '#188038' }],
  cursors: [], // [{name, color, block}] collaborator carets with name flags
  user: { name: 'Alex Morgan' },
  zoom: '100%',
};

function header(d) {
  const users = (d.collaborators || []).map((u, i) => `<span class="gd-av" data-sk="collab.${i}" style="background:${esc(u.color)};box-shadow:0 0 0 2px #f9fbfd,0 0 0 4px ${esc(u.color)}">${esc(initials(u.name).slice(0, 1))}</span>`).join('');
  return `<header class="gd-top"><span class="gd-logo">${ICON}</span>
    <div class="gd-tt"><div class="gd-t1"><span class="gd-name" data-sk="title">${esc(d.title)}</span>${mi('star', 20)}${mi('folder', 20)}${mi('cloud', 20)}</div>
      <div class="gd-menus">${MENUS.map((m) => `<span data-sk="menu.${m.toLowerCase()}">${m}</span>`).join('')}</div></div>
    <span class="gd-sp"></span><span class="gd-avs">${users}</span><span class="gd-ib">${mi('history', 24)}</span><span class="gd-ib">${mi('comment', 24)}</span><span class="gd-meet">${mi('video', 24)}${mi('caret', 20)}</span>
    <span class="gd-share" data-sk="share">${mi('lock', 18)}<span>Share</span></span><span class="gd-ib gd-gem">${mi('spark', 22)}</span><span class="gd-me">${esc(initials(d.user?.name || 'A').slice(0, 1))}</span></header>`;
}

function toolbar(d) {
  const b = (n) => `<span class="gd-tb">${mi(n, 20)}</span>`, sep = '<span class="gd-sep"></span>';
  return `<div class="gd-tools"><span class="gd-menuq">${mi('search', 20)}<span>Menus</span></span>${b('undo')}${b('redo')}${b('print')}${b('spell')}${b('paint')}<span class="gd-dd">${esc(d.zoom)}${mi('caret', 18)}</span>${sep}
    <span class="gd-dd w1" data-sk="style">${STYLE[d.draftType] || 'Normal text'}${mi('caret', 18)}</span>${sep}<span class="gd-dd w2">Arial${mi('caret', 18)}</span>${sep}
    <span class="gd-tb">${mi('minus', 18)}</span><span class="gd-size">11</span><span class="gd-tb">${mi('plus', 18)}</span>${sep}
    ${b('bold')}${b('italic')}${b('under')}<span class="gd-tb gd-a">A<i></i></span>${b('hilite')}${sep}${b('link')}${b('addComment')}${b('image')}${sep}${b('alignL')}${b('spacing')}${b('checklist')}${b('bullets')}${b('numbers')}${b('outdent')}${b('indent')}${b('clear')}
    <span class="gd-sp"></span><span class="gd-mode">${mi('pencil', 18)}<span>Editing</span>${mi('caret', 18)}</span>${b('up')}</div>`;
}

function ruler() {
  let ticks = '';
  for (let i = 0; i <= 68; i++) { const x = i * 12; const inch = i % 8 === 0, half = i % 4 === 0; if (inch && i > 0 && i < 68) ticks += `<text x="${x}" y="15" text-anchor="middle">${i / 8}</text>`; else ticks += `<line x1="${x}" x2="${x}" y1="${half ? 9 : 11}" y2="${half ? 15 : 13}"/>`; }
  return `<div class="gd-ruler"><svg width="816" height="22" viewBox="0 0 816 22"><rect x="0" y="3" width="96" height="16" fill="#e8eaed"/><rect x="720" y="3" width="96" height="16" fill="#e8eaed"/><rect x="96" y="3" width="624" height="16" fill="#fff"/><g transform="translate(96 0)" stroke="#80868b" fill="#5f6368" font-size="9" font-family="Inter,Arial">${ticks}</g>
    <path d="M90 3h12l-6 6z" fill="#1a73e8"/><rect x="90" y="0" width="12" height="3" fill="#1a73e8"/><path d="M714 3h12l-6 6z" fill="#1a73e8"/></svg></div>`;
}

function blockHtml(b, i, cursors) {
  const tag = { title: 'div', h1: 'h1', h2: 'h2', h3: 'h3', p: 'p', li: 'div' }[b.type] || 'p';
  const cur = cursors.filter((c) => c.block === i).map((c) => `<span class="gd-rc" style="--c:${esc(c.color)}"><em>${esc(c.name)}</em></span>`).join('');
  return `<${tag} class="gd-b gd-${esc(b.type)}${b.fresh ? ' fresh' : ''}" data-sk="block.${i}">${esc(b.text)}${cur}</${tag}>`;
}

export function render(d) {
  const blocks = d.blocks || [];
  const empty = !blocks.length;
  const dt = d.draftType || 'p';
  const body = `<div class="gd-b gd-${esc(dt)} gd-draft${d.caret !== false ? ' gd-caret' : ''}" data-sk="body" data-sk-bind="draft" data-placeholder="${empty ? 'Type @ to insert' : ''}">${esc(d.draft || '')}</div>`;
  return `<div class="gd">${header(d)}${toolbar(d)}
    <div class="gd-rulerrow"><span class="gd-outline" data-sk="outline">${mi('tabs', 20)}</span>${ruler()}</div>
    <div class="gd-canvas" data-sk="page"><div class="gd-page">${blocks.map((b, i) => blockHtml(b, i, d.cursors || [])).join('')}${body}</div></div></div>`;
}

export const actions = {
  /** Append a block. args: {type: h1|h2|h3|p|li|title, text} */
  async addBlock(ctx, { type = 'p', text = '' } = {}) { const b = { type, text, fresh: true }; ctx.data.blocks.push(b); ctx.rerender(); await ctx.sleep(500); b.fresh = false; },
  /** Press Enter: the typed draft becomes a block of draftType; args: {next} sets the style of the new empty draft. */
  async enter(ctx, { next } = {}) { const d = ctx.data; if (d.draft) d.blocks.push({ type: d.draftType || 'p', text: d.draft }); d.draft = ''; if (next) d.draftType = next; ctx.rerender(); },
  /** Stream text into the document word by word (e.g. an AI writing). args: {text, type, wps} */
  async write(ctx, { text = '', type = 'p', wps = 10 } = {}) {
    const d = ctx.data; const b = { type, text: '' }; d.blocks.push(b);
    for (const w of text.split(/(?<=\s)/)) { b.text += w; ctx.rerender(); await ctx.sleep(1000 / wps); }
    ctx.rerender();
  },
  /** Change the style of the paragraph being typed. args: {type} */
  async style(ctx, { type = 'p' } = {}) { ctx.data.draftType = type; ctx.rerender(); },
  async set(ctx, args) { Object.assign(ctx.data, args); ctx.rerender(); },
};

const NOTE = 'Built from memory of the 2024+ Material 3 Google Docs web UI. Needs a real screenshot (reference/google-docs/) to be trusted.';
export const screens = {
  document: { status: 'inferred', reference: null, note: NOTE, example: { cursors: [{ name: 'Priya Nair', color: '#e8710a', block: 1 }] } },
  blank: { status: 'inferred', reference: null, note: NOTE + ' Empty document with the "Type @ to insert" hint.', example: { title: 'Untitled document', blocks: [], collaborators: [] } },
};

registerApp('google-docs', {
  label: 'Google Docs', dockIcon: 'chrome', menus: ['File', 'Edit', 'View', 'History', 'Bookmarks', 'Profiles', 'Tab', 'Window', 'Help'],
  defaults, render, actions, screens, size: [1440, 860],
});
