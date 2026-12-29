// So old that the crook is her third leg: she stands upright and has let a good part of herself go over on to it, both legs still under her; the lantern only hangs, and the head is put aside like a crow's that has seen something move.
export default {
  armed: {
    on: 'R', over: .68, sit: [-1, 0], boots: { R: [10, -4, 20], L: [15, 11, 17] },
    hips: [2, -8, -6], spine: [6, -14, 3], chest: [7, -20, 8], neck: [2, -4, 5], head: [-5, 6, 7],
    aR: [.32, -.94, .12], fR: [.60, -.14, .79], hR: [.10, .99, .04],
    aL: [.20, -.97, .10], fL: [.10, -.97, .22], hL: [0, -1, .06],
    then: { every: [4.8, 1.3, 3.6, 1.5], over: .63, hips: [2, -6, -5], chest: [8, -15, 4], neck: [2, 0, -3], head: [-4, 11, -7] },
  },
  peace: {
    on: 'L', over: .68, boots: { L: [10, -3, 18], R: [14, 9, 22] },
    hips: [2, 6, 6], spine: [6, 7, 1], chest: [9, 8, -5], neck: [13, 0, -6], head: [6, -8, -12],          // chest 9, not 14: the crook on her back follows the chest, and at 14 its foot hung a forearm's length behind her heels
    aL: [.24, -.97, -.04], fL: [-.52, -.58, .62], hL: [-.62, -.55, .56],          // both hands folded low on the skirt: the forearms slant down from elbows beside her, they do not stand out level before the belly (round 4)
    aR: [.26, -.96, -.04], fR: [-.60, -.56, .57], hR: [-.70, -.55, .45],
    then: { every: [5.2, 1.4, 3.8, 1.5], over: .63, hips: [2, 4, 5], chest: [9, 5, -3], neck: [12, 4, 4], head: [7, 10, 9] },
  },
};
