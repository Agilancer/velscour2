# Lancer: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/lancer.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/lancer.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/lancer.jpg` (both 2026-12-28 12:44). Default suit `gatewarden`.

- **Score:** `8.1 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MAJOR | Tower shield over the face / foreL, sh | [POSE] court/moves, run from the front, 0.00 to 0.33: the shield covers the whole face; from the side, too, it stands higher than his head. final, front left: it hides about two thirds of him. | bearing.js lancer runPose: fL [-.42,.04,.91] to about [-.42,-.30,.86] and aL up -.84 to -.94: that is 15 to 20 cm lower. |
| MAJOR | Right upper arm / armR | [POSE] final, front and front right: the elbow is winged out behind the lance; measured outward .77. | own/lancer.js aR [.62,-.32,-.72] to about [.40,-.60,-.69]. |
| MINOR | Lance tip / handR | [POSE] final, front: the tip lies over his temple. | hR about 8 degrees outwards. |
| MINOR | Inside of the shield | [MESH] court/peace, front, and throw .16: orange splinters stand out through the inner boards. | Delete the loose slivers in the shield mesh. |
| MINOR | Right glove | [MESH] final, near "right hand": a mitten without finger edges. | Paint three finger lines and knuckles. |

- **Single Highest-Impact Fix:** Bring the shield 15 to 20 cm down in the run: runPose fL [-.42,-.30,.86].

Criterion 7: 77,919 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .36, aR .77, feet 28 cm; AWAY aL .42, aR .22.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
