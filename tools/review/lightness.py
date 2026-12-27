"""How light a model's paint is, before any lamp falls on it: the spread of its lightness (5, 25, 50, 75, 95 in a hundred) and its mean colour. To hold a new prop's wood and iron against what stands beside it.

    . tools/meshy/env.sh; $PY tools/review/lightness.py h_smith_bench p_table h_anvil          a second each; names or files"""
import os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow'), os.path.join(ROOT, 'tools', 'pets')]
import numpy as np
from glb import Glb
for n in sys.argv[1:]:
    a = np.asarray(Glb(n).texture()).astype(float) / 255; l = a @ [.3, .59, .11]; print(n, a.shape[0], 'lightness', np.round(np.quantile(l, (.05, .25, .5, .75, .95)), 2), 'mean colour', np.round(a.mean((0, 1)), 2))
