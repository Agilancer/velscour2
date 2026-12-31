# Round 34, group A: The Creature Animator

Seen: `keepers/`, `body/`, `smith/{talk,work,flow}`, `welcome/390x844`, enlarged where a fault was suspected. Pictures only; nothing was measured this time, "stands" means: on the sheets the boots are in the same place from the first picture to the last.
The jumps between the first and second picture of every row in `smith/flow` are the bench's (it fades in .06 s; the game in .5 to .75, `sign()` in `smithy.js`) and are not counted. That sheet therefore proves nothing about his transitions, neither good nor bad.

### npc_smith (Homunculus): 8 APPROVE
Round 33: 1 (strides on the spot in `cap`) CURED: `cap` is gone, `wave` is in its place, and boots, knees and hips stand in every talking row and in the welcome. 2 (`greet_4`, straight arm) CURED: in `wave` the elbow is bent from .21 to 1.49 and the hand goes up outside the head, the face stays free. 3 (`lays`) not cured, a should.
Works: over legs that stand the mass is in chest and shoulders: `roar` throws the head back, folds, comes up; `press` spreads low; the welcome goes from raised arms through the clap to the hand over the face and each is read at once.
1. [should] `wave` @.85 to 1.49: hand up and there it stays, drifting outward once; a wave has two beats → forearm in at 1.05, out at 1.25, in at 1.45, 15 to 20 degrees each.
2. [should] `face` @.07 to 2.23: ten pictures alike, chest and neck both bent so far that only the skull is seen from the game camera → neck back by 12 degrees, and one slow shake of the head from 1.0 to 1.7.
3. [should] STILL `lays` @.57 to .69: both hands fly to the height of the head for "I put it down before you" → arms at .7.

### npc_gems (Zafir): 8 APPROVE
Round 33: 1 (`ear` ends at the mouth) CURED: from .99 to 2.19 the hand is on his right, elbow out, fingertips at temple and ear, the face free from the front; from the side nothing lies over the mouth. 2 (boots in `cap`) CURED: they stand.
Works: `ear` and `light` are now two different things a jeweller does, one in and one up; both arrive in about .7 s and go home slower. `hail` into `tell` into `hear` flows without a jerk.
1. [should] `cap@.95` @.90 and 1.32: the forearm crosses his right eye, and the hand stands a hand's breadth before and over the turban and touches nothing → upper arm 15 degrees further out, fingertips to the edge of the turban at 1.0.
2. [should] `ear` @.99 to 2.19: 1.2 s one picture. He listens to a stone → at 1.5 head 5 degrees further to the hand, at 1.9 half back.

### npc_doors (Percy): 7.5 REJECT
Round 33: 1 (both greetings tread) CURED: in `waveR` and `cap` both boots stand from first to last, the hips over them.
Works: `waveR` is now a good greeting: up in .8 s, open palm, bent elbow, down by another way. `frame` and `knock` as before.
1. [must] his everyday `wave` (`act: ['wave', 'talk']` in `hollow.js`; `keepers/npc_doors`, row 3 last two pictures, row 4 first five, row 5 last five): the wrist is folded forward by about a right angle over an upright forearm, back of the hand up, fingers hanging: a hook, not a wave. The forearm goes to and fro and the hand never opens. It is the act he begins with, and it loops for seconds. I did not name it in round 33; it was my oversight. Cause: the hand-made loop `wave` in `src/anim/folk.js` (line 34) has keys for `aR` and `fR` and none for `hR`, so the hand keeps the direction it has when the arm hangs → give it `hR` along the forearm with a little lag, palm to the front: `[.22, .97, .10]` at 0, .6 and 1.2, `[-.20, .97, .10]` at .3 and .9, and take the arm down from [.5, .7, .3] to [.60, .25, .45] so that the elbow is bent; or put his recorded `waveR*.8` in its place, once, followed by a pause. Good when hand and forearm are within 25 degrees in every picture.
2. [should] `cap*.9` @.90 to 1.32: the forearm stands before half of his face → upper arm 15 degrees further out.

## Across all of them

A. **[must] The old loop `wave` has no key for the hand** (Percy; Marta has the same word in her `act`, look at her too). → as above, in one place.
B. **[should] `cap` hides an eye** (Zafir, Percy) → upper arm further out in the one word.
C. **[should] Held gestures without a second beat** (`ear`, `face`, the smith's `wave`).
D. For the bench: `flow` of the smith with the fades of the game (.5, .75 when something is broken off), or it goes on showing jumps that are not there.

# Group B: nine keepers, and Percy once more

Seen: `keepers/<id>`, `body/<id>`, `percy/`, enlarged where a fault was suspected. Pictures only, nothing measured: "stands" means the boots are in the same place from picture to picture. `cap` is not judged.
The one [must] all of round 33 shared (A, boots treading on the spot in `waveR`, `cap`, `sag`) is CURED on every sheet here: boots stand, knees and hips over them.

### npc_doors (Percy): 8 APPROVE
The [must] of group A (the hooked `wave`) is CURED: from .53 to 1.13 the hand continues the forearm, open palm to the front, elbow bent, and it goes to and fro in two clear beats; up in half a second, down by another way (`keepers`, rows 3 and 5). `hey*.9` leaves the face free where `cap` hid it. [should] from the side the fingers still fall forward by 30 to 40 degrees → `fingR`/`tipR` at 0 and .6 from 4 and 6 to 0, `hR` z from -.16 to -.25.

### npc_weapons (Garrick): 8 APPROVE
Had no [must]. `hey*.8` is his: short, heavy, from the elbow, the shoulder hardly moves, both boots stand. Folding the arms and unfolding them goes over cleanly. `length` is better: arms apart and one correction, but [should] the hands at 1.73 to 2.56 still hang about 30 degrees from the wrists with curled fingers and show no length → `fingR`/`fingL` to 0, `hR`/`hL` y from .1 to .25, palms facing.

### npc_armor (Stevie): 8 APPROVE
Her [must] (walked on the spot in `waveR`) is CURED: front and side, .06 to 2.07, the boots do not move, the hips stay over them, and the bent elbow lifts a hand that is seen beside the head. The turn from chest to hip in `shrug` and `both` carries the arms, not the other way round. [should] STILL `flex` @1.12 to 2.41: six pictures alike → forearm 25 degrees in at 1.4, out at 1.7, in at 2.0. [should] `waveR` has one beat only.

### npc_enchant (Lily Belle): 8 APPROVE
Had no [must]; the treading in `sag` is gone. `ring` is now wide enough to be seen and the sleeve hangs and lags under it; `part` opens from the middle and rests. The look round in `idle` (row 4, last three) turns over the whole back in .9 s with the hands following: calm. [should] `ask` and `tell` are near one picture for 1.5 s, one hand on the breast and one at the hip → the free hand 10 cm further out at the middle beat.

### npc_alchemist (Wren): 8 APPROVE
Had no [must]; `sag*.6` no longer lays the back level, the boots stand. `sniff` with the right hand (body sheet) reaches the nose, stays and recoils. [should] with the LEFT hand (`keepers`, rows 2 and 5: `ask`, `deal`) the hand ends over the eyes and the bridge of the nose, and the forearm crosses the face: she looks ashamed, not curious → mirrored word: fingertip 4 cm lower, upper arm 15 degrees further out.

### npc_socket (Jamie): 8 APPROVE
Had no [must]; the farewell stands. `card` is bent patience, `glasses` arrives in .6 s and goes home slower. [should] STILL `glasses` in the town's view (row 1, pictures 4 to 9, and row 5): fingertips at the edge of the hood beside the jaw, below the eye, 1.8 s → hand 3 cm further in and 5 cm up, head 4 degrees down, and away after 1.0 s.

### npc_gamble (Fortunato): 8 APPROVE
Had no [must]. The widest arcs of the town and the hips lead them: in `sweep_` the weight goes onto one leg first, then the arm rises, then the other hand answers. `shake` still throws. `oath` has a small sink in it now. [should] `cheer` (`glad`, row 3, pictures 5 to 10): both arms straight up for 1.8 s, one picture → two pumps, elbows 30 degrees in at .5 and 1.1, or cut at 1.2 s. [should] `woe`: the left hand passes flat before the whole face for one picture → upper arm 10 degrees out.

### npc_infernal (Malakor): 8.5 APPROVE
Had no [must]; the treading in `sag` is gone. `beckon` and `scales` slow, from the wrist, under a load that does not bob: the weight of the rack is believed, since the back goes first and the hand after. [should] `sag` @1.01 to 2.41: the rack bends in the middle like cloth → bind it to one bone of the back only.

### npc_captain (Vane): 7.5 REJECT
Had no [must]; `sag` stands, `brow` is still the only real salute of the town, `palm` lands. But his everyday act fails, and I did not name it in round 33: my oversight, the same as with Percy.
1. [must] `point` (`act: ['point']` in `hollow.js`; `keepers/npc_captain`, row 2 pictures 12 to 16, row 4 pictures 7 to 13): the forearm goes down to the map and the hand is folded inward at the wrist by 60 to 70 degrees, all fingers curled, for more than two seconds. Nothing points: he holds an empty hook over the table. Cause as with the old `wave`: the loop in `src/live/folk.js` (line 45) has keys for `aR` and `fR`, none for `hR` and the fingers → `hR` along the forearm in all three keys: `[-.08, -.50, .86]`, `[-.32, -.48, .82]`, `[.12, .12, .98]`, and `fingR`, `tipR` `[0, 0, 0]` (index straight if it can be had alone, the others at 40). Good when hand and forearm are within 20 degrees and the fingertips are the lowest and foremost point of the arm in every picture. Odo has the same act and is cured with it.

### npc_chorus (Halla): 8.5 APPROVE
Had no [must]. `bar` draws its measure from the shoulder, the wrist follows and the sleeve comes last: the best follow-through of the town. `verse` rises from the ribs, the hem stands, `sag*.35` is a grief and not a fall. [should] `hush` in the town's view (row 4, last two, row 5, first): the finger stands beside the cheek, not before the lips → fingertip 4 cm further in.

## Across group B

A. **[must] Hand-made loops without a key for the hand**: `point` now, `wave` before. `polish`, `fit`, `weave`, `stir`, `toss`, `count`, `read` in the same table have none either; on these sheets none of them hooks, but look there first when a hand hangs.
B. **[should] A hand that touches the face lands 3 to 5 cm off** in the town's view (Jamie's glasses, Halla's lips, Wren's left hand).
C. **[should] Held gestures without a second beat** (`flex`, `cheer`).

# Group C, the townsfolk, and Vane

Seen: `court8/keepers/npc_captain`, `court8/pages/page1` to `page8` once, six single sheets (Finn, Maeve, Dain, Grinner, Ulf, Ilse), suspicious moments enlarged. Pictures only, nothing measured, three pictures a second: a boot that slides between two of them I would not see. The bench shows no tools: whether Dain's and Greta's mallets lie in the fist is not judged here.

### npc_captain (Vane): 8 APPROVE
Works: the [must] of group B is CURED where it counted: in `point` the back of the hand continues the forearm in every picture, he bends over the table from the hips, and the arm then goes out across the map in one arc (row 3, pictures 4 to 12). At phone size it reads as a man with a map. `brow`, folded arms and `sad` stand as before.
1. [should] My second measure, fingertips lowest and foremost, is NOT met: with `fingR`, `tipR` at 0 the fingers keep the curl they were modelled with and lie across the hand (row 4, pictures 13 to 16, row 5, 1 to 3). Not seen at 120 pixels, seen in a close view → bend them open beyond 0, the other way, until they continue the palm.

### folk_* (47 people): 8 APPROVE as a whole, four persons excepted
Works: the town stands, greets and listens like people with weight. The proud spare their arms, the children throw theirs, the seated stay seated, and packs and cloaks go with the back.
The one [must] of round 33 (boots tread in `waveR`, `cap`, `sag`): CURED in the pictures. Finn, Ulf and Dain enlarged, Bjorn, Greta, Aldric, Edric, Brina, Nell, Rowena, Marta, Bess, Isolde and Quill on the pages: both boots in the same place through the whole greeting. Marta's `hail` and her neighbours' have a bent elbow and an open hand. Odo's `point` is not on his sheet: not seen, taken over from Vane.

Below 8, each with one [must]:
1. **Ilse: 7.5** [must] `light` (`tell` pictures 8 to 13, `idle` row 4 pictures 2 to 8): the raised hand is folded over at the wrist by about 80 degrees, fingers hanging down, beside the hood, for 1.8 s: a swan's neck, and it is in the outline. She should hold a crystal to the light → `hR` along the forearm (within 20 degrees) in the held keys, thumb and fingers up and closed round a stone; if `touch` turns the wrist there, limit it to 25 degrees; at 1.0 s turn the forearm 20 degrees and back.
2. **Finn: 7.5** [must] `sweep`, his only everyday act (row 3 pictures 4 to 10): no broom, and the hands do not hold one: the right hangs open at the thigh, the left lies palm up at the belt, and they come together and part with every stroke → a broom (`way_broom` exists) in both fists 35 cm apart, that distance fixed through the loop, `fingR/L` closed, stroke from the hips.
3. **Nell: 7.5** [must] `chop` (row 3 pictures 7 to 14): she chops with an empty open hand, palm up at the top of the stroke → a knife in the right (`TOOLS`), fist closed, wrist in line with the forearm, blade down at .52; the left flat on the board.
4. **Ferris: 7.5** [must] `fish`, his only everyday act (row 4 pictures 1 to 8): two loose hands before the belt, no rod, eight pictures nearly alike → a rod in both fists, right behind left by 30 cm, tip rising 15 degrees once in the loop and sinking slower. If 2 to 4 get no tool, give them another act: an empty hand that works is the fault, not the missing prop as such.

[should], nobody falls for these:
5. STILL **Maeve** `hail`: up from the knee in .9 s in armour, the hand at her face already @.3 → 1.4 s, hand held back until .8.
6. `oh` of the children (Finn, Grinner, row 2 picture 10 and 14): both hands before the face for one picture → 10 cm lower, wider apart.
7. **Finn** `jig` into `sweep`: out of a deep squat and turned to the front in .6 s, both boots with him → end `jig` standing before the next begins.
8. **Ulf** `lift`: the arms come up with nothing on them and the back hardly pays → hips 10 cm back as the hands rise, or a sack.
9. `cheer` (Bess, Pip, Greener): both arms up 1.5 to 1.8 s, one picture → two pumps.

Across: hands without a job. What is left is at the wrist or in the palm: a held hand without `hR` (Ilse), a tool's motion without a tool (Finn, Nell, Ferris, Ulf).

## Group C, second look

Seen: `court9/folk/folk_ilse`, `folk_finn`, `folk_nell`, `folk_ferris`, the changed moments enlarged. Pictures only, three a second. Not labelled on the sheets, so not judged by name: `talk` (Nell), `stand` (Finn, Ferris).

- **Ilse: 8 APPROVE.** CURED: no hand is held folded beside the hood any more; `idle` stands with loose arms and straight wrists. [should] `tell` picture 5 (row 1 picture 10): at the top of the weighing the right wrist still folds by about 80 degrees, for one picture, in passing → `hR` within 30 degrees there.
- **Finn: 8 APPROVE.** CURED: the broomless sweep is gone. `strap` is a hand laid on the left breast, wrist straight, boots still; the hand on the hip after it is his. [should] He wears no strap and the hand lies still for 1.8 s → rub once towards the shoulder, 5 cm and back.
- **Nell: 8 APPROVE.** CURED: no chopping with an open hand. `weigh` reads as one hand laid on the other forearm, both wrists straight. [should] Nothing is weighed: seven pictures alike → right palm up, 6 cm up and down once, the head after it.
- **Ferris: 7.5 REJECT.** The rodless fishing is gone, but [must] `peer2` (row 4 pictures 3 to 9, about 1.8 s): the hand that should shade his eyes stands at collar height beside the chin, brow and eyes free above it; in the outline it is a hand at the throat, not a look over the pond → in the held keys raise the hand by about 12 cm and bring it in to the face: edge of the forefinger at the right brow, 3 to 5 cm before the forehead, palm down, wrist within 20 degrees, elbow at shoulder height and out to the side; check it from the game camera, which draws a hand held far forward lower than it is.

**Ferris, third look: 8 APPROVE.** Seen: `peer2` enlarged and his sheet. CURED: the hand stands with its fingertips at brow height, about 5 cm off the face, elbow out at shoulder height, for the whole hold; in the outline it is a man looking out over the pond, no longer a hand at the throat. The way up and down is clean, the boots stay.
[should] The hand is cupped and upright beside the eye rather than a flat roof over it, and it stays where it is while the head turns to the front, so at the end it is beside the temple → palm down by about 40 degrees more, fingers straight, and let the hand follow the turn of the head.

## 31 December: the three tools and the hands that arrive

Seen: `court/town_*`, `keepers1`, `keepers2`, `tools`, the hands, faces, cork and broom head enlarged. Pictures only, nothing measured: three moments of each piece of work, three pictures a second of the gestures. Speed and easing of the work are therefore not judged.

**As a set: NOT yet approved, because of Nell alone. Finn 8, Ferris 8, the keepers' gestures 8: APPROVED.**

### folk_finn (broom): 8 APPROVE
Works: two hands on one haft, the distance between them holds, the back bends with the stroke; when he speaks the left lets go and the right keeps the broom. At once a boy who sweeps.
1. [should] both hands while sweeping (row 1): the fingers of the lower hand stand straight out past the haft, those of the upper are half open; the broom lies in the hands and is not held → `fingL` 70, `tipL` 60, `fingR` and `tipR` 20 more, thumb across.
2. [should] talking (row 2): the broom does not stand; from the first picture to the second its top sinks by about 10 cm and it tilts → plant the head on the floor for the whole talk and let the hand follow the haft.
3. [should] row 1 picture 1: one long straw lies across his shin → the head 10 cm further from the boot at the near end of the stroke.

### folk_nell (knife): 7.5 REJECT
Works: the knife points out of the hand towards the board, forearm and blade are nearly one line, pack and back stay quiet. The empty chopping hand is gone.
1. [must] right hand, worst while talking (row 2 pictures 2 and 3 of both sheets): the hand is open, fingers spread, and the handle lies across the outside of it as if glued on, blade hanging behind her hip. While cutting (row 1) the four fingers also hang down open under the handle. WORSE than the second look, where she talked with empty, honest hands. → close the fist in every word she says or does with the knife: `fingR` about 75, `tipR` about 60, thumb over the forefinger, the handle through the middle of the fist (not on the skin); talking, bring the fist forward beside the hip, elbow bent by 70 to 90 degrees, blade forward and down. Or she lays the knife on the board before she speaks and takes it up after. Good when no finger is seen straight and the handle disappears in the fist.
2. [should] left hand at the belt while she cuts: nothing is held on the board → left hand flat on the board, 15 cm beside the blade, fingertips drawn in.
3. [should] the blade only tips by about 25 degrees; in none of the three pictures is it clearly down on the wood → one key with the edge on the board, held for .1 s.

### folk_ferris (rod): 8 APPROVE
Works: the best of the three. Fist round the cork grip, fingers closed, butt at the hip in the other hand, the rod rises by 15 to 20 degrees and the arm draws in with it; talking, he keeps it. The [should] on the cupped hand of `peer2` does not arise here.
1. [should] the cork (row 2): when the rod rises the line grows by about half its length, and the cork goes behind the pale wreck in the water, seen only by its outline → cast 1 m to the side of the wreck (turn him 15 degrees), line of one length: slack bow when the tip is low, straight when it is high, cork at rest on the water.

### The keepers' changed gestures: 8 APPROVE
Cured: `length` (hand continues the forearm), `flex` (forearm goes in and out), `glasses` (fingertips inside the hood at the cheekbone, below the eye), `ear` (fingertips at the edge of the turban, face free), `frame` (face free), Wren's mirrored `sniff` (hand at nose and mouth, both eyes free), Vane's `face` (hand on the brow, read at once). `thumb` and `palm` are clean. All boots stand. Nothing here is worse.
1. [should] STILL `hush` (Halla @1.34 to 1.97): the hand is at throat and chin, below the lips, and the head lifts away from it → fingertip 5 cm higher, on the lips, head 5 degrees down.
2. [should] `clap` (Jamie, Halla, Zafir @.82 to 2.60): the palms meet, but in none of these pictures do they part; it reads as folded hands → open 15 cm twice, closed for .1 s each.
3. [should] `face*.7` (Stevie @.74 to 2.67): still only hair is seen from the game camera, and the hand is at the temple → neck back by 10 degrees more, hand 4 cm further in; begin the way home at 2.2.
4. [should] `frame` (Percy @.82 to 1.53): both hands fold over at the wrist by about 50 degrees at the top → `hR`/`hL` within 25 degrees of the forearm, fingertips up.

### Second look (31 December)

Seen: `court/second_finn`, `second_nell`, `second_ferris`, `second_keepers`, hands and faces enlarged. Stills only.

**The [must] is CURED. As a set: 8 APPROVED.**

- **Nell: 8 APPROVE.** Talking, the fist is closed round the handle and stands before her over the table, blade forward and down; cutting, the fingers are curled in and none hangs any more. [should] While cutting the handle still rides on top of the curled fingers → 1 to 2 cm deeper into the fist. [should] Left hand still at the belt → flat on the board. [should] Row 2 picture 1: the blade flares nearly white for a moment → look at its shine.
- **Finn: 8 APPROVE.** Both fists are closed, sweeping and talking. [should] STILL: from the first to the second talking picture the broom sinks, its top by about 15 to 20 cm → head planted on the floor, the hand slides along the haft. The narrowed end of the sweep is NOT judged: in the picture (row 1, 3) twigs still cross his shin.
- **Ferris: 8 APPROVE.** The cork is now seen on the water while he fishes. [should] Talking, it still slips behind the edge of the wreck in two of three pictures, and the line still changes its length → cast 50 cm further out.
- **Keepers: 8 APPROVE.** `hush` CURED: fingers at the lips. Stevie's `face`: back and neck bend less and she goes home earlier; [should] STILL only hair is seen from the game camera → head up by 10 degrees more. `ear` (Zafir @1.32 to 1.72): [should] slightly worse, the hand now stands about 8 cm off the head → 6 cm further in. `clap`: the path of the hand is wider, but no picture catches the palms apart; whether it reads as a clap I cannot say from these stills. `frame` was not shown: its [should] stands.
