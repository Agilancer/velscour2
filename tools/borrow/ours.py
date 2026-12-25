"""Our own weapons that the critics found too clean, too sweet or too plain, gone over in the same spirit as the borrowed ones (finish.py): colours held back, creases filled, old blood in them, thin things made a little stouter, trophies added.

    ORIG=<folder of untouched GLBs> $PY tools/borrow/ours.py [name ...] [--out DIR]      always starts from the untouched file, so it never piles up; the untouched ones are the first versions in git

A recipe: tone ([(hue from, hue to, (r, g, b) or None, how much, times the lightness)], hues in degrees), sat, dark, blood (0..1), grime (0..1), glow (times), fat (m, along the normals), keep (loose crumbs under this share go), add (more parts, as in tools/forge/graft.py)."""
import os, sys
import numpy as np
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]
from tools.forge import forge as FG, graft as GR
from tools.forge.sdf import noise_points
import intake as I, finish as FN
from bring import raster, spread
from measure import pic
ORIG = os.environ.get('ORIG', os.path.join(ROOT, 'tools', 'tests', 'out', 'orig')); LUM = FN.LUM
VIOLET = (262, 345); INK = (.30, .16, .52)
SKULL = lambda y, k=.62, z=0, paint=None, **a: dict(f='g_gib_skull', keep=GR.above(.115), size=k, at=(0, y - .115 * k, z), paint=paint or GR.IVORY, **a)
R = {
    'w_jade_shield': dict(tone=[(70, 190, (.80, .84, .70), .72, .72)], sat=.8, blood=.55, grime=.7), 'w_sunburst_shield': dict(sat=.72, dark=.9, blood=.5, grime=.5, tone=[(190, 260, (.5, .42, .3), .9, .5)]), 'w_bastion_shield': dict(blood=.55, grime=.4, dark=.92), 'w_scale_shield': dict(sat=.8, tone=[(8, 50, (.62, .16, .10), .5, .8), (190, 260, (.3, .1, .08), .9, .4)], grime=.6, blood=.3), 'w_wyrmhead_shield': dict(tone=[(200, 260, (.3, .22, .18), .8, .7)], grime=.4, blood=.35),
    'w_rose_bow': dict(tone=[(300, 360, (.36, .06, .05), .92, .30), (0, 22, (.40, .07, .05), .35, .7)], dark=.9, fat=.0022, grime=.5, blood=.35), 'w_poacher_bow': dict(fat=.004, sat=.8, blood=.5, grime=.6), 'w_orchid_bow': dict(tone=[(280, 360, (.60, .42, .36), .8, .72)], dark=.86, fat=.0015, sat=.7, blood=.3, grime=.4), 'w_moon_bow': dict(blood=.3, grime=.3),
    'w_star_wand': dict(tone=[(*VIOLET, INK, .7, .42)], glow=.45, dark=.92, grime=.6, blood=.4), 'w_crescent_wand': dict(tone=[(*VIOLET, INK, .8, .28)], glow=.4, grime=.5, blood=.3), 'w_star_orb': dict(tone=[(*VIOLET, INK, .7, .5)], glow=.5, sat=.85, grime=.5), 'w_eclipse_orb': dict(tone=[(*VIOLET, INK, .45, .75)], glow=.6, grime=.4), 'w_orrery_wand': dict(tone=[(*VIOLET, INK, .6, .6)], glow=.6, dark=.92, grime=.6), 'w_violet_dagger': dict(tone=[(240, 345, INK, .75, .42)], blood=.6, grime=.5),
    'w_ink_wand': dict(grime=.3, blood=.4, add=[SKULL(.335, .80)]), 'w_ember_staff': dict(dark=1.12, blood=.2, tone=[(5, 45, (.80, .66, .48), .35, 1.15)]), 'w_lotus_staff': dict(tone=[(28, 60, (.50, .38, .24), .75, .62)], blood=.6, grime=.7), 'w_ring_staff': dict(tone=[(28, 60, (.50, .38, .24), .7, .68)], blood=.45, grime=.7, keep=.004), 'w_atlas_staff': dict(tone=[(28, 60, (.48, .36, .24), .5, .75)], blood=.6, grime=.7), 'w_dragon_staff': dict(blood=.5, grime=.7, dark=.92), 'w_compass_staff': dict(blood=.35, grime=.5),
    'w_mask_staff': dict(blood=.6, grime=.7, sat=.8, dark=.92), 'w_turquoise_staff': dict(sat=.75, blood=.45, dark=1.08, grime=.3), 'w_ivory_crook': dict(tone=[(15, 60, (.72, .62, .46), .3, .82)], blood=.55, grime=1.), 'w_bone_wand': dict(blood=.55, grime=.8, dark=.92),
    'w_gate_lance': dict(blood=.8, grime=.7, dark=.92, add=[dict(f='g_gib_heart', size=1.5, at=(0, 1.22, 0))]), 'w_siege_lance': dict(blood=.7, grime=.6, dark=1.12, sat=.7), 'w_thorn_lance': dict(blood=.55, dark=1.12), 'w_ochre_lance': dict(blood=.4, grime=.5, sat=.75), 'w_tower_lance': dict(blood=.4, grime=.4), 'w_light_lance': dict(sat=.65, dark=.85, blood=.35, grime=.6, tone=[(30, 65, (.70, .56, .36), .4, .85)]),
    'w_copper_rang': dict(blood=.9, grime=.9, sat=.7, dark=.85), 'w_storm_rang': dict(tone=[(120, 200, (.10, .17, .15), .75, .55), (30, 60, (.42, .34, .24), .6, .75)], blood=.7, grime=.7), 'w_hawk_rang': dict(blood=.8, grime=.5), 'w_steel_rang': dict(blood=.8, dark=1.08), 'w_moon_rang': dict(blood=.5, grime=.4, sat=.8),
    'w_bear_idol': dict(blood=.95, grime=.9, dark=.88), 'w_mask_idol': dict(blood=.5, grime=.5, sat=.8), 'w_war_drum': dict(tone=[(255, 350, (.62, .50, .38), .8, 1.1)], blood=.8, grime=.6, sat=.8), 'w_nunchaku': dict(blood=.6, grime=.5), 'w_bubbling_mace': dict(dark=1.06, blood=.5, grime=.3, tone=[(195, 265, (.20, .20, .16), .5, .8)]),
    'w_nail_mace': dict(blood=.9, dark=1.08), 'w_star_mace': dict(blood=.8, dark=1.12), 'w_bone_mace': dict(blood=.8), 'w_chapel_mace': dict(blood=.4, grime=.4, tone=[(200, 260, (.2, .16, .14), .8, .6)]), 'w_nail_sword': dict(blood=.7, tone=[(200, 260, (.25, .2, .18), .7, .7)]), 'w_rib_blade': dict(blood=.6, tone=[(200, 260, (.45, .42, .38), .6, .9)]),
    'w_night_katana': dict(blood=.7, dark=1.35, fat=.0008), 'w_oni_katana': dict(blood=.5, dark=1.15), 'w_glass_rapier': dict(fat=.0022, blood=.6, dark=1.1), 'w_rose_rapier': dict(fat=.0016, blood=.5, dark=1.25), 'w_black_dagger': dict(blood=.8, dark=1.25), 'w_kris_dagger': dict(blood=.6, tone=[(10, 50, (.50, .48, .46), .5, 1.1)]),
    'w_sutra_tome': dict(tone=[(30, 65, (.34, .17, .10), .7, .6)], blood=.9, grime=.8), 'w_star_tome': dict(blood=.6, grime=.7, sat=.8), 'w_map_tome': dict(blood=.4, grime=.4), 'w_leather_quiver': dict(blood=.7, grime=.5, dark=1.1), 'w_powder_pistol': dict(tone=[(28, 60, (.42, .34, .26), .6, .68)], blood=.4, grime=.7), 'w_sky_spear': dict(blood=.8, grime=.5), 'w_bell_spear': dict(blood=.5, grime=.5), 'w_moth_lantern': dict(keep=.004, blood=.5, grime=.5, dark=.95), 'w_rose_chalice': dict(blood=.6, tone=[(200, 280, (.2, .18, .18), .8, .8)]), 'w_harp_lute': dict(blood=.4, grime=.5, tone=[(190, 260, (.36, .27, .18), .8, .7)]),
}


def retouch(name, r):
    m = I.load(os.path.join(ORIG, name + '.glb')); V, N, UV, F, G, mat = m['V'], m['N'], m['UV'], m['F'], m['G'], m['mat']; ex = next((q['extras'] for q in G.g['nodes'] if 'extras' in q), {}); L = ex['lods']; F0 = F[:L[0][1] // 3]; p = mat['pbrMetallicRoughness']; at = lambda k, d=1.: r.get(k, d)
    arr = lambda t, S: np.asarray(pic(G, t).convert('RGB').resize((S, S), Image.LANCZOS)).astype(np.float32) / 255; S = pic(G, p['baseColorTexture']).width; B, O, NM = arr(p['baseColorTexture'], S), arr(p['metallicRoughnessTexture'], S), arr(mat['normalTexture'], S); E = arr(mat['emissiveTexture'], S) if 'emissiveTexture' in mat else None
    T = FG.Model._tangents(V, N, UV, F0); q, k = raster(UV, F0, np.column_stack([V, N, T, I.ambient(V, N, F0, .25)]).astype(float), S); P = q[..., :3]; n = NM * 2 - 1; Nl = q[..., 3:6] / (np.linalg.norm(q[..., 3:6], axis=-1, keepdims=True) + 1e-9); Tl = q[..., 6:9]; H = Tl * n[..., :1] + np.cross(Nl, Tl) * np.sign(q[..., 9:10]) * n[..., 1:2] + Nl * np.maximum(n[..., 2:], .2); H /= np.linalg.norm(H, axis=-1, keepdims=True) + 1e-9; ao = np.where(k, q[..., 10], 1)
    step = lambda a, lo, hi: (lambda t: t * t * (3 - 2 * t))(np.clip((a - lo) / (hi - lo), 0, 1)); idx = np.where(k); pp = P[idx]
    def noise(f, seed=0, o=3, st=(1, 1, 1)): a = np.zeros((S, S), np.float32); a[idx] = noise_points(np.ascontiguousarray(pp * np.array(st)), 0, float(f), float(seed), o); return a
    b, px = FN.bends(P, H, k); k1, k2 = FN.inside(b, k, 1.) * px * 2.2, FN.inside(b, k, 2.6) * px * 5; L0 = B @ LUM; low = FN.inside(L0, k, 5.); dark = step((low - L0) / (low + .05), .10, .55); crease = np.clip(step(-k1, .10, .6) * .6 + step(-k2, .10, .6) * .8 + dark * .8, 0, 1.2); lm = FN.inside(L0, k, 1.)
    # colours: named hues change, the rest calms down
    mx, mn = B.max(-1), B.min(-1); d = mx - mn + 1e-6; h = np.where(mx == B[..., 0], (B[..., 1] - B[..., 2]) / d, np.where(mx == B[..., 1], 2 + (B[..., 2] - B[..., 0]) / d, 4 + (B[..., 0] - B[..., 1]) / d)) * 60 % 360; s = d / (mx + 1e-3); C = B.copy()
    for a, z, c, amt, lt in r.get('tone', ()):
        w = step(np.minimum((h - a) / 12 + .5, (z - h) / 12 + .5), 0, 1) * step(s, .10, .26); w = FN.inside(w, k, .8)[..., None]; c = np.array(c, float); c = c / (c @ LUM); C = C * (1 - w) + w * (C * (1 - amt) + L0[..., None] * c * amt) * lt
        if E is not None: e = E @ LUM; E = E * (1 - w) + w * (E * (1 - amt) + e[..., None] * c * amt)
    l = (C @ LUM)[..., None]; C = (l + (C - l) * at('sat')) * at('dark'); R_, M = O[..., 1].copy(), O[..., 2].copy(); big = noise(7, 3); V0, Ht = V[:, 1].min(), np.ptp(V[:, 1]); Y = (P[..., 1] - V0) / Ht
    g = np.clip(crease * .75 + step(1 - ao + big * .25, .25, .8) * .6, 0, 1) * at('grime', .0); C = C * (1 - g[..., None] * .62) + np.array([.050, .036, .024]) * g[..., None] * .62; R_ += (.74 - R_) * g * .6; M *= 1 - .5 * g
    bl = at('blood', 0.)
    if bl > 0:                                                             # as on the borrowed ones: in the creases near the business end, and thin runs down from there
        sh = 'shield' in name or 'buckler' in name or np.ptp(V[:, 0]) > .55 * Ht; nb = lambda *w: noise(*w) * 2.2; top = step(Y + big * .45, .55, 1.0) if not sh else step(big * 1.6 + nb(3, 21) * .7, -.1, .8); runs = step(nb(34, 15, 2, (1, .10, 1)) + nb(90, 16, 2, (1, .16, 1)) * .35 + top * .70 - .52, .05, .20); pool = step(crease * .9 + nb(15, 17) * .35 + top * .70 - .72, 0., .30); fleck = step(nb(75, 18, 2) + nb(13, 19) * .6 + top * .45 - .74, 0, .10); q = np.clip(np.maximum.reduce([runs * .9, pool, fleck * .8]) * min(1.2, bl * 1.35), 0, 1); wet = pool * step(bl, .5, 1.) * .8; v = (.72 + .5 * np.clip((L0 - low) / (low + .05), -.6, .8))[..., None]
        C = C * (1 - q[..., None] * .88) + np.array([.33, .028, .020]) * v * q[..., None] * .88; M *= 1 - .9 * q; R_ += (.50 - R_) * q * .7 - .16 * wet
        if E is not None: E = E * (1 - .7 * q[..., None])
    c = np.clip(C, 0, 1); fill = lambda a: spread(a, k); sh = FN.sheets(dict(base=fill(c), orm=fill(np.dstack([O[..., 0], np.clip(R_, .14, .95), np.clip(M, 0, 1)])), normal=NM, **(dict(emissive=fill(np.clip(E * at('glow'), 0, 1))) if E is not None else {})), S)
    if 'fat' in r:                                                         # the same step for every copy of a point, or the seams would open
        _, w = np.unique(np.round(V / 2e-5).astype(np.int64), axis=0, return_inverse=True); w = w.reshape(-1); a = np.zeros((w.max() + 1, 3)); np.add.at(a, w, N); a /= np.linalg.norm(a, axis=1, keepdims=True) + 1e-9; V = V + a[w] * r['fat']
    if 'keep' in r: from bring import whole; F0 = whole(V, F0, r['keep'])[0]; F, L = FN.levels(V, F0)
    keep = {x: y for x, y in ex.items() if x in ('kind', 'box')}; I.write(name, V, N, UV, F, np.ones((len(V), 1)), ['root'], {'root': np.zeros(3)}, sh, height=round(float(Ht), 3), parents={'root': None}, lods=L, **keep)
    if 'add' in r: GR.graft(name, [dict(f=os.path.join(FG.OUT, name)), *r['add']])
    return name


def job(n): return retouch(n, R[n])


if __name__ == '__main__':
    import multiprocessing as mp; a = sys.argv[1:]; os.environ.setdefault('NUMBA_NUM_THREADS', '1')
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); os.makedirs(FG.OUT, exist_ok=True); del a[i:i + 2]
    with mp.get_context('fork').Pool(2) as Q:
        for n in Q.imap_unordered(job, a or list(R)): print(n, flush=True)
