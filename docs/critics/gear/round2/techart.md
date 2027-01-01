# Mixed armour, round 2: The Technical Art Lead

Seams and clipping of the twenty heroes while they wear pieces of different suits. Sheets: `tools/tests/out/gear_r2/` (rest, chest, mix, hair); crops: `tools/tests/out/gear_r2/crops_techart/`. "Mix n" counts the six mixtures of a mix sheet from the left, upper row first. Left and right are the hero's own. STILL: said in round 1 and not cured.

### paladin: 7.5 REJECT
Works: every helm stands in the scarf without a neck gap, all breastplates close at collar and belt, the shreds at the forearm are gone, six mixtures read as one armoured man at phone size.
1. [must] Candle Martyr chest from behind (chest sheet, upper row, 3rd; mix 5, back; crops `pal_a`, `pal_b`): a curtain of flat brown shards hangs from one dead straight line 5 cm under the belt, one flat tone, and runs 10 cm past the body on his left into free air → it is the top of that suit's torn skirt cloth cut off at the waist: in zones.py give every island of `chest` that lies wholly below the belt line and hangs from it back to `legs` (or drop it: under 200 triangles), so that the chest ends with its belt and blue fauld.
2. [should] Seraph chest over foreign legs (mix 1, back; crop `pal_a`): the long white back panel ends in a ruled horizontal cut at the seat, lying on the blue skirt → let the panel taper: move the border vertices of the cut down to the next hem line of the paint, or keep the panel whole with the chest to its real end.
3. [should] mix 3, back, seat (crop `pal_a`): a slot 8 cm wide between the two lobes of the back plate shows the flat dark under-body → paint the under-body at the seat with the suit's darkest cloth, or pull the lower tab up 4 cm under the lobes.
4. [should] Black Sun legs, front (mix 4; rest, legs 8; crop `pal_b`): the middle panel is a pure black rectangle without one visible fold beside lit red cloth → lift its base colour to about .04 and bring roughness to .8 so that the key light finds it.

### ranger: 6 REJECT
Works: the White Hart chest is a whole body now, the braid is gone under every helm, seven of eight breastplates lap the own belt, boots and gloves close everywhere.
1. [must] Roseflight from behind, chest and helm (hair sheet, last row, 2nd figure; chest sheet, lower row, 2nd; mix 6; crops `hair_d`, `ran_e`, `ran_b`): the new back and the back of the head are painted with one red-and-cream wood grain pulled out sideways in bands, mirrored about the spine; at game distance he is wrapped in bacon → the patch in `HAIR['ranger_roseflight']` is stretched over the whole ring: choose a plate patch (`cloth`, `of=('chest',)`) instead of the petal, and lay it with one texel density (repeat the patch every 20 cm, mirrored tile by tile) instead of once around the trunk.
2. [must] Roseflight from behind, right upper arm (same figure, crop `hair_d`): the arm is a dark hollow gutter open to the back from shoulder to elbow, with loose red crumbs beside it → the rear half of the sleeve went with the hair (`sleeve=.065` is too narrow on that side): raise it to .10, or copy the left sleeve mirrored in X.
3. [must] Rot Garden chest over the own braid (chest sheet, upper row, 3rd, back; crop `ran_c`): the braid disappears into the brown back at the nape and comes out again at the waist as a loose 20 cm end; grey flat cards stand off both sides of the coat with nothing behind them → when the own hair is shown, push `hair` out along -Z until it clears the worn chest (one offset for each chest, measured in under.py's way with rays), and drop the two card islands.
4. [should] Orchid chest over the own skirt (chest sheet, lower row, 3rd, back; crop `ran_c`) and Orchid shoulders (mix 4): a torn white strip hangs free across the skirt 8 cm below the hem, petals hang in the air beside the head → `adrift` leaves everything above its size limit: lower the distance to 1.5 cm and raise the limit to 120 triangles for petals, strips and cards.
5. [should] Roseflight boots (rest, boots 6; crop `ran_e`): a flat white blade and a brown stub stand free 6 cm outside the right shin → same rule.

### wizard: 6.5 REJECT
Works: the white hair is gone under every helm, the rectangular hole in the skirt is closed, helms stand in the scarf, every chest closes on the own belt.
1. [must] Every foreign chest under the own mantle, from behind (chest sheet: Burnt Atlas, Light Keeper, Compass Rose, Midnight Atlas, Folded Sky; crops `wiz_b`, `wiz_c`): the paper mantle and the back of the breastplate pass through each other, so that loose cream scraps lie scattered over a black or blue back with the plate showing in zigzag between them → rule in outfit.js: own `shoulders` of the cartographer over a foreign chest are pushed 2.5 cm out along their normals behind z of the chest joint; where that is not enough, drop from that mantle the triangles that lie inside the worn chest (one mask for each of the eight, computed beside under.py).
2. [must] the own coat's new back under a helm (hair sheet, first row, right half; crop `hair_a`): a cream apron hangs from the shoulders to the belt, its paint pulled into a mirrored blot like a face, its lower edge in thin icicles, and right of it the room shows between apron and sleeve → end it where the mantle ends (`down=.50` to .30), close it to the mantle on both sides, and cut the hem like the paper beside it (three wide flaps, not ten needles).
3. [must] STILL: Lightning Rod legs (mix 1, front; rest, legs 5; crop `wiz_a`): the flat grey slab 8 cm wide stands off the left hip from belt to mid thigh, one tone, no thickness → one side of a case: delete this island from `legs`.
4. [should] Midnight Atlas boots (rest, boots 6; crop `wiz_c`): two brown sticks stand out 25 cm from the left shin like a broken bracket → parts of the skirt's frame: give them to `legs` or drop them.
5. [should] Burnt Atlas chest, back: the burning collar cuts the hair in two, a tuft comes out below it → lower the fan 4 cm on the chest bone, or hide the hair triangles below the fan.

### necromancer: 7.5 REJECT
Works: the bald head stands free in every collar, all eight chests close under the own mantle, the gap-free belts and skirts hold in all six mixtures.
1. [must] STILL: Skeleton Keys, the middle key (mix 2, back: the key's bit hangs 35 cm over the helm with nothing under it; chest sheet, upper row, 2nd, front, and mix 4, front: only a hairline where the key is; crop `nec_a`) → each piece got one half of the key's shell: the front faces lie in `helm`, the rear faces in `chest`. In zones.py decide by island of the whole suit, not by side of the head plane: the whole middle key (both shells, both caps) to `chest` with its four sisters, none of it to `helm`.
2. [should] STILL: Wax Seal (mix 6, back, left of the left boot; mix 1, front, between the shins; crop `nec_a`): one red seal hangs alone in the air → `adrift` missed it because its ribbon is in another piece that is not worn: small islands always go with the island they touch in the whole suit, and that ribbon with the skirt (`legs`).
3. [should] Wax Seal boots (rest, boots 5; mix 6, front; crop `nec_b`): a 30 cm ribbon with its seal stands beside the left shin, tied to nothing → it hangs from the skirt: to `legs`.
4. [should] mix 3, back (crop `nec_b`): two green holes are torn through the white skirt by the greaves of the other suit → shrink the calf of any worn `boots` above the ankle by 2 cm along the normals when the legs carry a skirt.

### barbarian: 7 REJECT
Works: both upper arms are whole in every mixture, no more flat triangle at the elbow, bear's head, tusks and kilts stay whole, all eight chests close on the own belt with bare arms.
1. [must] Whale Jaw, Icebreaker, Tusker and Frost Plume chests under the bare head (chest sheet, upper row 4th, lower row 2nd, 3rd, 4th, back; crops `bar_a`, `bar_b`): the cut-off tail of the helmet's plume (black, red, black, grey) sticks to the breastplate beside the bare neck, its upper end a flat cut in the air; and in mix 1 and 6 it hangs there under a helm of another suit → these are helmet: in zones.py let `face` follow an island down: what is grown to the plume above the neck joint and hangs free of the plate goes to `helm` to its tip (30 cm below the neck), all four suits.
2. [must] Whale Jaw and Frost Plume chests, nape (same crops): between fur roll and plate one looks through a slit 15 cm wide into the dark, and in mix 6 a pink tuft and skin lie in it (STILL the pink patch of round 1) → bridge the two border loops with the fur's own colour, and take the last Icebreaker tuft out of the helm piece that is worn there.
3. [should] Whale Jaw gloves (rest, gloves 4; mix 3; crop `bar_c`): a bone splinter hangs free 6 cm beside each forearm → `adrift`, distance 1.5 cm.
4. [should] Tusker chest, back (chest sheet, lower row, 3rd): orange rags show through the black tasset and below the star → triangles of its skirt lying in front of the plate: to `legs`.

### dragoon: 7.5 REJECT
Works: helms stand in the red scarf with no neck to be seen, the ponytail is gone under them, wings come and go whole with the own shoulders, belts and skirts close in all six mixtures.
1. [must] White Crane, neck of the chest (chest sheet, upper row, 3rd, back; mix 5, back; crops `dra_a`, `dra_b`): half a salmon helmet hangs torn on the right side of the bare neck, with the curled end of its plume standing free beside the ear → it is the lower rim of the helm: everything of `chest` above the collar ring that is salmon goes to `helm`; close the collar with the white of the epaulettes.
2. [should] STILL, milder: White Crane helm from behind (mix 3; crop `dra_a`): salmon smear with a blue swirl pulled across it, ragged lower edge → with the rim of point 1 back in place the edge closes; take the swirl's UVs from the red plate beside it.
3. [should] STILL: Storm Kite and Falling Star chests with the own winged shoulders (chest sheet, upper row 2nd, lower row 2nd, back): the wings cut the kite's corners, the spikes pass through the left wing's root → in outfit.js move a back board 6 cm back on the chest bone when the worn shoulders carry wings; the left spikes only.
4. [should] Storm Kite chest: a second tail of small red bows lies inside the cloth and comes out in single red triangles (crop `dra_b`) → push the tail 4 cm out behind the skirt.

### totem_master: 6 REJECT
Works: the helms take the hair and all side braids with them, drums and mask boards are whole from both sides, the greaves meet the boots in every mixture.
1. [must] STILL: Standing Stone, the middle stone (chest sheet, lower row, 1st, front; mix 5, back; crop `tot_a`): from the front its runes hang in the air beside his head, with a brown splinter and a hairline where the stone should be; with the helm on another chest the stone is there from the front and gone from behind → each piece has one half of its shell. Give the whole stone, both shells and the runes, to `chest`, none of it to `helm`.
2. [must] the own cloak's new back under a helm (hair sheet, 2nd row, left half; crop `hair_b`): a smooth board of bark with two or three standing rods takes the place of the feathers; left and right of it, from armpit to hip, the room shows between board and cloak → lay the cloak's own feather cards over it (copy 40 to 60 cards from the shoulder rows, same size and lean), and widen the board by 8 cm on each side until it meets the cloak; the rods are the kin's braids: take them out of the sample.
3. [must] STILL: Spirit Wing chest (called Moon Feather by mistake in round 1; chest sheet, lower row, 3rd; mix 1, back and front; crop `tot_b`, `tot_c`): a flat white square and a turquoise card hang in the air behind the left elbow, another beside the right hip → delete these islands, they touch nothing in this piece.
4. [must] Storm Antler chest (chest sheet, lower row, 4th, back; mix 2, back) and Storm Antler legs (mix 4, back; crops `tot_b`, `tot_c`): grey flat strips with pulled paint lie straight across the seat, and a fan of needles stands 15 cm out on the right; with the legs the whole right hip is a blurred stretched sheet with a square top → these are closing skins over the hole of the cape: cut them where an edge is longer than 15 cm and fill from the neighbouring cloth panel instead.
5. [should] Rain Drummer skirt (mix 6, back; crop `tot_a`): under the belt one looks into a dark hollow 15 cm high between the blue rags → raise the under-body's seat there by 2 cm and give it the rags' dark blue.

### death_knight: 7 REJECT
Works: the head stands free in every collar, the cage over the head stays whole, every chest closes on the own belt, greaves and skirts meet.
1. [must] Old Colours chest (chest sheet, upper row, 3rd, front and back; mix 5; crop `dk_a`): the banner is torn in two between the pieces: two strips of cloth with zigzag edges stand left and right of the head, their hooks hold on to nothing, and the V-shaped end lies on the back; cloth centre, pole and crossbar are with the helm → the whole banner, pole and hooks to one piece (`chest`); in zones.py an island that reaches the back plate is never cut by the head's radius.
2. [must] Night Vigil chest, back, right side (chest sheet, upper row, 4th; mix 6; crop `dk_c`): a stiff panel with grey-white paint pulled out sideways stands off the cape beside the right arm → stretched closing skin: give it the UVs of the cape's blue next to it, or remove it and keep the cape's own edge.
3. [should] The lower cage of the Mortsafe legs (mix 6; crop `dk_b`): the ring of bars floats round the skirt, fixed to nothing → four short straps from the top bar to the belt, or its top ring pulled in to the hips.
4. [should] Rib Vault legs (rest, legs 7; mix 3, front; crop `dk_b`): a pale transparent wedge hangs beside the tip of the tabard → delete the island.
5. [should] mix 1, back (Hourglass legs; crop `dk_b`): a grey slab of the under-body closes the gap of the seat with a straight lower edge → darken it to the value of the gap.

### arcane_sorcerer: 7 REJECT
Works: hair goes under every helm, collars, belts and cuffs close, telescopes, dials and moons stay whole with the piece that carries them.
1. [must] Stargazer, Planetarium and Violet Shard legs under a foreign chest, from behind (mix 6, mix 1, mix 2; crops `as_a`, `as_b`): two panels of cape stand at the hips with ruled square tops 6 cm off the body, hanging on nothing; the upper half of the same cape ends just as straight when only the chest is worn (mix 4, Stargazer chest) → a cape is one thing: in zones.py keep an island of cloth that runs from the shoulder blades to below the seat whole with `chest`. If it must be cut, pull the top ring of the lower half in under the belt (weights hips 1.0) and narrow it.
2. [should] Nine Moons and Eleventh Hour chests with the own halo (chest sheet, lower row 3rd, upper row 4th; crop `as_b`): two rings of moons stand behind the same head; the own ring is half sunk in the clock face → in outfit.js hide the own halo (its own island in `shoulders`) when the worn chest brings a disc or ring above the neck.

### carrion_witch: 6 REJECT
Works: collars and belts close, hats and crowns stand over the scarf without a gap, the spider's legs and the scarecrow's pole stay whole, gloves meet sleeves.
1. [must] Silk Widow, Gravelace, Plague Bell and Raven Mantle chests over the own long hair (chest sheet; crop `cw_b`): the hair runs inside the cloak and comes out through it in white slivers, down to the seat; with Silk Widow twelve white splinters stick in the black abdomen → own hair and a chest that covers the back exclude each other below the nape: in outfit.js draw only the hair above the collar (split `cuts.hair` at the neck joint) when the worn chest has a cape.
2. [must] the own coat's new back under a helm (hair sheet, 2nd row, right half; crop `hair_b`): STILL hair under a helmet: a bundle of white strands hangs out below the new back to the knees. The back itself is a sheet of pulled blue-grey metal with an orange-brown streak on the right, standing 15 cm off the body from the side → raise `down=.95` to 1.15 so that the ends go too; take a feather patch without the brown; lean the sheet in to the coat at the belt.
3. [must] Gravelace and Ossuary boots (rest, boots 4 and 8; mix 5, front and back; crop `cw_c`): dark bulbs stand in front of the shins with rags of pink cloth around them and no greave, from behind the calf is a grey card → the bulb is the kneecap's inside: it belongs to `legs` with its rim; give the boot its own shaft up to the knee, and the rags to `legs`.
4. [must] mix 1, back, and mix 2, back (Plague Bell and Silk Widow legs; crop `cw_a`): half of the skirt is one blurred sheet, brown or grey, pulled from hip to hem without a single fold, beside sharp cloth → closing skin over the cape's hole: split it into panels and give it the UVs of the strip next to it.
5. [should] Ossuary shoulders (mix 5, back; crop `cw_c`): three candle-like stubs hang in the air between arm and body → `adrift`.

### bard: 7 REJECT
Works: the curls go under every helm, ruffs and collars close, harps and organ stay whole and upright, sleeves meet gloves.
1. [must] Score Bearer and String Wing boots (rest, boots 4 and 8; mix 5, front; crop `bd_a`): a flat white wedge 15 cm long stands out from the right shin, hanging on nothing → it is the tip of the sheet-music skirt: to `legs`, or delete it.
2. [must] Grand Fan gloves (mix 5, back, left arm; rest, gloves 6; crop `bd_b`): three torn strips of the fan hang in the air up to 10 cm outside the elbow → join them to the fan on the forearm bone or drop them.
3. [must] nape under the own shoulders with a foreign chest (Score Bearer, Grand Fan; crop `bd_b`): a red rod lies across the back of the neck from side to side, in front of hair and collar: the cut rim of the own cape's collar → move the own collar rim from `shoulders` to `chest` in tragedian.
4. [should] String Wing legs from behind (mix 4; crop `bd_a`): the seat is a blurred green skin with pulled orange spots → UVs of the clean panel on his left.
5. [should] Violoncello legs, front (mix 3; crop `bd_c`): five scraps of sheet music float before the thighs → pull them 3 cm in onto the cloth.

### slime_lord: 7.5 REJECT
Works: the blue neck stands clean in every collar, seven of eight chests and all belts close, blue hands fit every cuff, the six mixtures are whole figures at phone size.
1. [must] Overflow chest, both shoulders (chest sheet, lower row, 2nd, front and back; crop `sl_a`): the two glass globes are sawn through lengthwise: a hollow half shell on his left, a thin sickle on his right, the spires hang over them, crumbs float above → the globe is one thing: in zones.py an island that touches a shoulder bone keeps all its triangles; give both globes with spires and drips whole to `shoulders`, nothing of them to `chest`.
2. [should] Deep Diver boots (rest, boots 3; mix 4, front; crop `sl_b`): the knee caps end at the top in a ruled horizontal cut in front of the own knees → move the border vertices of the cap in by 2 cm towards the shin axis, so that the edge lies on the knee.
3. [should] Deep Diver helm from behind (mix 3; crop `sl_a`): a black sickle-shaped hole 4 cm wide in the copper ball (where the hose was) → close it with a round cap in the ball's own copper.
4. [should] Dead Man's Coat chest, nape: the cravat hangs down the back as well, and pokes through the diver's collar (mix 3) → take the rear cravat out of the piece.

### boomerang_knight: 7 REJECT
Works: helms stand in the scarf, hair goes under them, windmill, fan of blades and boomerang are whole from both sides, every chest closes on the own belt.
1. [must] Moon Crescent chest (chest sheet, lower row, 4th, front and back; mix 2, back; crop `bk_a`): two blue-white feathers hang free in the air 10 cm beside the right hip, a bundle of three more beside the left elbow, tied to nothing → they are the tips of its sleeves and skirt: in zones.py islands of `chest` more than 2.5 cm from the trunk go to the piece they touch in the whole suit (`gloves`, `legs`).
2. [must] Peregrine legs from behind (mix 1; crop `bk_a`): two long flags with square tops stand at the hips, the middle between them is open: under-body, room and loose rags to the knee → bring the top ring of both flags in under the belt and lay a back panel between them (the tabard from the front, mirrored).
3. [should] Swallowtail and Moon Crescent legs (mix 3, mix 4; rest, legs 7 and 8; crop `bk_b`): the crescents beside the thighs touch the hip on one side only, on the other 4 cm of air → move both in to the hip plate.

### lancer: 7.5 REJECT
Works: the best closed class of all: no gap at neck, arm, waist or calf in any of the six mixtures, doors, rose window and pack stand whole behind him, plates lap plates.
1. [must] own chest under a foreign helm (rest, helm row, 1, 2, 5, 8; worst 2, White Gate; crops `la_c`, `la_d`): the hero's own lips and beard stand out through the lower left front of the helm, a flesh-red and grey lump as large as his mouth, always in the same place → the lower face stayed in `chest` of the first suit (the collar rule of `face` spares gatewarden): give every triangle of gatewarden in front of the head bone, above the scarf's upper edge, to `helm`. Then look at the other bearded heroes in the same way.
2. [should] Last Tourney chest, back (chest sheet, upper row, 3rd; mix 5): between belt and skirt a red lacquer band shines like wet plastic under a dull set → roughness to .7.
3. [should] Siege Tower shoulders (rest, shoulders 4; mix 1, back): one wooden beam stands on the right shoulder alone, its partner is with another piece → both or none.

### dragon_knight: 7 REJECT
Works: the red hair is gone under every helm, wings, gold and lava pack stay whole, bare arms are complete in every pairing, belts close.
1. [must] Furnace Heart chest under the bare head (chest sheet, upper row, 4th, back; crop `dk1_b`): a quarter of a dragon helmet, jaw, eye socket and horn, stands beside the right ear and runs into the hair → all of it to `helm` (the socket lies .18 body sizes from the head's axis: `FACE.wide` of .17 just misses it).
2. [must] the same chest and Hoard: the long hair dives into the back plate at the nape and comes out again between the plates at the waist in two loops (crop `dk1_b`) → as with the ranger: push the hair out behind the worn chest, or draw it only down to the collar.
3. [should] own shoulders and chest under a foreign helm (rest, helm row; crop `dk1_a`, `neck_a`): where the hair hung, the edge of the neck is torn in saw teeth and grey shreds stand on the left shoulder → smooth the border loop, drop the shreds.
4. [should] Caldera helm (rest, helm 2; crop `dk1_a`): two dark blocks of the crystal pack stand free left and right of the helm → to `chest`, with the pack.
5. [should] own new back (hair sheet, 3rd row; crop `hair_c`): right in value and form, but its lower end fades over the green tabard as if it were glass → end it at the belt.

### gunner: 7.5 REJECT
Works: rockets, cannons, crystals, kettles and boiler are whole and sit on the back, helms close on the neckerchief, coat skirts and belts meet in every mixture.
1. [must] Black Cartridge chest under the bare head (chest sheet, lower row, 1st, front and back; crop `gu_a`): two pale torn splinters, 15 cm long, hang in the air left and right of his jaw → the rim of this suit's helmet collar: to `helm`, or drop them (each under 40 triangles).
2. [should] Sky Rockets and Brimstone boots (rest, boots 2 and 4; crop `gu_a`): the right knee wears a black flap with a ruled top edge standing 3 cm off the coat, the left none → to `legs`, or the same on both sides and its edge laid on the knee.
3. [should] mix 6, back (crop `gu_b`): a flat leather strip ends in a loose point over the crystal's hose → the end of the Bellows Pack's hose: shorten it to the shoulder.

### monk: 7 REJECT
Works: hoods close on the neck, beads lie on every chest, sleeves meet gloves, torii and pagoda cape are whole, no gap at neck or waist.
1. [must] Jade Shroud chest (chest sheet, lower row, 3rd, front; mix 1, front; crops `mo_a`, `mo_c`): a wedge is cut out of the front face of the jade disc above his head, one sees the black behind it; the missing slab stands alone on top of the Jade Shroud helm (rest, helm 7) → the disc with all its faces to `chest`, nothing of it to `helm`.
2. [must] Cloud Step legs from behind (mix 2; crop `mo_a`): the seat is a heap of crossing flat cards, sand, brown and dark, with holes to the room at the left hip → replace the back by the front panels mirrored in Z (same bones), or sew one sheet under the cards in their colour.
3. [should] Rain Hat and Shrine Gate boots (rest, boots 1 and 5; crops `mo_a`, `mo_b`): one leg of the own brown trousers turns blue, or black, along a ruled line above the left knee, the other at the shin → cut trousers that come with `boots` off at the top of the wrapping, both sides at one height.
4. [should] mix 1: the straw hat cuts through the disc → with a worn chest that carries a disc move the disc 8 cm back.
5. [should] Shrine Gate chest, back (crop `mo_b`): four white strips stand free before the back → 2 cm in, onto the cloth.

### rogue: 8 APPROVE
Works: hoods, scarf and collar lie in one another without a gap, all eight chests close on the own trousers, cuffs, belts and boots meet, rat wheel and blade fan are whole; the six mixtures could be six suits of a shipped game.
1. [should] Magpie shoulders from behind (mix 1; crop `ro_a`): black holes in the white feathers of the left arm and one flat slate card between right arm and back → drop the card, lay the under-body's arm there in off-white.
2. [should] Hundred Knives legs from behind (mix 2; crop `ro_a`): the right half of the seat is blurred green with flat cards, the left half sharp cloth → UVs of the left half, mirrored.
3. [should] Rat Catcher helm (rest, helm 1; mix 1): beside the hood hangs one rat of the wheel with a splinter of its pole → to `chest` with the wheel.

### ninja: 8 APPROVE
Works: hoods lie in the red scarf, chests close at belt and shoulder with bare arms intact, nine tails, parasol and beetle wings are whole from both sides, greaves meet every boot.
1. [should] own legs under a foreign chest, back (all eight in the chest sheet; crop `ni_b`): the lower ends of the red scarf stay at the left hip as two flat red cards with square tops, the outer one in the air → to `chest` with the scarf; then they go when the chest goes.
2. [should] Stag Beetle helm from behind (mix 5; crop `ni_b`): a white chip and black shards in the gap under its rim → close the nape with a black ring 4 cm high.
3. [should] Stag Beetle chest, back (crop `ni_b`): the coat under the wings is a crumple of mirror-black facets that glitters into noise at game distance → roughness .25 to .5, normals smoothed.
4. [should] mix 3, back, left calf: white specks where boot and skirt cross → shrink the boot's top by 1 cm.

### vampire: 7 REJECT
Works: the best new back of all: coat and thorn pattern go on where the hair hung; white hair lies over every collar, coffin and mirror are whole, gloves and sleeves meet.
1. [must] Sacred Heart and First Communion, chest and legs (chest sheet, lower row, 3rd and 4th, back; rest, legs 7 and 8; mix 1, 2 and 4; crops `va_a`, `va_c`): the gown is sawn through at the hip. Its upper half ends all round in one ruled line like a cut-off curtain; its lower half stands at both hips with square tops 6 to 8 cm off the body and above the belt → give the chest a torn hem (move the border vertices up and down by 2 to 8 cm along the folds), and take the top 10 cm of the side strips of `legs` in under the belt (weights hips 1.0).
2. [must] Bat Lord chest, back (chest sheet, upper row, 3rd; mix 5, back; crops `va_a`, `va_b`): a black hole 8 by 10 cm in the middle of the leather cape, and right of it the cape is missing to the side, with the brown under-body showing → close the hole from its border loop, lay the cape's edge 10 cm further round to the right.
3. [should] Empty Mirror boots (rest, boots 4; mix 5; crop `va_b`): two black balls hang at the calves, touching nothing → to `legs`, or drop them.
4. [should] Nightveil helm (hair sheet; crop `hair_c`): a dozen specks of dust float round the head → drop islands under 8 triangles.

## Across all of them
1. **One thing, two pieces.** Keys (necromancer), stone (totem master), banner (death knight), jade disc (monk), globes (slime lord), crystals and wheel (dragon knight, rogue): zones.py and hale.py cut by distance from a bone, so a solid object is sawn through, often front shell here, back shell there, and looks empty from one side. Rule: find the islands on the whole suit first (vertices merged within 2 mm, shells within 1 cm of each other count as one); an island that is hard (weights to one bone over .9) is never cut; it goes to the piece that holds most of its area.
2. **Remnants of the helmet on the breastplate.** Plumes (four barbarian suits), dragon jaw (Furnace Heart), rim (White Crane), splinters (Black Cartridge), and the lancer's own beard the other way round. `FACE` is a cylinder of .17; follow each island that begins inside it to its end, 30 cm down and .26 to the side.
3. **Capes and gowns sawn at the belt.** Square tops standing off the hips, ruled hems (sorcerer, vampire, paladin, boomerang knight, ninja). Keep a cape whole with the chest; what must be cut gets a torn hem, and the lower half its top ring under the belt.
4. **Sewn skins with pulled paint.** Roseflight, carrion witch, totem master, wizard, and half the skirts of Plague Bell, Silk Widow, Storm Antler, String Wing, Hundred Knives: one patch stretched over half a metre. Fixed texel density (about that of the cloth beside it), tiles of 20 cm, no edge longer than 15 cm. The vampire's back shows that it can be done.
5. **Long hair against a foreign chest.** Ranger, carrion witch, dragon knight, wizard: the hair was made for the own coat and runs inside every thicker one. One offset for each chest, or hair only to the collar when the chest has a cape.
6. **Loose crumbs.** 2.5 cm is too generous and the limit in size too low: cards, petals, seals, splinters beside shins, elbows and hips in twelve classes. 1.5 cm, 120 triangles; and an island that hangs from a skirt goes with `legs`, however near it is to a boot.
