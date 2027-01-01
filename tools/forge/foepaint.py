"""The paint of the foes: one calm colour for each stuff, blood that has a cause, faces that one finds from above. One recipe for each foe, laid on by place on the body (tools/forge/foebook.py).

    . tools/meshy/env.sh; $PY tools/forge/foepaint.py <name>...            paints, then lays the paint on the far levels (resheet.py --again) and measures the relief (relief.py --add)
    $PY tools/forge/foepaint.py map <name> out.jpg <yaw,yaw> [x0,x1,y0,y1 px]   the body with a ruler, in centimetres of a body of ordinary size: what is read off there goes into the recipe
    $PY tools/forge/foepaint.py try <name> out.jpg <yaw,yaw> [x0,x1,y0,y1 px]   the same, painted, without writing the model

The old paint is always taken from the commit named in SRC (the state the critics of round two saw), never from the file that was painted last: a recipe may be run as often as one likes. Points, bones and triangles are those of today's file.
If somebody gives a foe another sheet (its points lie elsewhere in the picture), the tool stops and says so: then that state becomes its new source, in FROM."""
import io, json, math, os, subprocess, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import touch
from touch import Body, Glb, OUT, ROOT, LUM, raster, step
from touchhand import view, zbuf, ARM
S = touch.S = 1024; SRC = 'dd031bb'; FROM = {n: '5e1dfcb7' for n in ('walking_rick', 'gleaner', 'mill_eel', 'straw_bride', 'den_mother', 'old_tuskfather', 'moor_wolf', 'goblin_drummer', 'goblin_sapper', 'kobold_digger', 'lost_pilgrim')}
BLOOD, DRY = np.array([.350, .032, .025], np.float32), np.array([.140, .022, .017], np.float32)      # #590806 where it stood thick, #240604 at its edge
rgb = lambda h: tuple(int(h.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4)) if isinstance(h, str) else h


class Foe(Body):
    """One foe, spread out: P, N, w() as in touch.Body; X: the same places in the centimetres of the ruler. B0 is the old paint and stays."""
    def __init__(s, n):
        s.n, s.new, s.things, s.pieces, s.read, s.dry = n, {}, [], [], False, False; s.G = G = Glb(os.path.join(OUT, n + '.glb')); b = G.body(); a = b['prim']['attributes']; s.bn, s.at0, ex = b['bn'], b['at'], b['ex']; s.V, s.F = b['V'], b['F']; s.NV = G.view(a['NORMAL']).astype(float)[:, :3]; s.UV = G.view(a['TEXCOORD_0']).astype(float); s.W = b['W'] / np.maximum(b['W'].sum(1, keepdims=True), 1e-9)
        old = Glb.__new__(Glb); raw = subprocess.run(['git', '-C', ROOT, 'show', f'{FROM.get(n, SRC)}:assets/models/{n}.glb'], capture_output=True, check=True).stdout; tmp = os.path.join(os.environ.get('TMPDIR', '/tmp'), f'foepaint_{os.getpid()}.glb'); open(tmp, 'wb').write(raw); s.old = old = Glb(tmp); os.remove(tmp); u0 = old.view(old.body()['prim']['attributes']['TEXCOORD_0']).astype(float); f0 = old.body()['F']
        if len(f0) != len(s.F) or np.abs(u0[f0] - s.UV[s.F]).max() > 1e-4: print(f'{n}: the near level is not the one of {FROM.get(n, SRC)} ({len(f0)} and {len(s.F)} triangles): its paint is read by place on the sheet all the same', flush=True)
        A, s.m = raster(s.UV % 1.0000001, s.F, np.column_stack([s.V, s.NV]), S); s.P, s.N = A[..., :3].astype(np.float32), A[..., 3:6].astype(np.float32); s.N /= np.linalg.norm(s.N, axis=-1, keepdims=True) + 1e-9; s._w = {}; s._seen = {}; s.at = {k: s.at0[i] for i, k in enumerate(s.bn)}; s.k = (ex.get('neck') or (s.at['neck'][1] if 'neck' in s.at else ex.get('height', 1.75) / 1.17)) / 1.5; s.X = s.P * (100 / s.k); s.x, s.y, s.z = (s.X[..., i] for i in range(3))
        pic = lambda k: np.asarray(s.source(k).convert('RGB').resize((S, S), Image.LANCZOS), np.float32) / 255; s.B, s.O, s.H = pic('base'), pic('orm').copy(), pic('normal'); s.E = pic('emissive') if any(i.get('name') == 'emissive' for i in old.g['images']) else np.zeros_like(s.B); s.H00 = s.H.copy(); s.B0 = s.B.copy(); s.O0 = s.O.copy(); s.l0 = s.B0 @ LUM; s.hue0, s.sat0 = s.hue, s.sat
        q, u = s.V[s.F] * 100 / s.k, s.UV[s.F]; area = np.linalg.norm(np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]), axis=1).sum(); ua = np.abs((u[:, 1, 0] - u[:, 0, 0]) * (u[:, 2, 1] - u[:, 0, 1]) - (u[:, 1, 1] - u[:, 0, 1]) * (u[:, 2, 0] - u[:, 0, 0])).sum(); s.cm = S * (ua / area) ** .5      # dots to a centimetre
        r = G.view(a['_REGION'], True).ravel().astype(int) if '_REGION' in a else np.zeros(len(s.V), int); s.part = {k: raster(s.UV % 1.0000001, s.F, (r == i).astype(float)[:, None], S)[0][..., 0].astype(np.float32) for i, k in enumerate(ex.get('regions', []))}; s.bump_ = False
        red = s.old_tint(2, 17, .42) * step(s.B0[..., 0], .10, .16); green = s.old_tint(95, 42, .16); s.red, s.green = s.soft(red, 1.5), s.soft(green, 1.5); s.flat()
    def source(s, k): i = next(i for i in s.old.g['images'] if i.get('name') == k); v = s.old.g['bufferViews'][i['bufferView']]; o = v.get('byteOffset', 0); return Image.open(io.BytesIO(bytes(s.old.b[o:o + v['byteLength']])))
    def old_tint(s, h, wide, least): d = np.abs((s.hue0 - h + 180) % 360 - 180); return (1 - step(d, wide, wide + 8)) * step(s.sat0, least, least + .10)
    # ---- masks
    def seen(s, yaw, pitch=0, deep=1.5, arms=True):
        k = (yaw, pitch, arms, deep)
        if k not in s._seen:
            M = view(yaw, pitch); C = s.V[np.unique(s.F)] @ M.T / s.k * 100; box = (C[:, 0].min() - 2, C[:, 0].max() + 2, C[:, 1].min() - 2, C[:, 1].max() + 2); f = 5; Z = s.look(yaw, pitch, box, f, arms)[0]; Z = nd.maximum_filter(np.where(Z < -1e8, -1e8, Z), 1); q = s.X @ M.T.astype(np.float32); z = nd.map_coordinates(Z, [(box[3] - q[..., 1]) * f, (q[..., 0] - box[0]) * f], order=0, mode='nearest'); n = (s.N @ M.T.astype(np.float32))[..., 2]; s._seen[k] = (s.m & (q[..., 2] > z - deep) & (n > -.15) & (True if arms else s.w(*ARM) < .5)), q[..., 0].copy(), q[..., 1].copy(), n
        return s._seen[k]
    def box(s, x0=-999, x1=999, y0=-999, y1=999, z0=-999, z1=999, soft=1., rag=0.):
        """Between these places (cm), its edge broken by rag centimetres."""
        w = rag * s.noise(9, 77) * 1.6 if rag else 0; f = lambda v, a, b: step(v + w, a - soft, a + soft) * (1 - step(v + w, b - soft, b + soft)); return f(s.x, x0, x1) * f(s.y, y0, y1) * f(s.z, z0, z1) * s.m
    def ball(s, c, r, soft=.15): c = np.array(c, float); d = np.linalg.norm((s.X - c) / np.array(r, float), axis=-1); return (1 - step(d, 1 - soft, 1 + soft)) * s.m
    def spotted(s, yaw, x, y, pitch=0):
        """The place one sees at x, y of the ruler from this side."""
        on, a, b, n = s.seen(yaw, pitch); d = np.where(on, (a - x) ** 2 + (b - y) ** 2, 1e9); i = np.unravel_index(d.argmin(), d.shape)
        if d[i] > 9: print(f'   {s.n}: nothing at {yaw} {x} {y}, nearest {d[i] ** .5:.0f} cm off')
        return s.X[i]
    def by(s, a, r, soft=.4, at=.5):
        """Everything within r centimetres of what a covers, through the air and not along the sheet."""
        from scipy.spatial import cKDTree; q = s.X[(a > at) & s.m]; z = np.zeros((S, S), np.float32)
        if len(q): d = cKDTree(q[:: max(1, len(q) // 60000)]).query(s.X[s.m], distance_upper_bound=r * 1.5)[0]; z[s.m] = 1 - step(np.where(np.isfinite(d), d, 1e3), r * (1 - soft), r)
        return z
    def edge(s, a, r=1): return np.clip(nd.maximum_filter(a, 2 * r + 1) - a, 0, 1) * s.m
    # ---- the ground
    def flat(s, r=2.2):
        """The drawing without the blotches: how far a dot is lighter or darker than its neighbours of the same colour."""
        l = .4 * s.l0 + .6 * nd.grey_closing(s.l0, 3 + 2 * int(s.cm > 2.6)); C = [s.red, s.green * (1 - s.red)]; C.append(np.clip(1 - C[0] - C[1], 0, 1)); q = r * s.cm; w = sum(c * (nd.gaussian_filter(l * c * s.m, q) + 1e-4 * .2) / (nd.gaussian_filter(c * s.m, q) + 1e-4) for c in C); s.fine = np.log((l + .02) / (w + .02)); s.broad = np.log((s.wide(l, 9 * s.cm) + .02) / (float(np.median(l[s.m])) + .02))
    def ground(s, a, c, keep=.8, broad=.15, rough=None, metal=0, mottle=.10, fleck=None, seed=0):
        """One stuff, one colour: the fine drawing of the old paint stays, its spots go. mottle: how much the colour drifts over a hand's breadth; fleck: a second colour, in the hollows only."""
        c = np.array(rgb(c), np.float32); f = np.exp(np.clip(s.fine * keep + s.broad * broad + s.noise(3.2, 40 + seed) * mottle * 1.6 + s.noise(11, 41 + seed) * mottle, -1.1, .62)); new = c * f[..., None]
        if fleck is not None: h = step(-s.fine, .12, .5) * .8; new = new * (1 - h[..., None]) + np.array(rgb(fleck), np.float32) * h[..., None]
        s.B = s.B * (1 - a[..., None]) + np.clip(new, 0, 1) * a[..., None]
        if rough is not None: s.O[..., 1] += (np.clip(rough - .12 * s.fine, .05, 1) - s.O[..., 1]) * a
        if metal is not None: s.O[..., 2] += (metal - s.O[..., 2]) * a
        return s
    def rust(s, a, c='#4a2716', k=.8, seed=0): n = step(s.noise(8, 60 + seed) + .7 * s.noise(24, 61 + seed) - .5 * s.fine, .05, .40) * a * k; return s.over(n, np.array(rgb(c)), .88, .15)
    def worn(s, a, g=1.5, k=1.): """Edges that stick out are rubbed bright."""; h = step(s.fine, .10, .45) * a * k; return s.lift(h, g)
    def deepen(s, a=1., k=.45): """What lies in the hollows is dark."""; h = np.clip((1 - s.O0[..., 0]) * 1.6 + step(-s.fine, .15, .7) * .5, 0, 1) * k * a; s.B = s.B * (1 - h[..., None]); return s
    def mud(s, top, c='#4d3e2c', k=.85, seed=0, on=None): n = s.noise(5, 70 + seed) * .8 + s.noise(17, 71 + seed) * .45; a = step((top - s.y) / max(top * .55, 4) + n, .15, .75) * k * (1 if on is None else on); s.over(a, np.array(rgb(c)) * np.clip(1 + .5 * s.fine, .5, 1.5)[..., None], .92, 0); return s
    def dust(s, a, c='#8c8072', k=.45, seed=0): t = step(s.N[..., 1], .15, .75) * step(s.noise(9, 75 + seed) + .5 * s.noise(30, 76 + seed), -.25, .30) * k * a; return s.over(t, rgb(c), .95, None)
    def moss(s, a, c='#4a5236', k=.7, seed=0): t = step(s.N[..., 1], .42, .72) * step(s.noise(6, 80 + seed) * 1.2 + s.noise(24, 81 + seed) * .8, .02, .32) * k * a; return s.over(t, np.array(rgb(c)) * np.clip(1 + .8 * s.fine, .5, 1.5)[..., None], .95, 0)
    def grain(s, a, k=.3, f=26, st=(1, .07, 1), seed=0): n = s.noise(f, 90 + seed, 2, st) * a * k; s.B = np.clip(s.B * (1 + 2 * n)[..., None], 0, 1); return s
    def topmost(s, a, c): """No dot of this lighter than c."""; l = s.l; f = np.where(l > c, (c + (l - c) * .25) / np.maximum(l, 1e-3), 1); s.B = s.B * (1 - a[..., None] * (1 - f[..., None])); return s
    # ---- blood
    def gore(s, yaw, x, y, r, run=0, n=5, on=None, seed=0, wet=1., deep=14, k=1., c=BLOOD, dry=DRY, pitch=0, thick=1.):
        """One place where something happened: a stain with a hard edge (r: one radius, or across and up), from it n runs down to run centimetres, wet in the middle, dark and dull at the rim."""
        rx, ry = (r, r) if np.isscalar(r) else r; M = view(yaw, pitch).astype(np.float32); q = (s.X - s.spotted(yaw, x, y, pitch)) @ M.T; u, v, d = (q[..., i] for i in range(3)); nz = (s.N @ M.T)[..., 2]; e = s.noise(10, 100 + seed) * .55 + s.noise(34, 101 + seed) * .30; D = np.hypot(u / rx, v / ry) * (1 + e) ; thin = np.full(D.shape, 9.); R = np.random.default_rng(seed + int(abs(x * 7 + y * 3)))
        for i in range(n if run else 0): u0 = rx * .82 * (2 * (i + R.random()) / n - 1); L = run * (.35 + .65 * R.random()) + ry * .5; w = thick * (.55 + .55 * R.random()); t = np.clip(-(v + ry * .1) / L, 0, 1); bend = u - u0 - .7 * np.sin(v * .11 + 6 * R.random()) * t - s.noise(14, 102 + i) * .35; wt = w * (1.7 - 1.15 * t ** .6 + .45 * np.exp(-((t - .95) / .04) ** 2)); f = np.abs(bend) / wt + step(t, .985, 1.) * 9 + (v > 0) * 9; thin = np.minimum(thin, np.where(f < 1, t, 9)); D = np.minimum(D, f)
        a = (1 - step(D, .90, 1.0)) * (np.abs(d) < deep) * step(nz, -.35, -.05) * s.m * k * (1 if on is None else on); a = a.astype(np.float32); core = (1 - step(D + .5 * s.noise(22, 103 + seed), .35, .80)) * np.where(thin < 5, 1 - .65 * step(thin, .1, .6), 1); col = np.array(dry) + (np.array(c) - np.array(dry)) * core[..., None]; col = col * np.clip(1 + .35 * s.fine, .7, 1.25)[..., None]; s.over(a * .94, col, None, 0); s.O[..., 1] += ((.72 - .47 * core * wet) - s.O[..., 1]) * a
        fl = step(s.noise(60, 104 + seed, 2) - .26 - .20 * np.clip(np.hypot(u / rx, v / ry) - 1, 0, 3), 0, .05) * (np.hypot(u / rx, v / ry) < 2.6) * (np.abs(d) < deep) * step(nz, 0, .2) * s.m * (1 if on is None else on); s.over(fl * .8, np.array(dry) * 1.4, .6, 0); return s
    def soaked(s, a, seed=0, k=1., wet=.8):
        """A whole piece that has lain in it: hands up to the wrist, a mouth, a cut edge. a: a mask; its edge breaks hard."""
        n = s.noise(12, 110 + seed) * .5 + s.noise(40, 111 + seed) * .3; h = step(a + n * .9, .52, .62) * step(a, .02, .1) * k; core = step(a + .6 * n, .75, 1.05); col = DRY + (BLOOD - DRY) * core[..., None]; s.over(h * .93, col * np.clip(1 + .5 * s.fine, .6, 1.4)[..., None], None, 0); s.O[..., 1] += ((.70 - .42 * core * wet) - s.O[..., 1]) * h; return s
    def raw(s, a, c='#5a1512', sinew='#a08a78', k=.35, rough=.34, st=(1, .12, 1), seed=0): """Flesh without its skin: dark red, pale sinews along it, wet."""; n = s.noise(26, 115 + seed, 2, st); s.ground(a, c, .9, .1, rough, 0, .06); return s.over(step(n, .16, .30) * a * k, rgb(sinew), .4, 0)
    # ---- the face
    def socket(s, yaw, x, y, rx, ry=None, c=(.020, .014, .012), pitch=0, soft=.22, deep=9, eye=None, k=1., turn=0):
        """A hole for an eye, or a mouth: nearly black, a hard edge, dark skin round it. eye: a small light in it, (colour, radius in cm)."""
        ry = ry or rx; M = view(yaw, pitch).astype(np.float32); q = (s.X - s.spotted(yaw, x, y, pitch)) @ M.T; t = math.radians(turn); u, v = q[..., 0] * math.cos(t) + q[..., 1] * math.sin(t), q[..., 1] * math.cos(t) - q[..., 0] * math.sin(t); D = np.hypot(u / rx, v / ry) * (1 + .22 * s.noise(22, 120)); on = (np.abs(q[..., 2]) < deep) * s.m; s.B = s.B * (1 - .45 * k * ((1 - step(D, 1.0, 1.55)) * on)[..., None]); s.over((1 - step(D, 1 - soft, 1 + soft * .4)) * on * k, c, .8, 0)
        if eye: e = (1 - step(np.hypot(u, v) / eye[1], .6, 1.1)) * on; s.over(e, rgb(eye[0]), .25, 0); len(eye) > 2 and s.glow(e, np.array(rgb(eye[0])) * eye[2])
        return s
    def teeth(s, yaw, x, y, w, h, n, c='#a8987a', pitch=0, deep=9, turn=0, gap='#140907'):
        """A row of bared teeth, w wide, h high, n of them, with dark between."""
        M = view(yaw, pitch).astype(np.float32); q = (s.X - s.spotted(yaw, x, y, pitch)) @ M.T; t = math.radians(turn); u, v = q[..., 0] * math.cos(t) + q[..., 1] * math.sin(t), q[..., 1] * math.cos(t) - q[..., 0] * math.sin(t); on = (np.abs(q[..., 2]) < deep) * s.m * (1 - step(np.abs(u), w / 2 - .2, w / 2 + .2)); s.over((1 - step(np.abs(v), h / 2, h / 2 + .5)) * on, rgb(gap), .5, 0); i = (u / w + .5) * n; z = np.abs(i - np.floor(i) - .5); s.over((1 - step(z, .30, .42)) * (1 - step(np.abs(np.abs(v) - h * .25), h * .17, h * .23)) * on, np.array(rgb(c)) * (.75 + .25 * np.cos(u * 3))[..., None], .45, 0); return s
    # ---- back into the file
    def finish(s):
        r = s.O[..., 1]; s.O[..., 1] = np.where(r > .78, .78 + (r - .78) * .55, r)      # nothing in the game is chalk: the roughest cloth ends at .88
        fill = lambda a: np.where(s.m[..., None], a, a[tuple(s.out())]); T = {}; size = {i['name']: s.pic(i['name']).size for i in s.G.g['images']}; im = lambda a, z: Image.fromarray((np.clip(fill(a), 0, 1) * 255 + .5).astype(np.uint8)).resize(z, Image.LANCZOS); T['base'] = (im(s.B, size['base']), 88); T['orm'] = (im(s.O, size['orm']), 86)
        if s.bump_: T['normal'] = (im(s.H, size['normal']), 86)
        if s.E.max() > .05 or 'emissive' in size: T['emissive'] = (im(s.E, size.get('emissive', (S // 2, S // 2))), 84)
        s.put(T); print(f'{s.n}: {os.path.getsize(s.G.path) // 1024} KB', flush=True)


def sheet(s, out, yaws, box=None, px=None, grid=None):
    X = s.V[np.unique(s.F)] * 100 / s.k; r = np.abs(X[:, [0, 2]]).max() + 3; b = box or (-r, r, min(X[:, 1].min(), 0) - 2, X[:, 1].max() + 3); p = px or 620 / (b[3] - b[2]); I = [s.ruler(np.clip(s.B, 0, 1), y, b, p, 0, grid or (10 if p < 14 else 5)) for y in yaws]; im = Image.new('RGB', (sum(i.width + 4 for i in I), max(i.height for i in I))); x = 0
    for i in I: im.paste(i, (x, 0)); x += i.width + 4
    out and im.save(out, quality=90); return im


if __name__ == '__main__':
    import foebook, foebook_orchard, foebook_barrow, foebook_fields; a = sys.argv[1:]
    if a and a[0] in ('map', 'try'):
        s = Foe(a[1]); a[0] == 'try' and foebook.BOOK[a[1]](s); box = [float(q) for q in a[4].split(',')] if len(a) > 4 else None; sheet(s, a[2], [float(q) for q in a[3].split(',')], box, float(a[5]) if len(a) > 5 else None)
    elif a:
        for n in a: s = Foe(n); foebook.BOOK[n](s); s.finish()
        run = lambda *c: subprocess.run([sys.executable, os.path.join(ROOT, 'tools/forge', c[0]), *c[1:]], check=True); run('relief.py', '--add', *a); far = [n for n in a if next(x['extras'] for x in Glb(os.path.join(OUT, n + '.glb')).g['nodes'] if 'extras' in x).get('ownfar')]
        if far: run('resheet.py', '--again', *far); run('relief.py', '--add', *far)
    else: sys.exit(__doc__)
