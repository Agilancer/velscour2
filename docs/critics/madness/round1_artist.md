# Madness, round 1: the Character Artist

Seen: `critters.png`, `move1` to `move3.png`, `hud_*.png`, `pages_*.png`, with crops of everything named below. Sizes in px are at 390x844 (or 844x390), from the tenth picture of each crossing.
There is no crossing of the imp and no caught entry of the critter book among the pictures; both are judged on what is there.

### wisp: 8 APPROVE
Works: a gold orrery with a burning heart; read in half a second on straw and on dark stone (`hud_pc`), 28 px and still itself.
1. [should] tail: from the third ball on it is loose, flat red discs that do not touch; at game distance three stray dots → scale each ball along its path (1 : 2.2) so that they overlap, and let the last two fade in opacity instead of only shrinking.
2. [should] heart: two flat halves, white over orange, with a hard line between (`y > 1 ? PALE : FIRE`) → blend over y from -1.5 to 2.5, and bring PALE down to about 2.6, 1.9, .9 so that it stays gold and not paper white.

### starmoth: 6.5 REJECT
Works: the wing beat and the eye spots; nobody mistakes it for anything else.
1. [must] all four wings, edge: a white-violet line of even width runs round every wing and glows; it looks like a cut-out sticker, and at phone size the line is all one sees → take the light off the rim (emissive at the edge 15% of now), let the wing end in dark indigo, break the outline with four or five notches and one tear per wing.
2. [must] wings, ground colour: flat mid-blue to pale blue (`#3a52b4`, `#8fb0f0`), as bright as the sky at noon, while the line says it wears a hole in the night → end the gradient at `#1c2358`; only stars and the ring of the eye may shine; stars in three sizes, clustered as a band, not strewn evenly.
3. [must] body: white and violet rings of one width, smooth as a sugar stick → fur dark blue-grey (.10, .11, .17), rings no more than a third lighter, breast ruff twice as long and uneven.
4. [should] red arrow: it stands inside the wings and covers the eye spot → hang it from the highest point of the wing at the top of the beat, not from the middle of the body.

### scarab: 8 APPROVE
Works: the best outline of the coded six; gold with one cold colour, a beetle at 35 px, legs readable.
1. [should] turquoise on the shell: three flat, self-lit strokes that begin and end anywhere, like dabs of paint → lay each in a raised gold rim, end it at a rib, darken the ends to a third.
2. [should] shell from above: gold washes out to beige, no dark between the ribs → multiply the vertex colour by .35 in a band of .25 beside each rib and along the neck, roughness .27 to .38.
3. [should] eyes: two flat yellow discs → a dark ball with one small light in it.

### prism: 7 REJECT
Works: rings and cage hold together; the violet and gold make it rarer than the wisp at a glance.
1. [must] heart, beads, tail: six pastel sweets (pink, mint, lemon, sky), flat and without shade; the values of 3 to 4.8 burn every hue out towards white. It is confetti, not light out of a grave → bring RAIN down to a peak of 1.6 with the weakest channel at .05 (ruby, sapphire, emerald, topaz, amethyst, blood orange), and darken each solid by 60% towards its lower side.
2. [must] tail: seven separate discs in seven colours → one tapering ribbon or overlapping, stretched balls, in which the colours run into each other from violet to red.
3. [should] heart: painted like a cut cake in six wedges → facets of an octahedron, one colour each, so that turning it makes it flash.

### teeth: 7 REJECT
Works: the front is a real joke, crooked teeth with a gap, a key that turns; the brass is good.
1. [must] from the game camera: the round red roof hides the teeth; in eight of ten pictures it is a red cushion with a key → lean the upper jaw back by .35 as its resting angle, set the upper teeth 25° outwards and 30% longer, and take the dome down from 2.7 to 1.2 high and 15% narrower, so that a white bow shows all round.
2. [must] roof of the mouth: the dome sits in the gum like a ball in a tyre: a hard step all round, and the gum ends at the back in two flat cut faces → let the dome run into the gum at the height of its middle, close both ends of the bow with half balls.
3. [should] roof: straight stripes from front to back, like upholstery → ridges across, crooked, only in the front half.
4. [should] paint: gum and teeth are clean and even → brown along the gum line, two dark teeth, old blood between them, dirt on the soles.

### hand: 7.5 REJECT
Works: outline and idea; at 40 px a hand at once, and the ring is the only colour on it.
1. [must] all bones: one even, pale tone, smooth; in the game's light it is unpainted plaster and the brightest thing on the floor → bone down by 25%; brown-black in every joint and between the wrist bones; dried blood from the stumps to the middle of the palm, thinning towards the fingers; finger ends black with earth.
2. [should] wrist: the dull violet ring reads as a rubber washer, neither skin nor cuff → a torn edge of sleeve or a ring of dried skin with three or four rags hanging down.
3. [should] wrist bones: seven equal balls in rows → flatten them, three sizes, turned against each other.

### burglar: 6.5 REJECT
Works: in the studio a thief with too much on his back.
1. [must] sacks from the game camera: straw-coloured on straw, and they cover the black rat; at phone size 10 x 15 px of beige crumbs, no rat, no loot → one sack instead of the heap, half as large again as the biggest now, dark brown-red cloth, a torn corner with three bright coins in it, set 30% further back so that head and ears stay free.
2. [must] sacks: the one on his right stands beside him in the air with a gap to the back, the smallest hangs behind the ear; no string anywhere → sink the sack .02 into the back and lay a rope across chest and belly.
3. [should] sack: eight-sided, hard corners, a potter's jar → smooth normals, two folds under the neck, a flat belly where it lies on him.

### late: 6.5 REJECT
Works: a cold colour nobody else on this floor has.
1. [must] whole: side by side it is the Blown Rat: same body, same pale blue, same blotches. At game distance nobody can tell them apart → keep the glass blue for the Blown Rat; this one grey-green like a drowned thing, eyes sunk to black, belly slit and dark.
2. [must] whole: a ghost that is as solid as china → opacity .45 in the middle and .9 at the edge, no shadow on the floor, tail and hind legs fading out, two pale after-images .1 s behind.

### murder: 8 APPROVE
Works: five birds in a ring, violet edges; counts as five even near.
1. [should] wings: broad white streaks on the feathers that face the light, as if painted → roughness of the pitch coat up to .6, reflection down by half.
2. [should] ring: the violet mist in the middle lies over the birds and turns black into grey-brown, most at phone size → halve the mist and draw it under them, not over them.

### ornament: 7 REJECT
Works: stands dead still in a place where everything moves; the pose is right.
1. [must] coat: large, hard-edged black blotches over grey: a dirty spotted cat, not marble; the white bib of the living cat is still there → pale, slightly yellow stone in one tone, veins no wider than .01 and few, black only in ears, eyes and between the legs, moss on the back and paws, one ear broken off, eyes without pupils.
2. [must] under the paws: nothing says ornament; at phone size (20 x 10 px) it is a pale scratch → a low square plinth of the same stone, a little wider than the stand, that comes along when it moves. It gives the outline the joke needs.

### sunday: 7.5 REJECT
Works: beautiful in the studio; ears and gold are clear.
1. [must] back and rump from the game camera: they mirror the haze and take exactly the colour of the floor, with a white line round them; the rabbit looks like an empty golden bowl with ears (pictures 1 to 5) → for the gilt coat reflection down to .5, roughness .45, the light edge off where the surface looks up, and dark patina along the spine.
2. [should] size: 8 x 14 px on the phone, the smallest of all; the nugget it lays would be larger → 1.89 to 2.6.

### penitent: 7.5 REJECT
Works: heavy, sad, a real bear; candles in his fur are a good picture.
1. [must] candles: none of them burns; from the game camera they are pale lumps, mould on a bear → a flame on every wick (the hero's own candles have them), a warm light of 1.5 m on neck and head, wax run down the fur to the shoulder in three or four streaks.
2. [should] fur: the same brown and the same lightness as the floor; only the red outline shows him → darken by 35%, wet and black round the mouth and down the breast: he ate the bishop.
3. [should] pictures: in both crossings a tree stands before him; show him once in the open.

### dragon: 8 APPROVE
Works: horns, wings and tail read as a dragon at once, also from above.
1. [should] claws: the spoon of the joke is nowhere → a bright silver spoon, longer than his foot, held under the belly.
2. [should] wing skin: flat grey-pink from above, no soot → darken towards the edges, three burnt holes, a glow between the ribs of the throat.

### quorum: 7 REJECT
Works: the green light and the fan of necks; good in the studio.
1. [must] back from the game camera: the pattern is drawn out into six or seven parallel stripes from hip to shoulder; smeared paint, and it is the largest surface one sees → lay the bile pattern by the direction of the surface (three projections), not from one side.
2. [must] heads: from above the necks end in blunt green stumps; no head to be seen, so no vote → heads 40% larger, lighter than the necks, yellow eyes and a red open mouth, and turn two of them to the camera.
3. [should] necks: the joke is that they leave → one neck a bloody stump.

### shepherd: 8.5 APPROVE
Works: the best animal of the new ones: coat, chest, ears, light and dark in two clear groups.
1. [should] neck: an Alsatian like any other; nothing says shepherd → a collar with a cracked bell and a rag of bloody fleece.

### discharged: 8 APPROVE
Works: two barrels on legs; from the side the joke is told without a word.
1. [should] coat: hull, legs and barrels in one gold with one noise; from the front a heap of sparks on straw → hull and legs dark iron, only barrels and bands brass.
2. [should] hull: a medal on a red ribbon at the front, as large as a fist, would make "honourably" visible at game distance.

### littleyou: 8 APPROVE
Works: it is the player's own hero down to the shield and cloak; near by it is the best joke of the round.
1. [should] size: 14 x 18 px on the phone, a red knot; one must see that it is oneself → .36 to .5, and the head a fifth larger.

### imp: 7.5 REJECT
Works: gold, horns, a heap larger than himself: a thief worth running after.
1. [must] sacks: five of them stand in a fan behind him with no rope and no hand on them; one grows out of his ribs under the left arm, one juts out to the side into the air → one large sack over the shoulder, its neck in his fist, sunk into the back, two small ones on a belt.
2. [should] sacks: grey and hard-edged beside so much gold, and the same model as on the Rat Burglar → a rent with gold spilling out, another cloth than the rat's.
3. [should] pictures: there is no crossing of him; to be shown next time.

### HUD phone upright: 8 APPROVE
Works: the orbs are small enough now. The glass went from about 72 to 48 px, the frame from 103 to 74, less than half the surface; the floor shows again on both sides of the skills, and "241" and the level of the blood are read at once. Not smaller than this.
1. [should] help line over the Madness gauge: ribbon and gauge touch, and the red glow stains the words "hero plays" → raise the line by 14 px while the gauge is there.
2. [should] loot plate over the help line: the lower edge of the plate is cut by the ribbon → keep 8 px between the two.
3. [should] great skill: its top nail stabs the gauge → raise the gauge by 6 px.
4. [should] the gauge took back at the top what the orbs gave at the bottom: the block now begins 8 px higher than before → gauge beside the great skill, as in the layout without sticks.

### HUD phone lying down: 7.5 REJECT
Works: the orbs are small enough, the glass went from about 72 to 40 px, and the lower third is free at last. Still readable, but this is the floor: smaller would cost the level of the blood. "Skills by the thumb" is the clearest of all layouts.
1. [must] help line and loot plate stand on the same row and run into each other: "Stout Whale Jaw Crown Left thumb walks, right thumb strikes" is one sentence in two of the three pictures → help line at most 46% of the width, in two rows, or the plates one row higher while it stands.
2. [should] weight: life is now smaller (40 px of glass) than a skill (44) and the Auto ring (50), though it matters most → glass to 46 px, Auto to 44.
3. [should] horns of the life orb lie over the frame of the first skill, wings of the mana orb over the last → 5 px of air.

### HUD PC: 8 APPROVE
Works: the large orbs are right here; the row is complete, keys on everything.
1. [should] gauge: wedged between skill 6 and the wing of the mana orb, its glow colours the wing pink → 14 px to the left, glow half as wide.
2. [should] "Something gilded, and it will not stay" still stands when the gilded thing has gone and lies across the hero's body in Madness → take it away with the thing, and at once when Madness begins.

### Madness gauge: 7 REJECT
Works: three states that cannot be confused: filling, full, counting down; size and place for the thumb are right.
1. [must] ring: a flat pink-red band (about `#ff2b50`) without light or depth in a sculpted iron frame, its end in steps; beside orbs of glass and bone it is a progress ring from a web page → the red of the life orb, as molten blood in a groove: dark at the inner and outer edge, light along the middle, a bright drop at the head, the end smoothed over 2 px.
2. [must] full: it is said to burn, but it is the same flat ring with a pink halo → two or three tongues of flame licking over the iron at the top, embers in the eye sockets, frame lit from within.
3. [should] skull: tiny, sits too low, and the ring cuts off both horns → 75% of the width, raised by 4 px, horns bent upwards so that they stay inside.
4. [should] countdown: "29" lies on the horns and the muzzle hangs out below → while a number stands there the skull goes down to a quarter of its light.

### Critter book: 6.5 REJECT
Works: heading, frames and tabs belong to the game; "Not yet seen" makes one curious.
1. [must] pictures of the unseen: whatever is dark vanishes: Cinder Rat, Committee, Mourning Bird, Not a Rabbit and the cats are a few grey scratches on black → draw them from the outline alone: one even dark bone (`#6b5a44`) with a thin lit edge, all equally strong.
2. [must] order: it says "14 of 42", and the first page (five rows upright, fifteen on the PC) shows not one that was caught → caught ones first, newest at the top, then the unseen.
3. [should] rows of the unseen: 100 px high for three words, two thirds empty; upright that is eight screens → the unseen as cells of 80 px, four in a row, only the caught ones get a whole row with name and joke.

### Lesson: 7 REJECT
Works: one sentence, one ring, one finger; upright it is understood without reading.
1. [must] lying down: ring and finger point at a place where nothing can be made out: the thing lies under red light in the middle of a fight, among four loot labels → teach only when no foe is within 8 m and no label within 90 px; dim the picture outside the ring to 55% and light the thing itself.
2. [must] finger: a flat cream mitten, a mouse pointer from a children's game → a finger of bone, sculpted like the skulls on the orbs, at the same size, with a dark edge.
3. [should] words: upright they lie across the hero's body, lying down "breaks" touches the round button → under or beside the thing where there is room, 12 px from every button.

## Across all of them
1. **Colours above 1 that burn out to pastel or pink** (starmoth, prism, the wisp's heart, the gauge): the hue is lost and flat stickers remain. Peak at about 1.6, weakest channel near 0, and a dark side on everything that shines.
2. **One blotch pattern for every coat** (late, blown, ornament, brass, bile, gilt): the same hard-edged spots in another colour. Marble needs veins, brass wear on the edges, a ghost none at all; and the pattern may not be drawn out over surfaces that look up (quorum).
3. **Judged from the side, seen from above**: teeth, hydra heads, sacks and the rabbit's back are right in the studio and fail from the game camera. Take the studio picture from the game camera as well.
4. **Things carried are set down, not tied on** (both heaps of sacks, candles without flame): sink them in, one rope, light on what should burn.
5. **Size**: the coded six are 28 to 45 px on the phone, rats, rabbit, cat and Little You 8 to 20. Bring the small ones to at least 24 px on the long side.
