# The Bellfounder's Yard: where it stands

The brief is [`blender_land.md`](blender_land.md), the people are in [`BESTIARY.md`](../BESTIARY.md), the verdicts in `docs/critics/round15/bellfounders_yard_artist.md`, `_animator.md` and `_techart.md`. This page is what is true on 27 December 2026. It was brought in **playable, before the critics were content with it**, because every place of the game is to have something to play first. The critics' pass starts at section 3.

See it: `?go&class=paladin&lvl=8&seed=3&q=high&area=bellfounders_yard`. A side way off the Forsaken Wilds. No credits were spent on it.

## 1. What is there

- **Twelve rooms**: gate, pits, carillon, kneelers, furnace, wax room, ropes, tuning, graves, scales, ore yard, and the twelfth bell (the guardian's floor is a dial).
- **Eight kinds and a guardian**: slag_man, rung_man, eleventh_harper, hung_clapper, lost_wax, tongue_cutter, wire_hound, cope_bearer; toll_keeper. Deeds, voices, falls and motion of their own.
- **Only here**: a bell strikes every so often; whoever stands near a hanging one is shaken, foes too, and the hero may strike it himself (`only.js`).
- **Song**: struck bronze tubes (`tubes`, new in `score.js`), a beat that counts to eleven. **Sky**: copper sparks and green soot, rising.
- The Keeper has 7000 life, above the 6200 of the brief: with less he fell in under a minute to a wizard.

| File | Holds |
|---|---|
| `src/lands/bellfounders_yard/` | kit, people, deeds, motion, voices, the toll |
| `tools/blend/bellfounders_yard.py`, `bellgrounds.py` | walls, props, floors |
| `tools/blend/bellfounders_yard_folk.py` | the nine bodies |

Touched for it and used by others too: `tools/blend/atelier.py` (`tube` was inside out), `bake.py` (metal that flows, new cloths and crusts, `more` without a parent), `wear.py` (`shoe`: the sole reaches under the heel), `gen.js` (`beyond`), `unit.js` (`hush` in a guardian's row: his roar draws a ring on the floor, the air in front of him stays still).

## 2. What was run after the last merge

No faults: syntax, style, world, unique (`--all`: 0 alike), walls, wreck, skins (919 models), relief `--check`, area (20, all three thirds). Walks on auto-play and the cost of a picture: section 5.

## 3. What the critics have said (round 15, first showing)

They need 8 and APPROVE from all three. **One of nine bodies has it.**

| | Artist | Animator | Technical lead |
|---|---|---|---|
| wire_hound | 8 | 8 | 8.5 |
| cope_bearer | 7 | 7 | 8 |
| hung_clapper | 7 | 7 | 7.5 |
| slag_man | 7.5 | 6.5 | 7 |
| toll_keeper | 7 | 7 | 7 |
| rung_man | 6.5 | 7 | 7 |
| eleventh_harper | 6.5 | 7 | 7 |
| lost_wax | 7 | 7 | 6.5 |
| tongue_cutter | 6.5 | 6 | 7.5 |
| the rooms | 7 | not judged | 6.5 |
| the props | 6.5 | not judged | 7 |

**Since then** all eight that failed were built anew, their motion was gone over, and the rooms, the props, the poured gold and the light were changed. **No critic has seen any of that**, so these marks are of older models, and no better mark may be claimed. Whoever goes on takes the whole court again and has the critics go through their own `must` points first.

## 4. What is open, as far as its maker can see

**Bodies**
1. **The book is ahead of the models.** After the last build `bellfounders_yard_folk.py` got calmer paint for all eight (`calm`), smooth pale wax for lost_wax, and for cope_bearer a clay shell (`copeclay`), faces that stand out of it, and blood that runs instead of a square. Only cope_bearer's clay was looked at. Build all eight (`tools/blend/bake.py`), then `relief.py --add`, then look.
2. **cope_bearer** as it stands in the game: the three faces are sunk so deep that one sees round dark dots; a square blood stain on the rim; feet and calves black.
3. **lost_wax**: from afar still a small dead tree; the pool at her feet is lumpy and too dark.
4. **The Keeper**: 32,638 triangles near, where 26,000 are allowed. `toll` still aims at where the bells of his wheel used to be; since they hang on hooks nobody has measured whether he hits one. That he strikes the floor eleven times in `eleven` has not been checked again.
5. **Getting up** (`rise`): in the first two frames the feet of slag_man, tongue_cutter and toll_keeper are under the floor. The shared falls jump by more than 60 degrees between two pictures (tongue_cutter 105, lost_wax up to 178). Not every fall has been looked at.
6. hung_clapper: 21,206 triangles near, where 21,000 are allowed. Wrists: rung_man (`knell`) and wire_hound (`atk`) bend too far for a few frames.
7. Foes and floor are close in colour on a phone. From above the harper's dark gown and the clapper's bell are hard to tell from the hanging bells.

**Rooms**
8. The blood that is painted on the floor is too bright a red, though the mood asks for less (`bloodK: .72`). The floor of black sand is as green as the verdigris.
9. Some far sides are black where a neighbouring room lies (scales, ropes, graves). In 37 of 841 rooms two or three walls with a gutter stand side by side.
10. Over their weight in triangles: bench 3844, vat 3782, kneel_b 3604, split 3560, wall_kiln 6356, wall_moulds 6340, ropes 6992, frame 10784; the twelfth bell 15972 is meant to be. The bellows are plain boards.
11. Not tried: torn flames for the kilns (`wicks`), plants where there is no path (`kit.after`).

## 5. Walks and cost

| Whole walk, upright phone, from level 8 | Seconds | Killed | Guardian | Deaths | Faults |
|---|---|---|---|---|---|
| Paladin, seed 3 | 421 | 247 | 91 s | 0 | 0 |
| Wizard, seed 5 | 431 | 242 | 54 s | 0 | 0 |

Both came to the end by themselves; nobody ever stood still. The other classes walked it before the bodies were built anew, not since.
A picture at middling quality (Paladin, 19 foes about, four of them awake): 106 draws, 174 thousand triangles; aim 140 and 320, limit 330 and 700. A crowd in the guardian's room has not been measured since. Fetched before the first step: 48 MB.
Looked at in the game after the last build: all twelve rooms, all nine bodies side by side, eight fights upright on a phone, the guardian's deeds and his death. Not looked at again: a phone lying on its side, a desktop.
