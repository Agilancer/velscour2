// Does a deed look the same on every screen? Each deed is played at 30, 60, 120 and 240 steps a second, and what he holds has to point the same way in all of them.
//   node tools/tests/rates.mjs gunner [lancer ...]      no name: everybody who is new from zero (src/anim/own/all.js)
// A pose at the very edge of what a wrist gives, or two recordings joined while an arm is far apart in them, may fall to one side at 60 and to the other at 120: then a test that counts in fine steps sees a good shot and the player
// sees the pistol beside the cheek (the Gunner's Rocket Launcher, 1 January 2027). The cure: fold the forearm less, or a key of its own on the way there.
import { pathToFileURL } from 'url'; import path from 'path'; const I = (p) => import(pathToFileURL(path.resolve(p)).href);
const { Group, Vector3: V } = await I('vendor/three/three.module.js'); const { hero, imp } = await I('tools/review/bare.mjs'); const { gestureOf, signGesture } = await imp('src/skills/gestures.js'), { CLASS_SKILLS } = await imp('src/data/skills.js');
const rates = [30, 60, 120, 240], who = process.argv.slice(2).filter((a) => !a.includes('=')); let bad = 0;
if (!who.length) who.push(...Object.keys((await imp('src/anim/own/all.js')).OWN));
for (const H of who) { const tr = {}, evs = {};
for (const hz of rates) { const b = await hero(H), R = b.rig; new Group().add(b.root); const L = Object.keys(R.clips).filter((n) => /^(swing|slam|push|throw|hurt|stow|fetch|roll)/.test(n)); for (const w of ['signature', 'great']) { const g = signGesture(H, w); if (g) { R.learn('sign ' + w, g); L.push('sign ' + w); } }
 for (const k of CLASS_SKILLS[H]) (gestureOf(H, k, null, R.clips.cast) || []).forEach((C, i) => { const n = k.name + (i ? ' ' + 'abcdef'[i] : ''); R.learn(n, C); L.push(n); });
 for (const w of L) { R.layers.length = 0; if (R.easy) R.change(false, 'now'); for (let i = 0; i < hz * .7; i++) b.update(1 / hz); R.play(w, { fade: .06 }); evs[w] = (R.clips[w].ev || []).filter((e) => /^(hit|cast|throw)$/.test(e[1])).map((e) => e[0]); const a = (tr[w] ??= {})[hz] = []; const s = hz / 30; for (let i = 1; i <= hz * 1.5; i++) { b.update(1 / hz); if (i % s) continue; b.root.updateMatrixWorld(true); a.push(['R', 'L'].map((h) => b.hands[h]?.visible ? new V(0, 1, 0).transformDirection(b.hands[h].matrixWorld) : null)); } } }
const ang = (a, b) => a && b ? Math.acos(Math.max(-1, Math.min(1, a.dot(b)))) * 57.3 : 0;
for (const w in tr) for (const hz of [30, 60, 120]) for (const h of [0, 1]) { let m = 0, at = 0, n = 0, t0 = 0; tr[w][240].forEach((p, i) => { const d = ang(p[h], tr[w][hz][i][h]); if (d > 25) { n++; t0 ||= (i + 1) / 30; } if (d > m) { m = d; at = (i + 1) / 30; } }); if (n > 2) { bad++; console.log(H.padEnd(17), w, hz + '/s', 'RL'[h], 'off by', m.toFixed(0), '@', at.toFixed(2), 'over 25 deg from', t0.toFixed(2), 'for', n, 'of 45 pictures; shots', evs[w].slice(0, 4).join(',')); } }
console.log(H.padEnd(17), Object.keys(tr).length, 'deeds'); }
console.log(bad ? `FAILED: ${bad} times a deed looks different at another rate` : 'every deed is the same on every screen'); process.exit(bad ? 1 : 0);
