// His work, worked out on his own body: where a tool has to be at each moment, the arm bent until the hand brings it there, his back into it. And the few things he does that are not work, carried over from the sister game's book of clips.
//
//   node tools/borrow/smithclips.mjs <the sister game's folder>            writes assets/smith/clips.bin (src/anim/smithrig.js plays it)
//   node tools/borrow/smithclips.mjs <the sister game's folder> --check    only says how near every tool comes to what it is for
//
// The folder is only read: his body (smith.glb), her clips and the code that carries them from her bones to his. How large everything is and how he holds it is src/data/smithy.js, which the game reads, too: change a measure there, run this again (and smithy.py, which builds the things).
//   hammer        a blow and the lift for the next; the face is on the iron at blowAt        hammer_hold   between two heats, the iron held up to look at
//   hammer_take   out to the handle where it lies on the anvil, and up; backwards he lays it down        anvil_set   the iron laid on the face; backwards, off it
//   tongs_take    his left hand to the tongs across the hearth's edge        tongs_carry   how he holds them between one thing and the next: laid over his walk        bellows   a pull and the let-up, the iron turned in the coals
//   fire_draw     the iron out of the fire; backwards, in        quench   into the tub, stirred, out        file_take, blade_take, rag_take   his right hand to each        file, grind, polish   what he does with them
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { over, ELBOW, FOREARM } from '../../src/anim/human.js';
import { BENCH, BLADE, FILE, FIRE, FORGE, HAMMER, RACK, RAG_BELT, REST, CLIPS, TONGS, TUB, WHEEL, toolQuat as hammerQuat, pullGrip, pumpAt } from '../../src/data/smithy.js';
const BM = process.argv[2]; if (!BM) { console.log('node tools/borrow/smithclips.mjs <folder> [--check]'); process.exit(1); }
const from = (f) => import(pathToFileURL(resolve(BM, f)).href), { parseGLB } = await from('src/core/glb.js'), { quatFromMat3 } = await from('src/core/math.js'), { FolkClips, FolkRig, FolkPose } = await from('src/folk/rig.js'), { gripOf } = await from('src/folk/smithy.js');
const FPS = 30, bytes = (f) => { const b = readFileSync(resolve(BM, 'assets/game/folk', f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
const clips = new FolkClips(JSON.parse(readFileSync(resolve(BM, 'assets/game/folk/clips.json'), 'utf8')), bytes('clips.bin')), rig = new FolkRig(parseGLB(bytes('smith.glb')), clips, { armOut: .06 }), pose = new FolkPose(rig);
const HAMMER_REST = REST.hammer[1], REST_AT = REST, SMITH_CLIPS = CLIPS;

// ---- a little vector and quaternion arithmetic ([x, y, z] and [x, y, z, w]) ----
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (v) => mul(v, 1 / (Math.hypot(...v) || 1));
const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
const qmul = (a, b) => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const conj = (q) => [-q[0], -q[1], -q[2], q[3]];
const qunit = (q) => { const l = 1 / (Math.hypot(...q) || 1); return q.map((x) => x * l); };
const rot = (q, v) => {
  const t = mul(cross(q, v), 2);
  return add(add(v, mul(t, q[3])), cross(q, t));
};
const axisAngle = (a, deg) => { const r = deg * Math.PI / 360, s = Math.sin(r); return [a[0] * s, a[1] * s, a[2] * s, Math.cos(r)]; };
const nlerp = (a, b, t) => { const s = dot(a, b) + a[3] * b[3] < 0 ? -1 : 1; return qunit(a.map((x, i) => x * (1 - t) + b[i] * s * t)); };
const frame = (x, y) => { const z = cross(x, y); return quatFromMat3([...x, ...y, ...z]); };
const at4 = (a, j) => [a[j * 4], a[j * 4 + 1], a[j * 4 + 2], a[j * 4 + 3]];
const at3 = (a, j) => [a[j * 3], a[j * 3 + 1], a[j * 3 + 2]];
const smooth = (x) => x * x * (3 - 2 * x);

// ---- her skeleton, and a pose as each bone's turn from its rest in the world (the thing every body shares) ----
const N = clips.count;
const her = (n) => clips.index.get(`mixamorig:${n}`);
const below = (root) => { const out = []; for (let j = 0; j < N; j++) for (let k = j; k >= 0; k = clips.parent[k]) if (k === root) { out.push(j); break; } return out; };
const restQ = (j) => at4(clips.rest.q, j);

// A clip of hers at time t: every bone's turn from rest, and her hips.
function turnsOf(name, t) {
  const local = new Float32Array(clips.restR), hips = [0, 0, 0];
  clips.sample(clips.clips[name], t, local, hips);
  const world = [], D = [];
  for (let j = 0; j < N; j++) {
    const p = clips.parent[j];
    world[j] = p < 0 ? at4(local, j) : qmul(world[p], at4(local, j));
    D[j] = qmul(world[j], conj(restQ(j)));
  }
  return { D, hips };
}

// Back to her bones' own turns, as a clip stores them.
function localsOf(D) {
  const out = new Float32Array(N * 4);
  for (let j = 0; j < N; j++) {
    const p = clips.parent[j], w = qmul(D[j], restQ(j));
    out.set(qunit(p < 0 ? w : qmul(conj(qmul(D[p], restQ(p))), w)), j * 4);
  }
  return out;
}

// ---- his two arms, in his own rig: the joints, how long the bones are, which way they lie and bend at rest, how the hand holds ----
const sj = (n) => rig.index.get(`mixamorig:${n}`);
const rp = (j) => at3(rig.rest.t, j);
const ARMS = [0, 1].map((side) => {
  const name = side ? 'Right' : 'Left', grip = gripOf(rig, side);
  const S = { arm: sj(`${name}Arm`), fore: rig.fore[side], hand: rig.hands[side] };
  // (An elbow bends the forearm forwards from where every body's bound, arms out.)
  const restFrame = (a, b) => { const d = unit(sub(rp(b), rp(a))); return frame(d, unit(cross(d, [0, 0, 1]))); };
  const HAND = her(`${name}Hand`);
  return {
    side, grip, S, L1: Math.hypot(...sub(rp(S.fore), rp(S.arm))), L2: Math.hypot(...sub(rp(S.hand), rp(S.fore))),
    REST_UPPER: restFrame(S.arm, S.fore), REST_FORE: restFrame(S.fore, S.hand), REST_TOOL: hammerQuat(grip.k, grip.f),
    POLE: [side ? -0.55 : 0.55, -0.7, -0.45],     // the elbow: down, out, and behind
    // Fingers shut round a handle: each joint turned about the knuckle line, towards the palm.
    CURL: dot(cross(grip.k, grip.f), grip.palm) > 0 ? grip.k : mul(grip.k, -1),
    FINGERS: ['Index', 'Middle', 'Ring', 'Pinky'].map((f) => [1, 2, 3, 4].map((i) => her(`${name}Hand${f}${i}`))),
    DIR: unit(sub(rp(sj(`${name}HandMiddle1`)), rp(S.hand))), LIE: unit(sub(rp(S.hand), rp(S.fore))),
    HAND, ARM: her(`${name}Arm`), FORE: her(`${name}ForeArm`), HAND_SUB: below(HAND),
  };
});
const [LEFT, RIGHT] = ARMS;
if (process.argv.includes('--check')) console.log(`his arms: ${ARMS.map((A) => `${(A.L1 + A.L2).toFixed(3)} m from ${rp(A.S.arm).map((x) => x.toFixed(2)).join(' ')}`).join('; ')}; hips at ${rp(rig.hips).map((x) => x.toFixed(2)).join(' ')}`);

// The smith in that pose, standing at a station's origin: where each hand's tool is, and his shoulders.
function stand(D, hips) {
  pose.sa.set(localsOf(D));
  pose.ha.set(hips);
  pose.fk(0, 0, 0, 0);
  return ARMS.map((A) => { const wq = at4(pose.wq, A.S.hand); return { q: qmul(wq, A.grip.q), g: add(at3(pose.wt, A.S.hand), rot(wq, A.grip.t)), shoulder: at3(pose.wt, A.S.arm), wq }; });
}

// An arm put where its tool has to be. D0: the pose so far (the back already leant); want: { g, q } of the tool's grip; arm:
// how much of this over the pose's own arm (0-1); fist: how far the fingers are shut (0-1); pole: where the elbow's drawn to.
function reachArm(D0, D, hips, A, want) {
  const arm = want.arm ?? 1, fist = want.fist ?? 1, pole = want.pole || A.POLE;
  let target = want.g;
  for (let pass = 0; pass < 6; pass++) {
    const sh = stand(D0, hips)[A.side].shoulder;
    const dHand = qmul(want.q, conj(A.REST_TOOL));
    const wrist = sub(target, rot(dHand, A.grip.at));
    let sw = sub(wrist, sh), d = Math.hypot(...sw);
    const dn = unit(sw);
    d = Math.min(A.L1 + A.L2 - 0.004, Math.max(Math.abs(A.L1 - A.L2) + 0.004, d));
    const a = (A.L1 * A.L1 - A.L2 * A.L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, A.L1 * A.L1 - a * a));
    const u = unit(sub(pole, mul(dn, dot(pole, dn))));
    const elbow = add(sh, add(mul(dn, a), mul(u, h))), to = add(sh, mul(dn, d));
    const n = unit(cross(dn, mul(u, -1)));
    const upper = unit(sub(elbow, sh)), fore = unit(sub(to, elbow));
    const set = (j, q) => { D[j] = arm >= 1 ? q : nlerp(D0[j], q, arm); };
    set(A.ARM, qmul(frame(upper, unit(cross(cross(upper, n), upper))), conj(A.REST_UPPER)));
    set(A.FORE, qmul(frame(fore, unit(cross(cross(fore, n), fore))), conj(A.REST_FORE)));
    // The hand, and all its fingers carried with it as they were.
    const carry = qmul(dHand, conj(D0[A.HAND]));
    for (const j of A.HAND_SUB) set(j, qmul(carry, D0[j]));
    curl(D, fist, A);
    if (arm < 1) break;
    // (Judged with the other arm as it'll be: both are in D.)
    const got = stand(D, hips)[A.side];
    target = add(target, sub(want.g, got.g));
  }
}
// ---- what his joints can bear (30 December 2026: "don't move outside the bounds of the human body") ----
// The tool stays where it is. What is free is where the elbow goes round the line from shoulder to hand (`swing`, degrees from the pole he was given), and, for a thing that is round in the fist (want.turns), how far the fist sits round its handle (`roll`).
const WRIST = 62;
const angles = (D, hips, A) => {
  const S = stand(D, hips)[A.side], fk = at3(pose.wt, A.S.fore), hd = at3(pose.wt, A.S.hand), up = unit(sub(fk, S.shoulder)), fo = unit(sub(hd, fk)), chest = conj(D[her('Spine2')]), seen = (v) => { const x = rot(chest, v); return [A.side ? -x[0] : x[0], x[1], x[2]]; };
  const o = over(seen(up), seen(fo)), rel = qmul(conj(D[A.FORE]), D[A.HAND]), tw = Math.abs(((2 * Math.atan2(dot(rel, A.LIE), rel[3]) * 180 / Math.PI + 540) % 360) - 180), at = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot(a, b)))) * 180 / Math.PI;
  return { wrist: at(rot(D[A.HAND], A.DIR), fo), twist: tw, elbow: at(up, fo), shoulder: o[0] + o[1] + o[2] + Math.abs(o[3]) };
};
const strain = (a) => Math.max(0, a.wrist - WRIST) * 1.5 + a.wrist * .12 + Math.max(0, a.twist - FOREARM + 15) + a.twist * .05 + a.shoulder * 1.5 + Math.max(0, a.elbow - ELBOW + 4) * 3;
function eased(w, A, D0, hips, [swing, roll]) {
  if (!w || (!swing && !roll)) return w; const sh = stand(D0, hips)[A.side].shoulder, n = unit(sub(w.g, sh)), pole = w.pole || A.POLE;
  return { ...w, pole: rot(axisAngle(n, swing), pole), q: roll ? qmul(w.q, axisAngle([0, 1, 0], roll)) : w.q };
}
function kindest(D0, hips, A, w, was) {
  const cost = (x) => { const D = D0.slice(); reachArm(D0, D, hips, A, eased(w, A, D0, hips, x)); return strain(angles(D, hips, A)) + Math.abs(x[0]) * .06 + Math.abs(x[1]) * .05 + (was ? (Math.abs(x[0] - was[0]) + Math.abs(x[1] - was[1])) * .12 : 0); };
  let best = [0, 0], c = cost(best); const T = w.turns || 0, step = (s, sp, r, rp) => { const m = best; for (let i = -s; i <= s; i++) for (let j = -r; j <= r; j++) { const x = [Math.max(-120, Math.min(120, m[0] + i * sp)), Math.max(-T, Math.min(T, m[1] + j * rp))], k = cost(x); if (k < c - 1e-6) { c = k; best = x; } } };
  step(5, 24, T ? 4 : 0, T / 4); step(2, 9, T ? 2 : 0, 9); step(2, 3, T ? 2 : 0, 3); return best;
}
function reach(D0, hips, wants) {
  const D = D0.slice();
  ARMS.forEach((A) => { const w = wants[A.side]; if (w) reachArm(D0, D, hips, A, w); });
  return D;
}

function curl(D, fist, A = RIGHT) {
  if (fist <= 0) return;
  const hand = D[A.HAND];
  for (const f of A.FINGERS) {
    [62, 150, 212, 212].forEach((deg, i) => { D[f[i]] = nlerp(D[f[i]], qmul(hand, axisAngle(A.CURL, deg)), fist); });
  }
}

// His back: bent forward by lean and turned by twist (degrees; a twist to his left is +), shared out up the spine, his head
// brought part of the way back up to look at the work, and turned by look (degrees, + to his left).
function bend(D, lean, twist, look = 0) {
  // (Most of the lean low down, where a man bends over his work; the turn evenly.)
  [['Spine', 0.6], ['Spine1', 0.2], ['Spine2', 0.2]].forEach(([s, share]) => {
    const part = qmul(axisAngle([1, 0, 0], lean * share), axisAngle([0, 1, 0], twist / 3));
    for (const j of below(her(s))) D[j] = qmul(part, D[j]);
  });
  const up = qmul(axisAngle([0, 1, 0], look), axisAngle([1, 0, 0], -lean * 0.4));
  for (const j of below(her('Neck'))) D[j] = qmul(up, D[j]);
  return D;
}

// ---- how a tool's held ----
// A handle along h, the hand's fingers lying towards c (made square to h). For either hand, grasp(h) has the fingers over
// the top of a handle that points away from him, the thumb's side leading: the palm to the middle.
const SIDEWAYS = [-1, 0, 0];
const hold = (h, c) => hammerQuat(unit(h), c);
const grasp = (h) => hold(h, cross(unit(h), SIDEWAYS));
const swing = grasp;      // (the hammer's face leading, down the arc of a blow)
const tk = (g, q, o = {}) => ({ g, q, arm: 1, fist: 1, ...o });
// A tool's grip when a point up its length (y) has to be at p, the tool turned q.
const gripAt = (p, q, y, off = [0, 0, 0]) => sub(p, rot(q, [off[0], y, off[2]]));

// ---- a path through keys ----
// keys: [t, key, ease, { R: via, L: via }]. A key: { lean, twist, look, R: { g, q, arm, fist }, L: the same }.
function mixHand(a, b, s, via) {
  if (!a && !b) return null;
  // (A hand with nothing asked of it at one end: it's let go into the pose's own arm there.)
  const A = a || { ...b, arm: 0, fist: 0 }, B = b || { ...a, arm: 0, fist: 0 };
  const g = via ? add(add(mul(A.g, (1 - s) * (1 - s)), mul(via, 2 * s * (1 - s))), mul(B.g, s * s)) : mix(A.g, B.g, s);
  const n = (k, d) => (A[k] ?? d) + ((B[k] ?? d) - (A[k] ?? d)) * s;
  return { g, turns: A.turns || B.turns ? Math.max(A.turns || 0, B.turns || 0) : 0, q: nlerp(A.q, B.q, s), arm: n('arm', 1), fist: n('fist', 1), pole: A.pole || B.pole ? mix(A.pole || B.pole, B.pole || A.pole, s) : undefined };
}
function along(keys, t) {
  let i = 1;
  while (i < keys.length - 1 && t > keys[i][0]) i++;
  const [t0, a] = keys[i - 1], [t1, b, ease = smooth, via = {}] = keys[i];
  const s = ease(Math.min(1, Math.max(0, (t - t0) / (t1 - t0 || 1))));
  const out = { R: mixHand(a.R, b.R, s, via.R), L: mixHand(a.L, b.L, s, via.L) };
  for (const k of ['lean', 'twist', 'look']) out[k] = (a[k] ?? 0) + ((b[k] ?? 0) - (a[k] ?? 0)) * s;
  return out;
}

const made = {};
const report = [];

// One clip: frames of her bones' turns and her hips. at(t): { base: { D, hips }, lean, twist, look, R, L }.
function make(name, dur, loop, at) {
  const frames = Math.round(dur * FPS) + 1, rots = [], hips = [];
  let worst = 0, where = '';
  // how each arm is kindest to itself, picture by picture, and then evenly from one to the next
  const poses = Array.from({ length: frames }, (_, f) => { const k = at(loop && f === frames - 1 ? 0 : f / FPS); return { k, B: bend(k.base.D.slice(), k.lean || 0, k.twist || 0, k.look || 0) }; });
  // and an arm that goes up takes its shoulder blade along, or the joint is out of its socket
  poses.forEach(({ k, B }) => { for (const A of ARMS) { const w = [k.L, k.R][A.side]; if (!w || (w.arm ?? 1) < .02) continue; const c = her(`${A.side ? 'Right' : 'Left'}Shoulder`), D = B.slice(); reachArm(B, D, k.base.hips, A, w); stand(D, k.base.hips); const S = at3(pose.wt, A.S.arm), u = rot(conj(D[her('Spine2')]), unit(sub(at3(pose.wt, A.S.fore), S))), lift = Math.acos(Math.max(-1, Math.min(1, -u[1]))) * 180 / Math.PI, by = Math.max(0, Math.min(1, (lift - 62) / 30)) * 15 + Math.max(0, lift - 92) * .15; if (by < .1) continue; const q = axisAngle(rot(B[her('Spine2')], [0, 0, A.side ? -1 : 1]), by * (w.arm ?? 1)); for (const j of below(c)) B[j] = qmul(q, B[j]); } });
  const kind = ARMS.map((A) => { let was = null; const L = poses.map(({ k, B }) => { const w = [k.L, k.R][A.side]; return w && (w.arm ?? 1) > .02 ? (was = kindest(B, k.base.hips, A, w, was)) : null; }), full = L.map((x, i) => x || L.slice(i).find(Boolean) || L.slice(0, i).reverse().find(Boolean) || [0, 0]), W = 5, n = frames - (loop ? 1 : 0); return full.map((_, i) => [0, 1].map((c) => { let s = 0, m = 0; for (let d = -W; d <= W; d++) { const j = loop ? ((i + d) % n + n) % n : Math.max(0, Math.min(frames - 1, i + d)), g = 1 + Math.cos(d / (W + 1) * Math.PI); s += full[j][c] * g; m += g; } return s / m; })); });
  const far = [0, 0, 0, 0];
  for (let f = 0; f < frames; f++) {
    const t = f / FPS, k = at(loop && f === frames - 1 ? 0 : t);
    const B = poses[f].B, D = reach(B, k.base.hips, [k.L, k.R].map((w, i) => eased(w, ARMS[i], B, k.base.hips, kind[i][f])));
    if (k.after) k.after(D);
    rots.push(localsOf(D)); hips.push(k.base.hips);
    for (const A of ARMS) if ([k.L, k.R][A.side]) { const a = angles(D, k.base.hips, A); far[A.side] = Math.max(far[A.side], a.wrist); far[2 + A.side] = Math.max(far[2 + A.side], a.shoulder); }
    const got = stand(D, k.base.hips);
    for (const A of ARMS) {
      const w = [k.L, k.R][A.side];
      if (!w || (w.arm ?? 1) < 1) continue;
      const off = Math.hypot(...sub(got[A.side].g, w.g));
      if (off > worst) { worst = off; where = `${A.side ? 'right' : 'left'} hand at ${t.toFixed(2)} s, wanted at ${w.g.map((x) => x.toFixed(2)).join(' ')}, its shoulder at ${got[A.side].shoulder.map((x) => x.toFixed(2)).join(' ')}`; }
    }
  }
  made[name] = { frames, dur: (frames - 1) / FPS, loop, rots, hips };
  report.push(`${name}: ${frames} frames, ${made[name].dur.toFixed(2)} s; the tools within ${(worst * 1000).toFixed(1)} mm of where they're meant to be; wrists at most ${far[0].toFixed(0)} and ${far[1].toFixed(0)}, shoulders ${far[2].toFixed(0)} and ${far[3].toFixed(0)} beyond; elbow and fist gone round ${ARMS.map((A) => [0, 1].map((c) => { const v = kind[A.side].map((x) => x[c]); return Math.min(...v).toFixed(0) + '..' + Math.max(...v).toFixed(0); }).join(' ')).join(' | ')}${worst > 0.004 ? ` (${where})` : ''}`);
}

const ease2 = (x) => x * x;
const out3 = (x) => 1 - (1 - x) ** 3;
const lin = (x) => x;
const idle0 = turnsOf('idle_ual', 0);
const C = SMITH_CLIPS;
const still = (keys) => (t) => ({ ...along(keys, t), base: idle0 });
// Where a hand's tool is when the arm's just hanging in his standing pose: to start a reach from, and to end one at.
const SIDE = stand(idle0.D, idle0.hips).map((s) => ({ g: s.g, q: s.q, arm: 0, fist: 0 }));
const fistAtSide = (side) => ({ ...SIDE[side], fist: 1 });

// ---- the tongs, in his left hand ----
// Between one thing and the next: low at his side and a little forward, the iron out ahead of him and clear of his legs.
const CARRY = tk([0.34, 0.97, 0.2], grasp([-0.16, -0.1, 1]));
// On the anvil: the iron's end laid across the face where the blows fall, the tongs coming to it from his left.
const ON_ANVIL = (() => {
  const q = hold([-0.8, -0.22, 0.42], [0.1, -1, 0.3]);
  return tk(gripAt([FORGE.strike[0] + 0.035, FORGE.face + TONGS.bar, FORGE.strike[2]], q, TONGS.tip - 0.05), q, { pole: [0.75, -0.5, -0.45] });
})();
// In the fire: as they lie across the hearth's edge, the iron's end in the coals; and drawn back out of them.
const TONGS_REST = REST_AT.tongs[1];
const IN_FIRE = tk(add(TONGS_REST.t, [0, 0.012, 0]), TONGS_REST.q);

// ---- at the anvil ----
{
  const H_BLOW = unit([0.1, -0.1, 1]), Q_BLOW = swing(H_BLOW);
  // (The grip when the face is on the iron: back along the handle from the head, the head's half height above the face.)
  const G_BLOW = sub(add(FORGE.strike, [0, TONGS.bar * 2, 0]), add(rot(Q_BLOW, [0, HAMMER.head, 0]), rot(Q_BLOW, [0, 0, HAMMER.face])));
  const HOVER = { lean: 18, twist: 0, R: tk(add(G_BLOW, [0, 0.13, -0.02]), swing([0.1, 0.1, 1])), L: ON_ANVIL };
  const TOP = { lean: 9, twist: -14, R: tk([-0.37, 1.5, 0.08], swing([-0.08, 0.8, -0.6])), L: ON_ANVIL };
  // (The iron gives under the blow, and comes back up.)
  const dip = { ...ON_ANVIL, g: add(ON_ANVIL.g, [0, -0.006, 0]) };
  const BLOW = { lean: 27, twist: 6, R: tk(G_BLOW, Q_BLOW), L: dip };
  const BOUNCE = { lean: 25, twist: 4, R: tk(add(G_BLOW, [0, 0.07, -0.01]), swing([0.1, -0.02, 1])), L: ON_ANVIL };
  // The blows. (A little over a second each: the lift, a breath at the top, down hard, the bounce off the face.)
  make(C.blow, 1.1, true, still([
    [0, HOVER], [0.42, TOP, smooth, { R: [-0.2, 1.3, 0.46] }], [0.47, { ...TOP, R: { ...TOP.R, g: add(TOP.R.g, [0, 0.012, -0.012]) } }],
    [C.blowAt, BLOW, ease2, { R: [-0.2, 1.46, 0.5] }], [0.72, BOUNCE, out3], [1.1, HOVER],
  ]));

  // With the hammer at his side: his own standing about, the hand shut on the handle and let down at the wrist so the head
  // hangs; and the iron brought up in the tongs to look at its colour.
  {
    const c = clips.clips.idle_ual, q = hold([-0.5, 0.3, 0.8], [0.2, -1, 0.3]);
    const LOOK = tk([0.33, 1.08, 0.2], q, { pole: [0.7, -0.6, -0.3] });
    make(C.hold, c.dur, true, (t) => {
      const base = turnsOf('idle_ual', t);
      return { base, lean: 3, look: 8, L: { ...LOOK, g: add(LOOK.g, [0, 0.012 * Math.sin(t / c.dur * Math.PI * 2), 0]) }, after(D) {
        const palm = rot(D[RIGHT.HAND], RIGHT.grip.palm);
        const drop = [35, -35].map((deg) => axisAngle(palm, deg)).sort((a, b) => rot(qmul(a, D[RIGHT.HAND]), RIGHT.grip.k)[1] - rot(qmul(b, D[RIGHT.HAND]), RIGHT.grip.k)[1])[0];
        for (const j of RIGHT.HAND_SUB) D[j] = qmul(drop, D[j]);
        curl(D, 1, RIGHT);
      } };
    });
  }

  // Taking the hammer up off the anvil, the iron lying on the face.
  {
    const LAID = { lean: 26, twist: 5, R: tk(HAMMER_REST.t, HAMMER_REST.q, { fist: 0.15 }), L: ON_ANVIL };
    const START = { lean: 14, twist: 0, R: SIDE[1], L: ON_ANVIL };
    const part = along([[0, START], [1, LAID, smooth, { R: [-0.3, 1.08, 0.2] }]], 0.62);
    make(C.take, 1.1, false, still([
      [0, START], [0.3, { ...part, R: { ...part.R, arm: 1, fist: 0 } }, smooth],
      [C.takeAt - 0.04, LAID, out3], [C.takeAt + 0.06, { ...LAID, R: { ...LAID.R, fist: 1 } }], [1.1, HOVER, smooth, { R: add(HOVER.R.g, [0.02, 0.1, -0.08]) }],
    ]));
  }

  // The iron laid on the anvil, from where he carries it.
  make(C.set, 0.9, false, still([
    [0, { lean: 0, L: CARRY, R: fistAtSide(1) }], [0.62, { lean: 12, L: { ...ON_ANVIL, g: add(ON_ANVIL.g, [0.02, 0.07, -0.03]) }, R: SIDE[1] }, smooth, { L: [0.5, 1.12, 0.3] }],
    [0.9, { lean: 14, L: ON_ANVIL, R: SIDE[1] }, out3],
  ]));
}

// How he carries the tongs: his standing about, the left arm holding them out, the right hand shut on whatever's in it.
// (Laid over his walk from the left shoulder down; or from the right hand down alone, for a fist.)
{
  const c = clips.clips.idle_ual;
  make(C.carry, c.dur, true, (t) => ({ base: turnsOf('idle_ual', t), L: CARRY, after(D) { curl(D, 1, RIGHT); } }));
}

// ---- at the fire ----
{
  // His right hand on the grip of the bellows' rope: over it, knuckles up.
  const onRope = (p) => tk(pullGrip(p), hold([1, 0, 0], [0, -0.25, 1]), { pole: [-0.8, -0.5, -0.2] });
  const AT_FIRE = { lean: 31, twist: -8, look: 6 };
  // The tongs taken up: his hand down to them where they lie, shut on the reins, and they're his.
  make(C.tongs, 1.0, false, still([
    [0, { lean: 0, L: SIDE[0] }], [C.tongsAt - 0.06, { ...AT_FIRE, lean: 33, L: { ...IN_FIRE, g: TONGS_REST.t, fist: 0.1 } }, smooth, { L: [0.4, 1.2, 0.22] }],
    [C.tongsAt + 0.06, { ...AT_FIRE, lean: 33, L: { ...IN_FIRE, g: TONGS_REST.t } }], [1.0, { ...AT_FIRE, L: IN_FIRE }],
  ]));
  // The bellows: down on the rope with his weight behind it, and up as the board falls; the iron turned in the coals.
  make(C.pump, C.pumpDur, true, (t) => {
    const p = pumpAt(t), turn = Math.sin(t / C.pumpDur * Math.PI * 2);
    const q = qmul(IN_FIRE.q, axisAngle([0, 1, 0], 14 * turn));
    return { base: idle0, lean: 30 + 3 * p, twist: -12 - 5 * p, look: 10, R: onRope(p), L: { ...IN_FIRE, q, g: add(IN_FIRE.g, [0.01 * turn, 0, -0.012 * turn]) } };
  });
  // Out of the fire: drawn back along itself clear of the coals, and up to where he carries it; his other hand off the rope.
  const back = add(IN_FIRE.g, mul(rot(IN_FIRE.q, [0, 1, 0]), -0.3));
  make(C.draw, 1.3, false, still([
    [0, { lean: 30, twist: -12, look: 10, R: onRope(0), L: IN_FIRE }],
    [0.5, { lean: 20, twist: -4, look: 6, R: { ...onRope(0), g: add(pullGrip(0), [0.08, -0.2, -0.1]), arm: 0.5, fist: 0.5 }, L: { ...IN_FIRE, g: add(back, [0, 0.13, 0.03]) } }, smooth],
    [1.3, { lean: 0, L: CARRY, R: fistAtSide(1) }, smooth, { L: [0.36, 1.18, 0.3] }],
  ]));
}

// ---- at the slack tub ----
{
  // Down into the water, the tongs near upright; stirred about; and out.
  const q = hold([-0.22, -0.65, 0.56], [-0.3, -0.5, -0.8]);          // no steeper: at .8 no wrist can follow
  const IN = (dx, dz, dy = 0) => tk(gripAt([dx, TUB.water - 0.14 + dy, TUB.off + dz], q, TONGS.tip), q, { pole: [0.8, -0.3, -0.5] });
  const keys = [[0, { lean: 0, L: CARRY, R: fistAtSide(1) }], [0.55, { lean: 14, look: 4, L: IN(0, 0, 0.34), R: SIDE[1] }, smooth, { L: [0.4, 1.2, 0.36] }],
    [C.quenchAt, { lean: 29, look: 4, L: IN(0, 0), R: SIDE[1] }, ease2]];
  for (let i = 1; i <= 6; i++) { const a = i / 6 * Math.PI * 2; keys.push([C.quenchAt + i * 0.24, { lean: 29, look: 4, L: IN(Math.sin(a) * 0.07, (1 - Math.cos(a)) * 0.05 - 0.04), R: SIDE[1] }, lin]); }
  keys.push([2.9, { lean: 12, look: 8, L: IN(0, 0, 0.36), R: SIDE[1] }, smooth], [3.5, { lean: 0, L: CARRY, R: fistAtSide(1) }, smooth, { L: [0.4, 1.15, 0.36] }]);
  make(C.quench, 3.5, false, still(keys));
}

// ---- taking a thing up in his right hand from where it lies ----
function takeClip(name, rest, o = {}) {
  const lean = o.lean ?? 24, twist = o.twist ?? 6;
  const LAID = { lean, twist, R: tk(rest.t, rest.q, { fist: 0.15, pole: o.pole }), L: o.L };
  const START = { lean: 0, twist: 0, R: SIDE[1], L: o.L0 };
  const via = o.via || [-0.3, 1.1, 0.25];
  const part = along([[0, START], [1, LAID, smooth, { R: via }]], 0.62);
  const up = add(rest.t, o.lift || [0, 0.12, -0.1]);
  make(name, 1.1, false, still([
    [0, START], [0.3, { ...part, R: { ...part.R, arm: 1, fist: 0 } }, smooth], [C.takeAt - 0.04, LAID, out3], [C.takeAt + 0.06, { ...LAID, R: { ...LAID.R, fist: 1 } }],
    [0.78, { lean: lean * 0.6, twist: twist * 0.5, R: tk(up, o.upQ || rest.q), L: o.L }, smooth], [1.1, { lean: 0, R: fistAtSide(1), L: o.L0 }, smooth],
  ]));
}

// ---- at the bench ----
{
  const blade = REST_AT.blade[1], fileR = REST_AT.file[1];
  takeClip(C.fileTake, fileR, { lean: 30, twist: 12, lift: [0.04, 0.1, -0.06] });
  takeClip(C.bladeTake, blade, { lean: 32, twist: 2, lift: [0, 0.1, -0.08] });
  // The file along the blade's edge, away from him and back, his left hand flat on the blade to hold it.
  const edge = (x) => add(blade.t, add(rot(blade.q, [0, x, 0]), rot(blade.q, [0, 0, BLADE.edge * 0.6])));
  const fq = hammerQuat(unit([0.62, -0.1, 0.78]), cross(unit([0.62, 0, 0.78]), [0, 1, 0]));
  const press = tk(add(edge(0.36), [0.03, 0.03, 0.06]), hold([-1, 0, 0.2], [0.2, -0.2, 1]), { fist: 0.12, pole: [0.8, -0.4, -0.4] });
  const F = (x, lift) => tk(gripAt(add(edge(x), [0, 0.006 + lift, 0]), fq, FILE.tip * 0.55), fq, { turns: 20, pole: [-0.7, -0.5, -0.5] });
  make(C.file, 1.3, true, still([
    [0, { lean: 30, twist: 8, R: F(0.08, 0), L: press }], [0.55, { lean: 33, twist: -2, R: F(0.3, 0), L: press }, smooth],
    [0.75, { lean: 33, twist: -1, R: F(0.31, 0.035), L: press }], [1.15, { lean: 30, twist: 7, R: F(0.07, 0.04), L: press }, smooth], [1.3, { lean: 30, twist: 8, R: F(0.08, 0), L: press }],
  ]));
}

// ---- at the grindstone ----
{
  // The blade across the top of the stone, its edge down on it and trailing; drawn across and back, and rocked.
  const top = [0, WHEEL.axle + WHEEL.r, WHEEL.off];
  const bq = (rock) => hold([1, 0.03, 0.12], [0, -0.42 - rock, 1]);
  const R_ = (y, rock) => { const q = bq(rock); return tk(gripAt(add(top, [0, 0.004, 0.01]), q, y, [0, 0, BLADE.edge * 0.8]), q, { pole: [-0.9, -0.2, -0.4] }); };
  const L_ = (y, rock) => { const q = bq(rock); return tk(add(add(top, [0, 0.03, 0.0]), rot(q, [0, 0.13 + (0.25 - y) * 0.3, 0])), hold([-0.2, 0, -1], [-1, -0.15, 0.2]), { fist: 0.1, pole: [0.9, -0.2, -0.4] }); };
  const K = (y, rock, lean) => ({ lean, twist: 0, R: R_(y, rock), L: L_(y, rock) });
  make(C.grind, 2.0, true, still([[0, K(0.16, 0, 33)], [0.9, K(0.34, 0.1, 36), smooth], [1.1, K(0.34, 0.14, 36)], [1.9, K(0.17, 0.02, 33), smooth], [2.0, K(0.16, 0, 33)]]));
}

// ---- at the axe ----
{
  // His rag out of his belt: where it's tucked, on his own hips as he stands.
  pose.sa.set(localsOf(idle0.D)); pose.ha.set(idle0.hips); pose.fk(0, 0, 0, 0);
  const belt = { q: RAG_BELT.q, t: add(at3(pose.wt, rig.hips), RAG_BELT.t) };
  takeClip(C.ragTake, belt, { lean: 0, twist: 0, via: [-0.34, 1.0, 0.1], lift: [-0.03, 0.1, 0.12], pole: [-0.6, -0.3, -0.75] });
  // The rag round and round on the blade to his right, his palm to it; his left hand on the haft, to hold it still.
  const face = RACK.off - 0.03, mid = [-0.24, RACK.hook - 0.73, face - 0.045];
  const pq = hold([1, 0.1, 0], [0.1, 0.78, 0.62]);
  const haft = tk([0.035, RACK.hook - 1.06, face - 0.03], hold([0, 1, 0], [-0.7, 0, 0.7]), { fist: 0.85, pole: [0.7, -0.6, -0.3] });
  const keys = [];
  for (let i = 0; i <= 12; i++) {
    const a = i / 12 * Math.PI * 2, r = 0.1;
    keys.push([i * 0.25, { lean: 8 + 2 * Math.sin(a), twist: -10 - 4 * Math.cos(a), look: -12, R: tk(add(mid, [Math.cos(a) * r * 1.1, Math.sin(a) * r, 0]), pq, { fist: 0.55, pole: [-0.8, -0.5, -0.3] }), L: haft }, lin]);
  }
  make(C.polish, 3.0, true, still(keys));
}

console.log(report.join('\n'));
if (process.argv.includes('--check')) process.exit(0);

// ---- written as his own bones turn. In this game's models a bone is a place and has no turn of its own at rest, so what is kept is how far each has turned from rest, against its parent
const G = readFileSync(new URL('../../assets/models/npc_smith.glb', import.meta.url)), J = JSON.parse(G.subarray(20, 20 + G.readUInt32LE(12)).toString()), order = J.skins[0].joints.map((i) => J.nodes[i].name), up = (i) => J.skins[0].joints.findIndex((q) => J.nodes[q].children?.includes(J.skins[0].joints[i])), parent = order.map((_, i) => up(i));
const LONG = { hips: 'Hips', spine: 'Spine', waist: 'Spine1', chest: 'Spine2', neck: 'Neck', head: 'Head', tiptoeL: 'LeftToe_End', thigh: 'UpLeg', shin: 'Leg', foot: 'Foot', toe: 'ToeBase', clav: 'Shoulder', arm: 'Arm', fore: 'ForeArm', hand: 'Hand' }, theirs = (n) => LONG[n] || (n.at(-1) === 'L' ? 'Left' : 'Right') + (LONG[n.slice(0, -1)] || 'Hand' + n[0].toUpperCase() + n.slice(1, -1)), his = order.map((n) => sj(theirs(n))); if (his.some((j) => j === undefined)) throw new Error('a bone of his is not in the book: ' + order.filter((_, i) => his[i] === undefined));
const turned = (sa, ha) => { pose.sa.set(sa); pose.ha.set(ha); pose.fk(0, 0, 0, 0); const D = his.map((j) => qmul(at4(pose.wq, j), conj(at4(rig.rest.q, j)))); return { q: D.map((d, i) => qunit(parent[i] < 0 ? d : qmul(conj(D[parent[i]]), d))), hips: at3(pose.wt, rig.hips) }; };
const BOOK = { walk: 30, walk_formal: 30, walk_proud: 15, idle_ual: 15, fold_arms_ual: 15, talk: 15, look_around: 20, nod: 30, bow: 15, agree: 30, wave_2: 15,
  // what he does while he talks (30 December 2026): [pictures a second, which clip of hers, from, to]
  greet_4: [30, 'greet_4', 0, 1.5] /* never longer: after that the arm goes out straight with a flat hand, and that is a salute nobody wants (round 32) */, cap: [30, 'greet', .8, 3.3], sweep: [30, 'greet_2', 2.0, 5.2], both: [30, 'rant', 0, 2.5], weighs: [30, 'rant', 2.2, 3.6], lays: [30, 'rant', 4.7, 6], press: [30, 'rant', 6.5, 7.8], roar: [30, 'laugh_2', .2, 4.8], cheer: [30, 'cheer', .2, 4.2], clap: [30, 'clap', 0, 3.2], face: [30, 'frustrated_2', 1.8, 4.2], fold: [24, 'fold_arms', 1.3, 6.5] };          // of hers: how many pictures a second he needs of each
const FAST = new Set([CLIPS.blow]), all = {}, out = [], hips = [];
const put = (name, n, fps, loop, dur, travel, at) => { const F = []; for (let f = 0; f < n; f++) F.push(at(Math.min(f / fps, dur))); let last = null; for (const f of F) { f.q.forEach((q, i) => { if (last && dot(q, last[i]) + q[3] * last[i][3] < 0) f.q[i] = q.map((x) => -x); }); last = f.q; } const tracks = order.map((_, i) => { const a = F[0].q[i], still = F.every((f) => Math.abs(dot(f.q[i], a) + f.q[i][3] * a[3]) > 1 - 2e-6), o = out.length / 4; for (const f of still ? [F[0]] : F) for (const v of f.q[i]) out.push(Math.round(v * 32767)); return still ? -1 - o : o; }); const h = hips.length / 3; for (const f of F) for (const v of f.hips) hips.push(Math.round(v * 8192)); all[name] = { n, fps, loop: loop ? 1 : 0, dur: +dur.toFixed(4), ...(travel ? { v: +(travel * rig.hipsScale / dur).toFixed(3) } : {}), hips: h, tracks }; };
for (const [name, how] of Object.entries(BOOK)) { const [fps, of = name, from = 0, to] = [how].flat(), c = clips.clips[of], dur = (to ?? c.dur) - from, n = Math.max(2, Math.round(dur * fps) + 1), local = new Float32Array(N * 4), h = [0, 0, 0]; put(name, n, (n - 1) / dur, to ? false : c.loop, dur, to ? 0 : c.travel, (t) => { local.set(clips.restR); clips.sample(c, from + t, local, h); return turned(local, h); }); }
for (const [name, c] of Object.entries(made)) { const step = FAST.has(name) ? 1 : 2, n = Math.ceil((c.frames - 1) / step) + 1; put(name, n, (n - 1) / c.dur, c.loop, c.dur, 0, (t) => { const f = Math.min(c.frames - 1, Math.round(t * FPS)); return turned(c.rots[f], c.hips[f]); }); }
const grip = Object.fromEntries(ARMS.map((A) => [A.side ? 'R' : 'L', { q: qmul(at4(rig.rest.q, A.S.hand), A.grip.q).map((v) => +v.toFixed(5)), t: rot(at4(rig.rest.q, A.S.hand), A.grip.t).map((v) => +v.toFixed(5)) }]));     // in the hand, as the hand is at rest
const head = Buffer.from(JSON.stringify({ bones: order, grip, clips: all })), pad = Buffer.alloc((4 - (head.length % 4)) % 4, 32), len = Buffer.alloc(8); len.write('VSM1', 0); len.writeUInt32LE(head.length + pad.length, 4); const nums = Int16Array.from([...out, ...hips]), nq = Buffer.alloc(4); nq.writeUInt32LE(out.length, 0);
const file = Buffer.concat([len, head, pad, nq, Buffer.from(nums.buffer)]); writeFileSync(new URL('../../assets/smith/clips.bin', import.meta.url), file); console.log(`${Object.keys(all).length} clips, ${(file.length / 1024).toFixed(0)} KB`);
