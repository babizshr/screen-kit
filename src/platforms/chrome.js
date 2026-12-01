// Google Chrome window (macOS). The page can be: an image (real screenshot), plain HTML, or another ScreenKit app (web version).
import { registerApp } from '../core.js';
import { esc, ic, lights } from '../util.js';

const INIT = new WeakSet(); // page objects whose app data got defaults (keep the same object so actions stay live)

export const defaults = {
  theme: 'light', // light | dark
  tabs: [{ title: 'New Tab' }], active: 0,
  url: '', bookmarks: false,
  page: { color: '#ffffff' }, // {image:"assets/..png", scrollY} | {html:"..."} | {app:"whatsapp-desktop", data:{...}} | {color}
  profile: 'A',
};

function favicon(t) {
  if (t.favicon) return `<img src="${esc(t.favicon)}" width="16" height="16" alt="">`;
  const ch = (t.title || '?').trim()[0] || '?';
  return `<span class="cr-fav" style="background:${esc(t.color || '#8ab4f8')}">${esc(ch.toUpperCase())}</span>`;
}

function page(p, ctx) {
  if (!p) return '';
  if (p.app && ctx.apps[p.app]) { const a = ctx.apps[p.app]; if (!INIT.has(p)) { p.data = { ...JSON.parse(JSON.stringify(a.defaults || {})), ...(p.data || {}) }; INIT.add(p); } const data = p.data; return `<div class="cr-app" data-sk-root="page.data">${a.render(data, { ...ctx, embedded: true })}</div>`; }
  if (p.image) return `<div class="cr-scroll" data-sk="page"><img src="${esc(p.image)}" alt="" style="width:100%;display:block"></div>`;
  if (p.html) return `<div class="cr-scroll cr-html" data-sk="page">${p.html}</div>`;
  return `<div class="cr-scroll" data-sk="page" style="background:${esc(p.color || '#fff')}"></div>`;
}

export function render(d, ctx) {
  const tabs = d.tabs.map((t, i) => `<div class="cr-tab${i === d.active ? ' on' : ''}" data-sk="tab.${i}">${favicon(t)}<span class="cr-tt">${esc(t.title)}</span>${ic('x', { s: 12, w: 1.6 })}</div>`).join('');
  const url = d.url.replace(/^https?:\/\//, '');
  return `<div class="cr ${d.theme === 'dark' ? 'dark' : ''}">
    <div class="cr-strip">${lights()}<div class="cr-tabs">${tabs}<span class="cr-new" data-sk="newtab">${ic('plus', { s: 15 })}</span></div><span class="cr-chev">${ic('chevd', { s: 14 })}</span></div>
    <div class="cr-bar"><span class="cr-nav">${ic('back', { s: 16 })}<span class="dim">${ic('fwd', { s: 16 })}</span>${ic('reload', { s: 16 })}</span>
      <div class="cr-omni" data-sk="omnibox">${url ? ic('sliders', { s: 14 }) : ic('search', { s: 14 })}<span class="cr-url" data-sk="url" data-sk-bind="url" data-placeholder="Search Google or type a URL">${esc(url)}</span>${ic('star', { s: 15 })}</div>
      <span class="cr-ext">${ic('ext', { s: 15 })}</span><span class="cr-prof">${esc(d.profile)}</span>${ic('vdots', { s: 16 })}</div>
    ${d.bookmarks ? `<div class="cr-bm">${(d.bookmarks === true ? [] : d.bookmarks).map((b) => `<span>${esc(b)}</span>`).join('')}</div>` : ''}
    <div class="cr-page">${page(d.page, ctx)}</div></div>`;
}

export const actions = {
  /** Go to a page. args: {url, title, page, favicon, color} */
  async navigate(ctx, { url, title, page: p, favicon, color, loadMs = 500 }) {
    const d = ctx.data; d.url = url ?? d.url;
    const t = d.tabs[d.active]; if (title) t.title = title; if (favicon) t.favicon = favicon; if (color) t.color = color;
    d.page = { color: '#fff' }; ctx.rerender(); await ctx.sleep(loadMs);
    if (p) d.page = p; ctx.rerender();
  },
  async newTab(ctx, { title = 'New Tab', ...rest } = {}) { const d = ctx.data; d.tabs.push({ title, ...rest }); d.active = d.tabs.length - 1; d.url = ''; d.page = { color: '#fff' }; ctx.rerender(); },
  async tab(ctx, { index }) { ctx.data.active = index; ctx.rerender(); },
  async set(ctx, args) { Object.assign(ctx.data, args); ctx.rerender(); },
};

export const screens = {
  window: { status: 'inferred', reference: null, note: 'Chrome 2024+ "refresh" look from memory. Send a screenshot of your Chrome (light and dark) to make it exact.', example: { tabs: [{ title: 'Claude', color: '#d97757' }, { title: 'Inbox (3)', color: '#ea4335' }], url: 'https://claude.ai/new', page: { html: '<div style="padding:80px;font:600 40px Inter;color:#222">Any page: image, HTML or a ScreenKit app</div>' } } },
};

registerApp('chrome', {
  label: 'Google Chrome', dockIcon: 'chrome', menus: ['File', 'Edit', 'View', 'History', 'Bookmarks', 'Profiles', 'Tab', 'Window', 'Help'],
  defaults, render, actions, screens,
  delegate: (d) => (d.page && d.page.app ? { app: d.page.app, data: d.page.data } : null),
});
