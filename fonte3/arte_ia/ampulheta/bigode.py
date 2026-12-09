import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw
def bigode(c, frac=0.655):
    a=c[...,:3].astype(int); r,g,b=a[...,0],a[...,1],a[...,2]
    pele=(r>150)&(r>g+15)&(g>b-5)&(r-b>30)&(c[...,3]>0)&(g>95)
    pele=ndimage.binary_opening(pele,iterations=2)
    lab,n=ndimage.label(pele)
    if n==0: return c,None
    sizes=ndimage.sum(pele,lab,range(1,n+1)); m=lab==(int(np.argmax(sizes))+1)
    ys,xs=np.where(m); y0,y1=ys.min(),ys.max(); x0,x1=xs.min(),xs.max(); H=y1-y0; Wf=x1-x0
    cx=int(np.median(xs)); yb=int(y0+H*frac); w=Wf*0.30; th=max(4,H*0.075)
    S=4  # desenha em 4x e reduz (bordas limpas)
    L=Image.new('L',(c.shape[1]*S,c.shape[0]*S),0); d=ImageDraw.Draw(L)
    for s in (-1,1):
        pts=[(cx*S, yb*S), ((cx+s*w*0.45)*S,(yb-0.6)*S), ((cx+s*w*0.85)*S,(yb+0.4)*S), ((cx+s*w*1.05)*S,(yb-1.2)*S),
             ((cx+s*w*0.95)*S,(yb+th*0.55)*S), ((cx+s*w*0.5)*S,(yb+th*0.95)*S), ((cx+s*1.5)*S,(yb+th*0.8)*S)]
        d.polygon(pts,fill=255)
    m2=np.array(L.resize((c.shape[1],c.shape[0]),Image.LANCZOS))>110
    out=c.copy(); yy,xx=np.where(m2)
    top=m2&~np.roll(m2,1,0); bot=m2&~np.roll(m2,-1,0)
    out[m2,:3]=[104,94,116]; out[top,:3]=[160,150,172]; out[bot,:3]=[52,44,62]; out[m2,3]=255
    return out,(x0,y0,x1,y1,cx,yb)
