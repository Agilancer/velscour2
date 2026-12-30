# Madness, round 3: the Creature Animator

| What | Round 1 | Round 2 | Round 3 | Verdict | In one line |
|---|---|---|---|---|---|
| scarab | 7 | 7.5 | 8 | APPROVE | runs straight and turns once; the trembling is gone |
| Lesson | 6.5 | 7.5 | 8 | APPROVE | the wave stays on the thing, the hand goes |
| ornament | 8 | 8 | 8.5 | APPROVE | one stone now, standing and sliding |

No [must] is left. The [should] points below hold nothing back.

Looked at: `film_ruin` and `film_wood` (scarab, ornament and hand enlarged, every picture), `lesson`, singly the three tap pictures, the three sweep pictures and two swept ones, `upright`. Marked (code): read in `vermin.js`, `lesson.js`, `beasts.js`. The count for the scarab comes from a small copy of the rules in `about()`, `update()`, `path()` and `gen.js`, outside the project, with posts strewn by chance; it is not the game.

### scarab: 8 APPROVE
Works: three feet stand while three go. In `film_ruin` the back keeps one line through six pictures and then goes round to the right in one turn; in `film_wood` it keeps its line from picture 2 to 8. No picture turns back what the one before it did.
Counted in the copy, 25 walks of 12 s for each of eight cases: rows of three and more turns to and fro were 8 to 15 in five minutes, up to eleven in a row, which is what `film_a` showed; now 0 to 3, never more than three in a row. The single swerves that are left are corners round a post, and an animal does that.
1. [should] standing feet still slip about 8 cm of a step of 37 (code) → `.40` to `.45` in `h.rotation.y`, in `scarab()` of `made.js`.

### Lesson: 8 APPROVE
Works: `tap_keys_1280x720`: wave and ring have the same middle, the arrow is already away from it. On both phones the moment of touch is right: finger down, ring shut, the wave just beginning at its tip. Crate and jar can be made out, no name lies across them any more.
1. [should] `sweep_touch_844x390`: the words run over the hero's feet and over the wisp beside him. (code) all seven places in `say()` were taken, and the hero costs least → an eighth: `[me.left - 14 - w / 2, q.y + s * .3]`, to the left of him; there it was free.
2. [should] same picture: the two rings are 38 points apart and overlap; the sweep is a twitch of the finger and does not show that one can go over many things → in `start('sweep')` go back with `false` when first and last lie less than 90 points apart.
3. [should] same picture: barrel and jar are dark on dark, because the sweep has no dusk and no light → the warm heart of `dusk()` (its first two stops) in each ring, without darkening the rest.
4. [should] (code, no picture shows it) at the end of the sweep the hand stays for .6 s and is then back at the start within one picture → in the last .25 s lift it as after the tap and let hand and line fade; it comes down again at the start.

### ornament: 8.5 APPROVE
Works: it still stands, and better than before. `film_ruin`, pictures 1 to 4: cat and slab slide over the stone and not a hair of it moves; 5 to 8: it stands in front of the hero as if it had always stood there. That is the joke, and the gallop on the plinth is gone. One pose for good is right: a stone has one.
1. [should] the pose, `film_wood`: half way down, rump in the air on a bent hind leg. (code) it is frozen .3 s after the clip begins, and `sit` is down only at .55 s, `groom` at .5, with the paw up at .85 → begin in the pose instead of on the way to it: in `pose()` play with `{ at: { sit: 1, groom: .9, about: .5 }[name], fade: .05 }`.
2. [should] the stone dust cannot be seen in any of the eight pictures after a stop, and there is none on the way → `a: .34` to `.6`, twice the size, and while it slides one puff every .1 s at the hind edge of the slab. Then one sees that it is heavy.

### Seen in passing
- **HUD, upright**: one narrow plate, and it lies under the hero; he is free from head to foot in both pictures. My point of round 2 is cured.
- **hand**: found at once now, bone on stone; from the side the fingers step one after the other.
- **quorum**: to be seen whole in all three rows; in one a thin bare stem touches its edge in the first pictures.

### Not to be judged
- The scarab in flight from the hero (5 m/s) and at the end of its time: neither film shows it. By the code the same two lines steer it.
- The hand of the lesson in motion: single pictures only; the times are read from the code.
- Whether the slab scrapes to be heard.
