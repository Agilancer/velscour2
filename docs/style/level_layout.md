# Level layout: the shape of a place

**The rule in a line:** a road through scenes, never a corridor and never a field: from the corner nearest the eye to the far one, with a reason in every room, a loop now and then, and an edge that a person believes.

Areas are laid out by `src/world/gen.js` from a **kit** (`kits.js`, `lands.js`); this page says what a good kit asks for. Same seed, same area.

## How the machine sees a place

- The camera looks from +x +z towards −x −z. Edges on the −x and −z sides stand **tall** (walls 5 m), on the near sides **low** (parapets under 1 m, fences). Nothing ever hides the fight.
- One floor tile is 4 m, one step of the walking grid .5 m. Room cells lie 7 tiles apart (28 m); `grid` of them along each side.
- `open` kits are country: no walls and no drop, but a fence or a low wall round every field and what grows behind it.

## Numbers

| | Halls (temple, vaults) | Open country | Tight (catacombs) |
|---|---|---|---|
| `grid` | 6 | 6 | 7 |
| `path`, rooms on the main way | 10 to 13 | 9 to 12 | 12 to 16 |
| `side`, rooms off it | 6 or 7 | 5 | 8 |
| `span`, room size in tiles | 3 to 6 (12 to 24 m) | 4 to 6 | 3 or 4 |
| `wide`, share of double passages | .62 (8 m), the rest 4 m: a bridge | 1 | .62 |
| Way from start to guardian | 390 to 420 m | 390 to 400 m | about 520 m |
| Packs | 55 to 69 | 52 to 63 | 48 |
| Props | 300 to 440 | 380 to 600 | 400 |
| Lamps | 150 to 210 | 32 to 48 | 210 |

First room 16 x 16 m, empty of foes, with the altar and the portal. Guardian's room 24 x 24 m, **one way in, no loop**, open in the middle for 8 m round.
Size classes of the map (`SIZES` in `world.js`): S 8 to 12 rooms, 5 minutes · M 14 to 20, 9 · L 24 to 34, 14 · XL 40 to 60, 24.

## The rhythm

1. **Quiet** (start) → 2 rooms of the crowd → the first *new* thing → a room to breathe with something to see → harder mixtures → a champion's room → the last room before the guardian is quiet again.
2. `packs` carry `from` (0 to 1): how deep in a mixture appears. At the start the crowd alone; every tenth of the way something new; the worst pair only after half.
3. **Every third room has a choice or a gift**: a side room with a chest, a shrine, a candle, a thing that stands and waits.
4. Loops (three in ten between neighbours) so that one comes back into a known room from another side.
5. Never two rooms of the same kind next to each other; never the same room kind more than three times in an area.
6. A straight view longer than 40 m only onto something worth it.

## A room is a scene

A kit has **at least 8 kinds of room** besides the first and the last. Each is one function in `dress` and answers: *who used it, what happened, why was it left like this?* The pattern:

```js
kindOfRoom(o, A) {
  heart(o, A, 'the one great thing');                       // in the middle or against the back wall, turned to whoever comes up the road
  ring(...) | rows(...) | A.wall(o, [...], n)               // the order it once had: circle, rows, along the walls
  A.scatter(o, ['ruin', 'of', 'it'], n, { edge: 3 });       // what became of it: mostly near the edges
  A.light(...); pool(o, A, 1.8); shaft(o, A); sign(...)     // one light, one stain, one ray
}
```

- One great, a few middle, many small. The middle of the room (4 m) stays free to fight unless the great thing stands there.
- Every room is known by one glance at its outline and its light, on the small map by its shape.
- Cover and narrow places are for the watcher: enemies come round them in waves. Nothing blocks a walker of .9 m.
- Along open roads `wayside` puts a lamp, a milestone, whoever did not get there, every 7 to 9 m.

## Edges

**Every edge of every floor ends in something with thickness**: wall, parapet, fence, rock, thicket, water with a bank, a drop with a kerb. Posts at every joint, corners closed. Below a hall the foundations go down into the dark. Fallen stretches keep their stump and their rubble.
The kit names it: `rail` = merlon, coping, baluster, rock, hex, iron; a new land may write its own in `edges.js`. What stands beyond is `drop`, `open.deep`, or, in a walled place, `beyond` (what lies below the wall: model, weight, size, how far down): never nothing.

## Stairs and storeys

The owner, 27 December 2026: *"Make sure the levels have cool stairs and verticality to them."* No land is flat, and none is built without this in mind.

- **The land rises away from the eye.** Whoever walks towards the back of the picture goes up, whoever comes to the front goes down. So every stair shows its face; one that falls away from the camera looks like paving.
- **A storey is 2 m**: eight steps of 25 cm, half a metre deep, four metres of passage. A place climbs 14 to 28 m from the gate to the guardian.
- **A terrace** cuts a hall in two: the back lies 1 to 2 m higher, a wall runs across, and a broad stair (4 to 12 m) stands in the wall between thick stepped blocks, with a post at its foot and its head and now and then a light on it. The guardian waits up there wherever the furniture allows.
- **Built places** have dressed blocks (`block`); **open country** has slabs somebody dragged there, crooked, some gone, and here and there only a slope (`rough`), and its ground swells by a hand's breadth or two.
- It comes by itself with `gen.js` (`src/world/heights.js`, `stairs.js`). What a kit may say about it: `heights: { climb, most, stage, ramp, swell, stairs, ledge, light, bright, stone }`, or `heights: false` for a place that must be flat, with a reason in its paper. A stair of the place's own making is a model under `kit.stair` (4 m wide, 4 m deep, 2 m up).
- White or very light masonry makes the stair the brightest thing in the picture: `bright` under 1.
- Set pieces stand on one level: nothing longer than 4 m may be laid across the middle of a hall if it is to have a terrace; what is small is put aside by itself, what is big keeps the hall flat.

## Long places and hand-made places

- **A place that moves** (train, airship, siege line) is an area whose rooms stand in a row and whose drop moves by. Brief first, in the shape of [`../briefs/train.md`](../briefs/train.md). It has one danger that is only here.
- **A town** is laid out by hand (`town.js`): 70 m square, shut all round, every trader reachable within 25 s, a square in the middle that one sees from the portal.

## Checks

- `node tools/tests/heights.mjs`: nobody steps up more than a man can, every stair shows its face, everything can be reached, no land is flat by accident.

```bash
node tools/tests/area.mjs 20; node tools/tests/walls.mjs 4; node tools/tests/world.mjs          # every kit: reachable, shut, known to the map (the number is how many seeds)
node tools/review/area_shot.js /tmp/a 3 0,2,4,6; node tools/review/arch.js /tmp/b places=<id> dark=1 at=corner,bridge,way,room
node tools/tests/play.js class=paladin area=<id> secs=300 shots=30,120,240 size=390x844                # and seeds 1 to 5, five classes
node tools/tests/stuck.js                                                                              # does auto-play ever stand still
```

## Checklist

- [ ] On five seeds auto-play goes from end to end without standing still
- [ ] `walls.mjs` 0, and you have walked round the edge of three rooms with your own eyes
- [ ] Eight kinds of room, each with its sentence
- [ ] Three set pieces that tell a story; one great thing seen from two rooms away
- [ ] Nobody can take a picture of it for another land's
- [ ] The guardian's room belongs to the guardian and has room to dodge
- [ ] At `mid` a usual fight aims at under 320 thousand triangles and 140 draws; nothing, not even the richest room, goes over the limit of `perf.js` (700 thousand, 330)
