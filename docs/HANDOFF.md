# Handoff: how to go on with Velscour 2 as if nobody had left

For the Claude session that takes over, on another account and another machine. Everything needed is in this repository; what is not is named in section 12 with the way to get it back.
**The look, the rules and the owner's words are in the other document: [`STYLE_DIRECTIVE.md`](STYLE_DIRECTIVE.md). Read it from end to end. It binds.**
**Each craft has its own exact guide in [`style/`](style/README.md)**: numbers, tables, right and wrong, a checklist. Open the one you need before you make anything. Pictures of the standard: [`look/`](look/README.md). Why things are so: [`DECISIONS.md`](DECISIONS.md).

| Section | |
|---|---|
| [1](#1-the-first-hour) | The first hour: what to do, in order |
| [2](#2-what-this-is-in-numbers) | What this is, in numbers |
| [3](#3-the-owner) | The owner: how they work, what they have allowed, what they have ruled out |
| [4](#4-the-machine) | The machine: environment, network, accounts, limits |
| [5](#5-one-working-day) | One working day: change, look, test, commit, merge |
| [6](#6-the-tools) | Every tool, what it is for, how it is called |
| [7](#7-the-code) | The code: how a picture and a second of play come about |
| [8](#8-making-things) | Making things: areas, foes, suits, weapons, skills, pets, interface |
| [9](#9-helpers-and-critics) | Helpers and critics: how the work is divided |
| [10](#10-where-everything-stands) | Where everything stands, part by part, and the next step of each |
| [11](#11-the-list-of-known-faults) | The list of known faults |
| [12](#12-what-is-not-in-the-repository) | What is not in the repository |
| [13](#13-traps) | Traps: what cost hours, so that it costs you none |
| [14](#14-what-was-on-the-table) | What was on the table at the moment of handing over |
| [15](#15-the-road-to-ten-out-of-ten) | The road to ten out of ten |

---

## 1. The first hour

1. **Attach the repositories.** The work is in `Agilancer/velscour2`. The first game and its sisters are read-only reference: `Agilancer/velscour`, `Agilancer/bm`, `Agilancer/velscourtactics`, `Agilancer/vesperwrithe` (Homunculus as he should look). In a cloud session: `add_repo` for each (push access only for `velscour2`). If GitHub refuses, the owner connects it in their Claude settings; say exactly which repository.
2. **Read**, in this order: `CLAUDE.md` · [`STYLE_DIRECTIVE.md`](STYLE_DIRECTIVE.md) · this page · [`style/README.md`](style/README.md) and the guides of your task · the pictures in [`look/`](look/README.md) · [`ENGINE.md`](ENGINE.md) · [`SYSTEMS.md`](SYSTEMS.md) · then whatever covers your task ([`FORGE.md`](FORGE.md) models, [`SKILLS.md`](SKILLS.md) skill looks, [`BESTIARY.md`](BESTIARY.md) foes, [`RESEARCH.md`](RESEARCH.md) why).
3. **Set up the machine**: `bash tools/setup.sh` (Python with Blender's module, the Meshy CLI, the three reference checkouts). Three minutes.
4. **Meshy, only when you need to buy or fetch a model**: `meshy auth login --format json` prints a link and a code; give both to the owner word for word and keep waiting on that same command. It must be **the owner's own Meshy account**, or the ledger's task ids mean nothing. Then `bash tools/setup.sh models` brings the raw sheets of the twenty first suits back, free of charge. In a cloud session whose environment holds the Meshy key (`api.meshy.ai` under its network secrets, `assets.meshy.ai` among its allowed hosts) no sign-in is needed: `export MESHY_API_KEY=msy_dummy_for_proxy` and go.
5. **See the game**: `python3 -m http.server 8123`, then `node tools/tests/play.js class=paladin secs=30 shots=10,25 size=390x844` and open the pictures in `tools/tests/out`. Then `node tools/review/ui.js /tmp/ui size=390x844` for every screen.
6. **Prove it is whole**: the quick tests of section 5. If something fails on a clean checkout, that comes first.
7. **Make your branch** (the one your session was given; never push to `main`), read section 14, and go on with section 10 from the top.

**The message with which the owner starts the new account** is in [`HANDOFF_PROMPT.md`](HANDOFF_PROMPT.md). Keep it true.

## 2. What this is, in numbers

A grimdark isometric action RPG in full 3D that plays itself, in the browser, on phones both ways up and on PCs. Plain JavaScript modules and three.js r188 (vendored), **no build step**: what is in the repository is what runs. GitHub Pages is switched on for the repository; the address should be `https://agilancer.github.io/velscour2/` (nobody has been able to open it from a cloud machine: the network there refuses it).

| | |
|---|---|
| Heroes | 20 classes, 36 skills each (4 trees of 9), 720 skill looks, none like another |
| Suits | 180, nine per class, each of six interchangeable pieces that fit every body |
| Weapons, shields, off-hands | about 150 |
| Foes | 101 kinds, 14 of them guardians |
| Animals, pets, servants | 17 beasts with their own rigs, walking servants of the summoners |
| Places | 235 on the map in 13 lands; **18 can be played** plus the town: Ruined Temple, Gallows Road, Weeping Orchard, Thornwood Barrow, Forsaken Wilds, Charnel Vaults, Skull-Lined Catacombs, Thornwick Motte (a siege), Moonlit Necropolis, Desecrated Cathedral, Fungal Grotto, the Iron Express (a train), Infernal Forge, Frozen Ossuary, Crowfield, Hanging Ossuary, the Bellfounder's Yard, Drownmill, and Herrington Hollow |
| Systems | one giant passive tree (a flayed god, pinned with nails), 80 builds, 60 relics, set gifts, Nights with 16 Laws, the Vigil (things to do while watching), a town with eleven traders |
| Models | 810 GLB files; a start fetches about 41 MB |
| Meshy | 12,600 credits spent on 577 things; 389 were left on 25 December 2026 |
| Things that break | 98 models of twelve matters, six goods for the crafts |
| Merged so far | pull requests 1 to 26, and the one this page came with |

## 3. The owner

- **Writes short, often in capitals, from a phone**, and may send a message while you work. A newer message wins over an older one. Typing slips are common ("rat" = "rest", "enemt" = "enemy"): take the sense. They like to see pictures and files.
- **Wants it to go on.** "Keep going!" "Continue." Do not stop to ask what you can decide; decide, say it in a line, go on. Ask only when it is their money, their account or a true fork in the road.
- **Reads status lines, not essays.** One or two plain sentences now and then: what works now, what comes next. No file names unless asked.
- Every word of theirs that shapes the game is in [`STYLE_DIRECTIVE.md`](STYLE_DIRECTIVE.md), section 1. When they add a wish, add it there in the same commit.

**Allowed, standing:** all Meshy credits for this game; opening pull requests and merging them "every once and a while"; taking models from `bm` and `velscourtactics` (always overhauled); kitbashing and changing Meshy's models; many helpers side by side.

**Tripo** (since 26 December 2026; `npm install -g tripo-cli`, `tripo login --region ov --no-wait` prints a link and a code for the owner, the same command again finishes it; hosts to allow: `apiplatform.tripo3d.ai`, `openapi.tripo3d.ai`): the owner allows its pictures for any 2D art, and its credits **only for what we cannot easily make ourselves**; there are about two thousand of them. A 3D model costs 100 to 130 with P2, 10 to 50 with H3.1: first `--dry-run --json`, tell the price, wait for the word. Pictures cost credits through the command line too (tried: refused at a balance of 0). Every purchase goes into `tools/meshy/ledger.json` as well, and the rules for prompts below hold here. **Tripo Studio** is another purse than the developer account of the command line: it is reached as a connector (`https://msapi.tripo3d.ai/mcp`, added by the owner in the connectors of their Claude account, no client id, sign-in in the browser); its skill is `skills/tripo-studio-mcp` in the public repository `Tripo-Developer/Tripo-Studio-MCP`, to be copied to `~/.claude/skills` on a fresh machine (not into this repository: it carries no licence). Tried on 26 December 2026: connected, lists and orders work; it has **no tool that makes a picture from text**, and it does not tell the balance. **Its file server turns this kind of cloud machine away** (403 from the guard in front of Tripo's own site, for previews and models alike; our network settings do allow it): do not try to get round that. Until it changes, the owner fetches a finished model in Studio and hands it over in the chat, so order nothing there before that way is agreed. Meshy works from here.

**Ruled out by them:** "II" instead of "2"; removing what does not work ("DONT REMOVE IT, FIX IT TIL IT WORKS"); shared or similar effects, animations or skills; the two files *All_together.fbx* and *Humans_Master.fbx* ("Don't use them") and *HeroRigKit.zip* ("Ignore that").

**Rules that protect them, always:**
- Their name, e-mail, account names and other personal details go nowhere: not into the repository (**it is public**), not into prompts for Meshy, not into web searches, not into any request to another service.
- No keys, tokens, signed download links or credential files are printed, pasted or committed. Never ask for a key or a password in the chat; the Meshy sign-in is a link and a code.
- Prompts to Meshy carry no names (game, characters, owner) and no gory words: "dark red stains", not "blood"; the gore is painted afterwards by our own tools.
- No model identifiers of any AI in the repository: write "every Claude session".
- The Mixamo recordings the owner downloaded may be used **converted** in a game, not handed on: the FBX files never go into the repository, only `assets/motion/*.bin`.
- No sexual content; children's bodies are never borrowed or hurt; say plainly what failed or was not checked.

## 4. The machine

- A Claude cloud container: 4 cores, about 15 GB of memory, no graphics card, Node 22, Python 3.13, Chromium with Playwright **already installed** (`chromium.launch()` just works; never `playwright install`). It is thrown away when idle: **what is not pushed is gone**.
- **No graphics card** means a picture takes 0.3 to 6 seconds. Script time per step can be measured; frames per second cannot. Never judge speed by how long a screenshot took.
- At most three browsers at once, two if helpers are working. Pictures at `q=high` alone. Every browser script inside `timeout 170`. A run over a minute goes to the background.
- **Network:** GitHub, npm, PyPI, `api.meshy.ai`, `assets.meshy.ai` and `www.meshy.ai` were reachable (the last three because the owner allowed them in the environment: a new environment needs them again); `agilancer.github.io`, `docs.meshy.ai`, most game wikis and Mixamo were not. The environment's owner can allow hosts. Worth asking for once, near the end of a piece of work: `agilancer.github.io` (to see the page served), and for research `maxroll.gg`, `www.poewiki.net`, `poedb.tw`, `www.gamedeveloper.com`, `arxiv.org`.
- **GitHub:** only the REST side works (`gh api`); `gh pr` does not. The commands are in section 5.
- Python: `/opt/bl/venv/bin/python` has bpy, scipy, numba, xatlas, scikit-image; the system's `python3` has Pillow and numpy. `. tools/meshy/env.sh` sets `$PY`, `$MESHY_RAW`, `$MESHY_REF` and must be in the **same command** that uses them.
- Paths: the reference repositories are looked for in `/home/user/agilancer/<name>` (or `$VELSCOUR`, `$SISTERS`).

## 5. One working day

**Change** small and whole. **Look** at it in the game. **Test.** **Commit.** Every few pieces, a pull request, merged.

```bash
# seconds, no browser: after every change
node tools/tests/syntax.mjs                      # every module parses, every import exists: must say 0 faults
node tools/tests/unique.mjs --all                # must say 0 alike
node tools/tests/style.mjs                       # colours, faces, small type, forbidden words, dead links, keys, weight: must say ok
node tools/tests/poses.mjs                       # if a stance changed: weight on one leg, face up, weapon seen: no ! (blows=1, faces=1 for blows)
node tools/tests/feet.mjs                        # a minute of standing: no boot skates, no staff wanders, nobody pants: no !
node tools/tests/home.mjs                        # after every blow and sign nothing snaps back into the stand: no !
node tools/tests/landed.mjs paladin              # after a blow he stands on what he should, 0 boots in the air; deed=great,swing3: a table in cm
node tools/tests/glide.mjs paladin; node tools/tests/glide.mjs paladin skills=1      # no boot is pushed over the floor inside a deed: 0
node tools/tests/forearm.mjs paladin             # his arm lies behind his shield: 0 (Dragon Knight: section 11)
node tools/tests/door.mjs paladin                # if a deed of somebody with a shield changed: first tools/motion/ward.mjs <class>, then this: 0 (Lancer and Dragon Knight: section 11)
node tools/tests/world.mjs                       # the map and the first game's places
node tools/tests/area.mjs 20                     # areas can be walked (no number: hundreds)
node tools/tests/walls.mjs 4                     # walls wherever walls belong
node tools/tests/scale.mjs; node tools/tests/tree.mjs; node tools/tests/builds.mjs      # only if numbers changed
. tools/meshy/env.sh; python3 tools/tests/skins.py                                      # only if a GLB changed
/opt/bl/venv/bin/python tools/forge/relief.py --check                                   # only if a GLB changed
. tools/meshy/env.sh; $PY tools/tests/paint.py <model>                                  # only if a GLB changed: dark, dull, rough, light enough for its kind?

# a browser, half a minute to two: before a commit that touches play or picture
node tools/tests/play.js class=paladin secs=40 shots=10,35 size=390x844          # errors must be 0; then open the pictures
node tools/tests/looks.js paladin                # if a skill look or an effect changed
node tools/tests/town.js                         # if the town, a shop or a panel changed
node tools/tests/vigil.js                        # if src/live changed
node tools/tests/fight.js lvls=10,60           # if a fight, a number or a guardian changed
node tools/tests/perf.js class=paladin q=mid     # if the renderer, a kit or loading changed: compare draws, triangles, megabytes with STATUS.md
node tools/review/ui.js /tmp/ui size=390x844     # if css/ or src/ui changed; also 390x664, 844x390 and 1280x720: must say 0 wrong
```

Run the ones that do not depend on each other side by side in one call. Before a release also: `bash tools/tests/bal.sh` (all twenty classes), `pets.mjs`, `webs.mjs`, `grips.js`, `title.js`, `worldmap.js`.

**Commit** messages are one sentence a player would understand ("Walls wherever a wall belongs: parapets, balustrades ..."), then the attribution lines your session was given.

```bash
git push -u origin <your branch>
gh api repos/Agilancer/velscour2/pulls -f title="..." -f head=<your branch> -f base=main -F body=@/tmp/pr.md --jq .number
gh api -X PUT repos/Agilancer/velscour2/pulls/<n>/merge -f merge_method=merge --jq '.merged, .sha'
git fetch -q origin main && git merge --ff-only origin/main          # go on from there; the next work gets a new pull request
```

If a push is refused because the branch has moved: `git fetch origin <branch> && git merge --no-edit FETCH_HEAD`, never force. Do not commit a helper's half-finished files: `git status` first, add by name.
**Afterwards** bring `STATUS.md` and sections 10, 11 and 14 of this page up to date. They are the only memory there is.

## 6. The tools

Everything is started from the root of the repository. Each file begins with a comment that says how it is called; that comment is the truth if this table is not. **All of them with those words, on one page: [`TOOLS.md`](TOOLS.md)** (written by `python3 tools/index.py`; run it when a tool is added). Below: which one to take for what.

### Seeing (`tools/review`)
**The armoury** (`armoury.html`, `src/ui/armoury.js`, `css/armoury.css`) is the owner's own way of looking: every hero, suit (whole or piece by piece), weapon and move on the game's bodies, rigs and materials, from the front, the side, near the face, either hand, the boots, or as in the game. **What it shows is kept in the address**: `armoury.html#hero=monk&suit=mendicant&move=swing1&t=0.300&at=handR&light=temple`. If the owner sends such a link, open the very same picture with it first. A skill is named in `move=` by its name (`move=Weeping Sky`). It shows how the body moves, not the lights and blasts of a skill (`fx.js`, `skills.sh` do that). A new class, suit, weapon or skill appears in it by itself, out of `classes.js`, `items.js`, `hands.js`, `skills.js`; a new kind of clip gets a plain name in its lists `FIGHT` and `HURT`. It keeps six suits nobody wears and lets go of the rest (`forget` in `core/glb.js`), or a phone would run full.

| Tool | For |
|---|---|
| `judge.js <out> <model or class> ... [suit=] [clips=a,b\|none] [hands=1]` | **What the critics see**: four sides, face, game camera, phone size, walk, run, every deed in eight moments |
| `court.py <in> <court> <names>` | cuts those sheets in two for the critics |
| `lineup.js <out.jpg> "m=a,b,c&cols=4"` | several models standing beside each other in the game's light: the neighbour test |
| `shot.js`, `sheets.sh`, `rack.js` | one model from any side, posed or as clay; plain studio sheets; weapons side by side |
| `bench.mjs <out> <class\|foe\|beast> ... [rows=stand,cam,calm,ways,deeds,hands,fists] [clips=] [skills=0-35] [side=1] [top=1] [line=1]` | **The animator's bench**: the same bodies and weapons under a plain lamp, a hero in fifteen seconds, the way of the weapon's tip drawn in, the moment of the hit framed; `line=1` puts all heroes side by side with their black outlines |
| `studio.mjs <class> <out> [clips=] [skills=]` | the same without a browser, in three seconds, for work on a pose |
| `scene.mjs <out> <class> ...` | a real fight in the game, every second frame |
| `film.js <out> <model> "walk:.25,run@:.5,swing1:.3"` | a strip of moments, to judge a movement |
| `ui.js <out> size=390x844 [only=fight,ask,boss,stagger,dead,doors,bag,skills,tree,map,options,book,row,shop,title,hall]` | every screen of the interface, and a check of every word and button on it (cut, on each other, too small, too near, under drawn iron); `tools/ui/sheet.py` puts them side by side |
| `survey.js <out> places [size] [whole]` | places as a player sees them, near, usual, far |
| `arch.js <out> places= at=corner,bridge,way,room dark=1` | walls and floors alone, in plain light |
| `area_shot.js`, `skills.sh <class> [zoom]`, `skills.js`, `fx.js`, `forms.js` | rooms; film strips of every skill; blasts and rings; every solid spell part |
| `wear.sh`, `icons.js`, `vermin.js`, `horns.js`, `title.js` | suits on different bodies; button pictures; animals of the Vigil; horns; the title sculpture |
| `photos.js out.png [paladin_reliquary:chest sun_mace ...]` | the large pictures of things as bag and shop take them, beside the small ones |
| `bag.js <out> <size> [class=] [states=]`, `hall.js <out> <size> <class,class>` | the bag in all its states with the living hero; the hall with whoever is named |
| `ui_all.sh <out>`, `skillcards.js`, `debts.js` | every screen at four sizes, two browsers at a time; the skills' card with points to spend; every debt's name measured on its card |
| `drive.js <out> &` | a page of the game that stays open and does what the shell sends it: for trying one thing after another without loading anew |
| `breaks.sh <folder> <area> t_crate,t_urn` | things breaking, close by: before the finger, .1, .3, .8 and 3 s after |
| `compare.mjs [hero] [rev=]` | **before and after**: two armouries side by side, the same move from the same side at the same moment |
| `contact.js`, `sizes.mjs` | many models on one sheet; every piece of furniture in numbers |
| `keepers.js <size> <out>` | all eleven traders as one sees them while trading |
| `smithy.js <out>`, `ground.js`, `lightness.py` | Homunculus at every station; where one can walk in the town, as text; how light a model's paint is |
| `heroes.sh`, `pairs.py` | several heroes in one picture; before and after side by side |
| `title_court.sh <outdir>` | the title for the critics, under a minute: three screens, close parts, the falling blood, a haul of the arms, the tap |

### Testing (`tools/tests`): section 5, and
`paint.py [model] [--write]` (measures brightness, colour, redness, roughness and triangles of a model against approved ones of its kind in `docs/look/bands.json`; all of them take a minute) · `style.mjs` (the papers and the interface against the guides) · `siege.mjs` (the castle's layout on 200 seeds, and that the company moves and strikes like nobody else) · `night.js class= seed= q= size=` (a whole night of the siege on auto-play, with pictures of any moment) · `motion.mjs`, `pets.mjs` (sliding, jumps, sinking) · `poses.mjs [heroes] [v=1] [blows=1] [faces=1] [try="{...}"]` (does a hero stand as [`style/posing.md`](style/posing.md) asks: weight on one leg, hips against shoulders, twist, bend, face up, what is held seen beside the body from the game's camera; ten seconds without a browser) · `hafts.mjs [heroes]` (is every weapon IN the fist: 114, 20 seconds) · `fallen.mjs [heroes]` (the dead: skull on the floor, face out, what they held flat and beside them) · `faces.mjs [heroes] [all=1]` (every movement of every hero, 1,130 of them, in ten seconds without a browser: how near the weapon comes to the face, the quickest turn of a hand, how long a pose stands frozen) · `wrists.mjs [heroes]`, `wrists.mjs foes=1` (is any hand bent or wrung further than a hand goes: 0 of 1210 movements, 0 of 82 enemies) · `elbows.mjs [heroes] [v=1]` (is an elbow wrung to a thread for longer than .15 s: 0 of 1,270) · `inside.mjs [heroes] [v=1]` (does what he holds run through his own arm, trunk, thighs or head for longer than .05 s) · `whips.mjs [heroes] [lim=70]` (does an arm flicker, that is, turn further than that from one picture to the next: 0) · `twins.mjs [heroes] [lim=13]` (skills whose picture is the same from the hit on: 0) · `acting.mjs` (how much chest, hips and arms do) · `webs.mjs` (skin that tears) · `grips.js` (is the thing in the hand) · `how.js class= secs= lvl= area=` (why a hero dies: who, with what, from where) · `stuck.js` (where auto-play stands still) · `spike.js <class> <secs> <lvl>` (which steps are slow and who in them) · `shelf.js` (what a second visit fetches, and whether it starts without a network) · `ride.js` (the train to its end, alone) · `look.js` (stills of the train) · `balance.js`, `bal.sh` (whole areas on auto-play) · `lib.js` (server and browser for your own scripts: `const { open } = require('../tests/lib')`).

New since 27 December 2026: `first.js <out> <class>` (somebody new: title, hall, Begin, the first visit to the Hollow, the first land) · `panels.js size=` (from every panel to every other one) · `portal.js` (nobody is taken through the portal while a question stands) · `wreck.mjs`, `smash.js`, `strewn.mjs`, `cutcost.mjs`, `wreckcost.js`, `shape.mjs` (things that break: [`briefs/smash_state.md`](briefs/smash_state.md)) · `walk.js area= class= seed=` (one whole walk: how it ended, who died where, the longest standstill) · `guardian.js area= class= seed=` (a guardian who fills up again whenever he is nearly dead: how long a round takes, and every stretch in which nothing happens; **run it for every new guardian**, it found two who stood on either side of a corner for ever) · `area.mjs 60 1/3` (a third of the areas, so that three run side by side) · **`motion.mjs` needs `only=<names>`**: without, it prints NaN and has measured nothing.

### Making (`tools/forge`, `tools/meshy`, `tools/borrow`, `tools/pets`, `tools/motion`, `tools/tree`, `tools/ui`)
| Tool | For |
|---|---|
| `meshy/meshy.py concept\|model\|rig\|all\|cost\|fetch <names>` | everything that costs credits, through `ledger.json`. `fetch` only downloads what has been paid for |
| `meshy/assets.py` | what each Meshy model is: route, source picture, size, description |
| `meshy/intake.py <names>` | raw download to game model: 47 bones, fists, six pieces, regions, WebP |
| `forge/part.sh <names>` | cuts one fused skin apart (boot from hem, leg from leg). Last step of every new body, once |
| `forge/hold.py [--dry] names`, `hold.py free webs.json` | **what is stiff belongs to one bone.** A cage, a stone beam, a fan of bells was shared out among arms, neck and hips and stretched like rubber. The rules stand in `RULES`, one per foe with a load; the general one (a thigh's weight ends at the hips) is for everybody. Before `part.sh`; `free` cuts a limb out of the load it is fused to, then `mend.py` |
| `forge/limb.py names` | an upper arm for somebody who never had one (the Wicker Porter, whose arms came out of his basket): the fore-arm laid once more along the bone. Once per model |
| `forge/limb.py third_pallbearer` | a load on the back sits on the back: set down, turned upright, hung on spine and chest, held by two sewn leather straps that lie on what he wears (`LOADS`: one line per foe with a load; the leather is painted on a free corner of his own sheet). Once per model |
| `forge/limb.py rime_bones` | a leg sculpted in the middle of a step while its bones stand under the hip is set where its bones are and hung on thigh, shin and foot (`LEGS`: one line per foe). Once per model |
| `forge/mend.py names` | what the critics found in the sculpt of a foe, mended, once per model (one function per foe): `sole` (a block heel becomes a flat sole), `cut`, `tuck`, `part` (cloth off the back under it), `longer`, `skirt` (new cloth from the pattern of the old), `wings`, `joint` (a turned thing on a spot of its own), `thread`, `lid`, `lamp` (flames that burn), `grow` (an empty strip on all the sheets). Afterwards `relief.py --add` |
| `forge/held.py names` | what a foe carries, set right, once per model (one line per foe in its tables): a thing on a chain hangs from the fist on bones of its own and swings (`CENSER`, and `hangs` in anim/brood.js); what lay on the ground and came along goes (`LOOSE`); flames burn on a sheet of light, with a candle under them (`FLAME`); an open shell gets a core (`HOLLOW`); a face that is a lump gets a skull out of our own stock with its own paint, his sheet grows by a strip for it (`SKULL`). Then `relief.py --add` |
| `forge/thin.py <name> <most> [bones=...]` | a body a little over what its kind may have: fewer triangles in the near level, only where they are wasted |
| `forge/armourer.py`, `suitbook.py`, `bolts.py` | new suits out of old ones: recipes and the shapes bolted on |
| `forge/touch.py` with `touchbook.py`, `touchhand.py`, `touchbolts.py`; `touchthing.py` | the painter's last hand over the heroes' first suits and over held things |
| `forge/graft.py` | new weapons, shields and creatures out of parts of our own models |
| `forge/backs.py` | the back of a shield |
| `forge/foepaint.py`, `foebook.py`, `foelook.py` | the paint of the foes: the brush, one recipe for each, the ruler pictures |
| `forge/suitlook.py`, `touchlook.py` | finding a fault on a hero's suit before one paints or cuts |
| `forge/sixstar.py [names] [--out hits.jpg]` | looks for six-pointed stars in painted sheets; the owner wants none. `--test` says how far it can be trusted: it found 18 of 24 it had painted itself |
| `borrow/smith.py`, `smithclips.mjs`, `smithy.py` | Homunculus, his clips and his yard, made again from the sister game |
| `motion/foes.mjs stand\|wander\|tip\|turn\|skid\|fall <foe>` | how a foe moves, in numbers and without a browser |
| `forge/relief.py [--add names] [--check]` | which normal maps are upside down. **After every model you build or repaint** |
| `forge/resheet.py [--survey] [--again] names` | **whole far levels.** Foes are never drawn at their finest level: on the best setting at the second, on a phone at the third; the thinning may not cut through a seam of the paint, so on models with many small patches it tore what was left. Gives such a model two levels thinned without seams, each with patches of its own on the same sheet; costs nothing. After painting on such a model (`ownfar` in its extras): `--again`. Then `relief.py --add` |
| `forge/relod.py`, `mend.py`, `stretch.py`, `hands.py` | far levels made again; softer weights where skin tears; two finders |
| `forge/build.py`, `sdf.py`, `mats.py`, `parts.py`, `logo.py`, `fxatlas.py` | sculpting from pure numbers: the title, simple shapes, the two effect sheets |
| `borrow/bring.py`, `monsters.py`, `props.py`, `finish.py`, `measure.py`, `tell.py` | models of the sister games, made over until nobody can pick them out |
| `pets/bones.py`, `rig.py`, `wings.py`, `look.py` | skeletons for animals |
| `motion/read.py`, `pack.py` | recorded motion (FBX) into `assets/motion/*.bin` |
| `motion/fit.py <hero> <npz> <out>` | between the two: recordings fitted to one hero's body (hands against the breastbone, back, hips, nose) |
| `motion/say.mjs <class> <set/name@second>` | what a recorded moment is, in the words of a hero's file |
| `motion/ward.mjs <class>` | works out for every deed how the shield makes way for the weapon; after every change of a deed |
| `rig/rerig.py fit\|skin\|line\|look`, `mannequin.py`, `glb.py` | a hero's joints put right in the body he has, and his skin hung on them anew (always from the untouched models: `from=`); `line`: breeches where one looks into him; `look`: does everything under the knee hang on its own shin, and does the hip stay shut |
| `tree/bake.mjs`, `god.py` | the great tree's layout and its picture |
| `ui/frames.py`, `pack.py`, `faces.js` | the sculpted frames of the interface; the twenty portraits |
| `forge/title_arms.py`, `forge/title_ruin.py` | the two arms of the title: cut from the Barbarian's model, closed round the iron, then ruined (tables `BONE`, `STUMP`, `BOILS`, `SPIKES`). About 20 seconds. **Run it before `logo.py`**, which hangs the chain and the drops on what it wrote. Needs numpy, scipy, Pillow |
| `ui/logo.sh` | the small picture of the title in the hall of heroes, taken from the living sculpture without its arms; run it after every change of the title |
| `ui/signs.js` (what is on it: `signs.mjs`), `spells.js`, `spells.py`, `clean.py` | small pictures photographed from our own models: bets, debts, prizes and demons (`assets/ui/signs.webp`, `signIcon`); a class's skill buttons; loose scraps taken out of the pictures of clothes |
| `forge/models/jewels.py`, `forge/marks.py` | the twelve sculpted rings and amulets; the Nailed Eye painted onto a finished model |
| `settle.py`, `index.py` | conflicts of a merge, piece by piece, and two branches' `relief.json` in one; the page of all tools |
| `setup.sh` | a fresh machine |

```bash
/opt/bl/venv/bin/python tools/ui/frames.py /tmp/frames 72        # all twelve pieces, about four minutes; a name at the end draws only that one
python3 tools/ui/pack.py /tmp/frames                             # -> assets/ui/frame/*.webp
```

### Programs and services from outside
| What | For | How to have it | Rules |
|---|---|---|---|
| Node 22, Chromium with Playwright | every test and picture | already in a Claude cloud machine | never install another browser |
| Python 3.13 with `bpy` 5.3.1, Pillow, scipy, numba, scikit-image, xatlas, fast-simplification, meshoptimizer, networkx | everything under *Making* | `bash tools/setup.sh` puts them into `/opt/bl/venv` | `. tools/meshy/env.sh` in the same command |
| Meshy (`meshy-cli` from npm) | models, rigs | `setup.sh` installs it; `meshy auth login --format json` prints a link and a code for the owner | only through `tools/meshy/meshy.py` and its ledger; 389 credits left |
| Tripo's command line (`tripo-cli` from npm) | pictures, models | `npm install -g tripo-cli`, `tripo login --region ov --no-wait`, link and code for the owner | section 3; tell the price first |
| Tripo Studio, a connector | lists and orders in the owner's Studio | the owner adds `https://msapi.tripo3d.ai/mcp` in the connectors of their Claude account and signs in there; its skill is `skills/tripo-studio-mcp` in `Tripo-Developer/Tripo-Studio-MCP` | the skill has no licence, so it is **not** in this repository; finished files come through the owner only |
| GitHub | pull requests | `gh api`, section 5 | `gh pr` does not work here |
| three.js r188 | the game | `vendor/three` | never from a CDN |
| The sister games | bodies, sounds, words | `setup.sh` clones them to `/home/user/agilancer` | read only |

No key or token belongs to any of this: each sign-in is a link and a code.

## 7. The code

[`ENGINE.md`](ENGINE.md) says what lives where and names the rules. In motion:

- **Start:** `index.html` → `src/main.js` (`App`): title (`ui/title.js`, a sculpture that bleeds) → the hall of twenty (`hall()`) → `enter()` → `G.load(save)`. Saves are in `localStorage`, key `velscour2.1`: `heroes[class]` with level, gear, bag, ranks, nails, `at` (place), `done` (guardians fallen), and `opts`.
- **An area:** `world/gen.js` `generate(kit, seed)` gives numbers only: rooms, ways, props, lamps, packs, start, end. `world/kits.js` and `lands.js` say what a place is made of, `edges.js` what stands on every edge, `moods.js` its light, `build.js` puts it on the screen, instanced and streamed. The town is laid by hand (`town.js`), the train too (`train.js`, `cars.js`, `carriage.js`, `rails.js`). Which places are open and in what order: `data/places.js`.
- **A land that came later** (Crowfield and everything after it) is a folder, `src/lands/<land>/`, with all of it in it: `index.js`, `kit.js`, `foes.js`, `motion.js`, `deeds.js`, `only.js`, `voices.js`. `game.load()` fetches it when somebody goes there (`src/lands/bring.js`), so that a phone does not carry the code of 235 places before the first step, and so that several lands can be built side by side without touching each other's lines. A deed's kind may exist only once in all of `src`: `syntax.mjs` looks, `learnDeeds` complains.
- **A step** (`Game.update(dt)`, 1/30 to 1/60 s): the hero thinks (`Hero.think`, auto-play) or obeys the stick, everybody ticks (`unit.js`), skills do their work (`cast.js`, by *kind*: melee, proj, beam, zone, summon ...), blows land (`hurt`, `kill`), flesh comes apart (`body.js`, `gibs.js`), loot, laws, the Vigil, the town or the train take their turn.
- **A skill** is three things: data (`data/skilldata.js`: `Name|kind|element|fx|mods`), work (`cast.js`), and a look (`skills/<class>.js`: gesture, solids, arcs, sigils, light, sound).
- **A body** is one skinned mesh with 47 bones. `anim/heroes.js` layers COMMON < style < school < OWN (`own/<class>.js`); `creatures.js` for foes, `brood.js` for the train's; `rig.js` keeps feet on the floor, cloth hanging, hands on the haft; `motion.js` plays the recordings; `cuts.js` names the cuts.
- **A picture** (`render/stage.js`): what is seen is chosen (`sight.js`), a light grid, a moon shadow fitted to the screen, a blood map, then fog, bloom, grade (`post.js`), outlines (`outline.js`).
- **The interface** (`ui/hud.js` with `vigilhud.js` and `shop.js` mixed in): `Hud.open(what)` shows a panel (`bagP`, `skillsP`, `optionsP`, `treeP`, `mapP`, `bookP`, `shopP`), `Hud.words()` draws names, loot labels and numbers on a canvas over the picture, `Hud.frame()` the rest. The bag is a file of its own, `ui/bag.js`; the bar between the six panels is `WAYS` in `hud.js`. Styles: `css/game.css` (all), `bag.css`, `hall.css`, `ways.css`, `vigil.css`, `hollow.css`, `worldmap.css`.
- **The chamber** (`world/chamber.js`): whoever is looked at, in the hall and in the bag, is carried out of the land into a round of their own at x -160, z -160 and back (`App.carry`). `stage.aside(mood)` puts another light over the land's and takes it off again; `stage.yard` keeps the blood where it was. `core/measure.js` measures the hero as the eye sees them, `App.camera` fits them into the window the screen names (`#hall .window`, `.stand .window`).

**In the address:** `?go` straight into an area · `class=` · `lvl=` · `seed=` · `q=low|mid|high` · `area=<id>` · `night=<n>` · `laws=<id>.<id>` · `build=` · `foes=` · `whole` fetches everything first (tests and pictures).
**In the console:** `APP` the app, `APP.G` the running game, `APP.G.hero`, `APP.stage`, `APP.G.hud.open('bag')`, `APP.hold = true` stops the clock so that a script can step it: `G.update(1/30); G.stage.age(1/30); G.stage.render(1/30)`.

**Style of the code:** dense, one idea a line, long lines, a comment at the top that says what the file is for in plain words, comments that say *why*. No frameworks, no new libraries. Match the neighbours.

## 8. Making things

The recipes are in [`STYLE_DIRECTIVE.md`](STYLE_DIRECTIVE.md), section 5; the details in [`FORGE.md`](FORGE.md) and [`SKILLS.md`](SKILLS.md). What to try first:

1. **Kitbash** (free): suits by `armourer.py`, weapons by `graft.py`, props by `borrow/props.py` or in Blender's module with our own ground textures.
2. **Borrow** (free): `bm` and `velscourtactics`, overhauled, shown to the critics in a blind line-up.
3. **Meshy** (credits): what must be exactly itself. Look at the concept picture before paying for the model. A figure costs about 47 credits, a suit or townsperson 29 to 32, a thing 16.5. With 389 left that is eight guardians or two dozen things: spend them on **guardians, engines and faces**, kitbash the rest.

**A new body, from nothing to the game:** `assets.py` entry → `concept` → look → `model` → `rig` → `intake.py` → `part.sh` → `resheet.py` → `relief.py --add` → `skins.py` → numbers in `data/foes.js` → body language in `anim/creatures.js` → voice in `audio/audio.js` → `BESTIARY.md` → packs in the kit → `judge.js` → three critics → fix → again.

**A new land:** kit, mood, floors (Meshy `grounds.py`, or painted from what is here), walls in `lands.js`, edges in `edges.js`, six kinds of foe and a guardian, a line in `places.js` and in `WAY`, a song (root, mode, beat, lead, drone, drum: `audio/score.js` plays it), then `area.mjs`, `walls.mjs`, `survey.js`, auto-play on three seeds.

**Made in Blender, for nothing** (`tools/blend`, since Crowfield): every prop and every body of the later lands is sculpted by a script, headless, no credit spent. `atelier.py` the words for straw, cloth, wood, rope and paint; `flesh.py` clay in a volume and with it whole bodies, hands, faces; `wear.py` clothes, shoes, birds, fire; one book for each land's things and one for its people; `bake.py` paints them and gives them our skeleton. `bash tools/blend/make.sh clay|build <book> <name>`. The order for whoever builds a land this way, with what the critics always find: [`briefs/blender_land.md`](briefs/blender_land.md). One helper and one git worktree for each land.

## 9. Helpers and critics

Work that does not depend on other work goes to helpers (the Agent tool), three or four at a time, each **owning its files**. A helper knows only its brief. A good brief has: the owner's words, what to read, what to build in numbered pieces, whose files are whose, the limits of machine and money, how to look at the result, the tests, "do not commit", and the shape of the report. Patterns: [`briefs/train.md`](briefs/train.md), [`briefs/lands.md`](briefs/lands.md) (ordinary places), [`briefs/animator.md`](briefs/animator.md), [`briefs/critics.md`](briefs/critics.md). Ready-made ways of working load by themselves: `.claude/skills` (`start`, `new-foe`, `new-land`, `new-scenario`, `new-skill-book`, `new-armour`, `critics-round`, `ui-screen`, `ship`). Tell a helper which guide in `style/` is its own: it has not read it.
Check what comes back: read the diff, run the tests, open the pictures. Then commit it yourself.

**The three critics** (`character-artist`, `creature-animator`, `technical-art-lead`, ready in `.claude/agents`) judge pictures only and never see each other's notes. How a round is held, word for word: [`briefs/critics.md`](briefs/critics.md); scale and rules: [`critics/BRIEF.md`](critics/BRIEF.md); verdicts so far: `critics/round2`, `critics/round3`.

## 10. Where everything stands

In the order in which to go on.

### 10.0 Begin here
**The Paladin is approved** (10.2c, [`briefs/paladin_state.md`](briefs/paladin_state.md)): made afresh at the owner's word, 8, 8 and 8 in round 13. Next: the shoulds of that round, his left knee in the shield first, then the next hero by the same recipe. Below is the list as it was handed over:

**State of 27 December 2026, handed over.** **Nothing is running.** Six helpers were at work side by side; every line of theirs is merged, and no branch is left on any machine. What they finished is told below as finished, what they did not as open. In this order:
1. **Round 3 on the interface** (10.1, [`briefs/interface_state.md`](briefs/interface_state.md)): the owner asked for the bag, the hall and the logic of the panels, and no critic has seen any of it.
2. **Homunculus** ([`briefs/smith_state.md`](briefs/smith_state.md)) and **the things that break** ([`briefs/smash_state.md`](briefs/smash_state.md)) before the three critics; then the open points in both papers.
3. **Sockets on the gear itself**, which take the shards ("gems for socketed gear"): design, data, the bag's Gems segment, auto-play that sets them. Old saves must load.
4. **The paint of all twenty is approved** by artist and technical lead: the Bard's brooch and the Monk's dust, sent back in round 5, got an 8 each from the critic who had sent them back ([Bard](critics/round12/paint_bard.md), [Monk](critics/round12/paint_monk.md)). Worth doing, no longer in the way: pale cloth under the raised arm in the cast (both), blue facets on the crown of the Bard's hair, the black inside of the Monk's trousers, more gold in his lotus. Over their weight: the Carrion Witch (28,341 triangles where 26,000 are allowed) and the Lancer's gate shield (9,505 of 8,000).
5. **Foes** (10.4): paint for Gallows Road and the Weeping Orchard ([`briefs/foes_paint.md`](briefs/foes_paint.md)), then round 3 on the first 22 (all three critics: the animator has not seen their new motion), round 2 on the next 20, then sittings three to five with the other 57.
6. **Critics who have not been held**: the Thornwood Barrow and the Forsaken Wilds ([`briefs/lands_state.md`](briefs/lands_state.md)), the castle, the company and the Marshal ([`briefs/siege_state.md`](briefs/siege_state.md)), the Sky Lanes ([`briefs/airship_state.md`](briefs/airship_state.md)), the effects of the forty signs ([`look/great_strokes.jpg`](look/great_strokes.jpg) and films).
7. **The places after Crowfield**, one after the other: how, in [`briefs/blender_land.md`](briefs/blender_land.md); what each is, in `src/data/world.js` and in the cards ([`darkforest`](briefs/darkforest_cards.md), [`fen`](briefs/fen_cards.md), [`sand`](briefs/sand_cards.md), [`seas`](briefs/seas_cards.md), [`deep`](briefs/deep_cards.md)). Six of the Vale are being built on branches `claude/land-<place>`: Drownmill (playable; six of nine bodies through the critics, the rest: [`briefs/drownmill_state.md`](briefs/drownmill_state.md)), the Bellfounder's Yard (playable; what the critics still want of it: [`briefs/bellfounders_yard_state.md`](briefs/bellfounders_yard_state.md)), the Hanging Ossuary, the Sealed Sanctuary, the Abandoned Barracks, the Altar Beneath the Meat. Then the climb, the hunt and the sister trains.
8. The 11 suits that are still torn on a phone, then the rest from the top of this section.
Three or four of these can go to helpers side by side; they do not share files. **Let helpers commit every hour**: all six stopped at the same minute when the account's limit for five hours was reached, and only what lay on the disk could be saved.

### 10.1 The interface (being rebuilt; the owner asked for it twice)
**27 December:** the bag, the hall and the bar between the panels are new ([`style/interface.md`](style/interface.md), "The hero, looked at"). Open there: the critics; a hero is measured in their usual stand, so a long weapon that swings in an idle move may touch the rim for a moment; gems are shown but have no sockets on gear yet, the owner asked for "gems for socketed gear"; the small pictures (96 px) are a little soft on a phone with three pixels to one. **After everything was merged** `ui.js` finds nothing wrong on any of its seventeen pictures at 390x844, 390x664 and 844x390, and at 1280x720 one thing: two names of the great tree, Long Division and Groundwork, lie unseen behind the bar of six.
**Done and looked at in three sizes:** the sculpted frames, the portraits, fight screen, questions, bag with the living hero and a comparison line by line, skills with chains between what needs what, settings, shop, tree, map, death screen, hall of heroes with faces, the Vampire's 37 skill icons (photographed in the game by `tools/ui/spells.js`; a new class or a new skill gets its button the same way). The guardian bar with a living guardian, the doors after a guardian and the book are in `tools/review/ui.js` now (`boss`, `doors`, `book`) and have been looked at. **Critics' round 1** ([artist](critics/interface/round1_artist.md), [motion](critics/interface/round1_motion.md), [technical lead](critics/interface/round1_techart.md)): the title passes all three at 8.5; everything else is sent back at 5.5 to 7.5. **Round 2:** artist 7 of 14, technical lead 7, motion 11. **Its cures are done** and wait for **round 3**. After round 2: one voice at a time when a guardian comes (`bossUp`, `hud.boss`, `note`); `.worked` out of the flow; the nail of the great skill measured by its drawing (`iron` in `ui.js`); the doors name the loot (`took`); what was found during a question told one by one (`told`); the camera moves aside in two steps and waits 700 ms (`leanT`); a finger elsewhere stops a question's clock for six seconds at most; 7 8 9 0 take the cards; fades that begin between lines (`flow`); closed skills dimmed evenly with an iron lock (`skillDim`); what one presses in the foot, upright; big things photographed on the spot (`src/ui/photo.js`, desk only: it opens a second picture context); the god painted anew (`tools/tree/god.py`, full size 6 GB and 5 minutes) and drawn on whole pixels, so that no line runs across him; shadows under the orbs and the map as gradients. **Wished for in round 2 and not done:** the great skill in the book of skills; skulls of one size on the demons' cards; fireflies under the map's names; what +5, +10 and +20 bring at the hammer; quieter reds and rays in some painted skill icons; the small sheets of things (`assets/ui/items`) shot again under the new lamps (`icons.js`, twenty classes). After round 1: every ground ends in the middle of its rail; what scrolls has a box of its own (`.in`, with `hud.flow()` for the fade) and its buttons stand still below it; a question stands on a dark ribbon, says "Else this" on the card that is taken by itself, never opens while a guardian rises or a call is up, and the picture leans so that the hero stays in sight; every "no" says why; nothing for a thumb is under 44 px or nearer than 8 px to the next; from 1100 px a computer gets keys on the buttons, larger type and open pages (`hud.desk`). `tools/review/ui.js` now measures all that in the page, at four sizes (390x844, 390x664, 844x390, 1280x720), and fails when something lies on something else, is cut, too small or too near; what is so on purpose stands in its list `MEANT` with the reason. Run it for every screen you touch. **Not done:** blackletter for calls and the guardian's name (one critic asked, `docs/style/interface.md` keeps it for places and the dead), the thing for sale turning as a model, a purchase that shows itself in motion.

### 10.2 The heroes (motion approved for all twenty)
**Motion: closed. The Paladin's was made afresh afterwards and approved in round 13: 10.2c.** Round 6 ([folder](critics/round6)): stance, walk, run, blows, hurts, falls, hands and all 720 gestures of the twenty heroes, 8 to 9 from all three critics. Round 7 ([folder](critics/round7)): the forty signs, first look and second look (`_1b`, `_2b`), 8 to 9, 40 of 40. The owner found what four rounds had missed, **broken wrists**; since then nine tests measure what an eye forgives (`wrists`, `hafts`, `elbows`, `inside`, `whips`, `faces`, `fallen`, `twins`, `motion`: section 6).
How it is built: one file a hero, `src/anim/own/<class>.js` (stance, walk, run, blows, hurts, falls, skills, `signs`); the hands and what they hold are solved after every pose in `rig.js` (order of the steps: [`ENGINE.md`](ENGINE.md)); how to work on one: [`briefs/animator.md`](briefs/animator.md), [`style/animation.md`](style/animation.md), [`style/posing.md`](style/posing.md).
**Left, all "should", none "must":** knees and back boots that hover a hand's breadth in a few lunges (Ranger, Totem Master); a crown instead of a face from above in the last third of some signs (Barbarian, Bard, Necromancer, Wizard); held poses that breathe too little to be seen from above; the second hand on a great sword leaves it for one to three pictures at the quickest moment; 20 of 1,170 movements bring a weapon within 17 cm of the head for .02 to .07 s (`faces.mjs`). The critics' lists stand in the files.
**Paint:** second pass over all twenty; round 5 ([artist](critics/round5/heroes_paint_artist.md), [technical lead](critics/round5/heroes_paint_techart.md)): 19 of 20 each; the Bard's brooch and the Monk's dust, for which one each was sent back, were cured and approved in round 12: **all twenty**. Before it round 4 ([artist](critics/round4/heroes_artist.md) 17 of 20, [technical lead](critics/round4/heroes_techart.md) 18 of 20). What each has now: [`briefs/painter_state.md`](briefs/painter_state.md).

### 10.2b How the heroes are posed: what was read, what came of it
At the owner's word ("go on the internet and research how to properly pose models in action RPGs ... then return and apply all that you've learned and write detailed notes"). The whole craft with every number, the table of the twenty poses and the list of sources with links is [`style/posing.md`](style/posing.md). Here is what somebody who goes on must know.

**What was read (26 December 2026):** the animators of Path of Exile on their own trade; Jonathan Cooper on the twelve principles in games; Valve's guide for the heroes of Dota 2; Riot on clarity; four papers from the university in Davis, California (Neff and others: expressive stance, lessons from the arts, errors of effort and weight, what hands say about a person); five workshop articles from 80 Level; one from Game Developer; six articles from an encyclopedia (contrapposto, the spiral figure, the twelve principles, Laban, fighting stances, biological motion). **Not seen: any video.** YouTube wants a sign-in from a machine like this one, for transcripts too. Two papers and two articles could not be reached; they are named at the end of `posing.md`.

**What it comes down to, in seven sentences:**
1. **Pose for the camera of the game, not for the eye.** From 51 degrees above, height is squashed to six tenths, legs hide under the trunk and a bowed head is hair. Everything that must be read goes sideways: hip out, weapon aside, one shoulder before the other.
2. **The weight is on one leg.** Hip up on that side, shoulder down on that side, the other leg free. 14 of our 20 stood at 50 to 56 % with level hips and that, more than any limb, was why they looked placed and not standing.
3. **One line from the foot to the head**, a C or an S. Then push it by a third.
4. **The black shape says who it is, where he looks and what he holds.** What is held stands beside the body, not in front of it.
5. **Nobody is still.** The weight rests, goes over, rests, comes back: 5 seconds for the restless, 12 for the still. Not a sway.
6. **One sentence for each hero, and an exception that is kept.** Only the Monk stands evenly; that is why he looks calm.
7. **A blow is three pictures**: wind-up shown, contact stretched, and the time after it, which is the one that is really seen.

**What was built:**
| What | Where | What to know |
|---|---|---|
| `poise` | the first line of `src/anim/own/<class>.js`, `poise()` in `kit.js` and `rig.js` | how a hero stands: two poses and the round between them. The lowest layer: a step or a blow takes it away, it comes back by itself. Trunk, head and feet are *added* to stance and recording, arms *replace* them |
| eyes up | `rig.js`, just before `solve` | a nose more than 22 degrees under the horizon is lifted by neck and head, up to 24 degrees. Not in `die`, `wake`, `pray`, `drink` |
| `poses.mjs` | `tools/tests` | measures weight, hips against shoulders, twist, bend, nose, and how much of what is held is seen beside the body from eight sides; ten seconds, no browser. `blows=1` the picture of each hit, `faces=1` who shows only hair after a blow, `try="{...}"` a pose without writing it |
| `feet.mjs` | `tools/tests` | a minute of every hero standing: do soles on the floor slide, sink or float, how often do the hips bob, does the foot of a staff wander. Built because the animator among the critics measured what no picture had shown |
| `home.mjs` | `tools/tests` | the way home after every blow and sign: does staff, blade or hand snap into the stand? Six seconds; with `all=1` every movement of all twenty, skills too, both hands: fifteen seconds. No picture shows it, `bench.mjs` holds the last one. It found 62 of 1,148 movements over the limit (the worst 62 m/s), 14 are left, the worst 18 |
| `soft` in a hero's file | `src/anim/own/<class>.js`, `rig.js` | no deed of his gives the body back to the stand faster than this many seconds. Not for the Witch: her crook would drag |
| a shield takes the nearest way round | `nearest()` in `rig.js` | an angle can be written in two ways and any number of turns apart; mixed as plain numbers a shield turned a somersault after every hit from the left |
| words with something laid on top | `{ word, keys, dur, late }` in `skills` of a hero's file, `gestures.js` | the recording stays, the way home is written by hand (the Death Knight's Defile) |
| `webs.mjs calm=1`, `snip=1`; `snips.json` | `tools/tests`, `assets/models` | the scraps that tie a sleeve or a hand to a hip, on 17 of the 181 suits, are named in the list and left out by the loader. No model file was changed. Read FORGE.md before adding to it: the first, wider rule tore holes |
| `signs_live.js` | `tools/review` | signature and great stroke of a hero in the game itself, on a phone held upright, three moments each: does the body act what the scene shows? |
| a staff stays where it is set down; a heel can be lifted; the stand comes back softly | `arms.js` (`S.pin`), fourth and fifth argument of `poise()` | see ENGINE.md |
| `rows=calm` | `tools/review/bench.mjs` | one round of standing in eight pictures: from the front, from the game's camera, as a black shape |

**What changed on the heroes:** the table of the twenty stands in `posing.md`. Before, 14 of 20 failed the first measure; now `poses.mjs` finds nothing. Four noses came up by 7 to 28 degrees (Barbarian, Death Knight, Wizard, Boomerang Knight), the Gunner's second pistol, the Slime Lord's mace, the Rogue's second dagger, the Vampire's cup and the Bard's lute came out from in front of the body, the Paladin looks up after his first blow. And when a hero goes over from one recorded way of standing to the next, the feet take a step each instead of sliding across (`rig.js`, `under`): the Death Knight slid two metres in a minute, now 20 cm.

**How to go on from here, if you pose anything:** write the sentence, try numbers with `try=`, write the line, measure, `judge.js <dir> <hero> rows=stand,cam z=1.5`, look at the smallest picture first and at both hands enlarged last.
**The mistakes that cost time:** (1) a layer that *replaced* spine and head wiped out the posture the recording gave (the Paladin's nose went from 4 to 16 degrees down): add, do not replace; (2) the signs: the left leg is loaded with root x +, hips roll +, chest roll *minus*; (3) the first measure of "seen" counted only corners, a blade has hardly any, and good poses looked bad: count faces; (4) a sheet from the front hides what the game shows from the side: look at all four; (5) **several recordings to stand in were thought to be variety; they were skating boots**, 14 to 31 cm a second in five heroes: one recording, and the variety comes from `poise`; (6) `gait.breath` was taken for seconds, it is a speed: the Monk breathed 50 times a minute; (7) **a fault was measured away instead of looked away**: the cloth cut made the number for torn cloth ten times smaller and tore a black hole into a coat; I had looked at it from in front only. A cure is looked at from all four sides, like the thing itself; (8) the new stand lay far from where the blows ended, and the arms were snatched into it in five frames; every sheet stopped just before (`home.mjs`); (9) all eyes were on the wrists, and the pistol was upside down: look at what the hand *holds* as hard as at the hand (the table "What a hand holds" in `posing.md`).
**What the critics said:** round 8 (`critics/round8/`): approved with a list; what no number had told us was in what the hands held. Round 9, first showing (`critics/round9/`): the Totem Master turned down for a torn coat, the Monk for a staff snatched home. Second showing: **all twenty stands and the five moves approved by all three, 8 to 8.5.** Done after that, on the animator's list, and seen only by its author: `soft`, `nearest()`, the ways home of Defile, Dragonfall, Dragon Strike and Nine-Dragon Gale. The main branch brought the heroes' second pass of paint while the critics sat: they judged the stands on the bodies before it; on the new ones they were measured again and looked at by the author alone.

**Left, in the order I would take it:**
1. Boots that slide with the sole down inside older deeds, up to 130 cm. Worth a round of its own; `feet.mjs` measures standing only.
2. Fourteen movements still go home a little too fast: `home.mjs all=1` names them (hurt3 of the Lancer and Dragon Wings lead; the Paladin's went with his old motion).
3. Hands that miss the handle by 3 to 8 cm: Vampire's rapier, Dragon Knight's shield bar, Monk's book.
4. The Bard's pegs lie on his sleeve and his right elbow is high; the Witch's crow sits close to her chin; the idol and the skull show the camera their tops; the Totem Master's right fist sits in the chin of the lowest mask (6 cm down the pole cures it).
5. Walking and running have no such pose of their own; foes have none at all; the stands were measured with the first weapon of each class, not with all of them.
6. `feet.mjs` does not see one single boot in the air and knows three points of a sole, not the boot.

### 10.2c The Paladin made afresh, and the nineteen after him
**At the owner's word** (`STYLE_DIRECTIVE.md`, section 1): all of him out of one pack of sword and shield, fitted to his body, his rig changed where it had to be; before and after in a viewer; critics until they approve; notes for the others. The notes, the table of what round 10 asked and what became of it, the tests and the recipe for the next hero are in [`briefs/paladin_state.md`](briefs/paladin_state.md).
**Where it stands:** set, skeleton, skin and all deeds are new, eight of them from free recordings through Rokoko. Rounds [10](critics/round10) (7, 7, 7.5), [11](critics/round11) (7.5 three times), [12](critics/round12) (7.5, 7.5, 8), **[13](critics/round13): 8, 8, 8, three times APPROVE, no must.**
**Tested, 27 December 2026, on the man the critics saw:** `forearm` 0 of 89, `door` 0 of 89, `landed` 0 of 67, `glide` 0 of 23 and 0 of 66 with skills, `home all=1` 0 of 79, `inside` 0 of 91, `twins` 0 of 2116, `wrists all=1` 0 of 1254, `elbows` 0 of 83, `hafts` 0 of 132, `fallen` 0, `motion` no turn over 60 degrees, `feet`, `poses`, `looks`, `armoury`, `unique --all` without a fault. `stowed`: 3 of 109, section 11.
**Next, in this order:**
1. What round 13 would still like (list in the state paper), the knee in the shield and the hidden head of the dead man first. `node tools/review/compare.mjs` shows before and after.
2. The next hero. Lancer and Dragon Knight have most to gain: their weapons go through their own shields (section 11). For each the owner has to upload the recordings that are to be used.

### 10.3 The train, the Iron Express
Can be walked and fought through; state, traps and next steps in [`briefs/train_state.md`](briefs/train_state.md) (written by its builder), the wish list in [`briefs/train.md`](briefs/train.md). **The siege, Thornwick Motte:** can be played from the bell to the dawn, on auto-play and by hand, and stands on the road between the Catacombs and the Necropolis. State, files, numbers, faults and wish list in [`briefs/siege_state.md`](briefs/siege_state.md), the brief in [`briefs/siege.md`](briefs/siege.md); `night.js` plays a night through, `siege.mjs` tests the layout. No credits spent of 110; no critic has seen it. **The airship, the Sky Lanes:** can be flown from tower to tower, on auto-play and by hand; state in [`briefs/airship_state.md`](briefs/airship_state.md), brief in [`briefs/airship.md`](briefs/airship.md); no critic has seen it. Then the climb, the great hunt and the sister trains: write the brief first. First game: `docs/AIRSHIP_3D.md`, `SKY_BATTLE.md`, `ENDLESS_SIEGE.md`, `SHEER_DROPS.md`, `SERPENTINE_TOWER.md`, `GREAT_HUNT.md` in the `velscour` repository; where each lives now: `src/data/legacy.js`.

### 10.4 Foes and beasts
All have skeletons, recorded or written motion, two attacks and two deaths of their own. **Round 1 on the first 22** (Temple, Gallows Road, Weeping Orchard; [artist](critics/foes/round1_artist.md) 2 of 22, [technical lead](critics/foes/round1_techart.md) 6, [animator](critics/foes/round1_animator.md) 0). The worst fault of all three lists was ours, not the sculptor's: the far levels were torn (crowns to stumps, hair to shards, on a phone up to 29% of the skin gone). **Cured for 133 models** with `resheet.py` (still over 2% at the phone's level: Turret 4.4, Wicker Porter 2.5, Inward Crown 2.3, Bell Acolyte 2.2, and 26 things, worst the flowers with 16); the 22 are to be judged again on new sheets. What stays open from round 1: blood as soft clouds, camouflage in the orchard, no face from above. **The paint of the ten of the first land is done** (`foepaint.py`, 27 December, no critic yet), that of the other twelve is next ([`briefs/foes_paint.md`](briefs/foes_paint.md)); **Motion: gone over for all 81 upright foes** (`src/anim/own_foes.js`, one block a foe): closed fists with the weapon in the palm, a hurt from each side and a rise of their own, blows that land on the victim, faces that look up and at him, chests that go where the feet go. The last retakes of the Briar Knight and the Cinder Widow were not looked at. No critic has seen any of it; the table is in [`briefs/foes_motion.md`](briefs/foes_motion.md). Then the other 57 (sittings three to five). Then suits (180, never judged), pets and servants, weapons round 2 (17 of 188 passed the first), props and walls, spells.

### 10.5 The engine
Down from 1,139 to about 270 thousand triangles and from 188 to about 120 draws in a fight at `mid`; the game starts after 41 MB; way finding three times as fast; only what is seen is drawn. Textures went from 215 to 172 MB on `low` and `mid` (creases of things and all ORM pictures at half size, `cap` in `core/glb.js`); `sw.js` keeps what was fetched, so a later visit fetches 5 MB instead of 38 and starts without a network too (`shelf.js`); Settings has a 30-pictures-a-second choice for the battery; panels no longer draw the world behind them. **Open, worth most first:** GPU-compressed textures (KTX2/Basis with the transcoder vendored: a quarter of the memory, but every sheet must be packed again); ground textures at 512 for phones; steps that still take 60 to 100 ms now and then on a busy machine (`spike.js` names them: a kill with gore, a streak, the collector); fewer shader programs (45); lower limits in `perf.js` so that it fails when somebody makes it worse. **Nobody has measured it on a real phone**: ask the owner how it runs on theirs, and for the frame rate if they can see one.

### 10.6 The Vigil, second batch
**27 December: things that break** (crates, jars, statues: a finger breaks them, the loot flies into the bag) are the newest thing for the hands; state in [`briefs/smash_state.md`](briefs/smash_state.md).
**Done:** the Unseen Hand (`src/live/hand.js`) and the Bookmaker (`src/live/wager.js`), see SYSTEMS.md. Looked at on a phone held upright only. **Designed, not written:**
- **A talking severed head on the belt** (`heads.js`): comments, warns, lies.
- A line for each guardian's place instead of "The roof is quiet" everywhere (`places.js`).
- Further: ultimates drawn with a finger, bargains with seven dead gods, dying words, woodcut photographs, a chalice, a gallery of dead gods, taps that goad or mark, a hero who learns from how the player plays, shards for the open wounds of the tree.

### 10.7 Numbers, fights, builds
Hold from level 1 to 100 on paper and in `fight.js`. **The Infernal Forge used to kill whoever fights from afar** (a level 11 Ranger died 56 times and never finished). After taking turns, true shapes for dodging, breath between fights and the Grudge: Ranger 0, Wizard 1, Necromancer 0, Gunner 1, Totem Master 1, Arcane Sorcerer 4 at level 11 in about 230 seconds, all of these below the Forge's own level. **At its true level (45) the Arcane Sorcerer went through the whole area and its guardian with 2 deaths.** Whole areas to the end for all twenty classes (`bal.sh`) are due again. Goal for guardians: 60 to 110 seconds for every class, any Night; Nights 3 to 20 have not been watched. The 80 builds have had one critique; another round is due, by somebody who plays them.

### 10.8 Sound
Every skill has its own phrase, every land its own song, every foe a voice. **Nobody has ever heard any of it**: a cloud machine has no ears. Ask the owner what is too loud, too much or missing.

### 10.9 Content
**Thornwood Barrow** is new and can be played to the end; its open points (critics, pictures of every deed, triangles, a guardian who falls too soon) are in [`briefs/lands_state.md`](briefs/lands_state.md), together with those of the **Forsaken Wilds** (new as well, played to the end; critics are missing there too) and what stands in **Crowfield**, the first place that is a folder of its own and was made in Blender. Four-legged foes exist now (`tools/borrow/wildfoes.py`, `src/anim/wilds.js`): a new one is a recipe and a line. 221 places of the map are not built; the next ones follow the road of `world.js` (areas marked `*` first).

## 11. The list of known faults

**Heroes:** what is left of their motion stands in 10.2, what is left of the Paladin's in [`briefs/paladin_state.md`](briefs/paladin_state.md).
**A weapon goes through the own shield** (`door.mjs`, not cured). Lancer, 3 of 70 deeds: Shield Slam .27 s, Shield Throw .10, Ironclad Juggernaut .08. Dragon Knight, 5 of 72: Dragonflight Swarm .27, Dragon Leap .20, Dragon Wings .17, Magma Geyser .13, Ironclad Wyrmform .07. The cure: `node tools/motion/ward.mjs <class>`, then `ward: true` and `warded()` in the hero's file (`paladin.js` shows how), then look: a shield that swings wide is not in every hero's nature.
**Arm and knee go through the own shield**, Dragon Knight, arm in 22 of 73 deeds, leg in 7; the Dragoon, arm in 40 of 71, leg in 13; the Lancer, leg in 2 (`forearm.mjs`); the Paladin 0 of 89, both. The cure is `straps` in the hero's file (`paladin.js` shows how), then `ward.mjs`.
**Legs too far apart**: all but the Paladin walk and run on rails, 36 to 65 cm between the ankles where a man has 12 to 32, and eleven stand too wide, the Lancer and the Barbarian worst (`stance.mjs`). The cure is `moves.track`.
**The shield on the back**, 3 of 109 ways of being dressed (`stowed.mjs`): the whole Ossuarian suit with the Worldend shield 14.8 cm off the back, one mixed suit with the Pilgrim's shield 23.1 cm off, one with the Starpall shield 3.2 cm in him.
**The Paladin's skin:** small things, all in [`briefs/paladin_state.md`](briefs/paladin_state.md), "Still not fine, of the skin": Cathedral's sleeve is stiff with the arm up, two rags float between the Ossuarian's legs in the run. Candlemartyr and Ossuarian have more triangles than a suit may have (28,915 and 26,078).
**Doubles the sharper test found** (`twins.mjs` now takes in every form of a skill, the plain blows, the common deeds and both signs, limit 14 cm; it fails on a finding): 22 pairs in 11 heroes. The eight a player can really see: Ranger, first blow = Starlight Arrow b; Necromancer, first blow = Plague Spear, first blow = Unholy Command, Unholy Command = Plague Spear; Totem Master, Rebirth = Weeping Sky, Spirit Shield = Weeping Sky; Bard, Amplifier Pylon = Bright Note; Lancer, second blow = Shield Slam. The other fourteen hold a common deed that no skill plays. The Paladin has none. The test does not compare heroes with each other and does not see how a shield or a book is turned.

**Weapons through their own man** (`inside.mjs`, now with getting up, going back and to the sides): Dragoon, lance through the thigh going back (.13 s) and to the left (.10 s), Wind Step through the trunk (.07 s); Totem Master, pole through the thigh running (.07 s). **Through his own shield**, besides those above: the Dragoon, 4 of 71 (Triune Spearfall .47 s); `door.mjs` leaves him out unless he is named.
**Things that break:** one of five tapped things in the test's picture did not break at once (most likely hidden behind another); a piece may rock for up to nine seconds; in the town, train, siege and ship a few things stand on others that were not meant as a stack (`strewn.mjs`).
**Homunculus:** the hood of the hearth hides him from the game's camera at the axe; his kit of tools has 16.5 thousand triangles where a prop may have 9 (`h_smith_kit`).
**The first second in the Hollow:** the hero stands half hidden behind a roof until the camera has settled.
**Paint:** the Gunner's left muzzle is pale from straight in front and plain grey shows under the coat at the hip; a few dark flakes between the Lancer's thighs from behind; one fold of the Bard's cloak lights up red; the Death Knight is among the darkest.
**Effects: the signs (signature and great stroke).** The seven that looked like another skill have scenes of their own and Gungnir's Fall has its broken pieces; a sign that LOOKS like another, or asks for a shape, a yarn or a matter nobody made, fails in `unique.mjs --all` again. All forty have a movement of their own as well (`signs` in `src/anim/own/<class>.js`), so nothing is owed any more. (Correction of 26 December, night: for some hours it was owed after all. When seven scenes were replaced, four bodies went on acting the old ones, the Rogue twice, the Totem Master, the Vampire; they have been written anew to fit chair and razor, mousetrap, cedar and candles. Seen in the game: the cedar stands before the Totem Master and the bait before the Rogue, so that much of what they do is hidden; whoever works on the effects sets both scenes a step further off. **Whoever changes a scene in `src/skills/<class>.js` looks at `signs` in `src/anim/own/<class>.js` in the same piece of work.**) Weak in the new scenes: in a tight crowd the five tombs of Charge of the Order run into one another and one sees knights, candles and furrows rather than tombs; the cedar of Totemic Cataclysm is taller than a phone picture held upright when the crowd stands far off; the boards of Night's Verdict cover what lies on the floor for two seconds (foes' warnings are lifted over them, `keepSeen`). Ranger, Necromancer and Dragoon: the straw of Storm of Shafts looks a little like cloth; in a crowd the Dragoon's Heaven's Rain comes again almost at once and its white trails pile up; the fire of Skyfall Dive covers him for about .3 s. Also: big flat orange crescents near the camera in a few Paladin skills; Inferno Beam's puffs; Dancing Rune Weapon and Dark Runeweapon use the same blade model; `seal()` is written four times in four books; the ring of auras and totems is shared by several classes; `cast.js` does not call `land` for walls; eleven shapes of Slime Lord and Wizard have more than 500 triangles.
**Places:** the `mud` floor is smooth (roughness .40) and turns to foil under a strong moon: use `dirt`, or paint it duller; hard-edged polygons near the necropolis statues; the forge's orange cracks end in nothing here and there; the gatehouse of Herrington Hollow is ragged where it is cut open; few props are used twice in town.
**The siege:** the rider's steed is a stag in a dead coat; much of the fight is seen through the grille. The rest in `briefs/siege_state.md`.
**Foes:** the slime jar's inside; the bear's paw sinks at death; deer do not graze; the Wicker Porter's steps slide 8 cm a second; the Black Tongue's tongue has no bones; the Inward Crown (.45 m a second), the Thorn Hound and the Snow Blind slide in the run on all fours; 15 foes roll an upper arm more than 60 degrees in one picture (`motion.mjs`); the Lintel God is hazy; the Thorn Midwife's red leaves are too bright; the rat is too cute.
**Crowfield:** single joints still turn by a little more than 60 degrees in a sixtieth: `sheaf_binder` (`hurt`), `gleaner` (`atk`), `straw_groom` (`swath`, `atk2`); the bride's bunch of sickles stands up a hand over the floor when she is dead; the corn on the Gleaner's back does too in `dieF`; the fire in the Straw Hound's belly has no bone and does not go out when he dies; the nurse's chicks and the crow coat's wings have none either; `motion.mjs` calls the bride's glide a slide (her feet are under the skirt). Blood on the ground still ends in round strokes in places (`SPLAT`, all lands). Phones at `low` hold 174 MB of pictures there, 4 more than the order; Forsaken Wilds and Weeping Orchard are over it too.
**Drownmill:** Mud Eel, Stoneneck, the Miller, the rooms indoors and the flour over the figures wait for a cure; causes and numbers in [`briefs/drownmill_state.md`](briefs/drownmill_state.md), section 5. `skins.py` calls `mill_sackman` a failure because he has one arm.
**Hanging Ossuary:** the critics have seen it once and seven of eleven points are open; bodies, causes and numbers in [`briefs/lands_state.md`](briefs/lands_state.md), section 4.
**Suits:** loose strips when running on Reef King, Black Sun, Borrowed Hands. The scraps between sleeve and hip are gone (`snips.json`). What still tears while standing, worst first (`webs.mjs only=<hero>_ calm=1`, square centimetres): Night Vigil 3100, Furnace Heart 2900, Plague Bell 2700, Hoard 2100, Moth Queen 1800, Silk Widow 1700, Rib Vault 1500: stiff strips of cape and skirt that hang on two bones at once, and Night Vigil has loose tassels in the air at the hem. They want `part.sh` from their uncut models, or `mend.py`; no first suit is among them. **The Totem Master's first suit:** the inside of the feather coat was never painted: with the left arm up a black strip of 5 by 20 cm shows under it from behind and a smaller one from in front; and between right sleeve and hip hangs a smooth grey sheet, 25 cm wide, seen from his right. Paint the inside with its own feathers at a third of their brightness, give the sheet to spine and hips; do not cut it, that was tried.
**Weight (`paint.py`, all 810 models):** 41 have more triangles in their finest version than their guide allows: 30-odd suits with 26 to 28.5 thousand instead of 26 (which: run it), `flayed_watchman` 22.9 instead of 21, `t_wall_hedge` 16.3 instead of 11, `x_boiler` 25.7 and `x_furnace_face` 14 instead of 9, three shields just over 8. Phones draw the second version, so this costs loading, not frames. Another 147 stand at the edge of what is usual for their kind in colour or brightness.
**Text:** the generator field of some GLBs says "Velscour II": put it right when a file is packed again.
**Title:** all three critics approve it (`critics/title/round5/`). Done after their vote and seen only by its author: the upper arms go down longer and at a slant, the lip of blood follows the skin when they are drawn down, rags and runs end in a point, the sinews lie aslant, the arms answer the tap. Still open from their lists: both thumbs stand beside the iron like beans, the two pale fingers of the right hand are straight and faceted, a few black dots of shadow on the ring above the right hand, stair steps in the pool's reflection, a violet flake on some crowns, dark bands over the heart's vessels, flat maroon bars on L, S and C, the right hook ends blunt on the meat. With no graphics card a picture of it costs about 15% more than with the old arms (phone upright, one after the other on the same machine: 530 ms against 460); nobody has measured it on a real phone.

## 12. What is not in the repository

| | Where it was | How to get it back |
|---|---|---|
| Meshy's raw models (8 GB) | the first machine | `meshy.py fetch <names>`, free, with the owner's Meshy account. Tried on 25 December 2026: the files are the same to the byte. Meshy may not keep them for ever: **fetch what you need before you need it** |
| Suits before `part.sh` cut them | the first machine | `fetch`, then `intake.py`; for kitbashed suits `armourer.py` |
| Mixamo recordings (16 packs) | uploaded by the owner | not needed for what is there: the motion is in `assets/motion`. **Needed again for every hero who is made afresh**: the owner downloads packs from Mixamo and uploads them; `motion/read.py`, `fit.py`, `pack.py`. Never into the repository |
| Free recordings (Mesh2Motion, CC0; 250 clips) and what was fitted from them with Rokoko | `Rigging Animation Library/Mesh2Motion (CC0)` on the owner's machine | free from mesh2motion.org; what the game uses is in `assets/motion/rokoko.bin`. Bringing over another: `tools/motion/rokoko.py` in Blender with the Rokoko add-on (signed in by the owner), then `pack.py` |
| What the Paladin's skeleton was built with: the mannequin (`UAL1_Standard.glb` of the Universal Animation Library), `joints.json`, the posed mannequin (`.npz`) | the machine it was done on | the mannequin from its maker; the untouched suits from git (`git show 1093887:assets/models/<model>.glb`); the rest by the recipe in [`briefs/paladin_state.md`](briefs/paladin_state.md) |
| Critics' sheets | thrown away | `judge.js` makes them in minutes, and the old ones are out of date |
| The first game and its sisters | GitHub | `tools/setup.sh` |

## 13. Traps

- **Measure before you turn everything.** 697 models "had their normal maps upside down". Measured patch by patch, 494 were right and 206 were not. The tool knows; do not flip by hand.
- **`part.sh` once, `touch.py` from the raw sheet.** Never cut a body twice. Without the raw sheet `touch.py` takes the painted one, and then must not run twice.
- **`env.sh` in the same command** as the Python that needs it, or it quietly uses other folders.
- **A shader may hold sixteen pictures and not one more.** Every floor already uses fourteen, so a land that paints its own (`kit.ground`) may add two. With one too many the whole floor is black on a real card, and a machine that draws with the processor never says so.
- **The system's `python3` has no scipy.** Use `/opt/bl/venv/bin/python`.
- **A create at Meshy that ends without an answer is not sent again.** `ledger.json` marks it `unknown`: find out first.
- **Two materials with the same `key` share a shader.** The second one looks like the first and nobody knows why.
- **`G.build` may be gone in the middle of a loop** when a script steps the game across the end of an area: check it.
- **Fixed waiting times in tests lie** on a busy machine: wait for `window.READY` and for `APP.G.live`.
- **`* { transition-duration }` in a test page** makes *every* property move, and hidden things linger in the picture. Use `transition: none`.
- **`border-image` is painted over nothing with `z-index: -1` in the same element**: what the frame should cover goes inside, the frame on `::after`.
- **A `position: absolute` child with a `z-index`** climbs over the panel if its parent makes no layer of its own.
- **Phones ask for pictures at three to a point**: check small text and thin lines at `dpr=3` at least once.
- **Things made one by one look good; side by side they do not.** Line-up, always.
- **A critic who is told what was meant sees what was meant.** Pictures only.
- **Do not run several heavy things and then believe the clock.** `spike.js` and `perf.js` on a quiet machine.
- **Some recordings go backwards** (`sword/run2`, `sword/walk2`), `dead/walk` limps on the spot, `plain/crouched-sneaking-left` and `-right` are swapped. `motion.mjs` shows it as sliding.
- **`keys` must stand in the order of time.** The rig sorts nothing, and `unique.mjs` compares them in the order of the file: 54 false alarms once.
- **`node --check` does not see a wrong import.** `tools/tests/syntax.mjs` does.
- **Poses worked out while a file loads cost the start of the game**: twenty heroes took 382 ms. `late()` in `own/kit.js` works them out when the clip is first played.
- **Nobody looked at the hands.** Four rounds of critics approved heroes whose fists stood at 90 degrees to their arms; at the game's distance it reads as "something is off" and no more. `bench.mjs rows=hands` and enlarge it, every time. A fault that lasts a moment: `bench.mjs … rows=deeds skills=Massacre from=.73 to=.83 n=7`, picture by picture.
- **A straight wrist is not yet a grip.** After the wrists were cured the shaft still stood 2 to 5 cm beside the fist on half the heroes, since the fingers were folded flat into the palm and the "middle of the haft" was the middle of haft and ribbons. `hafts.mjs` cuts through hand and haft and measures the gap; `bench.mjs rows=fists` shows it.
- **The floor held the neck, not the skull.** Twelve of twenty heroes died with the head in the earth; critics wrote "the face is hidden" for three rounds. A rule that says "nothing sinks" must measure the outside of a part, not its joint (`fallen.mjs`).
- **A hand can be right and the elbow a thread.** Wrists that were cured by turning the forearm pushed the fault up to the elbow, where cloth hides it from numbers but not from two critics. Look at both elbows as large as at the hands.
- **A test that says 0 at once is not yet believed.** `inside.mjs` found nothing in 1,200 movements while two critics saw a staff in the Monk's belly: the clean end of the haft wiped out the count of the other. Try a new test on a fault you can see.
- **A limit for each joint is not a limit for the arm**: shoulder, elbow and wrist add up. `whip()` in `rig.js` holds the hand as a whole.
- **A comment in the middle of a long line eats the rest of it.** `//` belongs at the very end: once the whole aim of the siege's camera was switched off that way, and nothing threw.
- **What is random for a whole stone must not be rolled for each of its corners**, or it flies apart into splinters.
- **Helpers edit the same tree.** `git diff` before a shared file, never reformat, never `git checkout` a file you did not change.
- **A model is good in Blender and torn in the game?** Look at the level the game draws (`extras.lods[1]` and `[2]`), not at the finest. The review sheets used to take a warmed body out of the pool, whatever level they asked for; `Wardrobe.take` now hands out the level it is asked for.
- **A class that says how something stands (`go`, `on`, `cool`) never stands alone in a screen's style sheet.** The new hall had `.go { grid-area: go }`; the skill buttons wear `go` for a moment at every cast, and all that had been cast lay on top of each other in the corner. No test of the hall, the bag or the town could see it; `ui.js only=fight` did, a day later. After any change of css run `ui.js` for **every** screen, the fight first. `style.mjs` catches this one now.
- **"0 wrong" can mean "nothing was there".** `ui.js` took its picture of the hall before the hall had come and praised an empty street; it waits now. Open the pictures, always, also when the number is 0. (The player saw that empty street, too: the title now stays until the hall stands.)
- **Whoever is new and taller falls out of an old picture.** Homunculus traded without a head on an upright phone; the camera now holds the crown of whoever trades (`App.camera`; `tools/review/keepers.js` shows all eleven).
- **After a merge, look for what is gone.** A clean-up by pattern took `#hall` out of a rule it shared, and the hall lay under the picture: compare the merged file with both sides (`git diff <side> HEAD -- css`), not only the pieces in conflict (`tools/settle.py --show`).
- **Two big ones with a corner between them**: a sight line from middle to middle can be shut while they touch. Whoever touches sees (`unit.js`, `hero.js`). A new foe with a radius over 1 goes through `guardian.js`.
- **Helpers stop all at once** when the account's limit is reached, without a word. Commits every hour, a state file from the first day.
- **`gait.carry` wants pairs.** `carry: { R: 7 }` instead of `[7, 9]` gives NaN, and the head vanishes.
- **The regions of a body are painted, not measured**: the backs of the Paladin's calves were called "torso" and hung on the pelvis like sails. Believe the weights a model came with.
- **Never build a skin on top of a built one.** `rerig.py skin` takes the untouched models (`from=`); `rerig.py fit` reads `assets/models` and would move joints that have been moved: run it once and keep `joints.json`.
- **The way out is older than the deed.** `<class>_ward.js` is worked out for the deeds as they were; after any change run `ward.mjs`, or the shield opens for a blow that no longer comes.
- **A set of recordings has a name of small letters only** (`motion.js`, `setsOf`): `dragon_knight/walk` is not seen, and the set is never fetched.
- **`acting.mjs` measures all twenty** unless it is told `only=<class>`; the bare name, which most other tests take, it does not hear. `motion.mjs` too.
- **Judge the raw file first.** `meshy.py fetch <name>` is free: what we bought is often better than what we show.

## 14. What was on the table

Kept up to date with each merge; the last entry is the newest.

- **25 December 2026, evening.** Pull request 7 merged (zoom, one-pixel outlines, walls everywhere, a lighter engine, Herrington Hollow, relief the right way up). After it: the interface (10.1), the painter's pass over the heroes (10.2) and the train (10.3) were being worked on side by side. What of them is finished is merged with this page or right after it; `git log` tells which.
- **26 December 2026.** Merged: the new interface, fifteen repainted heroes, the Iron Express from end to end, the shelf (`sw.js`). Being worked on: the last five heroes' paint and the gunner (`briefs/painter_state.md`), the animator's open points of round 3 (`briefs/animator_state.md`).
- **26 December 2026, later.** Pull request 10: all twenty heroes repainted, the animator's list, auto-play that stays alive from afar, the Unseen Hand and the Bookmaker, briefs for the siege and the airship. Next on the table: round 4 of the critics on the heroes, the siege, the airship.
- **26 December 2026, last.** Pull request 11, at the owner's word "finish up what you're working on, push PR and merge, then write one final handoff prompt for the other account to pickup, then pause": the style guides of all crafts (`docs/style`), reference pictures (`docs/look`), `DECISIONS.md`, skills and critics that load by themselves (`.claude`), `paint.py`, `style.mjs`, the siege's design and layout, Thornwood Barrow, the twelfth place. **Nothing is running.** Go on with 10.0.
- **26 December 2026, taken over.** At the owner's word: **the six-pointed star is out**, everywhere it was drawn (the common mark `M.circle`, the sanctum floor, one skill each of Paladin, Dragoon and Totem Master, one painted icon of the Wizard), and the **Nailed Eye** is in its place; `style.mjs` fails if it comes back. Suits, props and foes have been looked at only as small pictures so far.
- **26 December 2026, the signs.** Ranger (The Stoop, Storm of Shafts), Necromancer (Danse Macabre, Grave Eruption) and Dragoon (Heaven's Rain, Skyfall Dive) have scenes, gestures (`clip`) and sounds of their own in their books; `unique.mjs` and `looks.js` play and check the signs of all twenty classes. Next on this table: three critics on `look/great_strokes.jpg`.
- **26 December 2026, the signs, second part.** The seven that looked like another skill: the Death Knight mows a graveyard (Runic Obliteration), the Rogue has a barber's chair (Deathmark) and a mousetrap as big as the room (Night's Verdict), the Lancer's order rides its own tombs (Charge of the Order), the thunder splits a cedar full of faces (Totemic Cataclysm), a congregation of red wax burns from the neck (Red Mass), the rings of the great armillary shut flat (Astral Collapse). Names, numbers and times of the blows are as they were. The body in all forty belongs to the animation session.
- **26 December 2026, whole foes.** Critics' round 1 on 22 foes; 133 models drawn whole again (`resheet.py`), guardians always at their finest level, no shine on the inside of rags. All twenty heroes have three approvals for their motion. Being worked on: siege, Forsaken Wilds, signs, interface, paint of suits.
- **27 December 2026, the paper doll.** At the owner's word: the bag is built anew round the living hero (things are tried on as they are touched, one list with the differences, gems, all numbers), the hall of heroes has the logo in a place of its own and all twenty faces in sight, both stand in the chamber; six ways between the panels; **a new hero begins in Herrington Hollow**, where three people see them off (`greenhorn` in `trade.js`, 35 seconds on auto). What was read first and why it is so: `style/interface.md`, "The hero, looked at". No critic has seen any of it yet. Being worked on by helpers: things that break, Homunculus from Bellmourn with his smithy, the other panels beside the new bar.
- **26 December 2026, the title.** At the owner's word: the old arms are out, blood drips from the letters into the pool (`src/ui/bleed.js`), and there are new arms with a task: two flayed ones that haul the ring of thorns down, one with a broken shackle. Three rounds of critics, approved by all three. The hall wears a picture of it without arms (`tools/ui/logo.sh`).
- **26 December 2026, the siege.** Thornwick Motte can be played: castle, army, eight assaults, thirteen of the Unburied Company, the Split-Plate Marshal, the dawn; a stop on the road after the Catacombs. Next there: the critics, ears, a real phone, the wish list.
- **26 December 2026, the moor.** The Forsaken Wilds stand on `work/wilds` (14th place; first four-legged foes, the howl, Old Tuskfather): auto-play walks them to the end, **no critic has seen the seven bodies**, nobody has heard the sounds. What stands and what is open: `briefs/lands_state.md`, section 2. Next: Crowfield, section 3 there.
- **26 December 2026, the heroes move.** Seven rounds of critics on motion, poses and hands: all twenty heroes and their forty signs are approved by all three. Clips are written one file a hero (`own/`), wrists, elbows, grips and what is held are solved every picture, nine new tests. The foes' motion is the next work of this kind: [`briefs/foes_motion.md`](briefs/foes_motion.md).
- **26 December 2026, night.** Pull request 18: stiff things on the first 22 foes no longer stretch, the Wicker Porter has shoulders, folds that looked at their own back are lit from the right side; round 2 of the artist and the technical lead on record; the brief for the foes' paint; what Tripo can and cannot do from here. Correction to pull request 16: "the inside of a rag no longer shines blue-white" was only partly true; most of those patches are front faces **painted as metal** and go to the painter.
- **26 December 2026, the interface after round 1.** Every [must] of the three critics that is code, layout, words or colour is cured (10.1), except the colour of the flayed god's flesh, which is part of his picture; the check in `ui.js` is new; round 2 is due.
- **26 December 2026, after midnight.** The Sky Lanes merged (a flight of five minutes, nine acts, three tales; nine classes moored without an error), the twenty heroes and 17 weapons after their second pass of paint, six foes of the second sitting with what they carry set right. Being worked on: the Forsaken Wilds to their end, the foes' motion, round 2 of the critics on the interface. Next on the table: critics' round 5 on the heroes' paint, the rest of the second sitting's list.
- **27 December 2026, the foes move.** All 81 upright foes have movements of their own over the common recordings: fists, hurts, rises, aims, gazes; the first 22 follow the animator's round 1 word by word, the next 20 the artist's and the technical lead's. Next on this table: round 3 of the animator on the 22, round 2 on the twenty.
- **27 December 2026, morning.** Twelve foes mended in the sculpt (`mend.py`), the interface after round 1 merged, round 2 of the critics on it and round 5 on the heroes' paint on record. Known and left: the Spine Lancer's cape folds into hard dark facets when he bends for his blow (as before; the cape's bones, not the cloth), Mortheus' blade passes before his face in `scythes`, the Bone Matron's bone arms stay up when she lies dead. Being worked on: Forsaken Wilds, the interface after round 2, the paint of the foes, the motion of the other 39.
- **27 December 2026.** The heroes' stands: half a dozen things and more were read on how figures are posed in games of this kind (10.2b, the craft in `style/posing.md`), all twenty stand anew, four big moves act the scene that is there, and nothing snaps home after a blow. Rounds 8 and 9 of the critics: all twenty approved by all three. Next for whoever poses: the list at the end of 10.2b.
- **27 December 2026, the interface after round 2.** Every [must] of the round but the bag's (10.1) cured, pictures of stagger, broken and a settled row added for the critics; the bag and the hall go to a rebuild of their own (paper doll, start in the Hollow). Next: round 3.
- **27 December 2026, the title's arms.** At the owner's word ("use the arm models from one of the player models", "make sure the arm looks grotesque", "make the hands slide down further ... one person holding it"): the flayed arms made from numbers are out, the Barbarian's own are in (`tools/forge/title_arms.py`, `title_ruin.py`; run them before `logo.py`, then `tools/ui/logo.sh`). Two rounds of critics: round 4 rejected them three times (forearms like hoses, two skins one over the other), round 5 approved. The owner: "Looks great." What is left stands in section 11.
- **27 December 2026, the armoury.** At the owner's word ("a small application that will allow me to view all the player models and their animations with all their armor sets"): `armoury.html`, section 6. `armoury.js` went through 20 heroes, 180 suits and 1,360 moves without a fault; looked at in three sizes. Not measured: how fast it runs on a real phone. Not shown: the effects of the skills. No critic has judged the screen.

- **27 December 2026, handed over.** At the owner's word "wrap it up, write to the handoff docs, push PR and merge ... be sure to push all the tools you're using and their documentation": merged are the paper doll, the hall, the start in the Hollow and the bar of six ways; **things that break** (98 models, a finger breaks them, goods for the crafts); **Homunculus**, the Black man with the pink scarf, with his smithy and his day; the **Forsaken Wilds**; ten foes repainted; all 81 upright foes gone over in motion; the Bard's brooch and the Monk's dust cured. Found while testing the whole: skill buttons that piled up at every cast (from the hall's own sheet, never published), and a hero and a guardian who waited for each other for ever, an empty street between title and hall, a smith whose head was cut off. All tools are in the repository, listed in [`TOOLS.md`](TOOLS.md). **Nothing is running.** Go on with 10.0.
- **27 December 2026, the Paladin afresh.** At the owner's word: all his motion new, out of one pack of sword and shield, fitted to his body; joints and skin new in nine suits; the shield makes way for the mace (`ward.mjs`, `door.mjs`); a viewer for before and after (`compare.mjs`). Round 10 of the critics: 7, 7, 7.5, sent back; calves, hip, run, getting up, the neck and the doubles are worked on since and not judged. Being built at this moment: mace on the hip and shield on the back when nobody fights. After it the body tests and round 11 (10.2c). Then the next hero, by the recipe in [`briefs/paladin_state.md`](briefs/paladin_state.md).
- **27 December 2026, the Paladin approved.** At the owner's word free recordings were looked for (250 clips of Mesh2Motion, CC0), eight brought over with Rokoko in Blender and built in: seven plain blows, a second death, a guard, a hurt, a ram. Round 12 sent him back with two musts: his forearm came out through his own shield, and the new death fell faster than things fall. Cured, together with boots that slid inside blows; two new tests, `forearm.mjs` and `glide.mjs`. **Round 13: 8, 8, 8, approved.** Next: its shoulds (10.2c), then the next hero.
- **27 December 2026, Drownmill.** Brought in as it stood after two showings (round 14), because every place is to be playable before the critics go round. Eight foes, the Miller's Second Mouth, twelve kinds of room, flour that burns. New for every land that asks for it: `frays` in a kit (what was poured out thins out in crumbs near the floor), a fourth number in `snow` (how patchy). For everybody: what is lower than 19 cm throws no shadow, because it drew rings on itself. Where it stands and what is open: [`briefs/drownmill_state.md`](briefs/drownmill_state.md).
- **27 December 2026, the Hanging Ossuary.** Brought in as it stood after one showing (round 16), because every place is to be playable before the critics go round. Eight foes, the Coffin-Rope Sexton, eleven kinds of room over a drop (`src/world/drop.js`, `slung.js`). New for every land that asks for it: `low` on a hanging chain (`rig.js`: something thick lies on the floor and drags), `faint` and `plain` in a kit (no shadow for what hangs over nothing; pictures half as fine at `low`), stuffs that are laid rope wherever a tube wears them (`LAY`, `bake.py`), `grained` in `hanging.py` for wood whose grain runs the long way. Cured for everybody: tubes made by `atelier.py` were inside out. What is open, with causes: `briefs/lands_state.md`, section 4.

## 15. The road to ten out of ten

What stands between this and the best game of its kind, in the order of what a player would notice:

1. **Every hero, foe, suit, pet and spell with three approvals.** Nothing else shows as much.
2. **It runs smoothly on the owner's phone** and does not grow hot.
3. **An interface that could be sold on its own**, every screen, three sizes.
4. **The train as the scene people film**, then one scenario of each kind.
5. **Guardians worth watching**: a fight that has a beginning, a turn and an end, different for each, still good on Night 10.
6. **The Vigil's second batch**, so that a watcher's hands always have something odd to do.
7. **Sound that somebody has listened to.**
8. **More lands**, each finished to the standard of the first ten, never half of one.
9. A first quarter of an hour that teaches without a word: first kill, first drop, first nail, first guardian, first walk home.
10. Then, and only then, polish by watching: put the phone on the table for an hour and write down every moment that is dull, ugly or unclear.
- **26 December 2026, jewels and the interface.** Seven rings and seven amulets, plain to rich with the rarity (`JEWELS` in `items.js`); the amulet's model had been the blue flask's and the other way round, now put right. Every model, icon, map and ground has been looked through for the six-pointed star: two look-alikes were replaced (the enchanter's table, the Bard's House Lights Down); not looked at: relief pictures, the backs of most models. The light over what has been dropped ends round on the floor instead of cut straight. Interface: round 1 of the critics held, cures under way. Being built side by side: the siege, the Forsaken Wilds, the paint of weapons and suits.
- **26 December 2026, the round brooch.** The Necromancer's brooch and belt clasp are cast wheels, really round on the model (28 corners, eight spokes). The Third Pallbearer's cage hangs on straps, the Flayed Watchman is within the weight of a foe. Not yet seen by a critic. Open: the round clasps of the other suits (the Death Knight's two are painted wheels with six spokes), the dark webs under the Necromancer's raised right arm.
- **26 December 2026, all foes on stiff weights.** The other 59 foes went through `hold.py` and `part.sh`, each looked at before and after (standing, walking, running; not in every blow and death). The three pets (golem, winged guardian, skeleton) came out worse and were put back as they were: their cloth is open, cutting tears it. Rime Bones had a shin on the skirt's bones and a foot that walked alone: cured. `skins.py` now looks at the weights too (before, it only looked at the paint, whatever the papers said). What `webs.mjs` still counts as large (Express Chief, Mortheus, Turnkey, Spine Lancer) is mostly long coats and cloaks swinging: nothing torn was seen. No critic has seen any of the 59; their first sitting is next, on these pictures.
- **27 December 2026, Crowfield.** The first land that is a folder of its own (`src/lands/crowfield`), fetched only by whoever goes there, and the first whose every prop and body was made by script in Blender (`tools/blend`), without a credit. Thirteen new bodies, twelve kinds of room, fire that walks with the wind. Critics' round 13: all at 8 or more from all three, in the end. On the way cured for everybody: what was called `raise` in one place and `waken` in the other, so that the dead who were called did not come. New, and there for every land that asks for it: `round` in `rig.js` (how thick a leg is: no knee, shin or heel comes out of the skirt over it), tongues of flame that lean with the wind (a fourth value in `wicks`, `src/world/wicks.js`). How the dead are laid flat and stay down: `rests` in `src/lands/crowfield/motion.js`, to be copied from there. **A body that seems to hang over the floor in the critics' studio may be lying: the moon stands behind it and its shadow falls towards the viewer. Lay a grid on the floor and measure before you lower anything.** Open: `briefs/lands_state.md` section 3 and section 11 here. Six more places of the Vale are being built side by side.
