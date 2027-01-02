# Light and colour

**The rule in a line:** most of the picture is deep and cold, one light idea rules a place, and what matters is lit by something you can point at.

## The palette of the whole game

| Role | Colours | Share |
|---|---|---|
| Night | blue-black, slate, cold moon | 60% |
| Stone and cloth | grey-brown, bone, tarnish, oxblood, rotted green | 25% |
| Fire | candle gold, forge orange | 10% |
| Blood | `#6b0a08` thin, nearly black when deep, wet highlights | always somewhere |
| Magic | the hue of the class that casts | only while it happens |

**Pure white and pure black are not paint.** In the finished picture the darkest tenth keeps its colour, the brightest hundredth may bloom. Nothing flat and saturated larger than a hand, except blood, fire and magic.

## Lamps

Colour (linear r g b), strength `p`, reach `r` in metres. These are the only families; a new one needs a new reason. Flicker is each lamp's own.

| Name | Colour | p | r | Means |
|---|---|---|---|---|
| FIRE | 1 .42 .12 | 26 to 36 | 9 to 11 | people were here; safe-ish |
| CANDLE | 1 .52 .20 | 6 to 18 | 4 to 8 | somebody is still praying |
| lamp post | 1 .60 .24 | 24 | 9.5 | the road |
| GOLD | 1 .74 .25 | 14 to 22 | 8 | a gift: shrine, relic |
| RED | 1 .10 .05 | 16 to 44 | 8 to 14 | wrong: danger, the guardian, the way out of it |
| EMBER | 1 .26 .04 | 14 to 26 | 6.5 to 8 | heat |
| TEAL | .10 .95 .72 | 13 to 20 | 6.5 to 8 | the dead who are awake |
| VIOLET | .62 .18 1 | 14 | 7 | the thing that dreams |
| ICE | .32 .66 1 | 12 to 18 | 6.5 to 8 | cold that watches |
| GREEN | .45 1 .18 | 12 | 6 | poison, brew |
| waypoint | .20 .55 1 | 26 | 9 | the way home |

Up to four lamps light a spot; a fifth is not seen. In a hall one lamp every 5 to 7 m along the way, dark between; in the open one every 12 to 18 m. **What glows lights its surroundings**: every glow has a lamp beside it, or it is a sticker.

## A place's light idea

One sentence before any number. Then a mood in `src/world/moods.js`:

| Place | The idea | moon | sky / ground | exp | far |
|---|---|---|---|---|---|
| temple | moonlight falls in through the broken roof; candles hold the rooms; red glass where it is wrong | `#b7c8ff` 2.3 | `#56679a` / `#3a241c` | 1.45 | 29 |
| gallows | storm light on wet leaves; the only warm thing is a lamp, and it is not for you | `#c3d2ea` 3.6 | `#5d7288` / `#2a231a` | 1.75 | 27 |
| orchard | the last hour of a rotten summer | `#ffb070` 4.9 | `#6c6f86` / `#3a2c1c` | 1.9 | 30 |
| barrow | a wedding nobody came to, under a grey-green moon; warm light only at the laid table | `#bfe0c8` 4.4 | `#66806f` / `#2c3222` | 1.6 | 30 |
| wilds | the last low moon over dead straw: long amber light, blue shadows, and every lamp stands beside something that went wrong | `#ffe2a2` 4.9 | `#7a80a8` / `#463a2c` | 1.6 | 34 |
| crowfield | a harvest moon low behind the corn, light the colour of straw, slate shadows in every furrow; blood dark on pale stubble (`blood`, `bloodK`), black coats lifted (`lift`) | `#ffb488` 4.7 | `#9a9698` / `#4a4044` | 1.6 | 34 |
| charnel | dust, tallow and bone: brown dark with small warm lights | `#d8ceb8` 1.9 | `#665c50` / `#2c2016` | 1.5 | 27 |
| catacombs | corpse light: green flames on wet stone | `#8fd8c8` 1.7 | `#2f5a56` / `#1a1a12` | 1.85 | 26 |
| necropolis | a moon much too near: hard silver, long shadows | `#cfe0ff` 3.8 | `#5670b4` / `#222838` | 1.42 | 30 |
| cathedral | red and violet glass on white marble, gold leaf on all of it | `#ffd9b0` 2.0 | `#6a4a78` / `#3a2018` | 1.35 | 30 |
| hollow (town) | the one warm place: a cold blue dusk that stops at every window | `#a9c4ff` 2.7 | `#566bac` / `#3a2c22` | 1.5 | 34 |
| fungal | light that grows | `#7fe8d8` 1.5 | `#2a5f74` / `#33183a` | 1.55 | 26 |
| express | a cold clear night torn open at 24 metres a second; everything warm is behind glass | `#c2d2f4` 3.2 | `#5c6d90` / `#3a2c20` | 1.4 | 34 |
| forge | lit from below by the work | `#8fa6e8` 2.6 | `#4a5a8a` / `#7a2608` | 1.58 | 27 |
| frozen | no smell, no sound, and every colour gone to blue | `#d6ecff` 2.7 | `#5a86b8` / `#263648` | 1.15 | 28 |

They look like this: [`../look/lands_portrait.jpg`](../look/lands_portrait.jpg). **A new place must be told from all of them at a glance**: another main hue, or another direction of light, or another contrast. Two of the three.

Bounds that held so far: `moonK` 1.5 to 4.9, `hemi` 1.3 to 2.6, `exp` 1.15 to 1.6 (up to 2.05 in the darkest places, see below), `far` 26 to 34, `thick` .07 to .15, `sat` 1.0 to 1.22, `con` 1.08 to 1.12; `fog` is a very dark version of the place's hue (no channel over .11), `low` (the mist on the floor) is coloured by its blood; `tint` warms the lights, `shade` cools the shadows (or the reverse, on purpose).

**The house's own grade lies over every mood** (`GRADE` in `src/render/post.js`, the same for both renderers; 29 December 2026, after the owner's "washed out, especially the characters", "bright on bright"): `glow` .155, how much of the bloom is laid over the picture (was .34); `haze` .35, the share of a lamp's light that hangs in the air before it (was 1); `exp` .86, times the mood's exposure; `con` +.12, on top of the mood's contrast; `lift`, a breath of night sky on whatever lives. Write a mood as before; what the eye sees is `exp` x .86.

- **What washed the heroes out was air, not paint.** Glow and lamp haze are added on top of everything, so black turns grey, and the exposure then lifts the grey. Beside a shrine the darkest twentieth of the Wizard stood at .28; it stands at .09 now. If somebody looks pale, look first at what glows near them.
- **Too dark is not the cure either.** Where the middle of the picture (the floor, half of all dots darker) falls under about .10 in lightness, a phone in daylight shows black. Twelve places have more `exp` for that reason: gallows, orchard, catacombs, motte, necropolis, forge, barracks, bellfounders_yard, stiltwick, altar_beneath, trial_glades, mire_mother_hunt.
- **The hall and the bag** have a light of their own (`MOOD` and the first lamp of `SET` in `src/world/chamber.js`): the room is dark, the hero is lit.

## The thirteen lands, built and to come

| Land (levels) | Its colour | Sky | The light only it has |
|---|---|---|---|
| **The Hollow Vale** (1 to 9) | `#d9a441` | black pines, wet slate, lantern gold; always an hour after sunset | candlelight that dies when you step out of it; stained glass throwing pools of colour on wet stone |
| **The Dark Forest** (9 to 17) | `#6fa35a` | trees too tall to see the tops of; green dusk at noon, fog that moves against the wind | shafts of moon, fireflies, fungus that dims when something large walks by |
| **The Drowned Fen** (16 to 24) | `#7f9c55` | flat brown water to every horizon, plague smoke, yellow stars | marsh gas in green and blue, reflections half a second late, lanterns under the water |
| **The Sea of Sand** (23 to 32) | `#e0a23c` | white noon, violet storms, a night so clear that the stars look back | heat shimmer, knife-edged shadows, mirrors that throw sunbeams through black tombs |
| **The Pirate Seas** (31 to 39) | `#4fa3b8` | black water, red sails, green lightning, a moon with a bite out of it | glowing wakes, strings of ship's lanterns, cannon flash on wet timber |
| **The Burning Deep** (38 to 47) | `#e8622c` | no sky: a mile of rock, then a sea of fire | lava from below, swinging lamps on carts, crystals that split a torch into colours |
| **The Frozen Peaks** (46 to 55) | `#9cc6e6` | blue ice, aurora, avalanche thunder | aurora washing over snow, ice that glows from within where blood lands on it |
| **The Red Marches** (54 to 62) | `#c4483c` | trenches, burnt poppies, gibbets on the skyline, smoke in layers | guns flashing on the horizon, burning banners, searchlights |
| **City State Phobos** (61 to 70) | `#b08fd0` | a black city stacked against a castle, rain in the gutters | bright sigils on wet cobbles, sweeping curfew lanterns, violet fire on the Rise |
| **The Shattered Sky** (69 to 78) | `#f0d890` | islands in a gold evening, a white city that has stopped answering | rays through broken temples, lightning inside the cloud you stand on |
| **The Infernal Dominion** (77 to 88) | `#ff4a22` | a red wound a hundred miles across, a tide that is not water | everything lit from below; shadows that fall towards the light |
| **Castle Velscour** (87 to 100) | `#ff2a3a` | a hundred floors, the last above the weather | each wing its own: forge orange, library green, drowned blue, mirror silver, red eclipse |
| **The Eternal Breach** (100 on) | `#a45cff` | a broken world adrift in violet nothing | black holes that bend the picture, violet edges on everything |

Inside a land the places differ by contrast, direction and one second colour; the land's own colour is in all of them (the glow on the horizon, the mist, the lamps of its people).

## Rules

1. The moon comes from behind-left (`dir` x and z negative) and casts the long shadows towards us; the town alone is lit from the other side.
2. Warm things small and near, cold things big and far. Reverse it only where the place is hell.
3. The hero is lit from behind by the place (`rim`). Since 2 January 2027 whoever lives has besides that a key light from the eye's side (`POP`, [`research/readability.md`](../research/readability.md)): it multiplies the light that is there, strongest at head and shoulders, nothing on what is pale already. No lamp stands in the scene for it, and nothing lifeless gets it.
4. Flash with restraint: walls for a tenth of a second; never the whole picture white; never more than three flashes a second.
5. The way out and the gift are lit; a trap may be lit too.
6. Change the light once in an area: before the guardian it gets darker and redder.

## Checks

`node tools/review/survey.js /tmp/s <id> 390x844`, and the **squint test** on the picture shrunk to 100 pixels: hero, danger and way out are still there; you can still say which land it is. Look at it at `q=low` as well: the idea must survive without shafts and mist. `perf.js` if lamps were added.
