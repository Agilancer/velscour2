"""Does a model look as if it belonged here? Measures how it is painted and built and holds it against everything of its kind that is already in the game.
  . tools/meshy/env.sh; $PY tools/tests/paint.py                 every model there is, and the middle and the edges of each kind   (a minute)
  . tools/meshy/env.sh; $PY tools/tests/paint.py <name> ...      these models: what is outside the usual, and which way to go
  ... --write                                                    writes the bands down again (docs/look/bands.json): only when the critics have passed a whole round
L lightness, S saturation, R roughness, M metal: the 10th, 50th and 90th hundredth of the painted surface, by area. n: how strong the relief is."""
import glob, json, os, re, struct, sys
from multiprocessing import Pool
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, os.path.join(ROOT, 'tools', 'borrow')); import measure
DIR, BANDS = os.path.join(ROOT, 'assets', 'models'), os.path.join(ROOT, 'docs', 'look', 'bands.json')
HERO = 'paladin ranger wizard necromancer barbarian dragoon totem_master death_knight arcane_sorcerer carrion_witch bard slime_lord boomerang_knight lancer dragon_knight gunner monk rogue ninja vampire'.split()
BOSS = 'lintel_god third_pallbearer orchard_skin bone_matron kneeling_reliquary mortheus hollow_abbot spore_bride express_chief hammer_itself ice_bride barrow_bridegroom old_tuskfather coffin_sexton toll_keeper last_trumpeter meat_altar'.split()
BOSS += ['mill_miller']
# and whoever a land in src/lands says is one: a line with boss: 1, or role: 'guardian'
BOSS += [n for f in glob.glob(os.path.join(ROOT, 'src', 'lands', '*', '*.js')) if os.path.basename(os.path.dirname(f)) != 'quick' for n in re.findall(r"(?m)^\s*([a-z][a-z0-9_]*): (?:foe\(|\{)(?=.*(?:\bboss: 1\b|role: 'guardian'))", open(f, encoding='utf8').read())]
# a creature that belongs to one land alone is a foe like any other, not a piece of furniture: every name with a body of its own in a land's foes.js
FOES = {n for f in glob.glob(os.path.join(ROOT, 'src', 'lands', '*', 'foes.js')) for n in re.findall(r"(?m)^\s*(v_[a-z0-9_]+): (?:foe\(|\{|[a-z]+\()", open(f, encoding='utf8').read())}
MOST = dict(suit=26000, foe=21000, guardian=27000, beast=9000, weapon=8000, person=14000, wall=11000, prop=9000)                    # triangles nobody may go over


def kind(n):
    if any(n.startswith(h + '_') for h in HERO): return 'suit'
    if n in BOSS: return 'guardian'
    if n in FOES: return 'foe'
    if n.startswith('v_'): return 'wall' if '_wall' in n else 'prop'          # what belongs to one land alone
    for p, k in (('w_', 'weapon'), ('beast_', 'beast'), ('minion_', 'beast'), ('folk_', 'person'), ('npc_', 'person'), ('t_wall', 'wall'), ('t_', 'prop'), ('p_', 'prop'), ('h_', 'prop'), ('x_', 'prop'), ('house_', 'house'), ('g_', 'gib'), ('l_', 'loot')):
        if n.startswith(p): return k
    return 'foe'


def near(f):
    """Triangles of the finest version alone (extras.lods: [first index, how many] from fine to coarse; a suit: `whole`, all six pieces worn together); None if there is only one."""
    with open(f, 'rb') as h: h.seek(12); n = struct.unpack('<I', h.read(4))[0]; h.read(4); g = json.loads(h.read(n))
    E = [x['extras'] for x in g['nodes'] + g['meshes'] if x.get('extras')]; L = [e['whole'] for e in E if e.get('whole')] or [e['lods'][0] for e in E if e.get('lods')]; return L[0][1] // 3 if L else None


def one(f):
    n = os.path.basename(f)[:-4]
    try: r = measure.stats(f); r['tris'] = near(f) or r['tris']; return n, kind(n), {**{f'{k}{q}': float(r[k][i]) for k in 'LSRM' for i, q in enumerate((10, 50, 90))}, 'n': float(r['n']), 'tris': int(r['tris']), 'tex': int(r['tex']), 'kb': int(r['kb']), 'h': r['h']}
    except Exception as e: return n, kind(n), {'fault': f'{type(e).__name__}: {e}'}


SAY = dict(L10='its darks', L50='it as a whole', L90='its lights', S50='its colour as a whole', S90='its loudest colour', R50='its surface', n='its relief')
MORE = dict(L10=('too dark: lift the darks, black is not paint', 'too pale: it needs shadows of its own'), L50=('darker than its kind', 'lighter than its kind'), L90=('no light spot for the eye', 'near white: bone is yellow-grey'), S50=('greyer than its kind', 'more colourful than its kind'), S90=('nothing in it has colour', 'too loud'), R50=('wet or plastic', 'chalky'), n=('flat: no relief', 'noisy relief: mush at game distance'))

if __name__ == '__main__':
    arg = [a for a in sys.argv[1:] if not a.startswith('--')]; files = [os.path.join(DIR, a + '.glb') for a in arg] if arg else sorted(glob.glob(DIR + '/*.glb'))
    with Pool(2) as P: R = P.map(one, files, 8)
    bad = [(n, v['fault']) for n, k, v in R if 'fault' in v]; R = [r for r in R if 'fault' not in r[2]]
    if not arg:
        B = {}
        for k in sorted({k for _, k, _ in R}):
            L = [v for _, q, v in R if q == k]; B[k] = {'count': len(L), **{m: [round(float(x), 3) for x in np.quantile([v[m] for v in L], (.03, .5, .97))] for m in ('L10', 'L50', 'L90', 'S50', 'S90', 'R50', 'M50', 'n', 'tris', 'tex', 'kb')}}
            b = B[k]; print(f"{k:9s}{len(L):4d}  " + '  '.join(f'{m} {b[m][0]:.2f} {b[m][1]:.2f} {b[m][2]:.2f}' for m in ('L10', 'L50', 'L90', 'S50', 'S90', 'R50', 'n')) + f"  triangles {b['tris'][1]:.0f} (most {b['tris'][2]:.0f})  paint {b['tex'][1]:.0f}  KB {b['kb'][1]:.0f}")
        if '--write' in sys.argv: os.makedirs(os.path.dirname(BANDS), exist_ok=True); json.dump(B, open(BANDS, 'w'), indent=1)
    B = json.load(open(BANDS)) if os.path.exists(BANDS) else {}; odd = 0
    for n, k, v in R:
        say = [f"{SAY[m]} {v[m]:.2f} (its kind {B[k][m][0]:.2f} to {B[k][m][2]:.2f}): {MORE[m][v[m] > B[k][m][2]]}" for m in SAY if k in B and not B[k][m][0] - .01 <= v[m] <= B[k][m][2] + .01]
        if v['tris'] > MOST.get(k, 1e9): bad.append((n, f"{v['tris']} triangles, {MOST[k]} is the most for a {k}"))
        if arg: print(f"{n} ({k}): " + ('like its kind' if not say else ''));
        if say: odd += 1; print(*[f"   {'' if arg else n + ': '}{s}" for s in say], sep='\n') if arg or '--all' in sys.argv else None
    if not arg: print(f'{odd} models of {len(R)} stand at the edge of their kind (--all names them)')
    for n, w in bad: print('FAULT', n, w)
    print(f'{len(bad)} faults'); sys.exit(bool(bad))
