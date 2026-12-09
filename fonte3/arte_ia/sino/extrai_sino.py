import numpy as np, json
from PIL import Image
from scipy import ndimage
import sys; sys.path.insert(0,'/home/claude/arte_amp')
import importlib.util
spec=importlib.util.spec_from_file_location('ex','/home/claude/arte_amp/extrai.py'); ex=importlib.util.module_from_spec(spec); spec.loader.exec_module(ex)
from seg_sino import carrega
def limpa(c):
  m=c[...,3]>0; lab,n=ndimage.label(m)
  if n>1:
    s=ndimage.sum(m,lab,range(1,n+1)); keep=np.isin(lab,[i+1 for i,v in enumerate(s) if v>=0.03*s.max()]); c[~keep,3]=0
  ys,xs=np.where(c[...,3]>0); return c[ys.min():ys.max()+1,xs.min():xs.max()+1]
def frame(a,M,x0,y0,x1,y1):
  c=np.zeros((y1-y0,x1-x0,4),np.uint8); c[...,:3]=a[y0:y1,x0:x1]; c[...,3]=np.where(M[y0:y1,x0:x1],255,0); return limpa(c)
def rosto(a,cx,y0,w,h):
  c=np.zeros((h,w,4),np.uint8); c[...,:3]=a[y0:y0+h,cx-w//2:cx-w//2+w]; c[...,3]=255; return c
def main():
  global out
  out={}
  if __name__!='__main__': pass
  # ---- SELADO
  a,M=carrega('selado.png'); B=json.load(open('selado.png.box.json')); E=80/225
  def add(k,c,esc): out.setdefault(k,[]).append(ex.dataurl(ex.reduz(c,esc)))
  r=B[0]; Y=(r[0],r[1])
  for i,(x0,x1) in enumerate(r[2]): add(['sino_frente','sino_frente','sino_costas','sino_costas','sino_lado','sino_lado','sino_lado'][i], frame(a,M,x0,Y[0],x1,Y[1]),E)
  r=B[1]
  for x0,x1 in r[2]: add('sino_andar',frame(a,M,x0,r[0],x1,r[1]),E)
  r=B[2]; cols=r[2]; X=[cols[0],cols[1],(cols[2][0],705),(705,cols[2][1]),cols[3],cols[4],cols[5]]
  for i,(x0,x1) in enumerate(X): add(['sino_ataque','sino_ataque','sino_toque','sino_toque','sino_toque','sino_dano','sino_derrota'][i],frame(a,M,x0,r[0],x1,r[1]),E)
  for x0,x1 in B[3][2]:
    cx=(x0+x1)//2; add('sino_rosto',rosto(a,cx,770,182,236),57/236)
  # ---- DESPERTO
  a,M=carrega('desperto.png',True); B=json.load(open('desperto.png.box.json')); E=80/212
  r=B[0]; c=r[2]; X=[c[0],(c[1][0],405),(405,c[1][1])]+c[2:]
  nomes=['sd_frente','sd_frente','sd_andarF','sd_andarF','sd_andarF','sd_andarF','sd_abrirF','sd_abrirF','sd_abrirF']
  for i,(x0,x1) in enumerate(X): add(nomes[i],frame(a,M,x0,r[0],x1,r[1]),E)
  for row,pre in [(1,'L'),(2,'C')]:
    r=B[row]; nm=['sd_'+('lado' if pre=='L' else 'costas')]*2+['sd_andar'+pre]*4+['sd_abrir'+pre]*3
    for i,(x0,x1) in enumerate(r[2]): add(nm[i],frame(a,M,x0,(314 if row==1 and i==0 else r[0]),x1,r[1]),E)
  r=B[3]; add('sd_ataque',frame(a,M,809,r[0],1110,r[1]),E); add('sd_dano',frame(a,M,1110,r[0],1296,r[1]),E); add('sd_derrota',frame(a,M,1312,r[0],1521,r[1]),E)
  for cx in [95,225,355,480,605,725]: add('sd_rosto',rosto(a,cx,792,126,163),57/163)
  json.dump(out,open('sino.json','w')); print({k:len(v) for k,v in out.items()})
if __name__=='__main__': main()
