# The veil, round 2: the Technical Art Lead

Judged from 25 stills at quality "Fast". Not seen, so not judged: motion (the fade, the sliding lock), the line at "Fine" and "Full" and under WebGPU, pale floors such as snow. Outlines are off until the player asks for them (the owner's rule); the line is judged as that option.

### LOCK: 9 APPROVE
Works: open, a small sister seal on the shoulder of Auto, covering nothing in any layout, 360x640 too; shut, a red disc in an iron rim in the corner, read at once on grass, green stone and brick, its shackle plainly closed. The L plate no longer covers the seal.
1. [should] PC, 1280x720: the L plate now floats free between Auto and the lock, touching neither → 3 px back towards the lock, so that it overlaps the rim as P does on Auto.

### VEIL+SETTINGS: 8.5 APPROVE
Works: the panel stands beside the rail and every word on it is whole; the black strip at the lower edge is gone; faded and locked pictures are clean to the last row of pixels; the locked question on an upright phone stands low and leaves the hero in sight; the words are clear.
1. [should] Settings, 844x390: "3 s", "5 s" and "10 s" have shrunk to boxes about 29 px wide, and "10 s" touches both sides; the style guide asks for 44 px → min-width 44 px for all four, and the label "Fade the interface" above them where the row is too narrow.
2. [should] Lower edge: of the empty experience rail the nine black ticks are left, a row of dark dashes over the grass → ticks at .35 instead of solid, or only over the filled part.
3. [should] PC, 1280x720: the two explanations say "touched", "touch" and "Tap" to somebody with a mouse, while the column beside them says "Click" → take the words from the same switch.

### OUTLINE (as an option): 7.5 REJECT
Works: the dark hair outside does its work, gold now holds on straw and lit brick; cart, sacks, jars, crate, woodpile and the shelf on the right are clean closed lines; no line runs over a wall any more.
1. [must] STILL, sewers (land2_2_faded): crumbs of line. In the heap at the left (about 70-130, 300-320) rows of dots and short dashes run inside and between the things; behind the candle stand (about 180-200, 340-360) and at the wall's edge (about 140, 5-30) small closed loops hang by themselves. At phone size it reads as yellow dirt. Full models did not cure it alone: the new depth test cuts the mask into slivers wherever something thin or ragged stands before it, and a line is drawn round each sliver (read from the code and the crops, not measured) → clean the mask before the line: no line round a patch less than 4 drawn pixels across (an edge pixel counts only if the mask is still covered 3 pixels further in), and gaps up to 4 pixels inside count as covered (widen the `slit` test from uLine + 2 to uLine + 4, diagonals too). Check that the cart's handles keep their line.
2. [should] Phones at "Fast": the line is not thicker than before. `Outline.width()` gives floor(1.25 x 1.15 + .4) = 1 drawn pixel, .87 px of the screen and not 1.25; by the same sum "Fine" gets 1.33 and "Full" 1.14, which is right → at ratios below 1.28 draw the second pixel at part strength (1.25 x ratio - 1, here .44). It reads as it is, but the owner asked for thicker.
3. [should] WebGPU still draws the line of a hidden thing through walls (`Outline.add`) → the same depth test there, or the two look different for no reason a player could know.

## Across all of them
1. One fault keeps the round open: the crumbs in the mask.
2. Seen in passing, not scored: the menu button with three bars is still dull brown beside five bone ones.
