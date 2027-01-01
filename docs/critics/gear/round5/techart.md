# Mixed armour, round 5: The Technical Art Lead

Seen: `tools/tests/out/gear_r11/<class>_01234567.png` and the walk and run of all eight mixes (`ways0` to `ways7`), all twenty classes, brightened; every suspect again in its true brightness at 120 pixels high. Left and right are the hero's own. STILL: said in round 4 and not cured.
**must**: noticed at the size of the game or in the inventory figure. **should**: everything else. The bar is the one asked for this round; where a round 4 must is now a "should" for that reason alone, it says so.
Mix 0, 1, 3, 4 and 6 have never been seen walking before; most of what is new comes from there and is no step back.

## The weights, measured in the files once more
- `legs`: cured. Nowhere in the 160 suits does cloth near the belt hang on the last link of a chain any more (round 4: up to 1,200 cm2 in one suit). Of the points `hung()` gives wholly to the chains 90% are so in the file (round 4: 41%).
- On the shin near the belt: almost nothing is left, but **slime_lord_reefking** has 14 triangles there, and they are the plate.
- `chest` is the other half of the same fault and nobody has looked at it. `backed()` takes the arms away; the **last skirt link stays**: 40 suits, 7,845 cm2 above or near the belt (Cloud Step 1,899, Plague Bell 1,208, Gravelace 549, Silk Widow 442, Reef King 388, Night Vigil 365, Moth Queen 294, Storm Kite 277, White Crane 228, White Gate 214). Three chests have triangles on the shin (Plague Bell, Reef King, Rose Duke), and the Night Vigil **shoulders** have 17 triangles at shoulder height on a skirt link. A point half a metre above its bone is thrown through the air when the bone swings: that is the shard flying before the death knight, the slime lord and the witch, and the thin rods before dragoon and lancer.
- **Cure, one place:** at the end of `backed()`, for `chest` and `shoulders`, every point above hips - .10: weight on `shin*`, `foot*`, `sk?b`, `sk?c` to `hips` (below the spine joint) or `chest` (above it). Below that `chain()` by height, as in `legs`. Set `s.turned`; the guard in `build()` should check the chest too.

| class | round 4 | round 5 | verdict | what is left |
|---|---|---|---|---|
| paladin | 8 | 7.5 | REJECT | a loose flap between the legs, mix 0 (first seen walking) |
| ranger | 8 | 8 | APPROVE | |
| wizard | 7 | 7.5 | REJECT | flat grey sheet, mix 2; black teeth under the hem, mix 0 |
| necromancer | 7.5 | 7.5 | REJECT | pale slab under the arm; two seals in the air |
| barbarian | 7.5 | 8 | APPROVE | |
| dragoon | 7.5 | 8 | APPROVE | |
| totem_master | 7.5 | 7.5 | REJECT | grey smear behind the belt; pale rod between the legs |
| death_knight | 7 | 7.5 | REJECT | shard flying before the chest; cards under the arm |
| arcane_sorcerer | 8 | 7.5 | REJECT | white boots through the skirt, mix 4; black corners, mix 6 (both first seen walking) |
| carrion_witch | 6.5 | 7 | REJECT | blade and threads in the air, mix 7; shard, mix 0; stick, mix 6 |
| bard | 8 | 7.5 | REJECT | white card under the arm, mix 5 |
| slime_lord | 7.5 | 7.5 | REJECT | the plate, 14 triangles; shards, mix 0 |
| boomerang_knight | 7.5 | 8 | APPROVE | |
| lancer | 7 | 8 | APPROVE | |
| dragon_knight | 7.5 | 7.5 | REJECT | plank behind the knee, mix 1 (first seen walking) |
| gunner | 7 | 7 | REJECT | crumbs round both calves, mix 4; black shards, mix 5 |
| monk | 7 | 8 | APPROVE | |
| rogue | 7.5 | 8 | APPROVE | |
| ninja | 7.5 | 8 | APPROVE | |
| vampire | 7 | 7.5 | REJECT | ragged hole in the Bat Lord cape; scrap in the air, mix 6 |

Eight of twenty. The boards are gone from nineteen classes, and with them the worst of it: skirts swing now. What is left is mostly one small loose thing in one or two mixes of a class, most of them named below with their triangles.

### paladin: 7.5 REJECT
Works: seven of eight mixes walk and run without fault.
1. [must] mix 0, walk 6 to 8, run 2, side: a dark red four-cornered flap as large as a hand hangs free between the shins, below the hem → `boots` Black Sun, the island of 43 triangles at x -.11 to -.07, y .15 to .54, z .12 to .15 (on shin and foot; it is the tip of that suit's tabard) and its fellow of 21 triangles on the left: delete. Most probably this; it is the only thing of that size there.
2. [should] mix 3, front, legs Black Sun: STILL a pure black bar in the middle → base colour .04.
3. [should] mix 6, back, legs Candle Martyr: STILL a slit beside the middle. Mix 3, run: a flat dark board under the hem behind.
Cured: shard at the shin (mix 5), hole under the oval plate (mix 2).

### ranger: 8 APPROVE
Works: all eight strides hold; Orchid and Owl Hour are beautiful in the run.
1. [should] mix 5, walk and run, legs Leaf Cloak: between the knees cloth is stretched into grey stripes.
2. [should] mix 7, back, chest Roseflight: STILL the faceted red patch, mostly under the quiver. Mix 1, back: wood grain, milder.
3. [should] mix 4, back, chest Rot Garden: strands like hair. Mix 1 and mix 7, back: the skirt puffs out like a pumpkin.

### wizard: 7.5 REJECT
Works: the slab at the hip is gone at last; no boards; mix 1, 4, 5, 7 very good.
1. [must] mix 2, walk 1, 7 and 8, run 1, 6, 7 and 8, legs Lost City: before and below the left knee a flat sheet, pale grey, without paint or fold, with a hard corner → the inside of a panel (main part, between belt and knee, left): dark cloth patch and roughness .9, or delete it; it covers nothing.
2. [must] mix 0, walk 8, run 5 to 7, legs Lightning Rod: a row of black triangles like shark's teeth stands under the hem between the legs → ends of a torn panel behind: islands of 103 and 155 triangles on sk3c and sk2c, y .13 to .84: cut them at the hem.
3. [should] mix 6, walk 8, run 5 to 7, legs Light Keeper: a cream sheet in stripes between the thighs under a black skirt → the skirt's black.
4. [should] mix 3, front, legs Folded Sky: the hem of the tabard hangs in two loose squares.

### necromancer: 7.5 REJECT
Works: the hole in the Vertebral skirt is closed but for a small one at the hip; all skirts swing well.
1. [must] mix 7, run 3 to 7, chest Borrowed Hands: STILL a white-blue slab between arm and back → the cape's inner face has no paint and low roughness: cloth patch, darkened, roughness .9.
2. [must] mix 0, front, in the inventory: two red seals hang in the air between the shins, left and right of the tabard's tip (legs Wax Seal) → delete both. In the run a dark web with a loose bar lies under the same skirt → delete.
3. [should] mix 1, side, helm Skeleton Keys: STILL crumbs behind the nape. Mix 6, front: a rag stands off the left hip; the tabard's tip hangs by a corner.

### barbarian: 8 APPROVE
Works: cape, kilts and furs carry every mix; mix 3, 6 and 7 are the strongest figures of the whole round.
1. [should, close to a must] mix 2, side, legs Tusker: STILL smooth satin with pale pink edges in the light of the game, while the flat sheet shows fur. At true brightness and game size it passes for red cloth, so it does not hold the class back → the edge light finds smooth normals there: normals from the fur, or less rim for this material. White Bear and Broken Chains have a little of it.
2. [should] mix 1, both rear quarters: STILL the stalk of ice behind the right shoulder. Mix 4, back: STILL the red ribbon off the hip.
3. [should] mix 2 and mix 5, run: dark splinters under the hem.

### dragoon: 8 APPROVE
Works: no boards; the helmet piece is gone from the shoulder; White Crane has a real back of the head.
1. [should] mix 4, walk 1 and 5: a thin blade stands 15 cm out before the belt → chest White Crane, 65 triangles at y 1.10, z .14 to .17, on the last link (see above).
2. [should] mix 2, run 6 to 8, legs Heavenfall: dark splinters behind the front shin. Back of the helm: one small barb on the right.
3. [should] mix 6, back: STILL black feathers on the right only.

### totem_master: 7.5 REJECT
Works: every stride holds; Spirit Wing's ribbons are at their best in the run.
1. [must] mix 1, both sides and rear quarters, in the inventory, legs Moon Feather: STILL a half clear grey blade with smeared paint stands out behind the belt at hand height. Mix 3, side, legs Storm Antler: STILL, now brown, over the hip → rests of the cape's closing skin: delete.
2. [must] mix 0, run 4 to 8 (and walk), and mix 3, run 6 and 7: a pale rod lies level between the legs, light against dark → a web of few triangles from thigh to thigh in legs Standing Stone or boots Storm Antler, and in legs Storm Antler; its owner I could not prove: switch the pieces off one by one in mix 0, run 6.
3. [should] mix 4, front and left: STILL brown scraps round the left knee (legs River Bark). Mix 7: STILL the hem like a log. Mix 3, front: the tabard's tip hangs apart from the tabard.

### death_knight: 7.5 REJECT
Works: planks, block at the knee, holes in the seat: all cured; cage and banner splendid.
1. [must] mix 0, all of the walk, run 4, 5 and 8: a grey shard on a hair flies a hand before the chest and dances → shoulders Night Vigil, very probably the 15 and 2 triangles at (.21, 1.47, -.13) that hang on a skirt link: to `chest` or delete.
2. [must] mix 5, run 1 to 6, chest Night Vigil: STILL white and black cards fan out under the right arm → 83 cape points still carry arm weight and 365 cm2 the last link; the white is the inner face: dark patch.
3. [should] mix 0, back, legs Hourglass: STILL one smooth grey-brown surface. Mix 0, run 7: a loose splinter at the front shin. Mix 6, back: two small dark holes.

### arcane_sorcerer: 7.5 REJECT
Works: Planetarium, Stargazer, Star Crescent: three of the best skirts in the game. Passed in round 4 on mix 2, 5 and 7; these two were not to be seen then.
1. [must] mix 4, walk 2 to 4, run 1 to 3 and 8, boots Eleventh Hour: the white shaft stands out above the knee and comes through the red skirt as a white patch → shrink the shaft's top 3 cm towards the leg and end it under the knee cap.
2. [must] mix 6, walk 4, run 1, 2, 5 and 8, legs Monocle: two black corners like the ends of boxes and a few loose shards between the legs → island of 70 triangles at x -.07 to .11, z .11 to .14, and the lowest ends of the back panel: cut at the hem; drop the shards.
3. [should] mix 2: STILL mirror-white straps and seat burn out. Mix 1: a red-black web under the hem.

### carrion_witch: 7 REJECT
Works: mix 1, 3, 4 are fit to ship; no boards; no sticks in mix 7's stride.
1. [must] mix 7, front and left front, in the inventory, chest Silk Widow: a smooth blue-black blade a forearm long and white threads hang in the air left of the leg; from behind the net skirt stands out to the left alone like a wing → one-sided rest: delete the left wing, blade and threads, mirror the right half. The blurred back is better, still smooth (should).
2. [must] mix 0, walk 3 and 7: two dark strips fly before the belly → chest Moth Queen, 32 triangles near (.10, 1.08, .04) on the last link. Mix 5, walk 3 and mix 7, walk 3: the same, smaller (Gravelace, Silk Widow).
3. [must] mix 6, run 6 to 8: a violet stick a hand and a half long stands slanting between the legs → chest Plague Bell, island of 8 triangles at x -.21 to -.16, y .16 to .58, z -.24 to -.19: delete.
4. [should] mix 2, run: the inside of the Moth Queen skirt is a large dark flat sail down to the floor → shorten by 15 cm, tear the hem. Mix 7, run 3: dark funnels at the shins.
5. [should] mix 5, back, chest Gravelace: STILL a blurred strip in the middle. Mix 3, back: a clean roof of feathers now, a little stiff.

### bard: 7.5 REJECT
Works: skirts, harps, organ; mix 0, 1, 3, 7 are finished.
1. [must] mix 5, run 3 to 5, chest Score Bearer under shoulders Foolscap: STILL (a "should" in round 4), now clearly seen at game size: a white-blue card like a sheet of paper under the right arm → inner face of the cape without paint; the piece has triangles between arm and skirt links: weights to chest, dark patch.
2. [should] mix 4, run: an orange square dances between the shins. Mix 6, walk 4 to 8: a strip of leather flaps at the left knee. Both: delete.
3. [should] mix 1, run: pale slits in the cape.

### slime_lord: 7.5 REJECT
Works: seven strides out of eight; the hat, the globes, the coral.
1. [must] mix 2, walk 4 and 5, run 2, legs Reef King: STILL the dark green plate before the belly → exactly 14 triangles, 542 cm2, at (.19, .99, .04), left hip: shinL .62, thighL .20. To hips 1.0. `hung()` does not take them because they lie close to the leg.
2. [must] mix 0, walk 3, run 1: three dark feathers fly before the belt → chest Reef King, two islands of 12 and 11 triangles at (.16, 1.10, .04) on shinL and sk3c: to hips.
3. [should] mix 3, run 3 to 5, legs Tide Crown: needles between the knees. Mix 1: STILL the gold star on no stem. Mix 2, back: STILL the cravat at the nape.

### boomerang_knight: 8 APPROVE
Works: Dust Devil hangs under the belt and has no spike; eight full figures.
1. [should] mix 0, back, legs Peregrine: STILL dark trousers between the flags; it reads as an open coat.
2. [should] mix 2, 4 and 7, run: cloth stretched in stripes from knee to knee, in mix 7 a loop with a hole → last rows of the inner panels off.
3. [should] mix 6, walk 2, run 3: a dark chip behind the calf and one in the air.

### lancer: 8 APPROVE
Works: White Gate and Last Bastion walk as cloth; the shield is whole; the red is matt. The closed class it was.
1. [should] mix 3, walk 3 and 7: a thin rod stands out before the belt → chest White Gate, 20 triangles at (.01, 1.18, .19) on the last link.
2. [should] mix 0, walk 1 and 8, run 1 and 8 (legs Portcullis), and mix 2, run 1 and 8 (legs Last Bastion): a dark strip, a thin rod with a hook between the shins. Mix 2, front: the same hook hangs in the air beside the left shin.
3. [should] mix 6, run 1 to 3, legs Last Tourney: thigh cloth and plate stretched from leg to leg like rubber.
4. [should] mix 4, left side, legs Fallen Gate: a clump of rags at the left knee only.

### dragon_knight: 7.5 REJECT
Works: the plate of Furnace Heart is gone; mix 0, 3, 4, 5, 6 without fault.
1. [must] mix 1, walk 5 to 8, run 3 to 6, legs Jade Wyrm: a light brown plank stands level behind the knee and under the thigh → web between skirt and right shin: 84 triangles at x -.28 to -.09, y .41 to .56, z -.16 to -.01, half on shinR, half on sk5b and sk6b: wholly to the shin, or cut.
2. [should] mix 7, run: a square red flap behind the front shin. Mix 2, run 1, 2 and 8: a white band from thigh to thigh; front: the tabard's tip hangs apart.
3. [should] mix 4, back: STILL gold crumbs. Mix 1, left front: STILL a white smear on the hip.

### gunner: 7 REJECT
Works: Red Battery has cloth round the thighs and no longer shows the room; mix 1, 6 and 7 very good.
1. [must] mix 4, walk 2, 3, 6 and 7, run 1, 4 and 5, boots Brimstone: a cloud of black chips round both calves → three islands beside the shaft (116 triangles at x .14 to .31, 109 at x -.31 to -.14, 38 at x -.24 to -.12; y .29 to .59, all behind, z under 0): delete.
2. [must] mix 5, run 1, 2, 7 and 8, walk 7, legs Sky Rockets: STILL (the barb has gone, shards have come): black torn bars between the knees → the web of the inner panel, 243 triangles at x .09 to .31, y .34 to .51, half on shinL: delete below y .5.
3. [should] mix 2, both front quarters, legs Brass Boiler: STILL a bright sharp corner at each knee; now that both sides have it, it reads as a coat tail. Mix 3, left front: the left hoops stand further off than the right. Mix 0, run 4: two scraps under the hem.

### monk: 8 APPROVE
Works: the spider's legs are gone; Jade Shroud is a skirt of scales now.
1. [should] mix 7, run 4 to 7, legs Pine Garden: a yellow sheet with black gaps between the legs; back: one sees the room at the waist left and right.
2. [should] mix 0, back: STILL the straw hat cuts through the jade disc. Mix 5: STILL red heel, black shoe; red patch on the right knee.
3. [should] mix 1 and mix 6, run: cloth in strips like wood between the knees. Mix 5, walk 2 and 6: a thin dark rod before the belt.

### rogue: 8 APPROVE
Works: the spike is gone. Best moving class of all; mix 1, 3 and 7 could be on the box.
1. [should] mix 5, walk 1, 4 and 8, run 1, 2 and 6, legs Ash Coat: a narrow blade lies level between the knees → drop.
2. [should] mix 6, walk 1, 2 and 8: two chips under the hem.

### ninja: 8 APPROVE
Works: no plates; all eight walk like cloth.
1. [should, close to a must] mix 6, back, chest Stag Beetle: STILL black mirror crumple; the wings cover most of it → roughness .5, smooth normals.
2. [should] mix 0, front and back, legs Stag Beetle: one orange-black card stands off outside each knee → 4 cm in, or drop.
3. [should] mix 6, side: a chip in the air before the left shin. Mix 7: STILL a cloth on the right shoulder only.

### vampire: 7.5 REJECT
Works: gowns, coffin, mirror; mix 1, 5 and 7 run superbly. The black marks are down to two or three strokes at the hem (should).
1. [must] mix 4, both rear quarters, in the inventory, chest Bat Lord: STILL: between cape and arm a ragged dark hole on both sides, with a crumpled grey plate in it at the waist → cut the cape's edge as one line, paint the body behind it with the corset's leather, drop the crumpled plate. The middle hole is closed.
2. [must] mix 6, walk 2 and 3, legs Bat Lord: a torn scrap as large as a fist flies alone between the legs → delete (an island of a few triangles in the hem, on sk4c or sk5c).
3. [should] mix 2 and 3, run 6 to 8, legs Sacred Heart and First Communion: a stiff red tongue behind the front shin. Mix 3, sides: the white skirt begins ruled over the corset.

## Across all of them
1. **Chest pieces on skirt links and shins** (numbers and cure above): death knight, slime lord, carrion witch, bard, dragoon, lancer. One change in `backed()`.
2. **Webs between shin and skirt**: dragon knight, gunner, boomerang knight, lancer, ranger, monk, rogue. `strided()` takes one step and one size; take three (walk wide, run wide, knee high) and drop every triangle whose longest edge doubles.
3. **Loose things in `boots` from the old suit**: paladin Black Sun, gunner Brimstone: no island of a boot further than 3 cm off shin and foot.
4. **Inner faces without paint** shine white in the run: Borrowed Hands, Night Vigil, Score Bearer, Lost City. Every triangle that looks at the body gets the piece's cloth at half its value, roughness .9.
5. `afloat.py` still finds only the four old things, all harmless to the eye. It looks at a man who stands.
