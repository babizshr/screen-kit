# Flow format

A flow file is one JSON object: the starting **scene** plus a list of **steps**.

```json
{
  "title": "Shown in the Studio menu",
  "background": { "preset": "sonoma" },
  "os": { "type": "macos", "menubar": { "time": "Tue 2 Dec  9:41" }, "dock": { "apps": ["finder", "chrome", "claude", "whatsapp"] } },
  "cursor": { "x": 1300, "y": 820 },
  "windows": [ { "id": "claude", "app": "claude-desktop", "x": 140, "y": 62, "w": 1640, "h": 880, "data": { } } ],
  "flow": [ ]
}
```

The canvas is always **1920 × 1080**. All positions are in those pixels.

## Scene

| Key | Values |
|---|---|
| `background` | `{"preset":"sonoma"\|"graphite"\|"dawn"\|"studio"}`, `{"image":"path or URL"}`, `{"color":"#123"}` (any CSS background). Leave it out to get the default photo `assets/wallpapers/vernazza.jpg`. |
| `os.type` | `macos` (default) or `none` (no menu bar/Dock, e.g. a single full-screen app) |
| `os.menubar` | `{time, app, menus, theme:"dark"\|"light"}` or `false`. `app` defaults to the front window's app name |
| `os.dock` | `{apps:[...], running:[...], size:64, icons:{name:"path.png"}}` or `false`. Built-in icons: finder, chrome, claude, whatsapp, notes, mail, terminal, settings, slack |
| `cursor` | `{x, y}` start position, `{hidden:true}` |
| `windows[]` | `{id, app, x, y, w, h, data, z?, hidden?, flat?}`. `id` is yours (used in targets). `app` is a platform name (see Gallery). `data` = that app's state (see its `defaults` in `src/platforms/<app>.js`) |

Later windows are in front. `flat:true` removes rounded corners and shadow (full-screen app).

## Targets

Steps point at things with **`"window:name"`**. `name` is a `data-sk` attribute inside that window. The Gallery lists every target per screen.

- `"claude:prompt"`, `"claude:nav.scheduled"`, `"claude:task.2"`, `"wa:send"`, `"web:tab.1"`
- `"os:dock.chrome"`, `"os:menubar.app"`, `"os:menu.file"`
- `{"x": 300, "y": 400}`: a point on the canvas
- A typo throws an error that lists the available names.

## Steps

Steps run one after another. Every step can also carry `do`, `set` and `after` (see the end of this page).

| Step | Example | What happens |
|---|---|---|
| wait | `{"wait": 800}` | Pause (ms). A bare number works too: `800` |
| move | `{"move": "claude:prompt", "ms": 600, "at": [0.2, 0.5]}` | Glide the cursor. `at` = point inside the element (fractions) |
| click | `{"click": "wa:send"}` | Move + click ripple. Add `do` for what the click causes |
| type | `{"type": "wa:input", "text": "Hi", "cps": 16, "clear": false}` | Type with a caret, human rhythm. `cps` = characters/sec |
| press | `{"press": "Enter", "do": "claude.send"}` | Short beat for a key press (pair it with `do`) |
| scroll | `{"scroll": "web:page", "by": 400, "ms": 700}` | Scroll an element. `by`: px, `"bottom"` or `"top"` |
| focus | `{"focus": "claude"}` | Bring a window to the front (menu bar app name follows) |
| open | `{"open": {"id": "web", "app": "chrome", "x": 0, "y": 0, "w": 1200, "h": 800, "data": {}}}` | New window, zoom-in animation |
| close | `{"close": "web"}` | Close a window |
| moveWindow | `{"moveWindow": "web", "to": {"x": 100, "y": 80, "w": 1400, "h": 900}, "ms": 600}` | Move/resize a window |
| notify | `{"notify": {"app": "WhatsApp", "icon": "whatsapp", "title": "Sherpa", "text": "Hi", "ms": 4000, "stay": false}}` | macOS banner, top right |
| camera | `{"camera": {"target": "claude:prompt", "scale": 1.8, "ms": 800}}` / `{"camera": "reset"}` | Zoom into an element (or `x`,`y`), and back |
| cursor | `{"cursor": "hide"}` / `{"cursor": "show"}` | Show or hide the pointer |
| background | `{"background": {"image": "..."}}` | Swap the wallpaper |

### Extras on any step

- **`"do": "window.action"`** with optional **`"args": {...}`**: run an app action, e.g. `{"click": "wa:send", "do": "wa.send"}` or `{"do": "claude.reply", "args": {"text": "...", "wps": 12}}`. If the window is Chrome showing a web app, actions go to that app (`"web.send"`).
- **`"set": {"windowId": {...data}}`**: merge data into a window and redraw it, e.g. `{"set": {"claude": {"screen": "scheduled"}}}`.
- **`"after": 500`**: wait after the step.

## App actions (current)

| App | Actions |
|---|---|
| `claude-desktop` | `send` (draft → your message), `reply {text, wps, done}` (streams), `tool {text, add, del}`, `working {on, label}`, `screen {screen}`, `newTask {..form}`, `saveTask`, `cancelTask`, `set {...}` |
| `whatsapp-desktop` | `send {read}` (ticks: sent → delivered → read), `receive {text, typingMs, time}`, `typing {on}`, `set {...}` |
| `chrome` | `navigate {url, title, page, favicon, color, loadMs}`, `newTab {title}`, `tab {index}`, `highlight {page, x, y, w, h, color, ms}` or `highlight {lines:[...]}`, `set {...}` |
| `signal-desktop` | `send`, `receive {text, typingMs}`, `typing`, `set` |
| `iterm` | `run {output, delayMs, mode}`, `print {lines}`, `clear`; Claude Code mode: `send`, `think`, `tool {name, arg, result}`, `reply {text, wps}` |
| `gmail` | `openEmail {index}`, `back`, `compose {to, subject, body}`, `reply {body}`, `send`, `receive {from, subject, snippet}`, `discard`, `toast` |
| `google-calendar` | `createEvent {title, day, start, end, color}`, `newEvent`, `save`, `openEvent {index}`, `close` |
| `google-sheets` | `select {cell}`, `edit {cell, text}`, `commit {move}`, `cancel`, `range {range}` |
| `google-docs` | `addBlock {type, text}`, `write {text, type, wps}`, `enter`, `style {type}` |
| `x-web` | `post`, `like {index}`, `repost`, `bookmark`, `openPost {index}`, `back`, `newPost {author, text}`, `reply`, `profile`, `follow`, `tab` |
| `social-wall` | `stamp {count, ms, gapMs}` (reveal the next card), `set {...}`. Cards in `posts[]` by `platform`: `x`, `facebook`, `linkedin` (posts) and `youtube`, `instagram`, `tiktok` (`comments:[...]`); see `defaults` in `src/platforms/social-wall.js` |
| `ios-home` | `press {app}`, `badge {app, count}` |
| `whatsapp-ios`, `signal-ios`, `imessage` | `send`, `receive {text, typingMs}`, `typing`, `focus` (keyboard up), `blur`, `screen` |
| `claude-ios` | `send`, `reply {text, wps}`, `thinking`, `newChat`, `focus`, `blur` |

All apps also have `set {...}`. For a web app inside Chrome, `"do": "web.send"` reaches the page app automatically; use `"web.page.set"` to call the page app's `set` (plain `"web.set"` changes Chrome itself).

## iPhone

`"os": {"type": "ios", "time": "9:41", "align": "center" | "left" | "right", "scale": 1.1}` draws an iPhone. Each window is a full-screen app (no x/y/w/h needed). The status bar colour follows the app. The pointer becomes a fingertip. `notify` shows an iOS banner (`"icon": "whatsapp"` etc.). Switch apps with `open` / `focus`; show the keyboard with the app's `focus` action.

Chrome `page`: `{"image": "assets/page.png"}` (a real page screenshot, scrollable via `scroll`), `{"image": ["p1.png", "p2.png"]}` (a PDF or document: pages stacked on a grey backdrop), `{"html": "..."}`, or `{"app": "whatsapp-desktop", "data": {"theme": "light"}}` (a ScreenKit app as the web version).

### PDF / document with highlights

Export the PDF pages to images (`pdftoppm -png -r 100 file.pdf page`, cleaned of real data), list them in `page.image`, scroll with `{"scroll": "web:page", "by": 500}`, then mark a passage with `{"do": "web.highlight", "args": {"lines": [{"page": 1, "x": 0.1, "y": 0.21, "w": 0.76, "h": 0.023}]}}`. `x, y, w, h` are fractions of the page image (one rect per text line). Each highlight is a target `web:hl.N` for `camera`. Highlights can also start in `page.highlights`. Example: `flows/chrome-pdf-highlight.json`.

## Timing

A flow's length is the sum of its steps: waits, cursor moves (`ms`, default 650), typing (characters ÷ `cps`, with a seeded human rhythm), app actions (their own `typingMs`, `wps`, …) and `after`. It's deterministic, so ScreenKit can compute every step's start time without playing (`stage.timing()`) and draw any moment exactly (`stage.seek(t)`, `play.html?t=3.2`). That's what HyperFrames seek mode and `record.mjs --exact` use.

## Tips

- Build the scene first (Apply), then add steps. Click a step in the Studio to jump to it.
- Keep typed text short on screen; long prompts read better at `cps` 22–30.
- One idea per camera zoom; reset before the next.
- Flows are deterministic: the same file plays the same way every time.
