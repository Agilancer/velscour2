# Madness, round 2: the Character Artist

Seen at full size and in enlarged crops: `film_a` to `film_d`, `fire_live`, `book_sheets`, `gauge`, `lesson`, `hud_all` and all single pictures of the screen. The dotted outlines in the films come from the small cells; in the game (`fire_live`, `hud_all`) the line is whole, so nobody is marked down for it.

| Item | Round 1 | Round 2 | Verdict |
|---|---|---|---|
| starmoth | 6.5 | 8.5 | APPROVE |
| prism | 7 | 8 | APPROVE |
| teeth | 7 | 8.5 | APPROVE |
| hand | 7.5 | 8 | APPROVE |
| burglar | 6.5 | 8 | APPROVE |
| late | 6.5 | 8.5 | APPROVE |
| ornament | 7 | 7.5 | REJECT |
| sunday | 7.5 | 8 | APPROVE |
| penitent | 7.5 | 8.5 | APPROVE |
| quorum | 7 | 8 | APPROVE |
| imp | 7.5 | 8 | APPROVE |
| HUD phone lying down | 7.5 | 8 | APPROVE |
| Madness gauge | 7 | 8.5 | APPROVE |
| Critter book | 6.5 | 9 | APPROVE |
| Lesson | 7 | 7.5 | REJECT |
| Settings | new | 8 | APPROVE |
| Fire: the Madness button | new | 9 | APPROVE |
| Fire: the dragon's breath | new | 8.5 | APPROVE |
| Fire: candles on bear, stag, rat | new | 8 | APPROVE |
| *Approved in round 1:* wisp | 8 | 8 | stands |
| scarab | 8 | 8.5 | stands |
| murder | 8 | 8 | stands |
| dragon | 8 | 8.5 | stands |
| shepherd | 8.5 | 8.5 | stands |
| discharged | 8 | 8.5 | stands |
| littleyou | 8 | 8.5 | stands |
| HUD PC | 8 | 8 | stands |
| HUD phone upright | 8 | 7.5 | REJECT, a new fault |

### starmoth: 8.5 APPROVE
Works: night on its wings at last; notches, tears, dark edge, and the eye spots alone shine. Known at once on the phone.
1. [should] body: smooth, even, lavender rings, still a little like plasticine → the ruff's spikes also along the sides of the first three rings.

### prism: 8 APPROVE
Works: jewel colours instead of sweets, a comet's tail that runs from green to red; never mistaken for the wisp.
1. [should] heart: some twenty small facets in every colour; near by it is confetti, on the phone it is grey noise → eight large facets.
2. [should] tail: the last two pieces still hang loose → let them overlap.

### teeth: 8.5 APPROVE
Works: without the roof one sees teeth from every side; crooked, two of them rotten, the key turns. The best joke of the round, also at 30 px.
1. [should] upper teeth: square planks of one width, like a garden fence → narrow them by a quarter towards the gum.
2. [should] brass plate: an empty, clean soup plate → a pool of old blood in it.

### hand: 8 APPROVE
Works: earth in the joints, blood from the stump down, a torn cuff; now it was dug up and not bought.
1. [should] shafts of the bones: a little too far now; on dark stone (`film_a`) the fingers are darker than the floor and the ring is seen before the hand → in `hand()` of `src/live/made.js` the factor .74 in `old()` up to 1.0, joints as they are.

### burglar: 8 APPROVE
Works: black rat, red sack, a rope, a coin that drops: the whole story at 20 px, on straw and on stone.
1. [should] sack: from above a ball with a star on it, the neck cannot be seen → tilt it back by 35° so that the tied neck shows behind him.

### late: 8.5 APPROVE
Works: the floor shows through, two after-images, nobody takes it for the Blown Rat any more.
1. [should] flank: where body and after-image lie on each other, hard-edged light patches → draw the after-images first and without writing depth.

### ornament: 7.5 REJECT
Works: pale stone, no more spots, a plinth: on the phone an ornament at once. In the book (`book_sheets`), where it stands on its four feet, it would have 8.5.
1. [must] legs while it glides: in all eight near pictures the stone cat gallops: both fore paws hang in the air beyond the edge of the plinth, the hind legs swing over it, only the tail touches the slab. Stone bends, and the figure is not fixed to its base → it keeps the pose of the book for good and plinth and cat slide as one piece: in `GAITS.statue` (`src/live/vermin.js`) call `c.pose()` once and leave `c.posed` true while it moves, so that no gait is ever played; at most let the whole piece rock by 3°.
2. [should] moss: one soft green spot in the middle of the slab, as from a spray can → into the corners and along the lower edge, with a ragged border.
3. [should] breast: the white bib of the living cat still shows in the book → paint it over.

### sunday: 8 APPROVE
Works: the back is closed and solid; gold, with a trail of nuggets that tells the rest.
1. [should] flanks behind the ears: two small patches still mirror the sky and take the violet of the stone (`film_d`) → reflection down by half once more, on the sides only.
2. [should] metal: rather gingerbread than gold on the phone → a narrow highlight along spine and ears.

### penitent: 8.5 APPROVE
Works: `fire_live` shows him as he was meant: a black bear with a burning crown of candles, darker than any floor.
1. [should] fur: the candles do not light him → a warm rim on neck and head.

### quorum: 8 APPROVE
Works: the stripes are gone, and three pairs of yellow eyes look at one from three directions; that is a vote.
1. [should] eyes: flat yellow discs with corners → a black slit, and half the size.
In `film_c` a tree hides it entirely; judged by `film_d` and the book.

### imp: 8 APPROVE
Works: one large sack, a golden thief under it, clear on both floors.
1. [should] sack: no hand holds it; one arm waves beside it → the raised fist at its neck.
2. [should] gold on his chest and head falls into small sparks on the phone → two tones only, dark in the folds.

### HUD phone lying down: 8 APPROVE
Works: plates above, help line below, nothing runs into anything; the middle is free. Orbs: right as they are.
1. [should] "Madness": it now stands in the row of the buttons; its ribbon darkens the bag, and with the skills by the thumb it lies over "Haste" → 60 px lower, or a third smaller.

### Madness gauge: 8.5 APPROVE
Works: molten blood in a groove with a glowing head; five states, none like another; the number stands free.
1. [should] skull of the Barbarian: both horns are cut off straight at the edge of their picture, a grey bandage across the button (the goat's skull of the Paladin is whole) → another view of the horn, tips upwards, 80% of the width.
2. [should] the word "Madness" is still in the neon pink that the ring has lost → the red of the ring, darker at the foot of the letters.

### Critter book: 9 APPROVE
Works: name, count, reward and joke at one glance, caught ones first; the outlines of the unseen are equally strong and make one want them.
1. [should] Rat Burglar, The Other Hand and A Murder are black on black at 76 px → a light from behind, twice as strong, for these three.
How caught and unseen follow each other on the page is in no picture; the outlines are judged by `book_sheets`.

### Lesson: 7.5 REJECT
Works: the finger of bone is exactly right; the picture goes dark round it, the words keep off buttons and hero; lying down and with the mouse it is understood at once.
1. [must] upright (`tap_touch_390x844`): the first thing a new player is to touch lies in the corner under the hero's block, and "Shieldmate" is written straight across ring and barrel; the barrel is a dark spot behind letters → in `spot()` of `src/live/lesson.js` the upper limit from .17 to .24 of the height when upright and the left one from .10 to .16, and in `css/controls.css` add `.teaching .buffs` to the line that hides feed and call.
2. [should] sweep: a flat, even, cream bar, straight across the hero's body → a stroke that tapers like a cut, brighter at the finger, and no pair of things whose line meets the hero.
3. [should] lying down the jar lies under fresh blood and the finger tip covers what is left of it → the tip at the lower edge of the ring, not in its middle.

### Settings: 8 APPROVE
Works: clear groups, the chosen one glows, signs over the words where it helps; reads well in all three sizes.
1. [should] nothing says on the first page upright that Sound, Picture and Outlines follow below → a small row of headings to jump to.

### Fire
**The Madness button: 9 APPROVE.** Yes, this is real fire made of particles: a white-yellow core, tongues that tear off, embers, smoke; it licks over the iron and leaves the skull free. "Just full" and "burning" differ, and at 40 px it is still fire.
**The dragon's breath: 8.5 APPROVE.** Tongues that stand up from the jet, yellow at the mouth, orange, then dark red; it lights the ground.
1. [should] on a light floor (`fire_live`) single yellow puffs with a clear border float in it → fade in over the first .05 s, and stretch them along the jet.
**Candles on bear, stag and rat: 8 APPROVE.** They burn, each at its own height, embers rise; the same candle flames as in the rest of the game.
1. [should] all of them are flat cream from top to bottom, and on the stag they grow together into one white tooth → orange at the foot, the core only in the lower half, 20% smaller on the stag.

## Approved in round 1, under the darker grade
All of it stands, and most of it gains: the scarab has dark between its ribs, the Discharged is iron with brass barrels, the dragon holds his spoon, Little You climbs out of blood and is large enough to be known. Remaining [should]: the wisp's heart has become a dull grey-cream disc (more orange, not more white); the ravens still carry white streaks on their wings; on the PC one loot plate has an empty black square for a picture ("Rosary Bead of Somebody Kind", `mad_1280x720`).

### HUD phone upright: 7.5 REJECT
Works: size and place of orbs, sticks and gauge are as good as they were; the help line keeps clear of the gauge.
1. [must] loot plates over the hero: since they give way to the help line (`.sticks:has(.vhint span) .feed`, 88 px higher) two of them stand from y 370 to 465, exactly where he fights; in `fight_390x844` only head and one arm are left of him, in `full_390x844` half his body → while the help line stands upright show one plate only and only its name (hide `.got:nth-last-child(n + 2)` and the second line, about 32 px high), so that it only begins at about y 433, under his feet.

## Across all of them
1. The three that fail do so by one small thing each; none of them needs new art.
2. The hero comes first: plates, sweep line and "Madness" still find their way onto him or onto buttons.
3. Everything has been taken from above this time, and it shows: teeth, sack, rabbit and hydra are right from the camera that counts.
