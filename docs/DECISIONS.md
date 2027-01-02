# Decisions

Why things are as they are, so that nobody undoes one by accident. One line each, newest at the bottom of its part. To change one: say so to the owner if it is theirs, write the new line, strike the old one through.
**O** = the owner decided. **S** = a session decided; it may be changed for a better reason than the one given.

## What the game is
- **O** From area to area, each rolled from a seed. No endless dungeon.
- **O** Plays itself; the player may join in at any time. Phone first, both ways up.
- **O** Every class, foe, place and scenario begins from its version in the first game; the Vampire is the one new class.
- **O** "2", never Roman numerals.
- **O** What fails is repaired until it works, never removed.
- **O** Gore is never toned down.
- **O** No six-pointed star anywhere: no two crossed triangles, on a floor, a spell, a suit, a wall or an icon. `style.mjs` looks for it in the code; pictures and models are looked at.
- **S** The mark of the game is the **Nailed Eye**: a slit eye, held open by seven nails, weeping, in a crown of briar. It is `M.circle`; it lies on the sanctum floor and under what is called up. It takes its eye and its thorns from the title.
- **S** 13 lands, 235 areas, one road through them (`src/data/world.js`). Scenarios (train, siege, airship, climb, hunt) are places on that map, not modes.
- **S** Difficulty is *Nights*: the same place again with higher numbers **and** more packs with a trait, more ambushes, a guardian who has learnt something. Numbers alone are not a new fight.
- **O** No betting and no roguelite elements: "That's not what this game is about." **S** So the Bookmaker, the bargains with horns, the Laws one chose between and the rows of debts are gone; Madness, hunting and burrowing packs, ambushes and cursed chests from the first game stand in their place. Fortunato's sack in the town stays: it is a trader of the first game.
- **O** Madness as in the first game. **S** Auto never presses it: it is the one great thing that belongs to the hand.
- **O** Auto wears its upgrades where it finds them, and the road and the enemies are evened out (30 December 2026). **S** So a place is never more than one level under or over the hero, and rises with them: before, the first temple gave nine levels and its guardian fell in a quarter of a minute. The price: an area takes longer, for packs are bigger at a higher level. The player can pin a piece ("Keep this on").
- **S** Death costs a Grudge and half a minute, no walk, no loss: a game one watches must not punish watching.
- **S** Nothing is sold for money, nothing waits for a clock.
- **S** The Barbarian has 130 life at the start, not the 110 of the first game (30 December 2026). The class screen says that nobody has more life, and of those who fight hand to hand nobody withstood less at level 30.

## Making things
- **O** Every place of the world first gets a version one can play, then the critics go through them one by one (27 December 2026; `briefs/quick_land.md`). A quick place is merged with the sentence that no critic has seen it.
- **S** Pictures and walks are made on the graphics card of the machine where there is one (`tools/tests/lib.js`; `GL=soft` for the processor): the owner asked for it.
- **O** All Meshy credits may be used; three critics on every model; sister repositories `bm` and `velscourtactics` may be used, made over until nobody can pick them out.
- **O** Two uploaded FBX files and the rig kit are not to be used. The Mixamo packs are used, **converted only** (`assets/motion/*.bin`): the originals may not lie in a public repository.
- **S** Meshy's *smart topology* at about 6,000 to 26,000 triangles, painted afterwards by hand-written painters (`touch*.py`): raw textures are too bright, too even and too red.
- **S** One skeleton of 47 bones for everybody on two legs, so that a suit fits any body and a motion any wearer.
- **S** Six pieces a suit, cut by region out of one skin, no seams to hide.
- **S** Kitbash first, buy second: 61 suits, a third of the weapons, the whole train cost nothing.
- **O** The ugliest old enemies get new bodies from the Tripo Studio, all its credits may go into them, and a bought body may serve several foes if each has a new skin and a new outline (31 December 2026).
- **S** Zombies have no land of their own. They are guests: about one pack in three, two parties a visit, chosen by the seed. Why: a land of zombies would be one more land, and what the owner asked for is that there are plenty of them, everywhere.
- **O** No children among the dead, nor anywhere else among those one fights.
- **S** Relief (normal maps) is measured, not believed: many arrive upside down (`relief.py`).

## Engine
- **O** Stairs and height differences in every land, the finished ones too (27 December 2026; three pictures of another game were an inspiration for the stairs, not for the look). **S** The game goes on thinking on a flat floor and only the picture is lifted (`render/lift.js`): not one skill, foe or blow had to be touched, and nothing can fall through a stair. The land always rises away from the eye.
- **S** No build step, no framework, three.js in the repository: any session can change anything within a minute and the owner can host it anywhere.
- **O** The game goes on while it is minimized, on desktop and mobile (31 December 2026). It used to stop: "never advance a fight the player cannot see". **S** Only with Auto on or in a party: whoever steers by hand is waited for, because nobody else may sell their gear or answer for them. **S** The sound goes on too, for sound is what keeps a phone from stopping the page; it can be turned off, then an unheard hum does it. **S** A hidden phone's card is not touched.
- **S** One light grid instead of the renderer's lights: a hundred lamps cost what five did.
- **O** Deep blacks and strong colour, never bright on bright; the heroes most of all. **S** So one grade lies over all moods (`GRADE` in `src/render/post.js`), in the shaders and not in the moods: rules, sieges and a restored picture write a mood's exposure again and would lose it or apply it twice.
- **S** One blood map over the whole floor instead of decals: it never runs out.
- **S** Skill looks are words of a small language (`src/skills/kit.js`), so that 720 of them can be written, measured and told apart.
- **S** Only what is seen is drawn, only what is near is animated; the far levels of a model are made by us, not by the engine.
- **S** Outlines are one pixel round the silhouette, drawn from ids after the picture (**O** asked for exactly that).
- **S** The camera stands at a 50 degree angle, turned 45, and does not turn. Rooms, stairs, props and walls are built for that view.
- **S** On phones, smooth mode aims for 60 pictures a second even on faster displays. Leave battery mode at 30. Keep the artistic settings intact. [Measurements and reasons](MOBILE_RENDERING.md).
- **S** A phone begins with WebGL2 and earns WebGPU (29 December 2026). The owner asked for WebGPU, and then for sixty pictures a second on a phone; counted without a card, WebGPU asks twice the work. On the owner's iPhone it made 13 to 15 where WebGL2 made 44 to 57, so no rung of a phone has WebGPU until that is cured (`RUNGS` in `render/gpu.js`; `?gpu=webgpu` forces it). Desktop keeps WebGPU first. The owner may turn this round with a word.
- **S** On phones edges are smoothed in the grade, never by extra samples: a larger sharp picture is worth more there than a small soft one.
- **S** Under WebGL2 a picture is kept once: on the card. The page lets its unpacked copy go as soon as the card has it and keeps the small WebP to read it again after a lost context (`core/glb.js`). Why: a phone throws a page away for what the page holds, and the town held everything twice.
- **O** People are spoken with face to face, so their paint is half as fine again as the things around them (29 December). **S** On a phone that is their paint only: creases at half and what shines at a third, and never more than 768. Sixty people with three pictures of 768 each were two thirds of the town's memory, and the page died with them (30 December).
- **S** What was loaded and not yet seen goes to the card two pictures a frame, not all in the frame in which it comes into sight.

- **O** An iPhone or iPad hosts four, a desktop eight (31 December 2026). **S** Android and touch-first computers go on joining only: they were not asked for and nobody has measured one. **S** The phone counts its own seats, so the service on IONOS stays as it is. **S** A strained phone host draws thirty a second: a steady thirty is better for four people than sixty that stumbles.
- **S** An online room that ran out is opened again by its host under the same code, never under a new one: the invitation is already in somebody's messages.
- **O** The game is played at velscour.com/v2, on the owner's own server; GitHub keeps the code and the models (1 January 2027). GitHub Pages was full at one gigabyte. Nobody was playing yet, so heroes from the old address are not carried over and no notice is built.
- **O** Long hair disappears under any helmet (31 December 2026): "Make sure the long hair disappears when they put on a helm!!!" Three helmets that had hair of their own lost it too.
- **S** Flight is measured in seconds (1 January 2027). Keep the original 60 Hz length of a tail, interpolate missed intervals, reuse the retired points and keep the front on the missile. A change of refresh rate must neither lengthen a trail nor rub it out. The air about a strike uses the same light grid, forms, strands and particle pool on both renderers. Drop the small pieces before a warning. No new screen pass or shadow map.

## Interface
- **O** No outlines round people unless the player switches them on; they stand out by light instead (2 January 2027). The line, its colours and its menu stay. **S** Light on a figure multiplies what is there: whatever is added on top washes out.
- **S** A phone shows two buttons over the fight, not four. At most 18 numbers stand in the air, blows on one foe are added up, and none stands before the hero's body.
- **O** The hero's outline is royal purple, and every outline may have one of twenty colours. **S** All twenty are bright: a line one pixel wide in a dark shade cannot be seen in this game's dark.
- **S** In a fight the party's badge says how many are in, not the code: the code is needed when inviting, and there one touch shows it.
- **S** Orbs, sculpted iron and bone, `Cinzel` and `Grenze Gotisch`: the genre's own furniture, made by us in 3D and photographed. Flat boxes with gold lines were thrown out after the owner said the interface "really needs work".
- **S** Panels hide the world behind them: readable, and the battery rests.
- **O** Blood drips from the title into the pool below it. **S** It is alive, not sculpted (`src/ui/bleed.js`): it gathers, sags, lets go, falls straight while the word leans, and the pool is a small wave equation that answers every drop. A stream never reaches the pool whole: a rope that touches the floor reads as a pole on which the name stands.
- **O** The arms may be on the title only if they are not limp. **S** They have a task: two of them haul the thorned ring down, with a breath before the pull, a catch, a trembling hold and a slow way back. Word, ring, 2, heart and arms each move for themselves (`uPt` in `src/ui/title.js`); one stiff board has no weight.
- **O** The title's arms are a player's own arms, and grotesque. **S** They are the Barbarian's (`tools/forge/title_arms.py` cuts them from `barbarian_pitborn.glb`): bare muscle and strapped bracers read at a thumb's size. His fingers are melted together in the scan and tear when bent, so each is rebuilt as a clean tube that wears his own skin. Every wound is a rule in the arm's own measure (`tools/forge/title_ruin.py`), so it stays where it belongs when pose or size change; the two arms are ruined in different ways, never mirrored. Below the bracer there is one closed sleeve of skin, because his own mesh is torn there by armour and harness. **O** Both hands belong to one man. **S** They hold the ring low, the elbows stand out, the upper arms run in towards one chest. Hands 82 cm apart, elbows 112, shoulders 73 where his own model has 49: a broad man, who shows more of his elbows than nature would; the script prints these numbers. The pool was sunk by .54 to make room (`FLOOR` in `title_arms.py`, `logo.py` reads it from there).
- **S** On an upright phone the 2, the ring and the arms stand 1.28 times larger under the same word (`BIG` in `tools/forge/logo.py`): the word fills the width, and below it there is room.
- **S** Auto-play picks gear, nails and skills unless the player turns *Choose for me* off.
- **O** A paper doll with the living hero, as in Diablo. **S** The hero is carried out of the land into a chamber of their own (`src/world/chamber.js`) for bag and hall: in the land there was always a wall, a lamp or a snowflake before them, and one light that suits every suit can only be set in a room that is ours.
- **S** Six ways and no more (Bag, Skills, The God, Deeds, Map, Settings), always in the same order at the same edge, so that from any panel any other is one touch away. Not in a shop: there one has come for one thing.
- **S** A thing is tried on by touching it, and one list says what would change. Two windows with numbers side by side were what the owner called illogical.
- **O** The logo never lies over the hero. **S** Not by moving it, but by giving it a place of its own in the grid and measuring the hero into the window that is left (`core/measure.js`).

- **O** Velscour comments on every rise with one of 1,500 new lines, random, none tied to a level, shown "in a really cool way". **S** He is an eye because he sits at the top of the castle and can only watch, and the Nailed Eye is his sign already (title, marks on the floor). It opens by force: nailed, not magical. **S** Six moods, as in the first game, because the same joke in the same voice is dead by the tenth level; a deck of 250 rounds deals every line once before any comes again, and the place in it is saved. **S** He keeps silent while a guardian lives and says it afterwards: two voices at once are none, and the guardian's bar needs the room. **O** He is for adults: "Crude and dark humor are encouraged", "Army of Darkness style humor too"; four comedy writers judge every line and any one of them can throw it out. **S** Limits all the same: no slurs, nothing sexual about children or animals, no rape, nobody told to kill themselves, no line out of a film: the first four are no jokes, the last is not ours.
- **S** Two parts with a silence between them, the second in the colour of the mood: over a fight the eye needs to know where the joke is.
- **S** The word level stands on the plate and nowhere else: the lines stay true at every rise and can be shuffled for ever.
- **O** Sticks for two thumbs, tap to move and attack as an option, a controller; the skills stay below, and may go to the side only with the phone on its side.
- **S** The sticks are the usual way on glass and Auto stays on under them: whoever lets go gives the hero back.
- **O** A stick feels a finger only where it lies, with a very small ring round it, and both are out of sight while Auto plays until one is touched (31 December). **S** Before, the whole lower left walked, and a tap for a critter took the hero from Auto. They stay 1.2 s after they are let go, so that a thumb can take a new hold.
- **O** Auto plays the game, not only the fight: quests, selling, better gear, all of it, as in the first game. **S** It says in one line what it is about: whoever watches wants to know why somebody walks away from a fight.
- **O** The player names a new hero. **S** A name is already written on the plate, and the keyboard stays shut until it is wanted: on a phone nobody should have to type before they may play.
- **S** What a controller presses is shown as it looks on the one that is held, and never beside a key.
- **O** Life and mana orbs smaller on a phone. **S** A third off upright and nearly half lying down; the numbers stay as large as they were.
- **O** Continue goes on where one last played, online too. **S** To the online heroes, not straight into a land: the party of last time may be gone.
- **O** Breaking things has to be explained. **S** Shown on the first real jar with a hand that taps it, not told in a box; it waits for the tap and never comes back once done.

- **O** Outlines stay in the game and are off until the player switches them on, the line round breakable things too (2 January 2027).
- **S** The interface fades while Auto plays, after five seconds without a touch, and a lock shuts out stray touches (the owner, 2 January 2027). Shut, the lock lies in the lower right corner, by their wish. What fades is theirs to choose.

## How the Paladin moves
- **O** All of him afresh, out of one pack of sword and shield, fitted to his body; his skeleton may be changed for it. **S** So he has a set of his own (`assets/motion/paladin.bin`): what is bent to his shoulders and his shield would be wrong on anybody else.
- **O** (27 December 2026) Free recordings may join that one pack where it has nothing to give: Mesh2Motion, CC0, brought on to his bones with Rokoko in Blender. **S** Eight moves and no more: four plain blows, a guard, a hurt, a second death, the ram of the charge. They lie in a set of their own (`assets/motion/rokoko.bin`), any hero may take from it, and being CC0 they may stand in a public repository.
- **S** Seven plain blows follow each other in a fixed order, the heaviest last, as the three did before them.
- **S** What the eye forgives is measured: a dozen tests had nothing to say about an arm through its own shield or a boot pushed over the floor. Now two do (`forearm.mjs`, `glide.mjs`).
- **O** His legs stand and go as wide as a man's. **S** So there is a measure for it (`stance.mjs`), and the boots are drawn in while the game runs (`moves.track`), not in the recordings: one number a hero, to be turned until it looks right, and a stand that is wide on purpose stays possible.
- **S** The free recordings for the other nineteen lie in a small set for each of them (`assets/motion/<hero>.bin`, 12 to 38 KB), not in one large one: they are bent to his own shoulders, and a phone fetches only those of the hero it plays.
- **S** Boots turn on the ball and toes follow the knee by a common rule in the rig, inside deeds only (`moves.ankle`), and not by correcting 720 deeds by hand: what is meant otherwise says so in the hero's file (`loose`).
- **O** (27 December 2026) The work on the heroes comes to `main` in pieces, not all at once at the end. **S** Whoever is not approved keeps the moves he had.
- **S** The recordings are fitted before they are packed, not while the game runs: it costs a phone nothing, and what is wrong can be looked at.
- **S** The shield's way round the mace is worked out beforehand too (`ward.mjs`). A rule that acts in the moment of the blow would always come too late: an arm needs a tenth of a second to open a door.
- **S** His skin was hung on the new joints by the weights of a mannequin made for recordings of this kind; paint, cuts and cloth stayed.
- **S** What is calf and what is coat is decided by the old weights, not by the painted regions: these called his calves "torso". So every suit is built from its untouched model, however often it is done.
- **S** Where a coat had nothing under it, breeches are drawn in from the mannequin: 420 triangles and no new paint, against a hole one looks through at every long step.
- **S** Running, he carries the mace over his shoulder, not upright as the recording has it: before the breast it is gold on cream, and from above he had nothing in his hand.
- **S** His old approvals (rounds 6 to 9) do not count for the new motion. The other nineteen keep theirs: every new rule of the rig acts only for those who ask for it.
- **O** When he is not in combat, the weapon is on his hip and the shield on his back. **S** So it will be with every fighter, each thing in a place of its own; the Paladin first. Drawing never holds up a blow: a foe who comes suddenly is struck, not waited for.

## Things that break, and the smith
- **O** Tons of things that break, with physics; a finger always breaks them, the hero alone does it rarely; good things and goods for the crafts fall out and fly into the bag. **S** One blow in four breaks what it happens to hit, and now and then the hero turns aside for one thing: it is there for the hands, and it must look like life, not like cleaning.
- **S** The pieces are cut out of the model itself by a program (`src/live/cut.js`), once a land needs them: 98 models sculpted broken by hand would have cost weeks and forty megabytes, and a new thing now breaks with one line in a table.
- **S** Six goods, each for a trader who had nothing to ask for but gold. They pay instead of gold and are never needed: nobody has to grind for a nail.
- **O** Homunculus is a Black man with a pink scarf, taken from the sister game with all his animations and his smithing station. **S** He keeps his own skeleton and whole clips (`src/anim/smithrig.js`): our rig bends an arm to a direction, his hammer has to meet the iron within millimetres.
- **O** Weapons and armour are crafted in town, with Homunculus and Stevie the Stronger (2 January 2027). **S** Not from the bag and not in other towns; rings and amulets go to Homunculus; breaking down stays in the bag, for it makes room on the road.
- **S** The old smith stays behind `?smith=0` until the critics have seen the new one.
- **S** Who touches sees: the line between two middles may be cut by a corner while they stand breast to breast, and both would wait for ever.

## Sound
- **S** A recording goes before an instrument made in the browser, but the instrument stays: new skills, foes and lands have a sound without waiting for a pack, and a clip still on its way is never a silence.
- **S** The loudness of a clip is measured against what it replaces, not taken from the pack.

## Words and papers
- **S** One guide per craft in `docs/style/`, one state file per large job in `docs/briefs/*_state.md`, one list of what is next (`HANDOFF.md`, 10), one of what is wrong (`HANDOFF.md`, 11).
- **S** Nothing in the repository names a model of any AI, the owner's person or an account: the repository is public.

## Quests and the story
- **S** Velscour is a man who was put on a chair for one night by twelve lords who never came back for him, and who has answered every prayer since, word for word. So every land's horror is somebody's granted wish, and nobody who asked is a villain. Why: the owner wants riveting people, and a Demon Lord who is merely evil has nothing to say in the last hour.
- **S** He is brought down by a rota. Everybody one has helped puts a name and an hour on a tablecloth, and at the end they come and hold his twelve chains, an hour each. So side quests are not beside the story: they are the army.
- **O** No quest sends anybody nine miles to kill one man and walk back. What cannot end on the spot ends by post.
- **S** The deed before the words. Round one of the critics refused about four in ten, and nearly always for one reason: it was read out and not played. Since then every quest has something that can go wrong in the player's hands.
- **S** Every choice decides itself after eleven seconds, with the answer this hero would give; taking part pays a quarter more and is never needed. The game plays itself, stories too.
- **S** On Auto the side quests come before the main story, in the order they were taken, and none is passed by (the owner, 30 December 2026). They are the army anyhow: whoever comes to the end has everybody's hours on the tablecloth.
- **S** Quests for lands that are not built yet lie finished in their books. They open by themselves on the day the place can be walked (`playable` in `src/quest/ledger.js`). Whoever builds a land finds its quests waiting.
- **S** Whoever has a name fights by one rule of their own, and says it when they rise.
- **S** The hero is *you*, says little, never jokes and has no sex: twenty heroes speak the same lines.
