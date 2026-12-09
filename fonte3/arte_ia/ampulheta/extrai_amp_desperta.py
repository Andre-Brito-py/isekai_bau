# Ampulheta DESPERTA (o mordomo fora do vidro), folha do usuário desperta.png 1536x1024.
import sys, json, numpy as np
sys.path.insert(0,'/home/claude/arte_amp'); sys.path.insert(0,'/home/claude/arte_sino')
from extrai import reduz, dataurl
from seg_sino import carrega
from extrai_sino import limpa
a,M=carrega('desperta.png'); B=json.load(open('box.json')); E=80/229; out={}
def fr(x0,y0,x1,y1):
  c=np.zeros((y1-y0,x1-x0,4),np.uint8); c[...,:3]=a[y0:y1,x0:x1]; c[...,3]=np.where(M[y0:y1,x0:x1],255,0); return limpa(c)
def add(k,c,e): out.setdefault(k,[]).append(dataurl(reduz(c,e)))
r=B[0]
for i,(x0,x1) in enumerate(r[2]): add(['ad_frente']*3+['ad_costas']*2+['ad_lado']*2 and (['ad_frente']*3+['ad_costas']*2+['ad_lado']*2)[i], fr(x0,r[0],x1,r[1]),E)
r=B[1]
for x0,x1 in r[2]: add('ad_andar',fr(x0,r[0],x1,r[1]),E)
y0,y1=B[2][0],B[2][1]
for k,(x0,x1) in zip(['ad_ataque']*5+['ad_dano','ad_derrota'],[(17,171),(202,413),(426,646),(646,875),(875,1124),(1139,1329),(1329,1519)]): add(k,fr(x0,y0,x1,y1),E)
r=B[3]
for x0,x1 in r[2]:
  c=np.zeros((r[1]-r[0],x1-x0,4),np.uint8); c[...,:3]=a[r[0]:r[1],x0:x1]; c[...,3]=255
  # recorte 44:57 centrado na cabeça (topo da folha de rostos)
  w=x1-x0; h=round(w*57/44); h=min(h,c.shape[0]); w2=round(h*44/57); xo=(w-w2)//2; c=c[:h,xo:xo+w2]
  add('ad_rosto',c,57/h)
json.dump(out,open('amp_desperta.json','w')); print({k:len(v) for k,v in out.items()})
