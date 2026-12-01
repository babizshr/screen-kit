# ScreenKit

Accurate, animated app screens for videos. You describe what's on screen and what happens in a JSON file. ScreenKit plays it in the browser like a real person is using a real Mac: the cursor moves, text gets typed, messages arrive, windows come to the front.

Use it to screen-record a demo for HeyGen (or any editor), export an MP4 automatically, or grab stills.

- **Accurate, not guessed.** Each screen is rebuilt from a real screenshot. Its status is shown in the [gallery](gallery.html): `matched`, `partial` or `inferred`.
- **Data in, screen out.** Names, messages and tasks come from your JSON. The screen layout lives in the repo, and you update it when the app changes.
- **Your desktop.** Use any background image (your wallpaper). Stack desktop apps and Chrome windows in any layout.
- **No build step, no server.** Plain HTML + ES modules. Runs from any static file server or GitHub Pages.

## Platforms

**Mac desktop** (menu bar, Dock, notifications, your wallpaper)

| App (`app` name) | Screens | Status |
|---|---|---|
| Claude desktop (`claude-desktop`) | Code tab chat | matched |
| | Scheduled, New task sheet | inferred |
| WhatsApp desktop (`whatsapp-desktop`) | chat, dark/light | partial |
| Signal desktop (`signal-desktop`) | chat, dark/light | inferred |
| iTerm2 (`iterm`) | Claude Code session (from real captures) | partial |
| | zsh shell | inferred |
| Google Chrome (`chrome`) | tabs + any page: screenshot, HTML or a web app below | inferred |

**Web apps** (shown inside Chrome, or on their own)

| App | Screens | Status |
|---|---|---|
| Gmail (`gmail`) | inbox, email, reply, compose | inferred |
| Google Calendar (`google-calendar`) | week, event popover, create event | inferred |
| Google Sheets (`google-sheets`) | grid with formulas (SUM, AVERAGE, …) | inferred |
| Google Docs (`google-docs`) | document, live typing, collaborators | inferred |
| X / Twitter (`x-web`) | home timeline, post, profile, dark/light | inferred |
| WhatsApp Web | `whatsapp-desktop` inside Chrome | partial |

**iPhone** (`"os": {"type": "ios"}`: phone in the middle, left or right; touch pointer; keyboard)

| App | Screens | Status |
|---|---|---|
| Home screen (`ios-home`) | icons, dock, search | inferred |
| WhatsApp (`whatsapp-ios`) | chat (dark/light), chats list | partial |
| Signal (`signal-ios`) | chat, light/dark | inferred |
| Claude (`claude-ios`) | empty state, chat, light/dark | inferred |
| iMessage (`imessage`) | chat | inferred |

Every screen's targets and actions are listed in the [gallery](gallery.html).

To add or fix a screen, see [docs/ADD-A-SCREEN.md](docs/ADD-A-SCREEN.md).

## Quick start

```bash
git clone <this repo> screenkit && cd screenkit
python3 -m http.server 8765        # any static server works
```

- Studio (edit and preview): http://localhost:8765/
- Player (clean, full screen, for recording): http://localhost:8765/play.html?flow=flows/claude-schedule.json
- Gallery (every screen + its targets and actions): http://localhost:8765/gallery.html

### Player options

| Param | Meaning |
|---|---|
| `flow=flows/x.json` | Flow to play (`flow=local` = the one open in the Studio) |
| `delay=1500` | Wait before starting (time to start your recorder) |
| `autoplay=0` | Don't start; press Space |
| `step=N` | Jump to the screen after step N and stop (stills, thumbnails) |
| `speed=1.5` | Faster or slower |
| `bg=URL` | Background image override (`bg=local` = the image you picked in the Studio) |

Keys: Space = play/restart, F = full screen, H = hide hint. The mouse pointer is hidden while it plays.

### Record for HeyGen

1. **Manual:** open the player full screen (F) and record with QuickTime / OBS / Screen Studio.
2. **Automatic MP4** (needs Chrome + ffmpeg):
   ```bash
   node tools/record.mjs flows/claude-schedule.json out.mp4      # 1920x1080, 30 fps
   ```
3. Upload the MP4 to HeyGen as the screen/background layer behind your avatar.

Stills: `tools/snapshot.sh flows/claude-schedule.json 9 still.png` (state after step 9).

## A flow in 20 lines

```json
{
  "title": "Reply on WhatsApp",
  "background": { "image": "assets/wallpapers/local/my-desktop.jpg" },
  "windows": [
    { "id": "wa", "app": "whatsapp-desktop", "x": 200, "y": 70, "w": 1520, "h": 860,
      "data": { "contact": { "name": "Sherpa" }, "messages": [] } }
  ],
  "flow": [
    { "do": "wa.receive", "args": { "text": "Script v3 is ready.", "typingMs": 1500 } },
    { "click": "wa:input" },
    { "type": "wa:input", "text": "Approve v3", "cps": 15 },
    { "click": "wa:send", "do": "wa.send" },
    { "camera": { "target": "wa:messages", "scale": 1.4 }, "after": 1500 },
    { "camera": "reset" }
  ]
}
```

Full reference: [docs/FLOW.md](docs/FLOW.md).

## Repo layout

```
index.html  play.html  gallery.html     studio, player, gallery
src/core.js                             stage, cursor, camera, flow player
src/platforms/<app>.js                  one file per app: defaults, render, actions, screens (+status)
styles/screenkit.css                    all styles
flows/                                  example flows (+ index.json for the Studio menu)
reference/<app>/                        notes on the real screenshots each screen copies
assets/                                 fonts, WhatsApp wallpapers; assets/wallpapers/local/ is git-ignored
tools/record.mjs  tools/snapshot.sh     MP4 export, stills
AGENTS.md                               rules for AI agents using or editing this repo
```

## Privacy

Screens use made-up data. Reference screenshots go in `reference/` only after names, numbers, emails and chat content are replaced with mock data. Your own wallpaper and raw screenshots stay in git-ignored folders (`assets/wallpapers/local/`, `reference/_local/`).

## Licence

MIT (see [LICENSE](LICENSE)). Fonts and third-party assets: [CREDITS.md](CREDITS.md). App names and UI designs belong to their owners. This is an independent mock-up tool, not affiliated with Anthropic, Meta or Google.
