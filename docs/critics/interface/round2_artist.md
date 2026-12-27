# Interface, round 2: the Character Artist

Fifty-six pictures, fourteen screens, four sizes (390 = 390x844, 664 = 390x664, 844 = 844x390, 1280 = 1280x720), with the Vampire; *hall* and *shop* show the Paladin and his things. No painted class is shown in a fight or in the book of skills this time, so that comparison is made with the pictures of round 1. Judged against `docs/critics/BRIEF.md` and `docs/style/interface.md`. Every fault below was confirmed on an enlarged cut-out; all px are the player's own. "Gone?" answers my [must] points of round 1 in their old order.

### fight: 8 APPROVE
Works: the Vampire's six slots now hold one thing each, in the middle, on a dark ground; cask, bell and wings read at 44 px and have the framing of the painted ones. The red flask in its seal is right.
Gone? 1 (icons): **yes**.
1. [should] all, top left: the two gauges are still 1 px boxes with a flat fill, and "The chalice" is candy pink (`#ff5e5d` to `#e25050`) under a portrait in iron. The guide now has a `rail` for exactly this → use it, 8 px high; fill `#b3261a` to `#6e1613` with one light line on top.
2. [should] 390: the upper nail of the great skill lies over the hint ("A chest may be fed": its tip stands in the "d" of "fed") → the hint 14 px higher, or above the ring in the order of layers. The same nail does worse in *doors*.
3. [should] all, what was found: "Courier Mantle", "Knucklebone" are still half-clear bars with a 2 px orange stripe; on the floor "Silver Chalice" stands between two white 2 px bars → the `tag` that the blessings already wear, the name in the colour of its rarity.
4. [should] all: masks (4) are two burnt white scraps with 40 % violet between them; the claw (6) is one raw red (`#b20704`, lights `#f3240f`) from edge to edge → whites under `#f0dcc0` and the masks a third larger; claw with dark between its fingers.

### ask: 8 APPROVE
Works: a dark ribbon, three framed cards on it, a real picture on each, one clock on the one card that will be taken. One sees in half a second that something asks.
Gone? 1 (ground in the frame): **yes**. 2 (cartoon skulls): **yes**, the sculpted, bloody skull with its own horns. 3 (cards without a picture): **yes**.
1. [should] 390, 664, 844: signs and names do not stand on one line. "No bet" sits 17 px lower than its neighbours, "The Bell-Mother" has her picture 8 px higher → picture in a fixed box of 44 px from the top, name on one line under it, the space left over goes below.
2. [should] 844, 1280: the skulls are 16 to 20 px high inside a picture of 40, because the horns take the width; the horns of "The Big One" and "Old Hunger" are streaked and half clear, as if smeared → skull at the same 26 px on every card, horns may stand out of the box; horns solid, with a dark outline.
3. [should] 844: "The Heart wakes" under the portrait pushes name and gauges 53 px to the right, away from the face (see *boss*).
4. [should] all: the clock is a flat 4 px strip, salmon on "Red Rain", grey on "No bet", yellow on "The Bell-Mother" → always blood red `#b3261a` in the small `rail`.
5. [should] 390: "Die before they / do" and "It rains blood on / them" leave one word alone → `text-wrap: balance`.

### boss: 7.5 REJECT
Works: at 1280 the rail between its two skulls sits in the middle, clear of the seals, dark blood in dark iron; the best frame of the game. No question asks into the fight any more.
Gone? 1 (blessing on the spikes): **yes** at 390, 844, 1280. 2 (skull over the seal at 1280): **yes**. 3 (four levels of words, call on his breast): **partly**: the question is gone; at 390 the call still stands on his breast. 4 (cards): **yes**.
1. [must] 664 (and *ask* 844): "The Heart wakes" breaks the head of the screen. It pushes name and gauges 47 px away from the portrait, and while it fades it lies 4 px over the guardian's name and touches it → the message out of the flow (absolute, under the blessings), never in the row of the name; and none at all while a guardian's name stands there.
2. [must] 390, 844: the call covers the thing it warns of. 390: "The choir finds its note" in 17 px across chest and hands; 844: name, rail and call one under the other over his whole body, only the slab looks out above → 390: the call where 664 has it, directly under the sentence (y 196); 844: rail at y 24 between blessing and seals (x 290 to 520, 8 px high), the call under it.
3. [should] all: the call is salmon `#ff9a7a` in the same face as name, card and button → blackletter in bone `#ffe9b8` with a dark edge, one blood-red stroke under it.
4. [should] 390, 664: the sentence has 5.2 to 1 on the pattern of the floor and no ground → a soft dark band behind name, rail and sentence, 35 %.

### doors: 7.5 REJECT
Works: now they are doors. Willows on the gallows road, the lit windows of the temple, the roofs of the Hollow; at 844 and 664 the painting lies dark under the words and they stay clear (8 to 1).
Gone? 1 (no picture): **yes**. 2 (red seam between rail and ground): **yes**.
1. [must] 390, 664: the great skill's upper nail stands in the clock's label, up to the "h" of "Else this 15", for the whole fifteen seconds → cards 12 px higher, or the label above the ring; best both.
2. [should] 390, 1280: the painting does not fit its frame: flush with the iron at the top, but a black strip of 4 px (1280: 5 px) at the left and right → to the middle of the rail on three sides, and let it fade into the ground at the bottom instead of ending on a line.
3. [should] 390: the Hollow is drawn larger than it was painted and is soft and blocky beside the sharp gallows road → cut it from the large map, 700 px wide.
4. [should] all: clock as in *ask* 4.

### dead: 8 APPROVE
Works: the picture is drained to iron and old blood, the guardian still stands there, and only the words burn. Who did it, that nothing is lost, and when one gets up: four lines, no table.
Gone? 1 (red on red): **yes**, 5.7 to 1. 2 (sentence on the great skill): **yes**. 3 (fighting interface behind it): **yes** at 390 and 664, **partly** at 844 and 1280.
1. [should] all: the letters are coral `#ea5b40`, flat, without edge or matter: the largest word of the game is pastel → `#d8452e` at the top to `#8e1a12` at the foot, a 1 px dark edge, two or three runs of blood from the lower edge; at 844 and 1280 there is room for the bone of the title.
2. [should] 844, 1280: six menu seals with their key letters still ghost at the top right, at 390 they are gone → gone everywhere.
3. [should] 390, 664: the words lie on the body of the hero one mourns → 60 px higher at 390, he then lies free under the clock.

### bag: 7.5 REJECT
Works: one kind of slot at last: every thing in iron, enamel in the colour of its rarity, "+38%" on what is better, scraps and shreds gone from the pictures. At 1280 a desk one wants to stay at.
Gone? 1 (two kinds of slot): **yes**. 2 (last row under the rail): **yes**, it fades; the side has air. 3 (loose scraps): **yes**.
1. [must] 390, 664: the card shows a heading and no thing. Of 200 px, two lines of name, one of kind, one "38% stronger", then "105 armour" as the upper half of ghostly figures (664: whole, but half faded); no single line of what changes is readable before one scrolls → the stage of the hero ends 50 px higher (slots 46 px instead of 52), kind and level into the row of "38% stronger", the first three changes always whole; the fade never lies on the only line.
2. [must] 1280: the large picture is the small one blown up: at 192 px the skirt has stairs and smears, beside sharp iron → photograph the things at 256 px for this place; and give it the glow of its rarity as in the cells, instead of dead black.
3. [should] 390: the ornament under the title runs straight through the hero's ring of spikes, its skull sits on the ring's edge, and the upper spike stands in the "y" of "They" → camera 30 px lower or 10 % further back; no ornament where the hero stands behind it.
4. [should] 390, 664: the golden and the chosen cell wash their colour over the iron and end in hard corners 1 px outside → light only inside the frame, a soft glow outside.
5. [should] 390: the badges "+38%" cover the lower third of the thing, 36 x 17 px on a cell of 48 → 13 px high, on the lower rail, not over the picture.

### skills: 7.5 REJECT
Works: thirty-six skills on one table at 1280, four books beside each other; the pictures have one frame, one lamp, one thing in the middle. Mirror, bell, bath, corkscrew, glasses: a class of its own.
Gone? 1 (the Vampire's page breaks): **mostly**: framing and grade are one, the red is still raw. 2 (name cut in half on the rail, 844): **yes**.
1. [must] 664: what the skill does cannot be read. After name and cost comes the upper half of one ghostly line, directly over the six slots, while 24 px in the foot of the card and 25 px under it are empty; at 390 "At rank 5" drowns the same way → "No points left" into one 28 px line, the two empty strips into the text; at 664 let the slots go into the row of the switch.
2. [must] all: closed skills are black squares. Night Veil, Leech Wings, Thick Blood, Thousand Thorns and Riposte show nothing at 60 px, at 844 Crimson Spears neither. One cannot want what one cannot see → brightness up by 1.2 stops where the mean is under 25 of 255, 25 % of the colour, a small iron lock in the corner instead of the dark.
3. [should] all: the links are not a chain but half of one: a small fork "Y", cut off above, 14 px high, touching nothing → two whole links from under the name to the frame, or a nail; nothing is better than half.
4. [should] all: reds without any yellow or brown (`#b90101`, lights `#fa1403`) in Sanguine Nova, Lunge of the Duke and The Horror, and the same star of rays behind all of them → lights of the red at `#c02018`, shadow `#3a0805`; rays at half strength, so that not every picture is a trading card.
5. [should] 390, 844: the chosen skill still wears a square line round the diamonds of its frame → as at the slots below, light only.
6. [should] 1280: the card has 230 px of empty ground between text and picture, picture 116 px → picture at the left, 150 px, text beside it.

### tree: 7 REJECT
Works: at 390 the way of nails, dark-edged and red with steel heads, is now the first thing one sees; unlearned points are iron with a thin rim; names have air. The seals and plates stand on their own iron.
Gone? 1 (stretched picture): **partly**: the stairs are gone, what came is softness. 2 (toy plastic): **no**. Same heart, same highlights; mean saturation and brightness of the whole screen are what they were (159 and 75 of 255 at 390, 133 and 60 at 844). 3 (candy points at 844): **yes** for the open ones, **no** for the taken. 4 (names on points): **yes** at 390, 664 and 1280, **no** at 844.
1. [must] all: STILL toy plastic. The heart is one even red (`#a11d1b` at 390) with broad milky highlights, the stomach orange rubber, the arteries sausages; beside the iron plates of the same screen it looks like a teaching model → heart and arteries `#7a1814` at the top to `#300808` in the folds, highlights a quarter as wide and wet, a net of fine vessels and yellow-grey fat over it, stomach grey-brown; the whole picture a quarter darker under the nails.
2. [must] 1280: a straight dark line runs across the whole god at y 578: two tiles that do not meet → let the tiles overlap by 1 px, or draw them at whole pixels. Beside it, ribs, cords and the drowned lung are soft like a photograph out of focus → the next finer picture already at this zoom.
3. [must] 844: "The Cage, 8 of 12 to wake" lies on the hero's own way and hides two of his nails and a group of points; "The Heart", "The Spine" and "The Bellows" are clear → the name 60 px to the right, into the gap between two ribs, or half clear.
4. [should] 844: taken nails are flat white discs with a thick signal-red ring, about 10 px, running into each other and over the star of the own brand → the steel heads of 390 at 6 px, ring 1 px `#7a1410`.
5. [should] 390: the Greek sum sign for "What the nails give" is a schoolbook on iron → a nail with a plus, or a small pair of scales.

### map: 8 APPROVE
Works: still the best picture of the interface; the road is now a worn golden cord on a dark bed, places wear iron seals, a gold ring says "open", dull iron and a lock "not yet", and the hero's head stands where he is.
Gone? 1 (ground outside the frame): **yes**. 2 (two crosses): **yes**.
1. [should] all: names lie in hard black boxes much wider than the word (844: "Herrington Hollow" 150 px for 86 px of letters), like labels of an office map → no box, but a soft dark cloud behind the letters, or at most 6 px of air on each side with fading ends.
2. [should] 844, 1280: names are cut by the panel's edge ("The Bellfounder's", "Crowfield" at 844) or by the screen's ("The Sealed" at 1280) → no name whose box is not wholly free; the seal alone is enough.
3. [should] 390, 844: thorns of the panel's corner touch the "G" of "Gallows Road" (1 to 2 px) → text 8 px further in; the same air as in the other panels.
4. [should] all: fireflies fly over seals and names ("Crowfield" at 1280 has two in its letters) → under seals and names in the order of layers.
5. [should] 1280, 390: "Crowfield" and "Drownmill" are underlined words, web links → small iron `tag` with the seal of the place.
6. [should] all: "The Third Pallbearer" in salmon `#ff9a7a` → `#d8452e`, or bone.

### options: 8 APPROVE
Works: the troughs with their nail are what the guide speaks of: iron, a worn golden lip, dark red in it. Plates chosen and not chosen can be told apart from across the room (6.4 to 1), and nothing leaks.
Gone? 1 (leaking plates): **yes**. 2 (contents on the rail): **yes**. 3 (no air): **yes**, 14 px.
1. [should] 844: at the lower edge four plate tops without a word fade behind "Choose another hero", the row's name "Quality" cannot be seen → fold *Picture* or give the row 12 px more, so that a word shows.
2. [should] 844: "Choose another hero" stands 3 px over the lower rail and on the thorns of the corner → 8 px higher.
3. [should] 1280: the middle column ends at y 452, the plate stands alone at the lower left, between them 180 px of nothing → panel 90 px lower in height, as elsewhere the content decides.
4. [should] all: the fill of the troughs is a flat gradient lengthwise → the liquid of the guardian's rail: a light line on top, dark at the foot.

### book: 7.5 REJECT
Works: from an office list to a reliquary: scythe, urn, rat, idol, a skull still on its spine; every debt has its thing, and one sees what a row and what all nine pay.
Gone? 1 (no pictures): **yes**. 2 (emptiness): **yes** at 390, **partly** at 1280 (right column empty from y 380 to 700). 3 (third row hidden at 844): **yes**, all nine on one page.
1. [must] 844: cards with three lines burst. "Kill the guardian in 80 seconds" and "Use your signature 8 times" touch the upper rail with their capitals, and the trough at the foot cuts "Not yet" and "0 of 8" through their lower ends → the count to the right of the trough, on its line; letters 13.5 px; then three lines fit in 60 px.
2. [should] all: the troughs are 1 px boxes in brown again, with flat orange, and at "Settled" a flat yellow bar in a brown card → the `rail`, thin; settled: no bar at all, a wax seal pressed over the corner, the picture lit.
3. [should] 390, 664: "nearly dead", "while it is in" and "Feed a chest," end 1 to 3 px from the iron → 14 px instead of 15, at least 6 px of air; rows of the same height.
4. [should] 390: pictures sit at the top, words float at different heights below → first line of the words always on the same line.
5. [should] 1280: signs are 60 px in cards 244 px wide → 84 px; the free right column could show the thing one gets for all nine, large.
6. [should] all: "Any row of three pays" cannot be seen in the picture → a dull chain link between neighbours, lit when both are settled.

### shop: 7.5 REJECT
Works: rows are iron now, the picture lies in the row's own light, the chosen one is warm brown, and the button says what one gets: "To +1: 47 armour, 450 gold". The smith above it lives.
Gone? 1 (text cut through): **yes** at 664, 844 and 1280, **mostly** at 390. 2 (three edges in one another): **partly**: the two inner lines are gone, a new one stands outside.
1. [must] 1280: the visor in the large frame is the 60 px picture blown up to 180: melted rims, candles like chalk, soft spikes; and the lamps are cobalt from the left and scarlet from the right, so that black iron looks like a toy → own photograph at 256 px, lamps as in the game: cold grey-blue at a third of this strength, embers from below; the same picture then serves *bag*.
2. [should] all: the chosen row wears a hard 1 px yellow line 2 px outside its iron, and its glow ends in a straight edge below → light the inner golden lip of the iron, no line.
3. [should] 390, 664, 844: rows with names of two lines are full from rail to rail, 1 to 2 px over the capitals → 62 px for such rows, or the kind ("Helm") to the price's side.
4. [should] 390: "+7% cooldown recovery" drowns half in the fade under "+22%" → "Raised 0 of 20 times" beside the armour line; that gives the row.
5. [should] 1280: 150 px of nothing under the last line of the card → picture 240 px.
6. [should] all: names in `#4f8dff` and `#4fd65a` stay the loudest thing on an iron table → as said in round 1: `#7fa6e6`, `#83bf78`.

### hall: 8 APPROVE
Works: the whole man from his candles to his boots, the title small in the corner, the words under his feet; heads in iron one can count and tell apart, warm gold round the chosen one.
Gone? 1 (title on the helm): **yes**. 2 (torn title): **yes**, a cut of its own without arms. 3 (arrow on the frame at 844): **yes**.
1. [should] 390, 1280: the "2" stands with its foot on the head of the mace (390: they touch), at 1280 the "R" ends 6 px beside it; two filigree shapes in one another → title 20 % smaller at 390 and the hero 20 px to the right, at 1280 the hero 40 px to the right.
2. [should] 664: a bush faded out by a pattern of dots lies under "Of the Burnt Vow" and both lines of the story; the dots flicker through the letters → take that bush out of the hall's scene, or the dark ground begins 60 px higher.
3. [should] 390, 844, 1280: the four books are still half-clear boxes with a 2 px yellow stripe, the only flat things on the page → the `tag` of the blessings.
4. [should] 390, 664: "1 of 20" lies on the hero's leg and boot → right of the vow, or gone; the row of heads says it.

### title: 8.5 APPROVE
Judged here: only the line at its foot. It stands at 10.8 (390), 8.4 (844), 7.7 (1280) and 6.7 to 1 (664) instead of 2.9 and 3.7, clear of the reflection at 390, 844 and 1280. Cured.
1. [should] 664: the line lies in the middle of the mirrored name and is the weakest of the four → 40 px lower (y 610), under the reflection as at 390.

## Painted and photographed icons beside each other

The break of round 1 is healed where it counts: at 44 px in the fight the photographs now keep the rules of the paintings, held against the Paladin's and Gunner's of round 1: thing, middle, dark corners, one frame. Three things still tell on the book's page: raw red without a dark side, the same star of rays behind every thing, and closed skills that sink into black. The photographs of *things* (bag, shop) are the better half of the two up to 60 px; above that they are blown up.

## Across all of them

1. [must] **Small pictures shown large.** Bag 1280 (192 px), shop 1280 (180 px), the Hollow on its door at 390, the god at 1280: soft or stepped beside razor-sharp iron. One cause: one size of picture for every place → things at 256 px, places at 700 px, the god's finer tiles one zoom earlier (and closed without a line).
2. [must] **The nail of the great skill runs through words.** *doors* 390 and 664 (clock's label), *fight* 390 (hint) → the ring gives way 12 px while something stands over it, and words lie above it.
3. [must] **A fade over the only line one needs.** *skills* 664 (what the skill does), *bag* 390 (what changes) → what decides is never in the scrolling part's last 24 px; give it the room first, the rest after.
4. [should] **The new pieces are not yet everywhere.** `rail` exists, but the hero's gauges, the debts, the clocks on the cards and the bar of the fallen are 1 px boxes; `tag` exists, but found things, floor names and the four books of the hall wear stripes; the chosen skill and the chosen ware wear a line round their iron.
5. [should] **Salmon.** `#ff9a7a` (calls, guardians), `#ff5e5d` (chalice, Red Rain, its clock), `#ea5b40` ("You have fallen") → one red for words, `#d8452e`, and bone where it must be read.
6. [should] **Icon lamps.** Cobalt left, scarlet right on every photographed thing; on black iron and leather they paint the thing instead of lighting it → a third of the strength, one warm lamp from the upper left leading, as the frames have.
