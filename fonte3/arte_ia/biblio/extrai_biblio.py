# Recorta as folhas do ESCRIBA-BIBLIOTECÁRIO (baú e forma humana; fundo preto) -> biblio.json (chaves bi_* e hb_*)
import sys, json, numpy as np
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
OUT={}; PREV=[]
def put(k, ims): OUT[k]=[dataurl(i) for i in ims]; PREV.extend(ims)
# ---------- o baú ----------
B=carrega('bau_sheet.png', True); E=54/150
row=lambda y0,y1,xs: [(y0,y1,a,b) for a,b in xs]
put('bi_frente', grupo(B,row(100,250,[(11,150),(155,288),(290,409),(409,535)]),esc=E)[0])
put('bi_frente_andar', grupo(B,row(100,250,[(547,694),(695,822),(825,972)]),esc=E)[0])
put('bi_frente_abre', grupo(B,row(100,250,[(989,1137),(1140,1259),(1258,1414),(1415,1534)]),esc=E)[0])
put('bi_lado', grupo(B,row(351,488,[(15,156),(158,289),(290,414),(418,545)]),esc=E)[0])
put('bi_lado_andar', grupo(B,row(351,488,[(546,684),(688,818),(828,980)]),esc=E)[0])
put('bi_lado_abre', grupo(B,row(351,488,[(1000,1136),(1168,1395),(1398,1528)]),esc=E)[0])
put('bi_costas', grupo(B,row(592,728,[(15,163),(163,295),(295,420),(420,545)]),esc=E)[0])
put('bi_costas_andar', grupo(B,row(592,728,[(548,682),(688,822),(830,966)]),esc=E)[0])
put('bi_costas_abre', grupo(B,row(592,728,[(990,1130),(1158,1388),(1390,1528)]),esc=E)[0])
ex=[(820,962,12+i*113,12+(i+1)*113) for i in range(6)]
put('bi_expr', grupo(B,ex,esc=E)[0])
put('bi_ataque', grupo(B,row(808,978,[(687,836),(836,975),(975,1134)]),esc=E,pedaços=600)[0])
put('bi_dano', grupo(B,row(826,980,[(1137,1310)]),esc=E)[0])
put('bi_derrota', grupo(B,row(858,982,[(1314,1533)]),esc=E)[0])
# ---------- a forma humana ----------
Hs=carrega('humano_sheet.png')
_,eH=grupo(Hs,[(62,262,38,148)],62)
put('hb_frente', grupo(Hs,[(62,262,38,148)],esc=eH)[0])
af,_=grupo(Hs,[(66,262,a,b) for a,b in [(232,350),(354,457),(462,566),(568,672)]],esc=eH); put('hb_andar_frente',af)
al,_=grupo(Hs,[(70,262,a,b) for a,b in [(714,814),(816,918),(916,1006),(1010,1110)]],esc=eH); put('hb_andar_lado',al)
ac,_=grupo(Hs,[(70,264,a,b) for a,b in [(1172,1264),(1270,1355),(1357,1443),(1443,1528)]],esc=eH); put('hb_andar_costas',ac)
at,_=grupo(Hs,[(325,506,8,132),(325,506,146,290),(325,506,290,425),(325,506,424,600)],esc=eH,pedaços=150); put('hb_ataque_raw',at)
mg,_=grupo(Hs,[(325,510,a,b) for a,b in [(734,861),(858,982),(980,1103),(1098,1220)]],esc=eH,pedaços=50); put('hb_magia',mg)
cd,_=grupo(Hs,[(380,498,1226,1356),(380,498,1356,1528)],esc=eH,base=False); put('hb_caido',cd)
R=[]
r1=[(14,176),(182,346),(349,509),(510,672),(668,817),(816,966),(965,1116),(1114,1254),(1253,1391),(1390,1528)]
r2=[(12,178),(183,358),(365,543),(548,725),(731,904),(912,1088),(1103,1293),(1297,1510)]
for y0,y1,xs in [(558,766,r1),(768,984,r2)]:
    for a,b in xs:
        c=corta(Hs,y0,y1,a,b); R.append(reduz(c,44/c.shape[1]))
put('hb_rosto_raw',R)
json.dump(OUT,open('biblio.json','w')); print({k:len(v) for k,v in OUT.items()})
pv=Image.new('RGBA',(1100,520),(60,70,90,255)); x=0;y=0;rh=0
for i in PREV:
    if x+i.width>1100: x=0;y+=rh+4;rh=0
    pv.paste(i,(x,y),i); x+=i.width+3; rh=max(rh,i.height)
pv.crop((0,0,1100,y+rh)).resize((2200,(y+rh)*2),Image.NEAREST).save('prev_biblio.png')
