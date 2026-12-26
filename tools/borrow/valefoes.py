"""What was taken from the sister game for the Vale's new places, and what was done to it (the recipe's words: tools/borrow/monsters.py). Numbers: src/data/vale.js; motion: src/anim/vale.js.

    . tools/meshy/env.sh; $PY tools/borrow/valefoes.py [name ...]"""
import os, sys
sys.path[:0] = [os.path.dirname(os.path.abspath(__file__))]
import monsters
from brood import H
SPEAR = 'v_thornspear'
FOES = {
    # ---- Thornwood Barrow: a wedding party that was closed in with the king, and what grew through them
    'barrow_wight': dict(f='dawn_bogking', h=1.98, sat=.55, light=1.02, hue=((1.0, 1.02, .82), .35), land=('moss', .20), blood=.3, build={'shin': (.95, 1.08), 'fore': (1, 1.12), 'hand': 1.12, 'neck': (1, 1.25)}, add=[H('w_drowned_blade', 1.45), (SPEAR, 'chest', (.10, -.10, -.10), (-34, 20, -30), .95, 800)]),
    'thorn_hound': dict(f='dawn_mouldfang', h=1.72, sat=.35, light=.86, hue=((1.02, 1., .84), .55), land=('moss', .16), flay=.12, blood=.9, build={'head': 1.12, 'arm': (1, 1.12), 'fore': (1, 1.22), 'hand': (1.1, 1.2), 'thigh': (1, .86), 'shin': (.95, .92)}, add=[(SPEAR, 'chest', (x, y, -.12), (-a, 0, -x * 160), l, 700) for x, y, a, l in ((-.10, -.05, 40, .95), (.10, -.08, 52, .9), (0, -.30, 74, .85))]),
    'briar_knight': dict(f='dawn_rider', h=2.12, sat=.5, light=1.0, land=('moss', .22), blood=.5, build={'chest': 1.08, 'fore': 1.12, 'hand': 1.12, 'neck': (1, 1.15)}, add=[H('w_thorn_lance', 2.4), (SPEAR, 'chest', (.12, -.20, -.06), (-18, 30, -26), 1.25, 900), (SPEAR, 'chest', (-.12, -.22, -.04), (-12, 80, 24), 1.05, 700), ('t_gravestone', 'foreL', (.02, -.40, .12), (0, 14, 0), .95, .6)]),
    'veil_maid': dict(f='possessed_woman_2', h=1.80, sat=.45, light=.92, hue=((1.02, 1., .92), .35), land=('moss', .16), blood=.7, build={'neck': (1, 1.3), 'fore': (.92, 1.18), 'hand': (1, 1.3)}, add=[]),
    'cup_bearer': dict(f='possessed_man_1', h=1.86, sat=.55, light=1.0, land=('moss', .18), flay=.10, blood=.8, build={'neck': (1, 1.25), 'fore': (.95, 1.12), 'hand': (1.05, 1.15), 'shin': (.94, 1.05)}, add=[H('w_silver_chalice', .50, 'R', (0, 0, 0)), (SPEAR, 'chest', (-.06, -.12, -.06), (-26, 40, 30), 1.0, 800), (SPEAR, 'armL', (0, -.02, 0), (0, 0, -96), .62, 400)]),
    'thicket_man': dict(f='dawn_kelp', h=2.55, sat=.30, light=.80, hue=((1.18, 1., .72), .75), land=('moss', .30), blood=.45, build={'arm': 1.12, 'fore': (1.2, 1.12), 'hand': (1.3, 1.25), 'chest': 1.12, 'head': .9}, add=[(SPEAR, 'chest', (x, -.05, -.10), (-22, a, -x * 170), l, 900) for x, a, l in ((-.16, 0, 1.5), (.16, 70, 1.35), (0, 140, 1.7))]),
    'barrow_bridegroom': dict(f='legend_leadingman', h=3.3, sat=.52, light=1.0, hue=((1.02, 1., .90), .22), land=('moss', .20), blood=.55, build={'arm': (.96, 1.14), 'fore': (.96, 1.26), 'hand': (1.1, 1.42), 'neck': (1, 1.35), 'shin': (.94, 1.06)}, add=[('v_thorncrown', 'head', (0, .10, -.01), (-6, 0, 0), .52, 1700), *[(SPEAR, 'chest', (x, -.16, -.08), (-a, y, -x * 190), l, 850) for x, a, y, l in ((-.15, 26, 0, 1.25), (.15, 30, 60, 1.35), (-.05, 48, 120, 1.05), (.07, 12, 200, 1.5))], H('w_thorn_lance', 2.9)]),
}
def veiled(r):
    """The veil is cut on the head that wears it: laid over the finished body, then hung there, the cap on the head and the rest on the shoulders."""
    import numpy as np, valebook, intake; V, N, UV, F, W, kind, bn, at, s, *_ = plain('veil_maid', {**r, 'add': ()}); keep = monsters.FG.OUT; monsters.FG.OUT = os.path.join(monsters.ROOT, 'assets', 'models'); print(valebook.veil(V, at, s)[1]); m = intake.load(os.path.join(monsters.FG.OUT, 'v_veil.glb')); monsters.FG.OUT = keep; v = m['V']; lo, hi = v.min(0), v.max(0)
    return {**r, 'add': [('v_veil', 'head', tuple((np.array([(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2]) - at['head']) / s), (0, 0, 0), float((hi - lo).max()), 5200)]}
plain = monsters.gather
def gather(name, r):
    q = plain(name, r)
    if name == 'veil_maid' and r.get('add'):
        import numpy as np; V, W, kind, bn, at, s = q[0], q[4], q[5], q[6], q[7], q[8]; i = np.where(kind > .5)[0]; k = np.clip((V[i, 1] - at['neck'][1] - .02 * s) / (.14 * s), 0, 1); W[i] = 0; W[i, bn.index('head')] = k; W[i, bn.index('chest')] = 1 - k
    return q
monsters.gather = gather
def job(n): return monsters.make(n, veiled(FOES[n]) if n == 'veil_maid' else FOES[n])
if __name__ == '__main__':
    a = sys.argv[1:]
    if '--out' in a: i = a.index('--out'); monsters.FG.OUT = os.path.abspath(a[i + 1]); del a[i:i + 2]
    from concurrent.futures import ProcessPoolExecutor, as_completed; import multiprocessing as mp
    with ProcessPoolExecutor(2 if len(a) != 1 else 1, mp_context=mp.get_context('fork')) as ex:
        for q in as_completed({ex.submit(job, n): n for n in a or list(FOES)}): print(q.result() if not q.exception() else ('BROKE', repr(q.exception())[:300]), flush=True)
