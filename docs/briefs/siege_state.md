# Thornwick Motte: where it stands

Kept by whoever builds the first siege (the brief is [`siege.md`](siege.md), and it is still binding in full). **It cannot be played. It was stopped at its beginning, by order, after the reading, the design and the layout.** Nothing in the game knows of it: no hook in `game.js`, `places.js`, `moods.js`, `kits.js` or anywhere else. No picture of it has ever been taken. What is marked "reckoned" below was worked out on paper and has not been seen.

**Credits spent: 0** of the 110 allowed. No task was started, so the ledger has nothing of this place.

## What is in the tree (used by nothing yet)
| File | What it is | State |
|---|---|---|
| `src/world/siege.js` | `laySiege(seed, plan)`: the whole castle in numbers, the same shape as `layTrain` gives; `rise(u, v)` the lie of the land; `put`/`back` between the castle's frame and the world; `open(nav, breach, on)` opens or shuts the hole in the wall | done, checked by the test below; never drawn |
| `tools/tests/siege.mjs` | 200 seeds: the same twice, every spot within reach, every model exists, nobody gets out except by the gateway (and by the hole, once it is there). Any word after it prints the yard as a map | ok, 0 problems |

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

### What to build it from
- **Walls, towers, gate, near wall, coffins, beds, cook pot, stakes, trebuchets, siege towers, burnt village**: `Shop` and `MAT` of `src/world/carriage.js`, drawn as `src/world/rails.js` draws the cars. `bind`, `joinery`, `geometry`, `glow` there are not exported yet; give `bind` a list of pictures and throw the old book away when another is asked for (one book is about 44 MB).
- **Two faults to expect.** (1) `Shop` leaves out faces its fixed `EYE` [.44, .78, .44] cannot see. In the castle's frame the eye is (0, .79, .61) and both sides (±u) show near the edges of the picture: make a subclass with its own `face` and `rod`. Do not build in world axes instead: the picture is laid on by the main axis of the face, and at 45 degrees that tears. (2) `shade()` has a grid the size of a railway car; the yard needs one of about 40 x 9 x 34 m at .25.
- **Ground**: one net in the frame with `rise(u, v)`, .5 m squares in the yard, own material that blends cobble, mud, grass and ash by point; `gore: true`.
- **The army**: real skeletons, not dolls. `minion_skeleton` has 1,044 triangles at its coarsest level (`grave_pike`, `casket_hand` are of the same build), so 300 are about 0.3 million, one draw for each body. Bake 16 moments of the walk and 12 of `dieB` from the Rig into a float picture (points across, moments down, places and normals) and let the card read it. Pikes, torches, torn banners: further instanced meshes with the same places. A share per figure decides who is still there as the night goes on. `C.far` is 90: raise it for the wide view and put it back.
- **Furniture** goes through `A.props` and `buildArea` as everywhere; `laySiege` lists it already. `p_siegebeast` is a wolf's head on wheels and makes a fine head for the ram; `p_mantlet` a tower shield of 2.2 m; `t_banner_stand` the banner; `h_cauldron` boils green and is no pitch kettle. `p_ramking` is a seated statue, not a ram.
- **Look** (`G.stage.pitch`, `.zoom`, `.aim`): when the bell rings the camera sinks and looks over the wall at the whole army for four seconds, then comes back; the same at dawn. In a fight it aims 3 to 4 m further up the picture than usual. `pitch` is read every frame, so it can simply be moved; `game.js` sets `aim` after `update`, so that needs a hook.

### The gate
Strength 100. Above 40 it is iron: one sees and strikes through the bars, nobody passes. The cells stay walkable (so sight, missiles and the walking lines go through) and the siege itself holds each side back at v -0.6 and -1.9. At 40 the iron is torn out, the villagers slam the oak shut (solid) and that is hacked at; at 0 it bursts and the way is open. In a breath the villagers bring it back to at least 40. The hero never gets past v -4: "the field belongs to them".

### The night, step by step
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

### The Unburied Company
No body has been made or bought. The names are proposals; `laySiege` names stand-ins out of older lands so that the night can be played first.

| Foe | Body from what there is | Job | Deed nobody else has |
|---|---|---|---|
| Pikeman | `minion_skeleton` with `w_siege_lance` drawn long | front rank, strikes through the bars | *brace*: plants the pike for 1.6 s; a told line 4.6 m long throws back whoever runs onto it |
| Pavise-bearer | `casket_hand` behind `p_mantlet` | others walk behind him | *wall*: those up to 2.5 m behind him take 70% less; when he dies the shield falls forward onto a told spot |
| Sapper | `kiln_husk` or `rail_raider`, painted anew, `t_barrel` on his back | ignores the hero, goes for gate and wall | *mine*: sets the keg down, 3 s of fuse; killed on the way, it goes off where he falls |
| Drummer | `minion_skeleton` with `w_war_drum` before his belly | stands back | *step*: a ring on every beat, all within 8 m quicker; on the fourth beat they all strike together |
| Crossbowman | any thin body; **there is no crossbow among the weapons**, make one with the forge | kneels at 9 m | *rank*: three kneel in a row and loose together down told lanes |
| Banner | `t_banner_stand` on the back of a `grave_pike` body | must fall first | *stand up*: whoever falls within 6 m gets up once, after 3 s, as long as the banner stands |
| What climbs | bought (below), stand-in `root_crawler` | well and ladders | *haul*: takes hold and drags the hero towards the well |
| Rider | bought steed, rider from a `spine_lancer` body | only in the charge | *ride through*: a lane from the gate to the chapel and back |
| The quiet one | `mourner`, coat almost white | alone | *knock* |

`minion_skeleton` is also the necromancer's servant, so give the soldiers a coat (`Body.coat`) or another helmet. A foe's model file bears the foe's name: either `graft.py` a new file, or let `load` in `game/body.js` look a name up in a table.

### The guardian: the Split-Plate Marshal
Armour split from crown to hip, something else standing inside it. About 2,700 life, 31 a blow, `boss: 1, heavy: 9`, like his neighbours in `data/brood.js`. He walks through the broken gate; a banner of flame goes out behind him.
1. **He gives orders** (life 100 to 66%): *volley* (arm up, then down: a grid of told circles from beyond the wall, one row left free), *ram* (he strikes the ground twice: a told lane from the nearest wall, the ram's head comes through it), sweeping blow. Tell: the arm points at where it will come from.
2. **He plants the banner** (66 to 33%): the dead stand up again round it until it is thrown down (it has life of its own; auto-play goes for it first). *Close*: the two halves of the plate shut on whoever stands before him. Tell: they open wide and light falls out for .9 s.
3. **The plate falls off** (under 33%): what stood inside comes out, thin, quick, much too long; leaps from half to half of the empty armour, which stands and still strikes where he left it. Tell: the armour's visor turns first.

Then dawn. He needs a model of his own and a `DIE` entry.

## Files and hooks still to write
- Own files: `src/world/ramparts.js` (castle, gate states, breach, engines, village), `src/world/host.js` (the army), `src/live/siege.js` (class `Siege`: `begin`, `clear`, `update`, `errand`, `eye`, `look`, `prey`, `call`, `tap`, `draw`), `src/data/siegefoes.js`, `src/anim/siegefoes.js`, `src/game/siegedeeds.js`.
- `game.js`, as for the train: import; `load()` `place.siege ? laySiege(seed, place.siege)`; `this.siege = place.siege ? await new Siege(this).begin() : null`; `clear()`; first lines of `errand` and `preyOf`; `update()`; the zoom factor; one call after `st.aim.set`. `A.boss` lies out of reach on purpose, so `bossUp` never fires by itself: call it when the night says so, and mind that it puts him at `A.boss.cx`.
- `hero.js`, first line of `auto` after the dodge: `const C = G.siege?.call(this, dt); if (C) return C;`, or he fights at the gate while they eat the villagers. `unit.js` `think`: `this.road || G.field`, so that a foe can walk to the chapel instead of to the hero.
- `vigil.js`: one link in `tap` and one in `draw`. `anim/creatures.js` and `data/foes.js`: one line each, as for `BROOD`; `broodOf` reads `BROOD` itself and needs a parameter.
- `moods.js` `motte`; a voice and a song (one bell, one drum) in `audio.js` and `score.js`, neither of which has been read yet; `BESTIARY.md`.
- `places.js`, between `skull_catacombs` and `moonlit_necropolis` (the order of the lines is the order of the road): `hollow_bastion: { kit: 'motte', siege: {}, guardian: ..., rise: ..., still: ... }`. The map (`atlas.js`, `world.js`) has the place already. **Only when the night can be won**, for it bars the way to the Necropolis.
- Tests: add the castle to `area.mjs` and `walls.mjs` (the checks are in `tools/tests/siege.mjs`), a `ride.js` that can run it.

## Order of work
Place with walls, gate and auto-play holding it with old foes; the army; the assaults one by one; the new foes; the guardian; dawn; touch deeds; polish and tests. After each, a line here.

## Money, when it goes on
110 credits at most for this place. Marshal 44 to 47, the steed 27, what climbs 29: 100 to 103. Everything else from what there is.

## Open
- Which gable of `house_chapel` has the door, and whether its yaw in `laySiege` is right: look at it first.
- Whether an upright phone at zoom 1.25 shows wall and army together; if not, more `eye`, a lower `pitch`, or a lower wall.
- Whether the chapel hides the fight at its door (it is 8.8 m high there; `fade` may be enough).
- Nothing measured yet: the limits are 1.2 million triangles and 350 draws at "low" with the army in sight.
- Three critics for every new model, as always.
