# Every tool of the workshop

Written by `python3 tools/index.py` from the words at the head of each file; do not edit it by hand. Which one to take for what: [`HANDOFF.md`](HANDOFF.md), sections 5 and 6. Start everything from the root of the repository.

## At the top (`tools`)

### `tools/bestiary.mjs`

```text
Writes src/data/bestiary.js: every enemy of the game under the place where one first meets it, for the page that shows them all (bestiary.html). The page opens at once with this list and fetches a land only when somebody of it is looked at.
  node tools/bestiary.mjs            writes the list (two seconds)      node tools/bestiary.mjs --check    says whether it is up to date, and who has no home or no portrait
Run it after a foe, a land or a guardian is added; then the portraits: node tools/review/foefaces.js
```

### `tools/field_audio.py`

```text
Pack the V2 dialogue & bestiary handoff. Run from the repository root.
python3 tools/field_audio.py /path/to/extracted/packs [--verify]
The directory contains assets/audio/v2voices and OptionalVoices/assets/audio/v2voices.
Banks are concatenated unmodified MP3s. A ref is [bank, offset, byte count].
```

### `tools/glb.mjs`

```text
The models of the game for tools that run in node: import { readGLB } from '../glb.mjs'; const { g, get } = readGLB('assets/models/bone_matron.glb'); get('POSITION'), get('indices'): tables, packed on the disk or not.
g is the JSON (nodes, extras with the ranges, accessors with count, min, max), picture(i) the bytes of the i-th picture. The python tools have tools/forge/glb.py.
```

### `tools/index.py`

```text
Writes docs/TOOLS.md: every tool of the workshop with the words at its head, so that nobody has to open two hundred files to find the one that does it.

    python3 tools/index.py            writes the page      python3 tools/index.py --check    says whether it is up to date, and which tools have no words at their head
Run it after a tool is added or its head is changed. The words belong in the tool itself: what it is for, how it is called, how long it takes.
```

### `tools/merge_words.py`

```text
Merges long lines word by word: this code has lines of a thousand letters, and git calls two changes in one line a conflict. Run it in the middle of a merge on the files that clash: python tools/merge_words.py src/game/game.js ...  Two changes at one spot are both kept and named; what truly clashes is left between @@OPEN@@, @@MAIN@@ and @@END@@ (look for them afterwards, then syntax.mjs).
```

### `tools/quick.mjs`

```text
A quick place from its book to its pictures (docs/briefs/quick_land.md): one command, and it says what is wrong.
  node tools/quick.mjs <land> [build] [check] [walk] [show] [names=a,b | all] [out=dir] [look=people,deeds]        without a step: all four, one after the other
    build   in Blender and with the painter whatever in tools/blend/<land>.py has changed since last time (names=: just these; all: everything), then the creases (relief.py)
    check   syntax, style, world, unique, wreck, walls, area, heights, acts, relief, skins and weight, side by side; only what fails is printed
    walk    two heroes from the gate to the guardian on auto-play at the level of the place
    show    rooms.jpg, people.jpg, phone.jpg, deeds.jpg, boss.jpg and what a picture costs
BLENDER, PY and SISTERS as in tools/blend/make.sh. JOBS: how many at once (4).
```

### `tools/settle.py`

```text
Settles the conflicts a merge left in one file, piece by piece, and puts two lists of relief together. Look at the pieces first: --show.

    python3 tools/settle.py --show src/audio/audio.js                      every piece: its number, how long both sides are, and the lines only one side has
    python3 tools/settle.py src/audio/audio.js both                        ours, theirs or both (first ours, then theirs) for every piece; with several words the first is for the first piece, and so on
    python3 tools/settle.py --relief HEAD work/other                       assets/models/relief.json of two branches in one (then: tools/forge/relief.py --check)
Lines here are long: when both sides changed one line in two places, neither word is right. Then put it together by hand.
```

### `tools/setup.sh`

```text
Makes a fresh machine ready to work on Velscour 2.   bash tools/setup.sh [models]        safe to run again; about three minutes
Node 22 and Chromium with Playwright are already in Claude's cloud machines: never install another browser.
```

### `tools/sounds.py`

```text
Brings the owner's pack of effects into the game: assets/audio/pack/<shelf>/<name>.mp3, and the list of them, src/data/sounds.js.

    python tools/sounds.py <Velscour_2_Game_Audio.zip>

Checked before anything is written: that every clip the manifest names is in the zip and is an MP3, that no clip is left over, that takes are numbered from 1 without a gap.
How loud each one is played stands in the list as well. A new clip gets what the pack proposes; afterwards `node tools/tests/loud.js write` sets every one to the loudness of the
sound it takes over from, so that the mix stays what it was. Gains that stand in the list already are kept. The showcase, the listening page and the WAV masters stay with the owner.
```

### `tools/voices.py`

```text
Brings the recorded voices of the heroes into the game: assets/audio/heroes/<class>/manifest.json with mp3/ beside it.

    python tools/voices.py <Velscour_2_Voices.zip>            unpacks every hero in it      only=totem_master,dragon_knight     those alone
The pack is what the voice studio delivers: Characters/<class>.zip (60 spoken lines, 12 cries), Scripts_only/<class>_SCRIPT_ONLY.zip (words nobody has spoken yet: the manifest comes in, status script_only, and that hero is silent).
Checked before anything is written: the sums in SHA256SUMS.txt, and that every clip a manifest names is there. The WAV masters stay with the owner; the game gets the MP3s. Afterwards: node tools/tests/voices.mjs. Some seconds.
```

## Publishing (`tools/ship`)

### `tools/ship/v2.mjs`

```text
Sends the game to velscour.com/v2/ over SFTP: only what changed, the pages last. How it is set up and used: docs/online/HOSTING.md
  node tools/ship/v2.mjs plan               what the public game consists of and weighs; with the login set, also what would be sent. Changes nothing
  node tools/ship/v2.mjs publish            sends it. Meant for the workflow "Publish to velscour.com/v2", not for a desk
  node tools/ship/v2.mjs check <address>    does the server hand the files out as it should
Login, from the environment: V2_HOST V2_USER V2_DIR (ends in /v2), V2_KNOWN_HOSTS (a file), V2_KEY (a file) or SSHPASS, and V2_PORT if it is not 22.
What was sent is written in .published.json on the server, path by path with Git's own fingerprint. Only files named there are ever replaced or removed.
```

## Seeing (`tools/review`)

### `tools/review/arch.js`

```text
The architecture alone, every land, in plain light: no foes, no fog, no fight. For looking at walls, corners, bridges and edges.
  node tools/review/arch.js <outdir> [places=a,b] [seed=3] [at=corner,bridge,room] [zoom=1.5] [size=900x640] [dark=1: the game's own light]
```

### `tools/review/area.html`

```text
The page that is opened by tools/review/area_shot.js.
```

### `tools/review/area_shot.js`

```text
node tools/review/area_shot.js <out prefix> <seed> <room index or kind,...> [w h quality kit]
```

### `tools/review/auto.js`

```text
What somebody sees who presses Auto and puts the phone down: a picture every time the hero sets about something else, and one every few seconds between.
  node tools/review/auto.js <outdir> [size=390x844] [class=paladin] [area=herrington_hollow] [lvl=20] [seed=3] [n=16] [every=5] [q=mid]     about a minute; <outdir>/<size>_<area>_00.png ..., and what the page said at each on the screen
  In the Hollow the hero comes home with a full bag, a full purse and empty flasks, and Auto is pressed with a finger. Elsewhere it is on from the start.
```

### `tools/review/bag.js`

```text
The bag with a hero of level 30 and seventeen things in it: every state in one visit, the camera stepped to rest before each picture.
  node tools/review/bag.js <outdir> 390x844 [class=paladin] [states=bag,item,worn,near,gems,numbers]        half a minute; prints page errors
item: something better from a suit is tried on.  worn: the weapon in the hand.  near: the glass, close to the hero.  Overlaps and small targets: tools/review/ui.js only=bag
```

### `tools/review/banner.js`

```text
The Lancer's war banner as it grows, in the real game: one sheet of moments, each at full size.
  node tools/review/banner.js <out.png> [show=grow|turn|run|fire|let|blow|stop|die] [n=20] [size=390x844] [zoom=1.5] [near=1: only he and his banner, three times as many pixels] [gpu=webgpu] [q=high]
  grow: Valor 0, 5, 10, 15, 20 of 20, standing · turn, run: n of 20, standing and running, from sixteen sides · fire: the signature from full to rolled up
  in time: let: five more Valor at once, every .08 s · blow: full, standing, every .1 s · stop: he runs and stands still, every .1 s · die: he falls, every .25 s
```

### `tools/review/bare.mjs`

```text
The game's bodies without a browser: node builds a whole hero, skeleton, weapons and motion, in half a second. No pictures, only places and turns. Chance is the same in every run; SEED=3 before the command throws other dice.
  import { imp, hero } from '../review/bare.mjs';  const b = await hero('rogue');  b.update(1 / 60)
```

### `tools/review/bench.mjs`

```text
The animator's bench: the same bodies, rigs and weapons as in the game under a plain lamp, without the game round them. Ten times as fast as judge.js: for the work itself; the critics still get judge.js.
  node tools/review/bench.mjs <outdir> <class|foe|beast>... [rows=twenty: how somebody stands from twenty sides, large, with outline, near views and eight moments] [rows=stand,cam,calm,ways,deeds,hands,fists,eight: stand, walk, run and clips= frozen and seen from all eight sides and from above] [clips=swing1,die] [skills=0-35 | skills=Bone_Spear,Jump | skills=signature,great_stroke] [n=10: moments a deed] [side=1: deeds from the side too] [top=1: and from the game camera] [round=9: from eight sides and from straight above, one row a side: how every deed is looked at, every time (the owner, 1 January 2027)] [round=16: from sixteen sides and both shoulders from near by, as it was before] [round=1: from eight sides, one row a side] [raw=sword/*,great/slash: these recordings as they were taken, with like=slash|attack only those of that name] [rev=1b6c5ed: with the motion code of that commit, for a Before] [a=20: from which side deeds are seen, degrees; -30 looks past a shield] [wide=1.5: how much is seen] [z=1] [peace=1: with his weapons put away] [bare=1: without weapon and shield, to see how he stands on his legs] [chain=1: each deed out of the one before it in the list, from the moment on at which the game begins the next one (perform() in src/game/cast.js: .86 of its length, or the hit * 1.9 + .15, whichever comes first), and shown as far as that] [from=.7 to=.8 n=7: only that stretch, picture by picture]   -> <outdir>/<name>.jpg      rows=hands: both hands from near by, standing, going and in the blows (only when asked for); rows=fists: the fist alone, along the haft and from all sides: is the haft in it?
  node tools/review/bench.mjs <outdir> npc_weapons gest=all rows=deeds [side=1] | flow=1 rows=none     -> what somebody of the town does with his hands, and how one thing goes over into the next (anim/manners.js)
  node tools/review/bench.mjs <outdir> <class>... rows=film clips=swing1,throw [skills=Jump]   -> frame by frame, large, from the front and from his left: how every swing and stab is judged
  node tools/review/bench.mjs <outdir> <class|foe>... rows=clay z=1.2 [suit=dawnguard]   -> the body without its paint: sixteen sides, the face in clay, with its relief and painted, shoulders, hands, hips, knees, boots: always before the critics; rows=grips: both hands large, open and closed, in clay and painted; clay=1 (or 2: with the relief) puts any other rows in clay
  node tools/review/bench.mjs <outdir> <class>... line=1    -> <outdir>/line.jpg: one row a hero, twelve pictures: stance, the same from the game camera and as a black outline, walk, run, the hits of the three blows, cast, guard: who looks like whom?
  node tools/review/bench.mjs <outdir> stair_saint fold=0 rows=...    -> somebody who goes folded and gets up in the middle of a fight: as he is when he has got up
One field of the floor is half a metre. Red frame: the moment nearest the hit. Yellow line: the way of the weapon's tip so far; blue: of the free hand. White number: the time.
```

### `tools/review/blend.mjs`

```text
The game's own motion, carried into Blender: node plays a hero's stand, walk, run, every clip, skill and sign on the game's rig and writes down where every bone and every held thing is, thirty times a second. tools/review/blend.py lays that on his model in Blender, where it can be turned and looked at from sixteen sides. The models hold no animation themselves (it is all worked out in src/anim), so this is the only way to see a blow in Blender.
  node tools/review/blend.mjs <outdir> <hero>... [moves=stand,peace,walk,run,swing1 | all] [skills=1: every skill and both signs too] [fps=30] [rev=<commit>: with src/anim, src/skills and src/data as they were then, for a Before]   -> <outdir>/<hero>.json (+ _before with rev=)
  then in Blender: exec(open('tools/review/blend.py').read()); see its head
```

### `tools/review/blend.py`

```text
The game's motion on the game's models, inside Blender: what tools/review/blend.mjs wrote down is laid on a hero's own model here, so that a stand or any moment of a blow can be turned and looked at from sixteen sides.
The models hold no animation; all of it is worked out in src/anim. So: first `node tools/review/blend.mjs <dir> <hero> moves=all skills=1`, then in the open Blender (through its MCP, or the Python console):
  exec(open(r'<repo>/tools/review/blend.py').read()); V = bring(r'<dir>/paladin.json')      # his model with skeleton and paint, what he holds as plain shapes, in a scene of its own ("V2 Review"); the scene that was open is left alone
  sheet(V, r'<out>.jpg', 'stand', 0)                 # sixteen sides of one picture of one move, 22.5 degrees apart, on one sheet; rest=True: the model as it was sculpted
  strip(V, r'<out>.jpg', 'swing1', n=10, yaw=20)     # ten moments of a move from one side; top=True from the game's camera
  book(V, r'<out>')                                # every move he has, six moments each from his weapon side, two moves a row, ten rows a sheet: <out>_1.jpg ... and <out>.json, which says what stands where (tools/review/blend_names.py writes the names and the red frame of the hit onto them)
  sixteen(V, r'<out folder>')                         # the sheets of the sixteen-angle review (docs/critics/ual_overhaul): eight sides level, four of the game's camera, from above, from under the floor, both hands and the neck from near by, of stand, stowed, walk, run, every plain blow in three moments, guard, hurt, death and both signs; blend_names.py writes on them. In a scene of its own: bring(path, name='V2 Sixteen')
  bake(V, 'swing1')                                  # the whole move as keys on the timeline, to play or scrub by hand
```

### `tools/review/blend_names.py`

```text
Writes onto the sheets of tools/review/blend.py what stands on them: the name of each move, the second of each moment, a red frame round the moment of the hit. Blender's own python has no Pillow, so this runs outside it.
  python tools/review/blend_names.py <out>.json [<out>.json ...]          the sheets lie beside it and are written over
```

### `tools/review/blind.py`

```text
A blind line-up: new models shuffled among our own, numbered, for critics who are not told which is which.

    $PY tools/review/blind.py <outdir> <seed> <dir of new GLBs>[,<dir>...] [--only name,name] [--ours N]      writes sheet_*.png and key.json (keep the key away from the critics)
```

### `tools/review/blind2.py`

```text
The second kind of blind line-up: one level of detail at a time (rack.js), larger pictures, and the key kept out of the critics' folder.

    $PY tools/review/blind2.py <folder for the critics> <file for the key> <seed> <dir of GLBs>[,<dir>...] [--new name,name] [--only name,name] [--rows N]

Models in a later folder stand in for the ones of the same name before it; assets/models is always the first. --new: the names that came from elsewhere (for the key); --only: just these.
```

### `tools/review/breaks.sh`

```text
Pictures of things breaking, close by: a row for each thing, before the finger and .1, .3, .8 and 3 seconds after it, all on one sheet.
  bash tools/review/breaks.sh <folder> <area or -> t_crate,t_urn        25 to 40 seconds a thing, on a busy machine a minute     SIZE=300x260 ZOOM=.27 SEED=3 Q=mid
Needs a python with Pillow: PY=... (`. tools/meshy/env.sh` sets it). Only things that stand in that area can be shown: the names are in src/data/brittle.js (LITTER).
```

### `tools/review/compare.mjs`

```text
Before and after, side by side in the armoury: the same hero, suit, move and moment, once as he was and once as he is. For the owner, and before every critics' round on motion.
  node tools/review/compare.mjs [hero=paladin: who is shown first] [rev=<commit>] [port=8131]        then http://localhost:8131, or http://localhost:8131/?hero=monk; the list at the top changes the hero; the tick box "Before / After" (or the key B) takes the Before away and gives After the whole width, and brings it back
"After" is the working tree. "Before" is the same tree with every file that has changed since `rev` (left out: where this branch left origin/main) taken out of git as it was; nothing is checked out, nothing is written.
```

### `tools/review/contact.js`

```text
A contact sheet of models: ten to a row, seen from where the game sees them.
  node tools/review/contact.js out.png t_crate,t_urn,h_cart [cell=150]        about ten seconds, a minute for fifty
```

### `tools/review/court.py`

```text
Cuts the sheets of judge.js for the critics, who look at one thing at a time.   python3 tools/review/court.py <dir with name.jpg> <court dir> [ring] <name...>
looks/<name>.jpg: four sides, the face, the game camera, phone size.   moves/<name>.jpg: walk, run, every deed in eight moments.   ring: judge.js was told ring=1, all the way round in sixteen steps.   How a round is held: docs/briefs/critics.md
```

### `tools/review/critterfilm.js`

```text
How the critters move, for the critics: each crosses past the hero in the game itself, one row to a kind: eight pictures from the game's own camera, near, a tenth of a second apart (every: another step), then the ninth as large as a phone shows it.
node tools/review/critterfilm.js <out.png> <ids, comma> [every .10] [cell 200] [area forsaken_wilds] [gpu=webgl]
```

### `tools/review/deeds.js`

```text
The book: every name a deed can have, put on a card and measured (lines, off the iron, off the count), and pictures of the pages Critters and Grudges, which ui.js does not open.   node tools/review/deeds.js <outdir> [sizes=844x390,390x664,390x844,1280x720]   (half a minute a size)
```

### `tools/review/drive.js`

```text
A page of the game that stays open, for trying one thing after another without loading anew each time.   node tools/review/drive.js <outdir> [port=9777] [pc=1] &
Then, from the shell:   curl -s --data-binary @- localhost:9777 <<< "await size(844, 390); await P.evaluate(() => APP.G.hud.open('skills')); await css(); return shot('skills')"
The text runs with P (the Playwright page, already in an area), o (page, url, errors), shot(name), size(w, h) and css() (loads every style sheet again, so a change of css is seen at once). `quit` ends it. It listens on this machine only.
```

### `tools/review/edge.mjs`

```text
Where is the sharp side? Every axe by itself, seen from its flat and from above, with a red arrow where the game believes its edge to be (edgeOf in src/anim/edge.js). An arrow at a spike, a poll or thin air: every blow with that axe lands wrong.
  node tools/review/edge.mjs <outdir> deeds=swing1,slam,Cleave,great [who=barbarian] [n=7] [weapon=pit_axe]    -> <outdir>/blows.jpg: the camera flies with the axe that strikes; green arrow: where its head is flying. The sharp side must be on the arrow's side in every picture
  node tools/review/edge.mjs <outdir> [models: pit_axe chain_axe ...; none: all axes of data/hands.js]    -> <outdir>/edge.jpg
```

### `tools/review/film.js`

```text
node tools/review/film.js <out.png> <model> "walk:0,walk:.25,swing1:.1,sword/slash:.6" [yaw=60] [cols=8] [cell=230x270] [more query]      a strip of moments, to judge a move
```

### `tools/review/foefaces.js`

```text
The portraits of the bestiary (bestiary.html): one small picture of every enemy, assets/ui/foes/<name>.webp, taken from the page itself. Only those that are missing are made; a changed model needs its name said.
  node tools/review/foefaces.js [ids=mourner,uc_rider | all=1] [part=1/4] [out=assets/ui/foes] [size=132]
A second or two for each; all of them: four at a time, part=1/4 ... part=4/4, three minutes. Afterwards look at them: sheet=<file.png> lays all there are side by side.
```

### `tools/review/foestock.mjs`

```text
node tools/review/foestock.mjs [out.json] [land=<id>]   every enemy of the bestiary and what it has to move with: blows, deeds, hurts, falls, a rise, a run; and what is missing. No browser, a minute or two.
```

### `tools/review/forms.html`

```text
The page that is opened by tools/review/forms.js.
```

### `tools/review/forms.js`

```text
node tools/review/forms.js <outdir> "what=shapes&page=0" "what=mats" …      sheets of every spell part
```

### `tools/review/fx.js`

```text
Every element's blast, ring, slash, pillar and bolt on the temple floor, twice in its life: node tools/review/fx.js [els] [what] → tools/tests/out/fx.png
```

### `tools/review/gear_draw.py`

```text
blender -b --factory-startup -P tools/review/gear_draw.py -- <list.txt> <out>: draws what gear_scan.py found; a line of the list: name|x,y,z (from where). Grey: outsides; pink: what one sees from inside.
```

### `tools/review/gear_out.py`

```text
python tools/review/gear_out.py: the shape of every weapon, shield and suit, unpacked, into $LAB/out/gear/*.npz, for gear_scan.py and gear_draw.py (Blender cannot open our packed models). Half a minute.
```

### `tools/review/gear_scan.py`

```text
blender -b --factory-startup -P tools/review/gear_scan.py -- <part> <of>: can one look in through a hole? The share of the outline where the nearest surface turns its back, from nine sides, near and far level: $LAB/out/gear/up_<part>.txt. First gear_out.py. Open skirts, cups and quivers count too: look (gear_draw.py) before mending. Eight parts side by side: two minutes.
```

### `tools/review/ground.js`

```text
Where one can walk in Herrington Hollow, as text: '.' walkable, '#' not, and the props of that corner with place, turn and size. For laying out a yard so that nobody gets stuck.

  node tools/review/ground.js [x0,z0,x1,z1,step] [smith=1]          standard: the smithy, 44,35,62,48,.4; smith=1: with the new smith's yard. Under a minute.
```

### `tools/review/hall.js`

```text
The hall of the twenty: one picture for each hero named, the camera stepped to rest.
  node tools/review/hall.js <outdir> 390x844 paladin,lancer,wizard        half a minute, and two seconds more for every hero; prints page errors
Look for: the heading in its own place and never over a head, long weapons inside the window, words that end before the hero begins.
```

### `tools/review/held.mjs`

```text
What a hero holds, as lines and triangles, without a browser: the haft in the right hand and the shield on the left arm. For tools/tests/door.mjs (does the one go through the other?) and tools/motion/ward.mjs (how the shield makes way).
  const h = await held('paladin'); h.b.update(1 / 60); h.see(); h.cut(h.shield, h.a, h.z)
```

### `tools/review/heroes.sh`

```text
Several heroes in the game renderer, one browser after another, one under the other in one picture. About half a minute a hero on a free machine.
  tools/review/heroes.sh out.jpg <shots> <class>...      shots: names of tools/forge/touchview.js, with a moment of a deed if wanted: front,back,face,faceR,bust@cast:.4,gameB
  PX=480 (one shot, dots), COLS=6 (shots in a row). Example: tools/review/heroes.sh out.jpg front,face,gameB bard monk
```

### `tools/review/hilts.mjs`

```text
Where does the hand hold it? Every weapon of every hero in his own fist, close by, the weapon upright and seen from its flat side: is the fist under the guard (sword), over the end knob (axe, mace), and does the pommel show below it?
  node tools/review/hilts.mjs <outdir> [class...] [kinds=sword,katana] [own=1: only what each hero begins with] [side=1: the edge as well] [cell=190]    -> <outdir>/hilts.jpg and a table: how much of the weapon is below the middle of the fist, how much above, in cm
```

### `tools/review/horns.js`

```text
What Madness puts on a hero's head, one pair to a kind of hero (src/live/horns.js): node tools/review/horns.js <out.png> [class] [zoom .3] [cell 300] [seconds after .9] [ids]
```

### `tools/review/icons.html`

```text
The page that is opened by tools/review/icons.js, tools/review/photos.js.
```

### `tools/review/icons.js`

```text
Photographs every piece of armour and every weapon for its button: node tools/review/icons.js [things|class,class...]   → assets/ui/items/*.webp (via python for webp)
```

### `tools/review/judge.js`

```text
What the critics see: a model in the game's own renderer, standing, walking, running, and moment by moment through everything it does.
  node tools/review/judge.js <outdir> <model|class|foe>... [seed=3] [clips=atk,hurt] [suit=dawnguard, or mix0 to mix7: six pieces of six suits] [peace=1: standing with his weapons put away] [hands=1: both hands from near by] [rows=stand,cam,ways,deeds; round: walk and run from eight sides and from above, only when named] [ring=1: all the way round in sixteen steps and eight from above] [front=1: walk and run from the front and from the game camera too] [n=8: moments a deed] [z=1.5: sharper] [wide=1.4: further off, for whoever is longer than high] [face=chest,-.1,.6: what the fourth picture looks at, how far over it and how much of him it shows (parts of his height), for whoever has no face on his head] [skills=0-11 | skills=Bone_Spear,Jump: the gestures of these skills of a hero, small rows, instead of the clips]        -> <outdir>/<name>.jpg, 1760 x z wide
Rows: four sides and the face; the game camera (the last one at the size of a phone); one stride of the walk, one of the run; then each deed (without clips=: five of its own, how it is hurt and gets up, and every way it dies), eight moments from first to last, the time written on it.
```

### `tools/review/keepers.js`

```text
Every keeper of Herrington Hollow as one sees them while trading: does the head stay in the picture above the panel, does the body stand in the middle?
  node tools/review/keepers.js 390x844 <outdir>        a minute for all eleven; prints where head, crown and panel are, in pixels
```

### `tools/review/kiln.mjs`

```text
A hero or an enemy with all his moves as one plain GLB, to be looked at in Kiln Studio: there the owner stops a move, clicks on the body and writes what is wrong. It is the drawn hero, not the file: dressed, armed, with twist bones and cloth, thirty pictures a second as the game's own rig makes them.
  node tools/review/kiln.mjs barbarian [only=swing1,slam] [lod=0] [suit=dawnguard, or mix0 to mix7: pieces of six suits] [out=kiln-studio] [stage=final]        writes <out>/<hero>/<hero>_<stage>.glb (never committed: .gitignore). stage=original for a before: Studio shows both as steps of one model
  then: python <kiln>/studio/studio.py kiln-studio --asset <hero>        how the owner starts it and writes a note: docs/briefs/kiln.md
```

### `tools/review/land.js`

```text
A land in pictures, whatever land it is: who lives there, how it looks on a phone, what everybody does, how the guardian fights. Rooms without anybody in them: rooms.js.
  node tools/review/land.js <outdir> <land> [what=people,phone,deeds,boss] [class=paladin] [seed=3] [lvl=12] [q=mid]        about ten seconds each on a card
    people.jpg   everybody in two rows before the guardian, asleep on their feet, in the light of the place, from where the game sees them
    phone.jpg    six moments of auto-play on an upright phone, with the interface
    deeds.jpg    one line for each foe: its own deed as it is announced, as it lands, and after
    boss.jpg     one line for each deed of the guardian, in the arena
```

### `tools/review/lightness.py`

```text
How light a model's paint is, before any lamp falls on it: the spread of its lightness (5, 25, 50, 75, 95 in a hundred) and its mean colour. To hold a new prop's wood and iron against what stands beside it.

    . tools/meshy/env.sh; $PY tools/review/lightness.py h_smith_bench p_table h_anvil          a second each; names or files
```

### `tools/review/lineup.html`

```text
The page that is opened by tools/review/lineup.js.
```

### `tools/review/lineup.js`

```text
node tools/review/lineup.js <out.png> "m=w_nail_mace,../../tools/tests/out/graft/w_king_wand&cols=4"      many models in one picture
```

### `tools/review/measure.js`

```text
What lies wrong on a screen of the interface, measured in the page itself. For tools/review/ui.js (the whole game) and tools/review/menus.js (every menu, without a game behind it).
```

### `tools/review/menus.js`

```text
Every menu on the phones people really hold, in a minute and without a game behind it: is each one wholly in sight, and how much of it has to be scrolled?   node tools/review/menus.js <outdir> [size=390x664] [only=craft,chests] [v=1]
No size: five of them, a phone upright in full, two inside a browser's bars, and two lying down. What the whole game shows (the hero, the town, the map, the god, the tales, the settings) is not in these pictures: tools/review/ui.js. v=1: how high each box that scrolls is, and what it holds
```

### `tools/review/mixes.js`

```text
Heroes in pieces of six different suits, from eight sides and one from above: a row for each outfit, 0 = front, then turning by 45 degrees (the owner, 1 January 2027).
  node tools/review/mixes.js <outdir> <class,class...> [mix=0,1,2,3] [cell=200x310] [view=clay]        ten seconds a class; the eight mixes 0 to 7 show every piece of every suit once
The same mixes moving, in the game's light: node tools/review/judge.js <out> <class> suit=mix2. For Blender and Kiln Studio: node tools/review/kiln.mjs <class> suit=mix2
```

### `tools/review/neighbours.js`

```text
The neighbour test: every open land side by side on an upright phone, the hero in front of the greatest thing in it, nothing of the interface in the way.   node tools/review/neighbours.js <out.jpg> [only=crowfield,ruined_temple] [room=great] [cols=6] [q=mid] [side=3]
A new land must be told from all the others at a glance. Without only= it is docs/look/lands_portrait.jpg: make it again whenever a land opens. room=3: the middle of its fourth room instead.
```

### `tools/review/nine.py`

```text
The critics' sheets for motion: every hero from eight sides and from above, After under Before, large enough to judge, never more than ten rows a picture.
   python tools/review/nine.py <outdir> [rev=1b6c5ed] [jobs=3] [only=eight,deeds,skills,falls,hands] <hero...>
   -> <outdir>/<hero>/eight_1.jpg ...   stand, walk, run and the hit of every blow; each row twice: BEFORE (rev) above, AFTER below
      <outdir>/<hero>/deeds_1.jpg ...   every blow and every other deed in ten moments          skills_1.jpg ...  the 35 skills and the two signs in ten moments
      <outdir>/<hero>/falls_1.jpg       hurt from all sides, guard, death                        hands_1.jpg       both hands from near by
   Needs Pillow; the browser comes from bench.mjs. A hero takes about a minute and a half with three jobs.
```

### `tools/review/notes.mjs`

```text
What the owner wrote on a hero in Kiln Studio, with the move and the second it was written at. Studio keeps the spot, the bone, the camera and a picture, but not which move was playing: that is found here, by asking at which moment of which move that spot of that bone was at that place in the room.
  node tools/review/notes.mjs barbarian [all=1: closed ones too] [save=1: notes, pictures and a page into docs/briefs/kiln_notes/<hero>, for the repository] [out=kiln-studio]        after a cure: node tools/review/kiln.mjs barbarian, then answer the note (reply_to_note, or in Studio)
```

### `tools/review/pairs.py`

```text
Before and after, side by side: the sheets of tools/review/judge.js, many in one picture.

    NODE_PATH=$(npm root -g) node tools/review/judge.js <before> <name>... rows=stand,cam      once with the old models in place, once more into <after> with the new ones
    python3 tools/review/pairs.py out.jpg <before>[,<after>] <name>... [wide=1000] [cols=1]    needs Pillow (. tools/meshy/env.sh; $PY has it); a second or two
One folder: only what lies in it. cols=2 puts two rows of names beside each other. Sheets of rows=stand,cam are 1760 by 828; of longer ones the lower part is left out.
```

### `tools/review/palms.js`

```text
Both hands from near by, in the very pose he stands, walks and strikes in: is what he holds IN his fist? The owner's own viewer (armoury.html), its lamps and its paint, one row a hand and a moment, six sides. A test can say that there is hand on every side of a haft; only a picture says that it is held.
  node tools/review/palms.js <outdir> <hero> [moves=stand,walk,run,swing1@.35,Grim_Ward@.7: a move or a skill by its name, and the moment to stop it at; a name he does not know is an error] [hands=R,L] [tall=.42: metres that one picture shows] [cell=300] [weapon=pit_axe] [suit=pitborn] [sides=0,60,120,180,240,300: degrees he is walked round] [pitch=.15]
```

### `tools/review/passers.js`

```text
People of a town where they stand, each at work and then spoken to, cut out of the game's own picture: has he his tool, does it reach what he does with it?
  node tools/review/passers.js <outdir> finn,nell,ferris [n=5] [cut=420] [size=1280x720] [yaw=45: which way the camera stands] [pitch=28] [near=6.5: metres off] [ahead=.3: looks that far before him]        half a minute; <outdir>/<name>.png: n pictures at work, n while he talks to the hero
```

### `tools/review/photos.js`

```text
The large pictures of things as the bag and the shops take them (src/ui/photo.js), beside the small one from the sheet: node tools/review/photos.js out.png [class_suit:slot|weapon ...]
```

### `tools/review/rack.html`

```text
The page that is opened by tools/review/rack.js.
```

### `tools/review/rack.js`

```text
node tools/review/rack.js <out.png> "m=w_nail_mace,../../tools/tests/out/graft/w_king_wand&cols=4"      many models in one picture
```

### `tools/review/ring.sh`

```text
The critics' sheets of bodies: bash tools/review/ring.sh <folder> <name ...>
makes <folder>/looks/<name>.jpg (front, side, back, face, sixteen steps round, from above, phone size) and <folder>/moves/<name>.jpg (walk, run, every deed in eight moments); one browser, about a minute a body; says DONE. Two side by side at most.
```

### `tools/review/rooms.js`

```text
Every kind of room of one land on one sheet, in the game's own light, nobody in it: for building a land, and for the neighbour test.
  node tools/review/rooms.js <out.jpg> crowfield [seeds=3,5] [zoom=1.25] [cell=520x420] [cols=4] [kinds=barn,wedding] [q=mid]
```

### `tools/review/scene.mjs`

```text
A real fight, frame by frame, as a strip: how moves run into each other in the game itself (start, stop, turn, blow after blow, being hit).
  node tools/review/scene.mjs <outdir> <class>... [n=48: pictures] [every=2: thirtieths of a second between them] [lvl=12] [seed=3] [near=2.6: metres seen] [cols=12] [from=swing: begin with the first move whose name starts so; left out: with the first move of any kind, mostly the drawing of the weapon]     -> <outdir>/<class>.jpg
```

### `tools/review/settle.py`

```text
After a blind round: put the three critics' notes together with the key, see who could pick out the borrowed ones, install what all three approved and write docs/critics/weapons.md.

    $PY tools/review/settle.py <folder with <round>.json (the key) and <round>_art/_tech/_player.json> <round>[,<round>...] <dir of GLBs>[,<dir>...] [--write]      without --write it only reports

A critic's file: {"items": {"<number>": {"elsewhere": true|false, "score": 7.5, "verdict": "APPROVE|REJECT", "fix": "..."}}, "twins": [[a, b, ...]], "overall": "..."}. The last round a model stood in counts. A model that
changed after its approval has to stand again: what goes in is the file the critics saw, so never re-make the GLBs between the pictures and this.
```

### `tools/review/sheet.py`

```text
Contact sheet: python sheet.py out.png cols width file...
```

### `tools/review/sheets.sh`

```text
Contact sheets for the critics: every angle, clay, game camera. usage: tools/review/sheets.sh <outdir> model...
```

### `tools/review/shot.js`

```text
node tools/review/shot.js <out.png> "<viewer query>" [...more pairs]     e.g. node tools/review/shot.js a.png "m=paladin&yaws=20,200"
```

### `tools/review/show.sh`

```text
tools/review/show.sh out.png "cols=8&cell=400x560" name ...      names are looked for in the newest places first: finished borrowed ones, grafts, the game's own
```

### `tools/review/signs_live.js`

```text
node tools/review/signs_live.js <folder> <hero...>: in the game itself, on a phone held upright: signature then great stroke, three moments each
```

### `tools/review/sizes.mjs`

```text
Every piece of furniture in numbers, without a browser: how large it is, where its foot is, how many triangles its three models have, which data it carries.
  node tools/review/sizes.mjs [pattern]        e.g. node tools/review/sizes.mjs "^t_"      some seconds
```

### `tools/review/skillcards.js`

```text
The skills' card with no point and with three to spend: pictures, and which of a class's texts go under the fade.   node tools/review/skillcards.js <outdir> [class=vampire] [sizes=390x844,390x664,844x390]   (half a minute a size; phones only, the desk has no tabs)
```

### `tools/review/skills.js`

```text
Films skills in the real game: every row a skill, every column a moment.
Targets stand still and take hits. Add fixed=1 for the old untargetable pose.
  node tools/review/skills.js class=paladin [skills=0-8 | "Zeal,Smite" | signs] [t=.12,.3,.5,.8,1.3,2] [out=dir] [rows=6] [zoom=.62] [cell=300x250] [q=low] [dist=5: how far the foes stand] [turn=0,45,90,...: every skill once for each of these turns of the hero, degrees: the game's camera stands still, so this is how to see a skill with all its effects from every side]
```

### `tools/review/skills.sh`

```text
Films every skill of a class, three pictures at a time: tools/review/skills.sh paladin [zoom] [more key=value ...]
```

### `tools/review/smithy.js`

```text
The new smith (npc_smith, live/smithy.js) in the town, many pictures out of one visit: him close by at every station, the yard at the game's distance, the shop with him. It turns the switch on for its own visit (?smith=1).

  node tools/review/smithy.js <out folder> [size=1280x720] [q=mid] [dpr=1] [only=anvil,fire,...] [jobs=<file>]

Writes one picture for each job of JOBS below and prints what the tool states were. A minute to load on an idle machine and about five seconds a picture; on a busy one three times that.
A job: n its name; do: code run once in the page (G the area, S the driver, at('anvil') puts him there, day(function*(S){...}) gives him something to do in place of his day);
secs: how long to let it run; cam: [x, y, z, distance, which way the camera stands (degrees, 45 is the game's), how high it looks from] or none for the game's own camera; hero: where the hero stands; nohero, alone: without the hero, without the others; ui: with the interface; eval: what to print.
```

### `tools/review/speaks.js`

```text
Velscour speaks: pictures of him in every mood and at every moment, taken from the game.   node tools/review/speaks.js <outdir> [size=390x844] [moods=dread,mock,cheer,rage,unhinged,sulk] [at=.12,.5,1.1,2.2,4,end] [line="one part|the other"] [class=paladin] [lvl=30] [dpr=2] [still=1] [brief=1: the short form, when the last line is less than 45 s old]
at: seconds after he begins; 'said' is the moment the last letter stands (said.5: half a second later), 'end' half way through his going (end.1: a tenth of a second into it), 'home' when all is gone. Writes <mood>_<size>_<n>.png and prints what lies wrong: words outside the picture, on the hero's face and gauges, on the buttons, too slow a frame.
```

### `tools/review/studio.mjs`

```text
A quick look without a browser: the game's own rig, body and hands in node, drawn by hand, in a few seconds. bench.mjs shows the same in the game's own light.
node tools/review/studio.mjs <class> <out, without .jpg> [clips=a,b] [ways=1] [skills=0-11] [n=8] [cell=200] [yaw=.55] [pitch=.3] [sil=1] [num=1 only numbers]
```

### `tools/review/survey.js`

```text
One place after another as a player sees it, at three distances: node tools/review/survey.js <outdir> ruined_temple,gallows_road [390x844] [whole]
```

### `tools/review/sway.mjs`

```text
What hangs on a weapon while its man stands, walks, runs and strikes: bells, ribbons, chains, lamps, a pennant, the string of a bow, the nunchaku. The game's own bodies and paint, one row a weapon and a movement, from near by.
  node tools/review/sway.mjs <outdir> [weapon...] [does=stand,walk,run,halt,swing1,Nunchaku_Flurry] [n=10: pictures a row] [every=.1: seconds between two] [wide=1.3: metres that one picture shows] [a=30: degrees he is walked round] [pitch=12] [cell=230] [at=weapon|hero] [fps=60] [calm=1: at peace, everything put away] [rev=495a5e21: with the code and the models of that commit, for before and after]
No weapon named: every one that hangs in a hero's hand and has a part that moves (tools/forge/bones.py). halt: he runs and stops, and the pictures begin where he stops: does it come to rest? Each row says how fast its parts still move at the end.
```

### `tools/review/tales.js`

```text
The book of promises as a hero halfway through sees it: Promised, Tablecloth, Letters, Told, and the map with what is owed on it, each as a picture.
node tools/review/tales.js <outdir> size=390x844
```

### `tools/review/title.html`

```text
The page that is opened by tools/review/title.js, tools/tests/title_render.js.
```

### `tools/review/title.js`

```text
node tools/review/title.js <out.png> <width> <height> "t=6&look=.5,.2&low&alpha&seed=3&surge=5&real" [t2,t3,...]      the title screen's sculpture at a moment, and at later ones (out_1.png, out_2.png ...)
low: what phones and `mid` get. bare: without the arms (a still picture would cut them off). real: as many pixels as the game itself would draw. seed: the same drops every time. surge: the moment somebody taps
```

### `tools/review/title_court.py`

```text
Lays the pictures of title_court.sh out as sheets.   python3 tools/review/title_court.py <outdir>
```

### `tools/review/title_court.sh`

```text
The sheets of the title for the critics, at the quality each screen really gets: tools/review/title_court.sh <outdir>      about a minute
looks: three screens whole and close; moves: a drop's life, a splash, a haul of the arms, the tap
```

### `tools/review/turns.py`

```text
Built bodies from four sides, in seconds and without a browser: points strewn over the triangles, coloured by their own paint. For a first look after every build; the critics get tools/review/ring.sh.
   . tools/meshy/env.sh; DIR=<folder with the GLBs, assets/models if left out> $PY tools/review/turns.py out.jpg name ...      Q= pixels a view (300), C= bodies in a row (2), YAWS=0,-.7,1.57,3.14
```

### `tools/review/twin.js`

```text
The same moment of the game drawn by both renderers, WebGL2 and WebGPU, as two pictures to lay side by side: what the WebGPU twins of the shaders still owe.
  node tools/review/twin.js class=paladin secs=8 (of real time; the two pictures are the same place, never quite the same moment) size=1280x720 q=mid area=forsaken_wilds lvl=12 seed=3 only=webgpu
  do=<script, G and APP at hand> runs when the land is there, then=<script> after `secs`, the picture `after` seconds later (.4); tag=<word> goes into the file names; off=<names> leaves WebGPU's own effects out (gpu.js, GPU.has)
  writes tools/tests/out/twin_<class>_<webgl|webgpu>.png and says what each renderer complained of, each complaint once with its count
```

### `tools/review/ui.js`

```text
Every screen of the interface at one size, and what lies wrong on it.   node tools/review/ui.js <outdir> size=390x844 [only=fight,bag,skills] [class=paladin] [lvl=30] [dpr=1] [hands=thumbs] [notch=1]
hands: sticks (as a phone begins), tap (a finger on the floor and the foe), thumbs (the skills round the thumbs, lying down), pad, pad.ps, pad.ni (a controller, and whose). notch: the safe margins of a phone with a bite out of its glass
The four sizes: 390x844, 390x664 (a small phone, or a browser with its bars), 844x390, 1280x720
fight, ask (a question put to the player), stagger (the guardian about to break, and broken), row (two of three deeds done), level (Velscour speaks when the hero rises), boss, bag, skills, tree, map, options, book, doors (after a guardian), long (the longest name and the longest promise there are: nothing may jump), shop, dead, hall, name (somebody new is given one), title
```

### `tools/review/ui_all.sh`

```text
Every screen of the interface at all four sizes, two browsers at a time, and what ui.js found wrong at the end.   bash tools/review/ui_all.sh <outdir> [class]   (8 to 12 minutes; start it in the background)
```

### `tools/review/vermin.js`

```text
Pictures of what crosses (src/live/species.js): node tools/review/vermin.js <out.png|out.webp> [cell 300] [ids] [moment 1.2]
With `dark` as the fifth word: the outlines alone, one even bone on nothing (assets/ui/vermin_dark.webp, for what was not caught yet): node tools/review/vermin.js assets/ui/vermin_dark.webp 160 -- 1.2 dark
The sheet of the vermin book (assets/ui/vermin.webp, six in a row) is made with: node tools/review/vermin.js assets/ui/vermin.webp 160
```

### `tools/review/viewer.html`

```text
The page that is opened by tools/review/bench.mjs, tools/review/contact.js, tools/review/edge.mjs, tools/review/film.js, tools/review/hilts.mjs, tools/review/mixes.js, tools/review/shot.js, tools/review/sway.mjs, tools/tests/acting.mjs, tools/tests/grips.js, tools/tests/motion.mjs, tools/tests/pets.mjs, tools/tests/webs.mjs.
```

### `tools/review/wear.sh`

```text
Every armour set of a class, dressed, front and back. usage: tools/review/wear.sh <out prefix> <class> <set...>
```

### `tools/review/welcome.js`

```text
The first conversation of the game, as a new player sees it: Homunculus welcomes whoever has just woken up (live/folk.js, bless). Every line, at the moments one asks for, in the game itself.
  node tools/review/welcome.js <outdir> [class=paladin] [size=390x844] [at=.5,1.5,2.6] [q=mid] [n=20: so many lines] [hand=1: Auto is off, and somebody walks up to him by hand]      three quarters of a minute; one picture a line and moment, l03_1.png
```

### `tools/review/worn.js`

```text
The real game: a hero puts on six pieces of six suits, one after another, the way a player does it (hero.wear), and is photographed in the land and in his bag.
  node tools/review/worn.js <outdir> <class,class...> [mix=2] [size=390x844] [area=forsaken_wilds]        -> <class>_mix2_390x844.png (the land beside the bag). Says too how many meshes of which suits are drawn, so that one sees that a piece is swapped and not laid on top
```

## Testing (`tools/tests`)

### `tools/tests/ability-audio.js`

```text
node tools/tests/ability-audio.js — exercise every hero recording through Show, including cold and repeated cues.
```

### `tools/tests/accents.mjs`

```text
Exercise the extra release and contact paths through the real CPU buffers.
Run with node tools/tests/accents.mjs. This does not measure GPU time.
```

### `tools/tests/acting.mjs`

```text
Puts numbers on what an animator sees at once: do the arms walk, does the body strike or only the arm, does a pose freeze, does a weapon cross the own face,
does a falling body hang over the floor, what still stands up from the dead.   node tools/tests/acting.mjs [only=rogue,ninja] [tell=1: every clip] [clips=swing1,die]
  walk, run    s: one round · arms L/R: how far the upper arms swing against the trunk, degrees · chest, hip: how far they turn · bob: cm up and down · face: how near a held thing comes to the head, cm · flap: how far front cloth stands out, degrees
               opp: how far each arm is from going with the opposite leg, degrees of a round (0 is right, 180 is a camel); -- where the arm hardly moves
  deeds        chest, hip: how far they turn (all three axes) · go: how far the hips travel, cm · step: the wider foot · still: the longest pause, s · face: nearest to the head, cm
  die          over: the widest gap between the lowest skin and the floor once the knees give, cm (and when) · up: what stands highest over the floor at the end · drop: when the last thing lies still
```

### `tools/tests/active.js`

```text
Start with an existing log. Only Auto may travel, answer, fight and turn in.
node tools/tests/active.js [class=paladin] [seed=7] [size=390x844] [area=ruined_temple] [ids=v_next,h_pot]
```

### `tools/tests/acts.mjs`

```text
What was made out of the words of src/lands/quick.js holds together, in every land at once, without a browser. Seconds.
  node tools/tests/acts.mjs             all lands          node tools/tests/acts.mjs fen_mother        one of them, and everything it is said to be too much like
Songs: no two places share lead, mode, beat and drone, whether the song stands in data/places.js or in the land's own index.js, and every lead and drone exists. Deeds: no two of a land are the same in shape and matter (a mistake), or in one of shape, matter and rhythm (said, not counted);
each is told .6 s before; whoever has one has the clip for it. Foes: every deed and every voice is there, the numbers are those of level 1. Rules and voices: they can be made.
```

### `tools/tests/afflictions.mjs`

```text
node tools/tests/afflictions.mjs — exercise the same packed instance buffer as combat.
```

### `tools/tests/afloat.py`

```text
afloat.py [classes] [least=20]: what floats beside a hero in mixed gear. Every class is dressed in eight mixes that show every piece of every suit once (the same as tools/review/mixes.js), and whatever touches nothing else within a
finger's breadth is listed: whose it is, how big, where. Nothing listed: nothing floats. The cure: tools/forge/loose.py.
```

### `tools/tests/again.js`

```text
Continue goes back to where one played last (src/ui/last.js): online heroes for whoever was online, this device's for everybody else; signed out it asks for the login, without a net it offers the heroes of this device.
The account service is played by this file: nothing leaves the machine. node tools/tests/again.js [part=last|net] [size=390x844] [shots=<folder>] [gpu=webgl]
```

### `tools/tests/ahead.mjs`

```text
The next place is fetched ahead once the guardian has fallen (src/game/ahead.js): every file it would ask for is there, for every place of the road; whoever saves data is left alone.   node tools/tests/ahead.mjs
```

### `tools/tests/alone.js`

```text
Auto is pressed, and nobody touches anything any more. A hero has to do everything there is to do: put on what is better, sell the rest, have things hammered, take on promises and keep them, go out, win, go on or go home, and never stand about.
  node tools/tests/alone.js                          three journeys and the button side by side, a minute and a half
  node tools/tests/alone.js part=road class=monk area=forsaken_wilds lvl=8 seed=9 secs=60 [v=1]     one journey: v=1 tells every stop of it
  node tools/tests/alone.js part=button [class=paladin] [size=390x844] [out=<dir>]                  a full bag, a full purse, and one press on the button in Herrington Hollow
```

### `tools/tests/anew.mjs`

```text
Is a hero made new from zero, or does something of his old self still lie under him? The owner, December 2026: "New written everything", "there should be NO OLD FILE TO LEAN ON", and that goes for everyone.
  node tools/tests/anew.mjs [heroes] [v=1: every old line]
  Measured against the last state before the overhaul (git, OLD): lines of his own file that are word for word the old ones, tables worked out for old deeds (<hero>_ward, _cover ...) that are unchanged, his old row in bearing.js, any file called _old or _was, and every movement, skill or sign he does not have himself but borrows from what all share. All must be 0. Needs the history of the repository.
```

### `tools/tests/ankles.mjs`

```text
Is any ankle broken? A boot that stays where it was while the man over it turns and sinks ends as a hose with a boot at its end. Against the shin: how far the boot is folded sideways (a man's bears some 35 degrees), how far it is twisted out of the way the knee bends (some 50), how far the shin leans forward over a sole that is flat (some 50, then the heel comes up).
And does a boot tremble: turn to and fro from one picture to the next, by more than 3 degrees each time. Every blow, hurt, skill and sign of every hero, both legs. No browser, a minute. The cure: `moves.ankle` and ankle() in src/anim/rig.js; what is left there is a boot that is not given a step in time (`steps` on the deed).
  node tools/tests/ankles.mjs [heroes] [v=1: the worst six of each] [only=Vengeance,slam: these deeds alone]        a movement fails when an ankle stands beyond 38, 58 or 58 degrees for longer than .08 s, or a boot turns to and fro more than four times
```

### `tools/tests/area.mjs`

```text
Builds many areas without a screen: every one must be walkable from the start to the guardian, with packs, light and no props in the doorways.
```

### `tools/tests/armoury.js`

```text
node tools/tests/armoury.js [classes=paladin,monk] [suits=0: only the first and the last suit]     the armoury (armoury.html): every hero in every suit, piece by piece too, and every move from first to last, without an error or a body that flies apart.
Two or three at a time, each with its share of the classes, take a minute or two; with nothing named it goes through all twenty.
```

### `tools/tests/arrives.mjs`

```text
Is the weapon there when it counts? At the instant of a hit the striking end has to be before him and look at the foe: not still up over the shoulder, not long past. And whoever leans on a staff has its foot on the floor.
  node tools/tests/arrives.mjs [heroes] [v=1: every blow with its numbers] [skills=1: every skill that strikes too] [up=30] [side=35] [win=.05]          no browser, seconds
For every blow the best picture within `win` seconds of its hit counts: the striking end (or the boot of a kick, or the other hand's weapon) no more than `up` degrees above the hand that holds it, no more than `side` degrees off the way he faces, and at least 35 cm before his hips. A cut from the side passes there for an instant: that is enough. Found by the critics of round 23: the axes stood 60 degrees up when the wound was already counted.
```

### `tools/tests/autoplay.mjs`

```text
node tools/tests/autoplay.mjs
Route every playable book in mixed logs. Simulate the fights and interactions
only after reaching their area. active.js also runs the real game loop.
Then whole lives from the first morning on: every offer taken as it appears, side quests
in the order they were taken, the main story only when none is left, and nothing jams.
```

### `tools/tests/away.js`

```text
Minimized, another tab on top, phone locked: does the hero fight on while nobody looks, and is everything in the picture when somebody looks again?
  node tools/tests/away.js                 all parts; part=desk|phone|travel|rules|lost for one of them. Each a minute or two with software graphics: run three side by side. gpu=webgpu for desk.
  desk    a desktop window is hidden: the game's clock keeps pace with the wall's, nothing is drawn, the sound goes on, the save is written
  phone   the same on a phone, and not one call reaches the card meanwhile      travel  a phone goes on to another land while hidden, and that land is whole on return (to=<place>; the train and the sanctuary paint on the card while they are built)
  long    minutes of play while hidden, as fast as it goes: quests, talks, the town, from land to land; nobody may stand about, and nothing may go wrong. area=herrington_hollow mins=6 phone=1
  rules   Auto off, an open panel and the setting "Waits" wait; "silent" plays on without sound; pause and play of the lock screen      lost  the card is taken away while hidden
The browser here cannot be minimized, so the page is told that it is hidden: no pictures come, and its own clocks beat once a second, as in a hidden tab of Chrome.
NOT tested by this, and by nothing else here: that iOS and Android really leave the page running. That needs a telephone.
```

### `tools/tests/badge.js`

```text
The party badge in play lies on nothing: name, gauge, map, seals, sticks, dock and a guardian's bar, at nine sizes, with the longest name, eight players, a slow connection and a message.
  node tools/tests/badge.js [out]     half a minute; with a folder it also takes pictures
```

### `tools/tests/bal.sh`

```text
All twenty at once, three browsers side by side: sh tools/tests/bal.sh [mins] [seed] [extra args]
```

### `tools/tests/balance.js`

```text
Lets heroes play the whole area alone, as fast as the clock allows, and says how it went.
  node tools/tests/balance.js classes=paladin,ranger mins=12 seed=3 lvl=1
```

### `tools/tests/banner.js`

```text
The Lancer's war banner, in the running game: it grows with Valor and never shrinks before it is spent, stays full while the Order rides, rolls up after; nothing goes through his head or the floor;
it goes with him over stairs, into another suit, into death and back; a conversation hides it; going to another land leaves nothing of it behind.   node tools/tests/banner.js [gpu=webgpu]
```

### `tools/tests/bench.js`

```text
The phone's own measure (`?bench`, src/render/bench.js) runs here: every part of a picture gets a number, none fails, and the game goes on afterwards at the size it had.
  node tools/tests/bench.js [gpu=webgl2|webgpu] [q=high] [size=440x956]
The milliseconds are those of a machine without a card and mean nothing; that every row is there and whole is what is tested.
```

### `tools/tests/bestiary.js`

```text
node tools/tests/bestiary.js [part=1/4] [ids=mourner,uc_rider]     the bestiary (bestiary.html): every enemy opens, and every move of each runs from first to last without an error, a number that is no number or a body that flies apart; the list and the portraits are whole.
All of them: part=1/4 ... part=4/4 side by side, two to three minutes. The page alone (tabs, search, slider, the next enemy, a link that is opened again): part=page, a quarter of a minute.
```

### `tools/tests/bites.mjs`

```text
Does the BLADE meet the foe? Two things are asked of the edge at once: that it leads the flight of the head (45 degrees at most, or the axe slaps; and no higher than 1.85 m, or it goes over his head; and no further than 42 cm beside the line to him, or it goes past him), and that it looks at him (65 at most: a level cut comes from his side and bites into his flank, so it cannot do both to the full). The foe stands before him. At the instant of the hit: how far the head of the axe is out before the fist, and how far the edge looks away from the foe (0: straight at him, 90: he gets the flat, 180: the back of the axe). And as long as the axe is still out there after the hit: does it go on looking at him? No browser.
A lance, a spear and a rapier (mainKind in src/data/hands.js) meet him with the POINT: the line of the shaft, from the fist through the head, must pass within 42 cm of him, between .35 and 1.85 m high, the head 30 cm or more before the fist. A mace, a hammer and a staff have no edge: only where the head is and how it flies is asked. A dagger may do either: go in point first (blade and way at most 50 degrees apart) or cut (edge 50 off its way at most, 75 off the foe; either edge, five of the six daggers have two), 45 cm out or more. A blow struck with the shield and not the weapon says `cuts: false` in its deed.
  node tools/tests/bites.mjs [heroes with axes: barbarian] [v=1: every blow] [near=1: at which hundredths round each hit it would pass] [when=1: at which second each blow would land best] [only=swing2 show=L: from picture to picture]
```

### `tools/tests/bloom.js`

```text
Compare all levels to Three on a real WebGPU device. Odd sizes, bright
asymmetric input and device replacement catch stale views, flips and clamping.
```

### `tools/tests/boards.py`

```text
Can one look through a shield at the man behind it? Every shield and buckler seen straight from the front, near, middle and far: the share of it where nothing looks at the foe, or only the strap of its back.
   . tools/meshy/env.sh; $PY tools/tests/boards.py [name...] [most=2.5]      half a minute. The cure: tools/forge/board.py
```

### `tools/tests/bones.mjs`

```text
Has every weapon a skeleton, and does it do as it should? node tools/tests/bones.mjs [weapon ...] [v=1]      half a minute; no browser
  in the file: every assets/models/w_*.glb has one skin, its root joint is called `grip`, every joint has a name of its own and lies in or by the model, `butt`, `grip` and `tip` follow one another along the haft, and every point is held whole. What is stiff hangs on `grip` to the last point; of what moves, every moving joint holds something and `tip`, `butt`, `grip2` hold nothing.
  in the game: what is stiff is drawn as a plain Mesh (a phone pays nothing for its skeleton), what has parts that move as one SkinnedMesh and no more; the joint `grip` lies in the fist of whoever carries it.
  what swings: hangs still beside a man who stands still, swings the same at 30 and at 60 pictures a second (6 cm on the average, blow and all: where a weapon turns over within five pictures, a plume may come to lie on the other side of the haft), never goes to and fro from picture to picture, and is where a number can say.
A model that fails after another tool has written it: python tools/forge/bones.py <name>
```

### `tools/tests/both.mjs`

```text
Both fists on the hilt: how firmly the second hand holds the grip through a blow (1 it holds, 0 it has let go), and why it lets go (sore: the wrist would break; else it cannot reach). node tools/tests/both.mjs <hero> [swing1 swing2 ...]
```

### `tools/tests/bounds.mjs`

```text
Could a man do that? What tools/tests/human.mjs asks of the heroes, asked of the people of Herrington Hollow (the owner, 30 December 2026: "make sure the animations look natural and don't move outside the bounds of the human body"). Every gesture of all 58 (anim/manners.js), every job they are at (live/folk.js) and the way over from the one into the next, sixty times a second: shoulder, shoulder blade, elbow, forearm, wrist, back, neck, hip, knee. The limits: src/anim/human.js; the wrist: 75 degrees bent.
  node tools/tests/bounds.mjs [npc_gems folk_bess ...] [part=1/3] [v=1: the furthest each joint goes]       without a browser, about half a minute a third
A fault: a joint more than 4 degrees beyond its limit for longer than .05 s.
```

### `tools/tests/builds.mjs`

```text
Raises all eighty builds on paper, dressed in the suits they ask for, and compares them.
  node tools/tests/builds.mjs          the verdict     v=1  every build     class=paladin
Paper is rough: tools/tests/fight.js build=0..3 plays them for real, and there the eighty lie closer together than here.
kill: how fast its skills, and everything that goes off by itself, wear down one enemy of its level (more is better). stand: how long it lasts. score: kill x stand^.6, 1 is the middle build.
```

### `tools/tests/carried.mjs`

```text
Is a hero drawn where he is, and does he lean into a curve, however slow the phone? rates.mjs has him standing; here he runs and turns while he strikes.
  node tools/tests/carried.mjs [barbarian ...]        v=1: every number
For 12, 15, 20, 30, 60 and 120 pictures a second: how far the figure is from the place he was told (cm), how far from the way he was told to look (degrees), and how far his hips lean at most against 120.
```

### `tools/tests/chest.mjs`

```text
node tools/tests/chest.mjs
Run the real scheduler, walking, reward rolls and pickup code without a renderer.
```

### `tools/tests/choice.js`

```text
Who draws, WebGPU or WebGL2? Everybody gets WebGPU who has it; every way it can fail must end in a game that runs on WebGL2, and be remembered for a week.
  node tools/tests/choice.js        under a minute; each case is a browser of its own
```

### `tools/tests/clash.mjs`

```text
Does what he holds in one hand go through what he holds in the other: axe through axe, blade through blade. Every corner of the one against every corner of the other, sixty times a second, in every deed, skill and sign of whoever carries a weapon in each hand
  node tools/tests/clash.mjs [heroes] [only=Howl,swing1,sign great] [v=1: every picture] [near=1.5: how many centimetres still count as touching] [at=.02: how many seconds are allowed] [part=1/2: half of the deeds] [wait=60: how many pictures he stands before each deed; he breathes, so try others]          a shield on the other arm: door.mjs; the weapon through its own man: inside.mjs
Written when the Barbarian's axes stood inside each other in twelve deeds and no test had a word for it (December 2026). Not judged: what hangs on the back or lies on the floor.
```

### `tools/tests/clean.js`

```text
Is a hero's armour seen? However much is struck out of them, never more blood than STAIN.most; half a minute later a light spatter; none in the bag, none in the town; and it is theirs again when the bag is shut.
  node tools/tests/clean.js [class=paladin] [size=956x440] [pics=<dir>: the bag, at once after the blows, half a minute later]        half a minute
```

### `tools/tests/clock.mjs`

```text
Exercise 30 and 60 fps scheduling against common refresh rates, a dropped frame, a hidden page and a change of pace.
  node tools/tests/clock.mjs
```

### `tools/tests/conversations.mjs`

```text
node tools/tests/conversations.mjs
```

### `tools/tests/cost.js`

```text
What a picture costs the card, as far as a machine without one can tell: every pass with its size, its samples and its draws, the millions of
pixels all passes fill together, what is computed, and how long the processor (which draws here in the card's stead) needs for a whole picture.
  node tools/tests/cost.js [gpu=webgpu|webgl2] [q=mid] [size=440x956] [dpr=3] [class=paladin] [area=ruined_temple] [lvl=12] [off=cast,shafts] [frames=12] [ua=safari] [passes=1] [shot=name] [js="S.S.visible = false"]
The time is that of a software rasteriser: it ranks what fills many pixels with long shaders, and says nothing about a phone's frame rate.
Compare one build with another, one `off=` with another, at the same size. passes=1 lists every pass of the last picture.
```

### `tools/tests/covered.mjs`

```text
Is the shield where a shield belongs when he strikes? Every blow, deed and skill of whoever carries one: the middle of the shield behind his hips, or its face turned to the rear, in the instants from .06 s before to .20 s after each hit.
  node tools/tests/covered.mjs [paladin ...] [v=1: every deed, the worst first] [whole=.2: whose face is behind the board for more than .2 s at any time of the deed, only named, no fault] [trace=swing7: where the shield is, picture by picture]      without a browser, about 15 s for all four
face: seen from where the game's camera stands (35 degrees to his left, 52 up) or from the critics' sheets (24 up), the board lies before his head for more than .08 s round a hit: a body without a head. behind: the middle of the shield further than 12 cm behind the hips; rear: its face looks more than 115 degrees away from the foe. Either for more than .08 s is a fault: his line of docs/briefs/weapons_in_hand.md says the shield stays between him and the foe. Deeds in which it is meant to go there: MEANT.
```

### `tools/tests/critters.js`

```text
The critters (src/live/vermin.js, species.js, made.js): every kind comes, crosses, is caught, gives something and is in the book; rats run out of a broken crate and away from a guardian who rises; small copies of a mad hero;
enough of them are seen in a walk; the Treasure Imp and Velscour's dare (part=old, happenings.js). node tools/tests/critters.js [part=kinds|doe|walls|herds|seen|old] [third=1/3] [class=paladin] [area=forsaken_wilds] [shots=<folder>] [gpu=webgl]
```

### `tools/tests/cull.js`

```text
Does the graphics card choose the same props as the processor would (WebGPU, render/gpu/cull.js)? While the hero walks by themselves, picture after picture, the lists the card made are read back and held against
the rules of Sight.sees and Sight.casts, worked out here for the same eye: every copy that is in the picture, every one that only throws its shadow into it, none twice, none that is gone, and what is known of each (its cut, its tint, when it was struck) as the game has it now.
  node tools/tests/cull.js area=forsaken_wilds class=paladin q=mid secs=20 size=390x844 zoom=1       about ten looks a second; along the way things are struck, broken and hidden, and the eye goes in and out
  areas=,forsaken_wilds,hanging_ossuary   several lands, one after the other        walk=5   that many times as fast through the land (the hero is set down along the way to its end)
Says how many were chosen, how many of them only for their shadow, and how many the old way (the processor, every step and a half, with 1.6 metres to spare) would have sent. 0 wrong, or it fails.
```

### `tools/tests/cutcost.mjs`

```text
What the saw (src/live/cut.js) makes of a model, and how long it takes: triangles before and after, how many of them are raw, six times by the clock, how long the edges of the model are.
  node tools/tests/cutcost.mjs t_crate t_urn        a second a model
```

### `tools/tests/deaths.js`

```text
Who kills the hero on whole walks, and why: Auto goes through a land hands off, area after area on the same ground, for so many minutes of the game; for every death the last seconds of it.
  node tools/tests/deaths.js area=amber_wastes class=barbarian seed=3 lvl=30 [mins=20] [last=6: seconds told of each death] [v=1: every blow of them] [quiet=1: only the sum] [old=origin/main: the same walk with every changed file of src as it was there] [if='C.life = 150': a line tried before he sets out; C his row in classes.js, h he, G the area, D scale.js]        a minute or two; two at once, no more
share: lives lost in a minute; by: who took how much of that, in lives; guardian: seconds each one stood; low: share of the time under two fifths of life. fight.js does not show this: there nobody walks from pack to pack with half his flasks gone.
```

### `tools/tests/dialogue.js`

```text
Exercise the actual choice cards for every quest, even in lands not yet open.
No saved character or world is needed. node tools/tests/dialogue.js
```

### `tools/tests/dodge.js`

```text
The dodge (src/game/hero.js, dodge): two in hand, each back after 4 s, safe for its first .22 s. Shift on the keyboard, a button over the strike on glass, the left stick pressed on a controller (tools/tests/hands.js); Auto uses it too.
  node tools/tests/dodge.js [of=monk,wizard] [size=390x844] [part=keys|all]
```

### `tools/tests/door.mjs`

```text
Does what one hand holds run through the shield on the other arm? The weapon as thick as it is (a mace's head, an axe's blade, a guard; until round 27 only the line of the haft was looked at, and the Paladin's mace went through his shield unseen) against every triangle of the shield, in every blow, deed, skill and sign, standing, walking and running, 60 pictures a second, no browser.
  node tools/tests/door.mjs [heroes: those with a shield] [v=1: all of them, not the worst five] [at=.05: how many seconds are allowed; a mace that is beaten on a shield touches it]. Told as well, but no fault by itself: in which deeds the weapon stands before the boards in one picture and behind them in the next, too fast to be seen inside          the cure: tools/motion/ward.mjs
```

### `tools/tests/edges.mjs`

```text
Does he hold his axes as an axe is held? Standing, walking and running: how far each haft points aside of straight ahead, how high its head is carried, and how far the edge leans from plumb. In every blow, all the way from where the arm turns round to where it comes to rest: does the EDGE lead, or does he slap them with the flat? And between blows, does it lie as in a hand (lying() in src/anim/edge.js)? No browser.
  node tools/tests/edges.mjs [heroes with axes: barbarian] [v=1: every blow] [show=swing4: one of them from picture to picture] [skills=1: his skills and signs too] [write=1: works out anew how the haft must lie for every hit, into src/anim/own/<hero>_edge.js: after every change of his blows, twice]
```

### `tools/tests/elbows.mjs`

```text
Is any elbow wrung to a thread? Between upper arm and forearm the skin bears a turn of some 100 degrees; beyond that it pinches like the paper of a sweet. Every blow, deed, skill and sign of every hero, both arms. No browser, a minute.
  node tools/tests/elbows.mjs [heroes] [v=1: the worst of each]        a movement fails when an elbow stands beyond 110 degrees for longer than .15 s, or at all within .05 s of its hit: that is the picture everybody sees (critics, round 24)
```

### `tools/tests/engine.mjs`

```text
Fast checks for combat buffer writes, burst caps, stale loads and storage failures.
  node tools/tests/engine.mjs
```

### `tools/tests/faces.mjs`

```text
Does anybody strike his own face? Plays every skill and every clip of every hero without a browser and measures how near what he holds comes to the middle of his head, the quickest turn of a hand or arm, and how long a pose stands frozen.
  node tools/tests/faces.mjs [paladin rogue ...] [lim=17] [do=slam,Dark_Pact: only these] [all=1: every clip, not only the near ones] [raw=1: without the rig's help]      about 5 s a hero, four at a time
```

### `tools/tests/fallback.mjs`

```text
Simulate a failed WebGPU startup before and after the first canvas access.
```

### `tools/tests/fallen.mjs`

```text
What the dying let go: does it lie flat on the floor, clear of the body, and near it? And his head: does the skull lie on the floor, not in it, with the face where it is seen? Every hero, no browser, a few seconds.
  node tools/tests/fallen.mjs [heroes]        up: how much higher one end lies than the other (a lance lies on its guard: .12 of the length); air: from its surface to the body, seen from above (less than nothing: it lies under or in him); far: from its middle to his hips (1.9 m, a long one half its length and a metre)
       jump: the furthest a thing goes in one picture after it is let go, metres (more than .25: something else still moves it)
       head: crown, how steeply it points down (-.3 and less: it is in the earth); face, how steeply the face looks down (-.6 and less: he has none); snap, the fastest turn in one picture, degrees
       boot: the fastest a boot turns against its shin in one picture once he has lain for .4 s, degrees (more than 4: a dead man's foot stirs; it whipped to and fro by 38 before 29 December 2026)
       seen: how much of his head the player sees from the game camera (fifty degrees up) when it looks at him from the side of his feet, and on the average of eight sides; under a third from the feet or under a half on the average: the breast arches over it, or a hood lies on it (worst=1 names the worst side too)
```

### `tools/tests/feet.mjs`

```text
Do the boots stay where they are put, and the foot of a staff too? A minute of every hero standing still, measured without a browser: node tools/tests/feet.mjs [heroes] [secs=60]
  skates: how fast a sole that is on the floor slides at worst (the limit is .10 m/s; a boot that is lifted and set down again may go where it likes) · steps: how often a minute it is lifted · under, over: how deep the soles sink, how high the lower one floats (mm)
  bobs: how often a minute the hips go up and down by 4 mm and more (a breath is 10 to 17 a minute, a sprinter's is 50) · staff: how far the foot of a set down staff wanders (cm; the limit is 5)
```

### `tools/tests/field-audio.js`

```text
Exercise the real mixer and both HTTP behaviours on a phone-sized viewport.
```

### `tools/tests/field-decode.js`

```text
Decode each unique slice using the browser's MP3 decoder, one bank at a time.
```

### `tools/tests/fight.js`

```text
How a fight feels in numbers: heroes of some levels, dressed as such heroes are, among enemies of their own level, for a minute and a half each.
  node tools/tests/fight.js classes=paladin,wizard lvls=1,10,30,60,100 secs=90 night=1 area=ruined_temple gpu=webgpu
  boss=1: straight to the guardian; the last column says how long it stood
ttk: seconds of life of an ordinary enemy once struck; elite: of a marked one; share: of a whole life lost in a minute; drunk: flasks; died.
```

### `tools/tests/first.js`

```text
The first quarter of an hour of somebody new: title, hall, Begin, and then nobody steers. They must begin in Herrington Hollow, be given a blessing, a task and two flasks, and leave for the first land by themselves.
  node tools/tests/first.js <outdir> [class]        three quarters of a minute; first.png is the first picture of the town
```

### `tools/tests/flesh.mjs`

```text
Does a weapon go through its own man, as thick as he is DRAWN? inside.mjs takes the trunk for a stick of 10 cm and the thigh for one of 5.5 (drawn: 11.3), and looks at the haft alone: it said 0 while an axe stood 11 cm deep in a breast (30 December 2026). Here the skin that hangs on each bone is laid out round that bone (hips, spine, breast, neck and head, both arms, both legs: 8 lengths by 16 sides, the middle radius of each field), and every point of both weapons, head, blade and haft, is held against it sixty times a second, through the deed and the way home.
  node tools/tests/flesh.mjs <heroes> [only=swing1,sign great,Massacre] [v=1: everything over 3 cm] [deep=5] [suit=barbarian_blood]        a deed fails when a point stands more than `deep` cm under the skin in three pictures running, or 9 cm in any. Left out: the forearm and hand that hold the thing, a thing that hangs on his back or has left his hand. A minute a hero. A shield: its board is a weapon like any other; the arm it is strapped to is left out
  The cure: a `narrow`, `palm`, `turned` or `folds` of a few degrees over just those pictures (src/anim/own/lend.js), or a later way home (`tail`); `node tools/motion/free.mjs` searches the smallest one.
```

### `tools/tests/flight.js`

```text
A whole flight through the Sky Lanes, from the mooring tower to the mooring tower, on auto-play and without anybody's help:
  node tools/tests/flight.js class=paladin seed=3 q=low lvl=20 size=844x390 secs=420 [plan={"tale":"mutiny","sky":"blizzard"}]
  shots=12,40,...  pictures at those seconds of the flight · parley=2,6 duel=3 reckoner=3,12  pictures so many seconds after an act began: <out>_duel3.png · hews=2 helms=3 the same for the dive and for the wheel
  do=<script before the first step> · wait=<what must be true before the clock starts> · from=duel starts with that act · says what happened, how often the hero fell, and every error. It exits with 1 when the flight is not over in time or when anything threw.
```

### `tools/tests/flinch.mjs`

```text
Whoever is struck gives way, and his weapon goes with him: how far trunk and head go over in every flinch, how far and how fast the weapon turns, how near its blade comes to his own neck. The Ninja's sword whirled round his fist and through his throat (round 25).
  node tools/tests/flinch.mjs [ninja ...] [v=1]      without a browser, half a minute for all twenty; v=1: every flinch, not only the faults
A fault: the weapon turns more than 90 degrees or faster than 2,400 a second, or its blade comes within 14 cm of neck or head and nearer than it stands there anyway; trunk and head together (the greater of the two) go over by less than 9 degrees; struck from the front (hurt, hurt2) the breast goes back, away from the blow, by less than 18 degrees or later than .2 s: "over" alone called a bow into the blow a good flinch, and what three critics saw was a hero to whom nothing happens. A lute has no blade and hangs on the man: it is let off, and looked at. hurt4 is the great one that staggers him: there the weapon may go where it wants.
```

### `tools/tests/flip.mjs`

```text
Does a boot jump to and fro? It leaps from one picture to the next and straight back, too quick to be seen as a step, and it looks like a fault in the picture. It happens where the hips sit very low over a boot and the knee is folded all the way.
Counted is a boot that goes further than 14 cm in one picture and 14 cm in the next and yet has hardly left its place (the two together less than six tenths of the longer one). It is taken where the boot is drawn, not where the leg was meant to reach. Every blow, hurt, skill and sign of every hero, both legs. No browser, two minutes.
The cure: three boots did it (Rogue: Shadow Dance, Executioner's Blade; Necromancer: pray), because thigh and shin turned over by half a circle once the heel was close under the hip; reach() in src/anim/rig.js no longer does that. What is found from now on is a deed's own: lift its hips by a hand (`root`), or give the boot a step (`steps`) before the hips come down on it.
  node tools/tests/flip.mjs [heroes] [far=14: so many cm count] [v=1: where the boot was, picture by picture]        SEED=3 before it throws other dice
```

### `tools/tests/flow.js`

```text
WebGPU liquid before the ground maps arrive, at tile boundaries, and with two consecutive spills.
  node tools/tests/flow.js
```

### `tools/tests/folded.mjs`

```text
Nobody crouches and nobody folds: how far every hero leans, how low his hips come and where his face looks, standing, walking, running and in every deed; and at the instant of a blow, is the weapon before him or behind him?
  node tools/tests/folded.mjs [heroes] [v=1: every fault] [table=1: every deed with its numbers] [only=swing1,Fury]          no browser, some seconds a hero
Faults: standing or walking with a trunk over 16 degrees (running 38) or hips under .90 of his height at attention (walking .84, running .80); in a deed a trunk over 42 degrees longer than .16 s, or hips under .74 longer than .30 s (.45 in a great stroke or after a leap); at the hit neither weapon nor other hand 15 cm before him.
low=1 measures those too (with table=1 only=hurt: how deep a flinch goes). Free of it: what lies, kneels, falls or lands (die, pray, wake, hurt, leap, slam, dash, whirl, roll) whatever turns head over heels, and whatever says `deep: true`. What reaches to the ground with his hands or his weapon (lifts a rock, drives an axe into the earth) says `reach: 50`: then a trunk may lean that far, and no further.
```

### `tools/tests/forearm.mjs`

```text
Does his own left arm, his right one, or a leg of his, come out through the painted side of his shield? The skin of the forearm (wrist to elbow, steel and all) and of both thighs and shins against the face of the board, in every blow, deed, skill and sign, standing, walking and running, 60 pictures a second, no browser.
  node tools/tests/forearm.mjs [heroes: those with a shield] [v=1: all of them, not the worst eight] [deep=.004: how many metres are allowed] [at=.05: for how many seconds] [knee=.03: the same for a leg] [legs=0: the arm only] [only=swing4,Zeal] [lean=1: also by how many degrees the board leans away from the arm]          ten seconds a hero. The cure is in go() of src/anim/arms.js: the board turns to lie along the arm
```

### `tools/tests/forge.mjs`

```text
node tools/tests/forge.mjs
```

### `tools/tests/given.js`

```text
WebGPU: things that go before they were ever drawn must not take with them what every shader shares. Two lands, fights, the bag opened and shut; any refusal by the card is a fault. About 45 seconds.
  node tools/tests/given.js [areas=forsaken_wilds,infernal_forge]
```

### `tools/tests/glide.mjs`

```text
Do the boots stand, or are they pushed about? How far the sole of each boot glides over the floor inside a blow, a guard, a flinch, and on the way home: under 3 cm high and quicker than half a metre a second counts. 60 pictures a second, no browser.
  node tools/tests/glide.mjs [heroes] [only=swing1,guard] [most=50: centimetres allowed for one boot in one deed; 100 for a skill, where he takes several steps] [skills=1: his skills too] [v=1: second by second]          ten seconds a hero. The cure: `steps` on the deed (steps() in src/anim/rig.js): which boot steps when; the other one stands
```

### `tools/tests/gpu.js`

```text
How long the graphics card works on a picture under WebGPU, with and without one of its own effects, in milliseconds (the middle of many pictures, and the slow end).
  node tools/tests/gpu.js class=paladin area=forsaken_wilds lvl=12 q=mid size=1280x720 secs=8 off=flow        both runs one after the other: everything on, then without `off`
  do=<script, G and APP at hand> runs when the land is there. Waits its turn for the card like twin.js, so nothing else draws meanwhile. Under a minute.
```

### `tools/tests/gpuall.js`

```text
Does WebGPU draw everywhere, at every quality? Goes through lands and scenarios, three pages at a time, and reports every shader or pipeline fault, a missing twin, and a black picture. Under a minute for the usual nine.
  node tools/tests/gpuall.js                                    nine lands that between them use every kind of shader, the qualities dealt out among them
  node tools/tests/gpuall.js q=high areas=iron_express,sky_lanes class=wizard secs=5 off=taa
```

### `tools/tests/gpulands.js`

```text
Does WebGPU draw every place there is? Goes into each, looks at the start, half way and at the guardian's, and any refusal by the card or a material without a twin is a fault.
  node tools/tests/gpulands.js [part=1/4: a quarter, four can run side by side] [areas=reedmaze,sunken_village] [shots=<dir>: a picture of each spot] [gpu=webgl2: the same places on WebGL2, to compare]
```

### `tools/tests/graces.mjs`

```text
How smoothly the people of Herrington Hollow go from one thing to the next (live/folk.js, anim/manners.js; the owner, 30 December 2026: "Make sure the animations have smooth transitions between them"). Everybody goes through all he does, twice, and is interrupted half the time in the middle of it; every sixtieth of a second hands, head and hips are measured.
  node tools/tests/graces.mjs [npc_weapons folk_bess ...] [v=1] [part=1/3]      without a browser, a minute for all; v=1: the worst of each
A fault: a hand, the head or the hips change their speed from one picture to the next by more than 2.2 m/s within a second and a half of a change (a jump); a hand goes faster than 5.5 m/s there; whoever sits rises more than 4 cm off the chair; a gesture nobody knows; somebody with fewer than eight gestures of his own; two people with the same row. (A mallet that comes down is meant to be quick, and is not measured.)
```

### `tools/tests/grade.js`

```text
node tools/tests/grade.js [gpu=webgpu|webgl2]
Hold the scene fixed. Isolate grain, lens, focus and bright scatter.
The central armour edge should stay sharp while the peripheral one splits.
```

### `tools/tests/grateful.js`

```text
Plays the fight with one of the Grateful to its end, with nobody at the reins, in about a minute of real time; says how long it took, how often the hero fell, which deeds were seen, and takes pictures.
  node tools/tests/grateful.js <outdir> lord=stairs class=paladin lvl=8 size=390x844 [area=<place>] [seed=5] [q=mid] [shots=6] [secs=420] [from=field|start] [press=1] [clean=1]
  lord=stairs,margravine or lord=all; class=paladin,wizard,ranger: one after the other. from=start: the whole walk to him as well; without it the hero is put down at the mouth of the field
  deeds=1: one picture of every deed, when it is said, and one when it lands
```

### `tools/tests/grateful_poses.js`

```text
The outlines of the Grateful: every deed in the moment it is announced (.45 s after it began), side by side, once as one sees it and once as a black shape; and his going down in eight moments. For the eye of whoever judges: can one deed be taken for another?
  node tools/tests/grateful_poses.js <outdir> lord=earl|all [part=poses,falls] [size=520x640]
```

### `tools/tests/grips.js`

```text
Every weapon, shield and off-hand thing of every class in the hand that holds it: is it where the hand is (or on the belt, if that is where it hangs), whole, and of a sane size?
  node tools/tests/grips.js [only=ranger,monk]
```

### `tools/tests/ground.mjs`

```text
The Countess means two things at once in the last third: is there always a spot that neither of them covers, and near enough to walk to? Every pair, wherever hero and lord may stand: 20,000 throws. No browser, two seconds.
  node tools/tests/ground.mjs [n=20000]
```

### `tools/tests/guardian.js`

```text
A guardian who fills up again whenever he is nearly dead: how long each round takes, and every stretch of 20 s in which the hero hardly hurts him, with what both were doing. For guardians that stand too long, fall too soon or get stuck.
  node tools/tests/guardian.js area=forsaken_wilds class=barbarian seed=3 lvl=13 [secs=60 of real time] [gpu=webgpu]        times: seconds of the game a round; idleMax: longest without a deed; inMax: longest the hero stood inside him
```

### `tools/tests/hafts.mjs`

```text
Is the haft IN the fist? Every hero with every weapon of the class, both hands: the hand is cut across the haft; round the haft there must be hand on nearly every side. No browser, some seconds.
  node tools/tests/hafts.mjs [heroes] [v=1: say them all] [air=1.2]        air: how far palm and fingers are from what they hold, on the average round it, in cm: a fist that stands round a haft like a ring round a pencil does not hold it, and there is hand on every side of it all the same. aslant: how far it lies out of the line of the knuckles (at most skew=25): at 38 the owner saw a man whose fingers were bent round nothing. open: the widest gap in the ring of palm and fingers, degrees (90 is a thumb's breadth; 150 and more: it lies beside the fist). LETS GO: in a two-handed blow the second hand is more than 10 cm off the haft for more than three pictures, in two of six tries (each begins at another moment of his breath)
```

### `tools/tests/hammers.js`

```text
The Paladin's storm of hammers, thrown without a pause for eight seconds, once for each thing it can be turned into (src/data/mods.js, src/game/hammers.js):
how often he throws, how many hammers fly, what it does to one foe and to six, that lightning ends in him, that patches burn and go out, that nothing is left behind. With pictures.
  node tools/tests/hammers.js [part=none,fire,bolt,ice,big,walk] [pics=dir] [t=.6,1.4,2.6,4,6] [cell=480x420] [zoom=.8] [walk=1: he walks while he throws] [q=mid]
```

### `tools/tests/hands.js`

```text
Every hand can play: two thumbs on the sticks, a finger that taps, a controller, in the fight and in every panel.   node tools/tests/hands.js [part=glass|feel|tap|pad|menus|reach] [shots=<dir>]
Real fingers are put on the glass (several at once, through the browser), and a made-up controller is plugged in. glass: sticks, both thumbs together, pinch, turning the phone. feel: the first moment after a hand comes or goes (the blow waits for its direction, a short press is one blow, Auto waits for a new hold, a card is taken when the finger lifts, a held skill comes again), and the hero is never behind the controls. tap: the floor and the foe. pad: title, hall, town, fight, questions. menus: the panels, the map, an unknown controller, and how one changes hands. reach: from the first thing in each panel the cross must lead to every other thing in it.
```

### `tools/tests/heard.js`

```text
Do the heroes speak when they should, and hold their tongue when they should?   node tools/tests/heard.js [class=paladin] [part=rules|clips|fight|hall] [secs=90]
rules: every event of the game by hand, on a clock of the test's own: what is refused, warnings once and again only after recovery, death before everything, Velscour and guardians first, open panels, town, the silent. clips: every recording of all heroes opens and is as long as its list says, and is really heard; not with the effects turned off.
fight: one hero on auto-play; what was said and when; never two at once, no call within eight seconds of the last, none twice running. 
hall: the real way in, with the real loudspeaker: whoever is chosen says so, the next one cuts them short, and in the Hollow they know the bells. A minute each; without part all four.
```

### `tools/tests/heights.mjs`

```text
heights.mjs [seeds=6] [kit=..] [part=1/3] [own=1: as if every land had a stair model of its own]: stairs and storeys of every land (src/world/heights.js). Nobody ever steps up or down more than a man can, every stair shows its face, everything can be reached, and there are stairs at all.
```

### `tools/tests/hitch.js`

```text
Does the picture ever stand still? Plays in real time on WebGPU and names, for every frame that took longer than 40 ms, what was made in it: shaders written, pipelines compiled, pictures and points sent to the card.
  node tools/tests/hitch.js class=barbarian area=forsaken_wilds lvl=20 q=mid secs=60 size=1280x720 [top=12: how many of the worst are listed] [cast=1: every skill of the class once, one a second] [why=1: what the script did meanwhile, by a profile, which itself costs a little] [gpu=webgl: the same on WebGL2, frames only]
  last line: how many frames over 40 and 100 ms, the worst, and how many pipelines were waited for. Waits its turn for the card like twin.js: numbers taken while somebody else draws are worth nothing.
```

### `tools/tests/hollow-ravens.mjs`

```text
Move the actual town bodies, including the reduced update rate outside the camera.
A beating wing alone is not a flight. Measure where the rendered root goes.
```

### `tools/tests/home.mjs`

```text
The way home: after a blow, a gesture or a sign the body goes back into its stand. Does something snap there? No picture shows it (bench.mjs holds the last one). node tools/tests/home.mjs [heroes] [v=1] [all=1: every movement of a hero, skills too, both hands; two minutes for all twenty]
  measured without a browser in the .7 s after the end: how fast the tip of what the right hand holds goes (limit 11 m/s) and how fast either hand (limit 5). A man who lets a staff come down does 2 to 8 and 1 to 4.
  Cure: the fifth value of poise() in own/<class>.js, the seconds in which the stand comes back (Monk .36), or let the blow go home in the arms of the stand.
```

### `tools/tests/hops.mjs`

```text
Does the point of a weapon jump in one single picture? What its far end travels in a sixtieth of a second, seen from his hips, against the three pictures before and the three after: more than 14 cm and more than two and a half times its neighbours is a hop that no hand made. whips.mjs sees arms that flicker and jerk.mjs the whole man; a lance of three metres hops by a foot when the wrist jumps by eight degrees, and neither saw it (30 December 2026). No browser, about fifteen seconds a hero.
  node tools/tests/hops.mjs [heroes: nobody named = all twenty] [only="Jump,slam"] [leap=33: how many cm out of line and back in one picture are too many]
```

### `tools/tests/how.js`

```text
Why the hero dies: plays a place alone and prints, for every death, the last seconds before it: life, mana, flasks, what struck and for how much, who stood how near (* a champion, ! in the middle of a blow).
  timeout 80 node tools/tests/how.js class=wizard seed=5 lvl=12 area=infernal_forge wall=50
```

### `tools/tests/human.mjs`

```text
Could a man do that without a surgeon? Every joint of every deed, blow, skill and sign, sixty times a second, against what a human shoulder, elbow, wrist, back, neck, hip and knee can do (the numbers: .claude/agents/human-physiologist.md). The owner, 29 December 2026: the swings looked "like he dislocates his shoulders".
  node tools/tests/human.mjs <heroes> [v=1: every joint of every deed] [only=swing1,slam] [at=slam: each joint picture by picture] [skills=0]        a deed fails when a joint stands more than 4 degrees beyond its limit for longer than .05 s; a jump of half a second into limits (dead, thrown about) is told by the word `limp` and only counts for back, elbow, knee and, once it is 14 degrees further than a living man can, the neck (a head was bent 132 degrees back over its own collar and the test had said nothing)
The arm is told as doctors tell it, seen from the breast: `lift` 0 hangs, 90 level, 180 upright; `behind` how far it points behind the line of the shoulders; `across` how far over the middle of the breast; `roll` how the upper arm is turned about itself (0 = the bent forearm looks ahead when the arm hangs, + inwards, - outwards). `blade`: above the level the shoulder blade and the collar bone rise with it, one degree in five at least, or the joint is out of its socket.
```

### `tools/tests/inside.mjs`

```text
Does what a hero holds run through his own body? The haft as a line from end to end against the bones as rounded sticks: the arm that holds it, trunk, head, thighs. Every clip he has (getting up and dying too), every skill and sign and the way home after it, standing, walking and running, 60 pictures a second, no browser, a quarter of a minute for all twenty.
  node tools/tests/inside.mjs [heroes] [v=1: all of them, not the worst five] [at=.05: how many seconds are allowed] [only=Boulder Toss,sign great: these alone]          the shield on the other arm: door.mjs
The other arm is taken as thick as it is with its cuff, from the shoulder to the hand, and the weapon there with its blade or head, not only the haft: until the critics' second round on the Barbarian (December 2026) an axe went through his elbow in two blows and nobody was told. In the third round it was his hip: the thigh was taken half as thick as it is, and the fist was not looked at.
Not judged: what is no longer in the hand. The dying let go of it (where it falls: fallen.mjs), a throw sends it off (`gone`), and whoever puts it away has it on his hip.
```

### `tools/tests/jerk.mjs`

```text
Nobody jumps from one picture to the next: how far hips and head go within a sixtieth of a second in every deed of every hero, against the pictures before and after it. Where two recordings are set together, or a pose is not where the recording was, he drops or leaps by a hand's breadth in no time at all: the Dragon Knight's hips fell 20 cm in one picture as she stamped (round 25).
  node tools/tests/jerk.mjs [dragon_knight ...] [v=1] [part=1/3]      without a browser, a minute and a half for all twenty; v=1: the worst five of each
A fault: hips or head go more than 10 cm further within one picture than in the one before it and the one after it.
```

### `tools/tests/lairs.js`

```text
Plays a lair on auto to its end and says how it was: how long, how often the hero fell and what it was that hurt him, which of its deeds were seen and how often, what was touched, what was said. And it takes six pictures. About a minute; the clock of the game runs as fast as the machine can.
  node tools/tests/lairs.js <outdir> lair=first_camel class=paladin size=390x844              lvl= (that of the lair)  seed=5  secs=420 (played, before it is given up)  q=mid  shots=0 (only the numbers)
  at=way,up,shake+2.4,turn1+3,storm+3,end+4      which moments: a deed's name (the first time it is done) and seconds after its beginning. way: 2.5 s after coming in; up: he gets up; turn1, turn2: the place changes; end: he has fallen
  from=2     begins in the second (or third) stage: his life stands just above the bound      soft=1     the hero cannot fall      life=.3     he has less life than he should: for pictures       class=paladin,wizard,rogue    one after another
```

### `tools/tests/lamps.mjs`

```text
No adapter needed. Exercise the two light-grid update paths, including a
short-lived flash, moving the grid, cached frames and a replacement device.
```

### `tools/tests/lan-crossplay.js`

No words at its head.

### `tools/tests/lan-lobby.js`

```text
Playwright end-to-end check. Use the offline transport to keep character selection,
early joins and simultaneous entry independent of any external signaling service.
```

### `tools/tests/lan-storage.js`

```text
Mobile file picker round trip on the actual helper origin. No renderer is needed for these dialogs.
```

### `tools/tests/lan.js`

```text
Run after npm ci in tools/lan. Use the game's normal Playwright install.
The desktop opens the real title and hall, then seven independent connections take the other seats.
```

### `tools/tests/landed.mjs`

```text
Does he stand when he has struck? Every blow, skill and sign from the hit on: how high the soles are over the floor, how high the lowest point of the weapon is. A boot that hangs still in the air (over 5 cm, slower than .35 m/s, longer than .14 s) while he ought to stand on it is a fault, and so is a man who has both off the floor longer than .12 s after the hit.
  node tools/tests/landed.mjs [heroes] [v=1: every fault] [deed="great,swing3": a table of these, every .04 s: left and right sole, weapon, height of the hips, all in cm]          no browser, a few seconds a hero
```

### `tools/tests/lesson.js`

```text
Is the breaking of things explained (src/live/lesson.js)? A new hero, the first quiet moment: a ring and a hand on something that breaks, the hero on Auto waits for it, a real tap breaks it; then the sweep, with a real finger drawn over the rest; after that it is never shown again. Nobody who does nothing is held up for long.
node tools/tests/lesson.js [size=390x844|844x390|1280x720] [by=touch|keys] [area=forsaken_wilds] [class=paladin] [shots=<folder>] [gpu=webgl]
```

### `tools/tests/lib.js`

```text
Shared by every headless script: a static server on a free port and a Chromium page with WebGL.
```

### `tools/tests/limp.mjs`

```text
Does anybody limp? Walk and run of every hero, armed, the stride cut into its two halves (left boot ahead, right boot ahead): how high head and hips are carried in each. Three critics saw the Lancer sink 18 cm on every second step (round 25); `upright.mjs`, which takes the mean of a whole stride, had not.
  node tools/tests/limp.mjs [lancer ...]      without a browser, a few seconds for all twenty
A fault: the head is carried more than 5 cm lower over one half than over the other or more than 7 cm at the same moment of both steps, dips more than 5 cm deeper in the first strides after standing than later, goes up and down by more than 18 cm in the walk, 26 in the run, or one step is more than 5 cm longer than the other (boot to boot at their furthest, the mean of some twenty; the leather is measured, not the bone: round 27 saw 1.35 m and .97 m where this test had looked at heights only, round 28 saw 1.29 to 1 where it had looked at ankles).
```

### `tools/tests/locktop.mjs`

```text
Is a pistol the right way up when it speaks? The lock belongs on top and the trigger guard below, from just before the shot until the recoil is over. The aim says where a barrel looks and nothing about how the forearm rolls: found by the critics of round 23, both pistols of the Gunner lay on their backs.
  node tools/tests/locktop.mjs [heroes: gunner] [v=1: every shot with its numbers] [before=.05] [after=.12] [least=.6]          no browser, seconds; every blow, cast, throw, skill and sign
Measured: the pistol's own top (its x, tools/forge) against the way that is up for a barrel that looks where this one looks: 1 on top, 0 on its side, -1 upside down. A barrel that points steeply at the sky or the floor, and one that hangs at rest behind the front of him, is not judged.
The cure: moves.lock in own/<class>.js (rig.js, wrist(), then keeps the lock on top), and a forearm that lies nearly in line with the barrel (fR and hR to the same side): the wrist leans the barrel away from a forearm that comes to it from the side. A hand whose pistol has been thrown or put away (gone) is not judged while it is empty.
```

### `tools/tests/look.js`

```text
Stills of the train, car by car or beat by beat: node tools/tests/look.js out=v size=390x844 dpr=2 seed=3 q=high cars=0,1,2 zoom=1 foes=0 lead=14 pre="G.train.plot={}"
  each='[["name","script: G, APP, h, GO(car, dx, dz) are at hand",steps],...]'  one picture after each script; pictures go to tools/tests/out/<out>_<name>.png
  pre="G.train.plot={}" takes the story out (otherwise jumping to a car sets off every beat before it); docs/briefs/train_state.md has scripts for each beat
```

### `tools/tests/looks.js`

```text
Every skill of a class, and its two signs (what is worn, the signature, the great stroke), cast in the real game, without drawing: no look may throw, none may leave anything behind, none may cost too much.
  node tools/tests/looks.js paladin [vampire ...] [gpu=webgpu] [--probe: a stand-in look for every skill, to test the caster itself]
```

### `tools/tests/lost.js`

```text
The graphics card is taken away in the middle of a fight, on WebGPU: does the game come back by itself, twice in a row, with everything in the picture, and can one still travel afterwards? mobile.js asks the same of WebGL2.
  node tools/tests/lost.js class=paladin area=forsaken_wilds q=mid to=gallows_road [times=2]        pictures: tools/tests/out/lost_0.png (before) lost_1.png ... lost_away.png. Use slow=1 for software graphics.
  fixed=1 size=390x844 area=ruined_temple steps the same fight around each loss, without entering a dialogue or advancing during screenshots.
```

### `tools/tests/loud.js`

```text
Is every recording of the pack as loud as the sound it takes over from? The game was mixed with instruments and samples; a recording that is three times as loud would tear that mix.
  node tools/tests/loud.js            FAILS for every one that is more than 5 dB off (what a gain cannot cure without clipping is only told)      part=1/3: a third of them      write: sets the gains in src/data/sounds.js
Measured as ears weigh it (K-weighting), the loudest fifth of a second; the airs over their whole length. A name nobody had before is measured against what stands in for it (ALIAS), else against a blow.
```

### `tools/tests/madness.js`

```text
Madness and what else came back from the first Velscour: does it fill, is it let out only by a hand, is a blow worth two and are the legs twice as fast, does it end; do ambushes arrive in all four ways and
die like anybody else; does a cursed chest hold for three waves and then pay; has every trait of a pack its trick.   node tools/tests/madness.js part=mad|ways|full|curse|traits gpu=webgl   shots=<folder>: pictures
```

### `tools/tests/manner.mjs`

```text
What the critics saw and no number did (round 33): people who tread on the spot while they talk, a greeting with a straight arm and a flat hand, a hand meant for the ear that lies on the mouth. Every gesture of everybody in Herrington Hollow, and of Homunculus, from the first picture to the last.
  node tools/tests/manner.mjs [npc_gems folk_bess ...] [part=1/3] [v=1]      without a browser, half a minute for all
A fault: a boot that is lifted more than 5.5 cm (a heel that comes down once when the weight goes over is 4 to 5), or wanders more than 14 cm from its place, in a gesture that does not need the legs (LEGS in anim/manners.js); an arm all but straight (under 35 degrees at the elbow) held out between level and steep for more than .4 s, one arm alone (what was called a salute lasted .7) (the first half second is still the work before it: Percy has a hand at his door); a clap whose palms stay more than 9.5 cm apart; a fingertip that should be at the ear and is not on its own side of the head.
```

### `tools/tests/mobile.js`

```text
Mobile WebGL and memory regressions. node tools/tests/mobile.js [low|mid|high] [area]
"route" in place of an area measures the same five full loads without the context tests.
```

### `tools/tests/motion.mjs`

```text
Measures how bodies move, in the running rig: node tools/tests/motion.mjs [old=1] [tell=1] [only=paladin,hymn_husk]
  slide  how fast the part of the sole that is on the ground skids over it, m/s, walking and running (0 is perfect)
  pop    the fastest any limb turns from one sixtieth to the next while standing, walking, hitting and being hit, in degrees (over 60 is a jump cut)
old=1 measures the same bodies with the recordings taken away.
```

### `tools/tests/name.js`

```text
Is somebody new asked for a name, and is it theirs from then on?
  node tools/tests/name.js                                    the rules of names (seconds), then a new hero at 390x844 and at 844x390 side by side, a minute
  node tools/tests/name.js part=play size=1280x720 [class=monk] [out=<dir>]     one size alone, with real fingers and real keys, and pictures if there is an outdir
  part=rules     only what may be a name, and what is offered
```

### `tools/tests/night.js`

```text
A whole night in a castle, from the bell to the dawn, on auto-play and without anybody's help: node tools/tests/night.js class=paladin seed=3 q=low lvl=20 size=844x390 secs=520
  shots=12,40,...  pictures at those seconds of the night · each=[["name","script"],...]  · do=<script before the first step> · says what happened in every assault, how the gate and the people fared, and every error
  ram=3,9 dawn=4,8 dark=5  pictures so many seconds after the first look at that assault, at the dawn, at the last darkness: <out>_ram9.png
  It exits with 1 when the night is not over in time, when nobody was left, or when anything threw. pictures: tools/tests/out/<out>_<second>.png
```

### `tools/tests/online-login.js`

```text
Lightweight browser coverage for account setup, cookies and password forms.
Use local PHP with synthetic mail. No requests go to the production service.
```

### `tools/tests/online-solo.js`

```text
A real game in a touch viewport with the PHP service and captured test mail.
```

### `tools/tests/outlines.js`

```text
node tools/tests/outlines.js [gpu=webgpu] [q=mid]
Read the actual pass on a plain background. Two overlapping enemies must have a boundary,
but two pieces of the same hero must not. No campaign, random encounters or timing needed.
```

### `tools/tests/outlines.js`

```text
node tools/tests/outlines.js [gpu=webgpu] [q=mid]
Read the actual pass on a plain background. Two overlapping enemies must have a boundary,
but two pieces of the same hero must not. No campaign, random encounters or timing needed.
```

### `tools/tests/outlines.js`

```text
node tools/tests/outlines.js [gpu=webgpu] [q=mid]
Read the actual pass on a plain background. Two overlapping enemies must have a boundary,
but two pieces of the same hero must not. No campaign, random encounters or timing needed.
```

### `tools/tests/pace.mjs`

```text
Does anybody patter? How long a round of two steps takes each hero and how long one step is, at his own walk, at 2.2 m/s, as he begins to run and at 5 m/s. A man takes .9 s when he is quick and a whole second when he is heavy, and nobody is quicker on his feet walking than running.
  node tools/tests/pace.mjs [heroes]        the cure: GOES in src/anim/bearing.js, or walk and step in his own file, then tools/tests/upright.mjs (a step too long for the leg bends the knees)
```

### `tools/tests/paint.py`

```text
Does a model look as if it belonged here? Measures how it is painted and built and holds it against everything of its kind that is already in the game.
  . tools/meshy/env.sh; $PY tools/tests/paint.py                 every model there is, and the middle and the edges of each kind   (a minute)
  . tools/meshy/env.sh; $PY tools/tests/paint.py <name> ...      these models: what is outside the usual, and which way to go
  ... --write                                                    writes the bands down again (docs/look/bands.json): only when the critics have passed a whole round
L lightness, S saturation, R roughness, M metal: the 10th, 50th and 90th hundredth of the painted surface, by area. n: how strong the relief is.
```

### `tools/tests/painted.js`

```text
node tools/tests/painted.js webgl2|webgpu — draw every attachment and a wisp
through the game shaders on pale and dark ground, without a campaign.
```

### `tools/tests/panels.js`

```text
From one panel to the next with the bar of six, every one after every other one: nothing of the one before may go on (keys, moves, a pulse, a mist), and no error.   node tools/tests/panels.js [size=390x844]
Counted in the page: listeners on the window, pictures asked for, boxes watched. A panel must always count the same, and the closed game the same as before.
```

### `tools/tests/paws.mjs`

```text
Do paws, hooves and talons stay where they are put? Every four-legged beast, the raven, the hydra and the turret standing for 40 seconds, looks about, idles and all, measured on the skin itself, without a browser: node tools/tests/paws.mjs [beasts] [secs=40] [why=1: every moment a paw floats, sinks or slides, and what it was doing]
  slides: how fast the lowest point of a paw that carries slides over the floor at worst (m/s; the limit is .05) · sinks, floats: how deep the skin of such a paw goes under the floor and how far its lowest point is above it at worst, against the limit of 1 cm (what the model itself brings along counts too)
  steps: how often a minute a paw is lifted and set down again · breath: how much the ribs widen, in per cent of the body · A paw that a clip has taken off its spot (scraping, scratching, washing) is not judged: it is meant to move
```

### `tools/tests/perf.js`

```text
What a phone has to carry: plays a while without waiting for the picture, then draws a few frames and counts.
  node tools/tests/perf.js class=paladin area=ruined_temple q=mid size=390x844 dpr=3 lvl=20 secs=14 [prof=1] [budget=1] [tex=1]
Prints: what was fetched before the first step, card memory (textures, buffers, targets), draws and triangles by kind for the picture and the
shadow, how many programs, and milliseconds of script for a step of the game and for handing over one picture (the machine here has no card,
so the time the picture itself takes says nothing and is not printed). prof=1: where the script's time goes. budget=1: exit 1 over the limits below.
```

### `tools/tests/pets.mjs`

```text
Measures how the pets move, in the running rig: node tools/tests/pets.mjs [only=beast_wolf,raven,minion] [tell=1]
  slide  how fast a paw that is down skids over the ground, m/s, at the own speed of each gait (0 is perfect; under 0.1 passes)
  pop    the fastest any limb turns from one sixtieth to the next, in degrees, through every gait, start, stop, turn, clip and blow (over 60 is a jump cut)
  sunk   how deep the lowest point of the body goes into the ground, and floats: how high above it it hangs while it should lie or stand on it, cm
  ms     what one update costs, thousandths of a second
```

### `tools/tests/phone-host.js`

```text
An iPhone or an iPad hosts four, against the local PHP service (needs php; docs/online/TESTING.md).
  node tools/tests/phone-host.js part=hall|fight|room [device=iphone|ipad|land] [area=ruined_temple] [shots=<dir>]     each about a minute; run them side by side; with shots= it also takes pictures, and the hall then takes minutes
  hall    the real menus: both offer hosting for four, the invitation goes out by the share sheet, the screen stays on, a page hidden in the hall keeps its room, three guests sit down and a fourth is turned away
  fight   four heroes in one land; hidden it fights on and the guests go on getting pictures by the relay; whoever "Waits" tells the guests; what a step of the game costs with four heroes and with one
  room    the room runs out while the phone sleeps: it stands open again under the same code, and somebody comes back in the middle of the fight
The guests are real links with thumbs, without a page of their own (a guest's page: lan-lobby.js --online).
NOT tested by this: that iOS keeps the page running behind another app, heat, Safari itself. That needs a telephone.
```

### `tools/tests/pickup.js`

```text
node tools/tests/pickup.js [390x844|844x390|1280x720]
Use the canvas input handlers and the game clock. Keep unrelated fights out
of the test and control the rolls so both empty and full jars are exercised.
```

### `tools/tests/pieces.py`

```text
Is everything a whole suit has in one of its pieces? On 31 December 2026 170 of 180 suits had lost skin when they were cut up, whole upper arms of it, and one looked through whoever wore pieces of two suits.

    python tools/tests/pieces.py [suit ...] [part=1/3]          no name: all 180, a minute; numpy and scipy

Also: each class's first suit has a body under it (cuts.under), long hair of its own is a part by itself with a back for the coat under it (cuts.hair, cuts.back), and the far level has the same parts as the near one.
The cure: tools/forge/zones.py, recast.py and loose.py, with tools/forge/under.py, from the suit as it was before (git).
```

### `tools/tests/play.js`

```text
Plays the game without waiting for the picture: steps the clock as fast as it will go, reports what happened, and takes pictures along the way.
  node tools/tests/play.js class=paladin secs=60 shots=10,25,40 size=1280x720 lvl=1 seed=3 q=low
  do=<script, G and APP are at hand>  runs before the first step, eval=<expression, G and h>  is printed at the end
```

### `tools/tests/pop.js`

```text
Does whoever stands there stand out from what lies behind them, without a line round them? Measured in frozen pictures of fights, before (no POP, no pools) and now.
  node tools/tests/pop.js areas=amber_wastes,gallows_oak class=paladin size=390x844 [pics=<dir>] [gpu=webgpu] [q=mid] [light=place,grey,figure,edge,key times]
edge: how far the lightness just inside a body lies from the lightness just outside of it (0..100, the mean along all edges); body, place: lightness of both; black: the darkest twentieth of the bodies; pale: the share of them that is nearly white.
form: how much light and shade there is inside the bodies (the spread of their lightness): a black smudge on a light floor has an edge and no form. stand: both together (the root of edge² + form²).
A pale floor (PALE) is asked only for no loss, and says so.
Fails if `stand` did not gain a tenth, or if what was black has turned grey, or if more than 3 % more of them is pale (the owner: "washed out").
```

### `tools/tests/portal.js`

```text
The way out waits for an answer: a hero who stands in the open portal must not be taken while "Three doors" is asked, and goes once it is answered.   node tools/tests/portal.js   (half a minute)
```

### `tools/tests/poses.mjs`

```text
How well does a hero pose? What docs/style/posing.md asks for, measured without a browser: weight on one leg, hips against shoulders, a bend from the foot to the head, the face up to the game's camera, and what is held seen beside the body and not in front of it.
  node tools/tests/poses.mjs [heroes] [blows=1: the picture of the hit in every blow too] [faces=1: who looks at the floor after a blow, a skill, a sign] [v=1: both hands and the worst side] [try="{keys:[...]}": another poise than the written one]      about 2 s a hero
```

### `tools/tests/push.js`

```text
Does the first blow go where the thumb points, however slow the thumb is? Every hero, an enemy on the right, a push to the left.   node tools/tests/push.js [ranger,vampire] [part=1/3]
The strike does not wait for the thumb longer than 90 ms, but until it falls it turns to it (src/game/hero.js, late). A made-up finger, exact to the picture, says where: at once, after 60 ms, two pictures after the blow has begun, and never (a tap: the nearest, and at once). Asked is where the blow falls and who is hurt by it, not where it was meant to go.
```

### `tools/tests/quests.js`

```text
Plays quests in the game itself, with nobody at the reins: takes them, goes where they lead, does what they want, and photographs every step. What cannot be finished in time is a fault.
  node tools/tests/quests.js <outdir> quest=v_list,v_goat size=390x844 class=paladin       pictures of everything that is said and done (about a minute each)
  node tools/tests/quests.js <outdir> book=vale shots=0 part=1/3                            a whole book without pictures, only whether it can be done; three parts can run side by side
  pick=1: the second card at every choice. kind=1: foes fall at a touch, so that only the quest is tested, not the fight (always on with shots=0). seed=5. file=<path>: a book that does not lie in data/quests yet
```

### `tools/tests/quests.mjs`

```text
Every book of quests (src/data/quests) read by an examiner: is each quest whole, does each line fit on a phone, does everything it names exist, can it be done from one end to the other, and does it keep to docs/QUESTS.md and docs/STORY.md.
node tools/tests/quests.mjs [book ...] [list=1] [all=1]: only these books; list=1: a table of all quests; all=1: say every fault, not the first forty. Seconds.
```

### `tools/tests/quickacts.js`

```text
What quick deeds look like (src/lands/quick.js): a foe does one after another to the hero in a real land, and there is a sheet of three pictures of each: told, the moment, after.
  node tools/tests/quickacts.js                                 24 deeds that show every shape once with another matter
  node tools/tests/quickacts.js land=fen_mother                 every quick deed of a land (its folder in src/lands), by the foe who has it
  node tools/tests/quickacts.js one='{"shape":"line","of":"roots","n":3}'      one that is only an idea yet; several: [{...},{...}]
  shapes=1: every shape in one matter (of=ice); matters=1: every matter in one shape (shape=spot)
  area=forsaken_wilds  foe=<kind>  size=560x420  at=.6,.1,.55 (share of the warning, seconds after the blow, seconds after that)  out=quickacts  rows=6  boss=1  zoom=1  steep=1 (on the stairs: area=moonlit_necropolis)
  dodge=5: no pictures; each deed so many times at a hero who only stands there and at one whom auto-play leads: how often it finds each of them
Sheets go to tools/tests/out/<out>_1.png ... It ends with 1 if anything threw or a deed told less than .6 s before.
```

### `tools/tests/quickrules.js`

```text
What the ready rules of src/lands/quick.js do, and whether auto-play knows them: each of them is laid over a real land for some seconds, with foes about, and played. A line for each; then once more without the fight, for a sheet of three pictures.
  node tools/tests/quickrules.js                              every kind there is, each of another matter
  node tools/tests/quickrules.js land=fen_mother              the rule of a land (its `only`), as it stands
  node tools/tests/quickrules.js one='{"kind":"wave","of":"brine","every":12}'        one that is only an idea yet; several: [{...},{...}]
  area=forsaken_wilds  class=paladin  secs=34 (of the game, for each)  size=560x420  out=quickrules  rows=6  seed=3  lvl=20  steep=1 (on the stairs: area=moonlit_necropolis)
hits: how often the rule itself struck the hero; still: the longest he stood on one spot with nobody near; led: how many seconds auto-play was on its way because of the rule. It ends with 1 if anything threw or he stood still for more than 9 s.
```

### `tools/tests/rates.mjs`

```text
Does a deed look the same on every screen? Each deed is played at 30, 60, 120 and 240 steps a second, and what he holds has to point the same way in all of them.
  node tools/tests/rates.mjs gunner [lancer ...]      no name: everybody who is new from zero (src/anim/own/all.js)
A pose at the very edge of what a wrist gives, or two recordings joined while an arm is far apart in them, may fall to one side at 60 and to the other at 120: then a test that counts in fine steps sees a good shot and the player
sees the pistol beside the cheek (the Gunner's Rocket Launcher, 1 January 2027). The cure: fold the forearm less, or a key of its own on the way there.
```

### `tools/tests/recoil.mjs`

```text
Exercise the real title springs without a renderer. node tools/tests/recoil.mjs
```

### `tools/tests/renderwork.js`

```text
Count graphics commands during a repeatable burst. This is a workload comparison. Queue waits and scripted updates make it unsuitable for timing.
  node tools/tests/renderwork.js [gpu=webgpu|webgl2] [off=compact] [wide|tablet] [shot=temple] [frames=5]
  wide selects the Wizard in the Forsaken Wilds at high quality, landscape. Otherwise use the Paladin in the Ruined Temple on mid.
```

### `tools/tests/rests.mjs`

```text
Do the dead lie still? A body that has come down may not lift its breast again (critics' round 56: ten of twelve did).
  node tools/tests/rests.mjs [names] [part=1/4] [v=1]        every fall of every enemy on two legs: how steeply the trunk lies (hips to neck, degrees over the floor) when it has come down and until 1.6 s after the clip; a fault is a trunk that had come down and ends steeper than 20 degrees: he sits
```

### `tools/tests/ribbons.mjs`

```text
Does what hangs on a weapon hang: how long a link of a ribbon, pennant or strap stands up (more than 20 degrees above level) while the weapon itself moves slowly (less than 4 m a second at its point). Two critics saw the Dragoon's pennant stand on its root after every landing (round 15).
  node tools/tests/ribbons.mjs [heroes] [only=Comet Dive,swing1] [v=1: every deed] [pole=2.5: try another roundness of the haft] [ring=100: how far the ring lets it turn, in degrees] [wait=.2: seconds it may take to come down]
```

### `tools/tests/ride.js`

```text
Rides a place from end to end alone, as fast as the machine can: cars, banners, deaths, what hurt the hero and how much (in whole lives).
  timeout 60 node tools/tests/ride.js class=paladin seed=3 lvl=12 wall=50 [area=iron_express] [q=low] [max=900 game seconds] [shots=1] [eval=<expression>]
```

### `tools/tests/rigid.mjs`

```text
Is every weapon stiff? A weapon never bends, stretches or skews, whatever the hand does; nor does any part that hangs on one. node tools/tests/rigid.mjs [heroes] [v=1] [all=1: with every weapon that has parts that move, not only with his first]
  measured without a browser, sixty pictures a second, every deed, walk and run: each thing in either hand is a stiff body, so its three axes stay square to each other (skew, degrees) and as long as they were (stretch, per cent).
  A hand bone that is scaled unevenly and turned skews what it holds: that is what looks like a lance that bends. Also said, and no fault by itself: how far a weapon turns inside the closed fist (pivot).
```

### `tools/tests/road.mjs`

```text
The road and what a hero wears on it, on paper: one land after the other and never a leap in level, no place locked for good to anybody (heroes from before the road was put in order
among them), every place on every Night near the level of the hero who enters it, and on Auto what is better is put on where it was found.
  node tools/tests/road.mjs
```

### `tools/tests/room.js`

```text
How much room do pictures take on the card, and how long does it take until one can play? On WebGPU, with and without `squeeze` (or whatever `off=` names).
  node tools/tests/room.js area=forsaken_wilds class=paladin q=mid size=390x844 [off=squeeze] [secs=6]        pictures: tools/tests/out/room_with.png, room_without.png. Every texture the page asks the card for is counted, and taken off again when it is thrown away.
```

### `tools/tests/roster.mjs`

```text
node tools/tests/roster.mjs
```

### `tools/tests/scale.mjs`

```text
Plays every class to the top on paper: a hero of each level, dressed as such heroes are, nailed as the planner nails them, against enemies of that level.
  node tools/tests/scale.mjs            the table and the verdict       v=1  every class
kill: seconds one hero's ordinary round of skills needs for one ordinary enemy; stand: ordinary blows of one enemy the hero can take, all told.
```

### `tools/tests/seams.mjs`

```text
Blow upon blow, as the game plays them: does a boot slip where one blow runs into the next? glide.mjs looks at each blow from the stand; here each begins out of the one before it, at the moment the game begins it (perform() in src/game/cast.js). A sole under 3 cm high of which no touching point stays, quicker than half a metre a second, counts; a boot that turns on its ball does not slide. 60 pictures a second, no browser.
  node tools/tests/seams.mjs [heroes] [most=25: centimetres allowed for one boot in one blow] [v=1: second by second]          a second a hero; no name: all twenty. The cure: `steps` on the blow that follows, first the boot that has furthest to go
```

### `tools/tests/sense.mjs`

```text
Does a blow make sense? Every blow, skill and sign, moment by moment: how far apart are his boots, is what he strikes with before him when it lands, where is his shield meanwhile, does the weapon trail behind him afterwards, does he look at whom he strikes, does he freeze. The owner saw what no test and no critic had said: the Paladin's sixth blow, legs apart, wide open, the mace hanging behind.
  node tools/tests/sense.mjs [heroes] [v=1: every deed that is doubted] [deed="swing6,great": a table of these, every .04 s] [json=1]          no browser, ten seconds a hero, four at a time
It names doubts, not faults: a leap, a whirl or a throw may do what a blow may not. Look at each in bench.mjs before you touch it.
```

### `tools/tests/shape.mjs`

```text
Reads the shape of a model without a browser: attributes, triangles, distances, box. For tests that need the mesh itself (wreck.mjs).
```

### `tools/tests/shelf.js`

```text
Does a second visit start from what the first one kept (sw.js), without the network if need be, and does it notice a new edition?   node tools/tests/shelf.js
```

### `tools/tests/ship.mjs`

```text
The deck of the Sky Lanes, laid out without a screen: the same twice, every spot within reach, nobody past the bulwark, room to fight, boats that do not lie in one another, and every tale told to its end.
  node tools/tests/ship.mjs            [map: any word prints the deck]   the layout is src/world/skyship.js; the flight itself is played through by tools/tests/flight.js
```

### `tools/tests/shiver.mjs`

```text
Does a weapon shiver? Two rules that each undo what the other did send its point to and fro from one picture to the next; no single picture shows it (the yellow line of bench.mjs does: it zigzags). node tools/tests/shiver.mjs [heroes]
  measured without a browser: four turns back in five pictures running, each at more than 1.5 m/s, is a shiver. Deaths, and what is out of the hand, do not count. Cure: find the rule that answers to its own last picture (rig.js: draw, wrist, swivel, hold); a rule must begin at nothing, not at a jump.
```

### `tools/tests/siege.mjs`

```text
The castle of Thornwick Motte, laid out without a screen: the same twice, every spot within reach, nobody out by anything but the gateway (and, once the wall is down, the hole).
  node tools/tests/siege.mjs            [map: any word prints the yard]  the layout is src/world/siege.js, drawn by world/ramparts.js, played by live/siege.js; the night itself is played through by tools/tests/night.js. Also: no two of the company move or strike alike, nor like the brood
```

### `tools/tests/silhouette.py`

```text
What hangs in the air beside a hero in mixed gear, seen from eight sides while he walks and runs (his outline from behind is the one from the front, so four are drawn).
    python tools/tests/silhouette.py [class ...] [least=12] [far=2.5]      -> piece, how large (cm2), how far off (cm), how often of 32 looks, and where it lies in the suit at rest (x, y, z from and to). Threads under 1.5 cm do not count as a hold
    rungs=1: the other kind: thin strips of a skirt that run level from leg to leg under the hem, with air above and below (each end touches a leg, so the outline calls them held). Columns as above, far = how thick at most (cm), long=8 how long at least (cm)
    write=1: puts them on the list tools/forge/offcuts.json, which python tools/forge/loose.py <class ...> --last then takes off
```

### `tools/tests/skins.py`

```text
No model may ship with an empty, black or one-coloured skin: a bake that failed leaves exactly that. And no body whose points hang on nothing, on a bone that is not there, or whose shin, foot or arm holds
nothing while its twin on the other side does (then the limb hangs on the skirt and the foot walks alone).
   python3 tools/tests/skins.py [name...]      every .glb in assets/models, or the ones named
```

### `tools/tests/smash.js`

```text
Things that break, in the game itself: a finger breaks what it touches, at once; what is cut fits what stood there; ten at once cost no long picture; and the hero alone breaks little.
  node tools/tests/smash.js                      a finger: taps, a stroke over several, ten at once, what flew into the bag
  node tools/tests/smash.js auto=90 seed=3       lets the game play itself so many seconds and counts what broke, in a fight and outside it
  node tools/tests/smash.js look=t_crate,t_urn out=<folder> size=390x844 [area=] [zoom=] [near=1: the eye on the thing, no interface]    pictures of a thing: before, .1, .3, .8 and 3 seconds after the finger
```

### `tools/tests/some.mjs`

```text
Only some lands, for the tests that go through all of them: LANDS=black_wood,charcoal_camp node tools/tests/walls.mjs 3        (kits, as in src/lands/bring.js). Without LANDS: every one, as ever.
Whoever has only built a land need not wait for two hundred others; whoever has touched the engine (src/world, src/lands/quick*) must test them all.
```

### `tools/tests/songs.js`

```text
The soundtrack in the running game: every place has its song and every song a place; from one to the next they cross without a hole, a guardian cuts in and lets go, a song begins again after its end, and a missing one is replaced.   node tools/tests/songs.js
```

### `tools/tests/soon.js`

```text
How soon is it explained that things break (src/live/lesson.js)? Several first walks on Auto, each with a player who taps the jar 1.2 s after being shown it: when the tap was shown, when the sweep, and what lay in the rings. Fails when one never comes within five minutes of the game, when the middle time is over two minutes, or when the sweep is no wider than its own rings.
node tools/tests/soon.js [size=390x844] [walks=6] [from=0] [area=ruined_temple] [class=paladin] [secs=300]        ten seconds a walk; it is chance who comes along, so one late walk says nothing and the middle of many does. Before 30 December 2026: 287 s in the middle, and 11 of 24 never
```

### `tools/tests/sounds.js`

```text
The owner's recordings in the running game.   node tools/tests/sounds.js [class=paladin] [area=gallows_road] [secs=40] [part=paper|rules|play|old]
paper: every clip of src/data/sounds.js lies there and none is left over, every foe's voice and every place's air is known or told as missing, every name a call in src/ uses can be heard.
rules: a skill plays recorded casts and impacts, with recorded accents on later hits; an unknown clip breaks nothing; the shelf stays under its limit; the air runs into itself; a room that is told to be quiet stays quiet for recordings too, but for the boots.
play: auto-play with the loudspeaker on: what was heard, how much of it recorded, what no recording was there for. old: with ?sounds=old not one clip of the pack is asked for.
```

### `tools/tests/speaks.js`

```text
A real rise, in the real game: does Velscour come, once for every level, with a new line each time, and does he wait when he should?   node tools/tests/speaks.js [size=390x844] [class=paladin]
Experience is given to the hero as a kill gives it. Checked: every rise brings one line and its level on the plate; three at once come one after another; he waits for a question, an open panel, a living guardian; a line cut short before anybody could read it is said again; a phone turned while he speaks; every one of the 1,500 lines fits in three rows; he can be told to hold his tongue; a scar counts as a rise; the deck is remembered when the page is closed; the canvas is empty and nothing is left on the page when he is gone; he can speak with sound on without a fault.
```

### `tools/tests/spike.js`

```text
Which steps of the game take too long, and who in them: node tools/tests/spike.js <class> <seconds> <level>     (measure on a machine that does nothing else)
```

### `tools/tests/squeeze.js`

```text
The pictures of models, packed by the card while they load (src/render/gpu/squeeze.js): how far is what the card reads from what was put in, and how long does it take?
  node tools/tests/squeeze.js [models=a,b,c] [raw=<folder>: the blocks for phones as files, for a second opinion from another decoder]      half a minute. BC7 is read back through the card itself, ASTC with the small decoder below.
  part=order: does a phone light its creases the right way? They lie in light and alpha there; here the desktop is made to keep them so too, and the same moment must look the same. (It once did not: everything was lit from below, and only a phone would have shown it.)
  Asked for: colour 36 dB, creases 36 (35 on phones: a block that needs two lines has only four steps on each there), shine 34 at the least, for every picture; on average 41 (BC7) and 38 (ASTC).
```

### `tools/tests/stance.mjs`

```text
How wide does a hero stand and go? The way between his ankles, across the way he faces and along it, against the length of his leg; where the boots and the knees point; ready to fight and at peace, no browser.
  node tools/tests/stance.mjs [heroes: all] [v=1: every number, not only the faults]          four seconds a hero. A man in armour walks with 12 to 32 cm between his ankles, runs with 2 to 28, and stands with 26 to 60 across and never more than nine tenths of his leg in all; a boot points out 72 degrees at most and its knee goes with it, 30 beside it at most. The cure: moves: { track } in his own file (treadle() in rig.js), kL kR in his poise
```

### `tools/tests/stands.mjs`

```text
How do the enemies stand? Measured without a browser, half a minute each: node tools/tests/stands.mjs [names] [secs=30] [lands=1: those of the lands too]
  apart: from ankle to ankle, side by side, in cm of a body of 1.80 (the limit is 58; more is a split) · pitch: how far the breast leans forward (35 for who is no guardian and not low on purpose) · twin: how alike left and right are held, 0 to 1 (over .97 is a doll)
  skates: how fast a sole on the floor slides, m/s of a body of 1.80 (.12) · snap: how fast a hand moves at worst as he stops walking or has struck, m/s of a body of 1.80 (only printed: with speed taken from him in one picture, which the game never does)
```

### `tools/tests/stowed.mjs`

```text
What is put away, does it hang where it should? A hero whose weapon hangs at the hip and whose shield hangs on the back when nobody is about (own/<class>.js, peace), in every suit, with every weapon and every shield he can carry and in mixed suits, while he stands, walks and runs. No browser, about half a minute.
  node tools/tests/stowed.mjs [heroes] [v=1: say every one]        IN HIM: the haft lies more than 2 cm under cloth or steel; THROUGH: something of him comes more than 2 cm out of the front of the shield, 3 in a mixed suit (every triangle of him, his arms too, drawn on the shield's own face, a finger's breadth to a cell); OFF: the shield does not lie on him. Measured is the middle distance from its face to his back over the shoulder blades (|x| < 13 cm, from 26 cm below the chest's own point to 10 above it), and how much of that is air: how near the first thing under its upper half and the first under its lower half come to its face, standing or at any moment of a stride. More than 10 cm in the middle, of which more than 3.5 are air while he stands or 7 while he goes (it swings by as much with every step): that is daylight one sees from the side, and nothing carries it. Pauldrons that stand far back, an elbow or a thigh that swings out behind him hold it further off, and that is no fault of the seat (v=1 says how far, at the worst moment); STRAP: he has a shield on his back and no strap it hangs on; ARM: his own arm goes through the haft; SHIELD: the haft goes through the shield; GOES BY: how the change is made is wrong (a blow finds his hand empty, or he never comes to rest)
```

### `tools/tests/strewn.mjs`

```text
What stands about and breaks in the places that are laid by hand (train, ship, siege, town): how many, how many kinds, how many on top of another, and how many stand where no way opens when they go.
  node tools/tests/strewn.mjs [seeds=3]        a second. The other lands: tools/tests/wreck.mjs
```

### `tools/tests/struck.mjs`

```text
What a hero holds while he is struck from the front (hurt, hurt2): does it hide his face, does it go through his own leg, does an arm turn over? A chest that goes back takes the arms along: a door rose before the face, a rapier went through its own thigh, and the Ninja's arm rolled by 180 degrees in one picture. Three critics saw it (round 30); inside.mjs, whose thighs are thin sticks, did not.
  node tools/tests/struck.mjs [heroes] [v=1: every one, not only the faults]      without a browser, ten seconds for all twenty
A fault: more than half of the face lies behind what he holds for longer than .08 s, seen from in front or from his front left at the height of a man's eye; weapon or staff is more than 2 cm inside thigh or shin (8.5 and 6 cm thick) and 3 cm deeper than it is while he stands; upper arm or forearm turns by more than 60 degrees from one picture to the next. The cure: `CLEAR`, `LOW` and `SHOVE` in src/anim/heroes.js.
```

### `tools/tests/stuck.js`

```text
Plays until the hero has died a few times in one spot, then tells second by second what happens there: who, how far, how much it has left, what the hero does.
  timeout 100 node tools/tests/stuck.js class=ranger seed=11 lvl=12 area=infernal_forge [n=5 deaths] [secs=20]
```

### `tools/tests/style.mjs`

```text
node tools/tests/style.mjs          does what is written keep to docs/style? Colours, faces and sizes of the interface, forbidden words, dead links between the papers, files too large for a phone.
Faults make it fail; "known" are old sins with a place in this list: take one out when it is mended, never add one to get through.
```

### `tools/tests/surge.mjs`

```text
Does anybody surge? Over an evenly passing floor the hips of a man who walks or runs keep their place within a hand's breadth; who is drawn 58 cm fore and aft once a round looks dragged on a rope (the Paladin, critics' round 8).
  node tools/tests/surge.mjs [class] [v=1: moment by moment] [lim=12: cm]
It comes from a recording made on the spot whose speed was read wrongly: tools/motion/pack.py, belt() and plant().
```

### `tools/tests/swarm.js`

```text
GPU readback for the ordered particle draw. Crosses 32-bit words, partial groups, the end of the ring and a gap between pictures.
  node tools/tests/swarm.js
```

### `tools/tests/syntax.mjs`

```text
Every module, really parsed: `node --check` lets module syntax errors through in a .js file. Also: every relative import must exist and export what is asked of it.
```

### `tools/tests/tablet.mjs`

```text
Run with node tools/tests/tablet.mjs. Real Stage sizing, no WebGL context required.
```

### `tools/tests/taunts.mjs`

```text
What Velscour says at a rise (src/data/taunts.js): exactly 1,500 lines, all different, all true at any level, all short enough for a phone; and the deck deals every one before any comes again.
node tools/tests/taunts.mjs [old=<path to src/data/taunts.js of the first game>]: with old= also that none of them, nor anything near it, was said there.
```

### `tools/tests/tent.js`

```text
node tools/tests/tent.js [gpu=webgl2|webgpu]
Read the actual HDR inputs. Reconstruct the old nine-sample tent on the CPU
so a shared error in the two production shaders cannot pass by agreement.
```

### `tools/tests/three.mjs`

```text
Lets node find `three` where the game keeps it (vendor/). `import './three.mjs'` first, then the game's modules by `await import(...)`: static ones are linked before this has run.
```

### `tools/tests/throne.js`

```text
The Throne Above on auto: one form of the fight, all four, or what comes after it. Says how long it took, how often the hero fell and what it was, what was done how often, what a finger could have touched, what was said; and takes pictures. About a minute.
  node tools/tests/throne.js <outdir> form=1 class=paladin size=390x844      form: 1 to 4, all, end (the people come up)      lvl= (that of the place)  names=12 (how many are on the tablecloth, for end)  finale=dynasty|eclipse|cathedral  flag=l_sleeve_open,v_laid (what has happened before)
  door=1 he has come in by the salesman's door, before the story has: the short ending (with form=end)      at= may also be a line of the last scene: stands, relief, reads, turns, row, thursdays, knees, breakfast, coat; sits, go
  at=way,up,pour+1,turn1+3,pass+4      which moments: a deed's name (the first time) and seconds after it began. way: 2.5 s after coming in; up: he speaks; turn1, turn2; pass: the form is over      shots=0: only the numbers (quicker)
  soft=1 the hero cannot fall      life=.3 he has less life than he should      secs=300 played before it is given up      seed=5  q=mid      class=paladin,wizard,rogue one after another      step=30 pictures of the clock a second
```

### `tools/tests/title.js`

```text
node tools/tests/title.js [width] [height] [touch]
```

### `tools/tests/title_render.js`

```text
node tools/tests/title_render.js [width height [low]]
Fixed steps, same animation and seed at every size. Count all draws (including
the waves, shadows and mirror) between updates. A readback blocks until the
frame finishes, so elapsed time is a diagnostic, not a device FPS estimate.
```

### `tools/tests/town.js`

```text
Herrington Hollow, tried the way a player would: every panel opened and used at levels 1, 40 and 100, then a visit nobody steers, from the gate to the portal.
Before that its walls: water is poured into the square, and none of it may get out except by the road.
With area=<town> the same for any other town (lands/quicktown.js): its own keepers, its own people, and what shuts it is the end of its ground.
  node tools/tests/town.js [area=herrington_hollow] [levels=1,40,100] [class=paladin] [size=390x844]
```

### `tools/tests/towns.mjs`

```text
Towns out of words (lands/quicktown.js), without a picture: every plan with every dial at its ends, and every town that is in the game, over several seeds.
  node tools/tests/towns.mjs [name of a plan or a town] [draw=1]
Asked of each: is it shut all round? can everybody be reached, and every keeper within 25 s at a walk? does one pass the great thing? does any house stand between the eye and whoever keeps it? does every keeper have a house? is it like no other plan?
```

### `tools/tests/travel.mjs`

```text
Exercise the game bodies rather than sampling keys. Includes the actual bow geometry.
```

### `tools/tests/tree.mjs`

```text
The Flayed God must be sound: baked as drawn, all of one piece, every word of it understood, nothing too close for a thumb, everything within reach of somebody.
  node tools/tests/tree.mjs
```

### `tools/tests/turned.js`

```text
A phone from the title to Herrington Hollow, turned on its side again and again: what the page and the card hold, and that neither grows with the turning.
The owner, 30 December 2026: a white screen and a reload before leaving the town, sooner when the phone was turned. WebGL2 kept every picture twice (313 MiB unpacked beside 303 MB on the card).
  node tools/tests/turned.js [gpu=webgl2|webgpu] [q=low|mid|high] [turns=6] [out=dir]        four minutes; gpu=webgl2 is what a phone gets (render/gpu.js, RUNGS)
Counted here, not asked of the browser: bytes of every texture and renderbuffer made and deleted (WebGL2) or created and destroyed (WebGPU), and the pixels of every ImageBitmap that is still open.
What it cannot tell: what a real phone does with that memory. It tells when somebody makes it worse.
```

### `tools/tests/turns.js`

```text
What the plain blow of every hero can be turned into (src/data/turns.js, src/game/turns.js): three ways each for the nineteen without the storm of hammers, from level 3, 10 and 18. On paper: the skill is there, free and the hero's own,
every dust, mark and element exists, no two ways look alike or share a name, the card has room. In the game: each of the 57 is set off once among six foes; it hurts somebody, never sets itself off again, and leaves no job behind.
  node tools/tests/turns.js [of=ranger,wizard] [pics=dir] [gpu=webgpu] [q=mid]
```

### `tools/tests/twins.mjs`

```text
Do two deeds of one hero end in the same picture? unique.mjs compares what is written down; this plays every deed without a browser and compares what is SEEN from the hit on (0 to .32 s after it):
where head, chest, hips, elbows, hands, knees, feet and the far end of the weapon are, seen from the hero. Every deed against every other one: plain blows, common deeds, skills with all their variants, signature and great stroke.
The hit is written down by hand and often a little beside the stroke, so one of the two may begin up to .12 s later; but then only while both are far from the stand (twice `lim`): on the way home everybody is alike.
Printed: the pairs nearer than `lim` centimetres to each other, the nearest first; those are doubles, and the test fails. Only told: relatives (variants of one skill, the three plain blows), and which poses are nearest at the blow itself.
  node tools/tests/twins.mjs [necromancer wizard ...] [lim=14] [v=1: the nearly alike too (4 cm more), and for every deed the pose at the blow that is nearest to its own]      about 2 s a hero, four at a time
Why 14: of the pairs three critics called doubles in the Paladin of round 10 (3b68d6c) and wanted cured, the farthest lies at 13.3 (Guardian Angel = great stroke) and the first at 3.5 (signature = third swing); at 17 begin those where half the picture is another one (Crusade = Beacon of Valor: both hold the mace up).
Not seen: the later blows of a chain (only its first hit; the later ones are told of at the blow itself), which way a shield, a book or a jar in the left hand is turned (only where the hand is), and whether two heroes are alike.
```

### `tools/tests/unique.mjs`

```text
No two skills of the game may look, move or sound alike. Every look is played dry (no picture) and written down: its gesture, its solids, arcs, sigils and
strands with their matter and colour, its sounds. Then all are compared. FAILS when two are too near. The two signs of every class (`signature`, `ultimate`) are
played and compared as well, with each other and with all skills; a book without one of them FAILS.
  node tools/tests/unique.mjs [class,class] [--near 12] [--all: classes without a book count as failures]
```

### `tools/tests/upright.mjs`

```text
Does anybody crouch? The owner: "NONE OF THE CHARACTERS SHOULD BE CROUCHING LIKE THAT." Nobody stands, walks or runs with bent knees and low hips; a deep pose belongs to a blow and is over with it.
  node tools/tests/upright.mjs [heroes] [v=1]        browserless; for each hero the height of the hips (share of what they are with straight legs) and the bend of the straighter knee, standing, walking and running
```

### `tools/tests/v2ship.mjs`

```text
node tools/tests/v2ship.mjs      does the upload to velscour.com/v2/ do what it should, and never more? Against a real sftp-server on a throwaway folder: no network, no login, half a minute.
```

### `tools/tests/veil.js`

```text
The interface goes while Auto plays, and comes back at a touch; the lock lets through only what one catches in the world; the page is as high as the glass of an iPhone; a finger need not hit exactly.
  node tools/tests/veil.js                       all of it, 390x844
  node tools/tests/veil.js size=844x390 notch=1 lie=thumbs hold=tap out=<folder>      another glass, other hands; out: pictures (shown, faded, locked, settings)
  node tools/tests/veil.js part=glass|fade|lock|reach      one of them; part=line out=<folder> q=low|mid|high kind=crate: pictures of the line round what breaks, in a heap, while one bursts, with a critter
```

### `tools/tests/verdict.mjs`

```text
What a phone shows while it plays decides what it gets next time: node tools/tests/verdict.mjs
The half-minute count (clock.js, Verdict) and the ladder (gpu.js, RUNGS, climb, rung): up after a minute at sixty with the whole picture, down when a new rung does not hold or when it is too slow at its smallest.
```

### `tools/tests/vigil.js`

```text
What there is to do while it plays itself (src/live), counted: the game runs fast and unseen, nobody touches it (or somebody taps whatever they see, tap=.6 of the time).
  node tools/tests/vigil.js classes=paladin,wizard secs=300 tap=0 lvl=12 area=ruined_temple
Every column is how often per ten minutes. gold, xp: what the hand adds is the difference between a run with tap=0 and one with tap=.7.
```

### `tools/tests/voices.mjs`

```text
The recordings of the heroes on paper: has everybody a list, does every skill, sign and event of the game have its cue under the name it bears in the game, does every cue have its clip and every clip its cue?   node tools/tests/voices.mjs
Seconds. Whether they are said at the right moment: node tools/tests/heard.js. Who has no recordings yet is named, and is not a fault.
```

### `tools/tests/walk.js`

```text
One whole walk through a land on auto-play, as fast as it goes: how it ended, how often and where the hero died, how long the guardian stood, the longest standing still. If the guardian stood over 130 s, a line about both every eight seconds.
  node tools/tests/walk.js area=forsaken_wilds class=barbarian seed=3 lvl=6 [size=390x844] [gpu=webgpu] [last=4: only the last four rooms] [secs=158 of real time at most]        two to three minutes, last=4 one
```

### `tools/tests/walls.mjs`

```text
Is there a wall wherever a wall should be? Builds many areas of every land without a screen and walks round every edge of every floor:
  1. every side of every floor tile that has no floor beyond it carries a tall wall, a low one, a fence or a railing
  2. every tall wall ends in a post, so that no two walls ever meet in an open corner
  3. the low walls are really there: looked for in the mesh itself, every quarter of a metre along, never lower than a shin
  4. nobody can walk through one, and every model that is named exists
  5. a deck, a railway car, a gangplank (src/world/hull.js) has no tiles for its edge but an outline: that is walked round in the same way
  node tools/tests/walls.mjs [seeds=12]      TRIAL=1: only the trial lands of tools/trial
```

### `tools/tests/watchers.js`

```text
node tools/tests/watchers.js    Hold the title art and the game independently.
Check the gaze on a phone and desktop, first render, fades, cleanup and bypass.
```

### `tools/tests/wayside.js`

```text
Plays the waysides (docs/WAYSIDES.md) in the game itself, with nobody at the reins: puts the hero down some steps away from one, lets him do about it what he does, says how it ended, and takes three pictures: when he sees it, in the middle of it, and what it leaves.
  node tools/tests/wayside.js <outdir> way=wall,lamps class=wizard size=390x844 lvl=12     a few seconds of real time each; without way= all of them; part=1/3: a third
  d=1: what comes of it the other way (abel: whose lid was shut).
  other=1: the other end, the one auto-play does not choose. walk=1: nobody does anything about it; the hero walks past, and nothing may be left behind or stand in the way. film=2: a picture every two seconds. shots=0: none. area=, seed=, far=11 (where he starts), strong=100, weak=100: a hero so many times too strong, too weak
```

### `tools/tests/webs.mjs`

```text
Finds skin that tears into webs when a body moves, in the running rig: node tools/tests/webs.mjs [only=paladin,golem] [out=webs.json] [min=250] [part=0/3]
Every body walks, runs and strikes. A triangle is a web while one of its sides is 2.4 times and 5 cm longer than it was made. Printed: the most web at one moment, square centimetres,
when that was, and between which bones. calm=1: only the twelve seconds of a hero who stands still, which the player looks at longest. low=1: the same for the far level. snip=1 adds the scraps that hold a sleeve or a hand to a hip or a leg to assets/models/snips.json, and the loader (core/glb.js) leaves them out: once without and once with low=1, one process at a time. LOOK at the suit from behind with and without its line (judge.js suit=...): a wider rule once cut every stretched scrap, the numbers were lovely, and the Totem Master's coat had a black hole under the arm. out= keeps the corners of every such triangle, for tools/forge/mend.py. Fails if a body shows more than `min`.
```

### `tools/tests/weight.mjs`

```text
Has what he holds a weight, and has he? Two things no other test asks: (1) is the weapon snatched home, inside the blow, after it has struck: the speed of its far end from .12 s after the last hit to the end of the way home; (2) does he fall quicker than things fall: the speed of hips, breast and head in every death against a free fall from the highest place each has been in. 120 pictures a second, no browser.
  node tools/tests/weight.mjs [heroes: all] [most=34: metres a second for the way home; a skill 44] [fall=1.75: times a free fall] [skills=1: his skills and signs too] [v=1: all of them]          five seconds a hero. The approved Paladin: 5 to 33, and 1.3 to 1.7. The cure: an earlier `home` with a longer `out` and `soft`; for a death, the keys between standing and knees further apart
```

### `tools/tests/whips.mjs`

```text
Does an arm flicker? How far forearm and hand turn from one picture to the next, seen from the chest, in every clip, sign and gesture of every hero (motion.mjs sees the joints one by one: three small jerks are a big one). No browser, a minute.
  node tools/tests/whips.mjs [heroes] [lim=70: degrees a sixtieth of a second]
```

### `tools/tests/whole.mjs`

```text
Is every hero whole at every moment of every deed? One number that is not a number (a foot written with four numbers between feet of three) and he is gone from the picture until he dies.
  node tools/tests/whole.mjs [heroes: all]          no browser, half a minute for all twenty; every clip, every skill, both signs, at 30 and at 60 pictures a second
Found on 28 December 2026 by armoury.js ("reaches Infinity m"): the Totem Master's Earthen Wall.
```

### `tools/tests/workshop.js`

```text
node tools/tests/workshop.js — the real touch UI and save path without a running battle.
```

### `tools/tests/world.mjs`

```text
The world map holds together, and nothing from the first game was forgotten.   node tools/tests/world.mjs   (set VELSCOUR to its checkout to compare names)
```

### `tools/tests/worldmap.js`

```text
The map screen on a desktop and on a phone both ways: every land opens, every place can be read, names and cards stay on the screen.
  node tools/tests/worldmap.js [shots]     (shots: saves pictures to tools/tests/out/map_*.png at twice the size)
```

### `tools/tests/wreck.mjs`

```text
Things that break (src/live/cut.js, src/data/brittle.js, src/world/gen.js), without a browser, in seconds:
  1. every model of the table cuts: its skin is there before and after within 1%, no piece is half of it, none is empty, every number is one, and the triangles stay within bounds
  2. every land has at least eight kinds of them and its rooms ten to twenty-five, a stack here and there, and one can still walk
  3. what falls out of two hundred lands, counted   node tools/tests/wreck.mjs [only=t_crate] [lands=200] [part=1/3]   LANDS=black_wood: only that one (some.mjs)
```

### `tools/tests/wreckcost.js`

```text
Where the time goes when ten things break in one step: the ten together, every step after it, and which function of live/wreck.js and its neighbours took how long (total/calls/longest, in ms). Three rounds: the first also pays for what is done for the first time.
  node tools/tests/wreckcost.js [q=mid] [area=...] [seed=3]        a minute, two on a busy machine
```

### `tools/tests/wrists.mjs`

```text
Does anybody hold a hafted weapon with a broken wrist? A fist lies across the haft: seen from the elbow, the haft leaves the hand at 60 to 90 degrees to the forearm, at the very most 40 (hanging, the fingers let go a little) and 105 (cocked back). Measured in every picture of standing, walking, running and every deed. No browser.
  node tools/tests/wrists.mjs [barbarian] [skills=1] [v=1: every deed] [low=40] [high=105]
```

## Bringing a batch home (`tools/bring`)

### `tools/bring/bring.sh`

```text
bring.sh <folder of the worktree> <title> <body.md>  ($S: a scratch folder all builders share; $PY: the Python with numpy and Pillow): main merged in, shared files joined, quick tests, pushed, pull request, merged. Stops at the first thing that is not right and says so.
```

### `tools/bring/join.py`

```text
join.py <repo>: the files that every land adds a line to are joined by themselves when two lands meet: relief.json key by key, papers and lists by keeping both sides. What is left in conflict is named.
```

### `tools/bring/slot.sh`

```text
slot.sh <command...>: at most $N heavy jobs at once on this machine, whoever starts them; waits for a free place
```

## Making: bodies, suits, things, paint (`tools/forge`)

### `tools/forge/apron.py`

```text
A short apron that lies on the lap. Cut from one skin with trousers and belly it folds into the groin in every squat, whatever it shares between hips and thighs.
    python tools/forge/apron.py <suit> [belt=1.035] [side=.135] [look=out.png] [--fix]
Its front (sk7a, sk0a, sk1a) gets its hinge at the belt instead of a hand's breadth below, and the outer face of the panel hangs on it; the inner face goes over from hem to trousers. The other half: moves.apron in the hero's file (src/anim/rig.js, dangle): in front it may rise as far as the thigh under it.
```

### `tools/forge/armourer.py`

```text
New suits of armour out of the ones we have: pieces of several suits on one body, things bolted on, struck into new metal, cut from new cloth, and one hand over all of it.

    . tools/meshy/env.sh; $PY tools/forge/armourer.py [suit ...] [--out DIR] [--jobs 2]        recipes: tools/forge/suitbook.py; costs nothing

A recipe:
  wear  {slot: 'class_suit'} or a pair (left, right) for shoulders, gloves and boots; `all` stands for every slot not named
  grow  {slot: factor}: that piece bigger or smaller round its own bone; for the helm (x, y, z) is allowed
  add   [(slot, thing, bone, way, lift, turn, size, look, more)]: bolted onto that piece and worn with it. bone 'arm*' does both sides, mirrored
        it stands where a line from the joint towards `way` (x, y, z; x points outwards) leaves the piece, `lift` metres above that (below: minus), its foot down and its top along `way`; turn is about its own axes, size its longest side in metres
        thing: a model's name, or a shape of ours (tools/forge/bolts.py, about ninety; each says there what it is and, in [brackets], what its parts are)
        look: None keeps the model's own paint; else one of LOOK's names (gold, iron, bone ...); a tuple of them gives each part of a shape its own
        more: up=1 (stays upright), free=1 (`way` is a plain offset from the joint), both=1 (a second one mirrored, on the same bone), hold='clav*' (goes with that bone although it is placed from the other: long things on a shoulder, which must not swing with the arm), off=(x, y, z) moves the start of the line, part=(from, to) of its height, tris=, stretch=(x, y, z), den= (how finely it is painted, 1: like the armour), and what the shape itself takes (bend=, n=, r= ...)
  dye   {metal, trim, cloth, leather, pale: a LOOK name or (r, g, b)}: what each stuff becomes; anything not named keeps its colour; dye_of: {suit: a dye for what came from that one}, dye_at: {slot: a dye for that piece}; both need name only what differs; gain: {suit: 1..5} how readily that one's paint is taken for metal (measured, when not said)
  slime 1: what is blue on a Slime Lord's own pieces is himself, and stays blue
  blood 0..1, mud 0..1, scuff 0..1 (bare edges), rust 0..1, frost / moss / wax 0..1: what has happened to it; dust (LOOK, 0..1): a powder that has settled; cracks (glowing LOOK, 0..1): light in the cracks of it; tiles (LOOK of the thread, size in metres): small plates sewn together
  lace  {slot: (LOOK of the threads, LOOK of what is behind[, how much lighter counts as thread, .02])}: a net or lace painted on that piece, told apart dot by dot
  fur   dict(of=[suits], look= a LOOK or several, hem=, dirt=, flow=(bone, offset)): the pale pelt of those suits, and anything of ours in those LOOKs, painted anew as long hair; light at the tips, dark at the roots, dirty up to `hem` metres above the road; it hangs down, or grows away from `flow`
  shave {slot: (height, lean[, radius])}: that piece is cut off so many metres above the joint of the head (plus lean times the way to the front), because a hat of ours sits there; with a radius only inside it, so that a collar does not come through a hood
  body  the suit whose bones it hangs on (else the chest's). A suit that takes the place of an old one of the same name reads the old one from tools/forge/source/
  A LOOK that shines (cinder, soul, flame ...) may be a dye too: then the embroidery glows.
  No suit comes out over 28,500 triangles: what is too much is thinned out of the armour, never out of what was bolted on. Scraps that touch nothing are dropped, and those that touch something are made to move with it; it says how many.
  Afterwards: node tools/tests/webs.mjs only=<suits> out=webs.json, and tools/forge/mend.py for any over 8000 cm2. A suit that is built again has forgotten its mending and its cuts (tools/forge/part.sh, always last). Suits already cut make poor cloth for new ones: UNCUT=<folder of uncut .glb files> is read before assets/models.
```

### `tools/forge/backs.py`

```text
What a shield looks like to the one who carries it. The modeller drew the crest on both sides; here each shield gets a back of its own: oak boards or stretched hide, an iron band, a padded strap for the arm and a grip for the hand.

    . tools/meshy/env.sh; $PY tools/forge/backs.py [w_name...]        all shields without a name; once each: the old crest is cut away for good

The sheet grows by a quarter at its foot for the new stuff, everything that was on it stays where it was.
```

### `tools/forge/board.py`

```text
Closes the front of a shield. The modeller left flat pieces of the board out behind a crest (the owner, 1 January 2027: "Why does the Paladin's shield have holes in it?"), and the back of tools/forge/backs.py is seen from behind only: one looked through the shield at its man.

    . tools/meshy/env.sh; $PY tools/forge/board.py [name...]        without a name: all of CURE; run again, it finds nothing left to do
    $PY tools/tests/boards.py                                       the test: how much of each front is open

A hole is filled with the shield's own board: pieces that are there, turned about the middle or mirrored, or the old crest that was taken off the back (its paint is still on the sheet), laid a hair behind what is there. Only what covers a hole is added, to every level.
```

### `tools/forge/bolts.py`

```text
Things the armourer bolts on (armourer.py): shapes of our own, about a metre big, +Y out of the body, +Z to the front, foot at the origin.
A shape is a function that returns one mesh (points, paint coordinates, triangles), or a list of them: then each part of the list takes its own look from the recipe, in the order written behind it.
```

### `tools/forge/bones.py`

```text
Gives every weapon and off-hand thing (assets/models/w_*.glb) a skeleton of its own, in the file, so that it opens in Blender as an armature with its mesh bound to it.

  python tools/forge/bones.py                 binds all of them anew (a minute; asks the game itself where each is held: grips.mjs)
  python tools/forge/bones.py w_a w_b         only these: after a weapon was made, bought or changed, and after a line of the table below was changed
  python tools/forge/bones.py --check         writes nothing; fails if one has no skeleton, or another than this tool would give it
  python tools/forge/bones.py --prove DIR     holds the models here against those in DIR (an older copy): places, normals, tangents, sheet and triangles must be the same number for number, the pictures byte for byte
  python tools/forge/bones.py --look x.png w_a ...    a picture: each from the front and the side with its joints, every joint's share in its own colour, and once more with everything that moves swung out as far as it may go

The joints:
  grip          the root: the middle of the leading fist, its y along the haft or blade (a boomerang: along the arm that is held). Of what is not in a fist: where the strap, the bar, the ring or the palm has it.
  tip, butt     the two ends, without weight; grip2 where a second hand holds the haft. Markers for whoever wants them.
  all others    parts that really move: they are in MOVES, one line each. What is stiff hangs on `grip` with all its weight and can neither bend nor stretch.
What is in MOVES and why: a part hangs free and is ten centimetres long or more in the hand. Shorter ones (a medal, the ring of a pistol, rags on a mace) are six pixels in the game and stay stiff, and so does what lies against a haft or is wound round it.
The packed block (glb.py) is opened, and only the tables of joints and weights are put into it: nothing else is touched, so nothing else can change. The game reads the skeleton in src/core/glb.js and moves the parts in src/anim/sway.js; tests: tools/tests/bones.mjs, rigid.mjs.
```

### `tools/forge/build.py`

```text
python -m tools.forge.build <model> [more] [--fast]      (run from the repo root, with the Forge's venv; see docs/FORGE.md)
```

### `tools/forge/coarse.py`

```text
The coarse triangles of a hero's suit made again, true to its paint: what phones, medium quality and every shadow draw (`wholeLow`, `cutsLow`).

    python tools/forge/coarse.py <model> [most=12000] [worst=4] [out=file.glb]      makes them again: down to so many triangles for the whole figure, or until the next one gone would do more harm than `worst`; then the six pieces just as far
    python tools/forge/coarse.py --head <model> [more=1300] [worst=.3]     only the head again, the rest of the figure stays as it is: face and collar keep every triangle they have near, hair and hood may cost up to so many more than now
    python tools/forge/coarse.py --check [model ...]                      which far levels are painted wrongly (a triangle that reaches from one patch of the sheet to another shows as a barcode)? No name: every model

For a figure whose sheet lies in thousands of small patches: there the usual thinner either stops or joins corners of different patches. Here a point goes to a neighbour only if every triangle round it finds one
patch that holds all three of its corners, does not turn over, and shows there what the fine figure shows at that place. No point is moved or made, so skin, normals and shade stay; pictures and moves are not touched.
Needs numpy, scipy and Pillow only. Foes, props and weapons (`lods`) are only looked at: their cure is tools/forge/relod.py.
```

### `tools/forge/cuff.py`

```text
A glove that ends in a torn rim short of the bracer gets a cuff: python tools/forge/cuff.py <suit> [up=.045] [--fix]        without --fix it only says what it would do

The Ninja's Shadow suit, 1 January 2027: each glove is a shell of its own; its upper rim was jagged and one looked between glove and bracer at the bare wrist.
  the rim   its teeth are laid level, across the forearm
  the cuff  one ring more, `up` metres towards the elbow, as wide as the bracer is inside, held by hand and forearm alike: it slips into the bracer and stays there when the wrist bends
  far       the glove, and a strap round the upper arm that had lost triangles, are taken from the near level: whole fingers on a phone. So are the feathers on the brow (one was sawn off) and the scarf's ends (split and splintered): 2,000 triangles in all
Only for suits whose gloves are shells of their own. Afterwards: skins.py, pack.py --check, relief.py --add.
```

### `tools/forge/darn.py`

```text
Small holes in a suit, darned: python tools/forge/darn.py <name>... [--fix] [wide=.09]        without --fix it only counts; no name: the first suit of every hero

Found in clay on 30 December 2026: where the far level of a suit was made coarser, a triangle here and there was left out, and one looks through the fur into the dark. A hole is a closed round of three to ten open edges, not longer than `wide` metres all round.
It is shut with the points of its own rim, so nothing moves and no new paint is needed; where the rim lies in different patches of the sheet (it would show as a barcode) the darn has the colour of one neighbour. Left alone: rims that are meant to be open (neck, wrists, hems: longer than that).
Tried and dropped: turning round the triangles that look inwards (148 in the Barbarian's far level). It tears more than it mends, for their neighbours hang on them as they are; wide=.14 and more shuts gaps between tufts of fur that belong there.
Each piece and the whole, near and far, by itself. Afterwards: python tools/forge/pack.py --check.
```

### `tools/forge/facing.py`

```text
A thin, two-sided thing that is lit inside out on a phone: python tools/forge/facing.py <suit> at=x,y,z [r=.10] [--fix]        without --fix it only counts

When the far level was thinned, front and back of a tag or strap were left with the same corners: one normal for both, so the front is lit as the back (the Slime Lord's tag, round 16). Within `r` metres of `at` (rest pose, his right is -x)
every far triangle in the plane of the largest one there, whose normals lie more than 50 degrees off its own face gets three corners of its own, with the normals of the near level on the same side of the same thing, or its own face's where there are none.
Afterwards: pack.py --check, relief.py --add, and look (bench.mjs rows=clay lod=1).
```

### `tools/forge/falls.mjs`

```text
Where every point of a hero's own first suit is while he falls, leaps and strikes, as the game's own rig moves him. For tools/forge/snags.py, which finds what is drawn out into threads then.
  node tools/forge/falls.mjs <class> <file> [deeds=die,die2,leap,great,throw,dash] [every=.12] [bones=1: the matrices of the bones as well]        -> <file>.bin (three floats a point, one body after the other) and <file>.json (which deed, which second)
```

### `tools/forge/farhands.py`

```text
Whole fingers on a phone: python tools/forge/farhands.py <suit ...> [--fix]        the far level's hands are taken from the near level; without --fix it only counts

Thinned to 150 triangles each a hand was a wedge with torn fingers (Slime Lord, Wizard, Bard: round 16). The near hand has some 400. Far triangles that hang on hand and fingers go, the near ones come, with one row more at the wrist, so that no gap opens under the sleeve.
Costs some 500 triangles a figure. Gloves that are shells of their own: cuff.py. Afterwards: pack.py --check, relief.py --add, and look (bench.mjs rows=grips lod=1).
```

### `tools/forge/fist.py`

```text
The closed fist, rounded: python tools/forge/fist.py <class> [side=R] [times=6] [under=.3] [sharp=12] [clean=1] [--fix]

Fingers were modelled open and close by turning about two joints. What is smooth in the open hand may stand out of the closed one as a sheet or a corner, through the plate on its back too (the artist, round 15, Lancer). Here the fist is closed by the game's own rig (falls.mjs), and in the closed fist
the points of the fingers are drawn towards their neighbours, times= over (only those that stand more than sharp= millimetres off the middle of their neighbours), and then pressed under the plate by under= centimetres; then every point is carried back to where it must lie in the open hand. Plate, palm and wrist stay where they are; near and far, for both share their points. clean=1: dried blood on the finger tips becomes the brown of the glove (only on the piece of the sheet the fingers use): a red patch on a tip reads as a wound or a hole.
Afterwards: tools/tests/hafts.mjs (does the fist still close on the shaft), skins.py, and a look at rows=grips.
```

### `tools/forge/foebook.py`

```text
One recipe for each foe: BOOK[name](s), s a foepaint.Foe. Places in centimetres of the ruler (foepaint.py map), colours from the critics' second round (docs/critics/foes/round2_*.md) and docs/briefs/foes_paint.md.
What holds for all: one colour over most of a body, a second beside it, one loud spot; blood only where something happened; no metal but metal; nothing glows without a fire; a face that one finds from above.
```

### `tools/forge/foebook_barrow.py`

```text
The paint of Thornwood Barrow and of the Den Mother (critics' round 56): moss lay over bone, iron, cloth and hair alike, and red was sprayed. Now every stuff has its own colour, moss lies only where it is damp (under a sixth of a body, never on a face), and blood comes out of something. The brushes: foepaint.py; how a recipe is written: foebook.py.
```

### `tools/forge/foebook_fields.py`

```text
Loud places on bodies of Crowfield and Drownmill (critics' rounds 54 and 55). These were painted with care when they were built: only what the critics named is touched, by its colour, the rest stays as it is. The brushes: foepaint.py.
```

### `tools/forge/foebook_orchard.py`

```text
The paint of the Weeping Orchard (critics' rounds 2 and 55): six who were one soldier's camouflage, green, cream and red in patches of one size. One calm ground each, moss only where rain would leave it, one wound each, and nothing that glows. The brushes: foepaint.py; how a recipe is written: foebook.py.
```

### `tools/forge/foelook.py`

```text
Looking at foes on the painter's table: ruler pictures and measurements for the recipes in foebook.py. Nothing here writes a model.

    . tools/meshy/env.sh
    $PY tools/forge/foelook.py map out.jpg <name>[:height of the head[:half the picture]] ...    the old paint with the ruler: front, side, back, head from in front and from 50 degrees. Read places off it
    $PY tools/forge/foelook.py try out.jpg <name>[:height[:half]] ...                            the same, painted by its recipe; prints how light it is in the middle, in its darks and in its lights
    $PY tools/forge/foelook.py head out.jpg <name>[:height[:half]] ...                           the head alone from four sides, large, old paint
    $PY tools/forge/foelook.py at <name> <yaw>:<x>:<y> ...                                       what lies at these places of the ruler: place in space, colour, metal, roughness, part of the body
    $PY tools/forge/foelook.py parts out.jpg <name> ...                                          the parts of the body in colours, the weight of the skirt bones, metal and roughness: what a mask can be cut from
About 10 to 20 seconds a foe on a free machine. Heights and halves in centimetres of the ruler (a neck stands at 150).
```

### `tools/forge/foepaint.py`

```text
The paint of the foes: one calm colour for each stuff, blood that has a cause, faces that one finds from above. One recipe for each foe, laid on by place on the body (tools/forge/foebook.py).

    . tools/meshy/env.sh; $PY tools/forge/foepaint.py <name>...            paints, then lays the paint on the far levels (resheet.py --again) and measures the relief (relief.py --add)
    $PY tools/forge/foepaint.py map <name> out.jpg <yaw,yaw> [x0,x1,y0,y1 px]   the body with a ruler, in centimetres of a body of ordinary size: what is read off there goes into the recipe
    $PY tools/forge/foepaint.py try <name> out.jpg <yaw,yaw> [x0,x1,y0,y1 px]   the same, painted, without writing the model

The old paint is always taken from the commit named in SRC (the state the critics of round two saw), never from the file that was painted last: a recipe may be run as often as one likes. Points, bones and triangles are those of today's file.
If somebody gives a foe another sheet (its points lie elsewhere in the picture), the tool stops and says so: then that state becomes its new source, in FROM.
```

### `tools/forge/forge.py`

```text
The Forge, part 2: a sculpt becomes a game model.

    solid parts (SDF trees) + cloth sheets (parametric grids) + bones
      -> mesh (marching cubes, decimated, snapped back on the surface) -> UV atlas (xatlas)
      -> textures shaded per texel straight from the exact surface (albedo, normal, occlusion/roughness/metal, emissive)
      -> skin weights -> assets/models/<name>.glb

See docs/FORGE.md for the conventions (scale, axes, budgets, bone names).
```

### `tools/forge/fxatlas.py`

```text
Builds the base masks, then packs the painted cells with Node and ImageMagick 7.
   assets/tex/fx.webp      8 x 8 tiles of 128: glows, smoke, sparks, blood, feathers, runes, skulls... (tinted masks and coloured status paintings on black)
   assets/tex/splat.webp   4 x 4 tiles of 256: drops, sprays, bursts, pools, smears, footprints (height of the blood)
```

### `tools/forge/glb.py`

```text
The models of the game on the disk: GLB as ever, but the geometry lies in one small packed block. Every tool opens a model with read() and saves it with write(), and never needs to know.

    import glb; b = glb.read('assets/models/bone_matron.glb')      the bytes of a plain GLB, packed or not on the disk
    glb.write(path, b)                                              packs and saves (pack=False: saves as it is)

What is packed how (the game's half is src/core/unpack.js, a node tool's is tools/glb.mjs; the three must agree to the last bit):
  The JSON chunk stays readable; its accessors keep count, type, min and max and lose their bufferView. "VELSCOUR_pack" in its extensions says where the block is and how it is cut up. Pictures are not touched.
  Places  one grid for all three axes, 0.2 mm for bodies (so nothing moves by more than 0.1), finer for small things, up to 0.6 mm for buildings. Points in the same place are one place with several "wedges": half of all points of a model lie on a seam of the sheet.
  Triangles  are not listed but walked: from an open edge to the triangle beyond it, one of seven words each (nothing there / a new place / the next or the last place along the border / one named by number / later, it lies across a seam /
          the same triangle as in an earlier range). A range (a level, a piece of a suit) keeps its own triangles; their order inside it is new, and better for the graphics card than it was.
  Numbers  are foretold from what is known and only the difference is kept: a place from the triangle before it (the fourth corner of a parallelogram), its spot on the sheet from the shape of the triangle, the normal from the faces round it, the tangent from sheet and places
          (nine in ten need nothing at all), weights from the two neighbours.
  Marks  a few points name a bone twice, on purpose: the thumbs (tools/rig/thumb.py) and the stiff things on a back (tools/rig/joint.py). Weights cannot tell that, so a model that has such points has one plain byte more, _MARK (what it means: marks), and gets them back when it is unpacked.
  All that is zipped, table by table.
```

### `tools/forge/graft.py`

```text
New models out of the ones we have: cut, bend, scale, repaint and join parts of finished GLBs into one model with one set of textures.

    python tools/forge/graft.py [name ...] [--out DIR]      recipes are in RECIPES; run from the repo root, costs nothing

A part: from (model), keep (f(V) > 0 is kept, cut cleanly), size (one number or x, y, z), turn (degrees x, y, z), at (where its origin goes; may start with a bone's name), bend (f(V) -> V),
paint (f(base 0..1, orm 0..1) -> base, orm, glow or None), bone (creatures: which bone carries it).
Or a binding that closes a join: wrap ('leather' or 'bronze', from tools/borrow/tiles), y (the height it goes round), h (how tall), near (only what is this close to the axis counts for its girth).
```

### `tools/forge/grips.mjs`

```text
Where is every weapon and off-hand thing held? The game itself is asked: each is put into the fist of the hero who carries it and the place of the fist is read off, in the model's own metres.
  node tools/forge/grips.mjs [out.json]      twenty seconds; tools/forge/bones.py calls it and sets the joint `grip` (and `grip2`) of each model there
{ w_name: { grip: [x, y, z], up: [x, y, z] (only where the held piece does not run along y: a boomerang), grip2: [x, y, z] (the other fist on the same haft), how: 'fist' | 'bow' | 'neck' | 'bar' | 'lie' | 'rest' | 'hover' | 'hang' | 'back' | 'strap' | 'belt', by: the hero } }
```

### `tools/forge/hale.py`

```text
Makes the suits of the heroes whole and tells their six pieces apart (the owner, 31 December 2026: "characters are equipping new armor pieces directly on top of the initial model", "missing part of their leg").

    . tools/meshy/env.sh; $PY tools/forge/hale.py <suit ...>          mends and saves; no name: every suit, --jobs N side by side
    $PY tools/forge/hale.py --look out.png <suit>                     changes nothing: a picture from Blender of what it takes for leg (grey), coat (red) and what it adds (green), and of each piece by itself
    $PY tools/forge/hale.py --dry <suit ...>                          changes nothing, only says what it would do

Three things, in Blender's own geometry (mathutils' BVH):
  coat or leg    a generated body is one skin, and where a coat hung before a shin the two were one: the panel went with the boot. Below the knee every point is told by the way over the skin, and by colour, whether it is leg or coat; what was wrong gets the bones of what it is.
  the leg        what the coat hid was never made: a boot with nothing above it. From the middle of each leg one looks out; where there is no skin a new one is laid in, as wide as the leg is beside the hole, painted with the leg that is there.
  the pieces     the six pieces were cut with a hand's breadth to spare, so the breastplate had shoulder caps of its own, the boots a strip of coat, the leggings the tips of a second pair of shoes. What belongs to the neighbour goes to the neighbour; and whoever wears both has all of it.
The whole suit (all six pieces of one kind) keeps its cloth and the bones it had, for there coat and leg were sewn well enough; it gets the missing leg and loses only what was grown from hem to shin. The new bones are for the pieces, which have points of their own for them.
  more           cloak(): a cloak goes with the breastplate, not cut across at the belt; waist(): leggings are taken in at the belt; seat(): a seat where the cloak hid one; torn(), sole(), slivers(): nothing drawn out between two legs, no shreds; knees(): three suits had their knees in the coat.
A suit that has been here (extras.hale) is left alone, or it would be done twice; --from <rev> starts from the suit as it lies in git there.
```

### `tools/forge/hands.py`

```text
hands.py : has every suit two hands, two feet and a head? Measures how far the skin of the last bones reaches past the wrist, in metres
```

### `tools/forge/held.py`

```text
What a foe carries, set right: python tools/forge/held.py names...   (once per model; writes `held` in the extras)
  CENSER  a thing on a chain that was sculpted standing on its head is turned round, its ring laid in the palm, the chain shortened and hung on bones of its own (hng1...), so that it swings (anim/brood.js, `hangs`)
  LOOSE   what lay on the ground when it was made and came along (a slab of turf under a gravestone, blades of grass, needles) goes, in every level
  FLAME   a flame burns: the painted chip gets a patch of light of its own (an emissive sheet, black but for that patch) and, where it hung in the air, a candle and a wick under it
  HOLLOW  a shell one can look into from behind gets a dark core
  SKULL   a face that is a lump gets a skull of our own stock, with its own paint: his sheet grows by a strip at the bottom, the donor's sheet lies in it
Afterwards tools/forge/relief.py --add <name>, relief.py --check, tools/tests/skins.py, and a look at it (tools/review/judge.js).
```

### `tools/forge/hold.py`

```text
What is stiff belongs to one bone, and nobody wears his coat on his knees: python tools/forge/hold.py [--dry] names...
The rigging of a generated body gives every point to the bones that are near. So a stone beam bends between five bones, a cage is pulled along by the arms, a fur collar nods with the head, a jacket walks with the thighs.
First what holds for everybody (the thigh ends at the hips), then what is said here for one body (RULES). After it: tools/forge/part.sh <names>, which cuts what is still fused between two things, mends and measures.
python tools/forge/hold.py free webs.json   cuts a limb (never the neck) out of the load it is fused to (webs.json from tools/tests/webs.mjs), for those with a stiff load.
The far levels stand on the same places as the near one and are changed with it. Nothing is added or taken away here, only weights.
```

### `tools/forge/hush.py`

```text
Colours a suit does not own, hushed: python tools/forge/hush.py <model>... [blue=1] [red=1] [upto=50] [--fix] [see=folder]

blue=1: blue cloth or mail on a hero who owns no blue becomes the grey-brown of his other mail, as light as it was. red=1: fresh red strokes of blood (they read as brushed on) become dried blood, about #4a1a14, darker where they were darker. Skin, hair and leather are left alone:
there red is never without yellow. Only the colour sheet changes, at its own size. upto=: how light the blood may be (strokes over bright steel are lighter than 50). Without --fix it counts; see= writes the changed sheet and, white on black, what was changed. Afterwards: python tools/tests/paint.py <model>.
```

### `tools/forge/limb.py`

```text
An upper arm for somebody who never had one: python tools/forge/limb.py wicker_porter
A body that carries a basket is sculpted with its arms coming out of the wicker. When the basket is stiff (hold.py) and the arm goes up, there is nothing between the shoulder and the elbow. The fore-arm is laid a second time
along the upper arm, with its paint, a little thicker, on the upper arm's bone, in every level. To be run once for a model: it writes `limbs` in the extras and will not do it twice. Afterwards tools/forge/relief.py --add <name>.
```

### `tools/forge/lit.py`

```text
The far level of a feathered or scaled skirt, lit like the near one: python tools/forge/lit.py <model> [from=.50] [to=1.02] [near=.035] [wide=1] [--fix]

Made coarser, a skirt of scales keeps some of its old points with their old normals, and many of those belonged to the underside of a scale: on phones the Dragon Knight's skirt stood there nearly black where the near one is red (artist and technical lead, rounds 14 and 15).
Here every point of the far level between from= and to= (metres high) that lies on a triangle looking outwards gets the mean normal of what the near level shows within near= of it. Only the far level gets such points, of its own; the near one and every outline stay as they are. Once only. wide=1: not only what hangs on skirt bones and thighs but cape, sleeves and waist as well (the Wizard's coat, round 16; then give to=1.6); head, hands and boots never.
```

### `tools/forge/logo.py`

```text
The title, sculpted: VELSCOUR in splintered bone on a bed of meat, and a flayed 2 with a spine in it. Nothing here leaves the machine.

    python tools/forge/logo.py relief      the fine surface: heights, normals, what is bone and what is meat     (tools/tests/out/logo/)
    python tools/forge/logo.py model       the solid, with thorns, ring, hooks and teeth, and the places it drips from -> assets/ui/title/

The letters start as Cinzel (OFL) capitals (logo_glyphs.png: 900 px to a capital, nine cells of 1500) and are grown, spurred and broken from there.
```

### `tools/forge/loose.py`

```text
loose.py <class ...> [--jobs N]: the last step after recast.py and under.py. Every class is dressed in eight mixes that show every piece of every suit once (the same as tools/review/mixes.js); what then touches nothing within a finger's
breadth is a rag and goes, if it is smaller than two hands, or is brought up to the body, if it is a thing (wings, keys, moons, rats on a pole). A whole boot, glove or helmet stays: his body under the gear holds it.
Only looking: python tools/tests/afloat.py

    python tools/forge/loose.py <class ...> --stride          after that: the same while he walks and runs, in the game's own poses (strides.mjs). What is drawn out between two legs or between a leg and the cloth goes, and what then hangs in the air
    python tools/forge/loose.py <class ...> --last            at the very end: threads, and what the critics named by its place (LAST)
```

### `tools/forge/many.sh`

```text
Bake several models at once, one process each, three at a time. usage: tools/forge/many.sh [--fast] <model...>
```

### `tools/forge/marks.py`

```text
Paints the Nailed Eye, the mark of Velscour, over a sign on a prop that looked like something else: $PY tools/forge/marks.py
The place is found on the model itself: the triangles under the old sign say which way the sheet lies on the table, so the eye looks at whoever plays.
```

### `tools/forge/mats.py`

```text
The Forge, part 3: the GRIM NOCTURNE material library.

Colours come only from the Velscour style lock's ramps (dark -> light, sRGB). A painter reads the exact surface
(occlusion, curvature, slope, noise) and answers with albedo, roughness, metalness and light. Shared by every model, so
steel is the same steel on the Paladin, on a knight and on a coffin nail. See docs/STYLE_DIRECTIVE.md, "Surfaces".
```

### `tools/forge/mend.py`

```text
What critics found in the sculpt of a foe, mended: python tools/forge/mend.py names...   (once per model; writes `mended` in the extras)
  sole    a block-heeled shoe or a foot on a block becomes one flat sole: what is hollow between heel and ball goes down to the floor
  cut     points inside a box go, with every triangle that hangs on them (a needle, a rod, a splinter); `piece`: only whole loose pieces whose middle lies in the box
  tuck    the upper edge of a loose rag goes on under the cloth above it, so that a slit is no hole
  part    cloth and what is under it are pushed apart (seen from behind), so that nothing comes through when he bends
  longer  a hem goes down
  turn    loose pieces turn about a point (degrees x, y, z)
  wide    loose pieces grow across (a blade as thin as wire)
  joint   turned bone: a ball, a socket, a spine, a cap; colour from a spot of its own, dark in the crease
  thread  a cord that sags between two points
  skirt   a torn widow's skirt from the belt to the calf, open in front, cloth from his own cape
  wings   arm, thumb and four fingers of bone with torn skin between them, two bones each side, so that they lag behind him (anim/brood.js, `hangs`)
  lamp    a sheet of light made anew: flames bright at the wick, and what stands near them lit by distance, not by a patch
Afterwards tools/forge/relief.py --add <name>, relief.py --check, tools/tests/skins.py, and a look at it (tools/review/judge.js).
```

### `tools/forge/ninja.py`

```text
Builds the first suit of the Ninja from nothing but numbers: shape (ninja_shapes.py), skin on the bones, paint (ninja_paint.py). Costs nothing, may be run as often as one likes.

    py tools/forge/ninja.py cut [piece ...]      shapes -> tools/tests/out/ninja/<piece>.npz (fine nets); what has not changed is kept
    py tools/forge/ninja.py clay out.png         looks at them, uncoloured, through Blender
    py tools/forge/ninja.py build                thins and spreads them (Blender, no window), hangs them on the bones, paints, writes assets/models/ninja_shadow.glb

Needs a Python with numpy, scipy, Pillow, and Blender (BLENDER=path). From the old model only the bones, the two hands and the strip of face between the cloths are kept: tools/forge/source/ninja_old.npz.
```

### `tools/forge/ninja_arms.py`

```text
The Ninja's sword and what it sleeps in, out of numbers like his suit (ninja.py).
    py tools/forge/ninja_arms.py scabbard|katana [out=...]       -> assets/models/w_night_scabbard.glb, w_night_katana.glb
Both stand in one frame: grip at 0,0,0, blade along +Y, edge to -X. Hung with the same matrix the one lies in the other: the mouth is at y = .212, the end at y = .972, so 76 cm are to be drawn.
```

### `tools/forge/ninja_blend.py`

```text
The half of tools/forge/ninja.py that Blender does, without a window: thinning, spreading over the sheet, and a look at the bare shape.
```

### `tools/forge/ninja_build.py`

```text
Second half of tools/forge/ninja.py: from fine nets to the model in the game. See there.
```

### `tools/forge/ninja_old.py`

```text
Keeps from the Ninja's first model what no formula makes better: the strip of face with his eyes, and the two hands with their fingers, thumbs and weights. Run once, on the old model (git show 020f1706:assets/models/ninja_shadow.glb > old.glb).
    py tools/forge/ninja_old.py old.glb          -> tools/forge/source/ninja_old.npz
```

### `tools/forge/ninja_paint.py`

```text
What the first suit of the Ninja is made of: for every dot of the sheet its colour, how rough, how much metal, and the small relief that no triangle carries. By place on the body, never by place on the sheet.
Nearly black in the trunk and lighter in the limbs (all black he was one blot at the size of a phone: nobody saw what arm and leg did), and three stuffs one tells apart: leather (dull, brown-violet in the wear), steel (cold, bright only where something rubs), cloth (drinks the light). Red belongs to the scarf alone; violet is a thread here and there.
```

### `tools/forge/ninja_shapes.py`

```text
The first suit of the Ninja as pure shape: every piece is a distance field (metres, he stands facing +Z, his left is +X), drawn on a skeleton that is the same on both sides.
tools/forge/ninja.py makes the model out of it; what a piece is made of is in ninja_paint.py. Nothing here is taken from a scan or a picture: numbers only.
```

### `tools/forge/original.py`

```text
original.py [names] [from=<folder>]: a helmet as it was sculpted, for mixed gear too. (The owner, 1 January 2027: "grab the original helmet models for everything and actually use THAT", and of hair on them: "If it's sculpted into it, it's fine.")
recast.py had pressed what flows from these helmets flat, put domes on them or mirrored one half. The whole suit as it was made still lies in every file (extras.whole), so nothing is fetched: what belongs to the head there is the helmet, with the locks that hang from it.
Run it after recast.py / under.py / loose.py, never before. Afterwards pack.py --check, skins.py, and look: node tools/review/mixes.js
```

### `tools/forge/pack-effects.mjs`

```text
The first 16 paintings replace old silhouette masks. Slots 40–55 are in full colour.
Run from fxatlas.py. ImageMagick 7 packs the cells without another runtime sampler.
```

### `tools/forge/pack.py`

```text
Packs the models of the game (how: glb.py). New ones are born packed (bake.py, forge.py, every tool that saves one); this is for those that come from elsewhere, and for looking after them.

  $PY tools/forge/pack.py --all            packs every model in assets/models that is not packed yet, side by side; folds in what relief.json (creases the other way up) and snips.json (scraps to leave out) say about it, and takes the lines out
  $PY tools/forge/pack.py a b c            only these
  $PY tools/forge/pack.py --check          fails if a model in assets/models is not packed or a list still has something to say about one
  $PY tools/forge/pack.py --again [names]  packs once more what is packed (after a change in glb.py)
  ... --jobs 4                             how many side by side (6; each wants some hundred MB)
  after a merge: take the models and the lists of the other side, then --all
  $PY tools/forge/pack.py --plain a x.glb  the model a as a plain GLB, for a program that knows nothing of us
  $PY tools/forge/pack.py --prove [names]  packs into the air and says how far anything has moved; writes nothing

Every model is unpacked again and laid beside the old one, point by point, before it is saved: another triangle, a crease turned over, a place 0.1 mm off (0.3 for what is big), a tenth of a dot on the sheet, two degrees of a normal, and it stays as it was.
```

### `tools/forge/part.py`

```text
Parts what was made as one skin: boot from hem, sleeve from cape, left leg from right. A generated body is a single shell, fused wherever two things touched on the day it was made, and no
averaging of weights helps there: it only makes the rubber smoother. So: around every tear each point is told which ONE thing it belongs to (its neighbours vote), and the triangles that still stretch between two things are taken out.
  node tools/tests/webs.mjs only=<names> out=w1.json ; python tools/forge/part.py grip w1.json      points take sides
  node tools/tests/webs.mjs only=<names> out=w2.json ; python tools/forge/part.py cut w2.json       what still spans two things is cut; what stretches within one thing is left to mend.py
tools/forge/part.sh <names> does all of it, and mends, and measures again.
```

### `tools/forge/part.sh`

```text
part.sh <names...> : grips, cuts, mends and measures (see part.py). The softening at the end is kept only where it helped.
```

### `tools/forge/parts.py`

```text
The Forge, part 4: anatomy and dress. Builders that return SDF trees, shared by the hero and the temple's dead.
```

### `tools/forge/pelvis.py`

```text
The seat of the body under the armour: python tools/forge/pelvis.py <class>... [--dry] [cloth=2c2018] | <class> thighs=1 cloth=2c2018 [--dry]

under.py gives a hero a trunk that ends at the hip joints and two thighs that begin below them. Nothing joined the three: when a leg went up, or he lay dead with his legs apart, one saw the floor through his groin and the sky through his buttock (the artist, round 15, Lancer). Here a closed
bowl is set between them: its rim a hand above the hip joints, under the belt, its bottom a hand below them; a finger narrower than the narrowest of the nine suits of the class, so it stands out of none. It hangs on the hips, and a little on the thigh towards each side.
cloth=: everything of the body under the armour from the hips down is then painted from one calm patch of the hero's own sheet, the one nearest to that colour: taken piece by piece it was a barcode where the skirt is torn.
thighs=1: the thighs of under.py are as thin as the narrowest of nine suits allows (8 cm), and where the breeches are torn there was air between seat and thigh. This lays full thighs into the leggings of his first suit alone, as wide as these let them be, 10 cm up into the seat, capped; once only. net=10x12: rings and points a ring, fewer for a suit near the 26,000 triangles a suit may have.
The triangles under.py made stay as they are, the bowl comes after them in cuts.under. May be run again: an old bowl is replaced. Needs nothing afterwards but tools/tests/skins.py and a look at die2 from straight above.
```

### `tools/forge/quiet.py`

```text
The bodies of the quick lands (tools/blend/quickbody.py, quickbeast.py) brought under the rules of the game's paint (docs/style/enemies.md): no neon, no two hundred pairs of the same black trousers, cloth that hangs in folds, mud at the hem.

    export PY=... TMPDIR=... ; $PY tools/forge/quiet.py <name>... [--jobs 6]       paints and writes; afterwards: relief.py --add <names>
    $PY tools/forge/quiet.py list                                                  who is made by those two and by nobody else
    $PY tools/forge/quiet.py try <name> out.jpg                                    before and after with the ruler, nothing is written

The old paint is always read from the commit in SRC, never from the file painted last: it may be run as often as one likes. A body that was built anew gets a line in FROM.
What it does, by place on the body: dyes above SAT are pulled in (their lightness stays; dark blood and what gives light are left alone) · dark legs get one of eight cloths, by the name, and boots of leather · rough cloth gets long folds, in the colour and in the relief · mud from the hem upwards, dust on what looks up. OWN: numbers of its own for whoever needs them.
```

### `tools/forge/recast.py`

```text
Pieces that cannot be cut clean are cast anew. A suit is one fused skin: what hangs on its boot or its glove was a coat, and cut apart it is rags on a knob (the owner on the Carrion Witch, 1 January 2027: "looks all kind of wrong",
"so much garbage and overlap"). Such a boot or glove takes the closed shape of a sister suit's, in its own cloth and colour; a pair of shoulders gets a whole sleeve under its plates.

    python tools/forge/recast.py <class ...> [--jobs N]          from the suits as zones.py left them; then under.py <class>

CAST says who takes what from whom; a class that is not in it is left alone. Rate the pieces first: how much of them is loose, how much of the limb they close.
```

### `tools/forge/recast_all.sh`

```text
recast_all.sh <scratch folder> [classes]: every suit anew from what it was before it was ever cut up (commit dc4c4e4c). zones.py once (its result is kept in <scratch>/zoned), then recast.py, under.py and loose.py. Three minutes after the first time.
```

### `tools/forge/relief.py`

```text
Which way up is the relief of a model? Generated models keep their normal maps with green pointing down the picture, sculpted ones with green pointing up,
and suits put together from both hold both. The game needs the tangents to agree with the map, patch by patch, or every crease is lit as a ridge.

  . tools/meshy/env.sh; /opt/bl/venv/bin/python tools/forge/relief.py            measures (needs scipy) every model and turns what disagrees, in the file itself
  ... tools/forge/relief.py --add a b c    measures only these and turns them (after building or repainting a model)
  ... tools/forge/relief.py a b c      says what it finds on these, writes nothing
  ... tools/forge/relief.py --check    quick: every model that is still on the old list has the length it was measured at

Three witnesses, patch by patch (a patch is a piece of the picture that hangs together):
  facets  a baked map leans the way the triangles under it lean
  curl    a map that comes from a real height closes round every little square, one way up only
  light   creases are painted darker than edges
Once the models stayed as they were and assets/models/relief.json said which vertices the game had to turn while loading; since they are packed (glb.py) the turning is done in the file, and the list holds only what another
branch brings along unpacked: pack.py turns it for good and takes the line out. A listed model whose length has changed since is left alone and has to be measured again.
```

### `tools/forge/relod.py`

```text
Far levels of finished models, measured and made again where their paint is torn (a triangle that reaches from one patch of the sheet to another shows as a barcode).

    . tools/meshy/env.sh; $PY tools/forge/relod.py [--fix] [name ...]        without --fix it only measures; without names, every model with levels
```

### `tools/forge/resheet.py`

```text
Far levels that stay whole. The paint of a sculpted model lies in thousands of tiny patches; every edge of a patch is a seam, the thinning may not touch a seam, and so it tears what is left:
crowns become stumps, hair becomes shards. The player sees exactly that: on a phone foes are drawn at the third level, on the best setting at the second.
Here a model gets two levels, each thinned from the body without its seams and each with patches of its own on the one sheet: near (best setting, guardians) and light (phone, shadows); a thing without bones uses the light one from the second level on.
Where the second level is whole already and light enough for a phone, it simply serves as the third as well.
Paint, roughness and creases are carried over by place, so nothing is painted anew and nothing is bought.

    . tools/meshy/env.sh; $PY tools/forge/resheet.py --survey [out.json]      who loses skin at a distance: the share of the near surface that has no far surface within 1.2% of the size
    $PY tools/forge/resheet.py [--dry] [--keep .74,.34] name ...               makes both far levels again. Bones and weights stay as they are.
    $PY tools/forge/resheet.py --again name ...                               after somebody has painted on such a model: the new paint onto the far levels too
    afterwards, always: /opt/bl/venv/bin/python tools/forge/relief.py --add name ...

Nothing is written when the far levels are not better than before.
```

### `tools/forge/rogue_sheath.py`

```text
The Rogue's sheath, out of numbers like the Ninja's (ninja_arms.py does the building): dark leather, iron mouth and tip, a seam, two straps.
    py tools/forge/rogue_sheath.py [out=...]       -> assets/models/w_rogue_sheath.glb
One for all her daggers, in their own frame: grip at 0,0,0, blade along +Y. The mouth is at y = .098, under every guard; 6.4 cm wide inside, for the widest of them.
```

### `tools/forge/scraps.py`

```text
Loose scraps of a hero's first suit: python tools/forge/scraps.py <model>... [--fix] [most=70] [keep=n,n] [strand=16] [cut=x0,x1,y0,y1,z0,z1 in cm]

loose.py clears the suits one finds, the first suit of every class it leaves alone; so its torn skirts kept crumbs that are sewn to nothing. They hang on a thigh while the cloth round them hangs on the skirt, and in a fall, a leap or a throw they fly beside him (the
artist, round 14: "two clusters up to 20 cm long, 5 cm clear of any cloth"). Here every island of triangles (welded by place) below the belt with fewer than `most` of them, more than 3 mm from everything else and hanging on thighs, shins or skirt, is named with its number; --fix takes
it out of the whole and out of its piece, near and far. keep= spares some by number. What is a thing and not a rag (a buckle, a key, a skull) is bigger or hangs on the hips, and stays. Nothing else in the file changes.
strand=16: besides, what hangs as a thread: where within 5 cm along the cloth of the leggings there are fewer than that many square centimetres of it, and 4 cm or more of it in a row (a strip a finger wide has 20 and more; both sides count where it has two). In a fall such threads stood
against the sky as loops and specks. cut=: a tuft that has been seen and measured, by its place; only leggings.
Order: strands and cuts first, then the islands that are left over.
```

### `tools/forge/sdf.py`

```text
The Forge, part 1: signed-distance-field sculpting.

A model is an expression tree of primitives and operators (all in metres, Y up, the creature faces +Z, its LEFT is +X).
The tree is compiled into a flat stack program that numba runs over millions of points, so the same exact surface is used
for meshing, for the baked normal map and for ambient occlusion. See docs/FORGE.md.
```

### `tools/forge/shaft.py`

```text
A staff that is too short to be leaned on is made longer below the fist: python tools/forge/shaft.py <name> <length> [name length ...] [--dry]
length: metres from the bone of the hand to the foot of the shaft, as it shall be. Where that foot is today: src/anim/lines/tips.js (so tools/motion/tips.mjs first; afterwards once more, the foot has moved).
Only what hangs on the hand alone and lies further than a fist (12 cm) down the shaft is pulled, and only along the shaft, so it gets no thicker; every level of detail with it. How long it has to be: the height of the shoulder less three quarters of the arm, or the elbow is stretched.
```

### `tools/forge/sixstar.py`

```text
Looks for six-pointed stars in painted sheets and pictures: two triangles laid over each other, drawn as lines or filled, dark or light, turned any way, from 14 to 170 pixels. The owner wants none anywhere in the game (docs/STYLE_DIRECTIVE.md, 1).

    . tools/meshy/env.sh
    $PY tools/forge/sixstar.py [name or picture ...] [--out hits.jpg] [--over .62]        names of models (their colour sheets) or files (webp, png); none: every model, four at a time, half an hour
    $PY tools/forge/sixstar.py --test                                                      paints 24 stars on 24 sheets and says how many it finds again: that is how far it can be trusted

It prints how alike (1 is a perfect star; rosettes, flowers and wheels with six spokes come to .5 or .6), where on the sheet and how large, and with --out it lays the best finds side by side: LOOK at them, the number only says where.
Marks that a program draws (src/render/fx.js) are caught by tools/tests/style.mjs, not here.
```

### `tools/forge/snags.py`

```text
Cloth that is caught on the leg, freed: python tools/forge/snags.py <class>... [--fix] [at=.80] [pull=3] [long=10] [lone=14] [loose=60] [wire=1]

Where a torn hem was modelled against a shin guard the two share points, and points of the guard hung partly on the skirt. Standing one sees nothing; in a fall the cloth flies and the leg does not, and a triangle of a centimetre is drawn out to thirty: loops and specks against the sky (the artist,
round 15, Lancer). Here every point of the leggings and boots below at= (in parts of the height of the hip joints) goes wholly with the leg or wholly with the cloth, whichever it mostly does; then the hero is laid through his falls, his leap and his blows by the game's own rig (falls.mjs),
and what is still drawn out to more than pull= times its length and more than long= centimetres between leg and cloth is cut, near and far, in the whole and in its piece. Cloth that only swings with cloth is left alone.
Also goes what then stands alone in the air: triangles of the leggings with less than lone= square centimetres of anything within 4 cm of them (never the plates of knee and calf; at 27 plates had holes and the tail had slits: look at rows=clay before and after), and, with wire=1, every long thin triangle of cloth with a free edge (the far level had some of 20 cm), and pieces of fewer than loose= triangles that hang on nothing and come 2.8 cm away from everything. Afterwards: scraps.py (what has lost its hold), tools/tests/skins.py, and a look at die.
```

### `tools/forge/spare.py`

```text
A few triangles fewer in the near level of a suit, where they are least missed: python tools/forge/spare.py <suit model> <most> [piece=legs] [--fix]

For a suit that is a little over what paint.py allows (26,000) after pelvis.py has closed it. thin.py does this for bodies with plain levels; a suit has a whole and six pieces that share their points, and both must stay the same surface.
What whole and piece have in common is thinned with its rim and every seam of the paint held fast, and put back into both. No point is moved or made, so skin, paint and shade stay. The far level, the full thighs and cuts.under are not touched.
```

### `tools/forge/stretch.py`

```text
Finds skin that tears into webs when a body moves: python tools/forge/stretch.py [--min 0] [names...]
Every body is bent into strides, reaches and a crouch with its own weights; a triangle counts as a web when one of its sides grows by more than 2.6 times and 6 cm.
Prints how many square centimetres (at rest) of each body do that, in which pose, and between which bones. Nothing is changed; tools/forge/mend.py mends.
```

### `tools/forge/strides.mjs`

```text
Where every triangle of every piece of gear is while the hero walks and runs, as the game's own rig moves him: eight mixes of six suits (the same as tools/review/mixes.js), four moments of the walk and four of the run.
  node tools/forge/strides.mjs <class> <file>        -> <file>.json (what lies where) and <file>.bin (nine floats a triangle, in the order of extras.cuts). For tools/forge/loose.py --stride, which takes away what then hangs in the air; nobody else needs it
```

### `tools/forge/stripes.py`

```text
Cloth painted like a bar code: python tools/forge/stripes.py <suit ...> [over=5] [thin=12] [--fix]        without --fix it only counts

Where a gap between two folds was filled, or cloth was lined, a triangle here and there reaches from one patch of the paint sheet to another and shows everything that lies between: a row of coloured stripes (the Slime Lord's and the Wizard's skirts, 1 January 2027).
Such a triangle runs over more than `over` times as much of the sheet as is usual for its size, or lies on it `thin` times as long as it is wide. It gets three corners of its own and the paint of the nearest sound triangle that hangs on the same bone: one calm colour. Shape, weights and normals stay.
Afterwards: pack.py --check, relief.py --add.
```

### `tools/forge/suitbook.py`

```text
The suits the armourer makes (tools/forge/armourer.py), three and more for every class. Each has a story, a silhouette nobody else has, and a stuff of its own.
```

### `tools/forge/suitlook.py`

```text
Finding a fault on a hero's suit before one paints or cuts: which triangle, which bone, what tears when he moves. Nothing here writes a model. Pictures of a suit with the ruler: touchlook.py.

    . tools/meshy/env.sh
    $PY tools/forge/suitlook.py clasps out.jpg <suit> ...                          every round clasp of ROUND (touchbook.py): above as the model is, below after clasp() alone, without the rest of the recipe
    $PY tools/forge/suitlook.py seen <suit> <yaw> <x0,x1,y0,y1> ["b > r + .1"] [n]    the n triangles seen largest in this window of the ruler, those whose paint fits the rule: middle, normal, colour, bone
    $PY tools/forge/suitlook.py webs <suit> ...                                    triangles that are drawn out like webs when an arm goes up or both go forward: how many, how large, the worst eight with their bones
    $PY tools/forge/suitlook.py loose <suit> ...                                   pieces that touch nothing: size, gap at rest and the widest gap in any pose of Hand.steps
Half a minute to two minutes a suit; a short name is enough (bard for bard_tragedian). A triangle's place is where to look for a hole, a splinter, a thread; its bones say why it flies.
```

### `tools/forge/thin.py`

```text
Fewer triangles in the near level only, taken where they are wasted: python tools/forge/thin.py <name> <most> [bones=handL,handR]
For a body that is a little over what its kind may have (tools/tests/paint.py says so). Seams of the paint and open edges stay where they are; the far levels are not touched. Afterwards tools/forge/relief.py --add <name>.
```

### `tools/forge/throat.py`

```text
The body under the armour comes through the skin of the throat: python tools/forge/throat.py <suit> [from=1.47] [in=.010] [--fix]        without --fix it only says what it would do

Under a hero's open collar lies his own throat, and a finger's breadth behind it the body that every suit has beneath it (`cuts.under`). Where that body is thicker it stands through the skin as a dark slash (the Bard, round 16).
Its triangles on neck and head, and those of the breast that reach above `from`, are drawn in towards the axis of the neck by `in` metres, the more the higher, and take the colour of the throat before them: what still touches is skin on skin.
Afterwards: pack.py --check, skins.py, relief.py --add, and look (bench.mjs rows=clay, near and lod=1).
```

### `tools/forge/title_arms.py`

```text
The two arms that haul the title down: the Barbarian's own, cut from his finest model, skin and all, smoothed, shut round the ring of thorns, and then ruined (title_ruin.py says how).

    python tools/forge/title_arms.py       -> assets/ui/title/arms.bin, arms_low.bin (points, weights, joints) and arms_c / arms_n / arms_o.webp (his paint, relief, shine)

tools/forge/logo.py reads arms.bin to know where they are, so that blood falls on them and from them: after this tool, run that one. Lengths inside are his own centimetres; the hand's frame is s (wrist to fingertips), l (little finger to thumb), n (palm to back).
```

### `tools/forge/title_ruin.py`

```text
What was done to the two arms of the title: the owner wants them grotesque. The Barbarian's own arms (title_arms.py), torn open to the bone, swollen, and nailed through.

Every wound is a rule in space, told in the limb's own measure (x along it in cm, f round it: 0 towards the eye, + outwards), so it runs over seams and straps alike. `wounds` moves the flesh and gives the paint; `things` builds what stands out of it or hangs from it.
First arm (left on the screen): the bracer is torn open from wrist to elbow, muscle and both bones bare; two fingers are bone. Second arm: iron driven through, boils, the elbow broken out through the skin, the little finger gone.
```

### `tools/forge/touch.py`

```text
The last hand over the twenty heroes as they first stand there: the painter's own sheet at full size, then colour, dirt, scars and blood, laid on by place on the body, not by place on the sheet.

    . tools/meshy/env.sh; MESHY_RAW=<folder of raw models> $PY tools/forge/touch.py [names...] [--view out.jpg]      all twenty without a name; recipes: tools/forge/touchbook.py

It starts from the raw sheet every time, so it may be run as often as one likes, after part.sh. Most recipes change only the pictures; some also bolt things on, press a few points into shape, cut a web or drop loose splinters (what of that can be undone: docs/briefs/painter_state.md).
Without the raw model it takes the sheet that is in the .glb, twice the size; on a suit that is painted already it then stops. After it: tools/forge/relief.py --add <names>.
```

### `tools/forge/touchbolts.py`

```text
What is bolted onto the twenty first suits, and the paint of it (touchhand.Hand.mount): crowns, horns, moons, wings, a crow. Shapes in metres, foot at the origin, +Y out of the body, +Z to the front.
A painter gets the bare canvas q (touchhand.Dab) and works by place on the thing: ribs run round a horn, soot lies in the pits, what stands out is worn.
```

### `tools/forge/touchbook.py`

```text
What the last hand does to each hero (tools/forge/touch.py): one strong colour of his own in the upper third, dark and quiet below, a face with a past, and the road on all of it.
t.face(y, xl, xr): where the eyes are (centimetres from the joint of the head; tools/forge/touch.py --view shows them). Strokes on the face count in half eye distances from between the eyes, x to the hero's left.
```

### `tools/forge/touchhand.py`

```text
The steady hand behind touch.py: masks cut with a knife instead of sprayed, bolted things with a paint of their own, and small corrections of the skin itself.

    . tools/meshy/env.sh; $PY tools/forge/touchhand.py <suit> out.png <yaw> <x0,x1,y0,y1> [px a centimetre] [now|raw] [pitch]

draws the resting body from one side with a ruler on it, in centimetres: x across the picture, y above the floor, both for a body of ordinary size. What is read off there goes into Hand.cut(yaw, points).
```

### `tools/forge/touchlook.py`

```text
Looking at a suit on the painter's table, before the game sees it. Pictures of the body at rest, with a ruler in centimetres.

    . tools/meshy/env.sh
    $PY tools/forge/touchlook.py map <suit> out.jpg raw|now  yaw,x0,x1,y0,y1,px[,pitch[,grid]] ...     the untouched sheet (raw) or the one in the .glb (now): read places for t.cut(...) off the ruler
    $PY tools/forge/touchlook.py try <suit> out.jpg          yaw,x0,x1,y0,y1,px ...                      the recipe of touchbook.py as it would look; the .glb keeps its paint
    $PY tools/forge/touchlook.py loose <suit>                                                           pieces of skin that touch nothing (for t.shed)
    $PY tools/forge/touchlook.py pair <suit or weapon> out.jpg <folder of older .glb> try|now yaw,... ...   above as it was, below as it is or would be; no ruler. A map of the sheet instead of the colour: SHEET=orm|normal|emissive; in a step instead of at rest: POSE=stride|astride|reach|wide
    $PY tools/forge/touchlook.py thing <weapon> out.jpg [-] yaw,x0,x1,y0,y1,px[,pitch[,grid]] ...          a weapon with the ruler, from its own zero point
yaw: 0 front, 90 his left side, 180 back. A whole hero: 0,-45,45,0,200,8 ; a face: 0,-12,12,155,188,34 .
```

### `tools/forge/touchthing.py`

```text
The last hand for things that are held or hung (assets/models/w_*.glb): paint by place on the thing, from the raw sheet each time, so that it may come again.
  $PY tools/forge/touchthing.py w_frost_skull
```

### `tools/forge/touchview.js`

```text
How a hero looks in the game itself, as near as one likes: NODE_PATH=$(npm root -g) node tools/forge/touchview.js <out.jpg> <class> [shots]
shots: names from the list below (front,side,back,face,bust,game ...) or yaw:tall:bone:up:pitch (0:.15:head:.03:.05 is a face, very near); PX=640 size, COLS=4
a shot with @clip:share looks at a moment of a deed: bust@cast:.5,bust@hurt:.3,bust@die:.9
```

### `tools/forge/tuck.py`

```text
Torn strips that begin in the air, hung on the skirt: python tools/forge/tuck.py <model> [out=.195] [behind=-.075] [low=.80] [high=.95] [to=.165,-.135] [--fix]

The Dragoon's outer strips were modelled in one piece with his sleeves. src/anim/cloth.js lets go of the sleeve and cuts them off at the height of the hand, so each began with a ruler-straight edge in mid-air, 10 cm beside the skirt (two critics, rounds 14 and 15). Here what belongs to the skirt further out than out=
and further back than behind= is drawn in, the more the higher it lies: nothing at low=, at high= altogether, where it lies folded together at to= (out, ahead), under the edge of the coat, and there it goes with the hips. Metres in the model as it was bound, both sides alike, near and far share their points.
```

### `tools/forge/under.py`

```text
The body under the armour. A piece of one suit and a piece of another do not always meet: a breastplate ends at the ribs and the leggings begin at the hip, a shoulder has no arm under it, a
greave is open behind, and the room showed through the hero (critics of 31 December 2026, docs/critics/gear/round1). So each hero has a body of his own under what he wears.

    python tools/forge/under.py <class ...>         lays it into the class's first suit (cuts.under); no name: all twenty; --jobs N side by side
    python tools/forge/under.py --dry <class ...>   changes nothing, only says how large it is

It is as wide as the narrowest of the nine suits of the class is at that place, a finger less: so it stands out of none of them and fills what they leave open. Chest, belly, neck, arms and legs; no head,
hands or feet, which are always whole. Painted with the hero's own suit. src/core/outfit.js draws it always, under his own suit too: that one is hollow at the hips where a leg goes up high. Run it after hale.py and zones.py.
```

### `tools/forge/warbanner.py`

```text
Paints the Lancer's war banner (src/skills/warbanner.js): the Order's gilt V and its ruby on navy wool, as the first game drew it, but as cloth: smooth outlines out of
the pixels, thread, weave, grime, old blood, moth holes and a frayed hem. Lit flat; the game does the shading. Nothing is generated or bought: only this drawing is read.
  python tools/forge/warbanner.py <banner_skin_source.webp of the first game: assets/source/classes/lancer/banner/> [out folder, assets/tex] [a big picture to look at]
```

### `tools/forge/zones.py`

```text
Every piece of a suit keeps to its own part of the body (the owner, 31 December 2026: "It all layers itself on top of the base player model instead of
swapping out the gear. It also leaves the players head popping out of the models").

    python tools/forge/zones.py <suit ...>          mends and saves; no name: every suit; --jobs N side by side
    python tools/forge/zones.py --dry <suit ...>    changes nothing, only says what it would do

It comes after hale.py, which told coat from leg and gave every piece what is its own by the bones. What was left, seen with one piece of a suit on the hero's own body:
  face       a breastplate or a pair of shoulders kept the lower half of its helmet (a bevor, a muzzle, the chin of a hood): on a bare head it stood before the mouth. Whatever
             lies round the head above the chin goes with the helm.
             The first suit of a class is the hero himself, bare-headed: his collar, scarf or cravat is no helmet and stays on his chest.
  lost       what hale.py took for the remnant of a cape and gave to nobody: in 170 of 180 suits whole patches of upper arm, belly and cape, 1,000 cm2 and more. In a whole suit
             nobody sees it, in a mixed one the room shows through the man. Everything a whole suit has belongs to one of its pieces.
  hair       long hair goes when a helmet is put on (the owner: "Make sure the long hair disappears when they put on a helm!!!"). It is one skin with the coat under it, so closed() lays
             a back where it hung: as the coat beside it stands off the body, its pattern going on. Of the heroes' own suits both are kept, cuts.hair and cuts.back, and
             src/core/outfit.js draws the one or the other; out of three helmets hair hung as well (HAIR, `gone`): there it is taken off for good and the helmet is closed.
  adrift     a seal without its ribbon, a petal, a splinter: what hangs in the air more than 2.5 cm from its own piece goes to the piece it touches in the whole suit; what touches nothing
             there either, and is small, goes altogether.
A suit that has been here is marked (extras.zones) and left alone; needs numpy and scipy only.
```

## Making: sculpted from numbers (`tools/forge/models`)

### `tools/forge/models/common.py`

```text
What the temple's dead have in common: a skeleton from landmarks, limbs hung on it, rotten cloth.
```

### `tools/forge/models/faces.py`

```text
The heroes' heads. A real skull under real features: every number here is an anatomical landmark in metres,
with the origin between the eyes (eye line y = 0, ear holes near z = 0, face towards +z). See docs/BESTIARY.md, "Heroes".
```

### `tools/forge/models/heroes.py`

```text
The heroes: one shared skeleton, three bodies, fifteen armour sets. Every set is six pieces (helm, shoulders, chest, gloves, legs, boots) and any
piece goes with any other of its class: a set is one file, and the game shows only the slots being worn. Sets follow Velscour's class cards.

A set is a list of materials in fixed places plus a choice of parts:
```

### `tools/forge/models/jewels.py`

```text
Rings and amulets. Each was something else before somebody wore it: a coffin nail, a knuckle, a gaoler's key, a noose, a little bell.
They lie on the floor a third of a metre high, so that a phone shows them; the grip of a ring is its hole, an amulet hangs from its loop.
```

### `tools/forge/models/paladin.py`

```text
The Paladin: saint's-day processional guard of a sun cathedral. Velscour's armor_09 (the Reliquary Bearer) in the round.
Silver / navy and gold; dark skin, close-cropped hair, full beard; sunburst on the right shoulder, a lit reliquary on the chest.
```

### `tools/forge/models/temple_a.py`

```text
Ruined Temple, first half of the choir. Each is one of Velscour's Dungeon Horrors in the round (docs/BESTIARY.md).
```

### `tools/forge/models/temple_b.py`

```text
Ruined Temple, the rest of the congregation, and the god that holds the roof up. See docs/BESTIARY.md.
```

## Making: what is bought (`tools/meshy`)

### `tools/meshy/assets.py`

```text
Everything Meshy makes for the game: what it is, what it is drawn from, and how it is finished.

Each entry is built in stages (concept -> model -> rig) by build(). `route`:
  hero / foe   three painted views, sculpted from all of them (best faces)                       12 + 30 + 5 credits
  set / folk   one painted front view, smart-topology sculpt                                      12 + 15 + 5
  thing        cropped from a painted sheet of six (weapons, shields, props), smart topology      2 + 15
Keep prompts free of names, graphic wording and anything about the player or the project.
```

### `tools/meshy/env.sh`

```text
source tools/meshy/env.sh        where Meshy's raw downloads go (outside the repo: they are big, and can be fetched again from the ledger)
```

### `tools/meshy/grounds.py`

```text
Surfaces of the world: painted flat by Meshy, made seamless here, with height, normals, roughness and occlusion worked out from the paint.

    python tools/meshy/grounds.py paint      about 9 credits each, once
    python tools/meshy/grounds.py make       writes assets/tex/<name>_{c,n}.webp   (c: colour + height in alpha; n: normal xy, roughness, occlusion)
```

### `tools/meshy/intake.py`

```text
Turns Meshy's rigged GLBs into game models: our bones (translation only, creature's left = +X, facing +Z), our regions and slots, WebP textures.

    python tools/meshy/intake.py hymn_husk [more]        run from the repo root
```

### `tools/meshy/lineup.py`

```text
Contact sheet of concept art: python tools/meshy/lineup.py out.png per_row cell_width name [name...]   (@hero, @set, @folk... take a whole route)
```

### `tools/meshy/maps.py`

```text
The painted maps: python tools/meshy/maps.py sketch | paint [land...]   (one continent, thirteen lands; 9 credits each)
```

### `tools/meshy/maps_out.py`

```text
The paintings as the game loads them: assets/maps/<land>.webp (1536 x 1024).   python tools/meshy/maps_out.py
```

### `tools/meshy/meshy.py`

```text
Meshy, run from one ledger. Every paid task is written down before it is waited on, so nothing is ever bought twice.

    python tools/meshy/meshy.py concept hymn_husk          front, side and back views from the Velscour sprite
    python tools/meshy/meshy.py model hymn_husk            the sculpt, textured
    python tools/meshy/meshy.py rig hymn_husk              bones and weights
    python tools/meshy/meshy.py all hymn_husk mourner      every stage each asset still needs, side by side
    python tools/meshy/meshy.py cost                       what each asset has cost
    python tools/meshy/meshy.py fetch paladin_pilgrim      brings back the raw files of what has been paid for (free: it can only download, never create)

What to make is in assets.py. Raw downloads go to $MESHY_RAW (big, not committed); intake.py turns them into game models.
```

### `tools/meshy/sheet.py`

```text
One contact sheet of concept images. usage: sheet.py out.png name:stage [name:stage ...]
```

## Making: from the sister games (`tools/borrow`)

### `tools/borrow/bandbook.py`

```text
The war bands: goblins, kobolds and goat-men, made over from the bodies of the sister game (free, theirs and ours have the same owner). Recipes as in monsters.py and deadbook.py; what they do and how they go: src/lands/war_bands/foes.js.
A goblin is a head and two hands with something between them that is not to be trusted; a kobold is a candle with teeth; a goat-man is a head taller than you and has been to church, once, from the outside.
No green like a frog and no red like a toy: moss, liver, rust. Everyone carries something of their own (props/band_*, tools/blend/war_bands.py), and that is what one knows them by at phone size.

    . tools/meshy/env.sh; $PY tools/borrow/bandbook.py [name ...] [--out DIR] [--jobs 3]
```

### `tools/borrow/bellmfolk.py`

```text
Four of Bellmourn's people: Anders who clears the roofs, Gudrun with the goats, Signe with the dogs, and Matthis, who is dead and dear to everybody. Made as the people of the long story are (storyfolk.py): a trunk from one body, a head from another, the rest sewn on in Blender (tools/blend/bellmfolk.py).

    BLENDER=<program> PY tools/borrow/bellmfolk.py <folder with the raw bodies> [name ...] [--out DIR] [--tmp DIR]        then tools/forge/relief.py --add, tools/tests/skins.py, paint.py
```

### `tools/borrow/bring.py`

```text
Models from the sister games, made over until they belong here: turned to our grip, thinned, regraded to the way our own are painted, then given a clean mesh and a new coat (finish.py).

    . tools/meshy/env.sh; $PY tools/borrow/bring.py [name ...] [--out DIR] [--jobs 3]        recipes: tools/borrow/recipes.py; SISTERS = where the sister repos are

A recipe: f (path of the GLB), kind (GRIP and the look it is matched to), size (metres along Y), and as needed
turn (degrees about Y; default finds the flat of the blade), flip (stored head down), keep (share of the surface a loose piece needs to stay), taper/bend/scale (reshape),
stretch ((from, to, times): a longer handle; shares of the length), string (a new bowstring; the old stubs are dropped by keep), about (blade to the other side), crisp (sharper paint)
swap ({what the pass takes it for: what it is}), zones ([(material, from, to (shares of the height), furthest from the axis (m) or None, 'x>m')]), sat, dark, light, src (how much of the old picture shows), relief, ink, wear, grit, rust, blood (0..1), glow ((r, g, b), how much). Materials: finish.MATS.
```

### `tools/borrow/brood.py`

```text
What was taken from the sister game for each land, and what was done to it (tools/borrow/monsters.py). Names and lore: docs/BESTIARY.md; numbers: src/data/foes.js.
```

### `tools/borrow/crumbs.py`

```text
Crumbs: small pieces of a skin that hang on nothing. A body made by a machine is full of them (the tip of a rag, a splinter of a buckle), and as soon as somebody moves they fly along beside him.
    $PY tools/borrow/crumbs.py [name ...]      says which bodies have pieces in the air, how far from the body and how large (no name: every walking dead)
In a book: crumbs.gone(V, F, W, own) leaves out what stands in the air and hangs the rest, whole, on the spot of the body it touches.
```

### `tools/borrow/deadbook.py`

```text
The walking dead: every zombie of the game, made over from the zombies of the sister games (free, theirs and ours have the same owner). Recipes as in monsters.py; what they do and how they go: src/lands/walking_dead/foes.js.
Everyone has an outline of their own (what they carry off with them, what is missing, how they are built) and a skin of their own: a new paint alone makes nobody new. No child is among them, and none ever will be.

    . tools/meshy/env.sh; $PY tools/borrow/deadbook.py [name ...] [--out DIR] [--jobs 3]

More words than monsters.py has:
off    [(bone, share, side of the stump's bone in metres)]: the limb ends at this share of the bone's length; what hung on it is gone, a stump of meat with the bone in it stays. 'waist' cuts him in half
old    is .85 unless said otherwise: what they lost, they lost long ago
on     [(bone, stroke)]: a stroke of tools/tripo/touch.py whose places are counted from that bone, in metres of a man 1.8 tall. z may be 'f' or 'b': there where the skin is, seen from in front or from behind
split  1: no rag of the hem hangs on both legs (it would be drawn out into a bar at every step)
lash   [(bone, metres above it, tilt fore and aft, tilt to the side)]: a rope round him and what he carries; silk=1: silk, and a fifth number says how wide the band is
props/ what they carry and what names them; made by tools/blend/walking_dead.py
```

### `tools/borrow/finish.py`

```text
The finishing pass every borrowed weapon goes through, so that it was plainly made by the same hand as ours.

What gave them away, measured with tell.py: broad, wet relief in the normal map (five times ours), eight times as many colours, one oily metal from tip to butt, fat sections, and no fine drawing.
So: rebake() puts the model on a closed, thinner mesh with a clean sheet of its own (no streaks, no torn seams, far levels stay whole), then paint() sorts the surface into a few real materials,
draws creases dark and edges worn bright straight from the shape, lays the grain of our own paint (tiles/) over it, and keeps only a breath of relief for the light to catch.
```

### `tools/borrow/folkclips.py`

```text
The recorded gestures of the sister game's townsfolk (Bellmourn, repository bm) for ours: a greeting, a laugh, a complaint, a hand on the heart. So assets/motion/hollow.bin was made.

    python3 tools/borrow/folkclips.py <the sister game's folder> <folder for the turns> [name ...]        then: python3 tools/motion/pack.py <that folder> assets/motion

The folder is only read (assets/game/folk/clips.json and clips.bin). Her skeleton stands with its arms out and ours with its arms down: convert() in tools/motion/rokoko.py measures arms by where they point and trunk, head and boots by how far they
have turned, so nothing has to be stood up anew. Turned round the vertical when a clip does not begin facing ahead; left as recorded otherwise. What each person does with them, and which seconds: src/anim/manners.js.
```

### `tools/borrow/heath.py`

```text
The ground of the Forsaken Wilds, mixed from surfaces our sister game already has: nothing bought. Same sheets as tools/meshy/grounds.py makes (c: colour + height; n: normal xy, roughness, occlusion).

    . tools/meshy/env.sh; $PY tools/borrow/heath.py [heath fen track]
```

### `tools/borrow/housebook.py`

```text
The household: whoever kept a great house running and has not been told that it is over. Made over from the court of the sister game (free, theirs and ours have the same owner). Recipes as in monsters.py and deadbook.py; what they do and how they go: src/lands/household/foes.js.
Their outlines were good already: a picture frame for a face, a lamp for a head, a crown on a cook. What they get here is the game's own paint (nothing blue as a toy, nothing yellow as butter), a tool of their trade in the hand and what it has done to them.

    . tools/meshy/env.sh; $PY tools/borrow/housebook.py [name ...] [--out DIR] [--jobs 3]
```

### `tools/borrow/look.html`

```text
The page that is opened by tools/borrow/look.js.
```

### `tools/borrow/look.js`

```text
node tools/borrow/look.js <out prefix> <per sheet> "<cols>x<cellW>x<cellH>" <folder under the sister repos> [regex] [yaw]      contact sheets of models we may take
```

### `tools/borrow/measure.py`

```text
How models are painted, in numbers: python tools/borrow/measure.py <glob> [...]   lightness, saturation, roughness, metal (median and spread over the used texels), triangles, detail per metre.
```

### `tools/borrow/monsters.py`

```text
Monsters from the sister game, made over until they are ours: another build (long arms, small head, hunched mass), things grown or nailed onto them, new paint, wounds, and whatever their land does to a body.

    . tools/meshy/env.sh; $PY tools/borrow/monsters.py [name ...] [--out DIR] [--jobs 2]        recipes: tools/borrow/brood.py; SISTERS = where the sister repos are

A recipe: f (their model), h (metres), and as needed
build ({bone: thick or (thick, long)}: every bone's own share; `arm fore hand thigh shin foot clav` mean both sides), lean ({bone: (x, y, z) metres}: moves a joint and what hangs on it)
add ([(model, bone, (x, y, z) from the joint in metres (or 'grip': held in that hand; ('grip', d): held d metres above its lower end), turn in degrees, size in metres of its longest side, share of its triangles or None, (from, to) which part of its height or None)]): kitbash. A model without a slash is one of ours, else a path under SISTERS
hue ((r, g, b), amount): pulls the paint towards a colour; sat, light, grit; look: how light the 2nd, 10th, 50th, 90th and 98th hundredth of its paint come out, 0 to 1; cloud: how strong the big blotches are (.30, cloth .10); blood 0..1; old 0..1 (how much of it has dried); flay 0..1 (skin gone, meat showing); land (moss, mould: thin, in the folds and hollows, frost, hoar, ash, ember, wax, dust, spore, web, mud, flour) and how much of it; with flour: dryfeet (up to what height none lies, in body measures), mire (0..1, mud on the feet), bare ([x, y, z, x2, y2, z2, r, much]: where none stays); glow ((r, g, b), from, strength): what is that bright and that coloured burns
```

### `tools/borrow/ours.py`

```text
Our own weapons that the critics found too clean, too sweet or too plain, gone over in the same spirit as the borrowed ones (finish.py): colours held back, creases filled, old blood in them, thin things made a little stouter, trophies added.

    ORIG=<folder of untouched GLBs> $PY tools/borrow/ours.py [name ...] [--out DIR]      always starts from the untouched file, so it never piles up; the untouched ones are the first versions in git

A recipe: tone ([(hue from, hue to, (r, g, b) or None, how much, times the lightness)], hues in degrees), sat, dark, blood (0..1), grime (0..1), glow (times), fat (m, along the normals), keep (loose crumbs under this share go), add (more parts, as in tools/forge/graft.py).
```

### `tools/borrow/props.py`

```text
Things for the lands, out of the sister game's landmarks: cut down to our budget, then given the same coat as our monsters (monsters.coat), so that a chapel, a cart and what hides behind it are painted by one hand.

    . tools/meshy/env.sh; $PY tools/borrow/props.py [name ...] [--out DIR] [--jobs 2]

name: (landmark, metres high, triangles, what was done to it: hue, sat, light, land, blood, glow as in monsters.py; size: how big a sheet, 512 unless it is large)
```

### `tools/borrow/recipes.py`

```text
What was taken from the sister games and what was done to it. Nothing here goes into src/data until docs/critics/ has three approvals for it.
```

### `tools/borrow/sheets.sh`

```text
tools/borrow/sheets.sh <out prefix> <dir of GLBs> <per sheet> <cols> <cell> [names...]      what was brought, in sheets, three at a time
```

### `tools/borrow/smith.py`

```text
Homunculus the Proud out of the sister game, whole: his own body, his own skeleton with every finger, his own paint, set into this game's format.

    . tools/meshy/env.sh; $PY tools/borrow/smith.py <the sister game's folder> [--out DIR]        writes assets/models/npc_smith.glb; then relief.py --add npc_smith

The folder is only read. What is done to him: his bones lose their turns (a bone here is a place, never an angle: tools/borrow/smithclips.mjs turns his work the same way), three levels, a sheet of occlusion, roughness and metal of our own,
and the paint is put right where it was wrong: the lamp somebody painted on the crown of his head is taken off (it was lilac, and from our camera the crown is most of what one sees of him), his skin is one brown from crown to knuckle, and the scarf is pink enough to be pink by candlelight.
```

### `tools/borrow/smithclips.mjs`

```text
His work, worked out on his own body: where a tool has to be at each moment, the arm bent until the hand brings it there, his back into it. And the few things he does that are not work, carried over from the sister game's book of clips.

  node tools/borrow/smithclips.mjs <the sister game's folder>            writes assets/smith/clips.bin (src/anim/smithrig.js plays it)
  node tools/borrow/smithclips.mjs <the sister game's folder> --check    only says how near every tool comes to what it is for

The folder is only read: his body (smith.glb), her clips and the code that carries them from her bones to his. How large everything is and how he holds it is src/data/smithy.js, which the game reads, too: change a measure there, run this again (and smithy.py, which builds the things).
  hammer        a blow and the lift for the next; the face is on the iron at blowAt        hammer_hold   between two heats, the iron held up to look at
  hammer_take   out to the handle where it lies on the anvil, and up; backwards he lays it down        anvil_set   the iron laid on the face; backwards, off it
  tongs_take    his left hand to the tongs across the hearth's edge        tongs_carry   how he holds them between one thing and the next: laid over his walk        bellows   a pull and the let-up, the iron turned in the coals
  fire_draw     the iron out of the fire; backwards, in        quench   into the tub, stirred, out        file_take, blade_take, rag_take   his right hand to each        file, grind, polish   what he does with them
```

### `tools/borrow/smithy.py`

```text
Homunculus's yard: what he works with and at, in the shapes of the sister game's smithy and the wood, iron and stone of this one.

    . tools/meshy/env.sh; $PY tools/borrow/smithy.py [name ...] [--out DIR]        writes h_smith_kit, h_smith_wheel, h_smith_tub, h_smith_bench, h_smith_rack; then relief.py --add each

The kit is one model whose bones are things, not limbs: hammer, tongs, blade, file, rag, the moving half of the bellows, the grindstone's wheel and Varrow's axe. live/smithy.js puts every bone where the thing is, at rest or in his hand.
At rest in the file they stand side by side, so that the kit can be looked at in the viewer. Every measure comes from src/data/smithy.js (read with node), so that nothing he takes hold of can be anywhere else than where his hand goes.
Shapes are built here from beams, rods, lathes and links, each with its grain along its length; a sharp edge is worn, a corner is dirty, wood has cracks and end grain; the paint is laid from tiles/ like that of every borrowed thing (finish.py).
```

### `tools/borrow/storyfolk.py`

```text
The people of the long story (src/data/quests/long.js), each made over out of several bodies: a trunk from one, a head from another, everything that tells who they are built new in Blender (tools/blend/storyfolk.py), and one new sheet of paint over all of it.

    BLENDER=<program> PY tools/borrow/storyfolk.py <folder with the raw bodies> [name ...] [--out DIR] [--tmp DIR]        then tools/forge/relief.py --add, pack.py, tools/tests/skins.py, paint.py

How: every body is stood up in our size and under our joints (`stand`), cut (`keep`), joined with the others at the neck, handed to Blender for what is sewn, forged and grown onto it, laid on one sheet (velscour.py, `relaid`) and painted by the hand that paints every borrowed body (monsters.py, `coat`). Recipes: FOLK. The folder is only read.
```

### `tools/borrow/tell.py`

```text
What gives a borrowed model away, in numbers. Everything is measured on the surface at real size, not in the picture, so a crowded sheet does not hide it.

    $PY tools/borrow/tell.py <name=glob[,glob...]> ...      one line per group: the median of its models

fine / mid / broad: how much the paint's lightness changes over about 3 mm, 1 cm and 4 cm; nfine / nbroad: the same for the slope of the normal map; metal: share of the surface that is metal;
rough and its spread; hues: how many different colours it is made of; thick: volume over surface (cm).
```

### `tools/borrow/throne_bodies.py`

```text
Three bodies of the last battle, put together out of what we already have: the man who is left over (the Lord's own face on somebody's shirt sleeves), the Omega (four arms at a door, and the same face, split), and the Alpha Being (a hound of the marches grown into a horror, with the Demon Lord's wings on its back).

    PY tools/borrow/throne_bodies.py <folder with human.glb and demon.glb> man|alpha|omega ... [--out DIR]        then relief.py --add, pack.py

Every piece keeps its shape and its own picture; all pictures are laid on one new sheet (velscour.py, `relaid`), dyed by region and written with one skeleton. Of our own models the nearest level is taken as it stands in assets/models. The folder is only read.
```

### `tools/borrow/tiles.py`

```text
Swatches of our own materials, cut from the paint of our finished weapons and quilted into squares that repeat: what the borrowed models are painted with (finish.py).

    MESHY_RAW=<raw models> $PY tools/borrow/tiles.py [name ...]      writes tools/borrow/tiles/<name>.webp (384 px = 27 cm); the squares are kept in the repo, so this only needs running for a new material
```

### `tools/borrow/vale.py`

```text
Things for the Vale: Thornwood Barrow, the Forsaken Wilds, Crowfield. Built here out of our own shapes, our sister's bark and stone, and parts of models we already have; costs nothing.

    . tools/meshy/env.sh; $PY tools/borrow/vale.py [name ...] [--out DIR] [--jobs 2]        what each thing is made of: tools/borrow/valebook.py

A thing is a Heap: lumps we made (points, triangles, a stuff, and where its picture lies) and pieces taken from finished models (cut, turned, posed if they have bones). bake() puts the lumps on a
sheet of their own, the taken pieces keep their picture in a corner of it, and then all of it goes through the same coat as the borrowed monsters (monsters.py: moss, dust, blood, relief).
```

### `tools/borrow/valebook.py`

```text
What the things of the Vale are made of (tools/borrow/vale.py builds them). One function to a thing; BOOK names them.
```

### `tools/borrow/valefoes.py`

```text
What was taken from the sister game for the Vale's new places, and what was done to it (the recipe's words: tools/borrow/monsters.py). Numbers: src/data/vale.js; motion: src/anim/vale.js.

    . tools/meshy/env.sh; $PY tools/borrow/valefoes.py [name ...]
```

### `tools/borrow/velscour.py`

```text
Lord Velscour, out of the owner's own two models of him, and the lady with the coat: their shape is kept, everything else is made over until they belong here.

    PY tools/borrow/velscour.py <folder with human.glb, demon.glb, old.glb> [name ...] [--out DIR]        then relief.py --add, pack.py

What is done: all their little sheets are laid on one (xatlas; the head gets twice the room), the triangles brought within our bounds, their joints given our names with our fingers and our skirt of cloth, and the paint
put through the same hand as every borrowed body (monsters.py, `coat`): lifted out of the black, creases drawn, edges worn, grain of leather and steel. Recipes: MEN. The folder is only read.
```

### `tools/borrow/watchbook.py`

```text
The long watch: whoever was posted before dawn and never relieved. Made over from the dawn figures of the sister game (free, theirs and ours have the same owner). Recipes as in monsters.py and deadbook.py; what they do and how they go: src/lands/long_watch/foes.js.
Each of them has turned into what he was posted with: the bell, the lamp, the glass, the bucket, the lock. That is what one knows them by from above, so nothing they carry may be louder than their heads. Of the toy colours only the memory is left.

    . tools/meshy/env.sh; $PY tools/borrow/watchbook.py [name ...] [--out DIR] [--jobs 3]
```

### `tools/borrow/wildbook.py`

```text
What the things of the Forsaken Wilds are made of (tools/borrow/vale.py builds them, valebook.py has the words).
```

### `tools/borrow/wildfoes.py`

```text
The people of the Forsaken Wilds. Those on two legs are recipes for monsters.py, as in valefoes.py; those on four are put together here and then get their skeleton from tools/pets (bones.py has the joints).
Numbers: src/data/wilds.js; motion: src/anim/vale.js (two legs), src/anim/wilds.js (four).

    . tools/meshy/env.sh; $PY tools/borrow/wildfoes.py [name ...] [--out DIR] [--raw]        --raw: the four-legged ones without bones, to measure them (tools/pets/look.py)
```

## Making: animals (`tools/pets`)

### `tools/pets/bones.py`

```text
The skeletons of the animals, in metres, as measured with look.py: x to its left, y up, z forward. For four-legged ones only the left legs are written; the right ones are the
same seen in a mirror, and every joint below the belly is then moved into the middle of the limb it is in. Tails are traced along their own middle.
```

### `tools/pets/glb.py`

```text
Reads and writes the one kind of GLB this game uses: one mesh, WebP pictures, translation-only bones (tools/forge/forge.py writes the same).
```

### `tools/pets/look.py`

```text
A ruler for models: three flat views (side, front, top) with a grid in metres, the skeleton drawn over them, or painted by weight.
   $PY tools/pets/look.py beast_wolf out.png [side,front,top] [x0,x1,y0,y1,z0,z1] [weights]        a box shows only that part of the body, larger
```

### `tools/pets/rig.py`

```text
Gives an animal its skeleton: finds the joints, spreads each bone's hold over the flesh, writes the bones and weights into its GLB. The mesh itself is not touched.
   . tools/meshy/env.sh; $PY tools/pets/rig.py beast_wolf beast_bear ...      (no names: all of them)      then look: $PY tools/pets/look.py beast_wolf out.png "" "" weights

   How the hold is found: the body is cut into small cubes, every bone is a hot wire in it, and heat spreads through flesh but never through air. So a leg knows
   nothing of the leg beside it, a belly little of the thigh, a wing nothing of the flank. The skeletons themselves are written down in bones.py.
```

### `tools/pets/wings.py`

```text
Takes the wings of a winged man off his arms and gives them bones of their own: shoulder, bend and tip on each side, hung from the chest.
   . tools/meshy/env.sh; $PY tools/pets/wings.py minion_guardian [out.glb]      (without a second name it writes the model itself; a model that has them is left alone)
```

## Making: motion (`tools/motion`)

### `tools/motion/balance.mjs`

```text
Hips square to the way: how many degrees each hero's hips stay turned and tilted to his left while he walks and runs (his stance or the recording left them so), written into SQUARE of src/anim/bearing.js and taken out in rig.js (`square`), so that no step is longer than the other. The shoulders keep their turn: the waist takes it up.
  node tools/motion/balance.mjs [heroes: all twenty] [dry=1: only say it]      without a browser, some seconds. Work it out anew after every change of a stance, a walk or a run; tools/tests/limp.mjs is the test
```

### `tools/motion/bite.mjs`

```text
The blade shall meet the foe. The clips are blows with a sword, and a sword may point at whom it cuts: an axe that does so gives him its flat. So the forearm is turned about itself, no more than a man turns it: when the blow lands the haft stands across the way to the foe and the head comes at him, and it stays so until the arm goes home. Fist, arm, body and pace stay as they were recorded.
  node tools/motion/bite.mjs barbarian [only=swing1,Frenzy] [dry=1] [v=1] [move=1: at which second the hit should be counted; write it into his file by hand]        writes src/anim/own/<hero>_bite.js; then twice: node tools/tests/edges.mjs barbarian write=1; proof: node tools/tests/bites.mjs barbarian
```

### `tools/motion/both.mjs`

```text
Both fists stay on the hilt. A blow says where upper arm, forearm and blade of the right hand point; whether the left hand can follow nobody sees while writing. This tries small changes of those directions, over the whole blow in motion, until the second hand holds on, no wrist breaks the tip goes round its corners and nobody snatches the weapon home; the blade stays near what was written.
  node tools/motion/both.mjs <hero> <swing1> [rounds=1500] [from=0 to=9: seconds in which it must hold]        prints the new keys; write=1 puts them into src/anim/own/<hero>.js. Then look at them. The test: tools/tests/both.mjs
```

### `tools/motion/cover.mjs`

```text
The shield covers its man while he strikes: for every deed in which it would hang behind him, look away from the foe, or lie before his face, a hundred places for the shield arm are tried, and the best one is kept: before him, face to the foe, upright and calm, clear of his right arm, his legs, his trunk, his weapon, and with his head to be seen from the game's camera (52 degrees up) and from the critics' sheets (24).
  node tools/motion/cover.mjs <hero> [only=swing1,Smite] [v=1] [jobs=6] [worth=3: how much better it has to be before a deed is touched]        writes src/anim/own/<hero>_cover.js; the hero's file hangs it on with covered() (kit.js). A minute for a hero. Afterwards: ward.mjs, then covered.mjs, forearm.mjs, door.mjs, elbows.mjs
```

### `tools/motion/cover_file.mjs`

```text
Reads and writes src/anim/own/<hero>_cover.js, the places a shield is held in: a list (cover.mjs: it turns with the trunk) or a pose { t, aL, fL, sh } (flank.mjs: held still out to the side). Not run by itself
```

### `tools/motion/deedlist.mjs`

```text
node tools/motion/deedlist.mjs <hero…>   every animation a hero has (about 70: clips, skills, both signs), its length and its moments: the list to tick off when all of them are redone
```

### `tools/motion/edges2.mjs`

```text
The sister of tools/tests/edges.mjs for a blade with TWO edges (great sword, daggers): either edge may lead, so no blade ever turns in the fist by more than a right angle. Works out how the blade must lie for every hit.
  node tools/motion/edges2.mjs death_knight|rogue [hands=R: RL for a blade in each hand] [skills=1] [v=1] [write=1: writes src/anim/own/<hero>_edge.js; after every change of the blows, twice; the hero's file must hang it on with edged() and say edge: true or 'laid' in moves]
```

### `tools/motion/fit.py`

```text
Between read.py and pack.py: recordings of a slim mannequin are made to fit ONE hero's body and bearing, before they are packed as a set of his own.
   $PY tools/motion/fit.py <hero> <folder of npz> <folder for the fitted npz>          needs numpy only; seconds
   then: $PY tools/motion/pack.py <folder of the fitted npz>                            writes assets/motion/<hero>.bin and leaves every other set alone
Why: rig.js hands on turns, not places. On a man with wider shoulders and shorter arms the same turns put his hands somewhere else: a shield that covered the breastbone hangs beside
the ribs, a blow that met in the middle passes to one side. And a recorded fighter crouches and stoops, where a knight stands. What is done to each picture, in this order:
  back     hips, spine, chest and neck keep the way they twist and bend, but lean less: beyond `back[0]` degrees only the share `back[1]` is left
  gaze     the nose is not lower than `gaze` degrees under the horizon (a soft limit)
  hands    each hand goes where it was AGAINST THE BREASTBONE (not against its shoulder) when it is in front of the body, and keeps its distance from the shoulder when it is out to the side;
           a straight arm stays straight. `carry` lowers the hand that wears the shield by so many metres: his covers a man from chin to knee, the mannequin had a buckler's size in mind
  clear    (left, right) a free hand hangs and swings no nearer to the middle of the breast than so many metres: past pouches, belt and coat; a little nearer where it swings forward
  behind   a hand that goes behind his back goes round it: so many metres behind the line of the shoulders, not through coat and hood
  turn     (breast, head): the breast and both arms look so many degrees further to his left (minus: to his right), the back takes half of it, the head only its own share: whoever carries a shield walks and runs with that shoulder first
  lift     the hips rise by this share of what they had sunk; not where he kneels, jumps or falls, and never further than the legs reach
CLIPS changes any of these for single recordings: the first line that fits counts.
```

### `tools/motion/flank.mjs`

```text
A shield out to the side: for one blow at a time a thousand poses of the shield arm are tried, held still from the wind-up until the weapon is past, and the one that nothing goes through is kept: neither the weapon (as thick as it is) nor his right arm, legs or trunk, upright, not above his head, not flat like a tray, not behind him, his face free at the hit. For blows in which cover.mjs (the shield turns with the trunk, before him) leaves the weapon going through it.
  node tools/motion/flank.mjs <hero> deeds="swing1+Smite,Zeal" [jobs=8] [n=250: poses a job] [dry=1]        a+b: the same recording under two names, worked out once. Writes into src/anim/own/<hero>_cover.js as { t, aL, fL, sh }; some ten seconds a deed. Afterwards: ward.mjs, covered.mjs, forearm.mjs, door.mjs
```

### `tools/motion/foedeeds.mjs`

```text
node tools/motion/foedeeds.mjs <foe…>   every animation a foe, guardian or townsperson has, with its length
```

### `tools/motion/foes.mjs`

```text
How a foe moves, in numbers and without a browser: what no picture tells. Some seconds a foe.
  node tools/motion/foes.mjs stand  <foe> ...          where chest, head and hands are while it stands, and which way the weapon points
  node tools/motion/foes.mjs wander <foe> ...          how far what it holds wanders in 14 s of standing (degrees; over 60 is MUCH), and how near its line comes to the head
  node tools/motion/foes.mjs tip    <foe>:atk,atk2 ... at the hit and round it: where the weapon points (x left, y up, z ahead), how high its tip is, how far the left hand is from its line. LEN=1.1 metres from fist to tip
  node tools/motion/foes.mjs path   <foe>:atk ...      the same from the first picture to the last, twenty a second: tip, both hands, the head, the soles. What no height tells: how far the point is aside of the foe (deg)
  node tools/motion/foes.mjs joints <foe>[:die,atk]    could a body do that: every joint beyond its limit (tools/tests/human.mjs) in deeds, hurts and rising, and of the dead as they lie; how fast the head falls
  node tools/motion/foes.mjs turn   <foe>:atk ...      which way chest and hips look through a move, ten times a second, with the moments of its events
  node tools/motion/foes.mjs skid   <foe> ...          feet that are down while it walks and runs: metres a second along the way (+ dragged forward, - pushed back) and across. LEAP=, STEP= try another gait
  node tools/motion/foes.mjs flutter <foe>[:dieF]   the furthest any point of the skin goes in one picture while it dies, and once it lies: cloth that is thrown to and fro, limbs that jump
  node tools/motion/foes.mjs under  <foe>[:dieF]    what of the dead lies more than 4 cm under the floor, skin by skin and not bone by bone: how much, and on which bones (banners, capes, blades)
  node tools/motion/foes.mjs fall   <foe> [die] [dead] the dying, five times a second: which way the chest lies, how high chest, head and hips are
The numbers a foe should keep to: docs/style/animation.md and the table in docs/briefs/foes_motion.md. The same for everybody in the running game: tools/tests/motion.mjs only=<foe>
```

### `tools/motion/frame.mjs`

```text
frame.mjs <hero>...: the line of measures that deeds() wants of a hero (cm, h, z, J), taken from the skeleton; the first thing to run before writing own/<hero>.js
```

### `tools/motion/free.mjs`

```text
Frees a weapon from its own man: searches the smallest turn of the recorded arm, over just the pictures where the weapon stands in him (tools/tests/flesh.mjs), that gets it out without putting a joint beyond a man's limit (tools/tests/human.mjs). It writes nothing: it prints lines to hang on the deed's `f` (src/anim/own/lend.js: turned, palm, folds), and, for what happens on the way home, which the recording has no say in, a place the arm goes by (`via`: how far along the way, where it points).
  node tools/motion/free.mjs <hero> "<deed>" [n=0: which of a skill's versions] [side=L] [at=.93,1.08: another stretch than the test finds] [most=24: degrees] [ease=.12: seconds in and out] [fn=act: the word the deed is written with] [show=6] [wide=1: more places on the way home] [both=1: nor may it meet what the other hand holds; with at=] [[hop=1: nor may it jump on the way home; tail and via are searched, or told of with more=] "more={ tail: .5 };;{ via: [[.3, {...}]] }": tries these settings of the deed instead of searching]
```

### `tools/motion/kine_read.py`

```text
The owner's own folder of clips (`Rigging Animation Library/Custom Kine`: 98 GLBs, a mannequin on Mixamo's bones, thirty pictures a second) into the turns any body of ours can do. Numpy only, a few seconds, no Blender.
   python -I tools/motion/kine_read.py read  <folder of GLBs> <folder for npz>       every clip as <name>.npz (short names: heavy-a, light-c, shield-idle ..)
   python -I tools/motion/kine_read.py list  <folder of npz>                          name, length, top speed of the point of the blade and when, whose work it is
   python -I tools/motion/kine_read.py deal  <folder of npz> <hero> <folder> name=clip[,from,to][,mirror] ...      hands clips to one hero as <Hero>_Pack__<name>.npz; then fit.py and pack.py as ever
The GLBs and the npz never go into the repository. What each file says of its maker is kept in `by` (Quaternius CC0; ACCAD, CC BY 3.0; 100STYLE, CC BY 4.0: these two must be named in docs/CREDITS where a clip of theirs is used).
Beside what ual_read.py writes (q, p, k, rest, fps, man, leg) it knows what the figure HOLDS, picture by picture, in the game's axes and metres: `tip`, `grip`, `edge` of the sword (blade direction grip -> tip; `edge` the way its cutting edge looks) and `boss`, `face` of the shield (its middle, and the way it looks).
```

### `tools/motion/mages.mjs`

```text
The written stands of the two mages as a recording of one picture, assets/motion/mages.bin: what lies under a deed while it fades must be the stand itself and not a recorded idler, or his breast turns away and back after every cast. After a change in src/anim/stand/wizard.js or arcane_sorcerer.js:   node tools/motion/mages.mjs
```

### `tools/motion/pack.py`

```text
Second step: turns what read.py saw into assets/motion/<set>.bin, which src/anim/motion.js plays on any of our skeletons.
   python3 tools/motion/pack.py <folder of npz> [assets/motion]      also prints each move: length, stride, and when hands and feet strike
A loop loses its travel and starts on the left footfall; other moves lose the smooth part of theirs, which is kept beside them (r). Frames that can be guessed from their neighbours are left out.
```

### `tools/motion/peaks.mjs`

```text
When does a recording strike? For every one named: right and left hand each tenth of a second, [out, up, ahead] of the hips in cm and how fast (m/s), so that a cut (act) can put the blow on its picture. node tools/motion/peaks.mjs <hero> great/attack rogue/attack-one-two ... [every=.1]
```

### `tools/motion/read.py`

```text
First step of borrowing recorded motion: reads FBX clips (Mixamo's skeleton, without skin) and writes what a body does, freed of that skeleton, as .npz.
   $PY -I tools/motion/read.py <folder of packs> <folder for npz> [part of a name] [i/n]
The FBX files are never kept in the repository (their licence lets a game use them, not hand them on). Second step: pack.py.

What is written, for each frame, in our axes (left +X, up +Y, forward +Z), lengths in leg lengths:
  q  15 turns away from the rest pose, as x y z w: hips spine chest neck head clavL clavR | armL armR foreL foreR handL handR (a frame: y along the limb, z to the thumb) | footL footR
  p  hips, left ankle, right ankle: where they are   k  left and right knee: which way they point
```

### `tools/motion/rokoko.py`

```text
Free recordings (.glb with the Unreal mannequin's bones: Mesh2Motion and the like) on one of our heroes, through Rokoko Studio Live in Blender. So assets/motion/rokoko.bin was made.

Three steps. 1. In Blender (tried with 5.2), with the add-on Rokoko Studio Live switched on and signed in to; from its Python console or an MCP:
    import runpy; runpy.run_path('<repo>/tools/motion/rokoko.py', init_globals=dict(HERO='<repo>/assets/models/paladin_pilgrim.glb', CLIPS={'slash_a': '<folder>/sword-regular-a.glb', 'death_thrown': '<folder>/hit-knockback.glb'}, OUT='<folder>/raw'))
   It works in a scene of its own ("Rokoko") and touches nothing else; one to seven seconds a clip. The names left of the colon become the names in the set: begin them with attack, slash, block, impact or death, fit.py goes by that.
2. Outside:  python3 tools/motion/rokoko.py <folder>/raw <folder>/plain [hero] [mirror=name,name] [loop=1 or loop=name,name] [share=.12] [girdle=0] [pin=.05]     the same fifteen turns as read.py makes, as <Hero>_Pack__<name>.npz; mirror: left for right
   Here, and not in Blender, each clip is put right, so that a number can be changed without retargeting again. Every step prints what it found and what it left:
     girdle   collarbones and shoulders of ours are not as wide as the mannequin's: a shrug lifts the shoulder as many centimetres as it did there, and a hand in front of the body is as far from the breastbone as it was there (`girdle=0`: off)
     loop     the drift of the hips is taken out, then the last `share` of the clip (.10 to .15) is laid over its beginning: it ends in the very picture it began with, at the same speed. A clip that was closed already stays as it is; one that travels keeps its way (pack.py takes that out)
     feet     no sole under the floor; and a boot on the floor that creeps slower than `pin` metres a second stands still, on its ball
   python3 tools/motion/rokoko.py check <folder>/plain     the same numbers of finished clips: seam, drift, skate
3. As ever:  fit.py <hero> <folder>/plain <folder>/fit ; pack.py <folder>/fit     every hero has a set of his own named after him without the strokes (boomerangknight/attack-pitch); only the Paladin's free ones are renamed to Rokoko_Pack__<name>.npz first, for the set `paladin` is taken by older recordings

What had to be found out: Rokoko's Auto Scaling goes by the height of the hips and sinks him by twelve centimetres: off; we scale by the length of the legs. The mannequin rests with its arms out, he with his arms down: it is given his rest first, else both
shoulders are wrong. Its pelvis hangs under a root that travels: taken off, else he goes twice as far. And whatever Rokoko says of the feet: his own soles, read off his mesh, are lifted out of the floor, leg by leg, bones as long as they are.
```

### `tools/motion/say.mjs`

```text
What a recorded moment is in the words of a hero's own file (src/anim/own/<class>.js), so that something can be written on top that sets out from there: the directions of both arms, of what the right hand holds, and how the shield stands.
  node tools/motion/say.mjs <class> <set/name@second> ...        node tools/motion/say.mjs paladin paladin/idle4@0 paladin/slash@.67
```

### `tools/motion/steady.py`

```text
A run with quiet shoulders. The jog of the Universal Animation Library (the same one on the man's and on the woman's mannequin) turns the breast 76 degrees from side to side over hips that stand still, and tips it 38: on a broad man that looks mincing (the owner, 30 December 2026).
   python tools/motion/steady.py <fitted folder> <Hero> <from> <to> [yaw=.35] [roll=.3] [nod=.8] [arm=.55] [drive=1] [tuck=0] [cross=0] [lean=0]
Takes <Hero>_Pack__<from>.npz as fit.py left it and writes <Hero>_Pack__<to>.npz beside it; then pack.py as ever. Legs, hips, timing and the fore-and-aft swing of the arms stay as recorded. Of what spine, breast and collar bones do about their own middle, `yaw`, `roll` and `nod` are the shares that are left;
`arm` is the share left of how far upper arm, forearm and hand swing across the body, drive of how far they swing fore and aft; tuck: so many degrees the elbows are brought in to the ribs; cross: so many degrees the forearms point further in; lean: so many degrees more upright. Every turn in the file is one away from the rest, in the world, so each bone can be told by itself.
```

### `tools/motion/strikes.mjs`

```text
When does a recording strike, with which hand and which way, and how deep does he go for it? Reads assets/motion/*.bin; no picture, no browser, a second for all of them.
  node tools/motion/strikes.mjs [set or set/name ...] [hand=R|L|both] [most=5]
One line a strike: second, m/s of the point he would hold (three quarters of a leg from the fist), where it goes (down, up, across to his left or right, ahead), where it is (height in legs over the floor),
the elbow's room, how low the hips are (1 = as he stands), how far the back is bent (degrees), how far the boots are apart. `begin`: when that hand set out; `rest`: when it has come to rest.
```

### `tools/motion/tips.mjs`

```text
Where the foot of a staff, pike or planted blade is, seen from the hand that holds it: node tools/motion/tips.mjs
  Reads every line of src/anim/lines with `floor: 'R'` (or 'L'), lets that foe stand, takes the lowest skin of that hand and writes src/anim/lines/tips.js. rig.js (`leaned`) keeps that point on the floor.
  Run it after a new `floor`, and after a model of one of them was built anew or its shaft slid through the fist (tools/forge/slide.py).
  check=1: writes nothing, lets each stand for 24 seconds and says how high the foot hangs, how far it creeps and how much the shaft swings. More than 2 cm, 2 cm or 6 degrees is a fault.
```

### `tools/motion/ual_read.py`

```text
Quaternius' Universal Animation Library 1 and 2 (CC0), read off its own skeleton into turns that any body of ours can do. The heroes' motion since 29 December 2026 comes from here and from nowhere else.

1. In Blender (tried with 5.2, through the MCP or its console; it works in a scene of its own, "UAL", and takes away only what it brought):
     import runpy; runpy.run_path('<repo>/tools/motion/ual_read.py', init_globals=dict(SRC='<folder with both archives unpacked>', OUT='<folder for npz>', BODY='M', PART='0/2'))
   BODY: 'M' the mannequin of the library, 'F' the Female Mannequin of UAL 2 with the library's clips laid on her own bones (the zips hold no clips of her own): narrower shoulders, shorter upper arms. PART: every n-th clip, when all at once takes too long.
   Every clip twice: <OUT>/<body>/<Clip>.npz as it stands on the spot, <OUT>/<body>/<Clip>_RM.npz with the way it travels (the archive's _RM file); for a blow or a leap the second knows where the boots really stood.
2. Outside:  python tools/motion/ual_read.py check <OUT>     what must hold of every clip, by number; exit 1 if anything does not
3. python tools/motion/ual_read.py deal <OUT> <hero> <folder> name=Clip[,rm][,mirror] ...     hands clips to one hero under his own names, as <Hero>_Pack__<name>.npz; then fit.py and pack.py as ever

The bones are named one by one, with their capitals (it is `Head`, not `head`); one that is missing stops everything. What is written: tools/motion/read.py (fifteen turns away from the rest, limbs in a frame of their own, so that the roll of
the source's bones does not matter; hips and ankles in leg lengths; which way the knees point), and `man`: shoulder, upper arm and forearm of the mannequin in metres, by which fit.py knows where its hands were.
```

### `tools/motion/ward.mjs`

```text
The shield makes way for the weapon. Whoever strikes with a mace in one hand and a door of a shield on the other arm swings the shield aside before the mace comes through: here it is worked out for every deed how far, out and up, and when: the least turn of the shield arm that leaves the haft a free way, begun early and never quicker than an arm.
  node tools/motion/ward.mjs <hero> [only=swing1,pray] [rounds=3] [jobs=4: so many deeds at once]        writes src/anim/own/<hero>_ward.js; the hero's own file hangs it on its deeds with warded() (kit.js) and says moves: { ward: true }. Work it out anew after every change of a deed; tools/tests/door.mjs is the test.
```

## Making: skeleton, skin, hands (`tools/rig`)

### `tools/rig/bind.py`

```text
No scrap of cloth flies by itself: pieces of a suit that hung on the wrong bone are hung on what they grow from.

    python tools/rig/bind.py [model ...] [--try] [out=folder] [from=folder]        # no name: every suit in BIND; --try: says what it would do and writes nothing; out=, from=: writes and reads there and not in assets/models

rerig.py gives every point of a skirt to the leg or to the cloth by its place alone. Where a rag lies half on the thigh and half on the tail, the two halves part when he walks: a leaf hangs in the air beside the leg, a strip stands up like a plank, a sheet is stretched from
the knee to the tail. In the coarse figure (phones, shadows) the thin neck such a rag hung by is often gone as well, and then nothing at all holds it. So, for the suits named in BIND, piece by piece. A piece is found by its place in the pose it was built in (metres: x to his
left, y up, z forward) and by the bones that hold it now (`on`), never by the numbers of its points:
  one, loose  of what lies there only the largest patch; only what hangs together with nothing else in the fine figure
  to          the bone, or the shares of bones, that hold it from now on. One set for the whole piece: it stays as stiff as it is and where it belongs
  share, fade it takes only so much of that; from one height up to another it takes less and less, and above it keeps what it had
  hang        (low, high, share) a rag on a raised thigh hangs down as cloth does: under `low` the thigh has only this share of it and the pelvis the rest, over `high` the thigh has all
  up          raised by so many metres, so that it touches the hem it hung under
  cut, least  the triangles from it to what those bones hold (by more than `least`) are opened: the seam between two pieces that go different ways. Without `to`: only that
  drop        coarse triangles only: a crumb that thinning left hanging on nothing is left out. The fine figure keeps it
  fill        a hole that thinning left in the coarse figure: the fine triangles there that no coarse surface covers and that look this way are laid into places of coarse triangles without a surface
  n           so many points (fill: triangles) of the fine figure it has. If it is not so (another build of the suit, or bound already) the suit is left alone
Fine and coarse triangles use the same points, so a new weight cures both. Opened triangles stay in their places without a surface, until the model is packed again (glb.py leaves them out); everything else stays as it was.
AFTER rerig.py HAS BUILT SUCH A SUIT ANEW, OR tools/forge/coarse.py ITS COARSE TRIANGLES, THIS HAS TO BE RUN AGAIN. Then tools/tests/webs.mjs, and look: tools/review/bench.mjs.
```

### `tools/rig/fingerbook.py`

```text
The recipes of fingers.py: which suits have new fingers, and what is theirs. '*' holds for both hands.
```

### `tools/rig/fingers.py`

```text
New fingers for a hand that was modelled as a claw, and a hollow palm: so that a fist goes round a haft.

    python tools/rig/fingers.py barbarian_pitborn [--try] [from=folder]       # --try: says what it would do and writes nothing; from=: takes the untouched model from there
    python tools/rig/fingers.py barbarian_pitborn --grow [--try] [to=folder]       # a finished suit: the thumb grows out of the palm with a ball at its root

The hands came as mittens: four fingers that run together into one point, the palm as thick as the fingers are long. Closed, all four met in the middle of the haft and nothing went round it. Here the old fingers are cut off at the
knuckles, clean along a line, and four new ones are set in, side by side across the whole hand, each a tube with two joints that lie where the bones fing and tip lie; the palm is pressed in (HOLLOW) so that a haft has room between it and
the fingers; and the thumb is made anew and laid over them. The thumb hangs on the hand alone and its points name their hand twice (see thumb.py), so that fit() in src/anim/fist.js measures only palm and fingers.
All fingers share one small painting in an empty corner of the sheet: skin (or leather) in the colour the old ones had, creases over the joints, a nail. RUN IT ON THE UNTOUCHED MODEL ONLY: never twice.
```

### `tools/rig/glb.py`

```text
A .glb as its JSON and its one buffer, whether it lies packed or plain (tools/forge/glb.py); saved, it is packed. Its pictures are never pressed again, so paint, far levels and cuts of a model stay untouched.
```

### `tools/rig/glove.py`

```text
A hand that was modelled far too long is brought to its size, and fingers are brought to where their joints are.

    python tools/rig/glove.py paladin_ossuarian paladin_seraph [--try]        # --try: says what it would do and writes nothing

The hands of this suit were 35 cm from wrist to fingertip (every other one: 19 to 24), and the skeleton that was fitted into them has its knuckles 10 cm from the wrist: in the middle of the palm. So the palm folded and the fingers stood off,
stiff, 15 cm long. Here the hand is turned about the wrist until its fingers lie along their own bones, the palm is shortened until the knuckles are where the joint is, the fingers until they are as long as a hand's, and each point is
hung anew: hand, first joint, second joint, by how far out it is; the thumb goes with the hand and gives way a little.
Another suit had hands of the right size with the fingers bent backwards: they lay 3 to 5 cm behind their own joints (every other suit has them before), swung about these in a wide arc and stood off the fist like claws. Such a hand is only turned. Only points that hang on the hand move, near and far; everything else in the file stays as it is, byte for byte, and so does
its length. A hand that has its size already is left alone, so it may be run twice. AFTER rerig.py HAS BUILT SUCH A SUIT ANEW THIS HAS TO BE RUN AGAIN.
```

### `tools/rig/hold.py`

```text
What hangs under a coat hangs on something. The flaps at the sides of a coat go with the thigh they lie on, and behind the open vent lies a fold of dark cloth.

    python tools/rig/hold.py paladin_pilgrim [--try] [out=folder]        # --try: says what it would do and writes nothing; out=: writes there and not into assets/models

A coat was modelled in one piece all round. Its tail hangs on the belt, its side pieces above the knee lie on the thigh, and what hung below these was given to the cloth of the tail: it was held at its edge only, like a flag. In a wide stand the thigh went away over it,
and it stood between the knees like a web, or flew along with nothing to hang on. So, for the suits named in HOLD:
  flap    what lies further to the side than so many degrees (0: straight behind him) and lower than so many metres is cut off the tail and hung on the thigh: at its upper end wholly, so that it stays where it touches him, further down less and less, and it is drawn in onto the leg (WIDE);
          the rest is the pelvis (LIVE: a little of it stays with the cloth, so that it swings). Its lower end hangs down from a raised thigh, as cloth does
  vent    between tail and flap one looked through him to the floor. A fold of the dark cloth of his breeches is laid behind the opening, from under the pouches down to a hand's breadth under the hip joint: one edge goes with the tail, the other with the thigh; its hem is torn like the rest
  crumb   pieces of the skirt of fewer than so many triangles that hang on nothing are taken out
Nothing grows: the fold takes the places of triangles and points that rerig.py had taken out, and the file keeps its length to the byte (relief.json and snips.json know a model by it). A suit that is held already is left alone.
AFTER rerig.py HAS BUILT SUCH A SUIT ANEW (skin, then line) THIS HAS TO BE RUN AGAIN.
```

### `tools/rig/joint.py`

```text
A stiff thing on somebody's back gets a root of its own, so that it can fold when he falls: the two wings of the Dragoon, the ring of moons of the Arcane Sorcerer.

    python tools/rig/joint.py [suit...] [--try] [out=folder] [from=folder]        # no name: all in JOINT; --try: says what it would do and writes nothing; out=: writes there and not into assets/models; from=: reads there

What the painter's last hand bolted on (tools/forge/touchbolts.py: dragon_wings, sorcerer_moons) hangs wholly on the chest. In life that is right. On a dead man it stood up like a flag, or in the floor. So, for the suits named in JOINT:
  root    a place on the bone `on` with a name ('@wingL', as '@handR' and '@back' are) where the thing is fastened. NOT a bone more in the list: every suit of every hero has the same 47, any suit may be worn on the bones of any other, and a longer list tears whoever wears two suits at once (core/outfit.js).
          One place: a wing. Two: it hangs on both shoulders, and whoever falls on the one tears it off the other. extras.hang says which places belong to one thing
  skin    the pieces bolted on (from the point extras.own upwards) that hang wholly on `on` are marked: they hang on it twice, and the first of the two shares is the thing's. Drawn as before by whoever does not know that; the rig (src/anim/rig.js, flop) gives the first share to the root while he lies there.
          `stays`: the piece of so many triangles is sewn on to his shoulder and stays; `soft`: so near the root (metres, from ... to) the thing gives way from the one to the other
  turn    degrees [outwards, back]: the thing itself is turned about its root, points, normals and tangents, so that it shows its face to the camera of the game and not its edge. By root: only what needs it, for a wing further out meets his arm more often when he throws it back
All else in it stays as it was. A suit that has its roots is left alone.
AFTER touch.py HAS PAINTED SUCH A SUIT ANEW THIS HAS TO BE RUN AGAIN: it bolts the thing on to the chest once more.
```

### `tools/rig/knuckles.py`

```text
The skin over the knuckles of a finished suit, made soft: python tools/rig/knuckles.py <model>... [--try] [times=3]

Where one point of the hand belongs wholly to the palm and the next one to the finger, the skin folds over itself as soon as the fist closes, and one looks through a slit at the root of the first finger. Here every point of a hand that hangs on both
takes a part of its neighbours' weights (welded by place, so no seam opens), a few times over. The thumb (it hangs on the hand alone and is marked, see thumb.py), the wrist and whatever hangs on other bones stay as they are. Only weights change, near and far.
May be run again, but each time it is a little softer. Afterwards: python tools/tests/skins.py and python tools/forge/pack.py --check.
```

### `tools/rig/mannequin.py`

```text
Runs in Blender. The male mannequin of the Universal Animation Library is stood into a hero's own pose and proportions, joint on joint, and its skin is written out with the weights
its maker painted: rerig.py hangs the hero's skin on his bones by them.
   blender -b --factory-startup --python tools/rig/mannequin.py -- <UAL1_Standard.glb> <joints.json> <out.npz>
or in a running Blender:  runpy.run_path('tools/rig/mannequin.py', init_globals={'ARGS': [glb, joints, out]})
joints.json: { model: { bone: [x, y, z] } } in the game's axes (left +X, up +Y, forward +Z), metres. out.npz gets, for each model, V_<model> (the posed skin); F, W, names are the same for all.
```

### `tools/rig/rerig.py`

```text
A hero's skeleton and skin made anew on the model he already has: the joints are put where his body has them, and his skin is hung on them by the weights of the male mannequin of the
Universal Animation Library, a body made to be moved by recordings (only its weights are used, none of its motion). Paint, far levels, the cuts of a suit and the cloth of a skirt stay as they are.
   py tools/rig/rerig.py fit  <joints.json> <model>...                 where the joints belong, measured on the body (writes nothing into the models)
   blender -b --factory-startup --python tools/rig/mannequin.py -- <UAL1_Standard.glb> <joints.json> <mannequin.npz>
   py tools/rig/rerig.py skin <joints.json> <mannequin.npz> [out folder] [from=folder] [only=model,model]   the new skeleton and weights into assets/models/<model>.glb (or into the folder). from=: the models as they were
       before the first time (their old weights say what is calf and what is coat): git show <commit>:assets/models/<model>.glb. What one suit needs and the others do not stands in SUIT
   py tools/rig/rerig.py line <mannequin.npz> <model>...   breeches under a coat: where a suit has no trousers above the thigh, one looks through the man at the first long step
   py tools/rig/rerig.py look <model>...                   does every point under the knee hang on its own shin, and does the leg stay under the belt?
What `fit` does, and why:
  the middle of the body is the middle: hips, spine, chest, neck and head at x = 0, and left and right the mirror of one another (where the model stands so);
  spine and chest where the recordings bend a back (45% and 70% of the way from the hips to the neck), not a hand's breadth under the neck;
  elbow, wrist, knee and ankle in the middle of the limb they turn, measured on the skin round them (at most 3 cm from where they were).
After the Ossuarian or the Seraph have been built anew here: py tools/rig/glove.py paladin_ossuarian paladin_seraph (their hands).
After the Pilgrim has been built anew here (skin, then line): py tools/rig/hold.py paladin_pilgrim (the flaps of his coat, the fold behind its vent).
```

### `tools/rig/shoulders.py`

```text
Three cures for a shoulder, on the finished model: a cape that is torn into streaks when the arm goes away under it, a muscle that was modelled with a shelf, and plates that end in torn scraps.

    python tools/rig/shoulders.py paladin_pilgrim barbarian_pitborn ninja_shadow [from=folder] [to=folder]        # from=: takes the model from there (for a suit in fingerbook.py: the one that has its new fingers)

  cloth   over so many rings of the mesh the share of the arm is evened out where the cape lies on back and shoulder, and on the back panel the arm has no more than CAP of it: what stretched over three centimetres and showed as smears gives over fifteen
  flesh   the skin round the ledge under the shoulder muscle is drawn smooth, and its normals with it
  tuck    the plates of an arm run on past their bright rim into ragged scraps that stand off the skin: the scraps go under the skin and the rim is the edge
RUN IT ONCE, on a model that has not had it.
```

### `tools/rig/thumb.py`

```text
Three small cures for a finished suit or weapon, by its hand: thumbs, grips, rags. Each may be run twice. --try says what would be done and writes nothing.

A thumb is not a finger: it hangs on the hand, and it closes over the fingers it shuts in.

    python tools/rig/thumb.py barbarian_pitborn ninja_shadow monk_mendicant [--try]        # --try: says what it would do and writes nothing

When the skins were made anew (rerig.py) every point of a hand was given to hand, first joint and second joint by how far out it is: the thumb too. So when the four fingers close, its upper half swings back with them, over the wrist, and
its skin stretches between the two like a flap; round a haft it stood off as a stub. Here the thumb is found (past the web the hand falls into two pieces, and the shorter one is it) and hung on the hand alone, with a soft
passage at its root. Where the hand always has something in it (TURN), the thumb is then turned about its root and bent once at its middle until it lies over the first finger as this one lies when it is closed:
  way   where its inner half points from the root, in the frame of the hand (x to his left, y up, z ahead, as he stood when he was made: fingers down)
  on    where its outer half points
These numbers were searched for with every weapon of the class (fit() in src/anim/fist.js says how far the fingers bend round each): near to fingers and haft, and not in them.
How a fist closes is measured on the palm and the four fingers. So that a thumb is not taken for either, its points name their hand twice, the second time at no weight: palmOf() in src/anim/arms.js leaves such points out.
Only points of the hand move, near and far; everything else in the file stays as it is. A thumb that hangs on the hand already is left alone, so it may be run twice.
AFTER rerig.py HAS BUILT SUCH A SUIT ANEW THIS HAS TO BE RUN AGAIN.

    python tools/rig/thumb.py grips [--try]

Weapons are held at their origin (docs/style/gear.md). When they came in it was put at a certain part of their length (GRIP in tools/meshy/intake.py), and with these that was the pommel. SEAT says how many metres further up the haft
the hand belongs; the box they came with (extras) says whether that has been done.

    python tools/rig/thumb.py rags [--try]

Two hems that did what they liked. The Monk's coat was made in one with his right trouser leg, and rides on it; a hand's breadth of its edge hung on the strip behind it and flew on by itself when he kicked: it gets the weights of the
cloth above it. The Barbarian has a red tail before his left leg which hangs on thigh and shin and not on the cloth: standing it is a rag like the others, dead it stood in an arch over the bent knee and touched nothing, for it was made
a hand's breadth before it. It is laid on thigh and knee, and hangs on the bones the skin beneath it hangs on.
```

### `tools/rig/tint.py`

```text
Paint corrected by PLACE and by COLOUR on the finished sheet of a model: a cloth that has the same value as the leather beside it, a shadow painted where none falls, tips of feathers nobody sees.

    python tools/rig/tint.py totem_master_carver carrion_witch_crowwife paladin_pilgrim [from=folder] [to=folder]

Every dot of the sheet knows where on the body it lies (the triangles are drawn into the sheet once, with their places). A recipe gets that, and the colour, and gives back a colour. RUN IT ONCE, on a sheet that has not had it: it multiplies.
```

## Making: the tree (`tools/tree`)

### `tools/tree/bake.mjs`

```text
Draws the Flayed God once and writes down where everything is: node tools/tree/bake.mjs   (check: node tools/tree/bake.mjs --check)
```

### `tools/tree/god.py`

```text
Paints the Flayed God that the great tree is nailed to: a relief, built strand by strand (bone, muscle, sinew, feather, iron), then lit.
Its limbs lie where the tree's parts lie (src/data/god.js), so the picture and the points always agree. Everything here is our own work: no picture is read in.
  python tools/tree/god.py out.webp [width]        1040 wide for a look; 4160 for the game (6 GB, 5 minutes): assets/ui/god.webp and its four quarters god_0..3.webp
```

## Making: the interface (`tools/ui`)

### `tools/ui/clean.py`

```text
Cleans the photographs of armour (assets/ui/items/<class>.webp, six pieces across): loose scraps go, what is black on black gets light from behind.
$PY tools/ui/clean.py [sheet.webp ...]      tools/review/icons.js calls it after every sheet of armour.
```

### `tools/ui/eye.py`

```text
The Nailed Eye that opens when Velscour speaks (src/ui/velscour.js): a crown of briar, seven nails, and the lids they drag apart, sculpted in Blender under the lamps of frames.py.

  /opt/bl/venv/bin/python tools/ui/eye.py <outdir> [samples] [frames...]          or, where Blender itself is installed:   blender -b -P tools/ui/eye.py -- <outdir> [samples] [frames...]
  python3 tools/ui/eye.py pack <outdir>                                            lays them out: assets/ui/frame/eye.webp (lids, shut to open) and eye_ball.webp (left the white, right the iris)

Frames: 0 (sewn shut) to 11 (torn open), and 'ball'. The slit, the one light on the eye, the flesh in its corners and the colour of the mood are drawn by the page. The picture reaches from -1.5 to 1.5 across and -1.25 to 1.25 up.
The white fills the whole opening and hardly moves; the iris alone travels, or the eye slides about behind its mask like a coin.
```

### `tools/ui/faces.html`

```text
The page that is opened by tools/ui/faces.js.
```

### `tools/ui/faces.js`

```text
Twenty portraits, shot from the heroes' own models: node tools/ui/faces.js   → assets/ui/faces.webp, ten across and two down, in the order of ORDER
```

### `tools/ui/frames.py`

```text
The iron the interface is made of: orb holders, seals, slots, borders, sculpted in Blender from simple shapes and the game's own models, under one light, and saved as small pictures.

  /opt/bl/venv/bin/python tools/ui/frames.py <outdir> [samples] [names...]      writes <name>.png; tools/ui/pack.py makes assets/ui/frame/*.webp of them
Light always falls from the upper left, warm, with a cold edge from the lower right. Nothing glows here: what glows is drawn by the page.
```

### `tools/ui/logo.sh`

```text
The picture of the title that the hall of heroes wears, taken from the living sculpture, without its arms (they would end cut off): tools/ui/logo.sh   -> assets/ui/title/logo.webp      after every change of tools/forge/logo.py or src/ui/title.js
```

### `tools/ui/pack.py`

```text
Packs the rendered frames (tools/ui/frames.py) for the game: python3 tools/ui/pack.py <dir with the pngs>  -> assets/ui/frame/*.webp
Round pieces are cut square, bars lose the empty rows above and below, everything is brought to the size it is seen at on a phone with three pixels to the point.
```

### `tools/ui/sheet.py`

```text
Puts pictures of tools/review/ui.js side by side: python3 tools/ui/sheet.py <dir> out.jpg <width in the name: 390|844|1280> fight,bag,skills <columns> <width of each>
```

### `tools/ui/signs.html`

```text
The page that is opened by tools/ui/signs.js.
```

### `tools/ui/signs.js`

```text
The pictures on cards (horns, deeds, prizes), photographed from the game's own models: node tools/ui/signs.js   → assets/ui/signs.webp, eight across; which is where: tools/ui/signs.mjs, src/ui/icons.js
```

### `tools/ui/signs.mjs`

```text
What stands on which card. of: [model, { r: turned (pitch, yaw, roll in degrees), s: size, at: where }], '!id' are the horns of a demon. The order here is the order on the sheet: add at the end, never in between.
```

### `tools/ui/spells.js`

```text
Photographs skills for their buttons: the game plays each one on black, in its own light, and the camera goes close at the moment given in tools/ui/spells/<class>.json.
  node tools/ui/spells.js class=vampire out=<dir> [only=0,5,12] [size=560]        then: python3 tools/ui/spells.py <dir> assets/ui/skills/vampire.webp
A shot: [seconds, forward, side, up (metres from the hero), distance, pitch, turn of the camera, "h" hero gone | "f" foes stay | "s" hero stands still]
```

### `tools/ui/spells.py`

```text
Pictures of tools/ui/spells.js -> one sheet for the buttons, nine across and four trees down, 96 px each.   python3 tools/ui/spells.py <dir> assets/ui/skills/<class>.webp [ult.webp]
Every picture gets a fire behind it, light that breaks round its edge, deeper blacks and a dark rim, as the painted sheets of the other classes have.
A ninth entry of a shot in tools/ui/spells/<class>.json is the square to cut out: [middle x, middle y, side], in parts of the picture.
```

## Elsewhere

- `tools/blend/alchemist_cellars.py`
- `tools/blend/altar.py`
- `tools/blend/altarbeasts.py`
- `tools/blend/altarfloors.py`
- `tools/blend/altarfolk.py`
- `tools/blend/altarhides.py`
- `tools/blend/altarlord.py`
- `tools/blend/altarrooms.py`
- `tools/blend/altarwords.py`
- `tools/blend/amber_wastes.py`
- `tools/blend/antler_court.py`
- `tools/blend/astronomy_halls.py`
- `tools/blend/atelier.py`
- `tools/blend/bake.py`
- `tools/blend/bandit_stockade.py`
- `tools/blend/barr_arms.py`
- `tools/blend/barr_ground.py`
- `tools/blend/barr_mounts.py`
- `tools/blend/barr_rank.py`
- `tools/blend/barr_staff.py`
- `tools/blend/barr_things.py`
- `tools/blend/barr_trades.py`
- `tools/blend/barr_trumpeter.py`
- `tools/blend/barr_wear.py`
- `tools/blend/barracks.py`
- `tools/blend/beak_rookery.py`
- `tools/blend/bellfounders_yard.py`
- `tools/blend/bellfounders_yard_folk.py`
- `tools/blend/bellgrounds.py`
- `tools/blend/bellmfolk.py`
- `tools/blend/bellmourn.py`
- `tools/blend/bellmourn_folk.py`
- `tools/blend/black_glass.py`
- `tools/blend/black_wood.py`
- `tools/blend/blackfen_hold.py`
- `tools/blend/bone_wastes.py`
- `tools/blend/caravan_road.py`
- `tools/blend/charcoal_camp.py`
- `tools/blend/copper_ziggurat.py`
- `tools/blend/cover.py`
- `tools/blend/crow_flock.py`
- `tools/blend/crow_hands.py`
- `tools/blend/crow_heaps.py`
- `tools/blend/crow_wedding.py`
- `tools/blend/crowfield.py`
- `tools/blend/dawnwake.py`
- `tools/blend/drowned_precipice.py`
- `tools/blend/drownmill.py`
- `tools/blend/drownmill_beasts.py`
- `tools/blend/drownmill_folk.py`
- `tools/blend/ears.py`
- `tools/blend/emerald_mirage.py`
- `tools/blend/fairy_ring.py`
- `tools/blend/far.py`
- `tools/blend/fetid_culverts.py`
- `tools/blend/fields.py`
- `tools/blend/flesh.py`
- `tools/blend/flooded_crypts.py`
- `tools/blend/folk.py`
- `tools/blend/gallowmarsh.py`
- `tools/blend/gallows_oak.py`
- `tools/blend/golden_expanse.py`
- `tools/blend/grateful.py`
- `tools/blend/grateful_place.py`
- `tools/blend/gullwrack_light.py`
- `tools/blend/gypsum_sea.py`
- `tools/blend/hanged_fleet.py`
- `tools/blend/hanging.py`
- `tools/blend/hanging_beasts.py`
- `tools/blend/hanging_folk.py`
- `tools/blend/hanging_great.py`
- `tools/blend/hanging_sexton.py`
- `tools/blend/heart_of_forest.py`
- `tools/blend/hexenmere.py`
- `tools/blend/hides.py`
- `tools/blend/inks.py`
- `tools/blend/intake_names.py`
- `tools/blend/labyrinth_green.py`
- `tools/blend/lairs_a.py`
- `tools/blend/lairs_b.py`
- `tools/blend/lairs_c.py`
- `tools/blend/lairs_d.py`
- `tools/blend/lantern_eaves.py`
- `tools/blend/leechwater.py`
- `tools/blend/look.py`
- `tools/blend/mailcloth.py`
- `tools/blend/make.sh`
- `tools/blend/millfloor.py`
- `tools/blend/mire_mother_hunt.py`
- `tools/blend/moon_eater_hunt.py`
- `tools/blend/moonlit_barrens.py`
- `tools/blend/moth_cathedral.py`
- `tools/blend/ninth_bell.py`
- `tools/blend/ossuary_ground.py`
- `tools/blend/plague_sewers.py`
- `tools/blend/pyramid_khepra.py`
- `tools/blend/quickbeast.py`
- `tools/blend/quickbody.py`
- `tools/blend/quickground.py`
- `tools/blend/quickhouse.py`
- `tools/blend/quickparts.py`
- `tools/blend/quickplace.py`
- `tools/blend/quicksmall.py`
- `tools/blend/quickthing.py`
- `tools/blend/quickwalls.py`
- `tools/blend/red_canyon_tombs.py`
- `tools/blend/red_erg.py`
- `tools/blend/reedmaze.py`
- `tools/blend/regents_chair.py`
- `tools/blend/rootmaze.py`
- `tools/blend/run.py`
- `tools/blend/salt_flats.py`
- `tools/blend/scarab_hunt.py`
- `tools/blend/sealed_sanctuary.py`
- `tools/blend/sealed_sanctuary_folk.py`
- `tools/blend/serpent_sepulcher.py`
- `tools/blend/siren_reef.py`
- `tools/blend/stag_kings_barrow.py`
- `tools/blend/stiltwick.py`
- `tools/blend/storm_sands.py`
- `tools/blend/storyfolk.py`
- `tools/blend/storythings.py`
- `tools/blend/stuffs_altar.py`
- `tools/blend/stuffs_barracks.py`
- `tools/blend/stuffs_crowfield.py`
- `tools/blend/stuffs_ossuary.py`
- `tools/blend/stuffs_sealed.py`
- `tools/blend/sunken_village.py`
- `tools/blend/sunless_temple.py`
- `tools/blend/sunscar_citadel.py`
- `tools/blend/sunscorch_oasis.py`
- `tools/blend/swamp_abbey.py`
- `tools/blend/ten_floodgates.py`
- `tools/blend/throne_above.py`
- `tools/blend/throne_folk.py`
- `tools/blend/throne_of_ten.py`
- `tools/blend/tiles.py`
- `tools/blend/trades.py`
- `tools/blend/trial.py`
- `tools/blend/trial_glades.py`
- `tools/blend/walking_dead.py`
- `tools/blend/war_bands.py`
- `tools/blend/wayside.py`
- `tools/blend/wear.py`
- `tools/blend/widows_canopy.py`
- `tools/blend/window.py`
- `tools/blend/witchlight_hollow.py`
- `tools/blend/wreckers_cove.py`
- `tools/lan/browser.test.mjs`
- `tools/lan/party.test.mjs`
- `tools/lan/server.mjs`
- `tools/motion/lab/blow.mjs`
- `tools/motion/lab/deeds.mjs`
- `tools/motion/lab/durs.mjs`
- `tools/motion/lab/env.sh`
- `tools/motion/lab/film.sh`
- `tools/motion/lab/film9.sh`
- `tools/motion/lab/filmall.sh`
- `tools/motion/lab/full.sh`
- `tools/motion/lab/gaits.sh`
- `tools/motion/lab/gate.sh`
- `tools/motion/lab/hero.sh`
- `tools/motion/lab/path.sh`
- `tools/motion/lab/round.sh`
- `tools/motion/lab/sheet.py`
- `tools/motion/lab/ship.sh`
- `tools/motion/lab/suite.sh`
- `tools/online/account.test.mjs`
- `tools/online/browser.mjs`
- `tools/online/channel.test.mjs`
- `tools/online/eight.test.mjs`
- `tools/online/fixture.mjs`
- `tools/online/index.html`
- `tools/online/password.test.mjs`
- `tools/quests/script.mjs`
- `tools/shims/meshoptimizer/serve.mjs`
- `tools/shims/meshoptimizer/simplifier.py`
- `tools/trial/lands.js`
- `tools/trial/places.js`
- `tools/tripo/bake.py`
- `tools/tripo/beastthings.py`
- `tools/tripo/bodies.py`
- `tools/tripo/chart.py`
- `tools/tripo/into.py`
- `tools/tripo/legs.py`
- `tools/tripo/look.py`
- `tools/tripo/measure.py`
- `tools/tripo/near.py`
- `tools/tripo/open.py`
- `tools/tripo/slices.py`
- `tools/tripo/things.py`
- `tools/tripo/touch.py`
