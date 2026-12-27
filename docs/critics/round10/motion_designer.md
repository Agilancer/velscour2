# Round 10, motion: the Model Designer on the Paladin (Velscour 2)

Judged from the sheets of 26 December, every point confirmed on an enlarged crop. Rigging, pose and animation only.

### paladin: 7 REJECT
Works: the stand and the three blows are the best a hero of ours has had: left foot, shield and mace each have their own place, shoulders and elbows bend where they should, the shield opens for the mace, and the outline says "shield, raised mace" at once.
Hands: sound. No broken wrist in standing, walking, running or any blow; the right fist closes round the haft with the thumb towards the head, the left fist sits at the end of the lower strap; elbows and upper arms are clean.

1. [must] wake 1.12 to 1.90 s (0.8 s): the mace goes through the shield. In front view at 1.38 and 1.64 its head lies on the outer face of the board, under the sun, while the haft is behind it; in side view the haft enters the back of the board and the head stands out in front. → `wake` has no entry in `paladin_ward.js` and `inside.mjs` leaves `wake` out, so no tool could see it. From 0.95 to 2.05 s either lay the mace beside the right knee (upper arm out .80, haft outwards and down, head past the right edge of the board) or swing the shield arm 35 to 45 degrees outwards; then let ward and `inside.mjs` test `wake` too.
2. [must] walk and run, whole round, left side and three-quarter views; also hurt 0.11 to 0.28 and the held guard: he has no left hip. The trouser leg ends in a ragged black edge a hand's breadth under the belt, and between that edge and the pouches one sees the floor behind him (walk 0.30 and 0.80, run 0.27, hurt 0.28). From the game camera it is a black hole in the thigh (guard, Judgment Beam, Holy Shield, Bastion of Faith, Condemn). The right hip is closed. → give the top two rings of the left trouser leg to the pelvis (about .7 hips, .3 thigh, fading out over 12 cm), as on the right side; the three rags over it half to the pelvis; and close the leg with a cap inside, so that a wide step opens cloth and not the man.
3. [must] run whole round, walk most of it, game camera: STILL the old point, cured in the stand but worse on the move. The mace is carried upright before the body. From his front right its head lies on the breast (run 0.20: over chin and mouth), from his front left on his own sleeve, from behind it is gone; the fist looks empty. He is seen running more than anything else. → `moves.keep` holds only `left` and `sh`: hold the right arm too (about .5 walking, .8 running), upper arm out .84, and lean the haft 35 to 45 degrees outwards and a little back instead of upright, so that the head stands at least 15 cm clear of the sleeve. Measure "weapon seen beside the body" for the run as for the stand: 45 % or more.
4. [must] hurt 0.11 to 0.24 s: the neck breaks. At 0.15 in side view the skull lies level behind the collar, about a right angle to the breast; from the front the head is gone behind the shoulder. It is the flinch he plays most. → neck and head against it from 0.06 to 0.26: neck +14, head +20 degrees at 0.15, so that at most 45 degrees are left between breast and skull, and put 8 of them into the chest instead.
5. [should] roar 0.33 to 0.93 s: the head hangs back by about 60 degrees for 0.6 s over an upright breast; it looks dislocated, not proud. → chin 32 to 14, chest -14 and spine -8, shoulders back; the breast makes the arch, the neck only ends it.
6. [should] Condemn 0.60 to 0.82 s and Heaven's Fury 0.53 to 0.61 s: on the way home the shield is wiped edge-on across jaw and throat, the upper corner on his cheek. → lower the elbow by 25 degrees before the shield comes in and lead it 15 cm further from the breast; it should pass under the chin, sun forwards.
7. [should] leap 0.58 s: at the hit he is still in the air, the left leg folded, the mace cocked at the shoulder; it never strikes, and he lands upright. → hit at the first sole on the floor (about 0.66), hips down .15 of a leg length for 0.12 s, the mace brought down past the right knee on that frame.
8. [should] walk 0.30 and 0.80, run 0.20 and 0.53, and the stand from his right: under the thigh and behind the shin of the bent leg hangs a stiff box of trouser with a straight lower edge and a sharp corner, 15 to 20 cm wide. → spread the hollow of the knee over three rings of vertices (thigh .75, .5, .25) and pull the back of the shin 5 cm towards the bone.
9. [should] guard, guard2 and hurt3 while held: the mace is out of the outline in the game camera (behind the shield, or level with his ear). → fist a hand's breadth outwards, head of the mace past the right shoulder.

## The skills

Broken: none. Senseless: none; most say clearly what they are (Sanctuary, Lightwell, Consecration, Blessed Shield, Final Judgment, Falling Sword are very good). `twins.mjs` finds no pair, but the eye does; all of these are "should":

- **Vengeance** is Smite's first stroke (`swing1`) from the hit to the end: same path, same kneel, only a longer wind-up. `throw` is the same stroke a third time. → Vengeance needs its own end: down past the left knee, or a second step.
- **Guardian Angel** and the end of the **great stroke** (0.82 to 1.43) are one picture: shield high on the left, mace low on the right, right knee bent. **Wings of Judgment** (0.12 to 0.46) comes close. → for the great stroke keep the shield low and before him.
- **Fanaticism** (0.55 to 0.97) and **Conviction** (0.50 to 0.87) hold the same picture: mace up on the right, shield at the left shoulder. → in Conviction let the hands really stand at two heights, 30 cm apart, as its own note in the file says.
- **signature** from 0.84 on is the third everyday blow (`swing3`, Smite c). A great move should not end like an ordinary one. → another end, or hold it lower and longer.
- `raise` and `channel` are the same held pose.
- Nearly frozen: **Crusader's Charge** 0.16 to 0.56 and `dash` 0.10 to 0.33 hang on one leg, the other boot in the air, while he travels. → at least one full change of feet, or clearly a leap.
- **Holy Bolt** 0.17 to 0.26: at the moment of the cast the mace is behind the shield; nothing points where the bolt goes. → shield 20 degrees further out at 0.12.

## The suits

All eight stand, walk, run and strike without a torn shoulder, a lost hand or a broken knee; the new skeleton fits them. Point 3 holds for every one. Their sheets show only the right side when walking and running, so whether point 2 (left hip) is there too could not be seen: please look. "Should" points:

- **dawnguard**: no skirt hides the bent leg, so the stiff trouser of point 8 is a bell under the knee plate in the stand, 20 cm wide with a hard lower edge. The worst of the eight.
- **cathedral**: swing1 0.11: with the arm raised the wide sleeve stays stiff round the forearm and swallows the fist; the mace seems to come out of cloth. → the last ring of the sleeve to the forearm only, not to the hand, and let it fall towards the elbow.
- **bluewindow**: swing1 0.11: a thin dark strip of the skirt stands alone in the air behind the right thigh. → weigh that strip like its neighbours.
- **candlemartyr**: swing3 0.28: the right shoulder plate turns with the arm until its candles lie level before the breast. → a third less of the upper arm in that plate.
