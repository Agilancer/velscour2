// The people of a town: what their hands do, where they walk, whom they stop for and what they say about it. Herrington Hollow's are in data/hollow.js and world/town.js; every other town brings its own
// with its plan (`A.town`: trades, folk, beasts, chats, know, beside where they all stand; lands/quicktown.js).
// Also the visit itself: a hero left alone does his errands here, says so in one line each, and goes through the portal.
// The dozen nearest move at full rate; the rest every second or third frame; whoever cannot be seen is not drawn. Nobody here can be hurt.
import * as THREE from 'three';
import { TAU, lerp, sstep } from '../core/math.js';
import { ASSETS, Body, load } from '../game/body.js';
import { FOLK as PLAIN, PLAIN as WAYS } from '../anim/folk.js';
import { CREATURES } from '../anim/creatures.js';
import { need, setsOf } from '../anim/motion.js';
import { subset } from '../core/outfit.js';
import { modelMaterial, surface } from '../render/surface.js';
import { T, M } from '../render/fx.js';
import { FOES } from '../data/foes.js';
import { PLACES, fallen, onward } from '../data/places.js';
import { CLASSES } from '../data/classes.js';
import { goldOf } from '../data/scale.js';
import { FOLK, TRADES, BEASTS, CHATS, KNOW } from '../data/hollow.js';
import { KEEPERS } from '../world/town.js';
import { errands, arrived } from '../game/trade.js';
import { bound } from '../game/auto.js';
import { BOOK } from '../quest/books.js';
import { offers, all } from '../quest/ledger.js';
import { SMITH } from '../anim/smithrig.js';
import { LIFT } from '../render/lift.js';
import { manner, FOLK_LINES, HANDS } from '../anim/lines/folk.js';
import { manners, gesture, moodOf, recordOf, FACE } from '../anim/manners.js';
import { K, NEW_SMITH } from '../data/smithy.js';
import { Smithy } from './smithy.js';

const D = Math.PI / 180, rnd = (a, b) => a + (b - a) * Math.random(), pick = (l) => l[(Math.random() * l.length) | 0], clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), hyp = Math.hypot;
// ------------------------------------------------------------------------------------------- what hands do
/** A round of two or three poses that comes back to where it began. */
const loop = (dur, a, b, c, o = {}) => { const all = {}; for (const p of [a, b, c]) for (const k in p || {}) all[k] ??= p[k]; const full = (p) => ({ ...all, ...p }), n = c ? 3 : 2; return { dur, loop: true, fade: .35, ...o, keys: [[0, full(a)], [dur / n, full(b)], ...(c ? [[dur * 2 / 3, full(c)]] : []), [dur, full(a)]] }; };
const STAY = 4.6;      // seconds with one keeper in a town on the road
const BOTH = (a, f) => ({ aL: a, aR: a, fL: f, fR: f });
const ACT = {
  polish: loop(1.3, { chest: [12, 0, 0], head: [12, 4, 0], aL: [.20, -.78, .58], fL: [-.62, .10, .78], aR: [.26, -.72, .60], fR: [-.70, .16, .70] }, { chest: [13, -7, 0], aR: [.36, -.70, .56], fR: [-.10, .10, .98] }),
  fit: loop(2.6, { chest: [10, 4, 0], head: [4, 0, 0], ...BOTH([.26, -.36, .88], [-.24, .22, .94]) }, { chest: [14, -8, 0], aR: [.36, -.16, .90], fR: [-.20, .44, .86], aL: [.22, -.62, .72], fL: [-.20, -.10, .97] }, { chest: [18, 8, 0], aL: [.36, -.20, .90], fL: [-.24, .34, .90], aR: [.22, -.70, .64], fR: [-.16, -.22, .96] }),
  weave: loop(3.4, { chest: [8, 0, 0], head: [10, 0, 0], aL: [.42, -.44, .78], fL: [-.16, .34, .92], aR: [.30, -.60, .72], fR: [-.40, -.04, .90] }, { chest: [6, 8, 0], aL: [.20, -.60, .76], fL: [-.50, .10, .86], aR: [.46, -.28, .82], fR: [.10, .50, .84] }, { chest: [9, -8, 0], aL: [.52, -.24, .80], fL: [.14, .54, .82], aR: [.24, -.56, .78], fR: [-.46, .24, .86] }),
  stir: loop(2.4, { chest: [20, -10, 0], head: [12, 6, 0], ...BOTH([.16, -.66, .72], [-.34, -.18, .92]), root: [-.03, -.05, .02] }, { chest: [26, 0, 0], root: [0, -.07, .07], ...BOTH([.14, -.52, .84], [-.30, -.22, .92]) }, { chest: [20, 12, 0], root: [.04, -.05, .02] }),
  peer: loop(4.2, { chest: [2, 0, 0], head: [2, -8, 8], aR: [.42, -.20, .88], fR: [-.62, .76, .16], aL: [.18, -.86, .46], fL: [-.56, .30, .76] }, { head: [-4, -12, 10], aR: [.46, -.10, .88], fR: [-.58, .80, .10] }, { chest: [8, 4, 0], head: [16, 0, 0], aR: [.28, -.62, .72], fR: [-.42, .40, .80] }),
  toss: loop(1.5, { chest: [2, -4, 0], head: [-4, 0, 0], aR: [.28, -.84, .44], fR: [.02, -.08, .99], aL: [.52, -.76, -.30], fL: [-.70, -.50, .50] }, { head: [-14, -4, 0], aR: [.30, -.74, .60], fR: [.04, .62, .78] }, { head: [2, -2, 0], aR: [.28, -.86, .42], fR: [.02, .06, .99] }),
  count: loop(1.8, { chest: [14, 0, 0], head: [20, 6, 0], aL: [.16, -.84, .50], fL: [-.46, .20, .86], aR: [.24, -.78, .58], fR: [-.66, .36, .66] }, { aR: [.26, -.74, .62], fR: [-.58, .06, .82], head: [22, 2, 0] }),
  point: loop(5.2, { chest: [24, 10, 0], head: [6, 4, 0], aR: [.30, -.40, .86], fR: [-.10, -.44, .88], hR: [-.08, -.50, .86], fingR: [0, 0, 0], tipR: [0, 0, 0], aL: [.30, -.86, .40], fL: [-.40, -.60, .70] }, { chest: [28, -14, 0], aR: [.10, -.34, .94], fR: [-.36, -.42, .84], hR: [-.32, -.48, .82] }, { chest: [12, 0, 0], head: [-6, -8, 0], aR: [.44, -.30, .84], fR: [.10, .20, .97], hR: [.12, .12, .98] }),
  sing: loop(6.4, { chest: [-4, 0, 0], head: [-10, 0, 3], aL: [.36, -.80, .46], fL: [.02, -.10, .99], aR: [.30, -.84, .42], fR: [-.40, .30, .86], jaw: [10, 0, 0] }, { chest: [-9, 7, 0], head: [-18, 4, -4], aL: [.58, -.34, .66], fL: [.34, .34, .87], aR: [.44, -.62, .62], fR: [.06, .30, .95], jaw: [22, 0, 0], root: [.02, .01, 0] }, { chest: [-3, -7, 0], head: [-6, -6, 4], aL: [.38, -.72, .56], fL: [-.30, .20, .92], aR: [.60, -.38, .64], fR: [.36, .30, .88], jaw: [6, 0, 0], root: [-.02, 0, 0] }),
  peer2: loop(5, { chest: [2, 12, 0], head: [-4, 7, 0], aR: [.80, -.06, .56], fR: [-.72, .66, .02], hR: [-.86, .48, .1] }, { chest: [2, -12, 0], head: [-4, -7, 0], aR: [.78, -.08, .58], fR: [-.72, .66, .02], hR: [-.86, .48, .1] }, null, { touch: [['R', 'brow', -1, 1e6]] }),
  warm: loop(2.2, { chest: [10, 0, 0], head: [8, 0, 0], ...BOTH([.18, -.62, .76], [-.12, .10, .98]) }, { chest: [12, 4, 0], aL: [.14, -.66, .72], fL: [-.34, .16, .92], aR: [.14, -.62, .76], fR: [-.34, .06, .94] }),
  lift: loop(4.6, { chest: [46, 0, 0], spine: [12, 0, 0], head: [-10, 0, 0], root: [0, -.20, -.04], ...BOTH([.20, -.72, .64], [-.10, -.68, .72]) }, { chest: [6, 0, 0], spine: [0, 0, 0], head: [4, 0, 0], root: [0, 0, 0], ...BOTH([.20, -.80, .56], [-.18, .04, .98]) }, { chest: [2, 22, 0], spine: [0, 0, 0], head: [0, 10, 0], root: [.02, 0, 0], ...BOTH([.24, -.74, .62], [-.10, .10, .98]) }),
  chip: { ...PLAIN.clips.work, dur: 1.2 }, hammer2: { ...PLAIN.clips.work, dur: 1.1 },
  stir2: loop(2.4, { chest: [14, 6, 0], head: [10, 0, 0], aR: [.26, -.56, .78], fR: [-.10, -.10, .99], aL: [.40, -.82, -.10], fL: [-.60, -.60, .50] }, { chest: [16, -8, 0], aR: [.34, -.48, .80], fR: [.20, .10, .97] }),
  chop: { dur: .82, loop: true, fade: .25, keys: [[0, { chest: [16, -6, 0], head: [12, 0, 0], aL: [.14, -.60, .76], fL: [-.30, -.30, .90], aR: [.30, -.40, .86], fR: [-.06, .56, .82] }], [.40, { aR: [.30, -.30, .90], fR: [-.06, .72, .68] }], [.52, { chest: [22, 0, 0], aR: [.20, -.56, .80], fR: [-.16, -.36, .91] }, 'i'], [.82, { chest: [16, -6, 0], aR: [.30, -.40, .86], fR: [-.06, .56, .82] }]] },
  listen: loop(5, { chest: [14, 7, 9], spine: [3, 0, 3], head: [4, 12, 12], aR: [.70, -.06, .62], fR: [-.86, .50, -.10], aL: [.20, -.90, .38], fL: [-.10, -.72, .68], hL: [-.14, -.80, .58], root: [0, -.07, .04] }, { chest: [17, 9, 11], head: [6, 15, 15] }, { chest: [9, 3, 5], head: [-3, 0, 4], aR: [.62, -.10, .70], fR: [-.70, .66, .10] }),
  stamp: { dur: 1.3, loop: true, fade: .3, keys: [[0, { chest: [10, 0, 0], ...BOTH([.10, -.80, .56], [-.90, .16, .36]), kL: [.02, .14, .02], kR: [.02, 0, .02], root: [-.02, -.01, 0] }], [.32, { kL: [.02, 0, .02], root: [0, -.03, 0] }], [.65, { kR: [.02, .14, .02], root: [.02, -.01, 0] }], [.97, { kR: [.02, 0, .02], root: [0, -.03, 0] }], [1.3, { kL: [.02, .14, .02], kR: [.02, 0, .02], root: [-.02, -.01, 0] }]] },
  swig: { dur: 4.4, loop: true, fade: .4, keys: [[0, { chest: [4, 0, 0], head: [0, 0, 6], aR: [.30, -.80, .52], fR: [-.20, .16, .96], hR: [0, .98, .1] }], [1.0, { chest: [-8, 0, 0], head: [-22, 0, 0], aR: [.44, -.26, .86], fR: [-.70, .68, .20], hR: [-.5, .5, -.5] }], [2.0, { chest: [-10, 0, 3], head: [-26, 0, 0] }], [2.7, { chest: [8, 6, 0], head: [6, 8, -8], aR: [.34, -.76, .56], fR: [-.10, .10, .98], hR: [0, .98, .1] }], [4.4, { chest: [4, 0, 0], head: [0, 0, 6], aR: [.30, -.80, .52], fR: [-.20, .16, .96] }]] },
  read: loop(6, { chest: [10, 0, 0], head: [22, -7, 0], aL: [.16, -.76, .62], fL: [-.20, .36, .91], aR: [.18, -.78, .60], fR: [-.34, .30, .88] }, { head: [24, 8, 0], aR: [.22, -.72, .66], fR: [-.24, .40, .88] }, { head: [18, -4, 0], aR: [.30, -.70, .64], fR: [-.60, .34, .72] }),
  weave2: loop(1.9, { chest: [16, -8, 0], head: [10, 0, 0], aL: [.24, -.20, .95], fL: [-.10, .10, .98], aR: [.30, -.74, .60], fR: [-.20, .20, .95] }, { chest: [16, 8, 0], aL: [.30, -.74, .60], fL: [-.20, .20, .95], aR: [.24, -.20, .95], fR: [-.10, .10, .98] }),
  dip: loop(3, { chest: [16, 0, 0], head: [16, 0, 0], aR: [.22, -.56, .80], fR: [-.16, -.30, .94], aL: [.26, -.84, .46], fL: [-.50, .10, .86] }, { chest: [8, 0, 0], aR: [.30, -.20, .93], fR: [-.16, .50, .85] }),
  knead: loop(1.3, { chest: [24, 6, 0], head: [8, 0, 0], aL: [.14, -.50, .85], fL: [-.20, -.44, .87], aR: [.24, -.72, .62], fR: [-.24, -.10, .96], root: [0, -.03, .04] }, { chest: [18, -6, 0], aL: [.24, -.72, .62], fL: [-.24, -.10, .96], aR: [.14, -.50, .85], fR: [-.20, -.44, .87], root: [0, 0, 0] }),
  despair: loop(3, { chest: [16, 0, 0], head: [20, 10, 0], ...BOTH([.62, .10, .72], [-.84, .50, -.16]) }, { chest: [18, 0, 0], head: [20, -10, 0] }),
  fish: loop(5.2, { chest: [14, 0, 0], head: [12, 0, 0], ...BOTH([.16, -.62, .76], [-.30, -.02, .95]) }, { chest: [10, 5, 0], head: [6, 4, 0], aR: [.20, -.50, .84], fR: [-.26, .16, .95] }),
  pray2: loop(5, { chest: [10, 0, 0], head: [26, 0, 0], ...BOTH([.10, -.78, .60], [-.56, .60, .56]) }, { chest: [14, 0, 0], head: [30, 0, 0], root: [0, 0, .02] }),
  kneel: loop(6, { root: [0, -.46, .02], kL: [.05, 0, .30], kR: [.03, .02, -.40], chest: [20, 0, 0], head: [28, 0, 0], ...BOTH([.10, -.74, .64], [-.56, .54, .60]) }, { chest: [24, 0, 0], head: [32, 0, 0] }, null, { full: true }),
  argue: loop(1.7, { chest: [6, 8, 0], head: [0, -6, 0], aR: [.40, .10, .90], fR: [.06, .66, .74], aL: [.50, -.78, -.10], fL: [-.64, -.40, .60] }, { chest: [16, -8, 0], head: [8, 4, 0], aR: [.24, -.20, .94], fR: [-.10, -.10, .99] }, { chest: [2, 0, 0], ...BOTH([.52, -.44, .68], [.44, .40, .80]) }),
  pick: loop(3.6, { chest: [38, 0, 0], spine: [8, 0, 0], head: [2, 0, 0], root: [0, -.10, 0], aR: [.20, -.50, .84], fR: [-.10, -.40, .90], aL: [.20, -.80, .56], fL: [-.50, .20, .84] }, { chest: [16, 0, 0], spine: [0, 0, 0], head: [16, 0, 0], root: [0, 0, 0], aR: [.26, -.60, .74], fR: [-.40, .44, .80] }),
  dice2: loop(2.4, { chest: [10, 0, 0], head: [6, 0, 0], aR: [.30, -.60, .74], fR: [-.20, .50, .84], aL: [.26, -.80, .52], fL: [-.20, -.30, .93] }, { chest: [28, 10, 0], aR: [.20, -.40, .90], fR: [.10, -.30, .95] }, { chest: [26, 0, 0], head: [12, 0, 0], aR: [.26, -.60, .74], fR: [-.10, -.30, .95] }),
};
// The carrier's own (Wenna Tolliver, the first person one meets after Homunculus; the owner, 29 December 2026: she "needs significantly more animations"). She weighs things in her palm without noticing. Seven things she does while she waits, five she does while she speaks: a line names one with `act`. Gone over after the critic's first look (round 5): every raised forearm has its hand told (`hL`, `hR`), or the wrist hangs limp; no two acts are one picture; the model wears a coil of rope and no scale, so nothing is held up that is not there (`scale` is kept for the day she has one).
const HANG = { aL: [.24, -.92, .30], fL: [-.20, -.60, .78] };          // her left arm when it has nothing to do: down, the hand before the hip
Object.assign(ACT, {
  weigh: loop(3.2, { chest: [6, -6, 0], head: [14, -8, 0], aR: [.22, -.86, .44], fR: [-.10, -.06, .99], hR: [0, -.1, .99], aL: [.20, -.92, .30], fL: [-.52, .30, .80], hL: [-.52, .15, .80] }, { head: [18, -10, 4], fR: [-.10, .10, .99], hR: [0, .05, .99] }, { chest: [4, 2, 0], head: [4, 6, -4], fR: [-.10, -.14, .98] }),          // something lies on her open palm; it goes up a finger's breadth, down, and she knows
  scale: loop(5, { chest: [0, 0, 0], head: [-2, 6, 0], aL: [.20, -.30, .92], fL: [-.30, .86, .40], hL: [-.2, .5, .85], aR: [.24, -.62, .74], fR: [-.40, .52, .76], hR: [-.40, .37, .76] }, { head: [2, 8, 6], aR: [.24, -.80, .54], fR: [-.10, -.20, .97], hR: [-.1, -.3, .95] }, { chest: [8, 0, 0], head: [10, 4, 0], aL: [.22, -.50, .84], fL: [-.30, .70, .64] }),          // a scale held up by its string before her face: only for somebody who has one in the hand
  rummage: loop(4.2, { chest: [26, -22, 0], spine: [8, -6, 0], head: [22, -14, 0], root: [0, -.04, .02], aR: [.30, -.86, .36], fR: [-.30, -.68, .66], hR: [-.3, -.75, .6], aL: [.10, -.70, .70], fL: [-.76, -.20, .62], hL: [-.76, -.34, .56] }, { chest: [30, -26, 0], aR: [.28, -.82, .46], fR: [-.40, -.52, .76] }, { chest: [8, -6, 0], spine: [0, 0, 0], head: [16, -4, 0], root: [0, 0, 0], aR: [.24, -.74, .62], fR: [-.30, .30, .90], hR: [-.3, .15, .94], aL: [.18, -.86, .46], fL: [-.50, .10, .86] }),          // down into the bag at her hip, the hand before the skirt and not in it, the other on the flap; up with one, and a look at it
  sort: loop(1.6, { chest: [12, 0, 0], head: [22, -4, 0], aL: [.18, -.80, .56], fL: [-.16, .10, .98], hL: [-.1, .1, .99], aR: [.22, -.76, .60], fR: [-.56, .24, .78], hR: [-.56, .10, .82] }, { head: [20, 12, 0], aR: [.34, -.70, .62], fR: [.40, -.20, .90], hR: [.4, -.3, .86] }, { head: [24, 0, 0], aR: [.22, -.76, .60], fR: [-.60, .10, .78] }),          // a bundle held out flat on the left hand, the right deals one off and lays it aside, wide
  squint: loop(4.6, { chest: [-4, 0, 0], head: [-8, -4, 0], aR: [.20, -.34, .92], fR: [0, .20, .98], hR: [0, .05, .99], ...HANG }, { head: [-12, -6, 6], aR: [.24, -.30, .92] }, { chest: [8, 0, 0], head: [14, -2, 0], aR: [.24, -.70, .66], fR: [-.40, .56, .72], hR: [-.4, .41, .82] }),          // an address at arm's length, the head back from it; then near, and nearer
  strap: loop(5.5, { root: [-.03, 0, 0], chest: [0, -8, 3], head: [0, -10, 0], aR: [-.10, -.70, .70], fR: [-.69, .66, -.34], hR: [-.9, .3, -.2], aL: [.26, -.94, .20], fL: [0, -.90, .42] }, { chest: [-4, -10, 5], head: [-4, -14, 0], aR: [-.06, -.62, .78], fR: [-.66, .72, -.26] }, { root: [.03, 0, 0], chest: [2, 6, -2], head: [4, 12, 0], aR: [.24, -.94, .22], fR: [0, -.94, .34], hR: [0, -.96, .28] }),          // the right hand goes across to the strap on her left shoulder and hitches it higher, the shoulder rolls under it, and the weight goes over to the other leg
  tally: loop(3, { chest: [-2, 4, 0], head: [-12, 8, 4], aR: [.26, -.62, .74], fR: [-.20, .74, .64], hR: [-.2, .59, .78], aL: [.22, -.70, .68], fL: [-.44, .56, .70], hL: [-.44, .41, .80], jaw: [6, 0, 0] }, { head: [-14, -6, -4], fR: [-.30, .70, .64], fL: [-.36, .60, .72], jaw: [0, 0, 0] }, { head: [-8, 2, 0], fR: [-.14, .78, .60], jaw: [8, 0, 0] }),          // her round, counted on her fingers with her eyes on the sky and her lips moving
  wring: loop(2.6, { chest: [10, -10, 0], head: [12, -12, 0], aR: [.22, -.84, .50], fR: [-.46, -.10, .88], hR: [-.5, -.3, .8], aL: [.20, -.80, .56], fL: [-.40, .02, .92], hL: [-.6, -.6, .5] }, { fR: [-.40, -.20, .90], fL: [-.46, -.06, .88] }, { chest: [6, -14, 0], aR: [.40, -.78, .48], fR: [.44, -.56, .70], hR: [.5, -.7, .5] }),          // the left hand wrings the right cuff before her belly, twice; then the rain is flicked off, out to the side
  tell: loop(2.4, { chest: [4, 0, 0], head: [2, 0, 0], aR: [.26, -.78, .56], fR: [-.06, .10, .99], hR: [0, .2, .98], ...HANG, jaw: [4, 0, 0] }, { chest: [6, -6, 0], head: [6, -6, 2], fR: [.34, .36, .87], hR: [.3, .5, .8], jaw: [14, 0, 0] }, { head: [0, 6, -2], fR: [-.16, -.04, .98], hR: [-.1, .1, .99], jaw: [6, 0, 0] }),          // she talks, and the open hand goes out to the side with what she says and comes back
  aside: loop(3.4, { chest: [0, 14, 0], head: [-2, 26, 0], aR: [.50, -.30, .80], fR: [.30, .86, -.40], hR: [.3, .71, -.6], ...HANG, jaw: [8, 0, 0] }, { chest: [2, 4, 0], head: [4, 6, 0], aR: [.30, -.80, .52], fR: [-.10, -.20, .97], hR: [-.1, -.35, .93], jaw: [0, 0, 0] }, { chest: [0, 10, 0], head: [0, 20, 0], aR: [.46, -.36, .80], fR: [.24, .80, -.30], hR: [.3, .7, -.6], jaw: [10, 0, 0] }),          // a thumb back over her shoulder at where it happened, and a look after it
  no: loop(2.2, { chest: [8, 0, 0], head: [16, -14, 0], aR: [.30, -.52, .80], fR: [.10, .52, .85], hR: [.05, .95, .3], ...HANG }, { head: [16, 14, 0], fR: [.22, .50, .84] }, { head: [18, -10, 0], fR: [.02, .54, .84] }),          // a flat hand upright between them, palm to whoever asks, and the head goes from side to side behind it
  hand: { dur: 3, loop: true, fade: .35, keys: [[0, { chest: [2, 0, 0], head: [10, 0, 0], aR: [.24, -.80, .54], fR: [-.30, .30, .90], hR: [-.3, .15, .94], ...HANG }], [.7, { chest: [10, 0, 0], head: [4, 0, 0], aR: [.20, -.30, .93], fR: [0, 0, 1], hR: [0, .08, 1] }], [1.7, { chest: [11, 0, 0], head: [2, 0, 0], aR: [.20, -.28, .94], fR: [0, .04, 1], hR: [0, .08, 1] }], [2.4, { chest: [2, 0, 0], head: [10, 0, 0], aR: [.24, -.80, .54], fR: [-.30, .30, .90], hR: [-.3, .15, .94] }], [3, { chest: [2, 0, 0], head: [10, 0, 0], aR: [.24, -.80, .54], fR: [-.30, .30, .90], hR: [-.3, .15, .94] }]] },          // held out at arm's length to whoever stands before her, for a third of the time, and taken back before it is taken
  heft: loop(3.8, { chest: [8, -14, 6], head: [12, -18, 0], root: [-.02, -.02, 0], aR: [.34, -.90, .26], fR: [.04, -.62, .78], hR: [0, -.5, .86], aL: [.10, -.76, .64], fL: [-.80, -.30, .52], hL: [-.8, -.44, .4] }, { chest: [-2, -8, 10], head: [0, -8, 0], root: [-.04, .015, 0], aR: [.38, -.80, .46], fR: [.06, -.16, .98], hR: [0, -.02, 1], aL: [.10, -.70, .70], fL: [-.80, -.10, .58] }, { chest: [4, 4, 0], head: [8, 6, 0], root: [.01, 0, 0], aR: [.30, -.92, .24], fR: [.10, -.70, .70], hR: [.1, -.8, .6] }),          // the whole bag lifted an inch off her hip by its bottom: forty-four, and she can tell
});
const SEAT = 'sit:sit';          // the layer that carries whoever sits
export const SITS = { root: [0, -.47, -.10], kL: [.04, 0, .42], kR: [.05, 0, .40], hips: [-4, 0, 0] };
/** The same, sitting down. */
const seated = (c) => ({ ...c, full: true, keys: c.keys.map(([t, k, e], i) => [t, { ...k, ...SITS, chest: [(k.chest?.[0] ?? 8) * .8, k.chest?.[1] || 0, 0], root: [0, -.47, -.10 + (i % 2) * .01] }, ...(e ? [e] : [])]) });
Object.assign(ACT, { 'sit:sit': seated(loop(6, { chest: [8, 0, 0], head: [4, 0, 0], ...BOTH([.16, -.88, .42], [-.24, -.30, .92]) }, { chest: [12, 5, 0], head: [8, 10, 0] }, { chest: [6, -5, 0], head: [0, -10, 0] })), 'sit:talk': seated(PLAIN.clips.talk), 'sit:dice': seated(ACT.dice2), 'sit:count': seated(ACT.count) });
export const POSES = ACT;
/** One of the people: a plain man's gestures, and the way this one stands and goes (anim/lines/folk.js has a line for each name; whoever comes without one is dealt a manner by his number). */
export const DEF = (i, tool, name) => { const C = CARRIED[tool?.[0]], L = manner(name, i, tool, C && carrying(name, C)), m = WAYS, w = L.moves.walk; return { ...PLAIN, gait: { ...PLAIN.gait, sway: .5, stir: { every: [6, 15], s: 1 } }, stance: { ...PLAIN.stance, ...L.stance }, poise: L.poise, moves: { ...m, ward: false, soft: 24, idle: L.moves.idle, walk: { ...m.walk, f: w }, keep: L.moves.keep, add: L.moves.add, rest: L.moves.rest, fidget: .3, gaze: { ...m.gaze, by: .4 }, track: { ...m.track, stand: .13, toes: 40, splay: 15 } }, clips: { ...PLAIN.clips, ...ACT, ...C?.acts }, ...(tool ? { weapon: { R: [.02, .30, .95], L: [.02, .30, .95] }, grasp: { R: C?.grasp || [66, 74], ...(C?.both ? { L: C.grasp || [66, 74] } : {}) } } : {}), ...(C?.both ? { left: 'both', grip2: C.both } : {}) }; };
/** How somebody carries the tool of the trade. pose: that arm between two jobs, and while he talks. acts: the jobs, told with the tool in the fist (hR: where the tool points), in place of the bare-handed ones above. both: how far below the right fist the left one takes hold too, in the acts named in `for`; in every other it lets go. line: this far up the rod a line hangs from it. */
const LEFT = { aL: [.14, -.86, .50], fL: [-.44, -.12, .89] };
const CARRIED = {
  // the trunk turns, the arms only lead the haft; the boots stay
  way_broom: { pose: [[.34, -.80, .50], [-.12, .22, .97], [-.25, .80, -.55]], both: -.25, for: /^sweep$/, acts: {
    sweep: loop(1.9, { chest: [20, 14, 0], head: [4, -8, 0], aR: [.06, -.56, .83], fR: [-.58, .34, .74], hR: [.24, .80, -.55], aL: [.14, -.74, .66], fL: [-.40, -.02, .92] }, { chest: [22, -18, 0], head: [4, 10, 0], aR: [.20, -.54, .82], fR: [-.44, .34, .83], hR: [-.05, .81, -.58] }),
  } },
  trade_knife: { pose: [[.24, -.92, .30], [-.16, -.06, .98], [-.40, -.22, .89]], grasp: [76, 88], acts: {
    chop: { dur: .82, loop: true, fade: .3, keys: [[0, { chest: [16, -4, 0], head: [16, 4, 0], aL: [.10, -.80, .58], fL: [-.44, -.10, .89], hL: [-.5, -.3, .8], aR: [.20, -.82, .54], fR: [-.34, .22, .91], hR: [-.50, .20, .84] }], [.36, { aR: [.22, -.76, .61], fR: [-.32, .42, .85], hR: [-.46, .42, .78] }], [.50, { chest: [20, 0, 0], aR: [.18, -.84, .52], fR: [-.40, -.08, .91], hR: [-.56, -.12, .82] }, 'i'], [.82, { chest: [16, -4, 0], aR: [.20, -.82, .54], fR: [-.34, .22, .91], hR: [-.50, .20, .84] }]] },
  } },
  trade_rod: { pose: [[.22, -.92, .32], [-.10, .04, .99], [.04, .66, .75]], both: -.24, for: /^fish$/, line: 2.29, acts: {
    fish: loop(5.2, { chest: [10, -4, 0], head: [14, 0, 0], aR: [.20, -.84, .50], fR: [-.24, .06, .97], hR: [-.02, .60, .80], ...LEFT }, { chest: [6, 2, 0], head: [6, 4, 0], aR: [.20, -.76, .62], fR: [-.22, .20, .95], hR: [-.02, .74, .67] }),
    peer2: loop(5, { chest: [2, 12, 0], head: [-4, 7, 0], aL: [.86, -.16, .48], fL: [-.72, .66, .02], hL: [-.86, .48, .1] }, { chest: [2, -10, 0], head: [-4, -7, 0] }, null, { fade: .9, touch: [['L', 'brow', -1, 1e6]] }),
  } },
};
const WATER = .02;
/** The line of a rod: from the tip plumb to the water, a cork where it goes in; it comes after the rod, never with it. */
function angle(b, far) {
  const mat = surface(new THREE.MeshStandardMaterial({ color: '#b9b29a', roughness: .8 }), {}), red = surface(new THREE.MeshStandardMaterial({ color: '#8c2a1c', roughness: .7 }), {}), L = new THREE.Mesh(new THREE.CylinderGeometry(.0035, .0035, 1, 4), mat), F = new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), red), a = new THREE.Vector3(), c = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0); L.frustumCulled = false; F.scale.y = 1.5; b.root.add(L, F); let on = false;
  const f = (dt, t) => {
    const R = b.hands.R; if (!R) return; R.updateWorldMatrix(true, false); a.set(0, far, 0).applyMatrix4(R.matrixWorld); b.root.worldToLocal(a); const k = on ? 1 - Math.exp(-3.2 * dt) : 1; on = true; c.x += (a.x - c.x) * k; c.z += (a.z - c.z) * k; c.y = WATER + .012 * Math.sin(t * 1.9);
    F.position.copy(c); L.position.copy(a).add(c).multiplyScalar(.5); a.sub(c); L.scale.y = a.length(); L.quaternion.setFromUnitVectors(up, a.normalize());
  };
  f.gone = () => { for (const m of [L, F]) { m.geometry.dispose(); m.material.dispose(); } }; return f;
}
const carrying = (name, C) => { const [s, a, b, o = {}] = FOLK_LINES[name] || [1, 'hang', 'hip']; return [s, a, b, { ...o, pose: { ...o.pose, aR: C.pose[0], fR: C.pose[1], hR: C.pose[2] } }]; };
export const TOOLS = { ...(NEW_SMITH ? {} : { npc_upgrade: ['w_pilgrim_hammer', .62] }), folk_dain: ['w_bell_mallet', .55], folk_greta: ['w_bell_mallet', .55], folk_bjorn: ['w_silver_chalice', .62] };

// ------------------------------------------------------------------------------------------- the town
const said = new Map(), fresh = (s) => performance.now() - (said.get(s) ?? -1e9) > 6e5;       // nothing is said twice in ten minutes
const V = new THREE.Vector3(), SP = {};

export class Town {
  constructor(G) {
    this.G = G; this.A = G.A; this.all = []; this.by = {}; this.words = []; this.hush = 2; this.t = 0; this.keep = new Map(); this.gone = false; this.S = arrived(G.hero.save, G.place.id); let n = 0; const W = this.A.town, own = this.own = W.trades ? W : null; this.trades = own?.trades || TRADES; this.chats = own ? own.chats || [] : CHATS; this.lore = own ? own.know || [] : KNOW; this.yard = W.play || { x: 36.4, z: 40.4 };
    const put = (id, o) => { const p = { id, n: n++, yaw: 0, act: ['stand'], i: 0, wait: rnd(4, 12), vx: 0, vz: 0, held: 0, greet: rnd(0, 6), ...o }; p.hx = p.x; p.hz = p.z; p.hy = p.yaw; this.all.push(p); return (this.by[id] = p); };
    const keepers = W.keepers || KEEPERS, folk = own ? own.folk || {} : FOLK, T0 = this.trades; for (const k in keepers) { const q = keepers[k]; put('npc_' + k, { ...T0[k], act: T0[k].act, x: q.x, z: q.z, yaw: q.yaw * D, shop: k, k: 'keeper', at: q.at, set: true }); }
    for (const k in folk) { const q = folk[k], o = { ...q, yaw: (q.yaw || 0) * D }; if (q.seat) { const [x, z, i] = q.seat, s = this.A.town.seats.filter((s) => hyp(s.x - x, s.z - z) < .7)[i || 0]; o.x = s.x + Math.sin(s.yaw) * .06; o.z = s.z + Math.cos(s.yaw) * .06; o.yaw = s.yaw; o.set = o.sits = true; } else if (q.walk) { o.leg = 0; o.x = q.walk[0][0]; o.z = q.walk[0][1]; o.act = null; } else if (q.kid !== undefined) { const a = q.kid * 1.6 + .6; o.x = this.yard.x + Math.cos(a) * 4.4; o.z = this.yard.z + Math.sin(a) * 3; o.act = null; } put('folk_' + k, o); }
    for (const b of own ? own.beasts || [] : BEASTS) { const o = { ...b, yaw: (b.yaw || 0) * D, k: 'beast', act: null }; if (b.perch) { const [m, x, z, y] = b.perch; o.x = x; o.z = z; o.y = y; o.set = true; void m; } put(b.m + (this.by[b.m] ? '_' + n : ''), { ...o, model: b.m }); }
  }
  /** Those first whom the hero has business with, then the nearest; the rest come in while the hero is still at the gate. */
  async begin() {
    this.host(); const h = this.G.hero, A = this.A, want = new Set(), near = (p) => hyp(p.x - h.x, p.z - h.z) - (want.has(p) ? 1e3 : 0), who = (id) => { const p = this.by[id] || this.by[BOOK.PEOPLE[id]?.is] || this.by['npc_' + id]; if (p) want.add(p); };
    for (const e of this.list) who(e.who); for (const q of offers(h.save, this.G.place.id).slice(0, 2)) who(q.by); for (const w of all(h.save)) if (w.at === this.G.place.id) who(w.e.who); const L = this.all.slice().sort((a, b) => near(a) - near(b)); await need(['hollow', ...setsOf(DEF(0))].concat(...this.all.filter((p) => p.moves && CREATURES[p.moves]).map((p) => setsOf(CREATURES[p.moves])))); await Promise.all(L.slice(0, Math.max(7, Math.min(9, want.size + 3))).map((p) => this.dress(p)));
    const rest = L.slice(7).sort((a, b) => (a.x + a.z < b.x + b.z ? 1 : -1)); (async () => { while (rest.length && !this.gone) { await Promise.all(rest.splice(0, 3).map((p) => this.dress(p).catch((e) => console.warn(p.id, e.message)))); await new Promise((ok) => setTimeout(ok, 30)); } })();
    const q = A.town.portal; this.G.portal = { x: q.x, z: q.z, t: 0, l: null }; this.G.fx.m.add({ type: M.pit, x: q.x, z: q.z, r: 1.8, c: [3.4, .3, .2], life: 0 }); this.G.fx.m.add({ type: M.spin, x: q.x, z: q.z, r: 1.4, c: [3, .5, .2], life: 0 });
    if (!this.own) this.boot().catch(() => {}); const ui = document.querySelector('#ui'); this.box = document.createElement('div'); this.box.className = 'says'; ui?.prepend(this.box); return this;
  }
  /** Whoever stands at the gate: in the hall another hero may have been chosen since the town was built. */
  host() { const h = this.G.hero; if (this.guest === h.save) return; this.guest = h.save; this.S = arrived(h.save, this.G.place.id); if (h.save.auto) { h.unload(); this.shown(h.wearBest()); } this.list = errands(h.save, this.S, h, this.own && { keepers: this.trades }); if (this.own) { const { nav, reach } = this.A, far = (s) => { const k = this.own.keepers[s.who], q = k && nav.free(k.at[0], k.at[1], 2); return q ? reach[nav.i(q.x, q.z)] : 1e9; }, road = (L) => { let at = this.A.start, m = 0; for (const to of [...L.map((s) => this.own.keepers[s.who].at), [this.A.end.x, this.A.end.z]]) { const q = nav.free(to[0], to[1], 5), p = nav.free(at.x, at.z, 6); if (!q || !p) continue; m += nav.field(p.x, p.z)[nav.i(q.x, q.z)]; at = q; } return m; };
      this.list.sort((a, b) => far(a) - far(b)); while (this.list.length > 2 && road(this.list) / 4.8 + this.list.length * STAY > 58) { const w = (s) => (s.w ?? 0) + (s.must ? 1e3 : 0), k = this.list.reduce((m, s, i, L) => (w(s) < w(L[m]) ? i : m), 0); if (this.list[k].must) break; this.list.splice(k, 1); } this.road = road(this.list); for (const s of this.list) s.secs ??= STAY; } this.stop = null; }      // one after the other, as they lie on the way; what matters least is left out when the way is long
  /** On Auto the hero puts on whatever in the bag is better (the owner's word), and then there is more to sell: when the button is pressed, and once more before leaving, for promises are paid in gear. By hand that is the player's business (Equip Best). */
  outfit() { const h = this.G.hero, L = h.wearBest(); if (!L.length) return false; this.shown(L); for (const e of errands(h.save, this.S, h, this.own && { keepers: this.trades })) if (e.must && e.sells && !this.stop?.sells && !this.list.some((q) => q.sells)) this.list.push(e); /* the shop, and nobody else: whoever has been seen has been seen */ return true; }
  /** What was put on is said in the corner. Whoever continues in a town arrives before the screen is bound to the game (main.js): then it is said a moment later, or the town would not open at all. */
  shown(L) { const G = this.G; if (L.length && G.hud && !G.hud.G) return void G.after(1.5, () => this.shown(L)); for (const it of L.slice(0, 3)) G.hud?.got?.(it, true); }
  /** What has to be done before the hero listens to anybody: the bag first, for the flasks are paid with it. It is brought to the front of the list; when nobody wants anything the street is walked in its own order. */
  get must() { if (this.stop) return !!this.stop.must; const L = this.list, i = L.findIndex((e) => e.must && e.sells), k = i < 0 ? L.findIndex((e) => e.must) : i; if (k < 0 || !this.G.quests?.destination?.(this.G.hero)) return false; if (k) L.unshift(...L.splice(k, 1)); return true; }
  /** One of them, into the world. Their pictures are kept small: they are seen from fifteen metres. */
  /** Whoever is wanted is dressed before all others: nobody trades with an empty place, or listens to one. */
  hurry(p) { if (p && !p.body && !p.dressed && this.all.includes(p)) this.dress(p).catch((e) => console.warn(p.id, e.message)); }
  async dress(p) {
    if (p.dressed) return; p.dressed = true; const W = this.G.wardrobe, mine = NEW_SMITH && !this.own && p.id === 'npc_upgrade', name = mine ? 'npc_smith' : p.model || p.id, was = ASSETS.tex, tool = p.tool || TOOLS[name], own = p.k !== 'beast' && p.moves && CREATURES[p.moves]; const phone = this.G.stage.phone; ASSETS.tex = this.G.stage.Q.name === 'high' ? (phone ? 768 : 1024) : this.G.stage.Q.name === 'mid' ? 768 : 384; ASSETS.soft = phone;          /* people are spoken with face to face now: half as fine again as the things around them (it was 1024, 512, 256). On a phone only their paint, where the face is: creases at half of it and what shines at a third, and no more than 768 (soft, core/glb.js). The sixty of Herrington Hollow were 425 MB of pictures at mid and 700 at high, and with them the page died before the town was left (the owner, 30 December) */ if (p.k === 'beast') ASSETS.tex = Math.min(256, ASSETS.tex); const smith = mine ? new Smithy(this, p) : null, go = Promise.all([W.fetch(tool ? [name, tool[0]] : [name]), smith && SMITH.ready()]); ASSETS.tex = was; ASSETS.soft = false; await go; if (this.gone) return;
    const lod = { lod: this.G.stage.Q.name === 'high' && p.shop ? 0 : 1 }, b = p.body = tool && !smith ? this.alone(name, DEF(p.n, tool, name), lod) : W.take(name, p.k === 'beast' ? undefined : smith ? SMITH : own ? { ...own, clips: { ...PLAIN.clips, ...ACT, ...own.clips } } : DEF(p.n, tool, name), lod); if (tool && !b.tooled) { b.tooled = true; b.hold({ R: { model: W.ready[tool[0]], scale: tool[1] } }); if (CARRIED[tool[0]]?.line) p.angle = angle(b, CARRIED[tool[0]].line); } const s = b.st; s.x = p.x; s.z = p.z; s.y = p.y || 0; s.yaw = p.yaw; s.scale = /cat|raven/.test(name) ? 1.5 : /terrier/.test(name) ? 1.35 : p.k === 'beast' ? 1.12 : smith ? K : p.size || 1; s.vx = s.vz = 0; s.still = false; s.look = null; b.root.visible = false; b.u.uRimK.value = p.k === 'beast' ? 2.6 : 1.6; if (smith) await smith.load(); else if (b.rig && p.act) this.turnTo(p, p.act[0]);
  }
  /** Whoever holds a tool has a body of his own: out of the wardrobe one with a broom in its fist could go to somebody else next (quest/wayside.js does the same). */
  alone(name, def, o) { const W = this.G.wardrobe, b = new Body(name, W.ready[name], def, o); b.alone = true; this.G.stage.S.add(b.root); W.out.add(b); return b; }
  /** Both fists on the haft at work; one of them is free to talk with. */
  grips(p) { const C = CARRIED[(p.tool || TOOLS[p.model || p.id])?.[0]], H = C?.both && p.body?.rig?.holds; if (H) for (const h of H) if (h.pull) h.free = !C.for.test(p.now || ''); }
  /** Somebody's boot. The dog will not say whose. */
  async boot() { const m = await load('paladin_pilgrim').catch(() => null); if (!m || this.gone) return; const g = subset(m, ['boots'], true), P = g.attributes.position, I = g.index.array, L = [], b = new THREE.Box3(); for (let i = g.lod[0]; i < g.lod[0] + g.lod[1]; i += 3) if (P.getX(I[i]) > 0) for (let k = 0; k < 3; k++) { L.push(I[i + k]); b.expandByPoint(V.fromBufferAttribute(P, I[i + k])); } const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(L); q.boundingSphere = g.boundingSphere; const o = this.shoe = new THREE.Mesh(q, this.G.loot.mat(m)); o.position.set(16.4 - (b.min.x + b.max.x) / 2, -b.min.y, 40.8 - (b.min.z + b.max.z) / 2); o.castShadow = o.receiveShadow = true; this.G.stage.S.add(o); }
  clear() { this.gone = true; this.by.npc_upgrade?.smith?.clear(); for (const p of this.all) if (p.body) { p.body.root.visible = true; p.body.o.mesh.castShadow = true; if (p.flight) p.body.st.flight = undefined; p.angle?.gone(); if (p.body.alone) { this.G.wardrobe.out.delete(p.body); p.body.root.removeFromParent(); p.body.dispose(); } else this.G.wardrobe.give(p.body); p.body = null; } this.shoe?.removeFromParent(); this.shoe?.geometry.dispose(); this.box?.remove(); this.tag?.remove(); if (this.G.portal) this.G.portal = null; }

  // ------------------------------------------------------------------------------------------- what they know, what they say
  known() { const s = this.G.hero.save, H = this.S, P = PLACES[H.left]; return { cls: s.cls, name: CLASSES[s.cls].name, lvl: s.lvl, deaths: H.died, visits: H.visits, won: H.won && !!P, boss: P ? FOES[P.guardian]?.name || P.lord : '', from: P?.name, nights: P ? fallen(s)[P.id] || 0 : 0, scars: s.scars || 0, mad: this.G.hero.madness || 0, rich: s.gold > 900 * goldOf(s.lvl), poor: s.gold < 5 * goldOf(s.lvl), kills: s.kills }; }
  /** Puts a line over somebody's head. */
  /** Somebody has something to say that matters: everybody else shuts up. */
  quiet() { for (const w of this.words) w.t = Math.min(w.t, .1); if (this.chat) { this.chat.a.busy = this.chat.b.busy = false; this.chat = null; } this.hush = Math.max(this.hush, 2.5); }
  say(p, text, secs = 1.6 + text.length * .055, own = false) { if (!p || !text) return; if (own) for (const w of this.words) w.t = Math.min(w.t, .1); else if (this.words.some((w) => w.own && w.t > .3)) return; /* while the hero has the word nobody else has it: there is not room for two over one head */ if (!own) said.set(text, performance.now()); for (const w of this.words) if (w.p === p) w.t = Math.min(w.t, .1); const e = document.createElement('div'); e.className = 'say' + (own && p === this.G.hero ? ' own' : ''); e.innerHTML = `<b></b><span></span>`; e.children[0].textContent = p === this.G.hero ? '' : (p.name || '').replace(/ the .*| of .*/, ''); e.children[1].textContent = text; this.box.append(e); this.words.push({ p, e, own, t: secs, T: secs });
    if (!own && !this.stop) this.G.audio?.field?.passing(this.G, p.k === 'beast' ? p.model : p.id, p, text);
    if (own && !this.stop?.blessing && !this.G.quests?.talk) this.G.audio?.speak?.(this.stop || p, p === this.G.hero ? 'hero' : p.id, p, text, this.G.hero.save.cls);
    while (this.words.length > 3) this.words.shift().e.remove(); if (p.body?.rig && p !== this.G.hero) this.mouth(p, text); }
  mouth(p, text) { if (p.talks || p.shopping || this.chat?.a === p || this.chat?.b === p || p.supper || p.line || hyp(p.vx || 0, p.vz || 0) > .1) return; const s = this.gest(p, moodOf(text, true)); if (s) p.wait = s + 1; else p.wait = Math.max(p.wait || 0, 3); }
  /** Somebody near has something to say. */
  gossip() {
    const h = this.G.hero, near = this.all.filter((p) => p.body && !p.busy && p.seen && hyp(p.x - h.x, p.z - h.z) < 9.5), one = near.filter((p) => p.greet <= 0 && hyp(p.x - h.x, p.z - h.z) < 4.6 && !(this.stop?.p === p)).sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z))[0];
    if (one) { one.greet = 45; const W = this.known(), K = one.k === 'beast' ? [] : this.lore.filter((l) => (!l.k || l.k === one.k) && (l.when ? l.when(W) : true)).map((l) => ({ text: l.text(W), hot: l.when ? 3 : 1, l })).filter((l) => fresh(l.text)), O = (one.say || []).filter(fresh); let text = null; if (K.length && (Math.random() < .55 || !O.length) && !(this.last?.k === one.k && Math.random() < .3)) { let r = Math.random() * K.reduce((s, l) => s + l.hot, 0); for (const l of K) if ((r -= l.hot) <= 0) { text = l.text; break; } text ||= K[0].text; } else text = this.G.audio?.field?.remark(one.id) || (O.length && pick(O)); if (one.k === 'beast' && !text && one.say) text = pick(one.say); if (text) { this.say(one, text); this.last = one; return rnd(2.6, 4.5); } }
    const pairs = []; for (const c of this.chats) { if (!fresh(c[1])) continue; if (Array.isArray(c[0])) { const [a, b] = c[0].map((i) => this.by[i] || this.by['folk_' + i]); if (near.includes(a) && near.includes(b) && !a.shopping && !b.shopping) pairs.push([c, a, b, 4]); } else for (const a of near) for (const b of near) if (a !== b && a.k !== 'beast' && b.k !== 'beast' && (c[0] === 'any' ? a.k !== 'keeper' && b.k !== 'keeper' && a.k !== 'kids' && b.k !== 'kids' : a.k === c[0] && (b.k === c[0] || c[0] === 'church')) && hyp(a.x - b.x, a.z - b.z) < 4.2) pairs.push([c, a, b, 1]); }
    if (pairs.length && Math.random() < .75) { let r = Math.random() * pairs.reduce((s, q) => s + q[3], 0), q = pairs[0]; for (const o of pairs) if ((r -= o[3]) <= 0) { q = o; break; } const [c, a, b] = q; a.busy = b.busy = true; this.chat = { a, b, L: c.slice(1), i: 0, t: 0 }; return 1; }
    const lone = near.filter((p) => p.k !== 'beast' && (p.say || []).some(fresh)); if (lone.length) { const p = pick(lone); this.say(p, pick(p.say.filter(fresh))); return rnd(4, 8); } return 2;
  }
  speak(dt) {
    const c = this.chat; if (c) { if ((c.t -= dt) <= 0) { c.now = null; if (c.i >= c.L.length) { c.a.busy = c.b.busy = false; this.chat = null; this.hush = rnd(3, 6); } else { const text = c.L[c.i], p = c.i % 2 ? c.b : c.a; c.now = { who: p, say: text }; this.say(p, text, 1.5 + text.length * .055); c.t = 1.25 + text.length * .05; c.i++; } } } else if ((this.hush -= dt) <= 0 && this.G.live) this.hush = this.gossip();
    for (let i = this.words.length - 1; i >= 0; i--) { const w = this.words[i]; w.t -= dt; if (w.t <= 0) { w.e.remove(); this.words.splice(i, 1); } }
  }
  /** Lines and names, over the heads and under the feet, never one on another. */
  place() {
    const st = this.G.stage, h = this.G.hero, W = st.w, H = st.h, k = innerWidth / W, boxes = [], C = this.f % 40 && this.corner || (this.corner = [...document.querySelectorAll('#ui .mini, #ui .btns, #ui .tl')].map((e) => { const r = e.getBoundingClientRect(), m = e.matches('.tl') ? 12 : 0; return { left: r.left, right: r.right + m, top: r.top, bottom: r.bottom + (m && 4), width: r.width }; }).filter((r) => r.width)); /* the map, the row of buttons and the hero's own block each for itself: beside the narrow ones there is more room */ const V9 = performance.now() < (this.G.hud?.callT || 0) ? [...C, { left: innerWidth * .16, right: innerWidth * .84, top: innerHeight * .13, bottom: innerHeight * .3 }] : document.querySelector('#ui')?.classList.contains('plated') ? [...C, { left: innerWidth * .1, right: innerWidth * .9, top: innerHeight * .13, bottom: innerHeight * .38 }] : C; /* and nobody talks through what is being called out */ if (!(this.f % 40) || !this.low) { const a = document.querySelector('#ui .auto')?.getBoundingClientRect(); this.low = a?.height ? a.top - 8 : innerHeight - 130; this.keys = [...document.querySelectorAll('#ui .play button, #ui .play .orb')].map((e) => e.getBoundingClientRect()).filter((q) => q.width); } if (this.words.length) { st.screen(h.x, h.body.height * h.scale, h.z, SP); const y0 = SP.y * k; st.screen(h.x, 0, h.z, SP); boxes.push({ x: SP.x * k, y: SP.y * k, w: 40, h: SP.y * k - y0 }); } for (const w of this.words) { const p = w.p, y = p === h ? h.body.height * h.scale : (p.y || 0) + (p.body?.height || 1.7); st.screen(p.x, y + (p.sits ? -.35 : .22), p.z, SP); const e = w.e, bw = (e._w ||= e.offsetWidth), bh = (e._h ||= e.offsetHeight); let x = clamp(SP.x * k, bw / 2 + 8, innerWidth - bw / 2 - 8); let yy = clamp(SP.y * k - (p === h ? 20 : 0), bh + 74, this.low); if (p === h && this.stop?.here) { st.screen(h.x, 0, h.z, SP); yy = Math.min(this.low, SP.y * k + 22 + bh); } /* at a counter his own words stand at his feet: over his head they would lie on whoever he deals with */ for (const X of V9) if (x + bw / 2 > X.left - 6 && x - bw / 2 < X.right + 6 && yy - bh < X.bottom + 6 && yy > X.top - 6) { if (X.left > innerWidth / 2 && X.left - bw - 14 > 0 && SP.x * k < X.left) x = X.left - 6 - bw / 2; else yy = X.bottom + bh + 6; } for (const b of boxes) if (Math.abs(b.x - x) < (b.w + bw) / 2 + 4 && yy > b.y - b.h - 4 && yy - bh < b.y + 4) yy = b.y - b.h - 6; boxes.push({ x, y: yy, w: bw, h: bh }); e.style.transform = `translate(${x - bw / 2}px,${yy - bh}px)`; const L = x - bw / 2, R = x + bw / 2, T = yy - bh, shut = C.some((X) => R > X.left && L < X.right && T < X.bottom && yy > X.top) || (p !== h && this.G.hud?.signs?.some(([a, b]) => a > L - 8 && a < R + 8 && b > T - 8 && b < yy + 8)); /* driven into the hero's block by whoever speaks below, or under the sign of a story: then it is not read at all */ e.style.opacity = SP.off || shut ? 0 : Math.min(1, w.t * 4, (w.T - w.t) * 7); }
    const n = this.G.live && !this.G.conversation && !this.G.hud?.what && (this.stop?.here ? [this.stop.p] : this.all).filter((p) => p.shop && p.body && p.seen && hyp(p.x - h.x, p.z - h.z) < 6.5).sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z))[0]; if (!this.tag) { this.tag = document.createElement('div'); this.tag.className = 'tagged'; this.box.before(this.tag); } const g = this.tag; if (!n) { g.style.opacity = 0; if (this.G.hud?.what !== 'shop') this.tagged = null; /* whoever is being dealt with stays in the picture */ return; } if (this.tagged !== n) { this.tagged = n; g.innerHTML = `<b></b><span></span>`; g.children[0].textContent = n.name; g.children[1].textContent = n.job; g._w = g.offsetWidth; } st.screen(n.x, -.12, n.z, SP); { const y = SP.y * k + 4, r = SP.x * k + g._w / 2; g.style.opacity = SP.off || y > this.low - 30 || V9.some((X) => r > X.left && r - g._w < X.right && y < X.bottom + 4 && y + 36 > X.top) || this.G.hud?.signs?.some(([a, b]) => a > r - g._w - 12 && a < r + 12 && b > y - 4 && b < y + 72) /* the sign of a story stands before a name */ || this.keys?.some((q) => q.left < r + 4 && q.right > r - g._w - 4 && q.top < y + 40 && q.bottom > y) || boxes.some((b, i) => (i || this.stop?.here) && Math.abs(b.x - SP.x * k) < (b.w + g._w) / 2 && b.y > y && b.y - b.h < y + 36) ? 0 : 1; } g.style.transform = `translate(${clamp(SP.x * k - g._w / 2, 6, innerWidth - g._w - 6)}px,${SP.y * k + 4}px)`;
  }

  // ------------------------------------------------------------------------------------------- how they pass the time
  turnTo(p, act) { const R = p.body?.rig; if (!R) return; const name = (p.sits ? 'sit:' : '') + (act === 'hammer' ? 'work' : act), c = R.clips[name] ? name : p.sits ? 'sit:sit' : null; p.now = act; this.grips(p); if (p.sits) { this.sit(R); if (c === SEAT) { R.stop(.6, SEAT); return; } } else if (!c || act === 'stand') { R.stop(R.playing('kneel') ? 1 : .6); return; } if (!R.playing(c)) this.over(p, c, { on: p.sits && SEAT, speed: rnd(.9, 1.08), at: c.startsWith(SEAT) ? 0 : Math.random() * R.clips[c].dur * (act === 'hammer' ? 0 : 1) }); }
  /** One thing over another: half a second, and longer when something is broken off in the middle. */
  over(p, name, o) { const f = name === 'kneel' ? 1.2 : p.body.rig.playing('kneel') ? 1 : this.busyHands(p) ? .8 : .5, l = p.body.rig.play(name, { ...o, fade: f }); if (l) l.fade = f; return l; }
  /** Whoever sits goes on sitting, whatever the hands do: the chair lies under every gesture, or he would rise a little from it at each change. */
  sit(R) { const l = R.layers.find((q) => q.name === SEAT); if (!l || l.out !== null) R.play(SEAT, { fade: .4 }); }
  /** One gesture of this person's own (anim/manners.js), of the kind that is wanted: the next of the list, never the one that was just made. Returns how long it takes; false: nobody has given this one any. */
  gest(p, mood) {
    const R = p.body?.rig; if (!R?.learn || p.k === 'beast' || (p.moves && CREATURES[p.moves])) return false; R.face ||= FACE[p.model || p.id]; const M = p.ways ||= manners(p.id, p.n, p.tool || TOOLS[p.model || p.id] ? 'R' : null, p.model || p.id), L = M[mood]?.length || mood === 'idle' ? M[mood] : M.tell, I = p.turns ||= {}, H = p.lately ||= []; if (!L?.length) return false; let w = L[(I[mood] = (I[mood] ?? p.n) + 1) % L.length]; for (let k = 1; k < L.length && H.includes(recordOf(w)); k++) w = L[(I[mood] += 1) % L.length]; H.push(recordOf(w)); if (H.length > 2) H.shift();
    const key = (p.sits ? 'sit:' : '') + 'm:' + w; if (!R.clips[key]) { const c = gesture(w, p.sits && SITS, p.id); if (!c) return false; R.learn(key, c); } if (p.sits) this.sit(R); p.last = w; p.now = 'm:'; this.grips(p); p.still = 0; this.over(p, key, { on: p.sits && SEAT }); return R.clips[key].dur;
  }
  /** Between two people. line: what is being said, by this one (mine) or to this one. A new line, a new gesture, taken from how the line sounds; when it is over and the line is not, the hands rest a moment and make another. What a line prescribes (`act`) is done. */
  converse(p, dt, line, mine, first) {
    p.talks = true; const key = line || (mine ? 'mine' : 'theirs'); if (p.of !== key || p.wasMine !== mine) { p.of = key; p.wasMine = mine; p.still = 0; p.pause = mine ? 0 : .35; p.told = !!(mine && line?.act && ACT[line.act]); if (p.told) { this.turnTo(p, line.act); return; } p.mood = mine ? moodOf(line?.say, first) : 'hear'; if (mine) { if (!this.gest(p, p.mood)) this.turnTo(p, 'talk'); } return; }
    if (p.told || (p.now !== 'm:' && this.busyHands(p) && mine)) return; if (this.busyHands(p) && p.now === 'm:') return; p.still += dt; if (!mine && p.now !== 'm:' && p.now !== 'stand') this.turnTo(p, 'stand'); if (p.still < p.pause) return; p.pause = mine ? .35 + .3 * ((p.n * 7 % 5) / 5) : 1.6 + (p.n % 4) * .5; const left = this.G.quests?.talk?.t; if (mine && line && left < 1.1) return; if (!this.gest(p, mine ? 'tell' : 'hear') && p.now !== 'talk') this.turnTo(p, 'talk');
  }
  /** Somebody buys, or thinks about it: he is greeted, then shown what there is; and when money has changed hands both sides are glad. */
  deal(p, dt) {
    p.talks = true; const g = this.G.hero.save.gold; if (p.of !== 'deal') { p.of = 'deal'; p.purse = g; p.still = 0; p.pause = .9; if (!this.gest(p, 'hail')) this.turnTo(p, 'talk'); return; }
    if (g !== p.purse) { p.purse = g; if (p.lastGlad === undefined || this.t - p.lastGlad > 3) { p.lastGlad = this.t; this.gest(p, 'glad'); return; } } if (this.busyHands(p)) return; if ((p.still += dt) < p.pause) return; p.pause = 1.2 + (p.n * 5 % 7) * .25; this.gest(p, 'deal');
  }
  /** Nobody wants anything: a while at work, then a moment for himself, then work again. */
  pass(p) {
    p.own = !p.own; const s = p.own && this.gest(p, 'idle'); if (s) { p.wait = s + rnd(1.2, 4); return; } p.i = (p.i + 1) % p.act.length; const a = p.act[p.i]; p.wait = a === 'stand' ? rnd(3, 7) : rnd(7, 15); this.turnTo(p, a);
  }
  /** Is anything lying over the way this one stands or sits? */
  busyHands(p) { const l = p.body?.rig?.playing?.(); return !!l && l.name !== SEAT; }
  /** It is over: what was being done before is taken up again, soon and not at once. */
  resume(p) { p.of = null; p.wasMine = undefined; p.wait = rnd(.4, 1.4); }
  /** Downhill to a place; the ways are remembered. */
  way(p, x, z, out) { const n = this.G.nav, d = hyp(x - p.x, z - p.z); if (d < 9 && n.clear(p.x, p.z, x, z)) { out.x = (x - p.x) / (d || 1); out.z = (z - p.z) / (d || 1); return d; } const k = n.i(x, z); let f = this.keep.get(k); if (!f) { if (this.made > 0) { out.x = out.z = 0; return d; } this.made = 1; f = n.field(x, z); this.keep.set(k, f); if (this.keep.size > 90) this.keep.delete(this.keep.keys().next().value); } n.down(f, p.x, p.z, out); return Math.max(d, 1); }
  // Use the town clock even when a bird's skeleton is updated only every fifth frame.
  // The roost and the far end fix the long axis. Follow the tangent so the rig banks into each turn.
  fly(p, dt) {
    const f = p.flight, b = p.body, s = b.st, home = p.perch?.[3] || 0;
    p.takeoff ??= this.t + f.delay;
    if (this.t >= p.takeoff + f.seconds) {
      p.takeoff = this.t + rnd(1.2, 2.5);
      p.spread = rnd(.92, 1.04);
    }
    if (p.d < 2.5 && p.takeoff > this.t) p.takeoff = Math.min(p.takeoff, this.t + .15);
    const elapsed = this.t - p.takeoff, t = Math.max(0, elapsed), left = f.seconds - t;
    // Accelerate off the perch and brake into the last wingbeat. The integral of speed is one lap.
    const ramp = .45, speed = TAU / (f.seconds - ramp), rate = speed * Math.min(1, t / ramp, left / ramp);
    const a = t < ramp ? t * rate / 2 : left < ramp ? TAU - left * rate / 2 : (t - ramp / 2) * speed;
    const dx = (f.x - p.hx) / 2, dz = (f.z - p.hz) / 2, w = f.width * (p.spread ?? 1) / hyp(dx, dz);
    const sn = Math.sin(a), cs = Math.cos(a), tx = dx * sn + dz * w * cs, tz = dz * sn - dx * w * cs;
    s.x = p.x = p.hx + dx * (1 - cs) + dz * w * sn;
    s.z = p.z = p.hz + dz * (1 - cs) - dx * w * sn;
    s.vx = p.vx = tx * rate; s.vz = p.vz = tz * rate;
    s.yaw = p.yaw = Math.atan2(tx, tz);
    const lift = (1 - (1 - clamp(t / 1.25)) ** 2) * sstep(0, 1.15, left);
    s.y = p.y = lerp(home, f.height + .42 * Math.sin(2 * a + .7) + .65 * cs, lift);
    const pose = s.flight ||= {};
    pose.air = sstep(0, .18, Math.min(t, left));
    pose.squat = .55 * sstep(-.18, -.04, elapsed) * (1 - sstep(-.04, .06, elapsed));
    s.look = null;
    b.update(dt);
  }
  one(p, dt) {
    if (p.flight) return this.fly(p, dt);
    if (p.smith) return p.smith.step(dt);                                                        // he has a day of his own (live/smithy.js)
    const G = this.G, h = G.hero, b = p.body, s = b.st, o = this.o ||= {}; let vx = 0, vz = 0, face = null, pace = 0; p.greet -= dt; p.held -= dt; const dx = p.x - h.x, dz = p.z - h.z, d = hyp(dx, dz) || .01, talk = this.chat && (this.chat.a === p ? this.chat.b : this.chat.b === p ? this.chat.a : null);
    const line = G.quests?.talk, pair = line?.eaves; p.talks = false;
    const other = pair?.a === p ? pair.b : pair?.b === p ? pair.a : null;
    if (other || p.supper) {
      if (other) face = Math.atan2(other.x - p.x, other.z - p.z);
      if (other) this.converse(p, dt, line.L[line.i], line.speaker === p, line.i === 0); else if (p.now !== 'sit') this.turnTo(p, 'sit');
    }
    else if (talk && p.k !== 'beast' && !p.line && (!p.set || p.shop || p.sits)) { if (!p.set && hyp(talk.x - p.x, talk.z - p.z) < 5) face = Math.atan2(talk.x - p.x, talk.z - p.z); this.converse(p, dt, this.chat.now, this.chat.now?.who === p, this.chat.i === 1); }
    else if (p.awed > 0 && !p.set) { p.awed -= dt; face = p.sits ? null : Math.atan2(-dx, -dz); if (p.now !== 'stand') this.turnTo(p, 'stand'); }          // somebody is carried past
    else if (p.shopping || G.conversation?.partner === p) {
      face = p.sits ? null : Math.atan2(-dx, -dz);
      const shot = G.conversation;
      if (line?.L[line.i]) this.converse(p, dt, line.L[line.i], line.speaker === p, !line.L.slice(0, line.i).some((l) => l.who !== 'hero')); else if (shot?.partner === p && line) this.converse(p, dt, line, false); else this.deal(p, dt);
      if (p.shopping && p.shopping !== true && (p.shopping -= dt) <= 0) { p.shopping = 0; p.wait = 0; }
    }
    else if (p.kid !== undefined) { this.kids(p, dt, o); vx = o.x; vz = o.z; pace = o.v; if (pace && p.now) this.turnTo(p, 'stand'); }
    else if (p.line) { const L = p.line; if (p.held <= 0 && (L.w = (L.w ?? 1) - dt) < 0) { const at = L.along ? p.x : p.z, to = L.to ?? (L.to = L.b); if (Math.abs(to - at) < .06) { L.to = to === L.b ? L.a : L.b; L.w = rnd(1.5, 6); } else { const s = Math.sign(to - at), v = .62; if (L.along) p.x += s * v * dt; else p.z += s * v * dt; p.vx = L.along ? s * v : 0; p.vz = L.along ? 0 : s * v; } } else p.vx = p.vz = 0; p.y = L.y; const go = hyp(p.vx, p.vz) > .1; if (go) p.yaw += wrap(Math.atan2(p.vx, p.vz) - p.yaw) * (1 - Math.exp(-6 * dt)); s.look = null; s.x = p.x; s.z = p.z; s.y = p.y; s.yaw = p.yaw; s.vx = p.vx; s.vz = p.vz; b.update(dt); return; }      // on the rope
    else if (p.k === 'beast') { if (!p.set) { this.beast(p, dt, o, d); vx = o.x; vz = o.z; pace = o.v; face = o.face; } }
    else if (p.walk) {
      const w = p.walk[p.leg]; if (p.rest > 0) { p.rest -= dt; if (w[3] !== undefined) face = w[3] * D; if (w[4] && p.now !== w[4]) this.turnTo(p, w[4]); if (!w[4] && !p.idled) { p.idled = true; if (p.rest > 2 && !p.drunk) { const s = this.gest(p, 'idle'); if (s) p.rest = Math.max(p.rest, s + .3); } } if (p.rest <= 0) { p.idled = false; p.leg = (p.leg + 1) % p.walk.length; this.turnTo(p, 'stand'); } }
      else { if (p.now !== 'stand' && !p.drunk) this.turnTo(p, 'stand'); const q = p.free?.[p.leg] || ((p.free ||= {})[p.leg] = G.nav.free(w[0], w[1], 4) || { x: w[0], z: w[1] }), l = this.way(p, q.x, q.z, o); if (hyp(q.x - p.x, q.z - p.z) < .35) { p.rest = w[2] * rnd(.8, 1.3) || .01; } else { vx = o.x; vz = o.z; pace = Math.min(p.drunk ? .8 : 1.15, .3 + l); if (p.drunk) { const a = Math.sin(this.t * 1.3 + p.n) * .75, c = Math.cos(a), n = Math.sin(a), x = vx; vx = vx * c + vz * n; vz = vz * c - x * n; if (p.now !== 'swig') this.turnTo(p, 'swig'); } } }
    } else if (!p.set || p.shop || p.sits) {
      const off = hyp(p.x - p.hx, p.z - p.hz); if (off > .12 && d > 1.5 && !p.sits) { vx = (p.hx - p.x) / off; vz = (p.hz - p.z) / off; pace = Math.min(1, off * 2 + .2); } else { face = p.hy; if (d > 11) p.saw = false; else if (!p.saw && d < 5.4 && d > 1.5 && p.seen && !this.stop?.blessing && Math.abs(wrap(Math.atan2(-dx, -dz) - p.yaw)) < 1.2) { p.saw = true; if (p.shop || (p.n * 3 + this.S.visits) % 5 < 2) { const s = this.gest(p, 'hail'); if (s) p.wait = s + rnd(.8, 2); } } if ((p.wait -= dt) <= 0) this.pass(p); }
    }
    if (p.of && !p.talks) this.resume(p);
    // ---- room for whoever is in a hurry
    if (d < 1.05 && !p.y) { const k = (1.05 - d) / 1.05; if (p.set || p.guard) { G.nav.move(h, -dx / d * k * dt * 5, -dz / d * k * dt * 5); } else { const x = dx / d + (h.vz > 0 ? .4 : -.4) * dz / d, z = dz / d; vx = x; vz = z; pace = Math.max(pace, 1.4 + 2 * k); p.away = .3; } }
    if (pace > 0 && !p.set) { const l = hyp(vx, vz) || 1; vx = vx / l * pace; vz = vz / l * pace; for (const q of this.all) { if (q === p || q.y || q.kid !== undefined) continue; const ex = p.x - q.x, ez = p.z - q.z, e = hyp(ex, ez); if (e < .8 && e > .01) { const k = (.8 - e) * 2.6; vx += (ex / e - ez / e * .6) * k; vz += (ez / e + ex / e * .6) * k; } } }
    const e = 1 - Math.exp(-7 * dt); p.vx += (vx - p.vx) * e; p.vz += (vz - p.vz) * e; const sp = hyp(p.vx, p.vz); if (sp > .03) { const x0 = p.x, z0 = p.z; if (!G.nav.move(p, p.vx * dt, p.vz * dt) && !G.nav.ok(p.x, p.z)) { p.x += p.vx * dt; p.z += p.vz * dt; } if (hyp(p.x - x0, p.z - z0) < sp * dt * .2) p.vx = p.vz = 0; } else p.vx = p.vz = 0; if ((p.away = (p.away || 0) - dt) < 0 && sp > .35) face = Math.atan2(p.vx, p.vz); else if (p.away > 0) face = p.yaw; if (p.back && sp > .35 && !(p.away > 0)) face = Math.atan2(-p.vx, -p.vz);          // he has always gone backwards
   
    if (face !== null) p.yaw += wrap(face - p.yaw) * (1 - Math.exp(-(p.k === 'beast' ? 7 : 5) * dt));
    // ---- who is looking at whom
    const at = p.supper ? (line?.speaker !== p ? line?.speaker : null) : other || talk || (d < 5.2 && !h.dead && !/kneel|hammer|chip/.test(p.now || '') ? h : p.watch || null); s.look = at && !(p.k === 'beast' && sp > .3) ? Math.atan2(at.x - p.x, at.z - p.z) : null; s.x = p.x; s.z = p.z; s.y = p.y || 0; s.yaw = p.yaw; s.vx = p.vx; s.vz = p.vz; b.update(dt); p.angle?.(dt, this.t);
    for (const ev of b.rig.events) if (ev === 'hit' && d < 15) { const k = p.id === 'npc_upgrade' || p.sparks; G.sound(k ? 'metal' : p.id === 'folk_greta' ? 'wood' : 'stone', p.x, p.z, k ? .34 : .12); if (k) { const X = this.own ? p.x + Math.sin(p.yaw) * .75 : 53.9, Z = this.own ? p.z + Math.cos(p.yaw) * .75 : 40.8; for (let i = 0; i < 9; i++) G.fx.p.one({ x: X, y: 1.02, z: Z, vx: rnd(-2.4, 2.4), vy: rnd(.6, 3), vz: rnd(-2.4, 2.4), s: rnd(.03, .07), s1: .01, c: [4, 1.8, .5], a: 1, life: rnd(.25, .6), t: T.ember, g: 9 }); G.vfx.light(X, 1.2, Z, 'fire', 14, 3.5, .16); } }
  }
  /** Tag, played by four who have never agreed on the rules. */
  kids(p, dt, o) {
    const K = this.kin ||= this.all.filter((q) => q.kid !== undefined), n = this.G.nav; o.x = o.z = o.v = 0; this.it ??= 0; if (p.kid === 0) { this.tagT = (this.tagT ?? 14) - dt; if (this.tagT < -6) this.tagT = rnd(12, 22); } if (this.tagT < 0) { if (!this.busyHands(p) && (p.still = (p.still || 0) + dt) > .3 + p.kid * .35) this.gest(p, p.kid % 2 ? 'glad' : 'idle'); const q = K[(p.kid + 1) % 4]; p.watch = q; return; } p.watch = null;
    const it = K[this.it]; if (p === it) { let b = null, m = 99; for (const q of K) if (q !== p && q !== this.was) { const d = hyp(q.x - p.x, q.z - p.z); if (d < m) { m = d; b = q; } } if (!b) return; if (m < .75) { this.was = p; this.it = b.kid; b.dash = 0; return; } this.way(p, b.x, b.z, o); o.v = 2.75; return; }
    if (!p.to || hyp(p.to.x - p.x, p.to.z - p.z) < .6 || (p.dash = (p.dash || 0) - dt) < -5) { for (let i = 0; i < 12; i++) { const a = rnd(0, 6.28), r = rnd(3, 7.4), x = this.yard.x + .2 + Math.cos(a) * r, z = this.yard.z - .2 + Math.sin(a) * r * .8; if (!n.ok(x, z) || !n.clear(p.x, p.z, x, z) || (it.body && hyp(x - it.x, z - it.z) < 3 && i < 9)) continue; p.to = { x, z }; p.dash = 0; break; } p.to ||= { x: p.hx, z: p.hz }; } this.way(p, p.to.x, p.to.z, o); o.v = hyp(it.x - p.x, it.z - p.z) < 4 ? 3.0 : 1.9;
  }
  beast(p, dt, o, d) {
    o.x = o.z = o.v = 0; o.face = null; const R = p.body.rig; if (p.guard) { o.face = d < 4 ? Math.atan2(this.G.hero.x - p.x, this.G.hero.z - p.z) : p.hy; if (d > 4 && R.clips.sit && !R.playing('sit') && (p.wait -= dt) < 0) { p.wait = 9; R.play('sit', { fade: .3 }); } return; }
    if (!p.food && !p.heel) return; if (p.food && ((p.wait -= dt) < 0 || !p.goal)) { p.wait = rnd(16, 30); p.goal = pick([this.by.folk_bjorn, this.by.folk_bess, this.by.folk_nell, this.G.hero, this.G.hero]); } const g = p.heel ? this.by['folk_' + p.heel] : p.goal; if (!g) return; const l = hyp(g.x - p.x, g.z - p.z), near = p.heel ? 1.5 : 1.7; if (l > near + (p.going ? 0 : .8)) { p.going = true; this.way(p, g.x, g.z, o); o.v = Math.min(l > 6 ? 4.6 : 2.4, .7 + (l - near) * .9); } else { p.going = false; o.face = Math.atan2(g.x - p.x, g.z - p.z); if (R.clips.sit && (p.wag = (p.wag ?? 3) - dt) < 0) { p.wag = rnd(8, 14); R.play('sit', { fade: .3 }); } }
  }
  update(dt, real) {
    const G = this.G, h = G.hero, st = G.stage; this.t += dt; this.made = 0; if (this.goTo) this.toShop(h); this.welcomed(h); if (this.shy) { for (const [k, s] of this.shy) k.s = s; this.shy = null; h.body.root.visible = true; } this.f = (this.f || 0) + 1; const far = Math.min(24, st.dist * st.zoom * .66 + 4); let n = 0; for (const p of this.all) p.d = hyp(p.x - h.x, p.z - h.z); this.order = this.f % 20 && this.order ? this.order : this.all.slice().sort((a, b) => a.d - b.d);
    // Clear the close foreground for the blessing. Everyone keeps walking,
    // and the ordinary visibility pass restores them as soon as we cut back.
    const blessing = G.quests?.talk?.blessing && G.conversation?.partner;
    for (const p of this.order) { if (!p.body) continue; if (p.out) { p.body.root.visible = p.seen = false; continue; }          // not here at the moment (a land's only.js says when)
      const pair = G.quests?.talk?.eaves;
      const cast = G.conversation?.partner === p || pair?.a === p || pair?.b === p || p.supper;
      const vis = !p.lent && (!blessing || p === blessing || p.d > 6) && (!!cast || (p.d < far && (st.screen(p.x, 1 + (p.y || 0), p.z, SP), !SP.off))); if (p.body.root.visible !== vis) p.body.root.visible = vis; p.seen = vis; const each = vis ? (n++ < 13 ? 1 : n < 20 ? 2 : 3) : 5; p.due = (p.due || 0) + dt; if ((this.f + p.n) % each) continue; if (n < 16 === !p.body.o.mesh.castShadow) p.body.o.mesh.castShadow = n < 16; this.one(p, Math.min(.12, p.due)); p.due = 0; }
    const s = this.stop, talk = G.quests?.talk;
    if (s?.blessing && !s.given && talk?.blessing === s && talk.L[talk.i]?.bless && !G.quests.still && !talk.departed) {
      s.glow = (s.glow || 0) + real;
      if (s.glow >= .55) s.grant(true);
    }
    this.speak(real); this.place(); this.smoke(dt); this.roofs(real);
  }
  /** A house that stands between the hero and the camera loses everything above the door until he has gone by. */
  roofs(dt) {
    const h = this.G.hero, st = this.G.stage, L = this.A.props, R = Math.max(19, st.dist * .92), up = LIFT.at(h.x, h.z) + .4; for (const p of L) { if (!p.house) continue; const c = Math.cos(p.yaw), n = Math.sin(p.yaw), y0 = up - (p.up || 0); let q = 0; for (let t = .5; t * 1.26 + y0 < p.high && q < 2; t += .5) { const dx = h.x + t * .707 - p.x, dz = h.z + t * .707 - p.z, o = Math.max(Math.abs(dx * c - dz * n) / (p.hx - .2), Math.abs(dx * n + dz * c) / (p.hz - .2)); if (o < 1 && t * 1.26 + y0 < p.high * (1 - .4 * o)) q++; } const on = q > 1, low = 2.7 / p.s, top = p.high / p.s + 1.6, was = p.cut, to = on ? low : top; if (p.cut > top) p.cut = top; p.cut += (to - p.cut) * (1 - Math.exp(-7 * dt)); if (Math.abs(p.cut - was) > .004) (this.torn ||= new Set()).add(p.m); }
    if (this.torn?.size) { for (const [k, H] of this.G.build.herds) if (this.torn.has(H.name)) H.refresh(h.x - 2.5, h.z - 2.5, R, null); this.torn.clear(); }
  }
  smoke(dt) { const h = this.G.hero; for (const [x, y, z] of this.A.town.smoke || []) if (Math.abs(x - h.x) + Math.abs(z - h.z) < 26 && Math.random() < dt * 3.2) this.G.fx.p.one({ x: x + rnd(-.1, .1), y, z: z + rnd(-.1, .1), vx: rnd(.1, .5), vy: rnd(.7, 1.2), vz: rnd(-.3, .1), s: rnd(.35, .6), s1: rnd(1.6, 2.4), c: [.20, .22, .30], a: .26, life: rnd(2.6, 4.2), t: [1, 2, 3], add: 0, d: .4, weak: true }); }

  // ------------------------------------------------------------------------------------------- a hand on them
  tap(px, py) { const st = this.G.stage; let b = null, m = 46; for (const p of this.all) { if (!p.shop || !p.seen) continue; for (const y of [.5, 1.3]) { st.screen(p.x, y, p.z, SP); const k = innerWidth / st.w, d = hyp(SP.x * k - px, SP.y * k - py); if (d < m) { m = d; b = p; } } } if (!b) return false; this.goTo = b; this.G.input.to = null; this.G.sound('ui', b.x, b.z, .4); this.stop = null; return true; }
  /** Somebody to trade with close by, for a hand with no finger on the picture. */
  near() { const h = this.G.hero; let b = null, m = 7; for (const p of this.all) { if (!p.shop || !p.seen) continue; const d = hyp(p.x - h.x, p.z - h.z); if (d < m) { m = d; b = p; } } if (!b) return false; this.goTo = b; this.G.input.to = null; this.stop = null; this.G.sound('ui', b.x, b.z, .4); return true; }
  /** The hero walks to whoever was tapped, with auto-play on or off; a stick or a finger elsewhere calls it off. */
  toShop(h) { const p = this.goTo, q = this.spot(p), I = this.G.input; if (I.mx || I.mz || (I.to && I.to.who !== p)) { this.goTo = null; return; } if (hyp(q.x - h.x, q.z - h.z) < .8 || (hyp(p.x - h.x, p.z - h.z) < 1.5 && (!p.smith || p.smith.ready))) { I.to = null; if (p.smith && !p.smith.ready && this.t - (this.here ??= this.t) < 2.5) { h.face?.(p.x, p.z); return; } this.here = undefined; this.open(p); } else I.to ||= { x: q.x, z: q.z, t: 0, who: p }; }
  open(p) { p.shopping = 2.5; p.smith?.drop(); this.goTo = null; this.tagged = p; const h = this.G.hero; h.face?.(p.x, p.z); for (const w of this.words) w.e.remove(); this.words.length = 0; if (this.chat) { this.chat.a.busy = this.chat.b.busy = false; this.chat = null; } if (this.tag) this.tag.style.opacity = 0; this.G.hud?.open?.('shop', p.shop); }
  /** Whoever is being dealt with, seen close, while everything else holds its breath and the hero is not in the picture. */
  pose(dt) { const p = this.tagged, b = p?.body; if (!b) return; if (p.smith) { if (p.now !== 'talk') this.turnTo(p, 'talk'); } else this.deal(p, dt); const s = b.st; p.yaw += wrap(this.G.stage.yaw + (this.G.stage.orbit || 0) + (this.G.stage.w > this.G.stage.h ? .17 : 0) - p.yaw) * (1 - Math.exp(-6 * dt)); s.yaw = p.yaw; s.vx = s.vz = 0; s.look = this.G.stage.yaw + (this.G.stage.orbit || 0) + .1; b.root.visible = true; this.G.hero.body.root.visible = false; if (!this.shy) { this.shy = (this.G.hero.wornShow?.own || []).map(([, k]) => [k, k.s]); for (const q of this.shy) q[0].s = 0; } b.update(dt); p.smith?.put(); this.G.vfx.update(dt); }
  /** Across the whole town, and not in a hurry. */
  stroll(h, q) { const o = this.vo ||= { x: 0, z: 0 }; this.way(h, q.x, q.z, o); o.x *= .8; o.z *= .8; return o; }
  spot(p) { return p.spot ||= this.G.nav.free(...p.at, 4) || { x: p.at[0], z: p.at[1] }; }
  /** What a hero does here when nobody is holding the reins: business first, in the order the street runs, then the portal. */
  /** Is somebody at arm's length whom the hero has business with anyhow? Then now, and not thirty metres later. Only the captain is seen last (he names the way), and nothing is hammered before what is to be hammered has been bought. */
  beside(h) {
    if (this.stop) return !!this.stop.near9; const buys = this.list.some((e) => /^(armor|weapons|gamble)$/.test(e.who)), i = this.list.findIndex((e) => { const p = this.by['npc_' + e.who]; return p?.body && e.who !== 'captain' && !(buys && /^(upgrade|enchant|socket|gems)$/.test(e.who)) && hyp(p.x - h.x, p.z - h.z) < 4; }); if (i < 0) return false;
    this.list.unshift(...this.list.splice(i, 1)); this.list[0].near9 = true; return true;
  }
  /** A hand steers, or Auto is off: then nobody sends the hero to the smith, and he would never say his welcome. So whoever comes within a few steps of him is welcomed: he lays his work down and begins (canon reader, round 2). */
  welcomed(h) {
    const Q = this.G.quests, p = this.by.npc_upgrade; let s = this.stop; if (!(h.manual > 0 || !h.save.auto) || h.dead || this.goTo || !Q?.ready || !Q.calm || Q.talk || !p?.body || (s && (!s.blessing || s.done))) return; const d = hyp(p.x - h.x, p.z - h.z), i = s ? 0 : this.list.findIndex((e) => e.blessing); if (i < 0 || d > 7) return;
    if (!s) s = this.stop = { ...this.list.splice(i, 1)[0], t: 0 }; p.shopping = 1.2; if (d > 4.5 || (p.smith && !p.smith.ready)) return; s.p = p; s.here = true; h.face(p.x, p.z); this.bless(h, p, s);
  }
  bless(h, p, s) {
    if (s.done) return null;
    s.done = true;
    const G = this.G, Q = G.quests, weapon = h.save.gear.weapon;
    if (!weapon || weapon.up || this.S.blessed) { this.stop = null; return null; }
    s.grant = (show) => {
      if (s.given || this.gone || this.stop !== s || weapon !== h.save.gear.weapon) return;
      s.given = true;
      s.result = s.go();
      if (!s.result) return;
      G.sound('metal', h.x, h.z, .48);
      G.hud?.dirty?.(); Q?.save?.();
      if (show && p.body && h.body && hyp(h.x - p.x, h.z - p.z) < 5) this.gild(p, h);
    };
    const done = () => {
      if (this.gone || this.stop !== s) return;
      s.grant(false); // A skip must still deliver the promised upgrade.
      if (s.result) this.say(h, s.result, 2.6, true);
      this.stop = null;
    };
    if (!Q?.ready || !Q.say || !p.body) done();
    else Q.say([
      { say: 'There you are!', act: 'wave' },
      { say: "You walked in! On your own two feet! Oh, that's marvellous!", act: 'cheer' },
      ['hero', "Have we met?"],          // they have. He cannot lie, so he says who he is instead
      { say: "Homunculus the Proud, blacksmith and paladin! The Light hasn't said no.", act: 'talk' },
      { say: "And you're our new adventurer! Welcome to Herrington Hollow!", act: 'wave' },
      ['hero', "I woke up without a memory. I'd have remembered that scarf."],
      { say: "Then it's all news to you! The bread, the forge, me. Start with me.", act: 'both' },
      ['hero', "Are you this pleased to see everyone?"],
      { say: "Everyone who gets up! Er. How are the boots?", act: 'clap', then: ['face', .9] },          // his one slip. That it was he who went up in the morning is told in l_tuesday
      ['hero', "One foot's cold."],          // he remembers it after h_boots: "Which foot did you say was cold?"
      { say: "I'll see to that! Weapon first, though. Hold still while I bless it.", act: 'agree' },
      { say: "It hits harder after. Nobody's pleased to see you down in the Ruined Temple.", act: 'weighs' },
      ['hero', "What do I owe you?"],
      { say: "Nothing! Just walk back in through that gate. I'll be the one shouting.", bless: true },
    ], { hold: true, dflt: p.id, partner: p, blessing: s, done });
    return null;
  }
  gild(p, h) {
    const G = this.G, a = p.body.at(p.smith ? 'index1L' : 'handL'), b = new THREE.Vector3(), tip = new THREE.Vector3();
    if (h.body.blade('R', b, tip)) b.lerp(tip, .35);
    else h.body.at('chest', b);
    G.vfx.light(b.x, b.y, b.z, 'holy', 9, 2.8, .5);
    G.fx.p.one({ x: a.x, y: a.y, z: a.z, s: .24, s1: .05, c: [3, 1.4, .35], life: .46, t: T.flare });
    for (let i = 0; i < 16; i++) {
      const t = .38 + i * .024;
      G.fx.p.one({ x: a.x, y: a.y, z: a.z, vx: (b.x - a.x) / t + rnd(-.16, .16),
        vy: (b.y - a.y) / t + t * 2, vz: (b.z - a.z) / t + rnd(-.16, .16),
        s: .105, s1: .045, c: [5, 2.6, .8], a: 1, life: t + .05, t: i % 3 ? T.spark : T.glow, g: 4 });
    }
  }
  errand(h, dt) {
    if (this.goTo) return null; if (h.manual > 0) { this.idle = 5; return null; } if (this.list[0]) this.hurry(this.by['npc_' + this.list[0].who]); if ((this.idle = (this.idle || 0) - dt) > 0) return null; this.out = (this.out || 0) + dt; const s = this.stop ||= this.list.length ? { ...this.list.shift(), t: 0 } : null;
    if (!s) { if (!this.packed) { this.packed = true; if (this.outfit() && this.list.length) return null; } this.G.aim = 'To the portal'; const q = this.G.portal; return q ? this.stroll(h, q) : null; } const p = s.p ||= this.by['npc_' + s.who], q = this.spot(p); this.hurry(p); this.G.aim = `To ${p.name.replace(/,? the .*/, '')}`; if (hyp(q.x - h.x, q.z - h.z) > .8 && !s.here) return this.stroll(h, q); if (!s.here) { s.here = true; s.x = h.x; s.z = h.z; s.now = typeof s.does === 'function' ? s.does() : s.does; } h.face(p.x, p.z); if (!p.body && (s.look = (s.look || 0) + dt) < 3) return null; /* nobody trades with an empty place */ p.shopping = 1.2; if (p.smith && !p.smith.ready && (s.wait = (s.wait || 0) + dt) < 6) return null;
    if (s.blessing) {
      if (p.body && p.smith && !p.smith.ready) { p.smith.drop(); return null; }
      return this.bless(h, p, s);
    }
    s.t += dt; if (s.t > .5 && !s.done) { s.done = true; const [line, gold] = [s.go()].flat(); if (line) { this.say(h, line, 3.4, true); this.G.sound(s.snd || 'coin', h.x, h.z, .5); if (gold) this.G.float(h.x, .9, h.z, gold, '#ffd76a', 17); this.G.hud?.dirty(); if (s.after) s.after(this.G); } } if (s.done && !s.farewell && s.t > (s.secs || 6.4) - 2) {
      s.farewell = true;
      const bye = this.G.audio?.field?.remark(p.id, null, /^farewell$/);
      if (bye && !this.G.audio.spoken && !this.G.quests?.talk && !this.G.speaker?.now) this.say(p, bye, 2, true);
    }
    if (s.t > (s.secs || 6.4)) this.stop = null; return null;
  }
  /** By hand the portal asks where to; alone the hero knows. True: it has been seen to. */
  leave() { const G = this.G, h = G.hero, s = h.save; if (s.auto && !(h.manual > 0)) { G.chosen = { id: bound(s, G.place.id).to.id }; return false; } G.portal.used = false; G.portal.t = -4; G.hud?.open('map'); return true; }
}
