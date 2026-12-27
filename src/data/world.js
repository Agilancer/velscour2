// The world of Velscour 2: twelve lands and the Breach beyond them. This file is the game's real structure; the map screen, the area
// generator and auto-play all read it.
//
// A row:  [*]id | Name | kind | size | from | guardian | foes | what it is
//   *      on the Long Road (the way through the story, in order). Without it the area is a side way, and `from` says where it branches off.
//   kind   town  wild (open country)  ruin (built halls)  deep (caves, crypts, sewers)  arena (the land's lord)
//          siege (hold it)  ship  train  climb (towers, mountains)  hunt (one great beast)  secret (hidden; found, not shown)
//   size   S M L XL: 8-12, 14-20, 24-34 or 40-60 rooms, rolled anew on every visit
//   ~      in front of a guardian: one of three or more who may be waiting there

export const KINDS = {
  town: { name: 'Town', icon: '⌂' }, wild: { name: 'Open country', icon: '♣' }, ruin: { name: 'Halls and ruins', icon: '♜' }, deep: { name: 'Underground', icon: '▼' }, arena: { name: 'Lord of the land', icon: '♛' },
  siege: { name: 'Siege', icon: '⚑' }, ship: { name: 'Ship battle', icon: '⚓' }, train: { name: 'Moving train', icon: '▣' }, climb: { name: 'Climb', icon: '▲' }, hunt: { name: 'Great Hunt', icon: '☾' }, secret: { name: 'Hidden', icon: '✧' },
};
/** rooms: how many an area of this size is rolled with. min: minutes auto-play is meant to take to clear it. */
export const SIZES = { S: { rooms: [8, 12], min: 5 }, M: { rooms: [14, 20], min: 9 }, L: { rooms: [24, 34], min: 14 }, XL: { rooms: [40, 60], min: 24 } };

const LANDS = [
{ id: 'vale', name: 'The Hollow Vale', lv: [1, 9], color: '#d9a441', at: [0.27, 0.56],
  sky: 'Black pines, wet slate, lantern gold. It is always an hour after sunset.', light: 'Candlelight that dies when you step out of it; stained glass throwing coloured pools on wet flagstones.',
  story: 'You wake on an altar you were meant to die on. Below the temple something has started to breathe, and the last town above the abyss is running out of candles.',
  kits: 'temple, forest road, charnel vault, barracks, farmland, moonlit tombs', areas: `
*ruined_temple | The Ruined Temple | ruin | M | | The God Under the Lintel | hymn husks, black-tongue choristers, wax priests, bell acolytes | Where your road begins. The choir died four hundred years ago and has not missed a service since.
*herrington_hollow | Herrington Hollow | town | L | | | | The last town above the abyss: ten shops, nearly sixty people with names, three cats, three dogs, and a portal nobody will stand beside.
*gallows_road | Gallows Road | wild | M | | The Third Pallbearer | pallbearers of hooks, crows, road bandits | Nine miles of oaks, and every one has a tenant. Some of them turn their heads as you pass.
crowfield | Crowfield | wild | M | gallows_road | The Scarecrow Wedding | scarecrows, crow swarms, plough ghouls | The harvest came in screaming. The scarecrows have been arranged in pairs, facing an altar of straw.
drownmill | Drownmill | ruin | S | gallows_road | The Miller's Second Mouth | flour ghasts, eel things, sack men | A watermill that still turns, though the river dried up. Bone flour, best not inhaled.
*weeping_orchard | The Weeping Orchard | wild | M | | The Orchard Under the Skin | graft-men, fruit wasps, root crawlers | Apple trees planted in people. The fruit has fingerprints.
*thornwood_barrow | Thornwood Barrow | deep | M | | The Barrow Bridegroom | barrow wights, thorn hounds, briar knights | A king under a hill of thorns, buried with a wedding party who were not all dead.
sealed_sanctuary | The Sealed Sanctuary | secret | S | thornwood_barrow | The Saint Beneath the Black Stair | ink-faced hermits, hushed door servitors | Forty steps down and no steps up. Whoever sealed it did so from the inside.
*forsaken_wilds | The Forsaken Wilds | wild | XL | | Old Tuskfather | wolves, goblin warbands, kobolds, lost pilgrims | Open moor and broken farmsteads, a dozen ways across, and packs that hunt by sound.
bellfounders_yard | The Bellfounder's Yard | ruin | S | forsaken_wilds | The Keeper of the Twelfth Toll | bell acolytes, eleventh-toll harpers, slag men | They cast bells here with the ringer inside, for the tone.
abandoned_barracks | The Abandoned Barracks | ruin | M | forsaken_wilds | The Last Trumpeter at Muster | quiver-rib deserters, pike-tendon mutineers, welded bullies | A garrison that never heard the war was lost. Roll call is at midnight.
*charnel_vaults | The Charnel Vaults | deep | L | | Harrow Matron of the Bone Loom | casket hands, shroud wardens, wicker porters, mourners | Shelves of the dead, sorted by an owner who is still sorting.
hanging_ossuary | The Hanging Ossuary | climb | S | charnel_vaults | The Coffin-Rope Sexton | rope climbers, swinging dead | Coffins on chains over a drop with no bottom. Walk the planks between them. Try not to wake the ones you step on.
*skull_catacombs | The Skull-Lined Catacombs | deep | L | | The Reliquary That Kneels | skeleton warbands, liches, bone horrors | Every wall is watching, in the literal sense.
moonlit_necropolis | The Moonlit Necropolis | wild | M | skull_catacombs | Mortheus, Reaper of the Depths | wraiths, grave lords, mourner packs | A city of tombs under a moon much too near. Every door has a name on it, and one is yours.
hollow_bastion | Thornwick Motte | siege | M | skull_catacombs | The Split-Plate Marshal | the Unburied Company | A small stone castle with one good gate and a hundred villagers behind it. Hold until dawn.
*desecrated_cathedral | The Desecrated Cathedral | ruin | XL | | The Hollow-Headed Abbot | censer-throat cantors, tallow vicars, incense-pitted deacons | A nave longer than the village is wide. The windows show your own death, in good colours.
*altar_beneath | The Altar Beneath the Meat | arena | S | | The Altar Beneath the Meat | | The Vale's lord is not on the altar. It is the altar.` },

{ id: 'darkforest', name: 'The Dark Forest', lv: [9, 17], color: '#6fa35a', at: [0.11, 0.30],
  sky: 'Trees too tall to see the tops of. Green dusk at noon, and fog that moves against the wind.', light: 'Shafts of moon through the canopy, thousands of fireflies, and glowing fungus that dims when something large walks by.',
  story: 'The road out of the Vale goes under the trees. The Forest had a heart once. Now it has an appetite, and it has begun to build.',
  kits: 'giant trees, root labyrinth, fungal grotto, tree village, moth cathedral', areas: `
*lantern_eaves | Lanternrest | town | M | | | | A hunters' town hung in the branches of one oak by ten thousand lanterns. The rule is simple: never let the ground go dark.
*black_wood | The Black Wood | wild | L | | The Thornback | antlered dead, tree-stalkers, wolves of bark | The first mile teaches you to listen. The second teaches you to stop.
moon_eater_hunt | The Great Hunt: Moon-Eater | hunt | L | black_wood | ~The Moon-Eater | its brood | One colossal antlered beast. Track it by blood and broken trees through three grounds, and corner it in its lair.
charcoal_camp | The Charcoal Burners' Camp | wild | S | black_wood | Mother Cinderhand | soot carriers, kiln golems | The kilns are breathing. They have been well fed.
*trial_glades | The Trial Glades | wild | L | | ~The Moon-Eyed Alpha | moon wolves, withy men, fey riders, walking stones | Twelve trials, five of them waiting each time: the Wolf Moon, the Druid Circle, the Lantern Vigil, the Creeping Thorns and more.
bandit_stockade | The Bandit Stockade | siege | S | trial_glades | Black Tom, the Bandit Chief | bandits, dogs, lieutenants | A palisade ring in the deep wood. For once you are the one breaking in.
antler_court | The Antler Court | ruin | M | trial_glades | The Hart in the High Seat | bone courtiers, stag knights, veiled hounds | A royal hunt that has been going on for three centuries, short of prey.
*rootmaze | The Rootmaze | deep | L | | The Sexton of False Angles | rootweft monks, corridor worms, lost children who are not | A labyrinth grown on purpose. The walls close behind you, politely.
*fungal_grotto | The Fungal Grotto | deep | M | | Bride of the Spore Bell | cordyceps keepers, truffle men, spore midwives, cap-veil spinners | Blue light, soft floors, and a wedding dress made of gills.
widows_canopy | The Widow's Canopy | climb | M | fungal_grotto | The Brood Duchess | silk crawlers, cocooned knights, egg sacs | Up the webbed trunks and across bridges of silk, two hundred feet over the dark.
witchlight_hollow | Witchlight Hollow | wild | S | widows_canopy | The Three Who Share a Tooth | will-o'-wisps, hex puppets, toad things | Follow the pretty lights. Everyone here did.
*gallows_oak | The Gallows Oak | arena | S | | The Gallows Oak | the hanged | One tree, four hundred ropes, no empty ones.
*moth_cathedral | The Moth Cathedral | ruin | L | | The Dust Archbishop | moth priests, larva choirs, lamp-eaters | A church spun from silk and wing dust. Bring your own light and they will come for it.
stag_kings_barrow | The Hollow King's Barrow | secret | S | moth_cathedral | The Hollow King | risen house-guard | A grave with a door handle on the inside.
*labyrinth_green | The Green Labyrinth | wild | XL | | ~The Hedge Regent | topiary beasts, gardeners, thorn minotaurs | Three walled mazes, one inside the next, hedges that bleed, and a gardener who prunes.
fairy_ring | The Ring of Teeth | secret | S | labyrinth_green | The Smallest Queen | tooth fairies, honest ones | Mushrooms in a circle. It is not mushrooms.
*heart_of_forest | The Elder Heartwood | arena | M | | The Heartwood Warden and the Witch of the Wood | everything it ate | A red chamber the size of a cathedral, ribbed in roots, in time with your own pulse. Sever the roots, then face what they fed.` },

{ id: 'fen', name: 'The Drowned Fen', lv: [16, 24], color: '#7f9c55', at: [0.18, 0.76],
  sky: 'Flat brown water to every horizon, sunk villages, plague smoke and yellow stars.', light: 'Marsh-gas flames in green and blue, reflections that lag half a second behind, lanterns under the water.',
  story: 'The plague came up the river and the river came up after it. The doctors stayed. They have been experimenting.',
  kits: 'swamp and boardwalk, sunk village, brick sewer, flooded crypt, apothecary cellar', areas: `
*stiltwick | Stiltwick | town | M | | | | A town on nine hundred legs. The ferrymen are honest, the eels are fresh, and the knocking under the floor is normal.
*reedmaze | The Reedmaze | wild | L | | The Fen Trident | fen crawlers, reed men, leech packs | Punts, dead ends, and reeds that part a moment before you touch them.
leechwater | Leechwater | wild | M | reedmaze | The Leech Crown | leech men, bloated cattle, tick lords | The water is warm. Nobody has ever been glad to learn why.
*sunken_village | Low Mercy | wild | M | | The Drowned Tallyman | drowned villagers, bell-divers, net wraiths | Rooftops above, streets below, and everyone still at home.
gallowmarsh | The Gallowmarsh Night Mail | train | M | sunken_village | The Dead Letter Man | mail wraiths, marsh raiders, sorting ghouls | The Iron Line crosses the Fen on stilts. It stops for water at Gallowmarsh, where nobody living has ever got on.
*blackfen_hold | Blackfen Hold | ruin | L | | The Lantern That Breathed | mossed knights, sluice-mask drowned, moat eels | Mossed stone over the drowned village it failed to protect.
swamp_abbey | Mourncross, the Swamp Abbey | siege | M | blackfen_hold | The Plague Abbot | plague carts, bog giants, drowned crusaders | A fortified abbey sealed against the plague. It is inside, and also outside. Hold the gates.
*plague_sewers | The Plague Sewers | deep | L | | The Rat Procession | rat kings, blister-eyed pilgrims, canal heretics | Brick arches and slow green water. The rats walk upright, and in step.
fetid_culverts | The Fetid Culverts | deep | S | plague_sewers | The Thing in the Grate | gnawers, gas bladders | Everything Stiltwick ever dropped came here and grew.
*alchemist_cellars | The Alchemists' Cellars | deep | M | | The Kiln Without a Door | porcelain distillers, sealed-flask beggars, uncorked-eye brokers | Forty laboratories, one experiment. You are the control group.
beak_rookery | The Beak Rookery | climb | M | alchemist_cellars | Doctor Halfpenny | plague doctors, stitched crows, patients | A leaning tower of surgeries. They will see you now.
*serpent_sepulcher | The Serpent Sepulcher | deep | L | | Rimefork's Elder Sister | serpent priests, coiled dead, fang idols | A green tomb with too many doors, all of them throats.
drowned_precipice | The Drowned Precipice | climb | S | serpent_sepulcher | The Drowned Castellan | waterfall dead, cling eels | A stair down the inside of a waterfall, one slab at a time.
*flooded_crypts | The Flooded Crypts | deep | L | | Gaoler of the Upside-Down Cistern | brine attendants, eel-rib confessors, cistern-lung watchers | The water stands on the ceiling. Do not look up for long.
mire_mother_hunt | The Great Hunt: The Mire Mother | hunt | L | flooded_crypts | ~The Mire Mother | bogwood spawn | She is the island. She has only been asleep.
ten_floodgates | The Ten Floodgates | ruin | M | flooded_crypts | The Cradle of Ten Floodgates | gate wardens, drowned engineers | Open them in the right order and the Fen drains. Open them in the wrong order and it does not.
hexenmere | Hexenmere | secret | M | ten_floodgates | The Violet Midwife | hexed knights, basalt familiars | A violet basalt castle a witch raised from the mud in one night, for a bet.
*regents_chair | The Regent's Chair | arena | S | | The Drowned Regent in His Chair | his court, still bowing | He ruled the Fen for one afternoon. He has not got up since.` },

{ id: 'sand', name: 'The Sea of Sand', lv: [23, 32], color: '#e0a23c', at: [0.50, 0.80],
  sky: 'White noon, violet storms, and a night so clear that the constellations look back.', light: 'Heat shimmer, knife-edged shadows, mirrors that throw sunbeams through black tombs, gold that glows on its own.',
  story: 'Ten kings built ten pyramids to be buried in. Not one of them stayed buried, and they do not get along.',
  kits: 'dune sea, caravan ruin, pyramid halls, mirror tomb, black-glass desert, oasis', areas: `
*sunscorch_oasis | Sunscorch Oasis | town | L | | | | Palms, awnings, three wells and one rule: nobody asks what is under the third.
*caravan_road | The Caravan Road | wild | L | | The Quiverback Despot | dune raiders, corpse camels, sand jackals | Follow the bones. They are arranged in the direction of travel.
*golden_expanse | The Golden Expanse | wild | L | | The Sun Priest of the Sixth Hour | scarab swarms, sun priests, buried legion | Gold dunes under a pyramid so large it has weather.
*pyramid_khepra | The Great Pyramid of Khepra | ruin | XL | | Khepra, Who Rolls the Sun | linen court, canopic guardians, scarab knights | Down through the burial courts by mirror light. Each beam you turn wakes a floor.
red_erg | The Red Erg | wild | M | golden_expanse | The Scorpion King | scorpion riders, trench dead | Rust-red dunes at a dusk that has lasted a year.
red_canyon_tombs | The Red Canyon Tombs | climb | M | red_erg | The Canyon's Third Echo | cliff mummies, rope jackals | Tombs cut in both walls of a gorge, with bridges between them that were built for lighter people.
*salt_flats | The Salt Flats of Ur | wild | M | | Saltmother Ysse, the Pillar Oracle | salt statues, mirage twins | Everyone who died here is still standing, quite well preserved, and turning slowly.
gypsum_sea | The White Gypsum Sea | wild | M | salt_flats | The Alabaster King | blind crawlers, white monks | So bright the monsters wear veils. You will want one.
amber_wastes | The Amber Wastes | wild | M | gypsum_sea | Ambrecoil, the Amber Frill | things set in amber, and the things that got out | Honey-coloured glass dunes with an age of monsters caught inside, mid-lunge. The sun is melting them.
*copper_ziggurat | The Ziggurat of the Sun | climb | L | | The Copper Pharaoh | furnace priests, bronze bulls | Seven steps, seven kings, one fire at the top that they take turns being.
*sunless_temple | The Temple of the Sunless Dynasty | deep | L | | The Pharaoh Who Ate the Dawn | mummy lords, shadow jackals, star readers | They worshipped the night. It answered.
astronomy_halls | The Buried Observatory | secret | M | sunless_temple | The Astronomer's Echo | star vault keepers, lens golems | A brass machine that shows where every star will be. One is marked in red, and it is moving.
moonlit_barrens | The Moonlit Barrens | wild | M | sunless_temple | The Pyramid of the Moon's Bride | silver jackals, night scribes | Silver dunes at a midnight that never moves, round a pyramid that only opens by moonlight.
emerald_mirage | The Emerald Mirage | wild | M | caravan_road | The Serpent Beneath the Oasis | mirage dancers, green cobras | Palms, water, music and shade. Three of those are a snake.
black_glass | The Black Glass Desert | wild | M | sunless_temple | The Obsidian Guard | glass scorpions, cinder caravans | Something hit the desert here. The crater is still ticking.
scarab_hunt | The Great Hunt: The Scarab Emperor | hunt | L | black_glass | ~The Scarab Emperor | its burrowing court | A beetle the size of a chapel, and the chapel is on its back.
sunscar_citadel | Sunscar Citadel | siege | M | red_erg | The Oath-Brand General | nomad host, siege elephants of bone | Red sandstone on the last frontier. The relief column is you.
*bone_wastes | The Bone Wastes | wild | L | | The Ossuary Pyramid's Tenant | giant ribcages, marrow worms, vultures | Grey ash and the skeletons of things that should not have had skeletons.
*storm_sands | The Storm Sands | wild | L | | The Djinn of the Storm Pyramid | lightning wraiths, thunder drummers | Violet lightning, fused where it lands. The dunes sing just before.
*throne_of_ten | The Throne of Ten Kings | arena | M | | The Ten, Who Share One Crown | | Ten sarcophagi in a ring. The crown goes round, and so do they.` },

{ id: 'seas', name: 'The Pirate Seas', lv: [31, 39], color: '#4fa3b8', at: [0.81, 0.75],
  sky: 'Black water, red sails, green lightning, and a moon with a bite out of it.', light: 'Phosphor wakes, ship-lantern strings, cannon flash on wet timber, the glow of something swimming under you.',
  story: 'The Black Tide rules everything that floats. The Lampwardens of the Ninth Bell will lend you a ship. They would like it back.',
  kits: 'ship decks, coral cave, wreck graveyard, port town, volcanic isle, lighthouse', areas: `
*ninth_bell | Ninth Bell Harbour | town | L | | | | A lighthouse town on a rock. Nine bells: eight for the hours, one for what comes out of the water.
*dawnwake | Aboard the Dawnwake | ship | M | | Captain Marrow | boarders, powder boys, deck wraiths | Your ship, your guns, their problem. Fight broadside, board, repeat.
*wreckers_cove | Wreckers' Cove | deep | M | | The Lamp-Liar | wreckers, crab men, lured sailors | Three false lamps on a reef, drifting mines, and a crew who live on other people's mistakes. Put the lamps out.
gullwrack_light | Gullwrack Light | climb | M | wreckers_cove | The Lamp-Eater | fog boarders, gull harpies | A lightship in the fog. They can only be hurt inside the turning beam, and they know how to reach the lamp.
*hanged_fleet | The Hanged Fleet | ship | L | | The Admiral of Rope | mutineers, noose wraiths, rat gunners | Forty ships chained side by side, hung with their own crews. Cross them deck by deck.
lashed_convoy | The Lashed Convoy | ship | M | hanged_fleet | Boarding-Master Crake | Black Tide boarders, powder monkeys | Three tenders tied side by side in a swell, on fire in turn. Leap the gaps and save all three.
siren_reef | The Siren Reef | deep | M | hanged_fleet | The Choir Below | sirens, drowned suitors | Coral that grew around singers. Lash yourself to something.
*coral_cathedral | The Coral Cathedral | ruin | L | | The Pearl Confessor | reef priests, eel deacons, shell knights | It sank with the congregation inside. They finished the service.
*kraken_trench | The Kraken's Trench | ship | L | | Ulmorrah, the Black Pearl Cephalarch | tentacles, ink spawn, divers | The water goes down for ever. An arm comes up.
red_tide | The Red Tide | ship | M | kraken_trench | The Blood Idol | the drowned, who climb | A sea of blood as far as the lamps reach. They keep coming up the hull until the idol alongside is broken.
leper_isle | The Isle of Bandages | wild | M | kraken_trench | The Unwrapped Duke | lepers, bandage snakes, kind nurses | A hospital island. Nobody has been discharged.
cinder_isle | Cinder Isle | climb | M | kraken_trench | The Cinder Beast | ash crabs, lava eels, fire cult | A volcano with a harbour, a village and a very short future.
*lighthouse_dead | The Dead Lighthouse | climb | M | | The Keeper of the Wrong Light | wick men, gull ghosts | Three hundred steps round a beam that shows you where you are not.
treasure_wreck | The Gilded Wreck | secret | M | lighthouse_dead | The Purser, Paid in Full | gold-drowned, mimic chests | A treasure galleon. Everything aboard is worth a fortune, including the crew.
sunken_bell_tower | The Sunken Bell Tower | climb | L | lighthouse_dead | The Bell-Diver | drowned ringers, tower eels | A spiral stair up the outside of a tower that is mostly under water. The tide is rising at about your speed.
iron_leviathan | The Iron Leviathan | deep | M | lighthouse_dead | The Heart of the Boilers | clockwork sailors, steam eels | A submarine the size of a street, still under orders from a drowned country.
*maelstrom | The Maelstrom | ship | M | | The Storm Drake | water elementals, wreck golems | Fight on a deck that is going round and down.
sunken_crypt | The Sunken Crypt | deep | M | maelstrom | The Tide's Undertaker | brine dead, anchor knights | Air pockets, bronze doors, and the pressure of a great many dead.
*the_lightless | The Lightless | arena | L | | Admiral Brask and the Dread Lightless | the Black Tide, entire | A dreadnought painted so black that you find it by the missing stars. She is steaming for Ninth Bell to put out the great light. Board at the bow; spike each turret on the way to the stern.` },

{ id: 'deep', name: 'The Burning Deep', lv: [38, 47], color: '#e8622c', at: [0.46, 0.46],
  sky: 'No sky. A mile of rock, then a sea of fire, then something that dug down from here on purpose.', light: 'Lava light from below, swinging lamps on carts, crystal caverns that split a torch into colours.',
  story: 'The dwarves dug for silver, then for gold, then because something was asking them to. The line still runs. It has no driver.',
  kits: 'mine and rail, crystal cavern, lava forge, obsidian vault, dwarf hall, giant shaft', areas: `
*blackwick_junction | Blackwick Junction | town | M | | | | A railway town in a cavern, all steam, gaslight and timetables. The trains are always on time. That is what worries people.
*iron_express | The Iron Express | train | L | | The Chief of the Express | raiders, coal wraiths, roof runners | Sixteen cars from the tail to the engine, at speed, over Hangman's Gorge and through tunnels that are not always tall enough. Watch for the lieutenant halfway.
*rail_mines | The Deep Rail Mines | deep | XL | | The Foreman at the Bottom | pick dead, cave kobolds, tunnel worms | Ride the carts, throw the switches, choose your branch. It gets worse the deeper you dig.
hollowmere_halt | Hollowmere Halt | ruin | S | iron_express | The Stationmistress | luggage mimics, waiting passengers | The Express stops here for four minutes. The waiting room has been full since the clocks stopped.
*crystal_caverns | The Amethyst Throat | deep | L | | Sovereign of the Glass Wound | prism courtiers, shard spiders, mirror pilgrims | Every torch becomes a thousand. So does every monster, and only one of them is real.
shardfall_rift | The Shardfall Rift | climb | S | crystal_caverns | The Falling Choir | shard bats, glass climbers | Crystal ledges that ring when you land on them, then ring lower, then go.
mirror_halls | The Halls of Glass | ruin | M | crystal_caverns | High Mirror Penitent | reflected pages, octagonal hosts, refraction duellists | Your reflection is a step late. Then it is a step early.
*depths_edge | Depth's Edge Caverns | deep | L | | ~The Rimebone Abyss | cave trolls, blind fish-men, bat clouds | Tight cracks, vast caverns, a lake under a waterfall, and a spiral ledge all the way up it.
rustvein | The Rustvein Hollows | deep | M | depths_edge | The Iron Crab | rust men, ore beasts | The rock bleeds here. Dwarves drank it. That was the start of it.
verdigris_grotto | The Verdigris Grotto | deep | M | rustvein | Copperjaw, the Hammer-Hydra | copper crawlers, acid slimes | Green caves that taste of coins, over a lake you must not touch.
*gilded_tomb | The Gilded Tomb | deep | M | | The King in the Coin | gold-plated dead, coin swarms, greed imps | Everything glitters. Everything counts you as you come in.
gilded_abyss | The Gilded Abyss | climb | S | gilded_tomb | Aurelion, the Golden Sunscale | gold-drunk dead | A golden stair spiralling into the dark. All the treasure is on the ledges. That is why there are ledges.
goldspire | Goldspire | siege | M | gilded_tomb | The Governor of Bent Keys | vault breakers, molten thieves | Three walls round the crown's treasury and a tunnel under all of them.
*infernal_forge | The Infernal Forge | ruin | L | | The Hammer That Swings Itself | forge knights, slag giants, chain bellows | They make weapons out of the losers. Business is excellent.
burning_river_wall | The Burning River Wall | siege | M | infernal_forge | The Burning Lord | fire host, ember sappers | A fortress with a river of lava for a moat, and an army that does not mind lava.
*molten_depths | The Molten Depths | deep | L | | The Furnace Hydra | fire imps, lava swimmers, ember wolves | Black crust over an orange sea. It holds, mostly.
moonwell | The Moonwell Deep | secret | S | molten_depths | The Moon's Reflection | pale fish, moon dead | A shaft with the night sky at the bottom of it.
obsidian_vault | The Obsidian Vault | ruin | M | molten_depths | The Lock with a Face | black glass golems, silence priests | A vault with nothing in it but the reason it was built.
hundred_legs_hunt | The Great Hunt: The Hundred-Legged King | hunt | L | rustvein | ~The Hundred-Legged King | its hatchlings | It is not in the tunnel. It is the tunnel.
*first_furnace | The First Furnace | arena | M | | Old Vulgar, the Mountain's Stomach | | What the dwarves were digging for. It is awake now, and it would like to say thank you.` },

{ id: 'peaks', name: 'The Frozen Peaks', lv: [46, 55], color: '#9cc6e6', at: [0.38, 0.12],
  sky: 'Blue ice, aurora, avalanche thunder. Bells in the valley, and one bell higher up that nobody hung.', light: 'Aurora washing over the snow, breath that glitters, ice that glows from within when blood lands on it.',
  story: 'Bellmourn rings for the dead of a city that would not listen. The way to that city goes over the top of the world.',
  kits: 'mountain path, ice palace, frozen ossuary, snow fort, bell town, summit', areas: `
*bellmourn | Bellmourn | town | L | | | | The town under the bells. They ring once for each of the dead of Phobos. They have not stopped in eleven years.
*white_waste | The White Waste | wild | L | | The Blizzard Woolback | frost wolves, snow-blind dead, ice mites | Whiteout. Your lantern shows four paces, and something is walking just outside it, in step.
coldharbour | The Coldharbour Goods | train | M | white_waste | The Snowplough | ice raiders, frozen freight, brakemen | A night goods train through a blizzard, with something in the last wagon that the first wagon is running from.
frostmane_hunt | The Great Hunt: Frostmane | hunt | L | white_waste | ~Frostmane | the pack | A werebear older than the glacier. It leaves its wounds in the snow like handwriting.
*mountainside | The Mountainside | climb | XL | | The Summit Warden | goat devils, avalanche callers, rope-cutters | A switchback climb over open air, hopping the ledges, with the whole valley under your boots.
ice_fishers | The Ice Fishers | wild | S | mountainside | What They Caught | hole men, pale pike | Huts on a frozen lake. All the lines go tight at once.
*frozen_ossuary | The Frozen Ossuary | deep | L | | The Bride Under the Ice | ice skeletons, frost liches, breath thieves | The dead are kept fresh here. For later.
rimefall_chasm | Rimefall Chasm | climb | S | frozen_ossuary | The Icicle Saint | ledge wolves, falling ice | Blue ledges, a wind that shoves, and a very long quiet drop.
hoarfrost_bastion | Hoarfrost Bastion | ruin | M | frozen_ossuary | The Pavise Unmade | frost giants, winter host | Blue-grey slate under an endless winter, eleven defenders, and the twelfth stands at the gate asking to be let in.
border_fort | The Frozen Border Fort | siege | M | hoarfrost_bastion | The Marshal of the White Death | snow dead, sledge rams | The Sledge Gate and the Frost Gate, both open unless someone stands in them.
*snowy_summit | The Snowy Summit | climb | L | | ~The Glacier Crown | sky harpies, ridge knights, cloud sharks | Ridgelines two paces wide over a sea of cloud. Then the shrine at the top of the world.
*everfrost_palace | The Palace of the Everfrost | ruin | XL | | Queen Isenmoor, Who Will Not Thaw | mirror dancers, ice sculptures, frost courtiers | A ball stopped mid-step. She is choosing a partner.
frozen_garden | The Garden of Held Breath | secret | S | everfrost_palace | The Gardener's Last Rose | ice flowers, statues | Nobody here is dead. That is the sad part.
rimeglass_tower | The Rimeglass Tower | climb | M | everfrost_palace | The Rimeglass Magus | ice golems, spell echoes | A frozen lightning bolt someone put stairs in.
*storm_crags | The Storm Crags | wild | L | | The Rotwing Queen | gargoyles, thunderbirds, crag cultists | Iron spires, constant lightning, and vultures big enough to be choosy.
drake_hunt | The Great Hunt: Blackhorn | hunt | L | storm_crags | ~Blackhorn | drakelings | A dragon with a peak for a perch. First you find it. Then it finds you.
*wind_monastery | The Monastery of Held Bells | ruin | M | | The Bellows-Sleeved Prior | silent monks, wind wraiths | They took a vow of silence. You are breaking it with every step.
*silent_pass | The Silent Pass | wild | M | | The Avalanche, Personally | snow burrowers, buried army | Fight quietly. The mountain is listening, and it is loaded.
pass_fortress | The Mountain Pass Fortress | siege | M | silent_pass | The King under the Pass | stone dead, avalanche sappers | Walls across a gorge, a horde up to the battlements, and four ballistae that still work.
*highest_bell | The Highest Bell | arena | S | | Eleventh Toll, the Bell-Headed Titan | | It hangs from nothing. It rings itself. Each toll takes a year off something.` },

{ id: 'marches', name: 'The Red Marches', lv: [54, 62], color: '#c4483c', at: [0.60, 0.27],
  sky: 'Trenches, burnt poppies, gibbets on the skyline, and smoke in layers.', light: 'Artillery flashes on the horizon, burning banners, searchlights from the castles, tracer fire over the mud.',
  story: 'Six castles, six kings, one war, and no one left who can say who started it. Every night the dead of both sides get up and go back to work.',
  kits: 'battlefield trenches, castle keep, war camp, badlands, great library, broken citadel', areas: `
*broken_banner | The Camp of the Broken Banner | town | M | | | | Deserters from every army, one enormous stew, and the only peace treaty that has ever held: do not touch the ladle.
*no_kings_land | No King's Land | wild | XL | | The Trench That Crawls | trench dead, wire men, gas hounds, mortar priests | Four miles of mud between two lines that stopped being two sides long ago.
*ironcrown | Ironcrown Castle | ruin | XL | | The Concentric King | old kings' guard, armour with nobody in it | Ring inside ring inside ring. Each wall was built to keep the last king in.
endless_siege | The Endless Siege | siege | L | ironcrown | The Lord of the Endless Siege | siege dead, ladder swarms, ballista crews | The Old Keep has been about to fall for ninety years. West Gate, Great Gate, East Gate: pick two.
*red_badlands | The Red Badlands | wild | L | | The Hundred-Mile Vulture | badland raiders, burrowers, red dogs | Canyons like open wounds. The river at the bottom is not a river.
ashen_wastes | The Ashen Wastes | wild | L | red_badlands | Ashenward, the Cinder Colossus | ash walkers, burnt cavalry | Where the war was won, once, by both sides, on the same afternoon. The ash is still warm. The ash is people.
castle_morvane | Castle Morvane | ruin | L | red_badlands | Lady Morvane, Three Days Thirsty | blood knights, pale servants, moat things | Red brick, black roofs and a moat of blood. The Vampire knows this house. Ask, and the answer is a smile.
bloodstone_spire | The Bloodstone Spire | climb | L | castle_morvane | Sanguis, the Bloodglass Harvester | blood drakes, spire knights | A red tower with one stair round the outside. It grows a storey every time somebody falls.
*crossing_saint_vey | Saint Vey's Crossing | train | L | | The Bridge Warden | armoured train crews, saboteurs, gunners | An armoured war train, a bridge that has been mined, and another train coming the other way.
cinderhold | Cinderhold | ruin | M | crossing_saint_vey | The Night It Fell | burning garrison, ash widows | It fell last night. It falls every night. You have until it does.
*haunted_library | The Haunted Library | ruin | L | | The Index of Skin | ledger ghosts, ink leeches, page golems | Eleven floors of books about people who came here to read.
quiet_wing | The Quiet Wing | secret | S | haunted_library | Shh | | There is one rule in here and it is standing behind you.
solenne_palace | Solenne Palace | ruin | M | cinderhold | The Groom, the Bride and the Cake | wedding guests, dancing masks | White stone and blue roofs, dressed for a wedding. The guests are getting hungry.
*shattered_citadel | The Shattered Citadel | climb | L | | The General in Nine Pieces | floating masonry, gravity knights | It was blown apart and the pieces stayed where they were, in the air. Cross them.
gaol_marches | The Gaol of Bent Keys | deep | M | shattered_citadel | The Rack That Wore a Crown | hinged inmates, rackgate torturers, visorless turnkeys | Every cell is open. Nobody leaves. Find out why.
*field_of_standards | The Field of Standards | wild | M | | Six Kings, One Charge | six dead armies | All six armies, one last time, and you in the middle with a very good view.
*phobos_road | The Weeping Aqueduct | climb | M | | The Aqueduct Colossus | aqueduct archers, water hags | The old road to Phobos runs along the top, eighty feet up and one cart wide.
*war_itself | The War Itself | arena | M | | War, Which Has Been Waiting | | It stands up out of the battlefield, wearing the battlefield.` },

{ id: 'phobos', name: 'City State Phobos', lv: [61, 70], color: '#b08fd0', at: [0.83, 0.27],
  sky: 'A black city stacked against a castle, with rain in the gutters and eyes in the rain.', light: 'Neon-bright sigils on wet cobbles, sweeping curfew lanterns, forge glow behind shutters, violet mage-fire on the Rise.',
  story: 'Eleven districts, one curfew, and a castle that blots out half the stars. The Pennyless have hidden here for years. They have been waiting for somebody stupid enough to go up.',
  kits: 'gothic city street, slum, burnt quarter, docks, mage mansion, city wall, undercroft', areas: `
*pennyless | The Pennyless | town | M | | | | A free town under a burnt chandlery. Bad soup, good knives, and the last people in Phobos who whisper on purpose.
*marches_gate | The Barbican | siege | M | | The Winch-House Ogre | tower guard, masonry horrors, crossbow nests | Storm the killing ground and drop the drawbridge from the winch-house.
*cinder_quarter | The Cinder Quarter | wild | L | | The Chandler, Lit | ember dead, floor-fallers, wax thieves | Burnt floors that give way, embers that flare, and a fire that knows the street names.
*rookeries | The Rookeries | wild | L | | The King of the Chimneys | roof runners, tenement things, fungal lodgers | Chase the roof-runners through tenements no cart can pass.
bone_yards | The Bone Yards | deep | L | rookeries | The Third Row, All of It | row dead, grave sergeants | The dead rise by rows. Break each row's marker to still it.
*chainmarket | Chainmarket | ruin | M | | The Iron Mercy Warden | slavers, chain hounds, inquisitors | Time the watch changes, cut the prisoners down, and let them pick up something heavy.
drowned_wharf | The Drowned Wharf | ship | M | chainmarket | The Sluice Mother | wharf dead, crane golems, sunk crews | Raise the sunk boats with the great sluice wheel. Then deal with who was in them.
*tanners_steps | The Tanners' Steps | climb | M | | The Vat-Born | dye men, hide golems, step ambushers | Stepped lanes under dye vats in six colours, one of which is not dye.
quiet_watch | The Quiet Watch | town | S | tanners_steps | | | Behind a dye works: a second refuge, kept by people who sell what they overhear.
undercroft | The Undercroft | deep | L | tanners_steps | The Hand at the End of the Corridor | sewer cults, pipe crawlers | The city under the city. The corridor is longer than the building.
*barracks_ward | The Barracks Ward | ruin | L | | The Curfew Captain | patrols, lantern bearers, war dogs | Stay out of the lantern light, or the whole ward comes.
*mages_rise | The Mages' Rise | ruin | L | | The House with the Ward Inside | mansion golems, familiars, arrogant dead | Violet windows and floating stairs. Find each house's anchor and break it.
dukes_row | Dukes' Row | ruin | M | mages_rise | The Duke of Hounds | gilded guards, garden beasts, butlers | Walled gardens, guard dogs, and vaults that deserve you: the heist district.
kings_mile | The King's Mile | wild | M | barracks_ward | The Parade, Which Does Not Stop | marching dead, banner giants, hangmen | One straight road and an execution every hundred paces. Interrupt all of them.
bride_gaol | The Sealed Gaol | secret | S | undercroft | Bride of the Sealed Gaol | her suitors | A prison built for one. It was a very good idea.
*city_wall | The City Wall | siege | L | | The Wall-Walker | wall engines, archer towers, gargoyles | Fight along the top of the wall while the city shoots up and the castle shoots down.
phobos_marches | The Marches of Phobos | wild | M | city_wall | Bailiff Grimmauld, Keeper of the Gravebell | gibbet men, plague carts, bell hounds | The dead ground between the city and the castle rock, where Phobos buries people it would rather not discuss.
cinder_spires | The Cinder Spires | climb | S | city_wall | The Chimney Seraph | soot gargoyles, ember swarms | Broken factory chimneys and nothing between them but updraught.
*castle_approach | The Castle Approach | arena | M | | The Gate, Which Has a Face | | A switchback under arrow fire to a gate that has never opened for the living.` },

{ id: 'sky', name: 'The Shattered Sky', lv: [69, 78], color: '#f0d890', at: [0.79, 0.08],
  sky: 'Islands in a gold evening, war-kites, and above them a white city that has stopped answering prayers.', light: 'Real volumetric cloud light, god rays through broken temples, lightning inside the clouds you stand on, starlight that casts shadows.',
  story: 'You cannot take the castle from the ground. So you go up, to ask heaven for help, and learn why it has been so quiet.',
  kits: 'airship, cloud temple, marble citadel, spiral tower, astral islands, clock ruin', areas: `
*cloudharbour | Cloudharbour | town | M | | | | Nine airships chained together into a town. The mayor is a weathervane. It has been re-elected twice.
*sky_lanes | The Sky Lanes | ship | L | | The Red Sky Reckoner | air pirates, gliders, storm crows | Hold the deck of a gothic ironclad. Every flight tells one of thirty-eight stories, from the Black-Sail Ambush to the Final Examination.
dead_armada | The Dead Armada | ship | L | sky_lanes | The Widow's Bell | drowned sky-sailors, bone cleavers | A whole fleet lost with all hands. All hands are back, and they would like their sky.
sky_circus | The Cirque Calamitous | ship | M | sky_lanes | The Ringmaster, Falling | acrobats, clowns, knife choirs | A circus on nine balloons. You are tonight's act.
cloud_kraken | The Kraken Under the Clouds | ship | M | gale_rigging | The Kraken Under the Clouds | cloud spawn, sucker mites | The clouds have a floor. The floor has a mouth.
*serpentine_tower | The Serpentine Tower | climb | XL | | ~The Guest on the Roof | stair knights, window things, tower drakes | One stair, round and round the outside. The world turns underneath you.
gale_rigging | The Eye of the Storm | ship | M | sky_lanes | The Weatherwright | lightning kites, rain dead | A clear blue circle a mile wide, with a wall of lightning round it, getting smaller.
*storm_spire | The Storm Spire | climb | L | | The Thunder's Understudy | storm elementals, rod priests | A tower that is mostly lightning. Move between the strikes.
stormbreak_bastion | The Stormbreak Bastion | climb | M | storm_spire | Azhurak, the Storm Drake | storm knights, ledge drakes | A fortress broken off a mountain by lightning. The pieces hang in the storm and swing.
*islands_adrift | The Islands Adrift | wild | L | | The Shepherd of Stones | cloud rays, sky goats, wind dancers | Meadows, waterfalls into nothing, and bridges of falling leaves.
titan_wake | The Mountains That Walked | ship | L | islands_adrift | The Mountains That Walked | peak birds, moss giants | Two mountains have got up and are fighting. Fly between them. Land on one.
cloudbreak_cloister | Cloudbreak Cloister | climb | S | islands_adrift | The Abbot of Thin Air | falling monks | A monastery with most of the floor missing. The monks have not noticed.
clockwork_moon | The Clockwork Moon | ruin | M | islands_adrift | The Winder | gear angels, tick mites | Somebody built a spare moon. It is running slow, and it wants to know the time.
star_wreck | The Wreck of the Morning Star | secret | M | islands_adrift | The First Passenger | burnt angels | It fell a long way. It is still falling, if you listen.
*pearl_gates | The Pearl Gates | ruin | M | | The Doorman | door seraphs, bell cherubs, queue dead | A queue of the blessed a thousand years long. You will be skipping it.
*empyrean_citadel | The Empyrean Citadel | ruin | XL | | The Seraph Without a Face | blind angels, choir engines, marble saints | Sunlit marble, golden arches, and not one living voice. Heaven is beautiful. Heaven is empty.
choir_of_none | The Choir of None | ruin | M | empyrean_citadel | The Conductor | hollow choristers | Six thousand empty robes, singing.
phoenix_hunt | The Great Hunt: The Ashen Phoenix | hunt | L | storm_spire | ~The Ashen Phoenix | ember birds | Kill it three times. It gets better at this every time.
*astral_plane | The Astral Plane | wild | L | | The Amethyst Crown | star eaters, eye horrors, thought eels | A bridge of light between stars that are looking at you with interest.
library_of_stars | The Unwritten Constellation | secret | S | astral_plane | You, as Drawn | | A gap in the sky in exactly your shape.
*comet_road | The Comet Road | climb | M | | The Comet's Rider | ice meteors, comet hounds | Run along the tail of a falling star. It has a destination, and so do you.
heralds_ship | The Herald of Depth 500 | ship | M | comet_road | The Herald | his heralds, his drummers, his flags | One black ship, and a very polite invitation from the man in the castle.
*silent_throne | The Empty Heaven | arena | M | | Aurion, the Throne-Seraph | | The Sacred Flame left long ago to guard a hearth. The seraph on her steps has not told anybody.` },

{ id: 'hell', name: 'The Infernal Dominion', lv: [77, 88], color: '#ff4a22', at: [0.60, 0.62],
  sky: 'A red wound a hundred miles across, with cities on its walls and a tide that comes in twice a day. It is not water.', light: 'Everything lit from below: blood that glows, black suns, hellfire rain, shadows that fall towards the light.',
  story: 'The castle has a cellar, and the cellar is Hell. If the top door will not open, there is always the way up from underneath.',
  kits: 'hell plain, flesh cavern, blood hall, bone bridge, void temple, demon city', areas: `
*last_candle | The Last Candle | town | S | | | | One candle, one table, one innkeeper who made an extremely clever deal. Demons may not cross the light. Do not sneeze.
*wound_edge | The Lip of the Wound | climb | L | | The Doorkeeper Who Swallows | wound crawlers, cliff imps, falling damned | A staircase cut into the cliff by people who were falling at the time.
*infernal_plain | The Plain of Hooks | wild | XL | | The Shepherd of the Damned | hell riders, hook trees, flayed herds | The whole horizon is chains, and they are all attached to something.
*flesh_pits | The Flesh Pits | deep | L | | The Pit's Only Child | flesh brutes, tooth walls, birthing things | Soft walls and a pulse. Do not lean on anything.
blood_tide | The Blood Tide | ship | M | flesh_pits | The Ferryman, Unpaid | tide leeches, blood swimmers | It comes in twice a day. Be on the boat.
*halls_of_blood | The Halls of Blood | ruin | L | | Lady Vesperine, the Blood-Veiled | blood knights, haemomancers, thirsty statues | A palace with plumbing that you should not think about.
communion_deep | The Communion | secret | M | halls_of_blood | The First Vampire, on Her Knees | her line, kneeling | The altar where it was agreed. The Vampire's own story ends here, or starts.
*shadow_labyrinth | The Shadow Labyrinth | deep | L | | Your Shadow, Taller | shadow twins, dark swallowers | Light makes the walls. Move your torch and the maze moves.
*pandemonium | Pandemonium | ruin | XL | | The Eight Dukes in Session | demon lords, contract devils, tormentors | The capital of Hell: nine terraces, a stock exchange in souls, and terrible traffic.
arena_of_teeth | The Coliseum of Teeth | arena | M | pandemonium | ~The Crowd's Favourite | gladiators, beasts, the last winner | Win ten rounds. The crowd is seated in tiers, and in the shape of a jaw.
contract_archive | The Archive of Signatures | ruin | M | pandemonium | The Smallest Print | clerk devils, living contracts | Every deal ever made. Yours is in here, and it has been amended.
*abyssal_chasm | The Abyssal Chasm | climb | L | | The Thing That Is Also Falling | abyss rays, gravity dead | Fight downward, ledge by ledge, past things that have been falling since before you were born.
starless_rift | The Starless Rift | climb | M | abyssal_chasm | The Dark Between | nothing, in several shapes | Ledges over a place with no stars, no bottom and no sound. Your torch is the only thing it can see.
obsidian_coil | The Obsidian Coil | climb | L | abyssal_chasm | Kael-Vharros, the Obsidian Wyrm | coil demons, glass drakes | A black tower wound round by one stair and one dragon.
*void_sanctum | The Void Sanctum | ruin | L | | The All-Seeing, Tyrant of a Thousand Gazes | void priests, silence, missing angles | A temple to the place where things stop. The lights go out in front of you.
saint_furnace | The Furnace of Saints | secret | S | void_sanctum | Ser Valdric, the Bound Seraph | | They keep one angel down here, and they keep him lit.
hell_siege | The Gate That Faces Up | siege | M | void_sanctum | The Host, Entire | the legions of Hell | They are trying to get out. You are standing in the door.
*cellar_door | The Cellar Door | arena | S | | The Butler of Hell | | He is terribly sorry, but the master is not at home to visitors. He has nine arms and a tray.` },

{ id: 'castle', name: 'Castle Velscour', lv: [87, 100], color: '#ff2a3a', at: [0.94, 0.13],
  sky: 'A castle with a hundred floors. The first is a gatehouse. The last is above the weather.', light: 'Every wing has its own: forge-orange, library-green, drowned blue, mirror-silver, and at the top the light of a red eclipse.',
  story: 'Up, then. Ten wings, a hundred floors, and at the top a chair with somebody in it who has been looking forward to this.',
  kits: 'all ten wings: gatehouse, oubliette, forge, great hall, library, menagerie, chapel, storm spire, bone spire, throne', areas: `
*ashwardens | The Ashwardens' Vigil | town | S | | | | A charnel house walled up from the inside, a stone's throw from the gate. Eleven knights, one fire, every hero who ever came this far.
*lower_ward | The Lower Ward Gatehouse | ruin | L | | The Keeper of the Third Latch | crimson knights, yard ogres, portcullis crews | Floors 1 to 10. The Drill Floor, the Barracks and the Servants' Warren.
*oubliettes | The Oubliettes and the Generals' Crypt | deep | L | | The Oubliette Elector | pit dead, crypt marshals | Floors 11 to 20. They were buried standing so that they could salute.
*castle_armoury | The Armoury and the Forge | ruin | L | | The Armourer of the Hollow Crown | forge knights, living armour, bellows | Floors 21 to 30. The armour is stored full.
*great_hall | The Great Hall and the Kitchens | ruin | L | | The Iron Table Marshal and the Brazier Duke | banquet dead, cooks, portraits | Floors 31 to 40. Dinner is for four hundred and it is served live.
portrait_gallery | The Portrait Gallery | secret | S | great_hall | The Artist | the painted | They follow you with more than their eyes.
*ancient_library | The Ancient Library | ruin | L | | The Long Stacks Regent | scholar knights, still-room things | Floors 41 to 50. The Drowned Archive, the Map Room and the Clock Tower's shaft.
*castle_menagerie | The Menagerie and the Drowned Conservatory | deep | L | | The Queen of Iron Pennants | chimeras, orchid men, aqueduct eels | Floors 51 to 60. Every cage is labelled except the broken one.
*castle_sanctuaries | The Sanctuaries and the Ossuary Chapel | ruin | L | | The Ash Chancellor of the Sanctuaries | black priests, ossuary knights, mirror saints | Floors 61 to 70. The black nave, the Hall of Mirrors, the Treasury and the Observatory.
treasury_velscour | The Treasury | secret | M | castle_sanctuaries | The Dragon Who Is the Interest | coin golems | A room full of everything anyone ever offered him.
*ember_storm_spires | The Ember and Storm Spires | climb | L | | The Windward Black Knight | spire knights, storm drakes | Floors 71 to 80. Outside ledges, broken stairs and bridges over the void.
*bone_blood_spires | The Bone, Blood and Shadow Spires | climb | L | | The Crownless Colossus | bone spire dead, shadow lords | Floors 81 to 90. Three towers, and the only way between them is to jump.
*throne_antechambers | The Throne Antechambers | ruin | M | | The High Ward's Eclipse | his chosen | Floors 91 to 98. You are being let through. That is the frightening part.
*last_stair | The Last Stair | climb | S | | Everyone You Failed | | Floor 99. It is a short stair. It takes a long time.
*throne_above | The Throne Above | arena | L | | Lord Velscour, in four forms | | Floor 100. Lord, Demon Lord, Alpha Being, and Omega, Destroyer of Worlds. Three different finales: the Crimson Dynasty, the Obsidian Eclipse, the Cathedral of Ruin.` },

{ id: 'breach', name: 'The Eternal Breach', lv: [100, 0], color: '#a45cff', at: [0.08, 0.13],
  sky: 'What was under the throne: a broken world adrift in violet nothing, still being eaten.', light: 'Black holes that bend the scene round them, violet rim light on everything, colours that only exist here.',
  story: 'You killed him, and he was the lock. Past level 100 the whole world comes back, torn and shuffled, a little harder every time. It does not end.',
  kits: 'every kit in the game, broken and recombined', areas: `
*tessariels_keep | Tessariel's Keep | town | L | | | | Your own castle hall. Every hero you have made walks about in it, and argues. Hang trophies, start hunts, open the Map of Ash.
*map_of_ash | The Map of Ash | wild | XL | | ~Any lord in the game | anything, anywhere | The endless game. Every area on this map returns with its rules rewritten: burn a page of the map, choose your curses, walk in.
*veilscar_march | The Veilscar March | wild | L | | The Veil Wyrm | breach-born, split knights | The first shore of the broken world, where the ground remembers being somewhere else.
elder_dragons | The Four Elder Dragons | arena | L | veilscar_march | ~Thyrraxis, Kaldurra, Morvekh and Nihvaroth | their broods | The Gale Eternal, the Hearth of the World, the One Who Remembers the Cold, and the Hollow Star.
abyssal_rifts | The Abyssal Rifts | deep | L | map_of_ash | ~The Rift's Owner | rift guardians, tier without end | Against the clock, tier after tier, no ceiling.
altar_of_heresy | The Altar of Heresy | secret | S | tessariels_keep | | | Swear a heresy and play the whole world by a worse rule, for better things.
hunt_board | The Grand Hunt | hunt | L | tessariels_keep | ~All twenty-five beasts | | Every great beast in the world, on one board, crowned.
hall_of_lords | The Hall of Lords | arena | M | veilscar_march | ~Any two lords at once | | The lords of every land, back again, in pairs that never met.
*world_eater | The World-Eater's Table | ruin | L | | The Guest of Honour | crumbs of worlds | Other worlds, half eaten. You will recognise a street.
*unbound | Velscour Unbound | arena | L | | Velscour Unbound and the Court of the Abyss | | He would like a rematch, without the chair this time.` },
];

const COL = ['id', 'name', 'kind', 'size', 'from', 'boss', 'foes', 'about'];
export const ACTS = LANDS.map((L, act) => {
  let road = null; const rows = L.areas.trim().split('\n'), areas = rows.map((r) => {
    const f = r.split('|').map((s) => s.trim()), a = Object.fromEntries(COL.map((k, i) => [k, f[i] || '']));
    a.main = a.id[0] === '*'; if (a.main) a.id = a.id.slice(1);
    a.random = a.boss[0] === '~'; if (a.random) a.boss = a.boss.slice(1);
    a.act = act; a.from = a.from || (a.main ? road : null); if (a.main) road = a.id;
    a.foes = a.foes ? a.foes.split(',').map((s) => s.trim()) : [];
    return a;
  });
  return { ...L, act, areas };
});
export const AREAS = Object.fromEntries(ACTS.flatMap((L) => L.areas.map((a) => [a.id, a])));
/** The Long Road: every main area in order. */
export const ROAD = ACTS.flatMap((L) => L.areas.filter((a) => a.main).map((a) => a.id));
// levels: a land's span shared out along its road; a side way is one level above where it leaves the road
for (const L of ACTS) {
  const m = L.areas.filter((a) => a.main), [lo, hi] = L.lv;
  m.forEach((a, i) => { a.level = hi ? Math.round(lo + (hi - lo) * i / Math.max(1, m.length - 1)) : 100 + i * 5; });
  const lv = (a) => a.level ?? (a.level = Math.min(hi || 999, lv(AREAS[a.from]) + 1)); L.areas.forEach(lv);
}
export const TOTALS = (() => { const all = Object.values(AREAS), play = all.filter((a) => a.kind !== 'town'); return {
  lands: ACTS.length, areas: all.length, road: ROAD.length, towns: all.length - play.length, bosses: all.filter((a) => a.boss).length, hidden: all.filter((a) => a.kind === 'secret').length,
  roomsLow: play.reduce((s, a) => s + SIZES[a.size].rooms[0], 0), roomsHigh: play.reduce((s, a) => s + SIZES[a.size].rooms[1], 0), hours: Math.round(play.reduce((s, a) => s + SIZES[a.size].min, 0) / 60) }; })();
