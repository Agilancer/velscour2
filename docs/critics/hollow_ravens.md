# Herrington Hollow ravens

Three independent AI reviews of the motion change to the existing raven. The character artist compared game captures at 390 × 844. The animator and technical reviewer also tested the running rigs.

| Review | Verdict | Finding |
| --- | --- | --- |
| Character artist | APPROVE 8.5/10 | The wings and fanned tail read against the cobbles. In the gate view the bird briefly passes behind the right-hand controls, then banks below the status bars and folds its wings on the cart. |
| Creature animator | APPROVE 9/10 | The crouch lowers the hips 4.62 cm with at most 2.2 mm of foot movement. Across six flights at 60 Hz the largest bone turn was 48.4 degrees per frame. |
| Technical art | APPROVE 8.5/10 | Starting the clock when a bird first updates fixed a jump on late loads. The revised gate route cleared the roof. The test also checks that a companion can reuse the body. |

The gate and portal routes were moved clear of the archways. A scan sampled the body and wings at three route widths against the town scenery on seed 3. The paths depend on that scenery staying in place.

Run `node tools/tests/hollow-ravens.mjs` to measure all six bodies over 24 seconds at 20 and 60 simulation steps per second. Each traveled 6.0 to 12.6 metres from home and returned two to four times per run.
