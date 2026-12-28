// How each of the twenty carries himself and what he carries: one line of stand, walk and run a hero, laid over his own file (heroes.js merges it last).
// The rules behind it, hero by hero, with where each was read: docs/briefs/weapons_in_hand.md. What holds for all of them:
//   nobody crouches, nobody stoops, nobody spreads his arms like wings: an upper arm hangs down his side, the elbow is bent, the fist is before the body and not beside it
//   what is heavy is carried near the body or lies on the shoulder; what is long stands upright beside him or lies level along the way he goes; a shield covers the breast
//   the body is the recording's: `keep` (0 recorded, 1 written) is for the arms, because they hold this weapon and no other
// [outwards, up, forwards] for upper arm, forearm and hand; h is where the head or point of the weapon looks.
const HELD = [.95, .95, .92], BODY = { hips: [.5, 0, 0], spine: [.4, .2, .2], chest: [.4, .25, .25], neck: [.5, .3, .3], head: [.5, .4, .3], root: [.3, 0, 0], kL: [.4, 0, 0], kR: [.4, 0, 0] }, UP = { hips: [0, -10, 0], spine: [0, 0, 0], chest: [0, 4, 0], neck: [0, 2, 0], head: [0, 4, 0], root: [0, 0, 0] };
const both = (o = {}) => ({ ...BODY, left: HELD, right: HELD, ...o }), R = (aR, fR, hR) => ({ aR, fR, ...(hR && { hR }) }), Lf = (aL, fL, hL) => ({ aL, fL, ...(hL && { hL }) });

export const BEARING = {
  // mace drawn back over the right shoulder, elbow down, ready to fall; the board before breast and belly
  paladin: { stance: R([.42, -.88, .20], [.26, .46, .85], [.10, .84, -.53]), runPose: R([.46, -.86, .12], [.28, .50, .82], [.14, .76, -.63]), moves: { walk: { f: 'gait/walk' }, keep: { right: [.9, .9, .95] } } },
  // staff planted like a third leg, the open book before his breast, where a man reads
  wizard: { stance: { ...UP, hips: [0, -16, -4], chest: [0, 10, 6], ...Lf([.34, -.90, .28], [-.30, .14, .94]) }, moves: { walk: { f: 'gait/walk-formal' }, keep: both({ right: 1 }) } },
  // a tall gaunt man, not a bent one: the wand low before him, the skull held up on the other palm as if they talked
  necromancer: { ease: .5, stance: { ...UP, hips: [0, -10, 8], chest: [0, 4, -9], ...R([.28, -.95, .14], [.14, -.38, .91], [.12, -.20, .97]), ...Lf([.40, -.84, .36], [.06, .58, .81]) }, runPose: { ...R([.38, -.90, -.24], [.14, -.38, .91], [.25, -.36, .90]), ...Lf([.40, -.89, -.18], [-.06, .49, .86]) }, gait: { crouch: 0, lean: 1, runLean: 8 }, moves: { idle: ['gait/idle-subtle'], add: { chest: [0, 11, -1] }, walk: { f: 'gait/walk' }, keep: both() } },
  // both axes hang heavy in his fists, heads forward; he runs with them half raised, like a man who will use them
  barbarian: { stance: { ...R([.42, -.90, .06], [.24, -.66, .71], [.26, -.40, .88]), ...Lf([.42, -.90, .06], [.24, -.62, .75], [.26, -.36, .90]) }, runPose: { ...R([.46, -.86, -.20], [.26, -.16, .95], [.24, .36, .90]), ...Lf([.46, -.86, -.20], [.26, -.16, .95], [.24, .36, .90]) }, gait: { lean: 3, runLean: 13 }, moves: { idle: ['beast/breathing-idle'], walk: { f: 'gait/walk-large' }, run: { f: 'plain/running' }, keep: { arms: [.85, .6, .85], fores: [.9, .7, .9], hands: 1 } } },
  // spear upright beside him, butt a hand over the ground; level along the forearm when he runs
  dragoon: { stance: R([.40, -.90, .16], [.24, .02, .97], [.04, .99, .10]), gait: { runLean: 12 }, moves: { walk: { f: 'gait/walk' } } },
  // the club stands beside him like a post; the idol before his breast; on the run the club lies over his shoulder
  totem_master: { stance: Lf([.36, -.88, .30], [-.06, .42, .90]), runPose: { ...R([.42, -.86, .28], [.16, .58, .80], [.16, .46, -.87]), ...Lf([.38, -.88, .26], [-.04, .30, .95]) }, moves: { walk: { f: 'gait/walk-large' } } },
  // vom Tag: both fists before the right breast, the blade slanting up and back over the shoulder; his face is free
  death_knight: { ease: .85, stance: R([.44, -.80, .40], [-.12, .34, .93], [.29, .79, -.54]), runPose: R([.47, -.65, .57], [.17, -.29, .94], [.72, -.41, .55]), moves: { walk: { f: 'gait/walk' } } },
  // rod low and forward, the orb over his other palm at the height of his heart
  arcane_sorcerer: { ease: .5, stance: { ...UP, chest: [-3, 4, 0], ...R([.32, -.93, .18], [.22, -.26, .94], [.30, .20, .93]), ...Lf([.43, -.84, .34], [.17, .47, .86]) }, runPose: { ...R([.42, -.90, -.10], [.24, -.30, .92], [.30, .02, .95]), ...Lf([.46, -.84, .28], [.10, .34, .93]) }, moves: { idle: ['gait/spell-simple-idle'], walk: { f: 'gait/walk-formal' }, add: { chest: [-1, -6, 0], head: [-2, 4, 0] }, keep: both() } },
  // she goes on her crook as on a stick and holds the lantern out to see by; old, not folded
  carrion_witch: { ease: 1, stance: { hips: [2, -8, 0], spine: [4, 0, 0], chest: [6, -2, 2], neck: [4, 0, -2], head: [-8, 4, -4], root: [0, 0, 0], ...R([.44, -.80, .40], [.20, .22, .95], [-.17, 1, -.22]), ...Lf([.34, -.66, .67], [.10, .02, .99]) }, gait: { crouch: 0, lean: 2, runLean: 8 }, moves: { idle: ['gait/idle-lantern'], walk: { f: 'gait/walk', b: 'magic/walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, run: { f: 'gait/run-female' }, keep: both({ right: 1 }), add: {} } },
  bard: { gait: { runLean: 12 }, moves: { walk: { f: 'gait/walk-happy' } } },
  // a stout man with his jar on the crook of his arm; the mace swings beside his knee
  slime_lord: { stance: { ...R([.32, -.94, .10], [.22, -.62, .75], [.26, -.46, .85]), ...Lf([.44, -.86, .26], [.08, .10, .99]) }, runPose: { ...R([.42, -.88, -.22], [.26, -.40, .88], [.28, .04, .96]), ...Lf([.46, -.84, .28], [.12, .20, .97]) }, gait: { lean: 1, runLean: 9 }, moves: { idle: ['gait/one-hand-weapon-idle'], walk: { f: 'gait/walk-large' }, add: {}, keep: both() } },
  // one boomerang ready beside the hip, the other low before her; elbows at her side
  boomerang_knight: { ease: 1, stance: { ...UP, kL: [.02, 0, .10], kR: [.03, 0, -.08], ...R([.36, -.92, .06], [.22, .18, .96], [.26, .86, .44]), ...Lf([.34, -.93, .05], [.10, -.28, .95], [.20, .50, .84]) }, runPose: { ...R([.44, -.84, .15], [.22, .26, .94]), ...Lf([.44, -.84, -.40], [.22, -.29, .92]) }, moves: { add: {}, keep: { ...BODY, arms: [.95, .7, .6], fores: [.95, .8, .7], hands: [.95, .9, .9] } } },
  // the lance couched under his arm, the door of a shield before him and not beside him, upright on the run as well
  lancer: { stance: { ...UP, ...Lf([.40, -.91, .05], [.12, -.72, .68]), sh: [76, -3, -8] }, runPose: { ...Lf([.30, -.84, .45], [-.42, .04, .91]), sh: [-23, -12, -9] } },
  // staff upright at every step; on the run level along his forearm, the lotus foremost
  monk: { stance: R([.36, -.92, .16], [.20, .02, .98], [.02, 1, .04]), runPose: R([.40, -.90, -.16], [.18, -.20, .96], [.08, .34, .94]) },
  gunner: { moves: { walk: { f: 'gait/walk' } } },
  ranger: { ease: 1.15, moves: { walk: { f: 'gait/walk-female' } } },
  // the owner: "Why is the dragon knight crouching when she walks?" Tall over the rim of her shield, at every pace
  dragon_knight: { moves: { idle: ['gait/idle-shield'], add: { chest: [0, 0, -12], neck: [-2, 0, 2], head: [-3, 0, 3] }, walk: { f: 'gait/walk' } } },
  ninja: {},
  rogue: { stance: Lf([.36, -.90, .22], [.10, -.10, .99], [.02, .12, .99]), runPose: Lf([.40, -.90, -.10], [.14, -.34, .93], [.06, -.20, .98]), gait: { lean: 3, runLean: 10 }, moves: { keep: { left: [.9, .85, .8] }, walk: { f: 'gait/walk' } } },
  // rapier low and forward, the cup before his breast where he can smell it, and a walk like a count
  vampire: { stance: Lf([.34, -.88, .34], [.10, .30, .95]), runPose: Lf([.40, -.88, .26], [.12, .24, .96]), moves: { walk: { f: 'gait/walk-formal' } } },
};

// ---------------------------------------------------------------------------------------------- and nobody sits down in a deed
const foot = (v) => v && [v[0] * .45, v[1], v[2] * .80], DONE = new WeakSet();
const up = (K) => K.map(([t, p, ...e]) => { const o = { ...p }; if (o.root) o.root = [o.root[0], o.root[1] < 0 ? o.root[1] * .72 : o.root[1], o.root[2] * .85]; for (const c of ['kL', 'kR']) if (o[c]) o[c] = foot(o[c]); for (const c of ['hips', 'spine', 'chest', 'neck', 'head']) if (Array.isArray(o[c])) o[c] = [o[c][0] * (c === 'chest' ? .8 : .42), ...o[c].slice(1)]; return [t, o, ...e]; });
const one = (c) => { const d = c && typeof c === 'object' && !c.deep && !DONE.has(c) && Object.getOwnPropertyDescriptor(c, 'keys'); if (!d || !d.configurable) return; let K; DONE.add(c); Object.defineProperty(c, 'keys', { enumerable: true, configurable: true, get: () => (K ||= up((d.get ? d.get() : d.value) || [])) }); };
/** Typed deeds were written folded up: hips down half a leg, boots a metre apart, back bent and the head thrown back to see. All of them come up by a quarter and stand on two boots under the hips; of the bow not half is left. What lies on the floor keeps its numbers, and what is meant to be deep says `deep: true`. */
export function upright(W) { for (const k in W.clips) if (!/^(die|pray|wake)/.test(k)) one(W.clips[k]); for (const k in W.skills) [W.skills[k]].flat().forEach(one); for (const k in W.signs) one(W.signs[k]); return W; }

/** How he shifts his weight (poise) says nothing about an arm the bearing has placed: the weapon stays where it is carried. `ease`: how much of the hip thrown out to one side is left. */
const eased = (P, B) => P && { ...P, keys: P.keys.flatMap(([t, p, ...e]) => { const o = {}; for (const c in p) if (!(c in (B.stance || {})) || !/^([afh][LR]|sh)$/.test(c)) o[c] = c === 'root' ? [p[c][0] * (B.ease ?? .75), p[c][1], p[c][2]] : /^(hips|spine|chest|neck|head)$/.test(c) ? p[c].map((v) => v * (B.ease ?? .75)) : p[c]; return Object.keys(o).length ? [[t, o, ...e]] : []; }) };

// The recorded walks go wide, each by as much as its man did: how far each ankle is from the middle on top of it, in leg lengths (stance.mjs: 12 to 26 cm from boot to boot, whoever is stout or swaggers a little more)
const TRACK = { paladin: .085, wizard: .062, barbarian: -.05, dragoon: .073, totem_master: -.055, arcane_sorcerer: .067, carrion_witch: .063, bard: .08, slime_lord: -.065, dragon_knight: .08, gunner: .08, rogue: .08, vampire: .055 }, STAND = { dragon_knight: .08, death_knight: .12 };
// how many degrees the recorded back is set upright [stands, walks, runs]: a man who runs leans 15 to 25 degrees, not 35 (upright.mjs)
/** How far his boots stand apart in what is told by hand, when the shoulders above them want more room: added to each side of his stance, in leg lengths. (What comes from a recording has its own feet.) */
const BOOTS = { barbarian: .08, boomerang_knight: .03, slime_lord: .03, monk: .03, vampire: .03, bard: .02 };
/** The seconds in which the stand comes back after a movement, for those whose own file says nothing: a shorter way tears the weapon out of a flinch (tools/tests/home.mjs all=1). */
const SOFT = { vampire: .52, gunner: .34, bard: .36, necromancer: .34, arcane_sorcerer: .34, ranger: .32, carrion_witch: .32 };
const STRAIGHT = { barbarian: [11, 0, 0], lancer: [11, 4, 0], ranger: [3, 0, 9], death_knight: [0, 2, 5], dragon_knight: [2, 2, 14], rogue: [3, 2, 14], gunner: [0, 0, 10] };
// How long a step of his walk is against the recording (rig.js, stride), so that nobody patters: a man walks a round of two steps in .9 s when he is quick and in a whole one when he is heavy (tools/tests/pace.mjs). The Barbarian took .63 for it and was quicker on his feet walking than running.
/** What that comes to for each of them, in leg lengths [walk, run, and how much of it is for the height of the hips], so that already the first step is even: node tools/motion/balance.mjs writes it anew. */
/** How far each one's hips stay turned and tilted to his left while he walks and runs, in degrees [walk, walk, run, run]: taken out in rig.js (`square`). Written by tools/motion/balance.mjs. */
const SQUARE = { paladin: [0, 0, -0.2, 0], ranger: [0.1, 0, -0.1, 0.1], wizard: [0, -0.2, 0, -0.2], necromancer: [0, 0.7, -0.2, 0.7], barbarian: [0.2, 0.1, 0, 0.2], dragoon: [0, 0.2, 0, 0.2], totem_master: [0, -0.5, 0.1, -0.5], death_knight: [0, -0.2, 0, -0.2], arcane_sorcerer: [0, 0, 0, 0], carrion_witch: [0, 0.1, -0.1, 0], bard: [-0.2, 0.4, 0, 0.4], slime_lord: [-0.1, 0, 0, 0], boomerang_knight: [0, -0.4, 0, -0.3], lancer: [-3.9, -0.1, 1.6, 0.2], dragon_knight: [0, 0.6, -0.2, 0.6], gunner: [-2.8, -0.5, 0, 0.4], monk: [0, 0.2, 0, 0.2], rogue: [0, 0, -0.1, 0], ninja: [-41, -3.1, -0.1, 0.5], vampire: [-0.1, 0.4, 0, 0.4] };
const STEPS = { ranger: 1.07, wizard: 1.09, necromancer: 1.01, barbarian: 1.20, dragoon: 1.03, totem_master: 1.24, death_knight: 1.06, arcane_sorcerer: 1.17, carrion_witch: 1.12, bard: 1.1, slime_lord: 1.20, boomerang_knight: 1.03, lancer: 1.01, dragon_knight: 1.08, gunner: 1.08, monk: 1.07, rogue: 1.06, vampire: 1.07 };
// Combat silhouette, in degrees. [turn across the hips, shoulder slope, chin,
// forward pitch, stride rotation, running pitch]. A buckler leads, a staff plants,
// paired blades wind up across the planted foot. Directions are relative to the
// capture. The stance fades under actions so the strike stays on its target.
const READY = {
  paladin: [4, 2, 0, 1, 3, 1], ranger: [11, -1, 0, 0, 2, 0],
  wizard: [6, 3, 1, -1, 2, -2], necromancer: [7, -3, 1, 1, 4, 0],
  barbarian: [-7, -3, 13, 3, 7, 3], dragoon: [5, 2, 6, 0, 4, 1],
  totem_master: [3, 2, 3, 1, 3, 1], death_knight: [5, -2, 0, -2, 3, 0],
  arcane_sorcerer: [-6, 2, 11, 1, 3, -1], carrion_witch: [-5, 3, 16, 2, 2, -1],
  bard: [-3, -2, 1, 1, 5, 0], slime_lord: [-5, 2, 6, 0, 4, 0],
  boomerang_knight: [6, -2, 0, 1, 5, 2], lancer: [5, -1, 1, -2, 2, -1],
  dragon_knight: [-5, -3, 0, 2, 4, 1], gunner: [-3, 3, 1, 4, 5, 2],
  monk: [0, 0, 1, -2, 2, -1], rogue: [-3, -2, 0, 1, 6, 2],
  ninja: [2, 1, 0, 1, 3, 0], vampire: [-6, -3, 1, -1, 3, -2],
};
/** A hero's own file with his bearing laid over it. */
export function bear(k, W) {
  const B = BEARING[k]; if (!B) return W; const M = W.moves || {}, N = B.moves || {}; upright(W);
  return { ...W, soft: W.soft ?? SOFT[k], poise: eased(W.poise, B), stance: { ...W.stance, ...B.stance, ...(k in BOOTS && Object.fromEntries(['kL', 'kR'].map((n) => { const v = { kL: [.02, 0, .10], kR: [.04, 0, -.10], ...W.stance, ...B.stance }[n]; return [n, [v[0] + BOOTS[k], v[1], v[2]]]; }))) }, runPose: { ...W.runPose, ...B.runPose }, gait: { ...W.gait, ...B.gait, ...(k in STEPS && { step: STEPS[k] }) }, moves: { ready: READY[k], lunge: [.62, .3], ...(k in SQUARE && { square: SQUARE[k] }), ...M, ...N, ...(M.walk || N.walk ? { walk: { ...M.walk, ...N.walk } } : {}), ...(M.run || N.run ? { run: { ...M.run, ...N.run } } : {}), ...(N.keep ? { keep: { ...M.keep, ...N.keep } } : {}), ...(k in STRAIGHT ? { up: STRAIGHT[k] } : {}), track: { ...M.track, ...(k in TRACK && { walk: TRACK[k] }), ...(k in STAND && { stand: STAND[k] }) } } };
}
