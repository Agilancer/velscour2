# Round 16, Barbarian: the technical art lead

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
