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
UP = dict(w_dragon_sword=(1.45, .025), w_night_katana=(1.15, .024), w_black_dagger=(1.20, .026), w_skull_orb=(1.42, .012), w_executioner=(1.14, .006))      # the game shows dark metal darker than it is painted: what was a black bar in the hand comes up as a whole at the very end (times, plus)
class Thing(Dab):
    """A model of ours laid out flat: q.P in centimetres; q.C, q.R, q.M, q.H as in touchhand.Dab, C, R and M already hold the old paint, H is laid over the old relief."""
    def __init__(s, n, S=1024):
        s.name, s.S = n, S; s.G = Glb(os.path.join(OUT, n + '.glb')); s.new = {}; p = s.G.g['meshes'][0]['primitives'][0]; a = s.a = p['attributes']; s.ex = next(x['extras'] for x in s.G.g['nodes'] if 'extras' in x); V, UV, N = (s.G.view(a[k]).astype(float) for k in ('POSITION', 'TEXCOORD_0', 'NORMAL')); F = s.G.view(p['indices']).reshape(-1, 3).astype(int); o, c = s.ex['lods'][0]; s.F = F = F[o // 3:(o + c) // 3]; s.V, s.UV = V, UV
        if 'was' in s.ex: V = V - np.array(s.ex['was'])                             # where it lay before we moved it
        s.V = V; X, hit = raster(UV % 1.0000001, F, np.column_stack([V * cm, N[:, :3], UV, 0 * V[:, :2]]), S); area = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1).sum(); u = UV[F]; ua = np.abs((u[:, 1, 0] - u[:, 0, 0]) * (u[:, 2, 1] - u[:, 0, 1]) - (u[:, 1, 1] - u[:, 0, 1]) * (u[:, 2, 0] - u[:, 0, 0])).sum(); super().__init__(X, hit, (ua / area) ** .5 * S)
        R = T_.I.Glb(os.path.join(os.environ.get('MESHY_RAW', 'meshy_raw'), n, 'model.glb')); mt = R.g['materials'][0]; pb = mt['pbrMetallicRoughness']; pic = lambda t: np.asarray(R.image(t).convert('RGB').resize((S, S), Image.LANCZOS), np.float32) / 255; s.C, O, s.H0 = pic(pb['baseColorTexture']), pic(pb['metallicRoughnessTexture']), pic(mt['normalTexture']); s.up = np.ones((S, S), np.float32); back = 'back' in s.ex
        if 'grown' in s.ex: h = S * 4 // 5; s.up[h:] = 0; two = lambda a, c: np.concatenate([np.asarray(Image.fromarray((a * 255).astype(np.uint8)).resize((S, h), Image.LANCZOS), np.float32) / 255, np.zeros((S - h, S, 3), np.float32) + np.array(c, np.float32)]); s.C, O, s.H0 = two(s.C, (.3, .3, .3)), two(O, (1, .7, 0)), two(s.H0, (.5, .5, 1))      # what we have added: its paint is made new each time
        if back:                                                                    # a shield: the painter's sheet is the upper four fifths, tools/forge/backs.py wrote the rest
            h = S * 4 // 5; s.up[h:] = 0; old = lambda k: np.asarray(Image.open(io.BytesIO(s.raw(k))).convert('RGB').resize((S, S), Image.LANCZOS), np.float32) / 255; two = lambda a, k: np.concatenate([np.asarray(Image.fromarray((a * 255).astype(np.uint8)).resize((S, h), Image.LANCZOS), np.float32) / 255, old(k)[h:]]); s.C, O, s.H0 = two(s.C, 'base'), two(O, 'orm'), two(s.H0, 'normal')
        s.R, s.M = O[..., 1].copy(), O[..., 2].copy(); s.C0 = s.C.copy(); s.L0 = s.C @ LUM; h = s.C; r, g, b = (h[..., i] for i in range(3)); s.hue = (np.degrees(np.arctan2(1.7320508 * (g - b), 2 * r - g - b)) + 180) % 360 - 180; s.sat = (h.max(-1) - h.min(-1)) / (h.max(-1) + .02)
    def wide(s, a, r): w = nd.gaussian_filter(s.m.astype(np.float32), r) + 1e-6; return nd.gaussian_filter(a * s.m, r) / w
    def done(s, size=512, q=84, shift=None, tall=1):
        C, _, H, _ = super().done(); a, b = UP.get(s.name, (1, 0)); C = np.clip(C * a + b, 0, 1); j = nd.distance_transform_edt(~s.m, return_distances=False, return_indices=True); H = H * 2 - 1; G = s.H0 * 2 - 1; N = np.dstack([G[..., 0] + H[..., 0], G[..., 1] + H[..., 1], G[..., 2]]); N /= np.linalg.norm(N, axis=-1, keepdims=True) + 1e-9; C = C[tuple(j)]; ao = Image.open(io.BytesIO(s.raw('orm'))).convert('RGB').resize((s.S, s.S)); O = np.dstack([np.asarray(ao, np.float32)[..., 0] / 255, np.clip(s.R, 0, 1)[tuple(j)], np.clip(s.M, 0, 1)[tuple(j)]]); im = lambda a, z: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).resize((z, int(z * tall)), Image.LANCZOS)
        if s.E.max() > .02: s.put(dict(emissive=(im(s.E, 256), 82)))
        for k, p, qq in (('base', im(C, size), q), ('normal', im(N * .5 + .5, 512), 82), ('orm', im(O, 256), 80)): f = io.BytesIO(); p.save(f, 'WEBP', quality=qq, method=5); s.new[next(i for i in s.G.g['images'] if i.get('name') == k)['bufferView']] = f.getvalue()
        a = s.G.g['accessors']
        if 'relief' not in s.ex: t = s.G.view(s.a['TANGENT'], True).copy(); t[:, 3] = -t[:, 3]; s.lay(s.a['TANGENT'], t); s.ex['relief'] = 1      # its hollows were hills
        if shift is not None: V = (s.V + np.array(shift)).astype(np.float32); s.lay(s.a['POSITION'], V); s.ex['was'] = [float(x) for x in shift]
        Body.write(s); print(s.name, os.path.getsize(s.G.path) // 1024, 'KB')
    def raw(s, k): v = s.G.g['bufferViews'][next(i for i in s.G.g['images'] if i.get('name') == k)['bufferView']]; o = v.get('byteOffset', 0); return bytes(s.G.b[o:o + v['byteLength']])
    lay, write, put = Body.lay, Body.write, Body.put
    def shaped(s, f, step_=1):
        """Changes the shape itself, once (extras.shape says so; to do it again start from the older .glb in git; a second change of the same weapon is step_=2). f(points in cm, normals, list of triangle tables, one for each level) gives new points and normals, and new places on the sheet if it likes. The painter then sees the new shape."""
        if s.ex.get('shape', 0) >= step_: return s
        V, N = s.V * cm, s.G.view(s.a['NORMAL']).astype(float)[:, :3]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9; I = s.G.view(s.G.g['meshes'][0]['primitives'][0]['indices']).reshape(-1, 3).astype(int); V2, N2, *U = f(V.copy(), N.copy(), [I[o // 3:(o + c) // 3] for o, c in s.ex['lods']]); A = s.G.view(s.a['NORMAL'], True).copy(); A[:, :3] = np.round(N2 * 127); s.lay(s.a['POSITION'], (V2 / cm).astype(np.float32)); s.lay(s.a['NORMAL'], A); s.ex['shape'] = step_
        if U: s.lay(s.a['TEXCOORD_0'], np.round(U[0] * 65535).astype(np.uint16))
        s.write(); return Thing(s.name, s.S)
    def grow(s, f):
        """New parts for a weapon, once (extras.grown): the sheet grows by a quarter at its foot, as tools/forge/backs.py does it. f(level 0, 1, 2) gives points in cm, normals, places in the new strip (0..1 both ways) and triangles. Finish with done(tall=1.25)."""
        if s.ex.get('grown'): return s
        raw = {k: s.G.view(i, True).copy() for k, i in s.a.items()}; pr = s.G.g['meshes'][0]['primitives'][0]; I = s.G.view(pr['indices'], True).reshape(-1, 3).astype(int); at = len(raw['POSITION']); u0 = raw['TEXCOORD_0'].astype(float); u0[:, 1] = (u0[:, 1] / 65535 % 1.0000001) * .8 * 65535; add = {k: [v] for k, v in raw.items()}; add['TEXCOORD_0'] = [np.round(u0).astype(np.uint16)]; out, L, o = [], [], 0
        for i, (a, c) in enumerate(s.ex['lods']):
            V, N, U, F = f(i); t = np.cross([0, 1., 0], N); t = np.where(np.linalg.norm(t, axis=1, keepdims=True) > .05, t, [1, 0, 0]); t /= np.linalg.norm(t, axis=1, keepdims=True); new = dict(POSITION=(np.asarray(V) / cm).astype(np.float32), NORMAL=np.round(np.asarray(N) * 127).astype(np.int8), TANGENT=np.column_stack([np.round(t * 127), np.full(len(V), 127)]).astype(np.int8), TEXCOORD_0=np.round(np.column_stack([np.clip(U[:, 0], .003, .997), .8 + .2 * (.03 + .94 * np.clip(U[:, 1], 0, 1))]) * 65535).astype(np.uint16))
            for k in add: x = new[k]; w = add[k][0].shape[1]; add[k].append(x if x.shape[1] == w else np.column_stack([x, np.zeros((len(x), w - x.shape[1]), x.dtype)]))
            q = np.concatenate([I[a // 3:(a + c) // 3], np.asarray(F) + at]); at += len(V); out.append(q); L.append([o, 3 * len(q)]); o += 3 * len(q)
        for k, i in s.a.items(): s.lay(i, np.concatenate(add[k]))
        s.lay(pr['indices'], np.concatenate(out).astype(np.uint16 if at < 65536 else np.uint32).reshape(-1, 1)); s.G.g['accessors'][pr['indices']]['count'] = o; s.ex['lods'] = L; s.ex['tris'] = o // 3; s.ex['grown'] = 1; T = {}
        for k in ('base', 'orm', 'normal'): p = Image.open(io.BytesIO(s.raw(k))).convert('RGB'); w = p.width; z = Image.new('RGB', (w, w * 5 // 4), (128, 128, 255) if k == 'normal' else (90, 90, 90)); z.paste(p, (0, 0)); T[k] = (z, 84)
        s.put(T); return Thing(s.name, s.S)

def weld(V): return np.unique(np.round(V * 60).astype(int), axis=0, return_inverse=True)[1].ravel()
def islands(V, F):
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc
    k = weld(V); f = k[F]; e = np.concatenate([f[:, :2], f[:, 1:]]); n = k.max() + 1; return cc(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)), directed=False)[1][k]


def tarnish(q, m, dark, mid, light, lo=.22, hi=.70, rough=.55, met=.45, pit=.55, seed=0):
    """One metal for the whole thing, both sides alike: what was drawn on it stays as light and dark, black sits in the depth, the high places are rubbed. Little metalness, or one side mirrors the fire and the other the sky and it looks like two metals."""
    from touchbolts import ramp; L = q.L0; n, f = q.n(.45, seed + 1), q.n(3.2, seed + 2, 2); t = np.clip((L - lo) / (hi - lo) + .22 * n + .10 * f, 0, 1); q.over(m, ramp(t, (0, dark), (.5, mid), (1, light)), rough, met); q.R += m * (.14 * n + .08 * f - .12 * (t - .5)); q.over(m * step(q.wide(L, 6) - L, .02, .10) * pit, np.array(dark) * .7, .8, met * .4); return t
def across(q, ok, step_=2.):
    """How far a dot lies from the middle line of a blade that stands along y, -1 .. 1 from edge to edge."""
    T = q.V[q.F] * cm; V = np.concatenate([T[:, i] * (1 - w) + T[:, (i + 1) % 3] * w for i in range(3) for w in np.linspace(0, 1, 160)]); V = V[ok(V)]; Y = np.arange(V[:, 1].min(), V[:, 1].max() + step_, step_); near = lambda y: V[np.abs(V[:, 1] - y) < step_ * .6]; lo, hi = (np.array([(near(y)[:, 0].min(), near(y)[:, 0].max()) if len(near(y)) else (np.nan, np.nan) for y in Y])).T; g = np.isfinite(lo); y = q.P[..., 1]; a, b = np.interp(y, Y[g], lo[g]), np.interp(y, Y[g], hi[g]); return (q.P[..., 0] - (a + b) / 2) / np.maximum((b - a) / 2, .05)


def executioner(q):
    """One old slab of iron: the same rust, the same blood and the same scars on both faces."""
    x, y, z = (q.P[..., i] for i in range(3)); r, g, b = (q.C0[..., i] for i in range(3)); grip = step(r - g, .16, .24) * step(y, -8, -7.4) * (1 - step(y, 21, 21.6)); blade = step(y, 34.4, 35.0) * np.maximum(1 - step(np.abs(z), 1.5, 1.9), step(y, 46.5, 47.2)); n, f, big = q.n(.30, 1), q.n(1.5, 2), q.n(.085, 3)
    tarnish(q, 1 - grip, (.110, .096, .088), (.350, .322, .300), (.620, .580, .535), .24, .66, .60, .22); u = np.abs(across(q, lambda V: V[:, 1] > 48)); same = q.n(.10, 5, 3, (1, 1, .02)) + .45 * q.n(.45, 6, 3, (1, 1, .05)); ru = blade * step(same, .02, .28); q.over(ru * .58, np.array((.330, .170, .092)) * (1 + 1.1 * f + .5 * n)[..., None], .84, .10); q.over(ru * step(same, .20, .42) * .5, (.190, .082, .046), .9, .05)
    bl = blade * np.maximum(step(r - g, .10, .20) * .8, step(q.n(.13, 8, 3, (1, .45, .02)) + .4 * n + .28 * step(u, .55, 1) + .15 * step(y, 95, 130), .30, .42)); q.over(bl * .82, (.200, .022, .018), .46, .05); ed = blade * step(u, .88, .95) * step(f + .6 * n + .25, -.02, .25); q.over(ed * .75, (.520, .480, .440), .48, .45); q.over(grip, q.C0 * np.array((.62, .52, .48)), .78, 0); q.done()


def night_katana(q):
    """Plain steel on both faces, a dark back, one bright edge; and the guard is a round plate now, not a brick."""
    def plate(V, N, L):
        x, y, z = V.T; m = (y > 15.6) & (y < 21.4) & (np.hypot(x / 1.0, z / 1.0) > 1.55) & ((np.abs(x) > 2.2) | (np.abs(z) > 1.45)); V2, N2 = V.copy(), N.copy(); V2[m, 1] = 18.6 + (y[m] - 18.55) * .30; V2[m, 2] = z[m] * 2.05; r = np.hypot(V2[m, 0], V2[m, 2]); V2[m, 0] *= np.minimum(1, 5.5 / np.maximum(r, .1)); V2[m, 2] *= np.minimum(1, 5.5 / np.maximum(r, .1)); e = V2[m] * [1, 0, 1]; e /= np.linalg.norm(e, axis=1, keepdims=True) + 1e-9; flat = np.abs(N[m, 2]) > .6; side = np.sign(V2[m, 1] - 18.6)[:, None] * np.array([0, 1., 0]); rim = r > 5.1; N2[m] = np.where(rim[:, None], e * .8 + side * .6, side); print('katana:', int(m.sum()), 'points of the guard'); return V2, N2 / (np.linalg.norm(N2, axis=1, keepdims=True) + 1e-9)
    q = q.shaped(plate); from touchbolts import ramp; x, y, z = (q.P[..., i] for i in range(3)); L = q.L0; n, f = q.n(.35, 1), q.n(2.6, 2, 2); blade = step(y, 23.0, 23.5); u = across(q, lambda V: V[:, 1] > 23.6); guard = step(y, 15.6, 16.2) * (1 - blade); wave = .10 * np.sin(y * .95 + 1.4 * np.sin(y * .31)) + .10 * n; ham = 1 - step(u + wave, -.42, -.30); back = step(u, .30, .52)
    q.over(blade, ramp(np.clip(.30 + 1.1 * (L - q.wide(L, 8)) + .45 * n + .12 * f, 0, 1), (0, (.150, .156, .170)), (.5, (.270, .280, .302)), (1, (.420, .432, .455))), .46, .30); q.over(blade * ham, np.array((.520, .530, .545)) * (1 + .25 * n + .12 * f)[..., None], .38, .40); q.over(blade * back, (.092, .096, .108), .62, .25); line = blade * np.exp(-((u - .20) / .035) ** 2); q.over(line * .7, (.050, .052, .060), .7, .2); lip = blade * (1 - step(u, -.93, -.86)); q.over(lip * .8, (.74, .75, .76), .30, .5)
    tarnish(q, guard, (.040, .036, .032), (.130, .118, .104), (.300, .270, .220), .22, .62, .58, .35, seed=5); q.over(blade * step(q.n(.12, 8) + .4 * n, .22, .40) * (1 - ham) * .5, (.080, .060, .050), .75, .1); q.over((1 - blade) * (1 - guard) * .35, (.045, .042, .048), .85, 0); q.done()


def black_dagger(q):
    """From above two hairlines: a broad leaf of a blade now, twice as thick, blackened, with one ground edge and one that is wet with something green."""
    root, tip = 13.0, 34.0
    def leaf(V, N, L): y = V[:, 1]; t = np.clip((y - 9.5) / (36.1 - 9.5), 0, 1); on = step(y, 12.0, 14.5); old = np.interp(y, [13, 14, 19, 25, 30, 34, 36.1], [1.45, 1.45, 1.25, .90, .55, .20, .03]); new = np.interp(y, [13, 14, 19, 25, 30, 34, 36.1], [1.75, 2.0, 2.25, 2.05, 1.45, .62, .05]); fx = 1 + (new / old - 1) * on; V2 = np.column_stack([V[:, 0] * fx, np.where(y > root, root + (y - root) * (tip - root) / (36.1 - root), y), V[:, 2] * (1 + on * (1.9 * (1 - .5 * step(y, 26, 36.1)) - 1))]); N2 = N * np.column_stack([1 / fx, 0 * fx + 1, 0 * fx + 1]); return V2, N2 / (np.linalg.norm(N2, axis=1, keepdims=True) + 1e-9)
    q = q.shaped(leaf); x, y, z = (q.P[..., i] for i in range(3)); L = q.L0; n, f = q.n(.9, 1), q.n(5., 2, 2); blade = step(y, 13.0, 13.8); u = across(q, lambda V: V[:, 1] > 14, 1.2); grip = step(y, -.6, -.2) * (1 - step(y, 8.4, 8.9)); from touchbolts import ramp
    tarnish(q, (1 - grip) * (1 - blade), (.030, .030, .032), (.120, .118, .116), (.360, .345, .320), .20, .62, .55, .35); q.over(blade, ramp(np.clip(.4 + 1.6 * (L - q.wide(L, 8)) + .5 * n + .15 * f, 0, 1), (0, (.030, .031, .036)), (.5, (.072, .075, .084)), (1, (.150, .155, .168))), .56, .30); au = np.abs(u); nick = .05 * n + .03 * f; ed = blade * step(au + nick, .60, .67); q.over(ed, np.array((.560, .565, .570)) * (1 + .3 * n + .15 * f)[..., None], .40, .40); q.over(blade * np.exp(-((au + nick - .60) / .035) ** 2) * .8, (.020, .020, .024), .7, .1)
    gr = blade * step(u, .20, .55) * step(n + .5 * f + .45 * step(u, .5, 1) + .25 * step(y, 18, 32), .16, .34); q.over(gr * .80, np.array((.085, .165, .042)) * (1 + .6 * f)[..., None], .24, 0); q.over(gr * step(f + n, .18, .36) * .55, (.210, .350, .085), .16, 0); q.over(grip * .4, (.050, .036, .028), .8, 0); q.done()


def dragon_sword(q):
    """It was a peeled branch of copper. Black steel with ground edges, the dragon on it bronze gone dark, and in the deepest cuts the fire has not quite gone out."""
    from touchbolts import ramp; x, y, z = (q.P[..., i] for i in range(3)); L = q.L0; W = q.wide(L, 6); n, f, big = q.n(.45, 1), q.n(2.6, 2, 2), q.n(.12, 3); r, g, b = (q.C0[..., i] for i in range(3)); cop = step(q.wide(r - b, 1.2), .17, .25); blade = step(y, 28.6, 29.6); u = np.abs(across(q, lambda V: (V[:, 1] > 31) & (np.abs(V[:, 0]) < 4.2))); worm = blade * np.maximum(step(y, 45, 47) * (1 - step(y, 75, 77)) * cop * (1 - step(np.abs(x), 1.9, 2.3)), (1 - step(y, 40, 42)) * (1 - step(np.abs(x), 1.5, 2.0))); hilt = 1 - blade; grip = step(y, .2, .7) * (1 - step(y, 15.0, 15.5)); wire = grip * step(L, .50, .60)
    q.over(blade, ramp(np.clip(.36 + 1.5 * (L - W) + .45 * n + .12 * f, 0, 1), (0, (.050, .051, .057)), (.5, (.145, .149, .162)), (1, (.290, .295, .310))), .52, .35); bz = np.clip(worm + hilt * (1 - grip) + wire, 0, 1); tarnish(q, bz, (.046, .033, .022), (.185, .128, .074), (.480, .360, .210), .30, .68, .56, .40, seed=4)
    nick = .06 * n + .03 * f; ed = blade * (1 - worm) * step(u + nick, .72, .79); q.over(ed, np.array((.500, .495, .480)) * (1 + .3 * n + .15 * f)[..., None], .40, .45); q.over(blade * (1 - worm) * np.exp(-((u + nick - .72) / .04) ** 2) * .8, (.018, .018, .021), .8, .1); leath = grip * (1 - wire); q.over(leath, np.array((.135, .078, .048)) * (.55 + 1.0 * np.clip((L - .20) / .3, 0, 1.4) + .3 * n)[..., None], .76, 0); q.over(hilt * step(big + .4 * n, .10, .30) * .30, (.090, .110, .075), .85, .1)
    deep = blade * step(y, 44, 47) * (1 - step(y, 74, 77)) * (1 - step(np.abs(x), 1.9, 2.5)) * step(W - L, .07, .16) * step(q.n(.16, 9) + .5 * n, -.02, .2); q.over(deep, (.200, .045, .014), .8, 0); q.E = (q.wide(deep, .9) * .70)[..., None] * np.array((1., .26, .045), np.float32); q.done()


def lotus_staff(q):
    """Altar brass that nobody has polished for years: dark and a little green in the depth of the petals, rubbed only where his hand and the wind go."""
    x, y, z = (q.P[..., i] for i in range(3)); r = np.hypot(x, z); metal_ = np.maximum(step(q.M, .3, .55), step(y, 41.5, 42.5)); n, f, big = q.n(.35, 1), q.n(2.2, 2, 2), q.n(.12, 3); t = tarnish(q, metal_, (.110, .074, .036), (.440, .300, .128), (.780, .585, .300), .30, .74, .50, .36, .45); V = q.V[np.unique(q.F)] * cm; Y = np.arange(66, 90, 1.5); R = np.array([np.hypot(*V[np.abs(V[:, 1] - a) < 1.5][:, [0, 2]].T).max() if (np.abs(V[:, 1] - a) < 1.5).any() else 1 for a in Y]); inn = step(y, 66, 68) * (1 - step(r / np.interp(y, Y, R), .45, .85)); low = step(y, 65, 66) * (1 - step(y, 68, 76)); deep = np.clip(np.maximum(inn, .75 * low) * (1 - .55 * t) + .25 * step(n, .1, .4) * step(y, 58, 62), 0, 1)
    q.over(metal_ * deep * .50, (.060, .048, .028), .80, .25); q.over(metal_ * deep * step(big + .6 * n + .3 * f, -.06, .22) * .58, np.array((.105, .150, .105)) * (1 + .8 * f)[..., None], .88, .05); q.done()


def skull_orb(q):
    """From the game camera one sees only the crown of it: a smooth egg. Old bone now, sewn together by nature with brown seams, cracked, sooty, and lit from inside."""
    from touchbolts import ramp; x, y, z = (q.P[..., i] for i in range(3)); L = .55 * q.L0 + .45 * q.wide(q.L0, 4); r, g, b = (q.C0[..., i] for i in range(3)); eye = step(q.wide(g - r, 1.), .04, .10); bone = (1 - eye) * step(q.wide(q.L0, 2), .40, .50) * (1 - step(q.sat, .34, .44)); bone = np.clip(q.wide(bone, 1.2) * 1.6 - .3, 0, 1); n, f, big = q.n(.45, 1), q.n(3.2, 2, 2), q.n(.14, 3); t = np.clip((L - .38) / .34 + .10 + .30 * n + .08 * f + .25 * big, 0, 1)
    q.over(bone, ramp(t, (0, (.100, .072, .048)), (.35, (.290, .235, .168)), (.70, (.430, .368, .275)), (1, (.560, .500, .390))), .80, 0); wig = .55 * np.sin(x * 5.2 + 2 * n) + .8 * n + .35 * np.sin(y * 7.); top = step(y, 1.5, 3.5) * bone; seam = np.maximum.reduce([np.exp(-((z + .8 + .28 * np.abs(x) + .30 * wig) / .21) ** 2), np.exp(-((x + .35 * wig + .2) / .21) ** 2) * (1 - step(z, -1.2, -.4)) * step(y, 8, 9), np.exp(-((y - 9.2 + .75 * np.abs(x) + .28 * wig) / .21) ** 2) * step(-z, 5, 6.5)]) * top; q.over(q.wide(seam, 3) * .8, (.120, .072, .040), .9, 0); q.over(seam * .92, (.040, .024, .015), .95, 0); q.H -= 1.3 * seam
    cr = step(q.n(.21, 9, 2, kind=1), .885, .965) * bone * (1 - seam); q.over(cr * .85, (.050, .032, .022), .95, 0); q.H -= .9 * cr; so = bone * step(big + .5 * n + .25 * step(y, 4, 13), .16, .42); q.over(so * .62, (.055, .044, .036), .95, 0); q.over(bone * step(q.n(.9, 12, 2, (1, .14, 1)) + .3 * n, .16, .34) * step(y, 0, 3) * .35, (.150, .092, .050), .9, 0)
    ch = (1 - bone) * (1 - eye) * step(q.sat, .16, .28); q.over(ch * .9, np.array((.140, .092, .064)) * (.45 + 1.8 * np.clip(q.L0, 0, .6) + .5 * f)[..., None], .70, .35); V = np.array([[-3., 2.2, 9.5], [4.9, 2.2, 9.5], [1., -7.2, 9.]]); d = [np.sqrt(((x - a) ** 2 + (y - b_) ** 2 + (z - c) ** 2)) for a, b_, c in V]; spill = np.maximum.reduce([np.exp(-(d[0] / 3.3) ** 2), np.exp(-(d[1] / 3.3) ** 2), .75 * np.exp(-(d[2] / 3.6) ** 2)]) * bone; gap = bone * step(.40 - q.L0, 0, .12) * spill; q.over(eye, np.array((.100, .420, .070)) * (.4 + 1.4 * q.L0)[..., None], .3, 0); q.E = np.clip(eye * (.25 + 1.0 * step(q.L0, .25, .6)) + .20 * spill + .5 * gap, 0, 1)[..., None] * np.array((.20, .80, .13), np.float32); q.done()


def copper_rang(q):
    """Carved wood under old copper paint: it may shine at the rubbed edge, but it no longer goes white when it tilts."""
    n, f, big = q.n(.22, 1), q.n(1.6, 2, 2), q.n(.05, 3); L, W = q.L0, q.wide(q.L0, 6); q.C = q.C * (.86 + .10 * n)[..., None]; q.over(step(W - L, .03, .12) * .55, (.045, .032, .022), .92, 0); q.over(step(big + .5 * n, .05, .30) * .28, (.105, .075, .050), .9, 0); q.R = np.maximum(q.R, .80 + .08 * n); q.M *= .15; q.done()


def cliff_spear(q):
    """Wings, socket and blade of one grey steel that takes the light broadly, not in a flash."""
    x, y, z = (q.P[..., i] for i in range(3)); red = step(q.sat, .34, .46); head = (1 - red) * step(y, 51.5, 53); foot = (1 - red) * step(-y, 66, 70); tarnish(q, np.maximum(head, foot), (.040, .040, .044), (.200, .200, .205), (.440, .435, .420), .28, .76, .60, .40); ed = head * step(y, 96, 100) * step(np.abs(across(q, lambda V: V[:, 1] > 96)), .62, .74); q.over(ed * .55, (.54, .54, .53), .55, .4); q.R = np.maximum(q.R, .55); q.done()


def cliff_buckler(q):
    """The boards of its back came through the front in two brown holes; and nothing on it is a mirror any more."""
    def behind(V, N, L):
        from touchhand import zbuf; new = q.UV[:, 1] > .8; X = np.column_stack([(V[:, 0] + 30) * 4, (V[:, 1] + 30) * 4, V[:, 2]]); F = L[0][~new[L[0]].any(1)]; Z = zbuf(X, F.astype(np.int64), 240, 240)[0]; Z = nd.minimum_filter(np.where(Z < -1e8, 99, Z), 9); lim = Z[np.clip(X[:, 1].astype(int), 0, 239), np.clip(X[:, 0].astype(int), 0, 239)] - .5; m = new & (V[:, 2] > lim) & (np.hypot(V[:, 0], V[:, 1]) < 22); V2 = V.copy(); V2[m, 2] = lim[m]; print('buckler:', int(m.sum()), 'points of the boards back behind the face, at most', round(float((V - V2)[:, 2].max()), 1), 'cm'); return V2, N
    q = q.shaped(behind); f = q.up; n = q.n(.3, 1); q.C = np.where(f[..., None] > 0, q.C * (.80 + .10 * n)[..., None] * np.array((1.0, .98, .95), np.float32), q.C); q.over(f * step(q.wide(q.L0, 6) - q.L0, .03, .12) * .5, (.045, .038, .032), .85, .1); q.over(f * step(q.n(.10, 4) + .4 * n, .12, .36) * .30, (.150, .082, .045), .85, .1); q.R = np.maximum(q.R, .62 * f); q.M *= 1 - .5 * f; q.done(tall=1.25)


def scale_shield(q):
    """Scales are horn: they glow like embers, but the sky does not turn them pink."""
    f = q.up; n = q.n(.25, 1); sc = f * step(q.wide(q.sat, 2), .42, .54); q.C = q.C * (1 - .10 * sc)[..., None]; q.over(sc * step(q.wide(q.L0, 8) - q.L0, .03, .14) * .5, (.045, .014, .010), .85, 0); q.R = np.maximum(q.R, sc * (.74 + .08 * n)); q.M *= 1 - sc; rim = f * (1 - sc); q.over(rim * .28, (.100, .078, .056), None, None); q.R = np.maximum(q.R, rim * .62); q.M *= 1 - .45 * rim; q.done(tall=1.25)


def road_lute(q):
    """Seen from behind it was a paddle: staves of dark walnut with pale fillets between them, and a rim of bone all round the body."""
    from touchbolts import ramp; x, y, z = (q.P[..., i] for i in range(3)); L = q.L0; n, f, big = q.n(.35, 1), q.n(2.4, 2, 3, ), q.n(.10, 3); V = q.V[np.unique(q.F)] * cm; Y = np.arange(-41, 8, 1.5); hw = np.array([np.abs(V[np.abs(V[:, 1] - a) < 1.6][:, 0]).max() for a in Y]); w = np.interp(y, Y, hw); zf = np.interp(y, Y, [V[(np.abs(V[:, 1] - a) < 1.6)][:, 2].max() for a in Y]); body = 1 - step(y, 3.0, 5.5); back = body * step(zf - z, .9, 1.2) * step(-q.N[..., 2] + .75, 0, .25); a = np.arctan2(x, np.maximum(zf - .6 - z, .01) * 1.15) / np.pi * 11 + .5; k = np.floor(a); d = np.abs(a - k - .5); fil = step(d, .415, .455); tone = .82 + .36 * np.abs(np.sin(k * 12.9898 + 4.1) * 43758.5 % 1)
    gr = q.n(1.1, 11, 3, (1, .05, 1)) + .5 * q.n(4., 12, 2, (1, .05, 1)); wood = ramp(np.clip(.5 + .8 * gr + .25 * n, 0, 1), (0, (.050, .028, .017)), (.5, (.115, .066, .038)), (1, (.200, .122, .072))) * tone[..., None]; q.over(back, wood, .58, 0); q.over(back * fil, np.array((.430, .345, .225)) * (1 + .5 * gr + .2 * n)[..., None], .60, 0); q.over(back * np.exp(-((d - .40) / .018) ** 2) * .8, (.022, .014, .010), .8, 0); q.H += back * (.6 * fil + .5 * (1 - (d / .4) ** 2) * (1 - fil)); rim = body * np.maximum(step(zf - z, .10, .25) * (1 - step(zf - z, 1.15, 1.35)) * (1 - step(q.N[..., 2], .35, .6)), step(np.abs(x) / w, .925, .945) * step(q.N[..., 2], .3, .5)) * step(y, -40.5, -39.5); q.over(rim, np.array((.560, .500, .385)) * (1 + .4 * n + .25 * f)[..., None], .60, 0); q.over(rim * step(np.abs((y * .55 + 40) % 1 - .5), .42, .46) * .8, (.045, .030, .020), .8, 0)
    neck = step(y, 3, 5) * (1 - step(y, 26, 27)) * step(-q.N[..., 2], -.2, .2); q.over(neck * .85, wood * 1.05, .52, 0); q.over(back * step(big + .5 * n, .14, .34) * .35, (.045, .030, .022), .85, 0); q.done()


def blood_rapier(q):
    """The point had grown round like a crook: laid straight again and ground to a needle. The wires of the basket are as thick as a finger bone."""
    def straight(V, N, L):
        from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import dijkstra
        y0 = 84.; top = V[:, 1].max(); up = V[:, 1] > y0 - 6; k = weld(V); n = k.max() + 1; P = np.stack([np.bincount(k, V[:, i], n) for i in range(3)], 1) / np.maximum(np.bincount(k, minlength=n), 1)[:, None]; near = np.zeros(len(V)); F = np.concatenate(L); f = k[F]; e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); d = np.linalg.norm(P[e[:, 0]] - P[e[:, 1]], axis=1); A = coo_matrix((d + 1e-6, (e[:, 0], e[:, 1])), shape=(n, n)).tocsr(); A = A.maximum(A.T); src = np.flatnonzero((P[:, 1] > 60) & (P[:, 1] < y0)); D = dijkstra(A, directed=False, indices=src); far = (D + (P[src, 1] - y0)[:, None]).min(0)
        g = far[k]; hook = (V[:, 1] > y0) & np.isfinite(g) & (g > 0); s = g[hook]; end = s.max(); K = np.linspace(0, end, 15); c = np.array([V[hook][np.abs(s - x) < end / 13].mean(0) if (np.abs(s - x) < end / 13).any() else [np.nan] * 3 for x in K]); ok = np.isfinite(c[:, 0]); axis = V[(V[:, 1] > 60) & (V[:, 1] < y0)].mean(0); c[0] = [axis[0], y0, axis[2]]; ok[0] = True; c = np.column_stack([np.interp(K, K[ok], c[ok, i]) for i in range(3)]); c[1:-1] = (c[:-2] + 2 * c[1:-1] + c[2:]) / 4; u = np.linspace(0, end, 400); C = np.column_stack([np.interp(u, K, c[:, i]) for i in range(3)]); C[:, :2] = np.column_stack([nd.gaussian_filter1d(C[:, i], 14, mode='nearest') for i in range(2)]); T = np.gradient(C, axis=0); T[:, 2] = 0; T /= np.linalg.norm(T, axis=1, keepdims=True); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]
        i = np.array([np.argmin(((C - p) ** 2).sum(1) + .02 * (u - x) ** 2) for p, x in zip(V[hook], s)]); o = V[hook] - C[i]; t = T[i]; side = np.column_stack([t[:, 1], -t[:, 0], 0 * t[:, 0]]); a = (o * side).sum(1); along = l[i] + (o * t).sum(1); z = np.clip(along / l[-1], 0, 1); thin = 1 - .90 * z ** 1.6; V2 = V.copy(); half = np.abs(V[(V[:, 1] > 74) & (V[:, 1] < y0), 0] - axis[0]).max(); V2[hook] = np.column_stack([axis[0] + np.clip(a, -half, half) * thin, y0 + z * (top - y0), axis[2] + o[:, 2] * thin]); M = N[hook]; N2 = N.copy(); N2[hook] = np.column_stack([(M * side).sum(1), (M * t).sum(1), M[:, 2]])
        r = np.hypot(V[:, 0] - axis[0], V[:, 2] - axis[2]); wire = step(V[:, 1], 1, 4) * (1 - step(V[:, 1], 31, 33)) * step(r, 2.0, 3.2); m = np.stack([np.bincount(k, N[:, i], n) for i in range(3)], 1); m /= np.linalg.norm(m, axis=1, keepdims=True) + 1e-9; V2 += m[k] * (wire * .26)[:, None]; print('rapier: hook of', round(float(l[-1]), 1), 'cm laid straight'); return V2, N2 / (np.linalg.norm(N2, axis=1, keepdims=True) + 1e-9)
    def joined(V, N, L):
        x, y, z = V.T; V2 = V.copy(); r = np.hypot(x - 2, z); a = step(-y, -12, -2.5) * (x < 1.2) * (r > 2.1) * (y > 2.2); V2 += (a ** 1.5)[:, None] * [2.6, -4.6, 0]; V2[:, 2] *= 1 - .45 * a ** 1.5; b = np.clip((x - 5) / 4.2, 0, 1) ** 2 * (y > 20.5) * (y < 27); V2 += b[:, None] * [-5.9, 1.9, .3]; m = y > 84; hw = .92 * (1 - np.clip((y - 84) / 14.2, 0, 1) ** 1.7) + .02; V2[m, 0] = 1.94 + np.clip(V[m, 0] - 1.94, -hw[m], hw[m]); print('rapier: both loose ends of the basket meet the hilt'); return V2, N
    q = q.shaped(straight).shaped(joined, 2); tarnish(q, (1 - step(q.P[..., 1], 27, 30)) * (1 - step(q.sat, .32, .46)), (.090, .080, .072), (.340, .315, .290), (.660, .620, .565), .26, .72, .50, .35); y = q.P[..., 1]; L, W = q.L0, q.wide(q.L0, 6); f, n = q.n(5., 2, 2), q.n(.6, 1); blade = step(y, 26, 30); q.over(blade * step(W - L, .02, .08) * .5, (.055, .050, .052), .6, .6); q.over(blade * step(y + 9 * n, 76, 92) * step(f + n, -.15, .25) * .55, (.150, .012, .014), .34, .2); q.R += (np.maximum(q.R, .34) - q.R) * blade; q.done(512, 84)


def silver_chalice(q):
    """What is in the cup is deep: nearly black at the rim, red where the light goes in, with a skin on it that has begun to set."""
    x, y, z = (q.P[..., i] for i in range(3)); r = np.hypot(x, z); red = step(y, 13.6, 13.75) * (1 - step(y, 14.05, 14.2)) * (1 - step(r, 10.1, 10.4)) * step(np.abs(q.N[..., 1]), .5, .8); n, f = q.n(.35, 1), q.n(1.6, 2); u = r / 10.2 + .10 * n; gem = step(q.sat, .45, .60) * (1 - step(y, 1, 2)); tarnish(q, 1 - gem, (.082, .074, .066), (.330, .305, .275), (.660, .620, .560), .22, .72, .50, .40); q.over((1 - gem) * step(q.n(.13, 21) + .5 * n, .10, .34) * .40, (.070, .058, .046), .80, .10)      # one cup: foot, stem and bowl have gone brown together
    from touchbolts import ramp; q.over(red, ramp(np.clip(u, 0, 1), (0, (.335, .016, .020)), (.45, (.235, .010, .014)), (.80, (.105, .005, .008)), (1, (.040, .004, .005))), .10, 0); clot = red * step(f + .4 * n, .16, .30) * step(u, .55, .8); q.over(clot * .8, (.060, .008, .008), .45, 0); a = np.arctan2(z, x); hi = red * np.exp(-((r - 6.4 - .5 * n) / .42) ** 2) * (1 - step(np.abs(a - .9), .35, .62)); q.over(hi * .62, (.80, .42, .40), .08, 0); q.H += red * (.8 * np.sin(r * 1.7 + 2 * n) * (1 - u) + .5 * clot); ring = step(y, 14.05, 14.3) * (1 - step(y, 15.0, 15.6)) * (1 - step(r, 10.4, 10.7)); q.over(ring * step(n + .5 * f, -.2, .2) * .7, (.120, .010, .012), .35, .1); q.done(512, 84)


def mask_idol(q):
    """It was a tube, and from above he seemed to carry a mug: a lid of end grain now lies in it, split and painted."""
    def lid(V, N, L):
        from touchhand import zbuf
        X = np.column_stack([(V[:, 0] + 12) * 8, (V[:, 2] + 12) * 8, V[:, 1]]); Z = zbuf(X, L[0].astype(np.int64), 192, 192)[0]; c = np.array([.4, -.9]); r = np.hypot(V[:, 0] - c[0], V[:, 2] - c[1]); e = (V[:, [0, 2]] - c) / np.maximum(r, .1)[:, None]; inward = N[:, 0] * e[:, 0] + N[:, 2] * e[:, 1]; high = Z[np.clip(X[:, 1].astype(int), 0, 191), np.clip(X[:, 0].astype(int), 0, 191)]; inside = (((V[:, 0] - .4) / 7.0) ** 2 + ((V[:, 2] + 1.3) / 6.3) ** 2 < 1) & (V[:, 1] > 8.6) & (V[:, 1] < 15.2) & ((V[:, 1] > high - .5) | (r < 6.4)) & ((inward < -.15) | (N[:, 1] > .45)); y = 15.0 + .7 * (1 - (r / 7.) ** 2); V2, N2 = V.copy(), N.copy(); V2[inside, 1] = np.maximum(V[inside, 1], y[inside]); flat = inside & (N[:, 1] > .45); N2[flat] = [0, 1, 0]; print('idol:', int(inside.sum()), 'points of the hollow lifted'); return V2, N2
    def higher(V, N, L): r = np.hypot(V[:, 0] - .4, V[:, 2] + .9); m = (r < 7.5) & (V[:, 1] > 14.7) & (V[:, 1] < 15.9); V2 = V.copy(); V2[m, 1] = 17.1 + 1.2 * (1 - (r[m] / 7.4) ** 2); print('idol: lid up by two centimetres,', int(m.sum()), 'points'); return V2, N
    q = q.shaped(lid).shaped(higher, 2); x, y, z = (q.P[..., i] for i in range(3)); r = np.hypot(x - .4, z + .9); a = np.arctan2(z + .9, x - .4); n, f = q.n(.5, 1), q.n(4., 2); top = step(y, 14.2, 14.8) * (1 - step(r, 7.3, 7.7)) * step(q.N[..., 1], .35, .6); rings = np.abs((r * 1.35 + .7 * n) % 1 - .5) * 2; from touchbolts import ramp
    q.over(top, ramp(np.clip(.25 + .5 * rings + .25 * f, 0, 1), (0, (.085, .058, .036)), (.5, (.225, .160, .100)), (1, (.350, .265, .170))), .92, 0); split = top * np.maximum.reduce([np.exp(-(((a - w + np.pi) % (2 * np.pi) - np.pi) * r / (.16 + .03 * r)) ** 2) * step(r, s0, s0 + .8) for w, s0 in ((.4, .5), (2.3, 1.8), (-1.6, 1.2), (-2.7, 3.0))]); q.over(split, (.022, .015, .010), .95, 0); q.H += top * (.5 * rings) - split * 2.2; band = top * np.exp(-((r - 4.6 - .15 * n) / .42) ** 2); q.over(band * step(f, -.25, .1) * .85, (.060, .235, .205), .85, 0); eye = top * (1 - step(r, 1.2, 1.5)); q.over(eye * .85, (.300, .050, .034), .85, 0); q.over(top * step(r, 6.0, 7.4) * .7, (.040, .028, .020), .95, 0)
    g = q.n(2.2, 9, 3, (1, .10, 1)); X, Y = x + .12 * n, y + .15 * n; bk = step(-q.N[..., 2], .05, .3) * step(-z, .5, 2); ax = np.abs(X); e = np.hypot(ax / 5.4, (Y - 4.0) / 5.9); face = bk * (1 - step(e, .95, 1.0)); wash = step(g + .35, -.18, .10); q.over(face * wash * .85, np.array((.095, .285, .260)) * (1 + .6 * g + .3 * n)[..., None], .92, 0); rim_ = bk * step(e, .90, .94) * (1 - step(e, 1.03, 1.08)); q.over(rim_ * .9, (.045, .030, .020), .95, 0); q.H -= 1.6 * rim_      # a second face looks back over his shoulder
    ey = np.hypot((ax - 2.35) / 1.55, (Y - 4.6 - .22 * (ax - 2.35)) / .80); lid_ = face * step(ey, .92, 1.05) * (1 - step(ey, 1.38, 1.55)); hol = face * (1 - step(ey, .90, 1.02)); q.over(lid_ * .92, np.array((.470, .400, .270)) * (1 + .4 * g)[..., None], .9, 0); q.over(hol, (.014, .010, .008), .95, 0); q.H += 1.0 * lid_ - 2.6 * hol; nose = face * np.exp(-(ax / (.45 + .10 * np.clip(6 - Y, 0, 4))) ** 4) * step(Y, 1.7, 2.1) * (1 - step(Y, 6.6, 7.2)); q.over(nose * .75, np.array((.255, .185, .110)) * (1 + .6 * g)[..., None], .9, 0); q.H += 2.0 * nose; mo = Y - .55 + .16 * ax * ax * .55; mouth_ = face * (1 - step(np.abs(mo), .30, .42)) * (1 - step(ax, 2.5, 2.8)); lips = face * (1 - step(np.abs(mo), .80, .95)) * (1 - step(ax, 2.9, 3.2)) * (1 - mouth_); q.over(lips * .9, np.array((.300, .062, .040)) * (1 + .6 * g)[..., None], .9, 0); q.over(mouth_, (.014, .010, .008), .95, 0); q.H += .9 * lips - 2.0 * mouth_; tooth = mouth_ * step(np.abs((ax * 1.15) % 1 - .5), .12, .2) * (1 - step(ax, 1.9, 2.2)); q.over(tooth * .85, (.430, .370, .260), .7, 0)
    [q.over(face * (1 - step(np.abs(Y - h + .10 * ax * ax * .6), .16, .28)) * (1 - step(ax, w - .3, w)) * wash * .9, c, .92, 0) for h, w, c in ((7.7, 3.6, (.330, .070, .042)), (8.7, 2.7, (.420, .350, .220)))]; [q.over(face * (1 - step(np.abs(Y - 2.6 + .55 * (ax - 3.2) + k * .85), .13, .24)) * step(ax, 2.7, 3.0) * wash * .9, (.330, .070, .042), .92, 0) for k in (0, 1, 2)]; q.done(512, 84)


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
    def hairs(V, F): lab = islands(V, F); lf = lab[F[:, 0]]; return [(np.unique(F[lf == i]), lf == i) for i in np.unique(lf) if (lf == i).sum() <= 8 and V[F[lf == i]].reshape(-1, 3)[:, 1].min() > -42 and V[F[lf == i]].reshape(-1, 3)[:, 1].max() < 14 and np.ptp(V[F[lf == i]].reshape(-1, 3)[:, 1]) > 9]
    def feathers(V, N, L):
        V2 = V.copy(); c = 0
        for F in L[:2]:
            for p, _ in hairs(V, F): x = V[p]; t = np.clip((x[:, 1].max() - x[:, 1]) / np.ptp(x[:, 1]), 0, 1); A = np.column_stack([np.ones(len(p)), t]); mid = A @ np.linalg.lstsq(A, x, rcond=None)[0]; o = x - mid; u = np.linalg.svd(o[:, [0, 2]] - o[:, [0, 2]].mean(0))[2][0]; w = o[:, [0, 2]] @ u; g = np.sin(np.pi * np.clip(t * .82 + .12, 0, 1)) ** .7; k = 1.15 * g; s_ = np.where(np.abs(w) > 1e-3, np.sign(w), np.where(np.arange(len(p)) % 2, 1, -1)); V2[np.ix_(p, [0, 2])] = mid[:, [0, 2]] + (s_ * np.maximum(k, np.abs(w)))[:, None] * u; c += 1
        print('staff:', c, 'hairs grown to feathers'); return V2, N
    q = q.shaped(split).shaped(feathers, 2); n, f = q.n(.4, 1), q.n(3., 2, 2); L = q.L0; V = q.V * cm; H = [m for _, m in hairs(V, q.F)]; fm = raster(q.UV % 1.0000001, q.F[np.any(H, 0)], V, q.S)[1].astype(np.float32) if H else 0 * n; y = q.P[..., 1]; bar = step(np.abs((y * .30 + .4 * n) % 1 - .5), .20, .30); tip_ = step(-y, 26, 31)
    q.over(fm, np.array((.085, .060, .040)) * (1 + .4 * f)[..., None], .97, 0); q.over(fm * bar * .8, np.array((.265, .205, .130)) * (1 + .4 * f)[..., None], .97, 0); q.over(fm * tip_ * .8, (.400, .340, .240), .95, 0); q.R += (np.maximum(q.R, .80) - q.R) * (1 - step(q.M, .3, .6)); q.over(step(f + .5 * n, .10, .40) * .28, (.095, .066, .042), .92, 0); q.done(512, 84)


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


def lathed(prof, seg, u=(0, 1), v=(0, 1)):
    """Turned on the wheel about y: prof: (radius, height) from below; own coordinates: round it, along it."""
    P = np.array(prof, float); a = np.linspace(-np.pi, np.pi, seg + 1); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; s /= s[-1]; t = np.gradient(P, axis=0); n = np.column_stack([t[:, 1], -t[:, 0]]); n /= np.linalg.norm(n, axis=1, keepdims=True); m, w = len(P), seg + 1
    V = np.stack([np.outer(P[:, 0], np.sin(a)), np.repeat(P[:, 1:2], w, 1), np.outer(P[:, 0], np.cos(a))], -1).reshape(-1, 3); N = np.stack([np.outer(n[:, 0], np.sin(a)), np.repeat(n[:, 1:2], w, 1), np.outer(n[:, 0], np.cos(a))], -1).reshape(-1, 3); U = np.stack([np.tile(u[0] + (u[1] - u[0]) * np.linspace(0, 1, w), (m, 1)), np.repeat((v[0] + (v[1] - v[0]) * s)[:, None], w, 1)], -1).reshape(-1, 2); i, j = np.meshgrid(np.arange(m - 1), np.arange(seg), indexing='ij'); b = (i * w + j).ravel(); return V, N, U, np.concatenate([np.column_stack([b, b + 1, b + w]), np.column_stack([b + 1, b + w + 1, b + w])])


def slime_jar(q):
    """The slime clung to the glass as two frilled handles, and between them one saw grey: it is pressed flat now, a body of slime fills the jar all round, and above it is dark wet glass."""
    uv = (q.UV % 1 * q.S).astype(int).clip(0, q.S - 1); wall = lambda y: np.interp(y, [-18, -15.5, -13, 2, 4, 6.5, 9], [11.6, 12.4, 13.05, 13.05, 12.4, 10.9, 10.2])
    def flat(V, N, L): c = q.C0[uv[:, 1], uv[:, 0]]; r = np.hypot(V[:, 0], V[:, 2]); w = wall(V[:, 1]); m = (c[:, 2] - c[:, 0] > .10) & (V[:, 1] > -16.5) & (V[:, 1] < 7) & (r > w); f = np.where(m, (w + (r - w) * .30) / np.maximum(r, .1), 1); e = V * [1, 0, 1] / np.maximum(r, .1)[:, None]; k = ((r > w - 1.6) & (r < w + .5) & (V[:, 1] < 8.5) & (V[:, 1] > -17) & (c[:, 2] - c[:, 0] > -.02) & ((N * e).sum(1) > .15))[:, None]; N2 = np.where(k, e + .25 * N, N); print('jar:', int(m.sum()), 'points pressed flat'); return V * np.column_stack([f, 0 * f + 1, f]), N2 / np.linalg.norm(N2, axis=1, keepdims=True)
    q = q.shaped(flat); Y = [(-17.5, 11.0), (-15.5, 11.9), (-13, 12.55), (-6, 12.6), (2, 12.55), (4, 11.9), (6.3, 10.5)]; q = q.grow(lambda i: lathed([(r, y) for y, r in (Y, Y, Y[::2])[i]], (26, 16, 10)[i])); x, y, z = (q.P[..., i] for i in range(3)); L = q.L0; r, g, b = (q.C0[..., i] for i in range(3)); from touchbolts import ramp, top
    new = 1 - q.up; glass = np.maximum(step(b - r, -.03, .02) * step(y, -17.6, -17.2) * (1 - step(y, 8.4, 9.0)), new); n, f, big = q.n(.16, 1), q.n(.55, 2), q.n(.075, 3); slime = glass * step(q.wide(b - r, 1.5), .26, .36) * (1 - new); level = 3.1 + 2.6 * big + 1.1 * n; body = glass * (1 - slime) * (1 - step(y - level, -.15, .15)); air = glass * (1 - slime) * (1 - body)
    d = q.P * np.array([1, .62, 1], np.float32) / 100; X = [d[..., i] * 100 + 1.6 * w for i, w in enumerate((n, big * 2, f))]; vein = q.nx(X, .115, 31, 2, 1); thin = q.nx(X, .30, 33, 2, 1); t = np.clip(.16 + .80 * top(vein, body, .60, .97) + .28 * top(thin, body, .72, .98) + .35 * n + .16 * (y + 17) / 20, 0, 1); c = ramp(t, (0, (.010, .062, .098)), (.35, (.020, .150, .215)), (.70, (.060, .360, .450)), (1, (.220, .640, .700))); q.over(body, c, .12, 0); q.H += body * 1.6 * t
    cell = q.n(.62, 41, 1, kind=2); size = step(q.n(.21, 42), .02, .22); bub = body * size; ball = bub * (1 - step(cell, .19, .25)); ring = ball * step(cell, .11, .18); q.over(ball * .55, (.050, .300, .380), .08, 0); q.over(ring * .75, (.420, .800, .820), .08, 0); q.H += 1.2 * ball * np.clip(1 - cell / .25, 0, 1); line = glass * (1 - slime) * np.exp(-((y - level) / .30) ** 2); q.over(line * .85, (.260, .680, .730), .08, 0); q.H += line * .8
    a = np.arctan2(x, z); q.over(air, np.array((.040, .062, .070)) * (1 + .5 * n)[..., None], .16, .0); run = air * step(q.n(.55, 51, 2, (1, .12, 1), 1), .74, .90) * step(level + 7 * step(f, -.1, .3) - y, 0, 3); q.over(run * .7, (.040, .235, .300), .10, 0); shine = np.maximum(np.exp(-((a - .55) / .055) ** 2), .55 * np.exp(-((a + 2.35) / .07) ** 2)) * step(y, 2, 4) * (1 - step(y, 6.2, 7.6)); q.over(air * shine * .55, (.42, .50, .52), .1, 0)
    q.over(slime, q.C0 * np.array((.62, .86, .92)), .12, 0); q.over(slime * step(q.wide(L, 5) - L, .01, .10) * .6, (.012, .110, .165), .14, 0); q.E = np.clip(((body * (.05 + .55 * t ** 1.6) + ball * .25 + line * .35 + slime * np.clip(L - .25, 0, 1) * .75))[..., None] * np.array((.05, .52, .72), np.float32), 0, 1); q.done(512, 84, tall=1.25)


def gate_shield(q):
    """The boards at the back ended in a wavy black line, because the edge had been felt for round every band. Now a straight iron rim. In front the ends of the bands are iron all the way round, not bare bright squares."""
    def rim(V, N, L):
        V2, N2, U = V.copy(), N.copy(), q.UV.copy(); lo, hi = V[:, :2].min(0), V[:, :2].max(0); at = len(V) - 1295
        for na, nr, k, plates in ((56, 7, 12, 2), (30, 4, 7, 2), (16, 2, 4, 0)):
            d = np.arange(at, at + 1 + na * nr); b = np.arange(d[-1] + 1, d[-1] + 1 + 4 * na); at += 1 + na * nr + 4 * na + 2 * (6 * k + 8 * plates); P = V[d]; c = P[0, :2]; e = P[-na:, :2] - c; R = np.linalg.norm(e, axis=1); u = e / R[:, None]; hx, hy = np.abs(e[:, 0]).max() + .3, np.abs(e[:, 1]).max() + .3; rr = 5.0; s = np.linspace(5, 90, 3000); X = np.abs(u[:, 0:1] * s), np.abs(u[:, 1:2] * s); inn = np.hypot(np.maximum(X[0] - (hx - rr), 0), np.maximum(X[1] - (hy - rr), 0)) <= rr; R2 = np.array([s[i].max() for i in inn]); Q = lambda x, y: np.column_stack([np.ones_like(x), x * x, y, y * y, x * x * y]); co = np.linalg.lstsq(Q(P[:, 0], P[:, 1]), P[:, 2], rcond=None)[0]
            f = np.linspace(0, 1, nr + 1)[1:] ** .9; X2 = np.concatenate([[c]] + [c + u * (R2 * g)[:, None] for g in f]); V2[d] = np.column_stack([X2, np.minimum(Q(X2[:, 0], X2[:, 1]) @ co, 0) - .15]); U[d] = np.column_stack([.5 * np.clip((X2[:, 0] - lo[0]) / (hi[0] - lo[0]), .004, .996), .8 + .2 * (.02 + .96 * np.clip(.5 + (X2[:, 1] - c[1]) / (hi - lo).max() * .96, .01, .99))]); E = V2[d[-na:]]; o = np.column_stack([u, 0 * R]); V2[b] = np.concatenate([E + o * 1.9 + [0, 0, 1.6], E + o * 1.5 - [0, 0, 1.1], E - o * 1.2 - [0, 0, 1.2], E - o * 1.6 + [0, 0, .2]])
        print('shield: rim', round(float(hx), 1), round(float(hy), 1)); return V2, N2, U
    def shut(V, N, L): m = (q.UV[:, 1] <= .8) & (V[:, 2] < -7.4) & ((np.abs(V[:, 0]) > 24) | (np.abs(V[:, 1]) > 50)); V2 = V.copy(); V2[m, 2] -= 2.9; print('shield:', int(m.sum()), 'points of the frame drawn back on to the boards'); return V2, N
    q = q.shaped(rim).shaped(shut, 2); n, f = q.n(.25, 1), q.n(1.6, 2, 2); front = q.up; L = q.wide(q.L0, 3); sat = q.wide(q.sat, 3); x, y, z = (q.P[..., i] for i in range(3)); edge = np.maximum(step(np.abs(x), 33.5, 35.0), step(np.abs(y), 58.5, 60.0)); iron = front * step(q.M, .25, .5); pale = front * step(q.L0, .40, .54) * (1 - step(sat, .16, .28)) * edge; from touchbolts import ramp
    c = ramp(np.clip(.45 + .6 * n + .4 * f, 0, 1), (0, (.095, .070, .055)), (.5, (.170, .140, .120)), (1, (.255, .225, .200))); q.over(pale * .92, c, .68, .55); q.R += (np.maximum(q.R, .58) - q.R) * front * edge; band = (1 - front) * edge * step(-z, 9, 10); q.over(band * .85, np.array((.120, .085, .062)) * (1 + .5 * n + .4 * f)[..., None], .80, .15); q.done(512, 84, tall=1.25)


BOOK = dict(w_gate_shield=gate_shield, w_frost_skull=frost_skull, w_pit_axe=pit_axe, w_powder_pistol=powder_pistol, w_blood_rapier=blood_rapier, w_silver_chalice=silver_chalice, w_mask_idol=mask_idol, w_mask_staff=mask_staff, w_map_tome=map_tome, w_slime_jar=slime_jar, w_executioner=executioner, w_night_katana=night_katana, w_black_dagger=black_dagger, w_dragon_sword=dragon_sword, w_lotus_staff=lotus_staff, w_skull_orb=skull_orb, w_copper_rang=copper_rang, w_cliff_spear=cliff_spear, w_cliff_buckler=cliff_buckler, w_scale_shield=scale_shield, w_road_lute=road_lute)
if __name__ == '__main__':
    for n in sys.argv[1:] or BOOK: BOOK[n](Thing(n))
