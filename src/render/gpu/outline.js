// The twin of outline.js: bodies drawn once more as flat patches of colour. three moves the points itself here (bones, copies); what is added is the height of the
// ground and the depth to hold against (vZ), as in the GLSL.
import * as T from 'three/webgpu';
import { wgslFn, varying, materialReference, sampler, vec3, vec4, mat3, max, mix, uv, positionWorld, positionView, positionLocal, modelWorldMatrix, modelViewMatrix, cameraViewMatrix, screenCoordinate } from 'three/tsl';
import { upOf, node, tex } from './lib.js';

const FS = (shy, cut, ms) => wgslFn(`fn flatPatch(uC: vec3f${shy ? `, vZ: f32, fc: vec2f, tDepth: ${ms ? 'texture_depth_multisampled_2d' : 'texture_depth_2d'}, uP: vec4f` : ''}${cut ? ', tMap: texture_2d<f32>, tMap_s: sampler, vU: vec2f' : ''}) -> vec4f {
${cut ? '  if (textureSample(tMap, tMap_s, vU).a < .5) { discard; }' : ''}
${shy ? '  let d = textureLoad(tDepth, vec2i(fc), 0); let z = uP.z * uP.w / ((uP.w - uP.z) * d - uP.w); if (z > vZ + .3) { return vec4f(uC, 1.); } return vec4f(0., 0., 0., 1.);' : '  return vec4f(uC, 1.);'} }`);

/** What belongs to one patch (its colour, its body's reach, its picture) is read from the material while it is drawn, so that all patches of a kind share one shader. From the material that draws, not from the body's: shaders are built a moment later, and by then the body has its own material back. */
const own = (name, type) => materialReference('uniforms.' + name + '.value', type), KINDS = new Map();
function kind(U, shy, cut, ms, far) {
  const key = `${shy}${cut}${ms}${far}`; let k = KINDS.get(key); if (k) return k; const up = { ...tex('tUp', U.tUp), uUp: node(U.uUp) }, F = own('uFoot', 'vec3'), o = mix(modelWorldMatrix.mul(vec4(0, 0, 0, 1)).xz, F.xy, F.z), h = upOf({ ...up, p: o }), e = mat3(cameraViewMatrix).mul(vec3(0, 1, 0));
  const lift = () => modelViewMatrix.mul(positionLocal).xyz.add(e.mul(h.x.add((far ? positionWorld.xz.sub(o) : positionWorld.xz.sub(o).clamp(-1.2, 1.2)).dot(h.yz))));
  // Always-visible silhouettes need no scene depth, body bounds or
  // interpolated view depth. Keep these only for the occluded-only mode.
  const args = { uC: own('uC', 'vec3') };
  if (shy) {
    const uB = own('uB', 'vec4');
    args.vZ = varying(max(positionView.z, modelViewMatrix.mul(vec4(uB.xyz, 1)).z.add(e.z.mul(h.x)).add(uB.w.mul(.75).mul(modelViewMatrix.element(0).xyz.length()))), 'vZ');
    args.fc = screenCoordinate.xy; args.tDepth = node(U.tDepth); args.uP = own('uP', 'vec4');
  }
  if (cut) {
    args.tMap = own('tMap', 'texture'); args.tMap_s = sampler(args.tMap); args.vU = uv();
  }
  k = { lift, frag: FS(shy, cut, ms)(args) }; KINDS.set(key, k); return k;
}
export function outline(U, shy, cut, ms, far = false) { const m = new T.NodeMaterial(), k = kind(U, shy, cut, ms, far); m.name = 'outline'; m.side = T.DoubleSide; m.uniforms = U; m.setupPositionView = k.lift; m.fragmentNode = k.frag; return m; }
