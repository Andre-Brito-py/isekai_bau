import numpy as np, sys, json
from PIL import Image, ImageDraw
from scipy import ndimage
from seg import mascara
def frames(nome, big=1500, dil=1):
    im,m=mascara(nome)
    lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=dil))
    objs=ndimage.find_objects(lab); B=[]; S=[]
    for i,sl in enumerate(objs):
        ys,xs=sl; area=int((m[sl]&(lab[sl]==i+1)).sum()); b=[xs.start,ys.start,xs.stop,ys.stop,area,[i+1]]
        (B if area>=big else S).append(b)
    for s in S:  # anexa pedaços pequenos ao quadro grande mais próximo (centro dentro da faixa horizontal)
        cx=(s[0]+s[2])/2; cy=(s[1]+s[3])/2; best=None; bd=1e9
        for b in B:
            if b[0]-6<=cx<=b[2]+6:
                d=0 if b[1]<=cy<=b[3] else min(abs(cy-b[1]),abs(cy-b[3]))
                if d<bd: bd=d; best=b
        if best and bd<40: best[0]=min(best[0],s[0]);best[1]=min(best[1],s[1]);best[2]=max(best[2],s[2]);best[3]=max(best[3],s[3]);best[5]+=s[5]
    B.sort(key=lambda b:(round(((b[1]+b[3])/2)/80),b[0]))
    return im,m,lab,B
if __name__=='__main__':
    nome=sys.argv[1]; big=int(sys.argv[2]) if len(sys.argv)>2 else 1500
    im,m,lab,B=frames(nome,big)
    v=Image.new('RGB',im.size,(40,40,60)); rgba=np.array(im); rgba[...,3]=np.where(m,255,0); v.paste(Image.fromarray(rgba),(0,0),Image.fromarray(rgba))
    d=ImageDraw.Draw(v)
    for i,b in enumerate(B): d.rectangle(b[:4],outline=(0,255,0)); d.text((b[0]+2,b[1]+2),str(i),fill=(255,255,0))
    v.save('seg_'+nome); json.dump([b[:5] for b in B],open('box_'+nome+'.json','w')); print(len(B))
