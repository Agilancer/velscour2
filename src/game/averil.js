// What Averil Stroud does with a plain sword (data/averil.js). foretell first, then the moment: game/strikes.js. Nothing of hers burns or glows: where she was a petal comes down, that is all.
import { T, M } from '../render/fx.js';
import { teach } from '../audio/audio.js';
const rnd = (a, b) => a + Math.random() * (b - a), RAIN = [.55, .62, .72], ROSE = [[.42, .02, .05], [.30, .01, .03], [.52, .05, .08]];
// a woman of sixty who is short of breath and does not shout
teach(({ D, R }) => ({ averil: (A, c, o, t, w, s) => { A.throat(o, t, D[w] * (w === 'attack' ? .55 : .8), R(196, 224) / s, (w === 'die' ? 120 : R(168, 190)) / s, [[R(560, 660), 470, 5], [1320, 1120, 6], [2700, 2500, 6]], { v: .22, rough: .06, breath: .75, at: .04 }); A.hiss(o, t + .02, .16, 1900, 700, 1.4, 'bandpass', .16); } }));
export function averilStrikes({ line, at, live, dust }) {
  const petals = (G, x, z, n, y = 1) => G.vfx.p.burst(x, y, z, { n, v: [.2, 1.1], r: .3, s: [.05, .10], cs: ROSE, life: [.8, 1.6], t: T.petal, add: 0, lit: 1, d: 1.8, g: 1.1, spin: 6 });
  /** The piece of floor a cut will cross, drawn for as long as the cut is told. */
  const fan = (f, S, lead) => { f.aim = false; f.G.warn({ type: S.arc > 160 ? M.warn : M.cone, x: f.x, z: f.z, yaw: f.yaw, r: S.r * f.scale, c: [2.2, .5, .3], a: .55, life: lead, fout: .06 }); };
  const cut = (f, S, H, k, o, low = 0) => { const G = f.G, r = S.r * f.scale, s = Math.sin(f.yaw), c = Math.cos(f.yaw); G.arc(f, f.x, f.z, f.yaw, r, S.arc, (u) => { G.hurt(u, H(k, o), s, c); if (o.lame && u.hero) G.afflict(u, 'slow', 45, 1.6); }); G.vfx.slash(f.x, f.z, f.yaw, r, 'phys', 1, low ? .25 : .9, 0, .8); };
  /** The end of it is a picture too: quest/steps.js makes her safe and busy, and here she goes down on one knee, or lowers the sword over whoever lies there. */
  const ends = (f) => { f.watched = true; f.G.during(400, () => { if (f.bowed || f.dead || !(f.safe > 4)) return; f.bowed = true; f.amp = 0; f.act = null; if (f.hp < f.hpMax * .5) f.body.rig.play('yields', { hold: true, fade: .12 }); else f.body.rig.stop(.3); }); };
  /** She fights as well as whoever stands before her: who presses her hard finds a better guard, who struggles finds her tired. So a duel lasts about fifty seconds at every level, whatever one wears. */
  const pace = (f) => { if (!f.watched) ends(f); const t = f.G.t, want = (t - (f.met ??= t)) / 56, k = (1 - f.hp / f.hpMax) - want - .04; return f.amp = Math.round(Math.max(-88, Math.min(70, k > 0 ? -900 * k : -260 * k))); };
  const D = {
    averil_hew: { warn: fan, go(f, S, H) { cut(f, S, H, 1.15, { knock: 3, m: { bleed: true } }); } },
    averil_answer: { warn(f, S, lead) { fan(f, S, lead); f.G.sound('block', f.x, f.z, 1); }, go(f, S, H) { cut(f, S, H, 1, { knock: 5 }); } },
    averil_reap: { warn: fan, go(f, S, H) { cut(f, S, H, .9, { lame: true }, 1); dust(f.G, f.x + Math.sin(f.yaw) * 1.2, f.z + Math.cos(f.yaw) * 1.2, 6); } },
    averil_thrust: { warn(f, S, lead, t) { f.aim = false; f.yaw = at(f, t); line(f, S.l * f.scale, S.w, lead); }, go(f, S, H) { const G = f.G, yaw = f.yaw, s = Math.sin(yaw), c = Math.cos(yaw), l = S.l * f.scale; G.line(f, f.x, f.z, f.x + s * l, f.z + c * l, S.w, (u) => G.hurt(u, H(1.3, { knock: 2, m: { bleed: true } }), s, c)); G.during(.10, (dt) => { if (live(f)) G.nav.move(f, s * S.go / .10 * dt, c * S.go / .10 * dt); }); } },
    // for a second and a quarter she cannot be hurt much, and whoever tries is told what comes for it
    averil_wait: { warn() {}, go(f, S) { const G = f.G; let was = f.hp, done = false; f.amp = Math.min(f.amp || 0, -S.less); G.during(S.hold, () => { if (done) return; if (!live(f)) { pace(f); done = true; return; } if (f.hp < was - .5) { const i = f.F.do.findIndex((A) => A.clip === 'answer'), t = f.tgt || G.hero; done = true; pace(f); if (t && !t.dead && f.dist(t) < 3.4 && !(f.stun > 0)) f.attack(f.F.do[i], i, t); } was = f.hp; }, () => { if (!done) pace(f); }); } },
    averil_step: { warn(f, S, lead, t) { f.aim = false; f.yaw = at(f, t); line(f, Math.min(S.l, f.dist(t)), S.w, lead); f.G.sound('step', f.x, f.z, 1); },
      go(f, S, H, t) { const G = f.G, x0 = f.x, z0 = f.z, d = Math.hypot(t.x - x0, t.z - z0) || 1, s = (t.x - x0) / d, c = (t.z - z0) / d, side = Math.random() < .5 ? 1 : -1, l = Math.min(S.l, d) - .35, gx = x0 + s * l + c * side * S.beside, gz = z0 + c * l - s * side * S.beside, D = .13; petals(G, x0, z0, 9); G.sound('whoosh', x0, z0, .7); let n = 0;
        G.during(D, (dt) => { if (!live(f)) return; G.nav.move(f, (gx - x0) / D * dt, (gz - z0) / D * dt); if (++n % 2 === 0) G.fx.p.one({ x: f.x, y: rnd(.4, 1.5), z: f.z, s: .35, s1: .7, c: RAIN.map((v) => v * .12), a: .35, life: .35, t: 1 + (Math.random() * 3 | 0), d: 2, add: 0 }); }, () => { if (!live(f)) return; f.face(t.x, t.z); dust(G, f.x, f.z, 5);
          G.warn({ type: M.cone, x: f.x, z: f.z, yaw: f.yaw, r: 2.4 * f.scale, c: [2.2, .5, .3], a: .6, life: .34, fout: .05 }); G.after(.33, () => { if (live(f)) cut(f, { r: 2.4, arc: 100 }, H, 1, { knock: 3 }); }); }); } },
  };
  for (const n in D) { const warn = D[n].warn; D[n].warn = (f, ...q) => { pace(f); warn(f, ...q); }; }
  return D;
}
