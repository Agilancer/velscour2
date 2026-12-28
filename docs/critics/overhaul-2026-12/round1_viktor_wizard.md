# Wizard: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/wizard.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/wizard.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/wizard.jpg` (both 2026-12-28 12:44). Default suit `cartographer`.

- **Score:** `8.0 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MAJOR | Left hand, weapons away / handL | [POSE] court/peace, front left and front left game: the left hand is sunk in belly and strap; the arm ends at the gold cuff. | travel.js hands.wizard left "fold" to "loose", or for him fL [-.84,.32,.43] to about [-.66,.10,.75], which lifts the hand out in front of the strap. |
| MAJOR | Book on the left bracer / handL, foreL | [POSE] final, near "left hand": the corner of the spine cuts into the bracer, and the book reaches far out past the fingers. | Seat the book 7 cm further along the hand and 1.5 cm higher (arms.js, how "lie": out, gap). |
| MINOR | Right upper arm / armR | [POSE] final, front: the elbow is wide of the body; measured outward .64. | bearing.js wizard says nothing of the right arm: add aR about [.40,-.91,.12]. |
| MINOR | Staff, weapons away / mount R | [CODE] court/peace, front left game: the staff is 3.2 cm off the cloth and its foot stands out behind him. | travel.js wizard R clearance .018 to about -.01, roll 27 to 20. |
| MINOR | Skirt | [TEXTURE] court/peace, front: blue, tan and red patches run into each other as mud. | Calm the red, keep two values. |

- **Single Highest-Impact Fix:** hands.wizard left "fold" to "loose": give him his left hand back.

Criterion 7: 72,757 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .14, aR .64, feet 35 cm; AWAY aL .40, aR .19.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
