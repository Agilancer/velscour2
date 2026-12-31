# Round 41, twenty-one of the walking dead, second look: the Technical Art Lead

`paint.py` over all twenty-one: 0 faults. Notes that the eye confirms are in the blocks.

### dead_lid: 8 APPROVE
Works: a coffin of dark planks with cords round it, a skeleton's hand coming out under the lid, a pale skull in front of it: his name in a quarter of a second, from behind even better than from in front.
Last time's musts: no bottom: CURED (closed from every side). Coffin hanging in the deaths: CURED at the end (it lies beside him in all three; on its way down see 1). Bigger than he is from above: CURED enough (three steps darker; skull and arms stand clear of it from in front and from the side).
1. [should] `dieB` 1.15 to 1.41, `dieS` 1.15: it sinks slowly and level, a knee's height over its own shadow. → On the floor by 1.15 (.25 s of fall), one end first.
2. [should] `atk` .79 to 1.15, `atk2` .22 to .54: it lies level across back and nape, the head is gone behind it. → `load` 15 degrees back, or neck 15 degrees up.
3. [should] planks: brown, orange and pale blots across the joints. → Half the contrast along the grain, dark in the joints.

### dead_lurker: 8 APPROVE
Works: antlers, root leg, long pale hands, mushrooms on breast and arm: an outline of his own from every side; twigs and roots stay stiff where they should.
1. [should] coat tail from inside (walk 1 to 5, run 3 to 5 and 8): blue-white, the coldest and lightest thing on him. → Back faces half as light.
2. [should] `cast` 1.07 to 1.57: a pale plank of loincloth as long as his shin under the hips. → Cut it into two strips, one to each thigh.
3. [should] back: bare brown leather, the leaves are only in front. → Wet leaves and moss over shoulders and hem.

### dead_miller: 8 APPROVE
Works: chalk-white man, honey-brown sack on a strap, red hands: three clear areas, read at 120 pixels from every side; the skinning is faultless in the deepest knee bend.
Last time's must: the open mouth of the sack: CURED (tied off, a tuft on top, nobody looks through).
1. [should] lightness (the machine: whole .48, kind up to .35; chalky): one cream without a shadow from hair to knee. → A quarter darker, armpits, folds and eye sockets down to .08.
2. [should] the strap (looks row 1, front and face) ends cut off square on the shoulder. → Over the shoulder to the sack.
3. [should] sack in the light: gold rather than linen. → Saturation down by a third.

### dead_noose: 7 REJECT
Works: noose with a true hangman's knot in pale hemp on a dark man, neck a hand too long: he has his name now, and it is seen from above.
Last time's must: no rope: CURED as an object, not in the way it hangs, point 1.
1. [must] the free end has no weight. It stands upright in the air (phone pictures 1 to 3, all three; `cast` .72 and 1.00; `dieB` 1.67: a metre straight up over a corpse), points level ahead (walk 5 and 7, run 4 and 8, `atk2` .66 to .90), folds in a sharp corner (walk 5, 7; looks row 5, 2nd). It is the lightest and thinnest thing on him, so it is what one looks at: a wire, not a rope. The bones of the rope go on turning with breast and neck and swing freely. → Every bone of the rope drawn towards straight down (world), at most 25 degrees off plumb when standing and walking, 50 in a blow, damping so that it is at rest after .4 s, no more than 30 degrees between one bone and the next; only `cast` .46 to .87 may throw it, and then with the end in the hand; in the deaths down to the floor. Test: in every picture of walk, run and stand the tip is lower than the knot.
2. [should] noose (looks row 1, side and face): it lies round jaw and back of the head at the height of the ears, a finger off the skin. → 6 cm lower, drawn in until it touches all round.
3. [should] `cast`: the hand never holds the end it throws. → Tip bone to the right hand from .33 to .72.

### dead_nurse: 7.5 REJECT
Works: cap, puffed sleeves, laced waist, one hand held out: a nurse with too much on her apron; two light spots from behind as well now; the skirt goes well in walk, run and both blows.
Last time's must: skirt when she kneels and when she lies: STILL, point 1.
1. [must] STILL: `cast` .96 to 1.39: before her breast a black box with a jagged rim stands up as high as her head hangs, the knee somewhere inside; at 1.17 a second hole behind. It is the held pose of her only deed. `dieB` 1.67 and 1.93, `dieS` 1.67 and 1.93: from hip to boot black splinters with edges like broken glass. The dark lining took the light off it, the form is the same. → As with dead_husk: front of the skirt above the knee to `thigh` by 70 per cent, `sk` only below it, over three loops, waist wholly to `hips`; or in `cast` the front knee under 40 degrees, the bend out of the back. In the last three keys of both deaths thighs together, `sk` down to the floor. Test: `webs.mjs` over `cast`, `dieB`, `dieS`.
2. [should] cap (face picture, walk, run): a dome with hard corners, a rim and a chin strap: from the side a steel helmet. → Soft crown with folds, half as high, the frill hanging down 4 cm, no straight rim.
3. [should] violet blots on breast and sleeves: camouflage. → One dark flood from the breast to the hem.

### dead_open: 8 APPROVE
Works: red against bone against black shins; ribs with real gaps, a face red to the hairline; every joint clean in every deed.
1. [should] from the game's camera (rows 4 and 5) the open belly is under the bent trunk; he is simply a bloody one. → Two loops of gut over the belt to the thigh, wet, on bones with lag.
2. [should] `dieF` 1.67 and 1.93: a red thorn stands up from the small of the back, the head is under the chest. → The thorn to `hips`; neck 30 degrees up.

### dead_potter: 7.5 REJECT
Works: he is what he is called now: a hill of a man with other people's heads in shoulders, breast and belly and a small red corpse climbing out of his back; nobody else in the game looks like that, and his own face, small and red, is found at once near by.
Last time's musts: orc from another game: CURED. Arrows the wrong way round: CURED (gone). Shoulder drawn out: `dieF` CURED (he lies with arm and head), `cast` only half, point 2.
1. [must] the heads from where the game looks (looks row 4 and 5, all twelve; phone pictures): four bald smooth balls. Faces look down or ahead, the skull caps up; each is half as large again as his own head; the paint on them is blurred to a third of the density of his skin and the facets show (face picture: left and right edge). At 120 pixels he carries boulders and an orange pumpkin. → The three large ones to 75 per cent; each rolled 40 to 60 degrees so that brow, sockets and open mouth look up and outwards; sockets and mouth down to .03; strands of wet hair on two of them; twice the room on the sheet or the texture of the source; smooth normals; the one on the belly out of orange into the grey-yellow of old bone. Test: from 55 degrees above at least two faces are seen in every picture of row 4.
2. [should] back in `cast` 1.69 to 2.47 and `atk` 1.14: pale skin drawn into long streaks like wet hair, half a metre. → Upper arm 25 degrees less far, collar bone with it, weights over 20 cm.
3. [should] `dieB` 1.41 to 1.93: he sits with the skull on his belly for a head. → Chest down, own head to the side.

### dead_purser: 7 REJECT
Works: belly, waistcoat, egg eyes, a stump with the bone in it: a person, known at once from in front; belly and knees hold in every deed.
Last time's musts: trouser leg: STILL, point 1. Waistcoat under the arm: nearly CURED (the corner at the back is gone in walk and run; what is left: point 3).
1. [must] STILL: near trouser leg (walk 1, 2, 7, 8; run 1, 3 to 6, 8; `atk` .17 and .28; `cast` .22 and .38; looks row 5, 3rd): the hem stands out behind the calf as a stiff board of slats, as long as the shin, level, in streaks; in run 4 and 5 longer than his foot. Half of all his steps show it. → The hem of each leg to `shin` and `thigh` of its own leg alone, nothing to `sk` or to the other leg; what hangs behind the calf below the knee cut off with `split`. Test: `webs.mjs` over walk and run.
2. [should] hat: still the cream of his skin with a slit on top: a visor or a nightcap (rows 4 and 5). Nothing says money. → Black felt with a dull gold edge, slit closed; a split purse at the belt, coins that shine.
3. [should] `cast` .53: armholes pulled up into two sharp wings. → Upper arm on the waistcoat to 0 below the armpit.

### dead_rimewalker: 8 APPROVE
Works: helmet, long coat, a lance twice his height, now bronze and warm against pale blue: read at any size, from any side, and the only one of his land with that line.
1. [should] coat between the shins (walk 3 to 5, run 4 to 6, `atk` .61 to 1.14): pale level streaks, a fan of smears. → Hem to `sk`, no more than 25 per cent to either thigh.
2. [should] `atk` .97, `atk2` 1.02: the butt goes through the forearm; standing, the thumb is spread off the haft. → Wrist 15 degrees out, thumb closed.
3. [should] `rise` .28 and .48: shards of the hem lie loose on the floor. → Hem bones up until the hips are out.

### dead_sergeant: 8 APPROVE
Works: a barrel in plate with a bare pale belly and a ball of thorns; now with a face under the helmet that shouts; the fist is closed, plates and belly bend without a tear.
1. [should] backplate in back light (looks row 1, side; walk, run, all sixteen): burns out to pure white. → Roughness .55 to .65, only worn edges at .35.
2. [should] colour: still none (loudest spot .30) on the Colour Sergeant. → A rag of crimson flag over shoulder and back, where the camera looks.
3. [should] `dieS` 1.15 to 1.93, `dieF`: a tortoise without a head. → Neck out by 30 degrees, one arm thrown out.

### dead_shambler: 8 APPROVE
Works: beam across the nape with rags on it, a black crow with yellow eyes, arrows, straw at the collar: a scarecrow in a quarter of a second, a cross from above that nobody else has.
Last time's must: the crow in shreds: CURED (closed, blue-black, folded wings, sits by the neck and is seen in rows 4 and 5).
1. [should] `dieB` 1.15: the beam stands upright on his face; from 1.41 on it is gone in the floor. → Beside the head, level, from 1.15 on.
2. [should] `dieF` 1.41: crumpled to a tent with a hole in it. → Spine and chest together under 60 degrees.
3. [should] lining at the front edge (walk 2 to 4, run 2 to 4): a white line from hip to knee. → Back faces half as light.

### dead_shroud: 7 REJECT
Works: bent double, long hands, pale cloth over brown skin, a red face with a mouth: the best outline among the light ones; the leap is clean.
Last time's musts: crumbs in the air: STILL. Hem as a board: STILL.
1. [must] STILL: hem behind (walk 3 to 5; run 2 to 5): from knee to knee a flat board with level streaks and a ruler's edge, the lightest and largest patch on him; he is a runner, so this is how he is met. → Hem to `hips` and `sk`, no more than 25 per cent to either thigh, nothing to the shins, blend over three loops; or slit it up the middle to the seat and give each half to its own thigh. Test: `webs.mjs` over walk and run under 400 cm2.
2. [must] STILL: black splinters hang free at and under both hands (looks row 1, front; row 5, 4th; walk 3, 4; run 3, 4: three of them a hand off the fingers; `atk2` .22 and .38; `hurt` .03; `cast` 1.60; `dieB` 1.67, 1.93; `rise` .07). → Every loose island under 60 triangles that does not touch the arm in the bind pose away, in all three levels; in its place one whole strip 3 cm wide and 25 cm long on each wrist.
3. [should] pale stars of cloth at the neck (face picture). → Weld to the shroud or delete.

### dead_slagback: 7.5 REJECT
Works: real broken stone on his shoulders now, grey and dark blocks with edges, out over the outline from every side; hooded skull under it, plate, pick: top-heavy at any size.
Last time's must: open hand: STILL, point 1.
1. [must] STILL: right hand on the pick (looks row 1, front; row 4, 1st, 2nd, 8th; row 5, 1st; `atk` .30 and .53; `atk2` 1.21 and 1.43; `cast` 1.28): forefinger and thumb stand off like a crab's claw, the haft begins at the edge of the palm with nothing behind the hand; in `atk2` 1.21 it stands on a flat open hand. Hand and haft are the lightest things on him. → In every clip all four fingers 70 to 90 degrees round the haft (`fingR` and `tipR`; the forefinger seems to have no share in them: give its vertices to `fingR`), thumb across; hand to a third of the haft as with dead_digger, who has it right. Test: `hafts.mjs`.
2. [should] skirt behind (walk 5 to 7, run 3 to 5): a dark board with slanting streaks and a straight lower edge. → As with the Shroud-eater; dark as it is, it does not catch the eye.
3. [should] haft: orange birch, the loudest colour on him. → Two steps darker, grey-brown.

### dead_sleeper: 8 APPROVE
Works: bald pale skull, ribs, one red forearm over black legs: a swarm of him stays countable; run and lunge clean.
1. [should] flap of the loincloth behind (walk 1 to 8, run 1, 2, 6 to 8): lilac-grey sail, back faces too light. → Half as light.
2. [should] `rise` .26 to .64: crumbs of the hem lie beside him. → Hem bones up until the hips are out.
3. [should] legs black without form. → Albedo .06, dust on the knees.

### dead_smelter: 8 APPROVE
Works: fire has a centre now: the split belly, burning sockets and mouth in a dark head, the ladle full of melt: three lights, one meaning, and no longer the Cinder Man's pattern; the fat skin tears nowhere.
Last time's musts: worms of glow everywhere: CURED. Head lost in the pattern: CURED.
1. [should] `dieF` 1.11 to 1.93: a heap with the ladle before the face, without head or arms. → Hand 30 cm to the side, neck forward.
2. [should] `cast` 1.13 and 1.40: at the moment of the blow the ladle is not to be seen (under the floor or behind him). → Bowl 10 cm above the floor in front of him: it is the source of the cross of fire.
3. [should] beige of arms and breast as light as the fire. → One step darker.

### dead_stoker: 8 APPROVE
Works: iron shovel with a rim and a bed of embers as large as his chest, cap, braces, apron: trade, weapon and fire in one glance, and the embers are found first on the phone picture.
Last time's must: wooden board, nothing burns: CURED.
1. [should] `atk` .70 to 1.02: top of the rear boot is an open pipe, black and white inside, beside the shin. → A lid in the boot, its edge to the shin alone.
2. [should] `atk2` .89: the haft goes in at the breast and the blade comes out at the back. → Right elbow 20 degrees out, chest 10 degrees less turn.
3. [should] tail of the apron (walk, run, all sixteen): white sail, the lightest thing on him. → Back faces half as light.

### dead_tallow: 7.5 REJECT
Works: a crown of five candles and one on each shoulder, firm in every deed; pale wax above, dark legs below: two areas instead of a thousand spots, and nobody else has that outline.
Last time's musts: skin mush: CURED. Candles that do not burn: half, point 1.
1. [must] nothing burns to the eye (looks row 4 and 5, all twelve; phone pictures; all deeds): flame, candle and skin are one and the same cream. The candles glow from foot to tip as strongly as the flames, the flames are as long as a thumb and have no orange, no halo, and throw no light on skull or shoulders. At 120 pixels he wears a crown of thorns or horns. A candle-head in the dark must be the first light one sees. → Emissive off the wax (only the upper fifth of each candle, .15, falling to 0); flames twice as long and half as thick again, white-yellow core, orange (1 .45 .08) rim, strength 3 to 4 so that the bloom takes hold of them; black wick; one warm lamp on the head bone (1 .55 .2, reach 2.5 m; on `q=low` painted light on crown, brow and shoulders instead); skin one and a half steps darker and greyer (the machine: whole .39, kind up to .35; darks .19). Test: on the phone picture turned to grey the seven flames are the seven lightest points.
2. [should] foot of the candles (face picture): blocks with corners, chips of cardboard round them. → 12 sides, runs of wax down over brow and ears.
3. [should] `rise` .32 to 1.25: the head hangs in the breast, the crown points forward from the belly. → Neck 30 degrees up.

### dead_tuesday: 8 APPROVE
Works: open ribs, stump with its bone, half the face red: a dead man in what he was buried in; no seam opens in any deed.
1. [should] trousers and boots nearly black, without form (rows 4 and 5). → Albedo .06, grave dust on toes and knees.
2. [should] from behind (row 4, 4th to 6th; phone pictures 2 and 3) a brown man in a tunic, nothing of the wound. → Tear in the back of the tunic, ribs and a dark flood in it.

### dead_webbed: 7 REJECT
Works: pale bands round a dark body: read as wrapped from all sixteen sides, the head tied up to the eyes is good horror; light and dark are apart now.
Last time's musts: no silk: a band is there, silk it is not, point 1. No light, no dark: CURED.
1. [must] the bands (all rows; clearest looks row 1, side and face; row 5, 2nd; walk, run; `atk2` .48; `dieF` 1.11): inflated hoses as thick as his forearm with the ribs of a knitted sleeve, four or five rings that stand off the body, so that one looks between band and belly, and that end square at the armpit with an edge (face picture). Life belts on a naked man; at best a mummy. → Flat, not round: 8 to 12 cm wide, 1 cm thick, every vertex laid on the skin (nearest point of the hull plus .8 cm), weights copied from the skin below it; twice as many windings at different angles so that breast and belly are 70 per cent covered, and one arm bound to the body inside them or at least both thighs tied; colour cold grey-white (`#c9d2d6`), roughness .35, fine threads along the band in place of the knitting, thin torn sheets between neighbouring bands; 6 to 8 loose strands of 20 to 40 cm at elbows, nape and hands. Test: no picture shows a gap between band and body.
2. [should] square scraps of cloth on the breast (face picture: a white T on the shoulder, chips under the bands). → Away.
3. [should] no wound (the machine: loudest colour .23). → One wet red place where the silk is torn.

### dead_wednesday: 8 APPROVE
Works: orange caps on shoulder, skull, back and hip over a green-black body: he and Tuesday are two men now at any size and from any side; joints hold in the deepest run.
Last time's must: Tuesday over again: CURED.
1. [should] the caps are the lightest and warmest thing of his whole land; on a dark floor one sees mushrooms and no man. → A step darker, slime on them (roughness .3), brown gills, grey-green mould round their feet, so that they grow out of him.
2. [should] `run` 3, `dieB` 1.41 to 1.93: body one black mass. → Rim of mould on back and tunic, a step lighter.
3. [should] face picture: caps with corners. → 14 sides.

### dead_wife: 8 APPROVE
Works: black veil with a wreath of dried roses over a stained white apron, white eyes, a torn black mouth: a widow, no longer the nurse's sister; the apron lies on the skirt in walk, run and both blows.
Last time's must: skirt through the apron: CURED (all sixteen pictures).
1. [should] veil: one stiff black slab that turns with the skull: it stands up over the corpse like a wing (`dieB` 1.67, 1.93; `dieS` 1.67, 1.93), hides the whole face from the side in walk and run. → Lower half on two bones that hang plumb; front edges 6 cm back; albedo .03 instead of 0, a grey hem, so that folds are seen.
2. [should] a white tip of the cap comes through the veil at the nape (walk, run, looks row 4, 7th). → Cap 1 cm in, or cut it off under the veil.
3. [should] skirt: blue-white slits of lining (walk 3, run 1, `atk` .21 to .50); `cast` .87 to 1.19 the hem as a plank with a hole. → Lining dark; weights as with dead_nurse.
