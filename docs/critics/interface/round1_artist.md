# Interface, round 1: the Character Artist

Forty-two pictures, fourteen screens, three sizes. Every fault below was confirmed on an enlarged cut-out. "px" are the player's pixels (CSS), not those of the double-density pictures. 390 = upright phone (Vampire), 844 = phone on its side (Paladin), 1280 = computer (Gunner).

### fight: 7.5 REJECT
Works: the two orbs, the ring of nails and the seals are truly one set: dark iron, thin worn gold, one lamp from the upper left; the horned skull and the stone saint still read at 60 px.
1. [must] 390, the six skill slots: the Vampire's icons do not stand beside the painted ones. Cut out: the cask (top left) is sliced off by the upper edge and leaves two thirds of green-grey fog; the masks and the bells (bottom row) sit in the upper third over an empty violet-black field; the sixth puts the whole hero, 25 px tall, into the lower corner; in the second pink wings cover him. The Paladin's and Gunner's paintings fill the square with one bright shape on a dark ground; these are snapshots with the subject beside the middle → take them again: one object, no hero in it, its middle in the middle of the square, 75 to 85 % of the width, ground falling to `#0a0605` in all four corners, no blue or green haze left in the ground, whites held under `#f0dcc0`. Order of need: bells, masks, cask, wings (2), claw (6); the rose is good and is the measure for the rest.
2. [should] 390, great skill: its lowest nail stabs 10 px into the middle slot of the upper row and lies over the icon's hero → raise the ring 10 px or shorten the lower nail.
3. [should] all, top left: gauges are flat 1 px boxes with a flat fill, beside a portrait in sculpted iron → cut a small version of the `boss` rail for them (8 px high as now, dark iron lip, inner shadow at the top, one light line on the fill).
4. [should] all: blessings ("Ward", "Wrath", "Swiftness") are web tags: a half-clear box with a 2 px orange stripe at the left → a small `chip` with an iron edge, or no box at all and a 16 px sign before the word.
5. [should] 390 and 844: menu seals are 42 px and 40 px across with 6 and 5 px between them; the flask is 42 and 40 → 44 px and 8 px (there is room for 6 × 52 px between the map and the Auto button).
6. [should] all, the flask: a pink outline of a laboratory flask on iron, the only pictogram that carries a colour (`#ff7a62`) and the only modern object on the screen → a photograph of a blood flask in the seal, made and lit as the blue one in the bag.
7. [should] all, "Slaughter": `#ff6a48`, flat salmon, no edge; the hottest colour of the picture after the blood, and at 1280 its first letters stand 4 to 12 px from the glass → old blood `#c8321e` with a 1 px dark edge, 16 px from the border at every size.

### ask: 6.5 REJECT
Works: three choices, one line each, a clock under them, the fight goes on above. At 1280 the size is exactly right.
1. [must] all, the cards: the frame does not hold its own ground. Between the bronze rail and the dark fill runs a gap of about 2 px (4 in the double-density picture) through which floor, blood and light shine (390, left and right side of every card; 844 the same); it reads as a picture laid loosely in a frame that is too large → pull the fill out under the rail (inset 0 to the middle of the rail) and give the rail an inner shadow of 4 px `#000a`.
2. [must] 844 and 1280, the powers: the skulls are cartoon: round egg heads, two red dots, four white pegs for teeth, plastic horns in butter yellow and turquoise. They stand right above the finely sculpted, blood-stained skull of the life orb → use that skull (`orb_life`) with each power's horns, lit by the same lamp, horns in bone, iron and tarnish (`#8a7a58`, `#4a4f5c`, `#4c5c4e`), the power's colour only as the light behind it; same skull size on every card (now, at 844, 16, 12 and 19 px wide).
3. [must] 390 and boss: the contract cards have no picture at all, only four or five centred lines, and up to a quarter of the card is empty below → a 40 px sign over each name (three skulls on a cord, the flask, a closed purse) as the powers have, and the lines set in the middle of the height.
4. [should] all: "Something wants to come in" and its clock are salmon (`#fca38d`): 4.3 to 1 on the lit floor at 844 and 1280, and pastel → bone `#ffe9b8` for the words, a dark band of 60 % behind them, blood red `#b3261a` for the clock.
5. [should] 844 and 1280: every card's name and ground has its own colour (violet, sky blue, lime, salmon). Lime `#dff37d` with a lime diamond is the brightest thing on the screen → names in bone on all cards, the colour only in the light behind the skull, at most 45 % saturation.
6. [should] all: the diamond on the lower rail says "this one happens by itself", but nothing says so and it looks like a slider's knob → an iron nail through the rail, and that card's rail lit as the chosen slot in the bag.

### boss: 6.5 REJECT
Works: the guardian's rail with its two pierced skulls is the best single piece of the interface; the name over it reads in half a second at every size.
1. [must] 390: the blessing "Ward" lies on the lower spikes of the left skull, and "It holds the roof up" lies on the same line right beside it and touches the grey gauge above it → blessings stay under the portrait at y 85, where they stand without a guardian (there is room: the rail begins at y 118); the sentence 8 px under the gauge.
2. [must] 1280: the right skull runs over the first menu seal (x 860 to 946) and its spikes into the second → rail 400 px wide instead of 610, middle kept at 640; it then ends before the first seal.
3. [must] 390: four levels of words at once (name, sentence, "The choir finds its note", "No offence, but I brought a sack") in one face, one size, two colours, and the calls stand on the guardian's breast → no question while a guardian's call is up; the call a fifth smaller than the name and directly under the rail; the sentence only in the first 4 s, then gone.
4. [should] all: the thin second gauge under the rail has no name, no frame and is empty → name it, or show it only when there is something in it.
5. [should] all: the rail's fill is one even gradient from `#e9432d` down, brighter than any blood on the floor → `#8e1410` to `#4a0807`, with a wet upper edge and the slow streaks of the life orb, so that both are the same liquid.
6. [must] all: the cards here have the faults named under *ask* (gap in the frame, cartoon skulls, no pictures).

### doors: 6.5 REJECT
Works: the call "The roof is quiet" over the skull ornament, in the middle at 390 and 1280, is a proper ending; three short names, three short reasons.
1. [must] all: three doors, and no door to be seen. The most important choice between two areas is three boxes of text; at 1280 they are 70 px high, smaller than the cards of a passing power (98 px) → each card carries a picture 64 px high (1280: 96 px) cut from the painted map: the gallows, the temple by night, the roofs of the Hollow. The paintings exist already on the map screen.
2. [must] all: the gap between rail and fill, here with glowing red blood behind it, so that every card has a lit red seam inside its frame → see *ask* 1.
3. [should] 390: "Down again" and "the Hollow" fill the card from rail to rail with 4 px of air; "Gallows Road" has 18 → 8 px of air at the least, names at 16 px instead of 17.
4. [should] 844: the call has moved to the right half, the question stands in the left half, each with its own middle; nothing stands in the middle of the picture → both in the middle, one under the other, the call gone after 3 s.
5. [should] 390: "Three doors" is pale pink `#ffcbad` on a fire-red ring → bone on a dark band.

### bag: 7 REJECT
Works: photographs of the real things on a dark ground, warm lamp from the upper left; ten iron slots left and right of the living hero, as it should be. The skull chalice, the shields and the helms are readable at 50 px.
1. [must] all: two kinds of slot on one screen. What is worn lies in sculpted iron, what is carried lies in flat 2 px lines of pure violet `#964dd3`, blue `#4375d3` and green `#43b14b` on black. That is exactly the box with a thin line the guide forbids, and at 390 it covers a quarter of the screen → every cell gets the `slot` frame (thinner, 4 px); the rarity is an enamel strip inside the frame and the glow of the ground, at the saturation it already has in the worn slots.
2. [must] 390, 844: the last row runs under the lower rail and is cut off flat; at 390 cells and cards stand 2 px from the side rails, the right column of worn things 4 px → see *Across all* 2.
3. [must] 390, 1280, pictures of clothes: loose scraps float in the slots. The skirts have two cut-off toecaps under them, the violet and green boots have shreds beside the shaft, the blue helm at 390 (second row, fifth) has two black specks, the Gunner's violet arm a torn blue hook → clean the mask per picture: throw away every island smaller than 3 % of the thing, and photograph skirts without shoes.
4. [should] 390, worn column: shoulder, gloves and breastplate of the Vampire are black on black-blue; only the outline guesses at them → one rim light from behind left, +0.8 stop on things whose mean is under 30 of 255.
5. [should] 390: the pet stands in front of the hero, a flat violet flame with three holes, brighter than he is; it hides his hand and chalice → pets and servants out of the picture while the bag is open.
6. [should] 1280: under "Numbers" 150 px of black, while the hero is only 330 px high in a 570 px wide picture → hero 20 % larger, "Numbers" open by itself on a computer.

### skills: 7 REJECT
Works: the order is clear at once: four books as iron plates, three rows, one card. The painted icons of Paladin and Gunner are first-rate: one shape, one light, dark corners.
1. [must] 390: the Vampire's page breaks beside the other two. Of nine icons three show a hero 20 to 25 px tall doing something (Blood Lash, Exsanguinate, Crimson Spears), one a hero behind pink wings (Heartseeker), one a red skirt-shaped heap (Sanguine Nova), one half a cask. Colour is raw effect red (`#dc0000`, `#e40203`) where the paintings have amber, ember and shadow → see *fight* 1; in addition one grade over all 36: reds to `#b01c14`, whites to bone, a soft vignette, a little painted grain, so that nobody asks which class was photographed.
2. [must] 844: the name of the skill in the lowest row is cut in half and lies on top of the rail ("Heaven's Fury") → see *Across all* 2.
3. [should] all, the links between the rows: two flat orange zeros, the second hidden behind the frame; no iron, no light, an "8" → a real chain of three links from `frames.py`, the full 24 px from name to frame, dull iron when closed, hot gold when open.
4. [should] all: names of unlearned skills stand 5 px lower than those of learned ones, so that every row dances → the rank badge out of the flow.
5. [should] 390: closed skills are grey on grey and very dark; Crimson Spears and Last Supper cannot be read → keep 25 % of the colour, raise by a third of a stop, put a small iron lock in the corner.
6. [should] 390, 1280, first slot under "Put it in": the bright line of the chosen slot is only drawn at the top (1280: at the bottom); on the large slot it is a second, square frame over the diamonds → light the frame itself instead of a line round it.
7. [should] 1280: the right half under the card is empty (350 px), the six slots there only 46 px → slots 64 px, the card as high as the three rows, the picture of the skill large in it.

### tree: 6.5 REJECT
Works: the idea is the strongest in the game: a flayed god, nailed, as a tree. The stitched wounds as gates, the nails as points and blackletter on flesh are ours alone.
1. [must] 390, 1280: the god is a picture stretched beyond its size. Ribs, wings and vessels have visible stairs of 1 to 2 px along every edge, the muscles are smeared, white dots run along the highlights → render the ground at 4096 px (or in four tiles) with smooth edges and load the fine one from the middle zoom on.
2. [must] all: the flesh is toy plastic. Heart in one even fire-red with broad white highlights, bones like clay with a drawn crack → take the saturation of heart and vessels down by a third (`#c01818` to `#6e1613`), sharp small wet highlights, dark in the folds, fat and membrane between them; the picture 25 % darker, so that the way of nails is the brightest thing.
3. [must] 844, middle zoom: open points are flat discs in candy orange, pink, sky blue and cream, brighter than the points one owns; the eye finds bead necklaces, not the way → unlearned points stay dark iron with a thin coloured rim as at 390; only what is taken is lit.
4. [must] 390, 844: names lie on points and on each other. 844: "The Bellows" and "Your brand" cover the star that is the hero's own; "The Heart" lies on taken nails. 390: "The Spine" lies under + and −, "The Throat" on a ring of points → names go where there is no point within 20 px, else half clear; none under the control column; the own brand is never covered.
5. [should] 390: the column of four seals and the switch stand in the flesh without ground → a dark iron strip behind them, or fade the picture to 30 % under them.
6. [should] 390: the button for the ways to fight is square, all others beside it are round → the same `seal`.

### map: 7.5 REJECT
Works: the best picture of the interface. A painted land with lit windows, fog and water, names small and in the right face; this could be the cover.
1. [must] 390, 844: the information panel's ground stands out beyond its own frame, about 6 px of brown-black box on all four sides, with hard corners over the painting → the fill ends in the middle of the rail; the corner diamonds stand free on the painting.
2. [must] 844: two closing crosses 340 px apart, the inner one a bare line cross without seal; at 390 the same one above the other → no cross in the panel at all (a tap on the map closes it), or the small seal.
3. [should] all, the roads: vector lines, 4 px of even egg yellow with round ends, a white stub in them that looks like a fault → a trodden or burnt line: 3 px, `#a87a3a`, broken edge, a dark bed; the running light as an ember, not as a white dash.
4. [should] all, the places: flat discs with a line pictogram, while the whole game has seals of iron; the name cuts the lower rim of the disc → `seal` at 40 px, the name 6 px lower.
5. [should] 390, 844: "The Breathing Lintel God" here, "The God Under the Lintel" in the fight; "Where the game begins", "From the first game", "the thirty horrors" are a developer's notes on a player's map → one name; the first-game lines out.

### options: 7 REJECT
Works: iron plates for choices, red liquid for amounts, words a person would say. At 1280 the whole page lies there in good order.
1. [must] all: chosen plates leak. The brown-orange ground stands out 2 to 3 px left and right and 1 px below the frame, with square corners (390, "Auto", "Smooth", "All"; the same on the tabs of *skills* and *book*) → the ground inside the frame; if a glow is wanted, a soft one.
2. [must] 844, 390, 1280: contents run over the lower rail. 844: "Motion", "Smooth" and "Spares the battery" lie on the iron and are cut there; 390: the tops of the letters of "Outlines"; 1280: a sliver of a plate at x 84 to 304 → *Across all* 2.
3. [must] 390: words begin 3 px from the left rail, plates end 3 px from the right one → 14 px of air inside the rail on both sides.
4. [should] all: letters of the plates not chosen `#ab967c` on `#3d312a`, 4.4 to 1, and they look dead as if forbidden → `#cbb795`.
5. [should] all: the sliders' groove is a 1 px line box with a flat red gradient → the small rail proposed for the hero's gauges.

### book: 5.5 REJECT
Works: the wording ("Pray where nobody listens", "Settled") is the best on any screen.
1. [must] all: nine boxes of text on black. No picture, no sign, no ornament; without the frames it is a list of tasks in an office → every debt gets its sign, 48 px, dark, engraved or as a photograph: candle, sack, broken guardian, raven, chalice. Settled: a wax seal pressed over the corner, instead of a brown box with an orange line.
2. [must] 390: from y 520 to 830 nothing, more than a third of the phone; 1280: 230 px → cards 390: 128 px high with the sign above the words; under them what a full row and what all nine pay, in pictures (nothing says it now).
3. [must] 844: only two of three rows are visible, the third is drawn over the lower rail and hides it → rows 64 px high, all nine visible without scrolling; and *Across all* 2.
4. [should] all: "Three in a row" cannot be seen as a row → an iron chain between settled neighbours.
5. [should] all: the progress line is 4 px of flat `#a9702f` that ends in the air above the frame → the small rail.
6. [should] all: title, first tab and content all say "The Reckoning" → the title "What is owed", or no title.

### shop: 7.5 REJECT
Works: the keeper alive beside his wares, a voice of his own, what it costs on the button itself. The red leather plate in iron beside the dark one is the best pair of buttons in the game: one sees at once which one does it.
1. [must] 390, 844: the card cuts its text through the letters ("+10% resistances" at 390, "+7% cooldown recovery" at 844) and at 844 the fourth row of wares ends in the air, without a rail, above the button → the changed line and the button stay, the rest is set in two columns or 2 px smaller; where something does scroll, a 20 px fade.
2. [must] all, rows: three edges in one another: sculpted iron, inside it a bright 1 px line round the chosen row, inside that a coloured 1 px line round the picture, and the picture sits hard on the left rail → the iron row stays; the chosen one gets lit iron (gold on the inner lip) and its ground; the picture gets the `slot` with 6 px of air and no line.
3. [should] all: names in `#4f8dff` and `#4fd65a` are signal colours; on the chosen row blue on blue has only 4.2 to 1 → `#7fa6e6` and `#83bf78`, ground of the chosen row neutral brown.
4. [should] 390: the two buttons lie on the thorns of the panel's lower corners, 3 px from the rail → 12 px higher.
5. [should] 1280: the card holds six lines, below them 320 px of black → the thing itself, large, 220 px, turning, over its numbers; there is a finished model for each.
6. [should] all: the picture of the thing on pure black here, on a coloured glow in the bag → the same ground in both.

### dead: 6.5 REJECT
Works: the words, and that one falls without a table of numbers; the skull ornament carries the middle.
1. [must] all: "You have fallen" in red `#d02919` on a red picture with a red veil: 2.6 to 1 at all three sizes. The largest letters of the game sink into their ground → letters in bone `#e8d3a6` with old blood in the lower third, or keep the red and drain the picture first: saturation to 15 %, brightness to 40 %, so that only the words bleed.
2. [must] 844: the second line of the sentence lies on the upper nail and the rim of the great skill → words and ornament 30 px higher, the sentence in one line (560 px are free).
3. [must] all: the whole fighting interface stands behind it as if nothing had happened: full orbs (977, 973, 616), ready skills, Auto glowing, the counter 13 → everything but the orbs gone in .4 s, the life orb empty with a dark rest at the bottom.
4. [should] 844, 1280: the letters are a flat fill, while the title's letters are bone, wet and dripping → the title's material as a texture in the letters, two or three runs of blood from the lower edge.
5. [should] all: who did it, and that one gets up by itself, is not said → one line in `--dim`: "Wax priest. Up again in 3".

### hall: 7 REJECT
Works: the hero stands in the world, not in a box; name, vow, two sentences, one red plate. The twenty heads in iron rings are a row one wants to have complete.
1. [must] 390: the title lies on the hero's head. The foot of the "2" covers the crown of candles and the upper half of the helm, the thing one chooses a hero by → title half as high here (110 px wide, top left) or gone, the camera 12 % further back, the whole figure between y 60 and 400; the words begin under his feet, not over his legs.
2. [must] 390, 844, 1280: outside its own scene the title is torn: the left forearm fades out in the air, the right hand floats by itself beside the "2" → a second cut of the title without arms for every place that is not the title screen.
3. [must] 844: the right arrow's ring touches the frame of "Divine Smite" → arrow 24 px to the left.
4. [should] all: "Paladin" in lemon `#ffffad`; everything else is bone and gold → `#ffe9b8`, the class's colour only in the ring of the chosen head.
5. [should] 390, 844: the glow of the chosen head is greenish yellow and is cut off straight above and below by the strip → 20 px more height for the strip, glow `#d9a441`, radius 12 px.
6. [should] 1280, 844: the nineteen others are dimmed so far that the last eight at 1280 are brown discs on black → brightness 75 % instead of about 45; the tags of the four books as in *fight* 4.

### title: 8.5 APPROVE
Works: bone letters, a spine as the "2", the nailed eye, hands out of the blood, and the reflection under it. It is gruesome, it is made by hand, it is nobody else's; the 390 picture is a poster.
1. [should] 390, 1280: "Tap to enter" and "Press any key" sink to 2.9 and 3.7 to 1 while they breathe (844 shows them at 11.6) → never under 70 % of full strength.
2. [should] all: the foot of the "2" is crossed by even upright and level stripes and reads as tartan cloth, best seen at 1280 → muscle that runs one way, along the foot, with sinew ends; drips only over the lower edge.
3. [should] 844, 1280: the call lies in the reflection of the letters → 14 px lower, or the reflection dimmed behind it.
4. [should] 390: the thorn of the "V" is 3 px from the glass, the tail of the "R" 13 → 4 % smaller and in the middle.

## Painted and photographed icons beside each other

They do not stand beside each other yet. The painted ones (Paladin, Gunner, the locked grey ones too) have one large shape, one warm light and dark corners. The photographed ones of the Vampire have a small subject, often at the rim, coloured haze as a ground, raw red `#dc0000` or burnt white, and three times the hero himself as a tiny figure. The rose and the bath of blood ("Pool of Communion") show that the way works: thing large, in the middle, dark all round. The other icons need the same framing and one common grade; none needs another motif.

## Across all of them

1. [must] **Frame and ground do not fit each other.** Cards (*ask*, *boss*, *doors*): the ground is too small, 2 px of game shine through all round. Panels (*map*) and chosen plates (*options*, *skills*, *book*): the ground is too large, 2 to 6 px stick out with hard corners. It looks like one cause: the fill follows the box, not the rail → for every piece one number, "middle of the rail", kept beside the picture in `frames.py`, and the fill inset by exactly that.
2. [must] **What scrolls runs over the lower rail** and is cut through letters and pictures (*bag* 390 and 844, *skills* 844, *options* all, *book* 844; the same inside the card of *shop*) → the scrolling part ends 10 px above the inner edge of the rail, a 24 px fade to the ground, the rail above everything. With it 14 px of air at the sides at 390, where words and cells now stand 2 to 3 px from the iron.
3. [must] **Sculpted iron beside flat lines.** Blessings and tags with an orange stripe, the hero's gauges, the cells of the bag, the pictures in the shop, the chosen row, the chain in the book of skills, the progress line, the sliders, the roads and the places of the map: all are 1 to 4 px of even colour without light → five small pieces more from the same workshop: small rail, small slot, tag, chain link, map seal.
4. [must] **Choices without pictures.** Contracts, doors, debts: the three moments when the player decides are text in boxes, though things, places and faces exist as pictures → a rule: no choice without a picture of at least 40 px.
5. [should] **Pastel where blood should be.** Salmon and pink (`#ff9a7a`, `#fca38d`, `#ff6a48`, `#ff7a62`, `#ff5a5a`, `#ffcbad`) for danger, calls, the guardian's name, the flask, "Red Rain"; beside them lime, lemon and sky blue in names → one red for words (`#d8452e` on dark, bone on red ground), names in bone or gold, colours only as light and enamel.
6. [should] **Empty black.** *book* 390 (313 px) and 1280 (227 px), *skills* 1280 (350 px under the card), *shop* 1280 (320 px in the card), *bag* 1280 (150 px) → fill with what is chosen, larger; and where nothing belongs, let the panel end where its contents end instead of always taking the full height.
7. [should] **One face for everything.** The call, the question, the guardian, the card, the button and the level all speak in Cinzel small capitals of 17 to 28 px in the same cream; with a guardian there are five of them at once → blackletter for calls and guardians as for places and the dead (that is what the guide gives it to), Cinzel for names and buttons.
