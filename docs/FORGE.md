# Making models

There are three ways to a model. Try them in this order.

| Way | For | Cost |
|---|---|---|
| **Graft** `tools/forge/graft.py` | new weapons, shields, off-hands and creatures cut and joined from models we already have | nothing |
| **Borrow** `tools/borrow/bring.py` | models of the sister games `bm` and `velscourtactics`, overhauled until they belong here | nothing |
| **Meshy** `tools/meshy/meshy.py` | heroes, armour sets, foes, people, anything that must be exactly itself | credits |

The Forge itself (`tools/forge/sdf.py`, `forge.py`, `mats.py`, `parts.py`) sculpts from pure numbers. It made the title and still makes simple shapes, and `forge.py` is the exporter all three ways use.

## Before anything: `. tools/meshy/env.sh`

It sets `$PY` (a Python with numpy, Pillow, trimesh), `$MESHY_RAW` and `$MESHY_REF`. It must be sourced in the **same command** that uses `$PY`.

## Meshy

1. Describe it in `tools/meshy/assets.py`: route, source picture (the first game's sprite), height in metres, triangles, one paragraph of plain description. No names, no gory words, nothing about the project.
2. `$PY tools/meshy/meshy.py concept <name>`: views are painted from the sprite. **Look at them** (`sheet.py`). Wrong concept, wrong model: fix the words now, it is the cheap moment.
3. `$PY tools/meshy/meshy.py model <name>`, then `rig <name>` for anything with limbs. `all <name...>` does what is still missing, side by side.
4. `$PY tools/meshy/intake.py <name>` turns the download into `assets/models/<name>.glb`.

| Route | Stages | Credits |
|---|---|---|
| hero, foe | three views, sculpt, rig | 47 |
| set, folk | one view, smart topology, rig | 29–32 |
| thing (one of six on a sheet) | shared sheet, smart topology | 16.5 |
| house | | 24 |
| beast on four legs | | 27 |

`meshy.py cost` prints what was spent on what. `ledger.json` is the memory of every paid task: it is written **before** waiting, a task in it is only ever waited on again, never re-bought.
If a create ends without an answer, find out what happened to it; do not send it again. Raw downloads stay out of git; they can be fetched again from the ledger.

## Budgets

| | Triangles | Textures | File |
|---|---|---|---|
| hero, armour set | 14–16k | 1024 | 1.5 MB |
| foe | 14–16k | 1024 | 1.8 MB |
| guardian | 26k | 1024 (2048 if it fills the screen) | 2.5 MB |
| hand-held | 5.3k | 512 | 0.25 MB |
| wall, statue, big prop | 3–6k | 1024 | 0.6 MB |

Three pictures each: colour, normal, and ORM (occlusion, roughness, metal), all WebP. `extras.lods` holds coarser index ranges.

## The body plan

Everyone on two legs has the same 47 bones, translation only, facing +Z, left is +X: `hips spine chest neck head jaw`, `arm fore hand fing tip` L/R, `thigh shin foot` L/R, and chains for cloth (`cp*` cloak, `tb*` tabard, `sk*` skirt).
Points to hang things on: `head chest back handL handR`. `intake.py` closes the hands into fists, cuts armour into six pieces with generous overlaps, and marks regions so `gibs.js` can take a body apart.

## Grafting

A recipe in `RECIPES`: parts, each `from` a finished model, with what to `keep`, how to size, turn, bend and paint it, and `wrap` bindings to hide the join. Joins are the art: a collar, a leather binding, a rivet ring. Never a bare intersection.
No two grafts may share both their head and their haft.

## Borrowing

Never as it is. `recipes.py` says what was taken and what was done; `finish.py` gives it our materials, `measure.py` and `tell.py` print what still gives it away.
The rule is in [`critics/BRIEF.md`](critics/BRIEF.md): if a critic can pick it out of a line-up, it is out. Children's bodies are never borrowed, in any state.

## Bodies from the Tripo Studio

`tools/tripo/`. The Studio gives a heavy, unrigged body with a skin of its own. The way into the game (raw files stay in `$TRIPO`, never in git):

1. `bake.py <name>`: Blender collapses it to our number of triangles, a new sheet is laid out, colour, roughness, metal and relief are carried over by rays. What is put into its hands or on its back (`things` in `bodies.py`, builders in `things.py`, or `take=` from a model we have) is baked with it.
2. `bodies.py`: the book. Joints in metres of the baked body, read off with `chart.py out.jpg <name> views=front,left,back,top raw=1` (a grid over the picture; `box=` for a detail). `kind`: `man` (47 bones), `quad`, `crawler`, `flyer`.
3. `into.py <name> --out <dir>`: skeleton, weights by heat through the flesh, bent straight, painted, far levels. Its keys: `limb` (what is leg, however close the cloth), `apart` (legs grown together are cut and closed), `chains` (hair, copes, lamps on bones of their own; name them in `hangs`), `stiff` (a shell bends nowhere), `twins` (a leg it came without is another one turned), `press` (what a beast need not show), `shape` (another outline from the same body), `plant` (four soles on one floor), `touch` (strokes of paint by hand: `touch.py` has the list), `'load:chest'` as the bone of a thing (it comes off when he falls).
4. Relief, packing, skeleton test as for every model, then the critics' sheets with `ring=1` (sixteen sides).

What goes wrong most: thighs drawn into each other (`limb`), a fist that does not close (`fist`), a long weapon through the body in one certain blow (another word in `foes.js` before another model), gold that glows, black without a drawing in it.

## The walking dead: many out of few

`tools/borrow/deadbook.py` is a book for `monsters.py` with its own knives: `off` (an arm, a leg, everything below the waist; the cut is painted with real flesh and gets a lid with a splinter of bone), `half` (a body that crawls), `old`, `flay`, `blood`, `land` (**`mould`**: thin, in the folds and hollows; moss all over looks like a uniform), `add` with `('grip', d)` (the thing sits in the fist, d metres from its end), `'big'` (only the largest piece of a prop) and `'load:chest'`. A variant (`V_`) takes another's body and must change outline, skin, what it carries **and** how it goes. No children, ever.

`legs()` in `monsters.py` hangs what lies below the crotch on the leg it lies on: rigs that were made automatically leave soles and calves on the hips, and then a stride draws the boots out long and the dead lie with their feet under the floor. Older bodies that still have a little of it: `v_heart_choir`, `v_root_monk`, `v_court_dance`, `v_sluice_warden`, `v_cistern_gaoler`, `bone_lamplighter`; build them anew when you next touch them.

**More knives of the same book** (31 December): `split` cuts the rags of a hem that hang on both legs at once (`1` below the knee, `1.3` up to the middle of the thigh); `lash` ropes, and with `silk=1` bands that lie on the skin; `('hang:A:4:neck', ...)` a thing on a chain of its own bones (`hngA1` ...), to be named in `hangs` of his moves; `load:chest` a thing that comes off when he falls; `on` paints a place (a ball, eyes, bones) in another stuff. Things that name somebody: `tools/blend/walking_dead.py` and `war_bands.py`, built by `tools/blend/quickplace.py`, kept in `tools/borrow/props`. Two more books use all of it: `bandbook.py` and `housebook.py`; a new family is a dictionary of recipes and one line at the end.

## Skeletons for animals

`tools/pets/bones.py` holds one short description per animal: where its joints are, in metres. `rig.py` turns it into bones and weights and writes them into the GLB; the mesh and its paint are not touched.

```bash
. tools/meshy/env.sh
$PY tools/pets/look.py beast_wolf out.png side,front                 # a ruler: flat views with a grid, to read joints off
$PY tools/pets/rig.py beast_wolf                                     # no name: all of them
$PY tools/pets/look.py beast_wolf out.png "" "" weights              # what each bone holds, by colour
$PY tools/pets/wings.py minion_guardian                              # wings that were bound to the arms get bones of their own
```

The body is cut into small cubes and each bone warms the flesh round it; heat goes through flesh and never through air, so a thigh does not pull the belly. Four bones to a point at most, smoothed. Loose things (straps, plates, small feathers) go whole with one bone.
Run it on a model that has no skeleton yet, or on one it made itself: it writes the bones anew each time.

## Skeletons for weapons

Every `w_*.glb` carries one (`tools/forge/bones.py`, a minute for all 151; `--check` writes nothing). It opens in Blender as an armature with the mesh bound to it (`pack.py --plain <model> <out.glb>` first).

- **`grip`** is the root: the middle of the leading fist, its y along the haft or blade. Where that is the game itself is asked (`tools/forge/grips.mjs`), so after a change of HILT, TURN or STOUT in `src/data/hands.js` run `bones.py` again. For what is not held in a fist it is the bar of a shield, the ring of a lantern, the strap of a scabbard, the underside of a book or an orb. **`tip`**, **`butt`** and **`grip2`** (the second fist) are marks and hold nothing.
- **What is stiff hangs on `grip`, all of it, and is drawn as a plain Mesh**: a phone pays nothing for the skeleton. The engine keeps the joints beside the model (`g.joints`, `g.marks`).
- **What moves in life has joints of its own** and is drawn as one SkinnedMesh: the table `MOVES` in `bones.py` (34 weapons: the six bows, the nunchaku, the censer, lanterns, ribbons, bells, chains, the pennant of the ochre lance). `src/anim/sway.js` swings them by their own weight; the bow is bent by `src/anim/bow.js`, the nunchaku by `chucks()` in `src/anim/arms.js`. A joint only ever turns: nothing is stretched or skewed.
- **Something new that hangs:** look at it from near (`bones.py --look out.png <name>`), write its place into `MOVES`, bind it, then film it: `node tools/review/sway.mjs out <name> does=stand,walk,run,swing1,halt`.
- **A tool that writes a weapon anew (`forge.py`, `held.py`, `graft.py`) leaves it without one**: `python tools/forge/bones.py <name>` afterwards. `node tools/tests/bones.mjs` says which is missing.

## Relief: after every model you build or repaint

`/opt/bl/venv/bin/python tools/forge/relief.py --add <names...>` (all of them: no names, a minute). It measures which way up the creases of the normal map are and turns the tangents that disagree, in the file itself
(`assets/models/relief.json`, the list the game once turned them by, holds only what another branch brings along unpacked). Without it a sculpted body shows its facets, black slits and ridges where creases should be: that was most of what looked janky in the foes. `--check` says which models still on the list have changed since. `bake.py` does it by itself. Pieces painted by `touch*.py` turn their own tangents.

## Packed: how a model lies on the disk

All of `assets/models` is packed (766 MB became 335; the geometry alone 450 to 70). A packed model is still a `.glb`: its JSON, its pictures bit for bit, and in place of the tables of points one small block (`VELSCOUR_pack`). `tools/forge/glb.py` writes
and reads it, `src/core/unpack.js` reads it in the game (in a helper, so no picture waits), `tools/glb.mjs` for the tests in node. Nothing moves by more than 0.1 mm on a body, 0.3 mm on a house, 0.015 mm on a weapon or a suit (the suits packed on the first day, all but the Paladin's, lie on the 0.1 mm of a body until they are next saved), a tenth of a dot on the sheet or
two degrees of a normal; which triangle belongs to which level, bone, region and weight stays exactly as it was. Before it is saved every model is unpacked and laid beside the old one; what is further off stays plain and says so.

- **New models are born packed**: `bake.py`, `forge.py`, `intake.py` and every tool that saves one end in `glb.write`. **Never open a model with `open(f, 'rb')`**: `from tools.forge import glb` and `glb.read(f)` gives a plain GLB of either kind.
- **What comes from another branch, unpacked, runs in the game as it is.** After a merge: where a model clashes take theirs, take their `relief.json` and `snips.json`, then `$PY tools/forge/pack.py --all` (it touches only what is not packed) and `--check`.
- For Blender or any other program: `$PY tools/forge/pack.py --plain <model> <out.glb>`.
- **The pictures of new models**: in a recipe `sheet=256 | 384 | 512 | 768 | 1024` and `press=(colour, creases, roughness)`; for a whole call `bake.py ... --sheet 512 --press 82,60,60`. 82, 60, 60 is the rule now: creases at 60 weigh half of what they do at 82, and side by side nobody can tell.

## The paint pass: lighter and sharper, as it is read

No model file is changed for this. `finer()` in `src/core/glb.js` goes once over the colour sheet of everybody who has bones (heroes in every suit, townspeople, keepers, foes, beasts) while the model is read: the dark and middle tones are lifted (`FINE.lift`, .92, a curve on the lightness: white stays white, a colour stays the colour it was; it was .84 until the evening of 29 December 2026, when the owner found everybody washed out), every dot is drawn a little crisper against its four neighbours (`FINE.sharp`), and the dots of the face more (`FINE.face`). `faceOf()` finds the face in the corners themselves: every triangle that hangs on the bone `head` and lies in the front half of it, drawn onto the sheet. Paint with holes cut into it (alpha under 255 anywhere) is left as it is. `?paint=0` in the address shows everybody as they lie on the disk.
- **Sharpening is no detail.** On a sheet that was shrunk to a quarter the face is sixty dots across, and sharpening it gave speckles. What gave the Paladin his face back was reading his own suit at its full 2048 (`Wardrobe.hero` in `src/game/body.js`; a phone reads 1024): before, every body was shrunk to 1024 or 512 before it was drawn, whatever lay on the disk. People of the town are read at 1024, 768 and 384 for high, mid and low (`src/live/folk.js`; it was 1024, 512, 256).
- The numbers were set by looking at faces from arm's length (`node tools/review/bench.mjs <out> paladin rows=front`). More than about .8 on the face draws noise; a lift under .8 washes out blood and gilding.
- `paint.py` and the bands in `docs/look/bands.json` measure what lies on the disk, not what this pass makes of it.

## Faces are not thinned

Phones, medium quality and every shadow draw a coarser figure. Thinned like a coat, a cheek becomes one flat triangle: the Ranger had a dark wedge from her eye to her chin, and a collar whose inside came through its outside. Near by she was sound; look at the level the phone draws.
`coarse.face` says what a face is: on the head, in front, from the throat to the hairline. It keeps every triangle it has.

- **A hero's suit** (`wholeLow`, `cutsLow`): `python tools/forge/coarse.py --head <suit>` makes the head alone again, out of the near one, and leaves the rest triangle for triangle. Face and collar stay whole, hair and hood may cost up to `more=1300`. What joins the new head to the old neck is closed with slivers; if it says that the rim does not meet, look there. It runs **last**, after `touch.py`, the rig and the hands. `coarse.py` without `--head` thins the whole figure and the face with it: run `--head` after it.
- **Everybody else** (`lods`): `intake.py` and `relod.py` leave the face out by themselves, whole in the first far level, half in the second.
- Then look: `node tools/review/bench.mjs <out> <hero> rows=front` shows the face four times, large, as a phone draws it.

## Looking

```bash
node tools/review/shot.js out.png "m=hymn_husk&yaws=20,200"          # one model; &clip=atk&t=.3 poses it, &view=clay takes its colour away
tools/review/sheets.sh outdir hymn_husk mourner                      # the critics' sheets
node tools/review/rack.js out.png "m=w_nail_mace,w_king_wand&cols=4" # weapons side by side
tools/review/wear.sh                                                 # armour on different bodies
```

## One skin that should be several: `tools/forge/part.sh <names...>`
A generated body is a single shell: boot fused with hem, calf with kilt, left leg with right. Bent, it stretches into webs and sails, and the shin thins to a stick. Run this **last** on every new body or suit (6 to 10 names at a time).
`webs.mjs` measures the tears in motion; `part.py grip` decides which one thing each point belongs to (looking out from the middle of the limb: the first skin you see is the leg, what lies behind it is cloth; below the knee a calf goes with the shin);
`part.py cut` opens what still spans two things, `mend.py` softens within one thing, `part.py crumbs` glues loose scraps to what they touch. The model's generator gets a star, and the material then shows the inside of a cut dark (`OPEN` in surface.js).
**Without touching the model:** `webs.mjs only=<suits> snip=1`, then the same with `low=1` for the far level (one process at a time, both write `assets/models/snips.json`). What ties a sleeve or a hand to a hip or a leg and tears by more than 6 cm in any deed is left out by the loader. No model file changes, nothing is lost, delete a line of the list and the scraps are back.
**Keep the rule narrow, and look.** Its first form also cut whatever stretched while a hero stood: 2,308 scraps on 147 suits, the torn area fell to a tenth, and nobody was pleased: the Totem Master had a black hole under the arm, Night Vigil a hem that flew by itself, Glacier Heart a gap in its fur. A scrap that stretches by ten centimetres inside a feather coat is a longer feather; nobody sees it. Now it is 169 on 17 suits; the first suits were painted and weighted anew since and need far fewer. (`snip=1` only ever adds: to start afresh, delete the suit's line first.) Every suit that gets a line is looked at **from behind**, with and without it: `judge.js <dir> <hero> suit=<suit> rows=stand,cam`. A model that is built anew loses its line; `style.mjs` says so.
`webs.mjs calm=1` measures only the twelve seconds of standing, which a player looks at longest.
Look at legs in the walk and the run afterwards. Uncut models are the only sound starting point: keep them, never cut twice. `PART_BLIND=1` leaves colour out of the vote.

## The last hand: paint, scars, and things only this one wears

`tools/forge/touch.py` with its recipes in `tools/forge/touchbook.py` finishes the twenty suits the heroes start in. It runs **after** `part.sh`, takes the painter's own sheet at full size (2048, from the raw model: `MESHY_RAW=<folder>`), and lays everything on by place on the body, never by place on the sheet: dye, dirt, scars, war paint, blood, glowing cracks and eyes. It may be run as often as one likes. `t.bolt(...)` puts one of our own shapes (`bolts.py`) on a joint: a crown, horns on a shoulder, a crow, a ring of moons. `--view <prefix>` draws each hero from the front, the back and close to the face: look at every one of them.

What the critics taught us, so that nobody learns it again:
- One big calm colour, one loud small one. A loud colour in more than two places is confetti on a phone.
- A mask ends where the cloth ends. A dye that fades out over a shoulder looks sprayed on.
- Beards, throats and buckles are not cloth. Look at them after every dye.
- A thing bolted on must grow out of something: horns out of a plate, a crow on a shoulder. What hovers is taken for a mistake.

`tools/forge/backs.py` gives every shield a back of its own (boards or hide, an iron band, a strap for the arm, a grip for the hand) and cuts the mirrored crest away. Once for each shield, on a shield that has none yet.
