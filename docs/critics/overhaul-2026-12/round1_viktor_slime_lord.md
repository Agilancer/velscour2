# Slime Lord: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/slime_lord.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/slime_lord.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/slime_lord.jpg` (both 2026-12-28 12:44). Default suit `runaway`.

- **Score:** `7.9 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MAJOR | Right hand, weapons away / foreR, handR | [POSE] court/peace, front and near "right hand": the right forearm goes into the bucket on his belt and ends there; no hand is to be seen. | travel.js hands.slime_lord right "heavy": for him aR [.38,-.91,-.18] to about [.50,-.85,-.14] and fR [.07,-.88,.47] to about [.16,-.70,.70], so that the hand passes in front of the bucket. |
| MAJOR | Jar and mace, weapons away / mounts L, R | [CODE] court/peace, his left and his right: the jar, the heaviest thing he has, hangs free in the air (nearest cloth 8.9 cm), the mace beside it (4.7 cm). No strap, no net. | travel.js slime_lord L clearance .15 to about .065, R .105 to about .06, and a strap round the jar. |
| MAJOR | Jar before breast and face / foreL | [POSE] final, front left and front left game: the jar hides breast and neck up to the chin; in the outlines it melts into the trunk. | bearing.js slime_lord fL [-.02,-.30,.95] to about [.20,-.50,.84]: about 15 cm lower and further out. |
| MINOR | Left hand under the jar / handL | [POSE] court/moves, swing3 .43: the jar stands clear above the open fingers. | Seat it on the palm at that key. |

- **Single Highest-Impact Fix:** Bring the right hand out of the bucket (fR [.16,-.70,.70], aR outward .50).

Criterion 7: 77,936 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .23, aR .18, feet 33 cm; AWAY aL .46, aR .30. The Slime Lord is drawn flat blue by the bench; that was not counted.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
