# Things that break: where it stands

27 December 2026. The brief, with the owner's words: [`smash.md`](smash.md). Written by whoever merged it, from the code, its tests and the pictures; the builder's session ended before a paper of its own.

## What there is
- **98 models break into pieces of themselves**: crates, barrels, jars, urns, book heaps, bones, candles, furniture, carts, stalls, racks, statues, gravestones, ice, mushrooms. Twelve matters (wood, clay, glass, stone, bone, iron, wax, straw, paper, flesh, ice, fungus), each with its own grain, weight, bounce, colour inside, dust, chips and sound.
- **15 to 26 of them in an ordinary room**, 360 to 450 in an area, at least fourteen kinds in each land, some stacked: break the lower one and the upper one comes down.
- **A finger always breaks what it touches, at once, on auto-play too**; a finger drawn over a row breaks the row. **The hero alone breaks little**: what a blow happens to hit breaks one time in four, and now and then the hero turns aside for one thing. That is the owner's order, word for word ("AI doesn't break them very often, and the player can break them by tapping them when the game is in auto").
- **What falls out flies into the bag by itself**: gold, shards, now and then gear, flasks, and **six goods for the crafts** (coffin nails, hangman's resin, saint's hair, grave wax, bone dust, black glass). They pay Homunculus, Lily Belle, Zafir and Jamie in place of gold. The bag shows them under Gems.
- Some things hold small life (rats, flies, bees, spiders), some spill (wine, oil, blood, ink, water, slime), some burn or burst.

## Where it is
| File | What |
|---|---|
| `src/data/brittle.js` | the matters, the table of what breaks (`BRITTLE`), what lies about in each land (`LITTER`). **A new land needs a line in `LITTER`**, a new thing a line in `BRITTLE` |
| `src/data/goods.js` | the six goods, what each craft takes (`RECIPE`), what a thing holds (`spoils`), what the bag shows (`pouch`) |
| `src/live/cut.js`, `cutter.js` | the saw: cuts a model once into pieces, on another core |
| `src/live/wreck.js` | the breaking: `go`, `struck`, `tap`, `drag`, `urge`, `step`. All pieces of one model are one draw. `ROOM` says how many pieces and triangles a device may have lying about |
| `src/live/purse.js` | what flies into the bag |
| `src/world/gen.js` | where things stand |

## Tools
`tools/tests/wreck.mjs` (cuts everything, counts every land, seconds) · `smash.js` (finger, stroke, ten at once, bag; `auto=90` how much breaks by itself; `look=` pictures) · `strewn.mjs` (train, ship, siege, town) · `cutcost.mjs`, `wreckcost.js` (time) · `shape.mjs` (reads a mesh) · `tools/review/breaks.sh` (picture rows: before, .1, .3, .8, 3 s) · `contact.js` (many models on one sheet) · `sizes.mjs` (every piece of furniture in numbers).

## Measured
- Ten things broken in one step: 11 ms the first time, then 22, 17 and 11 ms in three rounds; a step after it .9 ms, the worst 5.9 (`smash.js`, no graphics card).
- Over 144 areas: whoever taps two thirds of the things gets about 6 pieces of gear an area (one of them good), 5 shards, 66 goods. The hero alone: 1 piece, less than one shard, 10 goods.

## Open
1. **No critic has seen it**, nobody has heard the twelve sounds, nobody has tapped on a real phone.
2. Of five things tapped in the test's picture four broke at once. The fifth was not looked into: most likely something stood in front of it.
3. A piece can rock for up to nine seconds before it is laid to rest by force.
4. In the town, train, siege and ship some things stand on others that were not meant as a stack, and behind a few no way opens when they go (`strewn.mjs` counts them: 5 to 9 and 2 in the town).
5. The hero spares the town and the siege (`urge`): by intent.
6. **"Gems for socketed gear"**: shards fall and are set at Jamie's; the pieces of gear themselves show no sockets yet. See [`HANDOFF.md`](../HANDOFF.md), 10.1.
