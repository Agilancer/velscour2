"""The last hand for things that are held or hung (assets/models/w_*.glb): paint by place on the thing, from the raw sheet each time, so that it may come again.
  $PY tools/forge/touchthing.py w_frost_skull"""
import io, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path[:0] = [os.path.dirname(os.path.abspath(__file__)), os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'meshy'), os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'borrow'), os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')]
from touch import Body, Glb, OUT, raster, step, LUM
import inspect as I_
import touch as T_
from touchhand import Dab
cm = 100.
class Thing(Dab):
    """A model of ours laid out flat: q.P in centimetres; q.C, q.R, q.M, q.H as in touchhand.Dab, C, R and M already hold the old paint, H is laid over the old relief."""
    def __init__(s, n, S=1024):
        s.name, s.S = n, S; s.G = Glb(os.path.join(OUT, n + '.glb')); s.new = {}; p = s.G.g['meshes'][0]['primitives'][0]; a = s.a = p['attributes']; s.ex = next(x['extras'] for x in s.G.g['nodes'] if 'extras' in x); V, UV, N = (s.G.view(a[k]).astype(float) for k in ('POSITION', 'TEXCOORD_0', 'NORMAL')); F = s.G.view(p['indices']).reshape(-1, 3).astype(int); o, c = s.ex['lods'][0]; s.F = F = F[o // 3:(o + c) // 3]; s.V, s.UV = V, UV
        if 'was' in s.ex: V = V - np.array(s.ex['was'])                             # where it lay before we moved it
        s.V = V; X, hit = raster(UV % 1.0000001, F, np.column_stack([V * cm, N[:, :3], UV, 0 * V[:, :2]]), S); area = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1).sum(); u = UV[F]; ua = np.abs((u[:, 1, 0] - u[:, 0, 0]) * (u[:, 2, 1] - u[:, 0, 1]) - (u[:, 1, 1] - u[:, 0, 1]) * (u[:, 2, 0] - u[:, 0, 0])).sum(); super().__init__(X, hit, (ua / area) ** .5 * S)
        R = T_.I.Glb(os.path.join(os.environ.get('MESHY_RAW', 'meshy_raw'), n, 'model.glb')); mt = R.g['materials'][0]; pb = mt['pbrMetallicRoughness']; pic = lambda t: np.asarray(R.image(t).convert('RGB').resize((S, S), Image.LANCZOS), np.float32) / 255; s.C, O, s.H0 = pic(pb['baseColorTexture']), pic(pb['metallicRoughnessTexture']), pic(mt['normalTexture']); s.up = np.ones((S, S), np.float32); back = 'back' in s.ex
        if back:                                                                    # a shield: the painter's sheet is the upper four fifths, tools/forge/backs.py wrote the rest
            h = S * 4 // 5; s.up[h:] = 0; old = lambda k: np.asarray(Image.open(io.BytesIO(s.raw(k))).convert('RGB').resize((S, S), Image.LANCZOS), np.float32) / 255; two = lambda a, k: np.concatenate([np.asarray(Image.fromarray((a * 255).astype(np.uint8)).resize((S, h), Image.LANCZOS), np.float32) / 255, old(k)[h:]]); s.C, O, s.H0 = two(s.C, 'base'), two(O, 'orm'), two(s.H0, 'normal')
        s.R, s.M = O[..., 1].copy(), O[..., 2].copy(); s.C0 = s.C.copy(); s.L0 = s.C @ LUM; h = s.C; r, g, b = (h[..., i] for i in range(3)); s.hue = (np.degrees(np.arctan2(1.7320508 * (g - b), 2 * r - g - b)) + 180) % 360 - 180; s.sat = (h.max(-1) - h.min(-1)) / (h.max(-1) + .02)
    def wide(s, a, r): w = nd.gaussian_filter(s.m.astype(np.float32), r) + 1e-6; return nd.gaussian_filter(a * s.m, r) / w
    def done(s, size=512, q=84, shift=None, tall=1):
        C, _, H, _ = super().done(); j = nd.distance_transform_edt(~s.m, return_distances=False, return_indices=True); H = H * 2 - 1; G = s.H0 * 2 - 1; N = np.dstack([G[..., 0] + H[..., 0], G[..., 1] + H[..., 1], G[..., 2]]); N /= np.linalg.norm(N, axis=-1, keepdims=True) + 1e-9; C = C[tuple(j)]; ao = Image.open(io.BytesIO(s.raw('orm'))).convert('RGB').resize((s.S, s.S)); O = np.dstack([np.asarray(ao, np.float32)[..., 0] / 255, np.clip(s.R, 0, 1)[tuple(j)], np.clip(s.M, 0, 1)[tuple(j)]]); im = lambda a, z: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).resize((z, int(z * tall)), Image.LANCZOS)
        for k, p, qq in (('base', im(C, size), q), ('normal', im(N * .5 + .5, 512), 82), ('orm', im(O, 256), 80)): f = io.BytesIO(); p.save(f, 'WEBP', quality=qq, method=5); s.new[next(i for i in s.G.g['images'] if i.get('name') == k)['bufferView']] = f.getvalue()
        a = s.G.g['accessors']
        if 'relief' not in s.ex: t = s.G.view(s.a['TANGENT'], True).copy(); t[:, 3] = -t[:, 3]; s.lay(s.a['TANGENT'], t); s.ex['relief'] = 1      # its hollows were hills
        if shift is not None: V = (s.V + np.array(shift)).astype(np.float32); s.lay(s.a['POSITION'], V); s.ex['was'] = [float(x) for x in shift]
        Body.write(s); print(s.name, os.path.getsize(s.G.path) // 1024, 'KB')
    def raw(s, k): v = s.G.g['bufferViews'][next(i for i in s.G.g['images'] if i.get('name') == k)['bufferView']]; o = v.get('byteOffset', 0); return bytes(s.G.b[o:o + v['byteLength']])
    lay, write, put = Body.lay, Body.write, Body.put
    def shaped(s, f):
        """Changes the shape itself, once (extras.shape says so; to do it again start from the older .glb in git). f(points in cm, normals, list of triangle tables, one for each level) gives new points and normals, and new places on the sheet if it likes. The painter then sees the new shape."""
        if s.ex.get('shape'): return s
        V, N = s.V * cm, s.G.view(s.a['NORMAL']).astype(float)[:, :3]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9; I = s.G.view(s.G.g['meshes'][0]['primitives'][0]['indices']).reshape(-1, 3).astype(int); V2, N2, *U = f(V.copy(), N.copy(), [I[o // 3:(o + c) // 3] for o, c in s.ex['lods']]); A = s.G.view(s.a['NORMAL'], True).copy(); A[:, :3] = np.round(N2 * 127); s.lay(s.a['POSITION'], (V2 / cm).astype(np.float32)); s.lay(s.a['NORMAL'], A); s.ex['shape'] = 1
        if U: s.lay(s.a['TEXCOORD_0'], np.round(U[0] * 65535).astype(np.uint16))
        s.write(); return Thing(s.name, s.S)


def weld(V): return np.unique(np.round(V * 60).astype(int), axis=0, return_inverse=True)[1].ravel()
def islands(V, F):
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc
    k = weld(V); f = k[F]; e = np.concatenate([f[:, :2], f[:, 1:]]); n = k.max() + 1; return cc(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)), directed=False)[1][k]


def blood_rapier(q):
    """The point had grown round like a crook: laid straight again and ground to a needle. The wires of the basket are as thick as a finger bone."""
    def straight(V, N, L):
        from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import dijkstra
        y0 = 84.; top = V[:, 1].max(); up = V[:, 1] > y0 - 6; k = weld(V); n = k.max() + 1; P = np.stack([np.bincount(k, V[:, i], n) for i in range(3)], 1) / np.maximum(np.bincount(k, minlength=n), 1)[:, None]; near = np.zeros(len(V)); F = np.concatenate(L); f = k[F]; e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); d = np.linalg.norm(P[e[:, 0]] - P[e[:, 1]], axis=1); A = coo_matrix((d + 1e-6, (e[:, 0], e[:, 1])), shape=(n, n)).tocsr(); A = A.maximum(A.T); src = np.flatnonzero((P[:, 1] > 60) & (P[:, 1] < y0)); D = dijkstra(A, directed=False, indices=src); far = (D + (P[src, 1] - y0)[:, None]).min(0)
        g = far[k]; hook = (V[:, 1] > y0) & np.isfinite(g) & (g > 0); s = g[hook]; end = s.max(); K = np.linspace(0, end, 15); c = np.array([V[hook][np.abs(s - x) < end / 13].mean(0) if (np.abs(s - x) < end / 13).any() else [np.nan] * 3 for x in K]); ok = np.isfinite(c[:, 0]); axis = V[(V[:, 1] > 60) & (V[:, 1] < y0)].mean(0); c[0] = [axis[0], y0, axis[2]]; ok[0] = True; c = np.column_stack([np.interp(K, K[ok], c[ok, i]) for i in range(3)]); c[1:-1] = (c[:-2] + 2 * c[1:-1] + c[2:]) / 4; u = np.linspace(0, end, 400); C = np.column_stack([np.interp(u, K, c[:, i]) for i in range(3)]); C[:, :2] = np.column_stack([nd.gaussian_filter1d(C[:, i], 14, mode='nearest') for i in range(2)]); T = np.gradient(C, axis=0); T[:, 2] = 0; T /= np.linalg.norm(T, axis=1, keepdims=True); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]
        i = np.array([np.argmin(((C - p) ** 2).sum(1) + .02 * (u - x) ** 2) for p, x in zip(V[hook], s)]); o = V[hook] - C[i]; t = T[i]; side = np.column_stack([t[:, 1], -t[:, 0], 0 * t[:, 0]]); a = (o * side).sum(1); along = l[i] + (o * t).sum(1); z = np.clip(along / l[-1], 0, 1); thin = 1 - .90 * z ** 1.6; V2 = V.copy(); half = np.abs(V[(V[:, 1] > 74) & (V[:, 1] < y0), 0] - axis[0]).max(); V2[hook] = np.column_stack([axis[0] + np.clip(a, -half, half) * thin, y0 + z * (top - y0), axis[2] + o[:, 2] * thin]); M = N[hook]; N2 = N.copy(); N2[hook] = np.column_stack([(M * side).sum(1), (M * t).sum(1), M[:, 2]])
        r = np.hypot(V[:, 0] - axis[0], V[:, 2] - axis[2]); wire = step(V[:, 1], 1, 4) * (1 - step(V[:, 1], 31, 33)) * step(r, 2.0, 3.2); m = np.stack([np.bincount(k, N[:, i], n) for i in range(3)], 1); m /= np.linalg.norm(m, axis=1, keepdims=True) + 1e-9; V2 += m[k] * (wire * .26)[:, None]; print('rapier: hook of', round(float(l[-1]), 1), 'cm laid straight'); return V2, N2 / (np.linalg.norm(N2, axis=1, keepdims=True) + 1e-9)
    q = q.shaped(straight); y = q.P[..., 1]; L, W = q.L0, q.wide(q.L0, 6); f, n = q.n(5., 2, 2), q.n(.6, 1); blade = step(y, 26, 30); q.over(blade * step(W - L, .02, .08) * .5, (.055, .050, .052), .6, .6); q.over(blade * step(y + 9 * n, 76, 92) * step(f + n, -.15, .25) * .55, (.150, .012, .014), .34, .2); q.R += (np.maximum(q.R, .34) - q.R) * blade; q.done(512, 84)


def silver_chalice(q):
    """What is in the cup is deep: nearly black at the rim, red where the light goes in, with a skin on it that has begun to set."""
    x, y, z = (q.P[..., i] for i in range(3)); r = np.hypot(x, z); red = step(y, 13.6, 13.75) * (1 - step(y, 14.05, 14.2)) * (1 - step(r, 10.1, 10.4)) * step(np.abs(q.N[..., 1]), .5, .8); n, f = q.n(.35, 1), q.n(1.6, 2); u = r / 10.2 + .10 * n
    from touchbolts import ramp; q.over(red, ramp(np.clip(u, 0, 1), (0, (.335, .016, .020)), (.45, (.235, .010, .014)), (.80, (.105, .005, .008)), (1, (.040, .004, .005))), .10, 0); clot = red * step(f + .4 * n, .16, .30) * step(u, .55, .8); q.over(clot * .8, (.060, .008, .008), .45, 0); a = np.arctan2(z, x); hi = red * np.exp(-((r - 6.4 - .5 * n) / .42) ** 2) * (1 - step(np.abs(a - .9), .35, .62)); q.over(hi * .62, (.80, .42, .40), .08, 0); q.H += red * (.8 * np.sin(r * 1.7 + 2 * n) * (1 - u) + .5 * clot); ring = step(y, 14.05, 14.3) * (1 - step(y, 15.0, 15.6)) * (1 - step(r, 10.4, 10.7)); q.over(ring * step(n + .5 * f, -.2, .2) * .7, (.120, .010, .012), .35, .1); q.done(512, 84)


def mask_idol(q):
    """It was a tube, and from above he seemed to carry a mug: a lid of end grain now lies in it, split and painted."""
    def lid(V, N, L):
        from touchhand import zbuf
        X = np.column_stack([(V[:, 0] + 12) * 8, (V[:, 2] + 12) * 8, V[:, 1]]); Z = zbuf(X, L[0].astype(np.int64), 192, 192)[0]; c = np.array([.4, -.9]); r = np.hypot(V[:, 0] - c[0], V[:, 2] - c[1]); e = (V[:, [0, 2]] - c) / np.maximum(r, .1)[:, None]; inward = N[:, 0] * e[:, 0] + N[:, 2] * e[:, 1]; high = Z[np.clip(X[:, 1].astype(int), 0, 191), np.clip(X[:, 0].astype(int), 0, 191)]; inside = (((V[:, 0] - .4) / 7.0) ** 2 + ((V[:, 2] + 1.3) / 6.3) ** 2 < 1) & (V[:, 1] > 8.6) & (V[:, 1] < 15.2) & ((V[:, 1] > high - .5) | (r < 6.4)) & ((inward < -.15) | (N[:, 1] > .45)); y = 15.0 + .7 * (1 - (r / 7.) ** 2); V2, N2 = V.copy(), N.copy(); V2[inside, 1] = np.maximum(V[inside, 1], y[inside]); flat = inside & (N[:, 1] > .45); N2[flat] = [0, 1, 0]; print('idol:', int(inside.sum()), 'points of the hollow lifted'); return V2, N2
    q = q.shaped(lid); x, y, z = (q.P[..., i] for i in range(3)); r = np.hypot(x - .4, z + .9); a = np.arctan2(z + .9, x - .4); n, f = q.n(.5, 1), q.n(4., 2); top = step(y, 14.2, 14.8) * (1 - step(r, 7.3, 7.7)) * step(q.N[..., 1], .35, .6); rings = np.abs((r * 1.35 + .7 * n) % 1 - .5) * 2; from touchbolts import ramp
    q.over(top, ramp(np.clip(.25 + .5 * rings + .25 * f, 0, 1), (0, (.085, .058, .036)), (.5, (.225, .160, .100)), (1, (.350, .265, .170))), .92, 0); split = top * np.maximum.reduce([np.exp(-(((a - w + np.pi) % (2 * np.pi) - np.pi) * r / (.16 + .03 * r)) ** 2) * step(r, s0, s0 + .8) for w, s0 in ((.4, .5), (2.3, 1.8), (-1.6, 1.2), (-2.7, 3.0))]); q.over(split, (.022, .015, .010), .95, 0); q.H += top * (.5 * rings) - split * 2.2; band = top * np.exp(-((r - 4.6 - .15 * n) / .42) ** 2); q.over(band * step(f, -.25, .1) * .85, (.060, .235, .205), .85, 0); eye = top * (1 - step(r, 1.2, 1.5)); q.over(eye * .85, (.300, .050, .034), .85, 0); q.over(top * step(r, 6.0, 7.4) * .7, (.040, .028, .020), .95, 0); q.done(512, 84)


def mask_staff(q):
    """The strips that hang over the carved faces ended as if sawn off: bark ends in splinters."""
    def split(V, N, L):
        V2 = V.copy(); done = 0
        for F in L:
            lab = islands(V, F); lf = lab[F[:, 0]]
            for i in np.unique(lf):
                p = np.unique(F[lf == i]); x = V[p]; h = np.ptp(x[:, 1])
                if (lf == i).sum() > 14 or h < 9 or x[:, 1].max() > 66: continue
                t = np.clip((x[:, 1].max() - x[:, 1]) / h, 0, 1); g = step(t, .55, 1.); mid = np.column_stack([np.interp(t, *(lambda o: (t[o], nd.gaussian_filter1d(x[o, j], 2, mode='nearest')))(np.argsort(t))) for j in (0, 2)]); low = x[t > .8].mean(0)[[0, 2]]; mid = np.where((t > .8)[:, None], low, mid); V2[np.ix_(p, [0, 2])] = x[:, [0, 2]] + (mid - x[:, [0, 2]]) * (g * .86)[:, None]; done += 1
        print('staff:', done, 'strips pointed'); return V2, N
    q = q.shaped(split); n, f = q.n(.4, 1), q.n(3., 2, 2); L = q.L0; q.R += (np.maximum(q.R, .80) - q.R) * (1 - step(q.M, .3, .6)); q.over(step(f + .5 * n, .10, .40) * .28, (.095, .066, .042), .92, 0); q.done(512, 84)


def map_tome(q):
    """A sign that it is a spell and not a parcel: the gilt of the compass rose and the stars on its back glow faintly blue, as his staff does."""
    x, y, z = (q.P[..., i] for i in range(3)); L = q.L0; W = q.wide(L, 7); n = q.n(.5, 1); V = q.V * cm; c = (V.max(0) + V.min(0)) / 2; h = np.ptp(V, axis=0) / 2; gilt = step(L - W, .05, .14) * step(q.sat, .22, .34) * (np.abs((q.hue - 38 + 180) % 360 - 180) < 26); t = int(np.argmin(h)); face = step(np.abs((q.P[..., t] - c[t]) / h[t]), .55, .8); o = [i for i in range(3) if i != t]; r = np.hypot(q.P[..., o[0]] - c[o[0]], q.P[..., o[1]] - c[o[1]]); rose = gilt * face * (1 - step(r, .52 * min(h[o]), .60 * min(h[o]))); spine = gilt * (1 - face) * step(np.abs(np.take(q.N, t, axis=2)), -.1, .4) * step(-(q.P[..., 0] - c[0]) * np.sign(c[0] - V[:, 0].min() + 1e-9), .5 * h[0], .8 * h[0]); g = np.clip(rose + .42 * spine, 0, 1); q.over(g * .55, (.34, .58, .86), .4, .4); E = np.clip(q.wide(g, 1.0) * .95 + q.wide(g, 9) * .45, 0, 1)[..., None] * np.array((.10, .30, .72)); q.put(dict(emissive=(Image.fromarray((np.clip(E, 0, 1) * 255).astype(np.uint8)).resize((256, 256), Image.LANCZOS), 82))); q.done(512, 84)


def pit_axe(q):
    """The helve was one with the grey wool on it: now smoked wood under dark leather, wolf's fur the colour of old blood and earth, and where the hand closes a tight leather winding instead of a tuft."""
    x, y, z = (q.P[..., i] for i in range(3)); L = q.L0; W = q.wide(L, 6); n, f, big = q.n(.9, 1), q.n(5., 2, 2), q.n(.25, 3); from touchbolts import ramp, leather
    grey = 1 - step(q.wide(q.sat, 4), .22, .34); up = step(y, 46.5, 47.4); low = 1 - step(y, -3.6, -2.9); ring = step(y, .1, .4) * (1 - step(y, 2.0, 2.3)); helve = (1 - up) * (1 - low) * (1 - ring); fur = helve * grey * step(W, .30, .42); fur = step(q.wide(fur, 3), .35, .6) * helve; grip = helve * step(y, 2.1, 2.5) * (1 - step(y, 12.6, 13.4)); t = np.clip((L - .22) / .42, 0, 1)
    q.over(helve * (1 - fur), ramp(t + .10 * n, (0, (.040, .026, .018)), (.3, (.135, .080, .049)), (.65, (.235, .148, .092)), (1, (.42, .33, .21))), .72, 0); stud = helve * step(L - W, .16, .26) * (1 - fur); q.over(stud * .8, (.33, .25, .14), .42, .85)
    tip = np.clip(.15 + .85 * t + .15 * f + .18 * n, 0, 1); q.over(fur, ramp(tip, (0, (.036, .025, .018)), (.40, (.150, .108, .074)), (.75, (.285, .222, .150)), (1, (.420, .345, .235))), .95, 0); q.over(fur * step(big + .6 * n, .12, .36) * .7, (.105, .022, .016), .7, 0)
    a = np.arctan2(z, x) / (2 * np.pi); w = (y / 1.45 + a) % 1; edge = step(np.abs(w - .5), .34, .47); c = np.array((.118, .070, .043)) * (1 + .5 * n + .5 * f - .75 * edge + .35 * step(w, .5, .7) * (1 - edge))[..., None]; q.over(grip, c, .66, 0); q.H += grip * (1.5 * (1 - edge) + .25 * f); q.over(grip * step(big + .3 * n, .05, .3) * .5, (.075, .018, .014), .5, 0)
    kn = low * step(L, .42, .60); q.over(low, q.C * .62 * np.array((1.05, .96, .84)), None, None); q.over(kn * .5, (.40, .33, .22), .5, .5); head = up; q.over(head * step(q.n(.35, 7) + .5 * n, .08, .34) * .30, (.150, .070, .034), .8, .3); ed = head * step(-x, 9, 13) * step(big + .8 * n + .3 * f, -.02, .22); q.over(ed * .75, (.135, .014, .012), .36, .1)
    V = q.V * cm; r = np.hypot(V[:, 0], V[:, 2]); k = step(V[:, 1], 1.9, 2.6) * (1 - step(V[:, 1], 12.4, 13.2)); lim = 2.55 + .12 * np.cos(V[:, 1] / 1.45 * 2 * np.pi + np.arctan2(V[:, 2], V[:, 0])); s_ = np.where(r > lim, lim / np.maximum(r, 1e-6), 1); s_ = 1 + (s_ - 1) * k; q.V = np.column_stack([V[:, 0] * s_, V[:, 1], V[:, 2] * s_]) / cm; q.done(768, 78, shift=(0, 0, 0))


def powder_pistol(q):
    """Barrel of blackened steel with brass only on bands, scroll and butt; soot round the muzzle and the pan."""
    x, y, z = (q.P[..., i] for i in range(3)); L = q.L0; W = q.wide(L, 9); n, f, big = q.n(1.2, 1), q.n(6., 2, 2), q.n(.3, 3); from touchbolts import ramp
    wood = step(q.wide(q.sat, 2), .52, .60); br = 1 - wood; lock = br * step(y, 4.6, 5.2) * (1 - step(y, 17.6, 18.2)) * (1 - step(q.wide(q.sat, 3), .20, .28)); br = br * (1 - lock); bar = br * step(y, 13.4, 14.2); band = np.maximum.reduce([step(y, a, a + .15) * (1 - step(y, b, b + .15)) for a, b in ((20.7, 21.9), (32.6, 33.7), (39.9, 42.5))]); hi = step(L - W, .012, .05); hi = step(q.wide(hi, 1.6), .42, .62); brass = np.maximum(band, hi * step(y, 13, 14) * (1 - step(y, 38.6, 39.4)) * .95); brass = np.where(y > 13.8, brass, 1.) * br; steel = bar * (1 - brass)
    t = np.clip((L - .28) / .42, 0, 1); q.over(steel, ramp(.34 + .66 * t + .16 * n + .08 * f, (0, (.060, .062, .070)), (.4, (.235, .240, .258)), (.75, (.360, .366, .380)), (1, (.50, .50, .49))), .54, .34); q.R += steel * (.14 * n + .10 * f)
    c = ramp(t + .12 * n, (0, (.075, .050, .024)), (.4, (.330, .222, .092)), (.75, (.560, .400, .180)), (1, (.720, .560, .300))); q.over(brass, c, .44, .70); q.H += .9 * brass * step(y, 13, 14); pit = brass * step(big + .4 * n, .08, .3) * (1 - t); q.over(pit * .6, (.055, .075, .050), .8, .2)
    q.over(lock, q.C * .80 * np.array((1.0, .98, .95)), .52, .55); q.over(wood, q.C * .84 * np.array((.94, .86, .80)), .62, 0); rub = wood * step(y, -3, 1) * (1 - step(y, 7, 10)); q.over(rub * step(f + n, 0, .3) * .35, (.055, .032, .022), .5, 0)
    so = step(y + 1.6 * n + .6 * f, 36.0, 41.0); q.over((bar + wood) * so * .90, (.020, .019, .019), .97, 0); pan = (1 - step(np.hypot(y - 13.5, z * .8), 1.5, 4.6)) * step(n + .4 * f, -.25, .1); q.over(pan * .55, (.018, .016, .015), .9, .1); q.done(768, 78)


def frost_skull(q):
    """A wolf that somebody crowned with horns: solid old bone, brown in the seams, nothing alight in it any more."""
    x, y, z = (q.P[..., i] for i in range(3)); ax = np.abs(x); L = .35 * q.L0 + .65 * q.wide(q.L0, 5); t = np.clip((L - .30) / .32, 0, 1); n, f, big = q.n(.9, 1), q.n(4., 2, 2), q.n(.22, 3)
    horn = step(ax, 6.6, 7.6) * step(y, -1.2, .2) * (1 - step(z, 3.5, 6)); from touchbolts import ramp
    q.C = ramp(t + .14 * n + .05 * f, (0, (.060, .043, .030)), (.35, (.225, .180, .126)), (.65, (.390, .335, .250)), (1, (.500, .445, .345))); q.R[:] = .72; q.M[:] = 0
    s = np.clip((z * -1 + 8) / 24 + (y - 4) / 40, 0, 1); hc = ramp(np.clip(.15 + .9 * s + .25 * (t - .5) + .1 * n, 0, 1), (0, (.070, .050, .036)), (.55, (.165, .118, .080)), (.85, (.36, .28, .19)), (1, (.50, .42, .31))); q.over(horn, hc, .55, 0)
    ice = step((q.hue < -100) | (q.hue > 150), .4, .6) * step(q.wide(q.sat, 3), .06, .12) * (1 - step(z, 6, 8)); q.over(ice * .75 * step(y, 3, 5), (.150, .112, .078), .8, 0); q.over((1 - horn) * step(np.maximum(-y - 1.5 - .0 * ax, 0) * (ax > 5.5), 0, .6) * .8, (.090, .066, .047), .85, 0); q.over(step(ax, 7, 8) * (1 - step(y, -.6, .4)) * .85, (.080, .058, .042), .85, 0)
    e = np.hypot((ax - 3.45) / 2.35, (y + .55 - .30 * (ax - 3.4)) / 1.75) + .10 * n; so = (1 - step(e, .72, 1.02)) * step(z, 5.5, 7) * step(q.N[..., 2], -.5, -.1); q.over(np.clip(1.15 - e, 0, 1) * step(z, 5.5, 7) * .7, (.045, .030, .022), .85, 0); q.over(so, (.014, .010, .009), .95, 0); q.H -= 3.0 * so
    teal = step(q.wide(q.sat, 2), .22, .32) * ((q.hue < -120) | (q.hue > 140)); q.over(teal, (.014, .010, .009), .95, 0)
    no = (1 - step(np.hypot(ax / 1.0, (y + 5.6) / 1.9), .75, 1.05)) * step(z, 9, 11); q.over(no * .9, (.020, .014, .012), .95, 0)
    fang = (1 - step(y, -9.6, -8.6)) * step(z, 4, 6); q.over(fang, ramp(np.clip((-y - 8.6) / 5.5 + .1 * n, 0, 1), (0, (.110, .076, .048)), (.3, (.40, .33, .22)), (1, (.60, .54, .42))), .38, 0); w = np.abs((z * .62 + ax * .5) % 1 - .5) * 2; row = step(-y, 5.2, 5.8) * (1 - step(-y, 8.2, 9)) * step(z, 1, 3) * step(ax, 1.5, 2.2); q.over(row * .8, ramp(w, (0, (.030, .020, .015)), (.35, (.30, .24, .16)), (1, (.56, .50, .38))), .42, 0); q.H += row * 1.4 * step(w, .1, .6)
    cr = step(q.n(.55, 9, 2, kind=1), .86, .95) * (1 - horn) * (1 - so); q.over(cr * .75, (.050, .035, .026), .9, 0); q.H -= .8 * cr; q.over(step(big + .5 * n, .10, .32) * .35, (.085, .080, .045), .9, 0); q.done(1024, 80, shift=(0, 0, -.022))


def gate_shield(q):
    """The boards at the back ended in a wavy black line, because the edge had been felt for round every band. Now a straight iron rim. In front the ends of the bands are iron all the way round, not bare bright squares."""
    def rim(V, N, L):
        V2, N2, U = V.copy(), N.copy(), q.UV.copy(); lo, hi = V[:, :2].min(0), V[:, :2].max(0); at = len(V) - 1295
        for na, nr, k, plates in ((56, 7, 12, 2), (30, 4, 7, 2), (16, 2, 4, 0)):
            d = np.arange(at, at + 1 + na * nr); b = np.arange(d[-1] + 1, d[-1] + 1 + 4 * na); at += 1 + na * nr + 4 * na + 2 * (6 * k + 8 * plates); P = V[d]; c = P[0, :2]; e = P[-na:, :2] - c; R = np.linalg.norm(e, axis=1); u = e / R[:, None]; hx, hy = np.abs(e[:, 0]).max() + .3, np.abs(e[:, 1]).max() + .3; rr = 5.0; s = np.linspace(5, 90, 3000); X = np.abs(u[:, 0:1] * s), np.abs(u[:, 1:2] * s); inn = np.hypot(np.maximum(X[0] - (hx - rr), 0), np.maximum(X[1] - (hy - rr), 0)) <= rr; R2 = np.array([s[i].max() for i in inn]); Q = lambda x, y: np.column_stack([np.ones_like(x), x * x, y, y * y, x * x * y]); co = np.linalg.lstsq(Q(P[:, 0], P[:, 1]), P[:, 2], rcond=None)[0]
            f = np.linspace(0, 1, nr + 1)[1:] ** .9; X2 = np.concatenate([[c]] + [c + u * (R2 * g)[:, None] for g in f]); V2[d] = np.column_stack([X2, np.minimum(Q(X2[:, 0], X2[:, 1]) @ co, 0) - .15]); U[d] = np.column_stack([.5 * np.clip((X2[:, 0] - lo[0]) / (hi[0] - lo[0]), .004, .996), .8 + .2 * (.02 + .96 * np.clip(.5 + (X2[:, 1] - c[1]) / (hi - lo).max() * .96, .01, .99))]); E = V2[d[-na:]]; o = np.column_stack([u, 0 * R]); V2[b] = np.concatenate([E + o * 1.9 + [0, 0, 1.6], E + o * 1.5 - [0, 0, 1.1], E - o * 1.2 - [0, 0, 1.2], E - o * 1.6 + [0, 0, .2]])
        print('shield: rim', round(float(hx), 1), round(float(hy), 1)); return V2, N2, U
    q = q.shaped(rim); n, f = q.n(.25, 1), q.n(1.6, 2, 2); front = q.up; L = q.wide(q.L0, 3); sat = q.wide(q.sat, 3); x, y, z = (q.P[..., i] for i in range(3)); edge = np.maximum(step(np.abs(x), 33.5, 35.0), step(np.abs(y), 58.5, 60.0)); iron = front * step(q.M, .25, .5); pale = front * step(q.L0, .40, .54) * (1 - step(sat, .16, .28)) * edge; from touchbolts import ramp
    c = ramp(np.clip(.45 + .6 * n + .4 * f, 0, 1), (0, (.095, .070, .055)), (.5, (.170, .140, .120)), (1, (.255, .225, .200))); q.over(pale * .92, c, .68, .55); q.R += (np.maximum(q.R, .58) - q.R) * front * edge; q.done(512, 84, tall=1.25)


BOOK = dict(w_gate_shield=gate_shield, w_frost_skull=frost_skull, w_pit_axe=pit_axe, w_powder_pistol=powder_pistol, w_blood_rapier=blood_rapier, w_silver_chalice=silver_chalice, w_mask_idol=mask_idol, w_mask_staff=mask_staff, w_map_tome=map_tome)
if __name__ == '__main__':
    for n in sys.argv[1:] or BOOK: BOOK[n](Thing(n))
