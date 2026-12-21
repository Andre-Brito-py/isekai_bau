# Recorta as folhas da FORMA FINAL do baú (O Vão Desperto: Âmbar, Ninho, Bastião; feitas pelo usuário)
# -> src/t4_arte_final.js  (prefixos fa_ âmbar, fn_ ninho, fb_ bastião; mesmas chaves das formas da T3: frente, lado, costas,
#    *_andar, *_abre, expr, ataque, dano, derrota, busto). ESC: altura do parado ~56 px (as formas da T3 têm ~52).
import sys, json, numpy as np
sys.path.insert(0,'../amigos')
from PIL import Image
from extrai import reduz, dataurl
from extrai_amigos_lib import carrega, bandas, corta
OUT={}; PREV=[]
def cel(A,y0,y1,x0,x1,n):
    sub=A[y0:y1,x0:x1]; L=[corta(sub[:,a:b]) for a,b in bandas(sub[...,3]>0,0,gap=8,minimo=40)]
    if len(L)!=n: w=(x1-x0)/n; L=[corta(A[y0:y1,int(x0+i*w):int(x0+(i+1)*w)]) for i in range(n)]
    return L
def fr(L,e):
    Hh=max(c.shape[0] for c in L); o=[]
    for c in L: q=np.zeros((Hh,c.shape[1],4),np.uint8); q[Hh-c.shape[0]:]=c; o.append(reduz(q,e))
    return o
def faz(arq,pre,R,nexp,xexp,nat,lado,costas,busto):
    A=carrega(arq); r=R
    par=cel(A,r[0][0],r[0][1],0,775,6); esc=56/np.median([c.shape[0] for c in par[:3]])
    frente=par[:3]; L=[par[i] for i in lado]; C=[par[i] for i in costas]
    andar=cel(A,r[1][0],r[1][1],0,775,6); abre=cel(A,r[2][0],r[2][1],0,775,6); ex=cel(A,r[3][0],r[3][1],0,xexp,nexp)
    at=cel(A,r[4][0],r[4][1],0,1300,nat); dn=cel(A,r[5][0],r[5][1],0,400,2); dr=cel(A,r[5][0],r[5][1],410,1170,3)
    O={'frente':fr(frente,esc),'lado':fr(L,esc),'costas':fr(C,esc),'frente_andar':fr(andar,esc),'lado_andar':fr(L+L,esc),'costas_andar':fr(C+C,esc),
       'frente_abre':fr(abre,esc),'lado_abre':fr(L+[abre[2]],esc),'costas_abre':fr(C,esc),'expr':fr(ex,esc),'ataque':[reduz(c,esc) for c in at],'dano':fr(dn,esc),'derrota':[reduz(c,esc) for c in dr]}
    y0,y1,x0,x1=busto; sub=A[y0:y1,x0:x1]; ys,xs=np.where(sub[...,3]>0); c=sub[ys.min():ys.max()+1,xs.min():xs.max()+1]; O['busto']=[reduz(c,110/c.shape[0])]
    for k,v in O.items(): OUT[pre+k]=v; PREV.extend(v)
faz('ambar.png','fa_',[(60,173),(246,362),(437,558),(638,749),(771,958),(1016,1161)],6,780,5,[3],[4,5],(0,700,780,1312))
faz('ninho.png','fn_',[(47,176),(238,365),(426,562),(629,756),(782,962),(1021,1160)],7,900,6,[3],[4,5],(0,620,780,1312))
faz('bastiao.png','fb_',[(48,180),(230,362),(413,555),(614,740),(781,947),(991,1153)],7,920,6,[3],[5],(0,620,780,1312))
J={k:[dataurl(i) for i in v] for k,v in OUT.items()}
open('/home/claude/rpg4/src/t4_arte_final.js','w').write('// gerado por rpg4/arte/final/extrai_final.py a partir das folhas da forma final do baú (O Vão Desperto) feitas pelo usuário (não editar à mão)\nconst ARTE_FF4 = '+json.dumps(J,separators=(',',':'))+';\nObject.assign(ARTE_IA3, ARTE_FF4);\n')
pv=Image.new('RGBA',(1000,900),(60,120,70,255)); x=y=rh=0
for i in PREV:
    if x+i.width>1000: x=0;y+=rh+3;rh=0
    pv.paste(i,(x,y),i); x+=i.width+3; rh=max(rh,i.height)
pv.crop((0,0,1000,y+rh)).save('prev.png'); print({k:len(v) for k,v in OUT.items() if k.startswith('fa_')})
