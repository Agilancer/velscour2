"""Things for the lands, out of the sister game's landmarks: cut down to our budget, then given the same coat as our monsters (monsters.coat), so that a chapel, a cart and what hides behind it are painted by one hand.

    . tools/meshy/env.sh; $PY tools/borrow/props.py [name ...] [--out DIR] [--jobs 2]

name: (landmark, metres high, triangles, what was done to it: hue, sat, light, land, blood, glow as in monsters.py; size: how big a sheet, 512 unless it is large)"""
import os, sys
import numpy as np
import monsters as MO
from monsters import FG, I, ROOT, S, coat, paper, whole, fewer, fetch
from finish import levels
FIRE, VIO, GRN, ICE, GOLD = (1, .42, .10), (.62, .25, 1), (.55, 1, .2), (.3, .75, 1), (1, .72, .25); B = 1024
P = {
    # roads and fields
    'p_coach': ('coach', 2.6, 6000, dict(land=('mud', .22), blood=.5, size=B)), 'p_bonecart': ('bonecart', 1.7, 5000, dict(land=('mud', .16), blood=.55, size=B)), 'p_cart': ('cart', 1.8, 4200, dict(hue=((1.05, 1., .8), .3), sat=.7, land=('mud', .16), blood=.2)), 'p_haywain': ('haywain', 2.2, 4600, dict(sat=.7, land=('mud', .14), blood=.3)),
    'p_bellpost': ('bellpost', 3.2, 4000, dict(land=('moss', .2), blood=.2)), 'p_cairn': ('cairn', 1.8, 3000, dict(land=('moss', .3), sat=.6, blood=.3)), 'p_leashpost': ('leashpost', 2.0, 3400, dict(land=('mud', .14), blood=.6)), 'p_raventree': ('raventree', 5.6, 6000, dict(light=.8, land=('moss', .16), blood=.2, size=B)),
    'p_wayfire': ('wayfire', 3.4, 4600, dict(light=.9, blood=.2, glow=(FIRE, .4, 1.6))), 'p_watchfire': ('watchfire', 1.6, 3600, dict(light=.9, blood=.2)), 'p_scaffold': ('scaffold', 3.6, 4000, dict(land=('mud', .2), blood=.8, sat=.7)), 'p_pitcrown': ('pitcrown', 3.4, 4600, dict(land=('dust', .16), blood=.7, sat=.7)),
    'p_apiary': ('apiary', 1.7, 4000, dict(sat=.7, blood=.45, land=('mud', .1))), 'p_press': ('press', 2.0, 3600, dict(blood=.9, sat=.7)), 'p_wine': ('wine', 1.8, 3600, dict(blood=.6, sat=.7)), 'p_cooper': ('cooper', 1.8, 4000, dict(blood=.5, sat=.7)), 'p_dovecote': ('dovecote', 4.6, 4200, dict(land=('moss', .2), blood=.2)),
    'p_mandrake': ('mandrake', 1.6, 3600, dict(blood=.4, sat=.8)), 'p_roots': ('roots', 2.6, 4600, dict(land=('moss', .2), blood=.35, sat=.7, size=B)), 'p_funguslog': ('funguslog', 2.0, 4600, dict(blood=.2, sat=.8, land=('moss', .1))), 'p_butcher': ('butcher', 2.3, 4600, dict(blood=1., sat=.8)), 'p_boar': ('boar', 1.0, 3000, dict(blood=.7, sat=.7)), 'p_flowers': ('flowers', 1.7, 4000, dict(sat=.7, light=.85, blood=.3)),
    # the dead, and what they were buried with
    'p_ribshrine': ('ribshrine', 3.0, 5200, dict(land=('dust', .2), blood=.4, size=B)), 'p_reliquary': ('reliquary', 1.3, 4600, dict(land=('dust', .16), blood=.4)), 'p_charon': ('charon', 3.6, 4600, dict(land=('dust', .16), blood=.3)), 'p_gravegoods': ('gravegoods', 1.7, 4000, dict(land=('dust', .2), blood=.2, sat=.7)), 'p_urns': ('urns', 1.8, 4200, dict(land=('dust', .16), sat=.7, blood=.25)),
    'p_trophy': ('trophy', 1.9, 4000, dict(blood=.6, land=('dust', .1))), 'p_table': ('table', 1.1, 3000, dict(blood=1., sat=.7)), 'p_scrollcase': ('scrollcase', 2.5, 3600, dict(land=('dust', .2), blood=.3, sat=.7)), 'p_silkloom': ('silkloom', 2.6, 3800, dict(land=('web', .2), blood=.4)), 'p_marionette': ('marionette', 2.4, 4200, dict(blood=.6, sat=.7)),
    'p_throne': ('throne', 2.8, 4600, dict(blood=.5, land=('dust', .1), size=B)), 'p_altar': ('altar', 1.7, 4600, dict(blood=.9, size=B)), 'p_oathstone': ('oathstone', 2.0, 2600, dict(land=('dust', .2), blood=.4)), 'p_relic': ('relic', 2.2, 5000, dict(sat=.8, blood=.3)), 'p_pikes': ('pikes', 2.6, 5000, dict(blood=.7, land=('dust', .1), size=B)),
    # statues and holy things
    'p_idol': ('idol', 3.6, 4600, dict(land=('moss', .24), blood=.3, size=B)), 'p_gargoyle': ('gargoyle', 2.8, 4600, dict(land=('moss', .2), blood=.3)), 'p_shrine': ('shrine', 3.0, 5200, dict(land=('moss', .2), blood=.3, size=B)), 'p_pledge': ('pledge', 3.8, 4800, dict(land=('moss', .16), blood=.35, size=B)), 'p_ramking': ('ramking', 3.4, 5000, dict(land=('dust', .1), blood=.4, size=B)), 'p_wardlion': ('wardlion', 2.4, 5000, dict(land=('moss', .2), blood=.3, size=B)),
    'p_candle': ('candle', 2.2, 5000, dict(land=('wax', .2), blood=.2)), 'p_lectern': ('lectern', 1.8, 3600, dict(blood=.4, light=1.05)), 'p_font': ('font', 1.5, 3000, dict(blood=.8)), 'p_chalice': ('chalice', 2.0, 3600, dict(blood=.8, sat=.8)), 'p_bookpress': ('bookpress', 2.0, 3800, dict(blood=.5, sat=.7)), 'p_masks': ('masks', 2.4, 3800, dict(sat=.7, blood=.5)), 'p_frames': ('frames', 2.6, 4600, dict(sat=.7, blood=.4)), 'p_grandclock': ('grandclock', 2.8, 3600, dict(blood=.3, sat=.8)), 'p_scale': ('scale', 2.6, 3800, dict(sat=.7, blood=.5)),
    # what grows in the dark
    'p_sporeheart': ('sporeheart', 3.2, 6000, dict(sat=.8, light=.9, land=('spore', .12), blood=.2, size=B)), 'p_hypha': ('hypha', 2.2, 4600, dict(sat=.7, light=.85, blood=.5)), 'p_broodsac': ('broodsac', 1.4, 3600, dict(sat=.8, blood=.4)), 'p_worldegg': ('worldegg', 2.0, 3600, dict(sat=.7, light=.9, blood=.3)), 'p_tank': ('tank', 2.3, 4600, dict(blood=.4, glow=(GRN, .30, 1.2))), 'p_cake': ('cake', 1.7, 4600, dict(sat=.7, light=.85, blood=.9, land=('spore', .2))), 'p_stag': ('stag', 2.2, 4000, dict(blood=.7, land=('moss', .1))),
    # iron and fire
    'p_oretruck': ('oretruck', 1.9, 4600, dict(land=('ash', .12), glow=(FIRE, .34, 1.6), blood=.2, size=B)), 'p_basalt': ('basalt', 2.8, 4600, dict(light=.75, glow=(FIRE, .30, 1.8), blood=0, size=B)), 'p_diffgear': ('diffgear', 2.6, 5000, dict(sat=.8, land=('ash', .1), blood=.3)), 'p_roaster': ('roaster', 3.4, 5000, dict(land=('ash', .14), glow=(FIRE, .34, 1.6), blood=.3, size=B)), 'p_crane': ('crane', 3.4, 5000, dict(land=('ash', .1), blood=.4, sat=.7, size=B)), 'p_portwinch': ('portwinch', 3.0, 5000, dict(land=('ash', .1), blood=.4, sat=.7)),
    'p_cresset': ('cresset', 1.7, 4200, dict(land=('ash', .1), blood=.2)), 'p_oil': ('oil', 1.4, 3400, dict(land=('ash', .1), blood=.4)), 'p_still': ('still', 2.4, 4600, dict(blood=.3, sat=.8)), 'p_beasttrap': ('beasttrap', 2.4, 4600, dict(blood=.9)), 'p_siegebeast': ('siegebeast', 2.6, 6000, dict(blood=.5, land=('ash', .12), size=B)), 'p_mantlet': ('mantlet', 2.2, 4000, dict(blood=.5, sat=.7)), 'p_gauntlet': ('gauntlet', 2.4, 4200, dict(sat=.7, blood=.6, land=('ash', .12))),
    # ice
    'p_icebones': ('icebones', 3.8, 7000, dict(land=('frost', .3), blood=.35, size=B)), 'p_icefang': ('icefang', 2.4, 6000, dict(land=('frost', .16), blood=.5, size=B)), 'p_whalebone': ('whalebone', 3.0, 4600, dict(land=('frost', .2), blood=.4)), 'p_antlers': ('antlers', 1.8, 4000, dict(hue=((.9, 1., 1.1), .5), sat=.5, land=('frost', .3), blood=.4)), 'p_warhorn': ('warhorn', 2.8, 3600, dict(land=('frost', .16), blood=.4)), 'p_shatter': ('shatter', 2.6, 3600, dict(land=('frost', .2), blood=.3)), 'p_wreck': ('wreck', 3.2, 5000, dict(land=('mud', .2), blood=.2)), 'p_reedboat': ('reedboat', 1.1, 3600, dict(land=('mud', .2), blood=.3)),
}


# made here out of nothing but noise and our own ground: stones, spires, ice and grass
ROCK = lambda seed, h, wide, tex, n=1, cuts=9, rough=.22, **r: dict(seed=seed, h=h, wide=wide, tex=tex, n=n, cuts=cuts, rough=rough, r=r); TUFT = lambda seed, h, n, spread, tip, root, bend=.5, w=.018, head=0: dict(seed=seed, h=h, blades=n, spread=spread, tip=tip, root=root, bend=bend, w=w, head=head)
MADE = {
    'p_rock_a': ROCK(1, 1.1, 1.5, 'cliff', land=('moss', .22), blood=.2), 'p_rock_b': ROCK(2, 1.9, 1.15, 'cliff', cuts=12, land=('moss', .18), blood=.15), 'p_rock_c': ROCK(3, .55, 1.8, 'cliff', n=3, land=('moss', .2), blood=.2),
    'p_crag_a': ROCK(4, 5.4, .42, 'cliff', cuts=16, rough=.30, blood=.1, size=B), 'p_crag_b': ROCK(5, 4.4, .55, 'cliff', n=2, cuts=16, rough=.32, blood=.1, size=B), 'p_stal_a': ROCK(6, 2.4, .5, 'cliff', n=5, cuts=6, rough=.26, blood=.15), 'p_stal_b': ROCK(7, 1.5, .6, 'cliff', n=4, cuts=6, rough=.26, blood=.2),
    'p_ice_a': ROCK(8, 3.0, .5, 'ice', n=5, cuts=22, rough=.10, land=('frost', .24), blood=.2), 'p_ice_b': ROCK(9, 1.5, .8, 'ice', n=4, cuts=20, rough=.10, land=('frost', .26), blood=.3), 'p_ice_crag': ROCK(10, 5.4, .45, 'ice', n=2, cuts=24, rough=.12, land=('frost', .3), blood=.1, size=B),
    'p_snow_a': ROCK(11, 1.3, 1.5, 'cliff', land=('frost', .52), blood=.15), 'p_snow_b': ROCK(12, 2.4, 1., 'cliff', cuts=12, land=('frost', .44), blood=.1), 'p_ash_a': ROCK(13, 1.2, 1.4, 'basalt', land=('ember', .2), blood=.1), 'p_ash_crag': ROCK(14, 5.0, .45, 'basalt', n=2, cuts=18, rough=.3, land=('ember', .26), blood=.05, size=B),
    'p_tuft_a': TUFT(1, .55, 34, .26, (.34, .31, .16), (.10, .09, .05)), 'p_tuft_b': TUFT(2, .85, 30, .30, (.42, .36, .20), (.12, .10, .06), .7), 'p_wheat': TUFT(3, 1.25, 40, .42, (.60, .44, .20), (.20, .14, .07), .35, .016, .16), 'p_reed': TUFT(4, 1.7, 26, .34, (.34, .33, .18), (.10, .10, .06), .3, .02, .14), 'p_frost_tuft': TUFT(5, .5, 30, .26, (.62, .72, .80), (.20, .24, .28)), 'p_ash_tuft': TUFT(6, .5, 24, .24, (.16, .14, .13), (.05, .045, .04), .8),
}


def stone(q):
    """A lump of noise, cut by planes until it looks quarried by the weather."""
    from tools.forge.sdf import noise_points; g = np.random.default_rng(q['seed']); t = (1 + 5 ** .5) / 2; v = np.array([(-1, t, 0), (1, t, 0), (-1, -t, 0), (1, -t, 0), (0, -1, t), (0, 1, t), (0, -1, -t), (0, 1, -t), (t, 0, -1), (t, 0, 1), (-t, 0, -1), (-t, 0, 1)], float); f = np.array([(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)])
    for _ in range(5 if q['n'] < 3 else 4):
        e = np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1); u, i = np.unique(e, axis=0, return_inverse=True); i = i.reshape(-1); m = len(v) + i; k = len(f); v = np.concatenate([v, v[u].mean(1)]); a, b, c = m[:k], m[k:2 * k], m[2 * k:]; f = np.concatenate([np.column_stack([f[:, 0], a, c]), np.column_stack([f[:, 1], b, a]), np.column_stack([f[:, 2], c, b]), np.column_stack([a, b, c])])
    v /= np.linalg.norm(v, axis=1, keepdims=True); VV, FF, o = [], [], 0; tall = q['wide'] < .7
    for i in range(q['n']):
        p = v.copy()
        for _ in range(q['cuts']): n = g.normal(size=3) * ([1, .35, 1] if tall else [1, 1, 1]); n /= np.linalg.norm(n); d = p @ n - g.uniform(.52, .92); p -= np.maximum(d, 0)[:, None] * n * .96
        p = p + p * (noise_points(np.ascontiguousarray(p * [1, .5, 1] if tall else p), 0, 1.6, float(q['seed'] * 7 + i), 4)[:, None] * q['rough'] * 1.6) + p * (np.abs(noise_points(np.ascontiguousarray(p), 0, 5., float(i), 3))[:, None] * -q['rough'] * .7); k = 1 if i == 0 else g.uniform(.38, .78); y = p[:, 1]; y = (y - y.min()) / np.ptp(y)
        if tall: r = (1 - y ** 1.3 * .80); p[:, [0, 2]] *= r[:, None]
        w = q['h'] * q['wide'] * .5 * k; at = np.zeros(3) if i == 0 else np.array([np.cos(i * 2.4 + q['seed']), 0, np.sin(i * 2.4 + q['seed'])]) * q['h'] * q['wide'] * g.uniform(.38, .62); lean = g.normal(size=2) * (.10 if tall else .05); P3 = np.column_stack([p[:, 0] * w + y * lean[0] * q['h'] * k, y * q['h'] * k * 1.06 - .06 * q['h'] * k, p[:, 2] * w + y * lean[1] * q['h'] * k]) + at; VV.append(P3); FF.append(f + o); o += len(v)
    return np.concatenate(VV), np.concatenate(FF)


def normals(V, F, hard=.5):
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros_like(V); [np.add.at(N, F[:, i], n) for i in range(3)]; return N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-12)


def rock(name, q):
    import xatlas; from monsters import look_up, Image, raster, spread
    V, F = stone(q); F = fewer(V, F, 1500 if q['h'] < 3 else 2400, .05); u = np.unique(F); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); V, F = V[u], mp[F]; N = normals(V, F); vm, F, UV = xatlas.parametrize(V.astype(np.float32), F.astype(np.uint32), N.astype(np.float32)); V, N, F = V[vm], N[vm], F.astype(int); UV = UV.astype(float); im = lambda w: np.asarray(Image.open(os.path.join(ROOT, f'assets/tex/{q["tex"]}_{w}.webp')).convert('RGBA')).astype(np.float32) / 255
    A, m = raster(UV, F, np.column_stack([V, N]).astype(float), S); i = np.where(m); p, n = A[i][:, :3], A[i][:, 3:]; w = np.abs(n) ** 5; w /= w.sum(1, keepdims=True) + 1e-9; k = 1 / (3.2 if q['h'] < 3 else 4.5); lay = lambda T: sum(look_up(T, a * k, b * k) * w[:, j:j + 1] for j, (a, b) in enumerate(((p[:, 2], -p[:, 1]), (p[:, 0], p[:, 2]), (p[:, 0], -p[:, 1])))); C, D = lay(im('c')), lay(im('n')); B_, O = np.zeros((S, S, 3), np.float32), np.zeros((S, S, 3), np.float32); B_[i] = C[:, :3]; O[i] = np.column_stack([np.ones(len(p)), D[:, 2], np.zeros(len(p))]); H = np.full((S, S, 3), .5, np.float32); r = {'blood': .2, 'sat': .9, 'light': .92 if q['tex'] != 'ice' else 1.1, 'hue': ((1, 1, 1), 0), **q['r']}
    if q['tex'] == 'basalt': r.setdefault('glow', (FIRE, .34, 1.6))
    return V, N, UV, F, (spread(B_, m), spread(O, m), H), r, .15


def tuft(name, q):
    g = np.random.default_rng(q['seed']); V, N, UV, F = [], [], [], []
    for b in range(q['blades']):
        a = g.uniform(0, 6.28); d = q['spread'] * g.uniform(0, 1) ** .6; o = np.array([np.cos(a) * d, -.02, np.sin(a) * d]); y = a + g.normal() * .7; out = np.array([np.cos(y), 0, np.sin(y)]); side = np.array([-out[2], 0, out[0]]); h = q['h'] * g.uniform(.55, 1.08); L = 4; k0 = len(V); u = g.uniform(.05, .95)
        for i in range(L + 1): t = i / L; c = o + out * q['bend'] * h * .5 * t * t + np.array([0, h * (t - .16 * q['bend'] * t * t), 0]); w = q['w'] * (1 - t * .85) * (1 + 3.2 * (q['head'] > 0) * np.exp(-((t - .88) / .10) ** 2)) * (1.4 if h < .8 else 1.8); V += [c - side * w, c + side * w]; n = (out * -.35 + np.array([0, .9, 0])); N += [n / np.linalg.norm(n)] * 2; UV += [(u - .02, 1 - t * .98 - .01), (u + .02, 1 - t * .98 - .01)]
        for i in range(L): p = k0 + i * 2; F += [(p, p + 1, p + 2), (p + 1, p + 3, p + 2)]
    y = np.linspace(1, 0, S)[:, None, None]; x = 1 + (g.normal(size=(1, S // 8, 1)).repeat(8, 1) * .16); B_ = (np.array(q['root']) * (1 - y) + np.array(q['tip']) * y) * x; O = np.zeros((S, S, 3)); O[...] = (1, .85, 0); F = np.array(F); F = np.stack([F, F[:, ::-1]], 1).reshape(-1, 3); return np.array(V), np.array(N), np.array(UV), F, (np.clip(B_, 0, 1).astype(np.float32), O.astype(np.float32), None), {}, 0


THICK = lambda seed, size, leaves, canes, hue=(.25, .29, .12), dead=(.42, .25, .11), hip=26, **r: dict(seed=seed, box=size, leaves=leaves, canes=canes, hue=hue, dead=dead, hip=hip, h=size[1], r=r)
MADE.update({'t_wall_hedge': THICK(1, (4.0, 3.3, .9), 2500, 90), 'p_bramble_a': THICK(2, (2.2, 1.5, 1.8), 1050, 44, hip=14), 'p_bramble_b': THICK(3, (1.4, .9, 1.2), 560, 26, hip=8), 'p_briar': THICK(4, (2.4, 2.6, 2.1), 900, 80, hue=(.17, .15, .09), dead=(.24, .15, .08), hip=5)})


def thicket(q):
    """Thorns that have closed over whatever stood there: a dark heart, canes that arch out of it, leaves by the hundred, and hips like drops."""
    from tools.forge.sdf import noise_points; g = np.random.default_rng(q['seed']); w, h, d = q['box']; V, N, C, F = [], [], [], []; half = np.array([w, h, d]) / 2; wall = w > d * 2.5
    def put(v, n, c, f): o = sum(map(len, V)); V.append(np.asarray(v, float)); N.append(np.asarray(n, float)); C.append(np.broadcast_to(np.asarray(c, float), (len(v), 3))); F.append(np.asarray(f) + o)
    def skin(a, b):                                                                           # a point on the thicket's outside: a from -1 to 1 round it, b from 0 to 1 up it; and which way is out
        if wall: s = np.sign(a) or 1.; x = (abs(a) * 2 - 1) * half[0]; p = np.array([x, b * h, s * half[2] * (1 - .35 * b ** 3)]); n = np.array([0, .25 + b * b, s * 1.])
        else: t = a * np.pi; k = max(.05, 1 - b ** 2.2) ** .5; p = np.array([np.cos(t) * half[0] * k, b * h, np.sin(t) * half[2] * k]); n = np.array([np.cos(t) * k / half[0], b / h * 1.3, np.sin(t) * k / half[2]])
        n /= np.linalg.norm(n); return p, n
    # the heart
    A, B = (26, 9) if wall else (16, 8); P = [skin(-1 + 2 * (i % A) / (A - (1 if not wall else 1)) if not wall else (-1 if i % A < A // 2 else 1) * max(.001, ((i % A) % (A // 2)) / (A // 2 - 1)), (i // A) / (B - 1)) for i in range(A * B)]; v = np.array([p for p, _ in P]); n = np.array([m for _, m in P]); v = v * [.95 if wall else .50, .86 if wall else .62, .40 if wall else .50] + n * (noise_points(np.ascontiguousarray(v), 0, 2.4, float(q['seed']), 3) * .55)[:, None]; f = []
    for r in range(B - 1):
        for i in range(A - 1):
            if wall and i == A // 2 - 1: continue
            a, b, c, e = r * A + i, r * A + i + 1, (r + 1) * A + i, (r + 1) * A + i + 1; flip = wall and i < A // 2; f += [(a, b, c), (b, e, c)] if flip else [(a, c, b), (b, c, e)]
    if wall:
        T = (B - 1) * A
        for i in range(A // 2 - 1): f += [(T + i, T + i + 1, T + A // 2 + i), (T + i + 1, T + A // 2 + i + 1, T + A // 2 + i)]
    put(v, n, (.020, .017, .011), f)
    # canes: they leave the heart, arch over and hang
    for _ in range(q['canes']):
        a, b = g.uniform(-1, 1), g.uniform(0, .95) ** .8; p, n = skin(a, b); side = np.cross(n, [0, 1, 0]); side /= np.linalg.norm(side) + 1e-9; L = g.uniform(.5, 1.25) * min(1.4, h * .62); dr = n * g.uniform(.3, .9) + side * g.normal() * .9 + np.array([0, g.uniform(.2, 1.1), 0]); dr /= np.linalg.norm(dr); K = 7; path = [p - n * .18]; step_ = L / (K - 1)
        for i in range(K - 1): dr = dr + np.array([0, -.30, 0]) + g.normal(size=3) * .16; dr /= np.linalg.norm(dr); path.append(path[-1] + dr * step_)
        path = np.array(path); path[:, 1] = np.maximum(path[:, 1], .02); r0 = g.uniform(.011, .024); col = np.array([.19, .095, .06]) * g.uniform(.7, 1.3); v, n2 = [], []; S3 = 4
        for i in range(K):
            t = path[min(i + 1, K - 1)] - path[max(i - 1, 0)]; t /= np.linalg.norm(t) + 1e-9; u = np.cross(t, [.3, .2, .93]); u /= np.linalg.norm(u) + 1e-9; z = np.cross(t, u)
            for k in range(S3): e = np.cos(k * 2 * np.pi / S3) * u + np.sin(k * 2 * np.pi / S3) * z; v.append(path[i] + e * r0 * (1 - .75 * i / K)); n2.append(e)
        put(v, n2, col, [t3 for i in range(K - 1) for k in range(S3) for t3 in ((i * S3 + k, i * S3 + (k + 1) % S3, (i + 1) * S3 + k), (i * S3 + (k + 1) % S3, (i + 1) * S3 + (k + 1) % S3, (i + 1) * S3 + k))])
        for i in range(1, K - 1):                                                             # thorns
            e = g.normal(size=3); t = path[i + 1] - path[i]; t /= np.linalg.norm(t) + 1e-9; e -= t * (e @ t); e /= np.linalg.norm(e) + 1e-9; b0 = path[i] + (path[i + 1] - path[i]) * g.random(); s2 = np.cross(t, e) * .007; put([b0 - t * .016 - s2, b0 + t * .016 - s2, b0 + s2 * 1.4, b0 + e * .065 - t * .02], [e, e, e, e], (.42, .26, .15), [(0, 1, 3), (1, 2, 3), (2, 0, 3)])
    # leaves
    for i in range(q['leaves']):
        a, b = g.uniform(-1, 1), g.uniform(0, 1) ** .85; p, n = skin(a, b); lump = noise_points(np.ascontiguousarray(p[None]), 0, 2.4, float(q['seed']), 3)[0]; deep_ = g.random() ** 2; p = p * (np.array([1, 1 - .25 * deep_, 1]) if wall else np.array([1 - .5 * deep_, 1 - .4 * deep_, 1 - .5 * deep_])) + n * (lump * .55 + g.uniform(-.13, .06) - (.32 * deep_ if wall else 0)); u = np.cross(n, g.normal(size=3)); u = u / (np.linalg.norm(u) + 1e-9) + np.array([0, -.35, 0]) + n * g.uniform(.0, .5); u /= np.linalg.norm(u); s2 = np.cross(n + g.normal(size=3) * .35, u); s2 /= np.linalg.norm(s2) + 1e-9; m = np.cross(u, s2); m = m if m @ n > 0 else -m; L = g.uniform(.12, .24); wd = L * g.uniform(.20, .30); k = g.random(); c = np.array(q['hue']) * (1 - k) + np.array(q['dead']) * k if k > .45 else np.array(q['hue']) * g.uniform(.65, 1.35); c = c * (.55 + .55 * b) * g.uniform(.7, 1.25)
        put([p, p + u * L * .38 + s2 * wd + m * L * .10, p + u * L * .45 - m * L * .03, p + u * L * .38 - s2 * wd + m * L * .10, p + u * L - m * L * .22], np.array([n * .6 + m * .6] * 5), c, [(0, 1, 2), (0, 2, 3), (1, 4, 2), (2, 4, 3)])
    for i in range(q['hip']):
        p, n = skin(g.uniform(-1, 1), g.uniform(.1, .95)); p = p + n * g.uniform(.05, .14); r = g.uniform(.028, .045); o = np.array([(1, 0, 0), (-1, 0, 0), (0, 0, 1), (0, 0, -1), (0, 1.25, 0), (0, -1.25, 0)], float); put(p + o * r, o, (.40, .028, .022), [(4, 2, 0), (4, 1, 2), (4, 3, 1), (4, 0, 3), (5, 0, 2), (5, 2, 1), (5, 1, 3), (5, 3, 0)])
    V, N, C, F = map(np.concatenate, (V, N, C, F)); f = (np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]) * N[F].sum(1)).sum(1) < 0; F[f] = F[f][:, ::-1]; return V, N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9), C, F


def brush(name, q):
    """A thicket's paint: one small sheet of colours, a cell for each, with a vein and a stain in it."""
    from monsters import Image; g = np.random.default_rng(q['seed'] + 50); V, N, C, F = thicket(q); k = np.round(np.clip(C, 0, 1) ** .5 * 22).astype(int); uq, w = np.unique(k, axis=0, return_inverse=True); w = w.reshape(-1); G_ = int(np.ceil(len(uq) ** .5)); Z = 256; cell = Z // G_; B_ = np.zeros((Z, Z, 3), np.float32); O = np.zeros((Z, Z, 3), np.float32); O[...] = (1, .82, 0)
    for i, c in enumerate(uq): y, x = divmod(i, G_); t = np.linspace(-1, 1, cell); vein = 1 + .45 * np.exp(-(t / .12) ** 2)[None, :] - .25 * np.abs(t)[:, None]; B_[y * cell:(y + 1) * cell, x * cell:(x + 1) * cell] = ((c / 22) ** 2)[None, None] * (vein * (1 + g.normal(size=(cell, cell)) * .10))[..., None]
    j = np.arange(len(V)); UV = np.column_stack([(w % G_ + .5) * cell, (w // G_ + .5) * cell]) / Z + g.uniform(-.38, .38, (len(V), 2)) * cell / Z; h = q['h']; inside_ = np.clip(1 - (np.linalg.norm(V[:, [0, 2]] / (np.array(q['box'])[[0, 2]] / 2), axis=1)), 0, 1); ao = np.clip(.42 + V[:, 1] / h * .5 + g.uniform(-.12, .12, len(V)) - inside_ * .35, .12, 1)
    L = [F]; R = [[0, 3 * len(F)]]; big = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1); nc = sum(1 for _ in F[: (25 * 8 * 2)]); lf = np.arange(len(F))
    for share in (.55, .28): keep = np.sort(np.concatenate([lf[:nc], lf[nc:][np.repeat(g.random(len(lf[nc:]) // 4 + 1) < share, 4)[:len(lf[nc:])]]])); R.append([R[-1][0] + R[-1][1], 3 * len(keep)]); L.append(F[keep])
    T = dict(base=(Image.fromarray((np.clip(B_, 0, 1) ** (1 / 1.0) * 255).astype(np.uint8)), 86), orm=(Image.fromarray((O * 255).astype(np.uint8)).resize((32, 32)), 80), normal=(Image.new('RGB', (4, 4), (128, 128, 255)), 80)); n = len(V)
    I.write(name, V, N, UV, np.concatenate(L), np.ones((n, 1)), ['root'], {'root': np.zeros(3)}, T, height=round(h, 3), parents={'root': None}, ao=ao, lods=R, kind='prop', box=[[round(float(x), 3) for x in V.min(0)], [round(float(x), 3) for x in V.max(0)]]); return f'{name}: {len(F)} triangles, {os.path.getsize(os.path.join(FG.OUT, name + ".glb")) // 1024} KB'


def made(name):
    if 'canes' in MADE[name]: return brush(name, MADE[name])
    q = MADE[name]; grass = 'blades' in q; V, N, UV, F, sh, r, _ = (tuft if grass else rock)(name, q); n = len(V); h = float(np.ptp(V[:, 1]))
    if grass:
        from monsters import Image; I8 = lambda a, z: Image.fromarray((a * 255).astype(np.uint8)).resize((z, z), Image.LANCZOS); T = dict(base=(I8(sh[0], 128), 80), orm=(I8(sh[1], 32), 80), normal=(Image.new('RGB', (4, 4), (128, 128, 255)), 80)); ao = np.clip(.25 + V[:, 1] / h * 1.1, 0, 1); k = len(F); L = [[0, 3 * k], [0, 3 * (k * 5 // 8 // 16 * 16)], [0, 3 * (k * 3 // 8 // 16 * 16)]]
    else: T, ao = coat(V, N, UV, F, np.ones((n, 1)), np.zeros(n), ['root'], {'root': np.zeros(3)}, max(.7, h / 1.9), sh, r, r.get('size', 512)); F, L = levels(V, F, (.45, .18))
    I.write(name, V, N, UV, F, np.ones((n, 1)), ['root'], {'root': np.zeros(3)}, T, height=round(h, 3), parents={'root': None}, ao=ao, lods=L, leafy=1 if grass else 0, kind='prop', box=[[round(float(x), 3) for x in V.min(0)], [round(float(x), 3) for x in V.max(0)]]); return f'{name}: {L[0][1] // 3} triangles, {os.path.getsize(os.path.join(FG.OUT, name + ".glb")) // 1024} KB'


def make(name):
    if name in MADE: return made(name)
    f, h, tri, r = P[name]; m = fetch('bm/assets/game/landmarks/' + f); V, N, UV, F = m['V'], m['N'], m['UV'] % 1.0000001, m['F']; lo, hi = V.min(0), V.max(0); k = h / (hi[1] - lo[1]); V = (V - np.array([(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2])) * k
    F, _ = whole(V, F, .0006); u = np.unique(F); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); V, N, UV, F = V[u], N[u], UV[u], mp[F]; n = len(V); r = {'flay': 0, 'blood': .3, **r}
    T, ao = coat(V, N, UV, F, np.ones((n, 1)), np.zeros(n), ['root'], {'root': np.zeros(3)}, max(.7, h / 1.9), paper(m, S), r, r.get('size', 512)); F, L = levels(V, F, (.45, .2))
    I.write(name, V, N, UV, F, np.ones((n, 1)), ['root'], {'root': np.zeros(3)}, T, height=round(float(h), 3), parents={'root': None}, ao=ao, lods=L, kind='prop', box=[[round(float(x), 3) for x in V.min(0)], [round(float(x), 3) for x in V.max(0)]]); return f'{name}: {L[0][1] // 3} triangles, {os.path.getsize(os.path.join(FG.OUT, name + ".glb")) // 1024} KB'


if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor, as_completed; a = sys.argv[1:]; J = 2
    for k in ('--out', '--jobs'):
        if k in a: i = a.index(k); v = a[i + 1]; del a[i:i + 2]; FG.OUT, J = (os.path.abspath(v), J) if k == '--out' else (FG.OUT, int(v))
    with ProcessPoolExecutor(J) as ex:
        for q in as_completed({ex.submit(make, n): n for n in a or [*P, *MADE]}): print(q.result() if not q.exception() else ('BROKE', repr(q.exception())[:300]), flush=True)
