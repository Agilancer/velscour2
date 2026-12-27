# Drownmill: where it stands

The brief is [`blender_land.md`](blender_land.md), the people are in [`BESTIARY.md`](../BESTIARY.md), the verdicts in `docs/critics/round14/drownmill_artist.md`, `_animator.md`, `_techart.md` (first showing) and the same three with `_2` (second showing). This page is what is true on 27 December 2026. It was brought in **playable, before the critics were content with all of it**, because every place of the game is to have something to play first. The critics' pass starts at section 4.

See it: `?go&class=paladin&lvl=13&seed=3&q=high&area=drownmill`. A side way off the Gallows Road. No credits were spent on it.

## 1. What is there

- **Twelve rooms**: outdoors landing, weir, ferry, race (the great wheel turns) and sluice; indoors bakehouse, bolting, sackloft, stonefloor, hoppers, chutes, and the grindfloor (the guardian stands on the bedstone, twenty metres of it).
- **Eight kinds and a guardian**: mill_ghast, mill_sackman, mill_flathand, mill_sieve, mill_sluicer, mill_stoneneck, mill_eel, mill_loaf; mill_miller. Deeds, voices, falls and motion of their own.
- **Only here** (`only.js`): flour hangs in the air, slows whoever breathes it, and goes up with a spark, one cloud after the other. It belongs to nobody: what the hero lights hurts them, what they light hurts him.
- **Song**: the wheel that has not noticed (`wheel`, new in `score.js`). **Light**: a white lid without a sun, flour that hands it on, lamps yellow as bile, blue jars.

| File | Holds |
|---|---|
| `src/lands/drownmill/` | kit, people, deeds, motion, voices, the flour |
| `tools/blend/drownmill.py`, `millfloor.py` | walls, props, floors |
| `tools/blend/drownmill_folk.py`, `drownmill_beasts.py` | the nine bodies |

Touched for it and used by others too: `src/world/build.js` (`frays` in a kit: what was poured out thins out in crumbs near the floor; a fourth number in `snow`; what is lower than 19 cm throws no shadow, because it drew rings on itself), `src/render/fx.js` (edges of frost and pool), `src/world/gen.js` (`open.earth`), `src/game/game.js` (`errand()`: a chest in a nook is reached), `tools/blend/bake.py` (`whole`: parts that no far level thins; flour, dough, wet stone), `tools/borrow/monsters.py` (`relief`, `ao` and `wide` for one body). `tube` in `atelier.py` was inside out; that is cured, and every model of this place was built again after it.

## 2. What was run after the last merge

No faults: syntax, style, world, unique (`--all`: 0 alike), walls (4), area (20, all three thirds), wreck, relief `--check`. **One fault: skins** (1023 models, one failed).

`skins.py` calls mill_sackman a failure: his left arm holds no point. He has only one arm, the other is sewn into the sack; the skeleton is shared and keeps the bones. The critics saw nothing hang wrong. The test does not know about people with one arm yet.

## 3. Walks and cost

| Whole walk, upright phone, from level 13 | Seconds | Killed | Guardian | Deaths | Faults |
|---|---|---|---|---|---|
| Paladin, seed 3 (last merge) | 347 | 270 | 52 s | 0 | 0 |
| Monk, seed 5 (last merge) | 414 | 359 | 49 s | 0 | 0 |
| Wizard, seed 5 (one merge before) | 464 | 345 | 50 s | 0 | 0 |
| Barbarian, seed 7 (one merge before) | 411 | 355 | 72 s | 0 | 0 |
| Rogue, seed 9 (one merge before) | 289 | 254 | 17 s | 0 | 0 |

All came to the end by themselves; nobody stood still. Ranger, Necromancer and Gunner walked it earlier, also without a death. The Miller has 10800 life; the Rogue is through him in 17 seconds, which is short for a guardian. The Forsaken Wilds were walked once as well (Wizard, no fault), because `build.js` is everybody's.

A picture at middling quality (Paladin, 17 foes about, one awake): 108 draws, 161 thousand triangles; aim 140 and 320, limit 330 and 700. A crowd in the guardian's room has not been measured. Pictures on the card 203 MB; fetched before the first step 40.7 MB.

## 4. What the critics have said (round 14, second showing)

They need 8 and APPROVE from all three. **Six of nine bodies have it**, and so have the walls and props (the artist).

| | Artist | Animator | Technical lead | |
|---|---|---|---|---|
| mill_ghast | 8 | 8.5 | 8 | through |
| mill_sackman | 8 | 8 | 8 | through |
| mill_flathand | 8 | 8 | 8.5 | through |
| mill_sieve | 8 | 8 | 8 | through |
| mill_sluicer | 8 | 8 | 8.5 | through |
| mill_loaf | 8 | 8 | 8.5 | through |
| **mill_eel** | **7.5** | 8 | 8 | open |
| **mill_miller** | **7.5** | 8 | **7.5** | open |
| **mill_stoneneck** | **7.5** | **7.5** | **7.5** | open |
| walls and props | 8 | not judged | not judged | |
| **the place** | **7.5** | not judged | **7.5** | open |
| **the fights** | not judged | not judged | **7.5** | open |

Nothing was changed after this showing. The marks are of what stands in the game now.

## 5. What is open

**Musts of the critics**
1. **mill_stoneneck, the falls.** In all three deaths chest and head come up through the closed stone from .88 s on, lie on it, and sink through again. The stone (`hngstone`) has to stay on the neck and tip with him until he lies.
2. **mill_stoneneck, `rise`.** From .10 to .92 a forearm comes through the face of the stone, and the floor cuts its lower third off.
3. **mill_stoneneck, seen from above.** The upper face looks like a pleated paper umbrella: lightness 117 to 137 on mud of 57. Under 100, no pleats.
4. **mill_eel wears another skin in the game**: sage green with even rust red bars, a flat tail, one sharp corner in the body. In the studio it is near black, mottled and round. The technical lead looks for the cause in the blood that foes are born with (`uBlood` in `unit.js` and `surface.js`), which is made for bodies that stand; the corner is the coarse level.
5. **mill_miller, the mouth in his belly.** The stone in it has the grey and the specks of the floor he stands on, so one seems to look right through him. Throat deep red and wet, the stone a third smaller, deeper and bloody.
6. **Walls indoors.** Far walls, posts and gears are plain black (.01 to .02) with white lines; boards belong at .09 to .13 with a cold gleam. The low near walls look like cowhide: hard white blotches on black.
7. **Flour clouds are drawn over the figures.** The hero is 185 on a cloud of 193; the guardian is veiled for two and a half seconds in `millfill`, the ghast for half a second in `millwhite`. Lower clouds, thinner over bodies.

**Smaller things they named**
8. Stiff things cut their bearers in falls and rises: the sluicer's gate in `dieB`, the maid's hoop.
9. The first moments of `rise` are under the floor: sackman, maid, stoneneck. In the fall the eel's forearm is 15 cm in the floor and the loaf up to 43 cm (dough; it lies like that).
10. Being hit says too little on loaf, sluice keeper, miller and sackman. Some long threats stand quite still. Several bodies share the same recorded falls. `millslap` lands on the edge of the hand.
11. A black bar of soot stays after `millroll`. The inner disc of the signs of stoneneck and loaf ends before the blow. Whether the eel's ring is seen where it comes up was not to be judged from the pictures.
12. `paint.py` finds no fault but names four: ghast and loaf lighter than their kind (flour), the maid chalky, the sluice keeper with little colour.

**Not measured, not seen**
13. How dark the hero's darkest tenth is beside a lamp. A desktop and a phone lying on its side since the last changes. Nobody has listened to the song and the voices.
14. At `low` the pictures weigh 166 MB (measured before the last changes).
