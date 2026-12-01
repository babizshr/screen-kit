// Claude desktop app (macOS, dark). Layout copied from real screenshots (see reference/claude-desktop/README.md).
import { registerApp } from '../core.js';
import { esc, md, ic, lights, initials } from '../util.js';

const NAV = [['new', 'plus', 'New'], ['search', 'search', 'Search'], ['projects', 'folder', 'Projects', 'Beta'], ['artifacts', 'box', 'Artifacts'], ['scheduled', 'clock', 'Scheduled'], ['customize', 'sliders', 'Customize'], ['more', 'chevd', 'More']];

export const defaults = {
  screen: 'session', // session | scheduled
  tab: 'code', // code | chat (top-left switch)
  title: 'Add retry logic to the sync job',
  folders: [
    { name: 'demo-app', sessions: [{ title: 'Add retry logic to the sync job', active: true }, { title: 'Refactor invoice export', status: 'unread' }, { title: 'Dark mode for settings' }] },
    { name: 'studio-pipeline', sessions: [{ title: 'Weekly changelog draft' }, { title: 'Investigate slow search' }] },
  ],
  messages: [],
  draft: '', placeholder: 'Type / for commands',
  model: 'Opus 5.5', effort: 'Medium', mode: 'Auto',
  working: false, workingLabel: 'Working…', needsInput: false, diff: null,
  tasks: [
    { name: 'Morning inbox triage', prompt: 'Summarise new issues and label them', when: 'Weekdays at 08:00', on: true },
    { name: 'Weekly dependency check', prompt: 'Open a PR for safe upgrades', when: 'Mondays at 09:30', on: true },
  ],
  form: null, // {name, prompt, freq, time, folder} shows the New task sheet
  user: { name: 'Alex Morgan', plan: 'Max plan' },
  updateAvailable: false,
};

function sidebar(d) {
  const nav = NAV.map(([k, i, label, badge]) => `<div class="cd-nav${(d.screen === k) ? ' on' : ''}" data-sk="nav.${k}">${ic(i, { s: 15 })}<span>${label}</span>${badge ? `<em>${badge}</em>` : ''}</div>`).join('');
  let n = 0;
  const folders = d.folders.map((f) => `<div class="cd-fold" data-sk="folder.${esc(f.name)}">${esc(f.name)} ${ic('chevd', { s: 12 })}</div>` +
    f.sessions.map((s) => { const i = n++; const on = s.active && d.screen === 'session'; return `<div class="cd-sess${on ? ' on' : ''}" data-sk="session.${i}"><span>${esc(s.title)}</span>${s.status === 'unread' ? '<i class="dot"></i>' : s.status === 'running' ? '<i class="spin"></i>' : s.status === 'input' ? '<i class="dot amber"></i>' : ''}</div>`; }).join('')).join('');
  return `<aside class="cd-side">
    <div class="cd-tb">${lights()}<span class="cd-tbi">${ic('menu', { s: 15 })}${ic('side', { s: 15 })}${ic('back', { s: 15 })}<span class="dim">${ic('fwd', { s: 15 })}</span></span>
      <span class="cd-seg"><span class="${d.tab === 'chat' ? 'on' : ''}" data-sk="tab.chat">${ic('chat', { s: 14 })}</span><span class="${d.tab === 'code' ? 'on' : ''}" data-sk="tab.code">${ic('code', { s: 14 })}</span></span></div>
    <nav class="cd-navs">${nav}</nav>
    <div class="cd-list" data-sk="sessions">${folders}</div>
    ${d.updateAvailable ? `<div class="cd-upd">Update available ${ic('fwd', { s: 13 })}</div>` : ''}
    <div class="cd-user" data-sk="user"><span class="av">${esc(initials(d.user.name))}</span><span class="nm">${esc(d.user.name)}<small>${esc(d.user.plan)}</small></span>${ic('gear', { s: 15 })}</div>
  </aside>`;
}

function message(m, i) {
  if (m.role === 'user') return `<div class="cd-user-msg" data-sk="msg.${i}">${esc(m.text)}</div>`;
  if (m.role === 'tool') return `<div class="cd-tool" data-sk="msg.${i}">${esc(m.text)}${m.add != null ? ` <b class="g">+${m.add}</b>` : ''}${m.del != null ? ` <b class="r">−${m.del}</b>` : ''} ${ic('chevr', { s: 12 })}</div>`;
  if (m.role === 'question') return `<div class="cd-q" data-sk="msg.${i}"><div class="qt">${esc(m.text)}</div>${(m.options || []).map((o, j) => `<div class="qo${m.selected === j ? ' on' : ''}" data-sk="option.${j}"><i></i><div><b>${esc(o.label)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</div></div>`).join('')}<div class="qf"><span>Skip</span><span class="sub" data-sk="submit">Submit</span></div></div>`;
  return `<div class="cd-ai" data-sk="msg.${i}">${md(m.text)}</div>`;
}

function session(d) {
  return `<div class="cd-chat" data-sk="chat" data-sk-scroll="bottom"><div class="cd-col">${d.messages.map(message).join('')}
    ${d.working ? `<div class="cd-working"><i class="spark"></i>${esc(d.workingLabel)}</div>` : ''}
    ${d.needsInput ? '<div class="cd-needs"><i class="dot amber"></i>Needs your input</div>' : ''}</div></div>
    <div class="cd-dock">
      ${d.diff ? `<div class="cd-pr"><b class="g">+${d.diff.add}</b> <b class="r">−${d.diff.del}</b><span class="cd-prb" data-sk="pr">Create PR ${ic('chevd', { s: 12 })}</span></div>` : ''}
      <div class="cd-box" data-sk="box"><span class="cd-plus" data-sk="plus">${ic('plus', { s: 16 })}</span><div class="cd-input" data-sk="prompt" data-sk-bind="draft" data-placeholder="${esc(d.placeholder)}">${esc(d.draft)}</div>
        <span class="cd-act" data-sk="send">${d.working ? `<span class="stop">${ic('stop', { s: 14 })}</span>` : ic('mic', { s: 15 })}</span></div>
      <div class="cd-row"><span data-sk="model">${esc(d.model)}</span><span class="mut" data-sk="effort">${esc(d.effort)}</span><span class="mut" data-sk="mode">${esc(d.mode)}</span><i class="ring"></i></div>
    </div>`;
}

function scheduled(d) {
  const tasks = d.tasks.map((t, i) => `<div class="cd-task" data-sk="task.${i}"><div class="n"><b>${esc(t.name)}</b><small>${esc(t.prompt)}</small></div><div class="nx">${ic('clock', { s: 13 })}${esc(t.when)}</div><div class="cd-tog${t.on ? '' : ' off'}" data-sk="task.${i}.toggle"></div></div>`).join('');
  const f = d.form;
  const sheet = f ? `<div class="cd-sheet-bg"><div class="cd-sheet" data-sk="form"><h2>New scheduled task</h2>
      <label>Name</label><div class="cd-field" data-sk="form.name" data-sk-bind="form.name" data-placeholder="e.g. Morning inbox triage">${esc(f.name || '')}</div>
      <label>Prompt</label><div class="cd-field tall" data-sk="form.prompt" data-sk-bind="form.prompt" data-placeholder="What should Claude do each time?">${esc(f.prompt || '')}</div>
      <div class="cd-two"><div><label>Repeats</label><div class="cd-field sel" data-sk="form.freq">${esc(f.freq || 'Every weekday')} ${ic('chevd', { s: 12 })}</div></div><div><label>Time</label><div class="cd-field sel" data-sk="form.time">${esc(f.time || '08:00')} ${ic('chevd', { s: 12 })}</div></div></div>
      <label>Folder</label><div class="cd-field sel" data-sk="form.folder">${esc(f.folder || d.folders[0]?.name || '')} ${ic('chevd', { s: 12 })}</div>
      <div class="cd-sheet-f"><span data-sk="form.cancel">Cancel</span><span class="pri" data-sk="form.save">Create task</span></div></div></div>` : '';
  return `<div class="cd-sched"><div class="cd-sched-h"><div><h1>Scheduled</h1><p>Run a prompt on a schedule while the app is open.</p></div><span class="cd-sbtn" data-sk="task.new">${ic('plus', { s: 14 })}New task</span></div>${tasks || '<div class="cd-empty">No scheduled tasks yet.</div>'}</div>${sheet}`;
}

export function render(d) {
  const top = d.screen === 'session' ? `<div class="cd-top"><span class="cd-ttl" data-sk="title">${esc(d.title)} ${ic('chevd', { s: 12 })}</span><span class="cd-topi">${ic('terminal', { s: 15 })}${ic('globe', { s: 15 })}${ic('folder', { s: 15 })}${ic('dots', { s: 15 })}</span></div>` : '<div class="cd-top"></div>';
  return `<div class="cd">${sidebar(d)}<main class="cd-main">${top}${d.screen === 'scheduled' ? scheduled(d) : session(d)}</main></div>`;
}

export const actions = {
  /** Move the typed draft into the chat as your message. */
  async send(ctx) {
    const d = ctx.data; if (!d.draft) return;
    d.messages.push({ role: 'user', text: d.draft }); d.draft = ''; d.working = true; ctx.rerender();
  },
  /** Stream an assistant reply word by word. args: {text, wps (words/sec, default 14), done (stop working state, default true)} */
  async reply(ctx, { text = '', wps = 14, done = true }) {
    const d = ctx.data; d.working = true; const msg = { role: 'assistant', text: '' }; d.messages.push(msg);
    const words = text.split(/(\s+)/);
    for (let i = 0; i < words.length; i++) { msg.text += words[i]; if (!ctx.instant && i % 2 === 0) { ctx.rerender(); await ctx.sleep(1000 / wps); } }
    if (done) d.working = false; ctx.rerender();
  },
  /** Add a tool row like "Read and edited job.ts +6 −1". args: {text, add, del} */
  async tool(ctx, { text, add, del }) { ctx.data.messages.push({ role: 'tool', text, add, del }); ctx.rerender(); },
  async working(ctx, { on = true, label }) { ctx.data.working = on; if (label) ctx.data.workingLabel = label; ctx.rerender(); },
  async screen(ctx, { screen }) { ctx.data.screen = screen; ctx.rerender(); },
  async newTask(ctx, form = {}) { ctx.data.form = { name: '', prompt: '', freq: 'Every weekday', time: '08:00', ...form }; ctx.rerender(); },
  async saveTask(ctx) {
    const f = ctx.data.form; if (!f) return;
    ctx.data.tasks.push({ name: f.name || 'Untitled task', prompt: f.prompt, when: `${f.freq} at ${f.time}`, on: true }); ctx.data.form = null; ctx.rerender();
  },
  async cancelTask(ctx) { ctx.data.form = null; ctx.rerender(); },
  async set(ctx, args) { Object.assign(ctx.data, args); ctx.rerender(); },
};

export const screens = {
  session: {
    status: 'matched', reference: 'reference/claude-desktop/README.md',
    note: 'Sidebar, top bar, chat column, tool rows, user bubble, prompt box and model row follow the Code tab screenshots. Font is Inter (real app font not bundled).',
    example: { title: 'Add retry logic to the sync job', diff: { add: 25, del: 7 }, messages: [
      { role: 'user', text: 'The nightly sync job keeps timing out. Can you add a retry?' },
      { role: 'assistant', text: "I'll wrap the API call in a retry with **exponential backoff**, then add a test that simulates two failures." },
      { role: 'tool', text: 'Read and edited retry.ts', add: 6, del: 1 },
      { role: 'tool', text: 'Read and edited job.test.ts', add: 4, del: 1 },
      { role: 'assistant', text: 'Done. `src/sync/job.ts` now retries up to 3 times (1s, 2s, 4s). The new test passes.' }] },
  },
  scheduled: {
    status: 'inferred', reference: null,
    note: 'Sidebar item is real (screenshot). The Scheduled page and New task sheet are inferred from the docs. Send a screenshot to make them exact.',
    example: { screen: 'scheduled' },
  },
  'scheduled-new': { status: 'inferred', reference: null, note: 'New task sheet, inferred.', example: { screen: 'scheduled', form: { name: 'Morning brief', prompt: 'Summarise my calendar and unread email', freq: 'Every weekday', time: '08:00' } } },
};

registerApp('claude-desktop', { label: 'Claude', dockIcon: 'claude', menus: ['File', 'Edit', 'View', 'Window', 'Help'], defaults, render, actions, screens, flat: false });
