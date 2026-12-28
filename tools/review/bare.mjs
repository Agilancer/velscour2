// The game's bodies without a browser: node builds a whole hero, skeleton, weapons and motion, in half a second. No pictures, only places and turns. Chance is the same in every run; SEED=3 before the command throws other dice.
//   import { imp, hero } from '../review/bare.mjs';  const b = await hero('rogue');  b.update(1 / 60)
import { register } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { fileURLToPath, pathToFileURL } from 'node:url';
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'); const three = pathToFileURL(path.join(root, 'vendor/three/three.module.js')).href;
register('data:text/javascript,' + encodeURIComponent(`export const resolve = (s, c, n) => s === 'three' ? { url: '${three}', shortCircuit: true } : n(s, c);`));
const stub = () => new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => 0 : stub()), apply: () => stub(), construct: () => stub() });
globalThis.document ??= { createElement: () => stub(), querySelector: () => null }; globalThis.window ??= globalThis; globalThis.location ??= { search: '' }; globalThis.createImageBitmap = async () => ({ width: 1, height: 1, close() {} });
globalThis.fetch = async (u) => { const f = String(u).startsWith('file:') ? fileURLToPath(u) : path.join(root, String(u)); try { const b = fs.readFileSync(f); return { ok: true, status: 200, arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.length), json: async () => JSON.parse(b.toString()) }; } catch { return { ok: false, status: 404 }; } };
let seed = +(process.env.SEED || 7); Math.random = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };          // every run the same
export const imp = (f) => import(pathToFileURL(path.join(root, f)).href);
/** A whole hero, dressed and armed, standing at the origin. */
export async function hero(cls) { const THREE = await import('three'), { Wardrobe, ASSETS } = await imp('src/game/body.js'); ASSETS.tex = 0; return new Wardrobe({ S: new THREE.Scene(), Q: { lod: 1 }, sight: { jobs: new Set() } }).hero(cls); }
