# Interface, round 2: the technical art lead

Judged from the 56 pictures of `round2` (390x844, 390x664, 844x390, 1280x720, all at single density). Sizes are CSS px. Contrast is measured on the pictures: the lettering's own colour against the middle value of its ground. All 56 were looked at, and every fault below was checked on an enlarged crop.
What I read in the code because no picture shows it is marked *(code)*. No [must] rests on such a point alone.

| Screen | Round 1 | Round 2 | Verdict |
|---|---|---|---|
| title | 8.5 | 9 | APPROVE |
| hall | 7 | 8.5 | APPROVE |
| fight | 7.5 | 7.5 | REJECT |
| ask | 7 | 7.5 | REJECT |
| boss | 6 | 7 | REJECT |
| dead | 7 | 8.5 | APPROVE |
| doors | 7.5 | 7.5 | REJECT |
| bag | 7 | 7 | REJECT |
| skills | 7 | 7 | REJECT |
| tree | 6.5 | 8 | APPROVE |
| map | 7.5 | 8 | APPROVE |
| options | 7 | 8.5 | APPROVE |
| book | 6.5 | 7.5 | REJECT |
| shop | 7.5 | 8 | APPROVE |

Fight, ask, doors and book fail on one small thing each. With it cured they stand at 8 to 8.5 as they are.

### title: 9 APPROVE
Works: the logo stands clear of the edges at every size (13 px at 390), and the line that asks is readable at all four: 10.7, 6.6, 8.4 and 7.6 to 1.
Round 1: no [must].
1. [should] 390x664: "Tap to enter" stands on the brightest part of the reflection and is the weakest of the four at 6.6. → 24 px lower; there are 88 px of empty blood under it.

### hall: 8.5 APPROVE
Works: the hero faces us with his head free, "Close, steady, hard to kill" says in one line how he fights, and half a face at the edge says that the row goes on.
Round 1: logo on the head, 390: **yes**. Arrow on the deed, 844: **yes**.
1. [should] 390: the head of the mace touches the foot of the "2", so logo and weapon read as one thing. → Logo `width: 132px`, or the hero 14 px lower.
2. [should] 390 and 390x664: the arrows are gone and only 5 of 20 faces are to be seen; nothing says that one can swipe the hero. → "1 of 20" as a small pair of arrows with the number between them, 44 px high, at the right of the name.

### fight: 7.5 REJECT
Works: everything one presses is 44 px or more with 8 px between, "Auto" has room in its dish, the short phone gets two columns, and the keys stand on the controls at 1280.
Round 1: targets at 844: **yes**. The word "Auto": **yes**. Keys at 1280: **partly**, five of six buttons have theirs, the Reckoning has none.
1. [must] 390, the line "A chest may be fed. It may also bite" (y 594): the top spike of the great skill goes up through the word "fed". It is the round 1 fault of the dead screen in another place: iron through words. → In portrait `.vhint { bottom: calc(var(--u) * 4.3 + 16px + var(--sb)) }`.
2. [should] 390, "15 Slaughter" at the left: the new red `#e0503a` measures 2.6 to 1 on lit stone (3.6 at 390x664, 4.3 at 844 and 1280). 3 is the least for letters of this size. → `#ff7a5c`, or a soft dark patch behind it as under the notices.
3. [should] 1280: the button of the Reckoning is the only one without its key, though Settings names R for it. → The same badge, "R".
4. [should] 390: gauge names over lit stone 4.7 to 1 at 13 px, the smallest thing one reads in a fight. → A dark fade behind the whole block at the upper left, 55% to nothing over 40 px.

### ask: 7.5 REJECT
Works: heading on a ribbon, a picture on each card, "Pays 202 gold", and "Else this 7" on the one card that has the clock. I knew what would happen in half a second. The hero is free at all four sizes.
Round 1: hero behind the question, 1280: **yes**. The lozenge: **yes**. Cartoon skulls: **yes**.
1. [must] 844, upper left: when "The Heart wakes" appears under the face, the name and both gauges jump 53 px to the right (from x 70 to x 123) and back again afterwards. The words stand in the same grid column as the face and push it wide. The gauges are what one watches in a fight, and they may not move. → `.worked { grid-column: 1 / -1; position: absolute; top: 100%; left: 0; white-space: nowrap }`, and 13 px instead of 12.
2. [should] All sizes: the picture on a card with a short text ("No bet", "The Big One") stands up to 18 px lower than its neighbours. → Pictures on one line, `justify-content: flex-start`, and what is left over goes under the text.
3. [should] 1280: the horned skulls are 24 px wide in a card of 226 px. → 80 px pictures; the card may grow by 16 px.

### boss: 7 REJECT
Works: the bar covers no button any more at any size, the guardian can be seen between bar and hero at 390, and no question stands in the way.
Round 1: bar on the buttons, 1280: **yes**. Everything at once: **yes** at 390, **no** at 390x664. The thin bar without a name: **yes** *(code)*, it says "Stagger" and hides while empty; no picture shows it filling.
1. [must] 390x664, over the guardian's name (y 111): "The Heart wakes" fades out across the top of "The God Under the Lintel", and the gauges have jumped from x 76 to x 123 as in "ask". → The cure given there, and while a guardian lives these words go into the notices at the left.
2. [must] 390x664: name, bar, sentence, banner and the notice "Reach the guardian alive, Settled" all speak at once. The banner stands 6 px under the sentence and hides the guardian's body, and the plate of the notice (y 338 to 386) ends on the hero's own back. → Under 720 px of height the sentence goes when the banner comes, and settled debts wait until the banner is gone. Notices at most 170 px wide, one at a time.
3. [should] 844 and 390: the banner measures 4.4 at 844, the sentence 4.5 at 390, both on the red eye of the floor. → Banner `#ffc0a8`; behind both a soft black band of 40%.
4. [should] For round 3: a picture with "Stagger" at two thirds and one with "Broken".

### dead: 8.5 APPROVE
Works: who did it, what is lost, when it goes on, in this order; the title measures 5.7 to 1 where it was 2.3, and the dead fight behind it is still to be seen.
Round 1: words on the spikes, 844: **yes**. Red on red: **yes**. Killer, loss, clock: **yes**. The full orb: gone with the dock.
1. [should] 844 and 1280: the six buttons still glow behind the veil; at 390 they are gone. → Hide them everywhere.
2. [should] 1280: the three lines are 16 px under a title of 84 px. → 20 px from 1100 px of width on.
3. [should] What it costs *(code)*: `backdrop-filter: grayscale() brightness()` over the whole screen, over a canvas that is redrawn 60 times a second, for four seconds. → On quality "Fast" a plain veil of 80% black.

### doors: 7.5 REJECT
Works: this is now the best question in the game. Three places known by sight, the same lines in the same order on each, and the default wide at the bottom with its clock.
Round 1: the default is not named: **yes**. The doors cannot be compared: **yes**.
1. [must] 390 and 390x664, under the third card: the top spike of the great skill goes into the plate "Else this 15" and through the word "this". It is the most important sign on the screen. → The block 14 px higher in portrait (there is room at both heights), or the plate at the right end of its rail, `left: auto; right: 14px`.
2. [should] All sizes: "Pays the usual" is the one line that says nothing. → A number, as the others have one: "+0% finds", or the gold to be expected.
3. [should] 390: the second row of cards takes the portal's place, and only the upper half of it is left. → Pictures 32 px high instead of 42; the block is then 20 px lower.

### bag: 7 REJECT
Works: it opens on the best improvement with its percentage and a red button, every better thing has its number, the footer is pinned and says what it sells and for how much. At 1280 it is a real inventory.
Round 1: opens on the worn weapon: **yes**. The triangle: **yes**. The footer below the edge: **yes**. The soul before the hero: **yes**.
1. [must] 390 and 390x664, the card: of "Cruel First Communion Legguards" not one property can be read. At 390 "105 armour" is already fading out behind the buttons, at 390x664 it is the last line, half faded; at 844 two lines are left of seven. One is asked to press "Wear it" or "Sell for 859" on a name. Meanwhile 14 px lie empty under the buttons and lines of 15 px type stand 27 px apart. → Kind and gain on one line ("Legs, level 32 · 38% stronger"), the properties in two columns at 14/18 px, margins 4 px. Then the armour and all six properties stand in four rows, at 390 without taking a pixel from the grid. At 390x664 the hero gives up 30 px.
2. [must] All sizes: what changes against the worn thing, line by line in green and red, is not to be seen in any of the four pictures, not even at 1280, where a photograph of 195 px pushes it under the fade. The guide asks for it with every choice. → Straight after the percentage: "+60 armour, +22% damage, −4% attack speed" in their colours. At 1280 the photograph 120 px, at the right of the name.
3. [should] 390: the spiked halo stands on the ornament under the title and hides half of its skull; at both upright sizes its top spikes touch the title. → No ornament in the bag upright, and the hero 12 px lower.
4. [should] 390 and 390x664: "+1%" on three things has the same weight as "+38%". → Under 3% the plate without a green ground, in `--dim`.

### skills: 7 REJECT
Works: at 1280 all 36 deeds at one look, exactly as such a page should be; at 844 all three rows, card and switch without scrolling; "Level 7" and "No points left. The next comes at level 31" leave nothing open.
Round 1: third row cut, 844: **yes**. Points and what is lacking: **yes**. Contrast of the tabs: **yes**, 6.1 to 1.
1. [must] 390x664, the card: what the deed does cannot be read. "26 fall on the target area" is a ghost behind the icons, and "At rank 5" is not there at all. This is about the height a phone's browser leaves. And the third row, in which the chosen deed stands, is out of sight, so nothing shows what the card belongs to. → "No points left ..." takes 62 px at the foot and repeats "0 to spend" in the header: put "0 to spend, next at 31" up there and nothing below. That gives three lines of text. The four books in one row of 44 px, the open one with its name and the others with their first deed as a picture, win another 52 px for the third row. Scroll to the chosen deed when opening.
2. [should] 390: "At rank 5: 577–793" is half faded, though 44 px lie empty between the tree and the card and 28 px under the last line. → The same cure.
3. [should] 1280: the lower card is 195 px high and its left half is empty from the third line on. → Text 18 px, and beside "At rank 5" also what rank 10 brings.

### tree: 8 APPROVE
Works: the red way with its black edge can be followed at every size, names no longer lie on each other, "Your brand" stands under its star, and nail and sum sign say what they do, from 844 on in words too.
Round 1: names over points, 844: **yes**, but for one. Names through names, 1280: **yes**. Buttons on points: **yes**, there is a dark band, and the map can be pushed.
1. [should] 844: "The Cage, 8 of 12 to wake" covers 40 px of the way that has been taken. → The way counts as an obstacle for names, like a point.
2. [should] 390 and 844: the names of the other regions are 2.9 to 3.9 to 1 ("The Throat" 2.95, "The Heart" 3.4 and 3.6). 3 is the least at 20 px. → Opacity .8.
3. [should] 844: "The Heart" stands on the orange lung and "The Bellows" beside it over the ribs. → A name stays on its own organ, or a hair line leads there.

### map: 8 APPROVE
Works: one way out at the same spot everywhere, names on dark plates clear of their pins, the hero's face where they are, and a locked place says how it is opened.
Round 1: names on pins: **yes**. Two crosses: **yes**.
1. [should] 844: "Crowfield" is cut through its last letter by the card, and the lower half of "The Bellfounder's" sticks out over the card's upper rail like a ghost. → No name is drawn that the card or the header would cut; test its box against both.
2. [should] 390: the card takes 37% and ends in "Side ways", a gap, and a half faded "Crowfield". → The two names on one line behind the heading: "Side ways: Crowfield, Drownmill".
3. [should] 390, 844 and 1280: the arrow that closes the card is bare, 16 px of line without a seal, the only control so drawn. → The iron seal, 44 px.

### options: 8.5 APPROVE
Works: rails and nails instead of a browser's sliders, choices that are not taken at 6.0 to 6.4 to 1, all of it at one look at 1280, with the keys.
Round 1: the button behind the edge, 1280: **yes**. Rows cut and painted on the iron: **yes**. Contrast: **yes**.
1. [should] 844: "Choose another hero" takes 48 px for good out of 316, for something one does once a week; of "Picture" and "A line round" only the headings are left. → At this size into the header at the left, as "Choose for me" in the skills.
2. [should] 844 and 390x664: "Picture" and "For idle hands" end at a heading without a row under it. → 8 px less between the groups, so that the next row looks in.

### book: 7.5 REJECT
Works: nine debts with nine pictures, a trough under every one, and what a row and all nine pay in plain numbers with the thing itself beside it.
Round 1: third row cut and painted on the iron, 844: **yes**. Empty third and no reward: **yes**, at 390x664 one scrolls for it and the fade says so. No sign of a row of three: **yes** *(code)*, chain and "1 more" exist; no picture shows them.
1. [must] 844, "Kill the guardian in 80 seconds": the first line stands 1 px under the upper iron and "Not yet" is cut by the trough, the foot of the y is gone. "Use your signature 8 times" is as tight. → The three rows do not share the height equally: 26 px lie free under the last one. `grid-auto-rows: minmax(76px, auto)`, or the state at the right end of the trough's line.
2. [should] 390: "Kill 5 while nearly dead" and "Kill 20 while it is in you" come within 2 px of the iron at both sides. → 13 px in portrait, or 4 px less gap between the cards.
3. [should] 1280: "1 of 9" stands alone in the corner, far from what it counts. → Beside "All nine".
4. [should] For round 3: a picture with two settled in one row.

### shop: 8 APPROVE
Works: "45 → 47 armour" on one line, both buttons say what one gets and what it costs, the list shows that it goes on, and the chosen row is the clearest instead of the darkest (4.8 to 5.1 to 1, "Helm" 7.6).
Round 1: the line cut through, 390 and 844: **yes** at 844, **partly** at 390, where the third property is a ghost. Three whole rows and no hint: **yes**. The chosen row: **yes**.
1. [should] 390x664 and 390: at the short size not one property is shown and nothing says that there are any; at 390 "+7% cooldown recovery" fades out. → "Raised 0 of 20 times" to the right of "47 armour" on the same line. That wins 24 px at both sizes.
2. [should] 844, 390 and 390x664: names on two lines stand 2 px under the upper iron and have 8 px below. → 13.5 px type, and centre the three lines.
3. [should] 1280: the lower third of the card is empty. → What +5, +10 and +20 bring, as three lines.

## Round 1's [must] points, counted

37 points. Gone: 33, two of them seen only in the code (the name of the stagger bar, the sign of a row of three). Partly gone: 4 (the key of the Reckoning at 1280, the guardian's crowd at 390x664, names over the way at 844 in the tree, the third property in the shop at 390). Untouched: none.

## Across all of them

1. **[must] The short phone (390x664) is where it still breaks.** Fight, doors, map and options stand up well there. In the bag and the skills the frame holds, the footer holds, and the one thing that gives way is the text one came for. Rule: fix a least height for the text of a card (four lines, 80 px); what gives way first is the hero, then the grid, then repeated words.
2. **[must] Words crossed by the great skill's top spike,** in the hint (390) and in "Else this" (390, 390x664). The measuring tool sees boxes of controls and words, not the drawn iron. Give `.ult` its true reach in `tools/review/ui.js` (12 px over the ring) and it will find every one of them.
3. **[must] `.worked` widens the column of the face** and shifts name and gauges by 47 to 53 px, on every screen of the fight at 844 and upright. One line of style.
4. **[should] Faded text as a sign of "more" is good for a list, bad for a sentence.** A half faded number reads as a fault. In cards the fade should begin only between two lines, never across one.
5. **[should] What it costs** *(code)*: the orbs and the small map are canvases redrawn all the time inside a `filter: drop-shadow()`, so the shadow is worked out anew with every picture, three times. Paint the shadow into `orb_life.webp`, `orb_mana.webp` and `mini.webp` instead. The frames themselves are light: 311 kB for all of them.
