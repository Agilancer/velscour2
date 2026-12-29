# Mobile rendering and the 60 Hz target

28 December 2026. The target is one new frame every 16.67 ms in active play, with the same image settings. The development machine runs Chromium with SwiftShader. It can check the picture, command stream and shader outputs. It cannot establish phone frame rate, thermal stability, Safari compatibility or GPU memory pressure on iOS.

## Following a frame

1. `src/main.js` calls `render/gpu.js` before constructing the stage. Automatic selection excludes software adapters. `render/gpu/index.js` uses the selected adapter to request a device with supported optional features. The engine uses the vendored Three.js WebGPU renderer with its own WGSL shaders. The fallback uses Three's WebGL2 renderer and GLSL. Both consume the same lighting, surface and animation state. A failed initialization after taking the canvas needs a fresh canvas on reload.
2. Input still polls on every animation callback. `render/clock.js` carries the fractional deadline between callbacks at 60 on phones and 30 in battery mode. A late frame cannot trigger a burst, and hidden time and loading are excluded. Desktop smooth mode follows the display. The simulation keeps the existing 100 ms safety limit. Automatic resolution and device profiles are unchanged.
3. The game updates actors, rigs, scenery and camera. `render/stage.js` advances lights, particles and the persistent blood map. WebGPU computes the 4 × 4 rolling floor window in one dispatch per change, one Z slice per tile. Stamps clear the transient R8 attachment in their own render pass. The persistent liquid stays in its separate storage texture. WebGL2 retains its two-channel accumulation map.
4. WebGPU collects the indices of live sparks, drops, ash and embers. A mask covers 32 slots, a local scan covers 32 masks, then the gather adds the totals of earlier groups and emits an indexed indirect draw. This keeps the ring's slot order for alpha blending. No queue wait or readback occurs in play. Before the first wrap, only slots used in this fight need simulation. An idle ring starts from zero. Three extra compute dispatches trade against vertex work and carry a cost in dense scenes. Compare with `?off=compact` to measure that trade on a device. This switch still skips the untouched tail.
5. The stage updates world transforms once for local shadows and the scene, then prepares clustered lamps. WebGPU also has prop culling and shadow work on the GPU. The WebGL2 path uses the shared light grid. Both draw the scene and depth, mist, bloom pyramid, silhouettes and final grade. WebGPU adds shafts, depth-based contact darkening, heat and temporal reconstruction as enabled. With reflections off the two contact buffers carry one 16-bit float per pixel. With `?on=mirror` they keep four. The half-resolution dimensions, filter and sampling pattern stay the same.
6. The final grade rolls dark values smoothly into black. Lit edges on characters take more of the local sky colour. Both paths use the existing passes, textures and lights. No additional full-screen layer is needed. The HUD and touch controls are separate from the 3D backing size.

## From bytes on disk to samples on the GPU

| Stage | Representation | Consequence |
|---|---|---|
| Geometry | `VELSCOUR_pack` in GLB, written by `tools/forge/glb.py` | The game inflates a zlib-wrapped DEFLATE stream. A triangle walk and predictors rebuild quantized vertex tables, seam wedges, normals, tangents and skin weights in `core/unpack.js`. Worker decoding and the plain GLB path remain intact. |
| Texture delivery | Embedded WebP via `EXT_texture_webp` | `core/glb.js` bounds concurrent loads and decodes the image. The file size does not measure its GPU footprint. Source bytes can be decoded again after device loss. |
| GPU mip chain | `render/gpu/squeeze.js` | Colour mips average in linear light. Data maps retain their numeric values. Reuse one view per mip and one bind group layout per pipeline. An 11-level image needs 11 temporary mip views instead of 31. |
| BC-capable WebGPU | BC7 mode 6 for colour and material maps, BC5 for the first two normal components | BC7 mode 6 uses one subset with shared endpoint parity bits. BC5 independently interpolates two channels. The shader reconstructs the third normal component. |
| ASTC-capable WebGPU without BC | ASTC 4×4, RGB for colour, luminance and alpha for normals | The normal encoder selects one or two weight planes per block. The material must read the second component from alpha. Alpha-cut base maps stay plain on this path. |
| Other paths | Plain textures | Unaligned base dimensions, missing format support, separate renderers and WebGL2 keep the existing fallback. Requesting ETC2 support does not create an ETC2 encoder. |

An inventory of the 3,045 GLB files in `assets/models` found `VELSCOUR_pack`, `KHR_mesh_quantization` and `EXT_texture_webp` in every file. There were 9,684 embedded WebP images. Their buffer views account for 429,608,106 of 543,900,788 bytes, about 79% of the model files.

All three GPU block formats here use 16 bytes per 4 × 4 texels. That is 8 bits per texel for whole blocks, one quarter of RGBA8. A 1024² level is 1 MiB versus 4 MiB. Count small mips in whole blocks, row padding in staging memory and the uncompressed working copy separately. This change keeps the actual encoders, source files, mip count, precision and quality gates intact. Existing lossy codecs are measured against the decoded WebP.

Temporary mip textures and output buffers can outlive the bitmaps even with five concurrent model decodes. The upload window starts a [queue completion marker](https://developer.mozilla.org/en-US/docs/Web/API/GPUQueue/onSubmittedWorkDone) after 24 images or 2,097,152 source pixels, whichever comes first. When two groups are outstanding, the next pack waits for one to finish. This bounds queued batches, not total process memory. A single large image can exceed the pixel threshold.

On device loss the app stops the clock, keeps the hero and rebuilds the renderer resources. Each replacement gets its own error listener. Material-key wrappers survive only once per prototype and look up the current renderer's cache. Recovery skips disposed textures and closes decoded bitmaps even on an exception. An incompatible packing format or partially loaded world cannot safely reuse its old materials. Automatic selection can then fall back to WebGL2 on reload. Forced backend URLs remain diagnostic overrides.

### Repeat loss

A device can be lost twice with just one frame between losses. In Three r188 the new node manager starts counting at zero, while surviving shadow nodes and skeletons still remember their last frame. The second frame numbered one can then skip the moon shadow. Disposing and clearing the public shadow target also leaves the shaft pass without its depth map even though the shadow node keeps the target internally.

Carry the frame number and elapsed time forward. Free the old GPU storage and let Three recreate it on the same target on WebGPU. WebGL2 still resets the target. The fixed recovery check samples a shadow-update frame before presentation, checks the frame number, shadow target, image, draw count, hero identity, devices and travel. The live test waits for the same phase of the shadow cycle while the game runs.

The mid-quality 390 × 844 Ruined Temple test originally counted 68 draws at entry, 67 after the first reset and 49 after the second. A separate trace counted 18 moon-camera draws. With both fixes, frames 4, 5 and 6 each drew 68 calls and reported a refreshed moon map. The hero stayed in the same scene. Device recreation on the software adapter took tens of seconds, so this measures correctness only.

## Measuring on a phone

Open the normal game with `?frames`. The overlay shows the active backend, quality, backing dimensions, average cadence and 95th-percentile interval over five seconds of active play. `APP.frames.report` also records the longest interval. The meter has no GPU readback. It counts browser frame intervals, including stalls. Use a platform trace to confirm presentation.

For a fixed-quality comparison use `?go&frames&gpu=webgpu&q=mid&seed=3&class=paladin&area=ruined_temple&lvl=12`, then repeat with `gpu=webgl2`. Confirm the actual backend and size in the overlay. Test high quality in Forsaken Wilds, a crowded fight, a boss, inventory, rotation, background/resume and travel. Repeat in Auto to catch resolution changes. Record phone, OS, browser, power mode, refresh rate and physical backing size. Compare the same device cold and after 15 minutes. Report missed refreshes, p95 and longest intervals as well as the average. Never count a menu, a smaller backing size, or 30 fps battery mode as a 60 fps pass.

## Reproducible checks

Run the scripts from the repository root. Use one browser at a time on a host without a hardware GPU. Keep the seed, viewport, device pixel ratio, quality, hero and scenario fixed between versions.

| Check | What to look for |
|---|---|
| `node tools/tests/renderwork.js shot=temple` | 390 × 844 Paladin, mid, 120 simulation steps and five pictures. The synthetic 384-spark burst is in addition to the scene. |
| `node tools/tests/renderwork.js wide shot=wilds` | 844 × 390 Wizard, high, same burst. The printed instance count comes from the indirect arguments on the final frame. |
| `node tools/tests/renderwork.js gpu=webgl2` | Same portrait shot on WebGL2, without the GPU-only swarm. Compare clear calls. |
| `node tools/tests/swarm.js` | Check all emitted IDs against the live records, in order, across word and workgroup boundaries, ring wrap, gaps, expiry and a new fight. |
| `node tools/tests/flow.js` | No maps at startup, then a stationary camera, one tile across and a diagonal. The changed batches have 16, 4 and 7 tiles. The stationary step dispatches none. A second spill must have no stale pixels from the first. |
| `node tools/tests/squeeze.js` | Read BC through a fragment shader into RGBA8. Independently decode ASTC blocks with the test's subset decoder. This checks the top level of the images. Test phone sampling separately. |
| `node tools/tests/clock.mjs` and `node tools/tests/engine.mjs` | Timestamp sequences, missed deadlines, mode changes, stalls, upload bounds and delayed resources. |
| `node tools/tests/lost.js fixed=1 size=390x844 area=ruined_temple` | Two device losses with the same hero and no intervening quest camera cut, then travel. Omit `fixed` to play during the test. Use `slow=1` for software adapters. |
| `node tools/tests/mobile.js low` | WebGL2 context recreation, rotation, inventory, travelling and resuming at touch size. |

### Work observed

The original checkout was `2e407be`. The comparison build includes intervening changes through `e3e6c8b`. These counts predate the next pose update in #113 and two recovery fixes. Commands were counted in Chromium with software rendering at device pixel ratio 1. Both builds used seed 3 and level 12. Hero positions, enemy counts and backing dimensions matched within each pair. Counters cover the same five pictures. Minor timing, encounter text and content changes can affect the first frame. The comparison is not a GPU time measurement.

| Scene | Metric | Original | Updated |
|---|---|---:|---:|
| Ruined Temple, 23 enemies, mid | WebGL2 clear calls | 77 | 67 |
| Same scene, WebGPU | Render passes | 134 | 123 |
| Same scene, WebGPU | Queue submissions | 127 | 113 |
| Same scene, WebGPU | Final swarm instances | 16,384 | 384 |
| Forsaken Wilds, 13 enemies, high | WebGPU render passes | 152 | 141 |
| Same scene, WebGPU | Queue submissions | 140 | 126 |
| Same scene, WebGPU | Final swarm instances | 131,072 | 384 |

The instance savings depend on how many particles are alive. With a full ring there may be no vertex savings. In the ring test, 130,072 concurrent live records produced 130,072 ordered indices. No quality preset, effect count, texture size, clip timing or MSAA setting was reduced by this patch.

In the portrait Ruined Temple captures, inspect the stair treads at x = 25…289 and y = 250…369. The number of pixels with mean RGB below 16/255 went from 2,207 to 944 on WebGL2 and 1,783 to 651 on WebGPU. Mean RGB over the crop changed by less than 1/255 on each path. This is a check for crushed shadows in this scene. It does not measure visual quality across all lighting conditions.

### Texture error

Chromium with software Vulkan, nine models and 28 embedded images. The means below are per-image peak signal-to-noise ratios relative to decoded WebP. The previous compute-only BC readback returned zero or stale values on this host. A controlled comparison read the same compressed texture in compute and fragment stages. The fragment read reproduced the original colours within encoding error. All existing quality thresholds are unchanged.

| Map | BC7 or BC5 | ASTC 4×4 |
|---|---:|---:|
| Base colour | 45.1 dB | 42.4 dB |
| Normal, two components | 52.2 dB | 50.1 dB |
| Occlusion, roughness and metallic | 43.9 dB | 44.5 dB |

## Sources and decisions

- The [WebGPU specification](https://www.w3.org/TR/webgpu/) defines adapter features, device limits, block copies, indirect argument layouts and storage access. [Apple's WebGPU session](https://developer.apple.com/videos/play/wwdc2025/236/) illustrates compute passes and rendering on the same device. Query features on the selected adapter and recreate device-owned resources after loss, as described by [MDN](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/lost).
- [Chrome's large-scene guide](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/large-scene-rendering) covers GPU-produced indirect draws. [GPU Gems 3, chapter 39](https://developer.nvidia.com/gpugems/gpugems3/part-vi-gpu-computing/chapter-39-parallel-prefix-sum-scan-cuda) explains stable compaction by prefix sums. Here the scan uses fixed bit masks and small group totals so translucent particles keep their original order.
- [Apple's tile rendering guidance](https://developer.apple.com/documentation/metal/tailor-your-apps-for-apple-gpus-and-tile-based-deferred-rendering) and [load and store actions](https://developer.apple.com/documentation/metal/setting-load-and-store-actions/) motivate removing redundant pass boundaries. [WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) and [Three.js renderer defaults](https://threejs.org/docs/pages/WebGLRenderer.html) inform which extra clears can go. Pass counts alone cannot predict the time a browser or driver saves.
- The [Compression Standard](https://compression.spec.whatwg.org/) and [DEFLATE specification](https://datatracker.ietf.org/doc/html/rfc1951) describe the stream layer. [WebP compression](https://developers.google.com/speed/webp/docs/compression) describes the image payload. Neither determines the GPU block format.
- [Khronos Data Format](https://registry.khronos.org/DataFormat/specs/1.4/dataformat.1.4.inline.html), [Arm's ASTC guidance](https://github.com/ARM-software/astc-encoder/blob/main/Docs/Encoding.md), [Microsoft's BC overview](https://learn.microsoft.com/en-us/windows/win32/direct3d11/texture-block-compression-in-direct3d-11) and [BC7 mode reference](https://learn.microsoft.com/en-us/windows/win32/direct3d11/bc7-format-mode-reference) cover endpoint precision, channel choice and normal map packing. Keep the encoder's swizzle and the material decoder paired.
- [Animation callback timing](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame), [page visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) and [Android frame pacing](https://developer.android.com/games/sdk/frame-pacing) explain why refresh, submission and presentation need separate measurements. The Android reference describes the native compositor and is background for testing, not a browser API.
