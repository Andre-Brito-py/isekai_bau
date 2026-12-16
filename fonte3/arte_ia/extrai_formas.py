# Recorta as folhas das FORMAS DA T3 (dragao_sheet.png, pandora_sheet.png; fundo preto) no mesmo formato do bau.json.
import numpy as np, json, sys
from PIL import Image
from scipy import ndimage
from extrai import reduz, dataurl
SEC={'frente':(5,425,86,252),'frente_andar':(428,995,86,252),'frente_abre':(995,1534,84,252),
 'lado':(5,425,342,500),'lado_andar':(428,995,342,500),'lado_abre':(995,1534,340,500),
 'costas':(5,425,582,735),'costas_andar':(428,995,582,735),'costas_abre':(995,1534,579,735),
 'expr':(5,520,795,975),'ataque':(525,995,795,985),'dano':(995,1222,800,975),'derrota':(1222,1534,850,985)}
ESC=54/150
NS={'d_':dict(frente=3,frente_andar=5,frente_abre=5,lado=4,lado_andar=6,lado_abre=5,costas=4,costas_andar=6,costas_abre=5,expr=5,ataque=4,dano=2,derrota=3),
 'p_':dict(frente=4,frente_andar=6,frente_abre=5,lado=4,lado_andar=6,lado_abre=5,costas=4,costas_andar=6,costas_abre=5,expr=5,ataque=4,dano=2,derrota=3)}
def mascara(a, lim=26):
    rgb=a[...,:3].astype(int); mx=rgb.max(-1)
    escuro=mx<lim
    lab,n=ndimage.label(escuro); borda=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(borda))
    m=~bg
    m=ndimage.binary_opening(m,iterations=1)
    return m
def contorno_p(img):
    o=np.array(img); m=o[...,3]>0; borda=m&~ndimage.binary_erosion(m)
    o[borda,:3]=np.array([58,36,82],np.uint8); return Image.fromarray(o,'RGBA')
def roda(nome, pref):
    im=Image.open(nome).convert('RGB'); a=np.array(im); M=mascara(a, 9 if pref=='p_' else 26)
    if pref=='p_':
        a=np.stack([ndimage.median_filter(a[...,i],size=3) for i in range(3)],-1)   # v33: 3 (era 5; o 5 apagava os olhos)
        a=np.clip((a.astype(np.float32)/255)**0.8*255*1.3+8,0,255).astype(np.uint8)
        M=ndimage.binary_fill_holes(ndimage.binary_closing(ndimage.binary_opening(M,iterations=1),iterations=2))
    A=np.zeros(a.shape[:2]+(4,),np.uint8); A[...,:3]=a
    A[...,3]=np.where(M,255,0)
    out={}; prev=[]
    for k,(x0,x1,y0,y1) in SEC.items():
        n=NS[pref][k]; col=M[y0:y1,x0:x1].sum(0)
        # começa e termina onde há sprite
        nz=np.where(col>0)[0]; xa,xb=nz.min(),nz.max()+1
        cuts=[xa]
        for j in range(1,n):
            ideal=xa+int((xb-xa)*j/n); lo=max(xa,ideal-40); hi=min(xb-1,ideal+40)
            cuts.append(lo+int(np.argmin(col[lo:hi+1])))
        cuts.append(xb)
        fr=[]
        for i in range(n):
            c=A[y0:y1,x0+cuts[i]:x0+cuts[i+1]].copy(); mm=c[...,3]>0
            lab,nn=ndimage.label(ndimage.binary_dilation(mm,iterations=3))
            if nn>1:
                ss=ndimage.sum(mm,lab,range(1,nn+1)); keep=[1+int(np.argmax(ss))]
                bb=ndimage.find_objects(lab)
                for q in range(nn):
                    if q+1 in keep: continue
                    ys,xs=bb[q]; h=ys.stop-ys.start; w=xs.stop-xs.start
                    if ss[q]>(140 if pref=='p_' else 40) and not (h<24 and w>18 and ys.start>(y1-y0)*0.55): keep.append(q+1)
                c[...,3]=np.where(np.isin(lab,keep),c[...,3],0)
            if pref=='p_':   # v33: a boca aberta é tão preta quanto o fundo -> preenche os vãos VERTICAIS no miolo da caixa
                al=c[...,3]>0; hh,ww=al.shape; x0c,x1c=int(ww*0.08),int(ww*0.92)
                for xx in range(x0c,x1c):
                    col=al[:,xx].astype(np.int8); d=np.diff(np.concatenate([[0],col,[0]])); st=np.where(d==1)[0]; en=np.where(d==-1)[0]   # trechos cheios [st,en)
                    for q in range(len(st)-1):
                        g=st[q+1]-en[q]; cima=en[q]-st[q]; baixo=en[q+1]-st[q+1]
                        if 0<g<=46 and cima>=8 and baixo>=8:   # só entre a TAMPA (grossa) e o CORPO (grosso): corrente fina não conta
                            c[en[q]:st[q+1],xx,3]=255; c[en[q]:st[q+1],xx,:3]=np.array([30,18,42],np.uint8)
            if k.endswith('_andar'):
                hh=c.shape[0]; z=np.zeros(c.shape[:2],bool); sub=c[hh-26:]; z[hh-26:]=(sub[...,3]>0)&(sub[...,:3].max(-1)<(150 if pref=='p_' else 100))
                lb,nn=ndimage.label(z)
                for q,sl in enumerate(ndimage.find_objects(lb)):
                    if sl[1].stop-sl[1].start>34: c[...,3][lb==q+1]=0
                mm=c[...,3]>0; lb,nn=ndimage.label(mm)
                if nn>1:
                    ss=ndimage.sum(mm,lb,range(1,nn+1)); bb=ndimage.find_objects(lb)
                    for q in range(nn):
                        if ss[q]<400 and bb[q][0].start>hh-30: c[...,3][lb==q+1]=0
            ys,xs=np.where(c[...,3]>0); c=c[:,xs.min():xs.max()+1]; fr.append(c)
        tops=[np.where(f[...,3].any(1))[0].min() for f in fr]; bots=[np.where(f[...,3].any(1))[0].max() for f in fr]
        t0=min(tops); b1=max(bots)
        imgs=[reduz(f[t0:b1+1],ESC) for f in fr]
        if pref=='p_': imgs=[contorno_p(i) for i in imgs]
        out[pref+k]=[dataurl(i) for i in imgs]; prev+=[(k,i) for i in imgs]
    W=1400; pv=Image.new('RGBA',(W,1000),(60,70,90,255)); x=0;y=0;last=None
    for k,i in prev:
        if k!=last or x+i.width>W: x=0 if (x+i.width>W or k!=last) else x; 
        if k!=last: y+=0 if last is None else 74; x=0; last=k
        pv.paste(i,(x,y),i); x+=i.width+4
    pv.resize((pv.width*2,pv.height*2),Image.NEAREST).save('prev_'+pref+'.png')
    print(pref,{k:len(v) for k,v in out.items()}); return out
D=roda('dragao_sheet.png','d_'); P=roda('pandora_sheet.png','p_')
json.dump({**D,**P},open('formas.json','w'))
if '--js' in sys.argv:
    open('../src/t3_arte_formas6.js','w').write('// gerado por arte_ia/extrai_formas.py a partir das folhas das FORMAS DA T3 feitas pelo usuário na IA de imagens (não editar à mão)\nconst ARTE_FORMAS6 = '+json.dumps({**D,**P},separators=(',',':'))+';\nObject.assign(ARTE_IA3, ARTE_FORMAS6);\n')
