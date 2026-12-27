# Round 11, motion: the Model Designer on the Paladin (Velscour 2)

Judged from the sheets of round 11, every fault confirmed on an enlarged crop. Rigging, pose and animation only. Distances are read off the pictures against his height, so they are good to about 2 cm.

## My points of round 10

| Round 10 | Now | What is seen |
|---|---|---|
| 1 must: `wake`, mace through the shield | **cured** | falls, wake 0.92 to 2.61: mace level out to his right, shield to his left; they never meet |
| 2 must: no left hip | **cured as a must, a remnant left** | walk and run, every moment, and the game camera: closed, no black hole. Left over: hurt3 0.12 to 0.27 three slivers of floor under the hind pouch; hurt side 0.15 to 0.28 about 8 cm of daylight between thigh and seat (point 4) |
| 3 must: mace lost in walk and run | **cured** | ways, run 0.00 to 0.60 and walk, front, back, game camera: the head stands clear above the right shoulder in every frame, face and breast free |
| 4 must: `hurt`, the neck breaks | **cured** | falls, hurt side 0.15: skull upright on the collar, the face is seen from the front |
| 5 should: `roar`, head hangs back | **cured** | base, roar 0.33 to 0.93: the breast makes the arch. A small new one at 0.13 to 0.23 (point 9) |
| 6 should: Condemn, Heaven's Fury, shield over the jaw | **partly** | Condemn 0.55 to 0.63 cured, it passes under the chin. Heaven's Fury 0.53: the upper corner is still on chin and throat (point 9) |
| 7 should: `leap` strikes in the air | **partly** | the mace now comes down past the right knee and he lands low (0.66 to 0.75), but the hit at 0.58 still falls with both boots off the floor (point 7) |
| 8 should: stiff trouser box behind the knee | **cured** | walk 0.55 to 0.73, run 0.20 to 0.47 |
| 9 should: guard, guard2, hurt3, mace lost | **cured** | blows, both cameras, whole length. In hurt2 0.17 to 0.47 only the tip shows; small enough to leave |
| Skills: Vengeance = Smite, `throw` = Smite | **cured** | Vengeance comes from below and is held high left 0.36 to 0.61; `throw` goes straight down past the right knee |
| Skills: Guardian Angel = great stroke = Wings | **cured** | great stroke 0.84 to 1.47: mace in the ground, shield before him; Guardian Angel kneels with the shield overhead; Wings has both arms wide |
| Skills: Fanaticism = Conviction | **cured** | Conviction changes over at 0.71 to 0.90, one hand high, one low |
| Skills: signature ends as `swing3` | **cured** | 0.73 to 1.29: mace low across before him, both feet down |
| Skills: `raise` = `channel` | **cured** | two poses now; `channel` has a small fault of its own (point 9) |
| Skills: Crusader's Charge, `dash` frozen | **cured** | a real change of feet in both |
| Skills: Holy Bolt points nowhere | **cured** | 0.12 to 0.41 the mace points out past the shield |
| Suit dawnguard: trouser bell | **cured** | stand, walk, run |
| Suit cathedral: sleeve swallows the fist | **partly** | the fist is free; the sleeve still stands out as a stiff tube with the arm up (swing3 0.16 and 0.28) (point 8) |
| Suit bluewindow: strip in the air | **cured** | swing1 |
| Suit candlemartyr: shoulder plate | **cured** | swing3 0.28 to 0.39: it tilts, but the candles stay at the side |

All four musts of round 10 are cured.

### paladin: 7.5 REJECT
Works: with the weapons in his hands he is fit for the finished game. What holds him back is one thing that is new: the shield on his back does not hang on him.

1. **[must] peace_suits, standing and walking, seen from either side: the shield floats behind him.** Between the inner rim and his back one sees the background, nearly from rim to foot, and nothing carries it.
   - Worst: **cathedral** with the star shield, about 13 cm standing and 9 cm walking; **bluewindow**, about 12 and 8 cm. Then **ossuarian** 8 to 11 cm, **blacksun** 6 to 7, **reliquary** 5 to 7.
   - **seraph** and **pilgrim** nearly touch at the shoulder, but the foot stands 16 to 21 cm off. **dawnguard** is just acceptable, **candlemartyr** is right.
   - The game's own renderer shows it too, there with the sun shield: suit_reliquary, suit_ossuarian and suit_blacksun, side view, have clear daylight.
   - From the game camera it reads as hanging on him, apart from a gap at the upper corner when he stands with his left side to us. In the armoury it is the first thing one sees from the side. `gear.md`, "Stowed", rule 4: it hangs on something, it lies against him.
   - Why: `back()` in `arms.js` pushes the board off by the **one** point that stands out furthest (a hood fold, the tip of a shoulder plate, a tassel), adds 5.5 to 12 cm of room to it, and then up to 5 cm more for a helmet thrown back.
   - → Seat it on the back and not on the ornament. Take only points of `chest` and `spine` with |x| under 12 cm, from the nape to the belt; use the 90th percentile and not the largest; add 1.5 cm of room, not 5.5. Let tassels, hood folds and plate tips press up to 4 cm into the hollow side of the board; nobody sees that. A helmet thrown back should only send it lower down, never further out.
   - → Let the foot lean in: the pitch stops at .05 rad today; allow .17, so that the foot comes 10 to 14 cm nearer to the seat. In the run it may knock away by 3 cm and come back.
   - → Give it a strap that one sees: one band 4 cm wide from the upper rim over the right shoulder to the belt at the left, weighted to chest and clavicle. It also explains the picture from the front.
   - → `stowed.mjs` cannot see this fault: it says OFF only if the **nearest** point is more than 13.5 cm away, so one tassel makes it "good". Measure the middle distance over the shoulder blades, standing, without skirt, plates, hood and tassels: over 3 cm is OFF.

2. **[should] peace_suits and suit_*, walk and run, all nine suits: the left hand holds nothing.** Standing, the left fist is properly closed over the grip. As soon as he walks, the fingers spring open and point forwards past the end of the haft, 5 to 10 cm before it. Least in pilgrim. Worst in **ossuarian**, where the red glove stands out before the hip as a flat fin about 25 cm long, through the whole walk and run.
   → Keep the closed fingers of the stand (`S1.close`) at full weight in `stroll` and `jog`, bring the hand 5 to 8 cm back and down onto the pommel, palm on its end, and turn the hand 25 to 30 degrees downwards. The right arm swings, the left one rests: that is the picture wanted.

3. **[should] peace_deeds, stow, side view, 0.33 to 0.50 s: the mace goes through the left thigh.** At 0.41 its head is behind the thigh; at 0.48 the haft enters at the front of the thigh and the head comes out at its back edge; at 0.56 it hangs outside. From the front and from the game camera the shield covers it, therefore no must.
   → Lead the head round the outside: from 0.33 to 0.50 the tip 25 cm further to his left and 15 cm forwards, over the knee, and only then down. In `stow()` the sideways bow of the way is .10 for the mace; .24 will do it, together with a start at 0.36 instead of 0.40.

4. **[should] falls, hurt3 0.12 to 0.27 and hurt side 0.15 to 0.28: STILL a remnant at the left hip.** Slivers of floor under the hind pouch, and daylight between thigh and seat.
   → Take the cap and the breeches 6 to 8 cm higher at the back, their top ring fully to `hips`.

5. **[should] peace_deeds, fetch, 0.23 to 0.30 s: the shield follows the hand by itself.** At 0.23 the hand is a hand's breadth above the corner of the board, which is right. At 0.28 the fist is already before his face, and the board is still outside the left shoulder, about 40 cm behind it, touching neither hand nor forearm.
   → The board to the hand from 0.16 to 0.25 (today 0.20 to 0.40), and the hand 0.04 s longer behind the shoulder. It then comes round with the forearm.

6. **[should] loose threads that hang in the air when he moves.**
   - pilgrim, ways, walk and run from behind: a hair-thin dark shred about 5 cm under the raised right armpit, in every frame. → give it the weights of the breast, or delete it.
   - pilgrim, walk 0.18 to 0.28 and hurt 0.15 to 0.28: a rag on a thread swings between the thighs; walk 0.55 to 0.73 and run 0.20 to 0.33 the blue lining is stretched there as a flat web with a straight lower edge. → the rag to its neighbouring strip; slit the web in the middle up to a hand's breadth under the crotch.
   - ossuarian, peace_suits, run from both sides, and suit_ossuarian, run, seventh picture: two or three red scraps fly free between the legs. → to the nearest strip of the skirt, or away.

7. **[should] base, leap 0.58 s: STILL the hit falls in the air.** The first sole is down at about 0.62 to 0.66.
   → The hit 0.05 s later, or the way down 0.05 s shorter.

8. **[should] suit_cathedral, swing3 0.16 and 0.28: STILL the sleeve points outwards as a tube.**
   → A bone of its own for the hem of the sleeve that follows gravity, or the last two rings half to the upper arm.

9. **[should] three moments in which mace or shield covers him.**
   - Heaven's Fury 0.53: STILL the corner on chin and throat. → elbow 15 to 20 degrees lower before 0.50, board 10 to 15 cm further from the breast.
   - roar 0.13 to 0.23: upper rim across throat and mouth. → the same, 12 cm lower.
   - channel 0.28 to 1.96: the mace lies on his own breast, its head under the chin. → fist 15 cm outwards, head past the right shoulder.

## The weapons put away, in short

- **Mace on the hip: right.** In all nine suits, standing, walking and running, it hangs outside the left thigh, with the head beside or behind the knee. It never stands in leg, skirt or shield, not even the great hammer of blacksun. One sees it from the game camera. A loop at the belt would be welcome; nobody will miss it.
- **Shield on the back: right place, right tilt, right side outwards.** The sun is seen from behind and from above. It does not sink in, does not tear anything, does not hurt his neck. Only the distance is wrong (point 1).
- **Putting away** (1.22 s) reads at once: mace down to the hip, shield up and round the left shoulder, hand home. The hand is on the rim until the board lies on the back (0.79 to 1.02), and the board cuts neither head nor arm.
- **Taking up** (0.68 s) is quick and reads as "he is ready". In the suits' third blow (swing3 0.04 to 0.16) the shield comes off the back in a tenth of a second, and nothing looks broken.

## Good, must stay

- Stand, walk and run with weapons: mace beside the head, face free, sun forwards. Do not touch.
- The three blows, the guard, the new `wake`, the new neck in `hurt`.
- Both hands with weapons in them: right fist round the haft, left fist at the end of the lower strap, no broken wrist.
- His stand at peace: weight on the right leg, left fist on the mace, face up. The best picture of the new work.
- Every skill now has its own end; I find no two alike.

## Across all of them

1. The shield stands off the back in seven of nine suits, because one ornament decides the distance for the whole board.
2. The left hand opens as soon as he walks at peace, in all nine.
3. Small scraps of cloth without a neighbour's weights float in the step (pilgrim, ossuarian; tiny ones in blacksun and candlemartyr).

With point 1 cured I would give 8 and APPROVE; 2 and 3 would make it 8.5.
