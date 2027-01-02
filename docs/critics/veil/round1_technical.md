# The veil, round 1: the Technical Art Lead

Judged from 18 stills. Not seen, so not judged: motion (the fade, the lock sliding), the settings on an upright phone and on a PC, the faded state outside the sewers, snow or other pale floors.

### LOCK: 8.5 APPROVE
Works: open, it is plainly a smaller sister of the Auto seal and hangs on its shoulder (above it in the thumb layout) without covering a skill, orb or the word; shut, it is the one saturated red disc in the picture, in the corner, read at once on grass, green stone and brick. Shape changes with colour (shackle open / shut).
1. [should] Open lock, where it meets Auto: its finger area (44 px, `.lock::before` inset -6px) reaches about 9 px into the Auto seal, so a tap on Auto's upper right edge locks the screen → push the area outward only, away from Auto (4 px less on the Auto side, 4 px more on the far side), or clip it at Auto's rim.
2. [should] PC, 1280x720: the L key plate covers the upper left of a 30 px seal and nearly touches the shackle → move the plate 6 px further up and left, or make the seal 34 px there.
3. [should] Shut lock on a phone without round corners (catacombs, 390x844): centre 30 px from both edges, drawn rim 10 px from them. Good; do not go closer.

### VEIL+SETTINGS: 7 REJECT
Works: faded and locked pictures run to the last row of pixels on every size, no bar, nothing left over; the timed question stands clear of the red lock. The settings section itself is clear: four times, one tick per piece, state shown by tick and colour.
1. [must] Settings, 844x390 with a notch: the rail on the left lies over the first 47 px of the panel. "Choose another hero", "Hands", "Walk and strike" and "What a finger does" lose their first letters. `css/ways.css` line 7 sets `left: calc(70px + var(--sl))` and `--sl: 0px` in the same rule, so left comes out as 70 px while the rail is 117 px wide → write `left: calc(70px + env(safe-area-inset-left, 0px))`, or keep the inset in a second variable (`--full-sl`) that the rule does not overwrite. The rule is older than the veil, but every tabbed panel on a notched phone has it.
2. [must] Lower edge while the interface is shown: the empty experience rail is a nearly black strip (rgba(6,3,2,.86), 6 px high, from 46 px to 344 px of 390) with square ends. It cuts the top off a jar and reads as what is left of the black bar the owner wanted gone → ground at .35 or less, height 4 px, no top border where it is empty, and the last 16 px at each end faded out with a mask.
3. [should] "Never" touches both sides of its 41 px box → min-width 56 px, or 6 px padding at the sides.
4. [should] The words under the times: "Nobody has touched the screen for so long: it goes." is hard to follow → "Fades when the screen has not been touched for this long. Any touch brings it back."

### OUTLINE: 7 REJECT
Works: gold is the right colour. It is apart from the hero's purple, the folk's green and the foes' red, and at real phone size sacks, cart, jars, barrel and bone heap are found at once on grass, green stone and dark brick. The number of lines is right: 4 to 9 in a picture, no clutter.
1. [must] Sewers, the two buckets at the lower left (land2_2_faded, about 370,640 and 330,750): the line also runs inside the thing, as double strokes, dashes and loose scribbles. The mask has holes there, probably from the coarsest level of detail that `Rims.shape()` picks (`lods[2]`) → use `lods[1]`, or the full model, for shapes whose mask is not closed; if that does not do it, fill gaps up to 4 px in the mask before the line is drawn. The cart, the sacks and the jars are clean.
2. [must] Everywhere on phones: the line is one pixel of the drawn picture, about .65 px of the screen in these stills, and .57 px at the phone's high quality (1.75). It thins as the quality rises, and by the candle heaps and the crate behind the lit candle stand it sinks into the warm light → tie it to the screen: `uLine` = max(1, 1.25 x drawn pixels per screen pixel) / size, and the same factor for the `slit` test; outside it a dark edge, 1 px, black at .45, so that it holds on light and warm ground. Not above 1.5 px: then it becomes a cartoon.
3. [should] Sewers, top right (land2_2_faded, about 1250,50): the line of a crate is drawn across the brick pier in front of it, so the pier looks breakable → for `breaks` leave out of the mask what lies more than .3 m behind the depth of the picture (the SHY test the other way round).
4. [should] Corners are stair-stepped (candle heap, hero): phones draw with msaa 0 → with the wider line of point 2, soften its outer half pixel.
5. [should] To check, not a confirmed fault: the tall candle stands in the sewers have no line. If a finger can break them they need one.

## Across all of them
1. Sizes that follow the wrong measure: the line follows the drawn pixel and not the screen, the panel a safe area its own rule has set to zero.
2. Dark ground under empty gauges: the experience rail is the last black strip at the lower edge.
3. Seen in passing, outside this round: the sixth menu button (three bars) is dull brown while its five neighbours are bone → same stroke colour as the others.
