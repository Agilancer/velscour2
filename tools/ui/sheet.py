"""Puts pictures of tools/review/ui.js side by side: python3 tools/ui/sheet.py <dir> out.jpg <width in the name: 390|844|1280> fight,bag,skills <columns> <width of each>"""
import sys
from PIL import Image
D,out,size=sys.argv[1:4]; names=sys.argv[4].split(','); cols=int(sys.argv[5]); w=int(sys.argv[6])
I=[Image.open(f'{D}/{n}_{size}.png').convert('RGB') for n in names]; h=I[0].size[1]*w//I[0].size[0]; rows=-(-len(I)//cols); W=Image.new('RGB',(cols*(w+6),rows*(h+6)),(60,0,60))
for i,m in enumerate(I): W.paste(m.resize((w,h),Image.LANCZOS),((i%cols)*(w+6),(i//cols)*(h+6)))
W.save(out,quality=88); print(W.size)
