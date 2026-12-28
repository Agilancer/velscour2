# Necromancer: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/necromancer.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/necromancer.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/necromancer.jpg` (both 2026-12-28 12:44). Default suit `archivist`.

- **Score:** `7.9 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MAJOR | Skull and wand, weapons away / mounts L, R | [CODE] court/peace, his left and his right: the skull hangs in the air behind the small of the back (its middle 12.8 cm from the cloth, nearest point 3.0), the wand upright beside it (2.6 cm). Nothing holds either. | travel.js necromancer L clearance .12 to about .095 and y -.28 to -.34 so that it sits on the belt; R .038 to about .015; a chain or strap for the skull. |
| MAJOR | Left wrist / handL | [POSE] final, near "left hand": the wrist is bent back about a right angle, pinched to a wedge, and the skull rests on the heel of the hand and the fingertips. | bearing.js necromancer fL [-.02,.54,.84] to about [.05,.15,.99]: a flatter forearm takes about 25 degrees off the wrist; spread the rest over foreL twist. |
| MINOR | Right hand, weapons away | [POSE + TEXTURE] court/peace, near "right hand": a dark hand on dark cloth, the fingertips behind a paper strip. | rest.guard fR inwards -.50 to -.30 for him; lift the knuckles in value. |
| MINOR | Texture | [TEXTURE] final, all near views: fine white speckle over everything, no calm surface; it flickers at 100 px. | Blur the speckle of the base colour, keep it on edges. |

- **Single Highest-Impact Fix:** Flatten the left forearm (fL [.05,.15,.99]) and seat the stowed skull on the belt.

Criterion 7: 79,153 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL -.02, aR .35, feet 43 cm; AWAY aL .31, aR .25.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
