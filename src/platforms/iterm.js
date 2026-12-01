// iTerm2 (macOS terminal). Shell screen: from memory of iTerm2 3.5 (inferred).
// Claude Code screen: glyphs, colours and layout copied from real `tmux capture-pane -e` captures of Claude Code v2.1.330
// (content-studio cc-captures, see reference/iterm/README.md); tool rows, spinner and replies are replicas using the same glyphs.
import { registerApp } from '../core.js';
import { esc, lights } from '../util.js';

// Named colours. iTerm2 "Dark Background" palette for ANSI names; xterm-256 values for the Claude Code TUI (cc-*).
export const COLORS = {
  fg: '#c7c7c7', black: '#000000', red: '#ff6e67', green: '#5ffa68', yellow: '#fffc67', blue: '#6871ff', magenta: '#ff77ff', cyan: '#60fdff', white: '#ffffff',
  dred: '#c91b00', dgreen: '#00c200', dyellow: '#c7c400', dblue: '#2225c4', dmagenta: '#c930c7', dcyan: '#00c5c7',
  gray: '#8a8a8a', dim: '#7a7a7a',
  'cc-logo': '#d78787', 'cc-gray': '#949494', 'cc-rule': '#808080', 'cc-auto': '#ffd700', 'cc-plan': '#5fafaf', 'cc-accept': '#afafff', 'cc-link': '#afd7ff',
  'cc-white': '#ffffff', 'cc-err': '#ff87af', 'cc-ok': '#4eba65', 'cc-orange': '#d77757', 'cc-userbg': '#3a3a3a',
};
const col = (c) => (c ? COLORS[c] || c : '');
// Glyphs missing from the bundled JetBrains Mono subset (and from most render hosts) are drawn as 1-cell SVGs.
const GL = {
  '⏵': '<path d="M1.8 5.6L8.8 10.4l-7 4.8z" fill="currentColor"/>',
  '⏸': '<path d="M2.4 6.2h1.9v7.6H2.4zM5.7 6.2h1.9v7.6H5.7z" fill="currentColor"/>',
  '⎿': '<path d="M3 0v11.4h7" fill="none" stroke="currentColor" stroke-width="1.1"/>',
  '⏺': '<circle cx="5" cy="10.6" r="4.5" fill="currentColor"/>',
  '◐': '<circle cx="5" cy="10.2" r="3.6" fill="none" stroke="currentColor" stroke-width="1"/><path d="M5 6.6a3.6 3.6 0 0 0 0 7.2z" fill="currentColor"/>',
  '❯': '<path d="M2.6 5.8L7.2 10.4 2.6 15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
};
const GLRE = new RegExp(`[${Object.keys(GL).join('')}]`, 'g');
const glyphs = (html) => html.replace(/>([^<]*)</g, (m, t) => `>${t.replace(GLRE, (c) => `<svg class="it-gl" viewBox="0 0 10 20" preserveAspectRatio="none">${GL[c]}</svg>`)}<`);

export const defaults = {
  mode: 'shell', // shell | claude-code
  title: 'alex@macbook: ~/demo-app (zsh)',
  tabs: null, // e.g. ["demo-app (zsh)", "server (node)"]; null = no tab bar
  activeTab: 0,
  fontSize: 15,
  bg: '#000000', fg: '#c7c7c7',
  prompt: { style: 'robbyrussell', user: 'alex', host: 'macbook', dir: 'demo-app', branch: 'main', dirty: false },
  lines: [{ text: 'Last login: Tue Dec  2 09:38:12 on ttys001' }],
  draft: '', busy: false, lastExit: 0, cursor: true, blink: false, // iTerm2's default cursor does not blink
  // Claude Code TUI (mode: 'claude-code')
  cc: {
    version: '2.1.330', model: 'Opus 5.5', effort: 'medium', billing: 'API Usage Billing', cwd: '~/demo-app',
    permMode: 'auto', // auto | accept | plan | manual
    placeholder: 'Try "how does <filepath> work?"',
    lines: [], spinner: null, // spinner: {text:'Thinking…', hint:'esc to interrupt'}
  },
};

// ---------- line rendering ----------
function span(s) {
  if (typeof s === 'string') return esc(s);
  const st = [];
  if (s.color) st.push(`color:${col(s.color)}`);
  if (s.bg) st.push(`background:${col(s.bg)}`);
  const cls = [s.bold && 'b', s.dim && 'd', s.italic && 'i', s.underline && 'u'].filter(Boolean).join(' ');
  return `<span${cls ? ` class="${cls}"` : ''}${st.length ? ` style="${st.join(';')}"` : ''}>${esc(s.text)}</span>`;
}
function promptHtml(p, ok = true) {
  if (p.style === 'simple') return `<span>${esc(p.user)}@${esc(p.host)} ${esc(p.dir)} % </span>`;
  if (p.style === 'custom') return (p.spans || []).map(span).join('');
  // oh-my-zsh robbyrussell: ➜  dir git:(branch) ✗
  return `<span class="b" style="color:${ok ? COLORS.green : COLORS.red}">➜  </span><span class="b" style="color:${COLORS.cyan}">${esc(p.dir)}</span> ${p.branch ? `<span class="b" style="color:${COLORS.blue}">git:(</span><span class="b" style="color:${COLORS.red}">${esc(p.branch)}</span><span class="b" style="color:${COLORS.blue}">)</span> ${p.dirty ? `<span class="b" style="color:${COLORS.yellow}">✗</span> ` : ''}` : ''}`;
}
const CCX = {
  user: (l) => `<div class="ln cc-user"><span style="color:${COLORS['cc-gray']}">❯</span> <span style="color:#fff">${esc(l.user)}</span></div>`,
  tool: (l) => `<div class="ln"><span style="color:${col(l.state === 'err' ? 'cc-err' : l.state === 'run' ? 'cc-gray' : 'cc-ok')}">⏺</span> <span class="b">${esc(l.tool)}</span>${l.arg != null ? `(${esc(l.arg)})` : ''}</div>`,
  result: (l) => [].concat(l.result).map((t, i) => `<div class="ln h5"><span style="color:${COLORS['cc-gray']}">${i ? '     ' : '  ⎿  '}</span>${typeof t === 'string' ? `<span style="color:${col(l.color || 'cc-gray')}">${esc(t)}</span>` : span(t)}</div>`).join(''),
  ai: (l) => String(l.ai).split('\n').map((t, i) => `<div class="ln h2">${i ? '  ' : '<span style="color:#fff">⏺</span> '}${esc(t).replace(/`([^`]+)`/g, `<span style="color:${COLORS['cc-accept']}">$1</span>`).replace(/\*\*([^*]+)\*\*/g, '<span class="b">$1</span>')}</div>`).join(''),
  spin: (l) => `<div class="ln"><span class="cc-star" style="color:${COLORS['cc-orange']}">✻</span> <span style="color:${COLORS['cc-orange']}">${esc(l.spin)}</span> <span style="color:${COLORS['cc-gray']}">(${esc(l.hint || 'esc to interrupt')})</span></div>`,
};
export function line(l, d) {
  if (l == null || l === '') return '<div class="ln"> </div>';
  if (typeof l === 'string') return `<div class="ln">${esc(l)}</div>`;
  if (l.prompt) return `<div class="ln">${promptHtml({ ...d.prompt, ...(l.at || {}) }, l.ok !== false)}<span>${esc(l.cmd || '')}</span></div>`;
  for (const k of Object.keys(CCX)) if (k in l) return CCX[k](l);
  if (l.html) return `<div class="ln">${l.html}</div>`; // trusted, from your own flow file
  if (l.spans) return `<div class="ln">${l.spans.map(span).join('') || ' '}</div>`;
  return `<div class="ln">${span({ ...l, text: l.text || ' ' })}</div>`;
}

// ---------- screens ----------
function shell(d) {
  const live = d.busy
    ? `<div class="ln">${d.cursor ? '<span class="it-cur"></span>' : ''}</div>`
    : `<div class="ln">${promptHtml(d.prompt, d.lastExit === 0)}<span class="it-in" data-sk="input" data-sk-bind="draft" data-placeholder="">${esc(d.draft)}</span>${d.cursor ? '<span class="it-cur"></span>' : ''}</div>`;
  return `<div class="it-scr" data-sk="screen" data-sk-scroll="bottom"><div class="it-lines">${d.lines.map((l) => line(l, d)).join('')}${live}</div></div>`;
}

const PERM = {
  auto: ['cc-auto', '⏵⏵ auto mode on', ' (shift+tab to cycle) · ← for agents'],
  accept: ['cc-accept', '⏵⏵ accept edits on', ' (shift+tab to cycle) · ← for agents'],
  plan: ['cc-plan', '⏸ plan mode on', ' (shift+tab to cycle) · ← for agents'],
  manual: ['cc-gray', '⏸ manual mode on', ' · ? for shortcuts · ← for agents'],
};
function claudeCode(d) {
  const c = d.cc; const L = (h) => `<div class="ln">${h}</div>`; const g = (t) => `<span style="color:${COLORS['cc-gray']}">${esc(t)}</span>`;
  const lg = (t) => `<span style="color:${COLORS['cc-logo']}">${t}</span>`, blk = (t) => `<span style="background:#000">${t}</span>`;
  const head = L(`${lg(' ▐' + blk('▛███▛█'))}   <span class="b">Claude Code</span> ${g('v' + c.version)}`) +
    L(`${lg('▝▜' + blk('█████') + '█▀')}  ${g(`${c.model} with ${c.effort} effort · ${c.billing}`)}`) +
    L(`${lg(' ▝▝   ▝▝ ')}  ${g(c.cwd)}`);
  const body = c.lines.map((l) => line(l, d)).join('') + (c.spinner ? `${CCX.spin({ spin: c.spinner.text || 'Thinking…', hint: c.spinner.hint })}` : '');
  const [pc, pl, rest] = PERM[c.permMode] || PERM.auto;
  const rule = `<div class="ln cc-rule">${'─'.repeat(400)}</div>`;
  return `<div class="it-cc">
    <div class="it-scr" data-sk="screen" data-sk-scroll="bottom"><div class="it-lines">${L(' ')}${head}${L(' ')}${body}</div></div>
    <div class="cc-bot">${L(' ')}<div class="ln cc-eff">${g(`◐ ${c.effort} · /effort`)}</div>${rule}
      <div class="ln"><span>❯ </span><span class="cc-inw"><span class="it-in cc-in" data-sk="input" data-sk-bind="draft" data-placeholder="${esc(c.placeholder)}">${esc(d.draft)}</span>${d.cursor ? '<span class="it-cur"></span>' : ''}</span></div>
      ${rule}${L(`  <span style="color:${col(pc)}">${esc(pl)}</span>${g(rest)}`)}</div></div>`;
}

export function render(d) {
  const tabs = d.tabs && d.tabs.length ? `<div class="it-tabs">${d.tabs.map((t, i) => `<div class="it-tab${i === d.activeTab ? ' on' : ''}" data-sk="tab.${i}"><span class="x">×</span><span class="t">${esc(t)}</span><span class="k">⌘${i + 1}</span></div>`).join('')}</div>` : '';
  return glyphs(`<div class="it${d.blink ? ' blink' : ''}" style="--it-bg:${col(d.bg)};--it-fg:${col(d.fg)};--it-fs:${d.fontSize}px"><div class="it-tb">${lights()}<span class="it-title" data-sk="title">${esc(d.title)}</span></div>${tabs}
    <div class="it-body ${d.mode === 'claude-code' ? 'cc' : ''}">${d.mode === 'claude-code' ? claudeCode(d) : shell(d)}</div></div>`);
}

// ---------- actions ----------
const toLines = (o) => (o == null ? [] : typeof o === 'string' ? o.split('\n') : [].concat(o));
const target = (d) => (d.mode === 'claude-code' ? d.cc.lines : d.lines);
async function printLines(ctx, lines, delayMs) {
  const d = ctx.data;
  for (const l of toLines(lines)) {
    const wait = (l && typeof l === 'object' && l.wait != null) ? l.wait : delayMs;
    if (wait) await ctx.sleep(wait);
    target(d).push(l); ctx.rerender();
  }
}
export const actions = {
  /** Run the typed command: draft → prompt line, print output (string or line objects) with delayMs per line, then a new prompt.
   *  args: {output, delayMs=40, exit=0, cmd, mode} — mode:"claude-code" launches the Claude Code screen instead of a new prompt. */
  async run(ctx, { output, delayMs = 40, exit = 0, cmd, mode } = {}) {
    const d = ctx.data;
    d.lines.push({ prompt: true, cmd: cmd ?? d.draft, ok: d.lastExit === 0, at: { dir: d.prompt.dir, branch: d.prompt.branch, dirty: d.prompt.dirty } });
    d.draft = ''; d.busy = true; ctx.rerender();
    await printLines(ctx, output, delayMs);
    if (mode) { await ctx.sleep(delayMs); d.mode = mode; }
    d.lastExit = exit; d.busy = false; ctx.rerender();
  },
  /** Append lines (to the shell, or to the Claude Code transcript in claude-code mode). args: {lines, delayMs=0} */
  async print(ctx, { lines, delayMs = 0 } = {}) { await printLines(ctx, lines, delayMs); },
  async clear(ctx) { target(ctx.data).length = 0; ctx.rerender(); },
  /** Claude Code: submit the draft as a user message (grey bar), optionally start the spinner. args: {think=true, text} */
  async send(ctx, { think = true, text } = {}) {
    const d = ctx.data; const msg = text ?? d.draft; if (!msg) return;
    d.cc.lines.push({ user: msg }, ''); d.draft = '';
    if (think) d.cc.spinner = { text: typeof think === 'string' ? think : 'Thinking…' };
    ctx.rerender();
  },
  /** Claude Code: spinner on/off. args: {on=true, text, hint} */
  async think(ctx, { on = true, text, hint } = {}) { ctx.data.cc.spinner = on ? { text: text || 'Thinking…', hint } : null; ctx.rerender(); },
  /** Claude Code: tool call. Shows a running row, then the result. args: {name, arg, result, ms=800, state="ok"|"err"} */
  async tool(ctx, { name, arg, result, ms = 800, state = 'ok' } = {}) {
    const d = ctx.data; const row = { tool: name, arg, state: 'run' }; d.cc.lines.push(row); ctx.rerender();
    await ctx.sleep(ms); row.state = state;
    if (result != null) d.cc.lines.push({ result, color: state === 'err' ? 'cc-err' : undefined });
    d.cc.lines.push(''); ctx.rerender();
  },
  /** Claude Code: assistant reply, streamed word by word; stops the spinner. args: {text, wps=14} */
  async reply(ctx, { text = '', wps = 14 } = {}) {
    const d = ctx.data; d.cc.spinner = null; const row = { ai: '' }; d.cc.lines.push(row);
    const words = String(text).split(/(\s+)/);
    for (let i = 0; i < words.length; i += 2) { row.ai += words[i] + (words[i + 1] || ''); ctx.rerender(); await ctx.sleep(1000 / wps); }
    d.cc.lines.push(''); ctx.rerender();
  },
  async set(ctx, args) { const d = ctx.data; const { cc, ...rest } = args; Object.assign(d, rest); if (cc) Object.assign(d.cc, cc); ctx.rerender(); },
};

export const screens = {
  shell: {
    status: 'inferred', reference: null,
    note: 'iTerm2 3.5 window from memory (Regular theme title bar, tab bar, "Dark Background" colours, oh-my-zsh robbyrussell prompt). Needs a screenshot of the real app.',
    example: { lines: [{ prompt: true, cmd: 'git status' }, 'On branch main', "Your branch is up to date with 'origin/main'.", '', 'nothing to commit, working tree clean'] },
  },
  'claude-code': {
    status: 'partial', reference: 'reference/iterm/README.md',
    note: 'Header logo, prompt rules, "❯" input, effort hint, permission-mode footer and submitted-prompt bar copied from real Claude Code v2.1.330 terminal captures (glyphs + xterm-256 colours). Tool rows (⏺/⎿), spinner and replies are replicas; iTerm window chrome is inferred.',
    example: { mode: 'claude-code', cc: { lines: [{ user: 'run the tests' }, '', { tool: 'Bash', arg: 'npm test' }, { result: '42 passed, 0 failed' }, '', { ai: 'All 42 tests pass.' }] } },
  },
};

registerApp('iterm', { label: 'iTerm2', dockIcon: 'iterm', menus: ['Shell', 'Edit', 'View', 'Session', 'Scripts', 'Profiles', 'Toolbelt', 'Window', 'Help'], defaults, render, actions, screens, size: [1200, 760] });
