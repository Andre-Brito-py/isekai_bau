# Recorta as folhas da URNA (selada e liberta; feitas pelo usuário; fundo cinza) -> src/t4_arte_urna.js (chaves un_s_* e un_l_*)
import sys, json, numpy as np
sys.path.insert(0,'../amigos')
from PIL import Image
from scipy import ndimage
from extrai import reduz, dataurl
from extrai_amigos_lib import carrega, bandas, corta
OUT={}; PREV=[]
def faz(arq, pre, alvo):
    A=carrega(arq); m=A[...,3]>0; H,Wd=m.shape
    m2=m.copy(); m2[:640, 760:]=False          # tira o busto grande do canto
    p=m2.sum(1); on=p>40; rows=[]; y=0
    while y<H:
        if on[y]:
            y0=y
            while y<H and on[y]: y+=1
            if y-y0>=60: rows.append((y0,y))
        y+=1
    cel=[]
    for (y0,y1) in rows:
        cols=bandas(m2[y0:y1],0,gap=14,minimo=30); cel.append([corta(A[y0:y1,a:b]) for a,b in cols])
    esc=alvo/np.median([c.shape[0] for c in cel[0]])
    def fr(L,e=esc):
        Hh=max(c.shape[0] for c in L); o=[]
        for c in L: q=np.zeros((Hh,c.shape[1],4),np.uint8); q[Hh-c.shape[0]:]=c; o.append(reduz(q,e))
        return o
    OUT[pre+'frente']=fr(cel[0]); OUT[pre+'costas']=fr(cel[1]); OUT[pre+'lado']=fr(cel[2])
    OUT[pre+'arena']=[reduz(c,esc*1.3) for c in cel[3]]          # lançar, ataque, cura, ferida, caída
    OUT[pre+'exp']=fr(cel[4])
    R=cel[5]
    if len(R)<=2:
        y0,y1=rows[5]; c0=A[y0:y1]; xs_=np.where(c0[...,3].any(0))[0]; x0,x1=xs_.min(),xs_.max()+1; w=(x1-x0)/11; R=[]
        for i in range(11):
            q=c0[:, int(x0+i*w):int(x0+(i+1)*w)]; ys,xs=np.where(q[...,3]>0); R.append(q[ys.min():ys.max()+1, xs.min():xs.max()+1])
    OUT[pre+'rosto']=[reduz(c[:int(c.shape[0]*0.92)],32/c.shape[1]) for c in R]
    ys,xs=np.where(m[:640,760:]); c=A[ys.min():ys.max()+1, 760+xs.min():760+xs.max()+1]; OUT[pre+'busto']=[reduz(c,110/c.shape[0])]
    print(arq,[len(r) for r in cel])
    for k,v in OUT.items():
        if k.startswith(pre): PREV.extend(v)
faz('selada.png','un_s_',40); faz('liberta.png','un_l_',38)
J={k:[dataurl(i) for i in v] for k,v in OUT.items()}
open('/home/claude/rpg4/src/t4_arte_urna.js','w').write('// gerado por rpg4/arte/urna/extrai_urna.py a partir das folhas da Urna (selada e liberta) feitas pelo usuário (não editar à mão)\nconst ARTE_UN4 = '+json.dumps(J,separators=(',',':'))+';\nObject.assign(ARTE_IA3, ARTE_UN4);\n')
pv=Image.new('RGBA',(900,600),(60,120,70,255)); x=0;y=0;rh=0
for i in PREV:
    if x+i.width>900: x=0;y+=rh+3;rh=0
    pv.paste(i,(x,y),i); x+=i.width+3; rh=max(rh,i.height)
pv.crop((0,0,900,y+rh)).resize((1800,(y+rh)*2),Image.NEAREST).save('prev.png')
