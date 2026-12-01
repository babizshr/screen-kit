# iTerm2 references

No iTerm2 screenshot yet. The window chrome (title bar, tab bar, "Dark Background" colours, robbyrussell prompt) is **inferred** from memory of iTerm2 3.5 on macOS.

| Source | Date | Shows | Used for |
|---|---|---|---|
| Real Claude Code terminal captures (`tmux capture-pane -e -p`, 120×34) in content-studio `renders/2026-11-26-claude-install-as-app/lib/cc-captures/` (welcome, empty-prompt, effort-medium, mode-1/2/3, tool-attempt) | 2026-11-22 | Claude Code v2.1.330, Opus 5.5, synthetic demo folder | `claude-code` screen: block-character logo (xterm-256 colour 174 on black), header lines (246 grey), `◐ medium · /effort` right-aligned, `─` rules (244), `❯` input with dim placeholder, permission footer (`⏵⏵ auto mode on` 220, `⏵⏵ accept edits on` 147, `⏸ plan mode on` 73, `⏸ manual mode on · ? for shortcuts`), submitted prompt as a grey bar (bg 237, text 231), `⎿` result rows (246) |

**Replica (not in the captures):** `⏺ Tool(arg)` rows (green/red dot), spinner `✻ Thinking… (esc to interrupt)`, streamed `⏺` replies, inline-code colour. The captures were taken logged out, so no real tool output exists.

**Rendering note:** the bundled JetBrains Mono subset has no `⏵ ⏸ ⎿ ⏺ ◐ ❯`; the platform draws them as one-cell SVGs.

**Needed:** a screenshot of an iTerm2 window (with and without tabs) and of a logged-in Claude Code session with tool calls.
