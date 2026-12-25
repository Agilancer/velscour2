"""Contact sheet: python sheet.py out.png cols width file..."""
import sys
from PIL import Image
o, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); L = [Image.open(f).convert('RGB') for f in sys.argv[4:]]; L = [i.resize((w, round(i.height * w / i.width)), Image.LANCZOS) for i in L]; h = max(i.height for i in L); S = Image.new('RGB', (cols * w, -(-len(L) // cols) * h))
for k, i in enumerate(L): S.paste(i, (k % cols * w, k // cols * h))
S.save(o)
