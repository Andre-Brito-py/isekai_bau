import numpy as np, json
from PIL import Image
from extrai import *
a=rgba_masked('bau_sheet.png'); M=a[...,3]>0
def cortes(x0,x1,y0,y1,n):
    col=M[y0:y1,x0:x1].sum(0); cuts=[x0]
    for k in range(1,n):
        ideal=int((x1-x0)*k/n); lo=max(0,ideal-30); hi=min(len(col)-1,ideal+30)
        j=lo+int(np.argmin(col[lo:hi+1])); cuts.append(x0+j)
    cuts.append(x1); return [(cuts[i],cuts[i+1]) for i in range(n)]
SEC={'frente':(5,412,85,262,4),'frente_andar':(430,980,82,262,6),'frente_abre':(990,1528,85,262,5),
 'lado':(14,405,348,512,4),'lado_andar':(433,982,350,512,6),'lado_abre':(1000,1525,350,512,5),
 'costas':(8,420,603,762,4),'costas_andar':(432,986,603,762,6),'costas_abre':(993,1528,603,762,5),
 'expr':(10,502,826,1000,5),'ataque':(535,982,826,1000,4),'dano':(993,1212,836,1000,2),'derrota':(1228,1530,870,1000,3)}
ESC=54/150
out={}; prev=[]
for k,(x0,x1,y0,y1,n) in SEC.items():
    fr=[]
    for (a0,a1) in cortes(x0,x1,y0,y1,n):
        c=a[y0:y1,a0:a1].copy()
        # tira restos de outros quadros: fica só o maior componente (e pedaços perto dele)
        m=c[...,3]>0; lab,nn=ndimage.label(ndimage.binary_dilation(m,iterations=3))
        if nn>1:
            s=ndimage.sum(m,lab,range(1,nn+1)); keep=1+int(np.argmax(s)); c[...,3]=np.where(lab==keep,c[...,3],0)
        ys,xs=np.where(c[...,3]>0); c=c[:, xs.min():xs.max()+1]  # mantém a banda vertical (pulo preservado)
        fr.append(c)
    H=max(f.shape[0] for f in fr)
    # recorta topo/fundo comuns do grupo
    tops=[np.where(f[...,3].any(1))[0].min() for f in fr]; bots=[np.where(f[...,3].any(1))[0].max() for f in fr]
    t0=min(tops); b1=max(bots)
    imgs=[reduz(f[t0:b1+1],ESC) for f in fr]
    out[k]=[dataurl(i) for i in imgs]; prev+=imgs
# prévia
W=sum(i.width+4 for i in prev); pv=Image.new('RGBA',(min(W,1400),400),(60,70,90,255)); x=0;y=0
for i in prev:
    if x+i.width>1400: x=0;y+=70
    pv.paste(i,(x,y),i); x+=i.width+4
pv.resize((pv.width*2,pv.height*2),Image.NEAREST).save('prev_bau.png')
json.dump(out,open('bau.json','w')); print({k:len(v) for k,v in out.items()})
