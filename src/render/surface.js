// Every solid thing in the world is drawn with three.js's physical material, patched here. One patch, switched by options:
//   grid      dozens of moving lights: a 2 m grid over the view says which few reach each pixel (render/lights.js)
//   gore      blood lies on it where it lies on the ground under it (render/gore.js)
//   wounds    creatures: open wounds, blood soaked in, frost, burning, the flash of a blow, dissolving
//   fade      scenery between the camera and the hero melts into dots
//   ground    the floor: three surfaces blended by the area map, puddles, moisture
//   up        how it learns how high the ground lies under it (render/lift.js): by itself from where its foot stands, all of it alike and leaning with the slope; 'own': the geometry
//             brings it along (attribute up: height, slope along x, slope along z). What has no such attribute stands at nought. Anything else: where its foot is, as GLSL (vW.xz: every point for itself)
// The numbers in WORLD are shared by every material; they change once a frame.
import * as THREE from 'three';
import { GPU } from './gpu.js';
import { UP, UPGLSL } from './lift.js';

export const WORLD = {
  tGrid: { value: null }, tLights: { value: null }, uGrid: { value: new THREE.Vector4(0, 0, 32, 2) },      // corner x, z; cells; cell size
  tGore: { value: null }, uGore: { value: new THREE.Vector4(64, 1 / 2048, 1, 0) },                         // metres across, texel, on, -
  tNoise: { value: null }, uTime: { value: 0 }, uHero: { value: new THREE.Vector3() }, uEye: { value: new THREE.Vector3() }, uFade: { value: 1 }, uTops: { value: new THREE.Vector2(0, 0) },
  tArea: { value: null }, uArea: { value: new THREE.Vector4(0, 0, 1, 1) }, uWet: { value: .35 }, uBloodCol: { value: new THREE.Color(.225, .007, .005) }, uBloodK: { value: 1 }, uLift: { value: new THREE.Color(0, 0, 0) }, uFill: { value: 1 },
  uPop: { value: new THREE.Vector4(1, 1, 1, 0) },                                                          // how whoever lives is told from what stands about (POP in render/post.js): light and colour of the place, light of the figures, the moon along their edge
  uPopC: { value: new THREE.Color(.6, .7, 1) }, uPopD: { value: new THREE.Vector3(-.4, .8, -.3) }, uPopL: { value: new THREE.Color(0, 0, 0) },                                                          // the colour of that edge, where it comes from, and the lamp that only the living have
  uRim: { value: new THREE.Color(.13, .15, .20) }, uWarp: { value: 0 }, uSeen: { value: new THREE.Vector4(0, 0, 1, 0) },                                  // where the hero stands on the screen: x y radius in pixels, how far from the eye
  uBreath: { value: new THREE.Vector4() },                                                                 // a place that breathes: where in the breath it is, how hard its heart has just struck, and where that heart lies (world/build.js, `alive`)
};

const COMMON = /* glsl */`
uniform highp sampler2D tGrid, tLights; uniform sampler2D tGore, tNoise; uniform vec4 uGrid, uGore; uniform float uTime, uFade, uWet, uBloodK; uniform vec3 uHero, uEye, uBloodCol, uRim, uLift, uPopC, uPopD, uPopL; uniform vec4 uPop; uniform vec2 uTops;
varying vec3 vW; varying vec3 vWN; varying float vUp; uniform vec4 uUp;
float n1(vec2 p) { return texture2D(tNoise, p).r; }
float bayer(vec2 p) { ivec2 q = ivec2(p) & 3; int i = q.x + q.y * 4; const float b[16] = float[16](0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.); return (b[i] + .5) / 16.; }
`;

const GRID = /* glsl */`
#ifdef USE_GRID
{ vec2 gc = (vW.xz - uGrid.xy) / uGrid.w; 
  if (gc.x >= 0. && gc.y >= 0. && gc.x < uGrid.z && gc.y < uGrid.z) {
    IncidentLight pl; pl.visible = true; float Es = 0.; vec3 d0 = reflectedLight.directDiffuse, s0 = reflectedLight.directSpecular;
    for (int k = 0; k < GRID_TEX; k++) {
      vec4 ids = floor(texelFetch(tGrid, ivec2(int(gc.x), int(gc.y) + k * int(uGrid.z)), 0) * 255. + .5);
      for (int j = 0; j < 4; j++) {
        int id = int(ids[j]); if (id == 0) break;
        vec4 a = texelFetch(tLights, ivec2(id - 1, 0), 0), b = texelFetch(tLights, ivec2(id - 1, 1), 0); vec3 d = a.xyz - vW; float r2 = dot(d, d), q = r2 * a.w * a.w; if (q >= 1.) continue;       // a.w = 1 / radius
        float w = 1. - q; pl.color = b.rgb * (w * w / (1. + r2 * b.w)); vec3 L = d / sqrt(max(r2, 1e-4)); Es += max(pl.color.r, max(pl.color.g, pl.color.b)) * max(0., dot(L, normalize(vWN))); pl.direction = normalize((viewMatrix * vec4(L, 0.)).xyz);
        #ifdef WRAP_LIGHT
          float nl = dot(L, normalize(vWN)); reflectedLight.indirectDiffuse += pl.color * diffuseColor.rgb * max(0., .5 - abs(nl)) * .22;      // a little bleeds round the edge of living things
        #endif
        RE_Direct(pl, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
      }
    }
    float knee = 1. / (1. + max(0., Es - 2.2) * .20); reflectedLight.directDiffuse = mix(d0, reflectedLight.directDiffuse, knee); reflectedLight.directSpecular = mix(s0, reflectedLight.directSpecular, sqrt(knee));      // twenty candles in a heap light a wall, they do not bleach it
  }
}
#endif
`;

const FRAG_MAP = /* glsl */`
float gGore = 0., gWet = 0., gHoar = 0., gGlow = 0., gCoat = 0., gRub = 1., gSlime = 0., gEye = 0., gBone = 0., gDome = 0.; vec2 gGoreN = vec2(0.); vec3 gWobble = vec3(0.);
#ifdef USE_FADE
{ vec3 toE = uEye - uHero; float L = length(toE); vec3 u = toE / L, q = vW - uHero + vec3(0., vUp - uUp.w - 1., 0.); float t = dot(q, u); 
  #ifdef USE_ROOF
    if (vRoof > .02 && vP.y > ROOF_FROM && vRoof * uFade * .97 > bayer(gl_FragCoord.xy)) discard;      // a roof goes as one piece: nobody looks for himself through a hole that wanders
  #endif
  if (uTops.y > 0. && smoothstep(uTops.x, uTops.y, vW.y) > bayer(gl_FragCoord.xy)) discard;      // kit.tops: what is higher than this goes out into the dark, so that nobody sees where a trunk has been cut off
  if (t > .9 && vW.y > .55 && vUp > uUp.w - 6.) { float d = length(q - u * t), k = smoothstep(2.6, 1.5, d) * smoothstep(.9, 2.2, t) * uFade * smoothstep(.5, 1.3, vW.y); if (k * .9 > bayer(gl_FragCoord.xy)) discard; } }
#endif
#ifdef USE_GORE
{ vec3 wn = normalize(vWN); float up = smoothstep(.15, .7, wn.y), h = max(0., vW.y); vec2 q = vW.xz + wn.xz * (.12 + .35 * (1. - up)); vec2 gu = q / uGore.x;
  vec4 g = texture2D(tGore, gu); float side = (1. - up) * smoothstep(1.7, .1, h + n1(vW.xz * .4 + vW.y * .13) * .9), a = g.r * mix(side * .85, 1., up) * smoothstep(2.6, .4, h);
  float dn = max(0., -vW.y - .06); if (dn > 0.) { vec2 al = vec2(vW.x + vW.z, vW.x - vW.z) * 1.7; a *= smoothstep(.10, -.04, dn / (.25 + 2.4 * pow(n1(al), 2.)) - .9) * mix(1., .0, up * step(.5, dn)); }      // over the edge of a hole it only runs down in streaks
  float e = n1(vW.xz * .9 + vW.y * .37) * .55 + n1(vW.xz * 3.1) * .25; a = smoothstep(.10 + e * .34, .34 + e * .42, a);
  gGore = a; gWet = a * (.35 + .65 * g.g);
  #ifdef GROUND
    float p = uGore.y * 1.3; gGoreN = vec2(texture2D(tGore, gu + vec2(p, 0.)).r - g.r, texture2D(tGore, gu + vec2(0., p)).r - g.r) * 2.6 + (vec2(n1(vW.xz * .52), n1(vW.zx * .47 + .3)) - .5) * .30 * g.r;      // it stands a little proud of the stone, and its skin is never flat
  #endif
  float lay = n1(vW.xz * .21) * .62 + n1(vW.xz * .83 + .4) * .38, deep = smoothstep(.30, .86, g.r * (.42 + 1.05 * lay)) * (.35 + .65 * up); vec3 bl = mix(vec3(.085, .016, .009), uBloodCol, smoothstep(.15, .75, g.g)) * mix(1.05, .20, deep) * (.72 + .5 * diffuseColor.r) * (.8 + .5 * n1(vW.xz * 1.7)); diffuseColor.rgb = mix(diffuseColor.rgb, bl, a * mix(.80, .985, deep)); }      // thin at the rim, where the stone shows through; nearly black where it stands deep; brown when it is old
#endif
#ifdef SLIME
{ // what is blue on him is not skin. It is thick, it is dirty, something drowned in it, and that is what looks out
  gSlime = smoothstep(.03, .13, diffuseColor.b - max(diffuseColor.r, diffuseColor.g) * 1.25);
  if (gSlime > 0.) {
    vec3 q = vP + vec3(0., uTime * .010, 0.); float a1 = n1(q.xy * 9. + q.z * 7.), a2 = n1(q.zy * 23. + q.x * 17.), a3 = n1(q.xz * 41. + q.y * 57.), murk = a1 * .55 + a2 * .30 + a3 * .15;
    vec3 body = mix(vec3(.0025, .012, .030), vec3(.006, .085, .170), smoothstep(.28, .72, murk)); body = mix(body, vec3(.030, .060, .022), smoothstep(.62, .80, a2) * .55);   // ink, then water, then pond
    float strand = smoothstep(.055, .0, abs(n1(vec2(q.x * 30. + q.z * 26., q.y * 5.)) - .5)); body = mix(body, vec3(.085, .006, .010), strand * .75);                        // what is left of his veins
    vec3 ro = vP - uSkull, rd = normalize(vRd); float bone = 0., front = 0.;
    if (dot(ro, ro) < .040 && ro.y > -.14) {                                    // the drowned man's skull is really in there: the eye goes in through the slime until it strikes bone
      float t = .004, d = 1.; for (int i = 0; i < 22; i++) { d = drowned(ro + rd * t); if (d < .0012 || t > .21) break; t += max(d * .85, .0016); }
      vec3 p = ro + rd * t; vec2 h = vec2(.0016, 0.);
      if (d < .004) {
        vec3 n = normalize(vec3(drowned(p + h.xyy) - d, drowned(p + h.yxy) - d, drowned(p + h.yyx) - d) + 1e-6); float lit = .20 + .95 * max(0., dot(n, vec3(.32, .74, .59))), old = n1(p.xy * 11. + p.z * 7.), pit = n1(p.zy * 47. + p.x * 31.), hol = smoothstep(.0, .010, drowned(p + n * .012));
        float mouth = smoothstep(-.056, -.062, p.y) * smoothstep(-.098, -.090, p.y) * step(.030, p.z), bite = -.0765 - .010 * uGape, upr = step(bite, p.y), ta = atan(p.x, p.z + .012) * 4.6 + (upr > .5 ? 0. : .45), ti = floor(ta), th = fract(sin(ti * 12.9 + upr * 4.7) * 43.7), al = upr > .5 ? (-.0575 - p.y) / (-.0575 - bite) : (p.y + .0965) / (bite + .0965);   // nine long teeth above, nine below, each its own length, a black gap between, and two are gone
        float gap = max(smoothstep(-.05, .03, abs(fract(ta) - .5 + (th - .5) * .10) - mix(.45, .27, al * al)), smoothstep(-.06, .04, al - .70 - .30 * th)); if ((upr > .5 && ti == 1.) || (upr < .5 && ti == -2.)) gap = 1.;
        vec3 ivory = mix(vec3(.50, .47, .30), vec3(.21, .17, .075), smoothstep(.40, .75, old)) * (.70 + .55 * pit); ivory = mix(ivory, mix(vec3(.26, .16, .06), vec3(.66, .60, .40), smoothstep(.05, .55, al)), mouth * .8) * (1. - mouth * gap * .94); ivory *= lit * (.10 + .90 * hol) * .82;
        gDome = smoothstep(.020, .044, p.y + (a2 - .5) * .016); float runs = smoothstep(.50, .66, n1(vec2(atan(p.x, p.z) * 3.1 + 7., p.y * 7. - uTime * .02))) * smoothstep(-.02, .05, p.y);                     // above the brow the bone has lain in it longest: it is as blue as the ditch, and thick runs of slime go over it, so that from above he is no man in a helmet
        ivory = mix(ivory, vec3(.010, .062, .088) * (.35 + .75 * lit) * (.55 + .75 * pit), gDome * .95);
        bone = exp(-max(0., t - .012) * 17.) * (1. - runs * .80); front = 1.; body = mix(body, ivory, bone * .94); }
      float e2 = 9.; for (int k = 0; k < 2; k++) { vec3 o = vec3(k == 0 ? .0285 : -.0285, .000, .040) - ro; float s = dot(o, rd); if (s > 0. && s < t + .012) e2 = min(e2, length(o - rd * s)); } gEye = .75 * exp(-e2 * e2 * 52000.) + .05 * exp(-e2 * e2 * 2600.); }
    gBone = bone * gSlime;
    { vec3 m = ro + rd * .022; float grit = smoothstep(.74, .80, n1(m.xy * 38. + m.z * 29.)) * (1. - bone); body = mix(body, vec3(.030, .020, .010), grit * .7); }      // leaves, grit, what a ditch has in it, a finger deep
    float bub = smoothstep(.80, .86, n1(vP.xy * 62. + vP.z * 40. + vec2(0., -uTime * .55))) * (1. - bone * .7); body += vec3(.012, .055, .075) * bub;
    diffuseColor.rgb = mix(diffuseColor.rgb, body, gSlime); gWobble = vec3(a1 - .5, a2 - .5, a3 - .5) * gSlime;
  } }
#endif
#ifdef USE_WOUNDS
if (uCoat.a > 0.) {                                                              // another skin over the same shape: gilt, verdigris, wax, char. Where a hand would rub it is one colour, in the hollows and underneath another, and what was carved still shows
  vec3 q = vP * uCoatM.z; float l0 = dot(diffuseColor.rgb, vec3(.30, .55, .15)), a1 = n1(q.xy * .9 + q.z * .7), a2 = n1(q.zy * 3.1 + q.x * 2.3), a3 = n1(q.xz * 9.7 + q.y * 7.1); gRub = mix(1., smoothstep(.36, .62, a1 * .50 + a2 * .34 + a3 * .16 + vWN.y * .07), uCoat2.a);
  gCoat = uCoat.a * mix(1., .86, a3); diffuseColor.rgb = mix(diffuseColor.rgb, mix(uCoat2.rgb, uCoat.rgb, gRub) * (.22 + 1.35 * sqrt(l0)) * (.78 + .44 * a2), gCoat); }
{ float nz = n1(vP.xy * 1.7 + vP.z * .9), nf = n1(vP.zy * 6.1 + vP.x * 2.3), w = 0.;
  for (int i = 0; i < 4; i++) { float d = length(vP - uWound[i].xyz) / max(uWound[i].w, 1e-3); w = max(w, uWound[i].w > 0. ? smoothstep(1., .55, d + (nz - .5) * .9) : 0.); }
  float soak = smoothstep(1. - uBlood * .95, 1.18 - uBlood * .75, nz * .72 + nf * .34 + max(0., .35 - vP.y * .16) * uBlood);
  if (uVast.x > 0.) { vec3 b = vP * uVast.x; soak = smoothstep(1. - uBlood * .75, 1.10 - uBlood * .60, n1(b.xy * .8 + b.z * .3) * .6 + n1(b.zy * 1.9 + b.x * .7) * .4) * (1. - smoothstep(uVast.y, uVast.z, vP.y)); }      // somebody as big as a house: stains a hand's breadth to an arm's length wide, whole, from below upwards; none above uVast.z (a roof, a face)
  vec3 meat = mix(vec3(.20, .008, .006), vec3(.46, .05, .035), nf) * (.55 + .8 * nz); diffuseColor.rgb = mix(diffuseColor.rgb, meat, w); float was = dot(diffuseColor.rgb, vec3(.33)), run = uVast.x > 0. ? n1(vP.xy * uVast.x * 1.3 + vP.z * uVast.x) : n1(vec2(vP.x * 9. + vP.z * 7., vP.y * 1.3)); diffuseColor.rgb = mix(diffuseColor.rgb, uBloodCol * (.10 + .26 * nf + .55 * min(was, .5)) * mix(.40, 1.1, smoothstep(.35, .7, run)), soak * .86 * (1. - w)); gWet = max(w, soak * (.45 + .4 * smoothstep(.4, .7, run))); gGore = w;   // it lies in the folds, it has run downward, and what it lies on still shows
  gHoar = uIce * smoothstep(.2, .75, nz * .6 + nf * .3 + uIce * .5); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .68, .92) * (.6 + .5 * nf), gHoar * .8);
  if (uGone > 0.) { float k = nz * .7 + nf * .3 - uGone * 1.15 + .02; if (k < 0.) discard; gGlow = smoothstep(.10, 0., k); }
  #ifdef USE_FLESH
    if (!gl_FrontFacing) { diffuseColor.rgb = meat * 1.15; gGore = 1.; gWet = 1.; }
  #endif
}
#endif
#ifdef OPEN
  if (!gl_FrontFacing) { diffuseColor.rgb = diffuseColor.rgb * .40 + vec3(.0060, .0052, .0046); }                                          // the inside of a coat: its own cloth, out of the light, never a hole
#endif
`;

const FRAG_ROUGH = /* glsl */`
#ifdef USE_GORE
  roughnessFactor = mix(roughnessFactor, mix(.42, .17, gWet), gGore); metalnessFactor *= 1. - gGore;
#endif
#ifdef USE_WOUNDS
  { float soft = 1. - smoothstep(.22, .62, metalnessFactor); roughnessFactor = mix(max(roughnessFactor, .30), .80 + .16 * roughnessFactor, soft); }    // wool, hair, leather and wood do not shine; only metal, wounds and what is wet do
  roughnessFactor = mix(roughnessFactor, mix(.86, uCoatM.y * (.65 + .6 * roughnessFactor), gRub), gCoat); metalnessFactor = mix(metalnessFactor, uCoatM.x * gRub, gCoat);
  roughnessFactor = mix(roughnessFactor, .22, gWet * .85); metalnessFactor *= 1. - gWet * .85; roughnessFactor = mix(roughnessFactor, .25, gHoar); metalnessFactor *= 1. - gHoar;
#endif
#ifdef SLIME
  roughnessFactor = mix(roughnessFactor, .24 + .08 * gDome, gSlime); metalnessFactor *= 1. - gSlime;
#endif
#ifdef OPEN
  if (!gl_FrontFacing) { roughnessFactor = .94; metalnessFactor = 0.; }
#endif
`;

/** A rag is so thin that both its sides share their points, and what is averaged there may look out at the back: a lamp behind it then shines through as if off polished steel, or the cloth is black. Such a normal is folded over to our side of its own face. */
const FRAG_TURN = /* glsl */`
{ vec3 own = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); float off = dot(normal, own); if (off < 0.) normal -= 2. * off * own; }
`;

const FRAG_OUT = /* glsl */`
#ifdef SLIME
  { float nv = abs(dot(normal, normalize(vViewPosition))), thin = pow(1. - nv, 2.2), lit = min(1., dot(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse, vec3(.33)) * 7. + .30); { vec3 a = reflectedLight.indirectSpecular, b = reflectedLight.directSpecular; outgoingLight -= gSlime * (a * .74 + max(b - vec3(.22, .30, .34) * (1. - .72 * gDome), 0.) * mix(.82, .96, gDome)); }      // he is wet, not a mirror: one broad gleam, no picture of the sky on his crown
    outgoingLight += gSlime * (vec3(.006, .110, .220) * thin * mix(1.3, .5, gBone) * lit + vec3(.004, .030, .055) * (.5 + gWobble.x)); outgoingLight += gSlime * gEye * vec3(1.2, 4.2, 5.2) * (.82 + .18 * sin(uTime * 5.3)); }   // the edges let the light through, and the eyes have their own
#endif
#ifdef USE_GORE
  { vec3 sp = reflectedLight.directSpecular; float l = max(sp.r, max(sp.g, sp.b)), rip = n1(vW.xz * 2.3 + vW.y) * .6 + n1(vW.xz * 7.7) * .4;                 // blood shines in edges and beads, never as a white sheet
    vec3 keep = min(sp, vec3(.16, .030, .026)) + vec3(.95, .62, .56) * smoothstep(2.2, 9., l) * smoothstep(.62, .76, rip) * .55; vec3 sky = reflectedLight.indirectSpecular; float sl = max(sky.r, max(sky.g, sky.b)); vec3 still = vec3(.115, .0125, .0100) * min(1., sl * 1.6) + vec3(.52, .36, .33) * smoothstep(.10, .55, sl) * smoothstep(.66, .80, rip) * .30; outgoingLight += (keep - sp + still - sky) * gGore + vec3(.050, .0016, .0012) * gGore;
    #ifndef USE_WOUNDS
      outgoingLight *= mix(1., uBloodK, gGore);      // on pale ground it is as dark as it is, not as bright as it has to be on black stone (a mood says so: blood, bloodK)
    #endif
  }                 // and stays red whatever colour the lamps are
  #ifndef GROUND
    if (uBloodK < 1.) { float red = smoothstep(4., 8., diffuseColor.r / max(.003, max(diffuseColor.g, diffuseColor.b))) * smoothstep(.015, .05, diffuseColor.r) * (1. - gGore); outgoingLight = max(outgoingLight - (reflectedLight.indirectSpecular + reflectedLight.directSpecular * .6) * red, 0.) * mix(vec3(1.), vec3(1.25, .55, .40), red); }      // blood painted on a thing: under a blue sky it turned violet
  #endif
#endif
#ifdef USE_WOUNDS
  { vec3 sp = reflectedLight.directSpecular; float l = max(sp.r, max(sp.g, sp.b)); vec3 keep = min(sp * vec3(1., .42, .38), vec3(.26, .075, .062)) + vec3(.85, .58, .52) * smoothstep(1.8, 9., l) * .55; outgoingLight += (keep - sp - reflectedLight.indirectSpecular * vec3(.45, .80, .82)) * gWet; }
  { vec3 sp = reflectedLight.directSpecular; float l = max(sp.r, max(sp.g, sp.b)); if (l > 1.1) outgoingLight -= sp * (1. - (1.1 + .45 * (1. - exp((1.1 - l) * .5))) / l) * (1. - gWet) * (1. - gSlime); }      // an edge that tips into the light shines like steel, not like a lamp
  { vec3 vv = normalize(vViewPosition); float nv = dot(normalize(vNormal), vv), ng = abs(dot(normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))), vv)), fr = pow(max(0., 1. - abs(nv)), 3.6) * step(.0, vWN.y + .35) * (1. - smoothstep(.28, .66, ng));      // along the outline of the body, not along every fold of its cloth or lock of its hair: there the face itself looks at us, only its bent normal does not
    #ifdef OPEN
      if (!gl_FrontFacing) { fr = 0.; outgoingLight = max(outgoingLight - reflectedLight.indirectSpecular - reflectedLight.directSpecular, 0.) * .8; }      // the inside of a rag has no shine of its own
    #endif
    outgoingLight += uLift * min(1., uRimK) * (.62 + .38 * vWN.y) * (1. - gWet * .5);      // a black coat is never quite black where there is a sky (a mood says so: lift)
    outgoingLight += uRim * uRimK * fr * (1. - gWet * .75) * (.28 + 1.18 * smoothstep(-.24, .72, vWN.y));
    outgoingLight += uTint * (fr * 1.6 + .12); outgoingLight += uEdge * gGlow * 6.; outgoingLight = mix(outgoingLight, uFlash.rgb, uFlash.a * (.35 + .65 * fr)); }
#endif
#ifdef USE_WOUNDS
  { float alive = clamp(uRimK, 0., 1.); vec3 pv = normalize(vViewPosition), pn = normalize(vNormal); float to = dot(normalize(vWN), uPopD), e = 1. - clamp(abs(dot(pn, pv)), 0., 1.), band = smoothstep(.30, .88, e) * smoothstep(-.10, .55, to);
    #ifdef OPEN
      if (!gl_FrontFacing) band = 0.;
    #endif
float hl = dot(outgoingLight, vec3(.25, .6, .15)), tall = smoothstep(0., 1.5, vW.y), key = smoothstep(-.15, .85, dot(normal, vec3(-.41, .62, .67))), brake = 1. - smoothstep(.20, .44, hl), more = (uPop.z - 1.) * (key * (.55 + .90 * tall) * brake - .16 * (1. - key));
    vec3 li = outgoingLight / (diffuseColor.rgb + .06); float hi = max(li.r, max(li.g, li.b)), hot = smoothstep(.55, .88, 1. - min(li.r, min(li.g, li.b)) / max(hi, .001)) * alive * (1. - smoothstep(.45, 1., hl));      // brake: whoever is pale already gets nothing (chalk). hot: one strongly coloured lamp (a guardian's red) makes one lump of a body
    outgoingLight = mix(outgoingLight, diffuseColor.rgb * dot(li, vec3(.25, .6, .15)) * 1.25, .38 * hot);      // there a part of the light turns plain, and his own lamp comes in whatever else falls on him
    outgoingLight = max(vec3(0.), mix(vec3(hl), outgoingLight, mix(uPop.y, 1. + (uPop.z - 1.) * (.12 + .30 * tall), alive))) * mix(uPop.x, 1. + more, alive) + uPopL * diffuseColor.rgb * key * (.25 + .75 * tall) * max(1. - smoothstep(.06, .34, hl), .8 * hot * brake) * alive * (1. - .6 * gWet);      // a lamp of their own, from the left above the eye: whoever lives takes more of the light that is there, most at head and shoulders, nothing at the boots, and the side turned away stays dark. A multiple, never a veil, so black stays black; what is pale already gets next to nothing
    outgoingLight += uPopC * (diffuseColor.rgb * 1.6 + .10) * band * uPop.w * alive * (.15 + .85 * brake) * (1. - gWet * .5); }      // and the moon lies along his shoulders, in the colour of his own cloth
#else
  { float pl = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)), own = smoothstep(.45, 1.6, pl), gl = dot(outgoingLight, vec3(.25, .6, .15)); outgoingLight = mix(vec3(gl), outgoingLight, mix(uPop.y, 1., own)) * mix(mix(sqrt(uPop.x), uPop.x, smoothstep(.004, .028, gl)) / (1. + (1. - uPop.x) * 10. * max(0., gl - .08)), 1., own); }      // the place steps back: a little darker, a little greyer, its bright patches most of all, so that it is softer than who stands on it; what is nearly black already is spared half of it, and what burns in it burns as before
#endif
`;

/** `far`: the slope under his feet counts for the whole length of what he holds. A body is only followed for 1.2 m, and a lance of 2.5 m that was cut off there too broke by the angle of the stair, half a metre at its point; straight on, it stays straight and in both his hands. */
/** `up` for what somebody holds: it goes up with the ground under his feet, not with the ground under his hand; at the edge of a stair the two are not the same, and the thing would leave the fist. uFoot (its owner keeps it, game/body.js): where he stands, and 1 while he holds it. */
export const HELD = { far: true, up: 'mix(uo.xz, uFoot.xy, uFoot.z)', vertHead: 'uniform vec3 uFoot;', gpu: { up: (t, at) => { const f = t.reference('material.userData.u.uFoot.value', 'vec3'); return t.mix(t.modelWorldMatrix.mul(at.inst.mul(t.vec4(0, 0, 0, 1))).xz, f.xy, f.z); } } };
/** opts: grid (lights per cell / 4, default 1), gore, wounds, fade, ground, ao (vertex shade), glow (emissive strength), flesh, wrap */
export function surface(mat, opts = {}) {
  const o = { grid: surface.gridTex, gore: false, wounds: false, fade: false, ground: false, ao: false, flesh: false, wrap: false, ...opts }, own = {};
  if (o.wounds) Object.assign(own, { uWound: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 0)) }, uBled: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 1, 0)) }, uBlood: { value: 0 }, uVast: { value: new THREE.Vector3(0, 0, 0) }, uIce: { value: 0 }, uGone: { value: 0 }, uFlash: { value: new THREE.Vector4(1, .9, .8, 0) }, uTint: { value: new THREE.Color(0, 0, 0) }, uEdge: { value: new THREE.Color(1, .25, .04) }, uRimK: { value: 1 }, uCoat: { value: new THREE.Vector4(1, 1, 1, 0) }, uCoat2: { value: new THREE.Vector4(0, 0, 0, 0) }, uCoatM: { value: new THREE.Vector3(0, 1, 3) }, uFoot: { value: new THREE.Vector3() } });
  if (o.uniforms) Object.assign(own, o.uniforms);
  if (o.slime) own.uSkull = { value: o.slime.isVector3 ? o.slime : new THREE.Vector3(.004, o.slime, .012) };
  const D = mat.defines = { ...(mat.defines || {}), ...(o.defines || {}) }; if (o.grid) { D.USE_GRID = 1; D.GRID_TEX = o.grid; } if (o.gore) D.USE_GORE = 1; if (o.wounds) D.USE_WOUNDS = 1; if (o.fade) D.USE_FADE = 1; if (o.ground) D.GROUND = 1; if (o.flesh) D.USE_FLESH = 1; if (o.wrap) D.WRAP_LIGHT = 1; if (o.ao) D.VERT_AO = 1; if (o.slime) D.SLIME = 1; if (o.open) D.OPEN = 1;
  const key = JSON.stringify([o.grid, o.gore, o.wounds, o.fade, o.ground, o.ao, o.flesh, o.wrap, !!o.slime, !!o.open, o.up || '', o.key || '']); mat.customProgramCacheKey = () => key;
  mat.userData.u = own; if (GPU.on) return GPU.surface(mat, o, key);
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, WORLD, own, UP);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      varying vec3 vW; varying vec3 vWN; varying vec3 vP; varying float vUp;
      ${o.up === 'own' ? 'attribute vec3 up; uniform vec4 uUp;' : UPGLSL}
      #ifdef SLIME
        varying vec3 vN0, vRd;
      #endif
      #ifdef VERT_AO
        attribute float ao; varying float vAo;
      #endif
      ${o.vertHead || ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vP = position;
      #ifdef SLIME
        vN0 = normal;
      #endif
      #ifdef VERT_AO
        vAo = ao;
      #endif
      ${o.vert || ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 wq = vec4(transformed, 1.); vec3 wn = objectNormal;
        #ifdef USE_INSTANCING
          wq = instanceMatrix * wq; wn = mat3(instanceMatrix) * wn;
        #endif
        vW = (modelMatrix * wq).xyz; vWN = mat3(modelMatrix) * wn; 
        { vec4 uo = vec4(0., 0., 0., 1.);
        #ifdef USE_INSTANCING
          uo = instanceMatrix * uo;
        #endif
        uo = modelMatrix * uo; ${o.up === 'own' ? 'vUp = up.x + dot(up.yz, vW.xz - uo.xz);' : `vec2 uf = ${o.up || 'uo.xz'}; vec4 uh = upOf(uf); vUp = uh.x + dot(${o.far ? 'vW.xz - uf' : 'clamp(vW.xz - uf, -1.2, 1.2)'}, uh.yz);`} }
        mvPosition.xyz += mat3(viewMatrix) * vec3(0., vUp, 0.); gl_Position = projectionMatrix * mvPosition; }
      #ifdef SLIME
        vRd = (vW + vec3(0., vUp, 0.) - cameraPosition) * mat3(modelMatrix);
        #ifdef USE_SKINNING
          vRd = vRd * mat3(skinMatrix);                                         // the way the eye looks, as the body sees it that has not moved
        #endif
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${COMMON}
      varying vec3 vP;
      #ifdef SLIME
        varying vec3 vN0, vRd; uniform vec3 uSkull;
        #define uGape (.5 + .5 * sin(uTime * .9) * sin(uTime * .37 + 1.))
        float egg(vec3 p, vec3 r) { float k = length(p / r); return k * (k - 1.) / max(length(p / (r * r)), 1e-4); }
        float cup(float a, float b, float k) { float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
        /** A skull, in metres from between its eyes, looking along +z. Its jaw hangs, and now and then it says something. */
        float drowned(vec3 p) { p = p * 1.07 + vec3(0., 0., .006);
          float x = abs(p.x); vec3 q = vec3(x, p.yz); float d = egg(q - vec3(0., .034, -.018), vec3(.0600, .0600, .0760)); d = cup(d, egg(q - vec3(0., -.026, .026), vec3(.0390, .0460, .0400)), .016); d = cup(d, egg(q - vec3(.0390, -.026, .030), vec3(.0170, .0085, .0270)), .010); d = cup(d, egg(q - vec3(.0240, .0200, .0540), vec3(.0230, .0070, .0110)), .008);
          d = -cup(-d, egg(q - vec3(.0285, -.0010, .0560), vec3(.0205, .0185, .0330)), .004); d = -cup(-d, max(egg(vec3(x, p.y + .038, p.z - .062), vec3(.0125, .0190, .0260)), x * .8 + p.y * .5 + .0095), .002); d = -cup(-d, egg(q - vec3(.0420, -.048, .034), vec3(.0120, .0150, .0220)), .006);
          vec3 j = q; float g = uGape * .22; j.y += .012 * uGape; j.yz += vec2(-g, g) * (q.zy - vec2(-.010, -.040)) * vec2(.35, .0); float w = max(egg(j - vec3(0., -.0900, .0180), vec3(.0430, .0170, .0500)), -egg(j - vec3(0., -.0860, .0000), vec3(.0310, .0300, .0480))); w = min(w, egg(j - vec3(.0410, -.0600, -.0060), vec3(.0060, .0300, .0110))); return min(d, w); }
      #endif
      #ifdef VERT_AO
        varying float vAo;
      #endif
      #ifdef USE_WOUNDS
        uniform vec4 uWound[4]; uniform vec4 uFlash, uCoat, uCoat2; uniform vec3 uCoatM, uVast; uniform float uBlood, uIce, uGone, uRimK; uniform vec3 uTint, uEdge;
      #endif
      ${o.head || ''}`)
      .replace('#include <map_fragment>', (o.map || '#include <map_fragment>') + '\n' + FRAG_MAP)
      .replace('#include <roughnessmap_fragment>', o.rough || '#include <roughnessmap_fragment>').replace('#include <metalnessmap_fragment>', (o.metal || '#include <metalnessmap_fragment>') + '\n' + FRAG_ROUGH)
      .replace('#include <normal_fragment_maps>', (o.normal || '#include <normal_fragment_maps>') + (o.wounds ? FRAG_TURN : '') + (o.ground ? '\nnormal = normalize(mix(normal, normalize((viewMatrix * vec4(normalize(vWN), 0.)).xyz), gGore * .75)); normal = normalize(normal + (viewMatrix * vec4(-gGoreN.x, 0., -gGoreN.y, 0.)).xyz * gGore);' : '') + (o.slime ? '\nnormal = normalize(normal + (viewMatrix * vec4(gWobble, 0.)).xyz * .55);' : ''))
      .replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\n' + GRID)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
      #ifdef VERT_AO
        { float av = mix(1., vAo, .85); reflectedLight.indirectDiffuse *= av * av; reflectedLight.indirectSpecular *= av; reflectedLight.directDiffuse *= mix(.45, 1., av); reflectedLight.directSpecular *= mix(.4, 1., av); }
      #endif
      ${o.aoFrag || ''}`)
      .replace('#include <emissivemap_fragment>', o.emissive || '#include <emissivemap_fragment>')
      .replace('#include <opaque_fragment>', FRAG_OUT + (o.out || '') + '\nif (!(outgoingLight.r + outgoingLight.g + outgoingLight.b < 1e5)) outgoingLight = vec3(0.);\n#include <opaque_fragment>');
    if (o.patch) o.patch(s);
  };
  return mat;
}
surface.gridTex = 1;

/** The usual material of a loaded model. */
export function modelMaterial(m, opts = {}) {
  const both = opts.both && !m.open && !m.extras?.back, T = m.tex, e = T.emissive, M = new THREE.MeshStandardMaterial({ map: T.base, normalMap: T.normal, roughnessMap: T.orm, metalnessMap: T.orm, aoMap: T.orm, metalness: opts.metalness ?? 1, roughness: opts.roughness ?? 1, emissiveMap: e || null, emissive: e ? '#fff' : '#000', emissiveIntensity: e ? opts.glow ?? 3 : 0, alphaTest: m.cutout ? .5 : 0, side: opts.flesh || m.open || both ? THREE.DoubleSide : THREE.FrontSide, ...(both && { shadowSide: THREE.BackSide }) });
  M.envMapIntensity = opts.env ?? 1; return surface(M, { ao: !!m.geo.attributes.ao, open: m.open && !opts.flesh, ...opts });   // open: a skin that was cut apart (tools/forge/part.py) shows its inside, dark; both: what is held, thrown or lies about is seen from behind too, or its feathers, petals and ribbons are gone when it turns; not a shield, which has a back of its own (tools/forge/backs.py)
}
