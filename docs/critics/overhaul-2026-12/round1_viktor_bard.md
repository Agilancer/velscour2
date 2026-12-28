# Bard: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/bard.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/bard.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/bard.jpg` (both 2026-12-28 12:44). Default suit `tragedian`.

- **Score:** `8.2 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MAJOR | Lute, weapons away / mount R | [CODE] court/peace, his left and his right: the lute hangs a hand behind the cloak (nearest cloth 8.7 cm), quite free, with no strap over the shoulder. | travel.js bard R clearance .10 to about .02, and a strap. |
| MAJOR | Left hand, weapons away / handL | [POSE] court/peace, front, front left and near "left hand": the left forearm goes into the hip; the arm ends at the sleeve, no glove is seen. | travel.js hands.bard left "guard" to "loose": aL [.25,-.96,-.12], fL [.04,-.92,.38]. |
| MINOR | Left elbow / foreL | [MESH] final, near "left hand": a hard vertical seam in the sleeve below the elbow, where the stripes do not meet. | Repaint across the seam. |
| MINOR | Outline | [POSE] final, outlines from the back: lute, arms and cloak close to one lump. | Neck of the lute about 10 degrees higher. |

- **Single Highest-Impact Fix:** Lute onto the back (clearance .10 to about .02), with a strap.

Criterion 7: 77,232 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .09, aR .65 (strumming over the lute), feet 39 cm; AWAY aL .32, aR .41.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
