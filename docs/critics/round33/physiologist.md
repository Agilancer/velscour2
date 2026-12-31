# Round 33, The human physiologist: the gestures of the people of Herrington Hollow

Judged: could a healthy person of that age do this, and would they. Every sheet of the eleven keepers, the 47 townsfolk, Homunculus (talk, work, flow) and the first conversation at 390x844 was looked at; what looked wrong was enlarged first. 844x390 and 1280x720 of the first conversation were not looked at. Percy has no sheet of single gestures: Percy is judged by the row of one gesture after another. No picture is taken from above, so how far an arm goes behind the shoulders comes from the numbers, not from the eye.

**The joints are in order.** No shoulder out of its socket, no elbow bent backwards, no broken wrist or neck in any picture; in `cheer` and in the high waves the shoulder goes up with the arm. The furthest forearm roll is Ilse's, left, 90 (my limit is 85: a should). `bounds.mjs` was run again for the smith, Nell and Ilse: 0 faults.

**What fails is the feet.** Two different causes, one cure each.

- **A. People tread on the spot while they wave, lift the hat, sing or mourn.** Counted on the game's own path (`town.gest`), a step being an ankle that rises over 3.5 cm and comes down again: `waveR` 5 to 8 steps in about 2.6 s, `cap` 4 to 6 in 2.4 s, `sag` 4 to 6 in 2.7 s, `verse` 6 in 4.1 s. A boot comes down up to 40 cm from its place. That is about two steps a second, as fast as walking, from somebody who stands. A person who waves shifts the weight once; one who mourns stands still. `agree`, `open`, `talk`, `fold`, `look`, `ease`, `chuckle` and every hand-told trade gesture: 0. I call it a [must] from 5 steps in one gesture, a [should] below that.
  **Cure, one line** in `gesture()` of `src/anim/manners.js`: every gesture that keeps the stand (`stays` not empty) gets an empty step list, `c.steps = []`. Tried outside the repo on Stevie, Garrick, Vane and Nell: 0 steps, the boots drift 2 to 6 cm, the hips still sway up to 8 cm, no new joint fault.
- **B. Homunculus walks on a treadmill and skates**: see his block.

### npc_weapons (Garrick): 7.8 REJECT
Works: `swing` runs from the hips through the trunk into the arm; folded arms, `length` and the laugh are a strong man's at ease. Shoulders sound from both sides.
1. [must] front | `sag` @ 0-2.6: 6 steps in 2.6 s while he mourns (`cap*.8`: 4) -> cure A: 0 steps, both soles stay.
2. [should] front | `length` @ 1.46-2.83: palms hang down, fingers droop; hands that show a length face each other -> roll both forearms 80 so that the palms look inwards, hands in line with the forearms.
3. [should] side | `face`: the hand stands beside the head, not on it -> 5 cm nearer, until the fingers rest on the brow.

### npc_armor (Stevie): 7.6 REJECT
Works: `flex` has the elbow at shoulder height with the shoulder under it (the dark patch in the armpit is shade); in `roar` the trunk leads and the head follows.
1. [must] front and side | `waveR` @ 0-2.5: 6 steps, and `sag` 5 in 2.6 s -> cure A. (`hail` 4 in 1.4 s goes with it.)
2. [should] side | `sag` @ 1.0-2.0: back bowed about 45 to 60 in a breastplate -> 35 to 40.

### npc_enchant (Lily Belle): 8.5 APPROVE
Works: `ring` and `part` are light and come from the shoulder, elbows low, wrists nearly straight; the head goes with the hand.
1. [should] front | `sag/R` @ 0-2.9: 3 steps -> cure A.

### npc_alchemist (Wren): 7.6 REJECT
Works: `sniff`, `pinch` and `stir` are small and near the body, as an old woman moves; the head comes to the hand.
1. [must] front | `waveR/R*.7` @ 0-3.1: 6 steps (`*.8`: 5), two a second, at her age -> cure A.
2. [should] side | `sag/R` @ 1.0-2.5: back bowed 67, the furthest of anybody (72 is the end), and then she straightens without a hand on anything -> 40 to 45, 0.4 s longer on the way up.

### npc_gems (Zafir): 7.4 REJECT
Works: `light` is a stone held up and looked at, eye, hand and stone in one line; the shoulders stay low.
1. [must] front | `waveR` @ 0-2.7: 7 steps; `cap` 6 in 2.7 s -> cure A.
2. [should] front and side | `ear` @ 0.85-2.2: no joint fails, but the hand lies across the mouth on the LEFT cheek (fingers 1 to 6 cm left of the middle, 7 to 14 cm before the head joint): a hand over the mouth, not a stone at the ear -> fingers 10 to 12 cm to the right and at most 5 cm ahead; the elbow stays at about 135.

### npc_socket (Jamie): 7.8 REJECT
Works: `glasses` and `card` are a careful person's hands: elbows in, wrists straight, the head bent towards the work. Everything but the farewell would pass.
1. [must] front | `waveR*.8` @ 0-3.4: 6 steps -> cure A.

### npc_gamble (Fortunato): 8.7 APPROVE
Works: the best of all. `shake`, `oath` and `woe` begin in the trunk; at `woe` @ 0.97 the right arm goes far back, but the breast turns with it, so the shoulder is at peace. At most 1 step.

### npc_infernal (Malakor): 7.9 REJECT
Works: `scales` and `beckon` are slow and carried by the shoulder blade; the pack is borne by a trunk that leans against it.
1. [must] front | `sag` @ 0-2.6: 6 steps, under a pack, in grief -> cure A. Nothing else stands between them and approval.

### npc_captain (Vane): 8.7 APPROVE
Works: `brow` is a soldier's salute, elbow a little before the shoulder, wrist straight; `palm` and the folded arms are calm; 2 steps at most.
1. [should] front | `sag/L*.8`: 2 steps -> cure A.

### npc_doors (Percy): 7.3 REJECT
Works: in `frame` and in the wave both arms go high and the shoulders rise with them; the refusal opens from the breast.
1. [must] front | `waveR*.8` @ 0-2.6: 8 steps, the most of anybody with Aldric; `cap*.9` 6 in 2.4 s, `sag` 6 in 2.7 s. In `cap` one foot comes to stand before the other, almost crossed -> cure A.

### npc_chorus (Halla): 7.7 REJECT
Works: `verse` is sung with the breast open and the arm carried from the back; `bar` and `hush` are easy on wrist and elbow.
1. [must] front | `verse` and `verse/B` @ 0-4.1: 6 steps each. A singer plants the feet and breathes against them -> cure A; let the hips sway 5 to 8 cm instead.
2. [should] front | `sag`: 4 steps -> cure A.

### npc_smith (Homunculus): 7.0 REJECT
Works: the work is right. Hammer, tongs, bellows, tub, file and wheel are done from a wide, staggered stand, trunk over the hips, the elbow never locked; the blow falls from the shoulder and the left hand is still. (The tools are not drawn on the sheet: the grip cannot be judged there.) `roar`, `clap`, `both`, `agree` and `cheer` are sound above the belt.
1. [must] front, side and in the first conversation ("Homunculus the Proud, blacksmith and paladin!") | `cap` @ 0-2.5, `greet_4` @ 0-1.5: he walks on a treadmill. The recording is of somebody walking; his hips stay where they are and the boots go through under him: 4 steps in 2.5 s, the rear boot 19 cm up behind him, strokes of 50 to 60 cm back along the floor with the sole down -> see 2.
2. [must] numbers, and the change of stand in the sheets | every other word of his but `nod` and `fold_arms_ual`: when it begins, both boots slide 20 to 35 cm over the floor in half a second without being lifted, and slide back when it ends. Nobody can do that on cobbles with his whole weight on the soles -> **one cure for 1 and 2**, in `src/anim/smithrig.js`, `update()`: a layer that is not `BUSY` is laid only from the spine up (`this.lay(e, BUSY.has(l.name) ? null : this.masks.top)`; `hammer_hold`, `tongs_carry` and `nod` may keep their legs). Tried outside the repo on fifteen of his words: the boots travel 0 cm, the head stays within 16 cm to the side and between 10 cm behind and 27 cm ahead of the middle of the feet, no new joint fault. Not seen in a picture: look at `roar` and `face` afterwards.
3. [should] front and side | `face` @ 0.07-2.23: for more than 2 s he stands with the knees bent, the pelvis pushed forward and the whole trunk leaning; it reads as falling over, not as grief -> cure 2 straightens hips and knees; then back 30 to 35 instead of 48.
4. [should] front | `weighs`, `lays`, `press` last 1.3 to 1.4 s and the arms make their whole way in about 0.35 s: hurried for arms of that weight -> speed .85.

### The townsfolk (47 as a group): 7.4 REJECT
Works: age and temper are to be seen: Bramble and Agatha small and bent, Isolde open, Gorm and Halvard sparing. Whoever sits (Bastian, Cassius, Hilda, Perrin, Tobin, Varric, Ysabet) stays seated on both hips and moves from the waist. Maeve rises from her knee over the front foot, as one does. The goblin children (Greener, Grinner, Gobble) bow, laugh and dance with bent knees and whole legs. In the shrug and the big "no" (Ulf, Rowan, Halric, Pip) the trunk goes 20 to 25 to the side with the arm: large, but a body does it.
1. [must] front | **Finn**, `kick` @ 1.26-1.55, side; `roar` @ 2.42-2.80; `jig` @ 1.51-1.98; "ask", row 2, picture 14: the lower leg is torn. The shin is gone, the boot hangs from the hip on a thin dark spike, the cuff is drawn into flaps. This is the skin, not the pose -> give boot shaft and cuff to the shin and foot bones alone, and the strip from the seat to the boot to one bone; then look at `kick` from the side.
2. [must] front | thirty-three people tread on the spot, 5 to 8 steps in one gesture (`waveR`, `cap`, `sag`): Agatha, Agnes, Aldric (8), Bess, Bjorn, Bramble, Brina, Cael, Dain, Edric, Elowen, Elsabet, Ferris, Finn, Gorm, Greta, Hale, Ilse, Isolde, Kestrel, Marta, Mira, Nell, Odo, Ottilie, Quill, Rosette, Rowan, Rowena, Tomas, Ulf, Zahra, Zebulon -> cure A, the same line.
3. [should] numbers | **Ilse**: left forearm rolled 90 (85 is the end), wrist bent 56 at most; in the picture it does not look broken -> 10 less roll, and let the elbow go out 10 instead.
4. [should] front | **Halric**, "idle", row 4, pictures 4 to 8: the head sinks between the shoulders under the fur until only the crown is seen, for 1.5 s -> neck 15 less down.

The other thirteen (Greener, Grinner, Gobble, Pip, Halvard, Halric, Maeve and the seven who sit) pass as they are.
