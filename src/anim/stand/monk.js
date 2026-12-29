// The one who leans to neither side: both boots under both hips, the crown pulled up by a thread. His right hand holds the staff as a wall holds a beam, straight up out of the floor; the book lies along the left forearm, its edge in the crook of his elbow, as it is carried round a temple.
export default {
  armed: {
    on: 'R', over: .5, boots: { R: [15, 0, 20], L: [15, 0, 20] },
    hips: [0, 0, 0], chest: [-2, 0, 0], head: [2, 0, 0],
    aL: [.22, -.97, -.06], fL: [-.62, .04, .78], hL: [-.50, .86, .10],
    aR: [0.46, -0.88, 0.1], fR: [0.82, -0.06, 0.56], hR: [-0.08, 0.99, 0.02],
    then: { every: [8, 2, 5, 2], over: .5, chest: [-3, 0, 0], head: [6, 0, 0] },
  },
  peace: {
    on: 'L', over: .5, boots: { L: [13, 0, 16], R: [13, 0, 16] },
    hips: [0, 0, 0], chest: [-2, 0, 0], head: [3, 0, 0],
    aL: [.24, -.96, .14], fL: [-.72, .10, .68], hL: [-.50, .80, .34],
    aR: [.24, -.96, .14], fR: [-.72, .10, .68], hR: [-.50, .80, .34],
    then: { every: [8, 2, 5, 2], over: .5, chest: [-3, 0, 0], head: [7, 0, 0] },
  },
};
