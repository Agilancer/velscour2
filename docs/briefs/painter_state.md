# The painter's bench: what is cured, what is open, how to go on

Work: the points about **paint, faces and bolted-on parts** from round three (`docs/critics/round3/heroes_artist.md`, `heroes_techart.md`, `heroes_animator.md`) on the twenty suits the heroes start in, and nine of their weapons. How things are held, wrung wrists, cloth that flies up and blue-white shine on linings belong to the animation and the shader, not to this bench.
**No critic has seen this state.** Every score below is the painter's own, from enlarged pictures of the game renderer. The next step for the approval is a new round: `node tools/review/judge.js <outdir> <class>… clips=none`, then `docs/critics/BRIEF.md`.

## Hero by hero

| Hero (suit) | Cured | Own score | Still open |
|---|---|---|---|
| ninja (`ninja_shadow`) | red worn and with soft folds, no longer flat | 9 | |
| rogue (`rogue_nightblade`) | leather brown, only the scarf green, thin scar, grey slivers at the ear painted | 8.5 | |
| ranger (`ranger_poacher`) | horn yellow bone, straps and pouch brown leather, brass buckles, old rose in the lining, green duller, ear slivers | 8.5 | |
| dragon_knight (`…_scalesmith`) | bare sooty arms, brown leather, copper scales, wider tabard, ribbed horns and thorns in iron feet, line in the face gone; 1,440 triangles of bolts | 9 | the shield hides face and body in the front view (pose) |
| slime_lord (`…_runaway`) | broken crown of beaten old gold, sunk into the brow; 1,476 | 9 | teeth were done in the shader |
| arcane_sorcerer (`…_orrerykeeper`) | seven moons on rods from the shoulders, cut stone in a gold setting, violet and plum coat, brown leather; 1,488 | 9 | backs of the moons plain and dark; hair strands at the ears pale |
| death_knight (`…_honourguard`) + `w_frost_skull` | wolf skull solid old bone, horn thorns in rusty feet, thin broken cracks; 960 | 9 | armour is still among the darkest of the twenty (critic: pauldrons and shins two steps lighter) |
| dragoon (`…_cliffporter`) | wings with bone fingers, claws, veins, tears; leather harness; 1,436 | 8.5 | white lock is bright |
| carrion_witch (`…_crowwife`) | web between right sleeve and hip cut and re-weighted; feathered crow that sits; ash hair, throat, lips and cheeks; about 560; the crow has a rim of blue-black sheen | 8.5 | |
| boomerang_knight (`…_falconer`) | gold new-moon brooch on the scarf, clear of fist and boomerang; glove edges and fingers, ear slivers; 290 | 8.5 | |
| barbarian (`…_pitborn`) + `w_pit_axe` | fur with dark roots, yellow-grey tips, old blood; axe helve dark leather, wound grip, blood on the blade | 8.5 | |
| paladin (`…_pilgrim`) | slot in the mouth filled, real lips, beard over the edges, smooth jaw; blue cloth dull; 35 loose triangles gone | 8.5 | |
| monk (`…_mendicant`) | round skull (finer skin over the crown), stubble, six burns, scars, brows hair by hair; 504 | 9 | |
| bard (`…_tragedian`) | cloak dyed oxblood, dull, mud at the hem | 8.5 | one fold behind the left shoulder still lights up bright red |
| gunner (`…_powdermaster`) + `w_powder_pistol` | red a third darker, coat and trousers grey down to their hems (the brown used to begin at a ruler-straight line at 57 cm), belts, pouches and bandolier one calm brown leather, knuckles dull iron, no more drops of hair on the brow; pistol: lighter barrel, brass on the fittings, readable from the game camera | 8.5 | seen straight from in front the muzzle of the left pistol is still pale, though it is painted as soot: that light comes from the shader; plain grey under-panels show at the hip from the side |
| lancer (`…_gatewarden`) + `w_gate_shield` | soot on the scarf, brown wool seat, loose rags sewn on; shield: straight iron rim on the back, planks straight, band ends iron | 8.5 | a few small dark flakes between the thighs from behind; the seat is dark |
| totem_master (`…_carver`) + `w_mask_staff`, `w_mask_idol` | grey shards at the waist gone, bark strips and brown inside, chalky cheeks, all rough; staff: 113 strips end in splinters; idol: a lid of end grain, no longer a tube | 8.5 | the red band over the eyes glows a little (the critics approved it) |
| vampire (`…_communicant`) + `w_blood_rapier`, `w_silver_chalice` | legs readable, mud, dull lining, threads gone; rapier straight with a needle point, thicker guard; blood deep, dark at the rim, one wet light | 8.5 | |
| wizard (`…_cartographer`) + `w_map_tome` | skirt is a dark map with coasts and dirt, no pale shiny panels; the compass rose of the book glows faintly blue | 8.5 | |
| necromancer (`…_archivist`) | round crown, dull violet-black cloth, shard at the left cuff gone, rags sewn on | 8.5 | |

**All twenty** get `after(t)` from `touchbook.py` at the end of their recipe: near-black trousers and boots about a sixth lighter in the middle tones, hair slivers cut, loose rags sewn to the nearest cloth, specks dropped.

**File sizes** (KB, before round three -> now): paladin 2317 -> 2447, monk 2141 -> 2299, boomerang knight 2419 -> 2455, necromancer 2472 -> 2669; the rest within about 150. `t.quality = (colour, relief)` in a recipe sets the WebP quality; 66 is the lowest that still looked clean.

## How to run it, and in which order

```bash
cd <repo>; . tools/meshy/env.sh                                    # gives $PY and $MESHY_RAW
tools/forge/part.sh <suit>                                         # only for a NEW model, once, before everything else
$PY tools/forge/touch.py <suit>...                                 # suits;   always give names: without one it repaints all twenty
$PY tools/forge/touchthing.py <weapon>...                          # weapons; the nine names are in BOOK at its foot
$PY tools/forge/relief.py --add <every model just written>; $PY tools/forge/relief.py --check    # each time: it knows a file by its length
$PY tools/tests/skins.py; node tools/tests/syntax.mjs
```
To look first:
- `$PY tools/forge/touchlook.py map <suit> out.jpg raw|now 0,-45,45,0,200,8`: the body with a ruler in centimetres. `try` shows the recipe without writing the model; `loose` lists pieces that touch nothing.
- `NODE_PATH=$(npm root -g) node tools/forge/touchview.js out.jpg <class> front,back,face,bust,game`: the hero in the game renderer. Judge from this one.

| File | What is in it |
|---|---|
| `touchbook.py` | one recipe for each suit, `BOOK[suit](t)`; `after(t)` for all; `leather(t, mask, colour, blood, seed)` |
| `touch.py` | `Body`: the sheet spread over the body; reads, bakes and writes the .glb |
| `touchhand.py` | the hand tools: masks by place, cuts, wounds, moving points, welding, mounting; `torn` (webs between sleeve and hip), `sew` (hair slivers, loose rags), `crumbs` (specks that turn into threads when he moves) |
| `touchbolts.py` | bolted-on shapes and their paint, `swell` (rounder skin over a coarse part) |
| `touchthing.py` | the nine weapons; `shaped(f)` changes the form of a weapon once |

Limits: at most 1,500 triangles of bolts a hero; sheets stay 2048 (weapons 768); the size of a .glb stays near what it was.

## What may be run twice

**Safe, as long as the raw model is there:** `touch.py` and `touchthing.py`. Paint starts from the raw sheet; old bolts are taken off first (`extras.own` is the first bolted vertex); moved points go back to their old rows first (`extras.was`); the relief is turned once (`extras.relief = 1`) and the sheet shrunk once (`extras.room`).

**Not safe:**
- `touch.py` on a painted suit **without** the raw model would paint over paint. It now stops with a message; `TWICE=1` forces it. `touchthing.py` cannot start without the raw model.
- `part.sh` on a suit that was cut already. Never.
- Do not remove `extras.relief`: `src/core/glb.js` turns only files without it, and would turn the relief wrong.

**One way** (a second run does no harm, but only an older .glb from git brings it back): splinters dropped by `shed`, webs cut and re-weighted by `torn` (carrion witch, totem master, necromancer), what `sew` and `crumbs` cut or re-weighted (all twenty), the new form of a weapon (`extras.shape = 1`: rapier, shield, staff, idol), the turned relief, the shrunk sheet. To try other numbers in one of these, put the older .glb back first.

The back of the gate shield has no raw sheet: `touchthing.py` keeps the lower fifth of its sheet as it is in the .glb, so each run packs that part once more. Do not run it for fun. (Tried on 26 December: a second run of the seven new ones moved no point and left the colour as it was; the roughness sheet drifts by about half a hundredth.)

## Where the untouched sources are

- Suits: `$MESHY_RAW/<suit>/rig2.glb`. Weapons: `$MESHY_RAW/<weapon>/model.glb`. This folder is **not in the repo**; without the variable the tools look where `tools/meshy/env.sh` points.
- On a new machine: `python3 tools/meshy/meshy.py fetch <names>` is written to bring both back by the task ids in the ledger. The painter has not tried it.
- If that fails: commit `d62df2a` holds the suits before any of this paint, with a sheet of 1024 (checked on the ninja and the dragoon): `git show d62df2a:assets/models/<suit>.glb`. Put it in place and run `touch.py` **once**. The result is softer, and whatever was changed in the skin after that commit is lost.
- The state before this round's paint is in git too: `git log -- assets/models/<suit>.glb`.

## Learned the hard way
- Never dye by a mask that fades: end it at the seam (`t.cut`), and look at beard, throat and buckles after every dye.
- Read places off the ruler picture; do not guess them.
- The parts (`t.on('boots')`, `t.on('legs')`) are cut at a flat plane and bone weights end just as straight. A dye that follows them leaves a ruler line across the cloth: let the colour of the raw sheet draw the border (`t.sat0`), as in the gunner's recipe.
- Creases, brows and stubble need about half the strength that looks right on the sheet.
- Look in the game renderer near and far: a thing that is right near by can be a black hole from the game camera (crow, pistols).
