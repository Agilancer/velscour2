import { imp } from '../review/bare.mjs'; const THREE = await import('three'), V = THREE.Vector3;
const { Wardrobe, ASSETS } = await imp('src/game/body.js'); const { KIT_HANDS } = await imp('src/data/hands.js'); ASSETS.tex = 0;
const W = new Wardrobe({ S: new THREE.Scene(), Q: { lod: 1 }, sight: { jobs: new Set() } }), SL = ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots'];
const [c, suit, w, o] = process.argv.slice(2), b = await W.hero(c); await W.dress(b, { ...Object.fromEntries(SL.map((k) => [k, { cls: c, suit }])), weapon: { model: w }, offhand: { model: o } });
b.peace(true, true); for (let i = 0; i < 90; i++) b.update(1 / 60); b.root.updateMatrixWorld(true);
const Q = new THREE.Quaternion(), e = new THREE.Euler();
for (const n of ['hips', 'spine', 'chest']) { b.o.byName[n].getWorldQuaternion(Q); e.setFromQuaternion(Q); console.log(n, b.o.byName[n].getWorldPosition(new V()).toArray().map((x) => x.toFixed(3)).join(' '), 'turn', [e.x, e.y, e.z].map((x) => (x * 57.3).toFixed(1)).join(' '), 'model', b.rig.model.bones.find((q) => q.name === n).pos.map((x) => x.toFixed(3)).join(' ')); }
for (const s of 'RL') { const m = b.hands[s]; console.log(s, m.userData.g.name || '', new V().setFromMatrixPosition(b.o.byName.chest.matrixWorld.clone().invert().multiply(m.matrixWorld)).toArray().map((x) => x.toFixed(3)).join(' ')); }
