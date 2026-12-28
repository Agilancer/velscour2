"""Kaldurra, the Hearth of the World, as much of her as goes into a picture at once: a head on a neck, a length of flank (the walls are made of many), one hand, one folded leg, a wing; and what she lies round: a nest, an egg, and the same egg afterwards (docs/LAIRS.md).

    bash tools/blend/make.sh clay|build lairs_d lair_kald lair_kald_flank ...

Metres of the game. Her head looks to +z and lies on the ground; a length of flank runs along z, its inner side to +x, and fits the next one every PITCH metres."""
import flesh
from flesh import *
V3 = lambda *p: np.array(p, float)
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
PITCH = 3.0
def dye(T, **k):
    """Colours of our own: name=(picture or None, (r, g, b), metres to a tile, roughness[, metal[, cloth[, shine]]])."""
    for n, (pic, c, tile, ro, *m) in k.items(): m = [*m, 0, 0, 0][:3]; T.r.setdefault('mix', {})[n] = dict(pic=pic, c=tuple(c), tile=tile, rough=ro, metal=m[0], cloth=m[1], up=0, shine=m[2])
def bones(T, at, kin, tips, rig): T.at = {b: V3(*p) for b, p in at.items()}; T.kin = {b: kin[b] for b in at}; T.tips = {b: V3(*p) for b, p in tips.items()}; T.rig = rig; flesh.KID.update(kin); return list(at)
# old iron on top, warm umber below it, ivory where she lies on it, and embers wherever two scales part
HER = dict(hide=('OWN:skin', (.270, .160, .115), 2.4, .72), seam=('OWN:skin', (.55, .115, .030), 1.6, .7, 0, 0, .34), scale1=('OWN:slag', (.290, .225, .195), 2.2, .50, .12), scale2=('OWN:slag', (.390, .265, .195), 2.2, .54, .12), scale3=('OWN:slag', (.195, .170, .170), 2.2, .46, .16), scute=('OWN:lime', (.500, .385, .255), 1.5, .55), horn=('OWN:slag', (.430, .345, .250), 1.6, .46), claw=('OWN:slag', (.110, .095, .090), 1.2, .32, .1), tooth_=('OWN:ivory', (.780, .680, .480), .8, .38), gum=('OWN:skin', (.230, .060, .045), .8, .36), tongue=('OWN:skin', (.230, .085, .070), .8, .40), gullet=(None, (1., .46, .09), 1, .6, 0, 0, 1.3), whites=(None, (.98, .50, .06), 1, .2, 0, 0, .75), slit=(None, (.012, .008, .008), 1, .2), scar=('OWN:skin', (.360, .185, .140), 1.4, .6))
def cells(P, f=1., seed=0):
    """How far each point is from the seam between two cells (0 on the seam): what makes hide out of clay."""
    P = np.asarray(P, float) * f; I_ = np.floor(P).astype(np.int64); a = np.full(len(P), 9.); b = a.copy()
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            for dz in (-1, 0, 1):
                C = I_ + (dx, dy, dz); h = (C[:, 0] * 73856093 ^ C[:, 1] * 19349663 ^ C[:, 2] * 83492791 ^ seed * 912931) & 0x7fffffff; j = np.column_stack([(h * k % 1009) / 1009. for k in (31, 57, 97)]); d = np.linalg.norm(C + .1 + .8 * j - P, axis=1); c = d < a; b = np.where(c, a, np.minimum(b, d)); a = np.where(c, d, a)
    return b - a
def shield(p, d, n, l, w, th=.10, keel=.10, point=.35, sink=.10):
    """One scale at p: d the way it points, n the way it looks, l long, w wide. Its root is sunk, its tip stands off."""
    d, n = unit(d), unit(n); d = unit(d - n * (d @ n)); s = np.cross(n, d); V = []; rows = ((-.50, .72, -sink), (-.10, 1.0, th * .5), (.24, .92, th * .9), (.50, 1 - point * 1.5, th))
    for a, b, h in rows: V += [p + d * a * l - s * b * w / 2 + n * (h - .05), p + d * (a + .02) * l + n * (h + keel), p + d * a * l + s * b * w / 2 + n * (h - .05)]
    V.append(p + d * .66 * l + n * (th + keel * .3)); V += [p + d * .20 * l - s * .9 * w / 2 - n * .04, p + d * .60 * l - n * .02, p + d * .20 * l + s * .9 * w / 2 - n * .04]; F = []
    for r in range(3):
        for c in range(2): a = r * 3 + c; F += [(a, a + 1, a + 3), (a + 1, a + 4, a + 3)]
    F += [(9, 10, 12), (10, 11, 12), (6, 9, 13), (9, 12, 13), (12, 14, 13), (11, 15, 12), (12, 15, 14), (8, 15, 11)]; V, F = np.array(V), np.array(F); c = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); return V, (F if c @ n > 0 else F[:, ::-1]), None
def spike(T, a, b, c, r, stuff, bone=None, n=7, rings=0):
    """A horn or a claw from a, bent by b, to its point c. rings: how it has grown."""
    P = spline([a, b, c], 5 if rings > 4 or r > .24 else 2 if stuff == 'tooth_' else 3); t = np.linspace(0, 1, len(P)); R = r * (1 - t ** 1.4 * .97) * (1 + (.07 * np.sin(t * rings * TAU) if rings else 0)); T.add(tube(P, R, n), stuff, bone=bone)
def sorts(T): return ('scale1', 'scale1', 'scale2', 'scale3')[int(T.g.integers(0, 4))]


# ------------------------------------------------------------------------------------------------ the head, and the neck it comes in on
@make
def lair_kald():
    """Kaldurra. Older than the word for it. One horn is broken off, the lids are heavy, there is a light behind her teeth, and she has not eaten since she lay down."""
    T = Thing('lair_kald', 960, body=1, sat=1., cloud=.05, light=1.05, grit=.5, blood=.06, land=('dust', .06), height=3.2, scale=2.6, sheet=2048); g = T.g; dye(T, **HER)
    at, kin, tips = {}, {}, {}
    def bone(b, k, p, tip=None): at[b] = V3(*p); kin[b] = k; tips.update({b: V3(*tip)} if tip is not None else {})
    bone('head', None, (0, 1.25, -1.75), (0, 1.15, 2.6)); bone('jaw', 'head', (0, .86, -1.50), (0, .36, 2.3)); bone('tong', 'jaw', (0, .62, -.6), (0, .60, 1.5))
    for q, s in (('L', 1), ('R', -1)): bone('eye' + q, 'head', (s * .70, 1.46, -.20), (s * 1.0, 1.50, -.02)); bone('lid' + q, 'head', (s * .66, 1.46, -.22), (s * .92, 1.80, -.10)); bone('fri' + q, 'head', (s * .85, 1.05, -1.9), (s * 2.1, 1.1, -3.0)); bone('nos' + q, 'head', (s * .22, 1.18, 2.2), (s * .24, 1.3, 2.5))
    NZ = [-2.35, -4.3, -6.3, -8.4, -10.6, -12.9, -15.4]
    for i in range(6): bone(f'nec{i}', 'head' if not i else f'nec{i - 1}', (0, 1.25 + .02 * i, NZ[i]), (0, 1.4, NZ[6]) if i == 5 else None)
    names = bones(T, at, kin, tips, 'lair_kald'); rough_ = lambda V, N: .050 * np.clip(cells(V * [1, 1, .62], 2.9, 3), 0, .30) / .30 - .030 + .012 * nz(V, 6, 4)
    # ---- the upper half
    C = Clay(.034).on('head'); E = lambda p, r, k=.16, op=1: C.egg(V3(*p), V3(*r), None, k, op); P = lambda L, r, k=.12, op=1, flat=None: C.path([V3(*p) for p in L], r, k, op, flat=flat)
    E((0, 1.36, -1.15), (.92, .60, 1.02)); P([(0, 1.36, -.7), (0, 1.20, .5), (0, 1.03, 1.5), (0, .98, 2.15)], [.74, .60, .47, .43], .2, flat=((0, 1, 0), .74)); E((0, 1.10, 2.18), (.50, .27, .40)); E((0, 1.36, -2.0), (.80, .62, .70))
    P([(0, 1.80, -1.2), (0, 1.62, -.1), (0, 1.38, 1.0), (0, 1.27, 1.9)], [.16, .13, .11, .13], .16)
    for s in (-1, 1):
        P([(s * .40, 1.60, .42), (s * .70, 1.78, -.10), (s * .92, 1.80, -.85), (s * .86, 1.74, -1.6)], [.10, .19, .22, .18], .10); P([(s * .66, 1.10, .15), (s * .92, 1.10, -.6), (s * 1.06, 1.02, -1.5), (s * .95, 1.0, -2.1)], [.15, .23, .32, .26], .16); E((s * .95, .92, -1.55), (.32, .46, .56)); P([(s * .74, .86, -.8), (s * .62, .84, .1), (s * .52, .80, 1.1), (s * .42, .78, 2.0), (0, .77, 2.42)], [.15, .15, .14, .15, .15], .12)
        E((s * .82, 1.45, -.18), (.26, .19, .32), .07, -1); E((s * .21, 1.23, 2.44), (.10, .085, .17), .05, -1); P([(s * .10, 1.27, 2.36), (s * .21, 1.36, 2.30), (s * .33, 1.26, 2.24)], [.055, .075, .06], .05); E((s * .40, 1.12, 1.15), (.14, .16, .55), .16, -1); P([(s * .66, 1.24, -.42), (s * .98, 1.28, -.10)], [.07, .07], .05)
        E((s * .60, 1.24, .70), (.10, .07, .5), .10)
    E((0, .60, .4), (.52, .30, 2.4), .08, -1); E((0, .62, -1.2), (.46, .34, .9), .10, -1)
    V, F, N = C.skin(rough_); v, f = fewer(V, F, 4250, np.clip(1 - np.abs(V[:, 2] - .3) / 2.6, 0, 1) * .5); W = np.zeros((len(v), len(names))); nw = np.zeros(len(v)); 
    for q, s in (('L', 1), ('R', -1)): w = sst(.36, .16, np.linalg.norm((v - at['nos' + q] - V3(0, .06, .12)) * [1, 1, .8], axis=1)) * .8; W[:, names.index('nos' + q)] = w; nw += w
    W[:, 0] = 1 - nw; T.add((v, f, None), 'hide', bone='*', fine=(V, N), W=W); T.P[-1]['full'] = (V, F); hv, hf = v, f
    # ---- the lower half
    J = Clay(.034).on('jaw'); [J.path([V3(s * .92, .78, -1.62), V3(s * .82, .50, -.8), V3(s * .60, .40, .3), V3(s * .44, .37, 1.4), V3(s * .22, .37, 2.10), V3(0, .37, 2.22)], [.27, .25, .20, .17, .16, .16], .12) for s in (-1, 1)]; J.egg(V3(0, .30, -.1), V3(.70, .18, 2.1), None, .14); J.egg(V3(0, .30, 1.8), V3(.34, .20, .44), None, .14); J.path([V3(0, .30, -1.6), V3(0, .16, -.2), V3(0, .15, 1.2)], [.22, .13, .10], .16); J.egg(V3(0, .62, .5), V3(.34, .20, 1.7), None, .08, -1)
    V, F, N = J.skin(rough_); v, f = fewer(V, F, 1700); T.add((v, f, None), 'hide', bone='jaw', fine=(V, N)); T.P[-1]['full'] = (V, F); jv, jf = v, f
    # ---- inside: gums, teeth of every length, a tongue, and the fire
    T.add(lump((.44, .26, .50), g, (0, .70, -1.30), .06, 2), 'gullet', bone='head'); [T.add(tube(spline([(s * .66, .74, -.7), (s * .53, .73, .2), (s * .42, .70, 1.2), (s * .30, .70, 2.0), (0, .70, 2.28)], 3), .085, 6), 'gum', bone='head') for s in (-1, 1)]; [T.add(tube(spline([(s * .74, .64, -.8), (s * .52, .56, .3), (s * .37, .52, 1.4), (s * .20, .52, 2.02), (0, .52, 2.12)], 3), .080, 6), 'gum', bone='jaw') for s in (-1, 1)]
    T.add(tube(spline([(0, .44, -.9), (0, .54, -.2), (0, .56, .7), (0, .52, 1.4)], 4), np.array([.26, .27, .27, .26, .26, .25, .24, .22, .20, .17, .12, .07, .02]), 9, flat=.42), 'tongue', bone='tong')
    for s in (-1, 1):
        U = spline([(s * .68, .70, -.65), (s * .55, .69, .2), (s * .44, .66, 1.2), (s * .33, .66, 1.95), (s * .10, .66, 2.34)], 6); m = len(U) - 1
        for i, t in enumerate(np.linspace(.02, .99, 13)):
            if (s, i) in ((1, 5), (-1, 9), (-1, 3)): continue                                           # some have gone, in a thousand years
            p = U[int(t * m)]; l = (.30, .24, .34, .22, .30, .36, .24, .42, .30, .56, .34, .40, .26)[i] * g.uniform(.85, 1.1); l *= .4 if (s, i) == (1, 9) else 1; spike(T, p, p + V3(s * .035, -l * .5, .02), p + V3(-s * .02, -l, -.05), .062 + .06 * l, 'tooth_', 'head', 5)
        U = spline([(s * .74, .62, -.7), (s * .54, .54, .3), (s * .40, .50, 1.4), (s * .24, .50, 1.98), (s * .07, .50, 2.12)], 6); m = len(U) - 1
        for i, t in enumerate(np.linspace(.04, .98, 11)):
            if (s, i) in ((1, 2), (-1, 6)): continue
            p = U[int(t * m)]; l = (.20, .26, .20, .30, .22, .28, .22, .34, .26, .46, .24)[i] * g.uniform(.85, 1.1); spike(T, p, p + V3(s * .04, l * .5, .02), p + V3(s * .02, l, -.04), .055 + .06 * l, 'tooth_', 'jaw', 5)
    # ---- eyes like the door of an oven, with a slit; the lid comes down over it from above
    for q, s in (('L', 1), ('R', -1)):
        c = V3(s * .69, 1.455, -.19); d = unit(V3(s * .92, .12, .36)); T.add(lump(.205, g, c, 0, 2), 'whites', bone='eye' + q); T.add(put(lump((.034, .150, .030), g, (0, 0, 0), 0, 2), c + d * .196, (0, 0, 0)), 'slit', bone='eye' + q); R = towards(V3(0, 0, 1), d)
        L = []
        for a0, a1 in ((-14, 100),):
            V = []; nn, mm = 12, 5
            for j in range(mm + 1):
                t = math.radians(-10 + 118 * j / mm); k = .225 + (.030 if j < 2 else .012)
                for i in range(nn + 1): f = math.radians(-88 + 176 * i / nn); V.append(R @ V3(math.sin(f) * k, math.cos(f) * math.sin(t) * k, math.cos(f) * math.cos(t) * k) + c)
            V = np.array(V); G = grid(None, nn, mm); n0 = np.cross(V[G[70][1]] - V[G[70][0]], V[G[70][2]] - V[G[70][0]]); G = G if n0 @ (V[G[70][0]] - c) > 0 else G[:, ::-1]; T.add(backed(V, G), 'hide', bone='lid' + q)
        for i in range(5): a = math.radians(-62 + 31 * i); o = c + R @ V3(math.sin(a) * .27, .17 + .06 * math.cos(a * 1.4), .10); spike(T, o - d * .06, o + V3(s * .10, .10, -.02), o + V3(s * .13, .20 + .05 * (i % 2), -.14), .062, 'horn', 'head', 5)
    # ---- the crown: horns that have grown a thousand rings, the left one broken; what stands about her cheeks
    spike(T, V3(-.52, 1.80, -1.45), V3(-1.05, 2.60, -2.60), V3(-.95, 2.75, -4.50), .36, 'horn', 'head', 10, 9); b = spline([V3(.52, 1.80, -1.45), V3(.92, 2.38, -2.20), V3(1.12, 2.66, -2.95)], 5); T.add(tube(b, np.linspace(.36, .26, len(b)) * (1 + .06 * np.sin(np.arange(len(b)) * 2.2)), 10), 'horn', bone='head'); [spike(T, b[-1] + V3(*o) * .14, b[-1] + V3(*o) * .16 + V3(.05, .05, -.12), b[-1] + V3(*o) * .15 + V3(.07, .10, -.2 - .16 * i), .10, 'tooth_', 'head', 5) for i, o in enumerate(((1, 0, 0), (-.5, .8, 0), (-.4, -.8, 0)))]
    for s in (-1, 1):
        q = 'L' if s > 0 else 'R'; spike(T, V3(s * .30, 1.86, -1.7), V3(s * .46, 2.26, -2.4), V3(s * .40, 2.34, -3.2), .17, 'horn', 'head', 7, 5)
        for i, (y, z, l) in enumerate(((1.42, -1.90, 1.25), (1.12, -1.95, 1.5), (.82, -1.85, 1.15), (.58, -1.65, .8))): a = V3(s * 1.0, y, z); spike(T, a, a + V3(s * .55, .05 + .1 * (1 - i), -.45) * l, a + V3(s * .80, .10 - .14 * i, -1.15) * l, .15, 'horn', 'fri' + q, 6, 3)
        for a, b in (((1.38, -1.92), (1.10, -1.95)), ((1.08, -1.95), (.80, -1.85)), ((.80, -1.85), (.60, -1.65))):       # skin between the spines
            A0, B0 = V3(s * 1.0, *a), V3(s * 1.0, *b); A1, B1 = A0 + V3(s * .85, .06, -.85), B0 + V3(s * .75, -.06, -.80); V = np.array([A0, A0 * .5 + A1 * .5, A1, B0, B0 * .5 + B1 * .5, B1, (A1 + B1) / 2 + V3(-s * .22, 0, .22)]); G = np.array([(0, 1, 3), (1, 4, 3), (1, 2, 6), (1, 6, 4), (6, 5, 4)]); T.add(backed(V, G), 'scar', bone='fri' + q)
        for i in range(5): p = V3(s * (.80 - .07 * i), .30 - .02 * i, -1.3 + .62 * i); spike(T, p, p + V3(s * .10, -.10, -.10), p + V3(s * .12, -.20, -.34), .085, 'horn', 'jaw', 5)
    spike(T, V3(0, .20, 1.98), V3(0, .02, 2.02), V3(0, -.10, 1.72), .11, 'horn', 'jaw', 6); spike(T, V3(0, 1.24, 2.0), V3(0, 1.60, 2.06), V3(0, 1.84, 1.76), .17, 'horn', 'head', 7, 3)
    # ---- scales on brow, bridge and cheek
    ask = on(hv, hf); 
    def lay(p, d, n0, l, w, stuff=None, bone_='head', **k): h = ask.tree.ray_cast(Vector(V3(*p) + V3(*n0) * 1.2), Vector(-unit(V3(*n0))), 2.6); h[0] is not None and T.add(shield(np.array(h[0]), V3(*d), unit(unit(np.array(h[1]) * (1 if np.array(h[1]) @ V3(*n0) > 0 else -1)) * .35 + unit(V3(*n0)) * .65), l, w, sink=.03, **k), stuff or sorts(T), bone=bone_)
    for i, z in enumerate(np.linspace(1.75, -1.9, 12)): w = .34 + .30 * i / 11; lay((0, 1.4, z), (0, 0, -1), (0, 1, 0), .66, w * 1.25, th=.045, keel=.05)
    for s in (-1, 1):
        for i, z in enumerate(np.linspace(1.6, -1.75, 11)): w = .28 + .20 * i / 10; lay((s * (.26 + .020 * i), 1.3, z - .15), (s * .10, 0, -1), (s * .45, 1, 0), .60, w * 1.2, th=.035, keel=.035)
        for i, z in enumerate(np.linspace(-.45, -2.1, 5)): lay((s * (.62 + .02 * i), 1.6, z), (s * .2, 0, -1), (s * .55, 1, 0), .66, .50, th=.045, keel=.05)
        for i, z in enumerate(np.linspace(1.2, -1.7, 8)): lay((s * .7, 1.02, z), (0, -.12, -1), (s, .12, 0), .56, .34 + .02 * i, th=.03, keel=.035)
    # ---- the neck: a tube with a hide of its own, plates above, broad scutes below, embers in every seam
    Z = np.linspace(-1.5, NZ[6], 40); R = np.interp(Z, [NZ[6], -10, -4, -2.3, -1.5], [1.75, 1.45, 1.08, .92, .74]); c = np.column_stack([Z * 0, 1.22 + .05 * np.sin(Z), Z]); nn = 16; m = tube(c, R, nn, cap=False); W = np.zeros((len(m[0]), len(names))); J_ = [at['head'][2] + .1] + NZ[:6]; I_ = [names.index('head')] + [names.index(f'nec{i}') for i in range(6)]; mid = [(NZ[i] + NZ[i + 1]) / 2 for i in range(6)]
    def nw_(z):
        w = np.zeros((len(z), len(names))); K_ = np.array([-1.7] + mid); x = np.interp(-z, -K_, np.arange(7)); lo = np.clip(np.floor(x).astype(int), 0, 5); fr = sst(.12, .88, x - lo)
        for l in range(6): q = lo == l; w[q, I_[l]] = 1 - fr[q]; w[q, I_[l + 1]] = fr[q]
        return w
    T.add(m, 'hide', bone='*', W=nw_(m[0][:, 2]))
    k = 0; z = -1.7
    while z > NZ[6] + .4:
        r = np.interp(z, Z[::-1], R[::-1]); L = []; S_ = {}
        for j in range(11):
            a = math.radians(-125 + 250 * (j + .5 * (k % 2)) / 10.5); n = V3(math.sin(a), math.cos(a), 0)
            if abs(math.degrees(a)) > 128: continue
            S_.setdefault(sorts(T), []).append(shield(V3(0, 1.22, z) + n * r * 1.0, V3(0, .0, -1), n, 1.02, r * .56, th=.12, keel=.09, sink=.12))
        for st, L in S_.items(): v, f, _ = many(L); T.add((v, f, None), st, bone='*', W=nw_(v[:, 2]))
        V = []; n_ = 6
        for y, dz in ((1.0, .42), (1.09, .30), (1.12, -.40), (1.02, -.46)): V += [V3(math.sin(a) * r * y, 1.22 + math.cos(a) * r * y, z + dz) for a in np.radians(np.linspace(118, 242, n_ + 1))]
        V = np.array(V); G = grid(None, n_, 3); n0 = np.cross(V[G[8][1]] - V[G[8][0]], V[G[8][2]] - V[G[8][0]]); G = G if n0[1] < 0 else G[:, ::-1]; T.add((V, G, None), 'scute', bone='*', W=nw_(V[:, 2]))
        if k % 2 == 0: h = .55 + .35 * min(1, -z / 9); a = V3(0, 1.22 + r * .98, z); v, f, u = tube(spline([a, a + V3(0, h * .7, -.25), a + V3(0, h * 1.1, -.85)], 3), [.20, .19, .17, .13, .09, .05, .01], 6, flat=.45); T.add((v, f, u), 'horn', bone='*', W=nw_(np.full(len(v), z)))
        z -= .74; k += 1
    # what somebody once left in her, and what has healed over it
    a = V3(.52, 1.9, -5.4); T.add(tube([a - V3(0, .5, 0), a + V3(.10, .5, .06), a + V3(.22, 1.3, .15)], .045, 6), 'horn', bone='nec1'); T.spot(a, .5, (.36, .14, .10), .6, .6)
    T.spot((-.66, 1.70, -.2), .12, (.46, .24, .18), .8, .5, (-.92, 1.12, .30)); T.spot((0, .95, 2.35), .5, (.045, .035, .034), .75, .7); T.spot((0, .40, 1.9), .5, (.05, .04, .038), .6, .7); [T.spot((s * .7, 1.05, .2), .5, (.24, .15, .11), .35, .7, (s * .5, 1.0, 1.6)) for s in (-1, 1)]
    T.r['points'] = {'head': ('head', (0, 1.3, .4)), 'chest': ('head', (0, 1.2, -1.2)), 'mouth': ('head', (0, .75, 2.2)), 'handL': ('jaw', (.4, .5, 1.6)), 'handR': ('jaw', (-.4, .5, 1.6))}; return T


# ------------------------------------------------------------------------------------------------ a length of her side
def side(a): return V3(2.75 * math.cos(a) * (1.06 if a < .5 else 1.), 2.45 + 2.95 * math.sin(a), 0), unit(V3(math.cos(a) / 2.75, math.sin(a) / 2.95, 0))
@make
def lair_kald_flank():
    """Three metres of her, seen from the nest: the broad scutes she lies on, scales as large as shields above them, a comb of spines along the top. It goes on at both ends."""
    T = Thing('lair_kald_flank', 961, sat=1., light=1.05, two=1, out=1024, blood=.05, cloud=.06, grit=.5, scale=2.4, land=('dust', .10)); g = T.g; dye(T, **HER); n = 26; A = np.radians(np.linspace(-56, 214, n + 1)); V = []
    for z in np.linspace(-PITCH / 2 - .05, PITCH / 2 + .05, 4): V += [side(a)[0] - side(a)[1] * .06 + V3(0, 0, z) for a in A]
    V = np.array(V); G = grid(None, n, 3); n0 = np.cross(V[G[10][1]] - V[G[10][0]], V[G[10][2]] - V[G[10][0]]); G = G if n0 @ side(A[10])[1] > 0 else G[:, ::-1]; T.add((V, G, None), 'seam')
    # below: scutes, four to a length, each a lip over the next
    for i in range(4):
        z = -PITCH / 2 + PITCH * (i + .5) / 4; V = []; a_ = np.radians(np.linspace(-56, 4 + 5 * (i % 2), 7))
        for k, dz in ((-.06, .40), (.10, .33), (.30, -.22), (.22, -.44), (-.04, -.46)): V += [side(a)[0] + side(a)[1] * k * (1 - .55 * abs(j / 6 * 2 - 1) ** 4) + V3(0, 0, z + dz) for j, a in enumerate(a_)]
        V = np.array(V) + g.normal(0, .010, (len(V), 3)); G = grid(None, 6, 4); n0 = np.cross(V[G[15][1]] - V[G[15][0]], V[G[15][2]] - V[G[15][0]]); G = G if n0 @ side(a_[3])[1] > 0 else G[:, ::-1]; T.add((V, G, None), 'scute')
    # above: rows of shields, every second row shifted by half; larger towards the back
    a = math.radians(7); k = 0
    while a < math.radians(206):
        big = 1 + .42 * math.sin(np.clip((a - .2) / 2.4, 0, 1) * math.pi); w = .80 * big; c = 3 if big > 1.22 else 4; step = PITCH / c
        for i in range(c): p, nn = side(a + g.normal(0, .010)); T.add(shield(p + V3(0, 0, -PITCH / 2 + step * (i + .5 * (k % 2) + .25)), V3(.0, -.10 * math.copysign(1, math.cos(a)), -1) , nn, step * 1.52, w * 1.26, th=.17 * big, keel=.11 * big, sink=.14, point=.36), sorts(T))
        a += w * .76 / 2.85; k += 1
    # the comb
    for z, h in ((-1.0, 1.35), (.0, 1.75), (1.0, 1.2)): p, nn = side(math.radians(97)); p = p + V3(0, -.1, z); T.add(tube(spline([p, p + V3(-.05, h * .62, -.28), p + V3(-.10, h, -.95)], 3), np.array([.34, .33, .29, .23, .16, .09, .01]), 7, flat=.40), 'horn')
    for z, d in ((-.5, 74), (.55, 76)): p, nn = side(math.radians(d)); p = p + V3(0, 0, z); T.add(tube(spline([p, p + nn * .5 + V3(0, 0, -.15), p + nn * .72 + V3(0, 0, -.55)], 3), np.array([.17, .165, .15, .12, .08, .05, .01]), 6), 'horn')
    [T.spot(V3(2.6, .35, z), .75, (.075, .060, .055), .8, .9) for z in (-1.2, 0, 1.2)]; return T


# ------------------------------------------------------------------------------------------------ a hand, a leg, a wing
def paw(C, T, spread, long, k, thick=1.):
    """Four toes ahead and one behind, each with a claw as long as a man's arm; the ball of it lies over nought."""
    C.egg(V3(0, .62, -.1) * k, V3(1.05, .58, 1.15) * k, None, .3 * k); tips = []
    for i, (a, l) in enumerate(((-.62, .92), (-.20, 1.08), (.22, 1.05), (.64, .90))):
        a *= spread; d = V3(math.sin(a), 0, math.cos(a)); L = 1.55 * long * l * k; o = d * .75 * k + V3(0, .55, 0) * k; b, c = o + d * L * .48 + V3(0, .34, 0) * k, o + d * L * .98 - V3(0, .16, 0) * k; r = .33 * thick * k; C.path([V3(math.sin(a) * .3, .68, -.1) * k, o, b, c], [r * 1.25, r * 1.15, r * 1.08, r * .82], .16 * k, n=3); C.egg(b, r * 1.22, None, .1 * k); C.egg(o + V3(0, .06, 0) * k, r * 1.28, None, .1 * k); C.egg(c - V3(0, .06, 0) * k, r * 1.0, None, .08 * k); tips.append((c, d, r))
    b = V3(.35, .5, -1.0) * k; e = b + V3(.35, -.20, -.75) * k; C.cap(b, e, .30 * thick * k, .22 * thick * k, .14 * k); tips.append((e, unit(V3(.35, 0, -1)), .24 * thick * k)); return tips
def toes(T, tips, k):
    for c, d, r in tips: spike(T, c - d * r * .3 + V3(0, .04, 0) * k, c + d * r * 1.9 + V3(0, .16, 0) * k, c + d * r * 3.1 - V3(0, .46, 0) * k, r * .80, 'claw', n=8)
def plated(T, V, F, L, n0, l, w, along_, th=.12, keel=.10, bone=None):
    """Shields on a skin, one at each of the points L, looked for from the side n0."""
    t = on(V, F).tree
    for p, n_ in L:
        n_ = unit(V3(*n_)); h = t.ray_cast(Vector(V3(*p) + n_ * 3), Vector(-n_), 6.)
        if h[0] is None: continue
        q = np.array(h[1]); q = q if q @ n_ > 0 else -q; s = T.g.uniform(.88, 1.12); T.add(shield(np.array(h[0]), V3(*along_(np.array(h[0])) if callable(along_) else along_), q, l * s, w * s, th=th, keel=keel, sink=.1), sorts(T))
hide_ = lambda V, N: .060 * np.clip(cells(V * [1, .8, 1], 2.0, 5), 0, .30) / .30 - .036 + .014 * nz(V, 5, 4)
@make
def lair_kald_claw():
    """Her hand, flat on the ground, and the arm it comes on: up, back, and out of the picture."""
    T = Thing('lair_kald_claw', 962, sat=1., light=1.05, two=1, out=1024, blood=.16, cloud=.05, grit=.5, scale=2.2, land=('dust', .10)); g = T.g; dye(T, **HER); C = Clay(.055); tips = paw(C, T, 1.12, 1.12, 1.15); A = [V3(0, .85, -.5), V3(0, 2.3, -1.6), V3(.1, 4.6, -3.0), V3(.3, 7.2, -4.6), V3(.5, 9.4, -7.2), V3(.7, 10.6, -10.5)]; C.path(A, [.82, .74, .92, 1.22, 1.35, 1.6], .3); C.egg(A[3] + V3(0, .1, .1), V3(1.35, 1.4, 1.3), None, .4); C.path([A[1] + V3(0, 0, -.5), A[2] + V3(0, -.2, -.75), A[3] + V3(0, -.6, -.7)], [.3, .55, .5], .3)
    V, F, N = C.skin(hide_); v, f = fewer(V, F, 3000, sst(2.2, .6, V[:, 1]) * .6); T.add((v, f, None), 'hide', fine=(V, N)); T.P[-1]['full'] = (V, F); toes(T, tips, 1.15); P = spline(A, 6); L = []
    for i in range(3, len(P) - 2, 2): d = unit(P[i + 1] - P[i - 1]); s = unit(np.cross(d, V3(0, .5, 1))); u = unit(np.cross(s, d)); u = u if u[2] > 0 else -u; [L.append((P[i] + s * x * .25, u * math.cos(x * .95) + s * math.sin(x * .95))) for x in ((-1, 0, 1) if i % 4 else (-1.6, -.5, .5, 1.6))]
    plated(T, v, f, L, None, 1.15, .95, lambda p: unit(P[max(0, int(np.argmin(np.linalg.norm(P - p, axis=1))) - 1)] - P[min(len(P) - 1, int(np.argmin(np.linalg.norm(P - p, axis=1))) + 1)]), .14, .12)
    for c, d, r in tips[:4]: plated(T, v, f, [(c - d * r * q, (0, 1, 0)) for q in (.4, 1.7, 3.0, 4.3)], None, .56, .56, tuple(d), .07, .08)
    plated(T, v, f, [((x, .8, z), (0, 1, 0)) for z in (-.2, .45) for x in (-.55, 0, .55)], None, .8, .7, (0, 0, 1), .10, .10)
    for q in (.30, .46, .62): i = int(q * len(P)); d = unit(P[i + 1] - P[i - 1]); b = P[i] - unit(V3(0, .4, 1)) * .45; spike(T, b, b + V3(0, .45, -.65), b + V3(0, 1.2, -1.0), .26, 'horn', n=7)
    [T.spot(c, .5, (.11, .025, .018), .6, .4, c + d * .8) for c, d, r in tips[:4]]; T.spot((0, .1, .3), 1.3, (.08, .06, .055), .55, .9); return T
@make
def lair_kald_haunch():
    """A leg folded under her, the foot flat before it: where the wall begins, one sees that it is somebody."""
    T = Thing('lair_kald_haunch', 963, sat=1., light=1.05, two=1, out=1024, blood=.06, cloud=.05, grit=.5, scale=2.4, land=('dust', .12)); g = T.g; dye(T, **HER); C = Clay(.065); tips = paw(C, T, .9, .95, 1.0); tips = [(c + V3(0, 0, 0), d, r) for c, d, r in tips]; C.egg(V3(0, 3.0, -3.6), V3(1.75, 3.1, 2.7), turn((-24, 0, 0)).T, .5); C.path([V3(0, .75, -.5), V3(0, 1.0, -2.4), V3(0, 1.1, -4.4), V3(0, 1.3, -5.2)], [.62, .62, .72, .8], .3); C.path([V3(0, 4.0, -1.6), V3(0, 2.2, -.9), V3(0, 1.0, -1.6)], [1.0, .85, .6], .4); C.egg(V3(0, 3.9, -1.7), V3(1.05, 1.15, 1.0), None, .4)
    V, F, N = C.skin(hide_); v, f = fewer(V, F, 2600); T.add((v, f, None), 'hide', fine=(V, N)); T.P[-1]['full'] = (V, F); toes(T, tips, 1.); L = []
    for i, y in enumerate(np.arange(1.7, 6.3, .78)):
        for x in (-1, 1): [L.append(((x * .6, y, z), (x, .25 + .1 * i, .1))) for z in np.arange(-5.6 + .45 * (i % 2), -1.0, 1.0)]
        L.append(((0, y, -.6), (0, .4, 1)))
    plated(T, v, f, L, None, 1.35, 1.2, (0, -.75, -.65), .16, .13); plated(T, v, f, [((x, .8, z), (0, 1, 0)) for z in (-.2, .45) for x in (-.5, 0, .5)], None, .8, .7, (0, 0, 1), .10, .10)
    for y, z in ((6.0, -4.2), (5.4, -2.9), (4.9, -1.8)): spike(T, V3(0, y - .3, z), V3(0, y + .5, z - .3), V3(0, y + 1.0, z - 1.1), .28, 'horn', n=7)
    return T
@make
def lair_kald_wing():
    """One wing, spread, from the wrist up: five fingers and the skin between them, mended in three places by nobody."""
    T = Thing('lair_kald_wing', 964, sat=1., light=1.05, two=2, out=1024, blood=.04, cloud=.10, grit=.4, scale=2.6, land=('dust', .05)); g = T.g; dye(T, **HER, sail=('OWN:skin', (.250, .092, .052), 3.4, .66), vein=(None, (1., .26, .04), 1, .7, 0, 0, .24)); W0 = V3(0, 0, 0); ends = [V3(-9.6, 1.2, .8), V3(-8.4, 6.2, .4), V3(-4.3, 9.6, 0), V3(1.0, 10.8, -.2), V3(6.0, 8.8, 0), V3(9.4, 4.0, .4), V3(9.8, .2, .9)]
    B = [spline([W0, e * .52 + V3(0, 1.1, -.5), e], 8) for e in ends]; n = len(B[0]) - 1
    for j in range(len(B) - 1):
        V, U = [], []; m = 7
        for i in range(n + 1):
            for k in range(m + 1): t = k / m; s = i / n; p = B[j][i] * (1 - t) + B[j + 1][i] * t; h = math.sin(t * math.pi); q = p * (1 - .16 * h * s ** 2) + V3(0, 0, -.75 * h * s + .10 * math.sin(k * 2.1 + i * .9 + j)); V.append(q); U.append((q[0], q[1]))
        V = np.array(V); G = grid(None, m, n); hole = np.linalg.norm(V[G].mean(1) - (B[2][11] * .5 + B[3][11] * .5), axis=1) < .55; G = G[~hole] if j == 2 else G; T.add((V, G, np.array(U)), 'sail')
        for t, a, b in ((.32, .22, .92), (.66, .35, .86)):                                   # what runs in it
            P = [V[int(i) * (m + 1) + int(round(t * m))] + V3(.12 * math.sin(i * 1.3), 0, .05) for i in np.linspace(a * n, b * n, 7)]; T.add(tube(P, np.linspace(.055, .015, 7), 4), 'vein'); q = P[3]; T.add(tube([q, q + (B[j][int(.75 * n)] - q) * .5 + V3(0, 0, .04)], [.035, .01], 4), 'vein')
    for j, P in enumerate(B): T.add(tube(P, np.linspace(.42, .09, len(P)), 8), 'hide'); [T.add(lump((.34 - .1 * q, .32 - .1 * q, .34 - .1 * q), g, P[int(q * n)], .1, 1), 'scale3') for q in (.35, .68)]; spike(T, P[-1], P[-1] + unit(P[-1]) * .4, P[-1] + unit(P[-1]) * .8 + V3(0, -.2, .3), .11, 'claw', n=6)
    T.add(lump((.9, .7, .8), g, (0, .1, 0), .1, 2), 'hide'); [spike(T, V3(s * .3, .3, .3), V3(s * .6, .9, .9), V3(s * .5, .6, 1.7), .26, 'claw', n=7) for s in (-1, 1)]; T.add(tube([(0, .2, 0), (0, -3, -.8), (.2, -6, -1.4)], [.62, .7, .9], 9), 'hide')
    for a, b in ((2, 3), (4, 5)): p, q = B[a][9], B[b][10]; T.spot(p * .5 + q * .5, .5, (.38, .20, .14), .7, .7, p * .3 + q * .7)
    return T


# ------------------------------------------------------------------------------------------------ what she lies round
EGG = dict(shell=('OWN:lime', (.760, .680, .540), 2.6, .50, 0, 0, .05), inside_=('OWN:lime', (.700, .630, .500), 2.0, .5), yolk=(None, (1., .50, .06), 1, .28, 0, 0, 1.15), white_=(None, (.86, .80, .66), 1, .20, 0, 0, .10))
TALL, FAT = 4.7, 1.72
def girth(y): u = np.clip(np.asarray(y, float) / TALL, 0, 1); return FAT * np.sqrt(np.clip(1 - (2 * u - 1) ** 2, 0, 1)) * (1.10 - .26 * u)
def eggy(T, nu=40, nv=26):
    """The shell: points by rows, each a little out of true, for it was laid and not turned."""
    Y = TALL * (1 - np.cos(np.linspace(0, math.pi, nv + 1))) / 2; V = np.array([(math.sin(a) * girth(y), y, math.cos(a) * girth(y)) for y in Y for a in np.linspace(0, TAU, nu + 1)]); return V * (1 + .012 * nz(V, .9, 3))[:, None] * [1, 1, 1], grid(None, nu, nv), nu, nv
def speckle(T):
    g = T.g
    for i in range(90): a, y = g.uniform(0, TAU), TALL * g.beta(2.2, 1.6); r = float(girth(y)); T.spot((math.sin(a) * r, y, math.cos(a) * r), g.uniform(.04, .17) * (1.4 if y > 3 else .8), ((.30, .17, .10), (.42, .26, .15), (.20, .13, .10))[i % 3], g.uniform(.45, .85), .6)
    T.spot((0, .2, 0), 1.6, (.17, .11, .08), .75, .8); T.spot((.6, 1.2, 1.2), .7, (.30, .20, .13), .4, .7)
@make
def lair_kald_egg():
    """One egg. It would feed forty. It has been turned every day for a thousand years, and it is worn smooth where she turns it."""
    T = Thing('lair_kald_egg', 965, sat=1., light=1.1, two=1, out=1024, blood=0, cloud=.05, grit=.3, scale=2.2); dye(T, **EGG); V, F, nu, nv = eggy(T); n0 = normals(V, F); F = F if (n0 * (V - [0, 2.3, 0])).sum() > 0 else F[:, ::-1]; T.add((V, F, None), 'shell'); speckle(T); [T.spot((math.sin(a) * 1.7, 1.9 + .2 * math.sin(a * 3), math.cos(a) * 1.7), .30, (.72, .66, .54), .6, .3, (math.sin(a + .35) * 1.7, 1.9, math.cos(a + .35) * 1.7)) for a in np.arange(0, TAU, .7)]; return T
@make
def lair_kald_shell():
    """The same egg when it has been struck: the crown is off, cracks run down it, and what is in it is what is in any egg."""
    T = Thing('lair_kald_shell', 966, sat=1., light=1.1, two=2, out=1024, blood=0, cloud=.05, grit=.3, scale=2.2); g = T.g; dye(T, **EGG); V, F, nu, nv = eggy(T, 44, 30); n0 = normals(V, F); F = F if (n0 * (V - [0, 2.3, 0])).sum() > 0 else F[:, ::-1]; c = V[F].mean(1); a = np.arctan2(c[:, 0], c[:, 2]); edge = 3.45 + .30 * np.sin(a * 5) + .22 * np.sin(a * 11 + 1) - .95 * np.exp(-((a - .15) / .35) ** 2); keep = c[:, 1] < edge; T.add((V, F[keep], None), 'shell'); T.add((V * [.965, .985, .965], F[keep][:, ::-1], None), 'inside_'); speckle(T)
    e = F[keep]; 
    # cracks, and what comes out of them
    for i, a0 in enumerate((.10, .95, -1.05, 1.7, -1.9)):
        y, a_ = (2.5, 3.3, 3.0, 3.2, 3.1)[i], a0; P = []
        while y > (.5, 2.3, 1.9, 1.9, 1.6)[i]: r = float(girth(y)); P.append(V3(math.sin(a_) * r, y, math.cos(a_) * r) * [1.004, 1, 1.004]); y -= g.uniform(.20, .38); a_ += g.normal(0, .16)
        T.add(tube(P, np.linspace(.055, .012, len(P)), 4), 'yolk')
        if i in (0, 2): j = P[1]; T.add(tube([j, j + (P[2] - j) * .7 + V3(.35, 0, 0)], [.035, .008], 4), 'yolk')
    T.add(put(dome_(1.36, .42), (0, 2.45, 0)), 'white_'); T.add(put(lump((.95, .62, .95), g, (0, 0, 0), .05, 3), (.08, 2.78, .22)), 'yolk')
    for a0, l, w in ((.10, 2.6, .20), (.34, 1.9, .13), (-.12, 1.4, .10), (.62, 1.2, .08)):                # it runs down in front
        P = [V3(math.sin(a0) * float(girth(y)) * 1.03, y, math.cos(a0) * float(girth(y)) * 1.03) for y in np.linspace(2.72, 2.72 - l, 8)]; T.add(tube(P, [w * .8, w, w * .8, w * .7, w * .75, w * .85, w * 1.1, w * .5], 7, flat=.55), 'yolk' if l > 1.5 else 'white_')
    cap = F[~keep & (c[:, 1] > 3.75)]; ix = np.unique(cap); mp = np.full(len(V), -1); mp[ix] = np.arange(len(ix)); v = (V[ix] - V3(0, 4.0, 0)) @ turn((158, 20, 14)).T + V3(2.35, .62, 1.35); T.add((v, mp[cap], None), 'shell'); T.add(((v - v.mean(0)) * .97 + v.mean(0), mp[cap][:, ::-1], None), 'inside_')
    for i in range(9): a0, r = g.uniform(-1, 1.6), g.uniform(1.9, 3.0); q = lump((.26, .05, .20), g, (0, 0, 0), .3, 1); T.add(put(q, (math.sin(a0) * r, .55 if r < 2.4 else .38, math.cos(a0) * r), (g.uniform(-30, 30), g.uniform(0, 360), g.uniform(-30, 30))), 'shell')
    return T
def dome_(r, h, n=22, m=4): return lathe([(max(.001, r * math.sin(t)), h * math.cos(t)) for t in np.linspace(0, math.pi / 2, m + 1)][::1], n)
@make
def lair_kald_nest():
    """What she has raked together to lie an egg on: masts, a church's rafters, ribs, a bell, two doors, and the pikes of whoever came before."""
    T = Thing('lair_kald_nest', 967, sat=.95, light=1.05, two=2, out=1024, blood=.10, cloud=.08, grit=.5, scale=1.6, land=('dust', .12)); g = T.g; dye(T, char=('P2:adzed_beam', (.105, .080, .066), 1.1, .9), mast=('P2:adzed_beam', (.220, .165, .120), 1.1, .9), bone_=('OWN:ivory', (.480, .400, .280), 1.4, .7), iron_=('P2:heavy_rust', (.190, .130, .100), 1.0, .6, .5), bell_=('OWN:patina', (.210, .250, .190), 1.4, .5, .4), door_=('P2:oak_planks', (.230, .130, .085), 1.2, .85), ash_=(None, (.200, .180, .165), 1, .97), glow_=(None, (1., .28, .04), 1, .7, 0, 0, .8))
    T.add(put(lathe([(3.35, -.10), (3.2, .18), (2.75, .52), (2.2, .62), (1.5, .40), (.01, .30)], 26), (0, 0, 0)), 'ash_'); T.P[-1]['V'] += g.normal(0, .05, T.P[-1]['V'].shape) * [1, 1, 1]
    for i in range(34):
        a = i / 34 * TAU + g.normal(0, .07); r = g.uniform(2.35, 2.95); c = V3(math.sin(a) * r, .30 + .34 * g.random(), math.cos(a) * r); t = unit(V3(math.cos(a), g.normal(0, .10), -math.sin(a)) + V3(math.sin(a), 0, math.cos(a)) * g.normal(0, .32)); l = g.uniform(.8, 1.75); k = i % 6
        if k in (0, 3): T.add(beam(c - t * l, c + t * l, g.uniform(.17, .28), g.uniform(.16, .24), g, .02, .02), 'char' if k else 'mast')
        elif k == 1: s = V3(0, .5, 0); T.add(tube(spline([c - t * l, c - t * l * .3 + s * .8, c + t * l * .5 + s * .7, c + t * l], 3), np.interp(np.linspace(0, 1, 10), [0, .5, 1], [.06, .11, .04]), 6), 'bone_')
        elif k == 2: T.add(tube([c - t * l * 1.1, c, c + t * l * 1.1], .045, 5), 'mast'); T.add(put(lump((.05, .22, .02), g, (0, 0, 0), 0, 1), c + t * l * 1.1), 'iron_')
        elif k == 4: T.add(tube([c - t * l * .8, c - t * l * .7, c + t * l * .7, c + t * l * .8], [.15, .09, .09, .15], 7), 'bone_')
        else: T.add(beam(c - t * l * .8, c + t * l * .9, .15, .13, g, .03, .02), 'char')
    B = lathe([(.02, .86), (.16, .84), (.24, .70), (.30, .36), (.42, .08), (.50, 0), (.46, 0), (.36, .12), (.02, .6)], 16); T.add(put(B, (-2.35, .62, 1.75), (68, 40, 0), 1.25), 'bell_')
    for p, r in (((2.55, .60, 1.45), (62, 50, 8)), ((-1.2, .62, 2.62), (70, -20, -6))): R = turn(r); T.add(board(V3(*p) - R @ V3(0, .9, 0), V3(*p) + R @ V3(0, .9, 0), .92, .09, g, R @ V3(0, 0, 1)), 'door_'); [T.add(beam(V3(*p) + R @ V3(-.42, y, .06), V3(*p) + R @ V3(.42, y, .06), .10, .04, g, 0, .004, up=R @ V3(0, 0, 1)), 'iron_') for y in (-.55, .5)]
    for i in range(5): a = g.uniform(0, TAU); c = V3(math.sin(a) * 2.9, .42, math.cos(a) * 2.9); T.add(lump((.17, .19, .21), g, c, .10, 2), 'bone_'); [T.spot(c + V3(math.sin(a) * .16 + s * .06 * math.cos(a), .03, math.cos(a) * .17 - s * .06 * math.sin(a)), .05, (.03, .02, .02), 1, .9) for s in (-1, 1)]
    for i in range(22): a = i / 22 * TAU; r = 2.02 + g.normal(0, .12); T.add(lump((.15, .08, .13), g, (math.sin(a) * r, .60, math.cos(a) * r), .3, 1), 'glow_' if i % 3 else 'char')
    return T
