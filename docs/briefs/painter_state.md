# The painter's bench: what is cured, what is open, how to go on

Work: the points about **paint, faces and bolted-on parts** from round three (`docs/critics/round3/heroes_artist.md`, `heroes_techart.md`, `heroes_animator.md`) on the twenty suits the heroes start in, and three weapons. How things are held, wrung wrists, cloth that flies up and blue-white shine on linings belong to the animation and the shader, not to this bench.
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
| death_knight (`…_honourguard`) + `w_frost_skull` | wolf skull solid old bone, horn thorns in rusty feet, thin broken cracks; 960 | 9 | armour is still the darkest of the twenty (critic: pauldrons and shins two steps lighter) |
| dragoon (`…_cliffporter`) | wings with bone fingers, claws, veins, tears; leather harness; 1,436 | 8.5 | white lock is bright |
| carrion_witch (`…_crowwife`) | web between right sleeve and hip cut and re-weighted; feathered crow that sits; ash hair, throat, lips and cheeks; about 560 | 8.5 | the crow is very dark in low light |
| boomerang_knight (`…_falconer`) | gold new-moon brooch, glove edges and fingers, ear slivers; 290 | 8.5 | in the standing pose the boomerang and the fist cover the brooch from in front |
| barbarian (`…_pitborn`) + `w_pit_axe` | fur with dark roots, yellow-grey tips, old blood; axe helve dark leather, wound grip, blood on the blade | 8.5 | |
| paladin (`…_pilgrim`) | slot in the mouth filled, real lips, beard over the edges, smooth jaw; blue cloth dull; 35 loose triangles gone | 8.5 | |
| monk (`…_mendicant`) | round skull (finer skin over the crown), stubble, six burns, scars, brows hair by hair; 504 | 9 | |
| bard (`…_tragedian`) | cloak dyed oxblood, dull, mud at the hem | 8.5 | one fold behind the left shoulder still lights up bright red |
| gunner (`…_powdermaster`) + `w_powder_pistol` | red a third darker, pouches and belts brown leather, knuckles dull; pistol: steel barrel, brass only on fittings, soot | 8 | drops of hair on the forehead; belts and pouches still blotchy near by; knuckles still catch four lights; muzzle of the left pistol shines blue-white; pistols read nearly black at a distance |
| lancer (`…_gatewarden`), totem_master (`…_carver`), vampire (`…_communicant`), wizard (`…_cartographer`), necromancer (`…_archivist`) | **nothing: not touched in this round** | – | see below |

### Open, not begun
- **lancer:** tail behind is one plain grey sheet (ochre, dirt, torn hem); scarf too clean; shield: wavy black outline on the back, bright squares where the bands cross the rim; inner thighs end below the skirt with daylight.
- **totem_master:** bare grey-white piece of the cape under the right elbow (bark strips, brown inside); two flat planks over the carved faces of the pole; white cheek paint glows; small totem is an open tube from above.
- **vampire:** legs plain dark tubes (silver thorn, mud); coat lining (black-red, roughness .9); rapier point bent like a hook; threads hang loose under the guard.
- **wizard:** skirt panels large, plain, pale and shiny: carry map lines and dirt over them, roughness .85, a third darker.
- **necromancer:** outline of the bald crown is a polygon: `TB.swell` as in the monk's recipe; inside of the coat tail (black-violet, roughness .9); long black blade on the left cuff.
- **All twenty:** trousers and boots about 15% lighter where they are nearly black. Not begun. Idea: one function `after(t)` in `touchbook.py`, called in `touch.py` after the recipe.

## How to run it, and in which order

```bash
cd <repo>; . tools/meshy/env.sh                                    # gives $PY and $MESHY_RAW
tools/forge/part.sh <suit>                                         # only for a NEW model, once, before everything else
$PY tools/forge/touch.py <suit>...                                 # suits;   always give names: without one it repaints all twenty
$PY tools/forge/touchthing.py w_frost_skull w_pit_axe w_powder_pistol   # weapons
$PY tools/forge/relief.py --add <every model just written>; $PY tools/forge/relief.py --check    # each time: it knows a file by its length
$PY tools/tests/skins.py; node tools/tests/syntax.mjs
```
To look first:
- `$PY tools/forge/touchlook.py map <suit> out.jpg raw|now 0,-45,45,0,200,8`: the body with a ruler in centimetres. `try` shows the recipe without writing the model; `loose` lists pieces that touch nothing.
- `NODE_PATH=$(npm root -g) node tools/forge/touchview.js out.jpg <class> front,back,face,bust,game`: the hero in the game renderer. Judge from this one.

| File | What is in it |
|---|---|
| `touchbook.py` | one recipe for each suit, `BOOK[suit](t)` |
| `touch.py` | `Body`: the sheet spread over the body; reads, bakes and writes the .glb |
| `touchhand.py` | the hand tools: masks by place, cuts, wounds, moving points, welding, mounting |
| `touchbolts.py` | bolted-on shapes and their paint, `swell` (rounder skin over a coarse part) |
| `touchthing.py` | the three weapons |

Limits: at most 1,500 triangles of bolts a hero; sheets stay 2048 (weapons 768); the size of a .glb stays near what it was.

## What may be run twice

**Safe, as long as the raw model is there:** `touch.py` and `touchthing.py`. Paint starts from the raw sheet; old bolts are taken off first (`extras.own` is the first bolted vertex); moved points go back to their old rows first (`extras.was`); the relief is turned once (`extras.relief = 1`) and the sheet shrunk once (`extras.room`).

**Not safe:**
- `touch.py` on a painted suit **without** the raw model would paint over paint. It now stops with a message; `TWICE=1` forces it. `touchthing.py` cannot start without the raw model.
- `part.sh` on a suit that was cut already. Never.
- Do not remove `extras.relief`: `src/core/glb.js` turns only files without it, and would turn the relief wrong.

**One way** (a second run does no harm, but only an older .glb from git brings it back): splinters dropped by `shed`, the web cut and re-weighted by `torn` (carrion witch), the turned relief, the shrunk sheet.

## Where the untouched sources are

- Suits: `$MESHY_RAW/<suit>/rig2.glb`. Weapons: `$MESHY_RAW/<weapon>/model.glb`. This folder is **not in the repo**; without the variable the tools look where `tools/meshy/env.sh` points.
- On a new machine: `python3 tools/meshy/meshy.py fetch <names>` is written to bring both back by the task ids in the ledger. The painter has not tried it.
- If that fails: commit `d62df2a` holds the suits before any of this paint, with a sheet of 1024 (checked on the ninja and the dragoon): `git show d62df2a:assets/models/<suit>.glb`. Put it in place and run `touch.py` **once**. The result is softer, and whatever was changed in the skin after that commit is lost.
- The state before this round's paint is in git too: `git log -- assets/models/<suit>.glb`.

## Learned the hard way
- Never dye by a mask that fades: end it at the seam (`t.cut`), and look at beard, throat and buckles after every dye.
- Read places off the ruler picture; do not guess them.
- Creases, brows and stubble need about half the strength that looks right on the sheet.
- Look in the game renderer near and far: a thing that is right near by can be a black hole from the game camera (crow, pistols).
