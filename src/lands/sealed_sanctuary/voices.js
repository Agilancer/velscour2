// What the people of the Sealed Sanctuary sound like: they took a vow, and most of them keep it. What one hears is what they do it with. A: audio.js, c: the machine, o: where to,
// t: when, w: wake attack die roar wail, s: how big.
export const voices = ({ D, R }) => ({
  // a hum with the mouth shut, under ink; it bubbles when it stops
  inkhum: (A, c, o, t, w, s) => { const d = D[w]; A.throat(o, t, d * 1.1, (w === 'die' ? 150 : 124) / s, (w === 'die' ? 58 : w === 'attack' ? 142 : 121) / s, [[240, 270, 9], [520, 470, 9], [1100, 900, 8]], { v: .40, rough: .04, breath: .3, at: .10 }); for (let i = 0, n = w === 'die' ? 9 : 3; i < n; i++) { const f = R(170, 330) / s; A.tone(o, t + d * R(.35, 1), .07, f, f * 1.9, 'sine', .20, .008); } },
  // six nibs on vellum, quickly; a dry breath through the nose
  inkscratch: (A, c, o, t, w, s) => { const n = w === 'attack' ? 7 : w === 'die' ? 5 : 12; let x = t; for (let i = 0; i < n; i++) { const k = i & 1; A.hiss(o, x, k ? .045 : .075, (k ? 3600 : 4700) / s, (k ? 5200 : 3100) / s, 7, 'bandpass', .75, .006); x += R(.05, .085) * (w === 'die' ? 1 + i * .3 : 1); } A.hiss(o, t + .05, D[w] * .7, 1500, 700, 2.4, 'bandpass', .35, .12); if (w === 'die') A.hiss(o, x, .5, 5200, 900, 3, 'bandpass', .5, .02); },
  // somebody a long way behind a thick door, and its hinge
  inkdoorman: (A, c, o, t, w, s) => { const d = D[w] * 1.1; A.throat(o, t, d, 74 / s, (w === 'die' ? 38 : w === 'attack' ? 88 : 66) / s, [[260, 300, 6], [420, 380, 5], [900, 700, 5]], { v: .62, rough: .34, breath: .2, at: .09 }); let x = t + .05; for (let i = 0; i < 9; i++) { const f = (150 + 46 * Math.sin(i * .7)) / s; A.tone(o, x, .06, f, f * .84, 'sawtooth', .10, .004); x += R(.03, .06); } if (w !== 'wake') A.tone(o, t + .02, .18, 96, 44, 'sine', .8, .003); },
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
  inkleaves: [['~hiss', .4, 1400, 4600, .22, 3], ['~hiss', .45, 5200, 2300, .3, 4, .16], ['~hiss', .3, 3800, 6000, .2, 6, .34]],
};
export const hear = (G, what, x, z, v = 1) => G.audio?.phrase?.(SOUND[what], x - G.hero.x, z - G.hero.z, v);
