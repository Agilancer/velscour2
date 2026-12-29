// A master before his orchestra, one leg at ease: the shoulder of the hand that leads comes forward and the orb hangs over its palm at the height of his heart; the wand waits low beside him, its star at the floor before the foe.
export default {
  armed: {
    on: 'R', over: .70, boots: { R: [11, -6, 20], L: [15, 15, 20] },
    hips: [-1, 5, -8], chest: [-3, -17, 7], head: [-1, 3, -2],
    aL: [.30, -.95, .06], fL: [.26, -.10, .96], hL: [.20, .26, .94],
    aR: [.34, -.93, -.12], fR: [.24, -.76, .60], hR: [.22, -.34, .91],
    then: { every: [5.6, 1.6, 3.6, 1.8], over: .63, hips: [-1, 3, -5], chest: [-2, -13, 4], head: [0, -5, 1] },
  },
  // wand and orb are put away: one hand on the hip, as one stands before pictures one could have painted better
  peace: {
    on: 'L', over: .70, boots: { L: [11, -4, 18], R: [15, 12, 22] },
    hips: [-1, -4, 7], chest: [-3, 12, -6], head: [-2, -4, 2],
    aL: [.30, -.93, -.20], fL: [-.60, -.60, .53], hL: [-.70, -.50, .50],
    aR: [.26, -.96, .06], fR: [.02, -.94, .34], hR: [-.02, -.97, .24],
    then: { every: [6.2, 1.7, 3.4, 1.8], over: .63, hips: [-1, -2, 5], chest: [-2, 9, -3], head: [-1, 5, 0] },
  },
};
