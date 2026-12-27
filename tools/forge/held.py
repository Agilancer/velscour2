"""What a foe carries, set right: python tools/forge/held.py names...   (once per model; writes `held` in the extras)
  CENSER  a thing on a chain that was sculpted standing on its head is turned round, its ring laid in the palm, the chain shortened and hung on bones of its own (hng1...), so that it swings (anim/brood.js, `hangs`)
  LOOSE   what lay on the ground when it was made and came along (a slab of turf under a gravestone, blades of grass, needles) goes, in every level
  FLAME   a flame burns: the painted chip gets a patch of light of its own (an emissive sheet, black but for that patch) and, where it hung in the air, a candle and a wick under it
  HOLLOW  a shell one can look into from behind gets a dark core
  SKULL   a face that is a lump gets a skull of our own stock, with its own paint: his sheet grows by a strip at the bottom, the donor's sheet lies in it
Afterwards tools/forge/relief.py --add <name>, relief.py --check, tools/tests/skins.py, and a look at it (tools/review/judge.js)."""
import io, json, os, struct, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from limb import pieces, write, unit
from relod import opened, acc
from stretch import Glb, OUT


class Thing:
    """A model opened up: points `V`, bones, every attribute `at`, the levels as triangles, and which piece of skin a point belongs to (`q`)."""
    def __init__(s, n):
        s.n = n; s.path = os.path.join(OUT, n + '.glb'); s.j, b = opened(s.path); s.b = bytearray(b); s.ex = next(x['extras'] for x in s.j['nodes'] if 'extras' in x); skin = 'skins' in s.j; B = Glb(s.path).body() if skin else {}; s.bn, s.pos = list(B.get('bn', [])), [np.array(p, float) for p in B.get('at', [])]
        p = s.j['meshes'][0]['primitives'][0]; s.at = {k: acc(s.j, s.b, i).copy() for k, i in p['attributes'].items()}; I = acc(s.j, s.b, p['indices']).reshape(-1).astype(int); s.V = B['V'].astype(float) if skin else s.at['POSITION'].astype(float); s.W = B['W'] if skin else np.ones((len(s.V), 1)); s.seen = {}; s.levels = []
        for r in s.ex['lods']:
            if tuple(r) not in s.seen: s.seen[tuple(r)] = len(s.levels); s.levels.append(I[r[0]:r[0] + r[1]].reshape(-1, 3))
        s.q = pieces(s.V, np.concatenate(s.levels)); s.top = s.W.argmax(1); s.main = np.bincount(s.q[s.levels[0]].ravel()).argmax(); s.pics = {}; s.more = {}
    def full(s, k): x = s.at[k]; return np.iinfo(x.dtype).max if x.dtype.kind in 'iu' and k in ('NORMAL', 'TANGENT', 'TEXCOORD_0', 'WEIGHTS_0', '_AO') else 1
    def set(s, k, m, y): x = s.at[k]; y = np.asarray(y, float) * s.full(k); x[m] = np.round(y).astype(x.dtype) if x.dtype.kind in 'iu' else y
    def dirs(s, k, m): return s.at[k][m].astype(float) / s.full(k)
    def hold(s, m, bone): s.at['JOINTS_0'][m] = 0; s.at['WEIGHTS_0'][m] = 0; s.at['JOINTS_0'][m, 0] = s.bn.index(bone); s.at['WEIGHTS_0'][m, 0] = s.full('WEIGHTS_0')
    def raw(s, data): s.b.extend(b'\0' * (-len(s.b) % 4)); s.j['bufferViews'].append(dict(buffer=0, byteOffset=len(s.b), byteLength=len(data))); s.b.extend(data); return len(s.j['bufferViews']) - 1
    def bone(s, name, parent, at):
        """A bone more, without a turn of its own, like all the others."""
        J = s.j; K = J['skins'][0]; i = len(J['nodes']); up = K['joints'][s.bn.index(parent)]; J['nodes'].append(dict(name=name, translation=[float(x) for x in at - s.pos[s.bn.index(parent)]])); J['nodes'][up].setdefault('children', []).append(i); K['joints'].append(i); a = J['accessors'][K['inverseBindMatrices']]; v = J['bufferViews'][a['bufferView']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0)
        M = np.eye(4, dtype=np.float32); M[3, :3] = -at; a['bufferView'] = s.raw(bytes(s.b[o:o + a['count'] * 64]) + M.tobytes()); a.pop('byteOffset', None); a['count'] += 1; s.bn.append(name); s.pos.append(np.array(at, float))
    def add(s, P, N, uv, like, bone, tris):
        """New points with their normals and places on the sheet, everything else like the point `like`; tris: one list of triangles per level."""
        o = len(s.at['POSITION']); n = len(P)
        for k in s.at: s.at[k] = np.concatenate([s.at[k], np.repeat(s.at[k][[like]], n, 0)])
        m = np.arange(o, o + n); s.set('POSITION', m, P); s.set('NORMAL', m, N); t = np.cross([0, 1., 0], N); t[np.linalg.norm(t, axis=1) < 1e-3] = (1, 0, 0); t /= np.linalg.norm(t, axis=1)[:, None]
        if 'TANGENT' in s.at: s.set('TANGENT', m, np.c_[t, np.ones(n)])
        s.set('TEXCOORD_0', m, uv); s.hold(m, bone); s.levels = [np.concatenate([f, np.asarray(t_, int).reshape(-1, 3) + o]) for f, t_ in zip(s.levels, tris)]; return m
    def drop(s, gone): gone = np.r_[gone, np.zeros(len(s.at['POSITION']) - len(gone), bool)]; cut = [gone[f].any(1) for f in s.levels]; s.levels = [f[~c] for f, c in zip(s.levels, cut)]; return [int(c.sum()) for c in cut]
    def image(s, i): v = s.j['bufferViews'][s.j['images'][i]['bufferView']]; o = v.get('byteOffset', 0); return s.pics.get(i) or bytes(s.b[o:o + v['byteLength']])
    def sheet(s, what):
        """The number of the picture that is `base`, `normal` or `orm`."""
        m = s.j['materials'][0]; t = dict(base=lambda: m['pbrMetallicRoughness']['baseColorTexture'], normal=lambda: m['normalTexture'], orm=lambda: m['pbrMetallicRoughness']['metallicRoughnessTexture'])[what]()['index']; t = s.j['textures'][t]; return t.get('source', (t.get('extensions') or {}).get('EXT_texture_webp', {}).get('source'))
    def free(s, w, h, pad=8):
        """An empty rectangle on his sheet: u, v, w, h. pad: how far off everything else, in 1024ths."""
        from PIL import Image, ImageDraw
        from scipy.ndimage import binary_dilation
        im = Image.new('L', (1024, 1024)); d = ImageDraw.Draw(im); uv = s.at['TEXCOORD_0'].astype(float) / s.full('TEXCOORD_0') * 1024; [d.polygon([tuple(uv[p]) for p in t], fill=255) for f in s.levels for t in f]; a = binary_dilation(np.asarray(im) > 0, iterations=pad).astype(int); a[:pad] = a[-pad:] = a[:, :pad] = a[:, -pad:] = 1
        I = np.pad(a.cumsum(0).cumsum(1), ((1, 0), (1, 0))); W, H = int(w * 1024), int(h * 1024); S = I[H:, W:] - I[:-H, W:] - I[H:, :-W] + I[:-H, :-W]; y, x = np.argwhere(S == 0)[-1]; return x / 1024, y / 1024, w, h
    def paint(s, spot, base, rough=.8, metal=0.):
        """`base`: rows of colour (0..1), laid on the spot from top to bottom; the relief there is flat."""
        from PIL import Image
        for what in ('base', 'normal', 'orm'):
            i = s.sheet(what); old = s.image(i); im = Image.open(io.BytesIO(old)); a = np.asarray(im).copy(); H, W = a.shape[:2]; x0, x1 = int((spot[0] - .004) * W), int((spot[0] + spot[2] + .004) * W); y0, y1 = int(spot[1] * H), int((spot[1] + spot[3]) * H); ya, yb = max(y0 - 4, 0), min(y1 + 4, H); t = np.clip((np.arange(ya, yb) - y0) / (y1 - y0), 0, 1); B = np.array(base, float)
            rows = np.stack([np.interp(t, np.linspace(0, 1, len(B)), B[:, c]) for c in range(3)], 1) if what == 'base' else np.tile((.5, .5, 1.) if what == 'normal' else (1., rough, metal), (len(t), 1)); a[ya:yb, x0:x1, :3] = np.clip(rows * 255, 0, 255)[:, None]
            for qual in (92, 88, 84, 80, 76, 72):
                f = io.BytesIO(); Image.fromarray(a, im.mode).save(f, 'WEBP', quality=qual, method=5, exact=True)
                if f.tell() < len(old) * 1.05: break
            s.pics[i] = f.getvalue()
    def annex(s, part, donor, change=None):
        """All his sheets grow by `part` of their height; in the strip lies the donor's sheet, square, at the left. Returns where (u, v, w, h)."""
        from PIL import Image
        k = 1 / (1 + part); full = s.full('TEXCOORD_0'); uv = s.at['TEXCOORD_0'].astype(float); uv[:, 1] *= k; s.at['TEXCOORD_0'] = (np.round(uv) if full > 1 else uv).astype(s.at['TEXCOORD_0'].dtype); have = {s.sheet(w): w for w in ('base', 'normal', 'orm')}
        for i in range(len(s.j['images'])):
            old = s.image(i); im = Image.open(io.BytesIO(old)).convert('RGB'); W, H = im.size; h = int(round(H * part)); a = np.zeros((H + h, W, 3), np.uint8); a[:H] = np.asarray(im); what = have.get(i); a[H:] = dict(base=(60, 50, 40), normal=(128, 128, 255), orm=(255, 220, 0)).get(what, (0, 0, 0))
            if what: d = Image.open(io.BytesIO(donor.image(donor.sheet(what)))).convert('RGB').resize((h, h), Image.LANCZOS); d = np.asarray(d).astype(float) / 255; d = change(d) if change and what == 'base' else d; a[H:, :h] = np.clip(d * 255, 0, 255)
            f = io.BytesIO(); Image.fromarray(a).save(f, 'WEBP', quality=88, method=5); s.pics[i] = f.getvalue()
        return 0, k, part, part * k
    def light(s, spot, rows):
        """A sheet of light: black, but for the spot."""
        from PIL import Image
        a = np.zeros((256, 256, 3)); x0, x1, y0, y1 = (int(v * 256) for v in (spot[0], spot[0] + spot[2], spot[1], spot[1] + spot[3])); t = np.linspace(0, 1, y1 - y0 + 2); R = np.array(rows, float); a[y0 - 1:y1 + 1, x0 - 1:x1 + 1] = np.stack([np.interp(t, np.linspace(0, 1, len(R)), R[:, c]) for c in range(3)], 1)[:, None] * 255; f = io.BytesIO(); Image.fromarray(a.astype(np.uint8)).save(f, 'WEBP', quality=92, method=5); J = s.j; m = J['materials'][0]; assert 'emissiveTexture' not in m, 'has a sheet of light already'
        J['images'].append(dict(bufferView=s.raw(f.getvalue()), mimeType='image/webp', name='emissive')); src = len(J['images']) - 1; t = J['textures'][0]; J['textures'].append(dict(sampler=t.get('sampler', 0), **(dict(extensions=dict(EXT_texture_webp=dict(source=src))) if 'extensions' in t else dict(source=src)))); m['emissiveTexture'] = dict(index=len(J['textures']) - 1); m['emissiveFactor'] = [1, 1, 1]
    def save(s, **extra):
        f = [x.reshape(-1) for x in s.levels]; st = np.cumsum([0] + [len(x) for x in f]); lods = [[int(st[s.seen[tuple(r)]]), int(len(f[s.seen[tuple(r)]]))] for r in s.ex['lods']]; write(s.path, s.j, s.b, s.at, f, dict(lods=lods, held=1, tris=int(st[-1] // 3), **extra), s.pics)


def lathe(at, rings, sides, axis=(0, 1, 0)):
    """rings: (radius, height, v) from below; gives points, normals, uv (0..1) and triangles, closed above and below by a ring of no width."""
    P, N, T, F = [], [], [], []; R = np.array(rings, float); d = np.gradient(R[:, :2], axis=0)
    for i, (r, h, v) in enumerate(R):
        for a in range(sides): c, s_ = np.cos(a * 2 * np.pi / sides), np.sin(a * 2 * np.pi / sides); P.append((r * c, h, r * s_)); n = np.array([d[i, 1] * c, -d[i, 0], d[i, 1] * s_]); N.append(n / max(np.linalg.norm(n), 1e-9)); T.append((.5 + .4 * c, v))
        if i:
            for a in range(sides): b = (a + 1) % sides; A, B, C, D = (i - 1) * sides + a, (i - 1) * sides + b, i * sides + a, i * sides + b; F += ([[A, C, B]] if R[i - 1, 0] > 1e-6 else []) + ([[B, C, D]] if r > 1e-6 else [])
    return np.array(P) + at, np.array(N), np.array(T), F


def censer(s, k):
    H = s.bn.index(k['hand']); y = s.V[:, 1]; mine = (s.top == H) & (s.q != s.main); mid = np.zeros(len(y)); up = np.zeros(len(y))
    for c in np.unique(s.q[mine]): m = s.q == c; mid[m] = (y[m].min() + y[m].max()) / 2; up[m] = 1
    gone = np.zeros(len(y), bool)
    for a, b in k['links']: gone |= mine & (mid > a) & (mid < b)
    cut = s.drop(gone); m = np.where(mine & ~gone)[0]; f = y[m] - k['ring']; g = mid[m] - k['ring']
    for a, b, by in k['close']: f -= (mid[m] > b) * by; g -= (mid[m] > b) * by
    z, ball = k['size'], g > k['ball'] - 1e-6; f = f * z; top = k['ball'] * z; big = np.where(ball, k['bulk'], 1.); f = np.where(ball, top + (f - top) * k['bulk'], f); u = np.radians(k['yaw']); c, s_ = np.cos(u), np.sin(u); dx, dz = -(s.V[m, 0] - k['axis'][0]) * z * big, (s.V[m, 2] - k['axis'][1]) * z * big; ax = np.array(k['at'], float)      # half a turn about the way he looks, then about the upright
    wide = (f < .06) & (g < .03); dx[wide] *= 1.25; f[wide] *= 1.25; s.set('POSITION', m, np.c_[c * dx + s_ * dz, -f, -s_ * dx + c * dz] + ax)
    for w in ('NORMAL', 'TANGENT'):
        e = s.dirs(w, m); e[:, 0] *= -1; e[:, 1] *= -1; r = e.copy(); r[:, 0] = c * e[:, 0] + s_ * e[:, 2]; r[:, 2] = -s_ * e[:, 0] + c * e[:, 2]; s.set(w, m, r)
    g = g * z; at = [0, top * .5, top]; names = [f'hng{i + 1}' for i in range(3)]
    for i, nm in enumerate(names): s.bone(nm, names[i - 1] if i else k['hand'], ax - [0, at[i], 0])
    for i, nm in enumerate(names): lo, hi = (k['held'] * z if not i else at[i]), (at[i + 1] if i < 2 else 9); s.hold(m[(g >= lo - 1e-6) & (g < hi - 1e-6)], nm)
    return f'censer of {len(m)} points turned round and hung on {names}, {cut} triangles of chain left out, from the ring to its end {f.max():.2f} m'


def loose(s, k):
    gone = np.zeros(len(s.V), bool); n = 0
    for c in np.unique(s.q):
        m = s.q == c; lo, hi = s.V[m].min(0), s.V[m].max(0); held = s.bn[np.bincount(s.top[m]).argmax()]
        if c != s.main and held in k['bones'] and not any((np.array(a) <= (lo + hi) / 2).all() and ((lo + hi) / 2 <= np.array(b)).all() and m.sum() >= least for a, b, least in k['keep']): gone |= m; n += 1
    return f'{n} loose pieces, {s.drop(gone)} triangles gone'


GLOW = [(1, .26, .03), (1, .42, .08), (1, .62, .24), (1, .80, .48), (1, .52, .16), (.22, .12, .10)]                                  # a flame from its tip down to the wick
def flame(s, k):
    w, h = .05, .10; spot = s.free(w * 2 + .02, h); fire, wax = (spot[0], spot[1], w, h), (spot[0] + w + .02, spot[1], w, h); said = 0; gone = np.zeros(len(s.V), bool)
    for c in np.unique(s.q):
        m = np.where(s.q == c)[0]; lo, hi = s.V[m].min(0), s.V[m].max(0); mid = (lo + hi) / 2
        for a, b, up, grow in k.get('light', []):                                                                          # flames that are there: longer, thicker, lit
            if not ((np.array(a) <= mid).all() and (mid <= np.array(b)).all()): continue
            u = np.array(up, float); long = np.ptp(s.V[m] @ u); wide = np.sort(hi - lo)[0]
            if not (k['long'][0] < long < k['long'][1] and wide > k['wide']): continue
            t = s.V[m] @ u; e = (t - t.min()) / max(np.ptp(t), 1e-9); foot = mid + u * (t.min() - mid @ u); s.set('POSITION', m, foot + (s.V[m] - foot) * grow); s.set('TEXCOORD_0', m, np.c_[np.full(len(m), fire[0] + w / 2), fire[1] + h * (1 - e)]); said += 1
        for a, b in k.get('gone', []): gone[m] |= bool((np.array(a) <= mid).all() and (mid <= np.array(b)).all())
    cut = s.drop(gone); s.paint(fire, [(.30, .12, .03)] * 2, .9)
    if k.get('candle'):
        K = k['candle']; at = np.array(K['at'], float); r, H, L = K['r'], K['h'], K['flame']; like = int(np.argmin(np.linalg.norm(s.V - at, axis=1) + 9 * gone)); wx = np.array(K['wax']); s.paint(wax, [wx * 1.05, wx, wx * .8, wx * .55], .45)
        for rings, sides, sp in (([(0, H - .012, 0), (r * .55, H - .010, .02), (r * .92, H, .06), (r, H - .012, .12), (r * .97, H * .55, .45), (r * 1.16, H * .32, .62), (r * 1.10, H * .15, .8), (r * 1.55, -.012, 1)], 10, wax), ([(.004, H - .014, 1), (.0035, H + .018, 1), (0, H + .019, 1)], 5, wax), ([(0, H + .006, 1), (L * .17, H + .006 + L * .10, .93), (L * .25, H + .006 + L * .30, .72), (L * .20, H + .006 + L * .54, .46), (L * .10, H + .006 + L * .78, .2), (0, H + .006 + L, 0)], 12, fire)):
            up = rings[0][1] > rings[-1][1]; P, N, T, F = lathe(at, rings, sides); N = -N if up else N; F = [[a, c, b] for a, b, c in F] if up else F; s.add(P, N, np.c_[sp[0] + T[:, 0] * sp[2], sp[1] + np.clip(T[:, 1], .02, .98) * sp[3]], like, K['bone'], [F] * len(s.levels))
    s.light(fire, GLOW); return f'{said} flames lit, {cut} triangles of a dead one gone' + (', a candle under a new one' if k.get('candle') else '')


def hollow(s, k):
    from scipy.spatial import ConvexHull
    spot = s.free(.008, .008, 4); s.paint(spot, [np.array(k['colour'])] * 2, .9); n = 0
    for a, b in k['shells']:
        m = [c for c in np.unique(s.q) if c != s.main and (np.array(a) <= (s.V[s.q == c].min(0) + s.V[s.q == c].max(0)) / 2).all() and ((s.V[s.q == c].min(0) + s.V[s.q == c].max(0)) / 2 <= np.array(b)).all()]; P = s.V[np.isin(s.q, m)]; o = (P.min(0) + P.max(0)) / 2; h = ConvexHull(P); v = h.vertices; Q = o + (P[v] - o) * k.get('fill', .9); G = ConvexHull(Q); F = []
        for t, e in zip(G.simplices, G.equations): x, y, z = t; F.append([x, y, z] if np.cross(Q[y] - Q[x], Q[z] - Q[x]) @ e[:3] > 0 else [x, z, y])
        N = np.zeros_like(Q)
        for t in F: N[t] += np.cross(Q[t[1]] - Q[t[0]], Q[t[2]] - Q[t[0]])
        N /= np.linalg.norm(N, axis=1)[:, None] + 1e-9; s.add(Q, N, np.tile((spot[0] + .004, spot[1] + .004), (len(Q), 1)), int(np.where(np.isin(s.q, m))[0][0]), k['bone'], [F] * len(s.levels)); n += len(F)
    return f'{len(k["shells"])} shells filled with {n} triangles'


def depths(D, keep, size):
    """How deep each point of the donor's sheet lies in a hollow of the face (0..1), seen from the front: sockets, nose, the gap under the cheek."""
    from scipy.ndimage import grey_closing
    f = D.levels[0]; f = f[keep[f].all(1)]; uv = D.at['TEXCOORD_0'].astype(float) / D.full('TEXCOORD_0'); at = np.full((size, size, 3), np.nan); n = 96; lo = D.V[keep].min(0); K = (n - 1) / np.ptp(D.V[keep], axis=0).max(); Z = np.full((n, n), lo[2])
    def fill(A, B, put):
        for a, b in zip(A, B):
            x0, y0 = np.floor(a.min(0)).astype(int) - 1; x1, y1 = np.ceil(a.max(0)).astype(int) + 1; X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); e, g = a[1] - a[0], a[2] - a[0]; d = e[0] * g[1] - e[1] * g[0]
            if abs(d) < 1e-9: continue
            u = ((X - a[0, 0]) * (a[2, 1] - a[0, 1]) - (Y - a[0, 1]) * (a[2, 0] - a[0, 0])) / d; v = ((Y - a[0, 1]) * (a[1, 0] - a[0, 0]) - (X - a[0, 0]) * (a[1, 1] - a[0, 1])) / d; m = (u > -.12) & (v > -.12) & (u + v < 1.12); put(X[m], Y[m], (np.stack([1 - u - v, u, v], -1)[m]) @ b)
    def sheet(x, y, p): m = (x >= 0) & (y >= 0) & (x < size) & (y < size); at[y[m], x[m]] = p[m]
    def front(x, y, p): m = (x >= 0) & (y >= 0) & (x < n) & (y < n); np.maximum.at(Z, (y[m], x[m]), p[m][:, 2])
    fill(uv[f] * size, D.V[f], sheet); fill((D.V[f][:, :, :2] - lo[:2]) * K, D.V[f], front); r = int(.045 * K); y, x = np.mgrid[-r:r + 1, -r:r + 1]; C = grey_closing(np.pad(Z, 2 * r, constant_values=lo[2]), footprint=x * x + y * y <= r * r)[2 * r:-2 * r, 2 * r:-2 * r]; ok = ~np.isnan(at[..., 0]); i = np.clip(((at[ok][:, :2] - lo[:2]) * K).round().astype(int), 0, n - 1); out = np.zeros((size, size)); z = at[ok][:, 2]; out[ok] = np.clip((C[i[:, 1], i[:, 0]] - z - .003) / .016, 0, 1) * (z > Z[i[:, 1], i[:, 0]] - .012) * np.clip((z - lo[2]) / np.ptp(D.V[keep][:, 2]) * 5 - 2.6, 0, 1); return out


def skull(s, k):
    D = Thing(k['donor']) if k['donor'] != s.n else s; keep = np.isin(D.q, k['pieces'])
    def old(b):                                                                                                             # bone, a little aged; what glowed in the sockets is out
        g = b[..., 1] - np.maximum(b[..., 0], b[..., 2]); out = np.clip(g / .10, 0, 1)[..., None]; grey = b.mean(-1, keepdims=True); b = b * (1 - out) + np.array([.055, .040, .030]) * out; w = depths(D, keep, len(b))[..., None]; return (b * (1 - k.get('dull', 0)) + grey * k.get('dull', 0)) * np.array(k.get('tint', (1, 1, 1))) * (1 - w) + w * np.array([.045, .030, .022])
    c, r = np.array(k['gone'][0], float), np.array(k['gone'][1], float); hd = [s.bn.index(x) for x in k.get('of', ('head', 'neck')) if x in s.bn]; inside = ((((s.V - c) / r) ** 2).sum(1) < 1) & (s.W[:, hd].sum(1) > .3); like = int(np.where(inside)[0][0]); cut = s.drop(inside); spot = s.annex(k.get('sheet', .40), D, old)
    P = D.V[keep]; mid = (P.min(0) + P.max(0)) / 2; size = k['high'] / np.ptp(P[:, 1]) * np.array(k.get('stretch', (1, 1, 1))); a = np.radians(k.get('nod', 0)); T = np.array([[1, 0, 0], [0, np.cos(a), -np.sin(a)], [0, np.sin(a), np.cos(a)]]); at = np.array(k['at'], float); ix = np.where(keep)[0]; new = np.full(len(D.V), -1); new[ix] = np.arange(len(ix)); V = D.V.copy(); N = D.dirs('NORMAL', slice(None))
    if 'jaw' in k:                                                                                                         # the lower jaw falls about its hinge
        q, hinge, deg = k['jaw']; m = D.q == q; g = np.radians(deg); J = np.array([[1, 0, 0], [0, np.cos(g), -np.sin(g)], [0, np.sin(g), np.cos(g)]]); V[m] = (V[m] - hinge) @ J.T + hinge; N[m] = N[m] @ J.T
    P = ((V[ix] - mid) * size) @ T.T + at; n = N[ix] / size; n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; uv = D.at['TEXCOORD_0'][ix].astype(float) / D.full('TEXCOORD_0'); tris = []
    for i in range(len(s.levels)): f = D.levels[min(i, len(D.levels) - 1)]; f = f[keep[f].all(1)]; tris.append(new[f])
    m = s.add(P, n @ T.T, np.c_[spot[0] + uv[:, 0] * spot[2], spot[1] + uv[:, 1] * spot[3]], like, 'head', tris)
    if 'TANGENT' in D.at: t = D.dirs('TANGENT', ix); s.set('TANGENT', m, np.c_[t[:, :3] @ T.T, np.sign(t[:, 3])])
    return f'{cut} triangles of the old face gone, a skull of {[len(x) for x in tris]} out of {k["donor"]} in its place'


# ring, axis: where the thing hangs in the raw model (it stands upright on x, z); links: chain left out (from, to) and closed up; ball: from there on (after the closing, measured from the ring) it is the vessel; size of all, bulk of the vessel; at: the hollow of the palm; yaw: the ring across the fingers
CENSER = dict(censer_cantor=dict(hand='handR', ring=.707, axis=(-.675, .275), links=[(.80, .985), (1.02, 1.135)], close=[(.80, .985, .165), (1.02, 1.135, .113)], ball=.34, held=.10, size=1.2, bulk=1.15, at=(-.685, 1.322, .288), yaw=-58))
LOOSE = dict(tomb_shield=dict(bones=('foreL',), keep=[((.3, 1.2, 0), (.65, 1.6, .35), 50), ((0, .8, -.1), (.9, 2, .5), 600)]))
FLAME = dict(tallow_vicar=dict(long=(.048, .062), wide=.012, light=[((-.9, .9, 1.1), (-.3, 1.1, 1.36), (0, 0, 1), 1.7)], gone=[((-.1, 1.90, 0), (.1, 2.1, .2))], candle=dict(at=(-.003, 1.895, .118), r=.026, h=.075, flame=.13, bone='head', wax=(.60, .50, .34))))
HOLLOW = dict(kneeling_reliquary=dict(bone='chest', colour=(.40, .34, .26), fill=.80, shells=[((-.9, 2.7, -.1), (-.35, 3.3, .5)), ((.35, 2.7, -.1), (.9, 3.3, .5))]))

# pieces: of the donor; gone: middle and half axes of what goes; at: the middle of the new skull; high: how tall it is; nod: degrees, forward is less than nothing; jaw: piece, hinge, degrees
SKULL = dict(kneeling_reliquary=dict(donor='w_crown_skull', pieces=(1, 2), gone=((0, 3.24, .36), (.17, .26, .27)), at=(0, 3.22, .42), high=.56, nod=0, sheet=.36, dull=.3, tint=(1.42, 1.38, 1.28)),
             slag_bone=dict(donor='w_skull_orb', pieces=(7,), gone=((0, 1.78, .06), (.13, .19, .19)), at=(0, 1.775, .06), high=.29, sheet=.36, dull=.4, tint=(1.28, 1.24, 1.18)),
             mortheus=dict(donor='w_crown_skull', pieces=(1, 2), gone=((0, 3.14, .10), (.20, .36, .24)), at=(0, 3.12, .07), high=.56, stretch=(.92, 1.08, 1), jaw=(2, (0, -.06, -.01), 9), sheet=.36, dull=.35, tint=(1.22, 1.18, 1.10)))


def right(n):
    s = Thing(n)
    if s.ex.get('held'): return f'{n}: is right already'
    said = [f(s, K[n]) for f, K in ((censer, CENSER), (loose, LOOSE), (flame, FLAME), (hollow, HOLLOW), (skull, SKULL)) if n in K]; s.save(); return f'{n}: ' + '; '.join(said)


if __name__ == '__main__':
    for n in sys.argv[1:] or sorted({*CENSER, *LOOSE, *FLAME, *HOLLOW, *SKULL}): print(right(n), flush=True)
