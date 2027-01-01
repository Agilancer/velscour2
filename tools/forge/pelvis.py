"""The seat of the body under the armour: python tools/forge/pelvis.py <class>... [--dry] [cloth=2c2018] | <class> thighs=1 cloth=2c2018 [--dry]

under.py gives a hero a trunk that ends at the hip joints and two thighs that begin below them. Nothing joined the three: when a leg went up, or he lay dead with his legs apart, one saw the floor through his groin and the sky through his buttock (the artist, round 15, Lancer). Here a closed
bowl is set between them: its rim a hand above the hip joints, under the belt, its bottom a hand below them; a finger narrower than the narrowest of the nine suits of the class, so it stands out of none. It hangs on the hips, and a little on the thigh towards each side.
cloth=: everything of the body under the armour from the hips down is then painted from one calm patch of the hero's own sheet, the one nearest to that colour: taken piece by piece it was a barcode where the skirt is torn.
thighs=1: the thighs of under.py are as thin as the narrowest of nine suits allows (8 cm), and where the breeches are torn there was air between seat and thigh. This lays full thighs into the leggings of his first suit alone, as wide as these let them be, 10 cm up into the seat, capped; once only. net=10x12: rings and points a ring, fewer for a suit near the 26,000 triangles a suit may have.
The triangles under.py made stay as they are, the bowl comes after them in cuts.under. May be run again: an old bowl is replaced. Needs nothing afterwards but tools/tests/skins.py and a look at die2 from straight above."""
import io, os, sys, pathlib
sys.path[:0] = [str(pathlib.Path(__file__).resolve().parent), str(pathlib.Path(__file__).resolve().parents[1] / 'rig')]
import numpy as np, hale, under
from PIL import Image
from scipy.ndimage import uniform_filter


def patch(own, want, px=44):
    """The middle of the calmest piece of the sheet of about this colour, px points wide, in parts of 65535."""
    j = own.j; t = j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]; v = j['bufferViews'][j['images'][t['extensions']['EXT_texture_webp']['source'] if 'extensions' in t else t['source']]['bufferView']]; o = v.get('byteOffset', 0); A = np.asarray(Image.open(io.BytesIO(bytes(own.b[o:o + v['byteLength']]))).convert('RGB')).astype(float)
    m = np.stack([uniform_filter(A[..., c], px) for c in range(3)], 2); q = np.stack([uniform_filter(A[..., c] ** 2, px) for c in range(3)], 2); rough = np.sqrt(np.maximum(q - m * m, 0)).sum(2); off = np.linalg.norm(m - want, axis=2) + rough * 1.2; e = px; off[:e] = off[-e:] = 1e9; off[:, :e] = off[:, -e:] = 1e9
    y, x = np.unravel_index(off.argmin(), off.shape); h, w = off.shape; print(f'  cloth from {x},{y} of {w}x{h}: colour {m[y, x].round().astype(int).tolist()}, rough {rough[y, x]:.0f}'); return np.array([x / w, y / h]) * 65535, np.array([px * .8 / w, px * .8 / h]) * 65535


def held(own, suits, c, air=.006):
    """No point of the seat further from the middle than the cloth of any of the nine suits in the same direction, less 6 mm (the rounds of the hips stood 25 mm out of three suits of the Dragon Knight and the Death Knight)."""
    P = np.array(own.new['POSITION'], float); d = P - c; r = np.hypot(d[:, 0], d[:, 2]); a = np.arctan2(d[:, 0], d[:, 2]); far = np.full(len(P), 9.)
    for s in suits:
        C = s.on[np.array([p in ('legs', 'chest') for p in s.part])] - c; q = np.hypot(C[:, 0], C[:, 2]); g = np.arctan2(C[:, 0], C[:, 2])
        for i in np.where(r > .04)[0]:
            z = q[(abs(C[:, 1] - d[i, 1]) < .025) & (np.abs((g - a[i] + np.pi) % (2 * np.pi) - np.pi) < .12)]
            if len(z) > 2: far[i] = min(far[i], z.max() - air)
    k = np.clip(far / np.maximum(r, 1e-6), .5, 1); P[:, 0] = c[0] + d[:, 0] * k; P[:, 2] = c[2] + d[:, 2] * k; own.new['POSITION'] = list(P); print(f'  {int((k < 1).sum())} points drawn in, {((1 - k) * r).max() * 1000:.0f} mm at most')


def sit(cls, dry, cloth):
    names = [n for n in hale.suits() if n.rsplit('_', 1)[0] == cls]; suits = [under.load(n) for n in names]; own = suits[0]; X = own.X; [under.ankles(s) for s in suits]; [setattr(s, 'on', under.worn(own, s)) for s in suits]; at, S = own.at, own.s; had = X['cuts']['under'][1] // 3
    n, m = 9, 20; was = X.get('seat', 0); lo = np.array([0, at['thighL'][1] - .125 * S, at['hips'][2] - .015 * S]); hi = np.array([0, at['hips'][1] + .09 * S, (at['hips'][2] + at['spine'][2]) / 2]); d = hi - lo; l = np.linalg.norm(d); u = d / l; f = np.array([0, 0, 1.]) - u * u[2]; f /= np.linalg.norm(f)
    T = dict(name='trunk', a=lo, b=hi, t=np.linspace(0, 1, n), m=m, r=np.array((.15, .13)) * S, bones=('hips', 'spine', 'thighL', 'thighR'), u=u, f=f, s=np.cross(u, f), l=l, O=lo + d * np.linspace(0, 1, n)[:, None]); R, fat, out = under.width(own, suits, T)
    side = np.abs(np.sin(np.arange(m) * 2 * np.pi / m)); R = np.minimum(R, (.115 + .085 * side) * S); bowl = np.sqrt(np.clip(1 - (1 - np.clip(T['t'] / .30, 0, 1)) ** 2, 0, 1)); R = np.maximum(R * bowl[:, None], .004)
    hw = at['thighL'][0]
    def bones(_, T, P):
        k = .45 * np.clip((abs(P[0]) - .25 * hw) / hw, 0, 1) * np.clip((at['hips'][1] - .01 * S - P[1]) / (.12 * S), 0, 1); return [('hips', 1 - k), ('thigh' + 'RL'[int(P[0] > 0)], k)]
    under.bones_of = bones; new = []; under.lay(own, T, R, new)
    for L in 'LR':                                                                               # the round of the hip on each side, for a leg that is drawn up or stretched back: a ball about the joint stays where it is, whatever the leg does
        o = at['thigh' + L] + np.array([-np.sign(at['thigh' + L][0]) * .022, -.005, -.028]) * S; k, q = 7, 12; t = np.linspace(-1, 1, k); B = dict(name='ball', a=o - (0, .1 * S, 0), b=o + (0, .1 * S, 0), t=(t + 1) / 2, m=q, bones=('hips', 'thigh' + L), u=np.array([0, 1., 0]), f=np.array([0, 0, 1.]), s=np.array([1., 0, 0]), l=.2 * S, O=o + t[:, None] * np.array([0, .1 * S, 0]))
        a = np.arange(q) * 2 * np.pi / q; r = np.sqrt(np.clip(1 - t ** 2, 0, 1))[:, None] * np.hypot(.088 * np.sin(a), .102 * np.cos(a))[None] * S; under.bones_of = lambda _, T, P, b='thigh' + L: [('hips', .6), (b, .4)]; under.lay(own, B, np.maximum(r, .003), new)
    new = np.array(new, int); held(own, suits, np.array([0, 0, at['hips'][2]]))
    print(f'{cls}: bowl of {len(new)} triangles, y {lo[1]:.2f} to {hi[1]:.2f}, {2 * R.max() * 100:.0f} cm wide, {out:.1%} of the narrowest suits inside it')
    if cloth:
        c, z = patch(own, [int(cloth[i:i + 2], 16) for i in (0, 2, 4)]); h = np.unique(own.tri(X['cuts']['under'])); low = h[own.W[h][:, [i for i, b in enumerate(own.bn) if b[:3] in ('hip', 'thi', 'shi')]].sum(1) > .5]
        put = lambda P: c + np.clip(np.stack([np.sin(P[:, 0] * 9 + P[:, 2] * 5), np.sin(P[:, 1] * 7)], 1), -1, 1) * z / 2; own.A['TEXCOORD_0'][low] = put(own.V[low]).round(); own.new['TEXCOORD_0'] = list(put(np.array(own.new['POSITION'])).round())
    if dry: return
    lists = {}
    for key, w in (('cuts', 'whole'), ('cutsLow', 'wholeLow')): F = own.tri(X[key]['under']); lists[key] = own.tri(X[w]), {**{k: own.tri(r) for k, r in X[key].items()}, 'under': np.concatenate([F[:len(F) - was], new])}
    X['seat'] = len(new); hale.save(own, lists, os.path.join(under.OUT, names[0] + '.glb')); print(f'  written; under: {had} -> {had - was + len(new)} triangles')


def thighs(cls, dry, cloth, net=(11, 16)):
    n = next(x for x in hale.suits() if x.rsplit('_', 1)[0] == cls); own = under.load(n); X = own.X; at, S = own.at, own.s; under.ankles(own); own.on = under.worn(own, own); new = []
    if X.get('thighs'): print(f'{cls}: has full thighs'); return
    for L in 'LR':
        a, b = at['thigh' + L], at['shin' + L]; d = b - a; l = np.linalg.norm(d); u = d / l; f = np.array([0, 0, 1.]) - u * u[2]; f /= np.linalg.norm(f); k, m = net; t = np.linspace(-.20, .86, k); T = dict(name='thigh', a=a + d * t[0], b=a + d * t[-1], t=t, m=m, r=np.tile((.088, .062), 1) * S, bones=('thigh' + L, 'shin' + L, 'hips'), u=u, f=f, s=np.cross(u, f), l=l, O=a + d * t[:, None])
        C = own.cloud[3]; q = C - a; h = q @ u / l; o = q - (q @ u)[:, None] * u; ang = np.arctan2(o @ T['s'], o @ f); far = np.linalg.norm(o, axis=1); sg = np.sign(a[0]); R = np.zeros((k, m)); full = np.interp(t, (-.2, 0, .3, .86), (.082, .092, .086, .064)) * S
        for y in range(k):
            for x in range(m): z = (abs(h - t[y]) < .07) & (np.abs((ang - x * 2 * np.pi / m + np.pi) % (2 * np.pi) - np.pi) < .3) & (far > .05 * S) & (far < .2 * S) & (C[:, 0] * sg > .01); R[y, x] = min(full[y], (np.percentile(far[z], 8) if z.sum() > 6 else 9) - .006)          # just under the cloth, and where that is torn as thick as a man
        R = np.maximum(R, .75 * full[:, None]); R = (R + np.roll(R, 1, 1) + np.roll(R, -1, 1)) / 3; R[1:-1] = (R[:-2] + 2 * R[1:-1] + R[2:]) / 4; R[0] = .004; R[-1] = .004; T['O'][0] = T['O'][1] - u * .02; T['O'][-1] = T['O'][-2] + u * .02
        def bones(_, T, P, b='thigh' + L, a=a, u=u): w = np.clip(.5 + ((P - a) @ u) / (.16 * S), .15, 1); return [(b, w), ('hips', 1 - w)]
        under.bones_of = bones; c = len(new); under.lay(own, T, R, new); print(f'{cls} {L}: full thigh of {len(new) - c} triangles, {2 * R[2:-2].mean(1).min() * 100:.0f} to {2 * R[2:-2].mean(1).max() * 100:.0f} cm thick')
    new = np.array(new, int); c, z = patch(own, [int(cloth[i:i + 2], 16) for i in (0, 2, 4)]); P = np.array(own.new['POSITION']); own.new['TEXCOORD_0'] = list((c + np.clip(np.stack([np.sin(P[:, 0] * 9 + P[:, 2] * 5), np.sin(P[:, 1] * 7)], 1), -1, 1) * z / 2).round())
    if dry: return
    lists = {key: (np.concatenate([own.tri(X[w]), new]), {**{k: own.tri(r) for k, r in X[key].items()}, 'legs': np.concatenate([own.tri(X[key]['legs']), new])}) for key, w in (('cuts', 'whole'), ('cutsLow', 'wholeLow'))}; X['thighs'] = len(new); hale.save(own, lists, os.path.join(under.OUT, n + '.glb')); print('  written')


if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a)
    for c in [a for a in A if a[0] != '-' and '=' not in a]: thighs(c, '--dry' in A, K.get('cloth'), tuple(map(int, K.get('net', '11x16').split('x')))) if K.get('thighs') == '1' else sit(c, '--dry' in A, K.get('cloth'))
