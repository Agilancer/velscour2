"""A house of a town, out of few words. One call gives the finished Thing for a book: built, roofed, lit, worn, inside the weight of docs/briefs/quick_land.md (3,500 triangles near, one sheet of 512, 90 KB).

    from quickhouse import *
    @make
    def v_stilt_smoke(): return house('v_stilt_smoke', wide=5.2, deep=4.4, storeys=(2.6, 2.0), walls='boards', of='board#4a4038', trim='beam#2c2622', roof='gable', cover='shingle#3a3836', pitch=52, axis='z', door=(-1.0, '#b03a26'), lit=.7, chimney='vents', sign='eel', flood=1.3)

Its door looks to +z, its ground is y 0, the middle of its floor is the origin. THE WORDS (what is not said is thrown by the name, so that no two are alike):
 size      wide deep (metres, the ground floor)   storeys (their heights; one, two or three)   jut (how far each storey stands out over the one below)   up (metres: it stands on posts, or on what `foot` says)
 walls     one kind for all, or one for each storey: boards (upright, battens on the joints) | lap (lying, one over the other) | frame (timber and daub) | stone | brick | lime (washed, uneven) | hull (a ship's side: it bellies out) | logs
           of: the stuff of each storey, 'board#4a4038 lime#d8cba6'.   trim: the stuff of posts, frames and doorcase.   flood: up to this height everything is tarred, with a tide line
 roof      gable | hip | lean (one slope, down to the front) | hull (a boat turned over) | flat (with a parapet) | tent (four sides to a point) | mansard | bell (a cap that curves in)
           cover: its stuff.   pitch (degrees)   axis: 'z' its gable to the street, 'x' its eaves   eaves (metres it stands out)   sag (metres the ridge has sunk)   wing: 'front' a small gable of its own over the door
 front     door=(x, '#colour'[, width, height])   arch=True   steps (how many)   windows: how many in each storey, '2 3'   lit: 0 to 1, how many of them   glow: their light, '#ffb050'   shutters: a colour   round=True: portholes
           porch: posts | awning | stair | none   sign: a board with nothing on it, or one of SIGNS (eel leg flask horn tooth sack net letter ear hammer key boot fish bone gem)   lamp=(x, y): it burns by the door
           chimney: stone | brick | pipe | vents | none   smoke=False
 years     crooked (0 to 1: how far out of true)   broken (0 to 1: boards gone, a hole in the roof, a prop against the wall)   moss (0 to 1)   blood
 extra     lambda T, q: ...  own handiwork before it is painted; q: what is known of the house (w, d, y: heights of the floors, f: how far out each front is, top).
STUFFS     a word of OF and a colour: 'oak#4a3a2c'. The picture stays, its middle becomes that colour. 'paper' lets light through: walls='frame', of='paper#c88c40' is a house that is a lantern.
Every house says how large it is, where it burns and where it smokes: after baking,  python tools/blend/quickhouse.py sizes <folder with .npz> <out.js> [name ...]  writes that as a module; src/lands/quicktown.js places houses by it."""
import sys, os, json
if __name__ == '__main__' and sys.argv[1:2] == ['sizes']:
    import numpy as np, ast, glob
    where, out, names = sys.argv[2], sys.argv[3], sys.argv[4:]; L = {}
    for f in sorted(glob.glob(os.path.join(where, '*.npz'))):
        n = os.path.basename(f)[:-4]; r = ast.literal_eval(str(np.load(f, allow_pickle=False)['recipe']))
        if 'says' in r and (not names or n in names): L[n] = r['says']
    old = {}
    if names and os.path.exists(out): t = open(out, encoding='utf-8').read(); old = json.loads(t[t.index('= {') + 2:].rstrip().rstrip(';'))
    open(out, 'w', encoding='utf-8', newline='\n').write('// Written by tools/blend/quickhouse.py: how large every house is (w, d: half its ground, front wall at +d; h; o: how far the posts of its porch stand out; door: where along the front), where it burns (lamps: x, y, z, colour, strength, reach) and where it smokes. Not by hand.\nexport const SIZES = ' + json.dumps(dict(sorted({**old, **L}.items())), separators=(',', ':')).replace('},"', '},\n"') + ';\n'); print(len(L), 'houses', out); sys.exit()
import zlib
from atelier import *
import atelier
A3 = lambda *p: np.array(p, float)
rgb = lambda h: tuple(int(h.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4))
# a stuff by its word: its picture (whose shelf it lies on: bake.py, mixed), metres to a tile, roughness, metal, its colour if nobody says another, how much it lies in folds
OF = dict(
    stone=('TEX:granite_1', 1.1, .88, 0, '#5e605c'), limestone=('TEX:limestone_1', 1.3, .90, 0, '#8c8470'), sandstone=('LAID:cliff', 2.4, .92, 0, '#9a7c50'), rubble=('TEX:rubble', 2.4, .92, 0, '#6e6654'), brick=('LAID:bellwall', 2.6, .92, 0, '#5c4436'), ashlar=('P2:curtain_granite', 2.4, .86, 0, '#5a5e64'), slate=('OWN:slate', .9, .60, 0, '#3e444c'),
    lime=('OWN:lime', 1.3, .92, 0, '#a8a498'), plaster=('P2:sooty_plaster', 2.6, .92, 0, '#8a8270'), daub=('P2:sooty_plaster', 1.6, .94, 0, '#74604a'), mud=('TEX:dirt_2', 1.2, .92, 0, '#5a4836'), felt=('P2:wool_blanket', .9, .96, 0, '#3c1b59', .5),
    oak=('P2:oak_planks', 1.1, .88, 0, '#5a4a38'), beam=('P2:adzed_beam', 1.1, .88, 0, '#5c4632'), board=('P2:tar_boards', 1.3, .84, 0, '#5a5650'), char=('P2:char_planks', 1.4, .86, 0, '#2c2c2e'), driftwood=('P2:adzed_beam', .9, .92, 0, '#8a8474'), shingle=('TEX:roof_1', 1.8, .92, 0, '#5e5248'), tile=('P2:fishscale_slate', 1.1, .72, 0, '#6a4034'),
    thatch=('OWN:straw', 2.2, .95, 0, '#7e6c48'), reed=('OWN:straw', 1.4, .95, 0, '#8a7a50'), moss=('TEX:moss_1', 1.1, .96, 0, '#4c5a30'), canvas=('P2:hessian', .7, .94, 0, '#8c7c5e', .6), cloth=('OWN:linen', .8, .92, 0, '#7a7062', .5), hide=('OWN:leather', .6, .74, 0, '#5c4030'), bone=('OWN:ivory', .7, .66, 0, '#a89a7c'),
    iron=(None, 1, .55, .5, '#2c2c30'), rust=('P2:heavy_rust', .9, .84, .2, '#6a4030'), lead=('P2:riveted_plate', 1.7, .60, .3, '#4c5058'), copper=('OWN:patina', 1.5, .60, .25, '#5c8272'), brass=('OWN:brass', .5, .46, .65, '#8a6c34'), rope=('P2:hessian', .16, .95, 0, '#8a7654'), tar=(None, 1, .40, 0, '#1a181a'), paint=(None, 1, .62, 0, '#b03a26'), glassy=(None, 1, .16, 0, '#31443f'),
    bark=('TEX:bark_2', 1.1, .94, 0, '#54483a'), paper=('OWN:vellum', .9, .88, 0, '#c88c40'), wax=('OWN:wax', .5, .42, 0, '#b8a478'), fur=('OWN:greatcoat', 1.0, .96, 0, '#4a4038'), wicker=('OWN:plait', .34, .90, 0, '#7a6242'), leaf=(None, 1, .80, 0, '#6a3c1c'), clay=('OWN:wax', 1.1, .80, 0, '#8a5638'), bronze=('P2:bronze_plates', 1.5, .50, .5, '#6a5a3c'), blood=(None, 1, .34, 0, '#4a0e0a'),
    pit=(None, 1, 1., 0, '#0a090a'), glow=(None, 1, .50, 0, '#ffb050'))
UPRIGHT = {'oak', 'char', 'board'}
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f


# ------------------------------------------------------------------------------------------------ cheap shapes: a house has three and a half thousand triangles, and its roof wants half of them
def plank(a, b, w, t, g, n=(0, 0, 1), ragged=0., bow=.006, seg=1, nick=.004):
    """A board from a to b that looks along n: face, two edges, both ends. 10 triangles and 6 for every joint more."""
    a, b, n = A3(*a), A3(*b), unit(n); L = np.linalg.norm(b - a); d = (b - a) / L; s = unit(np.cross(d, n)); n = np.cross(s, d); V, U = [], []; ph = g.uniform(0, 6); e0, e1 = g.uniform(0, ragged, 2), g.uniform(0, ragged, 2); r = g.uniform(0, 9)
    for i in range(seg + 1):
        q = i / seg
        for x, z in ((-.5, -.5), (-.5, .5), (.5, .5), (.5, -.5)): k = int(x > 0); y = e0[k] + (L - e0[k] - e1[k]) * q; V.append(a + d * y + s * x * w * (1 + .03 * math.sin(q * 5 + ph)) + n * (z * t + math.sin(q * 3 + ph) * bow * L) + g.normal(0, nick, 3)); U.append((y, x * w + r + z * t))
    F = []
    for i in range(seg):
        for j in range(3): p, q = i * 4 + j, i * 4 + j + 1; F += [(p, q, q + 4), (p, q + 4, p + 4)]
    e = seg * 4; F += [(0, 2, 1), (0, 3, 2), (e, e + 1, e + 2), (e, e + 2, e + 3)]; F = np.array(F); V = np.array(V); f = F[2]; m = np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]]); return V, F if m @ n > 0 else F[:, ::-1], np.array(U)
def cube(c, s_, g, nick=.008, b=.02, rot=(0, 0, 0)):
    """A box with its edges off: c the middle of its foot, s_ its three measures. 44 triangles."""
    x, y, z = np.array(s_, float) / 2; b = min(b, x * .5, y * .5, z * .5); P = []
    for h, i in ((-y, b), (-y + b, 0), (y - b, 0), (y, b)): P += [(-x + i, h, -z + i), (x - i, h, -z + i), (x - i, h, z - i), (-x + i, h, z - i)]
    V = np.array(P) + g.normal(0, nick, (16, 3)); F = [(0, 1, 2), (0, 2, 3), (12, 14, 13), (12, 15, 14)]
    for i in (0, 4, 8):
        for k in range(4): a, e = i + k, i + (k + 1) % 4; F += [(a, a + 4, e), (e, a + 4, e + 4)]
    return (V + (0, y, 0)) @ turn(rot).T + np.array(c, float), np.array(F), None
def cut(P, t, g=None, nick=0.):
    """A flat thing sawn out of a board: its outline (x, y), t thick; its face looks along +z. The outline may bend in."""
    P = np.array(P, float); n = len(P); P = P if (P[:, 0] * np.roll(P[:, 1], -1) - np.roll(P[:, 0], -1) * P[:, 1]).sum() > 0 else P[::-1]; I = list(range(n)); T = []; cr = lambda a, b, c: (P[b, 0] - P[a, 0]) * (P[c, 1] - P[a, 1]) - (P[b, 1] - P[a, 1]) * (P[c, 0] - P[a, 0]); k = 0
    while len(I) > 3 and k < 400:
        i = k % len(I); a, b, c = I[i - 1], I[i], I[(i + 1) % len(I)]; k += 1
        if cr(a, b, c) > 1e-9 and not any(cr(a, b, q) > 0 and cr(b, c, q) > 0 and cr(c, a, q) > 0 for q in I if q not in (a, b, c)): T.append((a, b, c)); I.pop(i); k = 0
    T.append(tuple(I[:3])); V = np.vstack([np.column_stack([P, np.full(n, t / 2)]), np.column_stack([P, np.full(n, -t / 2)])]); F = T + [(a + n, c + n, b + n) for a, b, c in T]
    for i in range(n): j = (i + 1) % n; F += [(i, i + n, j), (j, i + n, j + n)]
    return V, np.array(F), None
SIGNS = dict(                                                                # what hangs over a door, sawn out of a board one metre high
    eel=[(-.42, .10), (-.30, .02), (-.10, .10), (.06, .26), (.20, .22), (.30, .06), (.46, .04), (.52, .16), (.40, .20), (.34, .36), (.16, .42), (-.02, .36), (-.16, .24), (-.28, .20)], leg=[(-.16, .5), (.16, .5), (.13, .1), (.10, -.28), (.34, -.40), (.34, -.5), (-.10, -.5), (-.10, -.1)], flask=[(-.10, .5), (.10, .5), (.08, .2), (.34, -.2), (.30, -.46), (-.30, -.46), (-.34, -.2), (-.08, .2)],
    horn=[(-.40, .30), (-.10, .34), (.30, .10), (.42, -.30), (.30, -.34), (.10, -.06), (-.36, .16)], tooth=[(-.30, .4), (0, .32), (.30, .4), (.34, .1), (.2, -.46), (.07, -.05), (-.07, -.05), (-.2, -.46), (-.34, .1)], sack=[(-.12, .5), (.12, .5), (.07, .3), (.34, -.1), (.28, -.46), (-.28, -.46), (-.34, -.1), (-.07, .3)], net=[(-.4, .4), (.4, .4), (.24, -.1), (0, -.5), (-.24, -.1)],
    letter=[(-.44, .28), (0, .42), (.44, .28), (.44, -.28), (-.44, -.28)], ear=[(-.10, .46), (.18, .40), (.30, .14), (.18, -.12), (.10, -.44), (-.10, -.46), (-.16, -.2), (-.06, 0), (-.24, .2)], hammer=[(-.40, .42), (.40, .42), (.40, .14), (.08, .14), (.08, -.5), (-.08, -.5), (-.08, .14), (-.40, .14)], key=[(-.16, .44), (.16, .44), (.22, .2), (.05, .06), (.05, -.3), (.24, -.3), (.24, -.44), (-.05, -.44), (-.05, .06), (-.22, .2)], boot=[(-.16, .46), (.14, .46), (.14, -.1), (.40, -.26), (.40, -.44), (-.18, -.44)],
    fish=[(-.46, .0), (-.1, .22), (.2, .12), (.44, .26), (.36, 0), (.44, -.26), (.2, -.12), (-.1, -.22)], bone=[(-.42, .16), (-.28, .06), (.28, .06), (.42, .16), (.46, 0), (.42, -.16), (.28, -.06), (-.28, -.06), (-.42, -.16), (-.46, 0)], gem=[(-.22, .4), (.22, .4), (.4, .14), (0, -.46), (-.4, .14)])


class House(Thing):
    def __init__(s, name, **more):
        n = zlib.crc32(name.encode()); super().__init__(name, n % 99991 + 1, S=1024, out=more.pop('out', 512), true=.86, sat=1.0, web=more.pop('web', 56), mix={}, light=more.pop('light', 1.), relief=.9, keeps=more.pop('keeps', (1., .5)), **more); s.r['two'] = 1; atelier.SIDES = 1; s.wood = np.random.default_rng(n % 2 ** 31)
    def st(s, w, dark=1., shine=None):
        """'oak#4a3a2c': gives back the name it has in this house's own list. dark: another shade of it."""
        b, _, h = w.partition('#')
        if b not in OF: raise SystemExit(f'{s.name}: no stuff called {b}. There are: ' + ' '.join(sorted(OF)))
        f = OF[b]; c = tuple(min(1., x * dark) for x in rgb(h or f[4])); n = 'q_' + b + '_' + ''.join(f'{int(round(x * 255)):02x}' for x in c); s.r['mix'].setdefault(n, dict(pic=f[0], c=c, tile=f[1], rough=f[2], metal=f[3], cloth=f[5] if len(f) > 5 else 0, up=b in UPRIGHT, shine=shine or (1. if b == 'glow' else .42 if b == 'paper' else 0))); return n
    def tris(s): return sum(len(p['F']) for p in s.P)


def house(name, wide=None, deep=None, storeys=None, jut=None, up=0., foot='posts', walls=None, of=None, trim='beam#3a2e24', flood=0., roof=None, cover=None, pitch=None, axis=None, eaves=None, sag=None, wing=None, door=None, arch=False, steps=None, windows=None, lit=.6, glow='#ffb050', shutters=None, round=False, porch=None, sign=None, lamp=None, chimney=None, smoke=True, crooked=None, broken=0., moss=0., blood=.05, extra=None, tris=3500, signs='#8a7a5a', **more):
    T = House(name, blood=blood, **more); g, r = T.g, T.wood; one = lambda L: L[int(r.integers(len(L)))]; near = lambda a, b: float(r.uniform(a, b))
    storeys = storeys if isinstance(storeys, (tuple, list)) else (storeys,) if storeys else one([(2.5,), (2.6, 2.1), (2.5, 2.1), (2.6, 2.2, 2.0)]); n = len(storeys); W, D = (wide or near(4.4, 6.4)) / 2, (deep or near(4.0, 5.2)) / 2; jut = near(0, .34) if jut is None and n > 1 else jut or 0.; walls = (walls or one(['boards', 'lap', 'frame', 'stone', 'lime'])).split(); of = (of or '').split(); own = dict(boards='board', lap='oak', frame='plaster', stone='rubble', brick='brick', lime='lime', hull='board', logs='beam'); kinds = [walls[min(i, len(walls) - 1)] for i in range(n)]; of = [of[min(i, len(of) - 1)] if of else own[k] for i, k in enumerate(kinds)]
    roof = roof or one(['gable', 'gable', 'hip', 'lean', 'mansard']); cover = cover or one(['shingle', 'thatch', 'slate', 'tile']); axis = axis or one(['x', 'z']); pitch = pitch or near(40, 56); eaves = near(.22, .5) if eaves is None else eaves; sag = near(.04, .22) if sag is None else sag; crooked = near(.1, .5) if crooked is None else crooked; chimney = chimney or one(['stone', 'brick', 'pipe', 'none']); porch = porch or one(['none', 'awning', 'posts']); door = door or (near(-W * .4, W * .4), one(['#5a3a28', '#3a4a3c', '#4a3a4c'])); dx, dc, dw, dh = (list(door) + [1.06, 2.0][len(door) - 2:])[:4] if len(door) < 4 else door
    Y = [up]; [Y.append(Y[-1] + h) for h in storeys]; Fr = [D + jut * i for i in range(n)]; Wd = [W + jut * .5 * i for i in range(n)]; top = Y[-1]; tm = T.st(trim); td = T.st(trim, .8); tar = T.st('board#1c1a1c' if kinds[0] != 'stone' else 'stone#26252a'); says = dict(w=round_(W), d=round_(D), h=0, o=0, door=round_(dx), lamps=[], smoke=[]); dark = T.st('pit')
    # a place on a wall: which side, how far along (as one stands before it, to the right), how high, how far out
    def P(q, k, u, v, o=0.): return A3(u, v, Fr[k] + o) if q == 'F' else A3(Wd[k] + o, v, (Fr[k] - D) / 2 - u) if q == 'R' else A3(-Wd[k] - o, v, (Fr[k] - D) / 2 + u) if q == 'L' else A3(-u, v, -D - o)
    span = lambda q, k: Wd[k] if q in 'FB' else (Fr[k] + D) / 2; look = dict(F=(0, 0, 1), R=(1, 0, 0), L=(-1, 0, 0), B=(0, 0, -1))
    def panel(q, k, x0, x1, y0, y1, stuff, o=0., nu=None, nv=None, bump=.0, belly=0., tops=None, f=1.3):
        """A piece of wall: a sheet that may be uneven; its top may run along a line (tops: u -> y)."""
        nu = nu or max(1, int((x1 - x0) / 1.1)); nv = nv or max(1, int((y1 - y0) / 1.1)); X = np.linspace(x0, x1, nu + 1); V, U = [], []
        for j in range(nv + 1):
            for x in X: t = tops(x) if tops else y1; y = y0 + (t - y0) * j / nv; V.append(P(q, k, x, y, o + belly * math.sin(math.pi * min(1, max(0, (y - y0) / max(.1, y1 - y0)))))); U.append((x, y))
        V = np.array(V)
        if bump: V = V + np.array(look[q], float) * (nz(V, f, int(g.integers(1, 900))) * bump)[:, None]
        T.add((V, grid(None, nu, nv), None), stuff)
    def stick(q, k, a, b, w=.16, t=.09, o=.03, stuff=None, seg=1): T.add(plank(P(q, k, *a, o), P(q, k, *b, o), w, t, g, look[q], seg=seg), stuff or tm)
    # ---- walls
    holes = {}                                                              # what takes room on the front: [u0, u1, y0, y1]
    holes[0] = [(dx - dw / 2 - .12, dx + dw / 2 + .12, up, up + dh + .15)]
    for k in range(n):
        kind, stuff, y0, y1 = kinds[k], T.st(of[k]), Y[k], Y[k + 1]
        for q in 'FRL':
            s = span(q, k); cuts = [(y0 - (.25 if k == 0 and not up else 0), y1, stuff)]
            if flood > y0 + .1: c = min(y1, flood); cuts = [(y0 - .25, c, tar)] + ([(c, y1, stuff)] if c < y1 - .05 else [])
            for a, b, m in cuts:
                if kind == 'lap':
                    m2 = max(1, int((b - a) / .27)); h = (b - a) / m2
                    for i in range(m2):
                        if broken and r.random() < broken * .16: continue
                        y = a + i * h; e = g.uniform(-.012, .012, 2); V = np.array([P(q, k, -s, y + e[0], .055), P(q, k, s, y + e[1], .055), P(q, k, s, y + h + .02, .0), P(q, k, -s, y + h + .02, .0), P(q, k, -s, y + e[0], .0), P(q, k, s, y + e[1], .0)]); T.add((V, np.array([(0, 1, 2), (0, 2, 3), (4, 1, 0), (4, 5, 1)]), np.array([(0, y), (2 * s, y), (2 * s, y + h), (0, y + h), (0, y - .05), (2 * s, y - .05)])), m)
                    broken and panel(q, k, -s, s, a, b, dark, -.03, 1, 1)
                elif kind == 'hull':
                    m2 = max(3, int((b - a) / .36)); bow = lambda y: .30 * math.sin(math.pi * np.clip((y - y0) / (y1 - y0), 0, 1) * .8 + .2)
                    for i in range(m2): y, y2 = a + (b - a) * i / m2, a + (b - a) * (i + 1) / m2; X = np.linspace(-s - .02, s + .02, 5); V = np.array([P(q, k, x, y, bow(y) + .035) for x in X] + [P(q, k, x, y2, bow(y2)) for x in X] + [P(q, k, x, y, bow(y) - .02) for x in X]); T.add((V, np.vstack([grid(None, 4, 1), grid(None, 4, 1)[:, ::-1] * 0 + np.array([(10 + j, 11 + j, j) for j in range(4)] + [(11 + j, j + 1, j) for j in range(4)])]), np.array([(x, y) for x in X] + [(x, y2) for x in X] + [(x, y - .04) for x in X])), m)
                elif kind == 'logs':
                    m2 = max(1, int((b - a) / .30)); h = (b - a) / m2
                    for i in range(m2): e = near(.08, .3); T.add(tube([P(q, k, -s - e, a + (i + .5) * h, .02), P(q, k, s + e, a + (i + .5) * h, .02)], h * .56, 6), m)
                else: panel(q, k, -s, s, a, b, m, 0., bump=dict(stone=.10, lime=.045, brick=.03, frame=.02).get(kind, .015), nu=max(2, int(2 * s / (.8 if kind == 'stone' else 1.3))), nv=max(1, int((b - a) / .8)))
                if kind == 'boards':
                    m2 = max(2, int(2 * s / near(.40, .56)))
                    for i in range(m2 + 1):
                        u = -s + 2 * s * i / m2
                        if q == 'F' and k == 0 and abs(u - dx) < dw / 2 + .06: continue
                        if broken and r.random() < broken * .4: continue
                        stick(q, k, (u, a), (u, b + .02), .09, .035, .015, m)
            if flood > y0 + .1 and flood < y1: stick(q, k, (-s, flood), (s, flood), .05, .03, .012, T.st('lime#8a8a78'))
            if kind == 'frame':                                              # sill, plate, posts and braces; the braces lean one way on one side and the other on the other
                stick(q, k, (-s, y0 + .10), (s, y0 + .10), .20, .10, .04); stick(q, k, (-s, y1 - .10), (s, y1 - .10), .20, .10, .04); m2 = max(2, int(2 * s / 1.25))
                for i in range(1, m2):
                    u = -s + 2 * s * i / m2
                    if not (q == 'F' and k == 0 and abs(u - dx) < dw / 2 + .16): stick(q, k, (u, y0 + .1), (u, y1 - .1), .15, .08, .03)
                for i in (0, m2 - 1):
                    a, b = -s + 2 * s * i / m2, -s + 2 * s * (i + 1) / m2
                    if not (q == 'F' and k == 0 and a - .1 < dx < b + .1): stick(q, k, (a if i else b, y0 + .2), (b if i else a, y1 - .2), .13, .07, .02)
            if kind in ('stone', 'brick') and k == 0:                        # dressed stones up the corners
                for i in range(max(2, int((y1 - y0) / .42))): w = .46 if i % 2 else .30; [T.add(cube(P(q, k, e * (s - w / 2 + .05), y0 + i * .42, -.06), (w, .38, .30) if q == 'F' else (.30, .38, w), g, .012, .04), T.st('limestone' if '#' not in trim else 'stone#' + trim.split('#')[1], 1.1)) for e in ((-1, 1) if q == 'F' else (1,) if q == 'R' else (-1,)) if q == 'F']
        panel('B', k, -Wd[k], Wd[k], y0, y1, stuff, nu=1, nv=1)
        if kind != 'stone' and kind != 'brick':
            for sx in (-1, 1): T.add(plank((sx * (Wd[k] + .01), y0 - (.2 if k == 0 and not up else 0), Fr[k] + .01), (sx * (Wd[k] + .01), y1, Fr[k] + .01), .22, .22, g, (sx, 0, 1)), tm if flood < y1 - .3 else td)
        if k and jut > .05:                                                  # the ends of the beams the upper floor rests on
            for i in range(m3 := max(3, int(2 * Wd[k] / .9))): u = -Wd[k] + .14 + (2 * Wd[k] - .28) * i / (m3 - 1); T.add(plank((u, y0 - .09, Fr[k - 1] - .1), (u, y0 - .09, Fr[k] + .10), .15, .17, g, (0, 1, 0)), td)
            T.add((np.array([(-Wd[k], y0, Fr[k - 1]), (Wd[k], y0, Fr[k - 1]), (Wd[k], y0, Fr[k]), (-Wd[k], y0, Fr[k])]), np.array([(0, 1, 2), (0, 2, 3)]), None), td); stick('F', k, (-Wd[k], y0 + .06), (Wd[k], y0 + .06), .20, .10, .05)
    if up > .15:                                                             # what it stands on
        if foot == 'stone': [panel(q, 0, -span(q, 0) - .1, span(q, 0) + .1, -.25, up, T.st('rubble'), .12, bump=.10) for q in 'FRL']
        else:
            for a in (-1, -.05, 1):
                for z in (-D + .2, D - .15): T.add(tube([(a * (W - .15), -.3, z), (a * (W - .15) + near(-.05, .05), up + .05, z)], [.15, .12], 7), td)
            T.add(cube((0, up - .16, 0), (2 * W + .16, .18, 2 * D + .16), g), tm)
    # ---- the roof
    ev, cs, cs2 = eaves, T.st(cover), T.st(cover, .90); tp, soft = math.tan(math.radians(pitch)), cover.split('#')[0] in ('thatch', 'reed', 'moss'); fx, fz, bz = Wd[-1] + .02, Fr[-1] + .02, -D - .02; hole = broken > .25; ridge = top
    def slope(e0, e1, r0, r1, sink=0., out=.0, rows=None, t=None, under=.06):
        """One side of a roof, laid in courses from the eave (e0 to e1) up to the ridge (r0 to r1); sink: how far its middle has gone down."""
        e0, e1, r0, r1 = (A3(*x) for x in (e0, e1, r0, r1)); L = np.linalg.norm((r0 + r1 - e0 - e1) / 2); wide_ = np.linalg.norm(e1 - e0); m = rows or max(3, int(L / (.62 if soft else .44))); nu = max(2, int(wide_ / .85)); th = t or (.17 if soft else .055); nn = unit(np.cross(e1 - e0, (r0 + r1 - e0 - e1) / 2)); nn = nn if nn[1] > 0 else -nn; X = np.linspace(0, 1, nu + 1); w = lambda x, v: (e0 + (e1 - e0) * x) * (1 - v) + (r0 + (r1 - r0) * x) * v - A3(0, sink * (4 * x * (1 - x)) * (.35 + .65 * v), 0)
        for i in range(m):
            v0, v1 = i / m, min(1., (i + 1.28) / m); a = [w(x, v0) + nn * (th * (1.6 if i == 0 and soft else 1.) + g.normal(0, .010)) - unit(r0 + r1 - e0 - e1) * (g.uniform(-.02, .09) if not soft else g.uniform(0, .05)) for x in X]; b = [w(x, v1) + nn * .004 for x in X]; c = [p - nn * (th * (1.5 if soft else .9) + (.10 if i == 0 else 0)) for p in a]; V = np.array(a + b + c); k = nu + 1; F = [f for j in range(nu) if not (hole and .3 < X[j] < .3 + broken * .35 and .25 < v0 < .25 + broken * .5) for f in ((j, j + 1, k + j + 1), (j, k + j + 1, k + j), (2 * k + j, 2 * k + j + 1, j + 1), (2 * k + j, j + 1, j))]
            if not F: continue
            F = np.array(F); q = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ nn; F = F if q > 0 else F[:, ::-1]; ph = near(0, 5); U = np.array([(v0 * L, x * wide_ + ph) for x in X] + [(v1 * L, x * wide_ + ph) for x in X] + [(v0 * L - .1, x * wide_ + ph) for x in X]); T.add((V, F, U), cs if i % 2 else cs2 if not soft else cs)
        if not under: return
        V = np.array([w(x, v) - nn * under for v in (0, 1) for x in X]); F = grid(None, nu, 1); q = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ nn; T.add((V, F if q < 0 else F[:, ::-1], None), td)          # its underside, dark
        if hole: V = np.array([w(x, v) - nn * .22 for v in (.2, .9) for x in (.25, .75)]); T.add((V, np.array([(0, 1, 3), (0, 3, 2)]) if np.cross(V[1] - V[0], V[3] - V[0]) @ nn > 0 else np.array([(0, 3, 1), (0, 2, 3)]), None), dark); [T.add(plank(w(x, .15), w(x + near(-.05, .05), .92), .12, .10, g, nn), tm) for x in (.36, .5, .62)]
    def comb(a, b, w=.26, sink=0.):
        a, b = A3(*a), A3(*b); m = max(2, int(np.linalg.norm(b - a) / .8)); Q = [a + (b - a) * t - A3(0, sink * 4 * t * (1 - t), 0) for t in np.linspace(0, 1, m + 1)]; T.add(tube(Q, [w * .5 * (1 + g.normal(0, .08)) for _ in Q], 6, flat=.8), cs if soft else td)
    def gables(cz, hw, base, h, q, k, stuff):
        """The wall under a gable that looks to the front (q F) or to a side."""
        s = span(q, k); panel(q, k, -s, s, base, base + h, stuff, nu=4, nv=2, tops=lambda u: base + h * (1 - abs(u) / s) + .001); a = A3(*P(q, k, -s - ev * .7, base - ev * .7 * h / s, .16)); [T.add(plank(P(q, k, e * (s + ev), base - ev * h / s, .22), P(q, k, 0, base + h, .22), .24, .07, g, look[q], seg=2), tm) for e in (-1, 1)]
    ws = T.st(of[-1], .96)
    if roof in ('gable', 'mansard', 'hull', 'bell') and axis == 'z':
        h = fx * tp; ridge = top + h; z0, z1 = bz - .12, fz + ev
        if roof == 'gable': gables(0, fx, top, h, 'F', n - 1, ws); [slope((e * (fx + ev), top - ev * tp, z1), (e * (fx + ev), top - ev * tp, z0), (0, ridge, z1), (0, ridge, z0), sag) for e in (-1, 1)]; comb((0, ridge + .05, z0), (0, ridge + .05, z1), .3, sag)
    elif roof == 'gable':
        hz = (fz - bz) / 2; mz = (fz + bz) / 2; h = hz * tp; ridge = top + h; x0 = fx + ev * .7
        for q in 'RL': panel(q, n - 1, -span(q, n - 1), span(q, n - 1), top, top + h, ws, nu=4, nv=2, tops=lambda u: top + h * (1 - abs(u) / span('R', n - 1)) + .001); [T.add(plank(P(q, n - 1, e * (hz + ev), top - ev * tp, .2 + ev * .5), P(q, n - 1, 0, ridge, .2 + ev * .5), .22, .07, g, look[q], seg=2), tm) for e in (-1, 1)]
        slope((-x0, top - ev * tp, fz + ev), (x0, top - ev * tp, fz + ev), (-x0, ridge, mz), (x0, ridge, mz), sag); slope((-x0, top - ev * tp, bz - ev), (x0, top - ev * tp, bz - ev), (-x0, ridge, mz), (x0, ridge, mz), sag, rows=3); comb((-x0, ridge + .05, mz), (x0, ridge + .05, mz), .3, sag)
    if roof in ('mansard',) or (roof in ('hip', 'tent', 'bell')):
        mz, hz = (fz + bz) / 2, (fz - bz) / 2; y0, a, b = top, fx + ev, hz + ev
        if roof == 'mansard': steps_ = [(1.0, .62, 2.1), (.62, .0, .55)]
        elif roof == 'bell': steps_ = [(1.0, .62, .55), (.62, .34, 1.5), (.34, .06, 3.2)]
        else: steps_ = [(1.0, .0, tp)]
        y = y0 - (ev * tp if roof in ('hip', 'tent') else .12)
        for s0, s1, sl in steps_:
            m = min(a, b); a0, b0, a1, b1 = (a - m * (1 - s0), b - m * (1 - s0), a - m * (1 - s1), b - m * (1 - s1)) if roof != 'tent' else (a * s0, b * s0, a * s1, b * s1); hh = m * (s0 - s1) * sl; y2 = y + hh; sk = sag if s1 < .1 else 0; un = 0 if s0 < 1 else .06 if s1 < .1 else .16
            slope((-a0, y, mz + b0), (a0, y, mz + b0), (-a1, y2, mz + b1), (a1, y2, mz + b1), sk, under=un); slope((a0, y, mz + b0), (a0, y, mz - b0), (a1, y2, mz + b1), (a1, y2, mz - b1), under=un); slope((-a0, y, mz - b0), (-a0, y, mz + b0), (-a1, y2, mz - b1), (-a1, y2, mz + b1), under=un); slope((a0, y, mz - b0), (-a0, y, mz - b0), (a1, y2, mz - b1), (-a1, y2, mz - b1), rows=3, under=un)
            [T.add(tube([(e * a0, y + .05, mz + f * b0), (e * a1, y2 + .05, mz + f * b1)], [.10, .09], 5), cs if soft else td) for e in (-1, 1) for f in (1, -1)]; y = y2
        ridge = y; comb((-a1 - .05, ridge + .04, mz + b1), (a1 + .05, ridge + .04, mz - b1), .28, sag) if a1 > .3 or b1 > .3 else T.add(tube([(0, ridge - .1, mz), (0, ridge + .8, mz)], [.07, .02], 6), T.st('iron'))
    if roof == 'lean':
        h = (fz - bz) * math.tan(math.radians(min(pitch, 34))); ridge = top + h
        for q in 'RL': panel(q, n - 1, -span(q, n - 1), span(q, n - 1), top, top + h, ws, nu=3, nv=2, tops=lambda u, q=q: top + h * (.5 + (u if q == 'R' else -u) / (2 * span('R', n - 1))) + .001)
        panel('B', n - 1, -Wd[-1], Wd[-1], top, ridge, ws, nu=1, nv=1); k = h / (fz - bz); slope((-fx - ev, top - ev * k, fz + ev), (fx + ev, top - ev * k, fz + ev), (-fx - ev, ridge + .02, bz - .1), (fx + ev, ridge + .02, bz - .1), sag); comb((-fx - ev, ridge + .06, bz - .1), (fx + ev, ridge + .06, bz - .1), .24, sag * .3)
    if roof == 'hull':                                                       # somebody's boat, keel up: strakes run its length, and it is closed fore and aft
        z0, z1, h = bz - .3, fz + ev + .35, fx * tp * .9; ridge = top + h; m, k = 7, 8
        for e in (-1, 1):
            for i in range(m):
                V, U = [], []
                for t in (i / m, (i + 1.12) / m):
                    for j in range(k + 1):
                        q = j / k; z = z0 + (z1 - z0) * q; full = 1 - (.10 * (2 * q - 1) ** 4 if q > .5 else .82 * abs(2 * q - 1) ** 3.2); a = min(1., t) * math.pi / 2; x = (fx + ev) * full * math.cos(a) ** .8 if a < 1.56 else 0.; y = top - .22 + h * math.sin(a) ** 1.15 * (1 - .10 * abs(2 * q - 1) ** 2) + (.30 * abs(2 * q - 1) ** 3); o = .045 if t == i / m else .0; V.append((e * (x + o), y + o * .4, z)); U.append((z, t * 2.2 + i * .37))
                V = np.array(V); F = grid(None, k, 1); w = sum(np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]]) @ A3(e, .6, 0) for f in F); T.add((V, F if w > 0 else F[:, ::-1], np.array(U)), cs if i % 2 else cs2)
        T.add(plank((0, ridge + .02, z0 + .1), (0, ridge + .02, z1 - .1), .12, .22, g, (0, 1, 0), seg=4), td); s = Wd[-1]; panel('F', n - 1, -s, s, top, top + h, ws, nu=6, nv=2, tops=lambda u: top + h * .93 * max(0., 1 - (abs(u) / s) ** 2.4) ** .6); T.add(plank((0, top - .1, z1 - .12), (0, ridge + .25, z1 + .06), .16, .14, g), td)
    if roof == 'flat':
        ridge = top + .55; T.add((np.array([(-fx, top + .05, bz), (fx, top + .05, bz), (fx, top + .05, fz), (-fx, top + .05, fz)]), np.array([(0, 2, 1), (0, 3, 2)]), None), cs)
        for a, b in (((-fx, fz), (fx, fz)), ((fx, fz), (fx, bz)), ((-fx, bz), (-fx, fz)), ((fx, bz), (-fx, bz))):
            L = math.hypot(b[0] - a[0], b[1] - a[1]); m = max(2, int(L / .9))
            for i in range(m):
                if broken and r.random() < broken * .5: continue
                t = (i + .5) / m; T.add(cube((a[0] + (b[0] - a[0]) * t, top - .02, a[1] + (b[1] - a[1]) * t), (L / m + .02 if a[1] == b[1] else .26, .55 + (.18 if i % 2 else 0) * (kinds[-1] == 'stone'), .26 if a[1] == b[1] else L / m + .02), g, .012), ws)
    if wing and roof not in ('flat', 'lean', 'tent', 'hull'):                                                                 # a small gable of its own over the door
        w, h = min(1.35, W * .5), min(1.35, W * .5) * 1.25; x = float(np.clip(dx, -fx + w + .1, fx - w - .1)); y = top - .12; T.add((np.array([(x - w, y, fz + .16), (x + w, y, fz + .16), (x, y + h, fz + .16)]), np.array([(0, 1, 2)]), None), ws); back_ = fz - (h + .1) / tp if axis == 'x' else fz - .9
        for e in (-1, 1): slope((x + e * (w + .2), y - .2 * h / w, fz + .42), (x + e * (w + .2), y - .2 * h / w, back_), (x, y + h, fz + .42), (x, y + h, back_), 0., rows=3); T.add(plank((x + e * (w + .2), y - .2 * h / w, fz + .44), (x, y + h, fz + .44), .16, .06, g), tm)
    # ---- the front: door, windows, and whether somebody is in
    pane, blind = T.st('glow' + glow), T.st('glassy'); wins = [int(x) for x in windows.split()] if isinstance(windows, str) else list(windows) if windows is not None else [1] + [2] * (n - 1); alight = 0
    def window(q, k, u, y, w, h, on):
        nonlocal alight; o = .30 * math.sin(math.pi * .5) if kinds[k] == 'hull' else 0.; alight += on
        if round: T.add(tube([P(q, k, u, y, o - .02), P(q, k, u, y, o + .10)], h * .44, 10), T.st('brass')); T.add(tube([P(q, k, u, y, o + .02), P(q, k, u, y, o + .112)], h * .34, 10), pane if on else blind); return
        V = np.array([P(q, k, u - w / 2, y - h / 2, o + .035), P(q, k, u + w / 2, y - h / 2, o + .035), P(q, k, u + w / 2, y + h / 2, o + .035), P(q, k, u - w / 2, y + h / 2, o + .035)]); T.add((V, np.array([(0, 1, 2), (0, 2, 3)]), None), pane if on else blind)
        for a, b, t in (((u - w / 2 - .08, y - h / 2 - .04), (u + w / 2 + .08, y - h / 2 - .04), .12), ((u - w / 2 - .08, y + h / 2 + .04), (u + w / 2 + .08, y + h / 2 + .04), .10), ((u - w / 2 - .03, y - h / 2), (u - w / 2 - .03, y + h / 2), .09), ((u + w / 2 + .03, y - h / 2), (u + w / 2 + .03, y + h / 2), .09)): stick(q, k, a, b, t, .10, o + .05)
        stick(q, k, (u, y - h / 2), (u, y + h / 2), .035, .03, o + .05); stick(q, k, (u - w / 2, y + h * .1), (u + w / 2, y + h * .1), .035, .03, o + .05)
        if shutters:
            for e in (-1, 1): a = near(8, 40); m = plank((0, -h / 2, 0), (0, h / 2, 0), w * .5, .035, g); V = m[0] + (e * w * .25, 0, 0); R = turn((0, -e * a, 0)); M = {'F': np.eye(3), 'R': turn((0, 90, 0)), 'L': turn((0, -90, 0))}[q]; T.add(((V @ R.T) @ M.T + P(q, k, u + e * (w / 2 + .05), y, o + .07), m[1], m[2]), T.st('oak' + shutters))
    for k in range(n):
        h = min(1.05, storeys[k] * .44); y = Y[k] + storeys[k] * .56; m = wins[min(k, len(wins) - 1)]; free = [u for u in np.linspace(-Wd[k] + .75, Wd[k] - .75, max(m + (k == 0), 1) if m + (k == 0) > 1 else 1) if k or abs(u - dx) > dw / 2 + .55]
        for u in free[:m]: window('F', k, u + near(-.06, .06), y, near(.62, .80), h, r.random() < lit or (k == n - 1 and not alight and lit > 0))
        if span('R', k) > 1.4: [window(q, k, near(-.3, .3), y, .6, h * .9, r.random() < lit * .8) for q in 'RL']
    fz0 = Fr[0] + (.30 if kinds[0] == 'hull' else 0.); y0 = up; dm = T.st('oak' + dc); T.add((np.array([(dx - dw / 2, y0 - .1, fz0 + .02), (dx + dw / 2, y0 - .1, fz0 + .02), (dx + dw / 2, y0 + dh, fz0 + .02), (dx - dw / 2, y0 + dh, fz0 + .02)]), np.array([(0, 1, 2), (0, 2, 3)]), None), dark); m = 4
    for i in range(m): u = dx - dw / 2 + dw * (i + .5) / m; T.add(plank((u, y0, fz0 + .05), (u, y0 + dh * (1 if not arch else .90 + .10 * math.sin((i + .5) / m * math.pi)), fz0 + .05), dw / m * .95, .04, g), dm)
    for y in (.35, 1.45): T.add(plank((dx - dw / 2 + .05, y0 + y, fz0 + .085), (dx + dw / 2 - .1, y0 + y, fz0 + .085), .08, .02, g), T.st('iron'))
    for e in (-1, 1): T.add(plank((dx + e * (dw / 2 + .08), y0 - .1, fz0 + .06), (dx + e * (dw / 2 + .08), y0 + dh + .04, fz0 + .06), .17, .16, g), tm)
    if arch: Q = [(dx + math.cos(a) * (dw / 2 + .08), y0 + dh + .02 + math.sin(a) * dw * .34, fz0 + .06) for a in np.linspace(0, math.pi, 7)]; T.add(tube(Q, .11, 5), tm); T.add((np.array(Q + [(dx, y0 + dh, fz0 + .03)]), np.array([(7, i, i + 1) for i in range(6)]), None), pane if lit > .3 else dark)
    else: T.add(plank((dx - dw / 2 - .22, y0 + dh + .11, fz0 + .08), (dx + dw / 2 + .22, y0 + dh + .11, fz0 + .08), .20, .20, g), tm)
    steps = (1 if up < .3 else max(1, int(__import__('builtins').round(up / .24)))) if steps is None else steps
    for i in range(steps): h = max(.12, up * (i + 1) / (steps + 1)) if up > .3 else .12; T.add(cube((dx, h - .12 if up > .3 else 0, fz0 + .22 + .30 * (steps - 1 - i)), (dw + .5, .13, .36), g), T.st('stone') if kinds[0] in ('stone', 'brick', 'lime') else td)
    if porch in ('posts', 'awning') and door:
        h = y0 + dh + .42; w, o = dw / 2 + (.62 if porch == 'posts' else .5), 1.15 if porch == 'posts' else .95; says['o'] = o if porch == 'posts' else 0
        if porch == 'posts': [T.add(plank((dx + e * w, -.1, fz0 + o - .1), (dx + e * w, h + .02, fz0 + o - .1), .14, .14, g, (0, 0, 1)), tm) for e in (-1, 1)]; T.add(plank((dx - w - .1, h, fz0 + o - .08), (dx + w + .1, h, fz0 + o - .08), .14, .14, g), tm); slope((dx - w - .2, h + .02, fz0 + o + .14), (dx + w + .2, h + .02, fz0 + o + .14), (dx - w - .2, h + .62, fz0 - .02), (dx + w + .2, h + .62, fz0 - .02), .03, rows=3)
        else:
            m, cl = 7, T.st('canvas' + (shutters or dc)); X = np.linspace(-w - .15, w + .15, m + 1); V = [(dx + x, h + .5, fz0 + .02) for x in X] + [(dx + x, h + .16 + .03 * (i % 2), fz0 + o * .6) for i, x in enumerate(X)] + [(dx + x, h - .06, fz0 + o) for i, x in enumerate(X)] + [(dx + x, h - .30 - .07 * (i % 2), fz0 + o + .02) for i, x in enumerate(X)]; T.add((np.array(V), grid(None, m, 3)[:, ::-1], None), cl); T.add((np.array(V) - (0, .02, .01), grid(None, m, 3), None), cl); [T.add(tube([(dx + e * w, h - .75, fz0 + .02), (dx + e * (w + .05), h - .09, fz0 + o - .03)], .025, 5), T.st('iron')) for e in (-1, 1)]
    if porch == 'stair' and n > 1:                                          # up the outside to the floor above
        e = 1 if dx < 0 else -1; m = 7; x0, x1 = e * (W + .1), e * .1
        for i in range(m): t = (i + .5) / m; T.add(cube((x0 + (x1 - x0) * t, Y[1] * (i + 1) / (m + 1) - .05, fz0 + .5), (abs(x1 - x0) / m + .06, .07, .85), g), tm)
        for z in (.1, .9): T.add(plank((x0, .05, fz0 + z), (x1, Y[1] - .05, fz0 + z), .24, .07, g), td)
        T.add(plank((x0, 1.0, fz0 + .92), (x1, Y[1] + .85, fz0 + .92), .07, .07, g), tm); [T.add(plank((x0 + (x1 - x0) * t, Y[1] * t, fz0 + .92), (x0 + (x1 - x0) * t, Y[1] * t + .95, fz0 + .92), .07, .07, g), tm) for t in (.04, .5, .96)]
    # ---- what hangs, burns and smokes
    if sign:
        e = 1 if dx <= 0 else -1; x = float(np.clip(dx + e * (dw / 2 + .75), -W + .3, W - .3)); y = min(Y[1] - .1 if n > 1 else top - .1, 2.75 + up); z = fz0 + 1.02; T.add(tube([(x, y, fz0 - .05), (x, y, fz0 + 1.45)], .03, 5), T.st('iron')); T.add(tube([(x, y - .5, fz0), (x, y - .02, fz0 + .8)], .022, 4), T.st('iron')); [T.add(tube([(x, y, z + o), (x, y - .16, z + o)], .012, 3), T.st('iron')) for o in (-.26, .26)]
        if sign in SIGNS: m = cut(np.array(SIGNS[sign]) * .92, .07); T.add((m[0] @ turn((0, 90, 0)).T + (x, y - .62, z), m[1], None), T.st('paint' + signs))
        else: T.add(plank((x, y - .16, z), (x, y - .80, z), .66, .06, g, (1, 0, 0)), T.st('oak' + signs))
    if lamp or lit > 0:
        lx, ly = lamp if isinstance(lamp, (tuple, list)) else (dx + (dw / 2 + .32) * (-1 if dx <= 0 and sign else 1), up + 1.95); z = fz0 + .24; T.add(tube([(lx, ly + .22, fz0), (lx, ly + .26, z)], .02, 4), T.st('iron')); T.add(tube([(lx, ly - .14, z), (lx, ly - .04, z), (lx, ly + .10, z), (lx, ly + .2, z)], [.055, .10, .10, .03], 6), pane); T.add(tube([(lx, ly + .10, z), (lx, ly + .24, z)], [.13, .02], 6), T.st('iron')); says['lamps'].append([round_(lx), round_(ly), round_(z + .2), glow, 24, 8.5])
        if n > 1 and alight: says['lamps'].append([0, round_(Y[1] + 1.2), round_(Fr[1] + .9), glow, 10, 6])
    if chimney != 'none':
        e = -1 if dx > 0 else 1; x, z = e * W * near(.45, .7), -D * near(.1, .5); at = ridge - (abs(x) * tp if axis == 'z' and roof in ('gable', 'mansard', 'bell') else 0); y0 = min(at, ridge) - 1.6; y1 = ridge + near(.5, .9)
        if chimney in ('stone', 'brick'): c = T.st('rubble' if chimney == 'stone' else 'brick'); w = near(.62, .8); T.add(cube((x, y0, z), (w, y1 - y0, w * .9), g, .02, .05), c); T.add(cube((x, y1 - .1, z), (w + .16, .16, w * .9 + .16), g, .015, .04), c); T.add(cube((x, y1 + .04, z), (w * .55, .06, w * .5), g, .0, .01), dark); [T.add(cube((x + o, y1 + .06, z), (.2, .3, .2), g, .01, .03), T.st('brick', .9)) for o in (-.17, .17)]
        elif chimney == 'pipe': T.add(tube([(x, y0, z), (x, y1 - .1, z), (x + .05, y1 + .35, z)], .12, 7), T.st('rust')); T.add(tube([(x + .05, y1 + .42, z), (x + .05, y1 + .58, z)], [.24, .02], 7), T.st('rust'))
        elif chimney == 'vents':                                             # a slatted lantern on the ridge: a smokehouse breathes out of it
            x, z = (0, (fz + bz) / 2 - .2) if axis == 'z' else (0, (fz + bz) / 2); y1 = ridge + .7; [T.add(cube((x + a, ridge - .35, z + b), (.12, 1.05, .12), g), tm) for a in (-.45, .45) for b in (-.6, .6)]; T.add(cube((x, ridge - .3, z), (.72, .85, 1.0), g), dark); [T.add(plank((x + a * .5, ridge - .1 + i * .22, z - .62), (x + a * .5, ridge - .1 + i * .22, z + .62), .15, .025, g, (a, -.8, 0)), tm) for i in range(3) for a in (-1, 1)]; [T.add(plank((x - .5, ridge - .1 + i * .22, z + .64), (x + .5, ridge - .1 + i * .22, z + .64), .15, .025, g, (0, -.8, 1)), tm) for i in range(3)]; [slope((x + a * .7, y1 - .12, z + .85), (x + a * .7, y1 - .12, z - .85), (x, y1 + .42, z + .85), (x, y1 + .42, z - .85), 0, rows=2) for a in (-1, 1)]
        smoke and says['smoke'].append([round_(x), round_(y1 + .4), round_(z)])
    if broken > .15:                                                         # a beam that keeps it from lying down
        e = 1 if dx < 0 else -1; T.add(plank((e * (W + 1.0), -.15, D * .3), (e * (W + .02), min(top, 3.0), D * .1), .2, .2, g, (0, 0, 1), seg=2), tm)
    if moss: [T.spot((near(-W, W), ridge - near(.3, 2.2), near(0, fz)), near(.3, .8), (.10, .13, .05), min(1., moss), .95) for _ in range(int(3 + 9 * moss))]
    q = type('Q', (), dict(w=W, d=D, y=Y, f=Fr, top=top, ridge=ridge, P=P, stick=stick, slope=slope, says=says, door=(dx, dw, dh), one=one, near=near))
    if extra: extra(T, q)
    # ---- years: out of true, more with every metre
    if crooked:
        a, b, c = g.uniform(-1, 1), g.uniform(-.6, 1), g.uniform(0, 6)
        for p in T.P: v = p['V']; t = np.clip(v[:, 1] - 1.6, 0, 20); v[:, 0] += crooked * (a * .035 * t + .03 * np.sin(v[:, 1] * 1.1 + c) * (t > 0)); v[:, 2] += crooked * b * .022 * t
    hi = max(float(p['V'][:, 1].max()) for p in T.P); says['h'] = round_(hi); m = T.tris()
    for _ in range(4):                                                       # no heavier than it may be: the finest parts give first
        if T.tris() <= tris: break
        over = T.tris() - tris; L = [p for p in T.P if len(p['F']) > 40 and p['U'] is None]; tot = sum(len(p['F']) for p in L)
        if not tot: break
        for p in L: p['V'], p['F'] = thin(p['V'], p['F'], max(16, int(len(p['F']) * max(.4, 1 - over / tot * 1.05))))
    T.tris() > tris * 1.05 and print('HEAVY', name, T.tris(), 'triangles, may have', tris); T.r['says'] = says; return T
round_ = lambda v: float(f'{v:.2f}')


# ------------------------------------------------------------------------------------------------ what stands about in a town: the same list of stuffs with no house round it, and the few shapes that every town wants
def stands(name, out=384, **k): return House(name, out=out, blood=k.pop('blood', .04), **k)
def pole(T, a, b, r=.10, r2=None, w='beam', n=6): return T.add(tube([a, tuple((np.array(a) + np.array(b)) / 2 + T.g.normal(0, r * .2, 3)), b], [r, r * .95, r2 or r * .85], n), T.st(w))
def lash(T, c, r, k=3, d=.045, w='rope'): [T.add(tube([(c[0] + math.cos(t) * r, c[1] + i * d, c[2] + math.sin(t) * r) for t in np.linspace(0, TAU, 8)], d * .52, 4, cap=False), T.st(w)) for i in range(k)]
def rope(T, a, b, sag=0., r=.012, n=3, k=5, w='rope#5c5040'): a, b = np.array(a, float), np.array(b, float); T.add(tube([a + (b - a) * t - np.array([0, sag * 4 * t * (1 - t), 0]) for t in np.linspace(0, 1, k if sag else 2)], r, n, cap=False), T.st(w))
def pot(T, c, r=.2, h=.4, w='clay', n=9, form=0, fill=None):
    """A vessel with its foot at c. form: 0 jar, 1 bowl, 2 tall, 3 vat. fill: a stuff that stands in it."""
    P = [[(.55, 0), (.92, .18), (1., .45), (.80, .75), (.42, .92), (.52, 1.)], [(.35, 0), (.75, .35), (1., .9), (1.05, 1.), (.92, .92)], [(.45, 0), (.80, .25), (.85, .60), (.45, .86), (.40, 1.)], [(.90, 0), (1., .12), (.98, .9), (1.05, 1.), (.90, .97)]][form % 4]; V, F, U = lathe([(r * a, h * b) for a, b in P], n); T.add((V + np.array(c, float), F, U), T.st(w))
    if fill: y = c[1] + h * (.86 if form in (1, 3) else .97); k = r * (.88 if form in (1, 3) else .40); T.add(tube([(c[0], y - .03, c[2]), (c[0], y, c[2])], [k, k * .98], n), T.st(fill))
def flap(T, a, b, L, w, folds=3, n=8, m=4, blow=(0, 0, .12), y=None, k=1.):
    """A cloth that hangs from the line a-b, L long; blow: how the wind has it at the lower edge. Both its sides are seen: say T.r['two'] = 1."""
    a, b, B = np.array(a, float), np.array(b, float), np.array(blow, float); s = unit(np.cross(b - a, (0, 1, 0))); V = np.array([a + (b - a) * i / n - np.array([0, L * j / m * (1 + .04 * math.sin(i * 2.3)), 0]) + s * (.055 * k * math.sin(i / n * folds * TAU + a[0] * 3) * (.3 + j / m)) + B * (j / m) ** 1.6 for j in range(m + 1) for i in range(n + 1)]); T.add((V, grid(None, n, m)[:, ::-1], None), T.st(w)); return V
def spread(T, P, w, n=6, m=4, sag=.15, slit=0):
    """A cloth between four points (a b on one side, c d on the other), hanging through in the middle; slit: into how many strips it is cut."""
    a, b, c, d = [np.array(p, float) for p in P]; k = max(1, slit)
    for q in range(k):
        u0, u1 = q / k + (.10 / k if slit else 0), (q + 1) / k - (.22 / k if slit else 0); V = np.array([(a + (b - a) * u) * (1 - v) + (d + (c - d) * u) * v - np.array([0, sag * 4 * v * (1 - v) * (1 + .3 * math.sin(q * 2.1 + u * 3)) + .02 * math.sin(v * 9 + q), 0]) for j in range(m + 1) for v in [j / m] for i in range((n if not slit else 1) + 1) for u in [u0 + (u1 - u0) * i / (n if not slit else 1)]]); T.add((V, grid(None, n if not slit else 1, m), None), T.st(w))
