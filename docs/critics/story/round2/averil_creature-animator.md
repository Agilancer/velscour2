# Round 2, Averil Stroud: the Creature Animator

Judged from the two sheets, enlarged, against my own round 1. `motion.mjs` still cannot be run from this worktree (the module `playwright` is not found), so there are no machine numbers. Points marked "code" were read in the source, not seen on a picture. Of the foe's three musts the boots and the beaten picture are cured, and the sweep itself; only its warning is not (point 1, now a "should", because the blow reads). Both musts of the townswoman are cured.

### averil: 8 APPROVE
Works: she steps now: in `steps` .73 the back boot is off the floor and the weight is over the front one, in `thrust` .87 there is one long line from the back toe to the point; `reap` really sits down on the back knee and the blade goes round at shin height; `yields` is a clear picture, knee down, sword as a crutch, face still seen.

1. [should] `reap` .32 to .55, the warning: STILL the blade is level at the height of the hip, tip a little higher than the hand at .55. With the low crouch, the sword behind and the briar arm in front it is also nearly the outline of `steps` .30 to .52; at 120 pixels only the distance and the mark on the floor tell them apart → bring the tip down behind her to 15 to 20 cm over the floor from .36 to .68. `fR`/`hR` y are lower than before and the blade still does not follow, so look at what the sword adds in the hand and turn `hR` until the picture is right (start with y -.85). Leave `steps` as it is.
2. [should] the end of the duel (code): `over()` in `quest/steps.js` still puts the townswoman in her place after 1.1 s, while `yields` needs .92 s for the head to sink and its first breath ends at 1.55. So the best new picture is held a moment and then a standing woman is there → wait 1.8 s when she has lost, and let the last .3 s be a rise (`root` y from -.50 to -.10, chest over the front boot first, the sword pushing), or change her behind the first line of talk.
3. [should] `yields` 1.09 to 2.39: the breath cannot be seen, six pictures alike; the sword point also moves on over the floor by a few centimetres while it carries her → chest 6 degrees and shoulders 2 cm per breath, the head a tenth of a second late; fix the point on the floor from .50 on (`stones`) and let the hand move round it.
4. [should] `hurt`: STILL eight pictures nearly alike. The keys ask for a step back of the right boot, but on the sheet neither boot leaves its place and hip and chest hardly answer; only the blade lifts by some degrees → find out what swallows it (the weight of the layer, or the planting of the feet); the picture at .10 must show the chest 12 degrees back and the right boot in the air, at .20 the boot 15 cm further back.
5. [should] walk and run: STILL the blade tips from about 10 to about 60 degrees below level and back once a stride, the hand rising from the hip to the waist with it → hold it 35 to 40 degrees below level, 8 degrees of swing at most, a tenth of a second behind the step. `thrust` 1.27 and `reap` 1.47 likewise: on the way home the tip rises above the hand; let it go home low.
6. [should] the deaths, which the duel never plays (code: she is spared at 2 in a hundred of her life): `dieF` 1.93 ends face down, only hair to be seen; `dieB` from 1.41 the head is hidden behind the shoulders and she STILL looks beheaded; at `dieB` .36 the blade crosses face and briar. A "must" on the day she can fall → turn the skull 50 degrees out in both; in `dieB` roll the chest 40 degrees towards the sky from 1.4 to 1.9; open the hand by .35.

### folk_averil: 8 APPROVE
Works: she stands straight at last, the standing leg nearly stretched, chest over hips; the walk, 1.07 s at 1.3 m/s with a step of about 70 cm, is unhurried, heel first, trunk upright, the sword quiet on the back; from the side nobody takes her for the fighter in her crouch.

1. [should] `talk` .44 to 2.07 s: STILL six pictures alike, both forearms held out as if she carried a tray, the living briar pushed at the listener → the briar arm stays down; right hand only: up at .35, palm turned over at .9, down by 1.4; head nods 4 degrees at .5, looks away 12 degrees at 1.7.
2. [should] walk, both arms: the briar arm swings through as far as the other one, twigs behind the hip in pictures 2 and 3 and the hand well before the belly in 6 and 7. She holds it away from her because it is alive → briar arm 3 degrees each way, elbow bent 25 and carried; right arm 8 to 10.
3. [should] the row "run": .40 s a round at 5.3 m/s is the walk wound up, the legs would whirr. Her own row sets the change to a run at 9 m/s, so she has no run at all → see to it that nothing sends her faster than 2 m/s; if she must hurry once, give her a jog of .70 s at 3 m/s.

## Across all of them

1. Keys that are written and do not arrive in the picture: the step in `hurt`, the low blade in the warning of `reap`, the breath in `yields`. After every change look at the picture, not at the number.
2. Held poses that stand still: `yields`, `talk`, and still the second half of `waits`.
3. The sword has no resting line of its own: it flaps in the walk and points up on the way home from two blows.
