"""Free recordings (.glb with the Unreal mannequin's bones: Mesh2Motion and the like) on one of our heroes, through Rokoko Studio Live in Blender. So assets/motion/rokoko.bin was made.

Three steps. 1. In Blender (tried with 5.2), with the add-on Rokoko Studio Live switched on and signed in to; from its Python console or an MCP:
    import runpy; runpy.run_path('<repo>/tools/motion/rokoko.py', init_globals=dict(HERO='<repo>/assets/models/paladin_pilgrim.glb', CLIPS={'slash_a': '<folder>/sword-regular-a.glb', 'death_thrown': '<folder>/hit-knockback.glb'}, OUT='<folder>/raw'))
   It works in a scene of its own ("Rokoko") and touches nothing else; one to seven seconds a clip. The names left of the colon become the names in the set: begin them with attack, slash, block, impact or death, fit.py goes by that.
2. Outside:  python3 tools/motion/rokoko.py <folder>/raw <folder>/plain [hero] [mirror=name,name] [loop=1 or loop=name,name] [share=.12] [girdle=0] [pin=.05]     the same fifteen turns as read.py makes, as <Hero>_Pack__<name>.npz; mirror: left for right
   Here, and not in Blender, each clip is put right, so that a number can be changed without retargeting again. Every step prints what it found and what it left:
     girdle   collarbones and shoulders of ours are not as wide as the mannequin's: a shrug lifts the shoulder as many centimetres as it did there, and a hand in front of the body is as far from the breastbone as it was there (`girdle=0`: off)
     loop     the drift of the hips is taken out, then the last `share` of the clip (.10 to .15) is laid over its beginning: it ends in the very picture it began with, at the same speed. A clip that was closed already stays as it is; one that travels keeps its way (pack.py takes that out)
     feet     no sole under the floor; and a boot on the floor that creeps slower than `pin` metres a second stands still, on its ball
   python3 tools/motion/rokoko.py check <folder>/plain     the same numbers of finished clips: seam, drift, skate
3. As ever:  fit.py <hero> <folder>/plain <folder>/fit ; pack.py <folder>/fit     every hero has a set of his own named after him without the strokes (boomerangknight/attack-pitch); only the Paladin's free ones are renamed to Rokoko_Pack__<name>.npz first, for the set `paladin` is taken by older recordings

What had to be found out: Rokoko's Auto Scaling goes by the height of the hips and sinks him by twelve centimetres: off; we scale by the length of the legs. The mannequin rests with its arms out, he with his arms down: it is given his rest first, else both
shoulders are wrong. Its pelvis hangs under a root that travels: taken off, else he goes twice as far. And whatever Rokoko says of the feet: his own soles, read off his mesh, are lifted out of the floor, leg by leg, bones as long as they are."""
import sys, os, json, struct, time, numpy as np
try: import bpy; from mathutils import Matrix, Vector
except ImportError: bpy = None

# ---- in Blender
MAP = dict(pelvis='hips', spine_02='spine', spine_03='chest', neck_01='neck', head='head', **{f'{a}_{s}': b + s.upper() for s in 'lr' for a, b in (('clavicle', 'clav'), ('upperarm', 'arm'), ('lowerarm', 'fore'), ('hand', 'hand'), ('thigh', 'thigh'), ('calf', 'shin'), ('foot', 'foot'))})
AIM = [(f'{a}_{s}', f'{b}_{s}', x + s.upper(), y + s.upper()) for s in 'lr' for a, b, x, y in (('upperarm', 'lowerarm', 'arm', 'fore'), ('lowerarm', 'hand', 'fore', 'hand'), ('hand', 'middle_01', 'hand', 'fing'), ('thigh', 'calf', 'thigh', 'shin'), ('calf', 'foot', 'shin', 'foot'))]
MAN = ['spine_03'] + [f'{a}_{s}' for s in 'lr' for a in ('clavicle', 'upperarm', 'lowerarm', 'hand')]          # what of the mannequin is taken along: how wide it is, and where its hands were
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
    names = list(MAP.values()) + ['fingL', 'fingR']; W = T.matrix_world; R3 = W.to_3x3().normalized()
    def q(m): v = m.to_quaternion(); return [v.x, v.y, v.z, v.w]
    rest = {n: (q(C @ (R3 @ T.data.bones[n].matrix_local.to_3x3()).normalized()), list(C @ (W @ T.data.bones[n].head_local))) for n in names}; rot, pos, man = [], [], []; mrest = [list(C @ (B.matrix_world @ B.data.bones[n].head_local)) for n in MAN]
    for f in range(f0, f1 + 1):
        sc.frame_set(f); man.append([list(C @ (B.matrix_world @ B.pose.bones[n].head)) for n in MAN]); rot.append([q(C @ (R3 @ T.pose.bones[n].matrix.to_3x3()).normalized()) for n in names]); pos.append([list(C @ (W @ T.pose.bones[n].head)) for n in names])
    SO = soles(T); ankle = lambda s: T.data.bones['foot' + s].matrix_local; sole = [[list(C @ (R3 @ ((ankle(s) @ p) - ankle(s).translation) * W.to_scale().x)) for p in SO[s]] for s in 'LR']
    np.savez_compressed(f'{out}/{clip}.npz', names=names, rest_q=[rest[n][0] for n in names], rest_p=[rest[n][1] for n in names], rot=rot, pos=pos, sole=sole, man_names=MAN, man_rest=mrest, man_pos=man)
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
def save(path,z): m={'man':z['man'].astype('f4')} if z.get('man') is not None else {}; np.savez_compressed(path,**m,q=z['q'].astype('f4'),p=z['p'].astype('f4'),k=z['k'].astype('f4'),rest=REST.astype('f4'),fps=np.float32(30))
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

# ---- outside: putting a clip right (all in the game's axes: x to his left, y up, z forward; metres)
UP=dict(spine='hips',chest='spine',neck='chest',head='neck',**{a+s:b+s if b!='chest' else b for s in 'LR' for a,b in (('clav','chest'),('arm','clav'),('fore','arm'),('hand','fore'),('fing','hand'))},**{a+s:b+s if b!='hips' else b for s in 'LR' for a,b in (('thigh','hips'),('shin','thigh'),('foot','shin'))})
def part(q,t): q=q*np.where(q[...,3:]<0,-1,1); l=np.linalg.norm(q[...,:3],axis=-1); a=2*np.arctan2(l,q[...,3])*t; return np.concatenate([q[...,:3]/np.maximum(l,1e-9)[...,None]*np.sin(a/2)[...,None],np.cos(a/2)[...,None]],-1)
def arc(a,b): a,b=(v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9) for v in (a,b)); return qn(np.concatenate([np.cross(a,b),1+(a*b).sum(-1,keepdims=True)],-1)+1e-12)
def angle(a,b): return np.degrees(2*np.arccos(np.clip(np.abs((a*b).sum(-1)),0,1)))
def ease(x,a,b): u=np.clip((x-a)/(b-a),0,1); return u*u*(3-2*u)
def smooth(a,s=1.0,ring=False):
    n=int(s*3)+1; k=np.exp(-.5*(np.arange(-n,n+1)/s)**2); k/=k.sum(); return np.convolve(np.pad(a,n,mode='wrap' if ring else 'edge'),k,'valid')
class Clip:
    """What Blender wrote: turns D of each joint away from the rest, and where the hips are; every other place follows from these."""
    def __init__(c,f):
        d=np.load(f); c.names=[str(x) for x in d['names']]; c.i={n:k for k,n in enumerate(c.names)}; c.rq,c.rp=d['rest_q'].astype(float),d['rest_p'].astype(float); c.D=mul(d['rot'].astype(float),inv(c.rq)[None]); c.P=d['pos'].astype(float); c.n=len(c.P); c.loop=False
        for k in range(1,c.n): c.D[k][(c.D[k]*c.D[k-1]).sum(-1)<0]*=-1
        c.sole=d['sole'].astype(float) if 'sole' in d else None; c.man=(d['man_rest'].astype(float),d['man_pos'].astype(float)) if 'man_pos' in d else None; was=c.P.copy(); c.fk(); c.off=np.abs(c.P-was).max()
    def fk(c,only=None):
        for n in c.names:
            if n in UP and (only is None or n in only): u=c.i[UP[n]]; k=c.i[n]; c.P[:,k]=c.P[:,u]+rot(c.D[:,u],c.rp[k]-c.rp[u])
    def two(c,a,b,e,to,pole=None):
        """Two bones a-b, b-e so that e comes to `to`: same lengths, the joint between them on the side it was. Turns of a and b follow; e keeps its own."""
        A,B,E=(c.P[:,c.i[x]] for x in (a,b,e)); la=np.linalg.norm(c.rp[c.i[b]]-c.rp[c.i[a]]); lb=np.linalg.norm(c.rp[c.i[e]]-c.rp[c.i[b]]); d=to-A; L=np.linalg.norm(d,axis=1,keepdims=True); d=d/np.maximum(L,1e-9); L=np.clip(L,abs(la-lb)+.02,(la+lb)*.999); o=E-A; o/=np.linalg.norm(o,axis=1,keepdims=True); s=(B-A)-o*((B-A)*o).sum(1,keepdims=True); s=s-d*(s*d).sum(1,keepdims=True); w=np.linalg.norm(s,axis=1,keepdims=True); s=np.where(w>1e-4,s/np.maximum(w,1e-9),np.array([0,0,1. if a[0]=='t' else -1.])); x=(la*la-lb*lb+L*L)/(2*L); K=A+d*x+s*np.sqrt(np.maximum(la*la-x*x,0)); T=A+d*L
        qa,qb=arc(B-A,K-A),arc(E-B,T-K); c.D[:,c.i[a]]=qn(mul(qa,c.D[:,c.i[a]])); c.D[:,c.i[b]]=qn(mul(qb,c.D[:,c.i[b]])); c.P[:,c.i[b]]=K; c.P[:,c.i[e]]=T; return qb
    def seam(c): f=[c.i[x] for x in ('hips','handL','handR','footL','footR')]; v=lambda k,j:(c.P[k][f]-c.P[j][f])*30; return angle(c.D[-1],c.D[0]).max(),np.linalg.norm(c.P[-1][f]-c.P[0][f],axis=1).max()*100,np.linalg.norm(v(-1,-2)-v(1,0),axis=1).max()*100
    def drift(c): return (c.P[-1,0]-c.P[0,0])[[0,2]]
    # ---- the three things
    def girdle(c):
        """Shoulders and collarbones of ours for the mannequin's. A hand before the body is measured from the breastbone, one out to the side from its shoulder."""
        if c.man is None: return 'girdle: no measure of the mannequin in this file'
        mr,mp=c.man; ci=c.i['chest']; sT=abs(c.rp[c.i['armL']][0]); sM=abs(mr[2][0]-mr[6][0])/2; arm=lambda p,a,b,e:np.linalg.norm(p[b]-p[a])+np.linalg.norm(p[e]-p[b]); r=arm(c.rp,c.i['armL'],c.i['foreL'],c.i['handL'])/arm(mr,2,3,4); clT=np.linalg.norm(c.rp[c.i['armL']]-c.rp[c.i['clavL']]); clM=np.linalg.norm(mr[2]-mr[1]); back=inv(c.D[:,ci]); midT=(c.rp[c.i['armL']]+c.rp[c.i['armR']])/2-c.rp[ci]; midM=(mr[2]+mr[6])/2-mr[0]; before=[]; after=[]; lift=[0,0]
        for s,sg,k in (('L',1.,1),('R',-1.,5)):
            j=c.i['clav'+s]; t=mul(back,c.D[:,j]); h=lambda q,l:np.abs(rot(q,np.array([sg*l,0,0]))[:,1]).max()*100; lift[0]=max(lift[0],abs(h(t,clT)-h(t,clM))); u=part(t,min(1.5,clM/clT)); lift[1]=max(lift[1],abs(h(u,clT)-h(t,clM))); c.D[:,j]=mul(c.D[:,ci],u)
        c.fk()
        for s,sg,k in (('L',1.,1),('R',-1.,5)):
            m=rot(back,mp[:,k+3]-mp[:,0])-midM; out=m[:,0]*sg; to=np.stack([(out+(sT-sM)*ease(out,.02,.46))*sg,m[:,1]*r,m[:,2]*r],1); has=rot(back,c.P[:,c.i['hand'+s]]-c.P[:,ci])-midT; before.append(np.linalg.norm(has-to,axis=1).max()*100); q=c.two('arm'+s,'fore'+s,'hand'+s,c.P[:,ci]+rot(c.D[:,ci],to+midT)); c.D[:,c.i['hand'+s]]=qn(mul(q,c.D[:,c.i['hand'+s]])); c.fk({'fing'+s}); after.append(np.linalg.norm(rot(back,c.P[:,c.i['hand'+s]]-c.P[:,ci])-midT-to,axis=1).max()*100)
        return f'girdle: shoulders {sT*100:.1f} cm from the middle (mannequin {sM*100:.1f}), collarbone {clT*100:.1f} ({clM*100:.1f}), arm x{r:.2f}; a hand was up to {max(before):.1f} cm off its place, now {max(after):.1f}; a shrug {lift[0]:.1f} cm off, now {lift[1]:.1f}'
    def close(c,share=.12):
        """The end into the beginning."""
        a=c.seam(); g=c.drift(); far=float(np.hypot(*g)); c.loop=True; go=far>.3; say=f'loop: seam {a[0]:.1f} deg, {a[1]:.1f} cm, jump in speed {a[2]:.0f} cm/s, drift {far*100:.1f} cm'
        if go: c.loop=False; return say+'; it travels: left to pack.py'
        w=np.linspace(0,1,c.n)[:,None,None]; c.P-=w*np.array([g[0],0,g[1]])
        if a[0]>.6 or a[1]-far*100>.4 or a[2]>6:
            m=min(max(4,int(round(share*c.n))),c.n//3); N=c.n-m; e=(np.arange(m)/m); e=(e*e*(3-2*e))[:,None,None]; A,B=c.D[N:N+m].copy(),c.D[:m]; A=A*np.where((A*B).sum(-1,keepdims=True)<0,-1,1); D=qn(A*(1-e)+B*e); H=c.P[N:N+m,:1]*(1-e)+c.P[:m,:1]*e; c.D=np.concatenate([D,c.D[m:N],D[:1]]); hips=np.concatenate([H,c.P[m:N,:1],H[:1]]); c.P=np.zeros((N+1,)+c.P.shape[1:]); c.P[:,:1]=hips; c.n=N+1; c.fk(); say+=f'; the last {m} pictures laid over the first'
            for k in range(1,c.n-1): c.D[k][(c.D[k]*c.D[k-1]).sum(-1)<0]*=-1
        a=c.seam(); return say+f'; now {a[0]:.1f} deg, {a[1]:.1f} cm, {a[2]:.0f} cm/s, drift {np.hypot(*c.drift())*100:.1f} cm'
    def under(c,s): k=c.i['foot'+s]; return c.P[:,k][:,None]+np.stack([rot(c.D[:,k],p) for p in c.sole['LR'.index(s)]],1)
    def skate(c,pin=.05):
        """How fast a boot creeps that is on the floor and all but still: the mean, and the way in centimetres."""
        o=[]
        for s in 'LR': p=c.under(s); v=np.linalg.norm(np.diff(p[:,2][:,[0,2]],axis=0),axis=1)*3000; on=(p[:,:,1].min(1)[:-1]<.03)&(v<pin*100); o.append((v[on].mean() if on.any() else 0,v[on].sum()/30))
        return max(x[0] for x in o),sum(x[1] for x in o)
    def feet(c,pin=.05,plan=None):
        """No sole under the floor, and no boot that creeps. plan: {'L': [(from, to, height of the sole)...]} in pictures: there the boot stands, at that height."""
        if c.sole is None: return 'feet: no soles in this file'
        a=c.skate(pin); low0=min(c.under(s)[:,:,1].min() for s in 'LR'); n=c.n; plan=plan or {}; held=0; far=0
        for s in 'LR':
            p=c.under(s); low=p[:,:,1].min(1); up=np.maximum(0,-low); up=np.maximum(smooth(up,1,c.loop),up)
            for f,t,h in plan.get(s,[]): k=np.clip(np.minimum((np.arange(n)-f+3)/3,(t+3-np.arange(n))/3),0,1); k=k*k*(3-2*k); up=up*(1-k)+(h-low)*k
            b=p[:,2][:,[0,2]]; m=n-1 if c.loop else n; g=np.stack([smooth(b[:m,x],1.5,c.loop) for x in (0,1)],1); nxt=np.roll(g,-1,0) if c.loop else np.concatenate([g[1:],g[-1:]]); v=np.linalg.norm(nxt-g,axis=1)*30; on=(v<pin)&((low+up)[:m]<.03); shift=np.zeros((m,2))
            idx=np.arange(m); runs=[]
            if on.all(): runs=[idx]
            elif on.any():
                st=int(np.where(~on)[0][0]) if c.loop else 0; order=np.roll(idx,-st) if c.loop else idx; cut=[]; 
                for i in order:
                    if on[i]: cut.append(i)
                    elif cut: runs.append(np.array(cut)); cut=[]
                if cut: runs.append(np.array(cut))
                runs=[q for q in runs if len(q)>=5]
            if runs:
                want=np.full((m,2),np.nan)
                for q in runs: want[q]=np.median(b[q],0)-b[q]; held+=len(q); far=max(far,np.linalg.norm(want[q],axis=1).max())
                ok=~np.isnan(want[:,0]); x=idx[ok]; y=want[ok]
                if c.loop: x=np.concatenate([x-m,x,x+m]); y=np.tile(y,(3,1))
                for e in (0,1):
                    for i in idx:
                        if ok[i]: shift[i,e]=want[i,e]; continue
                        k=np.searchsorted(x,i); l,r=(y[k-1,e],x[k-1]) if k else (0,i-6),(y[k,e],x[k]) if k<len(x) else (0,i+6); u=(i-l[1])/max(1,r[1]-l[1]); u=u*u*(3-2*u); shift[i,e]=l[0]*(1-u)+r[0]*u          # on its way from one spot to the next it makes up the difference
            if c.loop: shift=np.concatenate([shift,shift[:1]])
            k=c.i['foot'+s]; to=c.P[:,k]+np.stack([shift[:,0],up,shift[:,1]],1); c.two('thigh'+s,'shin'+s,'foot'+s,to)
        z=c.skate(pin); return f'feet: lowest sole {low0*100:.1f} cm, now {min(c.under(s)[:,:,1].min() for s in "LR")*100:.1f}; a boot that stands crept {a[0]:.1f} cm/s ({a[1]:.0f} cm in all), now {z[0]:.2f} ({z[1]:.1f}); held in {held} pictures, moved by up to {far*100:.1f} cm'
    def out(c): return {n:(c.rq[k],c.rp[k]) for n,k in c.i.items()},{n:(mul(c.D[:,k],c.rq[k]),c.P[:,k]) for n,k in c.i.items()}
def check(path):
    """Of a finished clip (turns, and hips and ankles in leg lengths; a leg is about .88 m)."""
    z=np.load(path); q,p=z['q'].astype(float),z['p'].astype(float); a=angle(q[-1],q[0]).max(); v=np.linalg.norm((p[-1]-p[-2])-(p[1]-p[0]),axis=1).max()*30*88; f=[np.linalg.norm(np.diff(p[:,k][:,[0,2]],axis=0),axis=1)*30*88 for k in (1,2)]; f=[x[x<5] for x in f]; return f'{a:5.1f} deg {np.linalg.norm(p[-1]-p[0],axis=1).max()*88:5.1f} cm, speed {v:4.0f} cm/s, drift {np.hypot(*(p[-1,0]-p[0,0])[[0,2]])*88:5.1f} cm, a slow ankle creeps {max(x.mean() if len(x) else 0 for x in f):4.2f} cm/s'

if __name__ == '__main__' and not bpy:
    if sys.argv[1] == 'check':
        for f in sorted(os.listdir(sys.argv[2])):
            if f.endswith('.npz'): print(f'{f[:-4].split("__")[-1]:18} {check(sys.argv[2] + "/" + f)}')
        sys.exit()
    src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True); more = sys.argv[3:]; K = dict(a.split('=', 1) for a in more if '=' in a); who = next((a for a in more if '=' not in a), 'paladin').title(); turned = K.get('mirror', '').split(','); rounds = K.get('loop', '').split(',')
    for f in sorted(os.listdir(src)):
        if not f.endswith('.npz'): continue
        n = f[:-4]; c = Clip(f'{src}/{f}'); print(f'{n} ({c.n / 30:.2f} s)' + (f'   NOT ONE SKELETON: places are off by {c.off * 100:.1f} cm' if c.off > .004 else ''))
        if K.get('girdle') != '0': print('   ' + c.girdle())
        if '1' in rounds or n in rounds: print('   ' + c.close(float(K.get('share', .12))))
        print('   ' + c.feet(float(K.get('pin', .05)))); z = convert(*c.out(), PAL, False); z = mirror(z) if n in turned else z; a, b, e = (c.rp[c.i[x]] for x in ('armL', 'foreL', 'handL')); z['man'] = np.array([abs(a[0]), np.linalg.norm(b - a), np.linalg.norm(e - b)]) if K.get('girdle') != '0' and c.man else None; save(f'{out}/{who}_Pack__{f}', z)
elif bpy and 'CLIPS' in globals(): blender(HERO, CLIPS, OUT)
