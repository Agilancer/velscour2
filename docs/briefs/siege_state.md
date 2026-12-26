# Thornwick Motte: where it stands

Kept by whoever works on the first siege (the brief is [`siege.md`](siege.md), and it is still binding in full). **It can be played from the bell to the dawn, on auto-play and by hand, and it is a stop on the road: after the Skull-Lined Catacombs, before the Moonlit Necropolis.** Address for a look: `?go&class=paladin&lvl=20&area=hollow_bastion`.

**Credits spent: 0** of the 110 allowed. Nothing was bought: every body is one of older lands in another coat, everything else is made by code. **No critic has seen any of it: rule 1 is open for the castle, the company and the Marshal.**

## What is in the tree
| File | What it is |
|---|---|
| `src/world/siege.js` | the castle in numbers: `laySiege(seed)`, `rise(u, v)`, `put`/`back` between the castle's frame and the world, `open(nav, breach, on)` |
| `src/world/ramparts.js` | the castle to look at: walls, towers, gate, grille, ram, ladders, trebuchets, burnt village, sky, hills, ground; `plug` is the piece of wall that falls |
| `src/world/host.js` | the army: near men (160 low, 300 mid, 420 high) from real skeletons baked into a picture, only those in sight are sent; behind them 520 to 1,150 simpler ones |
| `src/live/siege.js` | the night: class `Siege`, assaults, gate, people, seals, Marshal, dawn, where the eye goes (`look`, `shot`), whom auto-play goes for (`errand`, `call`) |
| `src/live/company.js` | who wears what, what they carry (`SHOP`), and who is fetched when (`NEEDS`, `called`) |
| `src/data/siegefoes.js`, `src/game/siegedeeds.js` | numbers and movements; the blows |
| `tools/tests/siege.mjs` | 200 castles: the same twice, all within reach, no way out but the gateway; the company's movements and strikes belong to nobody else |
| `tools/tests/night.js` | plays a whole night on auto-play without help, says what happened, takes pictures; its head says how |

Hooks elsewhere are one line each: `game.js` (`load`, `errand`, `preyOf`, `update`, zoom, the portal 14 s after the guardian so that the dawn is seen), `hero.js`, `unit.js`, `vigil.js`, `strikes.js`, `foes.js`, `places.js`, `moods.js`, `audio.js`, `score.js`, `post.js` (`uAir`: less haze before the sky), `stage.js` (`yard`: the blood stays where it was spilt while the eye wanders), `rails.js` and `build.js` (one picture book for train and castle; a picture the floor has already fetched is not fetched again).

## The design

### The frame
The castle has its own axes, turned an eighth: `u` to the right of the screen, `v` towards the player, the gate at `u = v = 0`. World: `x = 36 + (u + v)/√2`, `z = 36 + (v - u)/√2`; a mesh built in the frame gets `rotation.y = π/4` and `position (36, 0, 36)`. Why: an upright phone shows only some 9 m of width and 19 m of depth (reckoned, at zoom 1.25). A gate in a wall along x or z would send the army out of the side of that picture. Turned, it comes straight down the middle.

| Thing | Where, in metres |
|---|---|
| Yard | u ±16.6, v 0.55 to 25.6 |
| Far wall | 2.6 thick (v 0 to -2.6), walk at 4.3, parapet to about 5.9 on the outer edge |
| Gateway | u ±2.05 between two drum towers (u ±4.75, v -1.1, radius 2.65); portcullis at v -1.25 |
| Corner towers | u ±17.4, v -0.9, radius 3.5; one has fallen (`fallen`) |
| Second breach | u ±9.2 to 11.2, half width 1.9; cells listed in `breach.cells`, shut at first |
| Road for real foes | funnel from the gate to v -25; ground falls from v -6.5 to -6.4 m at about v -20 on the road |
| The hero comes in | by a stair out of the ground at the near corner (a sally port with an iron lid that falls shut behind him), not by a door in the near wall, which would stand in front of the eye |
| Chapel | `house_chapel` at scale .8, near corner, u ±10.4, v 19.4; door spot u ±3.6, v 21.2 |
| Spots | `post` 5 m inside the gate, `door`, `well`, `gate`, `hole`, `out`, `end`, `hatch` |

`m` (±1, by seed) mirrors the furniture, chapel and breach. By seed also: the fallen tower, the order of the assaults, `weather` (mist, rain, first snow), stall, crates. From the first game (`thornwick` in `/home/user/agilancer/velscour/src/data/castles.js`): the harvest fair, stalls, sheaves, "something has been walking the fields at night, the scarecrows have moved". Side walls should step down from 4.3 m at the far end to about 1.2 at the near one; the near wall stays under 1.1 m.

**The gate must not have a roof.** A gatehouse 7 m high hides the 6 m of ground behind it, which is where the ram stands (reckoned at 50 degrees). So: two towers, one heavy beam between them with the pulleys, an iron grille one sees through, the two oak leaves hanging open inside it. `t_portcullis` and `house_gatehouse` are closed boxes and do not serve; build the gate in the joiner's shop.

### The gate
Strength 100. Above 40 it is iron: one sees and strikes through the bars, nobody passes. At 40 the iron is torn out and the villagers slam the oak shut; at 0 it bursts and the way is open. In a breath the villagers mend. It has no roof on purpose: a roof hides the ground on which the ram stands.

### The night, step by step (as designed; what differs in the game is said below)
0. **Bell** (about 10 s): lid falls shut, bell, the army comes up over the edge, the camera sinks and rises again, faces at the chapel windows.
1. **Seven assaults of eight**, 25 to 45 s, with 5 to 8 s of breath in which villagers carry bread, mend, ring. The order is rolled in `laySiege` (`TIMES` says how early and late each may come).
   - `ram`: wolf-headed ram under a roof of shields, six pushers; a blow every 4 s takes 12 from the gate. Kill the pushers through the bars. Tell: the ram is drawn back and the dust falls from the beam.
   - `ladders`: three or four against the wall, one climber each 2.5 s. The hero runs under one, leaps up to the walk (`u.y`, as `Train.leap` does), throws it over with all on it, leaps down.
   - `breach`: two sappers with kegs at the foot of the wall; 8 s of fuse; then a piece of wall falls inwards (told circle) and stays open the rest of the night: `open(nav, breach, true)`.
   - `stones`: the trebuchets in the field swing for all to see; burning dead come over in a high curve onto told circles; every third one gets up.
   - `well`: the rope of the well begins to turn; six climb out one after the other, behind the hero.
   - `priest`: he walks in, kneels, and everybody killed in the yard so far (keep a list of places) stands up at once, eight at a time. They lie down again when he dies.
   - `charge`: the drums stop, the gate is torn open, four dead riders come through one after the other in told lanes and turn at the chapel.
   - `quiet`: every torch in the field goes out, no music. One pale figure walks up the road and knocks three times. The gate opens. She walks to the chapel and does not fight; everybody near her is slow. Each wound sets her somewhere else, nearer the door. If she knocks there, nine people go with her.
2. **The last darkness**: the Marshal. 3. **Dawn**: `die` clip for the whole army from the gate outwards, light from -v low and gold through the gateway, chapel door opens, villagers come out, the bell, "Eighty-one people saw the morning", chest, portal.

**Souls**: 100. A foe at the chapel door takes one about every 1.5 to 2 s. About a third of the foot soldiers go for the door and not for the hero. Nothing is ever lost for good; fewer souls, a poorer chest and another last line. **On the screen**: the number beside a strip of sky that goes from black over red to gold, the gate as a sculpted bar under it, drawn in `Siege.draw` on the HUD's canvas.

**Three touch deeds**, each also a seal at the edge for the thumb: portcullis (falls, crushes what is under it, once a minute), cauldron on the beam (pitch, then fire, on v -2 to -7; two a night), villagers (tap: mend 25, or throw stones at the crowd under the wall).

**Auto-play**: go to the worst place first. Order: a foe at the chapel door, a ladder that stands, a sapper, the priest, the ram, then the post. Some slack in the choice, or he runs to and fro. Never beyond the gate.

**What differs:** the priest walks in through the shut gate. Nothing reaches the Quiet One until the gate opens to her. On a slow line the breath lasts until the bodies of the next assault are there (`mustered`). The villagers come while the bell already rings.

The company itself: [`BESTIARY.md`](../BESTIARY.md), "Thornwick Motte".

### The guardian: the Split-Plate Marshal
Armour split from crown to hip, something else standing inside it. 2,400 life, 27 a blow, under most of his neighbours, because he comes after seven assaults, `boss: 1, heavy: 9`, like his neighbours in `data/brood.js`. He walks through the broken gate; a banner of flame goes out behind him.
1. **He gives orders** (life 100 to 66%): *volley* (arm up, then down: a grid of told circles from beyond the wall, one row left free), *ram* (he strikes the ground twice: a told lane from the nearest wall, the ram's head comes through it), sweeping blow. Tell: the arm points at where it will come from.
2. **He plants the banner** (66 to 33%): the dead stand up again round it until it is thrown down (it has life of its own; auto-play goes for it first). *Close*: the two halves of the plate shut on whoever stands before him. Tell: they open wide and light falls out for .9 s.
3. **The plate falls off** (under 33%): what stood inside comes out, thin, quick, much too long; leaps from half to half of the empty armour, which stands and still strikes where he left it. Tell: the armour's visor turns first.

Then dawn. He wears `death_knight_coffinlid` at twice its size, cut in two by the shader (`sunder`), with a `night_wraith` inside; a model of his own is on the wish list.

## What was measured (26 December 2026)
Auto-play from the bell to the dawn, hero 20 against foes 20, nobody helping, 0 errors in every run. A night takes five to seven minutes.

| Class, seed | Night | People left | Fell | Fell with the Marshal at 2,400 life, 27 a blow (as he is now) |
|---|---|---|---|---|
| Paladin 5 | 384 s | 97 | 1 | 1 (441 s, 77 people) |
| Ranger 6 | 462 s | 99 | 3 | 5 (450 s, 97 people) |
| Wizard 8 | 420 s | 97 | 3 | 1 (378 s, 97 people) |

Nearly all falls are in the guardian's fight. Making him lighter (from 2,750 and 29) did not show in three nights: seven falls before, seven after. Before the last merge the Barbarian, the Necromancer and the Monk reached the dawn too (0, 0 and 0 falls). Whoever falls gets up by himself and the night goes on.

Triangles and draws of single pictures: low at 844x390 370 to 620 thousand and 32 to 148 draws; mid at the two phone sizes 200 to 800 thousand and 40 to 219; high at 1280x720 0.56 to 1.08 million and 41 to 177. The brief allows 1.2 million and 350 at low with the army in sight. `perf.js` after 45 s of night: low 406 thousand, 102 draws, 162 MB of textures; mid 474 thousand, 107 draws; high 798 thousand, 209 draws. Script: about 1 ms for a step in the middle, 10 to 16 at the 95th percentile.

## Not good yet, and not checked
- **The Marshal is hard on whoever fights from afar:** see the falls above; the fight can take over two minutes. More than three nights are needed before turning his numbers again.
- A whole night with pictures does not fit into 150 seconds of `night.js` on a busy machine; endings were photographed in nights that begin with the Marshal.
- **No critics' round** on the castle, the company or the Marshal.
- **Nobody has listened** to it; the sounds were only checked for errors.
- **No real phone.** The frame rate is unknown; the numbers above come from a machine without a graphics card.
- **Fetching on low:** 46.5 MB before the first step where `perf.js` allows 45. `perf.js budget=1` fails on that one line.
- By hand only the three seals and walking were tried, at three sizes, by a script. Nobody has played a whole night by hand.
- The stones' assault is seldom seen at its best: at the gate the eye looks down the road and the bodies fly in from above the picture.
- Bodies are borrowed: the rider's steed is a stag in a dead coat, what climbs is the root crawler. In the crowd it holds, close up it shows.
- The great battle is outside: with the grille down much of the fight is seen through bars, and in landscape its far end lies under the strip of the night.
- With 844x390 the hero stands close above the round button when he holds the gate.

## Wish list (nothing ordered)
Worded for `tools/meshy/meshy.py`, one at a time, three critics each:
1. **The Marshal** (44 to 47 credits): "full plate armour of a giant medieval marshal, split open from crown to hip along a ragged seam, hollow and dark inside, the two halves held by torn straps, soot-black steel with rust at the edges, tattered burnt surcoat, A-pose, empty hands".
2. **The steed** (27): "dead warhorse, skin drawn tight over ribs, torn caparison of faded red cloth, broken barding on neck and chest, standing, legs apart".
3. **What climbs** (29): "drowned man grown too long, four thin arms, pond weed and mud, swollen pale skin, no eyes, wide jaw, A-pose".
