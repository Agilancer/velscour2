---
name: new-land
description: Build a new playable area of the Velscour 2 map (kit, ground, walls, props, light, foes, guardian, song) or repair an existing one. Use for "new area", "new level", "more content", holes in walls, floors that look wrong, places that look alike.
---
# A new land

Read `docs/style/level_layout.md`, `docs/style/level_assets.md`, `docs/style/level_textures.md`, `docs/style/light_and_colour.md`, **`docs/briefs/blender_land.md` (the order for builders since Crowfield: folder, bench, what critics always find, when it is done)**, `docs/briefs/lands.md` (the older order) and `docs/briefs/lands_state.md` (what has been begun). Which one is next: `src/data/world.js`, areas marked `*` first.

1. **Card**: name, level, one sentence, five colours, where the light comes from, three set pieces, the one thing that happens only here, six foes, the guardian, the song. Compare the card with the tables in the guides: at a glance on a phone no two places may be taken for each other.
2. **A folder** `src/lands/<land>/` like Crowfield's, fetched by one line in `src/lands/bring.js`; in it kit, mood, people, motion, deeds, voices. Edges in `src/world/edges.js`, floors with `tools/meshy/grounds.py` or painted from what is here.
3. **Walls on every edge**: `node tools/tests/walls.mjs 4`, then with your eyes: `node tools/review/arch.js <out> places=<place> dark=1`.
4. **Models**: sculpted by script in Blender without a window (`tools/blend`, `bash tools/blend/make.sh`), or kitbashed. `relief.py --add`, `paint.py`, a look from the game's camera, the neighbour test.
5. **Foes and guardian**: skill `new-foe`, one after the other.
6. **Song and voices**: `docs/style/sound.md`. **Words**: `docs/style/words.md`.
7. Only now a line in `src/data/places.js`; `WAY` puts it in its place by land and level (`node tools/tests/road.mjs`). Half a land is never registered.
8. `area.mjs 20`, `world.mjs`, `unique.mjs --all`, `perf.js` (aim: 320 thousand triangles, 140 draws at `mid`; limit: 700 thousand, 330), then `play.js` on five seeds with five classes: 0 errors, 0 to 3 deaths, no standing still (`stuck.js`, `walk.js area= class= seed=` for one whole walk in numbers).
   What breaks there: `brittle` and `litter` in the land's `index.js`, at least eight kinds, then `wreck.mjs`.
9. `node tools/review/survey.js` at 390x844, 844x390 and 1280x720. The neighbour test: `node tools/review/neighbours.js docs/look/lands_portrait.jpg` puts every open land side by side; the new one must be told from all others at a glance.
