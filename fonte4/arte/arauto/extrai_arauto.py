# Recorta a folha do NANDO ARAUTO (feita pelo usuário; fundo cinza) -> src/t4_arte_arauto.js (chaves am_nandoX_*)
import sys, json, numpy as np
sys.path.insert(0,'../amigos')
from PIL import Image
from extrai import reduz, dataurl
from extrai_amigos_lib import carrega, bandas, corta
A=carrega('arauto.png'); OUT={}
def cel(y0,y1,x0,x1,gap=12,mn=25):
    sub=A[y0:y1,x0:x1]; return [corta(sub[:,a:b]) for a,b in bandas(sub[...,3]>0,0,gap=gap,minimo=mn)]
def fr(L,e):
    Hh=max(c.shape[0] for c in L); o=[]
    for c in L: q=np.zeros((Hh,c.shape[1],4),np.uint8); q[Hh-c.shape[0]:]=c; o.append(reduz(q,e))
    return o
F=cel(7,207,0,740); B=cel(226,408,0,740); L=[corta(A[429:600,int(i*185):int((i+1)*185)]) for i in range(4)]
esc=38/np.median([c.shape[0] for c in F])
Ar=[corta(A[618:800,int(i*212):int((i+1)*212)]) for i in range(4)]+cel(654,801,940,1312)
E=[corta(A[806:982,int(i*218.6):int((i+1)*218.6)]) for i in range(6)]; R=[corta(A[1006:1165,int(15+i*142.2):int(15+(i+1)*142.2)]) for i in range(9)]
OUT['am_nandoX_frente']=fr(F,esc); OUT['am_nandoX_costas']=fr(B,esc); OUT['am_nandoX_lado']=fr(L,esc)
OUT['am_nandoX_arena']=[reduz(c,esc*1.3) for c in Ar]; OUT['am_nandoX_exp']=fr(E,esc)
def quad(c):
    r=reduz(c,32/max(c.shape[1],c.shape[0])); q=Image.new('RGBA',(32,32),(0,0,0,0)); q.paste(r,((32-r.width)//2,32-r.height)); return q
OUT['am_nandoX_rosto']=[quad(c) for c in R]
sub=A[0:640,760:]; ys,xs=np.where(sub[...,3]>0); c=sub[ys.min():ys.max()+1,xs.min():xs.max()+1]; OUT['am_nandoX_busto']=[reduz(c,110/c.shape[0])]
print({k:len(v) for k,v in OUT.items()})
J={k:[dataurl(i) for i in v] for k,v in OUT.items()}
open('/home/claude/rpg4/src/t4_arte_arauto.js','w').write('// gerado por rpg4/arte/arauto/extrai_arauto.py a partir da folha do Nando Arauto feita pelo usuário (não editar à mão)\nconst ARTE_NX4 = '+json.dumps(J,separators=(',',':'))+';\nObject.assign(ARTE_IA3, ARTE_NX4);\n')
P=[i for v in OUT.values() for i in v]; pv=Image.new('RGBA',(900,500),(60,120,70,255)); x=y=rh=0
for i in P:
    if x+i.width>900: x=0;y+=rh+3;rh=0
    pv.paste(i,(x,y),i); x+=i.width+3; rh=max(rh,i.height)
pv.crop((0,0,900,y+rh)).resize((1800,(y+rh)*2),Image.NEAREST).save('prev.png')
