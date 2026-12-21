# Recorta a folha da GAIA ADULTA (feita pelo usuário; fundo cinza) -> src/t4_arte_gaia.js (chaves am_gaiaA_*)
import sys, json, numpy as np
sys.path.insert(0,'../amigos')
from PIL import Image
from extrai import reduz, dataurl
from extrai_amigos_lib import carrega, bandas, corta
A=carrega('gaia.png'); OUT={}
_r,_g,_b=[A[...,i].astype(int) for i in range(3)]
_bg=(abs(_r-_g)<12)&(abs(_g-_b)<12)&(_r>178)&(_r<232); A[_bg,3]=0   # buracos cinza entre asa e corpo
box=lambda y0,y1,x0,x1: corta(A[y0:y1,x0:x1])
def cel(y0,y1,x0,x1):
    sub=A[y0:y1,x0:x1]; return [corta(sub[:,a:b]) for a,b in bandas(sub[...,3]>0,0,gap=10,minimo=25)]
def fr(L,e):
    Hh=max(c.shape[0] for c in L); o=[]
    for c in L: q=np.zeros((Hh,c.shape[1],4),np.uint8); q[Hh-c.shape[0]:]=c; o.append(reduz(q,e))
    return o
F=cel(19,203,0,800); esc=96/np.median([c.shape[0] for c in F])
OUT['am_gaiaA_frente']=fr(F,esc)
OUT['am_gaiaA_costas']=fr([box(228,396,55,222)],esc)
OUT['am_gaiaA_lado2']=fr(cel(228,396,228,822),esc)
OUT['am_gaiaA_lado']=fr([box(418,575,8,264),box(418,575,264,518),box(418,575,518,832)],esc)
OUT['am_gaiaA_voo']=fr([box(595,765,3,350),box(595,765,352,848)],esc)
OUT['am_gaiaA_arena']=[reduz(c,esc) for c in [box(768,946,3,378),box(768,946,378,662),box(768,946,662,918),box(740,946,918,1312)]]
def quad(c,n=40):
    r=reduz(c,n/max(c.shape[1],c.shape[0])); q=Image.new('RGBA',(n,n),(0,0,0,0)); q.paste(r,((n-r.width)//2,n-r.height)); return q
OUT['am_gaiaA_rosto']=[quad(box(958,1185,int(15+i*183.6),int(15+(i+1)*183.6))) for i in range(7)]
sub=A[0:700,828:]; ys,xs=np.where(sub[...,3]>0); c=sub[ys.min():ys.max()+1,xs.min():xs.max()+1]; OUT['am_gaiaA_busto']=[reduz(c,120/c.shape[0])]
print({k:(len(v),v[0].size) for k,v in OUT.items()})
J={k:[dataurl(i) for i in v] for k,v in OUT.items()}
open('/home/claude/rpg4/src/t4_arte_gaia.js','w').write('// gerado por rpg4/arte/gaia/extrai_gaia.py a partir da folha da Gaia adulta feita pelo usuário (não editar à mão)\nconst ARTE_GA4 = '+json.dumps(J,separators=(',',':'))+';\nObject.assign(ARTE_IA3, ARTE_GA4);\n')
P=[i for v in OUT.values() for i in v]; pv=Image.new('RGBA',(1000,600),(60,120,70,255)); x=y=rh=0
for i in P:
    if x+i.width>1000: x=0;y+=rh+3;rh=0
    pv.paste(i,(x,y),i); x+=i.width+3; rh=max(rh,i.height)
pv.crop((0,0,1000,y+rh)).save('prev.png')
