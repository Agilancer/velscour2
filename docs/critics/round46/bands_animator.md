# Round 46, the Creature Animator: fifteen of the war bands, second look

Looked at: every moves sheet whole, the doorman's looks sheet, crops of every row that is named below, `motion.mjs only=<name>` for all fifteen.

### band_bailiff: 8 APPROVE
Works: the levy is a stroke of iron now (.81 mace at the shoulder, .99 out ahead, the foot in the air behind it); atk2 stays breast to the foe.
Cured: 1 cast (no arm turns over 60 any more): yes. 2 atk2, back to the foe: yes.
1. [should] cast 1.17-1.36: after the hit he turns on past the foe, the mace ends behind him → `cast: 'flex+chop@1.0/1.3'`, or `turn` -40 from 1.10 to 1.36.

### band_doorman: 8 APPROVE
Works: the knocker looks outwards, the arm lies behind the planks; atk2 .63-.92 is a bash with the door and nobody else's.
Cured: 1 door inside out: yes, in stance, walk and cast. 2 atk2 with the hatchet hand: yes. 3 dieB, the door gets up: nearly; at 1.93 it still lifts some 25 degrees over his thigh, it no longer stands.
1. [should] walk 5-7, run 4-6, cast .85-1.24: the door lies like a tray, the paint towards the floor → turn it about the forearm (`(0, 236, 0)`, some 30 degrees) until the paint is within 25 degrees of plumb in the walk.
2. [should] dieB 1.67-1.93: last key of the left forearm as at 1.67. atk2 .20-.48 is one picture three times.

### band_fuse: 8 APPROVE
Works: atk2 now goes down with both kegs on his neck, torch to the floor at .80, deepest at .98: weight, and both feet under it.
Cured: 1 stamp in the air: yes.
1. [should] atk .84-.97: STILL the torch before his own face → hand 20 cm further out in the last keys.
2. [should] dieF 1.41-1.93: the small keg rocks on his back when all else is still → let it roll off as the big one does.

### band_gilded: 8 APPROVE
Works: long wait, everything in one stroke; the leap lands (1.03) and stays where it landed.
Cured: 1 cast spins on: yes, at 1.20 he still stands over the blow.
1. [should] hurt .03 to .10: STILL; the left arm goes from hanging to behind the horns in one picture (144 degrees, `motion.mjs`: hurt armL) and stays there to .52 → `hurts: 'heavy'`. One word; do it before he ships.
2. [should] atk 1.12, cast 1.03: the whole head of the maul is under the floor → hand 20 cm higher at the hit.

### band_javeliner: 8 APPROVE
Works: atk is a thrust with the spear, point ahead and low at .48, held to .75; the volley is as wide as it was.
Cured: 1 left-handed punch: yes. The skid in the run is .10, at the limit.
1. [should] dieF 1.37-1.62: STILL the head turns over once more after he lies → `falls: 'B3 B2,F4 F2,S2 S3'`.

### band_knocker: 7.5 REJECT
Works: cast .50-.92: the ram level on the shoulder, one knee up, then the iron head at the height of a door. That is the picture he is for.
Cured: 1 cast into the ground: yes. 3 atk2 with the boot in the air: yes, both boots down at .92. 2 the dead: half; the ram comes off and lies.
1. [must] dieB 1.67-1.93 and dieF 1.67-1.93: STILL half upright. In dieF he has lain (1.41), then breast and head come up again and stay up, 40 cm over the floor with nothing under them; in dieB the shoulders and the head sit up behind the log → the falls that lie flat on the Doorman, who has the same lean: `falls: 'B4 B2,F F3,...'`, the third group as he has it now (dieS is good). If the breast still stands: the lean of `BULL` out of chest, neck and head from 1.2 s on.
2. [should] atk .61-.97 and atk2 .92-1.12 are the same picture, the log plumb on the floor → in atk the back 20 degrees higher, so that he butts forwards.

### band_nanny: 8 APPROVE
Works: the censer hangs, lags behind the limp and swings through the lash (.36-.96); the basket over the head is still the best cast of the band.
Cured: 1 censer: yes, in stance, walk, run, hurt.
1. [should] walk 2-5: the chain leans some 30 degrees ahead at .6 m/s → `grav` 14 to 18.

### band_nightram: 8 APPROVE
Works: the new cast is good: axe to the sky (.85), into the ground (1.11), dragged out (1.36), and the back goes with it.
1. [should] cast .35-.60 is the wind-up of atk .34-.58 → `cast: 'hack+cleave@.95'`.
2. [should] atk .34-1.33: STILL the rear hoof in the air for a second.

### band_pike: 7 REJECT
Works: atk: door up before him (.22-.38), then the point under it (.70-1.02); atk2 .55-.81 is a bash with the door.
Cured: 1 door on the wrong side of the arm: in stance, walk, run and atk yes, in the cast no. 2 atk2: yes.
1. [must] cast .82-1.20: STILL inside out where it counts. The ring of the door is on HIS side, forearm and open hand have gone through the planks and stand outside, the upper edge cuts through his face. `lance` rolls the left forearm over → `lay: { cast: { keys } }` on the left arm only, from .72 to 1.25: `aL`, `fL`, `hL` as they are in his own atk at .86 (there the door stands right), empty at .60 and at 1.39.
2. [must] dieB 1.41-1.93: the door stands on its edge on the dead man, 45 cm high, and turns there while he lies still; dieS 1.93 the same on one corner, on top of the spear → `falls: 'B4 B2,F F3,S2 S3'` (on the Doorman the door lies down in all three); if it does not, the last key of the left forearm palm down, flat on the floor.

### band_piper: 6.5 REJECT
Works: the breast faces where he goes in the run; atk has the crook over his head (.55) and through before him (.87).
Cured: 1 run and walk twisted: run yes, walk nearly. 2 atk: yes.
1. [must] everything but the deaths: he hangs in the air. Both legs dangle bent and close together, hoof tips down, a hand's breadth and more over the floor, and do not move in walk or run, nor in atk, atk2, cast, hurt; when he dies (.10) he suddenly stands. `is: { drift: 0 }` was lost with the last change, and `glide` brings a drift of its own → put `is: { drift: 0 }` back, beside `walk: 'great/walk', run: 'great/run'`. Then look at walk and run again: the legs were not to be judged on this sheet.
2. [should] atk2 (`knee`) .43-.80: no knee, only a bow; comes back with the legs. If not → `atk2: 'exalt+hunch@.55'`.
3. [should] walk 7-8: the breast swings some 60 degrees to the side in one eighth of the round, the head does not → half of `sway`, or `rest: .8`.

### band_snatcher: 7 REJECT
Works: the run under the sack and the low grab in the cast (.75-1.09) are his alone.
Cured: 1 atk: half; it is the hand with the dagger now, the blade still does not arrive.
1. [must] atk .46-.77: STILL beside the foe. Within a tenth of a second he has turned past him, shows back and sack for the rest of the deed; at .46 the blade is folded in under his own elbow, at .56 it is behind his hip → hold the turn back: `lay: { atk: { turn: [[0, 0], [.32, 0], [.44, -60], [.66, -60], [.80, 0]] } }` (minus against the way he turns; the other sign if it grows), and at .42 to .50 the right forearm straight ahead, point first.
2. [should] atk2 .54-.79: the kick turns his back as well, and it is the Banner Rat's → `atk2: 'knee+boot@.46'`.

### band_templebuck: 7.5 REJECT
Works: atk is now a level thrust with the shield out beside it (.59-1.12), and cannot be taken for the cast; atk2 shows the carved face at .62-.90.
Cured: 1 atk and cast one deed: yes. 2 shield inside out: stance, walk, atk yes, cast no. 3 atk2: yes.
1. [must] cast .92-1.34: STILL. The shield has rolled over with the forearm: the arm goes through it, the fist stands on the carved side, the upper edge is at his mouth → the same cure as the Borrowed Plate: `keys` on the left arm from .80 to 1.40 with `aL`, `fL`, `hL` as in his atk at .94.
2. [should] dieF 1.62-1.87, dieB 1.41-1.93: the dead forearm stands plumb with the hand open, in dieF it lifts the shield again → last key of the left forearm flat on the floor.

### band_toothreader: 8 APPROVE
Works: the cage hangs plumb in walk and run and only knocks at the hip; the cast is as good as it was.
Cured: 1 cage: yes; in atk .52 it still flies over the rump, in a whirl like that it may.
1. [should] atk .52: back to the foe, head gone → `atk: 'knee+war2@.60'`.
2. [should] dieB 1.67-1.93, dieF 1.67-1.93: the big head does not lie; it floats a hand over the floor, in dieF chin up on a man who lies on his belly → `falls: 'B4 B,F F3,...'`, neck and head down in the last key.

### band_tunneler: 8 APPROVE
Works: the cast says "down": pick plumb over the head (.21-.52), both hands, into the ground before his feet (.82). Nothing like atk now.
Cured: 1 atk and cast one deed: yes. 2 dieF: yes as to the end, he lies at 1.93; at 1.67 the head comes up once.
1. [should] dieF 1.67: drop that lift (neck and head as at 1.41).
2. [should] walk: STILL the upper point of the pick before his mouth.

### band_wick: 7.5 REJECT
Works: the dagger hand strikes (.34-.64), the bite is lower and longer than anybody's, and the candles show him from anywhere.
Cured: 1 atk: yes. 3 dieB: yes, the candles are seen at 1.93. 2 the lamp: no.
1. [must] the lamp STILL flies. run 1-3: level beside the face, then upside down over his head, then level again, every round; hurt .10: over the raised hand; atk .14 and atk2 .61: level before the breast and before the face. It is the arm, not the chain: `lantern` holds the hand at the height of the shoulder and the run whips it → `L: 'swing'` instead of `'lantern'` (forearm low), the left arm kept in the run (`keep.left` .95), `grav: 22, drag: 8`; no more than 45 degrees from plumb in walk, run and hurt.
2. [should] walk: STILL, and more: .31 m/s of skid (last time .24, the limit is .10) → `step: .8`; look at `motion.mjs` before the next sheet.

## Across all of them
1. `lance` turns the left forearm over: every shield worn on it is inside out and goes through the arm (pike, templebuck). Cure at the root: when L is a shield, the left arm of `lance` is taken from `drive`. Whoever else has a shield and `lance`: look again.
2. The dead do not stay down: after 1.41 breast, head, forearm or board rise once more (knocker, pike, templebuck; milder doorman, tunneler, toothreader, javeliner). The lean of the body (`STOOP`, `HUNCH`, `BULL`) is still laid on a man who lies → fade it out from the event `'fall'` on.
3. [should] `~jab` and the kicks turn a small body past the foe (snatcher, milder wick) → `turn` in `lay`.
