# Recorta as folhas do TINTEIRO (selado e liberto; feitas pelo usuário) -> src/t4_arte_tinteiro.js (ti_s_* e ti_l_*)
import sys, json, numpy as np
sys.path.insert(0,'../amigos')
from PIL import Image
from extrai import reduz, dataurl
from extrai_amigos_lib import carrega, bandas, corta
OUT={}; PREV=[]
def fatias(A,y0,y1,x0,x1,n): w=(x1-x0)/n; return [corta(A[y0:y1,int(x0+i*w):int(x0+(i+1)*w)]) for i in range(n)]
def fr(L,e):
    Hh=max(c.shape[0] for c in L); o=[]
    for c in L: q=np.zeros((Hh,c.shape[1],4),np.uint8); q[Hh-c.shape[0]:]=c; o.append(reduz(q,e))
    return o
def quad(c,n=32):
    r=reduz(c,n/max(c.shape[1],c.shape[0])); q=Image.new('RGBA',(n,n),(0,0,0,0)); q.paste(r,((n-r.width)//2,n-r.height)); return q
def faz(arq,pre,alvo,R,arena,exp,rostos,busto):
    A=carrega(arq); cel=[fatias(A,y0,y1,x0,x1,4) for (y0,y1,x0,x1) in R]
    esc=alvo/np.median([c.shape[0] for c in cel[0]])
    OUT[pre+'frente']=fr(cel[0],esc); OUT[pre+'costas']=fr(cel[1],esc); OUT[pre+'lado']=fr(cel[2],esc)
    OUT[pre+'arena']=[reduz(c,esc*1.3) for c in fatias(A,*arena)]
    OUT[pre+'exp']=fr(fatias(A,*exp),esc)
    OUT[pre+'rosto']=[quad(c) for c in fatias(A,*rostos)]
    y0,y1,x0,x1=busto; sub=A[y0:y1,x0:x1]; ys,xs=np.where(sub[...,3]>0); c=sub[ys.min():ys.max()+1,xs.min():xs.max()+1]; OUT[pre+'busto']=[reduz(c,110/c.shape[0])]
    for k,v in OUT.items():
        if k.startswith(pre): PREV.extend(v)
# selado: linhas 1-2 = andar (frente/costas parecidos), linha 3 = luta, linha 4 = expressões, linha 5 = 10 rostos
faz('selado.png','ti_s_',42,[(13,247,0,800),(269,490,0,800),(269,490,0,800)],(522,749,0,820,4),(765,944,0,800,4),(967,1156,15,1300,10),(0,900,830,1312))
# liberto: 3 linhas de andar, linha 4 = 6 poses de luta, linha 5 = 8 rostos
faz('liberto.png','ti_l_',46,[(8,219,0,740),(239,428,0,740),(442,654,0,740)],(674,922,0,1312,6),(8,219,0,740,4),(944,1163,15,1300,8),(0,690,770,1312))
J={k:[dataurl(i) for i in v] for k,v in OUT.items()}
open('/home/claude/rpg4/src/t4_arte_tinteiro.js','w').write('// gerado por rpg4/arte/tinteiro/extrai_tinteiro.py a partir das folhas do Tinteiro (selado e liberto) feitas pelo usuário (não editar à mão)\nconst ARTE_TI4 = '+json.dumps(J,separators=(',',':'))+';\nObject.assign(ARTE_IA3, ARTE_TI4);\n')
pv=Image.new('RGBA',(900,700),(60,120,70,255)); x=y=rh=0
for i in PREV:
    if x+i.width>900: x=0;y+=rh+3;rh=0
    pv.paste(i,(x,y),i); x+=i.width+3; rh=max(rh,i.height)
pv.crop((0,0,900,y+rh)).resize((1800,(y+rh)*2),Image.NEAREST).save('prev.png'); print({k:len(v) for k,v in OUT.items()})
