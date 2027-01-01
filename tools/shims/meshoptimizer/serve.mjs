// The other half of __init__.py: reads jobs from stdin, thins with the WebAssembly build of meshoptimizer, answers on stdout. Started by Python, never by hand.
import { pathToFileURL } from 'node:url'; import path from 'node:path';
const { MeshoptSimplifier: M } = await import(pathToFileURL(path.join(process.argv[2], 'meshopt_simplifier.js')).href); await M.ready; M.useExperimentalFeatures = true;
const NAMES = ['LockBorder', 'Sparse', 'ErrorAbsolute', 'Prune', 'Regularize', 'Permissive'], copy = (b, at, T, n) => new T(b.buffer.slice(b.byteOffset + at, b.byteOffset + at + n * T.BYTES_PER_ELEMENT));
let held = Buffer.alloc(0);
for await (const chunk of process.stdin) {
  held = held.length ? Buffer.concat([held, chunk]) : chunk;
  while (held.length >= 4) {
    const h = held.readUInt32LE(0); if (held.length < 4 + h) break; const J = JSON.parse(held.subarray(4, 4 + h).toString()), body = J.ni * 4 + J.nv * 12 + J.na * J.nv * 4 + J.na * 4 + (J.lock ? J.nv : 0); if (held.length < 4 + h + body) break;
    let at = 4 + h; const take = (T, n) => { const a = copy(held, at, T, n); at += n * T.BYTES_PER_ELEMENT; return a; }, I = take(Uint32Array, J.ni), P = take(Float32Array, J.nv * 3), A = take(Float32Array, J.na * J.nv), w = take(Float32Array, J.na), lock = J.lock ? take(Uint8Array, J.nv) : null, flags = NAMES.filter((_, i) => J.options >> i & 1);
    let out, err, say = ''; try { [out, err] = J.na || lock ? M.simplifyWithAttributes(I, P, 3, J.na ? A : new Float32Array(J.nv), J.na || 1, J.na ? Array.from(w) : [0], lock, J.target, J.error, flags) : M.simplify(I, P, 3, J.target, J.error, flags); } catch (e) { out = new Uint32Array(0); err = 0; say = String(e.message || e); }
    held = held.subarray(at); const t = Buffer.from(JSON.stringify({ n: out.length, err, say })), n = Buffer.alloc(4); n.writeUInt32LE(t.length); process.stdout.write(Buffer.concat([n, t, Buffer.from(out.buffer, out.byteOffset, out.byteLength)]));
  }
}
