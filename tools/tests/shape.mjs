// Reads the shape of a model without a browser: attributes, triangles, distances, box. For tests that need the mesh itself (wreck.mjs).
import { fileURLToPath } from 'node:url'; import * as THREE from '../../vendor/three/three.module.js'; import { readGLB } from '../glb.mjs';
const SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }, NAMES = { POSITION: 'position', NORMAL: 'normal', TANGENT: 'tangent', TEXCOORD_0: 'uv', _AO: 'ao' };
export function shape(name) {
  const { g, get, size } = readGLB(fileURLToPath(new URL(`../../assets/models/${name}.glb`, import.meta.url))), attr = (i, k) => new THREE.BufferAttribute(get(k), SIZE[g.accessors[i].type], !!g.accessors[i].normalized);
  const p = g.meshes[0].primitives[0], geo = new THREE.BufferGeometry(); for (const k in p.attributes) if (NAMES[k]) geo.setAttribute(NAMES[k], attr(p.attributes[k], k)); geo.setIndex(attr(p.indices, 'indices')); return { name, geo, extras: g.nodes[0].extras || {}, bytes: size };
}
