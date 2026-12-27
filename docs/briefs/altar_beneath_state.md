# The Altar Beneath the Meat: where it stands

The brief is [`blender_land.md`](blender_land.md), the people are in [`BESTIARY.md`](../BESTIARY.md), the verdicts in `docs/critics/round19/altar_beneath_artist.md`, `_animator.md` and `_techart.md`. This page is what is true on 27 December 2026. It was brought in **playable, before the critics were content with it**, because every place of the game is to have something to play first. The critics' pass starts at section 3.

See it: `?go&class=paladin&lvl=8&seed=3&q=high&area=altar_beneath`. The last place on the Long Road of the Hollow Vale, after the Desecrated Cathedral. No credits were spent on it.

## 1. What is there

- **Twelve rooms** (nine or so to a walk): throat, vestry, font, pews, choir, reliquary, organ, ribs, veins, offerings, confession, and the hall of the altar.
- **Eight kinds and a guardian**: kneeler, tooth_pilgrim, gut_thurifer, font_belly, shut_cantor, stitched_deacon, hand_of_hands, veil_of_skin; meat_altar. Deeds, voices, falls and motion of their own.
- **Only here** (`only.js`): the place breathes, walls and floor in one wave that comes from the altar and is faster the nearer one is; its heart strikes, and then the blisters in the floor throw off whoever stands on them, foes too. Behind one the way in shuts.
- **The guardian never leaves its place** (`rooted` in its row). Three phases: the slab is a mouth, then the doors open and it looks, then the ribs open and the heart beats in the floor.
- **Song**: root 41.2, a hum with a shut mouth (`hum`, new in `score.js`), the heart for a drum. **Sky**: motes of fat that go with the breath.

| File | Holds |
|---|---|
| `src/lands/altar_beneath/` | kit, people, deeds, motion (`men.js`, `beasts.js`, `lord.js`), voices, the heart |
| `tools/blend/altar.py`, `altarrooms.py`, `altarfloors.py`, `altarhides.py` | walls, props, floors, the pictures of skin, wool, bone and wax |
| `tools/blend/altarfolk.py`, `altarbeasts.py`, `altarlord.py` | the nine bodies |
| `tools/blend/altarwords.py`, `stuffs_altar.py` | its words and stuffs. `wound()` winds every piece one way and outwards: a knocked edge that lies inside out is not drawn, and a stone looks like six cards. Every book of ours goes through it; other lands may want it |

Touched for it and used by others too: `surface.js` (`uBreath`, `uFill`), `stage.js`, `fx.js` (`uFill`: how full a danger mark is; 1 everywhere else), `build.js` (`alive`: what breathes), `gen.js`, `edges.js` (low wall `gum`), `game.js` (where a guardian stands: `throne`), `unit.js` (`rooted`), `score.js`, `wicks.js`, `places.js`, `bring.js`; `atelier.py` (`tube`), `bake.py` (a cloth may say how cloudy it is), `monsters.py` (`look='own'`: a body keeps its own lightness), `paint.py`.

## 2. What was run after the last merge

No faults: syntax, style, world, unique (`--all`: 0 alike), walls, area (20, all three thirds), wreck, skins (1177 models), relief `--check`, `paint.py` for the nine bodies (it notes: kneeler and stitched_deacon have very dark darks, the veil hardly any colour).

| Whole walk on auto-play, 390x844, from level 6 | seconds | deaths | the guardian |
|---|---|---|---|
| barbarian, seed 4 | 305 | 2 | 98 s |
| wizard, seed 6 | 420 | 0 | 141 s |
| paladin, seed 3 | 261 | 0 | 112 s |
| paladin, seed 5 | 341 | 0 | 91 s |

0 errors in all four, nobody stood still. Only the last one was walked with the Barracks merged in; the barbarian and the wizard before Drownmill and the Barracks. The guardian by itself, before the last merge: paladin 90 s, barbarian 88, wizard 126, monk 60; asked for were 80 to 110, so **the wizard takes too long and the monk is too quick**.

A picture at `mid`, three runs of `perf.js`: 81, 112 and 185 draws, 208, 200 and 354 thousand triangles, 47 MB before the first step. **The dearest is over the aim** (140 and 320), all are under the limit (330 and 700).

Not run: `survey.js` in the three sizes, five classes on five seeds after the last change. The voices were never listened to.

## 3. What the critics have said (round 19, first showing)

They need 8 and APPROVE from all three. **None of the nine bodies has it.**

| | Artist | Animator | Technical lead |
|---|---|---|---|
| hand_of_hands | 7.5 | 8 | 8.5 |
| veil_of_skin | 7 | 8 | 8 |
| shut_cantor | 7 | 7.5 | 8.5 |
| font_belly | 6.5 | 7.5 | 8 |
| kneeler | 6.5 | 7.5 | 7.5 |
| meat_altar | 7 | 7.5 | 7 |
| gut_thurifer | 6 | 7 | 8 |
| stitched_deacon | 6 | 7.5 | 7.5 |
| tooth_pilgrim | 6 | 7.5 | 7 |
| the rooms and props | 7 | not judged | 7 |

**Since then**, and **seen by no critic**, so no better mark may be claimed: all pieces are closed (the torn stones, open sleeves and gaping hinges were faces wound the wrong way); skin, wool, bone and wax were painted anew, calmer and without orange; the deaths were gone over, what has grown on a body falls by itself; blows that began alike no longer do; the skins on the rack, the shoes, the flesh floor, the blisters and the blood are new; danger is an edge and not a red cloth; the guardian is no longer smeared all over, and the camera keeps its eyes in the picture.

## 4. What is open: start here

1. **Heads** (the artist's worst point for five of nine): the thurifer's shut eyes and torn cheeks, the font's scalped skull, the cantor's sewn mouth, the veil's folded face and hair, the pilgrim's face.
2. **Joints like pipe fittings**: kneeler and hand_of_hands. One skin over the bend, two or three rings with shared weights, a knob under the skin.
3. **What a body is sewn to**: the deacon's three seams (they should be raw flesh and thick cord), sleeve heads and collars of deacon and font, the pilgrim's teeth (three sizes, some broken), the gut that ought to come out of the thurifer's own belly, his cuffs, the wrist bones of the hand (too bright), the veil's hands (no fingers).
4. **The guardian's face**: a mouth grown over instead of a saw-tooth edge, lids with weight, ribs rooted on the spine; an arch and a slab that break when it dies (there are no bones for that yet).
5. **The dead** (lowest skin over the floor, in cm): deacon's arms up to 37 and heads up to 51, font's arm up to 20 and head 12 to 15, pilgrim's jaw 18 to 27; under the floor: the veil's head 9 to 15, the hand's stump 27 in `dieF`. Measure with a grid on the floor before lowering anything.
6. The kneeler's hat has a motion of its own in `beasts.js` and no bone `hat` in the model.
7. Blood on the veil still lies in short slanting dashes, as it did on the guardian.
8. On an upright phone the hero stands behind the stick while the guardian is far away; lying down, the ring for turning a blow covers its face.
9. The guardian's time for wizard and monk; draws and triangles at `mid`.
