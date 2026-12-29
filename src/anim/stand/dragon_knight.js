// A duellist an inch before the lunge: she stands into the front leg, the left shoulder and the scales lead, breast three quarters away, and the sword waits low by the hind hip with its point at the foe. The chin is up, the horns are not lowered yet.
export default {
  armed: {
    on: 'L', over: .71, boots: { L: [11, 12, 10], R: [17, -19, 36] },
    hips: [2, -16, 6], chest: [5, -32, -6], head: [4, 0, 2],
    aL: [.40, -.90, .10], fL: [.04, -.54, .84], sh: [52, 6, 7],
    aR: [.44, -.86, -.30], fR: [.14, -.46, .88], hR: [.34, -.38, .86],
    then: { every: [4.6, 1.2, 2.6, 1.4], over: .63, hips: [1, -16, 5], chest: [1, -32, -3], head: [1, -3, 0] },
  },
  peace: {
    on: 'R', over: .70, boots: { R: [11, -4, 22], L: [15, 9, 16] },
    hips: [0, -5, -7], chest: [-3, 6, 4], head: [0, 5, -2],
    aL: [.26, -.96, .06], fL: [.04, -.90, .42], hL: [.02, -.96, .28],
    aR: [0.42, -0.82, -0.38], fR: [-.70, -.52, .48], hR: [-.70, -.66, .20],
    then: { every: [5.6, 1.5, 3, 1.6], over: .63, hips: [0, -3, -5], chest: [-1, 2, 3], head: [1, -8, 0] },
  },
};
