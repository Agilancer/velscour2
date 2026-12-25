"""Things the armourer bolts on (armourer.py): shapes of our own, about a metre big, +Y out of the body, +Z to the front, foot at the origin.
A shape is a function that returns one mesh (points, paint coordinates, triangles), or a list of them: then each part of the list takes its own look from the recipe, in the order written behind it."""
import math
import numpy as np
turn = lambda d: (lambda a, b, c: np.array([[math.cos(c), -math.sin(c), 0], [math.sin(c), math.cos(c), 0], [0, 0, 1]]) @ np.array([[math.cos(b), 0, math.sin(b)], [0, 1, 0], [-math.sin(b), 0, math.cos(b)]]) @ np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]]))(*np.radians(d))
TAU = 2 * math.pi


# ------------------------------------------------------------------------------------------------ the simple ones
def tube(P, R, n=10, cap=True, ridge=0, rings=0, flat=1, up=(0, 0, 1)):
    """A round thing along a line of points, thick as R says; ridge: lengthwise edges; rings: swellings along it; flat: squeezed across."""
    P = np.array(P, float); R = np.broadcast_to(np.array(R, float), len(P)); k = len(P); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; u = np.cross(T[0], up); u = u if np.linalg.norm(u) > .1 else np.cross(T[0], [1, 0, 0]); V, UV = [], []
    for i in range(k):
        u = u - (u @ T[i]) * T[i]; u /= np.linalg.norm(u) + 1e-12; w = np.cross(T[i], u); a = np.arange(n + 1) / n * 2 * np.pi; r = R[i] * (1 + ridge * np.cos(a * (n // 2)) * .5) * (1 + rings * (.5 + .5 * math.cos(i * np.pi)) if rings else 1); V.append(P[i] + np.outer(np.cos(a) * r, u) + np.outer(np.sin(a) * r * flat, w)); UV.append(np.column_stack([np.arange(n + 1) / n, np.full(n + 1, i / (k - 1))]))
    V, UV = np.concatenate(V), np.concatenate(UV); i, j = np.meshgrid(np.arange(k - 1), np.arange(n), indexing='ij'); a = (i * (n + 1) + j).ravel(); b = a + n + 1; F = np.concatenate([np.column_stack([a, a + 1, b]), np.column_stack([a + 1, b + 1, b])]); return V, UV, F
def slab(outline, t, bevel=.25):
    """A flat thing with a worn edge: an outline (x, y) one can see all of from its middle, thickest there."""
    P = np.array(outline, float); n = len(P); c = P.mean(0); q = c + (P - c) * (1 - bevel); V = np.concatenate([np.column_stack([P, 0 * P[:, 0]]), np.column_stack([q, 0 * q[:, 0] + t / 2]), [[*c, t / 2]], np.column_stack([q, 0 * q[:, 0] - t / 2]), [[*c, -t / 2]]]); a = np.arange(n); b = (a + 1) % n; m, z1, k, z2 = n, 2 * n, 2 * n + 1, 3 * n + 1; F = np.concatenate([np.column_stack([a, b, b + m]), np.column_stack([a, b + m, a + m]), np.column_stack([a + m, b + m, 0 * a + z1]), np.column_stack([b, a, a + k]), np.column_stack([b, a + k, b + k]), np.column_stack([b + k, a + k, 0 * a + z2])]); lo, hi = V.min(0), V.max(0); UV = (V[:, :2] - lo[:2]) / (hi[:2] - lo[:2] + 1e-9) * [.48, 1]; UV[k:, 0] += .5; return V, UV, F
def ears(P):
    """Triangles of any outline that does not cross itself, walked against the clock."""
    P = np.array(P, float); L = list(range(len(P))); out = []; cr = lambda a, b, c: (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while len(L) > 3:
        for i in range(len(L)):
            a, b, c = L[i - 1], L[i], L[(i + 1) % len(L)]; A, B, C = P[a], P[b], P[c]
            if cr(A, B, C) <= 1e-12: continue
            if any(cr(A, B, P[p]) >= -1e-12 and cr(B, C, P[p]) >= -1e-12 and cr(C, A, P[p]) >= -1e-12 for p in L if p not in (a, b, c)): continue
            out.append((a, b, c)); del L[i]; break
        else: del L[int(np.argmin([abs(cr(P[L[i - 1]], P[L[i]], P[L[(i + 1) % len(L)]])) for i in range(len(L))]))]
    return np.array(out + [tuple(L)], int)
def board(outline, t=.05, edge=.012, dome=0):
    """A flat thing of any outline, its edges broken by `edge`; dome: how far the middle stands out."""
    P = np.array(outline, float); a = P - np.roll(P, 1, 0); b = np.roll(P, -1, 0) - P
    if (P[:, 0] * np.roll(P[:, 1], -1) - np.roll(P[:, 0], -1) * P[:, 1]).sum() < 0: return board(P[::-1], t, edge, dome)
    n = lambda e: np.column_stack([-e[:, 1], e[:, 0]]) / (np.linalg.norm(e, axis=1, keepdims=True) + 1e-9); m = n(a) + n(b); m /= np.maximum((m * m).sum(1, keepdims=True) / 2, .35); q = P + m * edge; T = ears(q); N = len(P); z = np.zeros((N, 1)); f = z + t / 2; V = np.concatenate([np.hstack([P, f - edge]), np.hstack([P, edge - f]), np.hstack([q, f]), np.hstack([q, -f])]); i = np.arange(N); j = (i + 1) % N; quad = lambda a0, b0: np.concatenate([np.column_stack([i + a0, j + a0, j + b0]), np.column_stack([i + a0, j + b0, i + b0])])
    F = np.concatenate([quad(N, 0), quad(0, 2 * N), quad(3 * N, N), T + 2 * N, T[:, ::-1] + 3 * N]); lo, hi = P.min(0), P.max(0); uv = np.concatenate([P, P, q, q]); UV = (uv - lo) / (hi - lo + 1e-9) * [.48, 1]; UV[np.r_[N:2 * N, 3 * N:4 * N], 0] += .5; return V, UV, F
def lathe(p, n=20, arc=1.):
    """Turned on a wheel: a line of (radius, height), up the outside and, if it has one, down the inside."""
    p = np.array(p, float); a = np.linspace(0, TAU * arc, n + 1); V = np.stack([p[:, 0:1] * np.cos(a), np.repeat(p[:, 1:2], n + 1, 1), -p[:, 0:1] * np.sin(a)], -1).reshape(-1, 3); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; UV = np.stack([np.repeat(np.arange(n + 1)[None] / n, len(p), 0), np.repeat(l[:, None] / l[-1], n + 1, 1)], -1).reshape(-1, 2); i, j = np.meshgrid(np.arange(len(p) - 1), np.arange(n), indexing='ij'); a = (i * (n + 1) + j).ravel(); b = a + n + 1; return V, UV, np.concatenate([np.column_stack([a, a + 1, b]), np.column_stack([a + 1, b + 1, b])])
def sheet(f, nu=6, nv=8, t=.006):
    """Cloth, paper, membrane: f(u, v) says where each spot is (u across 0..1, v along 0..1); it has two sides."""
    u, v = np.meshgrid(np.linspace(0, 1, nu + 1), np.linspace(0, 1, nv + 1)); P = np.array([f(a, b) for a, b in zip(u.ravel(), v.ravel())], float).reshape(nv + 1, nu + 1, 3); n = np.cross(np.gradient(P, axis=1), np.gradient(P, axis=0)); n /= np.linalg.norm(n, axis=-1, keepdims=True) + 1e-9; V = np.concatenate([(P + n * t / 2).reshape(-1, 3), (P - n * t / 2).reshape(-1, 3)]); uv = np.column_stack([u.ravel() * .48, v.ravel()]); UV = np.concatenate([uv, uv + [.5, 0]]); i, j = np.meshgrid(np.arange(nv), np.arange(nu), indexing='ij'); a = (i * (nu + 1) + j).ravel(); b = a + nu + 1; F = np.concatenate([np.column_stack([a, a + 1, b]), np.column_stack([a + 1, b + 1, b])]); return V, UV, np.concatenate([F, F[:, ::-1] + (nu + 1) * (nv + 1)])
def many(L):
    V, U, F, o = [], [], [], 0
    for v, u, f in L: V.append(v); U.append(u); F.append(f + o); o += len(v)
    return np.concatenate(V), np.concatenate(U), np.concatenate(F)
def put(m, at=(0, 0, 0), rot=(0, 0, 0), size=1): return (m[0] * np.array(size, float)) @ turn(rot).T + np.array(at, float), m[1], m[2]
def flip(m): return m[0] * [-1, 1, 1], m[1], m[2][:, ::-1]
def rod(a, b, r=.02, r2=None, n=8, **k): a, b = np.array(a, float), np.array(b, float); d = b - a; l = np.linalg.norm(d); r2 = r if r2 is None else r2; e = min(.25, r * .5 / l); return tube([a, a + d * .001, a + d * e, b - d * e, b - d * .001, b], [1e-4, r * .75, r, r2, r2 * .75, 1e-4], n, **k)
def wire(P, r, n=6, **k): P = np.array(P, float); R = np.broadcast_to(np.array(r, float), len(P)); return tube(np.concatenate([[P[0]], [P[0] + (P[1] - P[0]) * .02], P[1:-1], [P[-1] + (P[-2] - P[-1]) * .02], [P[-1]]]), np.concatenate([[1e-4], R[:1], R[1:-1], R[-1:], [1e-4]]), n, **k)
def ring(R=.5, r=.03, n=40, k=8, at=(0, 0, 0), rot=(0, 0, 0), a0=0, a1=360, flat=1): a = np.radians(np.linspace(a0, a1, n + 1)); return put(tube(np.column_stack([np.cos(a), np.sin(a), 0 * a]) * R, r, k, flat=flat), at, rot)
def box(w, h, d, at=(0, 0, 0), rot=(0, 0, 0), edge=.008): return put(board([(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)], d, edge), at, rot)
def ball(r=.1, at=(0, 0, 0), n=12, m=8, squash=1): t = np.linspace(-1, 1, m + 1) * np.pi / 2; return put(lathe(np.column_stack([np.cos(t) * r + 1e-5, np.sin(t) * r * squash]), n), at)
def stud(r, at=(0, 0, 0), d=(0, 0, 1)):
    """A nail's head, cheap."""
    d = np.array(d, float); u = np.cross(d, [0, 1, 0]) if abs(d[1]) < .9 * np.linalg.norm(d) else np.cross(d, [1, 0, 0]); d = d / np.linalg.norm(d); return tube([np.array(at) - d * r * .3, np.array(at) + d * r * .5, np.array(at) + d * r * .95], [r, r * .78, 1e-4], 6, up=u)
def sway(P, seed, k=.02): return np.array(P, float) + np.random.default_rng(seed).normal(0, k, np.shape(P))


# ------------------------------------------------------------------------------------------------ the first ones
def horn(bend=1.1, r=.13, n=14, tip=.012, twist=0, rings=.10, **k):
    t = np.linspace(0, 1, n); a = t * bend; P = np.column_stack([np.cumsum(np.r_[0, np.sin(a[1:])]) / (n - 1), np.cumsum(np.r_[0, np.cos(a[1:])]) / (n - 1), np.sin(t * 2.4) * twist]); return tube(P, r * (1 - t) ** .75 * (1 + rings * np.cos(np.arange(n) * np.pi)) + tip, 9, ridge=.10)
def spike(r=.10, **k): return tube([[0, 0, 0], [0, .06, 0], [0, .12, 0], [0, 1, 0]], [r * 1.5, r * 1.5, r, .004], 6)
def blade(w=.16, hook=.25, t=.05, **k): return slab([(-w * .5, 0), (w * .5, 0), (w * .8, .30), (w * .55 + hook * .3, .65), (hook, 1), (hook * .3 - w * .4, .72), (-w * .55, .35)], t, .45)
def halo(n=48, r=.018, **k): a = np.linspace(0, 2 * np.pi, n + 1); return tube(np.column_stack([np.cos(a), np.sin(a), 0 * a]) * .5, np.full(n + 1, r) * (1 + .22 * np.cos(a * 12)), 7)
def rays(n=16, r=.5, l=.24, r0=.006, **k): return many([put(slab([(-.055, 0), (.055, 0), (.035, .6), (0, 1), (-.035, .6)], .05, .4), (math.cos(a) * r, math.sin(a) * r, 0), (0, 0, math.degrees(a) - 90), l * (1 if i % 2 else .62)) for i in range(n) for a in [i / n * 2 * math.pi]])
def feather(l=1, w=.14, bend=.18, seed=0, nv=7, tip=.55):
    """One feather with a quill: hollow across, bent back at the tip, frayed."""
    g = np.random.default_rng(seed).uniform(.82, 1.05, nv + 1); W = lambda v: w * min(1, .30 + v * 3.2) * (1 if v < tip else max(.02, (1 - ((v - tip) / (1 - tip)) ** 2.2))) * g[int(round(v * nv))]; vane = sheet(lambda u, v: ((u - .5) * 2 * W(v), v - abs(u - .5) * .10 * (v > .2), -abs(u - .5) * .10 * w / .14 - bend * v * v), 2, nv, .006); q = np.linspace(0, .97, 6); return put(many([vane, tube(np.column_stack([0 * q, q, .006 - bend * q * q]), .016 * (1 - q * .8), 4)]), size=l)
def plume(n=9, spread_=70, l=1, w=.11, bend=.18, rows=1, **k): return many([put(feather(1, w * (1.2 - .25 * r), bend, i + 31 * r), (0, 0, .02 * (i % 2) + .05 * r), ((i % 3 - 1) * 5 + 9 * r, 0, spread_ / 2 - spread_ * (i + .5 * (r % 2)) / (n - 1)), l * (1 - .26 * abs(i / (n - 1) * 2 - 1)) * (1 - .30 * r)) for r in range(rows) for i in range(n - r % 2)])
def candles(n, r, seed): R = np.random.default_rng(seed); return [((math.cos(i * 2.4) * r * (i / n) ** .5 * .55, 0, math.sin(i * 2.4) * r * (i / n) ** .5 * .55), (R.uniform(-6, 6), 0, R.uniform(-6, 6)), R.uniform(.40, 1)) for i in range(n)]
def candle(n=5, r=.5, seed=1, dead=0, **k):
    C = candles(n, r, seed); wax = many([put(tube([[0, 0, 0], [0, .1, 0], [0, h * .5, 0], [0, h * .85, 0], [0, h, 0], [0, h * .97, 0], [0, h + .05, 0]], [.150, .110, .088, .094, .100, .012, .006], 9), p, q) for p, q, h in C])
    return wax if dead else [wax, many([put(tube([[0, h + y, 0] for y in (.02, .05, .10, .17, .27)], [.008, .038, .044, .026, .002], 7), p, q) for p, q, h in C])]
def chain(n=9, sag=.25, r=.030, **k):
    a = np.linspace(0, 2 * np.pi, 11); L = []
    for i in range(n): t = i / (n - 1); L.append(put(tube(np.column_stack([np.cos(a) * .072, np.sin(a) * .115 / 1, 0 * a]) * 9 / n, np.full(11, r * .62 * 9 / n), 5), (t - .5, -sag * 4 * t * (1 - t), 0), (0 if i % 2 else 90, 0, 90 + math.degrees(math.atan(-sag * 4 * (1 - 2 * t))))))
    return many(L)
def orb(**k): return ball(.5, n=16, m=10)
def disc(n=28, **k): return put(slab([(math.cos(i / n * 2 * math.pi) * .5, math.sin(i / n * 2 * math.pi) * .5) for i in range(n)], .10, .22), rot=(90, 0, 0))
def crown(n=9, h=.42, lean=10, **k): a = np.linspace(0, 2 * np.pi, 41); band = tube(np.column_stack([np.cos(a), 0 * a, np.sin(a)]) * .5, np.full(41, .045), 6); return many([band] + [put(slab([(-.085, 0), (.085, 0), (.055, .35), (.0, 1), (-.055, .35)], .05, .4), (math.sin(q) * .5, 0, math.cos(q) * .5), (lean, math.degrees(q), 0), h * (1.45 if i % 3 == 0 else 1)) for i in range(n) for q in [i / n * 2 * math.pi]])
def fin(**k): return slab([(-.32, 0), (.30, 0), (.36, .30), (.22, .62), (.46, 1), (.02, .80), (-.10, .46)], .05, .35)


# ------------------------------------------------------------------------------------------------ ranger
def jaws(open=48, teeth=9, l=.17, **k):
    """A man-trap, its two toothed jaws held apart. [iron]"""
    L = [ring(.5, .034, 26, 6, a0=0, a1=180, rot=(s * open, 0, 0), flat=1.7) for s in (1, -1)]
    for s in (1, -1):
        for i in range(teeth): a = math.pi * (i + .5 + (.0 if s > 0 else .28)) / (teeth + .3); q = turn((s * open, 0, 0)) @ [math.cos(a) * .5, math.sin(a) * .5, 0]; L.append(put(slab([(-.050, 0), (.050, 0), (0, 1)], .05, .35), q, (s * (open - 62), 0, (math.degrees(a) - 90) * .55), [1, l, 1]))
    return many(L + [ball(.075, (s * .5, 0, 0), 8, 5) for s in (1, -1)] + [rod((-.5, 0, 0), (.5, 0, 0), .035, flat=.5), put(lathe([(.16, 0), (.17, .02), (.15, .045), (1e-4, .05)], 12), (0, .02, 0))])
def fungus(n=7, seed=1, flat=.55, spread=.62, stem=1, warts=9, **k):
    """Toadstools growing in a clump, their rims eaten. [caps, gills and stems, warts]"""
    g = np.random.default_rng(seed); A, B, C = [], [], []
    for i in range(n):
        a, q = i * 2.4 + seed, spread * (i / n) ** .6 * .75; r = g.uniform(.16, .27) * (1.15 - .4 * i / n); h = (.62 - .42 * i / n) * g.uniform(.85, 1.1) * stem + .05 * (1 - stem); at = np.array([math.cos(a) * q, 0, math.sin(a) * q]); top = at * 1.25 + [0, h, 0]; rot = (math.sin(a) * 26 * q / .6, 0, -math.cos(a) * 26 * q / .6); u = flat / .55; m = 18; f1, f2 = g.uniform(0, 6, 2)
        def wild(M): V = M[0].copy(); t = np.arctan2(V[:, 2], V[:, 0]); d = np.hypot(V[:, 0], V[:, 2]) / r; o = .07 * np.sin(3 * t + f1) + .05 * np.sin(7 * t + f2) - .10 * np.maximum(0, np.cos(t - f1)) ** 12; V[:, [0, 2]] *= (1 + o * np.clip(d, 0, 1) ** 3)[:, None]; V[:, 1] += r * .09 * np.sin(2 * t + f2) * np.clip(d, 0, 1) ** 2; return V, M[1], M[2]
        prof = [(r * .97, -.03 * r / .2), (r * 1.02, .0), (r * .99, r * .14 * u), (r * .86, r * .34 * u), (r * .62, r * .52 * u), (r * .30, r * .64 * u), (1e-4, r * .67 * u)]; A.append(put(wild(lathe(prof, m)), top, rot)); B.append(put(wild(lathe([(r * .20, -.05 * r / .2), (r * .60, -.028 * r / .2), (r * .97, -.030 * r / .2)], m)), top, rot)); B.append(wire([at, (at + top) / 2 + [0, .02, 0], top], [r * .30, r * .20, r * .22], 7))
        for j in range(int(warts * (r / .25) + .5)): t, e = g.uniform(0, 6.3), g.uniform(.05, .88); y = np.interp(e * r, [p[0] for p in prof[:1:-1]], [p[1] for p in prof[:1:-1]]); C.append(put(tube([(0, -.012 * r / .2, 0), (0, .012 * r / .2, 0), (0, .020 * r / .2, 0)], [r * g.uniform(.06, .13), r * .065, r * .01], 5), top + turn(rot) @ np.array([math.cos(t) * e * r, y, math.sin(t) * e * r]), (rot[0] + math.sin(t) * 50 * e, g.uniform(0, 90), rot[2] - math.cos(t) * 50 * e)))
    return [many(A), many(B), many(C)]
def owlface(n=64, **k):
    """A barn owl's face: a heart-shaped dish, two black eyes, a beak. [dish, dark rim, eyes, beak]"""
    a = np.arange(n + 1) / n * TAU; R = .46 * (1 - .26 * np.exp(-((np.degrees(a) - 90) / 17) ** 2)) * (1 + .04 * np.cos(2 * a)) * np.where(np.sin(a) < 0, 1 + .12 * np.abs(np.sin(a)) ** 6, 1); q = 9; T = np.linspace(0, 1, q); X, Y = np.outer(T, np.cos(a) * R), np.outer(T, np.sin(a) * R); rib = .006 * np.cos(np.arange(n + 1) * math.pi)[None] * np.sin(np.pi * T)[:, None]
    Z = .075 * T[:, None] ** 2 + rib + .085 * np.exp(-(X / .045) ** 2) * (1 - T[:, None] ** 3) - .030 * np.exp(-(((np.abs(X) - .17) / .10) ** 2 + ((Y - .05) / .10) ** 2)); V = np.concatenate([np.stack([X, Y, Z], -1).reshape(-1, 3), np.column_stack([X[-1] * 1.03, Y[-1] * 1.03, 0 * a + .055]), np.column_stack([X[-1] * .97, Y[-1] * .97, 0 * a - .05])]); q += 2; U = np.column_stack([np.tile(a / TAU, q), np.repeat(np.linspace(0, 1, q), n + 1)]); F = np.array([t for i in range(q - 1) for j in range(n) for A in [i * (n + 1) + j] for t in ((A, A + n + 1, A + n + 2), (A, A + n + 2, A + 1))])
    return [(V, U, F), many([(lambda m: (m[0] @ turn((-24, 0, 0)).T @ turn((0, 0, math.degrees(b) - 90 + 4 * math.sin(i * 9))).T + [math.cos(b) * r * .97, math.sin(b) * r * .97, .02 - .015 * (i % 2)], m[1], m[2]))(put(feather(1, .42, -.1, i), size=.135 + .03 * math.sin(i * 5))) for i in range(38) for b in [TAU * i / 38] for r in [np.interp(b, a, R)]]), many([put(ball(.088, squash=.75), (s * .165, .05, .012), (90, 0, 0)) for s in (1, -1)]), tube([(0, .02, .085), (0, -.06, .125), (0, -.13, .115), (0, -.19, .075)], [.026, .040, .028, .003], 8, flat=.8)]
def ruffle(n=26, r=.34, l=.2, w=.13, a0=0, a1=360, lean=18, rows=2, bend=.25, **k):
    """Feathers standing round a middle, like the face of an owl. [feathers]"""
    return many([put(feather(1, w, bend, i + 50 * j), (math.cos(a) * r, math.sin(a) * r, -.03 * j), (0, 0, 0), 1) if 0 else (lambda m: (m[0] @ turn((lean + 10 * j, 0, 0)).T @ turn((0, 0, math.degrees(a) - 90)).T + [math.cos(a) * r, math.sin(a) * r, -.03 * j], m[1], m[2]))(put(feather(1, w, bend, i + 50 * j), size=l * (1 + .35 * j))) for j in range(rows) for i in range(n) for a in [math.radians(a0 + (a1 - a0) * (i + .5 * (j % 2)) / (n if a1 - a0 >= 360 else n - 1))]])


# ------------------------------------------------------------------------------------------------ wizard
def pages(n=9, spread_=110, seed=2, w=.50, **k):
    """Leaves of a burnt book, curled, still glowing along the edge. [paper, edge]"""
    g = np.random.default_rng(seed); A, B = [], []
    for i in range(n):
        h, c, ph = g.uniform(.72, 1), g.uniform(.10, .30) * (1 if i % 2 else -1), g.uniform(0, 6); top = lambda u, h=h, ph=ph: h * (.80 + .10 * math.sin(u * 7 + ph) + .08 * math.sin(u * 17 + ph * 2)); f = lambda u, v, top=top, c=c: ((u - .5) * w * (1 - .15 * v), v * top(u), c * (v * v * .5 + (u - .5) ** 2 * .7)); rot = (g.uniform(-14, 14), g.uniform(-25, 25), spread_ / 2 - spread_ * i / (n - 1)); at = (0, 0, g.uniform(-.06, .06)); A.append(put(sheet(f, 7, 6, .008), at, rot)); B.append(put(wire([f(u, 1.) for u in np.linspace(0, 1, 9)], .011, 5), at, rot))
    return [many(A), many(B)]
def coilrod(turns=6, r=.085, **k):
    """A lightning rod: glazed insulators at the foot, a coil round it, a ball at the tip. [copper, glaze]"""
    t = np.linspace(0, turns * TAU, turns * 10); c = wire(np.column_stack([np.cos(t) * r * (1.25 - .5 * t / t[-1]), .30 + .34 * t / t[-1], np.sin(t) * r * (1.25 - .5 * t / t[-1])]), .016, 5)
    return [many([rod((0, -.02, 0), (0, .97, 0), .020, .010, 7), c, ball(.055, (0, .72, 0), 10, 6), ball(.034, (0, .975, 0), 8, 6), rod((0, .97, 0), (0, 1.1, 0), .010, .002, 5)]), many([put(lathe([(.05, 0), (.125, .010), (.130, .030), (.075, .062), (.05, .070)], 14), (0, .02 + .07 * i, 0), size=[1 - .10 * i, 1, 1 - .10 * i]) for i in range(4)])]
def lantern(n=6, **k):
    """A lamp room: posts, a gallery, a roof with a ball, and the light in it. [brass, light]"""
    a = np.arange(n) / n * TAU; B = [lathe([(.10, 0), (.20, .02), (.27, .07), (.28, .12), (.22, .14)], n * 2), lathe([(.24, .70), (.33, .71), (.33, .74), (.24, .82), (.12, .92), (.05, .96), (1e-4, .965)], n * 2), ball(.055, (0, .99, 0), 8, 6), rod((0, 1.0, 0), (0, 1.14, 0), .018, .004, 6), ring(.30, .012, 24, 5, (0, .20, 0), (90, 0, 0)), ring(.245, .014, 24, 5, (0, .43, 0), (90, 0, 0))]
    return [many(B + [rod((math.cos(q) * .24, .12, math.sin(q) * .24), (math.cos(q) * .24, .72, math.sin(q) * .24), .020, n=5) for q in a] + [rod((math.cos(q) * .30, .12, math.sin(q) * .30), (math.cos(q) * .30, .21, math.sin(q) * .30), .009, n=4) for q in a]), lathe([(1e-4, .14), (.13, .16), (.185, .26), (.185, .60), (.12, .69), (1e-4, .70)], 12)]


# ------------------------------------------------------------------------------------------------ necromancer
def spark(n=5, seed=3, **k):
    """Lightning, caught in the act. [light]"""
    g = np.random.default_rng(seed); L = []
    for i in range(n):
        d = np.array([math.cos(i * 2.4) * .8, g.uniform(-.2, 1), math.sin(i * 2.4) * .5]); d /= np.linalg.norm(d); P = [d * .02]; q = 6
        for j in range(1, q): P.append(d * .5 * j / (q - 1) * g.uniform(.8, 1.05) + g.normal(0, .045, 3) * (j < q - 1))
        L.append(tube(P, [.016, .015, .013, .011, .008, .001], 4))
    return many(L)
def whalebone(l=1., **k):
    """One half of a whale's jaw, set up as they set them over a gate: it rises from the shoulder and leans in to meet its fellow. [bone]"""
    t = np.linspace(0, 1, 15); P = np.column_stack([.20 * np.sin(np.minimum(t * 1.9, math.pi)) - .33 * t ** 1.7, t * l * (1 - .10 * t ** 3), -.05 * np.sin(t * 3)]); R = np.interp(t, [0, .05, .14, .30, .6, .92, 1], [.055, .100, .082, .064, .062, .040, .010]); return tube(P, R, 9, flat=.55, ridge=.06)
def collar(rows=4, n=26, **k):
    """A broad collar of beads lying on the breast. [beads, second beads, edge]"""
    A, B = [], []; L = [ring(.21, .014, 34, 5, rot=(90, 0, 0)), ring(.50, .016, 34, 5, (0, -.255, 0), rot=(90, 0, 0))]
    for j in range(rows):
        r0, r1 = .225 + .27 * j / rows, .225 + .27 * (j + 1) / rows - .006; m = int(n * (1 + .28 * j))
        for i in range(m): a = TAU * (i + .5 * (j % 2)) / m; q = lambda r: np.array([math.cos(a) * r, -.26 * ((r - .2) / .3) ** 1.3, math.sin(a) * r]); w = math.pi * (r0 + r1) / 2 / m * .92; (A if j % 2 else B).append(tube([q(r0), (q(r0) + q(r1)) / 2 + [0, .010, 0], q(r1)], [w * .7, w, w * .8], 5, flat=.6))
    return [many(A), many(B), many(L)]
def key(teeth=3, **k):
    """An old key, its bow at the foot. [bone]"""
    B = [ring(.085, .020, 14, 6, (math.cos(a) * .095, .13 + math.sin(a) * .095, 0)) for a in (math.radians(q) for q in (90, 210, 330))]; T = [(0, .74), (.17, .74), (.17, .80), (.11, .80), (.11, .84), (.19, .84), (.19, .95), (.13, .95), (.13, .91), (.07, .91), (.07, .97), (0, .97)]
    return many(B + [rod((0, .20, 0), (0, 1, 0), .028, .024, 8), ball(.044, (0, .28, 0), 8, 5), ball(.036, (0, .36, 0), 8, 5), board(T, .034, .006)])
def keyfan(n=5, spread_=120, seed=3, **k): g = np.random.default_rng(seed); return many([put(key(), (0, 0, .03 * (i % 2)), (g.uniform(-8, 8), g.uniform(-40, 40), spread_ / 2 - spread_ * i / (n - 1)), g.uniform(.78, 1)) for i in range(n)])
def jar(ears=1, **k):
    """A jar for what is taken out of the dead, its lid a beast's head. [clay, lid]"""
    lid = [lathe([(.17, .60), (.20, .63), (.19, .70), (.165, .80), (.12, .88), (.05, .92), (1e-4, .925)], 14), put(lathe([(.075, 0), (.066, .10), (.045, .16), (1e-4, .175)], 9), (0, .74, .12), (80, 0, 0))] + [put(slab([(-.05, 0), (.05, 0), (0, .20)], .04, .3), (s * .09, .86, -.02), (-6, 0, -s * 12)) for s in (1, -1) if ears]
    return [lathe([(.13, 0), (.15, .02), (.20, .20), (.245, .42), (.23, .53), (.17, .59), (.17, .61)], 16), many(lid)]


# ------------------------------------------------------------------------------------------------ barbarian
def links(n=7, sag=.3, r=.055, **k):
    """Heavy chain hanging between two points. [iron]"""
    t = np.linspace(0, 1, 60); P = np.column_stack([t - .5, -sag * 4 * t * (1 - t), 0 * t]); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; w = d[-1] / n; a = np.linspace(0, TAU, 11); L = []
    for i in range(n): s = (i + .5) * w; c = [np.interp(s, d, P[:, j]) for j in range(2)]; e = [np.interp(min(s + .01, d[-1]), d, P[:, j]) - np.interp(max(s - .01, 0), d, P[:, j]) for j in range(2)]; L.append(put(tube(np.column_stack([np.cos(a) * (w * .62), np.sin(a) * w * .36, 0 * a]), r * .52, 5), (*c, 0), (0 if i % 2 else 78, 0, 0), 1)); L[-1] = (L[-1][0] - [*c, 0]) @ turn((0, 0, math.degrees(math.atan2(e[1], e[0])))).T + [*c, 0], *L[-1][1:]
    return many(L)
def shackle(**k): return many([lathe([(.36, -.13), (.42, -.14), (.44, -.10), (.44, .10), (.42, .14), (.36, .13), (.36, -.13)], 16), box(.16, .22, .12, (0, 0, .45)), ring(.12, .035, 10, 5, (0, -.02, .58), (0, 90, 0))] + [stud(.050, (math.cos(a) * .435, 0, math.sin(a) * .435), (math.cos(a), 0, math.sin(a))) for a in np.arange(6) * TAU / 6 + .5])


# ------------------------------------------------------------------------------------------------ dragoon
def kite(w=.62, tail=1, seed=4, **k):
    """A paper kite, its nose up, two tails with knots. [paper, second paper, spars and string]"""
    g = lambda x, y: .16 * (abs(x) / w * 2) ** 1.6 * .5; top, mid, low = (0, 1.), .62, (0, 0.); half = lambda s, y0, y1: sheet(lambda u, v: (lambda x, y: (s * x, y, g(x, y)))((w * v) * u if y1 > y0 else (w * v) * u, y1 + (mid - y1) * v), 4, 5, .008)
    P = lambda s, up: sheet(lambda u, v: (lambda x, y: (s * x, y, -g(x, y)))(w * v * u, (1. if up else 0.) + (mid - (1. if up else 0.)) * v), 4, 5, .008); A = [P(1, 1), P(-1, 0)]; B = [P(-1, 1), P(1, 0)]; r = np.random.default_rng(seed); L = [wire([(0, y, .012) for y in np.linspace(-.02, 1.03, 6)], .012, 5), wire([(x, mid, -g(x, 0) + .012) for x in np.linspace(-w * 1.02, w * 1.02, 11)], .011, 5)]
    for s in ((-1, 1) if tail else ()):
        T = np.array([(s * .05 * i + .05 * math.sin(i * 1.7 + s), -.10 * i, -.04 * i + .03 * math.cos(i * 1.3)) for i in range(8)]); L.append(wire(T, .006, 4)); (A if s > 0 else B).extend(put(slab([(-.075, -.035), (0, -.012), (.075, -.035), (.075, .035), (0, .012), (-.075, .035)], .016, .3), T[i], (r.uniform(-30, 30), r.uniform(-40, 40), r.uniform(-25, 25))) for i in (2, 4, 6))
    return [many(A), many(B), many(L)]
def comet(n=11, seed=5, **k):
    """What a falling star drags behind it: splinters drawn out along one line. [metal, glow]"""
    r = np.random.default_rng(seed); A, B = [], []
    for i in range(n): a = i * 2.4; q = .16 * (i / n) ** .6; h = r.uniform(.5, 1) * (1.05 - .55 * i / n); at = (math.cos(a) * q, -.03, math.sin(a) * q); rot = (math.sin(a) * 20 * q / .16, r.uniform(0, 90), -math.cos(a) * 20 * q / .16); A.append(put(tube([(0, 0, 0), (0, h * .15, 0), (0, h * .55, .01), (0, h, .03)], [.055, .060, .036, .002], 5), at, rot)); B.append(put(tube([(0, 0, 0), (0, h * .22, .004), (0, h * .52, -.004), (0, h * .80, .02)], [.020, .017, .009, .001], 5), np.array(at) * 1.30, rot))
    return [many(A), many(B)]
def spire(n=8, bands=5, **k):
    """A steeple: roof plates laid one over the other, a ball, a needle. [copper, gold]"""
    p = [(.24, 0), (.26, .015)]
    for i in range(bands): y0, y1 = .02 + .70 * i / bands, .02 + .70 * (i + 1) / bands; r0, r1 = .25 * (1 - i / bands) ** 1.15 + .022, .25 * (1 - (i + 1) / bands) ** 1.15 + .022; p += [(r0, y0), (r1 + .016, y1), (r1, y1 + .003)]
    return [many([lathe(p, n)]), many([ball(.045, (0, .77, 0), 9, 6), rod((0, .72, 0), (0, 1, 0), .012, .003, 5), ball(.020, (0, .86, 0), 7, 5)])]
COCK = [(.02, .02), (.10, .00), (.16, .06), (.30, .10), (.40, .20), (.42, .32), (.52, .36), (.50, .44), (.54, .52), (.46, .50), (.48, .60), (.38, .54), (.34, .44), (.24, .34), (.12, .34), (.02, .42), (-.03, .54), (-.06, .66), (-.05, .73), (-.10, .72), (-.12, .78), (-.16, .71), (-.21, .74), (-.21, .67), (-.27, .66), (-.35, .60), (-.26, .60), (-.27, .53), (-.22, .52), (-.24, .38), (-.20, .22), (-.10, .10)]
def vane(**k):
    """A weathercock on its arrow. [gold]"""
    return many([put(board(COCK, .045, .012), (0, .30, 0), size=.9), rod((0, -.05, 0), (0, .36, 0), .022, .016, 6), ball(.045, (0, .12, 0), 9, 6), rod((-.44, .22, 0), (.40, .22, 0), .013, n=5), put(slab([(-.08, -.06), (.08, 0), (-.08, .06)], .03, .3), (-.48, .22, 0), (0, 180, 0)), put(slab([(-.09, -.07), (.05, -.07), (.09, 0), (.05, .07), (-.09, .07), (-.05, 0)], .03, .3), (.42, .22, 0))])


# ------------------------------------------------------------------------------------------------ totem master
def drum(r=.5, d=.42, pegs=12, **k):
    """One drum on its side, skin to the front. [shell, skins, pegs]"""
    a = np.arange(12) / 12 * TAU; return [put(lathe([(r * .92, -d / 2), (r * 1.10, -d * .2), (r * 1.10, d * .2), (r * .92, d / 2)], 20), rot=(90, 0, 0)), many([put(lathe([(r * .95, -.05), (r * .97, 0), (r * .88, .025), (1e-4, .035)] if s > 0 else [(1e-4, -.035), (r * .88, -.025), (r * .97, 0), (r * .95, .05)], 20), (0, 0, s * d / 2), (90, 0, 0)) for s in (1, -1)]), many([stud(.045 * r / .5, (math.cos(q) * r * .97, math.sin(q) * r * .97, d * .38), (math.cos(q), math.sin(q), .3)) for q in a[::1 if pegs > 6 else 2]])]
def drumring(n=7, a0=-35, a1=215, r=.42, size=.27, **k):
    """The thunder's ring of drums. [shell, skins, ring and pegs]"""
    A, B, C = [], [], [ring(r, .022, 40, 7, a0=a0 - 8, a1=a1 + 8)]
    for i in range(n): a = math.radians(a0 + (a1 - a0) * i / (n - 1)); x, y, z = drum(.5, .55, 6); at = (math.cos(a) * r, math.sin(a) * r, 0); A.append(put(x, at, size=size)); B.append(put(y, at, size=size)); C.append(put(z, at, size=size))
    return [many(A), many(B), many(C)]
def skep(n=7, **k):
    """A beehive of straw rope, honey at its door. [straw, honey]"""
    p = [(.05, 0)]
    for i in range(n): y0, y1 = .92 * i / n, .92 * (i + 1) / n; f = lambda y: .36 * (1 - max(0, (y - .22) / .74) ** 2.3) ** .5 * (1 - .16 * max(0, .22 - y) / .22); q0, q1 = f(y0), f(y1); w = .92 / n; p += [(q0 * .96, y0 + w * .06), (q0 * .5 + q1 * .5 + .030, y0 + w * .36), (q0 * .5 + q1 * .5 + .030, y0 + w * .64), (q1 * .96 + .004, y0 + w * .94)]
    r = np.random.default_rng(3); drip = [put(tube([(0, .02, 0), (0, 0, .01), (0, -h * .6, .02), (0, -h, .018), (0, -h - .035, .012)], [.008, .034, .020, .028, .002], 7), (x, .20, .355), size=1) for x, h in ((-.07, .10), (-.02, .19), (.05, .13), (.09, .06))]
    return [many([lathe(p + [(1e-4, .955)], 15), ring(.045, .016, 12, 5, (0, .97, 0))]), many([put(ball(.095, squash=.85), (0, .25, .30))] + drip)]
def comb(n=7, seed=2, **k):
    """A piece of honeycomb. [wax, honey]"""
    P = [(0, 0), (1, 0), (-1, 0), (.5, .87), (-.5, .87), (.5, -.87), (-.5, -.87), (1.5, .87), (-1.5, -.87), (0, 1.74), (1, 1.74), (0, -1.74)][:n]; A, B = [], []
    for i, (x, y) in enumerate(P): d = .12 + .045 * math.sin(i * 2.2); at = (x * .245, y * .245, 0); A.append(put(lathe([(.135, -.03), (.142, d), (.115, d), (.105, .05)], 6), at, (90, 30, 0))); B.append(put(lathe([(.112, 0), (.110, d * .72), (.05, d * .80), (1e-4, d * .82)], 6), at, (90, 30, 0)))
    return [many(A), many(B)]
def menhir(seed=1, w=.34, d=.22, runes=5, **k):
    """A standing stone, cut signs in its face. [stone, signs]"""
    r = np.random.default_rng(seed); n = 9; base = 1 + r.normal(0, .07, n); L = []; ys = [-.17, -.155, -.09, .02, .30, .58, .82, .95, 1.]; sc = [1e-3, .46, .80, 1., 1.02, .92, .76, .50, 1e-3]; lean = r.uniform(-.05, .05)
    a = np.arange(n + 1) / n * TAU; V = np.stack([np.column_stack([np.sign(np.cos(a)) * np.abs(np.cos(a)) ** .7 * w / 2 * q * np.r_[base, base[0]] * (1 + .05 * np.r_[(z := r.normal(0, 1, n)), z[0]]) + lean * y + (.04 * y if q < .8 else 0), np.full(n + 1, y - (.05 * np.cos(a + seed) if .5 < y < .99 else 0)), -np.sin(a) * d / 2 * q]) for y, q in zip(ys, sc)]); m = lathe(np.column_stack([sc, ys]), n); m = (V.reshape(-1, 3), m[1], m[2])
    S = [[(0, 0, 0, 1), (0, 1, .6, .6)], [(0, 0, .5, 1), (.5, 1, 1, 0)], [(0, 0, 0, 1), (0, .5, .8, 1), (0, .5, .8, 0)], [(.5, 0, .5, 1), (0, .7, 1, .3)], [(0, 1, .5, 0), (.5, 0, 1, 1), (.2, .55, .8, .55)]]; G = []
    for i in range(runes):
        y = .22 + .115 * i
        for x0, y0, x1, y1 in S[(i + seed) % 5]: p = lambda x, q: (lean * y + (x - .5) * .11, y + q * .085, d / 2 * .985); G.append(rod(p(x0, y0), p(x1, y1), .0085, n=5))
    return [m, many(G)] if runes else m


# ------------------------------------------------------------------------------------------------ death knight
def flag(w=.62, h=1.0, seed=2, pole=1.55, **k):
    """A torn banner hanging from a crossed staff. [cloth, staff, point, sign]"""
    r = np.random.default_rng(seed); e = r.uniform(.62, 1.02, 9); W = lambda x, y: .045 * math.sin(x * 7 + y * 3) * (.3 + y) + .05 * y * y; f = lambda u, v: ((u - .5) * w * (1 - .06 * v), pole - .20 - v * h * np.interp(u, np.linspace(0, 1, 9), e), W(u, v) - .015); y0 = pole - .185
    return [sheet(f, 8, 10, .008), many([rod((0, 0, -.03), (0, pole, -.03), .020, .016, 7), rod((-w * .56, y0, -.012), (w * .56, y0, -.012), .014, n=6), ball(.026, (w * .57, y0, -.012), 7, 5), ball(.026, (-w * .57, y0, -.012), 7, 5)] + [ring(.022, .006, 9, 4, ((i / 4 - .5) * w * .9, y0 - .004, -.012), (0, 90, 0)) for i in range(5)]), many([put(slab([(-.02, 0), (.02, 0), (.055, .09), (0, .24), (-.055, .09)], .03, .4), (0, pole - .01, -.03)), ball(.030, (0, pole, -.03), 8, 5)]), many([sheet(lambda a, b, o=o, c=c, z=z: np.array(f(.5 + (a - b) * c, .36 + o + (a + b - 1) * c * .62)) + [0, 0, z], 6, 6, .004) for o, c in ((0, .27), (.33, .10)) for z in (.017, -.019)])]
def cage(bars=9, hoops=3, r0=.5, h=.85, dome=.35, gap=0, bar=.024, **k):
    """Iron hoops and bars, as they bolt over graves; gap: degrees left open at the front. [iron]"""
    a0, a1 = 90 + gap / 2, 450 - gap / 2; A = np.radians(np.linspace(a0, a1, bars + (1 if gap else 0) if not gap else bars)); A = A if gap else A[:-1]; prof = lambda t: (r0 * (1 if t < 1 - dome or dome < .01 else max(.06, 1 - ((t - 1 + dome) / dome) ** 2.2)), h * t); L = [wire([(math.cos(q) * prof(t)[0], prof(t)[1], math.sin(q) * prof(t)[0]) for t in (np.linspace(0, 1, 9) if dome > .01 else (0, 1))], bar, 5) for q in A]
    for i in range(hoops): t = (i + .15) / hoops * (1 - dome * .75); R, y = prof(t); L.append(tube(np.column_stack([np.cos(np.radians(np.linspace(a0, a1, 25))) * R, np.full(25, y), np.sin(np.radians(np.linspace(a0, a1, 25))) * R]), bar * 1.2, 5)); L += [stud(bar * 1.9, (math.cos(q) * R, y, math.sin(q) * R), (math.cos(q), 0, math.sin(q))) for q in A]
    return many(L)
def boss(rings=3, studs=8, **k):
    """A shield of the old bronze kind: rings beaten round a boss. [bronze]"""
    p = [(1e-4, -.02), (.46, -.02), (.50, 0), (.49, .025)]
    for i in range(rings): r = .46 - .11 * i; p += [(r, .012 + .02 * i), (r - .028, .040 + .02 * i), (r - .056, .012 + .02 * i)]
    q = p[-1][0]; return many([put(lathe(p + [(q * .8, .055), (q * .74, .10), (q * .45, .145), (1e-4, .16)], 30), rot=(90, 0, 0))] + [stud(.030, (math.cos(a) * .405, math.sin(a) * .405, .030)) for a in np.arange(studs) * TAU / studs])


# ------------------------------------------------------------------------------------------------ arcane sorcerer
def moons(n=9, r=.5, a0=-10, a1=190, size=.105, **k):
    """The moon through its month, along an arc. [moons, arc]"""
    A, B = [], [ring(r, .010, 48, 6, a0=a0 - 4, a1=a1 + 4)]
    for i in range(n):
        a = math.radians(a0 + (a1 - a0) * i / (n - 1)); f = max(.14, 1 - abs(i / (n - 1) * 2 - 1)); s = size * (.72 + .42 * f); t = np.linspace(-math.pi / 2, math.pi / 2, 13); lim = np.column_stack([np.cos(t), np.sin(t)]); inn = np.column_stack([-np.cos(t) * (2 * f - 1), np.sin(t)]); side = 1 if i <= (n - 1) / 2 else -1
        o = np.concatenate([lim, inn[::-1][1:-1]]) * s * [side, 1]; at = (math.cos(a) * r, math.sin(a) * r, 0); A.append(put(board(o, .030, .008) if f < .97 else put(lathe([(1e-4, -.030), (s * .92, -.020), (s * 1.02, 0), (s * .92, .022), (1e-4, .034)], 22), rot=(90, 0, 0)), at)); B.append(ring(s * 1.10, .007, 14, 4, at))
    return [many(A), many(B)]
def dial(hour=11, minute=0, **k):
    """A clock's face. [rim and marks, face, hands]"""
    M = [put(slab([(-.018, 0), (.018, 0), (.012, .10), (-.012, .10)] if i % 3 else [(-.030, -.01), (.030, -.01), (.020, .12), (-.020, .12)], .03, .3), (math.sin(a) * .335, math.cos(a) * .335, .026), (0, 0, -math.degrees(a))) for i in range(12) for a in [i / 12 * TAU]]; H = lambda deg, l, w: put(slab([(-w, -.08), (w, -.08), (w * .7, l * .55), (w * 2.2, l * .70), (0, l), (-w * 2.2, l * .70), (-w * .7, l * .55)], .022, .3), (0, 0, .048), (0, 0, -deg))
    return [many([put(lathe([(.44, -.03), (.50, -.02), (.51, .015), (.485, .045), (.455, .045), (.445, .02)], 36), rot=(90, 0, 0)), ring(.30, .009, 30, 4, (0, 0, .030))] + M), put(lathe([(1e-4, -.030), (.45, -.028), (.45, .012), (1e-4, .022)], 36), rot=(90, 0, 0)), many([H(hour * 30 + minute / 2, .24, .017), H(minute * 6, .38, .012), ball(.030, (0, 0, .052), 8, 5)])]
def gear(teeth=12, spokes=5, d=.10, **k):
    """A wheel out of a clock. [brass]"""
    o = [(math.cos(a) * r, math.sin(a) * r) for i in range(teeth) for a, r in [((i + q) / teeth * TAU, .5 if .2 < q < .7 else .425) for q in (.02, .22, .55, .68)]]; n = len(o); c = [(math.cos(i / n * TAU) * .335, math.sin(i / n * TAU) * .335) for i in range(n)]; V, U, F = [], [], []; O, C = np.array(o), np.array(c); z = d / 2
    V = np.concatenate([np.column_stack([O, np.full(n, z)]), np.column_stack([C, np.full(n, z)]), np.column_stack([O, np.full(n, -z)]), np.column_stack([C, np.full(n, -z)])]); i = np.arange(n); j = (i + 1) % n; q = lambda a, b: np.concatenate([np.column_stack([i + a, j + a, j + b]), np.column_stack([i + a, j + b, i + b])]); F = np.concatenate([q(0, n), q(2 * n, 0), q(3 * n, 2 * n), q(n, 3 * n)]); m = (V, V[:, :2] + .5, F)
    return many([m, put(lathe([(.05, -.07), (.10, -.06), (.10, .06), (.05, .07)], 12), rot=(90, 0, 0))] + [put(slab([(-.035, .07), (.035, .07), (.022, .36), (-.022, .36)], d * .7, .2), rot=(0, 0, i * 360 / spokes)) for i in range(spokes)])
def scope(**k):
    """A brass telescope, drawn out. [brass, leather, glass]"""
    return [many([lathe([(.02, 0), (.055, .005), (.060, .03), (.048, .06), (.048, .20), (.056, .205), (.060, .22), (.056, .235)], 14), lathe([(.062, .40), (.076, .405), (.080, .43), (.074, .455)], 16), lathe([(.076, .72), (.092, .725), (.096, .75), (.094, .97), (.104, .975), (.108, 1.0), (.088, 1.0), (.086, .96)], 18)]), many([lathe([(.060, .235), (.060, .40)], 14), lathe([(.074, .455), (.076, .72)], 16)]), lathe([(.088, .955), (.05, .975), (1e-4, .982)], 16)]


# ------------------------------------------------------------------------------------------------ carrion witch
def mino(tiers=3, seed=3, gap=70, r=.23, y=.46, flare=.17, grow=.10, **k):
    """A rain cape of straw, in courses, open in front (+Z): from the neck at y .5 down to -.5. [straw, cord]"""
    g = np.random.default_rng(seed); L = []
    for t in range(tiers):
        y0, r0 = y - .24 * t, r + grow * t; n = int(12 + 50 * r) + 5 * t
        for i in range(n):
            a = math.radians(90 + gap / 2 + (360 - gap) * (i + .5 * (t % 2)) / (n - 1 + .5 * (t % 2))) + g.uniform(-.03, .03); h = g.uniform(.38, .50); w = (r0 + flare * .55) * TAU / n * 1.45; d = np.array([math.cos(a) * 1.18, 0, math.sin(a) * .92]); q = np.array([-math.sin(a), 0, math.cos(a)]) * (1 if i % 2 else 1)
            f = lambda u, v, d=d, q=q, h=h, w=w, i=i: d * (r0 + flare * v ** .8 + .012 * (i % 2) + .010 * t) + q * (u - .5) * w * (1.0 - .62 * v ** 3) + np.array([0, y0 - h * v, 0]) - d * .05 * (2 * u - 1) ** 2 * .3
            L.append(sheet(f, 2, 4, .007))
    a = np.radians(np.linspace(90 + gap / 2, 450 - gap / 2, 25)); return [many(L), tube(np.column_stack([np.cos(a) * r * 1.07, 0 * a + y + .015, np.sin(a) * r * .87]), .020, 6)]
def tuft(n=19, spread_=46, seed=6, l=1, **k):
    """A handful of straw. [straw]"""
    r = np.random.default_rng(seed); L = []
    for i in range(n): a, q = i * 2.4, spread_ * (i / n) ** .6; h = r.uniform(.6, 1.05) * l; b = r.uniform(.05, .30); L.append(put(tube([(0, 0, 0), (0, h * .4, b * .10), (0, h * .75, b * .45), (0, h, b)], [.022, .020, .015, .003], 4), (0, 0, 0), (0, 0, 0))); m = L[-1]; L[-1] = (m[0] @ turn((q, 0, 0)).T @ turn((0, math.degrees(a), 0)).T, m[1], m[2])
    return many(L)
def crow(open_=0, **k):
    """A crow, sitting; +Z is the way it looks. [feathers, beak and legs]"""
    P = np.array([(0, .36, -.50), (0, .40, -.30), (0, .44, -.12), (0, .52, .06), (0, .62, .16), (0, .74, .20), (0, .84, .23), (0, .88, .27), (0, .86, .34)]); A = [tube(P, [.012, .060, .125, .150, .125, .085, .092, .078, .020], 9)]; F = lambda l, w: slab([(-.030, 0), (.030, 0), (w, l * .55), (.012, l), (-w, l * .60)], .022, .4)
    for s in (1, -1): A += [put(F(.52 - .07 * i, .062), (s * (.115 + .012 * i), .56 - .045 * i, .06 - .05 * i), (-112 + 7 * i, 0, 0), 1) for i in range(4)] if not open_ else [put(F(.62 - .06 * i, .070), (s * .08, .56, .05 - .05 * i), (-20, 0, -s * (62 + 13 * i))) for i in range(5)]
    A += [put(F(.40, .055), (x, .42, -.26), (-100, x * 190, 0)) for x in (-.05, 0, .05)]; return [many(A), many([tube([(0, .87, .32), (0, .86, .42), (0, .82, .52)], [.042, .032, .002], 6, flat=1.3)] + [rod((s * .06, .42, .05), (s * .07, 0, .08), .016, .012, 5) for s in (1, -1)] + [rod((s * .07, .01, .02), (s * .07, .01, .20), .014, .006, 5) for s in (1, -1)])]
def yoke(l=1.0, seed=2, **k):
    """A rough pole lashed across. [wood, rope]"""
    x = np.linspace(-.5, .5, 9) * l; r = np.random.default_rng(seed); P = np.column_stack([x, r.normal(0, .008, 9) + .02 * np.abs(x), r.normal(0, .008, 9)]); return [wire(P, .032 * r.uniform(.86, 1.12, 9), 7), many([ring(.040, .012, 12, 5, (q + o, .01, 0), (0, 90, 12 * (i % 2) - 6)) for q in (-.13, .13) for i, o in enumerate((-.03, -.01, .01, .03))])]
def spinner(legs=4, l=1, **k):
    """Four long legs of one side, folded up and over like a spider's. [shell]"""
    L = []
    for i in range(legs):
        q = i / max(1, legs - 1); a = math.radians(74 - 78 * q); k1, k2 = .46 - .08 * q, .60 - .06 * q; e = np.array([math.cos(a), math.sin(a), 0]) * k1; b = a - math.radians(64 - 8 * q); f = e + np.array([math.cos(b), math.sin(b), 0]) * k2 * .55; c = b - math.radians(34); g_ = f + np.array([math.cos(c), math.sin(c), .02]) * k2 * .55; o = np.array([0, .05 - .05 * i, -.025 * i]); P = np.array([(0, 0, 0), e * .5 + [0, .02, 0], e, (e + f) / 2, f, (f + g_) / 2, g_]) * l + o; L.append(wire(P, [.026, .034, .024, .026, .017, .014, .002], 7, flat=.8)); L += [ball(.035, P[2], 7, 5), ball(.024, P[4], 6, 4)]
    return many(L)
def beak(l=1, **k):
    """The bird's mask of those who walked among the sick: +Z is the front. [leather, glass, rims]"""
    t = np.linspace(0, 1, 11); P = np.column_stack([0 * t, .03 - .26 * t ** 1.8, .02 + .78 * t]); return [many([wire(P, .185 * (1 - t) ** .62 + .010, 12, flat=1.25), ring(.175, .016, 18, 5, (0, .02, .10), (12, 0, 0))]), many([put(lathe([(.075, 0), (.05, .025), (1e-4, .035)], 14), (s * .155, .145, .055), (72, 0, -s * 26)) for s in (1, -1)]), many([ring(.080, .017, 18, 6, (s * .160, .148, .058), (-18, s * 24, 0)) for s in (1, -1)])]
def brim(r=.5, crown_=.22, h=.20, droop=.10, seed=3, **k):
    """A wide hat. [felt, band]"""
    n = 28; m = lathe([(crown_, .01), (r * .75, -droop * .45), (r, -droop), (r * 1.005, -droop + .012), (r * .75, -droop * .45 + .022), (crown_ * 1.04, .035), (crown_ * .98, h * .75), (crown_ * .82, h), (crown_ * .4, h * .93), (1e-4, h * .88)], n); V = m[0].copy(); a = np.arctan2(V[:, 2], V[:, 0]); q = np.clip((np.hypot(V[:, 0], V[:, 2]) - crown_ * 1.1) / (r - crown_ * 1.1), 0, 1); V[:, 1] += q ** 2 * (.05 * np.cos(a * 2 + seed) + .025 * np.cos(a * 3 + seed * 2)); return [(V, m[1], m[2]), lathe([(crown_ * 1.05, .035), (crown_ * 1.075, .045), (crown_ * 1.05, h * .34), (crown_ * 1.0, h * .36)], n)]
def tophat(r=.30, h=.62, dent=1, **k):
    """An undertaker's hat. [silk, band]"""
    m = lathe([(r * .98, .0), (r * 1.55, .02), (r * 1.62, .045), (r * 1.58, .065), (r * 1.05, .040), (r * .98, .06), (r * .94, h * .5), (r * 1.10, h * .97), (r * 1.08, h), (r * .3, h * .985), (1e-4, h * .98)], 28); V = m[0].copy(); V[:, 1] += np.where(np.hypot(V[:, 0], V[:, 2]) > r * 1.2, .16 * V[:, 0] ** 2 / r, 0) * (V[:, 1] < .1); return [(V, m[1], m[2]), lathe([(r * 1.005, .06), (r * 1.02, .07), (r * .985, h * .27), (r * .955, h * .28)], 28)]


# ------------------------------------------------------------------------------------------------ bard
def capbells(n=3, l=.72, cap=1, **k):
    """A fool's cap: soft horns, a bell on each. [cloth, second cloth, bells]"""
    A, B, C = [], [], []
    for i in range(n):
        a = math.radians(90 + 360 / n * i + (0 if n % 2 else 180 / n)); t = np.linspace(0, 1, 14); th = -.15 + 2.75 * t ** .9; out = np.cumsum(np.r_[0, np.sin(th[1:])]) / 13 * l * 1.15; up = np.cumsum(np.r_[0, np.cos(th[1:])]) / 13 * l * 1.05; P = np.column_stack([np.cos(a) * (out + .05), up, np.sin(a) * (out + .05)]); R = .155 * (1 - t) ** .75 * (1 + .05 * np.cos(t * 30)) + .020; (A if i % 2 == 0 else B).append(tube(P, R, 9)); C.append(put(jingle(), P[-1] + [0, -.050, 0], size=.13))
    if cap: A.append(put(lathe([(.315, -.02), (.330, .06), (.305, .17), (.225, .28), (.11, .345), (1e-4, .36)], 22), (0, -.10, 0))); t = np.linspace(0, TAU, 45); B.append(tube(np.column_stack([np.cos(t) * .325, -.10 + .012 * np.sin(t * 7), np.sin(t) * .325]), .050 * (1 + .10 * np.cos(t * 22)), 8))
    return [many(A), many(B or A[:1]), many(C)] if B else [many(A), many(C)]
def jingle(**k): return many([ball(.5, n=9, m=6), ring(.50, .055, 9, 3, rot=(90, 0, 0)), ring(.13, .05, 6, 3, (0, .56, 0)), put(slab([(-.36, -.045), (.36, -.045), (.36, .045), (-.36, .045)], .05, .2), (0, -.28, .42), (38, 0, 0))])
def ruffbells(n=10, r=.5, drop=.30, **k):
    """A jester's collar: points of cloth, a bell on each. [cloth, second cloth, bells]"""
    A, B, C = [], [], []
    for i in range(n): a = math.degrees(TAU * i / n); f = lambda u, v: ((u - .5) * .36 * (1 - v) * r / .5 + 0, -drop * v ** 1.4 * .8, r * .55 + v * r * .62); (A if i % 2 else B).append(put(sheet(f, 4, 6, .02), rot=(0, a, 0))); C.append(put(put(jingle(), size=.085), rot=(0, a, 0), at=turn((0, a, 0)) @ np.array([0, -drop * .8 - .03, r * 1.17])))
    return [many(A), many(B), many(C)]
def face(mood=1, res=44, **k):
    """A stage mask: mood 1 laughs, -1 weeps. [mask, the dark in it]"""
    from skimage import measure; x, y, z = np.meshgrid(np.linspace(-.62, .62, res), np.linspace(-.78, .72, res + 8), np.linspace(-.06, .56, res // 2 + 4), indexing='ij'); g = lambda cx, cy, cz, rx, ry, rz: np.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2) - 1; ax = np.abs(x); U = lambda a, b, q=.12: (lambda h: b * (1 - h) + a * h - q * h * (1 - h))(np.clip(.5 + .5 * (b - a) / q, 0, 1)); w = .50 * (1 - .30 * np.clip(-y - .1, 0, 1)); f = np.maximum((np.sqrt((x / w) ** 2 + (y / .70) ** 2 + (z / .34) ** 2) - 1) * .34, .02 - z)
    f = U(f, g(0, -.02, .34, .075, .21, .12) * .1, .05); f = U(f, (np.sqrt(((ax - .27) / .17) ** 2 + ((y + .10 - .05 * mood) / .11) ** 2 + ((z - .24) / .10) ** 2) - 1) * .1, .05); brow = .27 + mood * .02 + (.10 * (1 - (ax / .24 - 1) ** 2) if mood > 0 else .16 * (1 - ax / .30)); f = U(f, (np.sqrt(((ax - .22) / .22) ** 2 + ((y - brow) / .050) ** 2 + ((z - .27) / .07) ** 2) - 1) * .05, .04)
    ey = .13 + (.06 * (1 - ((ax - .21) / .12) ** 2) if mood > 0 else -.35 * (ax - .21)); f = np.maximum(f, -(np.sqrt(((ax - .21) / .115) ** 2 + ((y - ey) / .055) ** 2) - 1) * .05); my = -.36 + mood * (.62 * x * x * 2.2 - .08); f = np.maximum(f, -(np.sqrt((x / .27) ** 2 + ((y - my) / (.105 * np.sqrt(np.clip(1 - (x / .29) ** 2, .02, 1)))) ** 2) - 1) * .06)
    V, F, _, _ = measure.marching_cubes(f, 0); V = V / np.array(f.shape) * [1.24, 1.5, .62] + [-.62, -.78, -.06]; import fast_simplification as fs; V, F = fs.simplify(V.astype(np.float32), F.astype(np.int32), target_count=1500); V = np.array(V, float); F = np.array(F, int); n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); vol = (V[F[:, 0]] * n).sum(); F = F if vol > 0 else F[:, ::-1]; UV = np.column_stack([(V[:, 0] + .62) / 1.24, (V[:, 1] + .78) / 1.5]); return [(V, UV, F), (lambda m: (m[0] * [.40, .57, 1.] + [0, -.01, .03], m[1], m[2]))(put(lathe([(1., -.02), (.86, .09), (.5, .15), (1e-4, .17)], 20), rot=(90, 0, 0)))]
def harp(strings=11, **k):
    """A harp: pillar, neck, belly, strings. [gold, strings]"""
    neck = lambda t: np.array([.02 + .56 * t, .96 - .20 * math.sin(t * math.pi) + .02 * t - .05 * t * t * 0, 0]); belly = lambda t: np.array([.05 + .53 * t, .06 + .86 * t ** 1.25, 0]); t = np.linspace(0, 1, 11); S = []
    for i in range(strings): q = .08 + .86 * i / (strings - 1); a, b = belly(q * .93), neck(q * .93); S.append(rod((a[0] * .5 + b[0] * .5 - 0, a[1], 0), (a[0] * .5 + b[0] * .5, b[1], 0), .0042, n=4))
    return [many([wire([(0, 0, 0), (-.03, .15, 0), (-.045, .45, 0), (-.03, .80, 0), (.02, .97, 0)], [.040, .030, .024, .030, .036], 9), wire([neck(q) for q in t], .030 + .012 * np.cos(t * 9), 8), wire([belly(q) for q in t], .052 - .022 * t, 9), put(tube([(0, 0, 0), (.02, .06, 0), (-.03, .11, 0), (-.09, .09, 0), (-.08, .03, 0), (-.045, .035, 0)], [.036, .034, .028, .022, .015, .006], 8), (.02, .96, 0)), ball(.050, (0, .02, 0), 9, 6), put(slab([(-.02, 0), (.05, .02), (.06, .10), (-.01, .07)], .03, .3), (.58, .95, 0))]), many(S)]


# ------------------------------------------------------------------------------------------------ slime lord
def helmet(**k):
    """A diver's copper head, big enough for whoever is in it: glass in front and at the sides. [copper, brass, glass]"""
    port = lambda r: (many([put(lathe([(r * 1.0, -.03), (r * 1.22, -.01), (r * 1.24, .03), (r * 1.06, .05), (r * .95, .03)], 22), rot=(90, 0, 0))] + [stud(r * .13, (math.cos(a) * r * 1.13, math.sin(a) * r * 1.13, .038)) for a in np.arange(8) * TAU / 8] + [rod((x * r, -r * math.sqrt(1 - x * x), .055), (x * r, r * math.sqrt(1 - x * x), .055), r * .055, n=5) for x in (-.4, .4)] + [rod((-r * math.sqrt(1 - x * x), x * r, .060), (r * math.sqrt(1 - x * x), x * r, .060), r * .055, n=5) for x in (0,)]), put(lathe([(r * 1.0, .0), (r * .6, .022), (1e-4, .030)], 20), rot=(90, 0, 0))); f, fg = port(.235); s, sg = port(.15); P = [((0, .47, .485), (4, 0, 0), f, fg), ((.490, .50, .05), (0, 84, 0), s, sg), ((-.490, .50, .05), (0, -84, 0), s, sg)]
    return [many([lathe([(.30, .02), (.36, .05), (.46, .22), (.50, .45), (.46, .70), (.32, .90), (.14, .985), (1e-4, 1.0)], 26)]), many([lathe([(.30, -.05), (.44, -.05), (.46, -.02), (.44, .03), (.36, .055)], 26), ring(.475, .013, 40, 5, (0, .24, 0), (90, 0, 0)), rod((0, .97, 0), (0, 1.09, 0), .055, .040, 9), ring(.055, .016, 14, 5, (0, 1.12, 0), (0, 90, 0))] + [stud(.030, (math.cos(a) * .45, -.005, math.sin(a) * .45), (math.cos(a), 0, math.sin(a))) for a in np.arange(12) * TAU / 12 + .13] + [put(m, at, rot) for at, rot, m, _ in P]), many([put(m, at, rot) for at, rot, _, m in P])]
def hose(P=((0, 0, 0), (.1, .4, -.1), (.35, .55, -.1), (.5, .2, 0)), r=.05, **k):
    """A ribbed hose. [rubber]"""
    from scipy.interpolate import splprep, splev; P = np.array(P, float); q = np.array(splev(np.linspace(0, 1, 40), splprep(P.T, s=0, k=min(3, len(P) - 1))[0])).T; return tube(q, r * (1 + .16 * np.cos(np.arange(40) * np.pi)), 9)
def coral(seed=1, depth=4, r=.050, spread_=38, **k):
    """Coral, branching. [coral]"""
    g = np.random.default_rng(seed); L = []
    def grow(p, d, l, w, n):
        q = p + d * l; m = (p + q) / 2 + g.normal(0, l * .08, 3); L.append(wire([p - d * w * .4, m, q], [w, w * .86, w * .80], 6))
        if n == 0: L.append(ball(w * 1.05, q, 6, 4)); return
        for s in ((-1, 1) if g.random() < .78 else (-1, 0, 1)): e = d @ turn((g.uniform(-spread_, spread_) * .8, 0, s * spread_ * g.uniform(.7, 1.15))).T; e = e + [0, .16, 0]; grow(q, e / np.linalg.norm(e), l * g.uniform(.66, .88), w * .72, n - 1)
    for i in range(3): a = i * 2.1 + seed; d = np.array([math.cos(a) * .42, 1, math.sin(a) * .42]); grow(np.zeros(3), d / np.linalg.norm(d), .30, r, depth - 1 - (i > 0))
    return many(L)
def shells(n=6, seed=2, **k):
    """Barnacles. [shell]"""
    g = np.random.default_rng(seed); L = []
    for i in range(n): a, q = i * 2.4, .34 * (i / n) ** .5; r = g.uniform(.10, .19); L.append(put(tube([(0, -.04, 0), (0, r * .4, 0), (0, r * 1.1, 0), (0, r * 1.12, 0), (0, r * .5, 0)], [r, r * .82, r * .48, r * .36, r * .20], 9, ridge=.22), (math.cos(a) * q, 0, math.sin(a) * q), (math.sin(a) * 40 * q / .34, 0, -math.cos(a) * 40 * q / .34)))
    return many(L)


# ------------------------------------------------------------------------------------------------ boomerang knight
def rang(**k):
    """One boomerang. [metal]"""
    t = np.linspace(-1, 1, 13); c = lambda q, w: (q * .40, .30 - .42 * abs(q) ** 1.4 + w); o = [(c(q, 0)[0] * 1.0, c(q, .125 * (1 - abs(q) ** 4 * .8))[1]) for q in t] + [(c(q, 0)[0] * .93, c(q, -.085 * (1 - abs(q) ** 4 * .8))[1]) for q in t[::-1]]; return board(o, .040, .016)
def rangs(n=4, spread_=96, **k):
    """A rack of them on one side, opened like a swallow's wing. [metal, straps]"""
    A = []; m = rang(); m = (m[0] - [-.33, -.05, 0], m[1], m[2])
    for i in range(n): a = 78 - spread_ * i / max(1, n - 1); A.append(put(put(m, rot=(0, 0, 20), size=.95 - .07 * i), (0, 0, -.028 * i), (0, 0, a - 30)))
    return [many(A), many([rod((0, -.02, .05), (0, .02, -.028 * n - .02), .040, n=8), put(lathe([(.07, 0), (.06, .02), (1e-4, .03)], 10), (0, -.005, .05), (90, 0, 0))])]
def turban(n=5, **k):
    """Cloth wound round and round a head. [cloth, second cloth, jewel]"""
    A, B = [], []
    for i in range(n): t = i / (n - 1); r = .40 * (1 - .40 * t ** 1.6); a = np.linspace(0, TAU, 27); w = .13 * (1 - .15 * t); P = np.column_stack([np.cos(a) * r, .10 + .36 * t + .09 * np.cos(a * 1 + i * 2.6), np.sin(a) * r * 1.08]); (A if i % 2 == 0 else B).append(tube(P, w * (1 + .10 * np.cos(a * 5 + i)), 8, ridge=.10))
    return [many(A + [put(ball(.27, squash=.6), (0, .52, 0))]), many(B)]
def streamers(n=2, l=1., w=.13, seed=1, **k):
    """Long strips of cloth, blown out behind. [cloth]"""
    L = []
    for i in range(n): s = (i - (n - 1) / 2) * 2 / max(1, n - 1) if n > 1 else 0; f = lambda u, v, s=s, i=i: (s * (.05 + .26 * v) + (u - .5) * w * (1 - .35 * v) + .05 * math.sin(v * 6 + i * 2), -v * l * (.86 + .1 * (i % 2)) + .04 * math.sin(u * 4 + v * 5), -.10 * math.sin(v * 2.4) - .14 * v + .05 * math.sin(v * 9 + i * 1.7 + u)); L.append(sheet(f, 3, 13, .006))
    return many(L)
def sails(n=4, w=.17, turn_=22, torn=1, **k):
    """The four sails of a mill. [frame, canvas, hub]"""
    A, B = [], []; g = np.random.default_rng(3)
    for i in range(n):
        rot = (0, 0, turn_ + i * 360 / n); T = lambda m, rot=rot: put(put(m, rot=(0, 14, 0)), rot=rot); A.append(T(rod((0, .02, 0), (0, .5, 0), .015, .010, 6))); A += [T(rod((x, .13, 0), (x, .49, 0), .006, n=4)) for x in (w * .5, w)]; A += [T(rod((0, y, 0), (w * 1.04, y, 0), .0065, n=4)) for y in np.linspace(.13, .49, 7)]; e = g.uniform(.70, 1.0, 7); B.append(T(sheet(lambda u, v, e=e: (.008 + u * (w - .012) * np.interp(v, np.linspace(0, 1, 7), e), .135 + v * .35, .010 + .022 * math.sin(u * 3.1) * math.sin(v * 3.1)), 4, 8, .005)))
    return [many(A), many(B), many([put(lathe([(.05, -.05), (.058, -.03), (.058, .04), (.035, .06), (1e-4, .07)], 12), rot=(90, 0, 0)), rod((0, 0, -.16), (0, 0, .04), .022, n=7)])]


# ------------------------------------------------------------------------------------------------ lancer
def heater(**k):
    """A tourney shield, quartered. [field, second field, rim and boss]"""
    y = np.linspace(0, 1, 9); half = lambda s: [(0, .5)] + [(s * .40 * (1 - max(0, (q - .35) / .65) ** 2.1), .5 - q) for q in y]; f = lambda x: .10 * (1 - (x / .40) ** 2); A, B = [], []
    def leaf(s, y0, y1): w = lambda v: .40 * (1 - max(0, (v - .35) / .65) ** 2.1); g = lambda u, v: (lambda q: (s * u * w(q), .5 - q, f(u * w(q))))(y0 + (y1 - y0) * v); m = sheet(g, 5, 6, .024); return m if s > 0 else (m[0], m[1], m[2][:, ::-1])
    A += [leaf(1, 0, .45), leaf(-1, .45, 1)]; B += [leaf(-1, 0, .45), leaf(1, .45, 1)]; w = lambda q: .40 * (1 - max(0, (q - .35) / .65) ** 2.1); q = np.linspace(0, 1, 15); R = [(s * w(v), .5 - v, f(w(v))) for s, V in ((1, q), (-1, q[::-1])) for v in V] + [(w(0), .5, f(w(0)))]
    return [many(A), many(B), many([wire(R, .020, 5), put(lathe([(.075, 0), (.060, .03), (.030, .055), (1e-4, .060)], 12), (0, .05, .10), (90, 0, 0)), wire([(0, .5 - v, .108) for v in np.linspace(0, .98, 7)], .012, 4), wire([(x, .05, f(x) + .010) for x in np.linspace(-.39, .39, 9)], .012, 4)])]
def solid(f, lo, hi, h, tris):
    """One skin round everything f calls inside (less than nought), thinned and unwrapped: for things that grew and were not built."""
    from skimage.measure import marching_cubes; import xatlas; from monsters import fewer
    ax = [np.arange(a, b + h, h) for a, b in zip(lo, hi)]; D = f(*np.meshgrid(*ax, indexing='ij')); V, F, _, _ = marching_cubes(D, 0, spacing=(h,) * 3); V = V + lo; F = F[:, ::-1].astype(int); c = V[F]
    if (np.cross(c[:, 0], c[:, 1]) * c[:, 2]).sum() < 0: F = F[:, ::-1]
    F = fewer(V, F, tris, .02); u = np.unique(F); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); V, F = V[u], mp[F]; vm, I, U = xatlas.parametrize(V.astype(np.float32), F.astype(np.uint32)); V, F, U = V[vm.astype(int)], I.astype(int), np.asarray(U, float)
    a = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1).sum(); e, g = U[F[:, 1]] - U[F[:, 0]], U[F[:, 2]] - U[F[:, 0]]; return V, U * (a / np.abs(e[:, 0] * g[:, 1] - e[:, 1] * g[:, 0]).sum()) ** .5, F
def bearhood(seed=3, **k):
    """The upper half of a white bear's head, worn as a hood; in metres, from the joint of the wearer's head. [fur, nose and sockets, teeth, gums]"""
    g = np.random.default_rng(seed); smin = lambda a, b, k=.035: (lambda h: b * (1 - h) + a * h - k * h * (1 - h))(np.clip(.5 + .5 * (b - a) / k, 0, 1)); smax = lambda a, b, k=.015: -smin(-a, -b, k)
    def f(x, y, z):
        X = np.abs(x); egg = lambda c, r, x=X: (lambda q: (q - 1) * min(r))(np.sqrt(((x - c[0]) / r[0]) ** 2 + ((y - c[1]) / r[1]) ** 2 + ((z - c[2]) / r[2]) ** 2))
        d = egg((0, .188, -.030), (.160, .132, .178)); d = smin(d, egg((0, .226, .070), (.112, .076, .090))); t = np.clip((z - .10) / .13, 0, 1.); d = smin(d, np.sqrt((X * .86) ** 2 + ((y - (.220 - .012 * t)) * 1.06) ** 2 + (z - .10 - .13 * t) ** 2) - (.080 - .016 * t), .03)
        d = smin(d, egg((.054, .268, .112), (.034, .024, .040)), .02); d = smin(d, egg((.108, .130, .015), (.056, .100, .105))); d = smin(d, egg((0, .055, -.125), (.140, .180, .085))); d = smin(d, egg((.132, .035, -.045), (.040, .130, .090)))
        e = egg((.122, .296, -.050), (.046, .046, .024)); e = smax(e, -egg((.124, .300, -.020), (.029, .030, .017)), .008); d = smin(d, e, .016); d = smax(d, -egg((.062, .244, .158), (.021, .015, .024)), .010)
        d = d + .0055 * np.sin(X * 95 + 2.2 * np.sin(z * 31) + 9 * y) * np.sin(z * 27 + 40 * y + 5 * X) * np.clip((.20 - z) / .1, .15, 1) * np.clip((.275 - y) / .05, .1, 1)
        d = smax(d, -egg((0, .085, -.005), (.138, .165, .190))); d = smax(d, -np.maximum(.030 - z, y - (.168 + .10 * np.clip(.10 - z, 0, .1))), .012); d = smax(d, -egg((0, .150, .180), (.044, .034, .082)), .008)
        return smax(d, -(y + .100 + .020 * np.sin(x * 70 + z * 60)), .01)
    A = [solid(f, (-.20, -.15, -.24), (.20, .39, .36), .0075, 3000)]
    for i in range(46):                                                       # locks along the hem and down the nape
        r = i % 3; a = math.radians(-128 + 256 * (i + .5) / 46) + g.uniform(-.05, .05); q = np.array([math.sin(a), 0, -math.cos(a)]); l = g.uniform(.085, .135); o = q * [.150 + .012 * r, 0, .175 + .014 * r] + [0, .015 + .030 * r + g.uniform(-.035, .035), -.025]; w = np.array([math.cos(a), 0, math.sin(a)]); A.append(sheet(lambda u, v, o=o, q=q, w=w, l=l: o + q * (.030 * math.sin(v * 2.2) + .008 * (1 - (2 * u - 1) ** 2)) + w * (u - .5) * .050 * (1 - v ** 1.6) + np.array([0, -l * v, 0]) + w * .012 * math.sin(v * 3 + o[0] * 40), 2, 4, .006))
    N = [put(ball(.034, squash=.74, n=12, m=6), (0, .228, .286), size=[1.15, 1, .8]), *[ball(.0145, (s * .062, .243, .146), 8, 6) for s in (1, -1)]]; tooth = lambda x, y, z, l, r, b=10: put(tube([(0, 0, 0), (0, l * .5, 0), (0, l, 0)], [r, r * .72, .0012], 6), (x, y, z), (180 + b, 0, 0))
    T = [tooth(s * .037, .180, .252, .060, .0105, 12) for s in (1, -1)] + [tooth(x, .176, .278 - abs(x) * .40, .022, .0060, 4) for x in (-.021, -.007, .007, .021)] + [tooth(s * (.047 + .008 * i), .176, .222 - .030 * i, .024 - .002 * i, .0085, 0) for s in (1, -1) for i in range(4)]
    return [many(A), many(N), many(T), put(ball(1, n=12, m=6), (0, .188, .180), size=[.050, .012, .086])]
def crest(n=13, a0=-70, a1=80, **k):
    """A tourney crest: a comb of feathers fore and aft, held in a gilt band. [feathers, second feathers, band]"""
    A, B = [], []
    for i in range(n): t = i / (n - 1); a = math.radians(a0 + (a1 - a0) * t); f = put(feather(1, .17, .26, i), size=.62 + .16 * math.sin(t * 3.1)); f = (f[0] @ turn((0, 90, 0)).T @ turn((math.degrees(a), 0, 0)).T + [0, .20 * math.cos(a), .22 * math.sin(a)], f[1], f[2]); (A if i % 2 else B).append(f)
    q = np.radians(np.linspace(a0 - 8, a1 + 8, 15)); return [many(A), many(B), tube(np.column_stack([0 * q, .20 * np.cos(q), .22 * np.sin(q)]), .035, 7)]
def rosewin(n=12, **k):
    """A round church window. [lead, glass, second glass, light]"""
    L = [ring(.485, .026, 36, 6, flat=1.3), ring(.30, .014, 24, 4), ring(.12, .016, 16, 4), ring(.045, .012, 10, 4)]; G, H = [], []
    for i in range(n):
        a = i / n * TAU; c, s = math.cos(a), math.sin(a); L.append(rod((c * .115, s * .115, 0), (c * .30, s * .30, 0), .009, n=5)); b = a + math.pi / n; L.append(ring(.074, .010, 11, 4, (math.cos(b) * .385, math.sin(b) * .385, 0))); L.append(rod((c * .30, s * .30, 0), (c * .475, s * .475, 0), .008, n=4)); P = lambda r, q: (math.cos(q) * r, math.sin(q) * r); (G if i % 2 else H).append(board([P(.125, a + .05), P(.292, a + .035), P(.292, a + TAU / n - .035), P(.125, a + TAU / n - .05)], .014, .003)); (H if i % 2 else G).append(put(lathe([(1e-4, -.010), (.066, -.006), (.066, .004), (1e-4, .012)], 12), (math.cos(b) * .385, math.sin(b) * .385, 0), (90, 0, 0)))
    return [many(L), many(G), many(H), put(lathe([(1e-4, -.010), (.11, -.004), (.11, .004), (1e-4, .010)], 16), rot=(90, 0, 0))]
def door(open_=0, planks=4, **k):
    """One leaf of a church door, hinge at x = 0. [oak, iron]"""
    w = .46; top = lambda x: .62 + .36 * math.sin(min(1, x / w + .0) * math.pi / 2) ** .8; P = []
    for i in range(planks): x0, x1 = w * i / planks + .004, w * (i + 1) / planks - .004; P.append(board([(x0, 0), (x1, 0), (x1, top(x1)), ((x0 + x1) / 2, top((x0 + x1) / 2)), (x0, top(x0))], .055 - .006 * (i % 2), .008))
    strap = lambda y: many([board([(-.02, y - .026), (w * .80, y - .020), (w * .93, y - .045), (w * .90, y), (w * .93, y + .045), (w * .80, y + .020), (-.02, y + .026)], .080, .006)] + [stud(.018, (x, y, s * .038), (0, 0, s)) for x in (.05, .17, .29) for s in (1, -1)]); return [many(P), many([strap(.15), strap(.60), ring(.055, .012, 16, 6, (w * .82, .36, .055)), put(lathe([(.032, 0), (.028, .02), (1e-4, .03)], 10), (w * .82, .42, .03), (90, 0, 0)), rod((0, -.02, 0), (0, .66, 0), .022, n=7)])]


# ------------------------------------------------------------------------------------------------ dragon knight, gunner
def ridge(n=6, l=.62, bend=.8, **k):
    """Spines down the middle of a back, the longest at the shoulders; -Z is outwards. [horn]"""
    return many([put(horn(bend, .13), (0, l * (.5 - i / (n - 1)), 0), (-58 - 5 * i, 0, 0), l * (.40 - .040 * i)) for i in range(n)])
def crag(n=6, seed=4, **k):
    """Splintered rock with fire in the cracks. [rock, fire]"""
    g = np.random.default_rng(seed); A, B = [], []
    for i in range(n):
        a, q = i * 2.4, .26 * (i / n) ** .55; h = g.uniform(.55, 1) * (1 - .45 * i / n); at = (math.cos(a) * q, -.03, math.sin(a) * q); rot = (math.sin(a) * 34 * q / .26 + g.uniform(-6, 6), g.uniform(0, 90), -math.cos(a) * 34 * q / .26); w = g.uniform(.13, .19) * (1.1 - .3 * i / n); R = 1 + g.normal(0, .12, 7); m = tube([(0, 0, 0), (.01, h * .30, 0), (-.01, h * .62, .01), (.02, h * .86, 0), (.03, h, .01)], [w, w * 1.02, w * .74, w * .40, .012], 6); V = m[0].copy(); t = np.arange(len(V)) % 7; t[t == 6] = 0; c = V.copy(); V[:, 0] *= 1 + .22 * np.sin(t * 2.1 + i); V[:, 2] *= 1 + .22 * np.cos(t * 1.7 + i); A.append(put((V, m[1], m[2]), at, rot))
        for j in range(2): b = g.uniform(0, 6); z = np.linspace(.08, .72, 6); B.append(put(wire([(math.cos(b + .5 * math.sin(y * 9)) * w * np.interp(y, [0, .3, .62, .86, 1], [1, 1.02, .74, .40, .1]) * 1.04, y * h, math.sin(b + .5 * math.sin(y * 9)) * w * np.interp(y, [0, .3, .62, .86, 1], [1, 1.02, .74, .40, .1]) * 1.04) for y in z], .013, 4), at, rot))
    return [many(A), many(B)]
def coins(n=26, seed=1, spread_=.42, **k):
    """Coin on coin. [gold]"""
    g = np.random.default_rng(seed); L = []; c = lathe([(1e-4, -.011), (.084, -.011), (.090, 0), (.084, .011), (.056, .010), (.050, .017), (1e-4, .017)], 11)
    for i in range(n): a, q = i * 2.4, spread_ * (i / n) ** .5; h = .30 * (1 - (q / spread_) ** 1.6) * (.6 + .5 * g.random()); L.append(put(c, (math.cos(a) * q, h, math.sin(a) * q), (math.sin(a) * 42 * q / spread_ + g.uniform(-22, 22), 0, -math.cos(a) * 42 * q / spread_ + g.uniform(-22, 22)), 1.25))
    return many(L)
def gem(**k): return many([lathe([(1e-4, 0), (.30, .28), (.42, .52), (.42, .60), (.28, .80), (1e-4, .84)], 8)])
def wing(n=4, torn=1, seed=2, spread_=70, **k):
    """A dragon's wing, half folded, for the left side. [bone, skin]"""
    g = np.random.default_rng(seed); e = np.array([.30, .46, 0]); A = [wire([(0, 0, 0), (.13, .27, -.02), e], [.040, .032, .034], 8), put(horn(.9, .10), e, (0, 0, 20), .16)]; T = []
    for i in range(n): a = math.radians(66 - (spread_ + 26) * i / (n - 1)); l = [.62, .60, .56, .52][min(i, 3)]; d = np.array([math.cos(a), math.sin(a), 0]); p = lambda t, d=d, l=l: e + d * l * t + np.array([.05 * math.sin(t * 3.1) * d[1] * -1, 0, -.12 * t * t]); T.append(p); A.append(wire([p(t) for t in np.linspace(0, 1, 6)], .020 * (1 - .85 * np.linspace(0, 1, 6)), 6))
    B = []
    for i in range(n - 1): p, q = T[i], T[i + 1]; B.append(sheet(lambda u, v, p=p, q=q: (p(v) * (1 - u) + q(v) * u) - (e * 0) + np.array([0, 0, -.05 * math.sin(u * 3.14) * v]) - (p(1) * (1 - u) + q(1) * u - e) * .20 * math.sin(u * 3.14) * v ** 3, 5, 6, .006))
    q = T[-1]; B.append(sheet(lambda u, v: q(v) * (1 - u) + np.array([.02 + .03 * v, .10 - .32 * v, -.04]) * u - np.array([0, 0, .03 * math.sin(u * 3.1) * v]), 5, 6, .006)); return [many(A), many(B)]
def rockets(n=7, seed=3, spread_=26, **k):
    """A sheaf of festival rockets on their sticks. [paper, caps, sticks]"""
    g = np.random.default_rng(seed); A, B, C = [], [], []
    for i in range(n): a, q = i * 2.4, (i / n) ** .55; h = g.uniform(.44, .60) * (1 - .12 * q); at = np.array([math.cos(a) * q * .16, 0, math.sin(a) * q * .13]); rot = (math.sin(a) * spread_ * q, 0, -math.cos(a) * spread_ * q); r = .055; C.append(put(rod((0, -.10, 0), (0, h, 0), .010, n=5), at, rot)); A.append(put(lathe([(1e-4, h - .10), (r, h - .10), (r, h + .20)], 11), at, rot)); B.append(put(lathe([(r * 1.25, h + .195), (r * 1.28, h + .205), (r * .55, h + .31), (1e-4, h + .385)], 11), at, rot)); B += [put(lathe([(r * 1.0, h + y), (r * 1.10, h + y + .004), (r * 1.10, h + y + .026), (r * 1.0, h + y + .03)], 11), at, rot) for y in (-.09, .04)]
    return [many(A), many(B), many(C)]
def cannon(**k):
    """A ship's gun, muzzle up. [bronze, the dark in it]"""
    return [many([ball(.055, (0, -.06, 0), 9, 6), lathe([(.03, -.03), (.14, 0), (.155, .03), (.150, .10), (.160, .11), (.160, .14), (.138, .15), (.130, .44), (.145, .45), (.145, .48), (.122, .49), (.104, .84), (.112, .86), (.135, .93), (.138, .985), (.120, 1.0), (.078, 1.0), (.074, .90)], 18), rod((-.21, .42, 0), (.21, .42, 0), .038, n=9)]), lathe([(.076, .92), (1e-4, .90)], 14)]
def crystals(n=8, seed=5, spread_=52, **k):
    """Crystals grown in a clump. [crystal]"""
    g = np.random.default_rng(seed); L = []
    for i in range(n): a, q = i * 2.4 + g.uniform(-.3, .3), (i / n) ** .6; h = g.uniform(.55, 1) * (1 - .45 * q); w = g.uniform(.075, .125) * (1 - .25 * q); m = tube([(0, 0, 0), (0, h * .74, 0), (g.uniform(-.02, .02), h, 0)], [w * .82, w, .004], 6); m = (m[0] @ turn((spread_ * q, 0, 0)).T @ turn((0, math.degrees(a), 0)).T, m[1], m[2]); L.append(put(m, (math.sin(a) * .10 * q, -.04, math.cos(a) * .10 * q)))
    return many(L)


# ------------------------------------------------------------------------------------------------ monk, rogue, ninja
def bi(r0=.20, **k): return put(lathe([(r0, -.05), (.47, -.055), (.50, -.03), (.50, .03), (.47, .055), (r0, .05), (r0 * .93, 0), (r0, -.05)], 30), rot=(90, 0, 0))
def strawhat(r=.5, h=.30, **k):
    """A traveller's cone of straw. [straw, binding]"""
    p = [(r * .97, -.012), (r, 0)]
    for i in range(9): t0, t1 = i / 9, (i + 1) / 9; p += [(r * (1 - t0) + .004, h * t0 ** .92 + .010), (r * (1 - t1) + .010, h * t1 ** .92 + .006)]
    return [many([lathe(p + [(1e-4, h + .012)], 26), lathe([(1e-4, h - .03), (r * .97, -.012)], 26)]), many([ring(r * .99, .013, 40, 5, rot=(90, 0, 0)), put(lathe([(.045, 0), (.03, .03), (1e-4, .04)], 9), (0, h - .012, 0))])]
def torii(w=1.0, h=.86, **k):
    """A shrine gate. [lacquer, black beam, rope, paper]"""
    beam = lambda y, l, t, c: sheet_beam(y, l, t, c); S = [rod((s * .34, 0, 0), (s * .30, h * .90, 0), .040, .036, 10) for s in (1, -1)]; x = np.linspace(-.5, .5, 9) * w; c = lambda q: .34 * q ** 2 * .55; return [many(S + [box(.74 * w, .055, .050, (0, h * .66, 0)), box(.055, .13, .045, (0, h * .77, 0)), beam(h * .885, .94 * w, .060, .16)]), many([beam(h * .945, 1.04 * w, .058, .19), *[put(lathe([(.050, 0), (.050, .05)], 10), (s * .34, 0, 0)) for s in (1, -1)]]), wire([(q, h * .60 - .055 * math.cos(q / .30 * math.pi / 2) - .0, .050) for q in np.linspace(-.31, .31, 13)], .022 * (1 + .18 * np.cos(np.arange(13) * np.pi)), 7), many([put(tag(), (q, h * .60 - .055 * math.cos(q / .30 * math.pi / 2) - .015, .055), size=.17) for q in (-.19, 0, .19)])]
def sheet_beam(y, l, t, c): x = np.linspace(-.5, .5, 9) * l; o = [(a, y - t / 2 + c * a * a) for a in x] + [(a * 1.02, y + t / 2 + c * a * a) for a in x[::-1]]; return board(o, .075, .010)
def tag(**k): return many([board([(x - .13, -.34 * i - .34), (x + .13, -.34 * i - .34), (x + .13 + .10, -.34 * i), (x - .13 + .10, -.34 * i)], .02, .004) for i, x in enumerate((-.05, .07, -.05))])
def rope(l=1, sag=.12, r=.045, turns=6, **k):
    """A twisted straw rope. [rope]"""
    t = np.linspace(0, 1, 56); c = np.column_stack([(t - .5) * l, -sag * 4 * t * (1 - t), 0 * t]); f = 1 + .55 * np.sin(np.pi * t); return many([wire(c + np.column_stack([0 * t, np.sin(t * turns * TAU + q) * r * .52 * f, np.cos(t * turns * TAU + q) * r * .52 * f]), r * .62 * f, 6) for q in (0, math.pi)])
def knives(n=9, spread_=150, l=1, **k):
    """A fan of throwing knives. [steel, grips]"""
    K = slab([(-.030, .30), (.030, .30), (.062, .52), (.040, .80), (0, 1.), (-.040, .80), (-.062, .52)], .030, .5); H = many([rod((0, .02, 0), (0, .30, 0), .024, .020, 6), ball(.034, (0, .0, 0), 7, 5), box(.13, .026, .040, (0, .30, 0))]); A, B = [], []
    for i in range(n): a = spread_ / 2 - spread_ * i / max(1, n - 1); z = .02 * (i % 2); s = 1 - .10 * abs(i / max(1, n - 1) * 2 - 1); q = turn((0, 0, a)) @ np.array([0, .05, z]); A.append(put(K, q, (0, 0, a), s)); B.append(put(H, q, (0, 0, a), s))
    return [many(A), many(B)]
def hoop(n=6, l=.13, **k):
    """A rat-catcher's pole: a hoop on top, cords hanging from it. [wood, iron and cord]"""
    a = np.arange(n) * TAU / n + .3; r = .22; return [many([rod((0, 0, 0), (0, 1., 0), .020, .016, 8), put(ball(.034, squash=1.2), (0, 1.01, 0))]), many([ring(r, .011, 24, 5, (0, .86, 0), (0, 0, 0)), *[rod((0, .95, 0), (math.cos(q) * r, .86, math.sin(q) * r), .006, n=4) for q in a[::2]], *[rod((math.cos(q) * r, .86, math.sin(q) * r), (math.cos(q) * r, .86 - l, math.sin(q) * r), .005, n=4) for q in a]])]
def snare(n=5, **k):
    """A rat-catcher's pole with its loops. [wood, wire]"""
    return [rod((-.5, 0, 0), (.5, 0, 0), .022, .018, 7), many([ring(.045, .007, 12, 4, (x, -.05, 0), (0, 90, 0)) for x in np.linspace(-.44, .44, n)])]
def catch(n=5, **k): return snare(n)
def tails(n=9, spread_=158, seed=2, **k):
    """A fan of fox tails, each with a bend of its own. [fur, tips]"""
    A, B = [], []; g = np.random.default_rng(seed); t = np.linspace(0, 1, 15); T = np.linspace(0, 1, 90)
    for i in range(n):
        q = i / (n - 1) * 2 - 1; a = np.radians(90 - q * spread_ / 2 + (28 * np.sin(T * 3.3) - 34 * T ** 2.2) * (-1 if q > 0 else 1) * (.35 + .9 * abs(q)) + g.uniform(-7, 7) * T); l = (1 - .16 * abs(q)) * g.uniform(.93, 1.05); c = np.column_stack([np.cumsum(np.cos(a)), np.cumsum(np.sin(a)), 0 * a]) / 90 * l; P = np.column_stack([np.interp(t, T, c[:, 0]), np.interp(t, T, c[:, 1]), .10 * np.sin(t * 2.8) * (1 if i % 2 else -.6) - .05 * (i % 2) - .05 * t])
        R = np.interp(t, [0, .12, .35, .58, .76, .90, 1], [.016, .034, .078, .100, .090, .050, .002]) * g.uniform(.92, 1.08) * (1 + .055 * np.cos(np.arange(15) * np.pi)); A.append(tube(P[:11], R[:11], 10, ridge=.16)); B.append(tube(P[9:], R[9:] * 1.05, 10, ridge=.22))
    return [many(A), many(B)]
def foxface(**k):
    """Ears and brow of a fox. [porcelain, red]"""
    return [many([put(slab([(-.10, 0), (.10, 0), (.05, .22), (0, .34), (-.05, .22)], .05, .3), (s * .19, 0, 0), (-8, s * 18, -s * 14)) for s in (1, -1)]), many([put(slab([(-.052, .03), (.052, .03), (.022, .19), (0, .26), (-.022, .19)], .02, .3), (s * .19, .01, .025), (-8, s * 18, -s * 14)) for s in (1, -1)])]
def parasol(n=14, torn=1, seed=4, r=.5, h=.17, stub=0, **k):
    """A paper umbrella, torn; stub: without its handle. [paper, ribs, shaft]"""
    g = np.random.default_rng(seed); A, B = [], []; pt = lambda q, t: np.array([math.cos(q) * r * t, h * (1 - t ** 1.35), math.sin(q) * r * t])
    for i in range(n):
        a, b = i / n * TAU, (i + 1) / n * TAU; e = 1 if not torn or g.random() < .62 else g.uniform(.45, .85); j = g.uniform(-.10, .10) if e < 1 else 0; A.append(sheet(lambda u, v, a=a, b=b, e=e, j=j: pt(a + (b - a) * u, .10 + v * (e + j * (u - .5) * 2 - .10)) * [1 - .035 * math.sin(u * 3.14) * v, 1, 1 - .035 * math.sin(u * 3.14) * v] - [0, .018 * math.sin(u * 3.14) * v, 0], 3, 5, .005)); B.append(wire([pt(a, t) - [0, .010, 0] for t in (.04, .3, .6, .85, 1.04)], .0075, 5))
    return [many(A), many(B), many([rod((0, -.04 if stub else -.62, 0), (0, h + .06, 0), .014, .012, 7), ball(.028, (0, h + .02, 0), 8, 5)] + ([] if stub else [rod((0, -.66, 0), (0, -.50, 0), .021, n=7)]))]
def mandibles(**k):
    """The stag beetle's jaws, worn as a crest: out, up, and in again, with teeth on the inside. [shell]"""
    L = []; t = np.linspace(0, 1, 16)
    for s in (1, -1):
        a = np.radians(np.interp(t, [0, .25, .6, 1], [24, 44, 88, 126])); P = np.column_stack([np.cumsum(np.cos(a)), np.cumsum(np.sin(a)), np.sin(t * 2.6) * 2.2]) / 16 * [s, 1.05, .30] + [s * .07, 0, 0]; r = np.interp(t, [0, .15, .5, .8, 1], [.085, .074, .064, .046, .006]); L.append(wire(P, r, 9, flat=.62))
        for i, rot, l in ((6, 78, .13), (8, 74, .20), (12, 116, .11)): L.append(put(horn(.35, .24), P[i], (0, 0, s * rot), l))
    return many(L)
def elytra(open_=16, **k):
    """A beetle's wing cases, a little open, thin wings under them; +Z is the back's outside... [shell, wings]"""
    A, B = [], []
    for s in (1, -1):
        f = lambda u, v, s=s: (s * (.012 + .30 * u * math.sin(min(1, v * 1.25 + .12) * math.pi / 2) * (1 - max(0, v - .55) ** 2 * 3.4)), .5 - v * 1.02, -.15 * math.sin(u * math.pi * .62 + .5) * (1 - .55 * v)); m = sheet(f, 7, 12, .016); m = m if s > 0 else (m[0], m[1], m[2][:, ::-1]); A.append(put((m[0] - [0, .5, 0], m[1], m[2]), (0, .5, 0), (6, 0, s * open_))); w = sheet(lambda u, v, s=s: (s * (.02 + .20 * u * math.sin(v * 2.9 + .2)), .45 - v * 1.12, -.035 - .01 * u), 4, 9, .004); w = w if s > 0 else (w[0], w[1], w[2][:, ::-1]); B.append(put((w[0] - [0, .5, 0], w[1], w[2]), (0, .5, 0), (9, 0, s * open_ * 1.7)))
    return [many(A), many(B)]


# ------------------------------------------------------------------------------------------------ vampire
def coffin(**k):
    """The box he sleeps in. [wood, iron and handles, a cross]"""
    o = np.array([(-.13, 0), (.13, 0), (.235, .72), (.12, 1.), (-.12, 1.), (-.235, .72)]); c = o.mean(0) + [0, .08]; return [many([put(board(o, .20, .014), (0, 0, 0)), put(board(c + (o - c) * [1.09, 1.035], .045, .012), (0, 0, -.105)), put(board(c + (o - c) * [.80, .90], .030, .010), (0, 0, -.138))]), many([ring(.045, .009, 12, 5, (s * (.150 + .09 * y / .72 * .9 + .018), y, -.01), (0, 90, 0)) for s in (1, -1) for y in (.26, .58)] + [stud(.016, (x * 1.0, y, -.125), (0, 0, -1)) for x, y in ((-.12, .03), (.12, .03), (-.215, .70), (.215, .70), (-.115, .96), (.115, .96), (-.165, .36), (.165, .36))]), many([box(.036, .46, .022, (0, .60, -.158)), box(.20, .036, .022, (0, .70, -.158))])]
def mirror(n=36, **k):
    """An oval looking-glass in a frame of leaves. [silver, glass]"""
    a = np.linspace(0, TAU, n + 1); O = np.column_stack([np.cos(a) * .34, np.sin(a) * .47, 0 * a]); L = [tube(O, .030 * (1 + .20 * np.cos(a * 12)), 8), tube(O * .90, .012, 6)]; L += [put(slab([(-.040, 0), (.040, 0), (.058, .05), (0, .15), (-.058, .05)], .03, .4), (math.cos(q) * .355, math.sin(q) * .485, 0), (0, 0, math.degrees(math.atan2(math.sin(q) * .34, math.cos(q) * .47)) - 90), 1.0 if i % 3 else 1.5) for i, q in enumerate(np.arange(18) / 18 * TAU + math.pi / 2)]; return [many(L), put(lathe([(1e-4, -.016), (.45, -.012), (.45, 0), (1e-4, .010)], 32), rot=(90, 0, 0), size=[.72, 1, 1]) if 0 else (lambda m: (m[0] * [.70, 1, 1], m[1], m[2]))(put(lathe([(1e-4, -.016), (.45, -.012), (.45, 0), (1e-4, .010)], 32), rot=(90, 0, 0)))]


SHAPES = {k: v for k, v in list(globals().items()) if callable(v) and getattr(v, '__module__', '') == __name__ and k not in ('stud', 'tube', 'slab', 'ears', 'board', 'lathe', 'sheet', 'many', 'put', 'flip', 'rod', 'wire', 'box', 'sway', 'candles', 'turn', 'sheet_beam', 'catch', 'solid')}
FACET = ('gem', 'crystals', 'crag')
