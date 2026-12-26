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
        R = T_.I.Glb(os.path.join(os.environ.get('MESHY_RAW', 'meshy_raw'), n, 'model.glb')); mt = R.g['materials'][0]; pb = mt['pbrMetallicRoughness']; pic = lambda t: np.asarray(R.image(t).convert('RGB').resize((S, S), Image.LANCZOS), np.float32) / 255; s.C, O, s.H0 = pic(pb['baseColorTexture']), pic(pb['metallicRoughnessTexture']), pic(mt['normalTexture']); s.R, s.M = O[..., 1].copy(), O[..., 2].copy(); s.C0 = s.C.copy(); s.L0 = s.C @ LUM; h = s.C; r, g, b = (h[..., i] for i in range(3)); s.hue = (np.degrees(np.arctan2(1.7320508 * (g - b), 2 * r - g - b)) + 180) % 360 - 180; s.sat = (h.max(-1) - h.min(-1)) / (h.max(-1) + .02)
    def wide(s, a, r): w = nd.gaussian_filter(s.m.astype(np.float32), r) + 1e-6; return nd.gaussian_filter(a * s.m, r) / w
    def done(s, size=512, q=84, shift=None):
        C, _, H, _ = super().done(); j = nd.distance_transform_edt(~s.m, return_distances=False, return_indices=True); H = H * 2 - 1; G = s.H0 * 2 - 1; N = np.dstack([G[..., 0] + H[..., 0], G[..., 1] + H[..., 1], G[..., 2]]); N /= np.linalg.norm(N, axis=-1, keepdims=True) + 1e-9; C = C[tuple(j)]; ao = Image.open(io.BytesIO(s.raw('orm'))).convert('RGB').resize((s.S, s.S)); O = np.dstack([np.asarray(ao, np.float32)[..., 0] / 255, np.clip(s.R, 0, 1)[tuple(j)], np.clip(s.M, 0, 1)[tuple(j)]]); im = lambda a, z: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).resize((z, z), Image.LANCZOS)
        for k, p, qq in (('base', im(C, size), q), ('normal', im(N * .5 + .5, 512), 82), ('orm', im(O, 256), 80)): f = io.BytesIO(); p.save(f, 'WEBP', quality=qq, method=5); s.new[next(i for i in s.G.g['images'] if i.get('name') == k)['bufferView']] = f.getvalue()
        a = s.G.g['accessors']
        if 'relief' not in s.ex: t = s.G.view(s.a['TANGENT'], True).copy(); t[:, 3] = -t[:, 3]; s.lay(s.a['TANGENT'], t); s.ex['relief'] = 1      # its hollows were hills
        if shift is not None: V = (s.V + np.array(shift)).astype(np.float32); s.lay(s.a['POSITION'], V); s.ex['was'] = [float(x) for x in shift]
        Body.write(s); print(s.name, os.path.getsize(s.G.path) // 1024, 'KB')
    def raw(s, k): v = s.G.g['bufferViews'][next(i for i in s.G.g['images'] if i.get('name') == k)['bufferView']]; o = v.get('byteOffset', 0); return bytes(s.G.b[o:o + v['byteLength']])
    lay = Body.lay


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
    t = np.clip((L - .28) / .42, 0, 1); q.over(steel, ramp(t + .16 * n + .08 * f, (0, (.024, .024, .027)), (.4, (.085, .086, .093)), (.75, (.165, .166, .172)), (1, (.31, .31, .30))), .60, .50); q.R += steel * (.14 * n + .10 * f)
    c = ramp(t + .12 * n, (0, (.055, .038, .020)), (.4, (.235, .160, .070)), (.75, (.450, .315, .140)), (1, (.640, .490, .260))); q.over(brass, c, .46, .88); q.H += .9 * brass * step(y, 13, 14); pit = brass * step(big + .4 * n, .08, .3) * (1 - t); q.over(pit * .6, (.055, .075, .050), .8, .2)
    q.over(lock, q.C * .50 * np.array((1.0, .98, .95)), .50, .85); q.over(wood, q.C * .55 * np.array((.95, .92, .92)), .62, 0); rub = wood * step(y, -3, 1) * (1 - step(y, 7, 10)); q.over(rub * step(f + n, 0, .3) * .35, (.055, .032, .022), .5, 0)
    so = step(y + 1.6 * n + .6 * f, 35.5, 41.5); q.over((bar + wood) * so * .82, (.014, .013, .013), .92, .1); pan = (1 - step(np.hypot(y - 13.5, z * .8), 1.5, 4.6)) * step(n + .4 * f, -.25, .1); q.over(pan * .55, (.018, .016, .015), .9, .1); q.done(768, 78)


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


BOOK = dict(w_frost_skull=frost_skull, w_pit_axe=pit_axe, w_powder_pistol=powder_pistol)
if __name__ == '__main__':
    for n in sys.argv[1:] or BOOK: BOOK[n](Thing(n))
