# Madness, round 3: the Technical Art Lead

Only what I had rejected in round 2, judged on `tools/tests/out/crit/round3/` (01:19 to 01:22), every picture whole and then enlarged. dE as before: the clearer half of a critter, its outline included, against the floor round it, in the tenth picture of its row.

| Item | Round 2 | Round 3 | Verdict | dE |
|---|---|---|---|---|
| quorum | 7.5 | 8.5 | APPROVE | 34 to 40 |
| hand | 7 | 8 | APPROVE | 34 |
| HUD phone upright | 7.5 | 8 | APPROVE | |
| Lesson, with Settings | 7.5 | 8 | APPROVE | |
| HUD phone lying down (approved in round 2) | 8 | 7.5 | **REJECT**, I take my approval back, see below | |

### quorum: 8.5 APPROVE
Works: in all three rows it stands free, with body, heads and feet to be seen; on straw a light green nobody else on the floor has.
1. [should] second row in the wood: a thin branch crosses its left edge in the first pictures. That is within what a wood may do.
2. [should] STILL: the eyes are six flat yellow discs of one size; at a distance they are what one sees, close to they are lamps → half as large, with a dark slit.
3. [should] on dark stone the body stays dark (clear half L 39 on a floor of 32), and the eyes and the outline carry it → `bile` a third lighter on the heads.

### hand: 8 APPROVE
Works: bone again. The shafts are light grey against brown stone (brightest tenth L 71 on a floor of 41), joints and torn wrist stay dark, and the red stone sits on a finger: a hand at once, from near and from the play camera.
1. [should] the critter book still shows the black hand of round 2 (`critters_390x844.png`) → make `assets/ui/vermin.webp` anew, with twice the cold lamp for the dark ones, as said in round 2.
2. [should] filmed in the ruin only; on straw I have not seen the new colour. By the figures it should stand out more there, not less.

### HUD phone upright: 8 APPROVE
Works: one narrow plate at the hero's boots, he himself free from head to foot in all three pictures with a hint; every letter of the hint is clean, and the flame goes behind the ribbon.
1. [should] `swept_touch_390x844.png`: the plate cuts the name, "Murderous Hangman's K..." → while a hint stands `font-size: 13px` for the name and `max-width: 68vw`.
2. [should] `mad_390x844.png`: "Madness" and its ornament lie across the horns, which are the very thing that has just grown. In round 2 they were free; it depends on where the hero stands → upright this one call to `top: 14%`, without the ornament.
3. [should] STILL: the tower in the middle, its top edge at y 540.

### Lesson, with Settings: 8 APPROVE
Works: a ring round something in every one of the six pictures: jar, crate, barrel, and each can be recognised; no other word over the ring; the wave stays where the finger was. Upright it is a model of one.
1. [should] sweep lying down, the weakest of the six: the words lie across the hero's shins and over a wisp, and end 4 px before the ring → one more place in the list of `say()` in `src/live/lesson.js`, before `[mid, me.top - 10]`: `[Math.max(w / 2 + 6, A.x), me.top - 10]`, that is over the hero's head and centred on him. In this picture it would be free of everything.
2. [should] the same picture: the smoke of the burning Madness button lies over the word "sweep" and turns three letters grey; upright it does so to the "o" of "over" → `.teaching .madb .fire { opacity: .25 }`.
3. [should] the same picture: the two rings overlap, the line between them is 40 px long and the hand grows out of the strike stick; that is a tap, not a sweep → in `start('sweep')` the first and the last thing at least 110 px apart, or wait for a better place.

### HUD phone lying down: 7.5 REJECT
My own mistake of round 2: `swept_touch_844x390.png` lay in that folder as well, and I judged this layout by the short call "Madness" alone.
1. [must] any longer call covers the buttons: "Something answers, from the farm" runs from x 164 to 680 at the top edge, right across bag, book and nail: the words can still be read, the three signs and the red number under them cannot, for 2.6 s. Words on a button were a [must] in round 1, and there they only touched it. The room between the blessings and the bag is some 260 px, the line needs 515 → in the landscape block of `css/controls.css` (`max-height: 520px`), beside `.call { top: 6px; }`: `.sticks:not(.thumbs) .call { left: calc(274px + var(--sl)); right: calc(318px + var(--sr)); padding: 0; font-size: 22px; text-wrap: balance; }`. It then stands in two lines of about 215 px, and "Madness" in one of 175. The rule `#ui:has(.track:not([hidden])) .call` (right 116 px) is stronger and, by its numbers, does the same harm: same `right` there, or below the buttons, `top: 58px`.

## What I could not judge
- The hand on straw, and in the book with its new colour.
- The count "4 of 8 walks before" for the slow ones: I see six rows (quorum three times, bear, gun, hand) with nothing before them but one thin branch, no more than that.
- A long call lying down together with a promise on the left edge: no picture; what I say of it is read from the CSS.
- The cost of the fire: being measured, not looked at here.

## Across all of them
1. What was asked for has been done, and at the root: the slow ones look for a clear way, the lesson asks what is under its ring.
2. One thing is left that all large words share: they are placed as if they were short. → Judge every call with the longest line it may ever carry, at 844x390.

## Afterwards

Judged on `call_long_`, `call_track_`, `call_mad_`, `sweep_touch_` and `swept_touch_844x390.png`, `call_long_390x844.png` and `book_sheet.png` (01:26 to 01:27).

### HUD phone lying down: 8 APPROVE
Works: the long call stands in two lines between the hero's block and the bag, 15 px clear of the button, with and without a promise on the left; no sign and no number is covered any more, and the hero is free below it.
1. [should] read from the CSS, not seen in a picture: the new rule `#ui.sticks:not(.thumbs) .call` is stronger than two older ones and overrules them. `.asking .call` in `css/vigil.css` puts the call beside a question (left 455 px at 844); now it begins at 274, while the question reaches to 404, at `top: 30%`. `.bossed .call` loses its 18 px and 57 px of its width → `#ui.sticks:not(.thumbs):not(.asking):not(.bossed) .call`, and one picture of a call while a question stands.
2. [should] also from the CSS only: whoever plays "With a tap" has no `.sticks`, so there the long call still runs over bag, book and nail → the same place without `.sticks` in the selector.
3. [should] `call_mad_844x390.png` shows "Madness" in white Gothic letters, the game writes it red in Cinzel (`mad_844x390.png`): that is another call. By the numbers the real one is smaller and fits.

### What else I saw in these pictures
- Lesson, sweep lying down: long and clear now, and the smoke is gone. [should] but the place over the hero's head, which I proposed myself, puts the words over the right edge of the first ring and over the bone finger that points → in `say()` that place begins right of every ring in its band: `X = Math.max(A.x, ...L.filter((o) => o.y + o.r > me.top - 30 && o.y - o.r < me.top).map((o) => o.x + o.r + 34 + w / 2))`. It stays 8 APPROVE.
- Critter book: the hand is bone, the burglar's rat can be made out. [should] the moth has lost its wings, only four eyes hang in the dark → photograph it from above, as it was.
- The cost of the fire (0.15 ms of script a picture on a desktop, 79 small pictures) agrees with my count of 80. That is no reason for concern; on a phone it is still not measured.
