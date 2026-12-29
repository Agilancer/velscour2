# Round 2: Critic 2, Elena Morales (weight and motion), the twenty heroes

Seen: `twenty`, `move` and `peace` sheets of every hero, `numbers.txt`, and for what stills cannot show the code that was filmed (`src/anim/rig.js`, `stir.js`, `stand.js`, `stand/<hero>.js`, `own/<hero>.js`). Pass: both scores 8.5 or more.

**Breath, from the code, not from the pictures.** `respire()`: in .38, out .47, rest .15, eased at both ends; spine -1.2 and chest -2.3 degrees, collarbones 2.6 degrees with .12 s lag, neck and head hold the face level. That is a breath and no sine wave. It holds for all heroes except the Death Knight, whose breath is switched off on purpose.
**Weight shift, from the code.** Every hero goes from his first pose to a second one and back, each joint later than the one below it. The second pose only lets the pelvis come back to 63 % on the same leg; no hero ever really stands on the other leg except for the short `shift` fidget.
**Not verified for anybody:** boot speed in m/s, floor penetration, the loop seam. The idle strip is one still a second for eight seconds; in it no boot leaves its place.
**Fixes** are written in the words of the stand files: directions [outward, up, forward], angles [forward, to his left, left side up].

## paladin
- **Idle Standing Score:** `8.8 / 10`
- **Overall Motion & Pose Score:** `8.5 / 10`
- **Verdict:** `APPROVE`
- A real pillar leg, elbow at the ribs, mace laid back to the shoulder, shield off the breast. The best idle of the shield bearers.
- **Actionable Fix List:**
  - `[cast, 0.53 to 0.73 of 0.80 s] | aR, fR, aL | After the sign he stays with the shield out and the mace across his breast; the last picture is not on the way home, so the last tenth of a second must carry all of it | start the return at 0.52, arms half way home at 0.68`
  - `[swing1, 0.03 to 0.19] | hips, chest | From rest to overhead to hit in .16 s: a heavy mace has no time to be heavy | hold the top (0.13) two frames longer, hit at 0.26, chest leads the arm by 2 frames`
  - `[armed idle, front left] | fR, hR | The mace head stands against his brow and cheek | fR out from .12 to .22, or hR out .22 to .34, until there is background between head and mace`

## ranger
- **Idle Standing Score:** `7.6 / 10`
- **Overall Motion & Pose Score:** `7.8 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- Her weight, her feet and her line are good. The bow is not: it goes through her.
- **Actionable Fix List:**
  - `[armed idle, his left / back left / back / back right] | hL, fL | The lower limb of the bow enters at the left hip and its tip and string come out through the back of the cloak | turn the bow in the fist so that the lower limb passes outside the left thigh: hL from [.34,.52,.78] to about [.10,.80,.58] and fL out .26 to .38; the lower tip must end in front of or beside the knee, 8 cm off the cloth`
  - `[walk, back, 0.00 to 0.75] | hL | The same tip stands out of the cloak in the walk | the same turn of the bow in the walk's hold`
  - `[armed idle, near: right hand] | fingR, tipR | The free hand is a stiff paddle, all fingers one straight wedge | curl fingers 25 and tips 30 degrees, thumb to the forefinger`
  - `[game camera, front] | head | Hair hides the eyes; only the nose and mouth are seen | head pitch 3 to -3`
  - `[hurt, 0.07 to 0.33] | chest, root | Head goes back, but pelvis and boots hardly answer | root 4 cm back by 0.07, chest -10 degrees, back by 0.30`

## barbarian
- **Idle Standing Score:** `8.6 / 10`
- **Overall Motion & Pose Score:** `8.7 / 10`
- **Verdict:** `APPROVE`
- Upright, broad, dangerous. swing1 and swing2 are the best heavy blows here: wide preparation, long arcs, the trunk goes with them. Axes nearly straight ahead, as the owner wants.
- **Actionable Fix List:**
  - `[armed idle, front and low] | fL, fR | Both arms do the same thing at the same height, and seen straight from the front the pose is nearly a mirror | keep both hafts forward, but drop the left fist 7 cm (fL up -.34 to -.46) and bring the right one 5 cm back`
  - `[armed idle, his left] | hL, hR | Long axes held by the end lie level, as if they weighed nothing | heads 8 to 10 cm below the fists: hR up .16 to -.02, hL up .10 to -.06`
  - `[hurt, 0.11 to 0.27] | fL, hL | The left axe jumps up to stand vertically before his face: he salutes the blow | keep the left fist below the breast, haft no steeper than 45 degrees`
  - `[cast, 0.19 to 0.43] | chest, aL | Quarter of a second without any change | let chest and left arm go on 4 degrees through the hold`

## monk
- **Idle Standing Score:** `8.2 / 10`
- **Overall Motion & Pose Score:** `7.9 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- Plumb and centred, as he should be. Peace, with both hands folded before the belt, is excellent.
- **Actionable Fix List:**
  - `[armed idle, front / back / from above] | aR, fR | Upper arm .46 outward and the forearm goes straight sideways: the staff is held away from him at the length of the arm, and he carries it instead of it carrying him | plant it 15 cm nearer: aR [.30,-.94,.14], fR [.55,-.10,.83]; elbow bend 70 to 80 degrees`
  - `[walk, front, all ten pictures] | aR, fR | The same stretched arm carries the whole staff off the floor like a lantern, and it does not move | hold it at the balance, fist beside the hip, shaft 20 degrees forward; or set its foot down on every second step`
  - `[swing1, 0.12 to 0.28] | hips, chest | Only the arm strikes; boots, hips and breast stay as they stood | hips 12 and chest 25 degrees to the right at 0.12, through to 20 degrees left at 0.24, hips 2 frames before the chest`
  - `[swing2, 0.12 to 0.29] | root, chest | A poke with the lotus and no weight behind it | root 8 to 10 cm forward on to the front boot, right shoulder 20 degrees ahead at the hit`
  - `[armed idle, from above, his left] | fL, hL | The book juts forward like a tray, more than half of it beyond the hand | bring it in across the belly: fL [-.75,.02,.66]`

## necromancer
- **Idle Standing Score:** `8.6 / 10`
- **Overall Motion & Pose Score:** `8.3 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- The idle passes: a cold post of a man, the wand forgotten on a straight arm. The hand at the breast in peace is well found. The motion is what fails.
- **Actionable Fix List:**
  - `[hurt, 0.07 to 0.33] | chest, head, root | Eight pictures, hardly any difference: he is not hit | chest -12, head -8 with 2 frames lag, root 5 cm back at 0.07; skull hand thrown 10 cm out`
  - `[swing1, 0.11 to 0.36] | hips, chest | The arm goes up and down, the coat stands still | chest 18 degrees back at 0.19 and 15 degrees through at 0.28, hips 2 frames earlier`
  - `[armed idle, left behind / his left] | hL, fL | The wrist is bent back by about 80 degrees under the skull: a waiter's hand | raise the forearm: fL [-.04,.38,.92], so that the wrist needs no more than 55 degrees`
  - `[run, game camera] | head, chest | A bald crown and no face | head 6 degrees up in the run`
  - `[armed idle, game camera front] | head, neck | The brow just hides the eyes | neck 6 to 3, head 4 to 1`

## gunner
- **Idle Standing Score:** `9.0 / 10`
- **Overall Motion & Pose Score:** `8.6 / 10`
- **Verdict:** `APPROVE`
- One hip carries him and one sees it from every side; two arms with two different jobs, both near the ribs. This is what I ask for.
- **Actionable Fix List:**
  - `[swing1, 0.08 to 0.26] | clavR, chest | He shoots from the hip and nothing but the forearm knows of it | at the shot: right collarbone 4 degrees back, chest 5 degrees to the right, home in 6 frames`
  - `[armed idle, front right] | fR, hR | From this side the muzzle covers throat and breast | hR out .32 to .42`
  - `[hurt, 0.12 to 0.26] | aR | The pistol stays aimed while he folds | let the muzzle fall 20 degrees at 0.12`

## wizard
- **Idle Standing Score:** `8.3 / 10`
- **Overall Motion & Pose Score:** `8.2 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- Weight and book are right and he looks up from it as a reader does. swing2 and swing3 have a real step and a real arc.
- **Actionable Fix List:**
  - `[armed idle, front / half high / from above] | aR, fR | Upper arm .47 outward, forearm straight sideways: the staff stands at arm's length and nobody leans there | aR [.30,-.94,.14], fR [.55,-.12,.83], staff foot 15 cm nearer the right boot`
  - `[walk, front and game camera] | aR, fR | The staff is carried off the floor on the stretched arm, frozen for the whole round; an old man would lean on it | set its foot down with the left boot, lift it with the right, 20 degrees of swing`
  - `[swing1, 0.18 to 0.33] | hips, chest | Arm and staff fall, the trunk stays square | chest 20 degrees back at 0.14, 15 through at 0.24`
  - `[hurt, 0.07 to 0.35] | chest, root | Too little: the head nods and it is over | chest -10, root 5 cm back at 0.07`

## totem_master
- **Idle Standing Score:** `8.6 / 10`
- **Overall Motion & Pose Score:** `8.5 / 10`
- **Verdict:** `APPROVE`
- Of the four with a staff the one who really stands at it: the forearm falls towards the pole, the hip goes to it. The blows have time and weight; in the cast the pole is driven down and the body goes after it.
- **Actionable Fix List:**
  - `[armed idle, front] | aR, fR | Still long in the arm (.44); a third of his weight cannot hang there | pole foot 10 cm nearer: aR [.34,-.93,.14], fR [.55,-.40,.73]`
  - `[peace, his right side and front] | fL, hL, fingL | The hand meant for the belt knot hangs before it like a hook, with air behind it | fL [-.62,-.36,.70], 6 cm back on to the knot, fingers curled 20 degrees over it`
  - `[run, front, 0.00, 0.06, 0.53] | aR, hR | The pole swings across the leading knee and shin | keep its foot 15 cm outside the right boot: hR out +.15`
  - `[walk, front] | aR, fR | The pole is carried at arm's length and never touches the ground | plant it with every second step`
  - `[hurt, 0.14 to 0.33] | root, chest | The pole swings more than the man | root 4 cm back, chest -8 at 0.08`

## arcane_sorcerer
- **Idle Standing Score:** `8.6 / 10`
- **Overall Motion & Pose Score:** `8.2 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- A clean S from the right boot to the head, arms near the body, orb and wand both free of it.
- **Actionable Fix List:**
  - `[swing3, 0.33 (hit)] | aL, fL | At the very moment of the hit the orb stands before his face | left hand 20 cm lower and 10 cm out at 0.26 to 0.43`
  - `[swing3, 0.13 to 0.43] | aR, chest | The wand arrives at 0.13 and then does not move for .3 s, through the hit | draw back at 0.13 (elbow 90 degrees, chest 20 right), reach out only at 0.27, let it sink 5 degrees after`
  - `[armed idle, near: left hand / left behind] | fingL, tipL | The orb should hang over an open palm; the hand under it is a fist | open the fingers to 10 to 15 degrees of curl, thumb away`
  - `[hurt, 0.07 to 0.33] | chest, root | Nearly the same picture eight times | chest -12, root 5 cm back at 0.07, wand 15 degrees up with 3 frames lag`
  - `[swing1, 0.17 to 0.33] | hips, chest | A pointing arm; hips stay | hips 8, chest 15 degrees through before the arm`

## rogue
- **Idle Standing Score:** `8.8 / 10`
- **Overall Motion & Pose Score:** `8.3 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- The idle is alive from all sides: narrow, side on, the two knives at two depths, waist and hip in a true curve. The run is the best of all twenty. The walk is not on that level.
- **Actionable Fix List:**
  - `[walk, side, 0.00, 0.33, 0.75] | thighL, shinL and the right pair | The knee comes up until the thigh is close to level, the boot hangs a hand above the floor: a stage creep at 2.2 m/s, not a walk | thigh at most 30 degrees forward in the swing, boot 4 to 6 cm over the floor`
  - `[walk, all rows] | aL, aR | Both arms are frozen in the guard while the legs march | chest 6 degrees against the hips, left forearm 8 cm of swing`
  - `[hurt, 0.11 to 0.33] | chest, root | Hardly there | chest turns 15 degrees away, root 5 cm back at 0.07`
  - `[swing2, 0.03 to 0.15] | aR, chest | No preparation to be seen | one picture with the elbow 12 cm behind the ribs at 0.08`
  - `[peace, his right side] | fL, hL | The left hand hangs a few centimetres before the buckle | 5 cm back, thumb behind the belt`

## vampire
- **Idle Standing Score:** `8.9 / 10`
- **Overall Motion & Pose Score:** `8.6 / 10`
- **Verdict:** `APPROVE`
- Hips, breast and head each turned their own way, the cup level, the rapier as if forgotten. The hip roll of 8 degrees is really visible. The best pose for the character screen.
- **Actionable Fix List:**
  - `[swing1, 0.03 to 0.26] | hR, fR | The way of the tip has corners and a small zigzag at its top: the wrist corrects itself just before the hit | one smooth curve from low outside to the thrust, no key between 0.11 and 0.24`
  - `[swing1, 0.18] | hips, root | Arm out, boots together, nothing of a lunge | right boot 20 cm forward, root 10 cm after it, by 0.20`
  - `[armed idle, front left game] | hR | The blade vanishes behind the coat from this side | hR out .60 to .72`
  - `[cast, 0.21 to 0.38] | fL | The cup covers the face for .2 s | stop it below the chin, tilt it instead`

## lancer
- **Idle Standing Score:** `8.3 / 10`
- **Overall Motion & Pose Score:** `8.3 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- Feet, trunk and the lance under the arm are right, and the thrusts step in. But nobody can see that the door weighs anything.
- **Actionable Fix List:**
  - `[armed idle, front and back left] | chest, clavL, aL | The heaviest shield of the game hangs on the shoulder that is the higher one, on an upper arm .48 outward, well off the body | chest roll 5 to 1, left collarbone 4 degrees down, aL [.34,-.93,.12]; upper edge of the door within 6 cm of the pauldron`
  - `[armed idle, front game / front left game / half high] | sh | The door hides the left leg and half the breast from the camera that counts | turn it 15 degrees more to the left (sh yaw 50 to 65), so that belt and left knee show`
  - `[walk, all rows] | aL, chest | The door travels as if it hung on a rail | 3 cm of drop at every left footfall, 2 frames late, chest leaning 3 degrees against it`
  - `[swing1, 0.12 to 0.28] | aR, hips | The lance is hardly drawn back before it goes out | elbow 20 cm behind the ribs at 0.12, hips 15 degrees closed`
  - `[swing1, 0.28 to 0.46] | hR, fR | A lance of three metres stands level on a stretched arm for .2 s | point sinks 6 to 8 degrees after the hit, elbow back first`

## slime_lord
- **Idle Standing Score:** `7.7 / 10`
- **Overall Motion & Pose Score:** `7.8 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- The mace that is only let hang is the best relaxed arm of the twenty. The other one is the waiter I have asked to be rid of.
- **Actionable Fix List:**
  - `[armed idle, his left / from above / front right] | aL, fL, hL | A full jar as big as his chest stands on one flat palm at breast height, clear of the body all round. The stand file says it rides on the hip; in the picture it does not touch him | lower it 18 cm and bring it in until the glass lies against ribs and hip bone: aL [.30,-.93,-.20], fL [-.10,-.45,.88], fingers round the foot, jar tilted 8 degrees towards him`
  - `[armed idle, front] | hips, spine, chest | With such a load on the left the whole trunk should answer to the right; it stands straight | chest 4 cm to the right, spine roll 1 to 5, left collarbone down 3`
  - `[swing1, 0.16 to 0.63] | hips, chest, root | Arm up, arm down beside the leg; the body looks on, and the mace lands at his own boot | chest 25 degrees back at 0.28, 20 through at 0.39, root 8 cm forward, the hit at knee height half a metre before him`
  - `[swing1, 0.39 to 0.74] | all | After the hit .35 s with nearly no change | let the jar arm swing 8 cm on, hips settle 3 cm`
  - `[walk, front] | aL, fL | The jar floats beside him on the palm | on the hip as in the idle, .1 s behind the pelvis`

## death_knight
- **Idle Standing Score:** `8.6 / 10`
- **Overall Motion & Pose Score:** `8.2 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- The slab lies on the shoulder, the right hand is under the guard, the left at the end of the grip. A post with a sword on it: right for him. No breath by design; the code gives him a slow shift instead, and the strip shows him all but motionless for the first four seconds. For a dead man I accept that.
- **Actionable Fix List:**
  - `[swing2, 0.38 to 0.54] | aL, fL, hL | The left hand has left the grip and stays before the breast as an empty fist, while the right alone swings the heaviest blade of the game | keep the left on the end of the grip from 0.22 to 0.87, or give the free arm a true counter-swing out to the left`
  - `[swing1 and swing2, yellow line] | hR, fR | The way of the tip is a row of corners: a notch at the bottom of swing1, a hook at 0.38 to 0.54 of swing2. Such a mass cannot change its way like that | smooth the wrist keys, one arc from top to floor, one from right to left`
  - `[hurt, 0.09 to 0.29] | chest, root | He takes one pose and keeps it for .2 s | go on 3 degrees in the chest, root 3 cm back, sword 2 frames after`
  - `[run, side] | chest | A flat upright run with that slab on the shoulder | 6 degrees more forward lean, 2 cm heavier drop at each footfall`
  - `[armed idle, front] | boots | 37 cm is the widest stand of all; allowed, but both boots turned out look planted alike | right boot out 22 to 18, so that the left leg reads as the one that carries`

## dragon_knight
- **Idle Standing Score:** `8.7 / 10`
- **Overall Motion & Pose Score:** `8.6 / 10`
- **Verdict:** `APPROVE`
- She stands into the front leg, the sword waits low at the hind hip and points at the foe. swing2 has a wide step, an opened shield and a level cut: very good. Peace, with the fist behind the hip, has real pride.
- **Actionable Fix List:**
  - `[hurt, 0.07 to 0.37] | root, chest | The shield rises, she herself hardly moves | root 5 cm back at 0.07, chest -10`
  - `[cast, 0.12 to 0.37] | hR | The tip draws a small tangled knot before the breast | one clean circle, 40 cm across, no change of direction between 0.20 and 0.37`
  - `[armed idle, front left game] | sh | From this side the shield covers her from chin to knee | shield 6 cm lower or 10 degrees further out`
  - `[swing1, 0.03 to 0.21] | chest | From low guard to overhead to hit in .18 s | the top (0.09) two frames longer`

## dragoon
- **Idle Standing Score:** `8.7 / 10`
- **Overall Motion & Pose Score:** `8.4 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- Tall, no shield, both hands on the shaft, one clear diagonal from the right hip to over the left shoulder: a silhouette nobody confuses. The full turn of swing2 and the weight of swing3 are good, and his flinch is one of the few I can see. It fails on the walk: the spear stands in his face.
- **Actionable Fix List:**
  - `[walk, front, 0.33 to 0.75] | aR, fR, hR | The spear is steeper than in the idle and its head crosses the face; at 0.42 and 0.67 hardly any face is left | keep the slope of the idle: shaft 45 degrees or flatter, head at least 20 cm outside the left ear for the whole round`
  - `[run, front, 0.00 and 0.60] | hR, fL | Shaft upright close to the face | the same line, 15 degrees flatter, lower end behind the right hip`
  - `[swing1, 0.03 to 0.29] | hR, fR | The way of the point has a square corner: level out, then straight down | one thrust along one line, the drop after the hit no more than 10 degrees and rounded`
  - `[cast, 0.12 to 0.31] | hips, chest | Nearly the same picture for .2 s | hips 12 degrees through, chest following 2 frames late`
  - `[armed idle, front game] | head | Brow and hair hide the eyes from the camera that counts | head 5 degrees up`

## ninja
- **Idle Standing Score:** `8.5 / 10`
- **Overall Motion & Pose Score:** `8.2 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- Narrow, side on, both hands on the grip and the upper one right under the guard. The run with the sword trailing is the best use of a blade in motion here. The first blow has no beginning, and the spell is no gesture.
- **Actionable Fix List:**
  - `[cast, 0.11 to 0.42] | aL, fL, hips, chest | He stands in his guard; three pictures I cannot tell apart, the tip moves a hand's width | a true sign: left hand off the grip to before the breast at 0.11, chest 15 degrees round, out towards the foe at 0.18`
  - `[swing1, 0.00 to 0.17] | hips, chest | The hit comes with almost no wind-up | hips 12 and chest 20 degrees back by 0.08, hit at 0.20`
  - `[swing1, 0.28 to 0.64] | hR, fR | On the way home the tip draws a tangle | one curve back into the guard, no change of direction`
  - `[swing2, yellow line; 0.17 to 0.44] | hR, aL | Corners in the way of the tip; the left hand leaves the grip and at 0.44 is flung up over the head | round the corners; free hand no higher than the shoulder, back on the grip by 0.60`
  - `[armed idle, his left and his right] | thighR, thighL, pelvis | Front knee bent, boots far apart front to back: at the edge of what the owner calls crouching | boots 8 cm closer, pelvis 3 cm up`
  - `[armed idle, his left and his right] | hR | The blade stands before the face from the side; the stand file means it level at the cheek, the picture shows it nearly upright at the breast | tip 25 degrees further forward`

## carrion_witch
- **Idle Standing Score:** `8.1 / 10`
- **Overall Motion & Pose Score:** `8.0 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- The lantern arm is right: it hangs, it has weight, and it swings after her in the blows and in the run. The crook arm is the opposite.
- **Actionable Fix List:**
  - `[armed idle, front / front left / from above] | aR, fR | The crook stands at arm's length (.46 outward, forearm straight out to the side). It should be her third leg; nothing leans on it | aR [.30,-.94,.14], fR [.55,-.12,.83], crook 15 cm nearer, trunk 3 to 4 cm over it`
  - `[walk, front, all pictures] | aR, fR | The crook is carried clear of the floor on the same stiff arm | plant it once a round with the left boot, hand travelling 25 cm back past the hip while it stands`
  - `[swing1, 0.11 to 0.27] | hips, chest, root | The arm lets the crook fall sideways; hips and boots stay | hips 15 degrees and chest 25 back at 0.11, through by 0.19, root 6 cm into the front leg`
  - `[hurt, all pictures] | chest, head | Eight nearly equal pictures | chest -10 and head -8 by 0.07, lantern 3 frames late, home by 0.35`
  - `[armed idle, front game] | head | Hair hides the face from the camera that counts | head 6 degrees up`
  - `[armed idle, front left] | crow | The crow covers cheek and chin | 5 cm further out on the shoulder`

## boomerang_knight
- **Idle Standing Score:** `8.6 / 10`
- **Overall Motion & Pose Score:** `8.4 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- One boomerang cocked over the shoulder with the elbow at the ribs, one waiting low: large shapes, clear even from above. swing3 and the cast use both arms and are good. Close to a pass.
- **Actionable Fix List:**
  - `[walk, game camera 0.18 to 0.46; walk, front 0.28 to 0.64] | aL, fL, hL | The low boomerang hangs across the left shin and boot on every step. Whether it goes through I could not verify; it reads as if it did | hand 10 cm further out, blade turned 25 degrees outward`
  - `[swing2, 0.10 to 0.24] | aR, clavR | The left arm strikes, the right stays frozen overhead | right elbow 15 cm back and down against the blow, home 3 frames after it`
  - `[swing1, 0.15 to 0.22] | hL | The left boomerang drops across his own shin at the hit | hold it outside the thigh`
  - `[swing1, 0.00 to 0.15] | hips, chest | Too little wind-up | hips 12, chest 20 degrees back by 0.07, hit at 0.18`
  - `[armed idle, front left] | hR | The fist covers cheek and mouth | 6 cm further out`

## bard
- **Idle Standing Score:** `8.9 / 10`
- **Overall Motion & Pose Score:** `8.3 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- One of the best stands of the twenty: the hip carries him, the head lies aslant, both hands have business on the lute. Peace, thumb in the belt, is just as good. The run spoils it.
- **Actionable Fix List:**
  - `[run, side, 0.00 to 0.13 and 0.53 to 0.60] | aR, fR | The right hand leaves the lute and sticks out stiffly before him | keep it on the body of the lute, elbow at the ribs, 4 cm of bounce`
  - `[run, side, 0.20 to 0.40] | hR | The hand stands up flat like a stop sign | wrist straight, fingers closed round the edge of the lute`
  - `[swing1 and swing2, 0.10 to 0.38] | hips, chest | The arm goes high and strums, the trunk looks on | hips 10 and chest 18 degrees with the stroke, head thrown 5 degrees after it`
  - `[hurt, 0.07 to 0.15] | chest, root | He hardly notices the blow | chest -10, root 5 cm back, lute pulled to the breast`

## Faults shared by several heroes
- **The flinch is too small:** ranger, necromancer, wizard, arcane_sorcerer, rogue, dragon_knight, carrion_witch, bard; death_knight holds one pose. Cure for all: chest -10, head -8, root 4 to 5 cm back within .07 s, props 2 to 3 frames late.
- **A staff at arm's length, carried through the walk like a lantern:** monk, wizard, carrion_witch; milder totem_master. Elbow to the ribs, staff 10 to 15 cm nearer, planted once a round.
- **Blows of the arm alone, hips and boots looking on:** monk (swing1, swing2), necromancer, wizard, arcane_sorcerer, slime_lord, carrion_witch (swing1), bard (swing1, swing2).
- **No wind-up, hit within .13 to .2 s:** paladin, dragon_knight, ninja, boomerang_knight (swing1), rogue (swing2).
- **Corners in the way of the tip:** death_knight, vampire (swing1), dragoon (swing1), ninja, dragon_knight (cast).
- **Props without weight:** slime_lord (jar), lancer (door); slightly barbarian (axes).
- **The face is lost:** hair, brow or helmet in the game camera: ranger, ninja, carrion_witch, dragoon. A prop before it: dragoon (walk), arcane_sorcerer (swing3).
- **Nobody really changes legs:** the second pose of the idle only brings the pelvis back to 63 % over the same leg.
- **Not verified for anybody:** boot speed against the floor, soles through the floor, the seam of the loops.
