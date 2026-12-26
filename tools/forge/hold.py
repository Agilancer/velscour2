"""What is stiff belongs to one bone, and nobody wears his coat on his knees: python tools/forge/hold.py [--dry] names...
The rigging of a generated body gives every point to the bones that are near. So a stone beam bends between five bones, a cage is pulled along by the arms, a fur collar nods with the head, a jacket walks with the thighs.
First what holds for everybody (the thigh ends at the hips), then what is said here for one body (RULES). After it: tools/forge/part.sh <names>, which cuts what is still fused between two things, mends and measures.
python tools/forge/hold.py free webs.json   cuts a limb (never the neck) out of the load it is fused to (webs.json from tools/tests/webs.mjs), for those with a stiff load.
The far levels stand on the same places as the near one and are changed with it. Nothing is added or taken away here, only weights."""
import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from part import Skin, axis


def ease(x, a, b): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)                                    # 0 at a, 1 at b


class Hold(Skin):
    def __init__(s, n):
        super().__init__(n); s.P = np.zeros((s.N, 3)); s.P[s.w] = s.V; s.h = np.ptp(s.V[:, 1]); s.X0 = s.X.copy(); s.x, s.y, s.z = s.P.T
    def i(s, *b): return [s.bn.index(q) for q in b if q in s.bn]
    def pos(s, b): return s.at[s.bn.index(b)]
    def give(s, m, frm, to):
        """What the bones `frm` hold of the points goes to `to` ({bone: share}), as far as m (0..1) says. frm None: everything."""
        j = s.i(*frm) if frm else list(range(len(s.bn))); m = np.asarray(m, float); part = s.X[:, j] * m[:, None]; s.X[:, j] -= part; g = part.sum(1)
        for b, k in to.items(): s.X[:, s.bn.index(b)] += g * k
    def off(s, a, b): return axis(s.P, s.pos(a), s.pos(b))


def waist(s):
    """The thigh ends where the leg ends: above the joint its share goes to the hips, higher up to the spine."""
    for L in 'LR':
        y = s.pos('thigh' + L)[1]; s.give(ease(s.y, y + .012 * s.h, y + .055 * s.h) * (1 - ease(s.y, s.pos('spine')[1], s.pos('spine')[1] + .06 * s.h)), ['thigh' + L, 'shin' + L], {'hips': 1}); s.give(ease(s.y, y + .012 * s.h, y + .055 * s.h), ['thigh' + L, 'shin' + L], {'spine': 1})


def lintel(s):                                                                                                               # the beam is one stone; the face before it is the head's, the rags at its ends hang on it
    face = ease(s.z, .36, .44) * (1 - ease(np.abs(s.x), .50, .62)) * (1 - ease(s.y, 4.36, 4.46)); beam = ease(s.y, 3.60, 3.70); s.give(beam * (1 - face), None, {'chest': 1}); s.give(beam * face, None, {'head': 1}); s.give(np.ones(s.N), ['clavL', 'clavR'], {'chest': 1})
    for L in 'LR': s.give(ease(s.off('arm' + L, 'fore' + L), .30, .36) * (s.y > 2.70), ['arm' + L, 'clav' + L, 'fore' + L], {'chest': 1}); s.give((s.off('arm' + L, 'fore' + L) < .30) & (s.y < 3.60) & (np.abs(s.x) > .60), ['chest', 'clav' + L, 'spine'], {'arm' + L: 1})


def cage(s):                                                                                                                 # lattice and load are one basket on his back; his skull looks out of it, his arms come out below
    skull = ease(s.z, .30, .36) * (1 - ease(np.abs(s.x), .15, .20)) * ease(s.y, 1.26, 1.34) * (1 - ease(s.y, 1.80, 1.86)); arm = np.zeros(s.N)
    for L in 'LR': arm = np.maximum(arm, 1 - ease(s.off('fore' + L, 'hand' + L), .062, .085)); s.give(1 - ease(s.off('fore' + L, 'hand' + L), .062, .085), ['arm' + L, 'clav' + L, 'spine', 'chest'], {'fore' + L: 1})
    arm = np.where(s.y < .98, 1, arm); up = ease(s.y, .98, 1.05); s.give(up * (1 - arm) * (1 - skull), None, {'spine': .5, 'chest': .5}); s.give(up * skull, None, {'head': 1})


def bells(s):                                                                                                                # ribs and bells are a fan on his back, not on his arms and not on his neck
    face = ease(s.z, .17, .23) * (1 - ease(np.abs(s.x), .15, .20)); s.give(1 - face, ['head', 'neck'], {'chest': 1}); s.give(np.ones(s.N), ['clavL', 'clavR'], {'chest': 1})
    for L in 'LR': s.give(ease(s.off('arm' + L, 'fore' + L), .055, .080) * ease(s.off('fore' + L, 'hand' + L), .05, .07), ['arm' + L, 'clav' + L, 'fore' + L], {'chest': 1}); s.give(ease(s.off('thigh' + L, 'shin' + L), .15, .19), ['thigh' + L], {'hips': 1})


def collar(a, b, lo=None):
    def f(s): m = 1 - ease(s.z, a, b); m = m if lo is None else np.maximum(m, 1 - ease(s.y, *lo)); s.give(m, ['head', 'neck'], {'chest': 1})
    return f


RULES = dict(lintel_god=lintel, wicker_porter=cage, bell_acolyte=bells, hookjaw=collar(.12, .22), root_crawler=collar(.10, .18, (1.44, 1.50)))


def hold(n, dry=False):
    s = Hold(n); waist(s); f = RULES.get(n); f and f(s); s.X = np.clip(s.X, 0, None); s.X /= np.maximum(s.X.sum(1, keepdims=True), 1e-9); d = np.abs(s.X - s.X0).sum(1) / 2; m = d > .004
    if not dry and m.any(): s.put(s.X, m); s.save(s.G.g['asset'].get('generator', '').endswith('*'))
    return f'{n}: {100 * m.mean():.0f}% of the points changed hands, {100 * d.mean():.0f}% of the weight'


def free(n, faces):
    """A limb and the stiff load it is fused to come apart: of the torn triangles those go that have corners on both, and in the far levels their likes close by. The hole lies in the shoulder, under the load."""
    s = Hold(n); T = np.array(faces, float).reshape(-1, 4); g = np.stack([s.X[:, s.side == k].sum(1) for k in range(5)] + [s.X[:, s.side == 5].sum(1)], 1); who = g.argmax(1); f = who[s.w[s.F]]; span = (f[:, 0] != f[:, 1]) | (f[:, 1] != f[:, 2]) | (f[:, 0] != f[:, 2])
    bad = {tuple(sorted(map(int, t[:3]))) for t in T}; hit = np.array([tuple(k) in bad for k in np.sort(s.F, 1).tolist()]); a, k = s.ex['lods'][0]; L = np.zeros(len(s.F), bool); L[a // 3:(a + k) // 3] = True; R = s.near(faces, 1); out = np.where(span & (hit | ~L & R[s.w[s.F]].all(1)))[0]
    s.drop(out); s.save(True); return f'{n}: {int((span & hit).sum())} of {len(T)} torn triangles cut out, {len(out)} with the far levels'


if __name__ == '__main__':
    dry = '--dry' in sys.argv
    if 'free' in sys.argv:
        import json; D = json.load(open(sys.argv[2])); [print(free(n, D[n]), flush=True) for n in D if D[n]]; sys.exit()
    for n in [a for a in sys.argv[1:] if not a.startswith('--')]: print(hold(n, dry), flush=True)
