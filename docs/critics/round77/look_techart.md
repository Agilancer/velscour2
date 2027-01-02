# Round 77, the look: do the living stand out? The Technical Art Lead

Seen: all before/now pairs and the seven interface pictures, side by side, cropped and enlarged, and shrunk to 130 pixels (phone) and 320 (wide). Numbers are display lightness 0 to 1, middle value inside a box I laid on the picture (tenth / middle / ninetieth where three are given); a box holds some of its surroundings, so read them as directions, not as exact sizes. Code was read only to find the cause of what the pictures show.

### amber_wastes: 7.5 REJECT
Works: the floor behind the Barbarian falls from .57 to .42 while his fur rises from .52 to .57: before he was the same value as the salt plates, now he is the lighter one, and his black rags read against the red lane.
1. [must] right of the hero, the stone beasts his own stride throws up (Seismic Step): they go from .40 to .55, creamy yellow, as light as he is and four times his size. At phone size the eye goes to them and then looks for him → they are not alive and must not have the figures' light: see the first point of the whole look.
2. [should] round and straight warnings overlapping at his feet: the grey-olive filling of the round one is a flat sheet that hides the floor → a third less filling inside the circle, keep the white edge.

### black_wood: 8 APPROVE
Works: the brute on the right and the thin dead one at the barrel come off the leaves clearly (brute .33 to .42, floor .33 to .28), with their folds and blacks intact; the forest keeps its green and rust.
1. [should] the Necromancer, 45 pixels tall behind a violet eye and two rings: his teal hood reads, his body below the belt does not → while the hero stands within 1.5 m of his own ground seal, draw the seal's filling at 60% in the third of it that lies under and behind him.
2. [should] the thin dead one: a dotted pale green-white fringe down his back and legs → the shared point about the edge.

### charnel_vaults: 8.5 APPROVE
Works: the best proof of the idea. Before, his bone cloak had the value of the boards; now the boards go from .19 to .13, he reads at once, staff head included, and his shadows are still black (.06).
1. [should] the far third of the picture is close to black for a phone in daylight (the middle of the whole picture falls from .10 to .07, under the house's own bound of .10) → in this mood raise `exp` by about 12%, or set its `pop` to about .7 for the place only.

### forsaken_wilds: 8 APPROVE
Works: the straw steps back from .23 to .16 and loses its glitter, so the hooked farmer has a head, a shoulder and a bent arm at thumb size; his shaded side stays dark (.11), nothing is milky.
1. [should] the Paladin: gilt shield and bronze wheel on a gold-orange lane with a gold web; only his blue middle separates → take the lane's filling down by a quarter within .8 m of the hero's feet, white edges untouched.
2. [should] the white edges of the lane are the brightest thing in the picture and three strokes thick → the inner grey stroke at half strength.

### herrington_hollow: 8 APPROVE
Works: cobbles from .25 to .16, the Paladin's steel arm, cloak and lit shield now come forward; the keeper in dark cloth gets a lit hood and shoulder without going grey; dusk blue and lamp gold both survive.
1. [should] the keeper's coat below the shoulders stays at the value of the cobbles beside it (.17) → for townspeople let `tall` in surface.js begin at .35 instead of 0, so that the key light reaches the thigh.
2. [should] the wheel over the Paladin's head hides his face and looks like part of the lamp behind → his halo's near half at 50% cover when he is not casting.

### moth_cathedral: 8.5 APPROVE
Works: violet moths on dun stone pop cleanly, with their eye-spots still dark blue; the Barbarian's pale fur stands in a dark pool; the blade keeps its relief.
1. [should] the blade's lower edge has a row of single light and dark pixels → the shared point about the edge.

### reedmaze: 5.5 REJECT
Works: nothing was washed out, and the floor's colour stayed believable.
1. [must] the Barbarian, upper left of the middle: I needed a crop at six times to find him. He is a bundle of ochre spikes on ochre dust (.40 before, .41 now) and one bare arm gives him away. At phone size there is no hero in this picture, before or now → this floor is not pale. Its planks stand at .46, and he and the beasts at .41 to .52: middle on middle, so "let them be darker" has nothing to work with. Take `reedmaze` out of `PALE` and give it the common light with `place` .78 and the pool; judge again.
2. [must] the same picture: the dust and tan slabs of his own skill lie behind and before him in his own colour → dust in the cylinder round the hero (1 m) at 40% cover, and its colour a cold grey-brown instead of ochre.
3. [must] the stone beasts along the right: .47 to .52, exactly on top of straw and planks (.46 and .47), so they neither stand out nor step back; they hide what he is fighting → as props they belong to the place: see the first point of the whole look.

### salt_flats: 8 APPROVE
Works: the right decision for a white floor. Dark coats (.30) on .64 read in a blink, the turquoise crystals on them still sing, and taking colour out of the pink floor helps without dulling it.
1. [should] the Paladin is a brown lattice in front of orange petals; his outline is found by the wheel, not by the man → on pale ground too a narrow pool under the feet (`pool` .35), which gives his hem a floor.
2. [should] thin white warning lines on white salt are weaker here than anywhere else → on places in `PALE` a dark line 2 pixels wide outside the white one.

### alchemist_cellars: 6 REJECT
Works: blues and blood keep their depth; nothing is milky.
1. [must] the Paladin in the middle: wheel, flames, shield, lightning, black blood and a brown carcass meet in one knot; before and now are the same picture to the eye, and at 320 pixels he cannot be found → the pale setting assumes that he stands on pale ground, and here he stands on his own blood and his dead. Choose by what is under him, not by the name of the place: read the lightness under the feet (the lit floor colour times the gore mask) and blend between POP_PALE and POP per figure, `key` .10 to .55 and `figure` 1.18 to 1.5.
2. [must] the carcass below him is the largest mottled figure in the picture and as light as he is → the dead lose the light of the living, but keep their own; take another 25% off them and half their colour within a second of falling.
3. [should] saturated blue wall panels and orange pipes outshout everybody → in this place `grey` .55 for walls, .70 for the floor.

### desecrated_cathedral: 8 APPROVE
Works: the two flesh brutes come forward with the violet window light still in their creases; the red floor calms down; the dead man with the hammer sinks back as he should.
1. [should] the upper brute's head and chest go to a pale peach in which the finer folds are lost → the shared point about pale figures.
2. [should] the Necromancer stands behind the lower brute in the middle of an orange seal: teal head yes, body no → as in black_wood.

### frozen_reach: 7 REJECT
Works: flagstones from .32 to .19, and the Barbarian and above all the four ribbed dead by the candles, who were black shapes before, now have skulls, ribs and wounds: the strongest gain on any enemy.
1. [must] the four stone beasts of his own stride: .39 to .49 in the middle, .59 to .73 in the lights, chalk-white with the cracks gone. They are by far the brightest thing in a dark blue land, and they are what the owner would call washed out → see the first and second points of the whole look.
2. [should] the corner of the carved wall dissolves in a coarse dot pattern right beside the hero's head → finer dots, or fade that wall from the top down.

### gallows_oak: 8 APPROVE
Works: the wet steps fall from .22 to .15 and lose their glare (.52 to .33 in the lights), so the goat-men have horns, ribs and a red wound to aim at; black stays black.
1. [should] the Paladin, when his own holy light shines through him, is a pale orange and lavender mist on brown boards; he hardly changes (.40 to .41) → during a cast hold `uTint` on the hero to half, so that his own steel and cloth are seen under it.
2. [should] the grass left of the fence is nearly black → `exp` in this mood up by about 8%.

## The look as a whole: 7.5 REJECT
Works: the idea is right and the amount is nearly right. In eight of twelve places hero and enemy stand out with no line round them, and where they live in the dark their blacks stay black. It reads as light, not as a filter. Four repairs separate it from an 8.5.

1. [must] things that are not alive wear the light of the living. Seismic Step's stone beasts are the brightest bodies in amber_wastes and frozen_reach. Cause: `prop()` in src/game/game.js builds them with `wounds: true`, and the shader takes that, with `uRimK` at its default, for "alive" → set `uRimK` to 0 for everything that comes out of `prop()` (the step back of the place then comes by itself, the shader mixes by `uRimK`; whoever borrows a prop as a ghost sets it himself, and it has to be 0 again when the prop is given back); check in the same way what src/game/cast.js, gibs.js and loot.js build. Loot may keep its light, on purpose.
2. [must] pale figures are lifted although they should get "next to nothing". Flesh brute, stone beast: lights at .73 to .76, folds thinner → the brake in surface.js works on the light before the lamp is added and lets 15% through for ever; add a ceiling after it: whatever the new light brings fades out between .30 and .45 (linear) of the finished `hl`, and the edge term (`uPopC`) is multiplied by the same brake.
3. [must] the list of pale places is too coarse. salt_flats is right, reedmaze is not pale, alchemist_cellars is pale only where there is no blood → reedmaze out of the list, and the choice made per figure from the ground under it (alchemist_cellars, point 1).
4. [must] red light swallows the hero in the guardian's fight. stagger_844: a red man on red stone before a red guardian, all of one value; boss_390 is better but he is a dark red clot there too. The bloodied suit and the red lamp together leave him no colour of his own → for the hero alone, where red is more than twice green and blue in the light he receives, mix that light 40% towards white and let the key light in regardless of `hl`; and cap the blood on his suit at 55% of its surface.
5. [should] fight_390: in the thick of it he is covered by "BLOCK", three numbers, smoke and a flat yellow disc; no light on a figure can cure that → numbers begin above his head, never on his chest; the disc's filling at half strength; no more than three numbers within a hand of him.
6. [should] single light and dark pixels along lit edges (the dead one at the barrel, the blade, the Necromancer's hem). They were there before, but the lighter edge makes them stand out more → soften `band` by the width of a pixel (`fwidth(e)`), and keep it off surfaces smaller than two pixels.
7. [should] the darkest places lose the far third of a phone's picture (charnel_vaults .07, gallows_oak .07 in the middle) → let `place` never push the middle of the picture under .09: .78 becomes .88 in those moods.
8. [should] seals and warnings are now brighter against a dimmer floor than before, and the white edges outshine the figures on them → fillings 20% down, edges at .85 of white.
