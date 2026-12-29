# Round 5, Critic 1: Viktor Kovalenko (sculpt, rig, deformation, grip, clipping)

Second look at the three heroes sent back in round 4 (Paladin, Vampire, Carrion Witch), and a first look at Wenna Tolliver's fourteen acts. Seen: for each hero `stand16.jpg`, `peace16.jpg` and the first two rows of `moves_1.jpg` (walk, walk at peace, run, run at peace, six moments each, from the front only); for Wenna `stand16.jpg`, `front_1.jpg` and `side_1.jpg` (every act in four moments from 20 degrees right of front and from her right side; there is no `front_2` or `side_2`, all fourteen acts lie on the one sheet each). Blender, the game's own models on the game's own rig, plain lamp; grey weapons are not counted. Every tile of every peace sheet was cut out at 2x, hands and whatever looked doubtful at 4x to 9x (`scratchpad/cuts_viktor5/`). Nothing below is reported that was not confirmed on a cut-out. A hero passes at 8.5 or more with nothing CRITICAL; Wenna's acts are scored as a set, 8 = would ship. Scores in half points.

**Not on these sheets, so not judged:** walk and run from the side and from behind. Whether an arm goes through what hangs on the back (the Vampire's cup, the Witch's lantern and crook) while walking cannot be closed from six front tiles.

### paladin: 8.0 REJECT

Works: standing at peace the fault is cured from thirteen of sixteen sides: the mace hangs steep from the belt down the front of the left thigh, the arm hangs behind it with clear air between (tiles 3 to 7, 11 to 15), the fist is closed and whole, nothing torn; the armed stand is untouched and still good.

Round 4 MAJOR (left hand against the stowed mace): **STILL**, in two places.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MAJOR | left fist over the stowed mace, running at peace, `peace.runPose` | `moves_1` row 2, right half, all six moments (cut out at 4x and 8x): the fist rides on top of the haft. At 0.12 and 0.82 the haft comes straight down out of the bottom of the fist, at 0.35 and 1.05 the pommel lies in the hollow of the hand. He runs carrying the mace by its pommel like a lantern. The cure wrote the forearm forward and down (`fL` [.46, -.52, .72]), which is exactly where the grip hangs (`hip.at` z .13) | `src/anim/own/paladin.js`, `peace.runPose`: `fL` [.46, -.52, .72] to [.34, -.06, .94] (forearm level as the right one runs, fist at the lower ribs, 25 cm over the pommel), `aL` [.50, -.86, -.06] to [.44, -.86, -.24] (elbow behind the grip). Then all six moments again: grey must show between fist and pommel in each |
| MAJOR | left fist and stowed mace, standing, seen from behind, `peace.aL`/`fL`/`hL` | `peace16` tiles 8, 9, 10 (cut out at 4.5x): STILL. Arm and haft hang in one line seen from behind, the forearm hides the upper haft, and the head dangles from under the fist: from behind he carries it in his left hand, head down. Tiles 1 and 16: the haft crosses before the knuckles; there the whole haft is seen from the belt, so it reads as hung, but only just. Taking the arm back did not help these views, only a difference in height or to the side can | take the hand out of the haft's line upward: thumb behind the baldric at the lower left ribs: `aL` [.26, -.95, .06], `fL` [-.48, .12, .87], `hL` [-.62, .36, .70], in `peace` of `src/anim/stand/paladin.js` and in `peace.stance` of `src/anim/own/paladin.js` (both carry these three). From behind the mace then hangs alone beside the thigh. Check tiles 1, 9, 10 and the walk |
| MINOR | left arm, walking at peace, `peace.moves.keep.left` | `moves_1` row 1, right half, all six moments (4x): the left arm is held still behind the haft while the right one swings; the pommel lies over the vambrace in every moment. Nothing goes through, but one side of him is dead | goes away with the row above (a forearm at the baldric does not swing); if the arm stays hanging, `keep.left` [0, .85, .35] to [0, .60, .35] |
| MINOR | stowed mace in the run | `moves_1` row 2, 0.12 and 0.82: the mace hangs plumb and stiff a hand's breadth outside the tabard while the trunk leans and rolls; it neither sways nor lags | let it follow the thigh by a third, or lag 6 degrees behind the hips (`hip` in `src/anim/arms.js`) |
| MINOR | baldric | `stand16` tiles 9 to 11: STILL the strap ends as a cut stub over the cloak at the right shoulder | sink the end into the hood when the mesh is next opened |

Highest-impact fix: `peace.runPose.fL`: lift the running fist off the pommel. Then give the standing hand a place above the grip.

### vampire: 8.5 APPROVE

Works: the right hand now lies on the waistcoat. From his left (tiles 3 to 5) the fingers stand a finger's breadth proud of the cloth and not in it; from his right (tiles 12 to 14) the elbow sits at the side seam and the forearm closes onto the coat; from the front it is a hand at the buttons. Walk and run at peace: both arms free, nothing through coat or blade from the front.

Round 4 MAJOR (right hand hanging before the waistcoat): **CURED** (tiles 4 to 6 and 12 to 14). The cure broke nothing: no claw, no cuff through the coat, the lapel is whole.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | stowed goblet and left hand | `peace16` tiles 1, 2 (7x) and 8: the upturned cup hangs directly behind the left cuff and glove; from the front its white bowl stands round the hanging hand, from behind it covers the wrist. Nothing touches (tile 5: a hand's breadth of air), but hand and stowed thing share a place | my round 4 fix (cup 8 cm to his left) was wrong and would make this worse. Instead: cup to the other side of the blade, onto the right kidney under the blade's line: 20 cm to his right, same height (`peace` of `src/anim/own/vampire.js`). Clears the left hand and the point at once |
| MINOR | stowed blade and goblet | `peace16` tiles 8 to 10 (5x): STILL the last hand's length of the blade ends under the cup's bowl | cured by the row above |
| MINOR | stowed hilt | `peace16` tiles 5, 6, 13, 14: STILL the basket stands 15 cm behind the right shoulder blade | tip the sword 8 degrees until the basket lies on the shoulder cape |
| MINOR | goblet, `armed.fL` | `stand16` tiles 1 to 3: STILL it covers the left breast and lapel | `armed.fL` x -.12 to .04 |

Highest-impact fix: none stands between him and the game. Next: the cup across to the right kidney.

### carrion_witch: 8.5 APPROVE

Works: at peace she is now a woman with her hands folded on her skirt from every side: elbows beside the ribs, forearms slanting down, wrists straight, fingers on the cloth below the buckle; the stoop is hers and no longer a lurch; the crook lies along hair and skirt. The armed stand is untouched.

Round 4 MAJOR 1 (both forearms level before the belly): **CURED** (tiles 4 to 6 and 12 to 14, cut out at 5x; no hand in the belly, no finger through the other hand).
Round 4 MAJOR 2 (stowed crook standing off the back like a tail): **CURED** (tiles 5 and 13: its foot is 10 to 15 cm behind the skirt at knee height, was 35 to 40).
The cures broke nothing: the left elbow, now further back, clears the lantern by a hand's breadth (tiles 4, 5).

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | stowed lantern | `peace16` tiles 5 to 7 and 9: STILL it hangs on nothing behind the left hip, and the crook's shaft now runs down its inner edge (tile 9) and behind it (tile 6) | 8 cm toward the spine side is taken by the crook: move it 6 cm to her left and 6 cm lower instead, onto the belt line outside the shaft (`peace` of `src/anim/own/carrion_witch.js`) |
| MINOR | crook over the head | `peace16` all tiles: the crook and the hanging skull stand half a metre over her head and leave the tile at the top | slide the staff 20 cm down its own line: the foot to mid shin, the crook's bow at the crown |
| MINOR | crook in the run at peace | `moves_1` row 2, 0.35 and 1.05 (3.4x): the staff follows the chest's twist; its lower half swings a forearm's length out past the right hip and back, stiff as a plank | hang it from `spine`, or hand on half of the chest's yaw only |
| MINOR | folded arms | `peace16` tiles 1, 2, 16: the two forearms make one even V, same slant, same bend | one hand over the other and off the middle: `peace.fR` [-.60, -.56, .57] to [-.66, -.48, .58], `hR` up by the same; `peace.aL` x .24 to .30 |
| MINOR | crook before the face, armed | `stand16` tiles 12, 13: STILL crook and bones stand before face and raven from her right | `armed.fR` z .79 to .70, x .60 to .68 |

Highest-impact fix: none blocks. Next: slide the crook down its line so that it no longer leaves the picture.

### wenna: 6.0 REJECT

Works: shoulders and elbows bend as a person's do in every act, no arm is locked or reversed, the weight shifts under `strap` and `heft`; `weigh` and `heft` read at once, at phone size and close; nothing but one hand (below) goes into the body.

What the model does to the set: she carries a coil of rope at the right hip where the brief has a satchel, a fur strap for it over the **left** shoulder, cuffs rolled to the elbows, and no scale. `weigh`, `tally`, `tell`, `aside`, `hand` do not care. `heft` gains: she lifts the coil, and that is what one sees. `rummage` lands on the coil and reads as looking the rope over, but its right hand was written to go into a bag that is not there. `scale`, `squint` and `sort` are each about a thing she does not hold (scale, letter, bundle) and are mime. `strap` hitches the shoulder that has no strap. `no` keeps "her eyes on the scale": she looks down at nothing and hides her face while she refuses.

Per act (F = `front_1`, S = `side_1`, moments by their time):

| Severity | Act, channel | What is seen, where | Concrete fix (`src/live/folk.js`) |
|---|---|---|---|
| CRITICAL | `rummage`, key 1 `aR`/`fR` | S 0.53 and 3.67 (cut out at 9x): the right forearm ends as a wedge at the skirt: wrist and hand are inside the hip, behind the apron panel. F 0.53: the forearm disappears behind the coil. A limb through the body, for half the loop | key 1: `aR` [.30, -.90, .20] to [.30, -.86, .36], `fR` [-.20, -.80, .56] to [-.30, -.68, .66], add `hR` [-.3, -.75, .6]: the hand lies on the front of the coil, 8 to 10 cm further forward. Look from her right side at 0.53 |
| MAJOR | `wring`, `aR`/`fR`/`aL`/`fL` | F and S, all four moments: the hands never meet. The right arm hangs out to the side with a limp hand, the left forearm hangs over the coil, 25 to 30 cm between them. It reads as nothing; nobody wrings anything | right forearm across before the navel, left hand onto it below the rolled cuff: key 1 `aR` [.36, -.80, .48] to [.22, -.84, .50], `fR` [.30, -.70, .64] to [-.46, -.10, .88]; `fL` [-.60, -.30, .74] to [-.40, .02, .92], add `hL` [-.6, -.6, .5]; key 2 `fR` [-.40, -.16, .90] with `chest` yaw -10 to -4 (the twist); keep the outward flick for key 3 only: `aR` [.40, -.78, .48], `fR` [.44, -.60, .66] |
| MAJOR | `sort` = `count` = `weigh` | phone-size line-up and 3x cut-outs: from the front all three are two hands before the belt, from her side all three are two level forearms. `sort` and `count` cannot be told apart at any size; `weigh` differs by a palm turned up | `count` is the older, shared act: take it out of her list. `sort`: bundle hand to her left and still, the right hand deals out to the side: `fL` [-.50, .16, .84] to [-.16, .10, .98], add `hL` [-.1, .1, .99]; key 2 `aR` [.34, -.70, .62], `fR` [-.20, .20, .95] to [.40, -.20, .90]; key 3 `fR` back to [-.40, .14, .90] |
| MAJOR | `tell` = `hand` (and the first half of `aside`) | F and S 0.30 to 2.10 of `tell` against 0.37 to 1.87 of `hand`: one picture: right hand low before the coil, left arm hanging. `hand` reaches only at 2.63, and with a drooping hand, palm down (S 2.63): she offers the back of her fingers | `hand`: reach at breast height with an open palm and hold it: key 1 `aR` [.20, -.40, .90] to [.20, -.30, .93], add `hR` [0, .08, 1]; make it three keys so that key 1 stands for a third of the loop. `tell`: add `hR` [0, .2, .98] to key 1 and [.3, .3, .9] to key 2, widen key 2 `fR` [.14, .30, .94] to [.34, .36, .87] |
| MAJOR | `no`, `aR`/`fR`/`aL`/`fL`/`head` | F and S, all four moments: the flat hand stands at breast height close to the body with the left hand hovering over it; from her side the two hands cup something small. It reads as a second `weigh`, not as a refusal; the head (pitch 20, yaw 6) hardly moves | flat hand forward at shoulder height, left arm out of the picture, head shaken: `aR` [.30, -.70, .64] to [.30, -.52, .80], `fR` [.10, .30, .95] to [.10, .52, .85], `hR` [.05, .95, .3]; `aL`/`fL` to [.24, -.92, .30] / [-.20, -.60, .78]; `head` [8, -14, 0], key 2 [8, 14, 0], key 3 [10, -10, 0] |
| MAJOR | limp wrists: every key without `hL`/`hR` (eleven acts of fourteen) | S of `sort`, `count`, `tally`, `tell`, `hand`, `squint`, `scale`, `rummage` 2.63, `heft` (left): the forearm is level or raised and the hand hangs from it, 50 to 90 degrees down, fingers to the floor: a begging dog's paws. `scale` S 0.63: forearm upright, hand level: the wrist at its stop | give every raised forearm its hand: `h?` = the forearm's own direction with y lowered by .15 (a wrist at rest is bent 10 to 15 degrees, not 60). `scale`: `hL` [-.2, .5, .85] |
| MAJOR | `scale` | F and S: a pinch held up beside the face holds nothing; at arm's length it is mime, at phone size a limp hand in the air | either hang a scale in it (a 12 cm brass balance on a string, as a tool of hers for this act; `TOOLS` in the same file shows the way), or leave `scale` out of her waiting list until there is one. Not a pose problem |
| MAJOR | `strap`, `aL`/`fL` | F 0.70 to 4.80: the left hand goes to the right breast, where the model has no strap (it lies over the left shoulder). S 0.70, 2.07: the hand hovers 10 to 15 cm before the breast and touches nothing | mirror it and bring it home: right hand to the left collarbone, on the fur strap: `aR` [-.10, -.70, .70], `fR` [-.69, .66, -.34], `hR` [-.9, .3, -.2]; left arm hangs (`aL` [.24, -.94, .22], `fL` [0, -.94, .34]); `root` and `chest` roll mirrored. Starting values: look from her side until the palm lies on the strap |
| MINOR | `squint`, `aR`/`fR` | F and S 0.57, 1.73: an empty hand at arm's length, wrist dropped; from her side it is `hand` held higher | hand on the eye line, palm toward her: `aR` [.20, -.34, .92] to [.20, -.14, .97], `fR` [0, .20, .98] to [-.06, .34, .94], `hR` [0, .5, .87]. Reads fully only with a letter in it |
| MINOR | `tally`, `fR`/`fL` | F 0.37: the right hand lies before the collar like a hand on the heart, the left hangs out at breast height; the hands are 20 cm apart and count nothing | fingertips together before the breastbone: `fL` [-.44, .56, .70] to [-.58, .50, .64], `fR` [-.20, .74, .64] to [-.50, .56, .66], `hR` [-.8, .1, .6] |
| MINOR | `aside`, `aR`/`fR` | F 2.13, 2.97: the hand stands over the head and 25 cm out to the side: a wave to somebody far off, not a thumb over the shoulder | lower and nearer: `aR` [.50, -.30, .80] to [.44, -.50, .74], `fR` [.30, .86, -.40] to [.20, .88, -.35], add `hR` [.3, .2, -.9] |
| MINOR | `heft`, `aL`/`fL` | S 0.47, 1.43 (5x): the left hand hovers a hand's breadth before the coil, wrist limp; from the front it seems to lie on it | `aL` [.10, -.76, .64] to [.10, -.84, .52], `fL` [-.80, -.30, .52] to [-.80, -.38, .42] |
| MINOR | hanging left hand, `fL` [-.20, -.60, .78] in `tell`, `hand`, `squint`, `aside` | S of all four: the resting arm hangs forward with the palm turned to the front and the wrist cocked back, the same in four acts | let it hang: `aL` [.24, -.94, .22], `fL` [.02, -.92, .38] |
| none | `weigh` | F and S: right palm up before the belt, left hand picking over it, a finger's breadth of rise and fall. Reads. No hand in the rope | keep; it is the measure for the rest |

Arms out sideways: only `wring` (right arm, cured above). Hands in the rope: `rummage` left fingers lie in the turns of the coil at 0.53 (acceptable, it is what she handles); nothing else.

Highest-impact fix: `rummage` key 1, the hand out of the hip. Then the wrists (one rule for eleven acts), then `wring`, then part the doubles.

## Across all of them

1. **A cure looked at standing only.** The Paladin's fist was taken off the mace in the stand and set on its pommel in the run by the same change (`peace.runPose`). What is cured at peace has to be shown standing, walking and running before it is called cured.
2. **What hangs at a hip and the arm of that side share one line** from dead front and dead back (Paladin tiles 8 to 10; Vampire's cup behind the left glove, tiles 1, 2, 8; Wenna's hands and the coil). Moving the arm back or forward does not part them in those views; only height or a place across the body does.
3. **Hands with no direction of their own hang limp** (Wenna, eleven acts). `aL fL aR fR` without `hL hR` gives paws whenever the forearm is level or raised. One rule cures it.
4. **Acts written for things the model does not carry** (Wenna: satchel, scale, letter, bundle; five acts). Write to the model that is there, or hang the thing on it first.
5. **Doubles inside one set** (Wenna: `sort`/`count`/`weigh`, `tell`/`hand`, `no` beside `weigh`). Each act needs a zone of its own: belt, breast, shoulder height, out to one side.
6. **A hand that should touch hovers a hand's breadth off** (Wenna `strap`, `heft` left, `tally`). Round 4 number 1 again: it was judged from the front, where everything lands on the body; look from the side.
7. **Stowed gear on nothing, STILL** (Witch's lantern, Vampire's hilt), and the Witch's crook still stands half a metre over her head.
8. **Not shown:** walk and run at peace from the side and from behind, for all three heroes.

| Name | Score | Verdict |
|---|---|---|
| paladin | 8.0 | REJECT |
| vampire | 8.5 | APPROVE |
| carrion_witch | 8.5 | APPROVE |
| wenna (acts) | 6.0 | REJECT |
