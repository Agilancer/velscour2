// How the people of the towns stand when they do nothing: tired, on one leg, and with a job for each hand. Nobody here waits for a fight.
// Under everything lies a free recording of somebody who just stands (assets/motion/folk.bin: Mesh2Motion, CC0, brought over by tools/motion/rokoko.py); from it come breath and small life. Hips and boots, trunk and arms are told here, one line a person.
// A line: [side, job of the hand over the leg he stands on, job of the other hand, { … }]
//   side   1: he stands on his left leg, -1: on his right
//   job    a word of HANDS, or [upper arm, forearm, hand] as directions [out, up, ahead] seen from his own breast, or null: the arm is the recording's
//   T      seconds of one round; the weight goes over after half of it (12 to 16: a shift every six to eight seconds)
//   idle   the recording(s) in the set `folk`, without the word idle (left out: dealt by his name): 'a', 'subtle', 'shakeoff' (rolls his neck), 'confused' (scratches his head)
//   walk   'relaxed', 'female', 'formal', 'injured'                 old: so many degrees he stoops             up: so many degrees he stands prouder
//   free   where the leg that carries nothing is: 'ahead', 'aside', 'behind', 'crossed'                    lean 1: how far the hip goes out     step 1: how far the free foot stands off
//   head   [down, to the side he stands on, aslant] on top             go: both hands stay at their job while he walks (a sack is held, a cloak is held shut)
//   pose   channels of rig.js that win over all of this                then: what the second half of the round adds
import { poise } from '../own/kit.js';
import { dice } from '../dice.js';

/** What a hand can be busy with. */
export const HANDS = {
  hang: [[.17, -.97, .10], [.02, -.95, .30], [.02, -.96, .26]],
  loose: [[.22, -.96, -.06], [.06, -.90, .42], [.04, -.90, .42]],
  hip: [[.60, -.74, -.32], [-.60, -.62, .50], [-.50, -.42, .76]],          // the palm on the hip bone, the elbow out and back
  fist: [[.66, -.72, -.18], [-.66, -.66, .36], [-.90, -.38, .20]],         // the back of the fist against the hip
  back: [[.42, -.76, -.50], [-.62, -.62, -.48], [-.86, .10, -.50]],        // in the small of the back, where it hurts
  behind: [[.30, -.88, -.36], [-.68, -.58, -.44], [-.94, -.24, -.24]],     // hands held behind him
  belt: [[.40, -.90, -.14], [-.58, -.60, .55], [-.42, -.84, .34]],         // the thumb behind the buckle
  thigh: [[.24, -.95, .16], [-.16, -.90, .40], [-.10, -.93, .36]],
  apron: [[.30, -.92, .24], [-.42, -.62, .66], [-.34, -.88, .34]],         // wiped, and left there
  clasp: [[.24, -.95, .20], [-.56, -.46, .69], [-.74, -.60, .30]],         // one hand in the other, low before him
  over: [[.26, -.94, .22], [-.55, -.38, .74], [-.80, -.46, .38]],          // the hand that lies on top
  sleeve: [[.24, -.94, .24], [-.86, .02, .51], [-.98, .02, .18]],          // each hand in the other sleeve
  breast: [[.24, -.92, .32], [-.70, .42, .58], [-.80, .50, .34]],          // laid on the breastbone
  collar: [[.26, -.90, .34], [-.52, .70, .49], [-.60, .76, .26]],          // holds shut what is open at the throat
  strap: [[.30, -.93, .20], [-.30, .86, .40], [-.72, .66, -.20]],           // hangs on the strap over the shoulder
  chin: [[.10, -.74, .66], [-.55, .83, .04], [-.48, .84, -.24]],
  prop: [[.24, -.90, .36], [-.84, .10, .53], [-.98, .10, .14]],            // carries the elbow of the hand at the chin
  hug: [[.26, -.87, .42], [-.84, .20, .50], [-.94, .28, .10]],             // round himself, for the cold
  cup: [[.24, -.93, .28], [-.34, .10, .94], [-.10, .99, .10]],             // R holds something that must not spill
  sag: [[.20, -.97, .12], [.06, -.97, .22], [.05, -.86, .50]],             // R holds something heavy, its head down beside the shin
  pole: [[.34, -.91, .24], [.14, -.60, .79], [.03, .997, .05]],            // a long thing stands on the ground beside him, and he leans on it
  light: [[.30, -.94, .14], [.22, .12, .97], [.16, .10, .98]],             // a lantern, low enough to see one's own boots by
  pail: [[.30, -.93, .20], [.14, -.46, .88], [.16, -.20, .96]],            // a pail, a jar, a net
  taper: [[.28, -.93, .24], [-.10, .06, .99], [.02, .98, .16]],            // a candle before the breast
  shoulder: [[.34, -.93, .12], [-.26, .86, .44], [.12, .20, -.97]],         // R: it lies on the shoulder
};
const H = HANDS, FREE = { ahead: [.04, 0, .30], aside: [.17, 0, .10], behind: [.08, 0, -.26], crossed: [-.10, 0, .26] }, HEEL = { ahead: 0, aside: 3, behind: 14, crossed: 5 };

export const FOLK_LINES = {
  // ---- who keeps a shop
  npc_alchemist: [1, 'apron', 'collar', { old: 11, walk: 'injured', T: 15, free: 'aside', head: [-6, 0, 5] }],          // sixty years over a cauldron, and cold all the same
  npc_armor: [-1, 'fist', 'belt', { up: 3, free: 'aside', T: 12, walk: 'relaxed' }],          // she lifted the stable: she has nothing to prove
  npc_captain: [1, 'fist', 'loose', { up: 2, free: 'ahead', T: 14, walk: 'formal', head: [3, -6, 0] }],          // an old soldier who has nobody left to salute
  npc_chorus: [-1, 'clasp', 'over', { free: 'behind', T: 15, walk: 'female', head: [2, 6, 7] }],          // waits for thirty-nine voices to come in
  npc_enchant: [1, 'sleeve', 'collar', { free: 'crossed', T: 14, walk: 'female', head: [2, -10, 4] }],          // holds the veil shut
  npc_gamble: [-1, 'hip', 'breast', { up: 5, free: 'ahead', lean: 1.35, T: 12, head: [-3, 8, 9] }],          // a hand on his heart, for he has never cheated
  npc_gems: [1, 'prop', 'chin', { free: 'crossed', T: 13, head: [4, -6, 7] }],          // is it real? everything is real, friend
  npc_infernal: [-1, 'strap', 'belt', { old: 4, free: 'ahead', T: 16, walk: 'injured', head: [0, 0, 0], go: 1 }],          // the whole shop hangs from his shoulders
  npc_smith: [1, 'fist', 'belt', { free: 'ahead', T: 14, lean: .9 }],
  npc_socket: [1, 'sleeve', 'chin', { old: 7, free: 'ahead', T: 15, walk: 'formal', head: [-2, 10, 6] }],          // looks at people as at something in a glass case
  npc_upgrade: [-1, 'belt', 'loose', { free: 'aside', T: 14, up: 2 }],
  npc_weapons: [1, 'prop', 'hug', { free: 'ahead', T: 13, head: [0, 8, 3] }],          // arms folded: go on, tell me what is wrong with it
  // ---- the gate and the watch
  folk_gorm: [1, 'belt', 'hang', { free: 'ahead', T: 14, head: [0, -8, 0] }],          // all quiet, for now
  folk_hale: [-1, 'hang', 'fist', { free: 'aside', T: 13, walk: 'formal' }],
  folk_brina: [1, 'hip', 'collar', { free: 'ahead', T: 12, walk: 'female' }],          // the road warden, and the wind on the road
  folk_ulf: [-1, 'hip', 'hip', { free: 'aside', T: 14, old: 3, lean: 1.1 }],          // gets his breath back after the last sack
  folk_dain: [1, 'hip', 'hang', { free: 'aside', T: 14, pose: { aR: HANDS.shoulder[0], fR: HANDS.shoulder[1], hR: HANDS.shoulder[2] } }],          // the mallet over his shoulder: the wall can wait
  folk_mira: [-1, 'hip', 'thigh', { free: 'ahead', T: 12, walk: 'female', head: [0, -10, 0] }],
  folk_maeve: [1, 'apron', 'hip', { free: 'ahead', T: 13, walk: 'female' }],
  folk_kestrel: [-1, 'belt', 'loose', { free: 'crossed', T: 15, walk: 'relaxed', head: [2, 0, 7] }],          // it is always dusk, he is very tired
  // ---- the square
  folk_marta: [1, 'hip', 'apron', { free: 'aside', T: 12, walk: 'female' }],
  folk_zahra: [-1, 'collar', 'hip', { free: 'ahead', T: 13, walk: 'female', lean: 1.2 }],
  folk_nell: [1, 'fist', 'fist', { free: 'aside', T: 12, walk: 'female', head: [0, 6, 5] }],          // yes, it is fresh
  folk_greta: [-1, 'hang', 'hip', { free: 'ahead', T: 13, walk: 'female', pose: { aR: HANDS.sag[0], fR: HANDS.sag[1], hR: [.06, -.80, .60] } }],          // the mallet hangs from a long arm
  folk_bramble: [1, 'collar', 'clasp', { old: 12, free: 'ahead', T: 14, walk: 'injured', head: [-4, -8, 9] }],          // listens to a well
  folk_tobin: [-1, 'hang', 'belt', { old: 7, free: 'ahead', step: .7, T: 15, walk: 'injured' }],          // that leg was off twice
  folk_greener: [1, 'hip', 'hang', { free: 'aside', T: 8, lean: 1.3, idle: ['a', 'confused'], head: [-4, 0, 8] }],
  folk_grinner: [-1, 'loose', 'breast', { free: 'ahead', T: 8, lean: 1.2, head: [-4, -6, -6] }],
  folk_gobble: [1, 'fist', 'fist', { free: 'ahead', T: 9, up: 3, lean: 1.2 }],
  folk_pip: [-1, 'clasp', 'over', { free: 'crossed', T: 9, walk: 'female', lean: 1.2, head: [-3, 0, 9] }],          // has done nothing, and it was not her
  // ---- the inn
  folk_bastian: [1, 'belt', 'belt', { free: 'ahead', T: 14 }],
  folk_varric: [-1, 'fist', 'hang', { free: 'ahead', T: 15, up: 2, walk: 'formal' }],
  folk_halvard: [1, 'hug', 'prop', { free: 'behind', T: 13, old: 3 }],          // he does not feel the cold; he holds himself all the same
  folk_ysabet: [-1, 'prop', 'breast', { free: 'behind', T: 14, walk: 'female', head: [0, 6, 4] }],
  folk_perrin: [1, 'prop', 'chin', { free: 'ahead', T: 14, old: 6 }],          // takes your measure
  folk_cassius: [-1, 'hang', 'belt', { free: 'ahead', T: 14, walk: 'formal' }],
  folk_bjorn: [1, 'belt', 'hang', { free: 'aside', T: 11, lean: 1.3, pose: { aR: HANDS.cup[0], fR: HANDS.cup[1], hR: HANDS.cup[2] }, then: { chest: [0, 0, 5] } }],          // not drunk: the town is leaning
  // ---- the manor
  folk_edric: [1, 'fist', 'breast', { free: 'ahead', T: 15, up: 4, walk: 'formal' }],          // still a king, from the waist up
  folk_elowen: [-1, 'clasp', 'over', { free: 'behind', T: 15, up: 3, walk: 'female', head: [2, 4, 4] }],
  folk_aldric: [1, 'hang', 'belt', { free: 'aside', T: 15, walk: 'formal' }],
  folk_elsabet: [-1, 'over', 'clasp', { free: 'aside', T: 14, up: 2, walk: 'formal' }],          // at ease, as the drill book means it
  folk_isolde: [1, 'hip', 'loose', { free: 'behind', T: 12, walk: 'female', lean: 1.2, head: [0, -8, 6] }],
  folk_rowan: [-1, 'hip', 'breast', { free: 'ahead', T: 12, up: 3, lean: 1.2 }],          // has composed an ode
  folk_agnes: [1, 'over', 'clasp', { free: 'behind', T: 16, up: 2, walk: 'female' }],
  folk_halric: [-1, 'collar', 'belt', { free: 'ahead', T: 15 }],
  // ---- the scholars
  folk_odo: [1, 'prop', 'chin', { free: 'ahead', T: 14 }],          // that pin is me
  folk_zebulon: [-1, 'prop', 'chin', { free: 'ahead', T: 16, old: 8, walk: 'injured', head: [-4, 6, 4] }],          // a beard is there to be stroked
  folk_tomas: [1, 'strap', 'loose', { free: 'aside', T: 13, old: 3 }],
  folk_ottilie: [-1, 'hang', 'strap', { free: 'ahead', T: 14, old: 3 }],
  folk_lisandra: [1, 'prop', 'collar', { free: 'aside', step: .3, T: 14, walk: 'female' }],
  folk_marrin: [-1, 'belt', 'hang', { free: 'ahead', step: .3, T: 14 }],
  // ---- the lanes
  folk_quill: [1, 'apron', 'apron', { free: 'ahead', T: 13, old: 8 }],          // tallow never comes off
  folk_hilda: [-1, 'hug', 'prop', { free: 'ahead', T: 13, walk: 'female', head: [2, 0, 6] }],
  folk_bess: [1, 'fist', 'apron', { free: 'aside', T: 12, walk: 'female', lean: 1.15 }],
  folk_finn: [-1, 'hang', 'hip', { free: 'ahead', step: .7, T: 11, lean: 1.1, idle: ['a', 'shakeoff'], old: 3 }],          // leans on whatever there is, even on nothing
  folk_ferris: [1, 'thigh', 'belt', { free: 'aside', T: 13, old: 6 }],
  folk_wenna: [-1, 'strap', 'hang', { free: 'ahead', T: 12, walk: 'relaxed' }],          // the post
  folk_tam: [1, 'hang', 'hang', { free: 'aside', T: 14, old: 5, idle: ['a', 'confused'] }],
  folk_emmet: [-1, 'hug', 'prop', { free: 'ahead', T: 15, old: 4 }],          // measures you with his eyes: he has the wood already
  folk_rosette: [-1, 'loose', 'hip', { free: 'behind', T: 13, walk: 'female' }],
  folk_rowena: [1, 'strap', 'apron', { free: 'ahead', T: 13, walk: 'female' }],
  folk_ilse: [-1, 'hip', 'collar', { free: 'aside', T: 12, walk: 'female' }],
  // ---- the church, and who is going to be buried by it
  folk_agatha: [1, 'clasp', 'over', { free: 'aside', T: 16, old: 7, walk: 'formal' }],
  folk_cael: [-1, 'sleeve', 'sleeve', { free: 'ahead', T: 15, old: 3, walk: 'formal' }],          // each hand in the other sleeve
  folk_averil: [-1, 'belt', [[.38, -.90, .20], [.06, -.62, .78], [.04, -.40, .92]], { free: 'ahead', T: 15 }],          // the briar arm a little away from her, for it is alive
  // ---- Bellmourn: half deaf, and cold
  folk_bellm_anders: [1, 'hang', 'collar', { free: 'aside', T: 13 }],
  folk_bellm_gudrun: [-1, 'hip', 'apron', { free: 'ahead', T: 14, walk: 'female' }],
  folk_bellm_matthis: [1, 'belt', 'hang', { free: 'ahead', T: 16, old: 9, walk: 'injured' }],
  folk_bellm_signe: [-1, 'hug', 'prop', { free: 'aside', step: .6, T: 11, walk: 'female', old: 4 }],
};

/** Anybody without a line, and whoever is only known by a number. */
export const ANY = [[1, 'hip', 'hang', { free: 'aside' }], [-1, 'belt', 'loose', { free: 'ahead' }], [1, 'clasp', 'over', { free: 'behind' }], [-1, 'behind', 'behind', { free: 'ahead' }], [1, 'hang', 'strap', { free: 'aside' }], [-1, 'fist', 'thigh', { free: 'ahead' }], [-1, 'loose', 'belt', { free: 'aside' }]];

/** The people of the three rests (townsfolk in quickfolk.js) have bodies and recordings of their own; this is how they stand, in the words of carriage.js. [side, right hand, left hand, { … as above }] */
const RESTS = {
  // Lanternrest
  v_rest_corvin: [1, 'light', 'strap', { free: 'ahead', head: [2, 8, 4] }], v_rest_mabbe: [-1, 'pole', 'pail', { free: 'aside', old: 6 }], v_rest_ysolde: [1, 'taper', 'collar', { free: 'behind', head: [4, 0, 6] }], v_rest_pike: [-1, 'sag', 'hip', { free: 'ahead', up: 2, head: [0, 8, 8] }],
  v_rest_garrick: [1, 'sag', 'belt', { free: 'aside', old: 3 }], v_rest_wren: [-1, 'pole', 'hip', { free: 'crossed', lean: 1.2 }], v_rest_jen: [1, 'pole', 'back', { free: 'ahead', old: 11 }],
  // the quay of the ninth bell
  v_quay_wick: [-1, 'taper', 'thigh', { free: 'ahead', head: [3, 4, 5] }], v_quay_tongue: [1, 'sag', 'belt', { free: 'aside', old: 5 }], v_quay_plumb: [-1, 'sag', 'hang', { free: 'aside', old: 4 }], v_quay_ink: [1, 'sag', 'pail', { free: 'ahead', lean: 1.2 }],
  v_quay_hatch: [-1, 'hip', 'pail', { free: 'ahead', old: 3 }], v_quay_lay: [1, 'chin', 'prop', { free: 'ahead', old: 3 }], v_quay_dawn: [-1, 'sag', 'light', { free: 'behind', old: 4 }], v_quay_late: [1, 'pole', 'pail', { free: 'aside', old: 9 }], v_quay_wed: [-1, 'collar', 'pail', { free: 'behind', old: 3, head: [2, 0, 8] }],
  // the oasis
  v_awn_quench: [1, 'hang', 'pole', { free: 'aside', lean: .7, old: 4 }], v_awn_ibb: [-1, 'sag', 'hip', { free: 'aside', lean: .6, step: .4 }], v_awn_lensman: [1, 'clasp', 'over', { free: 'aside', old: 9 }], v_awn_sawney: [-1, 'sag', 'fist', { free: 'ahead' }],
  v_awn_moll: [1, 'pole', 'back', { free: 'ahead', old: 4 }], v_awn_ossa: [-1, 'sag', 'apron', { free: 'aside', old: 5 }], v_awn_vessel: [1, 'breast', 'prop', { free: 'behind', head: [6, 0, 5] }], v_awn_dyer: [-1, 'pole', 'hip', { free: 'ahead', lean: 1.2 }],
};
const UNDER = [['a'], ['subtle']];
const add = (a = [0, 0, 0], b = [0, 0, 0]) => a.map((v, i) => +(v + b[i]).toFixed(3)), flip = (v) => [v[0], -v[1], -v[2]];
/** tool: what he has in his right hand by birth hangs from it, unless his line says how he carries it; `true`: he was lent something, and the clip that uses it says how (quest/wayside.js).
 *  The line of somebody, worked out: what DEF of live/folk.js lays over the definition of a plain man. */
export function manner(name, n = 0, tool, told) {
  const [s, near, far, o = {}] = told || FOLK_LINES[name] || ANY[n % ANY.length], d = dice(name || 'n' + n, 5), j = (v, k = .12) => v * (1 - k + 2 * k * d()), N = s > 0 ? 'L' : 'R', F = s > 0 ? 'R' : 'L', turn = (v) => (s > 0 ? v : flip(v)), lean = (o.lean ?? 1) * j(1, .1), old = (o.old || 0) - (o.up || 0), free = FREE[o.free || 'ahead'];
  const stance = { root: [.078 * s * lean, -.012 - old * .0006, 0], hips: turn([0, -7 * lean, 7.5 * lean]), ['k' + N]: [-.04, 0, -.04], ['k' + F]: free.map((v) => j(v, .1) * (o.step ?? 1)) }, A = {}, B = {};
  // trunk: hips up over the leg that carries, the shoulder over it down, and the head level again
  A.spine = turn([old * .4, 2, -5 * lean]); A.chest = turn([old * .6, 6, -5.5 * lean]); A.neck = turn([old * .1, 0, 2]); A.head = add(turn([-old * .75, 2, 3.5 * lean]), turn(o.head || [0, 0, 0]));
  // the other half of the round: the weight comes in off that hip and nearly over to the other, the shoulders follow, and he looks elsewhere
  B.root = [-.090 * s * lean, .006, .004]; B.hips = turn([0, 6, -7.5 * lean]); B.spine = add(A.spine, turn([0, 0, 5.5 * lean])); B.chest = add(A.chest, turn([1.5, -7, 6 * lean])); B.neck = A.neck; B.head = add(A.head, turn([1, j(-15, .4), -4]));
  for (const [q, job] of [[N, near], [F, far]]) { const P = q === 'R' && tool && !o.pose?.hR ? (tool === true ? null : H.sag) : typeof job === 'string' ? H[job] : job; if (P) ['a', 'f', 'h'].forEach((c, i) => { A[c + q] = P[i]; B[c + q] = P[i].map((v, k) => v + (d() - .5) * [.05, .04, .08][i] * (k === 0 ? .6 : 1)); }); }
  for (const c in o.pose) if (c in stance) stance[c] = o.pose[c]; else A[c] = B[c] = o.pose[c]; for (const c in o.then) B[c] = add(A[c], o.then[c]);
  const I = [o.idle || UNDER[Math.floor(d() * UNDER.length)]].flat().map((q) => 'folk/idle-' + q), w = o.walk || 'relaxed';
  return { stance, poise: poise(o.T || j(13.5, .1), A, B, s > 0 ? [0, HEEL[o.free || 'ahead']] : [HEEL[o.free || 'ahead'], 0], .6), moves: { idle: I, walk: 'folk/walk-' + w, rest: j(.8, .12), keep: { root: [.9, 0, 0], hips: [.9, 0, 0], kL: [.5, 0, 0], kR: [.5, 0, 0], ...(o.go ? { arms: [0, .8, .6], fores: [0, .8, .6], hands: [0, .8, .6] } : {}) }, add: old ? { spine: [old * .3, 0, 0], chest: [old * .4, 0, 0], head: [-old * .5, 0, 0] } : {} }, line: o };
}
/** The same for who lives in a land's own town: { name: a line for carriage.js }. */
export const rested = (names) => Object.fromEntries(names.filter((n) => RESTS[n]).map((n) => {
  const [s, R, L, o] = RESTS[n], M = manner(n, 0, false, [s, s > 0 ? L : R, s > 0 ? R : L, o]), A = M.poise.keys.filter(([at]) => at === 0).reduce((a, [, k]) => Object.assign(a, k), {}), stance = { ...M.stance }; for (const c in A) stance[c] = c in stance ? add(stance[c], A[c]) : A[c];
  return [n, { as: 'guard', side: s, stance, T: M.poise.dur, air: 5.2, heel: M.poise.heel, sway: 1.3 }];
}));
