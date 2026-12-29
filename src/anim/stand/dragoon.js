// A lancer of the air who has come down for a moment: tall on the right leg behind him, the left boot light and ahead, the chest open. The spear lies across him from the right hip to over the left shoulder, both fists on it, the point towards the foe; from here he can thrust, spin it or be gone upwards.
export default {
  armed: {
    on: 'R', over: .67, boots: { R: [12, -9, 27], L: [15, 13, 10] },
    hips: [0, -12, -7], chest: [-2, -27, 4], head: [1, -4, -1],
    aR: [.42, -.90, -.10], fR: [.10, -.40, .91], hR: [-0.84, 0.5, 0.22],
    aL: [.30, -.80, .52], fL: [-.55, .28, .79], hL: [-.60, .20, .78],
    then: { every: [5.5, 1.3, 2.8, 1.5], over: .63, hips: [1, -14, -5], chest: [0, -24, 3], head: [2, 6, 1], hR: [-0.83, 0.52, 0.22] },
  },
  peace: {
    on: 'L', over: .69, boots: { L: [12, -4, 18], R: [15, 9, 26] },
    hips: [0, 8, 6], chest: [-2, -6, -4], head: [1, 7, 1],
    aL: [.44, -.89, -.12], fL: [.16, -.94, .30], hL: [.06, -.98, .18],
    aR: [.44, -.89, -.12], fR: [-.50, -.24, .83], hR: [-.60, -.40, .69],
    then: { every: [7, 1.7, 3.2, 1.8], over: .63, hips: [0, 5, 5], chest: [0, -3, -3], head: [2, -8, 0] },
  },
};
