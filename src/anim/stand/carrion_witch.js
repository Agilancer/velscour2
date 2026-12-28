// So old that the crook is her third leg: she stands upright and has let a good part of herself go over on to it, both legs still under her; the lantern only hangs, and the head is put aside like a crow's that has seen something move.
export default {
  armed: {
    on: 'R', over: .68, sit: [-1, 0], boots: { R: [10, -4, 20], L: [15, 11, 17] },
    hips: [2, -8, -6], spine: [6, -14, 3], chest: [10, -20, 8], neck: [11, -6, 13], head: [5, 8, 20],
    aR: [.34, -.90, .26], fR: [.36, -.12, .92], hR: [-.10, .99, .04],
    aL: [.20, -.97, .10], fL: [.10, -.97, .22], hL: [0, -1, .06],
    then: { every: [4.8, 1.3, 3.6, 1.5], over: .56, hips: [2, -6, -2], chest: [12, -15, 4], neck: [12, 0, -5], head: [7, 14, -14] },
  },
  peace: {
    on: 'L', over: .68, boots: { L: [10, -3, 18], R: [14, 9, 22] },
    hips: [2, 6, 6], spine: [8, 7, 1], chest: [14, 8, -5], neck: [14, 0, -6], head: [6, -8, -12],
    aL: [.24, -.95, .18], fL: [-.44, -.10, .89], hL: [-.60, -.20, .77],
    aR: [.26, -.95, .14], fR: [-.50, -.06, .86], hR: [-.66, -.30, .68],
    then: { every: [5.2, 1.4, 3.8, 1.5], over: .57, hips: [2, 4, 2], chest: [14, 5, -1], neck: [13, 4, 4], head: [7, 10, 9] },
  },
};
