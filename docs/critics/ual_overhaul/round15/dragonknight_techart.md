# Round 15: the Dragon Knight, the Technical Art Lead

### dragon_knight, the motion (skinning in motion, clipping, readability, light): 7.7 REJECT
### dragon_knight, the whole with the body in it: 7.6 REJECT

Works: horns, red mane and red scales are read at once; in stand, walk and run her face is over the rim; the hand sits under the guard; no sleeve flips in any film; I saw no torn shoulder, groin or knee; her seven swings now look like seven blows; the dead lie still, and their hands are on the floor.

**The musts.** Both are the shield against her own body. With both gone the motion stands at 8.1 from me and the whole at 8.0.

1. [must] motion | STILL for swing1, the others new from me | 02, 03, 09 (swing1); 01, 02, 03 (swing4); 07, 08 (Dragon Scales); 08 (Dragon Fear) | **her right arm goes through the edge of her own shield.** The upper arm is behind the rim, hand and sword come out before the scales, and nothing goes round the edge.
   | deed | `forearm.mjs`: depth, first time and "until" | middle line of the arm really in the board (my probe) |
   |---|---|---|
   | swing1 = Fang Strike a | 17 cm, .27 s until .68 | forearm .45 to .67 |
   | swing4 = Fang Strike d | 20 cm, .15 s until .47 | upper arm .32 to .47, shoulder .35 to .45 |
   | Dragon Scales | 23 cm, .38 s until .77 | .48 to .62 |
   | Dragon Fear | 18 cm, .25 s until 1.08 | .33 s in all, between .40 and 1.08 |
   | channel | 26 cm, 1.72 s until 2.30 | upper arm and elbow .28 to 2.60 |

   -> In these times the shield 12 cm further to her left or opened 15 degrees on that side, until the right elbow passes before the rim or stays wholly behind it; come in and go out over .10 s. `channel` is only the stand-in for a skill without a deed of its own, and all 36 have one, so as far as I can tell nobody sees it: last in the order. Done when `node tools/tests/forearm.mjs dragon_knight skills=1` says 0 for these.
2. [must] motion | STILL for Wyrmfire Thrust b, new for hurtR | 01, 02, 03 (hurtR @ .09, .14); 10, 11, 12 (Thrust b @ .15, .25) | **the upper corner of the shield is inside her left shoulder**; shoulder piece and a patch of bare arm lie outside on the scales. Measured: **hurtR** .05 to .27, 22 cm @ .10, 253 of the 693 points of the shoulder; **Wyrmfire Thrust b** .10 to .35, 19 cm @ .22, 179 points; and in the same thrust the right upper arm over the corner .42 to .50, 9 cm. hurtR is played over and over in every fight. -> Left hand 10 to 14 cm further from the breast and the top of the board not tilted towards the shoulder; in hurtR let the board go back with the trunk instead of staying while the shoulder comes forward.

**The shoulds, motion**

3. [should] STILL | 03, 04, 02 | **wake** @ .04 to .54: the lower third of the shield is in the floor and cut off flat, 25 cm @ .30 (measured); the green cloth 10 to 13 cm with it. -> Left hand 25 cm higher, or the board laid flatter beside her until .60.
4. [should] the same two faults, short or small: right arm in the rim: Dragon Claw b @ .35 to .42, smite @ .23 to .28, push @ .23 to .42, Dragon Tempest @ 1.13 to 1.20. Shield in the left shoulder: Fireball Spit @ .65 to .93 (12 cm), signature @ .15 to .22 (16 cm), Cataclysm of Flame @ 1.28 (14 cm, 42 points), Sovereign Roar @ .95 (5 cm). -> Cure as in 1 and 2, half the way.
5. [should] STILL | 01 | guard and blade before her eyes: **Molten Fissure** @ .44 to .71 (only mouth and chin are left), **Spiked Carapace** @ .53 to .90; also Dragon Charge @ .48 to .70. Dragon Fear @ .33 covers one side of the face only, better than before. -> Right hand 15 cm further to her right, or 15 cm higher.
6. [should] small ones | STILL: run at peace, 03 to 06 @ about .25: the corner of the shield on her back touches hair and horn, and from behind it hides the whole head: 10 cm lower | the sword grazes her own shield (`clash`): smite @ .32 (0.7 cm), Wyvern Spirit @ 1.08 (0.2), Tail Swipe @ .70 (0.1) | Dragon Wings: both boots 7 cm over the floor until .52 (`landed`) | swing3 and swing6 leave her open behind for .20 and .25 s (`covered`) | the dead: left boot 8 to 10 cm in the floor in `die` @ 1.3 and `die2`, right shin 11 cm in `die2` (rough, by the strongest bone; I see no cut in the pictures) | channel is one still picture @ .51 to 2.61.

**The body, for whoever opens the suit** (all should; no game file was touched)

7. Both closed fists, bones `tipR`, `tipL`, `fingR`, `fingL`: the thumb is an open torn spike, 2 to 3 cm standing out with a hole beside it. STILL, round 14 point 6. -> Close the hole, lay the thumb over the first finger.
8. Far model, the one phones draw: the scales of the skirt and the fur of both shoulders are lit nearly black where the near model is light: normals turned inside out. STILL. -> Turn them, take them over from the near model. I have this from the clay; if it shows with paint on in the game, it is a must.
9. Left shoulder piece (weights `clavL`): its two horns reach 8 cm in the stand and 9.6 cm in the run through the upper rim of the shield, all the time (20 to 30 points). -> Horns 8 cm shorter or bent back, or shield 8 cm lower and further out.
10. Far model: a small open slit beside the belt in front. -> Close.
11. Face without paint, near and far: eyes and mouth are only in the relief. With paint it reads well. -> Only if the head is made anew.

**The old musts, one by one (round 14).**
- Shield in the breast and shoulder: **Sovereign Roar cured. Dragon Scales cured** on the left (the right arm is now in point 1). **Cataclysm of Flame cured as a must**, a trace left. **Fireball Spit cured as a must**, rest in point 4. **Wyrmfire Thrust b NOT cured** (point 2).
- Right arm through the rim: **swing5 cured**, **swing1 NOT cured** (point 1).

**The old shoulds.** Cured: blows that looked alike; a dead hand over the floor. Open: wake, Molten Fissure, Spiked Carapace, shield at the hair in the run at peace, channel, thumbs, far model.

**Tests** (`skills=1` where they know it): flesh 0 of 78, inside 0 of 87, hops 0 of 78, elbows 0 of 79, jerk, stowed, limp, stance ok. Failed: forearm (11 deeds), clash (3), landed (1), covered (8), wrists (2: swing3 and Fang c, the physiologist's business), door (stow @ .68; in the pictures the sword lies under the shield, no fault), glide (Dragon Tempest, a turning skill, no fault). `forearm` names an eleventh deed I did not get printed; by my probe it is Wyrmfire Thrust b.

**Opened whole, all rows, front first:**
stand, walk, run, peace stand, peace walk, peace run; swing1 to swing7, great, slam, smite, whirl, leap, signature, charge, dash, cast, channel, roar, raise, pray, throw, throwoff, push, guard, guard2, hurt, hurt2, hurtL, hurtR, die, die2, drink, fetch, stow, wake; Avatar of the Wyrm, Blood Frenzy, Cataclysm of Flame, Draconic Roar, Dragon Charge, Dragon Claw (a, b), Dragon Fang Strike (a to g; came to me small, judged on swing1 to swing7, the same blows), Dragon Fear, Dragon Heart, Dragon Leap, Dragon Scales, Dragon Tempest, Dragon Wings, Dragonflight Swarm, Drake Whelp, Elder Red Drake, Fire Aura, Fire Breath, Fireball Spit, Flame Nova, Ironclad Wyrmform, Judgment of the Dragon King, Magma Geyser, Meteor Impact, Molten Fissure, Prism Breath, Sovereign Roar, Spiked Carapace, Sunfall Dragon Dive, Tail Swipe, True Dragon Form, Wyrm Coil, Wyrmfire Barrier, Wyrmfire Thrust (a, b), Wyrmflame Serpent, Wyvern Spirit; clay near, clay far, grips. Crops from the raw films on top for what stands above.

**Not checked:** `paint.py` was not run (round 14: a part is missing on this machine), so darkness, roughness and triangles are by eye. No film shows the game's own camera or the effects. A tiny pink edge at the right elbow in the run (03 @ .28 to .34) I did not enlarge. Depths are from `forearm.mjs` or my own probe against the front of the shield at 60 pictures a second; the centimetres in the cures are by eye.
**To be said:** while printing papers I also saw this round's verdicts of the physiologist and the weapon master, which I should not have before judging. Neither names the right arm in the shield; what stands here comes from my own crops and measurements.

## Across all of them

1. The shield is placed by what it hides from the front, never held against her own right arm and left shoulder. `forearm.mjs` finds the arm, but it was not asked for her; nothing finds the shoulder.
2. Blows across the body start with the right arm before the board: the board must give way first, then the arm passes.
3. Being hit moves the trunk and leaves the shield where it was.
4. What is raised high is raised before the eyes: guard and blade belong beside the head.
5. Nothing tests the shield against the floor when she sits or gets up.
6. The far model has no check of its own for turned normals.

## Second look, 1 January

### dragon_knight, the motion: 7.8 REJECT
### dragon_knight, the whole with the body in it: 7.7 REJECT

Works: hurtR is clean now, the left shoulder is free of the board everywhere I had named it, and in nine of the eleven deeds the right arm goes round the rim and no longer through it.

**The musts.** One is left, in two deeds. With it gone: motion 8.1, whole 8.0.

1. [must] motion | STILL, in two deeds | **the board stands through her right shoulder and breast.** `forearm.mjs` says 0 because the whole arm is now outside before the scales; the place where it goes through has moved up into the shoulder, and the test does not ask about the shoulder.
   - **swing4 = Dragon Fang Strike d** @ .35 to .47 (rows 01, 03, 07, 09 @ .43): the upper rim is gone in her breast, right shoulder piece and arm lie outside on the scales. Measured: 407 of the 668 points of the right shoulder piece before the face, up to 33 cm @ .43; the line from breast to right shoulder runs through the board .37 to .47.
   - **Wyrmfire Thrust b** @ .40 to .52, which is the hit (.43) (rows 01, 02, 08, 09 @ .46): the upper corner on her right side is inside the breast, breast and shoulder look out before the scales. 456 of 668 points, up to 27 cm @ .47; breast to right shoulder .40 to .50.

   -> As the right shoulder comes forward the board must give way: from .30 in swing4 and .34 in Thrust b turn it 25 to 30 degrees open on her right side and carry the left hand about 15 cm to her left and 10 cm forward; home after .52 and .56. Done when fewer than about 40 points of `clavR` are before the face (`.lab/crit_techart/drk_board.mjs`) and `drk_axis.mjs` no longer names chest to armR.

**The two old musts, one by one**
- Right arm through the rim: **cured** in swing1 and Fang a (rest 2.6 cm), Dragon Scales, Dragon Fear (also after .9 s, measured on the files), channel (measured, no new film), smite (5 cm for three pictures), push. **Not cured** in swing4 and Fang d, see 1. Dragon Claw b: see 3.
- Corner in the left shoulder: **cured**. hurtR 6 cm (was 22), Wyrmfire Thrust b 5 (was 19), Fireball Spit 5, Cataclysm 6, Sovereign Roar 5, signature 7.5. What is left is the two horns, as in the stand. The right side of Thrust b is **not cured**, see 1.

**The shoulds, motion**
2. wake: shield 25 cm in the floor @ .30. STILL, not worked on.
3. Dragon Claw b @ .37 to .40: the right forearm still 10 cm through the board, 25 points, three pictures; the sword grazes it @ .37 to .43. -> The board .03 s earlier out of the way.
4. Molten Fissure, Spiked Carapace: guard before her eyes. STILL, not worked on. Wyrmfire Thrust b @ .15: the blade across her eyes, one picture.
5. NEW, small: swing1 and Fang a @ .55 to .63: the sword grazes the lower rim (`clash`, 0.3 cm). -> Board 3 cm higher.
6. Measured only, not enlarged: great @ .45 to .80, upper left arm 7 cm and the horns 19 cm before the face (32 and 13 points); Fireball Spit @ .40 to .63, the green cloth 11 cm through the board. Dragon Tempest @ 1.13 to 1.20, the right arm in the rim, as before.
The rest of point 6 of the first look stands.

**The shoulds, body:** 7 to 11 above, all open; the suits are locked.

**Opened whole, all rows, front first:** hurtR, Wyrmfire Thrust (a, b), Dragon Scales, Dragon Fear, Fireball Spit, Dragon Claw (a, b), smite, push, signature, Cataclysm of Flame, Dragon Fang Strike (a to g, small; the blows a and d enlarged from the raw film). Crops on top.
**Run again by me:** forearm (0 of 85), clash (5, as told), my two probes over all deeds. The other numbers told to me (human, flesh, inside, hops, elbows, jerk, landed, covered, wrists, door) I did not run again.
**Not looked at:** channel in pictures; the other sheets, for which the first look stands; `paint.py`, the game's camera, effects.

## Third look, 1 January

### dragon_knight, the motion: 8.1 APPROVE
### dragon_knight, the whole with the body in it: 8.0 APPROVE

Works: in Dragon Fang Strike d the board now swings out of the way, the right arm comes round before her, and breast, shoulder and arm are whole from all nine sides; in Wyrmfire Thrust b the board stands before her and no longer in her.

**The must: cured, none left.** Run again by me on the files as they are:

| | second look | now |
|---|---|---|
| swing4, Fang Strike d, right shoulder before the face | 407 points, 33 cm | none; no line of arm or shoulder through the board |
| Wyrmfire Thrust b, right shoulder | 456 points, 27 cm | 10 points, 3.5 cm @ .50 |
| Wyrmfire Thrust b, right upper arm | 158 points, 24 cm | 15 points, 9.4 cm, .43 to .53 |
| `forearm`, skills=1 | 0 of 85 | 0 of 85 |

What is left in the thrust is the rim in the crook of the right arm for a tenth of a second (row 08 @ .46). From the front and from above I cannot see it: a should.

**The shoulds, motion**
1. NEW, from the cure | rows 01, 02 | Wyrmfire Thrust b @ .46, the hit: the board now stands so high that it hides her face up to the eyes; @ .36 and .56 the face is free. -> Board 8 to 10 cm lower from .40 to .52.
2. Wyrmfire Thrust b: the rim in the right arm @ .43 to .53 (above), and the left shoulder touches the board again @ .15 to .25 (6.6 cm, 19 points, the horns; upper arm 3 cm). -> Board 5 cm further forward.
3. wake: shield 25 cm in the floor @ .30. STILL.
4. Dragon Claw b @ .37 to .40: right forearm 10 cm through the board, three pictures. STILL.
5. Molten Fissure, Spiked Carapace: guard before her eyes. STILL.
6. The sword grazes the shield (`clash`, 7): swing1 and Fang a @ .55 to .63; new swing4 and Fang d @ .43 (0.7 cm, two pictures; not to be seen in the film); Dragon Claw b, Tail Swipe, Wyvern Spirit.
What the second look lists under 6 and the first under 6 stands.

**The shoulds, body:** 7 to 11 of the first look, all open, the suits are locked: torn thumbs in both fists; far model with skirt and shoulder fur lit black; horns of the left shoulder piece 8 to 10 cm through the rim; slit at the belt in the far model; face without form. The 8.0 rests on the black in the far model being seen in clay only. **Look at it painted, on a phone, before she is called finished:** if it shows there, it is a must of the body and the whole falls under 8.

**Dragon Fear**, the version in the files: nothing of the arm in the board, the way home is clean. The roll of the left upper arm told to me (7 degrees, .08 s) I do not see as a tear or a flip in the film.

**Opened whole, all nine rows, front first:** swing4, Wyrmfire Thrust (a, b), Dragon Fear. Crops on top from the raw films.
**Run again by me:** forearm, clash, my two probes. The other tests are as told to me.
**Not looked at:** Dragon Fang Strike d in a new film of its own (measured the same as swing4); all other sheets, for which the looks before stand; `paint.py`, the game's camera, effects.
