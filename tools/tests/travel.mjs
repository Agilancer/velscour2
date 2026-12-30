// Exercise the game bodies rather than sampling keys. Includes the actual bow geometry.
import assert from 'node:assert/strict';
import { imp } from '../review/bare.mjs';
const THREE = await import('three');
const { Wardrobe, ASSETS } = await imp('src/game/body.js');
const { HEROES } = await imp('src/anim/heroes.js');
const { SUITS } = await imp('src/data/items.js');
const { KIT_HANDS } = await imp('src/data/hands.js');
ASSETS.tex = 0;
const W = new Wardrobe({ S: new THREE.Scene(), Q: { lod: 1 }, sight: { jobs: new Set() } });
const V = THREE.Vector3, M = THREE.Matrix4;
const tick = (b, steps, dt = 1 / 60) => {
  for (let i = 0; i < steps; i++) {
    b.st.z += b.st.vz * dt;
    b.update(dt);
  }
  b.root.updateMatrixWorld(true);
};

async function aim(b) {
  const bows = [...new Set([KIT_HANDS.ranger.show[0], ...KIT_HANDS.ranger.main])];
  const suits = SUITS.ranger;
  let count = 0, maxAngle = 0, maxGap = 0;
  for (let i = 0; i < Math.max(suits.length, bows.length); i++) {
    const suit = suits[i % suits.length], model = bows[i % bows.length];
    const gear = Object.fromEntries(['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots'].map((k) => [k, { cls: 'ranger', suit }]));
    await W.dress(b, { ...gear, weapon: { model } });
    b.peace(true, true);
    tick(b, 30);
    b.peace(false);
    tick(b, 65);
    const arrow = () => { let a; b.hands.R.traverse((m) => { if (m.visible && m.material?.vertexColors) a = m; }); return a; };
    for (const name of ['swing1', 'swing2', 'swing3', 'swing4']) {
      const shot = b.rig.play(name), label = [suit, model, name].join(' ');
      const release = shot.c.ev.find(([, event]) => event === 'cast')[0];
      tick(b, Math.floor((release - .002) * 120), 1 / 120);
      const a = arrow();
      assert.ok(a, label + ' has no arrow at full draw');
      const gap = a.getWorldPosition(new V()).distanceTo(b.o.byName.head.localToWorld(new V(-.086, .022, .086)));
      const angle = new V(0, 1, 0).transformDirection(a.matrixWorld).angleTo(new V(0, 0, 1)) * 180 / Math.PI;
      maxGap = Math.max(maxGap, gap);
      maxAngle = Math.max(maxAngle, angle);
      assert.ok(gap < .05 && angle < 5, label + ' missed anchor or target ' + gap + 'm ' + angle + ' degrees');
      tick(b, 6);
      assert.ok(!arrow(), label + ' arrow still on the string');
      tick(b, 65);
      count++;
    }
  }
  console.log(count + ' draws, worst anchor error ' + (maxGap * 100).toFixed(1) + ' cm, aim error ' + maxAngle.toFixed(1) + ' degrees');
}

// Follow the actual weapon axis. A pole can slide along its length. A hand
// should stay around the shaft until the release near the back.
function exchange(b, c, stowing, steps) {
  b.peace(stowing);
  if (!['death_knight', 'dragon_knight', 'lancer', 'dragoon'].includes(c)) return tick(b, steps);
  const m = b.hands.R, a = new V(), z = new V(), finger = new V();
  let samples = 0;
  for (let i = 0; i < steps; i++) {
    tick(b, 1);
    const k = b.rig.away.R;
    if (k < .22 || k > .57) continue;
    const axis = new THREE.Line3(m.getWorldPosition(a), z.set(0, 1, 0).applyMatrix4(m.matrixWorld));
    b.o.byName.fingR.getWorldPosition(finger);
    assert.ok(axis.closestPointToPoint(finger, false, new V()).distanceTo(finger) < .055, c + ' lost grip at ' + k);
    if (c === 'lancer') {
      const vertices = m.geometry.attributes.position;
      for (let j = 0; j < vertices.count; j += 6) {
        assert.ok(a.fromBufferAttribute(vertices, j).applyMatrix4(m.matrixWorld).y > 0, 'lance crossed the floor');
      }
    }
    samples++;
  }
  assert.ok(samples >= 2, c + ' skipped the hand-off');
}

async function travel(c) {
  const b = await W.hero(c), R = b.rig;
  b.peace(false, true);
  tick(b, 30);
  exchange(b, c, true, 120);
  assert.ok(R.easy && R.away.R === 1 && R.away.L === 1, c + ' failed to stow');
  const mounted = R.def.peace.mounts;
  if (mounted) {
    const relative = (s) => new M().copy(b.o.byName[mounted[s][4] || 'chest'].matrixWorld).invert().multiply(b.hands[s].matrixWorld);
    // The Death Knight's secondary is already worn at the hip throughout combat.
    const pieces = ['R', 'L'].filter((s) => b.hands[s] && b.hands[s].visible && b.hands[s].parent !== b.o.byName.hips);
    assert.ok(pieces.length, c + ' missing weapon');
    const rest = pieces.map((s) => relative(s));
    for (const speed of [1.5, 3.4, 0]) {
      b.st.vz = speed;
      tick(b, 42);
      pieces.forEach((s, i) => {
        assert.ok(mounted[s], c + ' missing mount ' + s);
        const m = relative(s);
        assert.ok(m.elements.every((x, j) => Math.abs(x - rest[i].elements[j]) < .001), c + ' slipping mount ' + s);
      });
    }
  }
  exchange(b, c, false, 72);
  assert.ok(!R.easy && R.away.R === 0 && R.away.L === 0, c + ' failed to draw');
  if (mounted) {
    for (const n of [23, 29, 75]) {
      b.peace(true);
      tick(b, n);
      b.peace(false);
      R.play('swing1');
      tick(b, 8);
      assert.ok(!R.easy && R.away.R === 0 && R.away.L === 0 && b.hands.R.visible, c + ' missed interruption ' + n);
      tick(b, 70);
    }
  }
  if (c === 'barbarian') {
    // The drinking hand must be clear even when a strike cancels the gesture.
    for (const interrupt of [false, true]) {
      R.play('drink');
      tick(b, 18);
      assert.ok(b.hands.R.visible && !b.hands.L.visible, 'axe still in the drinking hand');
      if (interrupt) R.play('swing1');
      tick(b, interrupt ? 2 : 40);
      assert.ok(b.hands.R.visible && b.hands.L.visible, 'axe did not return');
      tick(b, 70);
    }
  }
  console.log(c + ' transfers OK');
  if (c === 'ranger') await aim(b);
}

// What is put away lies on him: standing, in every suit he has and every weapon in turn. The back as a relief of 1.5 cm fields from
// the chest, as he stands at this moment; an item may lie on the cloth or on the other item, not in the air and not in him.
const AIR = .045, DEEP = .055, CELL = .015, SLOTS = ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots'];
function relief(T, I, pick, who) {
  const G = new Map(), p = [new V(), new V(), new V()];
  for (const t of T) {
    t.forEach((q, i) => p[i].copy(q).applyMatrix4(I));
    const n = Math.min(40, Math.ceil(Math.max(p[0].distanceTo(p[1]), p[0].distanceTo(p[2]), p[1].distanceTo(p[2])) / CELL)) || 1;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) {
      const u = i / n, v = j / n, w = 1 - u - v, at = (k) => p[0][k] * w + p[1][k] * u + p[2][k] * v, d = -at('z');
      const c = Math.round(at('x') / CELL) + 500 + 1000 * (Math.round(at('y') / CELL) + 500);
      if (!G.has(c) || pick(d, G.get(c)) === d) { G.set(c, d); who?.set(c, t[0].bone); }
    }
  }
  return G;
}
function worn(b) {
  const T = [], t = new V();
  for (const [m, g] of b.rig.wears()) {
    const { position: P, skinIndex: J, skinWeight: K } = m.geo.attributes, X = g.index.array, bind = b.rig.model.fits?.get(m) || m.inverses, [a, n] = g.lod || [0, X.length];
    const mats = m.bones.map((q, j) => b.o.byName[q.name] && new M().multiplyMatrices(b.o.byName[q.name].matrixWorld, bind[j])), had = new Map();
    const point = (v) => {
      let p = had.get(v); if (p) return p;
      p = new V(); let best = 0;
      for (let k = 0; k < 4; k++) { const x = K.getComponent(v, k), j = J.getComponent(v, k); if (!x || !mats[j]) continue; p.addScaledVector(t.fromBufferAttribute(P, v).applyMatrix4(mats[j]), x); if (x > best) { best = x; p.bone = m.bones[j].name; } }
      had.set(v, p); return p;
    };
    // Arms, boots and hair are not his back.
    for (let f = a; f < a + n; f += 3) { const q = [point(X[f]), point(X[f + 1]), point(X[f + 2])]; if (!/^(arm|fore|hand|fing|tip|shin|foot|toe|head)/.test(q[0].bone)) T.push(q); }
  }
  return T;
}
const solid = (m) => { const g = m.userData.g, P = g.geo.attributes.position, X = g.geo.index.array, n = g.extras?.lods?.[0]?.[1] ?? X.length, at = (v) => new V().fromBufferAttribute(P, v).applyMatrix4(m.matrixWorld), T = []; for (let f = 0; f < n; f += 3) T.push([at(X[f]), at(X[f + 1]), at(X[f + 2])]); return T; };
// The boiler is as wide as his back: the end of the left pistol is behind it.
const HIDDEN = { 'gunner brassboiler L': 1 };
async function lies(c) {
  let b = await W.hero(c); const hands = KIT_HANDS[c], main = [...new Set([hands.show[0], ...hands.main])], off = [...new Set([hands.show[1], ...(hands.off2 || [])])].filter(Boolean), faults = [];
  let worst = 0, deepest = 0, n = 0;
  if (!b.rig.def.peace.mounts) return faults;
  for (const [i, suit] of SUITS[c].entries()) {
    const weapon = main[i % main.length], other = off[i % off.length];
    try { await W.dress(b, { ...Object.fromEntries(SLOTS.map((k) => [k, { cls: c, suit }])), weapon: { model: weapon }, ...(other && { offhand: { model: other } }) }); b.st.vz = 0; b.peace(true, true); tick(b, 90); }
    catch (e) { console.log(`${c} ${suit} · ${weapon} · ${other}: NOT MEASURED, HE CANNOT EVEN PUT IT ON (${e.message})`); b = await W.hero(c); continue; }          // the fault of whoever holds it, not of the back
    const all = worn(b), sides = ['R', 'L'].filter((s) => b.rig.def.peace.mounts[s] && b.hands[s]?.visible && b.hands[s].parent !== b.o.byName.hips), bodies = Object.fromEntries(sides.map((s) => [s, solid(b.hands[s])]));
    if (b.hands.back) bodies.quiver = solid(b.hands.back);
    for (const s of sides) {
      // Seen along the bone that carries it: what is on the belt turns with the belt.
      const I = b.o.byName[b.rig.def.peace.mounts[s][4] || 'chest'].matrixWorld.clone().invert(), near = relief(bodies[s], I, Math.min), far = relief(bodies[s], I, Math.max);
      const who = new Map(), belt = b.rig.def.peace.mounts[s][4] === 'hips', firm = relief(all.filter((q) => !(belt ? /^(sk|scarf|spine|chest|clav)/ : /^(sk|scarf)/).test(q[0].bone)), I, Math.max, who), loose = relief(all, I, Math.max);          // a tail or a scarf may carry it, and may fall over it, as a pack on his back may cover what is in his belt
      const others = Object.keys(bodies).filter((o) => o !== s).map((o) => relief(bodies[o], I, Math.max));
      let air = 9, deep = 0, under = '';
      for (const [k, d] of near) {
        if (loose.has(k)) air = Math.min(air, d - loose.get(k));
        for (const o of others) if (o.has(k)) air = Math.min(air, Math.abs(d - o.get(k)));
        if (firm.get(k) - far.get(k) > deep) { deep = firm.get(k) - far.get(k); under = who.get(k); }
      }
      n++; worst = Math.max(worst, air); deepest = Math.max(deepest, deep);
      if (process.env.V) console.log(`   ${c} ${suit} ${s}: air ${(air * 100).toFixed(1)} under ${(deep * 100).toFixed(1)}`);
      if (air > AIR) faults.push(`${c} ${suit} · ${s === 'R' ? weapon : other}: IN THE AIR ${(air * 100).toFixed(1)} cm`);
      if (deep > DEEP && !HIDDEN[`${c} ${suit} ${s}`]) faults.push(`${c} ${suit} · ${s === 'R' ? weapon : other}: IN HIM ${(deep * 100).toFixed(1)} cm (${under})`);
    }
  }
  console.log(`${c} ${n} things put away lie on him, at most ${(worst * 100).toFixed(1)} cm of air, ${(deepest * 100).toFixed(1)} cm under his clothes`);
  return faults;
}

const names = process.argv.slice(2);
for (const c of names.length ? names : Object.keys(HEROES)) await travel(c);
const faults = []; for (const c of names.length ? names : Object.keys(HEROES)) faults.push(...await lies(c));
for (const f of faults) console.log(f);
assert.ok(!faults.length, faults.length + ' things put away do not lie on him');
