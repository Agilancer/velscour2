# Arcane Sorcerer: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/arcane_sorcerer.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/arcane_sorcerer.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/arcane_sorcerer.jpg` (both 2026-12-28 12:44). Default suit `orrerykeeper`.

- **Score:** `8.2 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MAJOR | Orb and rod, weapons away / mounts L, R | [CODE] court/peace, his left and his right: the orb hangs in the air behind him (nearest cloth 8.4 cm, middle 20.6), the rod stands off as well (4.1 cm). In the hand the orb may float; on his back nothing says that it does. | travel.js arcane_sorcerer L clearance .135 to about .055, R .045 to about .01; a ring on the belt for the orb, or let it glow and turn there so that it is meant. |
| MAJOR | Right hand, weapons away / handR | [POSE] court/peace, front and near "right hand": the right forearm goes under the edge of the breastplate and ends there; no hand is seen. | travel.js hands.arcane_sorcerer right "fold": for him fR [-.84,.32,.43] to about [-.62,.12,.78]; or "loose". |
| MINOR | Skirt under the belt | [MESH] final, near "right hand"; court/peace, front: slits of background are seen between belt and skirt. | Close the seam or put a dark inner layer behind it. |
| MINOR | Palm under the orb / fingL | [POSE] final, front: from the front the open hand is a dark knot under the orb. | fingL curl about 15 degrees less. |

- **Single Highest-Impact Fix:** Orb onto the belt: L clearance .135 to about .055, with a ring.

Criterion 7: 79,704 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL -.22, aR .22, feet 44 cm; AWAY aL .34, aR .25.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
