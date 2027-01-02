# VELSCOUR 2: read this first, every session

An auto-play, isometric, grimdark action RPG in full 3D, played in the browser on **phone (portrait and landscape) and PC**.
Diablo II, Diablo III and Path of Exile are the bar. Plain JavaScript ES modules + three.js (vendored), **no build step**.
It is always written **Velscour 2**, never "II".

Read these before changing anything, in this order. They are binding:

0. New here, or back after a break: the skill **`start`** (`.claude/skills/start/SKILL.md`) is the first quarter of an hour, step by step.
1. [`docs/STYLE_DIRECTIVE.md`](docs/STYLE_DIRECTIVE.md): the style guide and the directive in one: what the owner asked for, in their words; the order of work; how each kind of thing is added; when it is done; what the game looks, moves, sounds and reads like; what the critics taught us.
2. [`docs/HANDOFF.md`](docs/HANDOFF.md): how to go on as if nobody had left: the first hour on a new machine or account, the daily commands, every tool, where each part stands, the known faults, the traps.
3. **The style guide of the craft you are about to practise**: [`docs/style/`](docs/style/README.md) has one each for characters, enemies, animation, posing, abilities, gear, level assets, level textures, level layout, light and colour, gore and effects, interface, sound, words, game design. Every one has numbers, tables of who has what, right and wrong, and a checklist. **Open it before you make anything; go through its checklist before you show the result.** What the game looks like today, to hold new work against: [`docs/look/`](docs/look/README.md). Why things are as they are: [`docs/DECISIONS.md`](docs/DECISIONS.md).
4. The one that covers your task: [`FORGE.md`](docs/FORGE.md) (models) · [`SKILLS.md`](docs/SKILLS.md) (how a skill looks) · [`ENGINE.md`](docs/ENGINE.md) (code) · [`SYSTEMS.md`](docs/SYSTEMS.md) (numbers, Nights, Vigil, tree, bodies) · [`RESEARCH.md`](docs/RESEARCH.md) (why) ·
   [`BESTIARY.md`](docs/BESTIARY.md) (enemies) · [`critics/BRIEF.md`](docs/critics/BRIEF.md) (the three critics) · [`briefs/`](docs/briefs) (briefs for helpers: critics, animator, train) · [`STATUS.md`](docs/STATUS.md) (what is done, what is next).

Ready-made ways of working (they load by themselves): `.claude/skills` has `start`, `new-foe`, `new-land`, `new-scenario`, `new-skill-book`, `new-armour`, `critics-round`, `ui-screen`, `ship`; `.claude/agents` has the three critics.

A fresh machine: `bash tools/setup.sh`. **At the end of every piece of work bring `STATUS.md` and sections 10, 11 and 14 of `HANDOFF.md` up to date**: they are the only memory there is.

## Ten rules nobody breaks

1. **Three critics on every model, five on every hero's motion** (a physiologist and a weapon master besides: the owner, 29 December 2026). All of them give 8 or more and APPROVE, on record in `docs/critics/`. What fails is fixed until it passes, never quietly dropped.
2. **The first game is the source.** Every class, foe, townsperson, area and scenario starts from its Velscour version.
3. **No two skills share an effect, an animation or a sound.** `node tools/tests/unique.mjs --all` must say 0.
4. **Everything solid is a real 3D model.** No billboard characters, no flat props, no placeholder boxes in a finished area.
5. **Blood and gibs always.** Every kill leaves something on the floor. Never tone the gore down.
6. **Phone first.** Every screen is checked at 390x844, 844x390 and 1280x720 before it is called done.
7. **It plays itself, well.** Auto-play must finish any area without help; the player may take over at any moment.
8. **Nothing is bought twice.** Every Meshy task goes through `tools/meshy/meshy.py` and its ledger. Never print or commit a key, token or signed link.
9. **Look at it.** No visual change is finished until its author has seen it in a picture taken from the game.
10. **Say what is true.** A failed test, a skipped check or a rejected model is reported as exactly that.

## Merging can publish: velscour.com/v2

The game is also served from the owner's own server at `https://velscour.com/v2/`. GitHub sends it there; no session needs, asks for or ever sees the login. Everything about it: [`docs/online/HOSTING.md`](docs/online/HOSTING.md).

- **Switched on by the owner on 1 January 2027, without an approval click.** If the repository variable `V2_AUTO` is `yes`, every merge to `main` goes live for players, with nobody asked unless the environment `velscour-v2` has a required reviewer. See how it stands before you merge: `gh api repos/Agilancer/velscour2/actions/variables/V2_AUTO --jq .value` ("Not Found" means it is off). So: test before the merge, not after it.
- **After the merge look at the run**: `gh run list --repo Agilancer/velscour2 --workflow v2-publish.yml --limit 1`. Red, or waiting for the owner's approval: tell the owner. Going back is a revert on `main`.
- **Never change a game file on the server.** GitHub is the source; the server only receives, and nothing is pulled from it.
- **`velscour.com/multiplayer` is not part of this**: `tools/online/index.php` and `index.html` are uploaded by hand ([`docs/online/OPERATIONS.md`](docs/online/OPERATIONS.md)), and the players' online saves exist only there.

## Run and test

```bash
python3 -m http.server 8123                       # from the repo root, then http://localhost:8123
node tools/tests/syntax.mjs                       # seconds: every module parses, every import exists
node tools/tests/style.mjs                        # seconds: colours, faces, words, links between the papers, weight
node tools/tests/v2ship.mjs                       # seconds: the upload to velscour.com/v2 does what it should and never more (docs/online/HOSTING.md)
node tools/tests/world.mjs                        # every area and scenario of the first game has a home
node tools/tests/area.mjs                         # generates hundreds of areas; all must be walkable
node tools/tests/walls.mjs                        # a wall, a low wall or a fence on every edge of every floor, and no holes in any
node tools/tests/heights.mjs                      # stairs and storeys of every land: no step too high, all within reach, every stair shows its face (part=1/3: a third of them)
node tools/tests/unique.mjs --all                 # no two skills alike
node tools/tests/taunts.mjs                       # Velscour's lines: exactly 1,500, no two alike, none too long, none tied to a level, none dealt twice
node tools/tests/speaks.js size=390x844           # he speaks at every rise, waits when he should, and every line fits
node tools/tests/voices.mjs; node tools/tests/heard.js part=rules     # the heroes' recordings: all there under the right names, and said when they should be; part=clips|fight|hall
node tools/tests/sounds.js; node tools/tests/loud.js part=1/3     # the recorded sounds: none missing, the right one at the right moment, as loud as what they replaced; part=paper|rules|play|old
node tools/tests/songs.js                         # the soundtrack: every place has its song, and one crosses into the next without a hole
node tools/tests/poses.mjs                        # every hero stands on one leg (the Monk on two), face up, weapon seen from above; blows=1, faces=1
node tools/tests/feet.mjs                         # a minute of standing: no boot skates, no staff wanders, nobody pants
node tools/tests/home.mjs                         # after every blow and sign: nothing snaps back into the stand; all=1: skills too
node tools/tests/door.mjs                         # no weapon goes through the shield on the other arm; the cure: node tools/motion/ward.mjs <class>; where the shield is held while he strikes: node tools/motion/cover.mjs <class> (before him) or flank.mjs <class> deeds=... (out to the side), before ward.mjs
node tools/tests/forearm.mjs paladin; node tools/tests/glide.mjs paladin     # both his arms and his knees lie behind his shield; no boot is pushed over the floor inside a deed (skills=1: skills too)
node tools/tests/pace.mjs                         # does anybody patter? how long a round of two steps takes and how long one step is; the cure: STEPS in bearing.js, then upright.mjs
node tools/tests/surge.mjs                        # is anybody drawn fore and aft while he walks, runs or charges? The cure: belt() in tools/motion/pack.py, which reads the speed of a clip recorded on the spot
node tools/tests/stance.mjs                       # does he stand, walk and run as wide as a man does, each knee over its boot? The cure: moves.track in his file
node tools/tests/ankles.mjs paladin; node tools/tests/seams.mjs paladin; node tools/tests/weight.mjs paladin     # no ankle folds and no boot trembles; one blow flows out of the other; nothing falls faster than things fall, no weapon is snatched home
node tools/tests/limp.mjs; node tools/tests/jerk.mjs part=1/2; node tools/tests/flinch.mjs; node tools/tests/struck.mjs; node tools/tests/covered.mjs     # both steps equally long and equally high (after a change of a walk or run: node tools/motion/balance.mjs); nobody jumps from one picture to the next; whoever is hit gives and keeps his weapon still; a shield stays before its man and never before his face
node tools/tests/landed.mjs paladin               # whoever has struck stands: no boot hangs in the air after a blow; deed=great: soles, weapon and hips over the floor, in cm
node tools/tests/upright.mjs; node tools/tests/folded.mjs; node tools/tests/sense.mjs paladin      # nobody crouches when he stands, walks or runs; nobody squats, folds or strikes behind himself in a deed; deeds that freeze, straddle or make no sense
node tools/review/bench.mjs out barbarian rows=clay z=1  # body, face, hands without paint from sixteen sides, before every critics' round; rows=grips: the hands; lod=1: as phones draw it. Holes: python tools/forge/darn.py <model> --fix
node tools/review/kiln.mjs barbarian; node tools/review/notes.mjs barbarian     # the hero with all his moves for Kiln Studio, and what the owner wrote on him there; save=1 puts it into the repository, at once (docs/briefs/kiln.md)
node tools/tests/bites.mjs barbarian v=1           # does the BLADE meet the foe: head out before the fist, edge towards him, no flat after the hit; show=R only=swing1: from picture to picture. The owner's notes on it: docs/briefs/kiln_notes
node tools/review/hilts.mjs out kinds=sword side=1  # where the hand is on every weapon: under the guard, never on the pommel
node tools/tests/arrives.mjs                      # at the instant of the hit the weapon is before him and points at the foe; whoever leans on a staff has its foot on the floor; skills=1: every skill that strikes too
python tools/tests/boards.py                      # no shield can be looked through from the front; the cure: tools/forge/board.py
node tools/tests/locktop.mjs                      # is a pistol the right way up when it speaks: lock on top, guard below
node tools/tests/rates.mjs gunner                 # does a deed look the same at 30, 60 and 120 pictures a second
node tools/tests/carried.mjs                       # is a hero who runs and turns drawn where he is, and does he lean the same, at 12 to 120 pictures a second
node tools/tests/whole.mjs                        # one number that is not a number and a hero is gone from the picture: every deed of all twenty, half a minute
node tools/tests/human.mjs barbarian              # could a man do that: shoulder, elbow, back, neck, hip and knee of every deed against what a body can do; only=slam v=1, at=slam; the limits: src/anim/human.js
node tools/tests/shiver.mjs                       # no weapon goes to and fro from picture to picture
node tools/tests/hops.mjs lancer                  # no weapon jumps from one picture to the next, on the way home least of all; node tools/tests/flesh.mjs lancer: nor goes through the man as thick as he is drawn
node tools/tests/inside.mjs; node tools/tests/wrists.mjs; node tools/tests/hafts.mjs     # no weapon goes through its own man, his other arm least of all; the wrist is straight; the haft lies across a closed fist (and look: node tools/review/palms.js); whips.mjs, elbows.mjs, faces.mjs, twins.mjs: flickers, wrung elbows, frozen pictures, deeds that look alike
node tools/tests/stowed.mjs                       # at peace: weapon on the hip and shield on the back go through neither man, cloak nor leg, in every suit
node tools/tests/anew.mjs                         # who of the twenty is new from zero, and what the others still lean on
node tools/tests/edges.mjs skills=1               # the Barbarian's axes: straight ahead, edges plumb, the edge first in every blow; after changing his blows: write=1, twice
node tools/tests/hammers.js part=none,fire         # the Paladin's storm of hammers and what it can be turned into (src/data/mods.js): how many fly, what each does, nothing left behind; bolt,ice and big,walk beside it; pics=<dir>
node tools/tests/clean.js                         # a hero is never lost under blood: at most .42, dry in half a minute, clean in the bag, the hall and a town; class=, size=, pics=<dir>
node tools/tests/looks.js paladin                 # no skill look throws, leaks or overloads
python tools/tests/pieces.py                      # every suit of armour: all of it is in one of its pieces, hair is a part of its own, a body lies under it; a minute. The cure: tools/forge/recast_all.sh (docs/HANDOFF.md, 10)
python tools/tests/afloat.py paladin              # six pieces of six suits: does anything hang in the air beside him; no name: all twenty, half a minute. To look: node tools/review/mixes.js out paladin mix=0,1,2,3,4,5,6,7
python tools/tests/silhouette.py                  # scraps of mixed gear that hang free beside him in walk and run; rungs=1: level strips from leg to leg; write=1, then python tools/forge/loose.py --trim <class>: off
python3 tools/tests/skins.py                      # every model's skeleton and weights are whole (`. tools/meshy/env.sh` first)
node tools/tests/graces.mjs part=1/3               # the people of the Hollow go from one gesture to the next without a jerk, and whoever sits stays seated; new gestures: src/anim/manners.js, look: node tools/review/bench.mjs out npc_weapons flow=1 rows=none
node tools/tests/manner.mjs part=1/3               # nobody in the Hollow treads on the spot, holds a straight arm out or cups the wrong place for his ear
node tools/tests/bounds.mjs part=1/3               # could a body do that: shoulder, elbow, wrist, back, neck, hip and knee of everybody in the Hollow, Homunculus too, in every gesture and job (human.mjs does the heroes)
node tools/tests/town.js                          # Herrington Hollow: shut all round, every keeper trades, the visit ends by itself
node tools/tests/armoury.js classes=monk          # the owner's viewer (armoury.html): every suit, piece, weapon and move of a hero opens without a fault; no name: all twenty, eight minutes
node tools/tests/bestiary.js part=1/4                  # the owner's viewer of the enemies (bestiary.html): every enemy and every move of each opens without a fault; part=page: tabs, search, slider, link. After a new or changed foe: node tools/bestiary.mjs, then node tools/review/foefaces.js (its portrait; ids=... to take one anew)
. tools/meshy/env.sh; $PY tools/tests/paint.py <model>      # is it as dark, dull, rough and light on triangles as its kind? No name: all of them, a minute
/opt/bl/venv/bin/python tools/forge/relief.py --check   # after building a model: --add <name>, or its creases are lit inside out
. tools/meshy/env.sh; $PY tools/forge/pack.py --check   # every model lies packed (half the room, the page may weigh 1 GB); after a merge that brought models: --all
node tools/tests/turned.js                        # a phone from the title into Herrington Hollow, turned again and again: what the page and the card hold, and that turning adds nothing; gpu=webgpu
node tools/tests/away.js part=phone                # minimized or locked: the hero fights on, the card is left alone, all is there on return; part=desk|travel|long|rules|lost, to=<place>
node tools/tests/perf.js class=paladin q=mid      # what a picture costs on a phone
node tools/tests/road.mjs                         # the road goes up level by level, every place is near the hero's level, and Auto wears what is better but never what is pinned
node tools/tests/scale.mjs; node tools/tests/builds.mjs; node tools/tests/tree.mjs     # numbers, builds, the tree
node tools/tests/vigil.js; node tools/tests/fight.js                                   # things to do; a fight with a guardian
node tools/tests/madness.js; node tools/tests/critters.js                              # Madness fills, burns, ends; ambushes, traits, deeds; every critter comes, can be tapped and is worth something; part=... for one of them
node tools/tests/lesson.js size=390x844           # is it explained that things break: shown in the first quiet moment, tap and sweep, never again after that; node tools/tests/soon.js size=390x844: how soon (six first walks, a minute)
node tools/tests/again.js                         # Continue after a game online opens the online characters; after one at home the hero at home
node tools/tests/wreck.mjs; node tools/tests/smash.js                                  # things that break: every model cuts, every land has them; a finger breaks them, loot reaches the bag
node tools/tests/first.js out paladin             # somebody new: title, hall, Herrington Hollow, and out into the first land by themselves
node tools/tests/pop.js                           # do the living stand out from the floor: the same frozen fight without and with their light; areas=..., pics=<dir>
node tools/tests/turns.js                         # the 57 ways a plain blow can be turned: each hurts, none sets itself off, none looks like another; of=rogue, pics=<dir>, gpu=webgpu
node tools/tests/dodge.js part=keys               # the dodge: how far, how long safe, two in hand, from key, button and stick; part=all: every hero
node tools/tests/ahead.mjs                        # what is fetched ahead for the next land is really what it needs
node tools/tests/hands.js                         # two thumbs, a tapping finger and a controller play, and the cross reaches every button; part=glass|feel|tap|pad|menus|reach; node tools/tests/push.js part=1/2: the first blow of all twenty goes where the thumb points, however slow the thumb
node tools/tests/phone-host.js part=hall          # an iPhone or iPad hosts four, against a local copy of the service (needs php); part=fight|room, device=ipad|land; node tools/tests/badge.js: the party badge lies on nothing
node tools/tests/veil.js size=390x844              # the interface fades while Auto plays and comes back at a touch, the lock, how near a tap must come, an iPhone's whole height; part=glass|fade|lock|reach, size=, notch=1, lie=thumbs
node tools/tests/panels.js size=390x844           # from every panel to every other one: nothing is left behind
node tools/tests/alone.js part=button              # Auto pressed in the town with a full bag: sells, buys, hammers, promises, leaves; part=road area=gallows_road class=wizard: a land, and nobody stands about
node tools/tests/name.js                          # a new hero is named by the player: rules, keyboard, die, renaming; part=rules|play
node tools/tests/deaths.js area=amber_wastes class=barbarian seed=3 lvl=30     # whole walks on Auto: how often he dies, by whom, and the last seconds of each death. One run says little: take four seeds or more
node tools/tests/guardian.js area=forsaken_wilds class=barbarian     # round after round with one guardian: how long each takes, and does anybody ever just stand there
node tools/tests/walk.js area=forsaken_wilds class=wizard            # one whole walk on auto-play
node tools/review/menus.js out v=1                 # seconds: bag, chests, craft, every shop and the skills on five phones: all in sight? size=, only=
node tools/review/ui.js out size=390x844           # every screen of the interface, as a picture
node tools/review/auto.js out size=390x844 class=paladin             # a film strip of Auto, and what it was about at each picture
node tools/review/judge.js out paladin mourner    # what the critics see: looks, walk, run, every deed in eight moments
node tools/tests/play.js class=paladin secs=60 shots=10,40 size=390x844    # plays the game, takes pictures
```
`?go&class=paladin&lvl=12&seed=3&q=high` starts straight in an area. `window.APP` is the running game (`APP.G` the area, `APP.G.hero` the hero).
**Every tool with its own words, on one page: [`docs/TOOLS.md`](docs/TOOLS.md)** (after adding one: `python3 tools/index.py`). `area.mjs 60 1/3` does a third, so that three can run side by side.
Chromium and Playwright are preinstalled in cloud containers: `chromium.launch()` just works; never install another.
