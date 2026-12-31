# Storm of hammers, round 1: the Technical Art Lead

Seen: phone.png (plain, fire, lightning, ice, heavy), storm_*.png (Walking Bells only there), swings.jpg, all on crops. Stills only: nothing here was judged in motion, and no frame time was measured. Triangle counts are worked out from the model file and the code.

### storm: 7 REJECT
Works: the spiral reads at once at 390 wide, the Paladin stays visible in all five, and the colours part the modifications.
1. [must] every hammer, worst on the heavy one: it turns about the foot of its haft, and the ribbon is tied there too. The picture is a tick or a pin on a string, not a thrown hammer. The head swings about .75 m from the point that hits (radius .55), the heavy one about 1.4 m (radius .83), so the drawn head and the blow disagree → in `mote` give `s.fly` an `on` that moves the form back along its own axis by .75 of its size: `x -= .75*S*sin(yaw)*sin(pitch)`, `y -= .75*S*cos(pitch)`, `z -= .75*S*cos(yaw)*sin(pitch)`. Head and ribbon then lie on the path and the haft whirls round them.
2. [must] cost, all hammers: `solid()` in src/skills/books.js asks for detail level 1 but copies the whole index and drops the draw range, so all three levels are drawn inside each other: 5,591 triangles a hammer instead of 1,423. That is about 112,000 for 20 hammers and 235,000 at the limit of 42, blended → copy only `g.index.array.slice(a, a + n)` with `[a, n] = g.lod`. About 28,000 and 60,000 are left. This touches every `glb:` shape of every class: look at those again.
3. [should] fire: the hammers' heads are black with a thin orange edge and vanish among the flames; one sees ribbons and drops → raise `k` of MADE.fire from 1 to about 1.8, or lift `d`, so that the head is the brightest thing on its ribbon.
4. [should] fire, floor: the flames stand as single drops of one size with gaps between them, and cover the foes' legs → fewer and wider at the foot: two sizes (.25 and .55), the large ones only in the middle of the patch, `a` .85 to .6 where a foe stands. Each patch also takes two floor signs, the ash for 4.4 s: up to about 64 of the 72 there are; one sign per patch, or ash for 1.5 s.

### gestures: 7 REJECT
Works: arm and mace stand clear of the body in both, the two mirror each other, and no mace, shield or cloth goes through another on the crops.
1. [must] both, .17 to .37: the shadow lies apart from the standing boot and the other leg is kicked up behind. Thrown twice a second he hops on the spot without a pause → `air: 0` in both `act('cut-c', ...)`, and hold the standing boot on the floor with `feet` from .10 to .40. Then `landed.mjs paladin` and `glide.mjs paladin skills=1`.

## Across all of them
- The turning point at the foot of the haft (storm 1) spoils all six looks; one change cures them.
- Three levels of detail drawn at once (storm 2) is a fault of the shared loader, not of this skill.
