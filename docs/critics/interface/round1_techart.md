# Interface, round 1: the technical art lead

Judged from the 42 pictures only (390x844 and 844x390 at double density, 1280x720 at single density). Sizes are CSS px. Contrast is measured on the pictures: the lettering's own colour against the middle value of its ground.
What the pictures do not show and I worked out from the style sheet is marked *(reckoned)*; nothing marked so is a [must].

### fight: 7.5 REJECT
Works: orbs, slots and the ring of nails are real iron under one light, sharp at double density; life, mana and what is recharging read in half a second at all three sizes.
1. [must] 844, the six buttons at the top right, Flask and Auto: the touch box is 42 px, the iron one sees only 39 px, and they stand 45 px apart, so 3 px between them. 44 with 8 between is the rule. → In the block for heights under 520: `.seal` 46 px and `.btns { gap: 8px }`. Six of them then take 316 px and begin at about x 428, exactly where the guardian's name and bar stand (see boss). So keep four in the row (bag, skills, tree, map) and put Settings and the Reckoning under the map's ring.
2. [must] All sizes, Auto button: the word is 32 px wide in a dish of 28 px, so the A and the O lie on the moving gold ring. At 11.5 px it is also the smallest word on the screen, on the most important switch in the game. → Replace the word with a line icon (an open eye, or two arrows in a circle) at 48% like the others. Or a 54 px seal with the word at 12 px and the ring moved out to `inset: 4%`.
3. [must] 1280: keys exist for everything (1 to 6, space, I K N M R O), and not one is printed on a control. The guide asks for it, and Diablo and Path of Exile both do it. → A 16 px badge at the upper left of each slot and under each seal, Cinzel 700 11 px, `--bone` on `#160c08`, only for `(hover: hover) and (pointer: fine)`.
4. [should] 390, between the buttons in the column: 6 px of visible gap, 3 px between the touch boxes. → `gap: 6px`. The column grows from 291 to 306 px, and there is room down to the Auto button.
5. [should] 1280, top left: gauge names and buffs at 12.5 px on a computer, the same as on the phone, while the name beside them is 14.5. "Marks" and "The crown" are the smallest type on a 1280 screen that has room to spare. → From 1100 px width: names 14 px, gauges 110x10 px, buffs 14 px, face 72 px.
6. [should] All sizes, the lowest edge: the experience bar is 3 px high, has no name and no number. At 390 it is a gold crumb 2 px wide in the corner that reads as a drawing fault. → 5 px high with a 1 px `#6b4a2a` line on top and nine notches, so that an empty bar is still plainly a bar.

### ask: 7 REJECT
Works: three plates, one line each, a clock under them; the colour behind each card tells the bargains apart.
1. [must] 1280, middle: the hero stands behind the question. The heading "Something wants to come in" is written across the gunner's shoulders, and the cards cover the ground they fight on (y 397 to 535 of 720). → Do as at 844: stand the block at the left, `left: 12px; width: 480px; transform: none`, bottom as now.
2. [must] All sizes, the lozenge under one card: this is the answer that is taken when the clock runs out, and nothing says so. It reads as a pointer or a page mark; at 390 it is the same grey as the refused card. → Replace it with a small plate on the lower rim, 12 px Cinzel: "else this", and give that card alone the bright frame that `.taken` has at half strength.
3. [must] 844 and 1280, the horned skulls: flat, clean, cartoon skulls with round eyes and turquoise or yellow horns, beside photographs of real models everywhere else. They are the only drawings of that kind in the interface. "The Long Arm" is a 16 px skull under two hair-thin lines: at arm's length there is nothing there. → Photograph the horns the hero really wears (`tools/review/horns.js`) on the bone skull of the life orb, lit from the upper left. Fit the head to the same 30 px in every picture and let the horns be cropped by the card instead of shrinking the skull.
4. [should] 844: descriptions 12.5 px, names 13 px; at 1280 13 and 14. This has to be read in seconds during a fight. → 14 and 15 px. "Faster you, slower they" still fits a 137 px card on two lines.
5. [should] 390: "Nothing down. Pays 202" does not say 202 of what. → "Pays 202 gold", the number in `--gold` 700.
6. [should] 1280: the heading in salmon on the red-lit floor measures 3.8 to 1. → `#ffe0d2`, or a soft dark band 34 px high behind the line.

### boss: 6 REJECT
Works: the bar with the two spiked skulls is the best piece in the set, and the name reads at once.
1. [must] 1280, top right: the guardian's bar lies over the lower fifth of two buttons (Reckoning, Settings), and the right skull drives a spike into the Map button. Bar 320 to 960 px, buttons from 843 px. → `width: min(640px, calc(100vw - 890px))`, which gives 390 px here and the full 640 from 1530 on. Or hang the block at `top: 56px` as at 844 and lower `.bossed .call` to 27%.
2. [must] 390: name, bar, thin bar, sentence, banner, question heading, three cards and a clock are all up at once. The guardian himself has only the strip from y 230 to 465 left, with the banner across his chest. "One thing asks at a time" is the house rule. → No question may open while a guardian's call is up or in the first 6 s of the fight. In a guardian's fight the sentence goes after 3 s and the banner takes its place.
3. [must] All sizes, the thin bar under the guardian's life: no name, empty, 5 px high. It is how he is broken, the best moment of the fight, and nobody can know it. → 8 px high with the word "Stagger" (or the game's own word) at 12 px to its left, and a mark at the full end; when full it says "Broken".
4. [should] 844: the capital L of the name touches the rim of the Settings button above it (1 px apart). → `top: calc(50px + var(--st))`.
5. [should] 390: the sentence under the bar measures 4.5 to 1 on the red floor at 13 px, and the "Ward" plate stands under the left skull so that both read as one row. → Colour `#efe0c4`, and the buffs 10 px lower.
6. [should] 390, on a phone with a notch, when started from the home screen *(reckoned)*: the block moves down by 47 to 59 px, the banner at `top: 24%` does not, so "The choir finds its note" lands on the sentence. → `.bossed .call { top: max(24%, calc(180px + var(--st))) }`.

### doors: 7.5 REJECT
Works: three doors, three lines, and the title over the dead guardian is the strongest use of the type.
1. [must] All sizes: as in "ask", the lozenge does not say that the hero will walk through the third door by himself when the clock is out. Here it changes the evening, not a minute. → "Else this" on the rim and the seconds as a number at the right end of the clock, 14 px Cinzel.
2. [must] All sizes: the three doors cannot be compared. One card gives a level, one a Night and "+8% finds", one a joke. → The same two lines on every card, in this order: how hard (level, or Night) and what it pays (gold, finds, or "nothing, but safe"). The joke may come third, in `--dim`.
3. [should] All sizes: a card of 66 to 100 px with a third of it empty and no picture, although the map has a painted view of every place. → That view as the card's ground at 35% brightness, darker behind the words. The doors would be known by sight.
4. [should] 844: the clock's line runs through the top spikes of the life orb and of the great skill. → Raise the block by 10 px (`bottom: calc(var(--u) * 2.55 + var(--sb))`).
5. [should] 390: "Home, to the Hollow" and "Down again" fill their cards to within 5 px of the iron. → 13.5 px in portrait, or 4 px less gap between the cards.

### bag: 7 REJECT
Works: the hero alive between ten worn things. The rarity colours in the grid are clear and the item photographs are crisp at 57 px.
1. [must] All sizes: it opens on the weapon already worn, and nothing on the card says so. With a dozen new things in the bag the first question is "what is better?", and the screen does not answer it. → Open on the best improvement in the bag, with its percentage, the lines in green and red and "Wear it" in view. If a worn thing is chosen, write "You wear this" in `--gold` where the percentage would stand.
2. [must] All sizes: the green triangle is 12x6 px and says only "better", the same for one percent and for forty. Six at once at 1280 and eight at 844 do not tell you where to begin. → A plate at the corner: "+12%" at 11 px 700, `#8fdc8a` on `#0a0605`, and the best one of each kind brighter.
3. [must] 390 and 844: "Wear what is better", "Sell the rest" and "Numbers" are below the edge, and nothing says there is more. The row is simply cut by the iron. → Pin that footer to the lower edge of the panel (48 px) and let only the grid scroll above it, fading over its last 24 px.
4. [must] 390: a violet lost soul as tall as half the hero hovers in front of the chalice and the hand that holds it, which is one of the things you came to look at. → Hide souls, pets and effects while the bag is open.
5. [should] 1280: the lowest quarter of the right side (y 560 to 700) is empty while the hero's numbers are folded away behind one small word. → From 1100 px width "Numbers" is open.
6. [should] All sizes, worn things: rarity is only a faint tint behind the picture; in the grid it is a 2 px line. The same purple is loud below and all but gone above. → The same 2 px line inside the iron of the worn slots.

### skills: 7 REJECT
Works: the lit chain down the tree and the grey of the unlearned are understood without a word; "At rank 5: 577–793" is just what one wants to know.
1. [must] 844: the third row's names are cut in half on the iron ("Heaven's Fury"), "Choose for me" is not to be seen, and nothing says that one can scroll. → There are 316 px under the title: tabs 40 px, icons 46 px, row padding 4 and 6 px, and all three rows with their names fit. The switch goes into the header, at the left.
2. [must] All sizes: nowhere does it say how many points there are to spend, not even "none". And an unlearned deed does not say what it lacks. → At the left of the header, where the bag has its gold: "0 points". On the card of a locked deed, one line: "Needs level 16 and Chains of the Host".
3. [must] All sizes, tabs that are not chosen: `--dim` on the grey plate measures 4.1 to 4.25 to 1 at 13 px. Three of the four books look switched off. → `#cdb893` (6 to 1), and the same in Settings and in the Reckoning.
4. [should] All sizes: the names of unlearned deeds hang 5 px lower than those of learned ones in the same row. An empty badge keeps its place in the grid. → `.node em:empty { display: none }`.
5. [should] 1280: 9 of 36 deeds are shown, and below the card half of the right column is empty. → From 1100 px all four books side by side, each 3x3 at 54 px (4 x 265 px), the card across the whole width beneath. A build should be seen at one look.
6. [should] All sizes: 1, 7, 16 at the left are bare grey numbers. → "Level 7" for the first use, or the word once over the column at 13 px.

### tree: 6.5 REJECT
Works: nobody else has a skill tree nailed into a flayed god; the red way of what is taken is plain at 1280 and at 844.
1. [must] 844, the opening view: names lie over what they name. "The Bellows", "The Cage" and "The Heart" with their counts cover a dozen points, and "Your brand" stands directly under "The Bellows" as if it were its subtitle: 80 px below its own star and straight across the star of another class. → At this distance give region names 60% opacity and 20 px instead of 28 px, with the count only for the region under the middle of the screen. "Your brand" is drawn last, always 6 px under its own star, and pushes other names away.
2. [must] 1280: the names of the great points run through points and through each other ("Turns with It", "The Storm Vessel" under the red way, "The Pack Eats First" across the Ranger's ring, "Lightning Rod" under "One Shaft, One Name", "Full Magazine" into the brand). → A test for overlap before drawing: the order is brand, keystones, great points; try under, over, right, left; what finds no place is left out until one comes closer.
3. [must] 390 and 1280: the round buttons stand on points and on names ("The Spine, 6 of ..." is unreadable at 390, "Drille..." at 1280), and those points cannot be tapped. → A dark band behind the column (64 px, black at 85% fading to nothing), and the map can be pushed at least 80 px beyond every edge.
4. [should] 390, opening view: small points are 11 px wide and stand 22 px apart, half of what a thumb hits. → Take the nearest point within 24 px and show a ring round it with its card. If two are within 24 px, come closer first.
5. [should] 390: the way taken is red on a red heart and disappears between "Your brand" and the Monk. → A 2 px black edge on both sides of the red line, and the core `#ffd98a`.
6. [should] All sizes: the arrow on a line means "To the nails" and the four lines "What the nails give"; as pictures they say "download" and "text". → From 844 up the words stand beside them; at 390 a nail for the first and a sum sign for the second.

### map: 7.5 REJECT
Works: the painted country with the gold road is the most beautiful screen after the title; the card answers where, who, how big.
1. [must] All sizes: the name of a place lies across the lower rim of its pin ("The Ruined Temple" by about 5 px at 390, 844 and 1280). → Move the name down by 8 px, and a dark plate behind it (`rgba(8,4,3,.7)`, 3 px 8 px): on the bright cornfield "Crowfield" is the weakest.
2. [must] 390, 844 and 1280: two crosses. One in a seal closes the map, one bare closes the card, and at 844 the bare one stands where every other screen has its way out, while the real one is in the middle of the picture (x 452). A thumb that has learned "top right" closes the wrong thing. → The seal always at the top right edge. The card has no cross but closes with a tap on the map or a 44 px arrow downward or to the right.
3. [should] 390: the card takes half the screen and only one of 18 places is left to see, without a way to any other. → Card at most 38% high: guardian, foes and size first, the story after "more". Centre on the pin 25% from the top so that Herrington Hollow is in the picture.
4. [should] All sizes: "You are here" is a button in the shape and size of the red one, but grey and dead. → A line of text with a gold pin, no frame; the frame is for what can be done.
5. [should] All sizes: the brown ground of the card shows 6 px outside its iron frame, as a flat box with square corners. → `background-clip: padding-box`, as the `.plated` pieces have it.
6. [should] 1280: the guardian is "The Breathing Lintel God" here and "The God Under the Lintel" on his bar in the fight. → One name in both.

### options: 7 REJECT
Works: the sliders with iron knobs are a joy, everything is said in plain words, and the switches are 44 px.
1. [must] 1280, lower left: a button lies behind the lower edge, and 2 px of its rim show like a drawing fault. There is no sign that one can scroll, so whatever it does is lost on the computer. → 130 px are free in the left column under "Pinch, or turn the wheel": put it there.
2. [must] 844 and 390: the last visible row is cut through the letters and painted over the iron ("Motion", "Outlines"). → The scrolling part gets its own box inside the frame, with a fade of 24 px at the lower edge while there is more.
3. [must] All sizes: choices that are not taken measure 4.0 to 4.3 to 1 at 15 px. → `#cdb893`.
4. [should] All sizes, "Outlines": "Hidden" stands lit beside "Never" and reads as "the outline is hidden". The explanation is a grey line under the last row, off the screen on both phones. → Rename it "Behind walls" and put the explanation under the heading.
5. [should] All sizes: "Vermin" appears twice with different meanings. → "Vermin about" with never, some, many; "Vermin" under Outlines.

### book: 6.5 REJECT
Works: nine debts on nine plates, and what is settled glows; the idea is there in one look.
1. [must] 844: the third row is cut, and its plates are painted over the panel's own iron frame, which shows only as stumps between them. → The scrolling part gets its own box inside the frame. And make it fit: tabs 40 px, plates 78 px, the explanation in the header at the left; nine plates then need no scrolling.
2. [must] 390 and 1280: the plates end at y 515 of 844 and at 477 of 720, and more than a third of the screen is black below them, while the most important thing is missing: what a row pays and what all nine pay. "Something back" and "well" are not an offer. → Below the nine, two plates with picture and number: "A row: 1,200 gold and a shard", "All nine: a unique". Diablo III shows the reward before the task.
3. [must] All sizes: three in a row pay, but no row is drawn. With two settled in one row, nothing says "one more". → A 3 px gold chain between settled neighbours, and "1 more" on the missing plate.
4. [should] 390: debts in Cinzel 12.5 px, below the smallest size for anything one reads. At 1280 the state stands in 13.5 px on a plate 360 px wide. → 14 px at 390, 18 and 16 px at 1280.
5. [should] All sizes: an unfinished debt has no track under its progress line, so "0 of 3" and "Not yet" look alike. → The full width in `#2a1812` beneath, 5 px.
6. [should] All sizes: "The Reckoning" is both the title and the first tab. → Name the tab "Debts".

### shop: 7.5 REJECT
Works: the smith himself at his anvil, the list, the card with what is now and what will be, one red button that says what it does and costs. The best built of all the panels.
1. [must] 390 and 844: the card is cut through the middle of a line ("+10% resistances", "+7% cooldown recovery"), and there is no sign that it scrolls. → Put "45 → 47 armour" on one line, which wins 30 px and lets all three lines stand. Beyond that, a fade of 20 px.
2. [must] 390: the list shows exactly three whole rows, with a clean edge under the third. Nothing says that there are at least five more (1280 shows eight). → The picture of the smith 200 instead of 253 px high, rows of 56 px: four rows and the head of a fifth, and the cut one says "go on".
3. [must] All sizes: blue names on the blue row that is chosen measure 4.2 (390) and 3.85 (1280), and "Helm" in grey 4.1. The chosen thing is the hardest to read. → Rows on `#0d0706` with the rarity only as a 3 px line at the left; chosen means the bright frame, no tint.
4. [should] All sizes: "Five times, 3,416 gold" does not say what one gets. → "To +5, 45 → 54 armour" over the price.
5. [should] 844: the first line of a name touches the upper line of the chosen row. → 4 px more height, or 13.5 px type.
6. [should] 1280: the card is 517 px high and two thirds of it are empty, while the eighth row of the list loses its lower rim. → A large photograph of the thing there, 180 px, turned to the light.

### dead: 7 REJECT
Works: blood red, the blackletter, one dry line. It has the right silence.
1. [must] 844: the last line runs into the great skill. A spike goes through "that" and the ring touches "again". → `.fallen .dock { opacity: .25 }` and the block 40 px higher (`place-content: start center; padding-top: 22vh`).
2. [must] All sizes: the title is `#d22818` on red that is not much darker: 2.3 to 2.5 to 1, where 3 is the least for large letters. → The middle of the veil from 35% to 75% black, the letters `#ff4a30`. The blood round about stays as red as it is.
3. [must] All sizes: it does not say what killed the hero, what is lost and when it goes on. → One line of 15 px: "Killed by a wax priest. Nothing is lost." and a clock like the one under the questions. Every game of this kind names the killer.
4. [should] All sizes: over the words "You have fallen" the life orb stands full, at 977, 973 and 616. If that is not only the way the picture was taken, it is a [must]. → Empty the orb to 0 at death.
5. [should] 390: the title ends 17 px from the Reckoning's button, and the whole interface glows dimly behind. → Hide the column of buttons and the red numbers; nothing there can be used.

### hall: 7 REJECT
Works: at 1280 this is a real choice of hero: the figure large, the words in order, one red button, all twenty faces in one row.
1. [must] 390, top: the "2" of the logo stands on the hero's helm and hides the head and the candles of his crown. It is the one screen where one looks a hero in the face. → Logo `width: min(38vw, 150px)` at the top left, or lower the figure by 90 px (there is room, his feet are in the dark behind the words). And let him stand facing us, not turned to the side as in this picture.
2. [must] 844: the right arrow overlaps the frame of the great deed and touches the line of "Radiant Ascension". → `.ar.r { left: 45% }` below 520 px height.
3. [should] 390 and 844: 6 and 16 of the twenty faces are visible, the row ends at the edge, and the rest are unknown. → A half face at the edge (at 844 the last one fits exactly) and a fade of 30 px; "1 of 20" under the arrows.
4. [should] All sizes: "Judgement, from halo" is not a sentence for somebody who is choosing a hero for the first time. → What the deed does, in twelve words, and how the hero fights: "close, slow, hard to kill".
5. [should] All sizes: the faces that are not chosen are dimmed to 62% and lose their colours (3 to 1); in the row the classes look alike. → 85%, and the ring round the chosen one does the rest.
6. [should] 1280: the levels and names of heroes already played appear only after choosing. → A level badge on the face, as in the fight.

### title: 8.5 APPROVE
Works: the logo is what the owner asked for: flesh, bone, dripping, mirrored in blood; it reads at 390 as well as at 1280.
1. [should] 390 and 1280: "Tap to enter" breathes down to 38% and then measures 2.9 and 3.6 to 1. At that moment the only instruction on the screen is gone. → `@keyframes breathe { 50% { opacity: .7 } }`, and at 390 18 px instead of 15.
2. [should] 844 and 1280: the line stands in the middle of the bright reflection. → 12 px lower, or a soft dark ellipse behind it.
3. [should] 390: the upper half of the picture is empty and the logo's points come within 4 px of the left edge. → Logo 6% smaller, 60 px higher.

## Across all of them

1. **[must] Panels cut their content on the iron.** Settings, Reckoning, skills and bag at 390 and 844, a button at 1280: rows are sliced through the letters and painted over the frame, and nothing says "there is more". One reason: the panel itself scrolls, so its content runs over its own border. One cure: the frame stands still, an inner box scrolls, with a fade of 24 px at the edge where more is waiting. Pin what acts (footers, switches) to the lower edge.
2. **[must] What happens by itself is not said.** The lozenge under a card is the answer that will be taken; the thin bar is how a guardian breaks; the green triangle is an unknown gain; the hero dies and nobody says of what. In a game that plays itself these are the most important signs. A word or a number on each.
3. **[must] `--dim` on the grey plate is 4.0 to 4.3 to 1.** All tabs and all choices that are not taken, at 13 to 15 px. Use `#cdb893` on plates and keep `--dim` for the near-black ground (6.6 and more, that is fine).
4. **[must] Things lie on each other where a bar, a name or an arrow grows.** The guardian's bar on three buttons (1280), the logo on the hero's head (390), the arrow on the deed (844), the last words on the spikes (844), names on pins and points (map, tree). `tools/review/ui.js` could compare the boxes of all visible controls and words and fail on any overlap.
5. **[must] The computer gets the phone's screen, stretched.** At 1280: gauge names of 12.5 px, 9 of 36 deeds, folded numbers beside an empty third, 36% of the Reckoning black, and no key on any control. Two rules from 1100 px on: type one step larger, and what is folded away on the phone is open.
6. **[should] The way out is not always at the same spot.** Panels: a 44 px seal at the top right. Tree: a 46 px one. Map: at 844 in the middle of the picture, with a second, bare cross in the corner.
7. **[should] Type under 13 px in things one reads:** gauges, buffs and the questions at 844 (12.5), debts at 390 (12.5), Auto (11.5). The guide's own floor is 13.
8. **[should] Test a fourth size, 390x664** *(reckoned)*: that is about what a phone's browser leaves between its own bars. The buttons at the right end at y 401, and the cards of a question begin at about y 315, so the third card, the one that is taken by itself, would lie under Settings and the Reckoning.
