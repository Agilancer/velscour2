# Merges long lines word by word: this code has lines of a thousand letters, and git calls two changes in one line a conflict. Run it in the middle of a merge on the files that clash: python tools/merge_words.py src/game/game.js ...  Two changes at one spot are both kept and named; what truly clashes is left between @@OPEN@@, @@MAIN@@ and @@END@@ (look for them afterwards, then syntax.mjs).
import sys,re,subprocess,os,tempfile
def tok(s): return re.findall(r'\w+|[^\S\n]+|\n|[^\w\s]',s)
D=tempfile.mkdtemp()
def enc(s): return '\n'.join('\\n' if t=='\n' else t for t in tok(s))+'\n'
def dec(s): return ''.join('\n' if t=='\\n' else t for t in s.split('\n')[:-1])
for f in sys.argv[1:]:
    subprocess.run(['git','checkout','-q','--conflict=diff3','--',f],check=True)
    raw=open(f,encoding='utf8',newline='').read();cr='\r\n' in raw;t=raw.replace('\r\n','\n')
    def go(m):
        P=[]
        for n,s in zip('obt',m.groups()):
            p=os.path.join(D,n);open(p,'w',encoding='utf8',newline='').write(enc(s));P.append(p)
        r=subprocess.run(['git','merge-file','-p','--diff3']+P,capture_output=True).stdout.decode()
        def c(k):
            o,b,h=k.groups();O,B,H=dec(o),dec(b),dec(h)
            if B=='lord': return h
            res=o+h if not B else None
            print(f'{f}: base[{B[:120]!r}] ours[{O[:160]!r}] main[{H[:160]!r}] -> {"both" if res is not None else "OPEN"}')
            return res if res is not None else '@@OPEN@@\n'+o+'@@MAIN@@\n'+h+'@@END@@\n'
        r=re.sub(r'<<<<<<< [^\n]*\n(.*?)\|\|\|\|\|\|\| [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',c,r,flags=re.S)
        return dec(r)
    t=re.sub(r'<<<<<<<[^\n]*\n(.*?)\|\|\|\|\|\|\|[^\n]*\n(.*?)=======\n(.*?)>>>>>>>[^\n]*\n',go,t,flags=re.S)
    open(f,'w',encoding='utf8',newline='').write(t.replace('\n','\r\n') if cr else t)
