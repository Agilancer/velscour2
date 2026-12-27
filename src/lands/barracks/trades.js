// The trades of the Abandoned Barracks: two bullies welded back to back into one breastplate, and the surgeon who keeps the regiment up to strength. In the words of data/vale.js and anim/own_foes.js.
import { T, M, B } from '../../render/fx.js';
import { qMul } from '../../core/math.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), GRIT = [[.20, .21, .24], [.30, .32, .36], [.12, .12, .14]], WARN = [2.7, .3, .12], IRON = [.30, .31, .34], THREAD = [.62, .58, .50];
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
const go = (idle, walk, run, o = {}) => ({ idle, walk: { f: walk }, run: { f: run }, ...o }), G = (walk, runAt, o = {}) => ({ walk, runAt, stride: 1.5, runStride: 2.6, armSwing: .3, lean: 6, runLean: 14, lift: .12, runLift: .28, weave: .04, ...o });
const deed = (dur, ev, keys, o = {}) => ({ dur, ev, keys, own: true, ...o }), with_ = (n, o) => (W) => ({ ...W[n], ...o });
/** Two men in one breastplate do not bend. What a recorded back does beyond so many degrees, spine and chest give back; the hips do the rest. */
const BENT = [['spine', 7], ['chest', 11]];
function board(r) {
  const { lq, wq, par, id } = r; for (const [n, m] of BENT) { const j = id[n]; if (j === undefined) continue; const w = lq[j * 4 + 3], c = Math.min(1, Math.abs(w)), g = 2 * Math.acos(c) * 180 / Math.PI; if (g <= m) continue; const to = (m + m * .4 * (1 - Math.exp(-(g - m) / (m * 1.2)))) * Math.PI / 360, k = Math.sin(to) / Math.sqrt(1 - c * c) * Math.sign(w || 1); for (let q = 0; q < 3; q++) lq[j * 4 + q] *= k; lq[j * 4 + 3] = Math.cos(to); qMul(wq, j * 4, wq, par[j] * 4, lq, j * 4); r.follow(j); }
}
/** He behind answers whatever happens to the one in front, a moment later and further. */
const both = (n, k) => (W) => ({ ...W[n], more: { ...W[n].more, bhead: [[0, [0, 0, 0]], [.07, [16 * k, 0, 0], 'o'], [.20, [-26 * k, 14, 12]], [.40, [-10 * k, 5, 4]], [.56, [0, 0, 0]]], barmL: [[0, [0, 0, 0]], [.13, [-34 * k, -20, -22], 'o'], [.34, [-14 * k, -8, -8]], [.56, [0, 0, 0]]], barmR: [[0, [0, 0, 0]], [.16, [-24 * k, 24, 20], 'o'], [.38, [-8 * k, 8, 6]], [.56, [0, 0, 0]]] } });
export const TRADES = {
  foes: {
    welded_bullies: foe('Welded Bullies', 210, 22, .82, 1.9, 46, 'barrpair', { heavy: 1.5, blood: 1.7 }, [strike('turn', 0, 3.1, 6.5, 'barrturn', { r: 3.1, far: 3.7, gap: .78 }), blow('atk', 3.0, 120, 2.2, { knock: 5 })]),
  },
  who: {
    welded_bullies: [G(.95, 9, { bob: 1.6, sway: 1.9, weave: .02 }), go('beast/breathing-idle', 'beast/walking', 'beast/run', { rest: .7, over: { walk: 'plain/walkingb', w: .4 }, keep: { hips: .35, spine: .3, chest: .3, right: [.92, .86, .86], left: [.5, .5, .5] }, add: { hips: [3, 0, 0], neck: [-2, 0, 0], head: [-2, 0, 0] } }), { atk: 'hew' }],
  },
  die: {},
  is: { welded_bullies: { w: 2, feel: 'heavy', steel: 1, hangs: [{ bones: ['bch1', 'bch2', 'bch3'], stiff: .5, grav: 15, drag: 1.3, wind: .1, tip: [0, -.22, 0] }, ...['L', 'R'].map((q) => ({ bones: ['bthigh' + q, 'bshin' + q], stiff: 9, grav: 7, drag: 3.4, wind: .1, tip: [0, -.5, .04] }))] } },
  falls: { welded_bullies: 'B2 B,F3 F,S2' },
  aim: {},
  own: {
    // He behind is blind. He listens: the head goes from one side to the other, never in time with the walk; the free hand feels for what is there.
    welded_bullies: {
      extra: ['bneck', 'bhead', 'barmL', 'bforeL', 'bhandL', 'barmR', 'bforeR', 'bhandR'], hurts: ['load', { s: -1, k: 1.45, w: 1.4 }], stance: { aR: [.52, -.84, .12], fR: [.16, -.72, .68], hR: [.34, -.62, .70], aL: [.62, -.76, .16], fL: [.10, -.70, .70] }, rise: ['heave', { s: -1, dur: 2.1 }],
      pose: (r) => { if (!r.board) { r.board = true; (r.holds ||= []).unshift({ s: 'R', get w() { board(r); return 0; } }); } },
      beat: [['hips', [0, 0, 6], 1, .1], ['chest', [3, 0, 3], 1, .1], ['bhead', [0, 0, 9], 1, .3], ['bneck', [5, 0, 0], 2, .15], ['barmL', [9, 0, 5], 1, .1], ['barmR', [-9, 0, 4], 1, .15], ['bforeL', [8, 0, 0], 1, .25]],
      sway: [['bhead', [5, 34, 8], .19], ['bneck', [4, 12, 3], .19, .5], ['barmL', [12, 10, 6], .31, 1.2], ['bforeL', [10, 16, 0], .43], ['barmR', [5, 6, 4], .24, 2], ['bforeR', [7, 6, 0], .24, 2.6]],
      clips: {
        // One: the mallet goes back over the right shoulder and everything sinks after it. Two: across, at the height of a hip. About turn, four stamps. Three: he who has not seen anything lets the ball go all the way round.
        turn: deed(2.62, [[.50, 'whoosh'], [.66, 'hit'], [1.30, 'whoosh'], [1.44, 'whoosh']], [
          [.20, { root: [.03, -.08, -.08], hips: [2, -16, 0], spine: [0, -8, 0], chest: [-2, -22, -4], eyes: [0, 0, -6], aR: [.86, -.10, -.42], fR: [.55, .62, -.30], hR: [.30, .90, -.20], aL: [.55, -.45, .68], fL: [-.20, .10, .95], barmR: [0, 14, -8], barmL: [-10, -20, 0], bhead: [-10, 30, 0], kL: [.10, 0, .16], kR: [.12, 0, -.06] }, 'o'],
          [.50, { root: [.05, -.17, -.15], hips: [5, -26, 0], spine: [2, -12, 0], chest: [0, -36, -6], eyes: [2, 0, -9], aR: [.82, .12, -.58], fR: [.62, .58, -.44], hR: [.20, .84, -.44], aL: [.40, -.40, .82], fL: [-.30, .12, .92], barmR: [4, 24, -12], barmL: [-16, -30, 0], bhead: [-14, 44, 6], kL: [.12, 0, .22], kR: [.16, 0, -.12] }, 's'],
          [.66, { root: [-.04, -.18, .20], hips: [8, 18, 0], spine: [4, 10, 0], chest: [12, 30, 6], eyes: [-2, 0, 6], aR: [.10, -.30, .95], fR: [-.10, -.16, .98], hR: [-.22, -.12, .96], aL: [.80, -.50, -.20], fL: [.30, -.50, .70], barmR: [0, -16, 6], barmL: [10, 30, 0], bhead: [4, -30, -8], kL: [.12, 0, .30], kR: [.16, 0, -.16] }, 'i'],
          [.80, { root: [-.05, -.15, .16], hips: [6, 26, 0], spine: [3, 14, 0], chest: [8, 44, 8], eyes: [2, 0, 10], aR: [-.42, -.40, .80], fR: [-.80, -.20, .50], hR: [-.88, -.10, .30], barmR: [10, 20, 0], bhead: [-6, 0, 0], kL: [.11, .18, .10], kR: [.14, 0, -.06] }, 'o'],
          // about turn: the one at the back is brought round to where you are; his arm comes up on the way
          [.98, { root: [0, -.10, .02], hips: [2, 0, 6], spine: [0, 0, 0], chest: [2, 6, 6], eyes: [0, 0, 0], aR: [.40, -.80, .30], fR: [-.20, -.60, .70], barmR: [-18, 40, 34], bforeR: [-10, 26, 16], barmL: [-10, -24, -12], bhead: [-14, 24, 6], bneck: [-8, 0, 0], kL: [.10, 0, .04], kR: [.14, .20, .02] }],
          [1.20, { root: [0, -.12, .05], hips: [-2, -10, -6], spine: [-2, -8, 0], chest: [-6, -14, -8], aR: [.50, -.80, .10], fR: [0, -.60, .80], barmR: [-26, 66, 62], bforeR: [-20, 30, 26], barmL: [-20, -40, -20], bforeL: [-20, 0, 0], bhead: [-20, 34, 10], bneck: [-10, 8, 0], kL: [.10, .16, -.02], kR: [.12, 0, .04] }, 's'],
          [1.36, { root: [0, -.17, .08], hips: [-4, -16, -4], spine: [-4, -10, 0], chest: [-9, -26, -10], barmR: [-22, 84, 66], bforeR: [-14, 40, 20], barmL: [-10, -46, -10], bhead: [-22, 40, 12], bneck: [-12, 10, 0], kL: [.12, 0, .02], kR: [.14, 0, -.10] }],
          [1.50, { root: [0, -.20, -.16], hips: [-10, 18, 2], spine: [-6, 10, 0], chest: [-14, 34, 4], barmR: [-6, -30, 46], bforeR: [0, -30, 6], barmL: [10, 34, 10], bhead: [10, -20, -10], bneck: [6, -6, 0], kL: [.14, 0, .06], kR: [.16, 0, -.16] }, 'i'],
          [1.68, { root: [0, -.16, -.12], hips: [-8, 26, 4], spine: [-4, 14, 0], chest: [-8, 46, 8], barmR: [4, -86, 22], bforeR: [6, -46, -6], barmL: [16, 40, 0], bhead: [6, -44, -12], bneck: [4, -10, 0], kL: [.13, 0, .06], kR: [.15, .10, -.10] }, 'o'],
          [1.98, { root: [0, -.08, -.02], hips: [0, 6, -4], chest: [2, 10, 0], aR: [.44, -.86, .10], fR: [.10, -.60, .80], barmR: [2, -20, 6], bforeR: [0, -10, 0], barmL: [4, 0, 0], bhead: [-4, 10, 0], kL: [.10, .16, .02], kR: [.12, 0, 0] }],
          [2.20, { root: [0, -.10, 0], hips: [2, 0, 3], chest: [5, 0, 2], barmR: [0, 0, 0], barmL: [0, 0, 0], bforeR: [0, 0, 0], bforeL: [0, 0, 0], bhead: [0, 0, 0], bneck: [0, 0, 0], kL: [.09, 0, .02], kR: [.11, 0, -.02] }, 'i']], { home: 2.24, live: [['bhead', [3, 0, 4], 11, .7, 1.4]] }),
        // straight down, as one drives a tent peg; it lifts the one behind off his feet, and he says so
        atk: deed(1.56, [[.52, 'whoosh'], [.68, 'hit']], [
          [.26, { root: [0, -.02, -.05], hips: [-5, -8, 0], spine: [-3, 0, 0], chest: [-6, -10, 0], eyes: [-4, 0, 0], aR: [.55, .52, .30], fR: [-.05, .92, -.20], hR: [.05, .70, -.70], aL: [.50, .20, .80], fL: [-.55, .60, .45], barmL: [-24, -26, -10], barmR: [-10, 24, 18], bhead: [14, 10, 0], kL: [.10, 0, .16], kR: [.12, 0, -.08] }, 'o'],
          [.52, { root: [.02, .03, -.10], hips: [-12, -14, 0], spine: [-5, 0, 0], chest: [-9, -14, 0], eyes: [2, 0, 0], aR: [.42, .84, .10], fR: [-.05, .82, -.52], hR: [.05, .35, -.93], aL: [.42, .40, .80], fL: [-.60, .68, .20], barmL: [-38, -34, -20], barmR: [-18, 34, 30], bhead: [22, 14, 4], bneck: [8, 0, 0], kL: [.12, .14, .22], kR: [.14, 0, -.12] }, 's'],
          [.68, { root: [0, -.24, .20], hips: [24, 8, 0], spine: [7, 0, 0], chest: [11, 10, 0], eyes: [6, 0, 0], aR: [.22, -.20, .94], fR: [-.06, -.46, .88], hR: [0, -.50, .86], aL: [.70, -.60, -.10], fL: [.10, -.60, .70], barmL: [26, 30, 6], barmR: [20, -30, 4], bhead: [-30, -8, 8], bneck: [-12, 0, 0], kL: [.13, 0, .38], kR: [.15, 0, -.18] }, 'i'],
          [.92, { root: [0, -.27, .20], hips: [26, 6, 0], chest: [11, 6, 0], eyes: [2, 0, 0], aR: [.26, -.34, .88], fR: [-.06, -.52, .84], hR: [0, -.40, .90], barmL: [34, 14, 0], barmR: [28, -10, 0], bhead: [-18, 10, -6], kL: [.13, 0, .38], kR: [.15, 0, -.18] }, 'o'],
          [1.18, { root: [0, -.12, .06], hips: [8, 0, 3], chest: [6, 0, 0], barmL: [4, 0, 0], barmR: [2, 0, 0], bhead: [4, -6, 0], bneck: [0, 0, 0], kL: [.10, 0, .10], kR: [.12, 0, -.06] }, 'i']], { home: 1.18 }),
        ...Object.fromEntries(['hurt', 'hurtB', 'hurtL', 'hurtR'].map((n) => [n, both(n, n === 'hurtB' ? -1 : 1)])),
      },
    },
  },
  beasts: {},
  deeds: ({ dust, at, live }) => {
    const grit = (G, x, z, n, o = {}) => G.vfx.p.burst(x, .12, z, { n, up: 2.2, v: [1, 4], r: .35, s: [.05, .13], cs: GRIT, life: [.5, 1.1], t: T.splinter, add: 0, lit: 1, g: 12, land: 3, spin: 9, ...o });
    return {
      /** First he who sees, across his front. About turn. Then he who does not see, all the way round, with what they put on his leg. */
      barrturn: {
        warn(f, S, lead, t) { const G = f.G; f.aim = false; f.yaw = at(f, t); G.warn({ type: M.cone, x: f.x, z: f.z, yaw: f.yaw, r: S.r * f.scale, c: WARN, a: .8, life: lead, fout: .05 }); },
        go(f, S, H, t) {
          const G = f.G, y0 = f.yaw, r = S.r * f.scale, R = S.far * f.scale, gap = S.gap; f.aim = false; f.busy = Math.max(f.busy, gap + 1.05); G.sound('whoosh', f.x, f.z, .9, .8); G.vfx.slash(f.x, f.z, y0, r, 'phys', 1, 1); grit(G, f.x + Math.sin(y0) * 1.6, f.z + Math.cos(y0) * 1.6, 9);
          G.arc(f, f.x, f.z, y0, r, 150, (u) => G.hurt(u, H(1, { knock: 7 }), u.x - f.x, u.z - f.z));
          G.warn({ type: M.warn, x: f.x, z: f.z, r: R, c: WARN, a: .8, life: gap, fout: .05 });
          // four stamps bring the other one round; then on, the same way, until they stand as they stood
          const spin = (from, to, a, d) => G.during(d, (dt, w) => { if (live(f)) { const u = Math.min(1, w / d), e = u * u * (3 - 2 * u); f.yaw = from + (to - from) * e; } }); G.after(.10, () => spin(y0, y0 + Math.PI, 0, gap - .22));
          for (let i = 0; i < 4; i++) G.after(.14 + i * .16, () => { if (!live(f)) return; const s = i % 2 ? 1 : -1; dust(G, f.x + Math.cos(f.yaw) * .35 * s, f.z - Math.sin(f.yaw) * .35 * s, 5); G.sound('step', f.x, f.z, 1, .7); G.stage.quake(.10, f.x, f.z); });
          G.after(gap, () => {
            if (!live(f)) return; G.sound('whoosh', f.x, f.z, 1, .62); G.voice(f, 'attack'); let a0 = f.yaw + 1.9; const seen = new Set(), D = .26; G.during(D, (dt, w) => { const u = Math.min(1, w / D), a = f.yaw + 1.9 - u * 5.2; for (let q = a0; q > a; q -= .16) { const X = f.x + Math.sin(q) * R * .93, Z = f.z + Math.cos(q) * R * .93; G.fx.p.one({ x: X, y: 1.0, z: Z, s: .34, s1: .10, c: IRON, a: .8, life: .16, t: T.orb, add: 0, lit: 1 }); } const h = f.body.at('chest', G.va); G.fx.b.add({ type: B.chain, a: [h.x, 1.45 * f.scale, h.z], b: [f.x + Math.sin(a) * R * .93, 1.0, f.z + Math.cos(a) * R * .93], w: .15, c: IRON, add: .05, life: .03 }); a0 = a; });
            G.stage.quake(.35, f.x, f.z); G.circle(f, f.x, f.z, R, (u) => { if (seen.has(u)) return; seen.add(u); G.hurt(u, H(1.2, { knock: 9 }), u.x - f.x, u.z - f.z); G.sound('slam', u.x, u.z, .7, 1.3); });
            for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; dust(G, f.x + Math.sin(a) * R * .9, f.z + Math.cos(a) * R * .9, 2); } G.after(.34, () => { if (live(f)) spin(y0 + Math.PI, y0 + TAU, 0, .52); });
          });
        },
      },
    };
  },
  voices: ({ D, R }) => ({
    // two throats on one breath: the one that sees grunts, the one that does not shouts orders
    barrpair: (A, c, o, t, w, s) => { const d = D[w]; A.throat(o, t, d * .8, 74 / s, (w === 'die' ? 34 : w === 'attack' ? 96 : 60) / s, [[290, 380, 5], [760, 640, 6], [1900, 1700, 7]], { v: .56, rough: .55, breath: .5, at: .05 }); if (w !== 'wake' || Math.random() < .5) A.throat(o, t + (w === 'attack' ? .10 : .22), d * .6, 168 / s, (w === 'die' ? 70 : w === 'attack' ? 236 : 150) / s, [[640, 820, 6], [1250, 1100, 6], [2700, 2500, 7]], { v: .36, rough: .42, breath: .6, at: .02 }); A.tone(o, t + .04, .18, 410 / s, 380 / s, 'triangle', .10, .003); },
  }),
};
