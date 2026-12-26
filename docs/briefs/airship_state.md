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
`?go&area=sky_lanes&class=paladin&lvl=20&seed=3` opens it in the browser.

## Traps
- A method and a field of the same name in `Flight` is a silent fault (an act is called `boats`, so the list of boats is `fleet`; `hang`, not `aloft`, is what flies do).
- `G.circle(null, …)` and `G.line(null, …)` are not the same: use `ALL` when a danger hurts everybody.
- Whoever goes over the rail has `lost` set: no loot, no keg, no body on the deck. A body that dies in the air is brought down in `tend`.
- The flagship stands in the frame of the ship (`yard.S`), so her place is in a, b and not in metres of the world.
- In a `Yard` builder `S.lit()` must come last; `S.set` turns and moves what is built inside it.
