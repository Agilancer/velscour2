"""Between read.py and pack.py: recordings of a slim mannequin are made to fit ONE hero's body and bearing, before they are packed as a set of his own.
   $PY tools/motion/fit.py <hero> <folder of npz> <folder for the fitted npz>          needs numpy only; seconds
   then: $PY tools/motion/pack.py <folder of the fitted npz>                            writes assets/motion/<hero>.bin and leaves every other set alone
Why: rig.js hands on turns, not places. On a man with wider shoulders and shorter arms the same turns put his hands somewhere else: a shield that covered the breastbone hangs beside
the ribs, a blow that met in the middle passes to one side. And a recorded fighter crouches and stoops, where a knight stands. What is done to each picture, in this order:
  back     hips, spine, chest and neck keep the way they twist and bend, but lean less: beyond `back[0]` degrees only the share `back[1]` is left
  gaze     the nose is not lower than `gaze` degrees under the horizon (a soft limit)
  hands    each hand goes where it was AGAINST THE BREASTBONE (not against its shoulder) when it is in front of the body, and keeps its distance from the shoulder when it is out to the side;
           a straight arm stays straight. `carry` lowers the hand that wears the shield by so many metres: his covers a man from chin to knee, the mannequin had a buckler's size in mind
  clear    (left, right) a free hand hangs and swings no nearer to the middle of the breast than so many metres: past pouches, belt and coat; a little nearer where it swings forward
  behind   a hand that goes behind his back goes round it: so many metres behind the line of the shoulders, not through coat and hood
  turn     (breast, head): the breast and both arms look so many degrees further to his left (minus: to his right), the back takes half of it, the head only its own share: whoever carries a shield walks and runs with that shoulder first
  lift     the hips rise by this share of what they had sunk; not where he kneels, jumps or falls, and never further than the legs reach
CLIPS changes any of these for single recordings: the first line that fits counts."""
import numpy as np, sys, os, glob, re
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../rig')); import glb
LEFT = r'death|roll|flip|slide|sit|lifted|rise|stoop|somersault|leap|jump|pounce|land|fours|mend|kneel|pickup|climb|harvest|plant|water|dead|dance|open'          # falls, rolls, sits, flies or bends down: left as it is
BLOW = r'^(attack|slash|cut|punch|hook|chop|shield-|k-(heavy|light|upper|pound|row|dash|mining))'
STD = dict(std=dict(back=(10, .5), gaze=12, carry=0, lift=.4, follow=.5), clips=[(LEFT, dict(back=(90, 1), gaze=90, lift=0)), (r'impact|^hit', dict(back=(16, .6), gaze=26)), (BLOW, dict(back=(9, .4), gaze=10, lift=.45))])
MEN = dict(STD, pack='Ualm', body='barbarian_pitborn paladin_pilgrim dragoon_stormkite lancer_gatewarden gunner_broadside monk_mendicant wizard_burntatlas'); WOMEN = dict(STD, pack='Ualf', body='ranger_leafcloak rogue_nightblade ranger_owlhour rogue_ashcoat')
MAN = dict(shoulder=.152, arm=.278, fore=.283)                                            # the mannequin of the packs, in metres
HERO = dict(                                                                              # who is not in it gets own()
  # stands behind a tall shield as straight as a candle: whoever looks down on him from fifty degrees shall see a face, not a hood. The left arm is told in src/anim/own/paladin_base.js, for no recorded man ever wore a shield from chin to knee
  paladin=dict(pack='Paladin', body='paladin_pilgrim paladin_dawnguard paladin_cathedral paladin_seraph paladin_blacksun', std=dict(back=(6, .4), gaze=10, carry=0, lift=.5, follow=.5), clips=[
    (LEFT, dict(back=(90, 1), gaze=90, lift=0)),
    (r'impact|^hit', dict(back=(14, .6), gaze=24)),
    (r'^run-free-left', dict(back=(3, .2), gaze=3, lift=.5, clear=(.45, .45), turn=(34, 0))), (r'^run-free-right', dict(back=(3, .2), gaze=3, lift=.5, clear=(.45, .45), turn=(-34, 0))),     # at peace to the side: the breast goes a little of the way with the legs, else his back is wrung
    (r'^walk-free', dict(back=(3, .2), gaze=3, lift=.5, clear=(.49, .49))),                                                # his arms swing (UAL Walk, 29 December: the formal walk he had before is recorded with still arms) and the mace hangs beside them
    (r'^(walk|run)-free', dict(back=(3, .2), gaze=3, lift=.5, clear=(.45, .45))),                                            # at peace: both hands free
    (r'^run-(shield|right)', dict(back=(6, .25), gaze=4, lift=.3, calm=.5, turn=(22, 0))),                             # the owner's sprint behind a shield (Custom Kine): recorded with the breast turned right away from the foe; half of that is enough, and the face is seen
    (r'^run-left', dict(back=(6, .25), gaze=4, lift=.3, calm=.5, turn=(72, 0))),                                            # the same led off to his left: there the breast comes round with the shield towards where he runs, or the pelvis cannot follow the legs and the thighs cross
    (r'^run', dict(back=(6, .25), gaze=4, lift=.3, calm=.18, turn=(-26, 0))),
    (r'^walk', dict(back=(2, .2), gaze=4, lift=.7, calm=.3, turn=(-26, 0))),
    (r'^idle-shield', dict(back=(2, .3), gaze=6, lift=.75, turn=(9, 0))),
    (r'^idle', dict(back=(2, .3), gaze=6, lift=.75)),
    (BLOW, dict(back=(7, .35), gaze=8, lift=.55)),
  ]),
  # those who live in a town (assets/motion/folk.bin): one set for sixty bodies, so it is measured against the middle of a dozen of them, and what one body needs of its own is said in src/anim/lines/folk.js
  folk=dict(pack='Folk', body='folk_finn folk_bess folk_cael folk_dain folk_gorm folk_perrin folk_ysabet folk_quill npc_captain npc_gamble npc_socket npc_weapons', std=dict(back=(6, .6), gaze=8, carry=0, lift=.5, follow=.5), clips=[(r'sitting', dict(back=(90, 1), gaze=14, lift=0))]),
  # what stands under a hero who has not been made anew yet (src/anim/ual/base.js): for the men, and for the women
  ualm=dict(MEN), ualf=dict(WOMEN))

def own(hero):
    """Everybody else: the two archives of ual_read.py, measured against all his suits. No shield to be lowered; a recording that falls, rolls, sits or flies is left as it is."""
    d = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/models'); B = [f[:-4] for f in sorted(os.listdir(d)) if re.fullmatch(hero + r'_[a-z]+\.glb', f)]
    return dict(STD, pack=hero.title(), body=' '.join(B))

def qn(q): return q / np.linalg.norm(q, axis=-1, keepdims=True)
def rot(q, v): v = np.broadcast_to(v, q.shape[:-1] + (3,)); x = np.cross(q[..., :3], v) * 2; return v + q[..., 3:] * x + np.cross(q[..., :3], x)
def inv(q): return q * np.array([-1, -1, -1, 1.])
def mul(a, b): return np.concatenate([a[..., 3:] * b[..., :3] + b[..., 3:] * a[..., :3] + np.cross(a[..., :3], b[..., :3]), a[..., 3:] * b[..., 3:] - (a[..., :3] * b[..., :3]).sum(-1, keepdims=True)], -1)
def unit(v): return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
def arc(a, b): a, b = unit(a), unit(b); return qn(np.concatenate([np.cross(a, b), 1 + (a * b).sum(-1, keepdims=True)], -1) + 1e-12)
def about(axis, ang): return np.concatenate([axis * np.sin(ang / 2)[..., None], np.cos(ang / 2)[..., None]], -1)
def part(q, t): q = q * np.where(q[..., 3:] < 0, -1, 1); l = np.linalg.norm(q[..., :3], axis=-1); a = 2 * np.arctan2(l, q[..., 3]); return about(q[..., :3] / np.maximum(l, 1e-9)[..., None], a * t)
def step(x, a, b): u = np.clip((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u)
def swell(x, s=.03): return s * np.log1p(np.exp(np.clip(x / s, -40, 40)))                    # nothing below 0, x above, and no corner between
def smooth(a, s): n = int(s * 3) + 1; k = np.exp(-.5 * (np.arange(-n, n + 1) / s) ** 2); k /= k.sum(); return np.convolve(np.pad(a, n, mode='edge'), k, 'valid')
Y = np.array([0, 1., 0])

def body(name):
    j, _ = glb.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), f'../../assets/models/{name}.glb')); N = j['nodes']; par = {c: i for i, n in enumerate(N) for c in n.get('children', [])}
    def w(i): return np.array(N[i].get('translation', [0, 0, 0]), float) + (w(par[i]) if i in par else 0)
    W = {n.get('name'): w(i) for i, n in enumerate(N)}; d = lambda a, b: float(np.linalg.norm(W[a] - W[b])); return [float(W['armL'][0]), d('armL', 'foreL'), d('foreL', 'handL')]

def upright(q, a, k):
    """Lean less: what is over a degrees from upright, forward or to the side, counts only k. Leaning back is left alone, it is what makes a man look proud."""
    up = rot(q, Y); fw = rot(q, np.array([0, 0, 1.])); fw = unit(fw * [1, 0, 1]); th = np.degrees(np.arccos(np.clip(up[..., 1], -1, 1))); ahead = (up * fw).sum(-1) / np.maximum(np.hypot(up[..., 0], up[..., 2]), 1e-9)
    want = np.where(th > a, a + (th - a) * k, th); want = th + (want - th) * step(ahead, -.6, .1); ax = unit(np.cross(up, np.broadcast_to(Y, up.shape)) + 1e-12); return mul(about(ax, np.radians(th - want)), q)

def still(q, k):
    """The breast turns to and fro with every step; a man behind a shield lets it turn only k times as far. About its own middle, round the plumb line."""
    f = rot(q, np.array([0, 0, 1.])); a = np.unwrap(np.arctan2(f[..., 0], f[..., 2])); return mul(about(np.broadcast_to(Y, q.shape[:-1] + (3,)), (a.mean() - a) * (1 - k)), q)

def fit(z, H, o):
    q = qn(z['q'].astype(float)); p = z['p'].astype(float); rest = z['rest'].astype(float); sho, l1, l2 = H; old = q.copy(); MAN = dict(zip(('shoulder', 'arm', 'fore'), z['man'].astype(float))) if 'man' in z else globals()['MAN']          # rokoko.py has fitted it to one body of ours already, and says to which
    for b in (0, 1, 2, 3): q[:, b] = upright(q[:, b], *o['back'])
    if 'calm' in o: q[:, 2] = still(q[:, 2], o['calm']); q[:, 1] = still(q[:, 1], (1 + o['calm']) / 2)
    if 'turn' in o:
        T = lambda a: about(np.broadcast_to(Y, q.shape[:1] + (3,)), np.full(len(q), np.radians(a)))
        for b, a in ((1, o['turn'][0] / 2), (2, o['turn'][0]), (3, sum(o['turn']) / 2), (4, o['turn'][1])): q[:, b] = mul(T(a), q[:, b])
    D = mul(q[:, 2], inv(old[:, 2]))
    for b in (5, 6): q[:, b] = mul(D, q[:, b])
    n = rot(q[:, 4], np.array([0, 0, 1.])); dn = -np.degrees(np.arcsin(np.clip(n[:, 1], -1, 1))); g = o['gaze']; want = np.where(dn > g, g + 6 * np.tanh((dn - g) / 24), dn); ax = unit(np.cross(unit(n * [1, 0, 1]), np.broadcast_to(Y, n.shape))); q[:, 4] = mul(about(ax, np.radians(dn - want)), q[:, 4])
    far = []
    for s, sg in ((0, 1.), (1, -1.)):
        F = part(D, o['follow'])
        for b in (7, 9, 11): q[:, b + s] = mul(F, q[:, b + s])
        A = rot(q[:, 7 + s], Y); B = rot(q[:, 9 + s], Y); C = inv(q[:, 2]); a, b = rot(C, A), rot(C, B); el = a * MAN['arm']; ha = el + b * MAN['fore']; e = np.linalg.norm(ha, axis=1) / (MAN['arm'] + MAN['fore'])
        out = ha[:, 0] * sg + MAN['shoulder']; r = (l1 + l2) / (MAN['arm'] + MAN['fore']); t = np.stack([(out + (sho - MAN['shoulder']) * step(out, .02, .46)) * sg, ha[:, 1] * r, ha[:, 2] * r], 1)
        if o.get('clear'): x = t[:, 0] * sg; t[:, 0] += sg * step(-ha[:, 1], .10, .34) * swell(o['clear'][s] - .35 * np.clip(ha[:, 2] - .10, 0, .3) - x)
        if o.get('behind'): x = t[:, 0] * sg; t[:, 2] -= step(-x, -.44, -.14) * step(-t[:, 2], -.10, .03) * swell(t[:, 2] + o['behind'])
        if s == 0: t[:, 1] -= o['carry'] * step(t[:, 1], -.42, -.22) * step(e, 1.0, .86)
        v = t - [sho * sg, 0, 0]; L = np.linalg.norm(v, axis=1); keep = np.maximum(L, (e - .02) * (l1 + l2) * step(e, .84, .95)); keep = np.clip(keep, .34 * (l1 + l2), .992 * (l1 + l2)); v = unit(v) * keep[:, None]; far.append(np.linalg.norm(v - (ha * r), axis=1).max())
        d = unit(v); pole = el - (el * unit(ha)).sum(1, keepdims=True) * unit(ha) + np.array([sg * .010, -.016, -.006]); pole = unit(pole - (pole * d).sum(1, keepdims=True) * d); c = (l1 * l1 - l2 * l2 + keep ** 2) / (2 * keep); h = np.sqrt(np.maximum(l1 * l1 - c * c, 0)); E = d * c[:, None] + pole * h[:, None]
        nA, nB = rot(q[:, 2], unit(E)), rot(q[:, 2], unit(v - E)); q[:, 7 + s] = mul(arc(A, nA), q[:, 7 + s]); w = arc(B, nB); q[:, 9 + s] = mul(w, q[:, 9 + s]); q[:, 11 + s] = mul(w, q[:, 11 + s])
    y0 = rest[0, 1]; y = p[:, 0, 1]; up = smooth(np.maximum(0, y0 * .985 - y) * o['lift'] * step(y / y0, .52, .72), 1.2); th = np.array([rest[3] - rest[0], (rest[3] - rest[0]) * [-1, 1, 1]])
    for f in (0, 1):                                                                      # no further than this leg is long
        hip = p[:, 0] + rot(q[:, 0], th[f]); d = p[:, 1 + f] - hip; flat = np.hypot(d[:, 0], d[:, 2]); room = np.sqrt(np.maximum(.988 ** 2 - flat ** 2, 0)) + d[:, 1]; up = np.minimum(up, np.maximum(0, room))
    p[:, 0, 1] += smooth(up, 1.2); q = qn(q)
    for i in range(1, len(q)): q[i][np.sum(q[i] * q[i - 1], 1) < 0] *= -1
    return dict(q=q.astype('f4'), p=p.astype('f4'), k=z['k'], rest=z['rest'], fps=z['fps']), far, float(up.mean())

if __name__ == '__main__':
    hero, src, out = sys.argv[1:4]; T = HERO.get(hero) or own(hero); os.makedirs(out, exist_ok=True); H = np.mean([body(b) for b in T['body'].split()], 0); print(f"{hero}: shoulders {H[0]:.3f} from the middle (the mannequin {MAN['shoulder']}), arm {H[1]:.3f} + {H[2]:.3f} (the mannequin {MAN['arm']} + {MAN['fore']})")
    for f in sorted(glob.glob(f"{src}/{T['pack']}_Pack__*.npz")):
        n = os.path.basename(f)[:-4].split('__', 1)[1]; n = re.sub(r'^sword_and_shield_', '', n); o = dict(T['std']); o.update(next((c for r, c in T['clips'] if re.search(r, n)), {})); z, far, up = fit(np.load(f), H, o); np.savez_compressed(f'{out}/{os.path.basename(f)}', **z); print(f'  {n:24} hands moved by up to {far[0] * 100:.0f} (shield) and {far[1] * 100:.0f} cm, hips raised {up * 100:.0f}% of a leg')
