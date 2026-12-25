"""The Forge, part 1: signed-distance-field sculpting.

A model is an expression tree of primitives and operators (all in metres, Y up, the creature faces +Z, its LEFT is +X).
The tree is compiled into a flat stack program that numba runs over millions of points, so the same exact surface is used
for meshing, for the baked normal map and for ambient occlusion. See docs/FORGE.md.
"""
import math
import numpy as np
import numba as nb

BIG = 1e3
NPAR = 20

# opcodes
ELL, CONE, BOX, CYL, TOR, PLANE, STAR, LATHE, POLY, FCONE = range(1, 11)
UNION, SUB, INT, SHELL, OFFSET, PAINT, EMBOSS, NOISE = range(20, 28)
GROUP = 30
XF, FOLDX, POLAR, REPEAT, POP, TWIST = range(40, 46)


# ---------------------------------------------------------------- python-side tree

def rot(rx=0, ry=0, rz=0):
    """Euler degrees (applied X, then Y, then Z) -> 3x3 whose columns are the local axes."""
    a, b, c = (math.radians(v) for v in (rx, ry, rz))
    X = np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]])
    Y = np.array([[math.cos(b), 0, math.sin(b)], [0, 1, 0], [-math.sin(b), 0, math.cos(b)]])
    Z = np.array([[math.cos(c), -math.sin(c), 0], [math.sin(c), math.cos(c), 0], [0, 0, 1]])
    return Z @ Y @ X


def aim(direction, up=(0, 0, 1), axis='y'):
    """Rotation whose local `axis` points along `direction`."""
    d = np.array(direction, float); d /= np.linalg.norm(d) + 1e-12
    u = np.array(up, float)
    if abs(np.dot(d, u) / (np.linalg.norm(u) + 1e-12)) > 0.99: u = np.array([1.0, 0.0, 0.0])
    s = np.cross(d, u); s /= np.linalg.norm(s)
    t = np.cross(s, d)
    if axis == 'y': return np.column_stack([s, d, t]) * np.array([1, 1, 1])
    if axis == 'z': return np.column_stack([-s, t, d])
    return np.column_stack([d, t, s])


def _R(r):
    if r is None: return np.eye(3)
    r = np.array(r, float)
    return rot(*r) if r.shape == (3,) else r


class Node:
    """One tree node. lo/hi is its bounding box in its own space."""
    __slots__ = ('code', 'lo', 'hi', 'mat')

    def __init__(self, code, lo, hi):
        self.code = code            # list of (op, mat, extra, params, aux or None)
        self.lo = np.array(lo, float); self.hi = np.array(hi, float)

    def __or__(self, o): return union(self, o)
    def __sub__(self, o): return sub(self, o)
    def __and__(self, o): return inter(self, o)


def _obb(c, R, h):
    e = np.abs(R) @ np.array(h, float)
    c = np.array(c, float)
    return c - e, c + e


def _prim(op, mat, par, lo, hi, aux=None, extra=0):
    return Node([(op, mat, extra, [float(v) for v in par], aux)], lo, hi)


def ell(c, r, rt=None, m=0):
    R = _R(rt); r = (r, r, r) if np.isscalar(r) else r
    return _prim(ELL, m, [*c, *R.flatten(), *r], *_obb(c, R, r))


def cone(a, b, r1, r2=None, m=0):
    r2 = r1 if r2 is None else r2
    a = np.array(a, float); b = np.array(b, float); r = max(r1, r2)
    return _prim(CONE, m, [*a, *b, r1, r2], np.minimum(a, b) - r, np.maximum(a, b) + r)


def fcone(a, b, r1, r2, ax, f, m=0):
    """A round cone squashed (f < 1) or stretched (f > 1) along the axis `ax`."""
    a = np.array(a, float); b = np.array(b, float); r = max(r1, r2) * max(1, f)
    ax = np.array(ax, float); ax /= np.linalg.norm(ax)
    return _prim(FCONE, m, [*a, *b, r1, r2, *ax, f], np.minimum(a, b) - r, np.maximum(a, b) + r)


def box(c, h, rt=None, rd=0.0, m=0):
    R = _R(rt)
    return _prim(BOX, m, [*c, *R.flatten(), *h, rd], *_obb(c, R, h))


def cyl(c, h, r1, r2=None, rt=None, rd=0.0, m=0):
    """Cylinder/frustum along local y: half height h, bottom radius r1, top radius r2."""
    R = _R(rt); r2 = r1 if r2 is None else r2; r = max(r1, r2)
    return _prim(CYL, m, [*c, *R.flatten(), h, r1, r2, rd], *_obb(c, R, (r, h, r)))


def torus(c, R0, r, rt=None, arc=180.0, flat=1.0, m=0):
    """Ring in local xz (axis y). arc = half angle in degrees around +z. flat scales the tube's height."""
    R = _R(rt)
    return _prim(TOR, m, [*c, *R.flatten(), R0, r, math.radians(arc), flat], *_obb(c, R, (R0 + r, r * max(1, flat), R0 + r)))


def plane(n, d, m=0):
    """Half space: inside where dot(p, n) < d."""
    n = np.array(n, float); n /= np.linalg.norm(n)
    return _prim(PLANE, m, [*n, d], (-BIG,) * 3, (BIG,) * 3)


def star(c, n, ro, ri, h, rt=None, m=0, edge=0.15):
    """n-pointed star in local xy, thickness h at its centre falling to edge*h at the points (axis z)."""
    R = _R(rt)
    return _prim(STAR, m, [*c, *R.flatten(), n, ro, ri, h, edge], *_obb(c, R, (ro, ro, h)))


def lathe(c, prof, rt=None, rd=0.0, m=0):
    """Revolve a closed polygon of (r, y) points round local y."""
    R = _R(rt); a = np.array(prof, float)
    rmax = a[:, 0].max() + rd; ymid = (a[:, 1].max() + a[:, 1].min()) / 2; hh = (a[:, 1].max() - a[:, 1].min()) / 2 + rd
    cc = np.array(c, float) + R @ np.array([0, ymid, 0])
    return _prim(LATHE, m, [*c, *R.flatten(), rd], *_obb(cc, R, (rmax, hh, rmax)), aux=a)


def poly(c, pts, h, rt=None, rd=0.0, m=0):
    """Extrude a closed polygon (local xy) by half thickness h along local z, rounded by rd."""
    R = _R(rt); a = np.array(pts, float)
    mid = (a.max(0) + a.min(0)) / 2; hh = (a.max(0) - a.min(0)) / 2 + rd
    cc = np.array(c, float) + R @ np.array([mid[0], mid[1], 0])
    return _prim(POLY, m, [*c, *R.flatten(), h, rd], *_obb(cc, R, (hh[0], hh[1], h + rd)), aux=a)


def bez(p0, p1, p2, n=8):
    t = np.linspace(0, 1, n + 1)[:, None]; p0, p1, p2 = (np.array(p, float) for p in (p0, p1, p2))
    return (1 - t) ** 2 * p0 + 2 * t * (1 - t) * p1 + t * t * p2


def spline(pts, n=6):
    """Catmull-Rom through the points, n steps a segment."""
    P = [np.array(p, float) for p in pts]; P = [2 * P[0] - P[1]] + P + [2 * P[-1] - P[-2]]
    out = []
    for i in range(1, len(P) - 2):
        a, b, c, d = P[i - 1:i + 3]
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    out.append(P[-2]); return np.array(out)


def tube(pts, r, m=0, k=0.0):
    """A chain of round cones along a polyline; r is a number, a list, or a function of 0..1."""
    pts = np.array(pts, float); n = len(pts)
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]; s = s / max(s[-1], 1e-9)
    if callable(r): rr = [r(t) for t in s]
    elif np.isscalar(r): rr = [r] * n
    else: rr = np.interp(s, np.linspace(0, 1, len(r)), r)
    return union(*[cone(pts[i], pts[i + 1], rr[i], rr[i + 1], m) for i in range(n - 1)], k=k)


def _group(node):
    """Wrap in a bounding-box cull when it is worth it."""
    if len(node.code) < 4 or np.any(node.hi - node.lo > BIG * 0.5): return node
    m = next((c[1] for c in node.code if c[0] < 20), 0)
    return Node([(GROUP, m, len(node.code), [*node.lo, *node.hi], None)] + node.code, node.lo, node.hi)


def union(*ch, k=0.0):
    ch = [c for c in ch if c is not None]
    flat = []
    for c in ch: flat.extend(c if isinstance(c, (list, tuple)) else [c])
    ch = [_group(c) for c in flat]
    if len(ch) == 1: return ch[0]
    code = list(ch[0].code)
    for c in ch[1:]: code += c.code + [(UNION, 0, 0, [k], None)]
    return Node(code, np.min([c.lo for c in ch], 0) - k * .25, np.max([c.hi for c in ch], 0) + k * .25)


def sub(a, *bs, k=0.0, m=-1):
    """Carve the b's out of a. m = the material of the carved surface (-1 keeps a's)."""
    code = list(_group(a).code)
    for b in bs: code += _group(b).code + [(SUB, m, 0, [k], None)]
    return Node(code, a.lo, a.hi)


def inter(a, *bs, k=0.0, m=-1):
    code = list(_group(a).code); lo, hi = a.lo, a.hi
    for b in bs:
        code += _group(b).code + [(INT, m, 0, [k], None)]
        lo, hi = np.maximum(lo, b.lo), np.minimum(hi, b.hi)
    return Node(code, lo - k, hi + k)


def shell(a, t):
    """A skin of thickness 2t around the surface of a."""
    return Node(a.code + [(SHELL, 0, 0, [t], None)], a.lo - t, a.hi + t)


def grow(a, r): return Node(a.code + [(OFFSET, 0, 0, [r], None)], a.lo - r, a.hi + r)


def paint(a, region, m):
    """Where `region` covers a, its material becomes m."""
    return Node(_group(a).code + _group(region).code + [(PAINT, m, 0, [0], None)], a.lo, a.hi)


def emboss(a, region, h, m=-1, bevel=0.004):
    """Raise (h > 0) or engrave (h < 0) the surface of a inside `region`, with a bevelled edge."""
    g = max(h, 0)
    return Node(_group(a).code + _group(region).code + [(EMBOSS, m, 0, [h, bevel], None)], a.lo - g, a.hi + g)


def noise(a, amp, freq, kind=0, seed=0.0, stretch=(1, 1, 1)):
    """Displace: kind 0 fbm, 1 ridged, 2 cells (hammered), 3 cracks, 4 billow."""
    return Node(_group(a).code + [(NOISE, 0, kind, [amp, freq, seed, *stretch], None)], a.lo - abs(amp), a.hi + abs(amp))


def _wrap(op, par, a, lo, hi):
    return Node([(op, 0, 0, par, None)] + a.code + [(POP, 0, 0, [], None)], lo, hi)


def at(a, c=(0, 0, 0), rt=None, s=1.0):
    """Place a part: rotate, uniformly scale, then move it to c."""
    R = _R(rt); mid = (a.lo + a.hi) / 2 * s; h = (a.hi - a.lo) / 2 * s
    lo, hi = _obb(np.array(c, float) + R @ mid, R, h)
    k = 1.0
    if not np.allclose(R @ R.T, np.eye(3), atol=1e-4): k = float(np.linalg.svd(R, compute_uv=False).min()); R = np.linalg.inv(R).T      # a stretch: distances shrink by the tightest axis
    return Node([(XF, 0, 0, [*c, *R.flatten(), s], None)] + a.code + [(POP, 1, 0, [s * k], None)], lo, hi)


def mirror(a):
    """Both sides: whatever a draws at +x also appears at -x."""
    x = max(abs(a.lo[0]), abs(a.hi[0]))
    return _wrap(FOLDX, [], a, (-x, a.lo[1], a.lo[2]), (x, a.hi[1], a.hi[2]))


def polar(a, n, phase=0.0):
    """Repeat a (built near +z) n times round the y axis."""
    r = float(np.hypot(np.abs([a.lo[0], a.hi[0]]).max(), np.abs([a.lo[2], a.hi[2]]).max()))
    return _wrap(POLAR, [n, math.radians(phase)], a, (-r, a.lo[1], -r), (r, a.hi[1], r))


def repeat(a, step, lo, hi, axis=1):
    """Repeat a along an axis: copies at step*i for i in lo..hi."""
    L, H = a.lo.copy(), a.hi.copy(); L[axis] += step * lo; H[axis] += step * hi
    return _wrap(REPEAT, [axis, step, lo, hi], a, L, H)


def twist(a, deg_per_m):
    """Twist round the y axis."""
    r = float(np.hypot(np.abs([a.lo[0], a.hi[0]]).max(), np.abs([a.lo[2], a.hi[2]]).max()))
    return _wrap(TWIST, [math.radians(deg_per_m)], a, (-r, a.lo[1], -r), (r, a.hi[1], r))


class Program:
    def __init__(self, node):
        node = _group(node); self.lo, self.hi = node.lo, node.hi
        n = len(node.code)
        self.ops = np.zeros((n, 5), np.int32); self.par = np.zeros((n, NPAR), np.float64); aux = []
        off = 0
        for i, (op, m, ex, p, a) in enumerate(node.code):
            self.ops[i, :3] = op, m, ex; self.par[i, :len(p)] = p
            if a is not None:
                self.ops[i, 3:5] = off, len(a); aux.append(np.asarray(a, float)); off += len(a)
        self.aux = np.concatenate(aux) if aux else np.zeros((1, 2))

    def __call__(self, P, micro=None):
        P = np.ascontiguousarray(P, np.float64)
        micro = np.zeros((1, 4)) if micro is None else micro
        return _eval(P, self.ops, self.par, self.aux, micro)

    def grad(self, P, h, micro=None):
        micro = np.zeros((1, 4)) if micro is None else micro
        return _grad(np.ascontiguousarray(P, np.float64), self.ops, self.par, self.aux, micro, h)


# ---------------------------------------------------------------- numba kernels

JIT = dict(nopython=True, fastmath=True, cache=True)


@nb.jit(**JIT)
def _hash(i, j, k):
    h = (i * 374761393 + j * 668265263 + k * 2147483647) & 0xffffffff
    h = ((h ^ (h >> 13)) * 1274126177) & 0xffffffff
    return (h ^ (h >> 16)) & 0xffffffff


@nb.jit(**JIT)
def _g(h, x, y, z):
    h &= 15
    u = x if h < 8 else y
    v = y if h < 4 else (x if h == 12 or h == 14 else z)
    return (u if h & 1 == 0 else -u) + (v if h & 2 == 0 else -v)


@nb.jit(**JIT)
def perlin(x, y, z):
    i, j, k = int(math.floor(x)), int(math.floor(y)), int(math.floor(z))
    x -= i; y -= j; z -= k
    u = x * x * x * (x * (x * 6 - 15) + 10); v = y * y * y * (y * (y * 6 - 15) + 10); w = z * z * z * (z * (z * 6 - 15) + 10)
    r = 0.0
    for a in range(2):
        for b in range(2):
            for c in range(2):
                r += (u if a else 1 - u) * (v if b else 1 - v) * (w if c else 1 - w) * _g(_hash(i + a, j + b, k + c), x - a, y - b, z - c)
    return r


@nb.jit(**JIT)
def fbm(x, y, z, o):
    s = 0.0; a = 0.5
    for i in range(o):
        s += a * perlin(x, y, z); a *= 0.5
        x = x * 2.03 + 11.7; y = y * 2.03 + 5.1; z = z * 2.03 + 7.9
    return s


@nb.jit(**JIT)
def ridged(x, y, z, o):
    s = 0.0; a = 0.5
    for i in range(o):
        s += a * (1 - 2 * abs(perlin(x, y, z))); a *= 0.5
        x = x * 2.03 + 11.7; y = y * 2.03 + 5.1; z = z * 2.03 + 7.9
    return s


@nb.jit(**JIT)
def worley(x, y, z):
    """Returns (f1, f2 - f1)."""
    i, j, k = int(math.floor(x)), int(math.floor(y)), int(math.floor(z))
    f1 = 9.0; f2 = 9.0
    for a in range(-1, 2):
        for b in range(-1, 2):
            for c in range(-1, 2):
                h = _hash(i + a, j + b, k + c)
                dx = i + a + (h & 1023) / 1023.0 - x; dy = j + b + ((h >> 10) & 1023) / 1023.0 - y; dz = k + c + ((h >> 20) & 1023) / 1023.0 - z
                d = dx * dx + dy * dy + dz * dz
                if d < f1: f2 = f1; f1 = d
                elif d < f2: f2 = d
    f1 = math.sqrt(f1); f2 = math.sqrt(f2)
    return f1, f2 - f1


@nb.jit(**JIT)
def _disp(kind, x, y, z):
    if kind == 0: return fbm(x, y, z, 4)
    if kind == 1: return ridged(x, y, z, 4) - 0.45
    if kind == 2: return worley(x, y, z)[0] - 0.5
    if kind == 3: return -max(0.0, 1 - worley(x, y, z)[1] * 9)
    if kind == 4: return abs(fbm(x, y, z, 3)) * 2 - 0.3
    return 0.0


@nb.jit(**JIT)
def _micro(kind, x, y, z):
    """Fine surface relief by material kind, in about -1..1 (x, y, z already scaled by the material's frequency)."""
    if kind == 1: return fbm(x, y, z, 4) * 1.4                                     # skin, plaster
    if kind == 2: return ridged(x, y * 0.6, z, 4) - 0.45                            # wrinkles
    if kind == 3: return (worley(x, y, z)[0] - 0.5) * 0.8 + fbm(x * 3, y * 3, z * 3, 2) * 0.4   # hammered metal
    if kind == 4:                                                                   # woven cloth
        a = math.sin((x + z) * 6.283); b = math.sin(y * 6.283)
        return 0.35 * (a * b) + 0.35 * (abs(a) - abs(b)) + fbm(x * .15, y * .15, z * .15, 3)
    if kind == 5:                                                                   # mail rings
        r = math.floor(y); s = 0.5 * (int(r) & 1)
        u = (x + z * 0.8 + s); u -= math.floor(u) + 0.5; v = y - r - 0.5
        q = math.sqrt(u * u + v * v * 0.8)
        return 1 - min(1.0, abs(q - 0.33) * 6.0) * 1.8
    if kind == 6:                                                                   # pitted stone
        w = worley(x, y, z)[0]
        return fbm(x * .5, y * .5, z * .5, 5) * 1.2 - max(0.0, 0.42 - w) * 2.2
    if kind == 7: return fbm(x * 2.2, y * 0.22, z * 2.2, 4) * 1.6 + (ridged(x * 1.1, y * .12, z * 1.1, 2) - .4) * .7   # sinew, wood grain, hair
    if kind == 8: return fbm(x, y, z, 4) - 1.4 * max(0.0, 1 - worley(x * .35, y * .35, z * .35)[1] * 8)          # cracked
    if kind == 9: return fbm(x, y * .35, z, 3) + 0.5 * math.sin(y * 1.3 + fbm(x, y * .3, z, 2) * 5)              # wax drips
    return 0.0


@nb.jit(**JIT)
def _poly2(x, y, aux, o, n):
    d = 1e18; s = 1.0; j = n - 1
    for i in range(n):
        ax, ay = aux[o + i, 0], aux[o + i, 1]; bx, by = aux[o + j, 0], aux[o + j, 1]
        ex, ey = bx - ax, by - ay; wx, wy = x - ax, y - ay
        t = (wx * ex + wy * ey) / (ex * ex + ey * ey + 1e-18); t = 0.0 if t < 0 else (1.0 if t > 1 else t)
        qx, qy = wx - ex * t, wy - ey * t
        q = qx * qx + qy * qy
        if q < d: d = q
        c1 = y >= ay; c2 = y < by; c3 = ex * wy > ey * wx
        if (c1 and c2 and c3) or (not c1 and not c2 and not c3): s = -s
        j = i
    return s * math.sqrt(d)


@nb.jit(**JIT)
def _rcone(px, py, pz, q, r1, r2, ax, ay, az, bx, by, bz):
    bax, bay, baz = bx - ax, by - ay, bz - az
    l2 = bax * bax + bay * bay + baz * baz
    pax, pay, paz = px - ax, py - ay, pz - az
    rr = r1 - r2; a2 = l2 - rr * rr
    if a2 <= 1e-12:                 # one ball swallows the other
        d1 = math.sqrt(pax * pax + pay * pay + paz * paz) - r1
        d2 = math.sqrt((px - bx) ** 2 + (py - by) ** 2 + (pz - bz) ** 2) - r2
        return min(d1, d2)
    il2 = 1.0 / l2
    y = pax * bax + pay * bay + paz * baz; z = y - l2
    vx, vy, vz = pax * l2 - bax * y, pay * l2 - bay * y, paz * l2 - baz * y
    x2 = vx * vx + vy * vy + vz * vz
    y2 = y * y * l2; z2 = z * z * l2
    k = (1.0 if rr > 0 else (-1.0 if rr < 0 else 0.0)) * rr * rr * x2
    if (1.0 if z > 0 else -1.0) * a2 * z2 > k: return math.sqrt(x2 + z2) * il2 - r2
    if (1.0 if y > 0 else -1.0) * a2 * y2 < k: return math.sqrt(x2 + y2) * il2 - r1
    return (math.sqrt(x2 * a2 * il2) + y * rr) * il2 - r1


@nb.jit(**JIT)
def _loc(q, p, x, y, z):
    dx, dy, dz = x - q[0], y - q[1], z - q[2]
    return (q[3] * dx + q[6] * dy + q[9] * dz, q[4] * dx + q[7] * dy + q[10] * dz, q[5] * dx + q[8] * dy + q[11] * dz)


@nb.jit(**JIT)
def _point(x, y, z, ops, par, aux, micro, D, M, S):
    """Run the program at one point. D, M are the value stacks, S the domain stack (x, y, z, scale)."""
    ox, oy, oz = x, y, z
    sp = 0; dp = 0; i = 0; n = ops.shape[0]
    while i < n:
        op = ops[i, 0]; q = par[i]
        if op == GROUP:
            dx = max(q[0] - x, 0.0, x - q[3]); dy = max(q[1] - y, 0.0, y - q[4]); dz = max(q[2] - z, 0.0, z - q[5])
            d2 = dx * dx + dy * dy + dz * dz
            if d2 > 0.0036:
                D[sp] = math.sqrt(d2); M[sp] = ops[i, 1]; sp += 1; i += ops[i, 2] + 1; continue
        elif op == CONE:
            D[sp] = _rcone(x, y, z, q, q[6], q[7], q[0], q[1], q[2], q[3], q[4], q[5]); M[sp] = ops[i, 1]; sp += 1
        elif op == FCONE:
            f = q[11]; t = (x - q[0]) * q[8] + (y - q[1]) * q[9] + (z - q[2]) * q[10]
            t2 = (q[3] - q[0]) * q[8] + (q[4] - q[1]) * q[9] + (q[5] - q[2]) * q[10]
            g = 1 / f - 1
            D[sp] = _rcone(x + q[8] * t * g, y + q[9] * t * g, z + q[10] * t * g, q, q[6], q[7], q[0], q[1], q[2],
                           q[3] + q[8] * t2 * g, q[4] + q[9] * t2 * g, q[5] + q[10] * t2 * g) * min(1.0, f)
            M[sp] = ops[i, 1]; sp += 1
        elif op == ELL:
            a, b, c = _loc(q, 0, x, y, z)
            a /= q[12]; b /= q[13]; c /= q[14]
            k0 = math.sqrt(a * a + b * b + c * c)
            a /= q[12]; b /= q[13]; c /= q[14]
            k1 = math.sqrt(a * a + b * b + c * c)
            D[sp] = k0 * (k0 - 1) / k1 if k1 > 1e-9 else -min(q[12], q[13], q[14]); M[sp] = ops[i, 1]; sp += 1
        elif op == BOX:
            a, b, c = _loc(q, 0, x, y, z); r = q[15]
            a = abs(a) - q[12] + r; b = abs(b) - q[13] + r; c = abs(c) - q[14] + r
            A, B, C = max(a, 0.0), max(b, 0.0), max(c, 0.0)
            D[sp] = math.sqrt(A * A + B * B + C * C) + min(max(a, b, c), 0.0) - r; M[sp] = ops[i, 1]; sp += 1
        elif op == CYL:
            a, b, c = _loc(q, 0, x, y, z); h = q[12]; r = q[15]; r1 = q[13] - r; r2 = q[14] - r; h -= r
            u = math.sqrt(a * a + c * c)
            k2x, k2y = r2 - r1, 2 * h
            cax = u - min(u, r1 if b < 0 else r2); cay = abs(b) - h
            t = ((r2 - u) * k2x + (h - b) * k2y) / (k2x * k2x + k2y * k2y); t = 0.0 if t < 0 else (1.0 if t > 1 else t)
            cbx = u - r2 + k2x * t; cby = b - h + k2y * t
            s = -1.0 if (cbx < 0 and cay < 0) else 1.0
            D[sp] = s * math.sqrt(min(cax * cax + cay * cay, cbx * cbx + cby * cby)) - r; M[sp] = ops[i, 1]; sp += 1
        elif op == TOR:
            a, b, c = _loc(q, 0, x, y, z); f = q[15]; b /= f
            if q[14] < 3.14:
                a = abs(a); sn, cs = math.sin(q[14]), math.cos(q[14])
                if cs * a > sn * c: u = math.sqrt((a - sn * q[12]) ** 2 + (c - cs * q[12]) ** 2)
                else: u = math.sqrt(a * a + c * c) - q[12]
            else: u = math.sqrt(a * a + c * c) - q[12]
            D[sp] = (math.sqrt(u * u + b * b) - q[13]) * min(1.0, f); M[sp] = ops[i, 1]; sp += 1
        elif op == PLANE:
            D[sp] = x * q[0] + y * q[1] + z * q[2] - q[3]; M[sp] = ops[i, 1]; sp += 1
        elif op == STAR:
            a, b, c = _loc(q, 0, x, y, z)
            an = math.pi / q[12]; u = math.sqrt(a * a + b * b); th = math.atan2(a, b)
            th = abs((th + an) % (2 * an) - an)
            px_, py_ = u * math.sin(th), u * math.cos(th)
            ex, ey = q[14] * math.sin(an), q[14] * math.cos(an) - q[13]
            l = math.sqrt(ex * ex + ey * ey)
            s = ((py_ - q[13]) * ex - px_ * ey) / l           # > 0 outside the edge from tip to notch
            t = q[15] * max(q[16], 1 - u / q[13]) + 1e-5
            D[sp] = max(s, abs(c) - t) * 0.8; M[sp] = ops[i, 1]; sp += 1
        elif op == LATHE:
            a, b, c = _loc(q, 0, x, y, z)
            D[sp] = _poly2(math.sqrt(a * a + c * c), b, aux, ops[i, 3], ops[i, 4]) - q[12]; M[sp] = ops[i, 1]; sp += 1
        elif op == POLY:
            a, b, c = _loc(q, 0, x, y, z)
            u = _poly2(a, b, aux, ops[i, 3], ops[i, 4]); v = abs(c) - q[12]
            A, B = max(u, 0.0), max(v, 0.0)
            D[sp] = math.sqrt(A * A + B * B) + min(max(u, v), 0.0) - q[13]; M[sp] = ops[i, 1]; sp += 1
        elif op == UNION:
            sp -= 1; a, b, k = D[sp - 1], D[sp], q[0]
            if b < a: M[sp - 1] = M[sp]
            h = max(k - abs(a - b), 0.0) / k if k > 0 else 0.0
            D[sp - 1] = min(a, b) - h * h * k * 0.25
        elif op == SUB:
            sp -= 1; a, b, k = D[sp - 1], -D[sp], q[0]
            if b > a and ops[i, 1] >= 0: M[sp - 1] = ops[i, 1]
            h = max(k - abs(a - b), 0.0) / k if k > 0 else 0.0
            D[sp - 1] = max(a, b) + h * h * k * 0.25
        elif op == INT:
            sp -= 1; a, b, k = D[sp - 1], D[sp], q[0]
            if b > a and ops[i, 1] >= 0: M[sp - 1] = ops[i, 1]
            h = max(k - abs(a - b), 0.0) / k if k > 0 else 0.0
            D[sp - 1] = max(a, b) + h * h * k * 0.25
        elif op == SHELL: D[sp - 1] = abs(D[sp - 1]) - q[0]
        elif op == OFFSET: D[sp - 1] -= q[0]
        elif op == PAINT:
            sp -= 1
            if D[sp] < 0: M[sp - 1] = ops[i, 1]
        elif op == EMBOSS:
            sp -= 1; b = D[sp]
            if b < 0:
                t = min(1.0, -b / q[1]); D[sp - 1] -= q[0] * t * t * (3 - 2 * t)
                if ops[i, 1] >= 0: M[sp - 1] = ops[i, 1]
        elif op == NOISE:
            if abs(D[sp - 1]) < 0.12: D[sp - 1] += q[0] * _disp(ops[i, 2], x * q[1] * q[3] + q[2], y * q[1] * q[4], z * q[1] * q[5])
        elif op == POP:
            dp -= 1; x, y, z = S[dp, 0], S[dp, 1], S[dp, 2]
            if ops[i, 1] == 1: D[sp - 1] *= q[0]
        else:                                                   # domain ops
            S[dp, 0], S[dp, 1], S[dp, 2] = x, y, z; dp += 1
            if op == XF:
                a, b, c = _loc(q, 0, x, y, z); s = q[12]; x, y, z = a / s, b / s, c / s
            elif op == FOLDX: x = abs(x)
            elif op == POLAR:
                u = math.sqrt(x * x + z * z); an = 2 * math.pi / q[0]; th = math.atan2(x, z) - q[1]
                th = (th + an / 2) % an - an / 2
                x, z = u * math.sin(th), u * math.cos(th)
            elif op == REPEAT:
                s = q[1]
                if q[0] == 0: x -= s * min(max(math.floor(x / s + .5), q[2]), q[3])
                elif q[0] == 1: y -= s * min(max(math.floor(y / s + .5), q[2]), q[3])
                else: z -= s * min(max(math.floor(z / s + .5), q[2]), q[3])
            elif op == TWIST:
                t = q[0] * y; cs, sn = math.cos(t), math.sin(t); x, z = cs * x + sn * z, -sn * x + cs * z
        i += 1
    d = D[0]; m = M[0]
    if micro.shape[0] > 1 and abs(d) < 0.05:
        k = int(micro[m, 0])
        if k > 0: f = micro[m, 2]; d -= micro[m, 1] * _micro(k, ox * f, oy * f, oz * f)
    return d, m


@nb.jit(parallel=True, **JIT)
def _eval(P, ops, par, aux, micro):
    n = P.shape[0]; O = np.empty(n, np.float32); Mt = np.empty(n, np.int16)
    B = 2048
    for b in nb.prange((n + B - 1) // B):
        D = np.empty(64); M = np.empty(64, np.int64); S = np.empty((16, 3))
        for i in range(b * B, min(n, b * B + B)):
            O[i], Mt[i] = _point(P[i, 0], P[i, 1], P[i, 2], ops, par, aux, micro, D, M, S)
    return O, Mt


@nb.jit(parallel=True, **JIT)
def _grad(P, ops, par, aux, micro, h):
    n = P.shape[0]; O = np.empty((n, 3), np.float32); B = 1024
    for b in nb.prange((n + B - 1) // B):
        D = np.empty(64); M = np.empty(64, np.int64); S = np.empty((16, 3))
        for i in range(b * B, min(n, b * B + B)):
            x, y, z = P[i]
            a = _point(x + h, y - h, z - h, ops, par, aux, micro, D, M, S)[0]
            c = _point(x - h, y - h, z + h, ops, par, aux, micro, D, M, S)[0]
            e = _point(x - h, y + h, z - h, ops, par, aux, micro, D, M, S)[0]
            f = _point(x + h, y + h, z + h, ops, par, aux, micro, D, M, S)[0]
            gx = a - c - e + f; gy = -a - c + e + f; gz = -a + c - e + f
            l = math.sqrt(gx * gx + gy * gy + gz * gz) + 1e-12
            O[i, 0] = gx / l; O[i, 1] = gy / l; O[i, 2] = gz / l
    return O


@nb.jit(parallel=True, **JIT)
def ao_points(P, N, ops, par, aux, dirs, dist, steps):
    """Hemisphere cone-traced occlusion, 0 (buried) .. 1 (open)."""
    n = P.shape[0]; O = np.empty(n, np.float32); micro = np.zeros((1, 4)); B = 256
    for b in nb.prange((n + B - 1) // B):
        D = np.empty(64); M = np.empty(64, np.int64); S = np.empty((16, 3))
        for i in range(b * B, min(n, b * B + B)):
            occ = 0.0; tw = 0.0
            nx, ny, nz = N[i]
            for j in range(dirs.shape[0]):
                dx, dy, dz = dirs[j]; c = dx * nx + dy * ny + dz * nz
                if c < 0: dx, dy, dz, c = -dx, -dy, -dz, -c
                if c < 0.08: continue
                v = 1.0; t = dist * 0.03
                for s in range(steps):
                    d = _point(P[i, 0] + nx * .002 + dx * t, P[i, 1] + ny * .002 + dy * t, P[i, 2] + nz * .002 + dz * t, ops, par, aux, micro, D, M, S)[0]
                    q = 1 - max(0.0, min(1.0, d / (t * 0.45))) * 1.0
                    w = 1 - t / dist * .6
                    v = min(v, 1 - q * w)
                    if v < 0.02: break
                    t += max(dist * 0.03, d * 0.9)
                    if t > dist: break
                occ += c * v; tw += c
            O[i] = occ / max(tw, 1e-6)
    return O


@nb.jit(parallel=True, **JIT)
def noise_points(P, kind, f, seed, o):
    """Vector helpers for the painter: 0 fbm, 1 ridged, 2 worley f1, 3 worley edge, all over P * f."""
    n = P.shape[0]; O = np.empty(n, np.float32)
    for i in nb.prange(n):
        x, y, z = P[i, 0] * f + seed, P[i, 1] * f + seed * 1.7, P[i, 2] * f - seed
        if kind == 0: O[i] = fbm(x, y, z, o)
        elif kind == 1: O[i] = ridged(x, y, z, o)
        elif kind == 2: O[i] = worley(x, y, z)[0]
        else: O[i] = worley(x, y, z)[1]
    return O
