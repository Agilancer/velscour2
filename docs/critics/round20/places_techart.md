# Round 20: Bellmourn and the open-world events, the Technical Art Lead

Judged from the two line-ups, twelve pictures of the town, 94 of the events at 390x844 and the four sheets. Every fault was looked at on a crop. No triangle or paint numbers were taken: `paint.py` cannot run on this machine. Causes marked "likely" are read from the picture, not from the file.

## Bellmourn

### the houses (bake, coat, cota, cotb, count, dips, ear, felt, found, inn, tongue, trunk, wax): 6.5 REJECT
Works: every trade is told by one big sign (candle tower, horn, tally marks, bottle, oven, wagon roof), and the lit windows carry the evening.
1. [must] all roofs and awnings, town/00, 03, 07, 08: the snow is a soft blur of 10 to 20 pixel blotches beside a sharp floor and a sharp wall cap; it reads as marbled paper → tile the snow at the density of the town wall's cap (at least twice as often), add a fine normal, keep the large blotches only as a weak second layer.
2. [must] plaster and doors, town/02, 04, 05: the same blur; the door of the candle house and of the felt house is a beige smear with a few black chips, no planks, no hinges → give doors their own piece of the sheet with 4 or 5 planks, two iron straps and a ring; halve the size of the plaster's stains.
3. [must] awning snow, town/03, 07, 08: a flat sheet with a knife edge and hardly any thickness → give it 10 to 15 cm of depth, a rounded lip and a sagging lower edge, with the icicles starting from that lip.
4. [should] coat, cota, ear, tongue, trunk in the line-up: dark timber from sill to gable, nearly the same value as the roof tiles; under the camera the front is one brown lump round yellow windows (town/07, 10) → lift the ground floor or the gable boards by a third in value, greyer on the weather side, and let each trade keep one own cloth or paint colour.
5. [should] wax, town/04: the wax runs are straight square slabs standing off the candle like planks → taper them, end each in a drop, sink their backs into the candle.
6. [should] drifts at the feet, town/02, 07: pale many-cornered plates with a hard rim lying on the cobbles → fade the rim into the floor's snow, or push the rim 5 cm under the ground and round it.

### the things of the town (bench, cakes, can, drops, frame, gate, heap, lamp, lect, logs, mould, rack, ropes, sledge, stair, tongues, trunks, walls and rails): 7 REJECT
Works: the lamp, the scroll desk, the mitten rack, the luggage and the bell frame are read at once and belong to nobody else's town.
1. [must] heap, town/10: the town wall runs straight through the snow heap; half of it with the red hat lies outside, the shovel stands inside → move the heap 2 m into the yard, clear of the wall.
2. [must] fifth rope, town/01: between four round ropes hangs a wide flat beige ribbon that ends in a blade, twice as wide as its neighbours → build it as the same round rope with the same grip, frayed or cut at the end if that is its story.
3. [must] can, line-up: a straight vertical line parts a cold half from a warm half from neck to foot, likely split normals on the texture seam → weld and average the normals across the seam, and match the paint on both sides.
4. [should] bell and mould, town/01, 06: the bronze is grainy yellow and black speckle; at phone size it glitters like gravel → lower the contrast of the speckle by half, smooth the roughness, keep green tarnish in the grooves and one clean band where the clapper strikes.
5. [should] bench cloth, drying felt, hat, town/05, 07, 11: flat salmon red without weave or fold → darken to oxblood, add a weave and two folds.
6. [should] lamp posts, town/05, 07, 09: the lamp near the hero dissolves into a coarse dot pattern while its glow stays → let thin posts stay solid; fade only what really covers the hero.

### goat (v_bellm_goat): 6 REJECT
Works: the shape is a goat at any distance, and the straw and splinters in its back are a good idea.
1. [must] in the town, town/10: it stands on the inn's awning with the ladder going through its belly and hind legs → move the ladder 60 cm to the side or the goat to the middle of the awning.
2. [must] hooves, town/10: the front hooves hang over the edge and the hind ones do not press into the snow → level it to the slope, sink the hooves 3 cm.
3. [should] coat, line-up: brown and beige blotches of the same size everywhere, no direction of hair → paint strands down the flank, a darker back line and belly, paler muzzle.
4. [should] splinters: flat boards that stick out at random, some without touching the hide → root each one 2 cm deep and lay them all backwards.

### folk_bellm_anders (the shoveller): 5.5 REJECT
Works: bent back, red beard and shovel make a clear figure.
1. [must] shoulder cape, side, back and face view: it does not follow the bent spine; it stands up behind the neck as a stiff collar with its black inside showing, a gap over the back and an open black hole at the left shoulder → copy the cape's weights from the coat (upper spine, clavicles), pull it onto the back, and paint the inside as cloth.
2. [must] beard and scarf, face view: the beard is a flat comb of straight strips, the scarf a hard square bar standing off the chest → taper and bend the strips round the chin; lay the scarf on the coat with weights of the chest.
3. [should] hat band: two unconnected pieces with a step between them → close the ring.
4. [should] coat: brown blotches over grey-green cover folds and seams → half the contrast, dirt only at hem, cuffs and elbows.

### folk_bellm_gudrun (blue hat, crook with a bell): 5.5 REJECT
Works: the blue hat and the crook are the best mark of the four at phone size.
1. [must] raised left arm, front and face view: the shoulder cloth tears away from the arm and stands off as a black open shell, with loose scraps floating beside it → weight the cloth to clavicle and upper arm as the sleeve under it, delete the loose scraps, give the inside paint.
2. [must] skin, all views: the bald skull, fangs and brick-red flayed legs say foe, not townswoman → use a pale, frost-reddened skin, close the lips over the fangs, put hair under the hat and stockings on the legs.
3. [should] hat, face view: the brim is a few large flat facets and the hand goes into it → double the brim's segments, keep the hand 3 cm lower.
4. [should] crook, front: its foot hangs about a hand above the ground → lengthen it or lower the hand.

### folk_bellm_matthis (apron, white beard): 5 REJECT
Works: apron, pale sleeves and white beard are three clear values.
1. [must] shoulders, front, side, walk and run: both upper arms rise beside the neck higher than the chest, and the shoulder is a swollen tube → lower the clavicle keys by about 20 degrees, share the shoulder's weights between clavicle and upper arm.
2. [must] beard, face view: a white box of jagged teeth that stands off below the nose, chin and mouth bare behind it → fit it to the jaw, start it at the lip and cheeks, soft tips.
3. [must] head, face view: white strips lie on the grey skull like tape and the skin is a corpse's slate → join them to a wreath of hair behind the ears, warm the skin.
4. [must] apron, face and side view: the bib is a stiff rectangle that stands off the chest with no strap round the neck → shrink it onto the chest, bend it with the spine, add the strap.

### folk_bellm_signe (hood and hook): 6.5 REJECT
Works: the pointed hood and the pale hook read well; the coat skins cleanly in walk and run.
1. [must] shoulder cape, side and face view: it stands off as a stiff shell with a black inside, and the coat pokes through it at the left shoulder → same cure as Anders: the coat's weights, 2 cm further out over the shoulder, painted inside.
2. [must] neck, face view: the hood hangs into the chest as a hard brown lump → open the throat, let the hood end in a fold on the collar.
3. [should] face: red all over with fangs, beside living neighbours she is a ghoul → paler skin, red only on nose and cheeks.
4. [should] coat and hood: one brown with the same blotch → hood a third darker or in dull green, so that the head parts from the body.

### the look of the town: 7 REJECT
Works: blue snow against warm windows is the right idea and unlike every other town; the snow is NOT too bright (the brightest hundredth lies near 215 of 255, nothing is white), and the red of the candle house is loud but not burnt out.
1. [must] near the camera: large blurred snow sheets beside sharp cobbles, in most pictures the biggest areas there are → see houses, points 1 and 3; it is the one change that lifts the whole town.
2. [must] things and walls share no plan: the heap is cut by the wall (town/10), the ladder goes through the goat (town/10), the wall's snow breaks in saw teeth at the house corner (town/10) → keep 1 m free on both sides of the wall, end the wall piece at the house with a post.
3. [should] cobbles, all pictures: pale joints round dark stones make a bright net busier than any figure on it → darken the joints by a third, fill half the stones with trodden snow.
4. [should] keepers, town/02, 04, 06, 08: the hero stands exactly before the keeper, hiding him, and a sign or bell hangs over the head → set the talking spot a metre to the side and the sign over the door.
5. [should] flags of the felt house, town/05: flat salmon rectangles with square bites → oxblood, folds, torn edges.

## The open-world events

### the things of the events (boat, box, cart, chair, coat, coffin, desk, frame, gallows, grave, hooks, lamp, leaf, lid, mat, mill, noose, postbox, stone, table, torch, wall, wheel): 8 APPROVE
Works: wood grain, nails and wear hold up in the line-up, and boat, tax desk, green door, coffin lid, mill and wall are known at 390 pixels.
1. [should] postbox, line-up: a straight vertical line parts the lid into a black and a grey half → average the normals over the seam.
2. [should] mill, mill_2: the blood on the rim is a translucent pink film with straight edges → darken to deep red, opaque, with an eaten edge that follows the stone.
3. [should] chair and wheel: thick smooth bars with a wide blurred grain, coarser than the cart and the boat → use the cart's wood at its density.
4. [should] coat, line-up: a flat board with tubes for arms, no fold → three long folds from the shoulder, sleeves flattened.
5. [should] gallows, hangman_1: from the camera one sees a table; the post is behind the caption and no arm or rope is in the picture → turn the arm to the open side and hang the noose within the platform's outline.

### the eye (way_eye, way_eyeball, way_eyelid): 6.5 REJECT
Works: an eye in the ground with lashes like thorns is the strangest idea of the set.
1. [must] eyeball, line-up: vertical brown streaks and brown foot make it a wooden ball → white with a wet yellow edge, fine branching veins from the back to the iris, roughness about .2.
2. [must] eyelid, line-up: black pits on brown make it a sponge or stone → skin: folds along the rim, a wet red edge 5 cm wide, pits gone.
3. [should] drops on the ball: identical red tears in even rows → delete them, or run three of them from the lid.
4. [should] eye_0 to eye_2: spell rings, a tall cabinet and captions cover it, in none of the three pictures is an eye to be seen → keep 3 m round it free of props and photograph it again; the event itself could not be judged.

### the three diners (way_guest_a, b, c): 4 REJECT
Works: a round table full of dressed dead is understood in half a second, and hats, plum and green cloth tell them apart.
1. [must] heads, line-up: a faceted potato on a square block, with black triangles for eyes and a painted line for a mouth; a paper toy → take a skull from the game's own bone models, with sunk sockets, cheekbones and teeth, about 800 triangles.
2. [must] arms, line-up: square tubes cut off flat at the shoulder with a gap to the body → join them to the jacket with a sloping shoulder and an armhole seam.
3. [must] hands: two spikes out of a six-sided cuff, no fingers; the cutlery grows out of them → graft bone hands closed round knife and fork.
4. [must] bodies: a box with a flat bib before it, trousers as smooth pipes → lapels, buttons, hanging folds, ribs under the shirt, sunken laps.
5. [must] at the table, table_1: a dozen in the same pose and the same three coats, arms all at one height → three poses (slumped, head back, leaning to a neighbour), turned heads, tint each by up to a tenth.
6. [should] b: the flower pattern runs over jacket and trousers without a seam → a long skirt, pattern a third as large.

### the look of the events: 7 REJECT
Works: the tax wagon, the feast, the ferry, the green door, the leaning wall and the well stand out of the dark lands; the gold ring says where to go.
1. [must] middle and end moments (carter_2, lamps_2, dog_2, ferry_2, lunch_2): spells, red haze and light pillars fill the picture and the event's thing cannot be found → while an event runs, halve the strength of haze and spell floors within 4 m of its thing, and hold the reward's pillar until the fight is over.
2. [must] small brown things on brown ground (bell_0, bag_0, queue_1, brothers_0): in the Forsaken Wilds and on leaves nothing says "event" but a caption → each event needs one lamp of its own (CANDLE, p 10, r 5) and one pale or coloured thing over 1 m high.
3. [should] captions, all: two or three black boxes and the land's name lie over the very thing or face one should look at (gate_1, mill_0, table_0, master_2) → put the caption above the thing's top edge, one at a time, and hold the name of the land back while an event is seen.
4. [should] lines at the right edge (door_0, dog_0, well_0, bag_0): the text runs under the round buttons and is cut → keep 60 pixels free on the right.
5. [should] ferry, ferry_1: the water is a blue film of rings with the leaves showing through, and the boat stands on it → darken it to near black, opaque in the middle, sink the hull by a third.

## Across all of them

1. **Too few pixels on big plain surfaces** (roof snow, plaster, doors, coats): blurred blotches beside sharp floors. One tiling detail map for snow, plaster and cloth cures most of it.
2. **Capes and collars on the four people are not weighted to the body under them**: stiff shells, black insides, holes at the shoulder. Take the coat's weights, paint the inside.
3. **Townsfolk made out of foes**: red skin, fangs, bald skulls. They need living skin, hair and closed lips.
4. **Blotch noise of one size on everything** (bronze, coat, goat, eyelid): it hides what the stuff is. Half the contrast, and dirt with a direction.
5. **Hard vertical seams on round things** (can, postbox lid, the diner's top hat): average the normals across the seam.
6. **Placed without looking** (heap in the wall, ladder in the goat): a clearance check of 1 m round walls and between things.
7. **Reds are flat salmon under the lamps** (flags, bench cloth, felt): oxblood, with weave and fold.
8. **Captions and effects lie on what one should see.**
