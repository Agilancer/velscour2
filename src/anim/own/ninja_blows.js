// The Ninja: his plain blows, six cuts of a katana. Legs, hips, breast, both arms and the blade are the recordings' (the two long rows of Custom Kine); only how far the whole man is turned is his own. The left hand is the recording's where the arm is flung wide and comes back to the hilt for the stand.
import { slash, O3 } from './ninja_base.js';

export const swings = {
  // kesa: from the right shoulder down and through, the front foot goes in with it
  swing1: slash('k-row-one', [1.60, 1.845, 1.92], { turn: -50, depth: .1, face: [-82, 56], soon: .20, via: { az: -80, el: -28, p: [-.10, -.32, .42], wl: .2 } }),
  // and back with a turned wrist, left to right at the height of the ribs
  swing2: slash('k-row-one', [2.90, 3.155, 3.20], { turn: 32, face: [-82, 42], feet: [[0, O3, O3], [.28, O3, O3], [.37, [.2, 0, 0], O3], [.6, O3, O3]], via: { az: 10, el: 40, p: [.10, -.26, .44], wl: .4 } }),
  // a short one from the shoulder, out of the second row
  swing3: slash('k-row-two', [6.78, 7.003, 7.18], { turn: 24, face: [-82, 50] }),
  // from the knee up through the belly
  swing4: slash('k-row-air', [13.16, 13.313, 13.42], { turn: 18, fade: .12, via: { az: 10, el: 40, p: [.10, -.26, .44], wl: .4 } }),
  // straight down from over the crown, both hands on the hilt
  swing5: slash('k-row-two', [3.72, 3.97, 4.14], { turn: -30, fade: .13, depth: .34, after: .08, lean: [18, 0, 0], step: [0, -.10, .08], settle: .9 }),
  // rising from his left hip, and the point stays on him
  swing6: slash('k-row-two', [9.56, 9.843, 9.95], { turn: 22, face: [-82, 42] }),
};
