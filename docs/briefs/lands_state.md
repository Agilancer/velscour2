# Thornwood Barrow, the Forsaken Wilds, Crowfield: where they stand

The brief is [`lands.md`](lands.md). This page is what is true on 26 December 2026. What was not run or not looked at is under "Not done".

**The Barrow and the Forsaken Wilds are registered in `places.js`, after the Weeping Orchard, and auto-play walks both to the end. Crowfield is not begun.**
See them: `?go&class=paladin&lvl=6&seed=3&q=high&area=thornwood_barrow`, or `area=forsaken_wilds`.
Meshy credits spent on all three: **0**. Everything is built from our own shapes, the sister games' bark, stone and cloth, and grafts.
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

1. **The three critics**, for all seven bodies and the `v_*` things. Run `judge.js` for the other six bodies first: their walks, blows and deaths were only seen in the fights, not one by one.
2. Look at every deed and at each of the guardian's three phases in a picture; they were played with 0 errors, but not photographed one by one. Listen to the three voices and the lyre: nobody has.
3. Triangles: 472 thousand in a usual fight, the style guide wants 320. Seventeen wights at 18.9 thousand each are most of it (the crowds of the other lands are as heavy).
4. The guardian is too quick for a hero who has walked the whole place (40 s; the brief wants 60 to 110).
5. The Bridegroom's coat is more colourful than the other guardians (.48, they reach .42).
6. (Mended: the silvery patches were the `mud` floor, whose roughness is .40, under this land's strong moon. The Barrow uses `dirt` now.)
7. Borrowed bodies to be told apart: the cup-bearer has the body of two of the guests (on purpose: some guests get up), the maid that of a third.
8. A hero who had cleared the Orchard but not yet the Charnel Vaults must now clear the Barrow first (`open` in `places.js` asks for the place before).

## 2. The Forsaken Wilds

`forsaken_wilds`, level 5, XL, on the road after the Barrow. Open moor under the last low moon: straw-coloured heath with heather and black turf, bog water, a gravel road the heath is taking back.
See it: `?go&class=paladin&lvl=6&seed=3&q=high&area=forsaken_wilds`. **No critic has seen the new models yet**; their court sheets are made with `judge.js` and `court.py`.

- **Rooms**: waymark (a guide stone whose hand points out onto the moor), inn (the great thing: the Last Lamp, burnt, barred from outside), wheel (thieves on cartwheels, 5.8 m up), warcamp (palisade, war drum, a cage on wheels), dig (a shaft that is still being dug), den, pilgrims (seven staves, seven pairs of shoes, and the fire still burning), bog (somebody tied to the bog oak), tors, farm, birches, wallow (the guardian: his oak, without bark up to twice a man's height). Every edge has a dry wall, a hurdle or a reed bank.
- **Only here, the howl** (`src/live/wilds.js`): a wolf left alive for 3 to 5 seconds (sooner when it smells its own kind's blood) sits back and calls. Kill or stun it within a second and it is "cut short"; otherwise three more come out of a named place ("Something answers, from the burnt inn"), five times in one walk at most.
- **Foes**: moor_wolf (four legs: the crowd, and the howl), goblin_drummer (hurries the others, runs away), goblin_sapper (satchel on a burning string; the string on his back goes on burning when he is dead, against both sides), kobold_digger (into the ground, up behind you), lost_pilgrim (two lights that look for you), den_mother (sends every wolf that hears her; pounces).
- **Guardian old_tuskfather**, a boar of 3.3 m with three hunters and eight spears in his back: one, a charge that goes on until it meets something and leaves him stunned; below 66 % he ploughs the ground and five spears fall out: stand by one and it is thrown back (auto-play fetches them, `Wilds.fetch`, one line in `hero.js`); below 33 % the hunters wake and throw as well. He has more life the more levels the hero has over the place (16 % for each), so that he does not fall in half a minute.
- **Song**: root 92.5, a flute (new lead), wind. **Sky**: chaff (new in `weather.js`). **Voices**: wolf, goblin, kobold, pilgrim, mother, tusk; **sounds** drum, fuse, snort, howl (`audio.js`).

| File | Holds |
|---|---|
| `src/world/wilds.js` | the kit: rooms, rails, lamps, packs |
| `src/data/vale.js`, `src/anim/vale.js` (last block each), `src/game/wilds.js` | the people: numbers, motion of the two-legged, deeds |
| `src/anim/wilds.js` | the motion of the wolf and the boar (`Quad`) |
| `src/live/wilds.js` | the howl, the spears, the strings |
| `tools/borrow/wildbook.py`, `wildfoes.py`, `heath.py` | the recipes of the `v_*` things, of the seven bodies, of the three floors (`heath`, `fen`, `track`) |

Few-line hooks in shared files: `gen.js` (rails with three kinds and more; `kit.water` is told the room), `kits.js`, `moods.js`, `places.js`, `wicks.js`, `strikes.js`, `creatures.js`, `beasts.js` (exports its pieces), `audio.js`, `score.js`, `weather.js`, `game.js`, `hero.js`.

### Tests and pictures

All on 26 December 2026, after merging main (pull requests 13 to 20):

- `syntax`, `style`, `unique --all` (0 alike among 770 gestures), `world`, `area`, `walls` (4048 sides of the moor walked, no hole), `three`, `pets`, `skins.py` (804 models), `relief.py --check`: pass.
- `paint.py`: the seven bodies are like their kind. It has something to say about 14 of the `v_*` things (it measures them against foes): birches and cage cart light, `v_kill` loud, `v_inn` without a strong colour, peat and heather chalky. Left as they are.
- **Whole walks by auto-play, level 6, guardian included.** Before the last merge Paladin, Wizard and Barbarian with seeds 3, 7 and 11: eight of nine to the end; Wizard 7 was cut off by the clock of the test. On the merged state three walks, one of each class (Barbarian 3, Wizard 7, Paladin 11), all to the end without an error, 443 to 644 s, guardian 47 to 117 s, two deaths of the Wizard.
- **A freeze, found and cured**: once in some fifteen fights a charge carried Old Tuskfather out of the ring and further than the guardians' map of the way reaches (26 m), and he and the hero waited for each other for ever; or a blow threw the hero into a corner without a way out while auto-play kept sending him to a spear. Now he has a map of his own and comes back running (`Wilds.seek`), and a spear nobody gets nearer to is forgotten for five seconds (`Wilds.fetch`). About 390 full fights in a row since, three classes, none frozen; he is away for up to 20 s in roughly one of a hundred.
- `motion.mjs` in the new builder, slide walk/run and worst turn a frame: goblin_drummer .02/.03, 53; goblin_sapper .00/.04, 49; kobold_digger .00/.06, 57; lost_pilgrim .15/.35, 57; den_mother .16/.32, 39; none over 60. The wolf and the boar are not measured by it.
- `perf.js` at `mid`, a quiet moment with 20 foes asleep: 84 draws, 149k triangles, 34 MB before the first step. **A full fight was not measured after the last changes**; an early one had 192 draws, over the 140 allowed.
- Far levels: `tools/forge/resheet.py` over the seven bodies and the solid `v_*` things. Reeds, hurdle, heather and bracken still thin out at the third level.
- `stuck.js` was not run.

### Not done, in this order

1. **The three critics** for the seven bodies and the `v_*` things.
2. Nobody has listened to the voices, the howl or the flute.
3. The motion critic has not seen the five two-legged ones in the new builder (`foes_rig.js`); only the pilgrim has a way of his own to hold what he carries (`brood.js`, below `VALE_IS`).
4. `judge.js` cuts long beasts off at the side; the sheets of the wolf and the boar were made with a copy that stands further back and has stronger lamps.
5. The goblins, the kobold and the pilgrim are the only two-legged ones whose legs were lifted out of black (`lifted` in `wildfoes.py`); the Barrow's people have not had that.
6. Wolves standing round a hero who does not move bite in one heap: four bodies on one spot.
7. The inn stands at the top of the picture in landscape: from the middle of its room one sees the hall and the hearth, not the roof beams.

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
