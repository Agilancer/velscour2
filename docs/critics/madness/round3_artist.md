# Madness, round 3: the Character Artist

Seen at full size and in enlarged crops: `film_ruin`, `film_wood`, `lesson`, `upright` and the single pictures `tap_*`, `sweep_*`, `swept_*`, `fight_`, `full_`, `mad_`, `nostick_`, `critters_` and `book_390x844`. The dotted outlines in the films come from the small cells and are not counted.

| Item | Round 2 | Round 3 | Verdict |
|---|---|---|---|
| ornament | 7.5 | 8 | APPROVE |
| Lesson | 7.5 | 8 | APPROVE |
| HUD phone upright | 7.5 | 8 | APPROVE |
| *Short look:* hand | 8 | 8.5 | stands |
| quorum | 8 | 8 | stands |

No [must] is left on these five. One fault outside them, on the phone lying down, is at the end.

### ornament: 8 APPROVE
Works: one stone at last. In `film_ruin` the floor runs away under it and not a hair of the cat changes: head up, paws on the slab, tail over the edge. In the wood it is a garden figure at once, on the phone too.
1. [should] from behind on the light floor of the ruin (`film_ruin`, last picture) cat, slab and stone are nearly one grey; at phone size it is a post on a plate, and only the ring finds it → a dark, damp foot: the lowest third of the cat and the sides of the slab down to about half their brightness, and a soft shadow under the slab.
2. [should] slab: its top is one empty even grey, with the green spot still in the middle under the breast → the moss into the corners and along the lower edge, two chipped corners, one crack.

### Lesson: 8 APPROVE
Works: upright the jar now stands free in its ring, well away from the hero's block, with nothing written across it; the sweep runs from jar to crate past the hero and is understood without a word. Effects and loot names are silent while it teaches.
1. [should] lying down, sweep (`sweep_touch_844x390`): "Hold, and sweep over the rest" lies across the hero's shins and over the golden critter beside him, and the last letters of "sweep", the word that matters, are dimmed to grey by something → in `say()` of `src/live/lesson.js` two lines ("Hold, and sweep" / "over the rest", about 165 px wide) whenever the best place still counts more than 0: then it fits between x 505 and 670, clear of hero, critter and buttons. And find what lies over the letters.
2. [should] same picture: the two rings stand 40 px apart and touch each other, two dark barrels on dark ground; the whole sweep is a stub of 40 px, and the wrist of the hand disappears under the right stick → in `start()` take for the sweep only things whose rings are at least 30 px clear of each other (distance ≥ r1 + r2 + 30).
3. [should] stroke: still a flat, even, cream bar → 2 px at its beginning, 7 px at the finger, the tail at 40% strength.

### HUD phone upright: 8 APPROVE
Works: one plate, one line, from y 438 on; in `fight_390x844` and `full_390x844` the hero is whole from hair to boots. The help line is easy to read, and the fire no longer burns in the words.
1. [should] flame under the help line (`full_390x844`): it is cut off dead straight at the lower edge of the ribbon, like a burning cube → the ribbon's lower 10 px fading out, or the flame 25% lower while the line stands.
2. [should] name on the plate (`swept_touch_390x844`): "Murderous Hangman's K…"; the name is all the plate has left to say, and there are 100 px free to its right → up to 300 px wide, then letters down to 13 px, dots only after that.
3. [should] "Madness" (`mad_390x844`) stands across head and horns of the leaping hero → 40 px higher.

### hand: 8.5, stands
Works: pale finger bones against dark red wrist and shafts, the red stone on its ring; now lighter than the stone floor, and in the critter book (`critters_390x844`) it can be read as well.
1. [should] the two shafts of the forearm are smooth brown tubes → the bone of the fingers for the upper half, blood only at the wrist and at the break.

### quorum: 8, stands
Works: it walks in the open now, whole in all three films; three heads, three pairs of eyes, a toad's body: known on the phone in both lands.
1. [should] eyes seen from behind (`film_wood`, second row of the quorum): they do not sit in the heads; beside the middle head a yellow disc hangs in the air with grass between it and the skin. Not visible at game distance, plain in the near picture → `eyes()` in `src/live/made.js`: for this one the distance from the middle from .085 to about .055, the ball from .045 to .028, sunk by half into the skull.
2. [should] they are still flat yellow discs with corners → a black slit, and the yellow down by a third, so that the ball keeps its roundness.

## Seen in passing, not asked for
**Phone lying down, `swept_touch_844x390`:** "Something answers, from the farm" runs from x 163 to 680 at the height of the buttons, straight across bag, book and anvil and the red number on the bag; three buttons cannot be read while it stands. I approved this screen in round 2 by pictures without so long a headline, and named the same place there as a [should] for "Madness". With this line it is more than that: I would not ship it → in `css/controls.css` (`.call { top: 6px; }`, lying down) the limits that `.bossed .call` already has in `css/vigil.css`: left 213 px, right 322 px, top 64 px, 18 px letters.

## What I could not judge
- The ornament from the front while it glides: `film_ruin` shows only its back, in `film_wood` it stands still. Nor whether it rocks or scrapes when it stops.
- How often the quorum, penitent and discharged still pass behind a tree: here none of them does, but that is five walks.
- The lesson with a controller, and the moment at which the hand comes down: single pictures only.
- What dims the letters of "sweep".
- Two or more things falling at once upright while the help line stands: there is one plate in each picture.
- Madness gauge, settings, fire and the other critters were not judged again.

## Afterwards

Seen: `call_long_`, `call_track_`, `call_mad_`, `sweep_touch_` and `swept_touch_844x390`, `film_eyes`, `book_sheet`, whole and in crops.

### HUD phone lying down: 8.5 APPROVE
Works: the long call stands in two even lines from x 278 to 522, 14 px clear of the bag, well clear of "Halo" and of the promise on the left; all four buttons can be read, and nothing comes near the hero. The fault named above is cured.
1. [should] `call_mad_844x390` shows "Madness" in cream black letter without its rule; the game says it in red capitals over the rule with the skull (`G.banner('Madness', RED, 1.7)`, `mad_390x844`). By the new limits it should fit, 173 of 252 px, but that is reckoned, not seen → one picture of the real one.

**quorum: 8, still stands.** The eyes are smaller and no longer catch the eye before the heads do. [should] STILL, less than before: from behind (`film_eyes`, second row) one disc hangs beside the middle head with a thin strip of grass between → 20% nearer to the middle once more, or a little lower into the skull.

**Lesson, still 8:** the rings of the sweep are far apart now, and the words keep off the hero. [should] in the new `sweep_touch_844x390` they lie over the lower right of the second ring and across the pointing finger, so that the hand is cut in two → in `say()` count the box of the hand (90 px at the finger's end) like a ring, or break the line in two and set it to the right of the ring.

Not judged: a long call with the skills by the thumb (`.thumbs`), which has limits of its own; there is no picture of it.
