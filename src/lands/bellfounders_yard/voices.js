// What one hears in the Bellfounder's Yard. A voice here has a room round it, and the room is made of bronze (audio/voices.js tells what the words mean).
const LEN = { wake: .8, attack: .42, die: 1.3, roar: 1.6, wail: 1.2 };
export const voices = ({ D = LEN, R }) => ({
  /** He has it in the throat as well. */
  bellfslag: (A, c, o, t, w, s) => { const d = D[w] || .8; A.throat(o, t, d, (w === 'attack' ? 118 : 88) / s, (w === 'die' ? 44 : 70) / s, [[430, 360, 6], [980, 820, 7], [2300, 2000, 8]], { v: .44, rough: .62, breath: 1.4, at: .03 }); for (let i = 0; i < 6; i++) A.hiss(o, t + R(0, d * .9), R(.03, .08), R(700, 1500), R(300, 600), 6, 'bandpass', R(.3, .8), .004); },
  /** A man at the bottom of a well, and the well says it after him. */
  bellfrung: (A, c, o, t, w, s) => { const d = (D[w] || .8) * 1.1; [0, .16, .33].forEach((q, i) => A.throat(o, t + q, d * (1 - i * .15), (w === 'attack' ? 150 : 112) / s, (w === 'die' ? 58 : 96) / s, [[360, 440, 9], [760, 700, 10], [2100, 1900, 9]], { v: .34 / (1 + i * 1.3), rough: .18, breath: .9, at: .05 })); [1, 2.02, 2.41, 3.0].forEach((k, i) => A.tone(o, t + .02, d * (1.5 - i * .25), 207 * k / s, 206 * k / s, 'sine', .055 / (1 + i * .6), .01)); },
});
