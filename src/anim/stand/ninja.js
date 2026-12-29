// The guard of Ninja Gaiden: side on, tall and narrow, the hilt beside his cheek in both hands, the blade level and its point at the foe, the front arm laid across under his eyes. He does not move.
export default {
  armed: {
    on: 'R', over: 0.7, boots: { R: [13, -16, 28], L: [11, 21, 6] },
    hips: [0, -22, -7], chest: [-1, -32, 4], head: [3, 0, 0],
    aR: [0.36, -0.9, 0.24], fR: [0.16, 0.42, 0.89], hR: [0.34, 0.9, -0.27],
    aL: [0.12, -0.8, 0.58], fL: [-0.8, 0.36, 0.48],
    then: { every: [6.5, 1.8, 4, 2], over: .63, hips: [0, -20, -5], chest: [-1, -30, 3], head: [3, -2, 0] },
  },
  // the sword is on his back: tall, unhurried, the weight on the left leg, both hands low and open, one of them a little ahead; the head looks where he is going next
  peace: {
    on: 'L', over: .70, boots: { L: [11, -4, 20], R: [13, 11, 10] },
    hips: [-1, 8, 5], chest: [-3, -6, -4], head: [4, 3, 1],
    aR: [.22, -.96, .16], fR: [.02, -.88, .48], hR: [-.02, -.92, .40],
    aL: [.30, -.95, -.08], fL: [.10, -.97, .22], hL: [.02, -.98, .20],
    then: { every: [7.5, 1.9, 4.2, 2.1], over: .63, hips: [-1, 6, 5], chest: [-3, -3, -3], head: [4, -9, 0] },
  },
};
