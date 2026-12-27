// The voice of Velscour (src/ui/velscour.js asks for it). Nobody recorded it: a string as slack as a hawser and one an octave under it are pushed through a mouth the size of a doorway, and the mouth makes the vowels
// of the line that is being written, one syllable after another, each part of it as long as its letters take to come. What a mood is, is how the string moves. He is far above you: more of the stone room than of the man.
/** f: the pitch he speaks at (Hz) and the one he ends on, before the turn and in it; lilt: how far a syllable swings; rough: how much the throat tears; breath; v: how loud; beat: seconds a syllable may take. */
export const VOICE = {
  dread: { a: [66, 58], b: [58, 43], lilt: .03, rough: .02, breath: .22, v: .62, beat: [.17, .34], size: .74 },
  mock: { a: [92, 118], b: [128, 74], lilt: .13, rough: .01, breath: .12, v: .50, beat: [.12, .22], size: .84 },
  cheer: { a: [112, 150], b: [146, 112], lilt: .17, rough: .01, breath: .14, v: .50, beat: [.11, .20], size: .90 },
  rage: { a: [98, 122], b: [132, 84], lilt: .06, rough: .30, breath: .30, v: .78, beat: [.11, .19], size: .78 },
  unhinged: { a: [84, 140], b: [152, 66], lilt: .34, rough: .07, breath: .20, v: .52, beat: [.09, .24], size: .92 },
  sulk: { a: [82, 70], b: [72, 52], lilt: .05, rough: 0, breath: .34, v: .44, beat: [.17, .34], size: .80 },
};
/** The three shapes of a mouth for each vowel. */
const MOUTH = { a: [740, 1150, 2500], e: [540, 1800, 2500], i: [380, 2000, 2600], o: [520, 880, 2400], u: [420, 1050, 2250], ee: [290, 2250, 3000], oo: [320, 860, 2250], er: [480, 1300, 1700] };
const SAY = [[/ee|ea|ie|ey|[^aeiou]y$/, 'ee'], [/oo|ou|ew|ue/, 'oo'], [/er|ir|ur|ar|or/, 'er'], [/a/, 'a'], [/e/, 'e'], [/i|y/, 'i'], [/o/, 'o'], [/u/, 'u']];
/** A line as a mouth has it: for every syllable its vowel, what stands before it (a hiss, a stop, nothing) and whether a word ends there. */
export function syllables(line) {
  const L = []; for (const w of line.toLowerCase().replace(/[^a-z ]/g, '').split(' ').filter(Boolean)) { const s = w.length > 3 ? w.replace(/([^aeiouyl])e(d|s)?$/, '$1$2') : w, m = [...s.matchAll(/([^aeiouy]*)([aeiouy]+r?)/g)]; if (!m.length) L.push({ v: 'u', on: s[0], end: true }); m.forEach((q, i) => L.push({ v: SAY.find(([r]) => r.test(q[2] + (i === m.length - 1 ? '$' : '')) || r.test(q[2]))?.[1] || 'a', on: q[1], end: i === m.length - 1 })); } return L;
}
/** He says it. t0, t1: seconds from now to the first word and to the turn. Gives back a function that shuts his mouth. */
export function speak(A, mood, a, b, t0, t1) {
  const c = A.ac; if (!c || c.state !== 'running') return null; const V = VOICE[mood], now = c.currentTime + .02, R = (x, y) => x + (y - x) * Math.random(), all = A.out(1, 0, 0, 1.1), g = c.createGain(), lips = c.createGain(), src = c.createGain(), o = c.createOscillator(), o2 = c.createOscillator(), air = c.createBufferSource(), airV = c.createGain(), F = [0, 1, 2].map((i) => { const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = [5, 9, 9][i]; const k = c.createGain(); k.gain.value = [1, .62, .26][i]; src.connect(f); f.connect(k); k.connect(lips); return f; });
  o.type = 'sawtooth'; o2.type = 'square'; const o2v = c.createGain(); o2v.gain.value = .55; o.connect(src); o2.connect(o2v); o2v.connect(src); air.buffer = A.noise; air.loop = true; airV.gain.value = 0; air.connect(airV); airV.connect(src); lips.gain.value = 0; g.gain.value = V.v; lips.connect(g); g.connect(all); const off = [o, o2, air];
  if (V.rough) { const l = c.createOscillator(), k = c.createGain(); l.type = 'sawtooth'; l.frequency.value = R(27, 38); k.gain.value = 90 * V.rough; l.connect(k); k.connect(o.frequency); k.connect(o2.frequency); off.push(l); }
  const pitch = (f, t) => { o.frequency.linearRampToValueAtTime(f, t); o2.frequency.linearRampToValueAtTime(f * .5, t); }; o.frequency.setValueAtTime(V.a[0], now); o2.frequency.setValueAtTime(V.a[0] / 2, now); let end = now;
  for (const [text, t, room, f] of [[a, t0, t1 - t0 - .12, V.a], [b, t1, 9, V.b]]) {
    const S = syllables(text); if (!S.length) continue; const beat = Math.max(V.beat[0], Math.min(V.beat[1], room / S.length)); let at = Math.max(end, now + t);
    S.forEach((s, i) => {
      const u = i / Math.max(1, S.length - 1), last = i === S.length - 1, d = beat * (last ? 1.55 : s.end ? 1.12 : .92) * (mood === 'unhinged' ? R(.7, 1.35) : 1), M = MOUTH[s.v], p = (f[0] + (f[1] - f[0]) * u) * (1 + V.lilt * (mood === 'unhinged' ? R(-1, 1) : i % 2 ? -.5 : .8)), hard = /[tkpdbgcq]/.test(s.on), hiss = /[sfzxh]|c$/.test(s.on), on = at + (hiss ? .035 : hard ? .02 : 0);
      if (hiss) A.hiss(g, at, .075, 3600 * V.size, 2500 * V.size, 1.4, 'bandpass', .16 + V.breath * .3, .02); else if (hard) A.hiss(g, at, .025, 1700, 700, 1, 'bandpass', .22, .002);
      pitch(p, on + d * .3); pitch(p * (last ? .82 : .97), on + d); F.forEach((k, j) => { k.frequency.setTargetAtTime(M[j] * V.size, on, .022); }); airV.gain.setTargetAtTime(V.breath * (last ? 1.5 : 1), on, .03); lips.gain.setTargetAtTime(mood === 'rage' ? R(.8, 1) : R(.62, .9), on, .016); lips.gain.setTargetAtTime(s.end ? .02 : .20, on + d * .74, s.end ? .03 : .024); at = on + d;
    }); lips.gain.setTargetAtTime(0, at, .05); end = at + .1;
  }
  for (const n of off) { n.start(now); n.stop(end + .5); } return () => { const t = c.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .06); for (const n of off) try { n.stop(t + .4); } catch { /* it has stopped */ } };
}
/** The crown falls, three times the nails pull (at: when), iron in wet leather, the last time something tears; then the plate drops into its place. */
export function open(A, at = [.30, .50, .72], plate = .86) { const c = A.ac; if (!c || c.state !== 'running') return; const t = c.currentTime + .02, o = A.out(.5, 0, 0, .7); A.tone(o, t + .16, .42, 74, 30, 'sine', 1.1, .004); A.hiss(o, t + .16, .09, 1300, 260, .9, 'bandpass', .8, .002); at.forEach((d, i) => { A.tone(o, t + d, .11, 1180 + i * 170, 940 + i * 140, 'triangle', .10, .002); A.hiss(o, t + d, .12, 620, 1500 + i * 300, 3.4, 'bandpass', .75, .02); A.tone(o, t + d + .01, .09, 130 - i * 8, 78, 'sine', .5, .004); }); A.hiss(o, t + at[2] + .02, .20, 2400, 500, 1.6, 'bandpass', .8, .006); A.tone(o, t + plate, .16, 620, 560, 'triangle', .34, .002); A.tone(o, t + plate, .10, 1530, 1490, 'triangle', .12, .002); A.hiss(o, t + plate, .05, 2600, 900, 1.2, 'bandpass', .4, .002); }
/** The lids slam shut, the crown is torn away, and what was written runs off. */
export function shut(A) { const c = A.ac; if (!c || c.state !== 'running') return; const t = c.currentTime, o = A.out(.36, 0, 0, .6); A.hiss(o, t + .05, .10, 1500, 420, 2.6, 'bandpass', .9, .01); A.tone(o, t + .13, .16, 96, 44, 'sine', .9, .004); A.hiss(o, t + .25, .22, 500, 2200, 1.8, 'bandpass', .55, .05); for (let i = 0; i < 5; i++) { const x = t + .22 + i * .085 + Math.random() * .05, f = 420 + Math.random() * 520; A.tone(o, x, .06, f, f * 1.7, 'sine', .16 / (1 + i * .3), .003); } }
