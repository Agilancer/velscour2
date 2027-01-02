# The engine in one page

ES modules, three.js r188 in `vendor/three/` (never from a CDN), no build. Files are dense on purpose: one idea per line, long lines, a comment at the top that says what the file is for. Match it.

| Folder | What lives there |
|---|---|
| `src/main.js` | the app: title, hall of heroes, loop, saves (`localStorage`, key `velscour2.1`) |
| `src/away.js` | the game while it is hidden: who goes on, the clock without pictures, the return |
| `src/lan` | [Party simulation, WebRTC, relay and snapshot layout](online/NETWORK.md). A desktop hosts 8, an iPhone or iPad 4 (`hostSeats` in `device.js`), local and online. |
| `src/ui/account.js`, `roster.js`, `vault.js` | [Account and device rosters](online/SAVES.md), save retries, offline backup format and restore rules |
| `tools/online` | [IONOS service](../tools/online/README.md) and [HTTP API](online/API.md). The PHP backend deploys separately from the game. |
| `src/core` | `glb.js` loader (it also sets the ankles of a hero's suit into its boots: `ankles`), `math.js` (seeded random, noise, quaternions), `outfit.js` dressing, `measure.js` how much room somebody takes up in the picture |
| `src/render` | `stage.js` renderer, camera and quality · `surface.js` the one material everything solid uses · `lights.js` light grid · `gore.js` blood map · `post.js` fog, bloom, grade · `fx.js` sprites, marks, beams, trails · `forms.js` + `shapes.js` solid spell parts |
| `src/anim` | `rig.js` procedural rig · `heroes.js`, `creatures.js` body language · `beast.js` the rig of animals, `beasts.js`, `oddbeasts.js` the animals, `servants.js` the walking servants · `arms.js` what is in the hands |
| `src/game` | `game.js` the run of play · `unit.js` everybody · `hero.js` the hero and the auto-play mind · `cast.js` what skills do · `body.js`, `gibs.js` flesh · `loot.js` · `signatures.js` · `vfx.js` generic effects (a fallback; a finished class never uses it) |
| `src/skills` | one book per class: what each skill **looks** like. See [`SKILLS.md`](SKILLS.md) |
| `src/world` | `gen.js` layout (numbers only) · `kits.js` what a place is made of · `moods.js` its light and air · `build.js` puts it on screen · `wicks.js` candle flames, tongues of fire on what burns · `chamber.js` where a hero is looked at |
| `src/lands` | **every land that came after the fifteenth, a folder each**, fetched when somebody goes there: `bring.js` lays its kit, people, motion, deeds, voices, light and what breaks beside the rest. One line there (`LATER`) and one in `places.js` is all a new land needs in shared files. `all()` fetches every one, for the tests and the viewers |
| `src/data` | classes, skills, foes, items, the world, and `legacy.js`: everything the first game had |
| `src/ui` | `hud.js`, `bag.js`, `title.js` (the way in: its own small renderer, thrown away afterwards; its two arms are a skinned mesh of their own, `assets/ui/title/arms*.bin`, bent by hand, elbow and shoulder), `bleed.js` (its blood: threads, drops, crowns, the pool's waves), `worldmap.js`, `hands.js` (sticks on the glass, the controller, which hand is in use) with `focus.js` (the golden ring in the panels), `velscour.js` (what he says at a rise: the eye, the words, the melt; lines and deck in `src/data/taunts.js`, voice in `src/audio/velscour.js`), icons |
| `src/audio` | samples and synthesis; a skill's sound is a `phrase` |
| `src/audio/library.js`, `ground.js` | the shelf of recordings: which clip a name, a foe, a skill or a place has (`src/data/sounds.js`), fetched when needed, the longest unheard forgotten (160 s of sound on a phone, 320 s else); `ground.js`: what a boot treads on |
| `src/audio/tune.js` | the soundtrack: three streaming players that cross into each other; who plays where: `src/data/songs.js` |
| `src/audio/heroes.js` | what the heroes say. The game reports (`G.speaker?.say('level_up')`, `.cast(k)`, `.wound(...)`), this file decides whether, what and when: weight, rest and patience of every event stand in `SAID`. One voice at a time, never pitched, through `Audio.line` (effects, then master). Nothing in the game waits for it, and without `G.speaker` nothing is missing |

## Things worth knowing

- **Light.** Up to four lamps per 2 m cell of a grid round the hero, read in every material and every particle. Add with `stage.lights.add({x, y, z, c, p, r, flick})`; remove what you add.
  Under WebGPU the card sorts them (`gpu/cluster.js`): up to 255 lamps, 16 to a cell, 24 at high. The one, two or four that matter most near the hero throw shadows (`gpu/cast.js`): five depth pictures round each, all of them layers of one picture; `l.cast = false` keeps a lamp out of it.
  In the mist those lamps and the moon are stopped by what stands in them (`gpu/shafts.js`). `?off=cluster,cast,shafts` leaves them out (without `cluster` there is no `cast` either: some floors would read 17 pictures of 16); WebGL2 has none of the three. A new reader of the lamps in WGSL asks `lampKit()` in `gpu/shade.js`.
- **Blood** is one wrapping texture of 64 x 64 m round the hero. `gore.splat(x, z, w, h, turn, tile, strength)`. It wets everything drawn with `surface()`.
- **`surface(material, options)`** patches three's physical material (grid light, blood, fade when it hides the hero, rim). Options carry a `key`: two different patches must have two different keys, or they will share a shader.
- **The world is flat; the picture is not.** Feet, blows, blood, light and shadow all count in metres above the ground under them (y 0 is the floor, wherever it lies). `src/world/heights.js` gives an area its storeys, `src/render/lift.js` puts them into a small texture, and every vertex shader adds the height at the very end; the camera rides on it with the hero (`stage.rise`). So: never add the height to a `y` yourself, except where something is drawn on the processor's side (`LIFT.at(x, z)`; trails, flames, `stage.screen`). A new shader takes `UP` and `UPGLSL` (`p.y += upAt(p.xz)`), a plain material of three.js goes through `lifted(mat)`, `surface()` does it by itself (`up: 'own'` for merged masonry that brings its heights along). What somebody holds goes up with the ground under **his feet** (`HELD` in `surface.js`, `uFoot` kept by `body.js`), what he has dropped with the ground under itself: before, at the edge of a stair, jar, mace and shield left the hand by up to half a metre.
- **Blood that runs** (WebGPU only, `src/render/gpu/flow.js`, name `flow`). The blood map is a liquid with a depth there: it goes down slopes and stairs, along the joints of the land's own floor, fills hollows, clots in half a minute. `gore.splat` is asked as ever; `gore.rt` then holds only what is spilt in this step. In the map blue is the depth: a film lets the stone through, a pool is nearly black. It dries from the rim inward. `gore.tread` hands it every footfall: each foot takes some along and leaves it over the next steps, hero and foes alike; the dead smear it when they are thrown.
- **The swarm** (WebGPU only, `src/render/gpu/swarm.js`, name `swarm`). Each burst of blood, sparks, embers or ash asked of `fx.p.burst` comes once more in fine, up to 131,000 at once, born and moved by the card. A drop that lands gives its volume to the liquid; one that strikes something (read out of the last picture's depth, so only what is in the picture) sticks to it, runs down, and falls again if what it stuck to walks away. `fx.p.swarm.emit({...})` for a burst of one's own.
- **Ordered WebGPU draw.** `compact` gathers live slots in order for an indirect draw. At rest the ring resets. `?off=compact` draws up to the last slot used. Use `tools/tests/swarm.js` to check indices and draw arguments. Triangle estimates from Three may miss indirect work.
- **What the depth still tells** (WebGPU only, `src/render/gpu/deep.js`, not at `low`). One pass of half the size, drawn after the mist and laid over the picture by the grade: `ao` darkens where things meet (what shines keeps its brightness), `mirror` (rests: only with `?on=mirror`) lets pools of blood on the ground show what stands behind them (only what the picture itself shows; flames have no depth, so the lamps of the mist are put into the pool by reckoning). `haze` bends the picture over the six nearest flames in the grade itself; which lamp is a flame is told by its colour (`heat`); at `high` only.
- **Wounds bleed** (WebGPU only, `BLED` in `src/render/gpu/surface.js`, name `bleed`). `body.wound(bone, dx, dz, r, blood)` also writes `uBled`: when it was torn, which way it looks, how much blood is in this body. From that alone the shader opens the hole, raises its lips and lets three streams run down the body as it stood when it was modelled (so a stream stays on the skin when the body moves), longer with every second, dry after about half a minute. `vfx.drip` lets the last wound of each living body drip for nine seconds.
- **What only WebGPU can do has a name** in `GPU.has(name)`; `?off=flow,swarm` leaves it out. WebGL2 keeps the stamped blood and the sprites.
- **Two renderers, one game.** WebGPU draws where the machine has it, WebGL2 everywhere else; `?gpu=webgl2` and `?gpu=webgpu` decide it by hand (`src/render/gpu.js`). Where WebGPU would not start, died twice running or did not come back, that machine gets WebGL2 for a week (`velscour.gpu` in localStorage; `tools/tests/choice.js` plays every such case). Every shader is written twice, GLSL and WGSL, side by side in the file that owns it; both read the same `{ value }` holders. Whoever writes or changes one writes or changes the other: `docs/briefs/webgpu.md`.
- **No picture waits for a shader** (WebGPU, `src/render/gpu/smooth.js`). `stage.ready(o)` compiles what is coming, seen or not; what nobody foresaw is compiled beside the game and drawn when it is there; what was compiled once is kept. `stage.live` says that the game runs by itself.
- **Colours are linear and may exceed 1**: above 1 they bloom.
- **Bodies are pooled.** Never keep a reference to a dead unit's body.
- **Props are instanced** and streamed by distance; anything per-prop goes through `ext`.
- **Quality** (`QUALITY` in `stage.js`, and `PHONE` there for what a phone takes instead). Auto lowers resolution first. Phone render targets have a pixel budget even in landscape and on tablets. A phone draws one sample a pixel; the grade smooths edges and sharpens (`AA` in `post.js`, its twin `X.aa` in `gpu/post.js`). High on a phone keeps the geometry and effects, with 512 px model and ground maps and smaller shadow and blood maps.
- **A phone earns its picture** (`RUNGS` in `render/gpu.js`): WebGL2 low, mid, high. No rung has WebGPU: on the one phone measured it made 13 pictures a second. It begins on the second rung and what it shows while it plays moves it for the next visit; see [what a phone gets](MOBILE_RENDERING.md#what-a-phone-gets-29-december). `node tools/tests/cost.js` counts what a picture asks of the card; `node tools/tests/verdict.mjs` plays the ladder.
- **Packed pictures (WebGPU).** `render/gpu/squeeze.js` makes the smaller sizes of a model's pictures and packs them on the card while the model loads (`squeeze`): BC7/BC5 or ASTC 4x4, whichever it can read, a quarter of the room. `core/glb.js` calls it and goes on with a plain texture when it answers null.
- **Upload pressure.** `gpu/uploads.js` groups packing commands by image count or pixel count. Two groups can be outstanding. Additional image loaders wait for the older group. Only loaders wait, including reuploads after device loss.
- **Mobile smooth mode** schedules 60 frames per second, battery mode 30. `?frames` measures the browser cadence. See [the renderer audit](MOBILE_RENDERING.md) for measurement limits and fixed-size comparisons.
- **Graphics interruption.** `App.lifecycle` stops input and the clock, saves the last playable state and lets Three rebuild the context. Refill rendered textures in `Stage.restoreContext` or the current land's `book.restore`. Blood on the floor is cleared. Keep GPU work out of the interval while `stage.lost` is set. Under WebGPU `App.mind` hears of the loss, asks for a new device, gives it to the same renderer (`GPU.revive`) and goes the same way through `lostContext` and `restoreContext`; if that fails the page loads itself anew, at most once a minute. `node tools/tests/lost.js` takes the card away twice.
- **Three.js upgrade check.** The vendored renderer detaches the old context's geometry, instance, vertex array and texture handlers when the context is lost. Keep that fix or verify the upstream equivalent by running `mobile.js mid`. The telltale failure is WebGL error 1282 on *travel after restoration*, even when the first restored frame looked correct.
- **Who owns a model.** The hall and chamber keep a fixed set. On travel, `Wardrobe.clear` keeps the hero, worn gear and shared body parts. Everything else must release its own materials, buffers and references before `releaseLand` closes the decoded images. An asynchronous load that finishes after travel must check its original land before attaching anything.
- **Randomness** that shapes the world uses `rng(seed)`; `Math.random` is only for sparks.
- **Saves**: when a field is added, old saves must still load. Give it a default where it is read.
- **Effects must end.** `looks.js` counts what is left behind.
- **Only what is seen is drawn.** `stage.sight` (`src/render/sight.js`) knows what is in the picture (`sees`) and what throws its shadow into it (`casts`), and fits the moon's shadow to the ground on the screen. Whatever chooses by it puts a job into
  `stage.sight.jobs`. The herds of props and the bodies do. A body that is `away` steps at half the pace and skips its bones; `root.visible` stays yours to set.
- **Under WebGPU the card chooses the props** (`src/render/gpu/cull.js`, `?off=cull` leaves it out): every copy lies on the card once, a small program picks the seen ones and the shadow-only ones for each picture by the rules of `Sight`, and the herds' draws are recorded once, in bundles.
  Whoever changes a prop (`gone`, `cut`, `hit`, `tint`, `mat`) calls `build.refresh(p)`; without `p` all are looked through. What a herd's shader reads that changes with the picture must be a holder of `WORLD`, or carry `world: true`. `herd.near(x, z, r)` gives the copies that stand within r metres. `node tools/tests/cull.js` holds the card's choice against the processor's.
- **The game starts before everything is here.** `buildArea` and `Game.load` fetch nearby scenery first (30 metres, 24 outside town on low) and prepare nearby packs separately. The rest comes while the hero walks (`Game.stream`), and what must be done to it is cut into small `chores`, 2.5 ms a step.
  So: ask `wardrobe.has(kind)` before you make a body. `?whole` in the address fetches everything first; tests and pictures use it.
- **Limbs** are runs of one sorted list of triangles (`cutGeo`): taking one off copies nothing.
- **Things that break.** `src/live/cut.js` cuts a model into pieces once (in a worker, `cutter.js`), `wreck.js` lets them fall; all pieces of one model are one draw, where each lies stands in a small float texture. `G.wreck.tap(px, py)` is a finger, `struck` a blow. What breaks: `src/data/brittle.js`; what lies about in a land: `LITTER` there; what falls out: `src/data/goods.js`, and `purse.js` flies it into the bag. `ROOM` in `wreck.js` caps pieces and triangles for each quality.
- **A room of one's own.** While bag or hall is open, `App.carry()` stands the hero in the chamber (`src/world/chamber.js`), `stage.aside(mood)` changes the light, `stage.hush(true)` hides and freezes what the land's effects draw (an aura's snowflakes used to hang before the hero). Whoever opens such a view gives all three back.
- **The smith** has a rig of his own (`src/anim/smithrig.js`) that answers to everything `body.js` asks of a rig and plays whole clips from `assets/smith/clips.bin`; his day is `src/live/smithy.js`, all measures are in `src/data/smithy.js`.
- **Style sheets** are all loaded at once: a rule in one screen's sheet begins with that screen (`#hall .go`, `.panel.bag .cell`).
- **Way finding** (`nav.field`) settles each cell once, about 2 ms. Do not call it every step.
- **Zoom** is `app.zoomBy(k)` (pinch, wheel, trackpad), kept in the options between .22 and 1.5. **Outlines** are one picture pixel, drawn round the silhouette from a mask (`src/render/outline.js`), in one of twenty colours (`HUES`) for each kind. **Off by default since 2 January 2027**, and still in the menu.
- **Who lives stands out by light** (`POP` in `src/render/post.js`): the place steps back, whoever has `uRimK` above 0 gets a key light from the eye's side and the moon along the shoulders, a dark pool lies behind the feet (`pools.js`). Lifeless props have `uRimK` 0. `POP_LEVEL` and `POP_PALE` are for floors as light as or lighter than the figures (`LEVEL`, `PALE` in `src/world/moods.js`). Both renderers; test `tools/tests/pop.js`.
- **The next land is fetched ahead** (`src/game/ahead.js`): five seconds after a guardian falls, two files at a time at low priority; not when the phone saves data or the line is slow; trains, sieges and ships are left out.
- **Relief.** Generated models have normal maps with green pointing down, sculpted ones with green pointing up. The tangents are turned in the file when it is packed; `assets/models/relief.json` still turns at load what is not packed yet (see FORGE.md).
- **Packed models.** The loader takes plain and packed `.glb`. `core/unpack.js` unfolds the geometry (no three.js in it, 8 to 21 ms for a body on a PC) in one or two helpers (`core/unpacker.js`); where no helper can start it happens on the page. It gives the same numbers, bit for bit, as `tools/forge/glb.py`: change one and you change both, then `pack.py --again`.
- **Snips.** Where a generated suit was baked with the sleeve or the hand on the hip, scraps of skin hold the two together and stretch into sails when he moves. `assets/models/snips.json` names those triangles (three corners each, after the size of the file, so a rebuilt model is not cut by an old list) and the loader folds them away. Written by `tools/tests/webs.mjs snip=1`, folded into the file by `tools/forge/pack.py --all`, see FORGE.md; `style.mjs` fails when a named model has been built anew.

## How a hero moves

One file for each hero, `src/anim/own/<class>.js`: `poise, stance, runPose, gait, moves, tempo, grip2, clips, skills, signs`. Helpers in `own/kit.js`; `poses.js`, `flow.js`, `line.js`, `face.js` belong to a few heroes each. What `skills` names there goes before the machine-made gestures of `src/skills/gestures.js`.
The order in which `rig.js` works in a step: recording and written keys are mixed (`under`; `bound` takes the flight out of a run) → feet are put on the floor → `shrug` (a collar bone rises with a raised arm) → `draw` (the first arm bends so that the second reaches the haft) → `heft` (a heavy head hangs and trails) → `wrist` (see below) → `clearFace`, `roundHead` (what is held goes round the head, never through it), `wrist` again and `aside` (if it is still too near, the whole arm goes aside from the shoulder and the wrist stays as it is) → `clearBody` (the same for trunk and thighs: haft and butt end go round the body, `inside.mjs`; not with two hands on the haft) → `hold` (the second hand) → `offer` (the open palm) → `limp` (the dead sink until something holds them, and then lie still) → `sinew` (the turn of a hand is spread over wrist, elbow and shoulder; where the elbow would be wrung further than skin bears, the upper arm takes the rest, and an arm that must turn over does so in three or four pictures: `elbows.mjs`; foes: `wring`) → `steady`, `whip` (no joint faster than 38 degrees a sixtieth, no hand faster than 52) → `again` (round the head once more, if an arm was held back) → `regrip` (then the second hand once more onto the haft as it is, each part of the arm first its way, then its turn: `hafts.mjs`, `whips.mjs`).

**Standing.** `poise: poise(T, A, B)` is the lowest layer of all: how a hero stands when nothing happens, and the slow shift of weight from A to B and back in T seconds. Its strength is (1 - how much he walks) times (1 - every clip that plays), so a step or a blow takes it away and it returns by itself; `rig.poised` says how much of it is there now. Trunk, head, root and feet go through `plus`: they are added to the stance AND to the recording under it (replacing them wiped out the posture that the recording gives). Arm directions (`aL` ... `hR`) replace what was there. What a good one is, with numbers: [`style/posing.md`](style/posing.md); measured by `poses.mjs`.

A fourth argument of `poise`, `[left, right]` in degrees, lifts a heel and leaves the ball of the foot down. Hips start and arrive a twentieth of T before the back, neck and head as much later. **One recording in `moves.idle`**: the boots of two never stand in the same places. (Where there are two after all, `under()` makes the feet take a step each; better is one.)

The fifth argument, seconds, is **the way home**: how long the stand takes to come back after a deed. Without it, it comes as quickly as the blow fades (.12 to .18 s), and if the arms of the stand lie far from those the blow ends in, staff and hands are snatched there (the Monk's staff: 19 m/s). `poise(10.8, A, B, null, .36)` for Monk, Necromancer, Vampire, Totem Master. Where the snap sits in the fade itself, a clip takes `out: .3`. Measured by `home.mjs`. Not for everybody by default: the Witch's crook then drags over the floor. `soft: .36` in a hero's file says the same for the end of all his deeds; with it, a `home` that begins less than .12 s before the end is left out (it is no way, only a snatch).

**Shield and grip angles** (`sh`, `gr`) are mixed as numbers, and one direction can be written in many: [p, y, r], [180 - p, y + 180, r + 180], and whole turns more. `nearest()` picks the one closest to where the thing is.

**A staff that is set down stays down.** `arms.js`, at `S.cane`: whoever stands still lets the staff slide through the fist until its foot is on the floor; there the place is remembered (`S.pin`, in the hero's own space), and from then on the staff turns in the fist about that place however he sways. He moves off or bends it further than 24 degrees: it lets go. Measured by `feet.mjs`.

**Eyes up.** Just before `solve`: when the nose of a hero points further than 22 degrees under the horizon, neck and head give back what is too much (`rig.eyes`, at most 24 degrees, at most 52 over the chest, no quicker than 150 a second), because the camera stands 51 degrees above and would see only hair. Not while dying, waking, praying, drinking.

**Wrists.** A pose says where a WEAPON points (`hR`, `hL`), not how the hand lies. `wrist(s)` turns the fist about the haft until it is in line with its forearm. What is missing then is given, in this order, by the weapon lying aslant in the fist (`LEAN`), the wrist (`SIDE`), the forearm (`MOVE`), and last by the direction of the weapon. Where the forearm would be wrung further than a forearm turns (`TURN`), `swivel` lifts or lowers the elbow; the hand stays where it is. `rig.fists` (set in `arms.js`) says what each fist is for: `grip` a haft, `strap` a shield, `free` an open hand, `null` the second hand on a haft. So a pose that asks for the impossible gets the nearest possible one, and `wrists.mjs` counts what is left: 1147 of 1210 movements before this was there, 0 now.

**Grip.** What is held lies IN the fist. `haft(g, y)` in `arms.js` looks for the thickest solid core of a thing at the height of the grip and asks above and below whether it goes on: a haft does, a ribbon, a compass on a string or a cage beside it does not (before, the middle of everything was taken and the shaft stood up to 5 cm beside the hand). `fit()` in `fist.js` then tries bends of the fingers and places of the haft in the palm, and takes the pair that leaves the smallest gap in the ring of palm and fingers; the answer is `rig.close[s]`, by which every finger key of that hand is multiplied, so a pose goes on saying "closed" (`fist(74, 85)`) and a thick club and a thin rapier are both held. The second hand of a two-handed weapon never goes below the end of the haft (`under`). `hafts.mjs` measures all 114 weapons; `bench.mjs rows=fists` shows them. A shield has two straps on its back (`backs.py`); `bars()` finds them and the narrow one is laid in the fist, the broad one over the forearm; a round shield (`DISC`) turns until both fit, one with a top and a bottom keeps its heading. In a quick blow `steady` holds the first arm back, so the haft is not where the second hand was laid: `regrip` (rig.js) lays it on once more, no quicker than an arm is.

**The dead.** `limp()` lays the body down; `cheek()` lays the skull on the floor and turns the face out from under it, 78 degrees of neck and no more. Enemies have a `limp()` of their own in `foes_rig.js`, which measures their skin. In `game/body.js` `letGo` throws what was held outwards, `tumble` lets it fall flat, `shove` pushes it out from under the body as that comes down. `fallen.mjs` measures all of it.

| A clip may carry | |
|---|---|
| `ev` | `[[seconds, 'hit' \| 'cast' \| 'draw' \| 'jump' \| 'whoosh' \| 'fall' ...]]`: when the damage falls, the arrow leaves, the body lands |
| `home` | from this second on the body flows back into its stance. Set by itself for every gesture that is not held |
| `strain` | from this second on a held beam pushes back at him who holds it: he leans in, gives way, catches himself |
| `hold`, `full`, `flat`, `gone` | stays at the end; takes the whole body; feet flat; the weapon is out of the hand |
| `palm: [from, to]` | the free hand strikes open: fingers up, the heel of the hand at the foe (seconds) |
| `post: [from, to]` | the staff surely stands on the floor in this time, however fast the hand moves |
| `tip: [from, to, forwards, to his left]` | what stands on the open palm (jar, skull, drum, idol) is tipped over its rim: seconds, degrees |
| `gait.step`, `leap`, `carry` | length of a stride walking and running; how far each arm swings from the shoulder, how far the shoulders turn, how late the forearm follows |
| `chin` | how many degrees over the horizon he may look while it plays (see `gaze`) |
| `ward` | how the shield makes way for the weapon: written by `tools/motion/ward.mjs`, hung on the deeds by `warded()` in `own/kit.js` |
| `own/<class>_cover.js` | where the shield is held in a blow: a list (it turns with the trunk, `cover.mjs`) or one pose `{ t, aL, fL, sh }` (held still out to the side, `flank.mjs`); hung on by `covered()` in `own/kit.js` |

**What `moves` may ask for** (each acts only for the hero who asks; first built for the Paladin):

| Word | What it does | Where in a step |
|---|---|---|
| `keep: { right: [0, .8, .92] }` | the share of the hero's own pose over the recording: standing, walking, running; one number means the same in all three. `left`, `right`, `arms`, `sh` or any channel | with the mixing |
| `level: [k, sink]` | in the walk the hips keep only the share `k` of their up and down and go `sink` leg lengths lower; gone in the run | on the recording of the walk, before the feet are put down |
| `gaze: { by, most, up }` | neck and head give back what a recording looks away from straight ahead; the chin stays under `up` degrees, or under the clip's `chin` | before "eyes up" |
| `span: [left, right]` (a clip) | how far (metres) the recording may have this boot from where it stands before it steps after it, .16 without it: smaller for a boot that is left behind so far that its ankle is wrung | where nobody wrote `steps` (`moves.tread`), when the boots are put down |
| `ward: true` | the whole shield arm turns in its shoulder as the clip's `ward` says, on top of whatever moves it | after the body stands, before `draw` and `wrist` |
| `plumb: { by, most }` | a tall shield turns in its straps towards upright | last, when the shield is laid on the arm |
| `soles: [[from, to, 'L', 'R' or 'LR', heel]...]` (a clip) | from `from` to `to` this boot stands on the floor whatever the recording did there; `heel`: so many degrees up, on its ball. It comes down within eight hundredths; if the step is longer than the leg, the boot comes nearer | on the targets of the feet, before the hips are lowered to them |
| `stones: [[from, to]...]` (a clip) | the arm goes up or down in its shoulder, 30 degrees at most, until the head of the weapon lies on the floor, however long the weapon is | after the hand is on the haft, before the shield is laid on the arm |
| `steps: [[from, to, 'L' or 'R', lift, heel, 'home']...]` (a clip) | the boots stand still, and between `from` and `to` this one is lifted (`lift` metres, .08) and set down where the recording has it at `to`; `heel`: so many degrees on its ball afterwards; `'home'`: it goes to where it stood before the deed. An empty list: both stay where they are | on the targets of the feet, instead of the recording |
| `moves.clear: [lower, out, lay, fore, up]` (a hero) | struck from the front, what he holds makes way by as much as his chest goes back: the left arm lower, the right arm further out, a long shaft's head further back, the right arm further forward, degrees by which a board stays upright. `[.9, .8]` without it; written in the table `CLEAR` of `heroes.js`, seen by `struck.mjs` |
| `moves.tread: true` (a hero) | the same without a list, for every deed that has none: a boot stands until the recording has carried it .16 m away or lifted it .14, then it steps after it. Not for clips that are `loose`, held or run in a circle. The hips rise 1.3 m/s at most when a boot is lifted on which they hung low | as above |
| `on: s` (a clip) | from here on he goes over the floor, not on the spot: the step under a dash | as above |
| `drops: s` (a clip that kills) | mace and shield leave the hands here, before he lies | in `body.js` |
| `straps: { way, at, deep, arm }` | how a shield is buckled to this hero's arm (`src/anim/buckle.js`): both straps are laid across the forearm on a copy of the shield's points, the fist turns on to the narrow one, the broad one follows the arm. The board then turns about the fist, at most 29 degrees, until the whole sleeve he wears lies behind it (`lean` in `arms.js`), and only what is left makes it stand off. Whoever has no `straps` keeps the shield as the model has it (Lancer and Dragon Knight: untried, their straps lie beside the hand as his did) | after the shield is placed |

**`gait.carry` wants pairs**, `[walking, running]`, for `L`, `R`, `turn` and `nod`. A single number there gives NaN, and the head vanishes; only `late` and `hand` are single numbers. (`carry` in `tools/motion/fit.py` is something else: metres by which the hand with the shield is lowered.)

**A set of recordings for one hero** (`assets/motion/<name>.bin`, made by `fit.py` and `pack.py`) is loaded because his file names it, `'<name>/walk'`. The name is small letters only: `setsOf` in `motion.js` does not see one with an underscore or a number in it.

**At peace** (weapons stowed, hands free): `peace` in the hero's file is a second stand, step and set of recordings. `rig.change(easy, how)` goes over (`'deed'`: a clip with `turns` hides it; `'now'`: at once; nothing: in haste, the body melts over in .3 s while both ways of going run on together, `ebb()`); `rig.settle()` leads `rig.away.R` and `.L` from 0 (in the hand) to 1 (on hip and back); `hip()`, `back()` and `stow()` in `arms.js` hang things there; `Body.peace(on, now)` is the wish, `Hero.wary()` has it. Any deed but `stow` and `fetch` played at peace puts the weapons into his hands within .1 s. All words: [`briefs/paladin_state.md`](briefs/paladin_state.md), "At peace: stowed".

## How everybody else stands

Standing is what the player sees most of, so whoever stands has a line of his own, laid on last. The rules and numbers are in [`style/posing.md`](style/posing.md) and [`style/enemies.md`](style/enemies.md); this is where things are.

| Who | Laid on by | His line |
|---|---|---|
| Heroes | `src/anim/bearing.js` | in the same file: `poise` and `shift`, over `own/<class>.js` |
| Foes, guardians, champions, the lands' own | `src/anim/carriage.js`: six kinds (`shamble zeal brute guard stalk float`) and `WIDE`, how far each ankle is outside its hip | `src/anim/lines/{undead,church,wild,iron,guardians,company}.js` |
| Townsfolk, traders, people of the quests | `DEF(number, tool, model)` in `src/live/folk.js`. **Always pass the model's name**, or the person gets a manner by number | `src/anim/lines/folk.js`, over the recordings in `assets/motion/folk.bin` |
| Beasts | `src/anim/beast.js` | `src/anim/beasts.js`, `wilds.js` |

- **Breath and small deeds** for all of them: `src/anim/stir.js`, called by `rig.js`. The shoulders' part of a breath fades while somebody walks or strikes, or it moves the weapon.
- **Fields of a rig are shared by the whole class**: `air` and `sunk` were each used for two things, and one of the two made the Font's belly crash whenever it stood. Look a name up in `rig.js` before you give it to something new, methods too: a field called `under` hid the method of that name for an hour on 31 December 2026, and nobody could walk.
- **The dead**: `limp()` in `foes_rig.js` lays them on the floor. `flat: .8` in a foe's line (quickfolk) for the fat and the armoured: the torso is then measured after it has been laid down, up to .8 of a man's scale, instead of before. `load.js`: a bone called `load` comes loose when its bearer falls, tips to its flat side and lies beside him. `corpse.js` (`lies`): beasts and crawlers go slack from the joints outwards.
- **Guests**: `src/lands/walking_dead/guests.js` has parties for forty-six kits; `visit(kit, seed)` in `bring.js` puts two of them among the land's own packs before the land is made.
- **Checks without a browser**: `node tools/tests/stands.mjs lands=1` (every foe: width, pitch, two arms alike, boots that skate; seven seconds) and `node tools/tests/paws.mjs` (beasts). They find what is broken, not what is ugly: look at the front view, large.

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
| `heights.mjs [seeds=6] [part=1/3]` | stairs and storeys: no step too high, everything within reach, every stair with its face to the eye |
| `walls.mjs [seeds]` | a wall, low wall or fence on every edge, posts at the ends, no holes, nobody can walk in |
| `town.js` | Herrington Hollow: shut all round, every keeper reached and traded with, the visit ends by itself |
| `engine.mjs` | fast checks for active GPU upload ranges, burst limits, bitmap resizing, delayed loads and unavailable or full storage |
| `clock.mjs` | battery and smooth pacing, stalls, refresh rates and meter |
| `tent.js`, `grade.js` with `gpu=webgl2` or `gpu=webgpu` | HDR bloom against the original tent, centre clarity and grain stability |
| `swarm.js`, `flow.js` | WebGPU readback of live particle order, tile dispatches and spill clearing |
| `renderwork.js [wide] [gpu=webgl2]` | repeatable graphics commands at phone size with a particle burst on WebGPU |
| `mobile.js low route` | full loads through Temple, Road and Crowfield, then Temple twice. Counts decoded bitmap pixels and Three resources after each draw |
| `turned.js [gpu=webgl2\|webgpu] [q=] [turns=6]` | a phone from the title through the hall into Herrington Hollow, turned again and again: MiB of unpacked pictures the page holds, MB on the card, one build of the picture chain for each turn, nothing gained by turning |
| `mobile.js mid [area]` | force two graphics resets, rotate during each, check play and inventory, then try opening panels during a trip |
| `perf.js class= q= secs= n= lvl= [prof=step]` | what a picture costs: draws, triangles, memory, megabytes fetched, script per step, and who takes it |
| `grips.js` | everything that is held is in a hand |
| `tools/review/arch.js <out> places= at=corner,bridge,way,room dark=1` | the walls and floors alone, in plain light |
| `tools/review/skills.sh <class>` | film strips of every skill |

Pictures at `q=high` are drawn without a graphics card in the cloud and take seconds each: take few, take them alone, and never judge speed by them.

## Pictures on a phone

WebGL2 is what every phone draws with (`RUNGS` in `render/gpu.js`). Three keeps the unpacked picture of a texture for as long as the texture lives, so every picture lay in memory twice. `core/glb.js` ends that:

- `lean(texture, make)`: once the card has the picture (`onUpdate`), the unpacked one is closed and a stand-in with its width and height takes its place. `make` is how to come by it again: the WebP as it lay in the file, kept as a `Blob`, a few hundred kilobytes.
- `feed(R, n)`: two pictures that nobody has looked at yet go to the card with every picture drawn, and while the title is up (`Stage.feed`, the clock in `main.js`). Without it sixty props came into sight in the one frame in which the phone was turned: 77 MB at once.
- `relit(put, alive)`: after `webglcontextrestored` and before anything is drawn, every picture that was let go is read again, four at a time, laid on the new card and let go again (`Stage.relight`). A second loss in the middle stops it; the next return begins again.
- `PICTURES.on` is set by the stage that draws with WebGL2. Whoever draws with a renderer of their own (the title, the photographs of things, the tools) asks `loadGLB` for `own` or `plain` pictures and keeps them as they are. Under WebGPU `gpu/squeeze.js` does the same in its own way.
- **Never** set `needsUpdate` on a picture of a model, clone it with other settings or draw it with a second renderer: the unpacked picture is gone, and three would hand the stand-in to the card.
- `make` is built outside `read()` (`painter`, `faced`). Anything made inside holds the whole file for as long as it lives; under WebGPU that was about 25 MB in the town.

The people of a town (`live/folk.js`) are loaded `soft` on a phone: their paint as fine as the quality says and never more than 768, creases at half of it, what shines at a third. A phone waits 160 ms for the size to stand still before it builds the picture chain anew (`Stage.fit`); a window on a desk follows at once.

## Nobody looks

A hidden page gets no pictures, and its own clocks beat once a second or once a minute. `src/away.js` takes over from `tick` in `main.js`:

- **The clock.** A helper (`core/heart.js`, `core/heartbeat.js`) beats fifteen times a second; each beat makes up the time since the last one in steps of a thirtieth of a second: `steer`, `G.update`, `party.frame`, `stage.age`. No camera, no picture, no `hud.frame`. At most six tenths of the time is spent on it; a machine that cannot keep up plays slower.
- **So nothing the game waits for may be moved on by the picture.** Whatever `hud.frame`, a CSS transition or `requestAnimationFrame` does must not hold up `G.update`. For "the next picture" in game code use `soon(f)` from `core/heart.js`. `away.js part=long` finds who stands about.
- **The page stays alive** by its sound: iOS stops a hidden page that plays nothing. WebKit lets the sound engine go on in the background when `navigator.audioSession.type` is `playback` (`AudioContext::shouldOverrideBackgroundPlaybackRestriction`), which `audio.start` sets. `audio/lantern.js` is the second rope: a plain player with a hum at -69 dB, lit by the first touch on a phone.
- **A host's room** outlives the game's own waiting: in the hall, behind an open panel or with Auto off the fight stands still, but the heart and the lantern go on (`Away.hosts`) and each beat calls `link.nudge()`, because a hidden page's own clocks are too slow for the relay. On leaving, the guests are told "Host paused"; the next picture of the fight takes that away again. A visible phone that hosts holds a wake lock (`lan/awake.js`).
- **Sound** sleeps and wakes through `audio.sleep()` and `audio.wake()`; nobody else listens for `visibilitychange` there.
- **The card of a phone is shut** (`stage.close`): `stage.lost` is true, as after a lost context, so whoever asks `lost` before touching the card is safe. Pictures that are read meanwhile are let go at once and noted (`PICTURES.owed`); moods, the picture book and blood wait. `stage.reopen` lays it all on the card on return. New code that draws or uploads outside `stage.render` must ask `stage.lost`; `away.js part=travel to=<place>` counts every call.
