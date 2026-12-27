"""A whole place out of few words: floors, walls, posts, lamps, stairs, small things that break, and the parts great things are put together from. One line makes one model, and two lines never make the same.

    from quickplace import *                                                                    # at the head of tools/blend/<land>.py
    ground('v_x_a', 'mud', '#1a1814 #4a3e2c #6a5c40', tracks=.8)                                 # floors: quickground.py has its own table
    wall('v_x_wall_a', 'brick', '#54402f #6a6254', has='window:-1 lit:1.1 banner', torn=.4)       # an edge of a room, 4.7 m wide, 5 m high
    post('v_x_post_a', 'pier'); stub('v_x_stub', 'pier'); low('v_x_low', 'parapet'); beyond('v_x_beyond_a', 'roofs')
    stair('v_x_stair', 'blocks', '#5a564e', litter='bones moss')                                 # 4 m wide, 2 m up in eight steps
    lamp('v_x_lamp_a', 'tree', 'CANDLE'); lamp('v_x_lamp_b', 'lantern', 'GAS', on='wall'); lamp('v_x_lamp_c', 'skull', 'CANDLE', on='floor')
    small('v_x_small_a', 'crate'); small('v_x_small_b', 'urn', '#3a4a48', size=1.2)
    weed('v_x_tuft', 'grass', '#5a5a34'); thing('v_x_tree_a', 'tree', leaf='leaf', hang=.8)         # one part alone is a thing already
    @thing('v_x_great', great=True)                                                              # the great thing stays made by hand: g is an atelier.Thing that knows every word below
    def _(g): g.steps(w=6, n=4, round_=True); g.arch(at=(0, .7, 0), h=5, broken=.4); g.person(at=(0, .7, 0), h=3.2, arms='sword', plinth=1); g.lamp('brazier', (-2, .3, 1.6)); g.small('urn', (1.9, .3, 1.5)); g.add(lump(.4, g.g, (0, 5, 0)), g.st('gold'))

    python tools/blend/quickplace.py <book> [name ...] [--out DIR] [--raw DIR]        paints the floors, builds the models without a window, paints those, and writes src/lands/<land>/things.js: where every lamp burns, how wide a thing is, how it breaks (quickkit.js reads it)
    python tools/blend/quickplace.py words                                            every word there is, from the code itself

WHAT EVERY LINE UNDERSTANDS. colours: '#hex #hex ...' in the order of the kind's stuffs (a dot leaves one as it is); of: other stuffs in the same order ('basalt . rust'); seed: another throw of the dice (nothing said: from the name); over='moss .5': something lies on whatever looks up (moss frost snow ash salt sand soot dust soil leaves mud rust blood chalk meal web spore wax ember, or '#hex'); extra=lambda T, at, q: T.add(...): your own handiwork on it.
Any STUFF may carry a colour, 'oak#4a3a2c':
    stone: granite limestone stone sandstone rock basalt slate obsidian brick oldbrick ashlar marble rubble glaze tilework        earth: plaster daub lime mud sand salt ash snow frost ice coal        wood: oak beam board char panel pole bark pinebark root twig wicker shingle driftwood
    green: moss leaf leafs reed straw thatch grass weed fungus        metal: iron blackiron rust brass bronze copper patina silver gold lead steel        body: bone skulls tooth horn meat skin fat hide fur feather hair nail        cloth: cloth linen wool canvas sack stripes brocade silk tapestry war carpet
    else: paper script books glass clear wax rope twine coral shell barnacle clay pot tar water slime pit shade glow (gives light in its colour)

WALLS. In brackets the stuffs in the order of their colours, then the dials.
    brick (brick, stone; piers panel loose)   ashlar (blocks; size gone)   rubble (stone, mortar; size)   drystone (slate)   plaster (plaster, brick under it, beam; bare)   timber (plaster, beam, brick; jetty)   planks (boards, beams, nails; gone)   logs (bark, moss, ends; thick)
    palisade (poles, rope, twigs; thick points)   trunks (bark, leaves, moss; thick)   wattle (withies, stakes, clay; band daub)   hedge (leaf, leaves, twigs, flowers; flowers wild)   thorn (stems, dark, thorns; many)   roots (earth, roots, moss, stone)   rock (rock, clefts; wild)   strata (two of stone, sand)   basalt (columns, moss; thick)   dripstone
    ice (ice, snow)   snow (snow, rock)   dune (sand, sand, bone; buried)   reeds (two of reed, plumes)   hull (boards, frames, iron, tar)   ribs (boards, frames, rope)   coral (rock, two of coral, shell)   canvas (cloth, poles, rope, trim; panels striped)   tapestry (wall, picture, rail; many long)   curtain (cloth, trim, wall; drops drawn)
    panel (wood, frames, brass; bays)   books (case, spines, paper, brass; ladder)   shelves (wood, frames; goods='jar bottle skull box urn book')   iron (plates, frames, rust, brass; size gilt)   pipes (three of pipe, bands)   bars (iron, stone, bone; bars)   railing (iron, stone, gold; tall)   bone (skulls, bones)   flesh (meat, fat, bone, teeth; mouths)
    crystal (rock, crystal; many shine)   glass (stone, panes, lead; lights lit)   crypt (stone, stone, wood, bone; rest='coffin urn skulls empty')   marble (stone, panels, gold; every)   cargo (crates, frames, sacks, rope)   cliff (rock, earth, grass, root; the edge of a height, seen from above: down=True)
  has='...': what is on it, each with a place across it if wanted (-2 to 2: 'window:-1.2'): window (lit: with light in it) door niche saint shelf crack banner pipe roots ivy snow moss skulls water chains arms net mask vent mushrooms
  crown: none torn coping battlement beam eaves ragged spikes icicles turf corbel cornice gunwale deck rail skulls snow        foot: none plinth rubble drift roots grass bones skirting        high: metres        torn: 0 to 1, how much of its top is gone
POSTS (post, and stub: the same, broken off): pier column timber trunk crag prisms shards mast coral stack girder pipes spine meat bush thorn reeds tentpole drip, or a wall's word: then the one that goes with it, in its stuffs. high thick torn
LOW WALLS: parapet drystone fence logs palisade wattle hedge thorn roots boulders prisms snow sand reeds gunwale rope railing bones flesh shards coral balusters stack, or a wall's word
BEYOND (10 to 17 m, behind the edge): roofs tower crags stacks trees masts arches ribs bergs dunes coral chimneys tents, or a wall's word
STAIRS: blocks logs planks roots bone ice iron rock, or a stuff (marble, sandstone, char, brass ...). litter='bones candles stones leaves blood moss snow'
LAMPS: lantern (sides) tree (arms tiers) brazier (bars, bowl='basket bowl box') torch jar mushroom (many) crystal (many shine) skull (eyes) bowl (lobes) coral coil (turns cone) paper (shape='ball drum drop') cage shell flower censer eye
  light: FIRE CANDLE LANTERN GOLD RED EMBER TEAL VIOLET ICE GREEN WHITE ROSE GAS, or '#hex'        on='stand' 'wall' 'floor'        foot: tripod pole hook branch stone bone figure; on the wall arm scroll root        high size
SMALL THINGS: crate (lid) barrel (lying) jar (many) basket (in_='apples rags fish bread skulls coal') sack (many spilt) urn pot (stew) bones (skulls) cairn (on='skull stick') stump (on='axe fungus candle') logs (rows) nest (eggs egg) cage books chest (open) bottles shells ice (what='skull sword') mushrooms (many) thornbush cart (load='sacks corpse hay stones') bucket (with_='water blood slime')
    idol (of_='toad owl bull face') gravestone (shape='round cross broken point') coffin (stand who) hive eggs (many) shroud weapons reef anchor scarecrow plant (plant='fern dead lily') bell (frame) trough (with_) geode (shine) bundle wheel. size; brk=[...]: another line for data/brittle.js than its own
PARTS, for thing(name, part, ...) and for g.part(at=(x, y, z), yaw=, ...) in a thing made by hand:
    person (h stuff arms='folded praying open down sword' bow wings plinth head)   arch (w h thick stuff broken pointed)   dome (r h stuff on columns wall broken)   steps (w n rise tread stuff round_)   wheel (r stuff spokes paddles tilt)   tree (h r bark leaf boughs spread roots hang bare)   tent (w h long kind='ridge bell lean' stuff trim)   boat (long w h stuff tilt hole thwarts bow)
    tower (r h stuff roof sides top='spire crown dome broken flat' lit door)   altar (w h d stuff cloth candles on_='skull bowl book body')   throne (h stuff cushion spikes steps)   well (r h stuff roof frame)   bridge (long w kind='planks stone log' rise broken)   pool (r h stuff water)   house (w d h wall roof lit)   stones (r n h stuff runes='#hex')   gallows (h hung='body cage noose')   table (w d h stuff on_='meal tools maps bones books' benches)
    and g.small(kind, at, yaw, size) g.lamp(form, at, light) g.wall(kind, at, yaw, size) g.post(kind, at): any word from above, put down there
WHAT THEY WEIGH: walls, posts, stairs, set pieces 2,500 triangles at most, great things 7,000, lamps and small things 900, low walls 850. What is over is thinned by itself; HEAVY says that it was not enough. LOOSE: something may hang in the air (it often only lies inside something else: look)."""
import sys, os
if __name__ == '__main__': sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try: from quickparts import *
except ImportError as e:
    if __name__ != '__main__': raise
from quickground import ground
__all__ = ['ground', 'wall', 'post', 'stub', 'low', 'beyond', 'stair', 'lamp', 'small', 'weed', 'thing', 'make'] + [k for k in globals() if not k.startswith('_') and k not in ('annotations',)]
def _book():
    q = sys._getframe(1)
    while q.f_globals is globals(): q = q.f_back
    return q.f_globals.setdefault('BOOK', {})
def _put(name, f, sort=None):
    def g(): T = f(); T.said = sort or getattr(T, 'sort', None); return T
    _book()[name] = g; return g
def make(f):
    """For what is made by hand from beginning to end: @make over def v_x_thing(): ... return T."""
    _book()[f.__name__] = f; return f
def wall(name, style, colours='', has='', **k): return _put(name, lambda: wall_(name, style, colours, has, **k), 'walls')
def post(name, style, colours='', **k): return _put(name, lambda: post_(name, style, colours, **k), 'posts')
def stub(name, style, colours='', **k): return _put(name, lambda: post_(name, style, colours, **{'torn': 1, 'tris': 1500, **k}), 'stubs')
def low(name, style, colours='', **k): return _put(name, lambda: low_piece(name, style, colours, **k), 'low')
def beyond(name, style, colours='', **k): return _put(name, lambda: beyond_(name, style, colours, **k), 'beyond')
def stair(name, kind='blocks', colours='', **k): return _put(name, lambda: stair_piece(name, kind, colours, **k), 'stair')
def lamp(name, form, light='FIRE', colours='', on='stand', **k): return _put(name, lambda: lamp_(name, form, light, colours, on=on, **k), 'lamp ' + on)
def small(name, kind, colours='', **k): return _put(name, lambda: small_piece(name, kind, colours, **k), 'small')
def weed(name, stuff='grass', colours='', **k): return _put(name, lambda: tuft_(name, stuff, colours, **k), 'weeds')
def thing(name, part='', **k):
    if part: return _put(name, lambda: thing_(name, part, **k), 'trees' if part == 'tree' else 'thing')
    return lambda f: _put(name, lambda: thing_(name, f, **k), 'thing')

# ------------------------------------------------------------------------------------------------ from a book to the game
def things(raw, names, was=None):
    """What was measured while building, as quickkit.js wants it."""
    import ast, numpy as np; D = {k: [] for k in 'walls posts stubs low beyond trees weeds small stair'.split()}; lamps, shine, wicks, sizes, brittle = {}, {}, {}, {}, {}
    for n in names:
        r = ast.literal_eval(str(np.load(os.path.join(raw, n + '.npz'), allow_pickle=False)['recipe'])); q = r.get('says')
        if not q: continue
        s = q.get('sort') or ''
        if s.startswith('lamp'): lamps.setdefault(s.split()[1], []).append(n)
        elif s in D: D[s].append(n)
        if 'lamp' in q and s != 'walls': y, c, p, x, z = q['lamp']; shine[n] = [y, q.get('light') or c, p, *((x, z) if x or z else ())]          # a lit window gives its light in the paint: a wall stands forty times
        if 'wick' in q: wicks[n] = [min(len(q['wick']), 6), round(q.get('high', .13), 3), q['wick'], *([.6] if q.get('high', 0) > .3 else [])]
        if s in ('thing', 'trees', 'small', 'stubs', 'posts') or s.startswith('lamp'): sizes[n] = q['r']
        if 'brk' in q: b = q['brk']; o = b[-1] if isinstance(b[-1], dict) else {}; brittle[n] = [b[0], b[1], *(b[2:4] if len(b) > 4 else (min(.95, q['r']), round(q['h'] * .97, 2))), *([o] if o else [])]
    js = lambda v: '{ ' + ', '.join(f'{k}: {js(x)}' for k, x in v.items()) + ' }' if isinstance(v, dict) else '[' + ', '.join(js(x) for x in v) + ']' if isinstance(v, (list, tuple)) else 'true' if v is True else 'false' if v is False else f"'{v}'" if isinstance(v, str) else f'{round(float(v), 3):g}'
    rows = [f"  {k}: '{' '.join(v)}'," for k, v in D.items() if v] + [f"  lamps: {js({k: ' '.join(v) for k, v in lamps.items()})},"] * bool(lamps)
    for k, v in (('shine', shine), ('wicks', wicks), ('sizes', sizes), ('brittle', brittle)):
        if v: rows += [f'  {k}: {{'] + [f'    {n}: {js(x)},' for n, x in v.items()] + ['  },'] if k != 'sizes' else [f'  sizes: {js(v)},']
    return '// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.\nexport const things = {\n' + '\n'.join(rows) + '\n};\n'
def main(a):
    import subprocess, glob, shutil, time, tempfile; here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(os.path.dirname(here)); o = {}
    for k in ('--out', '--raw', '--jobs', '--things'):
        if k in a: i = a.index(k); o[k] = a[i + 1]; del a[i:i + 2]
    if not a: print(__doc__); return
    B = os.environ.get('BLENDER') or shutil.which('blender') or next(iter(sorted(glob.glob('C:/Program Files/Blender Foundation/*/blender.exe'))[::-1] + glob.glob('/opt/*/blender')), None)
    if not B: sys.exit('Where is Blender? Say so in the variable BLENDER')
    run = lambda *q: subprocess.run([B, '-b', '--factory-startup', *q], cwd=root, capture_output=True, text=True, encoding='utf-8', errors='replace')
    if a[0] == 'words':
        r = run('--python-expr', f"import sys; sys.path.insert(0, {here!r}); import quickparts as Q, quickthing as T; print('WORDS'); [print(k + ': ' + ' '.join(D)) for k, D in dict(stuffs=T.OF, over=[*'moss frost ash ember wax dust spore web mud'.split(), *T.OVER], walls=Q.WALL, has=Q.HAS, crowns=Q.CROWN, feet=Q.FOOT, posts=Q.POST, low=Q.LOW, beyond=Q.FAR, stairs=Q.STAIR, lamps=Q.HEAD, stands=Q.STAND, small=Q.SMALL, parts=Q.PART).items()]"); print(r.stdout[r.stdout.find('WORDS') + 6:].split('Blender quit')[0] or r.stderr[-800:]); return
    book, want = a[0], a[1:]; raw = os.path.abspath(o.get('--raw') or os.path.join(os.environ.get('OUT') or tempfile.gettempdir(), 'blend', book)); os.makedirs(raw, exist_ok=True); t = time.time(); env = {**os.environ, 'PYTHONIOENCODING': 'utf-8'}
    subprocess.run([sys.executable, os.path.join(here, 'quickground.py'), book, *want], cwd=root, env=env)          # says so itself if none of them is a floor
    r = run('-P', os.path.join(here, 'run.py'), '--', book, raw, *(want or ['?'])) if want else run('-P', os.path.join(here, 'run.py'), '--', book, raw); L = [x for x in (r.stdout + r.stderr).splitlines() if any(k in x for k in ('MADE', 'BAD ', 'LOOSE', 'HEAVY', 'steps that', 'Error', 'no ', 'line '))]; print('\n'.join(x[:200] for x in L)); made = [os.path.basename(x.split()[1].rstrip(':')) for x in L if x.startswith('MADE')]; print(f'{len(made)} built in {time.time() - t:.0f} s', flush=True)
    if made: subprocess.run([sys.executable, os.path.join(here, 'bake.py'), raw, *made, '--jobs', o.get('--jobs', '2'), *(['--out', o['--out']] if '--out' in o else [])], cwd=root, env=env)
    all_ = [n for n in order(here, book) if os.path.exists(os.path.join(raw, n + '.npz'))]; w = o.get('--things') or os.path.join(root, 'src', 'lands', book, 'things.js'); os.makedirs(os.path.dirname(w), exist_ok=True); open(w, 'w', encoding='utf-8', newline='\n').write(things(raw, all_)); print(f'{w}: {len(all_)} things; all of it {time.time() - t:.0f} s')
def order(here, book):
    """The names in the order of the book, without opening it."""
    import re; s = open(os.path.join(here, book + '.py'), encoding='utf-8').read(); return list(dict.fromkeys(re.findall(r"(?<![.\w])(?:wall|post|stub|low|beyond|stair|lamp|small|weed|thing)\('(\w+)'", s) + re.findall(r'@make\s+def (\w+)', s)))
if __name__ == '__main__': main(sys.argv[1:])
