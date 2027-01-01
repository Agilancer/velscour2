# Round 54: Crowfield, the Technical Art Lead

First look. Sheets: `rounds/54/looks` and `rounds/54/moves`. `paint.py`: 0 faults on all thirteen (three remarks, named below).

### straw_bride: 8 APPROVE
Works: white bell of a dress, wheat crown and a fan of sickles for a bouquet; nobody else in the land is pale, so she is found at once on a phone.
1. [should] train of lace on the floor (looks, round, pictures 7 to 10; walk, moments 2 and 3): seen from behind it is a flat black sheet, from the front a cold white one, so it blinks as she turns → paint the underside like the top (double-sided, back-face normal turned), and bring the white down to the dress's warm grey (lights .61 → .55; `paint.py` calls it near white).
2. [should] dieB, 1.15 to 1.93: the skirt lies as one stiff cone a hand over the floor → flatten the two skirt bones by 25 degrees in the last key.

### straw_parson: 8 APPROVE
Works: plaited mitre with lit candle stubs and a straw crozier a head taller than he is; from above the mitre and the straw cape are the read.
1. [should] robe, game camera: blue-grey .2 on a blue-grey floor, the lower half goes away at phone size → warm the hem by a dirt gradient (ochre mud, 30 cm up) so that the foot of the figure is found.
2. [should] skull on the crozier's thread (looks, front): hangs still in every move → give it the crozier's bone with a lag of two frames, or shorten the thread to nothing.

### straw_groom: 8.5 APPROVE
Works: stove-pipe hat, skull, red waistcoat, one hand of straw a forearm long and a scythe as long as himself: a guardian's outline, and the red is in the middle where the eye goes.
1. [should] lid of the hat (looks, back and from above): pale blue-grey disc, the lightest flat thing on him and seen first by the game camera → darken to the hat's felt (lightness .15), keep the straw coming out under it.
2. [should] die, 2.27 to 3.12: the head stands upright on a body that lies → let the neck fall 50 degrees in the last key, the hat may roll.

### hired_man: 8 APPROVE
Works: the crossbar still through his sleeves' shoulders, sack face with one white eye, straw hand; unlike any other in the row even in flat black.
1. [should] sickle (looks front; run, all moments): black iron on a dark coat and a dark floor, a hair line at phone size → a honed pale edge 1 cm wide along the inside of the blade, lightness .5.
2. [should] stake leg, walk moments 1 to 4: hangs behind the knee and never bears → plant it for two pictures a round (he goes "on the stake").

### sheaf_binder: 8.5 APPROVE
Works: the sheaf on her back taller than her head, bonnet, bloodied apron, rake: three values, three materials, read at once.
1. [should] dieF, 1.15 to 1.93: the sheaf stands stiff over the body → 30 degrees more on its bone in the last key so that it lies.

### crow_coat: 8 APPROVE
Works: a pale straw coat with black wings out of collar, sleeve and hem, on birds' feet; the lightest coat of the land, the darkest inside.
1. [should] wings, every row: the same spread in walk, run, hurt and death, no bone (known) → one bone a wing pair, 15 degrees of beat at 3 Hz, folded in the last key of the deaths.
2. [should] deaths, 1.41 to 1.93: the coat stays stuffed like a body → scale the chest and hip bones to .35 in thickness over the last .4 s (there is nobody in it).

### straw_hound: 8.5 APPROVE
Works: stuffed bundles on bone legs, ribs open over a lit stove, the tail a torch: the fire is read before the dog, which is right for a bomb.
1. [should] flames in the ribs, deaths: stiff cones that stay lit on the carcass (known, no bone) → one bone, scale to 0 over the last .3 s unless the burst follows.
2. [should] `paint.py`: colour .55 where .54 is the limit → take the straw's saturation down 5%, leave the fire.

### rook_nurse: 7.5 REJECT
Works: the nest with three pink gaping chicks on a bandaged bird-skull head, blue-black feather cape, eggs in the apron: the top third is hers alone.
1. [must] walk and run, all eight moments of both rows (enlarged): the eight pictures of each are one pose, and walk and run are the same pose; hem, hips and cape do not move, so from the game camera she is a statue pushed over the floor, and the land already has a glider in the bride → give her the hobble she is written with: hip bone down 4 cm and rolled 6 degrees on every step, the three skirt bones a quarter step behind with 8 degrees of swing, cape 5 degrees behind that, head and nest counter-turned so they stay level; the run the same at twice the size and with the trunk 10 degrees further forward.
2. [should] below the collar, phone size: brown .2 skirt on a dark floor, only the nest is found → a pale dirty hem band 12 cm high (lightness .35, the bandage's colour) so that the foot of the bell is read.
3. [should] dieB, 1.41 to 1.93: bare pale legs spread out of a skirt that has gone → keep the skirt bones with the thighs in the last key.

### gleaner: 8.5 APPROVE
Works: bent double under a fan of corn twice her width, two blades as long as her legs: the best outline of the land, and it says "all the way round" before she swings.
1. [should] corn fan, dieF 1.11 to 1.87 (known): stands stiff a hand over the floor → 35 degrees more on its bone in the last key.
2. [should] corn ears, phone size: hair-thin, they shimmer → thicken the stalk cards by a third or fade their alpha edge in the mip (alpha to coverage, or a cut-off of .35 instead of .5).

### breaking_wheel: 8.5 APPROVE
Works: a cart wheel a man high with scythes on the rim and a man lashed across the spokes; unmistakable from every side and from above, and the hub is the red.
1. [should] run: one turn in 4.00 s at 3.2 m/s, the same turn as the walk at 1.3 m/s; a rim of about 6 m must turn once in 1.9 s or it skids → drive the turn from the speed (angle = distance / radius) instead of the clip's clock, if the game does not do so already.
2. [should] edge on (looks, round, pictures 1 and 9; phone, picture 1): a line 15 cm wide → never let it stand edge on to the camera for longer than a wobble: 12 degrees of lean in the stand.

### turnip_jack: 8.5 APPROVE
Works: a lit purple turnip for a head, three more on the belt, stork legs and a torch: the light is where the weapon is, and the lob leaves him headless in plain sight.
1. [should] torch flame and head light together, phone size: two fires of one strength → take the torch down to .7 of the head's glow, the head is what flies.

### plough_ghoul: 8 APPROVE
Works: horse collar round a starved neck, bit in the mouth, the share strapped to one forearm, trace chains behind: a pale man with one black wedge, read at once.
1. [should] share (looks side; walk): flat black, no edge, sinks into the floor's dark at phone size → a worn bright edge 2 cm wide along the cutting side (lightness .55, roughness .4) and earth on the lower third.
2. [should] trace chains, walk and run: lie as one stiff curve → two bones a chain, a quarter step behind the hips.

### walking_rick: 7.5 REJECT
Works: a thatched cone on two sheaf legs with pitchforks stuck in it and grey men hanging out of the gap: nothing else in the game has this outline.
1. [must] thatch, every picture (enlarged: looks front and the three phone pictures): one flat gold over three metres of body, saturation .65 where the kind ends at .54 (`paint.py`), louder than the Hound's fire and than any hero, and from the game camera the grey men, who are the horror, are lost against it → saturation of the straw down to .45 to .50; a value fall from the cap (lightness .36) to the lowest skirt (.22, damp, grey-brown); the dark gaps between the tiers kept. Then the pale men are the lightest thing on it.
2. [should] straw paint close up (face crop): salt-and-pepper speckle at one pixel that boils when it moves → blur the albedo's highest octave by 1.5 px and put the grain into long strokes along the stalks.
3. [should] dieB, 1.31 to 2.21: comes to rest on its rim, a black underside up and a gap of light beneath → roll 25 degrees further so that it lies on its flank; paint the inside dark straw, not black.
4. [should] from behind and from above (looks, from above, pictures 3 to 7): no man shows, it is a hut → one arm or a skull out of the back tier.

## Across all of them

1. Stiff pieces without a bone of their own keep their standing shape when the body lies: the bride's train and sickles, the binder's sheaf, the Gleaner's corn, the crow coat's wings, the Hound's fire, the rick itself. One reason: they hang on the chest or hip bone only. A bone each, and a last key in every death that lays it down.
2. Dark iron that carries the threat has no light edge and goes away on the dark floor at phone size: the Hired Man's sickle, the ghoul's share, the wheel's rim scythes when seen edge on. A honed edge of lightness .5 on every blade of the land.
3. The lowest third of the long skirts (parson, nurse) is as dark as the floor: a hem band of dried mud would foot them. The bride shows it works.
4. Straw is one gold on everything. Small it is the land's signature (hands, sheaf, crozier, mitre); as a whole body (rick, and by a hair the Hound) it goes over the limit. Two straws: fresh gold for small things, damp grey-brown for masses.
5. Two that travel without a visible step (bride by design, nurse by omission), and the wheel's roll tied to the clock, not the ground: whatever moves over the floor must show the floor moving it.
