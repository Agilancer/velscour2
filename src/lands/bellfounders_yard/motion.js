// How the people of the Bellfounder's Yard go, strike and fall, in the words of anim/vale.js; what only one of them does has keys of its own (own_foes.js explains them). The channels are explained in rig.js and beast.js.
const go = (idle, walk, run, o = {}) => ({ idle, walk: { f: walk }, run: { f: run }, ...o }), G = (walk, runAt, o = {}) => ({ walk, runAt, stride: 1.5, runStride: 2.6, armSwing: .3, lean: 6, runLean: 14, lift: .12, runLift: .28, weave: .04, ...o });
export const YARD_WHO = {
  slag_man: [G(1.15, 6, { limp: .24, bob: 1.3, sway: .8 }), go('great/idle2', 'plain/walkingb', 'great/run', { limp: .10, rest: .5, add: { spine: [3, 0, 5], chest: [7, 0, 7], neck: [0, 0, -6], head: [-3, 0, -7] } }), { atk: 'heave+~hammer@.62', atk2: 'swing+sweep@.7' }],
};
export const YARD_DIE = {};
/** How heavy, and what they are made of (brood.js). */
export const YARD_IS = { slag_man: { w: 1, feel: 'heavy', steel: 1 } };
export const YARD_FALLS = { slag_man: 'B2 B,F5 F,S2' };
/** What only one of them does: how it takes a blow, how it comes up, how its breath goes, and the one deed that has its name on it. */
export const YARD_OWN = {
  slag_man: { fist: { R: { way: 'fist' } }, hurts: ['load', { s: 1, k: 1.15 }], rise: ['heave', { s: 1, dur: 1.9 }], beat: [['chest', [3, 0, 3], .05], ['hips', [0, 0, 3], 0]], clips: {
    // the ladle goes up over the shoulder and he sits down under it; then he gives it away, low, as far as it will go
    pour: { dur: 1.75, own: true, ev: [[.80, 'whoosh'], [.98, 'hit']], keys: [
      [.34, { root: [.03, -.05, -.08], hips: [0, -12, 0], spine: [-5, -12, -2], chest: [-8, -16, -5], eyes: [4, 4, 0], aR: [.60, .05, .60], fR: [.10, .62, .74], hR: [.10, .95, .10], aL: [.86, -.10, .45], fL: [.40, .10, .90], hL: [.2, .1, .95], kR: [.05, 0, -.14] }],
      [.80, { root: [.05, -.12, -.15], hips: [0, -18, -2], spine: [-7, -16, -3], chest: [-12, -22, -7], eyes: [7, 6, 0], aR: [.66, .22, .42], fR: [.12, .80, .55], hR: [.18, .86, -.46], aL: [.80, .05, .58], fL: [.30, .24, .92], hL: [.1, .25, .95], kR: [.07, 0, -.18] }],
      [.98, { root: [-.02, -.13, .12], hips: [6, 12, 0], spine: [12, 12, 2], chest: [22, 16, 5], eyes: [12, 0, 0], aR: [.30, -.62, .72], fR: [.02, -.90, .42], hR: [.02, -.22, .97], aL: [.92, -.10, -.35], fL: [.80, -.42, .30], hL: [.6, -.7, .3], kL: [.02, 0, .12] }, 'i'],
      [1.18, { root: [-.03, -.17, .16], hips: [8, 16, 0], spine: [15, 15, 2], chest: [27, 20, 6], eyes: [16, 0, 0], aR: [.34, -.66, .66], fR: [.04, -.95, .28], hR: [-.12, -.48, .87], aL: [.94, -.02, -.34], fL: [.84, -.36, .28], hL: [.6, -.7, .3] }, 'o'],
      [1.45, { root: [0, -.09, .06], hips: [3, 4, 0], spine: [6, 4, 0], chest: [12, 6, 2], eyes: [5, 0, 0], aR: [.44, -.62, .60], fR: [.10, -.55, .82], hR: [.06, .20, .97] }]] } } },
};
export const YARD_BEASTS = {};
