// The picture after the picture: lit fog with a glow round every light, bloom in six steps, shock waves that bend the view, and the grade.
import * as THREE from 'three';
import { WORLD } from './surface.js';
import { LIFT, UP, UPGLSL } from './lift.js';
import { Outline } from './outline.js';
import { GPU } from './gpu.js';

const VS = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
// A single oversized triangle covers the viewport without a diagonal seam
// where adjacent fragments would run the same filter twice.
const screen = new THREE.BufferGeometry();
screen.setAttribute('position', new THREE.Float32BufferAttribute([-1,-1,0, 3,-1,0, -1,3,0], 3));
screen.setAttribute('uv', new THREE.Float32BufferAttribute([0,0, 2,0, 0,2], 2));
const triangle = new THREE.Mesh(screen); triangle.frustumCulled = false; const scene = new THREE.Scene(); scene.add(triangle); const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const pass = (name, frag, uniforms, defs = '') => GPU.on ? GPU.pass(name, uniforms, GPU.samples > 1, defs) : new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'precision highp float; varying vec2 u;\n' + defs + frag, uniforms, depthTest: false, depthWrite: false });
const NL = 14;
/** Where the picture has one sample a pixel (phones), the grade smooths its edges itself and draws the rest this much crisper. */
export const SHARP = .55;
/** The house's own grade, the same in every place and for both renderers; a mood's numbers are multiplied by it. The owner, 29 December 2026: "washed out, especially the characters", "bright on bright". Measured
 *  on frozen pictures: what lay over the heroes was the glow and the haze of the lamps (beside a shrine the darkest tenth of a hero stood at 28 of 100, without them at 7), and then the exposure lifted all of it.
 *  glow: how much of the bloom is laid over the picture (was .34); haze: the share of the light a lamp leaves in the air before it (was 1); exp: times the mood's exposure; con: added to the mood's contrast;
 *  lift: a breath of night sky on everything that lives, so that black cloth keeps its folds in the deeper picture (stage.js, wear). */
export const GRADE = { glow: .155, haze: .35, exp: .86, con: .12, lift: [.009, .010, .012] };
/** What makes whoever lives stand out, in place of a line round them (the owner, 2 January 2027: something besides the outlines "that make the players, NPCs, and enemies pop out from the background more without looking washed out").
 *  Nothing is laid over anybody. The place takes a step back (place: its light, its bright patches most; grey: how much of its colour is left); the living have a key light of their own from the eye's side (key: a true light on their own colours, so that somebody in the dark is
 *  seen too; figure: times the light that is there; both most at head and shoulders), because our moon stands behind them and left their faces in their own shadow; the moon lies along their shoulders in the colour of their own cloth (edge); a dark pool lies behind
 *  them (pools.js). Where each comes from: docs/RESEARCH.md. A mood may turn it up or down (`pop`, 1 as here, 0 none). Shader: the end of surface.js and of gpu/surface.js. Measured: tools/tests/pop.js. */
export const POP = { place: .78, grey: .82, figure: 1.5, key: .55, edge: .9, pool: 1 };
/** On pale ground (world/moods.js, PALE) everybody is darker than what they stand on already, and more light would take just that away from them: there the ground only gives up its colour. */
/** On ground as light as they are (LEVEL) the floor makes the difference. */
export const POP_LEVEL = { ...POP, place: .40 };
export const POP_PALE = { place: 1, grey: .70, figure: 1.18, key: .10, edge: .4, pool: 0 };

export class Post {
  constructor(R, q) {
    if (GPU.on) { GPU.samples = q.msaa ? 4 : 0; q = { ...q, msaa: GPU.samples }; }      // WebGPU knows one sample or four, and takes two for one
    this.R = R; this.q = q; this.lines = new Outline(q.msaa); const thin = !GPU.on && q.name !== 'high' && R.extensions.has('EXT_color_buffer_float')      /* not under WebGPU: it refuses to blend sparks into a picture without alpha */ ? { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat } : { type: THREE.HalfFloatType }, HF = { ...thin, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.main = new THREE.WebGLRenderTarget(4, 4, { ...thin, samples: q.msaa, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }); this.fog = new THREE.WebGLRenderTarget(4, 4, { ...HF, type: THREE.HalfFloatType, format: THREE.RGBAFormat }); this.chain = Array.from({ length: q.bloom }, () => new THREE.WebGLRenderTarget(4, 4, HF)); this.up = Array.from({ length: q.bloom - 1 }, () => new THREE.WebGLRenderTarget(4, 4, HF));
    this.L = Array.from({ length: NL }, () => new THREE.Vector4()); this.C = Array.from({ length: NL }, () => new THREE.Vector4()); this.W = Array.from({ length: 4 }, () => new THREE.Vector4()); this.waves = [];
    const v3 = () => ({ value: new THREE.Vector3() });
    this.mFog = pass('fog', `${UPGLSL} uniform sampler2D tDepth, tNoise; uniform mat4 uInv; uniform vec3 uEye, uHero, uFogC, uLow, uMoon, uMoonC; uniform vec4 uL[${NL}], uC[${NL}]; uniform vec4 uF; uniform float uTime, uAir; uniform int uN; uniform vec2 uPx;
      void main(){ float z = texture2D(tDepth, u - uPx).r; vec4 h = uInv * vec4(u * 2. - 1., z * 2. - 1., 1.); vec3 p = h.xyz / h.w, d = p - uEye; float L = length(d); d /= L; 
        float du = upAt(p.xz) - uUp.w, gy = p.y - du, top = uF.x + du, y0 = uEye.y, a = 0., t1 = L; float tIn = d.y < 0. ? max(0., (top - y0) / d.y) : 0.; float thick = max(0., L - tIn);                 // the layer of ground mist the ray passes through
        vec2 q = p.xz * .035 + d.xz * 2.; float n = texture2D(tNoise, p.xz * .021 + vec2(uTime * .006, uTime * .004)).r * .6 + texture2D(tNoise, p.xz * .067 - vec2(uTime * .011, 0.)).r * .4;
        float low = 1. - exp(-thick * uF.y * smoothstep(.22, .85, n) * 2.4 * (1. - smoothstep(0., max(uF.x, .0001), gy))), deep = 1. - exp(-max(0., -gy) * uF.z), far = 1. - exp(-max(0., L - uF.w) * .018); if (z >= 1.) { far *= uAir; low *= uAir; }                       // where there is a sky, it is seen
        vec3 ab = uLow; if (deep > .02 && d.y < -.02) { vec2 v1 = (uEye + d * ((-5. - y0) / d.y)).xz, v2 = (uEye + d * ((-14. - y0) / d.y)).xz; float w1 = texture2D(tNoise, v1 * .013 + uTime * vec2(.0022, .0013)).r, w2 = texture2D(tNoise, v2 * .017 - uTime * vec2(.0016, .0024) + w1 * .12).r, w3 = texture2D(tNoise, v1 * .051 + w2 * .2).r; float m1 = smoothstep(.40, .82, w1 * .72 + w3 * .28), m2 = smoothstep(.45, .85, w2); ab = uLow * (.05 + 1.05 * m1 * m1 + .55 * m2 * m2); }   // what lies under the world: slow banks of it, with black between
        a = 1. - (1. - low) * (1. - deep) * (1. - far); vec3 c = mix(uFogC, ab, deep) * a; vec3 s = vec3(0.);
        for (int i = 0; i < ${NL}; i++) { if (i >= uN) break; vec3 o = uL[i].xyz - uEye; float b = dot(o, d), c2 = dot(o, o) - b * b, w = uL[i].w, e = c2 / (uC[i].w * uC[i].w); if (e >= 1.) continue; float k = inversesqrt(max(0., c2) + w); float I = (atan((L - b) * k) + atan(b * k)) * k; s += uC[i].rgb * I * max(0., 1. - e) * max(0., 1. - e); }
        float nr = min(1., length(uEye - uHero) / 17.); s *= (.55 + .9 * n) * (1. - deep * .7) * nr * nr; s /= 1. + max(0., max(s.r, max(s.g, s.b)) - .05) * 3.2;                      // a glow round the flame, not a coloured pane before the picture
        gl_FragColor = vec4(c + s, 1. - a); }`,
    { ...UP, tDepth: { value: this.main.depthTexture }, tNoise: WORLD.tNoise, uInv: { value: new THREE.Matrix4() }, uEye: WORLD.uEye, uHero: WORLD.uHero, uFogC: { value: new THREE.Color(.02, .025, .04) }, uLow: { value: new THREE.Color(.05, .012, .01) }, uMoon: v3(), uMoonC: v3(), uL: { value: this.L }, uC: { value: this.C }, uF: { value: new THREE.Vector4(1.6, .16, .12, 26) }, uTime: WORLD.uTime, uAir: { value: 1 }, uN: { value: 0 }, uPx: { value: new THREE.Vector2() } });
    if (GPU.has('batchBloom')) this.bloom = new GPU.Bloom(R);
    if (GPU.has('shafts')) this.shafts = new GPU.Shafts(this);      // light and shade in the mist (gpu/shafts.js)
    if (GPU.on) this.deep = new GPU.Deep(this);      // where things meet, what blood mirrors, hot air (gpu/deep.js)
    this.mDown = pass('down', 'uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c = texture2D(t, u + o * px).rgb; if (!(c.r + c.g + c.b < 1e5)) c = vec3(0.); c = max(vec3(0.), c); if (first > 0.) { float m = max(c.r, max(c.g, c.b)); c *= smoothstep(.55, 2.2, m); c /= 1. + max(0., m - 12.) * .08; } return c; } void main(){ vec3 a = s(vec2(-2.,2.)), b = s(vec2(0.,2.)), c = s(vec2(2.,2.)), d = s(vec2(-2.,0.)), e = s(vec2(0.)), f = s(vec2(2.,0.)), g = s(vec2(-2.)), h = s(vec2(0.,-2.)), i = s(vec2(2.,-2.)), j = s(vec2(-1.,1.)), k = s(vec2(1.)), l = s(vec2(-1.)), m = s(vec2(1.,-1.)); gl_FragColor = vec4(e * .125 + (a + c + g + i) * .03125 + (b + d + f + h) * .0625 + (j + k + l + m) * .125, 1.); }', { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
    // Same phase-correct four-sample tent as gpu/bloom.js.
    this.mUp = pass('up', `uniform sampler2D t, t2; uniform vec2 px; uniform float k;
      void main(){
        vec2 x = u / px - .5, a = fract(x), base = floor(x) + .5;
        vec2 left = 3. - 2. * a, right = 1. + 2. * a;
        vec2 lo = (base - (1. - a) / left) * px, hi = (base + 1. + a / right) * px, w = right * .25;
        vec3 row0 = mix(texture2D(t, lo).rgb, texture2D(t, vec2(hi.x, lo.y)).rgb, w.x);
        vec3 row1 = mix(texture2D(t, vec2(lo.x, hi.y)).rgb, texture2D(t, hi).rgb, w.x);
        gl_FragColor = vec4(mix(row0, row1, w.y) * k + texture2D(t2, u).rgb, 1.);
      }`, { t: { value: null }, t2: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } });
    this.mOut = pass('out', `uniform sampler2D tMain, tFog, tBloom, tVeil, tNoise; uniform vec4 uW[4]; uniform vec3 uTint, uShade, uHurt; uniform float uAsp, uTime, uExp, uBloom, uSat, uCon, uAb, uFade, uDesat, uGrain, uVeil; uniform vec2 uHeat, uLine, uPx, uFocus; uniform sampler2D tLine, tDepth; uniform vec4 uMist;
      float peak(vec4 a){ return max(a.r, max(a.g, a.b)); }
      float lum(vec3 c){ float l = dot(max(c, vec3(0.)), vec3(.299, .587, .114)); return l / (1. + l); }
      vec4 brighter(vec4 a, vec4 b){ return peak(a) >= peak(b) ? a : b; }
      float far(vec2 p){ return uMist.z * uMist.w / (uMist.w - (uMist.w - uMist.z) * texture2D(tDepth, p).r); }
      vec4 mist(vec2 p, float z){                                                          // the mist is a smaller picture than the rest: at the edge of a man it is taken from the side the pixel is on, or a row of black steps stands beside him
        vec2 b = (floor(p * uMist.xy - .5) + .5) / uMist.xy, s = 1. / uMist.xy, q = b; vec4 d = abs(vec4(far(b - uPx), far(b + vec2(s.x, 0.) - uPx), far(b + vec2(0., s.y) - uPx), far(b + s - uPx)) - z); float n = min(min(d.x, d.y), min(d.z, d.w)); if (max(max(d.x, d.y), max(d.z, d.w)) < .05 * z) return texture2D(tFog, p);
        // Interpolate along the edge when a row or column belongs to the same surface.
        float cut = max(n, .05 * z);
        if (max(d.x, d.y) <= cut) q = vec2(p.x, b.y);
        else if (max(d.z, d.w) <= cut) q = vec2(p.x, b.y + s.y);
        else if (max(d.x, d.z) <= cut) q = vec2(b.x, p.y);
        else if (max(d.y, d.w) <= cut) q = vec2(b.x + s.x, p.y);
        else if (n == d.y) q.x += s.x; else if (n == d.z) q.y += s.y; else if (n == d.w) q += s;
        return texture2D(tFog, q); }
      void main(){ vec2 p = u, c = u - .5, eg = smoothstep(vec2(0.), vec2(.06), u) * (1. - smoothstep(vec2(.94), vec2(1.), u)); float edge = eg.x * eg.y;
        for (int i = 0; i < 4; i++) { if (uW[i].w <= 0.) continue; vec2 d = p - uW[i].xy; d.x *= uAsp; float r = length(d), k = (r - uW[i].z) / .07; float w = exp(-k * k) * uW[i].w; p -= normalize(d + 1e-5) * w * edge * .035 * vec2(1. / uAsp, 1.); }
        if (uHeat.x > 0.) p += (texture2D(tNoise, vec2(u.x * 2.4 * uAsp, u.y * 2.4 - uTime * .35)).rg - .5) * .006 * uHeat.x;
        // Full colour at the centre. Confine the lens fringe to the periphery.
        float radius2 = dot(c, c);
        vec3 m = texture2D(tMain, p).rgb;
        #ifdef AA
        {                                                                    // no extra samples in the picture (phones): edges are smoothed here along their own direction, and what is no edge is drawn a little crisper. Four taps on the corners, four along an edge
          vec2 t = uPx * 2.; vec3 nw = textureLod(tMain, p + vec2(-.5, -.5) * t, 0.).rgb, ne = textureLod(tMain, p + vec2(.5, -.5) * t, 0.).rgb, sw = textureLod(tMain, p + vec2(-.5, .5) * t, 0.).rgb, se = textureLod(tMain, p + vec2(.5, .5) * t, 0.).rgb;
          float lnw = lum(nw), lne = lum(ne), lsw = lum(sw), lse = lum(se), lm = lum(m), lo = min(lm, min(min(lnw, lne), min(lsw, lse))), hi = max(lm, max(max(lnw, lne), max(lsw, lse))), range = hi - lo, edgy = max(.035, hi * .14);
          if (range > edgy) {
            vec2 dir = vec2(-((lnw + lne) - (lsw + lse)), (lnw + lsw) - (lne + lse)); float rcp = 1. / (min(abs(dir.x), abs(dir.y)) + max((lnw + lne + lsw + lse) * .03125, .0078125)); dir = clamp(dir * rcp, vec2(-8.), vec2(8.)) * t;
            vec3 A = .5 * (textureLod(tMain, p + dir * (1. / 3. - .5), 0.).rgb + textureLod(tMain, p + dir * (2. / 3. - .5), 0.).rgb), B = A * .5 + .25 * (textureLod(tMain, p - dir * .5, 0.).rgb + textureLod(tMain, p + dir * .5, 0.).rgb); float lb = lum(B);
            m = lb < lo || lb > hi ? A : B;
          } else m = max(vec3(0.), m + (m - (nw + ne + sw + se) * .25) * AA * (1. - range / edgy));
        }
        #endif
        if (radius2 > .09 && uAb > 0.) {
          vec2 offset = c * (uAb * (1. - .8 * uFocus.y) * radius2 * smoothstep(.09, .25, radius2));
          m.r = textureLod(tMain, p + offset, 0.).r;
          m.b = textureLod(tMain, p - offset, 0.).b;
        }
        float z = far(p);
        if (uFocus.y > .001) {
          float blur = smoothstep(uFocus.x, uFocus.x + 4., z) * uFocus.y;
          if (blur > .01) {
            vec2 r = vec2(.0026 / uAsp, .0026) * blur;
            vec2 a = r * vec2(1., .45), b = r * vec2(.45, -1.);
            vec3 soft = textureLod(tMain, p + a, 0.).rgb + textureLod(tMain, p - a, 0.).rgb
                      + textureLod(tMain, p + b, 0.).rgb + textureLod(tMain, p - b, 0.).rgb;
            m = mix(m, soft * .25, .84 * blur) * (1. - .28 * blur);
          }
        }
        // The small and large glow already exist. Concentrate light near the
        // source and give the wider halo a warmer edge only around fire.
        vec4 f = mist(p, z);
        vec3 bloom = texture2D(tBloom, p).rgb, vl = texture2D(tVeil, p).rgb;
        vec3 core = max(vec3(0.), bloom - vl);
        float warm = smoothstep(.02, .38, vl.r - max(vl.g, vl.b));
        vec3 halo = bloom + .18 * core + vl * warm * vec3(.15, .04, -.06);
        // Dense sparks already contribute intense light in the main picture.
        // Ease back only their scatter, keeping the original surface visible.
        float flare = smoothstep(.75, 3., max(bloom.r, max(bloom.g, bloom.b)));
        vec3 h = max(vec3(0.), m) * f.a + f.rgb + mix(halo, bloom * .62, flare) * uBloom;
        float veil = max(vl.r, max(vl.g, vl.b)) * .7 + dot(vl, vec3(.1)); h /= 1. + max(0., veil - .16) * uVeil;                     // where a whole corner of the picture burns the eye closes a little there: the fire keeps its folds and what stands in it keeps its edge
        float vg = 1. - smoothstep(.32, 1.05, length(c * vec2(mix(1., uAsp, .35), 1.) * 1.35)) * .62; h *= vg * uExp * ${GRADE.exp.toFixed(3)}; float mx = max(h.r, max(h.g, h.b)); if (mx > 1.5) h *= (1.5 + (1. - exp((1.5 - mx) / 4.)) * 2.4) / mx;
        vec3 x = h; mat3 A = mat3(.59719,.07600,.02840, .35458,.90834,.13383, .04823,.01566,.83777), B = mat3(1.60475,-.10208,-.00327, -.53108,1.10813,-.07276, -.07367,-.00605,1.07602); x = A * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .4329510) + .238081); x = clamp(B * x, 0., 1.);
        float l = dot(x, vec3(.25, .6, .15)); x = mix(vec3(l), x, uSat * (1. - uDesat)); x = mix(x * uShade, x * uTint, smoothstep(.0, .6, l)); x = mix(vec3(.18), x, uCon + ${GRADE.con.toFixed(3)});
        float toe = max(0., uCon + ${GRADE.con.toFixed(3)} - 1.) * .18; vec3 low = max(vec3(0.), vec3(toe) - max(x, vec3(-toe))); x = max(x, vec3(-toe)) + low * low / max(4. * toe, 1e-6);      // keep the land’s shadow colours below the old black cutoff
        x = mix(x, x * vec3(1.05, .22, .18) + vec3(.16, .004, .002), min(.85, smoothstep(.10, .46, dot(c, c)) * uHurt.r * 2.));
        x = pow(clamp(x, 0., 1.), vec3(1. / 2.2)); if (uLine.x > 0.) {                                                      // the lines the player asked for (outline.js): round the whole figure, as wide as Outline.width says
          vec4 m = texture2D(tLine, p); vec2 uPx1 = 1. / vec2(textureSize(tLine, 0));
          vec4 o = brighter(brighter(texture2D(tLine, p + vec2(uLine.x, 0.)), texture2D(tLine, p - vec2(uLine.x, 0.))),
                            brighter(texture2D(tLine, p + vec2(0., uLine.y)), texture2D(tLine, p - vec2(0., uLine.y))));
          o = brighter(o, brighter(brighter(texture2D(tLine, p + vec2(uPx1.x, 0.)), texture2D(tLine, p - vec2(uPx1.x, 0.))), brighter(texture2D(tLine, p + vec2(0., uPx1.y)), texture2D(tLine, p - vec2(0., uPx1.y)))));      // the line is wider than a pixel: also from close by, or a thin blade would have a gap beside it
          float k = peak(o), here = peak(m);
          if (k > .01) {
            // Inside a crowd, ink only the lower-numbered side of a boundary. Never draw a seam between pieces of one model.
            float ink = float(m.a > .999 && o.a > .999 && here > .01 && k < .999 && k > here + .002);
            if (m.a < .999) {
              vec2 q = uLine + uPx1 * 2.;
              float slit = max(texture2D(tLine, p + vec2(q.x, 0.)).a * texture2D(tLine, p - vec2(q.x, 0.)).a, texture2D(tLine, p + vec2(0., q.y)).a * texture2D(tLine, p - vec2(0., q.y)).a);
              ink = min(1., o.a * 1.15) * (1. - m.a) * (1. - slit);
            }
            x = mix(x, o.rgb / k, ink * (1. - .84 * uFocus.y));
          } else if (here < .01) {                                                           // and a dark hair outside it, so that it holds on light and warm ground
            vec2 q = uLine + uPx1;
            float d = max(max(peak(texture2D(tLine, p + vec2(q.x, 0.))), peak(texture2D(tLine, p - vec2(q.x, 0.)))), max(peak(texture2D(tLine, p + vec2(0., q.y))), peak(texture2D(tLine, p - vec2(0., q.y)))));
            x *= 1. - .5 * min(1., d * 2.) * (1. - uFocus.y);
          }
        }
        // Anchor the fine grain to the pixel. Only the weaker component moves.
        vec3 seed = fract(gl_FragCoord.xyx * vec3(.1031, .1030, .0973));
        seed += dot(seed, seed.yzx + 33.33);
        vec2 grain = fract((seed.xx + seed.yz) * seed.zy);
        float g = .64 * (grain.x - .5) + .30 * (abs(2. * fract(grain.y + uTime * .5) - 1.) - .5);
        x += g * uGrain * (1. - l * .7); gl_FragColor = vec4(x * uFade, 1.); }`,
    { tMain: { value: this.main.texture }, tFog: { value: this.fog.texture }, tBloom: { value: null }, tNoise: WORLD.tNoise, uW: { value: this.W }, uTint: { value: new THREE.Color(1.04, 1, .94) }, uShade: { value: new THREE.Color(.92, .97, 1.08) }, uHurt: { value: new THREE.Color(0, 0, 0) }, uAsp: { value: 1 }, uTime: WORLD.uTime, uExp: { value: 1 }, uBloom: { value: GRADE.glow }, tVeil: { value: null }, uVeil: { value: 1.5 }, uSat: { value: 1.12 }, uCon: { value: 1.06 }, uAb: { value: .004 }, uFade: { value: 1 }, uDesat: { value: 0 }, uGrain: { value: .035 }, uHeat: { value: new THREE.Vector2() }, uLine: { value: new THREE.Vector2() }, uFocus: { value: new THREE.Vector2() }, tLine: { value: this.lines.mask.texture }, tDepth: { value: this.main.depthTexture }, uMist: { value: new THREE.Vector4(1, 1, .1, 100) }, uPx: this.mFog.uniforms.uPx, ...(this.deep?.on ? { tDeep: { value: this.deep.out.texture }, uDeep: { value: new THREE.Vector4(1, 1, .1, 100) } } : {}), ...(this.deep?.hot ? { uHot: { value: this.deep.hot } } : {}) }, q.msaa ? '' : `#define AA ${SHARP.toFixed(2)}\n`);
  }
  size(w, h) { this.w = w; this.h = h; this.main.setSize(w, h); this.lines.size(w, h); this.deep?.size(w, h); const k = this.q.fog; this.fog.setSize(Math.ceil(w / k), Math.ceil(h / k)); this.mFog.uniforms.uPx.value.set(.5 / w, .5 / h); let a = w, b = h; this.chain.forEach((t, i) => { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); t.setSize(a, b); if (i < this.up.length) this.up[i].setSize(a, b); }); this.mOut.uniforms.uAsp.value = w / h; }
  /** A ring that bends the picture: a world point, strength 0..1, how wide it grows (share of the screen height), seconds. */
  wave(x, y, z, k = .6, r = .5, dur = .5) { this.waves.push({ p: new THREE.Vector3(x, y, z), k, r, dur, t: 0 }); if (this.waves.length > 4) this.waves.shift(); }
  go(mat, target) {
    const R = this.R, auto = R.autoClear;
    triangle.material = mat; R.setRenderTarget(target);
    // WebGL filters replace every pixel of these colour-only intermediates.
    // WebGPU still wants loadOp=clear to discard the old attachment contents.
    if (R.isWebGLRenderer && target && !target.depthBuffer) R.autoClear = false;
    try { R.render(scene, cam); } finally { R.autoClear = auto; }
  }
  filterBloom() {
    const { chain, up } = this;
    let src = this.main;
    for (const dest of chain) {
      const U = this.mDown.uniforms;
      U.t.value = src.texture; U.px.value.set(1 / src.width, 1 / src.height);
      U.first.value = src === this.main ? 1 : 0;
      this.go(this.mDown, dest); src = dest;
    }
    for (let i = up.length - 1; i >= 0; i--) {
      const U = this.mUp.uniforms;
      U.t.value = src.texture; U.t2.value = chain[i].texture;
      U.px.value.set(1 / src.width, 1 / src.height); U.k.value = .95;
      this.go(this.mUp, up[i]); src = up[i];
    }
  }
  // The mist shader rejects a ray farther than 0.7 * reach from a lamp.
  // Cull that whole sphere in world space before filling the limited list.
  // Keep reflected lights (which can be off camera) when mirrors are enabled.
  halos(C, near, rise) {
    const sight = this.stage?.C === C && !this.deep?.S?.steps ? this.stage.sight : null;
    const list = this.visibleLights ||= [];
    let n = 0;
    for (const l of near) {
      const strength = l.halo ?? 1;
      if (!strength || !(l.r > 0) || !(l.now > 0)) continue;
      const y = l.y + (LIFT.on ? LIFT.at(l.x, l.z) : 0), radius = l.r * .7;
      if (sight && !sight.sees(l.x, y, l.z, radius + .05)) continue;
      list[n] = l;
      this.L[n].set(l.x, y - (LIFT.on ? rise : 0), l.z, l.core ?? .25);
      const e = l.now * .0042 * GRADE.haze * strength;
      this.C[n].set(l.c[0] * e, l.c[1] * e, l.c[2] * e, radius);
      if (++n === NL) break;
    }
    list.length = this.mFog.uniforms.uN.value = n;
    return list;
  }
  render(S, C, lights, dt) {
    const { R, up } = this;
    R.setRenderTarget(this.main); R.render(S, C);
    const F = this.mFog.uniforms, rise = UP.uUp.value.w;
    F.uInv.value.copy(C.matrixWorld); F.uInv.value.elements[13] -= rise; F.uInv.value.multiply(C.projectionMatrixInverse);
    const visible = this.halos(C, lights.near, rise);
    if (!this.shafts?.draw(this.stage, visible)) this.go(this.mFog, this.fog);
    this.deep?.draw(C);
    const w0 = this.w, h0 = this.h;
    if (!this.bloom?.draw(this)) this.filterBloom();
    const U = this.mOut.uniforms; U.uMist.value.set(this.fog.width, this.fog.height, C.near, C.far); if (this.deep) { this.deep.heat(C, lights); U.uDeep?.value.set(this.deep.out.width, this.deep.out.height, C.near, C.far); } if (this.lines.draw(R, C, this.main.depthTexture)) { const n = this.lines.width(w0); U.uLine.value.set(n / w0, n / h0); } else U.uLine.value.set(0, 0); U.tBloom.value = up[0].texture; U.tVeil.value = up[Math.min(2, up.length - 1)].texture; if (this.waves.length) {
      let keep = 0;
      for (const o of this.waves) if ((o.t += dt) < o.dur) this.waves[keep++] = o;
      this.waves.length = keep;
    } for (let i = 0; i < 4; i++) { const o = this.waves[i]; if (!o) { this.W[i].w = 0; continue; } const p = o.v ||= new THREE.Vector3(); p.copy(o.p); p.y += LIFT.at(p.x, p.z); p.project(C); const t = o.t / o.dur; this.W[i].set(p.x * .5 + .5, p.y * .5 + .5, o.r * (1 - (1 - t) ** 2.2), o.k * (1 - t) ** 1.3); }
    this.go(this.mOut, null);
  }
}
