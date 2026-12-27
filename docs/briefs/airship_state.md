# The Sky Lanes: what is there today

The brief is [`airship.md`](airship.md). This says what is true, how to see it, and what is left. Measures: **a** runs along the ship (0 at the cathedral on her stern, 46 at her bow), **b** across her (-7 the far rail, +7 the near one).

## The flight
Nine acts, one after the other, about five minutes: **aloft** (the tower goes by, the whole ship once) · **boats** (a sloop, a cutter, gliders) · **cloud** (white all round; crows, a hauler with a bell-ringer, a sloop) · **captain** (he comes in on a rope) · **parley** (a gig, a white flag, and what comes out of the cloud behind it) · **duel** (four told broadsides, crews on ropes between them, our own guns answer) · **hooks** (she lies alongside, two waves) · **reckoner** (the guardian: he cuts a rope and the ship falls; he takes the wheel and she heels) · **mooring** (she burns and sinks, the tower comes, a chest, the way on).
The seed rolls the tale (three, whole), the weather (the tale's own, or snow in about a quarter of the flights), which boat lies where and who is in her.

## Where what is
| file | what |
|---|---|
| `src/world/skyship.js` | the deck in numbers: `layShip`, docks, boats, weathers, the walking grid |
| `src/data/skytales.js` | the three tales, every spoken line; the head says where the other thirty-five go |
| `src/world/shipyard.js` | everything that is built: our ship, four boats, her flagship, tower, gangway, envelope |
| `src/world/heavens.js` | sky, sea of cloud, towers of cloud: one number (`uRun`) moves them all |
| `src/live/skyship.js` | the clock: acts, boats, guns, weather, dive, wheel, camera, the glass |
| `src/data/skyfoes.js`, `src/live/pirates.js`, `src/game/skydeeds.js` | who they are; whose body, what they carry; what they do |
| `src/world/moods.js`, `src/render/weather.js` | `skylanes, skystorm, skysnow, skyash`; `spindrift, squall, blizzard, ashfall` |

## How to look and test
```bash
node tools/tests/ship.mjs                      # the deck in 200 seeds, without a browser
node tools/tests/flight.js class=paladin seed=3 lvl=20 size=844x390 secs=420          # a whole flight, says what happened
node tools/tests/flight.js from=duel duel=3,5 hews=3 helms=2 out=x plan='{"tale":"wager","sky":"dusk"}'   # begin with an act, pictures so many seconds into each
```
`?go&area=sky_lanes&class=paladin&lvl=20&seed=3` opens it in the browser. On the road it is the stop after the Frozen Ossuary (`src/data/places.js`), and the last one for now.
`wait=<condition>` in `flight.js` waits for bodies that are still being fetched before the clock starts.

## Traps
- A method and a field of the same name in `Flight` is a silent fault (an act is called `boats`, so the list of boats is `fleet`; `hang`, not `aloft`, is what flies do).
- `G.circle(null, …)` and `G.line(null, …)` are not the same: use `ALL` when a danger hurts everybody.
- Whoever goes over the rail has `lost` set: no loot, no keg, no body on the deck. A body that dies in the air is brought down in `tend`.
- The flagship stands in the frame of the ship (`yard.S`), so her place is in a, b and not in metres of the world.
- In a `Yard` builder `S.lit()` must come last; `S.set` turns and moves what is built inside it.
- Whoever fights here has borrowed a body: kinds `ap_*` and `uc_*` never become an old grudge (`live/fight.js`), or the next land would ask for a model that does not exist.
- `flight.js` knows classes by their id (`arcane_sorcerer`, not `sorceress`); an id that does not exist plays the Paladin and does not say so.

## Measured (26 December 2026)
- Whole flights alone, all moored, 0 errors: ranger 2, wizard 7, monk 9, arcane sorcerer 4, rogue 11, barbarian 2 and 5, necromancer 6, Paladin 1; levels 12 to 30; 248 to 315 s; the hero fell 0 to 1 times, the wizard 5 times (3 in a second run, before two bottles were added and the Boarder's leap was made weaker; he was not flown again).
- All three tales and all four weathers were flown to the end.
- `perf.js`, middle of the first fight: mid 58 draws, 143 thousand triangles, 114 MB of textures, 33 MB fetched before the first step, 0.9 ms a step; low 77 draws, 132 thousand. The most in any picture of a whole flight at mid: 170 draws, 253 thousand triangles (in the cloud).
- Going on from the Frozen Ossuary, out again, back, and home to the Hollow: nothing is left behind (camera, wind, rocking).

## Not done
1. **No critic has judged anything of it.** Ship, boats, seven crew, three captains and the Reckoner were looked at by their maker only.
2. All crew and the Reckoner wear bodies of other foes and heroes in another coat. The wish list below would give them their own.
3. The sound was never listened to. Never tried on a real phone. Never played by hand from start to end: only the auto-play was tested.
4. The choice "Something wants to come in" can open during the white flag and hides half of the gig, on 844x390 most of all.
5. A strong hero can bring the Reckoner under a third before he has cut a rope; then the wheel comes first and the rope after it.
6. Far off in the blizzard and the dusk some towers of cloud still show flat facets.
7. In portrait the boats lie at the right edge of the picture, partly behind the buttons.
8. In 1280x720 the guardian's bar runs under the first buttons at the top right. That is the interface's, in every land.
9. A captain's threat can still stand on the glass when the white flag comes. `motion.mjs` was not run on the deeds of these foes.
10. The first game has thirty tales (`src/data/skystories/s0.js` to `s4.js`) and eight weathers with a story (`src/data/skybattle.js`). Told here: Red Sky Reckoning, the Mutineer Queen, the Brimstone Wager. The other thirty-five go into `TALES` in `src/data/skytales.js`, one block each, in the form its head explains.

## Wished for, not bought
About 47 credits a figure, 16.5 a thing. Nothing was bought.
| what | words for it | credits |
|---|---|---|
| Hook Boarder | gaunt sky pirate, oilskin coat cut short, tarred bandages, brass goggles, boat hook for a left hand, coil of rope over the shoulder, cutlass; grimdark | 47 |
| Rag Glider | starved man strapped under a kite of sailcloth and coffin boards, leather hood, iron talons on both hands; grimdark | 47 |
| Sky Whaler | huge harpooner, whalebone ribs worn as armour, frozen beard, reel of rope on the hip, long barbed harpoon; grimdark | 47 |
| The Red Sky Reckoner | giant admiral of wreckage, four ship's guns growing out of his back, ledger chained to his chest, anchor as a weapon, one eye a lantern; grimdark | 47 |
| Figurehead | weeping crowned woman with torn wings, carved in black oak, gilded face, made to lean from a ship's bow | 16.5 |
