// ScreenKit core: stage (background, OS, windows), cursor, camera and the flow player.
// Platform modules register themselves with registerApp(). They are pure: render(data) -> HTML string.
import { esc, rng } from './util.js';
import * as macos from './platforms/macos.js';
import * as ios from './platforms/ios.js';

const APPS = {};
export function registerApp(name, def) { APPS[name] = { name, ...def }; }
export function apps() { return APPS; }

const W = 1920, H = 1080;
const INIT = new WeakSet();
const deep = (o) => JSON.parse(JSON.stringify(o));
const getPath = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
const setPath = (o, p, v) => { const ks = p.split('.'); const last = ks.pop(); const t = ks.reduce((a, k) => (a[k] ??= {}), o); t[last] = v; };
function merge(a, b) {
  for (const [k, v] of Object.entries(b || {})) {
    if (v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) merge(a[k], v);
    else a[k] = deep(v);
  }
  return a;
}

/** Background presets (CSS only, no image files). Use {image:"path or URL"} for your own wallpaper. */
export const DEFAULT_BG = { image: 'assets/wallpapers/vernazza.jpg' }; // used when a flow sets no background
export const BACKGROUNDS = {
  sonoma: 'radial-gradient(120% 90% at 20% 10%,#f6b38a 0%,transparent 55%),radial-gradient(110% 90% at 85% 30%,#8a6dd8 0%,transparent 55%),radial-gradient(120% 120% at 50% 100%,#1d3f8f 0%,#0e1a3a 70%)',
  graphite: 'radial-gradient(100% 100% at 50% 0%,#3a3d44 0%,#16171a 70%)',
  dawn: 'linear-gradient(160deg,#ffd8b5 0%,#f19a8e 40%,#6c5b9e 100%)',
  studio: 'linear-gradient(180deg,#f3f1ec 0%,#e7e4dc 100%)',
};

export class Stage {
  constructor(host, { interactive = false } = {}) {
    this.host = host; this.speed = 1; this.instant = false; this.interactive = interactive;
    host.classList.add('sk-viewport');
    host.innerHTML = `<div class="sk-stage"><div class="sk-camera"><div class="sk-bg"></div><div class="sk-desk"></div><div class="sk-wins"></div><div class="sk-os"></div><div class="sk-over"></div><div class="sk-cursor">${CURSOR}</div></div></div>`;
    this.stage = host.querySelector('.sk-stage');
    this.cam = host.querySelector('.sk-camera');
    this.cursor = host.querySelector('.sk-cursor');
    this.cur = { x: W * 0.62, y: H * 0.7 }; this.camState = { x: 0, y: 0, s: 1 };
    this.fit(); new ResizeObserver(() => this.fit()).observe(host);
  }
  fit() {
    const r = this.host.getBoundingClientRect(); if (!r.width) return;
    this.scale = Math.min(r.width / W, r.height / H);
    this.stage.style.transform = `translate(${(r.width - W * this.scale) / 2}px,${(r.height - H * this.scale) / 2}px) scale(${this.scale})`;
  }

  // ---------- scene ----------
  load(scene) {
    this.run = (this.run || 0) + 1; // stops a flow still playing on the old scene
    this.scene = merge({ os: { type: 'macos', menubar: {}, dock: {} }, windows: [], cursor: {} }, deep(scene));
    this.scene.windows.forEach((w, i) => { w.z ??= i + 1; });
    this.camState = { x: 0, y: 0, s: 1 }; this.applyCamera(0);
    if (this.scene.cursor.x != null) this.cur = { x: this.scene.cursor.x, y: this.scene.cursor.y };
    this.cursor.style.display = this.scene.cursor.hidden ? 'none' : '';
    this.host.querySelector('.sk-over').innerHTML = '';
    this.setupDevice();
    this.renderAll();
    this.placeCursor();
  }
  /** os.type "ios": an iPhone in the middle of the canvas; windows become full-screen app screens inside it. */
  setupDevice() {
    const os = this.scene.os, desk = this.host.querySelector('.sk-desk'), wins = this.host.querySelector('.sk-wins');
    this.ios = os.type === 'ios';
    this.cursor.classList.toggle('touch', (this.scene.cursor.style || (this.ios ? 'touch' : 'arrow')) === 'touch');
    if (!this.ios) { desk.innerHTML = ''; if (wins.parentElement !== this.cam) this.cam.insertBefore(wins, this.host.querySelector('.sk-os')); return; }
    const s = os.scale ?? 1.1, B = 13, ow = (ios.SCREEN.w + 2 * B) * s, oh = (ios.SCREEN.h + 2 * B) * s;
    const x = os.x ?? (os.align === 'left' ? 260 : os.align === 'right' ? W - 260 - ow : (W - ow) / 2), y = os.y ?? (H - oh) / 2;
    desk.innerHTML = `<div class="sk-phone" style="left:${x}px;top:${y}px;transform:scale(${s})"><div class="sk-phone-screen"><div class="sk-phone-os"></div></div></div>`;
    const screen = desk.querySelector('.sk-phone-screen'); screen.insertBefore(wins, screen.firstChild);
  }
  renderAll() {
    this.renderBg();
    const wins = this.host.querySelector('.sk-wins'); wins.innerHTML = '';
    for (const w of this.scene.windows) wins.appendChild(this.makeWin(w));
    this.renderOS();
  }
  renderBg() {
    const b = this.scene.background || DEFAULT_BG, el = this.host.querySelector('.sk-bg');
    el.style.background = b.image ? `#000 url("${b.image}") center/cover no-repeat` : (b.color || BACKGROUNDS[b.preset] || BACKGROUNDS.sonoma);
  }
  renderOS() {
    const os = this.scene.os || {}; const el = this.host.querySelector('.sk-os');
    const top = this.topWindow(); const app = top && APPS[top.app];
    if (this.ios) {
      el.innerHTML = '';
      const tone = os.statusBar || (top && app?.statusBar?.(top.data || {})) || 'dark';
      this.host.querySelector('.sk-phone-os').innerHTML = ios.statusBar({ time: os.time || '9:41', tone }) + ios.island() + ios.homeIndicator(tone);
      return;
    }
    if (os.type === 'none') { el.innerHTML = ''; return; }
    const appName = os.menubar.app || (top && (top.title || app?.title?.(top.data || {}) || app?.label)) || 'Finder';
    el.innerHTML = (os.menubar === false ? '' : macos.menubar({ ...os.menubar, app: appName, menus: os.menubar.menus || app?.menus })) +
      (os.dock === false ? '' : macos.dock({ ...os.dock, running: os.dock.running || this.scene.windows.map((w) => APPS[w.app]?.dockIcon).filter(Boolean) }));
  }
  topWindow() { return [...this.scene.windows].sort((a, b) => b.z - a.z)[0]; }
  win(id) { const w = this.scene.windows.find((x) => x.id === id); if (!w) throw new Error(`No window "${id}"`); return w; }
  makeWin(w) {
    const el = document.createElement('div');
    el.className = 'sk-win'; el.dataset.id = w.id;
    this.paintWin(w, el); return el;
  }
  paintWin(w, el = this.winEl(w.id)) {
    const app = APPS[w.app];
    if (this.ios) { w.x ??= 0; w.y ??= 0; w.w ??= ios.SCREEN.w; w.h ??= ios.SCREEN.h; w.flat ??= true; }
    if (!app) { el.innerHTML = `<div class="sk-missing">Unknown app "${esc(w.app)}"</div>`; return; }
    if (!INIT.has(w)) { w.data = merge(deep(app.defaults || {}), w.data || {}); INIT.add(w); } // once: actions keep a live reference to w.data
    const d = w.data;
    Object.assign(el.style, { left: w.x + 'px', top: w.y + 'px', width: w.w + 'px', height: w.h + 'px', zIndex: w.z, display: w.hidden ? 'none' : '' });
    el.classList.toggle('sk-flat', !!w.flat || !!app.flat);
    const keep = {}; el.querySelectorAll('[data-sk]').forEach((s) => { if (s.scrollTop) keep[s.dataset.sk] = s.scrollTop; }); // redraw keeps scroll positions
    el.innerHTML = app.render(d, { id: w.id, w: w.w, h: w.h, apps: APPS, ios: this.ios });
    for (const [k, v] of Object.entries(keep)) { const s = el.querySelector(`[data-sk="${CSS.escape(k)}"]`); if (s) s.scrollTop = v; }
    app.mounted?.(el, d);
    el.querySelectorAll('[data-sk-scroll="bottom"]').forEach((s) => { s.scrollTop = s.scrollHeight; });
    if (this.ios && el.isConnected) this.renderOS(); // status bar colour follows the app's theme
  }
  winEl(id) { return this.host.querySelector(`.sk-win[data-id="${CSS.escape(id)}"]`); }

  /** Find an element: "win:name" (data-sk="name" inside window), "os:dock.chrome", "#css" or {x,y}. */
  find(target) {
    if (typeof target !== 'string') return null;
    if (target.startsWith('#') || target.startsWith('.')) return this.host.querySelector(target);
    const i = target.indexOf(':'); const scope = target.slice(0, i), name = target.slice(i + 1);
    const root = scope === 'os' ? this.host.querySelector(this.ios ? '.sk-phone-os' : '.sk-os') : scope === 'over' ? this.host.querySelector('.sk-over') : this.winEl(scope);
    if (!root) throw new Error(`No window "${scope}" for target "${target}"`);
    if (!name) return root;
    const el = root.querySelector(`[data-sk="${CSS.escape(name)}"]`);
    if (!el) throw new Error(`Target "${target}" not found. Available: ${[...root.querySelectorAll('[data-sk]')].map((e) => e.dataset.sk).join(', ')}`);
    return el;
  }
  /** Element rect in stage coordinates (independent of camera and viewport scale). */
  rectOf(el) {
    const r = el.getBoundingClientRect(), c = this.cam.getBoundingClientRect(), k = this.scale * this.camState.s;
    return { x: (r.left - c.left) / k, y: (r.top - c.top) / k, w: r.width / k, h: r.height / k };
  }
  pointOf(target, at = [0.5, 0.5]) {
    if (target && typeof target === 'object' && 'x' in target) return target;
    const r = this.rectOf(this.find(target));
    return { x: r.x + r.w * at[0], y: r.y + r.h * at[1] };
  }

  // ---------- primitives ----------
  sleep(ms) { if (this.instant || !ms) return Promise.resolve(); return new Promise((res) => setTimeout(res, ms / this.speed)); }
  anim(el, frames, ms, easing = 'cubic-bezier(.25,.1,.25,1)') {
    if (this.instant || !ms) { const last = frames[frames.length - 1]; Object.assign(el.style, last); return Promise.resolve(); }
    const a = el.animate(frames, { duration: ms / this.speed, easing, fill: 'forwards' });
    return a.finished.then(() => { Object.assign(el.style, frames[frames.length - 1]); a.cancel(); });
  }
  placeCursor() { this.cursor.style.transform = `translate(${this.cur.x}px,${this.cur.y}px)`; }
  async moveCursor(target, ms = 650, at) {
    const p = this.pointOf(target, at); const from = `translate(${this.cur.x}px,${this.cur.y}px)`;
    this.cur = { x: p.x, y: p.y };
    await this.anim(this.cursor, [{ transform: from }, { transform: `translate(${p.x}px,${p.y}px)` }], ms, 'cubic-bezier(.45,.05,.25,1)');
  }
  async clickFx() {
    const r = document.createElement('div'); r.className = 'sk-ripple';
    r.style.left = this.cur.x + 'px'; r.style.top = this.cur.y + 'px';
    this.host.querySelector('.sk-over').appendChild(r);
    if (!this.instant) for (const c of this.cursor.children) c.animate([{ transform: 'scale(1)' }, { transform: 'scale(.82)' }, { transform: 'scale(1)' }], { duration: 220 / this.speed });
    setTimeout(() => r.remove(), this.instant ? 0 : 600 / this.speed);
    await this.sleep(160);
  }
  applyCamera(ms) {
    const { x, y, s } = this.camState;
    return this.anim(this.cam, [{ transform: getComputedStyle(this.cam).transform === 'none' ? 'none' : getComputedStyle(this.cam).transform }, { transform: `translate(${x}px,${y}px) scale(${s})` }], ms, 'cubic-bezier(.65,0,.35,1)');
  }
  async camera(c) {
    if (c === 'reset' || c.reset) { this.camState = { x: 0, y: 0, s: 1 }; return this.applyCamera(c.ms ?? 700); }
    const s = c.scale || 1.6; let cx = W / 2, cy = H / 2;
    if (c.target) { const p = this.pointOf(c.target); cx = p.x; cy = p.y; }
    if (c.x != null) { cx = c.x; cy = c.y; }
    const x = Math.min(0, Math.max(W - W * s, W / 2 - cx * s)), y = Math.min(0, Math.max(H - H * s, H / 2 - cy * s));
    this.camState = { x, y, s }; return this.applyCamera(c.ms ?? 800);
  }
  async type(target, text, { cps = 18, clear = false, seed = 7 } = {}) {
    const el = this.find(target); const scope = target.split(':')[0]; const w = this.scene.windows.find((x) => x.id === scope);
    const root = el.closest('[data-sk-root]'); // nested app (e.g. web app inside Chrome) binds relative to its data
    const bind = el.dataset.skBind && (root ? `${root.dataset.skRoot}.${el.dataset.skBind}` : el.dataset.skBind);
    const base = clear ? '' : (bind && w ? getPath(w.data, bind) : el.textContent) || '';
    const r = rng(seed), run = this.run; el.classList.add('sk-typing');
    for (let i = 1; i <= text.length; i++) {
      if (run !== this.run) return;
      if (!this.instant) { el.textContent = base + text.slice(0, i); await this.sleep((1000 / cps) * (0.55 + r() * 0.9) * (text[i - 1] === ' ' ? 1.25 : 1)); }
    }
    el.textContent = base + text; el.classList.remove('sk-typing');
    if (bind && w) setPath(w.data, bind, base + text);
  }
  ctxFor(w) {
    const self = this;
    return { data: w.data, win: w, stage: this, get instant() { return self.instant; }, sleep: (ms) => this.sleep(ms), rerender: () => this.paintWin(w), find: (n) => this.find(`${w.id}:${n}`), type: (n, t, o) => this.type(`${w.id}:${n}`, t, o) };
  }
  async doAction(spec, args = {}) {
    // "win.action", or "win.page.action" to force the web app inside Chrome (e.g. "web.page.set")
    const parts = spec.split('.'); const id = parts[0], name = parts[parts.length - 1], forcePage = parts.length === 3 && parts[1] === 'page';
    const w = this.win(id); const app = APPS[w.app];
    let fn = forcePage ? null : app.actions?.[name], ctx = this.ctxFor(w);
    if (!fn && app.delegate) { // e.g. Chrome forwards to the web app shown in the active tab
      const sub = app.delegate(w.data); const subApp = sub && APPS[sub.app];
      fn = subApp?.actions?.[name];
      if (fn) ctx = { ...ctx, data: sub.data };
    }
    if (!fn) throw new Error(`App "${w.app}" has no action "${name}"`);
    await fn(ctx, args);
  }
  async open(spec, ms = 380) {
    const w = deep(spec); w.z = Math.max(0, ...this.scene.windows.map((x) => x.z)) + 1;
    this.scene.windows.push(w);
    const el = this.makeWin(w); this.host.querySelector('.sk-wins').appendChild(el); this.renderOS();
    await this.anim(el, [{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'scale(1)' }], ms, 'cubic-bezier(.2,.8,.2,1)');
  }
  async close(id, ms = 220) {
    const el = this.winEl(id); await this.anim(el, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.95)' }], ms);
    el.remove(); this.scene.windows = this.scene.windows.filter((w) => w.id !== id); this.renderOS();
  }
  focus(id) {
    const w = this.win(id); w.z = Math.max(...this.scene.windows.map((x) => x.z)) + 1; w.hidden = false;
    this.winEl(id).style.zIndex = w.z; this.winEl(id).style.display = ''; this.renderOS();
  }
  async moveWindow(id, to, ms = 600) {
    const w = this.win(id); const el = this.winEl(id); Object.assign(w, to);
    await this.anim(el, [{ left: el.style.left, top: el.style.top, width: el.style.width, height: el.style.height }, { left: w.x + 'px', top: w.y + 'px', width: w.w + 'px', height: w.h + 'px' }], ms, 'cubic-bezier(.3,.7,.2,1)');
  }
  async notify(n) {
    const over = this.ios ? this.host.querySelector('.sk-phone-os') : this.host.querySelector('.sk-over');
    const wrap = document.createElement('div'); wrap.innerHTML = this.ios ? ios.banner(n) : macos.notification(n); const el = wrap.firstElementChild;
    over.querySelectorAll('.mac-nt,.ios-nt').forEach((o) => o.remove());
    over.appendChild(el);
    const hidden = this.ios ? 'translateY(-130%)' : 'translateX(120%)', shown = this.ios ? 'translateY(0)' : 'translateX(0)';
    await this.anim(el, [{ transform: hidden, opacity: 0 }, { transform: shown, opacity: 1 }], 420, 'cubic-bezier(.2,.9,.25,1)');
    if (!n.stay) setTimeout(() => el.isConnected && this.anim(el, [{ opacity: 1 }, { opacity: 0 }], 300).then(() => el.remove()), (n.ms ?? 4000) / this.speed);
  }
  async scroll(target, by, ms = 700) {
    const el = this.find(target); const to = by === 'bottom' ? el.scrollHeight : by === 'top' ? 0 : el.scrollTop + by;
    if (this.instant || !ms) { el.scrollTop = to; return; }
    const from = el.scrollTop, t0 = performance.now(), dur = ms / this.speed;
    await new Promise((res) => { const tick = (t) => { const k = Math.min(1, (t - t0) / dur); el.scrollTop = from + (to - from) * (1 - Math.pow(1 - k, 3)); k < 1 ? requestAnimationFrame(tick) : res(); }; requestAnimationFrame(tick); });
  }

  // ---------- flow player ----------
  /** Run steps. `until`: run steps [0,until) instantly (fast-forward) then stop if `stopAt` reached. */
  async play(steps, { instantUntil = 0, stopAt = steps.length, onStep } = {}) {
    const run = this.run;
    for (let i = 0; i < Math.min(stopAt, steps.length); i++) {
      if (run !== this.run) return false;
      this.instant = i < instantUntil; onStep?.(i, steps[i]);
      try { await this.step(steps[i]); } catch (e) { this.instant = false; if (run !== this.run) return false; throw new Error(`Step ${i + 1} ${JSON.stringify(steps[i])}: ${e.message}`); }
    }
    this.instant = false; this.placeCursor(); return true;
  }
  async step(s) {
    if (typeof s === 'number') return this.sleep(s);
    if ('wait' in s) await this.sleep(s.wait);
    else if ('move' in s) await this.moveCursor(s.move, s.ms ?? 650, s.at);
    else if ('click' in s) { await this.moveCursor(s.click, s.ms ?? 650, s.at); await this.clickFx(); }
    else if ('type' in s) await this.type(s.type, s.text, s);
    else if ('press' in s) await this.sleep(s.ms ?? 180);
    else if ('scroll' in s) await this.scroll(s.scroll, s.by ?? 'bottom', s.ms);
    else if ('focus' in s) this.focus(s.focus);
    else if ('open' in s) await this.open(s.open, s.ms);
    else if ('close' in s) await this.close(s.close, s.ms);
    else if ('moveWindow' in s) await this.moveWindow(s.moveWindow, s.to, s.ms);
    else if ('notify' in s) await this.notify(s.notify);
    else if ('camera' in s) await this.camera(s.camera === 'reset' ? { reset: true, ms: s.ms } : { ...s.camera });
    else if ('cursor' in s) { this.cursor.style.display = s.cursor === 'hide' ? 'none' : ''; }
    else if ('background' in s) { this.scene.background = s.background; this.renderBg(); }
    // secondary effects, allowed on any step
    if (s.set) { for (const [id, data] of Object.entries(s.set)) { const w = this.win(id); merge(w.data, data); this.paintWin(w); } this.renderOS(); }
    if (s.do) await this.doAction(s.do, s.args || {});
    if (s.after) await this.sleep(s.after);
  }
}

// macOS-style arrow pointer (own drawing)
const CURSOR = `<i class="sk-touch"></i><svg width="30" height="36" viewBox="0 0 30 36"><path d="M3 2.5v26.2l6.6-6.3 4.3 10.1 4.4-1.9-4.2-9.9h9.2z" fill="#000" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>`;
