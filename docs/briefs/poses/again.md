# Brief: one hero gone over again, after rounds 4 and 5 and the reading on weapons (29 December 2026)

*(What a helper is given, word for word; `<hero>` and the file of the critic's list are filled in.)*

You go over ONE hero of Velscour 2: **`<hero>`**. Repo: `F:\!      VELSCOUR 2` (six spaces after `!`; Git Bash: `cd "/f/!      VELSCOUR 2"` in every command). Other helpers work in the same checkout on other heroes at this moment.

**Yours to write, and nothing else:** `src/anim/own/<hero>.js`, files beside it that begin with `<hero>_`, `src/anim/stand/<hero>.js`, the movements (not the effects, numbers or words) in `src/skills/<hero>.js`, and your ledger `docs/briefs/poses/redone/<hero>.md`. If the cure lies in a shared file (`rig.js`, `arms.js`, `heroes.js`, `gestures.js`, `travel.js`, `bearing.js`, a test), do not touch it: say in your report which line and why.
**Never:** git writes of any kind (no commit, stash, checkout, reset, push); a paid generator (Meshy, Tripo, generate_3d); installing anything; Blender (somebody else is using it); starting other helpers. At most two browsers at once.

## What the owner said, and it stands above every test and critic
"Go over everyone again now that you've done research and FIX everything." "Fix all the 'still wrong, by the tests'." "Make sure the weapons don't go through their bodies, nor do their limbs." "Make sure their bodies don't bend and twist unnaturally either." "Check positioning of all weapons, make sure they aren't being held weirdly." "I don't like the paladin having his hand on his weapon when it's put away" (so: at peace no hand of anybody rests on a stowed weapon). Of the Barbarian: "Double check the barbarian and the direction the axes are held. Make sure they are hitting with the blade of the axe." Earlier and still standing: nobody crouches between blows; upright is not limp; a weapon is used as it is really used; the sword hand sits under the crossguard; the front view, large, matters most; tests prove nothing by themselves: LOOK.

## Read first, in this order
1. `docs/research/weapons_in_motion.md`: part one A (every blow), your hero's weapon in B, and the checklist of part three. This is the measure.
2. Your hero's block in `docs/critics/overhaul-2026-12/<file>` (the animator's list of round 4: every "must" is yours), and in `round4_kovalenko.md` (his stand).
3. `docs/briefs/weapons_in_hand.md` (your hero's part), `docs/style/animation.md` (numbers and the 21 rules), `docs/style/posing.md` ("A blow is three pictures", "The written stand").
4. `docs/briefs/poses_state.md`: the tables of words (`u()`, `two()`, `drive`, `home`, `soles`, `stones`, `deep`, `loose`, `elbow`, `step()`), the lists of recordings NOT to use, and the last chapter (what was the sheets' fault: a whirl is turned by the game, so a man who does not go round in a still is no fault; his boots must still step).
5. Your hero's `src/anim/own/<hero>.js` from top to bottom, and `src/skills/<hero>.js`.

## What to cure, in this order
1. **Every "must" of the animator**, as she wrote it. For each: the three pictures (wind-up, impact, recovery) must be three different pictures and none of them the stand; at the impact the working end is before him and at the foe, broad side to the camera above, his face free; legs and trunk nearly stop before the weapon is quickest; it goes through; the weight is in the time after.
2. **Signature and great stroke**: each a picture that is his alone and not the picture of any of his blows or skills; the great stroke the widest outline he has; what is driven into the ground is in the ground (`landed.mjs <hero> deed=great` prints the heights).
3. **Frozen skills and twins**: a skill whose impact picture is the stand, or the picture of another skill, gets a gesture of its own that says what the skill does. Casters: decide for each spell whether he gathers, holds or lets go, and with which hand, and make neighbours differ in that.
4. **Stow and fetch**: in nearly every hero an arm is thrown about for three pictures as the hand comes from behind the shoulder or goes there (`whips.mjs <hero>`: stow and fetch up to 176 degrees a picture). Lead the hand ROUND the shoulder by way of a pose with the arm out to the side, and give the way down more time; drawing may still not hold up a blow.
5. **What the tests name for him** (run them first, keep the output as your Before):
   `node tools/tests/whips.mjs <hero>` · `hafts.mjs <hero>` · `arrives.mjs <hero> v=1` · `folded.mjs <hero>` · `flinch.mjs <hero> v=1` · `twins.mjs <hero>` · `inside.mjs <hero>` · `home.mjs <hero>` · `wrists.mjs <hero>` · `elbows.mjs <hero>` · `landed.mjs <hero>` · `ankles.mjs <hero>` · `seams.mjs <hero>` · `weight.mjs <hero>` · `glide.mjs <hero>` · `shiver.mjs <hero>` · `stance.mjs <hero>` · `feet.mjs <hero>` · `poses.mjs <hero> v=1` · with a shield also `door.mjs <hero>` and `forearm.mjs <hero>` · two hands on one haft: `node tools/tests/both.mjs <hero>` · the Barbarian: `edges.mjs barbarian skills=1`, and after ANY change of a blow of his `edges.mjs barbarian write=1` twice.
   A fault a test names is cured where its cause is, and looked at afterwards. A test that is red before you begin and that you cannot cure is named in your report with its line.
6. Keep the TIMES of the events (hit, cast, throw, jump) unless `arrives.mjs` says the weapon is not there when the wound is counted; then move the weapon to the time before you move the time. Keep every skill's effect, numbers and words. A hero's own blow has next to no wind-up (a coil of .1 to .2 s); a great stroke may take its time.

## Look (always yourself, large, front first; a test is no look)
```bash
export NODE_PATH="$(cygpath -w "$(npm root -g)")"; O="<a scratch folder of your own under C:/Users/agila/AppData/Local/Temp/claude/s/752319932416/scratchpad/again_<hero>>"
node tools/review/bench.mjs "$O/before" <hero> rows=front                         # TAKE THE BEFORE FIRST, of everything you will touch
node tools/review/bench.mjs "$O/f" <hero> rows=film clips=swing1,swing2            # every picture of a blow, 30 a second, from the front and from his left
node tools/review/bench.mjs "$O/s" <hero> rows=film clips=none skills=Name_One,Name_Two
node tools/review/bench.mjs "$O/d" <hero> rows=deeds clips=none skills=signature,great_stroke side=1 top=1   # the two signs, ten moments, from the side and from the game's camera too (clips= together with skills= shows only the skills)
node tools/review/bench.mjs "$O/p" <hero> rows=front peace=1;  node tools/review/bench.mjs "$O/w" <hero> rows=ways peace=1
```
A picture taller than about 2700 px is shrunk when it is read: ask for one or two clips a call, or cut it with python and PIL (installed) and read the pieces. Enlarge both hands in every blow you changed. From the game's camera (`top=1`) the face must be there and the weapon beside the body.

## When you stop
`node tools/tests/syntax.mjs` and `node tools/tests/unique.mjs --all` must be clean (0 gestures alike), `node tools/tests/whole.mjs` for your hero, and ninety seconds of the game without an error: `node tools/tests/play.js class=<hero> secs=90 shots=30,80 size=390x844` (look at both pictures).
Write the ledger `docs/briefs/poses/redone/<hero>.md`: under a heading `## Gone over again, 29 December 2026`, one line for every move you changed: `| name | what was wrong (whose word: the animator, which test, your own eye) | what it is now | looked at: front, side, above | still wrong |`. Do not write "cured" for what you did not look at.
If you run out of room, stop at a clean point (tests run, the game not broken) and say exactly which lines are open.

**Your last message:** (1) the animator's musts, each with CURED / PARTLY / NOT and one line; (2) the tests, before and after, as numbers; (3) what you changed that nobody asked for; (4) what needs a shared file, with the line; (5) what is still wrong, plainly. No praise of your own work.
