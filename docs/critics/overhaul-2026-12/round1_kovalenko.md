# Round 1, twenty heroes: Viktor Kovalenko (character art, topology, rigging)

Pass: 8.5 or more and no CRITICAL. Judged only from the sheets `twenty`, `move` and `peace` and from enlarged crops of them.
Triangle count, bone count, skin weights and relief orientation are **not verified** for any hero: both checks had failed to start (`skins.txt`, `relief.txt`) and Python here has no numpy. Nothing below counts them as passed.
"POSE/RIG" can be cured in keyframes, sockets or rig code; "MODEL" is mesh or texture and is recorded, not asked for now.

## Paladin

- **Score:** 8.6 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | Baldric, chest | The dark outer strap bows clear of the chest with air behind it (peace, near view; right hand, near) | Bind the strap to the chest bone and push it 2-3 cm in; or hide it while the shield is in the hand |
| MINOR, POSE/RIG | handR, forearmR | In the flinch, 0.13 to 0.24, the mace vanishes behind shield and torso: a weaponless lump | Keep the mace head above the shield rim, wrist 10-15 cm further out |
| MINOR, POSE/RIG | Shield arm, game camera | Front left and back right from the game camera: shield and body become one black shape | Open the shield 10-15 degrees outward so that a slit of floor shows |
| MINOR, MODEL | Hanging parchments, tassets | Rags end in single hard triangles (right hand, near) | Record only |

- **Single highest-impact fix:** seat the floating baldric on the chest.

Fist is closed on the haft, wrist straight, elbow hangs. That is what a grip looks like.

## Ranger

- **Score:** 7.9 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | Bow, handL | The lower half of the string goes in at the belt and comes out through the purple drape: it cuts hip and cloak (back left; his left; back left, game) | Roll the bow about the grip 20-30 degrees so the string side turns off the body, or carry the hand 8-10 cm further out |
| MAJOR, MODEL | handR fingers | The hanging right hand ends in one flat, sharp wedge, no fingers (right hand, near) | Mesh is frozen: curl the fingers 25-35 degrees and turn the palm to the thigh so the wedge does not point at the camera |
| MINOR, POSE/RIG | Bow, front | From the front, and front from the game camera, the bow is seen edge on: a stick beside the leg | The same roll cures it: 25 degrees shows the curve |
| MINOR, POSE/RIG | Quiver, braid | The braid runs into the quiver's rim and strap (left, behind, near; back, game) | Move the quiver 3-4 cm toward the right shoulder or key the braid to the other side |
| MINOR, MODEL | Leather and cloth | Light speckle over dark brown everywhere; the torso is mush at 100 px, only the hair reads | Record only |

- **Single highest-impact fix:** roll the bow out so the string clears hip and cloak.

The draw itself is right: hand at the cheek, elbow behind it, string on the fingers (swing1, 0.27).

## Barbarian

- **Score:** 8.3 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, MODEL | Left axilla | A hard-edged, square step of bare skin sits between arm and vest behind the armpit (left, behind, near) | Adduct aL by 4-6 degrees and lower clavL 3 degrees so the fur falls over it; the proper cure is mesh |
| MINOR, POSE/RIG | Fingers, both hands | Fingers lie slack around the haft; the first two stand off it (left hand, right hand, near; from above) | Close the finger chain another 20-25 degrees |
| MINOR, POSE/RIG | Spine, swing1 | At the blow, 0.37, he folds at the waist and shows the camera his crown | Take 10-15 degrees out of the lumbar bend, put it into the front knee and the shoulder drop |
| MINOR, POSE/RIG | Forearms, swing3 | At 0.27 the two forearms lie on each other with no gap between | Part the wrists by 10 cm at the blow |

- **Single highest-impact fix:** hide the square patch in the left armpit by closing the upper arm and lowering the clavicle.

Axes straight ahead is the owner's rule and I do not count it, though from dead front they read as pistols.

## Monk

- **Score:** 8.1 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | Staff, swing1 | After the hit the lotus sweeps against waist and then face, and the shaft lies across the book (0.28, 0.37) | Bring the staff home on an arc 25-30 cm further from the chest |
| MAJOR, POSE/RIG | thighL/R, book, swing3 | The raised knee and shin come up into the book's underside (0.21, 0.30) | Lift the book 15 cm and carry it outward during the kick |
| MINOR, POSE/RIG | Fingers, handR | The staff hand has long straight fingers that point past the shaft instead of closing (right hand and right shoulder, near) | Curl all four fingers 35-45 degrees more, thumb over them |
| MINOR, POSE/RIG | Staff, front right | From front right the lotus covers half the face, from the game camera the chest | Move the staff 10 cm outward |

- **Single highest-impact fix:** a wider way home for the staff in swing1.

Standing, he is among the cleanest: elbows down, sleeves whole, silhouette unmistakable.

## Necromancer

- **Score:** 7.9 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | forearmL, skull | The skull is held before the collar: from front, front left, half high and front from the game camera it sinks into the chest, brown on brown | Turn the forearm 25-30 degrees outward and lower the hand 8-10 cm, into the free space beside the shoulder |
| MAJOR, POSE/RIG | Whole figure at 100 px | Front, back and front left from the game camera: a rounded lump, neither skull nor class to be read; walking the same | Follows from the first fix; also carry the wand 10 degrees further out |
| MINOR, POSE/RIG | handR on wand | The fist holds the very end of the bone; no butt shows behind it (right hand, near; his right) | Slide the socket 5-6 cm up the shaft |
| MINOR, MODEL | Sleeves, armpits, elbow | Upper arm and hollow of the elbow are plain black from behind (left, behind, near) | Record only; a rim in the base colour would do it |
| MINOR, MODEL | Gloves | The right hand is a dark mitten without a finger edge | Record only |

- **Single highest-impact fix:** carry the skull out beside the shoulder instead of before the chest.

## Gunner

- **Score:** 8.7 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | handR pistol, game camera | Front from the game camera the raised pistol points at the lens and shrinks to a stub | Swing the barrel 15 degrees outward |
| MINOR, POSE/RIG | handL pistol | The lowered barrel lies on the coat tail (left hand, near; front left) | Elbow out 3-4 degrees |
| MINOR, POSE/RIG | swing2, cast | Left arm crosses the chest under the right one; both pistols and chest merge (swing2 0.15 to 0.28, cast 0.17 to 0.33) | Fire the left pistol along its own shoulder line |
| MINOR, MODEL | Coat hem at the left knee | Stiff triangular shards stand off the boot (boots, near) | Record only |

- **Single highest-impact fix:** 15 degrees of outward yaw on the raised pistol.

## Wizard

- **Score:** 8.2 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | Staff against book, swing3 | The foot of the staff comes down on the book at 0.14 and stands on it at 0.25; at 0.36 it runs back between book and chest | Carry the book 20 cm to the left during the stroke, or slide the grip so less shaft hangs below the hand |
| MAJOR, POSE/RIG | Staff head | From dead front, back and front from the game camera the ring is edge on: a spear, not a wizard's staff | Turn the staff 40-50 degrees about its own axis in the hand socket; nothing else changes |
| MINOR, MODEL | Left thumb | Under the book sits a flat, pale, cut-off cap where the thumb should end (left hand, near) | Tuck the thumb behind the spine of the book so it is not seen |
| MINOR, POSE/RIG | Staff, front right | The ring covers his whole face (front right) | Hand 8-10 cm further out |
| MINOR, MODEL | Robe | From belt to knee near-black rags without separation (back left, back) | Record only |

- **Single highest-impact fix:** turn the staff about its own axis so the ring faces the camera.

The closed right fist on the shaft is the best staff grip of the set.

## Totem Master

- **Score:** 7.8 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | handR on staff | The hand grips a carved head far thicker than a fist: the palm must be inside the wood, the fingers lie flat over the mask's cheek (right hand, near; his right) | Slide the hand socket 15-20 cm down to the thin shaft under the last mask and close the fingers there |
| MAJOR, POSE/RIG | Staff, swing1 | On the way home, 0.46, the carved end lies flat across belly and skirt | Lead it 25 cm further forward |
| MAJOR, MODEL | Cloak, hair, back | From behind and in every walking frame from behind one brown-black heap without shoulders, arms or waist (back; back, game; walk, back) | Mesh is frozen: open the staff arm 5-8 degrees so at least one arm stands free |
| MINOR, POSE/RIG | forearmL, small totem | From front left the totem stands before the shoulder and disappears in it (front left; half high) | Turn the forearm 15-20 degrees outward |
| MINOR, POSE/RIG | Staff, front right | The top mask covers half the face | Hand 8-10 cm further out |

- **Single highest-impact fix:** put the right hand on the thin part of the shaft.

## Arcane Sorcerer

- **Score:** 8.3 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | Fingers, handL | The orb stands with its pin on the heel of a half-closed fist: neither held nor hovering (left hand; left, behind, near) | Open the fingers by 40 degrees to a bowl and lift the orb 4-5 cm over the palm so it plainly hovers, or close thumb and two fingers on the pin |
| MAJOR, POSE/RIG | swing3 | At the hit the orb hangs before the face and hides it, 0.33 to 0.43 | Bring handL to chest height and 15 cm outward |
| MINOR, POSE/RIG | Halo of moons | Tilts back 25-30 degrees standing, upright in the run: seen from behind in the game it lies across the back of the head as a bar (back, game; back left, game) | Tilt it forward by 15 degrees |
| MINOR, POSE/RIG | handR on wand | The fist sits at the very end, no butt behind it (right hand, near) | Socket 4-5 cm up |

- **Single highest-impact fix:** open the left hand under the orb.

Best value separation among the casters: purple, grey hair and gold all survive at 100 px.

## Rogue

- **Score:** 8.7 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | handL dagger, run | In the back swing, 0.40 and 0.47, the blade lies on or in the hip cloth; I cannot tell which at this size | Roll the wrist 15 degrees outward in the back swing |
| MINOR, POSE/RIG | Daggers, front | From dead front both blades are foreshortened to nothing | Turn the left blade 20 degrees outward |
| MINOR, POSE/RIG | Boots | 21 cm between the ankles, the narrowest of all; the boots overlap in the near view | 3-4 cm wider |
| MINOR, MODEL | Face, boots | Face smoother than the rest of the cast; boots one flat dark brown | Record only |

- **Single highest-impact fix:** the left wrist in the run.

Hands right under the guards, waist, elbow pocket, hip tilt: a clean, readable figure.

## Vampire

- **Score:** 8.1 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | Goblet, stowed | At peace the goblet hangs upside down on the hip with its red wine still in it (peace, back) | Hide the wine surface while it is stowed, or hang the cup upright |
| MAJOR, POSE/RIG | Sword, swing2 | At 0.22 the blade is drawn across his own face and collar | Pass it 25 cm in front of the chest, or finish the cut lower |
| MAJOR, POSE/RIG | Goblet before the chest | From front, front left, low and in all of walk and run from the front the cup covers breast and jabot; from the game camera, front left, figure and cup are one lump | Turn the forearm 20-25 degrees outward: the cup beside the shoulder, not before the heart |
| MINOR, POSE/RIG | Sword, front left | The blade vanishes behind the leg; only a tangle of guard rings is left in the hand (front left; half high) | Turn the blade 20-25 degrees outward |
| MINOR, MODEL | handR | Black glove, black rings; only white nails show where the hand is (right hand, near) | Record only |

- **Single highest-impact fix:** the cup 20-25 degrees outward.

## Lancer

- **Score:** 7.9 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | Shield, forearmL | The shield hides the man: front left, half high, low, and the whole walk from the game camera show a head, a board and one boot | Turn the shield 25-30 degrees to his left and lower it 8-10 cm; breastplate, belt and front leg must show |
| MAJOR, POSE/RIG | Lance, swing3 | After the low hit, 0.58, the lance head comes across his own front shin | Stop the sweep 20 degrees earlier or raise the point by 30 cm |
| MINOR, POSE/RIG | aL, at peace | Upper arm at 0.62 with the hand on the hip; the pauldron plates fan out (numbers; peace, front). No prop in the hand, so I do not void him for it | Bring the elbow in to 0.45 |
| MINOR, POSE/RIG | Stowed lance | Stands clear behind the shield with air between and nothing holding it (peace, side) | 4-6 cm closer |
| MINOR, MODEL | Shield, inner face | Rows of small triangular splinters poke out of the planks (left, behind, near; back left) | Record only |

- **Single highest-impact fix:** turn the shield off the body by 25-30 degrees.

Grip behind the vamplate is correct, the plates follow the shoulder well.


## Slime Lord

- **Score:** 7.6 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, MODEL | Head, hands | One flat saturated blue: no readable eyes, hardly any form in the shading. An untextured dummy's head on a well painted coat (left and right shoulder, near; peace, near) | Record only; darker creases and eyes belong in the paint |
| MAJOR, POSE/RIG | Mace, swing3 | At the marked hit, 0.42, the mace head is already back up beside the jar and his left shoulder; at 0.54 the arm lies across his face | Marked hit with the mace out in front at full reach; way home below the chin, clear of the jar |
| MAJOR, POSE/RIG | Jar, forearmL | The jar stands before the body: front left game, his right game and run front 0.00 and 0.60 are one lump at 100 px | Jar 12-15 cm further to his left, palm turned out 20 degrees |
| MINOR, POSE/RIG | Mace, swing2 and cast | The weapon disappears behind the body, swing2 0.60-0.82 and cast 0.23-0.63 | Keep the head outside the right hip |
| MINOR, POSE/RIG | handR | The right fist lies against pouch and bottles (right hand, near) | Hand 5 cm outward |

- **Single highest-impact fix:** the jar 12-15 cm out to his left, so that man, jar and mace are three shapes.

The jar sits properly on the palm and both arms hang close. That part is right.

## Death Knight

- **Score:** 8.3 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | Greatsword, roll | The blade stands edge on from the front and in front and front left game: the largest weapon of the twenty shrinks to a line | Roll it 30-35 degrees about its own axis, wrists with it, so the flat faces the camera |
| MINOR, POSE/RIG | aL, forearmL | Left upper arm at 0.65 and the forearm bars the chest; of the blue rune only a corner shows (front). Two hands on a greatsword, so the light-prop rule does not void him | Elbow down to about 0.50, hilt 6-8 cm lower |
| MINOR, POSE/RIG | Guard, clavR | Guard and blade root lie tight over the right pauldron (his right). I see no clear penetration, but no air either | 3-4 cm of air |
| MINOR, POSE/RIG | head | Bowed; from the front the eyes read as shut | Pitch up 5-6 degrees |
| MINOR, MODEL | Whole body | Very dark and even in value; plate, cloth and boots run together at 100 px | Record only |

- **Single highest-impact fix:** roll the greatsword 30-35 degrees so its flat is seen.

The grip is what I want everywhere: right hand under the guard, left below it, pommel free.

## Dragon Knight

- **Score:** 8.6 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | Shield | Covers most of the body from front left, low and in the walk from the game camera | Turn it 10-15 degrees to his left |
| MINOR, POSE/RIG | handR | Wrist bent and the hand hidden behind the guard at the hip (right hand, near) | Straighten the wrist by about 15 degrees |
| MINOR, POSE/RIG | aR, at peace | Upper arm 0.58, hand on the hip; nothing in the hand (peace, front) | 0.45 |
| MINOR, POSE/RIG | Stowed sword | Its guard sits against the right elbow and the fur (peace, back and near) | Sword 5 cm back or 10 degrees steeper |
| MINOR, MODEL | Hair | One solid mass from behind (back) | Record only |

- **Single highest-impact fix:** turn the shield 10-15 degrees outward.

Horns, shield, sword: known at once at 100 px. Clean elbow, hand under the guard.

## Dragoon

- **Score:** 8.0 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | Spear, both hands | Spear head, black wings and rag lie over or against his face from front left, low, half high and through the whole standing strip | Carry the head 20-25 cm further to his right, or tilt the shaft 15-20 degrees outward; the face stays free |
| MAJOR, POSE/RIG | Spear, game camera | Front left game and the walk from the game camera: the spear shrinks to a stump; front game it tangles with chest and streamers | The same tilt cures it: the shaft must cross the view, not run along it |
| MINOR, POSE/RIG | handL | The gauntlet plate hides the fingers; the grip can hardly be read (left hand, near) | Turn the forearm 15-20 degrees so the fingers show |
| MINOR, POSE/RIG | Stowed spear | Stands upright with its head directly over his own (peace, front) | Slant it 20 degrees |
| MINOR, MODEL | Rags and streamers | Many thin strips that become noise at 100 px | Record only |

- **Single highest-impact fix:** tilt the spear 15-20 degrees outward, away from the face.

No shield and two hands on the shaft, as ordered.

## Ninja

- **Score:** 7.6 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | handR, fingers | The right hand does not hold the sword. Fingers and thumb make an open ring above the handle with the red scarf showing through it (right hand, near) | Close the fingers round the handle, move the palm onto it |
| MAJOR, POSE/RIG | handR, handle | A good stretch of bare handle between the hand and the guard (right hand, near). The rule is: right under the guard | Slide the hand up to the guard |
| MAJOR, POSE/RIG | aR | Upper arm at 0.88, elbow at shoulder height, fist before the mouth (front, front right, back). A katana in two hands is not a light prop, so not void, but it is a chicken wing | Hilt down 15-20 cm, elbow to 0.50 |
| MAJOR, POSE/RIG | Katana, front | Seen from the front there is no sword, only a guard floating at the right shoulder; walk front the same | Point 25-30 degrees to his right and up |
| MINOR, POSE/RIG | handL | Fingers stick out open past the handle's end (left hand, near) | Curl them |
| MINOR, POSE/RIG | Cast | Legs spread wide with bent knees, 0.18-0.49; the nearest thing to a squat he does | Boots 10 cm closer, hips up |

- **Single highest-impact fix:** hilt down 15-20 cm with the right hand closed directly under the guard.

Run and peace are among the best of the twenty. The armed stand is not.

## Carrion Witch

- **Score:** 8.6 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | Staff crook | Crook and bird skull lie over the face from front right (also right shoulder, near) | Staff 10-15 cm further to her right |
| MINOR, POSE/RIG | Raven | Covers her left eye from front left (left shoulder, near) | Raven 4-5 cm outward on the shoulder |
| MINOR, POSE/RIG | Lantern, swing2 | At the marked moment, 0.28, the lantern is flat before the skirt; the gesture hardly reads | 20 cm further forward |
| MINOR, POSE/RIG | Stowed staff | Runs close along the hair with its head above hers (peace, front and back) | 5 cm outward |
| MINOR, MODEL | Bodice, sleeves | Brown speckle without clear materials (left shoulder, near) | Record only |

- **Single highest-impact fix:** move the staff 10-15 cm outward so the crook leaves the face.

Arms hang, the lantern has weight, crook and green light read at 100 px. The best stand of the casters.

## Boomerang Knight

- **Score:** 8.2 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | handL, fingers | A fingertip lump comes out through the flat face of the left boomerang while the hand is behind it (left hand, near) | Move the weapon 2-3 cm out of the palm and lay the fingers round the edge |
| MAJOR, POSE/RIG | Left boomerang | Lies across thighs and shins: front, half high, walk front, walk and run from the game camera; it hides the stride | Turn it 30 degrees to his left, outside the knee |
| MINOR, POSE/RIG | swing2 | At the marked hit, 0.17, the weapon is edge on before his own belly; the reach comes only at 0.24-0.32 | Hit at full reach |
| MINOR, POSE/RIG | handR | The fist touches the shoulder band and brooch (right hand, near) | 4-5 cm forward |
| MINOR, MODEL | Boomerangs | As long as his leg; they outweigh him in every silhouette | Record only |

- **Single highest-impact fix:** turn the left boomerang outside the knee and seat it so no finger comes through.

Upper arms 0.13 and 0.30: no waiter's arm. Shoulders fold well.

## Bard

- **Score:** 8.0 / 10
- **Verdict:** REJECT — REWORK REQUIRED

| Severity | Region / bone | What fails, and where I saw it | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | Lute | The neck stands so steep that from both sides the pegs are at his mouth: he plays a flute (his left, his right, walk side) | Neck 25-30 degrees flatter, head of the lute out past the left shoulder |
| MAJOR, POSE/RIG | Lute, silhouette | Lies flat on a body of the same brown; in front, front left and back right game he is a lump without an instrument | The flatter neck sticks out of the outline |
| MINOR, POSE/RIG | aL | Upper arm at 0.61 with the hand drawn in to the chest (front; left hand, near). A lute in two hands is not on the light list, but it is the same wing | With the neck flatter, elbow to 0.45 |
| MINOR, POSE/RIG | swing1 | The marked moment, 0.17, cannot be told from the stand | Follow through on the strings with a visible elbow |
| MINOR, POSE/RIG | Lute, run | The right arm swings free and the lute hangs from one hand on its neck, no strap (run, front) | Clamp the body under the right forearm |
| MINOR, POSE/RIG | handR, at peace | Hand held out, curled round nothing (peace, front) | Let it hang, or rest it on the belt |

- **Single highest-impact fix:** lute neck 25-30 degrees flatter.

Face, sleeve and cloak are excellent; the right hand really lies on the strings.

## Shared by several heroes

1. **The held thing lies before face or chest** from front left, front right or the game camera: Necromancer, Vampire, Totem Master, Wizard, Slime Lord, Dragoon, Bard, lightly Carrion Witch. Carry it outside the shoulder line.
2. **Weapons edge on or end on from the front**: Ranger, Wizard, Death Knight, Ninja, Dragoon, lightly Rogue and Gunner. The Barbarian's axes too, but by the owner's rule.
3. **The weapon crosses its own man on the way** : Monk, Wizard, Totem Master, Lancer, Vampire, Slime Lord.
4. **Hands that do not hold**: open, sunk or on the wrong part of the haft: Ninja, Boomerang Knight, Totem Master, Arcane Sorcerer, Monk, Ranger, Necromancer, Barbarian.
5. **Shields and flat weapons that hide the stride**: Lancer, Boomerang Knight, lightly Paladin and Dragon Knight.
6. **Marked hit is not the moment of greatest reach**: Slime Lord, Boomerang Knight, Bard.
7. **MODEL:** dark, speckled brown without clear materials on many bodies. Record only.
8. **Not verified:** skins and relief checks did not run on this machine; the technical budget is unjudged for all twenty.
