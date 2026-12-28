# Round 1, Critic 2: Elena Morales. Necromancer

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/necromancer.jpg` (armed), `.../court/peace/necromancer.jpg` (stowed), `.../court/moves/necromancer.jpg` (walk, run, deeds), all of 28 December 2026, 12:40-12:44.

- **Idle Standing Score:** `8.2 / 10`
- **Overall Motion & Pose Score:** `8.1 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - [idle] | [aL, fL, neck.yaw] | [The skull is presented on a raised hand 30 cm in front of and outside the shoulder, and he looks past it: an exhibit, not a confidant] | [fL [-.02,.54,.84] -> [-.30,.62,.72], aL.fwd .26 -> .12, neck.yaw +6, head.roll +4: skull a hand from the collarbone]
  - [idle] | [root.x, kL/kR] | [Boots side by side 43 cm apart, 58 % on the left, neck 18 cm inside the supporting foot: an A of two legs] | [kL [-.05,0,.08], kR [-.03,0,-.08], root.x +.03]
  - [idle] | [fR, hR] | [The wand sticks out level like a tap] | [hR [.12,-.20,.97] -> [.10,-.52,.85]]
  - [walk (front, back)] | [aL, fL, moves.keep] | [The skull rides out to his left at shoulder height all the way] | [runPose/walk fL.out -.06 -> -.30, keep left 1]
  - [swing1 .22-.48] | [root.z, chest] | [Hand stays, body stays, for a quarter second after the sign] | [chest.yaw +6, root.z +.03 running on to .45]
  - [cast .09/.53 L, swing4 .38/.43 R, swing5 .28 R] | [arm roll] | [to be verified in motion: the bone turns 150-180 deg about its own axis within 1/120 s (measured, not visible in the still pictures)] | [pin the elbow poles]
