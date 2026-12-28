"""What is sewn, forged and grown onto the people of the long story, in Blender without a window. Called by tools/borrow/storyfolk.py, which brings the body and takes the pieces:
    blender -b --factory-startup -P tools/blend/storyfolk.py -- <name> <body.npz> <bits.npz>
Every piece: points, triangles, colour (as seen, 0 to 1), how rough, how much metal, and what carries it: a joint's name, or 'near': whatever carries the body under it."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from atelier import tube, spline, lump, lathe, put, many, on, grid, unit, normals, turn, meld, smooth, beam
V3 = lambda *p: np.array(p, float)
hexa = lambda h: tuple(int(h.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4))
STEEL, IRON, LEATHER, STRAP, WOOL, LINEN, BRASS, WOOD, PAPER = ('#5a646e', .46, .85), ('#4e5257', .5, .75), ('#5a4230', .7, 0), ('#3c2c22', .72, 0), ('#4a525c', .9, 0), ('#8d8573', .9, 0), ('#8a6f3c', .45, .8), ('#5f4a34', .8, 0), ('#a59773', .92, 0)
class Sewing:
    def __init__(s, f): Z = np.load(f); s.V, s.F, s.N = Z['V'], Z['F'], Z['N']; s.at = dict(zip([str(n) for n in Z['names']], Z['at'])); s.ask = on(s.V, s.F); s.arm = Z['arm']; s.torso = on(s.V, s.F[s.arm[s.F].max(1) < .3]); s.g = np.random.default_rng(7); s.parts = []
    def add(s, m, st, bone='near', flat=False): c, r, k = st; s.parts.append(dict(V=np.asarray(m[0], float), F=np.asarray(m[1]).astype(int), c=hexa(c) if isinstance(c, str) else c, rough=r, metal=k, bone=bone, flat=flat))
    def ray(s, o, d, far=.6, body=False):
        """The first skin one meets, coming from outside towards o."""
        from mathutils import Vector
        d = unit(d); h = (s.torso if body else s.ask).tree.ray_cast(Vector(o + d * far), Vector(-d), far * 1.5); return (np.array(h[0]), np.array(h[1])) if h[0] else (np.asarray(o, float), d)
    def lay(s, P, up=.006):
        """A line that lies on what is under it."""
        out = []
        for p in P: c, n = s.ask(p); n = n if n @ (p - c) >= 0 else -n; out.append(c + n * up)
        return np.array(out)
def strap(T, P, w=.02, t=.004, st=STRAP, bone='near', k=4):
    """A flat band along points, with a thickness; it looks away from the body."""
    P = spline(P, k); T_ = np.gradient(P, axis=0); T_ /= np.linalg.norm(T_, axis=1, keepdims=True) + 1e-9; N = np.array([(lambda c: unit(p - c[0]) if np.linalg.norm(p - c[0]) > 1e-4 else c[1])(T.ask(p)) for p in P]); N = N * .5 + np.roll(N, 1, 0) * .25 + np.roll(N, -1, 0) * .25; B = np.cross(T_, N); B /= np.linalg.norm(B, axis=1, keepdims=True) + 1e-9; q = np.stack([P + B * w, P + B * w * .9 + N * t, P - B * w * .9 + N * t, P - B * w], 1); V = q.reshape(-1, 3); F = []
    for i in range(len(P) - 1): a = i * 4; F += [f for j in range(3) for f in ((a + j, a + j + 4, a + j + 1), (a + j + 1, a + j + 4, a + j + 5))]
    F = np.array(F); n = normals(V, F); F = F[:, ::-1] if (n[1::4] * N).sum() < 0 else F; T.add((V, F), st, bone); return P, N, B
def throat(T, st=('#58483c', .85, 0), r=.053):
    """A neck that is whole all round, from the breastbone into the skull: nobody looks through a man."""
    a, b = T.at['neck'], T.at['head']; T.add(tube([a + V3(0, -.09, -.006), a + V3(0, -.03, 0), a * .5 + b * .5, b + V3(0, .02, .004), b + V3(0, .065, .012)], [r * 1.5, r * 1.12, r, r, r * .9], 12), st, {'neck': .7, 'chest': .3})
def gown(T, st, mud, hem, wide, deep, folds=9, deep_=.020, line=('#2a241d', .95, 0), seed=0, top=.015, nu=40, nv=11):
    """A skirt that is one closed cloth, with a lining, and mud at its hem. All of it hangs on the chains round the waist (bone 'gown')."""
    h, f = T.at['hips'], (T.at['footL'] + T.at['footR']) / 2; y0, y1 = h[1] + top, f[1] + hem; A = np.linspace(0, 2 * math.pi, nu + 1); R0 = []
    for a in A[:-1]: d = V3(math.sin(a), 0, math.cos(a)); q, _ = T.ray(V3(h[0], y0 - .02, h[2]), d, body=True); R0.append(np.clip(np.linalg.norm((q - h) * [1, 0, 1]), .10, .24))
    R0 = np.array(R0); R0 = (R0 + np.roll(R0, 1) + np.roll(R0, -1)) / 3 + .008; R0 = np.r_[R0, R0[0]]; V = []
    for t in np.linspace(0, 1, nv + 1):
        for a, r in zip(A, R0):
            e = 1 / math.hypot(math.sin(a) / wide, math.cos(a) / deep); w_ = deep_ * t ** .8 * (math.cos(folds * a + seed) + .45 * math.cos((folds - 4) * a + 1 + seed)); q = r + (e - r) * t ** .85 + w_; V.append((h[0] + math.sin(a) * q, y0 + (y1 - y0) * t + (.012 * math.sin(3 * a + seed) + .007 * math.sin(11 * a)) * max(0, t - .8) * 5, h[2] + (f[2] + .015 - h[2]) * t + math.cos(a) * q))
    V = np.array(V); F = grid(None, nu, nv); N = normals(V, F); s = 1 if (N[:, [0, 2]] * (V - h)[:, [0, 2]]).sum() > 0 else -1; F = F if s > 0 else F[:, ::-1]; N = N * s; low = F.min(1) >= (nu + 1) * (nv - 1)
    T.add((V, F[~low]), st, 'gown'); T.add((V, F[low]), mud, 'gown'); T.add((V - N * .006, F[:, ::-1]), line, 'gown'); T.add(tube(V[-(nu + 1):], .0042, 4, cap=False), mud, 'gown'); return V.reshape(nv + 1, nu + 1, 3)
def clear(T, P, up=.010):
    """No point of a band lies under the cloth."""
    out = []
    for p in P: d = unit((p - T.at['spine']) * [1, 0, 1]); q, _ = T.ray(V3(T.at['spine'][0], p[1], T.at['spine'][2]), d, body=True); out.append(q + d * up if (q - p) @ d > -up and np.linalg.norm(q - p) < .10 else p)
    return smooth_line(np.array(out), 1)
def over(T, P, up=.014):
    """A strap that goes over a shoulder: each point is looked for from outside and, high up, from above."""
    c, out = T.at['chest'], []
    for p in P:
        k = np.clip((p[1] - c[1] - .02) / .10, 0, 1); d = unit(unit((p - c) * [.35, 0, 1]) * (1 - k * .8) + V3(0, 1, 0) * k); q, _ = T.ray(p, d, .16, body=k < .35); out.append(q + d * up if (q - p) @ d > -up else p)
    P = np.array(out); S = smooth_line(P, 2); out = []
    for s in S: q, _ = T.ray(V3(s[0], c[1], s[2]), V3(0, 1, 0), .30); out.append(V3(s[0], q[1] + up * .8, s[2]) if s[1] > c[1] + .06 and abs(s[2] - c[2]) < .09 and q[1] + up * .8 > s[1] else s)
    return np.array(out)
def band(T, c, rx, rz, h, t, st, a0=0., a1=2 * math.pi, bone=None, n=20):
    """A collar: one closed band, thick, a little wider below."""
    A = np.linspace(a0, a1, n + 1); rows = ((1.10, 0, 0), (1.04, .5, 0), (1.0, 1, 0), (1.0, 1, -1), (1.02, 0, -1)); V = np.array([c + V3(math.sin(a) * (rx * k + t * o), h * y + .004 * math.cos(2 * a), math.cos(a) * (rz * k + t * o)) for k, y, o in rows for a in A]); F = grid(None, n, 4); m = normals(V, F)[:n + 1]; F = F if ((V[:n + 1] - c) * [1, 0, 1] * m).sum() > 0 else F[:, ::-1]; T.add((V, F), st, bone or {'neck': .5, 'chest': .5})
def laid(T, P, up=.006, n=30):
    """A band pulled tight round the trunk: between its points it lies on whatever cloth is there."""
    P = np.array(P); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; Q = np.column_stack([np.interp(np.linspace(0, s[-1], n), s, P[:, i]) for i in range(3)]); c = T.at['chest']; out = []
    for p in Q:
        d = V3(p[0] - c[0] * 1., 0, p[2] - c[2]); h, m = T.ray(V3(c[0], p[1], c[2]), d, body=True); near = np.linalg.norm(h - p) < .075; out.append(h + unit(d) * up if near else p)
    out = np.array(out); return smooth_line(out)
def smooth_line(P, n=2):
    for _ in range(n): P = np.concatenate([P[:1], (P[:-2] + P[1:-1] * 2 + P[2:]) / 4, P[-1:]])
    return P
def ring(c, r, t, axis=(0, 0, 1), n=16, k=5): R = basis(axis); return tube([c + (R[0] * math.cos(a) + R[1] * math.sin(a)) * r for a in np.linspace(0, 2 * math.pi, n + 1)], t, k, cap=False)
def basis(d): d = unit(d); u = unit(np.cross(d, V3(0, 1, 0) if abs(d[1]) < .9 else V3(1, 0, 0))); return u, np.cross(d, u), d


# ------------------------------------------------------------------------------------------------ the briar
STEM, STEM2, THORN, LEAF, LEAF2, ROSE, ROSE2, HEART = ('#4a3a2a', .8, 0), ('#414c2c', .78, 0), ('#7c5a40', .6, 0), ('#3f5230', .6, 0), ('#5a6a3a', .62, 0), ('#8c2230', .7, 0), ('#a8384a', .72, 0), ('#5c1420', .75, 0)
def rose(T, c, d, r=.034, bone='near', st=(ROSE, ROSE2, HEART), layers=((5, 1.0, .62), (5, .76, 1.05), (4, .48, 1.40))):
    """A wild rose that has gone double: three rings of petals, each a cupped spoon with a rolled lip."""
    u, v, d = basis(d); g = T.g
    for li, (n, size, lift) in enumerate(layers):
        L = []
        for i in range(n):
            a = 2 * math.pi * (i + .5 * li + g.uniform(-.12, .12)) / n; e = u * math.cos(a) + v * math.sin(a); s = np.cross(d, e); nu, nv = 3, 3; P = []
            for y in np.linspace(0, 1, nv + 1):
                for x in np.linspace(-1, 1, nu + 1): wd = math.sin(min(1, .18 + y * 1.05) * math.pi * .62) * .62; up = lift * y * (1 - .35 * y) + .22 * abs(x) * y - (.16 * y ** 4 if li < 2 else 0); P.append(c + (e * y * math.cos(lift * .62) + s * x * wd + d * up * .8) * r * size * g.uniform(.96, 1.04))
            F = grid(None, nu, nv); P = np.array(P); n_ = normals(P, F); F = F if (n_ @ (d + e * -.3)).sum() > 0 else F[:, ::-1]; L.append((P, F, None))
        T.add(many(L), st[li], bone)
    T.add(lump(r * .22, g, c + d * r * .22, .1, 1), st[2], bone)
def leaf(T, p, d, up, l=.04, bone='near', st=LEAF):
    d = unit(d); s = unit(np.cross(d, up)); n = np.cross(s, d); a = [(0, 0), (.22, .34), (.5, .46), (.78, .30), (1, 0)]; P = [p + d * l * y + n * l * (.10 * math.sin(y * 3)) for y, _ in a]; V = P + [p + d * l * y + s * l * x + n * l * .14 for y, x in a[1:4]] + [p + d * l * y - s * l * x + n * l * .14 for y, x in a[1:4]]; F = [(0, 1, 5), (1, 6, 5), (1, 2, 6), (2, 7, 6), (2, 3, 7), (3, 4, 7), (0, 8, 1), (8, 9, 1), (1, 9, 2), (9, 10, 2), (2, 10, 3), (3, 10, 4)]; F = np.array(F); V = np.array(V); T.add((V, F), st, bone)
def cane(T, P, r0, r1, st=STEM, bone='near', thorns=.030, leaves=.10, k=3):
    P = spline(P, k); n = len(P); R = np.linspace(r0, r1, n) * (1 + .10 * np.sin(np.arange(n) * 1.9)); T.add(tube(P, R, 4), st, bone); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; g = T.g; TH = []; LF = 0
    for x in np.arange(thorns * .5, l[-1], thorns):
        i = min(n - 2, int(np.searchsorted(l, x))); p, d = P[i], unit(P[i + 1] - P[i]); c, m = T.ask(p); o = unit(p - c + 1e-4) + g.normal(0, .5, 3); o = unit(o - d * (o @ d)); rr = R[i]; q = p + o * rr * .6; h = rr * g.uniform(1.5, 2.3); s = unit(np.cross(d, o)); V = np.array([q + d * rr * .75, q - d * rr * .75, q + s * rr * .38, q - s * rr * .38, q + o * h - d * h * .35]); F = np.array([(0, 2, 4), (2, 1, 4), (1, 3, 4), (3, 0, 4)]); f = normals(V, F); F = F if (np.cross(V[2] - V[0], V[4] - V[0]) @ (d + s)) > 0 else F[:, ::-1]; TH.append((V, F, None))
        if leaves and (LF := LF + thorns) > leaves:
            LF = 0
            for a in (-1, 1): leaf(T, p, o * .8 + s * a * .6 + d * .3, o, g.uniform(.030, .048), bone, (LEAF, LEAF2)[g.integers(2)])
    if TH: T.add(many(TH), THORN, bone, flat=True)
    return P
def briar(T, foe):
    """Grown into the left gauntlet, wound up the forearm to the shoulder, cut back every morning: cane ends with pale cuts, and still a flower or six."""
    at, g = T.at, T.g; e, h, a = at['foreL'], at['handL'], at['armL']; d = unit(h - e); L = np.linalg.norm(h - e); d2 = unit(e - a); L2 = np.linalg.norm(e - a)
    def round_(t, ang, up):                                              # a place on the arm: t 0 the knuckles, 1 the elbow, 2 the shoulder
        if t < 1: c, x = h + d * .06 - d * (L + .06) * t, d
        else: c, x = e - d2 * L2 * (t - 1), d2
        u, v, _ = basis(x); o = u * math.cos(ang) + v * math.sin(ang); p, n = T.ray(c, o, .35); p = p if np.linalg.norm(p - c) < .16 else c + o * .07; return p + o * up
    ends = []
    for j, (t0, t1, a0, turns, r) in enumerate(((-.02, 1.30, .3, 2.3, .0105), (.05, 1.02, 2.4, -1.9, .0092), (.10, 1.72, 4.2, 1.6, .0098), (.0, .72, 5.3, -1.4, .0075), (.35, 1.45, 1.2, 1.5, .0070))[:4]):
        P = [round_(t, a0 + turns * 2 * math.pi * (t - t0) / 1.4, r * .8 + .003 + (.006 * abs(math.sin(i * 1.7)))) for i, t in enumerate(np.linspace(t0, t1, 9))]; P = cane(T, P, r, r * .62, STEM if j % 2 == 0 else STEM2, thorns=.042, leaves=.13); ends.append((P[-1], unit(P[-1] - P[-3]))); T.add(lump(r * .66, g, P[-1], .05, 1), ('#3f3a28', .95, 0))
    # canes that stand off: cut slanting, with their pale faces
    for t, an, l, st in ((.18, .4, .10, STEM2), (.45, 1.6, .13, STEM), (.62, 5.4, .11, STEM2), (.86, .9, .15, STEM), (1.18, 2.2, .12, STEM2), (1.35, .2, .14, STEM)):
        p = round_(t, an, 0); c, n = T.ask(p); o = unit(p - (h + (e - h) * min(1, t)) if t < 1 else p - (e + (a - e) * (t - 1))); w_ = unit(o + V3(.1, .75, -.2)); q = [p - o * .01, p + o * l * .4, p + o * l * .55 + w_ * l * .5, p + o * l * .6 + w_ * l]; P = cane(T, q, .0072, .0050, st, thorns=.024, leaves=.05, k=3); dd = unit(P[-1] - P[-2]); T.add(tube([P[-1] - dd * .001, P[-1] + dd * .004], .0056, 6), ('#3f3a28', .95, 0))
    for t, an, r in ((.10, .5, .040), (.38, 1.4, .038), (.55, 5.4, .042), (.80, .3, .043), (1.12, 1.5, .040), (1.34, 5.5, .040), (1.62, .9, .042)): p = round_(t, an, .020); c, n = T.ask(p); o = unit(p - c); rose(T, p, unit(o + V3(.1, .45, .25)), r)
    for t, an in ((.25, 5.9), (.68, 1.9), (1.0, .8), (1.46, 1.8)): p = round_(t, an, .024); c, n = T.ask(p); o = unit(p - c); T.add(put(lump((.010, .017, .010), g, rough=.05, sub=1), p), HEART); [leaf(T, p - o * .008, o + V3(*g.normal(0, .7, 3)), o, .020, st=LEAF2) for _ in range(3)]


# ------------------------------------------------------------------------------------------------ steel
def sword(T, M, o, bone, L=1.02, sheath=False):
    """Long and plain: a blade with a fuller, a straight bar, a wheel. M: its edge way, its length, its flat; o: where the hand is."""
    f = lambda m, st, flat=False: T.add(((np.asarray(m[0]) @ M) + o, m[1]), st, bone, flat); ys = [.115, .14, .55, .85, L - .03, L + .085]; W = [.0350, .0350, .0315, .0265, .0170, .0010]; t = [.0055, .0052, .0046, .0040, .0032, .0006]; V, F = [], []
    if not sheath:
        for y, w_, z in zip(ys, W, t): V += [(w_, y, 0), (w_ * .36, y, z), (0, y, z * .55), (-w_ * .36, y, z), (-w_, y, 0), (-w_ * .36, y, -z), (0, y, -z * .55), (w_ * .36, y, -z)]
        for i in range(len(ys) - 1):
            for j in range(8): a, b = i * 8 + j, i * 8 + (j + 1) % 8; F += [(a, b, a + 8), (b, b + 8, a + 8)]
        V = np.array(V); F = np.array(F); F = F[:, ::-1] if normals(V, F)[1][2] < 0 else F; e = np.isin(F % 8, (0, 4)).any(1); f((V, F[~e]), ('#838e97', .56, .6), True); f((V, F[e]), ('#a5afb6', .52, .6), True)
    else:
        f(tube([(0, y, 0) for y in (.115, .16, .6, .95, 1.09, 1.12)], [.030, .029, .027, .023, .018, .006], 8, flat=.42), STRAP); f(tube([(0, y, 0) for y in (.118, .122, .165, .170)], [.0315, .033, .033, .0315], 8, flat=.45), STEEL); f(tube([(0, y, 0) for y in (1.02, 1.03, 1.10, 1.135)], [.0215, .0225, .019, .006], 8, flat=.5), STEEL)
    f(tube([(x, .100 + .010 * abs(x) / .12, 0) for x in (-.125, -.118, -.04, 0, .04, .118, .125)], [.007, .0105, .0085, .0125, .0085, .0105, .007], 6), STEEL); f(tube([(0, y, 0) for y in (-.100, -.06, 0, .05, .092)], [.0125, .0145, .0155, .0145, .0135], 7), STRAP)
    f(tube([(.0155 * math.cos(a), -.095 + .180 * a / 50.3, .0155 * math.sin(a)) for a in np.linspace(0, 50.3, 40)], .0022, 3), ('#4c545b', .5, .7)); f(put(lathe([(.0001, -.013), (.017, -.013), (.0255, -.007), (.0255, .007), (.017, .013), (.0001, .013)], 14), (0, -.128, 0), (90, 0, 0)), STEEL)
def shorn(T):
    """Hair cut short with a knife: uneven ends at the brow and the temples; behind, the painted hair lies close."""
    at, g = T.at, T.g; c = at['head'] + V3(0, .075, .005); cols = (('#8b8f93', .85, 0), ('#7a7e83', .85, 0), ('#9a9ea2', .85, 0)); L = [[], [], []]
    for i in range(90):
        a = g.uniform(-math.pi, math.pi); el = g.uniform(.12, 1.35); front = math.cos(a)
        if front < -.35 or el > 1.0 or (front > .30 and el < .62): continue
        if front > -.10 and el < .30: continue
        o = V3(math.sin(a) * math.cos(el), math.sin(el), math.cos(a) * math.cos(el)); p, n = T.ray(c, o, .3)
        if np.linalg.norm(p - c) > .17 or p[1] < at['head'][1] + .075: continue
        back = V3(math.sin(a) * .25, -.7 - .4 * (el < .4), -.6 if front > -.3 else -.05) + g.normal(0, .20, 3); back = unit(back - o * (back @ o)); l = g.uniform(.018, .034) * (1.25 if math.sin(a) > .3 else .9); q = [p - o * .004, p + o * .002 + back * l * .5, p - o * .001 + back * l]; L[g.integers(3)].append(tube(q, [.0072, .0066, .0006], 3, flat=.6, cap=False))
    for m, st in zip(L, cols):
        if m: T.add(many(m), st, 'head')
def averil(T, foe):
    at, g = T.at, T.g; k = at['neck'][1] / 1.5; shorn(T)
    # the cloth at her throat hides where helm and head were changed; wet slate wool, wound three times, no brooch
    c = at['neck'] + V3(0, .078, .010)
    for i in range(4): r = (.104, .096, .088, .084)[i]; T.add(tube([c + V3(math.sin(a) * (r + .006 * math.sin(a * 2 + i)), -.062 + i * .024 + .011 * math.sin(a + i * 1.7) - (.022 - .005 * i) * max(0, math.cos(a)), .004 + math.cos(a) * (r + .010 + .006 * math.cos(a * 3 + i))) for a in np.linspace(math.pi, 3 * math.pi, 15)], (.027, .024, .021, .018)[i], 6, cap=False), (('#323e4d', '#2c3745', '#384554', '#2f3b49')[i], .92, 0), {'neck': .55, 'chest': .45})
    P = [c + V3(.02, -.075, .118)] + [T.ray(at['chest'] + V3(.028 - .010 * i, y, 0), V3(0, 0, 1), body=True)[0] + V3(0, 0, .015) for i, y in enumerate((.10, .05, 0, -.05, -.09))]; T.add(tube(P, [.028, .033, .036, .040, .043, .040], 7, flat=.34), ('#323e4d', .92, 0), 'chest')
    n = len(T.parts); briar(T, foe)
    for p in T.parts[n:]: p['bone'] = 'nearL'                             # what grows on her arm goes with the arm, not with the hip it brushes
    if foe: h, f = at['handR'], at['foreR']; d = unit(h - f); y = unit(V3(0, -.05, 1.) - d * (V3(0, -.05, 1.) @ d)); z = unit(np.cross(d, y)); sword(T, np.array([d, y, z]), h + d * .078, 'handR')
    # the sword hangs across her back: since the briar came, nothing can hang at her left side
    y = unit(V3(.40, -.90, -.02)); z = V3(0, 0, -1.); z = unit(z - y * (z @ y)); x = np.cross(y, z); mid = at['chest'] + V3(-.060, -.06, 0); far = max((T.ray(mid + y * q, V3(0, .05, -1), body=True)[0] - mid) @ -V3(0, 0, 1.) for q in np.linspace(-.30, .30, 13)); o = mid - y * .37 + V3(0, 0, -far - .034); M = np.array([x, y, z])
    if not foe: sword(T, M, o, 'chest', sheath=True)                     # who has drawn has thrown the scabbard off: only its band is left, with an empty ring
    P = []
    for q in np.linspace(.13, .93, 15):                                  # over the right shoulder, across the breastplate, under the left arm: every point of it lies on the steel
        g_ = q * 2 * math.pi - math.pi; d = V3(math.sin(g_) * .9 if q > .5 else math.sin(g_) * .5, 0, math.cos(g_)); py = .20 - .47 * abs(q - .06) / .72 if q < .78 else -.27 + .10 * (q - .78) / .15
        if q < .27: px = -.105 - .03 * (q - .13) / .14; z = -.12 + .24 * (q - .13) / .14; p, _ = T.ray(V3(at['chest'][0] + px, at['chest'][1] + .02, at['chest'][2] + z), V3(0, 1, 0), body=True); P.append(p + V3(0, .012, 0)); continue
        c0 = at['chest'] + V3(0, py, -.01); p, _ = T.ray(c0, d, body=True); P.append(p + unit(d) * .010)
    strap(T, P, .019, .005, STRAP, 'chest', 2); c = P[7]; n = unit(c - at['chest'] * [1, 0, 1] - [0, c[1], 0]); T.add(ring(c + n * .008, .021, .0042, n, 12, 4), STEEL, 'chest')
def SCABBARD(): return ((tube([(0, q, 0) for q in (.115, .16, .6, .95, 1.09, 1.12)], [.030, .029, .027, .023, .018, .006], 8, flat=.42), STRAP), (tube([(0, q, 0) for q in (.112, .122, .165, .170)], [.0315, .033, .033, .0315], 8, flat=.45), STEEL), (tube([(0, q, 0) for q in (1.02, 1.03, 1.10, 1.135)], [.0215, .0225, .019, .006], 8, flat=.5), STEEL))
# ------------------------------------------------------------------------------------------------ the others
def cuff(T, s, t, r=.050, roll=True, st=WOOL, thick=.013):
    """Where the sleeve ends: turned back twice, or simply worn away."""
    e, h = T.at['fore' + s], T.at['hand' + s]; d = h - e; L = np.linalg.norm(d); d = d / L; u, v, _ = basis(d); g = T.g; n = 14
    for j, (q, k) in enumerate(((t - .05, 1.10), (t + .05, 1.0)) if roll else ((t + .01, 1.),)):
        P = [e + d * (L * q + .006 * math.sin(a * 2 + j)) + (u * math.cos(a) + v * math.sin(a)) * r * k for a in np.linspace(0, 2 * math.pi, n + 1)]; T.add(tube(P, thick * (1.25 if roll else .55), 6, cap=False), st, 'fore' + s)
    if not roll:
        for a in g.uniform(0, 6.28, 9): p = e + d * L * (t + .01) + (u * math.cos(a) + v * math.sin(a)) * r; T.add(tube([p, p + d * .012 + g.normal(0, .003, 3), p + d * g.uniform(.018, .034) + g.normal(0, .006, 3)], [.0020, .0016, .0006], 3), st, 'fore' + s)
def scarf(T, c, st, n=3, r=.100, w_=.026, seed=0):
    for i in range(n): q = r - .009 * i; T.add(tube([c + V3(math.sin(a) * (q + .006 * math.sin(a * 2 + i + seed)), -.045 + i * .026 + .010 * math.sin(a + i * 1.7 + seed) - .018 * max(0, math.cos(a)), .002 + math.cos(a) * (q + .008)) for a in np.linspace(math.pi, 3 * math.pi, 15)], w_ - .003 * i, 6, cap=False), st[i % len(st)], {'neck': .55, 'chest': .45})
    # nobody looks past the neck down into a coat
    A = np.linspace(0, 2 * math.pi, 17); V = np.array([c + V3(math.sin(a) * q, y, .002 + math.cos(a) * q) for q, y in ((r * 1.0, -.030), (.030, -.012)) for a in A]); F = grid(None, 16, 1); F = F if normals(V, F)[:, 1].sum() > 0 else F[:, ::-1]; T.add((V, F), st[-1], {'neck': .55, 'chest': .45})
def box(c, X, Y, Z, w_, h, d, soft=.18, taper=1.):
    """A soft box: a bag, a pocket, a book. X, Y, Z: its directions; its back lies at c."""
    V, F = [], []; n = 5
    for z, k in ((0, 1.), (d * .55, 1.), (d, 1 - soft)):
        for a in range(4 * n):
            s, u = divmod(a, n); u = u / n * 2 - 1; x, y = ((u, -1), (1, u), (-u, 1), (-1, -u))[s]; m = max(1e-6, (abs(x) ** 6 + abs(y) ** 6) ** (1 / 6)); V.append(c + X * x / m * w_ / 2 * k * (taper if y > 0 else 1) + Y * y / m * h / 2 * k + Z * z)
    q = 4 * n
    for r in range(2):
        for a in range(q): b = (a + 1) % q; F += [(r * q + a, r * q + b, r * q + q + a), (r * q + b, r * q + q + b, r * q + q + a)]
    V.append(c + Z * d * 1.02); F += [(2 * q + a, 2 * q + (a + 1) % q, 3 * q) for a in range(q)]; V, F = np.array(V), np.array(F); return (V, F) if ((V[F].mean(1) - V.mean(0)) * normals_of(V, F)).sum() > 0 else (V, F[:, ::-1])
normals_of = lambda V, F: np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
def brick(s): return box(V3(0, 0, -s[2] / 2), V3(1, 0, 0), V3(0, 1, 0), V3(0, 0, 1), s[0], s[1], s[2], .1)
def bib(T, y=.02, st=LINEN, w_=.115, h=.17):
    """A shirt front behind the lapels, so that nobody can look into a coat."""
    c = T.at['chest'] + V3(0, y, 0); G = []; nu, nv = 6, 6
    for v in np.linspace(-1, 1, nv + 1):
        for u in np.linspace(-1, 1, nu + 1): p, _ = T.ray(c + V3(u * w_ * .6, v * h * .6, -.02), V3(u * .5, 0, 1), body=True); G.append((u * w_, v * h, p[2]))
    z = np.median([q[2] for q in G]); V = np.array([c + V3(x, y_, 0) for x, y_, _ in G]); V[:, 2] = z - .030 - .035 * (V[:, 0] / w_) ** 2 - np.maximum(0, V[:, 1] - c[1]) * .25; F = grid(None, nu, nv); F = F if normals(V, F)[:, 2].sum() > 0 else F[:, ::-1]; T.add((V, F), st, 'chest')
def cord(T, x0, q, r_=.0024, st=('#8d8573', .9, 0)):
    """A string round the neck down to q, lying on whatever is there."""
    at = T.at
    for x in (-1, 1):
        P = [at['neck'] + V3(x * .080, .035, -.01)]
        for k in np.linspace(.08, 1, 8): a = V3((x * x0) * (1 - k) + q[0] * k, (at['neck'][1] + .01) * (1 - k) + q[1] * k, at['chest'][2]); p, _ = T.ray(a, V3(0, 0, 1), body=True); P.append(p + V3(0, 0, .007))
        T.add(tube(P[:-1] + [q], r_, 4), st, 'chest')
def frame(n, up=V3(0, 1, 0)): z = unit(n); x = unit(np.cross(up, z)); return x, np.cross(z, x), z
def pocket(T, c, n, w_, h, st, bone, flap=True, button=True):
    x, y, z = frame(n); T.add(box(c - z * .004, x, y, z, w_, h, .020), st, bone)
    if flap: T.add(box(c + y * h * .34 + z * .012, x, y, z, w_ * 1.07, h * .40, .012), (st[0], st[1] - .06, 0), bone)
    if button: T.add(put(lathe([(.0001, .003), (.006, .003), (.007, 0), (.0001, -.001)], 8), c + y * h * .22 + z * .026, (90, 0, 0)), BRASS, bone)
def wenna(T):
    at, g = T.at, T.g; throat(T); CO = ('#5a5238', .86, 0); scarf(T, at['neck'] + V3(0, .058, .008), (('#6b4a30', .9, 0), ('#5c3f2a', .9, 0)), 3, .096, .025)
    # a coat with more pockets than buttons
    for x, y, w_, h, b in ((.105, .06, .085, .095, 'chest'), (-.105, .055, .080, .090, 'chest'), (.125, -.07, .095, .10, 'spine'), (-.125, -.065, .090, .10, 'spine')):
        p, n = T.ray(at['chest'] + V3(x, y, 0), V3(x * .8, 0, 1), body=True); pocket(T, p, unit(n * .5 + V3(x * 2, 0, 1)), w_, h, CO, b, button=x > 0)
    for s, x, y in (('L', .15, -.10), ('R', -.15, -.09), ('L', .165, -.25), ('R', -.16, -.24)):
        p, n = T.ray(at['hips'] + V3(x * .5, y, 0), V3(x, 0, .20), body=True); pocket(T, p, unit(V3(x * 5, 0, 1.0)), .105, .125, CO, 'near', button=y < -.2)
    # the satchel at her left hip, on a band that goes over the other shoulder; worn bright where the hip rubs it
    BAG, OLD = ('#6e4c2c', .52, 0), ('#8e6a40', .38, 0); p, n = T.ray(at['hips'] + V3(.05, -.02, 0), V3(1, 0, -.75), body=True); c = p + V3(-.018, -.05, .010); x, y, z = frame(V3(1, 0, -.75)); T.add(box(c, x, y, z, .30, .235, .095, .12), BAG, 'hips'); T.add(box(c + y * .045 + z * .088, x, y, z, .31, .165, .016, .10), OLD, 'hips'); T.add(box(c + y * .115 + z * .0, x, y, z, .31, .030, .104, .1), OLD, 'hips')
    for q in (-.085, .085): T.add(box(c + x * q - y * .030 + z * .100, x, y, z, .022, .12, .010), STRAP, 'hips'); T.add(ring(c + x * q - y * .055 + z * .114, .013, .0028, z, 8, 4), BRASS, 'hips')
    for i, (q, a) in enumerate(((-.07, .2), (-.02, -.12), (.045, .10), (.09, -.2))): T.add(box(c + x * q + y * (.125 + .012 * i) + z * (.030 + .012 * i), unit(x + y * a), unit(y - x * a), z, .085, .075, .006, .02), (PAPER, ('#b3a680', .92, 0))[i % 2], 'hips')
    P = [c + y * .10 + x * .13 + z * .03] + [T.ray(at['chest'] + V3(x_, y_, 0), V3(x_ * 1.2, 0, 1), body=True)[0] + V3(0, 0, .012) for x_, y_ in ((.17, -.27), (.12, -.19), (.06, -.10), (0, -.02), (-.06, .06), (-.10, .11))] + [T.ray(at['chest'] + V3(-.150, .06, z_), V3(0, 1, 0), .20, body=True)[0] + V3(0, .012, 0) for z_ in (.06, .02, -.02, -.06, -.10)] + [T.ray(at['chest'] + V3(x_, y_, 0), V3(x_ * 1.2, 0, -1), body=True)[0] - V3(0, 0, .012) for x_, y_ in ((-.09, .08), (-.03, 0), (.04, -.09), (.11, -.18), (.17, -.27))] + [c + y * .10 - x * .13 + z * .03]; P = over(T, laid(T, P, .009, 48)); strap(T, P, .020, .006, BAG, 'near', 1)
    # the letter scale on its string
    c = at['neck'] + V3(0, .0, 0); q, n = T.ray(at['chest'] + V3(.015, -.015, 0), V3(0, 0, 1), body=True); q = q + V3(0, 0, .030); cord(T, .10, q + V3(0, .02, 0))
    GOLD = ('#a8853e', .32, .9); T.add(tube([q + V3(0, .02, 0), q + V3(0, -.075, .002)], .0042, 6), GOLD, 'chest'); T.add(ring(q + V3(0, -.012, .004), .024, .0036, (0, 0, 1), 14, 5), GOLD, 'chest'); T.add(put(lathe([(.0001, .002), (.023, .002), (.023, -.002), (.0001, -.002)], 14), q + V3(0, -.012, .002), (90, 0, 0)), ('#cfc49a', .6, .1), 'chest'); T.add(tube([q + V3(-.044, -.036, .003), q + V3(0, -.030, .004), q + V3(.044, -.042, .003)], .0030, 5), GOLD, 'chest')
    for x, y in ((-.044, -.036), (.044, -.042)): o = q + V3(x, y, .003); [T.add(tube([o, o + V3(math.cos(a) * .018, -.038, math.sin(a) * .018)], .0010, 3), GOLD, 'chest') for a in (.5, 2.6, 4.7)]; T.add(put(lathe([(.0001, -.006), (.014, -.004), (.021, .003), (.019, .003), (.0001, -.003)], 12), o + V3(0, -.041, 0)), GOLD, 'chest')
def emmet(T):
    at, g = T.at, T.g; throat(T, ('#5a4a40', .85, 0), .060); [cuff(T, s, .42, .052, True, ('#33373d', .88, 0), .014) for s in 'LR']; bib(T, -.010, ('#57503f', .95, 0), .080, .13); scarf(T, at['neck'] + V3(0, .042, .002), (('#5f5846', .94, 0), ('#514b3b', .94, 0)), 3, .096, .026, 2); n0 = at['neck']; T.add(tube(smooth_line(np.array([T.ray(V3(n0[0] + math.sin(a) * .118, at['chest'][1], n0[2] + math.cos(a) * .108), V3(0, 1, 0), .35)[0] * [1, 0, 1] + V3(0, min(T.ray(V3(n0[0] + math.sin(a) * .118, at['chest'][1], n0[2] + math.cos(a) * .108), V3(0, 1, 0), .35)[0][1], n0[1] + .035) + .006, 0) for a in np.linspace(1.0, 2 * math.pi - 1.0, 17)]), 3), [.010] + [.024] * 15 + [.010], 8), ('#1d2024', .92, 0), {'chest': .8, 'neck': .2})
    # spectacles tied on with bandage
    h = at['head']; e = h + V3(0, .123, .0); f = max(T.ray(e + V3(x, 0, 0), V3(0, 0, 1))[0][2] for x in (-.029, .029)) + .025; IR = ('#6b6f72', .35, .9)
    for x in (-.029, .029): T.add(ring(V3(h[0] + x, e[1], f), .0225, .0038, V3(x * 2, .05, 1), 16, 4), IR, 'head')
    T.add(tube([V3(h[0] - .008, e[1] + .005, f), V3(h[0], e[1] + .009, f + .003), V3(h[0] + .009, e[1] + .005, f)], .0024, 4), IR, 'head'); BA = ('#8f866c', .94, 0)
    for y0, y1 in ((.004, .020), (-.006, .008)): strap(T, [V3(h[0] + .056, e[1] + y0 * .4, f - .008)] + [T.ray(h + V3(0, .123 + y1, -.005), V3(math.sin(a), 0, math.cos(a)))[0] + V3(math.sin(a), 0, math.cos(a)) * .004 for a in np.linspace(1.1, 2 * math.pi - 1.1, 11)] + [V3(h[0] - .056, e[1] + y0 * .4, f - .008)], .0085, .003, BA, 'head', 2)
    p, n = T.ray(h + V3(0, .134, -.005), V3(-1, 0, -.4)); T.add(lump((.014, .012, .012), g, p + n * .006, .2, 1), BA, 'head')
    # what a physician has left: a flat bag, one bottle, rolls of bandage at the belt
    p, n = T.ray(at['hips'] + V3(-.05, -.02, 0), V3(-1, 0, .25), body=True); x, y, z = frame(V3(-1, 0, .25)); c = p + V3(-.006, -.02, 0); BL = ('#2e2622', .55, 0); T.add(box(c, x, y, z, .20, .15, .070), BL, 'hips'); T.add(tube([c + x * .05 + y * .07 + z * .035, c + y * .12 + z * .035, c - x * .05 + y * .07 + z * .035], .008, 5), BL, 'hips'); T.add(box(c + y * .058 + z * .058, x, y, z, .19, .02, .018), BRASS, 'hips')
    for q in (.05, .115, .175): p, n = T.ray(at['hips'] + V3(q * .4, .055, 0), V3(q, 0, .16), body=True); o = p + n * .016; T.add(tube([o + V3(0, -.026, 0), o + V3(0, .026, 0)], .021, 9), BA, 'hips')
def tam(T):
    at, g = T.at, T.g; throat(T, ('#4c4745', .9, 0), .069); GR = ('#5a5f50', .9, 0); [cuff(T, s, t, .050, False, GR) for s, t in (('L', .52), ('R', .46))]
    # the collar of the one who wrote it for him: white, and the wrong way round
    c = at['neck'] + V3(0, -.012, -.006); band(T, c, .088, .092, .068, .007, ('#23262a', .88, 0)); band(T, c + V3(0, .014, .0012), .0885, .0925, .046, .007, ('#8d8468', .92, 0), -.36, .36, n=6)
    # wire cutters on a string
    q, _ = T.ray(at['chest'] + V3(.02, -.13, 0), V3(0, 0, 1), body=True); q = q + V3(0, 0, .018); cord(T, .10, q + V3(0, .05, 0))
    for x in (-1, 1): T.add(tube([q + V3(x * .006, .038, 0), q + V3(-x * .004, 0, 0), q + V3(-x * .030, -.055, .004), q + V3(-x * .022, -.120, .002)], [.0055, .0075, .0062, .0060], 6), ('#4a4440', .6, .5), 'chest'); T.add(tube([q + V3(-x * .028, -.060, .004), q + V3(-x * .022, -.118, .002)], .0085, 6), ('#5c2f24', .7, 0), 'chest'); T.add(put(brick((.012, .032, .010)), q + V3(x * .007, .050, 0), (0, 0, -x * 10)), IRON, 'chest')
    T.add(put(lathe([(.0001, .009), (.009, .009), (.011, .005), (.011, -.005), (.0001, -.008)], 10), q, (90, 0, 0)), IRON, 'chest')
    # his brother's cap under the shoulder strap, and a coil of the wire
    p, n = T.ray(at['clavL'] * .4 + at['armL'] * .6 + V3(0, 0, .0), V3(.1, 1, .1), body=True); T.add(box(p, V3(1, 0, 0), V3(0, 0, 1), V3(0, 1, 0), .085, .13, .024), ('#4b5043', .9, 0), 'clavL')
    p, n = T.ray(at['hips'] + V3(-.06, .0, 0), V3(-1, 0, .2), body=True); [T.add(ring(p + V3(-.012 - i * .007, -.07 + .006 * i, 0), .062 - .004 * i, .0030, unit(V3(-1, .1 * i, .2)), 14, 4), ('#6a4a38', .7, .4), 'hips') for i in range(4)]
    for a in np.linspace(0, 5.6, 9): o = p + V3(-.020, -.07 + .060 * math.sin(a), .060 * math.cos(a)); [T.add(tube([o - V3(.004, 0, 0) - v * .010, o + v * .010], [.0016, .0006], 3), ('#6a4a38', .6, .5), 'hips') for v in (V3(-.6, .6, .4), V3(-.4, -.6, .6))]
def lisandra(T):
    at, g = T.at, T.g; gown(T, ('#4e4048', .92, 0), ('#3a2f30', .95, 0), .075, .315, .290, 9, .020, seed=1); throat(T, ('#7b5f4d', .8, 0), .042); scarf(T, at['neck'] + V3(0, .030, .004), (('#3b3240', .92, 0), ('#463b48', .92, 0)), 3, .098, .022, 1); TAPE = ('#a08f58', .8, 0)
    # the tape measure round her neck, both ends down the front
    c = at['neck'] + V3(0, .030, 0)
    for x, low in ((1, .30), (-1, .22)):
        P = [c + V3(0, .020, -.085), c + V3(x * .060, .004, -.050)] + [T.ray(at['chest'] + V3(x * q, y, 0), V3(0, .0, 1), body=True)[0] + V3(0, 0, .010) for q, y in ((.080, .085), (.086, .03), (.080, -.06), (.075, .10 - low))]; P, N, B = strap(T, P, .0105, .0024, TAPE, 'near', 4); T.add(put(brick((.024, .010, .005)), P[-1]), BRASS, 'near')
        for i in range(8, len(P) - 1): T.add((np.array([P[i] + N[i] * .0032 + B[i] * .009, P[i] + N[i] * .0032 + B[i] * (.0 if i % 2 else -.006), P[i] + N[i] * .0032 + B[i] * .009 + (P[i + 1] - P[i]) * .16, P[i] + N[i] * .0032 + B[i] * (.0 if i % 2 else -.006) + (P[i + 1] - P[i]) * .16]), np.array([(0, 1, 2), (1, 3, 2), (0, 2, 1), (1, 2, 3)])), ('#2c2620', .9, 0), 'near')
    # the coat she never finishes, over the left shoulder: a front, a back, one sleeve, and where the other would be a hole with basting thread
    CO, LI = ('#4e1c22', .92, 0), ('#3f342b', .92, 0); nu, m = 14, 13; X0, W = .126, .076; z0 = at['chest'][2]; C = []
    for u in np.linspace(-1, 1, nu + 1):
        x = X0 + u * W; ridge = [V3(x, min(T.ray(V3(x, at['chest'][1] + .02, z0 + z_), V3(0, 1, 0), .28)[0][1], at['neck'][1] + .045) + .020, z0 + z_) for z_ in (.055, .030, .005, -.020, -.045, -.070)]; top = min(ridge[0][1], ridge[-1][1]) + .004; L = []
        for side, low in ((1, -.52), (-1, -.42)):
            ys = np.linspace(at['chest'][1] + low + .012 * math.sin(u * 5), top - .030, m); q = [(y, max(.012, (T.ray(V3(x, y, z0), V3(0, 0, side), body=y < at['chest'][1])[0][2] - z0) * side) + .024) for y in ys]; zz = np.array([b for _, b in q])
            for k in range(len(zz) - 2, -1, -1): zz[k] = max(zz[k], zz[k + 1] - .006)                            # cloth falls straight from the furthest point above it
            f_ = np.linspace(1, 0, m) ** .7 * (.017 * math.sin(u * 9 + side) + .004 * math.sin(u * 19)); L.append([V3(x - .030 * (1 - k / m) * max(0, u), y, z0 + side * (b + a_)) for k, (y, b, a_) in enumerate(zip(ys, zz, f_))])
        C.append(smooth_line(np.array(L[0] + ridge + L[1][::-1]), 2))
    C = np.array(C); q = np.pad(C[..., 2] - z0, ((1, 1), (0, 0)), mode='edge'); sg = np.sign(C[..., 2] - z0); far = np.maximum(np.maximum(np.abs(q[2:]), np.abs(q[:-2])), np.abs(q[1:-1])); C[..., 2] = np.where(np.abs(C[..., 2] - z0) > .03, z0 + sg * (far * .7 + np.abs(q[1:-1]) * .3), C[..., 2]); yy = np.pad(C[..., 1], ((1, 1), (0, 0)), mode='edge'); C[..., 1] = np.maximum(C[..., 1], (yy[2:] + yy[:-2] + yy[1:-1]) / 3); rows = C.shape[1]; V = C.transpose(1, 0, 2).reshape(-1, 3); F = grid(None, nu, rows - 1); n_ = normals(V, F); F = F if (n_[:, 2] * np.sign(V[:, 2] - z0)).sum() > 0 else F[:, ::-1]; h_ = np.clip((at['spine'][1] + .05 - V[:, 1]) / .12, 0, 1); cv = .5 * np.clip((V[:, 1] - at['chest'][1] - .06) / .08, 0, 1); B = {'chest': 1 - h_ - cv, 'hips': h_, 'clavL': cv}; N_ = normals(V, F); fd = np.sin(np.linspace(-1, 1, nu + 1) * 9 + .5); dk = np.tile(np.repeat((fd[:-1] + fd[1:]) < -.4, 1), rows - 1); dk = np.r_[dk, dk]; [T.add((V, F[m_]), s_, B) for m_, s_ in ((np.ones(len(F), bool), CO),) if m_.any()]; T.add((V - N_ * .008, F[:, ::-1]), LI, B)
    for E, b in ((C[:, 0], 'hips'), (C[:, -1], 'hips')): T.add(tube(E, .0045, 4), LI, b)
    s0 = C[nu // 2 + 2, m - 3] + V3(0, 0, .014); hole = C[nu // 2 - 3, -(m - 4)] + V3(0, 0, -.008)
    P = [s0 + V3(0, .02, -.012), s0 + V3(-.004, -.10, .012), s0 + V3(.006, -.21, .014), s0 + V3(.0, -.33, .010)]; T.add(tube(P, [.026, .034, .032, .030], 10, flat=.62), ('#5a2229', .9, 0), {'chest': .55, 'hips': .45}); T.add(ring(P[-1], .026, .006, V3(0, 1, 0), 12, 4), LI, {'chest': .55, 'hips': .45}); T.add(ring(hole, .034, .0045, V3(0, 0, -1), 14, 4), LI, 'chest')
    for a in np.linspace(0, 5.7, 11): k = V3(math.cos(a), math.sin(a), 0); q = hole + k * .034; T.add(tube([q - k * .010, q - V3(0, 0, .007), q + k * .012], .0014, 3), ('#d4c9a4', .9, 0), 'chest')
    # pins on her breast, a cushion on the wrist, scissors on a ribbon
    p, n = T.ray(at['chest'] + V3(-.115, .05, 0), V3(-.2, 0, 1), body=True); [T.add(tube([p + V3(.007 * i, .004 * (i % 3), .003), p + V3(.007 * i + .004, .030 + .004 * (i % 2), .006)], [.0008, .0012], 3), ('#b8bcc0', .3, .9), 'chest') for i in range(6)]
    e2, h2 = at['foreR'], at['handR']; d2 = unit(h2 - e2); u, v, _ = basis(d2); o = u if u[2] > 0 else -u; o = unit(o + V3(-.6, 0, .3)); o = unit(o - d2 * (o @ d2)); q = h2 - d2 * .035; T.add(ring(q, .036, .005, d2, 14, 4), STRAP, 'foreR'); T.add(lump((.026, .026, .026), g, q + o * .040, .06, 2), ('#7a2a30', .85, 0), 'foreR'); [T.add(tube([q + o * .055 + V3(*k) * .012, q + o * .092 + V3(*k) * .026], [.0008, .0012], 3), ('#c8ccd0', .3, .9), 'foreR') for k in g.normal(0, .7, (8, 3))]
    p, _ = T.ray(at['hips'] + V3(-.10, .06, 0), V3(-.3, 0, 1), body=True); q = p + V3(0, -.17, .020); T.add(tube([p + V3(0, 0, .008), (p + q) / 2 + V3(.004, 0, .010), q + V3(0, .045, 0)], .0036, 4, flat=.4), ('#7a2a30', .85, 0), 'hips')
    for x in (-1, 1): T.add(ring(q + V3(x * .016, .032, 0), .0135, .0032, (0, 0, 1), 10, 4), ('#8a9298', .32, .95), 'hips'); T.add(tube([q + V3(x * .009, .020, 0), q + V3(-x * .003, -.012, 0), q + V3(-x * .002, -.085, 0)], [.0036, .0056, .0008], 5, flat=.6), ('#8a9298', .32, .95), 'hips')
def marrin(T):
    at, g = T.at, T.g; G = gown(T, ('#40331e', .86, 0), ('#2c2418', .92, 0), .185, .315, .285, 7, .024, seed=2); [T.add(tube([at['foot' + s] + V3(0, -.030, -.012), at['foot' + s] + V3(0, .04, -.006), at['foot' + s] * .60 + at['shin' + s] * .40], [.050, .043, .050], 10), ('#2f2c28', .92, 0), 'shin' + s) for s in 'LR']; f = np.array([G[i, 0] + V3(.012, 0, .006) for i in range(12)]); T.add(tube(f, .0055, 5), ('#2c2418', .9, 0), 'gown'); [T.add(lump((.011, .011, .006), g, G[i, 0] + V3(-.012, 0, .010), .05, 1), ('#6a5a34', .6, .4), 'gown') for i in (1, 3, 5, 7)]; throat(T, ('#39464f', .92, 0), .060); OIL, OIL2 = ('#46371d', .84, 0), ('#332917', .88, 0); h = at['head']; q = T.V[(T.V[:, 1] > h[1] + .115) & (np.abs(T.V[:, 0]) < .2)]; c = V3((q[:, 0].min() + q[:, 0].max()) / 2, h[1] + .130, (q[:, 2].min() + q[:, 2].max()) / 2); rx, rz, ty = np.ptp(q[:, 0]) / 2 + .010, np.ptp(q[:, 2]) / 2 + .010, .108
    # the sou'wester: a crown in six gores, a brim short in front and long down the neck
    R = lambda a: rx; prof = tuple((ty * y, k, 0) for y, k in ((0, 1.10), (.26, 1.05), (.52, .94), (.78, .72), (.96, .34))); n = 24; V = [c + V3(math.sin(a) * R(a) * k * (1 + .018 * math.cos(6 * a)), y, math.cos(a) * rz * k * (1 + .018 * math.cos(6 * a))) for y, k, _ in prof for a in np.arange(n) * 2 * math.pi / n] + [c + V3(0, ty * 1.00, 0)]; F = [f for r in range(4) for i in range(n) for f in ((r * n + i, r * n + (i + 1) % n, r * n + n + i), (r * n + (i + 1) % n, r * n + n + (i + 1) % n, r * n + n + i))] + [(4 * n + i, 4 * n + (i + 1) % n, 5 * n) for i in range(n)]; V = [v - V3(0, .016 * math.exp(-((v[0] - c[0] - .03) ** 2 + (v[2] - c[2] - .03) ** 2) / .0022), 0) * (v[1] > c[1] + ty * .4) + g.normal(0, .0016, 3) for v in V]; T.add((np.array(V), np.array(F)), OIL, 'head')
    for k in range(6): a = k * math.pi / 3; T.add(tube([c + V3(math.sin(a) * rx * q * 1.017, y + .001, math.cos(a) * rz * q * 1.017) for y, q, _ in prof] + [c + V3(0, ty * 1.0, 0)], .0024, 4), ('#2c2416', .9, 0), 'head')
    def brim(up):
        V = []
        for k in range(4):
            for a in np.arange(n) * 2 * math.pi / n: b = max(0, -math.cos(a)); l = (.020 + .135 * b ** 1.3 + .022 * abs(math.sin(a))) * k / 3; V.append(c + V3(math.sin(a) * (R(a) * 1.05 + l), .004 - l * (.62 + .55 * b) + .008 * math.sin(3 * a + 1) * k / 3 + (.012 * max(0, math.cos(a)) * k / 3) + up, math.cos(a) * (rz * 1.05 + l)))
        return np.array(V), np.array([f for r in range(3) for i in range(n) for f in ((r * n + i, r * n + n + i, r * n + (i + 1) % n), (r * n + (i + 1) % n, r * n + n + i, r * n + n + (i + 1) % n))])
    V, F = brim(.003); T.add((V, F), OIL, 'head'); V, F = brim(-.003); T.add((V, F[:, ::-1]), OIL2, 'head'); T.add(tube([*V[3 * n:], V[3 * n]], .0035, 4, cap=False), OIL2, 'head')
    # a short cape of the same, a rope for a belt with a knot, her husband's pipe and a plate wrapped in cloth under the arm
    p, n = T.ray(at['chest'] + V3(.10, .03, 0), V3(.2, 0, 1), body=True); pocket(T, p, n, .080, .085, OIL2, 'chest', True, False); T.add(tube([p + V3(-.012, .03, .016), p + V3(-.008, .085, .018)], .0045, 5), ('#3c2a1e', .5, 0), 'chest'); T.add(put(lathe([(.0001, -.016), (.010, -.014), (.013, .004), (.011, .016), (.008, .016), (.0001, .004)], 10), p + V3(-.002, .098, .024)), ('#5a3a24', .45, 0), 'chest')
BOOK = dict(averil=lambda T: averil(T, True), folk_averil=lambda T: averil(T, False), folk_wenna=wenna, folk_emmet=emmet, folk_tam=tam, folk_lisandra=lisandra, folk_marrin=marrin)
if __name__ == '__main__':
    name, body, out = sys.argv[sys.argv.index('--') + 1:]; T = Sewing(body); BOOK[name](T); P = np.empty(len(T.parts), object); P[:] = T.parts; np.savez(out, parts=P); print('SEWN', name, len(P), 'pieces', sum(len(p['F']) for p in P), 'triangles', flush=True)
