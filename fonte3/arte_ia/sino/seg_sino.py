import numpy as np
from PIL import Image
from scipy import ndimage
def carrega(n, labels=False):
  a=np.array(Image.open(n).convert('RGB')).astype(int)
  if labels:
    r,g,b=a[...,0],a[...,1],a[...,2]; red=(r>40)&(r<140)&(g<40)&(b<45)&(r>g*2)
    lab,k=ndimage.label(ndimage.binary_closing(red,iterations=2))
    for i,s in enumerate(ndimage.find_objects(lab)):
      h=s[0].stop-s[0].start; w=s[1].stop-s[1].start; ar=(lab[s]==i+1).sum()
      if ar>2000 and ar/(h*w)>0.5 and h<60: a[max(0,s[0].start-4):s[0].stop+4, max(0,s[1].start-4):s[1].stop+4]=0
  if labels: a[300:319,32:110]=0  # sub-rótulo 'Parado' da linha Lado
  M=ndimage.binary_fill_holes(ndimage.binary_closing(a.max(-1)>14,iterations=2))
  M=ndimage.binary_opening(M,iterations=1)
  return a,M
