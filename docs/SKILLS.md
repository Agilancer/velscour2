# Writing a class's skill book

The rule comes from the owner of the game and has no exceptions: **every skill looks, moves and sounds like nothing else in the game.** No shared or similar
effects, animations or skills, inside a class or between two classes. 20 classes, 36 skills each, 720 looks.

What a skill *does* (its `kind`, damage, range) is data (`src/data/skilldata.js`) and code (`src/game/cast.js`). What it *looks like* is one entry, a `look`, in the
class's book `src/skills/<class>.js`. The format is written at the top of `src/skills/kit.js`: read that first, then read `src/skills/paladin.js` from end to end. It
is the reference for quality and for how much a look contains.

## How to go about a class

1. **Find the voice of the class.** Read its entry in `src/data/classes.js`, its skills in `src/data/skilldata.js` (tree 4 in `skilltrees4.js`), its weapons in
   `src/data/hands.js`, and look at a picture of it (`tools/review/`). Write one line at the top of the book: five or six materials that belong to this class
   and to no other. The Paladin's is burnt gold, stained glass, church iron, candle wax and old blood.
2. **Give every skill one picture you could describe in a sentence** and that nobody else would have. Not "a holy explosion" but "the bell of the last day is
   dropped on them". Write that sentence as the comment above the look. Take the name of the skill at its word. Grim, bodily, a little mad; never cute, never
   science fiction unless the class is.
3. **Write the look**: gesture, telegraph, blow, landing, hit, sound. See below.
4. **Film it and look at it** (`tools/review/skills.sh <class> .62`, then open the pictures in `tools/tests/out/skills/<class>/`). Fix what is ugly, blown out,
   empty, hidden, too big or in the wrong place. Film again. Two rounds at least. A look nobody has looked at is not finished.
5. **Run the checks** until both say `ok`:
   - `node tools/tests/unique.mjs <class>` and then `node tools/tests/unique.mjs` against every book there is
   - `node tools/tests/looks.js <class>` (throws, leaks, too many pieces)
   - `node tools/tests/syntax.mjs`
6. Add the class to `HAVE` in `src/skills/books.js`.

## The gesture

`clip: K(seconds, [[t, event]], [[t, {channel: value}, ease] ...], options)`

- Channels: `hips spine chest neck head` as `[pitch, yaw, roll]` in degrees (+pitch bends forward, +yaw turns to its own left), `jaw`; arms as directions
  `[outwards, up, forwards]`: `aL fL hL aR fR hR` (upper arm, forearm, hand = where the weapon or fingers point), or `arms fores hands` for both at once; `sh` turns
  what the left arm carries; `root [left, up, forward]` in leg lengths; `kL kR` moves a foot `[out, up, forward]`.
- Eases: `s` smooth (default), `i` in (a blow), `o` out (a rise), `e` in-out sharp, `l` linear. Options: `loop: true`, `full: true` (the legs belong to the clip, for flying, kneeling, sitting).
- Exactly one event `hit`, `cast`, `throw` or `jump` says when the skill happens. Basic skills (`free`, short cooldown) have it by .12-.24 s, heavy ones by .3-.5 s, the great ones up to .7 s.
- Anticipation, blow, follow-through. Use the whole body: a blow without `root`, `hips` and feet looks like a puppet. Mind what is in the hands (two-handers, bows, twin blades, lute, float).
- A skill used many times a minute has two gestures or more: `clips: [K(..), K(..)]`, taken in turn (`s.turn`).

## The parts

| part | call | what for |
|---|---|---|
| solid | `s.form(shape, x, y, z, size, {mat, ...})` | things with a body: 126 shapes in `render/shapes.js`, 19 matters in `render/forms.js` |
| arc | `s.arc(mat, {...})` | the path of a blade, claw, brush, thorn |
| sigil | `s.sigil(x, z, r, {...})` | the ground: signs, cracks, frost, pools, pits, webs, roots, tiles; also in the air or standing (`tilt`) |
| strand | `s.strand(mat, width, (u, t) => [x, y, z], {...})` | lightning, chains, vines, ribbons, blood, thread, staves of music |
| sprites | `s.bits s.one s.dust s.chips s.gush` | sparks, embers, petals, dust, stone, gore |
| light | `s.light` (a flash), `s.lamp` (stays, can move) | every glowing thing lights the floor |
| force | `s.wave s.quake` | only for heavy blows |
| weapon models | `export const models = ['sun_mace']`, then `'glb:sun_mace'` as a shape | big detailed solids: a metre high, foot at the origin |

What makes it good:

- **A shape first, light second.** The eye remembers a bell, a lily, a hammer. A glow alone is nothing. At least one solid or a very unusual strand or sigil in every look.
- **Time it:** something before (mark, lead), the blow in one or two frames (`in: .03-.08`), and something that stays a second or more afterwards (cracks, ash, ice stumps, blood).
- **Contrast.** Dark matter with a bright edge beats bright on bright. `pal` pairs are (bright, strength, deep, strength): strength 1.4 to 3 for the bright one. Three skills in a row must not have the same hue.
- **Size.** The camera shows about 14 x 9 m. A basic skill fills a metre or two, a great one six. A big solid must not hide the hero or the fight for longer than half a second; glassy or short-lived then.
- **Never white out.** If the film shows a white or flat orange blob, lower `a`, take fewer layers, use `d`.
- **Gore** where a body is struck by something sharp or heavy: `s.gush`, `s.pool`.
- Cost: under 60 pieces for ordinary skills, 150 for the great ones; `field`, `spin`, `funnel`, `bless` make things with `life: 0` and they go by themselves when it is over. In `shot`, `mote`: `s.fly(q, ...)`, `s.tail(q, ...)` go with the missile; take away lamps in `die`.

## Which moments a kind has

| kind | moments (besides wind, cast, hit) |
|---|---|
| melee | `blow` (every stroke), `mark` + `land` if the skill has `exp` or `fx` smash |
| proj | `shot`, `move`, `die`, `wall`, `turn` (ricochet), `caught` (returns), `land` if `exp` or thrown |
| orbit | `mote`, `die` |
| beam | `beam` -> tick; `from` where it starts |
| chain | `link` |
| aoe, strike, rain, nova, corpse | `mark` (for `lead` seconds), `land`; rain and strike have `over` / `beat`; `field` for lasting ones (`dur`) |
| zone, wall | `land`, `field` -> tick (each stretch of a wall is one field: `f.i` of `f.n`) |
| cyclone | `funnel` -> tick |
| whirl | `spin` -> tick, `stop`; `rate` how fast the body turns (0: not at all) |
| leap | `up`, `over`, `land`; `air` seconds, `high` metres, `arch(u)` |
| dash | `leave`, `run`, `arrive`, `land` if `exp`; `go` seconds |
| blink | `leave`, `arrive`, `mark` + `land` if `nova` |
| buff | `bless` -> tick, `pulse(s, r)` if it has `pulse`, `fade` |
| curse | `hex`, `hexed` on every victim |
| summon | `rise`, `lead`; a minion that shoots also uses `shot`, `die` |
| heal | `land` |
| trap | `set` (life 0), `land` |
| fissure | `step` along the crack; `pace` |

## Sounds

`snd: {wind, cast, land, hit}` and `s.say([...])`. A sound is a list of `[name, volume, pitch, delay]` with the names in `src/audio/audio.js`, `['~tone', volume, from Hz, to Hz, seconds, wave, delay]`
and `['~hiss', volume, from, to, seconds, sharpness, delay]`. Layer two to four so the skill has a voice of its own. Volumes: .2 to 1. Hits of fast skills under .6.
