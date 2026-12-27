// What one hears in the Bellfounder's Yard. A voice here has a room round it, and the room is made of bronze (audio/voices.js tells what the words mean).
const LEN = { wake: .8, attack: .42, die: 1.3, roar: 1.6, wail: 1.2 };
export const voices = ({ D = LEN, R }) => ({
  /** He has it in the throat as well. */
  bellfslag: (A, c, o, t, w, s) => { const d = D[w] || .8; A.throat(o, t, d, (w === 'attack' ? 118 : 88) / s, (w === 'die' ? 44 : 70) / s, [[430, 360, 6], [980, 820, 7], [2300, 2000, 8]], { v: .44, rough: .62, breath: 1.4, at: .03 }); for (let i = 0; i < 6; i++) A.hiss(o, t + R(0, d * .9), R(.03, .08), R(700, 1500), R(300, 600), 6, 'bandpass', R(.3, .8), .004); },
  /** She has no voice left; it is the ropes one hears, and the breath with which she counts them. */
  bellfharp: (A, c, o, t, w, s) => { const d = D[w] || .8, L = w === 'attack' ? [0, 3, 6] : w === 'die' ? [10, 7, 6, 3, 1, 0] : [0, 6]; L.forEach((n, i) => { const f = 233 * 2 ** (n / 12) / s; A.tone(o, t + i * .07, d * .9, f, f * (w === 'die' ? .82 : .995), 'triangle', .14, .004); A.tone(o, t + i * .07, d * .3, f * 3.01, f * 3, 'sine', .05, .002); }); A.throat(o, t + .02, d * .7, 210 / s, (w === 'die' ? 96 : 188) / s, [[420, 520, 10], [1500, 1300, 11], [2900, 2800, 10]], { v: .10, rough: .1, breath: 2.6, at: .1 }); },
  /** He talks with all his blood in his head. */
  bellfclap: (A, c, o, t, w, s) => { const d = D[w] || .8, n = w === 'attack' ? 1 : 2; for (let i = 0; i < n; i++) A.throat(o, t + i * d * .4, d * .6, (w === 'attack' ? 176 : 142) / s, (w === 'die' ? 70 : 190) / s, [[300, 380, 8], [640, 820, 9], [2500, 2300, 9]], { v: .36, rough: .4, breath: 1.0, at: .03 }); [1, 2.4, 3.76].forEach((k, i) => A.tone(o, t + .04, d * (1.2 - i * .3), 330 * k / s, 328 * k / s, 'sine', .045 / (1 + i), .004)); },
  /** A man at the bottom of a well, and the well says it after him. */
  bellfrung: (A, c, o, t, w, s) => { const d = (D[w] || .8) * 1.1; [0, .16, .33].forEach((q, i) => A.throat(o, t + q, d * (1 - i * .15), (w === 'attack' ? 150 : 112) / s, (w === 'die' ? 58 : 96) / s, [[360, 440, 9], [760, 700, 10], [2100, 1900, 9]], { v: .34 / (1 + i * 1.3), rough: .18, breath: .9, at: .05 })); [1, 2.02, 2.41, 3.0].forEach((k, i) => A.tone(o, t + .02, d * (1.5 - i * .25), 207 * k / s, 206 * k / s, 'sine', .055 / (1 + i * .6), .01)); },
});
