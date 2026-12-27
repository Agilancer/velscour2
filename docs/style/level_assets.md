# Level assets: walls, posts, props, houses, statues, trees

**The rule in a line:** built by hands, for people 1.8 m tall, out of the stuff of this land, and then something happened to it; it has a back, a foot and a weight.

## Numbers

| Kind | Triangles near | Paint | File | Size |
|---|---|---|---|---|
| Wall piece | 3,000 to 5,000, most 11,000 | 1024 | .5 MB | one tile is 4.0 m; the piece is **4.55 to 4.7 m wide** so that neighbours overlap, **5.0 m high**, .3 to .4 m thick (a window 1.3) |
| Post, column, buttress | 2,500 to 5,000 | 1024 | .5 MB | foot 1.05 to 1.2 m, 5.6 m high (over the walls it joins); the walking grid blocks .75 m round it |
| Prop | 3,000 to 6,000, most 9,000 | 512 | .2 MB | true size: table .8 m, coffin 2 m, barrel .9 m |
| Set piece, statue, altar | 5,000 to 9,000 | 1024 | .6 MB | 2.5 to 6 m |
| House | 6,500 to 8,000 | 1024 | .55 MB | door 2.1 m, storey 2.7 m |
| Tree | to 6,000 | 512 or 1024 | .4 MB | 4 to 9 m |
| Weed, bone, candle | under 1,000 | 256 or 512 | .06 MB | |

Lightness of the paint, middle: walls .11 to .40, props .18 to .40. Saturation, middle: under .50. Roughness .48 to .83; stone about .75, wet stone .45, old wood .8, iron .55, gilding .4.
Every model has two distances (`lods`); trees and houses cast one simple shadow. The aim is under 320 thousand triangles and 140 draws in a usual fight at `mid`; the richest rooms of the later lands lie above it, and `perf.js` fails a land at 700 thousand and 330, floor and foes included.

## What a land needs before it is called built

- **Walls: 6 or more**, one plain that may repeat (weight 5) and five with a face (niche, arcade, relief, window that glows, wall of skulls: weight 1.4 to 2.6), each at home in certain rooms.
- **Posts: 4 or more**, and two or three broken ones. They stand at every joint of two walls and hide it.
- **An edge** for the sides near the camera (`edges.js`): parapet with teeth, coping, balustrade, living rock, basalt columns, iron railings, or a new one that suits the land.
- **Props: 12 or more** that belong only here; what is shared (crate, barrel, brazier) at most a third of what one sees.
- **Lamps**: 3 kinds at least, each with an entry in `LAMPS`; what glows is masked in `GLOW` (`build.js`), what burns gets its flame in `CANDLES` (`wicks.js`): a candle a candle's, a pyre torn tongues (a fourth number, the way of the wind). `halo` under .35 where figures stand close by, or the haze washes them out.
- **Breakables: 4**, a chest, a shrine, the way out.
- **Three set pieces that tell a story without words**, and one great thing that is seen from two rooms away.
- For open country: `back` (tall: trees, crags), `front` (low, sparse), `deep` (what the dark is made of), `rail`, `wayside`.

## The building language of each land

| Land | Built of | Edge | Its sign | Never |
|---|---|---|---|---|
| Hollow Vale | dressed grey-brown sandstone, oak, iron, tallow | parapet with teeth; dry stone wall, fence | candles and stained glass | clean marble |
| Dark Forest | living roots, giants' bark, white fungus, rope and plank | root wall, thicket | a face in the bark | cut stone, except as a ruin being eaten |
| Drowned Fen | rotten boardwalk, drowned brick, reed, copper stills | piles and rope, mud bank | lanterns under water | anything dry |
| Sea of Sand | ochre blocks, black glass, sun-bleached gold | broken causeway, dune face | mirrors | moss, wood |
| Pirate Seas | tarred timber, coral, rope, bells | ship's rail, wet rock | figureheads that look at you | stone vaults, except ports |
| Burning Deep | basalt, riveted iron, rails, chain | hexagonal columns, iron rail | the furnace mouth | grass, snow |
| Frozen Peaks | blue ice, whale bone, dressed stone under rime | ice lip, merlon under snow | bells and frozen faces | open flame without somebody guarding it |
| Red Marches | trench timber, sandbags, broken castle stone, banners | palisade, breastwork | crossed standards | anything whole |
| Phobos | black brick, wet cobble, iron balconies, sigils | street front, quay wall | an eye in the rain | open country |
| Shattered Sky | white marble, brass, torn canvas, cloud | broken balustrade over nothing | empty niches of gods | rot, mud |
| Infernal Dominion | flesh, bone, black iron, living brick | teeth, ribs | a mouth where a door should be | gold leaf, cold light |
| Castle Velscour | black dressed stone, red glass, silver mirror | tall battlement | his face, scratched out | anything poor |
| Eternal Breach | pieces of all of them, floating | the torn edge itself | a tile that belongs to another land | order |

## Rules

1. **There is a wall wherever a wall should be.** Every edge ends in something with thickness. `walls.mjs` and `arch.js dark=1` prove it, and you look.
2. **It stands.** It has a foot that meets the ground (rubble, dirt, moss, its own base), and nothing hangs in the air without a chain.
3. **Damage has a direction:** wax runs down from the flame, rust starts under rivets, moss on the wet side, hands polish at 1.1 m, damp rises from the foot, dust lies on top faces.
4. **Broken like the material breaks**: stone along its courses, wood in splinters along the grain, iron bent before it tears.
5. A prop answers *who used it, what for, and why is it still here?*
6. Three sizes in every room: one great, a few middle, many small. Same-size props make a car park.
7. Turned and scaled a little each time (yaw free, .94 to 1.08), leaning no more than its weight allows.
8. Nothing faces the camera on purpose except the one thing the room is about.
9. It does not hide the fight: over 1.2 m high it fades when it stands before the hero (`fade`), over 2.5 m it belongs to the far side or outside the floor.
10. Models from the sister games are overhauled first and must not be picked out in the line-up ([`../critics/BRIEF.md`](../critics/BRIEF.md), "Borrowed models").

## How it is made

Graft and repaint first: `tools/forge/graft.py`, `tools/borrow/bring.py`, `tools/borrow/tiles.py`. Then Meshy: six things on one sheet, 16.5 credits each (`route thing`), prompts without names or gory words, "seen from slightly above, plain grey ground, no base plate".
```bash
. tools/meshy/env.sh; $PY tools/meshy/intake.py <name>; $PY tools/forge/relief.py --add <name>; $PY tools/tests/paint.py <name>
node tools/review/lineup.js /tmp/l.jpg "m=t_altar,<name>,t_urn&cols=3"          # the neighbour test
node tools/review/arch.js /tmp/a places=<id> dark=1;  node tools/review/area_shot.js /tmp/a 3 0,2,4,6
```

## Checklist

- [ ] Beside a hero: is a door a door, a chair a chair?
- [ ] Back, top and foot are painted; no white or black sheet inside
- [ ] Next to two things of the same land: same stone, same age, same dirt
- [ ] At phone size still what it is
- [ ] Registered: kit, `LAMPS`, `GLOW`, `CANDLES`, breakable, solid radius
- [ ] Not used anywhere else as something else
