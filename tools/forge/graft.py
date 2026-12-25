"""New models out of the ones we have: cut, bend, scale, repaint and join parts of finished GLBs into one model with one set of textures.

    python tools/forge/graft.py [name ...] [--out DIR]      recipes are in RECIPES; run from the repo root, costs nothing

A part: from (model), keep (f(V) > 0 is kept, cut cleanly), size (one number or x, y, z), turn (degrees x, y, z), at (where its origin goes; may start with a bone's name), bend (f(V) -> V),
paint (f(base 0..1, orm 0..1) -> base, orm, glow or None), bone (creatures: which bone carries it).
Or a binding that closes a join: wrap ('leather' or 'bronze', from tools/borrow/tiles), y (the height it goes round), h (how tall), near (only what is this close to the axis counts for its girth)."""
import math, os, sys
import numpy as np
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy')]
from tools.forge import forge as FG
import intake as I
sys.path.append(os.path.join(ROOT, 'tools', 'borrow'))
from finish import levels

lum = lambda b: b @ [.30, .59, .11]
def turn(d):
    a, b, c = np.radians(d); X = np.array([[1, 0, 0], [0, np.cos(a), -np.sin(a)], [0, np.sin(a), np.cos(a)]]); Y = np.array([[np.cos(b), 0, np.sin(b)], [0, 1, 0], [-np.sin(b), 0, np.cos(b)]]); Z = np.array([[np.cos(c), -np.sin(c), 0], [np.sin(c), np.cos(c), 0], [0, 0, 1]]); return Z @ Y @ X
def ramp(*stops):
    """Repaint by brightness: dark to light through the given colours, keeping every scratch and shadow."""
    C = np.array(stops, float)
    def f(b, o, glow=None):
        l = lum(b); lo, hi = np.percentile(l, (2, 98)); t = np.clip((l - lo) / (hi - lo + 1e-6), 0, 1); x = np.linspace(0, 1, len(C)); return np.dstack([np.interp(t, x, C[:, k]) for k in range(3)]), o, None
    return f
def metal(f, m, r):
    def g(b, o): b, o, e = f(b, o); o = o.copy(); o[..., 1] = np.clip(o[..., 1] * .5 + r * .5, .05, 1); o[..., 2] = m; return b, o, e
    return g
def glowing(f, c, lo=.55, hi=.9):
    """The bright parts of it burn."""
    def g(b, o): l = lum(b); q = np.clip((l - np.quantile(l, lo)) / (np.quantile(l, hi) - np.quantile(l, lo) + 1e-6), 0, 1)[..., None] ** 1.6; b, o, _ = f(b, o); return b, o, q * np.array(c)
    return g
keepit = lambda b, o: (b, o, None)
IVORY = ramp([.10, .06, .04], [.46, .36, .25], [.86, .79, .66]); JET = metal(ramp([.014, .013, .016], [.085, .080, .088], [.42, .40, .42]), .85, .32); GILT = metal(ramp([.09, .04, .01], [.55, .33, .09], [.98, .76, .36]), 1, .3); BLOODY = ramp([.05, .004, .004], [.30, .02, .02], [.70, .14, .10]); VERDIGRIS = metal(ramp([.02, .06, .05], [.12, .32, .27], [.55, .74, .60]), .6, .5); PALE = ramp([.05, .05, .06], [.34, .33, .33], [.78, .76, .72])
OLD = metal(ramp([.022, .026, .022], [.17, .185, .145], [.60, .60, .48]), .6, .5); TALLOW = ramp([.07, .035, .02], [.42, .30, .18], [.93, .84, .66]); RIME = ramp([.02, .035, .05], [.20, .32, .40], [.72, .88, .95])
above = lambda y: (lambda V: V[:, 1] - y); below = lambda y: (lambda V: y - V[:, 1])

def bow(k): return lambda V: V + np.column_stack([-k * np.maximum(0, V[:, 1]) ** 2, 0 * V[:, 0], 0 * V[:, 0]])

RECIPES = {
    'w_king_wand': [dict(f='w_ink_wand', keep=below(.36)), dict(f='w_crown_skull', size=.62, at=(0, .43, 0), paint=GILT), dict(wrap='leather', y=.352, h=.045, near=.022)],
    'w_spine_sceptre': [dict(f='w_bone_wand', keep=below(.10), paint=JET), dict(f='g_gib_spine', keep=below(.21), size=(1.15, 1.5, 1.15), at=(0, .05, 0), paint=IVORY), dict(f='w_soul_orb', size=.62, at=(0, .43, 0)), dict(wrap='leather', y=.09, h=.05), dict(wrap='bronze', y=.355, h=.03)],
    # slim blades out of great ones: shrunk, never stretched, so the paint stays sharp
    'w_ribsaw_katana': [dict(f='w_night_katana', keep=below(.205)), dict(f='w_rib_blade', keep=above(.42), size=(.55, .62, .7), at=(0, -.058, 0)), dict(wrap='bronze', y=.208, h=.022)],
    'w_drowned_katana': [dict(f='w_moon_katana', keep=below(.205), paint=OLD), dict(f='w_drowned_blade', keep=above(.44), size=(.36, .62, .55), at=(0, -.068, 0), bend=bow(.06)), dict(wrap='bronze', y=.208, h=.022)],
    'w_briar_rapier': [dict(f='w_blood_rapier', keep=below(.215)), dict(f='w_thorn_lance', keep=above(.42), size=(.36, .45, .36), at=(0, .01, 0)), dict(wrap='leather', y=.205, h=.03, near=.03)],
    'w_horn_rapier': [dict(f='w_rose_rapier', keep=below(.215)), dict(f='w_siege_lance', keep=above(.42), size=(.30, .45, .30), at=(0, .01, 0), paint=IVORY), dict(wrap='bronze', y=.208, h=.022, near=.03)],
    'w_knell_staff': [dict(f='w_lotus_staff', keep=lambda V: np.minimum(.50 - V[:, 1], .045 - np.abs(V[:, 0]))), dict(f='w_gravebell_mace', keep=above(.445), size=.95, at=(0, .06, 0)), dict(wrap='leather', y=.47, h=.09, near=.05)],
    'w_idol_totem': [dict(f='w_turquoise_staff', keep=lambda V: np.minimum(.40 - V[:, 1], .052 - np.abs(V[:, 0]))), dict(f='w_mask_idol', size=1.05, at=(0, .60, 0)), dict(wrap='leather', y=.375, h=.07)],
    'w_fang_chain': [dict(f='w_nunchaku', keep=lambda V: np.maximum(-V[:, 0] + .012, V[:, 1] - .165)), dict(f='w_serrated_dagger', turn=(0, 0, 180), at=(.052, .115, 0))],
    'w_viper_chain': [dict(f='w_nunchaku', keep=above(.165)), *[dict(f='w_venom_dagger', turn=(0, a, 180), at=(x, .115, 0)) for x, a in ((-.052, 0), (.052, 180))]],
    'w_death_bell': [dict(f='w_gravebell_mace', keep=above(.445), size=2.0, at=(0, -1.22, 0))],
    'w_marrow_drum': [dict(f='w_war_drum', size=(.56, .92, .56), paint=ramp([.06, .035, .025], [.40, .29, .19], [.84, .75, .60])), *[dict(f='g_gib_skull', keep=above(.0), size=.80, turn=(0, a, 0), at=(math.sin(math.radians(a)) * .17, -.10, math.cos(math.radians(a)) * .17), paint=IVORY) for a in (0, 120, 240)]],
    'w_skull_lantern': [dict(f='w_plague_lantern', keep=above(.085), size=1.12, at=(0, -.028, 0)), dict(f='w_crown_skull', size=(.86, .80, .86), at=(0, -.005, 0), paint=glowing(TALLOW, (.42, .30, .03), .90, .999)), dict(f='w_plague_lantern', keep=below(-.125), size=1.08, at=(0, .028, 0))],
    'w_spirit_post': [dict(f='w_mask_staff', keep=above(.32), size=(1.05, .62, 1.05), at=(0, -.40, 0)), dict(f='w_antler_staff', keep=lambda V: np.minimum(V[:, 1] - .60, 9), size=.66, at=(0, -.30, 0), paint=IVORY), dict(wrap='bronze', y=-.198, h=.022, near=.14)],
    'w_armillary_orb': [dict(f='w_star_orb', keep=lambda V: np.linalg.norm(V, axis=1) - .088), dict(f='w_crown_skull', size=.52, at=(0, .0, 0), paint=IVORY)],
    # for the other hand, and for the Gunner
    'w_vesper_skull': [dict(f='w_crown_skull', keep=below(.055), paint=TALLOW), dict(f='w_iron_candelabra', keep=above(.735), size=(.66, .86, 1.3), at=(0, -.605, .0), paint=TALLOW), dict(f='w_iron_candelabra', keep=above(.735), size=(.50, .70, .9), turn=(0, 90, 0), at=(0, -.475, .0), paint=TALLOW)],
    'w_rime_skull': [dict(f='w_crown_skull', paint=RIME), dict(f='w_frost_skull', keep=lambda V: np.minimum(V[:, 1] + .01, np.abs(V[:, 0]) - .052), size=(1.15, 1.1, 1.1), at=(0, .015, -.01))],
    'w_heart_jar': [dict(f='w_eye_jar', paint=glowing(ramp([.02, .005, .005], [.16, .012, .014], [.44, .05, .04], [.80, .62, .48]), (.50, .03, .02), .80, .99))],
    'w_hydra_pistol': [dict(f='w_dragon_pistol', keep=below(.13)), *[dict(f='w_dragon_pistol', keep=above(.115), size=(.80, .92, .80), turn=(0, 0, a), at=(-math.sin(math.radians(a)) * -.02, .01, 0)) for a in (13, -13)]],
}
HEAD = 'head'
RECIPES |= {
    'x_antler_saint': [dict(f='mourner', paint=PALE), dict(f='w_antler_staff', keep=above(.36), size=1.12, at=('head', 0, -.43, .07), bone=HEAD, paint=IVORY), *[dict(f='w_rib_blade', keep=above(.12), size=.70, turn=(-22 - 6 * j, 0, s * (24 + 32 * j)), at=(s * .05, 1.34 - .07 * j, -.12), bone='chest', paint=BLOODY) for s in (-1, 1) for j in (0, 1, 2)]],
    'x_bell_king': [dict(f='wax_priest', keep_head=False, paint=ramp([.02, .03, .03], [.13, .20, .17], [.52, .60, .48])), dict(f='w_crown_skull', size=1.35, at=('head', 0, .13, .02), bone=HEAD), *[dict(f='w_iron_candelabra', keep=above(.45), size=.8, turn=(-10, 0, s * 26), at=(s * .17, 1.02, -.08), bone='chest', paint=JET) for s in (-1, 1)]],
}


def graft(name, parts):
    n = len(parts); side = 2 if n > 1 else 1; P = 512; looks = {}; order = []                      # parts that share a model and its paint share a cell of the sheet
    wraps = [p for p in parts if 'wrap' in p]; parts = [p for p in parts if 'wrap' not in p]
    for p in parts:
        k = (p['f'], id(p.get('paint')));
        if k not in order: order.append(k); looks[k] = p
    order += list(dict.fromkeys(('wrap', w['wrap']) for w in wraps)); cols = 1 if len(order) == 1 else 2; rows = (len(order) + cols - 1) // cols; first = I.load(os.path.join(ROOT, 'assets', 'models', parts[0]['f'] + '.glb')); skin = first['names'] is not None; P = 1024 if skin else 512; HP = P // 2 if skin else 256
    base = Image.new('RGB', (cols * P, rows * P)); norm = Image.new('RGB', (cols * P, rows * P), (128, 128, 255)); orm = Image.new('RGB', (cols * HP, rows * HP), (255, 200, 0)); emi = Image.new('RGB', (cols * HP, rows * HP)); lit = False
    for i, k in enumerate(order):
        if k[0] == 'wrap':
            im = Image.open(os.path.join(ROOT, 'tools', 'borrow', 'tiles', k[1] + '.webp')).convert('RGB').resize((P, P), Image.LANCZOS); g = np.array(im).astype(float) / 255; l = lum(g); gy, gx = np.gradient(l); n = np.dstack([-gx * 2.2, -gy * 2.2, np.ones_like(l)]); n /= np.linalg.norm(n, axis=-1, keepdims=True); c, r = i % cols, i // cols
            shade = .62 + .38 * np.abs(np.sin(np.linspace(0, np.pi * 4, P)))[:, None, None]; base.paste(Image.fromarray((np.clip(g * shade * (.62 if k[1] == 'bronze' else .85), 0, 1) * 255).astype(np.uint8)), (c * P, r * P)); norm.paste(Image.fromarray(((n * .5 + .5) * 255).astype(np.uint8)), (c * P, r * P)); orm.paste((225, 118 if k[1] == 'bronze' else 170, 190 if k[1] == 'bronze' else 0), (c * HP, r * HP, (c + 1) * HP, (r + 1) * HP)); continue
        p = looks[k]; m = I.load(os.path.join(ROOT, 'assets', 'models', p['f'] + '.glb')); G, mat = m['G'], m['mat']; tex = lambda t: G.g['textures'][t['index']]['extensions']['EXT_texture_webp']['source']
        def img(t): v = G.g['bufferViews'][G.g['images'][tex(t)]['bufferView']]; o = v.get('byteOffset', 0); import io; return Image.open(io.BytesIO(G.b[o:o + v['byteLength']])).convert('RGB')
        pb = mat['pbrMetallicRoughness']; b = np.array(img(pb['baseColorTexture']).resize((P, P), Image.LANCZOS)) / 255; o = np.array(img(pb['metallicRoughnessTexture']).resize((P, P), Image.BILINEAR)) / 255; b, o, e = p.get('paint', keepit)(b, o); c, r = i % cols, i // cols; I8 = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8))
        base.paste(I8(b), (c * P, r * P)); orm.paste(I8(o).resize((HP, HP), Image.BOX), (c * HP, r * HP)); norm.paste(img(mat['normalTexture']).resize((P, P), Image.LANCZOS), (c * P, r * P))
        if e is not None: emi.paste(I8(e).resize((HP, HP), Image.BOX), (c * HP, r * HP)); lit = True
        elif 'emissiveTexture' in mat and p.get('paint') is None: emi.paste(img(mat['emissiveTexture']).resize((HP, HP), Image.BOX), (c * HP, r * HP)); lit = True
    bn = list(first['names']) if skin else ['root']; at = {b: first['jp'][i] for i, b in enumerate(bn)} if skin else {'root': np.zeros(3)}; VV, NN, UU, FF, WW, RR, o = [], [], [], [], [], [], 0
    for p in parts:
        m = I.load(os.path.join(ROOT, 'assets', 'models', p['f'] + '.glb')); V, N, UV, F = m['V'], m['N'], m['UV'], m['F']; ex = next((q['extras'] for q in m['G'].g['nodes'] if 'extras' in q), {}); L = ex.get('lods'); F = F[:L[0][1] // 3] if L else F; body = m['names'] is not None
        if body: W = np.zeros((len(V), len(bn))); np.add.at(W, (np.arange(len(V))[:, None], m['J']), m['W']); reg = m['G'].acc(m['G'].g['meshes'][0]['primitives'][0]['attributes']['_REGION'])[:, 0].astype(float)
        else: W = np.zeros((len(V), len(bn))); W[:, bn.index(p['bone']) if skin else 0] = 1; reg = np.full(len(V), -1.)
        A = [V, N, UV, W, reg[:, None]]
        if p.get('keep_head') is False: F = I.clip(A, F, .5 - W[:, [bn.index('head')]].sum(1))
        if 'keep' in p: F = I.clip(A, F, p['keep'](V))
        V, N, UV, W, reg = A; use = np.unique(F); mp = np.full(len(V), -1); mp[use] = np.arange(len(use)); V, N, UV, W, reg, F = V[use], N[use], UV[use], W[use], reg[use], mp[F]
        if not body:
            s = np.ones(3) * np.array(p.get('size', 1)); R = turn(p.get('turn', (0, 0, 0))); t = p.get('at', (0, 0, 0)); t = at[t[0]] + np.array(t[1:]) if isinstance(t[0], str) else np.array(t); V = V * s; N = N / s
            if 'bend' in p: V = p['bend'](V)
            V = V @ R.T + t; N = N @ R.T
        c = order.index((p['f'], id(p.get('paint')))); e = .5 / P; uv = np.clip(UV, e, 1 - e); UV = np.column_stack([(uv[:, 0] + c % cols) / cols, (uv[:, 1] + c // cols) / rows]); N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9)
        VV.append(V); NN.append(N); UU.append(UV); FF.append(F + o); WW.append(W); RR.append(reg[:, 0]); o += len(V)
    for w in wraps:                                                       # as wide as what it goes round, wound four times
        A = np.concatenate(VV); T_ = A[np.concatenate(FF)]; e = np.concatenate([T_[:, [0, 1]], T_[:, [1, 2]], T_[:, [2, 0]]]); d = e[:, :, 1] - w['y']; e = e[d[:, 0] * d[:, 1] < 0]; d = e[:, :, 1] - w['y']; t = (d[:, 0] / (d[:, 0] - d[:, 1]))[:, None]; q = (e[:, 0] * (1 - t) + e[:, 1] * t)[:, [0, 2]]; q = q[np.hypot(*(q - np.median(q, 0)).T) < w.get('near', .05)]; lo, hi = q.min(0), q.max(0); c = (lo + hi) / 2; rx, rz = (hi - lo) / 2 * .98 + .0025
        S, H_ = 14, 13; a = np.arange(S + 1) / S * 2 * np.pi; v = np.linspace(0, 1, H_); a, v = np.meshgrid(a, v); k = 1 + .10 * np.abs(np.sin(v * np.pi * 4 + a * .5)) - .10 * (np.abs(v * 2 - 1) > .99); P3 = np.stack([c[0] + np.cos(a) * rx * k, w['y'] + (v - .5) * w['h'] + np.sin(a) * .002, c[1] + np.sin(a) * rz * k], -1).reshape(-1, 3); n = np.stack([np.cos(a) / rx, 0 * a, np.sin(a) / rz], -1).reshape(-1, 3)
        i, j = np.meshgrid(np.arange(H_ - 1), np.arange(S), indexing='ij'); b = (i * (S + 1) + j).reshape(-1); f = np.concatenate([np.column_stack([b, b + S + 1, b + 1]), np.column_stack([b + 1, b + S + 1, b + S + 2])]); cell = order.index(('wrap', w['wrap'])); uu = np.column_stack([a.reshape(-1) / (2 * np.pi) * .96 + .02, v.reshape(-1) * .96 + .02])
        VV.append(P3); NN.append(n / np.linalg.norm(n, axis=1, keepdims=True)); UU.append(np.column_stack([(uu[:, 0] + cell % cols) / cols, (uu[:, 1] + cell // cols) / rows])); FF.append(f + o); q = np.zeros((len(P3), len(bn))); q[:, 0] = 1; WW.append(q); RR.append(np.full(len(P3), -1.)); o += len(P3)
    V, N, UV, F, W, R = map(np.concatenate, (VV, NN, UU, FF, WW, RR)); F, L = I.lods(V, F, (.42, .16)) if skin else levels(V, F); T = dict(base=(base, 82), orm=(orm, 78), normal=(norm, 84)); T |= dict(emissive=(emi, 86)) if lit else {}
    par = I.PLANTREE if skin else {'root': None}; pts = {}
    if skin:
        for q in first['G'].g['nodes']:
            if q.get('name', '').startswith('@'): b = next(x for x in first['G'].g['nodes'] if first['G'].g['nodes'].index(q) in x.get('children', [])); pts[q['name'][1:]] = (b['name'], at[b['name']] + np.array(q['translation']))
    I.write(name, V, N, UV, F, W, bn, at, T, reg=R.round().astype(int), points=pts, height=round(float(np.ptp(V[:, 1])), 3), parents=par, lods=L, kind='graft', box=[[round(float(x), 3) for x in V.min(0)], [round(float(x), 3) for x in V.max(0)]], **(dict(regions_of={b: 'arm' + b[-1] for b in I.FINGERS}) if skin else {}))
    f = os.path.join(FG.OUT, name + '.glb'); print(name, len(F[:L[0][1] // 3]), 'triangles', os.path.getsize(f) // 1024, 'KB')


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); del a[i:i + 2]
    for n in a or RECIPES: graft(n, RECIPES[n])
