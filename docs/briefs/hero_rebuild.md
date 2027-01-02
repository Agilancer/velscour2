# Rebuild one hero's motion from the owner's clips: the brief

For whoever makes one of the heroes who still stand on `src/anim/ual/base.js` (who that is: section 3 of [`../HEROES_HANDOFF_PROMPT.md`](../HEROES_HANDOFF_PROMPT.md)). The Barbarian and the Paladin were made this way and the owner said of them: "Looks great. Keep working on everyone else, and apply all the exact same rules and prompts and everything I told you still applies. DO NOT DEVIATE. Make sure to apply the same rules to the 'at peace run' too." And: "Don't waste compute."

Read first, in this order: the ten rules in `CLAUDE.md`; [`human_swings.md`](human_swings.md); [`ual_state.md`](ual_state.md); [`../style/animation.md`](../style/animation.md); [`../style/posing.md`](../style/posing.md); your hero's rows in [`../style/characters.md`](../style/characters.md) and [`../style/abilities.md`](../style/abilities.md); then the code of the example nearest to your hero: `src/anim/own/paladin*.js` (one hand, shield) or `barbarian*.js` (two weapons, heavy), with `kit.js`, `deeds.js`, `lend.js`. In HANDOFF.md only the paragraphs "all hero motion from zero" and "Three things found on the Barbarian" (section 10).

**The Rogue has a brief of her own besides: [`rogue.md`](rogue.md)** ("Make sure to spend extra attention and detail on the rogue making sure she comes out perfect").

## The order of work, by the owner's word of 1 January 2027: body first, Kiln before the critics, critics in pairs

1. **Body, clay and hands first.** `bench.mjs <out> <hero> rows=clay z=1` and `rows=grips z=1`, both again with `lod=1`. Mend face, hands, thumbs, holes and scraps; the character artist must APPROVE the body with 8.0 and no must before clips are dealt or a blow is built.
2. **Kiln before the critics of motion.** Clip audit, nine views, gaits, blows, books, signs, chains, `suite.sh`; film all; then `node tools/review/kiln.mjs <hero>`, look at every suspect hit, grip and wrist in Kiln Studio and mend it before a critic is paid.
3. **Critics two at a time.** Weapon master and physiologist until both approve (8.0, no must; their brief: [`critics_heroes.md`](critics_heroes.md)); then animator and technical lead, with the far clay; then the character artist on the sheets of motion. The Rogue needs 9.0 from all five. Whatever is changed after a yes goes back to whoever said it. Every look: eight sides and one from above, whole sheets.

## The owner's rules, in their words where it matters
1. **The clips lead.** "YOU SHOULD BE USING THE CLIPS MORE THAN DOING THIS BY HAND." Every move starts as the bare clip: legs, hips, trunk, the striking arm and the timing as recorded. Typed keys only for what no clip can know: a second weapon, the face of a shield, the edge, the grip, two hands on one shaft, a joint past a man's limit, clipping. If a clip does not fit, take another clip, do not pose over it.
2. **Go through EVERY clip** of all three sources (UAL 1, UAL 2, Custom Kine) before choosing. Write down in `docs/briefs/clips/<hero>.md`, one line a clip: what you used it for, or in five words why not. Then one line for each move: clip and cut, and what was set by hand.
3. Nothing of the old motion: no `*_old`, no copying from git history, no KayKit, no Mesh2Motion, no Mixamo.
4. **Eight angles and one from above, every single time** (the owner, 1 January 2027; it was sixteen), at least 9 moments (12 for a blow), front first, at full size. A move not seen from all nine is not finished. This holds for quick looks as well.
5. **Film only what you changed**, once it is worth looking at. Try numbers without a browser first (`bare.mjs`, `human.mjs only=`). Do not run the whole suite after each edit: only the tests of the move in hand, the suite when the hero is whole.
6. Human bodies: no dislocated shoulder, no broken wrist, nobody bends as a man cannot (`human.mjs` 0). The breast turns the weapon, not the shoulder.
7. **Nobody crouches** in the stand, the walk or the run. Upright is not limp: step, hips and reach of the blow stay.
8. Real technique of that weapon. Edge first; a heavy head hangs and trails; the hand right under the guard, never on the pommel; the haft square across a closed fist; both hands truly on a two-handed weapon. No weapon bends, none goes through its man, his cloak, his other arm.
9. Walk and run at true pace, no stroll sped up. **At peace both hands are free** and the weapon is away.
10. **The run at peace**: the jog of the library turns the shoulders 90 degrees and the owner called that womanish on a man. Every man's jog goes through `tools/motion/steady.py` (start from `yaw=.3 tuck=22 cross=18 drive=1.15`; shoulder line 25 to 32 degrees in all, elbows at the ribs, fists forward); run left and right the same. A woman's is calmed as well, `yaw=.45`, with her own arms: a fighter, not a caricature. No two heroes with the same values. After it `stowed.mjs`.
11. Women are Ranger, Rogue, Dragon Knight, Carrion Witch, Boomerang Knight: clips from the folder `F`, a bearing of her own, no stand, walk or run shared with a man. Everybody else `M`.
12. No two heroes and no two skills alike: another cut, another end, another rhythm. Look into `docs/briefs/clips/` at what the others took. No pose stands frozen longer than .3 s.
13. Say what is true: what failed, what was skipped, what was set by hand.
14. **Body and face in clay**, also of heroes who were finished before: `bench.mjs <out> <hero> rows=clay z=1`, `rows=grips`, and once with `lod=1`. Everything shaped properly, eyes and mouth in the form and not only in the paint. Before the critics, not after.
15. **No weapon jumps on the way home**: `hops.mjs` 0 and `flesh.mjs` 0. The cure: `node tools/motion/free.mjs <hero> "<deed>" hop=1`; where two recordings are joined, another length of the join.
16. **Papers with every step, a pull request with every hero**: the row in the table of `HANDOFF.md` 10 is brought up to date as soon as something about a hero has changed.
17. **The blade meets the foe** (the owner's fifteen notes on the Barbarian, [`kiln_notes`](kiln_notes/README.md)): `bites.mjs <hero>` 0, for every axe, hammer and mace. An edge that leads the swing is not enough. The law in numbers, the options `strikes` and `heed` for a single blow, `hipped` for a wrung back, and how the arm that has struck is held on the foe: [`../HEROES_HANDOFF_PROMPT.md`](../HEROES_HANDOFF_PROMPT.md), sections 7 and 8.

## What a hero is made of
`src/anim/own/<hero>.js` (stand, walk, run, peace), `_blows.js` (every name under `clips` in [`ual_need.json`](ual_need.json) plus `swing4`, `swing5`, `guard2`, `die2`, `hurt2`, `hurt3` where they are missing), one file for each of the four skill books, `_base.js` for what they share; `assets/motion/<set>.bin`, the set's name in small letters without underscore. All 36 skills and both signs have a deed of their own. One line for him in `src/anim/own/all.js`.

## Tools
Everything lands in `.lab/` beside the game (never in git). `. tools/motion/lab/env.sh` in every Bash call that films.
```bash
python tools/motion/ual_read.py deal .lab/npz <hero> .lab/raw_<hero> name=Clip[,rm][,mirror] ...    # chooses M or F by itself
python -I tools/motion/kine_read.py list .lab/kine                                                # the owner's 98: length, top speed, when
python -I tools/motion/kine_read.py deal .lab/kine <hero> .lab/raw_<hero> name=clip[,from,to][,mirror] ...
python tools/motion/fit.py <hero> .lab/raw_<hero> .lab/fit_<hero>
python tools/motion/steady.py .lab/fit_<hero> <Hero> run run-easy yaw=.3 tuck=22 cross=18 drive=1.15
python tools/motion/pack.py .lab/fit_<hero> assets/motion
bash tools/motion/lab/gate.sh node tools/review/bench.mjs .lab/<out> <hero> rows=deeds raw=<set>/<clip> round=9 n=12     # the bare clip on the hero: look at the WHOLE clip before cutting it
bash tools/motion/lab/film.sh <hero> m_ "<deed>" <from> <to> 14      # one deed, eighteen views, on one sheet: .lab/sheets/<hero>/m_<deed>.jpg
bash tools/motion/lab/filmall.sh <hero> k_;  bash tools/motion/lab/gaits.sh <hero>       # every deed; stand, walk and run, armed and at peace
bash tools/motion/lab/round.sh <hero>                                # after a change of a blow: bite, edges twice, and the tests of a blade (13 seconds)
bash tools/motion/lab/path.sh <hero> "<deed>" R .20 .40              # where head, haft and edge are from hundredth to hundredth
bash tools/motion/lab/suite.sh <hero>                                # the whole suite, a minute; then .lab/tf/<hero>.sum
node tools/motion/lab/eye.cjs <hero> .lab/e.jpg "swing5@.49@0,1.5,3"     # one very second, before and after, large (compare.mjs must run on 8131)
```
How to use them all, who stands where, and what comes next: [`../HEROES_HANDOFF_PROMPT.md`](../HEROES_HANDOFF_PROMPT.md).

## Learned the hard way
- The hit is told when the weapon is DOWN, .02 to .03 s after the arm. Look at the end of a clip: one had been entered after its own impact.
- The first key of an aim pulls the arm from second 0: put `[t, REC]` before it. Never unpack a finished deed (`{ ...told(...) }`): it loses its arms.
- `ward.mjs`, `cover.mjs`, `edges.mjs write=1` (twice) are run after the last change of the arms, and tested after that.
- After every new walk, run or charge `surge.mjs`; after a walk or run `limp`, `stance`, `pace`.
- A shield never stands before its man's face or mouth, and in a charge it stays before the breast.
- `unique.mjs --all` counts tens of thousands while heroes share the base; yours count only against each other and the finished ones.

- **Two hands on one shaft or haft**: the Dragoon's rule (`haft` in `dragoon_base.js`) tells the weapon by a few keys (where it points, where the hind fist is seen from the breast, how far apart the fists are) and works out both arms within what a man can do. Legs, hips, trunk, head and timing stay the clip's. Read it before you write your own. No wrist under 40 degrees.
- **Shield, or a long thing past a shield**: read `lancer_base.js` and `lancer_free.js`.
- **Leaps, dives and great strokes must not all end alike**: one knee and a level weapon five times over was sent back. Whoever comes down on a foe strikes DOWN, each time in another way, on feet or knee, never flat on his belly. No boot slides more than 50 cm, in a skill 100.
- **A cry is a cry**: breast out, head back, then thrown forward. Who only stands there with his weapon across his belly was sent back.
- `flesh.mjs` tells which hand's weapon is in him, and where. What hangs on the belt gives way to the thigh by itself (`charm` in `src/anim/arms.js`).
- Clips by ACCAD or 100STYLE (`by` in what `kine_read.py list` says) need a line in `docs/CREDITS.md`: name them in your report. All other clips are Quaternius' (CC0), those without a maker's name too: that has been checked.
- `film.sh` lays all eighteen views on one sheet. **Look at the sheet of EVERY deed before you say you are finished**, and cure what looks wrong, not only what a test counts.
- Prune the `.bin` at the end: only clips that are used.

## Finished means
Every clip, all 36 skills, both signs, stand, walk, run and sideways, armed and at peace, seen from eight sides and from above; the suite at 0 except what the base causes; `looks.js`, `armoury.js classes=` and forty seconds of `play.js` without a fault; `docs/briefs/clips/<hero>.md` written. Do not commit, do not switch the branch, do not touch files of another hero or shared code: if shared code needs a change, say so. Report in at most 25 lines: what is done, what fails, what was set by hand, what you did not do.

**What hangs on a belt** (Dragoon, Death Knight: a skull) is called `L` by `flesh.mjs` and `clash.mjs`. That is meant: it shall sink into no leg and no shaft shall go through it. It is not the left hand; do not cure the hand for it. `wrists.mjs` leaves it out.

**What the weapon master taught us with Lancer and Dragoon** (round 10, 30 December 2026):
1. After a landing or a blow the point stays where it struck (5 cm of travel at most for .2 s), then it is lifted away. When the whole man turns, a weapon that is told from the breast is dragged along: follow the point past his own boots in the pictures, `inside.mjs` does not see it.
2. The heaviest deed has the most body in it. Great stroke and signature: more travel of the hips and a wider step than swing1, never boots together.
3. A leap strikes: the arm opens within .10 s of the landing. Sinking the weapon to level is no blow.
4. Lay all casts and signs side by side at their moment, seen from views 09 and 10. "Weapon held upright, legs straight" may happen once or twice in a hero, not eleven times.
5. In a quick series film every hit; evenly spaced pictures miss the thrusts.



## What the physiologist taught us with Lancer and Dragoon (30 December 2026)

1. **A fall needs a sink.** The legs open when he leaves the ground; the hips drop 20 to 25 cm within .10 s of touching it (from 102 to about 73 cm), then he is up again within .25 s. If he is already rising in the picture after `land`, it is wrong. The clips have this; it was our own `up` that lifted it away.
2. **The way in is never quicker than the blow.** A heavy weapon needs .16 to .20 s to be raised, a whole turn .26 s and more. A clip that begins with its back to the foe is turned to where he stands (`up`, the fourth number) and unwinds in the direction of the blow.
3. **Within the limits is not enough:** feet and hips come along with the arm, and a shaft never turns whole rounds in a closed fist: half a round and back.

## No weapon hops (`tools/tests/hops.mjs`)

A point that jumps in one single picture is what the owner calls a weapon that "acts strange". 0 for every hero. Two common causes are cured in the kit since 30 December 2026 (`catch()` and `straight()` in `src/anim/rig.js`: every way home used to begin with a hop). What is left is the deed's own: two recordings melted within too short a time, a key that turns too fast, or an arm that is worked out afresh for each picture. For the last one a maker may have the whole deed made again (`pass.again` in `src/anim/own/made.js`; `haft` in `dragoon_base.js` shows how: solve all pictures, then plan the elbow's way through all of them).

**`late: 'roll'` in `moves`, for everybody new (30 December, after the weapon master's round 11).** A point that leaps out and is back in the next picture makes two large steps side by side; `hops.mjs` missed it until then and names it now (`leap=20` lists the small ones too, over 33 cm fails; aim for under 25). The cause was never the deed, it was the rig: the fist rule asked anew in every picture to which side the haft lies, and an arm that was held back lagged joint by joint. With `late: 'roll'` a late arm is late only in its roll (`meant`, `arrive`), the fist rule has a memory (`lay`), and what fist, elbow, head and body add together comes and goes over three or four pictures (`unshake`). The Barbarian and the Paladin are approved without it and stay without it. After switching it on run `flesh`, `inside`, `wrists`, `hafts` and `hops` again: the haft now goes more nearly where the deed leads it, and a deed that led it through his waist and was pushed out by luck shows it.
