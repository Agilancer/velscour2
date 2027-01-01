# The weight of a strike

1 January 2027. The first question in a small picture is where the blow will land. The next is what it will break. Give the eye one place to look at each moment.

## What changed

Each book keeps its own gesture, geometry, timing, palette, recorded sound and rules for damage. [Aftershock](../../src/skills/aftershock.js) adds a material and a moving contour to one ordinary skill, the signature and the great stroke of each class. Trace at the hand, break at the hit and spend once for each cast. [Accents](../../src/skills/accents.js) handles the first moving contact. The other books describe their landings, and the great stroke breaks the floor when [the blow actually lands](../../src/game/game.js).

The list describes thirty techniques used together in those casts. Several reuse an existing renderer feature or refine an existing effect. The last column is a reading trail for the technique or its physical reference. All thirty run through the game’s existing WebGPU and WebGL paths. No extra full-screen pass, texture download, compute requirement or change to mobile quality settings.

## Thirty effects

| # | Technique | What to watch | Reading |
|---|---|---|---|
| 1 | Weapon-bound emission | The first point is the hand or blade tip. The next points open in the direction the hero faces. | [Unity emission shapes](https://docs.unity3d.com/ru/current/Manual/PartSysShapeModule.html) |
| 2 | Cone burst | First contact throws class-specific debris forward with a spread of launch angles. | [Godot particle forces](https://docs.godotengine.org/en/4.0/tutorials/3d/particles/process_material_properties.html) |
| 3 | Velocity stretch | The hottest streaks lengthen along their flight. Leaves keep a readable face. | [Unity renderer module](https://docs.unity3d.com/kr/2018.3/Manual/PartSysRendererModule.html) |
| 4 | Mesh fragments | The pieces have depth. A clock sheds teeth, a grave sheds ribs and a storm breaks cedar. | [Three.js instancing](https://threejs.org/docs/pages/InstancedMesh.html) |
| 5 | Linked ribbon and mesh | On the four-stroke gestures, the solid tips ride the paths that draw the ribbons. | [Niagara ribbons](https://dev.epicgames.com/documentation/en-us/unreal-engine/how-to-create-a-ribbon-effect-in-niagara-for-unreal-engine) |
| 6 | Stroke reveal | A second, smaller pair begins 74 ms behind the leading pair, with the tail withdrawn on release. | [Unity trails](https://docs.unity3d.com/ru/current/Manual/PartSysTrailsModule.html) |
| 7 | Variable-width ribbons | An eased centre and fine tips preserve direction in a narrow frame. | [Godot 3D trails](https://docs.godotengine.org/en/4.7/tutorials/3d/particles/trails.html) |
| 8 | Time-based projectile wakes | Projectiles interpolate up to the most recent sample, keeping a constant time span on hot and fast screens. | [Godot emitter lifetime](https://docs.godotengine.org/en/stable/tutorials/3d/particles/properties.html) |
| 9 | Lobed orbits | Conjunction winds two tilted loops. Supernova opens the two sides of an orrery. | [Niagara particle update](https://dev.epicgames.com/documentation/unreal-engine/particle-update-group-reference-for-niagara-effects-in-unreal-engine?lang=en-US) |
| 10 | Parabolic ejecta | A splinter travels the arc that its wake draws, comes down at floor height and stays there briefly. | [Godot particle forces](https://docs.godotengine.org/en/4.0/tutorials/3d/particles/process_material_properties.html) |
| 11 | Horizontal drag | The last third of the throw covers less ground. Dust slows sooner than the leading chip. | [Unity velocity limits](https://docs.unity3d.com/es/2018.3/Manual/PartSysLimitVelOverLifeModule.html) |
| 12 | Scale over life | Dark puffs open out. Hot particles shrink to a point as they rise. | [Godot particle materials](https://docs.godotengine.org/en/4.3/classes/class_particleprocessmaterial.html) |
| 13 | Angular velocity | The broken pieces spin about two axes on the way to the ground. | [Godot 3D particles](https://docs.godotengine.org/en/stable/classes/class_gpuparticles3d.html) |
| 14 | Gravity and floor contact | Splinters stop at the floor. Sparks and sharp chips use the particle landing paths. | [Three.js rain](https://threejs.org/examples/webgpu_compute_particles_rain) |
| 15 | Secondary shower | The first damaging contact triggers one spray, even when several enemies stand in the fan. | [Niagara sparks](https://dev.epicgames.com/documentation/unreal-engine/how-to-create-a-sparks-effect-in-niagara-for-unreal-engine?lang=en-US) |
| 16 | Staggered ground fracture | Each piece has a separate rise and delay. The glacier folds inward and the heave of a fault travels out. | [Niagara particle update](https://dev.epicgames.com/documentation/unreal-engine/particle-update-group-reference-for-niagara-effects-in-unreal-engine?lang=en-US) |
| 17 | Material erosion | A noise threshold eats the edges instead of turning a stone into a transparent rectangle. | [GPU Gems on coherent noise](https://developer.nvidia.com/gpugems/gpugems2/part-iii-high-quality-rendering/chapter-26-implementing-improved-perlin-noise) |
| 18 | Atlas flame variation | Successive hot lobes choose adjacent flame tiles so the smoke bank contains several silhouettes. | [Unity sprite sheets](https://docs.unity3d.com/es/2021.1/Manual/PartSysTexSheetAnimModule.html) |
| 19 | Hot core with a cold edge | Flame sprites ride above dark smoke. Meteor leaves a readable rock and a scorched floor. | [GPU Gems on fire](https://developer.nvidia.com/gpugems/gpugems/part-i-natural-effects/chapter-6-fire-vulcan-demo) |
| 20 | Buoyant smoke | Negative gravity lifts hot puffs after the impact. Cold fragments fall back. | [GPU Gems on fluid simulation](https://developer.nvidia.com/gpugems/gpugems3/part-v-physics-simulation/chapter-30-real-time-simulation-and-rendering-3d-fluids) |
| 21 | Local ground mist | Low, broken banks linger on the sides of the blow and leave the target open. | [Epic on local fog](https://dev.epicgames.com/documentation/en-us/unreal-engine/local-fog-volumes-in-unreal-engine) |
| 22 | Tumbling clouds | Opposite rotation on alternate lobes suggests a rolling front with a small number of quads. | [Epic on volumetric fog](https://dev.epicgames.com/documentation/unreal-engine/volumetric-fog-in-unreal-engine?lang=en-US) |
| 23 | Low dust wake | Exponential damping and mild gravity keep the brown dust close to the floor. | [Epic on height fog](https://dev.epicgames.com/documentation/en-us/unreal-engine/exponential-height-fog-in-unreal-engine) |
| 24 | Environment-lit particles | A smoke quad receives local light in addition to its pigment. A spark supplies its own colour. | [Niagara particle lights](https://dev.epicgames.com/documentation/unreal-engine/how-to-create-particle-effects-that-emit-light-in-niagara-for-unreal-engine) |
| 25 | Transient light spill | One short non-shadowing lamp tints nearby stone. A stronger local flash suppresses it. | [Niagara particle lights](https://dev.epicgames.com/documentation/unreal-engine/how-to-create-particle-effects-that-emit-light-in-niagara-for-unreal-engine) |
| 26 | Light falloff over time | The flash is shorter than the rising mist. Its soft envelope, radius and flicker are independent of the chips. | [Niagara particle update](https://dev.epicgames.com/documentation/unreal-engine/particle-update-group-reference-for-niagara-effects-in-unreal-engine?lang=en-US) |
| 27 | Branching discharge | Thunderhead gives its existing stroke a separate fork that ends at the ground off centre. | [Niagara beam effects](https://dev.epicgames.com/documentation/en-us/unreal-engine/how-to-create-a-beam-effect-in-niagara-for-unreal-engine) |
| 28 | Two-electrode lightning | Fist of the Heavens terminates two distinct channels at a moving cuff. The return discharges run along the floor. | [Niagara beam effects](https://dev.epicgames.com/documentation/en-us/unreal-engine/how-to-create-a-beam-effect-in-niagara-for-unreal-engine) |
| 29 | Projected contact pattern | Separate the one closing mark of the approaching fist from the fracture left after it hits. | [Epic on decals](https://dev.epicgames.com/documentation/unreal-engine/decal-materials-in-unreal-engine?lang=en-US) |
| 30 | Damped recoil | The seven bays of Judgement land hard. Their recoil dies away with each bounce. | [Niagara particle update](https://dev.epicgames.com/documentation/unreal-engine/particle-update-group-reference-for-niagara-effects-in-unreal-engine?lang=en-US) |

## What the phone pays for

- [GPU Gems on screen coverage](https://developer.nvidia.com/gpugems/gpugems3/part-iv-image-effects/chapter-23-high-speed-screen-particles) explains why large, overlapping puffs are expensive. Low quality has 900 slots. Use two banks for a small blow and three for a large one there. The other settings use four and six. These are lit sprites that suggest near-ground haze. The fluid and fog readings supplied the motion and colour references. There is no fluid grid or extra volumetric march.
- [GPU sprites](https://dev.epicgames.com/documentation/en-us/unreal-engine/how-to-create-a-gpu-sprite-effect-in-niagara-for-unreal-engine) and [instanced points](https://threejs.org/examples/webgpu_instance_points.html) informed the choice to keep the existing instanced draws. One kind of fragment per additional formation. The code borrows shapes already in the books. Keep at least seven strand slots free at admission and skip extra solids in a crowded scene. A lamp lasts about a fifth of a second or less. Blood, warning marks and damage have no dependency on this allowance.
- [Dynamic geometry](https://threejs.org/manual/pages/how-to-update-things.html) and [buffer updates](https://threejs.org/docs/pages/BufferAttribute.html) underpin the existing live-prefix uploads. [Forms](../../src/render/forms.js) keeps sample triples and interpolates missing intervals at 60 samples per second. [Effects](../../src/render/fx.js) compacts the live list in place, retaining layer order. Ground marks write basis components straight into the buffer.
- Keep timing and hit locations under the skill book. A bright circle painted on the floor carries a different promise from a light projected onto every prop. See [light functions](https://dev.epicgames.com/documentation/unreal-engine/using-light-functions-in-unreal-engine). The visible mark here uses the existing floor mesh. The lamp uses the existing light grid.

## Seeing it again

Run `node tools/review/skills.js class=wizard skills=Meteor t=.34,.94,1.20,1.50,2.05` or `node tools/review/skills.js class=paladin skills=signs t=.27,.54,.8,1.08,1.55`. The figures can now take a hit. Use `fixed=1` for a pose with no contacts. A previous statue must be gone before the next row. The paired captures use the same staged room, camera, hero level, target arrangement and sample times. Small variation in sparks and the choice of secondary targets is expected.

For the numerical checks run `node tools/tests/engine.mjs`, `node tools/tests/accents.mjs` and `node tools/tests/unique.mjs --all`. Compare `node tools/tests/perf.js class=wizard area=ruined_temple seed=3 q=mid size=390x844 dpr=2 secs=14 budget=1` on both sides. Software rendering can expose missing shaders and broken frames. Only a sustained run on the device can establish its frame rate.
