// The guard of Ninja Gaiden: side on, tall and narrow, the hilt beside his cheek in both hands, the blade level and its point at the foe, the front arm laid across under his eyes. He does not move.
export default {
  armed: {
    on: 'R', over: .64, boots: { R: [13, -16, 28], L: [11, 21, 6] },
    hips: [0, -22, -5], chest: [-1, -32, 3], head: [3, 0, 0],
    aR: [.60, -.46, .66], fR: [-.30, .78, .55], hR: [-.10, -.05, .99],
    aL: [.10, -.40, .90], fL: [-.72, .52, -.40],
    then: { every: [6.5, 1.8, 4, 2], over: .56, hips: [0, -20, -2], chest: [-1, -30, 1], head: [3, -2, 0] },
  },
  // the sword is on his back: tall, unhurried, the weight on the left leg, both hands low and open, one of them a little ahead; the head looks where he is going next
  peace: {
    on: 'L', over: .70, boots: { L: [11, -4, 20], R: [13, 11, 10] },
    hips: [-1, 8, 5], chest: [-3, -6, -4], head: [4, 3, 1],
    aR: [.22, -.96, .16], fR: [.02, -.88, .48], hR: [-.02, -.92, .40],
    aL: [.30, -.95, -.08], fL: [.10, -.97, .22], hL: [.02, -.98, .20],
    then: { every: [7.5, 1.9, 4.2, 2.1], over: .58, hips: [-1, 6, 2], chest: [-3, -3, -1], head: [4, -9, 0] },
  },
};
