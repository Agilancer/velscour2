// The Paladin's book. Burnt gold, stained glass, church iron, candle wax and old blood. See kit.js for the words.
import { K, P, T, TAU, rnd, pick, mul, lerp, ease, clamp } from './kit.js';
import { discharge, sparks, spare } from './discharge.js';
const gold = P('#ffc45a', 2.6, '#7a3206', .9), pale = P('#fff0cc', 2.4, '#8a6a34', .8), ruby = P('#ff4a30', 2.4, '#5a0608', .9), blue = P('#6a9cff', 2.2, '#0c1c5c', 1), iron = P('#ffb060', 1.6, '#4a443e', .9), brass = P('#ffd890', 1.8, '#a06a22', .9), ember = P('#ff8a2c', 3, '#7a1404', .9), dawn = P('#ff9a7a', 2.4, '#7a1e4c', .8), black = P('#ffb648', 2.8, '#120a06', 1), frost = P('#a8dcff', 2.2, '#17406e', 1), storm = P('#a8b8ff', 3, '#20247c', 1), marble = P('#ffe6b0', 2, '#8c8276', 1), crimson = P('#ff5040', 1.7, '#8a0c10', 1), wax = P('#ffdf9a', 2.4, '#b89a68', .8);
const steel = P('#ffe2ac', 2.2, '#9a9aa6', 1), HALF = Math.PI / 2;
export const models = ['t_angel_statue', 'worldend_hammer', 'judgement_mace', 'saint_sword', 'executioner', 'gate_shield', 'cathedral_shield', 'sun_mace'];

// Narrow panes open from a hinge. Their lit edges turn to the viewer in
// succession, leaving the centre and the hero's silhouette clear.
function rose(s, x, y, z, r, n, angle, tilt = 0) {
  const palette = [gold, ruby, pale, blue];
  s.ring(n, (a, i) => {
    const dx = Math.cos(a), dz = Math.sin(a), col = palette[i % 4];
    const length = r * (i % 2 ? .64 : .93);
    s.form('lancet', x + dx * r * .15, y, z + dz * r * .15, [.49, length, .49],
      { mat: 'glass', c: col.c, d: col.d, dir: [dx, tilt, dz], roll: a, life: .63, wait: i * .009,
        in: .115, how: 'grow', out: .38, bye: 'burn', tick: (k, u, dt, t) => {
          const arc = tilt + .7 * (1 - ease(clamp(t / .22)));
          k.dir = [dx, arc, dz]; k.roll = a + t * 3; k.y = y + .28 * Math.sin(u * Math.PI);
        } });
  }, angle);
  s.bits([T.ember, T.mote, T.cross], x, y, z, 14, { weak: true, cs: [gold.c, pale.c], flat: true, r: [.1, r * .82],
    up: 1.4, vy: .6, v: [.25, 1.4], d: .8, s: [.042, .09], s1: .012, life: [.32, .89] });
}

function gild(s, x, y, z, scale, yaw) {
  // Foreshortened slivers of blue and ruby glass in a white-gold flash.
  for (let i = 0; i < 4; i++) {
    const a = yaw + i * HALF, dx = Math.sin(a), dz = Math.cos(a);
    s.form('lancet', x, y, z, [.54, scale * (i % 2 ? .94 : .65), .54],
      { mat: 'prism', dir: [dx, i % 2 ? .38 : .85, dz], life: .32, in: .045, how: 'grow',
        out: .21, c: (i === 1 ? blue : i === 3 ? ruby : pale).c, d: brass.d });
  }
  s.one(T.flare, x, y, z, { c: pale.c, s: scale, s1: .10, a: .83, rot: .78, life: .18 });
  sparks(s, x, y, z, gold.c, 10, 5.2);
}

/** Seven prayers light seven candles on the iron wheel over his head. Then the chains let go. */
export const signature = {
  pal: [ember, iron, wax, gold], snd: { land: [['slam', 1.2, .55], ['gate', .9, .5], ['bell', .7, .5], ['~hiss', .5, 1400, 300, 1.1, .8, .1]], hit: [['block', .4, .6]] },
  worn(s) {
    const c = s.c, at = { x: c.x, y: 2.4, z: c.z }, lit = []; let was = 0, spin = 0, seen = .001, wheel = null; const l = s.lamp(c.x, 2.4, c.z, 0, 3.6); s.v = s.hand('R').clone();
    wheel = s.form('corona', at.x, at.y, at.z, .54, { p: 1, mat: 'metal', d: [.085, .072, .062], life: 0, in: .5, how: 'fade', out: .12 });
    return (dt, t, n, need) => {
      const h = c.body.at('head', s.v), k = Math.min(1, dt * 24); at.x += (h.x - at.x) * k; at.z += (h.z - at.z) * k; at.y += (h.y + .5 - at.y) * k; if (n < was) { seen = .001; lit.length = 0; } seen = Math.min(1, seen + dt * 1.6); if (n > was) for (let i = was; i < n; i++) { const a = i / 7 * TAU + spin; s.bits(T.ember, at.x + Math.cos(a) * .27, at.y + .17, at.z + Math.sin(a) * .27, 5, { v: [.4, 1.4], g: 4, s: [.012, .03], life: [.3, .6] }); s.say([['chime', .16, .7 + i * .09]], c.x, c.z); } was = n;
      spin += dt * (.35 + n * .10); wheel.x = at.x; wheel.y = at.y + (1 - seen) * 1.4; wheel.z = at.z; wheel.yaw = -spin; wheel.a = seen; wheel.pitch = clamp((at.z - h.z) * .5, -.3, .3); wheel.roll = clamp((h.x - at.x) * .5, -.3, .3); l.x = at.x; l.y = at.y + .3; l.z = at.z; l.p = n * 1.5 * (.9 + .1 * Math.sin(t * 21));
      for (let i = 0; i < n; i++) if (Math.random() < .5) { const a = i / 7 * TAU + spin; s.one(pick([21, 22, 23, 24]), at.x + Math.cos(a) * .27, wheel.y + .19, at.z + Math.sin(a) * .27, { s: .085, s1: .04, vy: .3, a: .95, life: .12, rot: 0 }); }
    };
  },
  mark(s, x, z, r, lead) {
    s.sigil(x, z, r, { p: 1, rings: 2, n: 7, fill: 'none', band: 'teeth', life: lead + .1, in: lead * .8, how: 'close', c: [.9, .22, .05] }); const big = s.form('corona', x, 9, z, r * 1.9, { p: 1, mat: 'metal', d: [.10, .085, .072], life: 1.5, in: .08, how: 'fade', out: .4, bye: 'burn', yaw: rnd(0, 6), pitch: .10, tick: (k, u, dt, t) => { const e = clamp(t / lead); k.y = lerp(10, .55, e * e * e); k.pitch = t > lead ? Math.sin((t - lead) * 17) * .07 * Math.exp(-(t - lead) * 4) : .16 * (1 - e); k.yaw += dt * (t > lead ? 0 : .9); } }), l = s.lamp(x, 8, z, 40, 9, lead + 1.2);
    s.during(lead, () => { l.y = big.y + .6; for (let i = 0; i < 7; i++) { const a = i / 7 * TAU - big.yaw; s.one(pick([21, 22, 23, 24]), x + Math.cos(a) * r * .95, big.y + r * .62, z + Math.sin(a) * r * .95, { s: .55, s1: .15, vy: 2, a: .9, life: .22, rot: 0 }); } });
    for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + .5; s.strand('chain', .11, (u) => [x + Math.cos(a) * r * .5 * (1 - u), big.y + r * .9 + u * 9, z + Math.sin(a) * r * .5 * (1 - u)], { p: 1, life: lead, in: .05, out: .15 }); }
  },
  land(s, x, z, r) {
    s.quake(1, x, z); s.wave(x, z, 1.2, .8, .55); s.light(x, 1.4, z, 90, r * 2.6, .45); s.sigil(x, z, r * 1.25, { rings: 0, fill: 'cracks', life: 5, in: .06, out: 2, c: mul(ember.c, .7), d: [.012, .01, .008] }); s.dust(x, .2, z, 18, { flat: true, r: [r * .7, r], v: [2, 7] }); s.chips(x, .1, z, 30, { flat: true, r: [r * .6, r], v: [3, 9] });
    s.ring(7, (a) => { const X = x + Math.cos(a) * r * .95, Z = z + Math.sin(a) * r * .95; s.bits([21, 22, 23, 24], X, .3, Z, 9, { v: [.5, 2.5], up: 2.2, s: [.25, .6], s1: .05, life: [.3, .8] }); s.bits(T.gob, X, .5, Z, 6, { p: 2, add: 0, lit: 1, c: [.75, .55, .30], v: [2, 5], up: 1, g: 12, land: 2, s: [.05, .13], life: 1.6 }); });
    for (let i = 0; i < 3; i++) { const a = rnd(0, TAU), b = a + rnd(1.2, 2.2); s.strand('chain', .12, (u, t) => [x + lerp(Math.cos(a) * r * .4, Math.cos(b) * r * 1.3, u) , .08 + Math.max(0, 2.6 * (1 - t * 2.6)) * Math.sin(u * 3.1) + .05 * Math.sin(u * 9), z + lerp(Math.sin(a) * r * .4, Math.sin(b) * r * 1.3, u) + Math.sin(u * 7 + i) * .35], { p: 1, life: 2.4, in: .02, out: .8 }); }
  },
  field(s, f) {
    const C = []; s.ring(7, (a, i) => { const X = f.x + Math.cos(a) * f.r * .92, Z = f.z + Math.sin(a) * f.r * .92; s.form('candle', X, 0, Z, [1.3, rnd(1.1, 1.7), 1.3], { p: 2, mat: 'flesh', c: [.6, .34, .12], d: [.62, .46, .26], life: 0, in: .3, how: 'rise', out: .5, bye: 'rise', wait: i * .04 }); C.push([X, Z]); }); s.sigil(f.x, f.z, f.r, { p: 3, n: 7, st: 3, rings: 2, band: 'runes', fill: 'none', life: 0, in: .5, out: .6, spin: .25, c: [1.1, .42, .08], d: [.10, .025, .006] }); const l = s.lamp(f.x, .9, f.z, 16, f.r * 1.6, 0, { flick: .3 });
    return () => { for (const [X, Z] of C) if (Math.random() < .30) s.one(pick([21, 22, 23, 24]), X, 1.45, Z, { s: .17, s1: .05, vy: .8, a: .85, life: .3, rot: rnd(-.2, .2) }); };
  },
  hit(s, u, h) { s.gush(h.x, h.y, h.z, h.dot ? 2 : 16, { v: [3, 8], up: 1.2 }); s.bits(T.ember, h.x, h.y, h.z, h.dot ? 3 : 10, { v: [2, 5], g: 8, land: 3, s: [.02, .05] }); },
};
/** The roof opens and one of the stone angels lets go. It has been looking down at them for four hundred years. */
export const ultimate = {
  pal: [pale, marble, gold], snd: { cast: [['~tone', .5, 55, 41, 1.0, 'sawtooth'], ['wind', .9, .5], ['choir', .5, .8]], land: [['slam', 1.5, .38], ['gate', 1, .35], ['bell', .8, .35], ['~hiss', .7, 900, 120, 1.6, .7, .05]] },
  clip: K(1.35, [[.30, 'whoosh'], [.70, 'cast']], [[.34, { chest: [-22, 0, 0], spine: [-10, 0, 0], arms: [.55, .82, .10], fores: [.10, .98, .10], hands: [-.1, .98, .1], root: [0, .06, -.02], head: [-34, 0, 0], neck: [-14, 0, 0], jaw: [10, 0, 0] }, 'o'], [.60, { chest: [-26, 0, 0], arms: [.62, .78, .06], root: [0, .09, -.04], head: [-38, 0, 0] }], [.74, { chest: [40, 0, 0], spine: [16, 0, 0], arms: [.40, -.72, .55], fores: [.05, -.86, .50], hands: [0, -1, .1], root: [0, -.56, .08], kL: [.05, 0, .34], kR: [.05, .08, -.40], head: [4, 0, 0], neck: [6, 0, 0], jaw: [26, 0, 0] }, 'i'], [1.10, { chest: [36, 0, 0], root: [0, -.54, .08], head: [-4, 0, 0] }]]),
  mark(s, x, z, r, lead) {
    s.sigil(x, z, r * 1.05, { rings: 0, band: 'none', fill: 'pool', life: lead + .3, in: lead, how: 'fade', c: [.02, .02, .03], d: [.004, .004, .006], a: .8 }); s.beam('pillar', [x, 0, z], [x, 16, z], r * .55, { k: .16, life: lead + .35, p: 0 });
    const g = s.statue('t_angel_statue', x, 15, z, 2.1, 4.6, (k, dt, t) => { const e = clamp(t / lead); k.y = lerp(15, -.3, e * e * e); k.roll = t > lead ? .05 * Math.sin((t - lead) * 13) * Math.exp(-(t - lead) * 3.4) + .05 * clamp((t - lead) * 2) : .10 * (1 - e); }, { yaw: Math.PI / 4, out: 1 });
    s.during(lead, () => { for (let i = 0; i < 3; i++) { const [a, b] = s.spot(x, z, r * .5); s.one(T.feather, a, g.y + rnd(2, 6), b, { p: 0, vy: 3, s: .22, s1: .1, a: .8, life: .5, spin: 4, rot: rnd(0, 6) }); } });
  },
  land(s, x, z, r) {
    s.light(x, 3, z, 46, r * 2, .4); s.sigil(x, z, r * 1.5, { rings: 0, fill: 'cracks', life: 7, in: .05, out: 2.5, c: mul(gold.c, .8), d: [.012, .01, .009] }); for (let i = 0; i < 3; i++) s.sigil(x, z, r, { y: .06 + i * .5, wait: i * .05, rings: 1, band: 'none', life: .55, in: .02, to: 1.9, how: 'fade', c: mul(pale.c, .7 - i * .18) });
    s.ring(14, (a, i) => { const d = r * rnd(.55, 1.05), k = rnd(.35, .95); s.form('boulder', x + Math.cos(a) * d * .4, .3, z + Math.sin(a) * d * .4, k * .55, { p: 1, mat: 'stone', d: [.26, .24, .21], c: [.5, .34, .14], v: [Math.cos(a) * rnd(3, 7), rnd(5, 10), Math.sin(a) * rnd(3, 7)], g: 17, spin: [rnd(-6, 6), rnd(-6, 6), 3], land: k * .22, life: 3.4, in: 0, out: .7 }); });
    s.dust(x, .3, z, 26, { flat: true, r: [r * .5, r], v: [3, 9], s: [.4, .8], s1: [1.1, 2], a: [.15, .35], c: [.09, .08, .07] }); s.chips(x, .2, z, 50, { v: [4, 13], up: 1.8, s: [.05, .16] }); s.bits(T.feather, x, 3, z, 40, { p: 0, v: [1, 5], up: 1.4, g: .8, d: 1.2, s: [.12, .26], life: [1.4, 2.8], spin: 3, a: .8, c: [1.1, .95, .7] });
    s.after(.5, () => { s.ring(2, (a, i) => { const X = x + (i ? .22 : -.22); s.one(T.flare, X, 6.1, z + .5, { s: .5, s1: .3, life: 1.8, a: .8, p: 2 }); }); s.light(x, 5, z, 30, 9, 1.6); });
    s.after(3.6, () => { s.chips(x, 1.5, z, 40, { r: [0, 1.2], h: [0, 4], v: [.5, 3], s: [.05, .18] }); s.dust(x, .6, z, 16, { r: [0, 1.6], h: [0, 3], v: [.5, 2] }); });
  },
  hit(s, u, h) { s.gush(h.x, h.y, h.z, 26, { v: [4, 12], up: 1.8 }); s.pool(u.x, u.z, 2.4, .95); },
};

export default {
  // ================================================================================================ Holy Wrath
  // a splinter of a church window, thrown from the hip
  'Holy Bolt': {
    pal: [gold, ruby, blue], trail: false, fast: 15, snd: { cast: [['chime', .5, 1.5], ['~hiss', .25, 5200, 2400, .16, 2]], hit: [['pot', .35, 1.7], ['holy_hit', .5, 1.2]] },
    clip: K(.40, [[.07, 'whoosh'], [.14, 'cast']], [[.07, { chest: [6, -34, 4], spine: [2, -8, 0], aR: [.52, -.80, -.30], fR: [.10, -.55, .82], hR: [.05, -.80, .60], root: [0, -.10, -.05], head: [0, 20, 0] }], [.15, { chest: [6, 22, -4], aR: [.30, -.30, .90], fR: [.02, .28, .96], hR: [.02, .62, .78], root: [.01, -.08, .10], kL: [.02, 0, .22], head: [0, -14, 0] }, 'e'], [.26, { chest: [4, 26, -4], fR: [-.02, .40, .91], hR: [0, .80, .60] }]]),
    shot(s, q) {
      for (const side of [-1, 1]) {
        s.tail(q, 'light', .084, { n: 12, up: side * .152, c: (side > 0 ? blue : ruby).c, out: .26 });
      }
      s.fly(q, 'shard', [.9, .75, .9], { mat: 'glass', twirl: 11 }); s.tail(q, 'silk', .098, { p: 1, n: 9 }); s.tail(q, 'light', .12, { n: 6 }); q.lamp = s.lamp(q.x, 1, q.z, 9, 3.4); q.tick = () => { q.lamp.x = q.x; q.lamp.z = q.z; }; },
    die(s, q) { s.G.stage.lights.remove(q.lamp); for (let i = 0; i < 5; i++) s.form('shard', q.x, q.y, q.z, rnd(.14, .28), { p: i % 3, mat: 'glass', v: [q.vx * .12 + rnd(-2, 2), rnd(1, 3.4), q.vz * .12 + rnd(-2, 2)], g: 12, spin: [9, 5, 3], life: .6, land: .04, in: 0 }); },
    hit(s, u, h) { gild(s, h.x, h.y, h.z, 1.1, s.c.yaw + .76); },
  },
  // hammers of light wheel outwards on a spiral, runes burning in their wake
  'Blessed Hammer': {
    pal: [gold, pale], snd: { cast: [['wind', .35, 1.5], ['bell', .22, 3.2]], hit: [['slam', .35, 1.8], ['bell', .18, 4]] },
    clip: K(.62, [[.12, 'whoosh'], [.26, 'cast']], [[.13, { chest: [-4, -20, 14], aR: [.88, .42, .10], fR: [.40, .90, .10], hR: [-.30, .90, .20], root: [0, -.02, 0], head: [-8, 10, 0] }], [.26, { chest: [-2, 34, -10], aR: [.30, .86, .40], fR: [-.70, .62, .30], hR: [-.95, .10, .20], root: [0, -.04, .04], hips: [0, 18, 0] }, 's'], [.42, { chest: [4, -8, 6], aR: [.70, .62, -.30], fR: [.72, .60, -.30], hR: [.80, .10, -.55] }, 'o']]),
    cast(s) { s.arc('rune', { r: 1.7, w: .55, y: 2.1, from: -170, to: 170, life: .55, p: 1 }); },
    mote(s, p) {
      s.tail(p, 'light', .095, { up: .22, n: 15, c: pale.c });
      p.y = 1.1; s.fly(p, 'glb:worldend_hammer', 1.75, { mat: 'holo', face: 'wheel', rate: 15, in: .1 }); s.tail(p, 'flame', .16, { p: 1, n: 12 }); const l = s.lamp(p.x, 1, p.z, 13, 4.4); let e = 0; p.tick = (dt) => { l.x = p.x; l.z = p.z; if ((e += dt) > .11) { e = 0; sparks(s, p.x, p.y, p.z, brass.c, 4, 2.1); s.sigil(p.x, p.z, .42, { p: 1, rings: 1, n: 4, band: 'none', life: .7, in: .05, spin: 2, how: 'close' }); } }; p.lamp = l; },
    die(s, p) { s.G.stage.lights.remove(p.lamp); s.bits(T.mote, p.x, 1, p.z, 12, { v: [1, 3] }); },
    hit(s, u, h) { s.form('star5', h.x, h.y, h.z, .55, { mat: 'holo', yaw: rnd(0, 6), pitch: .8, life: .2, to: 1.8, p: 1 }); s.bits(T.spark, h.x, h.y, h.z, 7, { v: [2, 6], g: 9, land: 3, s: [.02, .05] }); },
  },
  // he kneels and drives the mace in; the floor remembers that it was a church
  'Consecration': {
    pal: [gold, marble, pale], snd: { cast: [['slam', .6, .8], ['bell', .4, 1.4]], land: [['~tone', .35, 98, 98, 2.4, 'triangle'], ['~tone', .22, 147, 147, 2.4, 'triangle', .1]] },
    clip: K(.92, [[.18, 'whoosh'], [.36, 'hit']], [[.20, { chest: [-12, 0, 0], aR: [.20, .96, .10], fR: [-.10, .98, .0], hR: [-.02, -.95, .30], root: [0, .05, 0], head: [-26, 0, 0], neck: [-8, 0, 0] }], [.36, { chest: [34, 0, 0], spine: [14, 0, 0], aR: [.10, -.70, .70], fR: [-.16, -.84, .50], hR: [0, -1, .05], root: [0, -.62, .02], kL: [.02, 0, .34], kR: [.05, .10, -.42], head: [16, 0, 0], neck: [10, 0, 0] }, 'i'], [.74, { chest: [30, 0, 0], root: [0, -.60, .02], head: [26, 0, 0] }]]),
    cast(s) { const [x, z] = s.ahead(.6); s.chips(x, .1, z, 10); s.light(x, .5, z, 26, 5, .3); },
    field(s, f) {
      rose(s, f.x, .13, f.z, f.r * .84, 12, .78, .1);
      const { x, z, r, dur } = f; s.sigil(x, z, r, { n: 8, st: 3, band: 'cross', rings: 2, fill: 'cracks', em: T.cross, life: dur, in: .55, out: .6, spin: .10, c: mul(gold.c, .75) }); s.ring(4, (a) => s.form('cross', x + Math.cos(a) * r * .92, 0, z + Math.sin(a) * r * .92, [.8, 1.25, .8], { p: 1, mat: 'stone', yaw: -a + HALF, roll: rnd(-.08, .08), life: dur, in: .4, how: 'rise', out: .5, bye: 'rise', wait: .15 }), .78); const l = s.lamp(x, 1.2, z, 20, r * 2.2, dur); let e = 0; return (dt) => { if ((e += dt) > .13) { e = 0; const [X, Z] = s.spot(x, z, r * .9); s.form('column', X, 0, Z, [rnd(.10, .22), rnd(1.4, 3), .16], { mat: 'aura', life: .9, in: .25, how: 'fade', out: .5, p: 2 }); s.one(T.cross, X, .2, Z, { vy: 1.1, s: .10, rot: 0, life: 1 }); } l.p = 18 + Math.sin(s.G.t * 5) * 4; };
    },
    hit(s, u, h) { s.bits(T.flame, h.x, .3, h.z, 2, { t: [21, 22], vy: [1, 2], v: .2, s: .22, s1: .05, life: .4 }); },
  },
  // a gauntlet the size of a pulpit comes down
  'Fist of the Heavens': {
    pal: [storm, brass, pale], lead: .30, beat: .16, snd: { cast: [['~hiss', .4, 300, 3000, .4, 2], ['~tone', .3, 60, 180, .4, 'sawtooth']], land: [['thunder', .7, .8], ['slam', .8, .6]] },
    clip: K(.84, [[.12, 'whoosh'], [.24, 'cast']], [[.13, { chest: [10, 18, 0], aR: [.40, -.50, .75], fR: [-.40, .70, .60], hR: [-.3, .95, .1], root: [0, -.14, 0], head: [6, 0, 0] }], [.25, { chest: [-20, -16, 0], spine: [-6, 0, 0], aR: [.20, .98, -.05], fR: [.02, 1, 0], hR: [0, 1, .05], root: [.01, .06, 0], head: [-34, 0, 0], neck: [-12, 0, 0], kL: [.02, .04, .10] }, 'e'], [.46, { chest: [-18, -16, 0], root: [0, .05, 0] }], [.56, { chest: [28, 6, 0], spine: [10, 0, 0], aR: [.10, -.50, .85], fR: [0, -.75, .66], hR: [0, -.5, .86], root: [0, -.24, .08], kL: [.02, 0, .26], head: [-4, 0, 0] }, 'i']]),
    mark(s, x, z, r, lead) { s.sigil(x, z, r, { n: 3, rings: 2, band: 'dash', life: lead + .25, in: lead, how: 'close', spin: 2.4, c: mul(storm.c, .6) });
      // The knuckles face the camera and the cuff trails the descending hand.
      const angle = (s.G.stage?.yaw ?? Math.PI * .25) + .22;
      const hand = t => [x - Math.sin(angle) * .82, lerp(9.5, 1.32, clamp(t / lead) ** 2.6), z - Math.cos(angle) * .82];
      s.form('fist', x, 8.2, z, 1.92, { p: 1, mat: 'metal', pitch: Math.PI + .59, yaw: angle + Math.PI,
        c: mul(brass.c, .61), d: [.27, .115, .035], life: lead + .275, in: .05, how: 'fade', out: .17, bye: 'burn',
        tick: (k, u, dt, t) => { [k.x, k.y, k.z] = hand(t); } });
      for (const m of [-1, 1]) discharge(s, [x + m * 1.7, 9, z - m * .5], hand,
        { life: lead + .23, width: .15, color: m > 0 ? gold.c : blue.c, core: pale.c, forks: 2, bend: .08 });
    },
    land(s, x, z, r) { s.sigil(x, z, r * 1.6, { rings: 0, fill: 'cracks', life: 2.6, in: .08, out: 1.4, c: mul(storm.c, .7), d: [.01, .01, .02] });
      gild(s, x, .3, z, r * .93, s.c.yaw);
      s.ring(4, (a, i) => discharge(s, [x, .36, z], [x + Math.sin(a) * r * 1.38, .08, z + Math.cos(a) * r * 1.38],
        { flat: true, life: .36, width: .097, forks: 0, bow: .25, color: blue.c, core: i % 2 ? pale.c : gold.c, veil: false }), s.c.yaw);
      s.chips(x, .1, z, 12, { v: [3, 8] }); s.dust(x, .1, z, 7, { r: r * .5, flat: true }); s.light(x, 1, z, 33, 6, .22); s.wave(x, z, .7, .35); s.quake(.4, x, z); },
  },
  // the sun through every window of a drowned nave, one behind the other
  'Judgment Beam': {
    pal: [pale, ruby, blue, gold], trail: false, snd: { cast: [['~tone', .22, 220, 224, 1.5, 'sawtooth'], ['~tone', .18, 330, 332, 1.5, 'triangle'], ['chime', .6, .6]], hit: [['holy_hit', .3, 1.6]] },
    clip: K(1.6, [[.16, 'cast']], [[.16, { chest: [-6, 30, 0], aL: [.10, .10, .99], fL: [-.10, .16, .98], hL: [0, .7, .7], sh: [0, -8, 0], aR: [.70, -.10, -.70], fR: [.30, .60, -.74], hR: [.1, .9, -.4], root: [0, -.08, -.04], kL: [.03, 0, .26], kR: [.05, 0, -.24], head: [-4, -14, 0] }, 'o'], [1.6, { chest: [-2, 26, 0], root: [0, -.10, -.06] }]], { loop: true }),
    from: (s) => s.hand('L'),
    beam(s, b) {
      const at = (u) => [lerp(b.from[0], b.to[0], u), lerp(b.from[1], b.to[1], u), lerp(b.from[2], b.to[2], u)]; s.strand('light', .15, at, { life: 0, draw: .10, flow: 9, c: [3, 2.4, 1.55] }); s.strand('silk', .26, at, { life: 0, draw: .12, flow: 6, p: 3, a: .30 }); const W = Array.from({ length: 5 }, (_, i) => s.form('window', 0, 0, 0, .1, { p: 1 + i % 3, mat: 'glass', life: 0, in: .1 + i * .05, a: .85 })), l = s.lamp(...b.to, 26, 5);
      for (const side of [-1, 1]) {
        s.strand('light', u => .071 + .038 * u, (u, t) => {
          const p = at(u), f = 5 * u - .4 - t * .5;
          // Each lobe pinches to zero exactly at a moving window.
          const gap = Math.abs(Math.sin(f * Math.PI)) * Math.min(1, u * 9) * (.26 + .35 * u) * side;
          p[0] += gap * Math.cos(b.yaw); p[2] -= gap * Math.sin(b.yaw); p[1] += gap * .62;
          return p;
        }, { c: side === 1 ? [3.1, .085, .055] : [.12, .52, 3.4], life: 0, draw: .10 });
      }
      return (dt, t) => { W.forEach((w, i) => { const u = ((i + .4) / 5 + t * .10) % 1, p = at(u), z = lerp(1.2, 2.5, u); w.x = p[0]; w.y = p[1] - z * .52; w.z = p[2]; w.s = z; w.yaw = b.yaw + .5; w.a = Math.min(.72, Math.sin(u * Math.PI) * 2); }); l.x = b.to[0]; l.z = b.to[2]; if (Math.random() < .6) s.bits(T.ember, ...b.to, 2, { p: 1 + (Math.random() * 3 | 0), v: [1, 4], life: [.2, .5] }); };
    },
    hit(s, u, h) { s.form('gem', h.x, h.y, h.z, .3, { p: 1 + (Math.random() * 3 | 0), mat: 'glass', life: .22, to: 2.2, spin: [4, 9, 0] }); },
  },
  // a chapel of light that walks with him
  'Sanctuary': {
    pal: [wax, blue, gold], snd: { land: [['~tone', .2, 131, 131, 3, 'sine', 0], ['~tone', .16, 196, 196, 3, 'sine', .15], ['~tone', .13, 262, 262, 3, 'sine', .3], ['gate', .25, 1.4]] },
    clip: K(1.0, [[.3, 'cast']], [[.22, { chest: [14, 0, 0], arms: [.10, -.52, .84], fores: [-.62, .55, .55], hR: [-.2, .95, .1], hL: [0, .6, .8], sh: [30, 0, 0], head: [28, 0, 0], neck: [8, 0, 0], root: [0, -.05, 0] }], [.52, { chest: [-8, 0, 0], arms: [.80, -.30, .50], fores: [.50, .40, .75], hR: [.3, .9, .3], sh: [-20, 0, 0], head: [-16, 0, 0], root: [0, .02, 0] }, 'o'], [.84, { chest: [-8, 0, 0], arms: [.84, -.34, .40] }]]),
    field(s, f) {
      const { r, dur } = f, c = s.c; s.sigil(f.x, f.z, r, { at: c, n: 0, st: 1, pet: 8, band: 'keys', rings: 2, fill: 'none', life: dur, in: .7, how: 'sweep', spin: .25, c: mul(wax.c, .55) }); s.form('dome', f.x, 0, f.z, [r * .98, r * .92, r * .98], { at: c, mat: 'glass', p: 1, life: dur, in: .8, how: 'draw', out: .8, bye: 'burn', a: .30, c: mul(wax.c, .35), d: mul(blue.c, .22) }); s.ring(8, (a) => s.form('window', 0, 0, 0, [1.0, 1.9, 1.0], { at: c, mat: 'holo', life: dur, in: .5, how: 'draw', wait: .1, a: .55, c: mul(wax.c, .5), tick: (k, u, dt, t) => { const q = a + s.G.t * .22; k.ox = Math.cos(q) * r * .97; k.oz = Math.sin(q) * r * .97; k.x = c.x + k.ox; k.z = c.z + k.oz; k.yaw = -q + HALF; } })); const l = s.lamp(f.x, 2, f.z, 15, r * 2, dur); return () => { l.x = c.x; l.z = c.z; if (Math.random() < .2) { const [X, Z] = s.spot(c.x, c.z, r * .9); s.one(T.mote, X, rnd(1.5, 3), Z, { vy: -.5, s: .06, life: 1.4 }); } };
    },
    hit(s, u, h) { s.strand('stitch', .04, (q) => [h.x + (q - .5) * .7, h.y + Math.sin(q * 9) * .2, h.z], { life: .3, draw: .1 }); },
  },
  // a white lily as wide as the room opens with him in the middle of it
  'Purifying Nova': {
    pal: [pale, gold], lead: .06, snd: { cast: [['holy_boom', .8, 1.3], ['~hiss', .4, 900, 7000, .5, 1], ['bell', .3, 2.4]] },
    clip: K(.78, [[.20, 'whoosh'], [.30, 'cast']], [[.18, { chest: [26, 0, 0], spine: [10, 0, 0], arms: [-.30, -.40, .86], fores: [-.86, .10, .50], hR: [-.8, .5, .2], hL: [-.4, .5, .7], root: [0, -.20, 0], head: [22, 0, 0], kL: [.05, 0, .02], kR: [.05, 0, 0] }], [.30, { chest: [-16, 0, 0], spine: [-8, 0, 0], arms: [.98, .16, -.12], fores: [.97, .22, .05], hR: [.98, .2, 0], hL: [.7, .6, .3], root: [0, .08, 0], head: [-18, 0, 0], kL: [.06, .02, .02], kR: [.06, .02, 0] }, 'e'], [.56, { chest: [-14, 0, 0], arms: [.96, .02, -.10], root: [0, .02, 0] }]]),
    land(s, x, z, r) {
      rose(s, x, .17, z, r * .72, 16, s.c.yaw, .16);
      s.sigil(x, z, r, { pet: 12, rings: 1, fill: 'veins', life: .75, in: .26, spin: .6, c: mul(pale.c, .7), d: mul(pale.d, .2) }); for (let j = 0; j < 3; j++) s.ring(6, (a) => { const q = a + j * .35, L = r * (1.0 - j * .24); s.form('petal', x, .05, z, [L * .55, L, L * .55], { mat: 'holo', wait: j * .05, life: .72, in: .10, out: .34, how: 'tall', c: mul(pale.c, .42), d: mul(pale.d, .5), tick: (k, u) => { const o = .25 + ease(u) * (1.15 - j * .2); k.dir = [Math.cos(q) * Math.sin(o), Math.cos(o), Math.sin(q) * Math.sin(o)]; k.x = x + Math.cos(q) * u * r * .25; k.z = z + Math.sin(q) * u * r * .25; } }); }, j * .5); s.ring(9, (a) => s.strand('beads', .05, (u, t) => { const d = u * r * .45 * Math.min(1, t * 4), h = Math.sin(u * 2) * 1.5; return [x + Math.cos(a) * d, .2 + h, z + Math.sin(a) * d]; }, { p: 1, life: .6, draw: .16, out: .3 })); s.ring(26, (a) => s.one(T.petal, x + Math.cos(a) * .5, rnd(.6, 1.6), z + Math.sin(a) * .5, { vx: Math.cos(a) * r * 1.9, vz: Math.sin(a) * r * 1.9, vy: rnd(.3, 1.6), d: 2.2, g: .8, s: rnd(.08, .16), spin: rnd(-4, 4), life: rnd(.8, 1.6), c: mul(pale.c, .5) })); s.light(x, 1.2, z, 60, r * 2.4, .5); s.wave(x, z, .6, .2 * r); s.quake(.22, x, z); },
    hit(s, u, h) { s.bits(T.petal, h.x, h.y, h.z, 4, { v: [.6, 2], s: [.06, .12], spin: 4, life: [.6, 1.1], c: mul(pale.c, .6) }); },
  },
  // shafts of noon come down where he points, each with a wheel of fire at its head
  "Heaven's Fury": {
    pal: [ember, gold, pale], lead: .34, snd: { cast: [['~tone', .3, 440, 110, .5, 'triangle']], land: [['fire_boom', .55, .8], ['holy_boom', .5, .7]] },
    clip: K(.80, [[.14, 'whoosh'], [.27, 'cast']], [[.14, { chest: [-10, -40, 0], aR: [.80, .55, -.30], fR: [.50, .80, .10], hR: [.4, .9, .2], root: [0, 0, -.06], head: [-20, 24, 0] }], [.28, { chest: [10, 24, 0], aR: [.30, .30, .90], fR: [.10, .10, .99], hR: [.05, -.15, .98], root: [0, -.10, .10], kL: [.02, 0, .24], head: [-4, -16, 0] }, 'i'], [.60, { chest: [8, 34, 0], aR: [-.10, .28, .95], fR: [-.30, .10, .95], hR: [-.3, -.1, .95] }, 'o']]),
    mark(s, x, z, r, lead) { s.sigil(x, z, r, { spokes: 12, rings: 2, band: 'teeth', life: lead + .1, in: lead, how: 'sweep', spin: -2, c: mul(ember.c, .5) }); s.form('disk', x, 6.6, z, 2.6, { mat: 'molten', life: lead + .5, in: .16, out: .25, spin: [0, 7, 0], y: 6.6 }); },
    land(s, x, z, r) {
      sparks(s, x, .12, z, gold.c, 15, 6);
      s.form('column', x, 0, z, [r * 1.5, 7, r * 1.5], { mat: 'aura', life: .5, in: .05, out: .4, how: 'fade', c: mul(ember.c, .7), a: .8 }); for (let q = 0; q < 3; q++) s.form('column', x, 0, z, [r * (.22 + q * .20), 10 - q * 2, r * (.22 + q * .20)], { mat: 'aura', life: .34 + q * .09, in: .03, out: .28, how: 'fade', c: mul(q ? gold.c : pale.c, .62 - q * .14), d: mul(ember.d, .5), a: .85, spin: [0, q % 2 ? 4 : -5, 0] }); s.sigil(x, z, r * 1.3, { rings: 1, fill: 'fire', life: 1.1, in: .06, out: .8 }); s.bits([21, 22, 23, 24], x, .2, z, 14, { flat: true, r: [0, r * .8], vy: [2, 6], v: .5, s: [.25, .5], s1: .06, life: [.3, .7], a: .8 }); s.light(x, 1, z, 44, 7, .35); s.quake(.24, x, z); },
  },
  // the rose window of heaven opens overhead and is broken over them
  'Apocalypse of Light': {
    pal: [gold, ruby, blue, pale], lead: .42, snd: { cast: [['ult', .4, 1], ['bell', .5, .7]], land: [['pot', .4, .7], ['holy_boom', .35, 1.1]] },
    clip: K(1.5, [[.3, 'whoosh'], [.52, 'cast']], [[.24, { chest: [30, 0, 0], spine: [12, 0, 0], arms: [.30, -.80, .30], fores: [.05, -.75, .60], root: [0, -.30, 0], head: [26, 0, 0], kL: [.04, 0, .06], kR: [.06, .04, -.20] }], [.54, { chest: [-26, 0, 0], spine: [-10, 0, 0], arms: [.62, .76, -.10], fores: [.48, .86, .10], hR: [.4, .9, .1], hL: [.2, .9, .3], root: [0, .10, 0], head: [-32, 0, 0], neck: [-10, 0, 0], kL: [.02, .05, .02], kR: [.02, .05, 0] }, 'o'], [1.2, { chest: [-22, 0, 0], arms: [.74, .64, -.06], root: [0, .08, 0] }]]),
    over(s, x, z, R, dur) { const y = 6.4; s.sigil(x, z, R * 1.15, { y, n: 12, st: 5, pet: 8, rings: 3, band: 'dots', spokes: 24, life: dur + .5, in: .6, how: 'sweep', spin: .3, a: .55, c: mul(gold.c, .7) }); s.sigil(x, z, R, { rings: 1, fill: 'tiles', life: dur + .3, in: .4, c: mul(gold.c, .25), d: mul(ruby.d, .5) }); for (let i = 0; i < 3; i++) s.form('column', x, 0, z, [R * (1.9 - i * .5), y, R * (1.9 - i * .5)], { p: i, mat: 'aura', life: dur + .4, in: .5, how: 'fade', out: .5, a: .16 }); s.wave(x, z, -.4, .5, .8, 5); },
    mark(s, x, z, r, lead, i) { const p = i % 3, sx = x + rnd(-1, 1), sz = z + rnd(-1, 1); s.form(i % 2 ? 'shard' : 'gem', sx, 6.4, sz, rnd(.8, 1.3), { p, mat: 'glass', dir: [x - sx, -6.4, z - sz], life: lead, in: 0, out: 0, tick: (k, u) => { k.x = lerp(sx, x, u); k.y = lerp(6.4, .1, u * u); k.z = lerp(sz, z, u); } }); s.strand('silk', .10, (u, t) => { const e = clamp(t / lead), h = e * e; return [lerp(sx, x, h * (1 - u * .4)), lerp(6.4, .2, h) + u * 1.8 * e, lerp(sz, z, h * (1 - u * .4))]; }, { p, life: lead + .1, draw: 0, taper: 1 }); },
    land(s, x, z, r, i) { const p = i % 3; for (let j = 0; j < 4; j++) s.form('shard', x, .15, z, rnd(.18, .4), { p, mat: 'glass', v: [rnd(-3, 3), rnd(2, 5), rnd(-3, 3)], g: 14, spin: [9, 7, 5], life: .7, land: .05, in: 0 }); s.sigil(x, z, .9, { p, rings: 1, fill: 'rays', life: .4, in: .1 }); if (i % 3 === 0) s.light(x, .8, z, 22, 4, .2, { p }); },
  },
  // ================================================================================================ Bulwark
  // the shield, first. All of it.
  'Smite': {
    pal: [brass, iron], trail: false, snd: { wind: [['whoosh', .5, .7]], cast: [['block', 1, .7], ['slam', .5, 1.4]], hit: [['hit', .8, .7], ['block', .4, .6]] },
    clip: K(.50, [[.08, 'whoosh'], [.18, 'hit']], [[.10, { chest: [4, 44, 0], spine: [0, 12, 0], aL: [.60, -.50, -.50], fL: [-.30, .30, .90], sh: [-20, 0, 0], root: [-.02, -.12, -.12], neck: [0, -16, 0], head: [4, -22, 0], aR: [.60, -.70, -.40] }], [.18, { chest: [16, -46, 0], spine: [6, -14, 0], hips: [4, -20, 0], aL: [.06, .05, .99], fL: [-.05, .10, .99], sh: [6, 0, 0], root: [.02, -.10, .26], kL: [.02, 0, .44], kR: [.02, 0, -.30], neck: [0, 16, 0], head: [0, 26, 0], aR: [.60, -.50, -.62], fR: [.3, -.5, -.8] }, 'i'], [.32, { chest: [14, -42, 0], root: [.02, -.10, .24] }]]),
    blow(s, b) {
      const [X, Z] = s.ahead(b.r * .72);
      rose(s, X, .28, Z, 1.25, 7, b.yaw, .43);
      const [x, z] = s.ahead(1.0); s.form('glb:cathedral_shield', x, .4, z, 1.7, { mat: 'holo', yaw: b.yaw, life: .30, in: .05, how: 'slam', out: .2, c: mul(brass.c, .6), tick: (k, u) => { const d = 1 + ease(u) * 1.3; [k.x, k.z] = s.ahead(d); } }); s.sigil(...s.ahead(1.5), .9, { y: 1.1, tilt: HALF, yaw: b.yaw, rings: 3, spokes: 8, band: 'none', life: .26, in: .16, to: 1.7, c: mul(brass.c, .5) }); s.dust(...[x, .1, z], 6, { dir: [Math.sin(b.yaw), .15, Math.cos(b.yaw)], cone: .5, v: [2, 5] }); s.light(x, 1.1, z, 22, 4, .16); },
    hit(s, u, h) {
      gild(s, h.x, h.y, h.z, 1.25, s.c.yaw);
      s.bits(T.spark, h.x, h.y, h.z, 12, { dir: [h.dx, .5, h.dz], cone: .7, v: [3, 9], g: 10, land: 3, s: [.02, .05], st: .12 }); s.bits(T.ring, h.x, h.y, h.z, 1, { s: .15, s1: .8, v: 0, life: .18 }); },
  },
  // four tower shields walk round him while it holds
  'Holy Shield': {
    pal: [brass, gold], snd: { cast: [['block', .7, .5], ['block', .6, .6, .12], ['block', .6, .7, .24], ['block', .7, .8, .36]] },
    clip: K(.96, [[.16, 'whoosh'], [.32, 'cast']], [[.16, { chest: [8, 20, 0], aL: [.50, -.60, .40], fL: [-.40, .30, .86], root: [0, -.10, 0] }], [.34, { chest: [6, -10, 0], aL: [.02, .30, .95], fL: [-.40, .60, .70], sh: [-8, 0, 0], aR: [-.20, -.10, .97], fR: [-.60, .50, .62], hR: [-.92, .10, .35], root: [0, -.12, .02], kL: [.04, 0, .14], kR: [.05, 0, -.12], head: [6, 0, 0] }, 'e'], [.46, { aR: [.30, -.10, .94], fR: [-.10, .30, .95], hR: [-.1, .75, .65] }], [.56, { aR: [-.20, -.10, .97], fR: [-.60, .50, .62], hR: [-.92, .10, .35] }, 'i'], [.78, { chest: [6, -10, 0], aL: [.02, .30, .95] }]]),
    bless(s, dur) {
      rose(s, s.c.x, .10, s.c.z, 1.32, 8, s.c.yaw, .87);
      const c = s.c; s.ring(4, (a, i) => s.form('glb:gate_shield', c.x, 1.1, c.z, 1.3, { mat: 'metal', life: 0, wait: i * .12, in: .3, how: 'slam', bye: 'burn', tick: (k) => { const q = a + s.G.t * 1.5; k.x = c.x + Math.cos(q) * 1.15; k.z = c.z + Math.sin(q) * 1.15; const near = clamp((Math.cos(q - Math.PI / 4) - .26) * 1.5); k.a = 1 - .65 * near; k.y = .45 - .26 * near + Math.sin(s.G.t * 2 + i) * .06 + (c.y || 0); k.yaw = -q + HALF; } })); s.sigil(c.x, c.z, 1.45, { at: c, n: 4, rings: 1, band: 'none', life: 0, in: .5, spin: 1.5, c: mul(brass.c, .35) }); s.light(c.x, 1, c.z, 24, 5, .5); },
  },
  // head down behind the shield; banners tear loose behind him
  "Crusader's Charge": {
    pal: [crimson, brass], go: .30, trail: false, snd: { cast: [['jump', .7, .6], ['~hiss', .5, 200, 1400, .3, 1], ['step', 1, .7], ['step', 1, .8, .12], ['step', 1, .7, .22]], hit: [['slam', .5, 1.1]] },
    clip: K(.56, [[.07, 'jump']], [[.07, { chest: [18, 30, 0], root: [0, -.20, -.10], aL: [.30, -.40, .70], kR: [.03, 0, -.34] }], [.14, { chest: [38, -26, 0], spine: [16, -6, 0], aL: [.04, .20, .97], fL: [-.30, .30, .90], sh: [16, 0, 0], aR: [.60, -.40, -.70], fR: [.30, -.50, -.80], hR: [.2, -.3, -.93], root: [0, -.24, .20], head: [-18, 18, 0], neck: [-10, 8, 0] }, 'e'], [.40, { chest: [40, -28, 0], root: [0, -.26, .20] }]]),
    leave(s, x, z) { const c = s.c; s.dust(x, .1, z, 9, { flat: true, r: [.1, .5], v: [1, 3] }); s.G.during(.42, () => {}); for (const m of [1, -1]) { const h = []; s.strand('silk', (u) => .10 + u * .16, (u) => { if (u === 0) { h.unshift([c.x - Math.sin(c.yaw) * .25 + Math.cos(c.yaw) * .28 * m, 1.45, c.z - Math.cos(c.yaw) * .25 - Math.sin(c.yaw) * .28 * m]); if (h.length > 16) h.pop(); } const p = h[Math.min(h.length - 1, Math.round(u * 15))]; return [p[0], p[1] - u * u * .8 + Math.sin(u * 9 + s.G.t * 22) * .08 * u, p[2]]; }, { life: .62, draw: 0, out: .28 }); } s.form('tower', x, 1.1, z, [1.5, 1.7, 1.5], { p: 1, mat: 'holo', life: .36, in: .05, out: .12, c: mul(brass.c, .4), tick: (k) => { [k.x, k.z] = s.ahead(1.0); k.yaw = c.yaw; k.pitch = -.12; } }); },
    run(s) { s.dust(s.c.x, .05, s.c.z, 1, { r: .3, flat: true, vy: [.4, 1] }); s.chips(s.c.x, .05, s.c.z, 1); },
    arrive(s, x, z) { const [X, Z] = s.ahead(.9); s.sigil(X, Z, 1.5, { rings: 0, fill: 'cracks', life: 1.6, in: .06, out: 1, c: mul(brass.c, .25), d: [.02, .02, .02] }); s.dust(X, .2, Z, 9, { v: [1, 4] }); s.quake(.3); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 9, { dir: [h.dx, .8, h.dz], cone: .5, v: [3, 8] }); s.bits(T.spark, h.x, h.y, h.z, 8, { p: 1, v: [2, 7], g: 9, land: 3, s: [.02, .05] }); },
  },
  // the shield leaves his arm and visits everybody
  'Blessed Shield': {
    pal: [gold, brass], trail: false, fast: 15, from: (s) => s.hand('L'), snd: { cast: [['throw', .8, .7], ['~tone', .25, 700, 500, .4, 'triangle']], hit: [['block', .7, 1.2], ['ricochet', .5, .8]] },
    clip: K(.58, [[.12, 'whoosh'], [.22, 'throw']], [[.12, { chest: [2, -52, 0], spine: [0, -18, 0], hips: [0, -14, 0], aL: [-.30, .10, .94], fL: [-.95, .10, .20], hL: [-.9, .2, .3], sh: [0, 0, 60], root: [-.02, -.12, -.04], head: [0, 40, 0], neck: [0, 14, 0], aR: [.8, -.5, -.2] }], [.23, { chest: [8, 40, 0], spine: [4, 14, 0], hips: [0, 20, 0], aL: [.92, .08, .36], fL: [.90, .10, .42], hL: [.8, .2, .5], sh: [0, 0, 80], root: [.03, -.10, .10], kL: [.05, 0, .22], kR: [.03, 0, -.20], head: [0, -30, 0] }, 'i'], [.40, { chest: [6, 56, 0], aL: [.98, .10, -.05] }, 'o']]),
    shot(s, q) {
      // Four glass vanes turn with the shield, shedding two bands of colour.
      for (let j = 0; j < 4; j++) {
        const p = j % 2 ? blue : gold;
        s.fly(q, 'lancet', [.7, .55, .64], { mat: 'glass', c: p.c, d: p.d, face: 'x', on: (k, t) => {
          const a = j * HALF + t * 13;
          k.x += Math.sin(a) * .42; k.z += Math.cos(a) * .42; k.dir = [Math.sin(a), .24, Math.cos(a)];
        } });
      }
      if (spare(s, 2)) for (const m of [-1, 1]) s.tail(q, 'silk', .14, { n: 10, up: m * .21, c: m < 0 ? blue.c : gold.c, out: .19 });
      s.fly(q, 'buckler', 1.0, { mat: 'metal', face: 'flat', rate: 24, lean: -HALF, p: 1 }); s.fly(q, 'ring', 1.35, { mat: 'holo', face: 'flat', rate: 3, lean: 0, c: mul(gold.c, .6) }); s.tail(q, 'light', .22, { n: 12, a: .8, c: mul(gold.c, .5) }); q.lamp = s.lamp(q.x, 1, q.z, 10, 3.6); q.tick = () => { q.lamp.x = q.x; q.lamp.z = q.z; }; },
    turn(s, q) {
      gild(s, q.x, q.y, q.z, .88, q.a);
      s.sigil(q.x, q.z, .7, { y: q.y, rings: 2, spokes: 6, life: .28, in: .1, to: 1.7, c: mul(gold.c, .6) }); s.bits(T.flare, q.x, q.y, q.z, 1, { s: .5, s1: .1, v: 0, life: .16 }); }, die(s, q) { s.G.stage.lights.remove(q.lamp); },
    hit(s, u, h) { s.bits(T.spark, h.x, h.y, h.z, 11, { p: 1, dir: [h.dx, .3, h.dz], cone: 1, v: [2, 8], g: 9, land: 3, s: [.02, .05], st: .1 }); },
  },
  // a crown is lowered onto his head, red hot, and he is glad of it
  'Fanaticism': {
    pal: [ember, crimson], snd: { cast: [['~hiss', .5, 6000, 1800, .8, 2], ['~tone', .3, 73, 73, 1.4, 'sawtooth'], ['fire_cast', .5, .6]] },
    clip: K(1.1, [[.22, 'whoosh'], [.46, 'cast']], [[.24, { chest: [22, 0, 0], arms: [.60, -.70, .20], fores: [.10, -.30, .90], root: [0, -.30, 0], kR: [.04, .06, -.30], kL: [.02, 0, .20], head: [24, 0, 0], neck: [10, 0, 0] }], [.46, { chest: [-14, 0, 8], aR: [.90, .36, .10], fR: [.60, .78, .10], hR: [.4, .9, 0], aL: [.80, -.40, .10], fL: [.70, .20, .60], root: [0, .02, 0], head: [-26, 10, 6], jaw: [22, 0, 0], kL: [.05, 0, .10], kR: [.05, 0, -.10] }, 'e'], [.62, { chest: [-10, 0, -8], head: [-22, -10, -6] }], [.86, { chest: [-14, 0, 6], head: [-26, 6, 4], jaw: [18, 0, 0] }]]),
    bless(s, dur) {
      const c = s.c; s.form('crown', c.x, 4, c.z, .62, { mat: 'molten', life: 0, in: .1, how: 'fade', bye: 'burn', tick: (k, u, dt, t) => { const h = c.body.at('head', s.hv ||= s.hand('R').clone()); k.x = h.x; k.z = h.z; k.y = h.y + lerp(2.2, .12, ease(clamp((t - .1) / .5))); k.yaw = t * .8; } }); s.sigil(c.x, c.z, 1.7, { at: c, n: 5, st: 2, band: 'teeth', fill: 'cracks', life: 1.6, in: .4, out: .8, spin: 1, c: mul(ember.c, .6) }); s.ring(6, (a) => s.form('flameTongue', c.x + Math.cos(a) * .9, 0, c.z + Math.sin(a) * .9, [1, 2.2, 1], { mat: 'ember', life: .9, in: .2, how: 'tall', wait: .1 })); const l = s.lamp(c.x, 2, c.z, 8, 3.4); s.light(c.x, 1.4, c.z, 40, 6, .6);
      return () => { l.x = c.x; l.z = c.z; if (Math.random() < .30) s.one(pick([21, 22, 23, 24]), c.x + rnd(-.18, .18), 2.05 + rnd(0, .1), c.z + rnd(-.18, .18), { vy: 1.4, s: .13, s1: .03, a: .7, life: .35 }); };
    },
  },
  // the great scales hang over the field, and everyone is found wanting
  'Conviction': {
    pal: [iron, gold, ruby], snd: { cast: [['gate', .6, .6], ['~tone', .3, 196, 98, 1.2, 'triangle']], land: [['block', .5, .4], ['bell', .4, .9]] },
    clip: K(1.0, [[.18, 'whoosh'], [.38, 'cast']], [[.20, { chest: [0, 0, 0], aR: [.90, -.10, .30], fR: [.80, .20, .50], hR: [.5, .8, 0], aL: [.90, -.10, .30], fL: [.80, .20, .50], sh: [0, 30, 0], root: [0, .02, 0], head: [-6, 0, 0] }], [.38, { chest: [4, 0, 16], spine: [0, 0, 6], aR: [.92, -.42, .10], fR: [.90, -.30, .20], hR: [.3, -.95, 0], aL: [.86, .36, .10], fL: [.84, .40, .20], sh: [0, 40, 0], root: [0, -.02, 0], head: [6, 0, -10] }, 's'], [.60, { chest: [4, 0, -10], aR: [.88, .10, .10], fR: [.86, .16, .2], aL: [.88, -.04, .10], fL: [.86, .02, .2] }, 's'], [.80, { chest: [2, 0, 0], head: [10, 0, 0] }]]),
    hex(s, x, z, r) { const c = s.c; s.form('scales', x, 1.9, z, 1.9, { mat: 'ghost', p: 1, yaw: c.yaw, life: 1.5, in: .3, how: 'draw', out: .5, c: mul(gold.c, .6), tick: (k, u, dt, t) => { k.roll = Math.sin(t * 5) * .22 * (1 - u); } }); s.sigil(x, z, r, { rings: 2, spokes: 4, band: 'dash', fill: 'tiles', life: 1.5, in: .5, how: 'fade', spin: 0, c: mul(gold.c, .30), d: mul(iron.d, .12) }); },
    hexed(s, u) { const c = s.c; s.strand('chain', .11, (q) => [lerp(c.x, u.x, q), lerp(2.6, .5, q) - Math.sin(q * Math.PI) * .7, lerp(c.z, u.z, q)], { life: .9, draw: .22, out: .4 }); s.form('hoop', u.x, .55 * u.scale, u.z, [1.1, 1.4, 1.1], { mat: 'metal', wait: .2, life: 1.6, in: .16, how: 'slam', out: .4, tick: (k) => { k.x = u.x; k.z = u.z; } }); },
    hit(s, u, h) { s.bits(T.spark, h.x, h.y, h.z, 4, { p: 1, v: [1, 3], g: 8, land: 3, s: [.02, .04] }); },
  },
  // winter in a chancel: rime on the floor and thorns of ice at every heartbeat
  'Holy Freeze Aura': {
    pal: [frost, pale], snd: { cast: [['cold_cast', .7, .7], ['shatter', .4, 1.4], ['chime', .4, .5]], hit: [['cold_hit', .5, 1.2]] },
    clip: K(.94, [[.16, 'whoosh'], [.36, 'cast']], [[.18, { chest: [4, 0, 0], arms: [.30, .20, .90], fores: [-.30, .90, .25], hR: [-.1, .98, 0], hL: [0, .9, .4], root: [0, .02, 0], head: [-8, 0, 0] }], [.37, { chest: [20, 0, 0], spine: [6, 0, 0], arms: [.66, -.70, .20], fores: [.60, -.72, .32], hR: [.5, -.8, .3], hL: [.5, -.3, .8], root: [0, -.18, 0], kL: [.07, 0, .06], kR: [.07, 0, -.06], head: [-8, 0, 0] }, 'o'], [.70, { chest: [14, 0, 0], arms: [.72, -.62, .24] }]]),
    bless(s, dur) { const c = s.c; s.sigil(c.x, c.z, 1.9, { at: c, pet: 6, n: 6, st: 1, rings: 1, fill: 'frost', life: 0, in: .8, spin: .15, c: mul(frost.c, .45), d: mul(frost.d, .5), cov: .5 }); s.ring(5, (a, i) => s.form('snowflake', c.x, 1, c.z, .52, { mat: 'ice', life: 0, wait: i * .08, bye: 'burn', tick: (k) => { const q = a - s.G.t * .9; k.x = c.x + Math.cos(q) * 1.25; k.z = c.z + Math.sin(q) * 1.25; k.y = 1.2 + Math.sin(s.G.t * 1.7 + a * 2) * .35; k.yaw = s.G.t + a; k.pitch = .5; } })); const l = s.lamp(c.x, .8, c.z, 8, 4); return () => { l.x = c.x; l.z = c.z; if (Math.random() < .25) { const [x, z] = s.spot(c.x, c.z, 1.7); s.one(T.smoke, x, .15, z, { t: 1 + (Math.random() * 3 | 0), vy: .25, s: .2, s1: .5, a: .22, life: 1.1, c: mul(frost.d, 1.5) }); } }; },
    pulse(s, r) { const c = s.c; s.ring(11, (a) => { const d = r * rnd(.72, .95); s.form(pick(['spike', 'crystal']), c.x + Math.cos(a) * d, -.05, c.z + Math.sin(a) * d, [rnd(.7, 1.1), rnd(.5, 1.0), 1], { mat: 'ice', dir: [Math.cos(a) * .6, 1, Math.sin(a) * .6], life: .8, in: .09, how: 'rise', bye: 'rise', out: .35, wait: rnd(0, .08) }); }, rnd(0, 6)); s.say([['cold_hit', .7, .8]]); },
    hit(s, u, h) { s.bits(T.ice, h.x, h.y, h.z, 6, { v: [1, 3], g: 9, land: 3, s: [.04, .1], spin: 6 }); },
  },
  // a seam opens in the air and somebody puts a hand through it
  'Guardian Angel': {
    pal: [pale, gold], lead: .55, snd: { cast: [['holy_boom', .6, .6], ['~tone', .2, 523, 523, 1.6, 'sine'], ['~tone', .16, 784, 784, 1.6, 'sine', .15], ['~tone', .12, 1046, 1046, 1.6, 'sine', .3]] },
    clip: K(1.24, [[.2, 'whoosh'], [.40, 'cast']], [[.24, { chest: [16, 0, 0], root: [0, -.58, .02], kL: [.02, 0, .32], kR: [.05, .10, -.40], aR: [.20, -.60, .76], fR: [-.20, .85, .40], hR: [0, 1, 0], aL: [.50, -.80, .30], fL: [.1, -.4, .9], head: [30, 0, 0], neck: [10, 0, 0] }], [.44, { chest: [-6, 0, 0], head: [-34, 0, 0], neck: [-10, 0, 0], aR: [.26, -.30, .90], fR: [-.05, .96, .25] }, 'o'], [.92, { chest: [-4, 0, 0], root: [0, -.54, .02], head: [-30, 0, 0] }]]),
    rise(s, x, z) { s.strand('light', (u) => .03 + Math.sin(u * Math.PI) * .20, (u) => [x, .1 + u * 3.6, z], { life: .9, draw: .25, out: .3 }); for (const m of [1, -1]) s.form('wing', x, 1.5, z, [2.2 * m, 2.0, 2], { mat: 'holo', yaw: s.c.yaw, life: 1.15, wait: .22, in: .35, how: 'grow', out: .5, bye: 'burn', c: mul(pale.c, .55), tick: (k, u, dt, t) => { k.roll = m * (1.1 - ease(clamp(t / .5)) * 1.2); } }); s.sigil(x, z, 1.3, { pet: 3, rings: 2, band: 'eyes', life: 1.3, in: .5, spin: .5, c: mul(gold.c, .5) }); s.after(.3, () => { s.bits(T.feather, x, 2, z, 12, { r: .7, v: [.3, 1.2], g: .6, s: [.1, .2], spin: 3, life: [1, 2], c: mul(pale.c, .5) }); s.light(x, 1.8, z, 40, 6, .5); }); },
  },
  // masonry answers: a ring of pillars, a gate between each, for twelve seconds
  'Bastion of Faith': {
    pal: [marble, gold], snd: { cast: [['gate', 1, .8], ['slam', .8, .5], ['dig', .8, .6, .15], ['slam', .6, .6, .3]] },
    clip: K(1.16, [[.26, 'whoosh'], [.42, 'cast']], [[.24, { chest: [-14, 0, 0], arms: [.36, .84, .30], fores: [-.20, .94, .10], hR: [-.05, 1, -.1], sh: [-30, 0, 0], root: [0, .06, 0], head: [-10, 0, 0] }], [.42, { chest: [24, 0, 0], spine: [8, 0, 0], arms: [.20, -.70, .66], fores: [-.30, -.60, .72], hR: [0, .99, .1], hL: [0, .2, .95], sh: [0, 0, 0], root: [0, -.34, .04], kL: [.12, 0, .10], kR: [.12, 0, -.10], head: [0, 0, 0] }, 'i'], [.90, { chest: [20, 0, 0], root: [0, -.32, .04], arms: [.22, -.68, .68] }]]),
    bless(s, dur) { const c = s.c, R = 1.5; s.ring(6, (a, i) => { const put = (k, q, rr) => { k.x = c.x + Math.cos(q) * rr; k.z = c.z + Math.sin(q) * rr; k.yaw = -q + HALF; }; s.form('pillarStone', 0, 0, 0, [.75, 1.9, .75], { mat: 'stone', life: 0, wait: i * .05, in: .4, how: 'rise', bye: 'rise', tick: (k) => put(k, a + s.G.t * .12, R) }); s.form('gate', 0, 0, 0, [1.15, 1.15, 1], { p: 1, mat: 'holo', life: 0, wait: .45 + i * .05, in: .3, how: 'draw', c: mul(gold.c, .45), a: .7, tick: (k) => put(k, a + TAU / 12 + s.G.t * .12, R * .90) }); s.dust(c.x + Math.cos(a) * R, .1, c.z + Math.sin(a) * R, 3); }); s.sigil(c.x, c.z, R * 1.2, { at: c, n: 6, rings: 3, band: 'keys', fill: 'tiles', life: 0, in: .5, spin: .12, c: mul(gold.c, .35), d: mul(marble.d, .25) }); s.quake(.35); const l = s.lamp(c.x, 1.4, c.z, 9, 4); return () => { l.x = c.x; l.z = c.z; }; },
  },
  // ================================================================================================ Crusade
  // five blows before you have seen one
  'Zeal': {
    pal: [P('#ffe9c4', 1.5, '#8c7a66', .6), ruby], trail: false, beat: .075, snd: { cast: [['whoosh', .6, 1.4]], again: [['whoosh', .45, 1.7]], hit: [['hit', .7, 1.3], ['slash', .25, 1.5]] },
    clips: [K(.50, [[.06, 'whoosh'], [.11, 'hit']], [[.06, { chest: [0, -36, 6], aR: [.80, .40, -.40], fR: [.20, .90, -.20], hR: [.1, .9, -.4] }], [.12, { chest: [12, 28, -4], aR: [.0, -.20, .97], fR: [-.60, -.10, .78], hR: [-.8, -.3, .5], root: [.01, -.10, .10] }, 'i'], [.20, { chest: [10, -20, 4], aR: [.60, -.10, .78], fR: [.70, .10, .70], hR: [.95, .1, .2] }, 'i'], [.28, { chest: [14, 24, -4], aR: [-.05, .10, .98], fR: [-.50, .20, .84], hR: [-.7, .3, .6], root: [0, -.12, .14] }, 'i'], [.36, { chest: [16, -10, 0], aR: [.30, -.40, .86], fR: [.20, -.30, .93], hR: [.2, -.5, .8], root: [0, -.14, .16] }, 'i']]), K(.50, [[.05, 'whoosh'], [.10, 'hit']], [[.05, { chest: [4, 34, 0], aR: [-.40, .10, .90], fR: [-.90, .20, .30], hR: [-.9, .3, -.2] }], [.11, { chest: [10, -30, 0], aR: [.70, .0, .70], fR: [.80, .10, .60], hR: [.9, .2, .3], root: [0, -.08, .08] }, 'i'], [.19, { chest: [22, 10, 0], aR: [.10, -.50, .85], fR: [-.10, -.60, .78], hR: [0, -.8, .6], root: [0, -.18, .12] }, 'i'], [.27, { chest: [-6, -16, 0], aR: [.40, .50, .75], fR: [.20, .80, .56], hR: [.1, .95, .2] }, 'i'], [.36, { chest: [18, 22, 0], aR: [0, -.20, .98], fR: [-.40, -.30, .86], hR: [-.5, -.4, .75], root: [0, -.14, .16] }, 'i']])],
    blow(s, b) {
      if (b.i === b.n - 1) {
        for (const side of [-1, 1]) s.arc('gold', { yaw: b.yaw, roll: side * .82, r: b.r, y: 1.16, w: .49, from: -57 * side, to: 58 * side, life: .29, c: pale.c });
        const [x, z] = s.ahead(1.54); sparks(s, x, 1, z, gold.c, 18, 6.1);
      }
      const roll = [.1, -.9, .7, -.35, 1.25][b.i % 5]; s.arc('claw', { yaw: b.yaw, roll, y: 1.05, r: b.r * rnd(.92, 1.08), w: .9, from: 60 * b.side, to: -60 * b.side, life: .17, p: b.i === 4 ? 1 : 0 }); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 5, { dir: [h.dx + rnd(-1, 1), .5, h.dz + rnd(-1, 1)], cone: .3, v: [3, 8] }); s.bits(T.spark, h.x, h.y, h.z, 3, { v: [2, 6], g: 9, land: 3, s: [.015, .04], st: .1 }); },
  },
  // one blow for fire, one for frost, one for the storm, all at once
  'Vengeance': {
    pal: [storm, ember, frost], snd: { cast: [['whoosh', .7, .7], ['zap', .5, .8]], land: [['light_boom', .5, 1.2], ['fire_boom', .4, 1.3], ['cold_boom', .4, 1.2]], hit: [['hit', .7, .9], ['zap', .4, 1.3]] },
    clip: K(.62, [[.14, 'whoosh'], [.26, 'hit']], [[.15, { chest: [-16, -30, 0], spine: [-6, -8, 0], aR: [.46, .86, -.20], fR: [-.20, .60, -.76], hR: [-.2, 0, -.98], aL: [.20, .10, .97], root: [0, .02, -.10], head: [4, 18, 0], kL: [.02, .10, .16] }], [.27, { chest: [30, 28, 0], spine: [12, 8, 0], aR: [-.10, -.45, .88], fR: [-.40, -.60, .70], hR: [-.3, -.8, .5], root: [.02, -.24, .22], kL: [.03, 0, .40], kR: [.03, 0, -.26], head: [-6, -14, 0] }, 'i'], [.44, { chest: [28, 34, 0], root: [.02, -.22, .20] }]]),
    blow(s, b) { [0, 1, 2].forEach((i) => s.arc(['volt', 'flame', 'ice'][i], { p: i, yaw: b.yaw, roll: (i - 1) * .5 - .5, y: 1.1 + (i - 1) * .2, r: b.r * (1.05 + i * .08), w: .7, from: 85, to: -65, life: .34, wait: i * .035 })); },
    land(s, x, z, r) { ['zigzag', 'flameTongue', 'crystal'].forEach((n, i) => s.ring(3, (a) => { const q = a + i * TAU / 9; s.form(n, x + Math.cos(q) * r * .5, 0, z + Math.sin(q) * r * .5, [.9, rnd(1.0, 1.5), .9], { p: i, mat: ['plasma', 'ember', 'ice'][i], dir: [Math.cos(q) * .7, 1, Math.sin(q) * .7], life: .55, in: .08, how: 'rise', out: .3, bye: 'burn' }); })); s.sigil(x, z, r, { n: 3, st: 1, rings: 1, fill: 'veins', life: .7, in: .12, out: .5, spin: 1.5, c: mul(storm.c, .5) }); s.light(x, .9, z, 40, 5, .25); },
    hit(s, u, h) { const i = (Math.random() * 3) | 0; s.bits([T.zap, T.ember, T.ice][i], h.x, h.y, h.z, 7, { p: i, v: [2, 5], s: [.04, .1], g: 5, spin: 4 }); },
  },
  // a black sun: it takes a breath, and then it does not
  'Condemn': {
    pal: [black, ember], lead: .50, trail: false, snd: { cast: [['~hiss', .6, 3000, 160, .5, 2], ['~tone', .5, 160, 40, .5, 'sawtooth']], land: [['slam', 1, .5], ['shadow_boom', .8, .7], ['~tone', .8, 70, 24, .9, 'sine']] },
    clip: K(1.04, [[.10, 'cast'], [.62, 'whoosh']], [[.10, { chest: [2, 0, 0], arms: [.80, -.20, .50], fores: [.70, .10, .70], hR: [.4, .9, .1], hL: [.4, .6, .7], root: [0, 0, 0] }], [.52, { chest: [30, 0, 0], spine: [12, 0, 0], arms: [-.10, -.30, .95], fores: [-.80, .10, .55], hR: [-.7, .6, .3], hL: [-.6, .3, .7], root: [0, -.32, 0], kL: [.10, 0, .08], kR: [.10, 0, -.08], head: [18, 0, 0] }, 's'], [.62, { chest: [-14, 0, 0], arms: [.90, .10, .20], fores: [.88, .30, .30], root: [0, -.04, 0], head: [-14, 0, 0], jaw: [16, 0, 0] }, 'e'], [.82, { chest: [-10, 0, 0] }]]),
    mark(s, x, z, r, lead) { s.form('orb', x, 2.9, z, .1, { mat: 'void', life: lead + .06, in: 0, out: .06, bye: 'grow', tick: (k, u) => { k.s = .3 + ease(u) * 1.3 + Math.sin(s.G.t * 50) * .04; } }); s.form('halo', x, 2.9, z, 2.6, { mat: 'plasma', life: lead + .02, in: .1, out: .05, pitch: .5, spin: [0, -5, 0], c: mul(ember.c, .6) }); s.sigil(x, z, r * 1.15, { rings: 1, fill: 'pit', life: lead + .3, in: .1, spin: -3, c: mul(black.c, .5), d: [.01, .006, .004] }); s.ring(9, (a) => s.strand('smoke', .16, (u, t) => { const e = clamp(t / lead), d = r * 1.2 * (1 - e) * (1 - u * .5) + .15, q = a + e * 3.2 + u * 1.3; return [x + Math.cos(q) * d, .3 + (1 - d / r) * 2.4, z + Math.sin(q) * d]; }, { life: lead, draw: 0, taper: .8, c: mul(black.c, .3), d: [.02, .012, .01] })); s.wave(x, z, -.9, .3, lead, 2); },
    land(s, x, z, r) { s.ring(13, (a) => s.form('spike', x, .4, z, [.9, r * rnd(.75, 1.05), .9], { mat: 'void', dir: [Math.cos(a), rnd(.05, .45), Math.sin(a)], life: .5, in: .06, how: 'tall', out: .32, bye: 'burn' }), rnd(0, 6)); s.sigil(x, z, r * 1.1, { rings: 0, fill: 'cracks', life: 2.4, in: .1, out: 1.4, c: mul(ember.c, .7), d: [.01, .01, .01] }); s.bits(T.ember, x, 1.2, z, 40, { v: [3, 10], g: 8, land: 3, st: .08, s: [.02, .06], p: 1 }); s.dust(x, .3, z, 10, { v: [2, 6], c: [.05, .04, .04] }); s.light(x, 1.4, z, 80, r * 2.4, .4, { p: 1 }); s.wave(x, z, 1.2, .25 * r); s.quake(.55, x, z); },
  },
  // the mace is a torch, and the torch is a tree
  'Holy Fire Blade': {
    pal: [ember, gold], trail: ember, snd: { wind: [['fire_cast', .5, 1.2]], cast: [['whoosh', .7, .8], ['~hiss', .5, 700, 2600, .35, 1]], land: [['fire_boom', .6, 1.1]], hit: [['hit', .6, .9], ['fire_hit', .5]] },
    clip: K(.66, [[.14, 'whoosh'], [.27, 'hit']], [[.16, { chest: [8, -60, -8], spine: [4, -18, 0], hips: [2, -20, 0], aR: [.60, -.62, -.50], fR: [.40, -.50, -.76], hR: [.5, -.4, -.76], root: [-.02, -.20, -.10], kR: [.03, 0, -.30], head: [0, 40, 0], neck: [0, 12, 0] }], [.28, { chest: [-6, 24, 12], spine: [0, 10, 0], aR: [.20, .30, .93], fR: [-.10, .70, .70], hR: [-.15, .92, .35], root: [.02, .02, .12], kL: [.02, 0, .26], head: [0, -16, 0] }, 'i'], [.42, { chest: [-14, 50, 14], aR: [-.20, .86, .44], fR: [-.50, .85, .0], hR: [-.6, .7, -.4], root: [.02, .04, .10] }, 'o']]),
    blow(s, b) { s.arc('flame', { yaw: b.yaw, roll: .75, y: .9, r: b.r * 1.35, w: 1.5, from: -95, to: 80, life: .42, lift: .5 }); s.arc('gold', { p: 1, yaw: b.yaw, roll: .75, y: .9, r: b.r * 1.2, w: .4, from: -90, to: 75, life: .26 }); for (let i = 0; i < 12; i++) { const q = b.yaw + rnd(-1.2, 1.2), d = b.r * rnd(.5, 1.1); s.one(pick([21, 22, 23, 24]), b.x + Math.sin(q) * d, rnd(.4, 1.7), b.z + Math.cos(q) * d, { vx: Math.sin(q) * 1.4, vz: Math.cos(q) * 1.4, vy: 1.5, s: rnd(.2, .4), s1: .05, life: rnd(.25, .55), a: .8 }); } },
    land(s, x, z, r) { s.ring(7, (a, i) => s.form('flameTongue', x + Math.cos(a) * r * .55, 0, z + Math.sin(a) * r * .55, [1.3, rnd(1.2, 2), 1.3], { mat: 'ember', life: .7, in: .12, how: 'tall', out: .35, wait: i * .02, dir: [Math.cos(a) * .35, 1, Math.sin(a) * .35] })); s.sigil(x, z, r, { rings: 0, fill: 'fire', life: 1.3, in: .1, out: .8 }); s.light(x, .9, z, 34, 5, .35); },
    hit(s, u, h) { s.bits([21, 22, 23, 24], h.x, h.y, h.z, 5, { dir: [h.dx, .8, h.dz], cone: .5, v: [1, 3], s: [.15, .3], s1: .04, life: [.2, .45], a: .8 }); },
  },
  // the head of the mace is let out on its chain, all the way round
  'Sweep': {
    pal: [iron, crimson], trail: false, snd: { cast: [['wind', .7, .8], ['gate', .3, 1.8]], hit: [['hit', .9, .6], ['squelch', .5]] },
    clip: K(.74, [[.12, 'whoosh'], [.24, 'hit']], [[.14, { chest: [6, -74, 0], spine: [2, -24, 0], hips: [0, -30, 0], aR: [.86, -.10, -.50], fR: [.80, .0, -.60], hR: [.7, .1, -.7], aL: [.20, -.40, .89], root: [-.03, -.16, 0], kL: [.05, 0, .10], kR: [.06, 0, -.16], head: [0, 50, 0], neck: [0, 14, 0] }], [.28, { chest: [10, 20, 0], spine: [4, 8, 0], hips: [0, 14, 0], aR: [.40, -.14, .90], fR: [.30, .0, .95], hR: [.2, .05, .97], root: [.02, -.18, .06] }, 'l'], [.42, { chest: [8, 86, 0], spine: [2, 26, 0], hips: [0, 34, 0], aR: [-.60, -.10, .78], fR: [-.90, .0, .40], hR: [-.98, .1, -.1], head: [0, -50, 0], neck: [0, -14, 0] }, 'o']]),
    blow(s, b) {
      // The flail scours the ground, throwing chips up in order behind its head.
      s.arc('rune', { r: b.r, y: .18, roll: -.043, w: .62, yaw: b.yaw, from: 111, to: -111, c: gold.c, life: .49 });
      for (let i = 0; i < 8; i++) {
        const a = b.yaw + lerp(1.95, -1.95, i / 7), X = Math.sin(a), Z = Math.cos(a);
        s.form('shard', b.x + X * b.r, .18, b.z + Z * b.r, [.5, .61, .49],
          { mat: 'ember', c: i % 2 ? crimson.c : brass.c, d: iron.d, wait: .035 * i, life: .37,
            v: [-Z, 1.8 + i % 2 * 1.5, X], spin: [3, 8, i], g: 12, in: .045, out: .21, bye: 'burn' });
      }
      const c = s.c, at = (t) => { const a = b.yaw + lerp(1.95, -1.95, clamp(t / .26)); return [c.x + Math.sin(a) * b.r * 1.06, .85, c.z + Math.cos(a) * b.r * 1.06, a]; }; s.form('flail', 0, .85, 0, .95, { mat: 'metal', life: .34, in: .03, out: .08, tick: (k, u, dt, t) => { const p = at(t); k.x = p[0]; k.z = p[2]; k.yaw = p[3] * 3; k.pitch = t * 9; } }); s.strand('chain', .085, (u, t) => { const p = at(t), h = s.hand('R'); return [lerp(h.x, p[0], u), lerp(h.y, p[1], u) - Math.sin(u * Math.PI) * .12, lerp(h.z, p[2], u)]; }, { life: .34, draw: 0, out: .06 }); s.arc('smoke', { yaw: b.yaw, y: .8, r: b.r * 1.18, w: .8, from: 112, to: -112, life: .5, c: [.32, .27, .22], d: [.06, .05, .045] }); s.arc('blood', { p: 1, yaw: b.yaw, y: .86, r: b.r * 1.12, w: .28, from: 110, to: -110, life: .38 }); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 16, { dir: [h.dz, .5, -h.dx], cone: .4, v: [4, 10] }); s.pool(u.x, u.z, rnd(1, 1.6), .7); s.chips(h.x, h.y, h.z, 3, { c: [.5, .45, .36] }); },
  },
  // the question, put to them by candlelight
  'Inquisition': {
    pal: [wax, ember, black], snd: { cast: [['curse', .7, .7], ['~hiss', .3, 2400, 700, .7, 4]], land: [['~tone', .3, 110, 104, 1.6, 'sawtooth'], ['~tone', .22, 116, 110, 1.6, 'sawtooth', .05], ['fire_cast', .4, .7]], hit: [['fire_hit', .3, .8]] },
    clip: K(.90, [[.18, 'whoosh'], [.34, 'cast']], [[.18, { chest: [-4, 14, 0], aL: [.50, -.80, .30], aR: [.10, -.40, .90], fR: [-.50, .80, .35], hR: [-.3, .95, -.1], head: [10, 0, 12], root: [0, 0, -.03] }], [.34, { chest: [14, 20, 0], aR: [.10, .24, .96], fR: [.02, .16, .98], hR: [0, .10, 1], root: [0, -.06, .06], head: [2, -12, -14], neck: [6, 0, -6], kL: [.02, 0, .16] }, 'o'], [.52, { aR: [.20, .16, .96], hR: [.10, -.10, .99] }], [.70, { chest: [14, 20, 0], aR: [.06, .26, .96], hR: [-.05, .14, .99] }]]),
    hex(s, x, z, r) { s.sigil(x, z, r, { n: 7, st: 3, band: 'eyes', rings: 2, em: T.eye, life: 2.2, in: .6, how: 'sweep', out: .7, spin: -.3, c: mul(ember.c, .5) }); s.ring(9, (a, i) => { const X = x + Math.cos(a) * r * .95, Z = z + Math.sin(a) * r * .95, h = rnd(.35, .8); s.form('candle', X, 0, Z, [1, h, 1], { mat: 'flesh', c: wax.c, d: wax.d, life: 2.4, wait: i * .035, in: .15, how: 'rise', bye: 'rise', out: .4 }); s.after(.1 + i * .035, () => s.G.every(2, .12, () => s.one(pick([21, 22, 23]), X, h * .82, Z, { p: 1, vy: .5, s: .10, s1: .02, life: .25, a: .9 }))); }); s.light(x, 1, z, 26, r * 2, 1.2, { p: 1 }); },
    hexed(s, u) { s.form('mask', u.x, 1.9 * u.scale, u.z, .95, { p: 2, mat: 'molten', yaw: s.c.yaw + Math.PI, life: 1.5, wait: .15, in: .25, how: 'fade', out: .5, bye: 'burn', c: mul(ember.c, .7), tick: (k, q, dt, t) => { k.x = u.x; k.z = u.z; k.y = lerp(3, 1.35, ease(clamp(t / .4))) * u.scale; } }); s.form('page', u.x, 1, u.z, .8, { mat: 'paper', c: mul(ember.c, .6), d: [.5, .4, .26], life: 1.4, wait: .3, in: .1, out: .9, bye: 'burn', spin: [.6, 2, .4], v: [rnd(-.5, .5), .9, rnd(-.5, .5)] }); },
  },
  // seven swords, drawn from nowhere, dealt like cards
  'Blade Barrage': {
    pal: [P('#ffe9c0', 2, '#8a8a92', 1), gold], trail: false, fast: 19, beat: .028, snd: { wind: [['slash', .4, .7]], cast: [['slash', .6, 1.1], ['slash', .4, 1.4, .06], ['slash', .4, 1.7, .12]], hit: [['hit', .5, 1.5], ['slash', .2, 1.8]] },
    clip: K(.62, [[.14, 'whoosh'], [.24, 'throw']], [[.15, { chest: [4, 58, 0], spine: [2, 16, 0], aR: [-.60, .20, .77], fR: [-.95, .10, -.20], hR: [-.7, .2, -.68], root: [0, -.10, -.04], head: [0, -34, 0], neck: [0, -12, 0], aL: [.70, -.60, -.30] }], [.25, { chest: [6, -20, 0], aR: [.40, .12, .90], fR: [.36, .14, .92], hR: [.4, .1, .9], root: [0, -.12, .10], kL: [.03, 0, -.10], kR: [.03, 0, .20], head: [0, 12, 0] }, 'i'], [.42, { chest: [4, -48, 0], aR: [.95, .16, .20], fR: [.97, .20, .05], hR: [.95, .25, -.15], head: [0, 30, 0] }, 'o']]),
    wind(s) { s.ring(7, (a, i) => s.form('sword', 0, 0, 0, .9, { mat: 'metal', life: .24, wait: i * .012, in: .06, out: 0, tick: (k) => { const f = (i - 3) * .32, q = s.c.yaw + f; k.x = s.c.x - Math.sin(s.c.yaw) * .3 + Math.sin(q + HALF) * .0 + Math.cos(s.c.yaw) * f * -1.2; k.z = s.c.z - Math.cos(s.c.yaw) * .3 + Math.sin(s.c.yaw) * f * 1.2; k.y = 1.6 + Math.cos(f) * .4; k.dir = [Math.sin(q), .15, Math.cos(q)]; } })); },
    shot(s, q) { s.fly(q, 'sword', 1.05, { mat: 'metal', twirl: 5, back: .3 }); s.tail(q, 'light', .045, { p: 1, n: 10 }); },
    die(s, q) { s.form('sword', q.x, .85, q.z, 1.05, { mat: 'metal', dir: [-q.vx * .02 + rnd(-.1, .1), -1, -q.vz * .02], life: .9, in: 0, out: .5, bye: 'burn' }); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 6, { dir: [h.dx, .3, h.dz], cone: .3, v: [4, 9] }); s.bits(T.flare, h.x, h.y, h.z, 1, { s: .35, s1: .05, v: 0, life: .12 }); },
  },
  // the bell of the last day is dropped on them
  'Final Judgment': {
    pal: [brass, ember, pale], lead: .16, snd: { wind: [['~hiss', .4, 200, 900, .4, 1]], cast: [['whoosh', .9, .5]], land: [['bell', 1.4, .55], ['slam', 1, .5], ['bell', .6, .82, .06]] },
    clip: K(1.02, [[.26, 'whoosh'], [.42, 'hit']], [[.28, { chest: [-30, 0, 0], spine: [-12, 0, 0], arms: [.30, .92, -.20], fores: [-.40, .80, -.45], hR: [-.1, .30, -.95], hL: [0, .5, .8], root: [0, .08, -.10], head: [8, 0, 0], kL: [.02, .08, .10], kR: [.03, 0, -.12] }], [.43, { chest: [52, 0, 0], spine: [22, 0, 0], hips: [14, 0, 0], arms: [.10, -.60, .80], fores: [-.30, -.66, .70], hR: [0, -.55, .83], root: [0, -.44, .22], kL: [.07, 0, .38], kR: [.05, 0, -.30], head: [-14, 0, 0], neck: [-14, 0, 0] }, 'i'], [.80, { chest: [48, 0, 0], root: [0, -.42, .20] }]]),
    blow(s, b) {
      const [x, z] = s.ahead(b.r * .62);
      for (const m of [-1, 1]) s.strand('chain', .09, u => [x + m * .7 * Math.cos(b.yaw) * u,
        .1 + u * 4.4, z - m * .7 * Math.sin(b.yaw) * u], { c: gold.c, d: brass.d, life: .55, draw: .19, out: .17, flow: 3 });
    },
    mark(s, x, z, r, lead) { s.form('bell', x, 6, z, [r * 1.06, r * 1.21, r * 1.06], { mat: 'metal', a: .77, d: [.30, .19, .07], life: .90, in: .03, how: 'fade', out: .46, bye: 'burn', tick: (k, u, dt, t) => { const e = clamp(t / lead); k.y = lerp(6.5, 0, e * e); if (t > lead) k.roll = Math.sin((t - lead) * 16) * .10 * Math.exp(-(t - lead) * 3); } }); s.sigil(x, z, r * 1.2, { rings: 1, life: lead + .1, in: lead, how: 'close', fill: 'none', c: mul(brass.c, .6) }); },
    land(s, x, z, r) {
      rose(s, x, .19, z, r * .89, 12, .1, .28);
      for (let i = 0; i < 4; i++) s.sigil(x, z, r * .9, { y: .08 + i * .28, wait: i * .09, rings: 1, band: 'none', life: .6, in: .02, to: 2.3 + i * .2, how: 'fade', c: mul(brass.c, .7 - i * .12) }); s.sigil(x, z, r * 1.5, { rings: 0, fill: 'cracks', life: 3, in: .08, out: 1.8, c: mul(ember.c, .6), d: [.012, .01, .008] }); s.chips(x, .1, z, 26, { v: [3, 9], flat: true, r: [r * .5, r] }); s.dust(x, .2, z, 14, { flat: true, r: [r * .6, r], v: [2, 6] }); s.light(x, 1, z, 60, r * 3, .4); s.wave(x, z, 1.4, .3 * r, .6); s.after(.12, () => s.wave(x, z, .8, .3 * r, .6)); s.quake(.7, x, z); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 22, { v: [3, 10], up: 1.6 }); s.pool(u.x, u.z, 2, .9); },
  },
  // eight spears stand up behind his head like the rays round a saint, and the red cloak burns
  'Crusade': {
    pal: [crimson, gold, brass], snd: { cast: [['level', .7, 1], ['slash', .6, .6], ['slash', .5, .7, .1], ['slash', .5, .8, .2], ['roar', .3]] },
    clip: K(1.3, [[.28, 'whoosh'], [.56, 'cast']], [[.26, { chest: [20, 0, 0], root: [0, -.22, 0], aR: [.40, -.70, .55], fR: [-.40, .20, .90], hR: [-.4, .8, .4], aL: [.5, -.7, .3], head: [20, 0, 0] }], [.56, { chest: [-16, -14, 0], aR: [.30, .93, .10], fR: [.10, .99, .05], hR: [.05, 1, 0], aL: [.80, -.40, -.30], fL: [.70, -.10, .60], sh: [0, 20, 0], root: [.01, .06, 0], head: [-24, 8, 0], jaw: [18, 0, 0], kL: [.03, 0, .16], kR: [.05, 0, -.12] }, 'e'], [1.0, { chest: [-14, -14, 0], root: [0, .04, 0] }]]),
    bless(s, dur) {
      const c = s.c; for (let i = 0; i < 8; i++) s.form('spear', c.x, 1, c.z, 1.35, { p: 2, mat: 'metal', life: 0, wait: .06 * i, in: .22, how: 'slam', bye: 'burn', tick: (k) => { const f = (i - 3.5) * .40, Y = c.yaw, h = c.body.at('chest', s.cv ||= s.hand('R').clone()), sx = Math.cos(Y), sz = -Math.sin(Y), w = .38 + .05 * Math.sin(s.G.t * 2.2 + i); k.x = h.x - Math.sin(Y) * .34 + sx * Math.sin(f) * w; k.z = h.z - Math.cos(Y) * .34 + sz * Math.sin(f) * w; k.y = h.y + .12 + Math.cos(f) * w; k.dir = [sx * Math.sin(f) - Math.sin(Y) * .12, Math.cos(f), sz * Math.sin(f) - Math.cos(Y) * .12]; } }); s.sigil(c.x, c.z, 2.2, { n: 4, st: 1, spokes: 8, rings: 3, band: 'cross', em: T.cross, life: 1.8, in: .5, out: .8, how: 'sweep', c: mul(crimson.c, .7) }); s.ring(5, (a) => s.strand('silk', .16, (u, t) => [c.x + Math.cos(a + u * 2.4 + t * 2) * (1.6 - u), u * 3.4, c.z + Math.sin(a + u * 2.4 + t * 2) * (1.6 - u)], { life: 1.1, draw: .5, out: .4 })); s.light(c.x, 1.4, c.z, 50, 7, .7); s.quake(.3); const l = s.lamp(c.x, 1.6, c.z, 11, 4.4);
      return () => { l.x = c.x; l.z = c.z; if (Math.random() < .35) s.one(T.ember, c.x + rnd(-.5, .5), rnd(.2, 1.4), c.z + rnd(-.5, .5), { vy: rnd(.8, 2), s: rnd(.02, .05), life: 1, p: 1 }); };
    },
  },
  // ================================================================================================ Radiant Ascension
  // the first light over a hill, laid across a throat
  'Dawnblade': {
    pal: [dawn, gold], trail: dawn, snd: { cast: [['whoosh', .6, 1.1], ['~tone', .18, 392, 587, .4, 'triangle']], hit: [['hit', .7, 1.1], ['chime', .2, 1.3]] },
    clips: [K(.52, [[.10, 'whoosh'], [.20, 'hit']], [[.11, { chest: [4, -48, 0], spine: [0, -14, 0], aR: [.90, .10, -.40], fR: [.70, .60, -.40], hR: [.5, .7, -.5], root: [0, -.06, -.08], head: [0, 30, 0] }], [.21, { chest: [10, 32, -6], aR: [.10, .0, .99], fR: [-.40, .05, .91], hR: [-.6, .05, .8], root: [.02, -.12, .14], kL: [.02, 0, .26], kR: [.03, 0, -.18], head: [0, -18, 0] }, 'i'], [.32, { chest: [8, 54, -6], aR: [-.55, .0, .83], fR: [-.95, .1, .2], hR: [-.95, .1, -.2] }, 'o']]), K(.52, [[.09, 'whoosh'], [.19, 'hit']], [[.10, { chest: [2, 52, 6], spine: [0, 12, 0], aR: [-.50, -.30, .80], fR: [-.92, -.20, .30], hR: [-.9, -.3, -.2], root: [0, -.12, -.04], head: [0, -34, 0] }], [.20, { chest: [0, -18, 6], aR: [.44, .14, .88], fR: [.50, .30, .80], hR: [.6, .4, .7], root: [-.02, -.04, .12], kL: [.03, 0, -.12], kR: [.02, 0, .24], head: [0, 10, 0] }, 'i'], [.32, { chest: [-4, -46, 6], aR: [.90, .40, .10], fR: [.85, .50, -.10], hR: [.8, .5, -.3] }, 'o']])],
    blow(s, b) {
      // The half sun rises from the cutting edge, longest ray at the centre.
      for (let i = -4; i < 5; i++) {
        const a = b.yaw + .26 * i, X = Math.sin(a), Z = Math.cos(a);
        s.form('lancet', b.x + X * b.r * .91, .84, b.z + Z * b.r * .91, [.9, 1.46 - Math.abs(i) * .24, .75],
          { mat: 'prism', c: i % 2 ? dawn.c : gold.c, d: dawn.d, dir: [X, .64, Z],
            wait: (4 + (s.turn ? i : -i)) * .021, life: .38, in: .067, out: .26, how: 'tall', bye: 'burn' });
      }
      const w = s.turn ? 1 : -1; s.arc('star', { yaw: b.yaw, y: 1.05, roll: .12 * w, r: b.r * 1.25, w: 1.35, from: -92 * w, to: 92 * w, life: .42 }); s.arc('light', { p: 1, yaw: b.yaw, y: 1.05, roll: .12 * w, r: b.r * 1.12, w: .5, from: -88 * w, to: 88 * w, life: .26 }); const [x, z] = s.ahead(1.3); s.form('sun', x, .2, z, .95, { p: 1, mat: 'holo', yaw: b.yaw, life: .40, in: .12, out: .24, how: 'rise', c: mul(dawn.c, .6), tick: (k, u) => { k.roll = u * 1.2; k.y = .2 + u * 1.1; } }); },
    hit(s, u, h) { s.bits(T.mote, h.x, h.y, h.z, 6, { v: [1, 3], s: [.04, .09] }); s.bits(T.petal, h.x, h.y, h.z, 3, { v: [.5, 2], g: 1.5, s: [.06, .1], spin: 5, life: [.6, 1.2], c: mul(dawn.c, .5) }); },
  },
  // a font with no bottom; what wells up in it is not water
  'Lightwell': {
    pal: [marble, gold, pale], snd: { cast: [['water', .5, .8], ['dig', .5, .8]], land: [['~tone', .2, 262, 392, 1.4, 'sine'], ['water', .5, .6], ['chime', .5, .8]] },
    clip: K(.98, [[.2, 'whoosh'], [.40, 'cast']], [[.20, { chest: [30, -20, 0], spine: [10, 0, 0], aR: [.40, -.85, .30], fR: [.10, -.70, .70], hR: [0, -.6, .8], root: [0, -.34, 0], head: [10, 16, 0], kL: [.04, 0, .16], kR: [.06, 0, -.14] }], [.44, { chest: [-6, 10, 0], aR: [.30, .10, .95], fR: [-.05, .60, .80], hR: [0, .95, .3], aL: [.40, -.30, .86], fL: [-.1, .3, .95], root: [0, 0, .02], head: [-10, 0, 0] }, 's'], [.76, { chest: [-8, 6, 0], aR: [.40, .40, .80], fR: [.1, .9, .4], hR: [.05, 1, 0] }, 'o']]),
    field(s, f) { const { x, z, r, dur } = f; s.form('chalice', x, 0, z, [1.7, 1.15, 1.7], { mat: 'stone', life: dur, in: .45, how: 'rise', bye: 'rise', out: .5 }); s.form('column', x, .9, z, [.55, 3.4, .55], { p: 1, mat: 'aura', life: dur, wait: .35, in: .4, how: 'fade', out: .5 }); s.sigil(x, z, r, { rings: 2, pet: 5, fill: 'ripple', life: dur, in: .6, out: .6, spin: .3, c: mul(gold.c, .45), d: mul(gold.d, .3) }); s.ring(3, (a) => s.strand('beads', .06, (u, t) => { const q = a + u * 4 + t * 1.6, d = .3 + Math.sin(u * Math.PI) * r * .55; return [x + Math.cos(q) * d, 1.1 + Math.sin(u * Math.PI) * 1.3 - u * 1.0, z + Math.sin(q) * d]; }, { p: 2, life: dur - .3, wait: .3, draw: .6, soft: 1 })); const l = s.lamp(x, 1.6, z, 17, r * 2, dur); let e = 0; return (dt) => { l.p = 15 + 3 * Math.sin(s.G.t * 3); if ((e += dt) > .10) { e = 0; const [X, Z] = s.spot(x, z, .3); s.one(T.drop, X, 1.1, Z, { vx: rnd(-1, 1), vz: rnd(-1, 1), vy: rnd(2, 3.4), g: 7, s: .05, life: .9, st: .1, c: mul(pale.c, .8) }); } }; },
    hit(s, u, h) { s.bits(T.bubble, h.x, h.y, h.z, 3, { v: [.3, 1], vy: [.5, 1.5], s: [.04, .09] }); },
  },
  // borrowed wings, four beats' worth
  'Seraph Wings': {
    pal: [pale, dawn], go: .34, trail: false, snd: { cast: [['wind', .8, 1.1], ['~hiss', .4, 500, 200, .3, 1], ['~hiss', .4, 500, 200, .3, 1, .16]], land: [['holy_boom', .6, 1.4], ['wind', .4, 1.6]] },
    clip: K(.62, [[.07, 'jump']], [[.07, { chest: [20, 0, 0], root: [0, -.26, 0], arms: [.40, -.80, -.40] }], [.17, { chest: [54, 0, 0], spine: [20, 0, 0], hips: [16, 0, 0], root: [0, .34, .10], arms: [.50, -.50, -.70], fores: [.40, -.40, -.82], hR: [.3, -.3, -.9], kL: [.02, .34, -.40], kR: [.02, .26, -.56], head: [-40, 0, 0], neck: [-18, 0, 0] }, 'e'], [.40, { chest: [50, 0, 0], root: [0, .30, .10], kL: [.02, .34, -.40], kR: [.02, .26, -.56] }], [.50, { chest: [20, 0, 0], root: [0, -.24, 0], arms: [.80, -.20, .20], kL: [.04, 0, .20], kR: [.04, 0, -.20], head: [-10, 0, 0] }, 'i']], { full: true }),
    leave(s, x, z) { const c = s.c; for (const m of [1, -1]) s.form('wing', x, 1.6, z, [2.0 * m, 1.7, 1.8], { mat: 'holo', life: .66, in: .08, out: .22, how: 'grow', bye: 'burn', c: mul(pale.c, .6), tick: (k, u, dt, t) => { const h = c.body.at('chest', s.cv ||= s.hand('R').clone()), Y = c.yaw; k.x = h.x - Math.sin(Y) * .2; k.z = h.z - Math.cos(Y) * .2; k.y = h.y - .1; k.yaw = Y + Math.PI + m * .35; k.roll = m * (.2 + Math.sin(t * 19) * .55); } }); s.bits(T.feather, x, 1, z, 9, { v: [.5, 2], g: .8, s: [.1, .2], spin: 4, life: [.8, 1.6], c: mul(pale.c, .5) }); },
    run(s) { if (Math.random() < .5) s.one(T.feather, s.c.x + rnd(-.4, .4), rnd(1, 1.9), s.c.z + rnd(-.4, .4), { vy: -.3, s: rnd(.1, .18), spin: rnd(-4, 4), life: 1.2, c: mul(pale.c, .5) }); },
    land(s, x, z, r) { s.sigil(x, z, r, { pet: 2, rings: 1, fill: 'rays', life: .6, in: .14, spin: 0, yaw: s.c.yaw, c: mul(dawn.c, .7) }); s.ring(12, (a) => s.form('feather', x, .1, z, 1.0, { mat: 'holo', dir: [Math.cos(a), .55, Math.sin(a)], life: .5, in: .08, how: 'grow', out: .3, c: mul(pale.c, .5), tick: (k, u) => { const d = .3 + ease(u) * r * .7; k.x = x + Math.cos(a) * d; k.z = z + Math.sin(a) * d; } })); s.light(x, 1, z, 34, 5, .3); },
    hit(s, u, h) { s.bits(T.feather, h.x, h.y, h.z, 3, { v: [.5, 2], s: [.08, .14], spin: 5, c: mul(dawn.c, .5) }); s.gush(h.x, h.y, h.z, 6, { dir: [h.dx, .5, h.dz], cone: .4 }); },
  },
  // a rosary, thrown; each bead finds a sinner
  'Radiant Cascade': {
    pal: [gold, dawn, blue], trail: false, beat: .10, snd: { cast: [['chime', .6, 1]], land: [['chime', .5, 1.3], ['coin', .3, 1.2]], hit: [['holy_hit', .5, 1.4]] },
    clip: K(.60, [[.12, 'whoosh'], [.22, 'cast']], [[.12, { chest: [0, 30, 0], aL: [.10, .10, .96], fL: [-.70, .50, .50], hL: [-.6, .7, .3], aR: [.10, .0, .98], fR: [-.60, .60, .50], hR: [-.5, .85, .1], root: [0, -.06, 0], head: [8, -14, 0] }], [.23, { chest: [8, -22, 0], aR: [.72, .20, .66], fR: [.60, .30, .74], hR: [.6, .6, .5], aL: [.50, -.50, .40], root: [0, -.08, .08], head: [0, 12, 0] }, 'e'], [.42, { chest: [6, -30, 0], aR: [.86, .06, .50] }]]),
    link(s, a, b, i) {
      // Each link opens a smaller fan at the new target.
      const bearing = Math.atan2(b[0] - a[0], b[2] - a[2]);
      for (let j = -1; j <= 1; j++) {
        const yaw = bearing + j * .85;
        s.form('lancet', ...b, [.7, (j ? .95 : 1.39) / (1 + i * .12), .7],
          { mat: 'prism', c: [blue.c, pale.c, dawn.c][j + 1], d: gold.d, dir: [Math.sin(yaw), 1.1, Math.cos(yaw)],
            life: .36, in: .056, out: .25, how: 'grow', bye: 'burn' });
      }

      discharge(s, a, b, { color: [2.9, .64, .09], core: pale.c, width: .082, forks: 1, life: .33, bow: .38, veil: false, bend: .045 });
      sparks(s, ...b, brass.c, 7, 3.7);
      const mid = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + .8, (a[2] + b[2]) / 2], at = (u) => { const v = 1 - u; return [a[0] * v * v + mid[0] * 2 * u * v + b[0] * u * u, a[1] * v * v + mid[1] * 2 * u * v + b[1] * u * u, a[2] * v * v + mid[2] * 2 * u * v + b[2] * u * u]; }; s.strand('beads', .085, at, { p: i % 2, life: .75, draw: .10, out: .35, flow: 2 }); s.strand('light', .035, at, { life: .5, draw: .10 }); s.form('gem', ...b, .62, { p: i % 3, mat: 'prism', wait: .07, life: .6, in: .08, spin: [0, 8, 0], out: .3 }); s.form('halo', b[0], .15, b[2], 1.1, { wait: .07, p: i % 3, mat: 'holo', life: .55, in: .12, to: 1.5, out: .3, c: mul(gold.c, .5), v: [0, 2.6, 0] }); s.after(.07, () => s.light(b[0], b[1], b[2], 24, 4, .25, { p: i % 3 })); },
  },
  // the hammer the sun was made with
  'Solar Hammer': {
    pal: [ember, black, gold], lead: .46, snd: { cast: [['~hiss', .5, 200, 2600, .46, 1], ['wind', .6, .5]], land: [['slam', 1, .6], ['fire_boom', 1, .7], ['~tone', .7, 90, 30, .7, 'sine']] },
    clip: K(1.0, [[.14, 'cast'], [.42, 'whoosh']], [[.14, { chest: [-6, -26, 0], aR: [.60, .66, .20], fR: [.20, .95, .10], hR: [.1, .95, -.3], root: [0, .02, -.04], head: [-16, 14, 0] }], [.44, { chest: [-28, -34, 0], spine: [-10, -8, 0], aR: [.36, .92, -.24], fR: [-.10, .70, -.70], hR: [-.1, .2, -.97], aL: [.40, .30, .86], root: [0, .06, -.10], head: [-10, 20, 0], kL: [.02, .12, .14] }, 's'], [.60, { chest: [44, 18, 0], spine: [16, 4, 0], aR: [.05, -.60, .80], fR: [-.10, -.70, .70], hR: [0, -.6, .8], aL: [.6, -.4, -.4], root: [.01, -.36, .20], kL: [.04, 0, .38], kR: [.04, 0, -.26], head: [-16, -8, 0] }, 'i'], [.84, { chest: [40, 18, 0], root: [.01, -.34, .18] }]]),
    mark(s, x, z, r, lead) { const Y = s.c.yaw, far = 3.4; s.form('glb:worldend_hammer', x, 0, z, 4.6, { mat: 'molten', life: lead + .8, in: .14, how: 'fade', out: .5, bye: 'burn', tick: (k, u, dt, t) => { const e = clamp(t / lead) ** 2.4, a = lerp(-.7, HALF, e); k.x = x - Math.sin(Y) * far * 1.0; k.z = z - Math.cos(Y) * far * 1.0; k.y = .5; k.yaw = Y; k.pitch = a; } }); s.sigil(x, z, r, { spokes: 16, rings: 1, fill: 'none', life: lead + .1, in: lead, how: 'close', spin: .8, c: mul(ember.c, .4), d: mul(ember.d, .6) }); },
    land(s, x, z, r) {
      rose(s, x, .15, z, r * .91, 10, s.c.yaw, .44);
      s.sigil(x, z, r * 1.35, { rings: 0, fill: 'cracks', life: 3.4, in: .06, out: 2, c: mul(ember.c, 1), d: [.02, .01, .008] }); s.sigil(x, z, r, { rings: 0, fill: 'fire', life: 1.4, in: .06, out: 1 }); s.ring(9, (a) => s.form('boulder', x + Math.cos(a) * r * .4, .3, z + Math.sin(a) * r * .4, rnd(.2, .5), { mat: 'molten', v: [Math.cos(a) * rnd(2, 5), rnd(4, 8), Math.sin(a) * rnd(2, 5)], g: 16, spin: [5, 3, 4], land: .12, life: 1.3, in: 0, out: .5, bye: 'burn' })); s.bits([21, 22, 23, 24], x, .3, z, 22, { up: 1, v: [1, r * 2.4], r: r * .4, s: [.4, .8], s1: .1, life: [.3, .7], a: .8, d: 3 }); s.dust(x, .4, z, 10, { v: [1, 4], c: [.05, .04, .035] }); s.light(x, 1.2, z, 90, r * 3, .5); s.wave(x, z, 1.2, .3 * r); s.quake(.6, x, z); },
  },
  // a lamp on a tower that is not there, turning, turning
  'Beacon of Valor': {
    pal: [wax, iron, gold], snd: { cast: [['bell', .5, 1.8], ['chest', .4, 1.3], ['~tone', .2, 294, 294, 2, 'triangle', .2]] },
    clip: K(1.06, [[.2, 'whoosh'], [.44, 'cast']], [[.22, { chest: [6, 10, 0], aL: [.30, -.60, .74], fL: [-.30, .40, .86], sh: [0, 0, 0], aR: [.50, -.80, .10], root: [0, -.08, 0], head: [10, 0, 0] }], [.46, { chest: [-10, 14, 0], aL: [.30, .84, .44], fL: [.10, .96, .24], hL: [0, .9, .4], sh: [-60, 0, 0], aR: [.60, -.70, -.20], fR: [.5, -.6, .5], hR: [.4, .3, .85], root: [0, .05, 0], head: [-20, -8, 0], kL: [.02, 0, .08] }, 'o'], [.84, { chest: [-8, 4, 0], aL: [.36, .82, .44] }]]),
    bless(s, dur) { const c = s.c; s.form('lantern', c.x, 3, c.z, .62, { p: 1, mat: 'metal', life: 0, in: .4, tick: (k) => { k.x = c.x; k.z = c.z; k.y = 2.45 + Math.sin(s.G.t * 1.6) * .06; k.yaw = s.G.t * 1.8; } }); s.form('gem', c.x, 2.7, c.z, .30, { mat: 'holo', life: 0, wait: .3, tick: (k) => { k.x = c.x; k.z = c.z; k.y = 2.72 + Math.sin(s.G.t * 1.6) * .06; } }); for (const m of [0, Math.PI]) s.strand('light', (u) => .05 + u * .62, (u) => { const a = s.G.t * 1.8 + m; return [c.x + Math.cos(a) * u * 3.2, 2.75 - u * 1.5, c.z + Math.sin(a) * u * 3.2]; }, { life: 0, draw: .4, a: .16, soft: 0, c: mul(wax.c, .55), d: mul(wax.c, .25) }); s.sigil(c.x, c.z, 3, { at: c, rings: 1, spokes: 2, band: 'dots', life: 2.2, in: .7, out: 1, spin: 1.38, c: mul(wax.c, .4) }); const l = s.lamp(c.x, 2.6, c.z, 14, 6, 0, { flick: .12 }); return () => { l.x = c.x; l.z = c.z; }; },
  },
  // he goes up as a man and comes down as a sword
  'Falling Sword': {
    pal: [steel, pale, ruby], air: .62, high: 5.2, trail: false, arch: (u) => (u < .45 ? u * .35 : lerp(.16, 1, ((u - .45) / .55) ** 1.6)), snd: { cast: [['jump', .8, .7], ['wind', .6, 1.4]], land: [['slam', 1, .55], ['slash', .8, .5], ['bell', .5, 1.1]] },
    clip: K(.96, [[.08, 'jump']], [[.08, { chest: [26, 0, 0], root: [0, -.36, 0], arms: [.40, -.70, -.60], kL: [.03, 0, .10], kR: [.03, 0, -.10] }], [.24, { chest: [-26, 0, 0], arms: [.24, .96, .0], fores: [-.10, .98, -.1], hR: [0, .3, -.95], root: [0, .10, 0], kL: [.04, .30, .06], kR: [.04, .50, .02], head: [10, 0, 0] }, 'o'], [.56, { chest: [10, 0, 0], arms: [.16, .60, .78], fores: [-.10, .10, .99], hR: [0, -.9, .4], root: [0, .06, 0], head: [22, 0, 0] }, 's'], [.70, { chest: [52, 0, 0], spine: [18, 0, 0], arms: [.10, -.74, .66], fores: [-.16, -.86, .48], hR: [0, -1, 0], root: [0, -.60, .04], kL: [.04, 0, .34], kR: [.06, .10, -.38], head: [-6, 0, 0] }, 'i'], [.88, { chest: [46, 0, 0], root: [0, -.56, .04] }]], { full: true }),
    up(s, x, z) {
      for (const side of [-1, 1]) {
        const d = s.c.yaw + HALF;
        s.strand('light', .095, (u, t) => {
          const w = side * (.22 + .49 * u);
          return [x + Math.sin(d) * w, .18 + 6 * u + 7 * (1 - clamp(t / .28) ** 2), z + Math.cos(d) * w];
        }, { life: .51, wait: .30, draw: .10, c: side > 0 ? gold.c : blue.c, out: .21 });
      }
      s.dust(s.c.x, .1, s.c.z, 8, { flat: true, r: [.1, .5] }); s.sigil(x, z, 2.6, { n: 4, rings: 2, spokes: 4, band: 'dash', life: .62, in: .6, how: 'close', spin: 0, c: mul(pale.c, .45) }); s.form('glb:saint_sword', x, 9, z, 5.4, { mat: 'metal', pitch: Math.PI, yaw: s.c.yaw + HALF, wait: .30, life: 1.7, in: .06, how: 'fade', out: .6, bye: 'burn', tick: (k, u, dt, t) => { k.y = lerp(12, 4.5, clamp(t / .32) ** 2); } }); },
    over(s) { if (s.c.y > .6) s.one(T.glow, s.c.x, s.c.y + .9, s.c.z, { s: .3, s1: .05, life: .25, c: mul(pale.c, .5) }); },
    land(s, x, z, r) {
      s.ring(4, a => {
        if (!spare(s, 1)) return;
        const dx = Math.sin(a), dz = Math.cos(a);
        s.strand('light', u => .24 * (1 - .88 * u), u => [x + dx * u * r, .20, z + dz * u * r],
          { c: gold.c, d: ruby.c, draw: .13, life: 1.05, out: .76 });
        s.bits(T.spark, x, .24, z, 7, { weak: true, c: pale.c, v: [3, 8], dir: [dx, .48, dz], cone: .18, life: [.24, .64], s: [.03, .062], st: .076, g: 8 });
      }, s.c.yaw);
      s.sigil(x, z, r * 1.25, { rings: 0, fill: 'cracks', life: 3, in: .06, out: 1.6, c: mul(brass.c, .7), d: [.012, .01, .01] }); s.ring(8, (a) => s.form('slab', x + Math.cos(a) * r * .62, -.1, z + Math.sin(a) * r * .62, [rnd(.5, .9), .8, rnd(.5, .9)], { mat: 'stone', p: 0, c: mul(brass.c, .3), d: [.42, .38, .34], yaw: -a, pitch: 0, roll: -.55, life: 2.4, in: .10, how: 'rise', out: .7, bye: 'rise' })); s.arc('light', { x, z, y: .35, r: r * 1.2, w: 1.2, from: -178, to: 178, life: .38, p: 1 }); s.chips(x, .1, z, 20, { v: [3, 9] }); s.dust(x, .2, z, 12, { v: [2, 6] }); s.light(x, 1.4, z, 70, r * 2.8, .4); s.wave(x, z, 1.1, .3 * r); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 18, { v: [3, 9], up: 1.5 }); s.pool(u.x, u.z, 1.8, .85); },
  },
  // quills of iron out of an unseen wing; they stay where they fall
  'Wings of Judgment': {
    pal: [P('#ffe2ac', 1.8, '#6e6a70', 1), crimson], lead: .30, snd: { cast: [['wind', .8, .7], ['~hiss', .4, 4000, 900, .9, 3]], land: [['arrowhit', .6, .7], ['slash', .25, 1.6]] },
    clip: K(1.1, [[.2, 'whoosh'], [.38, 'cast']], [[.20, { chest: [16, 0, 0], arms: [.30, -.60, -.70], fores: [.30, -.60, -.70], root: [0, -.16, 0], head: [-6, 0, 0] }], [.38, { chest: [-12, 0, 0], arms: [.90, .40, -.20], fores: [.80, .55, .10], hR: [.7, .7, 0], hL: [.6, .7, .4], root: [0, .06, .02], head: [-16, 0, 0] }, 'o'], [.60, { chest: [18, 0, 0], arms: [.70, -.20, .68], fores: [.30, -.30, .90], hR: [.2, -.4, .9], root: [0, -.10, .06], head: [-4, 0, 0] }, 'i'], [.86, { chest: [14, 0, 0], arms: [.74, -.26, .60] }]]),
    over(s, x, z, R, dur) { // two wings open behind the Paladin's own shoulders, three rows of steel feathers each, turned to whoever watches; what falls falls out of them
      const e = (s.G.stage.C?.matrixWorld?.elements || [1, 0, 0]), rl = Math.hypot(e[0], e[2]) || 1, rx = e[0] / rl, rz = e[2] / rl, fx = -rz, fz = rx, face = Math.atan2(fx, fz);
      for (const m of [-1, 1]) for (let row = 0; row < 3; row++) for (let i = 0, n = 9 - row * 2; i < n; i++) { const f = i / (n - 1), L = [2.5, 1.65, 1.0][row] * (1 - .52 * f * f) , w0 = m * (.24 + (1 - f) * (1.55 - row * .22)), h0 = 1.72 + (1 - f) * (.95 - row * .14) - f * .12;
        s.form('feather', x, 1.5, z, [L * (row ? 1.9 : 1.35), L, 1.2], { mat: 'metal', life: dur + .45, wait: .05 * row + (1 - f) * .10, in: .22, how: 'tall', out: .45, bye: 'burn', roll: face + m * (i % 2 ? .34 : -.20), c: mul(row === 1 ? gold.c : pale.c, .9), d: row === 1 ? [.95, .66, .26] : i % 2 ? [.98, .93, .84] : [.70, .66, .62], tick: (k, u, dt, t) => { const o = Math.min(1, t * 3.2), beat = Math.sin(t * 3.4 - f * .8) * .10 * (1 - f * .6), a = m * ((.18 + f * 1.95 + row * .10) * (.35 + .65 * o) + beat), h = s.c; const z0 = -.52 + row * .11 + i * .012; k.x = h.x + rx * w0 * o + fx * z0; k.z = h.z + rz * w0 * o + fz * z0; k.y = 1.2 + (h0 - 1.2) * o + beat * m * .8; k.dir = [rx * Math.sin(a), Math.cos(a), rz * Math.sin(a)]; } }); }
      s.sigil(x, z, R, { rings: 1, fill: 'ash', band: 'teeth', life: dur + .4, in: .4, spin: .15, c: mul(crimson.c, .35), d: [.02, .01, .01] }); },
    mark(s, x, z, r, lead, i) { const a = rnd(-.3, .3), b = rnd(-.3, .3); s.form('feather', x + a * 6, 6, z + b * 6, [1.25, 1.35, 1.2], { mat: 'metal', c: pale.c, d: i % 3 ? [.98, .93, .84] : [.95, .66, .26], dir: [-a, -1, -b], roll: rnd(0, 6), life: lead + rnd(1, 1.6), in: .02, out: .5, bye: 'burn', tick: (k, u, dt, t) => { const e = clamp(t / lead); k.x = x + a * (1.1 + 6 * (1 - e)); k.y = 1.1 + 5.4 * (1 - e); k.z = z + b * (1.1 + 6 * (1 - e)); } }); },
    land(s, x, z, r, i) { s.chips(x, .05, z, 3); s.bits(T.spark, x, .1, z, 4, { v: [1, 5], up: 1, g: 9, land: 3, s: [.02, .04] }); s.sigil(x, z, .5, { rings: 0, fill: 'cracks', life: 1.4, in: .03, out: .8, c: mul(crimson.c, .3), d: [.01, .01, .01] }); },
    hit(s, u, h) { s.gush(h.x, h.y + .3, h.z, 7, { v: [2, 6] }); },
  },
  // for sixteen seconds it is morning wherever he stands
  'Avatar of Dawn': {
    pal: [dawn, gold, pale], snd: { cast: [['ult', .7, 1], ['level', .5, .8]] },
    clip: K(1.6, [[.4, 'whoosh'], [.72, 'cast']], [[.36, { chest: [34, 0, 0], spine: [14, 0, 0], arms: [-.10, -.60, .78], fores: [-.70, -.10, .70], root: [0, -.44, 0], kL: [.05, 0, .14], kR: [.06, .06, -.24], head: [34, 0, 0], neck: [10, 0, 0] }], [.72, { chest: [-30, 0, 0], spine: [-14, 0, 0], arms: [.88, .10, -.44], fores: [.80, .40, -.40], hR: [.7, .6, -.3], hL: [.7, .5, 0], root: [0, .22, 0], head: [-36, 0, 0], neck: [-12, 0, 0], jaw: [24, 0, 0], kL: [.02, .20, -.04], kR: [.02, .26, -.10] }, 'o'], [1.24, { chest: [-26, 0, 0], root: [0, .20, 0], arms: [.92, .18, -.34], kL: [.02, .18, -.04], kR: [.02, .24, -.10] }]], { full: true }),
    bless(s, dur) { const c = s.c; s.form('sun', c.x, 2, c.z, 1.7, { p: 1, mat: 'plasma', life: 0, a: .8, in: .6, how: 'grow', bye: 'burn', c: mul(dawn.c, .55), tick: (k) => { const h = c.body.at('chest', s.cv ||= s.hand('R').clone()), Y = c.yaw; k.x = h.x - Math.sin(Y) * .45; k.z = h.z - Math.cos(Y) * .45; k.y = h.y + .25; k.yaw = Y; k.roll = s.G.t * .35; } }); s.form('halo', c.x, 2.4, c.z, .85, { p: 2, mat: 'holo', life: 0, wait: .3, tick: (k) => { const h = c.body.at('head', s.hv ||= s.hand('R').clone()); k.x = h.x; k.z = h.z; k.y = h.y + .34; k.yaw = -s.G.t; } }); s.sigil(c.x, c.z, 2.6, { at: c, spokes: 32, rings: 1, fill: 'rays', life: 0, in: 1, how: 'fade', spin: .2, c: mul(dawn.c, .30), d: mul(dawn.d, .4) }); s.ring(3, (a, i) => s.form('column', c.x, 0, c.z, [1.6 + i * .9, 5 - i, 1.6 + i * .9], { p: i, mat: 'aura', a: .30, life: .9, in: .25, how: 'tall', out: .5 })); s.light(c.x, 1.6, c.z, 80, 9, .9); s.wave(c.x, c.z, 1, .6, .8); s.quake(.4); const l = s.lamp(c.x, 2.2, c.z, 20, 7, 0, { halo: .2 }); return () => { l.x = c.x; l.z = c.z; if (Math.random() < .4) s.one(T.mote, c.x + rnd(-1, 1), rnd(0, 2), c.z + rnd(-1, 1), { vy: rnd(.4, 1.2), s: .05, life: 1.2, p: (Math.random() * 2) | 0 }); }; },
    pulse(s, r) { const c = s.c; s.sigil(c.x, c.z, r, { rings: 2, fill: 'none', band: 'none', life: .7, in: .5, how: 'grow', c: mul(gold.c, .6) }); s.ring(14, (a) => s.one(pick([21, 22, 23]), c.x + Math.cos(a) * r * .5, .3, c.z + Math.sin(a) * r * .5, { vx: Math.cos(a) * 3, vz: Math.sin(a) * 3, vy: .8, s: .24, s1: .05, d: 2, life: .5, a: .7 })); },
    hit(s, u, h) { s.bits(T.ember, h.x, h.y, h.z, 5, { v: [1, 3], s: [.02, .05] }); },
  },
};
