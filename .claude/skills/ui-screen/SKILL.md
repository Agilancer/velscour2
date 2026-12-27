---
name: ui-screen
description: Build or change a screen, panel, button, HUD element, icon or text of Velscour 2's interface. Use for anything about UI, menus, readability, layout on a phone, landscape or portrait.
---
# A screen

Read `docs/style/interface.md` and `docs/style/words.md`; look at `docs/look/interface.jpg`.

1. What does the player want to know here, in which order? Take away the rest.
2. Build it from the tokens in `css/game.css` and the sculpted pieces in `assets/ui/frame`. A new piece is sculpted in `tools/ui/frames.py`, not drawn in CSS.
3. Look at **three sizes**: `node tools/review/ui.js <out> size=390x844`, `844x390`, `1280x720`; side by side with `tools/ui/sheet.py`. Longest name, largest number, empty, full.
4. During a fight: `only=fight,ask,boss`, **after every change of css, whatever screen it was for**: all sheets are loaded at once, so a rule begins with its screen (`#hall .go`, never `.go`). Nothing lies on anything else, the middle stays free.
5. `node tools/tests/style.mjs`, `node tools/tests/syntax.mjs`, `node tools/tests/play.js`, `node tools/tests/town.js`.
6. New picture for `docs/look/interface.jpg`.
