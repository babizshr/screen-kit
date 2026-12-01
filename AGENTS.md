# Rules for AI agents

You are using or editing ScreenKit, a library of accurate app screens driven by JSON flows.

1. **Never invent a screen.** If a video needs a screen or state that isn't in the Gallery (or is `inferred` and accuracy matters), stop and ask the human for a screenshot of the real app. Don't draw it from memory.
2. **To show a screen, write a flow** (`flows/*.json`, format in `docs/FLOW.md`). Don't copy markup into another project. Use the targets and actions listed in `gallery.html` / each `src/platforms/<app>.js`.
3. **To change a screen, follow `docs/ADD-A-SCREEN.md`.** Copy from the reference screenshot; update the `status` honestly.
4. **Mock data only.** No real names, numbers, emails, chat text or account details in flows, defaults or references. Clean screenshots before they enter `reference/`. Raw screenshots and personal wallpapers stay in `reference/_local/` and `assets/wallpapers/local/` (git-ignored).
5. **Check your work visually:** `tools/snapshot.sh <flow> <step> out.png` and look at the image; `node tools/record.mjs <flow> out.mp4` for motion.
6. Keep it dependency-free: plain ES modules, no build step, no npm packages in the runtime.
