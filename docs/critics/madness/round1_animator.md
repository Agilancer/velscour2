# Madness, round 1: the Creature Animator

Looked at: `move1`, `move2`, `move3`, `critters` (new ones only), `hud_portrait`, `hud_landscape`, `hud_pc`, `pages_portrait`, `pages_landscape`, all enlarged. Numbers marked (code) are worked out from `src/live/made.js`, `src/live/vermin.js`, `src/live/lesson.js`.
Not shown, so not judged: the imp running, the ornament running, the moment of a catch, the teeth coming towards us. `littleyou` in `move2` is an empty place; judged from `move3`.

### wisp: 8 APPROVE
Works: a burning gyroscope; rings, beads and motes each turn at their own pace, and at phone size it is a gold ring with a white heart and nothing else in the game is.
1. [should] tail: in pictures 1 to 6 it is not there, in 7 to 9 only two or three small balls come out past the ring → the last ball lies 17 units back and the ring is 13 wide (code): `-i * (.8 + 2.3 * v)` to `-i * (1.2 + 4.5 * v)`.
2. [should] path: one even speed of 2.7 m/s from point to point, a ball on a rail → hover and dart: `c.v = 2.7 * (.35 + 1.3 * Math.max(0, Math.sin(c.t * 2.6 + c.seed)))` in `flit`.

### starmoth: 8 APPROVE
Works: true wing arcs, the hind pair late behind the fore pair, the body sinks as the wings rise; the best mover of the six built ones.
1. [should] whole body, pictures 3 to 8: it turns through half a circle in .65 s lying dead level → bank into the turn: `Made.update` already reads `st.lean`, nobody sets it. Set it to the turn rate x .12, at most .5 rad, eased over .15 s.
2. [should] red arrow, pictures 1, 3, 8: it hangs inside the raised wing → the wings reach 1.07 m, the arrow hangs at .83: lift it by .45 for this one.
3. [should] same even speed as the wisp → the dart of the wisp, half as fast (1.4 a second), so that the two do not fly alike.

### scarab: 7 REJECT
Works: heavy, low, legs with knees, the turquoise reads at phone size.
1. [must] legs, all eight pictures: left and right are mirror images of each other (pictures 2, 3 and 8: front and middle foot meet on BOTH sides at once; 4 and 6: they part on both sides at once). It rows like a boat, it does not walk three and three. The legs of one side lift on the way back and push forwards on the ground, 4.5 m/s of slide (code) → `h.rotation.y = .40 * k * Math.sin(walk + p)` needs the side: `s * .40 * k * Math.sin(walk + p)`. Lift and phases are right as they are.
2. [should] same legs: once that is right the steps are still a little slow for the way, worst when it flees (.17 m of slide a step) → `walk += dt * v * 8.5 * k` instead of `(3 + v * 6.2)`.
3. [should] front and middle feet cross in pictures 2 and 8 → front reach 4.5 to 6, hind reach -4 to -5.5.

### prism: 8 APPROVE
Works: the rainbow heart and a violet ring keep it apart from the gold wisp at phone size.
1. [should] movement is the gold wisp's, beat for beat, though it is four times as rare → rings 1.6 times as fast, and darts of 5 m/s with .4 s of hanging still between them; then one knows it by its flight before the colour.
2. [should] tail as with the wisp → same number.

### teeth: 5.5 REJECT
Works: the key turns, and in the studio picture, from the side, it is the best joke of the set.
1. [must] whole model, pictures 1 to 6, 9 and 10: going away from us there are no teeth, only a dark red lid with a key. At phone size it is a purse. The bite cannot be seen in any of the ten → let this one always come in at the upper edge of the picture and leave by the lower one (`way()`: start within 60 degrees of straight away from the camera), and open the jaw further: `.08 + .62 * bite` to `.10 + 1.0 * bite`.
2. [must] gait: it is called `hop` and slides over the straw like a curling stone; the body rises 2.7 cm. The shoes go backwards in the air and forwards on the ground, 5.5 m/s of slide (code) → really hop, both shoes together: .12 s on the ground without moving (squash to .85, jaw snaps shut), .25 s in the air, .25 m high (jaw opens). If you keep the walk instead: `-.8 - 1.7 * Math.cos(p) * k`, and no faster than 1.2 m/s.
3. [should] body in the air does not tip → nose up 12 degrees rising, down 12 falling; the key goes on turning.

### hand: 6.5 REJECT
Works: read at once at phone size, ring and all; torn sinews behind it. The idea carries it.
1. [must] fingers, pictures 1 to 6: a hand laid on the ground and pushed. The finger ends stay in one comb while the straw runs under them. The sign is wrong: `1.25 * Math.cos(p)` takes a finger back while it is lifted and forwards while it stands, 4 m/s of slide (code) → `-2.6 * Math.cos(p)`, speed of this one 2.0 m/s instead of 3.1, `walk += dt * v * 11.5 * k`. Then every finger end stands still while it carries.
2. [must] knuckles: the fingers are pushed to and fro as a whole, so they leave the hand. Thumb, pictures 2 and 4: its root ball floats clear beside the bone it belongs to → keep `f.g.position.x` on the knuckle, and make the stroke by turning there (forwards and back .35 rad), with the outer two bones in a group of their own that curls .6 rad in the air. The thumb also stands .95 units above its bone: lower it by that and lengthen its first bone.
3. [should] wrist: rigid, the whole hand is one board → `palm.rotation.x` .05 to .14 and the forearm stump .15 s behind it.

### burglar: 7 REJECT
Works: the rat's gallop is a rat's, tail carried well.
1. [must] sacks, all ten: five of them, wider than the rat, hide back, shoulders and ears; in picture 7 one sits on the brow, in 1 and 2 the dark one hangs in the air beside the flank. At phone size it is a pale knot of straw on straw, no rat, no thief → one large sack (or this model at size .070 instead of .105), hung on the hips or the spine and not on the chest (the chest pitches with every bound and throws it over the head), its middle 5 cm behind the shoulders; head and ears free from above.
2. [should] the load is nailed on → it lags: .10 s behind the hips, 12 degrees, one small bounce when he stops.
3. [should] gold rim on yellow straw → a dark rim (`glow: 'shadow'`) or a coin that flies out every second.

### late: 8.5 APPROVE
Works: gathered, stretched, turned on the hind legs; every one of the eight pictures is a pose of its own and the cold blue is found at once. The best of the small runners.
1. [should] it runs like a living rat → at the turn (picture 5) let a pale double of it run on for .3 s; it is late, after all.

### murder: 6.5 REJECT
Works: five wingspans, wings out of step with each other.
1. [must] headings, pictures 2 to 8: every bird looks straight out from the middle, like the spokes of a wheel. The flock goes to the left at 4.4 m/s, while the two at the top point up the picture (pictures 6 and 7) and the one on the right, beak to the right, flies tail first. It is the formula of the rats with their tails in a knot, and there it is right. Birds do not fly sideways → for a flock in the air take the heading from the way each bird really goes: `yaw = Math.atan2(s.vx, s.vz)`, eased over .2 s, instead of `Math.PI / 2 - a + ...`.
2. [must] formation: five at the same distance at the same height, a wreath (the studio picture is a nest) → each its own radius (.5 to 1.5 of `wide`), its own height (-.4 to +.5 m) and its own pace round the middle (.5 to 1.3), so that the ring breaks and closes.
3. [should] pictures 7 to 10: washed out to the brown of the ground, only the violet line is left → fly at 1.3 m instead of 1.75, and a shadow on the ground under each.

### ornament: 8 APPROVE
Works: stands dead still for eight pictures, head up, all its weight on its feet; a statue, and the joke needs exactly that.
1. [should] stopping: the picture simply freezes, wherever the gallop was → at the stop play one of three stands within .12 s (sitting, one paw up, looking over the shoulder), then freeze, with a puff of stone dust at the feet. Then it "was over there a moment ago" and in another pose.
2. [should] phone size: a grey dash under a twig → size 1.44 to 1.8.

### sunday: 8 APPROVE
Works: a real bound, forefeet one after the other, rump up behind the ears, and it sits down properly between the runs.
1. [should] phone size: a yellow crumb on yellow straw, and no coin is seen in any picture → size 1.89 to 2.3, and the coin leaves with a hop: a kick of the hind legs of .15 s before it drops.
2. [should] back, pictures 1 to 6: brown and even, a hole between two ears → that is where it is seen from; give the back the gold of the face.

### penitent: 8 APPROVE
Works: a bear's walk, a side at a time, heavy paw rolling in; the candles ride on the hump without slipping. A tree hid him in both films.
1. [should] the pause (last four or five pictures of both films): he stops and does nothing. `stroll` calls for `sit`, `groom` or `stretch`, and the bear has none of them (code) → for him `rear`, `sniff`, `shake`; `rear` with the candles on is the picture this one was made for.
2. [should] not one flame can be seen in twenty pictures → size of the flames `.035 + .10 * k` to `.05 + .25 * k`, and let them blow back while he walks.

### dragon: 8 APPROVE
Works: down with the wings spread, up with them folded, tail as a rudder; the wingbeat reads from above.
1. [should] rust-red on blood: in pictures 1, 5 and 6 it is part of the stain, at phone size a red scribble → a brighter rim or a small flame out of the mouth every 1.5 s.
2. [should] it climbs and dives two metres lying level → nose up and down with the climb, up to 25 degrees.

### quorum: 7 REJECT
Works: green star with necks, found at once; the feet are put down one by one.
1. [must] legs: the hydra walks at .5 m/s and is driven here at 1.3 with a body of .3, that is 4.3 in its own measure, nearly nine times its walk: eleven steps a second with every leg, three to five pictures a step. No two neighbouring pictures of the feet belong together; it flickers along → its own speed of .5 to .6 m/s in `ooze`, not the slimes' 1.3.
2. [should] necks: the same three curves in all eight pictures. Three heads that never agree, and they stand like a coat rack → for this one the sway of the necks times 2.5, and every two seconds one head turns 40 degrees to another way than the walk.

### shepherd: 8 APPROVE
Works: gathered and stretched gallop, low, tail out; it circles the hero as a herding dog circles.
1. [should] pictures 3 to 5: round through more than a right angle in a quarter of a second in full gallop → turn at most 3.5 rad/s for him (now 7), and slow to 3.5 m/s in the turn.
2. [should] phone size: brown on brown → the light of its rim twice as strong.

### discharged: 8 APPROVE
Works: four legs, two and two, the body stays level and the barrels ahead; it is a machine and moves as one.
1. [should] pace: 2.3 m/s with a body of .42 is six steps a second, a patter and no march → 1.5 m/s, and the body drops 2 cm on every second step, with a click.
2. [should] it stands for a second and does nothing → the barrels go left, right, home.

### littleyou: 8 APPROVE
Works: the hero's own run with cloak and halo behind him; small and in a hurry, very funny.
1. [should] at phone size the red line is more than the man → half as strong a rim, size .36 to .44.
2. [should] 3.5 to 4.4 m/s with a body of .36 is a sprint without a stumble → a look back over the shoulder every 2 s, .4 s long.

### imp: 8 APPROVE
Works: crouched under a load as high as itself, weight on its knuckles, the greed is in the back. Judged by one standing picture and by the clips that were passed before.
1. [should] load: four sacks and no strap, nothing gives → .12 s behind the chest, 10 degrees, and one coin at each bound.

### HUD on the phone: 8 APPROVE
Works: the orbs went from about 90 to about 60 points across, from 3.9 to 1.7 percent of an upright picture; numbers still read. The sticks came down with them (middle from 648 to 685 of 844), where a thumb rests. On its side the row is one low band and the middle is free.
1. [should] hint and loot, both ways of holding it: on its side they are one line, "Stout Whale Jaw Crown Left thumb walks"; upright the loot plate lies on the hint's → while a hint is up, `.feed` one line (34 points) higher, or the hint centred in what is left of it.
2. [should] upright: the controls still begin at 543 of 844, where they began before; what the orbs gave back lies between the buttons and not in the fight → flask and Auto 20 points lower, against the sticks, and the Madness ring between them at their height.
3. [should] upright without sticks, Madness: the hero runs at 79 percent of the width and a button lies on his shoulder → while the picture is upright the lead of the camera at most 1.2 m (now 2.6), and while he is mad the camera follows at 12 a second (now 7).

### Madness gauge: 8 APPROVE
Works: the ring closes clockwise, burns when full, counts down in the same place; not to be mistaken for the great skill below. About 31 mm from the resting thumb, 18 points clear of its neighbours, and the thumb does not cross the hero.
1. [should] on its side: the word "Madness" with its dark band lies on the horns, just while they grow → the word at 8 percent from the top, or .5 s after the change; the body speaks first.
2. [should] with the skills by the thumb it is the innermost button, 73 percent across and at half height → change places with the flask, which one needs less in that half minute.
3. [should] the full ring breathes evenly, .72 s to and fro, like a lamp → a heartbeat: two beats in .35 s, then .6 s rest.

### Lesson: 6.5 REJECT
Works: ring, hand, four words: understood without reading. The hand slows down before it touches.
1. [must] upright: jar, ring and words lie on the hero; of the man under "Tap it. It breaks" a green line is left. `near()` takes the nearest thing first, and the nearest is always the one at his feet → choose what lies at least 1.8 m from him and nearest to that; if the words would still touch him (his box on the screen, 60 x 110 points), put them under the hand.
2. [must] both pictures: the tap misses. The wave of the touch is drawn round the lifting hand, 26 points down and 13 to the right, outside the ring; and the finger has no moment of touch, it turns back on the spot → draw the wave at `q.x, q.y`; hold the finger on the thing for .15 s (`c` .42 to .54) at .92 of its size, the ring snaps to .85 with it, then lift.
3. [should] on its side: it points at a red glare in which no thing can be made out; embers, stones and the pillars of the loot are still in the picture → besides `calm` ask for 2.5 s since the last blow.
4. [should] on its side the last letter touches the settings button → `room` 175 to 190 when `Y` is under 160.

## Across all of them
1. **The three that walk in code walk backwards**: hand and shoes with both sides, the scarab with one. Lift and way back belong to different halves of the step. Rule for all: a foot goes forwards while it is lifted, and `rate = pi x speed / length of the step`, without a constant. That is a sign and a number each.
2. **Speed is given in metres and the bodies are a third as large.** What counts is speed divided by size: quorum 4.3, discharged 5.5, little you 9.7 of their own metres a second. Every kind needs a speed of its own beside the gait (`S.v`).
3. **Whoever flies turns lying flat**: moth, wisps, dragon, ravens. `st.lean` is there and never set; the ravens do not even look where they fly.
4. **What is carried is nailed on**: sacks, candles. One spring on whatever `hang()` hangs (.10 s, 12 degrees) mends the burglar, the imp and the bear at once.
5. **Gold and brown rims on straw**: at phone size burglar, sunday, shepherd and discharged are crumbs, while blue, green, violet and bone white are found at once. A darker or colder rim, and 20 percent more size for everything under 30 cm.
