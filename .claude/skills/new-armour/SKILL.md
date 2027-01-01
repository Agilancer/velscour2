---
name: new-armour
description: Make new armour sets, weapons, shields, off-hands or items for Velscour 2, or repair ones that clip, float or look alike. Use for requests about gear, suits, sets, loot looks or weapon variety.
---
# Gear

Read `docs/style/gear.md` (sizes, tiers, colours of rarity) and the class's card in `docs/style/characters.md`: a suit changes what the hero wears, never who they are.

1. **Name and object**: a suit is one thing one can touch (Coffin Lid, Pipe Organ). Look through `src/data/suits.js` first.
2. **Suits**: a recipe in `tools/forge/suitbook.py`, built with `tools/forge/armourer.py`; bolted-on shapes in `tools/forge/bolts.py`. Six pieces, each of which can be worn alone beside pieces of other suits.
3. **Weapons**: `tools/forge/graft.py`; paint with `tools/forge/touchthing.py`; the back of a shield with `tools/forge/backs.py`.
4. After every new suit, in this order: `tools/forge/hale.py <name>`, `python tools/forge/zones.py <name>`, then give the suit its line in `CAST` of `tools/forge/recast.py` (whose boots, gloves or skirt it takes if its own cannot be cut clean, whether it needs sleeves) and build the class: `bash tools/forge/recast_all.sh <scratch folder> "<class>"` (it starts from suits that have not been through it: put the new one into `<scratch>/zoned` after `zones.py`). Look: `node tools/review/mixes.js <out> <class> mix=0,1,2,3,4,5,6,7`, then `judge.js <out> <class> suit=mix2`. Test: `python tools/tests/afloat.py <class>`, `python tools/tests/pieces.py <name>`. What a mixture must be like: `docs/style/gear.md`, Worn.
4a. After every GLB: `relief.py --add <name>`, `skins.py`, `paint.py <name>`, `node tools/tests/webs.mjs` (skin that tears).
5. In the hand: `node tools/tests/grips.js`. On other bodies: `bash tools/review/wear.sh`.
6. The picture for the button: `node tools/review/icons.js`.
7. Three critics (skill `critics-round`) with the thing standing between two that have been approved.
