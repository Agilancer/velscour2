// A man at a bar who has all evening: the right hip carries him, the left boot is only put there; the right elbow lies at the ribs and the muzzle looks up and past you, the other gun hangs from an arm that has nothing to do. The breast is open, the head a little aslant.
export default {
  armed: {
    on: 'R', over: .68, boots: { R: [12, -7, 26], L: [18, 14, 16] },
    hips: [0, -14, -8], chest: [-2, 7, 6], head: [2, 1, -3],
    aR: [.20, -.96, -.16], fR: [.16, .16, .97], hR: [0.32, 0.62, 0.72],
    aL: [.22, -.97, .02], fL: [.10, -.90, .42], hL: [.10, -.66, .74],
    then: { every: [6.4, 1.6, 3.6, 1.8], over: .63, hips: [0, -10, -5], chest: [-1, 9, 3], head: [3, -5, 0] },
  },
  // both guns are in the belt: the other leg now, the thumb of his left hand behind the buckle, the right arm lets the glove hang
  peace: {
    on: 'L', over: .70, boots: { L: [11, -4, 22], R: [17, 11, 20] },
    hips: [0, 12, 7], chest: [-3, -5, -5], head: [2, 2, 2],
    aL: [.42, -.90, -.10], fL: [-.48, -.36, .80], hL: [-.56, -.50, .66],
    aR: [.24, -.97, .02], fR: [.08, -.93, .36], hR: [.04, -.96, .28],
    then: { every: [7, 1.7, 3.8, 1.9], over: .63, hips: [0, 9, 5], chest: [-2, -8, -3], head: [3, 6, 0] },
  },
};
