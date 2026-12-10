<div align="center">

# ScreenKit

**Open-source mockup generator for animated app screens: fake chats, iPhone and desktop apps, recorded as video.**

[![Release](https://img.shields.io/github/v/release/babizshr/screen-kit?label=release&color=d97757)](https://github.com/babizshr/screen-kit/releases)
[![License](https://img.shields.io/github/license/babizshr/screen-kit?color=d97757)](LICENSE)
[![CI](https://github.com/babizshr/screen-kit/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/babizshr/screen-kit/actions/workflows/ci.yml)
[![Dependencies](https://img.shields.io/badge/dependencies-0-d97757)](#)
[![No build step](https://img.shields.io/badge/build-none-d97757)](#)

[Live demo](https://babizshr.github.io/screen-kit/) · [Quick start](#quick-start) · [Screenshots](#screenshots) · [Platforms](#platforms) · [Flow format](docs/FLOW.md) · [Add a screen](docs/ADD-A-SCREEN.md) · [Gallery](https://babizshr.github.io/screen-kit/gallery.html)

</div>

---

ScreenKit is an open-source screen mockup tool for demo videos, tutorials and AI avatar videos (HeyGen). It draws realistic, animated screens of WhatsApp, iMessage, Signal, Claude, Gmail, Google Calendar, Sheets and Docs, X (Twitter), iTerm2 and the iPhone home screen. You describe what's on screen and what happens in a JSON file. ScreenKit plays it in the browser like a real person is using a real Mac: the cursor moves, text gets typed, messages arrive, windows come to the front.

Use it to screen-record a demo for HeyGen (or any editor), export an MP4 automatically, or grab stills.

- **Accurate, not guessed.** Each screen is rebuilt from a real screenshot. Its status is shown in the [gallery](https://babizshr.github.io/screen-kit/gallery.html): `matched`, `partial` or `inferred`.
- **Data in, screen out.** Names, messages and tasks come from your JSON. The screen layout lives in the repo, and you update it when the app changes.
- **Your desktop.** Use any background image (your wallpaper). Stack desktop apps and Chrome windows in any layout.
- **No build step, no server.** Plain HTML + ES modules. Runs from any static file server or GitHub Pages.

## Screenshots

The last frame of each example flow in `flows/`. Click a tile to open its flow.

**Mac desktop**

<table>
<tr><td width="33%" valign="top"><a href="flows/claude-schedule.json"><img src="docs/screenshots/claude-schedule.jpg" alt="Claude desktop: create a scheduled task"></a><br><sub>Claude desktop: create a scheduled task</sub></td><td width="33%" valign="top"><a href="flows/chrome-over-claude.json"><img src="docs/screenshots/chrome-over-claude.jpg" alt="Chrome (WhatsApp Web) in front of the Claude desktop app"></a><br><sub>Chrome (WhatsApp Web) in front of the Claude desktop app</sub></td><td width="33%" valign="top"><a href="flows/whatsapp-chat.json"><img src="docs/screenshots/whatsapp-chat.jpg" alt="WhatsApp desktop: get a message, reply"></a><br><sub>WhatsApp desktop: get a message, reply</sub></td></tr>
<tr><td width="33%" valign="top"><a href="flows/signal-chat.json"><img src="docs/screenshots/signal-chat.jpg" alt="Signal Desktop: get a message, reply"></a><br><sub>Signal Desktop: get a message, reply</sub></td><td width="33%" valign="top"><a href="flows/signal-chat-light.json"><img src="docs/screenshots/signal-chat-light.jpg" alt="Signal Desktop (light): typing, then a reply"></a><br><sub>Signal Desktop (light): typing, then a reply</sub></td><td width="33%" valign="top"><a href="flows/iterm-commands.json"><img src="docs/screenshots/iterm-commands.jpg" alt="iTerm2: run the tests"></a><br><sub>iTerm2: run the tests</sub></td></tr>
<tr><td width="33%" valign="top"><a href="flows/iterm-claude-code.json"><img src="docs/screenshots/iterm-claude-code.jpg" alt="iTerm2: a Claude Code session"></a><br><sub>iTerm2: a Claude Code session</sub></td></tr>
</table>

**Web apps (in Chrome)**

<table>
<tr><td width="33%" valign="top"><a href="flows/gmail-compose.json"><img src="docs/screenshots/gmail-compose.jpg" alt="Gmail in Chrome: new email arrives, reply, then compose and send"></a><br><sub>Gmail in Chrome: new email arrives, reply, then compose and send</sub></td><td width="33%" valign="top"><a href="flows/calendar-create.json"><img src="docs/screenshots/calendar-create.jpg" alt="Google Calendar in Chrome: check an event, then create a new one"></a><br><sub>Google Calendar in Chrome: check an event, then create a new one</sub></td><td width="33%" valign="top"><a href="flows/sheets-sum.json"><img src="docs/screenshots/sheets-sum.jpg" alt="Google Sheets in Chrome: total a column with =SUM"></a><br><sub>Google Sheets in Chrome: total a column with =SUM</sub></td></tr>
<tr><td width="33%" valign="top"><a href="flows/docs-write.json"><img src="docs/screenshots/docs-write.jpg" alt="Google Docs in Chrome: finish the timeline of a shared brief"></a><br><sub>Google Docs in Chrome: finish the timeline of a shared brief</sub></td><td width="33%" valign="top"><a href="flows/x-post.json"><img src="docs/screenshots/x-post.jpg" alt="X web: write a post, publish it, like a post, a new post arrives"></a><br><sub>X web: write a post, publish it, like a post, a new post arrives</sub></td><td width="33%" valign="top"><a href="flows/x-thread.json"><img src="docs/screenshots/x-thread.jpg" alt="X web: open a post, reply, scroll the replies, like a reply"></a><br><sub>X web: open a post, reply, scroll the replies, like a reply</sub></td></tr>
</table>

**iPhone**

<table>
<tr><td width="33%" valign="top"><a href="flows/ios-whatsapp.json"><img src="docs/screenshots/ios-whatsapp.jpg" alt="iPhone: WhatsApp from the home screen"></a><br><sub>iPhone: WhatsApp from the home screen</sub></td><td width="33%" valign="top"><a href="flows/ios-claude.json"><img src="docs/screenshots/ios-claude.jpg" alt="iPhone: ask Claude"></a><br><sub>iPhone: ask Claude</sub></td><td width="33%" valign="top"><a href="flows/ios-signal.json"><img src="docs/screenshots/ios-signal.jpg" alt="iPhone: Signal chat"></a><br><sub>iPhone: Signal chat</sub></td></tr>
<tr><td width="33%" valign="top"><a href="flows/ios-imessage.json"><img src="docs/screenshots/ios-imessage.jpg" alt="iPhone: iMessage"></a><br><sub>iPhone: iMessage</sub></td></tr>
</table>

Regenerate them with `tools/snapshot.sh flows/<flow>.json 999 docs/screenshots/<flow>.png`.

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
| | PDF / document pages, scroll + highlighted passage | inferred |
| Social wall (`social-wall`) | X, Facebook, LinkedIn posts + YouTube, Instagram, TikTok comments stamped on the wallpaper, auto-arranged by count | partial |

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

Every screen's targets and actions are listed in the [gallery](https://babizshr.github.io/screen-kit/gallery.html).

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
| `t=3.2` | Seek mode: draw the exact frame at 3.2 s and stop |

Keys: Space = play/restart, F = full screen, H = hide hint. The mouse pointer is hidden while it plays.

### Record for HeyGen

1. **Manual:** open the player full screen (F) and record with QuickTime / OBS / Screen Studio.
2. **Automatic MP4** (needs Chrome + ffmpeg):
   ```bash
   node tools/record.mjs flows/claude-schedule.json out.mp4 --exact   # frame-exact, 1920x1080, 30 fps
   node tools/record.mjs flows/claude-schedule.json out.mp4           # live real-time capture
   ```
3. Upload the MP4 to HeyGen as the screen/background layer behind your avatar.

### Use with HyperFrames

Either drop the MP4 in as a video clip, or use **seek mode**: HyperFrames drives the flow frame by frame, live in its preview, with exact step times for captions and zooms:

```bash
node tools/hf-scene.mjs ~/videos/my-film flows/whatsapp-chat.json --id wa
```

See [docs/HYPERFRAMES.md](docs/HYPERFRAMES.md).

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
docs/screenshots/                       README tiles (last frame of each flow)
reference/<app>/                        notes on the real screenshots each screen copies
assets/                                 fonts, WhatsApp wallpapers; assets/wallpapers/local/ is git-ignored
tools/record.mjs  tools/snapshot.sh     MP4 export (real time or --exact), stills
tools/hf-scene.mjs                      HyperFrames scene from a flow (seek mode)
tools/seek-check.mjs                    seek vs real-time comparison for every flow
src/hyperframes.js  dist/               HyperFrames adapter; classic-script bundle (tools/build.sh)
AGENTS.md                               rules for AI agents using or editing this repo
```

## Privacy

Screens use made-up data. Reference screenshots go in `reference/` only after names, numbers, emails and chat content are replaced with mock data. Your own wallpaper and raw screenshots stay in git-ignored folders (`assets/wallpapers/local/`, `reference/_local/`).

## Licence

MIT (see [LICENSE](LICENSE)). Fonts and third-party assets: [CREDITS.md](CREDITS.md). App names and UI designs belong to their owners. This is an independent mock-up tool, not affiliated with Anthropic, Meta or Google.
