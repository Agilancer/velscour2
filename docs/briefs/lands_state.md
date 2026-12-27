# Thornwood Barrow, the Forsaken Wilds, Crowfield, the Hanging Ossuary: where they stand

The brief is [`lands.md`](lands.md). This page is what is true on 27 December 2026. What was not run or not looked at is under "Not done".

**The Barrow and the Forsaken Wilds are registered in `places.js`, after the Weeping Orchard, and auto-play walks both to the end. Crowfield (section 3) is a side way off the Gallows Road.**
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

## 3. Crowfield

`?go&class=paladin&lvl=8&seed=3&q=high&area=crowfield`. Level 4, a side way off the Gallows Road. The harvest came in screaming. The scarecrows have been arranged in pairs, facing an altar of straw.

- **The first land that is a folder**: `src/lands/crowfield/` holds all of it (kit, foes, motion, deeds, what happens only there, voices), and a phone fetches it only when somebody goes there. Every later land is made the same way: [`blender_land.md`](blender_land.md).
- **Nothing bought**: everything is made by script in Blender without a window (`tools/blend`): `crowfield.py` and the grounds for the land, `crow_hands.py`, `crow_flock.py`, `crow_heaps.py`, `crow_wedding.py` for its people.
- **Look**: a low harvest moon and light the colour of straw. A blue sky over yellow stubble made a lawn of it, so the sky is grey here. Blood is as dark as it is on straw (`blood`, `bloodK` in the mood).
- **Rooms**, each with one great thing: headland (the harvest gate), couples (scarecrows hand in hand), maypole (seven of them dance), threshing, traces (the grey horse of cloth), hooks (the scythe gallows), rooks, lastload, barn, rickyard, burning (a king of straw on fire), wedding (altar, guests, the Eye in the stubble).
- **Only here**: what falls into the stubble alight sets it on fire, and the fire walks with the wind, against both sides.
- **Foes, ten, in no other land**: Hired Man (hangs on his pole among the others until you have gone past), Sheaf Binder, Crow Coat, Rook Nurse, Plough Ghoul, Gleaner, Reaping Wheel, Straw Hound, Walking Rick, Turnip Jack.
- **Guardian, the Scarecrow Wedding**: groom, bride and parson, three bodies with one life. They come one after the other, then all three, and at the end one is left with the straw of the others in him.
- **Critics**: round 13 ([`crowfield_artist.md`](../critics/round13/crowfield_artist.md), [`crowfield_animator.md`](../critics/round13/crowfield_animator.md), [`crowfield_techart.md`](../critics/round13/crowfield_techart.md)). First look: many musts (belts and skirts pushed in, fire like candle flames, the dead who got up again). All are cured; the end of it is 8 or more and APPROVE from all three for all thirteen bodies and for the land.
- **In numbers**: walked whole on auto-play by six heroes, no error, no death, never stuck, five and a half to eight and a half minutes. A picture at `mid`: 235 to 600 thousand triangles, 93 to 218 draws. The lands from before look to the pixel as they did.
- **What they would still like** (no must): the Rick's feet come off the soil a moment too early in `dieF` and `dieB`, and his barrel stands up steeply when he is dead; a pale arm wanders through his straw in walk and run; the bride, already on her back, still sweeps her legs round in `dieF`; her bunch of sickles stands up when she is dead, and the end of her train flutters in the walk; in two falls a cut-off knee of the nurse shows through her skirt for a moment; the groom's scythe passes his shin; the maypole's edges glitter in white dashes; lamps wash out the heroes (all lands).

## 4. The Hanging Ossuary

`?go&class=paladin&lvl=14&seed=3&q=high&area=hanging_ossuary`. A climb, a side way after the Charnel Vaults. Coffins on chains over a drop with no bottom. **It can be played to the end. The critics have seen it once and have not let it through: what is open stands below, and that list is where their pass begins.**

- **A folder like Crowfield**, `src/lands/hanging_ossuary/`, short name `oss`. Its people stand in three files (`climbers.js`, `swinging.js`, `sexton.js`), each with who they are, how they move, what their deeds do and how they sound. In Blender: `hanging.py`, `hanging_great.py` (things), `hanging_folk.py`, `hanging_beasts.py`, `hanging_sexton.py` (bodies), `ossuary_ground.py` (floors), `stuffs_ossuary.py` (paint). Not a credit spent.
- **There is nothing underneath**: `src/world/drop.js` (the shaft, rows of small lights that get smaller, mist) and `src/world/slung.js` (what hangs under and beside a floor). Other lands do not ask for them and look as they did.
- **Rooms**, each with one great thing: landing (the tally), hoist (the wheel of eight metres with a hundred tied dead), raft of coffins, shrouds, ropestore, bellpull, skins, swing, chandelier, cradle, lastcoffin.
- **Only here**: the floor hangs, and now and then all of it goes; the wheel turns, stops, thinks and turns back; one in three of the coffins in the floor has somebody in it.
- **Foes, eight, in no other land**: Rope Climber, Knot Woman, Bone Lamplighter, Hanged One, Coffin Crab, Shroud Ray, Counterweight, the Ripened. **Guardian**: the Coffin-Rope Sexton.
- **In numbers**: five heroes at level 14 walked it whole on auto-play (paladin 3, wizard 5, necromancer 8, barbarian 2, ranger 4): no error, one death (the wizard), five to eight minutes. The Sexton fell after 41 to 114 seconds: ranger 41, paladin 44, wizard 50, barbarian 87, necromancer 114. Three of five are below the 60 that are asked for: he wants more life. A picture at `mid`: 273 thousand triangles, 127 draws, 209 MB of pictures, 50 MB before the first step. At `low`: 379 thousand triangles, 182 draws, 176 MB of pictures where 170 are allowed, 48 MB fetched where 45 are: both over the order. In a heavy fight at `low` 548 thousand triangles were counted before the last rebuilding.

**What the critics have said so far**: round 16, one showing ([`artist`](../critics/round16/hanging_ossuary_artist.md), [`animator`](../critics/round16/hanging_ossuary_animator.md), [`techart`](../critics/round16/hanging_ossuary_techart.md)).

| | Artist | Animator | Tech | Since then |
|---|---|---|---|---|
| Bone Lamplighter | 8 | 8 | 8 | as they saw it |
| Coffin-Rope Sexton | 8.5 | 8 | 8.5 | as they saw him |
| Rope Climber | 8 | 8 | 8 | rebuilt with laid rope: to be shown again |
| Shroud Ray | 8 | 8 | 8 | rebuilt, falls flat: to be shown again |
| Hanged One | **7** | 8 | 8 | rebuilt: one rope for the noose, collar, shoulders that sag; not shown |
| Coffin Crab | **7.5** | **7.5** | 8 | rebuilt: grain, underside, lies on the floor when dead; not shown |
| Knot Woman | **7** | **7.5** | **7.5** | nothing done yet |
| Counterweight | **7** | **7** | 8 | nothing done yet |
| The Ripened | **6.5** | **7** | **7** | nothing done yet |
| The land | **7.5** | | **7.5** | floor darker and calmer, raft of real lids, the hole in the great shroud, darker depth; not shown |
| The things in it | **6.5** | | **7.5** | tub, coils, spool, bundles, skins, what floated is attached; not shown |

**Open, musts first:**

1. **Knot Woman**: at the elbows a thin arm comes out of an open black tube; her skirt reads as roots (it wants rope with a twist, darker than her head and hands: `tarcord` in `stuffs_ossuary.py` is ready for it); in `dieB` she stands until .9 s and is down at 1.2, goes through the floor and comes out of it lying the other way round.
2. **Counterweight**: his iron leans at knee height instead of hanging plumb. The cause is measured: chain and weight are .97 m long, the hand stands at .65 to .90 m, and `low` (`rig.js`, `dangle`) keeps the foot of the weight .17 over the floor however it hangs. A shorter chain, and a floor that asks how far the weight leans. In `atk2` the weights must lie on the boards at the blow. The hump reads as his head; the chains on his body are loose ribbons.
3. **The Ripened**: the colour of the floor, and one does not see that he is ripe: belly wider and taut, skin lighter and towards a sick yellow green; in `ossripe` the belly has to grow in three pushes with both hands on it (in the game it does grow, by a third; on the sheets it does not, because the deed does it and not the clip). The rope at his ankle stands in the air like a stick. `dieB` as with the Knot Woman; `dieB4` (`great/death`) goes down more slowly.
4. **Things that lie through the dead**: the Lamplighter's pole and the Sexton's gaff and coffin. Flames go on burning in the deaths, coat tails stand up.
5. **Levels of detail**: Counterweight and Ripened have one only, the Knot Woman's last has 13 thousand triangles. `bake.py` makes three by itself as soon as they are built again.
6. **From the last rebuilding, by its makers**: elbows and hands of the crab dip up to 13 cm into the floor while it turns over, the ray's dead tail as well; the Hanged One's eyes are lost in their sockets; crosses and plates on the raft hardly show in the game; the great shroud is still mauve there; sixteen things have become heavier (candles 3.7, winch 7.3 thousand triangles).
7. **Numbers**: the Sexton falls too fast for three of five heroes; pictures and fetching at `low` are over the order (see above).
8. **Never looked at or listened to**: nobody has heard the voices and the song; the sleepers in the floor and the swaying were seen in the game but not from near by; the Hanged One's ways of being hurt and two of his falls.
