# Mapas do REINO DO BAÚ (T4). Mesmo formato dos mapas das cidades da T3 (cidades/mapas12.py): linhas de tiles,
# prédios (pr), enfeites (deco), lugares de usar (spots), saídas (saidas), gente com rotina (npcs).
# Tiles: ',' calçada  ';' grama  't' terra  'p' praça  '=' trilho do bonde  '.' madeira (cais/ponte)  '~' água
#        '#' muro  'X' prédio  'r' rocha  'W' enfeite sólido  's' areia
# Exporta src/t4_reino_mapas.js (Object.assign(CIDADES12, ...)).
import json, math, collections, sys
SOLID=set('X#~TLrW')
MAPAS={}
def grid(w,h,ch): return [[ch]*w for _ in range(h)]
def R(g,x,y,w,h,ch):
    for j in range(h):
        for i in range(w):
            if 0<=y+j<len(g) and 0<=x+i<len(g[0]): g[y+j][x+i]=ch
def fim(nome,g,d):
    d['rows']=[''.join(r) for r in g]; d['w']=len(g[0]); d['h']=len(g); MAPAS[nome]=d
class M:
    def __init__(s,w,h,base): s.g=grid(w,h,base); s.pr=[]; s.deco=[]; s.spots=[]; s.saidas=[]; s.npcs=[]
    def predio(s,x,y,w,h,e,nome='',porta=None,ks=None,placa='',fn=None,**kw):
        R(s.g,x,y,w,h,'X'); p=dict(x=x,y=y,w=w,h=h,e=e,nome=nome,porta=porta,k=None,placa=placa); p.update(kw); s.pr.append(p)
        if porta is not None:
            sp=dict(x=porta,y=y+h-1,w=1,nome=nome)
            if ks: sp['ks']=ks
            if fn: sp['fn']=fn
            if ks or fn: s.spots.append(sp)
            # a calçada na frente da porta
            if s.g[y+h][porta] in SOLID or s.g[y+h][porta]=='X': raise SystemExit('porta bloqueada: '+nome)
    def d(s,k,x,y,w=1,h=1,solid=True,**kw):
        o=dict(k=k,x=x,y=y);
        if w!=1: o['w']=w
        if h!=1: o['h']=h
        o.update(kw); s.deco.append(o)
        if solid: R(s.g,x,y,w,h,'W')
    def spot(s,x,y,nome,w=1,ks=None,fn=None):
        o=dict(x=x,y=y,w=w,nome=nome)
        if ks: o['ks']=ks
        if fn: o['fn']=fn
        s.spots.append(o)
    def saida(s,x,y,w,h,nome,para=None,chega=None,ks=None,fn=None):
        o=dict(x=x,y=y,w=w,h=h,nome=nome)
        if para: o['para']=para; o['chega']=chega
        if ks: o['ks']=ks
        if fn: o['fn']=fn
        s.saidas.append(o)
    def npc(s,id,p,x,y,falas,rot=None,casa=0,ks=None,**kw):
        o=dict(id=id,p=p,x=x,y=y,falas=falas)
        if rot: o['rot']=rot
        if casa: o['casa']=1
        if ks: o['ks']=ks
        o.update(kw); s.npcs.append(o)
    def espelho(s,id,x,y,para,tx,ty,nome='Um espelho',req=None):
        s.d('espelhoV',x,y); o=dict(id=id,x=x,y=y+1,para=para,tx=tx,ty=ty)
        if req: o['req']=req
        s.__dict__.setdefault('esp',[]).append(o); s.spot(x,y+1,nome,ks=['esp5_'+id])
    def vento(s,id,x,y,para,tx,ty,nome='Uma corrente de vento parada'):
        s.d('corrente9',x,y,solid=False); o=dict(id=id,x=x,y=y,para=para,tx=tx,ty=ty)
        s.__dict__.setdefault('vt',[]).append(o); s.spot(x,y,nome,ks=['vento9_'+id])
    def fim(s,nome,nm,tema,chega,**kw):
        if getattr(s,'vt',None): kw['ventos']=s.vt
        if getattr(s,'esp',None): kw['espelhos']=s.esp
        d=dict(nm=nm,tema=tema,pr=s.pr,deco=s.deco,spots=s.spots,saidas=s.saidas,npcs=s.npcs,chega=chega); d.update(kw); fim(nome,s.g,d)

def arvores(m,L):
    for (x,y) in L: m.d('arvore',x,y)
def postes(m,L,k='posteLuz'):
    for (x,y) in L: m.d(k,x,y)

# ======================= A CAPITAL (88x56) =======================
# O antigo vale, um ano depois da T3: a oeste do rio, o Velho Vale (praça do coreto, Casa do Baú na colina, Salão de
# Audiências, escola de lança, Grêmio); a leste, o Bairro Novo (Rua do 31 com o BONDE, Oficina, Estação, Casa da Moeda,
# Correio, lojas, Observatório na colina). Calçada de pedra, postes de pedra-luz, trilho, chafariz, estátua.
m=M(88,56,';')
g=m.g
R(g,0,0,88,2,'#'); R(g,0,54,88,2,'#'); R(g,0,0,2,56,'#'); R(g,86,0,2,56,'#')   # a muralha nova (ainda baixa)
# o rio
def rio(y): return 50+int(round(math.sin(y/5)*0.8))
for y in range(2,54):
    x=rio(y); R(g,x,y,3,1,'~')
# ruas principais (calçada)
R(g,2,30,84,3,',')                 # A Rua do 31 (leste-oeste), com o trilho no meio
R(g,2,31,84,1,'=')
R(g,22,6,3,48,',')                 # Rua do Salão (norte-sul, oeste)
R(g,64,6,3,48,',')                 # Rua da Oficina (norte-sul, leste)
R(g,2,44,84,2,',')                 # Rua de Baixo
R(g,24,14,40,2,',')                # Rua da Colina
# pontes (pedra) sobre o rio
for y0 in (14,30,44):
    for y in range(y0,y0+(3 if y0==30 else 2)):
        x=rio(y); R(g,x,y,3,1,',' if y!=31 else '=')
# a praça do coreto (oval)
for y in range(18,30):
    for x in range(26,46):
        if ((x-35.5)/10.5)**2+((y-23.5)/6.2)**2<=1: g[y][x]='p'
# terra nas hortas do sul
R(g,4,47,16,6,'t')
# ---- Velho Vale ----
m.predio(4,4,9,6,'casaBau','A Casa do Baú',7,ks=['casa'],placa='')
R(g,7,10,1,4,','); R(g,7,14,15,1,',')
m.predio(26,3,18,8,'salao','O Salão de Audiências',35,ks=['aud'],placa='SALÃO')
R(g,35,11,1,3,',')
m.predio(4,17,9,6,'escola','Escola de Lança da Rita',8,ks=['escola'],placa='ESCOLA')
R(g,8,23,1,7,',')
m.predio(13,17,7,6,'gremio','O Grêmio das Criaturas',16,ks=['gremio'],placa='GRÊMIO')
R(g,16,23,1,7,',')
m.predio(4,35,7,6,'sobrado','Casa',None); m.predio(12,35,7,6,'sobradoB','Casa',None)
m.predio(26,35,8,6,'loja','Botica da Dona Fia',30,ks=['botica'],placa='BOTICA',cor='#4a8a5a')
m.predio(35,35,9,6,'forjaR','A Forja do Reino',39,ks=['forja'],placa='FORJA')
m.predio(26,47,7,5,'sobrado','Casa',None); m.predio(34,47,7,5,'sobradoB','Casa',None)
m.predio(42,47,6,5,'sobrado','Casa',None)
for x in (30,39): R(g,x,41,1,3,',')
# ---- Bairro Novo ----
m.predio(56,3,8,8,'observatorio','O Observatório do Otávio',60,ks=['observ'],placa='')
R(g,60,11,1,3,',')
m.predio(68,4,16,8,'oficina','A Oficina do 31',75,ks=['oficina'],placa='OFICINA DO 31')
R(g,75,12,1,2,',')
m.predio(55,18,8,7,'banco','A Casa da Moeda',59,ks=['banco'],placa='MOEDA')
R(g,59,25,1,5,',')
m.predio(68,18,8,7,'correio','O Correio das Conchas',72,ks=['correio'],placa='CORREIO')
R(g,72,25,1,5,',')
m.predio(77,18,8,7,'sobradoB','Pensão',None)
m.predio(55,35,8,6,'loja','O Armazém do 31',59,ks=['comercio'],placa='ARMAZÉM',cor='#c8a030')
m.predio(68,35,8,6,'loja','Alfaiataria Agulha Torta',72,fn='alfaiate',placa='ALFAIATE',cor='#a85a8a')
m.predio(77,35,8,6,'estacao','A Estação do Bonde',81,ks=['viagem'],placa='ESTAÇÃO')
# ---- a RUA DO 31 (pedido: "os que moravam no bairro do 31, e antes estavam dentro do Vão"): pastelaria, cartório, loja ----
m.predio(55,47,7,5,'loja','A Pastelaria do Seu Ozório',58,ks=['pastel4'],placa='PASTEL DO 31',cor='#e8a040')
m.predio(68,47,8,5,'sobradoB','O Cartório da Ofélia',72,ks=['cartorio4'],placa='CARTÓRIO')
m.predio(77,47,8,5,'loja','A Loja da Madame Pavio',81,ks=['lojaPavio4'],placa='MADAME PAVIO',cor='#e86a3a')
for x in (59,72,81): R(g,x,41,1,3,',')
# ---- enfeites ----
m.d('coreto',33,24,5,1,solid=False); R(g,33,21,5,4,'W'); m.d('chafariz',28,25,2,2); m.d('estatua',42,25,2,2)
m.d('quadro',36,27); m.spot(36,27,'Quadro de avisos',ks=['hist'])
m.spot(35,25,'A praça do coreto (a fogueira)',ks=['fogueira6'])
m.spot(84,44,'A saída do leste (o Campo dos Refugiados)',ks=['campo6'])
m.d('marco',31,27); m.spot(31,27,'O Marco (salvar)',fn='marco4')
m.d('bandeira',35,13); m.d('bandeira',22,4); m.d('bandeira',66,4)
postes(m,[(21,30),(27,29),(44,29),(47,33),(53,29),(63,33),(67,29),(76,33),(84,29),(10,33),(17,29),(21,44),(30,46),(40,43),(53,46),(63,43),(76,46),(21,17),(25,13),(45,13),(63,17),(67,13),(21,9),(67,9)])
m.d('pontoBonde',14,29,2,1); m.d('pontoBonde',82,29,2,1)
m.d('banco',30,29); m.d('banco',41,29)
for i,(x,y) in enumerate([(46,22),(26,19)]): m.d('canteiro',x,y)
arvores(m,[(3,13),(14,12),(18,4),(3,27),(46,4),(47,10),(2,46),(45,18),(25,26),(53,4),(54,12),(84,14),(54,26),(84,26),(46,40),(2,42),(85,42),(20,48),(84,52),(64,52)])
for i,(x,y) in enumerate([(5,48),(9,48),(13,48),(5,51),(9,51),(13,51)]): pass
m.spot(10,47,'As hortas do sul',w=4,fn='horta4')
# ---- a GARAGEM DO 31: o ônibus estacionado na frente da Oficina do 31 ----
m.d('onibus31',72,15,9,1,solid=False); R(g,72,14,9,2,'W'); m.spot(76,16,'A Garagem do 31',ks=['onibus4'])
m.spot(80,16,'O portão do Ferro-Velho',ks=['ferroVelho'])
m.d('estufa4',20,46,1,1); m.spot(20,47,'A estufa do Musgo',ks=['estufa4'])
# barracas da festa (a praça)
for i,(x,y) in enumerate([(27,19),(40,19),(27,28)]):
    pass
for i,(x,y) in enumerate([(24,24),(46,26)]):
    m.d('barraca',x-1 if x>40 else x,y,w=3,v=i+2) if False else None
# ---- saídas ----
R(g,0,30,2,3,','); m.saida(0,30,1,3,'O Mercado das Lanternas',para='mercado',chega=[50,17])
R(g,86,30,2,3,','); R(g,86,31,2,1,'=')
m.saida(87,30,1,3,'O Distrito das Embaixadas',para='embaixadas',chega=[2,17])
for x in range(rio(53)+3,rio(53)+6): g[54][x]=','; g[55][x]=','
R(g,53,52,3,4,','); m.saida(53,55,3,1,'O Porto do Rio',para='porto',chega=[30,2])
# ---- gente ----
m.npc('lume','lume',34,26,'lume4',rot=[[34,26,'olhar',700,'down'],[38,24,'olhar',400,'up'],[29,27,'olhar',500,'left']],ks=['lume'])
m.npc('rita','rita',8,26,'rita4',rot=[[8,26,'treinar',800,'up'],[11,27,'olhar',300,'right']])
# v23 (o usuário não achou o Otávio): rotina por hora e ficha própria (Aula, Batizar, Ler o céu)
HOT=[[7,12,[[60,12,'ler',900,'down'],[62,12,'olhar',300,'up']]],[12,14,[[57,53,'sentar',900,'up']]],[14,17,[[9,24,'ler',900,'up'],[12,24,'olhar',400,'up']]],
     [17,24,[[60,12,'olhar',1200,'up'],[58,12,'ler',400,'down']]],[24,31,'casa']]
m.npc('otavio','otavio',60,12,'otavio4',ks=['srv4_otavio'],horas=HOT)
for h in HOT:
    if h[2]!='casa':
        for r in h[2]: assert g[r[1]][r[0]] not in SOLID and g[r[1]][r[0]]!='X', ('rotina otavio',r,g[r[1]][r[0]])
        for r in h[2]: m.npcs[-1].setdefault('rot',[]).append(r)
m.npc('tereza','sabre',17,28,'tereza4',rot=[[17,28,'olhar',600,'down'],[19,26,'olhar',400,'up']])
m.npc('zacarias','zacarias',45,32,'zacarias4',rot=[[45,32,'martelar',700,'up'],[48,33,'olhar',300,'right']])
m.npc('fia','fia',30,42,'fia4',rot=[[30,42,'olhar',700,'up'],[33,42,'olhar',300,'right']])
m.npc('osvaldo','osvaldo',75,13,'osvaldo4',rot=[[75,13,'olhar',700,'up'],[71,12,'martelar',400,'left']])
m.npc('neide','dama',59,27,'neide4',rot=[[59,27,'ler',700,'up'],[62,28,'olhar',300,'right']])
m.npc('cotinha','cotinha',29,31,'cotinha4',rot=[[29,32,'vender',900,'down']],casa=1)
m.npc('marieta','marieta',40,32,'marieta4',rot=[[40,32,'vender',900,'down']],casa=1)
m.npc('tonico','tonico',36,29,'tonico4',rot=[[36,29,'brincar',300,'down'],[44,27,'brincar',300,'right'],[28,28,'brincar',300,'left']],casa=1)
m.npc('quirino','quirino',41,27,'quirino4',rot=[[41,28,'sentar',900,'down']],casa=1)
m.npc('guarda1','guardaR',23,52,'guarda4',rot=[[23,52,'vigiar',800,'down'],[23,46,'vigiar',400,'up']])
m.npc('guarda2','guardaR',85,32,'guarda4',rot=[[84,32,'vigiar',800,'right']])
m.npc('mercador','mercador',62,32,'mercador4',rot=[[62,32,'olhar',400,'down'],[70,32,'olhar',400,'down'],[78,33,'olhar',400,'right']],casa=1)
m.npc('desp1','desperto',44,41,'despertos4',rot=[[44,41,'sentar',900,'down']],casa=1,cond='desp4')
m.npc('crianca1','crianca',33,29,'criancas4',rot=[[33,29,'brincar',300,'down'],[38,29,'brincar',300,'down']],casa=1)
m.npc('aprendiz','anao',73,13,'aprendiz4',rot=[[73,13,'martelar',600,'up'],[79,12,'carregar',300,'right']])
# ---- os do 31 e o casal do coreto: rotina POR HORA (horas: [h0, h1, rotina | 'casa']) ----
H31={
 'ozorio':[[5,10,[[57,52,'martelar',500,'up'],[59,52,'olhar',300,'down']]],[10,17,[[58,52,'vender',900,'down'],[56,53,'olhar',200,'left']]],
           [17,22,[[31,28,'sentar',900,'down'],[30,26,'olhar',300,'up']]],[22,29,'casa']],
 'madamePavio':[[7,18,[[81,52,'vender',900,'down'],[83,52,'olhar',200,'right']]],[18,22.5,[[75,17,'olhar',700,'up'],[78,17,'olhar',400,'up']]],[22.5,31,'casa']],
 'ofelia':[[9,17,[[72,52,'ler',900,'up'],[70,52,'olhar',200,'left']]],[17,23,[[74,16,'olhar',900,'up'],[77,17,'olhar',300,'up']]],[23,33,'casa']],
 'musgo':[[6,18,[[6,49,'carregar',500,'down'],[11,50,'martelar',600,'down'],[16,48,'carregar',500,'right'],[21,49,'olhar',300,'up']]],[18,30,[[21,47,'sentar',2000,'up']]]],
 'cidaGata':[[10,16,[[80,16,'sentar',2000,'left']]],[16,20,[[56,52,'sentar',1500,'down']]],[20,34,[[64,44,'olhar',300,'down'],[44,45,'olhar',300,'left'],[27,30,'olhar',300,'up'],[62,32,'olhar',300,'right']]]],
 'marlene19':[[7,11,[[36,26,'brincar',500,'down'],[38,26,'brincar',500,'down'],[37,27,'olhar',300,'up']]],[11,14,[[57,53,'sentar',900,'up']]],[14,17.5,[[35,25,'sentar',900,'down']]],[17.5,22,[[35,26,'dancar',700,'right'],[37,26,'dancar',700,'left']]],[22,31,'casa']],
 'valdir19':[[7,11,[[39,25,'sentar',900,'down']]],[11,15,[[42,28,'olhar',900,'left']]],[15,17.5,[[39,25,'ler',900,'down']]],[17.5,22,[[36,26,'dancar',700,'left'],[38,26,'dancar',700,'right']]],[22,31,'casa']]}
for k,(x,y) in {'ozorio':(58,52),'madamePavio':(81,52),'ofelia':(72,52),'musgo':(11,50),'cidaGata':(80,16),'marlene19':(36,26),'valdir19':(39,25)}.items():
    m.npc('r31_'+k,k,x,y,'',ks=['srv4_'+k],horas=H31[k],cond='h31_'+k)
    for h in H31[k]:
        if h[2]!='casa':
            for r in h[2]: assert g[r[1]][r[0]] not in SOLID and g[r[1]][r[0]]!='X', ('rotina 31 em sólido',k,r,g[r[1]][r[0]])
            for r in h[2]: m.npcs[-1].setdefault('rot',[]).append(r)
# ---- os GUARDADOS no reino (a mesma rotina da T3, pedido do usuário) ----
HG={
 'amp':[[6,10,[[6,11,'varrer',600,'down'],[10,11,'varrer',600,'down']]],[10,14,[[60,53,'carregar',700,'up'],[57,53,'olhar',300,'up']]],
        [14,18,[[35,12,'olhar',900,'up'],[33,12,'olhar',300,'up']]],[18,22,[[39,27,'carregar',500,'left'],[33,27,'carregar',500,'right']]],[22,30,'casa']],
 'sino':[[6,12,[[38,42,'martelar',800,'up'],[41,42,'olhar',300,'up']]],[12,17,[[31,12,'olhar',1200,'down'],[29,12,'olhar',400,'left']]],
         [17,22,[[37,28,'olhar',1200,'down']]],[22,30,'casa']],
 'caixa45':[[7,19,[[35,26,'segue',600,'down']]],[19,31,'casa']]}
HG['urnaL']=[[6,10,[[14,50,'olhar',700,'down'],[9,49,'olhar',500,'down']]],[10,14,[[30,27,'sentar',900,'down'],[40,27,'olhar',500,'down']]],
              [14,18,[[37,25,'sentar',1200,'down']]],[18,22,[[9,11,'olhar',900,'up'],[11,11,'olhar',400,'up']]],[22,30,'casa']]
for k,(x,y) in {'amp':(8,11),'sino':(38,42),'caixa45':(35,26),'urnaL':(30,27)}.items():
    m.npc('g4_'+k,k,x,y,'',ks=['srv4_g_'+k],horas=HG[k],cond='g4_'+k)
    for h in HG[k]:
        if h[2]!='casa':
            for r in h[2]: assert g[r[1]][r[0]] not in SOLID and g[r[1]][r[0]]!='X', ('rotina guardado em sólido',k,r,g[r[1]][r[0]])
            for r in h[2]: m.npcs[-1].setdefault('rot',[]).append(r)
m.npc('bonde','bonde',10,31,'bonde4',rot=[[4,31,'parar',260,'right'],[84,31,'parar',260,'left']])
m.npc('pregoeiro','pregoeiro',25,32,'pregoeiro4',rot=[[25,32,'pregar',700,'down'],[46,32,'pregar',500,'down']],casa=1)
R(g,22,0,3,6,','); m.saida(22,0,3,1,'O Portão Norte (as Vilas)',para='vilas',chega=[40,46])
m.d('alcapao',18,13); m.spot(18,13,'Um alçapão de pedra (o Vão de Baixo)',ks=['vao'])
# calçada de pedra em volta de cada prédio (a capital é cidade, não sítio) e canteiros dos lados das portas
for p in m.pr:
    for yy in range(p['y']-1,p['y']+p['h']+1):
        for xx in range(p['x']-1,p['x']+p['w']+1):
            if 0<=yy<len(g) and 0<=xx<len(g[0]) and g[yy][xx]==';': g[yy][xx]=','
m.spot(3,26,'O portão oeste (os Campos de Fora)',ks=['campos8'])
m.fim('capital','A Capital','reino',[35,29])

# ======================= O PORTO DO RIO (64x40) =======================
m=M(64,40,',')
g=m.g
R(g,0,0,64,2,'#'); R(g,0,0,2,40,'#')
# o rio largo a leste e ao sul
for y in range(40):
    x0=44+int(round(math.sin(y/4)*1.2))
    R(g,x0,y,64-x0,1,'~')
R(g,2,34,42,6,'~')
for y in range(30,34):
    R(g,2,y,42,1,'s')
# cais (madeira) entrando no rio
for (x,y,w,h) in [(41,6,13,3),(41,16,15,3),(41,26,13,3),(10,30,4,6),(24,30,4,6),(36,30,6,4)]: R(g,x,y,w,h,'.')
R(g,28,0,5,2,',')
m.predio(4,4,12,7,'armazem','Armazém Grande',10,fn='armazem4',placa='ARMAZÉM')
m.predio(18,4,9,7,'alfandega','A Alfândega',22,ks=['alfandega'],placa='ALFÂNDEGA')
m.predio(34,4,8,7,'taverna','Taverna da Âncora Mordida',38,ks=['taverna'],placa='TAVERNA')
m.predio(4,15,10,6,'estaleiro','O Estaleiro',9,fn='estaleiro4',placa='ESTALEIRO')
m.predio(16,15,8,6,'armazem','Armazém de Salgema',None)
m.predio(26,15,8,6,'armazem','Armazém da Forja',None)
m.predio(4,23,8,5,'sobrado','Casa de barqueiro',None); m.predio(14,23,7,5,'sobradoB','Casa de barqueiro',None)
m.d('guindaste',46,9,2,2); m.d('guindaste',47,19,2,2)
for (x,y) in [(36,13),(38,13),(40,13),(36,22),(40,22),(30,25),(32,25)]: m.d('caixotes',x,y)
for (x,y) in [(50,4),(53,12),(50,22),(55,24),(18,36),(32,37)]: m.d('barco',x,y,solid=False)
postes(m,[(16,12),(30,12),(42,12),(15,22),(42,24),(24,27),(36,27)])
m.d('marco',30,12); m.spot(30,12,'O Marco (salvar)',fn='marco4')
m.d('quadro',27,12); m.spot(27,12,'Quadro do porto',ks=['hist'])
m.spot(53,17,'A ponta do cais',ks=['cais'])
m.saida(28,0,5,1,'A Capital',para='capital',chega=[54,52])
m.npc('barqueiro','pescador',48,17,'barqueiro4',rot=[[48,17,'pescar',900,'right'],[52,17,'olhar',300,'right']])
m.npc('fiscal','fiscal',22,12,'fiscal4',rot=[[22,12,'ler',800,'down'],[26,13,'olhar',300,'right']],ks=['alfandega'])
m.npc('estivador1','estivador',37,14,'estiva4',rot=[[37,14,'carregar',300,'right'],[44,10,'carregar',300,'right'],[37,23,'carregar',300,'down']])
m.npc('estivador2','estivador2',31,24,'estiva4',rot=[[31,24,'carregar',400,'left'],[45,27,'carregar',300,'right']])
m.npc('marujo','marujo',46,7,'marujo4',rot=[[46,7,'olhar',600,'right'],[52,7,'olhar',300,'right']])
m.npc('contrab','contrab',12,28,'contrab4',rot=[[12,28,'olhar',900,'down']],casa=1)
m.npc('desp2','desperto',20,13,'despertos4',rot=[[20,13,'sentar',900,'down']],casa=1,cond='desp4')
m.npc('lavadeira','lavadeira',30,31,'porto4',rot=[[30,31,'varal',500,'down'],[20,31,'olhar',300,'down']],casa=1)
m.fim('porto','O Porto do Rio','reinoPorto',[30,3])

# ======================= O MERCADO DAS LANTERNAS (56x36) =======================
# O bairro de quem veio de Auren: postes de pedra-luz em toda parte, barracas, a Casa da Lanterna (o conselho dos
# refugiados), a Lanterna Apagada (monumento), a estalagem, os banhos quentes.
m=M(56,36,',')
g=m.g
R(g,0,0,56,2,'#'); R(g,0,34,56,2,'#'); R(g,0,0,2,36,'#'); R(g,54,0,2,36,'#')
R(g,54,16,2,3,',')
R(g,20,12,16,12,'p')
m.predio(3,3,10,7,'casaLanterna','A Casa da Lanterna',8,ks=['lanterna'],placa='CASA DA LANTERNA')
m.predio(15,3,8,7,'estalagem','Estalagem do Pavio Novo',19,ks=['estalagem'],placa='ESTALAGEM')
m.predio(25,3,8,7,'sobradoA','Sobrado',None); m.predio(35,3,8,7,'sobradoB','Sobrado',None)
m.predio(45,3,8,7,'banhos','Os Banhos Quentes',49,fn='banhos4',placa='BANHOS')
m.predio(3,26,8,6,'sobradoA','Sobrado',None); m.predio(13,26,8,6,'loja','Vidraria Sem Âmbar',17,fn='vidraria4',placa='VIDRARIA',cor='#4a7aa8')
m.predio(35,26,8,6,'loja','Papelaria do Tico',39,fn='papelaria4',placa='PAPELARIA',cor='#2a5a5a')
m.predio(45,26,8,6,'sobradoB','Sobrado',None)
m.d('lanternaApagada',27,16,2,2)
for i,(x,y) in enumerate([(5,14),(5,19),(10,14),(10,19),(40,14),(40,19),(45,14),(45,19)]): m.d('barraca',x,y,w=3,v=i)
m.spot(5,14,'Barraca de lanternas',w=3,ks=['lojaL']); m.spot(40,14,'Barraca de lanternas',w=3,ks=['lojaL'])
m.spot(10,19,'Pastel de Auren',w=3,fn='pastel4')
postes(m,[(14,11),(20,11),(35,11),(41,11),(14,24),(20,24),(35,24),(41,24),(24,18),(32,18),(28,12),(28,23)])
m.d('marco',22,13); m.spot(22,13,'O Marco (salvar)',fn='marco4')
m.d('quadro',33,13); m.spot(33,13,'Quadro dos da Lanterna',ks=['hist'])
m.saida(55,16,1,3,'A Capital',para='capital',chega=[2,31])
m.npc('iolanda','iolanda',38,24,'iolanda4',rot=[[38,24,'ler',700,'up'],[34,22,'olhar',300,'left']],casa=1)
m.npc('tico','tico',30,22,'tico4',rot=[[30,22,'contar',500,'down'],[24,14,'olhar',300,'up'],[33,21,'olhar',300,'right']])
m.npc('conselheira','velha',8,11,'conselho4',rot=[[8,11,'olhar',800,'up'],[11,12,'olhar',300,'right']],ks=['lanterna'])
m.npc('feira1','feira',6,13,'feiraL4',rot=[[6,13,'vender',900,'down']],casa=1)
m.npc('feira2','feira2',41,13,'feiraL4',rot=[[41,13,'vender',900,'down']],casa=1)
m.npc('poeta','poeta',25,20,'poetaL4',rot=[[25,20,'ler',600,'down'],[31,20,'olhar',300,'right']],casa=1)
m.npc('fiel','fiel',28,19,'fiel4',rot=[[28,19,'rezar',900,'up']],cond='ada4')
m.npc('acendedor','acendedor',14,12,'acendedor4',rot=[[14,12,'olhar',400,'up'],[41,12,'olhar',400,'up'],[41,25,'olhar',400,'down'],[14,25,'olhar',400,'down']])
m.npc('crianca2','crianca',18,17,'criancas4',rot=[[18,17,'brincar',300,'down'],[36,17,'brincar',300,'down']],casa=1)
m.fim('mercado','O Mercado das Lanternas','reinoLuz',[50,17])

# ======================= O DISTRITO DAS EMBAIXADAS (60x36) =======================
# Uma ilha no rio, com uma casa por povo. Jardins, a ponte de chegada a oeste.
m=M(60,36,'~')
g=m.g
for y in range(3,33):
    for x in range(5,57):
        if ((x-31)/26.5)**2+((y-17.5)/15.2)**2<=1: g[y][x]=';'
R(g,0,16,7,3,'.')
R(g,6,16,48,3,',')
R(g,30,5,3,26,',')
R(g,10,9,42,2,','); R(g,10,25,42,2,',')
def emb(x,y,nome,e,flag,ks):
    m.predio(x,y,9,6,e,nome,x+4,ks=ks,placa='',flag=flag)
emb(10,3,'Embaixada da Coroa','embaixada','coroa',['emb_coroa'])
emb(20,3,'Embaixada de Salgema','embaixada','salgema',['emb_sal'])
emb(36,3,'Embaixada do Fundo-de-Forja','embaixada','forja',['emb_forja'])
emb(46,3,'Embaixada da Alcateia','embaixada','alcateia',['emb_norte'])
emb(10,19,'Embaixada da Floresta de Vidro','embaixada','vidro',['emb_vidro'])
emb(20,19,'Capela da Igreja do Fôlego','capela','igreja',['emb_igreja'])
emb(36,19,'Embaixada de Auren (Regência)','embaixada','auren',['emb_auren'])
emb(46,19,'Casa fechada de Corvalha','embaixada','corvalha',['emb_corv'])
m.d('chafariz',30,13,2,2)
arvores(m,[(8,12),(14,13),(26,13),(36,13),(46,13),(52,12),(8,22),(52,22),(26,22),(36,23),(16,29),(44,29)])
postes(m,[(9,15),(19,15),(29,15),(35,15),(45,15),(53,15),(9,19),(53,19)])
m.d('marco',34,13); m.spot(34,13,'O Marco (salvar)',fn='marco4')
m.saida(0,16,1,3,'A Capital',para='capital',chega=[85,31])
m.npc('rafaCapa','capa',41,10,'capa4',rot=[[41,10,'olhar',600,'down'],[24,10,'olhar',400,'down'],[31,24,'olhar',400,'down']],cond='capa4')
m.npc('embC','embCoroa',14,10,'embCoroa4',rot=[[14,10,'olhar',800,'down']],casa=1)
m.npc('embA','embAuren',40,26,'embAuren4',rot=[[40,26,'olhar',800,'up']],casa=1)
m.npc('irma','irma',24,26,'irma4',rot=[[24,26,'rezar',800,'up'],[27,27,'olhar',300,'right']])
m.npc('lobo','loboM',50,10,'lobo4',rot=[[50,10,'vigiar',900,'down']])
m.npc('jardineiro','passante',30,28,'jardim4',rot=[[30,28,'varrer',500,'left'],[18,27,'varrer',400,'right']],casa=1)
m.npc('susp1','passante',15,11,'susp5',rot=[[15,11,'olhar',900,'down']],ks=['susp5_1'],cond='susp5')
m.npc('susp2','loboM',49,12,'susp5',rot=[[49,12,'vigiar',900,'down']],ks=['susp5_2'],cond='susp5')
m.npc('susp3','fiel',21,26,'susp5',rot=[[21,26,'rezar',900,'up']],ks=['susp5_3'],cond='susp5')
m.npc('susp4','pescador',22,10,'susp5',rot=[[22,10,'olhar',900,'up']],ks=['susp5_4'],cond='susp5')
m.fim('embaixadas','O Distrito das Embaixadas','reino',[2,17])


# ======================= O NORTE (T4 Cap. 2) =======================
# Tiles: 'k' neve · ',' trilha de neve batida · 'g' gelo · 'r' rocha · '~' água · 'q' fonte quente (sólida, vapor)
# ---- A Estrada do Norte (64x46): mapa de caminhos. Do sul (a carroça) para o norte (a Alcateia); a oeste a Fazenda dos
# Brum (o conflito lobos x fazendeiros), a leste uma ruína com baú e o Círculo de Calmaria; no meio, a fonte quente.
m=M(64,46,'k'); g=m.g
R(g,0,0,64,2,'r'); R(g,0,0,2,46,'r'); R(g,62,0,2,46,'r'); R(g,0,44,64,2,'r')
def trilha(pts,w=2):
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        x,y=x0,y0
        while (x,y)!=(x1,y1):
            R(g,x,y,w,w,',')
            if x!=x1: x+= 1 if x1>x else -1
            elif y!=y1: y+= 1 if y1>y else -1
        R(g,x,y,w,w,',')
trilha([(31,44),(31,34),(30,26),(31,16),(31,2)])        # o caminho principal
trilha([(30,30),(20,30),(12,28),(8,24)])                # para a fazenda
trilha([(32,22),(42,22),(50,18),(54,12)])               # para a ruína
trilha([(42,22),(48,30),(52,36)])                       # para o Círculo
trilha([(31,16),(22,12),(16,8)])                        # atalho do pinheiral (perigoso)
for y in range(3,14):
    for x in range(40,47):
        if ((x-43)/3.5)**2+((y-8)/5)**2<=1: g[y][x]='g'  # lago congelado
R(g,26,24,3,2,'q'); R(g,34,24,3,2,'q')
m.d('vapor',26,23,3,1,solid=False); m.d('vapor',34,23,3,1,solid=False)
m.d('marco',29,27); m.spot(29,27,'A fonte quente (descansar e salvar)',fn='fonte4')
m.predio(3,18,9,6,'cabanaPele','A Fazenda dos Brum',7,ks=['fazenda'],placa='')
m.predio(13,19,5,4,'celeiro','Celeiro',None)
m.d('cerca',3,25,14,1); 
m.predio(50,6,8,5,'ruina','Ruína do posto da Coroa',None)
m.d('bauTesouro',53,12); m.spot(53,12,'Um baú esquecido',fn='tesouro_n1')
m.d('circulo',50,35,5,4,solid=False); m.spot(52,37,'O Círculo de Calmaria',ks=['circulo1'])
for (x,y) in [(5,5),(8,10),(12,4),(18,16),(24,5),(36,4),(38,14),(57,24),(58,30),(20,36),(10,38),(44,40),(56,42),(6,32),(40,32),(24,40),(14,14),(46,26)]:
    m.d('pinheiro',x,y)
for (x,y) in [(4,40),(16,42),(48,42),(58,4),(36,40)]: m.d('pedraNeve',x,y)
m.saida(31,45,2,1,'Voltar para a carroça (a Capital)',ks=['volta'])
R(g,31,0,2,2,','); m.saida(31,0,2,1,'A Alcateia',para='alcateia',chega=[25,32])
m.npc('fazendeiro','fazendeiro',8,26,'fazendeiro4',rot=[[8,26,'olhar',600,'down'],[14,26,'carregar',400,'right']],ks=['fazenda'])
m.npc('fazendeira','fazendeira',16,26,'fazendeiro4',rot=[[16,26,'varrer',600,'left']])
m.npc('pl1','loboP4',31,36,'',rot=[[31,37,'vigiar',200,'down'],[30,31,'vigiar',200,'up']],luta='lobosP')
m.npc('pl2','ursoG4',22,12,'',rot=[[22,12,'vigiar',300,'left'],[17,9,'vigiar',300,'left']],luta='urso')
m.npc('pl3','batedor4',46,21,'',rot=[[46,21,'vigiar',300,'right'],[50,19,'vigiar',300,'up']],luta='batedores')
m.npc('pl4','loboP4',31,10,'',rot=[[31,10,'vigiar',200,'up'],[32,6,'vigiar',200,'up']],luta='lobosP2')
m.fim('norteEstrada','A Estrada do Norte','neve',[31,42])

# ---- A Alcateia (52x36): a aldeia do povo-lobo. Cabanas de pele e madeira, a Grande Toca de Kaarvo, as fontes quentes,
# a Pedra do Uivo (a prova), o caminho para a geleira (a pele velha do Sopro do Inverno) ao norte.
m=M(52,36,'k'); g=m.g
R(g,0,0,52,2,'r'); R(g,0,0,2,36,'r'); R(g,50,0,2,36,'r'); R(g,0,34,52,2,'r')
R(g,24,2,3,32,','); R(g,4,20,44,2,',')
m.predio(18,3,15,8,'toca','A Grande Toca de Kaarvo',25,ks=['toca'],placa='')
m.predio(4,4,8,6,'cabanaPele','Cabana',None); m.predio(4,12,8,6,'cabanaPele','Cabana do curtidor',None)
m.predio(38,4,9,6,'cabanaPele','Cabana',None); m.predio(38,12,9,6,'cabanaPele','Cabana do caçador',None)
m.predio(4,24,8,6,'cabanaPele','Cabana',None); m.predio(39,24,8,6,'cabanaPele','Cabana',None)
R(g,15,25,4,3,'q'); R(g,32,25,4,3,'q'); m.d('vapor',15,24,4,1,solid=False); m.d('vapor',32,24,4,1,solid=False)
m.d('pedraUivo',23,13,5,3); m.spot(25,15,'A Pedra do Uivo',ks=['uivo'])
m.d('totem',20,12); m.d('totem',30,12); m.d('fogueiraL',14,20)
m.d('marco',27,22); m.spot(27,22,'Marco de pedra (salvar)',fn='marco4')
for (x,y) in [(3,32),(13,3),(35,3),(48,30),(46,20),(2,22)]: m.d('pinheiro',x,y)
R(g,24,0,3,2,','); m.saida(24,0,3,1,'A geleira (a pele velha do Sopro)',ks=['geleira'])
R(g,24,34,3,2,','); m.saida(24,35,3,1,'A Estrada do Norte',para='norteEstrada',chega=[31,3])
m.npc('kaarvo','kaarvoM',25,12,'kaarvo4',rot=[[25,12,'vigiar',900,'down']],ks=['toca'])
m.npc('caio','caioL',28,22,'caio4',rot=[[28,22,'olhar',600,'down'],[22,21,'olhar',400,'left']],ks=['caio'],cond='caio4')
m.npc('lobo1','lobo1',10,21,'alcateia4',rot=[[10,21,'carregar',400,'right'],[20,21,'olhar',300,'right']])
m.npc('lobo2','lobo2',36,21,'alcateia4',rot=[[36,21,'vigiar',600,'left'],[44,22,'olhar',300,'right']])
m.npc('lobo3','lobo3',16,29,'alcateia4',rot=[[16,29,'sentar',800,'up']])
m.npc('anciao','lobo4',30,29,'anciao4',rot=[[30,29,'sentar',900,'up']])
m.npc('filhoteL','loboF',20,23,'filhotes4',rot=[[20,23,'brincar',300,'down'],[30,23,'brincar',300,'down']])
m.fim('alcateia','A Alcateia','neve',[25,32])

# ---- A Pele Velha (a geleira por dentro), dois andares ----
m=M(48,32,'r'); g=m.g
def sala(x,y,w,h): R(g,x,y,w,h,'g')
sala(20,26,8,6); sala(22,18,4,8); sala(6,14,36,5); sala(6,4,6,10); sala(36,4,8,10); sala(14,2,20,4); sala(20,6,4,8)
R(g,12,8,2,2,'g')
for (x,y) in [(9,15),(15,17),(33,15),(38,7),(24,3),(8,6)]: m.d('loboGelo',x,y)
m.d('marco',24,28); m.spot(24,28,'Marco de gelo (salvar)',fn='marco4')
m.d('bauTesouro',40,5); m.spot(40,5,'Um baú preso no gelo',fn='tesouro_g1')
m.d('paredeRastro',12,10,2,1); m.spot(12,10,'Uma parede de gelo fina, com cheiro de lobo',w=2,fn='faro4')
m.npc('gp1','loboP4',24,16,'',rot=[[24,16,'vigiar',200,'left'],[24,22,'vigiar',200,'down']],luta='lobosP3')
m.npc('gp2','batedor4',30,16,'',rot=[[30,16,'vigiar',300,'right'],[38,16,'vigiar',300,'right']],luta='batedores2')
m.npc('gp3','ursoG4',10,8,'',rot=[[10,8,'vigiar',300,'up'],[8,12,'vigiar',300,'down']],luta='urso2')
R(g,22,0,4,2,'g'); m.saida(22,0,4,1,'Descer mais fundo',para='geleira2',chega=[22,28])
R(g,22,31,4,1,'g'); m.saida(22,31,4,1,'Sair da pele (a Alcateia)',ks=['saiGeleira'])
m.fim('geleira1','A Pele Velha · o ventre','gelo',[24,29])
m=M(46,32,'r'); g=m.g
R(g,20,24,6,8,'g'); R(g,8,16,30,8,'g'); R(g,16,4,14,12,'g')
for (x,y) in [(10,18),(14,22),(32,18),(36,22),(18,6),(28,6),(12,20),(34,20)]: m.d('loboGelo',x,y)
R(g,16,4,14,1,'g'); m.d('tronoGelo',21,4,4,2)
m.spot(23,6,'O Norte Parado',w=2,ks=['chefe2'])
m.d('marco',25,26); m.spot(25,26,'Marco de gelo (salvar)',fn='marco4')
R(g,20,31,6,1,'g'); m.saida(20,31,6,1,'Subir (o ventre)',para='geleira1',chega=[23,2])
m.fim('geleira2','A Pele Velha · o coração','gelo',[22,28])

# ======================= AS VILAS DO REINO (80x50) =======================
# Ao norte da Capital: Vila do Moinho (oeste, trigo e moinho), Pedreira Velha (norte, a pedra da muralha), Brejo das Rãs
# (leste, palafitas). Estrada de terra; a leste, a saída para a Fronteira Leste.
m=M(80,50,';'); g=m.g
R(g,0,0,80,2,'T'); R(g,0,0,2,50,'T'); R(g,78,0,2,50,'T'); R(g,0,48,80,2,'T')
for row in g:
    for x in range(len(row)):
        if row[x]=='T': row[x]='r'
R(g,39,10,3,40,'t'); R(g,8,24,72,3,'t'); R(g,39,10,30,2,'t')
# Vila do Moinho
R(g,4,30,30,14,';')
for y in range(31,44,3): R(g,4,y,14,1,'h')
m.predio(20,30,6,6,'moinho','O Moinho',22,ks=['moinho'],placa='')
m.predio(27,31,6,5,'sobrado','Casa da Dona Benta',None); m.predio(27,38,6,5,'sobradoB','Casa',None); m.predio(20,38,6,5,'celeiro','Celeiro',None)
# Pedreira Velha
R(g,30,2,22,8,'r'); R(g,33,4,16,6,'t'); m.predio(44,4,5,4,'sobradoA','Barraco do capataz',None)
m.d('pedrasCorte',35,5,3,2); m.d('pedrasCorte',40,6,3,2); m.spot(36,7,'A Pedreira Velha',ks=['pedreira'])
# Brejo das Rãs
for y in range(28,46):
    for x in range(52,76):
        if ((x-64)/12)**2+((y-37)/9)**2<=1 and (x+y)%5: g[y][x]='~'
R(g,54,25,3,22,'.'); R(g,54,36,20,2,'.'); R(g,56,35,18,1,'.'); R(g,56,45,18,1,'.'); R(g,56,29,18,1,'.')
m.predio(58,30,5,5,'palafita','Palafita',None); m.predio(66,30,5,5,'palafita','Palafita da Vó Iara',68,ks=['brejo'])
m.predio(58,40,5,5,'palafita','Palafita',None); m.predio(66,40,5,5,'palafita','Palafita',None)
for (x,y) in [(6,6),(12,10),(20,4),(26,14),(52,8),(60,4),(70,12),(74,20),(10,46),(30,46),(46,16),(4,20),(16,18)]: m.d('arvore',x,y)
m.d('marco',41,22); m.spot(41,22,'Marco (salvar)',fn='marco4')
m.d('bauTesouro',74,4); m.spot(74,4,'Um baú no mato',fn='tesouro_v1')
m.d('circulo',6,4,5,4,solid=False); m.spot(8,6,'O Círculo de Calmaria das Vilas',ks=['circulo2'])
R(g,39,48,3,2,'t'); m.saida(39,49,3,1,'A Capital (Portão Norte)',para='capital',chega=[23,3])
R(g,78,24,2,3,'t'); m.saida(79,24,1,3,'A Fronteira Leste',para='fronteira',chega=[2,22])
m.npc('benta','fazendeira',24,37,'benta4',rot=[[24,37,'olhar',600,'down'],[14,34,'carregar',400,'left']],ks=['moinho'])
m.npc('moleiro','fazendeiro',22,36,'vilas4',rot=[[22,36,'carregar',500,'down']])
m.npc('capataz','estivador',40,9,'capataz4',rot=[[40,9,'martelar',700,'up'],[44,9,'olhar',300,'right']],ks=['pedreira'])
m.npc('iara','velha',68,35,'iara4',rot=[[68,35,'pescar',900,'down']],ks=['brejo'])
m.npc('menina','crianca',56,26,'vilas4',rot=[[56,26,'brincar',300,'down'],[55,34,'brincar',300,'down']])
m.npc('desp3','desperto',30,25,'despertos4',rot=[[30,25,'carregar',400,'right'],[36,25,'olhar',300,'right']],cond='despVilas4')
m.npc('vp1','javaliP4',16,26,'',rot=[[16,26,'vigiar',200,'left'],[10,25,'vigiar',200,'left']],luta='javalis')
m.npc('vp2','sapoG4',60,26,'',rot=[[60,26,'vigiar',300,'right'],[70,25,'vigiar',300,'right']],luta='sapos')
m.npc('vp3','desertor4',62,11,'',rot=[[62,11,'vigiar',300,'right'],[50,10,'vigiar',300,'left']],luta='desertores')
m.fim('vilas','As Vilas do Reino','vilas',[40,46])

# ======================= A FRONTEIRA LESTE (64x44) =======================
# O forte, o pedágio, a estrada para o que sobrou da Coroa. Desertores, contrabando, um Círculo de Calmaria.
m=M(64,44,'t'); g=m.g
R(g,0,0,64,2,'r'); R(g,0,42,64,2,'r'); R(g,0,0,2,44,'r'); R(g,62,0,2,44,'r')
R(g,2,21,60,3,','); R(g,30,2,3,40,',')
for y in range(44):
    for x in range(64):
        if g[y][x]=='t' and (x*7+y*13)%11==0: g[y][x]=';'
m.predio(22,8,18,9,'forte','O Forte da Fronteira',31,ks=['forte'],placa='FORTE')
R(g,22,17,18,1,'#'); R(g,31,17,1,1,',')
m.predio(44,17,6,4,'pedagio','O Pedágio',46,ks=['pedagio'],placa='PEDÁGIO')
m.predio(6,26,8,5,'taverna','Pouso do Viajante',10,ks=['pouso'],placa='POUSO')
m.predio(48,30,9,6,'ruina','Acampamento abandonado',None)
m.d('circulo',52,6,5,4,solid=False); m.spot(54,8,'O Círculo de Calmaria da Fronteira',ks=['circulo3'])
m.d('bauTesouro',56,37); m.spot(56,37,'Caixotes de contrabando',fn='tesouro_f1')
for (x,y) in [(6,6),(12,12),(16,36),(40,36),(58,26),(4,38),(50,14)]: m.d('arvore',x,y)
m.d('marco',27,22); m.spot(27,22,'Marco (salvar)',fn='marco4')
R(g,0,21,2,3,','); m.saida(0,21,1,3,'As Vilas do Reino',para='vilas',chega=[77,25])
R(g,62,21,2,3,','); m.saida(63,21,1,3,'A estrada da Coroa',ks=['coroaEstrada'])
m.npc('capitao','guardaR',32,19,'capitao4',rot=[[32,19,'vigiar',700,'down'],[36,20,'olhar',300,'right']],ks=['forte'])
m.npc('cobrador','fiscal',46,22,'cobrador4',rot=[[46,22,'ler',800,'down']],ks=['pedagio'])
m.npc('mascate','mercador',10,32,'mascate4',rot=[[10,32,'olhar',700,'down'],[14,32,'olhar',300,'right']],ks=['pouso'])
m.npc('fp1','desertor4',44,30,'',rot=[[44,30,'vigiar',300,'right'],[44,38,'vigiar',300,'down']],luta='desertores2')
m.npc('fp2','besteiroD4',20,34,'',rot=[[20,34,'vigiar',300,'left'],[26,38,'vigiar',300,'down']],luta='besteiros')
m.npc('fp3','loboP4',56,12,'',rot=[[56,12,'vigiar',200,'up'],[48,12,'vigiar',200,'left']],luta='lobosF')
m.fim('fronteira','A Fronteira Leste','vilas',[2,22])

# ======================= O VÃO DE BAIXO (56x40): túneis antigos debaixo da Capital =======================
m=M(56,40,'r'); g=m.g
def sala(x,y,w,h,ch='v'): R(g,x,y,w,h,ch)
sala(24,32,8,6); sala(26,20,4,12); sala(8,18,40,4); sala(8,4,8,14); sala(40,4,10,14); sala(16,6,24,3); sala(36,24,14,10); sala(4,24,14,10)
R(g,18,26,18,2,'v')
for (x,y) in [(10,8),(44,8),(30,7),(12,28),(44,28)]: m.d('runaVao',x,y)
m.d('marco',28,34); m.spot(28,34,'Marco do Vão (salvar)',fn='marco4')
m.d('bauTesouro',46,6); m.spot(46,6,'Um baú da gente de antes da Coroa',fn='tesouro_vb1')
m.d('bauTesouro',6,30); m.spot(6,30,'Um baú no escuro',fn='tesouro_vb2')
sala(26,2,4,4); m.d('portaSelada',26,2,4,2); m.spot(27,3,'Uma porta selada (um andar mais fundo)',w=2,ks=['vaoFundo'])
m.d('escuro',4,24,14,10,solid=False)
R(g,26,38,4,2,'v'); m.saida(26,39,4,1,'Subir (a Capital)',para='capital',chega=[18,14])
m.npc('vb1','sombraV4',28,24,'',rot=[[28,24,'vigiar',200,'up'],[28,30,'vigiar',200,'down']],luta='sombras')
m.npc('vb2','sombraV4',20,19,'',rot=[[20,19,'vigiar',200,'left'],[12,19,'vigiar',200,'left']],luta='sombras2')
m.npc('vb3','guardiaoV4',44,12,'',rot=[[44,12,'vigiar',400,'up']],luta='guardiao')
m.fim('vaoBaixo','O Vão de Baixo','vao',[28,36])

# ======================= FUNDO-DE-FORJA (T4 Cap. 3): a cidade vertical =======================
# Três andares ligados por ELEVADORES (gaiolas de ferro em correntes): a BOCA (entrada, guarda, mercado de minério),
# a CIDADE (as casas escavadas, a Oficina do Duda, o Salão do Martelo de Durgo, a taverna), o CORAÇÃO (rios de lava, a
# Forja-Mãe, a Urna). Tiles: 'B' rocha-chão · 'r' rocha · 'L' lava · ',' pedra trabalhada · 'v' trilho de mina.
m=M(54,36,'B'); g=m.g
R(g,0,0,54,3,'r'); R(g,0,33,54,3,'r'); R(g,0,0,2,36,'r'); R(g,52,0,2,36,'r')
R(g,4,18,46,3,','); R(g,25,3,3,30,',')
m.predio(6,4,12,6,'portaoAnao','O Portão de Fundo-de-Forja',12,ks=['portaoF'],placa='')
m.predio(34,4,10,6,'oficinaAnao','Casa de Câmbio de Minério',38,ks=['cambio'],placa='MINÉRIO')
m.predio(6,24,9,6,'casaAnao','Casa de anão',None); m.predio(38,24,9,6,'casaAnao','Guarita',42,ks=['guarita'],placa='')
m.d('elevador',46,14,3,3); m.spot(47,16,'O elevador (descer à Cidade)',ks=['elevCidade'])
for (x,y) in [(20,12),(32,12),(20,26),(32,26)]: m.d('braseiro',x,y)
R(g,4,10,10,6,'v')
m.d('marco',27,22); m.spot(27,22,'Marco (salvar)',fn='marco4')
m.saida(25,35,3,1,'Voltar à superfície (a Estação)',ks=['voltaF']) if False else None
R(g,25,33,3,3,','); m.saida(25,35,3,1,'Voltar à superfície',ks=['volta'])
m.npc('guardaF','anao2',14,18,'guardaF4',rot=[[14,18,'vigiar',700,'right']],ks=['portaoF'])
m.npc('cambista','anao',38,11,'cambista4',rot=[[38,11,'ler',700,'down']],ks=['cambio'])
m.npc('mineiro','anao3',8,12,'mineiro4',rot=[[8,12,'carregar',400,'right'],[12,13,'carregar',300,'right']])
m.npc('fb1','salamandra4',30,28,'',rot=[[30,28,'vigiar',200,'right'],[36,28,'vigiar',200,'right']],luta='salamandras')
m.npc('fb2','caldeira4',22,26,'',rot=[[22,26,'vigiar',200,'right'],[26,24,'vigiar',200,'left']],luta='caldeiras4')
m.fim('forjaBoca','Fundo-de-Forja · a Boca','forja',[26,30])

m=M(56,38,'B'); g=m.g
R(g,0,0,56,3,'r'); R(g,0,35,56,3,'r'); R(g,0,0,2,38,'r'); R(g,54,0,2,38,'r')
R(g,4,17,48,3,','); R(g,26,3,3,32,',')
m.predio(16,3,24,8,'salaoMartelo','O Salão do Martelo',28,ks=['durgo'],placa='')
m.predio(4,22,10,6,'oficinaAnao','A Oficina do Duda',8,ks=['duda'],placa='OFICINA')
m.predio(40,22,10,6,'casaAnao','Taverna da Bigorna Fria',44,ks=['tavernaF'],placa='TAVERNA')
m.predio(4,4,9,6,'casaAnao','Casa de anão',None); m.predio(44,4,9,6,'casaAnao','Casa de anão',None)
m.predio(16,26,8,6,'casaAnao','Casa de anão',None); m.predio(32,26,8,6,'casaAnao','Casa de anão',None)
for x in range(4,52):
    y=14+int(round(math.sin(x/4)*0.8))
    if x not in range(25,30): g[y][x]='L'
m.d('elevador',46,30,3,3); m.spot(47,32,'O elevador (subir à Boca)',ks=['elevBoca'])
m.d('elevador',6,30,3,3); m.spot(7,32,'O elevador grande (descer ao Coração)',ks=['elevCoracao'])
m.d('pedraVesper',24,21,2,1); m.spot(24,21,'A pedra do Vesper',w=2,fn='vesper4')
for (x,y) in [(14,20),(40,20),(20,34),(36,34)]: m.d('braseiro',x,y)
m.d('marco',30,21); m.spot(30,21,'Marco (salvar)',fn='marco4')
m.npc('durgo','durgo',28,12,'durgo4',rot=[[28,12,'martelar',800,'down']],ks=['durgo'])
m.npc('duda','dudaA',9,29,'duda4',rot=[[9,29,'martelar',700,'up'],[13,30,'olhar',300,'right']],ks=['duda'],cond='duda4')
m.npc('hilda','hilda',44,29,'hilda4',rot=[[44,29,'olhar',700,'up']])
m.npc('anaoC1','anao',20,19,'anoes4',rot=[[20,19,'carregar',400,'right'],[34,19,'carregar',400,'right']])
m.npc('anaoC2','anao3',38,33,'anoes4',rot=[[38,33,'varrer',500,'left'],[22,33,'varrer',400,'left']])
m.npc('fc1','prendidoA4',36,18,'',rot=[[36,18,'vigiar',200,'right'],[48,18,'vigiar',200,'right']],luta='mineirosP')
m.npc('fc2','golemSuc4',24,33,'',rot=[[24,33,'vigiar',200,'right'],[32,33,'vigiar',200,'left']],luta='golens4')
m.fim('forjaCidade','Fundo-de-Forja · a Cidade','forja',[47,28])

m=M(50,34,'B'); g=m.g
R(g,0,0,50,3,'r'); R(g,0,31,50,3,'r'); R(g,0,0,2,34,'r'); R(g,48,0,2,34,'r')
for y in range(3,31):
    for x in range(2,48):
        if (x<10 or x>39) and (x*3+y*7)%13<5: g[y][x]='L'
R(g,10,24,30,3,','); R(g,23,6,4,18,',')
R(g,12,8,26,2,'L'); R(g,12,8,11,2,'L'); R(g,23,8,4,2,',')
m.predio(16,3,18,5,'forjaMae','A Forja-Mãe',25,ks=['urna'],placa='')
R(g,2,23,9,7,','); m.d('elevador',6,26,3,3); m.spot(7,28,'O elevador grande (subir à Cidade)',ks=['elevCidade2'])
m.d('marco',30,26); m.spot(30,26,'Marco (salvar)',fn='marco4')
m.d('cristal',12,22); m.d('cristal',37,22); m.d('cristal',14,12); m.d('cristal',35,12)
m.d('bauTesouro',38,28); m.spot(38,28,'Um baú de mestre',fn='tesouro_fc1')
m.npc('fh1','salamandra4',16,25,'',rot=[[16,25,'vigiar',200,'left'],[22,25,'vigiar',200,'right']],luta='salamandras2')
m.npc('fh2','prendidoA4',30,25,'',rot=[[30,25,'vigiar',200,'right'],[36,25,'vigiar',200,'right']],luta='mineirosP2')
m.fim('forjaCoracao','Fundo-de-Forja · o Coração','forja',[9,27])
# ======================= SALGEMA (T4 Cap. 4): o mar que parou de cantar =======================
# Tiles: 's' areia/sal · ',' pedra de sal · 'p' salinas · '.' madeira (cais) · '~' mar parado · 'r' rocha · 'B' chão de gruta
# A MARÉ (t4_cap4.js, MARE4): retângulos que viram ÁGUA na maré alta e AREIA na baixa. Os mapas aqui são desenhados na
# maré BAIXA (para a validação); o jogo põe a maré alta por cima até o Beto ensinar a baixar.
m=M(60,40,'s'); g=m.g
R(g,0,0,60,2,'r'); R(g,0,38,60,2,'r'); R(g,0,0,2,40,'r'); R(g,50,2,10,36,'~')
R(g,0,29,2,4,'s')
R(g,2,18,48,2,','); R(g,24,2,2,36,','); R(g,44,26,12,3,'.'); R(g,46,10,10,2,'.'); R(g,26,26,18,2,',')
m.predio(4,3,7,8,'casaLanterna','O Farol do Mestre Bento',7,ks=['farol4'],placa='FAROL')
m.predio(13,3,10,8,'capela','O Santuário de Concha',18,ks=['santa4'],placa='')
m.predio(28,3,9,6,'taverna','A Rede Vazia',32,ks=['tavernaS'],placa='TAVERNA')
m.predio(39,3,8,6,'sobradoA','Casa',None)
m.predio(28,21,10,5,'armazem','O Mercado do Sal',33,ks=['mercadoS'],placa='SAL')
m.predio(39,30,9,6,'alfandega','A Capitania',43,ks=['capitania4'],placa='CAPITANIA')
m.predio(4,22,8,6,'sobradoA','Casa',None); m.predio(14,22,8,6,'sobrado','Casa',None); m.predio(4,31,8,6,'sobradoB','Casa',None)
R(g,14,30,9,6,'p'); m.spot(18,29,'As salinas',w=3,ks=['salinas4'])
m.d('marco',27,20); m.spot(27,20,'Marco (salvar)',fn='marco4')
m.d('barcoEncalhado',51,14,3,2,solid=False); m.d('barcoEncalhado',53,33,3,2,solid=False)
m.spot(54,28,'O navio do reino',ks=['navio4'])
m.saida(0,29,2,4,'A Praia do Caderno',para='praiaC',chega=[50,16])
m.npc('celeste','santa',18,12,'celeste4',rot=[[18,12,'ler',900,'down'],[21,13,'olhar',300,'down']],ks=['santa4'])
m.npc('bento','bento',7,12,'bento4',rot=[[7,12,'olhar',900,'up'],[9,13,'olhar',300,'right']],ks=['farol4'])
m.npc('salineira','lavadeira',18,32,'salineira4',rot=[[16,32,'varrer',500,'down'],[21,33,'varrer',500,'down']])
m.npc('pescS1','pescador',48,27,'pescadorS4',rot=[[48,27,'olhar',900,'right'],[45,27,'sentar',600,'right']])
m.npc('pescS2','pescador',50,11,'pescadorS4',rot=[[50,11,'sentar',900,'right']])
m.npc('velhaS','velha',30,19,'velhaS4',rot=[[30,19,'olhar',700,'down'],[20,19,'olhar',500,'left']])
m.npc('criancaS','crianca',36,27,'criancaS4',rot=[[36,27,'brincar',400,'down'],[30,27,'brincar',400,'down']])
m.fim('salgemaP','Salgema · o porto','salgema',[47,27])

m=M(54,32,'s'); g=m.g
R(g,0,0,54,4,'r'); R(g,52,0,2,32,'r'); R(g,0,0,2,20,'r'); R(g,0,27,54,5,'~')
R(g,52,14,2,4,','); R(g,0,22,2,3,'s')
for x in range(2,52):
    if (x*7)%11<3: g[4][x]='r'
m.predio(8,6,7,5,'estaleiro','A cabana de madeira de barco',11,ks=['cabanaBeto'],placa='')
R(g,10,11,3,1,'s')
m.d('pedraMare',24,17); m.spot(24,18,'A pedra da maré',ks=['mare4'])
for i,(x,y) in enumerate([(30,9),(40,12),(18,14)]): m.d('desenhoAreia',x,y,solid=False); m.spot(x,y,'Um desenho na areia',fn='desenho4_'+str(i+1))
m.d('bauTesouro',20,24); m.spot(20,24,'Um baú meio enterrado',fn='tesouro_pc1')
m.d('poca',12,24,solid=False); m.d('poca',34,23,solid=False); m.d('poca',44,25,solid=False)
m.saida(52,14,2,4,'Salgema',para='salgemaP',chega=[3,31])
m.saida(0,22,2,3,'As Grutas do Sal',para='grutasS',chega=[50,17])
m.npc('pc1','caranguejoS4',32,15,'',rot=[[32,15,'vigiar',200,'right'],[40,16,'vigiar',200,'left']],luta='caranguejos4')
m.npc('pc2','gaivotaS4',42,8,'',rot=[[42,8,'vigiar',200,'right'],[48,9,'vigiar',200,'left']],luta='gaivotas4')
m.fim('praiaC','Salgema · a Praia do Caderno','salgema',[48,16])

m=M(54,36,'B'); g=m.g
R(g,0,0,54,36,'r')
R(g,40,14,12,6,'B'); R(g,52,15,2,4,'B')            # a entrada (da praia)
R(g,26,12,14,10,'B')                                # o salão da pedra da maré
R(g,8,4,18,7,'B'); R(g,0,5,8,3,'B')                 # ao norte-oeste: a saída para o Recife
R(g,16,11,4,6,'B'); R(g,19,14,8,3,'B')               # ligação norte
R(g,6,22,20,10,'B')                                 # o Coração do Sopro (sudoeste)
R(g,20,17,8,6,'B')                                  # ligação sul
for (x,y) in [(29,14),(35,19),(12,7),(22,6),(10,26),(20,29)]: g[y][x]='r'
m.d('pedraMare',33,13); m.spot(33,14,'A pedra da maré',ks=['mare4'])
m.predio(10,23,8,4,'coracaoSopro','O Coração do Sopro',14,ks=['sopro4'],placa='')
m.d('bauTesouro',44,15); m.spot(44,15,'Um baú de naufrágio',fn='tesouro_gs1')
m.d('bauTesouro',24,30); m.spot(24,30,'Um baú de naufrágio',fn='tesouro_gs2')
m.d('marco',38,20); m.spot(38,20,'Marco (salvar)',fn='marco4')
m.saida(52,15,2,4,'A Praia do Caderno',para='praiaC',chega=[3,23])
m.saida(0,5,2,3,'O Recife dos Piratas',para='recife',chega=[36,14])
m.npc('gs1','afogadoP4',30,16,'',rot=[[30,16,'vigiar',200,'right'],[37,16,'vigiar',200,'left']],luta='afogados4')
m.npc('gs2','enguiaP4',14,6,'',rot=[[14,6,'vigiar',200,'right'],[22,8,'vigiar',200,'left']],luta='enguias4')
m.npc('gs3','afogadoP4',18,28,'',rot=[[18,28,'vigiar',200,'right'],[23,26,'vigiar',200,'left']],luta='afogados4b')
m.fim('grutasS','Salgema · as Grutas do Sal','grutaSal',[48,17])

m=M(40,30,'s'); g=m.g
R(g,0,0,40,2,'r'); R(g,0,28,40,2,'~'); R(g,0,0,2,30,'~'); R(g,2,22,36,6,'~')
for (x,y,w,h) in [(4,4,4,3),(30,4,5,3),(12,18,3,2),(26,18,4,3)]: R(g,x,y,w,h,'r')
R(g,38,13,2,3,'s')
m.d('naufragio',14,6,8,4); m.spot(18,10,'O navio virado (o acampamento)',ks=['marola4'])
m.d('fogueiraP',20,14,solid=False)
m.d('bauTesouro',6,10); m.spot(6,10,'O baú dos piratas',fn='tesouro_rc1')
m.saida(38,13,2,3,'As Grutas do Sal',para='grutasS',chega=[2,6])
m.npc('marola','marola',19,12,'marola4',rot=[[19,12,'olhar',900,'down'],[22,13,'olhar',400,'left']],ks=['marola4'])
m.npc('pirata1','pirata',16,15,'piratas4',rot=[[16,15,'sentar',800,'right'],[12,14,'olhar',400,'left']])
m.npc('pirata2','pirata2',25,14,'piratas4',rot=[[25,14,'olhar',800,'left'],[28,12,'olhar',400,'up']])
m.npc('pirata3','pirata',10,16,'piratas4',rot=[[10,16,'carregar',500,'right'],[24,17,'carregar',500,'right']])
m.fim('recife','Salgema · o Recife dos Piratas','salgema',[35,14])


# ======================= A FLORESTA DE VIDRO (T4 Cap. 5) =======================
# Tiles: ';' musgo de vidro · ',' caminho de cristal polido · 'r' parede/rocha de VIDRO (sólida) · '~' água espelhada
# REFLEXO (o poder do Nando): os ESPELHOS (m.espelho) levam para o outro lado das paredes de vidro (FN12 esp5_<id>).
m=M(60,42,';'); g=m.g
R(g,0,0,60,2,'r'); R(g,0,0,2,42,'r'); R(g,58,0,2,42,'r'); R(g,0,40,60,2,'r')
R(g,16,0,3,20,','); R(g,4,20,52,3,','); R(g,29,12,3,28,','); R(g,4,33,52,2,','); R(g,28,40,4,2,',')
m.predio(24,3,12,9,'torreV','A Torre da Sentinela',30,ks=['torre4'],placa='')
m.predio(6,8,9,6,'casaV','A Pousada do Orvalho',10,ks=['pousadaV'],placa='POUSADA'); R(g,10,14,1,6,',')
m.predio(42,8,9,6,'casaV','A Loja de Cacos',46,ks=['lojaV'],placa='CACOS'); R(g,46,14,1,6,',')
m.predio(6,26,8,6,'casaV','A casa do Nando',10,ks=['casaNando'],placa=''); m.predio(16,26,8,6,'casaV','Casa',None)
m.predio(36,26,8,6,'casaV','Casa',None); m.predio(46,26,8,6,'casaV','Casa',None)
arvores_v=[(4,4),(8,3),(21,5),(38,4),(54,4),(52,12),(56,16),(4,16),(22,16),(36,16),(26,24),(34,24),(4,37),(12,37),(20,37),(38,37),(46,37),(54,37),(24,30),(34,30)]
for (x,y) in arvores_v: m.d('arvoreVidro',x,y)
m.d('fonteV',38,17,2,2); m.d('marco',33,18); m.spot(33,18,'O Marco (salvar)',fn='marco4')
m.saida(16,0,3,1,'As Clareiras de Reflexo',para='vidroB',chega=[31,40])
m.saida(28,41,4,1,'A estrada (voltar ao reino)',ks=['voltaVidro5'])
m.npc('ithrienV','ithrien',33,13,'ithrienV5',rot=[[33,13,'vigiar',900,'down']],ks=['torre4'],cond='ithrienV5')
m.npc('guardaV1','elfoG',27,13,'guardaV5',rot=[[27,13,'vigiar',900,'down']])
m.npc('guardaV2','elfoG',17,19,'guardaV5',rot=[[17,19,'vigiar',900,'down']])
m.npc('semR1','elfoSR',12,21,'semRosto5',rot=[[12,21,'olhar',700,'down'],[20,21,'olhar',400,'left']],ks=['semR1'])
m.npc('semR2','elfaSR',40,22,'semRosto5',rot=[[40,22,'olhar',700,'up']],ks=['semR2'])
m.npc('semR3','elfoSR',52,21,'semRosto5',rot=[[52,21,'olhar',700,'left'],[52,33,'olhar',400,'up']],ks=['semR3'])
m.npc('elfaV','elfaV',22,21,'elfos5',rot=[[22,21,'varrer',500,'right'],[26,33,'varrer',400,'left']])
m.npc('criancaV','elfoC',36,34,'elfos5',rot=[[36,34,'brincar',300,'right'],[44,34,'brincar',300,'left']])
m.npc('vendedorV','elfaV',46,15,'lojaV5',rot=[[46,15,'olhar',900,'down']],ks=['lojaV'])
m.npc('nandoV','nandoA',10,33,'nandoV5',rot=[[10,33,'olhar',600,'down'],[16,34,'olhar',300,'right']],ks=['nandoV'],cond='nandoV5')
m.fim('vidroA','Floresta de Vidro · a Vidraça','vidro',[30,38])

m=M(64,44,';'); g=m.g
R(g,0,0,64,2,'r'); R(g,0,0,2,44,'r'); R(g,62,0,2,44,'r'); R(g,0,42,64,2,'r'); R(g,30,42,3,2,',')
R(g,2,22,60,2,'r')                                   # a grande parede de vidro: o norte só pelo espelho
R(g,30,26,3,16,','); R(g,6,30,50,2,',')              # trilhas do sul
for (x,y,w,h) in [(20,26,3,3),(44,34,4,2),(10,36,3,2),(52,26,2,3),(10,6,3,4),(28,12,6,2),(46,8,3,5)]: R(g,x,y,w,h,'r')
R(g,36,36,8,4,'~'); R(g,40,4,4,3,'~')
for (x,y) in [(4,26),(14,25),(26,25),(38,26),(48,26),(58,28),(4,40),(20,40),(46,40),(58,38),(6,4),(20,4),(34,3),(56,4),(16,16),(36,18),(56,18)]: m.d('arvoreVidro',x,y)
m.spot(12,32,'A clareira do arqueiro',ks=['nando4']); m.d('alvoV',12,28)
m.espelho('b1',40,24,'vidroB',40,19,'O espelho da parede')
m.espelho('b2',24,19,'vidroB',24,26,'O espelho (voltar ao sul)')
m.espelho('b3',52,3,'vidroC',7,28,'O espelho fundo (a Feira)')
for i,(x,y) in enumerate([(50,38),(8,3),(34,6)]): m.d('cacoV',x,y,solid=False); m.spot(x,y,'Um caco que brilha',fn='caco5_'+str(i+1))
m.d('bauTesouro',6,40); m.spot(6,40,'Um baú de vidro',fn='tesouro_vb1')
m.d('bauTesouro',58,12); m.spot(58,12,'Um baú de vidro',fn='tesouro_vb2')
m.d('marco',34,38); m.spot(34,38,'Marco (salvar)',fn='marco4')
m.saida(30,43,3,1,'A Vidraça',para='vidroA',chega=[17,2])
m.npc('nandoB','nandoA',12,31,'',rot=[[12,31,'olhar',900,'up']],ks=['nando4'],cond='nandoB5')
m.npc('vb1','cervoV4',24,33,'',rot=[[24,33,'vigiar',200,'right'],[28,36,'vigiar',200,'left']],luta='cervosV4')
m.npc('vb2','vespaV4',50,32,'',rot=[[50,32,'vigiar',200,'right'],[56,36,'vigiar',200,'left']],luta='vespasV4')
m.npc('vb3','reflexoS4',30,10,'',rot=[[30,10,'vigiar',200,'right'],[36,8,'vigiar',200,'left']],luta='reflexosV4')
m.npc('vb4','batedorV4',16,12,'',rot=[[16,12,'vigiar',200,'right'],[22,8,'vigiar',200,'left']],luta='batedoresV4')
m.fim('vidroB','Floresta de Vidro · as Clareiras de Reflexo','vidro',[31,40])

m=M(48,34,'r'); g=m.g
R(g,3,3,42,28,',')
for (x,y) in [(8,8),(14,8),(32,8),(38,8),(8,18),(14,18),(32,18),(38,18)]: m.d('bancaRosto',x,y,3,2)
m.d('lustreV',22,14,4,3); m.d('fonteV',23,24,2,2,)
m.espelho('c1',6,26,'vidroB',52,5,'O espelho (voltar às Clareiras)')
m.espelho('c2',42,4,'vidroD',44,34,'O espelho do Salão',req='convite4')
m.npc('madame','madameSR',24,7,'madame5',rot=[[24,7,'olhar',900,'down'],[20,7,'olhar',300,'right']],ks=['corte4'])
m.npc('mascareiro','mascareiro',10,11,'mascara5',rot=[[10,11,'olhar',900,'down']],ks=['lojaRosto'])
m.npc('fregues1','impostor',30,12,'feira5',rot=[[30,12,'olhar',500,'left'],[34,22,'olhar',400,'up']])
m.npc('fregues2','impostor2',18,22,'feira5',rot=[[18,22,'olhar',500,'right'],[12,26,'olhar',400,'up']])
m.npc('fregues3','impostor',36,26,'feira5',rot=[[36,26,'olhar',500,'left']])
m.npc('guardaR1','guardaRosto',40,10,'guardaR5',rot=[[40,10,'vigiar',900,'left']])
m.npc('guardaR2','guardaRosto',28,4,'guardaR5',rot=[[28,4,'vigiar',900,'down']])
m.fim('vidroC','Floresta de Vidro · a Feira dos Rostos','vidroEsc',[7,28])

m=M(56,40,'r'); g=m.g
R(g,36,28,18,10,','); R(g,4,24,24,12,','); R(g,28,30,8,3,','); R(g,8,4,40,14,','); R(g,26,0,4,4,',')
for (x,y,w,h) in [(40,31,2,4),(46,30,2,2),(12,28,2,4),(20,30,3,2),(16,8,2,6),(30,6,3,2),(38,12,4,2)]: R(g,x,y,w,h,'r')
for (x,y) in [(38,29),(52,29),(52,36),(6,25),(26,25),(6,34),(10,5),(46,5),(46,16),(10,16)]: m.d('estatuaV',x,y)
m.espelho('d1',50,29,'vidroC',42,6,'O espelho (voltar à Feira)')
m.espelho('d2',14,25,'vidroD',12,16,'O espelho que mostra o norte')
m.espelho('d3',20,15,'vidroD',20,27,'O espelho (voltar)')
for i,(x,y) in enumerate([(6,33),(44,6)]): m.d('cacoV',x,y,solid=False); m.spot(x,y,'Um caco que brilha',fn='caco5_'+str(i+4))
m.d('bauTesouro',52,36); m.spot(52,36,'Um baú de prata',fn='tesouro_vd1')
m.d('bauTesouro',10,6); m.spot(10,6,'Um baú de prata',fn='tesouro_vd2')
m.d('marco',31,31); m.spot(31,31,'Marco (salvar)',fn='marco4')
m.saida(26,0,4,1,'O Trono dos Rostos',para='vidroE',chega=[18,20])
m.npc('vd1','reflexoS4',44,33,'',rot=[[44,33,'vigiar',200,'right'],[50,34,'vigiar',200,'left']],luta='reflexosV4')
m.npc('vd2','guardaRosto',16,31,'',rot=[[16,31,'vigiar',200,'right'],[24,28,'vigiar',200,'left']],luta='guardasR4')
m.npc('vd3','reflexoS4',30,10,'',rot=[[30,10,'vigiar',200,'right'],[36,9,'vigiar',200,'left']],luta='reflexosV4b')
m.npc('vd4','batedorV4',42,8,'',rot=[[42,8,'vigiar',200,'down'],[42,15,'vigiar',200,'up']],luta='batedoresV4')
m.fim('vidroD','Floresta de Vidro · o Salão dos Espelhos','vidroEsc',[44,34])

m=M(36,24,'r'); g=m.g
R(g,3,2,30,20,','); R(g,16,22,4,2,',')
m.predio(12,2,12,7,'tronoEsp','O Trono dos Rostos',18,ks=['trono4'],placa='')
for (x,y) in [(5,4),(30,4),(5,12),(30,12),(5,18),(30,18)]: m.d('espelhoParede',x,y)
for (x,y) in [(9,12),(26,12),(9,17),(26,17)]: m.d('estatuaV',x,y)
m.saida(16,23,4,1,'O Salão dos Espelhos',para='vidroD',chega=[27,2])
m.fim('vidroE','Floresta de Vidro · o Trono dos Rostos','vidroEsc',[18,20])


# ======================= CAP. 6 — O CONSELHO DAS OITO CADEIRAS =======================
# A FOGUEIRA DOS SEIS (a praça da Capital, noite de São João): os cinco amigos em volta do fogo; falar com cada um.
m=M(40,26,';'); g=m.g
R(g,0,0,40,2,'X'); R(g,0,0,1,26,'X'); R(g,39,0,1,26,'X'); R(g,0,24,40,2,'X'); R(g,18,24,4,2,',')
R(g,10,7,20,13,','); R(g,18,20,4,4,',')
m.d('fogueiraSJ',19,12,2,2); m.d('bandeirasSJ',4,3,32,1,solid=False)
for (x,y) in [(4,6),(34,6),(4,18),(34,18)]: m.d('barracaSJ',x,y,3,2)
for (x,y) in [(2,10),(37,10),(2,21),(37,21),(8,3),(31,3)]: m.d('arvore',x,y)
m.d('marco',22,21); m.spot(22,21,'O Marco (salvar)',fn='marco4')
m.saida(18,25,4,1,'A Capital (a praça)',ks=['volta6'])
for k,p,x,y in [('caio','caioL',15,11),('duda','dudaA',24,11),('beto','betoA',15,15),('nando','nandoA',24,15),('rafa','rafaA',19,17)]:
    m.npc('am6_'+k,p,x,y,'',rot=[[x,y,'olhar',900,'down']],ks=['amigo6_'+k],cond='am6_'+k)
for i,(x,y) in enumerate([(6,9),(9,20),(30,20),(33,9)]):
    m.npc('quad6_'+str(i),['dancarina','camponesa','passante','velho'][i],x,y,'quadrilha6',rot=[[x,y,'olhar',300,'right'],[x+2,y,'olhar',300,'left']])
m.fim('fogueira6','A praça · a fogueira de São João','reino',[20,22])

# AUREN viva (a avenida das Coroas) — o Salão das Oito Cadeiras no alto
def auren(m,viva):
    g=m.g
    R(g,0,0,64,2,'X'); R(g,0,0,1,40,'X'); R(g,63,0,1,40,'X'); R(g,0,38,64,2,'X'); R(g,30,38,4,2,',')
    R(g,30,14,4,24,','); R(g,4,24,56,3,','); R(g,4,33,56,2,',')
    m.predio(22,2,20,11,'salaoPilares','O Salão das Oito Cadeiras',32,ks=['salao6'],placa='')
    R(g,30,13,4,1,',')
    m.predio(6,16,9,6,'sobradoB','A Estalagem da Coroa Torta',10,ks=['estalagem6'],placa='ESTALAGEM'); R(g,10,22,1,2,',')
    m.predio(48,16,9,6,'loja','O Empório Real',52,ks=['emporio6'],placa='EMPÓRIO',cor='#c8a030'); R(g,52,22,1,2,',')
    m.predio(6,27,9,6,'banco','O Grande Arquivo',10,ks=['arquivo6'],placa='ARQUIVO'); R(g,10,33,1,0,',')
    m.predio(48,27,9,6,'correio','A Casa dos Lobos',52,ks=['lobos6'],placa='')
    m.predio(18,27,8,6,'sobradoB','Casa',None); m.predio(38,27,8,6,'sobradoB','Casa',None)
    m.predio(18,16,8,6,'sobradoB','Casa',None); m.predio(38,16,8,6,'sobradoB','Casa',None)
    m.d('chafariz',26,23,2,2) if False else None
    for (x,y) in [(4,4),(10,4),(50,4),(58,4),(4,13),(59,13),(16,36),(46,36),(4,36),(59,36)]: m.d('arvore',x,y)
    m.d('estatua',27,14,2,2); m.d('estatua',35,14,2,2)
    m.d('marco',34,35); m.spot(34,35,'O Marco (salvar)',fn='marco4')
auren_m=m=M(64,40,';'); auren(m,True)
m.saida(30,39,4,1,'A estrada (voltar ao reino)',ks=['voltaAuren6'])
for i,(p,x,y,f) in enumerate([('passante',20,25,'auren6'),('dama',44,25,'auren6'),('velho',36,34,'auren6'),('crianca',26,34,'auren6'),('loboM',50,25,'lobos6'),('anaoG',14,25,'anoes6'),('elfoG',40,34,'elfos6'),('pescador',8,34,'salgema6')]):
    m.npc('au6_'+str(i),p,x,y,f,rot=[[x,y,'olhar',600,'down'],[x+3,y,'olhar',400,'left']])
m.npc('guardaSalao1','guarda',29,13,'guardaSalao6',rot=[[29,13,'vigiar',900,'down']])
m.npc('guardaSalao2','guarda',34,13,'guardaSalao6',rot=[[34,13,'vigiar',900,'down']])
m.fim('aurenR','Auren · a Avenida das Coroas','reino',[32,36])

# O SALÃO DAS OITO CADEIRAS (dentro): as cadeiras em meia-lua, os Pilares perto das suas
m=M(40,26,'X'); g=m.g
R(g,2,2,36,22,','); R(g,18,24,4,2,',')
cad=[(8,12),(10,8),(15,5),(20,4),(25,5),(30,8),(32,12),(20,14)]
for i,(x,y) in enumerate(cad): m.d('cadeiraP',x,y,solid=True,i=i)
m.d('mesaC',17,9,6,3); m.d('estandartes6',4,2,32,1,solid=False)
m.spot(20,15,'A cadeira do baú',ks=['conselho6'])
for k,p,x,y in [('brann','brannP',9,13),('kaarvo','kaarvoP',11,10),('santa','santaP',15,7),('durgo','durgoP',25,7),('ithrien','ithrienP',30,10),('dobrador','dobradorP',32,14)]:
    m.npc('pil6_'+k,p,x,y,'',rot=[[x,y,'olhar',900,'down']],ks=['pilar6_'+k],cond='pil6')
m.saida(18,25,4,1,'A Avenida das Coroas',para='aurenR',chega=[32,14])
m.fim('salaoC','Auren · o Salão das Oito Cadeiras','salao6',[20,22])

# AUREN PARADA (depois da Calmaria): a mesma cidade, sem fôlego; gente parada no meio do gesto (SOPRAR devolve)
m=M(64,40,';'); auren(m,False)
for i,(x,y) in enumerate([(20,25),(44,25),(36,34),(26,34),(14,25),(40,34),(8,34),(50,34)]):
    m.npc('par6_'+str(i),'parado'+str(i%4),x,y,'',rot=[[x,y,'olhar',9999,'down']],ks=['soprar6_'+str(i)])
m.npc('pp6_1','prendidoC',22,25,'',rot=[[22,25,'vigiar',200,'right'],[28,25,'vigiar',200,'left']],luta='prendidos6')
m.npc('pp6_2','prendidoC',46,22,'',rot=[[46,22,'vigiar',200,'right'],[54,25,'vigiar',200,'left']],luta='prendidos6b')
m.npc('pp6_3','sulP6',16,34,'',rot=[[16,34,'vigiar',200,'right'],[24,34,'vigiar',200,'left']],luta='ventoSul6')
m.npc('pp6_4','prendidoC',36,20,'',rot=[[36,20,'vigiar',200,'right'],[40,22,'vigiar',200,'left']],luta='prendidos6')
m.saida(30,39,4,1,'O Portão do Sul',para='portaoA',chega=[20,4])
m.fim('aurenP','Auren · parada','parado6',[32,14])

# O PORTÃO DO SUL (a fuga): o Arauto espera no arco
m=M(40,28,';'); g=m.g
R(g,0,0,40,2,'X'); R(g,0,0,1,28,'X'); R(g,39,0,1,28,'X'); R(g,0,26,40,2,'X'); R(g,18,0,4,2,',')
R(g,18,2,4,24,','); R(g,6,12,28,3,',')
m.d('arcoPortao6',14,20,12,4); R(g,14,20,5,4,'X'); R(g,21,20,5,4,'X')
for (x,y) in [(4,4),(35,4),(4,22),(35,22),(8,8),(31,8)]: m.d('arvore',x,y)
m.d('marco',24,5); m.spot(24,5,'O Marco (salvar)',fn='marco4')
m.spot(20,19,'O arco do portão',ks=['arauto6'])
m.d('bauTesouro',6,13); m.spot(6,13,'Um baú esquecido na fuga',fn='tesouro_pa1')
m.saida(18,0,4,1,'Auren, parada',para='aurenP',chega=[32,36])
m.npc('pa6_1','prendidoC',10,13,'',rot=[[10,13,'vigiar',200,'right'],[16,13,'vigiar',200,'left']],luta='prendidos6b')
m.fim('portaoA','Auren · o Portão do Sul','parado6',[20,4])

# O CAMPO DOS REFUGIADOS (fora do muro leste da Capital)
m=M(56,36,';'); g=m.g
R(g,0,0,56,1,'X'); R(g,55,0,1,36,'X'); R(g,0,35,56,1,'X'); R(g,0,0,1,36,'X'); R(g,0,16,1,4,',')
R(g,1,16,50,3,','); R(g,26,3,3,30,',')
for i,(x,y) in enumerate([(6,5),(14,5),(34,5),(42,5),(6,24),(14,24),(34,24),(42,24),(6,29),(42,29)]): m.d('tenda6',x,y,4,3)
m.predio(18,4,6,5,'tendaG6','A Enfermaria',21,ks=['enfermaria6'],placa='')
m.predio(32,12,7,4,'tendaG6','A Cozinha do Campo',35,ks=['cozinha6'],placa='')
m.d('fogueiraP',30,21,solid=False); m.d('fogueiraP',12,21,solid=False)
m.d('marco',24,20); m.spot(24,20,'O Marco (salvar)',fn='marco4')
m.spot(50,30,'Atrás das tendas',fn='gato6')
m.saida(0,16,1,4,'A Capital (a Estação)',ks=['voltaCampo6'])
for i,(p,x,y,f,ks) in enumerate([('velho',22,18,'lider6',['campo6']),('lavadeira',10,19,'refug6',['menina6']),('crianca',12,19,'menina6f',['menina6']),('ferreiro',40,18,'refug6',['ferreiro6']),('dama',30,24,'refug6',None),('passante',18,26,'refug6',None),('camponesa',36,9,'refug6',None)]):
    m.npc('rf6_'+str(i),p,x,y,f,rot=[[x,y,'olhar',700,'down']],ks=ks,cond='campo6')
m.npc('betoE6','betoA',24,10,'',rot=[[24,10,'olhar',900,'down']],ks=['beto6e'],cond='campo6')
m.npc('rafa7','rafaA',30,30,'',rot=[[30,30,'olhar',900,'down']],ks=['rafa7'],cond='rafa7')
m.fim('campoR','O Campo dos Refugiados','reino',[2,17])


# O FERRO-VELHO DO 31 (atrás da Garagem): sucata das plantas do 31 que GANHOU VIDA. Criaturas mecânicas capturáveis.
m=M(50,34,','); g=m.g
R(g,0,0,50,2,'X'); R(g,0,0,1,34,'X'); R(g,49,0,1,34,'X'); R(g,0,32,50,2,'X'); R(g,22,32,4,2,',')
for (x,y,w,h) in [(5,5,6,3),(16,4,5,4),(30,5,7,3),(41,6,4,5),(6,14,4,6),(19,13,6,3),(36,14,5,4),(10,24,6,3),(30,23,5,4),(41,24,4,4)]: m.d('sucata6',x,y,w,h)
m.d('carcaca6',23,19,8,3); m.d('guindaste6',44,2,3,4)
m.predio(2,27,7,4,'sobradoB','O barraco do Zé Parafuso',5,ks=['zeParafuso'],placa='')
m.d('marco',27,29); m.spot(27,29,'O Marco (salvar)',fn='marco4')
m.d('bauTesouro',46,30); m.spot(46,30,'Uma caixa de ferramentas',fn='tesouro_fv1')
m.d('bauTesouro',3,3); m.spot(3,3,'Um cofre de ônibus',fn='tesouro_fv2')
m.saida(22,33,4,1,'A Capital (a Garagem)',ks=['voltaFerro'])
m.npc('zeP','velho',10,30,'zeParafuso6',rot=[[10,30,'martelar',800,'left']],ks=['zeParafuso'])
m.npc('fv1','golemSuc4',14,10,'',rot=[[14,10,'vigiar',200,'right'],[26,10,'vigiar',200,'left']],luta='golens4')
m.npc('fv2','aranhaC4',38,11,'',rot=[[38,11,'vigiar',200,'down'],[38,20,'vigiar',200,'up']],luta='aranhas4')
m.npc('fv3','coruja4',8,22,'',rot=[[8,22,'vigiar',200,'right'],[16,20,'vigiar',200,'left']],luta='corujas4')
m.npc('fv4','tatuE4',33,29,'',rot=[[33,29,'vigiar',200,'right'],[43,29,'vigiar',200,'left']],luta='tatus4')
m.npc('fv5','caldeira4',28,17,'',rot=[[28,17,'vigiar',200,'left'],[18,18,'vigiar',200,'right']],luta='caldeiras4')
m.npc('fv6','sentinelaS4',46,18,'',rot=[[46,18,'vigiar',200,'down'],[46,26,'vigiar',200,'up']],luta='mista4')
m.fim('ferroVelho','O Ferro-Velho do 31','reino',[24,30])


# ======================= CAP. 7 — O ARQUIVO DOS NOMES RISCADOS (debaixo de Auren parada) =======================
# FURTIVIDADE: patrulhas de Prendidos; o NINAR (bolso) faz dormir quem estiver a até 6 casas (30 s): passa sem lutar.
m=M(44,30,'X'); g=m.g
R(g,2,2,40,26,','); R(g,20,28,4,2,','); R(g,20,0,4,2,','); R(g,0,13,2,4,',')
for (x,y) in [(5,5),(12,5),(28,5),(35,5),(5,20),(12,20),(28,20),(35,20)]: m.d('estante7',x,y,5,2)
for (x,y) in [(16,12),(24,12),(16,17),(24,17)]: m.d('mesaLeitura7',x,y,4,2)
m.d('balcao7',19,3,6,2); m.spot(21,6,'O balcão de empréstimo',ks=['balcao7'])
m.d('marco',38,26); m.spot(38,26,'O Marco (salvar)',fn='marco4')
m.saida(20,29,4,1,'Auren, parada',ks=['voltaArq7'])
m.saida(20,0,4,1,'As Estantes Infinitas',para='arquivoB',chega=[28,36])
m.saida(0,13,1,4,'A escada dos Porões',para='poroes7',chega=[46,17])
m.npc('aA1','bibliotecarioP',10,15,'',rot=[[10,15,'vigiar',200,'down'],[10,24,'vigiar',200,'up']],luta='leitores7')
m.npc('aA2','bibliotecarioP',33,10,'',rot=[[33,10,'vigiar',200,'right'],[38,16,'vigiar',200,'left']],luta='leitores7')
m.fim('arquivoA','O Grande Arquivo · o Salão de Leitura','arquivo7',[22,26])

m=M(56,40,'X'); g=m.g
R(g,2,2,52,36,','); R(g,26,38,4,2,','); R(g,26,0,4,2,',')
for y in [6,12,18,24,30]:
    for x0 in range(4,52,8):
        if (x0+y)%24!=4: R(g,x0,y,6,2,'X')
for (x,y) in [(4,6),(20,12),(36,18),(12,24),(44,30)]: m.d('estante7',x,y,6,2,solid=False)
for i,(x,y) in enumerate([(5,4),(50,15),(22,33)]): m.d('fichaV7',x,y,solid=False); m.spot(x,y,'Uma ficha caída',fn='ficha7_'+str(i+1))
m.d('bauTesouro',52,4); m.spot(52,4,'Um baú de arquivo',fn='tesouro_ab1')
m.d('marco',30,35); m.spot(30,35,'O Marco (salvar)',fn='marco4')
m.saida(26,39,4,1,'O Salão de Leitura',para='arquivoA',chega=[26,3])
m.spot(27,2,'A porta do Cartório',ks=['portaCart7'])
m.npc('aB1','bibliotecarioP',8,9,'',rot=[[8,9,'vigiar',200,'right'],[22,9,'vigiar',200,'left']],luta='leitores7')
m.npc('aB2','carimbo7',40,15,'',rot=[[40,15,'vigiar',200,'right'],[50,15,'vigiar',200,'left']],luta='carimbos7')
m.npc('aB3','bibliotecarioP',30,21,'',rot=[[30,21,'vigiar',200,'right'],[46,21,'vigiar',200,'left']],luta='leitores7b')
m.npc('aB4','carimbo7',14,27,'',rot=[[14,27,'vigiar',200,'right'],[26,27,'vigiar',200,'left']],luta='carimbos7')
m.npc('aB5','bibliotecarioP',40,33,'',rot=[[40,33,'vigiar',200,'right'],[50,33,'vigiar',200,'left']],luta='leitores7')
m.fim('arquivoB','O Grande Arquivo · as Estantes Infinitas','arquivo7',[28,36])

m=M(40,28,'X'); g=m.g
R(g,2,2,36,24,','); R(g,18,26,4,2,','); R(g,18,0,4,2,','); R(g,38,12,2,4,',')
for (x,y) in [(4,5),(4,11),(4,17),(30,5),(30,17)]: m.d('carteira7',x,y,4,2)
m.d('balcao7',14,8,12,2); m.d('marco',34,23); m.spot(34,23,'O Marco (salvar)',fn='marco4')
m.saida(18,27,4,1,'As Estantes Infinitas',para='arquivoB',chega=[28,4])
m.spot(19,2,'A porta da Escrivaninha',ks=['portaEsc7']); m.spot(37,13,'A porta da Sala dos Nomes',ks=['portaNomes7'])
m.npc('escChefe','escriba',20,11,'escriba7',rot=[[20,11,'ler',900,'down']],ks=['cartorio7'])
m.npc('escLoja','escriba',8,14,'escriba7',rot=[[8,14,'ler',900,'right']],ks=['certidoes7'])
for i,(x,y) in enumerate([(6,8),(6,20),(32,8),(32,20)]): m.npc('esc7_'+str(i),'escriba',x,y,'escriba7',rot=[[x,y,'ler',600,'right'],[x+3,y+1,'ler',400,'left']])
m.fim('arquivoC','O Grande Arquivo · o Cartório Sem Nome','arquivo7',[20,24])

m=M(48,34,'X'); g=m.g
R(g,2,2,44,30,','); R(g,0,14,2,4,',')
for y in [6,14,22]:
    for x0 in [8,20,32]: m.d('gavetas7',x0,y,8,3)
m.d('bauTesouro',44,4); m.spot(44,4,'Uma gaveta trancada',fn='tesouro_ad1')
m.spot(24,29,'A gaveta do fundo',ks=['nomes7'])
m.d('marco',4,28); m.spot(4,28,'O Marco (salvar)',fn='marco4')
m.saida(0,14,1,4,'O Cartório',para='arquivoC',chega=[36,13])
m.npc('aD1','escrivao7',14,11,'',rot=[[14,11,'vigiar',200,'right'],[30,11,'vigiar',200,'left']],luta='escrivaos7')
m.npc('aD2','bibliotecarioP',40,19,'',rot=[[40,19,'vigiar',200,'down'],[40,28,'vigiar',200,'up']],luta='leitores7b')
m.npc('aD3','escrivao7',14,27,'',rot=[[14,27,'vigiar',200,'right'],[22,27,'vigiar',200,'left']],luta='escrivaos7')
m.fim('arquivoD','O Grande Arquivo · a Sala dos Nomes','arquivo7',[3,16])

m=M(34,24,'X'); g=m.g
R(g,2,2,30,20,','); R(g,15,22,4,2,',')
m.predio(11,2,12,6,'escrivaninha7','A Escrivaninha do Tinteiro',17,ks=['tinteiro7'],placa='')
for (x,y) in [(4,4),(27,4),(4,15),(27,15)]: m.d('estante7',x,y,3,2)
m.saida(15,23,4,1,'O Cartório',para='arquivoC',chega=[20,4])
m.fim('arquivoE','O Grande Arquivo · a Escrivaninha do Tinteiro','arquivo7',[17,19])

m=M(50,34,'X'); g=m.g
R(g,2,2,46,30,','); R(g,48,15,2,4,',')
for (x,y,w,h) in [(10,6,4,8),(24,4,3,10),(36,8,5,4),(8,20,8,3),(22,18,4,10),(34,22,6,3),(40,14,2,6)]: R(g,x,y,w,h,'X')
R(g,14,26,8,4,'~'); R(g,28,6,5,3,'~')
for (x,y) in [(5,4),(44,28),(30,30)]: m.d('pilhaPapel7',x,y,2,2)
m.d('bauTesouro',4,30); m.spot(4,30,'Um cofre afogado',fn='tesouro_po1')
m.d('bauTesouro',44,4); m.spot(44,4,'Um baú de contrabando',fn='tesouro_po2')
m.saida(49,15,1,4,'A escada (o Salão de Leitura)',para='arquivoA',chega=[3,15])
m.npc('pr1','tracaG7',20,8,'',rot=[[20,8,'vigiar',200,'right'],[20,15,'vigiar',200,'up']],luta='tracas7')
m.npc('pr2','livroM7',32,16,'',rot=[[32,16,'vigiar',200,'right'],[38,18,'vigiar',200,'left']],luta='livros7')
m.npc('pr3','tracaG7',12,28,'',rot=[[12,28,'vigiar',200,'right'],[6,25,'vigiar',200,'up']],luta='porao7')
m.npc('pr4','livroM7',42,26,'',rot=[[42,26,'vigiar',200,'left'],[36,28,'vigiar',200,'right']],luta='livros7')
m.fim('poroes7','Os Porões de Auren','arquivo7',[46,17])

# ======================= CAP. 8 — A LEGIÃO DO BAÚ (a defesa da Capital) =======================
# OS CAMPOS DE FORA: as fazendas a oeste do muro, por onde a Maré Branca vem. Gente parada no meio da colheita (SOPRAR);
# batedores Prendidos de Ermo vigiando a estrada. No fim, a Ponte Velha e o Porta-Estandarte.
m=M(64,40,';'); g=m.g
R(g,0,0,64,1,'#'); R(g,0,39,64,1,'#'); R(g,0,0,1,40,'#'); R(g,63,0,1,40,'#'); R(g,63,18,1,4,','); R(g,0,18,1,4,',')
trilha([(62,19),(44,19),(40,24),(26,24),(20,19),(1,19)])
trilha([(40,24),(40,34)]); trilha([(26,24),(26,6)])
for (x,y,w,h) in [(4,4,14,6),(30,4,10,8),(46,4,12,8),(4,27,14,8),(46,28,12,6)]: R(g,x,y,w,h,'t')
for (x,y) in [(6,5),(10,5),(14,5),(32,6),(36,6),(48,5),(52,5),(56,5),(6,29),(10,29),(14,29),(48,30),(52,30)]: m.d('canteiro',x,y)
m.predio(44,13,6,4,'celeiro','O celeiro dos Almeida',None); m.predio(30,13,6,5,'sobrado','A casa dos Almeida',None)
m.predio(20,30,6,6,'moinho','O moinho parado',22,ks=['moinho8'],placa='')
m.d('cerca',4,11,14,1); m.d('cerca',46,12,12,1,solid=False); m.d('cerca',4,26,14,1)
for (x,y) in [(2,2),(20,2),(60,2),(2,36),(60,36),(34,36),(58,24),(22,12)]: m.d('arvore',x,y)
m.d('marco',56,21); m.spot(56,21,'O Marco (salvar)',fn='marco4')
m.d('bauTesouro',60,30); m.spot(60,30,'Uma caixa de sementes',fn='tesouro_cf1')
m.d('bauTesouro',3,14); m.spot(3,14,'O cofre do moleiro',fn='tesouro_cf2')
m.spot(26,6,'A torre de vigia velha',ks=['torre8'])
m.saida(63,18,1,4,'A Capital (o portão oeste)',ks=['voltaCampos8'])
m.saida(0,18,1,4,'A Ponte Velha',para='ponte8',chega=[40,13])
for i,(p,x,y) in enumerate([('parado0',8,8),('parado1',12,30),('parado2',34,10),('parado3',50,10),('parado0',24,27),('parado1',52,31)]):
    m.npc('par8_'+str(i),p,x,y,'',rot=[[x,y,'olhar',9999,'down']],ks=['soprar8_'+str(i)])
m.npc('cf1','soldadoP8',36,19,'',rot=[[36,19,'vigiar',200,'right'],[48,19,'vigiar',200,'left']],luta='batedores8')
m.npc('cf2','arqueiroP8',26,15,'',rot=[[26,15,'vigiar',200,'down'],[26,22,'vigiar',200,'up']],luta='arqueiros8')
m.npc('cf3','soldadoP8',10,22,'',rot=[[10,22,'vigiar',200,'right'],[18,22,'vigiar',200,'left']],luta='batedores8b')
m.npc('cf4','lanceiroP8',40,30,'',rot=[[40,30,'vigiar',200,'down'],[40,34,'vigiar',200,'up']],luta='lanceiros8')
m.npc('cf5','arqueiroP8',52,25,'',rot=[[52,25,'vigiar',200,'right'],[58,27,'vigiar',200,'left']],luta='mista8')
m.fim('campos8','Os Campos de Fora','campos8',[61,20])

# A PONTE VELHA: o rio de fora do muro; do outro lado, a estrada branca por onde a Maré vem
m=M(44,28,';'); g=m.g
R(g,0,0,44,1,'#'); R(g,0,27,44,1,'#'); R(g,0,0,1,28,'#'); R(g,43,0,1,28,'#'); R(g,43,12,1,4,',')
for y in range(1,27): R(g,17+int(round(math.sin(y/4))),y,7,1,'~')
R(g,14,12,16,3,'.'); trilha([(30,13),(42,13)]); trilha([(2,13),(14,13)])
for (x,y) in [(4,4),(8,22),(34,4),(38,22),(30,20),(4,18)]: m.d('arvore',x,y)
m.d('estandartes6',6,9,3,2)
m.d('marco',38,16); m.spot(38,16,'O Marco (salvar)',fn='marco4')
m.spot(21,13,'O meio da ponte',ks=['estandarte8'])
m.spot(3,13,'A estrada branca',ks=['horizonte8'])
m.saida(43,12,1,4,'Os Campos de Fora',para='campos8',chega=[2,19])
m.npc('pv1','lanceiroP8',34,9,'',rot=[[34,9,'vigiar',200,'right'],[40,9,'vigiar',200,'left']],luta='lanceiros8')
m.npc('pv2','soldadoP8',34,19,'',rot=[[34,19,'vigiar',200,'right'],[40,19,'vigiar',200,'left']],luta='batedores8b')
m.fim('ponte8','A Ponte Velha','campos8',[40,13])

# ======================= CAP. 9 — O CÉU FECHADO (as ilhas de nuvem do Norte e a torre da Gaiola) =======================
# O céu é '~' (não se anda); as ilhas são nuvem firme (',' e ';'). As CORRENTES DE VENTO pararam: SOPRAR uma corrente
# faz ela voltar a correr e leva você até o outro lado (m.vento; o validador segue as correntes como segue os espelhos).
def ilha(g,cx,cy,rx,ry,ch=','):
    for y in range(cy-ry,cy+ry+1):
        for x in range(cx-rx,cx+rx+1):
            if ((x-cx)/(rx+0.5))**2+((y-cy)/(ry+0.5))**2<=1 and 0<=y<len(g) and 0<=x<len(g[0]): g[y][x]=ch
m=M(48,32,'~'); g=m.g
ilha(g,24,17,17,10); ilha(g,24,17,12,6,';'); ilha(g,40,8,5,3); R(g,34,10,4,2,'.')
for (x,y) in [(14,12),(32,22),(20,24),(28,11),(42,7)]: m.d('nuvem9',x,y,solid=False)
m.d('cataVento9',18,14); m.d('estatua',30,13)
m.spot(10,17,'A Gaia (voar)',ks=['voar9'])
m.d('marco',27,20); m.spot(27,20,'O Marco (salvar)',fn='marco4')
m.d('bauTesouro',43,8); m.spot(43,8,'Um baú preso na nuvem',fn='tesouro_ca1')
m.vento('a1',38,17,'ceuB',8,20,'Uma corrente de vento parada (leste)')
for i,(x,y) in enumerate([(16,20),(26,14),(34,20)]): m.npc('ave9_'+str(i),'aveParada9',x,y,'',rot=[[x,y,'olhar',9999,'down']],ks=['soprar9_'+str(i)])
m.npc('ca1','aveP9',20,17,'',rot=[[20,17,'vigiar',200,'right'],[30,17,'vigiar',200,'left']],luta='andorinhas9')
m.npc('ca2','gradeViva9',32,24,'',rot=[[32,24,'vigiar',200,'right'],[36,20,'vigiar',200,'up']],luta='grades9')
m.fim('ceuA','O Céu do Norte · a Ilha do Pouso','ceu9',[12,17])

m=M(60,40,'~'); g=m.g
ilha(g,8,20,7,6); ilha(g,28,10,8,5); ilha(g,28,30,9,6); ilha(g,51,20,8,8); ilha(g,28,30,5,3,';'); ilha(g,51,20,4,4,';')
R(g,11,25,13,2,'.')
for (x,y) in [(5,16),(30,8),(24,33),(52,15),(46,24)]: m.d('nuvem9',x,y,solid=False)
m.d('cataVento9',26,27); m.d('cataVento9',30,9)
m.d('marco',6,23); m.spot(6,23,'O Marco (salvar)',fn='marco4')
m.d('bauTesouro',33,8); m.spot(33,8,'Um baú de penas',fn='tesouro_cb1')
m.d('bauTesouro',22,33); m.spot(22,33,'Um baú de pedra-vento',fn='tesouro_cb2')
m.vento('a1r',3,20,'ceuA',36,17,'A corrente de volta (a Ilha do Pouso)')
m.vento('b1',12,16,'ceuB',22,11,'Uma corrente de vento parada (norte)')
m.vento('b1r',21,10,'ceuB',11,17,'A corrente de volta')
m.vento('b2',35,11,'ceuB',45,17,'Uma corrente de vento parada (a ilha da torre)')
m.vento('b3',36,30,'ceuB',45,23,'A corrente grande (a ilha da torre)')
m.vento('b4',44,20,'ceuB',13,20,'A corrente de volta (a ilha da chegada)')
m.saida(50,12,3,1,'A Torre da Gaiola',para='torre9',chega=[20,36])
m.spot(34,30,'O ninho no fim da ilha',ks=['aveTrovao9'])
for i,(x,y) in enumerate([(26,12),(24,29),(32,32)]): m.npc('ave9_'+str(i+3),'aveParada9',x,y,'',rot=[[x,y,'olhar',9999,'down']],ks=['soprar9_'+str(i+3)])
m.npc('cb1','aveP9',28,8,'',rot=[[28,8,'vigiar',200,'right'],[33,11,'vigiar',200,'left']],luta='andorinhas9b')
m.npc('cb2','nuvemP9',26,31,'',rot=[[26,31,'vigiar',200,'right'],[31,28,'vigiar',200,'left']],luta='nuvens9')
m.npc('cb3','gradeViva9',52,25,'',rot=[[52,25,'vigiar',200,'left'],[48,22,'vigiar',200,'up']],luta='grades9b')
m.npc('cb4','nuvemP9',54,23,'',rot=[[54,23,'vigiar',200,'up'],[54,17,'vigiar',200,'down']],luta='mista9')
m.fim('ceuB','O Céu do Norte · as Ilhas Soltas','ceu9',[8,20])

# A TORRE DA GAIOLA: uma escada em zigue-zague no ar, presa por correntes, até a plataforma do topo
m=M(40,40,'~'); g=m.g
R(g,8,34,24,3,','); R(g,18,37,4,3,','); R(g,27,24,5,10,','); R(g,8,24,24,2,','); R(g,8,14,5,10,','); R(g,8,14,24,2,','); R(g,27,6,5,8,','); R(g,8,2,24,4,',')
for (x,y) in [(16,30),(22,20),(18,10)]: m.d('nuvem9',x,y,solid=False)
m.d('marco',29,27); m.spot(29,27,'O Marco (salvar)',fn='marco4')
m.d('bauTesouro',9,17); m.spot(10,18,'Um cofre de latão',fn='tesouro_tg1')
m.d('gaiola9',16,1,8,3)
m.spot(20,4,'O topo da torre',ks=['sino9','gaiola9'])
m.saida(18,39,4,1,'As Ilhas Soltas',para='ceuB',chega=[51,13])
m.npc('tg1','gradeViva9',28,33,'',rot=[[28,33,'vigiar',200,'left'],[30,26,'vigiar',200,'down']],luta='grades9b')
m.npc('tg2','aveP9',10,22,'',rot=[[10,22,'vigiar',200,'up'],[10,16,'vigiar',200,'down']],luta='andorinhas9b')
m.npc('tg3','nuvemP9',29,12,'',rot=[[29,12,'vigiar',200,'down'],[29,8,'vigiar',200,'up']],luta='mista9')
m.fim('torre9','O Céu do Norte · a Torre da Gaiola','ceu9',[20,35])

# ======================= validação =======================
def andavel(c): return c not in SOLID and c!='X'
ok=True
for nome,d in MAPAS.items():
    rows=d['rows']; W=d['w']; H=d['h']
    assert all(len(r)==W for r in rows), nome
    sx,sy=d['chega']; assert andavel(rows[sy][sx]), (nome,'chegada',rows[sy][sx])
    vis={(sx,sy)}; q=collections.deque([(sx,sy)])
    for e in d.get('espelhos',[])+d.get('ventos',[]):
        if e['para']!=nome: assert andavel(MAPAS[e['para']]['rows'][e['ty']][e['tx']]) if e['para'] in MAPAS else True, (nome,'espelho',e)
    while True:
        while q:
            x,y=q.popleft()
            for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
                a,b=x+dx,y+dy
                if 0<=a<W and 0<=b<H and (a,b) not in vis and andavel(rows[b][a]): vis.add((a,b)); q.append((a,b))
        novo=False
        for e in d.get('espelhos',[])+d.get('ventos',[]):
            if e['para']==nome and (e['x'],e['y']) in vis and (e['tx'],e['ty']) not in vis:
                assert andavel(rows[e['ty']][e['tx']]),(nome,'espelho destino',e); vis.add((e['tx'],e['ty'])); q.append((e['tx'],e['ty'])); novo=True
        if not novo: break
    def perto(x,y,w=1):
        for i in range(w):
            for dx,dy in ((0,1),(0,-1),(1,0),(-1,0),(0,0)):
                if (x+i+dx,y+dy) in vis: return True
        return False
    for s in d['spots']:
        if not perto(s['x'],s['y'],s.get('w',1)): print('ERRO',nome,'spot',s['nome']); ok=False
    for s in d['saidas']:
        if not any((s['x']+i,s['y']+j) in vis for i in range(s['w']) for j in range(s['h'])): print('ERRO',nome,'saida',s['nome']); ok=False
    for n in d['npcs']:
        if not (andavel(rows[n['y']][n['x']]) and (n['x'],n['y']) in vis): print('ERRO',nome,'npc',n['id'],rows[n['y']][n['x']]); ok=False
        for r in n.get('rot',[]):
            if (r[0],r[1]) not in vis: print('ERRO',nome,'rotina',n['id'],r); ok=False
    for p in d['pr']:
        if p['porta'] is not None and (p['porta'],p['y']+p['h']) not in vis: print('ERRO',nome,'porta',p['nome']); ok=False
    for s in d['saidas']:
        if s.get('para'):
            dd=MAPAS[s['para']]; cx,cy=s['chega']
            if not andavel(dd['rows'][cy][cx]): print('ERRO',nome,'chega em sólido',s['para'],cx,cy,dd['rows'][cy][cx]); ok=False
    print(nome, W,'x',H, 'alcançáveis', len(vis))
if not ok: sys.exit(1)
open('/home/claude/rpg4/src/t4_reino_mapas.js','w').write('// gerado por rpg4/mapas/mapas4.py — NÃO editar à mão\nObject.assign(CIDADES12, '+json.dumps(MAPAS,ensure_ascii=False,separators=(',',':'))+');\n')
# prévia
try:
    from PIL import Image, ImageDraw
    COR={'X':(60,50,60),'h':(110,140,60),'v':(90,80,110),'B':(80,60,56),'L':(255,90,30),'T':(30,80,30),'k':(230,236,244),'g':(170,210,235),'q':(90,170,190),',':(150,144,160),';':(90,140,72),'t':(140,106,72),'p':(196,184,160),'=':(110,100,110),'.':(154,112,72),'~':(58,100,150),'#':(120,120,130),'X':(60,50,60),'r':(80,70,70),'W':(230,200,80),'s':(224,212,176)}
    for nome,d in MAPAS.items():
        im=Image.new('RGB',(d['w']*6,d['h']*6)); dr=ImageDraw.Draw(im)
        for y,row in enumerate(d['rows']):
            for x,c in enumerate(row): dr.rectangle([x*6,y*6,x*6+5,y*6+5],fill=COR.get(c,(255,0,255)))
        for p in d['pr']: dr.rectangle([p['x']*6,p['y']*6,(p['x']+p['w'])*6-1,(p['y']+p['h'])*6-1],outline=(255,255,255))
        for n in d['npcs']: dr.rectangle([n['x']*6+1,n['y']*6+1,n['x']*6+4,n['y']*6+4],fill=(255,60,60))
        for s in d['saidas']: dr.rectangle([s['x']*6,s['y']*6,(s['x']+s['w'])*6-1,(s['y']+s['h'])*6-1],outline=(0,255,255))
        im.save('/home/claude/rpg4/mapas/prev_'+nome+'.png')
except Exception as e: print('sem prévia',e)
