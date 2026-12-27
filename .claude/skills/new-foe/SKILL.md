---
name: new-foe
description: Make a new enemy, champion, guardian, beast or pet for Velscour 2 from idea to game, or overhaul one. Use for any request about new monsters, bosses, animals or companions, and when a foe looks, moves or fights wrong.
---
# A new foe

Read `docs/style/enemies.md` (the guide, with the numbers), `docs/style/animation.md`, `docs/BESTIARY.md` (what exists, so that nothing is made twice). The first game's version comes first: `src/data/legacy.js` says where.

1. **One sentence**: what it was, what went wrong, what question it asks the player. Write it into `docs/BESTIARY.md` now. If the same question is already asked in that land, think again.
2. **Outline first.** Draw or kitbash until its shape at 80 pixels is its own. Free ways before paid ones: `tools/forge/graft.py`, `tools/forge/armourer.py`, `tools/borrow/monsters.py`. Paid: an entry in `tools/meshy/assets.py`, then `python3 tools/meshy/meshy.py cost <name>` before anything is made, and no gory words or names in what is sent.
3. **Body**: `docs/HANDOFF.md` section 8 has the chain as commands (intake, part, relief, skins). Then `. tools/meshy/env.sh; $PY tools/tests/paint.py <model>`.
4. **Behaviour**: numbers in `src/data/foes.js` or the land's own file, inside the bands of the guide. Two attacks, one deed only it has, told in time, two deaths, own fluid, own pieces, four sounds.
5. **Movement**: an entry in `src/anim/`, recorded motion bent to its body, own walk. `node tools/tests/motion.mjs only=<name>`.
6. **Look**: `node tools/review/judge.js /tmp/j <model>`; the neighbour test with `tools/review/lineup.js`; then in its area with `tools/tests/play.js`.
7. **Three critics** (skill `critics-round`). Cure, show again, until three times 8.
8. Tests: syntax, unique --all, skins.py, relief.py --check, `tools/tests/fight.js` and `guardian.js area= class=` for a guardian (nobody may ever just stand there). Then the checklist at the end of the guide, point by point.
9. A new picture in `docs/look`, a line in `docs/STATUS.md`.
