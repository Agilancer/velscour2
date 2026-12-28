// What a body does by itself while it stands: it draws breath, and now and then it does something small. Laid over recording, stance and poise alike, for heroes, foes and townsfolk (rig.js, update).
//   respire  one breath. Air goes in quickly (.38 of the time), falls out more slowly (.47), and nothing happens until the next (.15): a sine wave is a pump. Numbers: docs/style/posing.md
//   stir     every 6 to 14 seconds, each body by its own dice: a look round, a shift of the grip, a roll of one shoulder, the weight onto the other leg with the free heel off the floor

export const IN = .38, OUT = .47;
/** How full the chest is, 0 to 1, at p (0 to 1) of a breath. Comes to rest softly at both ends, and the first of what goes out goes fastest: ribs fall by themselves. */
export function respire(p) { p -= Math.floor(p); if (p < IN) return .5 - .5 * Math.cos(Math.PI * p / IN); const u = (p - IN) / OUT; if (u >= 1) return 0; const e = Math.pow(u, .85); return 1 - e * e * (3 - 2 * e); }

const ease = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); }, bump = (a, b, c, d, x) => ease(a, b, x) * (1 - ease(c, d, x));
/** Each: how many seconds, and what it adds at the moment t. k: +1 to his left, -1 to his right; s: how strongly, .75 to 1.15; T: the seconds it takes. o: put (degrees on trunk and head), arm (on a direction), clav [left, right] in degrees, heel [left, right] in degrees. */
const DEEDS = {
  scan: [2.9, (t, k, s, T, o) => { const a = bump(.1, .75, 1.25, 1.9, t) * 12 - bump(1.35, 2.05, 2.25, T, t) * 7, l = bump(.0, .5, 1.1, 1.7, t) * 3; o.put('head', -Math.abs(a) * .10, a * .62 * s * k, l * .5 * k); o.put('neck', 0, a * .38 * s * k, 0); o.put('chest', 0, l * .7 * s * k, 0); }],          // the head goes, the chest comes a little after it
  heft: [1.7, (t, k, s, T, o) => { const a = bump(.0, .28, .34, .62, t) + .55 * bump(.62, .86, .92, T, t), b = bump(.08, .36, .42, .74, t); o.arm('f', 0, .10 * a * s, -.03 * a * s); o.arm('h', 0, .16 * b * s, 0); o.clav[o.hand] += 1.6 * a * s; o.put('chest', 0, 0, (o.hand ? 1 : -1) * .7 * a * s); }],          // he feels its weight: up, down, and settled
  roll: [2.0, (t, k, s, T, o) => { const q = k > 0 ? 0 : 1, a = bump(.0, .55, .8, 1.6, t), b = bump(.35, .85, 1.0, T, t); o.clav[q] += 5.5 * a * s; o.back[q] += 4.5 * b * s; o.put('chest', -1.0 * b * s, -k * 1.2 * b * s, -k * 1.0 * a * s); o.put('neck', 0, 0, -k * 2.2 * a * s); }],          // one shoulder up, back and down, the neck makes room
  shift: [4.4, (t, k, s, T, o) => { const a = bump(.0, .9, 3.0, T, t), h = bump(.6, 1.4, 1.9, 2.8, t); o.root(k * .028 * a * s, -.004 * Math.sin(Math.PI * Math.min(1, t / .9)) * s); o.put('hips', 0, k * 1.2 * a * s, k * 2.4 * a * s); o.put('spine', 0, 0, -k * 1.6 * a * s); o.put('chest', 0, -k * 1.0 * a * s, -k * 1.4 * a * s); o.put('head', 0, 0, k * .6 * a * s); o.heel[k > 0 ? 1 : 0] += 12 * h * s; }],
};
export const STIRS = Object.keys(DEEDS);

/** One step in the life of somebody who stands (w: how much he only stands, 0 to 1). G.stir: { every: [6, 14], of: ['scan', ...], s: 1 }, or 0 for who never moves. fix: what he has no hand or eyes free for just now. */
export function stir(R, dt, w, G, o, fix) {
  const C = G.stir; if (C === 0) return; const S = R.stirs ||= { n: Math.floor(R.seed * 7919) | 0, t: 0, wait: 0, k: null }, dice = () => { S.n = (S.n + 0x6D2B79F5) | 0; let t = Math.imul(S.n ^ (S.n >>> 15), 1 | S.n); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }, [a, b] = C?.every || [6, 14];
  if (!S.wait) S.wait = 1.5 + dice() * b; if (w < .5 && !S.k) { S.wait = Math.max(S.wait, a * .4); return; }
  if (!S.k) { if ((S.wait -= dt) > 0) return; const L = (C?.of || STIRS).filter((n) => !fix[n] && n !== S.was); S.wait = a + dice() * (b - a); if (!L.length) return; S.k = S.was = L[Math.floor(dice() * L.length)]; S.t = 0; S.side = dice() < .5 ? -1 : 1; S.s = (.75 + dice() * .4) * (C?.s ?? 1); S.on = 1; }
  const D = DEEDS[S.k]; S.t += dt; S.on += ((w > .5 && !fix[S.k] ? 1 : 0) - S.on) * (1 - Math.exp(-9 * dt)); if (S.t >= D[0] || S.on < .02) { S.k = null; return; } D[1](S.t, S.side, S.s * S.on * w, D[0], o);          // something happens: it is let go of, not broken off
}
