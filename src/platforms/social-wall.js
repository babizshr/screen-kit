// Social wall: social media posts stamped on the desktop wallpaper. Use it as a transparent full-screen window
// ({x:0, y:0, w:1920, h:1080}). The arrangement follows the number of posts: columns are picked so the cards come out
// as big as possible inside `area`. Card types (`platform`): x, facebook, linkedin (posts); youtube, instagram, tiktok (comments).
// Mock data only. Class prefix sw- (wall) and fb- (Facebook card).
import { registerApp } from '../core.js';
import { esc, rng, initials } from '../util.js';
import { postRow, abbr } from './x-web.js';

const CARD_W = 600; // every card is laid out at this width, then scaled

export const defaults = {
  area: { x: 60, y: 64, w: 1800, h: 880 }, // where the cards may go (below the menu bar, above the Dock)
  gap: 40, tilt: 3, maxScale: 1.2, seed: 7,
  shown: null, // number of visible cards (null = all). The `stamp` action reveals the next one
  posts: [
    { platform: 'x', name: 'Mira Okafor', handle: 'miraokafor', verified: 'blue', time: 'Nov 26', text: 'Shipped the new onboarding today. Signups that finish setup went from 41% to 63% in the first week.', replies: 312, reposts: 1840, likes: 12600, views: 940000 },
    { platform: 'facebook', name: 'Daniel Reyes', verified: true, time: 'October 22', text: 'We just wrapped our biggest quarter yet. Thank you to everyone who tried the beta, sent feedback and stuck with us through the rough first version.\nHere is what we learned, and what comes next:', more: 'The short version: people want fewer settings and faster answers. So that is what we built…', likes: 82900, comments: 18100, shares: 4400, reactions: ['like', 'love'], viewMore: true },
    { platform: 'x', name: 'Sam Lindqvist', handle: 'samlindq', time: '3h', text: 'Hot take: most dashboards should be a weekly email.', replies: 88, reposts: 402, likes: 5100, views: 210000 },
    { platform: 'facebook', name: 'Priya Nair', time: '2 hours ago', text: 'Our team switched to a four-day week in March. Six months later, output is up and nobody wants to go back.', likes: 2300, comments: 410, shares: 96, reactions: ['like', 'love'] },
    { platform: 'linkedin', name: 'Leah Martins', verified: true, degree: '2nd', headline: 'I help small teams ship faster websites', time: '8h', follow: true, text: 'A regional clinic network is looking for a web design partner.\n\n$40K–$70K budget.\n\nAccessible redesign (WCAG 2.2 AA), patient-first navigation, and support for four languages.\n\nLink in comments 👇', likes: 147, comments: 77, reposts: 1, reactions: ['like', 'celebrate', 'love'] },
    { platform: 'x', name: 'Ada Brooks', handle: 'adabuilds', verified: 'blue', time: 'Dec 2', text: 'If your product needs a tutorial, the tutorial is the product. Fix the first five minutes.', replies: 140, reposts: 960, likes: 8800, views: 512000 },
    { platform: 'youtube', comments: [{ name: '@tomasbuilds', time: '2w ago', text: 'This is the clearest explanation of this I have found. Bookmarking it for the whole team.', likes: 117, replies: 8 }] },
    { platform: 'instagram', comments: [{ name: 'noor.makes', time: '1m', text: 'This is so clean 🔥', likes: 12 }, { name: 'jules_outdoors', time: '5h', text: 'Saving this for later', likes: 2, replies: 2 }] },
    { platform: 'tiktok', count: 98, comments: [{ name: 'Kai Moreno', time: 'Aug 12', text: 'Tried this today and it actually worked. Why did nobody tell me sooner?', likes: 1200 }, { name: 'Lena Fox', creator: true, reply: true, time: 'Aug 12', text: 'right!!! i was so skeptical at first', likes: 885 }], moreReplies: 12 },
  ],
};

// ---------- Facebook card (dark), from reference screenshot ----------
const fi = (d, s = 20, fill = 'none') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const FB = {
  like: '<path d="M7.5 10.5v9.8H4.4a1 1 0 0 1-1-1v-7.8a1 1 0 0 1 1-1zM7.5 10.5l3.6-6.7c1.6 0 2.7 1.3 2.4 2.9l-.6 3h5.3a2 2 0 0 1 2 2.4l-1.3 6.6a2 2 0 0 1-2 1.6H7.5"/>',
  comment: '<path d="M12 3.6c4.9 0 8.6 3.4 8.6 7.8S16.9 19.2 12 19.2c-1 0-2-.1-2.9-.4L4.6 20.6l1.2-3.7C4.3 15.4 3.4 13.5 3.4 11.4c0-4.4 3.7-7.8 8.6-7.8z"/>',
  share: '<path d="M13.4 4.6l7.4 6.6-7.4 6.6v-3.9c-4.6 0-7.6 1.3-9.6 4.6.6-5.1 3.3-9 9.6-9.6z"/>',
  globe: '<circle cx="12" cy="12" r="8.6"/><path d="M3.6 12h16.8M12 3.4c2.4 2.4 3.4 5.3 3.4 8.6s-1 6.2-3.4 8.6c-2.4-2.4-3.4-5.3-3.4-8.6s1-6.2 3.4-8.6z"/>',
  dots: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>',
};
const REACT = {
  like: '<circle cx="9" cy="9" r="9" fill="#0866ff"/><path d="M5.2 8.2h1.7v4.9H5.2zM7.6 13.1V8.2l2-3.3c.8 0 1.2.6 1.1 1.4l-.3 1.5h2.5c.6 0 1 .5.9 1.1l-.6 3.2c-.1.6-.6 1-1.2 1z" fill="#fff"/>',
  love: '<circle cx="9" cy="9" r="9" fill="#f33e58"/><path d="M9 13.4c-3-2-4.2-3.6-4.1-5.1.1-1.3 1.1-2.1 2.2-2.1.8 0 1.4.4 1.9 1.1.5-.7 1.1-1.1 1.9-1.1 1.1 0 2.1.8 2.2 2.1.1 1.5-1.1 3.1-4.1 5.1z" fill="#fff"/>',
};
const COLORS = ['#0866ff', '#e4405f', '#31a24c', '#f7b928', '#8a3ffc'];
const hash = (s) => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const fbAvatar = (p) => (p.avatar ? `<img class="fb-av" src="${esc(p.avatar)}" alt="">` : `<span class="fb-av" style="background:${esc(p.color || COLORS[hash(p.name) % COLORS.length])}">${esc(initials(p.name))}</span>`);

function facebook(p, key) {
  const paras = String(p.text || '').split('\n');
  if (p.more) paras.push(`${esc(p.more).replace(/…$/, '')}… <b class="fb-more">See more</b>`);
  return `<article class="fb-card" data-sk="${key}.card">
    <div class="fb-head">${fbAvatar(p)}<div class="fb-who"><div class="fb-name">${esc(p.name)}${p.verified ? '<svg class="fb-check" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#0866ff"/><path d="M4.6 8.2l2.3 2.3 4.6-4.8" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}</div>
      <div class="fb-time">${esc(p.time || '')} · ${fi(FB.globe, 12)}</div></div><span class="fb-dots">${fi(FB.dots, 20)}</span></div>
    <div class="fb-txt">${paras.map((t, i) => `<p>${i === paras.length - 1 && p.more ? t : esc(t)}</p>`).join('')}</div>
    <div class="fb-acts"><span>${fi(FB.like)}${abbr(p.likes)}</span><span>${fi(FB.comment)}${abbr(p.comments)}</span><span>${fi(FB.share)}${abbr(p.shares)}</span>
      <span class="fb-react">${(p.reactions || []).map((r) => (REACT[r] ? `<svg width="18" height="18" viewBox="0 0 18 18">${REACT[r]}</svg>` : '')).join('')}</span></div>
    ${p.viewMore ? '<div class="fb-view">View more comments</div>' : ''}
  </article>`;
}

// ---------- LinkedIn card (light), from reference screenshot ----------
const LI = {
  like: '<path d="M7.6 10.4v9.6H4.2V10.4zM7.6 10.4l3.8-6.6c1.5 0 2.5 1.2 2.2 2.7l-.6 3h5.4a1.9 1.9 0 0 1 1.9 2.3l-1.4 6.6a1.9 1.9 0 0 1-1.9 1.6H7.6"/>',
  comment: '<path d="M4 5.6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9.2a2 2 0 0 1-2 2h-6.2L7 20.6v-3.8H6a2 2 0 0 1-2-2z"/>',
  repost: '<path d="M7 6.4h9.6a2.4 2.4 0 0 1 2.4 2.4v4.4M16.4 3.6L19 6.4l-2.6 2.8M17 17.6H7.4A2.4 2.4 0 0 1 5 15.2v-4.4M7.6 20.4L5 17.6l2.6-2.8"/>',
  send: '<path d="M20.6 3.4L3.6 10l7 3.4 3.4 7zM10.6 13.4l10-10"/>',
  shield: '<path d="M12 3.4l7 2.6v5.6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
};
const LI_REACT = { like: '#378fe9', celebrate: '#6dae4f', love: '#df704d', support: '#bba9d1', insightful: '#f5bb5c', funny: '#44bfd3' };
const liAvatar = (p, s) => (p.avatar ? `<img class="li-av" style="width:${s}px;height:${s}px" src="${esc(p.avatar)}" alt="">` : `<span class="li-av" style="width:${s}px;height:${s}px;font-size:${Math.round(s * 0.38)}px;background:${esc(p.color || COLORS[hash(p.name) % COLORS.length])}">${esc(initials(p.name))}</span>`);

function linkedin(p, key) {
  return `<article class="li-card" data-sk="${key}.card">
    <div class="li-head">${liAvatar(p, 48)}<div class="li-who">
      <div class="li-name"><b>${esc(p.name)}</b>${p.verified ? fi(LI.shield, 16) : ''}${p.degree ? `<span class="li-mut">· ${esc(p.degree)}</span>` : ''}</div>
      ${p.headline ? `<div class="li-sub">${esc(p.headline)}</div>` : ''}
      <div class="li-sub li-time">${esc(p.time || '')} · ${fi(FB.globe, 14)}</div></div>
      ${p.follow ? '<span class="li-follow">+ Follow</span>' : ''}</div>
    <div class="li-txt">${esc(p.text || '')}</div>
    <div class="li-acts">${liAvatar(p.me || { name: 'You' }, 24)}<span class="li-caret"></span>
      <span>${fi(LI.like)}${abbr(p.likes)}</span><span>${fi(LI.comment)}${abbr(p.comments)}</span><span>${fi(LI.repost)}${abbr(p.reposts)}</span><span>${fi(LI.send)}</span>
      <span class="li-react">${(p.reactions || []).map((r) => `<i style="background:${LI_REACT[r] || '#378fe9'}"></i>`).join('')}</span></div>
  </article>`;
}

// ---------- comment cards: {comments:[{name, time, text, likes, replies, creator, reply}]} ----------
const av = (cls, c, s) => (c.avatar ? `<img class="${cls}" style="width:${s}px;height:${s}px" src="${esc(c.avatar)}" alt="">` : `<span class="${cls}" style="width:${s}px;height:${s}px;font-size:${Math.round(s * 0.4)}px;background:${esc(c.color || COLORS[hash(c.name) % COLORS.length])}">${esc(initials(c.name.replace(/^@/, '')))}</span>`);
const CI = {
  like: LI.like,
  dislike: '<path d="M7.6 13.6V4H4.2v9.6zM7.6 13.6l3.8 6.6c1.5 0 2.5-1.2 2.2-2.7l-.6-3h5.4a1.9 1.9 0 0 0 1.9-2.3l-1.4-6.6A1.9 1.9 0 0 0 17 4H7.6"/>',
  reply: '<path d="M4.6 4.4h14.8v11.8H9.2l-4.6 3.6zM8.6 8.6h6.8M8.6 12h4.6"/>',
  heart: '<path d="M12 20.3C5.3 16.1 3 12.6 3.2 9.4 3.4 6.6 5.5 4.8 7.9 4.8c1.8 0 3.1.9 4.1 2.5 1-1.6 2.3-2.5 4.1-2.5 2.4 0 4.5 1.8 4.7 4.6.2 3.2-2.1 6.7-8.8 10.9z"/>',
  dots: '<circle cx="12" cy="5.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="18.5" r="1.3" fill="currentColor"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  filter: '<path d="M4 6h16l-6.2 7.2V19l-3.6-1.6v-4.2z"/>',
  chev: '<path d="M9 6l6 6-6 6"/>', chevd: '<path d="M6 9l6 6 6-6"/>',
};

// YouTube comments (dark), from a 2025 mobile screenshot
function youtube(p, key) {
  const rows = p.comments.map((c, i) => `<div class="yt-c${c.replies ? ' thread' : ''}" data-sk="${key}.comment.${i}">${av('yt-av', c, 24)}<div class="yt-main">
    <div class="yt-meta">${esc(c.name)} · ${esc(c.time || '')}<span class="yt-dots">${fi(CI.dots, 18)}</span></div><div class="yt-txt">${esc(c.text)}</div>
    <div class="yt-acts"><span>${fi(CI.like, 18)}${abbr(c.likes)}</span><span>${fi(CI.dislike, 18)}</span><span>${fi(CI.reply, 18)}</span></div>
    ${c.replies ? `<div class="yt-rep">${c.replies} ${c.replies === 1 ? 'reply' : 'replies'}${fi(CI.chev, 14)}</div>` : ''}</div></div>`).join('');
  return `<article class="yt-card" data-sk="${key}.card">${p.header === false ? '' : '<div class="yt-head">Comments</div>'}${rows}</article>`;
}

// Instagram comments (light), from Meta's 2026 press image
function instagram(p, key) {
  const rows = p.comments.map((c, i) => `<div class="ig-c" data-sk="${key}.comment.${i}">${av('ig-av', c, 32)}<div class="ig-main">
    <div class="ig-meta"><b>${esc(c.name)}</b> <span>${esc(c.time || '')}</span></div><div class="ig-txt">${esc(c.text)}</div><div class="ig-reply">Reply</div>
    ${c.replies ? `<div class="ig-view"><i></i>View ${c.replies} ${c.replies === 1 ? 'reply' : 'replies'}</div>` : ''}</div>
    <div class="ig-like">${fi(CI.heart, 16)}<span>${abbr(c.likes)}</span></div></div>`).join('');
  return `<article class="ig-card" data-sk="${key}.card">${p.header === false ? '' : '<div class="ig-head"><i></i>Comments</div>'}${rows}</article>`;
}

// TikTok comments (light), from TikTok's 2026 press image
function tiktok(p, key) {
  const rows = p.comments.map((c, i) => `<div class="tt-c${c.reply ? ' reply' : ''}" data-sk="${key}.comment.${i}">${av('tt-av', c, c.reply ? 24 : 32)}<div class="tt-main">
    <div class="tt-name">${esc(c.name)}${c.creator ? ' · <em>Creator</em>' : ''}</div><div class="tt-txt">${esc(c.text)}</div>
    <div class="tt-meta"><span>${esc(c.time || '')}</span><b>Reply</b><span class="tt-r">${fi(CI.heart, 16)}${abbr(c.likes)}</span>${fi(CI.dislike, 16)}</div></div></div>`).join('');
  return `<article class="tt-card" data-sk="${key}.card">${p.header === false ? '' : `<div class="tt-head">${p.count ? `${abbr(p.count)} comments` : 'Comments'}${fi(CI.filter, 12)}<span>${fi(CI.close, 18)}</span></div>`}${rows}
    ${p.moreReplies ? `<div class="tt-view">View ${p.moreReplies} replies${fi(CI.chevd, 12)}</div>` : ''}</article>`;
}

const CARDS = {
  x: (p, key) => `<div class="xw sw-x">${postRow(p, 0, key)}</div>`,
  facebook,
  linkedin,
  youtube,
  instagram,
  tiktok,
};

// ---------- wall ----------
export function render(d) {
  const shown = d.shown ?? d.posts.length;
  const cards = d.posts.map((p, i) => {
    const card = CARDS[p.platform] ? CARDS[p.platform](p, `post.${i}`) : `<div class="sw-missing">No "${esc(p.platform)}" card yet</div>`;
    return `<div class="sw-slot${i >= shown ? ' off' : ''}${p.anim ? ' pop' : ''}" data-sk="post.${i}" style="--d:${p.anim || 0}ms"><div class="sw-card">${card}</div></div>`;
  }).join('');
  return `<div class="sw">${cards}</div>`;
}

/** Masonry for c = 1..n columns; keep the one where the cards come out biggest. Pure: card heights in, slots out. */
export function arrange(heights, { area, gap, maxScale, tilt = 0 }) {
  const gy = gap + CARD_W * Math.sin((tilt * Math.PI) / 180); // stacked cards tilt towards each other: keep them apart
  let best = null;
  for (let c = 1; c <= heights.length; c++) {
    const cols = Array.from({ length: c }, () => ({ h: 0, items: [] }));
    heights.forEach((h, i) => { const col = cols.reduce((a, b) => (b.h < a.h ? b : a)); col.items.push({ i, y: col.h, h }); col.h += h + gy; });
    const w = c * CARD_W + (c - 1) * gap, h = Math.max(...cols.map((k) => k.h - gy));
    const s = Math.min(area.w / w, area.h / h, maxScale);
    if (!best || s > best.s - 1e-6) best = { s, cols, w, h }; // ties (capped at maxScale): more columns, spread across the desktop
  }
  if (!best) return [];
  const { s, cols, w } = best, out = [];
  const x0 = area.x + (area.w - w * s) / 2;
  cols.forEach((col, k) => {
    const y0 = area.y + (area.h - (col.h - gy) * s) / 2; // each column centred vertically
    for (const it of col.items) out[it.i] = { x: x0 + k * (CARD_W + gap) * s, y: y0 + it.y * s, s };
  });
  return out;
}

function layout(el, d) {
  const slots = [...el.querySelectorAll('.sw-slot')];
  const pos = arrange(slots.map((s) => s.firstElementChild.offsetHeight), d);
  const r = rng(d.seed);
  slots.forEach((slot, i) => {
    const p = pos[i], j = d.gap / 4;
    const rot = (r() * 2 - 1) * d.tilt, dx = (r() * 2 - 1) * j; // sideways jitter only: vertical room is taken by the tilt
    Object.assign(slot.style, { left: `${p.x + dx}px`, top: `${p.y}px`, width: `${CARD_W * p.s}px` });
    slot.style.setProperty('--r', `${rot.toFixed(2)}deg`);
    slot.firstElementChild.style.transform = `scale(${p.s})`;
    slot.style.height = `${slot.firstElementChild.offsetHeight * p.s}px`;
  });
}

// Cards need a layout pass to measure; on the first paint the window isn't in the document yet (it is a tick later).
export function mounted(el, d) { if (el.isConnected) layout(el, d); else queueMicrotask(() => layout(el, d)); }

export const actions = {
  /** Reveal the next card(s) with a stamp. args: {count, ms, gapMs} */
  async stamp(ctx, { count = 1, ms = 420, gapMs = 250 } = {}) {
    const d = ctx.data;
    for (let k = 0; k < count; k++) {
      const shown = d.shown ?? d.posts.length; if (shown >= d.posts.length) return;
      const p = d.posts[shown]; p.anim = ctx.instant ? 0 : ms; d.shown = shown + 1; ctx.rerender();
      await ctx.sleep(ms); p.anim = 0; // later redraws don't replay the stamp
      if (k < count - 1) await ctx.sleep(gapMs);
    }
  },
  async set(ctx, args) { Object.assign(ctx.data, args); ctx.rerender(); },
};

export const screens = {
  wall: { status: 'partial', reference: null, note: 'Posts: X, Facebook (dark), LinkedIn (light). Comments: YouTube (dark), Instagram, TikTok (light). Each measured from one real screenshot; fonts are stand-ins, TikTok reference was small. Wanted: Instagram posts, LinkedIn comments, other themes.', example: {} },
};

registerApp('social-wall', { label: 'Finder', dockIcon: 'finder', menus: ['File', 'Edit', 'View', 'Go', 'Window', 'Help'], defaults, render, mounted, actions, screens, flat: true, size: [1920, 1080] });
