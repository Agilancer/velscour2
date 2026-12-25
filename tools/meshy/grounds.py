"""Surfaces of the world: painted flat by Meshy, made seamless here, with height, normals, roughness and occlusion worked out from the paint.

    python tools/meshy/grounds.py paint      about 9 credits each, once
    python tools/meshy/grounds.py make       writes assets/tex/<name>_{c,n}.webp   (c: colour + height in alpha; n: normal xy, roughness, occlusion)"""
import os, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); import assets
from meshy import RAW, ROOT, run
FLAT = ' Seamless game texture seen exactly from straight above, perfectly flat orthographic view with no perspective, filling the whole picture edge to edge, evenly lit with soft shadowless light, no vignette, no border, no text. Realistic, highly detailed, grimdark, muted colours.'
FACE = FLAT.replace('exactly from straight above', 'exactly from the front')
G = {  # name: (picture, metres across, relief, roughness, metal)
 'flags': ('Ancient temple floor of large irregular worn grey-brown limestone slabs of different sizes, chipped edges, a few cracked, narrow dark earth joints, faint old stains.' + FLAT, 4.0, 1.0, .74),
 'mosaic': ('Ancient cathedral floor of small dark marble tiles laid in a regular geometric pattern of black, dark red and bone white with thin tarnished gold inlay lines, worn, cracked and partly broken away to bare mortar.' + FLAT, 3.0, .5, .42),
 'dirt': ('Dark dry earth strewn with small stone rubble, gravel, broken tile pieces and a few tiny splinters of old bone.' + FLAT, 3.0, 1.1, .92),
 'ashlar': ('Old gothic temple wall of rough cut grey-brown stone blocks in even horizontal courses, dark mortar joints, chipped corners, a little moss and soot.' + FACE, 4.0, 1.0, .82),
 'cliff': ('Raw dark cliff rock face with deep vertical cracks and layered ledges, damp in places.' + FACE, 6.0, 1.6, .72),
 'cobble': ('Medieval village street of rounded grey cobblestones packed closely, damp dark earth and thin moss between them.' + FLAT, 2.6, 1.2, .62),
 'grass': ('Short dark green autumn grass with trodden mud patches and a few fallen brown leaves.' + FLAT, 3.0, .8, .94),
 'flesh': ('Raw dark red flesh and sinew with pale fat, stringy muscle fibres and thin purple veins, wet.' + FLAT, 1.0, 1.0, .34),
 'leaves': ('Dark forest floor of wet brown and black fallen oak leaves over mud, thin twisting tree roots, small stones and a little moss.' + FLAT, 3.0, 1.1, .80),
 'mud': ('Thick wet black swamp mud with shallow puddles, footprints, dead reeds and small stones.' + FLAT, 3.0, 1.0, .40),
 'snow': ('Trodden old snow with frozen footprints, patches of dark ice, frost crystals and a few dark stones showing through.' + FLAT, 3.4, .8, .62),
 'ice': ('Thick dark blue-grey lake ice with long white cracks, trapped bubbles and thin drifted snow.' + FLAT, 4.0, .5, .16),
 'bones': ('Floor paved with old yellowed long bones and skulls set tightly side by side in dark mortar, worn flat and polished by feet.' + FLAT, 2.0, 1.3, .60),
 'basalt': ('Black volcanic basalt ground of cracked hexagonal column tops with thin glowing orange lava cracks and grey ash.' + FLAT, 3.0, 1.2, .78),
 'iron': ('Old blackened riveted iron floor plates with diamond tread, rust, oil stains and a few round drain grates.' + FLAT, 3.2, .7, .46),
 'planks': ('Old dark grey-brown weathered oak floor planks with gaps, iron nails, splinters and stains.' + FLAT, 2.4, .8, .74),
 'marble': ('Ancient cathedral floor of large black and bone white polished marble squares set as a diamond checkerboard, cracked, chipped and stained, thin tarnished brass inlay between them.' + FLAT, 4.0, .4, .28),
 'mycelium': ('Damp dark cave soil covered with a pale branching web of white fungus threads, tiny mushrooms and wet black stones.' + FLAT, 2.6, 1.0, .66),
 'sand': ('Wind rippled ochre desert sand with half buried broken sandstone tiles and small stones.' + FLAT, 3.4, .8, .90),
 'graves': ('Old churchyard ground of thin dead grass, dark earth, moss and flat weathered grave slabs with worn unreadable carving, sunk at different angles.' + FLAT, 4.0, 1.0, .86),
}


def paint():
    def one(k): return run('ground_' + k, 'paint', ['text-to-image', 'create', '--ai-model', assets.GPT, '--aspect-ratio', '1:1', '--background', 'opaque', '--prompt', G[k][0]], lambda key: 'ground.png' if 'image' in key else None)
    with ThreadPoolExecutor(8) as ex: list(ex.map(one, G))


def seam(a, n):
    """Join the right edge to the left along the cheapest path through an overlap of n columns, softened a little."""
    from scipy import ndimage as nd
    H, W = a.shape[:2]; L, R = a[:, :n], a[:, W - n:]; e = nd.gaussian_filter(((L - R) ** 2).sum(-1), (2, 2)); C = e.copy()
    for y in range(1, H): p = np.pad(C[y - 1], 1, constant_values=1e18); C[y] += np.minimum(np.minimum(p[:-2], p[1:-1]), p[2:])
    x = int(np.argmin(C[-1])); cut = np.zeros(H, int); cut[-1] = x
    for y in range(H - 2, -1, -1): lo = max(0, x - 1); x = lo + int(np.argmin(C[y, lo:x + 2])); cut[y] = x
    m = np.clip((np.arange(n)[None] - cut[:, None]) / 6 + .5, 0, 1)[..., None]                       # left of the cut the old right edge, right of it the left edge
    return np.concatenate([R * (1 - m) + L * m, a[:, n:W - n]], 1)


def make(k):
    from scipy import ndimage as nd
    _, metres, relief, rough = G[k]; a = np.asarray(Image.open(os.path.join(RAW, 'ground_' + k, 'ground.png')).convert('RGB')).astype(float) / 255; a = a[8:-8, 8:-8]; n = a.shape[0] // 6; g = lambda x, s: nd.gaussian_filter(x, s if x.ndim == 2 else (s, s, 0), mode='wrap')
    low = nd.gaussian_filter(a, (a.shape[0] / 5, a.shape[1] / 5, 0), mode='reflect'); a = np.clip(a / (low + .02) * low.mean((0, 1)), 0, 1)              # even out the light
    a = seam(a, n); a = seam(a.transpose(1, 0, 2), n).transpose(1, 0, 2); S = 1024; a = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).resize((S, S), Image.LANCZOS)).astype(float) / 255; l = a @ [.3, .55, .15]
    h = sum(w * (g(l, s) - g(l, s * 5)) / (g(np.abs(l - g(l, s * 5)), s * 5) + .03) for s, w in ((1, .18), (3, .3), (9, .6))); h = (h - np.quantile(h, .01)) / (np.quantile(h, .99) - np.quantile(h, .01)); h = np.clip(h, 0, 1) ** .8
    hs = g(h, .7); k0 = relief * .9; nx = -(np.roll(hs, -1, 1) - np.roll(hs, 1, 1)) * k0 * 6; ny = (np.roll(hs, -1, 0) - np.roll(hs, 1, 0)) * k0 * 6; q = 1 / np.sqrt(nx ** 2 + ny ** 2 + 1)
    ao = np.clip(1 - (g(h, 10) - h) * 1.5 * relief, .25, 1); r = np.clip(rough + (.5 - h) * .22 - (l - l.mean()) * .25, .08, 1); c = np.clip(a / (.55 + .45 * ao[..., None]), 0, 1)
    Image.fromarray((np.dstack([c, h]) * 255).astype(np.uint8), 'RGBA').save(os.path.join(ROOT, f'assets/tex/{k}_c.webp'), quality=86, method=5, exact=True)
    Image.fromarray((np.dstack([nx * q * .5 + .5, ny * q * .5 + .5, r, ao]) * 255).astype(np.uint8), 'RGBA').save(os.path.join(ROOT, f'assets/tex/{k}_n.webp'), quality=88, method=5, exact=True); print(k, 'made', flush=True)


if __name__ == '__main__':
    if sys.argv[1] == 'paint': paint()
    else:
        for k in sys.argv[2:] or G:
            if os.path.exists(os.path.join(RAW, 'ground_' + k, 'ground.png')): make(k)
