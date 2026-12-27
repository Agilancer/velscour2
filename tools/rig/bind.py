"""No scrap of cloth flies by itself: pieces of a suit that hung on the wrong bone are hung on what they grow from.

    python tools/rig/bind.py [model ...] [--try] [out=folder] [from=folder]        # no name: every suit in BIND; --try: says what it would do and writes nothing; out=, from=: writes and reads there and not in assets/models

rerig.py gives every point of a skirt to the leg or to the cloth by its place alone. Where a rag lies half on the thigh and half on the tail, the two halves part when he walks: a leaf hangs in the air beside the leg, a strip stands up like a plank, a sheet is stretched from
the knee to the tail. In the coarse figure (phones, shadows) the thin neck such a rag hung by is often gone as well, and then nothing at all holds it. So, for the suits named in BIND, piece by piece. A piece is found by its place in the pose it was built in (metres: x to his
left, y up, z forward) and by the bones that hold it now (`on`), never by the numbers of its points:
  one, loose  of what lies there only the largest patch; only what hangs together with nothing else in the fine figure
  to          the bone, or the shares of bones, that hold it from now on. One set for the whole piece: it stays as stiff as it is and where it belongs
  share, fade it takes only so much of that; from one height up to another it takes less and less, and above it keeps what it had
  hang        (low, high, share) a rag on a raised thigh hangs down as cloth does: under `low` the thigh has only this share of it and the pelvis the rest, over `high` the thigh has all
  up          raised by so many metres, so that it touches the hem it hung under
  cut, least  the triangles from it to what those bones hold (by more than `least`) are opened: the seam between two pieces that go different ways. Without `to`: only that
  drop        coarse triangles only: a crumb that thinning left hanging on nothing is left out. The fine figure keeps it
  fill        a hole that thinning left in the coarse figure: the fine triangles there that no coarse surface covers and that look this way are laid into places of coarse triangles without a surface
  n           so many points (fill: triangles) of the fine figure it has. If it is not so (another build of the suit, or bound already) the suit is left alone
Fine and coarse triangles use the same points, so a new weight cures both. Opened triangles stay in their places without a surface and everything else stays byte for byte: the file keeps its length (relief.json and snips.json know a model by it).
AFTER rerig.py HAS BUILT SUCH A SUIT ANEW, OR tools/forge/coarse.py ITS COARSE TRIANGLES, THIS HAS TO BE RUN AGAIN. Then tools/tests/webs.mjs, and look: tools/review/bench.mjs."""
import os, sys, numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import glb
from rerig import read, ease
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/models')
CRUMB = 16                                                                                # a piece of fewer triangles than this is none
NEAR = .012                                                                                # the coarse surface may lie so many metres off the fine one
BIND = {
    'gunner_powdermaster': [
        dict(what='scrap under the left hem', n=175, x=(.21, .37), y=(.34, .525), z=(.07, .23), on='shin', loose=1, to=dict(thighL=.25, shinL=.75), up=.035),
        dict(what='sheet from the thigh to the tail, left', n=157, x=(.25, .37), y=(.62, .90), z=(-.07, .07), on='sk', cut='thigh', least=.5),
    ],
    'necromancer_archivist': [
        dict(what='leaf at the right hip', n=152, x=(-.36, -.24), y=(.60, .86), z=(-.065, .08), on='sk', one=1, to='thighR', cut='sk'),
        dict(what='rag at the left knee', n=191, x=(.265, .38), y=(.43, .695), z=(-.01, .10), on='shin thigh', one=1, to=dict(thighL=.9, shinL=.1)),
        dict(what='front edge of the tail, right', n=247, x=(-.37, -.28), y=(.28, .60), z=(-.08, .045), on='sk', to=dict(sk5c=.5, sk6c=.5)),
        dict(what='crumb of the hem, far away', n=17, x=(-.35, -.33), y=(.405, .435), z=(.015, .035), on='sk', drop=1),
    ],
    'boomerang_knight_falconer': [
        dict(what='pale feathers and tassel, left', n=583, x=(.143, .4), y=(.44, .80), z=(-.2, .1), on='sk', to='thighL', cut='sk', hang=(.45, .66, .5)),
        dict(what='pale feathers and tassel, right', n=554, x=(-.4, -.163), y=(.44, .80), z=(-.2, .1), on='sk', to='thighR', cut='sk', hang=(.45, .66, .5)),
        dict(what='pale leaf beside the tail, far away', n=36, x=(.09, .142), y=(.725, .80), z=(-.17, -.13), on='sk', drop=1),
        dict(what='teal scrap over the right knee, far away', n=74, x=(-.27, -.16), y=(.57, .65), z=(-.15, -.09), on='sk', drop=1),
    ],
    'totem_master_carver': [
        dict(what='shards of the cloak', n=619, x=(.16, .36), y=(1.0, 1.36), z=(-.26, -.10), on='arm fore', to='spine', cut='fore', least=.5, fade=(1.14, 1.34)),
    ],
    'death_knight_honourguard': [
        dict(what='wire from the left knee to the tail', n=87, x=(.29, .38), y=(.50, .72), z=(-.05, .04), on='sk', cut='thigh shin', least=.5),
        dict(what='wire beside the right calf, far away', n=76, x=(-.37, -.29), y=(.51, .68), z=(-.115, -.035), on='sk', drop=1),
    ],
    'bard_tragedian': [
        dict(what='pale strip in front', n=381, x=(-.045, .135), y=(.38, 1.05), z=(.14, .23), on='sk0 sk1', to='thighL', share=.8, fade=(.66, 1.0)),
    ],
    'ranger_poacher': [
        dict(what='slit in the cloak under the right shoulder blade', n=249, x=(-.22, .13), y=(.50, 1.32), z=(-.24, -.05), fill=(0, 0, -1)),
        dict(what='its lining behind the slit', n=103, x=(-.21, -.09), y=(.86, 1.32), z=(-.12, -.02), fill=(0, 0, 1)),
    ],
}

def pieces(t, n):
    """To which piece each of these triangles belongs (t: the places of its corners), and how many every piece has."""
    g = connected_components(coo_matrix((np.ones(len(t) * 2), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (n, n)), directed=False)[1][t[:, 0]]; return g, np.bincount(g)

def bare(P, F, C):
    """Which of these fine triangles have no coarse surface over them: none within NEAR that looks the same way."""
    def face(T): v = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); l = np.linalg.norm(v, axis=1); return v / (l[:, None] + 1e-12), l / 2
    n, a = face(C); C, n, a = C[a > 1e-12], n[a > 1e-12], a[a > 1e-12]; k = np.repeat(np.arange(len(C)), np.maximum(1, (a / 1.8e-5).astype(int))); r = np.random.default_rng(0).random((len(k), 2)); o = r.sum(1) > 1; r[o] = 1 - r[o]; p = P[C[k]]
    v, area = face(F); t = cKDTree(p[:, 0] + (p[:, 1] - p[:, 0]) * r[:, :1] + (p[:, 2] - p[:, 0]) * r[:, 1:]); no = np.zeros(len(F), bool)
    for q in ((.34, .33, .33), (.8, .1, .1), (.1, .8, .1), (.1, .1, .8)): d, i = t.query(np.einsum('j,njk->nk', q, P[F]), 60); no |= ~((np.einsum('nkj,nj->nk', n[k[i]], v) > .3) & (d < NEAR)).any(1)
    return no & (area > 0), v

def bind(m, how):
    """New weights and triangles for the pieces of one suit, and what was done."""
    j, b, at, P0, names, E = m['j'], m['b'], m['at'], m['P'], m['names'], m['N'][0]['extras']; ia = j['meshes'][0]['primitives'][0]['indices']; I = glb.get(j, b, ia).ravel().astype(np.int64).reshape(-1, 3); part = lambda r: slice(r[0] // 3, (r[0] + r[1]) // 3); fine = np.zeros(len(P0), bool); fine[I[part(E['whole'])]] = True
    w = np.zeros((len(P0), len(names))); np.add.at(w, (np.repeat(np.arange(len(P0)), 4), m['J'].ravel()), m['Wt'].ravel()); w0, P, say = w.copy(), P0.copy(), []; held = lambda who: w0[:, [any(k.startswith(p) for p in who.split()) for k in names]].sum(1)
    spot = np.unique(np.round(P0 / 2e-4).astype(np.int64), axis=0, return_inverse=True)[1].ravel(); ns = spot.max() + 1          # points at one place are one corner of the cloth, however many the sheet needs there
    def places(v): q = np.zeros(ns, bool); q[spot[v]] = True; return q
    for q in how:
        box = np.all([(P0[:, i] >= q[k][0]) & (P0[:, i] <= q[k][1]) for i, k in enumerate('xyz')], 0)
        if q.get('fill'):
            for r, l in ((E['whole'], E['wholeLow']), *((E['cuts'][k], E['cutsLow'][k]) for k in E['cuts'])):
                F, C = I[part(r)], I[part(l)]; F = F[box[F].any(1)]; c = spot[C]; free = np.where((c[:, 0] == c[:, 1]) | (c[:, 1] == c[:, 2]) | (c[:, 0] == c[:, 2]))[0]
                if len(F): k, v = bare(P0, F, C); F = F[k & (v @ q['fill'] > .2)]
                if r == E['whole']:
                    if abs(len(F) - q['n']) > .1 * q['n']: return None, f"{q['what']}: {len(F)} triangles and not {q['n']}. Another build, or filled already: left alone"
                    say.append(f"{q['what']}: {len(F)} triangles of the fine figure laid into the coarse one, {len(free)} places were free")
                assert len(free) >= len(F), q['what'] + ': no room'; C[free[:len(F)]] = F
            continue
        box &= held(q['on']) > .3; T = I[box[I].all(1)]
        if q.get('one') and len(T): g, k = pieces(spot[T], ns); T = T[g == k.argmax()]
        if q.get('loose'): T = I[part(E['whole'])]; g, k = pieces(spot[T], ns); T = T[np.bincount(g, ~box[T].all(1), len(k))[g] == 0]
        mine = places(T.ravel())[spot] & (held(q['on']) > .15)
        cloth = held(q.get('cut', 'sk')) > q.get('least', .15)
        if q.get('cut'):                                                                  # what the cut would leave hanging on nothing goes along
            for r in (E['whole'], E['wholeLow']):
                T = I[part(r)]; near = places(mine)[spot[T]].any(1); edge = places(T[near].ravel()); T = T[~near]; g, k = pieces(spot[T], ns); mine[T[(k[g] < CRUMB) & np.isin(g, g[edge[spot[T]].any(1)]) & cloth[T].all(1)]] = True
            mine = places(mine)[spot] & (held(q['on']) > .15)
        n = int((mine & fine).sum())
        if abs(n - q.get('n', n)) > .1 * n or not n: return None, f"{q['what']}: {n} points and not {q.get('n')}. Another build, or bound already: left alone"
        n = f'{n} points'
        if q.get('drop'):
            c = 0
            for r in (E['wholeLow'], *E['cutsLow'].values()): T = I[part(r)]; k = mine[T].all(1); T[k] = T[k][:, :1]; c += int(k.sum())
            say.append(f"{q['what']}: {n}, {c} coarse triangles left out"); continue
        if 'to' in q:
            t = {q['to']: 1.} if isinstance(q['to'], str) else q['to']; new = np.array([t.get(k, 0.) for k in names]); k = 1 - ease(P0[mine, 1], *q['fade'])[:, None] if 'fade' in q else 1.; k = k * q.get('share', 1.); w[mine] = new * k + w[mine] * (1 - k); n += ' -> ' + ' '.join(f'{k} {v:.2f}' for k, v in t.items())
            if 'hang' in q: y0, y1, s = q['hang']; s = s + (1 - s) * ease(P0[mine, 1], y0, y1); w[mine] *= s[:, None]; w[mine, names.index('hips')] += 1 - s
            P[mine, 1] += q.get('up', 0)
        if q.get('cut'): c = mine[I]; c = c.any(1) & ~c.all(1) & (c | cloth[I]).all(1); I[c] = I[c][:, :1]; n += f', {int(c.sum())} triangles opened'
        say.append(f"{q['what']}: {n}")
    anew = np.abs(w - w0).max(1) > 1e-9; i4 = np.argsort(-w, 1)[:, :4]; w4 = np.take_along_axis(w, i4, 1); w4 /= w4.sum(1, keepdims=True); q = np.floor(w4 * 255 + .5).astype(int); q[:, 0] += 255 - q.sum(1); i4[q == 0] = 0; J, W, X = (glb.get(j, b, at[k]) for k in ('JOINTS_0', 'WEIGHTS_0', 'POSITION'))
    J[anew] = i4[anew]; W[anew] = q[anew]; moved = (P != P0).any(1); X[moved] = P[moved]
    for k, v in (('JOINTS_0', J), ('WEIGHTS_0', W), ('POSITION', X)): glb.put(j, b, at[k], v)
    glb.put(j, b, ia, I.ravel()); return True, '\n   '.join(say)

if __name__ == '__main__':
    out = next((a[4:] for a in sys.argv if a.startswith('out=')), HERE)
    for name in [a for a in sys.argv[1:] if not a.startswith('--') and '=' not in a] or list(BIND):
        f = f"{next((a[5:] for a in sys.argv if a.startswith('from=')), HERE)}/{name}.glb"; size = os.path.getsize(f); m = read(f); done, say = bind(m, BIND[name]); print(f'{name}\n   {say}')
        if '--try' in sys.argv or not done: continue
        glb.save(f'{out}/{name}.new', m['j'], m['b'])
        if os.path.getsize(f'{out}/{name}.new') != size: os.remove(f'{out}/{name}.new'); sys.exit('its length would change: not written')
        os.replace(f'{out}/{name}.new', f'{out}/{name}.glb')
