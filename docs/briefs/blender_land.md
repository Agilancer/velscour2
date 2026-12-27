# Brief: a land made in Blender (Velscour 2, the repo)

For whoever builds one of the places of `src/data/world.js` that cannot be walked yet, or the bodies that live in it. One helper, one land, one folder. The pattern to follow is **Crowfield**: `src/lands/crowfield/`, `tools/blend/crow*.py`, the chapter "Crowfield: the harvest home" in [`BESTIARY.md`](../BESTIARY.md), its verdicts in [`critics/round12`](../critics/round12).

The owner, in their words: "Try to make each area look unique and have it's own feel." "Create brand new and unique enemies for these areas as well! Make sure to create lots of enemies to populate all the new areas." "NO JANKY LOOKING MODELS ALLOWED!!!" "Triple check all the architecture and make sure there's always walls where there should be walls."

## 1. Before anything is made

Read, in this order: `CLAUDE.md` (ten rules), `docs/STYLE_DIRECTIVE.md`, `docs/style/` for the craft at hand (`level_layout`, `level_assets`, `level_textures`, `light_and_colour` for the place; `enemies`, `posing`, `animation`, `gore_and_effects`, `sound`, `words`, `game_design` for its people), the line of the place in `src/data/world.js` (it is a promise), and the three verdict files of Crowfield in `docs/critics/round12`: **what the critics found there is what they will look for in your land.** Then write the card, ten lines, at the top of `kit.js`: name, level, one sentence, five colours in hex, where the light comes from, the great thing one sees from two rooms away, three set pieces, what happens only here, the foes, the guardian and its three phases, the song. Hold it against the tables in the guides and against `docs/look/lands_portrait.jpg`: on a phone, at a glance, nobody may take it for another place.

## 2. Where everything goes

A land is a folder that is fetched when somebody goes there (`src/lands/bring.js` says how):

| File | Holds |
|---|---|
| `src/lands/<land>/index.js` | `export const land = { kit, foes, who, die, is, falls, own, beasts, deeds, only, voices, mood, air, brittle, litter }` |
| `kit.js` | ground, walls, posts, lamps, rooms (`dress`), packs (`src/world/kits.js` explains the fields) |
| `foes.js` | numbers and words of who lives there (`src/data/vale.js`) |
| `motion.js` | how they go, strike, fall, rise and are hurt |
| `deeds.js` | `xStrikes({ahead,line,spot,dust,boom,shot,at,live,erupt})`: what the great blows do. **A kind has a name that is used nowhere else in `src`**: put the land's short name in front of it |
| `only.js` | the thing that happens only here: `constructor(G)`, `update(dt)`, `clear()` |
| `voices.js` | how they sound |
| `tools/blend/<land>.py` | the props and set pieces, called `v_<short>_...` |
| `tools/blend/<land>_folk.py` | the bodies |

Shared files get one line each and nothing else: `LATER` in `bring.js`, `P` in `src/data/places.js`, one chapter in `BESTIARY.md`. Register the place only when it can be walked. New surfaces: `STUFF.update(...)` with a line of your own in `tools/blend/bake.py`. If something in the shared toolbox is wrong, cure it there in the smallest way and say so in your report: somebody else is standing at the same bench.

## 3. How much

- **Rooms**: at least eight kinds, each with a sentence as its comment and one thing in it that tells what happened. The size of the place says how many are rolled.
- **Props**: twelve or more of its own, four posts or wall pieces, three lamps, three set pieces, one great thing above 3 m that is seen from two rooms away, and in every room one thing above 3 m. Walls or a rail on **every** edge, and something believable behind them.
- **People**: at least seven kinds that are new, and a guardian. Each with its own outline at 80 pixels, its own job (see the table of jobs in `docs/style/enemies.md`), way of going, two blows, one deed only it has, two ways to fall, voice. At least one that does not go on two legs. No recolours, no borrowed bodies.
- **Guardian**: three phases with a new idea each, 60 to 110 seconds, a line when it rises and one when it falls, a room that is its own.
- **One thing that happens only here**, good to watch and to answer, and fair to both sides.
- **What breaks**: `brittle` and `litter`, eight kinds and more.
- **Sky and song** of its own.
- **Triangles**: wall 3 to 5 thousand, prop 3 to 6 (9 at most), set piece 5 to 9 (the one great thing up to 14), foe 14 to 16 (21 at most), guardian 21 to 26. A fight at `q=mid`: aim at under 320 thousand triangles and 140 draws, never over 700 thousand and 330 (`perf.js`); under 60 MB before the first step.
- **Numbers on level 1** (the game grows them): common life 26 to 105, damage 6 to 14; heavy 110 to 230 and 14 to 28; guardian 2,300 to 6,200. Told: ordinary .25 to .45 s, heavy .5 to .9 s with the true shape on the floor, the guardian's great blow 1 to 1.5 s.

## 4. The bench: Blender without buying anything

Everything is sculpted by script. A book is a file in `tools/blend` with functions under `@make`, each giving back a `Thing`. Read `atelier.py`, `flesh.py`, `wear.py`, `folk.py` once from top to bottom; they say what each word does. The most useful:

- `atelier.py`: `Thing(name, seed, body=1, sat, light, blood, height, scale, glow, land)`; `T.add(shape, stuff, bone=)`, shapes `tube lathe lump board grid blades spline`; `T.pole T.beam T.straw T.coil T.stitches T.spot` (paint: stain, hollow, dirt); **`T.pipe`** a sleeve, leg or boot that is open and dark inside; **`T.girdle`** a rope or belt that lies ON what it is tied round; `T.again` the same part once more, sharing its paint; `meld` melts lumps together; `fall` lets cloth fall over things; `thin`, `hem`, `backed`. On saving it prints `LOOSE ...` for every piece that touches nothing: cure each of them.
- `flesh.py`: **`Clay`** sculpts in a volume (`cap egg path skin weights`, `op=-1` cuts away); **`man(T, at, wide, deep, gaunt, bulk, belly, breast, hump, head=, hands=, feet=, extra=)`** a whole naked body with ribs, collarbones, fingers, toes and a face; `hand foot face teeth nails livid`. Whoever shows skin is made with it.
- `wear.py`: `garb` (coat, shirt or trousers in one piece, sleeves joined), `shoe`, `strawhand`, `sackface`, `shawl`, `band` (a strap that lies on something), `crowhead wing plume chick`, `flames`.
- `folk.py`: `joints(height, ...)` the skeleton of somebody on two legs; `skull`, `hat`, `scarf`. Four legs and other bones: `four()`, `T.rig`.
- Pictures for surfaces: `tools/blend/tex`, `tiles.py`, `fields.py` (grounds). New ones are painted by script.

The machine is shared by a dozen helpers, so everything heavy goes through a limiter. In your commands (`$TB` is the shared folder of scripts, `$S` your own scratch folder):

```bash
bash $TB/look.sh <book> <name>              # clay, no paint, half a minute: $S/look_<name>.jpg. FINE=1 with lookf.sh: the fine surface
bash $TB/blend.sh <book> <names...>         # built and painted into assets/models/<name>.glb
bash $TB/two.sh $S/a.jpg name1,name2 2      # in the game's light, from the front and from behind
bash $TB/judge.sh name1 name2               # what the critics see: $S/j/<name>.jpg   (clips=atk,die  rows=stand,cam,ways,deeds)
bash $TB/slot.sh node tools/tests/play.js ...   # any other browser or Blender run: always with slot.sh in front
```

Look at the clay first, then at the paint, then in the game. **A thing is not finished before you have seen it from the game's camera.**

Paid generators (Meshy, Tripo, Blender `generate_*`) and downloads are not to be used. The live Blender of the owner is not to be touched: only headless.

## 5. What the three critics find every time

1. **Limbs of tubes and balls, egg feet, clown boots, gaps at elbow and cuff.** Use `man`, `garb`, `shoe`; sleeves overlap by 3 cm.
2. **What is hollow shines inside.** Skirt, coat tail, sleeve, hood, boot top, open belly: a lining at a quarter of the lightness or less.
3. **Belts, ropes and straps that stand off the body.** Round clothes always `belted` (`wear.py`): laid along the cloth's own outline without the sleeves, the cloth drawn in under it, the cloth's bones for its own. `girdle` for a rope round a bare thing, `band` for a strap.
4. **Loose straws, pegs, teeth in the air.** The `LOOSE` lines.
5. **Clean pink skin.** Grey ochre .20 to .26, dead ends livid (`livid`), galls, soiled feet. Never lilac.
6. **Things that burn like lamps although they should not**: pale straw, bone, wax under the moon. Darker paint. What does burn is white yellow at the root, orange, dark red.
7. **Blood as one soft oval.** A core, runs that follow gravity, spatter, a brown rim.
8. **Tools red from end to end.** Wood grey, iron dark, the edge honed and bright.
9. **Five times the same face.** Each its own.
10. **Hanging things as stiff as wood**; cloth glued to the thighs. Bones and lag; skirts on the hips and the cloth bones.
11. **Dark figures on dark ground of the same colour.** Measure: the darkest quarter of a foe above 25 of 255 in a picture from the game; ground and foe differ in hue or lightness.
12. **The body plays another scene than the deed.** The ONE deed of each foe gets keys of its own (`clips` in `own`), not two ready-made halves.
13. **Wind-ups that stand still**, then everything in a tenth of a second. The weight goes on sinking until the whip. No joint faster than 60 degrees in a sixtieth.
14. **The way of going promised in the bestiary is not in the walk.** Limp, trail, sway: on hips, knees and the thing in the hand, not only the chest.
15. **Held things that cross the own face, body or the floor.** Look at every clip.
16. **`hurt` that nobody sees.**
17. **A room without one tall thing; small things all of one height; one colour over the whole picture.** Red belongs to blood and to warnings.
18. **Low levels of detail that turn into stumps.** Look at the prop at phone size: at mid and far, in the land itself. The studio's small picture shows the near level and hides it (`far.py`).
19. **Legs beside a skirt, not in it.** `round: .085` in the foe's own row (`motion.js`): the hem goes round knees, shins and heels. And real flesh under it down from the knee.
20. **The dead that get up again** once the fall is over; what they held lies through them; their face is not seen. Look at every death up to its last moment, of every body.
21. **Lamps that wash out whoever stands by them.** `halo: .26` to `.35` in the lamp's row. The darkest tenth of the hero beside a lamp stays under 60 of 255.
22. **Fire that looks like candles.** `wicks: { model: [0, height, points, wind] }` in the kit: with a fourth number (the way of the wind in radians) what burns has torn tongues; `lamps: { ..., wind: [x, z] }` sends its smoke and sparks the same way.
23. **Props louder than foes.** What is stuffed, hung up or carved stays between lightness .15 and .46 (`look=` of the Thing); black and white are for what moves.
24. **Ground like a carpet.** Something real stands on it: `after(A, r, ground)` in the kit plants it where there is neither path nor bare earth (Crowfield's stubble, on the painted rows).

## 6. Unlike everybody else

Lands are built side by side, so a test in one folder does not see the others. The order you were given names: the short name of your land, the first halves of ready-made blows you may use (`'first+second@time'`; own keys are always free), root, lead and drone of your song, your colours. Keep to them.

## 7. Done means

`syntax.mjs`, `style.mjs`, `world.mjs`, `unique.mjs --all`, `walls.mjs 4`, `area.mjs 20 1/3` to `3/3`, `wreck.mjs`, `skins.py` and `paint.py` for your models, `relief.py --add <names>` then `--check`, `motion.mjs` and `wrists.mjs foes=1` for your foes, `perf.js` at mid and low, `play.js` to the end with five classes on five seeds (0 errors, 0 to 3 deaths each, no standing still), `guardian.js` (60 to 110 s), `rooms.js` for a sheet of all rooms, `survey.js` at 390x844, 844x390 and 1280x720, one older land still plays.

Then **the critics**: sheets with `judge.sh` and `court.py` for every body, one sheet of rooms, one of props, one of fights. Three helpers side by side (`character-artist`, `creature-animator`, `technical-art-lead`), each gets only the folder of sheets, the names and the number of the round; none sees the others. Verdicts go into `docs/critics/round<N>/` word for word. What fails is cured, never dropped, and shown again, until all three give 8 or more and say APPROVE.

Report in under 400 words: what is there, what is not, scores as given, test results with numbers, shared files touched, the best pictures.
