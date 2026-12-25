# The engine in one page

ES modules, three.js r188 in `vendor/three/` (never from a CDN), no build. Files are dense on purpose: one idea per line, long lines, a comment at the top that says what the file is for. Match it.

| Folder | What lives there |
|---|---|
| `src/main.js` | the app: title, hall of heroes, loop, saves (`localStorage`, key `velscour2.1`) |
| `src/core` | `glb.js` loader, `math.js` (seeded random, noise, quaternions), `outfit.js` dressing |
| `src/render` | `stage.js` renderer, camera and quality · `surface.js` the one material everything solid uses · `lights.js` light grid · `gore.js` blood map · `post.js` fog, bloom, grade · `fx.js` sprites, marks, beams, trails · `forms.js` + `shapes.js` solid spell parts |
| `src/anim` | `rig.js` procedural rig · `heroes.js`, `creatures.js` body language · `beast.js` the rig of animals, `beasts.js`, `oddbeasts.js` the animals, `servants.js` the walking servants · `arms.js` what is in the hands |
| `src/game` | `game.js` the run of play · `unit.js` everybody · `hero.js` the hero and the auto-play mind · `cast.js` what skills do · `body.js`, `gibs.js` flesh · `loot.js` · `signatures.js` · `vfx.js` generic effects (a fallback; a finished class never uses it) |
| `src/skills` | one book per class: what each skill **looks** like. See [`SKILLS.md`](SKILLS.md) |
| `src/world` | `gen.js` layout (numbers only) · `kits.js` what a place is made of · `moods.js` its light and air · `build.js` puts it on screen · `wicks.js` candle flames |
| `src/data` | classes, skills, foes, items, the world, and `legacy.js`: everything the first game had |
| `src/ui` | `hud.js`, `title.js`, `worldmap.js`, icons |
| `src/audio` | samples and synthesis; a skill's sound is a `phrase` |

## Things worth knowing

- **Light.** Up to four lamps per 2 m cell of a grid round the hero, read in every material and every particle. Add with `stage.lights.add({x, y, z, c, p, r, flick})`; remove what you add.
- **Blood** is one wrapping texture of 64 x 64 m round the hero. `gore.splat(x, z, w, h, turn, tile, strength)`. It wets everything drawn with `surface()`.
- **`surface(material, options)`** patches three's physical material (grid light, blood, fade when it hides the hero, rim). Options carry a `key`: two different patches must have two different keys, or they will share a shader.
- **Colours are linear and may exceed 1**: above 1 they bloom.
- **Bodies are pooled.** Never keep a reference to a dead unit's body.
- **Props are instanced** and streamed by distance; anything per-prop goes through `ext`.
- **Quality** (`QUALITY` in `stage.js`): low, mid, high; `auto` watches the frame time and lowers the resolution first.
- **Randomness** that shapes the world uses `rng(seed)`; `Math.random` is only for sparks.
- **Saves**: when a field is added, old saves must still load. Give it a default where it is read.
- **Effects must end.** `looks.js` counts what is left behind.

## Pets and servants

- **Three rigs, one face.** `petOf(model)` in `body.js` looks in `BEASTS` (`beasts.js`, `oddbeasts.js`) and `SERVANTS` (`servants.js`); a definition with a `kind` brings its own rig class. All of them answer to
  `update(dt, st)`, `play`, `stop`, `playing`, `kick`, `at`, `clips`, `events`, so `Body` and `Ally` need not know which one they hold.
- **An animal** (`Quad`) chooses its gait by its true speed. A gait is a table: when each paw comes down (`off`), how long it stays (`duty`), stride in leg lengths, and curves for height, pitch and the bend of the back. A paw that is down
  belongs to the ground; the leg follows it. Clips are written in channels: `root`, `hips`, `flex` (the whole back), `neck`, `head`, `pFL`...`pHR` (a paw, in leg lengths), `tail`. `~swing1` is `swing1` in a mirror.
- **A clip that hits** carries `ev: [[t, 'hit']]`; `Ally.hit` deals the damage at that moment. `attacks` and `shots` in the definition say which clips it may pick, `idles` what it does out of boredom, `come` and `leave` how it arrives and goes.
- **The servants** are recorded people on the ordinary rig, with springs (`feel`) that shake or settle at each step, and soles that are pinned to the ground while they are down (`under` in `servants.js`).
- **Measure after every change**: `node tools/tests/pets.mjs only=wolf` (slide under .1 m/s, no joint over 60 degrees in a frame, nothing deep in the ground). Then look at it: `film.js` with poses such as `walk:.25`, `run@:.5` (turning), `swing1:.3`, `idle:2`; `hover:.2`, `perch:0` for those that fly.

## Test tools

| | |
|---|---|
| `syntax.mjs`, `world.mjs`, `area.mjs`, `unique.mjs` | no browser, seconds |
| `looks.js <class>` | every moment of every skill look, for throws, leaks and piece counts |
| `pets.mjs [only=wolf,minion]` | every pet: sliding feet, jumps, sinking, cost |
| `play.js class= secs= shots= size= q= lvl= seed=` | steps the clock as fast as it goes; reports kills, health, errors; pictures land in `tools/tests/out` |
| `bal.sh [minutes] [seed]` | all twenty classes on auto-play, three browsers at once |
| `title.js`, `worldmap.js` | the way in, and the map |
| `tools/review/skills.sh <class>` | film strips of every skill |

Pictures at `q=high` are drawn without a graphics card in the cloud and take seconds each: take few, take them alone, and never judge speed by them.
