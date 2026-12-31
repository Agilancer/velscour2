---
name: critics-round
description: Hold a round of the three critics (character artist, creature animator, technical art lead) on models, animations, spells, places or screens of Velscour 2, record the verdicts and cure what they found. Use when a model is finished, when asked to critique or improve art, and before anything is called done.
---
# A critics' round

How it is held, word for word: `docs/briefs/critics.md`. Who they are and the scale: `docs/critics/BRIEF.md`.

0. **Clay first, for every hero and every new suit** (the owner, 30 December 2026): `node tools/review/bench.mjs <out> <hero> rows=clay z=1` and `rows=grips`; the same with `lod=1`, as phones draw it. Without paint a stuck-on thumb, a dent, a hole, a face without eyes shows. Look at body, face, hands, knees and boots from all sixteen sides and cure what is badly shaped before any critic sees the hero (`tools/rig/fingers.py --grow`, `tools/forge/darn.py --fix`, `tools/forge/relief.py`). The artist and the technical art lead get the clay sheets too.
1. Take the pictures from the game: `node tools/review/judge.js <out> <names>` (`xargs -P 2`, in the background), then `tools/review/court.py`. Look at some yourself; a black sheet wastes three critics.
2. Three helpers side by side, one each: `character-artist`, `creature-animator`, `technical-art-lead` (in `.claude/agents`). Give each only: the folder of sheets, the names, the number of the round. None sees what the others write. At most 20 models a round.
3. The verdicts go into `docs/critics/round<N>/` exactly as given.
4. Approved = three times 8 or more **and** three times APPROVE. Nothing is rounded.
5. Cure: first what all of them share, then the "must" points, worst first. Look. Next round. After two rounds without approval, rebuild that model from the start.
6. Table into `docs/STATUS.md`, open points into `docs/HANDOFF.md` section 11.
