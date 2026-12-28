# Round 3, the people of the main story: the Creature Animator

Judged from the seven sheets, enlarged two to four times. `motion.mjs` cannot be run from this worktree (the module `playwright` is not found). Where I suspected a joint I measured the rest pose in the `.glb`: how far the knee stands off the line from hip to ankle. That line decides which way a knee bends (`limb()` in `src/anim/rig.js` takes it as the pole). Points marked "measured" come from there; every one of them was seen on the picture first. "Shared" means the fault is in the movements of all townspeople and not in this model; no shared point has cost a model its approval.

### averil: 8 APPROVE
Works: the verdict of round 2 holds. The new scarf and collar stay on the neck in every deed, nothing of them goes through the breastplate, the face is seen in all blows; the lunge of `thrust` .87 and the kneeling cut of `reap` .77 to 1.24 are as good as they were. In `dieB` the head is there again (1.67 and 1.93, face to the sky).

1. [should] `hurt` .03 to .52: STILL eight pictures of one stance, both boots nailed down, only the blade dips by some 15 degrees → chest 12 degrees back at .10 with the right boot in the air, boot 15 cm further back at .20. Find out what swallows these keys: the weight of the layer or the planting of the feet.
2. [should] `reap` .32 and .55: STILL the blade is level at the hip, the tip higher than the hand; nearly the outline of `steps` .30 and .52 → tip 15 to 20 cm over the floor behind her from .36 to .68.
3. [should] `yields` 1.09 to 2.39: the breath is larger and can now be found in the enlargement (head and shoulders up at 1.42, down at 1.74), but not at 120 pixels; the point of the sword goes up and down with it by a few centimetres → fix the point on the floor from .77 on and let the hand and elbow give; shoulders 3 cm, chest 6 degrees, the head a tenth of a second late.
4. [should] walk: STILL the blade swings from 5 degrees below level (pictures 1, 2, 8) to about 65 (picture 5) and back once a stride; `thrust` 1.27 and `reap` 1.47 go home with the tip up → 35 to 40 degrees below level, 8 degrees of swing.
5. [should] `dieF`: at 1.67 the face is seen, at 1.93 the head has rolled on and STILL only hair is left (the duel never plays it) → stop the turn of the skull where it is at 1.67.

### folk_averil: 8 APPROVE
Works: the verdict of round 2 holds. Knees over boots, heel first, trunk upright, 1.07 s a round at 1.3 m/s; scarf and scabbard ride with the chest and neither cuts into shoulder or hip in the walk.

1. [should] `talk` .44 to 2.07: STILL one held pose, the living briar pushed at the listener → briar arm down, right hand only: up at .35, palm over at .9, down by 1.4, a nod of 4 degrees at .5.
2. [should] walk: STILL the briar arm swings as far as the other → 3 degrees each way, elbow 25 bent; right arm 8 to 10.
3. [should] stand, front: the strap ends in a stiff stump with a ring before the belly, off the body → let it run on round the ribs to the scabbard, weighted to the chest.
4. [should] the row "run" is the walk wound up to .40 s → see to it that nothing sends her faster than 2 m/s.

### folk_wenna: 6.5 REJECT
Works: the best legs of the five: the knee comes forward, the coat opens over it and trails behind with weight, the boots stand; a woman who walks for a living.

1. [must] the satchel and the left arm, standing, from the front and from the game camera: the forearm goes in through the lid and the fingers come out of the side wall. It is the first thing one sees of her → move the bag 10 to 12 cm back and 6 lower, so that it lies on the buttock behind the hanging hand, tilt its upper edge to the body, make it a third narrower in depth; all its weight on the hips. Then look at the stand and at picture 0.12 of `talk`, where the wrist still touches it. If the arm must give way: 8 degrees out at the shoulder in a `moves` of her own.
2. [must] the strap at the back: a straight bar that begins in the middle of the shoulder blade and ends beside the bag, joined to nothing. The bag hangs on air → carry it over the right shoulder to the piece in front and down to the two rings of the bag; weights as the coat under it, vertex for vertex.
3. [should] the two pouches on the right thigh, walk 6 to 8: they turn with the thigh until the upper one lies nearly level and sticks out in front of the coat → weights 70 hips, 30 thigh, both pouches on one row of weights, so that they swing by 15 degrees at most.
4. [should] both calves: two loose lobes of cloth stand off behind the boot tops in stand and walk like ears → pull them to within 1 cm of the shaft or delete them; weights on the shin only.
5. [should] right knee (measured): .2 cm behind the line, the left 5.3 before it; the right one bends correctly only because the code falls back to "forward" below 1 cm → put it 4 cm forward too.
6. [should] shared: `talk`, see below.

### folk_emmet: 5 REJECT
Works: the head sits well on the neck, the rolled cuffs and the wrists stay whole in walk and talk, the little case rides quietly on the hip.

1. [must] both knees bend the wrong way. Standing from the side the legs are bowed backwards like a drawn sabre; in the walk (4, 5, 6 and 8) the thigh goes back, the knee is the rearmost point and the shin hangs down and FORWARD from it; in "run" 1 the knee is behind the standing leg and the foot before it. A bird's leg, and plain to see at game distance under the short coat. Fault of the model, not of the shared walk: the same walk is right on Wenna. Measured: the knees lie 2.7 (left) and 2.6 cm (right) BEHIND the line from hip to ankle; the good townspeople have 3 to 14 cm before it → move `shinL` and `shinR` so that they lie 4 to 5 cm before the line (about z +.035 instead of -.033 and -.044), rebind there; if the mesh knee is then not over the joint, bend the mesh forward by the same 4 cm in the rest pose. Then look at the stand from the side first.
2. [must] with it the back of the coat: the thigh that goes back lifts it to the level of the hip (walk 5 and 6, run 6 and 7), a tent over a knee that should not be there. It may cure itself with point 1; if not: back panel 60 hips and 40 thigh at the upper edge of the thigh, cloth joints for the lower third.
3. [should] behind the head: a thin dark thread, an end of the band of the spectacles, stands free in the air beside the neck in stand and walk → delete it or lay it on the skull, weights head only.
4. [should] shared: `talk`, see below. With his open hands it looks as if he were feeling his way in the dark.

### folk_tam: 5.5 REJECT
Works: the stand from the front has character, weight on one leg; coat, belt and shoulder pieces hold together through the whole stride; the long knife hangs straight when he stands.

1. [must] the knees bend backwards and outwards, as with Emmet. Walk 1, 2 and 8, run 1, 2 and 8: the knee is behind both hip and boot, the shin runs forward from it. Standing from the front the left leg makes an outward bow. Measured: 1.8 and 1.5 cm behind the line, 1.7 and 2.9 cm outward → both `shin` joints 4 to 5 cm before the line and at most 1 cm outward, rebind, the gaiter tops with the shin.
2. [should] knife and coil of wire, walk 1, 2, 7 and 8: they lie along the thigh and go up with it to 30 degrees below level, as if glued to it → 80 hips and 20 thigh, the tip of the sheath a joint of its own or 10 degrees of swing.
3. [should] a very old soldier with steps as long as those of Emmet and a chest like a drum major. The walk is shared, but `dress()` in `src/live/folk.js` takes a `moves` of his own → step a quarter shorter, 1.15 s a round, chest 6 degrees forward, one knee a little stiffer than the other. Not before point 1.
4. [should] shared: `talk`, see below.

### folk_lisandra: 6.5 REJECT
Works: the head carried before the shoulders and the short steps in soft shoes tell her age better than any key could; the skirt has two layers that lag one behind the other; the pincushion stays on the wrist.

1. [must] the unfinished coat is not ON the shoulder. In front it is a stiff board that ends in an upright edge beside the neck, from behind a separate red patch that begins in the middle of the back with a torn stump; between them is the bare black shoulder, and the upper arm comes out between two boards. Seen from the game camera from behind as well (picture 4) → one piece from the front hem over the shoulder to the back hem, 1 cm over the dress, wide enough to cover the ball of the shoulder; from the collarbone up weights as the dress under it, below the breast 100 chest going over into 2 or 3 cloth joints in front and behind, so that the lower half lags in the walk. Today it does not move at all in walk or talk.
2. [should] the hem, walk 2, 3 and 6: the corner of the skirt sticks to the front ankle as a dark folded flap, and in 6 the back shin is seen through the cloth → the lowest 15 cm must not follow the foot: weights of the foot 0, shin 30 at most, the rest cloth; or `round` in her row, as the style guide asks for gowns.
3. [should] the knees (measured) point outwards: 4.4 cm out, 1.4 and 2.0 forward. The skirt balloons on both sides at knee height when she stands → 4 cm forward, 1 outward.
4. [should] shared: `talk`, see below; walk: `moves` of her own with a shorter step, as for Tam.

### folk_marrin: 6 REJECT
Works: standing she is a clear, heavy outline; the hat sits firm on the head and does not rock; the sleeves hold at shoulder and wrist.

1. [must] the hem of the oilskin tears and wraps itself round the ankles, not only in the row "run" but in the walk: pictures 4 and 5 rags stand up round the back ankle and the front of the coat hangs in points on the front boot; 1, 7 and 8 long flat splinters from one boot to the other, the lower edge doubled. Between them the side is one pulled sheet with streaks → find the vertices of the hem that carry foot or lower shin and take them off: foot 0, shin 25 at most, the rest hips and cloth joints; smooth the weights over the lowest 30 cm all the way round, left and right side 50 to 50 in the middle of front and back; then `round` in her row, so that knee and heel push the coat out instead of cutting it. If the front is open, both edges need the same weights.
2. [must] the knees (measured) have no forward: .6 and .0 cm, but 3.9 and 3.0 cm outward. They open sideways in every step, the coat bulges at both knees in the stand and is dragged apart in the walk; half of point 1 comes from here → 4 cm forward, 1 outward, before the weights are touched.
3. [should] the rope: a stiff ring that stands off the back by a hand's thickness in walk 4 and 5 and before the breast in the stand from the side → shrink it to 5 mm over the oilskin, weights as the coat under it; the loose ends one joint, 15 degrees of swing.
4. [should] the brim in front hides eyes and nose from the game camera in the stand and even more in `talk` → turn the brim up by 20 degrees in front or push the hat 8 degrees back; the long part behind may stay.
5. [should] shared: `talk`, see below.

## Across all of them

1. **The knees of the five new bodies are in the wrong place** (the models, not the movements): Emmet and Tam behind the line from hip to ankle, Lisandra and Marrin beside it, Wenna one of two. `limb()` believes the rest pose, so that is how they bend. One rule in the builder cures all five: after the joints are set, each `shin` 4 cm before the line and at most 1 cm outward, or stop with an error. The people of Bellmourn have it too (measured, pictures not looked at in this round): Signe 1.1 and 3.1 cm behind, Matthis .9 before, Gudrun 4.7 outward, the right knee of Anders none; look at them from the side.
2. **What hangs on them is laid on, not hung**: Wenna's strap, Lisandra's coat, Marrin's rope end in the air or stand off. Every strap runs all the way round and takes the weights of the cloth under it.
3. **Hems follow feet**: no vertex of a skirt may carry weight of a foot.
4. **Shared movement, `talk`** (`ACT` in `src/live/folk.js`): from .44 to 2.07 s one held pose, the left forearm out with a limp hand, the right before the belly; everybody says everything that way. Not held against anyone here → two or three versions, one hand at a time, a nod, weight over to the other leg once.
5. **Shared movement, walk**: at 2.2 m/s all five go with the same long step; the old ones ought to have a slower one of their own. The sheets should show the 1.7 m/s and less at which they are seen in the game.
