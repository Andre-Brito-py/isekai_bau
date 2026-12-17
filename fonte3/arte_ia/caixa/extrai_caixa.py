# Recorta as folhas da CAIXA DE MÚSICA (selada: cx_*, liberta: cl_*), fundo cinza claro -> caixa.json
import sys, json, numpy as np
sys.path.insert(0, '..')
from PIL import Image
from scipy import ndimage
from extrai import reduz, dataurl
def carrega(nome):
    a=np.array(Image.open(nome).convert('RGB')).astype(int); bg=np.median(np.concatenate([a[:8,:8].reshape(-1,3),a[-8:,-8:].reshape(-1,3)]),0)
    M=np.abs(a-bg).max(-1)>20; M=ndimage.binary_opening(M,iterations=1); M=ndimage.binary_fill_holes(ndimage.binary_closing(M,iterations=2))
    A=np.zeros(a.shape[:2]+(4,),np.uint8); A[...,:3]=a.astype(np.uint8); A[...,3]=np.where(M,255,0); return A
def bandas(m, eixo, gap=10, minimo=40):
    p=m.any(axis=eixo); idx=np.where(p)[0]; out=[]; s=idx[0]; prev=idx[0]
    for i in idx[1:]:
        if i-prev>gap: out.append((s,prev+1)); s=i
        prev=i
    out.append((s,prev+1)); return [b for b in out if b[1]-b[0]>=minimo]
def corta(c, pedacos):
    m=c[...,3]>0; lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=2))
    if n>1:
        s=ndimage.sum(m,lab,range(1,n+1)); k=1+int(np.argmax(s)); keep=[k]+[q+1 for q in range(n) if q+1!=k and s[q]>=pedacos]
        c=c.copy(); c[...,3]=np.where(np.isin(lab,keep),c[...,3],0)
    ys,xs=np.where(c[...,3]>0); return c[ys.min():ys.max()+1, xs.min():xs.max()+1]
def folha(nome, pref, alvo, alvoRosto):
    A=carrega(nome); m=A[...,3]>0; rows=bandas(m,1,gap=12,minimo=60); out={}
    nomes=['frente','costas','lado','ataque','dano']
    for ri,(y0,y1) in enumerate(rows):
        cols=bandas(m[y0:y1],0,gap=14,minimo=30)
        cells=[corta(A[y0:y1,a:b], 900 if ri<5 else 4000) for a,b in cols]
        if ri<5:
            H=max(c.shape[0] for c in cells); esc=alvo/np.median([c.shape[0] for c in cells]); fr=[]
            for c in cells: p=np.zeros((H,c.shape[1],4),np.uint8); p[H-c.shape[0]:]=c; fr.append(reduz(p,esc))
            out[pref+nomes[ri]]=fr
        else:
            esc=alvoRosto/np.median([c.shape[0] for c in cells]); out[pref+'rosto']=[reduz(c,esc) for c in cells]
        print(pref, ri, (y0,y1), len(cols))
    return out
O={}; O.update(folha('caixa_selada.png','cx_',44,40)); O.update(folha('caixa_liberta.png','cl_',54,40))
J={k:[dataurl(i) for i in v] for k,v in O.items()}
json.dump(J,open('caixa.json','w'))
open('../../src/t3_arte_caixa.js','w').write('// gerado por arte_ia/caixa/extrai_caixa.py a partir das folhas da CAIXA DE MÚSICA feitas pelo usuário (não editar à mão)\nconst ARTE_CAIXA45 = '+json.dumps(J,separators=(',',':'))+';\nObject.assign(ARTE_IA3, ARTE_CAIXA45);\n')
pv=Image.new('RGBA',(900,260),(60,120,70,255)); x=0;y=0
for k,v in O.items():
    for i in v:
        if x+i.width>900: x=0;y+=50
        pv.paste(i,(x,y),i); x+=i.width+3
pv.resize((2700,780),Image.NEAREST).save('prev.png'); print({k:len(v) for k,v in O.items()})
