# sheet.py <hero> <name>: the rows of a film on one sheet. Nine (eight sides and from above): one under the other. Eighteen (R16=1): 1 to 9 left, 10 to 18 right
import sys, os; from PIL import Image
S=os.environ['LAB']+'/sheets/'; h,k=sys.argv[1:3]; m=Image.open(f'{S}raw/{h}_{k}/{h}.jpg'); N=9 if m.height<1.5*m.width else 18; r=m.height/N; hw=1200 if N==9 else 1000; z=hw/m.width; rh=round(r*z); o=Image.new('RGB',(hw if N==9 else 2*hw+8,rh*9),'white')
for i in range(N): o.paste(m.crop((0,round(i*r),m.width,round((i+1)*r))).resize((hw,rh),Image.LANCZOS),((i//9)*(hw+8),(i%9)*rh))
o.save(f'{S}{h}/{k}.jpg',quality=88); print(f'{S}{h}/{k}.jpg',o.size)
