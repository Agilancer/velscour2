### Velscour speaks: 8 APPROVE (the Technical Art Lead, round 2)

Works: the eye is legible at 112 px and the six moods no longer need their colour to be told apart; the three pulls and the plate that drops give the level a blow of its own; two rows, all above the hero; words read at phone size over blood, gold and fire; the end hangs together and is gone in .86 s.

The ten points of round 1:
1. Guardian, turned phone: CURED in the code (`frame()`, `may()`, `lay()`), and `speaks.js` tests both. I have run nothing and there is no picture of either.
2. Upright with a guardian: CURED, he keeps silent.
3. Streak on the notices: CURED (`landscape.jpg`). The cure made point 1 below.
4. Red ring: CURED, pale ring, dark crack.
5. How far down: CURED. The call on the notice at 390x664 is cured in the style sheet (34 px); the sheet is older.
6. Dark edge: CURED, .30 and .55, gone with the last letter.
7. Fiftieth time: CURED, short form and switch; hints are not counted. The switch made point 2 below.
8. Reds: CURED. Dread's foot has 5.8 to 1 on the fog (was 3.6); rage is now the strongest eye of the six.
9. Cost: HALF. Blur gone, work spread, sheets emptied. What a picture costs is still open, point 4 below.
10. The end over other words: CURED, "Judgement" stays readable on top.

New, worst first:
1. [should] Phone sideways, left edge: `.streak { top: 22% }` is 86 px, in every fight, not only while he speaks. The names of what has just worked (`.worked`) stand there at about 74, 92 and 109 px. With one name it just fits (`landscape.jpg`, last row); with two, as in round 1 ("Compass Rose", "Burnt Eyebrows"), the number lies on the second. By the numbers, on no picture → `css/game.css`: 26%. That is about 101 to 152 px, under two names and above three notices (155).
2. [should] "He holds his tongue": `rise()` then drops the plate as well, and the old call "Level 31" is gone from `levelUp()`. Who silences him is never told of a level in words → `rise(plate) { if (silent) return this.hud.banner(plate, '#ffe6a8', 1.4); ... }`.
3. [should] The plate, `close.png`, all six: the run of blood from the nail (`E.x + .36 * u`) goes down between "Level" and the number and touches the 3; at phone size it reads as a stroke before it, "Level |31". The number is the one fact of the moment → call this `run()` before `this.tin()`: it goes behind the plate and comes out under it as a bead.
4. [should] Cost: 45 ms a picture and 72 to 85 in the melt, at four times throttle on a software canvas with two browsers beside it, is an upper bound and no proof. If a cheap phone came near it, the game would fall to about 12 pictures a second at the end of every level → measure on one real phone. Cheap meanwhile: `d = min(d, 1.5)` on a phone (44% fewer points), strips of 2 px in `melt()` (half of up to 1,300 draws), and nothing but the eye redrawn while finished words stand still.
5. [should] Upright, the call under him stands 24 px right of his axis (`film_dread.jpg`, "Judgement"; he is at 171, it at 195) → upright: `.speaking .call { right: 48px; }`.

None of the five keeps it from 8. Points 1 to 3 are a line each: do them before it ships. What keeps it from more is the cost nobody has seen on a phone.
