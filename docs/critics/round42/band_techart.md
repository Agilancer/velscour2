# Round 42, the war bands: the Technical Art Lead

Numbers from `paint.py`: all seventeen 0 faults; one remark (Night Ram, no colour). The offsets named are those of `tools/borrow/bandbook.py`; where a direction is not certain from a picture, the test is given instead.

### band_snatcher: 8 APPROVE
Works: the sack is bigger than the thief; read at once at phone size, from every side.
1. [should] right hand, side view and walk 1-2: a strip of floor shows between the forefinger and the blade, the neck of the dagger is missing or too thin → `horned_dagger` tris 500 → 900, or thicken the neck between hilt and blade.
2. [should] sack outline from the game camera: ten straight edges, a polygon and not a cloth → a third more triangles in the outline of `band_loot`, or one smoothing step and two dents.

### band_pike: 6.5 REJECT
Works: moss-green head, black plate, a spear twice his height; the spear is properly held.
1. [must] left arm, looks row 1 front and side, game camera 1, every moment of the walk: gauntlet and fingers stick out of the FRONT of the door, beside the ring; the boards cut the forearm → `band_door` on `foreL`: lay the plane parallel to the forearm (the turn of 62 is what cuts it) and move it outward along its own normal by forearm radius plus half a board, about .12 m. Test: from the front no finger is seen on the ring side.
2. [should] door: cross-cuts at equal distances make a chocolate bar, and pale lines glitter in the seams at the back → three or four cross-cuts at most, none in line; seams dark.

### band_bailiff: 8 APPROVE
Works: crown, bulk and mace; he is the big one of the goblins, and the mace sits in the fist.
1. [should] crown, face view: flat paper triangles with a blurred yellow blotch, the brightest thing on him → give the points .012 m of thickness, bend two of them, darken the yellow by a quarter and put dirt into the feet of the points.
2. [should] deed, .31 to .75: seen from above, the crown and the head go down before the chest and the outline is a ball → keep the head up 20 degrees in the wind-up.

### band_burner: 8 APPROVE
Works: keg on the back, torch in front: one glance says what will happen. The grip on the torch is right.
1. [should] keg at phone size: same keg, torch and fuse as Short Fuse; only the tail tells them apart from behind → soot this one black on the upper half, or stand it across the back.
2. [should] torch flame: one flat orange crystal → two values, bright core and darker rim.

### band_javeliner: 8 APPROVE
Works: the stovepipe with its fan of javelins breaks the outline above the ears; bare rust skin sets him apart from the plated ones.
1. [should] javelins at phone size: thin brown lines that begin to break up → half again as thick, tips lighter than shafts.

### band_toothreader: 7 REJECT
Works: antler staff and teeth, a good bent old outline; the green lamp gives her a colour of her own.
1. [must] necklace, looks row 1 back and side, game camera 1 and 2, walk all, dieS 1.41 to 1.93: the string is a stiff hoop that stands free in the air behind the nape, with a hand's breadth of nothing under it; on the corpse it stands up like a basket handle → `band_teeth` on `chest`: bring the rear half down onto the shoulders (shrinkwrap the string to the body, .01 m off), more tilt than 14, size .42 → about .34, front teeth left where they are.
2. [should] cage, run 6 and 7 and atk 1.13: it swings out level → limit `hngA1` to about 40 degrees.
3. [should] the light in it: one even green without shading, a sticker → darker towards its foot, bright core.

### band_knocker: 6.5 REJECT
Works: the best idea of the seventeen: a ram with an iron head; unmistakable at phone size.
1. [must] deaths, dieB 1.41 to 1.93, dieF 1.41 to 1.93: the log is fast to the chest and stays up in the air at a slant over the corpse, one end free → `'chest'` → `'load:chest'` for `band_ram`, as the kegs and sacks have it, so that it falls and rolls.
2. [must] both arms, stand, walk, run: they hang empty while a tree trunk lies on the shoulder; nobody carries it → `R: 'shoulder'` in `foes.js`, right hand up on the front rope; check the hand against the log.
3. [must] ropes, face view and side view: two pale hoops larger than the log, off centre, standing off it above or below, and the ring is broken at the top → shrink onto the bark (.01 m off), close the seam, three turns side by side instead of one, a third darker.
4. [should] log beside the head: bark cuts the ear, stand and walk → `-.23` → `-.28` in x.

### band_standard: 8 APPROVE
Works: the red cloth over the head is seen before he is; the herald is found in half a second.
1. [should] pole, side view: it stands clear of the back plate, held by one strap as on a nail → z `-.19` → `-.15`, and a second strap at the belt.
2. [should] pole: flat ochre without grain, lighter than his plate → a third darker, dirt at the lower end.

### band_wick: 7 REJECT
Works: six lights on a lizard's head, warm light on the snout: the prettiest reading of the lot.
1. [must] cage at the left hand, looks row 1 front, row 4 second to fourth, cast .17 to .43: it hangs by a stiff rod from the side of the wrist, the hand is open and holds nothing; from above cage and rod float beside him → anchor in the palm (`band_cage` on `handL`, first link at the grip point) and close the fist: `L: 'lantern'` in `foes.js`.
2. [must] the same cage, atk2 .49 and .93, cast .43, atk .14 and .54: it swings level and passes through chest and throat → limit the swing to about 35 degrees and keep it out of the body, or leave the cage off the hand and on the belt.
3. [should] green against candle gold: two lamps, two ideas → take its light down by half; the candles are his name.

### band_tunneler: 8 APPROVE
Works: pick, tail and pale spined head; the pick is held well and is large enough for a phone.
1. [should] pan above the sack, side and back view: its stem is so thin and dark that the pan hovers → stem twice as thick and lighter, or push the pan down to half its height.
2. [should] same sack as the Toll Snatcher → another load in it: tools and a lantern in place of pan and bones, sack grey with stone dust.

### band_doorman: 6 REJECT
Works: he is a door with a tail; as an outline from the front very strong.
1. [must] door through the body, looks row 1 back and row 5 fourth: the lower inner corner enters at the hip and comes out again as an orange corner under the RIGHT shoulder → move `band_door` away from the breast until chest plus .04 m is free, and outward to the left; at size 1.18 the inner edge must end at the breastbone.
2. [must] left hand, looks row 1 front and side, walk all: wrist and claws stand out of the front face → as with band_pike: plane parallel to the forearm, outside it.
3. [should] the same door as the Borrowed Plate, same tilt, same ring → his own: hinges with a torn piece of frame, dark oak, a letter slot, carried upright and not at 45 degrees.

### band_fuse: 6.5 REJECT
Works: two kegs, two lit fuses, a torch: everybody understands.
1. [must] torso, face view, cast .22 to .71, dieS .36 to .88: the big keg is sunk so deep that its staves come out in front, under both armpits and below the breastplate; he looks nailed into it → `band_keg` z `-.31` → about `-.43` and size .78 → .68; the small one z `-.27` → about `-.38`. Test: from the front no wood between arm and belt.
2. [must] ropes in the face view: one ends in an open tube before the breast, and pale six-sided rings (the taps of the kegs) stick through the armour → close or bury the rope end; turn the kegs so that the ring faces outward, ten sides instead of six.

### band_nightram: 8 APPROVE
Works: horns, shoulders and axe; he looks heavy, the grip is right and the pale horns carry the face at phone size. The cast was not counted, as told.
1. [should] paint: `paint.py` finds .29 for the loudest colour (his kind .31 to .80), and he is grey rather than night → coat a fifth darker, hands and forearms and beard wet with old blood.

### band_piper: 6.5 REJECT
Works: pied coat, crook and horn; colours unlike the other four.
1. [must] necklace, side view, face view, game camera 1 and 2: the string runs across cheek and jaw, teeth stand before the muzzle; from the game camera he has a grinning mouth where none is; behind, the hoop stands off the nape → `band_teeth` on `chest`: about .08 m lower, tilt 18 → about 32, string shrunk onto neck and breast. Test: from the side the whole jaw is free.
2. [must] horn, run 6 to 8 and stand from behind: it hangs in the air a hand's breadth beside the back, without a strap → x `.20` → about `.12`, z closer to the back, and a `lash` over the shoulder to it.
3. [should] his instrument is never at his mouth in any deed → for `band_piping` put the horn into the left hand.

### band_gilded: 8 APPROVE
Works: the mass, the morning star, the bowed neck: this one I want to hit. Held well with one fist.
1. [should] name and paint: nothing on him is gilded; at phone size he is a straw-coloured goat like the Temple Buck → gold leaf, cracked, on horns, brow and shoulders (metal .8, rough .4), the coat a fifth darker.
2. [should] necklace: a strip as thin as paper, its string sunk into the breast; from above it looks like a grin → string round and .012 m thick, laid on the fur, half as many teeth, larger.

### band_templebuck: 7 REJECT
Works: upright, clean, red blade against pale coat; he is told from the others by how he stands.
1. [must] left arm, looks row 1 side, walk and run all, atk .79: the shield cuts the forearm, cuff and whole hand lie on its FRONT face → `w_bell_shield` on `foreL`: plane parallel to the forearm and outside it, about .10 m outward along its normal; the hand behind the rim.
2. [should] shield: lies sideways and is no longer than his forearm, brown on brown at phone size → .72 → .90, long side upright, gilt edge.

### band_nanny: 7 REJECT
Works: white coat, basket with meat in it; from behind and above nothing resembles her.
1. [must] right hand, looks row 1 side, game camera 3, walk all: her censer is a stiff line as thin as a hair with a crumb at its end, held out level; at phone size it flickers or is gone, and `lash` strikes with nothing → make sure the pot is there after thinning (`w_censer`, 900 triangles), pot at least .14 m across, chain .012 m, and hang it: `hang:A:2:handR` with its line in `hangs`.
2. [should] basket: clean yellow wicker, orange loaves, blue cloth, brighter and more colourful than her face → a third darker, saturation down by a third, blood run down from the meat over the rim.

## Across all of them
1. [must] What is worn on `foreL` cuts the arm (pike, doorman, templebuck): the plate is turned 56 to 66 degrees against the forearm. One cure for the three: parallel to the arm, outside it.
2. [must] `band_teeth` is one stiff hoop for three different necks (toothreader, piper; mildly gilded): it stands off the nape and crosses the jaw. Lay it onto each body.
3. [must] Things that float or are held by nobody: ram, horn, cage of Wick. Whatever is carried needs a hand, a strap or a fist, and `load:` if it is to fall with the dead.
4. [must] Loads sunk into the body or not cleared when he bends (fuse, doorman): test in the deepest moment of the deed, not in the stand.
5. [should] Shared props in pairs: sack (snatcher, tunneler), keg (burner, fuse), door (pike, doorman). They are told apart by kind and tail, but one change of colour or content each would make them their own.
6. [should] The props are the brightest and yellowest thing on nearly every one of them (sack, keg, door, rope, pole, crown, wicker) → 15 to 30 percent darker, more dirt; then faces and hands lead.
