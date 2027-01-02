# Three shields and the gear seen from behind: the Technical Art Lead

Second look, after the models were changed. Judged on the sheets, on enlarged crops and on a count of my own: how much of each shield one looks through, all three levels, from straight ahead and from 45 degrees to either side. Stills only: shimmer in motion was not seen.

| Open, in % (worst of -45 / 0 / 45) | near | middle | far | triangles |
|---|---|---|---|---|
| sunburst | 0.12 | 0.11 | 0.08 | 8733 / 3067 / 1032 |
| portcullis | 0.28 | 0.17 | 0.22 | 9456 / 3734 / 1296 |
| saint | 0.00 | 0.07 | 0.22 | 8866 / 5264 / 3785 |

### w_sunburst_shield: 8.3 APPROVE
Works: closed at every level, no seam at game size, the outline is unchanged.
1. [should] board, lower left, from 45 degrees (older): a pale blue streak a tenth of the width long on a straight step → flatten the step or give its edge the normal of the board.
2. [should] board, lower right along the rim, from 45 degrees: a hairline is open (0.12 %) → let the patch run 3 mm further under the rim.
3. [should] boss, far level (older): dark spot over about a third of it → rebuild it from the middle level.
4. [should] near level (older): 8733 triangles, over 8000.

### w_saint_shield: 8.4 APPROVE
Works: the specks at nose, hands and robe are gone; the ground is one piece and the face reads at once.
1. [should] weight, from the repair: the near level went from 5766 to 8866 triangles, over 8000; the far level has 3785, three times that of the other two shields, for a flat sheet → squares of 30 mm near, 60 mm in the middle, 120 mm far; drop those wholly hidden behind the figure.

### w_portcullis_shield: 7.6 REJECT
Works: near and middle level are right: an even, dark board behind the bars, no gap from either side.
1. [must] far level, left bay, along the whole inside of the frame: the cross bars now end short of the frame, and in the gap, about a twentieth of the width, stands a stack of thin dark notched strips. The far level of the first repair (`far.jpg`) had the bars running clean to the frame → take the far level of the first repair back, or keep every added piece at that level behind the back of the bars, and take a picture of it.
2. [should] far level (older): upright bars thin to threads, a white line on the third cross bar from above in the left bay → keep the width of the bars, mend the normals there.
3. [should] near level (older): 9456 triangles, over 8000.

### Gear drawn from both sides: 8.2 APPROVE
Works: the torn cover of the book is whole, the petals of the staff are there from every side, nothing in the twelve rows turned black or inside out.
1. [should] feather buckler, back: `both.jpg` shows a pale diagonal strip across the planks after the change. The picture is 21 seconds older than the last change of `surface.js`, which leaves out shields with a back of their own; this buckler carries that mark, so by the code the strip should be gone → take that row again and see that the strip is gone.
2. [should] cost: no measurement was shown to me of what drawing both sides costs on a phone → one run of `perf.js` before and after.

## Across all of them
One must: the far level of the portcullis.
