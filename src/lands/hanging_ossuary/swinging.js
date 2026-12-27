// The hanged one, the coffin crab and the shroud ray: who they are (foes), what their deeds do (deeds), how they sound (voices). How they move is in swinging_motion.js. foes.js, motion.js, deeds.js and voices.js lay the three files of this land's people together.
import { T } from '../../render/fx.js';
import { say, HEMP, BONE } from './common.js';
export { beasts } from './swinging_motion.js';
const WOOD = [[.26, .17, .09], [.18, .12, .07], [.34, .24, .14]], TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a);
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [-2, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
export const foes = {
  hanged_one: foe('Hanged One', 72, 13, .46, 2.7, 24, 'oss_hanged', { blood: 1.1 }, [strike('swing', 2.2, 8, 7.5, 'osspass', { l: 8.4, out: .74, back: .68 }), blow('atk', 2.4, 120, 1.7, { bleed: true }), blow('kick', 2.1, 70, 2.3, { knock: 6 })]),
  // sly: until you have gone past, it is a coffin
  coffin_crab: foe('Coffin Crab', 108, 16, .66, 2.6, 30, 'oss_coffin', { sly: 1, runs: .8, blood: 1.2 }, [strike('cask', 2, 7.5, 7, 'osscasket', { r: 1.75, t: .54 }), blow('atk', 2.3, 110, 1.9, { bleed: true, knock: 2 }), blow('sweep', 2.5, 150, 2.6, { knock: 4 })]),
  shroud_ray: foe('Shroud Ray', 58, 12, .55, 3.2, 26, 'oss_shroud', { blood: .8 }, [strike('drape', 2.2, 8.5, 7, 'ossdrape', { r: 1.5, t: .46, lie: 1.35 }), blow('atk', 2.3, 130, 1.7, { knock: 3 }), blow('lash', 2.5, 50, 2.4, { bleed: true })]),
};
export const who = {}, die = {}, is = {}, falls = {}, own = {};                                      // none of them walks like a man (anim/creatures.js)

export const deeds = ({ line, spot, dust, at, live }) => {
  const fray = (G, x, y, z, n = 6) => G.vfx.p.burst(x, y, z, { n, v: [.3, 1.6], r: .25, s: [.03, .08], cs: HEMP, life: [.7, 1.5], t: T.splinter, add: 0, lit: 1, d: 1.4, g: 2.4, land: 2, spin: 7 });
  /** Where something of that size comes down that wants him there: not in him but on him, k metres this side of where he will be. */
  const upon = (f, t, w, k) => { const G = f.G, x = t.x + (t.vx || 0) * w, z = t.z + (t.vz || 0) * w, d = Math.hypot(x - f.x, z - f.z) || 1, q = Math.min(k, d * .4); return G.nav.free(x - (x - f.x) / d * q, z - (z - f.z) / d * q, 2) || { x: f.x, z: f.z }; };
  return {
    /** Hauled back until the rope creaks, and let go: once through whoever stands there, and once through whoever has turned to look after him. */
    osspass: {
      warn(f, S, lead, t) { f.aim = false; f.yaw = at(f, t); const G = f.G, R = f.body.rig, s = Math.sin(f.yaw), c = Math.cos(f.yaw), x0 = f.x, z0 = f.z; line(f, S.l, .95, lead); say(G, 'oss_creak', x0, z0); G.after(lead * .45, () => { if (live(f)) R.hold = [x0 + s * S.l / 2, z0 + c * S.l / 2]; }); fray(G, x0, 3.2, z0, 5); },
      go(f, S, H) {
        const G = f.G, R = f.body.rig, yaw = f.yaw, s = Math.sin(yaw), c = Math.cos(yaw), hit = [new Set(), new Set()], D = S.out + .16 + S.back; let l = 0; f.busy = Math.max(f.busy, D + .5); G.sound('whoosh', f.x, f.z, 1);
        G.during(D, (dt, w) => {
          if (!live(f)) { R.hold = null; return; } const back = w > S.out + .16, u = w < S.out ? w / S.out : back ? 1 - (w - S.out - .16) / S.back : 1, want = S.l * (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, u)))) / 2 * (back ? .9 : 1) + (back ? S.l * .1 : 0), x = f.x, z = f.z, d = want - l; l = want; f.yaw = yaw; f.vx = f.vz = 0; G.nav.move(f, s * d, c * d); const v = Math.abs(d) / Math.max(dt, .001);
          if (v < 2.5) return; const k = back ? 1 : 0, g = back ? -1 : 1; if (Math.random() < dt * 30) dust(G, f.x, f.z, 1, .8); if (v > 7 && Math.random() < dt * 11) G.vfx.slash(f.x, f.z, yaw + (back ? Math.PI : 0) - .7, 1.25, 'phys', .8, .4, 0, .7);
          G.line(f, x, z, f.x, f.z, 1.0 * f.scale, (q) => { if (hit[k].has(q)) return; hit[k].add(q); G.hurt(q, H(k ? .8 : 1.15, { knock: 5, m: { bleed: true } }), s * g + (q.x - f.x) * .4, c * g + (q.z - f.z) * .4); });
        }, () => { R.hold = null; });
      },
    },
    /** Down over whoever stands there, and shut. It holds them for as long as it takes; and as long as it chews it does not run. */
    osscasket: {
      warn(f, S, lead, t) { const G = f.G, p = upon(f, t, .25, .72); f.aim = false; f.loop = [p.x, p.z]; f.yaw = at(f, { x: p.x, z: p.z }); spot(f, p.x, p.z, S.r, lead + S.t); G.sound('dig', f.x, f.z, .4); },
      go(f, S, H) {
        const G = f.G, [x, z] = f.loop, x0 = f.x, z0 = f.z; f.busy = Math.max(f.busy, S.t + 1.1); G.sound('whoosh', x0, z0, 1); dust(G, x0, z0, 8, 1.2);
        G.during(S.t, (dt, w) => { if (f.dead) { f.y = 0; return; } const u = Math.min(1, w / S.t), e = u * u * (3 - 2 * u); f.x = x0 + (x - x0) * e; f.z = z0 + (z - z0) * e; f.y = Math.sin(Math.PI * Math.min(1, u * 1.02)) * 1.35; }, () => {
          f.y = 0; if (f.dead) return; const got = new Set(); say(G, 'oss_shut', x, z); G.stage.quake(.4, x, z); dust(G, x, z, 14, 1.8); G.vfx.p.burst(x, .3, z, { n: 9, up: 3, v: [2, 5], r: .7, s: [.06, .16], cs: WOOD, life: [.7, 1.2], t: T.splinter, add: 0, lit: 1, g: 13, land: 3, spin: 10 });
          G.circle(f, x, z, S.r, (q) => { const near = Math.hypot(q.x - x, q.z - z) < S.r * .62 + q.r; G.hurt(q, H(near ? 1.15 : .6, { knock: near ? 0 : 5, m: { bleed: true } }), q.x - x, q.z - z); if (near) { got.add(q); G.afflict(q, 'slow', 72, 1.0); } });
          for (const w of [.26, .52]) G.after(w, () => { if (!live(f)) return; G.sound('hit', f.x, f.z, .7); for (const q of got) if (!q.dead && Math.hypot(q.x - f.x, q.z - f.z) < 1.5) { G.hurt(q, H(.34, { m: { bleed: true } }), 0, 0); G.vfx.p.burst(q.x, .9, q.z, { n: 7, v: [1, 3.4], up: 2, s: [.05, .12], c: [.30, .02, .02], life: [.5, .9], t: T.drop, add: 0, lit: 1, g: 11, land: 1 }); } });
        });
      },
    },
    /** Up, together, down along the line, and laid over the place where you were, as one lays it over the dead. There it lies, and whoever strikes it now strikes all of it. */
    ossdrape: {
      warn(f, S, lead, t) { const G = f.G, p = upon(f, t, .3, .80), L = Math.hypot(p.x - f.x, p.z - f.z); f.aim = false; f.loop = [p.x, p.z]; f.yaw = at(f, { x: p.x, z: p.z }); if (L > 1.6) line(f, L, .8, lead + S.t * .5); spot(f, p.x, p.z, S.r, lead + S.t); },
      go(f, S, H) {
        const G = f.G, [x, z] = f.loop, x0 = f.x, z0 = f.z, yaw = f.yaw, s = Math.sin(yaw), c = Math.cos(yaw), hit = new Set(); f.busy = Math.max(f.busy, S.t + S.lie + .9); G.sound('whoosh', x0, z0, 1);
        G.during(S.t, (dt, w) => {
          if (f.dead) return; const u = Math.min(1, w / S.t), e = u * u * (2.2 - 1.2 * u), a = f.x, b = f.z; f.yaw = yaw; f.vx = f.vz = 0; f.x = x0 + (x - x0) * e; f.z = z0 + (z - z0) * e; if (Math.random() < dt * 40) G.vfx.p.burst(f.x, 1.1, f.z, { n: 1, v: [.2, .8], r: .5, s: [.03, .07], cs: BONE, life: [.6, 1.1], t: T.splinter, add: 0, lit: 1, g: 2, d: 1.5, land: 2, spin: 6 });
          if (u > .5) G.line(f, a, b, f.x, f.z, .8 * f.scale, (q) => { if (hit.has(q) || Math.hypot(q.x - x, q.z - z) < S.r + q.r) return; hit.add(q); G.hurt(q, H(.6, { knock: 4 }), s, c); });
        }, () => {
          if (f.dead) return; say(G, 'oss_flap', x, z); G.stage.quake(.16, x, z); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + rnd(-.1, .1); dust(G, x + Math.sin(a) * S.r * .8, z + Math.cos(a) * S.r * .7, 1, 1.5); }
          G.circle(f, x, z, S.r, (q) => { G.hurt(q, H(1.2, { m: { bleed: true } }), q.x - x, q.z - z); G.afflict(q, 'slow', 60, 1.1); G.vfx.p.burst(q.x, .8, q.z, { n: 8, v: [1, 3], up: 2, s: [.05, .12], c: [.30, .02, .02], life: [.5, .9], t: T.drop, add: 0, lit: 1, g: 11, land: 1 }); });
          G.afflict(f, 'amp', 35, S.lie); G.after(S.lie + .1, () => { if (!live(f)) return; G.sound('whoosh', f.x, f.z, .6); dust(G, f.x + s * .6, f.z + c * .6, 6, 1.2); });
        });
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
  /** Several people in a box, none of whom has the room to say what he means. */
  oss_coffin: (A, c, o, t, w, s) => {
    const d = D[w], n = w === 'attack' ? 2 : w === 'die' ? 3 : 4; for (let i = 0; i < n; i++) { const x = t + i * R(.10, .17); A.tone(o, x, .09, R(120, 150) / s, 62, 'sine', .55, .003); A.hiss(o, x, .035, 900, 340, 2.4, 'bandpass', .8, .002); }
    [1, 1.26, 1.62].forEach((k, i) => A.throat(o, t + .08 + i * .07, d * .75, 104 * k / s, (w === 'attack' ? 150 : w === 'die' ? 52 : 88) * k / s, [[260, 380, 6], [640, 560, 6], [1100, 950, 5]], { v: .30 - i * .05, rough: .45, breath: .8, at: .07 })); if (w === 'die') for (let i = 0; i < 9; i++) A.hiss(o, t + .5 + i * R(.05, .09), .03, R(500, 1400), 300, 4, 'bandpass', .5, .002);
    let x = t; for (let i = 0; i < 8; i++) { const f = 300 + 90 * Math.sin(i * .9); A.tone(o, x, .05, f, f * .8, 'sawtooth', .05, .005); x += R(.04, .06); }
  },
  /** The lid. */
  oss_shut: (A, c, o, t, w, s) => { A.tone(o, t, .28, 118 / s, 40, 'sine', 1, .002); A.hiss(o, t, .12, 1500, 260, 1.2, 'bandpass', 1.1, .002); for (let i = 0; i < 6; i++) A.tone(o, t + .02 + i * .013, .10, R(1500, 3200), R(1200, 2400), 'triangle', .07, .002); },
  /** Breath through wet cloth: it is drawn against the mouth, and there it stays. */
  oss_shroud: (A, c, o, t, w, s) => {
    const d = D[w], up = w === 'attack' ? 2400 : 1500; A.hiss(o, t, d * .45, 420, up, 1.8, 'bandpass', .75, d * .30); A.hiss(o, t + d * .44, .05, 260, 120, 1.2, 'bandpass', .9, .003); A.throat(o, t + d * .12, d * .8, (w === 'die' ? 210 : 172) / s, (w === 'attack' ? 260 : w === 'die' ? 64 : 140) / s, [[300, 340, 12], [620, 560, 12], [1050, 900, 11]], { v: .22, rough: .35, breath: 1.7, at: .10 });
    for (let i = 0, n = w === 'die' ? 7 : 3; i < n; i++) A.hiss(o, t + d * .5 + i * R(.07, .12), .06, R(300, 520), 160, 1.1, 'bandpass', .55 * (1 - i / n * .6), .012);                                      // the cloth
  },
  /** A wet sheet on a floor. */
  oss_flap: (A, c, o, t, w, s) => { A.hiss(o, t, .10, 2600, 340, .8, 'bandpass', 1.1, .002); A.tone(o, t, .16, 92 / s, 44, 'sine', .7, .002); A.hiss(o, t + .07, .34, 700, 240, .9, 'bandpass', .5, .03); },
  /** The rope, and what it is made fast to. */
  oss_creak: (A, c, o, t, w, s) => { let x = t; for (let i = 0; i < 15; i++) { const k = i / 15, f = (210 + 260 * k * k) / s * R(.96, 1.05); A.tone(o, x, .045, f, f * .82, 'sawtooth', .05 + .10 * k, .004); A.hiss(o, x, .025, f * 7, f * 5, 8, 'bandpass', .20 + .3 * k, .002); x += R(.05, .075) * (1 - k * .45); } A.tone(o, t, .7, 74, 96, 'sine', .22, .2); },
});
