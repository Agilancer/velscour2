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
    const arrow = () => b.hands.R.children.find((m) => m.visible && m.material?.vertexColors);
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
    const relative = (s) => new M().copy(b.o.byName.chest.matrixWorld).invert().multiply(b.hands[s].matrixWorld);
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

const names = process.argv.slice(2);
for (const c of names.length ? names : Object.keys(HEROES)) await travel(c);
