// A knife fighter who has already picked the rib: weight over the front (left) boot, the hind heel light, one shoulder behind the other, so that there is little of her to hit.
// The left blade waits low and ahead, the right one lies at her ribs behind the elbow; both points look at him and down.
export default {
  armed: {
    on: 'L', over: .72, boots: { L: [10, 11, 10], R: [12, -12, 24, 7] },
    hips: [2, -14, 6], chest: [4, -34, -4], head: [2, 0, 2],
    aL: [.26, -.90, .36], fL: [-.10, -.42, .90], hL: [-.12, -.36, .92],
    aR: [.40, -.80, -.44], fR: [-.10, -.30, .95], hR: [-.16, .20, .97],
    then: { every: [4.6, 1.2, 2.6, 1.4], over: .63, hips: [2, -18, 5], chest: [4, -37, -3], head: [2, 3, -1], fL: [-.06, -.34, .94], hL: [-.12, -.26, .95] },
  },
  // the blades are away: she leans on nothing and looks as if she did; weight on the right leg, one hand at the belt behind the pommel
  peace: {
    on: 'R', over: .70, boots: { R: [11, -4, 22], L: [14, 10, 14] },
    hips: [0, -6, -7], chest: [1, 7, 4], head: [2, -5, -2],
    aR: [.42, -.90, .10], fR: [.08, -.89, .45], hR: [-.04, -.95, .30],
    aL: [.44, -.88, -.20], fL: [-.50, -.20, .84], hL: [-.50, -.40, .77],
    then: { every: [5.6, 1.6, 3.4, 1.7], over: .63, hips: [0, -5, -5], chest: [1, 4, 3], head: [2, 6, 1] },
  },
};
