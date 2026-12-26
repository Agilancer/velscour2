# Level textures: floors, wall faces, the skin of the world

**The rule in a line:** big shapes first, then cracks, then dirt; painted flat and even, because our lamps do the lighting; and nobody ever sees the tile.

## Numbers

| | Value |
|---|---|
| Size | 1024 x 1024, seamless both ways, two files of WebP: `<name>_c.webp` (colour, height in alpha) and `<name>_n.webp` (normal x and y, roughness, occlusion), .5 to .95 MB each |
| Metres across one tile | 2.4 to 4 m for floors, 6 for cliffs, 1 for flesh. A hand is a hand: a paving stone 40 to 70 cm, a plank 18 to 25 cm, a cobble 12 to 18 cm |
| Colour | middle lightness .18 to .40, no black, no white; saturation under .35 (flesh, moss and lava excepted) |
| Light in the picture | **none.** No shadows with a direction, no gloss painted in, no darker corners |
| Two at once | every floor is shown at two scales laid over each other, turned; and three grounds are mixed: main, earth, inlay |

## The surfaces there are

Name, metres across, relief, roughness, as in `tools/meshy/grounds.py`:

| Ground | m | relief | rough | Is for |
|---|---|---|---|---|
| `flags` worn limestone slabs | 4 | 1.0 | .74 | temples, vaults |
| `mosaic` black, red, bone, gold lines | 3 | .5 | .42 | the holy middle of a room |
| `marble` black and white checker | 4 | .4 | .28 | cathedrals, palaces |
| `graves` sunk slabs in dead grass | 4 | 1.0 | .86 | churchyards |
| `cobble` round stones, moss | 2.6 | 1.2 | .62 | roads, towns |
| `dirt` earth, rubble, bone splinters | 3 | 1.1 | .92 | under everything broken |
| `grass` autumn grass, mud | 3 | .8 | .94 | fields |
| `leaves` wet leaves, roots | 3 | 1.1 | .80 | woods |
| `mud` black mud, puddles | 3 | 1.0 | .40 | bogs, trenches |
| `mycelium` white threads on black soil | 2.6 | 1.0 | .66 | caves that live |
| `bones` long bones set in mortar | 2 | 1.3 | .60 | catacombs |
| `planks` weathered oak | 2.4 | .8 | .74 | floors, decks, cars |
| `basalt` hexagons with glowing cracks | 3 | 1.2 | .78 | fire country |
| `iron` riveted plates, rust, drains | 3.2 | .7 | .46 | works, ships, trains |
| `snow`, `ice` | 3.4, 4 | .8, .5 | .62, .16 | the Peaks |
| `sand` ripples, broken tiles | 3.4 | .8 | .90 | the desert |
| `flesh` | 1 | 1.0 | .34 | where the world is meat |
| `ashlar` (wall) courses of stone | 4 | 1.0 | .82 | foundations, parapets |
| `cliff` (wall) raw rock | 6 | 1.6 | .72 | rock edges |

**Before painting a new one, try to mix**: a land takes three of these (`floors: [main, earth, inlay]`), `scale`, `bright` and its mood changes them more than one thinks.

Wanted for the lands to come, in this order: root and bark floor (Dark Forest), rotten boardwalk with water (Fen), drowned brick, ochre pavement and black glass (Sand), tarred deck and wet coral rock (Seas), trench duckboard (Marches), black wet setts with gutters (Phobos), cloud-white cracked marble with brass (Sky), living brick and scab (Hell), black dressed stone with red inlay (Castle).

## How the three lie

- **Main** carries the land. **Earth** comes where feet do not go and where it is broken: `earth(room, x, z, noise, distance)` 0 to 1; more near edges, in open rooms, never a straight border. **Inlay** says what matters: the way, the middle of a hall, the place of the guardian.
- An inlay follows the *shape of the room* (a runner down the nave, a circle under the font), its rim eaten by noise.
- Puddles (`wet` in the mood) lie in the low places and mirror the lamps: that is where a floor becomes beautiful.
- The foot of every wall is darker by a third within 1.5 m.

## How a new one is made

```bash
# 1 one entry in G in tools/meshy/grounds.py: ('what it is: stuff, size of its parts, age, dirt.' + FLAT, metres, relief, roughness)
. tools/meshy/env.sh; $PY tools/meshy/grounds.py paint      # paints only what is not in the ledger; about 9 credits each
$PY tools/meshy/grounds.py make                             # even light, seams, height, normal, roughness, occlusion
# 2 name it in the kit: floors: ['main', 'earth', 'inlay'], scale: [m, m, m]
node tools/review/survey.js /tmp/s <area id> 390x844         # near, usual, far
```
The words that must stand in every prompt are `FLAT` (floors) or `FACE` (walls): seen exactly from above or in front, no perspective, edge to edge, soft shadowless light, no border, no text, realistic, grimdark, muted. Say the size and the age of the parts; one kind of dirt; never a mood, never a name.

## Right and wrong

| Right | Wrong |
|---|---|
| Slabs of five sizes, a few cracked, two missing | A grid of equal squares |
| One stain in a tile, or none | A big skull or a red pool in the picture: the eye counts it eight times in one room |
| Joints 1 to 2 cm, dark but not black | Black lines that flicker at game distance |
| Height that follows the stones | Height that follows the colour of a stain |
| Blood comes from the blood map | Blood painted into the floor |

## Checklist

- [ ] The tile test: `survey.js` at zoom 1.5: nobody can point at where it repeats
- [ ] Parts are the right size beside a boot
- [ ] Under a lamp the relief turns the right way (light from the left, bright on the left)
- [ ] With blood on it, wet, both can be read
- [ ] The hero stands out from it in the dark and in the light (the squint test)
- [ ] Not lighter than the walls behind, unless it is snow
