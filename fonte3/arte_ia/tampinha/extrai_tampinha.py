# Recorta a folha da TAMPINHA (fundo preto) -> tampinha.json (chaves tp_*)
import sys, json, numpy as np
# Recorta as folhas do ESCRIBA-BIBLIOTECÁRIO (baú e forma humana; fundo preto) -> biblio.json (chaves bi_* e hb_*)
sys.path.insert(0, '..')
from PIL import Image
from scipy import ndimage
from extrai import reduz, dataurl
def mascara(a, lim=24):
    mx=a[...,:3].astype(int).max(-1); escuro=mx<lim
    lab,n=ndimage.label(escuro); borda=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    m=~np.isin(lab,list(borda)); return ndimage.binary_opening(m,iterations=1)
def carrega(nome, fecha=False):
    a=np.array(Image.open(nome).convert('RGB')); M=mascara(a)
    if fecha: M=ndimage.binary_fill_holes(ndimage.binary_closing(M,iterations=3))
    A=np.zeros(a.shape[:2]+(4,),np.uint8); A[...,:3]=a; A[...,3]=np.where(M,255,0); return A
def corta(A, y0,y1,x0,x1, maior=True, pedaços=200):
    c=A[y0:y1,x0:x1].copy(); m=c[...,3]>0
    lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=3))
    if n>1 and maior:
        s=ndimage.sum(m,lab,range(1,n+1)); k=1+int(np.argmax(s)); keep=[k]
        for q in range(n):
            if q+1!=k and s[q]>=pedaços: keep.append(q+1)
        c[...,3]=np.where(np.isin(lab,keep),c[...,3],0)
    ys,xs=np.where(c[...,3]>0); return c[ys.min():ys.max()+1, xs.min():xs.max()+1]
def grupo(A, boxes, alvo=None, esc=None, base=True, pedaços=200):
    cs=[corta(A,*b,pedaços=pedaços) for b in boxes]
    if esc is None: esc=alvo/np.median([c.shape[0] for c in cs])
    if base:  # alinha pelo pé: mesma altura de quadro, colado embaixo
        H=max(c.shape[0] for c in cs); out=[]
        for c in cs: p=np.zeros((H,c.shape[1],4),np.uint8); p[H-c.shape[0]:]=c; out.append(p)
        cs=out
    return [reduz(c,esc) for c in cs], esc
A=carrega('sheet.png', True); E=28/120
B=lambda y0,y1,xs: [(y0,y1,a,b) for a,b in xs]
OUT={}; PREV=[]
def put(k, ims): OUT[k]=[dataurl(i) for i in ims]; PREV.extend(ims)
put('tp_frente', grupo(A,B(100,240,[(30,168)]),esc=E)[0])
put('tp_frente_andar', grupo(A,B(100,240,[(255,392),(424,558),(586,722),(760,890)]),esc=E,base=False)[0])
put('tp_frente_abre', grupo(A,B(100,240,[(1006,1138),(1176,1312),(1356,1487)]),esc=E)[0])
put('tp_lado', grupo(A,B(335,470,[(36,150)]),esc=E)[0])
put('tp_lado_andar', grupo(A,B(335,470,[(235,358),(413,545),(587,724),(770,887)]),esc=E,base=False)[0])
put('tp_lado_abre', grupo(A,B(335,470,[(1009,1127),(1185,1303),(1356,1476)]),esc=E)[0])
put('tp_costas', grupo(A,B(557,680,[(38,160)]),esc=E)[0])
put('tp_costas_andar', grupo(A,B(557,680,[(242,367),(427,553),(592,713),(766,886)]),esc=E,base=False)[0])
put('tp_costas_abre', grupo(A,B(557,680,[(1007,1131),(1186,1306),(1359,1479)]),esc=E)[0])
put('tp_expr', grupo(A,B(800,932,[(5,130),(129,252),(252,373),(378,504),(502,624),(632,755)]),esc=E,pedaços=2000)[0])
put('tp_ataque', grupo(A,B(828,957,[(768,886),(887,1012),(1015,1134)]),esc=E,pedaços=2000)[0])
put('tp_dano', grupo(A,B(828,950,[(1151,1272)]),esc=E,pedaços=2000)[0])
put('tp_dorme', grupo(A,B(840,950,[(1306,1421),(1421,1527)]),esc=E,pedaços=2000)[0])
json.dump(OUT,open('tampinha.json','w')); print({k:len(v) for k,v in OUT.items()})
from PIL import Image
pv=Image.new('RGBA',(700,80),(60,70,90,255)); x=0;y=0
for i in PREV:
    if x+i.width>700: x=0;y+=36
    pv.paste(i,(x,y),i); x+=i.width+3
pv.resize((2100,240),Image.NEAREST).save('prev.png')
