# iOS app screens: references

Screens in `src/platforms/ios-apps.js` (`ios-home`, `whatsapp-ios`, `signal-ios`, `claude-ios`, `imessage`) and the device parts in `src/platforms/ios.js`.

| App / screen | Status | Reference |
|---|---|---|
| `whatsapp-ios` chat (dark) | partial | open-mock screenshot of a WhatsApp iOS dark chat (made for the 2026-11-19 "AI content team" video, already redacted; not copied here). Colours sampled from it: header `#1f2c34`, chat bg `#0b141a` + doodle, incoming `#202c33`, outgoing `#005c4b`, bar `#1a1a1a`, field `#2a3942`, mic circle `#00a884`, read ticks `#53bdeb`, icons `#8696a0`. Layout (back chevron, 36pt green avatar, name + "online", video + phone; + / field with emoji / green mic) follows it. |
| `whatsapp-ios` chat (light), chats list | inferred | From memory of WhatsApp iOS 2024+. Needs a screenshot. |
| `signal-ios` chat (light/dark) | inferred | From memory. Needs a screenshot. |
| `claude-ios` chat / empty / dark | inferred | From memory. Real greeting font is a serif (not bundled; Inter used). Needs a screenshot. |
| `imessage` chat | inferred | From memory of iOS 18 Messages. Needs a screenshot. |
| `ios-home` | inferred | From memory of iOS 18. App icons are own simplified drawings (no vendor artwork). Needs a screenshot. |
| iOS keyboard, banner, status bar (`ios.js`) | inferred | From memory. |

To upgrade a screen: add a cleaned screenshot here as `reference/ios/<app>-<screen>.png` with a line in this table (date, iOS version, app version, theme), then follow `docs/ADD-A-SCREEN.md`.

Note: the render server has no colour-emoji font, so the example flows avoid emoji (they would show as boxes).
