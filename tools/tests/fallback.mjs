// Simulate a failed WebGPU startup before and after the first canvas access.
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
registerHooks({ resolve(s,c,n) {
  if (s !== './gpu/index.js') return n(s,c);
  const kit = 'export const KIT={}; export async function renderer(){throw Object.assign(new Error("init failed"),{taken:globalThis.taken})}';
  return { url: 'data:text/javascript,'+encodeURIComponent(kit), shortCircuit:true };
} });
Object.defineProperty(globalThis, 'navigator', {value:{gpu:{requestAdapter:async()=>({})}}});
const handlers = [];
globalThis.addEventListener = (_,f) => handlers.push(f);
globalThis.document = { hidden:false, addEventListener };
for (const want of [null, 'webgpu']) for (const taken of [true,false]) for (const privateMode of [true,false]) {
  globalThis.taken = taken;
  handlers.length=0;
  let state = {}, next;
  globalThis.localStorage = {
    getItem() { if (privateMode) throw Error('blocked'); return JSON.stringify(state); },
    setItem(_,s) { if (privateMode) throw Error('blocked'); state=JSON.parse(s); },
  };
  const canvas = { cloneNode:()=>({fresh:true}), replaceWith(c) { next=c; } };
  const { pick } = await import('../../src/render/gpu.js?case='+[want,taken,privateMode].join('-'));
  const gpu = await pick(canvas,want);
  assert.equal(gpu.on,false);
  assert.equal(gpu.canvas,taken ? next : canvas);
  assert.equal(!!gpu.canvas.fresh,taken);
  for (const f of handlers) f();
  assert.equal(!!state.until,!privateMode && !want && taken);
  assert.equal(state.died,undefined);
}
console.log('ok, forced and automatic graphics fallback with and without storage');
