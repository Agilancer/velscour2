"""The paintings as the game loads them: assets/maps/<land>.webp (1536 x 1024).   python tools/meshy/maps_out.py"""
import os, sys; from PIL import Image
R = os.environ['MESHY_RAW']; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/maps'); os.makedirs(O, exist_ok=True)
for d in sorted(os.listdir(R)):
    if d.startswith('map_'):
        p = os.path.join(R, d, 'map2.png'); p = p if os.path.exists(p) else os.path.join(R, d, 'map.png')
        if os.path.exists(p): o = os.path.join(O, d[4:] + '.webp'); Image.open(p).convert('RGB').save(o, quality=84, method=6); print(d[4:], os.path.basename(p), os.path.getsize(o) // 1024, 'KB')
