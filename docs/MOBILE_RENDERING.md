# Mobile rendering and the 60 Hz target

28 December 2026. The target is one new frame every 16.67 ms in active play, with the same image settings. The development machine runs Chromium with SwiftShader. It can check the picture, command stream and shader outputs. It cannot establish phone frame rate, thermal stability, Safari compatibility or GPU memory pressure on iOS.

## Following a frame

1. `src/main.js` calls `render/gpu.js` before constructing the stage. Automatic selection excludes software adapters. `render/gpu/index.js` uses the selected adapter to request a device with supported optional features. The engine uses the vendored Three.js WebGPU renderer with its own WGSL shaders. The fallback uses Three's WebGL2 renderer and GLSL. Both consume the same lighting, surface and animation state. If initialization fails after taking the canvas, the page swaps in a fresh canvas before binding input and starting WebGL2. This works even when storage is blocked.
2. Input still polls on every animation callback. `render/clock.js` carries the fractional deadline between callbacks at 60 on phones and 30 in battery mode. A late frame cannot trigger a burst, and hidden time and loading are excluded. Desktop smooth mode follows the display. The simulation keeps the existing 100 ms safety limit. The Auto controller on mobile measures active play in one-second windows. Fixed quality and the desktop resolution controller are independent.
3. The game updates actors, rigs, scenery and camera. `render/stage.js` advances lights, particles and the persistent blood map. WebGPU computes the 4 × 4 rolling floor window in one dispatch per change, one Z slice per tile. Stamps clear the transient R8 attachment in their own render pass. The persistent liquid stays in its separate storage texture. WebGL2 retains its two-channel accumulation map.
4. WebGPU collects the indices of live sparks, drops, ash and embers. A mask covers 32 slots, a local scan covers 32 masks, then the gather adds the totals of earlier groups and emits an indexed indirect draw. This keeps the ring's slot order for alpha blending. No queue wait or readback occurs in play. Before the first wrap, only slots used in this fight need simulation. An idle ring starts from zero. The compact draw uses two extra compute dispatches up to 1,024 used slots and three above that. Compare with `?off=compact` to measure that trade on a device. This switch still skips the untouched tail.
5. The stage updates world transforms once for local shadows and the scene, then prepares clustered lamps. WebGPU also has prop culling and shadow work on the GPU. The WebGL2 path uses the shared light grid. Both draw the scene and depth, mist, bloom pyramid, silhouettes and final grade. WebGPU adds shafts, depth-based contact darkening, heat and temporal reconstruction as enabled. With reflections off the two contact buffers carry one 16-bit float per pixel. With `?on=mirror` they keep four. The half-resolution dimensions, filter and sampling pattern stay the same.
6. The final grade rolls dark values smoothly into black. Lit edges on characters take more of the local sky colour. Both paths use the existing passes, textures and lights. No additional full-screen layer is needed. The HUD and touch controls are separate from the 3D backing size.

## What a phone gets, 29 December

### Where it stands: read this first

The owner asked for sixty pictures a second at the highest setting on an iPhone 17 Pro Max. **It is not reached.** On a cool phone WebGL2 at high makes 48 to 60; in a long fight or on a warm phone it fell to 22 to 29. What follows this summary is the day's log in the order it happened, wrong turns included.

**What is measured, all on that one iPhone in Safari:**

| Fact | Number | How |
|---|---|---|
| WebGL2 high, playing, cool | 48 to 60 a second at 770 × 1288 | `?bench`, second table |
| WebGL2 high, playing, after forty minutes of measuring | 22 to 29, median interval 33 to 42 ms | `?frames` |
| WebGPU high, playing | 13 to 29 | `?frames` |
| WebGPU low, playing | 23 to 47, at 211 × 353 as at 506 × 846 | `?frames` |
| A whole picture held still, WebGL2 high | 5.7 to 8.9 ms | `?bench`, first table |
| A whole picture held still, WebGPU low | 3.4 ms | `?bench` |
| The scene alone | 3.5 to 7.3 ms | `?bench` |
| The scene with nobody in it | 0.8 to 1.6 ms | `?bench` |
| Script for a picture, calm | 4 ms (world 1 to 2, drawing 2 to 3, interface 0.5) | `?bench`, second table |
| Script for a picture, in a fight | 10 ms on average, 68 to 92 at worst | `?frames` |
| The card, as the page waits for it | 6 to 9 ms with a picture, 0.9 without | `after` in `?bench` |

**What follows from it:**

1. **Phones draw with WebGL2.** WebGPU on WebKit is two to four times slower whatever the size of the picture. `RUNGS` in `render/gpu.js` has no WebGPU rung; `?gpu=webgpu` forces it.
2. **The bodies are the cost of a picture.** Everything that is not somebody costs about 1 ms; the people cost 2 to 6, on a small part of the screen, and more the more of them there are. Why is not known.
3. **Script and card together are 11 to 13 of the 16.7 ms** when it is calm. A fight's script or a warm phone goes over. So both ends count: the bodies on the card, and the world's step in a fight (the rigs are the largest part of it here: `solve` and `dangle` in `anim/rig.js`).
4. **The interface, the world's step when calm, fog, bloom, outlines and the grade are not the matter.** Taken away one at a time they change nothing that four seconds can show.
5. **A smaller picture does not buy much.** Half as wide the still picture costs 3.3 to 5.3 ms instead of 7 to 9, and playing it was slower twice (37 and 45 a second) and as fast once (58). Do not expect `MobileResolution` to rescue this phone.

**Tried and found wrong, so that nobody tries again:**

| Guess | What was done | What the phone said |
|---|---|---|
| Too many pixels and samples | one sample a pixel, budgets by pixels | the picture is 6 to 9 ms either way; it was never the pixels |
| WebKit's indirect draws make WebGPU slow | `cull` and `compact` rest on WebKit | WebGPU high stayed at 14 to 29 |
| The interface or its 2D canvas | hidden and not written in `?bench` | no change |
| The bodies' shader may `discard`, which costs the card its sorting-out of the hidden | discard compiled only while somebody goes | 7.3 ms without, 6.9 with: no change; taken out again |

**The seven rows about the bodies came back, and none of them is it** (two runs in a fight, WebGL2 high, 770 × 1288; 98 pieces with 707 thousand triangles, then 52 with 576 thousand):

| Row | First run | Second run |
|---|---:|---:|
| scene, shadow kept | 5.1 ms | 3.6 ms |
| bodies one-sided | 4.9 | 3.3 |
| bodies a third of their triangles | 4.4 | 3.2 |
| bodies unwounded | 4.8 | 3.3 |
| bodies at their lowest detail | 4.8 | 3.4 |
| bodies without lamps and shadow | 5.3 | 3.7 |
| bodies depth first | 5.7 | 3.8 |
| all surfaces plain | 0.8 | 0.5 |
| nobody in it | 0.8 | 0.7 |

So it is not the back faces, not the lamps, not the wounds, not what lies hidden behind something else (depth first was slower), and hardly the triangles: 700 thousand of them, skinned, cost under a millisecond when plain. Playing, the same runs made 51 and 58 a second, and half as wide 37 and 44 again.

**Read about pictures on the card, since they were the next guess, and held against the game:**

- Apple's advice is mip maps, block compression (ASTC) and no channel that is not needed, because sampling pictures is where a game's memory traffic goes (WWDC 2019 session 606, WWDC 2020 session 10603, the A19 tech talk). The bodies already have mip maps, are 512 pixels wide (256 for what shines) and take two samples of anisotropy; fifteen pictures and 15 MB for the bodies of a fight here. Compression would save memory. It is not likely to be four milliseconds.
- ANGLE on Metal, read in its source: a picture that the card may still be reading is written by ending the commands so far and sending them off (`Texture::replaceRegion` in `mtl_resources.mm`: `flushCommandBuffer` when `isBeingUsedByGPU`). Three writes every skeleton's bones as a picture just before that body is drawn, so in the middle of the scene: 23 writes for 23 pieces here, each after the first draw. On a card that works by tiles, ending the pass means storing and loading the whole picture. This would cost by pixels and by bodies and not by shader, which is what the rows say. Against it: the plain row has the same writes and costs 0.8 ms.
- Others who measured Safari say every WebGL call crosses to another process and costs there (reports from single projects, not checked). A body costs twenty calls more than no body here, since each has a material of its own.

**What is asked of the phone now:** `?bench&q=high&gpu=webgl2` in a fight once more. Five more rows, each of which takes one thing away and leaves the rest, and two that play:

| If this row falls | It was | Then |
|---|---|---|
| bodies plain (the rest as it is) | the bodies' material, whatever in it | the next two rows say which part |
| bodies flat, own shape | their fragment shader as a whole: nothing in this row is left of it, the vertex shader is theirs | cut it down for phones, piece by piece, with this row as the floor |
| bodies one material | what is bound and written anew between two bodies | one material for all pieces of a body, and bodies of a kind sorted together |
| bodies tiny pictures | sampling their pictures | ASTC through KTX2 (the transcoder would be vendored and every sheet packed again), or smaller sheets on phones |
| bones written first (also as it plays) | the pass ended at every skeleton | write all bones before the picture begins (the row in `render/bench.js` is the recipe: `early`), or one picture for all skeletons |
| none, and plain stays low | something that only all of it together does | the vertex side: forty floats of varyings for each vertex; one UV for all maps first |

Checked here: bones written first leaves no write after the first draw (23 before), one material takes the calls of a scene from 694 to 523, and after the measure every body has its own material, pictures and skeleton again.

**The five came back too** (83 pieces, 469 thousand triangles): scene 4.7 ms; bodies plain 3.8; flat with their own shape 3.8; one material 4.3; tiny pictures 4.5; bones written first 4.4; all surfaces plain 0.8; nobody in it 0.8. Playing: 57 to 59 a second in every row but the first (25, which was this measure's own doing: the rows before it had sent the bodies' shaders to be built anew; a pause comes before the live rows now).

What it says: **it is not the bodies' material.** Drawn plain, in a scene that is otherwise as it is, they still cost 3 ms; in a scene where everything is plain they cost nothing, and so does the scene without them. So a body is dear only among real surfaces, whatever it wears itself. Pictures are not it (tiny ones: no change), nor the bones written in the middle (no change), nor what is bound between two bodies. And by the smaller pictures, about half of what the bodies cost does not shrink with the pixels (4.7, 3.5, 2.7 ms at 1, 0.75 and 0.5 wide).

Not explained. Three rows more to split it: the scene, the bodies plain, and nobody, each at a picture a twentieth as wide (22 × 48 here), where pixels cost nothing. If the bodies still cost there, it is what is done for each thing drawn (83 to 98 pieces in a fight, many of them cut-off parts with a skeleton each), and the cure is fewer pieces: one draw for a whole body, the cut-off parts together. If they cost nothing there, it is the card's work by pixels after all, and the next row is the scenery plain with the bodies real.

**The tiny picture came back** (44 pieces, 291 thousand triangles; scene 4.3 ms, nobody 0.8): at 39 × 64 the scene costs 1.4 ms, with the bodies plain 1.3, with nobody 0.5. So about 0.9 ms is what 44 pieces cost for being drawn at all (20 millionths of a second each), whatever they wear, and the other 2.6 ms goes by pixels and is there with plain bodies too. Every WebGL call of a scene was listed here with the bodies real, plain and hidden: nothing but binds, uniforms, draws and the bone pictures; the bodies are drawn after the floors and walls and before what is transparent. Why plain bodies make a real scene dearer by its pixels is not known. One guess not yet tried: the card runs out of room for the triangles it sorts into tiles and draws the picture in parts, so that what is hidden gets shaded after all (many small triangles do that).

**The same run says what the fall to twenty-odd is, and it is not that a picture takes too long.** Playing, the rows went 55.8, 58.0, 59.0, then 33.0, 58.4, 31.5, 21.0, 24.5, 21.2 a second within forty seconds, while the page's own work for a picture stayed at 3 to 5 ms. In the row with 24.5 a second the page waited 3.4 ms after its work, so nothing held it: the browser simply called it less often, at intervals of 32, 39, 46 and 49 ms. That is the browser or the phone slowing the page down, as Safari does in Low Power Mode (30 a second there is WebKit's own rule, bug 215745) and as a warm phone is said to do (not found in WebKit's papers). The battery stood at 29 %, after hours of measuring. **So the phone draws a picture in 6 to 7 ms and makes 56 to 59 when it is let, and falls to 20 to 33 when it is slowed.** Whether Low Power Mode was on, or the phone warm, the owner has to say. If it is warmth, the cure is less work for each picture so that it stays cool: the bodies' 3.5 ms are the largest piece of it.

**The owner said: no Low Power Mode, and the phone was not warm.** So the slowing is the card's own queue. A second model read the same table and saw what was missed here: in the row that played with the bones written first, the page waited 3.4 ms after its work; in the rows before and after it, 19 and 21. ANGLE's `Texture::replaceRegion` does more than send the commands off when a picture is still being read: it then waits for the card to let go (`ensureResourceReadyForCPU`). Three writes each skeleton's bones into the picture the card is reading for the frame before, so every body makes the browser's drawing process wait for the card, and ends the pass. That also explains why plain bodies cost nothing in a plain scene: there the card is done before the next write comes.

**The cure, `render/bones.js`, not yet measured on the phone.** Each skeleton has three pictures for its bones and takes the next one every time: what is written was last read three pictures ago. It is written while three still gathers what to draw, before the first draw, and once for a picture of the game (three wrote it twice: 46 writes for 23 skeletons, all after the first draw; now 23, none after it). The picture is the same to the last pixel. `?bones=late` is the old way; `?bench` has it as a row that plays (`bones written late`) and two that stand still (written late, not written at all), and every row that plays now says when the card had finished (`card`), how many pictures it had not finished by the one after (`late`), and how many draws, triangles and pieces there were.

**How to measure on the phone, and the traps met:**

- `?frames`: renderer, quality, size, pictures a second, the 95th interval, median, worst, how many over 50 ms, script (average and worst), the card's lag under WebGPU, the rung.
- `?bench` or `?bench=40`: after so many seconds of play the game is held still and each part of a picture is drawn twelve times and timed, then it plays on four seconds at a time with one thing taken away. Half a minute, then one screenshot. `q=` and `gpu=` choose what is measured.
- **A phone may run the old game for ten minutes after a new one is published.** `sw.js` now asks anew for code every time, but the first load after that cure may still be old. A private tab always has the new one. Give every new build a mark the owner can see (a new row, a new line) and ask for it.
- The live game is [velscour.com/v2](https://velscour.com/v2/). A merge reaches it when the workflow **Publish to velscour.com/v2** has gone green: `gh run list --repo Agilancer/velscour2 --workflow v2-publish.yml --limit 1` says when ([`online/HOSTING.md`](online/HOSTING.md)).
- A phone that has measured for half an hour is warm and slower. Low Power Mode (a yellow battery) halves Safari's rate to thirty. Ask.
- Nothing in a cloud container says what a phone's card does. `cost.js` and `bench.js` there count passes, draws and script; every row of `?bench` costs the same in software.
- The owner merges nothing themselves and tests on the live site: each round is a pull request, a merge they agree to, a publish, a screenshot.

### The day's log

The owner's iPhone 17 Pro Max ran badly at mid and looked coarse. No phone had been measured when WebGPU became everybody's default two days before. This container has no card, so `node tools/tests/cost.js` counts what a picture asks of one: every pass with its size, samples and draws, and the time a software rasteriser needs for it. That time ranks long shaders on many pixels. It is not a phone's frame rate.

The same Paladin in the Ruined Temple, 440 × 956 CSS pixels at DPR 3, seed 3, level 12, 23 foes asleep:

| Picture | Size | Passes | Samples filled | Software time | Script to hand it over |
|---|---:|---:|---:|---:|---:|
| Before: WebGPU mid, four samples (the default) | 588 × 1277 | 25 | 9.6 M | 1801 ms | 11.5 ms |
| Before: WebGL2 mid, two samples | 588 × 1277 | 13 | 4.3 M | 724 ms | 4.1 ms |
| Now: WebGL2 low | 547 × 1188 | 11 | 2.4 M | 572 ms | 3.5 ms |
| Now: WebGL2 mid (where a phone begins) | 712 × 1546 | 13 | 4.1 M | 870 ms | 4.7 ms |
| Now: WebGL2 high | 935 × 2032 | 16 | 9.5 M | 1462 ms | 3.6 ms |
| Now: WebGPU high (the top rung) | 935 × 2032 | 27 | 11.9 M | 3427 ms | 10.5 ms |

At one size (440 × 956, one sample) WebGPU mid took 880 ms and WebGL2 mid 408 ms. With the scene hidden, 317 and 136 ms remained for the passes after it. Without lamp shadows WebGPU saved 6%, without shafts 10%, without contact shade 5%: the extras are a fifth, the rest is the scene pass and the chain behind it. Three's WebGPU renderer keeps one uniform buffer for each thing it draws and writes them every picture ([three.js #30560](https://github.com/mrdoob/three.js/issues/30560), open).

**Measured by the owner the same day** (iPhone 17 Pro Max, Safari, `?frames`, the code before these changes, a Vampire in a fight):

| Renderer and quality | Picture | Pictures a second | 95th interval |
|---|---:|---:|---:|
| WebGPU high | 704 × 1178 | 12.7 to 15.1 | 93 to 116 ms |
| WebGPU low (Auto had shrunk it) | 211 × 353 | 22.8 to 46.8 | 55 to 59 ms |
| WebGL2 high | 704 × 1178 | 44.3 (fight) to 56.8 (calm) | 23 ms |

WebGPU is slow there whatever the size of the picture: its cost is fixed for each picture, not for each pixel. First suspect: every herd of props is drawn with `drawIndexedIndirect` (`gpu/cull.js`), in the picture and in each shadow, and WebKit sends indexed and indirect draws through a slow validation path ([WebKit #78649](https://github.com/WebKit/WebKit/pull/78649); what it costs elsewhere: [indirect draw best practices](https://toji.dev/webgpu-best-practices/indirect-draws.html)). `?off=cull` and `?off=swarm` on the phone will say. Until it is found, no rung of a phone has WebGPU.

**A second reading, and what came of it.** Another model was given the problem and read WebKit's source. Checked here against `Source/WebGPU/WebGPU/RenderPassEncoder.mm` and `Device.mm` on WebKit's main branch: each indexed indirect draw is preceded by draws of WebKit's own and memory barriers (`clampIndirectIndexBufferToValidValues`), and the check walks `indexCount` indices with `instanceCount = 1` whatever the draw's own instance count (`vsIndexedIndirect`): a herd of which nothing is seen still costs its whole index list, in the picture and in the moon's shadow. Not checked here: that iOS 26 replays such bundles on the processor, the single-entry cache, and [bug 311598](https://bugs.webkit.org/show_bug.cgi?id=311598) (WebKit joins neither command buffers nor passes; one a picture is asked for). So, on WebKit only (`webkit()` and `WEBKIT` in `gpu.js`):

- `cull` and `compact` rest: the processor chooses the props and draws them plainly, as under WebGL2. `?on=cull,compact` brings them back, to measure.
- The liquid sends a step as one submission where it sent up to five, and a late picture gets one step of it, never three (`one` in `gpu/flow.js`; phones too). Blood runs as before, a little slower while pictures are late.
- A phone at low has no lamp shadows; `timestamp-query` is no longer asked for (nothing used it).
- `?frames` now also shows the script's milliseconds for a picture and, under WebGPU, how far the card is behind (asked every tenth picture, `onSubmittedWorkDone`). Script high and interval the same: the processor. Script low and the card far behind: the card.

Counted in software with the page told it is Safari (`cost.js ua=safari`), mid, 440 × 956: compute dispatches 7 to 4 in a calm picture, submissions 14 to 13, draws 131 to 173 (plain where bundles were). **That is all this container can say; whether the phone gains is not known.** Not done: joining the submissions of shafts, contact shade, outline and grade, which three makes one by one.

**The phone after the merge** (the same iPhone, the new code, `?frames`):

| Renderer and quality | Picture | Pictures a second | Script | Card behind |
|---|---:|---:|---:|---:|
| WebGL2 high | 770 × 1288 | 46.8 (95th interval 25 ms) | 4.2 ms | |
| WebGPU low | 506 × 846 | 39.4 to 41.5 | 3.8 to 4.9 ms | 5 ms |
| WebGPU high | 770 × 1288 | 14.5 to 28.8 | 8.4 to 15 ms | 13 to 21 ms |

Resting the indirect draws did not cure WebGPU there. Under WebGL2 the script is a quarter of a picture's time, so the page is not what holds it at 47: the card is, or a few long holes are (41.5 a second with a 95th interval of 20 ms can only be holes). The overlay could not tell which. So now:

- `?frames` also shows the median interval, the worst, how many were over 50 ms, and the worst script of the five seconds. Median at the screen's beat with some over 50: holes. Median above it: every picture is late.
- **`?bench`** (or `?bench=40` for forty seconds of play first; `render/bench.js`): the game is held still and each part of a picture is drawn twelve times without waiting for the screen, then the card is made to finish and the clock read. A table of milliseconds: the whole picture, the scene with and without its shadow redrawn, with plain surfaces, with nobody in it, fog, bloom, outlines, grade, and the whole at three quarters and at half the width. `node tools/tests/bench.js` runs it here (in software the scene is four fifths of a picture and plain surfaces a twentieth of that: the surface shader is the cost there; the phone is to say whether it is so on a card).

**What `?bench` said on the phone, and it was not what was expected.** A whole picture held still: WebGL2 high 770 × 1288 **5.7 ms** (scene 3.2, grade 0.6, fog 0.3, bloom 0.2), WebGPU low 506 × 846 **3.4 ms**. The same minute, playing: WebGL2 high 22 to 29 pictures a second, median interval 33 to 42 ms, script 6 to 10 ms on average and 68 to 92 at worst. So neither the card nor the drawing holds the phone back: twenty and more milliseconds of every picture are spent outside both, and the pixel budgets argued over above were never the matter. (The WebGL2 table was taken over a dark picture and may flatter; the WebGPU one was not.) What is left: the world's own step in a fight, and the browser laying out and painting the interface. `?bench` now has a second table to say which: the game plays on, four seconds at a time, as it is, with the interface hidden, with the interface not written, with the world held, with nothing drawn, and at half the width; for each the pictures a second, the median interval, and the milliseconds of world, drawing, interface and `after` (how long the page was held after its own work: layout, paint, or a card that is behind).

**The second table, from a cool phone** (WebGL2 high, 770 × 1288, the evening of the same day):

| As it plays, 4 s each | a second | median | world | drawing | interface | after |
|---|---:|---:|---:|---:|---:|---:|
| as it plays | 52.5 | 18 | 1.2 | 2.2 | 0.6 | 6.8 |
| interface hidden | 59.2 | 17 | 2.3 | 2.1 | 0.1 | 6.3 |
| interface not written | 59.0 | 17 | 1.9 | 2.1 | 0.0 | 6.9 |
| world held still | 59.5 | 17 | 0.0 | 1.8 | 0.2 | 7.3 |
| nothing drawn | 60.0 | 17 | 1.2 | 0.0 | 0.4 | 0.8 |
| half as wide | 37.2 | 25 | 1.8 | 2.9 | 0.7 | 14.5 |

and held still: the whole picture 7.3 ms, the scene 4.9, **the scene with plain surfaces 0.7, the scene with nobody in it 0.8**. What this says:

- `after` is the card: 6.8 ms with a picture, 0.8 without. Script is 4 ms. Together 11 of 16.7: sixty is reached with little to spare, and a fight (script 10 ms that afternoon) or a warm phone goes over. The 22 to 29 of the afternoon were measured after forty minutes of measuring; the phone was not asked how warm it was.
- Interface and world are not the matter: without either the rate is the same within what four seconds can tell.
- **The bodies are.** Everything that is not somebody costs 0.8 ms; the people in the picture cost 4.1. They are few pixels. Counted here: no extra pass, no change of target, three texture uploads. What they have that the world has not: a shader that can `discard` (for somebody who goes: `uGone`), both faces drawn, and triangles smaller than a pixel. A card that sorts out what is hidden before it shades cannot do so for a shader that may discard, and shades every layer.
- Half as wide was slower (37 a second, `after` 14.5 ms). One reading, the last of six, and not understood. It agrees with WebGPU at 211 × 353 that afternoon: **a smaller picture does not help this phone, and Auto's shrinking may harm it.** Open.

**Tried about the bodies, and it was not that.** The `discard` was put into the shader only while somebody goes; the phone then measured the scene at 7.3 ms with the new shader and 6.9 with the old (bodies 6.2 ms of it that time, the rest 1.1). No gain, and a second program for each kind of body as the price: taken out again the same day. `?bench` now has four rows for the next guesses: the bodies one-sided, with a third of their triangles, without the wound part of their shader, and casting no shadow, and says how many pieces and triangles of bodies were in the picture. A second model read the shader and ANGLE and gave the likeliest reason why the discard changed nothing: ANGLE's Metal translator writes a sample mask from every fragment shader that takes a derivative (`writeHelperSampleMask` in its `ShaderLang.h`; checked there), and that is said to cost the card its sorting-out of the hidden just as a discard does (the bug it cited was not checked). It also found the third-of-triangles row wrong (it took a third of all three levels of detail; cured). Three more rows from its list: the bodies at their lowest level of detail, without lamps and shadow, and **depth first** (the bodies drawn once with their own vertex shader and an empty fragment shader, colour off, then the scene: only what is seen is shaded). Depth first was compared here pixel for pixel with the plain scene: no pixel differs. Half as wide was slower again in one run (44.9 a second) and not in the next (58.4).

What changed:

- **One sample a pixel on phones.** WebGPU knows one sample or four, so mid and high drew the scene and the outline mask at four, and mist, lines and grade read a multisampled depth. A card that shades by tiles resolves colour inside the tile, but depth that is read later must be stored for every sample ([Apple on tile memory and store actions](https://developer.apple.com/documentation/metal/tailor-your-apps-for-apple-gpus-and-tile-based-deferred-rendering)). The grade now smooths edges along their own direction with eight taps, after the method of FXAA, and sharpens what is no edge (`AA` in `post.js`, `X.aa` in `gpu/post.js`, `SHARP`). Desktop keeps its samples.
- **A larger picture.** `PHONE` in `stage.js`: low 500,000 pixels at up to 1.15 of a CSS pixel (it was 0.8), mid 850,000 at up to 1.5, high 1,200,000 at up to 1.75 (1.6). The first numbers of this work were larger (those in the table above); the phone's 44 pictures a second at high in a fight brought them down. At high the moon's shadows are now drawn every second picture on a phone.
- **A phone earns its picture** (`RUNGS`, `rung`, `climb` in `gpu.js`; `Verdict` in `clock.js`; `judged` in `main.js`). The rungs are WebGL2 low, mid and high; a fourth with WebGPU was taken out after the measurement above. A phone begins on the second. Two half minutes of play in a row at more than 57 pictures a second with the whole picture: one rung up at the next visit. A new rung that does not do that in its first two half minutes: back down, and not tried again for a week. Under 48 with the picture at its smallest: down. Only Auto climbs; `?q=` and `?gpu=` decide by hand and move nothing. Battery pace is not judged.
- **Auto shrinks sooner**: at 113% of the budget, where it waited for 120%.
- Lamp shadows at high on a phone: three lamps at 384 pixels, eight faces a picture (`PHONE` in `gpu/cast.js`).

Tried and taken back: the scene in 11-bit floats under WebGPU. The card refuses to blend sparks into a target without alpha.

Auto reaches high after about a minute of play at sixty and one reload. What the phone then said stands in the summary above.

The test harness now starts WebGPU on Linux without a card (`lib.js`: ANGLE on software Vulkan). Before, every `gpu=webgpu` run in a cloud container failed or drew with WebGL2 without saying so. A screenshot of the page shows a WebGPU canvas black there; `cost.js shot=name` reads the canvas itself.

## Lighting and bloom update

The [reading log and checks](research/mobile-light.md) cover the camera-aware fog lights, shared WebGPU shadow submission, recorded bloom, four-sample expansion and centre lens treatment. The [review notes](critics/mobile-light.md) include the interruption that prompted the same-device retry test. The first tablet comparison below predates these changes.

## Tablet and phone changes

At 1180 × 820 CSS pixels and DPR 2, Medium already starts at the 750,000-pixel limit. The old code applied the scale to DPR 1.35 before clamping to the limit. The effective image stayed at 1039 × 722 through the first three reductions. Apply the limit first. Controls, the HUD and camera aspect use the same CSS dimensions at every step.

| Auto scale | Previous backing size | Current backing size |
|---|---:|---:|
| 1.0 | 1039 × 722 | 1039 × 722 |
| 0.9 | 1039 × 722 | 935 × 650 |
| 0.8 | 1039 × 722 | 831 × 578 |
| 0.7 | 1039 × 722 | 727 × 505 |
| 0.6 | 956 × 664 | 623 × 433 |

Automatic resolution trades 3D sharpness for fewer pixels during sustained overload. The class, texture limit, shadow quality, particle limits and number of samples stay fixed. A one-second window drops its single worst interval. Above 120% of budget, reduce by one tenth, or two at 240% and above. Eight consecutive windows within 4.5% of budget allow one step up. The threshold follows the selected 60 or 30 Hz mode. Pause, loading, orientation and pace changes discard old samples. Battery mode cannot set the persistent slow-device hint. A fixed quality in Settings or a query such as `?q=mid` bypasses the controller.

The engine also reduces work at fixed quality.

- One triangle covers the screen for post-processing. WebGL2 omits clears only on colour-only filter targets whose pixels are fully overwritten. WebGPU keeps the attachment clear operation.
- On WebGPU the bloom passes share one encoder and one submission. The shaders, target dimensions and half-float textures are shared with the individual passes, which run until the pipelines are ready. Use `?off=batchBloom` to compare. Replacing the device rebuilds the pipelines. Resizing replaces the texture views. The grade shares the centre depth between fog and contact shadows.
- WebGL2 reuses the light grid while the ordered footprints and grid origin stay fixed. Light data can change independently. WebGPU updates the lamp buffer for a shadow fade without re-sorting the cells. A new device always receives the initial data.
- Local shadows share bone matrices across meshes using the same skeleton. Hiding or removing a static caster invalidates the layer. Always-visible outlines skip the occlusion calculation. Unused outline materials expire during long sessions.

### Repeating the tablet check

Run `node tools/tests/renderwork.js tablet gpu=webgpu` and repeat with `gpu=webgl2`. Use the same test script for both builds. This is the level 12 Paladin in the Ruined Temple at seed 3, 120 steps, five submitted pictures and a synthetic burst of 384 WebGPU particles. The browser uses touch, 1180 × 820, DPR 2 and fixed Medium. Counters include initialization on the first measured frame. Draw counts include the native bloom triangles. Compare each renderer against its own baseline.

Run `node tools/tests/tablet.mjs`, `clock.mjs`, `lamps.mjs` and `fallback.mjs` in the same test directory for sizing, timing, lighting and simulated startup failures. `node tools/tests/bloom.js` reads every level of the two bloom paths. `node tools/tests/outlines.js gpu=webgpu q=mid` checks visible and occluded silhouettes. Repeat with WebGL2 and Low.

### Fixed-size results on 28 December

Chromium 149 with SwiftShader, using the workload above. Both runs had 23 enemies, matching hero coordinates and a 1039 × 722 backing image. The original source was `e50f998`. The WebGPU comparison ran before the subsequent fix for a caster that briefly disappears between scene scans. The WebGL2 comparison included the later Herrington Hollow raven update from `c821d60`. The route is in the Temple. These counts measure submitted work. They cannot predict Safari FPS, power use or heat.

| Renderer and interval | Counter | Before | After |
|---|---|---:|---:|
| WebGPU, five frames | Queue submissions | 113 | 73 |
| WebGPU, five frames | Buffer writes | 939 | 874 |
| WebGPU, five frames | Render passes | 123 | 123 |
| WebGPU, five frames | Draw calls reported by Three plus native bloom | 389 | 390 |
| WebGL2, frames 2 to 5 | Clears | 54 | 14 |
| WebGL2, frames 2 to 5 | Draw calls | 364 | 364 |
| WebGL2, frames 2 to 5 | Texture subimage updates | 104 | 104 |

WebGL2 began on different halves of the alternating moon-shadow cycle. All five frames recorded 67 and 18 clears, and 433 and 472 draws. Excluding the first frame gives two shadow refreshes per run. On WebGPU the first two frames differed by one draw in total as resources became available. The remaining three had the same draw counts. Every frame saved eight submissions. There were 384 live WebGPU particle instances at the last draw in both runs.

The separate bloom readback compared all nine levels at 127 × 81, 80 × 128, back at 127 × 81 and after device replacement. Maximum absolute difference was zero in this fixture. The full-scene screenshots include live HUD and particle timing and are not pixel-identical.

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
