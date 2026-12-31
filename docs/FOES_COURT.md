# Every enemy before the three critics: where the job stands

The running page of one job. Whoever goes on with it reads this first and writes here **after every round**. Last written: 31 December 2026.

## What the owner asked for

"Read all handoffs about enemy models. Make sure to go through and use critics on all the enemies. Make sure they have all the proper animations they need, and make sure they look like top notch videogame characters, but also look like they're all made FOR this game. Use BlenderMCP and Kiln."

## The count

`node tools/review/foestock.mjs` (new, no browser, two minutes): **569 enemies, 7,651 moves**. 31 of them are the two crews (`uc_`, `ap_`) and the six great lords, who have a show of their own and are not on the sheets yet.

| | How many |
|---|---|
| Approved by all three before this job (new bodies, rounds 34 to 48, [MONSTERS.md](MONSTERS.md)) | 71 |
| Approved by all three in this job (rounds 53, 54) | 18 |
| Sent back in this job, cure named | 11 |
| Not shown to a critic yet in this job | 438 on sheets, 31 without sheets |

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

**Cured after the verdict, not seen by a critic since:** flayed_watchman (new recipe in `tools/forge/foebook.py`: dark wool, flesh on head, throat and arms only, iron lantern and shield, eyes, teeth, a strip of skull; looked at in `judge.js`).

**The next rounds** (the plan, twenty bodies at most, in the order of the road): 55 Drownmill and the Weeping Orchard; 56 Thornwood Barrow and the Forsaken Wilds; 57 Sealed Sanctuary and Abandoned Barracks; then the rest of the Vale, the Dark Forest, the Fen, the Sands, the Seas, the Deep, and last the cured ones of [MONSTERS.md](MONSTERS.md) (its rounds 49 to 52 were never held; they keep their place in this list under new numbers).

## Found on the way

- **Three ghosts were built at a fifth of their size.** `high` in a ghost's recipe is a share of its height, not how high it floats: `v_keel_wraith` (0.19 m, the Deck Wraith of HANDOFF 11), `v_snake_dancer` (0.41 m), `v_khep_courtier` (0.40 m). The three recipes are put right (`tools/blend/dawnwake.py`, `emerald_mirage.py`, `pyramid_khepra.py`). **The models are not rebuilt yet:** see "This machine".

## This machine (Windows, the owner's PC)

- Node finds Playwright with `export NODE_PATH="C:/Users/agila/AppData/Roaming/npm/node_modules"`.
- Python for the forge: `export PY=/c/Users/agila/velscour_py/Scripts/python.exe TMPDIR="C:/Users/agila/AppData/Local/Temp"` (a venv the owner allowed on 31 December: pillow, scipy, numpy, numba, scikit-image, xatlas, fast-simplification, networkx).
- **`meshoptimizer` is missing**: it has no ready-built file for Windows and there is no C++ compiler here. Without it nothing that thins far levels runs: `resheet.py`, `thin.py`, `intake.py`, `tools/blend/far.py` (so `quickplace.py` builds a body and stops before it is baked). Painting (`foepaint.py`) works for models without far levels of their own.
- Blender 5.2.3 is here as a program; `python tools/blend/quickplace.py <land> <name> --out <dir> --raw <dir> --things <a scratch file>` finds it by itself. **Always give `--things`**, or it writes the land's `things.js` anew with one thing in it.
- The sheets of a whole place: `bash tools/review/ring.sh <folder> <names>`; all 538 bodies take half an hour, two places side by side.

## Kiln and Blender

`node tools/review/kiln.mjs <enemy>` writes an enemy with all its moves for Kiln Studio now (it knew only heroes). The eleven approved of round 53 and the Watchman lie in `kiln-studio/` for the owner to stop, turn and pin notes on (`docs/briefs/kiln.md` says how to open it).
