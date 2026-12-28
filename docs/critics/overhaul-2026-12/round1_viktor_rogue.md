# Rogue: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/rogue.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/rogue.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/rogue.jpg` (both 2026-12-28 12:44). Default suit `nightblade`.

- **Score:** `6.8 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| CRITICAL | Right hand, weapons away / foreR, handR | [POSE] court/peace, front, front left and near "left hand": the right forearm goes in behind the pouch and through the hip, and the glove and its fingertips come out between her thighs below the belt. | travel.js hands.rogue: right "guard" to "loose": aR [.25,-.96,-.12], fR [.04,-.92,.38], hR [.05,-.94,.34]. The line guard fR [-.50,-.70,.50] is what drives the arm into the hip. |
| MAJOR | Both daggers, weapons away / mounts R, L | [CODE] court/peace, his left and his right: both daggers hang in the air behind the small of the back with daylight between (nearest cloth 5.2 and 4.6 cm). There is no sheath and no strap. | travel.js rogue R, L clearance .014 to about -.03. The depth is taken from the deepest cloth of the whole back band, the ribs, while the daggers hang where the back is hollow: measure it at the height of the item in arms.js mounts(). Add two sheaths. |
| MINOR | Left hand, weapons away / handL | [POSE] court/peace, front and front left: the left hand hovers before her crotch. | hands.rogue left "belt": fL [-.54,-.40,.73] to about [-.25,-.45,.86], so that it lies on the buckle side of the belt. |
| MINOR | Boots | [MESH] final, near "boots": flat brown clay, no seams, no worn edges. | Repaint: sole edge, seams, scuffed toe. |

- **Single Highest-Impact Fix:** hands.rogue right "guard" to "loose" (fR [.04,-.92,.38]).

Criterion 7: 75,278 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .24, aR .23, feet 32 cm; AWAY aL .50, aR .22.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
