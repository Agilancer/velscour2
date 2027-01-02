# Every enemy before the three critics: where the job stands

The running page of one job. Whoever goes on with it reads this first and writes here **after every round**. Last written: 31 December 2026.

## What the owner asked for

"Read all handoffs about enemy models. Make sure to go through and use critics on all the enemies. Make sure they have all the proper animations they need, and make sure they look like top notch videogame characters, but also look like they're all made FOR this game. Use BlenderMCP and Kiln."

## The count

`node tools/review/foestock.mjs` (new, no browser, two minutes): **569 enemies, 7,651 moves**. 31 of them are the two crews (`uc_`, `ap_`) and the six great lords, who have a show of their own and are not on the sheets yet.

| | How many |
|---|---|
| Approved by all three before this job (new bodies, rounds 34 to 48, [MONSTERS.md](MONSTERS.md)) | 71 |
| Approved by all three in this job (rounds 53 to 55) | 23 |
| Sent back in this job (53 to 56) | 35, of them 22 cured since in whole or in part and **not seen again by a critic** |
| Not shown to a critic in this job | about 410 on sheets, 31 without sheets |

**How the whole lot looks** (all 538 gone over in small pictures by the author, 31 December): the Vale, the Forge, the Frozen Ossuary, the Express, the Throne, the bodies from the Studio, the dead, the bands, the household and the watch look like one game. The weak group were the 220 bodies that `quickbody.py` and `quickbeast.py` made for the quick lands; see "Root causes".

## The owner's order: the Barracks out of the wrong century

The owner, 31 December 2026, on seeing the Abandoned Barracks: **"Make those guys not look like military soldiers from eras that don't belong to this game..."** Tailcoats, shakos, cocked hats, white breeches, epaulettes, cross belts, bayonets and a field gun had made them Napoleonic. All eleven are dressed anew since (bodies, skeletons, moves, deeds and the reach of their weapons are as they were), and so are the land's things.

| Who | Now |
|---|---|
| rank_and_file | kettle hat, mail hood and shirt, torn slate tabard over a quilted coat, one plate shoulder, rags round the shins, the garrison's shield (XVII) on his back; a boar spear of the musket's length |
| quiver_deserter | quilted coat hacked open, goose feathers with three vanes each, the iron he was to stand in on his ankle |
| pike_mutineer | quilted coat inside out, an iron cap knocked askew |
| belly_drummer | madder hood and short cape, drum in hoops of ash |
| welded_bullies | one in mail, one in a quilted coat, in the same plate; iron cap with a nose bar; rags for boots |
| field_surgeon | leather jerkin, spectacles on a ribbon |
| gun_crew | a bombard of hooped iron; the gunner in mail and iron cap |
| sewn_lancer | mail, plate shoulders, a helm drawn up to a point; slate horse cloth |
| colour_sergeant, called Pole-Spined Bannerman | mail, plate, pointed helm with feathers, falchion; leaden seals nailed on where medals were |
| last_grenadier, called Last Fire Pot | leather hood with slow match wound round it; clay pots of pitch under the skin |
| last_trumpeter | a helm with nine spearheads driven through its rim: a crown, if one likes; mail, plates, black cape |

Where it is written: **`tools/blend/barr_arms.py`** is the wardrobe (kettle, skullcap, coif, mantle, tabard, skirt, belt, spaulder, bracer, greave, wound_legs, spear, shield: take them for any garrison of this world); `tools/blend/mailcloth.py` paints two cloths that were missing (mail, quilting). Numbers are cut in Roman strokes everywhere in the land (`ROMAN` in `barracks.py`).

**Three traps.** Cloudy cloth on hose reads as camouflage and makes a soldier of the wrong war all over again: hose is woven (`linen_c`). A dark brim over a dark coat is a cowboy: the gunner has an iron cap. The sister games' pictures are needed to bake (`SISTERS=<folder>` with `bm/assets/game/tex` and `velscourtactics/assets/tex`).

Verdicts of rounds 18 and 57 on these eleven are void: they judged other clothes.

## Moves: what every enemy has

Every body on the sheets has a stand, a walk, a hurt from four sides, a rise and at least one fall. What `foestock.mjs` still names:

- **Cured here:** 17 bodies that roll or ooze had one fall only. `roller` and `blob` in `src/anim/quickbeasts.js` have a second one now (`dieF`: the wheel runs on and rings down like a coin, the ball leaps once more and bursts, the heap rears up and pours out ahead). Looked at on the Rat King, the Snail and the Leaf Drift; the wheel's was not looked at.
- **Cured here:** the Needle Knight (`v_teeth_knight`) could not be built without a browser: the fist code in `src/anim/own_foes.js` read a finger it does not have.
- **Open:** the God Under the Lintel has one fall (a guardian's death is one event: by the guide). Seven lair bosses (`lair_boot`, `lair_mire`, `lair_legs`, `lair_quiet`, `lair_bride`, `lair_krag`, `lair_kald`) have one blow as a clip, and three of them no rise; their fights are written in `src/lands/lairs/`. Nobody has looked whether that is enough.
- **Open, from the animator (round 54):** four of Crowfield have one plain blow beside their deed (`sheaf_binder`, `crow_coat`, `plough_ghoul`, `straw_hound`). The sheets show no row for standing still; `judge.js` needs one before anybody can say the stand is good.

## The rounds of this job

Verdicts word for word in `docs/critics/round<N>/`.

| Round | Who | Approved by all three | Sent back |
|---|---|---|---|
| 53 | Ruined Temple, Gallows Road (16), third look | hymn_husk, bell_acolyte, black_tongue, mandible_chanter, mourner, wicker_porter, cantilever_hand, inward_crown, lintel_god, red_bailiff, third_pallbearer | wax_priest (artist 7.5: lining of the cope), hookjaw (artist 6.5), flayed_watchman (artist 6.5, technical 7), rope_piper (artist 7), hook_pallbearer (artist 6.5): all paint |
| 54 | Crowfield (13), first look | straw_groom, hired_man, sheaf_binder, crow_coat, breaking_wheel, turnip_jack, plough_ghoul | walking_rick (all three: thatch one loud gold; `smother` gets up in .31 s), rook_nurse (animator 7, technical 7.5: walk and run are one sliding picture), straw_bride (artist 7.5: the train is a flat card; animator 7.5: `dieF`), straw_parson (animator 7.5: `dieB`, the crozier wanders), straw_hound (artist 7.5: fire is solid blades), gleaner (artist 7.5: one face of each blade flat blue) |

| 55 | Drownmill, Weeping Orchard (15) | mill_ghast, mill_sackman, mill_sieve, mill_loaf, mill_miller | mill_eel (blue line on the flanks, shine), mill_flathand (`millslap`), mill_sluicer (gate through the body), mill_stoneneck (stone through the body), graft_man (artist), root_crawler (all three), thorn_midwife, pruner (artist), press_brute (artist, animator), orchard_skin (all three) |
| 56 | Thornwood Barrow, Forsaken Wilds (14): artist and animator only, **the technical lead has not been asked** | none yet | the artist approves briar_knight and moor_wolf; the animator nobody, mostly for the corpses that sat up |

**Cured after the verdict, seen by the author, not by a critic:**

| Who | What |
|---|---|
| flayed_watchman, hookjaw, hook_pallbearer, rope_piper | painted anew (`foebook.py`) |
| graft_man, root_crawler, thorn_midwife, pruner, press_brute, orchard_skin | out of their camouflage (`foebook_orchard.py`). Paint only: the Graft-Man's plant, the Crawler's torn back and the guardian's torn knee are still there |
| barrow_wight, thorn_hound, cup_bearer, veil_maid, thicket_man, barrow_bridegroom, den_mother | painted anew (`foebook_barrow.py`) |
| walking_rick, gleaner, straw_bride, mill_eel | the loud places the critics named, nothing else (`foebook_fields.py`) |
| rook_nurse, walking_rick, straw_bride, straw_parson | walk and run of her own; `smother`; the falls (`src/lands/crowfield/motion.js`). Hired Man, Binder, Crow Coat, Ghoul, Nurse and Gleaner share the torn recording `dead/dying`: the words `untorn` and `fore` would cure them too |
| goblin_drummer, goblin_sapper, kobold_digger, lost_pilgrim | fists closed round what they hold; Sapper and Digger walk forwards (they had a sidestep for a walk); the Pilgrim sweeps his staff instead of kicking |
| everybody on two legs | the corpse lies, see below |

**Open from these rounds:** wax_priest (the inside of the cope: a single sheet, drawn black by its own shadow; the cure is in `OPEN` of `src/render/surface.js` and `src/render/gpu/surface.js`, not in the paint) · straw_hound's fire · old_tuskfather's three hunters · cup_bearer's tipped cup, veil_maid's stiff arm and hem, briar_knight's stone in `atk`, thicket_man's two deeds that look alike, den_mother's `hunt`, barrow_wight's `bind` (all in `round56/vale3_animator.md`) · moor_wolf and old_tuskfather need a sheet with their attacks (`clips=`).

**The next rounds** (the plan, twenty bodies at most, in the order of the road): 55 Drownmill and the Weeping Orchard; 56 Thornwood Barrow and the Forsaken Wilds; 57 Bellfounder's Yard and the Charnel Vaults (through already, five critics, everybody approved: the Abandoned Barracks, rounds 58 to 64; the Sealed Sanctuary, [round 76](critics/round76/STATE.md)); then the rest of the Vale, the Dark Forest, the Fen, the Sands, the Seas, the Deep, and last the cured ones of [MONSTERS.md](MONSTERS.md) (its rounds 49 to 52 were never held; they keep their place in this list under new numbers).

## Root causes found and cured (worth more than any single body)

- **The dead sat up.** A corpse was held up by whatever stuck out furthest behind its breast: thorns, spears, twigs, a pole. Measured before: 113 of 378 enemies on two legs ended a fall steeper than 20 degrees, 128 falls steeper than 45. Cured in `limp()` of `src/anim/foes_rig.js`; now 20 of 438 enemies, 37 of 2,469 falls. `node tools/tests/rests.mjs part=1/4` tells who. What is left carries something big (cope_bearer, hung_clapper, field_surgeon) and has not been looked at. Whoever really is thick there says so with `flat:`.
- **Neon cloth and the same black trousers on 220 bodies.** `tools/forge/quiet.py` brings them under the paint's rules in place, no Blender needed: each dye is as deep as old cloth of its hue, skin and eyes are left alone, trousers and boots have colours of their own, folds, mud at the hem. May be run as often as one likes; it always starts from the old paint. **What paint cannot cure there:** square shoulders and faceted shapes (`quickbody.py`). No critic has seen them yet.
- **Moss as camouflage and sprayed red** on the Orchard and the Barrow: one ground a stuff, moss under a sixth, one wound. Look for the same in every land not yet judged.

## Found on the way

- **Three ghosts were built at a fifth of their size.** `high` in a ghost's recipe is a share of its height, not how high it floats: `v_keel_wraith` (0.19 m, the Deck Wraith of HANDOFF 11), `v_snake_dancer` (0.41 m), `v_khep_courtier` (0.40 m). The three recipes are put right and the bodies built anew: 1.58, 1.66 and 2.02 m.

## This machine (Windows, the owner's PC)

- Node finds Playwright with `export NODE_PATH="C:/Users/agila/AppData/Roaming/npm/node_modules"`.
- Python for the forge: `export PY=/c/Users/agila/velscour_py/Scripts/python.exe TMPDIR="C:/Users/agila/AppData/Local/Temp"` (a venv the owner allowed on 31 December: pillow, scipy, numpy, numba, scikit-image, xatlas, fast-simplification, networkx).
- **`meshoptimizer` cannot be installed here** (no ready-built file for Windows, no compiler). `tools/shims/meshoptimizer` stands in for it with the WebAssembly build that came with gltf-transform: `export PYTHONPATH="$PWD/tools/shims"` before `resheet.py`, `foepaint.py`, `quickplace.py`. Tested on far levels and on three whole bodies.
- Blender 5.2.3 is here as a program; `python tools/blend/quickplace.py <land> <name> --out <dir> --raw <dir> --things <a scratch file>` finds it by itself. **Always give `--things`**, or it writes the land's `things.js` anew with one thing in it.
- The sheets of a whole place: `bash tools/review/ring.sh <folder> <names>`; all 538 bodies take half an hour, two places side by side. **The owner, 31 December: no more than two helpers at a time, critics included.**

## Before this is merged

A merge to `main` goes live at velscour.com/v2 by itself (`V2_AUTO` is `yes`): see "Merging can publish" in [`CLAUDE.md`](../CLAUDE.md). So: portraits (`node tools/bestiary.mjs`, then `node tools/review/foefaces.js ids=...` for whoever was painted), the tests of the skill `ship`, and the owner's word.

## Kiln and Blender

`node tools/review/kiln.mjs <enemy>` writes an enemy with all its moves for Kiln Studio now (it knew only heroes). The eleven approved of round 53 and the Watchman lie in `kiln-studio/` for the owner to stop, turn and pin notes on (`docs/briefs/kiln.md` says how to open it).
