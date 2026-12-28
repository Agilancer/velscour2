// The twin of outline.js: bodies drawn once more as flat patches of colour. three moves the points itself here (bones, copies); what is added is the height of the
// ground and the depth to hold against (vZ), as in the GLSL.
import * as T from 'three/webgpu';
import { wgslFn, varying, materialReference, sampler, vec3, vec4, mat3, max, mix, uv, positionWorld, positionView, positionLocal, modelWorldMatrix, modelViewMatrix, cameraViewMatrix, screenCoordinate } from 'three/tsl';
import { upOf, node, tex } from './lib.js';

const FS = (shy, cut, ms) => wgslFn(`fn flatPatch(vZ: f32, fc: vec2f, tDepth: ${ms ? 'texture_depth_multisampled_2d' : 'texture_depth_2d'}, uC: vec3f, uP: vec4f${cut ? ', tMap: texture_2d<f32>, tMap_s: sampler, vU: vec2f' : ''}) -> vec4f {
${cut ? '  if (textureSample(tMap, tMap_s, vU).a < .5) { discard; }' : ''}
${shy ? '  let d = textureLoad(tDepth, vec2i(fc), 0); let z = uP.z * uP.w / ((uP.w - uP.z) * d - uP.w); if (z > vZ + .3) { return vec4f(uC, 1.); } return vec4f(0., 0., 0., 1.);' : '  return vec4f(uC, 1.);'} }`);

/** What belongs to one patch (its colour, its body's reach, its picture) is read from the material while it is drawn, so that all patches of a kind share one shader. From the material that draws, not from the body's: shaders are built a moment later, and by then the body has its own material back. */
const own = (name, type) => materialReference('uniforms.' + name + '.value', type), KINDS = new Map();
function kind(U, shy, cut, ms) {
  const key = `${shy}${cut}${ms}`; let k = KINDS.get(key); if (k) return k; const up = { ...tex('tUp', U.tUp), uUp: node(U.uUp) }, F = own('uFoot', 'vec3'), o = mix(modelWorldMatrix.mul(vec4(0, 0, 0, 1)).xz, F.xy, F.z), h = upOf({ ...up, p: o }), e = mat3(cameraViewMatrix).mul(vec3(0, 1, 0)), uB = own('uB', 'vec4');
  const lift = () => modelViewMatrix.mul(positionLocal).xyz.add(e.mul(h.x.add(positionWorld.xz.sub(o).clamp(-1.2, 1.2).dot(h.yz))));
  const vZ = varying(max(positionView.z, modelViewMatrix.mul(vec4(uB.xyz, 1)).z.add(e.z.mul(h.x)).add(uB.w.mul(.75).mul(modelViewMatrix.element(0).xyz.length()))), 'vZ'), tMap = cut && own('tMap', 'texture');
  k = { lift, frag: FS(shy, cut, ms)({ vZ, fc: screenCoordinate.xy, tDepth: node(U.tDepth), uC: own('uC', 'vec3'), uP: own('uP', 'vec4'), ...(cut ? { tMap, tMap_s: sampler(tMap), vU: uv() } : {}) }) }; KINDS.set(key, k); return k;
}
export function outline(U, shy, cut, ms) { const m = new T.NodeMaterial(), k = kind(U, shy, cut, ms); m.name = 'outline'; m.depthTest = m.depthWrite = false; m.side = T.DoubleSide; m.uniforms = U; m.setupPositionView = k.lift; m.fragmentNode = k.frag; return m; }
