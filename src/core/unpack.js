// The packed geometry of a model, back into the tables the graphics card wants. The other half is tools/forge/glb.py, where it is told how and why; the two must agree to the last bit: change nothing here alone.
// Knows nothing of three.js, so that a helper thread (glb.js) and the tools of node (tools/glb.mjs) can use it as well.
export const NAME = 'VELSCOUR_pack';
const TABLES = 'op wedge wedge2 ref seed pos pos0 uv0 uv1 uv2 uv3 nrm0 nrm1 nrm2 tan sign skin joint wgt0 wgt1 wgt2'.split(' '), NRM = 96, TAN = 256, TURN = new Float64Array(2 * TAN).map((_, i) => (i & 1 ? Math.sin : Math.cos)((i >> 1) * 2 * Math.PI / TAN));
const zag = (q) => (q >>> 1) ^ -(q & 1);

/** bytes: the zipped block. -> what lies in it */
export async function inflate(bytes) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()); }

/** The walk: triangles (I), the place of every point (VP), and what was known when each point (va, vb, vo: the triangle it closes; vc, tw: another wedge of a place that is there already, and which) and each place (pa, pb, po) turned up. */
function walk(sizes, nT, n, nP, op, wd, wd2, ref, seed) {
  const i32 = (k) => new Int32Array(k), many = sizes.length > 1, most = Math.max(...sizes) * 3 + 8, I = new Uint16Array(nT * 3), VP = i32(n), va = i32(n), vb = i32(n), vo = i32(n), tw = i32(n), vc = new Uint8Array(n), pa = i32(nP), pb = i32(nP), po = i32(nP), born = new Uint8Array(nP);
  const first = i32(nP).fill(-1), tail = i32(nP), last = i32(nP).fill(-1), out = i32(nP).fill(-1), next = i32(n).fill(-1), head = i32(many ? nP : 0).fill(-1), more = i32(many ? nT * 3 : 0), E = i32(most * 8), stack = i32(most), wait = i32(most);                // E: the open edges, eight numbers each: from, to, their points, the point over the edge, the one before, the one after, still open?
  let np = 0, nw = 0, t = 0, io = 0, iw = 0, i2 = 0, ir = 0, is = 0, G = 0, sp = 0;
  const wedge = (p, exp, c, a, b, o) => {
    if (!c && exp >= 0) return last[p] = exp;
    let w; if (c >= 3) { w = first[p]; for (let k = 3; k < c; k++) w = next[w]; return last[p] = w; }
    w = nw++; VP[w] = p; va[w] = a; vb[w] = b; vo[w] = o; vc[w] = c; tw[w] = c ? exp : -1; if (first[p] < 0) first[p] = w; else next[tail[p]] = w; tail[p] = w; return last[p] = w;
  };
  const gate = (a, b, wa, wb, wo, p, q) => { const g = G; G += 8; E[g] = a; E[g + 1] = b; E[g + 2] = wa; E[g + 3] = wb; E[g + 4] = wo; E[g + 5] = p; E[g + 6] = q; E[g + 7] = 1; out[a] = g; if (p >= 0) E[p + 6] = g; if (q >= 0) E[q + 5] = g; stack[sp++] = g; return g; };
  const keep = (a, b, c, p, q, r) => { I[t] = a; I[t + 1] = b; I[t + 2] = c; if (many) { more[t] = head[p]; head[p] = t; more[t + 1] = head[q]; head[q] = t + 1; more[t + 2] = head[r]; head[r] = t + 2; } t += 3; };
  for (let s = 0; s < sizes.length; s++) {
    let left = sizes[s], wp = 0, was = 0; G = sp = 0; if (s) out.fill(-1);
    while (left > 0) {
      let g = -1; while (sp > 0) { const k = stack[--sp]; if (E[k + 7]) { g = k; break; } } if (g < 0) while (wp > 0) { const k = wait[--wp]; if (E[k + 7]) { g = k; break; } }
      let what = 0; if (g >= 0) { const o = io++; what = o & 1 ? op[o >> 1] / 7 | 0 : op[o >> 1] % 7; if (what === 5) { wait[wp++] = g; continue; } }                                  // later: beyond lies another island of the sheet
      const gp = g < 0 ? -1 : E[g + 5], gn = g < 0 ? -1 : E[g + 6]; if (g >= 0) { E[g + 7] = 0; if (!what) { if (gp >= 0) E[gp + 6] = -1; if (gn >= 0) E[gn + 5] = -1; continue; } }        // nothing there
      left--; let c0 = wd[iw++], c1, c2; if (c0 === 255) { c0 = wd2[i2++]; c1 = wd2[i2++]; c2 = wd2[i2++]; } else { c2 = c0 / 36 | 0; c1 = (c0 / 6 | 0) % 6; c0 %= 6; }
      if (g < 0) {                                                       // nowhere to go on: a triangle by itself
        const p = [0, 0, 0], w = [-1, -1, -1];
        for (let k = 0; k < 3; k++) { const x = seed[is++]; let q; if (x) q = (was + zag(x - 1)) & 65535; else { q = np++; born[q] = s; pa[q] = k ? p[0] : q - 1; pb[q] = k > 1 ? p[1] : -1; po[q] = -1; } was = p[k] = q; w[k] = wedge(q, last[q], k ? k > 1 ? c2 : c1 : c0, w[0], w[1], -1); }
        keep(w[0], w[1], w[2], p[0], p[1], p[2]); const g1 = gate(p[1], p[0], w[1], w[0], w[2], -1, -1), g3 = gate(p[0], p[2], w[0], w[2], w[1], g1, -1); gate(p[2], p[1], w[2], w[1], w[0], g3, g1); continue;
      }
      const p = E[g], q = E[g + 1], wo = E[g + 4], a = wedge(p, E[g + 2], c0, -1, -1, -1), b = wedge(q, E[g + 3], c1, a, -1, -1), x = gp >= 0 ? E[gp] : -1, y = gn >= 0 ? E[gn + 1] : -1; let r, exp = -1;
      if (what === 1) { r = np++; born[r] = s; pa[r] = p; pb[r] = q; po[r] = VP[wo]; }
      else if (what === 2) { r = y; exp = E[gn + 3]; }
      else if (what === 3) { r = x; exp = E[gp + 2]; }
      else if (what === 4) { r = (p + zag(ref[ir++])) & 65535; exp = last[r]; }
      else { let c = head[p]; for (;;) { const k = c % 3; if (VP[I[k === 2 ? c - 2 : c + 1]] === q) { exp = I[k ? c - 1 : c + 2]; break; } c = more[c]; } r = VP[exp]; }                     // the same as in an earlier range
      const w = wedge(r, exp, c2, a, b, (c0 === 0 || c0 === 2) && (c1 === 0 || c1 === 2) ? wo : -1);
      if (what === 1) { const h = gate(p, r, a, w, b, gp, -1); gate(r, q, w, b, a, h, gn); }
      else if (r === y) { E[gn + 7] = 0; const n2 = E[gn + 6]; if (r === x && gp !== gn) { E[gp + 7] = 0; const k = E[gp + 5]; if (k >= 0) E[k + 6] = n2; if (n2 >= 0) E[n2 + 5] = k; } else gate(p, r, a, w, b, gp, n2); }
      else if (r === x) { E[gp + 7] = 0; gate(r, q, w, b, a, E[gp + 5], gn); }
      else { let h = out[r], k = -1; if (h >= 0 && E[h + 7]) k = E[h + 5]; else h = -1; gate(p, r, a, w, b, gp, h); gate(r, q, w, b, a, k, gn); }
      keep(a, b, w, p, q, r);
    }
  }
  return { I, VP, va, vb, vo, vc, tw, pa, pb, po, born };
}

/** H: the head (extensions.VELSCOUR_pack), D: the unzipped block, n: how many points, skin: whether there are bones. -> { POSITION, NORMAL, TANGENT, TEXCOORD_0, JOINTS_0, WEIGHTS_0, _REGION ..., indices } */
export function arrays(H, D, n, skin) {
  const S = {}; { let o = 0; [...TABLES, ...H.plain].forEach((k, i) => { S[k] = D.subarray(o, o += H.tables[i]); }); }
  const wide = (k) => { const a = S[k], m = a.length >> 1, out = new Uint16Array(m); for (let i = 0; i < m; i++) out[i] = a[i] | a[m + i] << 8; return out; };
  const nP = H.places, sizes = H.sizes, { I, VP, va, vb, vo, vc, tw, pa, pb, po, born } = walk(sizes, sizes.reduce((a, b) => a + b, 0), n, nP, S.op, S.wedge, S.wedge2, wide('ref'), wide('seed'));
  // ---- places: the fourth corner of a parallelogram, and a little
  const Q = new Uint16Array(nP * 3), V = new Float32Array(n * 3), full = wide('pos'), some = wide('pos0'), lo = H.lo, step = H.step; let f = 0, m = 0;
  for (let i = 0; i < nP; i++) { const a = pa[i] * 3, b = pb[i] * 3, o = po[i] * 3, e = i * 3; if (o >= 0) for (let k = 0; k < 3; k++) Q[e + k] = Q[a + k] + Q[b + k] - Q[o + k] + zag(full[f++]); else for (let k = 0; k < 3; k++) Q[e + k] = (a < 0 ? 0 : Q[a + k]) + zag(some[m++]); }
  for (let i = 0; i < n; i++) { const e = VP[i] * 3; for (let k = 0; k < 3; k++) V[i * 3 + k] = lo[k] + Q[e + k] * step; }
  // ---- the sheet: the triangle keeps its shape
  const U = new Uint16Array(n * 2), R = [0, 1, 2, 3].map((k) => wide('uv' + k)), at = [0, 0, 0, 0]; let hand = 1;
  for (let i = 0; i < n; i++) {
    const e = i * 2, a = va[i] * 2, b = vb[i] * 2, o = vo[i] * 2; if (vc[i] === 2) { U[e] = U[tw[i] * 2]; U[e + 1] = U[tw[i] * 2 + 1]; continue; }
    const k = b >= 0 ? (o >= 0 ? 0 : 1) : a >= 0 ? 2 : 3, q = R[k], d0 = zag(q[at[k]++]), d1 = zag(q[at[k]++]); if (k > 1) { const l = k === 2 ? a : e - 2; U[e] = (l < 0 ? 0 : U[l]) + d0; U[e + 1] = (l < 0 ? 0 : U[l + 1]) + d1; continue; }
    const p = VP[va[i]] * 3, r = VP[vb[i]] * 3, c = VP[i] * 3, ex = Q[r] - Q[p], ey = Q[r + 1] - Q[p + 1], ez = Q[r + 2] - Q[p + 2], dx = Q[c] - Q[p], dy = Q[c + 1] - Q[p + 1], dz = Q[c + 2] - Q[p + 2], kk = ex * ex + ey * ey + ez * ez || 1, s = (ex * dx + ey * dy + ez * dz) / kk, gx = ey * dz - ez * dy, gy = ez * dx - ex * dz, gz = ex * dy - ey * dx;
    const u = U[a], v = U[a + 1], f0 = U[b] - u, f1 = U[b + 1] - v; let run = hand; if (!k) { const w = (U[o + 1] - v) * f0 - (U[o] - u) * f1; if (w) run = w > 0 ? -1 : 1; }
    const h = Math.sqrt(gx * gx + gy * gy + gz * gz) / kk * run; U[e] = Math.floor(u + f0 * s - f1 * h + .5) + d0; U[e + 1] = Math.floor(v + f1 * s + f0 * h + .5) + d1; const w = (U[e + 1] - v) * f0 - (U[e] - u) * f1; if (w) hand = w > 0 ? 1 : -1;
  }
  // ---- normals: from the faces round a place, big ones counting more
  const F = new Float64Array(nP * 3), T = new Float64Array(n * 3), M = new Int8Array(n * 3), Z = new Int8Array(n * 4);
  for (let s = 0, e = 0, j = 0; s < sizes.length; s++) for (j += sizes[s] * 3; e < j; e += 3) {
    const a = I[e], b = I[e + 1], c = I[e + 2], p = VP[a] * 3, q = VP[b] * 3, r = VP[c] * 3, x = Q[q] - Q[p], y = Q[q + 1] - Q[p + 1], z = Q[q + 2] - Q[p + 2], X = Q[r] - Q[p], Y = Q[r + 1] - Q[p + 1], W = Q[r + 2] - Q[p + 2], nx = y * W - z * Y, ny = z * X - x * W, nz = x * Y - y * X;
    if (born[VP[a]] === s) { F[p] += nx; F[p + 1] += ny; F[p + 2] += nz; } if (born[VP[b]] === s) { F[q] += nx; F[q + 1] += ny; F[q + 2] += nz; } if (born[VP[c]] === s) { F[r] += nx; F[r + 1] += ny; F[r + 2] += nz; }
    const u = U[a * 2], v = U[a * 2 + 1], du = U[b * 2] - u, dv = U[b * 2 + 1] - v, eu = U[c * 2] - u, ev = U[c * 2 + 1] - v, g = Math.sign(du * ev - eu * dv); if (!g) continue;                                          // and the way the sheet runs over the same face, for the tangents
    const tx = (x * ev - X * dv) * g, ty = (y * ev - Y * dv) * g, tz = (z * ev - W * dv) * g; for (let k = 0; k < 3; k++) { const i = I[e + k] * 3; T[i] += tx; T[i + 1] += ty; T[i + 2] += tz; }
  }
  const nr = [S.nrm0, S.nrm1, S.nrm2], ni = [0, 0, 0], tan = S.tan, sign = new Uint8Array(n), raw = S.sign;
  for (let i = 0; i < n; i++) {
    const c = Math.min(vc[i], 2), e = i * 3, j = c === 1 ? tw[i] * 3 : VP[i] * 3, A3 = c === 1 ? M : F; let x = A3[j], y = A3[j + 1], z = A3[j + 2], l = Math.sqrt(x * x + y * y + z * z); if (l) { x /= l; y /= l; z /= l; } else z = 1;
    let u = zag(nr[c][ni[c]++]) / NRM, v = zag(nr[c][ni[c]++]) / NRM; const w = 1 - Math.abs(u) - Math.abs(v); if (w < 0) { u += u >= 0 ? w : -w; v += v >= 0 ? w : -w; }
    const s = z >= 0 ? 1 : -1, a = -1 / (s + z), b = x * y * a, nx = (1 + s * x * x * a) * u + b * v + x * w, ny = s * b * u + (s + y * y * a) * v + y * w, nz = -s * x * u - y * v + z * w; l = 127 / Math.sqrt(nx * nx + ny * ny + nz * nz); M[e] = Math.floor(nx * l + .5); M[e + 1] = Math.floor(ny * l + .5); M[e + 2] = Math.floor(nz * l + .5);
    x = M[e]; y = M[e + 1]; z = M[e + 2]; l = Math.sqrt(x * x + y * y + z * z); x /= l; y /= l; z /= l; let tx = T[e], ty = T[e + 1], tz = T[e + 2]; const d = tx * x + ty * y + tz * z; tx -= x * d; ty -= y * d; tz -= z * d; l = tx * tx + ty * ty + tz * tz;
    if (l < 1e-3) { const g = z >= 0 ? 1 : -1, h = -1 / (g + z); tx = 1 + g * x * x * h; ty = g * x * y * h; tz = -g * x; l = 1; } else { l = Math.sqrt(l); tx /= l; ty /= l; tz /= l; }
    const q = tan[i], o = i * 4; if (q) { const k = (zag(q) & TAN - 1) * 2, C = TURN[k], D = TURN[k + 1], bx = y * tz - z * ty, by = z * tx - x * tz, bz = x * ty - y * tx; tx = tx * C + bx * D; ty = ty * C + by * D; tz = tz * C + bz * D; }
    Z[o] = Math.floor(tx * 127 + .5); Z[o + 1] = Math.floor(ty * 127 + .5); Z[o + 2] = Math.floor(tz * 127 + .5); sign[i] = raw[i] ^ (i ? sign[va[i] >= 0 ? va[i] : i - 1] : 0); Z[o + 3] = sign[i] ? -127 : 127;
  }
  // ---- what is left: bones and weights, and the plain bytes
  const like = (i) => (vc[i] ? tw[i] : va[i] >= 0 ? va[i] : i ? i - 1 : 0), both = (i) => !vc[i] && vb[i] >= 0, res = { POSITION: V, NORMAL: M, TANGENT: Z, TEXCOORD_0: U, indices: I };
  if (skin) {
    const J = new Uint8Array(n * 4), W = new Uint8Array(n * 4), J4 = new Uint32Array(J.buffer), w0 = S.wgt0, w1 = S.wgt1, w2 = S.wgt2, code = S.skin, jn = S.joint; let i0 = 0, i1 = 0, k2 = 0, kj = 0;
    for (let i = 0; i < n; i++) {
      const e = i * 4; if (code[i] === 2) { for (let k = 0; k < 4; k++) J[e + k] = jn[kj++]; W[e] = w2[k2++]; W[e + 1] = w2[k2++]; W[e + 2] = w2[k2++]; }
      else { let l = like(i); const r = both(i) ? vb[i] : l; if (J4[l] === J4[r]) for (let k = 0; k < 3; k++) W[e + k] = (W[l * 4 + k] + W[r * 4 + k] + 1 >> 1) + zag(w0[i0++]); else { if (code[i]) l = r; for (let k = 0; k < 3; k++) W[e + k] = W[l * 4 + k] + zag(w1[i1++]); } J4[i] = J4[l]; }
      W[e + 3] = 255 - W[e] - W[e + 1] - W[e + 2];
    }
    for (let e = 0; e < n * 4; e += 4) for (let a = 1; a < 4; a++) { const w = W[e + a], j = J[e + a]; let b = a - 1; while (b >= 0 && W[e + b] < w) { W[e + b + 1] = W[e + b]; J[e + b + 1] = J[e + b]; b--; } W[e + b + 1] = w; J[e + b + 1] = w ? j : 0; }                              // the bone that holds most comes first, as ever
    for (let i = 0; i < n * 4; i++) if (!W[i]) J[i] = 0;
    res.JOINTS_0 = J; res.WEIGHTS_0 = W;
  }
  for (const name of H.plain) { const x = new Uint8Array(n), d = S[name], soft = name === '_AO'; for (let i = 0; i < n; i++) x[i] = (soft && both(i) ? x[va[i]] + x[vb[i]] + 1 >> 1 : i ? x[like(i)] : 0) + zag(d[i]); if (soft) for (let i = 0; i < n; i++) x[i] = (x[i] * 255 + 31) / 63 | 0; res[name] = x; }
  if (res._MARK) { const x = res._MARK, J = res.JOINTS_0, W = res.WEIGHTS_0; delete res._MARK; for (let i = 0, e = 0; i < n; i++, e += 4) if (x[i] === 1) J[e + 3] = J[e]; else if (x[i]) { J[e + 1] = J[e]; W[e] = x[i]; W[e + 1] = 255 - x[i]; } }          // who names a bone twice, on purpose (glb.py, marks): thumbs, wings
  const top = (1 << H.uv) - 1; for (let i = 0; i < n * 2; i++) U[i] = (U[i] * 131070 + top) / (2 * top) | 0;
  return res;
}
