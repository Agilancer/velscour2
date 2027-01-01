# Mixed armour, round 4: The Technical Art Lead

Seen: `tools/tests/out/gear_r9/<class>_01234567.png` (mix 0 to 7, eight sides and above) and mix 2, 5 and 7 in the light of the game (standing, game camera, phone, walk, run), all twenty. Every must was enlarged before it was written down. Left and right are the hero's own. STILL: said in round 3 and not cured. **[phone]**: noticed at game size or in the stride; **[near]**: only enlarged.
Nothing is said about the stride of mix 0, 1, 3, 4 and 6: nobody has photographed it.
The flat sheets (05:27 to 05:28) are older than the matt cloth of Tusker, White Bear, Last Tourney, Furnace Heart and Scalesmith (05:34 and later). Last Tourney's skirt (lancer mix 6) is on no newer picture: whether it still shines is NOT judged.

## First of all: the new weights never reached the files
`hung()` and `backed()` in recast.py change `s.W`. `hale.save()` (line 372) writes weights back only where `s.turned` is set, and recast.py never sets it. So only the points that were added new (borrowed skirts, linings, sleeves) hang as intended; every point a suit had before keeps its old weight.
Measured over the 160 suits in the repository:
- of 538,764 points of `legs` that `hung()` gives wholly to the chains, 219,211 (41%) are so in the file;
- 334,108 of 945,434 points of `legs` would still move by more than .3 of their weight if `hung()` ran on the file now;
- 79,404 points of `chest` still carry the arm weight that `backed()` takes away.

Where the boards stand, the points at the belt have .41 to .85 of their weight on the last link of the chain in the file, and 0.0 after `hung()` has run on the same file in memory: dragoon Steeplejack, Night Vigil, Reef King, White Gate, Lost City.
**Cure: in both functions, after `s.W` is written, `s.turned = getattr(s, 'turned', np.zeros(s.n0, bool)) | (np.abs(s.W - before).sum(1) > .01)`.** Then recast all, run the three stride sheets again, and look: a skirt that has never been seen with its right weights may show something new. A check belongs in pieces.py: run `hung()` on the saved file in memory, and nothing may move.
Musts marked (W) below have this cause, or very probably have it.

| class | round 3 | round 4 | verdict | what is left |
|---|---|---|---|---|
| paladin | 8 | 8 | APPROVE | |
| ranger | 7 | 8 | APPROVE | |
| wizard | 7 | 7 | REJECT | slab at the hip, boards in the stride |
| necromancer | 7.5 | 7.5 | REJECT | slab under the arm, hole in the skirt |
| barbarian | 7.5 | 7.5 | REJECT | Tusker skirt shines pink from the side |
| dragoon | 7.5 | 7.5 | REJECT | boards (Steeplejack), a piece of helmet on the shoulder |
| totem_master | 6.5 | 7.5 | REJECT | grey cards behind the belt |
| death_knight | 6.5 | 7 | REJECT | boards (Night Vigil), cape in cards, block at the knee |
| arcane_sorcerer | 7.5 | 8 | APPROVE | |
| carrion_witch | 6 | 6.5 | REJECT | boards, sticks, blurred back |
| bard | 6.5 | 8 | APPROVE | |
| slime_lord | 7.5 | 7.5 | REJECT | boards (Reef King) |
| boomerang_knight | 7 | 7.5 | REJECT | Dust Devil top edge and spike |
| lancer | 7.5 | 7 | REJECT | boards (White Gate), straps (Last Bastion) |
| dragon_knight | 8 | 7.5 | REJECT | board (Furnace Heart), first seen in mix 7 |
| gunner | 7 | 7 | REJECT | crates, barb, sharp corner |
| monk | 7 | 7 | REJECT | sticks between the legs |
| rogue | 7.5 | 7.5 | REJECT | spike on the shin |
| ninja | 8 | 7.5 | REJECT | board (Black Parasol) |
| vampire | 7 | 7 | REJECT | holes in the Bat Lord cape |

Four of twenty. At rest this is much better than round 3: the borrowed skirts of bard, sorcerer, death knight and witch are real skirts with real cloth, one-sided strips are gone, nearly every crumb is gone. For slime_lord, dragon_knight and ninja the only must has cause (W); if the new weights do what they promise and nothing else comes up, these three pass.

### paladin: 8 APPROVE
Works: three strides without a tear; the recast Cathedral boots are clean.
1. [should, phone] mix 3, front, legs Black Sun: STILL, the middle panel is pure black without a fold → base colour .04.
2. [should, near] mix 5, walk and run, boots Blue Window: STILL, a small dark shard behind the front shin → drop.
3. [should, near] mix 2, back, legs Seraph: STILL, a small black hole under the oval plate. Mix 6, back, legs Candle Martyr: the slit is narrower, still open at one place → close both.

### ranger: 8 APPROVE
Works: ribbons, splinters and boot cuffs in the skirt are gone; all three strides are good.
1. [should, near] mix 1, back, legs Roseflight: the cloth still has wood grain in rings, and the skirt puffs out like a balloon from the side → plainer patch, top third 3 cm in.
2. [should, near] mix 7, back, chest Roseflight: between the shoulders still a faceted red patch, much smaller, under the quiver in the game → smooth normals.
3. [should, near] mix 5, face, helm Roseflight: STILL, one looks past the chin into a hollow with wood-coloured insides → neck ring.
4. [should, near] mix 5, walk and run: a flat sliver floats between the knees (legs Leaf Cloak or boots Owl Hour) → drop.

### wizard: 7 REJECT
Works: the cloud round the right arm is gone but for one crumb; backs and capes are the best part.
1. [must, phone] mix 0, front and left front, legs Lightning Rod: STILL for the third time, a flat pale slab with a square top stands off the left hip, a black peg on it → delete that island; x about +.25, just under the belt.
2. [must, phone] (W) mix 2, walk 3 and 7, run 5, legs Lost City: a black plate with a square top stands before the belly when the left knee rises. Mix 5, walk 6 and run 4, legs Ink Warden: the same with a gold edge.
3. [should, phone] mix 7, run, legs Compass Rose: a triangle of thin bars, the rest of the compass, sticks out in front of the knee → drop. Mix 5, run: scraps trail under the hem → drop.
4. [should, near] mix 0: one crumb beside the right shoulder → drop.

### necromancer: 7.5 REJECT
Works: the boots no longer come through at the calves from behind; the crumbs at the nape are gone.
1. [must, phone] mix 7, side view, in every walk and run picture, chest Borrowed Hands: between arm and back a smooth blue-white slab without paint stands off like sheet metal → inner face of the cloak: the cloth's dark colour, roughness .9. Its arm weight is not cured either (W).
2. [must, phone] mix 2, game camera from the side and the back quarter, legs Vertebral: a hole as large as a hand in the pale skirt, brown lining and the black boot in it; in the run several → close it with the pale cloth, not with dark cloth: a dark lining in a white skirt is seen as a hole.
3. [should, near] mix 2, run: two dark scraps under the hem; mix 0, left side: STILL one seal in the air → drop.

### barbarian: 7.5 REJECT
Works: White Bear is fur from the side now, the slit skirts are closed, mix 7 is very strong.
1. [must, phone] mix 2, side view, walk and run, legs Tusker: STILL in the light of the game, taken after the matt pass: the side of the skirt is smooth, without fur, and shines pink along its folds. In the flat sheet the fur itself is good → what shines is the cloth between fur and front panel: fur patch or cloth patch there, roughness .9, check metal and sheen of this material.
2. [should, phone] mix 1, both rear quarters, shoulders Glacier Heart: STILL the stalk of ice behind the right shoulder only → drop.
3. [should, near] mix 6, back, chest Glacier Heart: an orange square chip at the left end of the fur roll → drop. Mix 4, back: STILL the ribbon stands off the right hip.

### dragoon: 7.5 REJECT
Works: the White Crane helm has a real back now; Storm Kite walks without boards.
1. [must, phone] (W) mix 7, walk and run, legs Steeplejack: two black strips with square tops stand before the thigh like planks, up to the belt.
2. [must, phone] mix 2, from behind and the left rear quarter, helm White Crane: a salmon piece of the old helmet, jaw and curl, lies loose on the right shoulder; two small barbs stand off the helm's right side → delete both (the shoulder piece is no part of Falling Star: it has the crane's colours).
3. [should, near] mix 2, back, at the waist: crumbled square crumbs on the upper edge of the skirt (Heavenfall) → clean edge, 5 cm under the belt.
4. [should, near] mix 6, back: STILL black feathers on the right shoulder only.

### totem_master: 7.5 REJECT
Works: Moon Feather and Storm Antler in their own skirts are right: the worst fault of round 3 is gone.
1. [must, phone] mix 1, side and both rear quarters, legs Moon Feather: behind the belt a grey blade with blurred paint lies across the seat and stands out to both sides as far as the hands. Mix 3, side, legs Storm Antler: a half clear grey square with a hard corner stands 10 cm off the seat → both are the leftover closing skin of the cape: delete.
2. [should, phone] mix 2 and mix 5, left front, legs Spirit Wing and Rain Drummer: STILL ribbons at the left hip stand out 25 cm at rest; in the stride they look right → lean them down by half.
3. [should, near] mix 4, left side, legs River Bark: STILL a brown scrap beside the left knee → drop.
4. [should, phone] mix 7, run, legs Mask Bearer: the end of the back panel is a stiff roll like a log → flatten, more weight to the last links.

### death_knight: 7 REJECT
Works: the Night Vigil cape is whole from behind and no longer spikes at phone size; Hourglass has a back.
1. [must, phone] (W) mix 7, walk 1, 5 and 8, run 3, legs Night Vigil: two black planks with square tops stand before the thigh, a hand away from the belt.
2. [must, phone] (W) mix 5, run, chest Night Vigil: STILL, milder: under the right arm white-blue and black cards fan out.
3. [must, phone] mix 5, walk and run, legs Mortsafe: STILL, a black block with a square lower edge dangles at the left knee → drop.
4. [should, near] mix 0, back, legs Hourglass: one smooth brown surface, almost without folds or weave, with a small framed picture in it → cloth patch of this suit. Mix 6, back: STILL two dark holes, now lined dark → lining in the skirt's own colour.

### arcane_sorcerer: 8 APPROVE
Works: both musts are cured; the Eleventh Hour skirt is one piece, the block on the belly is gone.
1. [should, phone] mix 2, back, legs Nine Moons: STILL, the white patch on the seat burns out in the game's light → roughness .5, clean V. In walk and run a rag with a ragged arm hangs between the shins → drop.
2. [should, near] mix 7, walk and run, legs Eleventh Hour: a loose black wedge and a bit of glowing orange hang at the left knee → drop.
3. [should, near] mix 7: the sides of the skirt stand out stiffly in front view → 5 cm in.

### carrion_witch: 6.5 REJECT
Works: Plague Bell and Silk Widow have skirts now, Ossuary hangs together, no thread in the air by the knee in mix 1.
1. [must, phone] mix 2, walk 2, legs Moth Queen: STILL, a smooth violet block like a box over the raised knee, open inside (W, and it has next to no paint) → weights, then cloth patch.
2. [must, phone] mix 7, walk and run, legs Gravelace: a dark triangular plate before the belly (W), two black sticks between the legs, threads behind the knee → weights; drop every strip under 3 cm wide.
3. [must, phone] mix 7, back, chest Silk Widow: STILL, the upper back is one blurred skin, below it half black, half brown → black from the left half, mirrored. Mix 5, back, chest Gravelace: better, the middle strip is still blurred (should).
4. [should, near] mix 3, back, helm Gravelace: half a smooth blue ball, half a fan of feathers → feathers over the ball. Right of the skirt a stiff flap with a square end → drop.
5. [should, near] mix 6, left front: a pointed black rag stands out beside the left hip → drop.

### bard: 8 APPROVE
Works: the most improved: three new skirts, the hump in the cape is gone, all three strides hold together.
1. [should, near] mix 2, walk 3 and run, legs Violoncello: a thin white blade before the knee; in run 4 pale glassy slivers between the legs → drop.
2. [should, near] mix 7, left front and side, legs Score Bearer: the strips of sheet music hang 10 cm before the legs, stiff → 5 cm in.
3. [should, near] mix 5, run: blue-white cards under the right arm (W, cape). A pale tongue lies on the middle of the cape without reason → drop.

### slime_lord: 7.5 REJECT
Works: seven mixes are finished figures; Rust Bucket (mix 5) walks without boards now.
1. [must, phone] (W) mix 2, walk 1, 5 and 8, run 6, legs Reef King: STILL, a broad dark green plate stands up before the belly at every left step. In the file the front tabard (346 triangles) has .92 of its weight at the top on the last link.
2. [should, near] mix 2, back, chest Dead Man's Coat: STILL the cravat at the nape. Mix 1, boots Dead Man's Coat: STILL the gold star behind the heel on no visible stem.

### boomerang_knight: 7.5 REJECT
Works: the strip of Moon Crescent is gone; mix 1, 3, 4, 5, 7 are good.
1. [must, phone] mix 6, back, sides and rear quarters, legs Dust Devil: STILL, on the right a cloth with a square top stands over the chest's hem, and a long spike of cloth sticks out behind the seat → cut the top 5 cm under the belt, drop the spike, and the shreds at the left knee.
2. [should, phone] mix 0, back, legs Peregrine: STILL, between the two flags one sees leg, belt pouch and straps → the lining did not take here; a back panel from the front tabard.
3. [should, phone] mix 2, walk, legs Swallowtail: a dark strap with a hook at its end hangs before the shin → drop. Mix 5: STILL the barbed pendant between the knees → drop.

### lancer: 7 REJECT
Works: at rest still the best closed class; the red of chest and skirt is calmer on the flat sheet already.
1. [must, phone] (W) mix 5, walk 1, 3 and 8, run 3, legs White Gate: STILL, a black plate like an open door before the belly.
2. [must, phone] mix 2, walk 5 to 7, run 4 to 6, legs Last Bastion: between the legs a dark horizontal board with a gold edge, a rod under it, two stiff strips behind → the back tabard and its straps: weights (W), drop the rod.
3. [should, near] mix 7, left front, shoulders Last Tourney: STILL half the shield's gold frame stands free → drop.

### dragon_knight: 7.5 REJECT
Works: as in round 3, and the seat of Furnace Heart is cloth now.
1. [must, phone] (W) mix 7, walk 3 and 7, run 5 and 8, legs Furnace Heart: a dark plate with a square top stands before the belly. Nobody had seen this mix walk before.
2. [should, near] mix 7, run: a thin stick beside the knee → drop. Mix 4, back: STILL gold crumbs at the nape. Mix 1, left front: STILL a white smear on the hip.

### gunner: 7 REJECT
Works: the Sky Rockets boots are whole, Bellows Pack is cloth, Brimstone is calm.
1. [must, phone] mix 3, front and left front, legs Red Battery: STILL, on the left hip an open crate, one sees the room through it → inner wall in dark red, or the two hoops 6 cm in.
2. [must, phone] mix 5, walk 1, run 2, 3 and 7, legs Sky Rockets: STILL, a black barb a hand long stands level from the right knee → the island at the hem of the right leg: drop.
3. [must, phone] mix 2, right side, standing and walking, legs Brass Boiler: STILL, a bright sharp corner of coat hangs beside the right knee like a sheet of paper → cut it off with the hem, or the coat's brown. Left: a grey stick beside the knee → drop.

### monk: 7 REJECT
Works: Cloud Step and Pine Garden are better closed; Shrine Gate boots no longer change at the ankle in front.
1. [must, phone] mix 2, walk 6 to 8 and run, legs Jade Shroud: STILL, unchanged: a dozen green and black sticks spread between the legs → drop every strip under 3 cm wide, then weights.
2. [must, phone] mix 7, walk 2 and 6, run 4, legs Pine Garden: brown strips stand before the knee like sticks, a plate at the belly (W: 1,030 cm2 of this skirt's top still hang on the shins).
3. [should, near] mix 0: STILL the hat cuts through the disc. Mix 5, back, boots Shrine Gate: STILL red heel on a black shoe; the right knee is half red in front.

### rogue: 7.5 REJECT
Works: mix 7 is the best single picture of the round, at rest and in the stride.
1. [must, phone] mix 2 (boots Ash Coat) and mix 5 (boots Rust Fang), walk 5 to 8, run 3 and 4: STILL, unchanged: a dark spike stands level behind the shin of the front leg → the island of 42 triangles from the Nightblade cast, right shin, y .36 to .48; delete it in the parent and in both boots.
2. [should, phone] mix 5, standing from the side, walk 2 and 3, legs Ash Coat: STILL the dark pebble between the knees → drop.

### ninja: 7.5 REJECT
Works: as in round 3 at rest; mix 2 walks perfectly.
1. [must, phone] (W) mix 5, walk 1 and 8, legs Black Parasol: a black square plate stands off the belt before the belly. In round 3 I praised this mix's skirt; the plate is clear on these sheets. Mix 7, walk 3 and 7, legs Moss Ghost: a smaller one before the knee.
2. [should, phone] mix 6, back, chest Stag Beetle: STILL black mirror crumple under the wings → roughness .5, smooth normals. Close to a must.
3. [should, near] mix 5, back, legs Black Parasol: the top edge is ruled, a small black squiggle lies on the seat → under the belt; repaint. Mix 7: STILL a cloth on the right shoulder only.

### vampire: 7 REJECT
Works: Bat Lord and Empty Mirror have good skirts, the gown's hem is torn now, mix 5 runs very well.
1. [must, phone] mix 4, both rear quarters and back, chest Bat Lord: STILL, under each shoulder blade a hole as large as a hand between cape and arm, torn bits in it, and a small black hole in the middle of the cape → close the middle hole from its border; cut the cape's edge as one line and lay it on the back: an open cape is no fault, a ragged hole is.
2. [must, phone] mix 0 and mix 1, back, chests Sacred Heart and First Communion, and mix 3, back, legs First Communion: STILL, black marks like letters on the pale cloth → they are tears with the dark under-body behind: close them, or repaint with the cloth beside them.
3. [should, near] mix 2, front, legs Sacred Heart: STILL a scrap on a thread beside the left ankle; in the run two straps swing behind the knee → drop.

## Across all of them
1. **Weights that are not saved** (see above): wizard, dragoon, death knight, slime lord, lancer, dragon knight, ninja, carrion witch, monk, and the capes. One line of code.
2. **Strips, sticks and shards**: monk, rogue, gunner, lancer, carrion witch, boomerang knight, death knight, paladin. Two rules would take nearly all: in `legs` and `boots` no island under 3 cm wide and over 10 cm long unless it lies on other cloth along its whole length; no island of `boots` that stands more than 3 cm off the shin.
3. **afloat.py still looks at a man who stands.** It reports four things, all of them no fault to the eye, and none of the twenty and more that are seen in the walk.
4. **Dark lining in pale skirts** reads as a hole: Vertebral, Old Colours. Lining in the skirt's own colour at two thirds of its value.
5. **Faces that look inward** have no paint or shine: Borrowed Hands cloak, Tusker, Moth Queen.
