# The controls, round 1: the Character Artist

| Thing | Score | Verdict |
|---|---|---|
| sticks | 7.5 | REJECT |
| below | 7.5 | REJECT |
| thumbs | 8.5 | APPROVE |
| pad_fight | 6.5 | REJECT |
| pad_panels | 7.5 | REJECT |
| settings | 7.5 | REJECT |

### sticks: 7.5 REJECT
Works: awake it is the same hand as the orbs and the great skill (hammered iron, worn gold wire, light from the upper left), the skull knob is the best round thing on the glass, it reads at 667 as well as at 1180.
1. [must] both sticks while a question stands (`ask_390`, `doors_390x664`, `doors_667`, `ask_667`): at opacity .42 the iron turns to glass. A streak of blood runs through the knob and the hammer, the stars of the tiled floor stand in the middle of the ring, a wisp shows through the skull. That is a stain on the picture, not a thing that has stepped back → put it in the shade, do not make it transparent: `.asking .stick:not(.held) { opacity: .86; filter: brightness(.42) saturate(.55) }`, `.unheld .stick { opacity: .92; filter: brightness(.68) saturate(.8) }`, `.fallen .stick` may stay a breath; `filter .35s` into the transition. The same dusk a closed skill has.
2. [should] the ember on the rim, small push and half push (`move_walk` 3, `move_strike` 3 and 4): on the iron and beside it lies an olive-grey smear from about 1 to 3 o'clock, gold wire and talon go greenish; at full push all of the hot core lies under the knob and only a rust-brown lobe looks out → core `#ffb04a` instead of `#ffd890`, spread the arc (core 40deg wide, ends at 100deg each side) so that the hot part shows left and right of the knob, `opacity: calc(var(--m) * .4 + .6)` as soon as m > .15 so that it is never half a colour, and let the mask end at 94%, not at 100%: light on the iron, no fog on the floor.
3. [should] the four talons: the root is a smooth, clean, thick bean that ends blunt outside the ring; at 390 they read as maggots or commas before they read as claws. The horns of the life orb beside them go brown at the root and have grain → in `frames.py`: root 30% thinner and sunk under the iron clasp, clasp twice as wide, colour ramp from `#3a2415` at the root to bone in the last half, bump of the orb's horns, bone 15% darker.
4. [should] the four gems: matt raspberry balls without a point of light, plastic beside this gold → `#5c0a08`, roughness .12, one white glint at the upper left, a dark gold claw round each.
5. [should] the knob pushed over the ring: iron on iron of the same value, and hardly a shadow between them, so at full push both melt into one figure → shadow away from the lamp and closer: `drop-shadow(4px 6px 3px rgba(0,0,0,.95))` on `.held > .knob`, and the ring under it at `brightness(1.12)` instead of 1.32.

### below: 7.5 REJECT
Works: upright the three round things (stick, great skill, stick) over orb, six skills, orb make one altar; lying at 844 the sticks close the row left and right as if they had always stood there.
1. [must] upright, the line that teaches (`fight_390`, `fight_390x664`): the black ribbon "Jars, crates, saints" cuts off the top of Auto; the upper amber arc goes brown under it, 4 to 5 px deep → `.sticks .vhint { bottom: calc(var(--u) * 5.2 + 14px + var(--sb)) }` upright and the `.feed` over it the same 11 px higher, so that 6 px of floor show between ribbon and ring.
2. [must] `ask_667`: the place between the sticks is too narrow for the title, "Something wants to come" / "in": one lonely word on a second line, and the ribbon is twice as high for it → under 740 px of width `.sticks:not(.thumbs) .vask > p { font-size: 16px; white-space: nowrap }`, or `text-wrap: balance` if a longer title exists.
3. [should] `fight_1180_sticks`: everything has grown but flask and Auto (about 48 and 60 px beside slots of 72 and a stick of 145), they look forgotten → size them in `--u`: flask `calc(var(--u) * .86)`, Auto `calc(var(--u) * 1)`.

### thumbs: 8.5 APPROVE
Works: the round sockets are the same iron, wire and rivets as slot and seal, the four quick skills lie in a clean arc about the strike, the great skill keeps its thorns and its place as the loudest thing; holds at 667, 844 and 1180.
1. [should] `ask_844_thumbs`, `doors_844_thumbs`, `doors_667_thumbs`: the strike in the middle of its own ring goes to glass while the six skills about it stay fully lit, so there is a hole where the centre was → cured with the shade under *sticks* 1; here no darker than `brightness(.55)`.
2. [should] between the orbs (`boss_844_thumbs`): the ring of Auto lies exactly on the tusk of the life orb on the left and on the feathers of the mana orb on the right, three outlines on one line → 4 px more to each side (`--m0 - var(--orb) - 24px`, `--m0 + 24px`), or Auto 46 px.
3. [should] the badge of the flask stands 3 px from the socket of the second skill (`fight_667_thumbs`), while the flask has air on its left → badge to the lower left of the flask, or the flask 5 `--q` further out.
4. [should] tablet (`fight_1180_thumbs`): sockets and stick have grown by a quarter, the flask has not → 46 px times `--q`.

### pad_fight: 6.5 REJECT
Works: the badges sit where the eye looks for them (foot of the skill, brow of the card), are readable at 21 px, and each maker's own signs and colours are right; without the sticks the old altar stands whole again.
1. [must] the cross lights the wrong arm, everywhere the page draws it (`fight_844_pad.ps`, `ask_1280_pad`, `ask_844_pad.ps`, `fight_390_pad.ni`, `options_1280_pad`): the left card shows the right arm bright, the middle one (up) the lower arm, the right one the left arm, Auto (down) the upper arm. The crosses on the orders of the siege are right, so in `hollow_bastion_pad` both kinds stand in one picture → in `samp:is([data-b=dl], ...)::after` replace the conic gradient by `background: linear-gradient(90deg, #ffe2a0 0 34%, #6b563c 34%)`: the left arm is lit, the turns (`dl` 0, `du` 90, `dr` 180, `dd` 270deg) stay as they are, and the bright arm ends flat instead of in a tip that points the other way.
2. [must] `sky_lanes_pad`: the order "cannon" lies under the two round buttons of the map; the seal of the debts cuts its rim, its cross stands on the rim of the sun → with a controller the orders stand on the left as with sticks (x 32, y .31 h), or on the right not above y = 215 of 390.
3. [must] siege and airship, words on buttons: `hollow_bastion_tall` "9 Rampage" is written across the portcullis; `sky_lanes_thumbs` the bosun's "with you!" across the sun, "Shieldmate" across the top of the cannon → upright the streak 66 px in (the rule stands in the css, the picture does not obey it), in the thumbs layout `max-width: calc(100vw - 2 * 215px)` and two lines for what is called out, the first order 22 px lower while two blessings are named.
4. [must] `hollow_bastion_pad`: the ribbon "Thorned Saint Shield of the Empty Throne" has slid 66 px to the right and now lies under the thorn and the black halo of the life orb, "Empty Throne" is swallowed; `fight_844_pad.ps` grazes it too → lying, with a controller: `.feed { bottom: calc(var(--orb) + 34px + var(--sb)) }`.
5. [should] the orders themselves: a flat disc with a 2 px line of plain gold, beside hammered seals → draw `seal.webp` under the sign, the gold line only as the clock that runs round it; and the cross on them in the brown and gold of the page (`#6b563c`, `#ffe2a0`), not in grey.
6. [should] upright `fight_390_pad.ni`: ZL stands 1 px from the edge of the glass → flask 6 px in.

### pad_panels: 7.5 REJECT
Works: the frame of gold is our own `cell.webp` set alight, one sees across a room where one is, and it fits a cell, a line of the smith's and a button alike; LB and RB stand at the two ends of the rail, exactly where they turn it.
1. [must] map and god (`tree_1280_pad`, 686/370; `map_1280_pad`, 686/360): the free pointer is a thin golden ring of 42 px among a hundred thin golden rings of 20 to 50 px. On the god it passes for one more nail, on the wheat it goes under, and its haze veils the very nail (and the word "Road") that one wants to read → another outline: the ring of the stick itself, `stick.webp` at 58 px with its four thorns, the red point in the middle; no `drop-shadow` through the hollow ring but `border-radius: 50%; box-shadow: 0 0 0 3px rgba(0,0,0,.6), 0 0 16px 5px rgba(255,150,40,.75)`, which lies outside only and leaves the inside clear.
2. [should] the cross that closes has its red B in bag, skills, shop and settings, and none on map and god (`map_1280_pad`, `tree_1280_pad`), nor a sign for nearer and further → the same `glyph('b')` there, and the two triggers on plus and minus if they do it.
3. [should] `bag_1280_pad`, first two cells: what the frame stands on and what is chosen are both a golden frame with a golden glow, side by side, only 4 px apart in size → the chosen one without glow, bone line only (`#ffe9b8`, 2 px); glow belongs to the frame that travels.
4. [should] the glow also falls inwards: the violet of the amulet turns pink, the blue ground of helm and chest goes brown (`move_focus` 1 to 4), and colour is rarity here → glow outside only (as above), `brightness(1.9)` on the border picture alone.
5. [should] at 844 (`bag_844_pad.ps`) frame on frame: two rows of rivets 4 px apart at each corner → frame 3 px further out, or hide the border of the cell under it.

### settings: 7.5 REJECT
Works: same iron, same trough, same amber for what is chosen; two questions, two answers each, one sentence of explanation; the table of the buttons is the clearest list in the game.
1. [must] `options_1280_pad`: the table itself teaches the wrong arm of the cross (Auto: the upper one lit, it is the lower one; bag right instead of left, skills left instead of right, debts below instead of above) → cured together with *pad_fight* 1.
2. [should] "Tap floor and foe" (`options_390`, `options_844`): 2 px of air to the iron left and right, its neighbours have 5 to 8 → "Tap the ground", or `text-wrap: balance; padding: 0 9px` so that it takes two lines as "Round the thumbs" does.
3. [should] two ways of holding the game are told in words only, though the guide says no choice without a picture → a sign of 34 x 18 px over each word, line 1.7 px, bone: two rings / a finger on a point; six squares in a row / six rings round one.
4. [should] the first two rows (`options_1280_pad`): the double ring of L and R touches the line under it, all other badges have 4 px → the two sticks 19 px, or rows of 32 px.

## Across all of them
1. [must] The cross of the controller lights the arm opposite to the one that is meant, in fight, questions and settings alike. One line in `css/controls.css`.
2. [must] Stepping back is done with opacity. Iron that lets floor, blood and ghosts through is no longer iron; dim by light and colour (`brightness`, `saturate`), as closed skills are.
3. [must] What was moved for the thumbs has not been cleared of words and neighbours everywhere: ribbon on Auto, streak on the portcullis, bosun on the sun, cannon under the seals, loot under the orb. After every move measure word against button with `tools/review/ui.js`, with siege and airship among the screens.
4. [should] Glow made with `drop-shadow` round hollow pictures falls inwards and tints what it should show (golden frame, pointer). Light belongs outside: `box-shadow`, or a mask.
5. [should] Two hands draw the round things: the page in hammered iron, the canvas (orders of siege and airship) in flat black with a gold line.
6. [should] Flask and Auto are given in pixels, everything round them in `--u`; on a tablet they stay behind.
