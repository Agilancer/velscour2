"""The last hand over the twenty heroes as they first stand there: the painter's own sheet at full size, then colour, dirt, scars and blood, laid on by place on the body, not by place on the sheet.

    . tools/meshy/env.sh; MESHY_RAW=<folder of raw models> $PY tools/forge/touch.py [names...] [--view out.jpg]      all twenty without a name; recipes: tools/forge/touchbook.py

It starts from the raw sheet every time, so it may be run as often as one likes, after part.sh. Most recipes change only the pictures; some also bolt things on, press a few points into shape, cut a web or drop loose splinters (what of that can be undone: docs/briefs/painter_state.md).
Without the raw model it takes the sheet that is in the .glb, twice the size; on a suit that is painted already it then stops. After it: tools/forge/relief.py --add <names>."""
import io, json, math, os, struct, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from scipy.spatial import cKDTree
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow'), os.path.join(ROOT, 'tools', 'forge')]
from bring import raster
from tools.forge import forge as FG
import intake as I, monsters as MO
from stretch import Glb, OUT, glb
from touchhand import Hand
S = 2048; LUM = np.array([.30, .59, .11])
step = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, np.float32) - a) / (b - a), 0, 1))


class Body(Hand):
    """One hero, spread out: for every dot of the sheet, where on the body it lies (P, metres), which way it looks (N), whose bone moves it (w) and which piece it belongs to."""
    def __init__(s, n, read=False):
        s.n = n; s.G = Glb(os.path.join(OUT, n + '.glb')); s.new = {}; s.things = []; s.pieces = []; s.read = read; s.strip(); s.upright(); s.before(); import touchbolts as TB; rm = s.room() if n in TB.ROOMY else s.extras().get('room', 1.); b = s.G.body(); s.bn, s.at0, ex = b['bn'], b['at'], b['ex']; a = b['prim']['attributes']; V, F, W = b['V'], b['F'], b['W']; NV = s.G.view(a['NORMAL']).astype(float)[:, :3]; UV = s.G.view(a['TEXCOORD_0']).astype(float); s.V, s.F, s.UV, s.NV, s.V0, s.NV0 = V, F, UV, NV, V, NV
        W = W / np.maximum(W.sum(1, keepdims=True), 1e-9); A, s.m = raster(UV % 1.0000001, F, np.column_stack([V, NV]).astype(float), S); s.P, s.N = A[..., :3].astype(np.float32), A[..., 3:6].astype(np.float32); s.N /= np.linalg.norm(s.N, axis=-1, keepdims=True) + 1e-9
        s.W = W; s._w = {}; s.at = {k: s.at0[i] for i, k in enumerate(s.bn)}; s.k = ex.get('neck', s.at['neck'][1]) / 1.5; s.slots = {}
        sl = np.full((len(F), 3), -1.); o = 0
        for i, (k, (x, c)) in enumerate(ex.get('cuts', {}).items()): sl[x // 3:(x + c) // 3] = i; s.slots[k] = i
        full = s.G.view(b['prim']['indices']).reshape(-1, 3).astype(int); T = np.concatenate([full[x // 3:(x + c) // 3] for x, c in ex['cuts'].values()]); ids = np.concatenate([np.full(c // 3, i) for i, (x, c) in enumerate(ex['cuts'].values())]); U = UV[T].reshape(-1, 2) % 1.0000001; z, hit = raster(U, np.arange(len(U)).reshape(-1, 3), np.repeat(ids, 3)[:, None].astype(float), S); s.piece = np.where(hit, np.round(z[..., 0]), -1).astype(np.int8)
        raw = os.path.join(os.environ.get('MESHY_RAW', 'meshy_raw'), n, 'rig2.glb'); s.raw = os.path.exists(raw); g = s.G.g
        if s.raw: R = I.Glb(raw); mt = R.g['materials'][0]; pb = mt['pbrMetallicRoughness']; small = lambda p: p if rm == 1 else (lambda q: (q.paste(p.resize((int(round(S * rm)),) * 2, Image.LANCZOS)), q)[1])(Image.new('RGB', (S, S))); pic = lambda t: np.asarray(small(R.image(t).convert('RGB').resize((S, S), Image.LANCZOS)), np.float32) / 255; s.B, s.O, s.H = pic(pb['baseColorTexture']), pic(pb['metallicRoughnessTexture']), pic(mt['normalTexture'])
        elif not read and s.pic('base').width >= S and not os.environ.get('TWICE'): raise RuntimeError(f'{n} is painted already and its raw sheet {raw} is not here: it would be painted twice (docs/briefs/painter_state.md says where it comes from; TWICE=1 does it all the same)')
        else: s.B, s.O, s.H = (np.asarray(s.pic(k).convert('RGB').resize((S, S), Image.LANCZOS), np.float32) / 255 for k in ('base', 'orm', 'normal'))
        s.O = s.O.copy(); s.O[..., 0] = np.asarray(s.pic('orm').convert('RGB').resize((S, S)), np.float32)[..., 0] / 255; s.E = np.zeros_like(s.B); s.B0 = s.B.copy(); s.hue0, s.sat0 = s.hue, s.sat
    # ---- arrays in and out of the file
    def prim(s): return next(p for m in s.G.g['meshes'] for p in m['primitives'])
    def extras(s): return next(n['extras'] for n in s.G.g['nodes'] if 'extras' in n)
    def rows(s, k): a = s.G.g['accessors'][k]; return s.G.view(k, True).copy()
    def lay(s, k, x):
        """Another table for an accessor: same kind of numbers, any length."""
        a = s.G.g['accessors'][k]; v = s.G.g['bufferViews'][a['bufferView']]; st = v.get('byteStride'); x = np.ascontiguousarray(x); a['count'] = len(x) if a['type'] != 'SCALAR' or x.ndim > 1 else x.size
        if st and st != x.dtype.itemsize * x.shape[1]: z = np.zeros((len(x), st), np.uint8); z[:, :x.dtype.itemsize * x.shape[1]] = np.frombuffer(x.tobytes(), np.uint8).reshape(len(x), -1); s.new[a['bufferView']] = z.tobytes()
        else: s.new[a['bufferView']] = x.tobytes()
        if 'min' in a: a['min'], a['max'] = [float(q) for q in x.min(0)], [float(q) for q in x.max(0)]
    def ranges(s): ex = s.extras(); return [('whole', None), *[('cuts', k) for k in ex['cuts']], *([('wholeLow', None)] if 'wholeLow' in ex else []), *[('cutsLow', k) for k in ex.get('cutsLow', {})]]
    def index(s, change):
        """The triangles again, range by range: change(kind, piece, triangles) -> triangles."""
        ex, pr = s.extras(), s.prim(); F = s.rows(pr['indices']).reshape(-1, 3); out, o = [], 0
        for k, q in s.ranges(): a, c = ex[k] if q is None else ex[k][q]; f = change(k, q, F[a // 3:(a + c) // 3]).astype(F.dtype); r = [o, 3 * len(f)]; o += 3 * len(f); out.append(f); (ex.__setitem__(k, r) if q is None else ex[k].__setitem__(q, r))
        s.lay(pr['indices'], np.concatenate(out).reshape(-1, 1)); s.G.g['accessors'][pr['indices']]['count'] = o; ex['tris'] = o // 3
    def strip(s):
        """What an earlier hand has bolted on comes off again."""
        n = s.extras().pop('own', None)
        if n is None or s.read: return
        m = len(s.rows(s.prim()['attributes']['POSITION'])); keep = np.arange(m) < n if isinstance(n, int) else np.ones(m, bool)          # a packed model names them by runs: first, how many, ...
        if not isinstance(n, int):
            for a, c in zip(n[::2], n[1::2]): keep[a:a + c] = False
        new = np.cumsum(keep) - 1; s.index(lambda k, q, f: new[f[keep[f].all(1)]]); [s.lay(i, s.rows(i)[keep]) for i in s.prim()['attributes'].values()]; s.write()
    def bolt(s, slot, thing, bone, at, turn, size, look, part=None, hold=None, stretch=(1, 1, 1), both=False, **k):
        """A thing of ours (bolts.py) on the body: at: from the joint, metres for a body of ordinary size (x outwards when bone ends in *: both sides); turn: degrees about x, y, z; size: its longest side."""
        import armourer as A
        for q in ('LR' if both or bone.endswith('*') else ' '):
            for i, lk in enumerate(look if isinstance(look, tuple) else (look,)):
                V, N, U, F, X, whole = A.shape(thing, i if isinstance(look, tuple) else part, **k); sg = -1 if q == 'R' else 1; b = bone.replace('*', q); z = np.array(stretch, float); V = V * z * size * s.k / whole; N = N / z; R = A.turn(turn); V, N = V @ R.T, N @ R.T; V = V + np.array(at, float) * s.k
                if sg < 0: V, N, F = V * [-1, 1, 1], N * [-1, 1, 1], F[:, ::-1]
                s.things.append(dict(slot=slot, V=V + s.at[b], N=N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9), U=U / max(1, np.ceil(U.max() - 1e-6)), F=F, bone=s.bn.index(hold.replace('*', q) if hold else b), look=lk))
        return s
    def fasten(s):
        """All bolted things into the tables; each stuff gets a square of the sheet that nobody paints on."""
        if s.pieces: s.rivet()
        if not s.things: return
        import armourer as A; A.LOOK.setdefault('amethyst', ((.20, .065, .40), 0, .10)); A.GLOW.setdefault('amethyst', ((.50, .14, 1.), .10))
        looks = list(dict.fromkeys(t['look'] for t in s.things if 'uv' not in t)); free = nd.distance_transform_cdt(np.pad(~s.m, 1), 'chessboard')[1:-1, 1:-1].astype(int); spot = {}
        for L in looks:
            y, x = np.unravel_index(free.argmax(), free.shape); r = int(min(free[y, x] - 3, 66)); r = max(r, 6); spot[L] = (x, y, r); B, O, H = (np.asarray(Image.fromarray((np.clip(c, 0, 1) * 255).astype(np.uint8)).resize((2 * r, 2 * r), Image.LANCZOS), np.float32) / 255 for c in A.paint_of(L)); w = np.s_[y - r:y + r, x - r:x + r]; h = B.shape
            s.B[w], s.O[w], s.H[w] = B, O, H; s.m[w] = True; Y, X = np.ogrid[:S, :S]; free = np.minimum(free, np.maximum(np.maximum(np.abs(Y - y), np.abs(X - x)) - r, 0))
            if L in A.GLOW: s.E[w] = np.array(A.GLOW[L][0]) * min(1, A.GLOW[L][1])
        s._o = None; del s._o; at = s.prim()['attributes']; n0 = len(s.V); T = {k: [s.rows(i)] for k, i in at.items()}; add = {}; o = n0; kind = lambda k: T[k][0].dtype
        for t in s.things:
            n = len(t['V'])
            if 'uv' in t: uv = t['uv']
            else: x, y, r = spot[t['look']]; uv = (np.array([x - r + 2, y - r + 2]) + np.clip(t['U'], 0, 1) * (2 * r - 4)) / S
            add.setdefault(t['slot'], []).append(t['F'] + o); o += n; T['POSITION'].append(t['V'].astype(np.float32)); T['NORMAL'].append(np.round(t['N'] * 127).astype(np.int8)); T['TEXCOORD_0'].append(np.round(uv * 65535).astype(np.uint16))
            g = np.cross(t['N'], [.31, .87, .38]); g /= np.linalg.norm(g, axis=1, keepdims=True) + 1e-9; T['TANGENT'].append(np.round(t['tan'] * 127).astype(np.int8) if 'tan' in t else np.column_stack([np.round(g * 127), np.full(n, 127)]).astype(np.int8)); J = np.zeros((n, 4), kind('JOINTS_0')); J[:, 0] = t['bone']; W = np.zeros((n, 4), kind('WEIGHTS_0')); W[:, 0] = np.iinfo(W.dtype).max if W.dtype.kind == 'u' else 1
            if 'like' in t: J, W = T['JOINTS_0'][0][t['like']], T['WEIGHTS_0'][0][t['like']]
            T['JOINTS_0'].append(J); T['WEIGHTS_0'].append(W)
            near = cKDTree(s.V).query(t['V'].mean(0))[1]; T['_REGION'].append(np.repeat(T['_REGION'][0][near:near + 1], n, 0)); h = t['V'] @ np.array([0, 1., 0]); T['_AO'].append(np.round(t['ao'] * 255).astype(np.uint8)[:, None] if 'ao' in t else np.round((.55 + .45 * np.clip((h - h.min()) / (np.ptp(h) * .35 + 1e-6), 0, 1)) * 255).astype(np.uint8)[:, None])
        for k, i in at.items(): s.lay(i, np.concatenate(T[k]))
        for k in add: add[k] = np.concatenate(add[k])
        every = np.concatenate(list(add.values())); s.index(lambda k, q, f: np.concatenate([f, every if q is None else add.get(q, every[:0])])); s.extras()['own'] = n0; s.V = np.concatenate([s.V, *[t['V'] for t in s.things]]); s.NV = np.concatenate([s.NV, *[t['N'] for t in s.things]]); s.UV = np.concatenate([s.UV, (np.concatenate(T['TEXCOORD_0'][1:]) / 65535.)]); s.F = np.concatenate([s.F, every])
    def pic(s, name): i = next(i for i in s.G.g['images'] if i.get('name') == name); v = s.G.g['bufferViews'][i['bufferView']]; o = v.get('byteOffset', 0); return Image.open(io.BytesIO(bytes(s.G.b[o:o + v['byteLength']])))
    # ---- where
    def w(s, *bones):
        """How much of a dot belongs to these bones ('arm' means both sides, 'sk' every hanging one)."""
        k = bones
        if k not in s._w: j = [i for i, b in enumerate(s.bn) if b in bones or b[:-1] in bones or ('sk' in bones and b.startswith('sk'))]; s._w[k] = raster(s.UV % 1.0000001, s.F, s.W[:, j].sum(1)[:, None], S)[0][..., 0].astype(np.float32)
        return s._w[k]
    def on(s, *pieces): return np.isin(s.piece, [s.slots[p] for p in pieces]).astype(np.float32)
    def near(s, bone, r, off=(0, 0, 0), soft=.4): d = np.linalg.norm(s.P - (s.at[bone] + np.array(off) * s.k), axis=-1) / s.k; return 1 - step(d, r * (1 - soft), r)
    def band(s, y0, y1, soft=.03): y = s.P[..., 1] / s.k; return step(y, y0 - soft, y0) * (1 - step(y, y1, y1 + soft))
    def noise(s, f, seed=0, o=3, st=(1, 1, 1)):
        i = np.where(s.m); z = np.zeros((S, S), np.float32); z[i] = MO.noise_points(np.ascontiguousarray((s.P[i] / s.k * np.array(st)).astype(float)), 0, float(f), float(seed), o); return z
    # ---- what it is painted like
    @property
    def l(s): return s.B @ LUM
    @property
    def sat(s): a, b = s.B.max(-1), s.B.min(-1); return (a - b) / (a + .02)
    @property
    def hue(s): r, g, b = (s.B[..., i] for i in range(3)); return (np.degrees(np.arctan2(1.7320508 * (g - b), 2 * r - g - b)) % 360).astype(np.float32)
    def tint(s, h, wide=25, least=.18): d = np.abs((s.hue - h + 180) % 360 - 180); return (1 - step(d, wide, wide + 14)) * step(s.sat, least, least + .10)
    def wide(s, a, r):
        """The mean over the skin's own sheet, nothing from outside its islands."""
        m = s.m.astype(np.float32); return nd.gaussian_filter(a * m, r) / np.maximum(nd.gaussian_filter(m, r), 1e-3)
    def soft(s, a, r=1.2): return np.clip(s.wide(a.astype(np.float32), r), 0, 1) * s.m
    # ---- the hand
    def dye(s, a, c, keep=1., k=1., base=None):
        """New colour for old: the drawing (folds, seams, wear) stays; keep: how much of its contrast."""
        a = np.clip(a, 0, 1) * k; l = s.l; q = a > .4; mid = base or (float(np.median(l[q])) if q.any() else .2); x = np.log((l + .02) / (mid + .02)); f = np.exp(np.where(x > 0, .62 * np.tanh(x / .62), 1.7 * np.tanh(x / 1.7)) * keep); c = np.array(c, np.float32); c = c + (c @ LUM - c) * .12
        new = np.clip(c * f[..., None], 0, 1); g = new @ LUM; hi = np.clip(f - 1, 0, 1) * .45; new = new * (1 - hi[..., None]) + (g * 1.12)[..., None] * np.array([1.03, 1, .95], np.float32) * hi[..., None]      # what stands out is worn, and worn cloth is pale, not loud
        s.B = s.B * (1 - a[..., None]) + new * a[..., None]; return s
    def lift(s, a, g, gamma=1.): a = np.clip(a, 0, 1)[..., None]; s.B = s.B * (1 - a) + np.clip(s.B ** gamma * g, 0, 1) * a; return s
    def pale(s, a, k): a = np.clip(a * k, 0, 1)[..., None]; s.B = s.B * (1 - a) + s.l[..., None] * a; return s
    def calm(s, a, k, r=10): a = np.clip(a * k, 0, 1)[..., None]; W = np.dstack([s.wide(s.B[..., i], r) for i in range(3)]); s.B = s.B * (1 - a) + W * a; return s
    def over(s, a, c, rough=None, metal=None):
        a = np.clip(a, 0, 1).astype(np.float32); s.B = s.B * (1 - a[..., None]) + np.array(c, np.float32) * a[..., None]
        if rough is not None: s.O[..., 1] += (rough - s.O[..., 1]) * a
        if metal is not None: s.O[..., 2] += (metal - s.O[..., 2]) * a
        return s
    def glow(s, a, c): s.E = np.maximum(s.E, np.clip(a, 0, 1)[..., None] * np.array(c, np.float32)); return s
    # ---- the face: x to the hero's left, y up, both in half the distance between the eyes, counted from between them
    def face(s, y, xl, xr):
        """y: height of the eyes, xl, xr: the pupils left and right on the picture, centimetres from the joint of the head."""
        j = s.at['head']; c = j + np.array([(xl + xr) / 200, y / 100, 0]) * s.k; u = (xr - xl) / 200 * s.k; s.eye = c; s.fx, s.fy, s.u = (s.P[..., 0] - c[0]) / u, (s.P[..., 1] - c[1]) / u, u; s.front = step(s.N[..., 2], .05, .35) * step(s.P[..., 2], j[2] - .01, j[2] + .02) * step(s.w('head', 'neck'), .5, .9); s.skin = s.front * s.flesh(); return s
    def flesh(s): return s.soft(step(s.B0[..., 0] - s.B0[..., 2], .02, .07) * step(s.B0 @ LUM, .16, .26) * step(s.w('head', 'neck'), .5, .8), 1.5)
    def line(s, pts, r, jag=.0, seed=0):
        """A stroke through points of the face, r wide (in the same measure), thinner at its ends."""
        p = np.array(pts, float); q = np.concatenate([np.linspace(p[i], p[i + 1], 24, endpoint=False) for i in range(len(p) - 1)] + [p[-1:]]); t = np.linspace(0, 1, len(q)); w = r * (.35 + .65 * np.sin(np.pi * t) ** .6); i = np.where(s.front > .02); X = np.column_stack([s.fx[i], s.fy[i]])
        if jag: X = X + jag * np.column_stack([s.noise(60, seed)[i], s.noise(60, seed + 1)[i]])
        d, j = cKDTree(q).query(X); a = np.zeros((S, S), np.float32); a[i] = 1 - step(d / w[j], .55, 1.15); return a * s.front
    def bare(s, r=.15):
        """Skin of throat and breast, which belongs to the pieces of the armour."""
        return s.soft(s.near('neck', r, (0, .01, .02), .3) * step(s.B0[..., 0] - s.B0[..., 2], .06, .12) * step(s.B0 @ LUM, .26, .36) * (1 - step(np.abs((s.hue0 - 22 + 180) % 360 - 180), 12, 18)) * (1 - step(s.sat0, .60, .70)), 2)
    def spot(s, x, y, rx, ry=None, soft=.6): d = np.hypot((s.fx - x) / rx, (s.fy - y) / (ry or rx)); return (1 - step(d, 1 - soft, 1)) * s.front
    def scar(s, pts, r=.10, old=1):
        a = s.line(pts, r, .06, 5); rim = np.clip(s.line(pts, r * 2.4, .06, 5) - a, 0, 1); c = np.array([.66, .47, .42]) if old else np.array([.34, .05, .04]); tone = np.array([s.B[..., i][s.skin > .8].mean() for i in range(3)]) if (s.skin > .8).any() else c; s.B = s.B * (1 - .35 * rim[..., None]) + np.array([.36, .16, .14]) * .35 * rim[..., None]; s.over(a * .8, tone * .35 + c * .65 if old else c, .45, 0); s.bump(a, .9 if old else -.9); return s
    def bump(s, a, h):
        g = nd.gaussian_filter(a, 1.0); gx, gy = np.gradient(g, axis=1), np.gradient(g, axis=0); s.H = s.H.copy(); s.H[..., 0] = np.clip(s.H[..., 0] - gx * h, 0, 1); s.H[..., 1] = np.clip(s.H[..., 1] + gy * h, 0, 1); return s
    # ---- the road
    def dirt(s, mud=.5, grime=.35, blood=.25, face=.5, seed=0):
        """Mud from the hem down, soot where hands and straps rub, and somebody's blood on the hands and the front. The face gets its share."""
        P, k = s.P, s.k; y = P[..., 1] / k; hd = step(s.w('head', 'neck'), .4, .8) * s.on('helm'); n1, n2, n3 = s.noise(7, seed), s.noise(26, seed + 1), s.noise(70, seed + 2, 2); a = np.clip(step(.62 - y + n1 * .30 + n2 * .12, 0, .55), 0, 1) * mud * (1 - hd); s.over(a * .62, np.array([.150, .115, .080]) * 1.05, .9, 0)
        a = step(n1 * .9 + n2 * .7 + n3 * .3, .05, .75) * grime; hf = step(s.O[..., 2], .3, .6); s.over(a * (1 - hd) * (1 - .5 * hf) * .55, (.095, .078, .062), .88, None)
        if face and hasattr(s, 'fx'): hollow = np.maximum.reduce([s.spot(-1.5, -1.55, .9, .55, .9), s.spot(1.5, -1.55, .9, .55, .9), s.spot(-1, -.35, .75, .4, .9) * .8, s.spot(1, -.35, .75, .4, .9) * .8, s.spot(0, 1.7, 2.6, .6, .9) * .55]); g = np.clip(hollow * (.55 + n2 * .5) + step(n2 * .8 + n3 * .6, .12, .7) * .45, 0, 1) * face * s.skin; s.over(g * .55, (.13, .085, .062), .75, 0); pore = s.noise(330, seed + 3, 2) * s.skin; s.B = np.clip(s.B * (1 + pore * .16)[..., None], 0, 1); s.O[..., 1] = np.clip(s.O[..., 1] + s.skin * (.06 + pore * .10), 0, 1)
        if blood:
            ha = s.w('hand', 'fing', 'tip', 'fore'); wh = ha * .55 + step(.45 * k - P[..., 1], 0, .4 * k) * .30 + step(s.N[..., 2], -.1, .7) * .16; nb = lambda *q: s.noise(*q) * 2.2; runs = step(nb(30, 15 + seed, 2, (1, .09, 1)) + nb(85, 16, 2, (1, .15, 1)) * .4 + wh * 1.4 + blood - 1.72, 0, .22); fleck = step(nb(80, 18 + seed, 2) + nb(12, 19 + seed) * .6 + wh * .9 + blood - 1.62, 0, .10); b = np.clip(np.maximum(runs, fleck * .9), 0, 1) * (1 - .55 * hd); s.over(b * .84, (.20, .016, .012), .38, 0)
        return s
    def done(s, view=None, q=(84, 82)):
        """Sheets back into the .glb: colour at full size, relief at half, the rest at a quarter."""
        s.reshape(); s.fasten(); m = s.m; fill = lambda a: np.where(m[..., None], a, a[tuple(s.out())]); g_ = lambda a: np.clip(fill(a), 0, 1); B = g_(s.B); half = lambda a, z: Image.fromarray((a * 255 + .5).astype(np.uint8)).resize((z, z), Image.LANCZOS); q = getattr(s, 'quality', q); T = dict(base=(half(B, S), q[0]), normal=(half(g_(s.H), S // 2), q[1]), orm=(half(g_(s.O), S // 4), 80))
        if s.E.max() > .05 or any(i.get('name') == 'emissive' for i in s.G.g['images']): T['emissive'] = (half(np.clip(s.E, 0, 1), S // 2), 84)
        s.put(T); print(f"{s.n}: {os.path.getsize(s.G.path) // 1024} KB" + ('' if s.raw else ' (no raw sheet)'), flush=True); return B
    def out(s):
        if not hasattr(s, '_o'): s._o = nd.distance_transform_edt(~s.m, return_distances=False, return_indices=True)
        return s._o
    def put(s, T):
        g = s.G.g; im = {i.get('name'): i for i in g['images']}
        for k, (p, q) in T.items():
            f = io.BytesIO(); p.save(f, 'WEBP', quality=q, method=5)
            if k not in im:
                g['bufferViews'].append(dict(buffer=0, byteOffset=0, byteLength=0)); im[k] = dict(name=k, mimeType='image/webp', bufferView=len(g['bufferViews']) - 1); g['images'].append(im[k]); g['textures'].append(json.loads(json.dumps(g['textures'][0]))); t = g['textures'][-1]; j = len(g['images']) - 1
                if 'source' in t: t['source'] = j
                for e in (t.get('extensions') or {}).values(): e['source'] = j
                mt = g['materials'][0]; mt['emissiveTexture'] = dict(index=len(g['textures']) - 1); mt['emissiveFactor'] = [1, 1, 1]
            s.new[im[k]['bufferView']] = f.getvalue()
        s.write()
    def write(s):
        g = s.G.g; b = bytearray()
        for i, v in enumerate(g['bufferViews']):
            d = s.new.get(i) or bytes(s.G.b[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]); b += b'\0' * (-len(b) % 4); v['byteOffset'], v['byteLength'] = len(b), len(d); b += d
        b += b'\0' * (-len(b) % 4); g['buffers'][0]['byteLength'] = len(b); j = json.dumps(g, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); dry = getattr(s, 'dry', False); dry or glb.write(s.G.path, struct.pack('<4sIIII', b'glTF', 2, 28 + len(j) + len(b), len(j), 0x4E4F534A) + j + struct.pack('<II', len(b), 0x004E4942) + bytes(b)); s.G.b = b; s.new = {}
    # ---- a quick look, without the game
    def shot(s, B, yaw=0, px=520, box=None):
        a = math.radians(yaw); X = np.array([[math.cos(a), 0, -math.sin(a)], [0, 1, 0], [math.sin(a), 0, math.cos(a)]]); P, n = s.V @ X.T, s.NV @ X.T; x0, x1, y0, y1 = box or (-.95 * s.k, .95 * s.k, -.03, 1.87 * s.k); f = px / (y1 - y0); q = np.stack([(P[:, 0] - x0) * f, (y1 - P[:, 1]) * f], 1) * 2; t = s.F[np.argsort(P[s.F][:, :, 2].mean(1))]; c = s.UV[t].mean(1) % 1; C = B[np.clip((c[:, 1] * S).astype(int), 0, S - 1), np.clip((c[:, 0] * S).astype(int), 0, S - 1)]; e = n[t].mean(1); e /= np.linalg.norm(e, axis=1, keepdims=True) + 1e-9; L = .42 + .58 * np.clip(e @ np.array([.3, .6, .74]), 0, 1); C = (np.clip(C * L[:, None], 0, 1) ** .9 * 255).astype(int); im = Image.new('RGB', (int((x1 - x0) * f) * 2, px * 2), (58, 58, 64)); d = ImageDraw.Draw(im)
        for k, z in enumerate(q[t]): d.polygon([tuple(v) for v in z], fill=tuple(C[k]))
        return im.resize((im.width // 2, im.height // 2), Image.LANCZOS)


def close(s, B, yaw=0, px=360, R=.17):
    """The face, dot by dot."""
    a = math.radians(yaw); X = np.array([[math.cos(a), 0, -math.sin(a)], [0, 1, 0], [math.sin(a), 0, math.cos(a)]]); c = s.at['head'] + np.array([0, .08, 0]) * s.k; P = (s.V - c) @ X.T; n = s.NV @ X.T; q = np.stack([(P[:, 0] / R + 1) * px / 2, (1 - P[:, 1] / R) * px / 2, P[:, 2]], 1); im = np.full((px, px, 3), .22); Z = np.full((px, px), -9.); f = s.F[(np.abs(P[s.F]).max((1, 2)) < R * 1.6) & (P[s.F][:, :, 2].max(1) > -.05)]
    for t in f:
        A, D, C = q[t]; d = (D[0] - A[0]) * (C[1] - A[1]) - (D[1] - A[1]) * (C[0] - A[0])
        if abs(d) < 1e-9: continue
        lo, hi = np.floor(q[t][:, :2].min(0)).astype(int), np.ceil(q[t][:, :2].max(0)).astype(int); x0, y0 = np.maximum(lo, 0); x1, y1 = np.minimum(hi, px - 1)
        if x1 < x0 or y1 < y0: continue
        x, y = np.meshgrid(np.arange(x0, x1 + 1) + .5, np.arange(y0, y1 + 1) + .5); u = ((x - A[0]) * (C[1] - A[1]) - (y - A[1]) * (C[0] - A[0])) / d; v = ((D[0] - A[0]) * (y - A[1]) - (D[1] - A[1]) * (x - A[0])) / d; w = 1 - u - v; ok = (u >= -.01) & (v >= -.01) & (w >= -.01); z = w * A[2] + u * D[2] + v * C[2]; cut = Z[y0:y1 + 1, x0:x1 + 1]; ok &= z > cut
        if not ok.any(): continue
        g = lambda M: w[..., None] * M[t[0]] + u[..., None] * M[t[1]] + v[..., None] * M[t[2]]; uv = np.clip((g(s.UV) % 1 * S).astype(int), 0, S - 1); nn = g(n); L = .45 + .55 * np.clip(nn @ np.array([.35, .45, .8]) / (np.linalg.norm(nn, axis=-1) + 1e-6), 0, 1); cut[ok] = z[ok]; im[y0:y1 + 1, x0:x1 + 1][ok] = (B[uv[..., 1], uv[..., 0]] * L[..., None])[ok]
    return Image.fromarray((np.clip(im, 0, 1) ** .9 * 255).astype(np.uint8))


def job(a):
    n, view = a; import touchbook; s = Body(n); touchbook.BOOK[n](s); touchbook.after(s); B = s.done()
    if view:
        box = (-.52 * s.k, .52 * s.k, -.03, 1.87 * s.k); L = [s.shot(B, 0, 360, box), s.shot(B, 180, 360, box), close(s, B, 0), close(s, B, 38)]; im = Image.new('RGB', (sum(x.width for x in L), 360)); [(im.paste(p, (sum(q.width for q in L[:i]), 0))) for i, p in enumerate(L)]; im.save(f'{view}_{n}.jpg', quality=88)
    return n


if __name__ == '__main__':
    import touchbook; from concurrent.futures import ProcessPoolExecutor; a = sys.argv[1:]; view = None
    if '--view' in a: i = a.index('--view'); view = a[i + 1]; del a[i:i + 2]
    with ProcessPoolExecutor(int(os.environ.get('JOBS', 2))) as ex: L = {n: ex.submit(job, (n, view)) for n in (a or touchbook.BOOK)}; bad = [f'{n}: {type(f.exception()).__name__} {f.exception()}' for n, f in L.items() if f.exception()]; print('\n'.join(bad) or 'all done'); sys.exit(len(bad))
