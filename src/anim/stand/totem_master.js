// An old priest and a tree that carries a third of him: he stands straight, the hip pushed out towards the planted pole, and the shoulder over it has given in; the idol sits on his open palm before the heart and looks at you first.
export default {
  armed: {
    on: 'R', over: .64, sit: [-3, 1], boots: { R: [12, -3, 22], L: [15, 11, 12] },
    hips: [0, -7, -7], chest: [1, 9, 7], head: [4, -2, 3],
    aR: [.30, -.93, .20], fR: [.18, -.72, .67], hR: [.03, .99, -.09],
    aL: [.20, -.97, -.06], fL: [-.12, .02, .99], hL: [.0, .20, .98],
    then: { every: [6.5, 1.8, 3.8, 2], over: .56, hips: [0, -4, -3], chest: [2, 6, 4], head: [6, 6, 0] },
  },
  // the pole is on his back: one hand on the knot of the belt, weight on the other leg, a man who waits for the ancestors to finish talking
  peace: {
    on: 'L', over: .66, boots: { L: [11, -4, 18], R: [15, 7, 26] },
    hips: [0, 6, 6], chest: [2, -7, -4], head: [5, 4, 2],
    aL: [.30, -.95, .06], fL: [-.50, -.34, .80], hL: [-.72, -.46, .52],
    aR: [.22, -.97, .02], fR: [.06, -.96, .26], hR: [.02, -.97, .22],
    then: { every: [6.8, 1.8, 4, 2], over: .56, hips: [0, 4, 3], chest: [2, -4, -1], head: [7, -5, 0] },
  },
};
