# Round 34, group A: The Creature Animator

Seen: `keepers/`, `body/`, `smith/{talk,work,flow}`, `welcome/390x844`, enlarged where a fault was suspected. Pictures only; nothing was measured this time, "stands" means: on the sheets the boots are in the same place from the first picture to the last.
The jumps between the first and second picture of every row in `smith/flow` are the bench's (it fades in .06 s; the game in .5 to .75, `sign()` in `smithy.js`) and are not counted. That sheet therefore proves nothing about his transitions, neither good nor bad.

### npc_smith (Homunculus): 8 APPROVE
Round 33: 1 (strides on the spot in `cap`) CURED: `cap` is gone, `wave` is in its place, and boots, knees and hips stand in every talking row and in the welcome. 2 (`greet_4`, straight arm) CURED: in `wave` the elbow is bent from .21 to 1.49 and the hand goes up outside the head, the face stays free. 3 (`lays`) not cured, a should.
Works: over legs that stand the mass is in chest and shoulders: `roar` throws the head back, folds, comes up; `press` spreads low; the welcome goes from raised arms through the clap to the hand over the face and each is read at once.
1. [should] `wave` @.85 to 1.49: hand up and there it stays, drifting outward once; a wave has two beats → forearm in at 1.05, out at 1.25, in at 1.45, 15 to 20 degrees each.
2. [should] `face` @.07 to 2.23: ten pictures alike, chest and neck both bent so far that only the skull is seen from the game camera → neck back by 12 degrees, and one slow shake of the head from 1.0 to 1.7.
3. [should] STILL `lays` @.57 to .69: both hands fly to the height of the head for "I put it down before you" → arms at .7.

### npc_gems (Zafir): 8 APPROVE
Round 33: 1 (`ear` ends at the mouth) CURED: from .99 to 2.19 the hand is on his right, elbow out, fingertips at temple and ear, the face free from the front; from the side nothing lies over the mouth. 2 (boots in `cap`) CURED: they stand.
Works: `ear` and `light` are now two different things a jeweller does, one in and one up; both arrive in about .7 s and go home slower. `hail` into `tell` into `hear` flows without a jerk.
1. [should] `cap@.95` @.90 and 1.32: the forearm crosses his right eye, and the hand stands a hand's breadth before and over the turban and touches nothing → upper arm 15 degrees further out, fingertips to the edge of the turban at 1.0.
2. [should] `ear` @.99 to 2.19: 1.2 s one picture. He listens to a stone → at 1.5 head 5 degrees further to the hand, at 1.9 half back.

### npc_doors (Percy): 7.5 REJECT
Round 33: 1 (both greetings tread) CURED: in `waveR` and `cap` both boots stand from first to last, the hips over them.
Works: `waveR` is now a good greeting: up in .8 s, open palm, bent elbow, down by another way. `frame` and `knock` as before.
1. [must] his everyday `wave` (`act: ['wave', 'talk']` in `hollow.js`; `keepers/npc_doors`, row 3 last two pictures, row 4 first five, row 5 last five): the wrist is folded forward by about a right angle over an upright forearm, back of the hand up, fingers hanging: a hook, not a wave. The forearm goes to and fro and the hand never opens. It is the act he begins with, and it loops for seconds. I did not name it in round 33; it was my oversight. Cause: the hand-made loop `wave` in `src/anim/folk.js` (line 34) has keys for `aR` and `fR` and none for `hR`, so the hand keeps the direction it has when the arm hangs → give it `hR` along the forearm with a little lag, palm to the front: `[.22, .97, .10]` at 0, .6 and 1.2, `[-.20, .97, .10]` at .3 and .9, and take the arm down from [.5, .7, .3] to [.60, .25, .45] so that the elbow is bent; or put his recorded `waveR*.8` in its place, once, followed by a pause. Good when hand and forearm are within 25 degrees in every picture.
2. [should] `cap*.9` @.90 to 1.32: the forearm stands before half of his face → upper arm 15 degrees further out.

## Across all of them

A. **[must] The old loop `wave` has no key for the hand** (Percy; Marta has the same word in her `act`, look at her too). → as above, in one place.
B. **[should] `cap` hides an eye** (Zafir, Percy) → upper arm further out in the one word.
C. **[should] Held gestures without a second beat** (`ear`, `face`, the smith's `wave`).
D. For the bench: `flow` of the smith with the fades of the game (.5, .75 when something is broken off), or it goes on showing jumps that are not there.
