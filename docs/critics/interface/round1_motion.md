# The interface, round 1: the animator (flow of the eye and of the thumb, states, timing)

Places are given in CSS pixels of the size named. Times were read in `css/*.css` and `src/ui/*.js`.
Not held against the screens, because the camera script does it and the game does not: calls that stand still over a question (the script switches the animation of `.call` off; in the game they are gone after 2.6 s), "The roof is quiet" and "Three doors" in one picture (in the game the doors come 2.8 s after the call begins), a full life orb on the death screen.

### fight: 7.5 REJECT
Works: life, mana and the great skill are read in half a second at all three sizes, the middle of the picture is free, a skill that cools shows a wedge and a number, and Auto on and off cannot be confused.
1. [must] 844, top row: the six round buttons are 42 px wide with 3 px between them (390: 46 px, also 3 px apart); a thumb that aims at the nail opens the book and stops the fight → `.seal` 44 px at every size, `gap: 8px` in `.btns`. There is room: 304 px in the column at 390 (y 110 to 414).
2. [must] 1280, dock: no key is written on any control (1 to 6, Space, Q, P, I, K, N, M). They are only in the last line of the settings, below the edge → a badge like the flask's count, 16 px high, Cinzel 11 px, in the lower left corner of each slot and on each round button, only with `(pointer: fine)`.
3. [should] all, slots: a skill flashes when it is spent (`went`, .38 s), but nothing happens in the moment it is ready again. The vampire's icons are so dark that ready "Red Rain" (390, first slot) looks as shut as the one beside a number → when `cd` falls to 0, let the frame light up once (.25 s, brightness 1.9 to 1); while cooling, desaturate the picture as well.
4. [should] all, dock: the wedge of a slot opens against the clock, the wedge of the great skill with it. Two clocks that run in opposite directions, 60 px apart → turn the slots round: `conic-gradient(transparent (1-f)*360deg, dark 0)`.
5. [should] all, call: the hero's own signature ("Judgement", "Bombing Run") takes the best place on the picture for 2.6 s every time it fires, in the same type as a shrine or a new level → the call only the first three times in an area, afterwards a 16 px word over the hero's head for .9 s.
6. [should] all, left edge: `.streak` starts again with every kill from the eighth on. It is switched off for one frame and jumps to 1.3 times its size again, so it flickers in the corner of the eye → change the number without a jump; the jump only at 8, 15, 25, 40 and 60.
7. [should] 844, call: 7 px lie between the buttons (lower edge y 47) and the letters (y 54) → `.call` at `top: 17%` instead of 13%.

### ask: 6.5 REJECT
Works: three cards, one colour each, a skull with its own horns and one short line: the demon's question can be answered in about 2 s of its 8.
1. [must] 1280 and 844, middle: the question stands on the hero. 1280: he is behind the middle card (x 640 to 745, y 395 to 520), only his crystals look out. 844: the third card reaches to x 454, he stands at about x 425 and is gone. 390: the title runs over his legs (y 465 to 482). For 6 to 9 s one does not see the fight one is asked about → while `asking`, move the picture, not the cards: at 390 and 1280 up by 9% of the height, at 844 right by 10% of the width (the camera already does this for the bag, `V.x`, `V.y`), .25 s there and .25 s back; at 844 also `width: min(46vw, 388px)`.
2. [must] 390, the Bookmaker: nothing says that this is a bet or on what. "No offence, but I brought a sack / Three with one breath / Nothing down. Pays 202" cannot be solved in 7 s → title "A bet on this fight", his joke as a 14 px line under it; the second line of a card says the deed first: "Kill 3 at once. Pays 202", "Drink a flask. Pays 218"; the third card "No bet".
3. [must] all, `.vask button`: the cards take a press from their first frame, still see-through, and `#ui button { pointer-events: auto }` lifts the lock of the box around them. A thumb busy with souls or vermin answers a question nobody has read, and a second tap on "Let it chew" answers the next question (.5 s later, same spot) → take no press in the first .35 s after `.in`.
4. [should] all, under the cards: what happens by itself is told by two signs that do not belong together: a diamond on one card, and a line that shrinks to its middle, which is always the second card → let the line run along the lower edge of the usual card only, from the left to the right corner, ending in the diamond.
5. [should] all: after a tap the box is hidden at .38 s, but its fade starts at .3 s and wants .5 s, so it is cut off with a jerk → `transition: opacity .12s .2s`.
6. [should] all: under the death screen (over 4 s) a question is invisible and its clock runs on; a demon that is let in while the hero is dead is lost together with the full crown → hold `q.left` while `hero.dead`.

### boss: 6.5 REJECT
Works: name, thick red bar and two skulls say "guardian" in a glance; the bar of what was just lost follows softly.
1. [must] all: guardian, call and question speak with one voice. "The choir finds its note", "Something wants to come in" and at 1280 "17 Slaughter" are all coral Cinzel of nearly one size; at 844 two such lines stand side by side (y 119 and 133). Which one wants an answer? → asking and telling must look different: the title of a question in `--bone` on a dark ribbon joined to the cards; the streak in `--gold`; coral for the guardian alone.
2. [must] all: a question stays, or comes, while the guardian rises; at 844 and 1280 it hides the hero and the feet of the guardian just when the rings of his first blow close → on `bossup` take the usual answer at once; no new question before his bar is down by a tenth, or for 12 s. While `askQ` is set, drop calls smaller than 1.2.
3. [must] 1280, top: the bar (to x 945) runs under the first two round buttons (x 843 to 935); the right skull sits on the sun → `.bossbar { top: 54px }` at 1280 as on the phone, or `width: 380px`.
4. [should] all: the thin bar under the big one (how near he is to breaking) is empty, has no name and at 390 and 1280 sits on the letters of his line → name it "Unbroken", then "Broken", 13 px at its left end, 6 px of air below, and hide it while it is at zero.
5. [should] 844, top: his name touches the round buttons above it (their lower edge and the tops of the letters both at y 47) → 8 px lower.
6. [should] 390, left: "Ward" jumps from y 77 to y 152 when he arrives and then stands beside his line as if it were his → leave the blessings where they are and start the bar at y 108.

### doors: 7 REJECT
Works: the noise stops, three ways, the hero's next step is marked; the order on / again / home is always the same.
1. [must] 390 and 844: the feast after a guardian is swallowed. `.asking .feed { visibility: hidden }` while each notice lives 3.7 s: what is picked up while the doors stand (up to 9 s) is never named, only the badge says 13 → hold the notices back while a question stands and play them afterwards, one every .35 s; or show the doors only when nothing lies on the floor any more.
2. [must] 390 and 844: the cards lie on the hero and on the portal he is to walk through (844: he is cut at the hip at y 175, the third card covers half of the ring) → the same shift of the picture as in `ask`.
3. [should] all: the largest choice of the game has 9 s and no picture, a choice between two demons has skulls → 15 s, and the clock stands still while a finger is down or something moved in the last 2 s; above each name the mark of the place from the world map (tree, ruin, house).
4. [should] all: "Something Falls" is a Law nobody has met, set as if it were a sentence → "Night 2. Law: Something Falls (stones from above). 8% more finds".
5. [should] 390 and 844: "It has no Laws yet" is the news that there is no news and takes two lines → "Level 3. New to you".

### bag: 7 REJECT
Works: the hero alive between his ten things, colour of rarity as frame and ground, a green mark for better: the eye goes hero, card, grid.
1. [must] all: the badge calls ("2", "13"), and inside nothing says which things are new. The card opens on the weapon already worn, the one thing about which there is nothing to do → open on the best thing with a green mark; new things carry a 9 px red dot in the lower left corner until touched.
2. [must] 1280, below the grid (390 and 844: under the edge): "Sell the rest" sells everything not better at one press, without number, sum or way back → "Sell 14 for 3,210 gold", and for 5 s after it the same button reads "Take them back".
3. [must] 390: the card stands above the grid and grows by the comparison, the verdict and two buttons as soon as something unworn is tapped (`pick`). The grid slides down under the thumb and the next tap hits another thing: "panels do not jump" → give the card a fixed height of 300 px at 390, its list scrolls inside, "Wear it" and "Sell" always at the same spot.
4. [should] 390, y 407 to 442: 35 empty pixels between hero and card, while the last row of the grid is cut at the frame and switch and sale button are out of sight → take them out; put switch and sale button in a fixed foot.
5. [should] 390, 844: the green mark is a 12 x 6 px wedge that melts into light pictures → 16 px arrow on a dark disc.

### skills: 7.5 REJECT
Works: chains, grey against colour, number of the rank, one card with now and next: what is learnt and what hangs on what is seen at once.
1. [must] all: a skill that cannot be learnt does not say why. With no points left the card of "Crimson Spears" has neither button nor sentence: the code knows only the reasons "level" and "first learn" → third reason, where the button would stand: "No points left. The next comes at level 31". And always at the upper left, at zero too: "0 to spend".
2. [should] all: three kinds of "no" (too early, something missing before it, no point) are the same grey → too early: a small lock and the level on the tile; something missing: the chain red; no point: picture at 60% brightness instead of grey.
3. [should] all, "Put it in": six tiles without order; one does not know which thumb place is which → numbers 1 to 6 on them, and at 390 two rows of three as in the dock.
4. [should] all: the great skill, the largest button of the fight, does not appear in the book at all → a seventh, round tile beside the row: "Always yours", tap for its text.
5. [should] 844, lower edge: "Heaven's Fury" is cut in half by the frame and "Choose for me" is hidden below → rows of 84 instead of 96 px there, switch at the right under the card.
6. [should] all: names of unlearnt skills hang 5 px lower than those of learnt ones, because the empty `em` takes its gap → `.node em:empty { display: none }`.

### tree: 7.5 REJECT
Works: near by it is exemplary: silver nails on a red thread, dark holes where nothing is, one's own star in a ring of rays; the nails of the last fight go in one by one, .09 s apart.
1. [must] 844, middle: "Your brand" is printed 79 px below its star (star x 354, y 135; word x 354, y 213), directly under another star, and "The Bellows" lies between. The one fixed point of the screen points to the wrong place → set the brand's name first and let the names of the parts give way to it; push it by 24 px at most, else set it above the star.
2. [must] 844: from afar driven and free points are the same cream dots, a little larger or smaller; in the Cage and on the White Wing one cannot see what one owns → below the zoom `far` keep the rule of near by: free = dark disc with a coloured rim at 60%, driven = silver with a 3 px red halo and the thread twice as wide.
3. [should] all, upper left: "No nails left" is a dead end → "No nails left. The next at level 31".
4. [should] 390, right edge: "The Spine / 6 of 12 to wake" lies under plus and minus → enter the four buttons in `taken` before the names are set.
5. [should] 1280, around the brand: "Full Magazine" and "Shorter Fuse" cover the very nails they name → small names below the disc only if the next point is more than 30 px away, else beside it.

### map: 7 REJECT
Works: the land is a picture one wants to walk into; the light that runs along the road (2.6 s) shows the direction without a word.
1. [must] all: one opens the map to go somewhere, and it opens on the place where one already is, with a dead red button "You are here". At 390 the card takes the lower half and not one other place is to be seen → open on the next place of the road, both pins in the picture, red button "Travel here"; the place where one stands gets only a line of 48 px.
2. [must] all: the pins do not say what is open. Done, open and shut look alike; the reason ("First clear ...") comes only after a tap → done: gold ring with a nail in it; open: gold ring that breathes once on opening; shut: grey ring, picture at 45%, small lock.
3. [must] all: where one stands has no mark of its own, only the glow of the chosen pin (`.on`); tap another place and it is gone → the hero's face, 26 px, on the pin.
4. [must] 844, top: two crosses, and the wrong one stands where every other screen has its close button (x 794: closes the card; the map's own is at x 452) → the map's cross at the right edge, the card closes with a tap on the map or a small arrow at its left edge.
5. [should] all: the guardian is "The Breathing Lintel God" here and "The God Under the Lintel" over his bar → one name.
6. [should] all: "From the first game: The Breathing Lintel God the thirty horrors" is a note for the makers → take it out of the card.
7. [should] 844: Herrington Hollow, the way home, lies half under the dark of the title → keep 90 px free at the top when placing the picture (`look`, `top`).

### options: 8 APPROVE
Works: what is chosen glows and is bold, the rest is stone: read at a glance; every line has the same grip, nothing needs a second screen.
1. [should] 390 and 844: the lower rows are cut through the letters ("Outlines", "Motion"), "Choose another hero" and the keys are out of sight without a sign → a fade of 28 px at the lower edge as on the card of the map; "Choose another hero" at the top beside the title, since it leaves the game.
2. [should] all, Outlines: "Hidden" as the middle step between "Never" and "Always" reads as "do not show" → "When hidden".
3. [should] 1280: "WASD, 1 to 6 ..." is below the edge exactly where there are keys → at 1280 as a sixth block in the empty left half under "Shaking".

### book: 7.5 REJECT
Works: settled debts are gold and full, half-paid ones have a line that fills: done, begun and untouched differ in half a second.
1. [must] all: what one gets is not said. "Three in a row pay something back. All nine pay well" → what the code really gives, in numbers: "A row: gold, a find or a flask, 12% of the great skill. All nine: ...", and for each row what is still missing.
2. [should] all: that rows count is not to be seen; nine loose boxes → a chain between two settled neighbours, and the third box that would close a row gets a gold rim.
3. [should] all: "Be kind to something", "Throw 3 of them" are riddles without an answer → a tap opens one line: how it is done.
4. [should] 390 and 844, top: "The Reckoning" twice, 70 px apart → title "The book", the tab keeps the name.
5. [should] fight, small sign: the nine dots stand on a corner, the nine boxes lie flat; the upper left debt is the top dot → take the turn of 45 degrees away, then the sign is the book in small.

### shop: 8 APPROVE
Works: the best order of all screens: who, what, from 45 to 47, and the red button with its price under the thumb.
1. [should] all: "Five times, 3,416 gold" does not say what one gets for it → "Raise it to +5: 54 armour", price below.
2. [should] 390 and 844: the last line of the card is cut in half directly above the red button ("+10% resistances", "+7% cooldown recovery") → fade of 28 px; at 390 the affixes in two columns, then all three fit.
3. [should] all: a purchase redraws everything in one frame; only the sound says that something happened → the new number jumps from 1.25 to 1 in .2 s and the bright line runs once round the row.
4. [should] 844: names in the list break into two lines, so only three things fit → name 13 px and "Helm", "Chest" to its right above the price.

### dead: 7 REJECT
Works: one word in blood, and the world goes under with it; nothing begs to be pressed.
1. [must] 844, x 422, y 270 to 285: the second line of the sentence lies on the nail of the great skill, which stands through "that" → `.death` with 90 px of room below, or dock and buttons to 0 as long as `fallen`.
2. [must] all: it says neither who did it nor that nothing need be done. The hero stands up by himself after 4.2 s of game time, and the guardian gains 8% of his life in the dark → "The God Under the Lintel did it. Up again in 4", with a thin line that runs out; with a guardian also "He has healed a little".
3. [should] all: under the veil 16 buttons, 2 badges and the numbers still stand at nearly half strength beside the red word → `.dock, .tr, .tl` to opacity .15 in .4 s.
4. [should] all: it comes in 1.4 s and is gone in one frame → .25 s to leave, together with the pillar of light in which he stands up.
5. [should] 390: the red letters on the red portal reach only about 3 to 1 → the dark of the veil strongest in the middle (.6 instead of .35), not at the rim.

### hall: 7 REJECT
Works: at 844 and 1280 hero, name, one sentence, red button: four steps in the right order; the row of faces is good to wander along with the thumb.
1. [must] 390, y 70 to 140: the 2 of the title lies on the hero's helmet and hides his candles and half his face. On the screen where one chooses a person one sees no person → title 150 px wide at the upper left (it had its own screen just before), or the hero 60 px lower and smaller (`zoom` .27).
2. [should] all: whom one has already played cannot be seen; one must tap through twenty faces → the level as a small number on the face, as on the portrait in the fight; those one's last on the left.
3. [should] 390 and 844: 6 and 16 of the 20 are in the picture, and nothing says so → show half a face at the edge and "1 of 20" beside the name.
4. [should] all: "Judgement, from halo" is not a sentence → "Fill the Halo, then Judgement falls".
5. [should] 390: the arrows stand at y 314, the faces that do the same at y 800; the thumb never comes up → let a swipe across the hero change him, too, and take the arrows out at 390.

### title: 8.5 APPROVE
Works: one thing to look at, one thing to do; the eye, the drops and the heartbeat hold it without a menu.
1. [should] 390 and 1280: "Tap to enter" breathes down to 38% and was caught there: 2.9 to 1 and 4.1 to 1 against the ground. The guide: nothing blinks to be pressed → breathe between 100 and 75%, or appear once in .4 s and stay.
2. [should] 390: the mirror image ends at y 650, the hint stands at y 790 near the edge, 140 empty pixels further: the last thing found → up to y 700.

## Across all of them

1. **A question and the hero want the same place.** `ask`, `boss`, `doors`, all three sizes: the cards cover him for 6 to 9 s. One cure in the camera (move the picture by 9 to 10% while `asking`) mends three screens.
2. **Everything speaks with one voice.** Calls, questions, streak and names are all Cinzel in coral or gold in the same band. What asks needs a ground of its own; what tells may float; and while something asks, small calls are silent.
3. **Movement goes to what waits, not to what changes.** The great skill glows without end (1.1 s), the Auto ring turns for ever (5 s), the hint breathes (2.4 s). But a skill that is ready again, a new thing in the bag, a purchase, a panel that opens or closes: no moment at all, one frame. Give every change .15 to .25 s and let what waits stand still after its first flare.
4. **A no without a reason, a default without a word.** Skill without points, tree without nails, shut places, the diamond, "You are here" as a dead red button. Where the button would be there must stand why not, and when.
5. **What scrolls is cut through its letters at the iron frame** (bag, skills, settings, book, shop at 844; bag, settings, shop at 390), and the switches that steer the auto-play lie below the edge. The map's card already has the fade: use it everywhere; switches into a fixed foot.
6. **Numbers are missing where something is decided**: "Sell the rest", "Five times", "pay something back".
7. **The close button wanders**: upper right on every panel and on the tree; on the map at 844 it stands in the middle, and the cross of the card takes the usual place.
8. **Small targets close together** on the phone lying down: 42 px with 3 px between, right beside the map.
