# A quick place

The owner, 27 December 2026: *"How about you do a quick once over of all the areas, then start doing the critics, just so there's something to play in those areas."*

So: first **every** place of the world gets a version one can play from the gate to the guardian. The critics come afterwards, place by place (`blender_land.md` says what a finished place is). A quick place is small, but it is nobody else's: its own ground, its own light, its own people, its own rule. What is quick about it is the amount, not the care: nothing broken, nothing empty, no placeholder.

## 1. What is in it

| | How much | From |
|---|---|---|
| Card | the place's own, in `docs/briefs/<region>_cards.md`: name, sentence, five colours, light, great thing, rule, foes, guardian, song | read it first; it decides |
| Ground | three floors | `quickplace.ground` |
| Edges | three walls, one of them with something of the place in it (a window, a shelf, a niche with somebody); two posts, a stub; one or two things that stand beyond the edge | `quickplace.wall`, `post`, `stub`, `low`, `beyond` |
| Stairs | they come by themselves (`style/level_layout.md`, Stairs and storeys); one of the place's own, which nobody else has: worn treads, what holds it at the sides, what lies on it | `quickplace.stair`, kit key `stair` |
| Light | one lamp that stands, one that hangs on the wall | `quickplace.lamp` |
| Great thing | one, as the card says, 4 to 8 m; made by hand, it is what one remembers | `atelier.py` |
| Set pieces | three, one for each of the main rooms | `quickplace.thing` with its parts, `atelier.py` |
| Small things | four or five that break | `quickplace.small` |
| Rooms | a first, a last, and five or six between | `src/lands/quickkit.js`: `rooms` |
| Foes | **five** of the card's, brand new, five outlines one can tell apart as shadows: at least one low, one tall, one that is no person | `quickbody.py`, `quickbeast.py` |
| Guardian | the card's, with three deeds of its own and two or three stages | the same |
| Deeds | every foe has one deed that is only its own | `src/lands/quick.js`: `act` |
| Only here | the card's rule in its simplest form | `src/lands/quick.js`: `rule`, or by hand |
| Song, voices, sky | the card's | in the land's own folder |

The rest of the card's foes, more rooms and the fine work come with the critics' pass: a line in the paper says what was left out.

### Ships, climbs, trains, sieges, hunts

What the map marks as one of these is laid with a word of its own: `country: 'fleet'`, `'climb'`, `'train'`, `'siege'` or `'hunt'` in the kit, and its dials under `plan` (all of them, with what they stand at if nothing is said, in the head of [`src/lands/quick/kinds.js`](../../src/lands/quick/kinds.js)). Rooms, floors, light, small things and packs are said as for any other place; decks, railings, masts, cars, the engine, towers, breaches, ladders and the hill between two ledges are made by the ground plan and need no model. **Two places of one kind never get the same dials**: a fleet of six merchantmen on a black sea (`ships: 6, ahead: .35`), three hanged ones bow to stern in cloud (`ships: 3, ahead: 1, castles: 'aft', under: 'cloud'`), a tower (`way: 'round', rail: 'coping', brick: 'ashlar', flank: 0`), a pass over gaps (`way: 'switchback', broken: .6, width: 1`). Turn at least three dials away from the last place of that kind, and `under` or the brick besides. What lies below is `under`, a word (`sea blood cloud ice void earth fire mud`) or a row with its own colours, swell, foam and speed. `walls` still has to be said for a climb and a siege (a side that rises needs a wall); a fleet and a train need none. A hunt takes the rule `{ kind: 'beast' }` besides ([`beast.js`](../../src/lands/quick/beast.js)): the guardian is seen at the edge of the trees, is heard, and comes through once, before he is met. `rooms` stay small on a deck: nothing `tall` on it, for the mast and the shrouds are there already. See one of each before you begin: `TRIAL=1 node tools/tests/play.js area=trial_fleet shots=5,40` (`trial_climb trial_tower trial_train trial_siege trial_hunt`, in `tools/trial/lands.js`; the game itself never loads them), and try your own with `walls.mjs`, `heights.mjs`, `area.mjs` as ever.

## 2. How heavy it may be

GitHub Pages carries **one gigabyte** for the whole game. A quick place weighs **at most 3.5 MB** on the disk, all of it together:

| | Triangles, near | Sheet | On the disk |
|---|---|---|---|
| foe | 7,000 | 768 | 320 KB |
| guardian | 12,000 | 1024 | 550 KB |
| wall, post, set piece | 2,500 | 512 | 90 KB |
| great thing | 7,000 | 1024 | 350 KB |
| small thing, lamp | 900 | 256 to 384 | 35 KB |
| floor (colour and creases) | | 1024 | 130 KB |

In the game: under 250 thousand triangles and 140 draws at `mid`, under 170 MB of pictures at `low`.

## 3. Where it lies

- `src/lands/<land>/`: `index.js` (what there is, mood, sky, song, what breaks), `kit.js` (ground and rooms), `foes.js` (who, how they move, what they do), `only.js` (the rule). One line in `LATER` (`src/lands/bring.js`), one in `P` (`src/data/places.js`), a chapter in `docs/BESTIARY.md`.
- `tools/blend/<land>.py`: the whole book, things and people, one file.
- Everything of the land has the land's short name in front (the card gives it): models `v_<short>_...`, floors `<short>...`, sounds and deeds `<short>...`. Two lands never share a name.
- Nothing else is touched. A fault in a tool or in the engine is reported, or cured in a commit of its own.

## 4. How it is made (two to four hours of nothing but this, much of it waiting: do the waiting side by side)

1. Card, then the three places nearest to it on the map in `docs/look/`: not to be taken for any of them.
2. The book: ground, walls, lamp, small things; build, look. Great thing and set pieces; build, look. Then the six bodies, all at once; build, look.
3. The land's folder. `node tools/quick.mjs <land>` does the rest and says what is wrong: it builds, tests, walks the land twice and makes the pictures.
4. Look at the pictures: rooms, a stair and a terrace, the line of the foes, an upright phone, the guardian. Is it dark enough and light enough? Does every foe stand out from the floor? Cure what hurts, once. Then stop: the critics come later.
5. The paper: a chapter in the bestiary with what there is, what was left out, what is known to be wrong, and the sentence *"No critic has seen this place."*

## 5. What counts as done

Everything `tools/quick.mjs` asks: `syntax`, `style`, `world`, `unique --all`, `wreck`, `walls 3`, `area 12`, `heights`, `relief --check`, `skins` for its models; two heroes walk it whole on auto-play (0 errors, at most 2 deaths, nobody stands still, guardian 45 to 120 seconds); weight and frame within the table. No sexual content; children are never foes and never hurt; no six-pointed stars; blood and gibs always.

## A quick town

A town has no kit, no foes and no guardian. Whoever has walked into it has opened the next place on the way. Three files' heads hold all the words: `src/lands/quicktown.js` (plan, edge, water, lamps, people), `tools/blend/quickhouse.py` (houses), `src/lands/stiltwick/` (the first one, to copy from).

1. **Houses.** `tools/blend/<town>.py`, one call of `house(...)` for each; six to eight, no two with the same roof and the same wall. Build, bake, then `python tools/blend/quickhouse.py sizes <folder with .npz> src/lands/<town>/houses.js`: the town places them by it. Whatever else the town is made of (great thing, lamp, stair 4 m wide and deep that climbs 2 m, rail and under-edge 4 m long, three to six small things) goes into the same book.
2. **The plan.** `lay = town({ plan, size, dials, floors, sizes, houses, middle, gate, stair, edge, round, lamps, people })`. Nine plans: street, square, ring, terraces, platforms, quay, yard, cross, spiral; or one drawn in rows of letters. Take one that no neighbour on the map has.
3. **People.** Five to seven keepers with the trades there are (weapons, armor, alchemist, upgrade, enchant, socket, gems, gamble), six to nine who walk, sit or work, two to four beasts. Two or three lines each, short, in the town's own way of talking.
4. **Its own thing.** One small habit that no other town has (Stiltwick: what knocks is answered), in `only.js`.
5. **Registered.** `LATER` in `src/lands/bring.js`, `P` and `WAY` in `src/data/places.js` with `town: true`.
   Quests hang on people by town and id (`npc_<trade>`, `folk_<key>` out of `people.js`): once a town is merged, its keys in `people.js` stay as they are.
   Words a town need not use, all told in the head of `quicktown.js`: `hang` (what hangs over the ground), `smoke`, `spin` (a part that turns), `swing`, `unseen` (only its shade is drawn), `fixed` (scenery in one certain place, a ship), `climb: 'ramp'`, `a+b` in `stand` (two models as one thing), and for people `at: '<something in stand>'`, `with`, `out` (not there until `only.js` calls him), `back` (goes backwards).
   At least four keepers and two of the folk get bodies of their own (`tools/blend/quickbody.py`). The great thing has to be in the first picture on a phone: sink its foot under the ground until its head is at the height of the eye.
6. **Tested.** `node tools/tests/towns.mjs <town>` (shut all round, every keeper within 25 s, nobody hidden behind a house, the way passes the great thing), then `node tools/tests/town.js area=<town>` (every trade pressed and paid, the visit by itself, the way out). Then look: gate, great thing, the far corner, the portal, at 390x844, 844x390 and 1280x720.

What a house weighs: 1,000 to 2,300 triangles, 97 to 150 KB as baked, 56 to 72 KB once packed (`tools/forge/pack.py`). It is drawn whole at `mid` as well, since the coarser level tore clapboards into wedges.
