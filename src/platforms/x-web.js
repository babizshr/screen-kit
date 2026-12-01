// X (x.com) web app, dark ("Lights out") and light. Shown inside the Chrome window (page.app = "x-web") or standalone.
// Built from memory of the 2025-26 x.com layout + measurements of an older single-post replica. Inter stands in for Chirp.
// All icons and the X glyph are own drawings (24px grid). Mock data only.
import { registerApp } from '../core.js';
import { esc, initials } from '../util.js';

// ---------- icons (own drawings, 24 grid) ----------
const S = (d, { s = 20, w = 1.8, fill = false, cls = '' } = {}) => `<svg class="xw-i ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const D = {
  home: '<path d="M3.5 10.2L12 3.2l8.5 7V20.5h-5.6v-6.2H9.1v6.2H3.5z"/>',
  explore: '<circle cx="10.6" cy="10.6" r="6.6"/><path d="M15.6 15.6L20.8 20.8"/>',
  bell: '<path d="M5.8 16.8V11a6.2 6.2 0 0 1 12.4 0v5.8l1.8 1.9H4z"/><path d="M9.6 21h4.8"/>',
  mail: '<rect x="3" y="4.8" width="18" height="14.4" rx="2.2"/><path d="M3.4 6.6l8.6 6.2 8.6-6.2"/>',
  grok: '<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="4.4"/><path d="M8.2 15.8l7.6-7.6"/>',
  bookmark: '<path d="M6 3.6h12v17.2l-6-4.4-6 4.4z"/>',
  people: '<circle cx="9" cy="8.4" r="3.3"/><path d="M3 19.6c.6-3.4 3-5.3 6-5.3s5.4 1.9 6 5.3z"/><path d="M15.4 5.4a3.2 3.2 0 0 1 0 6.2M17.6 14.4c2 .7 3.2 2.5 3.6 5.2h-2.4"/>',
  person: '<circle cx="12" cy="8" r="4.2"/><path d="M4.4 20.4c.8-4.2 3.8-6.4 7.6-6.4s6.8 2.2 7.6 6.4z"/>',
  more: '<circle cx="12" cy="12" r="9"/><circle cx="7.6" cy="12" r=".6" fill="currentColor"/><circle cx="12" cy="12" r=".6" fill="currentColor"/><circle cx="16.4" cy="12" r=".6" fill="currentColor"/>',
  dots: '<circle cx="5.5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="18.5" cy="12" r="1" fill="currentColor"/>',
  reply: '<path d="M9.9 3.4h4.2a7.7 7.7 0 0 1 3.8 14.4l-7.7 4.3v-3.6H9.9a7.55 7.55 0 0 1 0-15.1z"/>',
  repost: '<path d="M4.6 4.6v10.9a2.6 2.6 0 0 0 2.6 2.6h5.6M1.6 7.6l3-3 3 3M19.4 19.4V8.5a2.6 2.6 0 0 0-2.6-2.6h-5.6M22.4 16.4l-3 3-3-3"/>',
  like: '<path d="M12 20.3C5.3 16.1 3 12.6 3.2 9.4 3.4 6.6 5.5 4.8 7.9 4.8c1.8 0 3.1.9 4.1 2.5 1-1.6 2.3-2.5 4.1-2.5 2.4 0 4.5 1.8 4.7 4.6.2 3.2-2.1 6.7-8.8 10.9z"/>',
  views: '<path d="M5.2 20.4v-8.6M10 20.4V4.6M14.8 20.4v-6.4M19.6 20.4V9.2"/>',
  share: '<path d="M12 3.4v11.8M7.6 7.8L12 3.4l4.4 4.4M3.8 14v4.4a2.6 2.6 0 0 0 2.6 2.6h11.2a2.6 2.6 0 0 0 2.6-2.6V14"/>',
  media: '<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="2.6"/><circle cx="8.6" cy="8.8" r="1.7"/><path d="M20.6 15.4l-4.8-4.8-9.4 9.8"/>',
  gif: '<rect x="2.8" y="3.6" width="18.4" height="16.8" rx="2.6"/><path d="M10 9.2H8.3a1.6 1.6 0 0 0-1.6 1.6v2.4a1.6 1.6 0 0 0 1.6 1.6H10v-2.6H8.9M12.6 9.2v5.6M15.4 14.8V9.2h2.6M15.4 12h2.1" stroke-width="1.5"/>',
  poll: '<path d="M7.6 6h12.8M7.6 12h12.8M7.6 18h12.8"/><circle cx="3.8" cy="6" r=".9" fill="currentColor"/><circle cx="3.8" cy="12" r=".9" fill="currentColor"/><circle cx="3.8" cy="18" r=".9" fill="currentColor"/>',
  emoji: '<circle cx="12" cy="12" r="9"/><path d="M8 13.8a4.6 4.6 0 0 0 8 0"/><circle cx="9" cy="9.6" r=".7" fill="currentColor"/><circle cx="15" cy="9.6" r=".7" fill="currentColor"/>',
  sched: '<rect x="3" y="4.6" width="18" height="16" rx="2.4"/><path d="M3 9.4h18M8 2.8v3.6M16 2.8v3.6"/><path d="M12 12.6v3l2 1.2" stroke-width="1.5"/>',
  pin: '<path d="M12 21.2s-6.8-6.4-6.8-11.4a6.8 6.8 0 0 1 13.6 0c0 5-6.8 11.4-6.8 11.4z"/><circle cx="12" cy="9.8" r="2.4"/>',
  back: '<path d="M20 12H4.4M10.6 5.6L4.2 12l6.4 6.4"/>',
  search: '<circle cx="10.6" cy="10.6" r="6.6"/><path d="M15.6 15.6L20.8 20.8"/>',
  cal: '<rect x="3.4" y="4.8" width="17.2" height="15.6" rx="2.4"/><path d="M3.4 9.4h17.2M8 3v3.4M16 3v3.4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3.2-3.2a4 4 0 0 0-5.7-5.7l-1.2 1.2M14 10a4 4 0 0 0-5.7 0l-3.2 3.2a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
  edit2: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
};
const icon = (k, o) => S(D[k], o);
const XGLYPH = (s = 30) => `<svg class="xw-logo" width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M2.6 2.8h6.3l12.5 18.4h-6.3z" fill="currentColor"/><path d="M5.3 4.3h2.9l10.5 15.4h-2.9z" fill="var(--bg)"/><path d="M20.4 2.8L13.7 10.4M10.4 13.9L3.4 21.2" stroke="currentColor" stroke-width="2" stroke-linecap="square"/></svg>`;
// Verified rosette (16-point scalloped seal) + check
const ROSETTE = (() => { const pts = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 9.1 : 10.6; pts.push(`${(12 + r * Math.cos(a)).toFixed(2)},${(12 + r * Math.sin(a)).toFixed(2)}`); } return pts.join(' '); })();
const badge = (kind) => `<svg class="xw-badge ${kind === 'gold' ? 'gold' : kind === 'gray' ? 'gray' : ''}" viewBox="0 0 24 24"><polygon points="${ROSETTE}" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M7.6 12.3l3 3 5.9-6.2" fill="none" stroke="var(--badge-check)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// ---------- helpers ----------
const COLORS = ['#1d9bf0', '#7856ff', '#f91880', '#00ba7c', '#ff7a00', '#e0245e', '#17bf63'];
const hash = (s) => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const avatar = (p, size = 40, cls = '') => p?.avatar
  ? `<span class="xw-av ${cls}${p?.org ? ' org' : ''}" style="width:${size}px;height:${size}px"><img src="${esc(p.avatar)}" alt=""></span>`
  : `<span class="xw-av ${cls}${p?.org ? ' org' : ''}" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.4)}px;background:${esc(p?.color || COLORS[hash(p?.handle || p?.name) % COLORS.length])}">${esc(initials(p?.name))}</span>`;
/** 999 -> 999, 1240 -> 1.2K, 12600 -> 12.6K, 123456 -> 123K, 7059132 -> 7M. Strings pass through. '' for 0/null. */
export function abbr(n) {
  if (n == null || n === 0 || n === '') return '';
  if (typeof n === 'string') return n;
  const f = (v, s) => (Math.floor(v * 10) / 10).toString().replace(/\.0$/, '') + s;
  if (n >= 1e6) return f(n / 1e6, 'M');
  if (n >= 1e3) return n >= 1e5 ? Math.floor(n / 1e3) + 'K' : f(n / 1e3, 'K');
  return String(n);
}
const full = (n) => (typeof n === 'number' ? n.toLocaleString('en-US') : esc(n ?? ''));
/** Post text: links, @mentions and #hashtags in blue, line breaks kept. */
const fmt = (t) => esc(t).replace(/(https?:\/\/[^\s<]+|\b(?:[a-z0-9-]+\.)+(?:com|dev|io|ai|app|org|net|co)(?:\/[^\s<]*)?|[#@][A-Za-z0-9_]+)/gi, '<span class="xw-a">$1</span>').replace(/\n/g, '<br>');

function media(img, key) {
  if (!img) return '';
  if (typeof img === 'string') return `<div class="xw-media" data-sk="${key}.media"><img src="${esc(img)}" alt=""></div>`;
  const o = img === true ? {} : img;
  const [a, b] = o.colors || ['#1d9bf0', '#7856ff'];
  return `<div class="xw-media ph" data-sk="${key}.media" style="aspect-ratio:${esc(o.ratio || '16/9')};background:radial-gradient(80% 120% at 85% 10%,rgba(255,255,255,.28),transparent 60%),linear-gradient(135deg,${esc(a)},${esc(b)})">${o.label ? `<span>${esc(o.label)}</span>` : ''}</div>`;
}

function actionRow(p, key, big = false) {
  const n = (v) => `<span class="n">${abbr(v)}</span>`;
  const s = big ? 22.5 : 18.75;
  return `<div class="xw-acts${big ? ' big' : ''}">
    <span class="xw-act reply" data-sk="${key}.reply">${icon('reply', { s })}${n(p.replies)}</span>
    <span class="xw-act rt${p.reposted ? ' on' : ''}${p.pop === 'repost' ? ' pop' : ''}" data-sk="${key}.repost">${icon('repost', { s })}${n(p.reposts)}</span>
    <span class="xw-act like${p.liked ? ' on' : ''}${p.pop === 'like' ? ' pop' : ''}" data-sk="${key}.like">${icon('like', { s, fill: !!p.liked })}${n(p.likes)}</span>
    ${big ? `<span class="xw-act bm${p.bookmarked ? ' on' : ''}" data-sk="${key}.bookmark">${icon('bookmark', { s, fill: !!p.bookmarked })}${n(p.bookmarks)}</span><span class="xw-act share" data-sk="${key}.share">${icon('share', { s })}</span>`
    : `<span class="xw-act views" data-sk="${key}.views">${icon('views', { s })}${n(p.views)}</span>
    <span class="xw-act2"><span class="xw-act bm${p.bookmarked ? ' on' : ''}" data-sk="${key}.bookmark">${icon('bookmark', { s, fill: !!p.bookmarked })}</span><span class="xw-act share" data-sk="${key}.share">${icon('share', { s })}</span></span>`}
  </div>`;
}

function postRow(p, i, key = `post.${i}`) {
  return `<article class="xw-post${p.flash ? ' flash' : ''}" data-sk="${key}">
    ${p.repostedBy ? `<div class="xw-ctx">${icon('repost', { s: 14, w: 2.2 })}<span>${esc(p.repostedBy)} reposted</span></div>` : ''}
    <div class="xw-prow">${avatar(p, 40)}<div class="xw-pmain">
      <div class="xw-ph" data-sk="${key}.author"><b>${esc(p.name)}</b>${p.verified ? badge(p.verified) : ''}<span class="xw-mut">@${esc(p.handle)}</span><span class="xw-mut">·</span><span class="xw-mut">${esc(p.time || '')}</span><span class="xw-pmore">${icon('grok', { s: 18.75, w: 1.7 })}${icon('dots', { s: 18.75 })}</span></div>
      ${p.replyTo ? `<div class="xw-mut xw-rto">Replying to <span class="xw-a">@${esc(p.replyTo)}</span></div>` : ''}
      ${p.text ? `<div class="xw-txt">${fmt(p.text)}</div>` : ''}
      ${media(p.image, key)}
      ${actionRow(p, key)}
    </div></div></article>`;
}

// ---------- columns ----------
const NAV = [['home', 'home', 'Home'], ['explore', 'explore', 'Explore'], ['notifications', 'bell', 'Notifications'], ['messages', 'mail', 'Messages'], ['grok', 'grok', 'Grok'], ['bookmarks', 'bookmark', 'Bookmarks'], ['communities', 'people', 'Communities'], ['premium', 'x', 'Premium'], ['profile', 'person', 'Profile'], ['more', 'more', 'More']];
function leftNav(d) {
  const active = d.nav || (d.screen === 'profile' ? (d.profile?.handle === d.me.handle || !d.profile ? 'profile' : '') : 'home');
  const items = NAV.map(([k, ik, label]) => {
    const on = active === k;
    const badgeN = k === 'notifications' ? d.unread?.notifications : k === 'messages' ? d.unread?.messages : 0;
    const ico = ik === 'x' ? `<span class="xw-xi">${XGLYPH(23)}</span>` : icon(ik, { s: 26.25, w: on ? 2.3 : 1.75, fill: on && ['home', 'bookmarks', 'notifications', 'profile'].includes(k) });
    return `<div class="xw-nav${on ? ' on' : ''}" data-sk="nav.${k}"><span class="xw-nico">${ico}${badgeN ? `<em>${badgeN}</em>` : ''}</span><span class="xw-nl">${label}</span></div>`;
  }).join('');
  return `<header class="xw-left"><div class="xw-lin">
    <div class="xw-home" data-sk="logo">${XGLYPH(30)}</div>
    <nav>${items}</nav>
    <div class="xw-bigpost" data-sk="nav.post"><span class="t">Post</span><span class="i">${icon('edit2', { s: 24 })}</span></div>
    <div class="xw-acct" data-sk="account">${avatar(d.me, 40)}<div class="nm"><b>${esc(d.me.name)}</b><span>@${esc(d.me.handle)}</span></div><span class="dt">${icon('dots', { s: 18.75 })}</span></div>
  </div></header>`;
}

function rightCol(d) {
  const trends = (d.trends || []).map((t, i) => `<div class="xw-trend" data-sk="trend.${i}"><div><small>${esc(t.context || 'Trending')}</small><b>${esc(t.name)}</b>${t.posts ? `<small>${esc(t.posts)} posts</small>` : ''}</div><span class="xw-mut">${icon('dots', { s: 18.75 })}</span></div>`).join('');
  const follow = (d.follow || []).map((u, i) => `<div class="xw-wtf" data-sk="follow.${i}.user">${avatar(u, 40)}<div class="nm"><b><span>${esc(u.name)}</span>${u.verified ? badge(u.verified) : ''}</b><span>@${esc(u.handle)}</span></div><span class="xw-fbtn${u.following ? ' ing' : ''}" data-sk="follow.${i}">${u.following ? 'Following' : 'Follow'}</span></div>`).join('');
  return `<aside class="xw-right"><div class="xw-rin2">
    <div class="xw-search" data-sk="search">${icon('search', { s: 18, w: 2 })}<span class="q" data-sk="search.input" data-sk-bind="query" data-placeholder="Search">${esc(d.query || '')}</span></div>
    ${d.premiumCard === false ? '' : `<section class="xw-card xw-prem"><h2>Subscribe to Premium</h2><p>Subscribe to unlock new features and if eligible, receive a share of revenue.</p><span class="xw-sub" data-sk="premium.subscribe">Subscribe</span></section>`}
    ${trends ? `<section class="xw-card"><h2>What’s happening</h2>${trends}<div class="xw-more" data-sk="trends.more">Show more</div></section>` : ''}
    ${follow ? `<section class="xw-card"><h2>Who to follow</h2>${follow}<div class="xw-more" data-sk="follow.more">Show more</div></section>` : ''}
    <div class="xw-foot">Terms of Service <i>|</i> Privacy Policy <i>|</i> Cookie Policy <i>|</i> Accessibility <i>|</i> Ads info <i>|</i> More ··· <span>© 2026 X Corp.</span></div>
  </div></aside>`;
}

function compose(d) {
  const empty = !d.draft;
  return `<div class="xw-compose">${avatar(d.me, 40)}<div class="xw-cmain">
    <div class="xw-cin" data-sk="compose" data-sk-bind="draft" data-placeholder="${esc(d.placeholder)}">${esc(d.draft)}</div>
    ${empty ? '' : `<div class="xw-everyone">${icon('explore', { s: 16, w: 2.2 })}<span>Everyone can reply</span></div>`}
    <div class="xw-cbar"><span class="xw-tools">${['media', 'gif', 'grok', 'poll', 'emoji', 'sched', 'pin'].map((k) => `<span data-sk="compose.${k}">${icon(k, { s: 20, w: 1.7 })}</span>`).join('')}</span>
      <span class="xw-pbtn${empty ? ' off' : ''}" data-sk="compose.submit">Post</span></div>
  </div></div>`;
}

function home(d) {
  const pend = d.pending?.length ? `<div class="xw-showmore" data-sk="showPosts">Show ${d.pending.length} post${d.pending.length > 1 ? 's' : ''}</div>` : '';
  return `<div class="xw-sticky"><div class="xw-tabs"><span class="${d.tab !== 'following' ? 'on' : ''}" data-sk="tab.foryou"><i>For you</i></span><span class="${d.tab === 'following' ? 'on' : ''}" data-sk="tab.following"><i>Following</i></span></div></div>
    ${compose(d)}${pend}<div class="xw-feed" data-sk="timeline">${d.posts.map((p, i) => postRow(p, i)).join('')}</div>`;
}

function detail(d) {
  const i = d.open ?? 0, p = d.posts[i]; if (!p) return home(d);
  const replies = (p.comments || []).map((r, j) => postRow(r, j, `reply.${j}`)).join('');
  const views = abbr(p.views);
  return `<div class="xw-sticky"><div class="xw-bar"><span class="xw-backb" data-sk="back">${icon('back', { s: 20, w: 2 })}</span><b class="ttl">Post</b><span class="xw-rbtn" data-sk="post.replyTop">Reply</span></div></div>
    <article class="xw-detail" data-sk="detail">
      <div class="xw-dh">${avatar(p, 40)}<div class="nm" data-sk="post.${i}.author"><b><span>${esc(p.name)}</span>${p.verified ? badge(p.verified) : ''}</b><span>@${esc(p.handle)}</span></div><span class="xw-pmore">${icon('grok', { s: 20, w: 1.7 })}${icon('dots', { s: 20 })}</span></div>
      ${p.text ? `<div class="xw-dtxt">${fmt(p.text)}</div>` : ''}
      ${media(p.image, `post.${i}`)}
      <div class="xw-dtime"><span>${esc(p.date || '9:41 AM · Dec 1, 2026')}</span>${views ? ` · <b>${views}</b> Views` : ''}</div>
      ${actionRow(p, `post.${i}`, true)}
    </article>
    <div class="xw-rbox">${avatar(d.me, 40)}<div class="xw-rin" data-sk="replyBox" data-sk-bind="replyDraft" data-placeholder="Post your reply">${esc(d.replyDraft || '')}</div><span class="xw-pbtn${d.replyDraft ? '' : ' off'}" data-sk="replyBox.submit">Reply</span></div>
    <div class="xw-feed" data-sk="replies">${replies}</div>`;
}

function profile(d) {
  const u = { ...d.me, ...(d.profile || {}) };
  const own = u.handle === d.me.handle;
  const posts = d.posts.map((p, i) => [p, i]).filter(([p]) => p.handle === u.handle);
  const tabs = ['Posts', 'Replies', 'Highlights', 'Articles', 'Media', 'Likes'];
  const bg = typeof u.banner === 'string' ? `center/cover url('${esc(u.banner)}')` : `linear-gradient(120deg,${esc((u.banner || [])[0] || '#1d9bf0')},${esc((u.banner || [])[1] || '#7856ff')})`;
  return `<div class="xw-sticky"><div class="xw-bar"><span class="xw-backb" data-sk="back">${icon('back', { s: 20, w: 2 })}</span><div class="pt"><b><span>${esc(u.name)}</span>${u.verified ? badge(u.verified) : ''}</b><small>${full(u.postsCount ?? posts.length)} posts</small></div></div></div>
    <div class="xw-banner" style="background:${bg}"></div>
    <div class="xw-prof">
      <div class="xw-prow2">${avatar(u, 133, 'big')}<span class="xw-obtn${own ? '' : (u.following ? ' ing' : ' fill')}" data-sk="profile.follow">${own ? 'Edit profile' : u.following ? 'Following' : 'Follow'}</span></div>
      <div class="xw-pname"><b><span>${esc(u.name)}</span>${u.verified ? badge(u.verified) : ''}</b><span>@${esc(u.handle)}</span></div>
      ${u.bio ? `<div class="xw-bio">${fmt(u.bio)}</div>` : ''}
      <div class="xw-pmeta">${u.location ? `<span>${icon('pin', { s: 18.75 })}${esc(u.location)}</span>` : ''}${u.url ? `<span>${icon('link', { s: 18.75 })}<span class="xw-a">${esc(u.url)}</span></span>` : ''}<span>${icon('cal', { s: 18.75 })}Joined ${esc(u.joined || 'March 2019')}</span></div>
      <div class="xw-ff"><span data-sk="profile.following"><b>${full(u.followingCount ?? 312)}</b> Following</span><span data-sk="profile.followers"><b>${full(u.followers ?? 4821)}</b> Followers</span></div>
    </div>
    <div class="xw-ptabs">${tabs.map((t, k) => `<span class="${(d.profileTab ?? 0) === k ? 'on' : ''}" data-sk="profile.tab.${t.toLowerCase()}"><i>${t}</i></span>`).join('')}</div>
    <div class="xw-feed" data-sk="timeline">${posts.map(([p, i]) => postRow(p, i)).join('') || '<div class="xw-empty">No posts yet</div>'}</div>`;
}

// ---------- defaults ----------
export const defaults = {
  theme: 'dark', // dark ("Lights out") | light
  screen: 'home', // home | post | profile
  tab: 'foryou', // foryou | following
  nav: null, // force the highlighted left-nav item (default: home)
  open: null, // index into posts for the post screen
  me: { name: 'Alex Morgan', handle: 'alexmorgan_dev', color: '#7856ff' },
  placeholder: 'What’s happening?',
  draft: '', replyDraft: '', query: '',
  unread: { notifications: 3, messages: 0 },
  newPostTime: 'now', newPostDate: '9:41 AM · Dec 1, 2026',
  posts: [
    { name: 'Priya Nair', handle: 'priyabuilds', verified: 'blue', color: '#f91880', time: '2h', date: '7:18 AM · Dec 1, 2026',
      text: 'Shipped a tiny CLI that turns meeting notes into tickets.\n\n40 lines of Python, zero dependencies. Write-up here: priyabuilds.dev/notes-cli #buildinpublic',
      replies: 48, reposts: 112, likes: 864, views: 86400, bookmarks: 310,
      comments: [
        { name: 'Dev Patel', handle: 'devpatel', color: '#00ba7c', time: '2h', text: 'This is exactly the kind of tool I keep rewriting every quarter. Stealing it.', replies: 2, reposts: 0, likes: 64, views: 3100 },
        { name: 'Mara Okafor', handle: 'maraokafor', verified: 'blue', color: '#ff7a00', time: '1h', text: 'Does it handle action items with no owner? That is always the messy part for us.', replies: 1, reposts: 0, likes: 22, views: 1800 },
        { name: 'Priya Nair', handle: 'priyabuilds', verified: 'blue', color: '#f91880', time: '1h', text: '@maraokafor yes, they land in a "needs owner" column so nothing gets lost.', replies: 0, reposts: 1, likes: 38, views: 1500 },
        { name: 'Jonas Weber', handle: 'jonasweber', color: '#1d9bf0', time: '45m', text: 'Starred. Would love a version that reads from a calendar invite.', replies: 0, reposts: 0, likes: 9, views: 640 },
        { name: 'Lena Fischer', handle: 'lenafischer', color: '#7856ff', time: '30m', text: 'Zero dependencies is the real flex here.', replies: 0, reposts: 0, likes: 17, views: 900 },
      ] },
    { name: 'Lumen Labs', handle: 'lumenlabs', verified: 'gold', org: true, color: '#14171a', time: '4h', date: '5:02 AM · Dec 1, 2026',
      text: 'Lumen 2 is here: faster sync, offline mode and a brand-new editor. Rolling out to everyone this week.',
      image: { label: 'Lumen 2', colors: ['#1d9bf0', '#7856ff'] }, replies: 233, reposts: 860, likes: 5400, views: 412000, bookmarks: 1200 },
    { name: 'Dev Patel', handle: 'devpatel', color: '#00ba7c', time: '5h', date: '4:10 AM · Dec 1, 2026',
      text: 'Hot take: most dashboards should be a weekly email.', replies: 91, reposts: 47, likes: 702, views: 51200, bookmarks: 40 },
    { name: 'Sam Rivera', handle: 'samrivera', color: '#ff7a00', time: '7h', date: '2:33 AM · Dec 1, 2026',
      text: 'Morning run done before the rain. 10K in 52:40, new personal best.', replies: 12, reposts: 3, likes: 188, views: 9400 },
  ],
  pending: [],
  trends: [
    { context: 'Technology · Trending', name: '#DevTools', posts: '24.1K' },
    { context: 'Trending in United Kingdom', name: 'Offline mode', posts: '8,412' },
    { context: 'Sports · Trending', name: 'Marathon season', posts: '12.6K' },
    { context: 'Business and finance · Trending', name: '#Q4Planning', posts: '3,108' },
  ],
  follow: [
    { name: 'Mara Okafor', handle: 'maraokafor', verified: 'blue', color: '#ff7a00' },
    { name: 'Northwind Studio', handle: 'northwind', verified: 'gold', org: true, color: '#1d9bf0' },
    { name: 'Jonas Weber', handle: 'jonasweber', color: '#7856ff' },
  ],
  profile: null, // {name, handle, bio, location, url, joined, followingCount, followers, banner:[c1,c2]|"path", verified, following}
  toast: null,
};

// ---------- render ----------
export function render(d) {
  const center = d.screen === 'post' ? detail(d) : d.screen === 'profile' ? profile(d) : home(d);
  return `<div class="xw ${d.theme === 'light' ? 'light' : ''}"><div class="xw-page" data-sk="page"><div class="xw-cols">
    ${leftNav(d)}<main class="xw-center" data-sk="center">${center}</main>${rightCol(d)}
  </div></div>${d.toast ? `<div class="xw-toast" data-sk="toast"><span>${esc(d.toast)}</span><b>View</b></div>` : ''}</div>`;
}

// ---------- actions ----------
/** Rerender while keeping the page scroll position (innerHTML replacement would reset it). */
function rr(ctx, top) {
  let el = null; try { el = ctx.find('page'); } catch { /* not mounted */ }
  const y = top ?? el?.scrollTop ?? 0; ctx.rerender();
  try { ctx.find('page').scrollTop = y; } catch { /* ignore */ }
}
const postAt = (d, { index = 0, reply } = {}) => (reply != null ? (d.posts[d.open ?? 0]?.comments || [])[reply] : d.posts[index]);
async function toggle(ctx, args, flag, count, kind) {
  const p = postAt(ctx.data, args); if (!p) throw new Error(`x-web: no post at ${args.reply != null ? `reply ${args.reply}` : `index ${args.index ?? 0}`}`);
  const on = args.on ?? !p[flag]; if (on === !!p[flag]) return;
  p[flag] = on; if (typeof p[count] === 'number' || p[count] == null) p[count] = (p[count] || 0) + (on ? 1 : -1);
  p.pop = on ? kind : null; rr(ctx); await ctx.sleep(500); p.pop = null; rr(ctx);
}
const mine = (d, text, extra = {}) => ({ name: d.me.name, handle: d.me.handle, verified: d.me.verified, color: d.me.color, avatar: d.me.avatar, time: d.newPostTime, date: d.newPostDate, text, replies: 0, reposts: 0, likes: 0, views: 0, ...extra });

export const actions = {
  /** Post the compose draft: it slides in at the top of the timeline (blue highlight), with a "Your post was sent." toast. args: {toastMs=2600, image, time} */
  async post(ctx, { toastMs = 2600, image, time } = {}) {
    const d = ctx.data; if (!d.draft) return;
    const p = mine(d, d.draft, { flash: true, image, ...(time ? { time } : {}) });
    d.draft = ''; d.screen = 'home'; d.posts.unshift(p); d.toast = 'Your post was sent.'; rr(ctx);
    await ctx.sleep(1500); p.flash = false; rr(ctx);
    await ctx.sleep(Math.max(0, toastMs - 1500)); d.toast = null; rr(ctx);
  },
  /** Reply to the open post with replyDraft (post screen). New reply goes to the top of the replies. */
  async reply(ctx) {
    const d = ctx.data, p = d.posts[d.open ?? 0]; if (!p || !d.replyDraft) return;
    const r = mine(d, d.replyDraft, { flash: true }); (p.comments ||= []).unshift(r); p.replies = (p.replies || 0) + 1; d.replyDraft = ''; rr(ctx);
    await ctx.sleep(1500); r.flash = false; rr(ctx);
  },
  /** Like / unlike. args: {index} (timeline or open post) or {reply} (reply on the post screen), {on} to force. Heart turns pink with a pop, count +1. */
  async like(ctx, args = {}) { await toggle(ctx, args, 'liked', 'likes', 'like'); },
  /** Repost toggle (green). Same args as like. */
  async repost(ctx, args = {}) { await toggle(ctx, args, 'reposted', 'reposts', 'repost'); },
  /** Bookmark toggle (blue). Same args as like. */
  async bookmark(ctx, args = {}) { await toggle(ctx, args, 'bookmarked', 'bookmarks', 'bookmark'); },
  /** Open a post's page. args: {index} */
  async openPost(ctx, { index = 0 } = {}) {
    const d = ctx.data; let y = 0; try { y = ctx.find('page').scrollTop; } catch { /* */ }
    d._homeY = y; d.screen = 'post'; d.open = index; rr(ctx, 0);
  },
  /** Back to the timeline (restores its scroll position). */
  async back(ctx) { const d = ctx.data; const y = d._homeY || 0; d.screen = 'home'; rr(ctx, y); },
  /** Open a profile. args: {handle} (default: me) plus any profile fields (bio, followers, ...). */
  async profile(ctx, { handle, ...rest } = {}) {
    const d = ctx.data; const h = handle || d.me.handle;
    const src = h === d.me.handle ? d.me : d.posts.find((p) => p.handle === h) || (d.follow || []).find((u) => u.handle === h) || { handle: h, name: h };
    d._homeY = d.screen === 'home' ? (() => { try { return ctx.find('page').scrollTop; } catch { return 0; } })() : d._homeY;
    d.profile = { name: src.name, handle: h, verified: src.verified, color: src.color, avatar: src.avatar, org: src.org, ...(d.profile?.handle === h ? d.profile : {}), ...rest };
    d.screen = 'profile'; rr(ctx, 0);
  },
  /** Incoming post: a "Show 1 post" row appears under the composer, then (auto) the post drops into the timeline.
   *  args: {author:{name,handle,verified,color}, text, image, time, showMs=1500, auto=true} */
  async newPost(ctx, { author = {}, text = '', showMs = 1500, auto = true, ...rest } = {}) {
    const d = ctx.data;
    (d.pending ||= []).push({ name: 'Dev Patel', handle: 'devpatel', color: '#00ba7c', time: '1s', replies: 0, reposts: 0, likes: 0, views: 0, ...author, text, ...rest }); rr(ctx);
    if (auto) { await ctx.sleep(showMs); await actions.showPosts(ctx); }
  },
  /** Reveal pending posts (the "Show N posts" row) at the top of the timeline. */
  async showPosts(ctx) {
    const d = ctx.data; const ps = (d.pending || []).map((p) => ({ ...p, flash: true })); if (!ps.length) return;
    d.pending = []; d.posts.unshift(...ps.reverse()); rr(ctx); await ctx.sleep(1500); ps.forEach((p) => { p.flash = false; }); rr(ctx);
  },
  /** Follow toggle in "Who to follow". args: {index} */
  async follow(ctx, { index = 0 } = {}) { const u = (ctx.data.follow || [])[index]; if (u) { u.following = !u.following; rr(ctx); } },
  /** Switch For you / Following. args: {tab:"foryou"|"following"} */
  async tab(ctx, { tab = 'following' } = {}) { ctx.data.tab = tab; rr(ctx); },
  async set(ctx, args) { Object.assign(ctx.data, args); rr(ctx); },
};

// ---------- screens ----------
const NOTE = 'Built from memory of x.com (2025-26) plus measurements of an older single-post replica. Needs a screenshot of x.com (dark and light) before it is trusted.';
export const screens = {
  home: { status: 'inferred', reference: 'reference/x-web/README.md', note: `Home timeline: left nav, For you / Following, composer, posts, right column. ${NOTE}`, example: {} },
  'home-light': { status: 'inferred', reference: 'reference/x-web/README.md', note: `Light theme, composer with a draft and a "Show 1 post" row. ${NOTE}`, example: { theme: 'light', draft: 'Trying the light theme for once', pending: [{ name: 'Mara Okafor', handle: 'maraokafor', text: 'New post' }] } },
  post: { status: 'inferred', reference: 'reference/x-web/README.md', note: `Single post page: big text, "h:mm AM · Mon D, YYYY · N Views", action bar with counts, reply box, replies. ${NOTE}`, example: { screen: 'post', open: 0 } },
  profile: { status: 'inferred', reference: 'reference/x-web/README.md', note: `Profile: banner, avatar, bio, Following/Followers, tabs. ${NOTE}`, example: { screen: 'profile', profile: { name: 'Priya Nair', handle: 'priyabuilds', verified: 'blue', color: '#f91880', bio: 'Building small tools in public. Notes on shipping, Python and coffee. #buildinpublic', location: 'Bengaluru', url: 'priyabuilds.dev', joined: 'June 2017', followingCount: 418, followers: 12900, postsCount: 2140 } } },
};

registerApp('x-web', { label: 'X', dockIcon: 'chrome', menus: ['File', 'Edit', 'View', 'History', 'Bookmarks', 'Profiles', 'Tab', 'Window', 'Help'], defaults, render, actions, screens, size: [1600, 900] });
