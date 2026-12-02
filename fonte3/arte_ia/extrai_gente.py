import numpy as np, json
from PIL import Image
from extrai import *
def grupo(nome, idx, alvo=None, esc=None):
    a=rgba_masked(nome); B=json.load(open('box_'+nome+'.json'))
    cs=[corta(a,B[i]) for i in idx]
    if esc is None: esc=alvo/np.median([c.shape[0] for c in cs])
    return [reduz(c,esc) for c in cs], esc
OUT={}; PREV=[]
def put(k, ims): OUT[k]=[dataurl(i) for i in ims]; PREV.extend(ims)
# ---- forma humana ----
N='humano_sheet.png'
for k,idx in [('frente',[0]),('lado',[1]),('lado2',[2]),('costas',[3])]: put('h_'+k, grupo(N,idx,62)[0])
anda,e=grupo(N,list(range(7,14)),60); put('h_andar_lado',anda)
put('h_frente_p',grupo(N,[14,15,16],60)[0])
a2,e2=grupo(N,list(range(18,24)),60); put('h_andar2',a2)
put('h_ataque',grupo(N,[24,25,26,28,29,30,31,33,35,37,39],esc=e2)[0])
put('h_caido',grupo(N,[40],esc=e2)[0])
put('h_andar_costas',grupo('humano_andar.png',list(range(24,32)),60)[0])
put('h_andar_frente',grupo('humano_andar.png',[20,21,22,23],60)[0])
# retratos 6x3
a=rgba_masked('humano_rostos.png'); R=[]
for j,(y0,y1) in enumerate([(0,336),(340,666),(668,1002)]):
    for i in range(6):
        c=a[y0:y1,i*256:(i+1)*256].copy()
        # tira os balõezinhos (!, ?, raiva) da borda direita: só o maior componente
        from scipy import ndimage
        m=c[...,3]>0; lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=2))
        if n>1: s=ndimage.sum(m,lab,range(1,n+1)); c[...,3]=np.where(lab==1+int(np.argmax(s)),c[...,3],0)
        ys,xs=np.where(c[...,3]>0); c=c[ys.min():ys.max()+1, xs.min():xs.max()+1]
        R.append(reduz(c,44/c.shape[1]))
put('h_rosto',R)
# ---- Lume ----
L='lume_sheet.png'
for k,idx in [('frente',[3]),('lado',[4]),('costas',[5]),('lado2',[6])]: put('l_'+k, grupo(L,idx,60)[0])
la,el=grupo(L,list(range(11,19)),58); put('l_andar_lado',la)
put('l_magia',grupo(L,list(range(19,28)),esc=el)[0])
put('l_reacao',grupo(L,list(range(28,34)),esc=el)[0])
put('l_sentada',grupo(L,[34,35,36],esc=el)[0])
lr=[]; aL=rgba_masked(L); BL=json.load(open('box_'+L+'.json'))
for i in [0,1,2,7,8,9]: c=corta(aL,BL[i]); lr.append(reduz(c,44/c.shape[1]))
put('l_rosto',lr)
json.dump(OUT,open('gente.json','w'))
print({k:(len(v)) for k,v in OUT.items()})
pv=Image.new('RGBA',(1500,520),(60,70,90,255));x=0;y=0;rh=0
for i in PREV:
    if x+i.width>1500: x=0;y+=rh+4;rh=0
    pv.paste(i,(x,y),i); x+=i.width+3; rh=max(rh,i.height)
pv.crop((0,0,1500,y+rh)).resize((3000,(y+rh)*2),Image.NEAREST).save('prev_gente.png')
