// A sentry of the church in full plate who has stood here since the bell and will stand till the next one: the right leg is a pillar, the mace lies back over the shoulder on that side, the board stands before his left and leaves the breast open. Nothing in him hurries.
export default {
  armed: {
    on: 'R', over: .74, boots: { R: [12, -8, 24], L: [16, 13, 12] },
    hips: [0, -4, -8], chest: [-3, -18, 4], head: [2, -2, -1],
    aL: [.34, -.93, .10], fL: [-.12, -.62, .78], sh: [36, 8, -5],
    aR: [.32, -.94, .10], fR: [.12, .50, .86], hR: [.22, .62, -.75],
    then: { every: [7, 1.9, 3.8, 2.1], over: .63, hips: [0, -2, -5], chest: [0, -14, 3], head: [3, 6, 0] },
  },
  peace: {
    on: 'L', over: .68, boots: { L: [12, -6, 20], R: [15, 11, 20] },
    hips: [0, 6, 6], chest: [-2, -6, -3], head: [3, -4, 1],
    aL: [.34, -.93, -.14], fL: [.18, -.97, .06], hL: [.14, -.98, .06],          // the left arm hangs, a hand's breadth out and behind the mace, which hangs down the front of the thigh. Tried and thrown out the same day: the thumb behind the baldric (round 5 asked for it): the forearm stood level before the belly and held nothing
    aR: [.24, -.97, .04], fR: [.04, -.90, .44], hR: [.02, -.94, .34],
    then: { every: [7.4, 2, 4, 2.1], over: .63, hips: [0, 4, 5], chest: [-1, -2, -3], head: [3, 6, 0] },
  },
};
