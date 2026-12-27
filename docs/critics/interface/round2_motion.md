# The interface, round 2: the animator (flow of the eye and of the thumb, states, timing)

Places are given in CSS pixels of the size named; "664" is 390x664. Seen: all 56 pictures. Read: the style sheets, `src/ui`, `src/live`, `src/main.js`. What moves was measured in the running game, step by step: the shift of the picture through a row of questions, the notices from the answer to the dark, the count of kills, two quick taps on "Sell", the clock under a finger.
"Gone" means the [must] points of round 1 in their old order.

| Screen | Score | Verdict | Round 1 |
|---|---|---|---|
| title | 9 | APPROVE | 8.5 |
| hall | 8.5 | APPROVE | 7 |
| fight | 8 | APPROVE | 7.5 |
| ask | 7.5 | REJECT | 6.5 |
| boss | 8 | APPROVE | 6.5 |
| dead | 8.5 | APPROVE | 7 |
| doors | 7.5 | REJECT | 7 |
| bag | 8 | APPROVE | 7 |
| skills | 7.5 | REJECT | 7.5 |
| tree | 8.5 | APPROVE | 7.5 |
| map | 8 | APPROVE | 7 |
| options | 8.5 | APPROVE | 8 |
| book | 8 | APPROVE | 7.5 |
| shop | 8.5 | APPROVE | 8 |

### title: 9 APPROVE
Works: one thing to look at, one thing to do; the hint breathes from 100 to 72% only, stands directly under the mirror image and reads at 6.7 to 1 or better at every size (was 2.9).
Gone: there was no [must].
Nothing left that has to be done.

### hall: 8.5 APPROVE
Works: person, name, one sentence, red button, faces; at 390 the hero stands free of the title, half a face at the edge and "1 of 20" say that there are more, the level is on the face.
Gone: (1) yes.
1. [should] all, change of hero: name and text change at once, the figure only when it has loaded (120 ms wait plus loading). In between the old figure stands under the new name, and what is dimmed is the text (`#hall.busy .about` to 75%), not the figure that is wrong → dim the picture instead: a dark layer over the figure to .55 in 120 ms, back in 180 ms together with the pillar of light; the text stays at full strength.

### fight: 8 APPROVE
Works: the wedges all run one way, a skill that is ready again flares once (.35 s), the buttons are 44 to 50 px with 8 px between, the keys stand on the controls, the signature calls only three times and then speaks small over the head.
Gone: (1) yes. (2) yes, except for one button (point 3).
1. [should] 664, left: the notices of what was found lie at y 317 to 386, x 8 to 250, in the middle third and over the hero's legs (he stands at x 201, y 270 to 330), 3.7 s each, and the pair renews itself with every find → `@media (orientation: portrait) and (max-height: 720px) { .feed { top: 98px; bottom: auto } }`, there one notice at a time.
2. [should] all, `.streak`: every kill from the second on puts it out for one whole picture. Measured at the end of the picture: opacity 0, then 1. The cause is `classList.remove('go')` with `requestAnimationFrame(add)`, called from inside the game's own picture → while it stands, do not touch the class: set `on` and `s.getAnimations().forEach((a) => { a.currentTime = 0; })`; take `go` off only when it was gone.
3. [should] 1280, the nine squares: the only control without its key; R opens it → `<kbd>R</kbd>` like the others.
4. [should] all: the full great skill swells without end (1.1 s to and fro), the ring of Auto turns for ever (5 s). What waits moves more than what changes → one flare of .6 s when it becomes full, then a steady glow; the ring stands still and turns once when Auto is switched on.

### ask: 7.5 REJECT
Works: bone letters on a dark ribbon, "Else this 7" with its line on the one card it means, the bet says what is to be done and what it pays: the question is understood in 2 s, and the hero is in sight above it.
Gone: (1) yes. (2) yes. (3) yes.
1. [must] all, a row of questions: the picture swings. An answer sets `lean = null` at once, the next question comes .4 s (queue) or .5 s ("Let it chew") later. Measured while the chest is fed twice: at 844 the whole world goes 160 px aside, back to 2, and 160 px again within .9 s; at 1280 124, 1, 139 px; at 390 82, 1, 98 px. The chest can ask four times running → keep the shift for 700 ms after an answer: in `asked()` do not clear `lean`, but `this.leanT = setTimeout(() => { if (!this.askQ) this.lean = null; }, 700)`; `ask(q)` stops that clock and only sets the new goal. Two questions, one shift.
2. [should] all: the shift starts with a jerk. `1 - exp(-9 dt)` does 14% of the way in the first picture at 60 pictures a second and 26% at 30 (up to 42 px at once) → a smooth step over .28 s (`x*x*(3-2*x)`) from where it stands to the goal, both ways.
3. [should] 390, 1280: `aside()` measures the box in the picture in which it starts its 16 px slide (measured: top 257, at rest 241). So in the game the hero stands 16 px lower than in the pictures; at 1280 his feet go under the ribbon → `r.top - 16`, or read `a.offsetTop`.
4. [should] all, the clock: `vigil.held` is set by any finger anywhere. He who steers with a held finger stops the question for as long as he steers (measured: 12 s, still 8 left) and has the cards over the lower half all that time; and with two fingers down, lifting one lets it run again → count the pointers in a set; a finger on the cards stops the clock without limit, one elsewhere for 6 s at most.
5. [should] 1280: every control shows its key, the cards have none, and 1 to 6 go on casting skills meanwhile → 7, 8, 9, 0 for the cards, as `<kbd>` in their upper left corner.

### boss: 8 APPROVE
Works: he alone speaks in coral, nothing asks while he rises nor for twelve seconds after, the bar is clear of the buttons at every size.
Gone: (1) yes. (2) yes. (3) yes.
1. [should] all, the rising: his largest movement of the whole run, about 2.7 s, happens behind his own captions. 390: bar and line on the stone he carries (y 145 to 185), "The choir finds its note" across his ribs (y 247). 664: name, bar, line and call one below the other from the stone to his hips (y 117 to 205). 844: name and bar on his hips, the stone cut by the upper edge → the picture can move now, so use it: while `boss.born > 0`, `lean.y = -.13` in portrait and `-.10` lying down (he comes down into free floor), .28 s there, .4 s back.
2. [should] all, order: name at 0, his line from 0 to 5 s, the call from 1.2 to 3.8 s, the Laws from 2.6 s, a settled debt at 0. Four voices in four seconds; at 664 line and call stand 8 px apart (y 177 and 197) → name at 0, call at 1.2, line only when the call has gone (`animation: said 4s 3.9s both`), Laws at 4.5 s.
3. [should] 664, left: "Reach the guardian alive. Settled" (y 338 to 386, x 8 to 197) lies on the hero and on the ring of the first blow → hold `note()` back until 4 s after `bossAt`, and see point 1 of `fight`.

### dead: 8.5 APPROVE
Works: who did it, that nothing is lost, and when one stands up again, with a line that runs out; the veil is darkest behind the words, the red now reads at 5.7 to 1.
Gone: (1) yes. (2) yes.
1. [should] 844, 1280: the round buttons do not go down with the rest. Lying down `.btns` is `display: contents`, on which `opacity: .14` has no effect; six buttons and a badge stand there twice as bright as map and dock → `.fallen .btns > *` in the same rule.
2. [should] all: the veil leaves in .25 s, but dock and map are back at full strength in one picture, because the transition is written only on `.fallen` → `transition: opacity .25s` on `.dock, .btns > *, .mini, .tl` themselves.

### doors: 7.5 REJECT
Works: three pictures, three names, level, pay and Law in the same order on each card, 15 s that stand still under a finger; hero and portal are in sight at every size, and he does not go in before the answer.
Gone: (1) no. (2) yes.
1. [must] all: the feast after a guardian is still not named. The notices now wait until the answer, but the hero stands in the portal by then (so he does in all four pictures): measured, `travel` begins .03 s after the answer, the dark comes over .55 s, and the notices need .25 s to slide in. Of seven things the first four are dropped unnamed (`L.slice(-3)`), three come up in one frame and drown. At 844 the badge says 15 → for this question do not wait: one line under the title while the doors stand, `.vask > p`, "15 taken, the best: Murderous Rose Rapier" in the colour of its rarity, brought up to date with every find. If the height is wanted at 664: one collecting notice after the answer, and `door()` lets nobody through for 1.4 s after it.
2. [should] other questions, `told()`: three notices in one frame, the rest without a word, and if a second question follows after .4 s they are hidden again while their 3.7 s run → one every .35 s, start only 600 ms after an answer and only if nothing asks; more than three: the best two and "and 5 more".
3. [should] all, after the answer: the picture falls back by up to 27% of the height in the same third of a second in which it goes dark → the 700 ms of `ask`, point 1, cure this as well.

### bag: 8 APPROVE
Works: opens on what makes the hero stronger, new things carry a red dot until touched, better ones their number; the card keeps its size and the buttons their place; "Sell 13 for 4,233 gold", and 5 s to take it back.
Gone: (1) yes. (2) yes. (3) yes.
1. [should] all, foot: "Take them back" appears on the spot of "Sell 13" and takes a press at once. Measured: two taps 150 ms apart sell and buy back, and nothing seems to have happened → no press for 350 ms, as on the cards of a question; for a single thing "Take it back".
2. [should] all: when the 5 s are over the whole panel is built anew (`bagP`), also under a finger that is just choosing; the thing touched is no longer the same element and the tap is lost → exchange only the button in the foot, cross-fade .12 s.
3. [should] 390, 664: of the card one reads name, kind, verdict and the first number; why it is better lies under the fade (text window about 120 and 95 px) → the ten cells 48 instead of 56 px at 390, kind and level behind the verdict in one line, the numbers in two columns as at 1280.

### skills: 7.5 REJECT
Works: learnt, open and shut differ at a glance, "No points left. The next comes at level 31" stands where the button would be, the numbers 1 to 6 say which thumb place is which; at 1280 all four books lie open side by side.
Gone: (1) yes.
1. [must] 664, card: what the skill does is not to be read. Name (y 400), mana (y 426), then the fade over the first line of the description (y 452); it takes scrolling in a slot of 70 px, for every one of the 36 skills. Meanwhile 70 px of the card go to one sentence and the air around it (y 512 to 582) and the foot is empty to the right of "Choose for me" (x 180 to 380). 664 is the height a common phone has while its browser shows its bars → in portrait put the reason, or the red "Learn" button, into the foot at the right, where the bag has its "Sell". That gives the text three more lines at 664 and makes "At rank 5" whole at 390 (now half under the fade, y 625).
2. [should] 390, 664, 844: the six tiles in the card have lost their words "Put it in". One tap throws a skill out of the fight and nothing says so → the words at 13 px over the row or before it; and after the tap the tile flares .3 s (brightness 2 to 1), as the worn slot does in the bag.
3. [should] all: the great skill, the largest button of the fight, is still nowhere in the book → a seventh, round tile at the end of the row, "Always yours", a tap shows its text.

### tree: 8.5 APPROVE
Works: one's own star is named directly below it, driven points are white with a red halo and a red way from afar and silver on a running thread near by, "The next nail at level 31" is always there; the nails of the last fight go in one by one, 90 ms apart.
Gone: (1) yes. (2) yes.
1. [should] 844, x 473 to 578, y 138 to 168: "The Cage, 8 of 12 to wake" lies on two driven nails of one's own way and the thread between them; the only bright line of the picture is broken there → let points and thread of the own way count like buttons (`over`, not `onDots`), so that the name moves aside or stays away.
2. [should] 390, 664: five round signs without a word (book, nail, sum), and the open book is also the sign of the skills → on opening the words stand beside the signs for 3 s (`.wide` as at 844), then they fold in over .25 s.

### map: 8 APPROVE
Works: opens on the next step of the road with both ends in the picture; the face says "here", nail, ring and lock say done, open, shut; the reason stands where the button would be; one cross, in its usual corner.
Gone: (1) yes. (2) yes. (3) yes. (4) yes.
1. [should] all: the chosen pin has no mark one can see. Its glow (`.wm-pin.on::before`, 74 px, transparent from 34 px of radius on) lies under a button of 54 px, and the 7 px that look out are all but clear; two gold pins, chosen and not, look alike, and a shut one that is chosen is the dullest thing in the picture (390: x 341, y 227) → a ring outside the seat, `inset: -7px; border: 2px solid #ffe9b0; box-shadow: 0 0 12px #ffb43c`, scale 1.3 to 1 in .22 s when chosen, then still.
2. [should] all: the card arrives in .28 s with a good curve, the map itself comes and goes in one frame: see below.

### options: 8.5 APPROVE
Works: what is chosen glows and is bold; the lists fade at the edge, "Choose another hero" stands in the foot at every size, and at 1280 the keys are in the picture.
Gone: there was no [must].
Nothing left of its own.

### book: 8 APPROVE
Works: settled, begun and untouched differ in half a second; what a row and what all nine pay stands there in numbers, a tap tells how a thing is done.
Gone: (1) yes; at 664 it lies below the edge.
1. [should] 664: "Three in a row" is cut by the fade (y 638), "All nine" is not in the picture; what it is all for has to be looked for → on a low portrait both as one line each above the nine boxes, 13 px, without frame or picture: "Row: 31 to 70 gold, 3% of a level, a rare thing".
2. [should] 844: titles of three lines ("Kill the guardian in 80 seconds", "Use your signature 8 times") touch the upper iron, and "Not yet" loses its feet to the bar → shorter: "Guardian in 80 seconds", "Signature 8 times".

### shop: 8.5 APPROVE
Works: who, what, from 45 to 47, and on the button what one gets and what it costs; the new number jumps for .22 s and the row flares for .3 s: here the thing that changes is the thing that moves.
Gone: there was no [must].
1. [should] 390: the last line of the card, "+7% cooldown recovery", still drowns in the fade (y 742) → card row `clamp(92px, 18vh, 164px)`.

## Across all of them

1. **The shift of the picture is the right cure, but not yet a movement.** It swings back between two questions, starts with a jerk and is measured 16 px too low. One place in `camera()` and two in `vigilhud.js` mend `ask` and `doors`, and the same means would give the guardian his entrance.
2. **Notices have no place and no moment.** They drown behind the doors, lie on the hero at 664, come on the first blow of a guardian, and what is more than three is dropped without a word. One rule for all: one at a time, .35 s apart, never on the middle third, never while something asks or rises.
3. **Panels still open and close in one frame** (bag, skills, tree, map, options, book, shop): `hidden` is switched and `close()` empties the panel at once. The guide says .15 to .25 s in, .1 s out → in: `opacity 0 to 1` and `translateY(10px) to 0`, 180 ms, `cubic-bezier(.2, .8, .2, 1)`; out: `opacity` to 0 in 100 ms with `pointer-events: none`, empty it only then; nothing of this with `prefers-reduced-motion`.
4. **390x664 pays for everything that is pinned**: text of a skill, numbers of a thing, pay of the book lie under the fade while air stands beside them. The foot has room for the button that acts.
5. **What waits still moves for ever** (great skill 1.1 s, ring of Auto 5 s). A flare when it changes, then rest.
