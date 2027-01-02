# Round 16, Barbarian: the technical art lead

## Third look

### barbarian: 8.2 APPROVE
Works: on a slow phone he now moves as he does on a fast one, and he is where he is meant to be. Both musts are cured, none is left. The earlier verdicts stand below as they were.

`src/anim/rig.js`, `update()`: the goal has names of its own (`placedLast`, `placedNext`), used nowhere else. Measured again with my own scripts, his place set anew every picture:

| | 60 steps | 30 | 20 | 15 |
|---|---|---|---|---|
| Furious Charge, 7 m/s, straight and in a curve: behind his place, turned short | 0, 0 | 0, 0 | 0, 0 | 0, 0 |
| Furious Charge, turning 5 a second: lean in degrees | 13.4 | 13.0 | 12.8 | 12.6 |
| swing1, 3 m/s, turning 6 a second: behind, turned short | 0, 0 | 0, 0 | 0, 0 | 0, 0 |
| the same: lean in degrees | 10.1 | 10.1 | 10.2 | 10.3 |

Furthest any joint is from the run at 240 steps, at 30 in the curve of the charge: 6 cm, as at 60 (21 without the parts). Foes: 1.8 and 2.9 degrees at 30 and 20, as before the change. Point 2 of the first verdict is cured with it.

1. [should] STILL open as agreed: points 3 to 5 of the first verdict (stow beside itself for 3 to 4 pictures, the stripes under the armour, the nick in the far collar).

Run: `carried.mjs` free for all eight; flesh 0 of 71, inside 0 of 80, hops 0 of 72, landed 0 of 57, bites, edges, syntax free. **`rates.mjs` fails 3 times**, all stow. Not run: the game, a browser, a phone; no picture at 30 seen, these are numbers from the real rig.

---

## Second look

### barbarian: 7.6 REJECT
Works: the foes are free of it: their springs at 30 and 20 steps are what they were before the change (1.8 and 2.9 degrees), and a crowd costs nothing more. That must is cured.

1. [must, new] `src/anim/rig.js` lines 219 to 223, `update()` | every hero, every deed in which he moves or turns, below 48 pictures a second: **he is drawn behind his own place.** The place he is going to is kept in `this.now`, but that name is taken: line 233 sets `this.now = st`, and `plant()` reads it. From the second picture on both are the same object. The first part writes the half-way place into `st`, and with it over the goal; nothing knows the goal any more, and the last part puts him back to where he already is. Measured with his place set anew every picture:

   | | 60 steps | 30 | 20 | 15 |
   |---|---|---|---|---|
   | Furious Charge, 7 m/s: behind his place | 0 | 23 cm | 117 cm | 175 cm |
   | swing1, 3 m/s, turning 6 a second: behind | 0 | 10 cm | 37 cm | 69 cm |
   | the same: turned short of his aim | 0 | 11.5 degrees | 8.6 | 7.6 |
   | the same: lean into the curve (60: 10.1) | 10.1 | 5.5 | 7.1 | 8.0 |

   So his axes strike beside the foe he hits, and when the deed ends he jumps forward -> a name of its own for the goal (`this.goal ||= {}`), nothing else. I tried it from outside, without touching the file: 0 cm and 0 degrees at 30, 20 and 15, and a lean of 10.1, 10.2 and 10.3.
2. [should] Point 2 of the first verdict is STILL open for the same reason, and cured by the same word. Points 3 to 5 are open as agreed.

Done when, at 30, 20 and 15, `st` after `update()` is what it was before it, in a charge and in a curve. `rates.mjs` cannot see this: its man stands on one spot.

Run again: my foes, my curve, flesh 0 of 71, hops 0 of 72, landed 0 of 57, bites, syntax: free. `rates.mjs`: 3, all stow. Not run: the game, a browser, a phone; no picture at 30 seen, these are numbers from the real rig.

---

### barbarian: 7.8 REJECT
Works: the man himself is ready (8.2 by his pictures): broad, two axes, red band over the eyes, read at once; the new charge cuts clearly. What I send back is one line of shared code, not him.

1. [must] `src/anim/rig.js` line 218, `update()` | every foe with `moves`, in every deed, below 48 pictures a second: **the parts are run through `this.update`, and for a foe that is the foe's own `update` (`src/anim/foes_rig.js`), not the rig's.** So its springs run once for the whole step and then again for every part, and the hit of the picture before is counted twice. Peak of the chest spring in `atk`, in degrees:

   | | 240 steps | 60 | 30, before | 30, now | 20, now |
   |---|---|---|---|---|---|
   | black_tongue, hymn_husk | 2.2 | 2.0 | 1.8 | 5.7 | 5.7 |
   | hook_pallbearer, third_pallbearer | 3.9 | 3.5 | 2.9 | 6.4 | 8.7 |

   The change was to make 30 look like 60; for foes it takes them two to three times further off than they were. `Laden` (`src/anim/servants.js`) is built the same way; read, not measured. -> call the rig's own step for the parts (`Rig.prototype.update.call(this, dt / n, st)`), or split only for heroes. The second also keeps a crowd of striking foes from costing double just when the phone is slow. Done when 30 gives no more than 60 does.
2. [should] the same line | any deed in which he walks and turns, at 30 and below: the whole turn of the picture falls into the first part and none into the others, and its speed is cut off at 5; his lean into the curve shrinks. swing1, walking 3 m/s and turning 6 a second: 10.2 degrees at 240 steps, 9.9 at 30 before, 5.0 now, 3.3 at 20. Furious Charge in a curve: 13.6, before 13.2, now 6.7. The place jumps in the same way, and a planted foot is up to 29 cm off instead of 23 -> give each part its share: yaw, x and z led from the last picture to this one.
3. [should] k_stow | stow @ .47 to .50: still fails `rates.mjs`, 3 times, the right axe up to 51 degrees beside where it is at 240 steps, for 3 to 4 pictures. Behind his head, over in a tenth of a second; seen by nobody on a phone -> a key of its own on the way there.
4. [should] hands near, right hand closed, second picture | the body under the armour is painted in stripes (known, 457 triangles). I saw it only with the camera inside the coat, in no sheet of a move -> `stripes.py`, as for the others.
5. [should] clay as phones draw it | collar, back: one dark nick of a triangle in the fur under the neck; the knees' fur and the tatters end in needles. Paint hides most of it -> shut the nick with `darn.py`.

## The questions

- **Furious Charge.** Good. Both axes cross the front between .32 and .38, the right one wide and level, the left one low; the hafts turn without a hop, no blade touches him or the other. The arms stay out from .38 to about .60 while he runs on, then come home by .90 without a snap. At 30 steps his body is now as near to 240 as at 60 (running straight: 9 cm at the worst, before 20).
- **The parts, for him.** They do what they promise when he does not turn: the same numbers as at 60 in every deed I tried. Events come once each and in order (cast, whoosh, hit, steps) at 20, 30 and 60. Nesting is guarded; if a part ever throws, `part` stays true and the splitting is off from then on: harmless, a `finally` would be tidier.
- **Cost for him.** The rig's step on this PC: .076 ms at 30 before, .137 now, .214 at 20, .275 at 15. One hero does not matter. For a crowd see point 1. Not measured on a phone.
- **Body.** Face, fur, hands and grips hold near and far; no open hole apart from the nick. In the falls the axes leave the hands and lie flat beside him; nothing sticks through the floor that I could see.

## What I ran and what I did not

- Seen whole, eight sides and above: all 68 k_ sheets, the six f_ sheets, b_FuriousCharge; clay and hands near and far. Most k_ sheets four to a page; cut out large: the charge.
- Free: flesh (0 of 71), inside (0 of 80), hops (0 of 72), landed (0 of 57), stowed, hafts (0 of 12), edges, bites, human (0 of 74), shiver, arrives, clash.
- **Fails: `rates.mjs`**, 3 times, all stow (point 3).
- Not seen: the older m_, n_, h_ and t_ sheets; any picture at 30 (all sheets are at 60, so points 1 and 2 are numbers, not pictures); the game, any browser test, a real phone; other suits. `paint.py` does not run on this machine.

## Across all of them

1. Shared code was proved on heroes only: whatever changes `rig.js` should be measured on a foe and on somebody who turns, too. `rates.mjs` does neither.
