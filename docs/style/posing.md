# Posing: how a hero stands, winds up and strikes so that it is read from above

**The rule in a line:** the weight sits on one leg, the shoulders answer the hips, the face is lifted to the camera, and what the hero is seen by stands beside the body, never in front of it.

[`animation.md`](animation.md) says how somebody moves; this page says what a single picture of it has to be. It was written on 26 December 2026 out of twenty texts by people who do this for a living or study it (the list is at the end, with what was *not* read), then tried on all twenty heroes and measured.

## Why this game needs its own rules

The game's camera looks down at about 51 degrees (`PITCH = .9` in `poses.mjs`) and a hero is a thumb's breadth high on a phone. From there:

- **Up and down is squashed to six tenths, depth to eight, width not at all.** A pose that is told by height (a raised chin, a bent knee, a sword held upright before the nose) is lost. A pose told by *width and depth* (a hip pushed out, a weapon held aside, one shoulder before the other) is seen from every side.
- **The legs vanish under the trunk**, so the lean of the trunk has to say what the legs would have said.
- **A head bowed by 25 degrees is hair.** At eye level it looks grim and thoughtful; from the game's camera there is nobody there. The animators of Path of Exile name this as the trap of the trade: it feels natural to pose at eye level, and then the action is gone from where the player sits.
- **A blow that comes straight at the camera, or straight away from it, has no length.** Draw it as an arc that crosses the picture.

## Numbers

What `node tools/tests/poses.mjs` measures without a browser in ten seconds. A `!` is a fault, the exit code says so too.

| What | How much | Why |
|---|---|---|
| **weight** on the heavier leg | 58 % or more | "Contrapposto": one leg carries, the other is free. At 50 to 56 % nobody is standing, somebody is put there |
| **against**: tilt of the hips less tilt of the shoulders | 4 degrees or more; good poses have 9 to 20 | The hip over the carrying leg is high, the shoulder over it is low. This is what makes a body look alive while it does nothing |
| **twist**: shoulders turned against hips | 8 degrees or more; 13 to 20 is right | A spring that is wound: he could strike now. Without it he is a soldier in a row |
| **bend**: the angle in the line foot, hip, crown | 4.5 degrees or more (it was 6 until the stands were written from zero: they stand upright, by the owner's order), foes that creep 25 to 60; **a hero never crouches** ([who stands how](../briefs/weapons_in_hand.md)) | One line of action from the foot to the head, a C or an S, never a pole |
| **nose** under the horizon | 14 degrees at most when standing; after a blow never longer than .3 s beyond 28 | The face. The rig itself lifts it beyond 22 (see below) |
| **weapon** seen beside the body, mean of eight sides | 45 % or more | Beside the trunk it is an outline, before the trunk it is a colour |
| **other** hand's thing, the same | 30 % or more | A shield, book, cup or lamp is half of who somebody is |
| Shift of weight | one round 5 to 12 s; it rests four tenths of the time at each end | Slower is heavier or calmer; the two ends differ by 2 to 6 % of the leg's length and 3 to 15 degrees of the head |
| Boots | a sole on the floor slides at most .10 m/s, sinks at most 12 mm (`feet.mjs`, a minute of standing) | One boot that skates undoes everything above it. **One recording to stand in for each hero**: every change to a second one moves the feet |
| Foot of a staff | wanders at most 5 cm (`feet.mjs`) | He leans on it. A staff that slides over the floor is held up by nothing |
| Breath | 10 to 17 a minute, 4 to 6 seconds each (`feet.mjs`, "bobs") | `gait.breath` is a speed, not seconds: 6.28 divided by the seconds you want. The Monk had 5.4 in it and panted 50 times a minute |
| Hands | at most 70 degrees against the forearm (`wrists.mjs`, 0) | A sharply bent wrist reads as crippled, a straight one as wooden: strong, a little curved |

**One hero is allowed to stand evenly: the Monk.** A symmetrical pose says rest and balance. Because nineteen others lean, he is the still one at a glance; give a second hero an even stance and both lose it. **The lute** is let off the 45 %: it lies on the Bard's belly by its nature. **The Rogue's daggers** need 40 %: blades of 40 cm, one at the ribs and one at the thigh, never stand as far out as a sword, and in December 2026 her arm was once stuck out sideways only to please the number. A number that asks for a worse picture is the number that is wrong.

## What a pose says

| To say | Do | Who has it here |
|---|---|---|
| pride, scorn | chest forward and up, elbows away from the body, chin level or higher | Vampire, Paladin, Arcane Sorcerer |
| animal, hunger | belly and head forward, back round, knees bent, weight over the front foot | Dragon Knight, Barbarian |
| thinking, sick, old | the head leads, chest sunk, shoulders raised | Necromancer, Wizard, Carrion Witch |
| ready to go this instant | weight over the front foot, heel of the hind one light, one shoulder before the other | Rogue, Boomerang Knight, Dragoon |
| waiting, guarding | weight on the hind leg, the thing that guards stands before and *beside* | Paladin, Lancer |
| heavy load | the hip goes out to the other side, away from it | Death Knight, Totem Master |
| at ease, dangerous all the same | one hip far out, the head aslant, hands apart | Bard, Gunner |
| toward somebody / away | the whole trunk leans, not the neck | attraction and disgust: Carrion Witch bends over what still moves |

- Near the edge of balance is exciting, well inside it is calm. Push the hip until he would just not fall.
- Low is strong, high is quick, wide is firm, narrow is elegant. Pick one and exaggerate it; do not average.
- Open hands are friendly and restless, a hand at rest is calm, a fist is hostile. An empty hand is never forgotten: it has a job or it hangs.
- **Simplify, then exaggerate.** First take out everything that does not serve the one idea, then push what is left by a third. Same measure of exaggeration for all twenty.

## The twenty

Each line is one idea; the code is the line `poise:` in `src/anim/own/<class>.js`, with the same sentence over it.

| Hero | Weight | The idea |
|---|---|---|
| Paladin | hind (right) | he waits behind the shield, the chest carried high, the mace beside the head like a candle |
| Barbarian | left | he would rather have begun already: over the front foot, chin out, an axe on either side |
| Rogue | front (left) | knees like springs, one shoulder before the other, both blades clear of the body |
| Ranger | front (left) | one hip out, the bow's side to the viewer |
| Monk | both | like a post; three uprights, legs, back and staff, the book in before the belly; he sinks a finger's breadth with his breath and rises again |
| Gunner | hind (right) | a man at a bar: one hip out, the head aslant, one pistol at the sky and one at the floor |
| Lancer | front (left) | behind the wall, pushed into the front knee |
| Totem Master | pole side (right) | the pole carries a third of him; the idol stands on his open hand and sees you first |
| Vampire | front (left) | the line of beauty on purpose: hip, other shoulder, chin over everybody; the cup held out as if to a guest, the blade slanting out behind the hip |
| Wizard | staff side (right) | he hangs a little on his staff, the brow already at the next page |
| Necromancer | left | drawn back on the far leg, head aslant like a crow over something that still moves |
| Death Knight | front (left) | so much iron on the right pushes the hip out to the left under it |
| Dragon Knight | front (left) | a beast before the leap, the horns first |
| Dragoon | hind (right) | the hind leg bent like a spring, the wing on that side lower |
| Ninja | hind (right) | he does not move; only the front foot weighs a little more or less |
| Bard | left, then the other | he hears something and his hip goes with it |
| Slime Lord | hind (right) | he sags on one leg, belly first, the mace hangs out to the side |
| Carrion Witch | crook side (right) | both hands' worth of her hangs on the crook |
| Boomerang Knight | front (left) | on the front foot, looking along his arm |
| Arcane Sorcerer | right | light on one leg, the shoulder of the hand that leads comes forward; on the other leg than the Vampire, who was his double |

## The written stand: how every hero stands since December 2026

**Every stand is written from nothing in [`src/anim/stand/<class>.js`](../../src/anim/stand/index.js), and nothing older shows through it.** The owner looked at the Ranger after three rounds of corrections and said: *"That pose is not natural. Completely restart, do not use any of the original pose."* They were right: an old stance under a new correction keeps its wide feet, its hip in the air and its shoulders of somebody else. A foe has the same thing as `stand: { … }` in its line in `src/anim/lines/`.

Written in the order in which a sculptor builds a figure, everything in the room and not relative to the bone below (the exact words of each entry stand at the head of `src/anim/stand.js`):

| Step | Say | Numbers that look like a person |
|---|---|---|
| 1. The boots | `boots: { L: [cm out, cm ahead, toes out], R: … }` | ankles 26 to 48 cm apart; the free boot 8 to 20 ahead; toes 8 to 25 degrees out. Wider than 55 is a goalkeeper |
| 2. Which leg carries | `on: 'R', over: .68` | .60 to .75. The leg that carries is straight, the hip lies over its boot: a plumb line from the pit of the neck meets that ankle |
| 3. The pelvis | `hips: [pitch, yaw, roll]` | roll 4 to 9 degrees, **high over the leg that carries**: `on: 'R'` is roll **-**, `on: 'L'` is roll **+** |
| 4. The chest answers | `chest: […]` | rolls the other way, 5 to 11 degrees against the hips; turned 15 to 30 against them; pitch at most 12 |
| 5. The head | `head: […]` | level within 3 degrees, nose at most 14 down |
| 6. The arms last | `aL fL hL aR fR hR` | the upper arm hangs .14 to .42 out from the ribs, the elbow bent 20 to 65 degrees; a thing with weight hangs or rests, it is never held out stiff |
| 7. The second pose | `then: { every: [6, 1.6, 3.4, 1.8], …what differs }` | the weight goes over, **the boots stay**; hips first, chest .2 s after, hands half a second after |

- **A free knee goes forward over the second toe**, never inwards and never straight out. Two bent knees are a crouch, two straight ones a soldier in a row.
- **The same stand at peace** is `peace: { … }` in the same file: weapon stowed, hands empty.
- **The hand that holds nothing says who he is**: a fist is hostile, fingers spread wide are open and wild, half closed is calm (Wang, Fox Tree, Walker, Neff 2014).
- **Every blow ends in this stand.** The first and the last key of a deed are the new stand; a deed that still knows the old one stops in it and slides.
- Look at it large and from the front before anything else: `node tools/review/bench.mjs <dir> <hero> rows=stand`; blows frame by frame: `rows=film clips=atk,atk2`.

## How a poise is made (the older way: a stance, and a correction on it)

Only for whoever has no written stand yet.

1. **Write the idea as one sentence** before any number. No sentence, no pose.
2. **Sketch with numbers**, without touching the file: `node tools/tests/poses.mjs rogue v=1 try="{ dur: 6, keys: [[0, { root: [.2, 0, 0], hips: [0, 6, 7] }]] }"`.
3. **Write it**: `poise: poise(T, A, B)` in `own/<class>.js` (`poise` comes from `own/kit.js`). `A` is held for four tenths of `T`, then the weight goes over to `B` (only what changes), rests and comes back. T differs from hero to hero, so that no two breathe together. The hips start and arrive a twentieth of T before the back, neck and head as much after it (`poise()` in `kit.js` does that by itself).
   - `root: [left, up, forward]` in leg lengths, `hips spine chest neck head: [pitch (+ forward), yaw (+ left), roll]`, `kL kR` move a foot: all these are **added** to the stance and to the recording that plays under it.
   - `aL fL hL aR fR hR: [outward, up, forward]` are directions and **replace** what was there.
   - A fourth argument, `[left, right]` in degrees, lifts a heel and leaves the ball of the foot down: `poise(12, A, B, [0, 27])`, the Ninja. Whoever pushes the knee far over the toes needs it, or the shin bends like rubber over a flat boot.
   - **The signs that everybody gets wrong**: weight on the *left* leg is root x **+**, hips roll **+**, spine and chest roll **-**, head roll **+**. Weight on the *right* leg is all of it the other way round.
4. **Measure**: `poses.mjs <hero> v=1`. `worst` is the worst of the eight sides: it may be 0 (something is always behind him once), the mean may not.
5. **Look at it**: `node tools/review/judge.js <dir> <hero> rows=stand,cam z=1.5` (the game's own light; the small picture at the end is the true size) and `node tools/review/bench.mjs <dir> <hero> rows=calm` (one round of the shift, also as a black shape). **Then enlarge both hands.** The owner found a wrung wrist on a screenshot that a whole round of critics had passed.
6. `wrists.mjs`, `hafts.mjs`, `elbows.mjs`, `inside.mjs`, `whips.mjs` for that hero: must be 0. `feet.mjs <hero>`: no `!`. `webs.mjs only=<hero>_ calm=1`: how much cloth is torn between sleeve and hip in this new pose.

**Breath and small deeds** (`stir.js`, for heroes, foes and folk alike): nobody writes them by hand.
- *Breath* goes in for .38 of its time, falls out for .47 and rests for .15 (Tsoli and others 2014). The ribs go up about as much as out, the collarbones rise 2.6 degrees and come .12 s after the ribs, hips and legs stay still. A sine wave is a pump. `gait.breathe` is how deep, `gait.breath` how fast.
- *Small deeds*, every 6 to 14 s, thrown with each body's own dice: `scan` (a look round), `heft` (the grip is weighed), `roll` (one shoulder), `shift` (the weight goes over, the free heel lifts and the ball stays). `gait.stir: { every: [6, 14], of: ['scan', 'roll'], s: 1 }`, or 0. Who leans on a staff never hefts it; who looks at a foe does not look round.
- *For all twenty at once*: `bearing.js` is laid over every hero's own file last. `AIR` is seconds a breath, `STIR` the small deeds, `TOES` how far a boot may point outward, `poise` a constant correction on trunk and boots, `shift` how much of the hip thrown sideways is left.

**Where it sits in the rig** (`rig.js`, `poise()`): the lowest layer. It weighs 1 when he stands and nothing plays, a step or a clip takes it away smoothly and it comes back after. It never fights a blow; so a blow must be good by itself.
**Eyes up** (`rig.js`, just before `solve`): whenever a hero's nose points more than 22 degrees under the horizon, neck and head give back up to 24 degrees, never bending the neck further than it goes. Not in `die`, `wake`, `pray`, `drink`. It is a net, not an excuse: a blow that needs it all the time bends the back too far.

## What a hand holds

The critics of round 8 found no broken wrist on forty hands, and five faults in what the hands *held*. No number had told us; look for these first:

| Fault | Why it happens | Cure |
|---|---|---|
| The Gunner's pistol was upside down | the rig turns a fist about what it holds until it lies in line with the forearm. Aim the barrel *sideways* off the forearm, and "in line" is a quarter or half a turn away | `h` may differ from `f` upwards (by 10 to 15 degrees), hardly outwards. Move the whole arm outwards instead |
| The Totem Master's hand was inside his idol | a thing thicker than a haft in a closed fist | what is thicker than a wrist stands on the open palm: `HOW` in `src/anim/arms.js`, `rest`, not `grip` |
| The Bard had no lute | brown on brown, before the belly, the neck behind his own forearm | body of the lute out past the hip, neck steep across the breast, both forearms beside it |
| The Boomerang Knight had no face | held high, the wood stood before it from in front | under the collar bone and out |
| Monk and Wizard were one man | same staff, same book, same height, same side | one of the two gives way: a thing held *in* against one held *out* |
| The crook, the pole and the staffs wandered over the floor | the foot of the staff hung from a hand that sways | `arms.js`, `S.pin`: where it has been set down it stays, and it turns in the fist |
| The Paladin's mace went through his shield | the man in the recording had no shield as tall as a door | the shield arm swings clear before the weapon comes and shuts behind it: `ward.mjs` works it out, `door.mjs` tests it |
| The running Paladin had no mace | upright before the breast it is gold on cream, and from above it covers chin and mouth | over the shoulder, its head a hand's breadth outside and behind |
| Hiding behind the shield he had no mace either | it stood behind the shield or at his ear | beside him, a hand's breadth further out, seen past the rim |
| On the way home the shield wiped across his throat | it was led home by the shortest way | first down and out, then in |

**The way home belongs to the pose.** The further the stand lies from where the blows end, the harder the arms are snatched back into it, and no sheet shows it. Give `poise` its fifth value (.36) and run `home.mjs`; tip of the weapon 11 m/s and hand 5 are the limits, 2 to 8 and 1 to 4 are good.

**Cloth has a memory of the pose it was baked in.** Before an arm is lifted far from the body, look under it from behind: what was never seen has never been painted, it is black. The Totem Master's elbow came down to the ribs for that; the idol stands as high as before.

**A lean backwards is a fall.** Pushing the Arcane Sorcerer's curve until the number was green tipped him over his heels. The curve may go to the side or forwards; whoever stands behind his own feet needs something that holds him.

## At peace

**The rule in a line:** when nobody is there to be struck, the weapon hangs on him and his hands are free ([`gear.md`](gear.md), "Stowed"; the owner asked for it). The Paladin is the first; how far it is stands there.

- The table of the twenty above is how they stand **ready to fight**. At peace each has a second stand, and it is the same man with the tension let out.
- **An empty hand has a job or it hangs.** Now there are two of them: never two arms held as if something were still in them.
- **No hand rests on what is put away.** The owner, 29 December 2026: "I don't like the paladin having his hand on his weapon when it's put away." The hand that lay on the mace hangs now (`peace.rests` in a hero's file would lay it there again; nobody says it). An arm that hangs beside a thing at the hip must pass it when he goes: hang the thing before the arm (`peace.hip.way`), carry the arm a hand's breadth out in the run (`peace.runPose`), and let `stowed.mjs` say ARM 0.
- The outline changes: the shield is seen from behind and the mace from the side. He must still be known at the size of a phone, from in front too.
- The way from one stand to the other is a movement like any other, with a hand that goes to the hip and a shield that comes from the back. It is cut short at once when a blow is due.
- `poses.mjs` measures what is in the hand. What is stowed is looked at, from four sides.

## A blow is three pictures

1. **Wind-up**: shown, held a moment longer than is true, squashed; the heavier, the longer. The eye must see the fist before it sees the punch. In a game part of this happens in the player's head before the click, so it is short, not absent.
2. **Contact**: stretched; the straight hind leg, the bent trunk, the arm: one line like a sling. The weapon beside the body, seen from above. The face up.
3. **After**: this is what is really *seen*. The quick part is a blur; weight is told by how far the body is carried and how long it takes to come home. Hold it as a pose that still creeps, never frozen.

- Feet and hips first, then trunk, then arm, then hand, then blade; the hand trails the forearm, the blade trails the hand. Never all at once, never all to a stop at once: the head arrives last.
- Swing through, not as if something had stopped it in the air (the animators of Path of Exile call that the squeaky hammer).
- A big thing needs a big effort in the *body*: neck, shoulders, a step to catch the balance. People believe the size they see, and what they notice first is a large thing that moves without strain.
- Body and weapon are one system: take the pose of both together.
- One or two pictures more or less in the wind-up change the whole blow. Try it before rewriting it.

`poses.mjs <hero> blows=1` measures the picture of each hit; `faces=1` lists who shows only hair after a blow, a skill or a sign.

## Right and wrong

| Wrong | Right |
|---|---|
| Both feet alike, hips level, shoulders level | weight on one leg, hip up on that side, shoulder down on that side |
| Sword upright before the breast: fine at eye level, gone from above | sword aside, over the shoulder, or low and out |
| Head bowed to look menacing | head level, *brow* and shoulders do it |
| The cup, the shield, the bow before the face | a hand's breadth aside, so that the face stays free from in front too |
| The hip pushed out and the shoulders pushed with it: he falls | the shoulders come back over the foot |
| A sway like a pendulum | rest, go over, rest, come back |
| Two or three recordings to stand in, "for variety" | one, and `poise` over it: that is the variety, and the boots stay |
| Everybody's round is six seconds | 5 for the restless, 12 for the still |
| Pushing a pose until the numbers are green | the numbers say what is broken, the picture says what is good |

## Checklist

- [ ] One sentence says what this pose is, and nobody else has it.
- [ ] As a black shape at the size of a phone: who is it, where does he look, what does he hold?
- [ ] `poses.mjs` without a `!`.
- [ ] Both hands enlarged: fist, wrist, forearm one line; the haft inside the fist.
- [ ] Feet: both on the floor, toes a little out, knees over toes; `feet.mjs` without a `!`; as wide as a man stands (26 to 60 cm across, `stance.mjs`), looked at bare, without what he carries (`bare=1`).
- [ ] `home.mjs` without a `!`: nothing snaps into the stand after a blow.
- [ ] From behind, with every arm where the pose puts it: no black under it.
- [ ] What is held: right way up? A finger to be seen round it? Whose double is it at the size of a phone?
- [ ] From the front at eye level nothing covers the face either.
- [ ] At peace: the second stand, with everything stowed, looked at from four sides.
- [ ] The round of the shift looked at once from first to last: no jump where it closes.
- [ ] `wrists hafts elbows inside whips` 0; `play.js` in three sizes, pictures looked at.

## What was read, and what each gave us

Read in full or nearly so on 26 December 2026:

| Source | What we took |
|---|---|
| Path of Exile, [An Interview with our Animation Department](https://www.pathofexile.com/forum/view-thread/1657701) | the trap of eye level; legs lost under the trunk; an arc in line with the camera has no force; break a limb if it reads better from above; swing through |
| Jonathan Cooper, [The 12 principles of animation in video games](https://www.gamedeveloper.com/production/the-12-principles-of-animation-in-video-games) | quick in, slow out; weight in the follow-through; strong held poses; the head settles last |
| Valve, [Dota 2 character art guide](https://help.steampowered.com/faqs/view/0688-7692-4D5A-1935) | who and which way he faces, at the first glance; a hero is designed with the pose in mind |
| Riot, [Clarity in League](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/) | the outline first; it points at where the power sits; a plain body is carried by its motion |
| Neff and Fiume, [Methods for exploring expressive stance](https://www.cs.ucdavis.edu/~neff/papers/stancePrePrint.pdf) | stance is shape plus balance; the edge of balance; chest, belly or head forward; the S line; elbows and raised shoulders |
| Neff, [Lessons from the arts](https://www.cs.ucdavis.edu/~neff/papers/LessonsFromTheArts.pdf) | simplify, then exaggerate; uneven poses pull, even ones rest; nobody is ever still; wrists strong but not stiff; trunk before limbs |
| Yamac, O'Sullivan, Neff, [Perception of physicality errors](https://www.cs.ucdavis.edu/~neff/papers/PerceptionOfPhysicalityErrors_TAP_2024.pdf) | effort is read from the motion, weight from the size of the thing; neck and head tell most; less than about a quarter of difference is not noticed |
| Wang, Fox Tree, Walker, Neff, [Impact of hand motion on personality](https://www.cs.ucdavis.edu/~neff/papers/HandMotionPersonality.pdf) | what open, resting and closed hands say; lean and shift of a few degrees and centimetres already change who somebody is |
| 80 Level: [Studying game animation principles](https://80.lv/articles/studying-game-animation-principles) | start and peak first; the line of action like a sling; show the fist before the punch; the bow's side to the viewer |
| 80 Level: [Animating characters and creatures](https://80.lv/articles/subtleties-of-animating-characters-and-creatures-in-maya) | weight lives in hips and legs; the step that catches the balance; look from other cameras |
| 80 Level: [Character action animation](https://80.lv/articles/insight-into-character-action-animation) | the hand drags behind the forearm, the sword behind the hand |
| 80 Level: [A fighting-game combo](https://80.lv/articles/animating-guilty-gear-inspired-fighting-game-combo-in-maya) | hold the wind-up of the heavy ones longer |
| 80 Level: [A tiny character with a massive weapon](https://80.lv/articles/breakdown-animating-tiny-character-with-massive-two-handed-weapon) | body and weapon are one system; three pictures: wind-up, impact, recovery |
| Game Developer: [12 principles for game animation](https://www.gamedeveloper.com/game-platforms/12-principles-for-game-animation) | the blacked-out test; the deed never inside the trunk's outline; pose with the game's camera open |
| Wikipedia: [Contrapposto](https://en.wikipedia.org/wiki/Contrapposto), [Figura serpentinata](https://en.wikipedia.org/wiki/Figura_serpentinata), [Twelve basic principles of animation](https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation), [Laban movement analysis](https://en.wikipedia.org/wiki/Laban_movement_analysis), [Stance (martial arts)](https://en.wikipedia.org/wiki/Stance_(martial_arts)), [Biological motion](https://en.wikipedia.org/wiki/Biological_motion) | the carrying and the free leg; the spiral; the moving hold; weight before for attack, behind for guard; people read a mood from a dozen moving points |

**Not read or seen, so nothing here leans on them:** no video at all (YouTube asked for a sign-in, also for transcripts), so the talk on the animation of Skullgirls (Game Developers Conference 2014) is known only from [somebody's notes](https://dandylyons.github.io/Clippings/Making-Fluid-and-Powerful-Animations-For-%27Skullgirls%27); the paper on the line of action by Guay, Cani and Ronfard and Lasseter's paper of 1987 (their servers let no program in; Lasseter only as Neff quotes him); two articles by Riot on single champions that no longer exist. Whoever can watch videos should start with those three.

## Still open

- The poses of *walking and running* follow the recordings; `poise` does not touch them. The same four questions (weight, against, face, weapon beside) could be asked of the passing picture of every stride. For the Paladin two critics asked them in round 10, and he failed on face and weapon; since then his right arm and his shield keep their own pose over the recording (`moves.keep`). For the other nineteen nobody has asked.
- The twenty have been measured without gear of other sets. A wider shield or a longer sword changes "seen beside the body" by a few points.
- Foes have their own layer since December 2026: [`carriage.js`](../../src/anim/carriage.js), described in [`enemies.md`](enemies.md#how-they-stand).
- **Not obtained**, so nothing leans on them: Guay, Cani and Ronfard 2013 (line of action), Egges 2004 (idle motion), Fonseca's thesis. Their servers let no program in.
