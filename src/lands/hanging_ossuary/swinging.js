// The hanged one, the coffin crab and the shroud ray: who they are (foes), what their deeds do (deeds), how they sound (voices). How they move is in swinging_motion.js. foes.js, motion.js, deeds.js and voices.js lay the three files of this land's people together.
import { T, M, B } from '../../render/fx.js';
import { say, HEMP, BONE, DUST } from './common.js';
export { beasts } from './swinging_motion.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a);
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
export const foes = {
  hanged_one: foe('Hanged One', 72, 13, .46, 2.7, 24, 'oss_hanged', { blood: 1.1 }, [strike('swing', 2.2, 8, 7.5, 'osspass', { l: 8.4, out: .74, back: .68 }), blow('atk', 2.4, 120, 1.7, { bleed: true }), blow('kick', 2.1, 70, 2.3, { knock: 6 })]),
};
export const who = {}, die = {}, is = {}, falls = {}, own = {};                                      // none of them walks like a man (anim/creatures.js)

export const deeds = ({ line, spot, dust, at, live }) => {
  const fray = (G, x, y, z, n = 6) => G.vfx.p.burst(x, y, z, { n, v: [.3, 1.6], r: .25, s: [.03, .08], cs: HEMP, life: [.7, 1.5], t: T.splinter, add: 0, lit: 1, d: 1.4, g: 2.4, land: 2, spin: 7 });
  return {
    /** Hauled back until the rope creaks, and let go: once through whoever stands there, and once through whoever has turned to look after him. */
    osspass: {
      warn(f, S, lead, t) { f.aim = false; f.yaw = at(f, t); const G = f.G, R = f.body.rig, s = Math.sin(f.yaw), c = Math.cos(f.yaw), x0 = f.x, z0 = f.z; line(f, S.l, .95, lead); say(G, 'oss_creak', x0, z0); G.after(lead * .45, () => { if (live(f)) R.hold = [x0 + s * S.l / 2, z0 + c * S.l / 2]; }); fray(G, x0, 3.2, z0, 5); },
      go(f, S, H) {
        const G = f.G, R = f.body.rig, yaw = f.yaw, s = Math.sin(yaw), c = Math.cos(yaw), hit = [new Set(), new Set()], D = S.out + .16 + S.back; let l = 0; f.busy = Math.max(f.busy, D + .5); G.sound('whoosh', f.x, f.z, 1);
        G.during(D, (dt, w) => {
          if (!live(f)) { R.hold = null; return; } const back = w > S.out + .16, u = w < S.out ? w / S.out : back ? 1 - (w - S.out - .16) / S.back : 1, want = S.l * (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, u)))) / 2 * (back ? .9 : 1) + (back ? S.l * .1 : 0), x = f.x, z = f.z, d = want - l; l = want; f.yaw = yaw; f.vx = f.vz = 0; G.nav.move(f, s * d, c * d); const v = Math.abs(d) / Math.max(dt, .001);
          if (v < 2.5) return; const k = back ? 1 : 0, g = back ? -1 : 1; if (Math.random() < dt * 30) dust(G, f.x, f.z, 1, .8); if (v > 7 && Math.random() < dt * 26) G.vfx.slash(f.x, f.z, yaw + (back ? Math.PI : 0) - .7, 1.7, 'phys', 1, .5, 0, .8);
          G.line(f, x, z, f.x, f.z, 1.0 * f.scale, (q) => { if (hit[k].has(q)) return; hit[k].add(q); G.hurt(q, H(k ? .8 : 1.15, { knock: 5, m: { bleed: true } }), s * g + (q.x - f.x) * .4, c * g + (q.z - f.z) * .4); });
        }, () => { R.hold = null; });
      },
    },
  };
};

export const voices = ({ D, R }) => ({
  /** What is left of a voice when the rope sits on it: it goes in, and hardly comes out. */
  oss_hanged: (A, c, o, t, w, s) => {
    const d = D[w]; if (w === 'die') { A.throat(o, t, .5, 150 / s, 70 / s, [[420, 300, 9], [980, 760, 9], [2300, 2000, 8]], { v: .34, rough: .8, breath: 1.2, at: .02 }); A.hiss(o, t + .42, 1.1, 1500, 380, 1.6, 'bandpass', .55, .2); for (let i = 0; i < 5; i++) A.hiss(o, t + .3 + i * .16, .03, 700, 420, 9, 'bandpass', .5, .004); return; }
    for (let i = 0, n = w === 'attack' ? 4 : 9; i < n; i++) A.hiss(o, t + i * d * .5 / n + R(0, .015), .028, R(520, 820) / s, R(320, 460), 11, 'bandpass', .75, .003);                                      // the throat clicking
    A.throat(o, t + d * .2, d * .75, 108 / s, (w === 'attack' ? 190 : 84) / s, [[360, 460, 10], [900, 1150, 10], [2200, 2500, 9]], { v: .28, rough: .75, breath: 1.9, at: .08 }); A.hiss(o, t, d * .5, 900, 2600, 2.2, 'bandpass', .3, d * .3);
  },
  /** The rope, and what it is made fast to. */
  oss_creak: (A, c, o, t, w, s) => { let x = t; for (let i = 0; i < 15; i++) { const k = i / 15, f = (210 + 260 * k * k) / s * R(.96, 1.05); A.tone(o, x, .045, f, f * .82, 'sawtooth', .05 + .10 * k, .004); A.hiss(o, x, .025, f * 7, f * 5, 8, 'bandpass', .20 + .3 * k, .002); x += R(.05, .075) * (1 - k * .45); } A.tone(o, t, .7, 74, 96, 'sine', .22, .2); },
});
