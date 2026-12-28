# Ninja: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/ninja.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/ninja.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/ninja.jpg` (both 2026-12-28 12:44). Default suit `shadow`.

- **Score:** `6.8 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| CRITICAL | Left shoulder and arm / clavL, armL | [POSE + WEIGHTS] final, front, near "left shoulder" and "left hand": the left arm is crammed across the chest to the hilt (measured outward -.19). The shoulder is a ball with torn black and orange shards in it, the upper arm vanishes into the chest, and from the front he has one arm; the scabbard behind him reads as the other. | own/ninja.js S: aL [.10,-.40,.90] to about [.34,-.66,.67], fL [-.72,.52,-.40] to about [-.62,.20,.76], hilt down to breast height; clavL about 12 degrees forward. Then smooth clavL/armL over the deltoid. |
| MAJOR | Right upper arm / armR | [POSE] final, front and front game: the elbow stands level with the shoulder; measured outward .89. | own/ninja.js S: aR [.80,-.42,-.42] to about [.52,-.80,-.28]. |
| MINOR | Boots and trunk | [MESH] final, near "boots" and front: smooth and plain beside the other nineteen. | Bindings, seams and buckles in texture and relief. |
| MINOR | Skeleton | [RIG] assets/models/ninja_shadow.glb has 51 bones, the standard is 47: scarf0 to scarf3 are extra. The scarf moves well; it is an exception, not a fault to be seen. | Write the exception into FORGE.md, or move the scarf to the cp* chain. |

- **Single Highest-Impact Fix:** Lower the hilt to breast height and let both elbows down: aL [.34,-.66,.67], aR [.52,-.80,-.28].

Criterion 7: 79,213 triangles, 51 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL -.19, aR .89, feet 29 cm; AWAY aL .14, aR .15.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
