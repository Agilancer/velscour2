# hands.py : has every suit two hands, two feet and a head? Measures how far the skin of the last bones reaches past the wrist, in metres
import json,struct,glob,sys,re,os,numpy as np
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); from tools.forge import glb as G
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def load(f):
    b=G.read(f); l=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+l]); B=b[28+l:]
    def acc(i):
        a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t=CT[a['componentType']]; n=NC[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); s=v.get('byteStride') or n*t().nbytes
        r=np.lib.stride_tricks.as_strided(np.frombuffer(B,np.uint8,offset=o)[:],(a['count'],n*t().nbytes),(s,1)); r=np.ascontiguousarray(r).view(t).astype(np.float32 if a.get('normalized') or t==np.float32 else np.int64)
        return r/np.iinfo(t).max if a.get('normalized') else r
    return j,acc
rows=[]
for f in sorted(glob.glob('assets/models/*.glb')):
    n=f.split('/')[-1][:-4]; j,acc=load(f)
    x=next((k.get('extras') for k in j['nodes'] if k.get('extras',{}).get('cuts')),None)
    if not x or 'skins' not in j: continue
    p=j['meshes'][0]['primitives'][0]; P=acc(p['attributes']['POSITION']); mn=next(k for k in j['nodes'] if 'mesh' in k); P=P*np.array(mn.get('scale',[1,1,1]))+np.array(mn.get('translation',[0,0,0])); J=acc(p['attributes']['JOINTS_0']).astype(int); W=acc(p['attributes']['WEIGHTS_0']); I=acc(p['indices']).astype(int).ravel(); nm=[j['nodes'][k]['name'] for k in j['skins'][0]['joints']]
    IB=acc(j['skins'][0]['inverseBindMatrices']).reshape(-1,4,4); pos={m:np.linalg.inv(IB[i].T)[:3,3] for i,m in enumerate(nm)}
    s,c=x['whole']; w=np.unique(I[s:s+c]); r=[]
    for S in 'LR':
        ids=[i for i,m in enumerate(nm) if m=='hand'+S or re.match(r'(thumb|fing|tip|th|fi).*'+S+'$',m)]; h=pos['hand'+S]; e=pos['fore'+S]; d=(h-e)/np.linalg.norm(h-e); k=w[(W[w]*np.isin(J[w],ids)).sum(1)>.5]; 
        up=pos.get('arm'+S, pos.get('upper'+S)); up=up if up is not None else pos[[m for m in nm if m.endswith(S) and 'arm' in m.lower()][0]]; t=(P[k]-h)@d; end=float(np.percentile(t,99.5)) if len(k) else 0; q=P[k][t>end-.05]; q=q-q.mean(0); wide=float(np.linalg.svd(q-(q@d)[:,None]*d,compute_uv=False)[1]/np.sqrt(len(q))) if len(q)>3 else 0; r.append((round((np.linalg.norm(e-up)+np.linalg.norm(h-e)+end)/x['height'],3), round(wide,4)))
    rows.append((min(r[0][0],r[1][0]),n,r))
rows.sort(); print(len(rows),'suits'); [print(f'{a:.3f} {n} {r}') for a,n,r in rows[:int(sys.argv[1]) if len(sys.argv)>1 else 24]]
