# Round 15: the Death Knight, the Technical Art Lead

### death_knight, the motion (skinning in motion, clipping, readability, light): 7.8 REJECT
### death_knight, the whole with the body in it: 7.6 REJECT

Works: the slab, the thorns and the blue eyes name him at once; both fists stay on the hilt in every blow; no sleeve is wrung, no groin or shoulder tears; no boot slides; he carries the blade clear of his body, and the great stroke goes into the ground and stays there. Face free from the front in nearly every blow.

One must lies in the motion, one in the cloth. With the first gone the motion stands at 8.1 from me, with both gone the whole at 8.0. **Neither needs his model file**: both are cured in code, see below.

**The musts**

1. [must] motion | STILL (round 14, point 1) | 01, 02, 03, 08, 09 | **walk at peace, the whole round; run at peace @ .00 to .12 and .56 to .69: the left hand goes through the skull on his belt.** From the front @ .00 to .15 and .68 to .83 the skull sits where hand and wrist should be and the fingers come out under its jaw. Measured: in the walk some of hand or forearm is inside the middle of the skull in every picture, at most 129 of the 142 points of the hand; in the run 62 of 142, about half the time. He walks like this all the time he is in the Hollow. In the stand at peace it is clean. -> Left upper arm 10 to 12 degrees further out in `peace` (about 10 cm at the hand), walk and run; `keep.arms` in `src/anim/own/death_knight.js` may be the place. Or the skull's hook 12 cm further back: it is a number in `src/anim/arms.js` (`hold.L.position.set(.21, -.08, .08)`), shared with others. Done when `.lab/crit_techart/dk_peace.mjs` names no hand.
2. [must] body (cloth) | STILL (round 14, point 3) | 09, 06, 08 | **die2 @ .82 to the end: the back of the skirt is turned up and lies as two black sheets beside waist and ribs, under his right hand, the thighs bare.** From above it reads as a cloak he does not own. Measured: the strips of the seat do not come to rest hanging down, they stay folded back: `sk4c` 122 degrees, `sk4b` 81, `sk3c` 78, `sk0a` 76, still so at 2.8 s; at .82 up to 171. These are the springs of the skirt, not its model. -> From .75 s on no strip more than 40 degrees from hanging down towards his feet, let down over .3 s. Lying right from above: die, though there too two tips stay folded (`sk6c` 141, `sk5c` 83), under him and unseen.

**The shoulds, motion**

3. [should] 03, 04, 07, 08, 09 | great @ 1.00 to 1.85: the right boot is bent up 52 to 56 degrees against its shin for .98 s (`ankles` allows 58). Shin flat, toe cap straight down, and the heel is gone in the bend: leg and boot look like one bent hose. This is the picture a player waits for. -> Sole 25 degrees further back, heel over and behind the toes; or the boot laid on its instep as in `pray`.
4. [should] half STILL (round 14, point 2) | 02 | swing5 and Frost Strike e @ .71 to 1.11: from his front left the blade stands across the face, .4 s. From straight ahead and from above it is free now: that must is cured. -> Hilt 12 cm further to his left, or the blade leaned 15 degrees more, until 1.20.
5. [should] 02, 08, 01 | Remorseless Winter @ .72 to 1.05: right forearm before mouth and nose, the guard 13 cm from the middle of the head for .32 s (`faces`); front @ 1.11 the blade before the face, one picture. -> Both hands 12 cm lower from .60.
6. [should] hands and hilt against the skull in the deeds (`clash` 16): slam @ .53 to 1.22 and Apocalyptic Runeblade @ .88 to 1.45 long, the rest short. Left hand inside it on the way home: Death Grip @ .88 to 1.12, Dark Runeweapon @ .98 to 1.26, Obliterate @ .50 to .62. It looks like a hand resting on it, so no must. -> The skull further back cures most of them together with point 1.
7. [should] STILL | front | the face behind arms or hilt: Anti-Magic Shell @ .42 to .66 (01, 08), raise @ .39 to .74 (01 only), great @ 1.00, the hit (left forearm up to the eyes; free by 1.23). -> Hands 12 cm higher in the first two; left elbow 15 cm lower in great.
8. [should] STILL | Howling Blast @ .38 to .93 and Gorefiend's Grasp @ .28 to .39: the same outline, both arms level; Howling Blast only stands in it. -> Breast back 12 degrees, arms 25 degrees down and back.
9. [should] small, by test and not seen as faults on the sheets: hurtR, head 10 cm in a picture @ .05; Host of the Damned, right wrist 27 degrees @ .45; Sindragosa's Fury stands .40 s until 2.07; channel all but still from .5 to 2.6 s; five deeds leave him open behind for .10 to .18 s.

**The shoulds, body, for whoever opens the suit**

10. STILL: loose scraps of the skirt: a black one on its own beside the left knee in walk and run at peace (01), three at the left hip in the far model, a hook-shaped thread before the knee in great (03, 07). wake @ .04 to .39: strips lie on the floor beside him and do not hang on him. -> Delete islands without a seam, or give them the weights of the strip beside them.
11. STILL: closed fists: a dark flap behind the thumb (grips, 02 and 05, near and far). Seen only from near by.
12. Runes: in armed stand and walk the left forearm lies over the blue sign on his breast, STILL; the blade carries no light of its own, so the runeblade reads as rust. -> Three runes of `#8fd0ff` near the guard, or the forearm 6 cm lower.
13. Great sword on its edge from straight ahead in stand and walk, STILL: a brown line. From all other sides and from above it is a slab.
14. The dropped skull stands on its snout beside his hand in die, 01. -> Lay it on its cheek.

**The old musts (round 14), one by one.** 1 hand in the skull: in die cured to the eye (the skull is off him by 1.01; by my probe the hand still passes it @ .62 to 1.10), **walk and run at peace NOT cured**. 2 swing5: **cured** from the front. 3 die2: **NOT cured**.

**Tests, run again by me:** jerk 1, wrists 1, covered 5, clash 16, as told; landed, hops, elbows, flesh, inside, arrives, glide, ankles, stance, stowed, fallen 0; faces 12 near, of which only Remorseless Winter for longer than .17 s. None of them asks about an empty hand against the skull, or about a skirt on the floor.

**The four deeds filmed anew:** Glacial Advance, swing5, Host of the Damned, Obliterate: nothing torn, hands on the hilt, the way home calm; in Obliterate the blade clears the face from the front. Only points 4, 6 and 9 touch them.

**Opened whole, all nine rows, front first:** stand, walk, run, peace stand, peace walk, peace run; swing1 to swing5, great, signature, slam, whirl, leap, dash, cast, channel, roar, raise, pray, push, throw, guard, guard2, drink, fetch, stow, wake, hurt, hurt2, hurt3, hurt4, hurtB, hurtL, hurtR, die, die2; Anti-Magic Shell, Apocalyptic Runeblade, Blades of the Fallen, Blood Boil, Blood Strike, Bone Shield, Chains of Ice, Dancing Rune Weapon, Dark Runeweapon, Dark Transformation, Death Coil, Death Grip, Death Strike, Defile, Frost Strike (a to e on one sheet, came to me small; judged on swing1 to swing5, the same blows), Glacial Advance, Gorefiend's Grasp, Horn of Winter, Host of the Damned, Howling Blast, Icebound Fortitude, Obliterate, Pestilence, Plague Strike, Purgatory, Raise Ghoul, Remorseless Winter, Rune Blade Throw, Rune Strike, Rune Tap, Runic Shield, Sindragosa's Fury, Soul Reaper, Spectral Scythe, Summon Gargoyle, Vampiric Blood; clay near, clay far, grips. No sheet of his was left out. Crops from the raw films on top.
**Not looked at:** the game itself, its own camera and light, effects; `paint.py` (not run; darkness by eye: legs and seat are near black from behind, the face always reads); other suits; `human` and `bites`, which I did not run again.
**To be said:** my probes (`dk_probe`, `dk_peace`, `dk_skirt`, `dk_ankle2` in `.lab/crit_techart`) count points by their strongest bone inside the middle 70 per cent of the skull's box: good for where and when, rough for how deep. Degrees and centimetres in the cures are by eye. I did not open the other critics' verdicts of this round; while searching the handover I saw a line naming a few of their shoulds.

## Across all of them

1. What hangs on him (skull, skirt) is never tested against his own empty hands or the floor.
2. The way home is where hands cross the face and the skull.
3. A raised hilt is raised before the eyes: 12 cm more, or beside the head.

## Second look, 1 January

### death_knight, the motion: 8.1 APPROVE
### death_knight, the whole with the body in it: 8.0 APPROVE

Works: both musts are cured and nothing was broken for it. His left side is clean now, the hand swings free, and the dead man lies in his own skirt.

**The musts, one by one**
1. Hand in the skull at peace: **cured.** Walk, run and stand, rows 01, 04 to 08 enlarged: the skull hangs behind the right hip, both hands pass it with air, the blade on his back lies beside it. My probe (middle 70 per cent of its box): no hand and no forearm in it in any picture (before: 129 of 142 points, the whole round).
2. Skirt of the dead in die2: **cured.** From above and from his right the cloth lies over thigh and floor, towards the feet; the two black sheets are gone. Measured at rest: 52 degrees at most (before 122), die 53 (before 141). On the way down, @ .82, still 85 and a few black strips beside his right hip, one picture: no fault at game distance.

No must is left.

**What got worse, all should**
1. [should] body | 01, 02, 03 | the skull can hardly be seen from the front any more: of what marks him, the belt skull now belongs to the back. The blue sign, the thorns and the slab carry him. -> Nothing, or a smaller second one on the belt buckle when the suit is opened.
2. [should] body | 04, 07, 08 | walk, run, Runic Shield: the skull stands off level behind him, snout out, like something on a shelf. -> Snout 30 degrees further down, so that it hangs.
3. [should] motion | by test only | hilt against the skull: Death Strike @ .52 to 1.15, pray @ 2.42, Chains of Ice @ .30 to .80 (`clash` 3, before 16). Death Strike was not filmed anew, so I have not seen it. -> Look at row 06 and 07 of a new film.
4. `covered` now says 53 of 71 with skills (I had 5). It takes what hangs at the left grip for a shield, and the skull hangs behind him now. By my reading a fault of the test, not of him. -> Leave him out of it, or test only boards.

**Rune Strike and Runic Shield, filmed anew:** both better. Rune Strike stands broad, both soles down, the blade comes round before him at the hit, the face is free from the front; @ 1.07 from front right the blade covers half of it for a moment. Runic Shield: the hips are back over the legs, the right boot carries; it still leans like a man pushing a door @ .56 to .95, which suits the deed.

**Still open from the first look:** shoulds 3 to 5, 7 to 14, not touched and not judged again. Should 6 is all but cured (see 3 above). In die the skull still lies at his hand, snout up.

**Tests, run again by me:** flesh, inside, stowed, landed, fallen, hops, elbows, ankles, glide, arrives 0; clash 3; jerk 1 (hurtR), wrists 1 (Host of the Damned), faces 12 near and 1 still, as before; covered see above.

**Opened whole, nine rows, front first:** peace stand, peace walk, peace run, die, die2, Rune Strike, Runic Shield. **Not looked at:** every other deed with the skull in its new place (old films; only the probes went over them), the game and its light, other suits, `human`, `bites`, `paint.py`.
