# Controls, round 1: the Creature Animator (what moves, and how it answers)

| Thing | Score | Verdict |
|---|---|---|
| sticks | 7 | REJECT |
| below | 8 | APPROVE |
| thumbs | 8 | APPROVE |
| pad_fight | 7 | REJECT |
| pad_panels | 8 | APPROVE |
| settings | 7 | REJECT |
| tap | 6.5 | REJECT |

Seen: the pictures of the round, the contact sheets, crops of them; read: `hands.js`, `focus.js`, `controls.css`, `main.js`, `hero.js`. Distances on the glass are for 844x390 at .165 mm to the pixel. What is said of the code was read, not played.

### sticks: 7 REJECT
Works: the knob is on the thumb in the same picture (30 ms after the touch the knob is a quarter brighter), leaves its middle inside the dead zone already, stops at the ring, and comes home in 160 ms with 2 px of overshoot; dead zone .9 mm, full push at 5 mm, a slow walk begins at a third of the speed and never creeps.
1. [must] right stick, the first blow of every push (`steer`, `I.fire = H.id !== null`; `strike`, `mark`): the blow is let go in the first picture after the touch, when there is no direction yet. So it goes at the nearest, `face()` turns the hero there, and `busy` locks him for the whole blow. Pushing left with an enemy on the right strikes right first; a hero who shoots wastes his first shot of every push → keep `H.t = performance.now()` at the touch and fire only when `H.m > 0` or 90 ms have gone by; a finger that lifts sooner sets `H.tap = now + 250`, and `I.fire` is also true until then. The ring still lights at once and `vigil.press()` stays where it is. The same 250 ms cure the short press during a blow, which is lost today with Auto off (skills are kept for .4 s, the strike for nothing).
2. [must] left stick let go (`think`, line 75: `else if (s.auto && !hand && G.live)`): Auto has the hero back in the very next picture. A thumb that lifts to take a new hold (150 to 250 ms) sees him turn round, run back, or leap into the crowd he was being led out of. `manual` is set to 1.6 s for exactly this, and nothing in the fight reads it → a grace of .35 s after the last push of stick or keys, in which Auto only drinks and steps out of danger: `this.grip = .35` in the first branch of line 73, count it down, and at line 75 ask for `!(this.grip > 0) || G.danger(this.x, this.z, .5)`.
3. [should] left stick on its way home (`rest`: `style.transform = ''`, and `.stick` has a transition for opacity only): the whole ring jumps up to 280 px in one picture while the knob in it still springs → 220 ms with `w.animate`: out where it is in 80 ms, in at home in 140 ms; a new touch cancels it.
4. [should] where the thumb lands (`down`: `< H.r * .55` keeps the base at home): 28 px beside the middle he is off at nine tenths of full speed, 30 px beside it the base jumps under the thumb and he stands. And within 33 px of the edge of the glass the base is held back, so he walks towards the edge untouched → one rule: base under the thumb everywhere; snap home only within `.22 r` (12 px); at the edge hold back the picture of the ring, not the zero.
5. [should] turning back (`lead`: follows only from `R * 1.7`; `aim`: never follows): from far out the thumb travels 56 px to the middle and 86 px (14 mm) to the opposite full push → follow from `R * 1.2` on the left, and move `x0, y0` along in the same way on the right.
6. [should] the ember, and the light on touch: at full push the knob (reaches to 51% of the width) covers the rim's brightest part (39 to 41%), so only two dull crescents show beside it; at a small push there is nothing to see. After seven quiet seconds a touched stick needs 350 ms from .58 to full → travel of the knob `.25` to `.20` of the width, `opacity: calc(var(--m) * 1.7)`, mask of the rim at 88 to 97% with `inset: -2%`; `.stick.held { opacity: 1; transition: none; }` after the rule for `.unheld`.

### below: 8 APPROVE
Works: upright both thumbs rest on their sticks and curl down to six skills within 35 mm; lying down flask and Auto stand where a stretched thumb finds them, and nothing lies in the way of either stick.
1. [should] question cards over the left half, lying down (844: x 10 to 402, y 125 to 258): they answer the moment a finger comes down (`vigilhud.js`, `pointerdown`), and that is where a floating left thumb takes its new hold; .35 s after the question appears one can choose without meaning to → answer when a finger lifts that moved less than 12 px; one that moves further is handed to `hands.down(e)` and walks.
2. [should] right stick, a thumb that misses: only the circle of 107 px (17.6 mm) strikes. 5 px beside it, in the corner or above, nothing answers at all, while the left stick comes to any thumb → an unseen `span` of `inset: -22px`, round, inside the button (only without `.thumbs`).
3. [should] upright, Auto at 15 px from the ring of the strike, up and to the left, where a thumb rolls to: switched off without noticing → no press on Auto within 300 ms after the strike was let go.
4. [should] lying down the way from the strike to the skills is 30 mm (6th), 39, 47 (4th) and 58 mm (the great one): the last two mean taking the hand off. That is what the row below costs, and the reason for the other layout → say so once in the settings: "Everything within reach of the right thumb" beside "Round the thumbs".

### thumbs: 8 APPROVE
Works: a true arc: four skills at 14.5 mm round the strike, two at 23.5, the great one at 25, all reached without moving the hand; the knob at full push never touches a skill, and a thumb that slides off the strike presses nothing.
1. [should] a skill loses the aim: the thumb must leave the strike to press it, `I.dir` is empty at once and `meant` takes the nearest, so on the glass no bolt or beam can be sent the way one was just striking → keep the last direction for .45 s after the strike is let go (`this.last = { dir, t }`) and let `meant` use it when `I.dir` is empty.
2. [should] skills on phones: 46 px across (7.6 mm), 56 px from middle to middle (9.2 mm), 8.6 mm on the smallest, under a thumb of 9 to 11 mm; between the third skill and the great one 7.8 px, less than our own 8 → smallest `--q` from .88 to 1: 50 px, 60 px apart; there is room at 844x390 and at 667x375 (the sixth then ends 29 px under the map's row, life still clears the left stick by 34 px).
3. [should] the question cards lie under the left thumb here too (y 120 to 248): the cure of below, 1.
4. [should] a finger that stays on a skill gives one cast → while it is held, ask again as soon as `busy` is over and the skill is ready.

### pad_fight: 7 REJECT
Works: the answer comes in the same picture; round dead zones of .2 and .28, full at .92; the strike has its direction before it goes; a stick let go is still; it trembles on what is heavy and when he is hurt (from .1 upwards), not at every small blow.
1. [must] the cross on every button that shows it (bag, skills, debts, Auto, and all question cards): the lit arm is the opposite one. Crops: the bag is on left and shows the right arm; the first card is taken with left and shows right; "down" for Auto shows up. In the siege the same cross, drawn by `arm()`, is correct, so the game contradicts itself. Who presses what they see takes the third card instead of the first → `css/controls.css`, the cross: `conic-gradient(from 135deg` to `conic-gradient(from 315deg`; the turns of 90, 180 and 270 are then right as they stand.
2. [should] skills: a button held gives one cast (`hit[k]` only) → while `on[k]`, ask again when `busy` is over and the skill is ready. That is how every controller plays this kind of game.
3. [should] the strike itself is nowhere on the picture: neither RT nor the right stick lies on anything, only the settings know → a small seal with the picture of the strike and RT on it, 44 px, beside the first skill, or RT and the stick in the first hint: "Right stick or RT strikes".
4. [should] skills with A, B, X, Y: the thumb leaves the right stick, the aim is gone → the .45 s of thumbs, 1.
5. [should] the great stroke on R3, the stick that is pushed hard to strike: a click by mistake spends it → while the stick leans more than half, take R3 only when it is held for 120 ms.
6. [should] the edge of the right stick: begins and ends at the same .3 (raw .47), a thumb resting there strikes, stops, strikes, and calls `vigil.press()` each time → begin at .3, end at .18.

### pad_panels: 8 APPROVE
Works: the golden frame is the brightest thing on every panel and never in doubt; it goes over in 90 ms and changes its size on the way; first repeat after 340 ms, then every 110, so it always arrives before it leaves; it goes straight ahead rather than aslant.
1. [should] the frame while the right stick scrolls: `left, top` have a transition of 90 ms that begins anew in every picture, so at full push the frame swims about 45 px behind the row it belongs to and catches up when one stops → transition only for 100 ms after `take()`; otherwise `none`.
2. [should] map and tree, the pointer: it glides at 520 px a second in a straight line over nails 17 px apart, and nothing shows which one A would take, though the tree already reaches 24 px → speed `640 * m^1.8`; the ring lays itself on what A would take (90 ms) while the red dot stays free; with the stick at rest the dot goes there too.
3. [should] map and tree: no B on the cross, no LT and RT on minus and plus, though all three work → `glyph('b')`, `glyph('lt')`, `glyph('rt')` on them.
4. [should] skills: the frame begins on Holy Bolt while the card below speaks of Judgment Beam → `first()` takes what has `aria-current` inside `.in` before the first thing.
5. [should] the stick as a cross (`step`): one edge at .55 for on and off, and the way changes as soon as one side is longer by a hair: double steps, and a corner on a slanting push → on at .55, off at .35; change the way only when the other side is longer by 1.3.
6. [should] A pressed: the frame does not answer → 4 px inwards and back in 90 ms.

### settings: 7 REJECT
Works: two plain choices of two, the chosen one glowing, taken at once and kept; the list of buttons shows them as they look on the controller that is held; choosing "Trembles" lets one feel it.
1. [must] the list of what each button does: all four crosses show the opposite arm ("Auto on and off" up instead of down, bag right instead of left, skills left instead of right, debts down instead of up): the only place that explains the controller explains it wrongly → the one line of pad_fight, 1.
2. [should] "Controller: Trembles" with "Shaking: None" (or a system that asks for less motion): `quake` multiplies by `shaky` before `tremble` reads it, so the controller lies still although it says it trembles → keep the unscaled value beside it (`this.felt`) and let `tremble` read that.
3. [should] the choice of the skills cannot be seen while one makes it: the panel covers the picture → two small drawings of a phone lying down (a row of six dots; an arc of six) on the two buttons.

### tap: 6.5 REJECT
Works: he sets off in the next picture; a finger that stays leads him on; a tapped enemy is followed and fought until it lies; a tap means the jar, the arm or the kneeling one before it means the floor.
1. [must] a tap on the floor (`main.js`, `touch`: `moved = true` at any `pointermove`; at the lift `if (f && (moved || ...)) I.to = null`): one pixel of tremble in finger or mouse makes a tap a drag, and the lift takes the goal away: half a step, then he stands, or Auto takes him → remember `x0, y0`, `moved` only from 12 px (the left stick has the same measure in `rest`).
2. [should] after the tapped enemy has died, Auto off: `I.foe` is still set for one more picture, `strike` finds it dead, takes the nearest or nobody, and he gives one blow too many, at a stranger or at the air → before line 75: `if (I.foe?.dead) I.foe = null;`.
3. [should] nothing answers at the place itself: no mark on the floor, none on the enemy that is meant; in a crowd one cannot tell whom the tap took → a pale ring on the floor, .5 m, closing in 250 ms (not red); a line in bone round `I.foe` for as long as it holds.
4. [should] a finger that stays where walls stand between: `steer` makes a new `I.to` in every picture, so the whole way over the floor is worked out in every picture → keep the old goal while the new one is less than .6 m from it.

## Across all of them
1. **The cross is drawn the wrong way round** (pad_fight, settings): one number in `controls.css`.
2. **The first moment after a hand comes or goes is given away too soon**: the strike goes before the push has a direction, Auto comes before the thumb has a new hold, a tap ends at the first pixel. Three small patiences: 90 ms, .35 s, 12 px.
3. **A skill does not know where one was aiming**, on the glass and with a controller: remember it for .45 s.
4. **A held skill casts once**, on the glass and with a controller.
5. **One edge for on and off** in all sticks: give each a lower one for off.
