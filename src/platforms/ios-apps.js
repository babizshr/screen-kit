// iPhone apps: iOS home screen, WhatsApp (iOS), Signal (iOS), Claude (iOS), iMessage.
// All render into the 393 x 852 iPhone screen (core draws status bar, Dynamic Island and home indicator on top).
// Class prefixes: ih- (home + shared), wi- (WhatsApp), si- (Signal), ci- (Claude), im- (iMessage).
import { registerApp } from '../core.js';
import { esc, md, initials } from '../util.js';
import { keyboard, appIcon, sparkPaths, APP_LABELS } from './ios.js';

// ---------- shared iOS glyphs (own drawings, 24px grid, SF Symbols-like) ----------
const G = {
  back: '<path d="M15.5 3.5L7 12l8.5 8.5"/>',
  video: '<rect x="1.8" y="6" width="14" height="12" rx="3"/><path d="M15.8 10.4l5.6-3.3v9.8l-5.6-3.3z"/>',
  phone: '<path d="M5.2 3.2h3.1l1.7 4.4-2.2 1.5a11.5 11.5 0 0 0 7.1 7.1l1.5-2.2 4.4 1.7v3.1a2 2 0 0 1-2 2A17.8 17.8 0 0 1 3.2 5.2a2 2 0 0 1 2-2z"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  mic: '<rect x="8.6" y="2.5" width="6.8" height="12" rx="3.4"/><path d="M5.2 11.2a6.8 6.8 0 0 0 13.6 0M12 18.2v3.3"/>',
  camera: '<path d="M2.8 8.6a2 2 0 0 1 2-2h2.6l1.7-2.3h5.8l1.7 2.3h2.6a2 2 0 0 1 2 2v9.6a2 2 0 0 1-2 2H4.8a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.7"/>',
  smile: '<circle cx="12" cy="12" r="9.2"/><path d="M8 14.2a4.8 4.8 0 0 0 8 0"/><circle cx="9" cy="9.6" r=".6" fill="currentColor"/><circle cx="15" cy="9.6" r=".6" fill="currentColor"/>',
  up: '<path d="M12 19.5V5M5.8 11.2L12 5l6.2 6.2"/>',
  sticker: '<path d="M20.5 12.5V7a3.5 3.5 0 0 0-3.5-3.5H7A3.5 3.5 0 0 0 3.5 7v10A3.5 3.5 0 0 0 7 20.5h5.5zM20.5 12.5H16a3.5 3.5 0 0 0-3.5 3.5v4.5"/>',
  wave: '<path d="M4 10v4M8 6.5v11M12 3.5v17M16 7.5v9M20 10v4"/>',
  menu: '<path d="M3.5 8h17M3.5 16h11"/>',
  compose: '<path d="M11 3.8H6.3a2.5 2.5 0 0 0-2.5 2.5v11.4a2.5 2.5 0 0 0 2.5 2.5h11.4a2.5 2.5 0 0 0 2.5-2.5V13"/><path d="M18.2 2.9l2.9 2.9-8.5 8.5-3.8.9.9-3.8z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.3 15.3L20.5 20.5"/>',
  dots: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>',
  chevr: '<path d="M9 4.5l7.5 7.5L9 19.5"/>',
  chevd: '<path d="M5 9l7 7 7-7"/>',
  sliders: '<path d="M3.5 7.5h9M17.5 7.5h3M3.5 16.5h3M11.5 16.5h9"/><circle cx="15" cy="7.5" r="2.5"/><circle cx="9" cy="16.5" r="2.5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  thumb: '<path d="M7.5 10.5l3.6-6.6a1.9 1.9 0 0 1 3.5 1.3L14 9h5a2 2 0 0 1 2 2.3l-1.1 6.8A2.2 2.2 0 0 1 17.7 20H7.5zM7.5 10.5H4v9.5h3.5"/>',
  thumbd: '<path d="M16.5 13.5l-3.6 6.6a1.9 1.9 0 0 1-3.5-1.3L10 15H5a2 2 0 0 1-2-2.3l1.1-6.8A2.2 2.2 0 0 1 6.3 4h10.2zM16.5 13.5H20V4h-3.5"/>',
  retry: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4v4.5H15"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1.2"/><path d="M4.5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5V9M10 13h4"/>',
  status: '<circle cx="12" cy="12" r="8.5" stroke-dasharray="11.5 2"/><circle cx="12" cy="12" r="4.2"/>',
  people: '<circle cx="9" cy="8" r="3.3"/><path d="M2.8 19.5a6.2 6.2 0 0 1 12.4 0"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14a5 5 0 0 1 5 5"/>',
  chats: '<path d="M12 3.5c-4.8 0-8.5 3.4-8.5 7.6 0 2.2 1 4.2 2.7 5.6l-.8 3.8 4.1-2a9.6 9.6 0 0 0 2.5.3c4.8 0 8.5-3.4 8.5-7.7S16.8 3.5 12 3.5z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8l1.6 2.3 2.7-.6.6 2.7 2.4 1.4-1.2 2.5 1.2 2.5-2.4 1.4-.6 2.7-2.7-.6L12 21.2l-1.6-2.3-2.7.6-.6-2.7-2.4-1.4 1.2-2.5-1.2-2.5 2.4-1.4.6-2.7 2.7.6z"/>',
};
const ic = (n, s = 24, w = 2, cls = '') => `<svg class="ih-g ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${G[n] || ''}</svg>`;
const PLANE = '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.4l17.4-7.5a1 1 0 0 0 0-1.8L3.4 3.6a.9.9 0 0 0-1.2 1.1L4.6 11l9 1-9 1-2.4 6.3a.9.9 0 0 0 1.2 1.1z"/></svg>';
const kb = (d, dark) => (d.keyboard ? `<div class="ih-kb">${keyboard({ dark })}</div>` : '');
const lines = (t) => esc(t).replace(/\n/g, '<br>');
const COLORS = ['#25d366', '#53bdeb', '#ffb02e', '#ff6f61', '#a78bfa', '#06cf9c', '#f472b6', '#fb923c'];
const hue = (name) => COLORS[[...String(name)].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];
const av = (cls, name, size, color, extra = '') => `<span class="${cls}" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.42)}px;${color ? `background:${color};` : ''}${extra}">${esc(initials(name))}</span>`;
// shared input actions for the chat apps
const chatActions = {
  /** Tap the field: keyboard up. */
  async focus(ctx) { ctx.data.keyboard = true; ctx.rerender(); },
  /** Keyboard down. */
  async blur(ctx) { ctx.data.keyboard = false; ctx.rerender(); },
  async typing(ctx, { on = true } = {}) { ctx.data.typing = on; ctx.rerender(); },
  async screen(ctx, { screen }) { ctx.data.screen = screen; ctx.rerender(); },
  async set(ctx, args) { Object.assign(ctx.data, args); ctx.rerender(); },
};

// =====================================================================================
// 1) iOS home screen
// =====================================================================================
const homeDefaults = {
  wallpaper: '', // image path/URL; empty = built-in gradient
  apps: ['facetime', 'calendar', 'photos', 'camera', 'mail', 'notes', 'reminders', 'clock', 'weather', 'maps', 'appstore', 'settings', 'whatsapp', 'signal', 'claude', 'gmail'],
  dock: ['phone', 'safari', 'messages', 'music'],
  badges: {}, // {whatsapp: 3}
  labels: {}, // override labels {claude: 'Claude'}
  icons: {}, // custom icon images {name: 'path.png'}
  pager: 'dots', // dots | search (iOS 17+ "Search" pill)
  pages: 2, page: 0,
  weekday: 'Tuesday', date: '1',
  pressed: null, // app name drawn dimmed (tap feedback)
};
function homeIcon(d, name, inDock) {
  const badge = d.badges?.[name];
  return `<div class="ih-app${d.pressed === name ? ' down' : ''}" data-sk="app.${esc(name)}"><span class="ih-ic">${appIcon(name, { size: 62, weekday: d.weekday, date: d.date, image: d.icons?.[name] })}${badge ? `<em class="ih-badge">${esc(badge)}</em>` : ''}</span>${inDock ? '' : `<span class="ih-lb">${esc(d.labels?.[name] || APP_LABELS[name] || name)}</span>`}</div>`;
}
function homeRender(d) {
  const wp = d.wallpaper ? `background:#000 url("${esc(d.wallpaper)}") center/cover` : '';
  const pager = d.pager === 'search'
    ? `<div class="ih-search" data-sk="search">${ic('search', 13, 2.4)}<span>Search</span></div>`
    : `<div class="ih-dots" data-sk="dots">${Array.from({ length: d.pages }, (_, i) => `<i class="${i === d.page ? 'on' : ''}"></i>`).join('')}</div>`;
  return `<div class="ih" style="${wp}"><div class="ih-grid">${d.apps.map((a) => homeIcon(d, a)).join('')}</div>${pager}
    <div class="ih-dock" data-sk="dock">${d.dock.map((a) => homeIcon(d, a, true)).join('')}</div></div>`;
}
const homeActions = {
  /** Tap feedback on an icon. args: {app} */
  async press(ctx, { app }) { ctx.data.pressed = app; ctx.rerender(); await ctx.sleep(180); ctx.data.pressed = null; ctx.rerender(); },
  /** Set a red badge. args: {app, count} (0 removes it) */
  async badge(ctx, { app, count }) { ctx.data.badges = { ...ctx.data.badges, [app]: count }; ctx.rerender(); },
  async set(ctx, args) { Object.assign(ctx.data, args); ctx.rerender(); },
};
registerApp('ios-home', {
  label: 'Home Screen', device: 'ios', statusBar: () => 'light',
  defaults: homeDefaults, render: homeRender, actions: homeActions,
  screens: {
    home: { status: 'inferred', reference: null, note: 'iOS 18 home screen from memory: 4-column grid, page dots, translucent dock. App icons are own simplified drawings (no vendor artwork). Needs a screenshot.', example: { badges: { whatsapp: 2 } } },
    'home-search': { status: 'inferred', reference: null, note: 'Same with the iOS 17+ "Search" pill instead of page dots.', example: { pager: 'search' } },
  },
});

// =====================================================================================
// 2) WhatsApp (iOS)
// =====================================================================================
const WTICK = (state) => `<svg class="wi-tick ${state}" viewBox="0 0 16 11" width="16" height="11">${state === 'sent' ? '<path d="M11.1.7L4.9 7.1 2.8 5.4l-.9 1 3 2.4 7.1-7.2z"/>' : '<path d="M11.1.7L4.9 7.1 2.8 5.4l-.9 1 3 2.4 7.1-7.2zM15.1.7L8.9 7.1l-.6-.5-.8.9 1.4 1.2 7.1-7.2z"/>'}</svg>`;
const waDefaults = {
  theme: 'dark', screen: 'chat', // chat | chats
  contact: { name: 'Sherpa', status: 'online', color: '#25d366' },
  messages: [], draft: '', typing: false, keyboard: false,
  day: '', clock: '9:41', backCount: 0,
  chats: [
    { name: 'Priya Nair', last: 'See you at 7 then', time: '08:12' },
    { name: 'Hiking group', last: 'Dev: Photos are up', time: 'Yesterday', unread: 3 },
    { name: 'Dev Patel', last: 'Voice message', time: 'Yesterday', ticks: 'read' },
    { name: 'Family', last: 'Dinner on Sunday?', time: 'Monday' },
    { name: 'Book club', last: 'Next one is in December', time: '28/11/2026' },
  ],
  archived: 2, filter: 'All',
};
function waBubble(m, i, all) {
  const me = m.from === 'me'; const prev = all[i - 1]; const first = !prev || prev.from !== m.from;
  return `<div class="wi-b ${me ? 'out' : 'in'}${first ? ' first' : ''}" data-sk="msg.${i}"><span class="tx">${lines(m.text)}</span><span class="mt">${esc(m.time || '')}${me ? WTICK(m.ticks || 'read') : ''}</span></div>`;
}
function waChat(d) {
  const c = d.contact; const dark = d.theme !== 'light';
  // both states rendered; CSS (:has) shows the send arrow as soon as the field has text, also while a flow types
  const send = `<span class="wi-send" data-sk="send"><i class="e">${ic('mic', 21, 2)}</i><i class="f">${PLANE}</i></span>`;
  return `<div class="wi-head"><span class="wi-back" data-sk="back">${ic('back', 24, 2.6)}${d.backCount ? `<b>${esc(d.backCount)}</b>` : ''}</span>
      <span class="wi-who" data-sk="header">${av('wi-av', c.name, 36, c.color || hue(c.name))}<span class="nm"><b>${esc(c.name)}</b><small data-sk="status">${d.typing ? 'typing…' : esc(c.status || '')}</small></span></span>
      <span class="wi-hi" data-sk="video">${ic('video', 27, 1.8)}</span><span class="wi-hi" data-sk="call">${ic('phone', 23, 1.8)}</span></div>
    <div class="wi-msgs" data-sk="messages" data-sk-scroll="bottom">${d.day ? `<div class="wi-day">${esc(d.day)}</div>` : ''}${d.messages.map(waBubble).join('')}${d.typing ? '<div class="wi-b in first wi-typing"><i></i><i></i><i></i></div>' : ''}</div>
    <div class="wi-bar${d.keyboard ? ' kb' : ''}"><span class="wi-plus" data-sk="attach">${ic('plus', 26, 2)}</span>
      <div class="wi-field" data-sk="field"><span class="wi-emo" data-sk="emoji">${ic('smile', 22, 1.7)}</span><div class="wi-input" data-sk="input" data-sk-bind="draft" data-placeholder="Message">${esc(d.draft)}</div></div>${send}</div>${kb(d, dark)}`;
}
function waRow(c, i) {
  return `<div class="wi-row" data-sk="chat.${i}">${av('wi-av', c.name, 52, c.color || hue(c.name))}<div class="wi-rt"><div class="r1"><b>${esc(c.name)}</b><span class="${c.unread ? 'g' : ''}">${esc(c.time || '')}</span></div><div class="r2"><span>${c.ticks ? WTICK(c.ticks) : ''}${esc(c.last || '')}</span>${c.unread ? `<em>${esc(c.unread)}</em>` : ''}</div></div></div>`;
}
function waChats(d) {
  const last = d.messages[d.messages.length - 1]; const c = d.contact;
  const top = last || d.typing ? [{ name: c.name, color: c.color, last: d.typing ? 'typing…' : last.text, time: last?.time || d.clock, ticks: !d.typing && last?.from === 'me' ? last.ticks || 'read' : null, unread: 0 }] : [];
  const rows = [...top, ...d.chats];
  const tabs = [['updates', 'status', 'Updates'], ['calls', 'phone', 'Calls'], ['communities', 'people', 'Communities'], ['chats', 'chats', 'Chats'], ['settings', 'gear', 'Settings']];
  return `<div class="wi-lhead"><span class="wi-circ" data-sk="more">${ic('dots', 20, 2)}</span><span class="sp"></span><span class="wi-circ" data-sk="camera">${ic('camera', 20, 1.8)}</span><span class="wi-circ g" data-sk="new">${ic('plus', 18, 2.6)}</span></div>
    <div class="wi-list" data-sk="list"><h1>Chats</h1><div class="wi-search" data-sk="search">${ic('search', 17, 2.2)}<span>Ask Meta AI or Search</span></div>
      <div class="wi-chips">${['All', 'Unread', 'Favourites', 'Groups'].map((f) => `<span class="${d.filter === f ? 'on' : ''}" data-sk="filter.${f.toLowerCase()}">${f}</span>`).join('')}<span class="pl">${ic('plus', 14, 2.4)}</span></div>
      ${d.archived ? `<div class="wi-arch" data-sk="archived">${ic('archive', 20, 1.7)}<b>Archived</b><span>${esc(d.archived)}</span></div>` : ''}
      ${rows.map(waRow).join('')}</div>
    <div class="wi-tabs">${tabs.map(([k, g, l]) => `<span class="${k === 'chats' ? 'on' : ''}" data-sk="tab.${k}">${ic(g, 25, 1.7)}<small>${l}</small></span>`).join('')}</div>`;
}
function waRender(d) {
  return `<div class="wi ${d.theme === 'light' ? 'light' : ''} ${d.screen === 'chats' ? 'wi-chats' : ''}">${d.screen === 'chats' ? waChats(d) : waChat(d)}</div>`;
}
const waActions = {
  ...chatActions,
  /** Send the draft (or args.text). Ticks go sent → delivered → read. args: {read=true} */
  async send(ctx, { read = true, text } = {}) {
    const d = ctx.data; const t = text || d.draft; if (!t) return;
    const m = { from: 'me', text: t, time: d.clock, ticks: 'sent' }; d.messages.push(m); d.draft = ''; ctx.rerender();
    await ctx.sleep(500); m.ticks = 'delivered'; ctx.rerender();
    if (read) { await ctx.sleep(700); m.ticks = 'read'; ctx.rerender(); }
  },
  /** Incoming message with "typing…" in the header first. args: {text, typingMs=1200, time} */
  async receive(ctx, { text, typingMs = 1200, time }) {
    const d = ctx.data; d.typing = true; ctx.rerender(); await ctx.sleep(typingMs);
    d.typing = false; d.messages.push({ from: 'them', text, time: time || d.clock }); ctx.rerender();
  },
};
const waExample = { messages: [
  { from: 'them', text: 'Script v3 is ready for your approval.\n1. Approve v3, or what should change?\n2. Keep row 8, or cut it?', time: '20:15' },
  { from: 'me', text: 'Approve v3', time: '20:20', ticks: 'read' }] };
registerApp('whatsapp-ios', {
  label: 'WhatsApp', device: 'ios', statusBar: (d) => (d.theme === 'light' ? 'dark' : 'light'),
  defaults: waDefaults, render: waRender, actions: waActions,
  screens: {
    chat: { status: 'partial', reference: 'reference/ios/README.md', note: 'Dark chat copied from an open-mock screenshot (header, bubble and bar colours sampled). Real WhatsApp iOS shows camera + mic outside the field when empty; send a real screenshot to make it exact.', example: waExample },
    'chat-light': { status: 'inferred', reference: null, note: 'Light theme colours from WhatsApp web/desktop light; iOS layout as dark. Needs a screenshot.', example: { theme: 'light', ...waExample } },
    'chat-keyboard': { status: 'inferred', reference: null, note: 'Chat with the iOS keyboard up and a draft. Keyboard drawn from memory.', example: { ...waExample, keyboard: true, draft: 'Keep row 8' } },
    chats: { status: 'inferred', reference: null, note: 'Chats list (2024+ iOS layout: large title, search, filter chips, tab bar) from memory. Needs a screenshot.', example: { screen: 'chats', ...waExample } },
  },
});

// =====================================================================================
// 3) Signal (iOS)
// =====================================================================================
const SCHECK = (s) => s === 'read'
  ? '<svg class="si-st" width="17" height="11" viewBox="0 0 17 11"><circle cx="5.5" cy="5.5" r="5" fill="currentColor"/><circle cx="11.5" cy="5.5" r="5" fill="currentColor" stroke="var(--obg)" stroke-width="1"/><path d="M8.8 5.6l1.9 1.9 3.3-3.4" fill="none" stroke="var(--obg)" stroke-width="1.3"/></svg>'
  : s === 'delivered'
    ? '<svg class="si-st" width="17" height="11" viewBox="0 0 17 11" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="5.5" cy="5.5" r="4.6"/><circle cx="11.5" cy="5.5" r="4.6" fill="var(--obg)"/><path d="M9.2 5.6l1.6 1.6 2.8-2.9"/></svg>'
    : '<svg class="si-st" width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="5.5" cy="5.5" r="4.6"/><path d="M3.3 5.6l1.6 1.6 2.8-2.9"/></svg>';
const sgDefaults = {
  theme: 'light', contact: { name: 'Priya Nair', color: '' }, messages: [], draft: '', typing: false, keyboard: false, day: 'Today', clock: '9:41',
};
function sgRender(d) {
  const c = d.contact; const dark = d.theme === 'dark';
  const msgs = d.messages.map((m, i) => {
    const me = m.from === 'me'; const nx = d.messages[i + 1]; const pv = d.messages[i - 1];
    const cls = `${me ? 'out' : 'in'}${pv && pv.from === m.from ? ' cont' : ''}${nx && nx.from === m.from ? ' more' : ''}`;
    return `<div class="si-b ${cls}" data-sk="msg.${i}"><span class="tx">${lines(m.text)}</span><span class="mt">${esc(m.time || '')}${me ? SCHECK(m.ticks || 'read') : ''}</span></div>`;
  }).join('');
  const right = `<span class="si-e"><span class="si-ib" data-sk="camera">${ic('camera', 25, 1.7)}</span><span class="si-ib" data-sk="mic">${ic('mic', 24, 1.8)}</span></span><span class="si-sendb" data-sk="send">${ic('up', 19, 2.6)}</span>`;
  return `<div class="si ${dark ? 'dark' : ''}">
    <div class="si-head"><span class="si-back" data-sk="back">${ic('back', 24, 2.6)}</span>
      <span class="si-who" data-sk="header">${av('si-av', c.name, 32, c.color || '')}<b>${esc(c.name)}</b></span>
      <span class="si-hi" data-sk="video">${ic('video', 26, 1.7)}</span><span class="si-hi" data-sk="call">${ic('phone', 22, 1.7)}</span></div>
    <div class="si-msgs" data-sk="messages" data-sk-scroll="bottom">${d.day ? `<div class="si-day">${esc(d.day)}</div>` : ''}${msgs}${d.typing ? '<div class="si-b in si-typing"><i></i><i></i><i></i></div>' : ''}</div>
    <div class="si-bar${d.keyboard ? ' kb' : ''}"><span class="si-ib" data-sk="attach">${ic('plus', 26, 1.8)}</span>
      <div class="si-field" data-sk="field"><div class="si-input" data-sk="input" data-sk-bind="draft" data-placeholder="Message">${esc(d.draft)}</div><span class="si-stk" data-sk="sticker">${ic('sticker', 21, 1.7)}</span></div>${right}</div>${kb(d, dark)}</div>`;
}
const sgActions = {
  ...chatActions,
  /** Send the draft (or args.text). Status sent → delivered → read. args: {read=true} */
  async send(ctx, { read = true, text } = {}) {
    const d = ctx.data; const t = text || d.draft; if (!t) return;
    const m = { from: 'me', text: t, time: d.clock, ticks: 'sent' }; d.messages.push(m); d.draft = ''; ctx.rerender();
    await ctx.sleep(500); m.ticks = 'delivered'; ctx.rerender();
    if (read) { await ctx.sleep(800); m.ticks = 'read'; ctx.rerender(); }
  },
  /** Incoming message with a typing bubble first. args: {text, typingMs=1200, time} */
  async receive(ctx, { text, typingMs = 1200, time }) {
    const d = ctx.data; d.typing = true; ctx.rerender(); await ctx.sleep(typingMs);
    d.typing = false; d.messages.push({ from: 'them', text, time: time || d.clock }); ctx.rerender();
  },
};
const sgExample = { messages: [
  { from: 'them', text: 'Are we still on for the review at 3?', time: '9:32' },
  { from: 'me', text: 'Yes! I\'ll bring the new draft.', time: '9:35', ticks: 'read' },
  { from: 'me', text: 'Sending it over now', time: '9:35', ticks: 'read' }] };
registerApp('signal-ios', {
  label: 'Signal', device: 'ios', statusBar: (d) => (d.theme === 'dark' ? 'light' : 'dark'),
  defaults: sgDefaults, render: sgRender, actions: sgActions,
  screens: {
    chat: { status: 'inferred', reference: null, note: 'Signal iOS conversation from memory (blue #2c6bed outgoing, grey incoming, + / field / camera / mic composer). Needs a screenshot.', example: sgExample },
    'chat-dark': { status: 'inferred', reference: null, note: 'Dark theme, from memory. Needs a screenshot.', example: { theme: 'dark', ...sgExample } },
  },
});

// =====================================================================================
// 4) Claude (iOS)
// =====================================================================================
const SPARK = (s, color = '#d97757', cls = '') => `<svg class="ci-spark ${cls}" width="${s}" height="${s}" viewBox="0 0 60 60">${sparkPaths(color, 22, 30, 30, 5.2)}</svg>`;
const clDefaults = {
  theme: 'light', title: '', user: { name: 'Alex' }, greeting: '', // greeting: empty = "How can I help you this morning, <name>?"
  messages: [], draft: '', thinking: false, streaming: false, keyboard: false, model: 'Opus 4.5',
};
function clRender(d) {
  const dark = d.theme === 'dark'; const empty = !d.messages.length;
  const msgs = d.messages.map((m, i) => (m.role === 'user'
    ? `<div class="ci-user" data-sk="msg.${i}">${lines(m.text)}</div>`
    : `<div class="ci-ai" data-sk="msg.${i}">${md(m.text)}${!m.streaming ? `<div class="ci-acts">${ic('copy', 18, 1.6)}${ic('thumb', 18, 1.6)}${ic('thumbd', 18, 1.6)}${ic('retry', 18, 1.6)}</div>` : ''}</div>`)).join('');
  const body = empty
    ? `<div class="ci-empty" data-sk="greeting">${SPARK(44)}<h1>${esc(d.greeting || (d.user?.name ? `How can I help you this morning, ${d.user.name}?` : 'How can I help you today?'))}</h1></div>`
    : `<div class="ci-msgs" data-sk="messages" data-sk-scroll="bottom">${msgs}${d.thinking || d.streaming ? `<div class="ci-think">${SPARK(26, '#d97757', 'spin')}</div>` : ''}</div>`;
  const act = (d.thinking || d.streaming) ? '<span class="ci-go stop" data-sk="send"><i></i></span>'
    : `<span class="ci-e"><span class="ci-mic" data-sk="mic">${ic('mic', 20, 1.8)}</span><span class="ci-go voice" data-sk="voice">${ic('wave', 18, 2.2)}</span></span><span class="ci-go ci-f" data-sk="send">${ic('up', 18, 2.6)}</span>`;
  return `<div class="ci ${dark ? 'dark' : ''}">
    <div class="ci-top"><span class="ci-tb" data-sk="menu">${ic('menu', 24, 2)}</span><span class="ci-ttl" data-sk="title">${esc(d.title || '')}${d.title ? ic('chevd', 12, 2.4) : ''}</span><span class="ci-tb" data-sk="new">${ic('compose', 23, 1.8)}</span></div>
    ${body}
    <div class="ci-dock${d.keyboard ? ' kb' : ''}"><div class="ci-box" data-sk="box"><div class="ci-input" data-sk="input" data-sk-bind="draft" data-placeholder="${empty ? 'Chat with Claude' : 'Reply to Claude'}">${esc(d.draft)}</div>
      <div class="ci-row"><span class="ci-rb" data-sk="plus">${ic('plus', 20, 1.9)}</span><span class="ci-rb" data-sk="tools">${ic('sliders', 20, 1.8)}</span><span class="sp"></span><span class="ci-model" data-sk="model">${esc(d.model)}${ic('chevd', 11, 2.4)}</span>${act}</div></div></div>${kb(d, dark)}</div>`;
}
const clActions = {
  ...chatActions,
  /** Your draft (or args.text) becomes a user message; Claude starts "thinking"; keyboard goes down. */
  async send(ctx, { text } = {}) {
    const d = ctx.data; const t = text || d.draft; if (!t) return;
    d.messages.push({ role: 'user', text: t }); d.draft = ''; d.thinking = true; d.keyboard = false; ctx.rerender();
  },
  /** Stream an assistant reply word by word. args: {text, wps=14, title} */
  async reply(ctx, { text = '', wps = 14, title }) {
    const d = ctx.data; if (title) d.title = title;
    d.thinking = false; const msg = { role: 'assistant', text: '', streaming: true }; d.messages.push(msg); d.streaming = true;
    const words = text.split(/(\s+)/);
    for (let i = 0; i < words.length; i++) { msg.text += words[i]; if (!ctx.instant && i % 2 === 0) { ctx.rerender(); await ctx.sleep(1000 / wps); } }
    msg.streaming = false; d.streaming = false; ctx.rerender();
  },
  async thinking(ctx, { on = true } = {}) { ctx.data.thinking = on; ctx.rerender(); },
  async newChat(ctx) { Object.assign(ctx.data, { messages: [], title: '', draft: '', thinking: false, streaming: false }); ctx.rerender(); },
};
const clExample = { title: 'Weekend trip ideas', messages: [
  { role: 'user', text: 'Plan a relaxed weekend in Lisbon for two.' },
  { role: 'assistant', text: 'Here\'s an easy-going plan:\n\n**Saturday**\n\n- Morning in Alfama, ride tram 28\n- Sunset at a miradouro\n\n**Sunday**\n\n- Belém pastries, then the riverside walk to LX Factory\n\nWant restaurant picks too?' }] };
registerApp('claude-ios', {
  label: 'Claude', device: 'ios', statusBar: (d) => (d.theme === 'dark' ? 'light' : 'dark'),
  defaults: clDefaults, render: clRender, actions: clActions,
  screens: {
    chat: { status: 'inferred', reference: null, note: 'Claude iOS chat from memory: menu / title / new-chat top bar, right-aligned user bubble, plain assistant text, rounded composer. Real app uses a serif for the greeting (not bundled). Needs a screenshot.', example: clExample },
    'chat-dark': { status: 'inferred', reference: null, note: 'Dark theme (#262624), from memory. Needs a screenshot.', example: { theme: 'dark', ...clExample } },
    empty: { status: 'inferred', reference: null, note: 'New chat greeting with the Claude spark. From memory. Needs a screenshot.', example: {} },
  },
});

// =====================================================================================
// 5) iMessage (iOS Messages)
// =====================================================================================
const imDefaults = {
  theme: 'light', contact: { name: 'Priya Nair' }, messages: [], draft: '', typing: false, keyboard: false,
  service: 'iMessage', stamp: 'Today 9:41', clock: '9:41', backCount: 0, receipt: 'Delivered', // under your last message: Delivered | Read 9:41 | ''
};
function imRender(d) {
  const c = d.contact; const dark = d.theme === 'dark';
  const n = d.messages.length;
  const msgs = d.messages.map((m, i) => {
    const me = m.from === 'me'; const nx = d.messages[i + 1]; const pv = d.messages[i - 1];
    const tail = !nx || nx.from !== m.from;
    const cls = `${me ? 'out' : 'in'}${tail ? ' tail' : ''}${pv && pv.from !== m.from ? ' gap' : ''}`;
    const rc = me && i === n - 1 && d.receipt ? `<div class="im-rc" data-sk="receipt">${esc(d.receipt)}</div>` : '';
    return `<div class="im-b ${cls}" data-sk="msg.${i}">${lines(m.text)}</div>${rc}`;
  }).join('');
  const [s1, ...s2] = String(d.stamp || '').split(' ');
  const right = `<span class="im-mic" data-sk="mic">${ic('mic', 21, 1.8)}</span><span class="im-go" data-sk="send">${ic('up', 17, 2.8)}</span>`;
  return `<div class="im ${dark ? 'dark' : ''}">
    <div class="im-head"><span class="im-back" data-sk="back">${ic('back', 25, 2.6)}${d.backCount ? `<b>${esc(d.backCount)}</b>` : ''}</span>
      <span class="im-who" data-sk="header">${av('im-av', c.name, 54, c.color || '')}<span class="nm">${esc(c.name)}${ic('chevr', 9, 3)}</span></span>
      <span class="im-vid" data-sk="video">${ic('video', 27, 1.9)}</span></div>
    <div class="im-msgs" data-sk="messages" data-sk-scroll="bottom">${d.stamp ? `<div class="im-stamp">${esc(d.service)}<br><b>${esc(s1)}</b> ${esc(s2.join(' '))}</div>` : ''}${msgs}${d.typing ? `<div class="im-b in tail${n && d.messages[n - 1].from === 'me' ? ' gap' : ''} im-typing"><i></i><i></i><i></i></div>` : ''}</div>
    <div class="im-bar${d.keyboard ? ' kb' : ''}"><span class="im-plus" data-sk="attach">${ic('plus', 20, 2.2)}</span>
      <div class="im-field" data-sk="field"><div class="im-input" data-sk="input" data-sk-bind="draft" data-placeholder="${esc(d.service)}">${esc(d.draft)}</div>${right}</div></div>${kb(d, dark)}</div>`;
}
const imActions = {
  ...chatActions,
  /** Send the draft (or args.text). Receipt shows "Delivered", then "Read <clock>" if read:true. */
  async send(ctx, { read = false, text } = {}) {
    const d = ctx.data; const t = text || d.draft; if (!t) return;
    d.receipt = ''; d.messages.push({ from: 'me', text: t }); d.draft = ''; ctx.rerender();
    await ctx.sleep(450); d.receipt = 'Delivered'; ctx.rerender();
    if (read) { await ctx.sleep(900); d.receipt = `Read ${d.clock}`; ctx.rerender(); }
  },
  /** Incoming message with a typing bubble first. args: {text, typingMs=1200} */
  async receive(ctx, { text, typingMs = 1200 }) {
    const d = ctx.data; d.typing = true; ctx.rerender(); await ctx.sleep(typingMs);
    d.typing = false; d.messages.push({ from: 'them', text }); ctx.rerender();
  },
};
const imExample = { messages: [
  { from: 'them', text: 'Are you coming to the farmers market tomorrow?' },
  { from: 'them', text: 'They have the good peaches again' },
  { from: 'me', text: 'Yes! What time?' },
  { from: 'them', text: 'Around 10?' },
  { from: 'me', text: 'Perfect, see you there' }] };
registerApp('imessage', {
  label: 'Messages', device: 'ios', statusBar: (d) => (d.theme === 'dark' ? 'light' : 'dark'),
  defaults: imDefaults, render: imRender, actions: imActions,
  screens: {
    chat: { status: 'inferred', reference: null, note: 'iOS 18 Messages conversation from memory (centered avatar header, blue/grey bubbles with tails, Delivered receipt, + and iMessage pill). Needs a screenshot.', example: imExample },
    'chat-keyboard': { status: 'inferred', reference: null, note: 'With keyboard and a draft. From memory.', example: { ...imExample, keyboard: true, draft: 'On my way' } },
  },
});
