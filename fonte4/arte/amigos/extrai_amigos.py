# Recorta as folhas dos CINCO AMIGOS (feitas pelo usuário; fundo cinza claro) -> src/t4_arte_amigos.js (chaves am_<nome>_*)
import sys, json, numpy as np
from PIL import Image
from scipy import ndimage
from extrai import reduz, dataurl
def carrega(nome):
    a=np.array(Image.open(nome).convert('RGB')).astype(int); bg=np.median(np.concatenate([a[:8,:8].reshape(-1,3),a[-8:,-8:].reshape(-1,3),a[:8,-8:].reshape(-1,3)]),0)
    M=np.abs(a-bg).max(-1)>22; M=ndimage.binary_opening(M,iterations=1); M=ndimage.binary_fill_holes(ndimage.binary_closing(M,iterations=2))
    A=np.zeros(a.shape[:2]+(4,),np.uint8); A[...,:3]=a.astype(np.uint8); A[...,3]=np.where(M,255,0); return A
def bandas(m, eixo, gap=10, minimo=40):
    p=m.any(axis=eixo); idx=np.where(p)[0]; out=[]; s=idx[0]; prev=idx[0]
    for i in idx[1:]:
        if i-prev>gap: out.append((s,prev+1)); s=i
        prev=i
    out.append((s,prev+1)); return [b for b in out if b[1]-b[0]>=minimo]
def corta(c):
    m=c[...,3]>0; lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=3))
    if n>1:
        s=ndimage.sum(m,lab,range(1,n+1)); k=1+int(np.argmax(s)); c=c.copy(); c[...,3]=np.where(lab==k,c[...,3],0)
    ys,xs=np.where(c[...,3]>0); return c[ys.min():ys.max()+1, xs.min():xs.max()+1]
def espelha(im): return im.transpose(Image.FLIP_LEFT_RIGHT)
CFG={ # nome: (alvo do corpo, lado olha para a esquerda?, linha dos rostos?)
 'caio':(36,False,True),'duda':(30,False,True),'nando':(38,False,True),'rafa':(35,True,True),'beto':(35,True,False)}
OUT={}; PREV=[]
for nome,(alvo,ladoEsq,temRostos) in CFG.items():
    A=carrega(nome+'.png'); m=A[...,3]>0
    big=m.copy(); big[:, :790]=False; big[700:]=False
    mL=m.copy(); mL[:700, 790:]=False
    p=mL[:, :780].sum(1); on=p>60; rows=[]; y=0
    while y<len(on):
        if on[y]:
            y0=y
            while y<len(on) and on[y]: y+=1
            if y-y0>=60: rows.append((y0,y))
        y+=1
    cel=[]
    for (y0,y1) in rows:
        cols=bandas(mL[y0:y1],0,gap=14,minimo=30)
        cel.append([corta(A[y0:y1,a:b]) for a,b in cols])
    corpo=cel[:3]; esc=alvo/np.median([c.shape[0] for c in corpo[0]])
    def fr(L):
        H=max(c.shape[0] for c in L); o=[]
        for c in L: p=np.zeros((H,c.shape[1],4),np.uint8); p[H-c.shape[0]:]=c; o.append(reduz(p,esc))
        return o
    OUT['am_'+nome+'_frente']=fr(corpo[0]); OUT['am_'+nome+'_costas']=fr(corpo[1])
    lado=fr(corpo[2]); OUT['am_'+nome+'_lado']=[espelha(i) for i in lado] if ladoEsq else lado
    # arena (um pouco maior)
    esc2=esc*1.3; OUT['am_'+nome+'_arena']=[reduz(np.pad(c,((0,0),(0,0),(0,0))),esc2) for c in corpo[2][:2]]
    if ladoEsq: OUT['am_'+nome+'_arena']=[espelha(i) for i in OUT['am_'+nome+'_arena']]
    # rostos: a última linha (bustos); sem ela, recorte do retrato grande
    if temRostos:
        R=cel[-1]
        if len(R)<=2:
            y0,y1=rows[-1]; c0=A[y0:y1]; n=11; w=c0.shape[1]/n; R=[]
            for i in range(n):
                q=c0[:, int(i*w):int((i+1)*w)]; ys,xs=np.where(q[...,3]>0); R.append(q[ys.min():ys.max()+1, xs.min():xs.max()+1])
        OUT['am_'+nome+'_rosto']=[reduz(c[:int(c.shape[0]*0.9)],32/c.shape[1]) for c in R]
    else:
        ys,xs=np.where(big); c=A[ys.min():ys.max()+1, xs.min():xs.max()+1]; h=c.shape[0]; w=c.shape[1]
        cc=c[int(h*0.02):int(h*0.62), int(w*0.08):int(w*0.85)]; OUT['am_'+nome+'_rosto']=[reduz(cc,32/cc.shape[1])]
    print(nome, [len(r) for r in cel], {k.split('_',2)[2]:len(v) for k,v in OUT.items() if k.startswith('am_'+nome)})
    for k,v in OUT.items():
        if k.startswith('am_'+nome): PREV.extend(v)
J={k:[dataurl(i) for i in v] for k,v in OUT.items()}
open('/home/claude/rpg4/src/t4_arte_amigos.js','w').write('// gerado por rpg4/arte/amigos/extrai_amigos.py a partir das folhas dos cinco amigos feitas pelo usuário (não editar à mão)\nconst ARTE_AM4 = '+json.dumps(J,separators=(',',':'))+';\nObject.assign(ARTE_IA3, ARTE_AM4);\n')
pv=Image.new('RGBA',(900,400),(60,120,70,255)); x=0;y=0;rh=0
for i in PREV:
    if x+i.width>900: x=0;y+=rh+3;rh=0
    pv.paste(i,(x,y),i); x+=i.width+3; rh=max(rh,i.height)
pv.crop((0,0,900,y+rh)).resize((1800,(y+rh)*2),Image.NEAREST).save('prev.png')
