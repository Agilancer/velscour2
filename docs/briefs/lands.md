# Brief: more of the map (Velscour 2, the repo)

The pattern for every builder of ordinary places. Today 11 of 235 are built (`src/data/places.js`), eight of the eighteen in the first land. The owner asks how much of the game stands and wants it HUGE: "MAKE NEW STUFF OR KITBASH STUFF TO MAKE NEW AREAS ... WE NEED TONS OF CONTENT TOO!!!" "NO JANKY LOOKING MODELS ALLOWED!!!" "triple check all the architecture and make sure there's always walls where there should be walls." "Use all the different areas that are in Velscour eventually."

Read [`train.md`](train.md), sections "Models" and "How to work": they hold here word for word, except: scratch folder /tmp/lands, and Meshy **at most 100 credits** for the whole batch (389 are left and two scenarios need the rest): spend them on what must be exactly itself, a guardian above all; kitbash everything else for nothing. Then CLAUDE.md, docs/STYLE_DIRECTIVE.md (section 5, "A new area"), docs/HANDOFF.md section 8, docs/ENGINE.md, docs/FORGE.md, docs/BESTIARY.md. Source: `src/data/world.js` (the lines of the three places: they are promises) and the first game (READ ONLY, /home/user/agilancer/velscour: docs/DARK_FOREST.md, docs/NEW_REGIONS.md, docs/BIOME_ROOMS.md, docs/WORLD_BIOME_OVERHAUL.md, docs/PEOPLE_AND_ANIMALS.md, src/data/biomerooms.js, src/data/huntlands.js, src/data/enemies.js).

## This batch, in this order. Finish one before you begin the next; two finished ones are worth more than three halves.

1. **Thornwood Barrow** (`thornwood_barrow`, level 5, on the road). A burial mound inside a thorn wood: turf, standing stones and a stone passage that goes down into the hill; briars as thick as an arm that have grown through the dead and hold them upright. Foes: barrow wights, thorn hounds, briar knights. Guardian: **the Barrow Bridegroom**, who has waited at a laid table for a bride since before the hill was closed.
2. **The Forsaken Wilds** (`forsaken_wilds`, level 5, on the road, XL). Open country gone wrong: heath, dead birches, bog, a road nobody mends, wolf-dens, a burnt inn, a gibbet, goblin palisades, a kobold dig, a pilgrim camp where the fire still burns and nobody is there. It has to feel wide: rooms run into each other, far edges are cliffs, water, thicket (never open nothing). Foes: wolves in a pack that hunts as a pack, goblins with a drum and a sapper, kobolds, lost pilgrims. Guardian: **Old Tuskfather**, a boar the size of a cottage with a hunting party still stuck in his back.
3. **Crowfield** (`crowfield`, level 4). Wheat to the hip that hides what walks in it, furrows, a leaning barn, scarecrows in rows, and too many crows. Foes: scarecrows that stand still among the real ones until you have passed, crow swarms, plough ghouls. Guardian: **the Scarecrow Wedding**: bride, groom and priest at once, one life between them.

## What "finished" means for each place
- **Its own ground, walls, edges, props, light, sky and song.** Kit in `src/world/lands.js`, mood in `moods.js`, edges in `edges.js`, a line in `places.js` in the order of level, song and voices as its neighbours have them. At a glance on a phone nobody may take it for another place. At least three set pieces that tell a story without words, and one large thing that can be seen from two rooms away.
- **Walls.** Every edge of every floor ends at something solid that a person believes: thicket, cliff, palisade, water, stone. `walls.mjs` and `arch.js dark=1` say so, and you have looked.
- **Six kinds of foe and the guardian.** Four or more must be new to the eye. Free ways first: take a body that exists (74 foes, beasts, `bm`, `velscourtactics`), cut it, graft it, give it other gear, another head, another skin (`tools/forge/armourer.py`, `graft.py`, `touch*.py`, `tools/borrow`), until its outline at 80 pixels is its own. A recolour is not a new foe. Each has its own walk, two attacks, a deed that only it has, two deaths, a voice, gibs that are its own. `BESTIARY.md` gets an entry for each.
- **The guardian**: three phases, each with a new idea; told attacks with true shapes; a line when it rises and one when it falls; the room it lives in belongs to it. 60 to 110 seconds.
- **One thing that happens only here** (thorns that close behind you; the pack's howl that calls the rest; the wheat that burns), good to watch and good to answer.
- **Auto-play** walks it from end to end on five seeds with five classes, 0 to 3 deaths each, no standing still (`stuck.js`).
- Under 320 thousand triangles and 140 draws in a usual fight at `mid` (`perf.js`).

## Whose files
Another builder makes the siege (`src/world/siege.js`, `hollow_bastion`) in the same tree at the same time; a third may start on the airship. Shared files get few-line hooks, never a reformat, never a revert of a line that is not yours. New foes go into **your own file** `src/data/vale.js` and `src/anim/vale.js`, registered the way `brood.js` is.

## Look, tests, report
390x844, 844x390, 1280x720: each place from above and near, every foe near and in a pack, every phase. Tests: syntax, area, walls, world, unique --all, skins, relief --check, play.js for three classes on each place, one older place still plays.
Write `docs/briefs/lands_state.md` as `train_state.md` is written. Report in under 350 words: what is there, what is not, credits with task ids, test results, shared files you touched, your eight best pictures.
