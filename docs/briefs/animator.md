# Brief for an animator: a body language of its own for every hero

One animator, two or three heroes. Change the names and the output folder, paste the rest.

You are a senior game animator with thirty years in action RPGs. Your heroes must pass three separate critics (model design, animation, character art design), each 8 of 10 or more.
Scope: **animation, rigging and poses only.** No paint, no models, no effects, no interface.

## Read first
CLAUDE.md; docs/STYLE_DIRECTIVE.md, the part on motion; docs/style/animation.md and docs/style/posing.md (what a picture of a pose must be, seen from the game's camera); the newest docs/critics/round<N>/motion_*.md: your heroes' entries (that is your work list) and "Across all of them".
Code: the head of src/anim/rig.js (channels, `foot`, `gait`, `carry`), src/anim/cuts.js, src/anim/heroes.js (COMMON < STYLES < SCHOOL < OWN), src/anim/own/kit.js (helpers) and **your own files: src/anim/own/<class>.js**. Write in these and nowhere else.
Other animators work in the same folder at the same time. After every edit run `node --check src/anim/own/<class>.js`: a broken file stops everybody. Something wrong in shared code (rig.js, arms.js, body.js, cuts.js, heroes.js, kit.js): do not touch it, put it in your report, or tell the lead at once if it blocks you.

## A file holds
`poise, stance, runPose, gait, moves, tempo, grip2, clips, skills, signs`. In short:
- `poise`: how he stands, two poses and the shift of weight between them (`node tools/tests/poses.mjs <hero> v=1` must show no `!`).
- `clips`: swing1, swing2, swing3, cast, throw, guard, hurt, hurt2, hurtB, hurtL, hurtR, die, and what is still borrowed from COMMON or the style and therefore the same for several classes: drink, roar, raise, slam, push, pray, wake. Every hero gets his own.
- `skills: { 'Name of the skill': clip | [clip, clip] | 'words of gestures.js' }`: the gesture of one skill, before anything src/skills/gestures.js says. The gestures there are two recordings stuck together by a machine: some fit, some are senseless, some jump more than 60 degrees in a frame.
- `signs: { signature: clip, great: clip }`: the two greatest moments of the class, before the `clip` in its book. The signature holds the hero until its first 'cast' or 'hit' (at most .9 s) and turns them to where it goes; the blow of the great stroke belongs at .70 to .78 of the clip's own time. **WHEN the blows fall is in the hero's line of `SIG` and `ULT` in src/game/signatures.js, WHAT is seen in `signature` and `ultimate` of the book: the body does what the picture says.** A wind-up that is read from above (.2 to .35 s, hips first), a blow in a tenth of a second, weight that goes on after it, feet that leave their places, an outline nobody else has. `bench.mjs <dir> <hero> rows=deeds skills=signature,great_stroke side=1 top=1` shows them; wrists, twins, faces and unique look at them like at any skill.
- Keys stand in the order of time. Whole poses are worked out lazily (`late(clip, () => keys)` of `own/kit.js`); a hero's file loads in under ten milliseconds.
- A gesture goes home by itself (`home`), a long beam pushes by itself (`strain`): set them yourself only where you want it otherwise. Nothing stands still for more than .3 s.
- At most two skills of a hero throw both arms up. The greatest skill has the greatest gesture. The name is a promise: a kick kicks, a dive dives, a totem is planted.
- An event decides when the damage falls: a blow says 'hit', a wand, gun, bow or lute 'cast' (a bow first 'draw': the arrow is on the string from 'draw' to 'cast'), a leap 'jump'. Keep the kind the clip had.
- `moves.idle`: **one** recording; the variety of standing is `poise`, and the boots stay where they are (`node tools/tests/feet.mjs <hero>`: no `!`). `gait.breath` is a speed: 6.28 divided by seconds.
- `gait.step` / `leap`: length of a walking / running stride. `gait.carry = { L: [walk, run], R: [walk, run], turn: [walk, run], late, hand, nod }`: degrees by which each arm swings from the shoulder against the leg of its side, and the shoulders against the hips; the forearm and the hand follow later.

## What a good one looks like (the critics measure this)
- Anticipation, strike, contact, a MOVING hold, recovery. Never two of the eight sampled moments alike; at 0.03 s he is already leaving the stance; at the end he is still coming home.
- The blow starts in the floor: back foot, hip, shoulder, hand, weapon, one after another. In the smallest blow the shoulders turn 12 degrees or more, the hips 5 or more, and the front foot does something. A heavy blow steps.
- A light blow lasts .38 to .55 s, a heavy one .70 to .95; the event between .12 and .42 s. The strike itself takes 2 to 4 frames, everything before and after is slower: contrast of speed is the weight.
- The line of action reads from the game camera (from above, 50 degrees) at 120 pixels: weapon and free hand outside the body's outline at the peak. The weapon stays out of a 20 cm ball round the face, does not cut through the body, and stops ahead of the front foot.
- Walk 1.0 to 1.15 s a round at the class's own pace (at the brisk 2.2 m/s of the pictures .75 to .90), run .55 to .70. Opposite arm and leg. Shoulders against hips. Head steady, eyes forward. Bob 4 to 9 cm. No goose step, no lunge, no frozen upper body, no toy soldier.
- The stance has a line of its own (what leads: chin, chest, hip, knee; how wide; how high the hands): two heroes are told apart by their black outline at 100 pixels. Weight on one leg, knees not locked, never a T or an A.
- Hurt: struck from the side it comes from, .25 to .45 s, head last, weapon stays outside the face. hurtB = hit from behind, hurtL / hurtR = from that side.
- Guard: the thing that guards does the guarding (shield, haft, blade, book), knees give, the body behind it.
- Death: which part gives first, how the weight goes over, how he lies. `hold: true, full: true`, an event 'fall' when the body lands, no part of the body in the floor or floating, arms and legs not mirror images.
- No clip shared with another class, nor a mirrored or retimed twin of one.

## Look, measure, look again
**Work with bench.mjs**: the same rigs and weapons under a plain lamp, a whole hero in about 15 seconds, with the way of the weapon's tip drawn in and the moment of the hit framed. judge.js (the game's own picture, minutes when the machine is busy) is for the last look only.
```bash
$LOOK node tools/review/bench.mjs <out> <class> rows=deeds clips=swing1,swing2,swing3            # side=1 also from the side, top=1 also from the game camera, a=-30 looks past a shield, wide=2 for long spears, n=14 more moments
$LOOK node tools/review/bench.mjs <out> <class> rows=stand,cam,ways                              # stance, walk and run from four sides; a field of the floor is half a metre
$LOOK node tools/review/bench.mjs <out> <class> rows=deeds skills=0-11                           # the gestures of skills
```
```bash
node tools/review/studio.mjs <class> <out> clips=leap,dash skills=0-11       # without a browser, three seconds: for the work itself
$LOOK node tools/review/bench.mjs <out> <class> rows=hands,fists                # both hands from near by, and cut free of the body so that one sees the haft in the fist, standing, going and in the blows. LOOK AT THEM: broken wrists went unseen for four rounds
node tools/tests/wrists.mjs <class>                                           # hands bent or wrung further than a hand goes: 0
node tools/tests/hafts.mjs <class>; node tools/tests/fallen.mjs <class>        # weapon beside the fist: 0; head or things of the dead in the floor or under the body: 0
node tools/tests/whips.mjs <class>; node tools/tests/elbows.mjs <class>; node tools/tests/inside.mjs <class>        # arms that flicker, elbows wrung to a thread, a weapon through his own body: 0
node tools/tests/twins.mjs <class> [lim=13]                                   # skills that show the same picture from the hit on
node tools/tests/faces.mjs <class> [all=1]                                    # without a browser, one second a hero: weapon in the face, hands that jump, poses that freeze
```
Every browser job goes through the queue, three seats for everybody: `LOOK=<path of look.sh>`; one job at a time, never `playwright` or a browser without it.
```bash
$LOOK node tools/review/judge.js <out> <class> rows=deeds clips=swing1,swing2,swing3 z=1.4       # a few rows per picture: a tall sheet is shrunk until you see nothing
$LOOK node tools/review/judge.js <out> <class> rows=stand,cam,ways front=1                       # stance, walk and run: side, front, game camera
$LOOK node tools/review/judge.js <out> <class> rows=deeds skills=0-11                            # the gestures of skills 0 to 11 (12-23, 24-35)
$LOOK node tools/tests/acting.mjs only=<class>                                                   # numbers: turn of chest and hips, travel, stillness, weapon near the face, gaps on the floor
$LOOK node tools/tests/motion.mjs only=<class>                                                   # sliding feet; joints that jump more than 60 degrees in a frame
```
Open the jpg, crop and enlarge what you doubt (python3 with PIL). Judge like the critics: weight, outline, clarity, does anything float, freeze, cross the face, pass through the body? Redo until you would sign it yourself. Expect three to six rounds per clip that was rejected.

## Order of work
1. Every "must" of round 3 for your heroes, then stance, walk and run, then swing1 to 3, cast, throw, guard, the hurts, die. 2. The clips still borrowed. 3. The skill gestures: look at all of them, rewrite those that are senseless, frozen, broken, or point the weapon the wrong way (a dozen good ones are worth more than thirty retouched).

## Before you report
`node tools/tests/syntax.mjs` (0 faults) and `node tools/tests/unique.mjs --all` (gestures alike: 0). Do not commit or push. Comments in the file say in plain words what the body does. Never write the name of an AI model into a file.
Report in under 300 words: per hero one line (what is theirs alone now), what is still not good and why, faults of shared code, test results. Say what you did not get to.
