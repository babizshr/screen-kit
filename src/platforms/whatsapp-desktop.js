// WhatsApp desktop (macOS app, dark/light). Colours from open-mock's WhatsApp preview + earlier studio replica.
import { registerApp } from '../core.js';
import { esc, ic, lights, initials } from '../util.js';

const COLORS = ['#25d366', '#53bdeb', '#ffb02e', '#ff6f61', '#a78bfa', '#06cf9c', '#f472b6'];
const avatar = (name, color, size = 48) => `<span class="wa-av" style="width:${size}px;height:${size}px;font-size:${Math.round(size * .4)}px;background:${color || COLORS[[...String(name)].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length]}">${esc(initials(name))}</span>`;
const TICK = (state) => `<svg class="wa-tick ${state}" viewBox="0 0 16 11" width="16" height="11">${state === 'sent' ? '<path d="M11.1.7L4.9 7.1 2.8 5.4l-.9 1 3 2.4 7.1-7.2z"/>' : '<path d="M11.1.7L4.9 7.1 2.8 5.4l-.9 1 3 2.4 7.1-7.2zM15.1.7L8.9 7.1l-.6-.5-.8.9 1.4 1.2 7.1-7.2z"/>'}</svg>`;

export const defaults = {
  theme: 'dark',
  contact: { name: 'Sherpa', status: 'online' },
  chats: [
    { name: 'Family', last: 'Dinner on Sunday?', time: 'Yesterday' },
    { name: 'Hiking group', last: 'Photos are up', time: 'Tuesday', unread: 3 },
    { name: 'Book club', last: 'Next one is in December', time: 'Monday' },
  ],
  messages: [],
  draft: '', typing: false, day: 'TODAY', clock: '09:41',
};

function chatRow(c, active) {
  return `<div class="wa-row${active ? ' on' : ''}" data-sk="chat.${esc(c.name)}">${avatar(c.name, c.color)}<div class="wa-rt"><div class="r1"><b>${esc(c.name)}</b><span class="${c.unread ? 'g' : ''}">${esc(c.time || '')}</span></div><div class="r2"><span>${c.ticks ? TICK(c.ticks) : ''}${esc(c.last || '')}</span>${c.unread ? `<em>${c.unread}</em>` : ''}</div></div></div>`;
}

function bubble(m, i) {
  const me = m.from === 'me';
  return `<div class="wa-b ${me ? 'out' : 'in'}" data-sk="msg.${i}"><span class="tx">${esc(m.text).replace(/\n/g, '<br>')}</span><span class="mt">${esc(m.time || '')}${me ? TICK(m.ticks || 'read') : ''}</span></div>`;
}

export function render(d) {
  const c = d.contact;
  const last = d.messages[d.messages.length - 1];
  const current = { name: c.name, color: c.color, last: d.typing ? 'typing…' : last ? last.text : '', time: last?.time || d.clock, ticks: !d.typing && last?.from === 'me' ? (last.ticks || 'read') : null };
  const rail = `<div class="wa-rail">${lights()}<span class="ri on" data-sk="rail.chats">${ic('chat', { s: 20 })}</span><span class="ri" data-sk="rail.calls">${ic('phone', { s: 19 })}</span><span class="ri" data-sk="rail.status">${ic('globe', { s: 19 })}</span><span class="sp"></span><span class="ri" data-sk="rail.settings">${ic('gear', { s: 19 })}</span>${avatar('You', '#6b7c85', 30)}</div>`;
  const list = `<div class="wa-list"><div class="wa-lh"><b>Chats</b><span>${ic('edit', { s: 17 })}${ic('filter', { s: 17 })}</span></div>
    <div class="wa-search" data-sk="search">${ic('search', { s: 15 })}<span>Search or start a new chat</span></div>
    <div class="wa-chips"><span class="on">All</span><span>Unread</span><span>Favourites</span><span>Groups</span></div>
    <div class="wa-rows">${chatRow(current, true)}${d.chats.map((x) => chatRow(x)).join('')}</div></div>`;
  const conv = `<div class="wa-conv"><div class="wa-ch" data-sk="header">${avatar(c.name, c.color, 40)}<div class="nm"><b>${esc(c.name)}</b><small data-sk="status">${d.typing ? 'typing…' : esc(c.status || '')}</small></div><span class="ic3">${ic('video', { s: 19 })}${ic('phone', { s: 17 })}${ic('search', { s: 17 })}</span></div>
    <div class="wa-msgs" data-sk="messages" data-sk-scroll="bottom">${d.day ? `<div class="wa-day">${esc(d.day)}</div>` : ''}${d.messages.map(bubble).join('')}${d.typing ? '<div class="wa-b in wa-typing"><i></i><i></i><i></i></div>' : ''}</div>
    <div class="wa-in"><span class="ri" data-sk="attach">${ic('plus', { s: 20 })}</span><div class="wa-box"><span class="em">${ic('smile', { s: 19 })}</span><div class="wa-input" data-sk="input" data-sk-bind="draft" data-placeholder="Type a message">${esc(d.draft)}</div></div><span class="ri send" data-sk="send">${d.draft ? ic('send', { s: 18 }) : ic('mic', { s: 19 })}</span></div></div>`;
  return `<div class="wa ${d.theme === 'light' ? 'light' : ''}">${rail}${list}${conv}</div>`;
}

const now = (d) => d.clock;
export const actions = {
  /** Send the typed draft. Ticks go sent → delivered → read. */
  async send(ctx, { read = true } = {}) {
    const d = ctx.data; if (!d.draft) return;
    const m = { from: 'me', text: d.draft, time: now(d), ticks: 'sent' }; d.messages.push(m); d.draft = ''; ctx.rerender();
    await ctx.sleep(500); m.ticks = 'delivered'; ctx.rerender();
    if (read) { await ctx.sleep(700); m.ticks = 'read'; ctx.rerender(); }
  },
  /** Incoming message, with "typing…" first. args: {text, typingMs=1200, time} */
  async receive(ctx, { text, typingMs = 1200, time }) {
    const d = ctx.data; d.typing = true; ctx.rerender(); await ctx.sleep(typingMs);
    d.typing = false; d.messages.push({ from: 'them', text, time: time || now(d) }); ctx.rerender();
  },
  async typing(ctx, { on = true }) { ctx.data.typing = on; ctx.rerender(); },
  async set(ctx, args) { Object.assign(ctx.data, args); ctx.rerender(); },
};

export const screens = {
  chat: {
    status: 'partial', reference: null,
    note: 'Colours match the WhatsApp dark theme (open-mock values). Layout of the macOS app is from memory: send a screenshot of WhatsApp desktop to make it exact.',
    example: { messages: [
      { from: 'them', text: 'Script v3 is ready for your approval.', time: '20:15' },
      { from: 'me', text: 'Approve v3', time: '20:20', ticks: 'read' }] },
  },
};

registerApp('whatsapp-desktop', { label: 'WhatsApp', dockIcon: 'whatsapp', menus: ['File', 'Edit', 'View', 'Chat', 'Window', 'Help'], defaults, render, actions, screens });
