// A hunter who has seen something move: the left leg carries him, the right boot is already ahead, the shoulders are turned a quarter away for the throw. One boomerang lies back over his right shoulder, where every throw begins, the elbow at his ribs; the other hangs low before the left knee.
export default {
  armed: {
    on: 'L', over: .70, boots: { L: [10, -5, 18], R: [18, 11, 20] },
    hips: [0, 4, 7], chest: [-1, -22, -5], head: [2, -1, 2],
    aL: [0.32, -0.93, 0.16], fL: [0.32, -0.7, 0.64], hL: [0.62, -0.64, 0.46],
    aR: [.30, -.94, .16], fR: [.10, .88, .46], hR: [.32, .08, -.94],
    then: { every: [5, 1.3, 2.8, 1.5], over: .63, hips: [0, 2, 5], chest: [0, -26, -3], head: [2, -6, 0], fR: [.12, .86, .50], hR: [.36, .16, -.92] },
  },
  // both on his back: the same man waiting for a trail to dry, weight on the right leg, one hand at the belt
  peace: {
    on: 'R', over: .72, boots: { R: [11, -3, 18], L: [17, 9, 26] },
    hips: [0, -6, -7], chest: [-2, 6, 5], head: [2, 2, -2],
    aR: [.24, -.97, .04], fR: [.10, -.90, .42], hR: [.04, -.95, .30],
    aL: [.46, -.87, -.18], fL: [-.44, -.36, .82], hL: [-.52, -.60, .60],
    then: { every: [6, 1.6, 3.3, 1.7], over: .63, hips: [0, -5, -5], chest: [-1, 4, 3], head: [3, 8, 0] },
  },
};
