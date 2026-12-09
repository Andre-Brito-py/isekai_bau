# Ampulheta SELADA (folha do usuário amp_sheet.png 1536x1024): corpo recortado por máscara (mx>14 + fill_holes + closing)
# em caixas fixas por linha e reduzido com extrai.reduz (corpo 80 px). Retratos: linha y 755..1018, 6 colunas,
# bigode pintado (bigode.py) e recorte centrado no rosto 140x181 -> 44x57.
import numpy as np, json
from PIL import Image
from scipy import ndimage
from bigode import bigode
from extrai import reduz, dataurl
a=np.array(Image.open('amp_sheet.png').convert('RGB')).astype(int); mx=a.max(-1)
M=ndimage.binary_fill_holes(ndimage.binary_closing(mx>14,iterations=2))
rgba=np.zeros(a.shape[:2]+(4,),np.uint8); rgba[...,:3]=a; rgba[...,3]=np.where(M,255,0)
d=json.load(open('amp.json')); out=[]
for x0,x1 in [(21,216),(263,457),(500,695),(739,932),(977,1171),(1214,1407)]:
  c=rgba[755:1018,x0:x1].copy(); ys,xs=np.where(c[...,3]>0); c=c[ys.min():ys.max()+1,xs.min():xs.max()+1]
  c2,info=bigode(c); x0f,y0f,x1f,y1f,cx,yb=info; cy=(y0f+y1f)//2; w,h=140,181
  X=max(0,min(c2.shape[1]-w,cx-w//2)); Y=max(0,min(c2.shape[0]-h,cy-h//2+8)); cc=c2[Y:Y+h,X:X+w].copy(); cc[...,3]=255
  out.append(dataurl(reduz(cc,57/h)))
d['amp_rosto']=out; json.dump(d,open('amp.json','w'))
