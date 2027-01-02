# The heroes' motion and models: the message for the next account

Paste **everything below the line** into a new Claude Code session that has the repository `Agilancer/velscour2`, or write: "Read docs/HEROES_HANDOFF_PROMPT.md, whole, and go on." State of **2 January 2027**. Whoever hands over next brings it up to date. (The message for the game as a whole, not only its heroes, is [`HANDOFF_PROMPT.md`](HANDOFF_PROMPT.md).)

---

You are taking over the **twenty heroes of Velscour 2**: how they move, how they hold and swing their weapons, whether their bodies and faces are properly shaped, and whether their gear is whole. Velscour 2 is my grimdark isometric action RPG that plays itself, in full 3D in the browser, on phones both ways up and on PC. It is always written **Velscour 2**, never with Roman numerals.

Go on as if the last session had never left, **in the exact same way**. You need nothing from it but this message and the repository. **Do not start over, do not improve what is approved, do not deviate from the rules below.** Everything has been asked for, at length, more than once.

**The whole thing in ten lines.** Nine heroes are finished, approved by five critics each and live. Three (**Ninja, Slime Lord, Bard**) have approved bodies and half-finished motion on the branch `claude/ual-heroes`; nobody has approved their motion. Eight are not begun and wait for my word. Go on with the **Ninja, then the Slime Lord, then the Bard**, one at a time, in the order of section 6: body, Kiln, critics in pairs. Motion comes from my recordings, never from typed poses. Every look at a move is eight sides and one from above, the whole sheet. Never more than four helpers at once, critics included. A hero is merged, alone, when all five critics say 8.0 or more, APPROVE, no must. **A merge goes live for players within two minutes.** Tell me what failed without being asked. Be sparing: compute is what always ran out.

Contents: 1 the job · 2 my rules · 2a what went wrong before · 3 where everybody stands · 4 the machine and what is not in the repository · 5 branches · 6 how a hero is made, step by step · 7 how a deed is written · 8 the blade meets the foe · 9 the tests · 10 how to look · 11 the five critics · 12 pull request and merge · 13 notes from Kiln Studio · 14 traps · 15 each hero · 16 your first day · 17 never · 18 gear, shields and holes.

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
23. Compute is short. **Four helpers at once is the ceiling, critics included** (1 January 2027; it was two for a day). One or two is usually better. Run numbers without a browser first; film what you changed; the whole suite when the hero is whole. "Be sure to be writing to handoff documents consistently and pushing PR and merging as each character gets re-finished, as we're running out of compute."
24. **Money:** no paid generator (Tripo, Meshy, Blender's `generate_3d` and others) without my yes for that one call, with tool, options and price named first. The Kiln plugin allows itself those tools; my rule stands above it.
25. The repository is **public**: nothing personal of mine, no key, token or signed link, no names of AI models in it.
26. Never push to `main` directly, never force. Never switch on auto-merge unless I say so.
27. The ten rules in `CLAUDE.md` hold as well.

### Added on 1 January 2027
28. **The order of work**, mine, for every hero: body, clay and hands first and approved; Kiln before the critics of motion; then the critics two at a time. Section 6. No step is skipped or moved without my word, no critic is stopped, left out or replaced.
29. **Read means read.** > "WHENEVER YOU ARE TOLD TO READ THE DIRECTIVES AND HAND OFFS IT MEANS YOU READ ALL THE DOCUMENTS." All of them, whole, before the first edit.
30. **No deviation.** > "DONT DEVIATE FROM THE INSTRUCTIONS UNLESS I TELL YOU." If you think another way is better: one short question, then wait.
31. **A hero's own hair never shows under a helmet.** > "I just don't want hair going down the back of a character whose helm doesn't support that look." Hair sculpted **into** the helmet is fine. Helmets are the original models, no made-up backs (`tools/forge/original.py`).
32. **Work on them as they are.** Do not throw motion away to begin again, unless I ask for it.
33. **Gear has no holes** it is not meant to have. Section 18.
34. Heroes dry after a fight (`STAIN`, `dry` in `src/game/body.js`) and are clean in the bag, the hall and a town. The blood on the floor and out of every kill stays as it is.

## 2a. What went wrong before, so that it does not again

Every one of these cost me a day or a part of one.

1. **Judging from two to four cut-out pictures.** Blows that looked right from the front went past the foe. Since then: eight sides and one from above, the whole sheet, every time, also for a quick look, also by helpers.
2. **Typing poses over my recordings.** Arms looked dislocated, swings looked like a puppet's. Take another clip instead.
3. **Skipping the papers** and guessing what I had already said.
4. **Five heroes at once.** None was finished, all were half changed. One hero to the end, then the next.
5. **Changing a hero while a critic looked at him,** or after his yes without going back to him.
6. **Paying critics before looking oneself.** The weapon master found in a minute what one large picture of the hit would have shown.
7. **Calling a red test "marginal".** Three such blows were sent back, all three were curable.
8. **Reports that kept quiet about what was not done.** I ask. It is worse when I have to.
9. **Running into the limit in the middle of something.** Commit and push the workshop branch after every finished part; write the state of the hero at the end of `docs/briefs/clips/<hero>.md` before you stop.

## 3. Where everybody stands (2 January 2027)

**Finished** means: five critics at 8.0 or more and APPROVE with no "must" left, eight sides and above looked at, suite run, clay check done, blade check (`bites.mjs`) for whoever swings an axe, hammer or mace, pull request merged, shown to me.

| Hero | Where | State | What is left |
|---|---|---|---|
| **Barbarian** | `main` | **finished** 31 December: my fifteen notes cured, `bites` 0, round 13: animator 8.0, technical lead 8.0, physiologist 8.1, weapon master 8.2, character artist 8.0, all APPROVE, no must | nothing, unless I write new notes; wishes of the critics in section 15 |
| **Paladin** | `main` | motion approved by five and by me | open: `bites.mjs` 11 (his mace has no edge), `hops.mjs` 1 (stow, 17 cm in one picture at .47); Lightwell hides his face .10 s; clay check of body, face and hands. His shields are whole (section 18) |
| **Lancer** | `main` | **finished** 1 January 2027: round 15 and 14 ([verdicts](critics/ual_overhaul/round15)): animator 8.2, physiologist 8.1, weapon master 8.2, technical lead 8.0, character artist 8.0, all APPROVE, no must | wishes only: calf rims, a split on the inner right shin, a flap on the far left thigh plate, bare eyes and mouth; `flesh.mjs` 1 (Valiant Leap, the shield in his left shin for one picture at 1.47), `flinch.mjs` 1 (hurt2: breast back 18 degrees), `landed.mjs` 1 (Lance Charge) |
| **Dragoon** | `main` | **finished** 1 January 2027: round 15 ([verdicts](critics/ual_overhaul/round15)): animator 8.0, physiologist 8.1, weapon master 8.1, technical lead 8.2 for the motion and 8.0 for the whole, character artist 8.0, all APPROVE, no must | wishes only: a hook of 4 cm on the right rear strip, smooth hips and pale shards from behind in the far level, a loop for the spear on his back, pale patches under the armpits, creases of the left fist; the shaft goes through the right wing in `pray` (1.80 to 2.15) and Bloodfire Nova (.37 to .48) and lies across his eyes in `raise`; `ribbons.mjs` 1 (Thousandfold Impalement, .30 s), `landed.mjs` 1 (a boot hangs after a blow) |
| **Rogue** | `main` | **finished** 1 January 2027: round 15 ([verdicts](critics/ual_overhaul/round15)): animator 8.2, physiologist 8.2, weapon master 8.8, technical lead 8.2 for the motion and 8.1 for the whole, character artist 8.0, all APPROVE, no must | the owner wishes 9: her wishes and red tests stand in `STATUS.md` |
| **Death Knight** | `main` | **finished** 1 January 2027: round 15 ([verdicts](critics/ual_overhaul/round15)): animator 8.0, physiologist 8.3, weapon master 8.2, technical lead 8.1 for the motion and 8.0 for the whole, character artist 8.1, all APPROVE, no must | wishes only, and the red tests named in `STATUS.md`; no recording of his needs a name in `CREDITS.md` |
| **Dragon Knight** | `main` | **finished** 1 January 2027: round 15 ([verdicts](critics/ual_overhaul/round15)): animator 8.0, physiologist 8.1, weapon master 8.1, technical lead 8.1 for the motion and 8.0 for the whole, character artist 8.0, all APPROVE, no must | wishes only, and the red tests named in `STATUS.md`. Her recordings by ACCAD and 100STYLE stand in `CREDITS.md`: compare that list with every hero's motion file before a merge |
| **Gunner** | `main` | **finished** 1 January 2027: round 16 ([verdicts](critics/ual_overhaul/round16)): animator 8.1, physiologist 8.3, weapon master 8.3, technical lead 8.1, character artist 8.1, all APPROVE, no must | wishes only, and the red tests named in `STATUS.md`. `k-` recordings by ACCAD stand in `CREDITS.md` |
| **Wizard** | `main` | **finished** 1 January 2027: round 16 ([verdicts](critics/ual_overhaul/round16)): weapon master 8.2, physiologist 8.2, animator 8.1, technical lead 8.2, character artist 8.0, all APPROVE, no must | wishes only, and the three red tests named in `STATUS.md` |
| **Ninja** | `claude/ual-heroes` | body approved (8.0); motion built, **not approved, seen by no critic**; the last edits not filmed | **next**; section 15 |
| **Slime Lord** | `claude/ual-heroes` | body approved (8.0), coat hem changed since; round 16: weapon master 7.8 REJECT, physiologist 7.4 REJECT; their musts cured by measure only, unfilmed, with new red tests | after the Ninja; section 15 |
| **Bard** | `claude/ual-heroes` | body approved (8.0); whole motion built, **seen by no critic**, most sheets looked at by nobody but their maker | after the Slime Lord; section 15 |
| Monk, Boomerang Knight, Vampire, Ranger, Totem Master, Necromancer, Arcane Sorcerer, Carrion Witch | plain base | **not begun**: they stand, walk and fight on the plain base (`src/anim/ual/base.js`) that everybody without a file of their own shares | everything, in this order, one pull request each |

On `main` the finished nine are entered in `src/anim/own/all.js`; on the branch Ninja, Slime Lord and Bard as well. Players see those three on the plain base until they are merged. **The eight in the last row are not begun without my word.**

Never run `recast_all.sh`, `recast.py`, `under.py`, `snags.py` or `loose.py` on a class that was mended by hand (Lancer, Dragoon, Rogue, Death Knight, Dragon Knight, Gunner, Wizard, Ninja, Slime Lord, Bard): they undo the mending, and `snags.py` once cut 1,550 cm2 of cloth out of a suit. Keep `cuts.under` in their files.

**Red on `main` and known** (do not chase them, do not hide them): `unique --all` (24,733 pairs, all among heroes who share the plain base); Paladin `bites` 11, `hops` 1; Lancer `clash` 1, `flesh` 1, `flinch` 1, `landed` 1; Dragoon `ribbons` 1, `landed` 1; Wizard `ribbons` 3, `arrives` 1, `glide skills=1` 1; Barbarian `rates` 3, `glide skills=1` 2, `poses`, `upright`, `weight`, `whips` 1 each; `silhouette.py`: `wizard_burntatlas`, `dragon_knight_whitewyrm`; `paint.py`: three shields over 8,000 triangles, `wizard_burntatlas` 28,953 (26,000 is the most for a suit).

## 4. The machine, and what is not in the repository

`docs/HANDOFF.md` sections 1 to 6 tell about any machine; `bash tools/setup.sh` sets a new one up. For the heroes you need besides:

| What | Where it comes from | Where it is expected |
|---|---|---|
| **Universal Animation Library 1 and 2 (Standard)**, CC0, by Quaternius | my two zips; also free on the maker's page (quaternius.com, itch.io) | `Rigging Animation Library/Universal Animation Library[Standard]*`, `...2[Standard]*` beside the game, never in git |
| **Custom Kine**, 98 GLB | mine: ask me for the folder. 86 are Quaternius (CC0), 10 ACCAD (CC BY 3.0), 2 100STYLE (CC BY 4.0) | `Rigging Animation Library/Custom Kine/` |
| Blender 5.2 with the MCP add-on on port 9876 | blender.org | only for close work on bodies; the sheets need no Blender |
| Kiln for Blender 3.0.0 (free, MIT) | `docs/briefs/kiln.md` says how, with the cure for Windows | plugin folder of Claude Code |
| Python with numpy and Pillow, Node, Playwright | `tools/setup.sh` | on my PC plain `python` is the right one |

**If you sit at my PC** (the game lies on drive F:, in a folder with six blanks in its name), everything is there already: the archives, `.lab/npz`, `.lab/kine`, `.lab/fit*` and `.lab/raw_*` (not for every hero: the Bard's are gone, his cuts are in `bard.bin`), Blender 5.2, Kiln, Node, Playwright, the GitHub sign-in. Another Claude account has other memories and cannot wake my old helpers; it has the same files. Start at section 16.

**In every Bash call** that films or opens a browser: `. tools/motion/lab/env.sh`; for Python tools `export PYTHONUTF8=1`. `env.sh` **changes the folder** to the repository it lies in; `R=<a worktree>` before it points all of it at another copy of the code, `LAB=<folder>` at another lab. "Cannot find module 'playwright'" means this line was forgotten.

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

- `main`: what players have. Nine heroes. **The variable `V2_AUTO` is `yes`: every merge goes live at velscour.com/v2 by itself.** Never push to it, only merge a pull request.
- `claude/ual-heroes`: **the workshop, pushed.** Ninja, Slime Lord and Bard with their motion, sheets' notes and verdicts. It is never merged as a whole. Bring `origin/main` into it before you begin and after every merge: `git fetch origin && git merge origin/main`; where papers conflict keep both sides; for a hero already merged take `main`'s files.
- One branch a hero for the pull request (section 12), in a worktree of its own, cut from fresh `origin/main`, with only that hero's files.
- In the workshop folder some 50 files `assets/models/v_*.glb` and `throne_sheet.glb` are shown as changed: packing left them so, they say nothing. **Never add them, never `git add -A`.**
- Other branches and worktrees belong to other sessions. The worktrees `v2_gunner`, `v2_barbarian`, `v2_wizard`, `v2_wizcopy*`, `v2_clean`, `v2_shields` in the temp folder of my PC were this work's; all of it is merged, they may go when I say so.

## 6. How a hero is made, step by step

Read before your first hero, in this order: `CLAUDE.md`; `docs/briefs/hero_rebuild.md` (the brief for makers, with all that was learned the hard way); `docs/briefs/human_swings.md`; `docs/style/animation.md`; `docs/style/posing.md`; the hero's rows in `docs/style/characters.md` and `docs/style/abilities.md`; then the code of the example nearest to him: `src/anim/own/barbarian*.js` (two heavy weapons), `paladin*.js` (one hand and a shield), `dragoon*.js` (two hands on a shaft), `lancer*.js` (a long thing past a big shield), `rogue*.js` (two short blades), with `kit.js`, `deeds.js`, `lend.js`, `turns.js`.

### The order, by my word of 1 January 2027

| Stage | What | Gate |
|---|---|---|
| **1. Body** | `bench.mjs <out> <hero> rows=clay z=1` and `rows=grips z=1`, both again with `lod=1`. Mend face, eyes, mouth, hands, thumbs, holes, scraps, stripes painted on the skin under the armour | **character artist 8.0, APPROVE, no must**, before a clip is dealt or a blow is built |
| **2. Motion, then Kiln** | every clip gone through; nine views; gaits; blows; four books; signs; chains; `suite.sh` and `full.sh`; everything filmed (`film9.sh`) and **looked at by you**; then `node tools/review/kiln.mjs <hero>`, every suspect hit, grip and wrist looked at in Kiln Studio and mended | your own list is empty |
| **3a. Critics** | **weapon master and human physiologist**, together, until both approve | 8.0 each, no must |
| **3b. Critics** | **creature animator and technical art lead**, with the clay and grips of the far level (`lod=1`) | 8.0 each, no must |
| **3c. Critics** | **character artist** on the sheets of motion | 8.0, no must |
| **4. Merge** | browser tests, icons, credits, papers, pull request of his own, merge, look at the publish run, show me before beside after | section 12 |

The Rogue needs 9.0 from all five. Whatever changes after a yes goes back to whoever said it.

### How each step is done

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

**7. Whole suite**: section 9. **8. Sheets of everything, all looked at by you**: section 10. **9. Kiln**: section 13. **10. Critics in pairs**: section 11. Cure, film again, back to the same critics. **11. Pull request, merge, show me**: section 12. **12. Papers.**

**Tools for a body** (stage 1), each with its words in its head, all in `tools/`: `rig/fingers.py <model> --grow` (thumbs out of the palm), `rig/thumb.py`, `rig/knuckles.py`, `forge/darn.py <model> [--fix]` (small holes), `forge/scraps.py` (loose bits), `forge/pelvis.py` (a closed seat), `forge/hush.py` (colours that shout), `forge/spare.py` (too many triangles), and from the Wizard: `cuff`, `farhands`, `stripes`, `facing`, `throat`. Keep a copy of the `.glb` first; afterwards `skins.py`, `relief.py --add <name>`, `pack.py --check`. **Never `relief.py --help`: it starts to work.**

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
```bash
bash tools/motion/lab/full.sh <hero>           # the same in four lanes, with ribbons and looks.js; R=<worktree> tests that copy
bash tools/motion/lab/ship.sh <hero> <model>   # before a merge: full.sh, the models, four approved heroes beside him, style, v2ship
node tools/tests/rates.mjs <hero>              # 30, 60 and 120 pictures a second: suite.sh does not have it
node tools/tests/clash.mjs <hero> at=0         # clash forgives touches under .02 s: this does not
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

**Faults of the tests themselves** (found on the Ninja, not mended): `edgeOf()` in `src/anim/edge.js` takes the katana's spine for its edge, so `bites` is red for good cuts; `clash`, `wrists`, `hops` and `arrives` measure the nunchaku in his left hand while it is hidden; `hafts` asks for the second hand in cuts made with one; `covered` is a test for shields and is red for the Slime Lord's jar; `skins.py` wants the **model** (`slime_lord_runaway`), not the hero. Mend the test first, with the approved heroes as proof that it still sees real faults, then believe it.

## 10. How to look

Everything lands in `.lab/` (never in git). `. tools/motion/lab/env.sh` first.

```bash
bash tools/motion/lab/film9.sh <hero>                                   # EVERYTHING: each deed from eight sides and above (k_), then the gaits (f_). Minutes: in the background
bash tools/motion/lab/hero.sh <hero> "swing1:0:.6" "great:.3:1.2"       # up to three closely (b_); CLAY=1: the clay too
node tools/motion/lab/blow.mjs . <hero> "swing1" .2 .5                  # the weapon's head in numbers: speed, place, how far from the foe's breast
bash tools/motion/lab/film.sh <hero> m_ "Leap Attack" .10 1.40 14       # one deed: eight sides and from above, 14 moments, on one sheet .lab/sheets/<hero>/m_LeapAttack.jpg. Ten seconds
bash tools/motion/lab/filmall.sh <hero> k_                              # every deed; three minutes; run it twice, a timeout leaves gaps
bash tools/motion/lab/gaits.sh <hero>                                   # stand, walk, run, armed and at peace
node tools/motion/lab/eye.cjs <hero> .lab/e.jpg "swing5@.49@0,1.5,3" "swing5@.59@0,1.5,3"      # before above, after below, at one very second, large. Needs the player below. Skills: k19@.79 (their number)
node tools/review/bench.mjs .lab/clay <hero> rows=clay z=1              # body and face without paint; rows=grips: the hands; once more with lod=1: as phones draw it
```
The sheet has nine rows: 01 front, 02 to 08 round the body, 09 from straight above; twelve moments across; the second stands in each picture, the moment of the hit in red; the yellow line is the way of the weapon's head, the blue one that of the left hand. (`R16=1` gives the older, larger sheet.) **Open the sheet of every deed.** The view from above tells whether a blow goes to the foe (he stands at the bottom).

No more than six browsers at once: `gate.sh` sees to it.

**The player, before beside after** (this is what I want to see):
```bash
node tools/review/compare.mjs hero=<hero> rev=<commit before> port=8131      # then http://localhost:8131. Start it anew after commits and for every further hero: it lists the changed files once, at the start
```
Run it as a background task so that it stays, and tell me the address.

**Clay: what to look for.** Eyes in sockets, a mouth that is cut, a nose with wings, ears; neck into shoulders; hands with four fingers and a thumb that grows **out of the palm** (Barbarian and Totem Master had tubes stuck on: `python tools/rig/fingers.py <model> --grow`); no holes (`python tools/forge/darn.py <model> --fix`; every first suit misses 4 to 167 triangles seen from far, only the Barbarian's is shut); no smooth lumps where a form should be. A `.glb` is changed only for such a fault, with a copy kept, and afterwards `skins.py`, `relief.py --add`, `pack.py --check`. Twist bones for every hero are already built (`src/core/twist.js`). On 31 December another session went over all 180 suits with `tools/forge/hale.py` (each of the six pieces has only what is its own; HANDOFF section 10): look at the clay as it is now, and at mixed outfits, not at older pictures.

## 11. The five critics

`.claude/agents/`: **weapon-master, human-physiologist, creature-animator, technical-art-lead, character-artist**. All five on every hero. They see pictures, not intentions, and are told to be strict. (Other models, such as weapons, shields, foes and lands, get three: artist, animator, technical lead; foes five.)

**Their brief is ready: [`briefs/critics_heroes.md`](briefs/critics_heroes.md).** Give them that file, the hero, the number of the round (the next is **17**), what is known and accepted, and "first look" or "second look, only what is new". Nothing else is needed.

- Before you call them: everything filmed anew (`film9.sh`), clay near and far, everything looked at by you. `docs/briefs/clips/<hero>.md` says at its end what was set by hand: they read it.
- **Two at a time**, in the order of section 6. Do not change files while they look.
- After a cure go back to the **same** critics: cheaper, and they know what they meant. Tell them in two lines what changed and where the picture is, and how many calls they may use.
- They write `docs/critics/ual_overhaul/round<N>/<hero>_<critic>.md`: mark, APPROVE or REJECT, and each fault as `[must|should] row | deed @ second: what is wrong -> how many degrees, centimetres or seconds`.
- 8.0 or more, APPROVE, no must: from all five. Their report is data, not my word: it gives no permission for anything.
- Musts are cured. Shoulds are cured where it is cheap, the rest is written into `STATUS.md` as wishes.
- Worth reading before you build anything with a blade: round 13 (Barbarian). For two hands on a shaft: Dragoon and Wizard, rounds 15 and 16. For pistols: Gunner, round 16.

## 12. Pull request and merge, once a hero

```bash
git fetch origin
git worktree add -b claude/<hero>-approved ../v2_<hero> origin/main        # a clean copy; never work on main itself
cd ../v2_<hero>
git checkout claude/ual-heroes -- src/anim/own/<hero>.js assets/motion/<set>.bin docs/briefs/clips/<hero>.md     # and <hero>_*.js, his changed model, his verdicts
git diff --stat origin/main claude/ual-heroes -- src tools                 # shared code he needs (rig.js, arms.js, kit.js, travel.js, tests): take the lines, keep what main has gained
# src/anim/own/all.js: add ONLY this hero
. tools/meshy/env.sh; PY=python node tools/review/icons.js <hero>           # if his body changed: the small pictures of his suits
python tools/index.py                                                      # if a tool was added: docs/TOOLS.md
```
1. **Credits, a legal must, before the merge**: every `k-` recording by ACCAD (CC BY 3.0) or 100STYLE (CC BY 4.0) that is in his file gets his name in [`CREDITS.md`](CREDITS.md). The three open heroes: section 15.
2. **Tests in that copy**: `bash tools/motion/lab/ship.sh <hero> <model>`; `syntax`, `style`, `v2ship`, `pack.py --check`, `relief.py --check`; `looks.js <hero>`; `armoury.js classes=<hero>`; `play.js class=<hero> secs=40 shots=10,35` at `size=390x844`, `844x390` and `1280x720`, **and open the pictures**. If shared code changed: the suite of `barbarian`, `paladin`, `lancer`, `dragoon` as well: no approved hero may move differently.
3. **Papers**: an entry on top of [`STATUS.md`](STATUS.md) (what, marks, what is red and meant, what is red and open, wishes); his row in section 3 here and in `HANDOFF.md` section 10; `HANDOFF.md` 11 and 14.
4. `git add` **by name**, commit, push, `gh pr create`, then `gh pr merge <n> --merge --match-head-commit <sha>`: a merge commit, no auto-merge, no force. I have allowed the merge once he has passed.
5. **Look at the publish run**: `gh run list --repo Agilancer/velscour2 --workflow v2-publish.yml --limit 1`. Red or waiting: tell me. Going back is a revert on `main`.
6. Merge `main` into `claude/ual-heroes`, push. Show me before beside after (`compare.mjs`, section 10). Tell me in a few lines what is done, what is not, what was set by hand.

The repository has no automatic checks: what you do not run, nobody runs.

## 13. My notes in Kiln Studio

How I tell you what is wrong: `docs/briefs/kiln.md`. In short:
```bash
node tools/review/kiln.mjs <hero>                       # writes the hero with all moves into kiln-studio/
```
```powershell
$env:PYTHONUTF8=1; python "$HOME\.claude\plugins\cache\blender-kiln\blender-kiln\3.0.0\studio\studio.py" kiln-studio --asset barbarian
```
I stop a move, press N, click the body, write. `node tools/review/notes.mjs <hero>` says which move and second each note is on; **at once** `save=1` and commit, before anything is cured. After the cure export again, look at the same second from eight sides and above, answer each note as "addressed". Only I close a note. All notes and what became of them: `docs/briefs/kiln_notes/README.md`. Answer them honestly: what changed, what is still marginal. **State, 2 January 2027:** the fifteen on the Barbarian are addressed and not yet closed by me; no open note on anybody. In Kiln Studio lie Barbarian, Gunner, Wizard, Slime Lord (older than his last changes: export again) and `gear_clay` (twelve weapons and shields in clay). Ninja and Bard were never exported.

One line that saves time: Kiln Studio runs on port 4840 and its folder is `kiln-studio/` beside the game, never in git. It is **stage 2, before the critics are paid**.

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
- **The rig and slow pictures.** Below 48 pictures a second a hero's step is worked out in parts (`update()` in `rig.js`). Measure at 30, 60 and 120 (`rates.mjs`), and a running, turning hero with `carried.mjs`.
- `tools/motion/lab/env.sh` changes the folder; a relative path after it may point elsewhere.
- Packed models cannot be opened by Blender. `tools/review/gear_out.py` unpacks their shape.
- A model read while another tool writes it gives nonsense: one at a time.
- A browser test that clicks before the hero has finished entering fails for no reason: wait for `!APP.entering && !APP.going && !APP.loading`.
- The times of a picture in `perf.js` swing by a factor of two from run to run: three runs each way, or say nothing.
- After you have written papers: `node tools/tests/style.mjs` finds dead links and forbidden words.

## 15. Each hero

Who they are in full: `docs/style/characters.md`, `docs/style/abilities.md`. Skills by name: `docs/briefs/ual_need.json`.

### Barbarian (1.96 m, two axes; chest first, falls into every blow)
Finished. Do not touch him unless I say so. My fifteen notes and what was done about each: `docs/briefs/kiln_notes/README.md`. **Look at how his blows are written** (`barbarian_blows.js`): they are the pattern for everybody with a blade.

Set by hand and not out of a clip: the turn of the forearms and hafts, the bow in some blows, how low and how long the arm that struck is held, the moments of the hits, the turn of the hips in Leap Attack, the left arm in the whirl.

Left, all "should", with numbers in `docs/critics/ual_overhaul/round13/`: Rending Chop b (count the hit at about .37); the signature ends high and shows a second wind-up; stiff level arms in the whirl; swing4 crosses his feet; an idle arm that hangs from a high elbow (swing1, slam, swing4); axes that rest upright after a good hit (swing1, swing2); the right head in Frenzy b stops too abruptly; in Massacre at 1.05 and Leap Attack at .79 his raised left elbow shows behind the right shoulder like a lump of skin (lower that arm 20 to 25 degrees); Worldsplitter lands on straight knees. Body: scraps of the old skin in both palms beside the new thumbs, holes at both knees in the version phones draw, a slit on the left upper arm, a dent in the back of the head. His other eight suits have not been seen in clay. In `rows=grips` he holds nothing: hands on the axes are seen in rows 15 and 16 of a film.

### Paladin (1.86 m, candle-headed mace, kite shield; upright, slow)
Approved. Left: word for maces in `bites.mjs`, then his 23; clay of body, face, hands; one hop (`hops.mjs paladin v=1`). Do not touch what is approved beyond that. History: `docs/briefs/paladin_state.md`.

### Lancer, Dragoon, Rogue, Death Knight, Dragon Knight, Gunner, Wizard
Finished and live. Do not touch them unless I say so; what the critics still wish stands in [`STATUS.md`](STATUS.md) and in `docs/critics/ual_overhaul/round15` and `round16`. **The Rogue is the one I want better**: 9.0 from all five (now 8.2, 8.2, 8.8, 8.1, 8.0). Her brief is `docs/briefs/rogue.md`. She comes after the three below.

What they are good for as patterns: Dragoon `haft` (two hands on a shaft), Lancer (a long thing past a big shield), Rogue (two short blades), Death Knight `death_knight_grip.js` (two hands on one hilt), Gunner (muzzles on the foe, recoil afterwards), Wizard (`moves.cane`: a staff that keeps time with his step; `elbow`: a book on an upturned palm).

### Ninja: NEXT (1.78 m; upright, side on, silent; blur, then stillness; no bob. Katana, scabbard on the back, nunchaku)
On `claude/ual-heroes`: `src/anim/own/ninja*.js`, `assets/motion/ninja.bin`. Body `ninja_shadow.glb` approved 8.0: **leave it alone**. The full state stands at the end of `docs/briefs/clips/ninja.md` on that branch: read it first.

- **Green:** `syntax`, `whole`, `human` 0 of 79. When last run, a few small edits before the end: `folded`, `jerk`, `weight`, `landed`, `ankles`, `faces`, `seams`, `limp`.
- **Red, real:** great stroke, wrist 154 degrees on the way home; `twins` 2 (slam like Heaven's Drop, drink like Poison Darts); `flesh` 4 (hurt3, Backflip Scatter, Nunchaku Flurry, wake); sword through nunchaku in 8 deeds. From older runs: `glide` 4, `arrives` 3, `inside` 7, `elbows` 2, `whips` 7, `hafts` 9 of 15.
- **Red from the tests' own faults** (section 9): `bites`, part of `wrists`, `hops`, `clash`, `hafts`.
- **Filmed, then changed, not seen since:** all cuts, slam, signature, great stroke, Rising Moon, Heaven's Drop, Iaido, Thousand Shadows, True Dragon, Hook Swing, Backflip, Lightning Kick, Shadow Bind, Poison Darts, Shuriken, Inferno.
- **Never looked at:** some fourteen skills (listed in his file) and the commonest moves of all: guards, hurts, deaths, dash, leap, cast, throw, stow, fetch, **stand, walk and run**.
- **Do, in this order:** 1. the katana's edge and the hidden nunchaku in the tests. 2. `film9.sh ninja`, look at every sheet, stand, walk and run first. 3. the reds. 4. `full.sh`, `rates.mjs`. 5. Kiln. 6. critics in pairs, round 17.
- **Credits:** `k-idle-fighting-stance` (ACCAD). Icons not renewed yet.

### Slime Lord (1.86 m; sags to the right, everything arrives late and slops over. Mace near the floor, jar like a child)
`src/anim/own/slime_lord*.js`, his line in `travel.js`, model `slime_lord_runaway.glb`. State: end of `docs/briefs/clips/slime_lord.md` on the branch. Verdicts of round 16 on the branch: weapon master 7.8, physiologist 7.4, both REJECT.

- **Their musts, cured by measure, filmed by nobody:** the mace hangs on his back and is taken and put away by a hand that reaches it (stow 4.0 cm; fetch 5.8 falling to 4.2, the limit is 5); the jar hand in Bounce and leap; he rolls over the shoulder and not over his crown (signature, Rolling Blob); the knees come under him in .24 s.
- **New reds from that cure:** `human` in stow, fetch, Rolling Blob and signature; `hops` and `whips` in stow and fetch; `flesh` fetch (7 cm in the right thigh at .62); `landed` Rolling Blob. The way out for stow and fetch: forearm up beside the ear and over, not outwards round the elbow; fist where it is, upper arm lower until `human` is content; if that fails, hang the grip lower or further out rather than bend him.
- **Wishes worth doing:** hit of swing4 (.235), fist of swing3, Ooze Wave (115 cm) and slam down to the floor, thrust of Gloop Cannon, the mace that vanishes in throw, drink and pray.
- **Do:** 1. film stow, fetch, signature, Bounce, leap, Rolling Blob and look. 2. the reds. 3. the wishes. 4. `full.sh`, `stowed`, `clash at=0`, `rates`. 5. everything filmed, Kiln anew. 6. the two critics again, then the other three. **The artist must look at his body again**: the hem of the coat got other weights after the yes.
- **Credits:** `k-taunt-1`, `k-taunt-2`, `k-walk-and-bow` (ACCAD). Icons not renewed.

### Bard (1.83 m; always on a stage, hip out, sways, bows. Lute)
`src/anim/own/bard*.js`, `assets/motion/bard.bin` (70 clips). Every skill, sign, blow and gait is built. His clips, and what was set by hand: `docs/briefs/clips/bard.md` on the branch; his state stands only here.

- **Green:** `flesh`, `human`, `whips`, `hops` 0; `bites`, `landed`, `weight`, `twins`, `poses`; alike at 30, 60 and 120.
- **Red:** `home`: fetch, 24.5 m/s (probably the test measures the moment the lute changes hands: check); `stowed`: two other lutes hang in the air on his back, `wine_lute` 9.3 cm, `opera_lute` 7.3.
- **Its maker was not content with:** leap and Stage Dive land deep; Hymn of Mending is quiet; guard and guard2 are alike; swing2 strikes high.
- **Not done at all:** clay with the motion, Kiln, any critic, a look in the running game, sideways steps on film. **Whoever led the work has looked at none of his sheets.** So: `film9.sh bard`, look at all of them, then as above.
- **Credits:** `k-idle-fighting-stance`, `k-idle-fighting-stance-bounce`, `k-taunt-1`, `k-taunt-2`, `k-victory-1`, `k-victory-2`, `k-walk-and-bow` (ACCAD). Icons not renewed.

### Not begun, in this order

**These eight wait for my word.** When it comes: in this order, one at a time.

| Hero | Body and bearing | Weapon | Mind above all |
|---|---|---|---|
| **Monk**, 1.80 | still as a post, then all of it at once; stands on both feet | gold lotus staff, sutra | two hands on a staff (`haft`), butt on the floor when he leans on it; fists and feet clips of the library are his |
| **Boomerang Knight**, 1.72, **woman** | on the toes like a boxer, one hand always waiting for the catch | two carved boomerangs | clips `F`; throw and **catch** must both be there |
| **Vampire**, 1.88 | a gentleman, straight, one hand behind, does not seem to breathe | rapier, silver chalice | suit `vampire_horror` is 2.15 m: look at it apart; thrusts, point first |
| **Ranger**, 1.76, **woman** | side on, weight on the back foot | bow | clips `F`; the library has bow clips in Custom Kine; draw to the cheek, string and arrow in the hand; suits `jawtrap` and `leafcloak` differ by 18 cm at the hip |
| **Totem Master**, 1.88 | stands on his pole as much as on his feet; stamps, sweeps, fells | mask pole, idol | thumbs: `fingers.py --grow`; `haft` |
| **Necromancer**, 1.84 | stooped, head held back up to look at you, never hurries | bone wand, skull | stooped is not crouched: hips high |
| **Arcane Sorcerer**, 1.83 | leans back, one hip out, points as if at the sky | star wand, caged orb | |
| **Carrion Witch**, 1.78, **woman** | bent, crook before her, runs like the dead | crook, lantern | clips `F`; bent from the hips; her face must be seen from above |

Casters live from hands, breast and head: eleven skills with "weapon held upright, legs straight" were sent back. The two spell clips of Custom Kine (one hand, two hands) and the spell clips of both libraries are the source.

## 16. Your first day

1. Read this **whole**, then `CLAUDE.md` and the papers it names, whole; `docs/briefs/hero_rebuild.md`, `human_swings.md`, `critics_heroes.md`, `docs/style/animation.md`, `posing.md`, the Ninja's rows in `characters.md` and `abilities.md`. Run the skill `start`.
2. `git fetch origin; git switch claude/ual-heroes; git merge origin/main`. `git status`: only the `v_*` models and my three untracked files may show.
3. Does the machine work? `bash tools/motion/lab/full.sh wizard` (two to four minutes): red may be only `arrives` 1, `ribbons` 3 and `unique`. Then `bash tools/motion/lab/hero.sh gunner "swing1:0:.6"` and open `.lab/sheets/gunner/b_swing1.jpg`: nine rows. That is what "good" looks like.
4. Tell me in five lines what stands and what you do now. Ask nothing that is answered here.
5. **The Ninja**, in the order of section 15. Commit to `claude/ual-heroes` and push after every finished part.
6. Before the compute runs out, not when it has: state of the hero into `docs/briefs/clips/<hero>.md`, commit, push, this paper.

**What costs what, roughly:** tests without a browser cost next to nothing, so run them often. A sheet you open costs about as much as a page of text, so film once, late, and look at everything then. A critic costs 60,000 to 110,000 tokens a look and remembers: call them late, and call the same one back. A helper who builds a whole hero costs most of all: a brief that points to this paper and the hero's section, one hero, one helper.

## 17. Never

Never judge from fewer than eight sides and one from above. Never pose where a clip would do. Never call something finished that a critic has rejected or that you have not seen. Never hide a red test. Never spend a credit without my yes. Never commit my archives, my three files, a key. Never push to `main`. Never touch an approved hero in passing. Never write "II". Never begin one of the eight without my word. Never leave work only in `.lab` or only on the PC.

## 18. Gear, shields and holes (1 January 2027)

> "Why does the Paladin's shield have holes in it?" · "Go check all the other gear/weapons/shields and make sure they don't have any holes that aren't supposed to be there using Blender and Kiln"

**Done and live.** 332 pieces (152 `w_*`, 180 suits) measured from nine sides, near and far level; the worst 40 and 24 drawn in Blender and looked at, twelve of them in Kiln, twelve filmed in the game.

- **Real holes: three shields** (Sunburst, Saint, Portcullis), shut by `tools/forge/board.py` with their own board and paint. Test: `python tools/tests/boards.py` (all 18 shields). Verdicts: [`critics/shields`](critics/shields).
- **Things that vanished from behind:** feathers, petals, ribbons, fletchings, the Sun Tome's cover. Everything held, thrown or lying about is drawn from both sides now (`both` in `modelMaterial`, `src/render/surface.js`); shields not, they have a back of their own (`tools/forge/backs.py`).
- **Suits:** drawn from both sides since they were cut into pieces, the inside dark. What the scan calls open there is the inside of skirts, cloaks and sleeves. Small true holes: `python tools/forge/darn.py <model>` counts them, `--fix` shuts them.
- **Left:** the three shields are 9 to 18 % over the 8,000 triangles; the Saint's far level has 3,785, more than it needs; the Portcullis loses uprights in the far level; a pale line low on the Sunburst seen from 45 degrees; Saint and Portcullis were not filmed on the Paladin's arm. The other 268 pieces were measured, not looked at one by one.

To do it again after new gear:
```bash
python tools/review/gear_out.py                                                                  # unpack the shapes
for i in 0 1 2 3 4 5 6 7; do blender -b --factory-startup -P tools/review/gear_scan.py -- $i 8 & done; wait     # $LAB/out/gear/up_*.txt
blender -b --factory-startup -P tools/review/gear_draw.py -- list.txt <out>                      # draw the suspects: grey outside, pink inside
node tools/review/shieldsheet.cjs <out> <tag> w_saint_shield . '[[0,9000],[9000,3000],[12000,2000]]'      # one thing alone in the game's light; the numbers are the model's own extras.lods
python tools/tests/boards.py
```
