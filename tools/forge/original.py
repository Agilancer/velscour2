"""original.py [names] [from=<folder>]: a helmet as it was sculpted, for mixed gear too. (The owner, 1 January 2027: "grab the original helmet models for everything and actually use THAT", and of hair on them: "If it's sculpted into it, it's fine.")
recast.py had pressed what flows from these helmets flat, put domes on them or mirrored one half. The whole suit as it was made still lies in every file (extras.whole), so nothing is fetched: what belongs to the head there is the helmet, with the locks that hang from it.
Run it after recast.py / under.py / loose.py, never before. Afterwards pack.py --check, skins.py, and look: node tools/review/mixes.js"""
import os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [os.path.join(ROOT, 'tools', 'forge'), os.path.join(ROOT, 'tools', 'rig')]
import numpy as np, hale, zones

NAMES = ['necromancer_indexer', 'necromancer_vertebral', 'totem_master_maskbearer', 'totem_master_spiritwing', 'totem_master_riverbark', 'totem_master_hivefather', 'totem_master_standingstone', 'dragon_knight_wyrmpriest', 'dragon_knight_furnaceheart', 'barbarian_brokenchains', 'barbarian_icebreaker', 'carrion_witch_gravelace']
HANG = {'totem_master_riverbark': .40, 'totem_master_hivefather': .40, 'totem_master_standingstone': .40, 'barbarian_brokenchains': .45, 'barbarian_icebreaker': .45, 'carrion_witch_gravelace': .5, 'dragon_knight_furnaceheart': .2, 'necromancer_indexer': .1}          # how far under the neck (metres of a man) something that flows from the helmet may hang

LOOSE = {'totem_master_maskbearer', 'totem_master_standingstone'}


def restored(s, name):
    o, S = s.at['neck'], s.s; head = s.w('head'); q = zones.weld(s)[1]; place = lambda T: [tuple(sorted(map(tuple, t))) for t in np.round(s.V[T] / 2e-4).astype(int)]; paint = lambda T: [tuple(sorted(map(tuple, t))) for t in s.A['TEXCOORD_0'][T].astype(int)]; out = []; say = []
    for c, w in (('cuts', 'whole'), ('cutsLow', 'wholeLow')):
        L = {k: s.tri(r) for k, r in s.X[c].items()}; W = s.tri(s.X[w]); pw = place(W); mine = head[W].mean(1) > .5; worn = set(place(np.concatenate([F for k, F in L.items() if k != 'helm' and len(F)]))); free = np.array([p not in worn for p in pw]); now = set(place(L['helm'])); had = np.array([p in now for p in pw])
        take = (mine | had) & free; x, y, z = ((s.V[W].mean(1) - o) / S).T
        if name in HANG:                                                                         # what flows on downwards from it, skin to skin
            may = free & (y > -HANG[name]) & (z < .10) & (np.abs(x) < .24) & ((y > -.02) | (z < -.06) | (np.abs(x) > .07))
            for _ in range(60):
                on = np.zeros(q.max() + 1, bool); on[q[W[take]]] = True; more = may & ~take & on[q[W]].any(1)
                if not more.any(): break
                take |= more
        if name in LOOSE:                                                                        # scraps of a shoulder or a back that only the head's bone holds
            T = np.where(take)[0]; i = zones.islands(q, W[T]); n = np.bincount(i); take[T[(n[i] < n.max() * .12)]] = False
        if name == 'totem_master_standingstone': k = s.col[W].mean(1); take &= ~((np.abs(x) > .09) & (y < .17) & (k[:, 1] > 1.12 * k[:, 0]))          # the glowing edge of a shoulder
        known, uw = set(pw), set(paint(W)); H = L['helm']; ph, uh = place(H), paint(H); cy = (s.V[H].mean(1) - o)[:, 1] / S; keep = np.array([p not in known and u not in uw for p, u in zip(ph, uh)]) & (cy < .09)          # what closes the neck stays; domes and pressed copies go
        L['helm'] = np.concatenate([W[take], H[keep]]); out.append(L); say.append(f'{len(H)} -> {take.sum()} + {keep.sum()}')
    return out, say


if __name__ == '__main__':
    K = dict(a.split('=') for a in sys.argv[1:] if '=' in a)
    for n in [a for a in sys.argv[1:] if '=' not in a] or NAMES:
        s = hale.Suit(os.path.join(K.get('from', hale.OUT), n + '.glb'), n); L, say = restored(s, n); hale.save(s, {'cuts': (s.tri(s.X['whole']), L[0]), 'cutsLow': (s.tri(s.X['wholeLow']), L[1])}, os.path.join(hale.OUT, n + '.glb')); print(n, 'near', say[0], ' far', say[1], flush=True)
