# The heroes' motion and models: the message for the next account

Paste **everything below the line** into a new Claude Code session that has the repository `Agilancer/velscour2`. State of 31 December 2026. Whoever hands over next brings it up to date. (The message for the game as a whole, not only its heroes, is [`HANDOFF_PROMPT.md`](HANDOFF_PROMPT.md).)

---

You are taking over the **twenty heroes of Velscour 2**: how they move, how they hold and swing their weapons, and whether their bodies and faces are properly shaped. Velscour 2 is my grimdark isometric action RPG that plays itself, in full 3D in the browser, on phones both ways up and on PC. It is always written **Velscour 2**, never with Roman numerals.

Go on as if the last session had never left. You need nothing from it but this message and the repository. **Do not start over, do not improve what is approved, do not deviate from the rules below.** Everything has been asked for, at length, more than once.

Contents: 1 the job · 2 my rules · 3 where everybody stands · 4 the machine and what is not in the repository · 5 branches · 6 how a hero is made, step by step · 7 how a deed is written · 8 the blade meets the foe · 9 the tests · 10 how to look · 11 the five critics · 12 pull request and merge · 13 notes from Kiln Studio · 14 traps · 15 each hero · 16 your first day · 17 never.

---

## 1. The job

I asked for this on 29 December 2026:

> "Delete ALL the animations from all 20 characters. Do not reference them at all. Start completely over. [...] use all the proper rigging files in the attached zips. Make sure the proper gendered animations go to the proper genders. Use BlenderMCP."

> "Re-do all the animations for the required skills within the game." · "There are 20 heroes including the new vampire class." · "Make sure all the weapons look perfect and don't act strange, like the lancer's lance bends weirdly sometimes." · "Make sure weapons have skeletons."

And on 30 December, when the first two were good:

> "Looks great. Keep working on everyone else, and apply all the exact same rules and prompts and everything I told you still applies. DO NOT DEVIATE. Make sure to apply the same rules to the 'at peace run' too."

> "Push PR and merge as you finish each character."

So: **one hero after the other**, each rebuilt from my recorded clips, each with a clay check of body, face and hands, each through all tests and five critics, each shown to me before and after, each in a pull request of its own, merged. 28 clips, 36 skills and 2 signs a hero, plus stand, walk and run, armed and at peace.

## 2. My rules, in my words where it matters

### The clips lead
> "YOU SHOULD BE USING THE CLIPS MORE THAN DOING THIS BY HAND."
> "NO MORE STUPID FUCKING DECISIONS AND NOT FOLLOWING DIRECTIONS, OKAY?"
> "CHECK THE ORIGINAL ANIMATIONS I ATTACHED AS WELL, AS YOU OBVIOUSLY DIDNT TOUCH THEM"
> "ARE YOU GOING TO USE ALL THE CLIPS WHEN YOU GO AND BUILD OUT THE OTHER MODELS?" The answer was yes. Keep it.

1. Every move starts as the **bare clip**: legs, hips, trunk, striking arm and timing as recorded. Typed keys only for what no clip can know: a second weapon, the face of a shield, the edge, the grip, two hands on one shaft, a joint past a man's limit, clipping. If a clip does not fit, **take another clip of mine**, do not pose over it.
2. Three sources, all three gone through **completely** for every hero: Universal Animation Library 1, Universal Animation Library 2, and the folder Custom Kine (98 clips; "ESPECIALLY THE WEAPON SWINGS AND SHIELD STUFF"). For each hero write `docs/briefs/clips/<hero>.md`: one line a clip, what it was used for or in five words why not; then one line a move: clip, cut, what was set by hand.
3. Nothing of the old motion, nothing out of git history. **No KayKit, no Mesh2Motion, no Mixamo or Adobe pack, none of Kiln's ready-made motions, none of its rigging.**
4. If you want to do anything differently from what I said: **ask first**.

### Eight angles and one from above, every single time
> "you can cut it down to 8 angles, and one from above" (the owner, 1 January 2027). Until then it was sixteen; why it must never be fewer:
> "I TOLD YOU EVERY FUCKING TIME SIXTEEN FUCKING ANGLES GOD DAMN IT." · "When you only checked from 2 or 4 angles, all of your animations and poses looked [awful]."

5. Every look at a move, a quick one too, a helper's and a critic's too: all eight sides and from above, the whole sheet, at least 9 moments, 12 for a blow, **front first, and large**. Never two, never four. A move not seen from all nine is not finished. A green test is no proof; the picture is.

### Tell me what is not done
> "WHAT OTHER THINGS ARENT YOU DOING?! CAUSE YOU ARENT TELLING ME."

6. Every report says, **without being asked**: what failed, what was skipped, what was set by hand, what is only nearly good. In plain words, short.

### Bodies
7. Nobody bends as a man cannot. The shoulders once looked dislocated in almost every swing: the breast turns the weapon, not the shoulder. `human.mjs` 0, and a physiologist among the critics.
8. **No hero crouches** in the stand, the walk or the run. Upright is not limp.
9. Walk and run at true pace, no stroll sped up. No frozen pose over .3 s.
10. Women are **Ranger, Rogue, Dragon Knight, Carrion Witch, Boomerang Knight**: clips from the folder `F`, a bearing of her own, no stand, walk or run shared with a man. The other fifteen are men, clips from `M`.
11. **The run at peace.** The jog of the library turns the shoulders 76 to 90 degrees, and I called that womanish on a man. Every man's jog goes through `steady.py`: shoulder line 25 to 32 degrees in all, elbows at the ribs, fists forward, left and right alike. Women's is calmed as well, with values of their own. No two heroes the same values.
12. At peace **both hands are free** and the weapons are away.

### Weapons
13. > "MAKE SURE HIS AXE BLADES ARE POINTING THE RIGHT FUCKING WAY." · "When somebody holds an axe, they don't bend their wrist like that. The head of the axe has weight to it." · "HES NOT HOLDING THE AXE WITH HIS HANDS" and, when it was right, "LIKE THAT! JESUS".
    The haft lies square across the forearm (72 to 90 degrees) in a **closed** fist, wrist straight; the heavy head hangs and trails; the edge leads.
14. **The blade meets the foe**: at the hit and after it. Not the side, not the back, not past them. See section 8.
15. Hand right under the guard of a sword, never on the pommel. Both hands truly on a two-handed weapon. No weapon bends, hops, goes through its owner, their cloak or their other arm. Hang it where it hangs without going through anything.
16. Real technique of that weapon. I made the last session read a dozen articles about it; they are in `docs/research/weapons_in_motion.md`. "But use the animations as the main source and reference point for style and what not."
17. The **Dragoon** fights two-handed and carries **no shield**; he spins it, throws it, leaps hugely. The **Lancer's** lance never bends. The Barbarian's axes point straight ahead at rest, edges plumb.

### Alike
18. No two skills share an effect, a motion or a sound; no two heroes a cut. `unique.mjs --all`, `twins.mjs`.

### Bodies in clay
> "Make sure you go over everyone's bodies/faces and make sure everything looks amazing using the new clay feature, even the guys that are done. Apply it to everyone, and add it into the current workflow." · "Go over their bodies too, make sure everything is shaped properly."

19. All twenty, finished ones too: `bench.mjs rows=clay` and `rows=grips`, before the critics. Sharp, readable faces; eyes and mouth in the form, not only in the paint.

### The Rogue
> "Make sure to spend extra attention and detail on the rogue making sure she comes out perfect."

20. Her own brief, `docs/briefs/rogue.md`; a round of the five critics for her alone, 9 from each wanted; whoever leads the work looks at every single sheet of hers before I do.

### How we work
21. "SHOW ME IN THE MODEL VIEWER SIDE BY SIDE ANIMATIONS": before and after in the moving player, not in stills.
22. "BE sure to pull main for any changes" before each merge. Other sessions merge into `main` all day.
23. Compute is short. Four helpers at once is the ceiling, critics included. Run numbers without a browser first; film what you changed; the whole suite when the hero is whole. "Be sure to be writing to handoff documents consistently and pushing PR and merging as each character gets re-finished, as we're running out of compute."
24. **Money:** no paid generator (Tripo, Meshy, Blender's `generate_3d` and others) without my yes for that one call, with tool, options and price named first. The Kiln plugin allows itself those tools; my rule stands above it.
25. The repository is **public**: nothing personal of mine, no key, token or signed link, no names of AI models in it.
26. Never push to `main` directly, never force. Never switch on auto-merge unless I say so.
27. The ten rules in `CLAUDE.md` hold as well.

## 2a. 31 December 2026, afternoon and evening: read this before you spend anything

A session worked on five heroes at once, judged moves from two or three cut-out rows, typed arms over clips and read the binding papers only when the owner protested. The owner: "FOLLOW ALL INSTRUCTIONS PRECISELY", "16 ANGLES", "it means you read all the documents", "work on them as they are". Compute is nearly gone. **Nothing of that day is on `main`; all of it lies on `claude/ual-heroes`.** At most **two** helpers at once, critics included. One hero alone, to the end, then the next. Since 1 January 2027 every merge to `main` goes live at velscour.com/v2.

| Hero | What changed that day | What is known to be wrong now |
|---|---|---|
| Lancer | musts of round 12 rebuilt, every thrust on the foe's middle, seven wishes; animator 8.1 APPROVE (`round14`), given BEFORE Knight Captain, swing4, guard and Sunspear were changed again | **guard**: the lance touches the door .03 to .42 s (`clash.mjs wait=60`). **Sunspear**: led by the recorded throw now, but the lance comes from the hip and not over the shoulder, so it may look like swing5 again; touches the door .60 to .65. swing4: the door tips 15 degrees at .57. slam hides his face from straight ahead .24 to .34. Body: right thumb a spike in the closed fist, 184 small holes (`darn.py lancer_gatewarden`). Four critics have not seen him |
| Dragoon | dives, Spearstep, signs: in the middle, by a helper | not looked at, not measured as a whole |
| Death Knight, Dragon Knight | red tests, arms nearer to the clips: in the middle, by helpers | not looked at. The Dragon Knight's numbers were clean when her helper was stopped |
| Rogue | hits of swing2, 3, 4 moved, two blades turned into the blow; `rogue_edge.js` from the new `tools/motion/edges2.mjs` (`edge: 'laid'`, never `true`: that flips her left dagger) | 16 blows pass beside him or go in flat. Mutilate: the left dagger hangs down beside her and strikes nobody. Eviscerate: the hit is told .05 s too early |

Tests changed: `bites.mjs` judges a lance, spear or rapier by its point, a mace without an edge, a dagger as stab or cut; `wrists.mjs` measures a dagger turned back from its own end. The suits (`assets/models`, `tools/forge/zones.py`) belong to another session in the same folder: wait for them before you mend the Lancer's thumb.

**Cheapest next step:** the Lancer's guard and Sunspear, his whole suite, the sheets of what changed, then the other four critics, one or two at a time.

## 2b. 1 January 2027: critics' round 14 on all five, and what was repaired since

Nobody is finished, nothing of it is merged. Marks of round 14 (verdicts: `docs/critics/ual_overhaul/round14/`), artist / animator / technical lead / physiologist / weapon master:
- Lancer 7.0 / 7.7 / 8.0 ok / 8.1 ok / 7.9. Dragoon 7.0 / 7.8 / 7.5 / 7.4 / 7.4. Rogue (needs 9) 7.5 / 7.2 / 7.5 / 7.4 / 6.2. Death Knight 7.4 / 7.1 / 7.6 / 7.1 / 7.3. Dragon Knight 7.0 / 7.2 / 7.5 / 6.5 / 6.7.

**Repaired after those marks.** Lancer: Sunspear, guard, short cut, Captain, push, wake, fetch, two hurts, and seven deeds whose lance arm was typed; clash free in all 72. Dragoon: jabs a, d, e, great stroke, Thousandfold Impalement, Storm Dive, Dragonfall, pray, fetch, the pennant (`w_cliff_spear`). Rogue: hit moments of eight blows; Backstab, Fangs of the Earth, Open the Vein, Cheap Shot, Mutilate, Eviscerate and the signature led by recordings instead of typed arms.

**Next, in this order.** 1. Lancer back to animator (round 15 was begun, `round15/lancer_animator.md`; it may be unfinished) and weapon master. 2. Dragoon back to the same critics. 3. Rogue: Mutilate's left arm before her face .34 to .49; signature, left blade 5 cm in the right thigh at 1.07; Open the Vein, wound and weapon 34 cm apart (arrives); edges of the signature; then the musts not touched yet: swing6 hop, seven wrists, left dagger along the forearm, Blood Dance, Thousand Cuts, great stroke 2. 4. Death Knight and Dragon Knight: nothing repaired yet.

**Bodies, state of 1 January 2027 (evening).** Done on all five: thumbs (`tools/rig/thumb.py`, they hang on the hand and lie over the fist), knuckles (`tools/rig/knuckles.py`; Death Knight `times=6`), loose scraps (`tools/forge/scraps.py`: `loose.py` leaves the first suit of every class alone), small holes (`darn.py --fix`), edges levelled anew. After a change of a hand: `hafts.mjs`, `edges2.mjs ... write=1` twice, `flesh.mjs`, `human.mjs`, `inside.mjs`.
- **Lancer**: besides, blood and blue mail (`tools/forge/hush.py`). The artist has him for round 15 (`round15/lancer_artist.md`; if it is not there, ask again). If APPROVE: pull request, merge, look at the publish run. Known and left: one picture (1/60 s) of shield on shin after Valiant Leap; forearm in the floor in `wake`.
- **Dragoon, next**: left flank open, skull at the belt hangs on nothing, pennant stands up (round 14, artist, musts 1 to 3). Then Rogue (sheaths, apron, flask, open hand after a throw, neck in great), Dragon Knight (shield in her shoulder, front cloth when dead), Death Knight (look at the skirt in die2 and the skull). Then artist on each, technical lead on Dragoon and Rogue again.
- Not seen by any critic since the hands changed: Knights of the Round (Lancer), swing2, stow and Dark Runeweapon (Death Knight), Kidney Shot and Choke Powder (Rogue): film them.

Before that it stood so: **Bodies of all five wait**: every suit is changed on `claude/suit-pieces` (another session). It is on `main` since 1 January 2027 (PR 187) and merged into `claude/ual-heroes`; the repair is under way. Found in round 14: Lancer hips, skirt scraps, thumb; Dragoon left flank, belt skull, skirt strips; Rogue thumb, sheaths, apron; Death Knight skirt in die2, skull; Dragon Knight shield in her shoulder, thumbs, front cloth. Blender and Kiln for the clay were ordered and not used yet.

### Critics' round 15, as it stands (1 January 2027; eight angles and one from above)

Verdicts: `docs/critics/ual_overhaul/round15/`. Nobody is merged yet. All bodies are open: no suit may be touched until `claude/suit-pieces` is on `main`.

- **Lancer**: motion passed by all four: animator 8.2, weapon master 8.2, physiologist 8.1 and technical lead 8.0 (the last two in round 14). Open: artist (body).
- **Dragoon**: motion passed by all four: animator 8.0, physiologist 8.1, weapon master 8.1, technical lead 8.1 (7.7 with the body). Open: artist; the strips at the hip are a must.
- **Rogue**: motion passed by all four: animator 8.1, weapon master 8.9, technical lead 8.1 (7.6 with the body: sheaths and thumbs), physiologist 8.2. Since then the left sleeve in Mutilate was cured (178 degrees in one picture, now 49); no critic has seen that. Open: artist.
- **Dragon Knight** (a woman): motion passed by all four: animator 8.0, physiologist 8.1, weapon master 8.1, technical lead 8.1 (8.0 with the body, on condition that the black skirt and fur of the far model do not show on a phone). Since then the shield in Wyrmfire Thrust b no longer hides her face and nothing goes through it in Dragon Claw b; no critic has seen that. Open: artist. Shoulds: wake (shield 25 cm in the floor), guard before her eyes in Molten Fissure and Spiked Carapace, the sword grazes the shield in swing1, Dragon Charge hits late, legs of signature, Sunfall, leap.
- **Death Knight**: all four critics of motion pass him: animator 8.0, physiologist 8.3, weapon master 8.1, technical lead 8.1 (whole 8.0). Only the artist is open. The skull hangs at the back of his right hip now (`charm` in `heroes.js`: before the left hip the hand went through it, behind the left hip the sword on his back did); the skirt of the dead is let down towards the feet (`moves.laid` in `rig.js`, him alone); Rune Strike strikes from a lunge (`stands(..., push)` in `death_knight_base.js`). Physiologist (8.3 now) and weapon master (8.1) looked again after the changes and their marks hold. Seen by no critic since: animator and technical lead have not seen Rune Strike with the hips forward; nobody has seen swing5, Obliterate and Glacial Advance with the lower cut (small change, tests as before). Host of the Damned: a straighter wrist was searched for and every cure cost the left arm or put the fist into the waist; left as the critics passed it. Shoulds: Host of the Damned, right wrist @ .45; Death Strike, hilt on the skull .65 s; casts on still legs; slam stops 42 to 60 cm over the floor; Glacial Advance never nears the ice; signature, three steps in .3 s; Spectral Scythe like swing1, Blood Strike like swing2; great, right boot bent @ 1.00 to 1.85; the skull is rigid and stands off behind him; the other ones in `round15/deathknight_*.md`. `covered` is for shields and means nothing for him.

What helped, for whoever comes after: (1) `forearm.mjs` asks only about the arm; shoulder and breast can stand through the shield while it says 0: count the skin of `clavR` and `chest` before the board too. (2) A sleeve that flips is mostly one hand-set key too many: take it out before searching. (3) A search in small steps never leaves a bad place; let it take worse steps at first. (4) A hand that is to let go of a hilt needs its fist open first; often it is better that it stays.

## 3. Where everybody stands

**1 January 2027: the Lancer and the Dragoon are done.** What is written about them further down as open is history. Next: Dragon Knight, Death Knight and Rogue, whose motion all four judges of motion have passed; their bodies go to the artist. **After them, at the owner's word: Wizard, Gunner, Ninja, Slime Lord, Bard.** Never use `snags.py` on a torn skirt without holding the clay beside the old one: it cut 1,550 cm2 of cloth out of the far Death Knight and a hole into the Dragon Knight's back; both were built again without it.

**Finished** means: five critics at 8.0 or more and APPROVE with no "must" left, eight sides and above looked at, suite run, clay check done, blade check (`bites.mjs`) for whoever swings an axe, hammer or mace, pull request merged, shown to me.

| Hero | Where | State | What is left |
|---|---|---|---|
| **Barbarian** | `main` | **finished** 31 December: my fifteen notes cured, `bites` 0, round 13: animator 8.0, technical lead 8.0, physiologist 8.1, weapon master 8.2, character artist 8.0, all APPROVE, no must | nothing, unless I write new notes; wishes of the critics in section 15 |
| **Paladin** | `main` | motion approved by five and by me | his mace has **not** been held against the blade law: `bites.mjs` counts 23 (a mace has no edge: see section 8, "Maces"); one weapon hop; Lightwell hides his face .10 s; clay check |
| **Lancer** | `main` | **finished** 1 January 2027: round 15 and 14 ([verdicts](critics/ual_overhaul/round15)): animator 8.2, physiologist 8.1, weapon master 8.2, technical lead 8.0, character artist 8.0, all APPROVE, no must | wishes only: calf rims, a split on the inner right shin, a flap on the far left thigh plate, bare eyes and mouth; `flesh.mjs` 1 (Valiant Leap, the shield in his left shin for one picture at 1.47), `flinch.mjs` 1 (hurt2: breast back 18 degrees), `landed.mjs` 1 (Lance Charge) |
| **Dragoon** | `main` | **finished** 1 January 2027: round 15 ([verdicts](critics/ual_overhaul/round15)): animator 8.0, physiologist 8.1, weapon master 8.1, technical lead 8.2 for the motion and 8.0 for the whole, character artist 8.0, all APPROVE, no must | wishes only: a hook of 4 cm on the right rear strip, smooth hips and pale shards from behind in the far level, a loop for the spear on his back, pale patches under the armpits, creases of the left fist; the shaft goes through the right wing in `pray` (1.80 to 2.15) and Bloodfire Nova (.37 to .48) and lies across his eyes in `raise`; `ribbons.mjs` 1 (Thousandfold Impalement, .30 s), `landed.mjs` 1 (a boot hangs after a blow) |
| **Rogue** | `main` | **finished** 1 January 2027: round 15 ([verdicts](critics/ual_overhaul/round15)): animator 8.2, physiologist 8.2, weapon master 8.8, technical lead 8.2 for the motion and 8.1 for the whole, character artist 8.0, all APPROVE, no must | the owner wishes 9: her wishes and red tests stand in `STATUS.md` |
| **Death Knight** | `main` | **finished** 1 January 2027: round 15 ([verdicts](critics/ual_overhaul/round15)): animator 8.0, physiologist 8.3, weapon master 8.2, technical lead 8.1 for the motion and 8.0 for the whole, character artist 8.1, all APPROVE, no must | wishes only, and the red tests named in `STATUS.md`; no recording of his needs a name in `CREDITS.md` |
| **Dragon Knight** | `main` | **finished** 1 January 2027: round 15 ([verdicts](critics/ual_overhaul/round15)): animator 8.0, physiologist 8.1, weapon master 8.1, technical lead 8.1 for the motion and 8.0 for the whole, character artist 8.0, all APPROVE, no must | wishes only, and the red tests named in `STATUS.md`. Her recordings by ACCAD and 100STYLE stand in `CREDITS.md`: compare that list with every hero's motion file before a merge |
| **Gunner** | `main` | **finished** 1 January 2027: round 16 ([verdicts](critics/ual_overhaul/round16)): animator 8.1, physiologist 8.3, weapon master 8.3, technical lead 8.1, character artist 8.1, all APPROVE, no must | wishes only, and the red tests named in `STATUS.md`. `k-` recordings by ACCAD stand in `CREDITS.md` |
| **Wizard** | `main` | **finished** 1 January 2027: round 16 ([verdicts](critics/ual_overhaul/round16)): weapon master 8.2, physiologist 8.2, animator 8.1, technical lead 8.2, character artist 8.0, all APPROVE, no must | wishes only, and the three red tests named in `STATUS.md` |
| Ninja, Slime Lord, Bard | `claude/ual-heroes` | **in work**; all three bodies have passed the artist (8.0 each) | the order of work in [`briefs/hero_rebuild.md`](briefs/hero_rebuild.md) |
| Monk, Boomerang Knight, Vampire, Ranger, Totem Master, Necromancer, Arcane Sorcerer, Carrion Witch | plain base | **not begun**: they stand, walk and fight on the plain base (`src/anim/ual/base.js`) that everybody without a file of their own shares | everything, in this order, one pull request each |

"Branch" is `claude/ual-heroes`. On `main` the finished eight are entered in `src/anim/own/all.js`; on the branch Wizard, Ninja and Slime Lord as well, unfinished.

**The suite, measured on 31 December on the branch** (what was red; everything not named was green):

| Test | Paladin | Lancer | Dragoon | Rogue | Death Knight | Dragon Knight |
|---|---|---|---|---|---|---|
| `bites` (written for axes: read section 8 first) | 23 | 20 | 16 | 27 | 21 | 22 |
| `flesh` | | 3 | | | | 1 |
| `clash` | | 1 | | | | 11 |
| `inside` | | | 2 | | | |
| `human` | | slam: right hip 4 over | pray: left collar bone 8 over | | swing4: left arm across 13 over | Dragon Leap: groin 5 over |
| `wrists` | | | | 28 | 1 | |
| `whips` | | | | 1 (great) | 2 (Dancing Rune Weapon, Obliterate) | 3 (fetch, throw, channel) |
| `hops` | 1 | | | 1 | | |
| `landed` | | 1 | | 2 | | 4 |
| `twins` | | | | | 1 pair | |
| `arrives` | | | | 1 | | 2 |
| `ankles`, `weight skills=1` | | | | | | 1, 1 |
| `poses` (crown to the camera) | | | | 4 | to look at | |
| `glide skills=1` | | | | 1 (Blood Dance 164 cm) | | |
| `edges` | | 13 (a lance has none) | | | | |
| `covered` (face hidden at the hit) | Lightwell .10 s | slam .13 s | | | | |
| `style` | everywhere 1: a file of mine that is not in git | | | | | |

One run each. The lists by deed come back in a minute with the test itself.

## 4. The machine, and what is not in the repository

`docs/HANDOFF.md` sections 1 to 6 tell about any machine; `bash tools/setup.sh` sets a new one up. For the heroes you need besides:

| What | Where it comes from | Where it is expected |
|---|---|---|
| **Universal Animation Library 1 and 2 (Standard)**, CC0, by Quaternius | my two zips; also free on the maker's page (quaternius.com, itch.io) | `Rigging Animation Library/Universal Animation Library[Standard]*`, `...2[Standard]*` beside the game, never in git |
| **Custom Kine**, 98 GLB | mine: ask me for the folder. 86 are Quaternius (CC0), 10 ACCAD (CC BY 3.0), 2 100STYLE (CC BY 4.0) | `Rigging Animation Library/Custom Kine/` |
| Blender 5.2 with the MCP add-on on port 9876 | blender.org | only for close work on bodies; the sheets need no Blender |
| Kiln for Blender 3.0.0 (free, MIT) | `docs/briefs/kiln.md` says how, with the cure for Windows | plugin folder of Claude Code |
| Python with numpy and Pillow, Node, Playwright | `tools/setup.sh` | on my PC plain `python` is the right one |

**Never commit** raw zips, FBX, GLB sources, `.npz`, `Rigging Animation Library/`, `kiln-studio/`, `.kiln-studio/`, `.lab/`. Nor my three files that lie untracked in the main checkout: `velscour2_3d_models_poses_overhaul_prompt.md`, `velscour2_ost.zip`, `velscour2_quaternius_ual_*_prompt.md`. So **never `git add -A` there**: add by name.

If the recordings are missing on your machine you can still do everything that starts from clips already cut: what a hero uses is packed in `assets/motion/<set>.bin` and that is in git. For a new cut or a new hero you need the archives.

**Working copies of the archives.** On my PC they lie ready in `.lab/npz` (UAL: `M` and `F`, 171 and 168 clips: three sprints with a shield were cut in addition, so `check` calls that one difference a fault, and only that) and `.lab/kine` (the 98), the clips already laid on the seven rebuilt heroes in `.lab/fit` (`lan_` Lancer, `dra_` Dragoon, `rog_` Rogue, `dk_` Death Knight, `drk_` Dragon Knight). On another machine, once:
```bash
# UAL: unpack both zips to <SRC>/ual1 and <SRC>/ual2; then inside Blender, once with BODY='M', once with 'F' (the head of ual_read.py explains it):
#   import runpy; runpy.run_path('<repo>/tools/motion/ual_read.py', init_globals=dict(SRC='<SRC>', OUT='<repo>/.lab/npz', BODY='M', PART='0/1'))
python tools/motion/ual_read.py check .lab/npz                                            # what must hold of every clip
python -I tools/motion/kine_read.py read "Rigging Animation Library/Custom Kine" .lab/kine     # no Blender, seconds
python -I tools/motion/kine_read.py list .lab/kine                                        # length, top speed and when, whose work
```

**Windows.** My folder has six blanks and a `!` in its name: put **every** path in double quotes (a script of mine once made stray folders because one was not). In every Bash call that films: `. tools/motion/lab/env.sh`, or `export NODE_PATH="$(cygpath -w "$(npm root -g)")"`: the shell forgets it from call to call. Files are CRLF in the working copy: when you patch with Python, open with `newline=''`. `git grep` instead of `grep -r`, and never `find` over the repository: it holds a gigabyte.

## 5. Branches

- `claude/ual-heroes`: the workshop. All seven rebuilt heroes, all tools, all verdicts. It is never merged as a whole. Bring `origin/main` into it often (`git fetch origin && git merge origin/main`).
- One branch a hero for the pull request (section 12), cut from fresh `origin/main`, with only that hero's files.
- Leave the other branches and worktrees alone: they belong to other sessions. Some of my old worktrees in the temp folder of my PC (`v2ship`, `v2blend_72cba254`) may go when I say so.

## 6. How a hero is made, step by step

Read before your first hero, in this order: `CLAUDE.md`; `docs/briefs/hero_rebuild.md` (the brief for makers, with all that was learned the hard way); `docs/briefs/human_swings.md`; `docs/style/animation.md`; `docs/style/posing.md`; the hero's rows in `docs/style/characters.md` and `docs/style/abilities.md`; then the code of the example nearest to him: `src/anim/own/barbarian*.js` (two heavy weapons), `paladin*.js` (one hand and a shield), `dragoon*.js` (two hands on a shaft), `lancer*.js` (a long thing past a big shield), `rogue*.js` (two short blades), with `kit.js`, `deeds.js`, `lend.js`, `turns.js`.

**1. Know who he is.** Section 15 and `docs/style/characters.md`. What leads (chest, knees, sword, staff...)? How is this weapon really used? What has everybody else already taken (`docs/briefs/clips/`)?

**2. See every clip on his body**, whole, from eight sides and above, small pictures are enough:
```bash
python tools/motion/ual_read.py deal .lab/npz <hero> .lab/raw_<hero> name=Clip[,rm][,mirror] ...     # takes M or F by itself; rm: the travelling one
python -I tools/motion/kine_read.py deal .lab/kine <hero> .lab/raw_<hero> name=clip[,from,to][,mirror] ...
python tools/motion/fit.py <hero> .lab/raw_<hero> .lab/fit_<hero>          # laid on this body: hands, hips, head
python tools/motion/pack.py .lab/fit_<hero> assets/motion                  # -> assets/motion/<set>.bin, the name small letters WITHOUT underscore or it is never loaded
. tools/motion/lab/env.sh
bash tools/motion/lab/gate.sh node tools/review/bench.mjs .lab/raw_look <hero> rows=deeds raw=<set>/<clip> round=9 n=12
```
Look at the **whole** clip before you cut it: the Paladin's great stroke had once been entered after its own impact.

**3. The plan as a table**, before anything is cut: every clip, all 36 skills, both signs. Columns: clip and seconds, which hand, line of the blow, where the body is at the hit, how it ends. **No two rows alike.** The names that are needed: `docs/briefs/ual_need.json`, plus `swing4`, `swing5`, `guard2`, `die2`, `hurt2`, `hurt3` where they are missing. The table goes into `docs/briefs/clips/<hero>.md`.

**4. Stand, walk, run**, armed and at peace. For a man's jog at peace:
```bash
python tools/motion/steady.py .lab/fit_<hero> <Hero> run run-easy yaw=.3 tuck=22 cross=18 drive=1.15      # start here, then values of his own; a woman yaw=.45 and her own arms
```
Then `surge`, `limp`, `stance`, `pace`, `feet`, `upright`, `stowed`. If a boot pushes: the speed of the clip (`belt()` in `pack.py`). If he limps: `node tools/motion/balance.mjs`. A heavy man does not fly: `moves.bound`.

**5. The blows, then the four books, then the signs**, each in a file of its own (`<hero>_blows.js`, `<hero>_<book>.js`, shared things in `<hero>_base.js`, who he is in `<hero>.js`), and one line in `src/anim/own/all.js`. Bare clip first, look, then only what the clip cannot know. New files for `main` need nothing else: `src/anim/heroes.js` reads `all.js`.

**6. Weapons.** Shield: `ward.mjs`, `cover.mjs` or `flank.mjs`. Axe: `bite.mjs`, then `edges.mjs write=1` **twice** (section 8). Way home that hops or grazes: `node tools/motion/free.mjs <hero> "<deed>" hop=1`. New heroes set `late: 'roll'` in `moves` (Barbarian and Paladin stay without it: they are approved as they are).

**7. Clay**: section 10. **8. Whole suite**: section 9. **9. Sheets of everything, all looked at by you.** **10. Five critics**: section 11. Cure, film again, back to the same critics. **11. Pull request, merge, show me**: section 12. **12. Papers.**

A hero takes one session of concentrated work or two. Up to four helpers may work side by side, one hero each, never two on the same files; the brief for them is `docs/briefs/hero_rebuild.md` plus the hero's part of section 15. A helper's report is not proof: open the pictures.

## 7. How a deed is written

`src/anim/own/kit.js` and `deeds.js` are the grammar; the head of `barbarian_base.js` shows it in use.

```js
swing2: act('k-row-mid',                         // the recording; '~' before it: in a mirror
  [[0, .40], [.31, .67], [.40, .76]],            // [second of the deed, second of the recording, another recording from here on, where the last one had got to, how long they melt]
  hit(.33),                                      // or [[.10,'whoosh'],[.21,'hit'],[.56,'whoosh'],[.70,'land']]
  { fade: .20, tail: .40,                        // how long into it, how long home
    via: [[.55, past('L')]],                     // on the way home the weapon goes round the thigh
    up: [[0,O3],[.26,[26,0,0],[0,-.03,.02],-20],[.72,O3]],     // trunk [bow, turn, lean], hips in leg lengths, the whole man turned by degrees
    f: also(necked(48), hipped(42), sinks('L', .58, .25)) })   // what is done to each recorded picture
```

| Word (`f:`) | What it does | For what |
|---|---|---|
| `lend(s, clip, at, how much)` | one arm out of another recording | the second weapon |
| `turned(s, [x,y,z], [[t,deg]...])` | one arm turned as a whole: `[1,0,0]` more = lower, `[0,1,0]` more = to his left | bring the blow onto the foe, hold it there |
| `sinks(s, from, by, most)` | the arm that has struck, or not struck, sinks as he stands | nobody holds an axe level without need |
| `guards(s, from, by, most)` | the other weapon becomes a guard | two weapons |
| `narrow([[t,deg]...])` | both arms nearer to the middle | recordings that open wide |
| `rolled`, `folds`, `palm`, `collar` | upper arm about itself, elbow, hand, shoulder blade | joints past their limit |
| `necked(most)`, `faced`, `nods` | head stays on the foe while the breast flies round | nearly every blow: `necked(48)` |
| `hipped(most)` | **new**: past `most` degrees between hips and breast the hips go along | a back that is wrung: 42 |
| `hinge` | the bow is made in the hips, not in the back | blows straight down |
| `past(s, out, up, tip)` | a place beside the thigh for `via` | the way home |

Other options of a clip: `strikes: 'R'` (only that weapon strikes, the other is a guard), `cuts: { R: [.685] }` (a hit where the game only knows `land`), `heed: {...}` (section 8), `wring`, `loose`, `flat`, `depth`, `air`, `ward`, `lays`, `rolls` (the last three are written by tools).

**The arm that has struck stays on the foe.** The clips are cuts with a light sword: they fly past the foe and end at the hip. A blow that lands looks like one only if the arm is held where it struck: `turned(s, [0,1,0], [[hit, 0], [hit+.06, ±30..48], [hit+.2, same], [home, 0]])` against the way it flies. That was the greatest single improvement on the Barbarian.

**The hit is counted when the head of the weapon crosses the foe**, not when the hand stops: `bash tools/motion/lab/path.sh <hero> "<deed>" R .20 .40` prints where head, haft and edge are from hundredth to hundredth. Usually .02 to .06 s later than the hand suggests.

## 8. The blade meets the foe

My fifteen notes on the Barbarian ("The axe is hitting the target with the side of the axe head instead of hitting them with the blade", "What are these even hitting?!", "Janky gimp arm") are the reason for this law. It holds for every axe, hatchet, hammer and mace of all twenty, and in its sense for swords.

The foe stands 1.7 m before him, 1.15 m high at the breast. At the hit:

| | Limit in `tools/tests/bites.mjs` |
|---|---|
| edge off the direction to the foe | 65 degrees at most |
| edge off the way it flies | 45 |
| flight off the foe | 95 (a rising backhand passes, a blow backwards does not) |
| head out before him | 55 cm or more (into the ground: 35) |
| head **beside** the line to him | 42 cm at most: **new**, from the critics of round 13. Before it, two axes a metre apart passed with nobody between them |
| head's height | under 1.85 m |
| head against the fist | not more than 5 cm behind it: no punching |
| flat turned to the foe afterwards | 90 ms at most |

**The chain, after every change of a blow or a hit** (13 seconds):
```bash
node tools/motion/bite.mjs <hero>                       # turns the forearm so that the haft stands across it and the head comes at the foe: writes <hero>_bite.js
node tools/tests/edges.mjs <hero> write=1               # turns the haft in the fist so that the edge looks right: writes <hero>_edge.js. TWICE
node tools/tests/edges.mjs <hero> write=1
node tools/tests/bites.mjs <hero> v=1                   # what is wrong, in numbers; near=1: at which hundredths it would pass; show=R only=<deed>: picture by picture
bash tools/motion/lab/round.sh <hero>                   # all of it, and edges, human, hops, flesh, wrists, inside, home, weight behind it
node tools/tests/clash.mjs <hero> wait=60               # two weapons: do they go through each other
```
For one blow alone: `heed: { aside: 1..6 }` in the clip pulls the head onto the middle line, `apart: .2` keeps two heads that far apart (or they meet and go through each other), `stay: .7` keeps them there after the hit, `low: 3` lets the haft fall instead of standing up like a candle, `foe: 2` to `4` makes the edge look at the foe rather than along the flight (`.4` the other way), `most: 50` lets the forearm turn no further than that. **Set them for one blow, never for all:** turned on for everybody they spoilt fourteen good blows in one go.

For another hero than the Barbarian `bite.mjs` needs `<hero>_bite.js` and `<hero>_edge.js` to exist and to be hung on his clips as at the end of `barbarian.js` (`lays`, `rolls`). Copy that.

**Maces and hammers** have no edge: of the table only reach, height, side, flight and "not punching" hold. The tool still asks for an edge. **First job with the Paladin:** give `bites.mjs` a word for weapons without an edge (kinds `mace`, `blunt` in `src/data/hands.js`, `L`), then read his 23. The same for lances, spears and staves, where the **point** or the end is what meets the foe: there `arrives.mjs` is the judge today. Do not turn a spear so that a test for axes is content.

**How a blow that will not pass is brought there** (Frenzy b took a quarter of an hour, in this order): trace it with `path.sh`. Head too high: `turned(s, [1,0,0], ...)`, 30 to 50 degrees lower through the hit. Too far beside him: count the hit .01 to .02 s later, or `aside`. Edge off the flight although the haft cannot do better: the haft lies along the flight; raise or lower the arm by 14 degrees, or move the hit by .01 s. Flat afterwards: hold the arm on the foe. The forearm wrung more than 85 degrees at the hit: `rolled(s, ...)` gives 10 of it to the upper arm. After every step the chain, never two changes at once.

**Do not call a red line "marginal" without reading its numbers.** I had passed three blows on to the critics as "a few degrees over"; one of them showed the foe the flat at 84 degrees, 1.9 m high. The weapon master ran the test himself and sent the hero back. All three were curable.

**Look at it all the same.** The numbers misled us three times: axes laid flat by a weight that sounded right; chops counted while the head was two metres up; edges perfect, half a metre beside the foe. After each change look at the very second of the hit and at .05 and .15 s after it, large, from the front (`eye.cjs`, section 10).

## 9. The tests

All read their hero without a browser: `node tools/tests/<name>.mjs <hero>`. What each means stands in `CLAUDE.md` and in its first lines; `docs/TOOLS.md` has them all on one page.

```bash
bash tools/motion/lab/suite.sh <hero>          # everything below in five lanes, a minute; result in .lab/tf/<hero>.sum, one line a test. Two heroes at a time at most
```
| Asks | Tests |
|---|---|
| Could a body do that | `human skills=1`, `wrists`, `elbows`, `ankles`, `folded`, `upright`, `poses blows=1 faces=1` |
| Feet | `feet`, `glide`, `glide skills=1`, `landed`, `stance`, `limp`, `pace`, `surge` |
| Weapon | `hafts`, `rigid`, `edges skills=1`, `bites`, `arrives skills=1`, `inside skills=1`, `flesh`, `clash wait=60`, `stowed`; the hand under the guard, in pictures: `node tools/review/hilts.mjs` |
| Flow | `hops`, `whips`, `jerk` (two parts), `shiver`, `home all=1`, `seams`, `weight`, `weight skills=1`, `struck`, `flinch` |
| Shield | `door`, `forearm`, `covered` |
| Alike | `unique.mjs <finished heroes>,<hero> --all`, `twins` |
| Whole | `whole`, `syntax`, `style`, `fallen`, `faces` |
| In a browser, once at the end | `looks.js <hero>`, `armoury.js classes=<hero>`, `play.js class=<hero> secs=40 shots=10,35 size=390x844` (and 844x390, 1280x720) |

Known and accepted, do not chase them: `unique --all` counts tens of thousands while heroes share the plain base (compare with the finished ones only); Paladin "Bastion of Faith" and Barbarian "Bloodlust" are .043 apart; Barbarian: `upright` says 34 degrees of knee in the walk, `glide skills=1` Whirlwind and Leap Attack, `weight skills=1` signature 55 m/s on the way home, `whips` great 1.20 (74 for 70), `poses` Worldsplitter; `style` counts one file of mine that is not in git.

## 10. How to look

Everything lands in `.lab/` (never in git). `. tools/motion/lab/env.sh` first.

```bash
bash tools/motion/lab/film.sh <hero> m_ "Leap Attack" .10 1.40 14       # one deed: eight sides and from above, 14 moments, on one sheet .lab/sheets/<hero>/m_LeapAttack.jpg. Ten seconds
bash tools/motion/lab/filmall.sh <hero> k_                              # every deed; three minutes; run it twice, a timeout leaves gaps
bash tools/motion/lab/gaits.sh <hero>                                   # stand, walk, run, armed and at peace
node tools/motion/lab/eye.cjs <hero> .lab/e.jpg "swing5@.49@0,1.5,3" "swing5@.59@0,1.5,3"      # before above, after below, at one very second, large. Needs the player below. Skills: k19@.79 (their number)
node tools/review/bench.mjs .lab/clay <hero> rows=clay z=1              # body and face without paint; rows=grips: the hands; once more with lod=1: as phones draw it
```
The sheet has the rows 01 front, 02 to 08 round the body, 09 to 12 the game's camera, 13 from above, 14 from below, 15 and 16 hands, 17 and 18 shoulders; the moment of the hit stands in red; the line is the way of the weapon's head. **Open the sheet of every deed.** View 13 tells whether a blow goes to the foe (he stands at the bottom).

No more than six browsers at once: `gate.sh` sees to it.

**The player, before beside after** (this is what I want to see):
```bash
node tools/review/compare.mjs hero=<hero> rev=<commit before> port=8131      # then http://localhost:8131. Start it anew after commits and for every further hero: it lists the changed files once, at the start
```
Run it as a background task so that it stays, and tell me the address.

**Clay: what to look for.** Eyes in sockets, a mouth that is cut, a nose with wings, ears; neck into shoulders; hands with four fingers and a thumb that grows **out of the palm** (Barbarian and Totem Master had tubes stuck on: `python tools/rig/fingers.py <model> --grow`); no holes (`python tools/forge/darn.py <model> --fix`; every first suit misses 4 to 167 triangles seen from far, only the Barbarian's is shut); no smooth lumps where a form should be. A `.glb` is changed only for such a fault, with a copy kept, and afterwards `skins.py`, `relief.py --add`, `pack.py --check`. Twist bones for every hero are already built (`src/core/twist.js`). On 31 December another session went over all 180 suits with `tools/forge/hale.py` (each of the six pieces has only what is its own; HANDOFF section 10): look at the clay as it is now, and at mixed outfits, not at older pictures.

## 11. The five critics

Weapon master, human physiologist, creature animator, technical art lead (and with a new or changed body the character artist): `.claude/agents/`. Same person for several heroes at once saves compute; the Rogue alone. They see pictures, not intentions, and are told to be strict.

A good order to them: the sheets by name; all eight sides and from above; "front first, large"; my notes word for word if the hero has any; what is known and accepted; "a must is what I would send back"; every fault as `[must|should] row | deed @ second: what is wrong -> how many degrees, centimetres or seconds`; mark and APPROVE or REJECT; file `docs/critics/ual_overhaul/round<N>/<hero>_<critic>.md`; report in 120 words. **Do not change files while they look.**

8.0 or more, APPROVE, no must: from all five. After the cure go back to the **same** critics ("second look, only what is new"): cheaper, and they know what they meant. The next round is number 14. The Barbarian's round 13 is worth reading before you build anything with a blade: it has what tests do not see.

## 12. Pull request and merge, once a hero

```bash
git fetch origin
git worktree add ../v2_ship -b claude/hero-<hero> origin/main          # or a clean checkout; never work on main itself
cd ../v2_ship
git checkout claude/ual-heroes -- src/anim/own/<hero>.js src/anim/own/<hero>_*.js assets/motion/<set>.bin docs/briefs/clips/<hero>.md docs/critics/ual_overhaul/round<N>
# shared files (rig.js, kit.js, lend.js, turns.js, tools, tests): compare first (git diff origin/main claude/ual-heroes -- <file>), take what is needed, keep what main has gained
# src/anim/own/all.js: add ONLY this hero's line
python tools/index.py                                                  # if a tool was added: docs/TOOLS.md
node tools/tests/syntax.mjs; node tools/tests/style.mjs; bash tools/motion/lab/suite.sh <hero>
git add <by name>; git commit; git push -u origin claude/hero-<hero>
gh pr create ...; gh pr merge <n> --merge --match-head-commit <sha>    # a merge commit; no auto-merge
```
Shared code must not change an approved hero: run `suite.sh barbarian` and `paladin` too when you touched `rig.js` or the kit. Then: table in section 3 here, the table in `docs/HANDOFF.md` section 10, sections 11 and 14, `docs/STATUS.md`; merge `main` back into `claude/ual-heroes`; tell me in a few lines what is done, what is not, what was set by hand, with the address of the player.

The repository has no automatic checks: what you do not run, nobody runs.

## 13. My notes in Kiln Studio

How I tell you what is wrong: `docs/briefs/kiln.md`. In short:
```bash
node tools/review/kiln.mjs <hero>                       # writes the hero with all moves into kiln-studio/
```
```powershell
$env:PYTHONUTF8=1; python "$HOME\.claude\plugins\cache\blender-kiln\blender-kiln\3.0.0\studio\studio.py" kiln-studio --asset barbarian
```
I stop a move, press N, click the body, write. `node tools/review/notes.mjs <hero>` says which move and second each note is on; **at once** `save=1` and commit, before anything is cured. After the cure export again, look at the same second from sixteen sides, answer each note as "addressed". Only I close a note. All notes and what became of them: `docs/briefs/kiln_notes/README.md`. Answer them honestly: what changed, what is still marginal. **State:** all fifteen on the Barbarian are cured, merged (pull request 179) and answered on 31 December; I have not closed them yet. So look first whether I wrote back (`get_notes` with the asset `barbarian`, or `notes.mjs barbarian`): my word there goes before the Lancer.

## 14. Traps

- **A solver that is set for everything breaks what was good.** Keep a copy (`cp src/anim/own/<hero>*.js .lab/keep/`), change one blow, measure all.
- `bite` and `edges` overwrite `<hero>_bite.js` and `_edge.js`; `edges write=1` once is not enough; test after the baking, never before.
- The first key of an aim pulls the arm from second 0: put `[t, REC]` before it. Never unpack a finished deed (`{ ...told(...) }`): it loses its arms.
- Two recordings joined in the middle of a turn: the shorter way may be back again. Read the hips, not the picture.
- A quick arm turns 130 degrees in one picture: that is its whip, no fault.
- What the sets call rest is shared (`REST` in `motion.js` keeps the first it reads).
- A deed that is only a pose with a weapon held up is sent back. A cry is breast out, head back, then thrown forward. Whoever comes down on a foe strikes down, each time in another way.
- After a landing: hips drop 20 to 25 cm within .10 s, up again within .25 s.
- A heavy weapon needs .16 to .20 s to be raised. The way in is never quicker than the blow.
- A shaft never turns whole rounds in a closed fist: half a round and back.
- Something on the belt (skull of the Death Knight) is called `L` by `flesh` and `clash`: it is not the left hand.
- The before-and-after player shows black on the left if the files changed after it was started: start it anew.
- `git checkout <branch> -- <path>` from Windows PowerShell and Bash both work; in PowerShell 5.1 there is no `&&`.
- Merges with `main` conflict in the papers nearly every time: keep both sides, and look for `<<<<<<<` before you commit. One once got in.
- `docs/style/*.md` is binding for everything: its checklist is gone through before I see anything.

## 15. Each hero

Who they are in full: `docs/style/characters.md`, `docs/style/abilities.md`. Skills by name: `docs/briefs/ual_need.json`.

### Barbarian (1.96 m, two axes; chest first, falls into every blow)
Finished. Do not touch him unless I say so. My fifteen notes and what was done about each: `docs/briefs/kiln_notes/README.md`. **Look at how his blows are written** (`barbarian_blows.js`): they are the pattern for everybody with a blade.

Set by hand and not out of a clip: the turn of the forearms and hafts, the bow in some blows, how low and how long the arm that struck is held, the moments of the hits, the turn of the hips in Leap Attack, the left arm in the whirl.

Left, all "should", with numbers in `docs/critics/ual_overhaul/round13/`: Rending Chop b (count the hit at about .37); the signature ends high and shows a second wind-up; stiff level arms in the whirl; swing4 crosses his feet; an idle arm that hangs from a high elbow (swing1, slam, swing4); axes that rest upright after a good hit (swing1, swing2); the right head in Frenzy b stops too abruptly; in Massacre at 1.05 and Leap Attack at .79 his raised left elbow shows behind the right shoulder like a lump of skin (lower that arm 20 to 25 degrees); Worldsplitter lands on straight knees. Body: scraps of the old skin in both palms beside the new thumbs, holes at both knees in the version phones draw, a slit on the left upper arm, a dent in the back of the head. His other eight suits have not been seen in clay. In `rows=grips` he holds nothing: hands on the axes are seen in rows 15 and 16 of a film.

### Paladin (1.86 m, candle-headed mace, kite shield; upright, slow)
Approved. Left: word for maces in `bites.mjs`, then his 23; clay of body, face, hands; one hop (`hops.mjs paladin v=1`). Do not touch what is approved beyond that. History: `docs/briefs/paladin_state.md`.

### Lancer (1.95 m, lance and a castle door; a wall that walks, the lance is driven, never swung)
Next in line. The animator's four musts, full text with numbers in `docs/critics/ual_overhaul/round12/lancer_animator.md`:
1. **guard** reads as a stab: door square before the breast (15 degrees at most from the foe), rim at the chin, lance fist back at the hip.
2. **Knight Captain** and **Shout of Valor** are one picture, and the shout is no shout: breast back 12 to 15 degrees and face up by .30, thrown forward 15 to 20 with a give of the knee .36 to .55, lance swept down and wide.
3. **swing4** and **Sweeping Cleave**: the Cleave starts 60 degrees further behind him at hip height, rises through the hit, a whole step with the hind foot; or swing4 becomes a short blow with the butt.
4. **swing5** and **Sunspear**: Sunspear from over the shoulder, fist beside the ear at .23, point 20 degrees down.

Then: the door's edge in his left thigh (Sweeping Cleave .48 to .55) and two more in `flesh`, slam's right hip, the boot of `landed`, his face hidden .13 s in slam, `bites` read as a lance (point, not edge), clay, second look of the animator, then artist and technical lead. His tools: `lancer_base.js`, `lancer_free.js`.

### Dragoon (1.85 m, spear in both hands, NO shield; tall and loose, spins, throws, leaps hugely)
The animator's four musts, numbers in `round12/dragoon_animator.md`:
1. **Jump, Storm Dive, Dragon Dive, Dragonfall** are one picture. Jump stays; the other three get another rise, another way down, another landing. This is the class that leaps: it shows most here.
2. **Spearstep, Phalanx Breaker** glide in one held stance: real steps, push off by .10, both boots leave the floor.
3. **raise** and **Sovereign Spearstorm**: in the Spearstorm arms stretched, shaft 25 cm over the head, breast back 12 degrees at .47, then the bar torn down to the hips with a give of 10 cm at .88.
4. **Blood Pact** and **Wyvern Familiar**: palm drawn down the blade .30 to .45, fist to the breast, head bowed 20; the Familiar: left forearm up and out like a falconer.

Then `inside` 2, pray's collar bone, clay, second look, artist, technical lead. `haft` in `dragoon_base.js` is the rule for two hands on a shaft; use it for Monk, Wizard, Totem Master too.

### Rogue (1.70 m, woman, two daggers; the knees lead, one blade out, one turned back)
`docs/briefs/rogue.md` first: it lists what earlier critics found, twelve points never to be repeated. Built and unjudged. Left: every sheet (about 52) looked at one by one; Razor Trance and channel are too still; 28 wrists of the reversed dagger; Blood Dance pushes her boots 164 cm; four crowns shown to the camera; a face whose eyes and mouth are nearly only paint; then her own five critics, 9 each, no should left that can be cured.

### Death Knight (1.92 m, great sword, frost skull at the belt; the sword leads and drags him)
Built, unjudged. swing4 left arm 13 degrees too far across at .62; whips in Dancing Rune Weapon (.77) and Obliterate (.53); one pair of twins; one wrist. Two hands on one hilt: `death_knight_grip.js`. Then clay and five critics.

### Dragon Knight (1.78 m, woman, fang sword, scale shield; tall and fierce over the rim)
Built, unjudged, the weakest of the seven. Red: section 3. Weakest to look at: Sunfall Dragon Dive (the shield goes through her in the somersault), swing3, swing6; channel is almost a still. **Most of her right arm outside the seven blows is set by hand: that is against rule 1.** Lay the clip under it again, deed by deed. Lines for `docs/CREDITS.md`: ACCAD, CC BY 3.0: taunt-1, taunt-2, victory-1, victory-2, idle-fighting-stance, idle-fighting-stance-bounce, walk-and-bow; 100STYLE, CC BY 4.0: idle-arms-folded.

### Not begun, in this order

**The next five, by the owner's word of 1 January 2027, after Lancer, Dragoon, Rogue, Dragon Knight and Death Knight: Wizard, Gunner, Ninja, Slime Lord, Bard.** They come before everybody else in the table below.
| Hero | Body and bearing | Weapon | Mind above all |
|---|---|---|---|
| **Ninja**, 1.78 | upright, side on, silent; blur, then stillness; no bob | katana, scabbard on the back, nunchaku | hood has 51 bones in one suit (`ninja_shadow`: scarf); katana with edge and hand under the guard; draws from the back |
| **Monk**, 1.80 | still as a post, then all of it at once; stands on both feet | gold lotus staff, sutra | two hands on a staff (`haft`), butt on the floor when he leans on it; fists and feet clips of the library are his |
| **Boomerang Knight**, 1.72, **woman** | on the toes like a boxer, one hand always waiting for the catch | two carved boomerangs | clips `F`; throw and **catch** must both be there |
| **Vampire**, 1.88 | a gentleman, straight, one hand behind, does not seem to breathe | rapier, silver chalice | suit `vampire_horror` is 2.15 m: look at it apart; thrusts, point first |
| **Ranger**, 1.76, **woman** | side on, weight on the back foot | bow | clips `F`; the library has bow clips in Custom Kine; draw to the cheek, string and arrow in the hand; suits `jawtrap` and `leafcloak` differ by 18 cm at the hip |
| **Gunner**, 1.84 | easy in the hips, guns low, shoots from the shoulders | two pistols | lock on top, guard below (`locktop.mjs`) |
| **Bard**, 1.83 | always on a stage, hip out, sways, bows | lute | plays it, strikes with it; his brooch was once sent back |
| **Slime Lord**, 1.86 | sags to the right, everything arrives late and slops over | mace near the floor, jar like a child | heavy head trails; the blade law for maces |
| **Totem Master**, 1.88 | stands on his pole as much as on his feet; stamps, sweeps, fells | mask pole, idol | thumbs: `fingers.py --grow`; `haft` |
| **Wizard**, 1.82 | bent a little forward, walks with his staff | compass staff, map book | staff's foot on the floor |
| **Necromancer**, 1.84 | stooped, head held back up to look at you, never hurries | bone wand, skull | stooped is not crouched: hips high |
| **Arcane Sorcerer**, 1.83 | leans back, one hip out, points as if at the sky | star wand, caged orb | |
| **Carrion Witch**, 1.78, **woman** | bent, crook before her, runs like the dead | crook, lantern | clips `F`; bent from the hips; her face must be seen from above |

Casters live from hands, breast and head: eleven skills with "weapon held upright, legs straight" were sent back. The two spell clips of Custom Kine (one hand, two hands) and the spell clips of both libraries are the source.

## 16. Your first day

1. Read this, `CLAUDE.md`, `docs/briefs/hero_rebuild.md`, `docs/briefs/kiln_notes/README.md`. Run the skill `start`.
2. `git fetch origin; git switch claude/ual-heroes; git merge origin/main`. Run `bash tools/motion/lab/suite.sh barbarian`: red may be only what section 9 calls known (covered, glide_s, poses, style, upright, weight_s, whips); `bites` says "every blow lands with the blade". If it does not, stop and find out why before you change anything.
3. Film one deed of the Barbarian (`film.sh`), open it. Now you know the machine works and what "good" looks like.
4. Ask me whether there are new notes or wishes about the Barbarian before you go on. (Where I left it: the whirl's arms were called a little stiff by two critics, and the V of the hafts after the double blow; I was asked whether I want them freer.) Then **the Lancer**: four musts, tests, clay, critics, pull request. Then Dragoon, Rogue, Death Knight, Dragon Knight, clay for the Paladin in between, then the thirteen.
5. After the first hour tell me in five lines what stands and what you are doing.

## 17. Never

Never judge from fewer than eight sides and one from above. Never pose where a clip would do. Never call something finished that a critic has rejected or that you have not seen. Never hide a red test. Never spend a credit without my yes. Never commit my archives, my three files, a key. Never push to `main`. Never touch an approved hero in passing. Never write "II".
