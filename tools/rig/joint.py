"""A stiff thing on somebody's back gets a root of its own, so that it can fold when he falls: the two wings of the Dragoon, the ring of moons of the Arcane Sorcerer.

    python tools/rig/joint.py [suit...] [--try] [out=folder] [from=folder]        # no name: all in JOINT; --try: says what it would do and writes nothing; out=: writes there and not into assets/models; from=: reads there

What the painter's last hand bolted on (tools/forge/touchbolts.py: dragon_wings, sorcerer_moons) hangs wholly on the chest. In life that is right. On a dead man it stood up like a flag, or in the floor. So, for the suits named in JOINT:
  root    a place on the bone `on` with a name ('@wingL', as '@handR' and '@back' are) where the thing is fastened. NOT a bone more in the list: every suit of every hero has the same 47, any suit may be worn on the bones of any other, and a longer list tears whoever wears two suits at once (core/outfit.js).
          One place: a wing. Two: it hangs on both shoulders, and whoever falls on the one tears it off the other. extras.hang says which places belong to one thing
  skin    the pieces bolted on (from the point extras.own upwards) that hang wholly on `on` are marked: they hang on it twice, and the first of the two shares is the thing's. Drawn as before by whoever does not know that; the rig (src/anim/rig.js, flop) gives the first share to the root while he lies there.
          `stays`: the piece of so many triangles is sewn on to his shoulder and stays; `soft`: so near the root (metres, from ... to) the thing gives way from the one to the other
  turn    degrees [outwards, back]: the thing itself is turned about its root, points, normals and tangents, so that it shows its face to the camera of the game and not its edge. By root: only what needs it, for a wing further out meets his arm more often when he throws it back
The file keeps its length to the byte (relief.json and snips.json know a model by it): the room comes from the numbers in its head, which are written as short as they can be. All else in it stays as it was. A suit that has its roots is left alone.
AFTER touch.py HAS PAINTED SUCH A SUIT ANEW THIS HAS TO BE RUN AGAIN: it bolts the thing on to the chest once more."""
import json, os, struct, sys, numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import glb
from rerig import read, ease
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/models')
# roots: metres, on the model as it stands. The wings: where touchbolts.py begins them; the moons: the middle of the plate on each shoulder that carries a rod
JOINT = {'dragoon_cliffporter': dict(on='chest', stays=24, soft=(.018, .045), turn=dict(wingR=(20, 5)), things=[dict(wingL=(.1604, 1.5230, -.1472)), dict(wingR=(-.1604, 1.5230, -.1472))]),
         'arcane_sorcerer_orrerykeeper': dict(on='chest', stays=27, soft=None, turn=None, things=[dict(ringL=(.1870, 1.5570, -.0550), ringR=(-.1870, 1.5660, -.0550))])}

def pieces(m):
    """The pieces of the near figure that are bolted on: points and number of triangles of each."""
    E = m['N'][0]['extras']; a, l = E['whole']; T = glb.get(m['j'], m['b'], m['j']['meshes'][0]['primitives'][0]['indices']).ravel().astype(np.int64)[a:a + l].reshape(-1, 3); T = T[T.min(1) >= E['own']]
    _, inv = np.unique(np.round(m['P'] / 2e-4).astype(np.int64), axis=0, return_inverse=True); inv = inv.ravel(); t = inv[T]; g = connected_components(coo_matrix((np.ones(len(t) * 2), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (inv.max() + 1,) * 2), directed=False)[1][t[:, 0]]
    return [(np.unique(T[g == k]), int((g == k).sum())) for k in np.unique(g)]

def turned(v, g, turn, w):
    """v, turned about the root: first back, then outwards; g: which side; w: how far each point goes along with it."""
    b, o = np.radians(-turn[1]) * w, np.radians(-turn[0]) * g * w; x, y, z = v.T; y, z = y * np.cos(b) - z * np.sin(b), y * np.sin(b) + z * np.cos(b); return np.stack([x * np.cos(o) + z * np.sin(o), y, z * np.cos(o) - x * np.sin(o)], -1)

def joint(m, how):
    """The roots, the marks in the skin and the turn, into m; what was done, or None: it has them already."""
    j, b, at, N, X, names, P = m['j'], m['b'], m['at'], m['N'], m['world'], m['names'], m['P']; E = N[0]['extras']; on = names.index(how['on']); twice = (m['J'][:, 0] == on) & (m['J'][:, 1] == on)
    if twice.any(): return None
    w = np.where(m['J'] == on, m['Wt'], 0).sum(1); L = [(p, n) for p, n in pieces(m) if w[p].min() > .995]; go = [(p, n) for p, n in L if n != how['stays']]; assert go and len(L) > len(go), 'it has other pieces than it had: look at `stays`'
    V, NV, TV, J, W = (glb.get(j, b, at[k]) for k in ('POSITION', 'NORMAL', 'TANGENT', 'JOINTS_0', 'WEIGHTS_0')); say = [f'{len(L) - len(go)} pieces stay on the {how["on"]}']; bone = N[j['skins'][0]['joints'][on]]; have = {n.get('name') for n in N}
    for roots in how['things']:
        r = np.array(list(roots.values())); g = np.sign(r[0, 0]) if len(r) < 2 else 0; mine = [p for p, n in go if not g or np.sign(P[p, 0].mean()) == g]; q = np.concatenate(mine); assert not g or (P[q, 0] * g > .1).all(), 'one of its pieces lies on the other side'
        for name, p in roots.items():
            if '@' + name not in have: N.append(dict(name='@' + name, translation=[round(float(v), 5) for v in np.array(p) - X[how['on']]])); bone.setdefault('children', []).append(len(N) - 1)
        d = P[q] - r[0]; u = ease(np.linalg.norm(d, axis=1), *how['soft']) if how['soft'] else np.ones(len(q)); k = np.round(u * 255).astype(int); J[q] = [on, on, 0, 0]; W[q] = np.stack([k, 255 - k, k * 0, k * 0], -1)
        turn = (how['turn'] or {}).get(next(iter(roots)))
        if turn:
            V[q] = r[0] + turned(d, g, turn, u)
            for A in (NV, TV): v = turned(A[q, :3].astype(float), g, turn, u); A[q, :3] = np.round(v / np.maximum(np.linalg.norm(v, axis=1, keepdims=True), 1e-9) * 127)
        say.append(f'{" and ".join(roots)}: {len(q)} points in {len(mine)} pieces, {int((k < 255).sum())} of them soft' + (f', turned {turn[0]} degrees outwards and {turn[1]} back' if turn else ''))
    E['hang'] = [list(t) for t in how['things']]; a = j['accessors'][at['POSITION']]; a['min'], a['max'] = [float(v) for v in V.min(0)], [float(v) for v in V.max(0)]
    for k, v in (('POSITION', V), ('NORMAL', NV), ('TANGENT', TV), ('JOINTS_0', J), ('WEIGHTS_0', W)): glb.put(j, b, at[k], v)
    return ', '.join(say)

def short(x):
    """Numbers as short as a number of four bytes can be told from its neighbours."""
    if isinstance(x, float): s = float(str(np.float32(x))); return int(s) if s == int(s) else s
    return [short(v) for v in x] if isinstance(x, list) else {k: short(v) for k, v in x.items()} if isinstance(x, dict) else x

def save(f, j, b, size):
    """As long as it was; what is left over is filled up with blanks."""
    text = lambda: json.dumps(j, separators=(',', ':')).encode(); room = size - 28 - len(b); js = text()
    if len(js) > room: j['nodes'][1:], j['accessors'] = short(j['nodes'][1:]), short(j['accessors']); js = text()
    assert len(js) <= room and len(b) % 4 == 0 and room % 4 == 0, f'{len(js) - room} bytes too long: not written'
    js += b' ' * (room - len(js)); open(f, 'wb').write(b'glTF' + struct.pack('<III', 2, size, len(js)) + b'JSON' + js + struct.pack('<I', len(b)) + b'BIN\0' + bytes(b))

if __name__ == '__main__':
    opt = lambda k: next((a[len(k):] for a in sys.argv if a.startswith(k)), HERE); out, frm = opt('out='), opt('from=')
    for name in [a for a in sys.argv[1:] if not a.startswith('--') and '=' not in a] or JOINT:
        f = f'{frm}/{name}.glb'; m = read(f); say = joint(m, JOINT[name]); print(f'{name}: {say or "has its roots already, left alone"}')
        if say is None or '--try' in sys.argv: continue
        save(f'{out}/{name}.new', m['j'], m['b'], os.path.getsize(f)); os.replace(f'{out}/{name}.new', f'{out}/{name}.glb')
