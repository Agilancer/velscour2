import { D, late } from './kit.js'; import { move, sample, SIZE, FPS, REST } from '../motion.js'; import { qEuler, qMul, qRot, DEG } from '../../core/math.js';

// ---- A deed as a sculptor of movement writes it (Wizard and Arcane Sorcerer, December 2026): a handful of whole figures, each said IN THE ROOM and in the words of a stand (../stand.js), and what carries always moves before what is carried.
//   deed(seconds, events, [[second, figure]...], o)      a figure names only what changes; the first and the last one are the stand itself, nobody has to write them
//   on, over, sit, up, hips, chest, head                 as in a stand: the leg that carries and how much of him, pelvis off that point and up in cm, how pelvis, breast and face look [forward, to his left, left side up]
//   boots { L, R: [out, ahead, toes out, heel up] }      a boot that is somewhere else than in the figure before STEPS there in between (o.step: which part of the time between them, [.1, .95])
//   R, L     where the wrist is, seen from its own shoulder: [outward, up, ahead] in cm of a man of 1.80 (an arm is 47 long); R by the room, L by the way the breast looks, for what lies on that hand goes with him. The elbow follows; eR, eL: which way it looks ([.55, -1, -.35])
//   hR       where the staff or wand points, by the room; hL how the open hand lies, by the breast (unsaid: along the forearm, a little up)
//   fly      cm both boots are off the floor (with o.jump: the boots go straight where the figures have them)
//   o.open: the first figure is the beginning, not the stand; o.hold, o.stay: the last one is the end; o.loop: neither; o.lead: how much of the lead below (1)
// The pelvis is ahead of its figure by LEAD seconds, the back by less, the hand not at all, and the wood comes after the hand: hips, breast, shoulder, hand, star, in that order, without anybody typing it. That is what makes a long staff look heavy: it starts late, and the trunk moves it.
const LEAD = { w: .060, boot: 0, sit: .060, up: .045, hips: .060, spine: .045, chest: .032, neck: .03, head: .045, R: .008, eR: .02, hR: -.012, L: .012, eL: .02, hL: 0, fly: 0 };
const Q = new Float64Array(32), len = (v) => Math.hypot(...v) || 1, unit = (v) => { const l = len(v); return v.map((x) => x / l); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], mid = (a, b) => a.map((v, i) => (v + b[i]) / 2), cl = (x, a, b) => Math.max(a, Math.min(b, x));
const quat = (a) => { qEuler(Q, 0, ...a); return [Q[0], Q[1], Q[2], Q[3]]; }, times = (a, b) => { Q.set(a, 4); Q.set(b, 8); qMul(Q, 12, Q, 4, Q, 8); return [Q[12], Q[13], Q[14], Q[15]]; }, turned = (q, v) => { Q.set(q, 16); qRot(Q, 20, Q, 16, ...v); return [Q[20], Q[21], Q[22]]; }, inv = (q) => [-q[0], -q[1], -q[2], q[3]];
const arc = (a, b) => { const c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], w = 1 + dot(a, b); if (w < 1e-4) return [0, 1, 0, 0]; const l = Math.hypot(...c, w); return [...c, w].map((x) => x / l); };
const about = (y, v) => { const c = Math.cos(y), s = Math.sin(y); return [v[0] * c + v[2] * s, v[1], v[2] * c - v[0] * s]; };
/** Through all the keys of a channel without a halt: it rests only where it turns round. */
const run = (L, t) => { let j = 0; while (j < L.length - 1 && t >= L[j + 1][0]) j++; const a = L[j], b = L[j + 1]; if (!b || t <= a[0]) return a[1]; const h = b[0] - a[0], u = (t - a[0]) / h, u2 = u * u, u3 = u2 * u, slope = (k, i) => { const p = L[k - 1], q = L[k], r = L[k + 1]; if (!p || !r) return 0; const d0 = (q[1][i] - p[1][i]) / (q[0] - p[0]), d1 = (r[1][i] - q[1][i]) / (r[0] - q[0]); return d0 * d1 <= 0 ? 0 : 2 * d0 * d1 / (d0 + d1); }; return a[1].map((v, i) => v * (2 * u3 - 3 * u2 + 1) + b[1][i] * (3 * u2 - 2 * u3) + slope(j, i) * h * (u3 - 2 * u2 + u) + slope(j + 1, i) * h * (u3 - u2)); };
/** S: the armed stand (stand/<class>.js). B: the body as it was made { tall, LL: leg length, fL, fR: ankles, hL, hR: hip joints, way: [left, right] degrees its boots point, up, fo: arm and forearm in metres }. */
export const mage = (S, B) => {
  const cm = B.tall / 180 /* a centimetre of a man of 1.80, in metres */, l1 = B.up / cm, l2 = B.fo / cm, w = (p) => (p.on === 'L' ? p.over ?? .68 : 1 - (p.over ?? .68)), wrist = (a, f) => { const u = unit(a), g = unit(f); return u.map((x, i) => x * l1 + g[i] * l2); }, SIDE = { L: 1, R: -1 };
  const Y = (S.chest?.[1] || 0) * DEG, sL = (v) => about(-Y, v);          // what a stand says of its left arm in the room, said by the breast
  const HOME = { w: [w(S)], sit: S.sit || [0, 0], up: [S.up || 0], hips: S.hips, chest: S.chest, head: S.head, bootL: S.boots.L, bootR: S.boots.R, R: wrist(S.aR, S.fR), eR: unit(S.aR), hR: unit(S.hR), L: wrist(sL(S.aL), sL(S.fL)), eL: unit(sL(S.aL)), hL: unit(sL(S.hL)), fly: [0] };
  /** Two bones from the shoulder to the wrist: [upper arm, forearm], both as directions. */
  const bend = (v, e) => { const d = cl(len(v), Math.abs(l1 - l2) + 6, (l1 + l2) * .992), n = unit(v), k = dot(e, n); let p = e.map((x, i) => x - n[i] * k); if (len(p) < .05) p = [.6, -.6, -.5].map((x, i) => x - n[i] * dot([.6, -.6, -.5], n)); p = unit(p); const c = cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), s = Math.sqrt(1 - c * c), a = n.map((x, i) => x * c + p[i] * s); return [a, unit(n.map((x, i) => x * d - a[i] * l1))]; };
  const POLE = [.55, -1, -.35], follow = (v, e) => { const f = bend(v, e)[1]; return unit([f[0], f[1] + .28, f[2]]); };
  /** The figures as channels: { name: [[second, numbers]...] }, and the steps between them. */
  const read = (dur, keys, o) => {
    const T = {}, steps = [], extra = [], put = (n, t, v) => (T[n] ||= []).push([t, v]), last = { L: HOME.bootL, R: HOME.bootR }, lt = { L: 0, R: 0 }, whole = !(o.open || o.loop), ends = !(o.hold || o.loop || o.stay);
    if (whole) for (const n in HOME) put(n, 0, HOME[n]);
    for (const [t, p] of keys) {
      if (p.on) put('w', t, [w(p)]); if (p.sit) put('sit', t, p.sit); if (p.up !== undefined) put('up', t, [p.up]); if (p.fly !== undefined) put('fly', t, [p.fly]); for (const n of ['hips', 'spine', 'chest', 'neck', 'head']) if (p[n]) put(n, t, p[n]);
      for (const s of 'LR') { const b = p.boots?.[s]; if (b) { put('boot' + s, t, b); if (b.some((v, i) => v !== (last[s][i] || 0)) && !(o.open && t === 0)) steps.push([s, lt[s], t, b]); last[s] = b; } if (p.boots) lt[s] = t; if (p[s]) { const e = unit(p['e' + s] || POLE); put(s, t, p[s]); put('e' + s, t, e); if (s === 'L') put('hL', t, unit(p.hL || follow(p.L, e))); } }
      if (p.hR) put('hR', t, unit(p.hR)); const x = {}; for (const n in p) if (/^(fing|tip|sh)/.test(n)) x[n] = p[n]; if (Object.keys(x).length) extra.push([t, x]);
    }
    if (ends) { for (const n in HOME) if (T[n]) put(n, dur, HOME[n]); for (const s of 'LR') { const h = HOME['boot' + s]; if (h.some((v, i) => v !== (last[s][i] || 0))) steps.push([s, lt[s], dur, h, true]); } }
    for (const n in HOME) if (!T[n]) T[n] = [[0, HOME[n]]];
    for (const n of ['hR', 'hL']) for (let L = T[n], i = L.length - 1; i > 0; i--) if (dot(L[i][1], L[i - 1][1]) < -.25) { const a = L[i - 1][1], b = L[i][1]; L.splice(i, 0, [(L[i][0] + L[i - 1][0]) / 2, unit(dot(a, b) < -.85 ? [a[0] + b[0] + .7, a[1] + b[1] + .1, a[2] + b[2] + .5] : mid(a, b))]); }          // more than a right angle: by the outside and the front, never through him
    if (o.loop) for (const n in T) { const L = T[n].filter((k) => k[0] < dur - .001); T[n] = L.length > 1 ? [...L.map(([t, v]) => [t - dur, v]), ...L, ...L.map(([t, v]) => [t + dur, v])] : L; } return { T, steps, extra };
  };
  return (dur, ev, keys, o = {}) => {
    const { T, steps, extra } = read(dur, keys, o), n = Math.round(dur * 60) + (o.loop ? 1 : 24) /* and stillness while it fades: a recording at its end begins again */, soon = o.lead ?? 1, [s0, s1] = o.step || [.10, .95]; let M;
    const ST = o.jump ? [] : steps.map(([s, a, b, to, home]) => [D(a + (b - a) * s0), D(a + (b - a) * s1), s, D(.045 + Math.min(.06, (b - a) * .1)), to[3] || 0, ...(home ? ['home'] : [])]);
    const at = (name, t) => { const k = o.loop ? 1 : Math.min(1, t / .10, Math.max(0, (dur - t) / .12)); return run(T[name], t + LEAD[name] * soon * k); };
    /** [where a boot is, where the recording says it is]: the recording has it there from the moment it is lifted, and the rig carries it over (rig.js, steps). */
    const boot = (s, t) => { const L = T['boot' + s]; if (o.jump || o.loop) { const v = run(L.map(([a, b]) => [a, [b[0], b[1], b[2] ?? 12, b[3] || 0]]), t); return [v, v]; } let from = o.open ? L[0][1] : HOME['boot' + s]; for (const [q, a, b, to] of steps) if (q === s) { const x = a + (b - a) * s0, z = a + (b - a) * s1; if (t < x) break; let u = cl((t - x) / (z - x), 0, 1); u = u * u * (3 - 2 * u); if (t < z) return [from.map((v, i) => v + ((to[i] || 0) - v) * u), to]; from = to; } return [from, from]; };
    const make = () => {
      const src = move('magic/idle'); if (!src || !REST) return null; const b0 = new Float64Array(SIZE); sample(src, 0, b0); const d = new Int16Array(n * 62), K = [], q0 = (k) => [b0[k * 4], b0[k * 4 + 1], b0[k * 4 + 2], b0[k * 4 + 3]], AT = { aL: 7, aR: 8, fL: 9, fR: 10, hL: 11, hR: 12 };
      for (let j = 0; j < n; j++) {
        const t = Math.min(dur, j / 60), e = j * 62, hips = at('hips', t), chest = at('chest', t), head = at('head', t), spine = T.spine ? at('spine', t) : mid(hips, chest), neck = T.neck ? at('neck', t) : mid(chest, head), C = quat(chest), iC = inv(C), F = turned(C, [0, 0, 1]), y = Math.atan2(F[0], F[2]), O = [], k = {}, ft = {}, sole = {}, fly = at('fly', t)[0];
        O[0] = quat(hips); O[1] = quat(spine); O[2] = O[5] = O[6] = C; O[3] = quat(neck); O[4] = quat(head);
        for (const s of ['L', 'R']) { const g = SIDE[s], [a, f] = bend(at(s, t), unit(at('e' + s, t))), h = unit(at('h' + s, t)); for (const [c, v] of [['a' + s, a], ['f' + s, f], ['h' + s, h]]) { let r = [v[0] * g, v[1], v[2]]; if (s === 'L') r = about(y, r); const i = AT[c]; O[i] = times(arc(unit(turned(q0(i), [0, 1, 0])), r), q0(i)); if (j / 60 <= dur + .001 && (j % 2 === 0 || j === Math.round(dur * 60))) { const l = turned(iC, r); k[c] = [l[0] * g, l[1], l[2]].map(D); } } }
        if (k.aL && (!K.length || K[K.length - 1][0] < D(t))) K.push([D(t), k, 'l']);
        for (const s of ['L', 'R']) { const g = SIDE[s], p = (b) => ({ x: g * b[0] * cm, z: b[1] * cm, a: g * (b[2] ?? 12), heel: b[3] || 0 }), [now, rec] = boot(s, t).map(p); ft[s] = rec; sole[s] = [now.x + Math.sin(now.a * DEG) * 4.5 * cm, now.z + Math.cos(now.a * DEG) * 4.5 * cm]; O[s === 'L' ? 13 : 14] = quat([rec.heel, rec.a - g * B.way[s === 'L' ? 0 : 1], 0]); }
        const wl = at('w', t)[0], sit = at('sit', t), over = (i) => sole.R[i] + (sole.L[i] - sole.R[i]) * wl + sit[i] * cm, V = [(over(0) - (B.hL[0] + B.hR[0]) / 2) / B.LL, REST[1] + (at('up', t)[0] + fly) * cm / B.LL, (over(1) - (B.hL[2] + B.hR[2]) / 2) / B.LL];
        for (const s of ['L', 'R']) { const i = s === 'L' ? 3 : 6, f = B['f' + s], q = ft[s]; V[i] = REST[i] + (q.x - f[0]) / B.LL; V[i + 1] = REST[i + 1] + (fly * cm + Math.sin(q.heel * DEG) * f[1] * .9) / B.LL; V[i + 2] = REST[i + 2] + (q.z - f[2]) / B.LL; }
        for (let i = 0; i < 15; i++) { const s = (O[i][3] < 0 ? -1 : 1) * 32767; for (let c = 0; c < 3; c++) d[e + i * 3 + c] = Math.round(O[i][c] * s); } for (let i = 0; i < 9; i++) d[e + 45 + i] = Math.round(V[i] * 4096); for (const [i, s] of [[0, 'L'], [3, 'R']]) { const a = ft[s].a * DEG; d[e + 56 + i] = Math.round(Math.sin(a) * 16300); d[e + 57 + i] = 819; d[e + 58 + i] = Math.round(Math.cos(a) * 16300); }
      }
      return { m: { name: 'magic/idle*', dur: (n - 1) / FPS, k: n, f: Uint16Array.from({ length: n }, (_, j) => j), d, mir: false }, K: [...K, ...extra].sort((a, b) => a[0] - b[0]) };
    }, all = () => (M ||= make()), { lead, step, open, stay, jump, ...more } = o;
    return late({ parts: [{ mo: 'magic/idle', from: 0, rate: 60 / FPS, t0: 0, t1: dur, get m() { return all()?.m; }, set m(v) { /* it is made, not found */ } }], dur, ev, full: true, deep: true, keep: ['aL', 'fL', 'hL', 'aR', 'fR', 'hR'] /* the arms are written, in the stand and in the deed: nothing recorded shows between the two */, fade: .07, out: .22, ...(jump ? { loose: true } : { steps: ST }), ...more }, () => all()?.K || []);
  };
};
/** The moment something leaves him, and the rush of air before it. */
export const goes = (t, w = .1, n = 'cast') => [[D(Math.max(.02, t - w)), 'whoosh'], [t, n]];
/** The stand once more in the old words of a stance (parts on top of one another, arms by the breast, leg lengths): so that nothing of a recorded idler shows through for the quarter of a second in which a deed and the stand hand him over to one another. */
export const ground = (S, B) => {
  const cm = B.tall / 180, W = { hips: S.hips, chest: S.chest, head: S.head }; W.spine = mid(W.hips, W.chest); W.neck = mid(W.chest, W.head); const R = {}, r3 = (v) => v.map((x) => Math.round(x * 1000) / 1000); let up = null;
  for (const c of ['hips', 'spine', 'chest', 'neck', 'head']) { if (up) { const [x, y, z, w] = times(inv(quat(W[up])), quat(W[c])); R[c] = r3([Math.atan2(2 * (w * x - y * z), 1 - 2 * (x * x + z * z)) / DEG, Math.atan2(2 * (w * y - x * z), 1 - 2 * (y * y + z * z)) / DEG, Math.asin(cl(2 * (x * y + w * z), -1, 1)) / DEG]); } else R[c] = r3(W[c]); up = c; }
  const iC = inv(quat(S.chest)); for (const c of ['aL', 'fL', 'hL', 'aR', 'fR', 'hR']) { const g = c[1] === 'L' ? 1 : -1, v = turned(iC, [S[c][0] * g, S[c][1], S[c][2]]); R[c] = r3(unit([v[0] * g, v[1], v[2]])); }
  const at = (s) => { const g = s === 'L' ? 1 : -1, b = S.boots[s]; return [g * b[0] * cm, b[1] * cm, g * (b[2] ?? 12)]; }, L = at('L'), Z = at('R'), wl = S.on === 'L' ? S.over : 1 - S.over, sole = (b) => [b[0] + Math.sin(b[2] * DEG) * 4.5 * cm, b[1] + Math.cos(b[2] * DEG) * 4.5 * cm], a = sole(L), z = sole(Z);
  R.root = r3([(z[0] + (a[0] - z[0]) * wl - (B.hL[0] + B.hR[0]) / 2) / B.LL, 0, (z[1] + (a[1] - z[1]) * wl - (B.hL[2] + B.hR[2]) / 2) / B.LL]); R.kL = r3([(L[0] - B.fL[0]) / B.LL, 0, (L[1] - B.fL[2]) / B.LL]); R.kR = r3([-(Z[0] - B.fR[0]) / B.LL, 0, (Z[1] - B.fR[2]) / B.LL]); return R;
};
