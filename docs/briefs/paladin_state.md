# The Paladin's motion, made afresh: where it stands, and how to do the same for the other nineteen

27 December 2026. The owner's words are in [`STYLE_DIRECTIVE.md`](../STYLE_DIRECTIVE.md), section 1: start completely fresh with his animations, use the sword and shield pack for him, change his rigging where it is needed, make the animations fit his body, show before and after, let the critics judge until they approve, and take notes, because the same will be done for others. And, newest: when he is not in combat, the weapon hangs on his hip and the shield on his back. This page is those notes.

## Where it stands

**He is approved in what he does**, since round 13 of the critics, and again, with the wishes of that round cured, in round 14, 27 December 2026: [animator](../critics/round14/motion_animator.md) 8, [model designer](../critics/round14/motion_designer.md) 8.5, [character artist](../critics/round14/motion_artist.md) 8, three times APPROVE and no must. Rounds 10, 11 and 12 had sent him back. The approvals of rounds 6 to 9 were given to the old motion and do not count for him; the other nineteen keep theirs.

| | |
|---|---|
| Musts of rounds 10, 11 and 12 | all cured, seen by all three |
| Stowed at peace (mace on the hip, shield on the back) | built, tested in 109 ways of being dressed, seen in the game; seen in all nine suits in round 13; no way of being dressed hangs the shield wrong any more |
| All body tests on the finished man | done, "Tested" |
| Before and after | `node tools/review/compare.mjs`, http://localhost:8131 |
| What the critics would still like | "Round 14", below: shoulds, none keeps him from the game |

## What there is
- **One man, one pack, and eight guests.** Every stand, step, blow, fall, skill and sign of the Paladin in a fight is cut from the recordings of *Pro Sword and Shield*, but for eight moves that came in at the owner's word ("The free moves", below). They lie in a set of his own, `assets/motion/paladin.bin`, fitted to his body. For the time of peace, with free hands, that pack has nothing; there he goes by `rest` (Pro Longbow, unarmed idle 01), `rest2` (Pro Melee Axe, unarmed idle looking), `stroll` and `jog` (Action Adventure, walking and running), `stroll-b` (Pro Melee Axe, unarmed walk back), `stroll-l` and `stroll-r` (Locomotion, strafe walking). They lie in the same set. `overback` and `overback2` (a hand to the back, a hand over the shoulder) lie there unused, for the next hero who carries something on his back.
- **His skeleton** was put right in all nine suits: joints in the middle of the limbs they turn, left and right alike, spine and chest where a back bends. The skin was hung on it anew, twice: the second time after round 10. Three suits (Pilgrim, Dawnguard, Candlemartyr) have breeches under the coat, 420 triangles.
- **His own file** `src/anim/own/paladin.js` was written from an empty page. The old one is in git before commit 7ce6927.
- **Before and after**, side by side in two armouries, same move, same camera, same moment: `node tools/review/compare.mjs`, then http://localhost:8131.

Other heroes and some foes still use recordings of the same pack out of the older set `sword.bin` (Lancer, Monk, Ninja, Wizard, Dragon Knight). `unique.mjs` and `twins.mjs` say that none of their moves looks like one of his.

## Round 10: the musts of all three, and what became of each

*Done* means: changed, by its maker. Whether it is good, round 11 will say.

| | What was wrong | Who said it | What was done |
|---|---|---|---|
| 1 | the backs of both calves pulled out into flat sails, standing, walking and running; Cathedral, Dawnguard and Seraph too | animator | done: all nine suits hung anew from the untouched models, and the old weights say what is calf (below, "The skin"). `rerig.py look` finds no point under the knee on a wrong bone in Pilgrim, Dawnguard and Reliquary, and some in Black Sun (125), Cathedral (40), Candlemartyr (33), Seraph (24), Blue Window (3), Ossuarian (1), read at commit ad98118: whether one sees them, nobody has looked |
| 2 | no left hip: the trouser leg ends in a ragged edge, and one sees the floor through him | designer | done: the thigh hands the trousers over to the hips (`SEAT`), and breeches where there was nothing inside. `look`: 0 in all nine |
| 3 | walking and running, the mace lies before breast and face and the shield shows its edge: from the game's camera no mace, no sun, no Paladin | artist, designer; animator as a should | done: running, the mace lies over the shoulder (`SHOULDER`), the right arm is held (`keep.right`), the breast turns half as far (`calm`), the hips do not bounce (`level`) |
| 4 | Dawnblade 2 and 3, Zeal: the damage falls while the mace is still behind his head, or when it has long passed | animator | done: the recording runs so that the mace is before him at the moment of the hit |
| 5 | the signature ends as the third plain blow | animator, artist | done: from the fall on another recording; both feet down, the mace level over the head like a bar and pulled down before him |
| 6 | the great stroke ends as Guardian Angel, and hits nothing | animator, artist | done: the mace goes into the stones before him and stays there with his weight on it. Guardian Angel kneels with the mace upright beside the knee; Wings of Judgment begins when he already rises |
| 7 | Vengeance is the first plain blow | artist; designer as a should | done: he takes one on the shield and answers from below, mace high on the left at the end, up on his toes |
| 8 | Purifying Nova is the first Dawnblade | artist | done: both arms level out to the sides, and he turns on |
| 9 | Crusader's Charge skates on one flat boot, `dash` too | animator; designer as a should | done: the steps of the run are under him in both |
| 10 | getting up (`wake`), the mace goes through the shield for .8 s, and no test looked | designer | done: he gets up over the shield side, the mace out beside him. `ward.mjs` and `door.mjs` look at `wake` now, and `inside.mjs` is being taught to |
| 11 | struck from in front (`hurt`), the neck breaks | designer; animator as a should | done: neck and head are held against it, the breast takes its share |

**The shoulds.** Worked on as well: the hit of the third blow and of `slam`, `throw`, `cast`, both guards, the hurts from behind and from the left, `leap`, `roar`, `drink`, `smite`, `charge`; Holy Bolt, Inquisition, Conviction, Fanaticism, Beacon of Valor, Crusade, Bastion of Faith, Solar Hammer, Holy Freeze Aura, Consecration, Condemn, Heaven's Fury, Final Judgment.
**Of the skin** (designer), all four mended: Cathedral's wide sleeve hangs on the forearm and leaves the fist free; Blue Window's loose strip and tassels hang in the skirt; Candlemartyr's shoulder plate follows the arm only two thirds as much, every candle is stiff; the stiff box of trouser under the knee was gone with the second hanging of the skin. The rules stand in `SUIT` in `rerig.py`, one entry per suit: tried on all nine at once they brought the Dawnguard's box back and loosened a strip of the Seraph.
**Still not fine, of the skin:** with the arm up Cathedral's sleeve points stiffly outwards (it would need a bone of its own); two small rags float between the Ossuarian's legs in the run; the medallion on Candlemartyr's left shoulder tips a little in the third blow. By the number of `webs.mjs` Blue Window's near model tears more than before (1290 cm² against 725, worst moment): on the pictures no tear was found. Candlemartyr (28,915 triangles) and Ossuarian (26,078) are over the 26,000 a suit may have, as they were before all this.
**Of the motion**, mended since: the left fist closes round the lower strap; `raise`, `channel`, `pray`, `charge`, `drink` and `throw` have shapes of their own; the third blow is one sweep from the top (the knot over the shoulder is gone).

## Round 11: three times 7.5, two musts

[Animator](../critics/round11/motion_animator.md), [model designer](../critics/round11/motion_designer.md), [character artist](../critics/round11/motion_artist.md). All musts of round 10 were called cured, but for the great stroke, which had got worse. What became of theirs (done: by its maker, judged in round 12):

| | What was wrong | What was done |
|---|---|---|
| 1 | **the great stroke hangs in the air**: boots 12 to 23 cm up, mace 36 to 48 cm over the stones, half a second long | struck over the top and straight down into a deep lunge; boots 0 cm, mace 3 to 5 cm, hips 75 cm; he pushes himself up again. New words `soles`, `stones` and a test, `landed.mjs`: 22 faults in his 57 deeds before, 0 now |
| 2 | **the shield floats behind his back**: 8 to 26 cm of air | it lies on the cloak and hangs on a strap over the right shoulder, made anew for whatever he wears (`src/anim/baldric.js`) |
| 3 | feet that hang after the third blow, the signature and others | `soles` in fourteen deeds |
| 4 | the hit falls before the mace is there (`swing3`, `slam`) | the recording runs faster into the hit, and the hit falls .03 later |
| 5 | drawing, the shield takes itself off the back; the knot of the mace over the shoulder in the third blow | the hand is on the rim before the shield moves, the breast stays towards the foe, the shield comes round the left side; the third blow is wound up over the top by hand |
| 6 | the left hand never closes round what it holds | the fingers had been bent all along: the strap lay a hand's breadth away from them, along the arm instead of across it. Now both straps are laid across his forearm and the fist turns on to the narrow one (`straps` in his file, `src/anim/buckle.js`, `buckle()` in `rig.js`); at peace the fist stays shut on the mace while he walks and runs; the gloves of the Ossuarian (35 cm long) and the Seraph (fingers behind their joints) are mended (`tools/rig/glove.py`). Left over: in the cast at .24 the broad strap cuts into the forearm |
| 7 | deeds with one picture at the end: Inquisition, Holy Bolt, Bastion of Faith, Solar Hammer, Consecration, Zeal | an ending of its own for each: he accuses; he is the door between two posts; right foot forward and the mace beside the boot; he kneels to the mace; the shield at the hip |
| 8 | the mace is hidden behind him or the shield in `slam`, Solar Hammer, Bastion of Faith | the breast turned to the foe at the hit, the shield swung out, the mace beside or before the boot |
| 9 | rags of the Pilgrim and the Ossuarian that fly, a web of lining between the Pilgrim's legs, Cathedral's stiff sleeve | cut away, stitched to the leg, or given a quarter to the breast so that the sleeve falls (`SUIT` in `rerig.py`) |

**What round 11 taught.** Nobody sees twelve centimetres of air under a boot on a small sheet, not even the one who made it: **measure every sole and every weapon that is meant to touch the floor.** A recorded step may be longer than his legs: then the boot cannot come down, and the step has to be shorter. A recorded fighter turns his breast forty to seventy degrees away at the hit; seen from the front his own shoulder and shield then hide the blow. Key hips and chest there.

## The free moves: Mesh2Motion through Rokoko

The owner asked for free recordings that fit him, asked for Rokoko Studio in Blender, and said yes to building them in. Of 250 clips (Mesh2Motion, CC0) eight are used: plain blows four to seven (`swing4` a blow from below, `swing5` a long low lunge, `swing6` the shield as a ram, `swing7` the great diagonal), `guard3`, `hurt4` (the guard beaten open), `die2` (off his feet), and the ram at the end of the second Crusader's Charge. In his file they are called `rokoko/<clip>`.

- **The way:** `tools/motion/rokoko.py` in Blender with the Rokoko add-on (the owner signs in, nobody else), then `pack.py`, set `assets/motion/rokoko.bin`. Auto Scaling off: it goes by the height of the hips and sinks him 12 cm.
- **A free recording is a sketch.** It gives the body, the rhythm and the weight. What makes it his was keyed on top: where the shield looks, where the mace is, where his face goes. Without that he was somebody else for half a second.
- **A key replaces the recording from the first moment on**, not from its own second. Hand over first with `rec(t, 'root')`, or he is lifted out of his own lunge.

## Round 12: 7.5, 8, 7.5, two musts

[Animator](../critics/round12/motion_animator.md) 7.5, [model designer](../critics/round12/motion_designer.md) 7.5, [character artist](../critics/round12/motion_artist.md) 8.

| | What was wrong | What was done |
|---|---|---|
| 1 | **the left forearm goes through his own shield**, in the run, in the guard, in 69 of 89 deeds; it had been so since the straps were laid across it | the board turns about the fist until the whole sleeve lies behind it, then stands off for what is left (`lean` in `arms.js`). A test, `forearm.mjs`: 0 of 89 |
| 2 | **`die2` falls faster than things fall**: flat in .11 s, his weapons still in the air | from the highest point to the floor in about .4 s; he lets go on the way down (`drops`), the head turned aside, the shield beside the leg |
| 3 | boots that slide inside a blow | `steps` in the plain blows, `moves.tread` for everything else, and a test, `glide.mjs`: 31 of 69 deeds slid more than 50 cm, 0 now |
| 4 | `swing5` ends in its lunge, `swing6` is a push of the arm and the twin of `smite`, `guard3` too low, `hurt4` hides his mouth, `swing3` strikes beside the foe, `wake` sits up in .3 s, three signs freeze | each keyed anew |

## Round 13: three times 8, approved

No must. What they still wished for was taken up at the owner's word ("Yes, cure them") before round 14:

| Wish | Done |
|---|---|
| the left knee goes through the shield (run, prayer, Holy Freeze Aura; 16 of 89 deeds) | the board asks the legs too (`passes()` in `arms.js`) and turns forward about the fist; `forearm.mjs` counts legs: 0 of 89 |
| **his legs** (the owner, in the same hour: "Make sure his leg width/stance looks right") | he had stood 62 cm wide and walked on two rails. `moves.track` draws the boots in: stand 35 cm across, walk 19, run 16; knees over boots; `stance.mjs` watches it |
| the dead man has no head from above | what lies under his skull holds it up (`pillow`), the arms fall away from it; `fallen.mjs` says how much of the head is seen: 52 and 59 of 100 from the feet, 79 and 83 all round |
| between two plain blows the shield opens and shuts like a door | it stays open while the next blow is due (`swing3`) |
| Holy Bolt, Heaven's Fury, Fist of the Heavens end in one picture; `hurt4` is `raise` | three endings; the hurt has a body of its own |
| `stow`: the mace through the left thigh | the way to the hip goes round it |
| the walk drops 9 cm on the right boot | `moves.sink`: 5 and 5 |
| Crusader's Charge runs on after he has arrived | the last step is the ram |

**What rounds 12 and 13 taught.** The arm in the shield came with a cure, the straps across the forearm, and a dozen tests went on saying 0: every new rule needs a test for what it may break. And the sheets lied once: `judge.js` put a suit on him without hanging the weapons anew, and the shield was half under a coat. It dresses him as the game does now.

## Round 14: 8, 8.5, 8, approved with the wishes cured

No must. All three say that his legs are right: "Do not make them narrower." What they would still like, worst first:

| Wish | State |
|---|---|
| `die`: from 1.62 on the head sinks behind the collar again (all three) | **cured after the verdict**, `pillow` .12 instead of .07: the skull stays 23 cm over the floor, 74 of 100 of the head seen from the feet; seen by its maker only |
| the seams between the plain blows | **the sheet was wrong**: it played each blow to its end, the game begins the next at hit x 1.9 + .15 s, which is where the critics asked for the cut. `bench.mjs chain=1` keeps the game's time now; on that sheet no blow goes home first. **What the true sheet shows** (model designer): `swing6` into `swing7` the right boot slips back 60 to 80 cm in .06 s and steps forward again; `swing3` into `swing4` both boots change places with hardly a sole off the floor: open |
| `stow` .89 to 1.02: the shield jumps half a metre from the outstretched hand to the back; `fetch` .17: the mace hangs beside the fist | open: the hand behind the left shoulder by .96, and only there the change |
| bowed heads are a dark hole in the scarf from above: Falling Sword .66, Seraph Wings .41, Final Judgment .64, Crusader's Charge b .68, Vengeance .23 | open: neck and head 20 to 25 degrees up |
| the coat tail stands out behind him while he stands still: Judgment Beam, Holy Shield, `hurt3`, Fist of the Heavens | open: the tail takes back the pitch of the hips |
| `swing3` (Smite c) and Fist of the Heavens from the game camera: the shield covers the mace | open: shield 20 cm to his left; right fist 20 cm out |
| Fist of the Heavens is like Lightwell in outline; Heaven's Fury like Beacon of Valor and Avatar of Dawn | open; `twins.mjs` measures bones, not outlines |
| `die2` 1.01: the head dips once | open |
| the fingers of the left hand lie open on the grip | open, third round running |
| the dark fold at the left hip is too clean; a dark spike under the knee in `swing4` | open |

**What it taught.** A sheet is a claim about the game: when a critic says the same twice and the game does not do it, look at how the sheet is made.

## The way for the next hero

It is meant to be a day's work. In this order; each step has a test that says when it is done. Everything named `$O` lies **outside the repository**.

**You need:** the recordings as FBX files (the owner uploads them; they never go into the repository), the male mannequin of the Universal Animation Library (`UAL1_Standard.glb`; not in the repository either, only its weights are used), Blender, and Python with numpy, scipy, Pillow and fast-simplification.

1. **Keep the untouched models.** Before anything else, all suits of the hero as they are: `git show <commit>:assets/models/<model>.glb > $O/<model>.glb`. For the Paladin that commit is 1093887. Everything later is built from these.
2. **Read** the FBX files into plain numbers (in Blender): `$PY -I tools/motion/read.py <folder of packs> $O/npz`. The folder of a pack must be called `<Name>_Pack`; the name goes into `fit.py`.
3. **Look at every recording** before a word is written: what is in it, at which second. `node tools/motion/say.mjs <class> <set/name@second>` says a moment in the words of the hero's file. Write the good seconds down; half of a deed is choosing them. Give every deed its own stretch now, on paper, and its own ending.
4. **Look at the skeleton in the body.** If elbows, knees or shoulders sit beside the limb they turn, mend that first: no recording looks right on a crooked joint.
   ```bash
   python3 tools/rig/rerig.py fit $O/joints.json <model> <model> ...                      # once, on the untouched models; keep the file
   blender -b --factory-startup --python tools/rig/mannequin.py -- UAL1_Standard.glb $O/joints.json $O/man.npz
   python3 tools/rig/rerig.py skin $O/joints.json $O/man.npz from=$O                      # skeleton and skin into assets/models
   python3 tools/rig/rerig.py look <model> <model> ...                                    # the way it should be: 0 and 0
   python3 tools/rig/rerig.py line $O/man.npz <model>                                     # breeches, only where one looks into the man at a long step
   ```
   `fit` reads `assets/models` and not `from=`: on a model that has been rebuilt it would move the joints a second time. Then `skins.py`, `relief.py --check`, `poses.mjs`, `elbows.mjs`; walk and run from **both** sides, in every suit. A suit named in `assets/models/snips.json` loses its cut when it is rebuilt: `style.mjs` says so.
5. **Fit** the recordings to the body: a new entry in `HERO` in `tools/motion/fit.py`; begin with the Paladin's numbers. It straightens the back, lifts the hips and the nose, and puts the hands where they were against the breastbone. Then `pack.py`; add the set to `SETS` and `OWN` there. **The name of a set is small letters only**: the game reads `dragonknight/walk`, it does not see `dragon_knight/walk`. Nothing else has to be told: the game loads the sets a hero's file names.
6. **Write the file**, from an empty page: stand first, then walk and run, then the three blows, then the rest. One sentence for each deed before any number. A deed is `U('recording', [[second of the deed, second of the recording], ...], events, options)`. The wind-up is shortened but seen, the blow quick, the way home slow. For a shield: the three little poses below, before the first blow is written.
7. **Let the shield make way**: `node tools/motion/ward.mjs <class>`, **after every change of a deed**, then `door.mjs <class>`: 0. Only for those who carry a shield. Without it the old way out is played over the new deed.
8. **`landed.mjs <class>`**: 0, and `deed=great,signature` read line by line. Then **all body tests side by side** (table "Tested"), then the sheets (`bench.mjs`, `rows=ways`, `hands`, `deeds`), then `compare.mjs`, then the game, then the critics ([`critics_motion.md`](critics_motion.md)).
9. **Look at his doubles by eye**, sheet beside sheet: every skill from the hit on against the three blows and against the two signs. The test did not see them (below).

**What is known of the Lancer**, for whoever takes him: nine suits; his moves are cut from five sets (`sword`, `great`, `bow`, `axe`, `magic`); which pack he gets is not decided. His lance goes through his own shield in 3 of 70 deeds: Shield Slam (.27 s), Shield Throw (.10), Ironclad Juggernaut (.08). His sentence is *a wall that walks: the shield never leaves his front, the lance is driven, never swung*: a shield swung as wide as the Paladin's would break it. His back already carries a portcullis.

## The skin (true for every body)
- **The labels of the regions lie.** They were painted from outside, and the backs of the calves were called "torso". So they took the weights of the pelvis and hung on it like sails. **The old weights decide**: what hung on a shin before is shin.
- **Trousers hang on a belt.** What is near the belt may not go with the thigh, or the hip opens when the leg goes back. The thigh hands the cloth over to the hips along a curve: 18 cm under the joint it may keep all of it, at the joint seven tenths, 12 cm over it about a quarter (`SEAT`, `seat()` in `rerig.py`).
- **Where the model has no cloth inside, one looks through the man.** Breeches are drawn in from the mannequin until they lie 8 mm under everything the suit has there, in the darkest dull cloth of his own legs (`lining()`, 420 triangles). Once per model.
- **Always from the untouched originals**, never on top of a model that has been rebuilt: the second time the old weights are the first cure's, and they no longer say what is calf and what is coat.
- **Look from both sides.** The shield hides his left, and the sheets of the other eight suits showed walk and run from the right only: whether their left hip was open too, the designer could not say.

## The motion (true for everybody)
- **Turns are not places.** A recording made by a slim man puts the hands of a broad one somewhere else. The shield hung beside the ribs until the hands were fitted against the breastbone, not against the shoulder.
- **The camera looks down fifty degrees.** A recorded knight stoops and leans. What looks heroic from the front (a deep crouch, the chin down) is from up there a hood without a face. Walk and run may not lean; at the blow the chest comes up 10 degrees and the nose 14 (`up()` in his file).
- **A fighter in a studio looks past his enemy.** He stands sideways and his head goes with him. `gaze` in the rig gives back what the recording turns away.
- **A thing in the hand is not in the recording.** The mannequin had no shield as tall as a door: in 24 of 75 moves the mace went through it. Nobody saw it on the small sheets; a test did (`tools/tests/door.mjs`). Whatever a hero holds needs a test of its own before the critics come.
- **A test that leaves something out says so nowhere.** `door.mjs` left out `wake`, and there the mace was in the shield for .8 s. Read what a test skips before you believe its 0.
- **Three little poses end most quarrels between weapon and shield.** They stand at the head of his file; take the idea, not the numbers:

  | | What | When |
  |---|---|---|
  | `OPEN` | the shield swung wide like a door | from the wind-up until the weapon has passed |
  | `LOW` | the shield down and out | first thing on the way home from an open breast, so that its edge never goes across the throat |
  | `ASIDE` | the weapon beside him, upright | while he hides behind the shield: it is seen, and it is out of the way |

- **Running, the mace lies over the shoulder** (`SHOULDER`), its head a hand's breadth outside and behind. Upright before the breast it is gold on cream, and he has nothing in his hand. He is seen running more than doing anything else: judge that picture first.
- **A shield hangs in its straps.** Forearms slope, shields should not: `plumb` turns it towards upright.
- **A double comes from using one stretch of a recording for two deeds**, however differently they are written on top. What is held after the hit is what the eye keeps. **Give each deed an ending of its own.** `unique.mjs` compares what is written down; `twins.mjs` what is seen, but only the first form of a skill, and the plain blows only with `clips=1`. `twins.mjs` said 0 when the artist found four.
- **The hit is where the weapon is**, not where the count says. In Dawnblade and Zeal the damage fell beside the stroke. Look at the picture of the event for every deed.
- **The last picture before the stand gives a deed away.** If the weapon is snatched home, the deed needs `home: <second>` and a longer `out`. `home.mjs all=1` finds them.
- **A pose that is held goes on.** One frame held for half a second is a statue: `live: [from, to, strength]` lets him sink, breathe and strain.
- **Whoever travels has steps under him.** A recording that creeps while the body crosses metres is a man on a skate.

## The words that matter here
The rig's new ones act only for those who ask for them; `keep` and `gait.carry` are older and everybody's. Where they sit in the order of a step: [`ENGINE.md`](../ENGINE.md), "How a hero moves".

| Word | Where | What it does |
|---|---|---|
| `plumb: { by, most }` | `moves` | the hanging shield turns towards upright, by a share, never more than so many degrees |
| `gaze: { by, most, up }` | `moves` | neck and head give back what the recording looks away from straight ahead; the chin goes no higher than `up` degrees over the horizon. Not in a spin, a fall, or a clip that says `away` |
| `chin: 26` | a clip | how high he may look while this one plays: for a clip that calls to heaven |
| `ward: true` | `moves` | the shield arm makes way for the weapon as worked out in `<class>_ward.js`; `warded()` in `kit.js` hangs it on the deeds |
| `level: [k, sink]` | `moves` | the hips do not bounce in the walk: only the share `k` of their up and down is left, and they go `sink` leg lengths lower. His: `[.1, .04]`. Not in the run |
| `keep: { right: [0, .80, .92] }` | `moves` | the share of his **own pose** over the recording: standing, walking, running. For `left`, `right`, `sh` and any other channel; one number means the same in all three |
| `carry: { R: [7, 9] }` | `gait` | how many degrees the arm swings, **always a pair: walking, running** (`L`, `R`, `turn`, `nod`). A single number gives NaN, and the head vanishes. Only `late` and `hand` are single numbers |
| `carry: .14` | `fit.py` | something else again: how many metres lower the hand with the shield goes than in the recording |
| `calm: .5` | `fit.py` | the breast turns only so much of what it turned in the recording; for the run |
| `lift: .85` | `fit.py` | how much of what the hips had sunk is given back |
| `live: [from, to, strength]` | `U()` in his file | a held pose sinks, breathes and strains |
| `soles: [[from, to, 'LR', heel]]` | a clip | which boot is on the floor, and when; `heel` degrees up: on its ball |
| `stones: [[from, to]]` | a clip | the head of the weapon lies on the floor, however long it is |
| `bent(p, { aR, fR, hR })` | `kit.js` | directions of an arm written for a straight back, turned for a back bent `p` degrees forward |

## At peace: stowed
The owner: "Make sure when he's not in combat, he's stowing his weapon on his hip and his shield on his back." The rule for everybody is in [`gear.md`](../style/gear.md) ("Stowed"), what it asks of the stand in [`posing.md`](../style/posing.md) ("At peace"). He is the first.

**Two ways of being, one man.** `peace` in the hero's file is a second set of everything that says how he stands and goes: `stance`, `poise`, `gait`, `moves` (recordings of their own). The rig holds both and changes from one to the other (`change()` in `rig.js`) in one of three ways: under a deed (`stow`, `fetch`: the deed hides it), at once (`now`: nobody has looked yet), or in haste (any other deed is played while he is at peace: weapon and shield are in his hands within a tenth of a second, the body melts over in three tenths). The same foot is ahead in both, so nobody sees the change in the step.

**The words, for the next hero:**

| Word | Where | What it does |
|---|---|---|
| `peace: { stance, poise, gait, moves }` | his file | how he stands and goes with free hands. What is not named stays as in the fight |
| `peace.hip: { at: [y, z], way: [y, z] }` | his file | where the grip hangs, seen from the bone of the hips, and which way the haft goes from there. How far out it hangs nobody writes: it is reckoned from the clothes |
| `peace.back: { y, roll }` | his file | how far below the chest's own point the middle of the shield hangs, and how far its foot swings to his right. Distance and pitch are reckoned |
| `turns: t` | a clip | at that second the body underneath goes over into the other way of being. A clip without it, played at peace, means haste |
| `stows: { R: [from, to], L: [from, to] }` | a clip | from when to when each thing goes from the hand to its place |
| `fetches: { … }` | a clip | the same, back into the hand |
| `null` for a channel in a key; `rec(t, 'L', 'R')` in `kit.js` | any clip | until then the limb belongs to the recording, and goes over on the way to the next key that names it. Without it the first key of an arm holds from the first moment, however late it stands |

**When he does it** (`wary()` in `hero.js`): he takes them up when somebody awake is within 16 m or asleep within 14, when a guardian stands, or when he strikes; he puts them away 2.5 seconds after the last blow, with nobody near for half a second. In Herrington Hollow and in the hall always. On the doll in the bag he keeps them in his hands: there one looks at the gear.

**What is reckoned** (`hip()` and `back()` in `arms.js`), for whatever he wears at that moment and once for each change of clothes: every point of the cloth beside the haft pushes it outwards, and what goes with the thigh counts wherever the thigh may swing it; every point of the back under the boards pushes the shield off, with more room for coat tails (they blow about), for shoulders (they roll) and for a head thrown back; its foot may stand off, its head may not; a helmet that reaches back sends it lower down. Both hang on straps: they come a little after the body.

**The hand on the mace.** The left hand lies on the grip while he stands, walks and runs. It is not only fine to look at: hanging free, the arm swung through the haft at every step, in every suit.

**The test:** `node tools/tests/stowed.mjs` (16 seconds, no browser): nine suits with every mace and every shield, and 28 mixtures with other heroes' armour; standing, walking, running; how fast he draws and whether a blow finds his hand empty. In the game, three lands, 450 seconds: 562 blows, none with the mace anywhere but in his hand.

**What it taught.** The bone that is drawn is not always where the rig says: a hand that turns very fast is held back for some frames, so whatever hangs on another bone and is moved by the hand must ask the drawn bone. And a heel kicked up behind him is behind the shield, not in it: only a leg that goes from one side of the boards to the other goes through them.

- To be looked at: from behind and from both sides, standing, walking, running and in the turn; all nine suits (the cloak of the Pilgrim lies where the shield goes); every shield he can carry; the way from the hand to the hip and back; and a foe who comes suddenly: the first blow may not wait.

## Tested
The readings on the finished man, the one of round 14, stand in [`HANDOFF.md`](../HANDOFF.md), 10.2c. This older table was read on 27 December after round 10, before the stowing; it says what each must be.

| Test | Must be | Reading |
|---|---|---|
| `syntax.mjs` | 0 | 0 |
| `unique.mjs --all` | 0 | 0 of 769 |
| `twins.mjs paladin` | 0 | 0 of 703 pairs. With `clips=1` one: the skill Smite, which is the plain blow |
| `door.mjs paladin` | 0 | 0 of 76 |
| `inside.mjs paladin` | 0 | 0 of 69, by the test as it was then: without `wake` |
| `wrists.mjs`, `hafts.mjs`, `elbows.mjs`, `whips.mjs`, `fallen.mjs` | 0 | 0 each |
| `poses.mjs`, `feet.mjs`, `home.mjs all=1` | no `!` | none; quickest way home 7.2 m/s (Condemn), limit 11 |
| `faces.mjs` | nothing long near the head | 6 of 61 within 17 cm, for .02 to .05 s |
| `skins.py`, `relief.py --check` | ok | ok |
| `acting.mjs only=paladin`, `motion.mjs only=paladin`, `webs.mjs only=paladin_`, `grips.js`, `looks.js paladin`, `play.js` | see their heads | not run |

## Open
1. The shoulds of round 14, worst first: above.
2. What is left over from round 10: under the table of musts.
3. Done: `twins.mjs` looks at every form of a skill, at the plain blows and the signs.
4. Points under the knee that hang on another bone (`rerig.py look`): Black Sun 125, Candlemartyr 95, Cathedral 40, Blue Window 25, Seraph 24. Looked at in 18 moments each: only ragged hems, no fault seen.
5. Then the next hero.
