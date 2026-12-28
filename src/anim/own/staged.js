// Deeds written the way the stands are (../stand.js): the whole man IN THE ROOM, picture by picture, from the stand and back into the stand. The gunner and the vampire are written so.
//   staged(M, STAND) => deed(seconds, events, [[second, pose, how], ...], options)        M: the measures of his skeleton (below), STAND: { armed } of stand/<class>.js
// A pose says only what moves at that moment; what it does not name goes on to the next key that names it:
//   boots { L: [out, ahead, up], R: … }   centimetres of a man of 1.80, as in a stand; `up` lifts the ankle      on, over, sit, up   where the pelvis is over them; nobody squats: up 2 (as it is unless told) is a straight leg, -10 a deep one
//   hips, chest, head (spine, neck)       degrees [forward, to his left, left side up], against the way he faces          turn   the whole of him, boots and all, so many degrees to his left
//   aL fL hL aR fR hR                     directions [outward, up, forward] in the room, whatever the breast does under them; R: [a, f, h] all three; R: { to, pole, h }: the hollow of the hand at a point, metres [outward, up, forward] from between the shoulders
//   gripL, gripR                          how far the fingers are closed, 0 to 74        jaw   degrees        keep: 'R L hips'   these are held as they were until now
//   how      nothing: he goes through it without stopping; 'x' it lands (arrives at full speed); 'h' he stops here
// The pelvis is first, breast and arm after it, what the hand holds last: LEAD does that to every deed (`lag`: how much of it), and at an 'x' the weapon is there to the hundredth.
import { late } from './kit.js'; import { qEuler, qMul, qInvMul, qRot, qArc, qPart, DEG } from '../../core/math.js';
const ARMS = ['aL', 'fL', 'hL', 'aR', 'fR', 'hR'], BODY = ['hips', 'spine', 'chest', 'neck', 'head'], LEAD = { seat: -.035, turn: -.03, hips: -.04, spine: -.03, chest: -.02, neck: 0, head: -.015, aL: 0, aR: 0, fL: .012, fR: .012, hL: .022, hR: .022 };
const Q = () => new Float64Array(4), eul = (e) => { const o = Q(); qEuler(o, 0, ...e); return o; }, un = (a, b) => { const o = Q(); qInvMul(o, 0, a, 0, b, 0); return o; }, rot = (q, v) => { const o = [0, 0, 0]; qRot(o, 0, q, 0, ...v); return o; }, back = (q, v) => rot([-q[0], -q[1], -q[2], q[3]], v);
const angles = ([x, y, z, w]) => [Math.atan2(2 * (w * x - y * z), 1 - 2 * (x * x + z * z)) / DEG, Math.atan2(2 * (w * y - x * z), 1 - 2 * (y * y + z * z)) / DEG, Math.asin(Math.max(-1, Math.min(1, 2 * (x * y + w * z)))) / DEG];
const add = (a, b, k = 1) => a.map((x, i) => x + b[i] * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((x) => x / l); }, mid = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k), r3 = (v) => v.map((x) => Math.round(x * 1000) / 1000);
/** The shape of a way through its keys: it never overshoots, goes through what lies between without stopping, and comes to rest only where it turns round, or where it is told to. */
function way(K) {
  const n = K.length, c = K[0][1].length, h = K.map((k, i) => (i ? k[0] - K[i - 1][0] : 0)), T = K.map(() => [new Array(c).fill(0), new Array(c).fill(0)]);
  for (let j = 0; j < c; j++) { const s = K.map((k, i) => (i ? (k[1][j] - K[i - 1][1][j]) / h[i] : 0)); for (let i = 0; i < n; i++) { const e = K[i][2], a = s[i], b = i < n - 1 ? s[i + 1] : 0; let m = i && i < n - 1 && a * b > 0 ? (3 * (h[i] + h[i + 1])) / ((2 * h[i + 1] + h[i]) / a + (h[i + 1] + 2 * h[i]) / b) : 0; if (e === 'h') m = 0; T[i][0][j] = e === 'x' ? a * 1.7 : m; T[i][1][j] = e === 'x' ? b * .5 : m; } }
  return (t) => { if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 1; while (K[i][0] < t) i++; const a = K[i - 1], b = K[i], d = h[i], u = (t - a[0]) / d, u2 = u * u, u3 = u2 * u; return a[1].map((x, j) => x * (2 * u3 - 3 * u2 + 1) + T[i - 1][1][j] * d * (u3 - 2 * u2 + u) + b[1][j] * (3 * u2 - 2 * u3) + T[i][0][j] * d * (u3 - u2)); };
}
/** M: { tall, leg: its length, hip: how far ahead of the middle the pelvis was made, foot: [left, right] the same of the ankles, wide: moves.track.stand, L, R: { c: collar bone from the joint of the breast, s: shoulder from the collar bone, a: how the upper arm was made, l: [upper arm, forearm], g: wrist to the hollow of the hand }, base: the stance as the rig has it (all that is written lies on top of it), aim(v, 'L' or 'R'): what a hand has to be told so that its weapon looks there } */
export const staged = (M, S) => {
  const cm = M.tall / 180, B = (c) => M.base[c] || [0, 0, 0], aim = M.aim || ((v) => v);
  const seat = (p) => { const f = p.on === 'L' ? p.boots.R : p.boots.L, c = p.on === 'L' ? p.boots.L : p.boots.R, g = p.on === 'L' ? 1 : -1, k = p.over ?? .68, [sx, sz] = p.sit || [0, 0]; return [-g * f[0] + (g * c[0] + g * f[0]) * k + sx, p.up ?? 2, f[1] + (c[1] - f[1]) * k + 4.5 + sz]; };
  const reach = (m, to, pole) => { let a = unit(add(to, m.c, -1)), f = a; const p = unit(pole); for (let n = 0; n < 4; n++) { const o = Q(), w = Q(); qArc(o, 0, ...m.a, ...a); qPart(w, 0, o, 0, .18); const s = add(m.c, rot(w, m.s)), L2 = m.l[1] + m.g, v = add(to, s, -1), d = Math.max(Math.abs(m.l[0] - L2) * 1.05, Math.min((m.l[0] + L2) * .998, Math.hypot(...v))), u = unit(v), x = (m.l[0] ** 2 - L2 ** 2 + d * d) / (2 * d), y = Math.sqrt(Math.max(0, m.l[0] ** 2 - x * x)), q = unit(add(p, u, -dot(p, u))), e = add(u.map((k) => k * x), q, y); a = unit(e); f = unit(add(u.map((k) => k * d), e, -1)); } return [a, f]; };
  const arm = (s, w, chest) => { if (Array.isArray(w)) return w; const m = M[s], g = s === 'L' ? 1 : -1, C = eul(chest), v = (x) => back(C, [x[0] * g, x[1], x[2]]), [a, f] = reach(m, v(w.to), v(w.pole || [.7, -.7, -.3])); return [...[a, f].map((x) => { const y = rot(C, x); return [y[0] * g, y[1], y[2]]; }), w.h]; };
  return (dur, ev, keys, o = {}) => {
    const { lag = 1, ...more } = o, hold = more.hold || more.loop, W = { ...S, boots: { L: S.boots.L.slice(0, 2).concat(0), R: S.boots.R.slice(0, 2).concat(0) }, turn: 0 }, home = { ...W, boots: { ...W.boots } }, tr = {}, grip = (c) => Math.abs(B('fing' + c[4])[2]);
    const K = [[0, keys[0]?.[0] === 0 ? keys[0][1] : {}, 'h', 1], ...keys.filter((k) => k[0] > 0), ...(hold ? [] : [[dur, {}, 'h', 1]])];
    K.forEach(([t, p0, e, all]) => {
      const p = { ...p0 }, said = new Set(); if (all && t) { const was = W.turn; for (const c of ['sit', 'up', 'spine', 'neck', 'gripL', 'gripR', 'jaw']) delete W[c]; Object.assign(W, home, { boots: { ...home.boots }, turn: Math.round(was / 360) * 360 }); }
      for (const c of (p.keep || '').split(' ').filter(Boolean)) if (c === 'L' || c === 'R') for (const k of 'afh') said.add(k + c); else said.add(c); delete p.keep;
      for (const s of 'LR') if (p.boots?.[s]) { W.boots[s] = [p.boots[s][0], p.boots[s][1], p.boots[s][2] || 0]; said.add('b' + s); } if (p.on && p.on !== W.on && !('sit' in p)) delete W.sit;
      for (const c of ['on', 'over', 'sit', 'up']) if (c in p) { W[c] = p[c]; said.add('seat'); } if (p.boots) said.add('seat');
      for (const c of BODY) if (p[c]) { W[c] = p[c]; said.add(c); } if ((p.hips || p.chest) && !p.spine) { delete W.spine; said.add('spine'); } if ((p.chest || p.head) && !p.neck) { delete W.neck; said.add('neck'); }
      if ('turn' in p) { W.turn = p.turn; said.add('turn'); } for (const c of ['gripL', 'gripR', 'jaw']) if (c in p) { W[c] = p[c]; said.add(c); }
      for (const s of 'LR') if (p[s]) { const [a, f, h] = arm(s, p[s], W.chest); for (const [k, v] of [['a', a], ['f', f || a], ['h', h || f || a]]) { W[k + s] = unit(v); said.add(k + s); } } for (const c of ARMS) if (p[c]) { W[c] = unit(p[c]); said.add(c); }
      if (all) for (const c of ['seat', 'bL', 'bR', 'turn', ...BODY, ...ARMS, ...['gripL', 'gripR', 'jaw'].filter((c) => tr[c])]) said.add(c);
      for (const c of said) (tr[c] ||= []).push([t, c === 'seat' ? seat(W) : c === 'turn' ? [W.turn] : c === 'bL' ? W.boots.L : c === 'bR' ? W.boots.R : c === 'spine' ? W.spine || mid(W.hips, W.chest, .5) : c === 'neck' ? W.neck || mid(W.chest, W.head, .5) : c === 'jaw' ? [W.jaw || 0] : /^grip/.test(c) ? [W[c] ?? grip(c)] : W[c], e]);
    });
    const loose = more.loose ?? more.loop ?? ['bL', 'bR'].some((b) => tr[b].some((k) => k[1][2] > 0)), moves = [], P = {};
    for (const s of 'LR') { const L = tr['b' + s]; for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], d = Math.hypot(b[1][0] - a[1][0], b[1][1] - a[1][1]) / 100; if (d >= .015 && !a[1][2] && !b[1][2]) moves.push({ s, a: Math.max(a[0], b[0] - (.12 + d * .26)), b: b[0], d, A: a[1], B: b[1], home: i === L.length - 1 && !hold }); } }
    moves.sort((a, b) => a.b - b.b); for (let i = 1; i < moves.length; i++) { const p = moves[i - 1], m = moves[i]; if (m.s !== p.s && m.a < p.b - .02) { const a = Math.min(p.a, m.a, m.b - .2), t = (a + m.b) / 2; p.a = Math.max(0, a); p.b = m.a = t; } }          // a boot is lifted, carried and put down, one after the other
    for (const c in tr) { const L = tr[c].map((k) => [...k]), g = (LEAD[c] || 0) * lag; for (let i = 1; i < L.length - 1; i++) { const k = L[i]; if (g && !(k[2] === 'x' && g > 0)) k[0] = Math.max(L[i - 1][0] + .012, Math.min(L[i + 1][0] - .012, k[0] + g)); } if (/^(grip|jaw)/.test(c) && L[0][0] > 0) L.unshift([0, [c === 'jaw' ? 0 : grip(c)], 'h']); P[c] = way(L); }
    const steps = loose ? [] : moves.map((m) => [r3([m.a])[0], r3([m.b])[0], m.s, r3([Math.min(.11, .025 + m.d * .16)])[0], 0, ...(m.home ? ['home'] : [])]), of = { L: moves.filter((m) => m.s === 'L'), R: moves.filter((m) => m.s === 'R') };
    const boot = (s, t) => { if (tr['b' + s].some((k) => k[1][2] > 0)) { const v = P['b' + s](t); return v; } let at = tr['b' + s][0][1]; for (const m of of[s]) { if (t <= m.a) break; if (t >= m.b) { at = m.B; continue; } const u = (t - m.a) / (m.b - m.a), f = u * u * (3 - 2 * u), v = mid(m.A, m.B, f); v[2] = loose ? Math.sin(Math.PI * u) * Math.min(11, 2.5 + m.d * 16) : 0; return v; } return at; };
    const clip = { dur, ev, fade: .10, out: .20, deep: true, ...(steps.length ? { steps } : {}), ...(loose ? { loose: true } : {}), ...more }; let K1;
    const bake = () => {
      const out = [], T = new Set([0, dur, ...ev.map((e) => e[0])]); for (let i = 0; i <= Math.ceil(dur * 30); i++) T.add(Math.min(dur, i / 30)); const at = [...T].sort((a, b) => a - b).filter((t, i, A) => !i || t - A[i - 1] > .004); let last = null;
      for (const t of at) {
        const y = P.turn(t)[0], k = {}, w = {}, R = (v) => [v[0], v[1] + y, v[2]], sn = Math.sin(y * DEG), cs = Math.cos(y * DEG), turned = (x, z) => [x * cs + z * sn, z * cs - x * sn]; for (const c of BODY) w[c] = eul(R(P[c](t)));
        const h = R(P.hips(t)), hy = h[1] - 360 * Math.round(h[1] / 360), H = (v) => [h[0], v, h[2]].map((x, i) => x - B('hips')[i]); if (last !== null && Math.abs(hy - last) > 180) { const past = hy + (hy < last ? 360 : -360); out.push([t - .0015, { hips: r3(H(past)) }, 'l']); } last = hy; k.hips = H(hy);
        for (const [c, u] of [['spine', 'hips'], ['chest', 'spine'], ['neck', 'chest'], ['head', 'neck']]) k[c] = angles(un(w[u], w[c])).map((v, i) => v - B(c)[i]);
        const s = P.seat(t), [sx, sz] = turned(s[0], s[2]); k.root = [sx * cm / M.leg - B('root')[0], s[1] * cm / M.leg - B('root')[1], (sz * cm - M.hip) / M.leg - B('root')[2]];
        for (const [q, b] of ['L', 'R'].entries()) { const g = q ? -1 : 1, v = boot(b, t), [x, z] = turned(v[0] * g, v[1]); k['k' + b] = [x * g * cm / M.leg - M.wide - B('k' + b)[0], v[2] * cm / M.leg - B('k' + b)[1], (z * cm - M.foot[q]) / M.leg - B('k' + b)[2]]; }
        for (const c of ARMS) { const g = c[1] === 'L' ? 1 : -1, v = unit(P[c](t)), d = c[0] === 'h' ? aim(v, c[1]) : v, [x, z] = turned(d[0] * g, d[2]), q = back(w.chest, [x, d[1], z]); k[c] = [q[0] * g, q[1], q[2]]; }
        for (const s of 'LR') if (P['grip' + s]) { const v = P['grip' + s](t)[0], g = s === 'L' ? -1 : 1; k['fing' + s] = [0, 0, g * v - B('fing' + s)[2]]; k['tip' + s] = [0, 0, g * v * 1.15 - B('tip' + s)[2]]; } if (P.jaw) k.jaw = [P.jaw(t)[0], 0, 0];
        for (const c in k) k[c] = r3(k[c]); out.push([t, k, 'l']);
      } return out;
    };
    return Object.defineProperty(clip, 'keys', { enumerable: true, configurable: false, get: () => (K1 ||= bake()) });          // finished: bearing.js has nothing to straighten here
  };
};
/** The stand as a stance for the rig: what shows through where neither a deed nor the stand has him (walking, struck). */
export const stanceOf = (S, over = {}) => { const o = {}; for (const c of ['hips', 'spine', 'chest', 'neck', 'head', 'root', 'kL', 'kR']) o[c] = [0, 0, 0]; for (const c of ARMS) { const s = c[1] === 'L' ? 1 : -1, v = back(eul(S.chest), [S[c][0] * s, S[c][1], S[c][2]]); o[c] = r3([v[0] * s, v[1], v[2]]); } return { ...o, ...over }; };
