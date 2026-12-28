// What is heard on the roof and nowhere else (audio.js: A the audio, o where it goes, t when, s the pitch). Everything that is polite is quiet.
const R = (a, b) => a + (b - a) * Math.random();
export const sounds = () => ({
  // the flat of a hand on a door as high as a house, from the other side
  throne_knock: (A, c, o, t, s = 1) => { A.tone(o, t, .9, 58 * s, 29 * s, 'sine', 1.3, .003); A.tone(o, t, .28, 131 * s, 74 * s, 'triangle', .5, .002); A.hiss(o, t, .07, 420 * s, 150, 1.4, 'bandpass', 1.0, .001); A.hiss(o, t + .05, 1.5, 190 * s, 70, 1.2, 'lowpass', .5, .03); for (let i = 0; i < 4; i++) A.tone(o, t + .09 + i * R(.03, .06), .22, R(310, 520), R(260, 300), 'triangle', .09, .002); },
  throne_pour: (A, c, o, t, s = 1) => { for (let i = 0; i < 16; i++) { const f = R(320, 560) * s * (1 + i * .03); A.tone(o, t + .55 + i * R(.035, .05), .06, f, f * 1.5, 'sine', .22, .004); } A.hiss(o, t + .5, .7, 1500 * s, 2300, 3, 'bandpass', .16, .1); },
  throne_wine: (A, c, o, t, s = 1) => { A.hiss(o, t, .7, 480 * s, 2100, 1.3, 'bandpass', .7, .05); A.hiss(o, t + .25, 1.2, 1300, 260, .8, 'lowpass', .55, .12); for (let i = 0; i < 9; i++) A.tone(o, t + R(0, .8), .08, R(170, 420), R(90, 160), 'sine', .16); },
  throne_post: (A, c, o, t, s = 1) => { for (let i = 0; i < 7; i++) A.hiss(o, t + i * .035, .09, R(2600, 4400) * s, 1700, 2.2, 'bandpass', .5, .004); A.hiss(o, t + .2, .5, 1200, 3100, 1.6, 'bandpass', .22, .1); },
  throne_sheet: (A, c, o, t, s = 1) => { for (let i = 0; i < 3; i++) A.hiss(o, t + i * R(.05, .09), .08, R(2200, 3900) * s, 1500, 2.4, 'bandpass', .35, .005); },
  throne_grind: (A, c, o, t, s = 1) => { A.hiss(o, t, 1.1, 240 * s, 130, 1.3, 'bandpass', 1.1, .15); A.tone(o, t, 1.05, 52 * s, 38, 'sawtooth', .22, .12, [11, 5]); for (let i = 0; i < 9; i++) A.hiss(o, t + R(.1, 1), .05, R(500, 1300), 260, 2, 'bandpass', .4, .002); },
  throne_plate: (A, c, o, t, s = 1) => { for (const [f, v, d] of [[910, .30, .5], [1490, .22, .42], [2370, .14, .3], [3280, .08, .2]]) A.tone(o, t, d, f * s, f * s * .996, 'sine', v, .002); for (let i = 0; i < 9; i++) A.tone(o, t + .1 + i * .06 * (1 - i * .05), .05, 1100 * s, 1080 * s, 'triangle', .12, .001); },
  throne_smash: (A, c, o, t, s = 1) => { A.hiss(o, t, .05, 5200 * s, 2100, 1, 'bandpass', 1.0, .001); for (let i = 0; i < 14; i++) { const x = t + i * R(.012, .05), f = R(1300, 3900) * s; A.tone(o, x, .09, f, f * .97, 'sine', .20 / (1 + i * .14), .001); A.hiss(o, x, .02, f * 1.6, f, 5, 'bandpass', .22 / (1 + i * .15), .001); } },
  throne_fork: (A, c, o, t, s = 1) => { A.hiss(o, t, .05, 900 * s, 260, 1.2, 'bandpass', 1.1, .001); A.tone(o, t, .16, 96 * s, 46, 'sine', .9, .002); for (const [f, v, d] of [[523, .30, 1.5], [1307, .18, 1.1], [2093, .10, .8]]) A.tone(o, t + .01, d, f * s, f * s * .999, 'sine', v, .002); },
  throne_key: (A, c, o, t, s = 1) => { for (const [x, f] of [[0, 1], [.34, .8], [.62, 1.1]]) { A.hiss(o, t + x, .04, 1900 * f, 700, 2.4, 'bandpass', .9, .001); A.tone(o, t + x, .12, 240 * f * s, 150, 'triangle', .4, .001); } A.tone(o, t + .7, 2.2, 75 * s, 74, 'sine', .4, .3); },
  // somebody takes hold: the links run up, one after the other, and then it is tight, and it sings
  throne_haul: (A, c, o, t, s = 1) => { for (let i = 0; i < 11; i++) { const x = t + i * .055, f = R(560, 900) * s * (1 + i * .02); A.tone(o, x, .10, f, f * .97, 'triangle', .20, .001); A.hiss(o, x, .03, f * 4, f * 2, 3, 'bandpass', .34, .001); } const x = t + .66; A.hiss(o, x, .08, 1500, 400, 1.2, 'bandpass', 1, .001); A.tone(o, x, 2.4, 150 * s, 149 * s, 'sine', .42, .01, [5, 1.5]); A.tone(o, x, 1.7, 225 * s, 224 * s, 'sine', .20, .02, [6, 2]); },
  // a chain with nobody at the end of it that matters: humming before he comes along it
  throne_hum: (A, c, o, t, s = 1) => { for (const [k, v] of [[1, .30], [1.498, .16], [2.01, .10]]) A.tone(o, t, 1.6, 75 * k * s, 112 * k * s, 'sawtooth', v * .5, .5, [5, 3]); },
  throne_munch: (A, c, o, t, s = 1) => { for (let i = 0; i < 4; i++) { A.hiss(o, t + i * .32 + R(0, .05), .10, R(700, 1200) * s, 380, 2, 'bandpass', .22, .02); } },
  throne_lock: (A, c, o, t, s = 1) => { for (const [x, f, v] of [[0, 1, .7], [.22, .7, 1], [.55, .5, 1.2]]) { A.hiss(o, t + x, .06, 1100 * f, 300, 1.5, 'bandpass', v, .001); A.tone(o, t + x, .3, 130 * f * s, 60, 'triangle', v * .7, .001); } },
  // a chain that is thrown, and arrives
  throne_lash: (A, c, o, t, s = 1) => { A.hiss(o, t, .06, 2400 * s, 500, 1.1, 'bandpass', 1.1, .001); A.tone(o, t, .2, 118 * s, 60, 'triangle', .7, .001); for (let i = 0; i < 12; i++) { const f = R(420, 1150) * s; A.tone(o, t + .02 + i * R(.015, .04), .09, f, f * .95, 'triangle', .22 / (1 + i * .15), .001); } },
  // he calls everybody. It is a voice, but only just
  throne_shout: (A, c, o, t, s = 1) => { for (const [k, v] of [[1, .5], [1.51, .34], [2.02, .26], [3.05, .14]]) A.tone(o, t, 2.6, 88 * k * s, 52 * k * s, 'sawtooth', v * .6, .05, [7, 9]); A.hiss(o, t, 2.2, 900 * s, 160, .9, 'bandpass', .9, .06); A.tone(o, t, 1.4, 46, 28, 'sine', 1.2, .01); },
  // it grows: knuckles, one after another, up out of the floor
  throne_bone: (A, c, o, t, s = 1) => { for (let i = 0; i < 13; i++) { const x = t + i * R(.035, .06), f = R(260, 700) * s * (1 + i * .05); A.tone(o, x, .05, f * 1.6, f, 'square', .16, .001); A.hiss(o, x, .03, f * 5, f * 2, 3, 'bandpass', .5, .001); } A.hiss(o, t, .8, 300 * s, 120, 1.3, 'lowpass', .6, .1); },
});
