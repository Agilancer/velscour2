"""Looks for six-pointed stars in painted sheets and pictures: two triangles laid over each other, drawn as lines or filled, dark or light, turned any way, from 14 to 170 pixels. The owner wants none anywhere in the game (docs/STYLE_DIRECTIVE.md, 1).

    . tools/meshy/env.sh
    $PY tools/forge/sixstar.py [name or picture ...] [--out hits.jpg] [--over .62]        names of models (their colour sheets) or files (webp, png); none: every model, four at a time, half an hour
    $PY tools/forge/sixstar.py --test                                                      paints 24 stars on 24 sheets and says how many it finds again: that is how far it can be trusted

It prints how alike (1 is a perfect star; rosettes, flowers and wheels with six spokes come to .5 or .6), where on the sheet and how large, and with --out it lays the best finds side by side: LOOK at them, the number only says where.
Marks that a program draws (src/render/fx.js) are caught by tools/tests/style.mjs, not here."""
import glob, io, json, os, struct, sys
import numpy as np
from PIL import Image, ImageDraw
from concurrent.futures import ProcessPoolExecutor
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); from tools.forge import glb as G
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def sheets(p):
    """The colour sheets of a model."""
    b = G.read(p); l = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + l]); bs = 28 + l; used = set()
    for m in j.get('materials', []):
        t = m.get('pbrMetallicRoughness', {}).get('baseColorTexture')
        if t:
            T = j['textures'][t['index']]; used.add(next((e['source'] for e in T.get('extensions', {}).values() if 'source' in e), T.get('source')))
    out = []
    for s in sorted(used): v = j['bufferViews'][j['images'][s]['bufferView']]; out.append((os.path.basename(p)[:-4], Image.open(io.BytesIO(b[bs + v.get('byteOffset', 0):][:v['byteLength']])).convert('RGB')))
    return out
R0=13; ROT=[0,10,20,30,40,50]
def star(R,rot,c,r):
    P=[(c[0]+R*np.sin(np.radians(rot+60*i)),c[1]-R*np.cos(np.radians(rot+60*i))) for i in range(6)]
    Q=[(c[0]+r*np.sin(np.radians(rot+30+60*i)),c[1]-r*np.cos(np.radians(rot+30+60*i))) for i in range(6)]
    return P,Q
def tm(rot,kind):
    k=8;N=37;S=N*k;im=Image.new('L',(S,S));d=ImageDraw.Draw(im);c=(S/2,S/2);P,Q=star(R0*k,rot,c,R0*k/3**.5);w=int(2.4*k)
    if kind=='line':
        for t in ((0,2,4),(1,3,5)): q=[P[i] for i in t]; d.line(q+[q[0],q[1]],fill=255,width=w)
    else: z=[p for a,b in zip(P,Q) for p in (a,b)]; d.line(z+[z[0],z[1]],fill=255,width=w)
    a=np.asarray(im.resize((N,N),Image.BOX)).astype(np.float32); y,x=np.mgrid[:N,:N]-N//2; m=x*x+y*y<=(R0*1.28)**2
    a=np.where(m,a-a[m].mean(),0); return (a/np.sqrt((a*a).sum())).astype(np.float32),m.astype(np.float32)
T=[(tm(r,kd)[0],r,kd) for r in ROT for kd in ('line','fill')]; MK=tm(0,'line')[1]
def bl(g,s):
    r=int(3*s)+1; k=np.exp(-np.arange(-r,r+1)**2/(2*s*s)).astype(np.float32); k/=k.sum(); p=np.pad(g,r,mode='edge')
    q=sum(k[i]*p[i:p.shape[0]-2*r+i,:] for i in range(2*r+1)); return sum(k[i]*q[:,i:q.shape[1]-2*r+i] for i in range(2*r+1))
def good(n):
    while True:
        m=n
        for p in (2,3,5):
            while m%p==0: m//=p
        if m==1: return n
        n+=1
def scan(im,rmin=14,rmax=170,top=3):
    hits=[];R=rmin;n=MK.sum();N=37
    while R<min(rmax,min(im.size)*.5):
        s=R0/R; W,H=max(40,round(im.width*s)),max(40,round(im.height*s))
        g=np.asarray(im.resize((W,H),Image.BICUBIC if s>1 else Image.LANCZOS)).astype(np.float32)
        b=bl(g,.8); d=b-bl(g,3.2) if g.ndim==2 else None
        gy,gx=np.gradient(b); M={'b':np.sqrt(np.clip(d,0,None)),'d':np.sqrt(np.clip(-d,0,None)),'e':np.sqrt(np.hypot(gx,gy))}
        FH,FW=good(H+36),good(W+36); ft=lambda z:np.fft.rfft2(z,(FH,FW)); Fm=np.conj(ft(MK)); inv=lambda z:np.fft.irfft2(z,(FH,FW))[:H-N+1,:W-N+1]
        best=None; F={}; sd={}
        for k,v in M.items(): F[k]=ft(v); sm=inv(F[k]*Fm); s2=inv(ft(v*v)*Fm); sd[k]=np.sqrt(np.clip(s2-sm*sm/n,0,None))+.35*np.sqrt(n)
        for t,r,kd in T:
            Ft=np.conj(ft(t))
            for k in (('b','d') if kd=='line' else ('e',)):
                c=inv(F[k]*Ft)/sd[k]; best=c if best is None else np.maximum(best,c)
        for _ in range(top):
            i=np.unravel_index(np.argmax(best),best.shape); hits.append((round(float(best[i]),3),int((i[1]+18)/s),int((i[0]+18)/s),int(R))); best[max(0,i[0]-9):i[0]+9,max(0,i[1]-9):i[1]+9]=-1
        R*=1.25
    hits.sort(reverse=True); out=[]
    for h in hits:
        if all(np.hypot(h[1]-o[1],h[2]-o[2])>.6*max(h[3],o[3]) for o in out): out.append(h)
    return out[:12]
def found(n, im): H = scan(im.convert('L')); h = H[0]; k = h[3] * 1.4; return n, H, [im.crop((int(h[1] - k), int(h[2] - k), int(h[1] + k), int(h[2] + k))).resize((150, 150))]
def job(p):
    try: L = sheets(p) if p.endswith('.glb') else [(os.path.basename(p), Image.open(p).convert('RGB'))]
    except Exception as e: return [(p, None, repr(e)[:80])]
    return [(n, None, None) if min(im.size) < 40 else found(n, im) for n, im in L]
def tj(t):
    rng=np.random.default_rng(100+t); ps=sorted(glob.glob(os.path.join(ROOT,'assets/models/*.glb'))); p=ps[rng.integers(len(ps))]; im=sheets(p)[0][1]; W=im.width
    R=[12,16,22,30,45,60][t%6]; x,y=rng.integers(R+20,W-R-20,2); rot=rng.integers(0,60); a=np.asarray(im.crop((x-R,y-R,x+R,y+R))).mean((0,1)); col=tuple(int(min(255,v+60)) for v in a)
    ov=im.resize((W*3,W*3)); d=ImageDraw.Draw(ov); P,Q=star(R*3,rot,(x*3,y*3),R*3/3**.5); fill=t%12>=6
    if fill: d.polygon([v for a_,b_ in zip(P,Q) for v in (a_,b_)],fill=col)
    else:
        for q in ((0,2,4),(1,3,5)): z=[P[i] for i in q]; d.line(z+[z[0],z[1]],fill=col,width=max(3,int(R*3*.13)))
    ov=ov.resize((W,W),Image.LANCZOS).convert('L'); h=scan(ov); f=[(i,z) for i,z in enumerate(h) if np.hypot(z[1]-x,z[2]-y)<R*.35]
    return os.path.basename(p),'fill' if fill else 'line',R,f[0] if f else None,'natural best',scan(im.convert('L'))[0][0]
def main():
    A = sys.argv[1:]; val = lambda k, d: A.pop(A.index(k) + 1) if k in A else d; out, over = val('--out', None), float(val('--over', .62)); A = [x for x in A if x not in ('--out', '--over')]
    with ProcessPoolExecutor(4) as ex:
        if '--test' in A:
            R = list(ex.map(tj, range(24))); [print(*r) for r in R]; print('found again', sum(r[3] is not None and r[3][0] < 3 for r in R), 'of', len(R)); return
        P = [x if os.path.exists(x) else os.path.join(ROOT, 'assets/models', x + '.glb') for x in A] or sorted(glob.glob(os.path.join(ROOT, 'assets/models/*.glb'))); best = []
        for L in ex.map(job, P):
            for n, H, pic in L:
                if not H: print(n, 'not read' if pic else 'no sheet', pic or ''); continue
                print(n.ljust(34), ' '.join(f'{h[0]:.2f}@{h[1]},{h[2]} r{h[3]}' for h in H[:3]), '  LOOK' if H[0][0] >= over else '', flush=True); best.append((H[0][0], n, pic[0]))
    if out:
        best.sort(key=lambda q: -q[0]); best = best[:60]; M = Image.new('RGB', (min(10, len(best)) * 154, -(-len(best) // 10) * 170)); D = ImageDraw.Draw(M)
        for i, (v, n, q) in enumerate(best): M.paste(q, (i % 10 * 154, i // 10 * 170)); D.text((i % 10 * 154 + 2, i // 10 * 170 + 153), f'{v:.2f} {n[:20]}')
        M.save(out, quality=88)
if __name__ == '__main__': main()
