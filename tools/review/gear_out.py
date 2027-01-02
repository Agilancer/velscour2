"""python tools/review/gear_out.py: the shape of every weapon, shield and suit, unpacked, into $LAB/out/gear/*.npz, for gear_scan.py and gear_draw.py (Blender cannot open our packed models). Half a minute."""
import os; ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); LAB=os.environ.get('LAB') or os.path.join(ROOT,'.lab'); 
import sys,glob,re; R=ROOT; sys.path[:0]=[R,R+'/tools/forge']
import numpy as np; from stretch import Glb
from concurrent.futures import ProcessPoolExecutor
O=LAB+'/out/gear/'
def one(n):
    try:
        G=Glb(f'{R}/assets/models/{n}.glb'); p=G.g['meshes'][0]['primitives'][0]; V=G.view(p['attributes']['POSITION']).astype('f4'); I=G.view(p['indices']).reshape(-1).astype('i4'); x=next((q['extras'] for q in G.g['nodes'] if 'lods' in (q.get('extras') or {})),{}); L=x.get('lods') or [[0,len(I)]]; m=G.g.get('materials',[{}])[p.get('material',0)]; np.savez(O+n+'.npz',V=V,I=I,L=np.array(L),two=m.get('doubleSided',False)); return None
    except Exception as e: return n+': '+repr(e)[:120]
if __name__=='__main__':
    os.makedirs(O,exist_ok=True); s=open(R+'/src/data/items.js',encoding='utf8').read(); i=s.index('SUITS = {'); t=s[i:s.index('};',i)]; S=[f'{a}_{b}' for a,l in re.findall(r"(\w+): \[([^\]]*)\]",t) for b in re.findall(r"'(\w+)'",l)]
    N=sorted(os.path.basename(f)[:-4] for f in glob.glob(R+'/assets/models/w_*.glb'))+S
    with ProcessPoolExecutor(8) as X: bad=[b for b in X.map(one,N) if b]
    print(len(N),'models',len(bad),'not read',bad[:4])
