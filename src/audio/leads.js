// More instruments for the score, so that a new land names one and nobody has to touch score.js. A lead: (S, t, f, v, beat), S the score with its small tools (env, sine, puff, drum). A drone: k as in score.js, `more` for what it needs besides strings.
// Nobody plays well here. Each of them has one thing wrong with it, and that is what one remembers.
const R = (a, b) => a + Math.random() * (b - a), st = (n) => 2 ** (n / 12), into = (f, lo, hi) => { while (f < lo) f *= 2; while (f > hi) f /= 2; return f; };
/** One string that is bowed or blown: partials through a filter, with a tremble that grows. */
const blown = (S, t, f, len, { type = 'sawtooth', parts = [1], cut = 1200, q = 1, v = .08, at = .2, from = .95, vib = 5, deep = .01, kind = 'lowpass', to = 1 }) => {
  const c = S.A.ac, g = S.env(t, v, at, len + .5), F = c.createBiquadFilter(), l = c.createOscillator(), a = c.createGain(); F.type = kind; F.Q.value = q; F.frequency.setValueAtTime(cut * .5, t); F.frequency.linearRampToValueAtTime(cut, t + at * 1.5); F.connect(g); l.frequency.value = vib * R(.9, 1.1); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(f * deep, t + len * .6); l.connect(a);
  for (const m of parts) { const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f * m * from, t); o.frequency.exponentialRampToValueAtTime(f * m, t + at * .8); if (to !== 1) o.frequency.setTargetAtTime(f * m * to, t + len * .65, .12); a.connect(o.frequency); o.connect(F); o.start(t); o.stop(t + len + .6); } l.start(t); l.stop(t + len + .6); return F;
};
export const LEADS = {
  /** A great fiddle held between the knees. The bow is short of hair. */
  cello: (S, t, f, v, beat) => { const len = beat * R(3, 7); f = into(f, 82, 210); blown(S, t, f, len, { parts: [1, 1.003, 2.001], cut: 900, q: 2, v: .11 * v, at: .28, vib: 4.6, deep: .008, to: Math.random() < .3 ? st(-1) : 1 }); S.puff(t, f * 9, 3, .03 * v, len * .5); },
  /** A box of reeds with a hole in its bellows: every long note sags. */
  harmonium: (S, t, f, v, beat) => { const len = beat * R(3, 6); f = into(f, 160, 480); blown(S, t, f, len, { type: 'square', parts: Math.random() < .4 ? [1, 1.189] : [1, 2.004], cut: 1500, v: .038 * v, at: .16, vib: 5.8, deep: .003, to: st(-.6) }); S.puff(t + len * .6, 600, 1, .03 * v, len * .5); },
  /** Wires over a board, struck with two small hammers that do not agree. */
  dulcimer: (S, t, f, v, beat) => { const n = Math.random() < .5 ? 1 : Math.floor(R(3, 7)); for (let i = 0; i < n; i++) { const q = t + i * beat * (.24 + R(-.02, .02)), w = v * (1 - i * .1), g = f * 2 * (i % 2 ? R(.997, 1.006) : 1); S.sine(q, g, .075 * w, 1.5, 0, 'triangle'); S.sine(q, g * 1.004, .05 * w, 1.8); S.sine(q, g * 3.01, .02 * w, .5); S.puff(q, g * 5, 9, .10 * w, .025); } },
  /** A bag and a pipe. Before each note the fingers fall over each other. */
  pipes: (S, t, f, v, beat) => { const len = beat * R(2, 5); f = into(f, 290, 720); for (let i = 0, n = Math.floor(R(1, 4)); i < n; i++) blown(S, t + i * .055, f * st([4, -1, 7][i]), .05, { type: 'square', cut: 1700, kind: 'bandpass', q: 1.5, v: .06 * v, at: .008, from: 1 }); blown(S, t + .17, f, len, { type: 'square', parts: [1, 1.005], cut: 1700, kind: 'bandpass', q: 1.4, v: .062 * v, at: .03, from: .985, vib: 6.2, deep: .006, to: Math.random() < .3 ? .93 : 1 }); },
  /** Boards of coffins, laid in a row by their length. */
  slats: (S, t, f, v, beat) => { const n = Math.random() < .35 ? 3 : 1; for (let i = 0; i < n; i++) { const q = t + i * beat * .5, g = f * (i ? st([5, 3][i - 1]) : 1), w = v * (1 - i * .22); S.sine(q, g, .15 * w, .5); S.sine(q, g * 3.93, .05 * w, .14); S.sine(q, g * 9.6, .02 * w, .05); S.puff(q, 700, 3, .22 * w, .03); } },
  /** Iron between the teeth: one note and all that a mouth can make of it. */
  jaw: (S, t, f, v, beat) => { const c = S.A.ac, n = Math.floor(R(2, 6)); f = into(f, 60, 118); for (let i = 0; i < n; i++) { const q = t + i * beat * .5, len = .42, g = S.env(q, .62 * v * (i % 2 ? .7 : 1), .004, len), o = c.createOscillator(), F = c.createBiquadFilter(), a = R(500, 900), b = R(1300, 2600); o.type = 'sawtooth'; o.frequency.value = f; F.type = 'bandpass'; F.Q.value = 7; F.frequency.setValueAtTime(i % 2 ? a : b, q); F.frequency.exponentialRampToValueAtTime(i % 2 ? b : a, q + len * .8); o.connect(F); F.connect(g); o.start(q); o.stop(q + len); } },
  /** A shell as long as an arm, blown on a cliff. It answers from the other side. */
  conch: (S, t, f, v, beat) => { const len = beat * R(4, 7); f = into(f, 130, 300); for (const [d, w] of [[0, 1], [beat * 2.5, .3]]) { blown(S, t + d, f, len, { type: 'triangle', parts: [1, 2.003, 3.01], cut: 760, q: 2, v: .13 * v * w, at: .5, from: .84, vib: 3.4, deep: .007, to: .9 }); S.puff(t + d, f * 2.4, 3, .05 * v * w, len * .7); } },
  /** Icicles under an eave, and somebody who runs a nail along them. */
  icicles: (S, t, f, v) => { const n = Math.floor(R(3, 9)), g = into(f, 1050, 2300), up = Math.random() < .5; for (let i = 0; i < n; i++) { const q = t + i * R(.05, .10), k = g * st((up ? i : n - i) * R(1.6, 2.4)); S.sine(q, k, .032 * v, R(.5, 1.4)); S.sine(q, k * 2.71, .010 * v, .3); } },
  /** Kettle drums that have been tuned to say something. */
  kettle: (S, t, f, v, beat) => { f = into(f, 58, 125); const roll = Math.random() < .25, n = roll ? 9 : Math.random() < .4 ? 2 : 1; for (let i = 0; i < n; i++) { const q = t + i * (roll ? .075 : beat * .5), w = v * (roll ? .3 + i * .07 : 1 - i * .25); S.sine(q, f, .34 * w, .9).frequency.exponentialRampToValueAtTime(f * .93, q + .5); S.sine(q, f * 1.504, .12 * w, .6); S.sine(q, f * 1.99, .07 * w, .4); S.puff(q, 420, 1, .20 * w, .06, 'lowpass'); } },
  /** Five old men in a cellar: Oh. The fifth is always late. */
  chant: (S, t, f, v, beat) => { const c = S.A.ac, len = beat * R(4, 8); f = into(f, 82, 165); for (let i = 0; i < 5; i++) { const at = t + (i === 4 ? beat * .4 : R(0, .06)), g = S.env(at, .10 * v, .35, len + .7), o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * R(.985, 1.012) * (i === 3 ? 1.5 : 1), at); o.frequency.linearRampToValueAtTime(f * R(.99, 1.005) * (i === 3 ? 1.5 : 1), at + len); for (const [q, w, Q] of [[410, 1, 5], [790, .55, 7], [2350, .06, 8]]) { const F = c.createBiquadFilter(), m = c.createGain(); F.type = 'bandpass'; F.frequency.value = q; F.Q.value = Q; m.gain.value = w; o.connect(F); F.connect(m); m.connect(g); } o.start(at); o.stop(at + len + .8); } },
  /** Somebody walks by outside and whistles. He has the tune nearly right. */
  whistle: (S, t, f, v, beat) => { f = into(f, 780, 1700); let q = t; for (let i = 0, n = Math.floor(R(1, 4)); i < n; i++) { const len = beat * (i === n - 1 ? R(2, 4) : .8), g = f * st([0, 3, -2, 5][i]) * R(.988, 1.012); blown(S, q, g, len, { type: 'sine', cut: 6000, v: .05 * v, at: .06, from: i ? .9 : .97, vib: 5.4, deep: .012, to: i === n - 1 ? .97 : 1 }); S.puff(q, g, 14, .05 * v, len); q += len * .95; } },
  /** A long lute: the thumb takes a low string first, then the fingers a broken chord. */
  lute: (S, t, f, v, beat) => { const L = Math.random() < .5 ? [0] : [0, 3, 7, 12].slice(0, Math.floor(R(2, 5))); S.sine(t, into(f, 60, 118), .11 * v, 1.9, 0, 'triangle'); L.forEach((n, i) => { const q = t + .03 + i * beat * .25, g = into(f, 200, 420) * st(n); S.sine(q, g, .085 * v, 1.1, 0, 'triangle'); S.sine(q, g * 2.01, .035 * v, .6); S.sine(q, g * 3.02, .015 * v, .3); S.puff(q, g * 4, 6, .13 * v, .02); }); },
  /** Nails in a ring of wood, bowed: thin, sour, very high. */
  nails: (S, t, f, v, beat) => { const len = beat * R(3, 6); f = into(f, 900, 1900); blown(S, t, f, len, { type: 'triangle', parts: [1, 1.012, 2.76], cut: 5200, kind: 'bandpass', q: .7, v: .030 * v, at: .5, from: 1.012, vib: 7, deep: .003, to: Math.random() < .4 ? 1.06 : 1 }); S.puff(t, f * 2, 20, .03 * v, len * .8); },
  /** A gong nobody has struck; it wakes up slowly, and at the end it shivers. */
  gong: (S, t, f, v) => { f = into(f, 62, 130); for (const [m, a, at, l] of [[1, .15, .05, 8], [1.48, .07, .3, 7], [2.09, .06, .7, 6], [2.72, .045, 1.1, 5], [3.81, .03, 1.5, 4.2], [5.43, .016, 1.8, 3.4]]) S.sine(t, f * m * R(.997, 1.003), a * v, l, 0, 'sine', at); S.puff(t + 1.2, 3400, 1, .010 * v, 3); },
  /** Bowls with water in them, struck with a bone. While one rings somebody drinks from it, and it slides upwards. */
  waterbowls: (S, t, f, v, beat) => { f = into(f, 430, 900); const n = Math.random() < .45 ? 1 : Math.floor(R(2, 6)); for (let i = 0; i < n; i++) { const q = t + i * beat * .5 + R(-.015, .02), g = f * st([0, 3, 7, -2, 5, 10][i]), w = v * (1 - i * .12), sip = Math.random() < .3 ? st(R(1, 2.6)) : st(.12); for (const [m, a, l] of [[1, .085, 1.7], [2.74, .030, .7], [5.2, .010, .25]]) S.sine(q, g * m, a * w, l).frequency.exponentialRampToValueAtTime(g * m * sip, q + l); S.puff(q, g * 3, 8, .10 * w, .02); } },
  /** Nine handbells in the hands of nine people. Eight of them can count. */
  handbells: (S, t, f, v, beat) => { f = into(f, 520, 1050); const ring = (q, g, w) => { for (const [m, a, l] of [[1, .07, 2.6], [2.005, .034, 1.7], [3.01, .016, .9], [4.17, .009, .4]]) S.sine(q, g * m * R(.998, 1.002), a * w, l); S.puff(q, g * 4, 12, .06 * w, .015); }, all = Math.random() < .22, n = all ? 8 : Math.floor(R(1, 4)); for (let i = 0; i < n; i++) ring(t + i * beat * (all ? .25 : .5), f * st(all ? [12, 10, 7, 5, 3, 2, 0, -2][i] : [0, 3, -2, 5][i]), v * (all ? .7 : 1)); if (all) ring(t + beat * 3.6, f * st(-5.4), v); },
  /** The works of a tower clock: it ticks, it thinks, and strikes something that is not the hour. */
  clock: (S, t, f, v, beat) => { for (let i = 0; i < 4; i++) { S.puff(t + i * beat * .5, i % 2 ? 2300 : 3100, 14, .16 * v, .025); S.sine(t + i * beat * .5, i % 2 ? 620 : 790, .022 * v, .05); } if (Math.random() < .55) { const q = t + beat * 2, g = into(f, 330, 700); for (const [m, a, l] of [[1, .07, 2.4], [2.76, .03, 1.2], [5.4, .012, .5]]) S.sine(q, g * m, a * v, l); for (let i = 0; i < 7; i++) S.puff(q - .3 + i * .035, 1500 + i * 90, 16, .05 * v, .02); } },
};
/** Noise that lives under a drone: which band, how narrow, how loud, how fast and how far it wanders. */
const air = (S, on, osc, f, q, v, hz, deep, type = 'bandpass', loud = 0) => { const c = S.A.ac, n = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(), w = c.createOscillator(), a = c.createGain(); n.buffer = S.A.noise; n.loop = true; F.type = type; F.Q.value = q; F.frequency.value = f; g.gain.value = v; w.frequency.value = hz; a.gain.value = deep; w.connect(a); a.connect(F.frequency); if (loud) { const b = c.createGain(); b.gain.value = v * loud; w.connect(b); b.connect(g.gain); } n.connect(F); F.connect(g); g.connect(S.g); n.start(); w.start(); osc.push(n, w); };
export const DRONES = {
  /** Bowls of brass, rubbed: two of them beat against each other. */
  bowls: { k: ['sine', [2, 2.012, 4.98, 3.003], 2400, .7, .10] },
  /** A wall full of bees. */
  bees: { k: ['sawtooth', [1, 1.013, .993, 2.021], 1500, 2, .045], more: (S, on, osc) => air(S, on, osc, on.root * 14, 8, .10, .23, on.root * 3) },
  /** A shore at night: it comes, and it goes, and it takes some of it along. */
  surf: { k: ['triangle', [.5, 1, 1.5], 380, 1, .11], more: (S, on, osc) => { air(S, on, osc, 900, .6, .16, .085, 520, 'bandpass', .85); air(S, on, osc, 3600, .7, .035, .061, 1400, 'bandpass', .9); } },
  /** Deep under the ground, where the rock leans on the props. */
  mine: { k: ['sine', [.5, .507, 1.19], 240, 2, .12], more: (S, on, osc) => air(S, on, osc, 130, 3, .20, .05, 60, 'lowpass', .6) },
  /** Bellows with nobody at them: the reeds swell and sink like a chest. */
  bellows: { k: ['square', [1, 1.5, 2.006], 620, 2, .05], slow: .16, deep: .8, more: (S, on, osc) => air(S, on, osc, 480, 1.2, .07, .16, 240, 'bandpass', .9) },
  /** Wind in wires, or in ropes that hang something. */
  wires: { k: ['sine', [3, 4.02, 5.98, 8.05], 2600, .6, .035], more: (S, on, osc) => air(S, on, osc, on.root * 12, 26, .55, .13, on.root * 2.2) },
};
