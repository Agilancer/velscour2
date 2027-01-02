# The veil, round 1: art direction and mood

Judged from the pictures in `court` (390x844, 844x390, 1280x720, thumbs, two other lands), at full size, in crops and at phone size. Positions are in pixels of the pictures (two to a CSS pixel).

**Not shown, so not judged:** `2_faded` exists for one land and one size only (844x390, red brick); `4_settings` for 844x390 only. The fading itself (.8 s out, .14 s back) and the flare of the lock are motion and cannot be judged from stills.

| | Mark | Verdict |
|---|---|---|
| Lock | 7.5 | REJECT |
| Faded picture | 7 | REJECT |
| Outline | 7 | REJECT |

## Lock: 7.5, REJECT

**Works.** Open, it is right (8.5 by itself): the same riveted ring, the same black leather, the same bone line as the menu buttons; it hangs on Auto's shoulder as if forged there and covers nothing in any of the four layouts. Shut, it is found at once, in the corner, and is the same glass as the life orb.

**Problems**
1. **Must. Shut, the iron is gone.** The red glow (`0 0 9px 1px`, 60 %) is painted over the ring, which turns a flat dusty pink, its rivets and gilt lip lost. Next to the open lock it is a button from a phone's menu. Keep the glow off the ring: put it behind the seal at 35 % or less, and let the ring show the same grey-brown iron and gilt inner lip as when it is open.
2. **Should.** The red is candy: one soft gradient from `#ff4a34`. Start at about `#d8301f`, be at `#8f0f0b` by 60 % and `#3a0403` at the rim, with one small hard highlight upper left, as on the life orb.
3. **Should.** The closed padlock is a filled cream block with a paler pink panel inside; the open one is a line drawing. Fill the body at .28 to .45 as in the open state, or carry the cream flat to the edge so that no inner panel shows. Keyhole as it is.
4. **Should.** 1280x720: the L cap covers about a fifth of the red lock and is louder than its ring. Move it 6 px up and left, or to 70 % of its size.

## Faded picture: 7, REJECT

**Works.** This is the best the game has looked. Nothing is left over: no shadow of a panel, no ghost of a gauge, no stray number, in every locked picture and in the one faded picture there is. The ground runs to the last row of pixels: brightness sampled at ten heights over the last 100 rows shows no black step, only the vignette.

**Problems**
1. **Must. A question lies on the hero.** `5_asked_390x844`: "Which?" and the two cards fill y 826 to 1030 of 1688 (49 to 61 %) and cover him from the chest down; the same in `land2_5_asked_390x844` and, from the belt down, in `5_asked_1280x720`. On a phone on its side the cards stand beside him, which is right. Everything below is empty, because what the cards made room for has faded. It breaks "the middle third is always free" at the one moment the player looks. While the veil is on, set the block so that its lower edge is 90 to 110 CSS px above the glass (clear of the lock), and leave at least 40 CSS px between his boots and the title.
2. **Must. With the interface shown there is still a black strip at the bottom.** The empty experience rail is 5 to 6 CSS px of near-black (brightness 15 against 50 of the ground just above it in `1_shown_390x844`; 7 against 24 on its side). In `land2_1_shown_390x844` it runs from edge to edge: exactly the black bar the owner asked to be rid of, only thinner. Make the empty part see-through (black at 30 % or less) or 2 px high, and let only the gold that is earned be solid.
3. **Should.** The "Which?" strip ends softly left and right but is cut like paper along its top edge, at every size. Fade the top over 12 to 16 px and go to about 60 % black.

## Outline: 7, REJECT

**Works.** In the wheat one sees at a glance what breaks: sacks, cart, jars, barrel. Thin, no glow, no pulse: it does not cheapen the mood, and purple against gold never confuses hero and thing. The colour is right. Contrast of the line to the ground, median / brightest hundredth: green stone 9.3 / 3.7, red brick 5.0 to 7.8 / 2.3, wheat 6.5 / 1.9. Gold stays.

**Problems**
1. **Must. It does not tell the truth everywhere.** `land2_5_asked_390x844`: the burning candle cluster at (555, 1250) has no line, while what looks like the same thing at (135, 85), farther from the hero, has one. A line that is sometimes missing teaches that it means nothing. Find out why (is the choice of the nearest stale while a question stands and the picture has moved up?). If that one cannot be broken, it must not look like one that can.
2. **Must. On thin and open models it frays.** `land2_2_faded_844x390`, the buckets at (370, 645) and (330, 740): two and three broken lines inside the rim and a comb of loose dashes under it. Draw the outer silhouette only: close holes narrower than 4 px in the mask and drop pieces of line shorter than 6 px.
3. **Should.** On lit brick and round candles (455, 660) the gold sinks into flame and glow. A dark line of 1 px at 50 to 60 % black outside the gold lifts it off wheat, brick and candlelight alike, without more brightness.
4. **Should, check.** The tall candle stands in `land2_2_faded_844x390` (350, 220) and (1350, 360) have no line, though `t_candelabra` and `p_candle` are in `brittle.js`. If these are those, they need one.
5. **Should, check.** `5_asked_1280x720`, the jar at (815, 355): the line stands about 15 px above its lid, as if it were drawn round another position or another shape. Line and thing must be one.
6. **Should.** Vermin (`candle` #ffe08f) and things that break (`gold` #ffc82e) are neighbours; on a phone they are one colour. Move the vermin towards bone white or bile.

## Seen in passing, not in the marks

- The last menu button shows three hollow brown boxes instead of three bone bars, in every `1_shown`. It looks broken beside its five neighbours.
- `land2_4_settings_844x390`: the rail on the left lies over the panel ("Choose another hero", "...nds", "...hat a finger does" are cut). Either the picture was taken while it slid, or the panel does not make room: look again. "Never" touches the iron on both sides: widen that button by 12 px or so.

**For round 2 please show:** `2_faded` at all sizes in wheat and green stone, a question while locked, the buckets and candles close up, the shut lock beside the life orb.
