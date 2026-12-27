# The Dark Forest: a card for each place

Fifteen places, levels 9 to 17, for the builders who come after the Hollow Vale. The order for building is [`blender_land.md`](blender_land.md); this page only settles beforehand what must not collide when many build at once: colours, great thing, what happens only there, who lives there, song. **A card may be made better, never made more like its neighbour.** Source in the first game: `docs/DARK_FOREST.md`, `src/data/huntlands.js`, `src/data/darkforest.js`.

**What they all share**: trees whose tops nobody sees (trunks 2 to 4 m thick, fading above 6 m so that the camera looks through), a ground that is alive, light from above in shafts, fog that goes against the wind. **What none of them may be**: simply green. Every place owns two colours that no other place of the forest has.

**Blows**: every blow has keys of its own; ready-made halves are used up. **Names**: props `v_<short>_*`, deeds and sounds begin with the short name.

| Place | short | Two colours that are only its own | Light | Root, lead, drone |
|---|---|---|---|---|
| Lanternrest (town) | `rest` | amber `#e8a040` on smoke blue `#2c3a48` | ten thousand lanterns above, the ground dark | 73.4, hammered strings, strings |
| The Black Wood | `wood` | tar black `#14161a`, fox red leaf `#8a3c1c` | few hard moon shafts, green dusk | 49.0, a knock on hollow trees, wind |
| Great Hunt: Moon-Eater | `hunt` | bone moon `#d8d4c0`, plum night `#3a2a48` | one enormous moon that is being eaten as the hunt goes on | 55.0, hunting horn answered from afar, wind |
| Charcoal Burners' Camp | `char` | soot `#1c1a1a`, seam orange `#ff7a20` seen only through cracks | kiln seams, smoke that lies flat | 43.7, breath through a pipe, engine |
| The Trial Glades | `trial` | each glade its own: silver, moss gold, violet, blood briar | a different light in every glade, dark between | 65.4, twelve bells, choir |
| The Bandit Stockade | `tom` | raw yellow pine `#b08848`, rag red `#8c2a20` | torches, camp fires, a bonfire | 82.4, jaw harp, reed |
| The Antler Court | `court` | velvet moss `#3c5230`, old ivory `#c8b890` | pale candle crowns on antlers | 61.7, viol, strings |
| The Rootmaze | `root` | wet umber `#5a3420`, blind white `#cfc8b8` | pale root tips that glow and turn away | 38.9, plucked root, choir |
| The Widow's Canopy | `silk` | pearl silk `#d4d0c4`, poison plum `#5c2c54` | moon through silk, from below nothing | 87.3, a thread that is stroked, glow |
| Witchlight Hollow | `wisp` | marsh lilac `#8a7ab0`, toad ochre `#8c7830` | blue lights that lead astray, one warm hut | 92.5, music box out of tune, wind |
| The Gallows Oak | `oak` | hemp grey `#9a8c70`, bruise blue `#38485c` | dawn that never comes behind one tree | 51.9, four hundred ropes, choir |
| The Moth Cathedral | `moth` | wing dust `#b8a078`, eye spot blue `#3c6890` | one brings one's own light and it is eaten | 69.3, wings, organ |
| The Hollow King's Barrow | `king` | rust green bronze `#4c6a58`, grave ochre `#a07840` | gold that lights itself, a fire without heat | 46.2, bronze horn, voices |
| The Green Labyrinth | `hedge` | clipped green `#3f6a34`, cut flesh pink `#a8584c` | noon under glass, long shadows | 77.8, shears and spinet, reed |
| The Ring of Teeth | `teeth` | milk `#e4dcc8`, gum rose `#a85c60` | light comes out of the ground, from the mushrooms | 98.0, small voices, glow |
| The Elder Heartwood | `heart` | heartwood red brown `#7a3420`, sap gold `#d09030` | sap that runs and shines in time with a pulse | 36.7, a heart under wood, organ |

## Lanternrest (town, M, on the road)

A hunters' town hung in the branches of one oak. Laid out by hand like Herrington Hollow (`town.js`): platforms, rope bridges, a hoist, houses like lanterns, the ground far below and dark. **The rule: never let the ground go dark**: when a lantern goes out, everybody stops talking until it burns again (the hero can light it). Eight trades at least: lantern wright, bowyer, skinner, moth keeper, honey woman, letter carrier, a hunter who takes bets on the Great Hunt, somebody who buys teeth. Each person their own body, walk, work, three things to say. Cats that walk on ropes.

## The Black Wood (wild, L, on the road)

*The first mile teaches you to listen. The second teaches you to stop.* **Great thing**: a tree 12 m round with a road going through it, and a face on the far side only. **Only here: listening.** Now and then all sound stops and every tree stalker takes one step nearer; whoever stands still in that moment is not seen. **People**: antlered dead (antlers grown through him from below, carries his own skull like a lamp), tree stalker (a trunk until one has passed), bark wolf (planks of bark, resin for blood; a pack that hunts in a crescent), listener (all ears, no eyes, screams), leaf drift (a heap that moves, no legs), birch sisters (two bodies, one skin), owl keeper (owls are his hands), sap boar. **Guardian, the Thornback**: a bear like a hill with a briar wood on its back, in which people hang; it rolls, it shakes thorns loose, at the end it stands up.

## The Great Hunt: Moon-Eater (hunt, L)

A scenario of its own (compare the siege): track by blood and broken trees through **three grounds**, wound it, lose it, find it, corner it in its lair. **Great thing**: the beast itself, 7 m, seen across the whole first ground before it is ever fought. **Only here**: it eats the moon: every time it gets away the night is darker, and one hunts by the light of what one has set on fire. **People**: its brood (calves with too many legs), moon ticks as big as dogs, carrion hunters who were here first and will not share, trackers with noses for faces, the bait, a horn blower without a jaw, antler crawlers. Three beasts take turns (`~`): the Moon-Eater, and two more the builder designs. Last act: it lies down like a mountain and one climbs it.

## The Charcoal Burners' Camp (wild, S)

*The kilns are breathing. They have been well fed.* Domes of turf with orange in the seams, stacks of cordwood in which not everything is wood, smoke that lies flat on the ground. **Great thing**: the mother kiln, 7 m, with a door shaped like a mouth. **Only here**: smoke. Open a vent and it pours along the ground; in it nobody sees far, neither they nor you. **People**: soot carriers (grown men, small and bent; no children), kiln golem (turf shell, ember inside, opens to hit), stoker with a rake for a hand, bellows lung (he IS the bellows), log man (sawn in lengths, still walking), ember hen (many, small, on fire), tar dipper, smoke widow. **Guardian, Mother Cinderhand**: feeds the kiln with one hand that has long been coal; puts people in, takes others out.

## The Trial Glades (wild, L, on the road)

Twelve trials, **five of them waiting each time**: Wolf Moon, Druid Circle, Lantern Vigil, Creeping Thorns, Egg Brood, Effigies, Fey Ring, Witch Lights, Weighing, Drum, Mirror Pond, Silence. Each is one glade with its own light, its own rule told in one line, its own prize. **Great thing**: the lamp tree in the middle that shows with five lights how many have been passed. **Only here**: the trials themselves; they are optional on auto-play only if the hero is weak. **People** (they belong to the trials): moon wolves, druid stones that walk, egg things, wicker effigies that come nearer when not looked at, fey riders on hares, a scale man, a drummer, one's own reflection. **Guardian** (`~`): the Moon-Eyed Alpha and two more.

## The Bandit Stockade (siege, S)

*For once you are the one breaking in.* A palisade ring in the deep wood; the siege turned round: gate, wall, towers, yard, hall. **Great thing**: the gate with everybody who tried before nailed to it. **Only here**: alarm. As long as nobody rings the bell they sit at cards, sleep, quarrel; whoever is quick is through half of them before the first shout. Living people, all with faces and voices: cutthroat, dog handler, crossbow on the walkway, poacher with nets, firebrand with a keg, cook with a ladle and no scruples, the lieutenant twins, dogs. **Guardian, Black Tom**: big, gay, in a stolen bishop's cope; fights with whatever his men throw to him, and with his men.

## The Antler Court (ruin, M)

*A royal hunt that has been going on for three centuries, short of prey.* A palace of which the forest has kept the manners: moss for carpets, antlers for vaults, a long table laid with hooves. **Great thing**: the high seat, a chandelier of four hundred antlers over an empty throne that is not empty. **Only here**: the hunt. A horn blows, one is the prey: for half a minute hounds and riders run a course through the rooms, and whoever stands at the end is honoured (a gift). **People**: bone courtier (bows before each blow), stag knight on two legs with a stag's hind legs, veiled hound, lady of the scent (nosegay of glands), page with a horn too big for him (grown), falconer with a head on his fist, dancing couple (one foe, two bodies), carver. **Guardian, the Hart in the High Seat**: a white stag that has learned to sit like a king.

## The Rootmaze (deep, L, on the road)

*A labyrinth grown on purpose. The walls close behind you, politely.* Tunnels of living root, polished by hands. **Great thing**: the clock of roots, a hall in which a whole tree grows downwards. **Only here**: walls that change: a way closes behind one and another opens before one, seen and heard, never on top of anybody. **People**: rootweft monk (woven habit that is his skin), corridor worm (fills the whole passage, comes with a wind before it), lost ones (they weep like children and are nothing of the sort: bundles of root with borrowed voices, never a child's body), blind mole deacon, seed spitter, grafted pair, lantern grub, wall hand. **Guardian, the Sexton of False Angles**: a surveyor with too many elbows; his room has a different shape in every phase.

## The Widow's Canopy (climb, M)

Up webbed trunks and across bridges of silk, two hundred feet above the dark. **Great thing**: the nest, a bell of silk 9 m high with lights moving in it. **Only here**: threads. Whoever steps on a drawn thread tells everybody at its other end; cut, it drops what hangs on it. **People**: silk crawler, cocooned knight (fights from within, comes out when the silk is gone), egg sac (bursts), spinner (many arms, knits walls), parachutist (sails in), husk (an empty man worn as a glove), weight (hangs and drops), veil maid of webs. No spider that looks like an ordinary spider: each is made of something a widow owns. **Guardian, the Brood Duchess**: a court dress whose hoop is eight legs.

## Witchlight Hollow (wild, S)

*Follow the pretty lights. Everyone here did.* Lilac bog, stilt hut, dolls in the willows, footprints that end. **Great thing**: the hut, on legs, that turns its back. **Only here**: lights that lead: one of three is honest and leads to a gift, the other two into a ring of trouble; attentive players learn to tell them. **People**: will of the wisp, hex puppet (somebody else's strings), toad thing (swallows and spits), boot tree (walks in all the boots of those who came), needle woman, jar head, bog aunt, crow of rags. **Guardian, the Three Who Share a Tooth**: three bodies, one tooth; whoever has it is dangerous, and it is thrown.

## The Gallows Oak (arena, S, on the road)

*One tree, four hundred ropes, no empty ones.* The guardian is the tree. A short way through a drowned pound and a hangman's row, then the biggest tree of the game, 14 m of it to be seen, alone on a hill before a dawn that does not come. **Only here**: the hanged come down, one after the other, and go up again. **People**: seven kinds of hanged, each hanged for something else, and each moves by how he hangs (by the neck, the foot, the wrists, in a cage, sewn in a sack, drawn, one who is still laughing). **Guardian, the Gallows Oak**: roots, ropes, crown; it lifts the hero up by a rope (never for longer than two breaths) and shows him the empty place.

## The Moth Cathedral (ruin, L, on the road)

*A church spun from silk and wing dust. Bring your own light and they will come for it.* **Great thing**: a rose window that is a living wing. **Only here**: light is bait. The hero's own glow draws moths; lamps can be lit to draw them elsewhere and are eaten after a while. **People**: moth priest (wings for a cope), larva choir (many mouths in one body, no legs), lamp eater (swallows a lamp and one sees it inside him), dust nun, silk verger, wing thief, pupa (stands until it opens), flutter (small, many). **Guardian, the Dust Archbishop**: made of moths who take turns being him.

## The Hollow King's Barrow (secret, S)

*A grave with a door handle on the inside.* A ship buried under a hill with everything a king needs, and everybody. **Great thing**: the ship. **Only here**: grave goods. Every piece taken wakes the one it belonged to: more gold, more guard, and the player decides. **People**: seven of a risen house guard, each buried with his trade (shield wall pair, axe bearer, horse and rider in one grave, skald, cup woman, smith, hound of bronze wire). **Guardian, the Hollow King**: a mask, a mantle, a sword, and nothing in between.

## The Green Labyrinth (wild, XL, on the road)

*Three walled mazes, one inside the next, hedges that bleed, and a gardener who prunes.* **Great thing**: a topiary horse and rider 10 m high in the innermost ring, seen above every hedge. **Only here**: pruning. The gardeners cut new ways through the hedge (that bleeds) while one walks, and old ones grow shut. **People**: topiary lion, topiary bear, swan (each clipped from one bush with somebody in it), gardener with shears for arms, wheelbarrow man, thorn minotaur, bee dress, scare hedge, sundial (his shadow hits). **Guardian** (`~`): the Hedge Regent and two more.

## The Ring of Teeth (secret, S)

*Mushrooms in a circle. It is not mushrooms.* Everything is too big: one has become small. Grass like pines, a shoe like a barn. **Great thing**: the shoe. **Only here**: size. Teeth found in the ring make one bigger or smaller for a while. **People**: tooth fairies, honest ones: collector with pliers, counter, wing polisher, molar (heavy, square), milk tooth swarm, beetle rider, ant with a face, needle knight. No children anywhere. **Guardian, the Smallest Queen**: as tall as a hand, in the armour of a jaw she drives like a coach.

## The Elder Heartwood (arena, M, on the road)

*A red chamber the size of a cathedral, ribbed in roots, in time with your own pulse.* Everything the forest ate, grown together. **Great thing**: the heart, 8 m, in its cage of roots. **Only here**: **sever the roots, then face what they fed.** Five roots, each guarded, each changes the pulse of the whole place. **People**: one from every place of the forest, digested and put together wrongly (new bodies, not the old ones), eight kinds. **Guardians, two**: the Heartwood Warden (a knight with a tree in his armour), and when he falls the Witch of the Wood gets up out of him. Lord of the land: the longest fight so far, up to 150 seconds, in two acts.
