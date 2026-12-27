# Brief: a WGSL twin for a shader (WebGPU)

The game draws with WebGL2 as it always did. Behind `?gpu=webgpu` three's WebGPU renderer draws instead, and every shader the game writes in GLSL needs a twin in
WGSL that does the same arithmetic. You are given a few files; give every shader in them its twin. **The GLSL stays exactly as it is**: it is the fallback and the default.

Read first, in this order: the head of `src/render/gpu/shade.js` (a `THREE.ShaderMaterial` and its twin), the head of `src/render/gpu/surface.js` (pieces of GLSL handed
to `surface()` and their twins, `gpu: { ... }`), `src/render/gpu/lib.js`, then the worked examples: the particles in `src/render/fx.js` (`GPU.shade`), the floor and the
bricks in `src/world/build.js` (`gpu:` beside `head:`), `src/render/gpu/post.js` (full-screen passes).

## How

- A `new THREE.ShaderMaterial({...})` becomes `GPU.on ? GPU.shade({ name, uniforms: U, attrs, vert, frag, ...the same material settings }) : new THREE.ShaderMaterial({ uniforms: U, ... })`.
  Take the uniforms out into one `const U` so that both read the SAME holders (`{ value }`); whoever sets a uniform later must not need to know who draws.
  `import { GPU } from '<path>/render/gpu.js'`. A material that is made at the top of a module, before anybody chose a renderer, has to be made later (in a function): `GPU.on` is false until `pick()` has run.
- A piece of GLSL given to `surface()` (`map`, `rough`, `metal`, `normal`, `aoFrag`, `emissive`, `out`, `head`, `vert`, `vertHead`) gets its twin in `gpu: { head, map, rough, metal, normal, ao, emissive, out, vary, pos, up }` in the same call. The game prints `WebGPU: no twin yet for the surface "<key>"` for every kind that still has none.
- `onBeforeCompile` on a material of three's own (depth materials for shadows, `lifted()`): under WebGPU set node hooks on the plain material instead (`mat.positionNode`, `mat.colorNode`, `mat.opacityNode` ...), built with `GPU.tsl`; three takes them along. Ask yourself first whether the WebGPU shadow pass needs it at all, and say what you found.
- Same names, same numbers, same order of lines as the GLSL, so that the two can be read side by side. No cleverness. Keep the file's style: dense, long lines, a comment only where the WGSL has to differ and why.
- What differs is listed at the head of `shade.js`. The ones that bite: a rendered picture is upside down (`rt()`); `fc` in `GPU.shade` already counts from below like `gl_FragCoord`; depth is 0..1; `dpdy` has the other sign of `dFdy`; `v.xy += q` does not exist; a one-number vertex attribute must be a Float32Array.
- If the helper (`shade.js`, `surface.js`, `lib.js`) lacks something you need (a fourth varying, an integer attribute, an array), do NOT change those three files: several helpers work beside you. Work round it in your own file if that is clean, otherwise leave that one shader, and say exactly what is missing.

## Look at it

`export NODE_PATH="C:/Users/agila/AppData/Roaming/npm/node_modules"` first. Then
`node tools/review/twin.js tag=<yours> secs=6 area=<a land that shows it> class=<a class that shows it> lvl=12 do="<script that makes your effect appear; G and APP are at hand>"`
writes `tools/tests/out/twin_<class>_<tag>_webgl.png` and `..._webgpu.png` and lists what each renderer complained of. It waits its turn by itself (one browser at a time); it can take minutes.
`then="..." after=.3` runs a script after `secs` and takes the picture a moment later (for a spell that is over quickly). `G.stage.fx` has the effects (`p m b t f a s r`), `G.hero` the hero.
A twin is done when (1) twin.js prints no WGSL or pipeline error for it, (2) you have opened both pictures and your effect is in both and looks the same: place, size, colour, brightness. Read the pictures; do not judge from the log.
`node tools/tests/syntax.mjs` and `node tools/tests/style.mjs` must stay at 0 faults. Do not run other browser tests; do not commit; do not touch files outside your list.

## Say at the end

For every shader in your files: done and seen the same / done but differs (how) / not done (why, and what is missing in the helper). Nothing else is wanted: no summary of how it went.
