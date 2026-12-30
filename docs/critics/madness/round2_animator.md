# Madness, round 2: the Creature Animator

| What | Round 1 | Round 2 | Verdict | In one line |
|---|---|---|---|---|
| scarab | 7 | 7.5 | REJECT | walks three and three now, but the whole beetle trembles to and fro |
| teeth | 5.5 | 8.5 | APPROVE | really hops, bites in the air, stands on the ground |
| hand | 6.5 | 8 | APPROVE | turns at the knuckles, thumb on, right half of the step |
| burglar | 7 | 8.5 | APPROVE | one sack on the hips, a rat with loot |
| murder | 6.5 | 8 | APPROVE | five beaks, one way, no wreath |
| quorum | 7 | 8 | APPROVE | the feet belong together from picture to picture |
| Lesson | 6.5 | 7.5 | REJECT | the finger holds and the ring snaps; STILL the wave leaves with the hand |
| FIRE, Madness button | - | 8.5 | APPROVE | tongues along the iron that join to one |
| FIRE, candles | - | 8 | APPROVE | sit on the wicks and change; wick rat not to be seen |
| FIRE, dragon's breath | - | 8 | APPROVE | out of the mouth, opens, cools, tears |
| wisp, starmoth, prism, late, sunday, penitent, dragon, shepherd, discharged, littleyou, imp | 8 to 8.5 | stand | APPROVE | see below |
| ornament | 8 | stands | APPROVE | one new [should]: it gallops on its plinth |
| HUD on the phone | 8 | stands | APPROVE | one new [should]: upright, with a hint, the loot lies on the hero |
| Madness gauge | 8 | stands | APPROVE | - |

Looked at: `film_a` to `film_d` (every row enlarged), `fire_live`, `gauge`, `lesson`, `hud_all`, and singly the tap, sweep, swept and over pictures and the five upright phone pictures. Marked (code): worked out from `made.js`, `vermin.js`, `gen.js`, `lesson.js`, `fire.js`; the numbers for scarab and hand from a small copy of those rules outside the project, not from the game.
Not to be judged from the pictures, said so where it matters: the hand walks in three pictures only; the wick rat stands behind the Paladin's halo in all four; no fire was seen moving, only its stages.

### scarab: 7.5 REJECT
Works: left and right are no longer mirrors, three feet stand while three go forwards; heavy, low, and the best shell of the set.
1. [must] whole body, pictures 3 to 8 of `film_a`: straight, turned by 13 degrees, straight, turned, straight, turned, while the way under it stays the same. At .07 s a picture that is a tremble of seven turns to and fro a second; horn and feelers show it first. (code) 13 degrees is exactly one step of the 7 rad/s at 1/30 s: the wanted heading jumps between two answers. In `Critter.update` (`src/live/vermin.js`) `nav.clear` is asked anew at every step and says now yes, now no; yes is the straight line to the new goal, no is `nav.down` on a field that for up to .8 s still leads to the OLD goal (`path()` renews it only when `ft` runs out) → two lines: in `about()`, where `c.goal = [x, z]` is set, also `c.ft = 0; c.seeT = 0`; in `update()` ask `nav.clear` only every .3 s and keep the answer (`if ((this.seeT = (this.seeT ?? 0) - dt) < 0) { this.seeT = .3; this.sees = G.nav.clear(...); }`). In my copy of the rules, among posts, this takes the trembling from once in five or six seconds to once in thirty or more.
2. [should] a standing foot still slips about 8 cm of a step of 37 (code) → `.40` to `.45` in `h.rotation.y`; not more, or front and middle foot touch.

### teeth: 8.5 APPROVE
Works: two rows of teeth in all ten pictures, wide open in the air, shut and squashed on landing; the ground under it stands still while it stands. The bite reads at phone size.
1. [should] the shoes are hardly seen from above, so it is the jaw that hops → toes 2 units further forwards, or 15 degrees outwards.

### hand: 8 APPROVE
Works: every finger turns at its knuckle, the thumb grows out of its bone, the finger ends no longer run in one comb. Wrist and stump give a little. Read at once.
1. [should] finger ends while they stand (code; from the front no picture shows it): they are put down 8 cm above the floor and leave it 6 cm under it, at 19 cm of height at the knuckle, because the end lies far in front of the joint that turns it → make the stroke in the second joint and lift against it in the first: `f.g2.rotation.z = -.6 * Math.cos(p) * k + .2 * air`, `f.g.rotation.z = .6 * .36 * Math.cos(p) * k + .30 * air`. Then a standing end stays within 1.5 cm of the floor and goes 16 cm: `rate = Math.PI * v / (4.35 * .032 * scale)`.
2. [should] 1.8 m/s asks for more than the cap of 30 → `v: 1.3`; with the stroke above that is about eight steps a second and needs no cap.
3. [should] phone size: dark bones on dark stone, only the ring is found → the bone white of round 1 on the backs of the fingers.

### burglar: 8.5 APPROVE
Works: gallop, ears and head free, one red sack low on the hips, and coins that fall out behind. In the turn (`film_d`) one sees rat and loot apart.
1. [should] the sack hardly swings in eighteen pictures → twice the way in `swing()` for this one, up to 20 degrees.

### murder: 8 APPROVE
Works: all five look where the flock goes, wings out of step, each at its own height; a flock, not a wreath.
1. [should] pictures 6 to 9: the two at the upper left lie over each other; (code) every few seconds two come within .4 m of each other at 1.1 m of wingspan → pace round the middle .5 1.3 .8 1.1 .65 to .5 .9 .65 .8 .55, or .5 m of height between neighbours.
2. [should] READ_ME and caption say seven, five fly, `n: 5` → say five, or `n: 7`.

### quorum: 8 APPROVE
Works: about four steps a second and leg instead of eleven; every foot can be followed. Three pairs of eyes make heads of the necks.
1. [should] `film_c`: behind a trunk in all ten pictures, and at .6 m/s it stays there for a long time → `open: true`, as the bear has it.
2. [should] necks: still nearly the same three curves in all eight → every two seconds one head turns 40 degrees away from the walk and back.

### Lesson: 7.5 REJECT
Works: the hero is free, the thing lies away from him, the words stand clear of buttons and rings, dusk leaves only what it is about. The finger comes down, holds, and the ring snaps with it: on its side (`tap_touch_844x390`) the moment of touch is just right.
1. [must] STILL: the wave of the touch goes away with the lifting hand. `tap_keys_1280x720`: the middle of the wave lies 15 points to the right and 30 below the middle of the ring; the click seems to have hit the grass beside the jar. `hand()` in `src/live/lesson.js` draws it at 0, 0 after `translate(X, Y)`, and X, Y is the lifted hand → take the `if (down > 0) {...}` out of `hand()` and draw it in the tap branch of `draw()`, before the hand, with the same numbers at `q.x, q.y` (`x.arc(q.x, q.y, 5 + d * 26, 0, 7)`, `globalAlpha = .9 * (1 - d)`).
2. [should] `tap_touch_390x844`: ring at the left edge, "Shieldmate" written across it, the finger over the rest; what is to break cannot be made out → `.teaching .worked { visibility: hidden; }` beside the others in `css/controls.css`.
3. [should] `sweep_touch_844x390`: the line goes straight through the hero → leave out a thing whose line passes within 40 points of him, if two others remain.

### FIRE, the burning Madness button: 8.5 APPROVE
Works: it burns along the upper half of the iron and the tongues draw together to one; white and yellow at the root, orange, dark red, then sparks and smoke. It starts small and grows, and burns lower while he is mad. Rise, sway and gusts are right (code); that is fire and no ring of light.
1. [should] upright, full (`full_390x844`, `swept_touch_390x844`): the tips lick over the last line of the hint → the hint 14 points higher while it is full.
2. [should] the end: it burns alike to the last second → let it sink with the last 5 s of the 30, so that the fire tells the time.

### FIRE, candles on critters: 8 APPROVE
Works: every flame sits on its wick, no two are alike, they part into tongues and close again, sparks go up; on bear and stag the group lights the back under it.
1. [should] lean: (code, `burn()`) nothing under 1.8 m/s, and at 1.8 all at once, height too. The bear walks at 1.25, so his flames stand as in a room → `wind = smooth((v - .5) / 2.5)` in place of the switch, for the lean and for the height.
2. The wick rat: hidden in all four pictures, not judged by eye. By the code it burns as the other two do.

### FIRE, the dragon's breath: 8 APPROVE
Works: starts at the snout, white-hot, opens to a cone, goes over orange to dark red, tears into puffs, smoke behind; it trails with the flight as it should.
1. [should] nothing comes before it and nothing answers: the head does not draw back, the body is not pushed → `this.play('roar')` .2 s before the first flame (the wyvern has it), and .3 m/s backwards while it blows.

### What was approved: all of it stands
- **wisp** hovers and darts and draws a tail; **starmoth** banks, its arrow clear of the wings; **prism** hangs, then is elsewhere: three fliers, three ways of flying.
- **late** with the pale double behind it is now the best joke in motion. **shepherd** is the best gallop, and turns as wide as a dog must. **discharged** marches. **sunday** is gold from behind too, and lays.
- **penitent** has his pause, **dragon** its nose up and down, **littleyou** comes up out of the blood. **imp**: seen running for the first time; crouched, on its knuckles, the sack gives. Good.

### ornament: 8 APPROVE
Works: stands dead still in a pose of its own, dust at the feet; the plinth makes a statue of it at once.
1. [should] `film_b`, all ten: while it moves, the cat gallops on a slab that glides along under it, hind paws beyond the edge → while it moves too it keeps its pose, and the slab walks as one walks a wardrobe: 6 degrees left, 6 right, five a second, stone dust at the edge that carries.

### HUD on the phone: 8 APPROVE
Works: hint and loot no longer lie on each other; orbs, sticks and buttons as good as they were.
1. [should] upright, while a hint is up (`fight`, `full` and `swept_touch_390x844`, three of three): the two loot plates went up by 82 points, and there stands the hero: the Barbarian's back and arm, the Paladin from the hips down. I asked for this lift myself, by 34 → only the newest plate while a hint is up: `.sticks:has(.vhint span) .got:nth-last-child(n + 2) { display: none; }`, upright only.
2. [should] upright, Madness: the hero still runs at 73 percent of the width, hard by the buttons → lead of the camera at most 1.2 m while the picture is upright.

## Across all of them
1. **Whoever walks among posts may tremble as the scarab does**: field and straight line are asked at every step. No other row shows it, but all of them use the same two lines; the cure in `update()` and `path()` serves all.
2. **What stands before the camera hides the show**: quorum and imp behind trunk and column, the ornament behind a birch for its first pictures → `open: true` for everything slower than 2 m/s.
3. **Nobody takes a breath before a deed**: the dragon blows, the hare lays, the thief drops, each without a sign .2 s before. One small gesture each makes it an act and not a leak.
