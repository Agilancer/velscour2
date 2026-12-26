---
name: start
description: First thing in every session on Velscour 2, and after a long break. Reads the standing orders, checks the machine, finds out what is next, and says so to the owner in five lines. Use when a session begins, when asked "continue", "keep going", "what is next", or when picking up a handoff.
---
# Start

1. Read, in this order: `docs/STYLE_DIRECTIVE.md`, `docs/HANDOFF.md`, `docs/STATUS.md`. Then `docs/style/README.md`: it says which style guide belongs to the work at hand. Look at the pictures in `docs/look/README.md`: that is the standard.
2. A fresh machine: `bash tools/setup.sh`. It says at the end what is missing (Meshy sign-in goes by a link and a code that the owner confirms; never ask for a key).
3. The state of the tree: `git status --short | head`, `git log --oneline -5`, `git fetch origin main && git log --oneline HEAD..origin/main`.
4. That it runs: `node tools/tests/syntax.mjs && node tools/tests/style.mjs && node tools/tests/play.js class=paladin secs=25 shots=8,22 size=390x844`, and open the two pictures.
5. What is next: `docs/HANDOFF.md` section 10, first open point; if the owner has just asked for something, that comes first.
6. Tell the owner in at most five lines: what stands, what you will do now, what you need from them (mostly nothing). Then begin.

The owner writes from a phone, often while something else is going on. "Keep going" means: take the next point of section 10 and do not ask. Stray sentences that have nothing to do with the game are the microphone.
