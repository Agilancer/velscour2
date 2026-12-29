// So old that the crook is her third leg: she stands upright and has let a good part of herself go over on to it, both legs still under her; the lantern only hangs, and the head is put aside like a crow's that has seen something move.
export default {
  armed: {
    on: 'R', over: .68, sit: [-1, 0], boots: { R: [10, -4, 20], L: [15, 11, 17] },
    hips: [2, -8, -6], spine: [6, -14, 3], chest: [7, -20, 8], neck: [7, -6, 9], head: [1, 8, 12],
    aR: [0.46, -0.88, 0.1], fR: [0.8, -0.1, 0.59], hR: [-.10, .99, .04],
    aL: [.20, -.97, .10], fL: [.10, -.97, .22], hL: [0, -1, .06],
    then: { every: [4.8, 1.3, 3.6, 1.5], over: .63, hips: [2, -6, -5], chest: [8, -15, 4], neck: [7, 0, -4], head: [2, 14, -10] },
  },
  peace: {
    on: 'L', over: .68, boots: { L: [10, -3, 18], R: [14, 9, 22] },
    hips: [2, 6, 6], spine: [8, 7, 1], chest: [14, 8, -5], neck: [14, 0, -6], head: [6, -8, -12],
    aL: [.24, -.95, .18], fL: [-0.62, -0.34, 0.7], hL: [-0.86, -0.3, 0.4],
    aR: [.26, -.95, .14], fR: [-0.7, -0.36, 0.62], hR: [-0.86, -0.36, 0.36],
    then: { every: [5.2, 1.4, 3.8, 1.5], over: .63, hips: [2, 4, 5], chest: [14, 5, -3], neck: [13, 4, 4], head: [7, 10, 9] },
  },
};
