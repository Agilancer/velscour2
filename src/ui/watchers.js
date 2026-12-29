// The watchers from Velscour's titlefx. This small entry point runs while the
// main module graph is downloading. The title inherits its canvas and renderer.
import * as THREE from 'three';

const common = /* glsl */`
  attribute vec4 socket; // centre in pixels, globe radius, socket roll
  attribute vec4 gaze;   // yaw, pitch, lid opening, dilation
  attribute vec4 flesh;  // aperture, pupil shape, light, seed
  uniform vec2 screen;
  varying vec4 vF;
  varying vec3 vP;
  varying vec3 vLid;
  mat2 turn(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c,s,-s,c);
  }
  void project(vec3 p) {
    vF = flesh;
    vP = p;
    vLid = vec3(gaze.z * flesh.x, gaze.w, gaze.z*.16*max(0.,gaze.y));
    vec2 xy = socket.xy + turn(socket.w) * p.xy * socket.z;
    gl_Position = vec4(2. * xy / screen - 1., -.4 * p.z, 1.);
  }
`;

// Wrap the two lids around the cornea. The edge rolls out into a raised
// tear line, a deep sulcus and folds, all the way to the dark of the socket.
const lidVertex = common + /* glsl */`
  varying vec2 vRim;
  varying vec3 vNormal;
  float bell(float a) { return exp(-a*a); }
  vec3 surface(vec2 arc, float t) {
    float x = arc.x, side = arc.y, h = gaze.z * flesh.x, seed = flesh.w * 19.;
    float arch = side * (.68 + .32 * abs(side));
    float warp = sin(seed + 7.*x + 3.*side) + .28 * sin(seed*3. + 15.*x + 9.*side);
    float upper = max(0.,side);
    // Levator follows the rising iris, but never pulls apart a closed blink.
    float lift = gaze.z * (.16*max(0.,gaze.y) - .095*socket.w*x) * upper*upper;
    vec2 edge = vec2(.88*x, h*arch + (.04 + .04*h)*side*side + lift + h*.018*warp*side);
    vec2 q = edge + vec2(.68*x, .72*side) * t * (1. + .075*warp);
    float ridge = .065*bell((t-.065)*21.) + .082*bell((t-.24+.025*warp)*10.)
      + .058*bell((t-.46-.04*warp)*9.) + .022*warp*smoothstep(.04,.38,t);
    float cap = 1.072 - dot(q,q);
    float z = sqrt(.5 * (cap + sqrt(cap*cap + .012))) + ridge - .32*t*t;
    return vec3(q,z);
  }
  void main() {
    float t = uv.y;
    vec2 arc = position.xy, stepArc = vec2(-arc.y,arc.x)*.005;
    vec3 along = surface(arc+stepArc,t) - surface(arc-stepArc,t);
    vec3 outwards = surface(arc,t+.003) - surface(arc,t-.003);
    vNormal = normalize(cross(outwards,along));
    vRim = vec2(t,arc.y);
    project(surface(arc,t));
  }
`;
const ballVertex = common + /* glsl */`
  varying vec3 vEye;
  void main() {
    vEye = position;
    vec3 p = position;
    // A protruding cornea changes the reflection as the globe turns.
    p.z += .035 * smoothstep(.86,1.,p.z);
    p.yz = turn(-gaze.y) * p.yz;
    p.xz = turn(-gaze.x) * p.xz;
    project(p);
  }
`;

const tissue = /* glsl */`
  uniform sampler2D grain;
  varying vec3 vP;
  varying vec4 vF;
  varying vec3 vLid;
  float n(vec2 p) { return texture2D(grain, p + vF.w).r; }
  float sat(float a) { return clamp(a,0.,1.); }
  float pow2(float x) { return x*x; }
  float filament(vec2 p) {
    float v = n(p) + .31*n(p*2.7) + .088*n(p*6.2);
    return 1.-smoothstep(.005,.042,abs(v-.69));
  }
  // Warm light from the wound, cold reflection of the window above.
  vec3 finish(vec3 c) { return c * vF.z; }
`;
const ballFragment = tissue + /* glsl */`
  varying vec3 vEye;
  void main() {
    vec3 e = normalize(vEye);
    vec2 p = e.xy;
    float r = length(p), a = atan(p.y,p.x)/6.2831853;
    float iris = .48 + .055*vF.w;
    float ring = r / iris;
    float whorl = n(p*.062) + .35*n(p*.32);
    float limb = ring + .038*(whorl-.68);
    float pupil = mix(length(p),length(vec2(p.x*2.55,p.y*.62)),vF.y)/iris;
    float aperture = vLid.y + .035*(whorl-.68);
    // Pigment strands are locked to the rotating iris, with a ragged amber
    // collarette around the pupil and a deep oxblood limbal ring.
    vec2 polar = vec2(2.*a + .009*(whorl-.67), .062*ring);
    float strand = .52*n(polar) + .32*n(polar*vec2(3.,2.)) + .16*n(polar*vec2(8.,3.));
    float crypt = n(vec2(a,ring*.09)) + .28*strand;
    float fire = smoothstep(.15,.85,strand) * (.56+.76*crypt);
    float lace = 1.-smoothstep(.018,.085,abs(ring-.56+.25*(crypt-.6)));
    vec3 pigment = mix(vec3(.25,.014,.008),vec3(1.32,.36,.027),fire);
    pigment += vec3(.53,.35,.128) * (lace*.75 + 1.-smoothstep(aperture,aperture+.14,pupil));
    pigment *= 1.-.89*smoothstep(.65,.97,limb);
    float aa = min(.09, fwidth(pupil));
    pigment = mix(vec3(.012,.004,.009),pigment,smoothstep(aperture-aa,aperture+aa+.018,pupil));
    // Scleral vessels branch inward from the corners and end at the iris.
    float twist = .13*n(p*.018) + .052*n(p*.046) + .018*n(p*.137) + .008*n(p*.32);
    float root = 15.*a + twist*3. + vF.w;
    float forks = abs(fract(root)-.5);
    float child = abs(fract(root + (r-.72)*1.3 + .38*(whorl-.6))-.5);
    float vessel = 1.-smoothstep(.004,.047,forks) + .66*(1.-smoothstep(.0,.033,child));
    vec3 white = mix(vec3(.94,.59,.33),vec3(.56,.042,.026),sat(.19+1.9*(r-iris)+.41*(whorl-.5)));
    white = mix(white,vec3(.37,.008,.018),sat(vessel*.89)*smoothstep(.50,.69,r));
    vec3 col = mix(pigment,white,smoothstep(.98,1.055,limb));
    vec3 N = normalize(vP + .19*vec3(p,0.)*(1.-smoothstep(.15,.48,r)));
    float key = sat(dot(N,vec3(-.42,.52,.74)));
    float x = vP.x/.88, y = vP.y-.055*(1.-x*x);
    float gap = vLid.x * pow(max(0.,1.-x*x),.64) - abs(y) + step(0.,y)*vLid.z*(1.-x*x);
    if (gap < -.045) discard;
    float shade = smoothstep(-.04,.26,gap);
    col *= (.43+.68*key) * (.21+.79*shade) * (1.-.52*smoothstep(.22,.58,y));
    col += vec3(.21,.014,.005)*smoothstep(.60,.87,r)*shade;
    vec2 glass = N.xy + .05 * p;
    vec2 q = (glass-vec2(-.20,.20))*vec2(10.,23.);
    float arch = 1.-smoothstep(.62,1.,length(q));
    float glint = exp(-pow2((glass.x+.25)*45.)-pow2((glass.y-.20)*54.));
    float reflection = mix(.46,1.,smoothstep(aperture*.60,aperture*1.25,pupil));
    col += reflection * (vec3(.58,.67,.78)*arch*(.40+.60*smoothstep(.02,.13,abs(q.x))) + 1.08*glint
      + vec3(.17,.21,.27)*exp(-dot(q,q)*.12)
      + vec3(1.,.43,.19)*exp(-1100.*dot(glass-vec2(.31,-.16),glass-vec2(.31,-.16)))) * smoothstep(-.01,.095,gap);
    gl_FragColor = vec4(finish(col),1.);
  }
`;
const lidFragment = tissue + /* glsl */`
  varying vec2 vRim;
  varying vec3 vNormal;
  void main() {
    float t = vRim.x;
    vec2 p = vP.xy;
    vec2 uv = vec2(p.x,t+.1*p.x);
    float fold = n(uv*vec2(.040,.14));
    float fine = n(uv*vec2(.26,.42));
    float pore = n(p*.97);
    float grainy = .50*fold + .31*fine + .19*pore;
    float wet = (1.-smoothstep(.03,.18,t)) + .34*smoothstep(.4,.72,grainy);
    vec3 N = normalize(vNormal);
    N = normalize(N + vec3(fine-.5,pore-.5,0.)*(.18+.47*t));
    float key = sat(dot(N,vec3(-.39,.60,.70)));
    float red = sat(dot(N,vec3(.34,-.74,.56)));
    vec3 meat = mix(vec3(.118,.018,.044),vec3(.61,.131,.089),grainy);
    meat *= .52 + .68*fine;
    meat = mix(meat,vec3(.24,.008,.018),.66*filament(uv*.071));
    float rim = 1.-smoothstep(.05,.16,t);
    meat += vec3(.34,.072,.036)*rim;
    // Blood beads catch the lower lip and gather in the folds.
    float bead = smoothstep(.60,.92,n(vec2(p.x*.073,t*.070))) * (1.-smoothstep(.01,.09,abs(t-.08)));
    meat = mix(meat,vec3(.36,.004,.006),bead);
    float crease = .47+.53*smoothstep(.01,.095,abs(t-.145+.036*fold));
    vec3 col = meat * (.12+.89*key+.35*red)*crease;
    col += vec3(.20,.009,.002)*red*(.34+.66*rim);
    float glint = sat(dot(N,normalize(vec3(-.27,.42,.90))));
    col += vec3(.82,.78,.80) * (pow(glint,87.)*(.23+wet) + .11*pow(glint,11.)) * (.21+1.2*fine);
    col += vec3(.88,.39,.22) * pow(sat(dot(N,normalize(vec3(.39,-.35,.85)))),62.) * wet;
    col += vec3(.84,.51,.38)*bead*pow(fine,3.) + vec3(.12,.003,.003)*rim;
    float fade = 1.-smoothstep(.18,.87,t+.19*(.5-grainy));
    col *= fade * (.58 + .42*smoothstep(0.,.28,vLid.x)) * (1.-.40*abs(p.x));
    gl_FragColor = vec4(finish(col), 1.-smoothstep(.51,.94,t));
  }
`;

// One great eye, two pairs, a clutch and a stack. Keep a separate composition
// for a phone held upright, with the last part of the screen clear for progress.
// Per socket: wide x/y, tall x/y (from the top), relative size, roll, group,
// opening delay, aperture and slit (0 = round). Pairs share blink timing.
const sockets = [
  [.50,.47, .50,.46, 1,   .045, 0,0,    .55,1],
  [.13,.26, .21,.16, .37,-.30,  1,.21,  .44,1],
  [.26,.28, .48,.15, .37, .24,  1,.24,  .42,1],
  [.75,.69, .51,.72, .46, .16,  2,.60,  .51,0],
  [.905,.66,.818,.70, .42,-.24,  2,.64,  .49,0],
  [.78,.20, .73,.26, .29,-.38,  3,.34,  .58,0],
  [.86,.23, .84,.32, .18, .13,  3,.49,  .66,0],
  [.82,.30, .67,.32, .16,-.24,  3,.66,  .49,0],
  [.88,.16, .86,.21, .11, .12,  3,.80,  .57,0],
  [.15,.58, .18,.64, .18, .21,  4,.98,  .49,1],
  [.16,.66, .17,.70, .26, .14,  4,1.11, .35,1],
  [.15,.74, .15,.76, .19, .12,  4,1.24, .42,1]
];

function socketMesh() {
  const g = new THREE.PlaneGeometry(1,1,72,24);
  const { position, uv } = g.attributes;
  for (let i = 0; i < position.count; i++) {
    // Increasing u follows the lip clockwise, v runs out across the cheek.
    uv.setY(i, Math.pow(uv.getY(i), 1.36));
    const a = -uv.getX(i) * 2 * Math.PI;
    position.setXYZ(i, Math.cos(a), Math.sin(a), 0);
  }
  return g;
}

function grainMap() {
  const bytes = new Uint8Array(256 * 256);
  let seed = 487;
  for (let i = 0; i < bytes.length; i++) {
    seed = seed * 16807 % 2147483647;
    bytes[i] = seed & 255;
  }
  const tex = new THREE.DataTexture(bytes, 256, 256, THREE.RedFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = tex.needsUpdate = true;
  return tex;
}

function smooth(x) {
  x = Math.max(0, Math.min(1,x));
  return x*x*(3-2*x);
}

function mount(canvas, renderer) {
  const scene = new THREE.Scene(), camera = new THREE.Camera(), size = new THREE.Vector2();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const grain = grainMap(), uniforms = { screen: { value: size }, grain: { value: grain } };
  const attr = () => new THREE.InstancedBufferAttribute(new Float32Array(sockets.length*4), 4);
  const socket = attr(), gaze = attr(), flesh = attr();
  function layer(base, vertexShader, fragmentShader, transparent) {
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.attributes.position);
    geo.setAttribute('uv', base.attributes.uv);
    geo.setAttribute('socket', socket);
    geo.setAttribute('gaze', gaze);
    geo.setAttribute('flesh', flesh);
    geo.instanceCount = sockets.length;
    const mat = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent });
    const model = new THREE.Mesh(geo, mat);
    model.frustumCulled = false;
    scene.add(model);
  }
  layer(new THREE.SphereGeometry(1,40,24), ballVertex, ballFragment, false);
  layer(socketMesh(), lidVertex, lidFragment, true);
  scene.background = new THREE.Color(0x050102);
  const groups = [0,1,2,3,4].map((_,i) => ({
    next: [3.8,1.75,2.65,3.15,2.34][i] + Math.random()*.55,
    sleep: 0, period: .36 + Math.random()*.25, blink: -5
  }));
  const eyes = sockets.map((spec, i) => {
    const seed = Math.random(), [, , , , k, , id, lag, aperture, slit] = spec;
    const stagger = (lag - sockets.find(v => v[6] === id)[7]) * .32;
    flesh.setXYZW(i, aperture, slit, .55+.55*Math.sqrt(k), seed);
    return { yaw: 0, pitch: 0, seed, stagger };
  });
  let x = .5, y = .5, touched = false, tracking = false, lastTouch = -10, nextDart = 1.5, dartX = 0, dartY = 0;
  const aim = e => {
    if (e.isPrimary === false) return;
    x = e.clientX / Math.max(1, innerWidth);
    y = e.clientY / Math.max(1, innerHeight);
    touched = tracking = true;
    lastTouch = performance.now()*.001;
  };
  const release = e => {
    if (e.isPrimary === false || (e.type === 'pointerup' && e.pointerType === 'mouse')) return;
    tracking = false;
    lastTouch = performance.now()*.001;
  };
  const boot = canvas.parentElement;
  const events = { pointerdown: aim, pointermove: aim, pointerup: release, pointerleave: release, pointercancel: release };
  for (const [type, fn] of Object.entries(events)) boot.addEventListener(type, fn);
  const start = performance.now();
  let raf, disposed = false, last = start, next = start, t = 0;
  function draw(now) {
    if (disposed) return;
    if (!canvas.isConnected || window.APP?.failed) { dispose(); return; }
    raf = requestAnimationFrame(draw);
    if (document.hidden) { last = now; return; }
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const resize = w !== size.x || h !== size.y;
    if (!resize && (now + .5 < next || (reduced && !touched))) return;
    next = Math.max(next + 1000/30, now + 1);
    const dt = Math.max(0, Math.min(.08, (now-last)*.001));
    last = now;
    t += dt;
    if (resize) {
      size.set(w,h);
      renderer.setDrawingBufferSize(w,h, Math.min(devicePixelRatio, 1.65, Math.sqrt(950000/(w*h))));
    }
    if (t > nextDart) {
      nextDart = t + 1.3 + 1.6*Math.random();
      dartX = Math.random() - .5;
      dartY = Math.random() - .5;
    }
    const idle = !tracking && !reduced && now*.001-lastTouch > 2;
    const focusX = idle ? .5 + .32*dartX : x;
    const focusY = idle ? .5 + .24*dartY : y;
    for (const g of groups) {
      if (t >= g.next) {
        g.blink = t;
        g.sleep = g !== groups[0] && Math.random() < .38 ? .45 + Math.random()*1.5 : 0;
        g.next = t + g.sleep + 2.1 + Math.random()*3.4;
      }
    }
    const tall = w < h;
    const radius = tall ? Math.min(.34*w,.17*h) : Math.min(.152*w,.255*h);
    for (let i = 0; i < sockets.length; i++) {
      const [wx,wy,tx,ty,k,roll,id,lag] = sockets[i];
      const eye = eyes[i], g = groups[id], r = radius*k;
      const cx = (tall ? tx : wx)*w, cy = (tall ? ty : wy)*h;
      const dx = focusX*w-cx, dy = cy-focusY*h, c = Math.cos(roll), s = Math.sin(roll);
      const depth = .32*Math.min(w,h) + .28*r;
      const norm = Math.hypot(dx,dy,depth);
      const follow = reduced ? 1 : 1-Math.exp(-dt*(idle ? 8 : 16+eye.seed*6));
      eye.yaw += (.49*(c*dx+s*dy)/norm - eye.yaw)*follow;
      eye.pitch += ((.235+.105*k)*(c*dy-s*dx)/norm - eye.pitch)*follow;
      const since = t-g.blink-eye.stagger;
      const blink = smooth(since/.105) - smooth((since-.115-g.sleep)/(g.sleep ? g.period : .19));
      const open = reduced ? 1 : smooth((t-lag+.085)/(id ? g.period : .63))*(1-blink);
      const dilation = reduced ? .39 : .382+.044*Math.sin(2.2*t+id)-.084*Math.exp(-4*Math.max(0, now*.001-lastTouch));
      socket.setXYZW(i,cx,h-cy,r,roll);
      gaze.setXYZW(i,eye.yaw,eye.pitch,open,dilation);
      flesh.setZ(i,(.55+.55*Math.sqrt(k))*(id ? .12+.88*open : 1));
    }
    touched = false;
    socket.needsUpdate = gaze.needsUpdate = flesh.needsUpdate = true;
    renderer.render(scene,camera);
  }
  draw(start);
  const light = canvas.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduced ? 0 : 240, fill: 'forwards' });
  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(raf);
    for (const [type, fn] of Object.entries(events)) boot.removeEventListener(type, fn);
    light.cancel();
    for (const model of scene.children) {
      model.geometry.dispose();
      model.material.dispose();
    }
    grain.dispose();
  }
  return { renderer, dispose };
}

const canvas = document.getElementById('logo');
if (canvas && !new URLSearchParams(location.search).has('go')) {
  let renderer;
  try {
    const q = new URLSearchParams(location.search).get('q');
    const antialias = !matchMedia('(pointer: coarse)').matches && (!q || q === 'high' || q === 'ultra');
    renderer = new THREE.WebGLRenderer({ canvas, antialias, powerPreference: 'high-performance' });
    canvas.watchers = mount(canvas, renderer);
  } catch (e) {
    renderer?.dispose();
    console.warn('Watchers unavailable', e);
  }
}
