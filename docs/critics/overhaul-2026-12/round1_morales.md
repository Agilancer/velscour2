# Round 1, Critic 2: Elena Morales (gameplay and character animation), the twenty heroes

Seen: for every hero the sheet of twenty views, the sheet of moves (walk, run, three blows, cast, hurt) and the sheet at peace; the measured numbers; the stand files and `rig.js`/`stir.js`.
"view" names the tile of the sheet, "f .38" the time under the frame. A pass needs 8.5 in both scores.

**Not verified**, because stills cannot show it: boots sliding at true pace, the seam of a loop, the staff wandering over 60 s. The shape of the breath (in .38, out .47, rest .15; clavicles and arms .12 s late) was read in the code, not watched. The fixes are proposals in numbers; none was tried.

Where a fix says "hurt, common" it means: peak at .08-.10 s, chest -10 deg pitch and 6 deg roll away from the blow, head following .04 s later by 8 deg, hips.z -.05 m, free boot back 12-15 cm, all home by .36 s.

## paladin
- **Idle Standing Score:** `8.8 / 10`
- **Overall Motion & Pose Score:** `8.2 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - swing3 | aR, fR, hit event | The blow is counted while the mace is still straight overhead (f .38, red); it is down only at f .50. Contact comes about .1 s before the iron | Bring the low pose from .50 to .38-.40, or move `hit` from .38 to .47; keep the wind-up
  - swing3 | hR | The tip path is kinked above the head (f .15-.27), so the mace dithers before it falls | One arc: drop the keys between .15 and .27, one apex key at .26
  - walk | root.y, stride | Longest lunge of the armoured men; the head drops visibly at the contact (side, f .00 and .82 against f .28) | Stride -10 %, round .92 to .84 s, vertical travel of the head at most 5 cm
  - cast | chest, aL | Parked with the shield out from f .53 to .73, nothing moves | Moving hold: chest 2 deg and shield 3 cm further over those .2 s, then home

## ranger
- **Idle Standing Score:** `8.3 / 10`
- **Overall Motion & Pose Score:** `8.1 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - Idle | hips, chest | From the front the legs read as equal; hips only -5.1 deg on average, 3.4 in the chest | hips roll -7 to -9, chest 4 to 6; second pose `over` .56 to .63, hips -3 to -5
  - Idle | fL, hL (bow) | The upper limb crosses neck and jaw in the low view and in the whole idle strip | hL x +.15 to .20 outward and the upper tip 12 deg forward, until the limb passes a hand's breadth beside the cheek
  - swing1-3 (shots) | chest, clavR, aR | The string is drawn by the arm alone; the trunk stays nearly still | Draw: chest yaw 12 deg away and clavR -6 deg back by .05-.12; at the release (.27) chest +5 deg, string hand 15 cm on past the ear
  - hurt | chest, head, root | The trunk twists and the bow swings, but head and centre of mass stay where they were | hurt, common

## barbarian
- **Idle Standing Score:** `8.8 / 10`
- **Overall Motion & Pose Score:** `8.3 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - swing3 | aL, aR, fL, fR | A huge leap and wind-up, then both axes stop at chest height with bent elbows; no follow-through (f .38-.72) | Carry both heads through to knee height by f .45, elbows 15-20 deg from straight, chest pitch +12 deg more, then back
  - swing3 | all | The same picture from f .50 to f .72: a frozen hold | Moving hold: hips sink 3 cm and rise again, heads drift 5 cm; shorten the hold to .14 s
  - swing3 | hit event | At f .27 the axes stand at head height and at .38 they are down; the hit at .31 is on the early side | hit .31 to .35
  - Idle, second pose | hips, chest | `over` .55 with hips 3 and chest -1 deg is nearly an even stand | over .62, hips 5, chest -3

## monk
- **Idle Standing Score:** `8.4 / 10` (his evenness is intended and suits him; it is not held against him)
- **Overall Motion & Pose Score:** `7.8 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - Idle | hL, book grip | The book hangs in the air: only its rear edge lies on the palm (near "left hand", and from above) | Move the book 9-11 cm back along the forearm so that its middle is over the wrist; fingers over the far edge
  - Idle | aR, fR | The lotus covers half his face from front right, level and near | Foot of the staff 12 cm further out, shaft leaning 6 deg away from him
  - swing1-2 | hips, chest | The arm strikes alone, the trunk stays square; in swing1 the lotus passes before his own face (f .37) | hips yaw 15 deg by .08, chest 25 deg by .12, arm after them; path of the head 25 cm further out
  - swing1 | fR, hR | Snatched home between f .28 and .46 | Way home .30 s, eased at both ends
  - walk | aR, staff | The staff is carried a hand above the floor and never set down | Plant it with every second step, foot of the staff fixed for .35 s, or carry it plainly slanted under the arm
  - hurt | chest, head | The recoil is small and the staff leaves the floor without taking any weight | hurt, common; the foot of the staff stays planted

## necromancer
- **Idle Standing Score:** `8.4 / 10`
- **Overall Motion & Pose Score:** `8.1 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - Idle | fL, hL (skull) | The skull sits at chin height: it hides jaw and neck in the low and front-left views | Lower it 9-10 cm, to the breastbone, and 5 cm forward
  - Idle | head, neck | From the game camera (front, game) mostly the bald crown is seen; neck and head add up | neck 12 to 6, head 9 to 4 (second pose 6/6 to 4/2)
  - Idle | hips | -4.5 deg on average, hidden under a long coat | hips -6 to -9, second pose -3 to -5 at over .63
  - hurt | chest, head, root | A small twist, the head does not answer | hurt, common; the skull lags .06 s behind the hand

## gunner
- **Idle Standing Score:** `8.9 / 10`
- **Overall Motion & Pose Score:** `8.5 / 10`
- **Verdict:** `APPROVE`
- **Actionable Fix List (polish):**
  - swing2 | aL, fL | The left pistol fires from close to the chest while the right one stays up: the weakest shot | Left forearm 20-25 deg further out at the shot, chest yaw +10 to the right, right barrel sinks 15 deg
  - Idle | hR | From front right the barrel passes under his chin | Muzzle 8 deg outward
  - swing1 | clavR, chest | The recoil lifts the gun (f .20) but the shoulder does not take it | clavR -4 deg and chest -3 deg within .04 s, home by .16 s

## wizard
- **Idle Standing Score:** `8.4 / 10`
- **Overall Motion & Pose Score:** `7.8 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - Idle | aR, fR | The star of the staff hides half his face from front right | Foot of the staff 12 cm out, shaft 6 deg away from the head
  - Idle | hL, book | Same floating book as the monk's: held by its rear edge | Book 9-11 cm back on the forearm
  - swing2 | aR, fR, hR | A good lunge, but the staff hardly moves; its path is a small squiggle | Staff head from behind the shoulder to 70 cm before the chest, arc of 80-90 deg, arriving .04 s before the cast
  - swing1 | chest, aR | The staff only tips over | chest yaw -15 to +15, head of the staff travels at least 60 cm
  - walk | aR, staff | Rigid, off the floor, never planted | Plant every second step, fixed for .35 s
  - run | fR | The staff is carried level in one hand without any weight | Butt under the armpit, head 25 deg up, shoulder 3 deg down on that side

## totem_master
- **Idle Standing Score:** `8.6 / 10`
- **Overall Motion & Pose Score:** `7.6 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - cast | root, chest, aR, aL | Practically nothing happens: from f .23 to f .73 one and the same pose, the pole lifted and set down again | Lift 25-30 cm by .17 with chest -8, stamp at .29 with hips 6 cm down and chest +12, idol thrust 25 cm forward at .29, shake of 2 deg after it
  - run | aR, fR | The heaviest thing in the game is held level in one hand and swings 30-40 deg with every stride | Pole on the right shoulder or under the arm; swing at most 8 deg, chest roll 4 deg under it
  - run | fL, idol | The idol balances on an open palm at full run | Idol pressed to the ribs: fL turned in 40 deg, fingers closed
  - walk | aR | The pole floats a hand above the floor | Plant every second step, fixed for .35 s
  - Idle | aR | The pole's face hides half of his from front right | Pole 10 cm further out

## arcane_sorcerer
- **Idle Standing Score:** `9.0 / 10`
- **Overall Motion & Pose Score:** `8.5 / 10`
- **Verdict:** `APPROVE`
- **Actionable Fix List (polish):**
  - swing3 | aL, fL | The orb passes before the face (f .33 and .43) | Path 12 cm lower and 10 cm out
  - cast | boots, chest | Wide straddle at f .27, held without life from .11 to .35 | Boots at most 50 cm apart; chest goes on 3 deg, orb 4 cm during the hold
  - hurt | head, root | He turns his trunk aside, but the head and the weight stay | hurt, common, at two thirds of the size

## rogue
- **Idle Standing Score:** `8.9 / 10`
- **Overall Motion & Pose Score:** `7.9 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - walk | root, stride | A lunge at every step; the trunk stays behind the leading boot (side, f .18-.28 and .64-.73) | Stride -12 %, round shorter by the same share, chest +3 deg forward
  - walk | aR, fR | The right arm is locked, bent at the ribs, and does not answer the legs | aR swing +-10 deg against the left leg, forearm .06 s later
  - swing1-2 | hips, chest, aR | Blows close to the body; the tip of swing1 draws a loop a hand wide | hips yaw 20, chest 30, reach +25 cm at the hit, elbow at 20 deg from straight
  - hurt | chest, head, root | Hardly to be seen at game size | hurt, common
  - Idle | chest, clavL, clavR | The stillest but one of the twenty (at most 4.4 % of the picture changes in 8 s; the bard has 13) | Breath amplitude 1.0 to 1.2, the blade hand turns 6 deg every 3-5 s

## vampire
- **Idle Standing Score:** `8.8 / 10`
- **Overall Motion & Pose Score:** `7.3 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - walk, run | spine, chest, head (roll) | The whole trunk leans some 10 deg to his left in every frame, the head with it (walk front, walk back, run back): he falls sideways | Take the stand's roll out of the gait: mean roll of chest and head 0, +-3 deg swinging with the steps
  - swing1 | hR | At the hit (f .18, .19) the blade points up; it is down at f .26 | hit .19 to .25, or the low key .06 s earlier
  - swing1-2 | aR, hR | The tip path has sharp corners | At most one key between wind-up and hit; tangents of the wrist smoothed over .08 s
  - cast | chest, aL | A small gesture with the cup, unreadable at game size | Cup from the breast to arm's length (40 cm), chest yaw 15, head after it
  - Idle | fL (goblet) | The cup covers collar and chin in the low view and in the idle strip | 7 cm lower, 4 cm to his left

## lancer
- **Idle Standing Score:** `8.0 / 10`
- **Overall Motion & Pose Score:** `7.7 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - Idle | aR, fR, clavR | A lance longer than himself is held level by one wrist at the hip; the shoulder shows no load | Butt under the armpit, shaft along the forearm; clavR 4 deg down, chest roll +2 to that side
  - Idle | hips, chest | -4.3 and 2.0 deg behind a big shield: he reads as a post | hips -7, chest 5; second pose over .55 to .63, hips -2.5 to -5
  - Idle | aL, shield yaw | From front left, half high and low the shield hides half the man | Shield 12 cm out and turned 12 deg more, so that breast and leading knee show
  - hurt | chest, shield, root | The least of all twenty: only a slight turn | hurt, common; in addition the shield driven 12 cm back into the body and up again
  - Peace | aL | Fist on the hip with the upper arm at .62 | aL out .62 to .42, elbow 15 deg back

## slime_lord
- **Idle Standing Score:** `8.7 / 10`
- **Overall Motion & Pose Score:** `7.7 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - swing1 | aR, fR, hR | The hit is at .37, but the mace stands upright at head height from f .39 to f .63 and never comes down: nothing is struck | Down stroke from .28 to .37, head of the mace to knee height at .42, chest pitch +14, hips 5 cm down
  - swing1 | hips, chest | He only lifts his arm; the trunk stays square | hips yaw -18 to +12, chest .05 s after them
  - swing3 | hit event | At the hit (.43) the mace is already behind the left shoulder | hit .43 to .36
  - hurt | belly, jar | It reads, but the mass stops dead | Belly and jar swing on for .15 s, 4 deg, one swing back

## death_knight
- **Idle Standing Score:** `7.0 / 10`
- **Overall Motion & Pose Score:** `7.4 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - Idle | hR, fR, sword | The slab does not lie on the shoulder: from above, front and low it hangs a hand's breadth outside the pauldron, held up by the wrists | Blade 10-12 cm inward until the flat touches the pauldron; clavR 4 deg down under it
  - Idle | aL | Upper arm .65 sideways, forearm level across the chest: the pull of the second hand lifts what the file sets at .30 | Second hand 12 cm further down the grip or off it; aL out at most .40 measured
  - Idle | breath | `breath: 0` in own/death_knight.js falls through `G.breath || 1.7` in rig.js to one breath in 3.7 s: the dead man pants faster than nearly everybody (read in code) | `G.breath ?? 1.7` with a guard for 0, or `breathe: 0`
  - Peace | hips, chest, boots | Nearly even: hips 1.8, chest -2.0, boots 38 cm | hips 6, chest -4, over .70, boots 32 cm
  - cast | aR, chest | Only the left hand makes a gesture, sword and trunk stay | chest yaw 15 and sword 20 cm up by .15, down with the cast

## dragon_knight
- **Idle Standing Score:** `8.7 / 10`
- **Overall Motion & Pose Score:** `8.5 / 10`
- **Verdict:** `APPROVE`
- **Actionable Fix List (polish):**
  - hurt | chest, shield, root | Only a nod behind the shield | hurt, common; shield 10 cm back into the body
  - swing3 | chest, aR | The thrust is small beside the first two | Reach +20 cm, chest yaw +12 deg at the hit
  - Peace | aR, chest | Fist on the hip with the upper arm at .58, chest roll only 1.0 | aR out .44, chest roll 4
  - Idle | aL, shield | The shield covers her left half from front left and low | Shield yaw +8 deg outward

## dragoon
- **Idle Standing Score:** `7.8 / 10`
- **Overall Motion & Pose Score:** `7.9 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - Idle | hR, fL (spear) | Shaft and head lie across his face: over the eye in the low view and the whole idle strip, beside the nose half high, before the face from front left (game) | Turn the shaft 14-16 deg outward (hR x -.52 to -.72, y .78 to .64) or lower the upper hand 14 cm, so that it passes over the outer edge of the left shoulder
  - walk | same | The same bar before the face, front f .42-.67 | Follows from the stand; check again
  - swing2 | hips, hit event | A full turn; at the hit (.40) his back is to the foe and the spear is behind him (f .38) | hit .40 to .58 (spear forward at f .62), or start the turn .15 s earlier
  - cast | chest, aL, aR | The spear is lifted a little and set back | Lift 30 cm by .12, thrust the butt down at .20 with hips -5 cm and chest +10
  - Idle | hips | -4.3 deg on average | hips -7, second pose -3 to -5 at over .63

## ninja
- **Idle Standing Score:** `7.8 / 10`
- **Overall Motion & Pose Score:** `7.9 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - Idle | aR, aL | Measured .88 and .50 sideways. It is a real two-handed high guard and no light prop, so I do not call it a T-pose; but nobody waits for minutes like that | aR out to .60, both elbows 12-15 cm lower, blade still level, at the height of the collarbone
  - Idle | hR, hilt | Hands and guard cover the mouth from front right and stand beside the face from the front | The same lowering; guard 15 cm forward of the chin
  - Idle | hips, knees | -2.2 deg, nearly even weight, both knees bent (his left): the nearest to a crouch of the twenty | over .64 to .70, hips -7, bearing knee within 8 deg of straight
  - cast | boots, root | A squat with wide legs, f .26-.49, the sword aimed all the while | Boots at most 50 cm, hips 8 cm higher, left hand off the hilt for the sign
  - swing1 | hR | The tip path is a tangle | One arc from high right to low left, no key between .08 and the hit
  - walk | knees, aR | Bent-kneed, the blade locked at the cheek | Passing knee within 12 deg of straight; blade gives 4 deg with every step

## carrion_witch
- **Idle Standing Score:** `8.5 / 10`
- **Overall Motion & Pose Score:** `8.0 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - Peace | fL, fR, hL, hR | Both hands float before the belly as loose claws, touching neither each other nor anything (peace, views 1, 2 and 4) | Right hand over the left wrist, both 8 cm nearer to the belt; or one hand on the lantern's strap
  - swing2 | aR, fR, chest | The crook hardly moves, only the lantern swings | Head of the crook at least 70 cm forward, chest yaw 20 deg before it
  - hurt | chest, head | A slight sway of the crook, no recoil | hurt, common; foot of the crook planted; lantern swings on for .4 s
  - Idle | head | At game angle hair and the crow leave almost nothing of the face | head 5 to 0, chest 10 to 7; crow 4 cm further out on the shoulder
  - run | aR | The crook is carried level in one hand | Head 25 deg up, butt under the arm

## boomerang_knight
- **Idle Standing Score:** `8.7 / 10`
- **Overall Motion & Pose Score:** `8.5 / 10`
- **Verdict:** `APPROVE`
- **Actionable Fix List (polish):**
  - swing2 | aR, chest | The left arm strikes, the right one stays frozen at the shoulder with its boomerang upright | Right elbow back 15 deg and chest yaw 15 deg against the blow
  - swing1 | hR | Small corners in the tip path between f .15 and .28 | Smooth the wrist over .08 s
  - walk | aR | The right arm stays at the shoulder for the whole round | 4-6 deg of give, .08 s after the hips
  - run | fL, fR | Both boomerangs are held out before the thighs and widen him in the front view | Tips 20 deg back and down
  - Idle | hips | 4.7 deg on average | second pose 3 to 5 at over .62

## bard
- **Idle Standing Score:** `8.3 / 10`
- **Overall Motion & Pose Score:** `8.0 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - Idle | aL | Measured .61 (the file says .42): the elbow of the fretting arm sticks out like a wing in the front and low views. Stand and hips (-7.2) are excellent, this alone costs him the pass | aL out at most .42 measured: neck of the lute 8 cm lower and 6 cm further from the shoulder, elbow under the neck
  - run | aR, fR | The right arm punches forward with a closed fist beyond the lute (side, f .40-.53) while the left holds it still | Right palm on the belly of the lute, or an ordinary swing: hand no further than 25 cm before the ribs
  - Peace | fR, hR | The right hand hangs in the air before the hip as if it held a cup (peace, view 1) | Thumb behind the belt or hand on the mask; fR y -.40 to -.80
  - swing1 | hips, chest | He strikes the strings with the arm alone; at game size f .17 looks like the stand | chest yaw 12 and pitch +6 at .18, front heel stamps
  - hurt | chest, head | He turns aside, but the head stays | hurt, common; the lute pulled to the body

## Faults shared by many

1. **Hurt.** Everywhere the trunk twists a little and comes back; head, centre of mass and boots do not answer. Weakest: lancer, rogue, necromancer, carrion_witch, monk. The numbers above under "hurt, common" would do for all, scaled by weight.
2. **The second pose of the stand is a mannequin's.** In 19 of 20 (all but the monk) the armed `then.over` is .55-.60 with hips at 2-4 deg and the chest mostly at 1-2, held 2.6-4.4 s in each round. That is why the averages lie at 4-6 deg where the first pose says 6-8. `over` at least .62, hips at least 5, chest at least 3 against them; or go over to the other leg in earnest.
3. **Something before the face:** staff heads from front right (monk, wizard, totem_master, carrion_witch), the dragoon's spear, the ninja's hilt, the ranger's bow, the necromancer's skull, the vampire's cup.
4. **Long poles weigh nothing on the move:** off the floor and never planted in the walk, level in one hand in the run (monk, wizard, totem_master, carrion_witch).
5. **The hit and the iron do not meet:** paladin swing3, slime_lord swing1 and swing3, vampire swing1, dragoon swing2, barbarian swing3 slightly.
6. **Long lunging steps in the walk** at 2.2 m/s and about .9 s a round (paladin, rogue, ninja most). Upright and no sped-up stroll, but the head drops at every contact.
7. **Casts and light blows that stay in the forearm:** totem_master and dragoon cast, vampire cast, wizard and witch swing2, bard swing1.

What is good and must not be lost: nobody crouches in earnest, nobody falls backward, the boots stand 21-38 cm apart, the bearing boot is under the head, most hands at peace have something to do, and no two of the twenty stand alike.

**Count: 4 approved (gunner, arcane_sorcerer, dragon_knight, boomerang_knight), 16 rejected.**
