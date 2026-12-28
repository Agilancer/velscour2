// What hands do in Bellmourn and nowhere else: pull a rope, cover both ears, look at one's own shoes. Laid beside what townspeople can do already (live/folk.js), under names of its own.
import { POSES } from '../../live/folk.js';
const BOTH = (a, f) => ({ aL: a, aR: a, fL: f, fR: f }), SIT = { root: [0, -.47, -.10], kL: [.04, 0, .42], kR: [.05, 0, .40], hips: [-4, 0, 0] };
const UP = { chest: [-5, 0, 0], spine: [-3, 0, 0], head: [-14, 0, 0], root: [0, .015, .02], aL: [.12, .66, .74], fL: [-.22, .88, .42], aR: [.10, .52, .84], fR: [-.24, .82, .52], kL: [.03, 0, .03], kR: [.03, 0, -.02] };
const DOWN = { chest: [24, 0, 0], spine: [10, 0, 0], head: [6, 0, 0], root: [0, -.15, .0], aL: [.14, -.62, .76], fL: [-.30, .02, .95], aR: [.12, -.80, .58], fR: [-.30, -.22, .92], kL: [.05, 0, .14], kR: [.05, 0, -.08] };
const EARS = { chest: [12, 0, 0], head: [14, 0, 0], root: [0, -.03, 0], ...BOTH([.80, -.06, .58], [-.62, .78, -.04]) }, SHOES = { chest: [12, 0, 0], spine: [4, 0, 0], head: [36, 0, 0], root: [0, -.01, 0], ...BOTH([.10, -.99, .06], [-.10, -.96, .22]) };
const ears = (o = {}) => ({ dur: 2.1, fade: .16, keys: [[0, { ...EARS, ...o }], [.5, { ...EARS, chest: [16, 0, 0], head: [18, 0, 0], ...o }], [1.8, { ...EARS, ...o }], [2.1, { ...EARS, ...o }]] }), shoes = (o = {}) => ({ dur: 3.4, fade: .35, hold: true, keys: [[0, { ...SHOES, ...o }], [1.7, { ...SHOES, head: [38, 4, 0], ...o }], [3.4, { ...SHOES, ...o }]] });
Object.assign(POSES, {
  // one stroke: it hangs on the rope, goes down with it, and is taken up again until the heels leave the board. Held there till the next
  bellm_ring: { dur: 1.75, hold: true, fade: .16, keys: [[0, UP], [.36, DOWN, 'i'], [.56, { ...DOWN, chest: [26, 0, 0] }], [1.18, { ...UP, root: [0, .05, .03] }, 's'], [1.75, UP]] },
  bellm_ears: ears(), 'sit:bellm_ears': { ...ears(SIT), full: true },
  bellm_shoes: shoes(), 'sit:bellm_shoes': { ...shoes(SIT), full: true },
  // whoever still hears it, and whoever is dead, looks up
  bellm_up: { dur: 3.4, fade: .5, hold: true, keys: [[0, { chest: [-8, 0, 0], head: [-26, 0, 0], ...BOTH([.16, -.96, .14], [-.05, -.92, .36]) }], [3.4, { chest: [-9, 0, 0], head: [-28, 6, 0] }]] },
  // two on one rope: they have the breath to themselves
  bellm_two: { dur: 3.4, fade: .3, hold: true, keys: [[0, { chest: [4, 0, 0], head: [2, 0, 0], ...BOTH([.12, .10, .98], [-.20, .72, .66]) }], [1.7, { chest: [6, 0, 0], head: [6, 0, 4], ...BOTH([.12, .06, .98], [-.20, .70, .68]) }], [3.4, { chest: [4, 0, 0], head: [2, 0, 0], ...BOTH([.12, .10, .98], [-.20, .72, .66]) }]] },
});
