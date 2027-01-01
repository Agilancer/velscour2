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
