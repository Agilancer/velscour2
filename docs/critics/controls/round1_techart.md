# Controls, round 1: the Technical Art Lead

Judged: the 50 pictures of the court and the code of 40cc2d5. The working tree was being changed while I judged (hands.js, main.js, hero.js, vigilhud.js at 13:53, focus.js and godtree.js at 14:00); where that already cures a point, it says so. Sizes are CSS pixels.

| Thing | Score | Verdict |
|---|---|---|
| 1 sticks | 8.5 | APPROVE |
| 2 below | 7 | REJECT |
| 3 thumbs | 8.5 | APPROVE |
| 4 pad_fight | 6.5 | REJECT |
| 5 pad_panels | 7 | REJECT |
| 6 settings | 7.5 | REJECT |
| 7 tap | 8 (as committed: 6.5) | APPROVE |

### 1 sticks: 8.5 APPROVE
Works: iron, claws and thorns of the same hand as the orbs; 90 px of ring in 104 to 107 px of target; the skull and the skill's own picture tell the two apart at once; the ember shows the side; pointer cancel, blur and a turned phone all let go.
1. [should] both sticks while a question stands (`.asking .stick:not(.held) { opacity: .42 }`; doors_390, ask_390x664): on the pale star floor and on blood the ring dissolves into the pattern, and the fight goes on meanwhile. The strike cannot come to the thumb as the walking stick does, so it must be seen → `.asking .strike:not(.held) { opacity: .66 }`, walk .5; under both a ground: `.stick::before` last stop `.82` → `.92`.
2. [should] hands.js `walking()` and main.js `touch`: a second finger on the picture within 260 ms of the first, before the first has gone 12 px, makes a pinch; `H.let()` drops the walk and the thumb that stays down never walks again until it is lifted → if the first finger is the walking one and the second lands right of .5 w, treat it as a tap; or give the walk back when the pinch ends with one finger left and less than 12 px of change in span.
3. [should] `.stick u` has `mix-blend-mode: screen`, and `.stick` is no stacking context while it rests at opacity 1: the nearest one is `#ui`, so the browser has to compose the whole interface as one group over the 3D picture in every frame. Read from the code, not measured → `.stick { isolation: isolate; }`.

### 2 below: 7 REJECT
Works: at 844x390 and 1180x820 everything has its place, nothing under 44 px, questions stand clear of both sticks, the middle is free.
1. [must] upright, 390x664 (fight_390x664): the hero is gone. Hint, Auto and the great skill lie exactly where he stands; of him only the points of the crown show at y 342. In tap mode, with Auto over the orb, he stands free at the same size. Upright in a guardian's entrance (boss_390) he stands at y 512 to 584 behind two loot tags, his feet between flask and Auto → lift the picture for the taller block. main.js `camera`: `y: (this.hud.lean?.y || 0) + (tall && this.hands.sticks ? (st.h < 720 ? .12 : .03) : 0)`; hud.js `boss()`: upright with sticks `y: -.05` instead of `-.13`; and hold loot notes while `this.foe?.born > 0`, as is done while a question stands (`later`, `told`). Test: his box on the glass must not cross `.auto`, `.flask`, `.ult`, `.vhint` or `.feed` at 390x664, 390x844 and 360x740.
2. [must] siege on a small phone lying (from the code, no picture was made): `sealsAt` puts the three orders at x 32, y .31 h + 54 i; under 785 px of width `--up` lifts the walking stick to meet them. At 667x375 the third order (32, 224) lies wholly inside the stick (67, 228, radius 53) and the second touches it; at 740x360 the third overlaps by 23 px → where `w < 785` with sticks and the row below, lay them side by side: `[x + i * s * 2.35, h * .28]` (bottom edge at y 128, stick begins at 175), `.streak` and `.feed` below them. Take hollow_bastion at 667x375.
3. [should] orders and the stick share the left side: `H.down()` takes the finger first, the order comes only from `rest()` and only within 240 ms and 12 px. A slower press gives no order, and the stick jumps under the thumb each time → at the top of `down(e)`: `if ((G.siege || G.ship)?.sealHit?.(x, y)) return false;` (the same radius as `tap`), so that `poke` answers at once.
4. [should] ask_667: the title breaks into "Something wants to come / in", one word alone, and its dark band begins on the feet of "The crown" → in the block for max-width 740: `.sticks:not(.thumbs) .vask h4 { font-size: 16px; white-space: nowrap; }`; where it still breaks, `text-wrap: balance`.

### 3 thumbs: 8.5 APPROVE
Works: this is a full touch layout as one expects it: 46 px slots with 10 px between, all within 153 px of the thumb, life and mana together in the middle, the hero free at 667, 844 and 1180, the map's buttons out of the way.
1. [should] sky_lanes_thumbs: a long call (520 px wide, y 75 to 92) runs over the settings button, which stands at x 640 to 680 in the second row only in this layout → landscape, max-height 520: `.thumbs .call { left: calc(213px + var(--sl)); right: calc(212px + var(--sr)); padding: 0; }` (the measure of `.bossed .call`, made for the same gap).
2. [should] fight_844_thumbs: the hint stands on the axis 375, orbs and Auto on 422, 47 px beside each other → `.thumbs .vhint` padding `0 calc(235 * var(--q))` on both sides; the longest hint still fits left of the ring.
3. [should] on a tablet the walking stick lives at y 530 with the row below and at y 728 round the thumbs. On a phone both are the same place (67, 324 and 71, 321) → at min-height 521 use one `bottom` for both.

### 4 pad_fight: 6.5 REJECT
Works: the right letters on all three makes, colour and shape together, on what they press; the cards ask for the cross; a battery that dies stops the game; dead zones .20 and .28 and triggers at .4 are sound.
1. [must] every cross on a button or a card lights the ARM OPPOSITE to the one that works (enlarged from fight_844_pad.ps, ask_844_pad.ps, ask_1280_pad: bag, which is left, lights the right arm; debts, up, lights the lower; Auto, down, lights the upper; the left card lights the right arm, the right card the left). Whoever presses what is lit takes the wrong card. The orders in the siege, drawn by `arm()`, are right, so the two contradict each other in one picture. The cause: `conic-gradient(from 135deg ... 270deg)` lights 45 to 135 degrees, which is right, not left → in controls.css line 53 use `background: linear-gradient(90deg, #ffe2a0 34%, #6b563c 34%)`; the turns `--b` 0, 90, 180, 270 for left, up, right, down are then correct. It also ends the arm square: the pointed wedge of now reads as an arrow the other way.
2. [must] hands.js `poll`: `mapping` is never asked. On a controller or wheel without the standard mapping, triggers often rest at -1 on axis 2 or 3: `live` is then true for ever, the right stick reads as pushed fully, `use('pad')` comes in every frame, the hero strikes one way without end and neither mouse nor finger gets its interface back → for `p.mapping !== 'standard'`: `live` from buttons only, axes 2 and 3 count as 0 until both have been seen within .15 of zero, and `use('pad')` only from a button or axes 0 and 1.
3. [should] size: 21 px with 12 px letters on every glass, while the slots grow from 46 to 72. At 1920x1080 on a sofa that is 1.9% of the height → `--g: clamp(21px, calc(var(--u) * .4), 30px)` for height and min-width, letters `calc(var(--g) * .57)`, the cross `calc(var(--g) * .7)`; the same factor in `arm()`.
4. [should] Nintendo shows two squares and three lines for the map and the settings (fight_390_pad.ni); on that controller they are minus and plus → `[data-pad=ni] samp[data-b=view]::after { content: '\2212'; all other drawing off }`, menu `'+'`.

Not counted: sky_lanes_pad (cannon under the debts button) and hollow_bastion_tall (Rampage over the first order) were taken at 13:00 and 13:01, before the change of 13:02 that moves both; the code is right now. Take them again. The hint across the hero's chest at 1280 stood there before.

### 5 pad_panels: 7 REJECT
Works: the golden frame is the best part: seen at once, stays through a rebuilt panel, never lies half under the edge; LB and RB at the ends of the row of six at the left edge explain themselves.
1. [must] upright with a controller (reach_bag_390x844 and reach_options_390x844 in scratchpad/h2, 13:05; the CSS is the same today): the rules for the glyphs of `.ways` are written for the upright list at the left edge but hold everywhere. In the bar at the foot L1 and R1 stand one over the other in the middle, R1 on "The God" and "Debts", and the 32 px of padding push all six words through the bottom of the glass, where they are cut in half → keep those rules in `@media (orientation: landscape)`; upright: `[data-by=pad] .ways { padding: 0 34px var(--sb); } .ways samp { left: 6px; top: calc(50% - var(--sb) / 2); transform: translateY(-50%); } .ways samp:last-child { left: auto; right: 6px; bottom: auto; }`.
2. [must] map and great tree (map_1280_pad, tree_1280_pad): no glyph on anything inside: the cross to close has no B, plus and minus no RT and LT, and X, which drives the nail and starts the journey (`key('Enter')`), is told nowhere. The pointer is a thin gold ring of 42 px with a 5 px red dot among dozens of gold and red rings, and over the corn it is nearly gone → `glyph('b')` on both close buttons, `rt` and `lt` on plus and minus, `x` on the red button of the card; pointer 52 px in bone (`#ffe9b8`, 3 px, dark rim 2 px both sides) with the four thorns of the stick, so that nothing else in the picture has its shape; the node or place it would take lights up. (Begun in the working tree at 14:00: the glyphs of the tree, and the ring round what lies under the pointer.)
3. [should] A is shown nowhere in the panels, and the one red button has no key: from a cell to "Wear it" one has to wander → `hit.x` presses the visible `.act:not(.dim)` of the panel, with `glyph('x')` in it (the rule `.act samp` is already there).
4. [should] bag_1280: the ring (first cell) and the chosen thing (second cell) are both a bright gold frame with an orange glow, side by side → with a controller give the chosen one its light in bone without the outer glow, and leave gold to the ring.
5. [should] Nintendo: the lower button (B) takes and the right one (A) closes, the reverse of everything on that machine → in `panel`, `hall` and the title swap `hit.a` and `hit.b` when `this.kind === 'ni'`, and the glyph on the close button with them; the fight stays as it is.

### 6 settings: 7.5 REJECT
Works: three plain lines, 44 px high, the chosen one is light, and the list of what each button does appears when a controller is there; nothing is offered that the machine does not have.
1. [must] options_1280_pad: the list teaches the wrong arms: "Auto on and off" shows up, "Bag, skills, debts" shows right, left, down → cured by the one line of pad_fight 1; look at the list again.
2. [should] a controller plugged in moves "Picture" from the left column to the top of the right one at 844 (options_844 against options_844_pad.ps) → `.look { break-before: column; }` where there are two columns.
3. [should] the sentence now in the working tree, "Round the thumbs all of them are within reach of the right one, but only while...", cannot be read at one go → "Round the thumbs: every skill within reach of the right one. Only while the phone lies on its side."
4. [should] "Tap floor and foe" stands 5 px from the iron on both sides at 390 → "Tap the floor", or `font-size: 15px`.

### 7 tap: 8 APPROVE
Works: a tap means the thing first and the floor second, 1.1 m round the finger (some 55 px), an enemy is fought until it lies, a held finger leads, a finger that lifts lets go.
As committed it was 6.5, for two musts. Both are cured in the working tree of 13:53, and must stay: one pixel of movement made a tap a drag, so that a click or an unsteady finger walked one step and stopped (now 12 px); and nothing on the glass answered a tap (now a pale ring on the floor and a line round the enemy).
1. [should] with Auto on, which is how everybody begins, a tapped enemy gets no line, for only `input.foe` has one, and beyond 9 m or behind a corner `auto()` drops it at once → line round `hero.tgt` while the choice by hand lasts, and 14 m instead of 9 for as long.
2. [should] `vfx.here` gets the raw point, `I.to` the nearest free one up to 4 m off: tapped on a wall, the ring lies where nobody goes → pass `nav.free(p.x, p.z, 4)`.

## Across all of them
1. [must] the working tree does not load at this moment: src/ui/vigilhud.js line 25 declares `p` twice in one function (`const ... p = $('.pic', b)` and `let p = null`), "Identifier 'p' has already been declared" → call the finger `f`. `node tools/tests/syntax.mjs` before the next picture.
2. The cross lit the wrong way is one line of CSS and keeps two things from 8.
3. What was made for one orientation holds in both: the glyphs of the six ways, the orders beside a raised stick, the picture that is not raised for the taller block. A round needs 390x664 and 667x375 in every state, siege, airship and controller too, not only the plain fight.
4. The pictures of siege and airship are older than the code. Take them after the last change.
