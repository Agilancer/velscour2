// An archer at rest between two shots, three quarters on: the back leg carries her, the left boot stands ahead and points where she would shoot, the breast is turned away behind the bow, the face looks along it.
export default {
  armed: {
    on: 'R', over: .68, boots: { R: [12, -7, 26], L: [15, 12, 8] },
    hips: [0, -10, -8], chest: [0, -25, 5], head: [3, -4, -2],
    aL: [0.34, -0.91, 0.24], fL: [0.26, -0.68, 0.68], hL: [0.34, 0.52, 0.78],
    aR: [.36, -.93, .04], fR: [-.04, -.76, .65], hR: [-.06, -.94, .34],
    then: { every: [6, 1.5, 3.4, 1.7], over: .63, hips: [0, -8, -5], chest: [1, -22, 3], head: [3, 3, 1] },
  },
  // the bow is on her back: the same woman off her guard, weight on the left leg, the thumb of her right hand at the belt
  peace: {
    on: 'L', over: .70, boots: { L: [11, -3, 16], R: [15, 9, 24] },
    hips: [0, 6, 7], chest: [-1, -8, -4], head: [2, 4, 1],
    aL: [.22, -.97, .02], fL: [.06, -.93, .36], hL: [.02, -.97, .24],
    aR: [.44, -.88, -.16], fR: [-.42, -.40, .81], hR: [-.52, -.62, .58],
    then: { every: [6.5, 1.7, 3.6, 1.8], over: .63, hips: [0, 5, 5], chest: [0, -6, -3], head: [3, -4, 0] },
  },
};
