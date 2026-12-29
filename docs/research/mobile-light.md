# Mobile lighting and frame work, 28 December 2026

## Reading log

These twenty articles, engineering notes and developer discussions appeared between 30 October and 26 December 2026. Dates refer to the pieces linked here. Several describe older underlying techniques. The last column records the design decision for this game.

| 2026 | Source | Application or limit |
|---|---|---|
| Oct 30 | [Three.js BundleGroup](https://ics.media/en/entry/261030/) | Record the stable bloom draws with their views. Rebuild on a size or device change. Animated actors keep their normal draw path. |
| Nov 02 | [WebGPU and WebGL submission benchmark](https://gpuengine.github.io/site/articles/webgpu-vs-webgl/) | Count queue calls separately from texture reads. Neither measures how long a whole frame takes on mobile. |
| Nov 03 | [Blitzwreck’s Three.js renderer comparison](https://blitzwreck.com/devlog/destruction-cars-why-we-stayed-on-webgl/) | Test both renderers with actual gameplay. Per-object CPU overhead can offset a win in GPU work. |
| Nov 07 | [Graspable’s WebGPU splats](https://graspable.dev/blog/webgpu-splats-in-the-headset) | Keep the compacted particle indices and draw count on the GPU. Preserve transparency order across bursts. |
| Nov 12 | [WebGPU desert combat](https://webgpu.com/showcase/maad-maxxing-procedural-webgpu-threejs/) | Use the Wizard in the Wilds to check atmosphere and particle legibility in motion. Adding another layer of particle sprites would increase overdraw. |
| Nov 20 | [Propagande’s shader workflow](https://tympanus.net/codrops/2026/11/20/further-together-inside-propagande/) | Keep the grade in both shader languages and inspect the results at play size. No dependency change. |
| Nov 25 | [Roblox Web Play renderer transition](https://webgpu.com/stories/roblox-web-play-now-renders-with-webgpu/) | Include fine emissive detail and the HUD in visual checks. Check real browser output even after a shader test passes. |
| Dec 01 | [Babylon Lite volumetric fog](https://forum.babylonjs.com/t/volumetric-fog-is-now-available-in-babylon-lite/65066) | Preserve the existing shadowed fog. Interpolate along compatible depth edges while resolving it. A 3D grid with history buffers would add memory pressure. |
| Dec 03 | [Organic texture shading with TSL](https://tympanus.net/codrops/2026/12/03/procedural-organic-texture/) | Split film grain into a fine pixel-locked pattern and a much weaker moving signal in the final grade. |
| Dec 04 | [Futhark’s WebGPU backend](https://futhark-lang.org/blog/2026-12-04-webgpu.html) | Keep the prefix count in portable unsigned 32-bit arithmetic. Avoid a new optional shader feature. |
| Dec 04 | [Frame budgets in WebGPU upscaling](https://webgpu.com/stories/webgpu-video-upscaling-60fps/) | Replay fixed commands and keep intermediate images on the device. The bloom filter uses bilinear interpolation to combine sample pairs. |
| Dec 15 | [WebGPU in Unreal Engine 5.9](https://webgpu.com/stories/unreal-engine-5-9-webgpu-export/) | Keep the current capability checks and compressed format fallbacks. Avoid requiring desktop texture formats. |
| Dec 15 | [Chrome WebGPU 157–160](https://developer.chrome.com/blog/new-in-webgpu-157-160) | The new atomic minimum and maximum operations target visibility buffers. They cannot replace ordered alpha blending, so the game still uses an ordered list. |
| Dec 18 | [WebGPU marching cubes](https://webgpu.com/stories/webgpu-vs-vulkan-marching-cubes/) | Specialize the ordered count for a single group. Preserve the multi-group scan for larger fights. |
| Dec 22 | [Kernel selection across GPUs](https://webgpu.com/stories/webgpu-kernels-llama-cpp/) | Compare results against a reference and limit the smaller kernel to a bounded workload. Device timing remains open. |
| Dec 23 | [Virtual geometry streaming](https://webgpu.com/stories/webgpu-virtualized-geometry-streaming/) | Keep the existing prop culling and packed assets. Repackaging every model for virtual geometry would change the streaming format and needs separate measurements. |
| Dec 23 | [Three.js shadow builds and geometry layouts](https://discourse.threejs.org/t/webgpu-reusing-opaque-shadow-builds-across-different-geometry-layouts/99646) | Cache only invariant shadow face projections. Preserve skinning, geometry, and per-frame actor data. |
| Dec 24 | [Vercel’s vgpu testing workflow](https://vercel.com/blog/building-vgpu-a-webgpu-library-designed-by-and-for-agents) | Read back each filter level and check it against independently evaluated weights. Include non-square and odd sizes. |
| Dec 25 | [A path-traced isometric RPG](https://webgpu.com/stories/webgpu-path-tracing-isometric-rpg/) | Account for fractional texel position in upsampling. Keep the camera free to pan, rotate and zoom without snapping. |
| Dec 26 | [WebGPU tradeoffs in casual games](https://nabigame.com/blog/webgpu-2d-casual-games-2026.html) | Keep both paths playable with no new hardware requirement. Separate effects cost from renderer selection. |

Two additional implementation references from Chrome’s November guidance cover [recording and replaying draw commands](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/large-scene-rendering) and [parallel work and bounds](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/data-parallel-computation).

## Additional twelve-month review

Fifty further sources cover WebGPU rendering, browser implementations, compute programming and related graphics research. Dates are in 2026. The two explicitly marked revisions use the date on the guide. The engine measurements below come from this game.

| Date | Source | Decision or check |
|---|---|---|
| Jan 28 | [Chrome 145, subgroup uniformity](https://developer.chrome.com/blog/new-in-webgpu-145) | The shader does not assume a group of 32 threads maps to a physical subgroup. |
| Jan 28 | [Gommage in TSL](https://tympanus.net/codrops/2026/01/28/webgpu-gommage-effect-dissolving-msdf-text-into-dust-and-petals-with-three-js-tsl/) | Keep particle motion and lifetime tied to each slot through the final frame of a burst. |
| Feb 03 | [WebSplatter](https://arxiv.org/abs/2602.03207) | Keep live records on the GPU and test different buffer capacities. A splat renderer’s measurements cannot predict an RPG’s frame time. |
| Feb 22 | [Temporal upscaling in WebGPU](https://discourse.threejs.org/t/temporal-upscaling-webgpu/89989) | Keep the camera motion intact. A history buffer would require reprojection and disocclusion handling on every rotation. |
| Feb 25 | [Chrome 146, transient attachments](https://developer.chrome.com/blog/new-in-webgpu-146) | Avoid transient usage for sampled colour and depth, since later passes need both. |
| Feb 27 | [Parallel reductions and atomic contention](https://medium.com/%40osebeckley/gpu-optimization-in-webgpu-solving-atomic-contention-with-parallel-reduction-037819e5f7ed) | Use counts of earlier words to preserve particle order. Contention on a shared atomic index could also change blending. |
| Mar 16 | [Milkmaid particle study](https://webgpu.com/showcase/vermeer-milkmaid-webgpu-particles/) | Retain the per-particle colour and blend order, including partial words. |
| Mar 17 | [Motion GPU’s pass scheduler](https://webgpu.com/showcase/motion-gpu-webgpu-shaders/) | Give one caller ownership of shadow and grid submission, and invalidate both caches on interruption. |
| Mar 26 | [Babylon.js 9.0 particle and lighting tools](https://blogs.windows.com/windowsdeveloper/2026/03/26/announcing-babylon-js-9-0/) | Keep local light scattering separate from final screen glow. |
| Apr 21 | [False Earth](https://tympanus.net/codrops/2026/04/21/false-earth-from-webgl-limits-to-a-webgpu-driven-world/) | Reject invisible volumes before spending the limited fog light slots. Use the renderer’s existing camera planes. |
| Apr 22 | [Chrome 147–148, linear indexing](https://developer.chrome.com/blog/new-in-webgpu-147-148) | The scan uses one-dimensional IDs already. An optional indexing extension would not save a dispatch. |
| Apr 25 | [A bounded shadow budget for many lights](https://discourse.threejs.org/t/large-number-of-shadows-webgpu/91223) | Reserve fog entries for lights whose reach intersects the view. Retain the separate update schedule for actual shadow maps. |
| May 20 | [Llamas on the Web](https://arxiv.org/html/2605.20706v1) | Keep allocations stable between frames and make shader decisions using portable data layouts. |
| Jun 03 | [SuperSplat streaming](https://blog.playcanvas.com/new-in-supersplat-webgpu-and-streaming-bring-huge-performance-wins/) | Keep geometry LOD separate from new image filters to avoid changing scene density during comparisons. |
| Jun 07 | [GPU-side physics with Three.js](https://webgpu.com/showcase/threejs-webgpu-compute-physics/) | Keep simulation and draw data on the same device. No new gameplay readback. |
| Jun 09 | [Sedon’s compact forest](https://www.webgpu.com/showcase/sedon-node-based-webgpu-procedural-3d/) | Check distant vegetation while applying lens effects. Runtime geometry generation would be a separate content change. |
| Jun 09 | [Investigating slow WebGPU startup in Babylon.js](https://forum.babylonjs.com/t/dramatic-increase-in-webgpu-startup-time-whenready/63620) | Keep native WGSL for WebGPU effects. Runtime shader translation can introduce a separate loading cost. |
| Jun 10 | [The SATORI lighting study](https://www.webgpu.com/showcase/satori-engine-webgpu-global-illumination/) | Use the existing broad bloom level to tint firelight. This adds no indirect lighting simulation. |
| Jun 12 | [Evian’s rain and terrain](https://webgpu.com/showcase/evians-bicentennial-webgpu-world/) | Account for terrain elevation in the light visibility test. Keep flowing liquid and shading in their existing spaces. |
| Jun 16 | [Three.js material initialization investigation](https://github.com/mrdoob/three.js/issues/33821) | Group work that already has a known order and leave material preparation outside the draw loop. |
| Jun 17 | [Chrome 149–150, immediates and transient buffers](https://developer.chrome.com/blog/new-in-webgpu-149-150) | Skip unchanged lamp projection uploads instead of requiring a new feature to pass constants. |
| Jul 01 | [Three.js r185 changes](https://threejsamples.com/changelog/r185) | Retain the game’s clustered grid and current rendering library. Test the small post-processing targets independently. |
| Jul 22 | [Redraw, programmable path edges](https://webgpu.com/news/redraw-webgpu-2d-path-rendering/) | Retain a crisp screen-space outline and test its boundaries separately from the soft image effects. |
| Jul 23 | [Building Cerebrium](https://tympanus.net/codrops/2026/07/23/building-cerebrium-making-serverless-infrastructure-tangible/) | Avoid a separate shader variation per lamp. Keep the existing shared inputs. |
| Aug 06 | [Garden Anomaly](https://tympanus.net/codrops/2026/08/06/garden-anomaly-a-tiny-webgpu-and-tsl-experiment/) | Keep contact, movement and visual response synchronized in one frame. |
| Aug 11 | [Procedural geometry in Three.js](https://tympanus.net/codrops/2026/08/11/exploring-procedural-geometry-with-three-js-and-webgpu/) | Pass changing values as data. Keep a stable recorded pipeline and sample bright pixels before tone mapping. |
| Aug 12 | [Chrome 151–152, subgroup control](https://developer.chrome.com/blog/new-in-webgpu-151-152) | Use a bound on active words instead of a vendor-specific subgroup width. |
| Sep 06 | [Planning a Three.js pipeline](https://signaltower.blog/journal/designing-a-webgpu-rendering-pipeline/) | Document the order of passes, sampled buffers and what survives a resize. |
| Sep 07 | [Lit GPU tubes](https://tympanus.net/codrops/2026/09/07/drawing-with-light-an-exploration-of-lit-gpu-tubes-with-tsl-and-webgpu/) | Retain near-source definition rather than increasing the entire frame’s brightness. |
| Sep 08 | [Infinite liquid glass in TSL](https://tympanus.net/codrops/2026/09/08/building-an-infinite-liquid-glass-grid-with-three-js-webgpu-and-tsl/) | Keep colour displacement at the periphery, with a single RGB sample for central action. |
| Sep 08 | [WebGPU Grassworks](https://discourse.threejs.org/t/high-performance-grass-rendering-in-three-js-webgpu/94175) | Use fine grass and distant silhouettes as a check for shimmer on the lowest preset. |
| Sep 09 | [SuperSplat Editor 3.0](https://blog.playcanvas.com/new-in-supersplat-editor-3-0-rebuilt-on-webgpu/) | Skip work that cannot affect the visible output while keeping blended order in play. |
| Sep 15 | [Chrome 153–154, WGSL buffer views](https://developer.chrome.com/blog/new-in-webgpu-153-154) | Avoid adding a reinterpretation dependency for masks, live counts and indirect draw data. |
| Sep 24 | [Three.js migration guide, September revision](https://www.utsubo.com/blog/webgpu-threejs-migration-guide) | Confirm the requested renderer actually initialized before recording results. |
| Sep 25 | [Three.js Conf Paris field report](https://ics.media/entry/260925/) | Keep the lens treatment in the existing grade and maintain the budget for lights. |
| Oct | [MuTracer path tracing](https://threejsamples.com/work/mutracer) | Use the lighting study as a reference. Additional bounce history is too costly to assume without measurements. |
| Oct 01 | [Windfoil](https://arxiv.org/abs/2610.02468) | Check subpixel coverage with fractional offsets. Vector rasterization would be a separate renderer. |
| Oct 11 | [DriftEngine’s browser comparison](https://driftengine.dev/blog/webgpu-engines-measured) | Separate submissions, rendered objects and draw counts. Compare the same workload on each backend. |
| Oct 12 | [GPU Goldmines](https://arxiv.org/abs/2610.17321) | Keep a bounded small-input path and test both sides of its threshold rather than tuning to one device. |
| Oct 19 | [WebGPU depth precision case study](https://forum.babylonjs.com/t/webgpu-default-depth-setup-z-fights-noticeably-more-than-webgl2-reversed-z-fixes-it-worth-making-it-the-default/64351) | Preserve the existing depth convention. Compare linearized depths when choosing neighbours. |
| Oct 20 | [Babylon.js CPU cost per draw, field update](https://forum.babylonjs.com/t/webgpu-cpu-cost-per-draw-call-in-9-29-9-30-and-which-small-prs-would-you-welcome/64298/7) | Restrict recording to immutable inputs. An entire changing scene would need costly re-recording. |
| Oct 21 | [Project Endurance](https://webgpu.com/showcase/project-endurance-webgpu-racing/) | Keep the broad highlights restrained on dark surfaces. Leave reflection quality independent of bloom. |
| Oct 25 | [Rebuilding geometry after device loss](https://forum.babylonjs.com/t/webgpu-after-a-device-loss-the-scene-stays-black-meshes-keep-their-old-index-vertex-buffers-follow-up-to-18962/64407) | Verify a replacement device builds fresh texture bindings and recorded commands. |
| Oct 27 | [Three.js from scratch, WebGPU and TSL](https://iodiot.github.io/3d-tutorial/part-5-webgpu-tsl/) | Keep simulation state in storage and submit ordered compute nodes together. |
| Oct 28 | [Three.js from scratch, post-processing](https://iodiot.github.io/3d-tutorial/part-6-post-processing/) | Apply bloom in linear HDR and keep the final grade in one pass. |
| Nov 07 | [Bricelab’s atrium](https://webgpu.com/showcase/bricelab-webgpu-concrete-atrium/) | Keep wide atmospheric light distinct from small points of warmth around the scene. |
| Nov 10 | [Three.js r187 benchmark, November revision](https://3d-asset.com/guides/threejs-webgpurenderer-vs-webglrenderer-benchmark/) | Separate loading and frame work. Avoid attributing draw-count changes to a shader. |
| Nov 24 | [Ten browser games on both backends](https://browsergaming.com/guides/webgpu-vs-webgl-performance/) | Use the actual game alongside small shader tests and distinguish software from hardware results. |
| Nov 29 | [Building a WebGPU engine](https://medium.com/%40cavecchilouis/i-built-a-webgpu-engine-4f4fbf85b889) | Finish compute work before drawing, then compose effects without a CPU round trip. |
| Dec 22 | [The Spark’s shared particle pool](https://tympanus.net/codrops/2026/12/22/the-spark/) | Share one simulation across bursts, including the compact and noncompact draw paths. |

## Implementation and measured results

### A light budget that follows the camera

The mist has fourteen slots. Test the same sphere the ray equation uses, with a five-centimetre margin, against the current camera planes before filling those slots. In the portrait regression scene fourteen highly ranked lamps are outside the image. The camera still sees the edge of one more lamp and all of another. Both now reach the fog shader. The shadow-channel list consumes the exact same order. The optional mirror path retains off-camera light sources.

### Less work in the image filters

For an input position a fraction *a* beyond a texel centre, the original three-tap tent on bilinear samples has one-dimensional weights `[1-a, 2-a, 1+a, a] / 4`. Pair the first two and last two using the texture unit in both dimensions. This needs four filtered reads for the blur and one for the additive level, previously nine and one. It keeps the fractional position on odd targets. At 1039 × 722 the four expansion targets have 248,469 pixels in total, saving 1,242,345 shader texture samples per frame. No new target, sampler or screen pass is required.

The new grade keeps the centre free of lens colour separation and blends in the effect toward the corners. A radius of 0.30 in normalised screen coordinates encloses about 28% of pixels. Those pixels request one scene colour sample instead of three. Driver execution can differ from a source count. The fog resolve interpolates along a compatible edge, with a single nearest sample for an isolated point. Film grain stays mostly fixed to the pixel. A weak, continuous component supplies motion. The existing narrow and broad glow images provide near-source detail and fire tint. A smooth limit reduces scatter for intense particle bursts.

### Ordered work on WebGPU

Each stable bloom level records a pipeline, a bind group and a triangle in a render bundle. Resizing or replacing the device rebuilds the bindings. A single encoder submits local lamp shadows and the light grid, with no empty submission on an idle frame. Interruptions invalidate both caches. Spawn and simulation dispatches share a compute submission. With at most 1,024 active ring slots the gather counts earlier mask words itself. Larger rings still scan group subtotals. Blending order, particle limits and the noncompact path remain intact.

### Reproducing the checks

Run from the repository root with a WebGPU-capable Chromium. The results below used software rendering in Chromium 149. A smaller work count gives no guarantee of lower frame time, sustained FPS or thermal behaviour on iOS or Android.

| Test | What it checks |
|---|---|
| `node tools/tests/tent.js gpu=webgpu` and `gpu=webgl2` | Reads each HDR expansion level and evaluates the former filter independently on the CPU. At 147 × 105, 96 × 128 and 13 × 17, maximum absolute error divided by max(1, reference) stayed below 0.00049. |
| `node tools/tests/bloom.js` | Individual WebGPU draws and recorded commands match at all nine levels with resize and replacement of the device. |
| `node tools/tests/grade.js gpu=webgpu` and `gpu=webgl2` | Hold geometry still and move only the film clock by 1/60 second. In the centre, maximum change fell from 9 to 1 on an 8-bit channel. A separate test exaggerates lens separation and checks the centre stays aligned. |
| `node tools/tests/lamps.mjs` | Stable buffers, retries on the same device, no work while idle, new devices, shadow removal, grazing halos and rotation. |
| `node tools/tests/swarm.js` | Read back ordered slots and the indirect count. Exercise 1,023, 1,024 and 1,025 used slots, idle reset, birth, expired particles and full wrap. |
| `node tools/tests/renderwork.js tablet gpu=webgpu` and `gpu=webgl2` | Five frames of Ruined Temple gameplay with a level 12 Paladin. WebGPU receives 384 synthetic sparks. Compare command counts within each backend. |

See the [independent reviews](../critics/mobile-light.md).

The repeat WebGL2 tablet run matched the original coordinates and kept 364 draws and 14 clears over frames 2–5. The fog pass considered eight or nine lights out of fourteen available slots. The count of filtered lamps depends on the camera and the encounter. A separate portrait regression puts fourteen higher-ranked lights out of view, then checks a lamp at the screen edge and another in the centre. Only those two remain. The optional mirror path keeps the original ranking.

The Wizard comparison used five consecutive captures on a 390 × 844 touch viewport at Low in the Forsaken Wilds. The two runs used the same hero coordinates and thirteen enemies. In the controlled image test both renderers retained a visible lens effect at the periphery, with no change to the central colour samples under exaggerated lens strength. A follow-up fixture isolates the bright scatter limit from the underlying surface.

The WebGPU tablet rerun in the Ruined Temple used the same player coordinates, 23 enemies, 1039 × 722 pixels and 384 particles on the last draw. Across frames 2–5, submissions fell from 55 to 51, with 326 draws and 98 render passes in each run. Buffer writes rose from 632 to 634. The first frame had different draw counts and is excluded. The reference was `c981290` and the candidate included the rendering changes on top of `d69495b`. These counts predate the separate combat-art and camera integrations.

The camera integration shares a single depth lookup between WebGL2 focus and fog. In the final grade test, the foreground bar at distance 5 kept its red channel value when focus changed. The wall at distance 13 darkened by 13 levels on WebGL2 and 12 on WebGPU. The painted attachment checks also ran through both renderers.
