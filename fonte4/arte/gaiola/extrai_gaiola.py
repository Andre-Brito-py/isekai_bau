# Recorta as folhas da GAIOLA (selada e liberta; feitas pelo usuário) -> src/t4_arte_gaiola.js (ga_s_* e ga_l_*)
import sys, json, numpy as np
sys.path.insert(0,'../amigos')
from PIL import Image
from extrai import reduz, dataurl
from extrai_amigos_lib import carrega, corta
OUT={}; PREV=[]
def fatias(A,y0,y1,x0,x1,n): w=(x1-x0)/n; return [corta(A[y0:y1,int(x0+i*w):int(x0+(i+1)*w)]) for i in range(n)]
def caixas(A,y0,y1,xs): return [corta(A[y0:y1,a:b]) for a,b in xs]
def fr(L,e):
    Hh=max(c.shape[0] for c in L); o=[]
    for c in L: q=np.zeros((Hh,c.shape[1],4),np.uint8); q[Hh-c.shape[0]:]=c; o.append(reduz(q,e))
    return o
def quad(c,n=32):
    r=reduz(c,n/max(c.shape[1],c.shape[0])); q=Image.new('RGBA',(n,n),(0,0,0,0)); q.paste(r,((n-r.width)//2,n-r.height)); return q
def faz(arq,pre,alvo,R,arena,rostos,busto):
    A=carrega(arq); cel=[fatias(A,y0,y1,x0,x1,4) for (y0,y1,x0,x1) in R]
    esc=alvo/np.median([c.shape[0] for c in cel[0]])
    OUT[pre+'frente']=fr(cel[0],esc); OUT[pre+'costas']=fr(cel[1],esc); OUT[pre+'lado']=fr(cel[2],esc)
    OUT[pre+'arena']=[reduz(c,esc*1.25) for c in caixas(A,*arena)]
    OUT[pre+'rosto']=[quad(c) for c in fatias(A,*rostos)]
    y0,y1,x0,x1=busto; sub=A[y0:y1,x0:x1]; ys,xs=np.where(sub[...,3]>0); c=sub[ys.min():ys.max()+1,xs.min():xs.max()+1]; OUT[pre+'busto']=[reduz(c,110/c.shape[0])]
    for k,v in OUT.items():
        if k.startswith(pre): PREV.extend(v)
faz('selada.png','ga_s_',56,[(5,222,0,870),(228,445,0,870),(452,655,0,870)],(662,865,[(30,205),(210,375),(400,570),(590,835),(840,990),(1010,1280)]),(878,988,20,1510,8),(0,712,990,1460))
faz('liberta.png','ga_l_',60,[(10,205,0,880),(212,388,0,880),(396,600,0,880)],(606,815,[(10,180),(190,495),(500,705),(712,995),(1000,1235),(1236,1530)]),(822,1012,0,1536,8),(0,605,900,1536))
J={k:[dataurl(i) for i in v] for k,v in OUT.items()}
open('/home/claude/rpg4/src/t4_arte_gaiola.js','w').write('// gerado por rpg4/arte/gaiola/extrai_gaiola.py a partir das folhas da Gaiola (selada e liberta) feitas pelo usuário (não editar à mão)\nconst ARTE_GA9 = '+json.dumps(J,separators=(',',':'))+';\nObject.assign(ARTE_IA3, ARTE_GA9);\n')
pv=Image.new('RGBA',(900,700),(60,120,70,255)); x=y=rh=0
for i in PREV:
    if x+i.width>900: x=0;y+=rh+3;rh=0
    pv.paste(i,(x,y),i); x+=i.width+3; rh=max(rh,i.height)
pv.crop((0,0,900,y+rh)).save('prev.png'); print({k:(len(v),v[0].size) for k,v in OUT.items()})
