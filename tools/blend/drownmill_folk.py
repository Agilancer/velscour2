"""The people of Drownmill: who was ground there, who was baked, who came up out of the bed when the river went, and he who eats them (docs/BESTIARY.md, docs/briefs/blender_land.md)."""
from atelier import *
from folk import joints
from flesh import *
from wear import *
from crowfield import skirt_of
from drownmill import millstone, lathe
import intake_names as IN
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
TREE = list(IN.TREE)
def body(name, seed, h=1.9, **k): return Thing(name, seed, body=1, height=h, **{**dict(out=1024, S=1024, two=0), **k})
def weigh(V, *L):
    """How much of every point belongs to which bone: (bone, how much at every point), ... The rest goes to the first."""
    W = np.zeros((len(V), len(TREE)));
    for b, w in L[1:]: W[:, TREE.index(b)] += np.clip(w, 0, 1)
    s = W.sum(1); W[s > 1] /= s[s > 1][:, None]; W[:, TREE.index(L[0][0])] += 1 - W.sum(1); return W

def tuck(T, q, clothes, lo, hi, i=0, deep=.012, reach=.07):
    """The skin under a garment goes in under it, wherever it would look out: between the heights lo and hi. i: which part of the figure is the skin."""
    k = q.k; o_ = on(*many([(v, f, None) for v, f in clothes])[:2]); V = np.array(T.P[i]['V'], float); own = T.P[i].get('W'); arms_ = own[:, [TREE.index(b) for b in ('foreL', 'foreR', 'handL', 'handR', 'neck', 'head')]].sum(1) if own is not None else np.zeros(len(V))
    for j in np.where((V[:, 1] > lo * k) & (V[:, 1] < hi * k) & (arms_ < .25))[0]:
        c, n = o_(V[j]); c, n = np.asarray(c, float), np.asarray(n, float); e = (V[j] - c) @ n
        if -deep < e < reach and np.linalg.norm(V[j] - c) < reach: V[j] = c - n * deep
    T.P[i]['V'] = V
def weed(T, p, l, out=(0, 0, .05), w=.012, bone=None, W=None, stuff='weeds', n=5, sway=.03):
    """What a river leaves on somebody: thin where it holds, thin where it ends."""
    p = np.array(p, float); out = np.array(out, float); g = T.g; P = [p] + [p + out * min(1, t * 2.5) - UP * l * t + g.normal(0, sway * t, 3) * [1, .3, 1] for t in np.linspace(0, 1, n)[1:]]; m = tube(spline(P, 2), np.interp(np.linspace(0, 1, (len(P) - 1) * 2 + 1), [0, .15, .5, .85, 1], [w * .5, w, w * 1.1, w * .7, w * .15]), 4, flat=.4); T.add(m, stuff, bone=bone or '*', W=None if W is None else W(m[0])); return m
def wig(T, q, n, l, w=.013, spread_=2.2, down=.078, r=.068, bone='head', stuff='weeds'):
    """Hair that has been under water."""
    for i in range(n): a = math.pi + (i / (n - 1) - .5) * 2 * spread_ + T.g.normal(0, .10); b = q.p(math.sin(a) * r, down + T.g.uniform(-.02, .01), math.cos(a) * r * 1.1); weed(T, b, l * T.g.uniform(.6, 1.15), (math.sin(a) * .045, 0, math.cos(a) * .04), w * T.g.uniform(.7, 1.3), bone=bone, stuff=stuff, sway=.018)
def fringe(T, c, d, r0, r1, l, stuff='sack', bone='hips', seed=1, torn=.55, n=34, m=9, W=None, wave=.10):
    """The torn edge of something round: it starts at c with the radii r0 (across, ahead), runs l along d to the radii r1, and has been pulled apart from below."""
    d = unit(d); R = towards([0, 1, 0], d); V, U, K = [], [], []; r0 = np.broadcast_to(r0, 2); r1 = np.broadcast_to(r1, 2); g = np.random.default_rng(seed); ph = g.uniform(0, 6, 4)
    for j in range(m + 1):
        t = j / m; r = r0 + (r1 - r0) * t
        for i in range(n + 1): a = i / n * TAU; w = 1 + wave * t * (math.sin(a * 5 + ph[0]) * .6 + math.sin(a * 8 + ph[1]) * .4); V.append(np.array(c, float) + d * l * t + R @ np.array([math.sin(a) * r[0] * w, 0, math.cos(a) * r[1] * w])); U.append((a * r0[0], t * l)); K.append(t < 1.02 - torn * (.5 + .30 * math.sin(a * 3 + ph[2]) + .20 * math.sin(a * 7 + ph[3]) + .14 * math.sin(a * 13 + ph[0])))
    u, f = hem(np.array(V), grid(None, n, m), np.array(K)); v = np.array(V)[u]; T.add((v, f, np.array(U)[u]), stuff, bone=bone, W=None if W is None else W(v)); return v, f


@make
def mill_ghast():
    """Who breathed it in. It rose in him as it does in a trough, and when there was no more room it opened him from inside, like a door. He is empty now; he goes about looking for the rest of what was in him, and it goes about with him."""
    T = body('mill_ghast', 101, 1.93, sat=.50, light=1.26, blood=.7, land=('flour', .42)); at = T.at = joints(1.93, .98, 1.12, 1.02, .42, .03); g = T.g; k = at['neck'][1] / 1.56
    def cut(C, q):
        C.egg(q(0, 1.255, .110), np.array([.102, .215, .115]) * k, q.R(1.25), .012, -1, 'chest'); C.egg(q(.012, 1.06, .110), np.array([.070, .11, .090]) * k, q.R(1.06), .012, -1, 'spine'); C.egg(q(0, 1.26, .02), np.array([.070, .17, .050]) * k, q.R(1.25), .02, -1, 'chest')
    q = man(T, at, wide=1.03, gaunt=.92, bulk=.86, tris=8600, stuff='pallor', head=dict(mouth=1.0, nose=.55, eyes=.30, gaunt=.95, ears=(1, .4), jaw=1.05, long=1.06, up=.055), hands=dict(curl=.30, splay=.20, claw=.5, long=1.22), feet=dict(claw=.2), claws=.016, extra=cut, seed=4); f = q.q if hasattr(q, 'q') else q
    P = lambda x, y, z: np.asarray(q(x, y, z), float)
    for s, open_ in ((-1, 1.), (1, .55)):                                                      # his ribs with half a breastbone on either side, swung open like the two wings of a door, one of them further
        e = []
        for i, y in enumerate((1.395, 1.335, 1.272, 1.21, 1.15)): l = (.235, .262, .272, .262, .235)[i]; u = math.radians(18 + 62 * open_); a = P(s * .104, y, .060); d1 = np.array([s * math.sin(u * .35), .02, math.cos(u * .35)]); d2 = np.array([s * math.sin(u), -.04, math.cos(u)]); d3 = np.array([s * math.sin(u + .75), -.06, math.cos(u + .75)]); L = [a, a + d1 * l * .30 * k, a + (d1 * .30 + d2 * .40) * l * k, a + (d1 * .30 + d2 * .40 + d3 * .36) * l * k + [0, g.uniform(-.008, .008), 0]]; e.append(L[-1]); T.add(tube(spline(L, 3), np.linspace(.0150, .0105, 10) * k, 6, flat=.72), 'bone', bone='chest' if y > 1.18 else 'spine')
        T.add(tube(spline([e[0] + [0, .035, 0], *e, e[-1] - [0, .03, 0]], 2), [.014, .020, .023, .022, .020, .021, .020, .021, .019, .020, .018, .014, .008], 7, flat=.45), 'bone', bone='chest')
        for i in (0, 2, 3): A, B_ = P(s * .106, 1.36 - i * .062, .068), e[i]; m = (A * .45 + B_ * .55) + np.array([s * .015, -.01, .02]); q_ = np.array([A + [0, .024, 0], A - [0, .036, 0], m + [0, .014, 0], m - [0, .036, 0], B_ * .8 + m * .2 + [0, -.006, 0]]); T.add((np.vstack([q_, q_ + [0, 0, -.004]]), np.array([(0, 1, 2), (2, 1, 3), (2, 3, 4), (5, 7, 6), (7, 8, 6), (7, 9, 8)]), None), 'pallor', bone='chest')                      # and what skin still hangs between them
    m = lump((.074, .060, .066), g, P(.005, 1.045, .085), .12, 3); T.add(m, 'flour', bone='spine'); m = lump((.046, .10, .040), g, P(.0, 1.20, .055), .15, 2); T.add(m, 'flour', bone='chest'); T.add(tube(spline([P(.02, 1.06, .135), P(.03, 1.0, .178), P(.035, .93, .176), P(.04, .84, .150)], 3), [.046, .050, .052, .050, .045, .042, .036, .030, .022, .012], 7, flat=.42), 'flour', bone='hips')
    T.add(lump((.026, .024, .040), g, q.p(0, -.058, .040), .2, 2), 'flour', bone='head')      # and he still has his mouth full
    T.spot(P(0, 1.28, .05), .115, (.17, .012, .010), 1., .28, P(0, 1.02, .05)); [T.spot(P(s * .10, 1.40, .13), .032, (.24, .020, .014), .9, .30, P(s * .10, 1.05, .14)) for s in (-1, 1)]; T.spot(P(.0, 1.0, .15), .055, (.20, .02, .014), .8, .4, P(.03, .80, .15))
    b, _ = garb(T, at, 'burlap', trunk=None, legs=(.098, .078, .074), rest=(1, .38), seed=5, folds=.014, tris=2200); T.girdle([(b, _)], P(0, .985, 0), (0, 1, 0), 1.6, .012, tail=.20)
    fringe(T, P(0, .985, .004), (0, -1, 0), (.150, .122), (.185, .165), .30, 'sack', 'hips', 7, .75, W=lambda v: weigh(v, ('hips', None), ('thighL', sst(.95 * k, .72 * k, v[:, 1]) * sst(-.03, .09, v[:, 0]) * .6), ('thighR', sst(.95 * k, .72 * k, v[:, 1]) * sst(.03, -.09, v[:, 0]) * .6)))
    livid(T, at, k, col=(.20, .15, .15), much=.45); return T


@make
def mill_sackman():
    """Something that was in a sack when they tied it, and that has worked its way through the bottom. It has two feet now and knows where it wants to go; it does not know that it is full."""
    T = body('mill_sackman', 102, 1.72, sat=.58, light=1.18, blood=.7, land=('flour', .24)); at = T.at = joints(1.72, 1.0, 1.05, .82, .60, .03); g = T.g; k = at['neck'][1] / 1.56; hp = at['hips']; ch = at['chest']; nk = at['neck']
    q = man(T, at, wide=.86, gaunt=.85, bulk=.86, tris=5200, stuff='pallor', head=None, hands=dict(L=None, R=dict(curl=.5, splay=.2, claw=.4, long=1.25, thick=1.05)), feet=dict(toes=1.1, long=1.12), arms='R', legs='LR', claws=.012, seed=8)
    y0, y1 = hp[1] - .22, nk[1] + .14; H = y1 - y0; n = 58; Y = np.r_[0, 0, np.linspace(.02, 1, 40)]; K = np.interp(Y, [0, .02, .10, .28, .50, .72, .88, 1.0], [.70, .86, 1.06, 1.16, 1.08, .92, .62, .26]) * .275; K[0] = .04
    t = np.linspace(-1, 1, n + 1); b = np.sign(t) * np.abs(t) ** 1.45 * math.pi; a = np.tile(b, len(Y)); y = np.repeat(Y, n + 1); r = np.repeat(K, n + 1) * (1 + .05 * np.sin(a * 2 + .8) + .05 * nz(np.column_stack([np.sin(a), y * 3, np.cos(a)]), 2.2, 4) - .13 * np.abs(np.sin(a * 6.5)) * sst(.70, .95, y) - .06 * np.abs(np.sin(a * 5 + 1)) * sst(.16, .02, y))
    X = a * .285; D = lambda x, h, w, l, o, tilt=0.: o * np.exp(-((((X - x) * math.cos(tilt) + (y - h) * H * math.sin(tilt)) / w) ** 2 + (((y - h) * H * math.cos(tilt) - (X - x) * math.sin(tilt)) / l) ** 2) ** 1.5)
    face_ = D(.02, .60, .092, .130, .105) + D(.02, .665, .070, .024, .034) + D(.02, .605, .019, .038, .040) - D(-.016, .630, .024, .021, .060) - D(.056, .630, .024, .021, .060) - D(.02, .515, .036, .042, .095); fist = D(-.215, .44, .050, .052, .085) + sum(D(-.215 + (i - 1.5) * .034, .525 - .008 * abs(i - 1.4), .0145, .056, .066, -.12 * (i - 1.5)) for i in range(4)) + D(-.150, .455, .016, .038, .045, -.7); knee_ = D(.18, .22, .07, .08, .035)
    r = r + face_ + fist + knee_; z0 = hp[2] + (ch[2] - hp[2]) * y; V = np.column_stack([np.sin(a) * r, y0 + y * H, np.cos(a) * r * .92 + z0 + .01]); V[n::n + 1] = V[0::n + 1]; F = grid(None, n, len(Y) - 1); W = weigh(V, ('spine', None), ('hips', sst(.42, .12, y)), ('chest', sst(.42, .66, y) * (1 - sst(.86, 1, y) * .6)), ('head', sst(.86, 1, y) * .6), ('handL', np.clip(fist / .085, 0, 1) * .34), ('neck', np.clip(face_ / .08, 0, 1) * .55)); T.add((V, F, np.column_stack([X, V[:, 1]])), 'sack', bone='*', W=W)
    top = np.array([0, y1, ch[2] + .01]); v, f, u = lathe([(.066, -.02), (.056, .035), (.10, .13), (.135, .205), (.080, .15)], 18); w = np.arctan2(v[:, 0], v[:, 2]); v = v * (1 - .26 * np.abs(np.sin(w * 4.5)) * sst(.03, .16, v[:, 1]))[:, None] * [1, 0, 1] + v * [0, 1, 0]; T.add(((v @ turn((-14, 0, 9)).T) + top, f, u), 'sack', bone='head'); T.coil(top + [0, .028, 0], (0, 1, 0), .062, 2.6, .013, bone='head'); T.rope([top + [.05, .03, .04], top + [.13, .0, .09], top + [.17, -.13, .12], top + [.165, -.26, .16]], .009, bone='head')
    A = at['armR']; c = A + (at['foreR'] - A) * .42                                         # the seam that gave way: a rent with threads round an arm
    fringe(T, c - unit(at['foreR'] - A) * .03, at['foreR'] - A, (.098, .092), (.060, .058), .13, 'sack', 'armR', 5, .7, n=22, m=6)
    fringe(T, (0, y0 + .035, hp[2] + .01), (0, -1, 0), (.215, .20), (.250, .225), .26, 'sack', 'hips', 9, .8, n=44, m=9, W=lambda v: weigh(v, ('hips', None), ('thighL', sst(y0 + .02, y0 - .16, v[:, 1]) * sst(-.03, .09, v[:, 0]) * .6), ('thighR', sst(y0 + .02, y0 - .16, v[:, 1]) * sst(.03, -.09, v[:, 0]) * .6)))
    p0 = np.array([.02, y0 + .52 * H, z0.max() + .27]); T.spot(p0 + [0, 0, .05], .062, (.22, .015, .012), .95, .3, p0 + [.0, -.20, .05]); T.spot([-.05, y0 + .02, .18], .15, (.18, .016, .012), .9, .4, [.10, y0 - .02, .12]); [T.spot(at['thigh' + s] + [0, -.18, .02], .075, (.20, .02, .014), .8, .4, at['shin' + s] + [0, .05, .03]) for s in 'LR']
    for i, (x, h, e) in enumerate(((.22, .30, .9), (-.10, .80, -.3), (.12, .86, 2.6))): e = e; p = np.array([math.sin(e) * .30, y0 + h * H, math.cos(e) * .28 + hp[2]]); T.stitches([p + [0, .05, 0], p + [.02, -.05, 0]], on(V, F), n=5, l=.034, bone='spine')
    livid(T, at, k, much=.6); return T


@make
def mill_flathand():
    """The miller's hand. His arm went in between the stones on a Tuesday, as far as the elbow; it came out on the other side, wider, thinner and longer, and he was told to go on working."""
    T = body('mill_flathand', 103, 1.98, sat=.72, light=1.02, blood=.75, land=('flour', .20), dryfeet=1); at = T.at = joints(1.98, 1.16, 1.04, .98, .46, .10); g = T.g; k = at['neck'][1] / 1.56
    q = man(T, at, wide=1.16, deep=1.06, gaunt=.40, bulk=1.16, tris=5600, stuff='flesh', head=dict(mouth=.20, nose=1.35, eyes=.9, gaunt=.30, brow=1.35, jaw=1.22, long=.94, ears=(1.2, .2)), hands=dict(L=dict(curl=.55, splay=.12, thick=1.2, claw=.1), R=None), feet=None, seed=12); P = lambda x, y, z: np.asarray(q(x, y, z), float)
    E, Hd = at['foreR'], at['handR']; d = unit(Hd - E); side = unit(np.cross(d, [0, 0, 1.])); n_ = np.cross(side, d); L = 1.42; nu, nv = 14, 34; V, N, U, S_ = [], [], [], []                # along d from the elbow; wide fore and aft (n_), thin from side to side
    wide = lambda t: np.interp(t, [0, .10, .25, .45, .65, .78, .86, 1.], [.062, .085, .150, .180, .165, .175, .185, .17])
    fing = ((-.150, .92, .036), (-.082, 1.0, .040), (-.008, 1.02, .041), (.066, .97, .038), (.150, .80, .040))                                  # what were fingers, spread out as far as they would go
    for j in range(nv + 1):
        t = j / nv
        for i in range(nu + 1):
            s = i / nu * 2 - 1; w = wide(t); z = s * w; bend = .10 * math.sin(t * 2.6) - .05 * t; V.append(E + d * L * .80 * t + n_ * (z + .03 * math.sin(t * 5)) + side * (bend * .5 + .010 * math.sin(s * 5 + t * 9))); S_.append((s, t)); U.append((z, t * L * .8))
    V = np.array(V); S_ = np.array(S_); th = (.052 * np.exp(-S_[:, 1] * 9) + .013 + .006 * np.abs(nz(V, 14, 3))) * np.sqrt(np.clip(1 - S_[:, 0] ** 6, .06, 1)); F = grid(None, nu, nv); m = len(V); lid = lambda sgn: V + side * (th * sgn)[:, None]
    e = np.r_[np.arange(0, m, nu + 1)[:-1], np.arange(m - nu - 1, m - 1), np.arange(m - 1, nu, -(nu + 1))[:-1], np.arange(nu, 0, -1)]; e2 = np.roll(e, -1); rim = np.vstack([np.column_stack([e, e2, e + m]), np.column_stack([e2, e2 + m, e + m])]); FF = np.vstack([F, F[:, ::-1] + m, rim])[:, ::-1]; VV = np.vstack([lid(1), lid(-1)]); tt = np.r_[S_[:, 1], S_[:, 1]]; W = weigh(VV, ('foreR', None), ('handR', sst(.30, .62, tt)), ('armR', sst(.06, 0, tt) * .5)); T.add((VV, FF, np.vstack([U, U])), 'flesh', bone='*', W=W)
    end = E + d * L * .80
    for x, l, r in fing: a = end + n_ * x - d * .05; b_ = unit(d + n_ * x * 2.4); c = side * g.uniform(-.03, .03); T.add(tube(spline([a, a + b_ * .10 * l, a + b_ * .20 * l + c * .5, a + b_ * .285 * l + c * 1.4], 3), np.array([1.1, 1.12, 1.1, 1.04, 1.0, .98, .95, .85, .62, .30]) * r, 8, flat=.26, twist=0), 'flesh', bone='handR'); T.add(put(lump((.018, .004, .024), g, sub=1), a + b_ * .262 * l + c * 1.3 + side * -.010) if 0 else lump((.017, .017, .017), g, a + b_ * .27 * l + c * 1.3, .1, 1), 'nail', bone='handR')
    for i in range(7): t = .16 + i * .105; w = wide(t) * .86; o = E + d * L * .80 * t; T.add(tube([o + n_ * -w + side * -(.018 + .02 * (1 - t)), o + n_ * 0 + d * .05 + side * -(.022 + .02 * (1 - t)), o + n_ * w + side * -(.018 + .02 * (1 - t))], [.006, .010, .006], 4), 'raw', bone='foreR' if t < .45 else 'handR')                 # the furrows of the stone, still in it
    T.add(lump((.070, .062, .070), g, E + d * .02, .22, 2), 'raw', bone='foreR'); [T.add(tube([E + d * .03 + (n_ * math.cos(a) + side * math.sin(a)) * .045, E + d * (.13 + .03 * (i % 2)) + (n_ * math.cos(a) * 1.2 + side * math.sin(a)) * .055], [.016, .003], 4), 'tooth', bone='foreR') for i, a in enumerate(np.linspace(0, TAU, 6)[:-1])]
    v, f = garb(T, at, 'dun', trunk=(.046, .070, .056), arms=(.086, .070, .064), wide=1.18, deep=1.12, sides='LR', rest=(.10, 1), seed=6, folds=.013, tris=3000); tuck(T, q, [(v, f)], .93, 1.47); v2, f2 = garb(T, at, 'dark', trunk=None, legs=(.118, .088, .084), wide=1.16, seed=7, folds=.013, tris=2200); [shoe(T, at, s, open_=s == 'R', k=1.08, seed=3 + (s == 'L')) for s in 'LR']
    apron(T, at, q, [(v, f), (v2, f2)], 'hide')
    T.girdle([(v, f)], P(0, 1.00, 0), (0, 1, 0), 1.0, .014, stuff='hide', tail=0); band(T, v, f, [P(.09, 1.35, .16), P(.105, 1.47, .06), P(.06, 1.52, -.06), P(0, 1.50, -.10), P(-.06, 1.52, -.06), P(-.105, 1.47, .06), P(-.09, 1.35, .16)], w=.034, stuff='hide')
    T.spot(P(-.05, 1.0, .2), .14, (.17, .014, .010), .9, .35, P(-.10, .62, .2)); T.spot(E + d * .05, .12, (.23, .018, .014), .9, .3, E + d * .32); T.spot(end - d * .1, .16, (.20, .05, .05), .6, .5, end + d * .15); livid(T, at, k, much=.4)
    T.add(tube(spline([q.p(-.07, .085, .05), q.p(-.09, .11, -.02), q.p(0, .13, -.06), q.p(.09, .11, -.02), q.p(.07, .085, .05), q.p(0, .09, .10), q.p(-.07, .085, .05)], 3), .016, 6), 'burlap', bone='head'); m = lump((.098, .060, .115), g, q.p(0, .098, -.012), .1, 3); T.add(m, 'burlap', bone='head'); return T


def apron(T, at, q, on_, stuff='hide', top=1.36, low=.42, w=(.095, .150, .165, .185, .195), belt=.90, z0=.30, seed=1, curve=.10, nu=18, nv=16, wide=1.):
    """It lies on whoever wears it down to the belt, and hangs from there. on_: the clothes under it (points, triangles)."""
    k = at['neck'][1] / 1.56; o_ = on(*many([(v, f, None) for v, f in on_])[:2]); A = []; P = lambda x, y, z: np.asarray(q(x, y, z), float); ph = seed * 1.7
    for j in range(nv + 1):
        t = j / nv; y = top - t * (top - low); ww = np.interp(t, [0, .25, .42, .7, 1], w) * wide
        for i in range(nu + 1):
            s = i / nu * 2 - 1; x = s * ww; yy = max(y, belt); c, nn = o_(P(x, yy, z0)); p = np.array([x * k, y * k, c[2] + .014]); d = max(0, belt - y); p[2] += d * curve + .016 * math.sin(s * 7 + ph) * d / .4; A.append(p)
    A = np.array(A); T.add((A, grid(None, nu, nv), np.column_stack([A[:, 0], A[:, 1]])), stuff, bone='*', W=weigh(A, ('hips', None), ('chest', sst(1.12 * k, 1.28 * k, A[:, 1])), ('spine', sst(.96 * k, 1.08 * k, A[:, 1]) * sst(1.28 * k, 1.14 * k, A[:, 1])), ('thighL', sst(.85 * k, .55 * k, A[:, 1]) * sst(-.03, .09, A[:, 0]) * .65), ('thighR', sst(.85 * k, .55 * k, A[:, 1]) * sst(.03, -.09, A[:, 0]) * .65))); return A


@make
def mill_sieve():
    """She sifted for him, thirty years, bent over it, breathing in; it has grown on to her. What is too coarse for it stays in there with her: teeth, mostly. She shakes it now and then to see whether something still comes out."""
    T = body('mill_sieve', 104, 1.94, sat=.62, light=1.02, blood=.55, land=('flour', .22)); at = T.at = joints(1.86, .94, 1.10, 1.0, .46, .08, ahead=.05); g = T.g; k = at['neck'][1] / 1.56
    q = man(T, at, wide=.94, gaunt=.70, bulk=.88, tris=4600, stuff='pallor', head=dict(mouth=.3, nose=.2, eyes=.2, gaunt=.5, k=k * .94), hands=dict(curl=.40, splay=.16, claw=.35, long=1.18), feet=dict(), claws=.010, seed=21); P = lambda x, y, z: np.asarray(q(x, y, z), float)
    v, f = garb(T, at, 'dark', trunk=(.030, .036, .040), arms=(.078, .066, .084), wide=.96, rest=(.62, 1), seed=8, folds=.013, tris=2800); tuck(T, q, [(v, f)], .90, 1.47); skirt_of(T, at, 'dark', 12, 2400, long=.80, flare=2.15, torn=.40, bone='*', nu=30, nv=16, r=.165); sk = (T.P[-1]['V'], T.P[-1]['F']); T.girdle([(v, f)], P(0, 1.02, 0), (0, 1, 0), 1.6, .012, tail=.24)
    # the sieve: a hoop of ash, a cloth of wire, and behind it, through every hole of it, she
    c = q.p(0, -.010, .105); d = unit([0, .40, 1.]); s_ = np.array([1., 0, 0]); u_ = np.cross(d, s_); R = .285; r_ = lambda x, y, z: c + s_ * x + u_ * y + d * z
    n = 30; V = []; U = []; prof = ((R - .012, -.075), (R + .012, -.080), (R + .016, .050), (R + .002, .058), (R - .014, .050), (R - .016, -.070))
    for i in range(n + 1): a = i / n * TAU; V += [r_(math.sin(a) * r, math.cos(a) * r, z) for r, z in prof]; U += [(a * R, j * .04) for j in range(6)]
    F = [(i * 6 + j, i * 6 + (j + 1) % 6, (i + 1) * 6 + j) for i in range(n) for j in range(6)] + [(i * 6 + (j + 1) % 6, (i + 1) * 6 + (j + 1) % 6, (i + 1) * 6 + j) for i in range(n) for j in range(6)]; T.add((np.array(V), np.array(F), np.array(U)), 'planks', bone='head'); T.coil(r_(0, 0, -.045), d, R + .017, 1, .009, stuff='iron', bone='head', n=26); T.coil(r_(0, 0, .030), d, R + .018, 1, .007, stuff='iron', bone='head', n=26)
    def skin(x, y):                                                       # her face, spread over the wire: brow, two eyes held open, a mouth as wide as it is
        e = lambda a, b, ra, rb: np.exp(-(((x - a) / ra) ** 2 + ((y - b) / rb) ** 2)); r2 = (x * x + y * y) / R ** 2; return -.030 + .026 * (1 - r2) + .040 * e(0, .005, .030, .070) + .022 * e(-.090, .085, .060, .026) + .022 * e(.090, .085, .060, .026) + .030 * e(-.092, .040, .040, .030) + .036 * e(.092, .042, .048, .038) - .060 * e(0, -.125, .085, .052) + .022 * np.exp(-((np.hypot(x / .098, (y + .125) / .066) - 1) / .22) ** 2)
    def disc(nr, na, rough):
        rr = np.repeat(np.linspace(0, 1, nr + 1) ** .8 * (R - .014), na + 1); a = np.tile(np.linspace(0, TAU, na + 1), nr + 1); x, y = np.sin(a) * rr, np.cos(a) * rr; z = skin(x, y); w = .034; z = z + rough * (np.abs(np.sin(x / w * math.pi)) * np.abs(np.sin(y / w * math.pi))) ** .7; return c + np.outer(x, s_) + np.outer(y, u_) + np.outer(z, d), grid(None, na, nr), np.column_stack([x, y])
    lo = disc(9, 30, .006); hi = disc(80, 220, .016); hv, hf = hi[0], hi[1]; nn = np.zeros_like(hv); fn = np.cross(hv[hf[:, 1]] - hv[hf[:, 0]], hv[hf[:, 2]] - hv[hf[:, 0]]); [np.add.at(nn, hf[:, j], fn) for j in range(3)]; nn /= np.linalg.norm(nn, axis=1)[:, None] + 1e-12; sg = np.sign((nn @ d).mean()); F_ = lo[1] if sg > 0 else lo[1][:, ::-1]; T.add((lo[0], F_, lo[2]), 'pallor', bone='head', fine=(hv, nn * sg))
    for s in range(-7, 8):                                                # the wire
        x = s * .034; m = math.sqrt(max(0, (R - .012) ** 2 - x * x));
        if m < .06: continue
        ys = np.linspace(-m, m, 7); T.add(tube([r_(x, y, max(-.004, float(skin(x, y)) + .008) * (1 - (abs(y) / m) ** 6)) for y in ys], .0036, 3, cap=False), 'iron', bone='head'); T.add(tube([r_(y, x, max(-.004, float(skin(y, x)) + .012) * (1 - (abs(y) / m) ** 6)) for y in ys], .0036, 3, cap=False), 'iron', bone='head')
    for x, y, r in ((-.092, .042, .026), (.092, .044, .031)): T.add(lump((r, r, r * .7), g, r_(x, y, float(skin(np.array(x), np.array(y))) - .002), .04, 2), 'bile', bone='head'); T.add(lump((r * .34, r * .34, r * .3), g, r_(x + .004, y - .004, float(skin(np.array(x), np.array(y))) + r * .62), .04, 1), 'pit', bone='head'); T.spot(r_(x, y, .0), r * 2.1, (.22, .05, .045), .8, .4)
    T.spot(r_(0, -.125, -.03), .078, (.15, .012, .012), 1., .3); T.spot(r_(0, -.20, .0), .07, (.22, .02, .016), .9, .4, r_(.03, -.30, .02)); [T.add(put(lump((.012, .017, .010), g, sub=1), r_(math.sin(a) * .066, -.125 + math.cos(a) * .036, -.010), (g.uniform(-30, 30), 0, -a * 57)), 'tooth', bone='head') for a in np.linspace(0, TAU, 12)[:-1]]
    wig(T, q, 15, .50, .017, 2.0)
    A = apron(T, at, q, [(v, f), sk], 'white', top=1.30, low=.36, w=(.080, .115, .135, .165, .180), belt=.40, z0=.45, seed=3, curve=.2); T.spot(P(0, 1.12, .18), .10, (.20, .02, .016), .9, .4, P(.02, .82, .26)); T.spot(P(-.08, .72, .3), .12, (.20, .02, .016), .8, .45, P(-.10, .48, .36)); livid(T, at, k, col=(.18, .11, .12), much=.5); return T


@make
def mill_sluicer():
    """The keeper of the sluice. When the river stopped he shut it and stood behind it to wait, and it is hanging from his neck still. Something has gathered on his side."""
    T = body('mill_sluicer', 105, 2.16, sat=.60, light=.98, blood=.45, hue=((.90, .98, 1.12), .35), dryfeet=1, land=('flour', .13)); at = T.at = joints(2.10, 1.10, 1.06, 1.02, .50, .14, ahead=.06); g = T.g; k = at['neck'][1] / 1.56
    q = man(T, at, wide=1.08, gaunt=.72, bulk=1.06, tris=5600, stuff='pallor', head=dict(mouth=.85, nose=.5, eyes=.45, gaunt=.85, jaw=1.12, brow=1.2, ears=(.6, 1)), hands=dict(curl=.60, splay=.14, thick=1.12, claw=.2), feet=None, seed=31); P = lambda x, y, z: np.asarray(q(x, y, z), float)
    v, f = garb(T, at, 'hide', trunk=(.014, .040, .050), legs=(.125, .100, .094), wide=1.10, deep=1.06, seed=9, folds=.012, tris=3600); tuck(T, q, [(v, f)], .85, 1.40); [shoe(T, at, s, k=1.18, tall=.12, seed=5 + (s == 'L')) for s in 'LR']                          # waders up to the ribs
    # the board, from the chin to the shins; it hangs clear of him so that he can walk
    z = P(0, 1.1, .16)[2] + .13; y0, y1 = .44, 1.50 * k; W_ = .50; a0 = len(T.P); wv = lambda V: weigh(V, ('hips', None), ('spine', sst(.75, 1.25, V[:, 1]) * .55), ('chest', sst(1.05, 1.55, V[:, 1]) * .75)); hang = lambda m, st, **o: T.add(m, st, bone='*', W=wv(np.asarray(m[0])), **o)
    for i in range(5): x = (i - 2) * .205; hang(board((x, y0 + g.uniform(-.05, .05), z), (x + g.normal(0, .006), y1 + g.uniform(-.05, .07), z), .200, .042, g, n=(0, 0, 1), ragged=.10), 'tarplank')
    for y in (y0 + .22, y1 - .18): hang(board((-W_ - .05, y, z + .040), (W_ + .05, y + g.normal(0, .012), z + .040), .125, .050, g, n=(0, 0, 1)), 'tarplank'); [hang(put(lump((.022, .022, .016), g, sub=1), ((i - 2) * .205, y, z + .070)), 'iron') for i in range(5)]
    for s in (-1, 1): hang(tube([(s * .27, y0 + .10, z + .052), (s * .27, y1 + .30, z + .052)], [.030, .030], 4), 'iron'); [hang(put(lump((.034, .013, .022), g, sub=1), (s * .27, y0 + .5 + i * .085, z + .084)), 'iron') for i in range(int((y1 + .22 - y0 - .5) / .085))]                         # the racks one used to wind it up by
    for s in (-1, 1): N = P(s * .085, 1.545, -.02); pts = spline([[s * .27, y1 + .10, z + .05], [s * .22, y1 + .15, z - .06], N + [s * .02, .035, .05], N + [-s * .02, .040, -.05], P(0, 1.50, -.11) + [0, .03, 0]], 5); [T.add(put(tube([(0, -.030, 0), (.020, -.014, 0), (.020, .014, 0), (0, .030, 0), (-.020, .014, 0), (-.020, -.014, 0), (0, -.030, 0)], .0085, 4), p, (0, (i % 2) * 90, 0)), 'iron', bone='chest') for i, p in enumerate(pts[::1])]
    x, y = .12, y0 + .66; hang(lump((.105, .080, .012), g, (x, y, z + .024), .2, 2), 'pit')                                              # a hole in it, and who looks out of it
    for i, (dx, dy, l) in enumerate(((.02, -.03, .34), (-.05, -.02, .26), (.06, .0, .22))): hang(tube(spline([(x + dx * .5, y + dy, z - .02), (x + dx, y + dy - .01, z + .07), (x + dx * 1.6, y + dy - l * .5, z + .085), (x + dx * 1.2 + .03, y + dy - l, z + .075)], 3), [.026, .029, .031, .031, .030, .028, .024, .019, .013, .006], 7), 'eelskin')
    for i in range(12): weed(T, (g.uniform(-.48, .48), g.uniform(y0 + .15, y1), z + .040), g.uniform(.2, .5), (0, 0, .02), .012, W=wv, sway=.02)
    for s, x in ((-1, 'R'), (1, 'L')): hang(tube([(s * (W_ + .01), y1 - .42, z + .01), (s * (W_ + .13), y1 - .42, z + .01), (s * (W_ + .13), y1 - .24, z + .01), (s * (W_ + .01), y1 - .24, z + .01)], .017, 5), 'iron')
    wig(T, q, 13, .34, .013, 2.2)
    T.spot((0, y0 + .02, z), .30, (.030, .036, .042), .8, .35, (0, y0 + .3, z)); T.spot((.12, y0 + .60, z + .05), .07, (.16, .015, .014), .9, .4, (.14, y0 + .30, z + .05)); livid(T, at, k, much=.55); return T


@make
def mill_stoneneck():
    """They used to do it at the weir, for witchcraft or for short weight: a stone about the neck, and down. The river has gone and he has got up. He cannot stand straight and he cannot lie down."""
    T = body('mill_stoneneck', 106, 1.92, sat=.60, light=1.0, blood=.45, land=('flour', .22)); at = T.at = joints(1.96, 1.22, 1.04, .96, .52, .06, ahead=.08); g = T.g; k = at['neck'][1] / 1.56
    q = man(T, at, wide=1.18, deep=1.10, gaunt=.35, bulk=1.24, belly=.75, tris=7200, stuff='pallor', head=dict(mouth=.9, nose=.7, eyes=1.2, gaunt=.35, jaw=1.0, brow=.8, ears=(1, 1), long=.98, up=.085), hands=dict(curl=.5, splay=.14, thick=1.25), feet=dict(toes=1.1), seed=41); P = lambda x, y, z: np.asarray(q(x, y, z), float)
    c = at['neck'] + [0, .000, .030]; ax = unit([.05, 1, .20]); a0 = len(T.P); millstone(T, c, .60, .17, axis=ax, hole=.115) if 'hole' in millstone.__code__.co_varnames else millstone(T, c, .60, .17, axis=ax)
    for q_ in T.P[a0:]: q_['bone'] = 'chest'
    v, f = garb(T, at, 'dark', trunk=None, legs=(.135, .100, .094), wide=1.18, rest=(1, .55), seed=11, folds=.014, tris=2400); fringe(T, P(0, 1.02, .004), (0, -1, 0), (.215, .20), (.235, .215), .20, 'dun', 'hips', 13, .8); T.girdle([(q.V, q.F), (v, f)], P(0, .995, 0), (0, 1, 0), 2.6, .015, tail=.30)
    R = towards([0, 1, 0], ax); e = lambda a, r, y: c + R @ np.array([math.sin(a) * r, y, math.cos(a) * r])                                      # tied on crosswise, so that he could not slip it
    for a in (.7, 2.3, 3.9, 5.5): T.rope([e(a, .13, .095), e(a, .36, .105), e(a + .04, .60, .095), e(a + .05, .628, 0), e(a + .06, .60, -.095), e(a + .1, .26, -.12)], .016, bone='chest')
    T.rope([e(.7, .13, .10), e(1.5, .135, .12), e(2.3, .13, .10), e(3.1, .135, .12), e(3.9, .13, .10), e(4.7, .135, .12), e(5.5, .13, .10), e(6.2, .135, .12), e(6.98, .13, .10)], .018, bone='chest')
    for i in range(12): a = g.uniform(0, TAU); T.add(tube([e(a, .50, .092), e(a + .02, .612, .080), e(a + .03, .622, -.05)], [.006, .013, .012], 4, flat=.4), 'weeds', bone='chest'); weed(T, e(a + .03, .620, -.05), g.uniform(.15, .42), (0, 0, 0), .013, bone='chest')
    for i in range(12): a, r = g.uniform(0, TAU), g.uniform(.2, .56); T.add(lump((g.uniform(.03, .09), .022, g.uniform(.03, .08)), g, e(a, r, .090), .25, 1), 'flour', bone='chest')
    [T.spot(e(a, .60, .05), .10, (.20, .02, .016), .85, .4, e(a, .62, -.08)) for a in (-.35, .1, .5)]; T.spot(at['neck'] + [0, .06, .05], .10, (.20, .05, .06), .7, .4); livid(T, at, k, col=(.14, .10, .14), much=.7); return T


# where the second mouth is, in the measures of him who has it: its middle, the way it opens, what is up in it, and how much wider than high it is
def maw(at): k = at['neck'][1] / 1.56; D = unit([0, .50, .87]); return k, at['spine'] + np.array([0, .030, .285]) * k, D, np.array([1., 0, 0]), unit(np.cross(D, [1., 0, 0])), 1.38
@make
def mill_miller():
    """The miller. What there was to grind he ate, and when there was no more he ate those who had brought it, and the first mouth could not keep up. The second one opened on a Sunday, below the ribs, and has teeth from Drownmill's own quarry."""
    T = body('mill_miller', 109, 2.62, sat=.74, light=.98, blood=.62, land=('flour', .20), dryfeet=1); at = T.at = joints(2.36, 1.52, 1.22, .84, .62, .02, neck=2.3, ahead=.13); g = T.g; k, M, D, X, U, wide = maw(at); e = lambda a, r, h=0.: M + (X * math.cos(a) * r * wide + U * math.sin(a) * r) * k + D * h * k
    def paunch(C, q):
        c = at['spine']; I = np.eye(3); C.egg(c + np.array([0, -.02, .100]) * k, np.array([.372, .335, .358]) * k, I, .05 * k, 1, 'spine'); [C.egg(c + np.array([s * .235, -.150, .010]) * k, np.array([.150, .125, .190]) * k, I, .04 * k, 1, 'hips') for s in (-1, 1)]; C.egg(c + np.array([0, -.230, .180]) * k, np.array([.30, .145, .215]) * k, I, .05 * k, 1, 'hips')       # what he has had so far
        [C.egg(c + np.array([s * .14, y, -.155]) * k, np.array([.15, .060, .085]) * k, I, .018 * k, 1, 'spine') for s in (-1, 1) for y in (.13, .015, -.10)]; [C.egg(c + np.array([s * .125, .315, .155]) * k, np.array([.105, .080, .085]) * k, I, .02 * k, 1, 'chest') for s in (-1, 1)]                                             # folds at the back, breasts that hang
        C.egg(M + D * .10 * k, np.array([.205 * wide, .205, .315]) * k, np.array([X, U, D]), .018 * k, -1, 'spine')
        for a0, a1, b in ((.10, .90, 'chest'), (1.10, 1.90, 'hips')): C.path([e(a * math.pi, .225 + .012 * math.sin(a * 23), .055 + .018 * math.sin(a * 17)) for a in np.linspace(a0 - .06, a1 + .06, 9)], [.024, .034, .041, .038, .044, .038, .042, .033, .024], .018 * k, 1, b, n=3)
        for s in (-1, 1): C.egg(e(0 if s > 0 else math.pi, .218, .035), np.array([.030, .040, .034]) * k, I, .020 * k, 1, 'spine')
        for i in range(9): a = (.06 + i * .11) * math.pi; C.path([e(a, .250, .050), e(a, .262 + .01 * (i % 2), .010), e(a, .268, -.045)], [.012, .010, .005], .016 * k, 1, 'chest' if .3 < i / 9 < .7 else 'spine')         # the skin draws together round it
        C.cap(q(0, 1.50, -.020), at['head'] + np.array([0, .01, -.030]) * k, .046 * k, .038 * k, .03 * k, bone='neck'); C.path([q(0, 1.47, .075), (q(0, 1.55, .060) + at['head']) / 2 + np.array([0, -.02, .055]) * k, at['head'] + np.array([0, -.005, .030]) * k], [.013, .017, .012], .010 * k, bone='neck'); C.egg((q(0, 1.55, .055) + at['head']) / 2 + np.array([0, .0, .040]) * k, np.array([.018, .026, .020]) * k, None, .012 * k, bone='neck')
        for s in (-1, 1): C.path([q(s * .055, 1.475, .055), (q(s * .05, 1.55, .035) + at['head']) / 2, at['head'] + np.array([s * .048, .0, -.010]) * k], [.013, .011, .012], .008 * k, bone='neck')
    q = man(T, at, wide=1.50, deep=1.32, gaunt=.10, bulk=1.42, belly=.4, tris=9800, stuff='flesh', cell=.0062, head=dict(mouth=.35, nose=1.5, eyes=1.25, gaunt=1.0, brow=1.4, jaw=1.12, long=1.12, ears=(1.5, 1.5), up=.10, ahead=.05), hands=dict(L=dict(curl=.42, splay=.16, thick=1.5, long=1.15), R=dict(curl=.95, splay=.06, thick=1.4)), feet=None, extra=paunch, neck=.9, seed=71, claws=.020, limb_=k * 1.42); P = lambda x, y, z: np.asarray(q(x, y, z), float); p, hk, mo = q.head; teeth(T, p, hk, mo, n=8, gone_=.1, long=1.5)
    for s in (-1, 1): T.add(lump((.0115 * k,) * 3, g, p(s * .030, -.002, .066), .02, 2), 'wax', bone='head'); T.spot(p(s * .030, -.002, .078), .0055, (.02, .015, .01), .95, .2); T.add(tube([p(s * .012, .024, .092), p(s * .040, .034, .082), p(s * .066, .020, .062), p(s * .082, -.012, .050)], [.008, .013, .011, .002], 5, flat=.5), 'flour', bone='head')
    # what is in there: a hollow, the stone that lies, and the teeth in both lips. The stone that runs is another matter (only.js)
    T.add(put(lump((.23 * k, .16 * k, .10 * k), g, sub=3), M - D * .175 * k), 'raw', bone='spine'); millstone(T, M - D * .135 * k, .188 * k, .060 * k, axis=D, eye=.03 * k, bone='spine')
    for i, (n, a0, a1, b) in enumerate(((9, .13, .87, 'chest'), (8, 1.15, 1.85, 'hips'))):
        for j in range(n):
            a = (a0 + (a1 - a0) * j / (n - 1)) * math.pi + g.normal(0, .03); w = .023 * g.uniform(.85, 1.2) * k; l = g.uniform(.055, .085) * (1.35 if j in (2, n - 3) else 1); o = e(a, .222, .040); T.add(tube([o, e(a, .222 - l * .5, .080), e(a, .222 - l, .098)], [w, w * 1.08, w * .72], 6, flat=.72), 'grist' if g.uniform() < .42 else 'tooth', bone=b)
    # somebody who has not gone down yet
    C2 = Clay(.0052); q2 = {'arm_': M + (-X * .10 - U * .10 - D * .10) * k, 'fore_': M + (-X * .185 - U * .20 + D * .115) * k, 'hand_': M + (-X * .235 - U * .44 + D * .095) * k}; A = {n + s: q2[n + '_'] for n in ('arm', 'fore', 'hand') for s in 'L'}; armof(C2, A, 'L', .75, .85, k * .92); hand(C2, A, 'L', k * .95, curl=.55, splay=.14); v, F, n = C2.skin(lambda V, N: .0014 * nz(V, 18, 3)); a, b = fewer(v, F, 1000); T.add((a, b, None), 'pallor', bone='hips', fine=(v, n)); T.P[-1]['full'] = (v, F)
    # his own things: trousers up to where he still has a waist, sleeves, a sack over the shoulders, braces that have given up
    v1, f1 = garb(T, at, 'dun', trunk=None, arms=(.120, .098, .092), wide=1.4, deep=1.25, rest=(.22, 1), seed=21, folds=.017, tris=2200); v2, f2 = garb(T, at, 'dark', trunk=None, legs=(.205, .152, .134), wide=1.42, rest=(1, .92), seed=22, folds=.017, tris=2400, extra=lambda C, q_: C.egg(at['hips'] + np.array([0, -.02, .01]) * k, np.array([.265, .125, .205]) * k, None, .06, 1, 'hips')); [shoe(T, at, s, k=1.30, seed=5 + (s == 'L'), stuff='boots') for s in 'LR']
    W = lambda V: weigh(V, ('chest', None), ('armL', sst(.17, .32, V[:, 0] / k) * .8), ('armR', sst(.17, .32, -V[:, 0] / k) * .8), ('spine', sst(1.30, 1.10, V[:, 1] / k) * .8)); shawl(T, at, 'sack', 5, r=.3, front=.21, back=.66, over=[(q.V, q.F), (v1, f1)], tris=2000, torn=.42, neck=.125, k=k, W=W); 
    T.girdle([(q.V, q.F), (v2, f2)], P(0, .955, 0), (0, 1, -.10), 2.0, .017 * k, sag=.02, tail=0)
    apron(T, at, q, [(q.V, q.F), (v2, f2)], 'white', top=.905, low=.34, w=(.155, .175, .18, .185, .20), belt=.80, z0=.45, seed=3, curve=.16)
    # out of the back comes what he makes of them: a spout from the mill, and the sack that hangs under it
    b0 = P(0, 1.085, -.165); d = unit([.10, -.62, -.78]); T.beam(b0 + d * -.06 + [.075, .0, 0], b0 + d * .36 + [.060, 0, 0], .020, .15, 'tarplank', bone='spine'); T.beam(b0 + d * -.06 - [.075, 0, 0], b0 + d * .36 - [.060, 0, 0], .020, .15, 'tarplank', bone='spine'); T.beam(b0 + d * -.06 + [0, -.065, -.03], b0 + d * .40 + [0, -.065, -.03], .15, .020, 'tarplank', bone='spine'); T.add(lump((.060, .04, .16), g, b0 + d * .20 + [0, -.03, -.02], .2, 2), 'flour', bone='spine'); T.add(lump((.13, .10, .05), g, b0 + [0, -.01, .02], .25, 2), 'raw', bone='spine'); s0 = b0 + d * .40 + [0, -.05, 0]
    m = lathe([(.085, .06), (.070, 0), (.115, -.12), (.150, -.30), (.140, -.44), (.05, -.50), (.0, -.50)], 16); w_ = np.arctan2(m[0][:, 0], m[0][:, 2]); V = m[0] * (1 + .10 * nz(m[0], 7, 5) + .10 * np.sin(w_ * 6) * sst(-.12, .06, m[0][:, 1]))[:, None]; T.add((V * k * .9 + s0 + [0, .02, 0], m[1], m[2]), 'sack', bone='hips'); T.rope([s0 + np.array([math.sin(a) * .072, .015, math.cos(a) * .072]) * k for a in np.linspace(0, TAU, 9)], .010, bone='hips')
    # the shovel. Nobody has seen him put it down, and by now he could not
    E, Hd = at['foreR'], at['handR']; h = unit(Hd - E); s_ = unit(np.cross(h, [0, 0, 1.])); f_ = np.cross(s_, h); o = Hd + h * .085 * k + s_ * .012; ax = unit(f_ + h * .42); T.pole(o - ax * .62 * k, o + ax * .52 * k, .019 * k, .021 * k, 'oak', bone='handR', n=8, bow=.01); c = o + ax * .50 * k; L, wd = .52 * k, .19 * k; nu, nv = 8, 9; V = np.array([c + ax * L * v + s_ * (u * wd * np.interp(v, [0, .12, .3, 1], [.35, .8, 1, .94])) + h * (.075 * k * (u * u) - .05 * k * v * v + .012) for v in np.linspace(0, 1, nv + 1) for u in np.linspace(-1, 1, nu + 1)]); G = grid(None, nu, nv); n = normals(V, G); m0 = len(V); T.add((np.vstack([V + n * .010, V - n * .010]), np.vstack([G, G[:, ::-1] + m0, *[[(a, b, a + m0), (b, b + m0, a + m0)] for a, b in (lambda r: list(zip(r, r[1:] + r[:1])))([*range(0, nu + 1), *range(2 * nu + 1, m0, nu + 1), *range(m0 - 2, m0 - nu - 2, -1), *range(m0 - 2 * nu - 2, 0, -(nu + 1))])]]), None), 'oak', bone='handR'); T.tip = c + ax * L
    T.add(put(lump((.13 * k, .035 * k, .13 * k), g, sub=2), (0, 0, 0)) if 0 else lump((.10 * k, .05 * k, .10 * k), g, c + ax * L * .42 + h * -.0, .3, 2), 'flour', bone='handR'); [T.add(tube([o + ax * t * k + s_ * .03 + h * .0, o + ax * t * k - h * .028, o + ax * t * k - s_ * .03], .008, 4), 'rope', bone='handR') for t in (-.05, .0, .05)]
    T.spot(M - D * .05 * k, .205 * k, (.15, .012, .010), .95, .25); T.spot(e(1.5 * math.pi, .25, .07), .11 * k, (.22, .018, .012), .9, .25, e(1.5 * math.pi, .52, .02)); [T.spot(e(a * math.pi, .262, .05), .055 * k, (.24, .05, .045), .8, .35) for a in np.linspace(0, 2, 15)[:-1]]; [T.spot(e(a * math.pi, .30, .02), .028 * k, (.21, .016, .012), .85, .25, e(a * math.pi, .47, -.02) - UP * .12 * k) for a in (1.2, 1.36, 1.66, 1.82)]
    T.spot(P(-.02, .86, .30), .15 * k, (.20, .016, .012), .9, .35, P(.02, .50, .34)); T.spot(b0, .12, (.20, .03, .025), .8, .35); T.spot(p(0, -.085, .09), .035, (.16, .03, .02), .6, .3, p(0, -.13, .06)); livid(T, at, k, col=(.15, .10, .13), much=.45); return T
