"""New fingers for a hand that was modelled as a claw, and a hollow palm: so that a fist goes round a haft.

    python tools/rig/fingers.py barbarian_pitborn [--try] [from=folder]       # --try: says what it would do and writes nothing; from=: takes the untouched model from there
    python tools/rig/fingers.py barbarian_pitborn --grow [--try] [to=folder]       # a finished suit: the thumb grows out of the palm with a ball at its root

The hands came as mittens: four fingers that run together into one point, the palm as thick as the fingers are long. Closed, all four met in the middle of the haft and nothing went round it. Here the old fingers are cut off at the
knuckles, clean along a line, and four new ones are set in, side by side across the whole hand, each a tube with two joints that lie where the bones fing and tip lie; the palm is pressed in (HOLLOW) so that a haft has room between it and
the fingers; and the thumb is made anew and laid over them. The thumb hangs on the hand alone and its points name their hand twice (see thumb.py), so that fit() in src/anim/fist.js measures only palm and fingers.
All fingers share one small painting in an empty corner of the sheet: skin (or leather) in the colour the old ones had, creases over the joints, a nail. RUN IT ON THE UNTOUCHED MODEL ONLY: never twice."""
import io, json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, ROOT)
from tools.forge import glb as G
ease = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
KEYS = ('POSITION', 'NORMAL', 'TANGENT', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0', '_REGION', '_AO')
# all in metres, in the frame of the hand: x from the wrist along the fingers, y out of the palm, z towards the thumb.  cut: where the old fingers end behind (-) or before the joint;  hollow: how much of the palm's thickness is left, and what it is at most;
# lane: from the little finger's outer side to the first finger's;  y: the middle of a finger at its root;  r: half as thick;  tip: length of the last part;  nail: 0 for a glove;  thumb: the points it runs through, and how thick it is there
BASE = dict(cut=.006, hollow=(.50, .032), y=-.010, r=.0125, tip=.047, nail=1, dye=None, thumb=[(.054, -.002, .026), (.074, .018, .043), (.097, .046, .048), (.119, .066, .042), (.137, .069, .024)], thick=(.0165, .0165, .0145, .0135, .0105), lane=None, bare=None, gone=None)
HANDS = {}
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fingerbook.py'), encoding='utf8').read())


class Model:
    def __init__(s, f):
        s.j, B = G.split(G.read(f)); s.B = bytes(B); s.p = s.j['meshes'][0]['primitives'][0]; s.a = {k: G.table(s.j, s.B, i).copy() for k, i in s.p['attributes'].items()}; s.I = G.table(s.j, s.B, s.p['indices']).ravel().astype(np.int64)
        s.ex = next(n['extras'] for n in s.j['nodes'] if 'extras' in n); s.names = [s.j['nodes'][i]['name'] for i in s.j['skins'][0]['joints']]; s.pics = [s.bytes(im['bufferView']) for im in s.j['images']]; s.rest = [s.bytes(i) for i in range(len(s.j['bufferViews']))]
        nodes = s.j['nodes']; par = {c: i for i, n in enumerate(nodes) for c in n.get('children', [])}; s.X = {}
        for i in s.j['skins'][0]['joints']:
            v, k = np.zeros(3), i
            while k is not None: v += np.array(nodes[k].get('translation', [0, 0, 0])); k = par.get(k)
            s.X[nodes[i]['name']] = v
        s.quant = s.a['TEXCOORD_0'].dtype == np.uint16
    def bytes(s, i): v = s.j['bufferViews'][i]; o = v.get('byteOffset', 0); return s.B[o:o + v['byteLength']]
    def uv(s): t = s.a['TEXCOORD_0']; return t / 65535. if s.quant else t.astype(float)
    def share(s, names): i = [s.names.index(n) for n in names if n in s.names]; return (np.isin(s.a['JOINTS_0'], i) * s.a['WEIGHTS_0'] / 255.).sum(1)
    def save(s, f):
        j = s.j; mine = {**{i: s.a[k] for k, i in s.p['attributes'].items()}, s.p['indices']: s.I.astype(np.uint16 if len(s.a['POSITION']) < 65536 else np.uint32).reshape(-1, 1)}; views, out = [], bytearray()
        def add(b, **k): out.extend(b'\0' * (-len(out) % 4)); views.append(dict(buffer=0, byteOffset=len(out), byteLength=len(b), **k)); out.extend(b); return len(views) - 1
        for i, a in enumerate(j['accessors']):
            if i in mine: D = mine[i]; a['count'] = len(D); a['componentType'] = {v: k for k, v in G.CT.items()}[D.dtype.type] if D.dtype.type in G.CT.values() else next(k for k, v in G.CT.items() if np.dtype(v) == D.dtype); a.pop('byteOffset', None)
            else: D = G.table(j, s.B, i)
            if 'min' in a and i in mine: a['min'], a['max'] = [float(x) for x in D.min(0)], [float(x) for x in D.max(0)]
            w = D.dtype.itemsize * D.shape[1]; pad = -w % 4 if i != s.p['indices'] else 0; b = np.pad(np.ascontiguousarray(D).view(np.uint8).reshape(len(D), -1), ((0, 0), (0, pad))).tobytes(); a['_v'] = add(b, **({'byteStride': w + pad} if pad else {}))
        for im, p in zip(j['images'], s.pics): im['bufferView'] = add(p)
        for a in j['accessors']: a['bufferView'] = a.pop('_v')
        j['bufferViews'] = views; return G.write(f, G.join(j, bytes(out)))
    def ranges(s): e = s.ex; return [(e['cuts'], k) for k in e['cuts']] + [(e, 'whole')] + [(e['cutsLow'], k) for k in e.get('cutsLow', {})] + ([(e, 'wholeLow')] if 'wholeLow' in e else [])
    def grow(s, new):
        at = len(s.a['POSITION'])
        for k in s.a: s.a[k] = np.concatenate([s.a[k], new[k].astype(s.a[k].dtype)])
        return at


def clip(m, F, dist, who):
    """Triangles F with what lies beyond the plane (dist > 0) cut off; only of those marked in who. New points lie on the line."""
    keep, out, pts, memo = [], [], {k: [] for k in m.a}, {}; n0 = len(m.a['POSITION'])
    def mid(a, b):
        if a > b: a, b = b, a
        if (a, b) in memo: return memo[a, b]
        t = dist[a] / (dist[a] - dist[b])
        for k, A in m.a.items():
            v = A[a] * (1 - t) + A[b].astype(float) * t if k not in ('JOINTS_0', 'WEIGHTS_0', '_REGION') else A[a if t < .5 else b]
            if k == 'TANGENT': v[3] = A[a][3]
            pts[k].append(np.round(v) if A.dtype.kind != 'f' else v)
        memo[a, b] = n0 + len(memo); return memo[a, b]
    for f in F:
        d = dist[f] > 0
        if not who[f].all() or not d.any(): keep.append(f); continue
        if d.all(): continue
        k = int(np.where(d)[0][0]) if d.sum() == 1 else int(np.where(~d)[0][0]); a, b, c = f[k], f[(k + 1) % 3], f[(k + 2) % 3]; p, q = mid(a, b), mid(a, c)
        out += [(p, b, c), (p, c, q)] if d.sum() == 1 else [(a, p, q)]
    if memo: m.grow({k: np.array(v).reshape(len(memo), -1) for k, v in pts.items()})
    return np.array(list(keep) + out, np.int64).reshape(-1, 3)


def tube(C, S, across, sides, flat=1., square=2.4, close=(0, 1), v=(0, 1)):
    """A tube round the points C, as thick as S (n x 2: across, through), 'across' the direction of its broad side. Points, sheet, triangles; the seam lies on the inner side."""
    C, S = np.asarray(C, float), np.asarray(S, float); D = np.gradient(C, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; L = v[0] + (v[1] - v[0]) * L / L[-1]; P, U, F = [], [], []; n = sides + 1
    for c, s, d, l in zip(C, S, D, L):
        a = across - d * (across @ d); a /= np.linalg.norm(a); b = np.cross(d, a)
        for i in range(n):
            t = 2 * np.pi * i / sides; x, y = np.sin(t), np.cos(t); k = (abs(x) ** square + abs(y) ** square) ** (-1 / square); P.append(c + a * x * k * s[0] + b * y * k * s[1]); U.append((i / sides, l))
    for r in range(len(C) - 1):
        for i in range(sides): a, b = r * n + i, r * n + i + 1; F += [(b, a, a + n), (b + n, b, a + n)]
    for e, r in ((close[1], len(C) - 1), (close[0], 0)):
        if not e: continue
        k = len(P); P.append(C[r] + D[r] * S[r].mean() * .45 * (1 if r else -1)); U.append((.5, L[r])); F += [(r * n + i + 1, r * n + i, k) if r else (r * n + i, r * n + i + 1, k) for i in range(sides)]
    return np.array(P), np.array(U), np.array(F)


def free(m, F, want=(3.2, 12.)):
    """The empty corner of the sheet that suits a finger best: x, y, width, height in parts of it, and whether it lies on its side."""
    N = 1024; im = Image.new('L', (N, N)); d = ImageDraw.Draw(im); U = m.uv() * N
    for f in F: d.polygon([tuple(U[i]) for i in f], fill=255, outline=255)
    A = np.asarray(im.filter(ImageFilter.MaxFilter(3))) > 0; best = (0,)
    for turn, B in ((0, A), (1, A.T)):
        H = np.zeros(N, int)
        for y in range(N):
            H = np.where(B[y], 0, H + 1); st = []
            for x in range(N + 1):
                c, s = (H[x] if x < N else 0), x
                while st and st[-1][1] >= c:
                    s, h = st.pop(); w = min(x - s, 64); h2 = min(h, 160); q = min(w / want[0], h2 / want[1]) + .04 * min(w, h2)
                    if q > best[0]: best = (q, s, y - h + 1, w, h2, turn)
                st.append((s, c))
    q, x, y, w, h, turn = best; return ((y, x, h, w) if turn else (x, y, w, h)), turn, N


def paint(m, box, turn, N, tone, nail, joints, seed=3):
    """The finger itself: colour, creases, roughness. u .5 is its back, v 0 its root."""
    rng = np.random.default_rng(seed); w, h = 96, 288; u, v = np.meshgrid((np.arange(w) + .5) / w, (np.arange(h) + .5) / h); back = np.abs(u - .5) * 2; nz = lambda n: np.asarray(Image.fromarray((rng.random((n * 3, n)) * 255).astype(np.uint8)).resize((w, h), 3)) / 255. - .5
    H = .10 * nz(24) + .10 * nz(12); C = np.ones((h, w)) * (1 + .22 * nz(5) + .16 * nz(14) + .10 * nz(40)); red = np.zeros((h, w))
    for k, q in enumerate(joints):
        for o, s in ((-.018, .8), (0, 1), (.019, .7)): g = np.exp(-((v - q - o - .012 * back ** 2) / .0055) ** 2) * s * (1 - ease(back, .5, .8)) ; C -= .26 * g; H -= .55 * g
        g = np.exp(-((v - q) / .010) ** 2) * ease(back, .55, .9); C -= .30 * g; H -= .7 * g; red += .5 * np.exp(-((v - q) / .05) ** 2) * (1 - ease(back, .3, .8))
    side = np.exp(-((back - .5) / .17) ** 2) * (1 - ease(v, .84, .97) * .6); C *= 1 - .36 * side; C *= 1 - .22 * (1 - ease(v, .10, .30)); C *= 1 + .10 * (1 - back) - .05 * back; H += .5 * (1 - side)
    if nail:
        e = np.maximum(np.abs(u - .5) / .155, np.abs(v - .925) / .052); n = 1 - ease(e, .82, 1.0); rim = np.exp(-((e - 1.06) / .13) ** 2); C = C * (1 - .42 * rim); H = H * (1 - n) + n * (.9 + .3 * (1 - e)) - .6 * rim
    else: n = np.zeros((h, w)); g = np.exp(-((np.abs(u - .5) - .13) / .018) ** 2) * (np.sin(v * 190) > -.2); C -= .22 * g; H -= .5 * g
    dirt = np.clip(nz(9) + nz(20), 0, 1) * .8; col = np.array(tone, float)[None, None] * np.clip(C, .25, 1.5)[..., None] * (1 + red[..., None] * np.array([.10, -.05, -.07])); col = col * (1 - .35 * dirt[..., None]); col = np.where(n[..., None] > 0, col * (1 - n[..., None]) + n[..., None] * np.clip(np.array(tone) * .72 + np.array([42, 36, 30]), 0, 255) * np.clip(C, .5, 1.2)[..., None], col)
    dy, dx = np.gradient(H); nm = np.stack([-dx * 2.2, dy * 2.2 if False else -dy * 2.2, np.ones((h, w))], 2)
    rough = np.clip(.62 - .22 * n + .2 * dirt, .2, 1); orm = np.stack([np.clip(1 - .5 * side - .3 * np.clip(-H, 0, 1), 0, 1), rough, np.zeros((h, w))], 2) * 255
    done = []
    for k, (img, q) in enumerate(((col, 90), (orm, 80), (nm, 80))):
        im = Image.open(io.BytesIO(m.pics[k])); keep = im.mode; im = im.convert('RGB'); S = im.width; x0, y0, x1, y1 = [int(round(t * S / N)) for t in (box[0], box[1], box[0] + box[2], box[1] + box[3])]
        if k == 2:
            s = np.array([1, 1, 1.]); img = img / np.linalg.norm(img, axis=2, keepdims=True)
            if turn: img = img[..., [1, 0, 2]]
            img = (img * .5 + .5) * 255
        t = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)); t = t.transpose(Image.TRANSPOSE) if turn else t; im.paste(t.resize((x1 - x0, y1 - y0), Image.LANCZOS), (x0, y0)); o = io.BytesIO(); im.save(o, 'WEBP', quality=q, method=6); done.append((len(m.pics[k]), o.tell())); m.pics[k] = o.getvalue()
    return done


def frame(m, s):
    h = m.X['hand' + s]; f = m.X['fing' + s] - h; t = m.X['tip' + s] - h; L = np.linalg.norm(f); r = f / L; n = np.cross([0, 0, 1.], r) * (1 if s == 'R' else -1); n /= np.linalg.norm(n); k = np.array([0, 0, 1.]) - r * r[2]; k /= np.linalg.norm(k); return h, np.stack([r, n, k]), L, np.linalg.norm(t - f)


def fingers(name, src, dst, dry=False):
    m = Model(os.path.join(src, name + '.glb')); book = HANDS[name]; I = m.I.reshape(-1, 3); T = np.asarray(Image.open(io.BytesIO(m.pics[0])).convert('RGB')).astype(float)
    R = [(d, k, *d[k]) for d, k in m.ranges()]; cut = {i: I[a // 3:(a + c) // 3].copy() for i, (d, k, a, c) in enumerate(R)}; gone, extra, tones = 0, {}, []
    for s in 'RL':
        if s not in book: continue
        U = m.uv(); col = T[np.clip((U[:, 1] * T.shape[0]).astype(int), 0, T.shape[0] - 1), np.clip((U[:, 0] * T.shape[1]).astype(int), 0, T.shape[1] - 1)]; O = {**BASE, **book.get('*', {}), **book[s]}; h, A, L, L2 = frame(m, s); Q = (m.a['POSITION'] - h) @ A.T; own = m.share([k + s for k in ('hand', 'fing', 'tip')]); wf = m.share(['fing' + s, 'tip' + s]); on = own > .5
        z0, z1 = O['lane'] or (np.percentile(Q[on & (np.abs(Q[:, 0] - L * .8) < .03), 2], 4), np.percentile(Q[on & (np.abs(Q[:, 0] - L * .8) < .03), 2], 80)); x0 = L + O['cut']; z0, z1 = z0 + O.get('trim', (.003, .006))[0], z1 - O.get('trim', (.003, .006))[1]
        # the thumb: what stands before the first finger's side and is bare; the fingers: what lies beyond the knuckles
        bare = O['bare'](col, Q) if O['bare'] else (col[:, 0] - col[:, 2] > 38) & (col.sum(1) > 200); old = on & (wf > .6) & (Q[:, 0] > L); tones.append(np.median(col[old & bare] if (old & bare).sum() > 9 else col[old], 0))
        thumb = on & O['gone'](Q, bare) if O['gone'] else on & bare & (Q[:, 2] > z1 - .004) & (Q[:, 0] > .05)
        # the palm is pressed in; what stands out of it at the wrist and at the thumb's root stays
        keep, most = O['hollow']; y = Q[:, 1]; to = np.where(y > 0, np.minimum(y * keep, most), y); k = own * ease(Q[:, 0], .012, .055); Q1 = Q.copy(); Q1[:, 1] = y + (to - y) * k; moved = on & (np.abs(Q1[:, 1] - y) > 1e-5); m.a['POSITION'][moved] = (h + Q1 @ A)[moved].astype(np.float32)
        for i in cut:
            F = cut[i]; q = on[F].all(1) & thumb[F].all(1); gone += int(q.sum()) if R[i][1] == 'whole' else 0; F = F[~q]; n0 = len(m.a['POSITION']); Q2 = (m.a['POSITION'] - h) @ A.T; o2 = m.share([k + s for k in ('hand', 'fing', 'tip')]) > .5; b = len(F); cut[i] = clip(m, F, Q2[:, 0] - x0, o2); gone += b - len(cut[i]) if R[i][1] == 'whole' else 0
        # what is set in
        low = lambda a: a['low']; lane = (z1 - z0) / 4; made = {}
        for far in (0, 1):
            P, UV, Fn, J, W, base = [], [], [], [], [], 0; J1, J2 = L, L + L2; hid, fid, tid = [m.names.index(k + s) for k in ('hand', 'fing', 'tip')]
            def put(p, u, f, w, th=False):
                nonlocal base
                P.append(p); UV.append(u); Fn.append(f + base); base += len(p); w = np.round(w * 255); w[:, 0] += 255 - w.sum(1); jj = np.tile([hid, fid, tid, hid if th else 0], (len(p), 1)); jj[:, 1:3] = np.where(w[:, 1:3] > 0, jj[:, 1:3], 0); J.append(jj); W.append(np.c_[w, np.zeros(len(p))])
            grow = O.get('grow', (.90, 1, 1.03, .97)); long = O.get('long', (-.007, .001, .004, -.001))          # little finger ... first finger
            for q in range(4):
                z = z0 + lane * (q + .5); g = grow[q]; end = J2 + O['tip'] + long[q]; r = O['r'] * g; fan = (q - 1.5) * O.get('fan', .0)
                xs = [J1 - .016, J1 - .004, J1 + .006, (J1 + J2) / 2, J2 - .011, J2, J2 + .011, J2 + O['tip'] * .52, end - .010, end - .001] if not far else [J1 - .02, J1 + .003, J2 - .008, J2 + .008, end - .004]
                rs = [1.0, 1.10, 1.10, .98, 1.02, 1.10, 1.0, .95, .86, .55] if not far else [1, 1.1, 1.04, 1.04, .8]; xs = np.array(xs); rs = np.array(rs); y = O['y'] + O.get('arch', .0055) * abs(q - 1.6) + .0040 * np.maximum(0, (xs - J2) / O['tip']) ** 2 * 2.2 - .0025 * np.exp(-((xs - J2) / .012) ** 2)
                p, u, f = tube(np.stack([xs, y, z + fan * np.clip((xs - J1) / L2, 0, 2)], 1), np.stack([np.minimum(rs * lane * .52, rs * r * 1.12), rs * r], 1), np.array([0, 0, -1.]), 6 if not far else 4, close=(0, 1))
                a, b = ease(p[:, 0], J1 - .012, J1 + .012), ease(p[:, 0], J2 - .010, J2 + .010); put(p, u, f, np.stack([1 - a, a * (1 - b), a * b], 1))
            c = np.array([[J1 - .024, 0], [J1 - .004, 0], [J1 + .009, 0]]); y0, y1 = O['y'] - O['r'] * .75, O['hollow'][1] * .62; C = np.stack([c[:, 0], np.full(3, (y0 + y1) / 2), np.full(3, (z0 + z1) / 2)], 1); p, u, f = tube(C, np.array([[1, 1], [1, 1], [.90, .72]]) * [(z1 - z0) / 2 * .97, (y1 - y0) / 2], np.array([0, 0, -1.]), 8 if not far else 5, square=3, close=(0, 1)); put(p, np.stack([.06 + .0 * u[:, 0], .16 + .25 * u[:, 1] * .5], 1) + np.stack([.10 * (p[:, 2] - z0) / (z1 - z0), .10 * (p[:, 1] - y0) / (y1 - y0)], 1) * .8, f, np.tile([1., 0, 0], (len(p), 1)))
            if O['thumb']:
                K = np.array(O['thumb'], float); K = K + [L - .127, 0, z1 - .034] if O.get('rel', 1) else K; tt = np.linspace(0, 1, 8 if not far else 4); from_ = np.linspace(0, 1, len(K)); C = np.stack([np.interp(tt, from_, K[:, i]) for i in range(3)], 1); C[1:-1] = (C[:-2] + C[1:-1] * 2 + C[2:]) / 4; th = np.interp(tt, from_, O['thick']) * O['r'] / .0125 * (1 + .06 * np.exp(-((tt - .55) / .1) ** 2)); d = C[-1] - C[-3]; back = np.array([0, 1., .25]); back -= d * (back @ d) / (d @ d); p, u, f = tube(C, np.stack([th * 1.08, th * .94], 1), np.cross(back, d / np.linalg.norm(d)) , 6 if not far else 4, close=(0, 1), v=(.12, 1)); put(p, u, f, np.tile([1., 0, 0], (len(p), 1)), True)
            made[far] = [np.concatenate(v) for v in (P, UV, Fn, J, W)]
        extra[s] = (made, h, A)
    tone = np.mean(tones, 0) if not book.get('*', {}).get('dye') else np.array(book['*']['dye']); O = {**BASE, **book.get('*', {})}; box, turn, N = free(m, np.concatenate([cut[i] for i in cut])); (bx, by, bw, bh) = box; e = 1.6; say = paint(m, box, turn, N, tone, O['nail'], (.52, .76) if not O.get('joints') else O['joints'])
    region = {s: int(np.bincount(m.a['_REGION'][m.share(['hand' + s]) > .9].ravel()).argmax()) for s in extra}; far_of = {k: ('Low' in k) for k in ('whole', 'wholeLow')}; count = {}
    for s, (made, h, A) in extra.items():
        for far, (P, UV, F, J, W) in made.items():
            X = h + P @ A; side = -1 if np.linalg.det(A) < 0 else 1; F = F if side > 0 else F[:, ::-1]; a, b, c = X[F[:, 0]], X[F[:, 1]], X[F[:, 2]]; n = np.cross(b - a, c - a); _, inv = np.unique(np.round(X, 5), axis=0, return_inverse=True); inv = inv.ravel(); nn = np.zeros((inv.max() + 1, 3))
            for i in range(3): np.add.at(nn, inv[F[:, i]], n)
            nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-12); N1 = nn[inv]
            uv = np.stack([bx + e + (bw - 2 * e) * UV[:, 1], by + e + (bh - 2 * e) * UV[:, 0]] if turn else [bx + e + (bw - 2 * e) * UV[:, 0], by + e + (bh - 2 * e) * UV[:, 1]], 1) / N; du, dv = uv[F[:, 1]] - uv[F[:, 0]], uv[F[:, 2]] - uv[F[:, 0]]; det = du[:, 0] * dv[:, 1] - du[:, 1] * dv[:, 0]; ok = np.abs(det) > 1e-12; t = np.zeros((len(F), 3)); bt = np.zeros((len(F), 3)); t[ok] = ((b - a) * dv[:, 1:] - (c - a) * du[:, 1:])[ok] / det[ok, None]; bt[ok] = ((c - a) * du[:, :1] - (b - a) * dv[:, :1])[ok] / det[ok, None]
            tv, bv = np.zeros_like(X), np.zeros_like(X)
            for i in range(3): np.add.at(tv, F[:, i], t); np.add.at(bv, F[:, i], bt)
            tv -= N1 * (tv * N1).sum(1, keepdims=True); l = np.linalg.norm(tv, axis=1, keepdims=True); tv = np.where(l > 1e-9, tv / np.maximum(l, 1e-12), np.cross(N1, [0, 0, 1.])); hand = np.where((np.cross(N1, tv) * bv).sum(1) < 0, -1, 1)
            new = dict(POSITION=X, NORMAL=np.round(N1 * 127), TANGENT=np.round(np.c_[tv, hand] * 127), TEXCOORD_0=np.round(uv * 65535) if m.quant else uv, JOINTS_0=J, WEIGHTS_0=W, _REGION=np.full((len(X), 1), region[s]), _AO=np.full((len(X), 1), 235)); at = m.grow({k: new[k] for k in m.a}); count[s, far] = len(F)
            for i, (d, k, *_ ) in enumerate(R):
                low = k == 'wholeLow' or d is m.ex.get('cutsLow')
                if low == bool(far) and k in ('gloves', 'whole', 'wholeLow'): cut[i] = np.concatenate([cut[i], F + at])
    out, at = [], 0
    for i, (d, k, *_ ) in enumerate(R): d[k] = [at, cut[i].size]; at += cut[i].size; out.append(cut[i].ravel())
    m.I = np.concatenate(out); used, inv = np.unique(m.I, return_inverse=True); m.I = inv.ravel(); m.a = {k: v[used] for k, v in m.a.items()}; m.ex['tris'] = m.ex['whole'][1] // 3 if m.ex.get('tris') != len(I) else len(m.I) // 3
    m.ex['fingers'] = 1
    print(f'{name}: {gone} old triangles of the near hands gone, {count} set in; painting {box} of {N} {"lying" if turn else "standing"}, colour {tone.astype(int)}; pictures {say}; whole {m.ex["whole"][1] // 3} near, {m.ex.get("wholeLow", [0, 0])[1] // 3} far')
    if not dry: print('  written', m.save(os.path.join(dst, name + '.glb')) // 1024, 'KB, was', os.path.getsize(os.path.join(src, name + '.glb')) // 1024)


# where a grown thumb runs, in the measure of BASE's thumb: out of the wrist, under the wrap, over the ball of the thumb, and from its middle on exactly as it was. Near: eight rings, far: four
BALL = [(.014, -.004, .001), (.044, .003, .020), (.066, .013, .034), (.084, .029, .0425)]; ROUND = (.0120, .0205, .0205, .0178)


def ring(O, L, dz, far, ball=False):
    """The points of the thumb as fingers() sets them, or with a ball at its root; in the frame of the hand."""
    K = np.array(O['thumb'], float) + ([L - .127, 0, dz] if O.get('rel', 1) else [0, 0, dz]); tt = np.linspace(0, 1, 8 if not far else 4); fr = np.linspace(0, 1, len(K)); C = np.stack([np.interp(tt, fr, K[:, i]) for i in range(3)], 1); C[1:-1] = (C[:-2] + C[1:-1] * 2 + C[2:]) / 4; k = O['r'] / .0125; th = np.interp(tt, fr, O['thick']) * k * (1 + .06 * np.exp(-((tt - .55) / .1) ** 2)); d = C[-1] - C[-3]
    if ball: B = np.array(BALL) + (K[0] - np.array(BASE['thumb'][0])); n = (0, 1, 2, 3) if not far else (0, 2); C = C.copy(); C[:len(n)] = B[list(n)]; th = th.copy(); th[:len(n)] = np.array(ROUND)[list(n)] * k
    back = np.array([0, 1., .25]); back -= d * (back @ d) / (d @ d); return tube(C, np.stack([th * 1.08, th * .94], 1), np.cross(back, d / np.linalg.norm(d)), 6 if not far else 4, close=(0, 1), v=(.12, 1))


def grown(name, src, dst, dry=False):
    """A thumb that was set on the outside of the wrist, its cut end in sight, grows out of the palm (found in clay, 30 December 2026). The same points and triangles; tip and grip stay. May be run on a finished suit; once."""
    m = Model(os.path.join(src, name + '.glb')); book = HANDS[name]; hidden = 0
    if m.ex.get('fingers') != 1: sys.exit(f'{name}: no fingers of ours, or grown already')
    for s in 'RL':
        if s not in book: continue
        O = {**BASE, **book.get('*', {}), **book[s]}; h, A, L, _ = frame(m, s); Q = (m.a['POSITION'] - h) @ A.T; i = m.names.index('hand' + s); J, W = m.a['JOINTS_0'], m.a['WEIGHTS_0']; mine = np.where((J[:, 0] == i) & (J[:, 3] == i) & (W[:, 0] > 250))[0]; best = (9,)
        for dz in np.arange(-.03, .04, .0005): P = ring(O, L, dz, 0)[0]; e = np.sort(np.linalg.norm(P[::5, None] - Q[mine][None], axis=2).min(1))[:-1].mean(); best = min(best, (e, dz))
        for dz in np.arange(best[1] - .0005, best[1] + .0005, .00005): P = ring(O, L, dz, 0)[0]; e = np.sort(np.linalg.norm(P[::5, None] - Q[mine][None], axis=2).min(1))[:-1].mean(); best = min(best, (e, dz))
        if best[0] > .001: sys.exit(f'{name} {s}: the thumb is not where it was set ({best[0] * 1000:.1f} mm)')
        side = -1 if np.linalg.det(A) < 0 else 1; done = 0
        for far in (0, 1):
            P, _, F = ring(O, L, best[1], far); P1 = ring(O, L, best[1], far, True)[0]; D = np.linalg.norm(Q[mine][:, None] - P[None], axis=2); j = D.argmin(1); on = D.min(1) < .0012; X = P1; F = F if side > 0 else F[:, ::-1]; n = np.cross(X[F[:, 1]] - X[F[:, 0]], X[F[:, 2]] - X[F[:, 0]]) * side; _, inv = np.unique(np.round(X, 5), axis=0, return_inverse=True); inv = inv.ravel(); nn = np.zeros((inv.max() + 1, 3))
            for c in range(3): np.add.at(nn, inv[F[:, c]], n)
            nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-12); N = nn[inv][j[on]] @ A; v = mine[on]; m.a['POSITION'][v] = (h + P1[j[on]] @ A).astype(np.float32); m.a['NORMAL'][v, :3] = np.round(N * 127).astype(m.a['NORMAL'].dtype)
            t = m.a['TANGENT'][v].astype(float); u = t[:, :3] - N * (t[:, :3] * N).sum(1, keepdims=True); u /= np.maximum(np.linalg.norm(u, axis=1, keepdims=True), 1e-9); m.a['TANGENT'][v, :3] = np.round(u * 127).astype(m.a['TANGENT'].dtype); done += len(v)
        print(f'{name} {s}: {done} of {len(mine)} points of the thumb laid anew, found to {best[0] * 1000:.2f} mm')
    m.ex['fingers'] = 2
    if not dry: print('  written', m.save(os.path.join(dst, name + '.glb')) // 1024, 'KB, was', os.path.getsize(os.path.join(src, name + '.glb')) // 1024)


if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a); D = os.path.join(ROOT, 'assets', 'models')
    for n in [a for a in A if a[0] != '-' and '=' not in a]: (grown if '--grow' in A else fingers)(n, K.get('from', D), K.get('to', D), '--try' in A)
