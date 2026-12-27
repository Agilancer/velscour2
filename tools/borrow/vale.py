"""Things for the Vale: Thornwood Barrow, the Forsaken Wilds, Crowfield. Built here out of our own shapes, our sister's bark and stone, and parts of models we already have; costs nothing.

    . tools/meshy/env.sh; $PY tools/borrow/vale.py [name ...] [--out DIR] [--jobs 2]        what each thing is made of: tools/borrow/valebook.py

A thing is a Heap: lumps we made (points, triangles, a stuff, and where its picture lies) and pieces taken from finished models (cut, turned, posed if they have bones). bake() puts the lumps on a
sheet of their own, the taken pieces keep their picture in a corner of it, and then all of it goes through the same coat as the borrowed monsters (monsters.py: moss, dust, blood, relief)."""
import math, os, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]
from PIL import Image
from tools.forge import forge as FG, bolts as B
from tools.forge.sdf import noise_points
from tools.forge.graft import turn
import intake as I
from monsters import NEXT, coat, raster, spread, look_up, fewer, paper, EXT
from finish import levels
from props import normals
TEX = os.path.join(EXT, 'velscourtactics/assets/tex/'); OURS = os.path.join(ROOT, 'assets/tex/'); TAU = 2 * math.pi
# a stuff: picture, metres to a tile, tint, roughness, metal
STUFF = dict(
    linen=(TEX + 'cloth_oat_c.webp', .42, (.60, .66, .74), .88, 0), gauze=(TEX + 'cloth_oat_c.webp', .30, (.74, .84, .97), .82, 0),
    bark=(TEX + 'bark_c.webp', 1.1, (.62, .56, .50), .9, 0), briar=(TEX + 'bark_3_c.webp', .8, (.46, .36, .30), .82, 0), pale=(TEX + 'bark_4_c.webp', 1.0, (.95, .93, .88), .85, 0), wood=(TEX + 'wood_c.webp', 1.0, (.62, .55, .48), .85, 0), granite=(TEX + 'granite_1_c.webp', 2.2, (1.25, 1.22, 1.12), .85, 0), course=(TEX + 'course_c.webp', 1.9, (.62, .62, .60), .9, 0), rubble=(TEX + 'rubble_c.webp', 1.8, (.8, .8, .76), .9, 0),
    turf=(TEX + 'grass_1_c.webp', 1.6, (.62, .46, .40), .95, 0), moss=(TEX + 'moss_1_c.webp', 1.4, (.8, .78, .6), .95, 0), dirt=(TEX + 'dirt_1_c.webp', 1.6, (.55, .52, .48), .95, 0), cloth=(TEX + 'cloth_oat_c.webp', 1.2, (1.25, 1.45, 1.75), .85, 0), red=(TEX + 'cloth_red_c.webp', 1.2, (.7, .55, .5), .85, 0), straw=(TEX + 'roof_1_c.webp', 1.0, (1., .86, .6), .95, 0), cliff=(OURS + 'cliff_c.webp', 3.0, (1, 1, 1), .85, 0),
    bone=((.70, .62, .47), 1, (1, 1, 1), .6, 0), wax=((.78, .70, .54), 1, (1, 1, 1), .5, 0), iron=((.16, .16, .17), 1, (1, 1, 1), .5, .7), thorn=((.42, .27, .16), 1, (1, 1, 1), .6, 0), hip=((.46, .03, .025), 1, (1, 1, 1), .4, 0), leaf=((.17, .20, .08), 1, (1, 1, 1), .85, 0), blade=((.33, .33, .16), 1, (1, 1, 1), .9, 0), gold=((.62, .44, .16), 1, (1, 1, 1), .4, .8), ear=((.62, .45, .20), 1, (1, 1, 1), .9, 0), black=((.03, .03, .035), 1, (1, 1, 1), .8, 0), petal=((.80, .74, .62), 1, (1, 1, 1), .8, 0))
_pic = {}
def pic(p):
    if p not in _pic: _pic[p] = np.asarray(Image.open(p).convert('RGB').resize((768, 768), Image.LANCZOS)).astype(np.float32) / 255
    return _pic[p]
ICO = None
def ball(n):
    """A round thing of small triangles, n times split."""
    t = (1 + 5 ** .5) / 2; v = np.array([(-1, t, 0), (1, t, 0), (-1, -t, 0), (1, -t, 0), (0, -1, t), (0, 1, t), (0, -1, -t), (0, 1, -t), (t, 0, -1), (t, 0, 1), (-t, 0, -1), (-t, 0, 1)], float); f = np.array([(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)])
    for _ in range(n): e = np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1); u, i = np.unique(e, axis=0, return_inverse=True); i = i.reshape(-1); m = len(v) + i; k = len(f); v = np.concatenate([v, v[u].mean(1)]); a, b, c = m[:k], m[k:2 * k], m[2 * k:]; f = np.concatenate([np.column_stack([f[:, 0], a, c]), np.column_stack([f[:, 1], b, a]), np.column_stack([f[:, 2], c, b]), np.column_stack([a, b, c])])
    return v / np.linalg.norm(v, axis=1, keepdims=True), f
def block(seed, w, h, d, tris=360, cuts=7, rough=.05, taper=.2, round_=5., lean=(0, 0), sub=4):
    """A stone somebody dragged here: a box with its corners off, standing on its foot."""
    g = np.random.default_rng(seed); v, f = ball(sub); p = v / (np.abs(v) ** round_).sum(1, keepdims=True) ** (1 / round_)
    for _ in range(cuts): n = g.normal(size=3) * [1, .7, 1]; n /= np.linalg.norm(n); q = p @ n - g.uniform(.86, 1.18); p = p - np.maximum(q, 0)[:, None] * n * .9
    y = (p[:, 1] + 1) / 2; p = p * np.column_stack([1 - taper * y ** 1.5, np.ones(len(p)), 1 - taper * .6 * y]); H = np.array([w / 2, h / 2, d / 2]); p = p * H; m = min(w, d); nz = noise_points(np.ascontiguousarray(p / m), 0, 1.6, float(seed), 4); p = p + v * (nz * rough * m * 2.2)[:, None]; p[:, 1] += h / 2; p[:, 0] += lean[0] * p[:, 1]; p[:, 2] += lean[1] * p[:, 1]; return compact(p, fewer(p, f, tris, .05))
def compact(V, F): u = np.unique(F); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); return V[u], mp[F]
def field(f, nu, nv):
    """A sheet of points: f(u, v) for u, v from 0 to 1 gives (x, y, z)."""
    u, v = np.meshgrid(np.linspace(0, 1, nu + 1), np.linspace(0, 1, nv + 1)); P = np.array([f(a, b) for a, b in zip(u.ravel(), v.ravel())], float); i, j = np.meshgrid(np.arange(nv), np.arange(nu), indexing='ij'); a = (i * (nu + 1) + j).ravel(); b = a + nu + 1; return P, np.concatenate([np.column_stack([a, a + 1, b]), np.column_stack([a + 1, b + 1, b])])
def spline(P, k=5):
    P = np.array(P, float); Q = np.concatenate([[2 * P[0] - P[1]], P, [2 * P[-1] - P[-2]]]); out = []
    for i in range(1, len(Q) - 2):
        for t in np.arange(k) / k: a, b, c, d = Q[i - 1:i + 3]; out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(out + [P[-1]])


class Heap:
    def __init__(self, seed=1): self.L, self.T, self.g, self.carved = [], [], np.random.default_rng(seed), []
    def add(self, V, F, stuff, uv=None): self.L.append((np.asarray(V, float), np.asarray(F, int), stuff, uv)); return self
    def mesh(self, m, stuff, at=(0, 0, 0), rot=(0, 0, 0), size=1):
        """One of the armourer's shapes (bolts.py)."""
        v, _, f = B.put(m, at, rot, size); return self.add(v, f, stuff)
    def stone(self, *a, at=(0, 0, 0), rot=(0, 0, 0), stuff='granite', **k): v, f = block(*a, **k); return self.add(v @ turn(rot).T + at, f, stuff)
    def cane(self, P, r0, r1=None, thorns=9, stuff='briar', n=6, k=4, long=.11, hips=0, leaves=0):
        """A briar as thick as it has to be, along a line of points, with its thorns."""
        g = self.g; P = spline(P, k); r1 = r0 * .3 if r1 is None else r1; m = len(P); R = np.linspace(r0, r1, m) * (1 + .13 * np.sin(np.arange(m) * 1.7 + r0 * 90)); v, uv, f = B.tube(P, R, n); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; L = l[-1]; self.add(v, f, stuff, np.column_stack([uv[:, 0] * TAU * max(r0, .06), np.repeat(l, n + 1)])); tip = P[-1] + (P[-1] - P[-2]); a = len(v) - n - 1; self.add(np.vstack([v[a:a + n], tip]), [(i, (i + 1) % n, n) for i in range(n)], stuff)
        for _ in range(int(L * thorns)):
            s = g.uniform(.03, .98) * L; i = min(m - 2, int(np.searchsorted(l, s)) - 1); i = max(i, 0); p = P[i] + (P[i + 1] - P[i]) * ((s - l[i]) / (l[i + 1] - l[i] + 1e-9)); t = P[i + 1] - P[i]; t /= np.linalg.norm(t) + 1e-9; e = g.normal(size=3); e -= t * (e @ t); e /= np.linalg.norm(e) + 1e-9; r = R[i]; q = np.cross(t, e); z = long * g.uniform(.6, 1.2) * min(1.3, .55 + r * 7); b = z * .20; o = p + e * r * .8; self.add([o - t * b * 1.5 - q * b, o + t * b * 1.5 - q * b, o + q * b * 1.3, o + e * z - t * z * .35], [(0, 1, 3), (1, 2, 3), (2, 0, 3)], 'thorn')
        for _ in range(int(L * hips)): i = g.integers(1, m); self.mesh(B.ball(.030 * g.uniform(.8, 1.4), n=5, m=3), 'hip', P[i] + g.normal(size=3) * .07)
        for _ in range(int(L * leaves)): i = g.integers(1, m); self.leaf(P[i], .16)
        return P
    def leaf(self, p, l, stuff='leaf', d=None):
        g = self.g; u = g.normal(size=3) + [0, -.3, 0] if d is None else np.array(d, float); u /= np.linalg.norm(u); s = np.cross(u, g.normal(size=3)); s /= np.linalg.norm(s) + 1e-9; n = np.cross(u, s); p = np.array(p) + u * .02; w = l * .25; V = [p, p + u * l * .4 + s * w + n * l * .1, p + u * l * .4 - s * w + n * l * .1, p + u * l]; self.add(V, [(0, 1, 2), (1, 3, 2), (0, 2, 1), (1, 2, 3)], stuff)
    def fringe(self, f, n, l, stuff='blade', w=.022, up=1):
        """Grass along a line: f(t) gives a place and the way it hangs over."""
        g = self.g
        for _ in range(n):
            p, o = f(g.random()); p = np.array(p, float); o = np.array(o, float) + g.normal(size=3) * .45; o /= np.linalg.norm(o) + 1e-9; s = np.cross(o, g.normal(size=3)); s /= np.linalg.norm(s) + 1e-9; k = l * g.uniform(.5, 1.2); a = p + (o * .55 + np.array([0, .75 * up, 0])) * k * .55; b = p + (o * 1.15 + np.array([0, (.55 if up > 0 else -.9), 0])) * k; q = w * g.uniform(.7, 1.4); self.add([p - s * q, p + s * q, a - s * q * .8, a + s * q * .8, b], [(0, 1, 3), (0, 3, 2), (2, 3, 4), (1, 0, 3), (3, 0, 2), (3, 2, 4)], stuff)
    def candle(self, p, r=.03, h=.16):
        g = self.g; h = h * g.uniform(.5, 1.2); self.mesh(B.lathe([(1e-3, 0), (r * 1.5, 0), (r * 1.1, .02), (r, .04), (r * .95, h), (r * .5, h + .008), (1e-3, h - .004)], 8), 'wax', p); self.mesh(B.tube([(0, h - .01, 0), (.002, h + .025, 0)], [.004, .003], 4), 'black', p); return (p[0], p[1] + h + .03, p[2])
    def carve(self, at, u, v, size, how='spiral', reach=.14, deep=.62): self.carved.append((np.array(at, float), np.array(u, float), np.array(v, float), size, how, reach, deep)); return self
    def take(self, f, size=None, at=(0, 0, 0), rot=(0, 0, 0), tris=None, keep=None, pose=None, big=False, look=None, raw=False, fat=None):
        """A piece of a finished model. size: metres of its height. f: one of ours, or a path under the sister repos. pose: see posed(). look: f(base) -> base."""
        m = I.load(f if f[0] == '/' else os.path.join(EXT, f + '.glb') if '/' in f else os.path.join(ROOT, 'assets', 'models', f + '.glb')); V, N, UV, F = m['V'], m['N'], m['UV'] % 1.0000001, m['F']; ex = next((z['extras'] for z in m['G'].g['nodes'] if 'extras' in z), {}); L = ex.get('lods'); F = F[:L[0][1] // 3] if L else F
        if m['names'] is not None: V, N = posed(m, V, N, pose or {}, fat or {})
        if keep is not None: ok = keep(V)[F].all(1); F = F[ok]
        if tris and len(F) > tris: F = fewer(V, F, tris, .05)
        u = np.unique(F); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); V, N, UV, F = V[u], N[u], UV[u], mp[F]; lo, hi = V.min(0), V.max(0)
        if not raw: V = V - np.array([(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2])
        if size: k = size / (hi[1] - lo[1]); V = V * k
        R = turn(rot); self.T.append((V @ R.T + at, N @ R.T, UV, F, m, big, look, f)); return self

    def bake(self, name, r=None, S=1024, keeps=(.45, .18), kind='prop', leafy=0, scale=None, box=None, tris=None, hard=.5, share=None, crease=None, out=512):
        import xatlas; r = {'sat': .85, 'hue': ((1, 1, 1), 0), 'blood': .15, **(r or {})}; big = [t for t in dict.fromkeys(q[7] for q in self.T if q[5])]; small = [t for t in dict.fromkeys(q[7] for q in self.T if not q[5])]
        if big: q = .5; cells = {f: c for f, c in zip(big, ((.5, 0, .5), (0, .5, .5), (.5, .5, .5)))}; free = [c for c in ((.5, 0, .5), (0, .5, .5), (.5, .5, .5)) if c not in cells.values()]; sm = [(x + a, y + b, .25) for x, y, _ in free[::-1] for a in (0, .25) for b in (0, .25)]; cells.update(zip(small, sm))
        elif small: q = .75; cells = dict(zip(small, ((.75, 0, .25), (.75, .25, .25), (.75, .5, .25), (.75, .75, .25), (0, .75, .25), (.25, .75, .25), (.5, .75, .25))))
        else: q = 1.; cells = {}
        q = share or q; base, orm, H = np.zeros((S, S, 3), np.float32), np.zeros((S, S, 3), np.float32), np.full((S, S, 3), .5, np.float32); H[..., 2] = 1; orm[...] = (1, .85, 0); M = []
        if self.L:
            names = list(dict.fromkeys(l[2] for l in self.L)); VV, FF, st, uv, o = [], [], [], [], 0
            for v, f, s, u in self.L: VV.append(v); FF.append(f + o); st.append(np.full(len(v), names.index(s))); uv.append(np.column_stack([u, np.ones(len(v))]) if u is not None else np.zeros((len(v), 3))); o += len(v)
            V, F, st, uv = np.concatenate(VV), np.concatenate(FF), np.concatenate(st), np.concatenate(uv); a = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1); F = F[a > 1e-9]; N = normals(V, F); po = xatlas.PackOptions(); po.resolution = int(S * q); po.padding = 2; po.bilinear = True; at = xatlas.Atlas(); at.add_mesh(V.astype(np.float32), F.astype(np.uint32), N.astype(np.float32)); co = xatlas.ChartOptions(); co.max_cost = 4.; at.generate(co, po); vm, F, UV = at[0]; w, h = at.width, at.height; UV = UV * [w, h] / max(w, h) if w != h else UV; V, N, st, uv, F = V[vm], N[vm], st[vm], uv[vm], F.astype(int); UV = UV.astype(float) * q
            A, m = raster(UV, F, np.column_stack([V, N, st, uv]).astype(float), S); i = np.where(m); p, n, sm_, um = A[i][:, :3], A[i][:, 3:6], np.round(A[i][:, 6]).astype(int), A[i][:, 7:]; w3 = np.abs(n) ** 5; w3 /= w3.sum(1, keepdims=True) + 1e-9; c = np.zeros((len(p), 3), np.float32); ro, me = np.zeros(len(p)), np.zeros(len(p))
            for k, s in enumerate(names):
                f, tile, tint, rough, metal = STUFF[s]; g = sm_ == k
                if not g.any(): continue
                if isinstance(f, tuple): z = np.array(f) * (1 + .5 * noise_points(np.ascontiguousarray(p[g] * 9), 0, 1., float(k), 3))[:, None]
                else: T = pic(f); x = p[g] / tile; wa = w3[g]; z = sum(look_up(T, a, b) * wa[:, j:j + 1] for j, (a, b) in enumerate(((x[:, 2], -x[:, 1]), (x[:, 0], x[:, 2]), (x[:, 0], -x[:, 1])))); own = um[g][:, 2] > .5; e = look_up(T, um[g][:, 0] / tile, um[g][:, 1] / tile); z = np.where(own[:, None], e, z) * np.array(tint)
                c[g] = z; ro[g] = rough; me[g] = metal
            for at_, u, v, size, how, reach, deep in self.carved:
                n0 = np.cross(u, v); q0 = p - at_; x, y, z = q0 @ u / size, q0 @ v / size, np.abs(q0 @ n0); d = cut(how, x, y); k = np.clip(1.25 - d / .042, 0, 1) * np.clip((reach - z) / .04, 0, 1) * np.clip(np.abs(n @ n0) * 3 - .6, 0, 1); c = c * (1 - deep * k)[:, None]
            for fn in getattr(self, 'tones', ()): c = fn(p, n, c, np.array(names)[sm_])
            base[i] = np.clip(c, 0, 1); orm[i] = np.column_stack([np.ones(len(p)), ro, me]); base, orm = spread(base, m), spread(orm, m); M.append((V, N, UV, F, np.zeros(len(V))))
        done = {}
        for V, N, UV, F, m, _, look, f in self.T:
            x, y, z = cells[f]; k = int(S * z); a, b = int(x * S), int(y * S)
            if f not in done:
                P = paper(m, k); done[f] = 1
                for A, img, j in zip((base, orm, H), P, range(3)): A[b:b + k, a:a + k] = np.clip(look(img), 0, 1) if look and j == 0 else img
            e = 1 / S; M.append((V, N, np.clip(UV, e, 1 - e) * z + [x, y], F, np.ones(len(V)) * 0))
        o = 0; P = [[] for _ in range(5)]
        for v, n, u, f, k in M:
            for l, a in zip(P, (v, n, u, f + o, k)): l.append(a)
            o += len(v)
        V, N, UV, F, kd = map(np.concatenate, P); N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9); n = len(V); lo, hi = V.min(0), V.max(0); h = hi[1] - lo[1]; s = scale or max(.7, h / 1.9)
        T, ao = coat(V, N, UV, F, np.ones((n, 1)), kd, ['root'], {'root': np.zeros(3)}, s, (base, orm, H), r, out); F, L = levels(V, F, keeps); I.write(name, V, N, UV, F, np.ones((n, 1)), ['root'], {'root': np.zeros(3)}, T, height=round(float(h), 3), parents={'root': None}, ao=ao, lods=L, leafy=leafy, kind=kind, box=[[round(float(x), 3) for x in lo], [round(float(x), 3) for x in hi]])
        return f'{name}: {[l[1] // 3 for l in L]} triangles, {os.path.getsize(os.path.join(FG.OUT, name + ".glb")) // 1024} KB, {np.round(hi - lo, 2)} m'


def grain(p, f, seed, o=3): return noise_points(np.ascontiguousarray(p * f), 0, 1., float(seed), o)
def soiled(p, c, m, foot=.0, reach=.8, seed=1):
    """What nine hundred years do to white cloth: threads that show, mud that climbs from the hem in tongues, moss after it, old brown stains with a dark rim, soot in the creases. m: which spots are cloth."""
    q, h = p[m], c[m].copy(); w = .5 + .5 * np.sin(q[:, 1] * 900 + q[:, 0] * 260); t = .5 + .5 * np.sin((q[:, 0] + q[:, 2]) * 820 + 3 * grain(q, 3, seed)); h *= (.86 + .10 * w + .10 * t + .16 * grain(q, 22, seed + 1))[:, None]
    y = q[:, 1] - foot; k = np.clip(1.15 - (y + .55 * reach * grain(q * [1, .35, 1], 5.5, seed + 2, 4)) / reach, 0, 1) ** 1.4 * .85; h = h * (1 - k[:, None]) + np.array([.115, .088, .058]) * (1 + .5 * grain(q, 30, seed + 3))[:, None] * k[:, None]
    g = np.clip((grain(q, 7, seed + 4, 4) - .12) * 4, 0, 1) * np.clip(1.4 - y / reach, 0, 1) * .7; h = h * (1 - g[:, None]) + np.array([.115, .135, .055]) * (1 + .6 * grain(q, 40, seed + 5))[:, None] * g[:, None]
    b = grain(q, 4.2, seed + 6, 4); r = np.clip((b - .10) * 5, 0, 1) * .55 + np.clip(1 - np.abs(b - .10) / .025, 0, 1) * .30; h = h * (1 - r[:, None]) + np.array([.185, .085, .045]) * r[:, None]; c[m] = h; return c
def cut(how, x, y):
    """How far a spot of a carved face is from the line of the drawing (the face runs from -1 to 1)."""
    r, a = np.hypot(x, y), np.arctan2(y, x)
    if how == 'spiral': k = .17; t = (r / k - a / TAU) % 1; return np.where((r < 1.0) & (r > .04), np.minimum(t, 1 - t) * k, 9)
    if how == 'cups': g = .5; u, v = (x / g + .5) % 1 - .5, (y / g + .5) % 1 - .5; return np.where((np.abs(x) < 1) & (np.abs(y) < 1), np.abs(np.hypot(u, v) * g - .10), 9)
    if how == 'zigzag': return np.where((np.abs(x) < 1) & (np.abs(y) < 1), np.abs(((y - .22 * np.abs(((x * 2.2) % 1) - .5) * 2) * 2.6) % 1 - .5) / 2.6, 9)
    if how == 'rings': return np.where(r < 1, np.abs((r / .2) % 1 - .5) * .2, 9)
    return np.full(len(x), 9.)


def posed(m, V, N, pose, fat):
    """A body with bones, set down in another attitude: a bone is turned by degrees (x, y, z in the world's own directions), or ('to', x, y, z): laid along that way (left is +x, ahead is +z)."""
    ours = 'hips' in m['names']
    if ours: bn = list(m['names']); at = {b: m['jp'][i] for i, b in enumerate(bn)}; W = np.zeros((len(V), len(bn))); np.add.at(W, (np.arange(len(V))[:, None], m['J']), m['W'])
    else:
        bn, at, W = I.skeleton(m); l = sum(at[b + 'L'] - at[b + 'R'] for b in ('arm', 'thigh', 'clav')) * [1, 0, 1]; l = l / np.linalg.norm(l); T = np.array([l, [0, 1, 0], np.cross(l, [0, 1, 0])]); V, N = V @ T.T, N @ T.T; at = {b: T @ p for b, p in at.items()}
    par = I.PLANTREE; R, J = {}, {}
    for b in sorted(bn, key=lambda b: depth(par, b)):
        p = par.get(b); p = p if p in bn else None; R0 = R[p] if p else np.eye(3); J[b] = J[p] + R0 @ (at[b] - at[p]) if p else at[b]; q = pose.get(b)
        R[b] = R0 if q is None else towards(R0 @ (at[NEXT[b]] - at[b]), q[1:]) @ R0 if q[0] == 'to' else turn(q) @ R0
    out, nn = np.zeros_like(V), np.zeros_like(N); W = W / (W.sum(1, keepdims=True) + 1e-9)
    for i, b in enumerate(bn):
        w = W[:, i:i + 1]
        if w.max() < 1e-4: continue
        out += w * ((V - at[b]) * fat.get(b, 1) @ R[b].T + J[b]); nn += w * (N @ R[b].T)
    return out, nn / (np.linalg.norm(nn, axis=1, keepdims=True) + 1e-9)
def towards(a, b):
    """The shortest turn that lays one direction on another."""
    a = a / np.linalg.norm(a); b = np.array(b, float); b = b / np.linalg.norm(b); v, c = np.cross(a, b), a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c + 1e-6)
def depth(par, b): n = 0; return n if par.get(b) is None else 1 + depth(par, par[b])


if __name__ == '__main__':
    import valebook, wildbook; a = sys.argv[1:]; J = 2
    for k in ('--out', '--jobs'):
        if k in a: i = a.index(k); v = a[i + 1]; del a[i:i + 2]; FG.OUT, J = (os.path.abspath(v), J) if k == '--out' else (FG.OUT, int(v))
    L = a or list(valebook.BOOK)
    if len(L) == 1: print(valebook.BOOK[L[0]]())
    else:
        from concurrent.futures import ProcessPoolExecutor, as_completed; import multiprocessing as mp
        with ProcessPoolExecutor(J, mp_context=mp.get_context('fork')) as ex:
            for q in as_completed({ex.submit(valebook.BOOK[n]): n for n in L}): print(q.result() if not q.exception() else ('BROKE', repr(q.exception())[:400]), flush=True)
