// What the people of the Sealed Sanctuary sound like: they took a vow, and most of them keep it. What one hears is what they do it with. A: audio.js, c: the machine, o: where to,
// t: when, w: wake attack die roar wail, s: how big.
export const voices = ({ D, R }) => ({
  // a hum with the mouth shut, under ink; it bubbles when it stops
  inkhum: (A, c, o, t, w, s) => { const d = D[w]; A.throat(o, t, d * 1.1, (w === 'die' ? 150 : 124) / s, (w === 'die' ? 58 : w === 'attack' ? 142 : 121) / s, [[240, 270, 9], [520, 470, 9], [1100, 900, 8]], { v: .40, rough: .04, breath: .3, at: .10 }); for (let i = 0, n = w === 'die' ? 9 : 3; i < n; i++) { const f = R(170, 330) / s; A.tone(o, t + d * R(.35, 1), .07, f, f * 1.9, 'sine', .20, .008); } },
  // six nibs on vellum, quickly; a dry breath through the nose
  inkscratch: (A, c, o, t, w, s) => { const n = w === 'attack' ? 7 : w === 'die' ? 5 : 12; let x = t; for (let i = 0; i < n; i++) { const k = i & 1; A.hiss(o, x, k ? .045 : .075, (k ? 3600 : 4700) / s, (k ? 5200 : 3100) / s, 7, 'bandpass', .75, .006); x += R(.05, .085) * (w === 'die' ? 1 + i * .3 : 1); } A.hiss(o, t + .05, D[w] * .7, 1500, 700, 2.4, 'bandpass', .35, .12); if (w === 'die') A.hiss(o, x, .5, 5200, 900, 3, 'bandpass', .5, .02); },
  // somebody a long way behind a thick door, and its hinge
  inkdoorman: (A, c, o, t, w, s) => { const d = D[w] * 1.1; A.throat(o, t, d, 74 / s, (w === 'die' ? 38 : w === 'attack' ? 88 : 66) / s, [[260, 300, 6], [420, 380, 5], [900, 700, 5]], { v: .62, rough: .34, breath: .2, at: .09 }); let x = t + .05; for (let i = 0; i < 9; i++) { const f = (150 + 46 * Math.sin(i * .7)) / s; A.tone(o, x, .06, f, f * .84, 'sawtooth', .10, .004); x += R(.03, .06); } if (w !== 'wake') A.tone(o, t + .02, .18, 96, 44, 'sine', .8, .003); },
  // she only ever breathes in; behind it one held note, a boy's, that a flame makes in a narrow glass
  inksister: (A, c, o, t, w, s) => { const d = D[w] * 1.15; A.hiss(o, t, d * .9, w === 'die' ? 2600 : 480, w === 'die' ? 260 : 2700, 2.2, 'bandpass', .62, d * .5); for (const [f, v] of [[587, .13], [880.6, .07]]) A.tone(o, t + .08, d, f / s, (w === 'die' ? f * .5 : w === 'attack' ? f * 1.06 : f * .995) / s, 'sine', v, d * .35); if (w !== 'wake') for (let i = 0; i < 6; i++) A.hiss(o, t + d * R(.4, 1), .02, 3800, 2200, 5, 'highpass', .4, .002); },
  // breath that has to lift a lid of wax every time
  inkwaxen: (A, c, o, t, w, s) => { const n = w === 'die' ? 8 : w === 'attack' ? 4 : 5; let x = t; A.throat(o, t, D[w] * 1.2, 62 / s, (w === 'die' ? 34 : 70) / s, [[210, 250, 7], [380, 340, 6], [700, 560, 5]], { v: .52, rough: .22, breath: .15, at: .12 }); for (let i = 0; i < n; i++) { const f = R(70, 130) / s; A.tone(o, x, .13, f, f * 2.4, 'sine', .50, .02); A.hiss(o, x + .12, .05, 900, 300, 1.6, 'bandpass', .45, .004); x += R(.09, .17) * (w === 'die' ? 1 + i * .15 : 1); } },
  // a vowel with nothing to close it; behind it, a little late, what the jars have to say
  inkchoke: (A, c, o, t, w, s) => { const d = D[w] * 1.1; A.throat(o, t, d, (w === 'attack' ? 168 : 132) / s, (w === 'die' ? 52 : w === 'attack' ? 104 : 148) / s, [[760, 690, 6], [1080, 1160, 7], [2300, 2100, 6]], { v: .50, rough: .42, breath: .7, at: .05 }); for (let i = 0; i < 5; i++) A.throat(o, t + .12 + i * .07, d * .5, (230 + i * 37) / s, (210 + i * 31) / s, [[400 + i * 90, 520 + i * 60, 9], [1500 + i * 210, 1300 + i * 160, 9], [2900, 3100, 8]], { v: .055, rough: .1, breath: 2.6, at: .04 }); for (let i = 0; i < 3; i++) A.hiss(o, t + d * R(.2, .9), .05, 500, 1500, 2, 'bandpass', .4, .01); },
  // six voices that agree about nothing but when to breathe, and stone moving in stone under them
  inksaint: (A, c, o, t, w, s) => { const d = D[w] * 1.5; for (const [i, f] of [58, 87, 116.5, 139, 174.8, 233].entries()) A.throat(o, t + i * .035, d * R(.8, 1), f * R(.985, 1.015) / s, f * (w === 'die' ? .5 : w === 'attack' ? 1.19 : .94) / s, [[330 + i * 60, 480 + i * 50, 7], [900 + i * 90, 760 + i * 100, 8], [2300, 2500, 7]], { v: .17, rough: .16 + .05 * i, breath: .6, at: .12 }); A.hiss(o, t, d, 190, 90, 1.2, 'lowpass', .8, .2); if (w !== 'wake') for (let i = 0; i < 4; i++) A.tone(o, t + d * R(.05, .8), .05, R(170, 260), R(70, 110), 'square', .16, .002); },
  // a thumb run down the edge of a thick book, and what was pressed in it breathing out
  inkvellum: (A, c, o, t, w, s) => { const n = w === 'attack' ? 12 : w === 'die' ? 26 : 20; let x = t; for (let i = 0; i < n; i++) { const f = (900 + 1500 * i / n) / s; A.hiss(o, x, .022, f * 2.1, f, 4, 'bandpass', .55, .002); x += (w === 'die' ? .012 + .004 * i : .026 - .013 * i / n); } A.throat(o, t + .06, D[w] * .7, 176 / s, (w === 'die' ? 70 : 150) / s, [[520, 700, 6], [1300, 1600, 7], [2700, 2900, 7]], { v: .16, rough: .2, breath: 2.2, at: .08 }); if (w === 'attack') A.tone(o, t + .30, .10, 150, 60, 'triangle', .7, .002); },
});
/** What their deeds sound like: [what, how loud, from, to, seconds, wave or sharpness, how late], see phrase() in audio.js. */
export const SOUND = {
  inkpour: [['~hiss', .5, 700, 240, .5, 2.2], ['~tone', .34, 210, 90, .3, 'sine', .04], ['~tone', .24, 320, 150, .22, 'sine', .16], ['~hiss', .4, 1500, 420, .35, 3, .24]],
  inkline: [['~hiss', .55, 3200, 5200, .13, 6], ['~hiss', .50, 5000, 2700, .16, 7, .12]],
  inkcut: [['~hiss', .55, 6200, 1900, .14, 2.4], ['~tone', .10, 1650, 1180, .2, 'triangle', .01]],
  inkdoor: [['~tone', .22, 176, 118, .22, 'sawtooth'], ['~tone', .20, 138, 190, .26, 'sawtooth', .2]],
  inkshut: [['~tone', 1.1, 92, 34, .55, 'sine'], ['~hiss', .9, 900, 140, .3, .8], ['~tone', .22, 610, 590, .5, 'triangle', .03], ['~hiss', .35, 2400, 800, .5, 3, .12]],
  inkcopy: [['~hiss', .4, 260, 900, 1.3, 2.4], ['~tone', .22, 98, 196, 1.4, 'sine'], ['~tone', .16, 330, 660, .12, 'sine', .7], ['~tone', .16, 260, 590, .12, 'sine', 1.0], ['~tone', .18, 370, 780, .12, 'sine', 1.25]],
  inkpalm: [['~tone', 1.2, 82, 30, .5, 'sine'], ['~hiss', .9, 1200, 180, .26, .9], ['~hiss', .5, 700, 1800, .3, 2.6, .06]],
  inkstair: [['~tone', 1, 58, 41, .9, 'sine'], ['~hiss', .7, 150, 420, .8, 1.2], ['~tone', .16, 110, 164, .8, 'sawtooth']],
  inkstep: [['~tone', .8, 128, 52, .2, 'sine'], ['~hiss', .5, 2100, 420, .10, 1.4], ['~tone', .12, 1240, 1180, .35, 'triangle', .01]],
  inkhold: [['~tone', .5, 46, 69, 1.3, 'sine'], ['~hiss', .4, 120, 520, 1.3, 1.6], ['~tone', .12, 277, 294, 1.3, 'triangle']],
  inkunroll: [['~hiss', .5, 1800, 4200, .7, 5], ['~hiss', .35, 700, 1500, .8, 3, .15]],
  inkread: [['~tone', .34, 92.4, 87, 2.6, 'sine'], ['~tone', .20, 138.6, 146.8, 2.6, 'sine'], ['~hiss', .22, 520, 760, 2.6, 6]],
  inkword: [['~hiss', .5, 640, 2100, .16, 5], ['~hiss', .4, 2600, 900, .20, 6, .15], ['~tone', .16, 139, 123, .3, 'triangle']],
  inkstand: [['~hiss', .9, 1700, 240, .14, 1], ['~tone', .8, 104, 40, .4, 'sine'], ['~hiss', .9, 2300, 300, .16, 1, .52], ['~tone', .9, 82, 32, .6, 'sine', .54]],
  inksnuff: [['~hiss', .55, 260, 3400, 1.0, 2], ['~tone', .12, 293, 590, 1.0, 'sine'], ['~hiss', .2, 5200, 7600, .3, 6, .7]],
  inkflare: [['~hiss', 1, 1500, 260, .85, .7], ['~hiss', .5, 3600, 1100, .6, 1.4, .05], ['~tone', .7, 88, 40, .5, 'sine']],
  inkseal: [['~tone', 1.2, 74, 30, .6, 'sine'], ['~hiss', .8, 620, 110, .3, .9], ['~hiss', .5, 1100, 260, .4, 3, .10]],
  inkdrip: [['~tone', .30, 150, 330, .16, 'sine'], ['~hiss', .25, 700, 1500, .25, 4, .08]],
  inkwax: [['~hiss', .8, 420, 1700, .16, 1.6], ['~tone', .5, 120, 52, .24, 'sine'], ['~hiss', .4, 1300, 300, .35, 3, .12]],
  inktongue: [['~hiss', .7, 900, 3300, .14, 2.4], ['~tone', .4, 190, 420, .13, 'triangle'], ['~hiss', .6, 1500, 420, .2, 2, .15], ['~hiss', .5, 2600, 700, .22, 3, .36]],
  inkleaves: [['~hiss', .4, 1400, 4600, .22, 3], ['~hiss', .45, 5200, 2300, .3, 4, .16], ['~hiss', .3, 3800, 6000, .2, 6, .34]],
};
export const hear = (G, what, x, z, v = 1) => G.audio?.phrase?.(SOUND[what], x - G.hero.x, z - G.hero.z, v);
