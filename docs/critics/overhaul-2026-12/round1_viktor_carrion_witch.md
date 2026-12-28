# Carrion Witch: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/carrion_witch.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/carrion_witch.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/carrion_witch.jpg` (both 2026-12-28 12:44). Default suit `crowwife`.

- **Score:** `8.0 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MAJOR | Right hand, weapons away / handR | [POSE] court/peace, near "right hand" and front: the right forearm ends in the folds of the skirt; no hand is to be seen. | travel.js hands.carrion_witch right "loose": for her aR [.25,-.96,-.12] to about [.40,-.91,.05] and fR [.04,-.92,.38] to about [.14,-.75,.65]. |
| MAJOR | Whole figure, value | [TEXTURE] final, front and game views: black feathers, dark brown leather and dark violet are one value; at 100 px hair and lantern stand alone. | Lift the violet about 20 % and rim the feathers. |
| MINOR | Head of the crook before the face | [POSE] final, front right and near "right shoulder": the crook hides the whole face. | bearing.js carrion_witch hR [-.17,1,-.22] to about [.10,.98,-.18]. |
| MINOR | Lantern in the run / foreL | [POSE] court/moves, run 0.35 to 0.53: the arm holds the lantern stiffly out at shoulder height. | runPose fL up about -.25. |
| MINOR | Budget | [MESH] assets/models/carrion_witch_crowwife.glb: 98,453 triangles; the other nineteen default suits have 69,935 to 80,527. | Take the hair strands down to about 80,000 in all. |

- **Single Highest-Impact Fix:** Bring the right hand out in front of the skirt (fR [.14,-.75,.65]).

Criterion 7: 98,453 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .21, aR .36, feet 38 cm; AWAY aL .40, aR .16.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
