# Add or fix a screen from a screenshot

The goal is a screen that matches the real app, not a guess. Every screen carries a status:

- **matched**: layout, spacing, colours and labels copied from a real screenshot.
- **partial**: some parts copied (e.g. colours), the rest from memory.
- **inferred**: built from docs or memory. Needs a screenshot before it is trusted.

## Steps

1. **Take the screenshot.** Full window, at 100 % or 200 % zoom, dark and light if the app has both. One screenshot per screen or state (menu open, sheet open, empty state).
2. **Clean it.** Replace names, phone numbers, emails, avatars, chat text and account details with mock data (blur or paint over). Keep the raw file in `reference/_local/` (git-ignored) if you need it.
3. **Save the cleaned file** as `reference/<app>/<screen>.png` and add a line to `reference/<app>/README.md`: date, app version, OS, theme, and what it shows.
4. **Build or update the screen** in `src/platforms/<app>.js` (markup) and `styles/screenkit.css` (styles):
   - Measure from the screenshot: sidebar width, row heights, paddings, font sizes, radii. A 200 % screenshot means divide by 2.
   - Sample exact colours from the image (don't eyeball).
   - Copy every label exactly (capitalisation, punctuation, icons in the same order).
   - Put a `data-sk="name"` on everything a flow may click or type into; `data-sk-bind="field"` on typed fields.
   - All text comes from `data` with mock defaults. No real names.
5. **Compare.** Render the same state (`tools/snapshot.sh` or the Gallery) and put it next to the screenshot at the same size. Fix until the differences are only the font (Inter is used when the real font can't be shipped).
6. **Update the status** in the app's `screens` entry (`matched` / `partial`), with a one-line note on anything still inferred.
7. **Add an example flow** in `flows/` if the screen has a new interaction.

## New app checklist

- `src/platforms/<app>.js` exports `defaults`, `render(data)`, `actions`, `screens`, then calls `registerApp(name, {label, dockIcon, menus, defaults, render, actions, screens})`.
- Import it in `src/screenkit.js`.
- Class prefix per app (`cd-`, `wa-`, `cr-`), so screens can share a page.
- `render` is pure: data in, HTML string out. No network, no randomness (use `rng(seed)` from `util.js`).
- Actions mutate `ctx.data` and call `ctx.rerender()`. Use `ctx.sleep(ms)` for timing (it respects speed and fast-forward).
