"""blender -b --factory-startup -P tools/review/gear_scan.py -- <part> <of>: can one look in through a hole? The share of the outline where the nearest surface turns its back, from nine sides, near and far level: $LAB/out/gear/up_<part>.txt. First gear_out.py. Open skirts, cups and quivers count too: look (gear_draw.py) before mending. Eight parts side by side: two minutes."""
import os; ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); LAB=os.environ.get('LAB') or os.path.join(ROOT,'.lab'); 
import sys,glob,os,numpy as np; from mathutils.bvhtree import BVHTree; from mathutils import Vector
k,n=map(int,sys.argv[sys.argv.index('--')+1:][:2]); D=LAB+'/out/gear/'; out=open(D+f'up_{k}.txt','w')
dirs=[(a,b,c) for a in (-1,0,1) for b in (-1,0,1) for c in (-1,0,1) if abs(a)+abs(b)+abs(c) in (1,3)]
for f in sorted(glob.glob(D+'*.npz'))[k::n]:
    z=np.load(f); V=z['V'].astype(float); name=os.path.basename(f)[:-4]; r=[]; suit=not name.startswith('w_')
    for a,c in (z['L'][[0,-1]] if len(z['L'])>1 else z['L'][:1]):
        F=z['I'][a:a+c].reshape(-1,3); P=V[F]; cr=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); F=F[np.linalg.norm(cr,axis=1)>1e-12]; T=BVHTree.FromPolygons([tuple(v) for v in V],[tuple(map(int,t)) for t in F]); lo,hi=V[F].reshape(-1,3).min(0),V[F].reshape(-1,3).max(0); mid=(lo+hi)/2; R=np.linalg.norm(hi-lo)/2; best=[]
        for d in dirs:
            if d[1]<0 or (d[1]==1 and d[0]==0 and d[2]==0): continue
            d=np.array(d,float)/np.linalg.norm(d); u=np.cross(d,[0,1,0] if abs(d[1])<.9 else [1,0,0]); u/=np.linalg.norm(u); w=np.cross(d,u); c8=(np.array([[x,y,q] for x in (lo[0],hi[0]) for y in (lo[1],hi[1]) for q in (lo[2],hi[2])])-mid); eu,ew=abs(c8@u).max(),abs(c8@w).max(); N=max(eu,ew)/55; hit=back=0; dv=Vector(-d)
            for i in np.arange(-eu,eu,N):
                for j in np.arange(-ew,ew,N):
                    q=T.ray_cast(Vector(mid+u*(i+N*.31)+w*(j+N*.27)+d*(R*1.5)),dv)
                    if q[0] is not None: hit+=1; back+=q[1].dot(dv)>.05
            best.append((100*back/max(hit,1),','.join(str(int(round(x*1.8))) for x in d)))
        best.sort(reverse=True); r.append(f'{best[0][0]:.1f} {best[1][0]:.1f} mean {np.mean([b[0] for b in best]):.1f} at {best[0][1]}')
    out.write(f'{name}|{bool(z["two"])}|'+'|'.join(r)+'\n'); out.flush()
out.close()
