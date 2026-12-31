# Storm of hammers, round 2: the Technical Art Lead

Seen: the two storm sheets of court2 (six looks, four moments each), swings.jpg, swings_three_views.jpg, on crops. Stills only: no motion seen and no frame time measured; what is said of cost comes from the code.

### storm: 8 APPROVE
Works: they are hammers now, at phone size too: head on the path, ribbon from the head, haft whirling round it. Gold, lightning, ice, the one great hammer and the bells cannot be taken for one another, and the Paladin stays visible in all six. The shape is a few hundred triangles instead of 5,591, and `solid()` cuts out one level of detail.
1. [should] STILL, fire, the hammers: more light went into the cracks only. The body between them is black, so at game distance a head falls apart into orange specks among the flames; fire is the weakest of the six. `molten` paints its body black whatever colour it is given, so more `k` cannot cure it → `MADE.fire = { mat: 'metal', k: 1.2, d: [.60, .16, .03] }`, as the gold ones are made: a glowing block; the flame ribbon stays.
2. [should] fire, the floor: the glowing sign under each flame shows as a flat orange oval with an edge, plainest in the third moment → `d` from [.95, .30, .035] to about [.50, .13, .015], so that the tongue is brighter than its bed.
3. [should] fire, cost: two tongues for each of 24 patches are 48, exactly as many as one shape may have; those still fading come on top, and the newest are then not drawn → 20 patches, or the second tongue on every other patch.

### gestures: 8 APPROVE
Works: he stands on both boots with a wide base, the forehand ends on his left and the backhand on his right, and arm and mace are clear of the body from the game's camera. No mace, shield or cloth was found going through another.
1. [should] backhand, .35: from the side there is a narrow gap between the front boot and its shadow. Too small to be sure of on the sheet → `landed.mjs paladin` with this deed; if it is more than 2 cm, hold that boot with `feet` from .28 to .44.

## Across all of them
- Nothing shared is left. The slice in `solid()` changes every `glb:` shape of every class: those looks were not on these sheets and want one look of their own.
