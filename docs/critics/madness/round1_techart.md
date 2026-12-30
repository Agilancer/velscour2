# Madness, round 1: the Technical Art Lead

Judged on the sheets of 21:23 to 21:26. The single phone pictures in `after/` were shot again at 21:30 while I was looking; where the newer one says something else, that is written down.
Sizes at phone scale are reckoned from the hero: 43 px tall in the tenth picture of a crossing, about 105 px on the real 390x844 picture, so 2.4 times. dE is the colour distance (Lab) between the clearer half of a critter and the floor round it, in that tenth picture.

**What covers the picture** (frames by their own transparency, in per cent of the screen)

| | Orb, box / glass | Orbs | Orbs with their black shadow | Orbs, skills, sticks, flask, Auto, gauge |
|---|---|---|---|---|
| Upright, before | 122 / 90 px | 5.2 | 8.1 | 20.7 |
| Upright, after | 82 / 61 px | 2.4 | 3.7 | 18.8 (without sticks 12.6) |
| Lying down with sticks, before (from the old CSS; the "before" on the sheet is the keyboard layout with orbs of 123 px) | 91 / 67 px | 2.9 | 4.5 | 14.9 |
| Lying down with sticks, after | 67 / 49 px | 1.5 | 2.4 | 14.1 |
| PC, before and after | 169 / 125 px | 3.6 | 5.5 | 8.4, now 8.9 |

**The orbs, plainly: small enough now, and still readable. Not smaller.** The digits stand 12 px high upright and 10 px lying down; one step further and they fall under what a thumb-length away can be read. What still covers the picture upright is no longer the orbs but the tower in the middle.

### HUD phone upright: 7.5 REJECT
Works: the orbs lost more than half their area, the digits none of their height, and the floor shows again on both sides of the skills.
1. [must] strike stick and skill 3, walking stick and skill 1: the sticks came down 40 px with the orbs, and the bronze ring now touches the upper outer corner of the skill (gap 0 to 2 px on the crop, it was 17 px before; the house rule is 8). By the CSS the invisible zone `.strike s { inset: -14px }` reaches about 24 px into skill 3 → upright `.stick { bottom: calc(var(--orb) + 31px + var(--sb)) }`, `.walk { left: 2px }`, `.strike { right: 2px }`, `.strike s { inset: -14px -14px 0 0 }`. Flask and Auto keep 12 px.
2. [must] loot card over the hint: the ribbon "Left thumb walks" lies on the lower iron of the card, and in the picture of 21:30 cuts "Chipped shard, for a wound" through its feet → the 72 px that stand in `.sticks:has(.vhint span) .feed` since 21:31 give 14 px of air; show a picture with a card of three lines to prove it.
3. [should] the tower in the middle: its top edge was at y 551 (Auto) and is now at y 543 (gauge), so the height covered in the middle has not shrunk by a pixel → flask to the left edge above the walking stick (`left: 7px`), the gauge to the flask's old place (`left: calc(50% - var(--u) * 1.34 - 27px); bottom: calc(var(--u) * 3.66 + 7px)`): the middle is then free down to the nail of the great skill, y 606.
4. [should] loot card, picture of "Tooth of the Second Choir" and "Knucklebone of a Good Dog": an empty black square of 28 px where the thing should be → give these pieces their picture or the line icon of their kind.

### HUD phone lying down: 7.5 REJECT
Works: the best of the three: the bottom row is one low band, the middle of the picture is free, skills by the thumb are a clean ring.
1. [must] skills by the thumb, the story line ("A note pricks your thumb"): the Madness gauge with its glow stands on the last word, and the ribbon runs under the flask → in `.thumbs` end the ribbon before the gauge: `left: calc(92px + var(--sl)); right: calc(280px + var(--sr))` (472 px of room, the line needs 430).
2. [should] the call "Madness": at 17 % it lies on the hero's head in all the new pictures and hides the horns at the very moment they grow → for this one call on screens under 520 px of height `top: 6px` and no ornament under it; between the blessings and the first button 245 px are free, the word needs 215.
3. [should] both orbs: the first skill cuts off the right horn of life, the last one the left wing of mana, 10 of 67 px. `.mid { margin: 0 calc(var(--u) * -.22) }` was made for larger orbs → `calc(var(--orb) * -.06)` where the orb is 1.5 u.
4. [should] loot card and hint in one line, "Stout Whale Jaw Crown Left thumb walks", read as one sentence with 5 px between; in the pictures of 21:30 the cards stand higher and it is gone → keep it so.

### HUD PC: 8.5 APPROVE
Works: untouched where nobody complained; the gauge has its key and its place over skill 6, and the band stays under 9 % of the picture.
1. [should] gauge and mana orb: the iron ring touches the tips of the wing and the glow lies on the feathers → `.madb { right: calc(var(--u) * .24) }` instead of .06.
2. [should] hint "Something gilded, and it will not stay": in Madness it lies across the hero's arm while he runs through the lower third → one second after a call begins, no hint; or 1 u lower.

### Madness gauge: 8 APPROVE
Works: empty, filling, full and running out are four different pictures at 54 px; the digits are 14 px high and white on black; pink red #ff2a52 is nobody else's colour in the band.
1. [should] while it runs: the digits stand on horns and skull, and the skull looks like dirt under the number → `.madb.on i { opacity: .22 }`.
2. [should] while it fills: the skull is a dark grey smudge on black at phone size, and it hangs below the middle with its horns cut by the ring → `brightness(.72)` to `1.15`, picture at 82 % of the disc and 6 % higher.
3. [should] the red ring is one flat colour beside sculpted iron → an inner shadow over it (`inset 0 2px 3px rgba(255,190,200,.5), inset 0 -3px 4px rgba(60,0,12,.7)`).
4. [should] lying down it measures 43.6 px → `--m: max(44px, calc(var(--u) * .98))`.
On the red picture: it hides nothing by itself. By its gradient the tint is under a fifth at the sides, at the height where one fights, and two thirds only in the corners, over the hero's name and under the controls. What does go wrong is a red ring on red blood: see Little You.

### Critter book: 8 APPROVE
Works: name, how many, what it is worth, the joke, in that order; and since 21:30 those one has stand first (on the sheet of 21:26 the page opened with five times "Not yet seen").
1. [should] the pictures: each stands in a blue-black square on a warm brown card, and one sees the square before the animal → `.beast .ic { mix-blend-mode: screen; filter: brightness(1.35) }`.
2. [should] Small Dragon, Rat Burglar, A Murder: black on black; the brightest 2 % of the dragon's picture reach 53 of 255, a third of the Hand's 158 → photograph the dark coats with twice the rim light, and the Murder from above (it is a bird's nest from the side, five birds from above).
3. [should] not yet seen: some are white, others three hairs of an outline (Cinder Rat, Not a Rabbit, Nine) → one flat shape in one grey for all, #4a3a2c, made from the mask and not from the photograph.
4. [should] Golden Scarab: legs cut at both edges of its cell, the key of the Teeth at the left one → 12 % further away for the ones made in code.

### Settings and lesson: 7.5 REJECT
Works: Settings are clear and calm at all three sizes; upright the lesson is a model of one: ring, finger, four words, a jar.
1. [must] lesson, phone lying down: "Tap it. It breaks" touches the button with the sun (0 to 2 px) → keep the words 12 px clear of every button: turn them to the left side of the ring when it is within 130 px of one.
2. [must] lesson, the same picture: it teaches in the thick of a fight, between three names of loot, two cards and two spells, and what stands in the ring is a dark slat on red: nothing one would call breakable → begin only with no enemy awake within 9 m and no loot name on the glass, and only on a jar, crate or barrel that is whole and at least 40 px tall.
3. [should] lesson upright: the words lie across the hero's chest → under the finger when the hero stands within 1.5 m behind the thing.
4. [should] Settings on phones: the choices are 42 px high, two short of a thumb → `min-height: 44px`.

### wisp: 8.5 APPROVE
Works: gold ring, white heart, red arrow: read at once, about 65 px on the phone, dE 35; it glows and does not blow out.
1. [should] heart: one flat cream disc from near by → PALE [5, 4.1, 2.2] to [3.4, 2.3, .9] and the upper third only.
2. [should] beside the Paladin its ring and the sun on his back are the same gold wheel → tail of flame twice as long (`-i * (.8 + 2.3 * v)` to `-i * (1.6 + 3.6 * v)`), so that it has a front and a back.

### starmoth: 7.5 REJECT
Works: the most legible of all (dE 47); eyes on the wings, feelers, fur, a real wing beat.
1. [must] size: 2 m from tip to tip, more than the hero is tall; twice in eight pictures it covers him → `size` 1.65 to 1.25 (1.5 m, still 80 px on the phone).
2. [must] light: a white-blue neon line round every wing and a body burnt to flat white make it a sticker on a painted floor → in `sky()` the shining edge `lineWidth` 1.3 to .5 and `#5f96ff` to `#34509c`, `emissiveIntensity` 1.5 to .8, painted edge `#e8efff` to `#8fa6d8`, FUR [.42, .46, .66] to [.17, .19, .30].
3. [should] the arrow stands in the middle of the wing → 0.35 m higher.

### scarab: 8 APPROVE
Works: gold beetle, turquoise inlay, six legs that walk three and three; turquoise carries it on a straw floor.
1. [should] size: 1.45 m long without its legs, larger than the barrels beside it → `size` 1.65 to 1.3.
2. [should] eyes: two flat yellow lamps → FIRE there times .5, radius .8 to .6.

### prism: 8 APPROVE
Works: the wisp's shape in pink and blue, never taken for it: gold there, violet here (dE 42).
1. [should] from the game's distance only pink is left of the six colours → heart in six clear fields without mixing in the glass (glass `v * .16` to `.05`), motes 1.0 to 1.6.

### teeth: 6 REJECT
Works: from the side the best joke of the new ones; wet gums, one missing tooth, the key turns.
1. [must] from the game's camera there are no teeth: six of eight pictures and the phone's show a red round cushion with a gold key, because the gum's roof lies over everything → take out the half sphere at y 9.3, leave the arch; open the mouth further at rest (`top.rotation.z` from `.08 + .62 * bite` to `.70 + .45 * bite`), teeth 1.5 times as long, so that two rows show from above.
2. [must] it runs with its back to us → turn the body so that the mouth never points more than 70 degrees away from the camera, and let it hop sideways where the way leads up the picture: a toy may.
3. [should] a red outline is the outline of an enemy → see the end.

### hand: 8 APPROVE
Works: a hand of bones with a ring, read in a quarter of a second at any distance (dE 30, about 100 px).
1. [should] bones: smooth, one tone, like balloons tied together → in `col` .82 + .18 to .62 + .38, and OLD in every joint.
2. [should] size: 1.4 m, as tall as the hero in the phone's picture → `size` 1.65 to 1.35.
3. [should] red outline → see the end.

### burglar: 6 REJECT
Works: sacks on a rat is the right idea, and from the side it reads.
1. [must] from above the sacks lie over head and back: what crosses is a bunch of three brown nuts → sacks `size` .105 to .075, `at` [0, .018, -.055], so that head, ears and shoulders are free.
2. [must] sacks and straw have one colour (dE 16.5) and the whole is about 30 px → `size` 2.16 to 2.8, sacks in old red linen [.30, .05, .03], and gold coins that fall behind it, one each .4 s.

### late: 7 REJECT
Works: cold blue on a warm floor, found at once although it is only 43 px.
1. [must] it is the Blown Rat again: same body, both blue, both with the cold outline (`glass` .30/.62/.84 against `late` .40/.66/.70); nobody tells them apart in play → turn it on its back, legs up, gliding .25 m over the floor (roll 180 degrees), coat to grey white [.72, .78, .74] with hollows [.10, .12, .11], glow white instead of cold.
2. [must] a ghost one cannot see through: it is as solid as any rat in all eight pictures → opacity .5, brighter at the rim than in the middle.

### murder: 8 APPROVE
Works: five birds in a ring is a shape nothing else in the game has; violet edge on black.
1. [should] higher up the haze turns the black birds brown and thin → half the haze on them, or `pitch` to [.012, .011, .016].
2. [should] ring: about 220 of 390 px on the phone, and at the upper left two birds share a wing → `size` 1.56 to 1.3, `wide` 1.15 to 1.25.

### ornament: 7 REJECT
Works: it stands stock-still while everything runs; the white edge helps.
1. [must] not a statue but a grey dog with a spotted coat: `marble` puts near-black blots [.12, .125, .11] on it → `c2` [.36, .36, .33], `k2` .8 to .35, roughness .62 to .45; and under its feet a plinth of the same stone, .55 x .14 x .32 m. The plinth is what says garden.
2. [should] dE 20.6 at 53 px → `size` 1.44 to 1.7.

### sunday: 6.5 REJECT
Works: from the side a fine gold hare.
1. [must] on the phone a yellow comma of 24 x 38 px on straw → `size` 1.89 to 2.6.
2. [must] gold that is not gold: `metal: 1` mirrors the haze, so the back, which is what we see, is grey with a white rim and only legs and ears are yellow → a coat of its own: `c` [1.15, .60, .10], `metal` .55, `rough` .36.
3. [must] "It lays gold": in none of the ten pictures is any on the floor → one egg of .12 m at every second hop, shining, gone after 4 s. The trail is also what leads the eye to it.

### penitent: 6 REJECT
Works: the bear with candles on his back, as a studio picture.
1. [must] both films: he walks behind a tree and stays there → ways of `stroll` and `cross` keep 1.5 m from everything taller than 1 m on the camera's side, or the tree fades for him as it does for the hero.
2. [must] no flame anywhere: the candles are crumbs of the floor's colour on fur of the floor's colour → candles `size` .30 to .45 and .38 to .60, a flame of .07 m on each as on the Wick Rat, a warm light of 1.6 m round him, coat `soot` so that the light has something to stand on.

### dragon: 6.5 REJECT
Works: a wing beat with weight.
1. [must] a dark red twig with a red edge over dark red blood: on the phone it is taken for a piece of somebody (dE 21) → wings lit from behind: `c` [.34, .07, .03] and [.55, .12, .02] shining through the skin; a puff of fire from the mouth every 1.2 s.
2. [must] size: some 65 px from wing tip to tail, and nothing in it thicker than a twig → `size` .34 to .50.
3. [should] the one spoon it hoards is not to be seen → in its claws, .25 m, silver.

### quorum: 7.5 REJECT
Works: many heads from above, a green nobody else on the floor has (dE 30).
1. [must] green light and green outline are the hero's and his allies' ("You and your allies are green", Settings): in the phone's picture the two green shapes belong together, and nobody taps a friend → outline gold; the poison only on the floor.
2. [should] back: streaks without form → `bile` hollows darker, [.05, .02, .03], `k2` .9, throats pale [.5, .55, .3].

### shepherd: 7.5 REJECT
Works: he turns and drives like a sheepdog, and never looks like a foe.
1. [must] brown on brown, dL .8, dE 18: from above a dark bow without head or legs → floor light and edge as at the end; saddle darker [.02, .018, .02], legs and muzzle lighter [.55, .33, .14], so that he has his two colours at 65 px.
2. [should] beside hound and terrier he is the third brown dog → a brass bell of .12 m at the neck that catches light.

### discharged: 6.5 REJECT
Works: a gun on four legs that marches: a clear shape in the studio.
1. [must] brass scribble on straw (dE 16, the lowest of all), about 50 px → `size` .42 to .60; body and legs in dark iron [.05, .045, .05], brass only on the barrels: one light part on one dark one.
2. [must] half of the first film behind branches and a lantern → as the bear's way.
3. [should] "It still goes off" → a flash at the muzzle each 1.5 s; it is also the sign to look.

### littleyou: 7 REJECT
Works: shield, cloak and helmet of one's own hero in small, and he runs like him.
1. [must] about 43 x 58 px of the hero's full detail, noise with a red edge in a red picture (dE 19) → `size` .36 to .50 and, on his head, the hero's own horns at the hero's scale: they make him mad, and they make him legible.
2. [must] the ring round the small red figure in all pictures of Madness (I take it for his) is the red ring that everywhere else means "run", and on blood it drowns besides → gold white, as for every critter.

### imp: 7 REJECT
Works: gold kobold under a load of sacks, a good thief's shape in the studio.
1. [must] not in any of the three films: seen in the studio only, so nobody can say that it reads → film it.
2. [must] the same gold as Back by Sunday, `metal: 1`, which goes grey on the back under this haze → the same new coat; sacks in old red linen like the Burglar's, one of them open and shining.

## Across all of them
1. The outline and the ring speak the wrong language. Settings say red is an enemy and green a friend, the floor says a red ring means run; critters take theirs from their element, so Teeth, Hand and Little You are enemies and the Quorum a friend. → One colour for "tap me" on all 42: gold white #ffd98a, outline 2 px, ring on the floor .5 m wide with a slow pulse; the element only as a tint of the light.
2. Animals in new coats drown in the straw (dE 16 to 23), those made in code do not (26 to 47). → Under every critter a pool of light of .8 m, and a dark contact shadow inside it; the test before the next round is dE 25 in the phone's picture.
3. Size is the wrong way round: moth 2 m, scarab 1.5 m, hand 1.4 m, and rat, hare and gun 25 to 50 px on the phone. → All between .9 and 1.4 m, that is 50 to 75 px.
4. They were made from the side and are seen from above: teeth without teeth, sacks over the rat, the dog without legs. → Judge each one in the studio from the game's camera before it is painted.
5. `metal: 1` mirrors the haze and loses its colour on the back, the only side one sees. → Gold and brass on small things at .5 to .6.
