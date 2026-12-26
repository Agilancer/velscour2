# The Iron Express: where it stands, and how to go on

The brief is [`train.md`](train.md). This page is what is true on 26 December 2026. Everything here was run; what was not is under "Not done".
See it: `?go&class=paladin&lvl=20&seed=3&q=high&area=iron_express`. Seed 3 is the train that most pictures were taken of.

## What is there

- **A train of 15 cars**: caboose, eleven rolled from twelve kinds round a prison halfway, then tender and engine. Kinds: coach, flat, gondola, boxcar, mail, sleeper, dining, armoury, menagerie, hearse, saints, vault. No kind comes twice, two open decks never follow each other.
- **The world goes by** at 24 m/s: ground, sleepers, poles, trees, rock, one matrix or one uniform each. The train stands still in world coordinates; the land runs towards +x.
- **Beats**, by car number (`plot` in `live/train.js`): 1 rock cutting, 2 burning farms, three before the prison tunnel, two and one before it roof runners or the halt, prison: the Turnkey and the lake with the moon, then a bend, the coupling that is blown (15 s; the cars behind are lost), storm, Hangman's Gorge on its trestle, farms, bend, the Chief.
- **Dangers only here**: signal arms over two of three rows on open cars, steam vents, red kegs, bends that throw everybody at the rail, the coupling.
- **Foes**: rail_raider, roof_runner, coal_wraith, ember_stoker, dead_letter, ticket_conductor; lieutenant turnkey; guardian express_chief, three phases (below 66 % the tunnel, below 33 % the trestle).
- **Edges**: every edge has a wall, a sill, a chain or a railing. On purpose open: flat and saints (low curb, posts), and the end of the train after the coupling is blown. The walking grid keeps everybody on the floor there too.

## Which file holds what

| File | Holds |
|---|---|
| `src/world/carriage.js` | The joiner: `Shop` with box, rod, turn, slab, drape, heap, arch, fence; `MAT` surfaces; `shade`. No graphics |
| `src/world/cars.js` | `CARS`: each kind and what stands in it; `POOL` |
| `src/world/train.js` | `layTrain(seed, plan)`: order, grid, packs (`PARTY`), lights. The same shape as `generate` in `gen.js` |
| `src/world/rails.js` | All that is seen of it: cars, wheels, land, halt, tunnel mouths, signal arms, farms, furnace, boiler, lost cars |
| `src/live/train.js` | All that happens: `plot`, beats, speed, lamps, smoke, station, coupling, bends, signals, what auto-play is told (`errand`), how far back the camera stands (`eye`) |
| `src/game/express.js` | The deeds of these eight foes |
| `src/data/brood.js`, `src/anim/brood.js` | Their numbers; how they move ("the Iron Express") |
| `src/data/places.js`, `src/world/moods.js`, `src/audio/score.js`, `src/audio/audio.js` | Place, mood `express`, song with wheels as the drum, voices raider, clinker, conductor, chief |

Small hooks elsewhere: `game.js` (search for `train`), `strikes.js`, `stage.js` (`rock`), `fx.js` (`wind`), `weather.js` (cinders, gale).
It stands between the Fungal Grotto and the Infernal Forge, because the other places of the Barony of Rust are not built yet.

## Tools

- `node tools/tests/area.mjs` lays 30 trains too: order, room to fight, packs on the floor, same seed same train, no car over 8,000 triangles.
- `timeout 60 node tools/tests/ride.js class=paladin seed=3 lvl=12 wall=50` rides it to the end alone: banners, deaths, what hurt.
- `node tools/tests/look.js cars=0,1,2 pre="G.train.plot={}" size=390x844 dpr=2` takes stills. Scripts for `each=`:
  tunnel `GO(9); G.train.tunnel(); G.train.rails.run+=150` · gorge `GO(10); G.train.gorge(); G.train.rails.run+=130` · halt `GO(5); G.train.station(G.train.T.cars[5],5)`, 560 steps · Turnkey `GO(6,3); G.train.jailer(G.train.T.cars[6])` · coupling `GO(8,-4); G.train.coupling(G.train.T.cars[8],8)` · signal arms `GO(2); G.train.sigT=0` · Chief `GO(14); G.A.boss={cx:h.x,cz:18}`, 130 steps, then `G.boss.hp=G.boss.hpMax*.6`, `*.3`.

## Measured

- Full rides alone, level 12, all with 0 errors and all ending with the Chief dead and the way out open. With the foes' numbers as they are now: paladin seeds 1 and 5, sorceress 2, ranger 4, monk 6, necromancer 9, barbarian 42, wizard 5: 311 to 613 s, **1 to 12 deaths, but the wizard 19**. Thin classes still die too often; the raiders' blows cost the wizard most.
- Its neighbours at the same level: Fungal Grotto 0 to 11 deaths; Infernal Forge 12 (paladin) and 29 (rogue), and **ranger seed 11 died 69 times in 903 s and never finished the Forge**. That is the Forge's fault, not the train's, and is open.
- `play.js` 120 s, paladin, sorceress and ranger, seeds 3, 7, 11: 0 errors. Fungal Grotto and Ruined Temple still play: 0 errors.
- About 196 to 390 thousand triangles and 66 to 125 draws, low and high quality, in test stills. Not measured on a phone.
- syntax, area, world, walls, unique (0 alike), skins (719 models, 0 failed): pass. `walls.mjs` does not know the train; its edges were checked by a script and by eye.

## Not done

1. **No critic has judged any of the ten new models.** They were looked at by their maker only (`judge.js`). Rule 1 is open for all of them.
2. The Chief's `atk` and `volley` have a jump cut (an arm turns up to 98 degrees in one frame, `motion.mjs only=express_chief tell=1`); coal_wraith's side step has one of 67. Other cuts in `anim/brood.js` will cure it.
3. Coach and dining car are about 7,500 triangles; the brief asked for under 6,000. All others are under it.
4. Roof runner: loose scraps of cloth hang free behind the legs, seen from the back.
5. The sound was never listened to. Never tried on a real phone.
6. In 390 wide portrait the longer banners run behind the buttons on the right.
7. The three sister trains (`gallowmarsh`, Coldharbour Goods, Saint Vey's Crossing) are not begun. `layTrain(seed, plan)` takes `{ cars, first, mid, pool, kit }` for them.

Next, in this order: the critics for the ten models, 2 and 4 above, the ears, then a sister train with its own kinds of car.

## Traps

- Track place is `P = run - x` and **negative** at the start: "never" is `-1e9`, not 0. Far away is `FAR = 1e6`; 1e8 is too coarse for the graphics card and the land flickers.
- The layer of the picture book must be `floor(vM.x + .01)`, or surfaces are speckled.
- In tests take the story out (`G.train.plot = {}`) before you jump to a car, or every beat fires at once.
- After the coupling the route still points at lost cars; `errand` skips them. Take that out and the hero stands still for ever in car 9.
- `Shop` leaves out every face the camera cannot see. If the camera ever turns, the cars have holes.
- `station` and `coupling` want the car and its number; without them they throw.
- Whatever is new and heavy near the near side must stay under about 1 m, or it hides the fight.

## Money

325 of 330 credits, 10 models, every task in `tools/meshy/ledger.json` (concept, model, rig). **Buy nothing of these again.** Tasks of the models:

| Model | Credits | Model task |
|---|---|---|
| express_chief | 44 | 01a2aed3-948f-7345-9237-4a41e02a7c0a |
| dead_letter | 44 | 01a2aed3-93bf-773d-bac1-d3e23663016d |
| ticket_conductor | 44 | 01a2aed3-93c0-700d-9ead-a55f71824ec5 |
| ember_stoker | 29 | 01a2aed3-9446-765f-a2f4-ab4151e879ab |
| rail_raider | 29 | 01a2aed3-9460-70ca-9cf3-3876e6a19f42 |
| roof_runner | 29 | 01a2aed3-9415-7571-8c9e-085b15e7a64b |
| coal_wraith | 29 | 01a2af69-db98-72f3-b228-6bbd4637a404 |
| turnkey | 29 | 01a2af69-dbd4-729c-ac0a-01b7ed6b8a0d |
| x_boiler | 24 | 01a2aed3-943a-7519-a2b4-ed2eaf037aa0 |
| x_furnace_face | 24 | 01a2aed3-9465-707c-b0e7-2945991cf697 |
