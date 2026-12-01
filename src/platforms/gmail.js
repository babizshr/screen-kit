// Gmail (web, Material 3 2024+ light theme). Renders inside the ScreenKit Chrome window (page.app = 'gmail') or standalone.
// Built from memory of the current Gmail web UI: status 'inferred' until a real screenshot is added to reference/gmail/.
import { registerApp } from '../core.js';
import { esc, initials } from '../util.js';

// Material-style glyphs (own simplified paths, 24px grid, fill = currentColor).
const I = {
  menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
  search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  tune: 'M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z',
  help: 'M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z',
  gear: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.030.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
  apps: 'M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z',
  pencil: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM5.92 19H5v-.92l9.06-9.06.92.92L5.92 19zM20.71 5.63l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83a1 1 0 0 0 0-1.41z',
  inbox: 'M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2zm0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19v10z',
  star: 'M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z',
  starOn: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  clock: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  send: 'M4.01 6.03l7.51 3.22-7.52-1 .01-2.22m7.5 8.72L4 17.97v-2.22l7.51-1M2.01 3L2 10l15 2-15 2 .01 7L23 12 2.01 3z',
  draft: 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z',
  down: 'M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z',
  caret: 'M7 10l5 5 5-5z',
  left: 'M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z',
  right: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  refresh: 'M17.65 6.35A7.96 7.96 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z',
  vdots: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
  reply: 'M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z',
  replyAll: 'M7 8V5l-7 7 7 7v-3l-4-4 4-4zm6 1V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z',
  forward: 'M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z',
  close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  label: 'M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16zM16 17H5V7h11l3.55 5L16 17z',
  archive: 'M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM6.24 5h11.52l.81.97H5.44l.8-.97zM5 19V8h14v11H5zm8.45-9h-2.9v3H8l4 4 4-4h-2.55z',
  report: 'M15.73 3H8.27L3 8.27v7.46L8.27 21h7.46L21 15.73V8.27L15.73 3zM19 14.9L14.9 19H9.1L5 14.9V9.1L9.1 5h5.8L19 9.1v5.8zM11 7h2v7h-2zm0 8h2v2h-2z',
  trash: 'M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7z',
  mail: 'M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z',
  tag: 'M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42zM13 20.01L4 11V4h7v-.01l9 9-7 7.02zM6.5 5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3z',
  people: 'M16.5 13c-1.2 0-3.07.34-4.5 1-1.43-.67-3.3-1-4.5-1C5.33 13 1 14.08 1 16.25V19h22v-2.75c0-2.17-4.33-3.25-6.5-3.25zm-4 4.5h-10v-1.25c0-.54 2.56-1.75 5-1.75s5 1.21 5 1.75v1.25zm9 0H14v-1.25c0-.46-.2-.86-.52-1.22.88-.3 1.96-.53 3.02-.53 2.44 0 5 1.21 5 1.75v1.25zM7.5 12c1.93 0 3.5-1.57 3.5-3.5S9.43 5 7.5 5 4 6.57 4 8.5 5.57 12 7.5 12zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 5.5c1.930 0 3.5-1.57 3.5-3.5S18.43 5 16.5 5 13 6.57 13 8.5s1.57 3.5 3.5 3.5zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z',
  box: 'M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  minimize: 'M6 19h12v2H6z',
  expand: 'M21 11V3h-8l3.29 3.29-10 10L3 13v8h8l-3.29-3.29 10-10z',
  fmt: 'M5 17v2h14v-2H5zm4.5-4.2h5l.9 2.2h2.1L12.75 4h-1.5L6.5 15h2.1l.9-2.2zM12 5.98L13.87 11h-3.74L12 5.98z',
  clip: 'M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5a2.5 2.5 0 0 1 5 0v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5a2.5 2.5 0 0 0 5 0V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z',
  link: 'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z',
  smile: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z',
  image: 'M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4.86 8.86l-3 3.87L9 13.14 6 17h12l-3.86-5.14z',
  lock: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z',
  drive: 'M7.71 3.5L1.15 15l3.43 6 6.56-11.5zM9.73 15L6.3 21h13.12l3.43-6zm12.42-1L15.58 2.5H8.73l6.57 11.5z',
  print: 'M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z',
  ext: 'M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.830 1.41 1.41L19 6.41V10h2V3h-7z',
  spark: 'M12 2c.4 5.4 4.6 9.6 10 10-5.4.4-9.6 4.6-10 10-.4-5.4-4.6-9.6-10-10 5.4-.4 9.6-4.6 10-10z',
};
const mi = (n, s = 20, cls = '') => `<svg class="gm-i ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="${I[n]}"/></svg>`;
const COLORS = ['#1a73e8', '#e8710a', '#188038', '#a142f4', '#d93025', '#12b5cb', '#e52592', '#5f6368'];
const colorOf = (n) => COLORS[[...String(n)].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];
const avatar = (name, size = 40, color) => `<span class="gm-av" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.42)}px;background:${color || colorOf(name)}">${esc(initials(name).slice(0, 1))}</span>`;

// Own-drawn approximation of the Gmail "M" mark.
const LOGO = `<svg width="30" height="23" viewBox="0 -1 30 24"><path fill="#4285f4" d="M2 23h5V10L0 4.8V21a2 2 0 0 0 2 2z"/><path fill="#34a853" d="M23 23h5a2 2 0 0 0 2-2V4.8L23 10z"/><path fill="#fbbc04" d="M23 1.5V10l7-5.2V3.2C30 .9 27.4-.4 25.6 1z"/><path fill="#ea4335" d="M7 10V1.5l8 6 8-6V10l-8 6z"/><path fill="#c5221f" d="M0 3.2v1.6L7 10V1.5L4.4-.4C2.6-1.7 0-.4 0 3.2z"/></svg>`;

export const defaults = {
  view: 'inbox', // inbox | email
  tab: 'primary', // primary | promotions | social
  open: 0, // index of the open email (view 'email')
  user: { name: 'Alex Morgan', email: 'alex.morgan@example.com' },
  total: '1,284',
  emails: [
    { from: 'Priya Nair', email: 'priya.nair@example.com', subject: 'Q4 launch checklist', snippet: 'Hi Alex, attached is the final checklist for the launch. Could you review the timeline section before Friday?', date: '10:42 AM', unread: true, body: 'Hi Alex,\n\nAttached is the final checklist for the Q4 launch. Could you review the timeline section before Friday? The only open item is the press kit.\n\nThanks,\nPriya' },
    { from: 'Dev Patel', email: 'dev.patel@example.com', subject: 'Re: Design review notes', snippet: 'Thanks! I moved the review to Thursday at 3 pm so everyone can join.', date: '9:15 AM', unread: true, body: 'Thanks! I moved the review to Thursday at 3 pm so everyone can join.\n\nDev' },
    { from: 'Maria Lopez', email: 'maria.lopez@example.com', subject: 'Lunch on Thursday?', snippet: 'There is a new ramen place near the office. 12:30 works for me if you are free.', date: '8:03 AM', starred: true },
    { from: 'Northwind Billing', email: 'billing@northwind.example', subject: 'Your invoice #4821 is ready', snippet: 'Your monthly invoice is now available. Amount due: $240.00. No action is needed if autopay is on.', date: 'Nov 30' },
    { from: 'Sam Okafor', email: 'sam.okafor@example.com', subject: 'Offsite photos', snippet: 'Uploaded everything to the shared folder. The sunset ones came out great.', date: 'Nov 30' },
    { from: 'Jordan Lee', email: 'jordan.lee@example.com', subject: 'Contract draft v2', snippet: 'Here is the updated draft with the changes from Monday. Legal signed off on section 4.', date: 'Nov 29' },
    { from: 'Figment Weekly', email: 'digest@figment.example', subject: 'Your weekly digest', snippet: '5 stories picked for you: the state of web design, a guide to calm interfaces and more.', date: 'Nov 28' },
    { from: 'Chen Wei', email: 'chen.wei@example.com', subject: 'Re: Hiring plan', snippet: 'Agreed on two roles for Q1. I will draft the job posts this week.', date: 'Nov 27' },
    { from: 'Lena Fischer', email: 'lena.fischer@example.com', subject: 'Workshop agenda', snippet: 'Sharing the agenda for next Tuesday. Let me know if we should add a break after the demo.', date: 'Nov 26' },
    { from: 'Acme Travel', email: 'trips@acme-travel.example', subject: 'Your trip to Lisbon is confirmed', snippet: 'Booking reference K7Q2MX. Check-in opens 24 hours before departure.', date: 'Nov 25' },
    { from: 'Omar Haddad', email: 'omar.haddad@example.com', subject: 'Quick question about the API', snippet: 'Is the rate limit per key or per account? Asking for the integration doc.', date: 'Nov 24' },
    { from: 'Ruth Mensah', email: 'ruth.mensah@example.com', subject: 'Book club: December pick', snippet: 'We voted and the winner is the space opera. See you on the 18th!', date: 'Nov 22' },
    { from: 'Tom Becker', email: 'tom.becker@example.com', subject: 'Re: Budget sync', snippet: 'Numbers look good. One question on the cloud line item, can we talk tomorrow?', date: 'Nov 21' },
    { from: 'Ana Souza', email: 'ana.souza@example.com', subject: 'Thank you!', snippet: 'Thanks for the warm welcome this week. Looking forward to working together.', date: 'Nov 20' },
  ],
  labels: ['Clients', 'Receipts', 'Travel'],
  counts: { drafts: 2, promotions: '4 new', social: '' },
  compose: null, // {to, subject, body} shows the New Message dialog
  reply: null, // {body} shows the inline reply box in the open email
  toast: null, // {text, undo} bottom-left snackbar
};

const unreadCount = (d) => (d.emails || []).filter((e) => e.unread).length;
const BAR = ['fmt', 'clip', 'link', 'smile', 'drive', 'image', 'lock', 'pencil', 'vdots'];

function header(d) {
  return `<header class="gm-top">
    <span class="gm-ib" data-sk="menu">${mi('menu', 24)}</span>
    <span class="gm-logo">${LOGO}<b>Gmail</b></span>
    <div class="gm-search" data-sk="search"><span class="gm-ib">${mi('search', 24)}</span><span class="gm-sq" data-sk-bind="search" data-placeholder="Search mail">${esc(d.search || '')}</span><span class="gm-ib">${mi('tune', 24)}</span></div>
    <span class="gm-sp"></span>
    <span class="gm-ib">${mi('help', 24)}</span><span class="gm-ib" data-sk="settings">${mi('gear', 24)}</span><span class="gm-ib gm-gem">${mi('spark', 22)}</span><span class="gm-ib">${mi('apps', 24)}</span>
    <span class="gm-me" data-sk="account">${avatar(d.user.name, 32, '#7b61ff')}</span>
  </header>`;
}

function nav(d) {
  const n = unreadCount(d);
  const items = [['inbox', 'inbox', 'Inbox', n ? n.toLocaleString('en-US') : ''], ['starred', 'star', 'Starred'], ['snoozed', 'clock', 'Snoozed'], ['sent', 'send', 'Sent'], ['drafts', 'draft', 'Drafts', d.counts?.drafts || ''], ['more', 'down', 'More']];
  const active = d.folder || 'inbox';
  return `<nav class="gm-nav">
    <div class="gm-compose" data-sk="compose">${mi('pencil', 24)}<span>Compose</span></div>
    ${items.map(([k, i, label, c]) => `<div class="gm-ni${k === active ? ' on' : ''}${k === 'inbox' && c ? ' b' : ''}" data-sk="nav.${k}">${mi(i, 20)}<span>${label}</span><em>${esc(c ?? '')}</em></div>`).join('')}
    <div class="gm-lh"><span>Labels</span><span class="gm-ib sm">${mi('plus', 20)}</span></div>
    ${(d.labels || []).map((l) => `<div class="gm-ni" data-sk="label.${esc(l)}">${mi('label', 20)}<span>${esc(l)}</span><em></em></div>`).join('')}
  </nav>`;
}

function row(e, i) {
  return `<div class="gm-row${e.unread ? ' un' : ''}${e.fresh ? ' fresh' : ''}" data-sk="email.${i}">
    <span class="gm-cb">${mi('box', 20)}</span><span class="gm-st${e.starred ? ' on' : ''}" data-sk="star.${i}">${mi(e.starred ? 'starOn' : 'star', 20)}</span>
    <span class="gm-from">${esc(e.from)}${e.replies?.length ? `, me <small>${e.replies.length + 1}</small>` : ''}</span>
    <span class="gm-sub"><b>${esc(e.subject)}</b><span> - ${esc(e.snippet || '')}</span></span>
    <span class="gm-date">${esc(e.date || '')}</span></div>`;
}

function inbox(d) {
  const tabs = [['primary', 'inbox', 'Primary'], ['promotions', 'tag', 'Promotions', d.counts?.promotions], ['social', 'people', 'Social', d.counts?.social]];
  const n = (d.emails || []).length;
  return `<div class="gm-tool"><span class="gm-ib sm cbx">${mi('box', 20)}${mi('caret', 18)}</span><span class="gm-ib sm" data-sk="refresh">${mi('refresh', 20)}</span><span class="gm-ib sm">${mi('vdots', 20)}</span>
      <span class="gm-sp"></span><span class="gm-pg">1–${Math.min(50, n)} of ${esc(d.total || n)}</span><span class="gm-ib sm dim">${mi('left', 20)}</span><span class="gm-ib sm">${mi('right', 20)}</span></div>
    <div class="gm-tabs">${tabs.map(([k, i, label, c]) => `<div class="gm-tab${(d.tab || 'primary') === k ? ' on' : ''}" data-sk="tab.${k}">${mi(i, 20)}<span>${label}</span>${c ? `<em class="${k}">${esc(c)}</em>` : ''}</div>`).join('')}</div>
    <div class="gm-list" data-sk="list">${(d.emails || []).map(row).join('')}</div>`;
}

function message(m, me, i) {
  const fromMe = m.from === 'me';
  const name = fromMe ? me.name : m.from, addr = fromMe ? me.email : m.email;
  return `<div class="gm-msg" data-sk="message.${i}">${avatar(name, 40, fromMe ? '#7b61ff' : undefined)}<div class="gm-mb">
    <div class="gm-mh"><b>${esc(name)}</b>${addr ? `<span class="gm-addr">&lt;${esc(addr)}&gt;</span>` : ''}<span class="gm-sp"></span><span class="gm-md">${esc(m.date || '')}</span><span class="gm-ib sm">${mi('star', 20)}</span><span class="gm-ib sm">${mi('smile', 20)}</span><span class="gm-ib sm">${mi('reply', 20)}</span><span class="gm-ib sm">${mi('vdots', 20)}</span></div>
    <div class="gm-to">to ${esc(m.to || 'me')} ${mi('caret', 16)}</div>
    <div class="gm-body">${esc(m.body || m.snippet || '').replace(/\n/g, '<br>')}</div></div></div>`;
}

function email(d) {
  const e = (d.emails || [])[d.open] || { subject: '', from: '' };
  const msgs = [{ from: e.from, email: e.email, date: e.date, body: e.body || e.snippet }, ...(e.replies || [])];
  const rp = d.reply;
  return `<div class="gm-tool"><span class="gm-ib sm" data-sk="back">${mi('back', 20)}</span><span class="gm-gap"></span><span class="gm-ib sm">${mi('archive', 20)}</span><span class="gm-ib sm">${mi('report', 20)}</span><span class="gm-ib sm">${mi('trash', 20)}</span><span class="gm-div"></span><span class="gm-ib sm">${mi('mail', 20)}</span><span class="gm-ib sm">${mi('clock', 20)}</span><span class="gm-ib sm">${mi('vdots', 20)}</span>
      <span class="gm-sp"></span><span class="gm-pg">${(d.open || 0) + 1} of ${esc(d.total || (d.emails || []).length)}</span><span class="gm-ib sm">${mi('left', 20)}</span><span class="gm-ib sm">${mi('right', 20)}</span></div>
    <div class="gm-thread" data-sk="thread" data-sk-scroll="bottom">
      <div class="gm-subj"><h2>${esc(e.subject)}</h2><span class="gm-chip">Inbox<i>${mi('close', 12)}</i></span><span class="gm-sp"></span><span class="gm-ib sm">${mi('print', 20)}</span><span class="gm-ib sm">${mi('ext', 20)}</span></div>
      ${msgs.map((m, i) => message(m, d.user, i)).join('')}
      ${rp ? `<div class="gm-reply">${avatar(d.user.name, 40, '#7b61ff')}<div class="gm-rbox"><div class="gm-rto">${mi('reply', 18)}${mi('caret', 16)}<span class="gm-pill">${esc(e.from)}</span></div>
          <div class="gm-rbody" data-sk="reply.body" data-sk-bind="reply.body" data-placeholder="">${esc(rp.body || '')}</div>
          <div class="gm-cbar"><span class="gm-send" data-sk="send"><span>Send</span><i>${mi('caret', 18)}</i></span>${BAR.map((x) => `<span class="gm-ib sm">${mi(x, 20)}</span>`).join('')}<span class="gm-sp"></span><span class="gm-ib sm" data-sk="reply.discard">${mi('trash', 20)}</span></div></div></div>`
    : `<div class="gm-acts"><span class="gm-ob" data-sk="reply">${mi('reply', 18)}Reply</span><span class="gm-ob" data-sk="replyAll">${mi('replyAll', 18)}Reply all</span><span class="gm-ob" data-sk="forward">${mi('forward', 18)}Forward</span><span class="gm-ob ic">${mi('smile', 18)}</span></div>`}
    </div>`;
}

function compose(c) {
  return `<div class="gm-cw" data-sk="composer"><div class="gm-ch"><span>${esc(c.subject || c.title || 'New Message')}</span><span class="gm-sp"></span>${mi('minimize', 16)}${mi('expand', 15)}<span data-sk="compose.close">${mi('close', 18)}</span></div>
    <div class="gm-cf"><span class="gm-cl">To</span><span class="gm-cv" data-sk="compose.to" data-sk-bind="compose.to" data-placeholder="">${esc(c.to || '')}</span><span class="gm-cc">Cc Bcc</span></div>
    <div class="gm-cf"><span class="gm-cv" data-sk="compose.subject" data-sk-bind="compose.subject" data-placeholder="Subject">${esc(c.subject || '')}</span></div>
    <div class="gm-cbody" data-sk="compose.body" data-sk-bind="compose.body" data-placeholder="">${esc(c.body || '')}</div>
    <div class="gm-cbar"><span class="gm-send" data-sk="send"><span>Send</span><i>${mi('caret', 18)}</i></span>${BAR.map((x) => `<span class="gm-ib sm">${mi(x, 20)}</span>`).join('')}<span class="gm-sp"></span><span class="gm-ib sm" data-sk="compose.discard">${mi('trash', 20)}</span></div></div>`;
}

function rail() {
  const app = (bg, glyph) => `<span class="gm-ra" style="background:${bg}">${glyph}</span>`;
  return `<aside class="gm-rail">${app('#1a73e8', '<b>31</b>')}${app('#fbbc04', mi('spark', 14))}${app('#1a73e8', '<i class="gm-chk"></i>')}${app('#1a73e8', mi('people', 14))}<span class="gm-rd"></span><span class="gm-ib sm">${mi('plus', 20)}</span></aside>`;
}

export function render(d) {
  const t = d.toast;
  return `<div class="gm">${header(d)}<div class="gm-mid">${nav(d)}<main class="gm-main">${d.view === 'email' ? email(d) : inbox(d)}</main>${rail()}</div>
    ${d.compose ? compose(d.compose) : ''}
    ${t ? `<div class="gm-toast" data-sk="toast"><span>${esc(t.text || t)}</span>${t.undo ? '<a>Undo</a><a>View message</a>' : ''}<i>${mi('close', 18)}</i></div>` : ''}</div>`;
}

export const actions = {
  /** Open an email from the list (marks it read). args: {index} */
  async openEmail(ctx, { index = 0 } = {}) { const d = ctx.data; d.open = index; d.view = 'email'; d.reply = null; if (d.emails[index]) d.emails[index].unread = false; ctx.rerender(); },
  /** Back to the inbox list. */
  async back(ctx) { const d = ctx.data; d.view = 'inbox'; d.reply = null; ctx.rerender(); },
  /** Open the New Message dialog. args: {to, subject, body}; then type into compose.to / compose.subject / compose.body */
  async compose(ctx, { to = '', subject = '', body = '' } = {}) { ctx.data.compose = { to, subject, body }; ctx.rerender(); },
  /** Open the inline reply box under the open email; then type into "reply.body". */
  async reply(ctx, { body = '' } = {}) { ctx.data.reply = { body }; ctx.rerender(); },
  /** Send the compose dialog (or the inline reply). Snackbar "Sending…" then "Message sent". args: {hideAfter ms, date} */
  async send(ctx, { hideAfter = 0, date = 'now' } = {}) {
    const d = ctx.data;
    if (d.reply && d.view === 'email') {
      const e = d.emails[d.open]; (e.replies ||= []).push({ from: 'me', to: e.from, date, body: d.reply.body }); d.reply = null;
    } else if (d.compose) d.compose = null;
    else return;
    d.toast = { text: 'Sending…' }; ctx.rerender(); await ctx.sleep(700);
    d.toast = { text: 'Message sent', undo: true }; ctx.rerender();
    if (hideAfter) { await ctx.sleep(hideAfter); d.toast = null; ctx.rerender(); }
  },
  /** A new email arrives at the top of the list (unread, slides in). args: {from, email, subject, snippet, body, date} */
  async receive(ctx, { from = 'Priya Nair', email = '', subject = '', snippet = '', body = '', date = 'now' } = {}) {
    const d = ctx.data; const e = { from, email, subject, snippet: snippet || body, body: body || snippet, date, unread: true, fresh: true };
    d.emails.unshift(e); if (d.view === 'email') d.open = (d.open || 0) + 1; ctx.rerender();
    await ctx.sleep(900); e.fresh = false; ctx.rerender();
  },
  /** Close the compose dialog / reply box without sending. */
  async discard(ctx) { ctx.data.compose = null; ctx.data.reply = null; ctx.rerender(); },
  /** Show or hide the snackbar. args: {text} (no text = hide) */
  async toast(ctx, { text = null } = {}) { ctx.data.toast = text ? { text } : null; ctx.rerender(); },
  async set(ctx, args) { Object.assign(ctx.data, args); ctx.rerender(); },
};

const NOTE = 'Built from memory of the 2024+ Material 3 Gmail web UI. Needs a real screenshot (reference/gmail/) to be trusted.';
export const screens = {
  inbox: { status: 'inferred', reference: null, note: NOTE, example: {} },
  email: { status: 'inferred', reference: null, note: NOTE + ' Thread view (subject, sender, body, Reply/Forward).', example: { view: 'email', open: 0 } },
  reply: { status: 'inferred', reference: null, note: NOTE + ' Inline reply box.', example: { view: 'email', open: 0, reply: { body: 'Looks good, I will send comments by Thursday.' } } },
  compose: { status: 'inferred', reference: null, note: NOTE + ' New Message dialog, bottom right.', example: { compose: { to: 'priya.nair@example.com', subject: 'Launch timeline', body: 'Hi Priya,\n\nThe timeline looks good to me.\n\nAlex' } } },
  sent: { status: 'inferred', reference: null, note: NOTE + ' "Message sent" snackbar.', example: { toast: { text: 'Message sent', undo: true } } },
};

registerApp('gmail', {
  label: 'Gmail', dockIcon: 'chrome', menus: ['File', 'Edit', 'View', 'History', 'Bookmarks', 'Profiles', 'Tab', 'Window', 'Help'],
  defaults, render, actions, screens, size: [1440, 860],
});
