"""Paints what was made in Blender (tools/blend/atelier.py) and writes the model of the game: a thing, or a body with our skeleton.

    python tools/blend/bake.py <folder with .npz> [name ...] [--out DIR] [--jobs 4]          SISTERS = where the sister repos are (cloth, bark and stone come from there)

Every part lies on one sheet; its stuff is laid on from three sides, or along the part where it knows its own length; a finer surface under it becomes light and shade (normal map); then the same coat as
every borrowed monster has (tools/borrow/monsters.py): lightness of our own, relief, land, blood. A body's weights: a part hangs on its bone, or, where it says nothing, on the bones it lies by."""
import os, sys, math, ast
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]
from PIL import Image
import intake as I, monsters
from monsters import FG, coat, raster, spread, look_up, EXT
from tools.forge.sdf import noise_points
from finish import levels
from vale import STUFF, TEX
import wildbook, valebook                                                 # they bring their own stuffs into STUFF
P2 = EXT + '/bm/assets/game/tex/p2/p2_'; OWN = os.path.join(ROOT, 'tools', 'blend', 'tex') + '/'; one = (1, 1, 1)
# a stuff: picture (or a colour), metres to a tile, tint, roughness, metal
STUFF.update(
    straw=(OWN + 'straw_c.webp', 1.7, (1.16, 1.06, .90), .93, 0), thatch=(OWN + 'straw_c.webp', 2.6, (1.0, .93, .82), .95, 0), stalk=((.60, .47, .235), 1, one, .9, 0), ear=((.66, .485, .215), 1, one, .9, 0), band=((.40, .30, .145), 1, one, .95, 0), husk=((.74, .66, .47), 1, one, .95, 0), wheat=((.80, .60, .36), 1, one, .92, 0),
    beam=(P2 + 'adzed_beam_c.webp', 1.1, (.86, .80, .74), .88, 0), grey=(P2 + 'adzed_beam_c.webp', 1.1, (.80, .84, .88), .92, 0), planks=(P2 + 'tar_boards_c.webp', 1.4, (1.0, .88, .76), .9, 0), oak=(P2 + 'oak_planks_c.webp', 1.2, (.9, .84, .78), .88, 0),
    rope=(P2 + 'hessian_c.webp', .16, (1.05, .92, .70), .95, 0), twine=((.12, .085, .06), 1, one, .95, 0), sack=(P2 + 'hessian_c.webp', .62, (1.12, .98, .78), .95, 0), burlap=(P2 + 'hessian_c.webp', .55, (.80, .66, .50), .95, 0), dark=(P2 + 'wool_blanket_c.webp', .8, (.62, .56, .54), .95, 0), brown=(P2 + 'wool_blanket_c.webp', 1.1, (1.0, .80, .60), .95, 0), blue=(P2 + 'hessian_c.webp', .5, (.36, .43, .52), .95, 0), brocade=(P2 + 'thorn_brocade_c.webp', .5, (.92, .80, .76), .85, 0), white=(P2 + 'hessian_c.webp', .34, (1.40, 1.36, 1.24), .92, 0), black=((.035, .032, .036), 1, one, .8, 0),
    feather=(OWN + 'feather_c.webp', .30, (.9, .95, 1.1), .55, 0), quill=((.05, .052, .062), 1, one, .5, 0), rust=(P2 + 'heavy_rust_c.webp', .8, (1.25, 1.0, .82), .72, .45), blade=((.42, .42, .43), 1, one, .42, .85), clod=(TEX + 'dirt_2_c.webp', 1.2, (.42, .36, .32), .96, 0), pitch=(P2 + 'wool_blanket_c.webp', .8, (.20, .20, .235), .9, 0), poppy=((.55, .035, .025), 1, one, .7, 0), rook=((.045, .046, .058), 1, one, .45, 0), eggs=((.34, .42, .40), 1, one, .5, 0), beak=((.62, .40, .16), 1, one, .5, 0), corneye=((.62, .50, .20), 1, one, .25, 0), turnip=((.60, .47, .40), 1, one, .6, 0), pulp=((1., .50, .13), 1, one, .6, 0), ember=((1., .34, .06), 1, one, .6, 0), flesh=(OWN + 'skin_c.webp', .85, one, .62, 0), hide=(OWN + 'leather_c.webp', .55, (1.25, 1.2, 1.15), .72, 0), boots=(OWN + 'leather_c.webp', .5, (.62, .60, .58), .66, 0), veil=(OWN + 'veil_c.webp', .8, one, .9, 0), gut=((.42, .06, .05), 1, one, .35, 0))
CLOTH = {'sack': 1., 'burlap': 1., 'dark': 1.1, 'brown': 1.1, 'blue': 1., 'brocade': .9, 'white': .8, 'pitch': 1.1, 'veil': .55, 'hide': .7, 'madder': 1., 'dun': 1., 'weeds': 1.1}      # what hangs in folds, and how much
STUFF.update(pit=((.030, .024, .022), 1, one, 1., 0), tooth=((.52, .44, .28), 1, one, .45, 0), nail=((.30, .24, .17), 1, one, .5, 0), pallor=(OWN + 'skin_c.webp', .85, (.72, .82, .84), .66, 0), madder=(P2 + 'wool_blanket_c.webp', .9, (.92, .46, .38), .95, 0), dun=(P2 + 'wool_blanket_c.webp', 1., (.98, .86, .70), .95, 0), weeds=(P2 + 'wool_blanket_c.webp', .8, (.40, .37, .37), .93, 0))
STUFF.update(crow=((.040, .044, .060), 1, one, .48, 0), vane=(OWN + 'vane_c.webp', .30, one, .50, 0), horn=((.30, .27, .235), 1, one, .42, 0), crowseye=((.42, .36, .16), 1, one, .16, 0), raw=((.43, .285, .275), 1, one, .55, 0), gape=((.62, .50, .24), 1, one, .5, 0), throat=((.40, .045, .040), 1, one, .30, 0), fire1=((1., .80, .34), 1, one, .6, 0), fire2=((1., .40, .07), 1, one, .6, 0), fire3=((.42, .07, .02), 1, one, .8, 0))
# the Altar Beneath the Meat: what lives is liver violet, grey rose and tallow; the stone is cold; red is only what has just been spilt
STUFF.update(flank=(OWN + 'flank_c.webp', 2.8, one, .52, 0), gum=(OWN + 'gum_c.webp', 1.8, one, .42, 0), rugae=(OWN + 'rugae_c.webp', .8, one, .40, 0), liver=(OWN + 'flank_c.webp', 1.8, (.66, .62, .78), .36, 0), tallow=((.545, .468, .335), 1, one, .58, 0), taper=((.640, .560, .400), 1, one, .55, 0), vein=((.150, .098, .165), 1, one, .38, 0), chapel=(P2 + 'bone_plaster_c.webp', 1.5, (.50, .600, .565), .90, 0), flagstone=(P2 + 'bone_plaster_c.webp', 1.9, (.42, .515, .480), .90, 0), molar=((.470, .418, .318), 1, one, .40, 0), cartilage=((.420, .386, .340), 1, one, .46, 0), oldbone=((.400, .345, .245), 1, one, .72, 0), bile=((.330, .335, .075), 1, one, .16, 0), eyewhite=((.470, .490, .480), 1, one, .14, 0), iris=((.10, .42, .95), 1, one, .12, 0), pupil=((.012, .014, .022), 1, one, .10, 0), gilt=((.420, .310, .130), 1, one, .46, .80), pew=(P2 + 'black_panelling_c.webp', 1.2, (1.05, .92, .84), .70, 0), tanned=(OWN + 'skin_c.webp', .85, (.74, .66, .58), .72, 0), cope=(P2 + 'thorn_brocade_c.webp', .6, (.62, .66, .72), .86, 0), shed=((.300, .022, .018), 1, one, .24, 0), maw=((.052, .022, .030), 1, one, .60, 0))
# its pilgrims and its clergy (altarfolk.py): undyed wool, a blue-green and a rust that have faded, church linen
STUFF.update(wool=(P2 + 'wool_blanket_c.webp', 1., (1.95, 1.84, 1.56), .95, 0), lip=(OWN + 'gum_c.webp', .9, (.98, .98, .74), .42, 0), palate=(OWN + 'gum_c.webp', 1.1, (.78, .52, .50), .34, 0), verdigris=(P2 + 'wool_blanket_c.webp', .9, (.92, 1.22, 1.14), .95, 0), sable=(P2 + 'wool_blanket_c.webp', .9, (.42, .49, .58), .95, 0), ochre=(OWN + 'skin_c.webp', .85, (.74, .80, .72), .70, 0), pallid=(OWN + 'skin_c.webp', .85, (1.22, 1.32, 1.18), .66, 0), fontstone=(P2 + 'bone_plaster_c.webp', 1.5, (.66, .74, .66), .86, 0), russet=(P2 + 'wool_blanket_c.webp', .9, (.98, .56, .36), .95, 0), linen=(P2 + 'hessian_c.webp', .30, (1.42, 1.36, 1.18), .93, 0)); CLOTH.update(wool=1.1, verdigris=1.1, sable=1.1, russet=1.1, linen=.8)
STUFF.update(ashlar=(P2 + 'bone_plaster_c.webp', 1.5, (.385, .470, .440), .90, 0), capstone=(P2 + 'bone_plaster_c.webp', 1.9, (.350, .435, .405), .90, 0), bluevein=((.215, .160, .235), 1, one, .40, 0), pale=(OWN + 'skin_c.webp', .85, (.92, .86, .76), .72, 0), sinew=((.360, .300, .265), 1, one, .48, 0), waxwork=((.560, .470, .325), 1, one, .50, 0), jarclay=(P2 + 'bone_plaster_c.webp', 1.1, (.52, .475, .400), .85, 0), lead=((.170, .180, .190), 1, one, .55, .60), phial=((.150, .185, .130), 1, one, .16, 0))
# its lord (altarlord.py)
STUFF.update(coldfire=((.34, .62, 1.), 1, one, .20, 0), heartmeat=(OWN + 'gum_c.webp', 1.1, (.92, .42, .42), .30, 0))
_pic = {}
def worn(p, nn, s, k):
    """What years do to cloth that somebody was buried in: long folds that fall, small creases across them, a colour the sun has taken out of what stands up and dirt in what lies down."""
    n = lambda f, st, sd, kind=0, o=3: noise_points(np.ascontiguousarray(p * np.array(st, float)), kind, float(f), float(sd), o); side = (1 - np.abs(nn[:, 1:2] / (np.linalg.norm(nn, axis=1, keepdims=True) + 1e-9)))[:, 0]
    a = n(6.5, (1, .20, 1), 3) * 1.5 * (.4 + .6 * side); b = n(13, (1, .55, 1), 5) * 1.1; e = np.abs(n(9, (1, .75, 1), 8)) * 2.; f = np.clip(e, 0, .5) * 2 - .75; h = np.clip(a * .75 + b * .55 + f * .42, -1.2, 1.2) * k; big = n(2.6, (1, 1, 1), 11) * 1.6
    m = np.exp(h * .50 + np.clip(big, -.8, .8) * .26); pale = np.clip(h * .55 + big * .5 - .12, 0, .55); return m, pale
def pic(p):
    if p not in _pic: _pic[p] = np.asarray(Image.open(p).convert('RGB').resize((768, 768), Image.LANCZOS)).astype(np.float32) / 255
    return _pic[p]


def corners(V, F, hard=.42):
    """Where a surface breaks by more than 65 degrees its points are doubled, so that an edge is an edge. Which old point, the way it looks, triangles."""
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); a = np.linalg.norm(n, axis=1, keepdims=True); u = n / (a + 1e-12); at = F.reshape(-1); who = np.repeat(np.arange(len(F)), 3); o = np.argsort(at, kind='stable'); out = np.zeros(len(at), int); pl, nn = [], []; e = np.flatnonzero(np.diff(at[o])) + 1
    for g in np.split(o, e):
        w = who[g]; m = (u[w] @ u[w].T > hard).astype(float) @ n[w]; m /= np.linalg.norm(m, axis=1, keepdims=True) + 1e-12; L = []
        for i, c in enumerate(g):
            for k in L:
                if nn[k] @ m[i] > .97: out[c] = k; break
            else: out[c] = len(pl); L.append(len(pl)); pl.append(at[c]); nn.append(m[i])
    return np.array(pl), np.array(nn), out.reshape(-1, 3)


def sheets(d, S, room=1.):
    """All parts on one sheet: points, normals, picture, triangles, which part, and the three pictures (colour, roughness and metal, light)."""
    import xatlas; from scipy.spatial import cKDTree
    n = int(d['n']); st = [str(s) for s in d['stuff']]; names = list(dict.fromkeys(st)); VV, NN, FF, ps, uv, o = [], [], [], [], [], 0
    like = {i: int(d[f'L{i}']) for i in range(n) if f'L{i}' in d}; src = {}
    for i in range(n):
        if i in like: continue
        V, F = d[f'V{i}'].astype(float), d[f'F{i}'].astype(int); a = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1); F = F[a > 1e-10]
        if not len(F): continue
        k, N, F = corners(V, F, .15 if f'X{i}' in d else .42); U = d[f'U{i}'] if f'U{i}' in d else None; VV.append(V[k]); NN.append(N); FF.append(F + o); ps.append(np.full(len(k), i)); src[i] = k; uv.append(np.column_stack([U[k], np.ones(len(k))]) if U is not None else np.zeros((len(k), 3))); o += len(k)
    V, N, F, ps, uv, kk = map(np.concatenate, (VV, NN, FF, ps, uv, list(src.values()))); at = xatlas.Atlas(); at.add_mesh(V.astype(np.float32), F.astype(np.uint32), N.astype(np.float32)); po = xatlas.PackOptions(); po.resolution = int(S * room); po.padding = 2; po.bilinear = True; co = xatlas.ChartOptions(); co.max_cost = 6.; co.max_iterations = 2; at.generate(co, po); vm, F, UV = at[0]; w, h = at.width, at.height; UV = UV * [w, h] / max(w, h) * room if w != h else UV * room
    V, N, ps, uv, kk, F, UV = V[vm], N[vm], ps[vm], uv[vm], kk[vm], F.astype(int), UV.astype(float); A, m = raster(UV, F, np.column_stack([V, N, ps, uv]).astype(float), S); i = np.where(m); p, nn, pa, um = A[i][:, :3], A[i][:, 3:6], np.round(A[i][:, 6]).astype(int), A[i][:, 7:]; w3 = np.abs(nn) ** 5; w3 /= w3.sum(1, keepdims=True) + 1e-9; c = np.zeros((len(p), 3), np.float32); ro, me = np.zeros(len(p)), np.zeros(len(p)); sid = np.array([names.index(s) for s in st])[pa]; h3 = np.zeros((len(p), 3), np.float32); h3[:, 2] = 1; shade = np.ones(len(p))
    pg = np.random.default_rng(7).normal(1, .07, (n, 1)) * (1 + np.random.default_rng(8).normal(0, .018, (n, 3)))                     # no two boards, straws or stitches quite the same
    for k, s in enumerate(names):
        f, tile, tint, rough, metal = STUFF[s]; g = sid == k
        if not g.any(): continue
        if isinstance(f, tuple): z = np.array(f) * (1 + .42 * noise_points(np.ascontiguousarray(p[g] * 14), 0, 1., float(k), 3))[:, None]
        else: T = pic(f); x = p[g] / tile; wa = w3[g]; z = sum(look_up(T, a, b) * wa[:, j:j + 1] for j, (a, b) in enumerate(((x[:, 2], -x[:, 1]), (x[:, 0], x[:, 2]), (x[:, 0], -x[:, 1])))); own = um[g][:, 2] > .5; e = look_up(T, um[g][:, 0] / tile, um[g][:, 1] / tile); z = np.where(own[:, None], e, z) * np.array(tint)
        if s in CLOTH: v, pale = worn(p[g], nn[g], s, CLOTH[s]); z = z * v[:, None]; z = z * (1 - pale[:, None]) + (z.mean(1, keepdims=True) * np.array([1.16, 1.04, .86])) * pale[:, None]
        c[g] = z; ro[g] = rough; me[g] = metal
    c = c * pg[pa]
    for q in d['spots']:
        a, b, r, col, k, rough = q[:3], q[3:6], q[6], q[7:10], q[10], q[11]; l = b - a; t = np.clip((p - a) @ l / (l @ l + 1e-9), 0, 1); dist = np.linalg.norm(p - a - t[:, None] * l, axis=1); g = dist < r * 1.6
        if not g.any(): continue
        z = dist[g] / r + .34 * noise_points(np.ascontiguousarray(p[g] / r * 1.3), 0, 1., 3., 3); w = np.clip((1.05 - z) / .30, 0, 1) * k; c[g] = c[g] * (1 - w[:, None]) + col * w[:, None]; ro[g] = ro[g] * (1 - w) + rough * w
    # the finer surface: nearest place on it, seen from the picture's own directions
    Tn = None
    for j in range(n):
        if f'X{j}' not in d: continue
        g = pa == j
        if not g.any(): continue
        if Tn is None:
            e1, e2 = V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]; u1, u2 = UV[F[:, 1]] - UV[F[:, 0]], UV[F[:, 2]] - UV[F[:, 0]]; de = u1[:, 0] * u2[:, 1] - u2[:, 0] * u1[:, 1]; t = (e1 * u2[:, 1:] - e2 * u1[:, 1:]) * np.sign(de)[:, None]; tv = np.zeros_like(V); [np.add.at(tv, F[:, a], t) for a in range(3)]; tv = tv - N * (tv * N).sum(1, keepdims=True); tv /= np.linalg.norm(tv, axis=1, keepdims=True) + 1e-9; sg = np.zeros(len(V)); [np.add.at(sg, F[:, a], np.sign(de)) for a in range(3)]; R, _ = raster(UV, F, np.column_stack([tv, np.sign(sg)]).astype(float), S); Tn = R[i]
        X, Y = d[f'X{j}'], d[f'Y{j}']; dd, q = cKDTree(X).query(p[g], k=3, workers=4); w = 1 / (dd + 1e-4); fn = (Y[q] * w[..., None]).sum(1); fn /= np.linalg.norm(fn, axis=1, keepdims=True) + 1e-9; gn = nn[g] / (np.linalg.norm(nn[g], axis=1, keepdims=True) + 1e-9); T = Tn[g][:, :3]; T = T - gn * (T * gn).sum(1, keepdims=True); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; B = np.cross(gn, T) * np.sign(Tn[g][:, 3:4]); h3[g] = np.column_stack([(fn * T).sum(1), -(fn * B).sum(1), np.clip((fn * gn).sum(1), .15, 1)])
    if like:
        VV, NN, UU, FF, PP = [V], [N], [UV], [F], [ps]; o = len(V); first = ps[F[:, 0]]
        for ii, j in like.items():
            u = np.flatnonzero(ps == j); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); R = d[f'R{ii}']; VV.append(d[f'V{ii}'].astype(float)[kk[u]]); NN.append(N[u] @ R.T); UU.append(UV[u]); FF.append(mp[F[first == j]] + o); PP.append(np.full(len(u), ii)); o += len(u)
        V, N, UV, F, ps = map(np.concatenate, (VV, NN, UU, FF, PP)); N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9)
    h3 /= np.linalg.norm(h3, axis=1, keepdims=True); base, orm, H = np.zeros((S, S, 3), np.float32), np.zeros((S, S, 3), np.float32), np.full((S, S, 3), .5, np.float32); H[..., 2] = 1; orm[...] = (1, .85, 0); base[i] = np.clip(c, 0, 1); orm[i] = np.column_stack([np.ones(len(p)), ro, me]); H[i] = h3 * .5 + .5; return V, N, UV, F, ps, (spread(base, m), spread(orm, m), spread(H, m))


def loose(d, tris):
    """What a stuff made of blades may lose at a distance: whole blades, never halves of them."""
def prop(name, d, r):
    S = r.get('S', 1024); V, N, UV, F, ps, sh = sheets(d, S); lo, hi = V.min(0), V.max(0); h = hi[1] - lo[1]; s = r.get('scale') or max(.7, h / 1.9); q = {'sat': .9, 'hue': (one, 0), 'blood': .12, **r}; n = len(V); T, ao = coat(V, N, UV, F, np.ones((n, 1)), np.zeros(n), ['root'], {'root': np.zeros(3)}, s, sh, q, r.get('out', 512)); F, L = levels(V, F, r.get('keeps', (.45, .18)))
    I.write(name, V, N, UV, F, np.ones((n, 1)), ['root'], {'root': np.zeros(3)}, T, height=round(float(h), 3), parents={'root': None}, ao=ao, lods=L, leafy=r.get('leafy', 0), two=r.get('two', 1), kind=r.get('kind', 'prop'), box=[[round(float(x), 3) for x in lo], [round(float(x), 3) for x in hi]]); return f'{name}: {[l[1] // 3 for l in L]} triangles, {os.path.getsize(os.path.join(FG.OUT, name + ".glb")) // 1024} KB, {np.round(hi - lo, 2)} m'


BONES = {'hips': 'spine', 'spine': 'chest', 'chest': 'neck', 'neck': 'head', 'clav': 'arm', 'arm': 'fore', 'fore': 'hand', 'thigh': 'shin', 'shin': 'foot'}
def by_bones(V, at, bn, s):
    """Weights of a skin that says nothing: how near each bone is, sharply."""
    D = np.full((len(V), len(bn)), 9.)
    for b in list(I.TREE):
        q = b[-1] if b[-1] in 'LR' else ''; k = b[:-1] if q else b; nx = BONES.get(k); a = at[b]; e = at.get(nx + q) if nx else None
        if k == 'head': e = a + [0, .22 * s, 0]
        if k == 'hand': e = at['tip' + q]
        if k == 'foot': e = a + [0, -.05 * s, .14 * s]
        if k == 'chest': e = at['neck']
        D[:, bn.index(b)] = I.seg(V, a, e)[0]
    for b in ('clavL', 'clavR'): D[:, bn.index(b)] *= 1.25
    W = 1 / (D / s + .012) ** 5; W[:, [bn.index(b) for b in bn if b not in I.TREE]] = 0; W[W < W.max(1, keepdims=True) * .06] = 0; return W / W.sum(1, keepdims=True)


def body(name, d, r):
    S = 1024; at = {str(b): p.astype(float) for b, p in zip(d['joints'], d['jp'])}; s = at['neck'][1] / 1.5
    for q in 'LR':
        v = at['hand' + q] - at['fore' + q]; v = v / np.linalg.norm(v); at.setdefault('fing' + q, at['hand' + q] + v * .10 * s); at.setdefault('tip' + q, at['hand' + q] + v * .15 * s)
    more = r.get('more') or {}; at.update({b: np.array(v[1], float) for b, v in more.items()}); kin = {**I.PLANTREE, **{b: v[0] for b, v in more.items()}}                    # bones a man does not have: {bone: (whose child, where, its end)}; altarfolk.py: limbs()
    V, N, UV, F, ps, sh = sheets(d, S); bn = list(I.PLAN) + list(more); W = np.zeros((len(V), len(bn))); bone = [str(b).replace('fing', 'hand') if r.get('fingers', 1) else str(b) for b in d['bone']]; kind = np.zeros(len(V))
    from scipy.spatial import cKDTree
    for i in range(int(d['n'])):
        m = ps == i
        if not m.any(): continue
        if '+' in bone[i]:                                                # 'chest+trap+gut1': only these, by the weights that came along (a column for each) or by how near each is
            c = bone[i].split('+'); j = [bn.index(b) for b in c]
            if f'W{i}' in d: _, k = cKDTree(d[f'V{i}']).query(V[m]); w = d[f'W{i}'][k]
            else: w = 1 / (np.column_stack([I.seg(V[m], at[b], more[b][2] if b in more else at[next((x for x in c if kin.get(x) == b), 'tip' + b[-1] if b[:-1] == 'hand' else b)] + 1e-4)[0] for b in c]) / s + .012) ** 5; w[w < w.max(1, keepdims=True) * .06] = 0
            W[np.ix_(np.where(m)[0], j)] = w / np.maximum(w.sum(1, keepdims=True), 1e-9)
        elif f'W{i}' in d: q = d[f'W{i}']; _, j = cKDTree(d[f'V{i}']).query(V[m]); W[np.ix_(np.where(m)[0], range(q.shape[1]))] = q[j]; names = [str(x) for x in d['wn']] if 'wn' in d else list(I.TREE); assert q.shape[1] == len(names)
        elif bone[i] == '' or bone[i] == '*': W[m] = by_bones(V[m], at, bn, s)
        elif '>' in bone[i]:                                              # 'chest>hips': from one bone to the other, along the way between them
            a, b = bone[i].split('>'); k = I.sst(.15, .85, np.clip((V[m] - at[a]) @ (at[b] - at[a]) / ((at[b] - at[a]) @ (at[b] - at[a])), 0, 1)); W[m, bn.index(a)] = 1 - k; W[m, bn.index(b)] = k
        else: W[m, bn.index(bone[i])] = 1
        kind[m] = 0 if bone[i] in ('', '*') or '+' in bone[i] else .6
    assert (W.sum(1) > 1e-6).all(), 'no bone: ' + str({(str(d['stuff'][i]), bone[i]) for i in ps[W.sum(1) < 1e-6]})
    if r.get('fingers', 1): I.fingers(V, bn, at, W)
    W[np.isnan(W)] = 0
    cl = np.zeros(len(V))
    if r.get('skirt', 1) and more: mine = W[:, len(I.PLAN):].sum(1) < .5; to = np.cumsum(mine) - 1; w = W[mine]; cl[mine], _ = I.skirt(V[mine], bn, at, w, s, to[F[mine[F].all(1)]]); W[mine] = w; cl[~mine] = cl[mine].mean()          # what hangs on bones of its own is no cloth
    elif r.get('skirt', 1): cl, _ = I.skirt(V, bn, at, W, s, F)
    if cl.mean() < .012: keep = [i for i, b in enumerate(bn) if not b.startswith('sk')]; W = W[:, keep]; bn = [bn[i] for i in keep]
    lost = W.sum(1) < 1e-6; W[lost, bn.index('hips')] = 1; W /= W.sum(1, keepdims=True); q = {'sat': .66, 'hue': (one, 0), 'blood': .5, 'land': ('mud', .13), **r}; T, ao = coat(V, N, UV, F, W, kind, bn, at, s, sh, q, S); F, L = I.lods(V, F, (.42, .16)); pts = {'head': ('head', at['head'] + (0, .12 * s, 0)), 'chest': ('chest', at['chest'] + (0, .05 * s, .12 * s)), 'back': ('chest', at['chest'] + (0, .06 * s, -.15 * s)), **{'hand' + q: ('hand' + q, at['hand' + q] * .25 + at['fing' + q] * .75) for q in 'LR'}}
    def part(b): return part(more[b][0]) if b in more else 'arm' + b[-1] if b in I.FINGERS else I.REG(b)
    I.write(name, V, N, UV, F, W, bn, at, T, points=pts, height=round(float(r.get('height') or at['head'][1] + .2 * s), 3), parents=kin, ao=ao, lods=L, regions_of={b: part(b) for b in (*I.FINGERS, *more)}, cloth=round(float(cl.mean()), 3), neck=round(float(at['neck'][1]), 3)); return f'{name}: {[l[1] // 3 for l in L]} triangles, {os.path.getsize(os.path.join(FG.OUT, name + ".glb")) // 1024} KB, cloth {cl.mean():.2f}'


def creature(name, d, r):
    """A body that is not a man's: its bones, whose child each is and where the last ones end are in the file (atelier.Thing: at, kin, rig, tips). A part hangs on one bone, on two ('a>b'), or, with '*', on those it lies by."""
    S = r.get('sheet', 1024); import monsters; monsters.S = S; bn = [str(b) for b in d['joints']]; at = {b: p.astype(float) for b, p in zip(bn, d['jp'])}; kin = {b: str(k) or None for b, k in zip(bn, d['kin'])}; tips = {str(b): p.astype(float) for b, p in zip(d['tn'], d['tp'])}; V, N, UV, F, ps, sh = sheets(d, S); W = np.zeros((len(V), len(bn))); kind = np.zeros(len(V)); s = r.get('scale') or max(at[b][1] for b in bn) / 1.0
    kid = {b: next((c for c in bn if kin[c] == b), None) for b in bn}
    for i in range(int(d['n'])):
        m = ps == i; b = str(d['bone'][i])
        if not m.any(): continue
        if f'W{i}' in d: from scipy.spatial import cKDTree; q = d[f'W{i}']; W[m] = q[cKDTree(d[f'V{i}']).query(V[m])[1]]                   # the clay knows whose each point is (flesh.Clay.weights with the names of these bones)
        elif b in ('', '*'): D = np.column_stack([I.seg(V[m], at[q], tips.get(q, at[kid[q]] if kid[q] else at[q] + [0, .01, 0]))[0] for q in bn]); w = 1 / (D / s + .012) ** 5; w[w < w.max(1, keepdims=True) * .06] = 0; W[m] = w / w.sum(1, keepdims=True)
        elif '>' in b: a, e = b.split('>'); k = I.sst(.15, .85, np.clip((V[m] - at[a]) @ (at[e] - at[a]) / ((at[e] - at[a]) @ (at[e] - at[a])), 0, 1)); W[m, bn.index(a)] = 1 - k; W[m, bn.index(e)] = k
        else: W[m, bn.index(b)] = 1
        kind[m] = 0 if b in ('', '*') else .6
    def reg(b):
        q = b[-1]
        if q in 'LR' and b[:-1] in ('clav', 'arm', 'fore', 'hand', 'paw'): return 'arm' + q
        if q in 'LR' and b[:-1] in ('thigh', 'shin', 'hock', 'foot'): return 'leg' + q
        return 'head' if b[:3] in ('hea', 'jaw', 'ear') or b == 'neck2' else 'torso'
    q = {'sat': .66, 'hue': (one, 0), 'blood': .4, 'land': ('mud', .12), **r}; T, ao = coat(V, N, UV, F, W, kind, bn, {'chest': at['breast'], **at} if 'breast' in at else at, s, sh, q, S); F, L = I.lods(V, F, (.42, .16)); h = float(r.get('height') or V[:, 1].max())
    I.write(name, V, N, UV, F, W, bn, at, T, points={k: (b, np.array(p)) for k, (b, p) in r.get('points', {}).items()}, height=round(h, 3), parents=kin, ao=ao, lods=L, regions_of={b: reg(b) for b in bn}, rig=str(d['rig']), tips={b: [round(float(x), 5) for x in tips[b] - at[b]] for b in tips}); return f'{name}: {[l[1] // 3 for l in L]} triangles, {os.path.getsize(os.path.join(FG.OUT, name + ".glb")) // 1024} KB, {len(bn)} bones of its own'


def job(f, out=None):
    if out: FG.OUT = out
    d = dict(np.load(f, allow_pickle=False)); r = ast.literal_eval(str(d['recipe'])); n = os.path.basename(f)[:-4]; return (creature if 'kin' in d else body if 'joints' in d else prop)(n, d, r)
if __name__ == '__main__':
    a = sys.argv[1:]; J = 4; out = None
    for k in ('--out', '--jobs'):
        if k in a: i = a.index(k); v = a[i + 1]; del a[i:i + 2]; out, J = (os.path.abspath(v), J) if k == '--out' else (out, int(v))
    D = a[0]; L = [os.path.join(D, n + '.npz') for n in (a[1:] or sorted(x[:-4] for x in os.listdir(D) if x.endswith('.npz')))]
    if len(L) == 1: print(job(L[0], out))
    else:
        from concurrent.futures import ProcessPoolExecutor, as_completed
        with ProcessPoolExecutor(min(J, len(L))) as ex:
            for q in as_completed({ex.submit(job, f, out): f for f in L}): print(q.result() if not q.exception() else ('BROKE', repr(q.exception())[:400]), flush=True)
