# Mixed armour, round 1: The Character Artist

Sheets: `tools/tests/out/gear_r1/` (chest, rest, mix per class). Crops that confirm each fault: `tools/tests/out/gear_r1/crops_artist/`.
Suits are named as in `SUITS` (src/data/items.js); "col n" counts the eight foreign suits from the left.

### paladin: 7.5 REJECT
Works: every foreign helm sits down into the pilgrim's cowl and hides the whole head; shoulders, gloves, skirts and boots swap cleanly, nothing is worn twice, and all six mixtures read as one armoured Paladin.
1. [must] rest, helm row col 2 (reliquary helm), and mix 2: a shard the size of a quarter head hangs in the air a hand's width left of the helm, touching nothing → find the loose island in the reliquary helm piece (zones.py: islands whose nearest helm vertex is > 3 cm away) and delete it, or give it back to the shoulder piece it was cut from.
2. [should] rest, helm row col 1 (dawnguard helm): a torn orange wing sticks out of the right cheek at ear height; it is a remnant of the pauldron crest, not of the helm → move those triangles to the dawnguard shoulders.
3. [should] rest, legs row col 8 (blacksun): the centre banner is one flat pure black rectangle with no shading at all, it reads as a slot cut through the skirt → lift the banner's base colour to about 8% grey with its cloth normal map, or lay the suit's gold edge trim down both sides.

### ranger: 6.5 REJECT
Works: the braid stays with the bare head over every foreign chest, every helm covers the head completely, and her poacher's outline survives all single swaps.
1. [must] mix 6 (bottom right; jaw-trap shoulders, antler helm), front and back: a see-through hole a hand high between the lower edge of the bodice and the waistband of the skirt; one looks through her body at the wall, and into the open tube of the waistband → this chest ends at the ribs and these legs begin at the hips: give the chest piece the suit's own belly triangles down to the belt line (they went to the legs in zones.py), or keep a body-skin belly band in every chest piece so that no pairing can open.
2. [must] same mix, back of that chest: the back plate is a dozen large flat single-colour shards (white, brown, orange) with hard edges, no cloth and no plate → the back of that chest lost its triangles to the hair/helm cut; give them back and re-bake, the back must be as closed as the front.
3. [must] rest, shoulders row col 7 (orchid), and mix 4 front and back: a dozen petals and a long thin streak hang free in the air up to a head's width away from the right shoulder, another group left → delete every island of the orchid shoulders that is not connected to the pauldron, or pull them in until each touches a leaf of it.
4. [should] mix 4, both forearms (the gold gauntlets, gloves row col 5): flat pale planks as long as the forearm stick out of elbow and wrist, paper-thin from the side → halve their length and bend them along the arm, or weight them fully to the forearm and thicken with a back face.
5. [should] mix 4 back, the helm with the leaf crest (helm row col 4): its red mane is cut into ragged strips with the hood showing through between them → close the mane into one sheet of hair behind the neck (fill the gaps between strips), keep only the ends torn.
6. [should] rest, boots row col 6: a white shred hangs loose beside the left shin, belonging to nothing → hand it back to that suit's legs piece.

### wizard: 8 APPROVE
Works: the long white hair leaves with the bare head under every helm and lies over every foreign chest without cutting through it; all six mixtures stay one robed scholar with a clear waist, and the lighthouse helm sits on its collar.
1. [should] chest sheet col 5 (lightningrod), front and back: two small copper balls hang free a hand above the coil heads, joined to nothing, and the left coil stands inside his hair → delete the two loose balls (or join each to its coil with a thin rod), and tilt the coils 10 degrees outwards so they clear the hair.
2. [should] rest, boots row col 6: one orange shard floats at ankle height a boot's width right of the right boot → delete that island or hand it back to the suit's legs piece.
3. [should] mix 1 front, left hip: one skirt panel is a flat, straight-edged grey rectangle held away from the thigh → weight it to the thigh like its neighbours and tear its lower edge.

### necromancer: 8 APPROVE
Works: the bald head is whole over every foreign collar and gone under every helm; chests end cleanly at his own belt, the grasping hands and the key fan read at once, and the six mixtures are all one gaunt archivist.
1. [should] rest, boots row col 5 and legs row col 5 (waxseal), mix 6 front and back: red wax seals hang free in the air at ankle height left and right of the boots, their paper strips gone to another piece → move each loose seal to the piece that holds its strip (same island test as the strips), or delete seals that have no strip within 2 cm.
2. [should] rest, helm row col 2 (skeletonkeys helm) and mix 2: two small beads float a finger off the right cheek of the helm → delete or join to the key ring behind.
3. [should] chest sheet col 2 (skeletonkeys), front: the upright key is seen edge-on as a hair line running out of the picture; the keys are cards without thickness → solidify the keys to 1 cm, or turn the upright one 30 degrees about its shaft.
4. [should] rest, gloves row col 7 (vertebral): bone shards a hand long stand off both forearms like planks → shorten by half and weight to the forearm.

### barbarian: 8 APPROVE
Works: bare arms and his own fur collar carry every swap; helms close over the whole head down to the collar, the whale-jaw arch and the tusk shoulders stand firmly on the body, and none of the six mixtures doubles a belt or a mantle.
1. [should] chest sheet col 4 (whalejaw) back, and mix 6 back: the whole back of the cuirass is one flat black shape without a single lit form, between two brightly lit arms it reads as a cut-out → lift the base colour of the back plate to 10-12% grey and bake its seams and rivets into the normal map as on the front.
2. [should] rest, legs row col 3 (prizefighter): three or four red ribbon ends hang free in the air left of the skirt, cut off from their ribbons → delete islands under 20 triangles that touch nothing, or join them to the nearest ribbon.
3. [should] mix 6 back, nape: under the helm a pale jagged scrap shows between helm and the black fur collar → give that scrap to the helm piece and tuck it 2 cm down inside the collar.

### dragoon: 7.5 REJECT
Works: the wings go with the shoulders as one piece and never double; the red scarf closes the neck under every helm, hair and beard leave with the head, the kite and the weathercock sit firmly, and every mixture keeps a clean waist.
1. [must] rest, gloves row col 7 (heavenfall), and mix 6 front and back: a red blade-shaped strip as long as the forearm hangs in the air a hand's width outside each wrist, touching neither glove nor arm → these are sleeve ends that lost their sleeve: move the two islands to the heavenfall chest (where the sleeve is), or delete them from the gloves piece.
2. [should] rest, legs row col 7, and mix 3 front and back: three or four crumbs of cloth float at ankle height beside the left boot → delete islands under 20 triangles that touch nothing.
3. [should] chest sheet col 2 (stormkite) with his own wings: kite and both wings share the same space behind the shoulders and cut through each other at the kite's side corners → when the chest is stormkite, lower the kite 10 cm and tilt its top back 15 degrees so the wing roots stand clear above it.

### totem_master: 7 REJECT
Works: the long braided hair leaves with the head and lies over every foreign back plate; drums, hives, stones and plank racks stand on the body, helms close down to his own feather mantle, and the mask belt is never doubled.
1. [must] mix 4 back (drum chest over the blue feather skirt): the top third of the skirt's back is a band of straight vertical smear with a stair-stepped upper edge and a straight-cut right side, no feathers in it → those triangles were cut along the zone border and kept stretched UVs: give the skirt's back yoke back the triangles that went to the chest, or re-project that band from the feather texture below and cut the border along the feather rows.
2. [must] chest sheet col 5 (standingstone), front: glowing rune glyphs hang in the air beside his head, off the stone they belong to, and a hair-thin line stands a head high above the left stone → the glyphs are double-sided cards floating off the surface: make them single-sided and snap them onto the stone face (offset 2 mm), delete the degenerate sliver above the stone; the same sliver is on the stone helm (mix 5 back).
3. [should] chest sheet col 6 (moonfeather) and mix 1: a flat pale-blue shard sticks out sideways at the left elbow (back view) and a flat green square at the right forearm (front) → both are feather cards cut from their cloak: weight them to the upper arm and fold them down along it, or delete.
4. [should] rest, shoulders row col 4: the right plank stands a finger off the shoulder with air under it → sink both plank feet 3 cm into the pauldron.

### death_knight: 7 REJECT
Works: his cowl closes the neck under every helm and round the bare head over every chest; spikes stay with his own shoulders and never double, the head cage and the banner poles stand on the cuirass, and all six mixtures read as one dead knight.
1. [must] chest sheet col 4 (nightvigil) back, and mix 6 back: the two side panels of the back cape are stretched smears, with flat grey quads and stair-stepped scraps along both sides of the embroidered centre → the cape was cut through its side folds and the rest went to the shoulders: give the whole cape (every triangle connected to the embroidered centre panel) to the chest, and re-bake or delete the streaked quads at its right edge.
2. [must] rest, helm row col 2 (mortsafe helm), and mix 2 front and back: two thin bars forming a chevron hang in the air a head's height above the helm, joined to nothing → they are the top of the cage, which went to the chest: delete them from the helm piece (or move them to the chest with the cage).
3. [should] rest, legs row col 3 (oldcolours): two pure black patches at knee height in the pale skirt, they read as holes into an unlit inside → make the skirt double-sided with the cloth colour on the back face, or close the two gaps.
4. [should] rest, legs row col 4 (nightvigil): one dark, flat, straight-edged panel stands off the right hip → weight it to the thigh and tear its lower edge like its neighbours.
5. [should] rest, boots row col 7: a pale shard sticks out sideways below the left knee → hand it back to that suit's legs.
