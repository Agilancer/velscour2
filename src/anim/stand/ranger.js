// An archer at rest between two shots, three quarters on: the back leg carries her, the left boot stands ahead and points where she would shoot, the breast is turned away behind the bow, the face looks along it.
export default {
  armed: {
    on: 'R', over: .68, boots: { R: [12, -7, 26], L: [15, 12, 8] },
    hips: [0, -10, -7], chest: [0, -25, 4], head: [3, -4, -2],
    aL: [.30, -.92, .24], fL: [.16, -.70, .70], hL: [.10, .58, .80],
    aR: [.36, -.93, .04], fR: [-.04, -.76, .65], hR: [-.06, -.94, .34],
    then: { every: [6, 1.5, 3.4, 1.7], over: .56, hips: [0, -8, -3], chest: [1, -22, 1], head: [3, 3, 1] },
  },
  // the bow is on her back: the same woman off her guard, weight on the left leg, the thumb of her right hand at the belt
  peace: {
    on: 'L', over: .70, boots: { L: [11, -3, 16], R: [15, 9, 24] },
    hips: [0, 6, 7], chest: [-1, -8, -4], head: [2, 4, 1],
    aL: [.22, -.97, .02], fL: [.06, -.93, .36], hL: [.02, -.97, .24],
    aR: [.44, -.88, -.16], fR: [-.42, -.40, .81], hR: [-.52, -.62, .58],
    then: { every: [6.5, 1.7, 3.6, 1.8], over: .57, hips: [0, 5, 3], chest: [0, -6, -1], head: [3, -4, 0] },
  },
};
