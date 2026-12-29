// A brewer at the end of a long day: all of him has slid down on to the right leg, the pelvis under the belly and the belly over the boot; the jar rides on the left hip against the ribs, as one carries a child or a small barrel, and the mace is only let hang.
export default {
  armed: {
    on: 'R', over: .72, sit: [-1, 4], boots: { R: [11, -5, 24], L: [16, 10, 21] },
    hips: [-10, -6, -8], spine: [-3, -10, 1], chest: [9, -20, 8], head: [4, 2, -4],
    aL: [0.34, -0.9, -0.22], fL: [0.22, -0.34, 0.91], hL: [0, .3, .95],
    aR: [0.34, -0.93, 0.06], fR: [0.18, -0.95, 0.24], hR: [.12, -.93, .34],
    then: { every: [6.4, 1.9, 3.0, 2.1], over: .63, hips: [-5, -4, -5], spine: [-2, -7, 0], chest: [7, -15, 3], head: [5, 9, 2] },
  },
  peace: {
    on: 'L', over: .72, sit: [0, 3], boots: { L: [11, -4, 22], R: [16, 8, 26] },
    hips: [-8, 5, 8], spine: [-4, 7, 2], chest: [5, 12, -5], head: [2, -3, 3],
    aL: [.30, -.94, -.16], fL: [-.30, -.50, .81], hL: [-.60, -.50, .62],
    aR: [.24, -.97, .06], fR: [.04, -.96, .28], hR: [0, -.97, .24],
    then: { every: [7, 2, 3.4, 2], over: .63, hips: [-6, 4, 5], chest: [6, 9, -3], head: [4, 6, -2] },
  },
};
