# Round 33, the gestures of Herrington Hollow after the cures: the Creature Animator

Judged: only what the people do with themselves and how one thing goes over into the next. Seen: every keeper, folk and smith sheet, the welcome at 390x844 and 844x390, all single gestures supplied, and crops of whatever is reported. Measured: `graces.mjs` (pass: 2286 changes, hardest 1.9 m/s in one picture, Homunculus 2.0; nobody more than 1.8 cm off the chair), `bounds.mjs` (pass, 239,981 pictures), and with scripts of my own boots, hips and fingertips of every gesture of all 58.

**Of the nine shared faults of round 32, seven are cured:** the laugh is a chuckle, `oh`, `hail` and `fold` are cut where they should be, one-beat words are short, listeners keep their hands still, the wave is one wave, and no recording comes twice running. Sadness now sinks and no longer breaks off. **One is left and has grown:** the boots tread on the spot (A), because everybody now greets with the one word that treads most. It is one line.

Not judged: the joints in `smith/flow`. The bench goes over in .06 s there, the game (`sign`) in .5 to .75 s; what looks hard on that sheet is not in the game. By the numbers he is as smooth as the rest.

### npc_weapons (Garrick): 8 APPROVE
Works: heavy, sparing, his own; the arms fold once and stay folded; the salute has the weight of the hand in it.
1. [should] `cap*.8`: left boot 60 cm of path, lifted 7 cm, under hips that stand (A).
2. [should] STILL `length` @1.46 to 2.83: both hands hang from the wrists, fingers down → palms facing each other, fingers ahead (`hR`/`hL` about [-.2, .1, .97]); right hand 10 cm out and back once.

### npc_armor (Stevie): 7.5 REJECT
Works: the roar is hers; the rap on the plate; the widest range of the twelve, and one thing flows into the next.
1. [must] `waveR` (her first greeting) @.7 to 2.4: she walks on the spot while she waves. Left boot 110 cm of path, right 47, lifted 8, hips 5 to 10. @.97 to 1.42 both boots are about 20 cm behind the hips with the knees bent, @2.1 the legs stand in a stride. Leg armour: nothing hides it → `steps: []` for the word (A).
2. [should] `flex` @1.0 to 2.3: the fist is closed now, but the pump cannot be seen → forearm 25 degrees in at 1.4, out at 1.7, in at 2.0; the shoulder rises 3 cm with it.

### npc_enchant (Lily Belle): 8 APPROVE
Works: `ring` and `part` slow, round, nobody else's; the veil hand never lets go; glad is glad now.
1. [should] `ring` is still small at 120 pixels → a third wider, the wrist leading.
2. [should] `sag/L` treads under the skirt, 49/37 cm (A).

### npc_alchemist (Wren): 8 APPROVE
Works: `sniff` arrives at the nose, holds still for .8 s and recoils; `pinch` is now rare enough to be a habit and not a tic; the chuckle suits an old woman.
1. [should] `sag/L@.85` @1.2 to 2.4: at the deepest her back is near level and the head lower than the shoulders → `*.7`.
2. [should] `waveR/L@.8*.7` treads 33/60 cm (A).

### npc_gems (Zafir): 7.5 REJECT
Works: `light` arrives and is quiet: a stone against the lamp. The chuckle, the greeting, the pace.
1. [must] STILL `ear` @.9 to 2.3 (idle and deal, so it is seen often): the right hand crosses to the wrong side. Fingertip 15 cm on the right at .8, **9 on the LEFT at 1.0**, 13 on the left at 2.2, 8 to 14 cm before the face; forearm across the breast, hand over the mouth: Zafir coughs. The keys are right: before `touches()` the fingertip lies at -22, +13, +11 (aside, up, ahead of the head), beside the ear; `touches()` takes it to +3, +12, +10 instead of the -10, +8, 0 that is asked for, since the wrist has so short a way to the shoulder that the four rounds do not close → take `[['R','ear',.85,2.2]]` out of `DEALS.ear` and bring the hand in by the keys, `fR` [-.62, .78, -.06] at .8 and 2.2; or let `touches()` keep a round only if `miss` has grown smaller. Good when the fingertip stays between -8 and -14 aside from .9 to 2.2.
2. [should] `cap@.95` 82/53 cm and the farewell `waveR` 108/58 cm on the spot (A).

### npc_socket (Jamie): 8 APPROVE
Works: the card, the glasses, the bent patience: Jamie from any distance. `glasses` arrives now (3 cm aside, 11 up).
1. [should] `glasses` @.7 to 1.3 from the game's height: the hand ends at the edge of the hood → 2 cm further in, head 4 degrees down to meet it.
2. [should] farewell `waveR` 96/32 cm on the spot (A).

### npc_gamble (Fortunato): 8 APPROVE
Works: `shake` has a fist and a tremble and a throw after it; the hands never lie, the face does.
1. [should] `oath` @.8 to 2.3: 1.5 s nearly the same picture → at 1.5 the raised hand sinks 6 cm and rises again, or 1.0 s in all.

### npc_infernal (Malakor): 8.5 APPROVE
Works: `beckon` is seen beside him, finger by finger; `scales` weighs something; the slowest and stillest of them all, and that is the threat.
1. [should] `sag` 60/51 cm on the spot (A).

### npc_doors (Percy): 7.5 REJECT
Works: `frame` goes up, draws the house and comes down in one breath; `knock`, and the woe nobody believes. He listens with quiet hands.
1. [must] both his greetings tread: `waveR*.8` 96/24 cm, `cap*.9` 75/55 cm, lifted 8 to 9. Row 1, pictures 2 to 4: knee up, boots together, boots apart, the hips where they were. In plate, legs bare to the eye → `steps: []` (A).

### npc_captain (Vane): 8 APPROVE
Works: `brow` arrives, stands still .6 s and is taken down: the only real salute of the town. The fist lands in the palm. No row repeats itself.
1. [should] `sag/L*.8` one boot 43 cm (A).

### npc_chorus (Halla): 8 APPROVE
Works: `verse` sings from the ribs, the feet stay, the arms come home; the finger at the lips is kept for greeting and for being alone.
1. [should] `bar` in tell, glad, idle and deal → out of `glad`.

### npc_smith (Homunculus): 7 REJECT
Works: in the welcome he acts: arms flung up at "You walked in!", the hand over the face at "Er. How are the boots?", folded arms while he listens. `clap`, `roar`, `nod` have his mass; `weighs`, `lays`, `press` end when they are done.
1. [must] `cap`, the first thing anybody sees him do (`smithy.js` 35), and also hail and idle: he strides on the spot. Boots 251 and 248 cm of path in 2.5 s, lifted 20 cm, hips 36 cm; rear boot in the air @.33 and 1.58. The welcome shows it ("blacksmith and paladin!", `act: 'cap'`, .8 s: hand at the head, one boot kicked up behind) → only the upper body from the recording: root, knees and hips from his stand, both boots left where they are (`steps: []`), as the townsfolk have it.
2. [must] STILL `greet_4` @.5 to 1.1: straight arm (elbow 19 to 27 degrees), flat hand, palm down, slanting up in the side view, for half a second; and 114/111 cm on the spot → elbow at least 70 degrees by .45 so that the hand is at the brow before the arm is long; or strike it from `HIS.hail` and put `sweep` there.
3. [should] `lays` @.57 to .82: both elbows fly up beside the head → arms at .7.

### folk_* (47 people): 7.5 REJECT
Works: clearly better than round 32. Nobody pops, nobody bends double who should not, nobody talks with the hands while listening; the seated seven act from the waist up and stay on the chair. Children are quick, the old slow, the proud spare. Best: Halric, Pip, Cassius (salute and thumb), Zahra, Tobin, Isolde. Rosette no longer dives, Maeve is left alone with her grave, Ferris and Perrin have more than one arm.
1. [must] STILL the greeting treads (A), worst where legs are seen: **Finn** 110/46 cm, **Ulf** 112/57, **Bjorn** 73/93, **Dain** 68/91, **Greta** 47/89, **Aldric** 69/52 (`cap`), **Edric** 53/0 and 86/52 (`cap`), **Brina** 96/22; half hidden by a skirt **Nell** 113/48, **Rowena** 112/46, **Marta** 109/59, **Bess** 82/48, **Isolde** 61/12, **Quill** 73/38. Finn, side view: @.99 legs together, @1.68 a stride back, @2.37 a stride forward, and the waving man has not moved. In `sag` the same, 45 to 73 cm. These 14 stand at 7.5, the others at 8 → `steps: []`.
2. [should] STILL **Maeve**: up from the knee in .6 to .9 s, in armour, the hand already on its way to her lips @.3 → 1.4 s: chest over the foot, hips, then the hand (hold `hush` back until .8).
3. [should] **Gorm**, **Elsabet**: `agree/B` as a greeting cannot be seen → chin up 12 degrees, held .4 s.
4. [should] **Pip**, **Rowan** `tell` (`oath`): a raised hand held six pictures (1.8 s) without life → let it sink 5 cm and rise on the second beat, or 1.0 s.
5. [should] **Bjorn**: mirrored, the arm is before his face for one picture @.6 → upper arm 10 degrees further out.

## Across all of them

A. **[must] Boots walk on the spot under hips that stand: `waveR`, `cap`, `sag`, 33 to 113 cm of path, 7 to 9 lifted.** `STILL` holds root, knees and hips, but not the boots: `treads()` in `rig.js` puts each boot down wherever the RECORDING has it, and the recording walks. → In `gesture()` (`manners.js`): for every word that is not in `LEGS`, `c.steps = []` (an empty list is enough: `!L.c.steps` is then false, `treads()` is not called and both boots stay where they stood). Then measure: path of either boot under 5 cm in all three.
B. **[should] `touches()` makes it worse when the wrist is near the shoulder** (Zafir's `ear`). `brow`, `nose`, `lips`, `light`, `palm` all arrive. → stop the round that does not bring the fingertip nearer.
C. **[should] Held gestures without a second beat** (`flex`, `oath`, a raised hand in `tell`): longer than 1 s the same picture is a statue → a small sink and rise in the middle.

For `graces.mjs`, so that no eye has to find these again: path of each boot during any word outside `LEGS` (over 5 cm fails), side of the head on which a `touch` hand ends, elbow under 35 degrees with the hand over the shoulder for more than .15 s. For `bench.mjs`: `flow` of the smith with the fade of the game.
