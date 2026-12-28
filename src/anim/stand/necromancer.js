// A tall cold man who is listening: the right leg carries him like a post, the skull lies on his left palm over the heart with its brow under his jaw, his ear a little towards it, his eyes on the foe; the wand hangs from a straight arm along the coat and is not needed yet.
export default {
  armed: {
    on: 'R', over: .70, boots: { R: [11, -5, 24], L: [15, 9, 10] },
    hips: [0, 8, -6], chest: [6, -12, 5], neck: [12, -2, 5], head: [9, 3, 3],
    aL: [.26, -.96, -.08], fL: [-.42, .34, .84], hL: [-.10, .98, .16],
    aR: [.27, -.96, .02], fR: [.20, -.86, .47], hR: [.20, -.70, .69],
    then: { every: [7, 1.9, 4.2, 2], over: .57, hips: [0, 6, -3], chest: [2, -9, 2], neck: [6, 4, 0], head: [6, 9, -1] },
  },
  // the weapons are away: his right hand holds the coat shut over the breastbone, the left hangs down long and forgotten; a man at the side of a grave who has time
  peace: {
    on: 'L', over: .68, boots: { L: [11, -2, 20], R: [14, 7, 14] },
    hips: [0, -6, 6], chest: [5, 9, -4], neck: [11, 5, -2], head: [9, 1, -2],
    aL: [.17, -.98, .02], fL: [.06, -.96, .26], hL: [.02, -.98, .20],
    aR: [.24, -.96, .10], fR: [-.74, .44, .50], hR: [-.84, .46, .28],
    then: { every: [7.5, 2, 4.4, 2.1], over: .56, hips: [0, -5, 3], chest: [4, 7, -1], neck: [10, 0, 0], head: [8, -5, 1] },
  },
};
