# Totem Master: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/totem_master.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/totem_master.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/totem_master.jpg` (both 2026-12-28 12:44). Default suit `carver`.

- **Score:** `7.5 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| CRITICAL | Right hand, weapons away / foreR, handR | [POSE] court/peace, front and front left: the right forearm ends in the sash as a dark empty cuff. No hand is to be seen; it reads as a stump. | travel.js hands.totem_master right "guard" to "heavy": aR [.38,-.91,-.18], fR [.07,-.88,.47], hR [.04,-.95,.30], as his left has. |
| MAJOR | Whole figure, value | [TEXTURE] final, game views: brown bark on brown leather on brown skirt; at 100 px he is one dark smudge. | Lift the turquoise and the bone pieces, and bring the skirt about 20 % away from the coat in value. |
| MAJOR | Left hand under the idol / handL | [MESH] final, near "left hand": the hand is a pointed paddle with shard fingers under the foot of the idol. | Smooth fingL/tipL weights, separate the thumb, curl about 30 degrees. |
| MINOR | Hair | [MESH] final, near shoulders: a faceted low polygon crown. | Smoothed normals, one more loop. |
| MINOR | Pole | [POSE] final, front right: the pole hides the face. court/moves, run 0.27 to 0.33: its foot meets the shin. | Stand hR about 8 degrees outwards; runPose hR up .46 to .60. |

- **Single Highest-Impact Fix:** hands.totem_master right "guard" to "heavy", so that he has a right hand again.

Criterion 7: 72,033 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .02, aR .29, feet 44 cm; AWAY aL .46, aR .21.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
