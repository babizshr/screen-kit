// Google Calendar (web, Material 3 2024+ light theme), week view. Renders inside the ScreenKit Chrome window (page.app = 'google-calendar') or standalone.
// Built from memory of the current Google Calendar web UI: status 'inferred' until a real screenshot is added to reference/google-calendar/.
import { registerApp } from '../core.js';
import { esc, initials } from '../util.js';

const I = {
  menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
  search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  help: 'M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z',
  gear: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
  apps: 'M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z',
  left: 'M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z',
  right: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  caret: 'M7 10l5 5 5-5z',
  up: 'M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  pencil: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM5.92 19H5v-.92l9.06-9.06.92.92L5.92 19zM20.71 5.63l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83a1 1 0 0 0 0-1.41z',
  trash: 'M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7z',
  mail: 'M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z',
  vdots: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
  clock: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  people: 'M16.5 13c-1.2 0-3.07.34-4.5 1-1.43-.67-3.3-1-4.5-1C5.33 13 1 14.08 1 16.25V19h22v-2.75c0-2.17-4.33-3.25-6.5-3.25zm-4 4.5h-10v-1.25c0-.54 2.56-1.75 5-1.75s5 1.21 5 1.75v1.25zm9 0H14v-1.25c0-.46-.2-.86-.52-1.22.88-.3 1.96-.53 3.02-.53 2.44 0 5 1.21 5 1.75v1.25zM7.5 12c1.93 0 3.5-1.57 3.5-3.5S9.43 5 7.5 5 4 6.57 4 8.5 5.57 12 7.5 12zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 5.5c1.93 0 3.5-1.57 3.5-3.5S18.43 5 16.5 5 13 6.57 13 8.5s1.57 3.5 3.5 3.5zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z',
  video: 'M15 8v8H5V8h10m1-2H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4V7c0-.55-.45-1-1-1z',
  pin: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zM7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 2.88-2.88 7.19-5 9.88C9.92 16.21 7 11.85 7 9zm5-2.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  notes: 'M14 17H4v2h10v-2zm6-8H4v2h16V9zM4 15h16v-2H4v2zM4 5v2h16V5H4z',
  event: 'M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z',
  check: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-5.83l6.59-6.59L18 9l-8 8-4-4 1.41-1.41L10 14.17z',
  bell: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z',
  drag: 'M20 9H4v2h16V9zM4 15h16v-2H4v2z',
  spark: 'M12 2c.4 5.4 4.6 9.6 10 10-5.4.4-9.6 4.6-10 10-.4-5.4-4.6-9.6-10-10 5.4-.4 9.6-4.6 10-10z',
};
const mi = (n, s = 20, cls = '') => `<svg class="gc-i ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="${I[n]}"/></svg>`;

// Google Calendar event colours (names as in the colour picker).
export const COLORS = { tomato: '#d50000', flamingo: '#e67c73', tangerine: '#f4511e', banana: '#f6bf26', sage: '#33b679', basil: '#0b8043', peacock: '#039be5', blueberry: '#3f51b5', lavender: '#7986cb', grape: '#8e24aa', graphite: '#616161' };
const col = (c) => COLORS[c] || c || COLORS.peacock;
const light = (c) => ['banana', '#f6bf26'].includes(c);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DOW = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const DOWL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const day0 = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const addDays = (dt, n) => new Date(dt.getTime() + n * 864e5);
const mins = (t) => { const [h, m = 0] = String(t).split(':').map(Number); return h * 60 + m; };
function hm(t, ampm = true) { const m = mins(t); let h = Math.floor(m / 60) % 24; const mm = m % 60; const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return `${h}${mm ? ':' + String(mm).padStart(2, '0') : ''}${ampm ? ap : ''}`; }
const range = (a, b) => { const sameAp = (mins(a) < 720) === (mins(b) < 720); return `${hm(a, !sameAp)} – ${hm(b)}`; };
const hmLong = (t) => { const m = mins(t); let h = Math.floor(m / 60) % 24; const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return `${h}:${String(m % 60).padStart(2, '0')}${ap}`; };

// Own-drawn calendar logo approximation (square with four coloured edges and a date).
const LOGO = (n = 31) => `<svg width="40" height="40" viewBox="0 0 40 40"><rect x="4" y="4" width="32" height="32" rx="3" fill="#fff"/><path d="M28 4h5a3 3 0 0 1 3 3v21h-8z" fill="#1967d2"/><path d="M28 28h8l-8 8z" fill="#ea4335"/><path d="M4 28h24v8H7a3 3 0 0 1-3-3z" fill="#34a853"/><path d="M28 28v8h-0z" fill="#188038"/><path d="M4 7a3 3 0 0 1 3-3h21v4H4z" fill="#4285f4"/><path d="M4 8h4v20H4z" fill="#fbbc04"/><rect x="8" y="8" width="20" height="20" fill="#fff"/><text x="18" y="24" text-anchor="middle" font-family="Inter,Arial" font-weight="600" font-size="12" fill="#1a73e8">${n}</text></svg>`;

export const defaults = {
  weekStart: '2026-12-06', // a Sunday
  today: '2026-12-08',
  title: '', // header month title; computed from the week when empty
  view: 'Week',
  hours: [8, 19], // visible hour range (start, end)
  now: '10:20', // red current-time line on today's column ('' = hidden)
  tz: 'GMT+00',
  user: { name: 'Alex Morgan' },
  calendars: [{ name: 'Alex Morgan', color: '#039be5' }, { name: 'Birthdays', color: '#33b679' }, { name: 'Tasks', color: '#3f51b5' }],
  other: [{ name: 'Holidays in United Kingdom', color: '#0b8043' }],
  allDay: [{ title: 'Release freeze', day: 3, span: 2, color: 'basil' }],
  events: [
    { title: 'Weekly planning', day: 1, start: '09:00', end: '10:00', color: 'peacock', meet: true, guests: ['Priya Nair', 'Dev Patel'] },
    { title: '1:1 Dev / Alex', day: 1, start: '14:00', end: '14:30', color: 'lavender' },
    { title: 'Gym', day: 1, start: '18:00', end: '19:00', color: 'sage' },
    { title: 'Standup', day: 2, start: '09:30', end: '09:45', color: 'peacock' },
    { title: 'Design review', day: 2, start: '11:00', end: '12:00', color: 'grape', meet: true, location: 'Room 4B', guests: ['Dev Patel', 'Priya Nair', 'Lena Fischer'], desc: 'Walk through the new onboarding screens.' },
    { title: 'Lunch with Maria', day: 2, start: '12:30', end: '13:30', color: 'sage', location: 'Ramen Ichi' },
    { title: 'Focus time', day: 2, start: '14:00', end: '16:00', color: 'graphite' },
    { title: 'Standup', day: 3, start: '09:30', end: '09:45', color: 'peacock' },
    { title: 'Q4 launch sync', day: 3, start: '10:00', end: '11:00', color: 'tomato', meet: true },
    { title: 'Customer call: Northwind', day: 3, start: '15:00', end: '16:00', color: 'tangerine' },
    { title: 'Standup', day: 4, start: '09:30', end: '09:45', color: 'peacock' },
    { title: 'Press kit review', day: 4, start: '10:00', end: '11:00', color: 'banana' },
    { title: 'Hiring sync', day: 4, start: '13:00', end: '13:45', color: 'blueberry' },
    { title: 'Standup', day: 5, start: '09:30', end: '09:45', color: 'peacock' },
    { title: 'Sprint demo', day: 5, start: '15:00', end: '16:00', color: 'basil', meet: true },
    { title: 'Team drinks', day: 5, start: '17:00', end: '18:30', color: 'flamingo' },
    { title: 'Farmers market', day: 6, start: '10:00', end: '11:30', color: 'sage' },
  ],
  open: null, // index of the event whose details popover is shown
  draft: null, // {title, day, start, end, color} quick create dialog
};

function header(d, days) {
  const a = days[0], b = days[6];
  const title = d.title || (a.getUTCMonth() === b.getUTCMonth() ? `${MONTHS[a.getUTCMonth()]} ${a.getUTCFullYear()}` : `${MONTHS[a.getUTCMonth()].slice(0, 3)} – ${MONTHS[b.getUTCMonth()].slice(0, 3)} ${b.getUTCFullYear()}`);
  const t = day0(d.today);
  return `<header class="gc-top"><span class="gc-ib" data-sk="menu">${mi('menu', 24)}</span>
    <span class="gc-logo">${LOGO(t.getUTCDate())}<b>Calendar</b></span>
    <span class="gc-ob" data-sk="today">Today</span><span class="gc-ib sm" data-sk="prev">${mi('left', 24)}</span><span class="gc-ib sm" data-sk="next">${mi('right', 24)}</span>
    <h1 class="gc-title">${esc(title)}</h1><span class="gc-sp"></span>
    <span class="gc-ib">${mi('search', 24)}</span><span class="gc-ib">${mi('help', 24)}</span><span class="gc-ib">${mi('gear', 24)}</span>
    <span class="gc-ob gc-view" data-sk="view">${esc(d.view)}${mi('caret', 20)}</span>
    <span class="gc-seg"><span class="on">${mi('event', 18)}</span><span>${mi('check', 18)}</span></span>
    <span class="gc-ib">${mi('apps', 24)}</span><span class="gc-av" style="background:#7b61ff">${esc(initials(d.user?.name || 'A').slice(0, 1))}</span></header>`;
}

function mini(d, days) {
  const ref = days[3]; const y = ref.getUTCFullYear(), m = ref.getUTCMonth();
  const first = new Date(Date.UTC(y, m, 1)); const start = addDays(first, -first.getUTCDay());
  const today = day0(d.today).getTime();
  let cells = '';
  for (let i = 0; i < 42; i++) { const dt = addDays(start, i); const cls = [dt.getUTCMonth() !== m ? 'o' : '', dt.getTime() === today ? 't' : ''].join(' '); cells += `<span class="${cls}">${dt.getUTCDate()}</span>`; }
  return `<div class="gc-mini"><div class="gc-mh"><b>${MONTHS[m]} ${y}</b><span class="gc-ib xs">${mi('left', 18)}</span><span class="gc-ib xs">${mi('right', 18)}</span></div>
    <div class="gc-mg">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((x) => `<i>${x}</i>`).join('')}${cells}</div></div>`;
}

function side(d, days) {
  const cal = (c) => `<div class="gc-cal"><span class="gc-cb" style="background:${esc(c.color)}"><svg width="14" height="14" viewBox="0 0 24 24"><path fill="#fff" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></span>${esc(c.name)}</div>`;
  return `<aside class="gc-side"><div class="gc-create" data-sk="create"><span class="gc-plus">${mi('plus', 24)}</span><span>Create</span>${mi('caret', 20)}</div>
    ${mini(d, days)}
    <div class="gc-people">${mi('people', 20)}<span>Search for people</span></div>
    <div class="gc-sh"><span>Booking pages</span>${mi('plus', 20)}</div>
    <div class="gc-sh"><span>My calendars</span>${mi('up', 20)}</div>${(d.calendars || []).map(cal).join('')}
    <div class="gc-sh"><span>Other calendars</span><span class="gc-two">${mi('plus', 20)}${mi('up', 20)}</span></div>${(d.other || []).map(cal).join('')}</aside>`;
}

// Greedy columns for overlapping events on the same day.
function layout(events) {
  const out = events.map(() => ({ c: 0, n: 1 }));
  for (let day = 0; day < 7; day++) {
    const idx = events.map((e, i) => i).filter((i) => events[i].day === day).sort((a, b) => mins(events[a].start) - mins(events[b].start));
    let group = [], end = -1;
    const flush = () => { const cols = []; for (const i of group) { let c = cols.findIndex((t) => t <= mins(events[i].start)); if (c < 0) { c = cols.length; cols.push(0); } cols[c] = mins(events[i].end); out[i].c = c; } for (const i of group) out[i].n = cols.length; group = []; };
    for (const i of idx) { if (mins(events[i].start) >= end) { flush(); end = -1; } group.push(i); end = Math.max(end, mins(events[i].end)); }
    flush();
  }
  return out;
}

function block(e, i, pos, h0, N, extra = '') {
  const s = mins(e.start), en = mins(e.end), dur = en - s;
  const top = ((s - h0 * 60) / (N * 60)) * 100, h = (dur / (N * 60)) * 100;
  const w = 100 / pos.n; const c = col(e.color);
  const short = dur < 50;
  return `<div class="gc-ev${short ? ' short' : ''}${light(e.color) ? ' lt' : ''}${e.fresh ? ' fresh' : ''}${extra}" data-sk="${i === 'draft' ? 'draft' : `event.${i}`}" style="top:${top}%;height:calc(${h}% - 2px);left:calc(${pos.c * w}% + ${pos.c ? 0 : 0}px);width:calc(${w}% - ${pos.c === pos.n - 1 ? 12 : 2}px);background:${c}">
    <b>${esc(e.title || '(No title)')}</b>${short ? `<span>, ${hm(e.start)}</span>` : `<span>${range(e.start, e.end)}</span>${e.location && dur >= 60 ? `<span>${esc(e.location)}</span>` : ''}`}</div>`;
}

function anchor(day, start, h0, N, H) {
  const top = Math.max(0, ((mins(start) - h0 * 60) / (N * 60)) * 100 - 6);
  const x = day < 4 ? `min(calc(72px + (100% - 72px) * ${(day + 1) / 7} + 8px), calc(100% - 456px))` : `max(8px, calc(72px + (100% - 72px) * ${day / 7} - 456px))`;
  return `left:${x};top:min(${top}%, calc(100% - ${H}px))`;
}

function popover(d, e, h0, N, days) {
  const dt = days[e.day]; const c = col(e.color);
  const guests = e.guests || [];
  return `<div class="gc-pop" data-sk="popover" style="${anchor(e.day, e.start, h0, N, 330)}">
    <div class="gc-pa"><span class="gc-ib xs">${mi('pencil', 20)}</span><span class="gc-ib xs">${mi('trash', 20)}</span><span class="gc-ib xs">${mi('mail', 20)}</span><span class="gc-ib xs">${mi('vdots', 20)}</span><span class="gc-ib xs" data-sk="popover.close">${mi('close', 20)}</span></div>
    <div class="gc-pr"><span class="gc-sq" style="background:${c}"></span><div><h2>${esc(e.title)}</h2><p>${DOWL[e.day]}, ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()} ⋅ ${range(e.start, e.end)}</p></div></div>
    ${e.meet ? `<div class="gc-pr"><span class="gc-pi meet">${mi('video', 20)}</span><div><span class="gc-join">Join with Google Meet</span><p>meet.google.com/xkp-dvwq-mna</p></div></div>` : ''}
    ${e.location ? `<div class="gc-pr"><span class="gc-pi">${mi('pin', 20)}</span><div><span>${esc(e.location)}</span></div></div>` : ''}
    ${guests.length ? `<div class="gc-pr"><span class="gc-pi">${mi('people', 20)}</span><div><span>${guests.length + 1} guests</span><p>${guests.length} yes, 1 awaiting</p></div></div>` : ''}
    ${e.desc ? `<div class="gc-pr"><span class="gc-pi">${mi('notes', 20)}</span><div><span>${esc(e.desc)}</span></div></div>` : ''}
    <div class="gc-pr"><span class="gc-pi">${mi('bell', 20)}</span><div><span>30 minutes before</span></div></div>
    <div class="gc-pr"><span class="gc-pi">${mi('event', 20)}</span><div><span>${esc(d.user?.name || 'Alex Morgan')}</span></div></div></div>`;
}

function dialog(d, f, h0, N, days) {
  const dt = days[f.day] || days[0];
  return `<div class="gc-dlg" data-sk="dialog" style="${anchor(f.day, f.start, h0, N, 470)}">
    <div class="gc-dh">${mi('drag', 20)}<span class="gc-sp"></span><span class="gc-ib xs" data-sk="dialog.close">${mi('close', 20)}</span></div>
    <div class="gc-dt"><div class="gc-tin" data-sk="title" data-sk-bind="draft.title" data-placeholder="Add title">${esc(f.title || '')}</div></div>
    <div class="gc-chips"><span class="on">Event</span><span>Task</span><span>Appointment schedule</span></div>
    <div class="gc-dr"><span class="gc-pi">${mi('clock', 20)}</span><div><span class="gc-when"><u>${DOWL[f.day]}, ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}</u><u class="t">${hmLong(f.start)}</u> – <u>${hmLong(f.end)}</u></span><p>Time zone · Does not repeat</p></div></div>
    <div class="gc-dr"><span class="gc-pi">${mi('people', 20)}</span><div><span class="mut">Add guests</span></div></div>
    <div class="gc-dr"><span class="gc-pi meet">${mi('video', 20)}</span><div><span class="gc-addmeet">Add Google Meet video conferencing</span></div></div>
    <div class="gc-dr"><span class="gc-pi">${mi('pin', 20)}</span><div><span class="mut">Add location</span></div></div>
    <div class="gc-dr"><span class="gc-pi">${mi('notes', 20)}</span><div><span class="mut">Add description or a Google Drive attachment</span></div></div>
    <div class="gc-dr"><span class="gc-pi">${mi('event', 20)}</span><div><span>${esc(d.user?.name || 'Alex Morgan')} <i class="gc-dot" style="background:${col(f.color)}"></i></span><p>Busy · Default visibility · Notify 30 minutes before</p></div></div>
    <div class="gc-df"><span class="gc-tb">More options</span><span class="gc-save" data-sk="save">Save</span></div></div>`;
}

export function render(d) {
  const start = day0(d.weekStart); const days = [...Array(7)].map((_, i) => addDays(start, i));
  const today = day0(d.today).getTime();
  const [h0, h1] = d.hours || [8, 19]; const N = h1 - h0;
  const events = d.events || []; const pos = layout(events);
  const heads = days.map((dt, i) => `<div class="gc-dh0${dt.getTime() === today ? ' today' : ''}" data-sk="dayhead.${i}"><small>${DOW[i]}</small><b>${dt.getUTCDate()}</b></div>`).join('');
  const allday = (d.allDay || []).map((a) => `<div class="gc-ad" style="left:calc(${(a.day / 7) * 100}% + 1px);width:calc(${((a.span || 1) / 7) * 100}% - 10px);background:${col(a.color)}">${esc(a.title)}</div>`).join('');
  const labels = [...Array(N)].map((_, i) => `<span style="top:${(i / N) * 100}%">${i ? `${(h0 + i) % 12 || 12} ${h0 + i >= 12 ? 'PM' : 'AM'}` : ''}</span>`).join('');
  const nowM = d.now ? mins(d.now) : -1;
  const cols = days.map((dt, di) => {
    const slots = [...Array(N)].map((_, i) => `<div class="gc-slot" data-sk="slot.${di}.${h0 + i}"></div>`).join('');
    const evs = events.map((e, i) => (e.day === di ? block(e, i, pos[i], h0, N, d.open === i ? ' sel' : '') : '')).join('');
    const ghost = d.draft && d.draft.day === di ? block({ ...d.draft, title: d.draft.title || '(No title)' }, 'draft', { c: 0, n: 1 }, h0, N, ' ghost') : '';
    const now = dt.getTime() === today && nowM >= h0 * 60 && nowM <= h1 * 60 ? `<div class="gc-now" style="top:${((nowM - h0 * 60) / (N * 60)) * 100}%"></div>` : '';
    return `<div class="gc-col" data-sk="day.${di}">${slots}${evs}${ghost}${now}</div>`;
  }).join('');
  const open = d.open != null && events[d.open] ? popover(d, events[d.open], h0, N, days) : '';
  const dlg = d.draft ? dialog(d, d.draft, h0, N, days) : '';
  return `<div class="gc">${header(d, days)}<div class="gc-mid">${side(d, days)}
    <main class="gc-main"><div class="gc-heads"><div class="gc-gut0"></div>${heads}</div>
      <div class="gc-allrow"><div class="gc-tz">${esc(d.tz)}</div><div class="gc-alls">${allday}</div></div>
      <div class="gc-grid" data-sk="grid"><div class="gc-labels">${labels}</div><div class="gc-cols">${cols}</div>${open}${dlg}</div></main>
    <aside class="gc-rail"><span class="gc-ra" style="background:#fbbc04">${mi('spark', 14)}</span><span class="gc-ra" style="background:#1a73e8"><i class="gc-chk"></i></span><span class="gc-ra" style="background:#1a73e8">${mi('people', 14)}</span><span class="gc-ra" style="background:#34a853">${mi('pin', 14)}</span><span class="gc-rd"></span>${mi('plus', 20)}</aside></div></div>`;
}

export const actions = {
  /** Add an event (block animates in). args: {title, day 0-6, start "HH:MM", end, color, location, meet, guests}. With no title, saves the open quick-create draft. */
  async createEvent(ctx, args = {}) {
    const d = ctx.data; const src = args.title != null ? { day: 2, start: '14:00', end: '15:00', color: 'peacock', ...args } : d.draft;
    if (!src) return;
    const e = { ...src, title: src.title || '(No title)', fresh: true };
    d.events.push(e); d.draft = null; d.open = null; ctx.rerender();
    await ctx.sleep(800); e.fresh = false; ctx.rerender();
  },
  /** Open the quick-create dialog at a slot (ghost block appears). args: {day, start, end, title, color}; then type into "title". */
  async newEvent(ctx, { day = 2, start = '14:00', end, title = '', color = 'peacock' } = {}) {
    const e = end || `${String(Math.floor(mins(start) / 60) + 1).padStart(2, '0')}:${String(mins(start) % 60).padStart(2, '0')}`;
    ctx.data.draft = { day, start, end: e, title, color }; ctx.data.open = null; ctx.rerender();
  },
  /** Save the quick-create dialog. */
  async save(ctx, args) { return actions.createEvent(ctx, args && args.title != null ? args : {}); },
  /** Show the event details popover. args: {index} */
  async openEvent(ctx, { index = 0 } = {}) { ctx.data.open = index; ctx.data.draft = null; ctx.rerender(); },
  /** Close popover / dialog. */
  async close(ctx) { ctx.data.open = null; ctx.data.draft = null; ctx.rerender(); },
  async set(ctx, args) { Object.assign(ctx.data, args); ctx.rerender(); },
};

const NOTE = 'Built from memory of the 2024+ Material 3 Google Calendar web UI. Needs a real screenshot (reference/google-calendar/) to be trusted.';
export const screens = {
  week: { status: 'inferred', reference: null, note: NOTE, example: {} },
  event: { status: 'inferred', reference: null, note: NOTE + ' Event details popover.', example: { open: 4 } },
  create: { status: 'inferred', reference: null, note: NOTE + ' Quick create dialog with ghost block.', example: { draft: { title: 'Launch retro', day: 4, start: '15:00', end: '16:00', color: 'peacock' } } },
};

registerApp('google-calendar', {
  label: 'Google Calendar', dockIcon: 'chrome', menus: ['File', 'Edit', 'View', 'History', 'Bookmarks', 'Profiles', 'Tab', 'Window', 'Help'],
  defaults, render, actions, screens, size: [1440, 860],
});
