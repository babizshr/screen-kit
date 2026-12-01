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
| `background` | `{"preset":"sonoma"\|"graphite"\|"dawn"\|"studio"}`, `{"image":"path or URL"}`, `{"color":"#123"}` (any CSS background) |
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
| `chrome` | `navigate {url, title, page, favicon, color, loadMs}`, `newTab {title}`, `tab {index}`, `set {...}` |

Chrome `page`: `{"image": "assets/page.png"}` (a real page screenshot, scrollable via `scroll`), `{"html": "..."}`, or `{"app": "whatsapp-desktop", "data": {"theme": "light"}}` (a ScreenKit app as the web version).

## Tips

- Build the scene first (Apply), then add steps. Click a step in the Studio to jump to it.
- Keep typed text short on screen; long prompts read better at `cps` 22–30.
- One idea per camera zoom; reset before the next.
- Flows are deterministic: the same file plays the same way every time.
