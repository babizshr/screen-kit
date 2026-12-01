// Signal Desktop (macOS app, dark default + light). Built from memory of Signal Desktop 7.x (2025): nav rail, chat list, conversation.
// No reference screenshot yet: every screen is `inferred`.
import { registerApp } from '../core.js';
import { esc, lights, initials } from '../util.js';

// Signal's avatar palette: pastel background + saturated initials.
const AV = [['#e3e3fe', '#3838f5'], ['#dde7fc', '#1251d3'], ['#d8e8f0', '#086da0'], ['#cde4cd', '#067906'], ['#eae0f8', '#661aff'], ['#f5e3fe', '#9f00f0'], ['#f6d8ec', '#b8057c'], ['#f5d7d7', '#be0404'], ['#fef5d0', '#836b01'], ['#eae6d5', '#7d6f40']];
const hash = (s) => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const avatar = (name, size = 48) => { const [bg, fg] = AV[hash(name) % AV.length]; return `<span class="sg-av" style="width:${size}px;height:${size}px;font-size:${Math.round(size * .38)}px;background:${bg};color:${fg}">${esc(initials(name))}</span>`; };

// Own-drawn Signal-style icons (24px grid).
const S = {
  chats: '<path d="M12 3.5c-4.9 0-8.5 3.3-8.5 7.6 0 2.2 1 4.2 2.6 5.6l-.6 3.6 3.6-1.7c.9.3 1.9.4 2.9.4 4.9 0 8.5-3.3 8.5-7.6S16.9 3.5 12 3.5z"/>',
  phone: '<path d="M7.3 3.8l2 .1 1.3 4-1.9 1.4a10 10 0 0 0 5.9 5.9l1.4-1.9 4 1.3.1 2c0 1.2-1 2.2-2.2 2.2C10.6 18.8 5.2 13.4 5.2 6c0-1.2 1-2.2 2.1-2.2z"/>',
  stories: '<circle cx="12" cy="12" r="8.2" stroke-dasharray="3.4 2.1"/><circle cx="12" cy="12" r="4.2"/>',
  compose: '<path d="M11 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V13"/><path d="M17.8 3.8l2.4 2.4-7.6 7.6-3.1.7.7-3.1z"/>',
  more: '<circle cx="6" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="18" cy="12" r="1.2" fill="currentColor"/>',
  video: '<rect x="3" y="6.5" width="12.5" height="11" rx="2.6"/><path d="M15.5 10.5l5-3v9l-5-3"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
  smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.3 14a4.4 4.4 0 0 0 7.4 0"/><circle cx="9.2" cy="9.8" r=".9" fill="currentColor"/><circle cx="14.8" cy="9.8" r=".9" fill="currentColor"/>',
  sticker: '<path d="M19.5 13V7a2.5 2.5 0 0 0-2.5-2.5H7A2.5 2.5 0 0 0 4.5 7v10A2.5 2.5 0 0 0 7 19.5h6z"/><path d="M13 19.5V16a3 3 0 0 1 3-3h3.5"/>',
  plus: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
  mic: '<rect x="9" y="3.5" width="6" height="10.5" rx="3"/><path d="M5.8 11.5a6.2 6.2 0 0 0 12.4 0M12 17.8v2.7"/>',
  send: '<path d="M12 18V6.5M6.8 11.5L12 6.3l5.2 5.2" stroke-width="2.2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.2l1.6 2.3 2.7-.6.6 2.7 2.4 1.4-1.2 2.5 1.2 2.5-2.4 1.4-.6 2.7-2.7-.6L12 20.8l-1.6-2.3-2.7.6-.6-2.7-2.4-1.4L5.9 12 4.7 9.5l2.4-1.4.6-2.7 2.7.6z"/>',
};
const si = (n, s = 20, w = 1.6) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${S[n] || ''}</svg>`;

// Delivery status: sending (dashed ring) · sent (ring + check) · delivered (two rings) · read (two filled circles).
function status(st) {
  const ck = (cx) => `<path d="M${cx - 2.2} 6.1l1.5 1.5 2.9-3" fill="none" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (st === 'sending') return '<svg class="sg-st" width="12" height="12" viewBox="0 0 12 12"><circle cx="6" cy="6" r="4.8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 1.6"/></svg>';
  if (st === 'sent') return `<svg class="sg-st" width="12" height="12" viewBox="0 0 12 12" stroke="currentColor"><circle cx="6" cy="6" r="4.8" fill="none" stroke-width="1.2"/>${ck(6)}</svg>`;
  if (st === 'delivered') return `<svg class="sg-st" width="19" height="12" viewBox="0 0 19 12" stroke="currentColor"><circle cx="6" cy="6" r="4.8" fill="none" stroke-width="1.2"/>${ck(6)}<path d="M11.4 1.7a4.8 4.8 0 1 1 0 8.6" fill="none" stroke-width="1.2"/>${ck(12.6)}</svg>`;
  // read: two filled circles, checks knocked out in the bubble colour (var(--knock))
  return `<svg class="sg-st read" width="19" height="12" viewBox="0 0 19 12"><circle cx="12.8" cy="6" r="5.2" fill="currentColor"/><circle cx="6" cy="6" r="6" fill="var(--knock)"/><circle cx="6" cy="6" r="5.2" fill="currentColor"/><path d="M3.8 6.1l1.5 1.5 2.9-3" fill="none" stroke="var(--knock)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.4 4.6l-2.6 2.8" fill="none" stroke="var(--knock)" stroke-width="1.3" stroke-linecap="round"/></svg>`;
}

export const defaults = {
  theme: 'dark', // dark | light
  tab: 'chats', // chats | calls | stories (highlight only)
  me: { name: 'Alex Morgan' },
  contact: { name: 'Priya Nair' },
  chats: [
    { name: 'Dev Patel', last: 'Sounds good, see you then', time: '9:12 AM' },
    { name: 'Weekend Hike', last: 'Maya: Trail map attached', time: 'Yesterday', unread: 4 },
    { name: 'Jordan Lee', last: 'Thanks for the notes!', time: 'Mon' },
    { name: 'Book Club', last: 'Sam: Next pick is up to you', time: 'Sun', unread: 1 },
    { name: 'Note to Self', last: 'Groceries: oat milk, lemons', time: 'Nov 24' },
  ],
  messages: [],
  draft: '', typing: false, day: 'Today', clock: '9:41 AM',
};

function chatRow(c, active) {
  return `<div class="sg-row${active ? ' on' : ''}" data-sk="chat.${esc(c.name)}">${avatar(c.name, 48)}<div class="sg-rt"><div class="r1"><b>${esc(c.name)}</b><span>${esc(c.time || '')}</span></div><div class="r2"><span class="sn">${c.typing ? '<span class="sg-tdots"><i></i><i></i><i></i></span>' : esc(c.last || '')}</span>${c.unread ? `<em>${c.unread}</em>` : ''}</div></div></div>`;
}

function bubble(m, i, arr) {
  const me = m.from === 'me'; const next = arr[i + 1], prev = arr[i - 1];
  const cls = `${me ? 'out' : 'in'}${!next || next.from !== m.from ? ' last' : ''}${!prev || prev.from !== m.from ? ' first' : ''}`;
  return `<div class="sg-m ${cls}" data-sk="msg.${i}"><div class="sg-b"><span class="tx">${esc(m.text).replace(/\n/g, '<br>')}</span><span class="mt">${esc(m.time || '')}${me ? status(m.status || 'read') : ''}</span></div></div>`;
}

export function render(d) {
  const c = d.contact; const last = d.messages[d.messages.length - 1];
  const current = { name: c.name, last: last ? (last.from === 'me' ? `You: ${last.text}` : last.text) : '', time: last ? (last.time || d.clock) : '', typing: d.typing };
  const tab = (k, icon) => `<span class="ri${d.tab === k ? ' on' : ''}" data-sk="nav.${k}">${si(icon, 22)}</span>`;
  const rail = `<nav class="sg-rail">${lights()}${tab('chats', 'chats')}${tab('calls', 'phone')}${tab('stories', 'stories')}<span class="sp"></span>
    <span class="ri" data-sk="nav.settings">${si('gear', 22)}</span><span class="me" data-sk="nav.profile">${avatar(d.me.name, 28)}</span></nav>`;
  const list = `<section class="sg-list"><header class="sg-lh"><b>Chats</b><span class="ib" data-sk="compose">${si('compose', 20)}</span><span class="ib" data-sk="list.more">${si('more', 20)}</span></header>
    <div class="sg-search" data-sk="search">${si('search', 16)}<span>Search</span></div>
    <div class="sg-rows">${chatRow(current, true)}${d.chats.map((x) => chatRow(x)).join('')}</div></section>`;
  const conv = `<section class="sg-conv"><header class="sg-ch" data-sk="header">${avatar(c.name, 32)}<b data-sk="contact">${esc(c.name)}</b><span class="sp"></span>
      <span class="ib" data-sk="video">${si('video', 22)}</span><span class="ib" data-sk="call">${si('phone', 20)}</span><span class="ib" data-sk="find">${si('search', 20)}</span><span class="ib" data-sk="more">${si('more', 20)}</span></header>
    <div class="sg-msgs" data-sk="messages" data-sk-scroll="bottom"><div class="sg-mi">${d.day ? `<div class="sg-day">${esc(d.day)}</div>` : ''}${d.messages.map(bubble).join('')}${d.typing ? '<div class="sg-m in first last"><div class="sg-b sg-typing"><i></i><i></i><i></i></div></div>' : ''}</div></div>
    <footer class="sg-comp"><span class="ib" data-sk="emoji">${si('smile', 22)}</span>
      <div class="sg-box"><div class="sg-input" data-sk="input" data-sk-bind="draft" data-placeholder="Message">${esc(d.draft)}</div><span class="ib st" data-sk="sticker">${si('sticker', 20)}</span></div>
      <span class="ib" data-sk="attach">${si('plus', 22)}</span><span class="sg-send${d.draft ? ' on' : ''}" data-sk="send"><span class="mic">${si('mic', 22)}</span><span class="go">${si('send', 18)}</span></span></footer></section>`;
  return `<div class="sg ${d.theme === 'light' ? 'light' : ''}">${rail}${list}${conv}</div>`;
}

export const actions = {
  /** Send the draft. Status goes sending → sent → delivered → read. args: {read=true, time} */
  async send(ctx, { read = true, time } = {}) {
    const d = ctx.data; if (!d.draft) return;
    const m = { from: 'me', text: d.draft, time: time || d.clock, status: 'sending' }; d.messages.push(m); d.draft = ''; ctx.rerender();
    await ctx.sleep(300); m.status = 'sent'; ctx.rerender();
    await ctx.sleep(500); m.status = 'delivered'; ctx.rerender();
    if (read) { await ctx.sleep(800); m.status = 'read'; ctx.rerender(); }
  },
  /** Incoming message with a typing bubble first. args: {text, typingMs=1200, time} */
  async receive(ctx, { text, typingMs = 1200, time }) {
    const d = ctx.data; if (typingMs) { d.typing = true; ctx.rerender(); await ctx.sleep(typingMs); }
    d.typing = false; d.messages.push({ from: 'them', text, time: time || d.clock }); ctx.rerender();
  },
  /** Show / hide the typing bubble. args: {on=true} */
  async typing(ctx, { on = true } = {}) { ctx.data.typing = on; ctx.rerender(); },
  async set(ctx, args) { Object.assign(ctx.data, args); ctx.rerender(); },
};

export const screens = {
  chat: {
    status: 'inferred', reference: null,
    note: 'Built from memory of Signal Desktop 7.x on macOS (nav rail, chat list, conversation, composer; dark + light). Needs a screenshot of the real app to fix spacing, greys and icon shapes.',
    example: { messages: [
      { from: 'them', text: 'Are we still on for the demo at 3?', time: '9:30 AM' },
      { from: 'me', text: 'Yes! Sending the deck now.', time: '9:32 AM', status: 'read' }] },
  },
};

registerApp('signal-desktop', { label: 'Signal', dockIcon: 'signal', menus: ['File', 'Edit', 'View', 'Window', 'Help'], defaults, render, actions, screens, size: [1280, 820] });
