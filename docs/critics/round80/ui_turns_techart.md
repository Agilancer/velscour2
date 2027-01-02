# Round 80: the interface as it now is, and 57 turned blows. The Technical Art Lead

Seen: the screens of ui_p, ui_l and ui_d that hold something new, the loose pictures beside them, and fight_p_a, fight_l_a, fight_l_b (the only ones with the dodge button; the others were taken on Auto, which hides it). town0 and town1 still show the old column of buttons; I took them for "before". Sizes are measured on the pictures, give or take 1 px.
Blows: 57 stills, one moment each, at 336x288, enlarged and shrunk to 165 px. **What the stills cannot say:** the same monk stands in for all nineteen heroes, so I did not see a turn together with its own hero's blow, nor any of it in motion. The floor has a large red eye on it that swallows red effects; I did not hold that alone against anybody. Code was read only to find the cause of what is missing in the pictures.

### Interface: 7.5 REJECT
Works: two buttons instead of four give the fight its picture back; the drawer is iron and gold like the rest; filters, green badges and red dots in the bag are read at once; the skill card with its seals explains itself upright and on a desk; the loadout card is the clearest of the new things.
1. [must] town buttons, both ways of holding the phone: a label of two words runs through the frame. Upright "NEXT DOOR" and "UNDO SALE" have the lower word cut by the bottom rail; lying down "SELL JUNK" and "NEXT DOOR" lose half the lower word and the sign sticks out at the top → one line always: "Sell", "Undo", "Onward" (already used and fits), or sign left of the word; if two lines stay, sign 16 px and letters 12 px with 1.0 line height.
2. [should] skills_844, the card: what the chosen way does is cut after "Lightning runs from the hammers into"; the number, the thing one chooses by, is under the fade, and "Put it in" sits on the faded line → 20 px more for the text: put "No points left" on the line of "4 mana, rank 6", or drop the words "Put it in".
3. [should] bag_1280, ui_p_bag, ui_p_sift: a black hole where the hero and the chamber should be; bag_390, bag_844 and ui_p_load have him. It may only be the slow machine that took them → measure how long it stays black on a phone; more than .3 s: show the chamber's still picture or the hero's portrait until he is there.
4. [should] round seals under the thumb measure 40 to 41 px: the ways on the skill card, the loadouts I II III → 44 px; there is room in both rows.
5. [should] dodge button: a flat beige coin among sculpted iron, and its arrow reads as "fast forward" → the same `seal` as the flask with the sign in bone; beige only as a short flare when a dodge comes back.
6. [should] ui_l_drawer: the drawer cuts the hero's name block ("ld Mother Wren", half a P), ui_p_drawer cuts the orbs and the lower town buttons → while it is open, hide what it touches or move it aside by the drawer's width.

Not shown: the card of any hero but the Paladin, so the three ways of the others were not judged on their cards.

### arcane_sorcerer: 8.5 APPROVE
Works: blue star and frosted dead, violet splinters, a violet well: three colours of event, three shapes.
1. [should] weight: the disc's bright crescents have hard, straight ends → the shared point about `spin`.

### barbarian: 7 REJECT
Works: the line of bursting floor (quake) runs on behind them and is read at any size.
1. [must] gore and rage are not told from a plain blow at phone size: gore is a red tint on five foes and nothing on the floor, rage a 6 px ember at his heel → gore: a real mark (see the first shared point) plus 12 to 16 `gob` with a throw of 2 m; rage: a ring of embers 1.2 m round him and a red rim on his arms while it lasts.

### bard: 8 APPROVE
Works: violet ring, flying pale notes, blue star under the player: each says who is meant.
1. [should] crowd: the notes melt into white blobs → half the size, darker heart, so that a note is a note.

### boomerang_knight: 8 APPROVE
Works: ricochet with its two beams is the clearest jump of all; gale shows its direction.
1. [should] catch: a ring of 20 px half under his boots → radius 1.0 to 1.4, and a short golden gleam along the shield arm.

### carrion_witch: 8 APPROVE
Works: three threads to three violet wells (crow) is a picture one remembers; maggot turns the whole crowd green.
1. [should] maggot: no mark on the floor, only tint and a few green dots → the first shared point.
2. [should] moon: a thin red thread and a thin ring → a dark moon disc with a red rim under her for .4 s.

### death_knight: 8.5 APPROVE
Works: blue ice with white cracks, violet under the knight, a green pool with a torn edge: the best three together.
1. [should] worm: very bright and evenly filled → a third darker in the middle.

### dragon_knight: 8.5 APPROVE
Works: ember, pale burst, violet jaws in a ring; nobody mistakes one for another.

### dragoon: 8 APPROVE
Works: fire under them, a blue ring, a line of wind.
1. [should] wind: four glass bubbles with hard crescents, soap rather than wind → the shared point about `spin`, or the mark `slash`.

### gunner: 8 APPROVE
Works: tesla with its forked lightning and webs is excellent; powder is a clean small blast.
1. [should] hollow: a small pale ring and grey foes; the five pieces are not seen → streaks three times as long, in hot brass.

### lancer: 8.5 APPROVE
Works: a cracked sun on the floor, a small one under the lancer, blue light going out at the back.

### monk: 8 APPROVE
Works: the burning lotus is strong; the golden thread says "heals me".
1. [should] wave: thin white rings that are lost on the floor's stars → the mark `slash` across the direction of the push, twice as wide.

### necromancer: 8 APPROVE
Works: the grave is a true maelstrom and the strongest mark of all.
1. [should] leech: an evenly red disc under the player → broken edge, dark heart.
2. [should] splint: bone slivers of 3 px → twice as long, with a thin trail.

### ninja: 8 APPROVE
Works: seal and storm cannot be confused; the falling bolt is read at 165 px.
1. [should] petals: a faint star and white dots → petals in dark pink, twice the size.

### ranger: 8 APPROVE
Works: moons with pentacles and a falling ray, and white arrows jumping on: both at a glance.
1. [should] thorn: a thin green web of dots that does not look like something lasting 3 s → thorn strokes in dark green with light tips, filling .35.

### rogue: 7 REJECT
Works: shade, with two violet wells under two others, is good.
1. [must] vein shows nothing but a reddish tint on three foes, in the middle of a red crowd; at phone size it is a plain blow → a claw stroke of 1 m across the victim (`slash`, dark red with a light edge, .2 s), plus the cure of the first shared point.
2. [should] venom: a scrap of green dots → the same as the ranger's thorn, but dripping: a dark green pool with a light rim.

### slime_lord: 7 REJECT
Works: gulp, the green web, is its own thing.
1. [must] puddle is an almost even yellow-green disc with a clean oval edge; that is the plain disc one was not to see, and it lies there 3.5 s → what the Death Knight's worm has with the same mark: torn edge, rings, bubbles; darker heart, light only on the rim.
2. [should] split: no balls to be seen, only three green foes → four balls of .2 m with a trail, and the first shared point.

### totem_master: 7 REJECT
Works: arc and ghost are strong and far apart.
1. [must] moss lies there for four seconds and hurts, and there is no moss in the picture: two green dots on one foe → a mark with light in it: a ragged dark green patch with a light rim and small tufts, for the whole 4 s.

### vampire: 6.5 REJECT
Works: bats with three violet wells read well; kiss says at once who is healed.
1. [must] spill is nearly invisible: two red specks where wine should boil for 3 s → a pool of dark red with wet highlights and bubbles for the whole time.
2. [should] kiss: an evenly red disc under the player → broken edge, dark heart.

### wizard: 8.5 APPROVE
Works: cold, violet, fire: three colours, three shapes; the ice with its white cracks is beautiful.
1. [should] magma: the patch is small for a radius of 1.4 m → fill the area that hurts.

## Across all of them
1. **The mark `blob` gives no light.** gore, moss, maggot, split, vein and spill all use it, and all six show nothing on the floor. In src/render/fx.js it only darkens (`k = 0.`, both renderers, lines 139 and 175), which cannot be seen on a dark floor. → Give it a torn, wet rim with light (`k` about .5 at the rim), or give the six another mark. This one cure takes away the main cause of four of the five rejects.
2. **Patches that stay** are drawn anew every half second and each drawing lives .55 s (`pool` in src/game/turns.js). From stills I cannot say whether that pulses → one mark for the whole time with a slow breath, and the half-second only for the dust.
3. **Alike between heroes:** necromancer.leech and vampire.kiss (red thread, red disc; carrion_witch.moon is close), ranger.thorn and rogue.venom (green web), dragon_knight.ash and wizard.magma (orange patch). The test compares the names of dust and mark, not the picture. Only a party ever sees two of them together, so I do not count it as a must here; house rule 3 (no two skills share an effect) is stricter, and by it these three pairs must go → another mark for one of each pair.
4. **The mark `spin`** (wind, ricochet, weight, echo, toll, bats) has crescents with hard straight ends → let them run out over 30 degrees.
5. **The player is visible in all 57 pictures**, nobody is hidden by his own turn.
