# The game's motion on the game's models, inside Blender: what tools/review/blend.mjs wrote down is laid on a hero's own model here, so that a stand or any moment of a blow can be turned and looked at from sixteen sides.
# The models hold no animation; all of it is worked out in src/anim. So: first `node tools/review/blend.mjs <dir> <hero> moves=all skills=1`, then in the open Blender (through its MCP, or the Python console):
#   exec(open(r'<repo>/tools/review/blend.py').read()); V = bring(r'<dir>/paladin.json')      # his model with skeleton and paint, what he holds as plain shapes, in a scene of its own ("V2 Review"); the scene that was open is left alone
#   sheet(V, r'<out>.jpg', 'stand', 0)                 # sixteen sides of one picture of one move, 22.5 degrees apart, on one sheet; rest=True: the model as it was sculpted
#   strip(V, r'<out>.jpg', 'swing1', n=10, yaw=20)     # ten moments of a move from one side; top=True from the game's camera
#   book(V, r'<out>')                                # every move he has, six moments each from his weapon side, two moves a row, ten rows a sheet: <out>_1.jpg ... and <out>.json, which says what stands where (tools/review/blend_names.py writes the names and the red frame of the hit onto them)
#   sixteen(V, r'<out folder>')                         # the sheets of the sixteen-angle review (docs/critics/ual_overhaul): eight sides level, four of the game's camera, from above, from under the floor, both hands and the neck from near by, of stand, stowed, walk, run, every plain blow in three moments, guard, hurt, death and both signs; blend_names.py writes on them. In a scene of its own: bring(path, name='V2 Sixteen')
#   bake(V, 'swing1')                                  # the whole move as keys on the timeline, to play or scrub by hand
import bpy, json, base64, os, sys, struct, math, tempfile
import numpy as np
from mathutils import Matrix, Vector

CV = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1))); CVI = CV.inverted()          # the game's room (y up) into Blender's (z up)
def _m(a): return Matrix(np.asarray(a, dtype=float).reshape(4, 4).T.tolist())          # three.js writes its columns one after the other
def _f32(s): return np.frombuffer(base64.b64decode(s), dtype='<f4')
def _plain(path, out):          # a packed model, unpacked, without the attributes that are our own (Blender's reader falls over them); as plain() in tools/motion/rokoko.py
    repo = os.path.abspath(os.path.join(os.path.dirname(path), '..', '..'))
    if repo not in sys.path: sys.path.append(repo)
    from tools.forge import glb
    d = glb.read(path); n = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20 + n]); rest = d[20 + n:]
    for m in j['meshes']:
        for p in m['primitives']: p['attributes'] = {k: v for k, v in p['attributes'].items() if k[0] != '_'}
    t = json.dumps(j, separators=(',', ':')).encode(); t += b' ' * (-len(t) % 4)
    open(out, 'wb').write(b'glTF' + struct.pack('<III', 2, 20 + len(t) + len(rest), len(t)) + b'JSON' + t + rest); return out

def bring(path, name='V2 Review'):
    D = json.load(open(path)); win = bpy.context.window or bpy.context.window_manager.windows[0]
    sc = bpy.data.scenes.get(name) or bpy.data.scenes.new(name); win.scene = sc
    for o in list(sc.objects): bpy.data.objects.remove(o, do_unlink=True)
    before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=_plain(D['model'], os.path.join(tempfile.gettempdir(), 'v2_review.glb')))
    new = [o for o in bpy.data.objects if o not in before]; arm = next(o for o in new if o.type == 'ARMATURE')
    lods = [o for o in new if o.type == 'MESH']          # a model brings its far levels with it: only the finest is looked at
    if len(lods) > 1:
        best = max(lods, key=lambda o: len(o.data.polygons))
        for o in lods: o.hide_render = o.hide_viewport = o is not best and o.name.split('.')[0] != best.name.split('.')[0]
    for pb in arm.pose.bones: pb.rotation_mode = 'QUATERNION'
    for o in lods:          # the plain lamp draws the picture of the node that is marked: that must be the paint, not what glows (five heroes stood there black)
        for mt in o.data.materials:
            for nd in (mt.node_tree.nodes if mt and mt.node_tree else ()):
                if nd.type == 'TEX_IMAGE' and nd.image and nd.image.name.startswith('base'): mt.node_tree.nodes.active = nd
    things = []
    for i, s in enumerate(D['shapes']):
        v = _f32(s['v']).reshape(-1, 3); ix = np.frombuffer(base64.b64decode(s['i']), dtype='<u4').reshape(-1, 3)
        me = bpy.data.meshes.new('held%d' % i); me.from_pydata([tuple(CV @ Vector(p)) for p in v.tolist()], [], ix.tolist()); me.update()
        o = bpy.data.objects.new('held%d' % i, me); sc.collection.objects.link(o); o.color = (.62, .55, .40, 1); things.append(o)
    if 'v2 floor' not in bpy.data.meshes: fm = bpy.data.meshes.new('v2 floor'); fm.from_pydata([(-2, -2, 0), (2, -2, 0), (2, 2, 0), (-2, 2, 0)], [], [(0, 1, 2, 3)])
    fl = bpy.data.objects.new('floor', bpy.data.meshes['v2 floor']); sc.collection.objects.link(fl); fl.color = (.30, .31, .34, 1)
    cam = bpy.data.objects.new('eye', bpy.data.cameras.new('eye')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 85
    try: sc.render.engine = 'BLENDER_WORKBENCH'
    except TypeError as e: print(e)
    sh = sc.display.shading
    for k, v in (('light', 'STUDIO'), ('color_type', 'TEXTURE'), ('show_shadows', False), ('show_cavity', True)):
        try: setattr(sh, k, v)
        except Exception as e: print(k, e)
    sc.render.film_transparent = False
    if sc.world is None: sc.world = bpy.data.worlds.new('v2')
    sc.world.color = (.42, .44, .50); sc.render.fps = 30
    V = dict(D=D, arm=arm, things=things, cam=cam, sc=sc, moves={m['name']: m for m in D['moves']}, Aw=arm.matrix_world.copy()); bpy.app.driver_namespace['v2'] = V
    print(D['hero'], D['suit'], 'bones', len(arm.pose.bones), 'of', len(D['bones']), 'moves', len(D['moves'])); return V

def pose(V, move=None, f=0, key=None, rest=False):
    arm, D = V['arm'], V['D']; Aw, Awi = V['Aw'], V['Aw'].inverted(); A = {}
    if rest or move is None:
        for pb in arm.pose.bones: pb.matrix_basis = Matrix()
        for o in V['things']: o.hide_render = o.hide_viewport = True
        return
    m = V['moves'][move]; nb = len(D['bones']); f = max(0, min(m['n'] - 1, f)); S = m.get('_S')
    if S is None: S = m['_S'] = _f32(m['S']).reshape(m['n'], nb, 16)
    for k, n in enumerate(D['bones']):
        b = arm.data.bones.get(n)
        if b: A[n] = Awi @ CV @ _m(S[f, k]) @ CVI @ Aw @ b.matrix_local
    for pb in arm.pose.bones:          # each bone told against its parent, so that nothing has to be worked out in between
        b = pb.bone
        if b.name not in A: continue
        p = b.parent
        pb.matrix_basis = ((p.matrix_local.inverted() @ b.matrix_local).inverted() @ A[p.name].inverted() @ A[b.name]) if p and p.name in A else b.matrix_local.inverted() @ A[b.name]
        if key is not None:
            for ch in ('location', 'rotation_quaternion', 'scale'): pb.keyframe_insert(ch, frame=key)
    used = set()
    for h in m['held']:
        o = V['things'][h['shape']]; on = h.get('_on')
        if o in used:          # two things of one shape (two axes, two knives): the second gets a body of its own
            tw = V.setdefault('twins', {}); k2 = (h['shape'], sum(1 for x in used if x.data is o.data))
            if k2 not in tw: tw[k2] = o.copy(); V['sc'].collection.objects.link(tw[k2]); V['things'].append(tw[k2])
            o = tw[k2]
        if on is None: on = h['_on'] = np.frombuffer(base64.b64decode(h['on']), dtype='u1'); h['_M'] = _f32(h['M']).reshape(m['n'], 16)
        o.matrix_world = CV @ _m(h['_M'][f]) @ CVI; o.hide_render = o.hide_viewport = not on[f]; used.add(o)
        if key is not None:
            for ch in ('location', 'rotation_euler', 'scale', 'hide_render', 'hide_viewport'): o.keyframe_insert(ch, frame=key)
    for o in V['things']:
        if o not in used: o.hide_render = o.hide_viewport = True
    bpy.context.view_layer.update()

def bake(V, move):
    m = V['moves'][move]; sc = V['sc']; V['arm'].animation_data_clear()
    for o in V['things']: o.animation_data_clear()
    for f in range(m['n']): pose(V, move, f, key=f + 1)
    sc.frame_start = 1; sc.frame_end = m['n']; sc.render.fps = m['fps']; sc.frame_set(1); print(move, m['n'], 'pictures at', m['fps'])

def _eye(V, yaw, pitch, dist, at):
    y, p = math.radians(yaw), math.radians(pitch); c = Vector(at) + Vector((math.sin(y) * math.cos(p), -math.cos(y) * math.cos(p), math.sin(p))) * dist          # yaw 0: from the front (he looks along -y in Blender), going round to his left
    V['cam'].location = c; V['cam'].rotation_euler = (Vector(at) - c).to_track_quat('-Z', 'Y').to_euler()

def _shots(V, out, shots, cols, w, h):
    sc = V['sc']; r = sc.render; r.resolution_x, r.resolution_y, r.resolution_percentage = w, h, 100; r.image_settings.file_format = 'PNG'; tmp = os.path.join(tempfile.gettempdir(), 'v2_tile.png'); rows = -(-len(shots) // cols); S = np.zeros((rows * h, cols * w, 4), dtype=np.float32)
    for i, go in enumerate(shots):
        go(); r.filepath = tmp; bpy.ops.render.render(write_still=True, scene=sc.name); im = bpy.data.images.load(tmp, check_existing=False); a = np.empty(w * h * 4, dtype=np.float32); im.pixels.foreach_get(a); bpy.data.images.remove(im)
        ry, cx = rows - 1 - i // cols, i % cols; S[ry * h:(ry + 1) * h, cx * w:(cx + 1) * w] = a.reshape(h, w, 4)
    big = bpy.data.images.new('v2 sheet', cols * w, rows * h); big.pixels.foreach_set(S.ravel()); big.filepath_raw = out; big.file_format = 'JPEG'; big.save(); bpy.data.images.remove(big); print(out)

def sheet(V, out, move='stand', f=0, rest=False, n=16, cols=8, w=300, h=420, pitch=8, dist=5.6, at=(0, 0, 1.02)):
    """Sixteen sides of one moment, the first from the front, each 22.5 degrees further round to his left."""
    pose(V, move, f, rest=rest); _shots(V, out, [(lambda i=i: _eye(V, i * 360 / n, pitch, dist, at)) for i in range(n)], cols, w, h)

def strip(V, out, move, n=10, yaw=20, top=False, cols=10, w=300, h=420, frames=None, dist=6.4, at=(0, 0, 1.0)):
    """Moments of one move from one side (top=True: from the game's camera, 51 degrees down)."""
    m = V['moves'][move]; F = frames or [round((k + .35) * m['n'] / n) for k in range(n)]
    _shots(V, out, [(lambda f=f: (pose(V, move, f), _eye(V, yaw, 51 if top else 8, dist, at))) for f in F], min(cols, len(F)), w, h)

def book(V, out, n=6, yaw=-25, w=150, h=210, per=10, skip=('stand', 'peace'), dist=6.8, at=(0, 0, 1.0)):
    """Every move on a few sheets: n moments each (the one nearest the hit among them), two moves a row."""
    names = [m['name'] for m in V['D']['moves'] if m['name'] not in skip]; rows = [names[i:i + 2] for i in range(0, len(names), 2)]; index = []
    for s in range(0, len(rows), per):
        shots, cells = [], []
        for r in rows[s:s + per]:
            for c in range(2):
                if c >= len(r): shots += [(lambda: pose(V, None))] * n; cells.append(None); continue
                m = V['moves'][r[c]]; F = [min(m['n'] - 1, round((k + .5) * m['n'] / n)) for k in range(n)]; hit = next((e[0] for e in m['ev'] if e[1] in ('hit', 'cast', 'throw', 'jump')), None); red = None
                if hit is not None: hf = min(m['n'] - 1, round(hit * m['fps'])); red = min(range(n), key=lambda k: abs(F[k] - hf)); F[red] = hf
                shots += [(lambda mv=r[c], f=f: (pose(V, mv, f), _eye(V, yaw, 8, dist, at))) for f in F]; cells.append(dict(move=r[c], t=[round(f / m['fps'], 2) for f in F], red=red))
        f = '%s_%d.jpg' % (out, s // per + 1); _shots(V, f, shots, 2 * n, w, h); index.append(dict(file=os.path.basename(f), w=w, h=h, n=n, cells=cells))
    json.dump(index, open(out + '.json', 'w')); return index

SIDES = ['01 front', '02 front left', '03 left', '04 back left', '05 back', '06 back right', '07 right', '08 front right', '09 iso front left', '10 iso front right', '11 iso back left', '12 iso back right', '13 overhead', '14 from under the floor', '15 right hand', '15 left hand', '16 head and neck', '16 neck from behind']
def _tiles(V):          # a floor of half metre fields
    sc = V['sc']; steel = bpy.data.materials.get('v2 held') or bpy.data.materials.new('v2 held'); steel.diffuse_color = (.50, .45, .36, 1)
    for old in [o for o in sc.objects if o.data and o.data.name == 'v2 floor']: bpy.data.objects.remove(old, do_unlink=True)
    for o in V['things']:
        if not o.data.materials: o.data.materials.append(steel)          # the plain lamp paints by the material, not by the thing
    for k, c in ((0, (.27, .28, .31, 1)), (1, (.36, .37, .41, 1))):
        n = 'v2 tiles %d' % k; me = bpy.data.meshes.get(n)
        if me is None:
            me = bpy.data.meshes.new(n); P, F = [], []
            for x in range(-8, 8):
                for y in range(-8, 8):
                    if (x + y) % 2 == k: i = len(P); P += [(x / 2, y / 2, 0), (x / 2 + .5, y / 2, 0), (x / 2 + .5, y / 2 + .5, 0), (x / 2, y / 2 + .5, 0)]; F.append((i, i + 1, i + 2, i + 3))
            me.from_pydata(P, [], F); mt = bpy.data.materials.new(n); mt.diffuse_color = c; me.materials.append(mt)
        o = bpy.data.objects.new('tiles%d' % k, me); sc.collection.objects.link(o)
def _bone(V, *names):
    for n in names:
        b = V['arm'].pose.bones.get(n)
        if b: return V['Aw'] @ b.head
    raise KeyError(names)
def around(V, move, f, lying=False):          # the eighteen pictures of one moment
    cam = V['cam'].data; fl = [o for o in V['sc'].objects if o.name.startswith('tiles')]; pose(V, move, f); h = _bone(V, 'hips'); mid = (h.x, h.y, .45 if lying else 1.0); see = lambda deg: setattr(cam, 'angle', math.radians(deg)); near = {s: (_bone(V, 'hand' + s), _bone(V, 'fore' + s)) for s in 'RL'}; hd = _bone(V, 'head'); cam.sensor_fit = 'VERTICAL'
    def go(yaw, pitch, dist, at, deg, floor=True):
        def f_():
            pose(V, move, f); see(deg); _eye(V, yaw, pitch, dist, at)
            for o in fl: o.hide_render = not floor
        return f_
    S = [go(45 * i, 0, 6.4, mid, 25) for i in range(8)] + [go(a, 52, 6.0, mid, 27) for a in (45, 315, 135, 225)] + [go(0, 89.9, 6.4, mid, 25), go(20, -15, 6.4, mid, 25, False)]
    for s, yaw in (('R', -50), ('L', 50)): a, b = near[s]; S.append(go(yaw, 14, 2.2, tuple(a * 1.02 - b * .02), 17))
    n = (hd.x, hd.y, hd.z - .02); return S + ([go(-20, 74, 2.4, n, 17), go(150, 30, 2.4, n, 17)] if lying else [go(-20, 6, 2.2, n, 17), go(155, 10, 2.2, n, 17)])          # whoever lies is looked at from above: from the side his own chest is before his face
def _gait(V, move):          # the picture with the boots furthest apart, and the one where they pass
    m = V['moves'][move]; d = []
    for f in range(m['n']): pose(V, move, f); d.append(abs(_bone(V, 'footL').y - _bone(V, 'footR').y))
    return max(range(len(d)), key=d.__getitem__), min(range(len(d)), key=d.__getitem__)
def moments(V, blows=None):
    M = V['moves']; L = [('stand', 0, 'idle, armed')]; at = lambda m, t: max(0, min(M[m]['n'] - 1, round(t * M[m]['fps'])))
    if 'peace' in M: L.append(('peace', 0, 'idle, stowed'))
    for w in ('walk', 'run'):
        if w in M: a, b = _gait(V, w); L += [(w, a, w + ', contact'), (w, b, w + ', passing')]
    for s in blows or sorted(k for k in M if k.startswith('swing')):
        ev = M[s]['ev']; h = next(e[0] for e in ev if e[1] in ('hit', 'cast', 'throw')); w = next((e[0] for e in ev if e[1] == 'whoosh'), h - .12); L += [(s, at(s, w - .02), s + ', wind-up'), (s, at(s, h), s + ', impact'), (s, at(s, h + .14), s + ', follow-through')]
    for s in ('guard', 'hurt'):
        if s in M: L.append((s, at(s, .22 if s == 'guard' else .09), s))
    if 'die' in M: L.append(('die', M['die']['n'] - 1, 'death, at rest'))
    for s in M:
        if s in ('signature', 'great', 'sign signature', 'sign great', 'great stroke'): h = next((e[0] for e in M[s]['ev'] if e[1] in ('hit', 'cast', 'throw')), .4); L += [(s, at(s, h - .16), s + ', wind-up'), (s, at(s, h), s + ', impact')]
    return L
def sixteen(V, out, only=None, w=330, h=430, cols=6):
    """One sheet a moment, eighteen tiles (the hands and the neck take two each); only=(0, 8): these of moments() and no others, so that no call takes long."""
    if not any(o.name.startswith('tiles') for o in V['sc'].objects): _tiles(V)
    os.makedirs(out, exist_ok=True); L = moments(V); p = os.path.join(out, 'sixteen.json'); index = json.load(open(p)) if os.path.exists(p) else {}
    for i, (m, f, name) in enumerate(L):
        if only and not (only[0] <= i < only[1]): continue
        fn = '%02d_%s.jpg' % (i, ''.join(c if c.isalnum() else '_' for c in name)); _shots(V, os.path.join(out, fn), around(V, m, f, lying=m.startswith('die')), cols, w, h); index[fn] = dict(w=w, h=h, cols=cols, title='%s   %s %.2f s' % (V['D']['hero'], name, f / V['moves'][m]['fps']), tiles=SIDES)
    json.dump(index, open(p, 'w')); print(len(L), 'moments'); return L
def many(V, blows=None, each=9):
    """The owner's order of 29 December 2026, three times the frames: 84 moments and more of one hero, dealt in threes, [(title, [(move, picture, words) x 3]) ...]. A blow has `each` of them: closer together around the hit (from .20 s before it to .16 s after), the rest over wind-up and way home."""
    M = V['moves']; at = lambda m, t: max(0, min(M[m]['n'] - 1, round(t * M[m]['fps']))); L = []; ev = lambda m: next((e[0] for e in M[m]['ev'] if e[1] in ('hit', 'cast', 'throw', 'roar')), M[m]['n'] / M[m]['fps'] * .45)
    def spread(m, n):
        h = ev(m); end = (M[m]['n'] - 1) / M[m]['fps']; k = max(3, n - 4); near = [h - .20 + .36 * i / (k - 1) for i in range(k)]; near[min(range(k), key=lambda i: abs(near[i] - h))] = h; far = [h * .25, h * .5, h + (end - h) * .5, h + (end - h) * .8] if n > 6 else [h * .4, h + (end - h) * .5]; F = sorted({at(m, t) for t in near[:n - len(far)] + far if t > 0})
        while len(F) < n and len(F) < M[m]['n']: g = max(range(len(F) - 1), key=lambda i: F[i + 1] - F[i]); F.insert(g + 1, (F[g] + F[g + 1]) // 2)
        return [(m, f, '%s  %.2f s%s' % (m, f / M[m]['fps'], '  HIT' if f == at(m, h) else '')) for f in F]
    L += [('stand', 0, 'stands, armed'), ('stand', M['stand']['n'] // 2, 'stands, the weight over')] + ([('peace', 0, 'at peace')] if 'peace' in M else [])
    for w in ('walk', 'run'):
        if w in M: n = M[w]['n']; L += [(w, n * i // 6, '%s, %d of 6' % (w, i + 1)) for i in range(6)]
    S = blows or sorted(k for k in M if k.startswith('swing'))
    for s in S: L += spread(s, each)
    for s, n in (('slam', 9), ('guard', 3), ('hurt', 3), ('die', 6), ('signature', 6), ('sign signature', 6), ('great', 6), ('sign great', 6)):
        if s in M: L += spread(s, n) if not s.startswith('die') else [(s, (M[s]['n'] - 1) * (i + 1) // n, '%s  %.2f s' % (s, (M[s]['n'] - 1) * (i + 1) / n / M[s]['fps'])) for i in range(n)]
    return [L[i:i + 3] for i in range(0, len(L), 3)]
def threes(V, out, only=None, w=220, h=290):
    """many() as sheets: three moments on each, eighteen tiles a moment in two rows of nine (SIDES says which is which); only=(0, 8): these sheets and no others."""
    if not any(o.name.startswith('tiles') for o in V['sc'].objects): _tiles(V)
    os.makedirs(out, exist_ok=True); L = many(V); p = os.path.join(out, 'sixteen.json'); index = json.load(open(p)) if os.path.exists(p) else {}
    for i, G in enumerate(L):
        if only and not (only[0] <= i < only[1]): continue
        fn = '%02d_%s.jpg' % (i, ''.join(c if c.isalnum() else '_' for c in G[0][0])); _shots(V, os.path.join(out, fn), [s for m, f, _ in G for s in around(V, m, f, lying=m.startswith('die') and f > V['moves'][m]['n'] * .5)], 9, w, h); index[fn] = dict(w=w, h=h, cols=9, title='%s   %s' % (V['D']['hero'], '   |   '.join(x[2] for x in G)), tiles=[(x[2] + ': ' if j == 0 else '') + s for x in G for j, s in enumerate(SIDES)])
    json.dump(index, open(p, 'w')); print(len(L), 'sheets,', sum(len(G) for G in L), 'moments'); return L
