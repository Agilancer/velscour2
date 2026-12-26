---
name: ship
description: Test, commit, push, open and merge a pull request for Velscour 2, and bring the papers up to date. Use when the owner says "push", "merge", "PR", and at the end of every piece of work.
---
# Ship

1. `git status --short`: only your own finished files, added by name. No raw downloads, no originals of recorded motion, no key, no signed link, no personal detail, no name of an AI model.
2. Tests side by side (`docs/HANDOFF.md` section 5): always `syntax.mjs`, `style.mjs`, `unique.mjs --all`, `area.mjs 20`, `walls.mjs 4`, `world.mjs`, and `play.js` with two classes; if a GLB changed `skins.py`, `relief.py --check`, `paint.py`; if numbers changed `scale.mjs`, `builds.mjs`, `tree.mjs`; if the town or a panel changed `town.js`. A test that fails is told as failed, in the pull request too.
3. **Papers**: `docs/STATUS.md`; `docs/HANDOFF.md` sections 10, 11, 14; the state file of the job; `docs/DECISIONS.md` if something was decided; `docs/look` if something large looks different.
4. Commit (a sentence a player would understand, then the attribution your session was given). `git push -u origin <branch>`. Refused: fetch and merge, never force.
5. Pull request and merge by `gh api`, commands in `docs/HANDOFF.md` section 5. The owner has said more than once: push, open, merge, go on. For the owner's own repository and this game only.
6. `git fetch origin main && git merge --ff-only origin/main`. Tell the owner in three lines what is new to see.
