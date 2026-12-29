// A minstrel before the first note: he hangs in his right hip, the left boot turned out to the listeners, the breast open to them, the lute across it from the hip to the shoulder, fingers waiting over the strings, and his head a little to one side as if he had heard his own name.
export default {
  armed: {
    on: 'R', over: .74, boots: { R: [9, -5, 16], L: [21, 9, 30] },
    hips: [0, -8, -9], chest: [-4, 10, 6], head: [2, 4, -5],
    aL: [0.34, -0.9, 0.28], fL: [-.30, .55, .78], aR: [.40, -.82, .40], fR: [-.60, -.12, .79],
    then: { every: [4.4, 1.3, 2.6, 1.4], over: .63, hips: [0, -4, -5], chest: [-3, 6, 3], head: [3, -6, 3] },
  },
  // the lute on his back: thumb in the belt, the other hand free to talk with
  peace: {
    on: 'L', over: .73, boots: { L: [10, -4, 20], R: [19, 8, 30] },
    hips: [0, 8, 8], chest: [-3, -6, -5], head: [1, -2, 4],
    aL: [.46, -.86, -.20], fL: [-.40, -.42, .82], hL: [-.50, -.62, .60],
    aR: [.30, -.93, .20], fR: [0.1, -0.88, 0.46], hR: [0.02, -0.94, 0.34],
    then: { every: [5.2, 1.4, 3, 1.5], over: .63, hips: [0, 6, 5], chest: [-2, -3, -3], head: [2, 6, 0], fR: [.10, -.62, .78], hR: [.10, -.50, .86] },
  },
};
