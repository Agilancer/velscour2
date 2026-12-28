# Velscour speaks, round 2: the Creature Animator

### velscour_speaks: 8 APPROVE

Judged from the films of `court2` (11:30) and from the curves of `src/ui/velscour.js` (saved 11:32, so a little newer than the pictures), run at 60 pictures a second. Not seen moving. Pixels are for portrait, one unit = 52 px.

Works: six performances instead of one with six colours. The order beat, words, reaction carries the joke; the mock roll, the dread's slow blink and the sulk's second peek now happen when somebody is looking. The three pulls (dread .14, slip, .33, slip, .78) read as work, and each mood leaves in its own way.

What became of round 1:

1. Landing: **cured**. Fastest in the last picture before .16, dead stop, 11% squash, one rebound, at rest by .30, on the thud. A rest is left, see 2.
2. Nails and pulls: **cured**. Heads travel 30 cell px instead of 8; pulls unequal, with slip, draw-in and kick; times per mood.
3. Acting while one reads, dead time: **cured**. Rage stands .6 s at the end instead of 3.2, and trembles; dread and mock .9 s, which is a stare and may be one.
4. Cheer: **cured**. Jumps of up to 13 px, uneven holds, hop with a squash.
5. Eyeball: **cured**. No black hole at any look aside; the iris narrows.
6. Leaving: **cured** for lids, crown and blood. The call is not, see 3.
7. Rage's words: **cured**. Whole words, ease-in, gaps hold.
8. Lids: **cured**. Blended, no steps.

What is wrong now:

1. [should] **The rip is thrown away.** The lids are fully open at P + .07 (P = third pull), but the crown shrinks from 1.47 to 1.0 between P + .03 and P + .13. The torn eye is seen large for one or two pictures; in dread, mock, unhinged and sulk no picture shows it: first large and nearly shut, then small and open. The overshoot is lost too: the curve wants 1.06, `cl(open)` cuts it at 1. → Hold the open eye large: `SEAT = .34`, `seat = ss(P + .20, P + SEAT, t)`; clamp with `cl(open, 0, 1.06) * lid`. Take the .2 s back from the hold in dread and mock (1.35 to 1.15).
2. [should] **It is stamped on, it does not fall.** The middle of the crown sinks only 8 px (19 to 27), because the term for its size eats the 46; the lower edge even rises by 36 px while it lands. The ten flakes of rust cannot be seen in any of the five films enlarged for it (all but unhinged, .22 and .32 s): .8 to 2.2 px, dark brown on dark. → Start at scale 1.85 and `-84 * (1 - land)`: the lower edge then drops 44 px. `up` in `lay` from 44 to 90, or the top is cut off. Flakes 2 to 4.5 px, half of them `#b9804a`.
3. [should] STILL **The blood runs through "JUDGEMENT"** (dread, mock and cheer at end.20 and end.32, landscape, desktop); in cheer the drips cross it before the end. → `--under` 44 px lower, and hide `.call` while `.spoken` stands.
4. [should] **The sulk's tear blinks out.** It is drawn only while `op > .1`. In the blink before the second peek the lids are at .08: it is gone from 5.10 to 5.22 s, half way down, and comes back (short form: 4.27 to 4.35). When the lids slam it vanishes in one picture, trail and all. → Drop the condition; on leaving fade it with `1 - ss(.10, .32, q)`, like the run from the nail.
5. [should] The unhinged pupil changes from pointed to oval in one picture whenever it passes .11, four times in 1.3 s. → One shape for all widths: blend the ends from pointed to round between .08 and .14.
6. [should] The plate stands still while rage shakes the crown by 2 px and cheer hops 5. It hangs from it. → Give it half of the crown's x and y, .05 s late.

None of these keeps it from the game. The first is worth doing before anything else: it is the picture people will remember.

## Across all of them

1. The entrance is still the same fall in all six moods until the first pull at about .3 s; only then do they part. Acceptable, it is his signature.
2. What hangs from the crown (plate, tear, run of blood) does not yet belong to it: it neither follows its shaking nor shares its leaving.
