# Round 1, Critic 2: Elena Morales. Lancer

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/lancer.jpg` (armed), `.../court/peace/lancer.jpg` (stowed), `.../court/moves/lancer.jpg` (walk, run, deeds), all of 28 December 2026, 12:40-12:44.

- **Idle Standing Score:** `7.2 / 10`
- **Overall Motion & Pose Score:** `7.4 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Actionable Fix List:**
  - [idle] | [aR, fR, hR] | [CRITICAL: right upper arm .88 outward (.77 in the world) and .51 backward, elbow bent 109 deg: a chicken wing. The lance lies before the belly in the fist, not under the armpit] | [aR [.32,-.88,-.34], fR [-.05,-.10,.99], hR [0,.10,.99] (S.aR, fR, hR and TRUE in src/anim/own/lancer.js), shaft along the ribs beneath the forearm]
  - [idle] | [hips.roll, chest.roll, head.roll] | [Hips 2.3 deg under shoulders of -7.7 and a head of -8.3: the trunk bends, the pelvis does not carry] | [hips.roll +4, head.roll +6]
  - [idle (front)] | [hR] | [The lance point stands beside and over his eye] | [hR.out +.10, hR.up <= .10: point at the height of the breastbone, 15 cm outside the head]
  - [idle, walk] | [sh] | [The shield hides the man in four of eight views] | [sh.yaw 76 -> 60, shield 6-8 cm lower: chin and right shoulder free]
  - [peace] | [W.peace hands, weight, tilt] | [Shift .029, hips 2.2 deg, both arms alike: an empty suit of armour] | [measured shift to .09, hips.roll to 6, one hand loose/heavy -> belt]
