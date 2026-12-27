"""Free recordings (.glb with the Unreal mannequin's bones: Mesh2Motion and the like) on one of our heroes, through Rokoko Studio Live in Blender. So assets/motion/rokoko.bin was made.

Three steps. 1. In Blender (tried with 5.2), with the add-on Rokoko Studio Live switched on and signed in to; from its Python console or an MCP:
    import runpy; runpy.run_path('<repo>/tools/motion/rokoko.py', init_globals=dict(HERO='<repo>/assets/models/paladin_pilgrim.glb', CLIPS={'slash_a': '<folder>/sword-regular-a.glb', 'death_thrown': '<folder>/hit-knockback.glb'}, OUT='<folder>/raw'))
   It works in a scene of its own ("Rokoko") and touches nothing else; one to seven seconds a clip. The names left of the colon become the names in the set: begin them with attack, slash, block, impact or death, fit.py goes by that.
2. Outside:  python3 tools/motion/rokoko.py <folder>/raw <folder>/plain [hero] [mirror=name,name]     the same fifteen turns as read.py makes, as <Hero>_Pack__<name>.npz; mirror: left for right
3. As ever:  fit.py <hero> <folder>/plain <folder>/fit ; pack.py <folder>/fit     every hero has a set of his own named after him without the strokes (boomerangknight/attack-pitch); only the Paladin's free ones are renamed to Rokoko_Pack__<name>.npz first, for the set `paladin` is taken by older recordings

What had to be found out: Rokoko's Auto Scaling goes by the height of the hips and sinks him by twelve centimetres: off; we scale by the length of the legs. The mannequin rests with its arms out, he with his arms down: it is given his rest first, else both
shoulders are wrong. Its pelvis hangs under a root that travels: taken off, else he goes twice as far. And whatever Rokoko says of the feet: his own soles, read off his mesh, are lifted out of the floor, leg by leg, bones as long as they are."""
import sys, os, json, struct, time, numpy as np
try: import bpy; from mathutils import Matrix, Vector
except ImportError: bpy = None

# ---- in Blender
MAP = dict(pelvis='hips', spine_02='spine', spine_03='chest', neck_01='neck', head='head', **{f'{a}_{s}': b + s.upper() for s in 'lr' for a, b in (('clavicle', 'clav'), ('upperarm', 'arm'), ('lowerarm', 'fore'), ('hand', 'hand'), ('thigh', 'thigh'), ('calf', 'shin'), ('foot', 'foot'))})
AIM = [(f'{a}_{s}', f'{b}_{s}', x + s.upper(), y + s.upper()) for s in 'lr' for a, b, x, y in (('upperarm', 'lowerarm', 'arm', 'fore'), ('lowerarm', 'hand', 'fore', 'hand'), ('hand', 'middle_01', 'hand', 'fing'), ('thigh', 'calf', 'thigh', 'shin'), ('calf', 'foot', 'shin', 'foot'))]
C = bpy and Matrix(((1, 0, 0), (0, 0, 1), (0, -1, 0)))         # Blender's axes into the game's
def only(sc, vl, o):
    for x in sc.objects: x.select_set(False, view_layer=vl)
    o.select_set(True, view_layer=vl); vl.objects.active = o
def tidy(o):
    act = o.animation_data.action if o.animation_data else None; d = o.data; bpy.data.objects.remove(o, do_unlink=True)
    if d.users == 0: bpy.data.armatures.remove(d)
    if act and act.users == 0: bpy.data.actions.remove(act)
def one(T, sc, vl, OV, clip, path, out):
    """One recording: read, given his rest, retargeted by Rokoko, its boots put on the floor, written as world turns and places of his joints."""
    t0 = time.time(); keep = set(bpy.data.objects)
    with bpy.context.temp_override(**OV):
        bpy.ops.import_scene.gltf(filepath=path, disable_bone_shape=True)
        A = next(o for o in bpy.data.objects if o not in keep and o.type == 'ARMATURE')
        for b in A.data.bones:                                                                                                # one pack says Head, the others head: Rokoko knows a bone only by the letter
            if b.name not in MAP and b.name.lower() in MAP: b.name = b.name.lower()
        act = A.animation_data.action or A.animation_data.nla_tracks[0].strips[0].action
        for t in list(A.animation_data.nla_tracks): A.animation_data.nla_tracks.remove(t)
        A.animation_data.action = act
        if act.slots and not A.animation_data.action_slot: A.animation_data.action_slot = act.slots[0]
        f0, f1 = (int(round(v)) for v in act.frame_range)
        B = A.copy(); B.data = A.data.copy(); B.animation_data_clear(); sc.collection.objects.link(B); B.name = 'Rokoko source'
        for pb in B.pose.bones: pb.matrix_basis = Matrix()
        vl.update()
        flat = {n: B.pose.bones[n].matrix.to_3x3() for n in ('foot_l', 'foot_r')}; H = lambda o, n: o.data.bones[n].head_local.copy()
        leg = lambda o, a, b, c: (H(o, a) - H(o, b)).length + (H(o, b) - H(o, c)).length
        ratio = leg(T, 'thighL', 'shinL', 'footL') / leg(A, 'thigh_l', 'calf_l', 'foot_l'); lift = H(T, 'footL').z - ratio * H(A, 'foot_l').z
        for a, b, x, y in AIM:
            pb = B.pose.bones[a]; d = (B.pose.bones[b].head - pb.head).normalized(); w = (T.data.bones[y].head_local - T.data.bones[x].head_local).normalized(); h = Matrix.Translation(pb.head); pb.matrix = h @ d.rotation_difference(w).to_matrix().to_4x4() @ h.inverted() @ pb.matrix; vl.update()
        for n, m in flat.items(): pb = B.pose.bones[n]; pb.matrix = Matrix.Translation(pb.head) @ m.to_4x4(); vl.update()      # the soles stay flat when the shins turn
        only(sc, vl, B); bpy.ops.object.mode_set(mode='POSE'); bpy.ops.pose.armature_apply(selected=False)
        bpy.ops.object.mode_set(mode='EDIT'); eb = B.data.edit_bones['pelvis']                                                # his hip joint sits higher over the thighs than the source's
        for c in eb.children: c.use_connect = False
        eb.use_connect = False; eb.parent = None                                                                              # else a travelling root is counted twice
        go = (H(A, 'thigh_l') + H(A, 'thigh_r')) / 2 + (H(T, 'hips') - (H(T, 'thighL') + H(T, 'thighR')) / 2) / ratio - eb.head; eb.head += go; eb.tail += go; bpy.ops.object.mode_set(mode='POSE')
        for pb in B.pose.bones:
            pb.select = True
            if pb.name == 'pelvis': k = pb.constraints.new('ARMATURE').targets.new(); k.target = A; k.subtarget = 'pelvis'
            else: k = pb.constraints.new('COPY_TRANSFORMS'); k.target = A; k.subtarget = pb.name
        bpy.ops.nla.bake(frame_start=f0, frame_end=f1, visual_keying=True, only_selected=False, clear_constraints=True, use_current_action=False, bake_types={'POSE'}); bpy.ops.object.mode_set(mode='OBJECT')
        B.scale = (ratio,) * 3; B.location.z = lift; vl.update()                                                              # by the legs, not by hip height
        # Rokoko
        sc.rsl_retargeting_armature_source = B; sc.rsl_retargeting_armature_target = T; sc.rsl_retargeting_auto_scaling = False; sc.rsl_retargeting_use_pose = 'REST'
        for pb in T.pose.bones: pb.matrix_basis = Matrix()
        T.animation_data_clear(); vl.update(); bpy.ops.rsl.build_bone_list(); L = sc.rsl_retargeting_bone_list; auto = {i.bone_name_source: i.bone_name_target for i in L}
        if not one.__dict__.get('told'): one.told = True; print(f'Rokoko knew {sum(auto.get(k) == v for k, v in MAP.items())} of {len(MAP)} bones by itself; the rest are named for it')
        for i in L: i.bone_name_target = MAP.get(i.bone_name_source, '')
        for k, v in MAP.items():
            if k not in auto: i = L.add(); i.is_custom = True; i.bone_name_source = k; i.bone_name_target = v
        r = bpy.ops.rsl.retarget_animation()
        feet(T, sc, vl, f0, f1, clip)
    names = list(MAP.values()) + ['fingL', 'fingR']; W = T.matrix_world; R3 = W.to_3x3().normalized()
    def q(m): v = m.to_quaternion(); return [v.x, v.y, v.z, v.w]
    rest = {n: (q(C @ (R3 @ T.data.bones[n].matrix_local.to_3x3()).normalized()), list(C @ (W @ T.data.bones[n].head_local))) for n in names}; rot, pos = [], []
    for f in range(f0, f1 + 1):
        sc.frame_set(f); rot.append([q(C @ (R3 @ T.pose.bones[n].matrix.to_3x3()).normalized()) for n in names]); pos.append([list(C @ (W @ T.pose.bones[n].head)) for n in names])
    np.savez_compressed(f'{out}/{clip}.npz', names=names, rest_q=[rest[n][0] for n in names], rest_p=[rest[n][1] for n in names], rot=rot, pos=pos)
    print(f'{clip}: {r}, frames {f0}..{f1}, {time.time() - t0:.1f} s, hips y {min(p[0][1] for p in pos):.2f}..{max(p[0][1] for p in pos):.2f} m (rest {rest["hips"][1][1]:.2f}), lowest ankle {min(min(p[names.index("footL")][1], p[names.index("footR")][1]) for p in pos):.3f} (rest {rest["footL"][1][1]:.3f})')
    for o in (A, B): tidy(o)
def soles(T):
    """Heel, ball and toe tip under each boot, in the frame of the foot bone as it rests."""
    M = next(o for o in T.children_recursive if o.type == 'MESH' and len(o.data.vertices) > 2000); out = {}
    for s in 'LR':
        names = {'foot' + s, 'toe' + s}; gi = {g.index for g in M.vertex_groups if g.name in names}; W = T.matrix_world.inverted() @ M.matrix_world
        P = [W @ v.co for v in M.data.vertices if sum(g.weight for g in v.groups if g.group in gi) > .6]; P = np.array([p[:] for p in P]); lo = P[:, 2].min(); P = P[P[:, 2] < lo + .025]
        inv = T.data.bones['foot' + s].matrix_local.inverted(); y = P[:, 1]; pick = [P[y.argmax()], P[y.argmin()], P[np.abs(y - (y.min() * .72 + y.max() * .28)).argmin()]]; xs = [P[P[:, 0].argmin()], P[P[:, 0].argmax()]]
        out[s] = [inv @ Vector((p[0], p[1], lo)) for p in pick + xs]; out['n' + s] = len(P); out['lo' + s] = lo
    return out
def smooth(a, s=1.0):
    n = int(s * 3) + 1; k = np.exp(-.5 * (np.arange(-n, n + 1) / s) ** 2); k /= k.sum(); return np.convolve(np.pad(a, n, mode='edge'), k, 'valid')
def bend(H, K, A, to):
    """The knee for an ankle at `to`: same bones, same side as the knee pointed before."""
    a, b = (K - H).length, (A - K).length; d = to - H; L = min(max(d.length, abs(a - b) + .02), (a + b) * .999); d.normalize(); to = H + d * L; pole = (K - H) - d * (K - H).dot(d)
    if pole.length < 1e-4: pole = Vector((0, -1, 0)) - d * -d.y
    pole.normalize(); c = (a * a - b * b + L * L) / (2 * L); return H + d * c + pole * max(0, a * a - c * c) ** .5, to
def feet(T, sc, vl, f0, f1, clip, plan=None):
    """No sole under the floor. plan: {'L': [(from, to, height of the sole)...]} in pictures: there the boot stands, at that height."""
    SO = soles(T); n = f1 - f0 + 1; W = T.matrix_world; Wi = W.inverted(); F = []; pb = T.pose.bones; plan = plan or {}
    for i in range(n):
        sc.frame_set(f0 + i); F.append({b: W @ pb[b].matrix for s in 'LR' for b in ('thigh' + s, 'shin' + s, 'foot' + s)})
    low = {s: np.array([min((f['foot' + s] @ p).z for p in SO[s]) for f in F]) for s in 'LR'}; move = {}
    for s in 'LR':
        up = np.maximum(0, -low[s]); up = np.maximum(smooth(up), up)
        for a, b, h in plan.get(s, []):
            k = np.clip(np.minimum((np.arange(n) - a + 3) / 3, (b + 3 - np.arange(n)) / 3), 0, 1); k = k * k * (3 - 2 * k); up = up * (1 - k) + (h - low[s]) * k
        move[s] = up
    act = T.animation_data.action; act.name = clip + ' feet'
    for i, f in enumerate(F):
        sc.frame_set(f0 + i)
        for s in 'LR':
            if abs(move[s][i]) < 1e-4: continue
            H, K, A = (f[b + s].translation for b in ('thigh', 'shin', 'foot')); K1, A1 = bend(H, K, A, A + Vector((0, 0, move[s][i])))
            q1 = (K - H).rotation_difference(K1 - H); q2 = (A - K).rotation_difference(A1 - K1); q0 = lambda b: f[b + s].to_quaternion(); sc3 = f['thigh' + s].to_scale()
            for b, at, q in (('thigh', H, q1 @ q0('thigh')), ('shin', K1, q2 @ q0('shin')), ('foot', A1, q0('foot'))): pb[b + s].matrix = Wi @ Matrix.LocRotScale(at, q, sc3); vl.update()
        for s in 'LR':
            for b in ('thigh', 'shin', 'foot'): x = pb[b + s]; x.keyframe_insert('rotation_quaternion' if x.rotation_mode == 'QUATERNION' else 'rotation_euler', frame=f0 + i)
    after = {s: [] for s in 'LR'}
    for i in range(n):
        sc.frame_set(f0 + i)
        for s in 'LR': after[s].append(min((W @ pb['foot' + s].matrix @ p).z for p in SO[s]))
    print(f'{clip}: lowest sole before {min(low[s].min() for s in "LR") * 100:.0f} cm, now {min(map(min, after.values())) * 100:.0f}')

def plain(path, out):
    """His model without the attributes that are our own (their names begin with _): Blender's reader falls over them."""
    sys.path.append(os.path.abspath(os.path.join(os.path.dirname(path), '..', '..'))); from tools.forge import glb          # it lies packed, which Blender cannot read
    d = glb.read(path); n = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20 + n]); rest = d[20 + n:]
    for m in j['meshes']:
        for p in m['primitives']: p['attributes'] = {k: v for k, v in p['attributes'].items() if k[0] != '_'}
    t = json.dumps(j, separators=(',', ':')).encode(); t += b' ' * (-len(t) % 4); f = out + '/hero.glb'; open(f, 'wb').write(b'glTF' + struct.pack('<III', 2, 20 + len(t) + len(rest), len(t)) + b'JSON' + t + rest); return f
def blender(hero, clips, out):
    win = bpy.context.window or bpy.context.window_manager.windows[0]; home = win.scene; sc = bpy.data.scenes.get('Rokoko') or bpy.data.scenes.new('Rokoko'); win.scene = sc; vl = sc.view_layers[0]; sc.render.fps = 30; os.makedirs(out, exist_ok=True)
    area = next((a for a in win.screen.areas if a.type == 'VIEW_3D'), None); region = next((r for r in area.regions if r.type == 'WINDOW'), None) if area else None; OV = dict(window=win, scene=sc, view_layer=vl, **(dict(area=area, region=region) if area else {}))
    try:
        old = set(bpy.data.objects)
        with bpy.context.temp_override(**OV): bpy.ops.import_scene.gltf(filepath=plain(hero, out), disable_bone_shape=True)
        T = next(o for o in bpy.data.objects if o not in old and o.type == 'ARMATURE')
        for name, path in clips.items(): one(T, sc, vl, OV, name, path, out)
    finally: win.scene = home

# ---- outside: the fifteen turns of read.py
FPS=30; REST=np.array([[0,1.173,0],[.0923,.0982,-.0483],[-.0923,.0982,-.0483],[.0923,1.097,-.018]])
qn=lambda q:q/np.linalg.norm(q,axis=-1,keepdims=True)
def mul(a,b): return np.concatenate([a[...,3:]*b[...,:3]+b[...,3:]*a[...,:3]+np.cross(a[...,:3],b[...,:3]),a[...,3:]*b[...,3:]-(a[...,:3]*b[...,:3]).sum(-1,keepdims=True)],-1)
def rot(q,v): v=np.broadcast_to(v,q.shape[:-1]+(3,)); x=np.cross(q[...,:3],v)*2; return v+q[...,3:]*x+np.cross(q[...,:3],x)
inv=lambda q:q*np.array([-1,-1,-1,1.])
def frame(y,z=(0,0,1.)): y=y/np.linalg.norm(y); z=np.array(z)-y*np.dot(y,z); z/=np.linalg.norm(z); return mat2q(np.stack([np.cross(y,z),y,z],1))
MIR=[0,1,2,3,4,6,5,8,7,10,9,12,11,14,13]
def mirror(z): return dict(q=z['q'][:,MIR]*np.array([1,-1,-1,1]),p=z['p'][:,[0,2,1]]*np.array([-1,1,1]),k=z['k'][:,[1,0]]*np.array([-1,1,1]))
def save(path,z): np.savez_compressed(path,q=z['q'].astype('f4'),p=z['p'].astype('f4'),k=z['k'].astype('f4'),rest=REST.astype('f4'),fps=np.float32(30))
def mat2q(m):
    m=np.asarray(m,float); u,_,v=np.linalg.svd(m); m=u@v; w=np.sqrt(max(0,1+m[0,0]+m[1,1]+m[2,2]))/2
    K=np.array([[m[0,0]-m[1,1]-m[2,2],0,0,0],[m[0,1]+m[1,0],m[1,1]-m[0,0]-m[2,2],0,0],[m[0,2]+m[2,0],m[1,2]+m[2,1],m[2,2]-m[0,0]-m[1,1],0],[m[2,1]-m[1,2],m[0,2]-m[2,0],m[1,0]-m[0,1],m[0,0]+m[1,1]+m[2,2]]])/3
    e,V=np.linalg.eigh(K); return V[:,-1]
def convert(R,W,m,ground=True):
    s=m['sides']; nm={k:v for k,v in m.items() if '*' not in v and k!='sides'}; nm.update({k+S:v.replace('*',s[i]) for k,v in m.items() if '*' in v for i,S in enumerate('LR')}); low={k.lower():k for k in R}; g=lambda k: low[(nm.get(k) or nm['clav']).lower()]
    r0=lambda k:R[g(k)][0]; h0=lambda k:R[g(k)][1]; n=len(W[g('hips')][0]); D=lambda k: mul(W[g(k)][0],inv(r0(k))); P=lambda k: W[g(k)][1]
    leg=np.mean([np.linalg.norm(h0('shin'+x)-h0('thigh'+x))+np.linalg.norm(h0('foot'+x)-h0('shin'+x)) for x in 'LR']); floor=min(h0('footL')[1],h0('footR')[1])
    F={k:frame(h0(c)-h0(k)) for k,c in [(a+x,b+x) for a,b in (('arm','fore'),('fore','hand'),('hand','mid')) for x in 'LR']}
    neck=D('neck') if nm['neck']!=nm['chest'] else qn(D('chest')+D('head')*np.sign((D('chest')*D('head')).sum(-1,keepdims=True)))
    Q=[D('hips'),D('spine'),D('chest'),neck,D('head'),D('clavL'),D('clavR')]+[mul(D(k),F[k]) for k in ('armL','armR','foreL','foreR','handL','handR')]+[D('footL'),D('footR')]
    q=qn(np.stack(Q,1)); 
    for i in range(1,n): q[i][(q[i]*q[i-1]).sum(1)<0]*=-1
    # heights: in a BVH the ground is where the lower foot ever stands; in a GLB it is y = 0
    A=[P('footL')/leg,P('footR')/leg]; T=(P('thighL')+P('thighR'))/2/leg; low_=min(np.percentile(A[0][:,1],3),np.percentile(A[1][:,1],3)); hs=low_ if ground else floor/leg; hm=REST[1,1]
    up=np.array([0,1.,0]); hips=T-rot(D('hips'),np.array([0,REST[3,1]-REST[0,1],REST[3,2]]))+up*(hm-hs); p=[hips]+[A[i]+rot(D('foot'+x),up*(hm-hs)) if not ground else A[i]+up*(hm-hs) for i,x in enumerate('LR')]
    k=np.stack([rot(D('thigh'+x),np.array([0,0,1.])) for x in 'LR'],1)
    return dict(q=q,p=np.stack(p,1),k=k)
PAL = dict(hips='hips', spine='spine', chest='chest', neck='neck', head='head', clav='clav*', arm='arm*', fore='fore*', hand='hand*', mid='fing*', thigh='thigh*', shin='shin*', foot='foot*', sides='LR')

if __name__ == '__main__' and not bpy:
    src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True); more = sys.argv[3:]; who = next((a for a in more if '=' not in a), 'paladin').title(); turned = next((a[7:].split(',') for a in more if a.startswith('mirror=')), [])
    for f in sorted(os.listdir(src)):
        if not f.endswith('.npz'): continue
        d = np.load(f'{src}/{f}'); nm = [str(x) for x in d['names']]; z = convert({n: (d['rest_q'][i], d['rest_p'][i]) for i, n in enumerate(nm)}, {n: (d['rot'][:, i], d['pos'][:, i]) for i, n in enumerate(nm)}, PAL, False); z = mirror(z) if f[:-4] in turned else z; save(f'{out}/{who}_Pack__{f}', z); print(f"{f[:-4]:16} {len(z['p']) / 30:.2f} s{'  left for right' if f[:-4] in turned else ''}")
elif bpy and 'CLIPS' in globals(): blender(HERO, CLIPS, OUT)
