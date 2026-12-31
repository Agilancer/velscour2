# Round 42, the war bands: the Creature Animator

Judged from `courtb/looks` and `courtb/moves`, every fault on an enlarged crop. `motion.mjs` was run for all seventeen. The strokes and hit times quoted are what the dice really dealt, read from `foes.js`. The cures are read from the code and the pictures; none has been tried. `turn` is written as keys `[second, degrees]`; try the sign first.

### band_snatcher: 7 REJECT
Works: the sack bends him double, he scuttles with the knuckles near the floor (run 1-8); the cast is a low grab past you (.75-1.09), and nobody else has it.
1. [must] atk (`hopb+jab@0.42`), moments 4-6 (.35-.56): `jab` is a punch with the LEFT hand. The empty hand goes across him to his right, the dagger stays behind the hip and never strikes → `atk: 'hopb+~jab@.42'`, and if the blade still lands beside the foe: `lay: { atk: { turn: [[0, 0], [.30, 40], [.60, 40], [.80, 0]] } }`.
2. [should] atk2 `hew+round` is stroke for stroke the Banner Rat's → `atk2: 'knee+boot@.46'`.

### band_pike: 7 REJECT
Works: goes like a small man in borrowed plate, soles still (.00); the cast draws back high (.26-.63) and lunges flat (.82).
1. [must] stance, walk, run: the door is on the wrong side of the arm. From the front the forearm and the open hand lie before the painted planks; in dieB (1.41-1.67) the hand stands up through the board → `bandbook.py`, band_door on foreL: offset `(.10, -.42, .10)` to `(-.10, -.42, -.10)`, turn unchanged; the arm then lies behind the paint.
2. [must] atk2 (`thump+hook@0.54`), moments 5-7 (.55-.81): called a bash, but he punches with the spear hand and the door is behind his back → `atk2: 'thump+~hook@.54'`.
3. [should] hurt: see below.

### band_bailiff: 6.5 REJECT
Works: heavy, unhurried walk; atk goes up slowly and comes down before the front foot (.43-.79).
1. [must] cast (`exalt+quake@1.0`), moments 5-7: at .97 the mace lies level across his breast, at 1.19 the fist is on the floor and the head of the mace is gone from sight, at 1.42 it sticks out to the other side. The arm turns 137 degrees in one sixtieth (`motion.mjs`: cast armR) → a stroke made for iron: `cast: 'flex+chop@1.0'`.
2. [must] atk2 (`hew+rip@0.66`), moments 4-6 (.72-1.16): he turns past the foe and shows him his back for half a second → `atk2: 'hew+twin2@.66'`; or keep it with `lay: { atk2: { turn: [[0, 0], [.50, 0], [.72, -70], [1.20, -70], [1.50, 0]] } }`.
3. [should] cast moments 2-4 (.31-.75): one picture three times → let the hips sink 6 cm more until the blow.

### band_burner: 8 APPROVE
Works: the keg sits on him and he walks under it; torch far back (.40-.73), then the whole body behind the throw (.90-1.23); the keg comes off when he dies.
1. [should] run: the sole skids .18 m/s (limit .10) → `limp` out of the run, or .03.
2. [should] atk (`beckon+flick@0.37`): the event is at .37, the torch is out ahead only at .48 → `@.45`.

### band_javeliner: 7 REJECT
Works: long-armed prowl; the throw is wide and readable (.59 to .77); the knee (.48-.58) with the spear held out of the way.
1. [must] atk (`hopb+jab@0.39`), moments 4-6 (.34-.54): the same left-handed punch. The bare hand goes across, the spear hangs behind his hip with its point at his own heel → `atk: 'ward+drive@.45'`: a short thrust with the spear.
2. [should] dieF moments 7-8 (1.67-1.93): the head has turned over from face down to face up and down again after he lies → drop `F5`: `falls: 'B3 B2,F4 F2,S2 S3'`.
3. [should] run: skids .13 m/s.

### band_toothreader: 7.5 REJECT
Works: the best totter of the seventeen; the cast lifts the staff over a bowed head and then looks at you (.71-.92).
1. [must] the cage does not hang. run moments 6-7: at 1.3 m/s it stands out level behind the hip like a flag; atk .68 the same → more weight, more drag, no wind: `hangs: [[['hngA1', 'hngA2'], [0, -.20, 0], { drag: 5, stiff: .6, grav: 14, wind: .05 }]]`.
2. [should] atk (`twirl+sweep@0.59`), moment 4 (.52): back to the foe, head gone → `atk: 'knee+war2@.60'`.

### band_knocker: 6 REJECT
Works: cast moments 3-4 (.50-.71): the ram level on the shoulder, one knee up. That is the picture he is for.
1. [must] cast (`roar+drive@.9`), moments 5-7 (.92-1.33): at the hit he folds forward and the ram's head stands on the floor before his toes, the log plumb. He knocks at the ground, not at the door → keep the back up at the hit: `lay: { cast: { keys: [[0, {}], [.70, {}], [.90, { spine: [-22, 0, 0], chest: [-34, 0, 0], head: [14, 0, 0] }], [1.33, the same], [1.55, {}]] } }`; the log within 15 degrees of level.
2. [must] dieB moments 6-8 and dieF moments 6-8 (1.41-1.93): the ram stays nailed to the breastbone. In dieB it props him half upright with its head in the air; in dieF it hovers level over him → it is a load: `bandbook.py` band_ram `'chest'` to `'load:chest'`, as keg and sack are.
3. [must] atk2 (`exalt+stomp@0.78`), moments 5-7 (.73-1.07): the hit counts at .78 and the boot is in the air until after 1.07 → `atk2: 'exalt+quake@.9'` (both boots on the floor).
4. [should] neither hand ever touches the ram → right hand on the log in stance and walk.

### band_standard: 8 APPROVE
Works: struts; atk is clean, high at .44 and down before the foot at .53; he comes out of the ground colours first (rise .08-.72); the pole falls beside him.
1. [should] the banner is a board: in cast .33-.56 the cloth leans with the pole and does not hang → two `hng` bones in its lower half and a `hangs` line.
2. [should] atk2 `hew+round` is the Snatcher's too; atk and atk2 open alike, axe across the face (.12-.30) → change the Snatcher's, and here `atk2: 'hopb+heel@.51'`.

### band_wick: 6.5 REJECT
Works: skips, bites with the crown of candles lowered at you (.64-1.08); tail and candles make him the easiest of all to read.
1. [must] atk (`flick+jab@0.39`), moments 4-5 (.34-.44): the left-handed punch a third time. He strikes across with the lamp hand, the dagger stays at the hip → `atk: 'flick+~jab@.39'`.
2. [must] the lamp flies. atk .14: level beside his face; hurt .10-.39: over his own head, on a raised arm; walk 6-8 level ahead → the same `hangs` line as the Tooth Reader, and `hurts: 'light'`.
3. [must] dieB moments 6-8 (1.41-1.93): no head and no candles to be seen, only the hood standing up as a point; it is under him → drop `B2`: `falls: 'B4 B,F3 F5,S2 S'`.
4. [should] walk: skids .24 m/s, the most of all → `step: .8` in his gait.

### band_tunneler: 7 REJECT
Works: low stalk with real weight on both legs; the haft bends his whole back in atk (.59-.77); he comes up sack first.
1. [must] atk and cast are one deed: both `heave+cleave` (@0.57, @.7), moments 2-7 picture for picture. The cast should say "down" → `cast: 'uplift+sunder@.7'`, or, as he goes under the floor, `cast: 'hunch+quake@.7'`.
2. [must] dieF moments 7-8 (1.67-1.93): he has lain with his head on the floor (1.41), then lifts head and breast again and stays so → drop `F5`: `falls: 'B4 B,F F4,S3 S2'`.
3. [should] walk: the upper point of the pick stands before his mouth all the way → `lay` the head of the pick flat, or carry `shoulder`.

### band_doorman: 6.5 REJECT
Works: the idea of the cast: door back (.66), then the whole door put before you with the body behind it (.85-1.24).
1. [must] stance, walk, cast: the same door inside out: forearm, claw and hatchet lie before the painted planks, and at the shut (.85) one sees two hands on the outside → offset `(.11, -.52, .12)` to `(-.11, -.52, -.12)`.
2. [must] atk2 (`shoulder+hook@0.6`), moments 5-7 (.63-.92): bash with the hatchet hand, door behind his back → `atk2: 'shoulder+~hook@.6'`.
3. [must] dieB moments 7-8 (1.67-1.93): he lies still and the door gets up and stands on its edge beside him → last key of the left forearm as at 1.67, or drop `B`: `falls: 'B4 B2,F F3,S2 S3'`.
4. [should] atk: the same `heave+cleave` as Bailiff and Tunneler → `atk: 'uplift+cleave@.62'`.

### band_fuse: 7.5 REJECT
Works: staggers under two kegs with the tail as a third leg; the cast scoops low and throws from the back foot (.71-1.04).
1. [must] atk2 (`exalt+stomp@0.69`), moments 5-7 (.64-.93): at .69 the knee is up, at .78 the foot is at the height of the hip, at .93 it is still in the air. Nothing is stamped on → `atk2: 'thump+quake@.8'`, both feet down.
2. [should] atk .84-.97: after the lash he holds the torch in his own face and against the lit keg. As a joke it is good, but it hides the head → hand 20 cm further out in the last keys.

### band_nightram: 8 APPROVE
Works: the best of them. The mow has the whole back in it (.58-.83), the split goes from the sky to the floor (.91-1.12), and he falls three times like a felled tree. The old cast is not counted.
1. [should] the new cast (`round+cleave`) opens with the wind-up of atk (`round+fell`): look at .34-.58 side by side → `cast: 'hack+cleave@.95'` if they are one picture.
2. [should] atk .34-1.33: the rear hoof hangs in the air for a second → hoof down from the hit on.

### band_piper: 6.5 REJECT
Works: the calm; brood (.27-.65) and then both arms up with the crook (1.04-1.23).
1. [must] run moments 5-8: from the waist up he turns out of his way, the breast to the side, the left arm across his face, the head gone behind it, while the legs run on. Walk 3-8 the same, milder; the crook swings with it from behind him to between his hooves → the arms and the breast come from the recording under `glide`: `walk: 'great/walk', run: 'great/run', rest: .95`, `drift: 0` as it is.
2. [must] atk (`jab+third@0.62`), moments 6-8 (.64-.88): at the hit the crook points up behind him, then lies across his back → `atk: 'round+hew@.62'`.
3. [should] cast: a piper who does not pipe → the left hand takes the horn to the mouth: `lay: { cast: { keys } }`, `aL: [.30, -.40, .87], fL: [-.50, .80, .33]` from .30 to .85.

### band_gilded: 7.5 REJECT
Works: 2.6 m of him and it shows: long wait, maul up at .87, down with the back behind it at 1.12; rises like something on a throne.
1. [must] cast (`gather+crush@.95`), moments 6-7 (1.28-1.52): lands well (1.04), then spins on, shows the foe his back and stands facing the other way → end it sooner: `cast: 'gather+crush@.95/1.3'`, or hold with `lay: { cast: { turn: [[0, 0], [1.05, 0], [1.28, -90], [1.52, -170], [1.76, 0]] } }`.
2. [should] hurtB: the left arm turns 140 degrees in one sixtieth (`motion.mjs`) → `hurts: 'heavy'`.
3. [should] atk2 (`knee+war2@0.76`), moment 5 (.70): maul and face both hidden just before the hit.

### band_templebuck: 7 REJECT
Works: upright, slow, clean; the only one who stands like a soldier; rises straight up out of the ground.
1. [must] atk (`gather+lance@0.63`) and cast (`heave+lance@.86`): from the hit on one deed (.62-1.16 beside .92-1.34), and `gather+lance` is also the Borrowed Plate's cast → `atk: 'ward+drive@.63'`; the cast keeps `lance`.
2. [must] stance, walk, both thrusts: the carved side of the shield is turned to his own arm; forearm and hand lie before it → `bandbook.py`, w_bell_shield: offset `(.09, -.16, .06)` to `(-.09, -.16, -.06)`.
3. [should] atk2 (`thump+hook@0.61`): shield behind the back at .77 → `'thump+~hook@.61'`, and another wind-up than the Borrowed Plate's.

### band_nanny: 7 REJECT
Works: the limp (walk 5-7 sinks at the knee); on her knees with the basket tipped over her head (1.24-1.52): that is a deed with a story.
1. [must] the censer. In stance, walk, run and hurt the chain stands level ahead of the fist like a wire, and nothing hangs on it → `bandbook.py`: w_censer on `'hang:A:2:handR'`, `(.02, -.42, .02)`, size 1.0, and in her line `hangs: [[['hngA1', 'hngA2'], [0, -.20, 0], { drag: 4, stiff: .6, grav: 14, wind: .05 }]]`. Then atk (`round+sling@0.61`) has something to swing as well; now one sees an empty hand pass (.66).
2. [should] atk2 `exalt+hunch` is also the Barn Burner's → `atk2: 'flex+hunch@.51'`.

## Across all of them
1. `stab` is dealt `… +jab`, and `jab` is a left-handed punch: whoever holds iron in the right hand never uses it (snatcher, javeliner, wick). Cure at the root: in `BLOWS.stab` of `quickfolk.js` write `~jab` three times. Every other foe with `stab` gains by it; look at them again.
2. `bash` is dealt `… +hook`, and `hook` is the right fist: the shield goes behind the back (pike, doorman, templebuck). At the root: where L is a shield, `~hook`.
3. All three shields are mounted inside out: offset of the `foreL` lines in `bandbook.py`.
4. `stomp` has its event while the foot is still up (knocker, fuse), as with the potter in round 41 → a later landing second in `STROKES.stomp`, then all who stamp are cured.
5. What hangs flies (both cages) or does not hang at all (censer, banner).
6. [should] `hurts: 'guard'` was written for guardians, who do not wince: on pike, standard, doorman and templebuck the hurt row is eight times the same picture over .74 s, and a hit is not answered → `'heavy'`, for the Banner Rat `'light'`. `gilded`, `bailiff` and `nightram` hardly answer either.
7. [should] The dice dealt the same strokes twice inside one band: `heave+cleave` to bailiff, tunneler and doorman, `hew+round` to snatcher and standard, `hopb+jab` to snatcher and javeliner, `thump+hook` to pike and templebuck, `exalt+hunch` to burner and nanny, `exalt+stomp` to knocker and fuse. They walk side by side → write the strokes out for one of each pair.
