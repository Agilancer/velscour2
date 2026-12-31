# sheet.py <hero> <name>: the eighteen rows of a film on one sheet, 1 to 9 left, 10 to 18 right
import sys, os; from PIL import Image
S=os.environ['LAB']+'/sheets/'; h,k=sys.argv[1:3]; m=Image.open(f'{S}raw/{h}_{k}/{h}.jpg'); r=m.height/18; hw=1000; z=hw/m.width; rh=round(r*z); o=Image.new('RGB',(2*hw+8,rh*9),'white')
for i in range(18): o.paste(m.crop((0,round(i*r),m.width,round((i+1)*r))).resize((hw,rh),Image.LANCZOS),((i//9)*(hw+8),(i%9)*rh))
o.save(f'{S}{h}/{k}.jpg',quality=88); print(f'{S}{h}/{k}.jpg',o.size)
