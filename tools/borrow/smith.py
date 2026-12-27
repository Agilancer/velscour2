"""Homunculus the Proud out of the sister game, whole: his own body, his own skeleton with every finger, his own paint, set into this game's format.

    . tools/meshy/env.sh; $PY tools/borrow/smith.py <the sister game's folder> [--out DIR]        writes assets/models/npc_upgrade.glb; then relief.py --add npc_upgrade

The folder is only read. What is done to him: his bones lose their turns (a bone here is a place, never an angle: tools/borrow/smithclips.mjs turns his work the same way), three levels, a sheet of occlusion, roughness and metal of our own,
and the paint is put right where it was wrong: the lamp somebody painted on the crown of his head is taken off (it was lilac, and from our camera the crown is most of what one sees of him), his skin is one brown from crown to knuckle, and the scarf is pink enough to be pink by candlelight."""
import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]
from tools.forge import forge as FG
import intake as I
from bring import raster, spread
NAMES = dict(Hips='hips', Spine='spine', Spine1='waist', Spine2='chest', Neck='neck', Head='head', **{a + b: c + a[0] for a in ('Left', 'Right') for b, c in dict(UpLeg='thigh', Leg='shin', Foot='foot', ToeBase='toe', Shoulder='clav', Arm='arm', ForeArm='fore', Hand='hand').items()}, LeftToe_End='tiptoeL')
def name(n):
    n = n.replace('mixamorig:', '')
    if n in NAMES: return NAMES[n]
    s = 'L' if n.startswith('Left') else 'R'; return n.split('Hand')[1].lower() + s                       # index1L, thumb3R
LUM = np.array([.30, .59, .11]); step = lambda a, lo, hi: (lambda t: t * t * (3 - 2 * t))(np.clip((a - lo) / (hi - lo), 0, 1)); SKIN = np.array([.435, .262, .178]); PINK = np.array([.82, .34, .46])


def tiles(B, V, UV, F, S):
    """The old bake had single triangles that saw the wrong thing: grey ones in the scarf, dark ones on the back. Whoever looks like none of its neighbours takes their colour and keeps its own grain."""
    A, m = raster(UV, F, np.repeat(np.arange(len(V))[:, None], 1, 1).astype(float), S); from PIL import ImageDraw; im = Image.new('I', (S, S), 0); g = ImageDraw.Draw(im)
    for i, t in enumerate(UV[F] * S - .5): g.polygon([tuple(p) for p in t], fill=i + 1)
    f = np.array(im) - 1; ok = f >= 0; n = np.bincount(f[ok], minlength=len(F)); C = np.stack([np.bincount(f[ok], B[..., k][ok], len(F)) for k in range(3)], 1) / np.maximum(n, 1)[:, None]; T = V[F]; area = np.linalg.norm(np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]), axis=1); fn = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]) / (area[:, None] + 1e-12)
    _, w = np.unique(np.round(V * 4000).astype(int), axis=0, return_inverse=True); w = w.reshape(-1)[F]; at = {}; [at.setdefault(v, []).append(i) for i, t in enumerate(w) for v in t]; new = C.copy(); turned = 0
    for _ in range(2):
        C0 = new.copy()
        for i in range(len(F)):
            q = [j for j in {j for v in w[i] for j in at[v]} if j != i and n[j] > 2 and fn[j] @ fn[i] > .2]
            if len(q) < 4: continue
            c = C0[q]; med = np.median(c, 0); far = np.abs(np.log((C0[i] + .04) / (med + .04))).max(); like = (np.abs(np.log((c + .04) / (C0[i] + .04))).max(1) < .16).mean()
            if n[i] <= 2 or (far > .34 and like < .13): new[i] = med; turned += 1
    k = (new + .01) / (C + .01); out = B.copy(); out[ok] = np.clip(B[ok] * k[f[ok]], 0, 1); print('  triangles put right', int((np.abs(np.log(k)).max(1) > .05).sum()), 'of', len(F)); return out


def paint(d, V, N, UV, F, W, bn):
    """The sheets, 1024 for the paint and 512 for the rest. Everything is found by place on the body first and by colour second."""
    S = 1024; pic = lambda q, s: np.asarray(Image.open(os.path.join(d, f'smith_{q}.webp')).convert('RGB').resize((s, s), Image.LANCZOS)).astype(np.float32) / 255; B, Nm, M = pic('c', S), pic('n', S), pic('m', S); B = tiles(B, V, UV, F, S); of = lambda *b: W[:, [bn.index(x) for x in b]].sum(1); hands = [b for b in bn if b[:-1] == 'hand' or b[-2:-1].isdigit()]
    q, m = raster(UV, F, np.column_stack([V, N, of('head', 'neck'), of(*hands), of('foreL', 'foreR', 'armL', 'armR'), of('chest', 'clavL', 'clavR', 'neck'), I.ambient(V, N, F, 1.)]).astype(float), S); P, Nl, head, hand, arm, bust, ao = q[..., :3], q[..., 3:6], q[..., 6], q[..., 7], q[..., 8], q[..., 9], q[..., 10]
    B = spread(B, m); full = lambda a: spread(a.astype(np.float32), m); L = B @ LUM; mx, mn = B.max(-1), B.min(-1); sat = (mx - mn) / (mx + 1e-4); r, g, b = np.moveaxis(B, -1, 0); warm = r / (g + .02); rose = (b > g * .88) & (r > g * 1.24) & (mx > .20)
    # the scarf: rose by colour, and nowhere but round his neck and on his chest
    scarf = rose & (P[..., 1] > 1.20) & (P[..., 1] < 1.56) & (np.abs(P[..., 0]) < .30) & m; scarf = nd.binary_closing(nd.binary_opening(scarf, iterations=1), iterations=3) & m; sc = nd.gaussian_filter(full(scarf), 1.2)[..., None]
    # his skin: on the head all that is not beard, brow, eye or scarf; on the arms what is as red as skin and as light
    y, z, x = P[..., 1], P[..., 2], P[..., 0]; crown = head > .5; bald = crown & (y > 1.63) & (L > .20) & ~scarf; flesh = (((warm > 1.34) & (r > .27) & (crown & (y > 1.44) | (bust > .5) & (np.abs(x) > .10))) | ((hand + arm > .5) & (np.abs(x) > .33) & (np.abs(x) < .56) & (warm > 1.36) & (r > .19))) & ~rose & m; flesh = nd.binary_opening(flesh, iterations=1) | ((bald | (crown & (z < -.055) & (y > 1.49) & ~scarf)) & m)
    flesh = full(nd.binary_closing(flesh, iterations=2) & m) > .5; fl = nd.gaussian_filter(flesh.astype(np.float32), 1.1); low = lambda a, s: nd.gaussian_filter(np.where(flesh, a, 0), s) / (nd.gaussian_filter(flesh.astype(np.float32), s) + 1e-3)
    det = np.clip(L / (low(L, 9.) + .02), .55, 1.45); lie = np.clip(low(L, 9.) / .33, .62, 1.12); glare = step(low(L, 5.), .36, .50) * step(.42 - low(sat, 5.), 0., .14); lie = lie * (1 - glare) + glare * 1.02           # what is painted light and has no colour is the lamp, not him
    hue = np.where((flesh & (glare < .2))[..., None], B / (L[..., None] + .03), 0); hs = nd.gaussian_filter(hue, (14, 14, 0)) / (nd.gaussian_filter((flesh & (glare < .2)).astype(np.float32), 14)[..., None] + 1e-3); own = SKIN / (SKIN @ LUM); tone = own * .72 + np.where(hs.sum(-1, keepdims=True) > 1.5, hs, own) * .28
    skin = tone * (SKIN @ LUM) * (det * lie)[..., None]; out = B * (1 - fl[..., None]) + skin * fl[..., None]
    # pink, and the folds kept: dark ones go to wine, light ones to rose
    l = np.clip(L / .52, 0, 1.5)[..., None]; dye = np.where(l < 1, np.array([.36, .07, .15]) * (1 - l) + PINK * l, PINK + (l - 1) * (np.array([1., .66, .74]) - PINK) * 1.6); out = out * (1 - sc) + np.clip(dye, 0, 1) * sc
    # linen that has stood at a hearth: not paper; leather a little redder and lighter, or the night eats it
    lin = (sat < .22) & (L > .42) & (fl < .3) & ~scarf & m; w = nd.gaussian_filter(lin.astype(np.float32), 1.)[..., None]; out = out * (1 - w) + w * out * np.array([.90, .85, .76]); hide = 1 - np.maximum(np.maximum(fl, sc[..., 0]), w[..., 0]); hide = (hide * step(.42 - L, 0, .1))[..., None]; out = out * (1 - hide) + hide * np.clip(out * np.array([1.10, 1.0, .92]) + .004, 0, 1)
    soot = (step(1.02 - y, 0, .9) * .20)[..., None] * (1 - sc) * hide; out = out * (1 - soot * .6); O = np.dstack([np.clip(.35 + .65 * ao, 0, 1) * (.55 + .45 * M[..., 0]), M[..., 1], M[..., 2]])
    ro = O[..., 1]; ro = ro * (1 - fl) + fl * np.clip(.56 + (ro - .5) * .3 - bald * .05, .44, .72); ro = ro * (1 - sc[..., 0]) + .84 * sc[..., 0]; ro = np.where(lin, .86, ro); O[..., 1] = np.clip(ro, .34, .95); O[..., 2] *= (1 - fl) * (1 - sc[..., 0]); out = spread(np.clip(out, 0, 1), m); O = spread(O, m); I8 = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8))
    print('  skin', round(float(fl.mean()), 3), 'scarf', round(float(sc.mean()), 3), 'glare', round(float((glare * fl).mean()), 3)); return dict(base=(I8(out), 84), orm=(I8(O).resize((512, 512), Image.BOX), 80), normal=(I8(Nm), 86))


def main(bm, out=None):
    if out: FG.OUT = out
    d = os.path.join(bm, 'assets', 'game', 'folk'); G = I.Glb(os.path.join(d, 'smith.glb')); T = G.world(); s = G.g['skins'][0]; bn = [name(G.g['nodes'][j]['name']) for j in s['joints']]; at = {b: T[j][:3, 3] for b, j in zip(bn, s['joints'])}; par = {}
    for i, n in enumerate(G.g['nodes']):
        for c in n.get('children', []):
            if i in s['joints'] and c in s['joints']: par[bn[s['joints'].index(c)]] = bn[s['joints'].index(i)]
    A = G.g['meshes'][0]['primitives'][0]; V, N, UV = (G.acc(A['attributes'][k]).astype(float) for k in ('POSITION', 'NORMAL', 'TEXCOORD_0')); J, w = G.acc(A['attributes']['JOINTS_0']).astype(int), G.acc(A['attributes']['WEIGHTS_0']).astype(float); F = G.acc(A['indices']).reshape(-1, 3).astype(int); W = np.zeros((len(V), len(bn))); np.add.at(W, (np.arange(len(V))[:, None], J), w); W /= W.sum(1, keepdims=True)
    tex = paint(d, V, N, UV, F, W, bn); F, L = I.lods(V, F, (.46, .18)); reg = {b: I.REG(b) if I.REG(b) != 'torso' or b[:-1] == 'toe' else 'arm' + b[-1] if b[-2:-1].isdigit() else 'torso' for b in bn} | {b: 'leg' + b[-1] for b in bn if b.startswith(('toe', 'tiptoe'))}
    pts = {'head': ('head', at['head'] + (0, .10, 0)), 'chest': ('chest', at['chest'] + (0, .05, .12)), 'back': ('chest', at['chest'] + (0, .06, -.14)), **{'hand' + q: ('hand' + q, at['hand' + q] * .3 + at['middle1' + q] * .7) for q in 'LR'}}
    order = sorted(bn, key=lambda b: (lambda f, b: f(f, b))(lambda f, b: 0 if par.get(b) is None else 1 + f(f, par[b]), b)); W = W[:, [bn.index(b) for b in order]]
    M = FG.Model('npc_upgrade', FG.bones({b: (par.get(b), tuple(at[b]), tuple(at[b]), .1, reg[b]) for b in order}), 1024, height=1.74); M.extras.update(lods=L, neck=1.452, cloth=0., cls=None); M.ao = I.ambient(V, N, F, 1.)
    for k, (b, p) in pts.items(): M.point(k, b, p)
    R = np.full((len(V), 2), -1); R[:, 1] = 0; M._export(V, N, M._tangents(V, N, UV, F[:L[0][1] // 3]), UV, F, W, R, tex, False)


if __name__ == '__main__':
    a = sys.argv[1:]; o = None
    if '--out' in a: i = a.index('--out'); o = os.path.abspath(a[i + 1]); del a[i:i + 2]
    main(a[0], o)
