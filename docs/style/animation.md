# Animation

**The rule in a line:** the weight goes over before the foot moves, the hip strikes before the hand, the blow stops on contact, and nobody else in the game moves like this one.

What a single picture of it must be (weight, line, outline, face, the three pictures of a blow): [`posing.md`](posing.md), with what others in the trade say about it.
What was read about swings, thrusts, shots and casting, weapon by weapon, and the rules that follow (first the body and then the weapon; the quickest part at six tenths of the arc; a hero's blow has next to no wind-up and a foe's a long one; a spell gathers, holds or lets go): [`../research/weapons_in_motion.md`](../research/weapons_in_motion.md). **Read its part one before touching a blow or a skill.**

The code's words (channels, `cut`, `splice`, `take`, `fall`, `clip`) are at the top of `src/anim/rig.js` and `cuts.js`; the order in which a hero is put together: COMMON < style < school < **OWN** (`own/<class>.js`, one file a hero). Write what belongs to one class there; `ENGINE.md` ("How a hero moves") says what a clip may carry.

## Numbers

| Thing | Value |
|---|---|
| Light blow, whole | .38 to .55 s; the hit at .12 to .25 s |
| Heavy blow, whole | .70 to .95 s; the hit at .25 to .42 s |
| Parts of a blow | anticipation a third · whip a tenth · contact held .05 to .10 s · the rest a hold that still moves, and home |
| The freeze at contact (`hitstop`) | light .03 s · heavy .05 to .07 · finisher, signature .08 to .10 · death of a guardian .12. Only then |
| Walk, one cycle | 1.0 to 1.15 s · run .60 to .72 s (Death Knight .64) |
| Stride | comes from the true speed; the foot on the ground does not slide (measured under .10 m/s) |
| Smallest blow | shoulders turn 12 degrees, hips 5, the front foot takes part |
| Arms in the walk | swing 8 to 15 degrees over the held pose; a shield arm does not pump |
| Any joint | under 60 degrees from one picture to the next at 30 a second (`motion.mjs` counts the turns over it) |
| A hand against its forearm | bent towards palm or back at most 70 degrees, towards thumb or little finger 30, the forearm wrung against the hand 45 (`wrists.mjs`, must be 0). Fist, wrist and forearm read as one line; what is held may lie aslant in the fist, a real one does too |
| A boot under its shin | the toes point where the knee bends, give or take 40 degrees; the shin leans 26 sideways and 40 forwards over a flat sole at most, then the heel comes up (`moves.ankle`; `ankles.mjs` counts what stands beyond 38, 58 and 58 for longer than .08 s, and a boot that trembles) |
| A fist round its haft | the widest gap in the ring of palm and fingers 135 degrees, a thumb's breadth is 90 (`hafts.mjs`, must be 0 beside the fist). An empty hand at rest hangs open: `fist(74, 15)`, never half a claw |
| The dead | skull on the floor, not in it; the face turned out so that it is seen from above; what they held lies flat beside them, nothing under or in the body, nothing further than 1.9 m (`fallen.mjs`, must be 0) |
| Skirts and gowns | the legs are IN them: knee, shin and heel push the hem out, no foot stands beside it (`round` in a foe's row, `rig.js`, `dangle`); looked at in stance, walk, run and every deed |
| Out of the face | nothing long inside a cone of 20 cm round the face for more than .15 s |
| Idle | one recording and `poise` over it ([`posing.md`](posing.md)); soles still (`feet.mjs`); breath 3.5 to 6 s; every 6 to 12 s something small that only this one does |
| Hurt | .25 to .5 s, never breaks an attack that has been told; four directions |
| Death | something gives first (knee, hip, neck), weight goes over, lands with the event `'fall'`, one settle, still by 2 s; lies on the floor, nothing in it or over it |
| Cloth | front flaps to 25 or 30 degrees, sides and back to 45 or 50; twice the damping you think right; comes to rest |

## What each class leads with

How each stands, goes, holds and strikes, with what was read about it: [`weapons_in_hand.md`](../briefs/weapons_in_hand.md).

Paladin the shield · Ranger the arrowhead · Wizard the staff · Necromancer the brow · Barbarian the chest · Dragoon the point of the spear · Totem Master the pole · Death Knight the sword's weight · Arcane Sorcerer the hand · Carrion Witch the crook · Bard the hip · Slime Lord nothing, it all arrives late · Boomerang Knight the front fist · Lancer the wall · Dragon Knight the horns · Gunner the shoulders · Monk the still centre · Rogue the knees · Ninja the front foot · Vampire the chin.
**The test:** black outlines, 100 pixels high, standing, walking, striking, dying: any two can be told apart.

## Rules

1. **No clip is shared** between two classes or two foes, nor its mirror, nor its retimed twin. A recording may be raw material twice only if cut, re-keyed and led differently (`unique.mjs` compares gestures).
2. **At .03 s it is still leaving the stance; no two of eight sampled moments are the same pose.** A pose that stands still is a puppet.
3. Three basic blows are three different ideas (one down, one across, one with the other hand, the foot or the whole turn), and they chain.
4. The weapon stops ahead of the front foot; never behind the own back, never between the own feet.
5. Every clip that hurts carries its event (`hit`, `cast`, `throw`, `jump`). The damage happens at that moment and nowhere else.
6. What is held sits in the palm, 100% in place; only its angle may lag. A palm turned up spreads its turn over the forearm.
7. Foes move wrong, each in one way of its own. A person of the town moves tired.
8. After the first contact with the ground a dead body is limp. What a dead hand drops falls with real gravity, bounces once, lies flat.
9. A leap has a crouch before it and knees that give after it. A landing without a give has no weight.
10. A turn on the spot steps; it does not spin.
11. **Every deed has an ending of its own.** What is held after the hit is what the eye keeps. Two deeds cut from the same seconds of the same recording are one deed, whatever was written on top.
12. **The damage falls where the weapon is.** In the picture of the event the weapon is before him and at the foe, not behind his head and not long past.
13. Whoever travels has steps under him: a dash or a charge is a run or a leap, never one boot that is pushed over the floor.
14. **Whoever has struck stands.** From the hit on, both boots are on the floor, or one flat and the other on its ball, and what was driven into the ground is in the ground: measured, 0 to 5 cm (`landed.mjs`; `landed.mjs <hero> deed=great` prints soles, weapon and hips over the floor). The Paladin's great stroke hung 12 to 23 cm in the air for half a second and its mace 36 cm over the stones; his makers had looked at it many times and seen a kneeling man. A clip says it with `soles` and `stones`.
15. **What is hit lies before him and is seen.** The breast turns to the foe at the hit; a shield swung out like a door does not cover the weapon from the front, and the head of a mace stands beside or before the boot, not behind it.
16. **A boot stands or it steps.** Inside a deed too: it is never pushed over the floor while the body turns above it. `glide.mjs` measures it (50 cm a deed, 100 a skill, the way of both boots while they touch): 31 of the Paladin's 69 deeds slid, the worst 2.9 m. A clip says it with `steps`, a hero with `moves.tread`.
17. **Arm and legs lie behind their shield.** No steel of the sleeve and no knee comes out on the painted side (`forearm.mjs` asks both): the arm did in 69 of 89 deeds, the knee in 16, the run and the guard among them, and nobody had seen it on the sheets before a critic did. The board gives way by itself (`passes()` in `arms.js`); what is left asks for a shield held a little higher.
18. **A man goes on two lines a hand apart, not on two rails.** Between the ankles: 12 to 32 cm walking, 2 to 28 running, 26 to 60 across in the stand and never more than nine tenths of a leg from boot to boot; each knee over its own boot (`stance.mjs`). The recordings all go wider than that, for the mannequin's hips are narrow and ours are not. The cure is a word in his own file, `moves: { track: { stand, walk, run } }`: so many metres nearer to the middle, each boot. The owner saw it before any test did.
19. **A boot goes round with its knee, on its ball.** A boot that stays where it was while the man over it turns and sinks ends as a hose with a boot at its end: 686 of them in the twenty heroes, and only one critic had seen one. The rule lies in the rig; what it cannot cure is a whirl without a step.
20. **Who falls, falls as things fall.** From 1 m up to the floor takes .45 s, not .1. What he drops leaves his hand while he is still falling.
21. **At peace the weapons are stowed** ([`gear.md`](gear.md), "Stowed"): standing, walking and running with free hands is a way of moving of its own, not the fight with the weapon left out. Drawing never holds up a blow. The Paladin is the first; how far it is stands there.

## The signature and the great stroke

The two movements a player waits for. What three critics learned from forty of them (`docs/critics/round7`):

1. **One picture that belongs to this hero alone**, at the moment of the blow (`cast` in the clip; the damage falls there), wide enough to be read from above at 120 pixels.
2. **The face, or what the head wears, is seen from 50 degrees above in the picture of the blow or in the two after it.** The neck gives back half of what the back bends.
3. **What is planted stays planted**: the point of a spear, a blade, a palm moves less than 3 cm until it is torn out; the body goes round it. Hips, knee, hand and point that are meant to be on the floor are on it by number (0 to 3 cm), and nothing that is held goes under it.
4. **Down in one or two pictures, up slowly.** From a full squat never under .25 s, chest over the foot before the hips rise, a hand or a knee pays for it.
5. **The last blow of a series has the widest outline.** Few large beats, one clearly the strongest; many even small ones look like a tremble.
6. **A held pose goes on**: it sinks, breathes, strains. Two like pictures after a blow are a puppet.

They stand in `signs: { signature, great }` of `src/anim/own/<class>.js`; `signed()` in `signatures.js` holds the hero until his last blow has fallen.

## Recorded or by hand?

Recorded motion (`assets/motion/*.bin`) for weight and walks; keys over it for the idea and the timing. Neither alone is good enough: a raw recording is slow and ordinary, hand keys alone are a puppet. The original recordings never go into the repository, only the converted `.bin` (`tools/motion/pack.py`).

**The clip leads** (the owner, 29 December 2026: "You should be using the clips more than doing this by hand"). A move begins as the bare clip: body, arms and timing as recorded. By hand comes only what no clip can know: the second weapon, which way a shield's face or an edge looks, the grip, something that would go through his body, a joint past what a man can do, his own proportions. A clip that does not suit is changed for another one, never bent until it does. Above every move stands which clip and which seconds it is, and every single thing done by hand. Whose clips they are: [`../CREDITS.md`](../CREDITS.md).

**A clip recorded on the spot has no speed of its own.** Its speed is read off the boot that carries, and a sprint touches the floor for so few pictures that this once went wrong: the Paladin ran at 5.7 m/s instead of 10.5 and the rest was made up as a surge of the whole body, 58 cm fore and aft every round (critics' round 8). After every new walk, run or charge: `node tools/tests/surge.mjs <hero>`, hips within a hand's breadth, and then look at the boots.

**A man runs with a quiet breast.** The owner, 30 December: "Their upper body/shoulders swing back and forth too much." The shoulder line of a heavy man at a run turns 25 to 30 degrees in all, never 90; the elbows stay at the ribs, the fists drive forward and not across. The jog of the library does neither, on its man as little as on its woman: `tools/motion/steady.py` quiets it and leaves legs and timing as recorded.

**Eight angles and one from above, every time** ("you can cut it down to 8 angles, and one from above" (the owner, 1 January 2027); before that it was sixteen). Whoever looks at a move, be it for a second, opens the WHOLE sheet: eight sides round the body at eye height, front first, and one from straight above, at nine moments or more, twelve is better: `tools/motion/lab/film.sh`, or `node tools/review/bench.mjs` with `round=9`. Never fewer, and never a few cut-out rows in place of the sheet. A move not seen like that is not finished and is not called so.

**A recording is fitted to the body before it is used.** It was made by a slim man with empty hands, or with a stick for a sword. On broader shoulders the same turns put the hands somewhere else, and nobody told him how large the shield is. `tools/motion/fit.py` puts the hands back where they were against the breastbone, straightens the back and lifts the hips for a camera that looks down fifty degrees. First done for the Paladin; the way, step by step, for the next hero: [`../briefs/paladin_state.md`](../briefs/paladin_state.md).

**A recorded fighter stoops and leans.** From a camera that looks down fifty degrees that is a hood without a face. The back is straightened before the recording is packed, and at the blow chest and nose come up once more.

**Weapon and shield quarrel, and three little poses settle it:** the shield swung wide like a door before the blow; down and out first on the way home, never edge-on across the throat; and the weapon beside him, seen, while he hides behind the shield. What is left `ward.mjs` works out, **after every change of a deed**.

## How it is made

```bash
node tools/review/judge.js /tmp/look paladin clips=swing1,swing2,swing3     # eight moments of each, with times
node tools/review/film.js  /tmp/look wolf "walk:.25,run@:.5,swing1:.3"      # a strip
node tools/review/bench.mjs /tmp/look paladin rows=hands                    # both hands from near by: standing, going, in every blow
node tools/tests/wrists.mjs; node tools/tests/twins.mjs; node tools/tests/faces.mjs     # broken wrists; skills that look alike; a weapon in the face
node tools/tests/hafts.mjs; node tools/tests/fallen.mjs                                 # a weapon beside the fist; how the dead and their things lie
node tools/tests/door.mjs; node tools/motion/ward.mjs paladin                           # a weapon through the own shield; how the shield makes way, worked out for every deed
node tools/tests/whips.mjs; node tools/tests/elbows.mjs; node tools/tests/inside.mjs    # an arm that flickers; an elbow wrung to a thread; a weapon through the own body
node tools/tests/motion.mjs; node tools/tests/grips.js; node tools/tests/webs.mjs; node tools/tests/pets.mjs only=wolf
```

Work of ten bodies at once: [`../briefs/animator.md`](../briefs/animator.md); where the heroes stand: HANDOFF 10.2 and the last round in [`../critics`](../critics).

## People of the towns

They talk with their hands; how is written in `src/anim/manners.js`. **Boots stay where they stand** while somebody talks, and no arm is held out straight: `node tools/tests/manner.mjs` measures both. A gesture begins in about .5 s and ends slower than it began; sadness sinks for 1.1 s. A greeting never ends with a straight arm and a flat hand. A laugh of somebody old, soft or proud stays on its feet (`chuckle`). The head goes with a bent back. A hand that is meant to reach the face reaches it (`touch`). No recording twice within three gestures. Then `node tools/tests/graces.mjs` and `node tools/tests/bounds.mjs`, both 0, and look at them from the front and the side.

## Right and wrong

| Right | Wrong |
|---|---|
| A hammer that goes up slowly, down in three pictures, and stays down | Up and down at one speed |
| Arms that come home by a different way than they went | The clip played backwards |
| A limp that a story explains | A limp as decoration on everything |
| One small loss of balance in a heavy blow | A dance |

## Checklist

- [ ] Eight moments of every clip looked at from the game camera; the hip leads, the feet hold
- [ ] **Both hands enlarged, in the stance and in every blow** (`rows=hands,fists`): no bent wrist, the fist closes round what it holds, the elbow goes where an elbow goes. In round 4 the makers and all three critics missed that nearly every wrist was broken; the owner saw it at first sight
- [ ] What the hand holds enlarged too: right way up, a finger round it, not through a palm. The Gunner's pistol was upside down for a whole round
- [ ] A minute of standing: `feet.mjs` without a `!` (no boot skates, no staff wanders, nobody pants)
- [ ] The way home after every blow: `home.mjs` without a `!`; no sheet shows it
- [ ] Every deed against the three blows and the two signs, from the hit on, by eye: no two end alike. `twins.mjs` takes in every form of a skill, the plain blows and the signs, but not how a shield or a book is turned
- [ ] The picture of the event of every deed that hurts: the weapon is there
- [ ] After the hit he stands: `landed.mjs` says 0 for him, and `deed=great` shows the weapon within 5 cm of the floor it was driven into
- [ ] Running, from the game's camera, from all sides: what he holds is seen, and so is his face
- [ ] No boot is pushed over the floor in a blow: `glide.mjs <hero>` and `glide.mjs <hero> skills=1` say 0
- [ ] Whoever has a shield: `forearm.mjs` 0, his arm and his knees are behind it
- [ ] He stands, walks and runs on two lines a hand apart: `stance.mjs` 0, looked at without weapon and shield (`bench.mjs ... bare=1`)
- [ ] At peace: stowed, and nothing of it in the body or the cloak
- [ ] Whoever has a shield: `door.mjs` 0. In 24 of 75 moves the Paladin's mace went through his own, and no eye had seen it on the sheets
- [ ] Contact picture alone tells what was hit and how hard
- [ ] Walk forward, back, left, right, and the turn; at walking and at running speed
- [ ] The three heaviest suits of the class: nothing goes through the body
- [ ] A signature or great stroke whose scene has changed: the body acts the new scene, not the old one (`signs_live.js` shows both together)
- [ ] The corpse: on the floor, not in it, not over it, from two sides
- [ ] `unique.mjs --all` 0, `wrists.mjs` 0, `hafts.mjs` 0, `fallen.mjs` 0, `whips.mjs` 0, `elbows.mjs` 0, `inside.mjs` 0, `twins.mjs` 0, `motion.mjs` no more turns over 60 than before, `grips.js` 0 wrong (`acting.mjs` and `motion.mjs` take the name as `only=<class>`; without it they measure everybody)
