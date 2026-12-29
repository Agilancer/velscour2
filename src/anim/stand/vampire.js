// Figura serpentinata: hips, breast and face each look somewhere else, and none of it is an effort. The left leg behind carries him, the right one is shown; the cup is poised before the breastbone where guests can see it, the rapier is kept low behind the hip where they cannot.
export default {
  armed: {
    on: 'L', over: .70, boots: { L: [12, -8, 28], R: [13, 12, 6] },
    hips: [0, 15, 8], chest: [-3, -13, -6], head: [1, 4, 3],
    aL: [0.32, -0.91, 0.24], fL: [-0.12, -0.12, 0.98], hL: [0, 1, 0],
    aR: [.34, -.93, -.14], fR: [.26, -.96, -.02], hR: [0.6, -0.62, -0.5],
    then: { every: [7.5, 2.0, 4.0, 2.2], over: .63, hips: [0, 11, 5], chest: [-2, -9, -3], head: [2, -4, 1] },
  },
  // nothing in his hands: the weight on the other leg, one arm folded behind the back as at court, the other hand before the waistcoat
  peace: {
    on: 'R', over: .70, boots: { R: [10, -6, 24], L: [12, 11, 10] },
    hips: [0, -13, -7], chest: [-3, 9, 5], head: [1, -2, -2],
    aR: [.30, -.95, -.04], fR: [-.84, -.12, .52], hR: [-.94, .08, .33],          // the hand lies ON the waistcoat: before, the forearm stood level and forward and the glove hung in the air a hand's breadth before it (round 4)
    aL: [.28, -.95, -.14], fL: [.06, -.97, .22], hL: [.02, -.97, .22],
    then: { every: [8, 2.0, 4.2, 2.2], over: .63, hips: [0, -10, -5], chest: [-2, 5, 3], head: [2, 5, 0] },
  },
};
