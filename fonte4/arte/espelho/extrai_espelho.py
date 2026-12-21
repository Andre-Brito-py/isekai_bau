# Recorta as folhas do ESPELHO (selado e liberto; feitas pelo usuário; fundo cinza) -> src/t4_arte_espelho.js (chaves es_s_* e es_l_*)
import sys, json, numpy as np
sys.path.insert(0,'../amigos')
from PIL import Image
from extrai import reduz, dataurl
from extrai_amigos_lib import carrega, bandas, corta
OUT={}; PREV=[]
def celulas(A,y0,y1,x0,x1,gap=12,minimo=25):
    sub=A[y0:y1,x0:x1]; cols=bandas(sub[...,3]>0,0,gap=gap,minimo=minimo); return [corta(sub[:,a:b]) for a,b in cols]
def fr(L,e):
    Hh=max(c.shape[0] for c in L); o=[]
    for c in L: q=np.zeros((Hh,c.shape[1],4),np.uint8); q[Hh-c.shape[0]:]=c; o.append(reduz(q,e))
    return o
def faz(arq,pre,alvo,R,busto,rostos,exp):
    A=carrega(arq); cel=[celulas(A,y0,y1,0,770) for (y0,y1) in R]
    if len(cel[3])<4:
        y0,y1=R[3]; cel[3]=[corta(A[y0:y1,int(i*200):int((i+1)*200)]) for i in range(4)]
    esc=alvo/np.median([c.shape[0] for c in cel[0]])
    OUT[pre+'frente']=fr(cel[0],esc); OUT[pre+'costas']=fr(cel[1],esc); OUT[pre+'lado']=fr(cel[2],esc)
    OUT[pre+'arena']=[reduz(c,esc*1.3) for c in cel[3]]
    E=[]
    for (y0,y1,x0,x1) in exp: E+=celulas(A,y0,y1,x0,x1)
    OUT[pre+'exp']=fr(E,esc)
    F=[]
    for (y0,y1,x0,x1) in rostos: F+=celulas(A,y0,y1,x0,x1,gap=6)
    def quad(c):
        r=reduz(c,32/max(c.shape[1],c.shape[0])); q=Image.new('RGBA',(32,32),(0,0,0,0)); q.paste(r,((32-r.width)//2,32-r.height)); return q
    OUT[pre+'rosto']=[quad(c) for c in F]
    y0,y1,x0,x1=busto; sub=A[y0:y1,x0:x1]; ys,xs=np.where(sub[...,3]>0); c=sub[ys.min():ys.max()+1,xs.min():xs.max()+1]; OUT[pre+'busto']=[reduz(c,110/c.shape[0])]
    print(arq,[len(r) for r in cel],len(E),len(F))
    for k,v in OUT.items():
        if k.startswith(pre): PREV.extend(v)
faz('selado.png','es_s_',44,[(13,196),(216,400),(415,600),(619,777)],(0,760,790,1312),[(988,1160,0,1312)],[(792,958,0,1312)])
faz('liberto.png','es_l_',46,[(15,212),(225,420),(434,635),(648,843)],(0,615,760,1312),[(629,770,820,1312),(781,927,820,1312)],[(852,971,0,820),(993,1164,0,1312)])
J={k:[dataurl(i) for i in v] for k,v in OUT.items()}
open('/home/claude/rpg4/src/t4_arte_espelho.js','w').write('// gerado por rpg4/arte/espelho/extrai_espelho.py a partir das folhas do Espelho (selado e liberto) feitas pelo usuário (não editar à mão)\nconst ARTE_ES4 = '+json.dumps(J,separators=(',',':'))+';\nObject.assign(ARTE_IA3, ARTE_ES4);\n')
pv=Image.new('RGBA',(900,700),(60,120,70,255)); x=0;y=0;rh=0
for i in PREV:
    if x+i.width>900: x=0;y+=rh+3;rh=0
    pv.paste(i,(x,y),i); x+=i.width+3; rh=max(rh,i.height)
pv.crop((0,0,900,y+rh)).resize((1800,(y+rh)*2),Image.NEAREST).save('prev.png')
