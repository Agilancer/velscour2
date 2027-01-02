// The Ninja: his plain blows, six cuts of a katana. Legs, hips, breast, both arms and the blade are the recordings' (the two long rows of Custom Kine); only how far the whole man is turned is his own. The left hand is the recording's where the arm is flung wide and comes back to the hilt for the stand.
import { slash } from './ninja_base.js';

export const swings = {
  // kesa: from the right shoulder down and through, the front foot goes in with it
  swing1: slash('k-row-one', [1.60, 1.845, 1.92], { turn: -50, via: { az: -80, el: -10, p: [-.10, -.26, .46], wl: .3 } }),
  // and back with a turned wrist, left to right at the height of the ribs
  swing2: slash('k-row-one', [2.90, 3.155, 3.20], { turn: 32, via: { az: 10, el: 40, p: [.10, -.26, .44], wl: .4 } }),
  // a short one from the shoulder, out of the second row
  swing3: slash('k-row-two', [6.78, 7.003, 7.18], { turn: 24 }),
  // from the knee up through the belly
  swing4: slash('k-row-air', [13.16, 13.313, 13.42], { turn: 18, via: { az: 10, el: 40, p: [.10, -.26, .44], wl: .4 } }),
  // straight down from over the crown, both hands on the hilt
  swing5: slash('k-row-two', [3.72, 3.97, 4.10], { turn: -30, two: true }),
  // rising from his left hip, and the point stays on him
  swing6: slash('k-row-two', [9.56, 9.843, 9.95], { turn: 22 }),
};
