// Instruments that have neither a recording nor a place in audio.js, written as phrases: a book calls them by name, voiced() puts the phrase where the name was.
// v is how loud, r how high; the lists are those of Show.say.
const N = {
  roar: (v, r) => [['~tone', .5 * v, 118 * r, 56 * r, .95, 'sawtooth'], ['~tone', .36 * v, 80 * r, 43 * r, 1.05, 'square', .02], ['~hiss', .85 * v, 820 * r, 250 * r, .9, 1.3], ['~hiss', .5 * v, 2100 * r, 900 * r, .6, 2.2, .05]],
  growl: (v, r) => [['~tone', .45 * v, 74 * r, 52 * r, .7, 'sawtooth'], ['~hiss', .7 * v, 480 * r, 200 * r, .65, 2.4], ['~hiss', .4 * v, 1100 * r, 500 * r, .4, 4, .08]],
  bone: (v, r) => [['~hiss', 1.1 * v, 2700 * r, 1200 * r, .045, 7], ['~tone', .5 * v, 410 * r, 170 * r, .06, 'triangle'], ['~hiss', .6 * v, 1900 * r, 900 * r, .03, 9, .035]],
  wood: (v, r) => [['~hiss', 1.2 * v, 520 * r, 330 * r, .07, 12], ['~tone', .6 * v, 230 * r, 158 * r, .10, 'triangle'], ['~hiss', .3 * v, 1800 * r, 900 * r, .02, 5]],
  iron: (v, r) => [['~tone', .32 * v, 196 * r, 194 * r, .9, 'triangle'], ['~tone', .2 * v, 527 * r, 523 * r, .7, 'triangle'], ['~tone', .13 * v, 911 * r, 905 * r, .5, 'sine'], ['~hiss', .6 * v, 3400, 1400, .05, 2]],
  anvil: (v, r) => [['~tone', .26 * v, 1240 * r, 1236 * r, .8, 'sine'], ['~tone', .16 * v, 2710 * r, 2700 * r, .5, 'sine'], ['~tone', .4 * v, 210 * r, 120 * r, .08, 'triangle'], ['~hiss', .7 * v, 4200, 2200, .03, 3]],
  gong: (v, r) => [['~tone', .5 * v, 74 * r, 72 * r, 3, 'sine'], ['~tone', .32 * v, 151 * r, 158 * r, 2.6, 'sine', .02], ['~tone', .24 * v, 233 * r, 246 * r, 2.1, 'triangle', .05], ['~tone', .15 * v, 389 * r, 412 * r, 1.5, 'triangle', .08], ['~hiss', .25 * v, 900, 3800, 1.1, 1.5, .06]],
  drum: (v, r) => [['~tone', v, 118 * r, 52 * r, .28, 'sine'], ['~hiss', .5 * v, 700 * r, 180 * r, .08, 1]], saw: (v, r) => [0, .11, .23].map((d, i) => ['~hiss', .7 * v, (i % 2 ? 1500 : 2300) * r, (i % 2 ? 2400 : 1300) * r, .10, 6, d]),
  choir: (v, r) => [[1, .16], [1.189, .12], [1.498, .12], [2.01, .07]].map(([k, a], i) => ['~tone', a * v, 185 * k * r, 183 * k * r, 1.4, 'triangle', i * .04]).concat([['~hiss', .10 * v, 1080 * r, 1000 * r, 1.2, 9, .05]]),
  stone: (v, r) => [['~hiss', .9 * v, 260 * r, 90 * r, .35, 2], ['~tone', .5 * v, 64 * r, 40 * r, .3, 'triangle'], ['~hiss', .3 * v, 1400 * r, 500 * r, .08, 3]], wet: (v, r) => [['~hiss', .7 * v, 700 * r, 240 * r, .25, 2], ['~tone', .3 * v, 240 * r, 90 * r, .14, 'sine'], ['~hiss', .4 * v, 1500 * r, 600 * r, .10, 4, .06]],
  rattle: (v, r) => [0, 1, 2, 3, 4, 5, 6].map((i) => ['~hiss', .7 * v, (1250 + (i * 577) % 900) * r, (820 + (i * 211) % 400) * r, .03, 18, i * .046]), whisper: (v, r) => [['~hiss', .5 * v, 2000 * r, 3400 * r, .16, 5], ['~hiss', .4 * v, 640 * r, 800 * r, .12, 6, .10], ['~hiss', .5 * v, 2500 * r, 1900 * r, .2, 5, .2]],
  pipe: (v, r) => [['~tone', .26 * v, 330 * r, 334 * r, .5, 'triangle'], ['~tone', .22 * v, 392 * r, 388 * r, .7, 'triangle', .4], ['~hiss', .16 * v, 660 * r, 780 * r, .9, 9]], bubble: (v, r) => [['~tone', .4 * v, 300 * r, 720 * r, .07, 'sine'], ['~tone', .3 * v, 460 * r, 980 * r, .06, 'sine', .07]],
  glass: (v, r) => [0, 1, 2, 3, 4].map((i) => ['~tone', .14 * v, (1700 + (i * 1237) % 2400) * r, (1690 + (i * 1237) % 2400) * r, .18 + i * .07, 'sine', i * .028]).concat([['~hiss', .5 * v, 5200, 3000, .05, 3]]), silk: (v, r) => [['~hiss', .5 * v, 1500 * r, 4200 * r, .16, 1.4], ['~hiss', .25 * v, 5200 * r, 2600 * r, .12, 2, .08]],
};
/** Whether a name is one of these. */
export const phrased = (n) => !!N[n];
/** A list with the phrases in place of their names. Every part remembers whose it is (of): where there is a recording of that name, Audio.phrase plays it instead of them. */
export const loud = (list) => (!list.some((q) => N[q[0]]) ? list : list.flatMap((q) => { const [n, v = 1, r = 1, d = 0] = q; if (!N[n]) return [q]; const of = [n, v, r, d]; return N[n](v, r).map((p) => { const o = p.slice(); o[6] = (o[6] || 0) + d; o.of = of; return o; }); }));
/** A wide mark that stays may be bright for as long as a blow lasts; then it steps back, so that the fight on top of it can be read. */
export const calm = (s, k) => {
  const c = k.c, m = Math.max(...c) * (k.a ?? 1), T = k.life === 0 ? 9 : k.life ?? 1; if (k.r < 1.5 || T <= 1 || m <= .45 || k.tick || !s.G.during) return k;
  const hold = Math.min(.12, k.in || 0), q = Math.min(1, .42 / m), far = T > 5 ? .22 / m : q, D = T > 5 ? 2.6 : .55; s.G.during(hold + D, (dt, t) => { const u = Math.min(1, Math.max(0, (t - hold) / .5)), w = Math.min(1, Math.max(0, (t - hold - .8) / 1.6)), z = (1 + (q - 1) * u) * (1 + (far / q - 1) * w); k.c = c.map((v) => v * z); }); return k;
};
/** A whole book (or one look) that can be heard and seen through: the lists in snd, whatever its moments say, and the marks they leave. */
export const voiced = (book) => { const tune = (s) => { if (!s?.say || s.loud) return; const f = s.say.bind(s); s.loud = true; s.say = (l, ...q) => f(loud(l), ...q);  }, one = (L) => { const o = { ...L }; if (L.snd) { o.snd = {}; for (const k in L.snd) o.snd[k] = loud(L.snd[k]); } for (const k in L) if (typeof L[k] === 'function' && k !== 'arch') o[k] = function (s, ...a) { tune(s); return L[k].call(this, s, ...a); }; return o; }; if (book.pal || book.snd) return one(book); const B = {}; for (const n in book) B[n] = one(book[n]); return B; };
