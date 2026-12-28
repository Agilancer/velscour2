"""The two arms that haul the title down: the Barbarian's own, cut from his finest model, skin and all, smoothed, shut round the ring of thorns, and then ruined (title_ruin.py says how).

    python tools/forge/title_arms.py       -> assets/ui/title/arms.bin, arms_low.bin (points, weights, joints) and arms_c / arms_n / arms_o.webp (his paint, relief, shine)

tools/forge/logo.py reads arms.bin to know where they are, so that blood falls on them and from them: after this tool, run that one. Lengths inside are his own centimetres; the hand's frame is s (wrist to fingertips), l (little finger to thumb), n (palm to back)."""
import io, json, math, os, struct, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import title_ruin as ruin
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); from tools.forge import glb
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); WHO = 'barbarian_pitborn'; K = .0365      # K: how much of the title's measure one of his centimetres is
A = lambda *v: np.array(v, float); unit = lambda v: v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-12); sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
C0, R0, BAR, FLOOR = A(0, -.62, -.42), 1.98, .056, -3.78                         # the ring of thorns, as logo.py builds it; the pool, which logo.py takes from here
# where on the ring each holds (degrees), where the elbow points from the wrist, where the shoulder lies under the blood
POSE = [dict(of='R', at=229, fore=A(-.22, -.97, .08), sh=A(.70, -.71, .02), tilt=14, lean=12), dict(of='L', at=131, fore=A(.25, -.965, .08), sh=A(-.66, -.75, .02), tilt=-14, lean=8)]      # one man: he lies under the blood with his face to us and reaches up behind the ring, his right on our left. Both hands low on the thorns, the elbows out, and the upper arms run in towards one chest (the script prints how far apart his shoulders would lie, beside what his own model measures)
HEM = 18.                                                                        # so far from the wrist the bracer is leather all round (cm); below its hem his skin is made anew as one sleeve: out from under the leather, round the elbow, down the upper arm and well under the blood
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = dict(SCALAR=1, VEC2=2, VEC3=3, VEC4=4, MAT4=16)


def turn(axis, a): x, y, z = unit(np.asarray(axis, float)); c, s, t = math.cos(a), math.sin(a), 1 - math.cos(a); return np.array([[t * x * x + c, t * x * y - s * z, t * x * z + s * y], [t * x * y + s * z, t * y * y + c, t * y * z - s * x], [t * x * z - s * y, t * y * z + s * x, t * z * z + c]])


def between(a, b): a, b = unit(a), unit(b); c = np.cross(a, b); return turn(c, math.atan2(np.linalg.norm(c), a @ b)) if np.linalg.norm(c) > 1e-9 else np.eye(3)


def spin(R, w, p, o):
    """Points p turned about o by the share w of the turn R, each by its own share: a joint that keeps its flesh."""
    a = math.acos(np.clip((np.trace(R) - 1) / 2, -1, 1))
    if a < 1e-6: return p
    ax = unit(A(R[2, 1] - R[1, 2], R[0, 2] - R[2, 0], R[1, 0] - R[0, 1])); q = p - o; c, s = np.cos(a * w)[:, None], np.sin(a * w)[:, None]; return o + q * c + np.cross(ax, q) * s + ax * (q @ ax)[:, None] * (1 - c)


def model():
    b = glb.read(f'{ROOT}/assets/models/{WHO}.glb'); l = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + l]); B = b[28 + l:]
    def acc(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = CT[a['componentType']]; n = NC[a['type']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); s = v.get('byteStride') or n * t().nbytes
        r = np.lib.stride_tricks.as_strided(np.frombuffer(B, np.uint8, offset=o)[:], (a['count'], n * t().nbytes), (s, 1)); r = np.ascontiguousarray(r).view(t); return r.astype(float) / np.iinfo(t).max if a.get('normalized') else r.astype(float)
    p = j['meshes'][0]['primitives'][0]; at = {k: acc(i) for k, i in p['attributes'].items()}; ix = acc(p['indices']).astype(int).ravel(); nm = [j['nodes'][k]['name'] for k in j['skins'][0]['joints']]; ib = acc(j['skins'][0]['inverseBindMatrices']).reshape(-1, 4, 4)
    ims = []
    for i in j['images']: v = j['bufferViews'][i['bufferView']]; ims.append(Image.open(io.BytesIO(B[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']])).convert('RGB'))
    s, c = next(k['extras'] for k in j['nodes'] if k.get('extras'))['whole']; return at, ix[s:s + c].reshape(-1, 3), {m: np.linalg.inv(ib[i].T)[:3, 3] * 100 for i, m in enumerate(nm)}, nm, ims


def weld(P): _, q = np.unique(np.round(P, 3), axis=0, return_inverse=True); return q.ravel()


def smooth(P, F):
    """Normals of the welded surface, one to a place."""
    q = weld(P); t = P[F]; n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]); o = np.zeros((q.max() + 1, 3)); [np.add.at(o, q[F[:, k]], n) for k in range(3)]; return unit(o)[q]


def finer(D, F, want):
    """Splits every edge `want(length, bend, middle)` asks for, and rounds it: the new point lies on the curve through both ends, not on the chord. Both sides of an edge decide alike, so nothing tears."""
    P = D['P']; N = smooth(P, F); q = weld(P); E = np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); u, inv = np.unique(E, axis=0, return_inverse=True); inv = inv.ravel().reshape(3, -1).T; a, b = P[u[:, 0]], P[u[:, 1]]; e = b - a; ln = np.linalg.norm(e, axis=1); na, nb = N[u[:, 0]], N[u[:, 1]]; bend = np.degrees(np.arccos(np.clip((na * nb).sum(1), -1, 1))); mid = (a + b) / 2
    cut = want(ln, bend, mid); key = np.sort(q[u], 1); _, k = np.unique(key, axis=0, return_inverse=True); k = k.ravel(); any_ = np.zeros(k.max() + 1, bool); np.logical_or.at(any_, k, cut); cut = any_[k]
    off = -((e * na).sum(1)[:, None] * na - (e * nb).sum(1)[:, None] * nb) / 8 * (1 - sst(70, 110, bend))[:, None]; m = np.linalg.norm(off, axis=1); off *= np.minimum(1, .16 * ln / (m + 1e-9))[:, None]
    new = np.full(len(u), -1); new[cut] = len(P) + np.arange(cut.sum()); c = u[cut]; O = {k: np.concatenate([v, (v[c[:, 0]] + v[c[:, 1]]) / 2]) for k, v in D.items()}; O['P'][len(P):] = (mid + off)[cut]; O['N'] = unit(O['N']); O['n'] = unit(O['n']) if 'n' in O else O['N']
    ab, bc, ca = new[inv[:, 0]], new[inv[:, 1]], new[inv[:, 2]]; x, y, z = F.T; G = []
    for t in range(8):
        w = ((ab >= 0) * 1 + (bc >= 0) * 2 + (ca >= 0) * 4) == t
        if not w.any(): continue
        g = lambda *T: [np.column_stack([v[w] for v in f]) for f in T]
        G += {0: lambda: g((x, y, z)), 1: lambda: g((x, ab, z), (ab, y, z)), 2: lambda: g((x, y, bc), (x, bc, z)), 4: lambda: g((x, y, ca), (ca, y, z)), 3: lambda: g((ab, y, bc), (x, ab, bc), (x, bc, z)), 6: lambda: g((bc, z, ca), (x, y, bc), (x, bc, ca)), 5: lambda: g((x, ab, ca), (ab, y, z), (ab, z, ca)), 7: lambda: g((x, ab, ca), (ab, y, bc), (ca, bc, z), (ab, bc, ca))}[t]()
    return O, np.concatenate(G)


def clip(D, F, f):
    """Keeps what lies where f < 0 and cuts the triangles on the border through."""
    s = f[F]; inn = s < 0; k = inn.sum(1); G = [F[k == 3]]; n = len(D['P']); add = []
    def on(a, b): nonlocal n; t = f[a] / (f[a] - f[b]); add.append({x: v[a] * (1 - t)[:, None] + v[b] * t[:, None] for x, v in D.items()}); n += len(a); return np.arange(n - len(a), n)
    for want in (1, 2):
        w = k == want; q = F[w]; c = (inn[w] if want == 1 else ~inn[w]).argmax(1); q = np.column_stack([q[np.arange(len(q)), (c + i) % 3] for i in range(3)])
        if len(q): p1, p2 = on(q[:, 0], q[:, 1]), on(q[:, 0], q[:, 2]); G += [np.column_stack([q[:, 0], p1, p2])] if want == 1 else [np.column_stack([p1, q[:, 1], q[:, 2]]), np.column_stack([p1, q[:, 2], p2])]
    F = np.concatenate(G); u = np.unique(F); m = np.full(n, -1); m[u] = np.arange(len(u)); return {x: np.concatenate([v] + [a[x] for a in add])[u] for x, v in D.items()}, m[F]


def frames(C, back):
    """Along a line: its own direction, its back (nearest to `back`) and its side."""
    T = unit(np.gradient(C, axis=0)); N = back - T * (back * T).sum(1, keepdims=True); N = unit(N); return T, N, np.cross(T, N)


class Finger:
    """One finger of his, made anew with clean loops: rays from its middle line find his skin, and what they find is kept as a radius to every (way along, way round). His paint is baked to it, so that it can be bent and never tears."""
    gone = 1; NU, NT = 40, 24; TILE = (128, 96)                                       # measured this finely; built more coarsely
    def __init__(s, C, back, half, src, whole, most=2.6, limb=False):
        s.L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; s.C = C; s.Fr = frames(C, back); s.src = src; tri = src['P'][src['F']]; s.half = half; s.name = whole; s.limb = limb
        if limb: s.NU, s.NT, s.TILE = 62, 48, (360, 320)
        a = np.linspace(0, 1, s.NU); th = np.linspace(0, 2 * math.pi, s.NT, endpoint=False); o, d, lat = s.rays(a, th); R = np.zeros(o.shape[:2]); e1, e2 = tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]; nf = np.cross(e1, e2)
        for i in range(s.NU):
            for j in range(s.NT):
                D, O = d[i, j], o[i, j]; h = np.cross(D, e2); de = (e1 * h).sum(1); ok = abs(de) > 1e-9; inv = np.where(ok, 1 / np.where(ok, de, 1), 0); q = O - tri[:, 0]; u = (q * h).sum(1) * inv; g = np.cross(q, e1); v = g @ D * inv; t = (e2 * g).sum(1) * inv; hit = ok & (u > -1e-4) & (v > -1e-4) & (u + v < 1.0001) & (t > .25) & (nf @ D > 0); lim = min(half / max(abs(lat[i, j]), 1e-3), most if limb or a[i] > .3 else 2.6); R[i, j] = min(t[hit].min() if hit.any() else np.nan if limb else lim, lim)
        if limb:                                                # where straps and leather sat there is no skin: it goes on as it is round about, and under the leather it keeps clear of it
            has = ~np.isnan(R); e = max(k for k in range(s.NU) if has[k].mean() > .3); s.way = np.where(a > a[e], np.maximum(2 * a[e] - a, .3), a); g = np.where(has, R, np.nanmean(R)); lid = src['lid'](o, d)
            for _ in range(400): u = np.pad(g, ((1, 1), (0, 0)), mode='edge'); n_ = (u[:-2] + u[2:] + np.roll(g, 1, 1) + np.roll(g, -1, 1)) / 4; g = np.where(has, R, n_)
            x = s.cm(a); g = nd.gaussian_filter(g, (1.1, 1.2), mode=('nearest', 'wrap')); g = np.minimum(g, lid - .9); s.R = nd.gaussian_filter(g, (.7, .7), mode=('nearest', 'wrap')) + (np.maximum(x - 27, 0) * .05)[:, None]; return
        s.R = nd.gaussian_filter(R, (.8, .8), mode=('nearest', 'wrap')); s.R = s.R * .5 + R * .5
    def cm(s, a): return np.interp(a, [0, .8, 1], [0, 41, s.L[-1]])                    # the sleeve: how far from its upper end
    def at(s, a, C=None, Fr=None):
        """Middle, direction, back and side at the ways along a (0 root .. 1 tip; the last part turns over the fingertip)."""
        C = s.C if C is None else C; Fr = Fr or s.Fr; end = s.L[-1] * s.gone - 1.15; u = np.minimum(a / .86, 1) * end if not s.limb else s.cm(a); f = lambda X: np.column_stack([np.interp(u, s.L, X[:, k]) for k in range(3)]); return f(C), unit(f(Fr[0])), unit(f(Fr[1])), unit(f(Fr[2])), np.clip((a - .86) / .14, 0, 1) * math.pi / 2 * (not s.limb)
    def rays(s, a, th, C=None, Fr=None):
        c, T, N, B, tilt = s.at(a, C, Fr); ct, st = np.cos(th)[None, :, None], np.sin(th)[None, :, None]; side = N[:, None] * ct + B[:, None] * st; k = tilt[:, None, None]; return np.repeat(c[:, None], len(th), 1), side * np.cos(k) + T[:, None] * np.sin(k), np.cos(tilt)[:, None] * np.sin(th)[None]
    def points(s, a, th, C=None, Fr=None):
        o, d, _ = s.rays(a, th, C, Fr); g = nd.map_coordinates(np.pad(s.R, ((0, 0), (2, 3)), mode='wrap'), np.meshgrid(a * (s.NU - 1), th / (2 * math.pi) * s.NT + 2, indexing='ij'), order=1); return o + d * g[..., None]
    def skin(s):
        """His paint, shine and relief on this finger, as three little pictures: along runs to the right, round runs down, the seam is on the belly."""
        w, h = s.TILE; a = np.clip((np.arange(w) - 3.5) / (w - 8), 0, 1); th = ((np.arange(h) + .5 - 4) / (h - 8)) * 2 * math.pi + math.pi; P = s.points(a, th % (2 * math.pi)); Q = P if not s.limb else s.points(np.interp(a, np.linspace(0, 1, s.NU), s.way), th % (2 * math.pi)); _, i = s.src['skin' if s.limb else 'tree'].query(Q.reshape(-1, 3)); f, b = (s.src[k][s.src['bare']][i] if s.limb else s.src[k][i] for k in 'fb'); at = lambda X: (X[s.src['F'][f]] * b[..., None]).sum(1); uv = at(s.src['uv']); out = []
        for im in s.src['ims']: n = im.shape[0]; out.append(np.stack([nd.map_coordinates(im[..., k], [uv[:, 1] * n - .5, uv[:, 0] * n - .5], order=1, mode='nearest') for k in range(3)], -1))
        N = unit(at(s.src['N'])); T = at(s.src['T'][:, :3]); T = unit(T - N * (T * N).sum(1, keepdims=True)); B = np.cross(N, T) * np.sign(at(s.src['T'][:, 3:])); t = out[2] / 127.5 - 1; W = unit(T * t[:, :1] + B * t[:, 1:2] + N * np.maximum(t[:, 2:], .2))
        du = np.gradient(P, axis=1 - 1); dv = np.gradient(P, axis=1); n = unit(np.cross(du, dv)); mid = s.at(a)[0][:, None]; n = np.where(((P - mid) * n).sum(-1, keepdims=True) < 0, -n, n); n = nd.gaussian_filter(n, (1, 1, 0)); n = unit(n).reshape(-1, 3); Tn = du.reshape(-1, 3); Tn = unit(Tn - n * (Tn * n).sum(1, keepdims=True)); Bn = -dv.reshape(-1, 3); Bn = unit(Bn - n * (Bn * n).sum(1, keepdims=True) - Tn * (Bn * Tn).sum(1, keepdims=True)); out[2] = np.column_stack([(W * Tn).sum(1), (W * Bn).sum(1), np.maximum((W * n).sum(1), .25)]); out[2] = (unit(out[2]) + 1) * 127.5
        if s.limb: out[2] = np.tile(A(127.5, 127.5, 255), (w * h, 1))
        return [Image.fromarray(np.clip(o, 0, 255).astype(np.uint8).reshape(w, h, 3).transpose(1, 0, 2)) for o in out]
    def build(s, C, back, low):
        nu, nt = ((16, 10) if low else (26, 14)) if not s.limb else (0, 24) if low else (0, 56); a = np.r_[np.linspace(0, .86, nu - (3 if low else 5)), np.linspace(.86, 1, 4 if low else 6)[1:]] if not s.limb else np.r_[np.linspace(0, .8, 24 if low else 50), np.linspace(.8, 1, 4)[1:]]; th = np.linspace(0, 2 * math.pi, nt + 1) + math.pi; P = s.points(a, th % (2 * math.pi), C, frames(C, back)); w, h = s.TILE; uv = np.stack(np.meshgrid((a * (w - 8) + 4) / w, (np.linspace(0, 1, nt + 1) * (h - 8) + 4) / h, indexing='ij'), -1); n = len(a); i = np.arange((n - 1) * (nt + 1)).reshape(n - 1, nt + 1)[:, :-1].ravel(); F = np.concatenate([np.column_stack([i, i + nt + 1, i + 1]), np.column_stack([i + 1, i + nt + 1, i + nt + 2])]); P = P.reshape(-1, 3); c = np.repeat(s.at(a, C, frames(C, back))[0], nt + 1, 0); t = P[F]; q = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]); F = F if (((t.mean(1) - c[F].mean(1)) * q).sum() > 0) == (np.linalg.det(FR) > 0) else F[:, ::-1]; return dict(P=P, uv=uv.reshape(-1, 2), F=F, x=np.column_stack([np.full(len(P), 3. if s.limb else 1.), np.full(len(P), {'finger%d' % j: j for j in range(4)}.get(s.name, 4)), np.repeat(a, nt + 1), np.tile(th, n)]))


def mids(H, lo, hi, s0, thick):
    """The middle line of the finger between two borders: half way between back and belly, slice by slice, bent as it is bent."""
    w = (H[:, 1] > lo) & (H[:, 1] < hi) & (H[:, 0] > s0 - 1.5); q = H[w]; m = (lo + hi) / 2; end = q[q[:, 0] > q[:, 0].max() - 1.6].mean(0); r = q[(abs(q[:, 0] - s0) < 1.5)]; line = np.linspace(A(s0, m, r[:, 2].max() - thick), end, 12)
    for _ in range(25):
        T, N, B = frames(line, np.repeat(A(.3, 0, 1)[None], 12, 0)); i = np.linalg.norm(q[:, None] - line[None], axis=2).argmin(1); new = line.copy()
        for k in range(1, 12):
            z = q[abs(i - k) <= 1]
            if len(z) > 4: h = (z - line[k]) @ N[k]; new[k] = line[k] + N[k] * np.clip(h.max() - thick, -.6, .6) * .6; b = (z - line[k]) @ B[k]; new[k] += B[k] * np.clip((np.percentile(b, 92) + np.percentile(b, 8)) / 2, -.3, .3) * .4
        line = new; line[1:-1] = line[1:-1] * .5 + (line[:-2] + line[2:]) * .25
    g = np.r_[0, np.cumsum(np.linalg.norm(np.diff(line, axis=0), axis=1))]; tip = max(((q - line[-1]) @ unit(line[-1] - line[-2])).max(), 0); line = np.vstack([line, line[-1] + unit(line[-1] - line[-2]) * max(tip, .2)]); g = np.r_[g, g[-1] + max(tip, .2)]; u = np.linspace(0, g[-1], 80); return nd.gaussian_filter1d(np.column_stack([np.interp(u, g, line[:, k]) for k in range(3)]), 4, axis=0, mode='nearest')


def close(C, c, bar, belly, palm, loose):
    """The three joints of a finger, tried out: as tight on the bar as may be, through neither the iron nor the palm."""
    L = np.linalg.norm(np.diff(C, axis=0), axis=1).sum(); n = len(C); u = np.linspace(0, 1, n); joints = (.07, .43, .735); best = None; d0 = unit(C[8] - C[0]); ph0 = min(math.atan2(d0[2], d0[0]), 0) * .5; J = [sst(j - .07, j + .07, u) for j in joints]
    for a in range(0, 90, 5):
        for b in range(40, 118, 6):
            for e in range(20, 90, 6):
                ph = ph0 - np.radians(a * J[0] + b * J[1] + e * J[2]); p = np.column_stack([np.cos(ph), np.sin(ph)]) * L / (n - 1); p = C[0][[0, 2]] + np.vstack([[0, 0], np.cumsum(p[:-1], axis=0)]); d = np.linalg.norm(p - c, axis=1) - bar - belly; f = u > .10; low = (p[:, 0] < C[0][0] + 1) & (u > .5); pen = np.maximum(-d[f] - .12, 0).max() * 9 + np.maximum(p[low, 1] - (palm - belly * .8), 0).max(initial=0) * 5 + np.maximum(d[f], 0).mean() * 1.6 + abs(d[(u > .6)] - loose).mean() * .5
                if best is None or pen < best[0]: best = (pen, a, b, e, p, ph)
    _, a, b, e, p, ph = best; print('    bends', a, b, e, 'left over %.2f' % best[0]); return np.column_stack([p[:, 0], C[:, 1], p[:, 1]]), np.column_stack([-np.sin(ph), 0 * ph, np.cos(ph)])


def goes_on(X, F, D, wr, el, sh, ims):
    """All of the arm that is skin, made anew as one sleeve: measured on the arm as it is bent, from a middle line that takes the elbow in a curve."""
    global FR; FR = np.eye(3); f0, s0 = unit(el - wr), unit(sh - el); tri = X[F]; ar = np.linalg.norm(np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]), axis=1); rng = np.random.default_rng(5); f = rng.choice(len(F), 260000, p=ar / ar.sum()); q = rng.random((len(f), 2)); q = np.where(q.sum(1, keepdims=True) > 1, 1 - q, q); bc = np.column_stack([1 - q.sum(1), q]); pts = (tri[f] * bc[..., None]).sum(1); up = (D['w'][F[f], 2] > .5).all(1); bare = D['skin'][F[f], 0].min(1) > .6
    def middle(o, ax, m):                                      # the middle of the flesh there, as a circle laid through it
        e1 = unit(np.cross(ax, A(.2, .1, 1))); e2 = np.cross(ax, e1); a, b = (pts[m] - o) @ e1, (pts[m] - o) @ e2; u, v, k = np.linalg.lstsq(np.column_stack([2 * a, 2 * b, np.ones(len(a))]), a * a + b * b, rcond=None)[0]; print('    round %.1f, its middle %.1f off the bone' % (math.sqrt(k + u * u + v * v), math.hypot(u, v))); return o + e1 * u + e2 * v
    x0, x1 = (pts - wr) @ f0, (pts - el) @ s0; a, b = middle(wr, f0, ~up & (x0 > 20) & (x0 < 25)), middle(el, s0, up & (x1 > 8) & (x1 < 20)); M = np.column_stack([f0, -s0]); u, v = np.linalg.lstsq(M, b - a, rcond=None)[0]; k = (a + f0 * u + b + s0 * v) / 2; C = np.vstack([a + f0 * HEM + (k - a - f0 * HEM) * np.linspace(0, 1, 60)[:, None], k + (b + s0 * 58 - k) * np.linspace(0, 1, 260)[1:, None]]); g = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; t = np.linspace(0, g[-1], 400); C = np.column_stack([np.interp(t, g, C[:, i]) for i in range(3)]); C = nd.gaussian_filter1d(C, 5.2 / (t[1] - t[0]), axis=0, mode='nearest')
    sk = D['skin'][F, 0].min(1) > .6; S_, L_ = F[sk], F[~sk & (((X[F].mean(1) - wr) @ f0) < 27) & (D['w'][F, 2] < .5).all(1)]; lt = X[L_]; lc = cKDTree(np.concatenate([lt.mean(1), lt[:, 0], (lt[:, 0] + lt[:, 1]) / 2, (lt[:, 1] + lt[:, 2]) / 2]))
    def lid(o, d):                                             # how far out the leather lies above each place
        r = np.arange(4, 13, .25); q = o[..., None, :] + d[..., None, :] * r[:, None]; h = lc.query(q.reshape(-1, 3))[0].reshape(q.shape[:-1]) < .8; return np.where(h.any(-1), r[h.argmax(-1)], 99.)
    fi = np.nonzero(sk)[0]; m = np.full(len(F), -1); m[fi] = np.arange(len(fi)); w = bare & (m[f] >= 0); src = dict(P=X, F=S_, uv=D['uv'], N=smooth(X, F), T=np.column_stack([np.tile(s0, (len(X), 1)), np.ones(len(X))]), tree=None, f=m[f], b=bc, ims=ims, bare=w, skin=cKDTree(pts[w]), lid=lid); return Finger(C, np.repeat(A(.02, .03, 1)[None], len(C), 0), 99, src, 'arm', 13., True)


def hand(H, F, D, S, ims):
    """His four fingers and thumb, measured and shut round the bar. Gives them, where the bar goes, and what of the old hand must go."""
    bar = BAR / K; KN = 12.2; b = (-6.6, -3.0, 0., 3.2, 6.9) if S == 'L' else (-6.6, -3.0, .3, 3.6, 7.0); tri = H[F]; ar = np.linalg.norm(np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]), axis=1); keep = ar > 0; rng = np.random.default_rng(3); f = rng.choice(np.nonzero(keep)[0], 300000, p=ar[keep] / ar[keep].sum()); q = rng.random((len(f), 2)); q = np.where(q.sum(1, keepdims=True) > 1, 1 - q, q); bc = np.column_stack([1 - q.sum(1), q]); pts = (tri[f] * bc[..., None]).sum(1)
    src = dict(P=H, F=F if np.linalg.det(FR) > 0 else F[:, ::-1], uv=D['uv'], N=D['N'] @ FR, T=np.column_stack([D['T'][:, :3] @ FR, D['T'][:, 3:] * np.sign(np.linalg.det(FR))]), tree=cKDTree(pts), f=f, b=bc, ims=ims); th_ = lambda X: ((X - A(7.6, 6.0, -1.4)) @ THUMB / 11.6, np.linalg.norm(np.cross(X - A(7.6, 6.0, -1.4), THUMB), axis=1))
    t, off = th_(pts); isth = (pts[:, 1] > 6.6) & (off < 3.4) & (t > -.1); palm = np.percentile(pts[(pts[:, 0] > 9) & (pts[:, 0] < 12) & (abs(pts[:, 1]) < 4)][:, 2], 4); c = A(KN + 3.2, palm + 2.3); out = []
    for k in range(4): C = mids(pts[~isth], b[k], b[k + 1], KN, 1.55); fg = Finger(C, np.repeat(A(.3, 0, 1)[None], len(C), 0), (b[k + 1] - b[k]) / 2 + .10, src, 'finger%d' % k, (1.62, 1.9, 1.95, 1.9)[k]); fg.C1, fg.b1 = close(C, c, bar, 1.45, palm, (.1, .0, .0, .15)[k]); out.append(fg); ruin.bare(fg, 0 if S == POSE[0]['of'] else 1)
    # the thumb comes round the other way and lies over the first two fingers
    q = pts[isth]; tt = t[isth]; C = np.array([q[abs(tt - v) < .07].mean(0) if (abs(tt - v) < .07).sum() > 20 else [np.nan] * 3 for v in np.linspace(.12, tt.max() - .05, 10)]); C = C[~np.isnan(C[:, 0])]; C = nd.gaussian_filter1d(C, 1, axis=0, mode='nearest'); C = np.vstack([C[0] - unit(C[2] - C[0]) * 1.5, C, C[-1] + unit(C[-1] - C[-3]) * .9]); g = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; C = np.column_stack([np.interp(np.linspace(0, g[-1], 80), g, C[:, i]) for i in range(3)]); C = nd.gaussian_filter1d(C, 4, axis=0, mode='nearest'); fg = Finger(C, np.repeat(A(.1, 1, .5)[None], 80, 0), 2.6, src, 'thumb'); mid = out[2].C1; low = mid[:, 2].min()
    B = np.array([C[0], C[0] + A(3.4, .8, -2.6), A(c[0] - 1.2, 5.0, low - 2.0), A(c[0] + 1.55, 1.5, low - 1.6)]); v = np.linspace(0, 1, 200)[:, None]; Z = B[0] * (1 - v) ** 3 + 3 * B[1] * v * (1 - v) ** 2 + 3 * B[2] * v * v * (1 - v) + B[3] * v ** 3; g = np.r_[0, np.cumsum(np.linalg.norm(np.diff(Z, axis=0), axis=1))]; print('    thumb long %.1f, its way %.1f' % (fg.L[-1], g[-1])); u = np.linspace(0, min(g[-1], fg.L[-1] * 1.06), 80); fg.C1 = np.column_stack([np.interp(u, g, Z[:, i]) for i in range(3)]); ax = np.column_stack([np.full(80, c[0]), fg.C1[:, 1] * .3, np.full(80, c[1])]); fg.b1 = unit(fg.C1 - ax); out.append(fg)
    t, off = th_(H); tz = (H[:, 1] > 6.3) & (off < 3.6) & (H[:, 0] > 7); cut = np.where(tz, np.maximum((t - .30) * 11.6, H[:, 0] - 13.4), H[:, 0] - 13.4); return out, c, cut


THUMB = unit(A(10.8, 3.4, -3.0)); FR = None; HANDS = {}; LIMB = {}


def arm(T, low):
    S = T['of']; out = -1 if T['at'] > 180 else 1
    at, F, pos, nm, ims = MODEL; J = at['JOINTS_0'].astype(int); W = at['WEIGHTS_0']; wt = lambda *b: (W * np.isin(J, [nm.index(x + S) for x in b])).sum(1); P = at['POSITION'] * 100; own = wt('arm', 'fore', 'hand', 'fing', 'tip'); F = F[(own[F] > .5).all(1)]
    q = weld(P); g = q[F]; n, lab = connected_components(coo_matrix((np.ones(len(g) * 3), (np.r_[g[:, 0], g[:, 1], g[:, 2]], np.r_[g[:, 1], g[:, 2], g[:, 0]])), (q.max() + 1,) * 2), directed=False); big = np.bincount(lab[g[:, 0]]).argmax(); F = F[lab[g[:, 0]] == big]
    u = np.unique(F); m = np.full(len(P), -1); m[u] = np.arange(len(u)); F = m[F]; hd = wt('hand', 'fing', 'tip')[u]; fo = wt('fore')[u]; ua = wt('arm')[u]; z = hd + fo + ua; D = dict(P=P[u], N=at['NORMAL'][u], uv=at['TEXCOORD_0'][u], T=at['TANGENT'][u], w=np.column_stack([hd, fo, ua]) / z[:, None]); wr, el, sh = (pos[k + S] for k in ('hand', 'fore', 'arm'))
    d = unit(pos['fing' + S] - wr)
    D['w'] = np.column_stack([1 - (f_ := sst(-2.4, 2.4, (D['P'] - wr) @ unit(el - wr))), f_ - (u_ := sst(-5.5, 5.5, (D['P'] - el) @ unit(unit(sh - el) + unit(el - wr)))) * f_, u_ * f_])
    lat = A(-.49, .2, .85) if S == 'L' else A(.56, .2, .8); lat = unit(lat - d * (lat @ d)); dor = np.cross(d, lat) * (-1 if S == 'L' else 1); fr = np.column_stack([d, lat, dor])
    # what of the arm is painted as armour goes: only bare skin stays above the elbow
    px = np.clip((D['uv'] * ims[0].width).astype(int), 0, ims[0].width - 1); col = nd.uniform_filter(np.asarray(ims[0], float), (9, 9, 1))[px[:, 1], px[:, 0]]; D['skin'] = ((col[:, 0] > 105) & (col[:, 0] > col[:, 2] * 1.22)).astype(float)[:, None]; up_ = (D['P'] - el) @ unit(sh - el); F = F[~((up_[F].min(1) > 3) & (D['skin'][F, 0].min(1) < .5))]; q = weld(D['P']); g = q[F]; _, lab = connected_components(coo_matrix((np.ones(len(g) * 3), (np.r_[g[:, 0], g[:, 1], g[:, 2]], np.r_[g[:, 1], g[:, 2], g[:, 0]])), (q.max() + 1,) * 2), directed=False); F = F[lab[g[:, 0]] == np.bincount(lab[g[:, 0]]).argmax()]; D['isl'] = connected_components(coo_matrix((np.ones(len(F) * 3), (np.r_[F[:, 0], F[:, 1], F[:, 2]], np.r_[F[:, 1], F[:, 2], F[:, 0]])), (len(D['P']),) * 2), directed=False)[1][:, None].astype(float)
    global FR; FR = fr; ia = [np.asarray(i, float) for i in ims]; HANDS[S] = HANDS.get(S) or hand((D['P'] - wr) @ fr, F, D, S, ia); fingers, c, gone = HANDS[S]; D, F = clip(D, F, gone)
    # where it was joined to the armour it is open: each rim is drawn together to a point a little inside
    q = weld(D['P']); e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); k_ = np.sort(q[e], 1); _, iv, ct = np.unique(k_, axis=0, return_inverse=True, return_counts=True); rim = e[ct[iv.ravel()] == 1]
    if len(rim): m = q.max() + 1; _, lb = connected_components(coo_matrix((np.ones(len(rim)), (q[rim[:, 0]], q[rim[:, 1]])), (m, m)), directed=False); lb = lb[q[rim[:, 0]]]
    for k in np.unique(lb) if len(rim) else ():
        r_ = rim[lb == k]; v = np.unique(r_); mid = D['P'][v].mean(0); inn = unit(el - sh) * 3.0 * (np.ptp(D['P'][v], axis=0).max() > 6)
        if len(r_) < 3 or (mid - el) @ unit(sh - el) > 5: continue
        n0 = len(D['P']); add = {kk: vv[r_].reshape(-1, vv.shape[1]) for kk, vv in D.items()}; tip = {kk: vv[r_].mean(1) for kk, vv in D.items()}; tip['P'] = np.repeat((mid + inn)[None], len(r_), 0); D = {kk: np.concatenate([D[kk], add[kk], tip[kk]]) for kk in D}; j_ = np.arange(len(r_)); F = np.concatenate([F, np.column_stack([n0 + 2 * j_ + 1, n0 + 2 * j_, n0 + 2 * len(r_) + j_])]); print('   closed a rim of', len(r_), 'at', (mid - el).round(1))
    for a, b, be_ in ((3.6, 1.6, 12), (2.6, 1.2, 14)) if not low else ((5.0, 2.8, 22),): D, F = finer(D, F, lambda ln, be, mi: (ln > a) | (ln > b) & (be > be_))
    X = D['P']; geo0 = smooth(X, F)
    # the elbow first, then the wrist, then the whole of it to its place on the ring; the fingers before anything
    a = math.radians(T['at']); o = A(math.sin(a), math.cos(a), 0); hold = C0 + o * R0; up = turn(A(0, 0, 1), math.radians(T['tilt'])) @ -o; le = math.radians(T['lean']); up, back = up * math.cos(le) + A(0, 0, 1) * math.sin(le), -A(0, 0, 1) * math.cos(le) + up * math.sin(le); si = np.cross(up, back) * (1 if S == 'L' else -1); M = np.column_stack([up, si, back]) @ fr.T
    if np.linalg.det(M) < 0: raise SystemExit('the hand is inside out')
    fd = M @ (el - wr); RF = between(fd, T['fore']); ud = RF @ M @ (sh - el); hinge0 = np.cross(RF @ fd, ud); RU = between(ud, T['sh']); print(S, 'wrist bends %.0f' % math.degrees(math.acos((np.trace(RF) - 1) / 2)), 'elbow %.0f more' % math.degrees(math.acos((np.trace(RU) - 1) / 2)), 'open %.0f' % math.degrees(math.acos(unit(-T['fore']) @ unit(T['sh']))), 'its own hinge', unit(hinge0).round(2), 'asked', unit(np.cross(T['fore'], T['sh'])).round(2))
    X = X @ M.T; w0, e0, s0 = M @ wr, M @ el, M @ sh; wu, wf = D['w'][:, 2], D['w'][:, 1] + D['w'][:, 2]; RU_ = RF.T @ RU @ RF; X = spin(RU_, wu, X, e0); X = spin(RF, wf, X, w0); e1 = w0 + RF @ (e0 - w0); s1 = e1 + RU @ RF @ (s0 - e0); LIMB[S] = LIMB.get(S) or goes_on(X, F, D, w0, e1, s1, ia)
    # of his own mesh the hand and the leather stay, to the hem; what hung on the rest of straps and buckles is gone with it
    q = weld(X); sk = np.bincount(q, D['skin'][:, 0]) / np.bincount(q); E = np.unique(np.sort(q[np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]])], 1), axis=0); dg = np.bincount(E.ravel(), minlength=len(sk)) + 1e-9
    for _ in range(4): sk = sk * .4 + .6 * (np.bincount(E[:, 0], sk[E[:, 1]], len(sk)) + np.bincount(E[:, 1], sk[E[:, 0]], len(sk))) / dg
    x = (X - w0) @ unit(e1 - w0); D, F = clip(dict(D, P=X, g0=geo0, g1=smooth(X, F)), F, np.maximum(np.minimum(x - HEM, np.maximum((sk[q] - .5) * 8, x - 25.5)), (D['w'][:, 2] - .5) * 9)); q = weld(D['P']); g = q[F]; _, lab = connected_components(coo_matrix((np.ones(len(g) * 3), (np.r_[g[:, 0], g[:, 1], g[:, 2]], np.r_[g[:, 1], g[:, 2], g[:, 0]])), (q.max() + 1,) * 2), directed=False); n_ = np.bincount(lab[g[:, 0]]); F = F[n_[lab[g[:, 0]]] > 60]; X, geo0, geo1 = D['P'], D.pop('g0'), D.pop('g1'); wu = D['w'][:, 2]
    ctr = M @ (wr + fr @ A(c[0], 0, c[1])); mv = lambda p: (p - ctr) * K + hold; X, w1, e1, s1 = mv(X), mv(w0), mv(e1), mv(s1)
    # the shading turns with the surface: M, and after it whatever the joints did
    G0 = geo0 @ M.T; N = D['N'] @ M.T; ax = np.cross(G0, geo1); sn = np.linalg.norm(ax, axis=1, keepdims=True); cs = (G0 * geo1).sum(1, keepdims=True); k = ax / (sn + 1e-9); N = N * cs + np.cross(k, N) * sn + k * (k * N).sum(1, keepdims=True) * (1 - cs); N = unit(N)
    t = X[F]; uv = D['uv']; U = uv[F]; e, f_ = t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]; du, dv = U[:, 1] - U[:, 0], U[:, 2] - U[:, 0]; r = du[:, 0] * dv[:, 1] - dv[:, 0] * du[:, 1]; r = np.where(abs(r) < 1e-14, 1e-14, r); tg = (e * dv[:, 1:] - f_ * du[:, 1:]) / r[:, None]; bt = (f_ * du[:, :1] - e * dv[:, :1]) / r[:, None]; Tn = np.zeros_like(X); Bn = np.zeros_like(X); ar = np.linalg.norm(np.cross(e, f_), axis=1)[:, None]
    for i in range(3): np.add.at(Tn, F[:, i], unit(tg) * ar); np.add.at(Bn, F[:, i], unit(bt) * ar)
    Tn = unit(Tn - N * (Tn * N).sum(1, keepdims=True)); sg = np.where((np.cross(N, Tn) * Bn).sum(1) > 0, -1., 1.)
    # finer where the wounds will be, so that the flesh can move
    B = dict(P=X / K, N=N, T=np.column_stack([Tn, sg]), uv=uv, w=np.column_stack([D['w'], 0 * wu]), x=np.zeros((len(X), 4)), isl=D['isl']); ix = 0 if T is POSE[0] else 1; FR = np.eye(3); fg = LIMB[S]; sl = fg.build(fg.C, fg.Fr[1], low); sl['P'] = mv(sl['P']); Lm = ruin.Limbs(dict(wrist=w1, elbow=e1, shoulder=s1), K, ix).broken(np.vstack([X, sl['P']]) / K)
    def near(P, m=.8): b, *_ = ruin.wounds(Lm, P, np.zeros((len(P), 4)), np.ones(len(P)), False); return b
    for a in ((1.5, .75) if not low else (2.0,)): h_ = near(B['P']); B, F = finer(dict(B, h=h_[:, None]), F, lambda ln, be, mi: (ln > a) & (mi[:, 2] - Lm.J[1][2] > -4) & (abs(near(mi)) > .22)); B.pop('h')
    bed = None
    if ix == 0:                                                # the torn forearm: leather and skin are cut out along the wound, and under the hole lies a bed of flesh of its own
        V = np.vstack([B['P'], sl['P'] / K]); B, F = clip(B, F, ruin.gash(Lm, B['P'])[0] - .08); g = clip(dict(P=sl['P'], uv=sl['uv'], x=sl['x']), sl['F'], ruin.gash(Lm, sl['P'] / K)[0] - .08); sl = dict(g[0], F=g[1]); bed = ruin.bed(Lm, V, low)
    X, N, uv = B['P'] * K, B['N'], B['uv']
    body = dict(P=X, N=N, T=B['T'], uv=uv, w=B['w'], x=B['x'], isl=B['isl'], F=F, wrist=w1, elbow=e1, shoulder=s1, hold=hold, burst=Lm.E * K, lets=[], tiles=[])
    FR = fr
    for fg in fingers:
        g = fg.build(fg.C1, fg.b1, low); p = mv((wr + g['P'] @ fr.T) @ M.T); n = smooth(p, g['F']); body['tiles'].append((dict(P=p, N=n, uv=g['uv'], F=g['F'], w=np.column_stack([np.tile(A(1, 0, 0), (len(p), 1)), sst(.03, .55, g['x'][:, 2]) * (fg.name != 'thumb')]), x=g['x']), fg.skin()))
    p = sl['P']; u_ = sst(-5.5, 5.5, (p - e1) @ unit(unit(s1 - e1) + unit(e1 - w1)) / K); body['tiles'].append((dict(P=p, N=smooth(p, sl['F']), uv=sl['uv'], F=sl['F'], w=np.column_stack([0 * u_, 1 - u_, u_, 0 * u_]), x=sl['x']), LIMB[S].skin()))
    if bed: body['tiles'].append((dict(P=bed[0] * K, N=smooth(bed[0], bed[2]), uv=bed[1], F=bed[2], w=np.tile(A(0, 1, 0, 0), (len(bed[0]), 1)), x=np.tile(A(4, 0, 0, 0), (len(bed[0]), 1))), [Image.new('RGB', (208, 112), c) for c in ((0, 0, 0), (255, 60, 0), (128, 128, 255))]))
    loose, hook = ruin.things(Lm, np.vstack([X, sl['P']]) / K, low); body['hook'] = hook * K
    for kind, p, uv_, f, m, sway in loose:
        if kind not in ('iron', 'shaft', 'tie'): q = p[p[:, 1].argmin()] * K; body['lets'].append([*q, dict(rag=.95, sinew=.55, bone=.7, shaft=0)[kind]])
        w = np.zeros((len(p), 4)); w[:, m] = 1; w[:, 3] = sway; body['tiles'].append((dict(P=p * K, N=smooth(p, f), uv=uv_, F=f, w=w, x=np.tile(A(2, 0, 0, 0), (len(p), 1))), kind))
    return body


MODEL = None


def limbs(low=False):
    global MODEL; MODEL = MODEL or model(); return [arm(T, low) for T in POSE]


def sheet(arms, put=None):
    """His paint, cut down to what the arms wear: every island is moved, never turned, so the relief keeps its light. Changes each arm's uv in place. `put`: where it all lies, once that has been settled."""
    _, _, _, _, ims = MODEL; n = ims[0].width; isl = []; w = 1024; done = put
    for i, a in enumerate(arms):
        a['l'] = l = np.round(a['isl'][:, 0]).astype(int); use = np.unique(l[np.unique(a['F'])])
        for k in use: q = a['uv'][l == k] * n; lo = np.floor((q.min(0) - 9) / 8).astype(int) * 8; hi = np.ceil((q.max(0) + 9) / 8).astype(int) * 8; isl.append((hi - lo, lo, i, k))
        for k, (g, im) in enumerate(a['tiles']):
            if not isinstance(im, str): isl.append((A(*im[0].size).astype(int), None, i, k))
    kinds = sorted({im for a in arms for _, im in a['tiles'] if isinstance(im, str)}); paints = {k: ruin.tile(k) for k in kinds}; isl += [(A(*paints[k][0].size).astype(int), None, None, k) for k in kinds]
    if not put:
        isl.sort(key=lambda v: (-v[0][1], -v[0][0])); sky = np.zeros(w // 8, int); put = []
        for sz, lo, i, k in isl:                             # the lowest place that is wide enough
            c = sz[0] // 8; tops = np.array([sky[x:x + c].max() for x in range(len(sky) - c + 1)]); x = int(tops.argmin()); y = int(tops[x]); sky[x:x + c] = y + sz[1]; put.append((sz, lo, i, k, A(x * 8, y).astype(int)))
    h = int(math.ceil(max(at[1] + sz[1] for sz, _, _, _, at in put) / 64) * 64); out = [Image.new('RGB', (w * im.width // n, h * im.width // n), (0, 0, 0) if j == 0 else (255, 200, 0) if j == 1 else (128, 128, 255)) for j, im in enumerate(ims)]
    for sz, lo, i, k, at in put:
        if lo is None:
            gs, im = ([g for a in arms for g, m in a['tiles'] if m == k], paints[k]) if i is None else ([arms[i]['tiles'][k][0]], arms[i]['tiles'][k][1])
            for g in gs: g['uv'] = (g['uv'] * sz + at) / (w, h)
            [o.paste(m if o.width == w else m.resize(tuple(int(v) * o.width // w for v in sz), Image.LANCZOS), tuple(int(v) * o.width // w for v in at)) for m, o in zip(im, out)]; continue
        for im, o in zip(ims, out): f = n // im.width; o.paste(im.crop(tuple(int(v) // f for v in (*lo, *(lo + sz)))), tuple(int(v) // f for v in at))
        if done: arms[i]['l'][~np.isin(arms[i]['l'], [q[3] for q in put if q[2] == i and q[1] is not None])] = next(q[3] for q in put if q[2] == i and q[1] is not None)
        m = arms[i]['l'] == k; arms[i]['uv'][m] = (arms[i]['uv'][m] * n - lo + at) / (w, h)
    for a in arms:                                             # the fingers join the arm; their own direction of paint runs along them
        for g, _ in a['tiles']: P, F, uv = g['P'], g['F'], g['uv']; t = P[F]; U = uv[F]; e, f_ = t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]; du, dv = U[:, 1] - U[:, 0], U[:, 2] - U[:, 0]; r = du[:, 0] * dv[:, 1] - dv[:, 0] * du[:, 1]; tg = (e * dv[:, 1:] - f_ * du[:, 1:]) / r[:, None]; bt = (f_ * du[:, :1] - e * dv[:, :1]) / r[:, None]; T, B = np.zeros_like(P), np.zeros_like(P); [(np.add.at(T, F[:, i], tg), np.add.at(B, F[:, i], bt)) for i in range(3)]; T = unit(T - g['N'] * (T * g['N']).sum(1, keepdims=True)); g['T'] = np.column_stack([T, np.where((np.cross(g['N'], T) * B).sum(1) > 0, -1., 1.)]); a['F'] = np.concatenate([a['F'], F + len(a['P'])]); [a.__setitem__(k, np.concatenate([a[k], g[k]])) for k in ('P', 'N', 'T', 'uv', 'w', 'x')]
    return out, put


def spoil(arms, ims):
    """The wounds, laid on: each point of the paint knows where on the arm it is, and the rules of title_ruin.py say what is there. Then the flesh itself moves."""
    if ims:
        w, h = ims[0].size; put = np.full(h * w, -1); T_, B_, I_ = [], [], []; rng = np.random.default_rng(1); o = 0
        for i, a in enumerate(arms):
            t = a['uv'][a['F']] * (w, h); e, f_ = t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]; ar = abs(e[:, 0] * f_[:, 1] - e[:, 1] * f_[:, 0]) / 2; c = np.ceil(ar * 3 + 3).astype(int); f = np.repeat(np.arange(len(t)), c); q = rng.random((len(f), 2)); q = np.where(q.sum(1, keepdims=True) > 1, 1 - q, q); b = np.column_stack([1 - q.sum(1), q]); p = (t[f] * b[..., None]).sum(1).astype(int); k = np.clip(p[:, 1], 0, h - 1) * w + np.clip(p[:, 0], 0, w - 1); put[k] = o + np.arange(len(f)); o += len(f); T_.append(a['F'][f]); B_.append(b); I_.append(np.full(len(f), i))
        T_, B_, I_ = np.concatenate(T_), np.concatenate(B_), np.concatenate(I_); near = nd.distance_transform_edt(put.reshape(h, w) < 0, return_distances=True, return_indices=True); d, (iy, ix) = near; own = put.reshape(h, w)[iy, ix]; go = d < 5; own = own[go]; f, b, i_ = T_[own], B_[own], I_[own]; get = lambda k: np.where((i_ == 0)[:, None], (arms[0][k][np.minimum(f, len(arms[0]['P']) - 1)] * b[..., None]).sum(1), (arms[1][k][np.minimum(f, len(arms[1]['P']) - 1)] * b[..., None]).sum(1)); P, X = get('P') / K, get('x')
        col = np.asarray(ims[0], float); up = lambda im: np.asarray(im.resize((w, h), Image.BICUBIC), float); orm, nor = up(ims[1]), up(ims[2]); blur = nd.uniform_filter(col, (5, 5, 1)); skin = nd.gaussian_filter(((blur[..., 0] > 100) & (blur[..., 0] > blur[..., 2] * 1.2) & (blur[..., 0] > blur[..., 1] * 1.12)).astype(float), 1.6)[go]; skin[X[:, 0] == 3] = 1; skin[(X[:, 0] == 2) | (X[:, 0] == 4)] = 0; H = np.zeros((h, w)); Ke = np.ones((h, w)); c0, o0 = col[go], orm[go]
        for i, a in enumerate(arms):
            m = (i_ == i) & ~((X[:, 0] > 1.5) & (X[:, 0] < 2.5)); L = ruin.Limbs(a, K, i); big, fine, keep, C, M, R, RM, _ = ruin.wounds(L, P[m], X[m], skin[m]); lum = np.clip(c0[m].mean(1, keepdims=True) / 118, .45, 1.35); c = c0[m] * (1 - M[:, None]) + C * M[:, None] * (1 + (lum - 1) * (.75 * (1 - RM))[:, None]); c0[m] = c; o = o0[m]; o[:, 1] = o[:, 1] * (1 - RM) + R * 255 * RM; o[:, 2] *= 1 - M; o0[m] = o; y, x = np.nonzero(go); H[y[m], x[m]] = fine + big * .12; Ke[y[m], x[m]] = keep
        col[go], orm[go] = c0, o0; Pm = np.zeros((h, w, 3)); Pm[go] = P; du = np.linalg.norm(np.gradient(Pm, axis=1), axis=-1); dv = np.linalg.norm(np.gradient(Pm, axis=0), axis=-1); cl = lambda v: np.clip(nd.median_filter(v, 3), .03, .35); gx, gy = np.gradient(H, axis=1) / cl(du), np.gradient(H, axis=0) / cl(dv); gx, gy = np.clip(gx, -1.6, 1.6), np.clip(gy, -1.6, 1.6); n = nor / 127.5 - 1; n[..., 2] = np.maximum(n[..., 2], .3); n[..., :2] *= Ke[..., None]; n = unit(np.stack([n[..., 0] / n[..., 2] - gx, n[..., 1] / n[..., 2] + gy, np.ones((h, w))], -1)); im = lambda v, k: Image.fromarray(np.clip(v, 0, 255).astype(np.uint8)).resize((w // k, h // k), Image.LANCZOS) if k > 1 else Image.fromarray(np.clip(v, 0, 255).astype(np.uint8)); ims = [im(col, 1), im(orm, 2), im((n + 1) * 127.5, 1)]
    for i, a in enumerate(arms):
        L = ruin.Limbs(a, K, i); m = (a['x'][:, 0] < 1.5) | (a['x'][:, 0] > 2.5); P = a['P'][m] / K; q = weld(a['P'] / K); up_ = (P - L.J[1]) @ L.X[1]; x0 = (P - L.J[0]) @ L.X[0]; sk = np.where(a['x'][m, 0] > 2.5, a['x'][m, 0] < 3.5, sst(21, 24, x0)); big = np.zeros(len(a['P'])); a['pu'] = big.copy(); got = ruin.wounds(L, P, a['x'][m], sk, False); big[m] = got[0]; a['pu'][m] = got[-1] * sk; s_ = np.zeros(q.max() + 1); c_ = np.bincount(q, minlength=q.max() + 1); np.add.at(s_, q, big); big = (s_ / c_)[q]; g0 = smooth(a['P'] / K, a['F']); a['P'] = a['P'] + g0 * np.clip(big, -2.6, 2.4)[:, None] * K; g1 = smooth(a['P'] / K, a['F'])
        for k in 'NT': v = a[k][:, :3]; ax = np.cross(g0, g1); sn = np.linalg.norm(ax, axis=1, keepdims=True); cs = (g0 * g1).sum(1, keepdims=True); ax = ax / (sn + 1e-9); a[k][:, :3] = unit(v * cs + np.cross(ax, v) * sn + ax * (ax * v).sum(1, keepdims=True) * (1 - cs))
    return ims


def shade(arms):
    """How much sky each point sees, the ring's bar included."""
    V = np.concatenate([a['P'] for a in arms]); N = np.concatenate([a['N'] for a in arms]); g_ = np.linspace(0, 2 * math.pi, 900)[:-1]; ring = np.concatenate([C0 + np.column_stack([np.sin(g_) * (R0 + r * math.cos(k)), np.cos(g_) * (R0 + r * math.cos(k)), np.full_like(g_, r * math.sin(k))]) for r in (.02, .05) for k in np.linspace(0, 2 * math.pi, 9)[:-1]]); c = .018; lo = V.min(0) - .3; g = np.zeros(np.ceil((V.max(0) + .3 - lo) / c).astype(int), np.float32); C = np.concatenate([a['P'][a['F']].mean(1) for a in arms]); q = ((np.concatenate([V, C, C * .67 + V[np.concatenate([a['F'][:, 0] + o for a, o in zip(arms, np.r_[0, np.cumsum([len(a['P']) for a in arms])[:-1]])])] * .33, ring]) - lo) / c).astype(int); q = q[((q >= 0) & (q < g.shape)).all(1)]; g[tuple(q.T)] = 1; o = np.zeros(len(V))
    for d, w in ((.04, .30), (.09, .40), (.18, .40)): o += w * nd.map_coordinates(nd.gaussian_filter(g, d * .5 / c), ((V + N * d - lo) / c).T, order=1)
    return np.clip(1.15 - o * 1.5, .12, 1)


def lip(a):
    """The shape an arm has where it goes into the pool: its middle and 24 radii, and the radii it has there when it is drawn DIP lower (the lip of blood goes from the one to the other)."""
    m = a['x'][:, 0] != 2; t = a['P'][a['F'][m[a['F']].all(1)]]; n = 24; E, S = a['elbow'], a['shoulder']; ax = lambda y: (E + (S - E) * (E[1] - y) / (E[1] - S[1]))[[0, 2]]; DIP = .15
    def cut(y):
        o = []
        for i, j in ((0, 1), (1, 2), (2, 0)): p, q = t[:, i], t[:, j]; w = (p[:, 1] - y) * (q[:, 1] - y) < 0; p, q = p[w], q[w]; k = ((y - p[:, 1]) / (q[:, 1] - p[:, 1]))[:, None]; o.append((p + (q - p) * k)[:, [0, 2]])
        return np.concatenate(o)
    def round_(o, c):
        d = o - c; g = np.arctan2(d[:, 1], d[:, 0]) % (2 * math.pi); R = np.hypot(*d.T); r = np.array([max(R[np.minimum(abs(g - v), 2 * math.pi - abs(g - v)) < .2], default=np.nan) for v in np.arange(n) / n * 2 * math.pi]); ok = ~np.isnan(r); return nd.gaussian_filter1d(np.interp(np.arange(n), np.nonzero(ok)[0], r[ok], period=n), .8, mode='wrap')
    o = cut(FLOOR); c = (o.max(0) + o.min(0)) / 2; up = lambda y, s: np.maximum(round_(cut(y), c + s), round_(cut(y + .04), c + s) - .012); f = lambda r: [round(float(v), 3) for v in r]
    return dict(x=round(float(c[0]), 3), z=round(float(c[1]), 3), r=f(up(FLOOR, 0)), r1=f(up(FLOOR + DIP, ax(FLOOR + DIP) - ax(FLOOR))))


def save(name, arms):
    V = np.concatenate([a['P'] for a in arms]); ao = shade(arms); s = float(abs(V).max()); n = len(V); off = np.r_[0, np.cumsum([len(a['P']) for a in arms])]; p = np.zeros((n, 4), np.int16); p[:, :3] = np.round(V / s * 32767); p[:, 3] = np.concatenate([np.full(len(a['P']), i) for i, a in enumerate(arms)]) + 2 * np.round(100 * np.concatenate([a['pu'] for a in arms])); nt = np.zeros((n, 8), np.int8); nt[:, :3] = np.round(np.concatenate([a['N'] for a in arms]) * 127); nt[:, 3] = np.round(ao * 127); nt[:, 4:] = np.round(np.concatenate([a['T'] for a in arms]) * 127)
    uv = np.round(np.clip(np.concatenate([a['uv'] for a in arms]), 0, 1) * 65535).astype(np.uint16); w = np.zeros((n, 4), np.uint8); w[:] = np.round(np.concatenate([a['w'] for a in arms]) * 255); F = np.concatenate([a['F'] + o for a, o in zip(arms, off)]).astype(np.uint16 if n <= 65535 else np.uint32); r = lambda v: [round(float(x), 4) for x in v]
    h = json.dumps(dict(scale=s, verts=n, tris=len(F), floor=FLOOR, chain=r(arms[1]['hook']), arms=[{**{k: r(a[k]) for k in ('hold', 'wrist', 'elbow', 'shoulder')}, **lip(a), 'lets': [r(v) for v in a['lets'] if v[1] > FLOOR + .15]} for a in arms], indexBytes=F.itemsize), separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4); f = f'{ROOT}/assets/ui/title/{name}.bin'; open(f, 'wb').write(struct.pack('<I', len(h)) + h + p.tobytes() + nt.tobytes() + uv.tobytes() + w.tobytes() + F.tobytes()); print(name, n, 'points', len(F), 'triangles', os.path.getsize(f) // 1024, 'KB')


if __name__ == '__main__':
    fine = limbs(); pos = MODEL[2]; far = [a['elbow'] + unit(a['shoulder'] - a['elbow']) * np.linalg.norm(pos['arm' + T['of']] - pos['fore' + T['of']]) * K for a, T in zip(fine, POSE)]; print('one man? hands %.0f cm apart, elbows %.0f, shoulders %.0f (on his own model %.0f)' % tuple(np.linalg.norm(p - q) / k for p, q, k in ((fine[0]['hold'][:3], fine[1]['hold'][:3], K), (fine[0]['elbow'], fine[1]['elbow'], K), (*far, K), (pos['armL'], pos['armR'], 1))))
    ims, put = sheet(fine); ims = spoil(fine, ims); d = f'{ROOT}/assets/ui/title/'
    for im, nm, q in zip(ims, 'con', (86, 80, 88)): im.save(f'{d}arms_{nm}.webp', quality=q, method=6); print(f'arms_{nm}.webp', im.size, os.path.getsize(f'{d}arms_{nm}.webp') // 1024, 'KB')
    save('arms', fine); few = limbs(True); sheet(few, put); spoil(few, None); save('arms_low', few)
