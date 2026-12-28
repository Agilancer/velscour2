# The bare draft: how a batch of places is built

The order for every builder of the quick pass since 27 December 2026, in the owner's words: *"I want you to go super fucking fast, just so it's built out. We can come back through and add everything else later."* and *"still limit the compute usage. Don't throw a ton of agents out there."* It overrides [`quick_land.md`](quick_land.md) wherever that asks for more. Which batches are left: [`quick_state.md`](quick_state.md).

**Four builders at once, three heavy things at once.** Each has a worktree and a branch (`claude/quick-<number>`), four to six places next to each other, the head and the cards of its region. A shared scratch folder outside the repository is `$S`, the Python of the tools `$PY`.
`tools/bring/slot.sh <command>` waits for one of the heavy places. `tools/bring/bring.sh <worktree> "<title>" <body.md>` brings a batch home: main merged in, shared files joined (`join.py`), models packed, all tests, pushed, pull request, merged; one at a time. Exit 2: a conflict; 3: a test failed; 4: main moved, run it again. With every merge the owner is told how many of the 235 are done and how many are left, and sees one sheet a place.

## THE BARE DRAFT (the owner, 27 December, night: "super fast, just so it's built out. We can come back through and add everything else later", and: limit the compute).
- **All places of a batch together**: write every book and every land folder first, then ONE Blender run each, one round of checks, ONE pull request for the whole batch.
- **Only words of the kit.** No model made by hand. Book at most about 100 lines: three floors, two walls, one post, one lamp, one stair, eight small things that break, one great thing out of parts (`@thing('v_x_great', great=True)`), one set piece. What makes the place its own is its colours, light, floors, wall words, great thing and stair: choose those boldly from the card.
- **Three new foes and the guardian**, from `quickbody`/`quickbeast`, three different outlines, each one deed. The rest of the card's foes come later.
- **A ready rule** with words of the place's own, or none. Six rooms. Heights and stairs always.
- **Checks**: `node tools/quick.mjs <land> build check show look=rooms,phone` ("only 3 foes" is allowed), all places of the batch side by side through slot.sh. Then the two walks as before (`quick.mjs <land> walk`: paladin and wizard, one seed each, a second only if one fails), started for all places in the background while you write on. Every test stays; what goes is polishing. Cure only errors, failed tests, holes, a hero who is stuck or cannot win, and pictures in which one cannot see.
- **Sheet**: rooms and phone side by side, one picture a place.
- **Pull request** says for each place: a bare draft, what of the card is missing, how its two walks went, that no critic has seen it. The chapter in the bestiary: five lines and the same sentence.
- Aim: 20 to 25 minutes a place. Hand back three lines a place.
- **Leave shared code alone** (`src/lands/quick*`, `src/world`, `src/render`, `src/anim`, `tools/tests`): one changed line there makes `bring.sh` test every land of the game (35 minutes instead of 5). Work round a fault and report it. If it cannot be worked round: a pull request of its own.
- Use `$PY`, never `python3` (it hangs). `light=` in `quickground.py` is a factor, not a target. If `quick.mjs check` shows a `wreck` line about another land, run `wreck.mjs` yourself: the true fault is further down.
- `quick.mjs build` does not paint the floors: run `$PY tools/blend/quickground.py <book>` yourself. Sheet size is `sheet=` for bodies, `out=` for things. `stands` of a guardian: about 28 to begin with. Glow words are checked now (`cold`, not `ice`). `quick.mjs check` goes through every land: a fault of another place is not yours, `LANDS=<land> node tools/tests/<test>.mjs` asks only about yours. No numpy numbers in `T.r['tips']` (write `float(...)`).
- Walks are at the place's own level (merge main first).
- Earth words `paths`, `runner`, `worn` in a kit are broken (they become NaN); see `src/lands/gallows_oak/kit.js` for the way round. Do not cure it in a draft.
- Siege kit has new words: `rail: 'stakes'` (log bastions), `steps: 1` (real stairs), `grain: 'up'`. Climb: common foes `blow` about .56, the landings are narrow. A foe's `weight` must be a whole number.
- `bring.sh` lets one place through at a time now (it says "waiting"): start it with run_in_background and write on in your scratch meanwhile. The words `wax` and `marble` tint red; `band=0` in `wattle` never ends; an unknown word in `goods` crashes only in play; `beyond` pieces wider than about 10 m poke into rooms; a guardian more than 26 m from the hero gets lost (`src/lands/rootmaze/` puts him back).
- An unknown `mix` in `brittle` (cloth) crashes at the first break and no test sees it: use the words of `src/data/brittle.js`. Never two `quickground.py` side by side. `bring.sh` exit 4: run it again.

- (quick_10) The small thing `bell` has a `brittle` row without options and strew crashes: give it options in your own index.js (see src/lands/fetid_culverts/index.js).
- (quick_10) People guardians have no default clip for ring, cone and hook: write `clip: 'cast'`. The upright worm has no strike or spit.
- (quick_10) Guardian `stands`: 17 to 19 mostly fits; 28 keeps a wizard busy over 200 s.
- (quick_10) join.py keeps both sides of STATUS.md: after joining see that the row "The quick pass" stands there once.
- (quick_10) The machine runs short of memory: one Blender or browser of yours at a time. A run that died without a word is run again, once.

- (quick_11) `quick.mjs <land> check` tests EVERY land unless LANDS=<your lands> is set: set it.
- (quick_11) Rows of breakables in quickplace.py need all five entries, or gen.js crashes. The room word `stacks` puts over 100 breakables in a room and fails wreck: use `cells`.
- (quick_11) bake.py runs out of memory with two jobs at once and does not say so: one at a time, and look that the file is there.
- (quick_11) rooms.js can hang: run it with `timeout 180`.

- (from the quests) PR 81 brings the quests into main: expect a bigger merge in bring.js, places.js, HANDOFF.md and STATUS.md. area, walls, heights and wreck then skip kits named lair_* and throne_above. `node tools/tests/quests.mjs` says how many quests wake with a land's name.

- (quick_16) The sea is one file, `src/lands/dawnwake/sea.js`. A fleet or a climb: `import { sea } from '../dawnwake/sea.js'` and in the kit `under: sea({ y: -9, colour: '#0a1420', crest: '#93a4b4' })`; further words `run`, `foam`, `swell`, `foamy`, `speed`, `heel`. Any other place: `after: round(sea({...}))`, with what else you do in `after` as the second word of `round`. No wakes, no spray, no foam round a hull.
- (quick_16) A count is a number: `eggs=3`, not `eggs='egg'`. `quickbeast` has no growth called `coral` (use `branch`). `things.py` takes the scratch root and the land's name; it prints 0 without a complaint if given a path.

## Learned since (27 December, evening)
- **Things that break**: `wreck.mjs` wants at least 8 kinds that break in a place and at most 70 pieces in a room. Make eight from the start; big set pieces and `t_…` models count.
- **Colours are truer in the game than in the book, and louder**: a tint comes out of the bake much more saturated. Bake ONE wall and ONE small thing first and look at them in `rooms.js` before you bake thirty.
- **One place at a time in the work folder**: `bring.sh` takes along everything that lies there. Write the next place's first files in your scratch until the last one is merged.
- **Walks are dice.** One red walk proves little: before you weaken a guardian or a foe, walk that class on three seeds side by side. A barbarian may die 2 times, no more: walk one too.
- **Fog and foes**: the owner looks at a phone. In fog, in one-coloured light and on a pale floor foes vanish; give them a dark or a bright outline of their own against the FLOOR, and look at the row of foes at 390x844 before you are content. A veil over the whole picture is not mood.
- Grass and moss that look like fur: finer, darker, with trodden bare earth between.
- Words that mislead: `of: 'metal'` is molten fire, `'bronze'` puts up hanging bells, `body: 'coin'` gives shields, the glow `warm` also lights bones, a foe's `glow` over a textured stuff changes its hue; an upright worm has the deeds of the rooted kinds (`lash bite smash spore gape`). Warning colours on a floor of the same colour cannot be seen.
- `quick.mjs` with no step builds everything again if you have baked by hand; name the step.
- At most 140 draws in a thick fight at `mid`: many small lamps and pieces in one room are what breaks it.

## The kit for places (complete since 27 December, afternoon)
`$PY tools/blend/quickplace.py words` lists every word: 40 floors, 43 walls (19 features, 17 crowns, 8 feet), 19 posts, 23 lows, 13 things beyond, 17 lamp heads, 38 small things, 8 stairs, 19 parts for great things (`@thing('v_x_great', great=True)`), 95 stuffs. `$PY tools/blend/quickplace.py <book> [names]` paints, builds, and writes `src/lands/<land>/things.js` (brittle, lamps, sizes, litter), which `quickkit.js` takes. A whole place out of it weighs 1.6 to 1.9 MB before the foes. What it does not do for you:
- **Sameness.** With the same lamp, tree or post in every room all rooms look alike, and with the ready words alone all PLACES would. Every place needs at least the great thing, two set pieces and one wall that no word makes, and every room something the others have not.
- The great thing of the arena must not be cut off by the top of the picture: keep it under 5 m, or set it further towards the eye; look at it at 390x844 and 1280x720.
- Trunks near black, loud blue tiles with a hard edge, empty middles: look at `rooms.js` for exactly these.
- Walls of roots, bone and cargo with extra `has` get heavy (it prints HEAVY): fewer features or a smaller sheet.

## From the pilot, so that you need not find it out again
**The example is The Black Wood, merged and complete**: `src/lands/black_wood/` (index, kit, foes, only) and `tools/blend/black_wood.py`. Copy the SHAPE of these files and change every word; do not learn the wiring from the engine. What is its own stays its own: fox-red leaves, moss logs, birch torches, giant trunks with ears of fungus. It took 54 minutes; this is how the next one takes 30:
- Book, kit, foes and rule in one go before the first Blender run. Build only through `node tools/quick.mjs build <land>`, so that its stamps are right.
- Walls, lamps, stair, small things from `quickplace.py`; hand work only for the great thing, two set pieces and the guardian.
- `tools/review/rooms.js` as soon as the kit stands: light, floors and tall things decide the place, and all big cures come from there. One round, two at most.
- A ready rule with words of your own where the card allows it (`src/lands/quick.js`, RULE; new since then: `hush`, stand still or be heard). Check and walk once, at the end.
- Forest things made by hand (`trunk`, `root`, `leaves`, `shelf`, `branch`, `moss`, `rack` in `tools/blend/black_wood.py`): in the Dark Forest import them from there and give them a stuff of your own; elsewhere they are no use.
- `tops: [from, to]`, `stair` and `heights` go into `more:` of the kit; `gate` and `arena` take no `turn`. The ledge of a terrace is pale masonry unless `brick` is one of your own floors (`brick: 'wood_b', railBright: 1.1`).
- A voice is words one after the other: 'beast deep wet chain'. `hump` of a beast is in metres (.15 is a bear).
- Models come out packed (since pull request 40). Read one in Python only with `glb.read(f)`. After a merge that brought models: `$PY tools/forge/pack.py --all`.
- Ships, climbs, trains, sieges and hunts have country words of their own: `country: 'fleet'|'climb'|'train'|'siege'|'hunt'` with dials under `plan` and what lies below under `under` (all of it in the head of `src/lands/quick/kinds.js`, trials in `tools/trial/`). Two places of one kind never share dials. A siege's court needs siege things in it (rams, ladders, shields, the dead of the last storm) or it is just a yard; a climb's drop needs something to be seen in the deep. Towns have `src/lands/quicktown.js` and `tools/blend/quickhouse.py` (example: Stiltwick, `src/lands/stiltwick/`).
- `LOOSE` in the baker's output is true since 27 December, afternoon (it measures to the surface): cure every one of 4 cm or more that can be seen.
- The machine is full: five heavy things at once, others wait in `slot.sh`. Bundle: one Blender run for all models, one browser for all pictures. While something waits, write.
