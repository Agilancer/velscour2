# Brief: the foes and folk of Velscour 2 stand, walk and strike anew, from zero (December 2026)

*(What a helper was given, word for word. `S` was a scratch folder of that session and may be gone: `S/tools/shoot.sh` only calls `node tools/review/bench.mjs <dir> <names> rows=…`, `pair.py` pastes two pictures side by side, `swap.py` replaces a text that occurs once.)*
Work ONLY in the worktree `F:\!      VELSCOUR 2\.claude\worktrees\poses` (Git Bash: `cd "F:/!      VELSCOUR 2/.claude/worktrees/poses"` in every command). Never touch the main checkout. No git writes at all (no commit, stash, checkout, push). No paid generator (Meshy, Tripo, generate_3d). Install nothing. Several helpers work here at once: write only the files named for you. S = C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad

## What the owner said, and it stands above every test, critic and older note
"RE DO EVERYONES POSES. LIKE COMPLETELY RESTART, DO NOT USE ANY OF THE ORIGINAL POSE. NEW WRITTEN EVERYTHING." · "make sure their stances don't look stupid and MAKE SENSE" · "MAKE SURE THEIR HIPS AND SHOULDERS ARE PLACED PROPERLY" · "Be sure to watch frame by frame on the swinging and stabbing animations" · "Just make sure it looks good in the end." Earlier: nobody crouches; upright is not limp; a weapon is used as it is really used; the sword hand sits under the crossguard; the FRONT view, large, matters most; tests prove nothing.
The Ranger is done in the new way and the owner said "SO MUCH BETTER!". Hold yours against her: before/after `S/again/ranger_ba.jpg`, `S/again/r3/ranger.jpg`; her file `src/anim/stand/ranger.js`.

## Read first
`src/anim/stand.js` (how a stand is written; everything IN THE ROOM), `src/anim/stand/ranger.js`, the head of `src/anim/carriage.js`, your names' lines in `src/anim/lines/*.js`, sections 2, 3 and 5B of `velscour2_3d_models_poses_overhaul_prompt.md (the owner has the file on their own machine; its essence: docs/briefs/poses_state.md)` (read-only), `docs/style/posing.md`, `docs/style/enemies.md`, your names in `docs/BESTIARY.md`, and what the two critics said of them: `docs/critics/overhaul-2026-12/foes_round1_viktor.md`, `foes_round1_elena.md`.

## Part 1: the stand
Give each of yours, in his line, `stand: { on, over, boots, hips, chest, head, aL, fL, hL, aR, fR, hR, then }` as the heroes have it. It wins over kind, stance and poise while he stands. Example, tried and right: `briar_knight` in lines/iron.js (before: both knees bent, hips level, a hunch; after: a knight on a straight leg; its headstone still tilts, whoever has iron.js mends that). Build in this order: boots, carrying leg STRAIGHT under the pelvis, free knee forward over its boot, pelvis up on the carrying side 4-9 degrees, chest answers and turns 12-30 degrees against it, head to the foe, arms last with a reason for every hand; centimetres are those of a man of 1.80 and grow with the body. Weight: heavy things rest on the floor, on a shoulder, on the hip, or hang from a straight arm.
Kinds keep their character, but not by crouching: the dead lean, loll and drag on one leg; the devout stand narrow and thrust the head out; the heavy sink into one hip; iron stands upright; hunters (stalk) alone may bend both knees, staggered and lopsided; what floats has no boots on the floor (leave `stand` away, keep kind `float`, but redo spine, arms, wrists). No two alike.
What leans on something (`floor: 'R'`): rig.js holds the foot of the shaft on one spot now; check with `node tools/motion/tips.mjs check=1 <names>` (after a changed hand first without check=1).

## Part 2: EVERY animation is redone ("Make sure every single animation for every character is redone.")
`NODE_NO_WARNINGS=1 node tools/motion/foedeeds.mjs <names>` lists them all. Each gets a new version: another recording or cut (`STROKES` in src/anim/foes_moves.js, libraries on disk as in the hero brief `docs/briefs/poses/heroes.md`, part 3), or new keys (own_foes.js, brood.js …), beginning and ending in the new stand. Walk and run too. Keep the length and the times of the events (hit, cast …), they carry damage, warning and sound. The shared hurt and die sets (hurtB/L/R, dieB … dieS2) belong to one helper alone unless your task says so: leave them.
Every blow is watched FRAME BY FRAME: `ARGS="rows=film clips=atk,atk2" bash $S/tools/shoot.sh $S/fo_<letter>/film name`: does the body lead and the weapon follow, is the wind-up seen, is the hit on the line to the victim, does anything pass through him or the floor, does a wrist break, a boot slide, a hand snap, does he pause in the old stance before he comes home?
LEDGER, one line an animation: `docs/briefs/poses/redone/foes_<letter>.md` = `| who | name | what it was | what it is now | looked at | still wrong |`. Nothing is written "redone" that was not.

## Look (always yourself, full size, front first)
TAKE THE BEFORE FIRST: `ARGS="rows=front face=0" bash $S/tools/shoot.sh $S/again/before name…` (about twelve names a call). Then `rows=front bones=1`, `rows=cam`, `rows=ways`, `rows=film`. Before/after: `python $S/tools/pair.py out.jpg before.jpg after.jpg "Name"`. A picture taller than some 2700 px is shrunk when read: one or two clips a call, or crop. At most eight browsers on the machine, the limiter waits by itself. Commands over a minute: split and run side by side.

## Measure (names as arguments, no browser)
stands, tips check=1, syntax, whips, three, sense, skins as far as they take names (heads of tools/tests/*.mjs say it). What passed must pass after. If a test asks for a worse picture, leave the pose and tell me.

## Files
Yours: the lines file(s) named in your task. Your names' entries in shared files (own_foes.js, brood.js, creatures.js, foes_moves.js …) only by small exact edits: `python $S/tools/swap.py <file> -e "old" "new"` (must occur once); re-read right before; never write a whole shared file back; a stroke another foe uses too is not changed but copied under a new name. Not yours: rig.js, stand.js, carriage.js, heroes, bench.mjs, tests, models, docs. What stands in your way there: tell me exactly.

## Report (at most 60 lines)
A line a name: how he stands and why; which blows you watched, what was wrong in which frame, what you did; what is still not right (mesh faults with the exact place). Tests before and after. Paths of large before/after pictures of your best six. What you did not look at. No praise.
