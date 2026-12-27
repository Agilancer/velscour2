# Round 12, motion: the Model Designer on the Paladin (Velscour 2)

Judged from the sheets of round 12, every fault confirmed on an enlarged crop. Rigging, pose and animation only. Distances are read off the pictures against his height and the width of the shield, good to about 2 cm. The sheets show one suit, the Pilgrim; what round 11 said of the other eight suits could not be checked.

## My points of round 11

| Round 11 | Now | What is seen |
|---|---|---|
| 1 must: the shield floats behind his back | **cured on the suit shown** | peace, standing, from the side: rim at the nape, foot at the seat, 2 to 5 cm; walk and run: it lies on the shoulders, the foot swings out about 8 cm and comes back. A strap over the right shoulder carries it. Cathedral, Blue Window, Ossuarian, Blacksun and Reliquary, the worst ones, are not on the sheets: **not judged** |
| 2 should: the left hand holds nothing at peace | **cured on the suit shown** | walk and run, front and side: the fist stays shut on the end of the mace, the right arm swings alone. The Ossuarian's glove is not on the sheets |
| 3 should: `stow`, mace through the left thigh | **not judged** | only the front view this time. 0.28 the head is before the shin, 0.53 outside the knee; what it does between them the front does not tell |
| 4 should: slivers of floor at the left hip | **STILL** | hurt3 0.12 to 0.27 two slivers; now also run 0.20 to 0.27 and walk 0.09 to 0.18, from the side (point 4) |
| 5 should: `fetch`, the shield follows by itself | **cured** | 0.17 the hand is at the rim behind the shoulder, 0.26 the board is on the arm |
| 6 should: loose threads | **cured on the suit shown, a new one** | the shred under the armpit and the web between the thighs are gone. In swing4 and swing7 the lining hangs loose (point 5) |
| 7 should: `leap` strikes in the air | **cured** | the hit is at 0.62; at 0.68 both boots stand and the mace is beside the right one |
| 8 should: Cathedral's sleeve | **not judged** | not on the sheets |
| 9 should: Heaven's Fury, roar, channel cover him | **cured** | Heaven's Fury 0.53 the rim is at the collar bone; Fanaticism and Bastion 0.17 chin free; Judgment Beam 0.44 to 1.58 the mace points down and out past the shield |

### paladin: 7.5 REJECT
Works: four new blows with four ideas and wide outlines, a new death with real force, a shield that at last hangs on his back; what holds him back is one new fault of the shield arm, and it is in the run and in the guard.

Hands: right hand good everywhere: fist round the haft, wrist, forearm and elbow one line in the stand, the walk, the run and all seven blows (swing4 0.21 and swing5 0.20 bend the most and stay well inside what a wrist does). Left fist is now properly shut on the narrow strap, better than in round 11. **But the left forearm goes through the board** (point 1). At peace both hands are right.

1. **[must] run 0.00 to 0.60, guard 0.11 to 0.52, and wherever the elbow comes forward: his own left forearm goes through the shield, and one sees it on the painted side.** The hand holds the strap behind the board, the elbow stands before its face, and the steel of the forearm comes out over the rim and ends in the paint, 10 to 12 cm from the edge, on the rays of the sun.
   - Both cameras, and from the game camera too: guard 0.15 to 0.52, run in every picture, Crusader's Charge b 0.56.
   - Also guard2 0.38, hurt3 0.17 to 0.47, hurtB 0.15 to 0.23, swing3 0.23 to 0.38, swing4 0.13 to 0.21, swing5 0.12 to 0.52 (there the sun faces the camera for a third of a second with the arm lying on it), swing7 0.20, Judgment Beam 0.44 to 1.58.
   - Clean: standing, guard3, swing1, swing2, swing6.
   - It is new since the straps were laid across the forearm. In the run it is on screen all the time, in the guard it is the picture he is known by, and close by in the armoury it is the first thing one sees.
   - Why, as far as the code tells: `go()` in `arms.js` pushes the board off by two points only, the hand and the elbow. The elbow lies outside the outline of the board, so it counts for nothing, and the middle of the forearm, which crosses the rim, is never asked.
   - → Ask at 1/4, 1/2 and 3/4 of the way from hand to elbow as well, with 5.5 cm for the thickness of the steel, and for a point outside the rim take the depth of the nearest rim.
   - → Do not only push the board off, or the straps become long sticks (swing6 0.18 to 0.39 from above already shows two bars of about 15 cm). **Turn** the board about the strap until it lies within 12 degrees of the forearm; what is then left, up to 3 cm, may be room.
   - → Where the board has to face the foe (guard, run), bring the arm instead: elbow 8 to 10 cm back and 4 to 5 cm down in guard 0.10 to 0.46 and in the run's `keep`, so that the forearm lies behind the board from the start.
   - → A test: the forearm as a line from wrist to elbow against every triangle of the shield, as `door.mjs` does it for the mace. Must be 0.

2. **[should] die2 0.63 to the end: the shield comes down on his left leg and the boot sticks up through the board.** Seen from the game camera (1.09, the boot stands out on the wooden side near the rim) and in the game's own light (0.83). In the third drop, front view, it lies free beside the boot and is right. He lies like that until he is raised again.
   → Give the shield 1.0 to 1.3 m/s to his left when the hand lets go (about 0.20), so that it lands 40 cm beside the leg; or if it ends within 45 cm of a shin or a boot, push it out sideways while it still falls.

3. **[should] hurt4 0.10 to 0.23: the head of his own mace stands before mouth and chin.** From the front only eyes and brow are left, from the game camera it lies across the throat. From the side there is a hand's breadth of air, it does not go into him; but it is the picture of the hit, and it covers what should tell it.
   → From 0.08 to 0.24 the right fist 15 cm further out and 10 cm lower, and the tip 30 degrees outwards, past the right shoulder. It then comes home by the same way as now (0.32, low right), only shorter.

4. **[should] STILL: slivers of floor at the left hip.** hurt3 0.12 to 0.27, run 0.20 to 0.27, walk 0.09 to 0.18, seen from his left, under the hind pouch between thigh and coat tail.
   → The top ring of the breeches at the back 6 to 8 cm higher and fully to `hips`; close the slit between breeches and coat tail with one strip of dark lining, half `hips`, half `thighL`.

5. **[should] swing7 0.41 to 0.64 and swing4 0.22 to 0.36, from his left: two dark rags of lining hang free between the legs.** One sees the floor between them and the crotch; only a thread at the left thigh holds them.
   → Their upper points to the weights of the coat tail beside them, and stop the swing of that strip at 30 degrees; or cut the two points off.

6. **[should] die2 and die, lying: he has no head.** Seen from the feet, front and game camera, the chest with its scarf and buckles hides skull and face completely (die2 0.39 to 1.32, die 1.36 to 2.09).
   → On the last keys neck and head 45 to 55 degrees to the left and 10 degrees up, the breast 6 to 8 cm lower. The cheek then lies on the floor and is seen beside the shoulder.

7. **[should] swing6 0.23 to 0.39: the held picture is the `smite` picture.** Shield out edge-on, mace upright beside the head, breast turned the same way; only the left leg is different (see Alike). It is struck over and over as a plain blow, so it wears `smite` out.
   → Mace down and back in swing6: from 0.12 to 0.40 the right fist at the hip, the head of the mace behind and outside the right thigh. The body then opens like a bow, and nothing else he does looks like it.

## The new moves

| Move | Score | Why |
|---|---|---|
| swing4 | 8 | From low right to high left in one clean sweep, wide stance, mace free over the shoulder. In the wind-up the forearm is in the board (point 1), the lining flies (point 5) |
| swing5 | 7 | The best outline of the four, one long line from the hind boot to the mace. But the forearm lies on the sun for a third of a second (point 1) |
| swing6 | 8 | Reads at once as a blow with the shield; the board looks at the foe at 0.18 to 0.20, shoulder and elbow are right. Too near to `smite` (point 7) |
| swing7 | 8 | Wide wind-up, body low, mace far out before him, shield a counterweight behind. Shoulders hold. Lining loose (point 5) |
| guard3 | 8.5 | Low and braced on the hind leg, forearm behind the board, mace seen, unlike `guard`. The best of the new ones; from 0.32 the brow hides the eyes from above, 6 degrees would do |
| hurt4 | 7.5 | Shield flung open, breast bare: clearly another hit than the other three. The mace covers the mouth (point 3) |
| die2 | 7.5 | Off his feet and flat in a quarter of a second, the things fall after him with weight. Boot through the shield (point 2), no head (point 6) |
| Crusader's Charge b | 7.5 | Run, swing out, thrust: the second beat is seen from above and has weight on the front leg. In the thrust itself, 0.56, the forearm is in the board (point 1) |

## Good, must stay

- His stand, walk and run at peace: strap, shield, fist on the mace. The best of the round.
- The right hand in all seven blows; the closed left fist.
- The great stroke: the mace is in the ground, the boots are on it. The signature stands on both feet after the blow.
- guard3 as it is.

## Alike

- **swing6 and `smite`**, from 0.23: the same picture but for the left leg (point 7).
- **swing4 and Vengeance**: both rise from low right to high left. The stance (wide and low, against upright) and the end (over the shoulder, against before the shield) keep them apart. Leave it, but do not bring them nearer.
- **hurt3 and guard2**, 0.20 to 0.45: the same bent front leg, the same shield, the mace in the same place. Whether he was hit or has parried cannot be told. No fault of this round.
- The seven plain blows among themselves: no two alike.

With point 1 cured I would give 8 and APPROVE; 2, 3 and 5 would make it 8.5. For the next round please show again the shield on the back in the other eight suits, and `stow` from the side.
