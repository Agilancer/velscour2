# The directive

This is the order of march for every Claude session that works on Velscour 2. The owner's wishes come first, then the method.

## 1. What the owner wants (their words, shortened only where they repeat)

- "Same isometric view, and a Diablo 2, Diablo 3, and Path of Exile clone but with **auto play and fully 3D** this time from the ground up."
- "It won't be endless dungeons, it will go **area to area**, but each area will be **procedurally generated, like PoE**."
- "Use **3 critics with every model**, and use the **Velscour version of each character as the basis**." "All the character models, enemies, and environments will be 3D."
- "10 unique and kinda scary enemies." "Still **grimdark, gore/blood filled and gibs flying everywhere**."
- "Crazy lighting effects, crazy texture effects, high quality textures that fit the game's style."
- "Have it set up to be played on the **phone in either landscape or portrait**."
- "Make sure the Paladin's **face** isn't messed up." "A bunch of different armor sets with **interchangeable pieces**." "**Dozens of armors**", "a huge variety of weapons, shields".
- "A new 20th **Vampire** class." "A new and advanced version of **Herrington Hollow** and the same characters populating it from the first game."
- "Make sure everyone has **proper movement** and a variety of attacks, abilities, and magic spells like they do in the original."
- "Make sure everyone has very unique looking skills and abilities, **NO SHARED OR SIMILAR EFFECTS/ANIMATIONS/SKILLS**."
- "Make sure the game is **HUGE**, so it can facilitate this insanely fancy auto play game." "Use **all the different areas that are in Velscour** eventually. The **airship** stuff and the **trains** need to be in the game along with all the other scenarios too."
- "You can pull additional files/3D models from the `bm` and `velscourtactics` repos." "Any models you bring over, be sure to do an **overhaul with critic approval** so they look like they belong and don't stick out when standing next to the Meshy generated models."
- "Make sure it's a **'2' and not a 'II'**."
- "Make sure the animations are **SIGNIFICANTLY better** than they were. Make sure you **critic the shit out of these models**!!!" "Excellent 3D art backed by **3 critics who are veteran videogame 3D model editors and animators**."
- "**NO JANKY LOOKING MODELS ALLOWED!!!**" "**DONT REMOVE IT, FIX IT TIL IT WORKS.**" Nothing is taken out because it failed; it is worked on until it passes.
- "Make sure all the **pets** have proper rigging and animations too." "All the spells and abilities top notch."
- "**Make new stuff or kitbash stuff** to make new areas and additional armor sets! We need **TONS OF CONTENT** too!!!"
- "An option to add **highlights** around enemies and the player, pets, etc."
- "Make the numbers scale properly, even at the highest levels with the best gear", "all the enemy fights fun, interesting" and able to "scale up if the same area is played on higher and higher difficulties"; "a **giant spell tree like PoE**", "awesome and fun builds for each character"; "things to do while playing (critters, madness, etc.)", with "brand new fresh ideas".
- "Add whatever you think this game really needs to make it a 10/10 game." "Push PR and merge every once and a while."
- "This game is going to be an award winning, 10/10 game. TOP NOTCH!!!"

If a later message from the owner changes one of these, change it here in the same commit.

## 2. What the game is

You pick one of twenty exiles. They walk out of a ruined temple and across thirteen lands, one generated area at a time, killing everything, getting stronger,
changing clothes. You can put the phone on the table and watch, or take the stick. **Watching must be as good as playing**: that is why the camera, the
deaths, the light and the loot get more care here than in a game that is only played.

- **An area** is rolled from a seed: rooms, ways, props, lamps, packs, a guardian, a way out. Same seed, same area. It takes 5 to 24 minutes on auto-play.
- **The world** (`src/data/world.js`) is fixed: 13 lands, 235 areas, who guards each, what connects. `src/data/legacy.js` lists every place and scenario of the first game and where it now lives.
- **The town** is Herrington Hollow. Between areas you come home, or walk straight on.

## 3. Order of work

1. **The Paladin's demo**: the Ruined Temple, ten horrors, the Lintel God, his 36 skills, his armour, the title. Finished to release quality, merged.
2. **Herrington Hollow** and its people.
3. **The other nineteen classes** to the Paladin's standard, two at a time: book of skills, signature, forms, critics.
4. **The Hollow Vale**, area by area (`*` areas in `world.js` first), each with its own kit, foes and guardian.
5. **Scenarios**: the train, the airship, the siege, the climb, the great hunt. One of each, playable, before a second of any.
6. The other twelve lands.

Finish one thing to the end before starting the next. A half-made land is worth nothing; one perfect area is a game.

## 4. The method, for anything

1. **Read** its Velscour version: the sprite, the code, the design note (`velscour/docs/`). Write down in a line what makes it *it*.
2. **Make** it with the tools that are here. Do not write a second tool for a job one already does.
3. **Look** at it: in the review viewer, then in the game at 1280x720 and on both phone shapes.
4. **Critics** ([`critics/BRIEF.md`](critics/BRIEF.md)). Fix, show again, as often as it takes. Two rounds without approval: rework it from the start. Nothing is cut.
5. **Test**: the checks named in its section below, then `syntax.mjs`.
6. **Write it down**: `STATUS.md`, and this directory if a rule changed. **Commit and push** small, whole steps.

Work that does not depend on other work runs side by side (several agents, each owning its own files; say in the brief which files are theirs).
A cloud machine has 4 cores: three browsers at once is the limit, and pictures at `q=high` are taken alone.

## 5. How each thing is added

### A new area
1. **Mood** in `src/world/moods.js`: moon, sky, fog, low mist, exposure, tint. Decide the *one* light idea first (style guide, "Light").
2. **Kit** in `src/world/kits.js`: floors (three painted surfaces), brick, walls with weights, posts, broken posts, torch, breakables, chest, lamps, `rooms` (one function per kind of room), `packs`, first and last room.
   A kit needs at least 6 walls, 4 posts, 12 props, 8 kinds of room. A room is a *scene* with a reason (a crypt, a choir, an organ loft), never a scatter of props.
3. **Models** for it ([`FORGE.md`](FORGE.md)); what glows on them goes in `GLOW` (`build.js`), what burns in `CANDLES` (`wicks.js`).
4. **Foes**: at least six kinds that belong to the place, each with a different job, and one guardian with three phases.
5. `node tools/tests/area.mjs`; `node tools/review/area_shot.js out 3 0,2,4,6`; then watch auto-play walk it start to end on three seeds.

**A long moving place (train, airship, siege line)** is an area whose rooms stand in a row and whose *drop* moves: the kit sets `drop` scenery and wind; the generator is the same.

### A new foe
Model by [`FORGE.md`](FORGE.md) → numbers in `src/data/foes.js` → body language in `src/anim/creatures.js` (stance, gait, chains, clips, at least two attacks, two deaths, a stagger) → voice in `audio.js` → entry in
[`BESTIARY.md`](BESTIARY.md) → packs in the kit. It must be told apart from every other foe **by its outline alone**, at 80 pixels high, and it must do one thing nobody else does.

### A new skill or a class's book
[`SKILLS.md`](SKILLS.md). Every skill gets its own look, its own gesture, its own sound. `unique.mjs` and `looks.js` decide, then your eyes.

### A new armour set
One dressed figure on the common body plan (`tools/meshy/assets.py`, route `set`). `intake.py` cuts it into six pieces (helm, shoulders, chest, gloves, legs, boots); any piece fits any hero.
Then `tools/review/wear.sh` puts it on four different bodies, running and swinging. Critics judge the set **and** a mixed outfit.

### A new weapon, shield or off-hand
Upright, grip at the origin, blade along +Y, edge to −X; shields face +Z. Register in `src/data/hands.js`, name in `items.js`, icon by `tools/review/icons.js`. Forge it from our own parts (`tools/forge/graft.py`) before paying for one.

### A person of the town
Their first-game portrait and lines are the brief. Everyone has a job they can be seen doing, a home, and something wrong with them.

## 6. When is it done?

| Thing | Done means |
|---|---|
| Model | three approvals on record; under its budget; no holes, no floating parts; seen in the game |
| Skill | own look, gesture and sound; `unique.mjs` and `looks.js` clean; readable at game distance in half a second |
| Class | 36 skills, signature, forms; auto-play lives through an area at its level within the pace of the others (`bal.sh`) |
| Area | 200 seeds walkable; three watched to the end; 60 frames a second on a good phone at `mid`, 30 on an old one at `low` |
| Screen | 390x844, 844x390, 1280x720; every button 44 px or more; nothing under a notch or a thumb |
| Release | all tests, no console errors, a five-minute watch on each phone shape, `STATUS.md` true |

## 7. Money and safety

- Meshy credits belong to the owner. Prices are in `FORGE.md`; say what a batch will cost and what is left before a big one, and get their word for anything they have not already agreed to.
- Prompts to outside services carry no names: not the game's, not the owner's, not a character's owner.
- `velscour`, `bm`, `velscourtactics` are read-only here. Copy, never write.
- Never commit raw downloads, keys, tokens, account details or signed links.
