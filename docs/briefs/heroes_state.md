# The nineteen after the Paladin: where they stand

At the owner's word ("use the same process for the rest of the player characters", "Be sure to use rokoko in blender too", "Make sure his leg width/stance looks right"). The recipe is the Paladin's ([`paladin_state.md`](paladin_state.md)). Kept true by whoever worked last; as of 27 December 2026.

## What each of them got
1. **Free recordings** (Mesh2Motion and others, all CC0; 83 clips) brought on to his own bones with Rokoko in Blender: more plain blows, new falls, guards, hurts. They lie in a small set each, `assets/motion/<hero>.bin`.
2. **Legs like a man's**: stand 30 to 45 cm across the ankles, walk 12 to 28, run 6 to 24 (`moves.track`, `stance.mjs`).
3. **Ankles like a man's**: inside a deed the toes point where the knee bends, and a boot turns on its ball (`moves.ankle`, `ankle()`, `balls()`, `pivot()` in `src/anim/rig.js`). 686 folded ankles in the twenty became about 86, and the cure pass went on from there (`ankles.mjs`).
4. Boots that stand, falls no faster than things fall, weapons not snatched home, no weapon, forearm or knee through the own shield (Lancer, Dragon Knight, Dragoon).
5. **The dead lie**: their cloth sinks on them, the Dragoon's wings and the Sorcerer's ring of moons fold (`tools/rig/joint.py`, `flop()`).
6. **Hands that hold**: foils and daggers up under the guard, thumbs round the haft (`tools/rig/thumb.py`). **Loose cloth** hung on what it grows from in seven suits (`tools/rig/bind.py`). The Carrion Witch's coarse figure, torn since her first day, made anew (`tools/forge/coarse.py`).

## The critics (round 20, [folder](../critics/round20), `motion_<trade>_<group>.md`)
| Hero | Artist | Animator | Designer | | Wishes of the round |
|---|---|---|---|---|---|
| Gunner | 8.5 | 8.5 | 8 | approved | cured |
| Bard | 8 | 8 | 8 | approved | cured |
| Dragon Knight | 8.5 | 8 | 8 | approved | cured |
| Barbarian | 8.5 | 8.5 | 8 | approved | cured |
| Necromancer | 8.5 | 8.5 | 8.5 | approved | cured |
| Boomerang Knight | 8.5 | 8 | 8 | approved | cured |
| Vampire | 8.5 | 8 | 8 | approved | cured |
| Monk | 8.5 | 8.5 | 8.5 | approved | cured |
| Wizard | 8.5 | 8 | 8 | approved | cured |
| Rogue | 8.5 | 8.5 | 8.5 | approved | cured |
| Ninja | 8.5 | 8 | 8 | approved | cured |
| Totem Master | 8 | 8.5 | 8 | approved | cured |
| **Death Knight** | 8.5 | 8.5 | **7.5** | **sent back** | cured on the branch `claude/heroes-free-moves`, clean in every body test, seen by no critic; until he is approved the game plays the moves he had before, on the new rig: stand 48 cm wide, run 1 cm, two ankles, two pairs of near doubles (`twins.mjs`), three blows a little snatched |
| Dragoon | 8.5 | 8.5 | 8.5 | approved | cured |
| Lancer | 8 | 8.5 | 8.5 | approved | cured |
| Ranger | 8 | 8.5 | 8.5 | approved | cured |
| Carrion Witch | 8 | 8 | 8 | approved, no must | open |
| Arcane Sorcerer | 8.5 | 8.5 | 8.5 | approved, no must | open |
| Slime Lord | 8 | 8 | 8 | approved, no must | open |

"Cured" means: seen by its maker and clean in every body test. **What was cured has been seen by no critic yet**: a confirming round for all twenty is the next step.

## Next
1. The Death Knight's new file (`src/anim/own/death_knight.js` on `claude/heroes-free-moves`) before the critics; in when all three approve.
2. Witch, Sorcerer, Slime Lord: what round 20 would like. All three: loose end pieces of cloth go on moving when the body lies still; the crown of the head where the body is deepest; what the left hand carries hangs before the body. Witch: the crook lies behind her nape in the first blow. Sorcerer: Sun Slam, Heaven's Map, Gravity Bolt, Constellation and Lunar Tide are one picture; the wand arm is stiff behind him in the run. Slime Lord: nothing is devoured in Devour Whole; the mace idles in Sludge Beam; Gelatinous Wall and Cell Split are one movement up to the hit.
3. All sheets anew (`bench.mjs`), then the confirming round.

## Still not good, hero by hero
- **All but the Paladin** keep the weapon in the hand at peace.
- **Barbarian:** his back to us early in the second blow; the last blow mostly fur and hair from the game's camera; the front of the skirt stands level while he falls.
- **Necromancer:** the great stroke dark and low from above; the wand springs back 25 cm after the fourth blow; thin rags at the left hem hang on threads.
- **Boomerang Knight:** hair and no face late in the great stroke; the boomerang touches the hair in the walk (.58 to .67); the tassel's cord is lost on the coarse figure.
- **Vampire:** the coat hides the hind leg in the second blow; the cup before the coat's edge in the stand.
- **Gunner:** pistols upside down in Snipe and Rocket Launcher (upright, the elbow covers the face).
- **Bard:** five skills keep the arm out to the side; the lute is fixed to his chest (`arms.js`) and cannot be swung by its neck; hurts from the side and from behind are small from above.
- **Monk:** nothing measured; the book tips a little and lies on palm and fingers.
- **Wizard:** the foot of the staff is never set down in the walk; between medallion and ring his hand has no room in the stand; dead, his face lies under his hair; the left arm is in the book in 12 of 72 deeds.
- **Dragoon:** first and second blow are cousins at the hit from above.
- **Dragon Knight:** the shield covers hip and legs in the stand; the left fist is closed on nothing beside the grip.
- **Rogue:** in the middle of the roll of his dash the right ankle is twisted 96 degrees for .13 s (too quick to see, left on purpose; no sheet shows the dash).
- **Ninja:** second and fourth blow are both full turns; Shuriken and Grappling Hook begin alike; Shadow Bind, Shadow Step and Heaven's Drop are mostly hood from above; chain and loose stick are one stiff piece (`arms.js`).
- **Totem Master:** the pole passes before the face in the fourth blow (.42, .71); in the walk its foot stays 2 to 5 cm over the floor (`arms.js` sets it down only when he stands).
- **Lancer:** dead, his lance lies 2 to 4 cm further off than `fallen.mjs` likes, on some throws of the dice. The door covers him for a moment in the signature (.70); from straight in front his guards are mostly door.
- **Ranger:** fourth and second shot near each other from above; at full draw one sees hair; the quiver is stiff when she falls; the right hand is a hook.
- **Paladin:** three ankles in skills (Falling Sword, Dawnblade, Condemn) and a boot that trembles in Dawnblade, since the common ankle cure.
- **Other suits** of these heroes were measured for loose cloth, not looked at. Most suspect: Gunner Broadside; Necromancer Skeletonkeys, Ledgerlord, Indexer, Waxseal, Bonelace; Totem Master Stormantler, Raindrummer, Standingstone; Death Knight Oldcolours, Hourglass, Coffinlid; Ranger Orchid, Owlhour; Bard Ruffmaster, Pipeorgan, Stringwing. The Sorcerer's Ninemoons lies up to 35 cm in the floor when he is dead.

## To know before touching them
- **One run of a test is one throw of the dice.** A hero sways and fidgets by chance, and the tests without a browser always threw the same dice: a heel that slid in one fidget of the Boomerang Knight was hidden that way. `SEED=3 node tools/tests/feet.mjs` throws others; before the last word on a hero run `feet`, `ankles`, `stance` and `fallen` with three of them.
- The tools of `tools/rig` read and write packed models. **A thumb and a stiff thing are marked by naming a bone twice**; the packer carries that in a byte of its own (`_MARK`, `marks()` in `tools/forge/glb.py`). Whoever writes another tool that melts double shares together takes the cure out again without a word.
- After `rerig.py`: `thumb.py`, `bind.py`; after `touch.py`: `joint.py`.
- `webs.mjs` still finds stretched triangles in the coarse figures of Totem Master, Ranger, Bard, Necromancer and Barbarian, as before.
