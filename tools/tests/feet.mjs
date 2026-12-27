// Do the boots stay where they are put, and the foot of a staff too? A minute of every hero standing still, measured without a browser: node tools/tests/feet.mjs [heroes] [secs=60]
//   skates: how fast a sole that is on the floor slides at worst (the limit is .10 m/s; a boot that is lifted and set down again may go where it likes) · steps: how often a minute it is lifted · under, over: how deep the soles sink, how high the lower one floats (mm)
//   bobs: how often a minute the hips go up and down by 4 mm and more (a breath is 10 to 17 a minute, a sprinter's is 50) · staff: how far the foot of a set down staff wanders (cm; the limit is 5)
import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const { hero, imp } = await import('../review/bare.mjs'), THREE = await import('three'), { HEROES } = await imp('src/anim/heroes.js'), A = process.argv.slice(2), O = Object.fromEntries(A.filter((s) => s.includes('=')).map((s) => s.split('='))), who = A.filter((s) => !s.includes('=')), list = who.length ? who : Object.keys(HEROES);
const HEAD = `${'hero'.padEnd(17)} skates m/s  steps  under  over   bobs  staff`;
if (!O.one && list.length > 3) { console.log(HEAD); const code = await Promise.all([0, 1, 2].map((k) => new Promise((ok) => spawn(process.execPath, [fileURLToPath(import.meta.url), 'one=1', ...A.filter((s) => s.includes('=')), ...list.filter((_, i) => i % 3 === k)], { stdio: 'inherit' }).on('close', ok)))); process.exit(code.some(Boolean) ? 1 : 0); }
if (!O.one) console.log(HEAD); let bad = 0; const V = (x, y, z) => new THREE.Vector3(x, y, z), Q = new THREE.Quaternion(), dt = 1 / 60, secs = +(O.secs || 60);
for (const c of list) {
  const b = await hero(c), F = ['footL', 'footR'].map((n) => b.o.byName[n]); b.rig.reset?.(); const rest = F.map((f) => V(...b.rig.rw.slice(b.rig.id[f.name] * 3, b.rig.id[f.name] * 3 + 3))), pts = rest.map((r) => [V(0, -r.y, -.05), V(0, -r.y, .02), V(0, -r.y, .12)]);          // heel, middle and ball of each sole, seen from the ankle as it was made
  for (let i = 0; i < 180; i++) b.update(dt); let was = [null, null], up = [0, 0], steps = 0, skate = 0, where = 0, under = 0, over = 0, bobs = 0, hy = null, dir = 0, turn = null; const foot = [[9, -9], [9, -9]]; let set = 0, staff = 0;
  for (let i = 0; i < secs * 60; i++) {
    b.update(dt); b.root.updateMatrixWorld(true); let low = 9; F.forEach((f, q) => {
      const P = pts[q].map((p) => p.clone().applyQuaternion(f.getWorldQuaternion(Q)).add(f.getWorldPosition(V()))), k = P.reduce((m, p, j) => (p.y < P[m].y ? j : m), 0), y = P[k].y; low = Math.min(low, y); under = Math.max(under, -y); if (y > .012) { if (!up[q]) steps++; up[q] = 1; } else if (y < .008) up[q] = 0;
      if (was[q] && y < .008 && was[q][k].y < .008) { const v = Math.hypot(P[k].x - was[q][k].x, P[k].z - was[q][k].z) / dt; if (v > skate) { skate = v; where = i / 60; } } was[q] = P; }); over = Math.max(over, low);
    const h = b.o.byName.hips.getWorldPosition(V()).y; if (hy !== null) { if (turn === null) turn = h; const d = Math.sign(h - hy); if (d && d !== dir) { if (Math.abs(h - turn) > .004) { bobs++; turn = h; } dir = d; } } hy = h;
    const m = b.hands.R; if (m && b.o.arms?.cane !== false && m.userData.g) { const g = (m.userData.g.geo || m.geometry).boundingBox, e = m.localToWorld(V((m.userData.mid?.x || 0) / m.scale.x, g.min.y, (m.userData.mid?.z || 0) / m.scale.z)); if (g.min.y * m.scale.y < -.6 && e.y < .05) { if (++set > 60) { for (const [k, v] of [[0, e.x], [1, e.z]]) { foot[k][0] = Math.min(foot[k][0], v); foot[k][1] = Math.max(foot[k][1], v); } staff = Math.hypot(foot[0][1] - foot[0][0], foot[1][1] - foot[1][0]); } } else set = 0; }
  }
  const per = 60 / secs, W = [skate > .10, under > .012, bobs * per / 2 > 26, staff > .05]; bad += W.filter(Boolean).length; const f = (v, n, w) => (v + (W[n] ? '!' : ' ')).padStart(w);
  console.log(`${c.padEnd(17)} ${f(skate.toFixed(3), 0, 8)} ${skate > .10 ? `at ${where.toFixed(0)} s`.padEnd(7) : ''.padEnd(7)} ${String(Math.round(steps * per)).padStart(3)} ${f((under * 1e3).toFixed(0), 1, 6)} ${(over * 1e3).toFixed(0).padStart(4)}  ${f(Math.round(bobs * per / 2), 2, 5)} ${f(staff ? (staff * 100).toFixed(0) : '-', 3, 6)}`);
}
process.exit(bad ? 1 : 0);
