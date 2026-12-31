# New bodies for the monsters: where the job stands

The running page of one job. Whoever goes on with it reads this first, and writes here **after every group**, before the pull request. Last written: 31 December 2026.

## What the owner asked for

- Look at every monster of Velscour 2, begin with the ugliest enemies and guardians, and give them new bodies with the credits of their Tripo Studio (all of them may go into it).
- Every body goes before the three critics, seen from sixteen sides. What fails is cured in Blender and by our own tools; only what cannot be saved is made again.
- Recoloured and rebuilt variants are welcome: each with a skin **and** an outline of its own.
- Plenty of zombies. Then the rest of the monsters of `bm`, then those of `velscourtactics`, all of them through the critics, all of them with animations of their own. **No zombie children, ever.**
- Show before and after. Write this page and the handoff all the time, and **push, open and merge a pull request group by group**: computing time is short.

## The groups

| Group | How many | In the game | Critics | Next |
|---|---|---|---|---|
| 1. Bodies from the Tripo Studio | 46 | yes, since the first pull request | rounds 34 to 36: 8 approved by all three, 38 sent back | cures under way, then judged again |
| 2. The walking dead | 41 | yes, since the first pull request | rounds 37 to 39: 2 approved by all three, 39 sent back | cures under way, then judged again |
| 3. Variants on bodies of group 1 | 9 | no, recipes stand in `tools/tripo/bodies.py` (`like=`) | not judged | after group 1, because they share its bodies |
| 4. The rest of `bm` | about 150 | no | not judged | see below |
| 5. The rest of `velscourtactics` | about 85, to be counted | no | not judged | after group 4 |

Approved by all three so far: `v_heart_hart`, `v_hedge_lion`, `v_hexen_cat`, `v_sluice_beaver`, `v_tom_dog`, `v_wood_thornback`, `v_cove_crab`, `v_hunt_tick`; `dead_cinder`, `dead_drowner`. **All the others stand in the game although the critics sent them back.** They are better than what they replaced, but they are not finished, and nobody is to call them so. Every verdict, word for word: `docs/critics/round34` to `round39`.

## What the zombies' critics want, and what is being done

1. **What names him must be seen on a phone.** Coffin, noose, hayfork, candles, silk, ice, shovel, ladle, mushrooms, crow, flour sack, nurse's cap, leeches: each becomes a real thing of its own (`tools/blend/walking_dead.py`) and keeps its own paint.
2. **An armed man's walk on empty hands** (`puppet`, `totter`, `stalk`, `march`): another walk, or `rest: .95`.
3. **The cast does what its words say**: the hand goes to the thing first, then it throws. No deed shares its word with a blow, and every `atk2` has a word of its own.
4. **Skirts and trouser legs** follow the shins, no boards between the knees, no shards on the floor when they rise.
5. **Whoever has struck does not turn his back** (`lay` with `turn`), wind-ups creep on instead of freezing, `bash` is not for long weapons.
6. **The dead lie still**: heads stay down, nobody rears again.

## How a group goes from raw to merged

1. Build: Tripo bodies `$PY tools/tripo/bake.py <name>`, then `$PY tools/tripo/into.py <name>`; the dead `$PY tools/borrow/deadbook.py <names> --out <dir> --jobs 3`; bodies of the sister games `tools/borrow/monsters.py`. Copy into `assets/models`, then `relief.py --add`, `pack.py`, `skins.py`, `paint.py` for those names. Recipes and words: [FORGE.md](FORGE.md), [ENGINE.md](ENGINE.md).
2. Move: words of `src/anim/quickfolk.js` for whoever has two legs, `quickbeasts.js` for the rest, in the `foes.js` of the land.
3. Look: `node tools/review/judge.js <dir> <names>`, then the three critics on at most twenty bodies a round (`.claude/skills/critics-round`). Eight and APPROVE from each, or it is cured and judged again.
4. Papers (this page, STATUS, HANDOFF 10, 11 and 14, [BESTIARY.md](BESTIARY.md)), `node tools/bestiary.mjs`, portraits `node tools/review/foefaces.js`, tests of the skill `ship`, pull request, merge.

Blender is on this machine only as a Python module (`/opt/bl/venv/bin/python`, `import bpy`). A tool that wants the program itself gets a small stand-in through `BLENDER=<script>` that runs `-P script -- args` under that module.

**Free Retry** exists only in the Studio's own window. If a body cannot be saved, the owner is told which one and why and presses it; we never pay for a second version unasked. So far no body has needed it.

## Group 4, `bm`: what is known

150 of its bodies are fit for use and not yet in this game; 80 have 65 bones, most of the rest 45 to 60. Dragons have 109 to 115 bones at 57,000 triangles and must be thinned to 21,000 (foes) or 27,000 (guardians). Left out for good: `zombie_boy_*`, `zombie_girl_*`. Order: dragons and dragonlings, harpies, goatmen, goblins, kobolds, night demons, worms, werebat, spiders, the possessed and the plague knights, necromancers, mannequins; then the court, the dawn, the bosses of legend and the single ones. The sister repositories are only read, never written to.

**Room:** the public page may weigh 1 GB. Possible without loss: ambience at a lower rate (18 MB, tried, not yet in), `docs` and `tools` off the public page (44 MB, needs a setting of the repository: ask the owner). The soundtrack is not touched without asking.
