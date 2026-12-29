# Lighting and mobile renderer review

## Technical art, first pass

**REJECT · 7.5/10**

The bloom reconstruction matched the reference on both backends within 0.05% normalized error. The grade preserved central edges, and the particle bounds and dispatch order look sound.

**Must fix** — `src/render/stage.js`, `LampBatch.run()`. An interrupted batch can leave both the shadow faces and light grid marked current even though their commands never reached the GPU. I reproduced this with the real `Cast` and `Cluster` logic and a mock device throwing once in `beginComputePass()`. Across 50 later frames on the same device, there were zero submissions while the lamp’s shadow strength reached 1. On failure, mark `cluster.fresh` and every cast slot’s `fresh` flag true before rethrowing. Extend `tools/tests/lamps.mjs` to verify a successful same-device retry.

**Additional shader risk** — `src/render/post.js:29` and `src/render/gpu/post.js:17` still permit equal interpolation endpoints when the armoury sets `mist: 0`. Guard the height with a positive epsilon on both backends. This risk predates the change.

The after screenshots and WebGPU workload log were unavailable at review time. The WebGL runs used different hero positions, so they cannot establish a performance change. No physical iOS measurements were available.

## Technical art, second pass

**APPROVE · 8.5/10** for `c5a87d1` against `origin/main`. No remaining must-fix findings.

I repeated the original failure with the real `Cast` and `Cluster` logic. The same device resubmitted all five shadow faces and the grid once, then returned to idle. The lamp tests passed. Both fog shaders handle zero height, and the shaft shader uses the filtered lights in the correct shadow-slot order.

Tablet and phone captures preserve silhouette, torch detail and contrast. They predate the final fog filtering. The WebGL tablet shots show different locations. WebGPU submissions fell from 73 to 68 across five frames, but draw totals also changed. These runs establish no frame-time or physical iOS performance gain.

## Motion

**Creature Animator — 8.5/10, APPROVE.** No must-fixes in the supplied captures.

The Wizard’s staff, leading boot and trailing robe remain distinct across all five frames, including with the HUD visible. The green outline follows the pose without visible popping or a detached trail. Its outer bounds stay within one pixel of the original in every frame.

Both renderers’ fixed-shot tests show mean central frame-to-frame change falling from about 2.89 to 0.042 levels per channel, with peak change dropping from 9 to 1. Peripheral lens separation remains visible.

The WebGPU stills preserve the Paladin’s raised weapon and shield silhouette. The orange flash obscures the lower body in both versions. For a follow-up, capture a full attack through recovery to check when the feet become readable again. The stills can’t establish WebGPU motion quality.

## Character art

**Character Artist — APPROVE, 8/10.** The Wizard’s ring staff, oxblood torso and dark robe folds stay distinct against the straw across all five phone frames. The WebGL2 Paladin’s shield, gold plate and striped cloth read clearly at game size. The tablet cameras differ, so I judged WebGL2 independently.

**No must-fixes.** In both WebGPU captures the orange flare masks the lower cloak and dominates at 100 pixels. Tighten its bright core to keep the hem visible. I saw no new white clipping or obvious post-processing artifacts.

## Follow-up to the visual reviews

The first capture of the new grade showed a larger bright orange patch. The revised grade tapers the extra scatter as local bloom passes 0.75 and reaches the full reduction at 3.0 in linear colour. The hero, HUD, spell geometry and direct emission are unchanged. The grade regression holds the product of incoming glow and gain constant and checks that ordinary fire keeps more scatter than the burst. Central red measured 93 for the fire and 59 (WebGL2) or 60 (WebGPU) for the burst. An additive particle can still cover the cloak at the exact instant it appears.

The local revision named by the technical reviewer was the pre-limit working revision. GitHub groups the changes into a single feature commit.

In the WebGPU stress capture, the revised flare had 6,062 pixels with red at least 245 inside the character crop, down from 8,289 on the first treatment and 7,403 in the original game. The crop runs from 54.9% to 65.6% of image width and 53.6% to 68.4% of height. This measures the bright area in a single burst. It cannot establish how long the cloak stays covered.
