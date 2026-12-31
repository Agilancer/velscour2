# Round 33, The Technical Art Lead: the gestures of the people of Herrington Hollow

Judged: the gestures, not the models. "Row" and "picture" are those of the keepers' sheets; "bench" is a time in seconds inside the gesture. Centimetres are the last joint of the fingers in the space of the head bone (aside, up, ahead), taken from the skeleton without a picture. Where a fix gives numbers and says "tried", I ran it on a copy of the bench outside the repo and looked at it.

### Garrick (npc_weapons): 8.5 APPROVE
Works: `length`, `swing` and the folded arms read at once; bracers, apron and shoulders hold, and the greeting no longer crosses the face.
1. [should] `~thumb` (`glad`, row 2, pictures 15 and 16): the fist comes straight at the camera and lies on his own chest, the thumb is a dark dot → upper arm 15° further out.

### Stevie (npc_armor): 7.5 REJECT
Works: wave, folded arms and `roar` are large and clean; plate and collar hold in the deepest bend.
1. [must] `hail`, her `bye`, bench 0.49 to 1.23: straight right arm at shoulder height, palm flat and down, held; from the side it is a political salute (shared fault 1; her only must) → `bye: ['waveR', 'agree/B']`.
2. [should] `roar`, row 3, picture 4: for 0.3 s only the crown of the hair is seen → `roar*.8`.

### Lily Belle (npc_enchant): 8 APPROVE
Works: `ring`, `part` and `weave` lift the sleeve clear of the body; veil and hood stay shut.
1. [should] `open/L`, `lays/L` and listening are still one outline on a phone: both hands stay on the purple of the dress → in every `tell` one hand 20 cm outside the outline.

### Wren (npc_alchemist): 8 APPROVE
Works: `sniff` arrives at the nose with the eyes free, the cloak and the feathers hold, `chuckle` has cured the deep fold.
1. [should] `sag`, row 5, pictures 4 to 10: the hump of the cloak stands higher than the head for 2 s → `sag@.85*.6`.

### Zafir (npc_gems): 7.5 REJECT
Works: `light` is now a stone held up and looked at; hand at the chin, sleeves and purse are clean.
1. [must] STILL `ear`, bench 0.9 to 2.4: the hand no longer waves, but now it lands in the middle of his face: nose, mouth and one eye are covered for 1.4 s, and nothing says "ear". It is in `idle` and `deal`. The goal is 10 to HIS right; the fingers arrive 9, 8, 6, later 6, 13, 13: 15 to 20 cm away on the WRONG side. The upper arm starts so far ahead that the forearm is solved across the face → in `DEALS.ear`, keys .8 and 2.2: `aR: [.75, -.55, .20], fR: [-.62, .76, -.15], hR: [-.2, .95, -.2]`, `touch` as it is. Tried: the fingers then lie at -7, 5, 0 to 2, beside the cheek under the turban, and the whole face is free. For the way up add a key at .5 with the same `aR` and `fR: [-.2, .5, .84]`, so that the hand does not pass the chin at .83.

### Jamie (npc_socket): 8 APPROVE
Works: `glasses` now arrives at the eye and is no longer a wave; `card` and the folded hands read; hood and chain hold.
1. [should] `glasses`, bench 0.73 to 1.39: the fingers stop about 6 cm before the bridge and are spread → fingers closed by 40°, and `TOUCH.nose` for him 3 cm nearer.
2. [should] STILL the white cuffs show their open inside when the arm is up (row 1, pictures 2 to 5) → a dark cap in the opening.

### Fortunato (npc_gamble): 7.5 REJECT
Works: still the clearest outlines of all; `oath`, the sweep and `woe` hold in coat and cuffs.
1. [must] `hail*.9`, his second greeting, bench 0.48 to 1.22: the right arm is straight at shoulder height, palm flat and down, and stays there 0.7 s; from the side it is a political salute (shared fault 1; his only must) → `hail: ['sweep_', 'waveR*.9']`. Tried on him: a bent elbow, the hand beside the head, face and cuffs clean.
2. [should] `woe`, row 5, picture 12: the hand lies before the eyes for one picture → elbow 10° further out.

### Malakor (npc_infernal): 8 APPROVE
Works: `beckon` now stands clear of the body and is read on a phone; pack, straps and lanterns hold.
1. [should] listening (row 2, picture 5 to row 3, picture 8) is five seconds without a visible change → `look2/B*.8`.

### Percy (npc_doors): 8.5 APPROVE
Works: `frame` goes up beside the face, which is seen in every picture; knock and wave are read at once; cloak and plates hold.

### Vane (npc_captain): 8 APPROVE
Works: `brow` is a salute at any size; folded arms and shoulder plates hold.
1. [should] `palm`, bench 0.89 to 1.97: it arrives now, but at the belt and in grey on grey → both hands 12 cm higher, before the red scarf.

### Halla (npc_chorus): 8 APPROVE
Works: `verse`, `bar` and the clap are strong outlines; the wide sleeves hang well; `hush` is at the lips from bench 1.2 on.
1. [should] `hush` and `verse`: the raised forefinger is painted dark red-brown and looks like a claw or a thorn on a pale hand (bench `hush` 0.65, `verse` 1.36) → lift that patch of the texture to the colour of the other fingers.
2. [should] `sag@.9`, row 4, pictures 12 to 16: the long hair stands off both shoulders as one shell and shows its dark inside → `sag/B@.9*.5`.

### Homunculus (npc_smith), with the welcome: 7 REJECT
Works: `face` now has a head on its neck and reads as "Er.", raised hands stay in the frame in all three sizes, no change from one gesture to the next pops (fastest hand 4.2 m/s), and at the anvil apron, scarf and wrists hold.
1. [must] `cap`, bench 0.68 to 1.35, seen from the side on which the conversation stands (20 to 35° to his right): the forearm covers the whole face. It falls on the line with his own name (welcome l02, picture 0, all three sizes), and it is also his first `hail`, his `idle` and the greeting to whoever comes through the gate → `src/live/folk.js` line 339 `act: 'talk'` (hand on the breast; tried at 35°, the face is free throughout); in `HIS.hail`, `HIS.idle` and `src/live/smithy.js` line 35 the cut of point 2.
2. [must] `sweep`, bench 0.98 to 1.8, same side, same fault, on "Welcome to Herrington Hollow!" (l03; the pictures at 0.8 and 2.2 s just miss it) → in `tools/borrow/smithclips.mjs` a cut `wave: [30, 'wave_2', 3.1, 5.8]`, and `act: 'wave'` on that line. Seen at 35°: the hand is outside, the face free.
3. [must] `greet_4`, his second `hail`, bench 0.50 to 1.10: a straight right arm with a flat hand, 10 to 20° above the horizontal: the very salute the comment beside the cut says nobody wants → out of `HIS.hail`, `wave` in its place.
4. [should] `nod` (`glad`): a straight left arm with an open hand, not a thumb → close the four fingers by 64°, as `CLOSED.thumb` does for the others.
5. [should] `roar`, bench 1.06: only the bald crown is seen → amount .8.
6. [should] the hero's lines at 390x844: Homunculus from behind, both small above a floor of cobbles → camera 20% nearer, aim at the breast instead of the belt.

### The 47 townsfolk (folk_*): 7.5 REJECT
Works: 34 of the 47 have no must; packs (Nell, Marta, Tomas, Ottilie), cloaks (Odo, Hale, Rowan, Edric), hoods and aprons hold in every gesture, and Ysabet, Varric, Cassius, Elowen and Isolde show their faces now.
1. [must] `hail` (`greet4`, 0 to 1.5 s), bench 0.50 to 1.2, on Marta, Bastian, Wenna, Odo, Dain (greeting) and Marta, Bastian, Wenna, Bess, Bjorn, Halric, Ilse, Isolde, Rowan, Ulf (`bye`): a straight arm, a flat hand, held for 0.7 s: a political salute from the side (looked at on Marta, Bastian, Wenna, Odo and Dain; the others play the same recording) → shared fault 1, one change for all.
2. [must] STILL Bastian, sitting, every picture: the "black hole" is not a hole, no triangle is missing. The red tabard is a loose strip of 30 points (rest height 0.50 to 0.95 m, 13 cm before the middle) that hangs on `hips` .33, `spine` .25, `sk0b` .14 to .41 and hardly on the thighs. Behind it, 10 cm before the middle, lies a second, dark panel of the body piece (0.72 to 0.97 m), weighted `thighL` .41 and `thighR` .41. When he sits the thighs carry that panel up and 9 cm forward, THROUGH the strip, and one sees its unlit front and its lower edge → delete the triangles whose centre lies at |x| < .085, y .72 to .97, z .05 to .118 (rest pose, metres), in every level of detail, then pack again. Tried on the bench, from the front and from 25°: the tabard is whole from the belt to the hem, nothing gapes behind it. The same panel shows for the first moments when he stands with bent knees; the same cure removes it.
3. [must] Zebulon, `sag/B@.8*.5` in `hear` (row 2, pictures 5 to 10; bench 0.4 to 3.4): the brim of the hat falls over the whole face for 3 s while the player speaks to him; at `*.2` it still does → own `hear: ['agree/B@.8', 'look2/B@.85*.5']`. Tried: eyes and nose are seen throughout.
4. [should] `both` on Greener (row 2, picture 14) and Rowan (row 3, picture 1): both hands before the eyes for one picture → `both*.75` for them.
5. [should] Grinner, `roar@1.2` in `glad`, bench 2.1 to 2.5: the hand lies over the best grin of the town → `cheer@1.15`. Halric, `face*.8` in `idle` (row 4, pictures 4 to 9): two seconds of grey crown without a cause → keep `face` for `sad`.
6. [should] `sag` on Rosette and Bramble (row 4): the hair falls forward as one stiff shell and hides the face → amount .35. Agnes, standing (row 3, pictures 14 to 16): the end of the belt stands off the hip like a stick → its points on `hips` alone.

## Across all of them
1. **`hail` and `greet_4` are a straight-armed salute** (Fortunato, Stevie, Homunculus, 12 townsfolk; by the lists also `npc_upgrade`, Marrin, Lisandra and the four `bellm_` people, whom I have not looked at). One cure: in `src/anim/manners.js` replace the cut by `hail: ['wave2', 3.1, 5.8]`, that is `waveR`, take `hail` out wherever `waveR` already stands beside it (`agree` instead), and strike `greet4` out of the recordings. Judge greetings from the side as well.
2. **A raised forearm is only checked from straight ahead.** The conversation stands 20 to 35° to one side, and there `cap` and `sweep` still close the face → test every `hail` and every `act:` of a conversation from the angle its camera has.
3. **A goal that is not checked on its side** (`ear`): the hand may end 15 cm away on the other cheek and no test speaks → after each `touch`, last finger joint within 5 cm of the goal, and the same sign aside.
4. **Hats, hoods and long hair in `sag`**: amount .5 is made for a bare head → a cap of .35 for whoever has hair over the shoulders, none at all under a brim.
5. **`thumb` comes straight at the camera** (Garrick, Vane and others) and is a dark dot → upper arm 15° outwards.
6. **Listening is too small for a dark body on a phone** (Malakor, Lily Belle, Zebulon) → one hand outside the outline, or a nod of 12° instead of 6.

Cost: 77 microseconds a person and picture here (4 people, 3,000 pictures each; the same within 2 with and without collar, elbow and touches, at 60 and at 30 pictures a second), about 1 ms for 13 people on this machine, which is no phone; `hollow.bin` is down from 583 to 428 KB, the smith's `clips.bin` up from 345 to 419 KB. Nothing to object to.
