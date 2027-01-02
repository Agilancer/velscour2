# The style guide and the directive

One page for everything a Claude session needs to build **Velscour 2** the way it has been built so far. **Part one** is the directive: what the owner wants, the order of work, how each kind of thing is added, when it is done.
**Part two** is the style guide: what the game looks, moves, sounds and reads like, with the numbers. **Part three** is what twenty rejected heroes and three rounds of critics taught us.
**Each craft has its own guide, with numbers, tables and a checklist: [`style/README.md`](style/README.md)** (characters, enemies, animation, abilities, gear, level assets, level textures, level layout, light and colour, gore and effects, interface, sound, words, game design). This page is what they have in common; where it is less exact than the guide, the guide holds. Pictures of the standard: [`look/README.md`](look/README.md).
How to work day by day, the tools, and where everything stands: [`HANDOFF.md`](HANDOFF.md). The name is always **Velscour 2**, never "II".

- [Part one: the directive](#part-one-the-directive): 1 the owner's words · 2 the game · 3 the order · 4 the method · 5 how each thing is added · 6 done · 7 money and safety
- [Part two: the style guide](#part-two-the-style-guide): five sentences · colour · light · surfaces · shape · architecture · movement · animals · gore · magic · sound · words · the interface · the camera · the two tests
- [Part three: lessons](#part-three-lessons): models · paint · motion · cloth · hands · interface

---

# Part one: the directive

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
- "Work **only on the animations, rigging and poses** of the characters! I want the **3 critics with 30 years experience in videogame model design, model animation, and character art design** to give detailed feedback which you will use to **iterate until they approve**."
- "Make sure all the **pets** have proper rigging and animations too." "All the spells and abilities top notch."
- "**Make new stuff or kitbash stuff** to make new areas and additional armor sets! We need **TONS OF CONTENT** too!!!"
- "An option to add **highlights** around enemies and the player, pets, etc."
- "Make the numbers scale properly, even at the highest levels with the best gear", "all the enemy fights fun, interesting" and able to "scale up if the same area is played on higher and higher difficulties"; "a **giant spell tree like PoE**", "awesome and fun builds for each character"; "things to do while playing (critters, madness, etc.)", with "brand new fresh ideas".
- "Add whatever you think this game really needs to make it a 10/10 game." "Push PR and merge every once and a while."
- "This game is going to be an award winning, 10/10 game. TOP NOTCH!!!"

- "Please work on **optimizing the game engine and updating the UI** as well!!! Those really need work!!!"
- "Make sure you can **zoom in/out on the character with pinching/scroll wheel**, and make sure the player **outline is 1 pixel** and outlines the character/enemy/silhouette, not the textures."
- "Triple check all the architecture and make sure there's **always walls where there should be walls**."
- "How to make the perfect Diablo style action RPG but still make it **extremely unique** and stands out in the genre with its amazing graphics, gameplay, and unique spells." "Make this game insanely fun **both to play and watch** while auto play."
- "Make sure the title screen has a new **3D logo** ... Have the 3D model **dripping with blood and gruesome**."
- "Redesign the title screen a bit. Remove the arms coming up out of the blood, and have **blood dripping from the Velscour 2 models into the pool of blood below**." "If you want to put the arms back in, just make them **look cooler**, especially the one on the left. It looked **floppy and bad**." (So: arms only with real bones, tendons and a task; nothing limp on the title.) "Try again with the arms, but use the **arm models from one of the player models** so it looks better." "Make sure the arm looks **grotesque**." "Make the hands slide down further on the spikes, so it looks like it could actually be **one person** holding it." (So: two limbs in one picture belong to one body: check the reach and the width of the shoulders even when they are out of sight. And: what the heroes already have is better than what is sculpted from numbers; take it, then ruin it.)
- "First, build me out a **map of the game** with all the different areas you think should exist."
- "Be sure to write a length hand off document that explains **EXACTLY how to continue** working on this game." "Make sure you put the **tools and instructions on the repo** as well."

- "Be sure to write **precise** handoff documents and style guides/directives and have them on/baked into the repo so that **every Claude account working on the game does the same consistent work both design and art style wise**." "For character, ability design, level asset design, level texture design, level layout design, etc. **each has a style guide/document/directive**." (They are in `docs/style/`.)
- "Please **don't use the Star of David**." "**Replace it with a cool new symbol!**" (No six-pointed star anywhere, however it is drawn. The new symbol is the **Nailed Eye**: `M.circle` in `src/render/fx.js`.)
- "Make sure that brooch is **actually round on the model**." (What is meant to be round, a brooch, a clasp, a buckle, a shield boss, has a round edge in the model, at least 24 corners, not a round picture on a lump.)
- "Make sure there are **tons of destructible things in the world** like crates and pots and what not that have **physics when they break**." "AI doesn't break them very often, and **the player can break them by tapping them when the game is in auto**." "Occasionally **good items** will drop and different **crafting items** as well. **Gems for socketed gear**, etc. They will **automatically collect into the player's bag**." (Real pieces that fly, land and lie, not a puff; auto-play leaves most of them to the finger. How: [`briefs/smash.md`](briefs/smash.md).)
- "Please make a **paper doll and view the player model** when in the inventory/equip screen. Make it look like a **diablo style game** and make it look nice. The UI still needs some work. **Make it much more logical and do some research before updating it.**" (The hero stands lit in the middle, every slot lies where the thing is worn. What was read and what follows from it: [`style/interface.md`](style/interface.md).)
- "And have **the game start in Herrington Hollow**! Make the **character select screen look nicer** and make sure **the logo isn't going over the player model** in portrait mode." (A new hero wakes in the town; the name of the game never touches a head at any size.)
- "And **Homunculus is an African American man**. Look at him in bm, Velscour, and Vesperwrithe." "Make sure he has the same **pink scarf**." "You can take him directly from bm with **all his animations and his smithing station** if you want." (The smith of Herrington Hollow is the man from bm, whole: his face, his beard, his scarf, his yard and his day's work.)
- "**Completely start fresh with his animations** and use the attached animations for him" (the Paladin; the pack is *Pro Sword and Shield*). "**Modify his rigging if need to and make sure the animations fit his body**." "Show me **before and after** of the animations in the animation viewer. Use the critics feedback to **iterate until they approve**." "Make sure he looks **10/10 award winning game amazing**", and "take notes as you'll probably need to do similar things when applied to the other characters." (Done on 27 December 2026: he moves afresh and all three critics approved him in round 13. The same day, asked for free recordings that fit him: "**Utilize Rokoko Studio** within blender", and "use the critics for approval for everything, then show me the comparison to the original model": eight moves came in that way. How it is done, for him and for the next heroes: [`briefs/paladin_state.md`](briefs/paladin_state.md); the viewer is `tools/review/compare.mjs`.)
- "Make sure when he's not in combat, he's **stowing his weapon on his hip and his shield on his back**." (Said of the Paladin; he is the first who does it. The rule for every fighter: [`style/gear.md`](style/gear.md), "Stowed". A weapon in the hand means that somebody is about to be struck.)
- "**Start building out all the procedurally generated levels/areas** as laid out for the rest of the game. **Use blender MCP to create any assets** you might need. Try to make **each area look unique and have it's own feel**. Push PR and merge as each area is completed. Show me pictures of the areas before you merge them too, but don't wait for me. Be sure to use the critics lined out in the guides." (One area, one folder, one pull request; pictures go out before it is merged, nobody waits for an answer.)
- "**Create brand new and unique enemies for these areas as well!** Make sure to create **lots of enemies** to populate all the new areas." (At least seven kinds and a guardian for each place, no recolours, no borrowed bodies.) "**Use more sub agents**." (Lands are built side by side, a helper and a worktree each.)

- "Make sure **Demon Lord Velscour has literally 1,500 brand new quippy one-liners** to display on screen for every time the player levels up." "**Random**", and not one may "say anything specifically about the level the player has reached". "Make sure it's **displayed on the screen in a really cool way**." "When I say 1,500, I MEAN 1,500." (`src/data/taunts.js`, `src/ui/velscour.js`; `tools/tests/taunts.mjs` counts them. None is from the first game.)
- "Make sure there are **tons and tons of different quests** the characters can pick up in Herrington Hollow, Bellmourn, and whatever other towns/characters/outposts/etc. that you might run into that serve as **small quest hubs in the middle of areas, between areas**, etc. Make sure there are **spectacular stories, characters to interact with, fun open world scenarios that you have to interact with, world bosses, huge standalone boss fights**, etc." "Make sure the **critics review all the writing, the quests, the quest mechanics**, etc." "**Research them THOROUGHLY** (Diablo 4 and Path of Exile 2) and apply what you learn to this game, **alongside your own unique ideas**." "Be sure to **document EVERYTHING you do**, and make sure it's in the repo." "Make sure the writing in the quests is **top notch, 10/10 award winning stuff, with riveting characters and storylines**. Make this **an epic beyond epics bringing down the Demon Lord Velscour once again!**" ([`STORY.md`](STORY.md), [`QUESTS.md`](QUESTS.md), [`WAYSIDES.md`](WAYSIDES.md), [`LAIRS.md`](LAIRS.md), [`GRATEFUL.md`](GRATEFUL.md); the skill `new-quest`.)
- And from the first game, still standing: "Make sure your character **isn't given quests to travel 9 miles just to kill a guy, and run back**, and crap like that. Have **small outposts and camps throughout the world with different NPCs**."
- Of the same lines, later: "Make sure **4 comedy writers, each with their own unique take on humor**, read over and critique all the quips", and "if they **reject them for being dumb or unfunny** (any of the 4 critics) have the 4 critics help write new jokes too". "This is an extremely violent game, this can have **adult humor** in it. **Crude and dark humor are encouraged.**" "**Army of Darkness style humor too**": the swagger and the splatstick of it, never a line of it.
- "I really **don't like the \"betting\" or the roguelite elements** you added to the game. **That's not what this game is about.** I want things like **Madness and what not from the original velscour game**." (29 December 2026. Never again a stake, a choice of three modifiers, a run that starts over.)
- "If a player was **most recently playing online, and they hit continue**, I want it to bring them to the **online character selection**." "Make sure to add some **new ideas**, and add **more \"critters\"**. I don't see enough of them. And make sure to **explain the box/terrain breaking with taps/clicks** as well."
- "I think the **life and mana orbs** on the screen are **too big on mobile**. Make them smaller so they aren't covering as much of the screen. Make sure to **have critics give feedback**."
- "Make sure the **fire looks real and uses particle effects** and what not." (29 December 2026. A flame is never a cone or a drawn curve: tongues from the sprites, embers, smoke, a light that flickers with it.)
- "Why does the game looked **washed out, especially the characters**? It's like the **gamma has been turned up** or something. This is supposed to be **really cool looking with neat effects**, but it's just washed out **bright on bright**." "**The player models more than anything**." (29 December 2026, later the same day. Less glow and lamp haze, a deeper exposure, more contrast, and half of the lift on the paint taken back; the sharpening stays. `GRADE` in `src/render/post.js`, [`style/light_and_colour.md`](style/light_and_colour.md). Between "too dark" and "washed out" lies this: deep blacks around the hero, light on the hero.)
- "I don't like the paladin having his **hand on his weapon when it's put away**." (29 December 2026. At peace both hands are free and hang: [`style/posing.md`](style/posing.md), "At peace".) "Could you **increase the detail in the face**? Try to pull the original model skin if you can", "since the game now does **closeups for cutscenes**." "**Sharpen the texture more than anything.**" "**Sharpen face on ALL characters.**" "And make their textures look nicer overall too. They seem **too dark in game**." (Everybody's paint is lifted and sharpened as it is read, the face most, and the hero's own skin is read at its full size: `FINE` in `src/core/glb.js`, [`FORGE.md`](FORGE.md), "The paint pass".)
- "Make sure the **weapons don't go through their bodies, nor do their limbs**." "Make sure their bodies **don't bend and twist unnaturally** either." "Check positioning of all weapons, make sure they aren't being **held weirdly**. Double check the **barbarian** and the direction the axes are held. Make sure they are **hitting with the blade of the axe**." (`inside`, `door`, `stowed`, `wrists`, `elbows`, `whips`, `hafts`, `arrives`, `edges` in `tools/tests`; after any change of a blow of the Barbarian: `edges.mjs barbarian write=1`, twice.)
- "**The character that you interact with after homonculus** needs significantly more animations as well." (Read as Wenna Tolliver, the carrier of Gallows Road, whose quest follows his: thirteen acts of her own in `src/live/folk.js`.)
- "Look at **all the monsters** in Velscour 2 and start **replacing the worst looking of enemy and boss models**." "Have **multiple critics** look at it, and if it doesn't pass their inspection from **16 different angles**, use the **free model regeneration** until it passes the critics." "**Use Blender** to work on the models afterwards." "Make sure you modify any issues with **animations and the skeleton** and make sure **everything is perfect in the game**." "Show me **before and after**." (31 December 2026. Bodies come from Tripo Studio; the free regeneration is a button in the Studio that only the owner can press, so a session says which model needs it and why. The way from there into the game: `tools/tripo/`.)
- "You can **palette swap the skins** and **change them a bit** after the fact to get **even more enemy variants**." (31 December 2026. This loosens "no recolours" above: several foes may share one bought body, but each gets a new skin *and* a changed outline: other proportions, other things growing on it or carried, another way of moving. A new colour alone is still not a new foe.)
- "Just to add more, **use all the credits**." "Make sure there are **plenty of zombies and zombie variants**." "**Don't put the zombie kids in this game. But everything else, yes.**" (31 December 2026. Forty-six bodies from the Studio; the walking dead, `src/lands/walking_dead`; and leave to bring over every enemy of `bm`, except children.) "What about **all the enemies from velscourtactics**?" (They come too, after `bm`.)
- "Make sure to **go over all the new monsters you're importing with the critics, fix/add animations**, etc." (31 December 2026. Nobody borrowed comes in on trust: three critics, 8 or more from each; a walk, two attacks, a deed of its own, hurt, three deaths, a voice and a home.)
- Of the review of the models: "view the model from **16 different angles** when examining it. **Look at all animations.**" "Build a quick **animation viewer** ... so I can compare the **before and after**, and be able to **turn on and off the before/after view with a simple click of a box**." (`tools/review/blend.mjs` and `blend.py` carry the game's motion into Blender; `tools/review/compare.mjs` has the tick box.)
- "Be sure to go on the internet and **research how to properly draw characters for action RPGs like Diablo 3, Diablo 4, and Path of Exile** before doing any more work." "**THOROUGH RESEARCH. READ PAPERS, ARTICLES, AND JOURNALS.**" "Go read articles on how to properly **animate weapon swings**. Articles, journals, papers, anything on animating 3D weapon swings for videogames. Read a dozen articles before returning." "**Swings, stabs, wandings, staffs**, research all the weapon types and how to animate them." "Go over everyone again now that you've done research and **FIX everything**." "Fix all the 'still wrong, by the tests'." (What was read and the rules that follow: [`research/weapons_in_motion.md`](research/weapons_in_motion.md). Nobody touches a blow or a skill before reading its part one.)
- "There really needs to be **something besides the green/purple/red outlines** that make the players, NPCs, and Enemies **pop out from the background more without looking washed out**." "Just turn it **off by default, leave the outlines in the game**." "Go on the internet and **research what other games do** ... **SPECIFICALLY ACTION RPGS LIKE THIS GAME**." "**Use blender MCP and Kiln for all 3D modelling work.**" (2 January 2027: `POP`, [`research/readability.md`](research/readability.md).) The same day the owner had a list of ten recommendations built: mana, the dodge, loadouts, turned blows, two buttons on a phone and the rest ([`STATUS.md`](STATUS.md)).

If a later message from the owner changes one of these, change it here in the same commit.

## 2. What the game is

You pick one of twenty exiles. They walk out of a ruined temple and across thirteen lands, one generated area at a time, killing everything, getting stronger,
changing clothes. You can put the phone on the table and watch, or take the stick. **Watching must be as good as playing**: that is why the camera, the
deaths, the light and the loot get more care here than in a game that is only played.

- **An area** is rolled from a seed: rooms, ways, props, lamps, packs, a guardian, a way out. Same seed, same area. It takes 5 to 24 minutes on auto-play.
- **The world** (`src/data/world.js`) is fixed: 13 lands, 235 areas, who guards each, what connects. `src/data/legacy.js` lists every place and scenario of the first game and where it now lives.
- **The town** is Herrington Hollow. Between areas you come home, or walk straight on.

What it takes from the genre and what it refuses, with the reasons: [`RESEARCH.md`](RESEARCH.md).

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
6. **Write it down**: `STATUS.md`, `HANDOFF.md`, and this page if a rule changed. **Commit and push** small, whole steps.

Work that does not depend on other work runs side by side (several agents, each owning its own files; say in the brief which files are theirs).
A cloud machine has 4 cores: three browsers at once is the limit, and pictures at `q=high` are taken alone.

## 5. How each thing is added

The steps; what it must look and feel like is in the guide of the craft ([`style/README.md`](style/README.md)).

### A new area
1. **Mood** in `src/world/moods.js`: moon, sky, fog, low mist, exposure, tint. Decide the *one* light idea first (part two, "Light").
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

### A pet or a servant
Its skeleton is one short description in metres (`tools/pets/bones.py`), bound by `tools/pets/rig.py`; its body language a definition in `src/anim/beasts.js`, `oddbeasts.js` or `servants.js` with idles, attacks, an arrival and a leaving of its own.
`node tools/tests/pets.mjs only=<name>`: feet slide under .1 m/s, no joint turns more than 60 degrees in a picture. Then film it.

### A scenario (train, airship, siege, climb, great hunt)
A brief first, in the shape of [`briefs/train.md`](briefs/train.md): the first game's version, the place, the world going by, **the danger that is only here**, the foes, the guardian who fights with the place, the money. One finished before a second is begun.

### Something to do while it plays itself
It costs nothing to ignore, pays a little to whoever joins in, never blocks the fight, and the hero does a fair part of it alone. It goes into the Vigil (`src/live/`), takes its turn in `beat()`, and obeys the option how often to ask ([`SYSTEMS.md`](SYSTEMS.md)).

### A quest
A person, a want, something in the way, and a deed that could go wrong. The deed first, then the words. It is done where it is given. [`QUESTS.md`](QUESTS.md) says how it is written down, [`STORY.md`](STORY.md) what it is part of, [`critics/quests/BRIEF.md`](critics/quests/BRIEF.md) who has to like it; the skill `new-quest` is the order of work.

### A screen of the interface
Part two, "The interface". Then `node tools/review/ui.js <outdir> size=390x844`, `size=844x390`, `size=1280x720`, and look at every one.

## 6. When is it done?

| Thing | Done means |
|---|---|
| Model | three approvals on record; under its budget; no holes, no floating parts; seen in the game |
| Skill | own look, gesture and sound; `unique.mjs` and `looks.js` clean; readable at game distance in half a second |
| Class | 36 skills, signature, forms; auto-play lives through an area at its level within the pace of the others (`bal.sh`) |
| Area | 200 seeds walkable; three watched to the end; 60 frames a second on a good phone at `mid`, 30 on an old one at `low` |
| Screen | 390x844, 844x390, 1280x720; every button 44 px or more; nothing under a notch or a thumb |
| Anything | the checklist at the end of its guide in `docs/style/`, point by point |
| Release | all tests, no console errors, a five-minute watch on each phone shape, `STATUS.md` true |

## 7. Money and safety

- Meshy credits belong to the owner. Prices are in `FORGE.md`; say what a batch will cost and what is left before a big one, and get their word for anything they have not already agreed to.
- Prompts to outside services carry no names: not the game's, not the owner's, not a character's owner.
- `velscour`, `bm`, `velscourtactics` are read-only here. Copy, never write.
- Never commit raw downloads, keys, tokens, account details or signed links.
- What a player's page may load: only what is in the repository. No script, font or picture from anywhere else.

---

# Part two: the style guide

The look has a name: **Grim Nocturne**. A church at three in the morning, after something happened in it. Realistic, painted, wet. Never cartoon, never clean, never neon.

## The five sentences

1. **Dark is the canvas, light is the subject.** Most of the picture is deep blue-black; what matters is lit by something you can point at.
2. **Everything was beautiful once.** Gilding under the grime, lace under the blood, a saint's face under the moss.
3. **Horror is anatomy gone wrong for a reason.** A choir whose ribs became organ pipes. Never random spikes, never "a big spider".
4. **Weight.** Steel drags, cloth lags, bodies fall like bodies, blows stop on bone.
5. **Every screenshot could be the cover.**

## Colour

| Role | Colours | Share of the picture |
|---|---|---|
| Night | blue-black, slate, cold moon | 60% |
| Stone and cloth | grey-brown, bone, tarnish, oxblood, rotted green | 25% |
| Fire | candle gold, forge orange | 10% |
| Blood | `#6b0a08` when thin, almost black when deep, wet highlights | always somewhere |
| Magic | one hue per class, never two | only while it happens |

- Model paint: lightness .18–.45, saturation under .45, except blood, gilding and gems. `tools/borrow/measure.py` prints a model's numbers beside ours.
- **Pure white and pure black are not paint.** Bone is yellow-grey. Black cloth is dark blue or dark brown.
- Loot colours are the genre's: white, blue, yellow, orange, green for sets. Nothing else in the world uses those four as flat light on the floor.

## Light

- Every area has **one light idea**, written in `world.js` (`light:`). The temple: moonlight falls in through the broken roof; candles hold the rooms; red glass where it is wrong.
- Moon from behind-left, cold, casts the long shadows. Lamps are warm, small, many, and flicker each in their own time. Something red marks danger.
- Fog glows round every lamp. The mist lies low and is coloured by the blood of the place.
- Emissive things **light their surroundings**. A glow without a lamp beside it is a sticker.
- Flash with restraint: a spell lights the walls for a tenth of a second; it never whites out the picture. At most one full-screen shake a second, and settings can turn it off.

## Surfaces

- Painted by hand in feel, physical in behaviour: colour, normal, roughness, metal, occlusion. Roughness carries the story (polished by hands, dulled by soot, slick with grease).
- **Old damage has direction.** Rust under rivets, wax down from the flame, blood away from the wound, dust on top faces.
- Floors: big shapes first, then cracks, then dirt; two scales of the same paint laid over each other so it never tiles visibly.
- What is spilt stays. The blood map (`gore.js`) wets stone, props, cloth and people alike.
- Texels: 1K for people and foes, 2K for guardians, 512 for hand props. Nothing blurrier than its neighbour.

## Shape

- **Read from above.** The camera looks down 52 degrees through a long lens (27°) from 22 metres or more, so everything is drawn almost without perspective, as in the old games. Shoulders, heads, weapons and cloaks are the character; shins are not. Exaggerate the top third by a tenth.
- One big idea, two supporting ones, then rest for the eye. If everything is detailed, nothing is.
- Heroes stand 1.75–2.0 m, broad and grounded. Common foes about the same, thinner. Heavies 2.4–3 m. Guardians 3 to 4.7 m, a head taller than anything else in the place.
- **Faces.** Eyes level, both the same size, looking the same way; a jaw, a real nose, lips that close; no melted ears; skin with pores and dirt, not plastic. Every hero's face is checked at arm's length, from the front and both three-quarters. The Paladin's twice.
- Weapons are 15% bigger than life and have a story: the nail that crucified him, the bell that would not stop.

## Architecture

- **There is a wall wherever a wall should be.** Every edge of every floor ends in something with thickness: a wall, a low wall, a parapet, a balustrade, a fence, rock, a drop with a kerb. Posts at the ends, corners closed, no hole a body fits through, nothing that hangs in the air. `node tools/tests/walls.mjs` walks round every edge of every land; `tools/review/arch.js` shows it in plain light.
- Tall on the far side, low on the near side: the walls that face the camera are cut down to what does not hide the fight, but they are *there*. A wall that opens for the camera closes again.
- Each land builds in its own way (dressed stone, bone, timber, dry stone, basalt, ice) and says so in its floors, posts and copings as well. Flat surfaces are broken by courses, buttresses, niches, wear at hand height, damp at the foot.
- A room is a scene with a reason: somebody used it, something happened, it has been left like this.
- Doors, arches and stairs are for people 1.8 m tall. If a thing looks like a toy beside the hero, it is the wrong size.

## Movement

- Feet stay where they are put. Stride comes from true speed (`rig.js`), so nobody slides.
- Every blow: wind up, whip through, **stop on contact**, recover. The stop (`hitstop`) is what makes it hurt.
- Classes are told apart by gait with the lights off: the Barbarian leads with the chest, the Rogue with the knees, the Necromancer does not hurry.
- Cloth, hair, chains, bells and hanging meat always follow late.
- **At peace the weapon is stowed, in a fight it is in the hand.** The mace on the hip, the shield on the back; drawn when an enemy is near, and drawing never holds up a blow ([`style/gear.md`](style/gear.md)). The Paladin first.
- Foes move wrong: a joint too many, a head that arrives after the body, a pause where a person would not pause. Each in its own way.

**Numbers to begin from.** A light blow .38 to .55 s, a heavy one .7 to .95 s; the hit between .12 and .42 s; anticipation a third, whip a tenth, the rest a hold that still moves. Walk cycle 1.0 to 1.15 s, run .60 to .72 s. Counter-swing of the arms 8 to 15 degrees over the held pose. Shoulders turn 12 degrees and hips 5 in the smallest blow.
Two heroes must be told apart by their outline alone at 100 pixels, standing, walking, striking and dying. No clip is shared between two classes, nor its mirror, nor its retimed twin.

## Animals

A wolf is a wolf: gait by true speed (walk, trot, gallop), a paw that is down belongs to the ground, the back bends before the legs reach, the head stays level while the body works. Each has idles out of boredom, a way to arrive and a way to go.
Never a scaled copy of another animal, never a prop that slides.

## Gore

- Every death is one of: cut in two, taken apart, burst, frozen and shattered, burnt to a frame, dissolved, crushed flat, or simply dropped, and it **follows from what killed them**.
- Limbs keep their skin and show meat and bone at the cut. Pieces bounce, roll, bleed and lie there. Blood is dark, wet and glossy, sprays along the blow, runs on walls, drips off things, prints under boots.
- Heroes get bloody and stay bloody until they rest.
- Not gore for a wink: no gags, no smiley intestines, and never anyone under age, nor sexual violence.

## Magic

- A spell is **stuff**, not light: wax, iron, glass, ash, teeth, sap, wire. Then the stuff glows. Each class has its own materials ([`SKILLS.md`](SKILLS.md)).
- One idea per spell that a player could draw on a napkin.
- It leaves something behind: a scorch, a rime, feathers, holes in the floor.

## Sound

Close, dry, heavy. Bells that are not quite in tune. Choirs that are not well. Meat, not cartoon squelch. Every skill has its own phrase; every foe announces itself by ear before it is seen.
Silence is part of the mix: between packs you hear wax drip.

## Words

- Names are plain English with a wound in them: *The God Under the Lintel*, *Weeping Sky*, *Blood Tithe*. No apostrophes in the middle of words, no "of Doom".
- Flavour text: one or two dry sentences, from someone who lives here. Funny only by being true.
- Buttons say what they do.

## The interface

**One material language: iron, bone, old gold on near-black, sculpted under one light.** The frames are rendered from real geometry (`tools/ui/frames.py`, in Blender) so that a button belongs to the same world as a sword. Blood red is the only loud colour and means *yes* or *danger*.

- **Type.** Blackletter `Grenze Gotisch` for titles and the dead; `Cinzel` bold for names, labels and numbers; `Alegreya Sans` to read. Nothing under 13 px except a number in a badge. No letter-spaced capitals, no small labels above headings.
- **Colours** (`:root` in `css/game.css`): ink `#efe0c4`, dim `#ab967c`, gold `#d9a441`, bone `#ffe9b8`, edge `#5a3d22`, ground `#0a0605`. Better is `#8fdc8a`, worse `#ef8474`. The class colour (`--c`) tints a face, a gauge, one light, never a whole panel.
- **The pieces** (`assets/ui/frame/*.webp`): `orb_life` (horned skull, ribs), `orb_mana` (a stone saint's head, wings), `ult` (a ring of nails), `mini` (the map's ring), `seal` (every round button), `slot` (every skill and worn thing), `panel`, `card`, `btn` (red: does it), `chip` (dark: also possible), `rule` (the skull ornament under a title), `boss`.
  Panels, cards and buttons are nine-slices (`border-image`). A new control uses one of these pieces. If it needs another, add it to `frames.py`, same materials, same lamps, and run `pack.py`.
- **The picture is the game.** The middle third is always free. What is told in passing (loot, notices, debts) sits at the left edge, three at most. A call ("The Ruined Temple") stands in the upper quarter with the ornament and goes in under three seconds. Words over the picture never lie on each other: loot labels push apart, numbers step out of the way.
- **Portrait:** skull bottom left, saint bottom right, two rows of three skills between them, the great skill above; flask and Auto over the orbs; the map top right with its buttons in a column under it; the hero's face, name and gauges top left.
- **Landscape and desktop:** orb, three skills, the great one, three skills, orb, in one row at the bottom centre; flask left, Auto right; the buttons in a row beside the map.
- **A panel hides everything behind it** (`#ui.reading`). Title in the middle over the ornament, gold left, close right, always in the same place. The bag is the exception that proves it: the hero stands alive between five things on the left and five on the right.
- **Every choice explains itself:** what it is, what it does in numbers, what changes against what is worn, line by line, green and red. One red button says exactly what will happen; a grey one is the alternative.
- Touch targets 44 px or more, safe areas respected, everything reachable with one thumb. Focus rings stay. `prefers-reduced-motion` is obeyed.
- Icons of things are photographs of the real models (`tools/review/icons.js`), faces too (`tools/ui/faces.js`); skills are the first game's painted icons.

## The camera

- Isometric, 52 degrees down, 27 degree lens, 22 m or more away; it never turns by itself. Pinch, wheel and trackpad go from the hero's face (.22) to half the hall (1.5), and the game remembers where the player left it.
- What stands between camera and hero thins or opens (`thin()`, `uVeil`); an outline one pixel wide round the whole silhouette, never round textures, shows who is hidden. Players choose for whom: hero, enemies, champions, pets, loot; never, when hidden, always.
- Shake is for finishers, champions and guardians. The punch-in on a great blow is under 5% and over in .3 s.

## The two tests

- **The squint test**: half-close your eyes at a screenshot. Hero, danger and way out must still be there.
- **The neighbour test**: put the new thing between two things that are already in the game. If the eye stops on it for the wrong reason, it goes back.


---

# Part three: lessons

What the critics (twenty years each of characters, creatures, technical art) said again and again. A new model that ignores one of these comes back.

## Models
- **Upper third first.** The camera sees head, shoulders, weapon, cloak. Put the idea there, make it a tenth too big, and leave the rest quiet.
- **A thing bolted on must grow out of something**: horns out of a plate, a crow on a shoulder, wings out of the back's straps. Same texel density as the body, 24 or more segments on rounds, a bevel, a second tone, a visible root. What hovers is taken for a mistake.
- **One skin that should be several** is the great fault of generated bodies: boot fused with hem, calf with kilt. `tools/forge/part.sh` runs last on every new body. Look at the legs in the walk and the run afterwards.
- **Whole at the level the game draws**: `resheet.py --survey`. A phone shows the third level; torn far levels were the other half of what looked "janky" in the foes.
- **Relief the right way up**: `relief.py --add` after every build. Creases lit inside out look like facets and black slits, and were most of what looked "janky" in the foes.
- **Faces are looked at from arm's length** in the hall of heroes: eyes level, seams blended by hand, no stains on beard and throat, hair roughness .75 without blue mirror edges.
- A mannequin in the gear is never the hero. If the first game's identity is lost (headgear, colour, weapon, mood), it is a REJECT however good it looks.

## Paint
- **One big calm colour, one loud small one.** A loud colour in more than two places is confetti on a phone.
- **A mask ends where the cloth ends.** Dye that fades out over a shoulder looks sprayed on. Leather stays leather, brass stays brass. Saturation under .45.
- The inside of cloth is the outside times .4, roughness .9. Pale blue linings are the back light on unpainted faces.
- Trousers and boots lifted a little (middle tones +15%): a hero whose legs are black is half a hero at phone size.

## Motion
- Weight goes over before the foot moves. Only the arm strikes = nobody strikes.
- After the first contact with the ground a body is limp: gravity in world space, limits off, clamped to the floor. On the knees, the lowest point touches the ground in every frame.
- What a dead hand drops falls with real gravity, one bounce, and lies flat.
- Long things stay out of a cone of 20 cm round the face for longer than .15 s.

- Both arms flung up and held says nothing: at most two skills of a hero may do it. The greatest skill has the greatest gesture, and the name of a skill is a promise the body keeps.
- Nothing stands still for longer than .3 s, neither after a hit nor in a beam nor in a whirl.
- The dead do not stir. What has come down stays where it fell.
- No hand turns more than 60 degrees from one picture to the next.
- **What is held after the hit is what the eye keeps.** Two deeds that end alike are one deed, whatever came before: each has an ending of its own.
- The damage falls where the weapon is, not where the count says: look at the picture of every hit.
- A hero is seen running more than doing anything else. Judge that picture first, from the game's camera: who is it, and what does he hold?

## Cloth
- Front flaps stop at 25 to 30 degrees, sides and back at 45 to 50. Double the damping you think right. The wind of running pushes back, never up. A tail has at least three bends and comes to rest.
- Trousers hang on a belt: near it they go with the hips, not with the thigh, or a long step opens the man. Under a coat there are breeches.

## Hands
- What is held sits in the palm, measured, 100% in place; only its angle may lag. What hovers may be 10 cm late, never in front of the head.
- A palm turned up spreads its turn over the forearm (a third, two thirds). A wrist that takes it alone wrings out like a cloth.
- Shields have a back, a strap and a grip; no fist comes through the front.

## Interface
- What is beautiful at full size must survive a fifth of it: thicker rings, brighter edges, fewer parts.
- Boxes with thin gold lines on black are what every such game looks like when nobody has designed it. Sculpt it.
- Two texts on the same spot are a bug, not bad luck.
