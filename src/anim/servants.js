// The three servants that walk like men and are none: the skeleton that rattles, the golem that has to carry itself, the guardian that has all the time there is.
// What they do is recorded motion (motion.js, cuts.js) on the ordinary rig (rig.js); what makes each of them itself is laid over it here from frame to frame.
import { Rig } from './rig.js';
import { FOLK } from './heroes.js';
import { CREATURES } from './creatures.js';
import { cut, splice, take, reel, fall, DEATHS, SMALL } from './cuts.js';

const R = Math.random, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), D = (...n) => Object.fromEntries(n.map((k, i) => [['dieB', 'dieF', 'dieS', 'dieB2', 'dieF2'][i], DEATHS[k]])), rise = CREATURES.hymn_husk.clips.rise, slower = (c, k) => ({ ...c, dur: c.dur * k, keys: c.keys.map(([t, v, e]) => [t * k, v, e]), ev: c.ev.map(([t, e]) => [t * k, e]) });
const sink = (d) => ({ dur: d, full: true, hold: true, fade: .12, ev: [], keys: [[d * .3, { root: [0, -.12, 0], chest: [16, 0, 0], head: [20, 0, 0], feet: [0, 0, 0] }], [d, { root: [0, -1.5, 0], chest: [30, 0, 0], head: [30, 0, 10], arms: [.5, .4, .4], fores: [.2, .9, .2], feet: [0, -1.4, 0] }, 'i']] });

/** The ordinary rig with small springs on trunk and head: each step, blow and start runs through them. */
class Laden extends Rig {
  constructor(inst, def, model) {
    const own = Object.fromEntries(['hips', 'spine', 'chest', 'neck', 'head'].map((k) => [k, [...(def.moves.add?.[k] || [0, 0, 0])]])); super(inst, { ...def, moves: { ...def.moves, add: own } }, model); this.sway = own; this.calmly = def.moves.add || {}; this.sp1 = Object.fromEntries(Object.keys(own).map((k) => [k, [0, 0, 0, 0, 0, 0]])); this.turnAt = 0; this.to = [0, 0, 0];
  }
  update(dt, st) {
    const h = Math.min(dt, .034), F = this.def.feel, busy = this.layers.length > 0, quiet = this.moveW < .2 && !busy, t = this.t; for (const e of this.events) if (e === 'stepL' || e === 'stepR') { const s = e === 'stepL' ? 1 : -1, k = .6 + .4 * this.run; for (const c in F.step) { const v = F.step[c], S = this.sp1[c]; S[3] += v[0] * k; S[4] += v[1] * s * k; S[5] += v[2] * s * k; } }
    if (F.start && quiet && !st.look && (this.turnAt -= h) <= 0) { this.turnAt = .5 + R() * F.start[3]; for (let c = 0; c < 3; c++) this.to[c] = (R() - .5) * 2 * F.start[c]; if (R() < .35) this.to.fill(0); } if (!quiet) this.to.fill(0);
    for (const c in this.sp1) { const S = this.sp1[c], w = c === 'head' ? .7 : c === 'neck' ? .3 : 0, a = this.sway[c], b = this.calmly[c]; for (let i = 0; i < 3; i++) { S[3 + i] += ((this.to[i] * w - S[i]) * F.stiff - S[3 + i] * F.drag) * h; S[i] = clamp(S[i] + S[3 + i] * h, -F.max, F.max); a[i] = (b?.[i] || 0) + S[i] + (F.shiver ? F.shiver * Math.sin(t * 47 + i * 2 + c.length * 3) * Math.min(1, Math.hypot(S[3], S[4], S[5]) / 60) : 0); } }
    this.wings?.(h, st); const x = st.vx || 0, z = st.vz || 0, V = this.vel ||= [x, z], dx = x - V[0], dz = z - V[1], d = Math.hypot(dx, dz), k = d > 28 * dt ? 28 * dt / d : 1; V[0] += dx * k; V[1] += dz * k; st.vx = V[0]; st.vz = V[1]; super.update(dt, st); st.vx = x; st.vz = z;        // nothing with this much weight stops dead: its legs need a moment even when it does not
  }
  kick(dx, dz, s) { super.kick(dx, dz, s); const F = this.def.feel; for (const c of ['chest', 'neck', 'head']) { const S = this.sp1[c]; S[3] += (R() - .3) * F.jolt * s; S[5] += (R() - .5) * F.jolt * s; } }
}

/** The guardian's wings hang from its back, not from its arms (tools/pets/wings.py). Half shut as it stands and goes; thrown open for a blow; they carry it down and take it away. */
class Winged extends Laden {
  constructor(inst, def, model) { super(inst, def, model); this.we = [0, 0]; if (this.ci.wingL1 === undefined) return; this.w = ['L', 'R'].map((s) => [1, 2, 3].map((n) => (this.sway['wing' + s + n] = [0, 0, 0]))); }
  wings(h, st) {
    if (!this.w) return; const n = this.layers.at(-1)?.n || this.layers.at(-1)?.name || '', fly = /^(come|leave)/.test(n), open = fly ? 1 : /^(swing|cast|roar)/.test(n) ? .8 : /^hurt/.test(n) ? .4 : /^die/.test(n) ? -.3 : 0, W = this.we, t = this.t; W[1] += ((open - W[0]) * (open > W[0] ? 210 : 60) - W[1] * (open > W[0] ? 22 : 13)) * h; W[0] += W[1] * h; const o = W[0], b = Math.sin(t * 1.1) * 2.2, go = this.moveW, f = fly ? Math.sin(t * 15) * 26 : 0, f2 = fly ? Math.sin(t * 15 - .9) * 22 : 0, step = this.sp1.chest;
    this.w.forEach(([a, c, d], i) => { const g = i ? -1 : 1; a[0] = step[0] * .8; a[1] = g * (10 * go + 8 * this.run - 16 * o); a[2] = g * (b - 7 * go + 30 * o + f + step[0]); c[1] = g * -10 * o; c[2] = g * (b * .7 + 22 * o + f2 * .6); d[1] = g * -6 * o; d[2] = g * (Math.sin(t * 1.1 - .8) * 2 + 26 * o + f2); });
  }
}

const base = { ...FOLK, kind: Laden }, both = (a, b) => ({ walk: { f: a }, run: { f: b } });
export const SERVANTS = {
  // Loose in every joint: it snaps from one look to the next, its skull knocks at each step, it hits too fast and too far and has to catch itself.
  minion_skeleton: { ...base, tempo: 1.15, gait: { ...FOLK.gait, walk: 1.4, runAt: 3.6, breathe: 0 }, feel: { step: { chest: [34, 40, 30], neck: [40, 0, 60], head: [70, 60, 90] }, stiff: 900, drag: 11, max: 16, shiver: 1.6, start: [14, 46, 16, 1.8], jolt: 9 },
    moves: { idle: ['axe/unarmed-idle', '~dead/idle'], ...both('beast/walking', 'sword/run'), limp: .06, rest: 1.25, add: { chest: [7, 0, 0], neck: [-3, 0, 0] } },
    clips: { ...FOLK.clips, swing1: cut('claw', { at: .22 }), swing2: splice('hook', 'rake', { at: .28, mir1: true }), swing3: cut('maul', { at: .24, mir: true }), cast: cut('fling', { at: .28 }), cast2: splice('beckon', 'toss', { at: .32, mir: true, mir1: false }), roar: cut('scream', { at: .3 }),
      hurt: reel('sword/impact2', .05, .75, 2.1), hurt2: reel('magic/react-large-from-front', .08, .8, 2.1), ...SMALL, ...D('dieB3', 'dieF4', 'dieS3', 'dieB', 'dieF'), die: DEATHS.dieF4, come: slower(rise, .62), leave: sink(.7) }, attacks: ['swing1', 'swing2', 'swing3'], shots: ['cast', 'cast2'], pace: 1.15 },
  // Bones and clay by the ton: each foot is set down and the whole of it sinks after; nothing it begins can be stopped.
  minion_golem: { ...base, tempo: .7, gait: { ...FOLK.gait, walk: 1.5, runAt: 4.4, breath: .9, breathe: 1.6 }, feel: { step: { hips: [16, 0, 10], spine: [18, 0, 12], chest: [26, 0, 26], head: [30, 0, 14] }, stiff: 90, drag: 10, max: 9, start: [6, 20, 3, 5], jolt: 1.2 },
    moves: { idle: ['beast/breathing-idle', '~beast/idle2'], ...both('axe/walk-forward', 'axe/unarmed-run-forward'), rest: .6, add: { chest: [9, 0, 0], neck: [4, 0, 0] } },
    clips: { ...FOLK.clips, swing1: splice('gyre', 'rake', { at: .52, after: 1.1 }), swing2: splice('uplift', 'quake', { at: .62, after: 1.1, as: 'hit' }), swing3: cut('rake', { at: .5, after: 1.1, mir: true }), cast: splice('hunch', 'quake', { at: .6 }), roar: cut('thump', { at: .5 }),
      hurt: reel('beast/idle2', .2, .6, 1.2), hurt2: reel('axe/react-large-gut', .08, .6, 1.1), hurtB: reel('magic/react-small-from-back', .05, .75, 1), hurtL: reel('magic/react-small-from-left', .05, .75, 1), hurtR: reel('magic/react-small-from-right', .05, .7, 1), ...D('dieB4', 'dieF', 'dieS3'), die: DEATHS.dieF, come: slower(rise, .85), leave: sink(1) }, attacks: ['swing1', 'swing2', 'swing3'], shots: ['cast'], pace: .92 },
  // It was sent, and it knows how this ends: upright, slow to turn, one clean gesture for each blow.
  minion_guardian: { ...base, kind: Winged, extra: [...FOLK.extra, ...['L', 'R'].flatMap((s) => [1, 2, 3].map((n) => `wing${s}${n}`))], tempo: .8, gait: { ...FOLK.gait, walk: 1.4, runAt: 4.2, breath: 1.2 }, feel: { step: { chest: [8, 0, 5], head: [6, 0, 0] }, stiff: 160, drag: 20, max: 5, start: [5, 24, 2, 5], jolt: 1 },
    moves: { idle: ['sword/idle', 'plain/idle'], ...both('great/walk', 'sword/run'), rest: .7, keep: { arms: [0, .8, .55], fores: [0, .8, .4], hands: [0, .8, .4] }, add: { chest: [-4, 0, 0], neck: [-2, 0, 0], head: [2, 0, 0] } },
    clips: { ...FOLK.clips, swing1: cut('hew', { at: .32 }), swing2: cut('reap', { at: .32 }), swing3: splice('ward', 'sunder', { at: .4 }), cast: splice('gather', 'exalt', { at: .44 }), cast2: cut('ward', { at: .3 }), roar: cut('vow', { at: .5 }),
      hurt: reel('sword/impact', .05, .7, 1.4), hurt2: reel('sword/impact3', .05, .65, 1.3), ...SMALL, ...D('dieB', 'dieF5', 'dieS'), die: DEATHS.dieF5,
      come: { dur: .95, full: true, fade: .01, out: .3, ev: [[.55, 'thud']], keys: [[0, { root: [0, 1.0, 0], feet: [0, 1.0, 0], arms: [.85, .10, -.10], fores: [.7, .5, .3], chest: [-12, 0, 0], head: [18, 0, 0], kL: [0, .10, -.10], kR: [0, .22, .06] }], [.52, { root: [0, .02, 0], feet: [0, 0, 0], arms: [.7, -.4, .1], fores: [.4, -.2, .6], chest: [4, 0, 0], head: [10, 0, 0] }, 'i'], [.62, { root: [0, -.20, 0], chest: [16, 0, 0], head: [10, 0, 0], arms: [.5, -.8, .1] }, 'o'], [.95, { root: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0] }]] },
      leave: { dur: .7, full: true, hold: true, fade: .12, ev: [], keys: [[.16, { root: [0, -.12, 0], chest: [8, 0, 0], arms: [.4, -.9, .1], feet: [0, 0, 0] }], [.7, { root: [0, 1.3, 0], feet: [0, 1.3, 0], chest: [-12, 0, 0], head: [-16, 0, 0], arms: [.85, .2, -.1], fores: [.6, .7, .2], kL: [0, -.05, -.10], kR: [0, .10, .02] }, 'i']] } }, attacks: ['swing1', 'swing2', 'swing3'], shots: ['cast', 'cast2'], pace: 1 },
};
export const servantRig = (inst, def, model) => new def.kind(inst, def, model);
