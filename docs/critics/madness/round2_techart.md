# Madness, round 2: the Technical Art Lead

Judged on `tools/tests/out/crit/round2/` (22:20 to 22:23), every sheet whole and then enlarged. dE is the colour distance (Lab) between the clearer half of a critter, its outline included, and the floor round it, in the tenth picture of its row; size on the phone is that picture times 2.4.

| Item | Round 1 | Round 2 | Verdict | Phone, px | dE |
|---|---|---|---|---|---|
| starmoth | 7.5 | 8.5 | APPROVE | 106 x 65 | 43 |
| teeth | 6 | 8.5 | APPROVE | 55 x 67 | 44 |
| burglar | 6 | 8.5 | APPROVE | 41 x 43 | 37 |
| late | 7 | 8.5 | APPROVE | 89 x 36 | 35 |
| ornament | 7 | 8.5 | APPROVE | 46 x 62 | 35 |
| sunday | 6.5 | 8 | APPROVE | 26 x 53 | 55 |
| penitent | 6 | 8 | APPROVE | 46 x 72 | 31 |
| dragon | 6.5 | 8.5 | APPROVE | 53 x 62 | 43 |
| quorum | 7.5 | 7.5 | **REJECT** | 53 x 46 | 35 |
| shepherd | 7.5 | 8 | APPROVE | 82 x 38 | 31 |
| discharged | 6.5 | 8 | APPROVE | 50 x 70 | 32 |
| littleyou | 7 | 8 | APPROVE | 34 x 62 | 31 |
| imp | 7 | 8.5 | APPROVE | 43 x 79 | 50 |
| HUD phone upright | 7.5 | 7.5 | **REJECT** | | |
| HUD phone lying down | 7.5 | 8 | APPROVE | | |
| Settings and lesson | 7.5 | 7.5 | **REJECT** | | |
| Fire (button, candles, breath) | new | 8.5 | APPROVE | | |
| hand (approved in round 1) | 8 | 7 | **REJECT**, does not stand under the new grade | 34 x 60 | 34, nearly all of it the outline |
| wisp, scarab, prism, murder, HUD PC, Madness gauge, critter book | 8 to 8.5 | 8 to 8.5 | still stand | | |

### starmoth: 8.5 APPROVE
Works: night blue wings with four eyes, no neon left, and small enough that the hero stays the larger one.

### teeth: 8.5 APPROVE
Works: two rows of teeth, gum and key from above in every picture, and never its back.
1. [should] book sheet: the key is cut at the left edge of its cell → in the size table of `tools/review/vermin.js` `teeth: .62` to `.72`.

### burglar: 8.5 APPROVE
Works: ears, back and tail free, one red sack on a grey rat, and a gold coin that falls behind him and can be seen: read at once, on straw and on stone.

### late: 8.5 APPROVE
Works: one sees the floor through it, a second self trails behind, and nobody takes it for the Blown Rat any more.

### ornament: 8.5 APPROVE
Works: pale stone on a plinth; the plinth says statue before one has seen the cat.

### sunday: 8 APPROVE
Works: gold that stays gold on the back, on earth and on stone, and heaps of coins lie on its way.
1. [should] the egg itself is in none of the pictures, only its coins: I cannot judge it → film it, or let it lie 6 s instead of 4 (`lay()`).

### penitent: 8 APPROVE
Works: a dark bear with a crown of flames: in `fire_live.png` the best of all the critters.
1. [should] film_b: a lantern on its post and a stone stand before him, although he has `open: true` → see quorum: the look towards the eye ends at 2.2 m, and a post hides what lies 4 m behind it.

### dragon: 8.5 APPROVE
Works: orange red wings with a gold edge, a stream of real fire from the mouth, and the spoon in its claws can be seen.

### quorum: 7.5 REJECT
Works: gold ring and gold outline, so it is no friend of the hero's any more; many heads and yellow eyes from above.
1. [must] film_c: in all ten pictures, the phone's too, a birch trunk stands before its middle, and one sees two green rags left and right of it. It is the slowest of all (`v: .6`), so it stays there for seconds; the film tool looks up to five seconds for a clear moment and had none → `open: true` in the row `quorum` of `src/live/species.js`, and in `way()` of `src/live/vermin.js` look further towards the eye: `for (const o of [1.1, 2.2])` to `[1, 2, 3, 4]`, `hid > 1` stays. That helps bear and gun as well.
2. [should] film_d: on dark stone the body is hardly lighter than the floor (L 32 on 26) and only the outline carries it → coat `bile` in `src/live/coats.js` a third lighter on the backs of the heads.
3. [should] eyes: six flat yellow discs of one size, like lamps → half as large, with a dark slit.

### shepherd: 8 APPROVE
Works: black saddle, tan legs and muzzle: a sheepdog from above, and not the third brown dog.
1. [should] the bell hangs under the neck and cannot be found in any picture from the game's camera → at the side of the neck, `at` [.09, .02, .05], or leave it out.

### discharged: 8 APPROVE
Works: dark iron with two bright brass barrels: one light part on one dark one, and nothing stands before it.

### littleyou: 8 APPROVE
Works: larger, gold ring instead of red; the horns show in `mad_844x390.png` as soon as it has arrived.
1. [should] the pictures of Madness catch it only while it appears, black with red squares: whether it reads when finished on the red picture I cannot say → one picture two seconds later.
2. [should] close to, still the hero's full detail at a third of his size, that is grey noise → `uCoat` with .25 of one flat colour of his armour.

### imp: 8.5 APPROVE
Works: gold thief under a big red sack, clear in both lands.

### HUD phone upright: 7.5 REJECT
Works: the sticks are 9 to 10 px clear of the skills, cards and hint no longer touch, and the orbs stay as good as they were: small, digits 12 px high.
1. [must] hint and burning button: `swept_touch_390x844.png`, the flame burns over the ribbon and has eaten a letter ("sometimes som thing with legs"); in `full_390x844.png` two words are red with smoke → the ribbon lies above the fire, as it already does lying down: `.sticks .vhint { z-index: 3 }` in `css/controls.css` (`.madb` has 2, `.mid` 1).
2. [must] cards over the hero: in all three pictures with a hint (`fight_`, `full_`, `swept_`) two cards lie across him, once over his face and once through his middle. The 88 px that keep the cards off the hint push the upper one onto him; I asked for that room myself in round 1 → as long as a hint stands, only the newest card: upright `.sticks:has(.vhint span) .got:nth-last-child(n + 2) { display: none }`. The lower one touches his boots at most.
3. [should] STILL: the tower in the middle, its top edge at y 540: gauge, great skill, two rows of skills → as in round 1, no reason to wait.

### HUD phone lying down: 8 APPROVE
Works: hero and horns are free at the moment of Madness, the word stands between blessings and bag with 8 px to spare. The story line of round 1 is in no picture; by the CSS it now ends 27 px before the gauge, and I believe that.
1. [should] skills by the thumb: "Madness" is written over the blessing "Haste" (`thumbs_844x390.png`) → `.thumbs:has(.call > *) .buffs { opacity: .12 }`.
2. [should] STILL: the first skill cuts the right horn of life and the last one the left wing of mana → `.mid { margin: 0 calc(var(--orb) * -.06) }` where the orb is 1.5 u.

### Settings and lesson: 7.5 REJECT
Works: Settings are 44 px and clear. The lesson is a different one: a hand of bones, no fight, no loot, words clear of every button.
1. [must] lesson upright, `tap_touch_390x844.png`: the orange "Shieldmate" is written straight through the ring and over the barrel in it, so the word reads as the name of what one should tap → `.worked` and `.buffs` into the list of `.teaching ... { visibility: hidden }` in the CSS, and in `spot()` of `src/live/lesson.js` no place whose ring touches one of `this.iron` (`.tl` is already in it) instead of only `Y < innerHeight * .17`.
2. [must] sweep with the mouse, `sweep_keys_1280x720.png`: the first ring (x 359, y 155) stands round bare earth, there is nothing in it → in `start()` the sweep has to pass the same test as the tap: `this.plain(p) && q.r >= (innerHeight < 520 ? 19 : 25)`; today only `k === 'sweep' ||` lets everything through.
3. [should] sweep lying down: the line runs 390 px across the whole picture and through the hero → take only things within 240 px of the first one and on its side of the hero.

### Fire: 8.5 APPROVE
Works: yes, it reads as real fire on a phone. Button: tongues that part and close again, nearly white at the root, orange, dark red at the tip, embers that fly further and smoke above; while Madness runs it burns lower and the digits stay clean. Candles: eight to ten separate pointed flames, a warm spot on the fur under them, embers above. Breath: a jet that opens, with a bright mouth and smoke at its end.
What it costs, from the code, for no picture shows it: the button some 55 flames, 14 embers and 10 clouds, so about 80 small pictures a frame on a canvas of 260 x 334, and that for as long as the button is full, which may be minutes, because Auto never presses it. The candles one draw call for at most 48 flames, some 22 particles a second for each animal and one lamp; the breath some 65 particles every 1.7 s. Nothing here frightens me, but nobody has measured it: `node tools/tests/perf.js class=paladin q=low`, gauge full against gauge empty, belongs on record before it ships.
1. [should] `src/ui/fire.js`: it burns at full rate at every quality → with "Fast" or "Spares the battery" half the births (104 to 52, `s` times 1.25) and one step every second picture.
2. [should] the sprites are cut on canvases with `willReadFrequently: true`, which live in the processor's memory → after cutting turn each into an `ImageBitmap`, so that it is sent to the graphics chip once.
3. [should] candles, close to: every flame is one even cream drop → the uppermost third to orange [1, .55, .15], the foot at the wick darker.
4. [should] breath, last third: five or six separate orange balls with gaps → `due += dt * 130` to 190 and `s1` of the second kind .18 to .30 up to .24 to .38.
The wick rat stands behind the hero in all four pictures: one sees two flames and no rat, so I do not judge it.

## Does what I had approved still stand under the darker grade?

### hand: 7 REJECT (was 8)
Works: the form is still right, five fingers, a torn wrist, a red stone.
1. [must] the bones are gone: bone white in round 1, now nearly black on dark slate (L 34 with its outline on a floor of 31), and in the phone's picture a black scribble in a gold ring with one red dot. In the book it is as dark → in `hand()` of `src/live/made.js` `EARTH` [.030, .020, .013] to [.13, .085, .045], in `old` `BONE.map((v) => v * n * .74)` to `* 1.25` and `smooth((d - .55) / 1.3)` to `smooth((d - .2) / .9)`. Goal: the shafts at L 55 or more, dark only in the joints and at the torn end.

### The others
- wisp 8.5, prism 8.5: stand, and are better for it: gold here, six clear colours there.
- scarab 8.5: stands; gold and turquoise are the most beautiful thing on grey stone.
- murder 8: stands; black birds on dark earth are carried by their pale edge alone, do not take that away.
- HUD PC 8.5: stands. [should] STILL: the card "Rosary Bead of Somebody Kind" has an empty black square where its picture belongs.
- Madness gauge 8.5: stands; the ring is molten now and no flat colour, the skull can be read.
- Critter book 8: stands; what is not yet caught is one even shape now. [should] Cinder Rat, Mourning Bird, Murder, Burglar and Discharged are black on black → twice the cold lamp (`p: 14` to 28) in `tools/review/vermin.js` for these five.

## Across all of them
1. The slow ones hide. → `way()` looks 4 m towards the eye, not 2.2 (quorum, penitent, discharged).
2. Two things are written on one spot whenever three come together: hint and fire, card and hero, "Shieldmate" and the ring, "Madness" and "Haste". → Whatever is newest or being taught has the place to itself; the others go for these seconds.
3. The new grade swallows whatever was already dark (I have no figure for how much, the pictures of round 1 show another floor): hand, ravens and hydra feel it. → No coat under .10 in its lighter colour unless it has a bright second part, as the gun has.
4. One gold for "tap me" on all of them works: ring, outline and dark spot under the feet have lifted every critter to dE 30 and more. Keep it.
