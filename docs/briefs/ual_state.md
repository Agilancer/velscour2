# The heroes' motion from zero, out of the two UAL archives: where it stands

Asked for on 29 December 2026: *"Delete ALL the animations from all 20 characters. Do not reference them at all. Start completely over."* *"Make sure the proper gendered animations go to the proper genders."* *"Re-do all the animations for the required skills within the game."* *"There are 20 heroes including the new vampire class."* *"Make sure all the weapons look perfect and don't act strange, like the lancer's lance bends weirdly sometimes."* *"Make sure weapons have skeletons."*

**Settled with the owner**
- The archives hold 84 clips that can be used (no bow, no spear, no staff, nothing for two weapons); the heroes have 573 named moves, 720 skills (36 each) and 40 signs. Legs, hips and trunk come out of UAL wherever a clip fits, cut and timed for each hero alone; arms and weapons are posed anew for each move; what UAL has nothing for is written from zero. No KayKit, no Mesh2Motion, no Mixamo, nothing of the old files.
- **The archives' clips are the main source and the measure of style** (the owner, 29 December: "use the animations as the main source and reference point for style and what not"); articles only help with timing and with weapons the archives do not have ([`weapons_in_motion.md`](../research/weapons_in_motion.md), "What comes first").
- Women: **Ranger, Rogue, Dragon Knight, Carrion Witch, Boomerang Knight.** The archives have no clips of their own for women (the README of the Female Mannequin says so): theirs are laid on her bones and get a bearing of their own (width of the stand, hips, shoulders, stride). No woman shares a stand, walk or run with a man. The other fifteen are men.
- Order: the **Barbarian** whole, all three critics at 8.0 or more, then **stop and show him**. The other nineteen after the owner's word.
- Checks: sixteen views in Blender, three critics who see pictures only, and every test of the hero list in the owner's brief.

**Done**
- `tools/motion/ual_read.py`: both archives read, for him (`M`) and for her (`F`), on the spot and travelling (`_RM`); `check` says ok for 336 clips. `deal` hands clips to a hero under his own names (it knows who is a woman); then `fit.py <hero>`, `pack.py`.
- The lance that bent: not the motion. On a stair the shaders raised every point by the slope only as far as 1.2 m from the hero (`HELD.far` in `src/render/surface.js` now takes what is held all the way). Seen on a stair, before and after.
- `tools/tests/rigid.mjs`: no weapon of the twenty skews or stretches in any deed.

**Traps**
- What a set calls its rest is shared by all sets (`REST` in `motion.js` keeps the first it reads): `ual_read.py` writes the same one.
- A blow of the library turns the arm 130 degrees in one picture at its quickest: that is its whip, not a fault.
- Windows: `python` is the one with numpy; browser tools want `NODE_PATH="$(cygpath -w "$(npm root -g)")"`; Blender lies in `C:/Program Files/Blender Foundation/Blender 5.2/`.

**How it is built (decided 29 December, in this order)**
1. `docs/briefs/ual_need.json`: the names of every clip, skill and sign the game asks for, hero by hero. Names only, taken before the old files went.
2. New layer `src/anim/ual/`: `deed.js` (how a deed is written: `act`, `aim`, `late` of `own/kit.js` and the knees and toes of `own/deeds.js`, nothing of what a deed looks like) and `base.js` (a whole plain hero out of UAL: stand, walk, run, peace, every clip the engine plays, a gesture for every kind of skill). Two sets that everybody shares until he is done: `ualm.bin` for men, `ualf.bin` for women. A hero who has not been rebuilt stands on `base` and says so (`tools/tests/anew.mjs`).
3. Out go: the twenty hero files in `src/anim/own/` with their wards, edges and pikes, `src/anim/stand/<class>.js`, the hero sets in `assets/motion/` (the twenty, `mages`, `gait`, `rokoko`, `strike`), the tables of the heroes in `bearing.js` and `travel.js`, `STYLES`, `SCHOOL`, `CLASS`, `MOVES`, `THROWN`, `CLEAR`, `SHOVE`, `LOW` in `heroes.js`, and the heroes' words in `src/skills/gestures.js` (`BOOK`). `COMMON` stays for the townsfolk only. Foes, folk and beasts are not touched: `sword axe bow magic great dead beast plain folk` stay for them.
4. The Barbarian: `python tools/motion/ual_read.py deal <npz> barbarian <raw> ...`, `fit.py`, `pack.py`, `src/anim/own/barbarian.js`, `src/anim/stand/barbarian.js`.
A helper gives the weapons their skeletons on `claude/weapon-bones`; to be looked at and merged here.
