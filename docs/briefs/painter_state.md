# The painter's bench: what is cured, what is open, how to go on

Work: the points about **paint, mesh and bolted-on parts** from round three and then round four (`docs/critics/round4/heroes_artist.md`, `heroes_techart.md`) on the twenty suits the heroes start in and on their weapons, and the owner's word that a round brooch has to be round. How things are held, death frames and how light falls on them belong to the animation and the shader, not to this bench.
**No critic has seen this state.** Every score below is the painter's own, from enlarged pictures of the game renderer. The next step for the approval is a new round: `node tools/review/judge.js <outdir> <class>… clips=none`, then `docs/critics/BRIEF.md`.

**27 December 2026, after round five** (artist and technical lead 19 of 20 each): the two that were sent back are cured and approved since (round 12, 8 each: [Bard](../critics/round12/paint_bard.md), [Monk](../critics/round12/paint_monk.md)): **the Bard's brooch is one whole disc** (`clasp`), **the Monk's dust no longer lies in spots** (his face still looks a little blotchy from very near: look there first). Round brooches and smaller things were put right on the Ranger, the Lancer, the Dragoon, the Wizard, the Witch, the Arcane Sorcerer, the Boomerang Knight and the Dragon Knight. What the two critics would still like is in their verdicts.
**Ten foes of the first land have new paint** by [`foes_paint.md`](foes_paint.md) (recipes in `tools/forge/foebook.py`, laid on by `foepaint.py`, looked at with `foelook.py`): Bell Acolyte, Black Tongue, Cantilever Hand, Hymn Husk, Inward Crown, Lintel God, Mandible Chanter, Mourner, Wax Priest, Wicker Porter. Calm grounds, blood with a cause, faces one finds from above. No critic yet. The other twelve of the first 22 wait: Gallows Road and Weeping Orchard.

## Hero by hero, after round four

| Hero (suit) | Cured since round four | Own score | Still open |
|---|---|---|---|
| paladin (`…_pilgrim`) | white ticks at nose and brow gone, curls go on over the crown, buckles round, chin and beard turn with the head | 8.5 | the ring that lies under his belt still has corners |
| ranger (`ranger_poacher`) | green cloak rough and worn, dark flakes in the rose lining gone, round clasps | 8.5 | sleeve and cloak still pull a little when the arm is straight up (about 210 cm²) |
| wizard (`…_cartographer`) | pouches end at their seam, darks of the skirt lifted, wheel clasp round with a star of eight points | 8.5 | relief .28, a hair over its kind |
| necromancer (`…_archivist`) + `w_skull_orb` | brooch and belt clasp are cast wheels, round, eight spokes; violet a third quieter; bone of the lamp darker; sleeve no longer fused to the skirt, so no black ribbon when he casts | 9 | |
| barbarian (`…_pitborn`) | fur in two tones with dark roots, war paint smeared by hand, brown straps, round star buckle, dark inside the collar | 8.5 | single red threads of the fringe are still thin; relief .28 |
| dragoon (`…_cliffporter`) + `w_cliff_spear`, `w_cliff_buckler` | blind eye that is meant, lock grey no longer, hair dull, clasps round, spear and shield no longer flash | 8.5 | stairs along the wing edge are softer, not gone: that is the cut-out mask, a point for the shader; measures as chalky, .95 |
| totem_master (`…_carver`) + `w_mask_staff`, `w_mask_idol` | streaks under the right elbow, fur and straw dull, brown straps | 8.5 | side feathers keep a trace of violet; the feather tuft of the pole is not done; the mantle pulls when both arms go up (about 380 cm²) |
| death_knight (`…_honourguard`) + `w_executioner` | shoulder wheels have eight real spokes (they had SIX painted ones), belt clasp round, steel two steps lighter with bright edges only where something rubs, under 26,000 triangles | 8.5 | measures as chalky, .95 |
| arcane_sorcerer (`…_orrerykeeper`) | moons have backs of beaten bronze, wine red and plum inside the tails, coat from violet to wine red, clasp round | 9 | |
| carrion_witch (`…_crowwife`) | grey strands in black feathers without blue edges, old violet, round brooches, dark flakes behind the knee | 8.5 | **28,021 triangles**, 26,000 is the most (she had about 27,500 before; the brooches cost 500). Nothing was taken from hair or hem; left cuff pulls a little when raised; chalky .94, relief .27 |
| bard (`…_tragedian`) + `w_road_lute` | cloak hangs in folds again, oxblood, dirty at the hem; ribs on the back of the lute, bone edge; round brooches | 8.5 | the cloak pulls beside the right arm when it goes up (about 600 cm², cloth and not thread) |
| slime_lord (`…_runaway`) + `w_slime_jar` | crown of the skull deep blue under the slime, band brighter; the slime fills the jar; violet of a coat that was slept in | 8.5 | |
| boomerang_knight (`…_falconer`) + `w_copper_rang` | teal worn, linen dirty, hair without white scratches, cheek clean, brooch round | 8.5 | |
| lancer (`…_gatewarden`) + `w_gate_shield` | scarf wound of clean folds, dirt brown and only in the folds, dark throat, brown seat, round clasps | 8.5 | dark shreds of the mail hem show between the legs in the deep lunge; shield has 9,505 triangles, 8,000 is the most (an old fault) |
| dragon_knight (`…_scalesmith`) + `w_dragon_sword`, `w_scale_shield` | skirt dark red to black at the tips, trousers brown wool, sword is steel with ground edges, scales no longer flash lilac | 8.5 | volume of the skirt not reduced; the two leather bands inside the shield are still thin, the critic wants them 5 cm wide where arm and fist go through |
| gunner (`…_powdermaster`) | hair dull, paint ends at the pouches, trousers browner and darker, goggles round | 8.5 | |
| monk (`…_mendicant`) + `w_lotus_staff` | sweat and road dust on the saffron, brown inside the skirt instead of a black hole, tarnish deep in the lotus | 8.5 | beads still show corners near by; measures as chalky, .94 |
| rogue (`rogue_nightblade`) + `w_black_dagger` | eyes, hair dull, boots end at the cuff, pouch at its seam; daggers are broad leaves with one bright edge | 8.5 | |
| ninja (`ninja_shadow`) + `w_night_katana` | trousers dull and grey, red worn, dark throat behind the scarf, blade is plain steel | 9 | measures as chalky, .95 |
| vampire (`…_communicant`) + `w_blood_rapier`, `w_silver_chalice` | red quieter, hem dirty, spurs, no strands under the ear; rapier straight to the point, thicker bars joined to the hilt | 8.5 | the blood in the chalice measures as too loud, .95; it is meant as the one loud spot |

**All twenty** get `after(t)` from `touchbook.py` at the end of their recipe: round clasps (`ROUND`), chin and jaw with the head bone (`skull`), hair slivers and loose rags sewn, splinters dropped, dull hair.

**The six-pointed star:** only the wheels of the Death Knight had six spokes; they have eight now. The stars of wizard, barbarian and the sorcerer's wand have eight points. The Death Knight's belt clasp shows an hourglass, two triangles that meet at a point and do not cross; it stays.

**File sizes** (KB, before round four -> now): necromancer 2669 -> 2754, carrion witch 3017 -> 3091, paladin 2447 -> 2496; the rest within about 50 either way.

## How to run it, and in which order

```bash
cd <repo>; . tools/meshy/env.sh                                    # gives $PY and $MESHY_RAW
tools/forge/part.sh <suit>                                         # only for a NEW model, once, before everything else
$PY tools/forge/touch.py <suit>...                                 # suits;   always give names: without one it repaints all twenty
$PY tools/forge/touchthing.py <weapon>...                          # weapons; the twenty-one names are in BOOK at its foot
$PY tools/forge/relief.py --add <every model just written>; $PY tools/forge/relief.py --check    # each time: it knows a file by its length
$PY tools/tests/skins.py; node tools/tests/syntax.mjs
```
To look first:
- `$PY tools/forge/touchlook.py map <suit> out.jpg raw|now 0,-45,45,0,200,8`: the body with a ruler in centimetres. `try` shows the recipe without writing the model; `loose` lists pieces that touch nothing.
- `NODE_PATH=$(npm root -g) node tools/forge/touchview.js out.jpg <class> front,back,face,bust,game,bust@cast:.45`: the hero in the game renderer, `@deed:share` in the middle of a blow. Judge from this one: metal and dark cloth come out much darker there than in touchlook.
- `touchlook.py pair` lays old beside new; `POSE=look|look2|nod` turns the head, so that a chin that stays behind is seen.

| File | What is in it |
|---|---|
| `touchbook.py` | one recipe for each suit, `BOOK[suit](t)`; `after(t)` for all; `leather(t, mask, colour, blood, seed)`; `used` (cloth that has been worn: quieter, dirty at the hem), `spotless`, `plain`, `smeared`, `wound_`, `dull` |
| `touch.py` | `Body`: the sheet spread over the body; reads, bakes and writes the .glb |
| `touchhand.py` | the hand tools: masks by place, cuts, wounds, moving points, welding, mounting; `torn` (webs between sleeve and hip), `sew` (hair slivers, loose rags), `crumbs` (specks that turn into threads when he moves), `adrift` (splinters and rags that part from the body in deep poses), `apart` (a sleeve fused to the skirt), `skull` (chin, jaw and beard with the head bone; `t.chin`, `t.stay` for exceptions) |
| `touchbolts.py` | bolted-on shapes and their paint, `swell` (rounder skin over a coarse part), `clasp` (a round thing that is round: the old lump sinks, a disc of 24 or 28 corners carries its paint or becomes a wheel of eight spokes; places in `ROUND` of `touchbook.py`) |
| `touchthing.py` | twenty-one weapons; `tarnish` (one metal on both sides), `grow` (adds a shape: the slime in the jar), `UP` (a dark weapon as a whole a step lighter); `shaped(f)` changes the form of a weapon once |

Limits: about 1,500 triangles of bolts a hero (dragoon, arcane sorcerer, dragon knight and death knight have 1,800 to 2,080) and 26,000 for the whole suit; sheets stay 2048 (weapons 768); the size of a .glb stays near what it was.

## What may be run twice

**Safe, as long as the raw model is there:** `touch.py` and `touchthing.py`. Paint starts from the raw sheet; old bolts are taken off first (`extras.own` is the first bolted vertex); moved points go back to their old rows first (`extras.was`); the relief is turned once (`extras.relief = 1`) and the sheet shrunk once (`extras.room`).

**Not safe:**
- `touch.py` on a painted suit **without** the raw model would paint over paint. It now stops with a message; `TWICE=1` forces it. `touchthing.py` cannot start without the raw model.
- `part.sh` on a suit that was cut already. Never.
- Do not remove `extras.relief`: `src/core/glb.js` turns only files without it, and would turn the relief wrong.

**One way** (a second run does no harm, but only an older .glb from git brings it back): splinters dropped by `shed`, webs cut and re-weighted by `torn` (carrion witch, totem master, necromancer), what `sew`, `crumbs`, `adrift`, `apart` and `skull` cut or re-weighted (all twenty), the new form of a weapon (`extras.shape = 1`: rapier, shield, staff, idol, daggers, jar), the turned relief, the shrunk sheet. To try other numbers in one of these, put the older .glb back first.

The back of the gate shield has no raw sheet: `touchthing.py` keeps the lower fifth of its sheet as it is in the .glb, so each run packs that part once more. Do not run it for fun. (Tried on 26 December: a second run of the seven new ones moved no point and left the colour as it was; the roughness sheet drifts by about half a hundredth.)

## Where the untouched sources are

- Suits: `$MESHY_RAW/<suit>/rig2.glb`. Weapons: `$MESHY_RAW/<weapon>/model.glb`. This folder is **not in the repo**; without the variable the tools look where `tools/meshy/env.sh` points.
- On a new machine: `python3 tools/meshy/meshy.py fetch <names>` brings both back by the task ids in the ledger (tried on weapons: it works).
- If that fails: commit `d62df2a` holds the suits before any of this paint, with a sheet of 1024 (checked on the ninja and the dragoon): `git show d62df2a:assets/models/<suit>.glb`. Put it in place and run `touch.py` **once**. The result is softer, and whatever was changed in the skin after that commit is lost.
- The state before this round's paint is in git too: `git log -- assets/models/<suit>.glb`.

## Learned the hard way
- Run one `touch.py` at a time: each takes gigabytes. A small script that only looks at a body sets `touch.Body.dry = True` first, or it saves what it was only asked to try.
- After the length of a file has changed `relief.py --add` is due at once, or its creases are lit inside out.
- Never dye by a mask that fades: end it at the seam (`t.cut`), and look at beard, throat and buckles after every dye.
- Read places off the ruler picture; do not guess them.
- The parts (`t.on('boots')`, `t.on('legs')`) are cut at a flat plane and bone weights end just as straight. A dye that follows them leaves a ruler line across the cloth: let the colour of the raw sheet draw the border (`t.sat0`), as in the gunner's recipe.
- Creases, brows and stubble need about half the strength that looks right on the sheet.
- Look in the game renderer near and far: a thing that is right near by can be a black hole from the game camera (crow, pistols).
