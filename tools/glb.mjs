// The models of the game for tools that run in node: import { readGLB } from '../glb.mjs'; const { g, get } = readGLB('assets/models/bone_matron.glb'); get('POSITION'), get('indices'): tables, packed on the disk or not.
// g is the JSON (nodes, extras with the ranges, accessors with count, min, max), picture(i) the bytes of the i-th picture. The python tools have tools/forge/glb.py.
import { readFileSync } from 'node:fs'; import { inflateSync } from 'node:zlib'; import { arrays, NAME } from '../src/core/unpack.js';
const TYPES = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
export function readGLB(file) {
  const b = typeof file === 'string' ? readFileSync(file) : file, n = b.readUInt32LE(12), g = JSON.parse(b.subarray(20, 20 + n).toString()), B = b.subarray(28 + n), p = g.meshes[0].primitives[0], H = g.extensions?.[NAME], part = (i) => { const v = g.bufferViews[i], o = v.byteOffset || 0; return B.subarray(o, o + v.byteLength); };
  const accessor = (i) => { const a = g.accessors[i], T = TYPES[a.componentType], k = SIZE[a.type], w = k * T.BYTES_PER_ELEMENT, v = part(a.bufferView), st = g.bufferViews[a.bufferView].byteStride || w, out = new Uint8Array(a.count * w); for (let j = 0; j < a.count; j++) out.set(v.subarray((a.byteOffset || 0) + j * st, (a.byteOffset || 0) + j * st + w), j * w); return new T(out.buffer); };
  let all; const get = (k) => { const i = k === 'indices' ? p.indices : p.attributes[k]; if (i === undefined) return null; if (!H) return accessor(i); all ||= arrays(H, new Uint8Array(inflateSync(part(H.bufferView))), g.accessors[p.attributes.POSITION].count, 'JOINTS_0' in p.attributes); return all[k]; };
  return { g, get, picture: (i) => part(g.images[i].bufferView), size: b.length, packed: !!H };
}
