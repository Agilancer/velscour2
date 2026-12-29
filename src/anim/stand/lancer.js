// A man of the phalanx: the hind leg carries him, straight, the front one is set against the door; the door hangs from the arm it is buckled to and covers him from the shoulder to the shin, turned a little aside so that breast and belt are seen;
// the lance lies level under the other arm, the elbow behind the ribs, and looks where he looks. Upright, chin level: he has stood like that for hours and can go on.
export default {
  armed: {
    on: 'R', over: .67, boots: { R: [13, -11, 25], L: [14, 14, 9] },
    hips: [0, -14, -7], chest: [0, -27, 5], head: [2, -3, -1],
    aL: [0.48, -0.87, 0.1], fL: [0.1, -0.93, 0.35], sh: [50, -3, -6],
    aR: [0.3, -0.84, -0.45], fR: [0.08, -0.28, 0.95], hR: [0.12, 0.24, 0.96],
    then: { every: [6.4, 1.6, 3.2, 1.8], over: .63, hips: [0, -12, -5], chest: [1, -24, 3], head: [2, 5, 1] },
  },
  // relieved of the watch: door on the back, and one leg may rest. The left fist is set on the hip, the other arm hangs
  peace: {
    on: 'R', over: .72, boots: { R: [11, -2, 18], L: [17, 8, 26] },
    hips: [0, 8, -7], chest: [-1, 14, 4], head: [2, -4, -2],
    aL: [0.42, -0.86, -0.3], fL: [-.50, -.44, .74], hL: [-.50, -.60, .62],
    aR: [.24, -.97, .04], fR: [.10, -.93, .34], hR: [.04, -.97, .22],
    then: { every: [7, 1.8, 3.8, 1.9], over: .63, hips: [0, 6, -5], chest: [0, 11, 3], head: [2, 6, 1] },
  },
};
