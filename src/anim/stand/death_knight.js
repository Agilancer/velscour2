// A dead man of two hundredweight and a sword as long as he is. The iron does not hang from his arms, it lies: on the right shoulder, outside the spikes, point behind him; the right hand steadies it under the guard, the left has the end of the grip.
// All of it goes down through the left leg, which stands under him like a post; the right boot is set wide and back against the pull. He does not lean, he does not hurry, his chin is on his collar.
export default {
  armed: {
    on: 'L', over: .68, boots: { L: [13, 3, 16], R: [22, -9, 28] },
    hips: [0, -8, 7], chest: [2, -20, -5], head: [1, 1, 0],
    aR: [0.4, -0.91, 0.06], fR: [-.05, .04, .99], hR: [0.1, 0.52, -0.85],
    aL: [.30, -.90, .30], fL: [-.70, .05, .70],
    then: { every: [7.5, 2.2, 3.4, 2.4], over: .63, hips: [0, -7, 5], chest: [3, -17, -3], head: [2, 8, 1] },
  },
  // the slab is on his back: nothing holds the arms up any more. They hang from him like tools from a wall, fists half open, one a little ahead of the other; the head sinks
  peace: {
    on: 'L', over: 0.7, boots: { L: [15, -3, 20], R: [21, 6, 22] },
    hips: [0, 3, 6.5], chest: [5, -9, -5], head: [12, -2, -2],
    aL: [.36, -.93, -.04], fL: [.18, -.92, .34], hL: [.06, -.96, .26],
    aR: [.30, -.95, .10], fR: [.02, -.88, .47], hR: [-.06, -.93, .36], fingL: [0, 0, -30], tipL: [0, 0, -36], fingR: [0, 0, 34], tipR: [0, 0, 40],
    then: { every: [8, 2.4, 4, 2.4], over: .63, hips: [0, 2, 5], chest: [6, -6, -3], head: [11, 7, 1] },
  },
};
