# The twenty heroes: how they move, and where they stand

## Afresh, 27 and 28 December 2026: out of recordings, upright, seen from nine sides
The owner threw the round below out: heroes crouched, blows were typed, hands sat on the pommel, and everybody had looked from two sides only. What was read about each weapon: [`weapons_in_hand.md`](weapons_in_hand.md); how it is made: [`motion_method.md`](motion_method.md); how it is judged: [`critics_nine_views.md`](critics_nine_views.md).

| Round | What it found | Approved by all three |
|---|---|---|
| [23](../critics/round23), [24](../critics/round24) | whole kit beside the Before; staffs in the air, weapons pointing behind him at the hit, forearms wrung | twelve of the fifteen shown; Totem Master, Arcane Sorcerer and Carrion Witch went back |
| [25](../critics/round25) | the Ninja's flinches, shields behind their men, the Lancer sinks 18 cm on every second step | fifteen: those three and the Dragoon came through; the Ninja was withdrawn, Paladin, Dragon Knight, Lancer and Death Knight went back |
| [26](../critics/round26) | Paladin: right arm through his shield (blow 1, Smite). Lancer: still 12 cm lower on one step; the door through his breast in Sweeping Cleave. Dragoon: the disc before his face in four skills | seventeen: all but these three |
| [27](../critics/round27) | to confirm the cures of round 26, and all twenty after the balance of the steps and the flinches were changed for everybody | sixteen stand with 8 from all three; back: Paladin (7.5, 8, 7.5), Lancer (7.5, 7.5, 8), Dragoon (8, 8, 7.5), Dragon Knight (8, 7.5, 8): one step longer than the other, hips turned off the way, the weapon through the shield |
| [28](../critics/round28) | all twenty after those cures; nothing of round 27 left | nineteen; the Gunner back with 7.5 from one of the three: his steps 1.18 and .92 m long. The cause lay in the suits, not in the motion: ankle bones beside the boots (HANDOFF 10.2) |
| [29](../critics/round29) | all twenty once more, boots measured on the leather | **twenty of twenty, 8 to 8.5, no must.** Named by all three as the weakest thing left: some hardly react when struck from the front |
| [30](../critics/round30) | only that, `hurt` and `hurt2` out of better recordings, and four shields | sixteen; back: Vampire (rapier through his thigh), Lancer (door before the face), Ninja (right arm turns over in one picture), Dragoon (spear through his leg, older than the round) |
| [31](../critics/round31) | all twenty after the cure: what they hold makes way while they reel | **twenty of twenty, 8 to 8.5, no must.** Changed after it, seen by its maker only: the Rogue's right hand comes home calmly again (as in round 30), the Paladin's shield stays below his face in `hurt` |

## Before that: the nineteen after the Paladin

At the owner's word ("use the same process for the rest of the player characters", "Be sure to use rokoko in blender too", "Make sure his leg width/stance looks right"). The recipe is the Paladin's ([`paladin_state.md`](paladin_state.md)). Kept true by whoever worked last; as of 27 December 2026.

### What each of them got
1. **Free recordings** (Mesh2Motion and others, all CC0; 83 clips) brought on to his own bones with Rokoko in Blender: more plain blows, new falls, guards, hurts. They lie in a small set each, `assets/motion/<hero>.bin`.
2. **Legs like a man's**: stand 30 to 45 cm across the ankles, walk 12 to 28, run 6 to 24 (`moves.track`, `stance.mjs`).
3. **Ankles like a man's**: inside a deed the toes point where the knee bends, and a boot turns on its ball (`moves.ankle`, `ankle()`, `balls()`, `pivot()` in `src/anim/rig.js`). 686 folded ankles in the twenty became about 86, and the cure pass went on from there (`ankles.mjs`).
4. Boots that stand, falls no faster than things fall, weapons not snatched home, no weapon, forearm or knee through the own shield (Lancer, Dragon Knight, Dragoon).
5. **The dead lie**: their cloth sinks on them, the Dragoon's wings and the Sorcerer's ring of moons fold (`tools/rig/joint.py`, `flop()`).
6. **Hands that hold**: foils and daggers up under the guard, thumbs round the haft (`tools/rig/thumb.py`). **Loose cloth** hung on what it grows from in seven suits (`tools/rig/bind.py`). The Carrion Witch's coarse figure, torn since her first day, made anew (`tools/forge/coarse.py`).

### The critics
**Round 21 ([folder](../critics/round21), `motion_<trade>_<group>.md`), the confirming round: all twenty approved by all three, no must.** Before it round 20 ([folder](../critics/round20)): eighteen of nineteen, the Death Knight sent back (7.5 from one); his new moves are in the game since.

| Hero | Artist | Animator | Designer |
|---|---|---|---|
| Paladin | 8.5 | 8 | 8.5 |
| Death Knight | 8.5 | 8.5 | 8 |
| Rogue | 8.5 | 8.5 | 8.5 |
| Ninja | 8.5 | 8.5 | 8.5 |
| Totem Master | 8.5 | 8.5 | 8 |
| Carrion Witch | 8.5 | 8 | 8 |
| Slime Lord | 8 | 8 | 8 |
| Arcane Sorcerer | 8.5 | 8.5 | 8.5 |
| Monk | 8.5 | 9 | 8.5 |
| Wizard | 8.5 | 8.5 | 8 |
| Barbarian | 8.5 | 8.5 | 8 |
| Gunner | 8.5 | 8.5 | 8 |
| Bard | 8.5 | 8.5 | 8.5 |
| Dragoon | 8.5 | 8.5 | 8.5 |
| Dragon Knight | 8.5 | 8.5 | 8.5 |
| Ranger | 8.5 | 8.5 | 8.5 |
| Necromancer | 8.5 | 8.5 | 8.5 |
| Vampire | 9 | 8.5 | 8.5 |
| Boomerang Knight | 8.5 | 8.5 | 8.5 |
| Lancer | 8.5 | 8.5 | 8.5 |

One thing was changed after the pictures of round 21 were taken: the Death Knight's way home from Rune Strike (one key, a wrist that bent too far at .77). Its maker has looked at it, no critic has.

## Next
Nothing has to be done. What the critics would still like, shared by many, worst first (each hero's own list is in the folder of round 21):
1. **Hair instead of a face** from the game's camera where a body is deepest: the neck should give back two thirds of the bend, the depth should come from the knees. Named for nearly every hero, mostly in great strokes and in the skills of the mouth.
2. **Holds that do not live:** two to five equal pictures after a hit or a cast. Never the same key twice: hips 4 cm lower and back, the weapon's tip runs on 10 to 15 cm, the head last.
3. **Skills of one hero that end in the same picture:** Paladin Heaven's Fury, Beacon of Valor, Avatar of Dawn; Witch Unkindness, Puppeteer, Moon Moths, Lantern Procession; Slime Lord Slime Pool, Spawn Slimeling; Wizard Frost Nova, Ice Armor, Static Field; Barbarian Cleave, Executioner, Battle Command, Bloodbath; Gunner great stroke, Annihilator Beam, Rocket Launcher; Death Knight three signs, Dancing Rune Weapon beside Dark Transformation.
4. **What the left hand carries hangs before the body:** Witch's lantern, Slime Lord's jar, Sorcerer's orb. Elbow 15 to 20 degrees further out.
5. **The dead:** strips that came to rest in the wrong place (Slime Lord and Sorcerer, `die2`), a boot upright beside the hip (Witch, `die2`), the Bard's hem.
6. Great strokes of Wizard and Gunner are small beside the Barbarian's.
7. **The hit and the picture are .03 to .15 s apart:** Witch fourth and fifth blow, Slime Lord fourth blow and Devour Whole, Sorcerer Star Chart; the Paladin's Falling Sword the other way round.
8. **Cloth that stands off like a board:** the Paladin's coat tail, the Slime Lord's right skirt panel, the Witch's flap at the waist: a second bone in the lower half.

**Not judged in round 21, because no sheet shows them:** how the Paladin puts his weapons away, and the Necromancer's `pray`.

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
- **Paladin:** the shield hangs a little wrong in 4 of 109 dressings at peace (`stowed.mjs`); his leg is 7 cm in the shield for .07 s as he gets up.
- **Other suits** of these heroes were measured for loose cloth, not looked at. Most suspect: Gunner Broadside; Necromancer Skeletonkeys, Ledgerlord, Indexer, Waxseal, Bonelace; Totem Master Stormantler, Raindrummer, Standingstone; Death Knight Oldcolours, Hourglass, Coffinlid; Ranger Orchid, Owlhour; Bard Ruffmaster, Pipeorgan, Stringwing. The Sorcerer's Ninemoons lies up to 35 cm in the floor when he is dead.

## To know before touching them
- **One run of a test is one throw of the dice.** A hero sways and fidgets by chance, and the tests without a browser always threw the same dice: a heel that slid in one fidget of the Boomerang Knight was hidden that way. `SEED=3 node tools/tests/feet.mjs` throws others; before the last word on a hero run `feet`, `ankles`, `stance` and `fallen` with three of them.
- The tools of `tools/rig` read and write packed models. **A thumb and a stiff thing are marked by naming a bone twice**; the packer carries that in a byte of its own (`_MARK`, `marks()` in `tools/forge/glb.py`). Whoever writes another tool that melts double shares together takes the cure out again without a word.
- After `rerig.py`: `thumb.py`, `bind.py`; after `touch.py`: `joint.py`.
- `webs.mjs` still finds stretched triangles in the coarse figures of Totem Master, Ranger, Bard, Necromancer and Barbarian, as before.
