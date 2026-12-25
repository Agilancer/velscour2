# The engine in one page

ES modules, three.js r188 in `vendor/three/` (never from a CDN), no build. Files are dense on purpose: one idea per line, long lines, a comment at the top that says what the file is for. Match it.

| Folder | What lives there |
|---|---|
| `src/main.js` | the app: title, hall of heroes, loop, saves (`localStorage`, key `velscour2.1`) |
| `src/core` | `glb.js` loader, `math.js` (seeded random, noise, quaternions), `outfit.js` dressing |
| `src/render` | `stage.js` renderer, camera and quality · `surface.js` the one material everything solid uses · `lights.js` light grid · `gore.js` blood map · `post.js` fog, bloom, grade · `fx.js` sprites, marks, beams, trails · `forms.js` + `shapes.js` solid spell parts |
| `src/anim` | `rig.js` procedural rig · `heroes.js`, `creatures.js` body language · `arms.js` what is in the hands |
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

## Test tools

| | |
|---|---|
| `syntax.mjs`, `world.mjs`, `area.mjs`, `unique.mjs` | no browser, seconds |
| `looks.js <class>` | every moment of every skill look, for throws, leaks and piece counts |
| `play.js class= secs= shots= size= q= lvl= seed=` | steps the clock as fast as it goes; reports kills, health, errors; pictures land in `tools/tests/out` |
| `bal.sh [minutes] [seed]` | all twenty classes on auto-play, three browsers at once |
| `title.js`, `worldmap.js` | the way in, and the map |
| `tools/review/skills.sh <class>` | film strips of every skill |

Pictures at `q=high` are drawn without a graphics card in the cloud and take seconds each: take few, take them alone, and never judge speed by them.
