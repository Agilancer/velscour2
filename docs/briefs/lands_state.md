# Thornwood Barrow, the Forsaken Wilds, Crowfield: where they stand

The brief is [`lands.md`](lands.md). This page is what is true on 27 December 2026. What was not run or not looked at is under "Not done".

**The Barrow and the Forsaken Wilds are registered in `places.js`, after the Weeping Orchard, and auto-play walks both to the end. Crowfield is not begun.**
See them: `?go&class=paladin&lvl=6&seed=3&q=high&area=thornwood_barrow`, or `area=forsaken_wilds`.
Meshy credits spent on all three: **0**. Everything is built from our own shapes, the sister games' bark, stone and cloth, and grafts.
**Since 27 December merged with the things that break** (15 kinds in the moor, 17 in the barrow) and with a rule that cures a standstill: whoever touches the other counts as seeing them (`unit.js`, `hero.js`). Before it, a big hero and Old Tuskfather could stand on either side of a corner for ever (`tools/tests/guardian.js`: 58 rounds since, none).
**No critic has seen any of the new models** (rule 1 is open for all of them): the seven bodies of each place and everything called `v_*`.

## 1. Thornwood Barrow

A thorn wood under a grey-green moon; half way along, a stone mouth, and from there on you are inside the hill. She took her gown off at the first thorn bush and ran. He has kept her chair for nine hundred years.

- **Two things in one kit**: `open` country and, from `within` (half) of the way on, closed rooms. `inside` says which rooms lie in the hill, `mouth` what stands where one becomes the other, `railIn` its low walls. All other kits lay out exactly as before (290 areas compared with the `gen.js` before it: 0 differ).
- **Rooms outside**: hem (the gown), kingstone (9 m, the best man hung in it: the great thing), procession (guests two by two, one has turned round), stones, grove. **Inside**: niches, fiddlers, gifts, digging (somebody was not dead, and dug), feast (the guardian: laid table, two chairs, one never used).
- **Only here**: the way in closes behind you (`src/live/vale.js`): in up to four rooms briars stand up in every passage until the pack is dead, 14 s at most; whoever is asleep in there wakes.
- **Foes**: barrow_wight (briars that close in a ring), thorn_hound (bites and drags you back to the others), briar_knight (gravestone for a shield; leaves a hedge where he rode), veil_maid (her veil comes after you by itself), cup_bearer (a toast that heals and hurries the others), thicket_man (ploughs three rows of thorns).
- **Guardian barrow_bridegroom**, 3.3 m: one, the aisle (two hedges, and he comes down between them) and the cups; below 66 % the ring (open on one side, closing) and the guests get up; below 33 % his hand (he draws you to him: walk away) and the bouquet.
- **Song**: root 65.4, a lyre (new lead in `score.js`), reed drone. **Sky**: petals (new in `weather.js`). **Voices**: barrow, guest, groom (new in `audio.js`).

| File | Holds |
|---|---|
| `src/world/vale.js` | the kit: walls, posts, lamps, rooms, packs |
| `src/data/vale.js`, `src/anim/vale.js`, `src/game/vale.js` | the people: numbers, motion, deeds |
| `src/live/vale.js` | the briars that close |
| `tools/borrow/vale.py` | builds things from stones, canes, sheets of cloth and pieces of models (`Heap`); `soiled` paints old cloth |
| `tools/borrow/valebook.py` | the recipe of every `v_*` thing |
| `tools/borrow/valefoes.py` | the recipe of the seven bodies; the veil is cut on the head that wears it |

Few-line hooks in shared files: `gen.js`, `edges.js` (new low wall `turf`), `build.js` (`snow` may be a colour), `kits.js`, `moods.js`, `places.js`, `foes.js`, `anim/brood.js`, `strikes.js`, `audio.js`, `score.js`, `weather.js`, `game.js` (`this.briars`), `tools/tests/paint.py` (the guardian's name in `BOSS`).

### Tests and pictures

Passed: `syntax`, `area`, `walls`, `world`, `unique --all` (0 alike), `skins`, `relief.py --check`, `paint.py` (0 faults), `perf.js` at `mid` (113 draws, 472 thousand triangles, inside its budget).
`play.js` to the end: paladin (390x844, seed 3) and wizard (844x390, seed 7), 0 errors each, guardian down after 375 and 485 s. Forty seconds of the Weeping Orchard afterwards: 0 errors.
`fight.js boss=1 lvls=6`: paladin 68 s; wizard 116 s and one death. In a whole walk the hero arrives six levels higher and the guardian lasts only about 40 s.

Looked at in pictures from the game: the gown, kingstone, procession, stones, mouth, fiddlers, niches, the feast with the guardian, the briars across the passages (844x390 and 390x844); feast and stones also at 1280x720, there only at quality `low`. Of the bodies in motion only `veil_maid` went through `judge.js`.

### Not done, in this order

1. Ten Barbarian walks and one of every other class, guardian included (see above); `stuck.js`.
2. **The three critics** for the seven bodies, their motion and the `v_*` things. The court sheets lay in a scratch folder and are gone with the machine: make them again with `judge.js` and `court.py`. `judge.js` cuts long beasts off at the side: for the wolf and the boar its camera has to stand further back.
3. Nobody has listened to the voices, the howl or the flute.
4. `perf.js` in a full fight (an early one had 192 draws, over the 140 allowed; a walk at 390x844 shows 99).
5. `tools/forge/hold.py` for what is stiff on the new bodies: the drum, the sapper's pack, the spears in the mother.
6. In the builder of `foes_rig.js` only the pilgrim has a way of his own to hold what he carries (`brood.js`, below `VALE_IS`).
7. Wolves standing round a hero who does not move bite in one heap. The inn stands at the top of the picture in landscape.
8. Then **Crowfield**, section 3: designed, not begun.

## 3. Crowfield: not begun, only designed

`crowfield`, level 4, a side way off the Gallows Road (in `WAY` after `gallows_road`). "The harvest came in screaming. The scarecrows have been arranged in pairs, facing an altar of straw."

- **Ground**: wheat to the hip that hides what walks in it (`p_wheat`), furrows, a leaning barn, scarecrows in pairs, crows (`beast_raven`, `p_raventree`).
- **Foes**: a scarecrow that stands among real ones until you have passed (sleepers wake within 9.5 m today: it needs a rule of its own), crow swarm, plough ghoul, plough wheel (`barrow_wheel`: a skull on a spoked wheel), crow mother (`legend_mother_pox`), straw wolf (`dawn_meat`).
- **Only here**: the wheat burns, and the fire walks with the wind, against both sides.
- **Guardian, the Scarecrow Wedding**: bride, groom and priest at once with one shared life (needs a life that three bodies share; nothing does that yet). One: they fight in turn. Two: all together. Three: whoever is left wears the others. A scarecrow's body may need one purchase (30 to 47 credits); the rest by grafting.

## What was found out

- Free bodies in bm not used yet: `goblin_red_*`, `goblin_green_3`, `goblin_green_armored_1/2`, `kobold_3`, `kobold_armored_2/3`, `dawn_dune` (fox-man), `goatman_*`, `gut_cook`, `legend_grubnash`, `legend_gravewarden`, `legend_rothgar`, `dawn_roadpox`, `dawn_sinker`, `dawn_skrat`, `court_keeper` (antlers), `court_kennelmaster`, `court_jarmother`, `plague_giant`, `toll_eater`, `fen_bellmaw`, `sporeback`, `spider_black`, `werebat`, `worm_1`, `lamplighter`, `dawn_jack`. Never `zombie_boy`, `zombie_girl`.
- Their rest poses differ (arms out, arms down): pose them by direction, `('to', x, y, z)`, not by angle.
- The first game's thorn wood: `velscour/src/data/biomes.js` line 121; `biomerooms.js` lines 99 and 185 (Barrow Graves, Barrow King's Tomb, Bramble Grove, Wolf Den, Druid Circle).
- `area_shot.js` does not wait for a kit's late models: rooms look empty in its pictures. Pictures of rooms are to be taken from the game with `?whole`.
- Four-legged foes: bones by `tools/pets/bones.py`, motion as a `Quad` in `src/anim/wilds.js`, registered in `creatures.js`. Crowfield's beasts can go the same way.
- Blades of grass whose front and back share corners come out black: their normals cancel. `Heap.add` in `wildbook.py` gives each blade a back of its own.
- Run `resheet.py` on every new body before the sheets are made: a phone draws foes at the third level, and plain thinning tore ears, straps and spears off (27 % of the sapper's skin, 21 % of the wolf's). Then `relief.py --add`.
- A guardian whose life fits level 5 falls in half a minute at the end of a whole walk, because the hero has grown to 14 by then.
- `beasts.js` lends its pieces to `src/anim/wilds.js` by the list `MAKE`. When a name in it is changed, git sees no conflict and `syntax.mjs` says nothing, but the game does not start: `pets.mjs` and one walk on the moor find it.
