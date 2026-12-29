// No picture waits for a shader. three writes and compiles what a thing needs in the moment it is first drawn, and everything stands still meanwhile. Here the card compiles beside the game:
//   soft     while the game runs (stage.live) a thing whose shader is not there yet is left out of the picture until it is, a few frames later; its shadow and its outline likewise. Passes over the
//            whole screen are waited for as ever, and so is everything while a tool steps the clock: a picture that was asked for has all its things in it
//            (the herds of cull.js too are waited for: their draws are recorded once, and what was left out of the record would stay away)
//   ration   shaders are written by the processor, some milliseconds each: so many in one frame, the rest in the next ones
//   keep     what was once compiled is kept, also when nothing uses it for a while: the next foe of its kind finds it
//   ahead()  compiles what is known to be coming (stage.ready)
const RATION = 5, KEEP = 600, now = () => performance.now();

// RenderObject's prototype survives the device. Install the wrapper only once and look up the current frame by renderer.
const frameKeys = new WeakMap(), wrapped = new WeakSet();
export function smooth(R) {
  const N = R._nodes, P = R._pipelines, proto = R.constructor.prototype, draw = proto._renderObjectDirect, kept = new Map(), coming = []; let left = RATION; R.frameAutoUpdate = false;      // a frame begins when stage.render says so: three's own clock would leave the bones behind whenever two pictures are drawn in one turn of the browser
  const soft = (camera, m) => R.soft && R._currentRenderBundle === null && (camera.isPerspectiveCamera || m.isShadowPassMaterial === true), get = N.getForRender, begin = proto.updateFrame; let gentle = false;
  R.updateFrame = function (dt) { left = RATION; words.clear(); begin.call(this, dt); };
  N.getForRender = function (ro) {
    if (this.get(ro).nodeBuilderState) return get.call(this, ro); const t = now(), s = get.call(this, ro), key = this.getForRenderCacheKey(ro); left -= now() - t;
    if (this.nodeBuilderCache.get(key) === s && kept.get(key) !== s) { kept.set(key, s); s.usedTimes++; if (kept.size > KEEP) { const [k, old] = kept.entries().next().value; kept.delete(k); if (!--old.usedTimes) this.nodeBuilderCache.delete(k); } } return s;
  };
  P._releasePipeline = P._releaseProgram = () => {};
  /* what goes before it was ever drawn has claimed nothing: three would let go for it all the same, and the numbers every shader shares (fog, light, time) were destroyed while the rest still drew with them */
  const B = R._bindings, free = B.deleteForRender; B.deleteForRender = function (ro) { if (this.get(ro).initialized === true) free.call(this, ro); else this.delete(ro); };
  /* to know a thing again three writes down all of its material, and that was more than half of what a new thing costs; the pieces of one body are the same words sixteen times. Within one frame they are written once */
  const O = R._objects, make = O.createRenderObject, words = new Map(); frameKeys.set(R, words); O.createRenderObject = function (...q) {
    const ro = make.apply(this, q), C = Object.getPrototypeOf(ro), full = C.getMaterialCacheKey; O.createRenderObject = make; if (wrapped.has(C)) return ro; wrapped.add(C); C.getMaterialCacheKey = function () {
      const words = frameKeys.get(this.renderer), o = this.object, m = this.material; if (!words || !o.geometry || o.isInstancedMesh || o.isBatchedMesh || o.count > 1) return full.call(this); let L = words.get(m); if (!L) words.set(m, L = new Map());
      const k = `${m.version}|${this.scene.id}|${this.context.id}|${this.clippingContextCacheKey}|${this.getGeometryCacheKey()}|${!!o.isSkinnedMesh}|${o.receiveShadow}`; let v = L.get(k); if (v === undefined) L.set(k, v = full.call(this)); return v;
    }; return ro;
  };
  P.updateForRender = function (ro) { coming.length = 0; this.getForRender(ro, gentle ? coming : null); };
  R._renderObjectDirect = function (object, material, scene, camera, lights, group, clip, pass) {
    gentle = soft(camera, material); if (gentle && left <= 0) { const ro = this._objects.get(object, material, scene, camera, lights, this._currentRenderContext, clip, pass); if (!N.get(ro).nodeBuilderState && !N.nodeBuilderCache.has(N.getForRenderCacheKey(ro))) { gentle = false; return; } }
    try { draw.call(this, object, material, scene, camera, lights, group, clip, pass); } finally { gentle = false; }
  };
  R._handleObjectFunction = R._renderObjectDirect; return R;
}

/** Compile all that is under `o` for the picture `target`, seen or not, and the steps the card reckons (`kernels`). Resolves when it is there. */
export function ahead(R, o, C, S, target, kernels) {
  const was = R.getRenderTarget(), depth = R.depth, L = []; o.traverse((q) => { if (q.visible === false) { L.push(q, 'visible', false); q.visible = true; } if (q.isBundleGroup) { L.push(q, 'isBundleGroup', true); q.isBundleGroup = false; /* what is in a bundle three would pass over */ } if (q.frustumCulled) { L.push(q, 'frustumCulled', true); q.frustumCulled = false; } });
  R.setRenderTarget(target); R.depth = target.depthBuffer; /* compileAsync asks the renderer, not the picture, whether there is a depth */ let p; try { p = o === S ? R.compileAsync(S, C) : R.compileAsync(o, C, S); } finally { R.depth = depth; R.setRenderTarget(was); for (let i = 0; i < L.length; i += 3) L[i][L[i + 1]] = L[i + 2]; } return kernels?.length ? Promise.all([p, R.compileComputeAsync(kernels)]) : p;
}
