import numpy as np, sys, json
from PIL import Image, ImageDraw
from scipy import ndimage
def mascara(nome):
    im=Image.open(nome).convert('RGBA'); a=np.array(im).astype(int)
    r,g,b,al=a[...,0],a[...,1],a[...,2],a[...,3]
    if 'bau' in nome: m=al>=140
    elif 'andar' in nome or 'rostos' in nome:
        neutro=(np.abs(r-g)<14)&(np.abs(g-b)<14)&(r>185)
        # fundo = neutro conectado à borda
        lab,n=ndimage.label(neutro); borda=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
        bg=np.isin(lab,list(borda)); m=~bg
    else:
        mag=(r>200)&(b>200)&(g<90)
        m=~mag
        # bordas magenta-rosadas (antialias): tira o que puxa pra magenta
        m&=~((r>150)&(b>150)&(g<120)&(np.abs(r-b)<60))
    return im,m
def comps(nome,dil=4,minarea=300):
    im,m=mascara(nome)
    lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=dil))
    out=[]
    for i,sl in enumerate(ndimage.find_objects(lab)):
        ys,xs=sl; area=(m[sl]&(lab[sl]==i+1)).sum()
        if area<minarea: continue
        out.append([xs.start,ys.start,xs.stop,ys.stop,int(area)])
    out.sort(key=lambda b:(round(b[1]/60),b[0]))
    return im,m,out
if __name__=='__main__':
    nome=sys.argv[1]; im,m,bx=comps(nome)
    v=Image.new('RGB',im.size,(40,40,60)); rgba=np.array(im); rgba[...,3]=np.where(m,255,0); v.paste(Image.fromarray(rgba),(0,0),Image.fromarray(rgba))
    d=ImageDraw.Draw(v)
    for i,b in enumerate(bx): d.rectangle(b[:4],outline=(0,255,0)); d.text((b[0]+2,b[1]+2),str(i),fill=(255,255,0))
    v.save('seg_'+nome); json.dump(bx,open('box_'+nome+'.json','w')); print(len(bx))
