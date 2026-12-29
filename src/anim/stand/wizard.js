// A scholar who has been interrupted: he hangs his weight on the leg beside the planted staff, the book lies open on his left hand before the pit of the stomach, elbow at the ribs, where a man really reads; the eyes have just come up from the page.
export default {
  armed: {
    on: 'R', over: .68, boots: { R: [11, -5, 24], L: [15, 13, 12] },
    hips: [0, -10, -7], chest: [4, 6, 5], head: [6, -4, -2],
    aL: [.20, -.97, .16], fL: [-.44, -.02, .90], hL: [-.22, .16, .96],
    aR: [0.46, -0.88, 0.1], fR: [0.8, -0.1, 0.59], hR: [-0.08, 0.99, 0.04],
    then: { every: [6.5, 1.8, 3.8, 1.9], over: .63, hips: [0, -7, -5], chest: [6, 9, 3], head: [13, 4, 1] },
  },
  // staff and book are on his back: an old man on his way through a library, the hands before the belt, one in the other
  peace: {
    on: 'L', over: .68, boots: { L: [11, -4, 20], R: [14, 9, 20] },
    hips: [0, 7, 5], chest: [3, -7, -4], head: [4, 3, 1],
    aL: [.26, -.95, .14], fL: [-.52, -.22, .82], hL: [-.72, -.30, .62],
    aR: [.28, -.95, .12], fR: [-.46, -.34, .82], hR: [-.62, -.44, .64],
    then: { every: [7, 1.9, 4, 1.9], over: .63, hips: [0, 4, 5], chest: [4, -3, -3], head: [6, -5, 0] },
  },
};
