import numpy as np, json, base64, io
from PIL import Image
from scipy import ndimage
from seg import mascara
from seg2 import frames
def rgba_masked(nome):
    im,m=mascara(nome); a=np.array(im.convert('RGBA')); a[...,3]=np.where(m,a[...,3] if 'bau' in nome else 255,0)
    if 'bau' in nome: a[...,3]=np.where(a[...,3]>=140,255,0)
    return a
def reduz(crop, esc):
    a=crop.astype(np.float32); al=a[...,3:4]/255.0
    pre=np.concatenate([a[...,:3]*al,a[...,3:4]],-1).astype(np.uint8)
    im=Image.fromarray(pre,'RGBA'); w=max(1,round(im.width*esc)); h=max(1,round(im.height*esc))
    r=np.array(im.resize((w,h),Image.LANCZOS)).astype(np.float32)
    A=r[...,3]; ok=A>110; rgb=np.zeros_like(r[...,:3]); rgb[ok]=np.clip(r[...,:3][ok]/(A[ok,None]/255.0),0,255)
    out=np.zeros((h,w,4),np.uint8); out[...,:3]=rgb; out[...,3]=np.where(ok,255,0)
    img=Image.fromarray(out,'RGBA')
    # paleta reduzida (cara de pixel art) preservando a transparência
    q=img.convert('RGB').quantize(colors=40,method=Image.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB')
    o=np.array(q.convert('RGBA')); o[...,3]=out[...,3]
    # contorno escuro de 1px onde encosta no transparente (mantém leitura no tamanho pequeno)
    m=o[...,3]>0; borda=m&~ndimage.binary_erosion(m)
    o[borda,:3]=(o[borda,:3]*0.45).astype(np.uint8)
    return Image.fromarray(o,'RGBA')
def corta(a, box):
    x0,y0,x1,y1=box[:4]; c=a[y0:y1,x0:x1].copy()
    ys,xs=np.where(c[...,3]>0)
    if len(ys)==0: return c
    return c[ys.min():ys.max()+1, xs.min():xs.max()+1]
def corta_banda(a, x0,x1,y0,y1):
    return a[y0:y1,x0:x1].copy()
def dataurl(img):
    b=io.BytesIO(); img.save(b,'PNG',optimize=True); return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
