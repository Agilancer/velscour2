# Round 39, the walking dead: the Creature Animator

Judged from the sheets in `courtz/moves` and `courtz/looks`, every fault looked at again on an enlarged crop, and the numbers of `motion.mjs`: no foot slides (0.00 to 0.02 m/s, the shroud .04 to .06; .10 is allowed). "Moment 3" is the third picture of a row, the figure in brackets its second. Daylight between a sole and its shadow is the studio's shadow; nobody is marked down for it. Where a shadow is called apart, it is further off than that of the rest of the same body. A missing arm, a hole in a belly: meant. Words in `code` are words of `quickfolk.js`. `turn` counts to his left, so -50 brings back a man who has turned on too far to his left.

### dead_rimewalker: 7.5 REJECT
Works: a stiff upright march with the lance like a gatepost, the coat hanging and lagging; atk goes back low and drives, a true lunge; he is drawn out of the ground like a plank.
1. [must] cast, moments 6 and 7 (.92, 1.10): a line of ice is to leave from the lance, but the empty left hand strikes and the lance trails at the hip, its point on the floor behind his right side, about 100° off the foe; moments 2 to 5 (.23 to .76) before it are one picture. `stab` was dealt its way with the left fist → `cast: 'slam@.9'` (or `'under@.9'`), the lance up by .5, its point 0 to 5 cm in the floor a stride before him at the event, held .3 s.
2. [should] atk (.78 to 1.14) and atk2 (.82 to 1.21) end in the same long lunge with the same lance → `atk2: 'mow'` or `'sweep'`: one deed ahead, one across.
3. [should] dieB, moments 7 and 8 (1.67, 1.93): the head comes up again, chin to chest, and stays about 15 cm over the floor; the lance lies across the shins. dieF, the same moments: the head upright, then still 20 cm up → neck down until the skull touches at 1.4, still from there; the lance beside him.

### dead_sergeant: 8 APPROVE
Works: the best weight of the thirteen: belly and hump are carried, the chop goes low, overhead, down, and the ground is felt; the mace raised for the rally is wide and reads from far off; the corpses lie.
1. [should] atk2, moment 5 (.76): at the hit the mace stands upright over the shoulder and elbow and fist arrive; its head never meets the foe → `'hew'` or `'sweep'` instead of `bash`.
2. [should] end of atk (1.75 s) and atk2 (1.42 s): the right upper arm turns about 172° in one picture in two of four runs of the machine; not seen on the sheet, probably about its own length → the way home by the shorter side.
3. [should] hurt, moments 1 to 2 (.03, .10): the left arm goes from the hip to above the head in .07 s, then six like pictures → half the way, chest first, the arm .06 s later, and sinking.
4. [should] cast, moments 3 to 5 (.31 to .76): the mace is up and nothing lives → chest and mace creep on by 5°, the head late.

### dead_shambler: 8 APPROVE
Works: a true shuffle, one shoe and one bare foot told apart by the step; coat and straw hang and lag; the cast sends the bird off ahead with one hand and holds; he claws himself up well.
1. [should] atk2, moments 5 and 6 (.95, 1.17): after the backhand he turns on until his whole back is to the foe for nearly half a second, the hand at his own head → `lay: { atk2: { turn: -50 } }` from the hit on, or `'maul'`.
2. [should] atk, moments 7 and 8 (.64, .75): the idle left arm is folded up behind the back, the elbow higher than the shoulder; no shoulder does that → at most 50° behind the trunk.
3. [should] atk is stroke for stroke the pauper's atk and the widow's atk2 (`~rake+claw`) → one of the three keeps it; here `'hunch+claw'` or `'maul'`.
4. [should] dieF, moments 7 and 8 (1.67, 1.93): he ends as a kneeling lump with the rump up → hips down to the floor, or `falls` with `F` or `F2`.

### dead_shroud: 7 REJECT
Works: a bent ghoul's outline with long hands, fast and low (.73 s a round); the bite of atk2 is a real lunge, face first; he crawls when hurt.
1. [must] cast, moments 2 to 8: he is to leap and wrap. Before it no crouch, he stands with his arms up (.28 to .67); after the landing (.87) he spins once round: at 1.07 his back to the foe, at 1.27 he looks the other way on crossed toes and embraces the air → `cast: 'hunch+pounce@.86'`: deep before, both hands closed round the foe at the hit, knees giving, face ahead until he is home.
2. [must] dieF, moments 6 and 7 (1.37, 1.62): he lies at 1.11, then the head rears up to 90°, then the whole chest is lifted off the floor (its shadow apart), at 1.87 he lies again: a dead man looks up → `falls` with `F` or `F2` in the place of `F4`; or neck and chest held from 1.11 on.
3. [should] atk, moments 6 and 7 (.72, .89): he folds until the head is at his own ankle and the hand strikes his own foot; the recording bends, and the prowler's back is bent already → chest 25° less, or `'claw'`.
4. [should] walk 2 and 3, run 1 to 4: the trunk curls past level and the face looks at the floor → head up by 20°, eyes on the prey.
5. [should] single threads stand in the air beside hands and thighs, stiff as twigs (atk .22 and .39, cast .28 to .67, run 6 and 7) → each one wholly to its own bone, or away.

### dead_slagback: 7 REJECT
Works: hump and rock are carried with every step; the chop with the pick is excellent, high, heavy, before him; a blow hardly moves him, as it should be.
1. [must] cast, moments 5 and 6 (.87, 1.06): the event is at .83, and there the foot is at the height of the hip, sole to the foe: a kick on one leg. It comes down at about 1.26 with nothing giving under it. He is to cough and bring the roof down → `cast: 'scream@1.0'`: doubled up, then the cough upwards; or `stomp` with the event where the sole meets the floor, boot down in .1 s, trunk and rock dropping with it.
2. [must] atk2, moments 5 to 7 (.82 to 1.19): the fist strikes, his whole back is to the foe and the pick lies over his left shoulder; its iron never comes near anybody. Before it (.26 to .63) the haft lies across his face and nothing moves → `atk2: 'sweep'` or `'split'`; hips no more than 40° off the foe at the hit.
3. [should] walk: 3.27 s a round, each foot hangs in the air for more than a second: slow motion, not weight → a shorter stride (`step: .7` in his gait instead of the 1 of `lurch`), about 2 s a round.
4. [should] cast, moment 4 (.67): the haft across the eyes → hand 20 cm higher.

### dead_sleeper: 7.5 REJECT
Works: a thin hungry walk of 1.2 s and a low quick run with both hands ahead; whipped about when he is hit; a pack of these reads at once.
1. [must] atk2, moments 5 to 7 (.53, .66, .77): the starving pauper, "nothing but teeth", kicks to the height of the head like a fighter, spins once on one leg and shows the foe his back. His row has no word for atk2, the dice chose `kick` → write `atk2: 'bite'`.
2. [should] atk, moments 7 and 8 (.58, .67): the idle left elbow stands up behind the back above the shoulder → at most 50° behind the trunk.
3. [should] dieF, moment 7 (1.67): flat at 1.41, then hip and knee draw up into the air, then flat again → hips and legs held from 1.41 on.
4. [should] atk is the shambler's and the widow's (`~rake+claw`) → see there.

### dead_smelter: 6.5 REJECT
Works: the belly leads, the boots march wide apart; the wind-up of the cast, ladle high and everything glowing, is a poster; the kneeling end has weight.
1. [must] atk, all eight moments: up to .60 he stands with the ladle before his belly, no wind-up; from .78 to 1.14 he is on one knee with his whole back to the foe and the ladle hidden before his own chest: a blow that nobody sees → `atk: 'sweep'` or `'hew'`, the ladle out to the right side by .4, across before him at the hit, hips no more than 40° off.
2. [must] cast, moments 5 and 6 (1.13, 1.40): he strikes the floor and fire runs out in a cross, and at that very stroke the ladle is wholly under the floor (1.13), then half in it, only the rim to be seen → hand and wrist up until ladle and haft lie on the floor, 0 to 5 cm in, held .3 s.
3. [should] atk2, moments 6 and 7 (.90, 1.07): the hit itself is good, then he turns on, his back to the foe, legs crossed → `'heave+cleave@.7'`, or `turn: -45` from the hit on.
4. [should] dieF, moments 6 to 8 (1.41 to 1.93): ladle and hand hang about 25 cm over the floor, their shadow apart, and are drawn to the belly after he is dead → hand flat, the ladle beside him.
5. [should] cast, moments 3 to 5 (.36 to .87): one picture → creep on by 5°, the ladle swaying after.

### dead_stoker: 8 APPROVE
Works: atk is the best stroke of the thirteen: the shovel out to the side, then up from below in a deep lunge; a stoker's march with cap and apron lagging; the cast is a man lifting a shovelful.
1. [should] dieB, moments 6 to 8 (1.41 to 1.93): the shovel hangs level about 25 cm over the floor, its shadow clearly apart, one end in his side; in dieS the haft hovers too → hand and shovel flat on the floor beside him (the hand 20 cm further out, the wrist turned until the blade lies).
2. [should] atk2, moments 1 to 3 (.07 to .48): he stands as he stood, no wind-up; from .89 to 1.09 he is turned past the foe and the shovel is gone behind him → `'hack+scythe@.74'`.
3. [should] walk 4 to 7, run 5 to 8, hurt 7 and 8, and from above: the blade stands before his face; cast 1.42 the haft across his mouth → carry it 20 cm lower and further out, or over the shoulder.
4. [should] atk, moments 5 to 7 (.70 to 1.02): at the kneeling leg the boot top gapes and one looks past the shin into it → the rim of the boot to the shin.

### dead_tallow: 8 APPROVE
Works: a sleepwalker with both arms before him, and the candelabra stays upright on every step; the shove takes both hands and all of him; the cast grows from a hunch to open arms; the face is to the foe throughout.
1. [should] atk2, moment 5 (.54): a front kick, dealt by the dice because his row has no word. He has a candlestick in his skull → `atk2: 'butt'`.
2. [should] dieB, moments 6 to 8 (1.41 to 1.93): the chest is bridged up on one shoulder, skull and candelabra hang down behind it and are not to be seen → tip him on to his side until the candles lie on the floor in sight.
3. [should] dieF, moments 6 to 8 (1.37 to 1.87): he rolls from one side to the other after he lies, and the candelabra goes up and down with it → held from 1.37 on.
4. [should] atk, moment 5 (.54): the left arm crosses the candles → elbow 15° lower.

### dead_tuesday: 8 APPROVE
Works: a real stagger, the boots stay where they are put; he uses the stump as if the hand were still there; the bite is a lunge with the whole trunk; the scream sinks into a crouch; clean corpses.
1. [should] atk, moments 7 and 8 (.64, .75): the elbow of the stump stands up behind the back above the shoulder → at most 50° behind the trunk.
2. [should] atk2, moments 3 and 4 (.22, .39): the bone of the stump is right before his mouth while he winds up to bite → 20° out to the side.
3. [should] hurt: the left forearm turns 72° in one picture (machine) → share it with the upper arm.

### dead_webbed: 7 REJECT
Works: he twitches as if something else pulled the strings; the cast pushes ahead with both hands and stays there (.82, 1.00); atk winds up wide; he drags himself out of the ground well.
1. [must] walk and run, all sixteen moments: he goes sideways. The chest is turned about 60° away from where he goes, the shins cross each other (walk 5 to 7, run 2 and 3), the arms are held out like a scarecrow's and never move: the archer's walk of `puppet` without the bow, as with the noose in round 38 → `walk: 'plain/walkingb'` with the twitch kept, arms hanging (`rest: .95`); or another `gait`: `'drag'`.
2. [must] atk2, moments 1 to 4 (.04 to .38), and cast, moments 1 to 4 (.07 to .63), begin with the same pictures, both arms up like antlers (`gather` twice), and cannot be told apart until the foot leaves the floor → `cast: 'brood+shove@.82'`, hands gathering the silk at the belly before they push; atk2 may stay.
3. [should] atk, moments 7 and 8 (.61, .70): the idle left elbow stands up behind the back as high as the head → at most 50° behind the trunk.
4. [should] dieF, moments 7 and 8 (1.67, 1.93): shoulders and head heave once more after he lies; a strand of silk stands straight up from the waist like a nail → chest held from 1.41 on; the strand to the hip, laid flat.

### dead_wednesday: 8 APPROVE
Works: the limp is a limp, one boot late and heavy; the run throws the one arm for balance; the claw goes out to full length before him at the hit (.55); he drags himself up on one arm as he must; clean corpses.
1. [should] atk2, moments 5 to 7 (.72 to 1.06): the hand arrives (.56), then he bends double with his back to the foe, the one arm flung up behind him; also before the blow (.22, .39) one sees shoulder blades → `lay: { atk2: { turn: -50 } }`.
2. [should] cast, moments 3 to 5 (.59 to 1.10): he goes back into the ground, but he stands upright with a raised hand until .85 and is gone from the picture at 1.06, before the knee is down; nobody sees him go → down first: the kneeling begun by .5, the event at 1.3 (`'kneel@1.3'`), hand and head last.
3. [should] cast, moments 5 to 7 (1.10 to 1.60): the shin and boot of the kneeling leg are under the floor (hidden in the game while he is away) → hips up by the length of a hand if the event is moved.
4. [should] atk, moment 8 (.76): the hand goes on until it grips his own shin → 20° less in the chest.

### dead_wife: 7 REJECT
Works: headcloth and apron hang and lag, the skirt swings against the step; the hand up at .50 of atk is readable from far away; when she is hit she throws up a hand before her face.
1. [must] walk and run, all sixteen moments: the right arm stands out backwards at the height of the shoulder, the left points at the floor ahead, and neither moves by a degree while the legs walk: `totter` is a staff bearer's walk, and she has no staff (the purser in round 38) → `rest: .95`, both arms hanging with 10° of swing a step late, or both hands held before her as she holds them when she stands.
2. [must] rise, moments 1 to 4 (.09 to .82): the skirt lies round her in loose shards on the floor, and at .82 one black scrap lies by itself → the skirt drawn in to the hips until its hem is out of the ground, then let fall.
3. [should] atk, moments 5 and 6 (.64, .79): she comes down about 100° to the right of the foe, bent double, the hand in her own hem, the other arm flung up behind → `lay: { atk: { turn: 60 } }`, or `'claw'`; and a widow of her weight does not squat like a wrestler first (.20, .35).
4. [should] cast, moments 6 to 8 (.87 to 1.19): she opens her mouth and flies come out, and from .87 on the face is in her own lap → `'hunch+scream@.74'`: down first, then up, the open mouth at the foe for .4 s.
5. [should] atk2 has no word in her row and was dealt the shambler's and pauper's `~rake+claw`, the left elbow behind the back above the head (.58, .68) → `atk2: 'bite'` or `'lash'`.
6. [should] dieS, moments 6 to 8 (1.41 to 1.93): the dark back of the skirt lies as a flat board from one boot to the other, clear of the floor → its middle to the hips, hem down.

## Across all of them
1. **He strikes, and turns his back on the one he struck**: slagback and smelter (`bash`), shroud (`leap`, once round), sleeper (`kick`), milder shambler (`backhand`), smelter (`chop`), stoker (`mow`), wednesday and wife (`rake`). The recordings are not aimed → `lay` with `turn` of 45 to 50 against the way he spins, from the hit on; a test could ask it: hips within 40° of the foe from the hit until .3 s after.
2. **`bash` with something long in the hand hits with the fist**: slagback, smelter, sergeant; the iron is over the shoulder at the hit. And `stab` can be dealt with the left hand while the right holds a lance (rimewalker) → for whoever carries a weapon never the ways `...+hook` and `...+jab`; `hew`, `sweep`, `split` instead.
3. **The walk of somebody with a weapon on somebody without one**, again: webbed (`puppet`, the archer), wife (`totter`, the staff). It was the first point of round 38 → cure the two words themselves for empty hands, then nobody comes back with it.
4. **No word for atk2, so the dice choose**: a pirouette for the pauper, a front kick for the candlestick, somebody else's claw for the widow → every row its own word.
5. **What the dead hold does not lie down, and the dead move again**: shovel and ladle 25 cm over the floor (stoker, smelter); heads up (rimewalker); chest, head or knee once more after 1.4 s (shroud and tallow with `F4`, sleeper with `F2`, webbed) → hand and thing on the floor, all bones still from 1.4 s on.
6. **The idle arm behind the back, elbow above the shoulder** in every `claw`: shambler, sleeper, tuesday, webbed, wife. The recording bends the trunk and the dead are bent already → that arm at most 50° behind the trunk, once, in the word.
7. **One claw for three**: `~rake+claw` is atk of shambler and sleeper and atk2 of the wife, and they are met in the same crowd → three different ways written into the rows.
8. **The wind-up stands like a photograph** for .3 to .5 s (casts of rimewalker, sergeant, smelter; atk2 of slagback and stoker), and hurt is one pose reached in .07 s → creep on by 4 to 6°, the head late.
