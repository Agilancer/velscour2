# The veil, round 3: the interface designer

Judged from the pictures in `court3` and by reading the code. Nothing was run; *(read)* means found in the code and not reproduced. Tests were not repeated.
Outlines stay off until the player switches them on: the owner's rule, and so it stands in the code.

| Part | Round 1 | Round 2 | Round 3 | Verdict |
|---|---|---|---|---|
| Lock | 7 | 7.5 | 8.5 | APPROVE |
| Tapping and outline | 7 | 7.5 | 8 | APPROVE |
| Fading (not asked for, see below) | 7 | 8.5 | one new must | approval waits for it |

## Lock: 8.5, APPROVE

**Cured.** `.play[hidden] ~ .lock { display: none; }` takes the lock out of the hall of heroes, and `tools/tests/veil.js` checks it. I read the rule and the check; there is no picture of the hall.

- should: a controller can unlock but not lock. Still open, and known.

## Tapping and outline: 8, APPROVE

**Cured.** The line is twice as thick and it shows: jars, crate, candles and bone heap stand out at once at 390x844, 844x390 and 1280x720. On "Full" it is smooth round the jars, with the dark hair outside. In none of the three pictures of a thing that has burst is a neighbour's line cut. The line on a slope and the enemy beside a critter rest on tests I did not repeat.

- should: **a critter's line comes before the critter** *(read, and seen)*. In `line_low_critter_390x844` the ice line runs round an empty shape. `vermin.outlines` uses `o.add(...)`, while everybody else goes through `o.body(...)`, which leaves out whoever is still dissolved (`uGone` .95 and more) but would let .9 pass, and .9 is where a critter begins. Draw its line only from about half visible.
- should: **no picture shows a critter one can see with its line.** In `line_high_critter_1280x720` there is a ring on the floor and neither critter nor line. The picture is taken .02 s after the critter is called, so this proves no fault on "Full", but nothing else either. Wait half a second and take it again before this is called seen (rule 9).
- should: on "Fast" the line still has plain steps round candles and bones. Acceptable there.

## Fading: one new fault, made by a cure of this round

- **must: near a jar or a critter the thumb is swallowed again** *(read)*. So that a heartbeat is not counted twice, `touch()` now skips the whole hand-over when the waking touch has caught anything (`!veil.had`). But `had` is also true for a jar within 42 px or a critter within 62 px. A thumb put on the walking stick beside one breaks the jar and then gets no stick, however long it pushes, and a pinch that begins there does not zoom. Rule 7. Fix: always set `F` and `late`; remember only that the beat has been taken, and pass over that one call of `beatOf.tap()` in `hands.down`. Add to the test: a jar under the stick's place, touch, push 20 px, he walks.
- Seen in the code and good: with "With a tap" a finger that stays now leads him and he stops when it goes; near death only the red orb returns.

## Settings

Approved in round 2. Still open: a button that puts all eleven back (should).
