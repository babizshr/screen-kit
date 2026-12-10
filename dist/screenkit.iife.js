var ScreenKit = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target2, all) => {
    for (var name in all)
      __defProp(target2, name, { get: all[name], enumerable: !0 });
  }, __copyProps = (to, from, except, desc) => {
    if (from && typeof from == "object" || typeof from == "function")
      for (let key of __getOwnPropNames(from))
        !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: !0 }), mod);

  // src/bundle.js
  var bundle_exports = {};
  __export(bundle_exports, {
    BACKGROUNDS: () => BACKGROUNDS,
    DEFAULT_BG: () => DEFAULT_BG,
    Stage: () => Stage,
    apps: () => apps,
    ios: () => ios_exports,
    loadFlow: () => loadFlow,
    macos: () => macos_exports,
    rebase: () => rebase,
    registerApp: () => registerApp,
    screenkitTimeline: () => screenkitTimeline
  });

  // src/util.js
  var esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), rng = (seed) => {
    let a = seed >>> 0;
    return () => {
      a |= 0, a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      return t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  };
  function md(src) {
    let inline = (t) => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*]+)\*/g, "$1<i>$2</i>").replace(/\[([^\]]+)\]\(([^)]+)\)/g, "<a>$1</a>");
    return String(src ?? "").split(/\n{2,}/).map((b) => {
      let lines2 = b.split(`
`);
      return lines2.every((l) => /^\d+\.\s/.test(l)) ? `<ol>${lines2.map((l) => `<li>${inline(l.replace(/^\d+\.\s/, ""))}</li>`).join("")}</ol>` : lines2.every((l) => /^[-*]\s/.test(l)) ? `<ul>${lines2.map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>` : `<p>${lines2.map(inline).join("<br>")}</p>`;
    }).join("");
  }
  var P = {
    plus: '<path d="M8 3v10M3 8h10"/>',
    search: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/>',
    back: '<path d="M13 8H3M7 4L3 8l4 4"/>',
    fwd: '<path d="M3 8h10M9 4l4 4-4 4"/>',
    reload: '<path d="M13 8a5 5 0 1 1-1.5-3.6M13 3v3h-3"/>',
    side: '<rect x="2" y="3" width="12" height="10" rx="2"/><path d="M6 3v10"/>',
    menu: '<path d="M2 4h12M2 8h12M2 12h12"/>',
    chat: '<path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z"/>',
    code: '<path d="M5 4L1.5 8 5 12M11 4l3.5 4L11 12"/>',
    clock: '<circle cx="8" cy="8" r="6"/><path d="M8 4.5V8l2.5 1.5"/>',
    folder: '<path d="M2 4.5h4l1.5 1.5H14V13H2z"/>',
    box: '<path d="M2.5 5L8 2.5 13.5 5v6L8 13.5 2.5 11z"/><path d="M2.5 5L8 7.5 13.5 5M8 7.5v6"/>',
    sliders: '<path d="M3 5h6M12 5h1M3 11h1M7 11h6"/><circle cx="10.5" cy="5" r="1.5"/><circle cx="5.5" cy="11" r="1.5"/>',
    chevd: '<path d="M4 6l4 4 4-4"/>',
    chevr: '<path d="M6 4l4 4-4 4"/>',
    chevl: '<path d="M10 4L6 8l4 4"/>',
    mic: '<rect x="6" y="2" width="4" height="7" rx="2"/><path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2"/>',
    dots: '<circle cx="3.5" cy="8" r=".9"/><circle cx="8" cy="8" r=".9"/><circle cx="12.5" cy="8" r=".9"/>',
    vdots: '<circle cx="8" cy="3.5" r=".9"/><circle cx="8" cy="8" r=".9"/><circle cx="8" cy="12.5" r=".9"/>',
    gear: '<circle cx="8" cy="8" r="2.2"/><path d="M8 1.8v2M8 12.2v2M1.8 8h2M12.2 8h2M3.6 3.6L5 5M11 11l1.4 1.4M3.6 12.4L5 11M11 5l1.4-1.4"/>',
    lock: '<rect x="4" y="7" width="8" height="6.5" rx="1.5"/><path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7"/>',
    star: '<path d="M8 2.5l1.7 3.5 3.8.5-2.8 2.6.7 3.8L8 11.1l-3.4 1.8.7-3.8L2.5 6.5l3.8-.5z"/>',
    x: '<path d="M4 4l8 8M12 4l-8 8"/>',
    check: '<path d="M3 8.5l3 3 7-7"/>',
    send: '<path d="M2.5 8L13.5 3l-3 10-2.5-4z"/>',
    stop: '<rect x="4.5" y="4.5" width="7" height="7" rx="1.2"/>',
    phone: '<path d="M4 2.5h2.2l1 3-1.5 1a7 7 0 0 0 3.8 3.8l1-1.5 3 1V12a1.5 1.5 0 0 1-1.5 1.5A10.5 10.5 0 0 1 2.5 4 1.5 1.5 0 0 1 4 2.5z"/>',
    video: '<rect x="1.8" y="4.2" width="9" height="7.6" rx="1.6"/><path d="M10.8 7l3.4-2v6l-3.4-2"/>',
    smile: '<circle cx="8" cy="8" r="6"/><path d="M5.5 9.5a3 3 0 0 0 5 0"/><circle cx="6" cy="6.5" r=".5"/><circle cx="10" cy="6.5" r=".5"/>',
    clip: '<path d="M10.5 5L6 9.5a1.4 1.4 0 0 0 2 2L13 6.5a2.8 2.8 0 0 0-4-4L4 7.5a4.2 4.2 0 0 0 6 6l3-3"/>',
    edit: '<path d="M3 13h3L13 6l-3-3-7 7z"/>',
    filter: '<path d="M2.5 3.5h11l-4.2 5v4l-2.6 1.2V8.5z"/>',
    terminal: '<rect x="2" y="3" width="12" height="10" rx="1.5"/><path d="M5 7l2 1.5L5 10M8.5 10.5h2.5"/>',
    globe: '<circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12"/>',
    ext: '<path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9"/>'
  };
  function ic(name, { s = 16, w = 1.5, cls = "" } = {}) {
    return `<svg class="ic ${cls}" width="${s}" height="${s}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${P[name] || ""}</svg>`;
  }
  var lights = (cls = "") => `<div class="sk-lights ${cls}"><i></i><i></i><i></i></div>`, initials = (n) => String(n || "?").trim().split(/\s+/).map((x) => x[0]).slice(0, 2).join("").toUpperCase();

  // src/platforms/macos.js
  var macos_exports = {};
  __export(macos_exports, {
    DOCK: () => DOCK,
    appIcon: () => appIcon,
    dock: () => dock,
    menubar: () => menubar,
    meta: () => meta,
    notification: () => notification
  });
  var meta = { platform: "macos", status: "inferred", note: "Sonoma-style menu bar, Dock and banner. No reference screenshot yet." }, apple = '<svg width="15" height="18" viewBox="0 0 22 26"><path d="M11 7c1.6-2 4-2.2 4-2.2S15 7 12.5 8c3 0 6.5 2.5 6.5 7 0 4.5-3 8-5.5 8-1.3 0-1.8-.8-3-.8s-1.7.8-3 .8C5 23 2 19 2 14.5S5 8 8.5 8C9.8 8 10.3 9 11 7z" fill="currentColor"/></svg>';
  function menubar({ app = "Finder", menus, time = "Tue 2 Dec  9:41", theme = "dark" } = {}) {
    let m = menus || ["File", "Edit", "View", "Window", "Help"];
    return `<div class="mac-mb ${theme === "light" ? "light" : ""}" data-sk="menubar"><span class="ap">${apple}</span><b data-sk="menubar.app">${esc(app)}</b>${m.map((x) => `<span data-sk="menu.${esc(x.toLowerCase())}">${esc(x)}</span>`).join("")}<span class="sp"></span>
  <span class="st">${ic("search", { s: 15, w: 1.8 })}<svg width="26" height="13" viewBox="0 0 26 13"><rect x=".8" y=".8" width="21" height="11.4" rx="3.4" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".55"/><rect x="2.6" y="2.6" width="15" height="7.8" rx="1.8" fill="currentColor"/><rect x="23" y="4.3" width="2" height="4.4" rx="1" fill="currentColor" opacity=".55"/></svg><svg width="17" height="13" viewBox="0 0 17 13"><path d="M8.5 12.2l2.2-2.7a3.4 3.4 0 0 0-4.4 0zM3.7 6.8l1.5 1.8a5.2 5.2 0 0 1 6.6 0l1.5-1.8a7.6 7.6 0 0 0-9.6 0zM.9 3.4l1.5 1.8a9.7 9.7 0 0 1 12.2 0l1.5-1.8A12 12 0 0 0 .9 3.4z" fill="currentColor"/></svg><span data-sk="clock">${esc(time)}</span></span></div>`;
  }
  function appIcon(kind, s = 64, custom) {
    if (custom && custom[kind]) return `<img class="mac-aic" src="${esc(custom[kind])}" width="${s}" height="${s}" alt="">`;
    let r = s * 0.225, c = s / 2, bg = (a, b) => `<defs><linearGradient id="g${kind}${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${s}" height="${s}" rx="${r}" fill="url(#g${kind}${s})"/>`, G2 = {
      finder: bg("#6ec6ff", "#1f7be0") + `<path d="M${c} 0v${s}" stroke="#0f4fa8" stroke-width="${s * 0.02}"/><rect x="${c}" width="${c}" height="${s}" rx="0" fill="#e9f3ff" opacity=".9" clip-path="inset(0 round ${r}px)"/><path d="M${s * 0.3} ${s * 0.36}v${s * 0.1}M${s * 0.66} ${s * 0.36}v${s * 0.1}" stroke="#0b2a55" stroke-width="${s * 0.05}" stroke-linecap="round"/><path d="M${s * 0.28} ${s * 0.66}q${s * 0.22} ${s * 0.14} ${s * 0.44} 0" stroke="#0b2a55" stroke-width="${s * 0.04}" fill="none" stroke-linecap="round"/>`,
      chrome: bg("#ffffff", "#eceff3") + [[210, 330, "#db4437"], [330, 450, "#f4b400"], [90, 210, "#0f9d58"]].map(([a0, a1, col3]) => {
        let R = s * 0.34, p = (a) => `${c + R * Math.cos(a * Math.PI / 180)} ${c + R * Math.sin(a * Math.PI / 180)}`;
        return `<path d="M${c} ${c}L${p(a0)}A${R} ${R} 0 0 1 ${p(a1)}z" fill="${col3}"/>`;
      }).join("") + `<circle cx="${c}" cy="${c}" r="${s * 0.16}" fill="#fff"/><circle cx="${c}" cy="${c}" r="${s * 0.12}" fill="#4285f4"/>`,
      claude: bg("#d97757", "#c4603f") + `<g stroke="#fff" stroke-width="${s * 0.055}" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => {
        let a = i * Math.PI / 6, l = i % 2 ? 0.3 : 0.36;
        return `<path d="M${c + s * 0.07 * Math.cos(a)} ${c + s * 0.07 * Math.sin(a)}L${c + s * l * Math.cos(a)} ${c + s * l * Math.sin(a)}"/>`;
      }).join("")}</g>`,
      whatsapp: bg("#5ff27e", "#21b84a") + `<path d="M${c} ${s * 0.2}a${s * 0.3} ${s * 0.3} 0 0 0-${s * 0.26} ${s * 0.45}l-${s * 0.04} ${s * 0.15} ${s * 0.15}-${s * 0.04}A${s * 0.3} ${s * 0.3} 0 1 0 ${c} ${s * 0.2}z" fill="none" stroke="#fff" stroke-width="${s * 0.05}" stroke-linejoin="round"/><path d="M${s * 0.41} ${s * 0.38}c0 ${s * 0.12} ${s * 0.1} ${s * 0.22} ${s * 0.22} ${s * 0.22}" stroke="#fff" stroke-width="${s * 0.06}" stroke-linecap="round" fill="none"/>`,
      notes: bg("#fff8d6", "#fbe9a4") + `<rect width="${s}" height="${s * 0.22}" rx="${r}" fill="#f8c53a"/><g stroke="#c9b98a" stroke-width="${s * 0.02}">${[0.42, 0.56, 0.7, 0.84].map((y) => `<path d="M${s * 0.14} ${s * y}h${s * 0.72}"/>`).join("")}</g>`,
      mail: bg("#5fb4ff", "#1a73e8") + `<rect x="${s * 0.18}" y="${s * 0.3}" width="${s * 0.64}" height="${s * 0.42}" rx="${s * 0.05}" fill="#fff"/><path d="M${s * 0.2} ${s * 0.33}l${s * 0.3} ${s * 0.22} ${s * 0.3}-${s * 0.22}" stroke="#1a73e8" stroke-width="${s * 0.04}" fill="none"/>`,
      terminal: bg("#3b3b3f", "#1c1c1e") + `<path d="M${s * 0.24} ${s * 0.36}l${s * 0.14} ${s * 0.12}-${s * 0.14} ${s * 0.12}M${s * 0.44} ${s * 0.64}h${s * 0.2}" stroke="#e6e6e6" stroke-width="${s * 0.05}" stroke-linecap="round" fill="none"/>`,
      settings: bg("#b8bcc4", "#7c818b") + `<g transform="translate(${c} ${c})"><circle r="${s * 0.26}" fill="#5b6069"/><circle r="${s * 0.17}" fill="#c9ccd2"/><circle r="${s * 0.07}" fill="#5b6069"/></g>`,
      slack: bg("#ffffff", "#f2f2f2") + `<g stroke-width="${s * 0.1}" stroke-linecap="round"><path d="M${s * 0.38} ${s * 0.22}v${s * 0.2}" stroke="#36c5f0"/><path d="M${s * 0.78} ${s * 0.38}h-${s * 0.2}" stroke="#2eb67d"/><path d="M${s * 0.62} ${s * 0.78}v-${s * 0.2}" stroke="#ecb22e"/><path d="M${s * 0.22} ${s * 0.62}h${s * 0.2}" stroke="#e01e5a"/></g>`,
      trash: `<rect x="${s * 0.2}" y="${s * 0.14}" width="${s * 0.6}" height="${s * 0.76}" rx="${s * 0.08}" fill="rgba(255,255,255,.35)" stroke="rgba(255,255,255,.6)"/><g stroke="rgba(0,0,0,.25)" stroke-width="${s * 0.02}">${[0.34, 0.5, 0.66].map((x) => `<path d="M${s * x} ${s * 0.24}v${s * 0.58}"/>`).join("")}</g>`,
      signal: bg("#4a87f5", "#2c6bed") + `<circle cx="${c}" cy="${c}" r="${s * 0.27}" fill="none" stroke="#fff" stroke-width="${s * 0.045}" stroke-dasharray="${s * 0.09} ${s * 0.05}"/><path d="M${c} ${s * 0.32}a${s * 0.18} ${s * 0.18} 0 1 1-${s * 0.11} ${s * 0.33}l-${s * 0.07} ${s * 0.02} ${s * 0.02}-${s * 0.07}A${s * 0.18} ${s * 0.18} 0 0 1 ${c} ${s * 0.32}z" fill="#fff"/>`,
      iterm: bg("#2b2b2b", "#0e0e0e") + `<rect x="${s * 0.12}" y="${s * 0.16}" width="${s * 0.76}" height="${s * 0.62}" rx="${s * 0.06}" fill="#000" stroke="#4a4a4a" stroke-width="${s * 0.02}"/><text x="${s * 0.2}" y="${s * 0.44}" font-family="JetBrains Mono,monospace" font-size="${s * 0.2}" fill="#3be36b">$_</text>`,
      generic: bg("#9aa3b2", "#5e6676")
    };
    return `<svg class="mac-aic" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">${G2[kind] || G2.generic}</svg>`;
  }
  var DOCK = ["finder", "chrome", "claude", "whatsapp", "signal", "iterm", "notes", "mail", "settings"];
  function dock({ apps: apps2 = DOCK, running = [], size = 64, icons, trash = !0 } = {}) {
    let item = (k) => `<div class="mac-dk-i" data-sk="dock.${esc(k)}">${appIcon(k, size, icons)}${running.includes(k) ? "<i></i>" : ""}</div>`;
    return `<div class="mac-dk" data-sk="dock"><div class="mac-dk-in">${apps2.map(item).join("")}${trash ? `<span class="mac-dk-sep"></span>${item("trash")}` : ""}</div></div>`;
  }
  function notification({ app = "Messages", icon: icon2 = "generic", title = "", text = "", when = "now", icons } = {}) {
    return `<div class="mac-nt" data-sk="notification">${appIcon(icon2, 40, icons)}<div class="b"><div class="h"><b>${esc(title || app)}</b><small>${esc(when)}</small></div><div class="t">${esc(text)}</div></div></div>`;
  }

  // src/platforms/ios.js
  var ios_exports = {};
  __export(ios_exports, {
    APP_LABELS: () => APP_LABELS,
    SAFE: () => SAFE,
    SCREEN: () => SCREEN,
    appIcon: () => appIcon2,
    banner: () => banner,
    homeIndicator: () => homeIndicator,
    island: () => island,
    keyboard: () => keyboard,
    meta: () => meta2,
    sparkPaths: () => spark,
    statusBar: () => statusBar
  });
  var meta2 = { platform: "ios", status: "inferred", note: "iPhone 15/16 frame, status bar, banner, keyboard and app icons from memory (own drawings, not vendor artwork). Send screenshots to make them exact." }, SCREEN = { w: 393, h: 852 }, SAFE = { top: 59, bottom: 34 }, bars = '<svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>', wifi = '<svg width="17" height="12" viewBox="0 0 17 12"><path d="M8.5 11.6l2.3-2.8a3.6 3.6 0 0 0-4.6 0zM3.5 6l1.6 1.9a5.4 5.4 0 0 1 6.8 0L13.5 6a7.9 7.9 0 0 0-10 0zM.6 2.5l1.6 1.9a10 10 0 0 1 12.6 0l1.6-1.9a12.5 12.5 0 0 0-15.8 0z"/></svg>', batt = (p = 100) => `<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="${20 * p / 100}" height="9" rx="2.5"/><path d="M25 4.5v4a2 2 0 0 0 0-4z" opacity=".4"/></svg>`;
  function statusBar({ time = "9:41", tone = "dark", battery = 100 } = {}) {
    return `<div class="ios-sb ${tone}" data-sk="statusbar"><span class="t" data-sk="clock">${esc(time)}</span><span class="r">${bars}${wifi}${batt(battery)}</span></div>`;
  }
  var island = () => '<div class="ios-island"></div>', homeIndicator = (tone = "dark") => `<div class="ios-home ${tone}"></div>`;
  function banner({ app = "Messages", icon: icon2 = "", title = "", text = "", when = "now", color = "#34c759" } = {}) {
    let named = icon2 && ICONS[icon2];
    return `<div class="ios-nt" data-sk="notification"><span class="ic" style="background:${named ? "none" : esc(color)}">${named ? appIcon2(icon2, { size: 38 }) : icon2 || esc(app[0])}</span><div class="b"><div class="h"><b>${esc(title || app)}</b><small>${esc(when)}</small></div><div class="t">${esc(text)}</div></div></div>`;
  }
  function keyboard({ dark = !1, returnKey = "return" } = {}) {
    let row2 = (keys, cls = "") => `<div class="row ${cls}">${keys.map((k) => `<span data-sk="key.${esc(k)}">${esc(k)}</span>`).join("")}</div>`;
    return `<div class="ios-kb ${dark ? "dark" : ""}" data-sk="keyboard">${row2("qwertyuiop".split(""))}${row2("asdfghjkl".split(""), "r2")}
    <div class="row"><span class="fn">\u21E7</span>${"zxcvbnm".split("").map((k) => `<span data-sk="key.${k}">${k}</span>`).join("")}<span class="fn">\u232B</span></div>
    <div class="row r4"><span class="fn w">123</span><span class="sp" data-sk="key.space">space</span><span class="fn w ret" data-sk="key.return">${esc(returnKey)}</span></div><div class="kb-bot"><i class="kb-emo"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9.2"/><path d="M8 14.2a4.8 4.8 0 0 0 8 0"/><circle cx="9" cy="9.6" r=".9" fill="currentColor"/><circle cx="15" cy="9.6" r=".9" fill="currentColor"/></svg></i><i class="kb-mic"><svg width="24" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="8.6" y="2.5" width="6.8" height="12" rx="3.4"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5"/></svg></i></div></div>`;
  }
  var W = "#fff", spark = (c = W, r = 17, cx = 30, cy = 30, sw = 4.2) => {
    let L = [1, 0.78, 0.95, 0.7, 1, 0.82, 0.92, 0.74, 1, 0.8, 0.9, 0.72];
    return `<g stroke="${c}" stroke-width="${sw}" stroke-linecap="round">${L.map((l, i) => {
      let a = i / L.length * Math.PI * 2 + 0.2, x = (cx + Math.cos(a) * r * l).toFixed(1), y = (cy + Math.sin(a) * r * l).toFixed(1);
      return `<path d="M${cx} ${cy}L${x} ${y}"/>`;
    }).join("")}</g>`;
  };
  var ICONS = {
    whatsapp: { bg: "linear-gradient(180deg,#5cf37a,#21c15a)", svg: `<path d="M16.4 44.6l2.3-7.3A14.4 14.4 0 1 1 24 42.1z" fill="none" stroke="${W}" stroke-width="3.2" stroke-linejoin="round"/><path d="M24.2 22.3c.6-.6 1.6-.5 2 .2l1.5 2.6c.3.6.2 1.2-.3 1.7l-1 .9c.9 2 2.5 3.6 4.5 4.5l.9-1c.4-.5 1.1-.6 1.7-.3l2.6 1.5c.7.4.8 1.4.2 2l-1.2 1.2c-1 1-2.6 1.3-3.9.6-3.5-1.7-6.3-4.5-8-8-.7-1.3-.4-2.9.6-3.9z" fill="${W}"/>` },
    signal: { bg: "#3b76f0", svg: `<circle cx="30" cy="30" r="17" fill="none" stroke="${W}" stroke-width="2.6" stroke-dasharray="6.2 2.7"/><path d="M30 17.5a12.5 12.5 0 1 1-6.3 23.3l-6 1.6 1.6-5.8A12.5 12.5 0 0 1 30 17.5z" fill="${W}"/>` },
    claude: { bg: "#d97757", svg: spark(W, 18, 30, 30, 4.4) },
    messages: { bg: "linear-gradient(180deg,#6cf47f,#13c63c)", svg: `<path d="M30 13.5c-10.5 0-18.5 6.8-18.5 15.2 0 4.9 2.7 9.2 7 12-.4 2.4-1.7 4.6-3.6 6.1 3.8.1 7-1.2 9.1-3.3 1.9.5 3.9.7 6 .7 10.5 0 18.5-6.8 18.5-15.5S40.5 13.5 30 13.5z" fill="${W}"/>` },
    phone: { bg: "linear-gradient(180deg,#6cf47f,#13c63c)", svg: `<path d="M19.5 14.5c1-1 2.6-.9 3.4.3l3 4.6c.6.9.4 2.1-.4 2.8l-2 1.7c1.6 3.6 4.5 6.5 8.1 8.1l1.7-2c.7-.8 1.9-1 2.8-.4l4.6 3c1.2.8 1.3 2.4.3 3.4l-2.2 2.2c-1.8 1.8-4.5 2.3-6.8 1.2-6.3-3-11.3-8-14.3-14.3-1.1-2.3-.6-5 1.2-6.8z" fill="${W}"/>` },
    facetime: { bg: "linear-gradient(180deg,#6cf47f,#13c63c)", svg: `<rect x="12" y="20" width="24" height="20" rx="5" fill="${W}"/><path d="M38 27.5l9.5-6v17l-9.5-6z" fill="${W}"/>` },
    safari: { bg: "linear-gradient(180deg,#ffffff,#e9e9ee)", svg: `<circle cx="30" cy="30" r="22" fill="#1b8cf5"/><circle cx="30" cy="30" r="19" fill="none" stroke="${W}" stroke-width="1.2" stroke-dasharray="1 2.3" opacity=".8"/><path d="M41 19L32.4 32.4 19 41l8.6-13.4z" fill="${W}"/><path d="M41 19L32.4 32.4l-4.8-4.8z" fill="#ff3b30"/>` },
    music: { bg: "linear-gradient(180deg,#ff6b7d,#fa233b)", svg: `<path d="M25 40.5V20l16-3.5v20" fill="none" stroke="${W}" stroke-width="3.2" stroke-linejoin="round"/><ellipse cx="21" cy="40.5" rx="4.6" ry="3.8" fill="${W}"/><ellipse cx="37" cy="37" rx="4.6" ry="3.8" fill="${W}"/>` },
    mail: { bg: "linear-gradient(180deg,#22b9ff,#1a6fe6)", svg: `<rect x="11" y="17" width="38" height="26" rx="3.5" fill="${W}"/><path d="M12 18.5l18 14 18-14" fill="none" stroke="#1d86ee" stroke-width="2.2" stroke-linejoin="round"/>` },
    gmail: { bg: "#ffffff", svg: '<path d="M12 22v20h7V27z" fill="#4285f4"/><path d="M41 27v15h7V22z" fill="#34a853"/><path d="M12 22l18 13.5L48 22l-4-4.5-14 10.5-14-10.5z" fill="#ea4335"/><path d="M48 22l-7 5v-8.5c1.7-1.3 4.1-1 5.6.6z" fill="#fbbc04"/><path d="M12 22l7 5v-8.5c-1.7-1.3-4.1-1-5.6.6z" fill="#c5221f"/>' },
    calendar: { bg: "#ffffff", svg: "" },
    // drawn with text, see appIcon
    photos: { bg: "#ffffff", svg: ["#fdbb2f", "#f97e27", "#ee3d43", "#c33f9d", "#7a51c6", "#3a87f2", "#2fbfa0", "#7bcb3a"].map((c, i) => `<ellipse cx="30" cy="19.5" rx="5.6" ry="10" fill="${c}" opacity=".85" transform="rotate(${i * 45} 30 30)" style="mix-blend-mode:multiply"/>`).join("") },
    camera: { bg: "linear-gradient(180deg,#e9e9ec,#a9a9ae)", svg: '<path d="M13 23a3 3 0 0 1 3-3h5l2.6-3.5h12.8L39 20h5a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3z" fill="#2c2c2e"/><circle cx="30" cy="30" r="7.2" fill="#d8d8dc"/><circle cx="30" cy="30" r="4.4" fill="#2c2c2e"/>' },
    settings: { bg: "linear-gradient(180deg,#c9c9ce,#8e8e93)", svg: `<g fill="#3a3a3c">${Array.from({ length: 12 }, (_, i) => `<rect x="28" y="9" width="4" height="9" rx="1.5" transform="rotate(${i * 30} 30 30)"/>`).join("")}</g><circle cx="30" cy="30" r="15" fill="#3a3a3c"/><circle cx="30" cy="30" r="11" fill="#c2c2c7"/><circle cx="30" cy="30" r="4" fill="#3a3a3c"/>` },
    notes: { bg: "linear-gradient(180deg,#ffd84a 0,#ffcc1f 27%,#fbfbf8 27%)", svg: '<g stroke="#d6d6d6" stroke-width="1.2"><path d="M8 28h44M8 36h44M8 44h44M8 52h44"/></g><g fill="#e8b800" opacity=".55"><circle cx="12" cy="20" r="1"/><circle cx="16" cy="20" r="1"/><circle cx="20" cy="20" r="1"/></g>' },
    maps: { bg: "linear-gradient(135deg,#bfe6a5 0%,#f2eedd 55%,#d9ecc7 100%)", svg: '<path d="M0 44L60 18" stroke="#fff" stroke-width="7"/><path d="M0 44L60 18" stroke="#f5c04a" stroke-width="3"/><path d="M22 0v60" stroke="#fff" stroke-width="5"/><circle cx="38" cy="33" r="8" fill="#0a84ff" stroke="#fff" stroke-width="3"/><path d="M38 28.5l3.5 8-3.5-2-3.5 2z" fill="#fff"/>' },
    weather: { bg: "linear-gradient(180deg,#2a85ee,#76c3ff)", svg: '<circle cx="23" cy="24" r="9" fill="#ffd60a"/><path d="M19 46h21a8 8 0 0 0 0-16 11 11 0 0 0-21 3 6.6 6.6 0 0 0 0 13z" fill="#fff"/>' },
    clock: { bg: "#1c1c1e", svg: `<circle cx="30" cy="30" r="22" fill="#fff"/><g stroke="#1c1c1e" stroke-width="1.4">${Array.from({ length: 12 }, (_, i) => `<path d="M30 10.5v3" transform="rotate(${i * 30} 30 30)"/>`).join("")}</g><path d="M30 30V18M30 30l8.5 5" stroke="#1c1c1e" stroke-width="2.4" stroke-linecap="round"/><path d="M30 30L19 41" stroke="#ff9500" stroke-width="1.2"/><circle cx="30" cy="30" r="1.8" fill="#ff9500"/>` },
    appstore: { bg: "linear-gradient(180deg,#1ccaff,#1a6cff)", svg: '<g stroke="#fff" stroke-width="3.6" stroke-linecap="round"><path d="M33.5 14.5L21 36.5M26.5 14.5L39 36.5M15 36.5h30M18 42.5l-1.6 2.7M42 42.5l1.6 2.7"/></g>' },
    files: { bg: "#ffffff", svg: '<path d="M10 20a3 3 0 0 1 3-3h10l3 3h21a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#1a8cff"/><path d="M10 25h40v17a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#4fb2ff"/>' },
    reminders: { bg: "#ffffff", svg: ["#0a84ff", "#ff3b30", "#ff9500"].map((c, i) => `<circle cx="17" cy="${18 + i * 12}" r="4" fill="${c}"/><rect x="25" y="${16.8 + i * 12}" width="22" height="2.4" rx="1.2" fill="#d1d1d6"/>`).join("") },
    wallet: { bg: "#000000", svg: '<rect x="11" y="14" width="38" height="12" rx="3" fill="#2ea8f5"/><rect x="11" y="19" width="38" height="12" rx="3" fill="#f6b73c"/><rect x="11" y="24" width="38" height="12" rx="3" fill="#43c463"/><rect x="11" y="29" width="38" height="12" rx="3" fill="#f2574f"/><path d="M9 33h16a5 5 0 0 0 10 0h16v12a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#d7d7d7"/>' },
    slack: { bg: "#ffffff", svg: '<g stroke-linecap="round" stroke-width="6.5"><path d="M25 14v14" stroke="#36c5f0"/><path d="M46 25H32" stroke="#2eb67d"/><path d="M35 46V32" stroke="#ecb22e"/><path d="M14 35h14" stroke="#e01e5a"/></g>' }
  }, APP_LABELS = { whatsapp: "WhatsApp", signal: "Signal", claude: "Claude", messages: "Messages", phone: "Phone", facetime: "FaceTime", safari: "Safari", music: "Music", mail: "Mail", gmail: "Gmail", calendar: "Calendar", photos: "Photos", camera: "Camera", settings: "Settings", notes: "Notes", maps: "Maps", weather: "Weather", clock: "Clock", appstore: "App Store", files: "Files", reminders: "Reminders", wallet: "Wallet", slack: "Slack" };
  function appIcon2(name, { size = 62, weekday = "Tuesday", date = "1", image = "" } = {}) {
    let def = ICONS[name], r = Math.round(size * 0.225), box = `width:${size}px;height:${size}px;border-radius:${r}px;flex:none;position:relative;overflow:hidden;display:inline-block;vertical-align:top;box-shadow:inset 0 0 0 .5px rgba(0,0,0,.08)`;
    if (image) return `<span class="ios-icon" style="${box};background:#fff url('${esc(image)}') center/cover"></span>`;
    if (!def) return `<span class="ios-icon" style="${box};background:linear-gradient(180deg,#8e8e93,#636366);color:#fff;font:600 ${Math.round(size * 0.45)}px/${size}px Inter,sans-serif;text-align:center">${esc(String(name || "?")[0].toUpperCase())}</span>`;
    let svg = def.svg;
    return name === "calendar" && (svg = `<text x="30" y="17" text-anchor="middle" font-family="Inter,sans-serif" font-size="8.6" font-weight="600" fill="#ff3b30">${esc(weekday)}</text><text x="30" y="47" text-anchor="middle" font-family="Inter,sans-serif" font-size="30" font-weight="400" fill="#1c1c1e" letter-spacing="-1">${esc(date)}</text>`), `<span class="ios-icon" style="${box};background:${def.bg}"><svg width="${size}" height="${size}" viewBox="0 0 60 60" style="display:block">${svg}</svg></span>`;
  }

  // src/core.js
  var APPS = {};
  function registerApp(name, def) {
    APPS[name] = { name, ...def };
  }
  function apps() {
    return APPS;
  }
  var W2 = 1920, H = 1080, INIT = /* @__PURE__ */ new WeakSet(), HALT = Object.freeze({ halt: !0 }), isHalt = (e) => e === HALT, EASE = { outCubic: (k) => 1 - Math.pow(1 - k, 3), linear: (k) => k }, realtime = {
    wait: () => Promise.reject(new Error("ScreenKit: real-time playback is not in this build (seek mode only)")),
    loop: () => Promise.reject(new Error("ScreenKit: real-time playback is not in this build (seek mode only)"))
  }, deep = (o) => JSON.parse(JSON.stringify(o)), getPath = (o, p) => p.split(".").reduce((a, k) => a == null ? a : a[k], o), setPath = (o, p, v) => {
    let ks = p.split("."), last = ks.pop(), t = ks.reduce((a, k) => a[k] ??= {}, o);
    t[last] = v;
  };
  function merge(a, b) {
    for (let [k, v] of Object.entries(b || {}))
      v && typeof v == "object" && !Array.isArray(v) && a[k] && typeof a[k] == "object" && !Array.isArray(a[k]) ? merge(a[k], v) : a[k] = deep(v);
    return a;
  }
  var DEFAULT_BG = { image: "assets/wallpapers/vernazza.jpg" }, BACKGROUNDS = {
    sonoma: "radial-gradient(120% 90% at 20% 10%,#f6b38a 0%,transparent 55%),radial-gradient(110% 90% at 85% 30%,#8a6dd8 0%,transparent 55%),radial-gradient(120% 120% at 50% 100%,#1d3f8f 0%,#0e1a3a 70%)",
    graphite: "radial-gradient(100% 100% at 50% 0%,#3a3d44 0%,#16171a 70%)",
    dawn: "linear-gradient(160deg,#ffd8b5 0%,#f19a8e 40%,#6c5b9e 100%)",
    studio: "linear-gradient(180deg,#f3f1ec 0%,#e7e4dc 100%)"
  }, Stage = class {
    constructor(host, { interactive = !1 } = {}) {
      this.host = host, this.speed = 1, this.instant = !1, this.interactive = interactive, host.classList.add("sk-viewport"), host.innerHTML = `<div class="sk-stage"><div class="sk-camera"><div class="sk-bg"></div><div class="sk-desk"></div><div class="sk-wins"></div><div class="sk-os"></div><div class="sk-over"></div><div class="sk-cursor">${CURSOR}</div></div></div>`, this.stage = host.querySelector(".sk-stage"), this.cam = host.querySelector(".sk-camera"), this.cursor = host.querySelector(".sk-cursor"), this.cur = { x: W2 * 0.62, y: H * 0.7 }, this.camState = { x: 0, y: 0, s: 1 }, this.fit(), new ResizeObserver(() => this.fit()).observe(host);
    }
    fit() {
      let r = this.host.getBoundingClientRect();
      r.width && (this.scale = Math.min(r.width / W2, r.height / H), this.stage.style.transform = `translate(${(r.width - W2 * this.scale) / 2}px,${(r.height - H * this.scale) / 2}px) scale(${this.scale})`);
    }
    // ---------- scene ----------
    load(scene) {
      this.run = (this.run || 0) + 1, this.scene = merge({ os: { type: "macos", menubar: {}, dock: {} }, windows: [], cursor: {} }, deep(scene)), this.scene.windows.forEach((w, i) => {
        w.z ??= i + 1;
      }), this.camState = { x: 0, y: 0, s: 1 }, this.applyCamera(0), this.scene.cursor.x != null && (this.cur = { x: this.scene.cursor.x, y: this.scene.cursor.y }), this.cursor.style.display = this.scene.cursor.hidden ? "none" : "", this.host.querySelector(".sk-over").innerHTML = "", this.fit(), this.setupDevice(), this.renderAll(), this.placeCursor();
    }
    /** os.type "ios": an iPhone in the middle of the canvas; windows become full-screen app screens inside it. */
    setupDevice() {
      let os = this.scene.os, desk = this.host.querySelector(".sk-desk"), wins = this.host.querySelector(".sk-wins");
      if (this.ios = os.type === "ios", this.cursor.classList.toggle("touch", (this.scene.cursor.style || (this.ios ? "touch" : "arrow")) === "touch"), !this.ios) {
        desk.innerHTML = "", wins.parentElement !== this.cam && this.cam.insertBefore(wins, this.host.querySelector(".sk-os"));
        return;
      }
      let s = os.scale ?? 1.1, B = 13, ow = (SCREEN.w + 2 * B) * s, oh = (SCREEN.h + 2 * B) * s, x = os.x ?? (os.align === "left" ? 260 : os.align === "right" ? W2 - 260 - ow : (W2 - ow) / 2), y = os.y ?? (H - oh) / 2;
      desk.innerHTML = `<div class="sk-phone" style="left:${x}px;top:${y}px;transform:scale(${s})"><div class="sk-phone-screen"><div class="sk-phone-os"></div></div></div>`;
      let screen = desk.querySelector(".sk-phone-screen");
      screen.insertBefore(wins, screen.firstChild);
    }
    renderAll() {
      this.renderBg();
      let wins = this.host.querySelector(".sk-wins");
      wins.innerHTML = "";
      for (let w of this.scene.windows) wins.appendChild(this.makeWin(w));
      this.renderOS();
    }
    renderBg() {
      let b = this.scene.background || DEFAULT_BG, el = this.host.querySelector(".sk-bg");
      el.style.background = b.image ? `#000 url("${b.image}") center/cover no-repeat` : b.color || BACKGROUNDS[b.preset] || BACKGROUNDS.sonoma;
    }
    renderOS() {
      let os = this.scene.os || {}, el = this.host.querySelector(".sk-os"), top2 = this.topWindow(), app = top2 && APPS[top2.app];
      if (this.ios) {
        el.innerHTML = "";
        let tone = os.statusBar || top2 && app?.statusBar?.(top2.data || {}) || "dark";
        this.host.querySelector(".sk-phone-os").innerHTML = statusBar({ time: os.time || "9:41", tone }) + island() + homeIndicator(tone);
        return;
      }
      if (os.type === "none") {
        el.innerHTML = "";
        return;
      }
      let appName = os.menubar.app || top2 && (top2.title || app?.title?.(top2.data || {}) || app?.label) || "Finder";
      el.innerHTML = (os.menubar === !1 ? "" : menubar({ ...os.menubar, app: appName, menus: os.menubar.menus || app?.menus })) + (os.dock === !1 ? "" : dock({ ...os.dock, running: os.dock.running || this.scene.windows.map((w) => APPS[w.app]?.dockIcon).filter(Boolean) }));
    }
    topWindow() {
      return [...this.scene.windows].sort((a, b) => b.z - a.z)[0];
    }
    win(id) {
      let w = this.scene.windows.find((x) => x.id === id);
      if (!w) throw new Error(`No window "${id}"`);
      return w;
    }
    makeWin(w) {
      let el = document.createElement("div");
      return el.className = "sk-win", el.dataset.id = w.id, this.paintWin(w, el), el;
    }
    paintWin(w, el = this.winEl(w.id)) {
      let app = APPS[w.app];
      if (this.ios && (w.x ??= 0, w.y ??= 0, w.w ??= SCREEN.w, w.h ??= SCREEN.h, w.flat ??= !0), !app) {
        el.innerHTML = `<div class="sk-missing">Unknown app "${esc(w.app)}"</div>`;
        return;
      }
      INIT.has(w) || (w.data = merge(deep(app.defaults || {}), w.data || {}), INIT.add(w));
      let d = w.data;
      Object.assign(el.style, { left: w.x + "px", top: w.y + "px", width: w.w + "px", height: w.h + "px", zIndex: w.z, display: w.hidden ? "none" : "" }), el.classList.toggle("sk-flat", !!w.flat || !!app.flat);
      let keep = {};
      el.querySelectorAll("[data-sk]").forEach((s) => {
        s.scrollTop && (keep[s.dataset.sk] = s.scrollTop);
      }), el.innerHTML = app.render(d, { id: w.id, w: w.w, h: w.h, apps: APPS, ios: this.ios });
      for (let [k, v] of Object.entries(keep)) {
        let s = el.querySelector('[data-sk="' + CSS.escape(k) + '"]');
        s && (s.scrollTop = v);
      }
      app.mounted?.(el, d), el.querySelectorAll('[data-sk-scroll="bottom"]').forEach((s) => {
        s.scrollTop = s.scrollHeight;
      }), this.ios && el.isConnected && this.renderOS();
    }
    winEl(id) {
      return this.host.querySelector('.sk-win[data-id="' + CSS.escape(id) + '"]');
    }
    /** Find an element: "win:name" (data-sk="name" inside window), "os:dock.chrome", "#css" or {x,y}. */
    find(target2) {
      if (typeof target2 != "string") return null;
      if (target2.startsWith("#") || target2.startsWith(".")) return this.host.querySelector(target2);
      let i = target2.indexOf(":"), scope = target2.slice(0, i), name = target2.slice(i + 1), root = scope === "os" ? this.host.querySelector(this.ios ? ".sk-phone-os" : ".sk-os") : scope === "over" ? this.host.querySelector(".sk-over") : this.winEl(scope);
      if (!root) throw new Error(`No window "${scope}" for target "${target2}"`);
      if (!name) return root;
      let el = root.querySelector('[data-sk="' + CSS.escape(name) + '"]');
      if (!el) throw new Error(`Target "${target2}" not found. Available: ${[...root.querySelectorAll("[data-sk]")].map((e) => e.dataset.sk).join(", ")}`);
      return el;
    }
    /** Element rect in stage coordinates (independent of camera and viewport scale). */
    rectOf(el) {
      let r = el.getBoundingClientRect(), c = this.cam.getBoundingClientRect(), k = this.scale * this.camState.s;
      return { x: (r.left - c.left) / k, y: (r.top - c.top) / k, w: r.width / k, h: r.height / k };
    }
    pointOf(target2, at = [0.5, 0.5]) {
      if (target2 && typeof target2 == "object" && "x" in target2) return target2;
      let r = this.rectOf(this.find(target2));
      return { x: r.x + r.w * at[0], y: r.y + r.h * at[1] };
    }
    // ---------- primitives ----------
    // Timing goes through these four primitives only. Real clock: timers + Web Animations.
    // Virtual clock (seek mode, this.vc set): no timers; time jumps, and the step in progress at the deadline is drawn part-way, then HALT.
    sleep(ms) {
      return this.instant || !ms || this.seekMode && !this.vc ? Promise.resolve() : this.vc ? (this.advance(ms / this.speed), Promise.resolve()) : realtime.wait(ms / this.speed);
    }
    /** Virtual clock: move time forward by d ms, or stop at the deadline (throws HALT). */
    advance(d) {
      let vc = this.vc;
      if (vc.now + d > vc.deadline)
        throw vc.now = vc.deadline, HALT;
      vc.now += d;
    }
    anim(el, frames, ms, easing = "cubic-bezier(.25,.1,.25,1)") {
      let last = frames[frames.length - 1];
      if (this.instant || !ms || this.seekMode && !this.vc)
        return Object.assign(el.style, last), Promise.resolve();
      let dur = ms / this.speed;
      if (this.vc) {
        let vc = this.vc;
        if (vc.now + dur <= vc.deadline)
          return Object.assign(el.style, last), vc.now += dur, Promise.resolve();
        throw this.frameAt(el, frames, dur, easing, vc.deadline - vc.now), vc.now = vc.deadline, HALT;
      }
      let a = el.animate(frames, { duration: dur, easing, fill: "forwards" });
      return a.finished.then(() => {
        Object.assign(el.style, last), a.cancel();
      });
    }
    /** Draw `frames` as they look `at` ms into a `dur` ms animation (browser does the interpolation), as inline styles. */
    frameAt(el, frames, dur, easing, at) {
      let a = el.animate(frames, { duration: dur, easing, fill: "both" });
      a.pause(), a.currentTime = Math.max(0, Math.min(dur, at));
      let cs = getComputedStyle(el), props = [...new Set(frames.flatMap((f) => Object.keys(f)))], vals = Object.fromEntries(props.map((p) => [p, cs[p]]));
      a.cancel(), Object.assign(el.style, vals);
    }
    /** Numeric tween in JS (used for scrollTop). fn(k) gets eased progress 0..1. */
    tween(ms, fn, ease = EASE.outCubic) {
      if (this.instant || !ms || this.seekMode && !this.vc)
        return fn(1), Promise.resolve();
      let dur = ms / this.speed;
      if (this.vc) {
        let vc = this.vc;
        if (vc.now + dur <= vc.deadline)
          return fn(1), vc.now += dur, Promise.resolve();
        throw fn(ease((vc.deadline - vc.now) / dur)), vc.now = vc.deadline, HALT;
      }
      return realtime.loop(dur, (k) => fn(ease(k)));
    }
    /** Fire-and-forget animation that may outlive its step (ripple fade, notification auto-hide). Optional delay; onEnd runs when done. */
    background(el, frames, ms, { delay = 0, easing = "linear", onEnd } = {}) {
      let dur = ms / this.speed, wait = delay / this.speed;
      if (this.instant || this.seekMode && !this.vc) {
        Object.assign(el.style, frames[frames.length - 1]), onEnd?.();
        return;
      }
      if (this.vc) {
        this.vc.bg.push({ el, frames, dur, easing, start: this.vc.now + wait, onEnd });
        return;
      }
      let go = () => {
        if (!el.isConnected) return;
        let a = el.animate(frames, { duration: dur, easing, fill: "forwards" });
        a.finished.then(() => {
          a.cancel(), Object.assign(el.style, frames[frames.length - 1]), onEnd?.();
        });
      };
      wait ? realtime.wait(wait).then(go) : go();
    }
    /** Virtual clock: draw background animations at the current time. */
    syncBackground() {
      let now2 = this.vc.now;
      for (let b of this.vc.bg)
        !b.el.isConnected || now2 < b.start || (now2 >= b.start + b.dur ? (Object.assign(b.el.style, b.frames[b.frames.length - 1]), b.onEnd?.()) : this.frameAt(b.el, b.frames, b.dur, b.easing, now2 - b.start));
    }
    placeCursor() {
      this.cursor.style.transform = `translate(${this.cur.x}px,${this.cur.y}px)`;
    }
    async moveCursor(target2, ms = 650, at) {
      let p = this.pointOf(target2, at), from = `translate(${this.cur.x}px,${this.cur.y}px)`;
      this.cur = { x: p.x, y: p.y }, await this.anim(this.cursor, [{ transform: from }, { transform: `translate(${p.x}px,${p.y}px)` }], ms, "cubic-bezier(.45,.05,.25,1)");
    }
    async clickFx() {
      let r = document.createElement("div");
      r.className = "sk-ripple", r.style.left = this.cur.x + "px", r.style.top = this.cur.y + "px", this.host.querySelector(".sk-over").appendChild(r);
      for (let c of this.cursor.children) this.background(c, [{ transform: "scale(1)" }, { transform: "scale(.82)" }, { transform: "scale(1)" }], 220);
      this.background(r, [{ transform: "scale(.3)", opacity: 1 }, { transform: "scale(1.4)", opacity: 0 }], 550, { easing: "ease-out", onEnd: () => r.remove() }), await this.sleep(160);
    }
    applyCamera(ms) {
      let { x, y, s } = this.camState;
      return this.anim(this.cam, [{ transform: getComputedStyle(this.cam).transform === "none" ? "none" : getComputedStyle(this.cam).transform }, { transform: `translate(${x}px,${y}px) scale(${s})` }], ms, "cubic-bezier(.65,0,.35,1)");
    }
    async camera(c) {
      if (c === "reset" || c.reset)
        return this.camState = { x: 0, y: 0, s: 1 }, this.applyCamera(c.ms ?? 700);
      let s = c.scale || 1.6, cx = W2 / 2, cy = H / 2;
      if (c.target) {
        let p = this.pointOf(c.target);
        cx = p.x, cy = p.y;
      }
      c.x != null && (cx = c.x, cy = c.y);
      let x = Math.min(0, Math.max(W2 - W2 * s, W2 / 2 - cx * s)), y = Math.min(0, Math.max(H - H * s, H / 2 - cy * s));
      return this.camState = { x, y, s }, this.applyCamera(c.ms ?? 800);
    }
    async type(target2, text, { cps = 18, clear = !1, seed = 7 } = {}) {
      let el = this.find(target2), scope = target2.split(":")[0], w = this.scene.windows.find((x) => x.id === scope), root = el.closest("[data-sk-root]"), bind = el.dataset.skBind && (root ? `${root.dataset.skRoot}.${el.dataset.skBind}` : el.dataset.skBind), base = clear ? "" : (bind && w ? getPath(w.data, bind) : el.textContent) || "", r = rng(seed), run = this.run;
      el.classList.add("sk-typing");
      for (let i = 1; i <= text.length; i++) {
        if (run !== this.run) return;
        this.instant || (el.textContent = base + text.slice(0, i), await this.sleep(1e3 / cps * (0.55 + r() * 0.9) * (text[i - 1] === " " ? 1.25 : 1)));
      }
      el.textContent = base + text, el.classList.remove("sk-typing"), bind && w && setPath(w.data, bind, base + text);
    }
    ctxFor(w) {
      let self = this;
      return { data: w.data, win: w, stage: this, get instant() {
        return self.instant;
      }, sleep: (ms) => this.sleep(ms), rerender: () => this.paintWin(w), find: (n) => this.find(`${w.id}:${n}`), type: (n, t, o) => this.type(`${w.id}:${n}`, t, o) };
    }
    async doAction(spec, args = {}) {
      let parts = spec.split("."), id = parts[0], name = parts[parts.length - 1], forcePage = parts.length === 3 && parts[1] === "page", w = this.win(id), app = APPS[w.app], fn = forcePage ? null : app.actions?.[name], ctx = this.ctxFor(w);
      if (!fn && app.delegate) {
        let sub = app.delegate(w.data);
        fn = (sub && APPS[sub.app])?.actions?.[name], fn && (ctx = { ...ctx, data: sub.data });
      }
      if (!fn) throw new Error(`App "${w.app}" has no action "${name}"`);
      await fn(ctx, args);
    }
    async open(spec, ms = 380) {
      let w = deep(spec);
      w.z = Math.max(0, ...this.scene.windows.map((x) => x.z)) + 1, this.scene.windows.push(w);
      let el = this.makeWin(w);
      this.host.querySelector(".sk-wins").appendChild(el), this.renderOS(), await this.anim(el, [{ opacity: 0, transform: "scale(.92)" }, { opacity: 1, transform: "scale(1)" }], ms, "cubic-bezier(.2,.8,.2,1)");
    }
    async close(id, ms = 220) {
      let el = this.winEl(id);
      await this.anim(el, [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.95)" }], ms), el.remove(), this.scene.windows = this.scene.windows.filter((w) => w.id !== id), this.renderOS();
    }
    focus(id) {
      let w = this.win(id);
      w.z = Math.max(...this.scene.windows.map((x) => x.z)) + 1, w.hidden = !1, this.winEl(id).style.zIndex = w.z, this.winEl(id).style.display = "", this.renderOS();
    }
    async moveWindow(id, to, ms = 600) {
      let w = this.win(id), el = this.winEl(id);
      Object.assign(w, to), await this.anim(el, [{ left: el.style.left, top: el.style.top, width: el.style.width, height: el.style.height }, { left: w.x + "px", top: w.y + "px", width: w.w + "px", height: w.h + "px" }], ms, "cubic-bezier(.3,.7,.2,1)");
    }
    async notify(n) {
      let over = this.ios ? this.host.querySelector(".sk-phone-os") : this.host.querySelector(".sk-over"), wrap = document.createElement("div");
      wrap.innerHTML = this.ios ? banner(n) : notification(n);
      let el = wrap.firstElementChild;
      over.querySelectorAll(".mac-nt,.ios-nt").forEach((o) => o.remove()), over.appendChild(el);
      let hidden = this.ios ? "translateY(-130%)" : "translateX(120%)", shown = this.ios ? "translateY(0)" : "translateX(0)";
      await this.anim(el, [{ transform: hidden, opacity: 0 }, { transform: shown, opacity: 1 }], 420, "cubic-bezier(.2,.9,.25,1)"), n.stay || this.background(el, [{ opacity: 1 }, { opacity: 0 }], 300, { delay: n.ms ?? 4e3, onEnd: () => el.remove() });
    }
    async scroll(target2, by, ms = 700) {
      let el = this.find(target2), to = by === "bottom" ? el.scrollHeight : by === "top" ? 0 : el.scrollTop + by, from = el.scrollTop;
      await this.tween(ms, (k) => {
        el.scrollTop = from + (to - from) * k;
      });
    }
    // ---------- seek mode ----------
    /** Use a flow for seeking: seek(t) and timing() replay it on a virtual clock. */
    setFlow(flow) {
      return this.flow = flow, this._timing = null, this._timingP = null, this._done = void 0, this.seekMode = !0, this;
    }
    /** Run the whole flow on the virtual clock. Returns {duration (s), steps:[{i, start, end}] (s)}. Cached. */
    timing() {
      return this._timingP ??= this.locked(async () => {
        let steps = this.flow.flow || [], marks2 = [];
        return await this.virtual(1 / 0, (i) => {
          marks2.length && (marks2[marks2.length - 1].end = this.vc.now / 1e3), marks2.push({ i, start: this.vc.now / 1e3 });
        }), this._done = void 0, this.timingResult(steps, marks2);
      });
    }
    /** Run fn after every earlier timing/seek job (one virtual clock at a time). */
    locked(fn) {
      let p = (this._lock || Promise.resolve()).then(fn, fn);
      return this._lock = p.catch(() => {
      }), p;
    }
    timingResult(steps, marks2) {
      let duration = this.lastVirtualNow / 1e3;
      return marks2.length && (marks2[marks2.length - 1].end = duration), this._timing = { duration, steps: marks2.map((m) => ({ ...m, step: steps[m.i] })) };
    }
    /** Draw the exact frame at t seconds. Calls made while a seek runs are coalesced (the last t wins). */
    seek(t) {
      return this._want = t, this._seeking || (this._seeking = this.locked(async () => {
        try {
          for (; this._done !== this._want; ) {
            let want = this._want;
            await this.virtual(want * 1e3), this._done = want;
          }
        } finally {
          this._seeking = null;
        }
      })), this._seeking;
    }
    async virtual(deadline, onStep) {
      let speed = this.speed;
      this.speed = 1, this.stage.classList.add("sk-seek"), this.load(this.flow);
      let vc = this.vc = { now: 0, deadline, bg: [] };
      try {
        await this.play(this.flow.flow || [], { onStep });
      } catch (e) {
        if (!isHalt(e))
          throw this.vc = null, this.speed = speed, e;
      }
      if (this.vc !== vc) return;
      this.syncBackground();
      let t = vc.now;
      this.lastVirtualNow = t, this.vc = null, this.speed = speed;
      for (let a of this.host.getAnimations({ subtree: !0 }))
        a.pause(), a.currentTime = t;
      Number.isFinite(deadline) && (window.__skSeeked = deadline / 1e3, this.host.dispatchEvent(new CustomEvent("sk-seeked", { detail: { time: deadline / 1e3 } })));
    }
    // ---------- flow player ----------
    /** Run steps. `until`: run steps [0,until) instantly (fast-forward) then stop if `stopAt` reached. */
    async play(steps, { instantUntil = 0, stopAt = steps.length, onStep } = {}) {
      this.vc || this.stage.classList.remove("sk-seek");
      let run = this.run;
      for (let i = 0; i < Math.min(stopAt, steps.length); i++) {
        if (run !== this.run) return !1;
        this.instant = i < instantUntil, onStep?.(i, steps[i]);
        try {
          await this.step(steps[i]);
        } catch (e) {
          if (isHalt(e)) throw e;
          if (this.instant = !1, run !== this.run) return !1;
          throw new Error(`Step ${i + 1} ${JSON.stringify(steps[i])}: ${e.message}`);
        }
      }
      return this.instant = !1, this.placeCursor(), !0;
    }
    async step(s) {
      if (typeof s == "number") return this.sleep(s);
      if ("wait" in s ? await this.sleep(s.wait) : "move" in s ? await this.moveCursor(s.move, s.ms ?? 650, s.at) : "click" in s ? (await this.moveCursor(s.click, s.ms ?? 650, s.at), await this.clickFx()) : "type" in s ? await this.type(s.type, s.text, s) : "press" in s ? await this.sleep(s.ms ?? 180) : "scroll" in s ? await this.scroll(s.scroll, s.by ?? "bottom", s.ms) : "focus" in s ? this.focus(s.focus) : "open" in s ? await this.open(s.open, s.ms) : "close" in s ? await this.close(s.close, s.ms) : "moveWindow" in s ? await this.moveWindow(s.moveWindow, s.to, s.ms) : "notify" in s ? await this.notify(s.notify) : "camera" in s ? await this.camera(s.camera === "reset" ? { reset: !0, ms: s.ms } : { ...s.camera }) : "cursor" in s ? this.cursor.style.display = s.cursor === "hide" ? "none" : "" : "background" in s && (this.scene.background = s.background, this.renderBg()), s.set) {
        for (let [id, data] of Object.entries(s.set)) {
          let w = this.win(id);
          merge(w.data, data), this.paintWin(w);
        }
        this.renderOS();
      }
      s.do && await this.doAction(s.do, s.args || {}), s.after && await this.sleep(s.after);
    }
  }, CURSOR = '<i class="sk-touch"></i><svg width="30" height="36" viewBox="0 0 30 36"><path d="M3 2.5v26.2l6.6-6.3 4.3 10.1 4.4-1.9-4.2-9.9h9.2z" fill="#000" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>';

  // src/platforms/claude-desktop.js
  var NAV = [["new", "plus", "New"], ["search", "search", "Search"], ["projects", "folder", "Projects", "Beta"], ["artifacts", "box", "Artifacts"], ["scheduled", "clock", "Scheduled"], ["customize", "sliders", "Customize"], ["more", "chevd", "More"]], defaults = {
    screen: "session",
    // session | scheduled
    tab: "code",
    // code | chat (top-left switch)
    title: "Add retry logic to the sync job",
    folders: [
      { name: "demo-app", sessions: [{ title: "Add retry logic to the sync job", active: !0 }, { title: "Refactor invoice export", status: "unread" }, { title: "Dark mode for settings" }] },
      { name: "studio-pipeline", sessions: [{ title: "Weekly changelog draft" }, { title: "Investigate slow search" }] }
    ],
    messages: [],
    draft: "",
    placeholder: "Type / for commands",
    model: "Opus 5.5",
    effort: "Medium",
    mode: "Auto",
    working: !1,
    workingLabel: "Working\u2026",
    needsInput: !1,
    diff: null,
    tasks: [
      { name: "Morning inbox triage", prompt: "Summarise new issues and label them", when: "Weekdays at 08:00", on: !0 },
      { name: "Weekly dependency check", prompt: "Open a PR for safe upgrades", when: "Mondays at 09:30", on: !0 }
    ],
    form: null,
    // {name, prompt, freq, time, folder} shows the New task sheet
    user: { name: "Alex Morgan", plan: "Max plan" },
    updateAvailable: !1
  };
  function sidebar(d) {
    let nav2 = NAV.map(([k, i, label, badge2]) => `<div class="cd-nav${d.screen === k ? " on" : ""}" data-sk="nav.${k}">${ic(i, { s: 15 })}<span>${label}</span>${badge2 ? `<em>${badge2}</em>` : ""}</div>`).join(""), n = 0, folders = d.folders.map((f) => `<div class="cd-fold" data-sk="folder.${esc(f.name)}">${esc(f.name)} ${ic("chevd", { s: 12 })}</div>` + f.sessions.map((s) => {
      let i = n++;
      return `<div class="cd-sess${s.active && d.screen === "session" ? " on" : ""}" data-sk="session.${i}"><span>${esc(s.title)}</span>${s.status === "unread" ? '<i class="dot"></i>' : s.status === "running" ? '<i class="spin"></i>' : s.status === "input" ? '<i class="dot amber"></i>' : ""}</div>`;
    }).join("")).join("");
    return `<aside class="cd-side">
    <div class="cd-tb">${lights()}<span class="cd-tbi">${ic("menu", { s: 15 })}${ic("side", { s: 15 })}${ic("back", { s: 15 })}<span class="dim">${ic("fwd", { s: 15 })}</span></span>
      <span class="cd-seg"><span class="${d.tab === "chat" ? "on" : ""}" data-sk="tab.chat">${ic("chat", { s: 14 })}</span><span class="${d.tab === "code" ? "on" : ""}" data-sk="tab.code">${ic("code", { s: 14 })}</span></span></div>
    <nav class="cd-navs">${nav2}</nav>
    <div class="cd-list" data-sk="sessions">${folders}</div>
    ${d.updateAvailable ? `<div class="cd-upd">Update available ${ic("fwd", { s: 13 })}</div>` : ""}
    <div class="cd-user" data-sk="user"><span class="av">${esc(initials(d.user.name))}</span><span class="nm">${esc(d.user.name)}<small>${esc(d.user.plan)}</small></span>${ic("gear", { s: 15 })}</div>
  </aside>`;
  }
  function message(m, i) {
    return m.role === "user" ? `<div class="cd-user-msg" data-sk="msg.${i}">${esc(m.text)}</div>` : m.role === "tool" ? `<div class="cd-tool" data-sk="msg.${i}">${esc(m.text)}${m.add != null ? ` <b class="g">+${m.add}</b>` : ""}${m.del != null ? ` <b class="r">\u2212${m.del}</b>` : ""} ${ic("chevr", { s: 12 })}</div>` : m.role === "question" ? `<div class="cd-q" data-sk="msg.${i}"><div class="qt">${esc(m.text)}</div>${(m.options || []).map((o, j) => `<div class="qo${m.selected === j ? " on" : ""}" data-sk="option.${j}"><i></i><div><b>${esc(o.label)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</div></div>`).join("")}<div class="qf"><span>Skip</span><span class="sub" data-sk="submit">Submit</span></div></div>` : `<div class="cd-ai" data-sk="msg.${i}">${md(m.text)}</div>`;
  }
  function session(d) {
    return `<div class="cd-chat" data-sk="chat" data-sk-scroll="bottom"><div class="cd-col">${d.messages.map(message).join("")}
    ${d.working ? `<div class="cd-working"><i class="spark"></i>${esc(d.workingLabel)}</div>` : ""}
    ${d.needsInput ? '<div class="cd-needs"><i class="dot amber"></i>Needs your input</div>' : ""}</div></div>
    <div class="cd-dock">
      ${d.diff ? `<div class="cd-pr"><b class="g">+${d.diff.add}</b> <b class="r">\u2212${d.diff.del}</b><span class="cd-prb" data-sk="pr">Create PR ${ic("chevd", { s: 12 })}</span></div>` : ""}
      <div class="cd-box" data-sk="box"><span class="cd-plus" data-sk="plus">${ic("plus", { s: 16 })}</span><div class="cd-input" data-sk="prompt" data-sk-bind="draft" data-placeholder="${esc(d.placeholder)}">${esc(d.draft)}</div>
        <span class="cd-act" data-sk="send">${d.working ? `<span class="stop">${ic("stop", { s: 14 })}</span>` : ic("mic", { s: 15 })}</span></div>
      <div class="cd-row"><span data-sk="model">${esc(d.model)}</span><span class="mut" data-sk="effort">${esc(d.effort)}</span><span class="mut" data-sk="mode">${esc(d.mode)}</span><i class="ring"></i></div>
    </div>`;
  }
  function scheduled(d) {
    let tasks = d.tasks.map((t, i) => `<div class="cd-task" data-sk="task.${i}"><div class="n"><b>${esc(t.name)}</b><small>${esc(t.prompt)}</small></div><div class="nx">${ic("clock", { s: 13 })}${esc(t.when)}</div><div class="cd-tog${t.on ? "" : " off"}" data-sk="task.${i}.toggle"></div></div>`).join(""), f = d.form, sheet = f ? `<div class="cd-sheet-bg"><div class="cd-sheet" data-sk="form"><h2>New scheduled task</h2>
      <label>Name</label><div class="cd-field" data-sk="form.name" data-sk-bind="form.name" data-placeholder="e.g. Morning inbox triage">${esc(f.name || "")}</div>
      <label>Prompt</label><div class="cd-field tall" data-sk="form.prompt" data-sk-bind="form.prompt" data-placeholder="What should Claude do each time?">${esc(f.prompt || "")}</div>
      <div class="cd-two"><div><label>Repeats</label><div class="cd-field sel" data-sk="form.freq">${esc(f.freq || "Every weekday")} ${ic("chevd", { s: 12 })}</div></div><div><label>Time</label><div class="cd-field sel" data-sk="form.time">${esc(f.time || "08:00")} ${ic("chevd", { s: 12 })}</div></div></div>
      <label>Folder</label><div class="cd-field sel" data-sk="form.folder">${esc(f.folder || d.folders[0]?.name || "")} ${ic("chevd", { s: 12 })}</div>
      <div class="cd-sheet-f"><span data-sk="form.cancel">Cancel</span><span class="pri" data-sk="form.save">Create task</span></div></div></div>` : "";
    return `<div class="cd-sched"><div class="cd-sched-h"><div><h1>Scheduled</h1><p>Run a prompt on a schedule while the app is open.</p></div><span class="cd-sbtn" data-sk="task.new">${ic("plus", { s: 14 })}New task</span></div>${tasks || '<div class="cd-empty">No scheduled tasks yet.</div>'}</div>${sheet}`;
  }
  function render(d) {
    let top2 = d.screen === "session" ? `<div class="cd-top"><span class="cd-ttl" data-sk="title">${esc(d.title)} ${ic("chevd", { s: 12 })}</span><span class="cd-topi">${ic("terminal", { s: 15 })}${ic("globe", { s: 15 })}${ic("folder", { s: 15 })}${ic("dots", { s: 15 })}</span></div>` : '<div class="cd-top"></div>';
    return `<div class="cd">${sidebar(d)}<main class="cd-main">${top2}${d.screen === "scheduled" ? scheduled(d) : session(d)}</main></div>`;
  }
  var actions = {
    /** Move the typed draft into the chat as your message. */
    async send(ctx) {
      let d = ctx.data;
      d.draft && (d.messages.push({ role: "user", text: d.draft }), d.draft = "", d.working = !0, ctx.rerender());
    },
    /** Stream an assistant reply word by word. args: {text, wps (words/sec, default 14), done (stop working state, default true)} */
    async reply(ctx, { text = "", wps = 14, done = !0 }) {
      let d = ctx.data;
      d.working = !0;
      let msg = { role: "assistant", text: "" };
      d.messages.push(msg);
      let words = text.split(/(\s+)/);
      for (let i = 0; i < words.length; i++)
        msg.text += words[i], !ctx.instant && i % 2 === 0 && (ctx.rerender(), await ctx.sleep(1e3 / wps));
      done && (d.working = !1), ctx.rerender();
    },
    /** Add a tool row like "Read and edited job.ts +6 −1". args: {text, add, del} */
    async tool(ctx, { text, add, del }) {
      ctx.data.messages.push({ role: "tool", text, add, del }), ctx.rerender();
    },
    async working(ctx, { on = !0, label }) {
      ctx.data.working = on, label && (ctx.data.workingLabel = label), ctx.rerender();
    },
    async screen(ctx, { screen }) {
      ctx.data.screen = screen, ctx.rerender();
    },
    async newTask(ctx, form = {}) {
      ctx.data.form = { name: "", prompt: "", freq: "Every weekday", time: "08:00", ...form }, ctx.rerender();
    },
    async saveTask(ctx) {
      let f = ctx.data.form;
      f && (ctx.data.tasks.push({ name: f.name || "Untitled task", prompt: f.prompt, when: `${f.freq} at ${f.time}`, on: !0 }), ctx.data.form = null, ctx.rerender());
    },
    async cancelTask(ctx) {
      ctx.data.form = null, ctx.rerender();
    },
    async set(ctx, args) {
      Object.assign(ctx.data, args), ctx.rerender();
    }
  }, screens = {
    session: {
      status: "matched",
      reference: "reference/claude-desktop/README.md",
      note: "Sidebar, top bar, chat column, tool rows, user bubble, prompt box and model row follow the Code tab screenshots. Font is Inter (real app font not bundled).",
      example: { title: "Add retry logic to the sync job", diff: { add: 25, del: 7 }, messages: [
        { role: "user", text: "The nightly sync job keeps timing out. Can you add a retry?" },
        { role: "assistant", text: "I'll wrap the API call in a retry with **exponential backoff**, then add a test that simulates two failures." },
        { role: "tool", text: "Read and edited retry.ts", add: 6, del: 1 },
        { role: "tool", text: "Read and edited job.test.ts", add: 4, del: 1 },
        { role: "assistant", text: "Done. `src/sync/job.ts` now retries up to 3 times (1s, 2s, 4s). The new test passes." }
      ] }
    },
    scheduled: {
      status: "inferred",
      reference: null,
      note: "Sidebar item is real (screenshot). The Scheduled page and New task sheet are inferred from the docs. Send a screenshot to make them exact.",
      example: { screen: "scheduled" }
    },
    "scheduled-new": { status: "inferred", reference: null, note: "New task sheet, inferred.", example: { screen: "scheduled", form: { name: "Morning brief", prompt: "Summarise my calendar and unread email", freq: "Every weekday", time: "08:00" } } }
  };
  registerApp("claude-desktop", { label: "Claude", dockIcon: "claude", menus: ["File", "Edit", "View", "Window", "Help"], defaults, render, actions, screens, flat: !1 });

  // src/platforms/whatsapp-desktop.js
  var COLORS = ["#25d366", "#53bdeb", "#ffb02e", "#ff6f61", "#a78bfa", "#06cf9c", "#f472b6"], avatar = (name, color, size = 48) => `<span class="wa-av" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.4)}px;background:${color || COLORS[[...String(name)].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length]}">${esc(initials(name))}</span>`, TICK = (state) => `<svg class="wa-tick ${state}" viewBox="0 0 16 11" width="16" height="11">${state === "sent" ? '<path d="M11.1.7L4.9 7.1 2.8 5.4l-.9 1 3 2.4 7.1-7.2z"/>' : '<path d="M11.1.7L4.9 7.1 2.8 5.4l-.9 1 3 2.4 7.1-7.2zM15.1.7L8.9 7.1l-.6-.5-.8.9 1.4 1.2 7.1-7.2z"/>'}</svg>`, defaults2 = {
    theme: "dark",
    contact: { name: "Sherpa", status: "online" },
    chats: [
      { name: "Family", last: "Dinner on Sunday?", time: "Yesterday" },
      { name: "Hiking group", last: "Photos are up", time: "Tuesday", unread: 3 },
      { name: "Book club", last: "Next one is in December", time: "Monday" }
    ],
    messages: [],
    draft: "",
    typing: !1,
    day: "TODAY",
    clock: "09:41"
  };
  function chatRow(c, active) {
    return `<div class="wa-row${active ? " on" : ""}" data-sk="chat.${esc(c.name)}">${avatar(c.name, c.color)}<div class="wa-rt"><div class="r1"><b>${esc(c.name)}</b><span class="${c.unread ? "g" : ""}">${esc(c.time || "")}</span></div><div class="r2"><span>${c.ticks ? TICK(c.ticks) : ""}${esc(c.last || "")}</span>${c.unread ? `<em>${c.unread}</em>` : ""}</div></div></div>`;
  }
  function bubble(m, i) {
    let me = m.from === "me";
    return `<div class="wa-b ${me ? "out" : "in"}" data-sk="msg.${i}"><span class="tx">${esc(m.text).replace(/\n/g, "<br>")}</span><span class="mt">${esc(m.time || "")}${me ? TICK(m.ticks || "read") : ""}</span></div>`;
  }
  function render2(d) {
    let c = d.contact, last = d.messages[d.messages.length - 1], current = { name: c.name, color: c.color, last: d.typing ? "typing\u2026" : last ? last.text : "", time: last?.time || d.clock, ticks: !d.typing && last?.from === "me" ? last.ticks || "read" : null }, rail2 = `<div class="wa-rail">${lights()}<span class="ri on" data-sk="rail.chats">${ic("chat", { s: 20 })}</span><span class="ri" data-sk="rail.calls">${ic("phone", { s: 19 })}</span><span class="ri" data-sk="rail.status">${ic("globe", { s: 19 })}</span><span class="sp"></span><span class="ri" data-sk="rail.settings">${ic("gear", { s: 19 })}</span>${avatar("You", "#6b7c85", 30)}</div>`, list = `<div class="wa-list"><div class="wa-lh"><b>Chats</b><span>${ic("edit", { s: 17 })}${ic("filter", { s: 17 })}</span></div>
    <div class="wa-search" data-sk="search">${ic("search", { s: 15 })}<span>Search or start a new chat</span></div>
    <div class="wa-chips"><span class="on">All</span><span>Unread</span><span>Favourites</span><span>Groups</span></div>
    <div class="wa-rows">${chatRow(current, !0)}${d.chats.map((x) => chatRow(x)).join("")}</div></div>`, conv = `<div class="wa-conv"><div class="wa-ch" data-sk="header">${avatar(c.name, c.color, 40)}<div class="nm"><b>${esc(c.name)}</b><small data-sk="status">${d.typing ? "typing\u2026" : esc(c.status || "")}</small></div><span class="ic3">${ic("video", { s: 19 })}${ic("phone", { s: 17 })}${ic("search", { s: 17 })}</span></div>
    <div class="wa-msgs" data-sk="messages" data-sk-scroll="bottom">${d.day ? `<div class="wa-day">${esc(d.day)}</div>` : ""}${d.messages.map(bubble).join("")}${d.typing ? '<div class="wa-b in wa-typing"><i></i><i></i><i></i></div>' : ""}</div>
    <div class="wa-in"><span class="ri" data-sk="attach">${ic("plus", { s: 20 })}</span><div class="wa-box"><span class="em">${ic("smile", { s: 19 })}</span><div class="wa-input" data-sk="input" data-sk-bind="draft" data-placeholder="Type a message">${esc(d.draft)}</div></div><span class="ri send" data-sk="send">${d.draft ? ic("send", { s: 18 }) : ic("mic", { s: 19 })}</span></div></div>`;
    return `<div class="wa ${d.theme === "light" ? "light" : ""}">${rail2}${list}${conv}</div>`;
  }
  var now = (d) => d.clock, actions2 = {
    /** Send the typed draft. Ticks go sent → delivered → read. */
    async send(ctx, { read = !0 } = {}) {
      let d = ctx.data;
      if (!d.draft) return;
      let m = { from: "me", text: d.draft, time: now(d), ticks: "sent" };
      d.messages.push(m), d.draft = "", ctx.rerender(), await ctx.sleep(500), m.ticks = "delivered", ctx.rerender(), read && (await ctx.sleep(700), m.ticks = "read", ctx.rerender());
    },
    /** Incoming message, with "typing…" first. args: {text, typingMs=1200, time} */
    async receive(ctx, { text, typingMs = 1200, time }) {
      let d = ctx.data;
      d.typing = !0, ctx.rerender(), await ctx.sleep(typingMs), d.typing = !1, d.messages.push({ from: "them", text, time: time || now(d) }), ctx.rerender();
    },
    async typing(ctx, { on = !0 }) {
      ctx.data.typing = on, ctx.rerender();
    },
    async set(ctx, args) {
      Object.assign(ctx.data, args), ctx.rerender();
    }
  }, screens2 = {
    chat: {
      status: "partial",
      reference: null,
      note: "Colours match the WhatsApp dark theme (open-mock values). Layout of the macOS app is from memory: send a screenshot of WhatsApp desktop to make it exact.",
      example: { messages: [
        { from: "them", text: "Script v3 is ready for your approval.", time: "20:15" },
        { from: "me", text: "Approve v3", time: "20:20", ticks: "read" }
      ] }
    }
  };
  registerApp("whatsapp-desktop", { label: "WhatsApp", dockIcon: "whatsapp", menus: ["File", "Edit", "View", "Chat", "Window", "Help"], defaults: defaults2, render: render2, actions: actions2, screens: screens2 });

  // src/platforms/chrome.js
  var INIT2 = /* @__PURE__ */ new WeakSet(), defaults3 = {
    theme: "light",
    // light | dark
    tabs: [{ title: "New Tab" }],
    active: 0,
    url: "",
    bookmarks: !1,
    page: { color: "#ffffff" },
    // {image:"assets/..png"} | {image:[page1, page2...], highlights} | {html:"..."} | {app:"whatsapp-desktop", data:{...}} | {color}
    profile: "A"
  };
  function favicon(t) {
    if (t.favicon) return `<img src="${esc(t.favicon)}" width="16" height="16" alt="">`;
    let ch = (t.title || "?").trim()[0] || "?";
    return `<span class="cr-fav" style="background:${esc(t.color || "#8ab4f8")}">${esc(ch.toUpperCase())}</span>`;
  }
  function marks(p, pg) {
    return (p.highlights || []).map((h, n) => (h.page ?? 0) !== pg ? "" : `<i class="cr-hl${h.anim ? " anim" : ""}" data-sk="hl.${n}" style="left:${h.x * 100}%;top:${h.y * 100}%;width:${h.w * 100}%;height:${h.h * 100}%;--d:${h.anim || 0}ms${h.color ? `;background:${esc(h.color)}` : ""}"></i>`).join("");
  }
  function page(p, ctx) {
    if (!p) return "";
    if (p.app && ctx.apps[p.app]) {
      let a = ctx.apps[p.app];
      INIT2.has(p) || (p.data = { ...JSON.parse(JSON.stringify(a.defaults || {})), ...p.data || {} }, INIT2.add(p));
      let data = p.data;
      return `<div class="cr-app" data-sk-root="page.data">${a.render(data, { ...ctx, embedded: !0 })}</div>`;
    }
    return p.image ? `<div class="cr-scroll${Array.isArray(p.image) ? " cr-doc" : ""}" data-sk="page">${[].concat(p.image).map((src, i) => `<div class="cr-pg"><img src="${esc(src)}" alt="">${marks(p, i)}</div>`).join("")}</div>` : p.html ? `<div class="cr-scroll cr-html" data-sk="page">${p.html}</div>` : `<div class="cr-scroll" data-sk="page" style="background:${esc(p.color || "#fff")}"></div>`;
  }
  function render3(d, ctx) {
    let tabs = d.tabs.map((t, i) => `<div class="cr-tab${i === d.active ? " on" : ""}" data-sk="tab.${i}">${favicon(t)}<span class="cr-tt">${esc(t.title)}</span>${ic("x", { s: 12, w: 1.6 })}</div>`).join(""), url = d.url.replace(/^https?:\/\//, "");
    return `<div class="cr ${d.theme === "dark" ? "dark" : ""}">
    <div class="cr-strip">${lights()}<div class="cr-tabs">${tabs}<span class="cr-new" data-sk="newtab">${ic("plus", { s: 15 })}</span></div><span class="cr-chev">${ic("chevd", { s: 14 })}</span></div>
    <div class="cr-bar"><span class="cr-nav">${ic("back", { s: 16 })}<span class="dim">${ic("fwd", { s: 16 })}</span>${ic("reload", { s: 16 })}</span>
      <div class="cr-omni" data-sk="omnibox">${url ? ic("sliders", { s: 14 }) : ic("search", { s: 14 })}<span class="cr-url" data-sk="url" data-sk-bind="url" data-placeholder="Search Google or type a URL">${esc(url)}</span>${ic("star", { s: 15 })}</div>
      <span class="cr-ext">${ic("ext", { s: 15 })}</span><span class="cr-prof">${esc(d.profile)}</span>${ic("vdots", { s: 16 })}</div>
    ${d.bookmarks ? `<div class="cr-bm">${(d.bookmarks === !0 ? [] : d.bookmarks).map((b) => `<span>${esc(b)}</span>`).join("")}</div>` : ""}
    <div class="cr-page">${page(d.page, ctx)}</div></div>`;
  }
  var actions3 = {
    /** Go to a page. args: {url, title, page, favicon, color} */
    async navigate(ctx, { url, title, page: p, favicon: favicon2, color, loadMs = 500 }) {
      let d = ctx.data;
      d.url = url ?? d.url;
      let t = d.tabs[d.active];
      title && (t.title = title), favicon2 && (t.favicon = favicon2), color && (t.color = color), d.page = { color: "#fff" }, ctx.rerender(), await ctx.sleep(loadMs), p && (d.page = p), ctx.rerender();
    },
    async newTab(ctx, { title = "New Tab", ...rest } = {}) {
      let d = ctx.data;
      d.tabs.push({ title, ...rest }), d.active = d.tabs.length - 1, d.url = "", d.page = { color: "#fff" }, ctx.rerender();
    },
    async tab(ctx, { index }) {
      ctx.data.active = index, ctx.rerender();
    },
    /** Highlight text on an image/PDF page (marker sweep). args: {page, x, y, w, h, color, ms}, or {lines:[{page,x,y,w,h}...]} for a multi-line passage */
    async highlight(ctx, { lines: lines2, ms = 450, ...one }) {
      let p = ctx.data.page;
      p.highlights ||= [];
      for (let h of lines2 || [one]) {
        let hl = { ...h, anim: ctx.instant ? 0 : ms };
        p.highlights.push(hl), ctx.rerender(), await ctx.sleep(ms), hl.anim = 0;
      }
    },
    async set(ctx, args) {
      Object.assign(ctx.data, args), ctx.rerender();
    }
  }, screens3 = {
    window: { status: "inferred", reference: null, note: 'Chrome 2024+ "refresh" look from memory. Send a screenshot of your Chrome (light and dark) to make it exact.', example: { tabs: [{ title: "Claude", color: "#d97757" }, { title: "Inbox (3)", color: "#ea4335" }], url: "https://claude.ai/new", page: { html: '<div style="padding:80px;font:600 40px Inter;color:#222">Any page: image, HTML or a ScreenKit app</div>' } } },
    document: { status: "inferred", reference: null, note: "A PDF or image open in a tab: page images (export PDF pages to PNG/SVG) on a grey backdrop, scrollable, with marker highlights (<code>highlight</code>). Generic viewer, not Chrome's PDF toolbar.", example: { tabs: [{ title: "field-study.pdf", color: "#d93025" }], url: "file:///Users/you/Downloads/field-study.pdf", page: { image: ["assets/docs/sample-page-1.svg", "assets/docs/sample-page-2.svg"], highlights: [{ page: 0, x: 0.095, y: 0.2831, w: 0.745, h: 0.0227 }, { page: 0, x: 0.095, y: 0.3059, w: 0.33, h: 0.0227 }] } } }
  };
  registerApp("chrome", {
    label: "Google Chrome",
    dockIcon: "chrome",
    menus: ["File", "Edit", "View", "History", "Bookmarks", "Profiles", "Tab", "Window", "Help"],
    defaults: defaults3,
    render: render3,
    actions: actions3,
    screens: screens3,
    delegate: (d) => d.page && d.page.app ? { app: d.page.app, data: d.page.data } : null
  });

  // src/platforms/signal-desktop.js
  var AV = [["#e3e3fe", "#3838f5"], ["#dde7fc", "#1251d3"], ["#d8e8f0", "#086da0"], ["#cde4cd", "#067906"], ["#eae0f8", "#661aff"], ["#f5e3fe", "#9f00f0"], ["#f6d8ec", "#b8057c"], ["#f5d7d7", "#be0404"], ["#fef5d0", "#836b01"], ["#eae6d5", "#7d6f40"]], hash = (s) => [...String(s)].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7), avatar2 = (name, size = 48) => {
    let [bg, fg] = AV[hash(name) % AV.length];
    return `<span class="sg-av" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.38)}px;background:${bg};color:${fg}">${esc(initials(name))}</span>`;
  }, S = {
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
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.2l1.6 2.3 2.7-.6.6 2.7 2.4 1.4-1.2 2.5 1.2 2.5-2.4 1.4-.6 2.7-2.7-.6L12 20.8l-1.6-2.3-2.7.6-.6-2.7-2.4-1.4L5.9 12 4.7 9.5l2.4-1.4.6-2.7 2.7.6z"/>'
  }, si = (n, s = 20, w = 1.6) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${S[n] || ""}</svg>`;
  function status(st) {
    let ck = (cx) => `<path d="M${cx - 2.2} 6.1l1.5 1.5 2.9-3" fill="none" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    return st === "sending" ? '<svg class="sg-st" width="12" height="12" viewBox="0 0 12 12"><circle cx="6" cy="6" r="4.8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 1.6"/></svg>' : st === "sent" ? `<svg class="sg-st" width="12" height="12" viewBox="0 0 12 12" stroke="currentColor"><circle cx="6" cy="6" r="4.8" fill="none" stroke-width="1.2"/>${ck(6)}</svg>` : st === "delivered" ? `<svg class="sg-st" width="19" height="12" viewBox="0 0 19 12" stroke="currentColor"><circle cx="6" cy="6" r="4.8" fill="none" stroke-width="1.2"/>${ck(6)}<path d="M11.4 1.7a4.8 4.8 0 1 1 0 8.6" fill="none" stroke-width="1.2"/>${ck(12.6)}</svg>` : '<svg class="sg-st read" width="19" height="12" viewBox="0 0 19 12"><circle cx="12.8" cy="6" r="5.2" fill="currentColor"/><circle cx="6" cy="6" r="6" fill="var(--knock)"/><circle cx="6" cy="6" r="5.2" fill="currentColor"/><path d="M3.8 6.1l1.5 1.5 2.9-3" fill="none" stroke="var(--knock)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.4 4.6l-2.6 2.8" fill="none" stroke="var(--knock)" stroke-width="1.3" stroke-linecap="round"/></svg>';
  }
  var defaults4 = {
    theme: "dark",
    // dark | light
    tab: "chats",
    // chats | calls | stories (highlight only)
    me: { name: "Alex Morgan" },
    contact: { name: "Priya Nair" },
    chats: [
      { name: "Dev Patel", last: "Sounds good, see you then", time: "9:12 AM" },
      { name: "Weekend Hike", last: "Maya: Trail map attached", time: "Yesterday", unread: 4 },
      { name: "Jordan Lee", last: "Thanks for the notes!", time: "Mon" },
      { name: "Book Club", last: "Sam: Next pick is up to you", time: "Sun", unread: 1 },
      { name: "Note to Self", last: "Groceries: oat milk, lemons", time: "Nov 24" }
    ],
    messages: [],
    draft: "",
    typing: !1,
    day: "Today",
    clock: "9:41 AM"
  };
  function chatRow2(c, active) {
    return `<div class="sg-row${active ? " on" : ""}" data-sk="chat.${esc(c.name)}">${avatar2(c.name, 48)}<div class="sg-rt"><div class="r1"><b>${esc(c.name)}</b><span>${esc(c.time || "")}</span></div><div class="r2"><span class="sn">${c.typing ? '<span class="sg-tdots"><i></i><i></i><i></i></span>' : esc(c.last || "")}</span>${c.unread ? `<em>${c.unread}</em>` : ""}</div></div></div>`;
  }
  function bubble2(m, i, arr) {
    let me = m.from === "me", next = arr[i + 1], prev = arr[i - 1];
    return `<div class="sg-m ${`${me ? "out" : "in"}${!next || next.from !== m.from ? " last" : ""}${!prev || prev.from !== m.from ? " first" : ""}`}" data-sk="msg.${i}"><div class="sg-b"><span class="tx">${esc(m.text).replace(/\n/g, "<br>")}</span><span class="mt">${esc(m.time || "")}${me ? status(m.status || "read") : ""}</span></div></div>`;
  }
  function render4(d) {
    let c = d.contact, last = d.messages[d.messages.length - 1], current = { name: c.name, last: last ? last.from === "me" ? `You: ${last.text}` : last.text : "", time: last ? last.time || d.clock : "", typing: d.typing }, tab = (k, icon2) => `<span class="ri${d.tab === k ? " on" : ""}" data-sk="nav.${k}">${si(icon2, 22)}</span>`, rail2 = `<nav class="sg-rail">${lights()}${tab("chats", "chats")}${tab("calls", "phone")}${tab("stories", "stories")}<span class="sp"></span>
    <span class="ri" data-sk="nav.settings">${si("gear", 22)}</span><span class="me" data-sk="nav.profile">${avatar2(d.me.name, 28)}</span></nav>`, list = `<section class="sg-list"><header class="sg-lh"><b>Chats</b><span class="ib" data-sk="compose">${si("compose", 20)}</span><span class="ib" data-sk="list.more">${si("more", 20)}</span></header>
    <div class="sg-search" data-sk="search">${si("search", 16)}<span>Search</span></div>
    <div class="sg-rows">${chatRow2(current, !0)}${d.chats.map((x) => chatRow2(x)).join("")}</div></section>`, conv = `<section class="sg-conv"><header class="sg-ch" data-sk="header">${avatar2(c.name, 32)}<b data-sk="contact">${esc(c.name)}</b><span class="sp"></span>
      <span class="ib" data-sk="video">${si("video", 22)}</span><span class="ib" data-sk="call">${si("phone", 20)}</span><span class="ib" data-sk="find">${si("search", 20)}</span><span class="ib" data-sk="more">${si("more", 20)}</span></header>
    <div class="sg-msgs" data-sk="messages" data-sk-scroll="bottom"><div class="sg-mi">${d.day ? `<div class="sg-day">${esc(d.day)}</div>` : ""}${d.messages.map(bubble2).join("")}${d.typing ? '<div class="sg-m in first last"><div class="sg-b sg-typing"><i></i><i></i><i></i></div></div>' : ""}</div></div>
    <footer class="sg-comp"><span class="ib" data-sk="emoji">${si("smile", 22)}</span>
      <div class="sg-box"><div class="sg-input" data-sk="input" data-sk-bind="draft" data-placeholder="Message">${esc(d.draft)}</div><span class="ib st" data-sk="sticker">${si("sticker", 20)}</span></div>
      <span class="ib" data-sk="attach">${si("plus", 22)}</span><span class="sg-send${d.draft ? " on" : ""}" data-sk="send"><span class="mic">${si("mic", 22)}</span><span class="go">${si("send", 18)}</span></span></footer></section>`;
    return `<div class="sg ${d.theme === "light" ? "light" : ""}">${rail2}${list}${conv}</div>`;
  }
  var actions4 = {
    /** Send the draft. Status goes sending → sent → delivered → read. args: {read=true, time} */
    async send(ctx, { read = !0, time } = {}) {
      let d = ctx.data;
      if (!d.draft) return;
      let m = { from: "me", text: d.draft, time: time || d.clock, status: "sending" };
      d.messages.push(m), d.draft = "", ctx.rerender(), await ctx.sleep(300), m.status = "sent", ctx.rerender(), await ctx.sleep(500), m.status = "delivered", ctx.rerender(), read && (await ctx.sleep(800), m.status = "read", ctx.rerender());
    },
    /** Incoming message with a typing bubble first. args: {text, typingMs=1200, time} */
    async receive(ctx, { text, typingMs = 1200, time }) {
      let d = ctx.data;
      typingMs && (d.typing = !0, ctx.rerender(), await ctx.sleep(typingMs)), d.typing = !1, d.messages.push({ from: "them", text, time: time || d.clock }), ctx.rerender();
    },
    /** Show / hide the typing bubble. args: {on=true} */
    async typing(ctx, { on = !0 } = {}) {
      ctx.data.typing = on, ctx.rerender();
    },
    async set(ctx, args) {
      Object.assign(ctx.data, args), ctx.rerender();
    }
  }, screens4 = {
    chat: {
      status: "inferred",
      reference: null,
      note: "Built from memory of Signal Desktop 7.x on macOS (nav rail, chat list, conversation, composer; dark + light). Needs a screenshot of the real app to fix spacing, greys and icon shapes.",
      example: { messages: [
        { from: "them", text: "Are we still on for the demo at 3?", time: "9:30 AM" },
        { from: "me", text: "Yes! Sending the deck now.", time: "9:32 AM", status: "read" }
      ] }
    }
  };
  registerApp("signal-desktop", { label: "Signal", dockIcon: "signal", menus: ["File", "Edit", "View", "Window", "Help"], defaults: defaults4, render: render4, actions: actions4, screens: screens4, size: [1280, 820] });

  // src/platforms/iterm.js
  var COLORS2 = {
    fg: "#c7c7c7",
    black: "#000000",
    red: "#ff6e67",
    green: "#5ffa68",
    yellow: "#fffc67",
    blue: "#6871ff",
    magenta: "#ff77ff",
    cyan: "#60fdff",
    white: "#ffffff",
    dred: "#c91b00",
    dgreen: "#00c200",
    dyellow: "#c7c400",
    dblue: "#2225c4",
    dmagenta: "#c930c7",
    dcyan: "#00c5c7",
    gray: "#8a8a8a",
    dim: "#7a7a7a",
    "cc-logo": "#d78787",
    "cc-gray": "#949494",
    "cc-rule": "#808080",
    "cc-auto": "#ffd700",
    "cc-plan": "#5fafaf",
    "cc-accept": "#afafff",
    "cc-link": "#afd7ff",
    "cc-white": "#ffffff",
    "cc-err": "#ff87af",
    "cc-ok": "#4eba65",
    "cc-orange": "#d77757",
    "cc-userbg": "#3a3a3a"
  }, col = (c) => c ? COLORS2[c] || c : "", GL = {
    "\u23F5": '<path d="M1.8 5.6L8.8 10.4l-7 4.8z" fill="currentColor"/>',
    "\u23F8": '<path d="M2.4 6.2h1.9v7.6H2.4zM5.7 6.2h1.9v7.6H5.7z" fill="currentColor"/>',
    "\u23BF": '<path d="M3 0v11.4h7" fill="none" stroke="currentColor" stroke-width="1.1"/>',
    "\u23FA": '<circle cx="5" cy="10.6" r="4.5" fill="currentColor"/>',
    "\u25D0": '<circle cx="5" cy="10.2" r="3.6" fill="none" stroke="currentColor" stroke-width="1"/><path d="M5 6.6a3.6 3.6 0 0 0 0 7.2z" fill="currentColor"/>',
    "\u276F": '<path d="M2.6 5.8L7.2 10.4 2.6 15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
  }, GLRE = new RegExp(`[${Object.keys(GL).join("")}]`, "g"), glyphs = (html) => html.replace(/>([^<]*)</g, (m, t) => `>${t.replace(GLRE, (c) => `<svg class="it-gl" viewBox="0 0 10 20" preserveAspectRatio="none">${GL[c]}</svg>`)}<`), defaults5 = {
    mode: "shell",
    // shell | claude-code
    title: "alex@macbook: ~/demo-app (zsh)",
    tabs: null,
    // e.g. ["demo-app (zsh)", "server (node)"]; null = no tab bar
    activeTab: 0,
    fontSize: 15,
    bg: "#000000",
    fg: "#c7c7c7",
    prompt: { style: "robbyrussell", user: "alex", host: "macbook", dir: "demo-app", branch: "main", dirty: !1 },
    lines: [{ text: "Last login: Tue Dec  2 09:38:12 on ttys001" }],
    draft: "",
    busy: !1,
    lastExit: 0,
    cursor: !0,
    blink: !1,
    // iTerm2's default cursor does not blink
    // Claude Code TUI (mode: 'claude-code')
    cc: {
      version: "2.1.330",
      model: "Opus 5.5",
      effort: "medium",
      billing: "API Usage Billing",
      cwd: "~/demo-app",
      permMode: "auto",
      // auto | accept | plan | manual
      placeholder: 'Try "how does <filepath> work?"',
      lines: [],
      spinner: null
      // spinner: {text:'Thinking…', hint:'esc to interrupt'}
    }
  };
  function span(s) {
    if (typeof s == "string") return esc(s);
    let st = [];
    s.color && st.push(`color:${col(s.color)}`), s.bg && st.push(`background:${col(s.bg)}`);
    let cls = [s.bold && "b", s.dim && "d", s.italic && "i", s.underline && "u"].filter(Boolean).join(" ");
    return `<span${cls ? ` class="${cls}"` : ""}${st.length ? ` style="${st.join(";")}"` : ""}>${esc(s.text)}</span>`;
  }
  function promptHtml(p, ok = !0) {
    return p.style === "simple" ? `<span>${esc(p.user)}@${esc(p.host)} ${esc(p.dir)} % </span>` : p.style === "custom" ? (p.spans || []).map(span).join("") : `<span class="b" style="color:${ok ? COLORS2.green : COLORS2.red}">\u279C  </span><span class="b" style="color:${COLORS2.cyan}">${esc(p.dir)}</span> ${p.branch ? `<span class="b" style="color:${COLORS2.blue}">git:(</span><span class="b" style="color:${COLORS2.red}">${esc(p.branch)}</span><span class="b" style="color:${COLORS2.blue}">)</span> ${p.dirty ? `<span class="b" style="color:${COLORS2.yellow}">\u2717</span> ` : ""}` : ""}`;
  }
  var CCX = {
    user: (l) => `<div class="ln cc-user"><span style="color:${COLORS2["cc-gray"]}">\u276F</span> <span style="color:#fff">${esc(l.user)}</span></div>`,
    tool: (l) => `<div class="ln"><span style="color:${col(l.state === "err" ? "cc-err" : l.state === "run" ? "cc-gray" : "cc-ok")}">\u23FA</span> <span class="b">${esc(l.tool)}</span>${l.arg != null ? `(${esc(l.arg)})` : ""}</div>`,
    result: (l) => [].concat(l.result).map((t, i) => `<div class="ln h5"><span style="color:${COLORS2["cc-gray"]}">${i ? "     " : "  \u23BF  "}</span>${typeof t == "string" ? `<span style="color:${col(l.color || "cc-gray")}">${esc(t)}</span>` : span(t)}</div>`).join(""),
    ai: (l) => String(l.ai).split(`
`).map((t, i) => `<div class="ln h2">${i ? "  " : '<span style="color:#fff">\u23FA</span> '}${esc(t).replace(/`([^`]+)`/g, `<span style="color:${COLORS2["cc-accept"]}">$1</span>`).replace(/\*\*([^*]+)\*\*/g, '<span class="b">$1</span>')}</div>`).join(""),
    spin: (l) => `<div class="ln"><span class="cc-star" style="color:${COLORS2["cc-orange"]}">\u273B</span> <span style="color:${COLORS2["cc-orange"]}">${esc(l.spin)}</span> <span style="color:${COLORS2["cc-gray"]}">(${esc(l.hint || "esc to interrupt")})</span></div>`
  };
  function line(l, d) {
    if (l == null || l === "") return '<div class="ln"> </div>';
    if (typeof l == "string") return `<div class="ln">${esc(l)}</div>`;
    if (l.prompt) return `<div class="ln">${promptHtml({ ...d.prompt, ...l.at || {} }, l.ok !== !1)}<span>${esc(l.cmd || "")}</span></div>`;
    for (let k of Object.keys(CCX)) if (k in l) return CCX[k](l);
    return l.html ? `<div class="ln">${l.html}</div>` : l.spans ? `<div class="ln">${l.spans.map(span).join("") || " "}</div>` : `<div class="ln">${span({ ...l, text: l.text || " " })}</div>`;
  }
  function shell(d) {
    let live = d.busy ? `<div class="ln">${d.cursor ? '<span class="it-cur"></span>' : ""}</div>` : `<div class="ln">${promptHtml(d.prompt, d.lastExit === 0)}<span class="it-in" data-sk="input" data-sk-bind="draft" data-placeholder="">${esc(d.draft)}</span>${d.cursor ? '<span class="it-cur"></span>' : ""}</div>`;
    return `<div class="it-scr" data-sk="screen" data-sk-scroll="bottom"><div class="it-lines">${d.lines.map((l) => line(l, d)).join("")}${live}</div></div>`;
  }
  var PERM = {
    auto: ["cc-auto", "\u23F5\u23F5 auto mode on", " (shift+tab to cycle) \xB7 \u2190 for agents"],
    accept: ["cc-accept", "\u23F5\u23F5 accept edits on", " (shift+tab to cycle) \xB7 \u2190 for agents"],
    plan: ["cc-plan", "\u23F8 plan mode on", " (shift+tab to cycle) \xB7 \u2190 for agents"],
    manual: ["cc-gray", "\u23F8 manual mode on", " \xB7 ? for shortcuts \xB7 \u2190 for agents"]
  };
  function claudeCode(d) {
    let c = d.cc, L = (h) => `<div class="ln">${h}</div>`, g = (t) => `<span style="color:${COLORS2["cc-gray"]}">${esc(t)}</span>`, lg = (t) => `<span style="color:${COLORS2["cc-logo"]}">${t}</span>`, blk = (t) => `<span style="background:#000">${t}</span>`, head = L(`${lg(" \u2590" + blk("\u259B\u2588\u2588\u2588\u259B\u2588"))}   <span class="b">Claude Code</span> ${g("v" + c.version)}`) + L(`${lg("\u259D\u259C" + blk("\u2588\u2588\u2588\u2588\u2588") + "\u2588\u2580")}  ${g(`${c.model} with ${c.effort} effort \xB7 ${c.billing}`)}`) + L(`${lg(" \u259D\u259D   \u259D\u259D ")}  ${g(c.cwd)}`), body = c.lines.map((l) => line(l, d)).join("") + (c.spinner ? `${CCX.spin({ spin: c.spinner.text || "Thinking\u2026", hint: c.spinner.hint })}` : ""), [pc, pl, rest] = PERM[c.permMode] || PERM.auto, rule = `<div class="ln cc-rule">${"\u2500".repeat(400)}</div>`;
    return `<div class="it-cc">
    <div class="it-scr" data-sk="screen" data-sk-scroll="bottom"><div class="it-lines">${L(" ")}${head}${L(" ")}${body}</div></div>
    <div class="cc-bot">${L(" ")}<div class="ln cc-eff">${g(`\u25D0 ${c.effort} \xB7 /effort`)}</div>${rule}
      <div class="ln"><span>\u276F </span><span class="cc-inw"><span class="it-in cc-in" data-sk="input" data-sk-bind="draft" data-placeholder="${esc(c.placeholder)}">${esc(d.draft)}</span>${d.cursor ? '<span class="it-cur"></span>' : ""}</span></div>
      ${rule}${L(`  <span style="color:${col(pc)}">${esc(pl)}</span>${g(rest)}`)}</div></div>`;
  }
  function render5(d) {
    let tabs = d.tabs && d.tabs.length ? `<div class="it-tabs">${d.tabs.map((t, i) => `<div class="it-tab${i === d.activeTab ? " on" : ""}" data-sk="tab.${i}"><span class="x">\xD7</span><span class="t">${esc(t)}</span><span class="k">\u2318${i + 1}</span></div>`).join("")}</div>` : "";
    return glyphs(`<div class="it${d.blink ? " blink" : ""}" style="--it-bg:${col(d.bg)};--it-fg:${col(d.fg)};--it-fs:${d.fontSize}px"><div class="it-tb">${lights()}<span class="it-title" data-sk="title">${esc(d.title)}</span></div>${tabs}
    <div class="it-body ${d.mode === "claude-code" ? "cc" : ""}">${d.mode === "claude-code" ? claudeCode(d) : shell(d)}</div></div>`);
  }
  var toLines = (o) => o == null ? [] : typeof o == "string" ? o.split(`
`) : [].concat(o), target = (d) => d.mode === "claude-code" ? d.cc.lines : d.lines;
  async function printLines(ctx, lines2, delayMs) {
    let d = ctx.data;
    for (let l of toLines(lines2)) {
      let wait = l && typeof l == "object" && l.wait != null ? l.wait : delayMs;
      wait && await ctx.sleep(wait), target(d).push(l), ctx.rerender();
    }
  }
  var actions5 = {
    /** Run the typed command: draft → prompt line, print output (string or line objects) with delayMs per line, then a new prompt.
     *  args: {output, delayMs=40, exit=0, cmd, mode} — mode:"claude-code" launches the Claude Code screen instead of a new prompt. */
    async run(ctx, { output, delayMs = 40, exit = 0, cmd, mode } = {}) {
      let d = ctx.data;
      d.lines.push({ prompt: !0, cmd: cmd ?? d.draft, ok: d.lastExit === 0, at: { dir: d.prompt.dir, branch: d.prompt.branch, dirty: d.prompt.dirty } }), d.draft = "", d.busy = !0, ctx.rerender(), await printLines(ctx, output, delayMs), mode && (await ctx.sleep(delayMs), d.mode = mode), d.lastExit = exit, d.busy = !1, ctx.rerender();
    },
    /** Append lines (to the shell, or to the Claude Code transcript in claude-code mode). args: {lines, delayMs=0} */
    async print(ctx, { lines: lines2, delayMs = 0 } = {}) {
      await printLines(ctx, lines2, delayMs);
    },
    async clear(ctx) {
      target(ctx.data).length = 0, ctx.rerender();
    },
    /** Claude Code: submit the draft as a user message (grey bar), optionally start the spinner. args: {think=true, text} */
    async send(ctx, { think = !0, text } = {}) {
      let d = ctx.data, msg = text ?? d.draft;
      msg && (d.cc.lines.push({ user: msg }, ""), d.draft = "", think && (d.cc.spinner = { text: typeof think == "string" ? think : "Thinking\u2026" }), ctx.rerender());
    },
    /** Claude Code: spinner on/off. args: {on=true, text, hint} */
    async think(ctx, { on = !0, text, hint } = {}) {
      ctx.data.cc.spinner = on ? { text: text || "Thinking\u2026", hint } : null, ctx.rerender();
    },
    /** Claude Code: tool call. Shows a running row, then the result. args: {name, arg, result, ms=800, state="ok"|"err"} */
    async tool(ctx, { name, arg, result, ms = 800, state = "ok" } = {}) {
      let d = ctx.data, row2 = { tool: name, arg, state: "run" };
      d.cc.lines.push(row2), ctx.rerender(), await ctx.sleep(ms), row2.state = state, result != null && d.cc.lines.push({ result, color: state === "err" ? "cc-err" : void 0 }), d.cc.lines.push(""), ctx.rerender();
    },
    /** Claude Code: assistant reply, streamed word by word; stops the spinner. args: {text, wps=14} */
    async reply(ctx, { text = "", wps = 14 } = {}) {
      let d = ctx.data;
      d.cc.spinner = null;
      let row2 = { ai: "" };
      d.cc.lines.push(row2);
      let words = String(text).split(/(\s+)/);
      for (let i = 0; i < words.length; i += 2)
        row2.ai += words[i] + (words[i + 1] || ""), ctx.rerender(), await ctx.sleep(1e3 / wps);
      d.cc.lines.push(""), ctx.rerender();
    },
    async set(ctx, args) {
      let d = ctx.data, { cc, ...rest } = args;
      Object.assign(d, rest), cc && Object.assign(d.cc, cc), ctx.rerender();
    }
  }, screens5 = {
    shell: {
      status: "inferred",
      reference: null,
      note: 'iTerm2 3.5 window from memory (Regular theme title bar, tab bar, "Dark Background" colours, oh-my-zsh robbyrussell prompt). Needs a screenshot of the real app.',
      example: { lines: [{ prompt: !0, cmd: "git status" }, "On branch main", "Your branch is up to date with 'origin/main'.", "", "nothing to commit, working tree clean"] }
    },
    "claude-code": {
      status: "partial",
      reference: "reference/iterm/README.md",
      note: 'Header logo, prompt rules, "\u276F" input, effort hint, permission-mode footer and submitted-prompt bar copied from real Claude Code v2.1.330 terminal captures (glyphs + xterm-256 colours). Tool rows (\u23FA/\u23BF), spinner and replies are replicas; iTerm window chrome is inferred.',
      example: { mode: "claude-code", cc: { lines: [{ user: "run the tests" }, "", { tool: "Bash", arg: "npm test" }, { result: "42 passed, 0 failed" }, "", { ai: "All 42 tests pass." }] } }
    }
  };
  registerApp("iterm", { label: "iTerm2", dockIcon: "iterm", menus: ["Shell", "Edit", "View", "Session", "Scripts", "Profiles", "Toolbelt", "Window", "Help"], defaults: defaults5, render: render5, actions: actions5, screens: screens5, size: [1200, 760] });

  // src/platforms/gmail.js
  var I = {
    menu: "M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z",
    search: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
    tune: "M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z",
    help: "M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z",
    gear: "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.030.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z",
    apps: "M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z",
    pencil: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM5.92 19H5v-.92l9.06-9.06.92.92L5.92 19zM20.71 5.63l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83a1 1 0 0 0 0-1.41z",
    inbox: "M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2zm0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19v10z",
    star: "M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z",
    starOn: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z",
    clock: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",
    send: "M4.01 6.03l7.51 3.22-7.52-1 .01-2.22m7.5 8.72L4 17.97v-2.22l7.51-1M2.01 3L2 10l15 2-15 2 .01 7L23 12 2.01 3z",
    draft: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z",
    down: "M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z",
    caret: "M7 10l5 5 5-5z",
    left: "M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z",
    right: "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
    back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
    refresh: "M17.65 6.35A7.96 7.96 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
    vdots: "M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z",
    reply: "M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z",
    replyAll: "M7 8V5l-7 7 7 7v-3l-4-4 4-4zm6 1V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z",
    forward: "M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z",
    close: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
    label: "M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16zM16 17H5V7h11l3.55 5L16 17z",
    archive: "M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM6.24 5h11.52l.81.97H5.44l.8-.97zM5 19V8h14v11H5zm8.45-9h-2.9v3H8l4 4 4-4h-2.55z",
    report: "M15.73 3H8.27L3 8.27v7.46L8.27 21h7.46L21 15.73V8.27L15.73 3zM19 14.9L14.9 19H9.1L5 14.9V9.1L9.1 5h5.8L19 9.1v5.8zM11 7h2v7h-2zm0 8h2v2h-2z",
    trash: "M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7z",
    mail: "M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z",
    tag: "M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42zM13 20.01L4 11V4h7v-.01l9 9-7 7.02zM6.5 5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3z",
    people: "M16.5 13c-1.2 0-3.07.34-4.5 1-1.43-.67-3.3-1-4.5-1C5.33 13 1 14.08 1 16.25V19h22v-2.75c0-2.17-4.33-3.25-6.5-3.25zm-4 4.5h-10v-1.25c0-.54 2.56-1.75 5-1.75s5 1.21 5 1.75v1.25zm9 0H14v-1.25c0-.46-.2-.86-.52-1.22.88-.3 1.96-.53 3.02-.53 2.44 0 5 1.21 5 1.75v1.25zM7.5 12c1.93 0 3.5-1.57 3.5-3.5S9.43 5 7.5 5 4 6.57 4 8.5 5.57 12 7.5 12zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 5.5c1.930 0 3.5-1.57 3.5-3.5S18.43 5 16.5 5 13 6.57 13 8.5s1.57 3.5 3.5 3.5zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z",
    box: "M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z",
    plus: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
    minimize: "M6 19h12v2H6z",
    expand: "M21 11V3h-8l3.29 3.29-10 10L3 13v8h8l-3.29-3.29 10-10z",
    fmt: "M5 17v2h14v-2H5zm4.5-4.2h5l.9 2.2h2.1L12.75 4h-1.5L6.5 15h2.1l.9-2.2zM12 5.98L13.87 11h-3.74L12 5.98z",
    clip: "M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5a2.5 2.5 0 0 1 5 0v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5a2.5 2.5 0 0 0 5 0V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z",
    link: "M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z",
    smile: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z",
    image: "M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4.86 8.86l-3 3.87L9 13.14 6 17h12l-3.86-5.14z",
    lock: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z",
    drive: "M7.71 3.5L1.15 15l3.43 6 6.56-11.5zM9.73 15L6.3 21h13.12l3.43-6zm12.42-1L15.58 2.5H8.73l6.57 11.5z",
    print: "M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z",
    ext: "M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.830 1.41 1.41L19 6.41V10h2V3h-7z",
    spark: "M12 2c.4 5.4 4.6 9.6 10 10-5.4.4-9.6 4.6-10 10-.4-5.4-4.6-9.6-10-10 5.4-.4 9.6-4.6 10-10z"
  }, mi = (n, s = 20, cls = "") => `<svg class="gm-i ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="${I[n]}"/></svg>`, COLORS3 = ["#1a73e8", "#e8710a", "#188038", "#a142f4", "#d93025", "#12b5cb", "#e52592", "#5f6368"], colorOf = (n) => COLORS3[[...String(n)].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS3.length], avatar3 = (name, size = 40, color) => `<span class="gm-av" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.42)}px;background:${color || colorOf(name)}">${esc(initials(name).slice(0, 1))}</span>`, LOGO = '<svg width="30" height="23" viewBox="0 -1 30 24"><path fill="#4285f4" d="M2 23h5V10L0 4.8V21a2 2 0 0 0 2 2z"/><path fill="#34a853" d="M23 23h5a2 2 0 0 0 2-2V4.8L23 10z"/><path fill="#fbbc04" d="M23 1.5V10l7-5.2V3.2C30 .9 27.4-.4 25.6 1z"/><path fill="#ea4335" d="M7 10V1.5l8 6 8-6V10l-8 6z"/><path fill="#c5221f" d="M0 3.2v1.6L7 10V1.5L4.4-.4C2.6-1.7 0-.4 0 3.2z"/></svg>', defaults6 = {
    view: "inbox",
    // inbox | email
    tab: "primary",
    // primary | promotions | social
    open: 0,
    // index of the open email (view 'email')
    user: { name: "Alex Morgan", email: "alex.morgan@example.com" },
    total: "1,284",
    emails: [
      { from: "Priya Nair", email: "priya.nair@example.com", subject: "Q4 launch checklist", snippet: "Hi Alex, attached is the final checklist for the launch. Could you review the timeline section before Friday?", date: "10:42 AM", unread: !0, body: `Hi Alex,

Attached is the final checklist for the Q4 launch. Could you review the timeline section before Friday? The only open item is the press kit.

Thanks,
Priya` },
      { from: "Dev Patel", email: "dev.patel@example.com", subject: "Re: Design review notes", snippet: "Thanks! I moved the review to Thursday at 3 pm so everyone can join.", date: "9:15 AM", unread: !0, body: `Thanks! I moved the review to Thursday at 3 pm so everyone can join.

Dev` },
      { from: "Maria Lopez", email: "maria.lopez@example.com", subject: "Lunch on Thursday?", snippet: "There is a new ramen place near the office. 12:30 works for me if you are free.", date: "8:03 AM", starred: !0 },
      { from: "Northwind Billing", email: "billing@northwind.example", subject: "Your invoice #4821 is ready", snippet: "Your monthly invoice is now available. Amount due: $240.00. No action is needed if autopay is on.", date: "Nov 30" },
      { from: "Sam Okafor", email: "sam.okafor@example.com", subject: "Offsite photos", snippet: "Uploaded everything to the shared folder. The sunset ones came out great.", date: "Nov 30" },
      { from: "Jordan Lee", email: "jordan.lee@example.com", subject: "Contract draft v2", snippet: "Here is the updated draft with the changes from Monday. Legal signed off on section 4.", date: "Nov 29" },
      { from: "Figment Weekly", email: "digest@figment.example", subject: "Your weekly digest", snippet: "5 stories picked for you: the state of web design, a guide to calm interfaces and more.", date: "Nov 28" },
      { from: "Chen Wei", email: "chen.wei@example.com", subject: "Re: Hiring plan", snippet: "Agreed on two roles for Q1. I will draft the job posts this week.", date: "Nov 27" },
      { from: "Lena Fischer", email: "lena.fischer@example.com", subject: "Workshop agenda", snippet: "Sharing the agenda for next Tuesday. Let me know if we should add a break after the demo.", date: "Nov 26" },
      { from: "Acme Travel", email: "trips@acme-travel.example", subject: "Your trip to Lisbon is confirmed", snippet: "Booking reference K7Q2MX. Check-in opens 24 hours before departure.", date: "Nov 25" },
      { from: "Omar Haddad", email: "omar.haddad@example.com", subject: "Quick question about the API", snippet: "Is the rate limit per key or per account? Asking for the integration doc.", date: "Nov 24" },
      { from: "Ruth Mensah", email: "ruth.mensah@example.com", subject: "Book club: December pick", snippet: "We voted and the winner is the space opera. See you on the 18th!", date: "Nov 22" },
      { from: "Tom Becker", email: "tom.becker@example.com", subject: "Re: Budget sync", snippet: "Numbers look good. One question on the cloud line item, can we talk tomorrow?", date: "Nov 21" },
      { from: "Ana Souza", email: "ana.souza@example.com", subject: "Thank you!", snippet: "Thanks for the warm welcome this week. Looking forward to working together.", date: "Nov 20" }
    ],
    labels: ["Clients", "Receipts", "Travel"],
    counts: { drafts: 2, promotions: "4 new", social: "" },
    compose: null,
    // {to, subject, body} shows the New Message dialog
    reply: null,
    // {body} shows the inline reply box in the open email
    toast: null
    // {text, undo} bottom-left snackbar
  }, unreadCount = (d) => (d.emails || []).filter((e) => e.unread).length, BAR = ["fmt", "clip", "link", "smile", "drive", "image", "lock", "pencil", "vdots"];
  function header(d) {
    return `<header class="gm-top">
    <span class="gm-ib" data-sk="menu">${mi("menu", 24)}</span>
    <span class="gm-logo">${LOGO}<b>Gmail</b></span>
    <div class="gm-search" data-sk="search"><span class="gm-ib">${mi("search", 24)}</span><span class="gm-sq" data-sk-bind="search" data-placeholder="Search mail">${esc(d.search || "")}</span><span class="gm-ib">${mi("tune", 24)}</span></div>
    <span class="gm-sp"></span>
    <span class="gm-ib">${mi("help", 24)}</span><span class="gm-ib" data-sk="settings">${mi("gear", 24)}</span><span class="gm-ib gm-gem">${mi("spark", 22)}</span><span class="gm-ib">${mi("apps", 24)}</span>
    <span class="gm-me" data-sk="account">${avatar3(d.user.name, 32, "#7b61ff")}</span>
  </header>`;
  }
  function nav(d) {
    let n = unreadCount(d), items = [["inbox", "inbox", "Inbox", n ? n.toLocaleString("en-US") : ""], ["starred", "star", "Starred"], ["snoozed", "clock", "Snoozed"], ["sent", "send", "Sent"], ["drafts", "draft", "Drafts", d.counts?.drafts || ""], ["more", "down", "More"]], active = d.folder || "inbox";
    return `<nav class="gm-nav">
    <div class="gm-compose" data-sk="compose">${mi("pencil", 24)}<span>Compose</span></div>
    ${items.map(([k, i, label, c]) => `<div class="gm-ni${k === active ? " on" : ""}${k === "inbox" && c ? " b" : ""}" data-sk="nav.${k}">${mi(i, 20)}<span>${label}</span><em>${esc(c ?? "")}</em></div>`).join("")}
    <div class="gm-lh"><span>Labels</span><span class="gm-ib sm">${mi("plus", 20)}</span></div>
    ${(d.labels || []).map((l) => `<div class="gm-ni" data-sk="label.${esc(l)}">${mi("label", 20)}<span>${esc(l)}</span><em></em></div>`).join("")}
  </nav>`;
  }
  function row(e, i) {
    return `<div class="gm-row${e.unread ? " un" : ""}${e.fresh ? " fresh" : ""}" data-sk="email.${i}">
    <span class="gm-cb">${mi("box", 20)}</span><span class="gm-st${e.starred ? " on" : ""}" data-sk="star.${i}">${mi(e.starred ? "starOn" : "star", 20)}</span>
    <span class="gm-from">${esc(e.from)}${e.replies?.length ? `, me <small>${e.replies.length + 1}</small>` : ""}</span>
    <span class="gm-sub"><b>${esc(e.subject)}</b><span> - ${esc(e.snippet || "")}</span></span>
    <span class="gm-date">${esc(e.date || "")}</span></div>`;
  }
  function inbox(d) {
    let tabs = [["primary", "inbox", "Primary"], ["promotions", "tag", "Promotions", d.counts?.promotions], ["social", "people", "Social", d.counts?.social]], n = (d.emails || []).length;
    return `<div class="gm-tool"><span class="gm-ib sm cbx">${mi("box", 20)}${mi("caret", 18)}</span><span class="gm-ib sm" data-sk="refresh">${mi("refresh", 20)}</span><span class="gm-ib sm">${mi("vdots", 20)}</span>
      <span class="gm-sp"></span><span class="gm-pg">1\u2013${Math.min(50, n)} of ${esc(d.total || n)}</span><span class="gm-ib sm dim">${mi("left", 20)}</span><span class="gm-ib sm">${mi("right", 20)}</span></div>
    <div class="gm-tabs">${tabs.map(([k, i, label, c]) => `<div class="gm-tab${(d.tab || "primary") === k ? " on" : ""}" data-sk="tab.${k}">${mi(i, 20)}<span>${label}</span>${c ? `<em class="${k}">${esc(c)}</em>` : ""}</div>`).join("")}</div>
    <div class="gm-list" data-sk="list">${(d.emails || []).map(row).join("")}</div>`;
  }
  function message2(m, me, i) {
    let fromMe = m.from === "me", name = fromMe ? me.name : m.from, addr = fromMe ? me.email : m.email;
    return `<div class="gm-msg" data-sk="message.${i}">${avatar3(name, 40, fromMe ? "#7b61ff" : void 0)}<div class="gm-mb">
    <div class="gm-mh"><b>${esc(name)}</b>${addr ? `<span class="gm-addr">&lt;${esc(addr)}&gt;</span>` : ""}<span class="gm-sp"></span><span class="gm-md">${esc(m.date || "")}</span><span class="gm-ib sm">${mi("star", 20)}</span><span class="gm-ib sm">${mi("smile", 20)}</span><span class="gm-ib sm">${mi("reply", 20)}</span><span class="gm-ib sm">${mi("vdots", 20)}</span></div>
    <div class="gm-to">to ${esc(m.to || "me")} ${mi("caret", 16)}</div>
    <div class="gm-body">${esc(m.body || m.snippet || "").replace(/\n/g, "<br>")}</div></div></div>`;
  }
  function email(d) {
    let e = (d.emails || [])[d.open] || { subject: "", from: "" }, msgs = [{ from: e.from, email: e.email, date: e.date, body: e.body || e.snippet }, ...e.replies || []], rp = d.reply;
    return `<div class="gm-tool"><span class="gm-ib sm" data-sk="back">${mi("back", 20)}</span><span class="gm-gap"></span><span class="gm-ib sm">${mi("archive", 20)}</span><span class="gm-ib sm">${mi("report", 20)}</span><span class="gm-ib sm">${mi("trash", 20)}</span><span class="gm-div"></span><span class="gm-ib sm">${mi("mail", 20)}</span><span class="gm-ib sm">${mi("clock", 20)}</span><span class="gm-ib sm">${mi("vdots", 20)}</span>
      <span class="gm-sp"></span><span class="gm-pg">${(d.open || 0) + 1} of ${esc(d.total || (d.emails || []).length)}</span><span class="gm-ib sm">${mi("left", 20)}</span><span class="gm-ib sm">${mi("right", 20)}</span></div>
    <div class="gm-thread" data-sk="thread" data-sk-scroll="bottom">
      <div class="gm-subj"><h2>${esc(e.subject)}</h2><span class="gm-chip">Inbox<i>${mi("close", 12)}</i></span><span class="gm-sp"></span><span class="gm-ib sm">${mi("print", 20)}</span><span class="gm-ib sm">${mi("ext", 20)}</span></div>
      ${msgs.map((m, i) => message2(m, d.user, i)).join("")}
      ${rp ? `<div class="gm-reply">${avatar3(d.user.name, 40, "#7b61ff")}<div class="gm-rbox"><div class="gm-rto">${mi("reply", 18)}${mi("caret", 16)}<span class="gm-pill">${esc(e.from)}</span></div>
          <div class="gm-rbody" data-sk="reply.body" data-sk-bind="reply.body" data-placeholder="">${esc(rp.body || "")}</div>
          <div class="gm-cbar"><span class="gm-send" data-sk="send"><span>Send</span><i>${mi("caret", 18)}</i></span>${BAR.map((x) => `<span class="gm-ib sm">${mi(x, 20)}</span>`).join("")}<span class="gm-sp"></span><span class="gm-ib sm" data-sk="reply.discard">${mi("trash", 20)}</span></div></div></div>` : `<div class="gm-acts"><span class="gm-ob" data-sk="reply">${mi("reply", 18)}Reply</span><span class="gm-ob" data-sk="replyAll">${mi("replyAll", 18)}Reply all</span><span class="gm-ob" data-sk="forward">${mi("forward", 18)}Forward</span><span class="gm-ob ic">${mi("smile", 18)}</span></div>`}
    </div>`;
  }
  function compose(c) {
    return `<div class="gm-cw" data-sk="composer"><div class="gm-ch"><span>${esc(c.subject || c.title || "New Message")}</span><span class="gm-sp"></span>${mi("minimize", 16)}${mi("expand", 15)}<span data-sk="compose.close">${mi("close", 18)}</span></div>
    <div class="gm-cf"><span class="gm-cl">To</span><span class="gm-cv" data-sk="compose.to" data-sk-bind="compose.to" data-placeholder="">${esc(c.to || "")}</span><span class="gm-cc">Cc Bcc</span></div>
    <div class="gm-cf"><span class="gm-cv" data-sk="compose.subject" data-sk-bind="compose.subject" data-placeholder="Subject">${esc(c.subject || "")}</span></div>
    <div class="gm-cbody" data-sk="compose.body" data-sk-bind="compose.body" data-placeholder="">${esc(c.body || "")}</div>
    <div class="gm-cbar"><span class="gm-send" data-sk="send"><span>Send</span><i>${mi("caret", 18)}</i></span>${BAR.map((x) => `<span class="gm-ib sm">${mi(x, 20)}</span>`).join("")}<span class="gm-sp"></span><span class="gm-ib sm" data-sk="compose.discard">${mi("trash", 20)}</span></div></div>`;
  }
  function rail() {
    let app = (bg, glyph) => `<span class="gm-ra" style="background:${bg}">${glyph}</span>`;
    return `<aside class="gm-rail">${app("#1a73e8", "<b>31</b>")}${app("#fbbc04", mi("spark", 14))}${app("#1a73e8", '<i class="gm-chk"></i>')}${app("#1a73e8", mi("people", 14))}<span class="gm-rd"></span><span class="gm-ib sm">${mi("plus", 20)}</span></aside>`;
  }
  function render6(d) {
    let t = d.toast;
    return `<div class="gm">${header(d)}<div class="gm-mid">${nav(d)}<main class="gm-main">${d.view === "email" ? email(d) : inbox(d)}</main>${rail()}</div>
    ${d.compose ? compose(d.compose) : ""}
    ${t ? `<div class="gm-toast" data-sk="toast"><span>${esc(t.text || t)}</span>${t.undo ? "<a>Undo</a><a>View message</a>" : ""}<i>${mi("close", 18)}</i></div>` : ""}</div>`;
  }
  var actions6 = {
    /** Open an email from the list (marks it read). args: {index} */
    async openEmail(ctx, { index = 0 } = {}) {
      let d = ctx.data;
      d.open = index, d.view = "email", d.reply = null, d.emails[index] && (d.emails[index].unread = !1), ctx.rerender();
    },
    /** Back to the inbox list. */
    async back(ctx) {
      let d = ctx.data;
      d.view = "inbox", d.reply = null, ctx.rerender();
    },
    /** Open the New Message dialog. args: {to, subject, body}; then type into compose.to / compose.subject / compose.body */
    async compose(ctx, { to = "", subject = "", body = "" } = {}) {
      ctx.data.compose = { to, subject, body }, ctx.rerender();
    },
    /** Open the inline reply box under the open email; then type into "reply.body". */
    async reply(ctx, { body = "" } = {}) {
      ctx.data.reply = { body }, ctx.rerender();
    },
    /** Send the compose dialog (or the inline reply). Snackbar "Sending…" then "Message sent". args: {hideAfter ms, date} */
    async send(ctx, { hideAfter = 0, date = "now" } = {}) {
      let d = ctx.data;
      if (d.reply && d.view === "email") {
        let e = d.emails[d.open];
        (e.replies ||= []).push({ from: "me", to: e.from, date, body: d.reply.body }), d.reply = null;
      } else if (d.compose) d.compose = null;
      else return;
      d.toast = { text: "Sending\u2026" }, ctx.rerender(), await ctx.sleep(700), d.toast = { text: "Message sent", undo: !0 }, ctx.rerender(), hideAfter && (await ctx.sleep(hideAfter), d.toast = null, ctx.rerender());
    },
    /** A new email arrives at the top of the list (unread, slides in). args: {from, email, subject, snippet, body, date} */
    async receive(ctx, { from = "Priya Nair", email: email2 = "", subject = "", snippet = "", body = "", date = "now" } = {}) {
      let d = ctx.data, e = { from, email: email2, subject, snippet: snippet || body, body: body || snippet, date, unread: !0, fresh: !0 };
      d.emails.unshift(e), d.view === "email" && (d.open = (d.open || 0) + 1), ctx.rerender(), await ctx.sleep(900), e.fresh = !1, ctx.rerender();
    },
    /** Close the compose dialog / reply box without sending. */
    async discard(ctx) {
      ctx.data.compose = null, ctx.data.reply = null, ctx.rerender();
    },
    /** Show or hide the snackbar. args: {text} (no text = hide) */
    async toast(ctx, { text = null } = {}) {
      ctx.data.toast = text ? { text } : null, ctx.rerender();
    },
    async set(ctx, args) {
      Object.assign(ctx.data, args), ctx.rerender();
    }
  }, NOTE = "Built from memory of the 2024+ Material 3 Gmail web UI. Needs a real screenshot (reference/gmail/) to be trusted.", screens6 = {
    inbox: { status: "inferred", reference: null, note: NOTE, example: {} },
    email: { status: "inferred", reference: null, note: NOTE + " Thread view (subject, sender, body, Reply/Forward).", example: { view: "email", open: 0 } },
    reply: { status: "inferred", reference: null, note: NOTE + " Inline reply box.", example: { view: "email", open: 0, reply: { body: "Looks good, I will send comments by Thursday." } } },
    compose: { status: "inferred", reference: null, note: NOTE + " New Message dialog, bottom right.", example: { compose: { to: "priya.nair@example.com", subject: "Launch timeline", body: `Hi Priya,

The timeline looks good to me.

Alex` } } },
    sent: { status: "inferred", reference: null, note: NOTE + ' "Message sent" snackbar.', example: { toast: { text: "Message sent", undo: !0 } } }
  };
  registerApp("gmail", {
    label: "Gmail",
    dockIcon: "chrome",
    menus: ["File", "Edit", "View", "History", "Bookmarks", "Profiles", "Tab", "Window", "Help"],
    defaults: defaults6,
    render: render6,
    actions: actions6,
    screens: screens6,
    size: [1440, 860]
  });

  // src/platforms/google-calendar.js
  var I2 = {
    menu: "M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z",
    search: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
    help: "M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z",
    gear: "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z",
    apps: "M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z",
    left: "M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z",
    right: "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
    caret: "M7 10l5 5 5-5z",
    up: "M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z",
    plus: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
    close: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
    pencil: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM5.92 19H5v-.92l9.06-9.06.92.92L5.92 19zM20.71 5.63l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83a1 1 0 0 0 0-1.41z",
    trash: "M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7z",
    mail: "M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z",
    vdots: "M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z",
    clock: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",
    people: "M16.5 13c-1.2 0-3.07.34-4.5 1-1.43-.67-3.3-1-4.5-1C5.33 13 1 14.08 1 16.25V19h22v-2.75c0-2.17-4.33-3.25-6.5-3.25zm-4 4.5h-10v-1.25c0-.54 2.56-1.75 5-1.75s5 1.21 5 1.75v1.25zm9 0H14v-1.25c0-.46-.2-.86-.52-1.22.88-.3 1.96-.53 3.02-.53 2.44 0 5 1.21 5 1.75v1.25zM7.5 12c1.93 0 3.5-1.57 3.5-3.5S9.43 5 7.5 5 4 6.57 4 8.5 5.57 12 7.5 12zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 5.5c1.93 0 3.5-1.57 3.5-3.5S18.43 5 16.5 5 13 6.57 13 8.5s1.57 3.5 3.5 3.5zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z",
    video: "M15 8v8H5V8h10m1-2H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4V7c0-.55-.45-1-1-1z",
    pin: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zM7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 2.88-2.88 7.19-5 9.88C9.92 16.21 7 11.85 7 9zm5-2.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
    notes: "M14 17H4v2h10v-2zm6-8H4v2h16V9zM4 15h16v-2H4v2zM4 5v2h16V5H4z",
    event: "M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z",
    check: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-5.83l6.59-6.59L18 9l-8 8-4-4 1.41-1.41L10 14.17z",
    bell: "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z",
    drag: "M20 9H4v2h16V9zM4 15h16v-2H4v2z",
    spark: "M12 2c.4 5.4 4.6 9.6 10 10-5.4.4-9.6 4.6-10 10-.4-5.4-4.6-9.6-10-10 5.4-.4 9.6-4.6 10-10z"
  }, mi2 = (n, s = 20, cls = "") => `<svg class="gc-i ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="${I2[n]}"/></svg>`, COLORS4 = { tomato: "#d50000", flamingo: "#e67c73", tangerine: "#f4511e", banana: "#f6bf26", sage: "#33b679", basil: "#0b8043", peacock: "#039be5", blueberry: "#3f51b5", lavender: "#7986cb", grape: "#8e24aa", graphite: "#616161" }, col2 = (c) => COLORS4[c] || c || COLORS4.peacock, light = (c) => ["banana", "#f6bf26"].includes(c), MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], DOW = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"], DOWL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], day0 = (s) => {
    let [y, m, d] = String(s).split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d));
  }, addDays = (dt, n) => new Date(dt.getTime() + n * 864e5), mins = (t) => {
    let [h, m = 0] = String(t).split(":").map(Number);
    return h * 60 + m;
  };
  function hm(t, ampm = !0) {
    let m = mins(t), h = Math.floor(m / 60) % 24, mm = m % 60, ap = h >= 12 ? "pm" : "am";
    return h = h % 12 || 12, `${h}${mm ? ":" + String(mm).padStart(2, "0") : ""}${ampm ? ap : ""}`;
  }
  var range = (a, b) => {
    let sameAp = mins(a) < 720 == mins(b) < 720;
    return `${hm(a, !sameAp)} \u2013 ${hm(b)}`;
  }, hmLong = (t) => {
    let m = mins(t), h = Math.floor(m / 60) % 24, ap = h >= 12 ? "pm" : "am";
    return h = h % 12 || 12, `${h}:${String(m % 60).padStart(2, "0")}${ap}`;
  }, LOGO2 = (n = 31) => `<svg width="40" height="40" viewBox="0 0 40 40"><rect x="4" y="4" width="32" height="32" rx="3" fill="#fff"/><path d="M28 4h5a3 3 0 0 1 3 3v21h-8z" fill="#1967d2"/><path d="M28 28h8l-8 8z" fill="#ea4335"/><path d="M4 28h24v8H7a3 3 0 0 1-3-3z" fill="#34a853"/><path d="M28 28v8h-0z" fill="#188038"/><path d="M4 7a3 3 0 0 1 3-3h21v4H4z" fill="#4285f4"/><path d="M4 8h4v20H4z" fill="#fbbc04"/><rect x="8" y="8" width="20" height="20" fill="#fff"/><text x="18" y="24" text-anchor="middle" font-family="Inter,Arial" font-weight="600" font-size="12" fill="#1a73e8">${n}</text></svg>`, defaults7 = {
    weekStart: "2026-12-06",
    // a Sunday
    today: "2026-12-08",
    title: "",
    // header month title; computed from the week when empty
    view: "Week",
    hours: [8, 19],
    // visible hour range (start, end)
    now: "10:20",
    // red current-time line on today's column ('' = hidden)
    tz: "GMT+00",
    user: { name: "Alex Morgan" },
    calendars: [{ name: "Alex Morgan", color: "#039be5" }, { name: "Birthdays", color: "#33b679" }, { name: "Tasks", color: "#3f51b5" }],
    other: [{ name: "Holidays in United Kingdom", color: "#0b8043" }],
    allDay: [{ title: "Release freeze", day: 3, span: 2, color: "basil" }],
    events: [
      { title: "Weekly planning", day: 1, start: "09:00", end: "10:00", color: "peacock", meet: !0, guests: ["Priya Nair", "Dev Patel"] },
      { title: "1:1 Dev / Alex", day: 1, start: "14:00", end: "14:30", color: "lavender" },
      { title: "Gym", day: 1, start: "18:00", end: "19:00", color: "sage" },
      { title: "Standup", day: 2, start: "09:30", end: "09:45", color: "peacock" },
      { title: "Design review", day: 2, start: "11:00", end: "12:00", color: "grape", meet: !0, location: "Room 4B", guests: ["Dev Patel", "Priya Nair", "Lena Fischer"], desc: "Walk through the new onboarding screens." },
      { title: "Lunch with Maria", day: 2, start: "12:30", end: "13:30", color: "sage", location: "Ramen Ichi" },
      { title: "Focus time", day: 2, start: "14:00", end: "16:00", color: "graphite" },
      { title: "Standup", day: 3, start: "09:30", end: "09:45", color: "peacock" },
      { title: "Q4 launch sync", day: 3, start: "10:00", end: "11:00", color: "tomato", meet: !0 },
      { title: "Customer call: Northwind", day: 3, start: "15:00", end: "16:00", color: "tangerine" },
      { title: "Standup", day: 4, start: "09:30", end: "09:45", color: "peacock" },
      { title: "Press kit review", day: 4, start: "10:00", end: "11:00", color: "banana" },
      { title: "Hiring sync", day: 4, start: "13:00", end: "13:45", color: "blueberry" },
      { title: "Standup", day: 5, start: "09:30", end: "09:45", color: "peacock" },
      { title: "Sprint demo", day: 5, start: "15:00", end: "16:00", color: "basil", meet: !0 },
      { title: "Team drinks", day: 5, start: "17:00", end: "18:30", color: "flamingo" },
      { title: "Farmers market", day: 6, start: "10:00", end: "11:30", color: "sage" }
    ],
    open: null,
    // index of the event whose details popover is shown
    draft: null
    // {title, day, start, end, color} quick create dialog
  };
  function header2(d, days) {
    let a = days[0], b = days[6], title = d.title || (a.getUTCMonth() === b.getUTCMonth() ? `${MONTHS[a.getUTCMonth()]} ${a.getUTCFullYear()}` : `${MONTHS[a.getUTCMonth()].slice(0, 3)} \u2013 ${MONTHS[b.getUTCMonth()].slice(0, 3)} ${b.getUTCFullYear()}`), t = day0(d.today);
    return `<header class="gc-top"><span class="gc-ib" data-sk="menu">${mi2("menu", 24)}</span>
    <span class="gc-logo">${LOGO2(t.getUTCDate())}<b>Calendar</b></span>
    <span class="gc-ob" data-sk="today">Today</span><span class="gc-ib sm" data-sk="prev">${mi2("left", 24)}</span><span class="gc-ib sm" data-sk="next">${mi2("right", 24)}</span>
    <h1 class="gc-title">${esc(title)}</h1><span class="gc-sp"></span>
    <span class="gc-ib">${mi2("search", 24)}</span><span class="gc-ib">${mi2("help", 24)}</span><span class="gc-ib">${mi2("gear", 24)}</span>
    <span class="gc-ob gc-view" data-sk="view">${esc(d.view)}${mi2("caret", 20)}</span>
    <span class="gc-seg"><span class="on">${mi2("event", 18)}</span><span>${mi2("check", 18)}</span></span>
    <span class="gc-ib">${mi2("apps", 24)}</span><span class="gc-av" style="background:#7b61ff">${esc(initials(d.user?.name || "A").slice(0, 1))}</span></header>`;
  }
  function mini(d, days) {
    let ref2 = days[3], y = ref2.getUTCFullYear(), m = ref2.getUTCMonth(), first = new Date(Date.UTC(y, m, 1)), start = addDays(first, -first.getUTCDay()), today = day0(d.today).getTime(), cells = "";
    for (let i = 0; i < 42; i++) {
      let dt = addDays(start, i), cls = [dt.getUTCMonth() !== m ? "o" : "", dt.getTime() === today ? "t" : ""].join(" ");
      cells += `<span class="${cls}">${dt.getUTCDate()}</span>`;
    }
    return `<div class="gc-mini"><div class="gc-mh"><b>${MONTHS[m]} ${y}</b><span class="gc-ib xs">${mi2("left", 18)}</span><span class="gc-ib xs">${mi2("right", 18)}</span></div>
    <div class="gc-mg">${["S", "M", "T", "W", "T", "F", "S"].map((x) => `<i>${x}</i>`).join("")}${cells}</div></div>`;
  }
  function side(d, days) {
    let cal = (c) => `<div class="gc-cal"><span class="gc-cb" style="background:${esc(c.color)}"><svg width="14" height="14" viewBox="0 0 24 24"><path fill="#fff" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></span>${esc(c.name)}</div>`;
    return `<aside class="gc-side"><div class="gc-create" data-sk="create"><span class="gc-plus">${mi2("plus", 24)}</span><span>Create</span>${mi2("caret", 20)}</div>
    ${mini(d, days)}
    <div class="gc-people">${mi2("people", 20)}<span>Search for people</span></div>
    <div class="gc-sh"><span>Booking pages</span>${mi2("plus", 20)}</div>
    <div class="gc-sh"><span>My calendars</span>${mi2("up", 20)}</div>${(d.calendars || []).map(cal).join("")}
    <div class="gc-sh"><span>Other calendars</span><span class="gc-two">${mi2("plus", 20)}${mi2("up", 20)}</span></div>${(d.other || []).map(cal).join("")}</aside>`;
  }
  function layout(events) {
    let out = events.map(() => ({ c: 0, n: 1 }));
    for (let day = 0; day < 7; day++) {
      let idx = events.map((e, i) => i).filter((i) => events[i].day === day).sort((a, b) => mins(events[a].start) - mins(events[b].start)), group = [], end = -1, flush = () => {
        let cols = [];
        for (let i of group) {
          let c = cols.findIndex((t) => t <= mins(events[i].start));
          c < 0 && (c = cols.length, cols.push(0)), cols[c] = mins(events[i].end), out[i].c = c;
        }
        for (let i of group) out[i].n = cols.length;
        group = [];
      };
      for (let i of idx)
        mins(events[i].start) >= end && (flush(), end = -1), group.push(i), end = Math.max(end, mins(events[i].end));
      flush();
    }
    return out;
  }
  function block(e, i, pos, h0, N, extra = "") {
    let s = mins(e.start), en = mins(e.end), dur = en - s, top2 = (s - h0 * 60) / (N * 60) * 100, h = dur / (N * 60) * 100, w = 100 / pos.n, c = col2(e.color), short = dur < 50;
    return `<div class="gc-ev${short ? " short" : ""}${light(e.color) ? " lt" : ""}${e.fresh ? " fresh" : ""}${extra}" data-sk="${i === "draft" ? "draft" : `event.${i}`}" style="top:${top2}%;height:calc(${h}% - 2px);left:calc(${pos.c * w}% + ${pos.c, 0}px);width:calc(${w}% - ${pos.c === pos.n - 1 ? 12 : 2}px);background:${c}">
    <b>${esc(e.title || "(No title)")}</b>${short ? `<span>, ${hm(e.start)}</span>` : `<span>${range(e.start, e.end)}</span>${e.location && dur >= 60 ? `<span>${esc(e.location)}</span>` : ""}`}</div>`;
  }
  function anchor(day, start, h0, N, H2) {
    let top2 = Math.max(0, (mins(start) - h0 * 60) / (N * 60) * 100 - 6);
    return `left:${day < 4 ? `min(calc(72px + (100% - 72px) * ${(day + 1) / 7} + 8px), calc(100% - 456px))` : `max(8px, calc(72px + (100% - 72px) * ${day / 7} - 456px))`};top:min(${top2}%, calc(100% - ${H2}px))`;
  }
  function popover(d, e, h0, N, days) {
    let dt = days[e.day], c = col2(e.color), guests = e.guests || [];
    return `<div class="gc-pop" data-sk="popover" style="${anchor(e.day, e.start, h0, N, 330)}">
    <div class="gc-pa"><span class="gc-ib xs">${mi2("pencil", 20)}</span><span class="gc-ib xs">${mi2("trash", 20)}</span><span class="gc-ib xs">${mi2("mail", 20)}</span><span class="gc-ib xs">${mi2("vdots", 20)}</span><span class="gc-ib xs" data-sk="popover.close">${mi2("close", 20)}</span></div>
    <div class="gc-pr"><span class="gc-sq" style="background:${c}"></span><div><h2>${esc(e.title)}</h2><p>${DOWL[e.day]}, ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()} \u22C5 ${range(e.start, e.end)}</p></div></div>
    ${e.meet ? `<div class="gc-pr"><span class="gc-pi meet">${mi2("video", 20)}</span><div><span class="gc-join">Join with Google Meet</span><p>meet.google.com/xkp-dvwq-mna</p></div></div>` : ""}
    ${e.location ? `<div class="gc-pr"><span class="gc-pi">${mi2("pin", 20)}</span><div><span>${esc(e.location)}</span></div></div>` : ""}
    ${guests.length ? `<div class="gc-pr"><span class="gc-pi">${mi2("people", 20)}</span><div><span>${guests.length + 1} guests</span><p>${guests.length} yes, 1 awaiting</p></div></div>` : ""}
    ${e.desc ? `<div class="gc-pr"><span class="gc-pi">${mi2("notes", 20)}</span><div><span>${esc(e.desc)}</span></div></div>` : ""}
    <div class="gc-pr"><span class="gc-pi">${mi2("bell", 20)}</span><div><span>30 minutes before</span></div></div>
    <div class="gc-pr"><span class="gc-pi">${mi2("event", 20)}</span><div><span>${esc(d.user?.name || "Alex Morgan")}</span></div></div></div>`;
  }
  function dialog(d, f, h0, N, days) {
    let dt = days[f.day] || days[0];
    return `<div class="gc-dlg" data-sk="dialog" style="${anchor(f.day, f.start, h0, N, 470)}">
    <div class="gc-dh">${mi2("drag", 20)}<span class="gc-sp"></span><span class="gc-ib xs" data-sk="dialog.close">${mi2("close", 20)}</span></div>
    <div class="gc-dt"><div class="gc-tin" data-sk="title" data-sk-bind="draft.title" data-placeholder="Add title">${esc(f.title || "")}</div></div>
    <div class="gc-chips"><span class="on">Event</span><span>Task</span><span>Appointment schedule</span></div>
    <div class="gc-dr"><span class="gc-pi">${mi2("clock", 20)}</span><div><span class="gc-when"><u>${DOWL[f.day]}, ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}</u><u class="t">${hmLong(f.start)}</u> \u2013 <u>${hmLong(f.end)}</u></span><p>Time zone \xB7 Does not repeat</p></div></div>
    <div class="gc-dr"><span class="gc-pi">${mi2("people", 20)}</span><div><span class="mut">Add guests</span></div></div>
    <div class="gc-dr"><span class="gc-pi meet">${mi2("video", 20)}</span><div><span class="gc-addmeet">Add Google Meet video conferencing</span></div></div>
    <div class="gc-dr"><span class="gc-pi">${mi2("pin", 20)}</span><div><span class="mut">Add location</span></div></div>
    <div class="gc-dr"><span class="gc-pi">${mi2("notes", 20)}</span><div><span class="mut">Add description or a Google Drive attachment</span></div></div>
    <div class="gc-dr"><span class="gc-pi">${mi2("event", 20)}</span><div><span>${esc(d.user?.name || "Alex Morgan")} <i class="gc-dot" style="background:${col2(f.color)}"></i></span><p>Busy \xB7 Default visibility \xB7 Notify 30 minutes before</p></div></div>
    <div class="gc-df"><span class="gc-tb">More options</span><span class="gc-save" data-sk="save">Save</span></div></div>`;
  }
  function render7(d) {
    let start = day0(d.weekStart), days = [...Array(7)].map((_, i) => addDays(start, i)), today = day0(d.today).getTime(), [h0, h1] = d.hours || [8, 19], N = h1 - h0, events = d.events || [], pos = layout(events), heads = days.map((dt, i) => `<div class="gc-dh0${dt.getTime() === today ? " today" : ""}" data-sk="dayhead.${i}"><small>${DOW[i]}</small><b>${dt.getUTCDate()}</b></div>`).join(""), allday = (d.allDay || []).map((a) => `<div class="gc-ad" style="left:calc(${a.day / 7 * 100}% + 1px);width:calc(${(a.span || 1) / 7 * 100}% - 10px);background:${col2(a.color)}">${esc(a.title)}</div>`).join(""), labels = [...Array(N)].map((_, i) => `<span style="top:${i / N * 100}%">${i ? `${(h0 + i) % 12 || 12} ${h0 + i >= 12 ? "PM" : "AM"}` : ""}</span>`).join(""), nowM = d.now ? mins(d.now) : -1, cols = days.map((dt, di) => {
      let slots = [...Array(N)].map((_, i) => `<div class="gc-slot" data-sk="slot.${di}.${h0 + i}"></div>`).join(""), evs = events.map((e, i) => e.day === di ? block(e, i, pos[i], h0, N, d.open === i ? " sel" : "") : "").join(""), ghost = d.draft && d.draft.day === di ? block({ ...d.draft, title: d.draft.title || "(No title)" }, "draft", { c: 0, n: 1 }, h0, N, " ghost") : "", now2 = dt.getTime() === today && nowM >= h0 * 60 && nowM <= h1 * 60 ? `<div class="gc-now" style="top:${(nowM - h0 * 60) / (N * 60) * 100}%"></div>` : "";
      return `<div class="gc-col" data-sk="day.${di}">${slots}${evs}${ghost}${now2}</div>`;
    }).join(""), open = d.open != null && events[d.open] ? popover(d, events[d.open], h0, N, days) : "", dlg = d.draft ? dialog(d, d.draft, h0, N, days) : "";
    return `<div class="gc">${header2(d, days)}<div class="gc-mid">${side(d, days)}
    <main class="gc-main"><div class="gc-heads"><div class="gc-gut0"></div>${heads}</div>
      <div class="gc-allrow"><div class="gc-tz">${esc(d.tz)}</div><div class="gc-alls">${allday}</div></div>
      <div class="gc-grid" data-sk="grid"><div class="gc-labels">${labels}</div><div class="gc-cols">${cols}</div>${open}${dlg}</div></main>
    <aside class="gc-rail"><span class="gc-ra" style="background:#fbbc04">${mi2("spark", 14)}</span><span class="gc-ra" style="background:#1a73e8"><i class="gc-chk"></i></span><span class="gc-ra" style="background:#1a73e8">${mi2("people", 14)}</span><span class="gc-ra" style="background:#34a853">${mi2("pin", 14)}</span><span class="gc-rd"></span>${mi2("plus", 20)}</aside></div></div>`;
  }
  var actions7 = {
    /** Add an event (block animates in). args: {title, day 0-6, start "HH:MM", end, color, location, meet, guests}. With no title, saves the open quick-create draft. */
    async createEvent(ctx, args = {}) {
      let d = ctx.data, src = args.title != null ? { day: 2, start: "14:00", end: "15:00", color: "peacock", ...args } : d.draft;
      if (!src) return;
      let e = { ...src, title: src.title || "(No title)", fresh: !0 };
      d.events.push(e), d.draft = null, d.open = null, ctx.rerender(), await ctx.sleep(800), e.fresh = !1, ctx.rerender();
    },
    /** Open the quick-create dialog at a slot (ghost block appears). args: {day, start, end, title, color}; then type into "title". */
    async newEvent(ctx, { day = 2, start = "14:00", end, title = "", color = "peacock" } = {}) {
      let e = end || `${String(Math.floor(mins(start) / 60) + 1).padStart(2, "0")}:${String(mins(start) % 60).padStart(2, "0")}`;
      ctx.data.draft = { day, start, end: e, title, color }, ctx.data.open = null, ctx.rerender();
    },
    /** Save the quick-create dialog. */
    async save(ctx, args) {
      return actions7.createEvent(ctx, args && args.title != null ? args : {});
    },
    /** Show the event details popover. args: {index} */
    async openEvent(ctx, { index = 0 } = {}) {
      ctx.data.open = index, ctx.data.draft = null, ctx.rerender();
    },
    /** Close popover / dialog. */
    async close(ctx) {
      ctx.data.open = null, ctx.data.draft = null, ctx.rerender();
    },
    async set(ctx, args) {
      Object.assign(ctx.data, args), ctx.rerender();
    }
  }, NOTE2 = "Built from memory of the 2024+ Material 3 Google Calendar web UI. Needs a real screenshot (reference/google-calendar/) to be trusted.", screens7 = {
    week: { status: "inferred", reference: null, note: NOTE2, example: {} },
    event: { status: "inferred", reference: null, note: NOTE2 + " Event details popover.", example: { open: 4 } },
    create: { status: "inferred", reference: null, note: NOTE2 + " Quick create dialog with ghost block.", example: { draft: { title: "Launch retro", day: 4, start: "15:00", end: "16:00", color: "peacock" } } }
  };
  registerApp("google-calendar", {
    label: "Google Calendar",
    dockIcon: "chrome",
    menus: ["File", "Edit", "View", "History", "Bookmarks", "Profiles", "Tab", "Window", "Help"],
    defaults: defaults7,
    render: render7,
    actions: actions7,
    screens: screens7,
    size: [1440, 860]
  });

  // src/platforms/google-sheets.js
  var I3 = {
    star: "M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z",
    folder: "M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z",
    cloud: "M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.99 5.99 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95A5.47 5.47 0 0 1 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11A2.98 2.98 0 0 1 22 15c0 1.65-1.35 3-3 3zm-9-3.82l-2.09-2.09L6.5 13.5 10 17l6.01-6.01-1.41-1.41z",
    history: "M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.95 8.95 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z",
    comment: "M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM20 4v13.17L18.83 16H4V4h16zM6 12h12v2H6zm0-3h12v2H6zm0-3h12v2H6z",
    video: "M15 8v8H5V8h10m1-2H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4V7c0-.55-.45-1-1-1z",
    caret: "M7 10l5 5 5-5z",
    lock: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z",
    search: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
    undo: "M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z",
    redo: "M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 16c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 16h9V7l-3.6 3.6z",
    print: "M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z",
    paint: "M18 4V3c0-.55-.45-1-1-1H5c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h12c.55 0 1-.45 1-1V6h1v4H9v11c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-9h8V4h-3z",
    bold: "M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42zM10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3v-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5z",
    italic: "M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z",
    strike: "M10 19h4v-3h-4v3zM5 4v3h5v3h4V7h5V4H5zM3 14h18v-2H3v2z",
    fill: "M16.56 8.94L7.62 0 6.21 1.41l2.38 2.38-5.15 5.15a1.49 1.49 0 0 0 0 2.12l5.5 5.5c.29.29.68.44 1.06.44s.77-.15 1.06-.44l5.5-5.5c.59-.58.59-1.53 0-2.12zM5.21 10L10 5.21 14.79 10H5.21zM19 11.5s-2 2.17-2 3.5c0 1.1.9 2 2 2s2-.9 2-2c0-1.33-2-3.5-2-3.5z",
    borders: "M3 3v18h18V3H3zm8 16H5v-6h6v6zm0-8H5V5h6v6zm8 8h-6v-6h6v6zm0-8h-6V5h6v6z",
    merge: "M5 4h14v2H5zm0 14h14v2H5zM8 9l-3 3 3 3v-2h8v2l3-3-3-3v2H8z",
    alignL: "M15 15H3v2h12v-2zm0-8H3v2h12V7zM3 13h18v-2H3v2zm0 8h18v-2H3v2zM3 3v2h18V3H3z",
    valign: "M16 13h-3V3h-2v10H8l4 4 4-4zM4 19v2h16v-2H4z",
    wrap: "M4 19h6v-2H4v2zM20 5H4v2h16V5zm-3 6H4v2h13.25c1.1 0 2 .9 2 2s-.9 2-2 2H15v-2l-3 3 3 3v-2h2c2.21 0 4-1.79 4-4s-1.79-4-4-4z",
    link: "M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z",
    addComment: "M22 4c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4V4zm-2 13.17L18.83 16H4V4h16v13.17zM13 5h-2v4H7v2h4v4h2v-4h4V9h-4z",
    chart: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 10h2v7H7zm4-3h2v10h-2zm4 6h2v4h-2z",
    filter: "M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z",
    sigma: "M18 4H6v2l6.5 6L6 18v2h12v-3h-7l5-5-5-5h7z",
    up: "M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z",
    plus: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
    minus: "M19 13H5v-2h14v2z",
    menu: "M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z",
    spark: "M12 2c.4 5.4 4.6 9.6 10 10-5.4.4-9.6 4.6-10 10-.4-5.4-4.6-9.6-10-10 5.4-.4 9.6-4.6 10-10z",
    left: "M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z",
    right: "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
    people: "M16.5 13c-1.2 0-3.07.34-4.5 1-1.43-.67-3.3-1-4.5-1C5.33 13 1 14.08 1 16.25V19h22v-2.75c0-2.17-4.33-3.25-6.5-3.25zm-4 4.5h-10v-1.25c0-.54 2.56-1.75 5-1.75s5 1.21 5 1.75v1.25zm9 0H14v-1.25c0-.46-.2-.86-.52-1.22.88-.3 1.96-.53 3.02-.53 2.44 0 5 1.21 5 1.75v1.25zM7.5 12c1.93 0 3.5-1.57 3.5-3.5S9.43 5 7.5 5 4 6.57 4 8.5 5.57 12 7.5 12zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 5.5c1.93 0 3.5-1.57 3.5-3.5S18.43 5 16.5 5 13 6.57 13 8.5s1.57 3.5 3.5 3.5zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z"
  }, mi3 = (n, s = 20, cls = "") => `<svg class="gs-i ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="${I3[n]}"/></svg>`, ICON = '<svg width="28" height="38" viewBox="0 0 28 38"><path d="M2.5 0H18l10 10v25.5a2.5 2.5 0 0 1-2.5 2.5h-23A2.5 2.5 0 0 1 0 35.5v-33A2.5 2.5 0 0 1 2.5 0z" fill="#0f9d58"/><path d="M18 0l10 10h-7.5A2.5 2.5 0 0 1 18 7.5z" fill="#87ceac"/><path d="M6 17h16v12H6zm2 2v2h5v-2zm7 0v2h5v-2zm-7 4v2h5v-2zm7 0v2h5v-2z" fill="#f1f1f1" fill-rule="evenodd"/></svg>', COLS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""), RH = 21, HW = 46, DW = 100, tint = (t) => esc(t).replace(/([A-Z]+\d+(?::[A-Z]+\d+)?)/g, '<span class="gs-ref">$1</span>'), MENUS = ["File", "Edit", "View", "Insert", "Format", "Data", "Tools", "Extensions", "Help"], defaults8 = {
    title: "Q4 Budget",
    cells: {
      A1: "Category",
      B1: "Budget",
      C1: "Spent",
      D1: "Remaining",
      A2: "Design",
      B2: 12e3,
      C2: 9800,
      D2: "=B2-C2",
      A3: "Engineering",
      B3: 48e3,
      C3: 41250,
      D3: "=B3-C3",
      A4: "Marketing",
      B4: 18500,
      C4: 15900,
      D4: "=B4-C4",
      A5: "Events",
      B5: 7200,
      C5: 6400,
      D5: "=B5-C5",
      A6: "Total"
    },
    rows: null,
    // alternative to cells: [["Name","Score"],["Priya",42]] from A1. Replaces cells; row 1 bold; formats via rowFormats {B:'currency'}
    formats: { B: "currency", C: "currency", D: "currency" },
    // column or cell -> currency | number | percent
    bold: ["A1", "B1", "C1", "D1", "A6"],
    fills: { A1: "#e6f4ea", B1: "#e6f4ea", C1: "#e6f4ea", D1: "#e6f4ea" },
    colWidths: { A: 140 },
    selected: "B6",
    edit: null,
    // edit buffer: string while a cell is being edited (shown in the cell and the formula bar)
    range: null,
    // e.g. "B2:B5" highlighted range
    sheets: ["Sheet1"],
    activeSheet: 0,
    rowCount: 40,
    users: [{ name: "Priya Nair", color: "#e8710a" }],
    user: { name: "Alex Morgan" }
  }, parse = (ref2) => {
    let m = /^([A-Z]+)(\d+)$/.exec(String(ref2).toUpperCase());
    return m ? { c: COLS.indexOf(m[1]), r: Number(m[2]) } : null;
  }, ref = (c, r) => `${COLS[c]}${r}`;
  function cellsOf(d) {
    if (!d.rows) return d.cells || {};
    let out = {};
    return d.rows.forEach((row2, r) => row2.forEach((v, c) => {
      v !== "" && v != null && (out[ref(c, r + 1)] = v);
    })), out;
  }
  function expand(a, b) {
    let p = parse(a), q = parse(b);
    if (!p || !q) return [];
    let out = [];
    for (let r = Math.min(p.r, q.r); r <= Math.max(p.r, q.r); r++) for (let c = Math.min(p.c, q.c); c <= Math.max(p.c, q.c); c++) out.push(ref(c, r));
    return out;
  }
  function evaluate(raw, cells, depth = 0) {
    if (typeof raw != "string" || raw[0] !== "=") return raw;
    if (depth > 20) return "#REF!";
    let val = (r) => {
      let v = evaluate(cells[r], cells, depth + 1), n = typeof v == "number" ? v : parseFloat(v);
      return Number.isFinite(n) ? n : 0;
    }, nums = (args) => args.split(",").flatMap((a) => {
      a = a.trim();
      let m = /^([A-Z]+\d+):([A-Z]+\d+)$/.exec(a);
      if (m) return expand(m[1], m[2]).filter((r) => cells[r] !== void 0 && cells[r] !== "").map(val);
      if (/^[A-Z]+\d+$/.test(a)) return [val(a)];
      let n = parseFloat(a);
      return Number.isFinite(n) ? [n] : [];
    }), FN = { SUM: (a) => a.reduce((x, y) => x + y, 0), AVERAGE: (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, MIN: (a) => Math.min(...a), MAX: (a) => Math.max(...a), COUNT: (a) => a.length }, ex = raw.slice(1).toUpperCase();
    if (ex = ex.replace(/\b(SUM|AVERAGE|MIN|MAX|COUNT)\(([^()]*)\)/g, (_, f, args) => String(FN[f](nums(args)))), ex = ex.replace(/\b([A-Z]+\d+)\b/g, (r) => String(val(r))), !/^[\d+\-*/(). eE]+$/.test(ex)) return "#ERROR!";
    try {
      let v = Function(`"use strict";return (${ex})`)();
      return Number.isFinite(v) ? Math.round(v * 1e10) / 1e10 : "#DIV/0!";
    } catch {
      return "#ERROR!";
    }
  }
  function show(v, f) {
    return typeof v != "number" ? esc(v ?? "") : f === "currency" ? (v < 0 ? "-$" : "$") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : f === "percent" ? (v * 100).toFixed(2) + "%" : f === "number" ? v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : String(v);
  }
  function top(d) {
    let users = (d.users || []).map((u) => `<span class="gs-av" style="background:${esc(u.color)};box-shadow:0 0 0 2px ${esc(u.color)}">${esc(initials(u.name).slice(0, 1))}</span>`).join("");
    return `<header class="gs-top"><span class="gs-logo">${ICON}</span>
    <div class="gs-tt"><div class="gs-t1"><span class="gs-title" data-sk="title">${esc(d.title)}</span>${mi3("star", 20)}${mi3("folder", 20)}${mi3("cloud", 20)}</div>
      <div class="gs-menus">${MENUS.map((m) => `<span data-sk="menu.${m.toLowerCase()}">${m}</span>`).join("")}</div></div>
    <span class="gs-sp"></span>${users}<span class="gs-ib">${mi3("history", 24)}</span><span class="gs-ib">${mi3("comment", 24)}</span><span class="gs-meet">${mi3("video", 24)}${mi3("caret", 20)}</span>
    <span class="gs-share" data-sk="share">${mi3("lock", 18)}<span>Share</span></span><span class="gs-ib gs-gem">${mi3("spark", 22)}</span><span class="gs-av me">${esc(initials(d.user?.name || "A").slice(0, 1))}</span></header>`;
  }
  function toolbar() {
    let b = (n) => `<span class="gs-tb">${mi3(n, 20)}</span>`, sep = '<span class="gs-sep"></span>';
    return `<div class="gs-tools"><span class="gs-menuq">${mi3("search", 20)}<span>Menus</span></span>${b("undo")}${b("redo")}${b("print")}${b("paint")}<span class="gs-dd">100%${mi3("caret", 18)}</span>${sep}
    <span class="gs-tx">$</span><span class="gs-tx">%</span><span class="gs-tx sm">.0<sub>\u2190</sub></span><span class="gs-tx sm">.00<sub>\u2192</sub></span><span class="gs-dd">123${mi3("caret", 18)}</span>${sep}
    <span class="gs-dd wide">Defaults (Ari\u2026${mi3("caret", 18)}</span>${sep}<span class="gs-tb">${mi3("minus", 18)}</span><span class="gs-size">10</span><span class="gs-tb">${mi3("plus", 18)}</span>${sep}
    ${b("bold")}${b("italic")}${b("strike")}<span class="gs-tb gs-a">A<i></i></span>${sep}${b("fill")}${b("borders")}${b("merge")}${sep}${b("alignL")}${b("valign")}${b("wrap")}${sep}${b("link")}${b("addComment")}${b("chart")}${b("filter")}${b("sigma")}
    <span class="gs-sp"></span>${b("up")}</div>`;
  }
  function render8(d) {
    let cells = cellsOf(d), fmts = d.rows ? d.rowFormats || {} : d.formats || {}, bold = new Set(d.rows ? (d.rows[0] || []).map((_, c) => ref(c, 1)) : d.bold || []), fills = d.rows ? {} : d.fills || {}, widths = COLS.map((c) => (d.colWidths || {})[c] || DW), xs = widths.reduce((a, w) => (a.push(a[a.length - 1] + w), a), [0]), N = d.rowCount || 40, sel = parse(d.selected) || { c: 0, r: 1 }, editing = d.edit != null, raw = cells[d.selected], fx = editing ? d.edit : raw ?? "", rng2 = d.range || editing && /([A-Z]+\d+):([A-Z]+\d+)/.exec(String(d.edit).toUpperCase())?.[0] || null, colHead = COLS.map((c, i) => `<div class="gs-ch${i === sel.c ? " on" : ""}" style="left:${HW + xs[i]}px;width:${widths[i]}px" data-sk="col.${c}">${c}</div>`).join(""), rowHead = [...Array(N)].map((_, r) => `<div class="gs-rh${r + 1 === sel.r ? " on" : ""}" style="top:${r * RH}px" data-sk="row.${r + 1}">${r + 1}</div>`).join(""), body = "";
    for (let r = 1; r <= N; r++) for (let c = 0; c < COLS.length; c++) {
      let k = ref(c, r), v = cells[k], has = v !== void 0 && v !== "", val = has ? evaluate(v, cells) : "", num = typeof val == "number", f = fmts[k] || fmts[COLS[c]], style = `left:${xs[c]}px;top:${(r - 1) * RH}px;width:${widths[c]}px${fills[k] ? `;background:${esc(fills[k])}` : ""}`;
      body += `<div class="gs-c${num ? " n" : ""}${bold.has(k) ? " b" : ""}${String(val).startsWith("#") ? " err" : ""}" style="${style}" data-sk="cell.${k}">${has ? num ? show(val, r === 1 ? null : f) : esc(val) : ""}</div>`;
    }
    let rangeBox = "";
    if (rng2) {
      let [a, b] = rng2.split(":").map(parse);
      if (a && b) {
        let c0 = Math.min(a.c, b.c), c1 = Math.max(a.c, b.c), r0 = Math.min(a.r, b.r), r1 = Math.max(a.r, b.r);
        rangeBox = `<div class="gs-range${editing ? " f" : ""}" style="left:${xs[c0]}px;top:${(r0 - 1) * RH}px;width:${xs[c1 + 1] - xs[c0]}px;height:${(r1 - r0 + 1) * RH}px"></div>`;
      }
    }
    let sx = xs[sel.c], sy = (sel.r - 1) * RH, sw = widths[sel.c], selBox = `<div class="gs-sel${editing ? " ed" : ""}" style="left:${sx}px;top:${sy}px;width:${sw}px;height:${RH}px">${editing ? "" : "<i></i>"}</div>`, editor = editing ? `<div class="gs-editor" style="left:${sx}px;top:${sy}px;min-width:${sw}px" data-sk="editor" data-sk-bind="edit" data-placeholder="">${String(d.edit).startsWith("=") ? tint(d.edit) : esc(d.edit)}</div>` : "", hint = editing && /^=\s*SUM\(/i.test(d.edit || "") ? `<div class="gs-hint" style="left:${sx}px;top:${sy + RH + 6}px"><b>SUM</b>(value1, [value2, \u2026])</div>` : "", sheets = (d.sheets || ["Sheet1"]).map((s, i) => `<span class="gs-sheet${i === (d.activeSheet || 0) ? " on" : ""}" data-sk="sheet.${i}">${esc(s)}${mi3("caret", 18)}</span>`).join("");
    return `<div class="gs">${top(d)}${toolbar()}
    <div class="gs-fbar"><span class="gs-name" data-sk="namebox">${esc(d.selected || "")}${mi3("caret", 18)}</span><span class="gs-fx">fx</span>
      <div class="gs-formula" data-sk="formula" data-sk-bind="edit" data-placeholder="">${editing && String(fx).startsWith("=") ? tint(fx) : esc(fx)}</div></div>
    <div class="gs-wrap"><div class="gs-sheetv" data-sk="grid">
      <div class="gs-corner"></div><div class="gs-colh">${colHead}</div><div class="gs-rowh">${rowHead}</div>
      <div class="gs-body" style="width:${xs[xs.length - 1]}px">${body}${rangeBox}${selBox}${editor}${hint}</div></div>
      <aside class="gs-rail"><span class="gs-ra" style="background:#1a73e8"><b>31</b></span><span class="gs-ra" style="background:#fbbc04">${mi3("spark", 14)}</span><span class="gs-ra" style="background:#1a73e8"><i class="gs-chk"></i></span><span class="gs-ra" style="background:#1a73e8">${mi3("people", 14)}</span><span class="gs-rd"></span>${mi3("plus", 20)}</aside></div>
    <footer class="gs-foot"><span class="gs-ib sm" data-sk="addsheet">${mi3("plus", 20)}</span><span class="gs-ib sm">${mi3("menu", 20)}</span>${sheets}<span class="gs-sp"></span><span class="gs-explore">${mi3("spark", 18)}</span><span class="gs-ib sm">${mi3("right", 20)}</span></footer></div>`;
  }
  var ensureCells = (d) => (d.rows && (d.formats = d.rowFormats || {}, d.bold = (d.rows[0] || []).map((_, c) => ref(c, 1)), d.fills = {}, d.cells = cellsOf(d), d.rows = null), d.cells ||= {}, d.cells), actions8 = {
    /** Select a cell (ends editing). args: {cell} */
    async select(ctx, { cell = "A1" } = {}) {
      let d = ctx.data;
      d.selected = cell.toUpperCase(), d.edit = null, ctx.rerender();
    },
    /** Start editing the selected cell (or {cell}); then type into "editor" or "formula". args: {cell, text} */
    async edit(ctx, { cell, text = "" } = {}) {
      let d = ctx.data;
      cell && (d.selected = cell.toUpperCase()), d.edit = text, ctx.rerender();
    },
    /** Write the edit buffer into the selected cell (formulas like =SUM(B2:B5) are evaluated). args: {move: down|right|none} */
    async commit(ctx, { move = "down" } = {}) {
      let d = ctx.data;
      if (d.edit == null) return;
      let cells = ensureCells(d), t = String(d.edit), n = Number(t.replace(/[$,]/g, ""));
      cells[d.selected] = t.trim() !== "" && !t.startsWith("=") && Number.isFinite(n) ? n : t, d.edit = null, d.range = null;
      let p = parse(d.selected);
      p && move === "down" ? d.selected = ref(p.c, p.r + 1) : p && move === "right" && p.c < COLS.length - 1 && (d.selected = ref(p.c + 1, p.r)), ctx.rerender();
    },
    /** Cancel editing. */
    async cancel(ctx) {
      ctx.data.edit = null, ctx.rerender();
    },
    /** Highlight a range. args: {range: "B2:B5"} (null clears) */
    async range(ctx, { range: range2 = null } = {}) {
      ctx.data.range = range2, ctx.rerender();
    },
    async set(ctx, args) {
      Object.assign(ctx.data, args), ctx.rerender();
    }
  }, NOTE3 = "Built from memory of the 2024+ Material 3 Google Sheets web UI. Needs a real screenshot (reference/google-sheets/) to be trusted.", screens8 = {
    sheet: { status: "inferred", reference: null, note: NOTE3, example: {} },
    editing: { status: "inferred", reference: null, note: NOTE3 + " Cell editor + formula bar while typing a formula.", example: { selected: "B6", edit: "=SUM(B2:B5)" } }
  };
  registerApp("google-sheets", {
    label: "Google Sheets",
    dockIcon: "chrome",
    menus: ["File", "Edit", "View", "History", "Bookmarks", "Profiles", "Tab", "Window", "Help"],
    defaults: defaults8,
    render: render8,
    actions: actions8,
    screens: screens8,
    size: [1440, 860]
  });

  // src/platforms/google-docs.js
  var I4 = {
    star: "M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z",
    folder: "M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z",
    cloud: "M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.99 5.99 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.790-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95A5.47 5.47 0 0 1 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11A2.98 2.98 0 0 1 22 15c0 1.65-1.35 3-3 3zm-9-3.82l-2.09-2.09L6.5 13.5 10 17l6.01-6.01-1.41-1.41z",
    history: "M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.95 8.95 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z",
    comment: "M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM20 4v13.17L18.83 16H4V4h16zM6 12h12v2H6zm0-3h12v2H6zm0-3h12v2H6z",
    video: "M15 8v8H5V8h10m1-2H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4V7c0-.55-.45-1-1-1z",
    caret: "M7 10l5 5 5-5z",
    lock: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z",
    search: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
    undo: "M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z",
    redo: "M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 16c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 16h9V7l-3.6 3.6z",
    print: "M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z",
    spell: "M12.45 16h2.09L9.43 3H7.57L2.46 16h2.09l1.12-3h5.64l1.14 3zm-6.02-5L8.5 5.48 10.57 11H6.43zm15.16.59l-8.09 8.09L9.83 16l-1.41 1.41 5.09 5.09L23 13l-1.41-1.41z",
    paint: "M18 4V3c0-.55-.45-1-1-1H5c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h12c.55 0 1-.45 1-1V6h1v4H9v11c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-9h8V4h-3z",
    bold: "M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42zM10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3v-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5z",
    italic: "M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z",
    under: "M12 17c3.31 0 6-2.69 6-6V3h-2.5v8c0 1.93-1.57 3.5-3.5 3.5S8.5 12.93 8.5 11V3H6v8c0 3.31 2.69 6 6 6zm-7 2v2h14v-2H5z",
    hilite: "M17.75 7L14 3.25l-10 10V17h3.75l10-10zm2.96-2.96a1 1 0 0 0 0-1.41L18.37.29a1 1 0 0 0-1.41 0L15 2.25 18.75 6l1.96-1.96z",
    link: "M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z",
    addComment: "M22 4c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4V4zm-2 13.17L18.83 16H4V4h16v13.17zM13 5h-2v4H7v2h4v4h2v-4h4V9h-4z",
    image: "M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4.86 8.86l-3 3.87L9 13.14 6 17h12l-3.86-5.14z",
    alignL: "M15 15H3v2h12v-2zm0-8H3v2h12V7zM3 13h18v-2H3v2zm0 8h18v-2H3v2zM3 3v2h18V3H3z",
    spacing: "M6 7h2.5L5 3.5 1.5 7H4v10H1.5L5 20.5 8.5 17H6V7zm4-2v2h12V5H10zm0 14h12v-2H10v2zm0-6h12v-2H10v2z",
    checklist: "M22 7h-9v2h9V7zm0 8h-9v2h9v-2zM5.54 11L2 7.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41L5.54 11zm0 8L2 15.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41L5.54 19z",
    bullets: "M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z",
    numbers: "M2 17h2v.5H3v1h1v.5H2v1h3v-4H2v1zm1-9h1V4H2v1h1v3zm-1 3h1.8L2 13.1v.9h3v-1H3.2L5 10.9V10H2v1zm5-6v2h14V5H7zm0 14h14v-2H7v2zm0-6h14v-2H7v2z",
    outdent: "M11 17h10v-2H11v2zm-8-5l4 4V8l-4 4zm0 9h18v-2H3v2zM3 3v2h18V3H3zm8 6h10V7H11v2zm0 4h10v-2H11v2z",
    indent: "M3 21h18v-2H3v2zM3 8v8l4-4-4-4zm8 9h10v-2H11v2zM3 3v2h18V3H3zm8 6h10V7H11v2zm0 4h10v-2H11v2z",
    clear: "M3.27 5L2 6.27l6.97 6.97L6.5 19h3l1.57-3.66L16.73 21 18 19.73 3.55 5.27 3.27 5zM6 5v.18L8.82 8h2.4l-.72 1.68 2.1 2.1L14.21 8H20V5H6z",
    pencil: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
    up: "M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z",
    plus: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
    minus: "M19 13H5v-2h14v2z",
    tabs: "M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z",
    spark: "M12 2c.4 5.4 4.6 9.6 10 10-5.4.4-9.6 4.6-10 10-.4-5.4-4.6-9.6-10-10 5.4-.4 9.6-4.6 10-10z",
    people: "M16.5 13c-1.2 0-3.07.34-4.5 1-1.43-.67-3.3-1-4.5-1C5.33 13 1 14.08 1 16.25V19h22v-2.75c0-2.17-4.33-3.25-6.5-3.25zm-4 4.5h-10v-1.25c0-.54 2.56-1.75 5-1.75s5 1.21 5 1.75v1.25zm9 0H14v-1.25c0-.46-.2-.86-.52-1.22.88-.3 1.96-.53 3.02-.53 2.44 0 5 1.21 5 1.75v1.25zM7.5 12c1.93 0 3.5-1.57 3.5-3.5S9.43 5 7.5 5 4 6.57 4 8.5 5.57 12 7.5 12zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 5.5c1.93 0 3.5-1.57 3.5-3.5S18.43 5 16.5 5 13 6.57 13 8.5s1.57 3.5 3.5 3.5zm0-5.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z"
  }, mi4 = (n, s = 20, cls = "") => `<svg class="gd-i ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="${I4[n]}"/></svg>`, ICON2 = '<svg width="28" height="38" viewBox="0 0 28 38"><path d="M2.5 0H18l10 10v25.5a2.5 2.5 0 0 1-2.5 2.5h-23A2.5 2.5 0 0 1 0 35.5v-33A2.5 2.5 0 0 1 2.5 0z" fill="#4285f4"/><path d="M18 0l10 10h-7.5A2.5 2.5 0 0 1 18 7.5z" fill="#a1c2fa"/><path d="M7 17h14v2H7zm0 4h14v2H7zm0 4h14v2H7zm0 4h10v2H7z" fill="#f1f1f1"/></svg>', MENUS2 = ["File", "Edit", "View", "Insert", "Format", "Tools", "Extensions", "Help"], STYLE = { title: "Title", h1: "Heading 1", h2: "Heading 2", h3: "Heading 3", p: "Normal text", li: "Normal text" }, defaults9 = {
    title: "Project brief",
    blocks: [
      { type: "h1", text: "Q4 launch: project brief" },
      { type: "p", text: "This brief covers the goals, scope and timeline for the Q4 launch of the new onboarding flow. It replaces the draft shared in October." },
      { type: "h2", text: "Goals" },
      { type: "li", text: "Cut time-to-first-project from 9 minutes to under 4." },
      { type: "li", text: "Lift week-one retention by 5 points." },
      { type: "li", text: "Ship to 100% of new sign-ups by December 15." },
      { type: "h2", text: "Timeline" }
    ],
    draft: "",
    // text being typed at the end of the document (target "body")
    draftType: "p",
    // style of the draft paragraph: p | h1 | h2 | h3 | li | title
    caret: !0,
    // blinking caret at the end of the draft
    collaborators: [{ name: "Priya Nair", color: "#e8710a" }, { name: "Dev Patel", color: "#188038" }],
    cursors: [],
    // [{name, color, block}] collaborator carets with name flags
    user: { name: "Alex Morgan" },
    zoom: "100%"
  };
  function header3(d) {
    let users = (d.collaborators || []).map((u, i) => `<span class="gd-av" data-sk="collab.${i}" style="background:${esc(u.color)};box-shadow:0 0 0 2px #f9fbfd,0 0 0 4px ${esc(u.color)}">${esc(initials(u.name).slice(0, 1))}</span>`).join("");
    return `<header class="gd-top"><span class="gd-logo">${ICON2}</span>
    <div class="gd-tt"><div class="gd-t1"><span class="gd-name" data-sk="title">${esc(d.title)}</span>${mi4("star", 20)}${mi4("folder", 20)}${mi4("cloud", 20)}</div>
      <div class="gd-menus">${MENUS2.map((m) => `<span data-sk="menu.${m.toLowerCase()}">${m}</span>`).join("")}</div></div>
    <span class="gd-sp"></span><span class="gd-avs">${users}</span><span class="gd-ib">${mi4("history", 24)}</span><span class="gd-ib">${mi4("comment", 24)}</span><span class="gd-meet">${mi4("video", 24)}${mi4("caret", 20)}</span>
    <span class="gd-share" data-sk="share">${mi4("lock", 18)}<span>Share</span></span><span class="gd-ib gd-gem">${mi4("spark", 22)}</span><span class="gd-me">${esc(initials(d.user?.name || "A").slice(0, 1))}</span></header>`;
  }
  function toolbar2(d) {
    let b = (n) => `<span class="gd-tb">${mi4(n, 20)}</span>`, sep = '<span class="gd-sep"></span>';
    return `<div class="gd-tools"><span class="gd-menuq">${mi4("search", 20)}<span>Menus</span></span>${b("undo")}${b("redo")}${b("print")}${b("spell")}${b("paint")}<span class="gd-dd">${esc(d.zoom)}${mi4("caret", 18)}</span>${sep}
    <span class="gd-dd w1" data-sk="style">${STYLE[d.draftType] || "Normal text"}${mi4("caret", 18)}</span>${sep}<span class="gd-dd w2">Arial${mi4("caret", 18)}</span>${sep}
    <span class="gd-tb">${mi4("minus", 18)}</span><span class="gd-size">11</span><span class="gd-tb">${mi4("plus", 18)}</span>${sep}
    ${b("bold")}${b("italic")}${b("under")}<span class="gd-tb gd-a">A<i></i></span>${b("hilite")}${sep}${b("link")}${b("addComment")}${b("image")}${sep}${b("alignL")}${b("spacing")}${b("checklist")}${b("bullets")}${b("numbers")}${b("outdent")}${b("indent")}${b("clear")}
    <span class="gd-sp"></span><span class="gd-mode">${mi4("pencil", 18)}<span>Editing</span>${mi4("caret", 18)}</span>${b("up")}</div>`;
  }
  function ruler() {
    let ticks = "";
    for (let i = 0; i <= 68; i++) {
      let x = i * 12, inch = i % 8 === 0, half = i % 4 === 0;
      inch && i > 0 && i < 68 ? ticks += `<text x="${x}" y="15" text-anchor="middle">${i / 8}</text>` : ticks += `<line x1="${x}" x2="${x}" y1="${half ? 9 : 11}" y2="${half ? 15 : 13}"/>`;
    }
    return `<div class="gd-ruler"><svg width="816" height="22" viewBox="0 0 816 22"><rect x="0" y="3" width="96" height="16" fill="#e8eaed"/><rect x="720" y="3" width="96" height="16" fill="#e8eaed"/><rect x="96" y="3" width="624" height="16" fill="#fff"/><g transform="translate(96 0)" stroke="#80868b" fill="#5f6368" font-size="9" font-family="Inter,Arial">${ticks}</g>
    <path d="M90 3h12l-6 6z" fill="#1a73e8"/><rect x="90" y="0" width="12" height="3" fill="#1a73e8"/><path d="M714 3h12l-6 6z" fill="#1a73e8"/></svg></div>`;
  }
  function blockHtml(b, i, cursors) {
    let tag = { title: "div", h1: "h1", h2: "h2", h3: "h3", p: "p", li: "div" }[b.type] || "p", cur = cursors.filter((c) => c.block === i).map((c) => `<span class="gd-rc" style="--c:${esc(c.color)}"><em>${esc(c.name)}</em></span>`).join("");
    return `<${tag} class="gd-b gd-${esc(b.type)}${b.fresh ? " fresh" : ""}" data-sk="block.${i}">${esc(b.text)}${cur}</${tag}>`;
  }
  function render9(d) {
    let blocks = d.blocks || [], empty = !blocks.length, dt = d.draftType || "p", body = `<div class="gd-b gd-${esc(dt)} gd-draft${d.caret !== !1 ? " gd-caret" : ""}" data-sk="body" data-sk-bind="draft" data-placeholder="${empty ? "Type @ to insert" : ""}">${esc(d.draft || "")}</div>`;
    return `<div class="gd">${header3(d)}${toolbar2(d)}
    <div class="gd-rulerrow"><span class="gd-outline" data-sk="outline">${mi4("tabs", 20)}</span>${ruler()}</div>
    <div class="gd-canvas" data-sk="page"><div class="gd-page">${blocks.map((b, i) => blockHtml(b, i, d.cursors || [])).join("")}${body}</div></div></div>`;
  }
  var actions9 = {
    /** Append a block. args: {type: h1|h2|h3|p|li|title, text} */
    async addBlock(ctx, { type = "p", text = "" } = {}) {
      let b = { type, text, fresh: !0 };
      ctx.data.blocks.push(b), ctx.rerender(), await ctx.sleep(500), b.fresh = !1;
    },
    /** Press Enter: the typed draft becomes a block of draftType; args: {next} sets the style of the new empty draft. */
    async enter(ctx, { next } = {}) {
      let d = ctx.data;
      d.draft && d.blocks.push({ type: d.draftType || "p", text: d.draft }), d.draft = "", next && (d.draftType = next), ctx.rerender();
    },
    /** Stream text into the document word by word (e.g. an AI writing). args: {text, type, wps} */
    async write(ctx, { text = "", type = "p", wps = 10 } = {}) {
      let d = ctx.data, b = { type, text: "" };
      d.blocks.push(b);
      for (let w of text.split(/(?<=\s)/))
        b.text += w, ctx.rerender(), await ctx.sleep(1e3 / wps);
      ctx.rerender();
    },
    /** Change the style of the paragraph being typed. args: {type} */
    async style(ctx, { type = "p" } = {}) {
      ctx.data.draftType = type, ctx.rerender();
    },
    async set(ctx, args) {
      Object.assign(ctx.data, args), ctx.rerender();
    }
  }, NOTE4 = "Built from memory of the 2024+ Material 3 Google Docs web UI. Needs a real screenshot (reference/google-docs/) to be trusted.", screens9 = {
    document: { status: "inferred", reference: null, note: NOTE4, example: { cursors: [{ name: "Priya Nair", color: "#e8710a", block: 1 }] } },
    blank: { status: "inferred", reference: null, note: NOTE4 + ' Empty document with the "Type @ to insert" hint.', example: { title: "Untitled document", blocks: [], collaborators: [] } }
  };
  registerApp("google-docs", {
    label: "Google Docs",
    dockIcon: "chrome",
    menus: ["File", "Edit", "View", "History", "Bookmarks", "Profiles", "Tab", "Window", "Help"],
    defaults: defaults9,
    render: render9,
    actions: actions9,
    screens: screens9,
    size: [1440, 860]
  });

  // src/platforms/x-web.js
  var S2 = (d, { s = 20, w = 1.8, fill = !1, cls = "" } = {}) => `<svg class="xw-i ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`, D = {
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
    edit2: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'
  }, icon = (k, o) => S2(D[k], o), XGLYPH = (s = 30) => `<svg class="xw-logo" width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M2.6 2.8h6.3l12.5 18.4h-6.3z" fill="currentColor"/><path d="M5.3 4.3h2.9l10.5 15.4h-2.9z" fill="var(--bg)"/><path d="M20.4 2.8L13.7 10.4M10.4 13.9L3.4 21.2" stroke="currentColor" stroke-width="2" stroke-linecap="square"/></svg>`, ROSETTE = (() => {
    let pts = [];
    for (let i = 0; i < 16; i++) {
      let a = i / 16 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 9.1 : 10.6;
      pts.push(`${(12 + r * Math.cos(a)).toFixed(2)},${(12 + r * Math.sin(a)).toFixed(2)}`);
    }
    return pts.join(" ");
  })(), badge = (kind) => `<svg class="xw-badge ${kind === "gold" ? "gold" : kind === "gray" ? "gray" : ""}" viewBox="0 0 24 24"><polygon points="${ROSETTE}" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M7.6 12.3l3 3 5.9-6.2" fill="none" stroke="var(--badge-check)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`, COLORS5 = ["#1d9bf0", "#7856ff", "#f91880", "#00ba7c", "#ff7a00", "#e0245e", "#17bf63"], hash2 = (s) => [...String(s)].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7), avatar4 = (p, size = 40, cls = "") => p?.avatar ? `<span class="xw-av ${cls}${p?.org ? " org" : ""}" style="width:${size}px;height:${size}px"><img src="${esc(p.avatar)}" alt=""></span>` : `<span class="xw-av ${cls}${p?.org ? " org" : ""}" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.4)}px;background:${esc(p?.color || COLORS5[hash2(p?.handle || p?.name) % COLORS5.length])}">${esc(initials(p?.name))}</span>`;
  function abbr(n) {
    if (n == null || n === 0 || n === "") return "";
    if (typeof n == "string") return n;
    let f = (v, s) => (Math.floor(v * 10) / 10).toString().replace(/\.0$/, "") + s;
    return n >= 1e6 ? f(n / 1e6, "M") : n >= 1e3 ? n >= 1e5 ? Math.floor(n / 1e3) + "K" : f(n / 1e3, "K") : String(n);
  }
  var full = (n) => typeof n == "number" ? n.toLocaleString("en-US") : esc(n ?? ""), fmt = (t) => esc(t).replace(/(https?:\/\/[^\s<]+|\b(?:[a-z0-9-]+\.)+(?:com|dev|io|ai|app|org|net|co)(?:\/[^\s<]*)?|[#@][A-Za-z0-9_]+)/gi, '<span class="xw-a">$1</span>').replace(/\n/g, "<br>");
  function media(img, key) {
    if (!img) return "";
    if (typeof img == "string") return `<div class="xw-media" data-sk="${key}.media"><img src="${esc(img)}" alt=""></div>`;
    let o = img === !0 ? {} : img, [a, b] = o.colors || ["#1d9bf0", "#7856ff"];
    return `<div class="xw-media ph" data-sk="${key}.media" style="aspect-ratio:${esc(o.ratio || "16/9")};background:radial-gradient(80% 120% at 85% 10%,rgba(255,255,255,.28),transparent 60%),linear-gradient(135deg,${esc(a)},${esc(b)})">${o.label ? `<span>${esc(o.label)}</span>` : ""}</div>`;
  }
  function actionRow(p, key, big = !1) {
    let n = (v) => `<span class="n">${abbr(v)}</span>`, s = big ? 22.5 : 18.75;
    return `<div class="xw-acts${big ? " big" : ""}">
    <span class="xw-act reply" data-sk="${key}.reply">${icon("reply", { s })}${n(p.replies)}</span>
    <span class="xw-act rt${p.reposted ? " on" : ""}${p.pop === "repost" ? " pop" : ""}" data-sk="${key}.repost">${icon("repost", { s })}${n(p.reposts)}</span>
    <span class="xw-act like${p.liked ? " on" : ""}${p.pop === "like" ? " pop" : ""}" data-sk="${key}.like">${icon("like", { s, fill: !!p.liked })}${n(p.likes)}</span>
    ${big ? `<span class="xw-act bm${p.bookmarked ? " on" : ""}" data-sk="${key}.bookmark">${icon("bookmark", { s, fill: !!p.bookmarked })}${n(p.bookmarks)}</span><span class="xw-act share" data-sk="${key}.share">${icon("share", { s })}</span>` : `<span class="xw-act views" data-sk="${key}.views">${icon("views", { s })}${n(p.views)}</span>
    <span class="xw-act2"><span class="xw-act bm${p.bookmarked ? " on" : ""}" data-sk="${key}.bookmark">${icon("bookmark", { s, fill: !!p.bookmarked })}</span><span class="xw-act share" data-sk="${key}.share">${icon("share", { s })}</span></span>`}
  </div>`;
  }
  function postRow(p, i, key = `post.${i}`) {
    return `<article class="xw-post${p.flash ? " flash" : ""}" data-sk="${key}">
    ${p.repostedBy ? `<div class="xw-ctx">${icon("repost", { s: 14, w: 2.2 })}<span>${esc(p.repostedBy)} reposted</span></div>` : ""}
    <div class="xw-prow">${avatar4(p, 40)}<div class="xw-pmain">
      <div class="xw-ph" data-sk="${key}.author"><b>${esc(p.name)}</b>${p.verified ? badge(p.verified) : ""}<span class="xw-mut">@${esc(p.handle)}</span><span class="xw-mut">\xB7</span><span class="xw-mut">${esc(p.time || "")}</span><span class="xw-pmore">${icon("grok", { s: 18.75, w: 1.7 })}${icon("dots", { s: 18.75 })}</span></div>
      ${p.replyTo ? `<div class="xw-mut xw-rto">Replying to <span class="xw-a">@${esc(p.replyTo)}</span></div>` : ""}
      ${p.text ? `<div class="xw-txt">${fmt(p.text)}</div>` : ""}
      ${media(p.image, key)}
      ${actionRow(p, key)}
    </div></div></article>`;
  }
  var NAV2 = [["home", "home", "Home"], ["explore", "explore", "Explore"], ["notifications", "bell", "Notifications"], ["messages", "mail", "Messages"], ["grok", "grok", "Grok"], ["bookmarks", "bookmark", "Bookmarks"], ["communities", "people", "Communities"], ["premium", "x", "Premium"], ["profile", "person", "Profile"], ["more", "more", "More"]];
  function leftNav(d) {
    let active = d.nav || (d.screen === "profile" ? d.profile?.handle === d.me.handle || !d.profile ? "profile" : "" : "home"), items = NAV2.map(([k, ik, label]) => {
      let on = active === k, badgeN = k === "notifications" ? d.unread?.notifications : k === "messages" ? d.unread?.messages : 0, ico = ik === "x" ? `<span class="xw-xi">${XGLYPH(23)}</span>` : icon(ik, { s: 26.25, w: on ? 2.3 : 1.75, fill: on && ["home", "bookmarks", "notifications", "profile"].includes(k) });
      return `<div class="xw-nav${on ? " on" : ""}" data-sk="nav.${k}"><span class="xw-nico">${ico}${badgeN ? `<em>${badgeN}</em>` : ""}</span><span class="xw-nl">${label}</span></div>`;
    }).join("");
    return `<header class="xw-left"><div class="xw-lin">
    <div class="xw-home" data-sk="logo">${XGLYPH(30)}</div>
    <nav>${items}</nav>
    <div class="xw-bigpost" data-sk="nav.post"><span class="t">Post</span><span class="i">${icon("edit2", { s: 24 })}</span></div>
    <div class="xw-acct" data-sk="account">${avatar4(d.me, 40)}<div class="nm"><b>${esc(d.me.name)}</b><span>@${esc(d.me.handle)}</span></div><span class="dt">${icon("dots", { s: 18.75 })}</span></div>
  </div></header>`;
  }
  function rightCol(d) {
    let trends = (d.trends || []).map((t, i) => `<div class="xw-trend" data-sk="trend.${i}"><div><small>${esc(t.context || "Trending")}</small><b>${esc(t.name)}</b>${t.posts ? `<small>${esc(t.posts)} posts</small>` : ""}</div><span class="xw-mut">${icon("dots", { s: 18.75 })}</span></div>`).join(""), follow = (d.follow || []).map((u, i) => `<div class="xw-wtf" data-sk="follow.${i}.user">${avatar4(u, 40)}<div class="nm"><b><span>${esc(u.name)}</span>${u.verified ? badge(u.verified) : ""}</b><span>@${esc(u.handle)}</span></div><span class="xw-fbtn${u.following ? " ing" : ""}" data-sk="follow.${i}">${u.following ? "Following" : "Follow"}</span></div>`).join("");
    return `<aside class="xw-right"><div class="xw-rin2">
    <div class="xw-search" data-sk="search">${icon("search", { s: 18, w: 2 })}<span class="q" data-sk="search.input" data-sk-bind="query" data-placeholder="Search">${esc(d.query || "")}</span></div>
    ${d.premiumCard === !1 ? "" : '<section class="xw-card xw-prem"><h2>Subscribe to Premium</h2><p>Subscribe to unlock new features and if eligible, receive a share of revenue.</p><span class="xw-sub" data-sk="premium.subscribe">Subscribe</span></section>'}
    ${trends ? `<section class="xw-card"><h2>What\u2019s happening</h2>${trends}<div class="xw-more" data-sk="trends.more">Show more</div></section>` : ""}
    ${follow ? `<section class="xw-card"><h2>Who to follow</h2>${follow}<div class="xw-more" data-sk="follow.more">Show more</div></section>` : ""}
    <div class="xw-foot">Terms of Service <i>|</i> Privacy Policy <i>|</i> Cookie Policy <i>|</i> Accessibility <i>|</i> Ads info <i>|</i> More \xB7\xB7\xB7 <span>\xA9 2026 X Corp.</span></div>
  </div></aside>`;
  }
  function compose2(d) {
    let empty = !d.draft;
    return `<div class="xw-compose">${avatar4(d.me, 40)}<div class="xw-cmain">
    <div class="xw-cin" data-sk="compose" data-sk-bind="draft" data-placeholder="${esc(d.placeholder)}">${esc(d.draft)}</div>
    ${empty ? "" : `<div class="xw-everyone">${icon("explore", { s: 16, w: 2.2 })}<span>Everyone can reply</span></div>`}
    <div class="xw-cbar"><span class="xw-tools">${["media", "gif", "grok", "poll", "emoji", "sched", "pin"].map((k) => `<span data-sk="compose.${k}">${icon(k, { s: 20, w: 1.7 })}</span>`).join("")}</span>
      <span class="xw-pbtn${empty ? " off" : ""}" data-sk="compose.submit">Post</span></div>
  </div></div>`;
  }
  function home(d) {
    let pend = d.pending?.length ? `<div class="xw-showmore" data-sk="showPosts">Show ${d.pending.length} post${d.pending.length > 1 ? "s" : ""}</div>` : "";
    return `<div class="xw-sticky"><div class="xw-tabs"><span class="${d.tab !== "following" ? "on" : ""}" data-sk="tab.foryou"><i>For you</i></span><span class="${d.tab === "following" ? "on" : ""}" data-sk="tab.following"><i>Following</i></span></div></div>
    ${compose2(d)}${pend}<div class="xw-feed" data-sk="timeline">${d.posts.map((p, i) => postRow(p, i)).join("")}</div>`;
  }
  function detail(d) {
    let i = d.open ?? 0, p = d.posts[i];
    if (!p) return home(d);
    let replies = (p.comments || []).map((r, j) => postRow(r, j, `reply.${j}`)).join(""), views = abbr(p.views);
    return `<div class="xw-sticky"><div class="xw-bar"><span class="xw-backb" data-sk="back">${icon("back", { s: 20, w: 2 })}</span><b class="ttl">Post</b><span class="xw-rbtn" data-sk="post.replyTop">Reply</span></div></div>
    <article class="xw-detail" data-sk="detail">
      <div class="xw-dh">${avatar4(p, 40)}<div class="nm" data-sk="post.${i}.author"><b><span>${esc(p.name)}</span>${p.verified ? badge(p.verified) : ""}</b><span>@${esc(p.handle)}</span></div><span class="xw-pmore">${icon("grok", { s: 20, w: 1.7 })}${icon("dots", { s: 20 })}</span></div>
      ${p.text ? `<div class="xw-dtxt">${fmt(p.text)}</div>` : ""}
      ${media(p.image, `post.${i}`)}
      <div class="xw-dtime"><span>${esc(p.date || "9:41 AM \xB7 Dec 1, 2026")}</span>${views ? ` \xB7 <b>${views}</b> Views` : ""}</div>
      ${actionRow(p, `post.${i}`, !0)}
    </article>
    <div class="xw-rbox">${avatar4(d.me, 40)}<div class="xw-rin" data-sk="replyBox" data-sk-bind="replyDraft" data-placeholder="Post your reply">${esc(d.replyDraft || "")}</div><span class="xw-pbtn${d.replyDraft ? "" : " off"}" data-sk="replyBox.submit">Reply</span></div>
    <div class="xw-feed" data-sk="replies">${replies}</div>`;
  }
  function profile(d) {
    let u = { ...d.me, ...d.profile || {} }, own = u.handle === d.me.handle, posts = d.posts.map((p, i) => [p, i]).filter(([p]) => p.handle === u.handle), tabs = ["Posts", "Replies", "Highlights", "Articles", "Media", "Likes"], bg = typeof u.banner == "string" ? `center/cover url('${esc(u.banner)}')` : `linear-gradient(120deg,${esc((u.banner || [])[0] || "#1d9bf0")},${esc((u.banner || [])[1] || "#7856ff")})`;
    return `<div class="xw-sticky"><div class="xw-bar"><span class="xw-backb" data-sk="back">${icon("back", { s: 20, w: 2 })}</span><div class="pt"><b><span>${esc(u.name)}</span>${u.verified ? badge(u.verified) : ""}</b><small>${full(u.postsCount ?? posts.length)} posts</small></div></div></div>
    <div class="xw-banner" style="background:${bg}"></div>
    <div class="xw-prof">
      <div class="xw-prow2">${avatar4(u, 133, "big")}<span class="xw-obtn${own ? "" : u.following ? " ing" : " fill"}" data-sk="profile.follow">${own ? "Edit profile" : u.following ? "Following" : "Follow"}</span></div>
      <div class="xw-pname"><b><span>${esc(u.name)}</span>${u.verified ? badge(u.verified) : ""}</b><span>@${esc(u.handle)}</span></div>
      ${u.bio ? `<div class="xw-bio">${fmt(u.bio)}</div>` : ""}
      <div class="xw-pmeta">${u.location ? `<span>${icon("pin", { s: 18.75 })}${esc(u.location)}</span>` : ""}${u.url ? `<span>${icon("link", { s: 18.75 })}<span class="xw-a">${esc(u.url)}</span></span>` : ""}<span>${icon("cal", { s: 18.75 })}Joined ${esc(u.joined || "March 2019")}</span></div>
      <div class="xw-ff"><span data-sk="profile.following"><b>${full(u.followingCount ?? 312)}</b> Following</span><span data-sk="profile.followers"><b>${full(u.followers ?? 4821)}</b> Followers</span></div>
    </div>
    <div class="xw-ptabs">${tabs.map((t, k) => `<span class="${(d.profileTab ?? 0) === k ? "on" : ""}" data-sk="profile.tab.${t.toLowerCase()}"><i>${t}</i></span>`).join("")}</div>
    <div class="xw-feed" data-sk="timeline">${posts.map(([p, i]) => postRow(p, i)).join("") || '<div class="xw-empty">No posts yet</div>'}</div>`;
  }
  var defaults10 = {
    theme: "dark",
    // dark ("Lights out") | light
    screen: "home",
    // home | post | profile
    tab: "foryou",
    // foryou | following
    nav: null,
    // force the highlighted left-nav item (default: home)
    open: null,
    // index into posts for the post screen
    me: { name: "Alex Morgan", handle: "alexmorgan_dev", color: "#7856ff" },
    placeholder: "What\u2019s happening?",
    draft: "",
    replyDraft: "",
    query: "",
    unread: { notifications: 3, messages: 0 },
    newPostTime: "now",
    newPostDate: "9:41 AM \xB7 Dec 1, 2026",
    posts: [
      {
        name: "Priya Nair",
        handle: "priyabuilds",
        verified: "blue",
        color: "#f91880",
        time: "2h",
        date: "7:18 AM \xB7 Dec 1, 2026",
        text: `Shipped a tiny CLI that turns meeting notes into tickets.

40 lines of Python, zero dependencies. Write-up here: priyabuilds.dev/notes-cli #buildinpublic`,
        replies: 48,
        reposts: 112,
        likes: 864,
        views: 86400,
        bookmarks: 310,
        comments: [
          { name: "Dev Patel", handle: "devpatel", color: "#00ba7c", time: "2h", text: "This is exactly the kind of tool I keep rewriting every quarter. Stealing it.", replies: 2, reposts: 0, likes: 64, views: 3100 },
          { name: "Mara Okafor", handle: "maraokafor", verified: "blue", color: "#ff7a00", time: "1h", text: "Does it handle action items with no owner? That is always the messy part for us.", replies: 1, reposts: 0, likes: 22, views: 1800 },
          { name: "Priya Nair", handle: "priyabuilds", verified: "blue", color: "#f91880", time: "1h", text: '@maraokafor yes, they land in a "needs owner" column so nothing gets lost.', replies: 0, reposts: 1, likes: 38, views: 1500 },
          { name: "Jonas Weber", handle: "jonasweber", color: "#1d9bf0", time: "45m", text: "Starred. Would love a version that reads from a calendar invite.", replies: 0, reposts: 0, likes: 9, views: 640 },
          { name: "Lena Fischer", handle: "lenafischer", color: "#7856ff", time: "30m", text: "Zero dependencies is the real flex here.", replies: 0, reposts: 0, likes: 17, views: 900 }
        ]
      },
      {
        name: "Lumen Labs",
        handle: "lumenlabs",
        verified: "gold",
        org: !0,
        color: "#14171a",
        time: "4h",
        date: "5:02 AM \xB7 Dec 1, 2026",
        text: "Lumen 2 is here: faster sync, offline mode and a brand-new editor. Rolling out to everyone this week.",
        image: { label: "Lumen 2", colors: ["#1d9bf0", "#7856ff"] },
        replies: 233,
        reposts: 860,
        likes: 5400,
        views: 412e3,
        bookmarks: 1200
      },
      {
        name: "Dev Patel",
        handle: "devpatel",
        color: "#00ba7c",
        time: "5h",
        date: "4:10 AM \xB7 Dec 1, 2026",
        text: "Hot take: most dashboards should be a weekly email.",
        replies: 91,
        reposts: 47,
        likes: 702,
        views: 51200,
        bookmarks: 40
      },
      {
        name: "Sam Rivera",
        handle: "samrivera",
        color: "#ff7a00",
        time: "7h",
        date: "2:33 AM \xB7 Dec 1, 2026",
        text: "Morning run done before the rain. 10K in 52:40, new personal best.",
        replies: 12,
        reposts: 3,
        likes: 188,
        views: 9400
      }
    ],
    pending: [],
    trends: [
      { context: "Technology \xB7 Trending", name: "#DevTools", posts: "24.1K" },
      { context: "Trending in United Kingdom", name: "Offline mode", posts: "8,412" },
      { context: "Sports \xB7 Trending", name: "Marathon season", posts: "12.6K" },
      { context: "Business and finance \xB7 Trending", name: "#Q4Planning", posts: "3,108" }
    ],
    follow: [
      { name: "Babish", handle: "babishshr", color: "#ff7a00" },
      { name: "Proshore", handle: "proshore", verified: "gold", org: !0, color: "#1d9bf0" },
      { name: "Jonas Weber", handle: "jonasweber", color: "#7856ff" }
    ],
    profile: null,
    // {name, handle, bio, location, url, joined, followingCount, followers, banner:[c1,c2]|"path", verified, following}
    toast: null
  };
  function render10(d) {
    let center = d.screen === "post" ? detail(d) : d.screen === "profile" ? profile(d) : home(d);
    return `<div class="xw ${d.theme === "light" ? "light" : ""}"><div class="xw-page" data-sk="page"><div class="xw-cols">
    ${leftNav(d)}<main class="xw-center" data-sk="center">${center}</main>${rightCol(d)}
  </div></div>${d.toast ? `<div class="xw-toast" data-sk="toast"><span>${esc(d.toast)}</span><b>View</b></div>` : ""}</div>`;
  }
  function rr(ctx, top2) {
    let el = null;
    try {
      el = ctx.find("page");
    } catch {
    }
    let y = top2 ?? el?.scrollTop ?? 0;
    ctx.rerender();
    try {
      ctx.find("page").scrollTop = y;
    } catch {
    }
  }
  var postAt = (d, { index = 0, reply } = {}) => reply != null ? (d.posts[d.open ?? 0]?.comments || [])[reply] : d.posts[index];
  async function toggle(ctx, args, flag, count, kind) {
    let p = postAt(ctx.data, args);
    if (!p) throw new Error(`x-web: no post at ${args.reply != null ? `reply ${args.reply}` : `index ${args.index ?? 0}`}`);
    let on = args.on ?? !p[flag];
    on !== !!p[flag] && (p[flag] = on, (typeof p[count] == "number" || p[count] == null) && (p[count] = (p[count] || 0) + (on ? 1 : -1)), p.pop = on ? kind : null, rr(ctx), await ctx.sleep(500), p.pop = null, rr(ctx));
  }
  var mine = (d, text, extra = {}) => ({ name: d.me.name, handle: d.me.handle, verified: d.me.verified, color: d.me.color, avatar: d.me.avatar, time: d.newPostTime, date: d.newPostDate, text, replies: 0, reposts: 0, likes: 0, views: 0, ...extra }), actions10 = {
    /** Post the compose draft: it slides in at the top of the timeline (blue highlight), with a "Your post was sent." toast. args: {toastMs=2600, image, time} */
    async post(ctx, { toastMs = 2600, image, time } = {}) {
      let d = ctx.data;
      if (!d.draft) return;
      let p = mine(d, d.draft, { flash: !0, image, ...time ? { time } : {} });
      d.draft = "", d.screen = "home", d.posts.unshift(p), d.toast = "Your post was sent.", rr(ctx), await ctx.sleep(1500), p.flash = !1, rr(ctx), await ctx.sleep(Math.max(0, toastMs - 1500)), d.toast = null, rr(ctx);
    },
    /** Reply to the open post with replyDraft (post screen). New reply goes to the top of the replies. */
    async reply(ctx) {
      let d = ctx.data, p = d.posts[d.open ?? 0];
      if (!p || !d.replyDraft) return;
      let r = mine(d, d.replyDraft, { flash: !0 });
      (p.comments ||= []).unshift(r), p.replies = (p.replies || 0) + 1, d.replyDraft = "", rr(ctx), await ctx.sleep(1500), r.flash = !1, rr(ctx);
    },
    /** Like / unlike. args: {index} (timeline or open post) or {reply} (reply on the post screen), {on} to force. Heart turns pink with a pop, count +1. */
    async like(ctx, args = {}) {
      await toggle(ctx, args, "liked", "likes", "like");
    },
    /** Repost toggle (green). Same args as like. */
    async repost(ctx, args = {}) {
      await toggle(ctx, args, "reposted", "reposts", "repost");
    },
    /** Bookmark toggle (blue). Same args as like. */
    async bookmark(ctx, args = {}) {
      await toggle(ctx, args, "bookmarked", "bookmarks", "bookmark");
    },
    /** Open a post's page. args: {index} */
    async openPost(ctx, { index = 0 } = {}) {
      let d = ctx.data, y = 0;
      try {
        y = ctx.find("page").scrollTop;
      } catch {
      }
      d._homeY = y, d.screen = "post", d.open = index, rr(ctx, 0);
    },
    /** Back to the timeline (restores its scroll position). */
    async back(ctx) {
      let d = ctx.data, y = d._homeY || 0;
      d.screen = "home", rr(ctx, y);
    },
    /** Open a profile. args: {handle} (default: me) plus any profile fields (bio, followers, ...). */
    async profile(ctx, { handle, ...rest } = {}) {
      let d = ctx.data, h = handle || d.me.handle, src = h === d.me.handle ? d.me : d.posts.find((p) => p.handle === h) || (d.follow || []).find((u) => u.handle === h) || { handle: h, name: h };
      d._homeY = d.screen === "home" ? (() => {
        try {
          return ctx.find("page").scrollTop;
        } catch {
          return 0;
        }
      })() : d._homeY, d.profile = { name: src.name, handle: h, verified: src.verified, color: src.color, avatar: src.avatar, org: src.org, ...d.profile?.handle === h ? d.profile : {}, ...rest }, d.screen = "profile", rr(ctx, 0);
    },
    /** Incoming post: a "Show 1 post" row appears under the composer, then (auto) the post drops into the timeline.
     *  args: {author:{name,handle,verified,color}, text, image, time, showMs=1500, auto=true} */
    async newPost(ctx, { author = {}, text = "", showMs = 1500, auto = !0, ...rest } = {}) {
      let d = ctx.data;
      (d.pending ||= []).push({ name: "Dev Patel", handle: "devpatel", color: "#00ba7c", time: "1s", replies: 0, reposts: 0, likes: 0, views: 0, ...author, text, ...rest }), rr(ctx), auto && (await ctx.sleep(showMs), await actions10.showPosts(ctx));
    },
    /** Reveal pending posts (the "Show N posts" row) at the top of the timeline. */
    async showPosts(ctx) {
      let d = ctx.data, ps = (d.pending || []).map((p) => ({ ...p, flash: !0 }));
      ps.length && (d.pending = [], d.posts.unshift(...ps.reverse()), rr(ctx), await ctx.sleep(1500), ps.forEach((p) => {
        p.flash = !1;
      }), rr(ctx));
    },
    /** Follow toggle in "Who to follow". args: {index} */
    async follow(ctx, { index = 0 } = {}) {
      let u = (ctx.data.follow || [])[index];
      u && (u.following = !u.following, rr(ctx));
    },
    /** Switch For you / Following. args: {tab:"foryou"|"following"} */
    async tab(ctx, { tab = "following" } = {}) {
      ctx.data.tab = tab, rr(ctx);
    },
    async set(ctx, args) {
      Object.assign(ctx.data, args), rr(ctx);
    }
  }, NOTE5 = "Built from memory of x.com (2025-26) plus measurements of an older single-post replica. Needs a screenshot of x.com (dark and light) before it is trusted.", screens10 = {
    home: { status: "inferred", reference: "reference/x-web/README.md", note: `Home timeline: left nav, For you / Following, composer, posts, right column. ${NOTE5}`, example: {} },
    "home-light": { status: "inferred", reference: "reference/x-web/README.md", note: `Light theme, composer with a draft and a "Show 1 post" row. ${NOTE5}`, example: { theme: "light", draft: "Trying the light theme for once", pending: [{ name: "Mara Okafor", handle: "maraokafor", text: "New post" }] } },
    post: { status: "inferred", reference: "reference/x-web/README.md", note: `Single post page: big text, "h:mm AM \xB7 Mon D, YYYY \xB7 N Views", action bar with counts, reply box, replies. ${NOTE5}`, example: { screen: "post", open: 0 } },
    profile: { status: "inferred", reference: "reference/x-web/README.md", note: `Profile: banner, avatar, bio, Following/Followers, tabs. ${NOTE5}`, example: { screen: "profile", profile: { name: "Priya Nair", handle: "priyabuilds", verified: "blue", color: "#f91880", bio: "Building small tools in public. Notes on shipping, Python and coffee. #buildinpublic", location: "Bengaluru", url: "priyabuilds.dev", joined: "June 2017", followingCount: 418, followers: 12900, postsCount: 2140 } } }
  };
  registerApp("x-web", { label: "X", dockIcon: "chrome", menus: ["File", "Edit", "View", "History", "Bookmarks", "Profiles", "Tab", "Window", "Help"], defaults: defaults10, render: render10, actions: actions10, screens: screens10, size: [1600, 900] });

  // src/platforms/ios-apps.js
  var G = {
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
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8l1.6 2.3 2.7-.6.6 2.7 2.4 1.4-1.2 2.5 1.2 2.5-2.4 1.4-.6 2.7-2.7-.6L12 21.2l-1.6-2.3-2.7.6-.6-2.7-2.4-1.4 1.2-2.5-1.2-2.5 2.4-1.4.6-2.7 2.7.6z"/>'
  }, ic2 = (n, s = 24, w = 2, cls = "") => `<svg class="ih-g ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${G[n] || ""}</svg>`, PLANE = '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.4l17.4-7.5a1 1 0 0 0 0-1.8L3.4 3.6a.9.9 0 0 0-1.2 1.1L4.6 11l9 1-9 1-2.4 6.3a.9.9 0 0 0 1.2 1.1z"/></svg>', kb = (d, dark) => d.keyboard ? `<div class="ih-kb">${keyboard({ dark })}</div>` : "", lines = (t) => esc(t).replace(/\n/g, "<br>"), COLORS6 = ["#25d366", "#53bdeb", "#ffb02e", "#ff6f61", "#a78bfa", "#06cf9c", "#f472b6", "#fb923c"], hue = (name) => COLORS6[[...String(name)].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS6.length], av = (cls, name, size, color, extra = "") => `<span class="${cls}" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.42)}px;${color ? `background:${color};` : ""}${extra}">${esc(initials(name))}</span>`, chatActions = {
    /** Tap the field: keyboard up. */
    async focus(ctx) {
      ctx.data.keyboard = !0, ctx.rerender();
    },
    /** Keyboard down. */
    async blur(ctx) {
      ctx.data.keyboard = !1, ctx.rerender();
    },
    async typing(ctx, { on = !0 } = {}) {
      ctx.data.typing = on, ctx.rerender();
    },
    async screen(ctx, { screen }) {
      ctx.data.screen = screen, ctx.rerender();
    },
    async set(ctx, args) {
      Object.assign(ctx.data, args), ctx.rerender();
    }
  }, homeDefaults = {
    wallpaper: "",
    // image path/URL; empty = built-in gradient
    apps: ["facetime", "calendar", "photos", "camera", "mail", "notes", "reminders", "clock", "weather", "maps", "appstore", "settings", "whatsapp", "signal", "claude", "gmail"],
    dock: ["phone", "safari", "messages", "music"],
    badges: {},
    // {whatsapp: 3}
    labels: {},
    // override labels {claude: 'Claude'}
    icons: {},
    // custom icon images {name: 'path.png'}
    pager: "dots",
    // dots | search (iOS 17+ "Search" pill)
    pages: 2,
    page: 0,
    weekday: "Tuesday",
    date: "1",
    pressed: null
    // app name drawn dimmed (tap feedback)
  };
  function homeIcon(d, name, inDock) {
    let badge2 = d.badges?.[name];
    return `<div class="ih-app${d.pressed === name ? " down" : ""}" data-sk="app.${esc(name)}"><span class="ih-ic">${appIcon2(name, { size: 62, weekday: d.weekday, date: d.date, image: d.icons?.[name] })}${badge2 ? `<em class="ih-badge">${esc(badge2)}</em>` : ""}</span>${inDock ? "" : `<span class="ih-lb">${esc(d.labels?.[name] || APP_LABELS[name] || name)}</span>`}</div>`;
  }
  function homeRender(d) {
    let wp = d.wallpaper ? `background:#000 url("${esc(d.wallpaper)}") center/cover` : "", pager = d.pager === "search" ? `<div class="ih-search" data-sk="search">${ic2("search", 13, 2.4)}<span>Search</span></div>` : `<div class="ih-dots" data-sk="dots">${Array.from({ length: d.pages }, (_, i) => `<i class="${i === d.page ? "on" : ""}"></i>`).join("")}</div>`;
    return `<div class="ih" style="${wp}"><div class="ih-grid">${d.apps.map((a) => homeIcon(d, a)).join("")}</div>${pager}
    <div class="ih-dock" data-sk="dock">${d.dock.map((a) => homeIcon(d, a, !0)).join("")}</div></div>`;
  }
  var homeActions = {
    /** Tap feedback on an icon. args: {app} */
    async press(ctx, { app }) {
      ctx.data.pressed = app, ctx.rerender(), await ctx.sleep(180), ctx.data.pressed = null, ctx.rerender();
    },
    /** Set a red badge. args: {app, count} (0 removes it) */
    async badge(ctx, { app, count }) {
      ctx.data.badges = { ...ctx.data.badges, [app]: count }, ctx.rerender();
    },
    async set(ctx, args) {
      Object.assign(ctx.data, args), ctx.rerender();
    }
  };
  registerApp("ios-home", {
    label: "Home Screen",
    device: "ios",
    statusBar: () => "light",
    defaults: homeDefaults,
    render: homeRender,
    actions: homeActions,
    screens: {
      home: { status: "inferred", reference: null, note: "iOS 18 home screen from memory: 4-column grid, page dots, translucent dock. App icons are own simplified drawings (no vendor artwork). Needs a screenshot.", example: { badges: { whatsapp: 2 } } },
      "home-search": { status: "inferred", reference: null, note: 'Same with the iOS 17+ "Search" pill instead of page dots.', example: { pager: "search" } }
    }
  });
  var WTICK = (state) => `<svg class="wi-tick ${state}" viewBox="0 0 16 11" width="16" height="11">${state === "sent" ? '<path d="M11.1.7L4.9 7.1 2.8 5.4l-.9 1 3 2.4 7.1-7.2z"/>' : '<path d="M11.1.7L4.9 7.1 2.8 5.4l-.9 1 3 2.4 7.1-7.2zM15.1.7L8.9 7.1l-.6-.5-.8.9 1.4 1.2 7.1-7.2z"/>'}</svg>`, waDefaults = {
    theme: "dark",
    screen: "chat",
    // chat | chats
    contact: { name: "Sherpa", status: "online", color: "#25d366" },
    messages: [],
    draft: "",
    typing: !1,
    keyboard: !1,
    day: "",
    clock: "9:41",
    backCount: 0,
    chats: [
      { name: "Priya Nair", last: "See you at 7 then", time: "08:12" },
      { name: "Hiking group", last: "Dev: Photos are up", time: "Yesterday", unread: 3 },
      { name: "Dev Patel", last: "Voice message", time: "Yesterday", ticks: "read" },
      { name: "Family", last: "Dinner on Sunday?", time: "Monday" },
      { name: "Book club", last: "Next one is in December", time: "28/11/2026" }
    ],
    archived: 2,
    filter: "All"
  };
  function waBubble(m, i, all) {
    let me = m.from === "me", prev = all[i - 1], first = !prev || prev.from !== m.from;
    return `<div class="wi-b ${me ? "out" : "in"}${first ? " first" : ""}" data-sk="msg.${i}"><span class="tx">${lines(m.text)}</span><span class="mt">${esc(m.time || "")}${me ? WTICK(m.ticks || "read") : ""}</span></div>`;
  }
  function waChat(d) {
    let c = d.contact, dark = d.theme !== "light", send = `<span class="wi-send" data-sk="send"><i class="e">${ic2("mic", 21, 2)}</i><i class="f">${PLANE}</i></span>`;
    return `<div class="wi-head"><span class="wi-back" data-sk="back">${ic2("back", 24, 2.6)}${d.backCount ? `<b>${esc(d.backCount)}</b>` : ""}</span>
      <span class="wi-who" data-sk="header">${av("wi-av", c.name, 36, c.color || hue(c.name))}<span class="nm"><b>${esc(c.name)}</b><small data-sk="status">${d.typing ? "typing\u2026" : esc(c.status || "")}</small></span></span>
      <span class="wi-hi" data-sk="video">${ic2("video", 27, 1.8)}</span><span class="wi-hi" data-sk="call">${ic2("phone", 23, 1.8)}</span></div>
    <div class="wi-msgs" data-sk="messages" data-sk-scroll="bottom">${d.day ? `<div class="wi-day">${esc(d.day)}</div>` : ""}${d.messages.map(waBubble).join("")}${d.typing ? '<div class="wi-b in first wi-typing"><i></i><i></i><i></i></div>' : ""}</div>
    <div class="wi-bar${d.keyboard ? " kb" : ""}"><span class="wi-plus" data-sk="attach">${ic2("plus", 26, 2)}</span>
      <div class="wi-field" data-sk="field"><span class="wi-emo" data-sk="emoji">${ic2("smile", 22, 1.7)}</span><div class="wi-input" data-sk="input" data-sk-bind="draft" data-placeholder="Message">${esc(d.draft)}</div></div>${send}</div>${kb(d, dark)}`;
  }
  function waRow(c, i) {
    return `<div class="wi-row" data-sk="chat.${i}">${av("wi-av", c.name, 52, c.color || hue(c.name))}<div class="wi-rt"><div class="r1"><b>${esc(c.name)}</b><span class="${c.unread ? "g" : ""}">${esc(c.time || "")}</span></div><div class="r2"><span>${c.ticks ? WTICK(c.ticks) : ""}${esc(c.last || "")}</span>${c.unread ? `<em>${esc(c.unread)}</em>` : ""}</div></div></div>`;
  }
  function waChats(d) {
    let last = d.messages[d.messages.length - 1], c = d.contact, rows = [...last || d.typing ? [{ name: c.name, color: c.color, last: d.typing ? "typing\u2026" : last.text, time: last?.time || d.clock, ticks: !d.typing && last?.from === "me" ? last.ticks || "read" : null, unread: 0 }] : [], ...d.chats], tabs = [["updates", "status", "Updates"], ["calls", "phone", "Calls"], ["communities", "people", "Communities"], ["chats", "chats", "Chats"], ["settings", "gear", "Settings"]];
    return `<div class="wi-lhead"><span class="wi-circ" data-sk="more">${ic2("dots", 20, 2)}</span><span class="sp"></span><span class="wi-circ" data-sk="camera">${ic2("camera", 20, 1.8)}</span><span class="wi-circ g" data-sk="new">${ic2("plus", 18, 2.6)}</span></div>
    <div class="wi-list" data-sk="list"><h1>Chats</h1><div class="wi-search" data-sk="search">${ic2("search", 17, 2.2)}<span>Ask Meta AI or Search</span></div>
      <div class="wi-chips">${["All", "Unread", "Favourites", "Groups"].map((f) => `<span class="${d.filter === f ? "on" : ""}" data-sk="filter.${f.toLowerCase()}">${f}</span>`).join("")}<span class="pl">${ic2("plus", 14, 2.4)}</span></div>
      ${d.archived ? `<div class="wi-arch" data-sk="archived">${ic2("archive", 20, 1.7)}<b>Archived</b><span>${esc(d.archived)}</span></div>` : ""}
      ${rows.map(waRow).join("")}</div>
    <div class="wi-tabs">${tabs.map(([k, g, l]) => `<span class="${k === "chats" ? "on" : ""}" data-sk="tab.${k}">${ic2(g, 25, 1.7)}<small>${l}</small></span>`).join("")}</div>`;
  }
  function waRender(d) {
    return `<div class="wi ${d.theme === "light" ? "light" : ""} ${d.screen === "chats" ? "wi-chats" : ""}">${d.screen === "chats" ? waChats(d) : waChat(d)}</div>`;
  }
  var waActions = {
    ...chatActions,
    /** Send the draft (or args.text). Ticks go sent → delivered → read. args: {read=true} */
    async send(ctx, { read = !0, text } = {}) {
      let d = ctx.data, t = text || d.draft;
      if (!t) return;
      let m = { from: "me", text: t, time: d.clock, ticks: "sent" };
      d.messages.push(m), d.draft = "", ctx.rerender(), await ctx.sleep(500), m.ticks = "delivered", ctx.rerender(), read && (await ctx.sleep(700), m.ticks = "read", ctx.rerender());
    },
    /** Incoming message with "typing…" in the header first. args: {text, typingMs=1200, time} */
    async receive(ctx, { text, typingMs = 1200, time }) {
      let d = ctx.data;
      d.typing = !0, ctx.rerender(), await ctx.sleep(typingMs), d.typing = !1, d.messages.push({ from: "them", text, time: time || d.clock }), ctx.rerender();
    }
  }, waExample = { messages: [
    { from: "them", text: `Script v3 is ready for your approval.
1. Approve v3, or what should change?
2. Keep row 8, or cut it?`, time: "20:15" },
    { from: "me", text: "Approve v3", time: "20:20", ticks: "read" }
  ] };
  registerApp("whatsapp-ios", {
    label: "WhatsApp",
    device: "ios",
    statusBar: (d) => d.theme === "light" ? "dark" : "light",
    defaults: waDefaults,
    render: waRender,
    actions: waActions,
    screens: {
      chat: { status: "partial", reference: "reference/ios/README.md", note: "Dark chat copied from an open-mock screenshot (header, bubble and bar colours sampled). Real WhatsApp iOS shows camera + mic outside the field when empty; send a real screenshot to make it exact.", example: waExample },
      "chat-light": { status: "inferred", reference: null, note: "Light theme colours from WhatsApp web/desktop light; iOS layout as dark. Needs a screenshot.", example: { theme: "light", ...waExample } },
      "chat-keyboard": { status: "inferred", reference: null, note: "Chat with the iOS keyboard up and a draft. Keyboard drawn from memory.", example: { ...waExample, keyboard: !0, draft: "Keep row 8" } },
      chats: { status: "inferred", reference: null, note: "Chats list (2024+ iOS layout: large title, search, filter chips, tab bar) from memory. Needs a screenshot.", example: { screen: "chats", ...waExample } }
    }
  });
  var SCHECK = (s) => s === "read" ? '<svg class="si-st" width="17" height="11" viewBox="0 0 17 11"><circle cx="5.5" cy="5.5" r="5" fill="currentColor"/><circle cx="11.5" cy="5.5" r="5" fill="currentColor" stroke="var(--obg)" stroke-width="1"/><path d="M8.8 5.6l1.9 1.9 3.3-3.4" fill="none" stroke="var(--obg)" stroke-width="1.3"/></svg>' : s === "delivered" ? '<svg class="si-st" width="17" height="11" viewBox="0 0 17 11" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="5.5" cy="5.5" r="4.6"/><circle cx="11.5" cy="5.5" r="4.6" fill="var(--obg)"/><path d="M9.2 5.6l1.6 1.6 2.8-2.9"/></svg>' : '<svg class="si-st" width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="5.5" cy="5.5" r="4.6"/><path d="M3.3 5.6l1.6 1.6 2.8-2.9"/></svg>', sgDefaults = {
    theme: "light",
    contact: { name: "Priya Nair", color: "" },
    messages: [],
    draft: "",
    typing: !1,
    keyboard: !1,
    day: "Today",
    clock: "9:41"
  };
  function sgRender(d) {
    let c = d.contact, dark = d.theme === "dark", msgs = d.messages.map((m, i) => {
      let me = m.from === "me", nx = d.messages[i + 1], pv = d.messages[i - 1];
      return `<div class="si-b ${`${me ? "out" : "in"}${pv && pv.from === m.from ? " cont" : ""}${nx && nx.from === m.from ? " more" : ""}`}" data-sk="msg.${i}"><span class="tx">${lines(m.text)}</span><span class="mt">${esc(m.time || "")}${me ? SCHECK(m.ticks || "read") : ""}</span></div>`;
    }).join(""), right = `<span class="si-e"><span class="si-ib" data-sk="camera">${ic2("camera", 25, 1.7)}</span><span class="si-ib" data-sk="mic">${ic2("mic", 24, 1.8)}</span></span><span class="si-sendb" data-sk="send">${ic2("up", 19, 2.6)}</span>`;
    return `<div class="si ${dark ? "dark" : ""}">
    <div class="si-head"><span class="si-back" data-sk="back">${ic2("back", 24, 2.6)}</span>
      <span class="si-who" data-sk="header">${av("si-av", c.name, 32, c.color || "")}<b>${esc(c.name)}</b></span>
      <span class="si-hi" data-sk="video">${ic2("video", 26, 1.7)}</span><span class="si-hi" data-sk="call">${ic2("phone", 22, 1.7)}</span></div>
    <div class="si-msgs" data-sk="messages" data-sk-scroll="bottom">${d.day ? `<div class="si-day">${esc(d.day)}</div>` : ""}${msgs}${d.typing ? '<div class="si-b in si-typing"><i></i><i></i><i></i></div>' : ""}</div>
    <div class="si-bar${d.keyboard ? " kb" : ""}"><span class="si-ib" data-sk="attach">${ic2("plus", 26, 1.8)}</span>
      <div class="si-field" data-sk="field"><div class="si-input" data-sk="input" data-sk-bind="draft" data-placeholder="Message">${esc(d.draft)}</div><span class="si-stk" data-sk="sticker">${ic2("sticker", 21, 1.7)}</span></div>${right}</div>${kb(d, dark)}</div>`;
  }
  var sgActions = {
    ...chatActions,
    /** Send the draft (or args.text). Status sent → delivered → read. args: {read=true} */
    async send(ctx, { read = !0, text } = {}) {
      let d = ctx.data, t = text || d.draft;
      if (!t) return;
      let m = { from: "me", text: t, time: d.clock, ticks: "sent" };
      d.messages.push(m), d.draft = "", ctx.rerender(), await ctx.sleep(500), m.ticks = "delivered", ctx.rerender(), read && (await ctx.sleep(800), m.ticks = "read", ctx.rerender());
    },
    /** Incoming message with a typing bubble first. args: {text, typingMs=1200, time} */
    async receive(ctx, { text, typingMs = 1200, time }) {
      let d = ctx.data;
      d.typing = !0, ctx.rerender(), await ctx.sleep(typingMs), d.typing = !1, d.messages.push({ from: "them", text, time: time || d.clock }), ctx.rerender();
    }
  }, sgExample = { messages: [
    { from: "them", text: "Are we still on for the review at 3?", time: "9:32" },
    { from: "me", text: "Yes! I'll bring the new draft.", time: "9:35", ticks: "read" },
    { from: "me", text: "Sending it over now", time: "9:35", ticks: "read" }
  ] };
  registerApp("signal-ios", {
    label: "Signal",
    device: "ios",
    statusBar: (d) => d.theme === "dark" ? "light" : "dark",
    defaults: sgDefaults,
    render: sgRender,
    actions: sgActions,
    screens: {
      chat: { status: "inferred", reference: null, note: "Signal iOS conversation from memory (blue #2c6bed outgoing, grey incoming, + / field / camera / mic composer). Needs a screenshot.", example: sgExample },
      "chat-dark": { status: "inferred", reference: null, note: "Dark theme, from memory. Needs a screenshot.", example: { theme: "dark", ...sgExample } }
    }
  });
  var SPARK = (s, color = "#d97757", cls = "") => `<svg class="ci-spark ${cls}" width="${s}" height="${s}" viewBox="0 0 60 60">${spark(color, 22, 30, 30, 5.2)}</svg>`, clDefaults = {
    theme: "light",
    title: "",
    user: { name: "Alex" },
    greeting: "",
    // greeting: empty = "How can I help you this morning, <name>?"
    messages: [],
    draft: "",
    thinking: !1,
    streaming: !1,
    keyboard: !1,
    model: "Opus 4.5"
  };
  function clRender(d) {
    let dark = d.theme === "dark", empty = !d.messages.length, msgs = d.messages.map((m, i) => m.role === "user" ? `<div class="ci-user" data-sk="msg.${i}">${lines(m.text)}</div>` : `<div class="ci-ai" data-sk="msg.${i}">${md(m.text)}${m.streaming ? "" : `<div class="ci-acts">${ic2("copy", 18, 1.6)}${ic2("thumb", 18, 1.6)}${ic2("thumbd", 18, 1.6)}${ic2("retry", 18, 1.6)}</div>`}</div>`).join(""), body = empty ? `<div class="ci-empty" data-sk="greeting">${SPARK(44)}<h1>${esc(d.greeting || (d.user?.name ? `How can I help you this morning, ${d.user.name}?` : "How can I help you today?"))}</h1></div>` : `<div class="ci-msgs" data-sk="messages" data-sk-scroll="bottom">${msgs}${d.thinking || d.streaming ? `<div class="ci-think">${SPARK(26, "#d97757", "spin")}</div>` : ""}</div>`, act = d.thinking || d.streaming ? '<span class="ci-go stop" data-sk="send"><i></i></span>' : `<span class="ci-e"><span class="ci-mic" data-sk="mic">${ic2("mic", 20, 1.8)}</span><span class="ci-go voice" data-sk="voice">${ic2("wave", 18, 2.2)}</span></span><span class="ci-go ci-f" data-sk="send">${ic2("up", 18, 2.6)}</span>`;
    return `<div class="ci ${dark ? "dark" : ""}">
    <div class="ci-top"><span class="ci-tb" data-sk="menu">${ic2("menu", 24, 2)}</span><span class="ci-ttl" data-sk="title">${esc(d.title || "")}${d.title ? ic2("chevd", 12, 2.4) : ""}</span><span class="ci-tb" data-sk="new">${ic2("compose", 23, 1.8)}</span></div>
    ${body}
    <div class="ci-dock${d.keyboard ? " kb" : ""}"><div class="ci-box" data-sk="box"><div class="ci-input" data-sk="input" data-sk-bind="draft" data-placeholder="${empty ? "Chat with Claude" : "Reply to Claude"}">${esc(d.draft)}</div>
      <div class="ci-row"><span class="ci-rb" data-sk="plus">${ic2("plus", 20, 1.9)}</span><span class="ci-rb" data-sk="tools">${ic2("sliders", 20, 1.8)}</span><span class="sp"></span><span class="ci-model" data-sk="model">${esc(d.model)}${ic2("chevd", 11, 2.4)}</span>${act}</div></div></div>${kb(d, dark)}</div>`;
  }
  var clActions = {
    ...chatActions,
    /** Your draft (or args.text) becomes a user message; Claude starts "thinking"; keyboard goes down. */
    async send(ctx, { text } = {}) {
      let d = ctx.data, t = text || d.draft;
      t && (d.messages.push({ role: "user", text: t }), d.draft = "", d.thinking = !0, d.keyboard = !1, ctx.rerender());
    },
    /** Stream an assistant reply word by word. args: {text, wps=14, title} */
    async reply(ctx, { text = "", wps = 14, title }) {
      let d = ctx.data;
      title && (d.title = title), d.thinking = !1;
      let msg = { role: "assistant", text: "", streaming: !0 };
      d.messages.push(msg), d.streaming = !0;
      let words = text.split(/(\s+)/);
      for (let i = 0; i < words.length; i++)
        msg.text += words[i], !ctx.instant && i % 2 === 0 && (ctx.rerender(), await ctx.sleep(1e3 / wps));
      msg.streaming = !1, d.streaming = !1, ctx.rerender();
    },
    async thinking(ctx, { on = !0 } = {}) {
      ctx.data.thinking = on, ctx.rerender();
    },
    async newChat(ctx) {
      Object.assign(ctx.data, { messages: [], title: "", draft: "", thinking: !1, streaming: !1 }), ctx.rerender();
    }
  }, clExample = { title: "Weekend trip ideas", messages: [
    { role: "user", text: "Plan a relaxed weekend in Lisbon for two." },
    { role: "assistant", text: `Here's an easy-going plan:

**Saturday**

- Morning in Alfama, ride tram 28
- Sunset at a miradouro

**Sunday**

- Bel\xE9m pastries, then the riverside walk to LX Factory

Want restaurant picks too?` }
  ] };
  registerApp("claude-ios", {
    label: "Claude",
    device: "ios",
    statusBar: (d) => d.theme === "dark" ? "light" : "dark",
    defaults: clDefaults,
    render: clRender,
    actions: clActions,
    screens: {
      chat: { status: "inferred", reference: null, note: "Claude iOS chat from memory: menu / title / new-chat top bar, right-aligned user bubble, plain assistant text, rounded composer. Real app uses a serif for the greeting (not bundled). Needs a screenshot.", example: clExample },
      "chat-dark": { status: "inferred", reference: null, note: "Dark theme (#262624), from memory. Needs a screenshot.", example: { theme: "dark", ...clExample } },
      empty: { status: "inferred", reference: null, note: "New chat greeting with the Claude spark. From memory. Needs a screenshot.", example: {} }
    }
  });
  var imDefaults = {
    theme: "light",
    contact: { name: "Priya Nair" },
    messages: [],
    draft: "",
    typing: !1,
    keyboard: !1,
    service: "iMessage",
    stamp: "Today 9:41",
    clock: "9:41",
    backCount: 0,
    receipt: "Delivered"
    // under your last message: Delivered | Read 9:41 | ''
  };
  function imRender(d) {
    let c = d.contact, dark = d.theme === "dark", n = d.messages.length, msgs = d.messages.map((m, i) => {
      let me = m.from === "me", nx = d.messages[i + 1], pv = d.messages[i - 1], tail = !nx || nx.from !== m.from, cls = `${me ? "out" : "in"}${tail ? " tail" : ""}${pv && pv.from !== m.from ? " gap" : ""}`, rc = me && i === n - 1 && d.receipt ? `<div class="im-rc" data-sk="receipt">${esc(d.receipt)}</div>` : "";
      return `<div class="im-b ${cls}" data-sk="msg.${i}">${lines(m.text)}</div>${rc}`;
    }).join(""), [s1, ...s2] = String(d.stamp || "").split(" "), right = `<span class="im-mic" data-sk="mic">${ic2("mic", 21, 1.8)}</span><span class="im-go" data-sk="send">${ic2("up", 17, 2.8)}</span>`;
    return `<div class="im ${dark ? "dark" : ""}">
    <div class="im-head"><span class="im-back" data-sk="back">${ic2("back", 25, 2.6)}${d.backCount ? `<b>${esc(d.backCount)}</b>` : ""}</span>
      <span class="im-who" data-sk="header">${av("im-av", c.name, 54, c.color || "")}<span class="nm">${esc(c.name)}${ic2("chevr", 9, 3)}</span></span>
      <span class="im-vid" data-sk="video">${ic2("video", 27, 1.9)}</span></div>
    <div class="im-msgs" data-sk="messages" data-sk-scroll="bottom">${d.stamp ? `<div class="im-stamp">${esc(d.service)}<br><b>${esc(s1)}</b> ${esc(s2.join(" "))}</div>` : ""}${msgs}${d.typing ? `<div class="im-b in tail${n && d.messages[n - 1].from === "me" ? " gap" : ""} im-typing"><i></i><i></i><i></i></div>` : ""}</div>
    <div class="im-bar${d.keyboard ? " kb" : ""}"><span class="im-plus" data-sk="attach">${ic2("plus", 20, 2.2)}</span>
      <div class="im-field" data-sk="field"><div class="im-input" data-sk="input" data-sk-bind="draft" data-placeholder="${esc(d.service)}">${esc(d.draft)}</div>${right}</div></div>${kb(d, dark)}</div>`;
  }
  var imActions = {
    ...chatActions,
    /** Send the draft (or args.text). Receipt shows "Delivered", then "Read <clock>" if read:true. */
    async send(ctx, { read = !1, text } = {}) {
      let d = ctx.data, t = text || d.draft;
      t && (d.receipt = "", d.messages.push({ from: "me", text: t }), d.draft = "", ctx.rerender(), await ctx.sleep(450), d.receipt = "Delivered", ctx.rerender(), read && (await ctx.sleep(900), d.receipt = `Read ${d.clock}`, ctx.rerender()));
    },
    /** Incoming message with a typing bubble first. args: {text, typingMs=1200} */
    async receive(ctx, { text, typingMs = 1200 }) {
      let d = ctx.data;
      d.typing = !0, ctx.rerender(), await ctx.sleep(typingMs), d.typing = !1, d.messages.push({ from: "them", text }), ctx.rerender();
    }
  }, imExample = { messages: [
    { from: "them", text: "Are you coming to the farmers market tomorrow?" },
    { from: "them", text: "They have the good peaches again" },
    { from: "me", text: "Yes! What time?" },
    { from: "them", text: "Around 10?" },
    { from: "me", text: "Perfect, see you there" }
  ] };
  registerApp("imessage", {
    label: "Messages",
    device: "ios",
    statusBar: (d) => d.theme === "dark" ? "light" : "dark",
    defaults: imDefaults,
    render: imRender,
    actions: imActions,
    screens: {
      chat: { status: "inferred", reference: null, note: "iOS 18 Messages conversation from memory (centered avatar header, blue/grey bubbles with tails, Delivered receipt, + and iMessage pill). Needs a screenshot.", example: imExample },
      "chat-keyboard": { status: "inferred", reference: null, note: "With keyboard and a draft. From memory.", example: { ...imExample, keyboard: !0, draft: "On my way" } }
    }
  });

  // src/platforms/social-wall.js
  var CARD_W = 600, defaults11 = {
    area: { x: 60, y: 64, w: 1800, h: 880 },
    // where the cards may go (below the menu bar, above the Dock)
    gap: 40,
    tilt: 3,
    maxScale: 1.2,
    seed: 7,
    shown: null,
    // number of visible cards (null = all). The `stamp` action reveals the next one
    posts: [
      { platform: "x", name: "Mira Okafor", handle: "miraokafor", verified: "blue", time: "Nov 26", text: "Shipped the new onboarding today. Signups that finish setup went from 41% to 63% in the first week.", replies: 312, reposts: 1840, likes: 12600, views: 94e4 },
      { platform: "facebook", name: "Daniel Reyes", verified: !0, time: "October 22", text: `We just wrapped our biggest quarter yet. Thank you to everyone who tried the beta, sent feedback and stuck with us through the rough first version.
Here is what we learned, and what comes next:`, more: "The short version: people want fewer settings and faster answers. So that is what we built\u2026", likes: 82900, comments: 18100, shares: 4400, reactions: ["like", "love"], viewMore: !0 },
      { platform: "x", name: "Sam Lindqvist", handle: "samlindq", time: "3h", text: "Hot take: most dashboards should be a weekly email.", replies: 88, reposts: 402, likes: 5100, views: 21e4 },
      { platform: "facebook", name: "Priya Nair", time: "2 hours ago", text: "Our team switched to a four-day week in March. Six months later, output is up and nobody wants to go back.", likes: 2300, comments: 410, shares: 96, reactions: ["like", "love"] },
      { platform: "linkedin", name: "Leah Martins", verified: !0, degree: "2nd", headline: "I help small teams ship faster websites", time: "8h", follow: !0, text: `A regional clinic network is looking for a web design partner.

$40K\u2013$70K budget.

Accessible redesign (WCAG 2.2 AA), patient-first navigation, and support for four languages.

Link in comments \u{1F447}`, likes: 147, comments: 77, reposts: 1, reactions: ["like", "celebrate", "love"] },
      { platform: "x", name: "Ada Brooks", handle: "adabuilds", verified: "blue", time: "Dec 2", text: "If your product needs a tutorial, the tutorial is the product. Fix the first five minutes.", replies: 140, reposts: 960, likes: 8800, views: 512e3 },
      { platform: "youtube", comments: [{ name: "@tomasbuilds", time: "2w ago", text: "This is the clearest explanation of this I have found. Bookmarking it for the whole team.", likes: 117, replies: 8 }] },
      { platform: "instagram", comments: [{ name: "noor.makes", time: "1m", text: "This is so clean \u{1F525}", likes: 12 }, { name: "jules_outdoors", time: "5h", text: "Saving this for later", likes: 2, replies: 2 }] },
      { platform: "tiktok", count: 98, comments: [{ name: "Kai Moreno", time: "Aug 12", text: "Tried this today and it actually worked. Why did nobody tell me sooner?", likes: 1200 }, { name: "Lena Fox", creator: !0, reply: !0, time: "Aug 12", text: "right!!! i was so skeptical at first", likes: 885 }], moreReplies: 12 }
    ]
  }, fi = (d, s = 20, fill = "none") => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`, FB = {
    like: '<path d="M7.5 10.5v9.8H4.4a1 1 0 0 1-1-1v-7.8a1 1 0 0 1 1-1zM7.5 10.5l3.6-6.7c1.6 0 2.7 1.3 2.4 2.9l-.6 3h5.3a2 2 0 0 1 2 2.4l-1.3 6.6a2 2 0 0 1-2 1.6H7.5"/>',
    comment: '<path d="M12 3.6c4.9 0 8.6 3.4 8.6 7.8S16.9 19.2 12 19.2c-1 0-2-.1-2.9-.4L4.6 20.6l1.2-3.7C4.3 15.4 3.4 13.5 3.4 11.4c0-4.4 3.7-7.8 8.6-7.8z"/>',
    share: '<path d="M13.4 4.6l7.4 6.6-7.4 6.6v-3.9c-4.6 0-7.6 1.3-9.6 4.6.6-5.1 3.3-9 9.6-9.6z"/>',
    globe: '<circle cx="12" cy="12" r="8.6"/><path d="M3.6 12h16.8M12 3.4c2.4 2.4 3.4 5.3 3.4 8.6s-1 6.2-3.4 8.6c-2.4-2.4-3.4-5.3-3.4-8.6s1-6.2 3.4-8.6z"/>',
    dots: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>'
  }, REACT = {
    like: '<circle cx="9" cy="9" r="9" fill="#0866ff"/><path d="M5.2 8.2h1.7v4.9H5.2zM7.6 13.1V8.2l2-3.3c.8 0 1.2.6 1.1 1.4l-.3 1.5h2.5c.6 0 1 .5.9 1.1l-.6 3.2c-.1.6-.6 1-1.2 1z" fill="#fff"/>',
    love: '<circle cx="9" cy="9" r="9" fill="#f33e58"/><path d="M9 13.4c-3-2-4.2-3.6-4.1-5.1.1-1.3 1.1-2.1 2.2-2.1.8 0 1.4.4 1.9 1.1.5-.7 1.1-1.1 1.9-1.1 1.1 0 2.1.8 2.2 2.1.1 1.5-1.1 3.1-4.1 5.1z" fill="#fff"/>'
  }, COLORS7 = ["#0866ff", "#e4405f", "#31a24c", "#f7b928", "#8a3ffc"], hash3 = (s) => [...String(s)].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7), fbAvatar = (p) => p.avatar ? `<img class="fb-av" src="${esc(p.avatar)}" alt="">` : `<span class="fb-av" style="background:${esc(p.color || COLORS7[hash3(p.name) % COLORS7.length])}">${esc(initials(p.name))}</span>`;
  function facebook(p, key) {
    let paras = String(p.text || "").split(`
`);
    return p.more && paras.push(`${esc(p.more).replace(/…$/, "")}\u2026 <b class="fb-more">See more</b>`), `<article class="fb-card" data-sk="${key}.card">
    <div class="fb-head">${fbAvatar(p)}<div class="fb-who"><div class="fb-name">${esc(p.name)}${p.verified ? '<svg class="fb-check" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#0866ff"/><path d="M4.6 8.2l2.3 2.3 4.6-4.8" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ""}</div>
      <div class="fb-time">${esc(p.time || "")} \xB7 ${fi(FB.globe, 12)}</div></div><span class="fb-dots">${fi(FB.dots, 20)}</span></div>
    <div class="fb-txt">${paras.map((t, i) => `<p>${i === paras.length - 1 && p.more ? t : esc(t)}</p>`).join("")}</div>
    <div class="fb-acts"><span>${fi(FB.like)}${abbr(p.likes)}</span><span>${fi(FB.comment)}${abbr(p.comments)}</span><span>${fi(FB.share)}${abbr(p.shares)}</span>
      <span class="fb-react">${(p.reactions || []).map((r) => REACT[r] ? `<svg width="18" height="18" viewBox="0 0 18 18">${REACT[r]}</svg>` : "").join("")}</span></div>
    ${p.viewMore ? '<div class="fb-view">View more comments</div>' : ""}
  </article>`;
  }
  var LI = {
    like: '<path d="M7.6 10.4v9.6H4.2V10.4zM7.6 10.4l3.8-6.6c1.5 0 2.5 1.2 2.2 2.7l-.6 3h5.4a1.9 1.9 0 0 1 1.9 2.3l-1.4 6.6a1.9 1.9 0 0 1-1.9 1.6H7.6"/>',
    comment: '<path d="M4 5.6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9.2a2 2 0 0 1-2 2h-6.2L7 20.6v-3.8H6a2 2 0 0 1-2-2z"/>',
    repost: '<path d="M7 6.4h9.6a2.4 2.4 0 0 1 2.4 2.4v4.4M16.4 3.6L19 6.4l-2.6 2.8M17 17.6H7.4A2.4 2.4 0 0 1 5 15.2v-4.4M7.6 20.4L5 17.6l2.6-2.8"/>',
    send: '<path d="M20.6 3.4L3.6 10l7 3.4 3.4 7zM10.6 13.4l10-10"/>',
    shield: '<path d="M12 3.4l7 2.6v5.6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>'
  }, LI_REACT = { like: "#378fe9", celebrate: "#6dae4f", love: "#df704d", support: "#bba9d1", insightful: "#f5bb5c", funny: "#44bfd3" }, liAvatar = (p, s) => p.avatar ? `<img class="li-av" style="width:${s}px;height:${s}px" src="${esc(p.avatar)}" alt="">` : `<span class="li-av" style="width:${s}px;height:${s}px;font-size:${Math.round(s * 0.38)}px;background:${esc(p.color || COLORS7[hash3(p.name) % COLORS7.length])}">${esc(initials(p.name))}</span>`;
  function linkedin(p, key) {
    return `<article class="li-card" data-sk="${key}.card">
    <div class="li-head">${liAvatar(p, 48)}<div class="li-who">
      <div class="li-name"><b>${esc(p.name)}</b>${p.verified ? fi(LI.shield, 16) : ""}${p.degree ? `<span class="li-mut">\xB7 ${esc(p.degree)}</span>` : ""}</div>
      ${p.headline ? `<div class="li-sub">${esc(p.headline)}</div>` : ""}
      <div class="li-sub li-time">${esc(p.time || "")} \xB7 ${fi(FB.globe, 14)}</div></div>
      ${p.follow ? '<span class="li-follow">+ Follow</span>' : ""}</div>
    <div class="li-txt">${esc(p.text || "")}</div>
    <div class="li-acts">${liAvatar(p.me || { name: "You" }, 24)}<span class="li-caret"></span>
      <span>${fi(LI.like)}${abbr(p.likes)}</span><span>${fi(LI.comment)}${abbr(p.comments)}</span><span>${fi(LI.repost)}${abbr(p.reposts)}</span><span>${fi(LI.send)}</span>
      <span class="li-react">${(p.reactions || []).map((r) => `<i style="background:${LI_REACT[r] || "#378fe9"}"></i>`).join("")}</span></div>
  </article>`;
  }
  var av2 = (cls, c, s) => c.avatar ? `<img class="${cls}" style="width:${s}px;height:${s}px" src="${esc(c.avatar)}" alt="">` : `<span class="${cls}" style="width:${s}px;height:${s}px;font-size:${Math.round(s * 0.4)}px;background:${esc(c.color || COLORS7[hash3(c.name) % COLORS7.length])}">${esc(initials(c.name.replace(/^@/, "")))}</span>`, CI = {
    like: LI.like,
    dislike: '<path d="M7.6 13.6V4H4.2v9.6zM7.6 13.6l3.8 6.6c1.5 0 2.5-1.2 2.2-2.7l-.6-3h5.4a1.9 1.9 0 0 0 1.9-2.3l-1.4-6.6A1.9 1.9 0 0 0 17 4H7.6"/>',
    reply: '<path d="M4.6 4.4h14.8v11.8H9.2l-4.6 3.6zM8.6 8.6h6.8M8.6 12h4.6"/>',
    heart: '<path d="M12 20.3C5.3 16.1 3 12.6 3.2 9.4 3.4 6.6 5.5 4.8 7.9 4.8c1.8 0 3.1.9 4.1 2.5 1-1.6 2.3-2.5 4.1-2.5 2.4 0 4.5 1.8 4.7 4.6.2 3.2-2.1 6.7-8.8 10.9z"/>',
    dots: '<circle cx="12" cy="5.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="18.5" r="1.3" fill="currentColor"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    filter: '<path d="M4 6h16l-6.2 7.2V19l-3.6-1.6v-4.2z"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    chevd: '<path d="M6 9l6 6 6-6"/>'
  };
  function youtube(p, key) {
    let rows = p.comments.map((c, i) => `<div class="yt-c${c.replies ? " thread" : ""}" data-sk="${key}.comment.${i}">${av2("yt-av", c, 24)}<div class="yt-main">
    <div class="yt-meta">${esc(c.name)} \xB7 ${esc(c.time || "")}<span class="yt-dots">${fi(CI.dots, 18)}</span></div><div class="yt-txt">${esc(c.text)}</div>
    <div class="yt-acts"><span>${fi(CI.like, 18)}${abbr(c.likes)}</span><span>${fi(CI.dislike, 18)}</span><span>${fi(CI.reply, 18)}</span></div>
    ${c.replies ? `<div class="yt-rep">${c.replies} ${c.replies === 1 ? "reply" : "replies"}${fi(CI.chev, 14)}</div>` : ""}</div></div>`).join("");
    return `<article class="yt-card" data-sk="${key}.card">${p.header === !1 ? "" : '<div class="yt-head">Comments</div>'}${rows}</article>`;
  }
  function instagram(p, key) {
    let rows = p.comments.map((c, i) => `<div class="ig-c" data-sk="${key}.comment.${i}">${av2("ig-av", c, 32)}<div class="ig-main">
    <div class="ig-meta"><b>${esc(c.name)}</b> <span>${esc(c.time || "")}</span></div><div class="ig-txt">${esc(c.text)}</div><div class="ig-reply">Reply</div>
    ${c.replies ? `<div class="ig-view"><i></i>View ${c.replies} ${c.replies === 1 ? "reply" : "replies"}</div>` : ""}</div>
    <div class="ig-like">${fi(CI.heart, 16)}<span>${abbr(c.likes)}</span></div></div>`).join("");
    return `<article class="ig-card" data-sk="${key}.card">${p.header === !1 ? "" : '<div class="ig-head"><i></i>Comments</div>'}${rows}</article>`;
  }
  function tiktok(p, key) {
    let rows = p.comments.map((c, i) => `<div class="tt-c${c.reply ? " reply" : ""}" data-sk="${key}.comment.${i}">${av2("tt-av", c, c.reply ? 24 : 32)}<div class="tt-main">
    <div class="tt-name">${esc(c.name)}${c.creator ? " \xB7 <em>Creator</em>" : ""}</div><div class="tt-txt">${esc(c.text)}</div>
    <div class="tt-meta"><span>${esc(c.time || "")}</span><b>Reply</b><span class="tt-r">${fi(CI.heart, 16)}${abbr(c.likes)}</span>${fi(CI.dislike, 16)}</div></div></div>`).join("");
    return `<article class="tt-card" data-sk="${key}.card">${p.header === !1 ? "" : `<div class="tt-head">${p.count ? `${abbr(p.count)} comments` : "Comments"}${fi(CI.filter, 12)}<span>${fi(CI.close, 18)}</span></div>`}${rows}
    ${p.moreReplies ? `<div class="tt-view">View ${p.moreReplies} replies${fi(CI.chevd, 12)}</div>` : ""}</article>`;
  }
  var CARDS = {
    x: (p, key) => `<div class="xw sw-x">${postRow(p, 0, key)}</div>`,
    facebook,
    linkedin,
    youtube,
    instagram,
    tiktok
  };
  function render11(d) {
    let shown = d.shown ?? d.posts.length;
    return `<div class="sw">${d.posts.map((p, i) => {
      let card = CARDS[p.platform] ? CARDS[p.platform](p, `post.${i}`) : `<div class="sw-missing">No "${esc(p.platform)}" card yet</div>`;
      return `<div class="sw-slot${i >= shown ? " off" : ""}${p.anim ? " pop" : ""}" data-sk="post.${i}" style="--d:${p.anim || 0}ms"><div class="sw-card">${card}</div></div>`;
    }).join("")}</div>`;
  }
  function arrange(heights, { area, gap, maxScale, tilt = 0 }) {
    let gy = gap + CARD_W * Math.sin(tilt * Math.PI / 180), best = null;
    for (let c = 1; c <= heights.length; c++) {
      let cols2 = Array.from({ length: c }, () => ({ h: 0, items: [] }));
      heights.forEach((h2, i) => {
        let col3 = cols2.reduce((a, b) => b.h < a.h ? b : a);
        col3.items.push({ i, y: col3.h, h: h2 }), col3.h += h2 + gy;
      });
      let w2 = c * CARD_W + (c - 1) * gap, h = Math.max(...cols2.map((k) => k.h - gy)), s2 = Math.min(area.w / w2, area.h / h, maxScale);
      (!best || s2 > best.s - 1e-6) && (best = { s: s2, cols: cols2, w: w2, h });
    }
    if (!best) return [];
    let { s, cols, w } = best, out = [], x0 = area.x + (area.w - w * s) / 2;
    return cols.forEach((col3, k) => {
      let y0 = area.y + (area.h - (col3.h - gy) * s) / 2;
      for (let it of col3.items) out[it.i] = { x: x0 + k * (CARD_W + gap) * s, y: y0 + it.y * s, s };
    }), out;
  }
  function layout2(el, d) {
    let slots = [...el.querySelectorAll(".sw-slot")], pos = arrange(slots.map((s) => s.firstElementChild.offsetHeight), d), r = rng(d.seed);
    slots.forEach((slot, i) => {
      let p = pos[i], j = d.gap / 4, rot = (r() * 2 - 1) * d.tilt, dx = (r() * 2 - 1) * j;
      Object.assign(slot.style, { left: `${p.x + dx}px`, top: `${p.y}px`, width: `${CARD_W * p.s}px` }), slot.style.setProperty("--r", `${rot.toFixed(2)}deg`), slot.firstElementChild.style.transform = `scale(${p.s})`, slot.style.height = `${slot.firstElementChild.offsetHeight * p.s}px`;
    });
  }
  function mounted(el, d) {
    el.isConnected ? layout2(el, d) : queueMicrotask(() => layout2(el, d));
  }
  var actions11 = {
    /** Reveal the next card(s) with a stamp. args: {count, ms, gapMs} */
    async stamp(ctx, { count = 1, ms = 420, gapMs = 250 } = {}) {
      let d = ctx.data;
      for (let k = 0; k < count; k++) {
        let shown = d.shown ?? d.posts.length;
        if (shown >= d.posts.length) return;
        let p = d.posts[shown];
        p.anim = ctx.instant ? 0 : ms, d.shown = shown + 1, ctx.rerender(), await ctx.sleep(ms), p.anim = 0, k < count - 1 && await ctx.sleep(gapMs);
      }
    },
    async set(ctx, args) {
      Object.assign(ctx.data, args), ctx.rerender();
    }
  }, screens11 = {
    wall: { status: "partial", reference: null, note: "Posts: X, Facebook (dark), LinkedIn (light). Comments: YouTube (dark), Instagram, TikTok (light). Each measured from one real screenshot; fonts are stand-ins, TikTok reference was small. Wanted: Instagram posts, LinkedIn comments, other themes.", example: {} }
  };
  registerApp("social-wall", { label: "Finder", dockIcon: "finder", menus: ["File", "Edit", "View", "Go", "Window", "Help"], defaults: defaults11, render: render11, mounted, actions: actions11, screens: screens11, flat: !0, size: [1920, 1080] });

  // src/screenkit.js
  async function loadFlow(path) {
    let r = await fetch(path, { cache: "no-store" });
    if (!r.ok) throw new Error(`Cannot load ${path} (${r.status})`);
    return r.json();
  }

  // src/hyperframes.js
  function rebase(flow, base = "") {
    if (!base) return structuredClone(flow);
    let walk = (v) => typeof v == "string" ? v.startsWith("assets/") ? base + v : v : Array.isArray(v) ? v.map(walk) : v && typeof v == "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)])) : v, out = walk(flow);
    return out.background ??= walk(DEFAULT_BG), out;
  }
  async function screenkitTimeline(el, flow, { gsap, id, start = 0, base = "" } = {}) {
    if (!gsap) throw new Error("screenkitTimeline: pass { gsap }");
    el.__skStage && el.__skStage.run++;
    let stage = new Stage(el);
    stage.setFlow(rebase(flow, base)), el.__skStage = stage;
    let timing = await stage.timing(), duration = timing.duration, cur = 0, target2 = { get t() {
      return cur;
    }, set t(v) {
      cur = v, stage.seek(Math.max(0, Math.min(v, duration)));
    } }, tl = gsap.timeline({ paused: !0 });
    return tl.fromTo(target2, { t: 0 }, { t: duration, duration, ease: "none", immediateRender: !1 }, start), window.addEventListener("hf-seek", (e) => e.detail?.waitUntil?.(Promise.resolve().then(() => stage._seeking))), await document.fonts.ready, await stage.seek(0), id && (window.__timelines = window.__timelines || {}, window.__timelines[id] = tl), { tl, stage, duration, steps: timing.steps };
  }
  return __toCommonJS(bundle_exports);
})();
