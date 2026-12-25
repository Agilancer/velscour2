// Ways to play: four for every class. A build is a promise (a name and what is said about it), how it works in one plain sentence, six skills and a basic blow, the places on the god
// it is about, in the order they matter, and the suits that love it. The planner (game/nails.js) finds the nails between; outfitting.js spends the points; hero.js weighs gear with it in mind.
// Name | said of it | how it works | skills, school.place | basic | places on the god | suits, with how many pieces
// tools/tests/builds.mjs raises every one of them to level 100 and compares them.
const T = `
paladin
Hammerfall Choir|Forty hammers, one hymn, nobody in tune.|Rings of hammers and holy ground that never stop turning. Stand in the middle of them.|0.1 0.2 0.6 2.2 1.4 1.2|3.0|Sun Behind the Visor; Keep Them Turning; The Orrery; Resonance; White Heat; Holds It All Up|reliquary 6
The Wall That Prays|Go on. Hit him.|Blocks nearly everything, and the thorns on the shield do the killing. The more they strike, the faster they die.|1.1 1.3 1.7 2.2 2.4 1.2|1.0|Shieldmate; Turned Aside; Skin of Nails; Iron Maiden; The Mirror; Rebuke|cathedral 6
Red Crusade|He asks forgiveness once a year, for all of it at once.|Fast blows with a burning mace. Every eighth one heals and fills the Smite.|2.0 2.1 2.3 2.7 1.4 1.2|3.0|Red Crusade; Front Rank; Drive It Home; Straightened; Holds It All Up|dawnguard 6
Last Light|Morning comes down like a roof.|Everything falls from the sky: fists, swords, whole dawns. Big, slow and very final.|0.3 0.7 0.8 3.7 3.8 3.6|0.0|Dawn Comes Anyway; Descent; White Heat; Groundwork; Judgement; Rose Window|seraph 6
ranger
One Shaft, One Name|She only ever writes the one letter.|Few arrows, from far off, each of them a critical one.|0.2 0.3 0.6 0.7 1.5 2.6|0.0|One Shaft, One Name; Kite; Barbed; Volley; Overpower; Firing Squad|poacher 6
The Pack Eats First|Three wolves, one hawk, a bear, and somebody they put up with.|The animals do the hunting. She keeps them fed and points.|1.0 1.3 1.4 1.5 1.6 1.7|0.0|The Pack Eats First; Dig; One More Mouth; Forced March; Shared Blood|leafcloak 6
Everything Here Is Bait|She set the table yesterday.|Traps, brambles and roots. Whatever is stuck is already dead, it only takes a moment.|2.0 2.1 2.3 2.7 1.1 2.6|0.0|Everything Here Is Bait; Volley; Spent Brass; Shrapnel; Under Heel|thornqueen 6
Shot at the Moon|It has not forgiven her.|Arrows of starlight that jump between them and call down more of the sky.|3.2 3.3 3.5 3.6 3.7 3.8|3.0|Shot at the Moon; Thunderhead; Arc; Overcharge; Twice Loosed; Stormcrow|orchid 6
wizard
A Map of Burning Country|Here was a town. Here was another.|Fire that spreads from the dead to the living, and then to the furniture.|0.1 0.2 0.5 0.7 0.8 2.2|0.0|Burnt Eyebrows; Meteorology; Wildfire; Slow Roast; One Fire; Everything Burns|lostcity 6
Midnight Atlas|Every page is a winter.|Freeze them, break them, and what breaks off freezes the next.|1.1 1.3 1.4 1.5 1.7 1.8|1.0|Slow Reader; Thin; Shatter; Hoar; The Long Winter; Cold Snap|midnightatlas 6
Three Weathers|Bring a coat. Bring all of them.|Fire, then frost, then lightning. Each makes the next one half again as strong.|0.4 0.5 1.4 1.5 2.3 2.7|0.0|Threefold; White Light; Fourth Colour; Nothing Wasted; The Many; The Sum of It|compassrose 6
The Long Sentence|He has not paused for breath since Tuesday.|Beams through rows of them, while the wards hold.|2.1 3.4 0.6 0.3 3.3 3.8|3.0|All of It at Once; Sustained Reasoning; Refraction; Blinding Pain; Fork in the Thought; Second Sight|inkwarden 6
necromancer
Ossuary|He knows which one is yours.|Bones: a storm of them, a cage of them, a coat of them. The coat makes the storm worse.|0.1 0.3 0.5 0.6 0.7 0.4|0.0|Ossuary; It Only Needs a Spark; Nothing Rests; Something Burst; Slow Work; The Open Wound|bonelace 6
A Company of the Dead|Dismissed, he said, and nobody left.|As many as the ground will give back. The more of them stand, the harder they all hit.|1.0 1.1 1.2 1.6 1.7 1.4|0.0|Mother of Pearl Buttons; Labour; One More Mouth; Drill; Dig; Firstborn; Ancestor's Burden|ledgerlord 6
Bad Neighbour|First the well, then the goat, then you.|Curses on all of them at once, and a plague that is passed on by dying.|2.0 2.2 2.3 2.4 2.6 2.7|0.0|Bad Neighbour; Digested; Slow Work; Plague Father; Contagion; Malediction|waxseal 6
Parade Rest|They still salute. It is the only joint that works.|Four old soldiers instead of forty, each with a name and a trade.|3.0 3.1 3.3 3.4 3.7 3.8|0.0|Parade Rest; Firstborn; Labour; The Alpha; Shared Blood; Forced March|archivist 6
barbarian
Red Mist|There were stairs here, before.|Never stop swinging. Every blow makes the next one quicker.|0.1 0.3 0.4 0.6 0.8 0.2|0.0|Red Mist; Itch; Drive It Home; Follow Through; Both Hands; Grind|pitborn 6
Louder|What? LOUDER.|Shouts. Each one stuns them, heals and makes everything after it hit harder.|1.0 1.3 1.7 1.8 2.0 3.1|0.0|Louder; Overpower; Resonance; Said at Last; Standing Ovation; Holds It All Up; Carry|frostplume 6
The Earth Owes Me|He has come to collect.|Breaks the ground under them, then breaks it again a moment later.|2.0 2.1 2.3 2.5 2.6 2.8|0.0|The Earth Owes Me; Overpower; Groundwork; Buried Things; Carry|glacierheart 6
Drinks First|The rest may have what is left.|Bleeds himself, bleeds them more, and is at his best when nearly dead.|3.1 3.2 3.3 3.5 3.7 3.8|3.0|Drinks First; Palm Reader; The Bloodletter's Share; Racing; The Open Wound; Haemorrhage|whitebear 6
dragoon
Point First|Everything else about the lance is handle.|Thrusts, sweeps and throws, all with the same six feet of iron.|0.1 0.2 0.3 0.5 0.7 0.4|0.0|Point First; The One Weak Place; Spring; Straightened; Pith; The Slow God|cliffporter 2, bellwing 4
Never Lands Twice|You will hear her once.|Always in the air or just landing. Every leap gives the next one back.|1.0 1.2 1.4 1.6 1.7 1.8|0.0|Never Lands Twice; Spring; Falling; Twice Fallen; Again; Wanderlust; Land Hard|heavenfall 6
Wyrm at the Table|It was invited. That is the worst part.|Dragon's blood and dragon's fire. She feeds on what burns.|2.0 2.1 2.3 2.5 2.7 2.8|0.0|Wyrm at the Table; Stoke; Banked Fire; Glazed; Thirst; Wildfire; Glass Heart|bloodwyrm 6
A Forest of Shafts|Mind the trees.|Spears from below, spears from above, and nobody able to move in between.|3.0 3.1 3.3 3.4 3.5 3.8|0.0|A Forest of Shafts; Stamp; Under Heel; Aftershock; Rooted; The Slow God|bellwing 6
totem_master
Grove|He plants them. They look back.|A wood of carved posts that burn, heal, hold and shout. He stands behind it.|0.0 0.2 0.3 0.4 0.6 0.8|2.0|Grove; One More Mouth; Labour; No Leave; Forced March; Shared Blood; Ancestor's Burden|carver 6
Grandfather Is Watching|He says you hold the axe wrong.|The old ones come when called: a wolf, a bear, a whole council of them.|1.0 1.1 1.4 1.7 1.8 1.5|2.0|Grandfather Is Watching; Firstborn; Shared Blood; Drill; Numb; Juggernaut|spiritwing 6
Weather in the Hands|It rains where he points.|Lightning out of a sky he carries with him.|2.1 2.2 2.5 2.6 2.7 2.8|2.0|Weather in the Hands; Rooted; Juggernaut; Aftershock; Sinkhole; Crust; The Slow God|stormantler 6
Half a Step Away|He is in the room. He is not in this room.|Fights from beside the world: strikes, slips out of reach, strikes again.|3.1 3.2 3.4 3.5 3.6 3.8|3.0|Half a Step Away; Never There; Wrong Angle; Second Sight; Again; Refraction|moonfeather 6
death_knight
Grave Frost|He has never once been warm.|Freezes them where they stand and hits what is frozen.|0.1 0.3 0.5 0.6 0.7 0.8|0.0|Grave Frost; Thin; Hoar; Under the Ice; Shatter; Front Rank|hourglass 6
It Walks Behind Him|Do not turn round. It hates that.|Ghouls, a gargoyle, a host. What dies to his shadow gets up again.|1.1 1.2 1.5 1.6 1.7 1.8|3.0|It Walks Behind Him; Dig; Dark Matter; One More Mouth; Forced March; Drill|ribvault 6
No Blood of His Own|He is only borrowing.|Drinks faster than they can bleed him. The closer to death, the worse for them.|2.1 2.4 2.5 2.6 2.7 3.2|2.0|No Blood of His Own; Thirst; Taste for It; The Bloodletter's Share; The Open Wound; Burst Vessel|coffinlid 6
The Sword Is the One Talking|He has learned to nod.|The runeblade casts by itself, as long as he keeps swinging it.|3.2 3.3 3.4 3.6 3.7 3.8|3.0|The Sword Is the One Talking; Drive It Home; Haymaker; Backhand; Overpower|nightvigil 6
arcane_sorcerer
Starved Star|It had been so long since anyone looked.|Arcane light, faster and brighter with every critical blow.|0.1 0.2 0.4 0.5 0.7 0.8|0.0|Starved Star; Vow; Refraction; Second Sight|monocle 6
Everything Falls|Given time.|Comets, moons, a sun. Aim for where they will be, and be somewhere else.|1.0 1.1 1.3 1.5 1.7 1.8|0.0|Everything Falls; Groundwork; Buried Things; Long Division; Vow|planetarium 6
Dinner Plate, Ocean|The plate is you.|Pulls the whole room into one place, then folds the place.|2.1 2.2 2.4 2.5 2.6 2.8|0.0|Dinner Plate, Ocean; Underhand; Long Division; Groundwork; Buried Things; The Vow of Silence|violetshard 6
Join the Dots|It makes a hanged man. It always makes a hanged man.|Draws constellations through the crowd. Whatever is marked by one is struck by the next.|3.1 3.2 3.3 3.5 3.6 3.7|0.0|Join the Dots; Point; Band; Groundwork; Buried Things|starcrescent 2, planetarium 4
carrion_witch
Best Served Late|Say when. No, later.|Rot that ripens. Let it, and it goes through the crowd by itself.|0.1 0.3 0.4 0.5 0.6 0.7|0.0|Best Served Late; Digested; Slow Work; Heartburn; Plague Father; Something Burst|plaguebell 6
Unkindness|That is the word for that many ravens.|A sky full of birds. They bring back pieces.|1.0 1.1 1.3 1.5 1.7 1.8|3.0|Unkindness; One More Mouth; Dark Matter; Forced March; Shared Blood; Ancestor's Burden|crowwife 6
Pins|She has a doll for everyone. Yours is nearly finished.|Seven curses at once. She hardly has to do anything after that.|2.0 2.2 2.3 2.4 2.5 3.7|3.0|Pins; Dark Matter; Nightshade; Drawn Down; Slow Work; Famine|gravelace 6
Tide Table|High water is at a quarter past you.|A moon that comes down every few seconds, and lanterns to see it by.|3.2 3.4 3.5 3.6 3.7 3.8|3.0|Tide Table; Digested; Slow Work; Nightshade; Dark Matter; Splenetic|mothqueen 6
bard
Everyone Knows the Words|They sing along. They cannot not.|Song upon song. Every one that is playing makes all the others better.|0.2 0.5 0.6 0.7 0.8 1.2|0.0|Everyone Knows the Words; Said at Last; The Zealot; Resonance; Standing Ovation; Holds It All Up; Carry|scorebearer 6
Feedback|The front row went first.|Noise in rings and walls. Every third ring rings twice.|1.2 1.3 1.4 1.6 1.7 1.8|0.0|Feedback; Resonance; Dead Air; Expanding Thought; Echo Chamber; Carry|pipeorgan 6
Misdirection|Watch this hand.|Mirror images, smoke and blades. What misses him sets something off.|2.1 2.2 2.3 2.4 2.6 2.8|2.0|Misdirection; Said at Last; Cricked; Wrong Angle; Never There; The Many|ruffmaster 6
House Lights|Good night. You have been a terrible audience.|Everything is saved for the big finish, and the big finish comes round every minute.|3.1 3.2 3.4 3.5 3.6 3.8|3.0|House Lights; Standing Ovation; Encore; Carry; Holds It All Up; White Light|grandfan 6
slime_lord
Puddle|Do not lick it.|The floor is his. Whatever stands on it is dissolving.|0.1 0.2 0.3 0.5 0.7 0.8|0.0|Puddle; Corrode; Heartburn; Slow Work; Splenetic; Cast-Iron|overflow 6
More of Me|They are all called Gerald.|Splits, and splits again. Losing a few is part of it.|1.0 1.1 1.3 1.6 1.7 1.8|0.0|More of Me; One More Mouth; They Die for You; Bursting; Dig; Forced March; Ancestor's Burden|bellglass 6
Room for One More|There is always room for one more.|One very large slime that eats people. The more is missing, the thicker the skin.|2.0 2.1 2.3 2.4 2.7 2.8|0.0|Room for One More; Stamp; Rooted; The Slow God; Thirst; Thick-Skinned|tidecrown 6
The First Soup|Everything came out of it. Everything can go back.|Acid from above, in shapes nobody has named yet, over a wide place.|3.2 3.3 3.4 3.6 3.7 3.8|3.0|The First Soup; Splenetic; Something Burst; Heartburn; Crust; The Slow God|specimen 6
boomerang_knight
It Comes Back|So does she.|Blades that fly out and home. Every eighth hit gives a throw back.|0.1 0.2 0.4 0.5 0.7 0.8|0.0|It Comes Back; Overpower; Itch; Twice Loosed; Volley; Firing Squad|falconer 6
Edge Alignment|Left, right, left. Heads, mostly.|Two blades up close, thrown blades in between. Each sharpens the other.|1.1 1.2 1.4 1.5 1.7 1.8|1.0|Edge Alignment; Both Hands; Drive It Home; White Knuckles; Backhand; Follow Through|peregrine 6
Tailwind|She was here a moment ago.|Runs, and the wind she makes tears the room apart behind her.|2.1 2.2 2.3 2.4 2.5 2.8|0.0|Tailwind; Overpower; Both Hands; Standing Ovation; Carry; Resonance|tealstorm 6
Eight Moons|One of them is a plate.|Rings of steel around her, more each time. Walk into them if you like.|3.0 3.1 3.2 3.4 3.5 3.7|0.0|Eight Moons; Itch; Keep Them Turning; Band; The Orrery; Long Division|mooncrescent 4, tealstorm 2
lancer
Through and Through|In the front, out of the next one.|Lines of light through whole ranks. The first one hit softens the rest.|0.1 0.3 0.5 0.6 0.7 0.8|0.0|Through and Through; Zeal; The Light Comes In; Rose Window; Point|siegetower 6
Shieldwall of One|Hold the line, they said, and went home.|Stands still behind two hundredweight of door. Everything that knocks, dies.|1.0 1.1 1.2 1.3 1.4 1.7|0.0|Shieldwall of One; Turned Aside; Nothing Gets Out; Skin of Nails; Iron Maiden; The Mirror|portcullis 6
The Order Still Rides|Seven went in. Seven are still in there.|A company of dead knights who never heard the war was over.|2.0 2.2 2.3 2.5 2.7 2.8|3.0|The Order Still Rides; Banner; Oathbound; One More Mouth; Drill|cathedralwall 6
Noon|There is nowhere to stand but in it.|Sunlight thrown like spears, best at full life.|3.1 3.2 3.4 3.5 3.6 3.8|3.0|Noon; White Heat; Descent; Fallen Soft; Rose Window; The Light Comes In|whitegate 6
dragon_knight
Pilot Flame|It has been lit since before the church.|Breath, spit and rivers of fire. All of it burns, and burning spreads.|0.1 0.2 0.4 0.5 0.6 0.7|0.0|Pilot Flame; Banked Fire; Wildfire; Everything Burns; Slow Roast; Backdraft|emberscale 6
Hide|Someone broke a very good sword on him once.|Scales over scales. The armour is what does the damage.|1.1 1.2 1.3 1.4 1.5 1.6|1.0|Hide; Kiln; Nothing Gets Out; Come Closer; Iron Maiden; The Mirror|scalesmith 6
Clutch|She counts them every night.|Small drakes, a big drake, and one who should not have been woken.|2.0 2.1 2.3 2.5 2.6 2.7|0.0|Clutch; One More Mouth; Banked Fire; Forced March; Shared Blood; Stoke|dragonqueen 6
Something Older|It remembers what it was before it was a knight.|Lives in the dragon's body as long as it can, and then a little longer.|3.1 3.2 3.4 3.5 3.6 3.7|3.0|Something Older; Encore; Glazed; Refraction; Stoke; Litany|wyrmpriest 6
gunner
Full Magazine|Count them. She does.|Stand still, hold the trigger, and let the brass pile up.|0.1 0.3 0.4 0.5 0.6 0.7|0.0|Full Magazine; Firing Squad; Barbed; Volley; Never Empty; Spent Brass|powdermaster 6
Shorter Fuse|She cut it by eye.|Grenades, rockets, one small nuclear matter. Everything goes off twice.|1.0 1.3 1.4 1.5 1.7 1.8|3.0|Shorter Fuse; Firing Squad; Barbed; Never Empty; Weightless; Shrapnel|bellowspack 6
Spare Parts|Some of them are from people.|Turrets, drones, a machine with legs. When one breaks, it breaks loudly.|2.0 2.1 2.3 2.5 2.6 2.8|0.0|Spare Parts; One More Mouth; Forced March; Nothing Rests; Bursting; Drill|brassboiler 6
Danger Close|That is the idea.|Rails and beams at arm's length, and a finish that can be seen from the coast.|3.3 3.4 3.5 3.7 3.8 0.8|3.0|Danger Close; Thunderhead; Turns with It; Overcharge; Weightless; Point-Blank; The Storm Vessel|redbattery 6
monk
A Hundred and One|Nobody ever feels the last one.|Fists, faster than counting. Every twelfth hit brings another blow by itself.|0.1 0.3 0.4 0.5 0.7 0.8|0.0|A Hundred and One; Reflex; Drive It Home; Straightened; Itch; Fed|mendicant 6
Quiet|He has not raised his voice in eleven years.|Bells, mantras and calm. Untouched, he does twice the work.|1.1 1.2 1.4 1.5 1.6 1.7|1.0|Quiet; White Heat; Tempered; Glass Saint; Descent; Zeal|sunscroll 6
Tiger, Tiger|The dragon was out.|Leaps in burning, leaves burning. Both beasts at once.|2.1 2.2 2.3 2.5 2.6 2.8|2.0|Tiger, Tiger; Banked Fire; Spring; Again; Stoke; Wildfire|goldenlotus 6
Seven Doors|He has opened six.|Fills his chakras, opens them all, and does it again before they shut.|3.1 3.3 3.5 3.6 3.7 3.8|3.0|Seven Doors; Encore; Resonance; Straightened; Holds It All Up; White Heat|temple 6
rogue
Between the Third and Fourth|Ribs. She means ribs.|One stab for each of them, before they know. The fresh ones die best.|0.1 0.2 0.3 0.5 0.7 0.8|0.0|Between the Third and Fourth; Where It Is Soft; From Behind; Dark Matter; The One Weak Place; Last Rites|nightblade 6
Nobody Did It|Nobody saw nobody.|Steps through shadows. Whatever swings at her finds somebody else there.|1.0 1.2 1.4 1.5 1.7 1.8|0.0|Nobody Did It; Dark Matter; The One Behind You; Again; Never There; Spring|ashcoat 6
Drawer of Knives|Third drawer. Mind your fingers.|Knives by the dozen, and each good hit throws more.|2.1 2.2 2.3 2.4 2.6 2.7|2.0|Drawer of Knives; Where It Is Soft; The One Weak Place; Slipstream; On the Move; The Quick and the Dead|bladewing 6
Arterial Script|She signs everything.|Opens every vein in the room and lets them write.|3.1 3.2 3.3 3.6 3.7 3.8|3.0|Arterial Script; Haemorrhage; Taste for It; Burst Vessel; The Bloodletter's Share|rustfang 6
ninja
One Breath|In. The rest is somebody else's.|One draw, one cut, one breath. Critical blows give the next one back.|0.2 0.3 0.4 0.5 0.7 0.8|0.0|One Breath; The One Weak Place; Slipstream; Reflex; Straightened; Cricked|crescent 6
Nine Selves|Eight of them are lying.|Shadows that cut when he is missed. He is always missed.|1.0 1.2 1.4 1.6 1.7 1.8|0.0|Nine Selves; Never There; The One Weak Place; Wrong Angle; The One Behind You; Dark Matter|shadow 6
Full Sleeves|They do not even jingle.|Stars, darts, kunai, one very big star. Poison on some of them. On most of them.|2.2 2.3 2.4 2.6 2.7 2.8|2.0|Full Sleeves; On the Move; The One Weak Place; Slipstream; The Quick and the Dead; Nightshade|mossghost 6
Weather Report|Fire, then thunder, then nobody.|Arrives as lightning and leaves as fire. Never in the same place for a whole second.|3.1 3.2 3.3 3.4 3.6 3.8|3.0|Weather Report; Spring; The One Weak Place; Slipstream; Falling; Again; Twice Fallen|hornedmoon 6
vampire
Red Communion|This is their blood, which was given for him.|Rivers of it. He pays with his own and takes it back with interest.|0.1 0.2 0.3 0.5 0.6 0.7|0.0|Vintage; Thirst; Taste for It; The Open Wound; Burst Vessel; Haemorrhage|bloodglass 6
The Night Court|All rise. No, all of you.|Bats, thralls and a darkness with teeth. He watches, mostly.|1.0 1.3 1.4 1.6 1.7 1.8|2.0|The Guest Is Already Inside; One More Mouth; Dark Matter; Shared Blood; Scream; Drill|batlord 6
The Long Duel|He has been winning it since 1409.|Rapier work. Whatever misses him is answered.|2.1 2.2 2.3 2.4 2.6 2.7|2.0|Good Manners; Thirst; Taste for It; Wrong Angle; Straightened; Palm Reader|roseduke 6
What Waits|Under the coat there is less and less of him.|The horror, as often and as long as it can be let out.|3.0 3.2 3.3 3.5 3.6 3.8|2.0|What Waits; Thirst; Taste for It; The Open Wound; Racing; Litany|firstcommunion 6
`;
export const BUILDS = {}, BUILDS_OF = {}; let cls = '', n = 0;
for (const l of T.trim().split('\n')) {
  if (!l.includes('|')) { cls = l.trim(); n = 0; BUILDS_OF[cls] = []; continue; } const [name, said, how, ids, basic, goals, suits] = l.split('|'), of = (s) => `${cls}.${s}`;
  const b = { id: `${cls}.b${n++}`, cls, name, said, how, ids: ids.trim().split(/\s+/).map(of), basic: of(basic.trim()), goals: goals.split(';').map((s) => s.trim()), suits: {} }; for (const s of suits.split(',')) { const [a, k] = s.trim().split(' '); b.suits[`${cls}_${a}`] = +k; } BUILDS[b.id] = b; BUILDS_OF[cls].push(b);
}
