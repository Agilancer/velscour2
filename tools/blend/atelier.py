"""The workshop in Blender: what the things and the people of the later lands are cut, stuffed, sewn and nailed together from. Nothing here is bought and nothing is borrowed.

Runs inside Blender (through the Blender MCP, or `blender -b --factory-startup -P tools/blend/run.py -- <book> <name ...>`); tools/blend/bake.py paints the result and writes the model of the game.
A Thing is a list of parts: points, triangles, a stuff, where its picture lies (metres), which bone it hangs on, and, where a rougher surface was made from a finer one, the finer one.
Directions are the game's: y up, z ahead, x to its left. Metres."""
import bpy, math, os
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
TAU = 2 * math.pi; UP = np.array([0, 1., 0])
unit = lambda a: np.asarray(a, float) / (np.linalg.norm(a) + 1e-12)
to_b = lambda V: np.column_stack([V[:, 0], -V[:, 2], V[:, 1]]); to_g = lambda V: np.column_stack([V[:, 0], V[:, 2], -V[:, 1]])
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))


def turn(q):
    x, y, z = np.radians(q); cx, sx, cy, sy, cz, sz = math.cos(x), math.sin(x), math.cos(y), math.sin(y), math.cos(z), math.sin(z)
    return np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]]) @ np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]) @ np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]])
def towards(a, b):
    a, b = unit(a), unit(b); v, c = np.cross(a, b), a @ b
    if c < -.9999: return turn((180, 0, 0))
    K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
_PM = np.random.default_rng(4711).permutation(256); _PM = np.r_[_PM, _PM]; _GR = np.array([(1, 1, 0), (-1, 1, 0), (1, -1, 0), (-1, -1, 0), (1, 0, 1), (-1, 0, 1), (1, 0, -1), (-1, 0, -1), (0, 1, 1), (0, -1, 1), (0, 1, -1), (0, -1, -1), (1, 1, 0), (0, -1, 1), (-1, 1, 0), (0, -1, -1)], np.float32)
def nz(P, f=1., seed=0, o=3):
    """Noise, about -1 to 1, at many points at once."""
    P = np.asarray(P, np.float32).reshape(-1, 3) * f + np.float32([seed * 17.31 % 251, -seed * 11.7 % 241, seed * 34.62 % 239]); out = np.zeros(len(P), np.float32); amp, tot = 1., 0.
    for _ in range(o):
        i = np.floor(P); t = P - i; i = i.astype(int) & 255; w = t * t * t * (t * (t * 6 - 15) + 10); r = 0.
        for c in range(8):
            d = np.array([c & 1, c >> 1 & 1, c >> 2 & 1]); g = _GR[_PM[_PM[_PM[(i[:, 0] + d[0]) & 255] + ((i[:, 1] + d[1]) & 255)] + ((i[:, 2] + d[2]) & 255)] & 15]; r = r + (g * (t - d)).sum(1) * np.where(d, w, 1 - w).prod(1)
        out += amp * r; tot += amp; amp *= .5; P = P * 2.03 + 7.7
    return out / tot * 1.6
def spline(P, k=5):
    P = np.array(P, float); Q = np.concatenate([[2 * P[0] - P[1]], P, [2 * P[-1] - P[-2]]]); out = []
    for i in range(1, len(Q) - 2):
        for t in np.arange(k) / k: a, b, c, d = Q[i - 1:i + 3]; out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(out + [P[-1]])


# ------------------------------------------------------------------------------------------------ shapes: each gives points, triangles, picture (metres)
def grid(P, nu, nv, wrap=False):
    """Triangles of a sheet of (nv+1) rows of (nu+1) points."""
    i, j = np.meshgrid(np.arange(nv), np.arange(nu), indexing='ij'); a = (i * (nu + 1) + j).ravel(); b = a + nu + 1; return np.concatenate([np.column_stack([a, a + 1, b]), np.column_stack([a + 1, b + 1, b])])
def tube(P, R, n=8, cap=True, twist=0., flat=None, shape=None):
    """A pipe along points. R: one radius, or one for each point. flat: how much thinner across. shape(a, i): the radius' share at an angle."""
    P = np.array(P, float); m = len(P); R = np.broadcast_to(np.asarray(R, float), (m,)); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; u = np.cross(T[0], [.13, .21, 1.]); u = np.cross(T[0], [1., .1, .2]) if np.linalg.norm(u) < .2 else u; u = unit(u); V, U = [], []; l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; a = np.linspace(0, TAU, n + 1); rm = max(R.max(), 1e-4)
    for i in range(m):
        u = unit(u - T[i] * (u @ T[i])); v = np.cross(T[i], u); b = a + twist * l[i]; k = np.array([shape(x % TAU, i) for x in a]) if shape else 1.; fl = 1. if flat is None else flat; V.append(P[i] + R[i] * ((np.cos(b) * k)[:, None] * u + (np.sin(b) * k * fl)[:, None] * v)); U.append(np.column_stack([a * rm, np.full(n + 1, l[i])]))
    V, U = np.concatenate(V), np.concatenate(U); F = grid(None, n, m - 1)
    if cap:
        o = len(V); V = np.vstack([V, P[0], P[-1]]); U = np.vstack([U, [0, 0], [0, l[-1]]]); e = (m - 1) * (n + 1); F = np.vstack([F, [(o, i + 1, i) for i in range(n)], [(o + 1, e + i, e + i + 1) for i in range(n)]])
    return V, F, U          # its outside is outside (until now it was turned in, and every rope and ear stood there as if hollow, in its own shadow)
def pits(V, n, deep=.05, thin_=.80):
    """What one sees at both open ends of a tube that has no lids (n: its sides): the way in, going narrower into the dark."""
    m = len(V) // (n + 1); out = []
    for e, i in ((0, 1), (m - 1, m - 2)):
        r = V[e * (n + 1):e * (n + 1) + n]; c = r.mean(0); d = unit(V[i * (n + 1):i * (n + 1) + n].mean(0) - c); q = np.vstack([r, c + (r - c) * thin_ + d * deep, [c + d * deep * 1.1]]); f = []
        for k in range(n): j = (k + 1) % n; f += [(k, j, k + n), (j, j + n, k + n), (k + n, j + n, 2 * n)]
        f = np.array(f); t = np.cross(q[f[0, 1]] - q[f[0, 0]], q[f[0, 2]] - q[f[0, 0]]); f = f if t @ (c - r[0]) > 0 else f[:, ::-1]; out.append((q, f, None))
    return many(out)[:2]
def beam(a, b, w, d, g, bow=.012, nick=.012, seg=.45, twist=6, up=None, taper=1., split=0):
    """A squared timber somebody cut with an axe: edges knocked, a little bowed, ends not square."""
    a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); m = max(2, int(L / seg) + 1); t = (b - a) / L; s = np.cross(t, UP if up is None else up); s = unit(s if np.linalg.norm(s) > .05 else np.cross(t, [1., 0, .2])); n = np.cross(s, t); e = min(w, d) * .16; c = np.array([(-w / 2 + e, -d / 2), (w / 2 - e, -d / 2), (w / 2, -d / 2 + e), (w / 2, d / 2 - e), (w / 2 - e, d / 2), (-w / 2 + e, d / 2), (-w / 2, d / 2 - e), (-w / 2, -d / 2 + e)]); c = np.vstack([c, c[:1]]); per = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]; ph = g.uniform(0, 6, 4); V, U = [], []
    for i in range(m + 1):
        q = i / m; k = 1 + (taper - 1) * q; th = math.radians(g.normal() * twist * .3 + twist * q * (1 if ph[0] > 3 else -1)); co, si = math.cos(th), math.sin(th); r = c * k + g.normal(0, nick, c.shape); r[-1] = r[0]; r = r @ np.array([[co, si], [-si, co]]); off = s * math.sin(q * 3.1 + ph[1]) * bow * L + n * math.sin(q * 3.1 + ph[2]) * bow * L * .7; end = 0 if 0 < i < m else 1; V.append(a + t * (L * q) + off + r[:, :1] * s + r[:, 1:] * n + end * (g.normal(0, .3 * min(w, d) * (.3 + split), (9, 1)) * t if 1 else 0)); V[-1][-1] = V[-1][0]; U.append(np.column_stack([np.full(9, L * q), per]))
    V, U = np.concatenate(V), np.concatenate(U); F = grid(None, 8, m); o = len(V); V = np.vstack([V, V[:8].mean(0), V[-9:-1].mean(0)]); U = np.vstack([U, [0, 0], [L, 0]]); z = m * 9; return V, np.vstack([F, [(o, i + 1, i) for i in range(8)], [(o + 1, z + i, z + i + 1) for i in range(8)]])[:, ::-1], U
def board(a, b, w, t, g, n=None, ragged=.0, warp=.01):
    """A plank from a to b, w wide, t thick; n: the way its face looks. ragged: how far its ends are broken back."""
    a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); d = (b - a) / L; n = unit(np.array([0, 0, 1.]) if n is None else n); s = unit(np.cross(n, d)); n = np.cross(d, s); m = max(1, int(L / .8)); k = 3; X = np.linspace(-.5, .5, k + 1); V, U = [], []; e0, e1 = g.uniform(0, 1, k + 1) * ragged, g.uniform(0, 1, k + 1) * ragged; ph = g.uniform(0, 6)
    for f in (1, -1):
        for i in range(m + 1):
            for j, x in enumerate(X): y = e0[j] + (L - e0[j] - e1[j]) * i / m; V.append(a + d * y + s * x * w * (1 + .02 * math.sin(y * 5 + ph)) + n * (f * t / 2 + math.sin(y * 2.2 + ph) * warp + warp * 2 * x * math.sin(ph))); U.append((y, x * w + ph))
    F = grid(None, k, m); q = (k + 1) * (m + 1); F = np.vstack([F, F[:, ::-1] + q]); ed = [(i * (k + 1), (i + 1) * (k + 1)) for i in range(m)] + [((i + 1) * (k + 1) + k, i * (k + 1) + k) for i in range(m)] + [(j + 1, j) for j in range(k)] + [(m * (k + 1) + j, m * (k + 1) + j + 1) for j in range(k)]; S = []
    for u, v in ed: S += [(u, v, u + q), (v, v + q, u + q)]
    return np.array(V), np.vstack([F, np.array(S)[:, ::-1]]), np.array(U)
def lump(r, g, at=(0, 0, 0), rough=.12, sub=2, f=2.2):
    """A round thing with dents. r: one radius or three."""
    import bmesh; b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=sub, radius=1); V = np.array([v.co[:] for v in b.verts]); F = np.array([[v.index for v in x.verts] for x in b.faces]); b.free(); k = 1 + rough * nz(V, f, g.integers(1, 999)); return V * k[:, None] * np.broadcast_to(r, 3) + at, F, None
def lathe(p, n=14, arc=1.): p = np.array(p, float); a = np.linspace(0, TAU * arc, n + 1); V = np.concatenate([np.column_stack([np.sin(a) * r, np.full(n + 1, y), np.cos(a) * r]) for r, y in p]); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; U = np.concatenate([np.column_stack([a * p[:, 0].max(), np.full(n + 1, x)]) for x in l]); return V, grid(None, n, len(p) - 1), U
def put(m, at=(0, 0, 0), rot=(0, 0, 0), size=1.): return (np.asarray(m[0]) * np.array(size, float)) @ turn(rot).T + np.array(at, float), m[1], m[2] if len(m) > 2 else None
def many(L): o, V, F, U = 0, [], [], []; [(V.append(m[0]), F.append(np.asarray(m[1]) + sum(len(x) for x in V[:-1])), U.append(m[2] if m[2] is not None else np.zeros((len(m[0]), 2)))) for m in L]; return np.concatenate(V), np.concatenate(F), np.concatenate(U)


SIDES = 1                                                                # a thing is drawn from both sides by the game; a body is not, and needs a back on every straw
def backed(V, F, U=None):
    if SIDES == 1: return V, F, U
    m = len(V); return np.vstack([V, V]), np.vstack([F, np.asarray(F)[:, ::-1] + m]), None if U is None else np.vstack([U, U])
def blades(p, d, g, n=30, l=.3, w=.010, open_=.5, droop=.25, r=.03, seg=2, curl=.2):
    """A fan of straws out of one place: p where, d which way, open_ how far they spread, droop how they hang. Both sides are there."""
    p, d = np.array(p, float), unit(d); V, F, U = [], [], []; o = 0
    for _ in range(n):
        e = unit(d + g.normal(0, open_, 3)); L = l * g.uniform(.55, 1.15); q = p + g.normal(0, r, 3); s = np.cross(e, g.normal(size=3)); s = unit(s); W = w * g.uniform(.7, 1.3); c = g.normal(0, curl, 3); P = [q + e * L * t + (c - UP * droop) * L * t * t for t in np.linspace(0, 1, seg + 1)]; v = []
        for i, x in enumerate(P): k = W * (1 - .55 * i / seg); v += [x - s * k, x + s * k]
        f = []
        for i in range(seg): a = 2 * i; f += [(a, a + 1, a + 2), (a + 1, a + 3, a + 2)]
        V += v; F += [np.array(f) + o]; U += [(j % 2 * W * 2, j // 2 * L / seg) for j in range(len(v))]; o += len(v)
    return backed(np.array(V), np.concatenate(F), np.array(U))


class Thing:
    def __init__(s, name, seed=1, **r): s.name, s.g, s.P, s.spots, s.r, s.at = name, np.random.default_rng(seed), [], [], r, None; global SIDES; SIDES = 2 if r.get('body') else 1; r.setdefault('two', 2 - SIDES)
    def add(s, m, stuff, at=(0, 0, 0), rot=(0, 0, 0), size=1., bone=None, fine=None, W=None):
        V, F, U = put(m, at, rot, size); s.P.append(dict(V=V, F=np.asarray(F, int), U=U, stuff=stuff, bone=bone, fine=fine, W=W)); return V, np.asarray(F, int)
    def again(s, a, b, at=(0, 0, 0), rot=(0, 0, 0), size=1., about=(0, 0, 0), bone=None):
        """The parts from number a up to b once more, somewhere else: they share their paint, so that it can be twice as sharp."""
        R = turn(rot); c = np.array(about, float)
        for i in range(a, b): q = s.P[i]; j = q.get('like', i); s.P.append(dict(V=((q['V'] - c) * size) @ R.T + c + np.array(at, float), F=q['F'], U=q['U'], stuff=q['stuff'], bone=bone or q['bone'], fine=None, W=None, like=j, R=R @ q.get('R', np.eye(3))))
        return s
    def spot(s, p, r, c, k=1., rough=.5, q=None):
        """Paint: a stain at p (or along p to q), r wide, colour c, k how much of it."""
        s.spots.append([*np.array(p, float), *(np.array(p if q is None else q, float)), r, *c, k, rough]); return s
    def far(s, levels, since=-1, upto=None):
        """How the parts from number since on are drawn at the coarser levels of detail (tools/blend/far.py). '0': only near by, because something else stands in for them; '12': what stands in, at mid and far; '1', '2': at that level; '!' behind it: whole, not a triangle less."""
        since = since % len(s.P)
        for p in s.P[since:upto]: p['far'] = levels
        return s
    # ---- things made of straw, cloth and wood
    def straw(s, p, d, n=30, l=.3, w=.010, stuff='stalk', bone=None, **k): return s.add(blades(p, d, s.g, n, l, w, **k), stuff, bone=bone)
    def rope(s, P, r=.018, bone=None, stuff='rope', n=6, k=3): P = spline(P, k) if k > 1 else np.array(P, float); return s.add(tube(P, r, n, shape=lambda a, i: 1 + .16 * math.cos(2 * a + i * 1.9)), stuff, bone=bone)
    def pipe(s, P, R, n=10, shape=None, stuff='dark', bone=None, inside='pit', deep=.05, flat=None, twist=0.):
        """A sleeve, a trouser leg, a boot shaft: open at both ends, and dark in there."""
        m = tube(P, R, n, False, twist, flat, shape); s.add(m, stuff, bone=bone); v, f = pits(m[0], n, deep); s.add((v, f, None), inside, bone=bone); return m
    def girdle(s, on_, c, d, turns=1.6, w=.014, off=.6, bone='*', stuff='rope', n=22, sag=0., reach=.6, tail=0., start=0., flat=1., ends=True):
        """A cord round something, lying on it: on_ what it lies on (a list of points and triangles), c the middle, d the way that something runs. sag: how far it hangs down in front; tail: how long the ends are that hang from the knot."""
        T = on(*many([(v, f, None) for v, f in on_])[:2]).tree; d = unit(d); R = towards([0, 1, 0], d); m = int(turns * n) + 1; P = []; c = np.array(c, float); last = .1
        for i in range(m):
            a = start + i / n * TAU; e = R @ np.array([math.sin(a), 0, math.cos(a)]); y = (i / (m - 1) - .5) * (turns - .35) * w * 1.9 if turns > 1.2 else 0; o = c + d * y - UP * sag * (.5 + .5 * math.cos(a)); h = T.ray_cast(Vector(o + e * reach), Vector(-e))[0]; r = reach - (Vector(o + e * reach) - h).length if h else last; last = r; P.append((o, e, r))
        r = np.array([p[2] for p in P]); r = np.maximum(r, (np.r_[r[:1], r[:-1]] + np.r_[r[1:], r[-1:]]) / 2); P = [o + e * (q + w * off) + d * s.g.normal(0, w * .10) for (o, e, _), q in zip(P, r)]; s.add(tube(P, w, 6, shape=lambda a, i: 1 + .16 * math.cos(2 * a + i * 1.9), flat=flat), stuff, bone=bone)
        if tail: o, e, _ = [(P[0], unit(P[0] - c), 0)][0]; s.add(lump(w * 1.7, s.g, o + e * w * .4, .2, 1), stuff, bone=bone); [s.add(tube([o + e * w * .5, o + e * w * 1.6 - UP * tail * .3 + R[:, 0] * x * tail * .12, o + e * w * (1.4 + x) - UP * tail * (1 - .2 * x) + R[:, 0] * x * tail * .20], [w * .8, w * .75, w * .6], 5), stuff, bone=bone) for x in (-1, 1)]
        return P
    def coil(s, c, d, r, turns=3, w=.016, bone=None, stuff='rope', flat=1., n=10):
        """Cord wound round something: c the middle, d the way it runs, r how thick what it holds is (one radius, or two)."""
        d = unit(d); R = towards([0, 1, 0], d); rx, rz = np.broadcast_to(r, 2); m = int(turns * n) + 1; a = np.linspace(0, turns * TAU, m); P = np.column_stack([np.cos(a) * rx, np.linspace(-1, 1, m) * turns * w * .95, np.sin(a) * rz]) + s.g.normal(0, w * .12, (m, 3)); return s.add(tube(P @ R.T + c, w, 5), stuff, bone=bone)
    def beam(s, a, b, w=.1, d=.1, stuff='beam', bone=None, **k): return s.add(beam(a, b, w, d, s.g, **k), stuff, bone=bone)
    def pole(s, a, b, r=.035, r2=None, stuff='bark', bone=None, n=7, bow=.02, k=6):
        """A stick with its bark on: knots, a bend."""
        a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); q = np.linspace(0, 1, k + 1)[:, None]; P = a + (b - a) * q + s.g.normal(0, 1, (k + 1, 3)) * bow * L * .4 * np.sin(q * math.pi); R = np.linspace(r, r if r2 is None else r2, k + 1) * (1 + s.g.normal(0, .09, k + 1)); s.add(tube(P, R, n), stuff, bone=bone); return P
    def sheaf(s, a, b, r=.16, waist=.6, bone=None, ears=26, l=.34, ends=10, n=9, tie=True, foot=None):
        """Corn cut and bound, from its foot a to its ears b."""
        a, b = np.array(a, float), np.array(b, float); d = b - a; L = np.linalg.norm(d); q = r / L; t = np.array([0, .12, .3, .5, .62, .75, .9, .9 + q * .35, .9 + q * .75, .9 + q * 1.0]); k = np.array([1.02, .96, .84, waist + .06, waist, waist + .12, .84, .72, .36, .03]) * r; s.add(tube(a + d * t[:, None] + s.g.normal(0, r * .05, (10, 3)), k, n + 4, shape=lambda x, i: 1 + .07 * math.cos(3 * x + i) + .085 * math.cos((n + 4) / 2 * x)), 'straw', bone=bone); u = unit(d); s0 = unit(np.cross(u, [.3, .2, 1.])); s1 = np.cross(u, s0)
        for i in range(ends // 2 + 2): x = s.g.uniform(0, TAU); o = (s0 * math.cos(x) + s1 * math.sin(x)) * r; s.add(blades(a + d * s.g.uniform(.05, .5) + o * .86, u + o / r * .10, s.g, 2, L * .42, .012, open_=.10, droop=.05, r=.02, curl=.08), 'stalk', bone=bone)
        for i in range(max(1, ears // 13)): s.add(blades(b - d * .10, u, s.g, 13, l, .012, open_=.36, droop=.35, r=r * .55), 'stalk', bone=bone); s.ears(b - d * .08, u, 7, l * 1.05, r * .62, bone=bone, w=.021); s.ears(b - d * .10, u, 5, l * .55, r * .55, bone=bone, open_=.75, droop=.9, w=.024)
        if ends: s.add(blades(a + d * .06, -u, s.g, ends, l * .5, .010, open_=.45, droop=.0, r=r * .5), 'stalk', bone=bone)
        if tie: s.coil(a + d * .62, u, r * waist * 1.02, 2.2, .013, bone=bone, stuff='band')
        return s
    def ears(s, p, d, n=8, l=.4, r=.08, bone=None, open_=.42, droop=.5, w=.015):
        """Ears of corn: a thread of a stem, and a fat, barbed head that hangs."""
        p, d = np.array(p, float), unit(d); V, F = [], []; o = 0
        for _ in range(n):
            e = unit(d + s.g.normal(0, open_, 3)); L = l * s.g.uniform(.7, 1.15); q = p + s.g.normal(0, r, 3); P = [q + e * L * t - UP * droop * L * t * t for t in (0, .6, .8, 1.)]; a = unit(P[3] - P[1]); x = unit(np.cross(a, s.g.normal(size=3))); y = np.cross(a, x); b = P[1]; c = P[3]; m = (b + c) / 2; v = [b, m + x * w, m + y * w, m - x * w, m - y * w, c + a * w * 1.5, q - x * .004, q + x * .004]; f = [(0, 2, 1), (0, 3, 2), (0, 4, 3), (0, 1, 4), (5, 1, 2), (5, 2, 3), (5, 3, 4), (5, 4, 1), (6, 7, 0)] + ([(7, 6, 0)] if SIDES > 1 else [])
            for k in range(3): h = m + a * w * (k - .5) * 1.6; z = unit(a + s.g.normal(0, .5, 3)); u = len(v); v += [h + x * .004, h - x * .004, h + z * w * 6]; f += [(u, u + 1, u + 2)] + ([(u + 1, u, u + 2)] if SIDES > 1 else [])
            V += v; F += (np.array(f) + o).tolist(); o += len(v)
        return s.add((np.array(V), np.array(F), None), 'ear', bone=bone)
    def stitches(s, P, on, n=9, l=.03, w=.004, bone=None, stuff='twine', slant=.4):
        """Coarse thread across a seam that runs along P over a surface."""
        P = spline(P, 6) if len(P) > 2 else np.linspace(P[0], P[1], 12); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
        for q in np.linspace(.03, .97, n): x = L[-1] * q; i = min(len(P) - 2, int(np.searchsorted(L, x, 'right')) - 1); p = P[i] + (P[i + 1] - P[i]) * ((x - L[i]) / (L[i + 1] - L[i] + 1e-9)); c, nn = on(p); t = unit(P[i + 1] - P[i]); v = unit(np.cross(nn, t)) + t * s.g.normal(0, slant); a, b = c - v * l * .5, c + v * l * .5; s.add(tube([a - nn * w, a * .75 + b * .25 + nn * w * 1.6, a * .25 + b * .75 + nn * w * 1.6, b - nn * w], w, 4, cap=False), stuff, bone=bone)
    def loose(s, near=.006):
        """What touches nothing: every piece must come within a finger's breadth of another one."""
        from mathutils.bvhtree import BVHTree; out = []; L = [(i, np.asarray(p['V'], float), np.asarray(p['F'])) for i, p in enumerate(s.P) if len(p['F'])]; B = np.array([[V.min(0), V.max(0)] for _, V, _ in L]); T = {}; far = near + .02
        def tree(k): T.setdefault(k, None); T[k] = T[k] or BVHTree.FromPolygons(L[k][1].tolist(), [[int(x) for x in f] for f in L[k][2]]); return T[k]
        for k, (i, V, F) in enumerate(L):
            if B[k, 0, 1] < .03: continue                                                                                            # it lies on the ground
            m = np.concatenate([V, V[F].mean(1)]); m = m[:: max(1, len(m) // 90)]; C = [c for c in np.nonzero(((B[:, 0] < B[k, 1] + far) & (B[:, 1] > B[k, 0] - far)).all(1))[0] if c != k]; best = 9.
            for c in sorted(C, key=lambda c: -len(L[c][2])):
                for a_, b_ in ((tree(c), m), (tree(k), L[c][1][:: max(1, len(L[c][1]) // 90)])):
                    for q in b_: h = a_.find_nearest(Vector(q), .5); best = min(best, h[3] if h[0] is not None else 9.)
                    if best <= far: break
                if best <= far: break
            if best > far: out.append((i, s.P[i]['stuff'], s.P[i]['bone'], f'{best * 100:.0f} cm from anything, at' if best < 9 else 'touches nothing, at', np.round(m.mean(0), 2).tolist()))
        return out
    def save(s, where):
        d = {'n': len(s.P), 'spots': np.array(s.spots, float).reshape(-1, 12), 'recipe': repr({**s.r, **({'points': {k: (b, tuple(float(x) for x in p)) for k, (b, p) in s.r['points'].items()}} if 'points' in s.r else {})}), 'stuff': np.array([p['stuff'] for p in s.P]), 'bone': np.array([p['bone'] or '' for p in s.P])}
        if s.at: d['joints'] = np.array(list(s.at)); d['jp'] = np.array([s.at[b] for b in s.at], float)
        if getattr(s, 'kin', None): d['kin'] = np.array([s.kin.get(b) or '' for b in s.at]); d['rig'] = s.rig; d['tn'] = np.array(list(s.tips)); d['tp'] = np.array([s.tips[b] for b in s.tips], float)          # a body with bones of its own kind
        if getattr(s, 'more', None): d['mb'] = np.array(list(s.more)); d['mk'] = np.array([q[0] for q in s.more.values()]); d['mp'] = np.array([q[1] for q in s.more.values()], float)          # bones a body on two legs has besides the common ones, {name: (whose child, where)}: a train, something on a chain. Called hng...: then no blow measures them
        if getattr(s, 'lights', None): d['lights'] = np.array([[*q, 0, 1e6][:7] if len(q) == 5 else q for q in s.lights], float)          # a fire inside something, [x, y, z, how far, how much 0 to 1] and, if not everything is to have it, [from this part, up to that one]: bake.py lays its light on whatever looks towards it
        for i, p in enumerate(s.P):
            if 'like' in p: d[f'L{i}'] = p['like']; d[f'R{i}'] = p['R']
            d[f'V{i}'] = p['V'].astype(np.float32); d[f'F{i}'] = p['F'].astype(np.int32)
            if p['U'] is not None: d[f'U{i}'] = np.asarray(p['U'], np.float32)
            if p['fine'] is not None: d[f'X{i}'] = p['fine'][0].astype(np.float32); d[f'Y{i}'] = p['fine'][1].astype(np.float32)
            if p['W'] is not None: d[f'W{i}'] = np.asarray(p['W'], np.float32)
            if p.get('far'): d[f'Z{i}'] = p['far']
            if p.get('dear') is not None: d[f'K{i}'] = np.asarray(p['dear'], bool)          # points that stay when the rest of the skin is thinned: an elbow, a jaw
            if p.get('hang') is not None and p['hang'] is not False: d[f'H{i}'] = np.asarray(p['hang'], np.float32)          # tails, a skirt: below the hips it is all cloth, however near a leg it lies; or how much of each point is (then W says whose the rest is)
            if p.get('names'): d[f'N{i}'] = np.array(p['names'])          # which bones the columns of W are, where they are not the common ones: sk0a to sk7c for a skirt that says for itself how it hangs
        for w_ in s.loose(): print('LOOSE', s.name, *w_)
        os.makedirs(where, exist_ok=True); f = os.path.join(where, s.name + '.npz'); np.savez(f, **d); return f'{s.name}: {len(s.P)} parts, {sum(len(p["F"]) for p in s.P)} triangles'


# ------------------------------------------------------------------------------------------------ what only Blender can do: melt together, let fall, thin out
SCENE = 'v2_lands'
def bench():
    """A scene of our own: nobody else's work in this Blender is touched, and the window stays where it is."""
    s = bpy.data.scenes.get(SCENE) or bpy.data.scenes.new(SCENE); s.gravity = (0, 0, -9.81); s.render.fps = 24; return s
def tidy():
    s = bpy.data.scenes.get(SCENE)
    if s:
        for o in list(s.objects): m = o.data; bpy.data.objects.remove(o, do_unlink=True); (m is not None and m.users == 0) and bpy.data.meshes.remove(m)
def obj(V, F, name='v2_tmp'):
    me = bpy.data.meshes.new(name); me.from_pydata(to_b(np.asarray(V, float)).tolist(), [], np.asarray(F, int).tolist()); me.update(); o = bpy.data.objects.new(name, me); bench().collection.objects.link(o); return o
def deps(s): s.view_layers[0].update(); return s.view_layers[0].depsgraph
def taken(o):
    """The object as its modifiers leave it: points, triangles, the way each point looks."""
    e = o.evaluated_get(deps(bench())); m = e.to_mesh(); m.calc_loop_triangles(); V = np.empty(len(m.vertices) * 3); m.vertices.foreach_get('co', V); N = np.empty(len(m.vertices) * 3); m.vertices.foreach_get('normal', N); F = np.empty(len(m.loop_triangles) * 3, np.int32); m.loop_triangles.foreach_get('vertices', F); e.to_mesh_clear(); return to_g(V.reshape(-1, 3)), F.reshape(-1, 3).astype(int), to_g(N.reshape(-1, 3))
def gone(*L):
    for o in L: m = o.data; bpy.data.objects.remove(o, do_unlink=True); m.users == 0 and bpy.data.meshes.remove(m)
def thin(V, F, tris):
    if len(F) <= tris: return V, F
    o = obj(V, F); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = tris / len(F); v, f, _ = taken(o); gone(o); return v, f
def meld(L, voxel=.02, smooth=4, tris=3000, shape=None, fine=None):
    """Many lumps become one skin. shape(V, N) -> metres outwards: folds and dents one can see in the outline; fine(V, N): what only the light sees. Returns the part and its finer self."""
    V, F, _ = many([(m[0], m[1], None) for m in L]); o = obj(V, F); m = o.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = voxel; m.adaptivity = 0
    if smooth: k = o.modifiers.new('s', 'SMOOTH'); k.factor = .5; k.iterations = smooth
    v, f, n = taken(o); gone(o)
    if shape is not None: v = v + n * np.asarray(shape(v, n))[:, None]; n = normals(v, f)
    hv, hn = v, n
    if fine is not None: h = v + n * np.asarray(fine(v, n))[:, None]; hn = normals(h, f)
    a, b = thin(v, f, tris); return (a, b, None), (hv, hn)
def normals(V, F): n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros_like(V); [np.add.at(N, F[:, i], n) for i in range(3)]; return N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-12)
def fall(V, F, pin, over=(), frames=36, stiff=8., heavy=.3, wind=None, thick=.012, self_=False, air=2., shrink=0., bend=.4):
    """Cloth let go: pin says how firmly each point is held (0 to 1), over is what it falls on. Returns where it lies."""
    s = bench(); o = obj(V, F, 'v2_cloth'); g = o.vertex_groups.new(name='pin')
    for i, w in enumerate(np.asarray(pin, float)):
        if w > 0: g.add([i], float(w), 'REPLACE')
    C = []
    for v, f in over: c = obj(v, f, 'v2_under'); q = c.modifiers.new('c', 'COLLISION'); c.collision.thickness_outer = thick; c.collision.cloth_friction = 12; C.append(c)
    s.gravity = (0, 0, -9.81) if not wind else tuple(np.array([wind[0][0], -wind[0][2], wind[0][1]]) * wind[1] / (np.linalg.norm(wind[0]) + 1e-9) + [0, 0, -9.81])      # a steady wind is a slanting weight
    m = o.modifiers.new('cloth', 'CLOTH'); q = m.settings; q.quality = 6; q.mass = heavy; q.air_damping = air; q.tension_stiffness = q.compression_stiffness = stiff; q.shear_stiffness = stiff * .6; q.bending_stiffness = bend; q.vertex_group_mass = 'pin'; q.shrink_min = shrink; m.collision_settings.distance_min = thick; m.collision_settings.collision_quality = 3; m.collision_settings.use_self_collision = self_; m.point_cache.frame_start = 1; m.point_cache.frame_end = frames + 1
    for i in range(1, frames + 1): s.frame_set(i)
    v, _, _ = taken(o); s.frame_set(1); gone(o, *C); s.gravity = (0, 0, -9.81)
    return v
def smooth(V, F, n=2, k=.5):
    e = np.unique(np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1), axis=0); V = V.copy(); c = np.bincount(e.ravel(), minlength=len(V))[:, None]
    for _ in range(n): S = np.zeros_like(V); np.add.at(S, e[:, 0], V[e[:, 1]]); np.add.at(S, e[:, 1], V[e[:, 0]]); V = V * (1 - k) + S / np.maximum(c, 1) * k
    return V
def on(V, F):
    """Asks a surface: the nearest place on it to p, and the way it looks there."""
    T = BVHTree.FromPolygons([Vector(v) for v in V], [tuple(int(i) for i in f) for f in F])
    def ask(p): c, n, i, d = T.find_nearest(Vector(p)); return np.array(c), np.array(n)
    ask.tree = T; return ask
def hem(V, F, keep):
    """Cuts away: keep says which points stay."""
    k = np.asarray(keep, bool); f = F[k[F].all(1)]; u = np.unique(f); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); return u, mp[f]
def cloth(V, F, U=None, t=.0):
    """A sheet with a back: both sides, a hair apart."""
    n = normals(V, F); m = len(V); return np.vstack([V + n * t, V - n * t]), np.vstack([F, F[:, ::-1] + m]), None if U is None else np.vstack([U, U])
