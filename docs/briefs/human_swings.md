# Swings a human body can make: the brief for whoever makes a hero's motion

The owner, 29 December 2026: *"You really need to look at the shoulder placement during his weapon swings. The second swing was much better before, the slam animation looks like he dislocates his shoulders, as does every swing alomst. Make sure it looks natural and human like and make sure he doesn't bend in ways that aren't natural."* And of the new clips: *"Here's a bunch of animation files you should try and use as well. Not all of them are meant for every character, but the weapon attacks and combo animations, walks, runs, etc. should be great. Also watch how those models how their weapons/shields and what not."* *"ESPECIALLY THE WEAPON SWINGS AND SHIELD STUFF."*

Read first: the ten rules in `CLAUDE.md`, [`../style/animation.md`](../style/animation.md), [`../style/posing.md`](../style/posing.md), [`ual_state.md`](ual_state.md), the paragraph "The Barbarian, stopped in the middle" in [`../HANDOFF.md`](../HANDOFF.md), and the two critics who are new: `.claude/agents/human-physiologist.md`, `.claude/agents/weapon-master.md`.

## What was wrong
The arms were told as directions (`aim`: upper arm, forearm, haft) while the breast hardly turned. So the arm did all the work and went where no shoulder goes: upper arm twisted 100 to 180 degrees about itself (80 to 100 is all there is), elbow behind the back, elbow folded to the wrong side. The old second swing (`git show 72cba254:src/anim/own/barbarian.js`, `swing2`) left the arm to the recording and turned the whole trunk: that is why it was better.

## How the figures in the owner's clips do it (measured, `tools/motion/kine_read.py list`)
| | |
|---|---|
| breast turns through the swing | 115 to 290 degrees within a third of a second (light-d 180, heavy-a 290, heavy-d 170, the ground pound 115), the hips 90 to 240 with it, one to two pictures AHEAD of the breast; never more than 45 between the two |
| upper arm | level to a little over it (90 to 110; the ground pound 166), 10 to 80 degrees in FRONT of the line of the shoulders; the furthest behind in any of the clips around the hit is 10 to 35; it swings because the breast swings |
| elbow | bent 50 to 65 in the wind-up, 5 to 25 at the hit: it opens, it is not locked |
| blade against forearm | 25 to 60 while it trails, 80 to 90 at the hit: the wrist gives late and then stands |
| free arm | goes the other way, back and out, as a counterweight; never hangs dead |
| feet | the step lands before the blade does; the back heel turns out with the hips |
| after the hit | the weapon runs on across him or round him, the trunk follows, and the next blow starts out of where it ended |
| shield, standing | forearm level across the front, the boss 25 cm over the belt, 35 to 45 cm in front of the breastbone, a hand's breadth to his left, looking 20 to 25 degrees out to his left; it covers collar bone to belt; the elbow is away from the ribs |
| sword, standing with it | hand low behind the hip, elbow back, point forward and up at the foe's throat |
| shield, striking | it does not fly away: it turns WITH the breast, comes back before him as the blade has passed, and in the wind-up it is what the foe sees |
| shield, running | before the breast, boss at the height of the heart, hardly moving; the sword arm trails behind |

Two things NOT to copy: they squat (this owner's heroes stand tall: hips never under .85 of the standing height in a blow, .93 when nothing is struck), and their free arm flies 60 to 80 degrees across and behind after the hit.

## The limits
`src/anim/human.js` holds the numbers. `moves: { human: {} }` in a hero's file makes the rig keep to them (`trunk`, `nape`, `collar`, `elbow` in `src/anim/rig.js`): the elbow goes round to where a shoulder can bear it, the shoulder rises and comes forward with the arm, hips follow a breast that turns further than 44 degrees. **That is a net, not a way of working**: a deed that hangs in the net looks caught. `node tools/tests/human.mjs <hero>` must say 0; `only=slam v=1` shows the ranges, `at=slam` picture by picture.

## How to make a deed now
1. Take a RECORDING of a real swing that goes the way the blow goes. The set of the hero holds the archive's clips; the owner's own (98, `<npz>/kine/*.npz`, already read) are dealt with `python -I tools/motion/kine_read.py deal <npz>/kine <hero> <raw> name=clip[,from,to][,mirror]`, then `fit.py`, `pack.py`. Mirror (`~`) gives the left hand the right one's swing.
2. Let hips, breast AND THE STRIKING ARM be the recording's as far as they go. Correct with `up` (trunk) and `aim` (arm) only what the weapon needs: haft square in the fist, edge first, down at the hit. An arm that is told must be told with the breast turned: if the hand has to go further round, turn the breast, not the shoulder.
3. The first key of an aim pulls the arm from second 0: put `[t, REC]` before it.
4. Look: front first, then both sides, back, above, at full size. Then the numbers.
5. Finished means: `human.mjs` 0, and `edges hafts wrists inside arrives landed home jerk shiver whole weight folded seams feet ankles` as good as before, and you have SEEN every picture.

## The order of force (what a physiologist and a fencing master look for)
Foot, hip, breast, shoulder, elbow, wrist, weapon: each starts one to three pictures after the one before, each stops before the next one does. Wind-up at least as long as the blow. Both hands overhead: the shoulders rise to the ears, the back arches at most 20 degrees, the elbows stay in sight beside the head, the hafts hang down behind the skull no further than the nape. A blow to the ground comes out of bending hips and knees, never out of arms alone.
