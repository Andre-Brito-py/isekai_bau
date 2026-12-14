# Mapas das CIDADES exploráveis (T3 v13). Auren (Bairro Baixo + Avenida do Festival) vem dos mapas da T2 (fonte2/maps/cap3maps.py),
# com mudanças da T3; Salgema, Fundo-de-Forja e o Ninho do Norte são novos. Validados aqui (larguras, alcance) e exportados para
# src/t3_cidades12_mapas.js.
import json, math, collections
def grid(w,h,ch): return [[ch]*w for _ in range(h)]
def R(g,x,y,w,h,ch):
    for j in range(h):
        for i in range(w):
            if 0<=y+j<len(g) and 0<=x+i<len(g[0]): g[y+j][x+i]=ch
SOLID=set('X#~TLrW')
MAPAS={}
def fim(nome, g, d):
    d['rows']=[''.join(r) for r in g]; d['w']=len(g[0]); d['h']=len(g); MAPAS[nome]=d
# ======================= AUREN: BAIRRO BAIXO (44x30) =======================
g=grid(44,30,',')
prA=[]
def predio(g,L,x,y,w,h,estilo,nome='',porta=None,k=None,placa=''):
    R(g,x,y,w,h,'X'); L.append(dict(x=x,y=y,w=w,h=h,e=estilo,nome=nome,porta=porta,k=k,placa=placa))
predio(g,prA,0,0,5,10,'casaA','Casa',None)
predio(g,prA,6,0,6,9,'papelaria','Papelaria Pena & Fuligem',8,'papelaria','PAPELARIA')
predio(g,prA,13,0,7,8,'casaB','Sobrado',None)
predio(g,prA,21,0,8,11,'estalagem','Estalagem do Pavio Torto',25,'estalagem','ESTALAGEM')
predio(g,prA,31,0,4,9,'torre','O campanário',32,'sino','')
predio(g,prA,37,0,7,10,'casaA','Casa',None)
for x,h in [(5,9),(12,8),(20,8),(29,8),(30,8),(35,8),(36,8)]: R(g,x,0,1,h,'X')
predio(g,prA,24,15,10,4,'quarteirao','Casas de costas',None)
def topo_au(x): return 25+int(round(math.sin(x/6+2)*1.1))
for x in range(44):
    t=topo_au(x); g[t-1][x]='#'
    for y in range(t,30): g[y][x]='~'
R(g,8,13,9,7,';'); R(g,0,17,2,3,'t')
deco=[]
for p in [[5,12],[19,11],[36,12],[11,22],[31,21],[40,20]]: g[p[1]][p[0]]='W'; deco.append(dict(k='poste',x=p[0],y=p[1]))
for p in [[12,13],[22,22],[38,17],[3,21]]: g[p[1]][p[0]]='W'; deco.append(dict(k='arvore',x=p[0],y=p[1]))
for i,(fx,fy) in enumerate([[9,16],[14,16],[17,12]]):
    R(g,fx,fy,3,1,'W'); deco.append(dict(k='barraca',x=fx,y=fy,w=3,v=i))
deco.append(dict(k='bueiro',x=6,y=22)); deco.append(dict(k='marco',x=3,y=13)); g[13][3]='W'
deco.append(dict(k='cartaz',x=14,y=7))
spots=[dict(x=9,y=16,w=3,ks=['loja','mercado'],nome='Feira do Bairro Baixo'),dict(x=14,y=16,w=3,ks=['loja','mercado'],nome='Feira do Bairro Baixo'),
  dict(x=17,y=12,w=3,ks=['loja','mercado'],nome='Barraca de frascos'),
  dict(x=3,y=13,w=1,fn='marco',nome='O Marco (salvar)'),dict(x=6,y=22,w=1,fn='bueiro',nome='A grade do bueiro'),dict(x=14,y=7,w=1,fn='cartaz',nome='Cartaz na parede')]
saidas=[dict(x=0,y=17,w=1,h=3,ks=['volta'],nome='Estrada de Auren (sair)'),dict(x=43,y=13,w=1,h=4,para='avenida',chega=[1,15],nome='Avenida do Festival')]
for (x,y) in [(43,13),(43,14),(43,15),(43,16)]: g[y][x]=','
npcs=[dict(id='tico',x=32,y=12,rot=[[32,9,'limpar',500,'up'],[34,10,'olhar',300,'down'],[38,12,'contar',400,'right']],p='tico',falas='tico'),dict(id='feir1',x=10,y=17,rot=[[10,17,'vender',900,'down'],[9,17,'arrumar',300,'up']],casa=1,p='feira',falas='feira',ks=['loja','mercado']),dict(id='feir2',x=15,y=17,rot=[[15,17,'vender',800,'down'],[16,17,'arrumar',300,'up']],casa=1,p='feira2',falas='feira',ks=['loja','mercado']),
  dict(id='velha',x=3,y=15,rot=[[3,15,'olhar',400,'right'],[7,20,'varrer',600,'left'],[4,19,'sentar',500,'down']],casa=1,p='velha',falas='baixo'),dict(id='crianca',x=13,y=15,p='crianca',falas='crianca',rot=[[11,15,'brincar',300,'down'],[16,19,'brincar',300,'down'],[20,14,'olhar',200,'left']],casa=1),
  dict(id='lavadeira',x=34,y=22,rot=[[34,22,'varal',500,'up'],[30,22,'olhar',300,'down'],[27,22,'varal',400,'up']],casa=1,p='lavadeira',falas='baixo'),dict(id='guarda',x=41,y=13,rot=[[41,13,'vigiar',900,'left'],[41,17,'vigiar',400,'left']],p='guarda',falas='guarda'),
  dict(id='poeta',x=14,y=20,rot=[[14,20,'ler',600,'down'],[19,21,'olhar',400,'right']],casa=1,p='poeta',falas='poeta'),dict(id='passante',x=20,y=13,p='passante',falas='baixo',rot=[[19,13,'olhar',200,'left'],[27,13,'olhar',200,'right'],[36,19,'conversar',300,'up'],[22,20,'olhar',200,'down']],casa=1)]
fim('baixo',g,dict(nm='Auren · Bairro Baixo',tema='auren',pr=prA,deco=deco,spots=spots,saidas=saidas,npcs=npcs,chega=[1,18]))
# ======================= AUREN: AVENIDA DO FESTIVAL (52x28) =======================
g=grid(52,28,',')
prB=[]
for x,w in [(1,7),(9,7),(35,7),(43,7)]: predio(g,prB,x,0,w,7,'palacete','Palacete',None)
for x,w in [(0,1),(8,1),(16,4),(32,3),(42,1),(50,2)]: R(g,x,0,w,6,'X')
predio(g,prB,16,0,4,6,'casaB','Casa da Guarda',None); predio(g,prB,32,0,3,6,'casaB','Casa',None)
predio(g,prB,20,0,12,6,'palacio','O Palácio da Lanterna',26,'palacio','')
R(g,20,6,12,2,'.')
R(g,0,22,52,4,';'); R(g,0,26,52,2,'#')
deco=[]
for x in (2,10,41,49): g[10][x]='W'; deco.append(dict(k='arvore',x=x,y=10))
for x in (2,10,18,34,42,50): g[20][x]='W'; deco.append(dict(k='arvore',x=x,y=20))
for x in (6,14,37,45): g[10][x]='W'; deco.append(dict(k='poste',x=x,y=10))
for x in (6,14,22,30,38,46): g[20][x]='W'; deco.append(dict(k='poste',x=x,y=20))
for i,(bx_,by) in enumerate([[3,13],[40,13],[45,13],[12,17],[36,17],[44,17]]): R(g,bx_,by,3,1,'W'); deco.append(dict(k='barraca',x=bx_,y=by,w=3,v=i+3))
for x in (6,14,22,30,38,46): g[23][x]='W'; deco.append(dict(k='canteiro',x=x,y=23))
deco.append(dict(k='quadro',x=24,y=12)); g[12][24]='W'
deco.append(dict(k='lanternaGrande',x=26,y=9)); g[9][26]='W'
spots=[dict(x=26,y=5,w=1,ks=['aud','salao'],nome='O Palácio da Lanterna'),dict(x=25,y=5,w=1,ks=['aud','salao'],nome='O Palácio da Lanterna'),dict(x=27,y=5,w=1,ks=['aud','salao'],nome='O Palácio da Lanterna'),
  dict(x=24,y=12,w=1,ks=['rua','ouvir'],nome='Quadro de avisos da Coroa'),dict(x=26,y=9,w=1,fn='lanterna',nome='A Lanterna da praça'),
  dict(x=3,y=13,w=3,fn='pastel',nome='Pastel de festa'),dict(x=40,y=13,w=3,ks=['loja','mercado'],nome='Mercado da Avenida'),dict(x=45,y=13,w=3,ks=['loja','mercado'],nome='Mercado da Avenida')]
saidas=[dict(x=0,y=14,w=1,h=2,para='baixo',chega=[42,14],nome='Bairro Baixo'),dict(x=51,y=13,w=1,h=4,fn='largo',nome='Largo do Hospital')]
npcs=[dict(id='pregoeiro',x=23,y=13,rot=[[23,13,'pregar',600,'down'],[23,13,'olhar',200,'up']],casa=1,p='pregoeiro',falas='pregoeiro',ks=['rua','ouvir']),dict(id='g1',x=24,y=7,rot=[[24,7,'vigiar',900,'down']],p='guarda',falas='guardaPal'),dict(id='g2',x=28,y=7,rot=[[28,7,'vigiar',900,'down']],p='guarda',falas='guardaPal'),
  dict(id='pasteleira',x=4,y=14,rot=[[4,14,'vender',900,'down'],[6,14,'arrumar',300,'up']],casa=1,p='feira2',falas='pastel'),dict(id='dama',x=31,y=15,p='dama',falas='avenida',rot=[[29,15,'olhar',300,'left'],[36,15,'olhar',300,'right'],[33,22,'sentar',500,'down']],casa=1),
  dict(id='rapaz',x=18,y=18,p='passante',falas='avenida',rot=[[16,18,'olhar',200,'left'],[30,18,'olhar',200,'right'],[26,11,'olhar',400,'up']],casa=1),dict(id='iolanda',x=40,y=15,rot=[[40,15,'olhar',400,'up'],[44,15,'ler',400,'down']],casa=1,p='iolanda',falas='iolanda'),
  dict(id='velho2',x=10,y=24,rot=[[10,24,'sentar',800,'down'],[18,24,'olhar',300,'up']],casa=1,p='velha',falas='avenida'),dict(id='vendedor',x=41,y=14,rot=[[41,14,'vender',900,'down'],[42,14,'arrumar',300,'up']],casa=1,p='feira',falas='feira',ks=['loja','mercado'])]
fim('avenida',g,dict(nm='Auren · Avenida do Festival',tema='auren',pr=prB,deco=deco,spots=spots,saidas=saidas,npcs=npcs,chega=[1,15]))
# ======================= SALGEMA (42x26) — a costa do sal =======================
g=grid(42,26,'s')
for y in range(26):
    praia=30+int(round(math.sin(y/3)*1.5))
    for x in range(praia,42): g[y][x]='~'
R(g,0,0,42,3,'r'); R(g,0,23,42,3,'~')
R(g,0,8,30,3,','); R(g,12,3,3,20,',')
prC=[]
predio(g,prC,2,3,7,5,'santuario','O Santuário do Sal',5,'santuario','SANTUÁRIO')
predio(g,prC,16,3,6,5,'casaSal','Casa de pescador',None); predio(g,prC,23,3,5,5,'casaSal','Casa de pescador',None)
predio(g,prC,2,13,6,5,'casaSal','Casa de pescador',None); predio(g,prC,16,13,6,4,'armazem','Armazém de sal',None)
R(g,28,11,12,2,'.'); R(g,38,9,2,6,'.')
predio(g,prC,33,2,4,6,'farol','O Farol',34,'farol','')
R(g,31,2,8,7,'r'); R(g,33,2,4,6,'X'); R(g,34,8,1,1,'.'); R(g,29,9,9,1,'.')
deco=[]
for p in [[10,7],[22,11],[13,18],[27,8]]: g[p[1]][p[0]]='W'; deco.append(dict(k='poste',x=p[0],y=p[1]))
for i,(bx_,by) in enumerate([[18,9],[23,9]]): R(g,bx_,by,3,1,'W'); deco.append(dict(k='barraca',x=bx_,y=by,w=3,v=6+i))
for p in [[4,20],[9,21],[24,19]]: g[p[1]][p[0]]='W'; deco.append(dict(k='barco',x=p[0],y=p[1]))
deco.append(dict(k='redes',x=6,y=11)); g[11][6]='W'
spots=[dict(x=5,y=7,w=1,ks=['bencao'],nome='O Santuário do Sal'),dict(x=18,y=9,w=3,ks=['porto'],nome='Mercado do porto'),dict(x=23,y=9,w=3,ks=['porto'],nome='Mercado do porto'),
  dict(x=39,y=12,w=1,ks=['mar'],nome='A ponta do cais'),dict(x=34,y=7,w=1,fn='farol',nome='O Farol')]
saidas=[dict(x=0,y=8,w=1,h=3,ks=['volta'],nome='Voltar pelo Vão')]
npcs=[dict(id='santa',x=5,y=9,rot=[[5,9,'rezar',900,'down'],[8,9,'olhar',300,'right']],p='santa',falas='santa',ks=['bencao']),dict(id='bento',x=35,y=9,rot=[[35,9,'olhar',500,'right'],[38,10,'pescar',600,'right']],p='bento',falas='bento'),dict(id='pesc1',x=30,y=12,rot=[[30,12,'pescar',800,'down'],[36,11,'olhar',300,'right']],casa=1,p='pescador',falas='salgema'),
  dict(id='crianca2',x=14,y=15,p='crianca',falas='salgemaC',rot=[[13,12,'brincar',300,'down'],[13,20,'brincar',300,'down'],[9,20,'olhar',200,'down']],casa=1),dict(id='peixeira',x=19,y=10,rot=[[19,10,'vender',900,'down'],[24,10,'arrumar',300,'up']],casa=1,p='feira2',falas='salgema',ks=['porto']),dict(id='velhoSal',x=8,y=12,rot=[[8,12,'remendar',900,'down'],[10,12,'olhar',200,'right']],casa=1,p='velha',falas='salgema')]
fim('salgema',g,dict(nm='Salgema',tema='salgema',pr=prC,deco=deco,spots=spots,saidas=saidas,npcs=npcs,chega=[1,9]))
# ======================= FUNDO-DE-FORJA (40x24) — o salão debaixo da montanha =======================
g=grid(40,24,'B')
R(g,0,0,40,4,'r'); R(g,0,0,2,24,'r'); R(g,38,0,2,24,'r'); R(g,0,22,40,2,'r')
for x in range(2,38):
    y=13+int(round(math.sin(x/4)*1.0))
    if x not in (11,12,27,28): g[y][x]='L'
prD=[]
predio(g,prD,15,3,10,5,'forjaMae','A Forja-Mãe',20,'forjaMae','')
predio(g,prD,4,4,7,4,'oficinaAnao','Oficina de ferro',7,'ferro','FERRO')
predio(g,prD,29,4,7,4,'casaAnao','Salão dos Mestres',32,'mestres','MESTRES')
predio(g,prD,5,16,6,4,'casaAnao','Casa de anão',None); predio(g,prD,29,16,6,4,'casaAnao','Casa de anão',None)
deco=[]
for p in [[13,9],[26,9],[13,18],[26,18]]: g[p[1]][p[0]]='W'; deco.append(dict(k='braseiro',x=p[0],y=p[1]))
deco.append(dict(k='pedraVesper',x=33,y=10)); g[10][33]='W'; g[10][34]='W'
deco.append(dict(k='bigorna',x=20,y=10)); g[10][20]='W'
spots=[dict(x=20,y=7,w=1,ks=['forja'],nome='A Forja-Mãe'),dict(x=19,y=7,w=1,ks=['forja'],nome='A Forja-Mãe'),dict(x=21,y=7,w=1,ks=['forja'],nome='A Forja-Mãe'),
  dict(x=7,y=7,w=1,ks=['ferro'],nome='Oficina de ferro'),dict(x=33,y=10,w=2,ks=['tumulo'],nome='A pedra do Vesper'),dict(x=20,y=10,w=1,fn='bigorna',nome='A bigorna velha'),
  dict(x=32,y=7,w=1,fn='mestres',nome='Salão dos Mestres')]
saidas=[dict(x=2,y=19,w=2,h=3,ks=['volta'],nome='Voltar pelo Vão')]
npcs=[dict(id='durgo',x=21,y=10,rot=[[21,10,'martelar',600,'left'],[22,8,'olhar',300,'up']],p='durgo',falas='durgo',ks=['forja']),dict(id='hilda',x=8,y=9,rot=[[8,9,'martelar',500,'up'],[11,9,'olhar',300,'right']],p='hilda',falas='hilda'),dict(id='anao1',x=17,y=17,p='anao',falas='anao',rot=[[14,17,'carregar',200,'left'],[25,17,'carregar',200,'right'],[19,20,'olhar',200,'down']]),
  dict(id='anao2',x=30,y=11,rot=[[30,11,'olhar',300,'up'],[33,11,'rezar',500,'up']],p='anao2',falas='anao'),dict(id='anao3',x=24,y=20,rot=[[24,20,'varrer',500,'left'],[18,20,'varrer',400,'right']],p='anao3',falas='anao')]
fim('forja',g,dict(nm='Fundo-de-Forja',tema='forja',pr=prD,deco=deco,spots=spots,saidas=saidas,npcs=npcs,chega=[4,20]))
# ======================= O NINHO DO NORTE (38x24) — a montanha dos dragões =======================
g=grid(38,24,'B')
R(g,0,0,38,5,'r'); R(g,0,0,2,24,'r'); R(g,36,0,2,24,'r'); R(g,0,22,38,2,'r')
for (cx,cy,r) in [(9,10,2),(28,10,2),(18,18,2)]:
    for y in range(cy-r,cy+r+1):
        for x in range(cx-r-1,cx+r+2): g[y][x]='n'
for x in range(3,35):
    y=15+int(round(math.sin(x/3)*0.8))
    if x not in (17,18,19): g[y][x]='L'
prE=[]
deco=[dict(k='juiz',x=13,y=0,w=12,h=5)]
deco.append(dict(k='pedraQuente',x=18,y=8)); g[8][18]='W'; g[8][19]='W'
for p in [[5,7],[32,7],[5,19],[32,19]]: g[p[1]][p[0]]='W'; deco.append(dict(k='cristal',x=p[0],y=p[1]))
spots=[dict(x=18,y=8,w=2,ks=['calor'],nome='A pedra quente'),dict(x=16,y=4,w=6,ks=['juiz'],nome='O Juiz (ouvir)')]
saidas=[dict(x=2,y=20,w=2,h=2,ks=['volta'],nome='Voltar pelo Vão')]
npcs=[dict(id='sarca',x=28,y=13,p='sarca',falas='sarca'),dict(id='drag1',x=9,y=13,p='dragaoP',falas='dragao'),dict(id='drag2',x=14,y=19,p='dragaoP2',falas='dragao')]
fim('ninho',g,dict(nm='O Ninho do Norte',tema='ninho',pr=prE,deco=deco,spots=spots,saidas=saidas,npcs=npcs,chega=[4,20]))
# ======================= A COPA DE VIDRO (40x26) — a cidade dos elfos, nas árvores de cristal (T3 v17) =======================
g=grid(40,26,';')
deco=[]
def arv(x,y,v=0):
    if 0<=y<26 and 0<=x<40 and g[y][x] in ';t': g[y][x]='W'; deco.append(dict(k='arvoreVidro',x=x,y=y,v=v))
# trilhas de areia de cristal
for x in range(2,38): g[12][x]='t'
for y in range(2,24): g[y][19]='t'; g[y][20]='t'
for x in range(2,9): g[22][x]='t'
for y in range(12,23): g[y][3]='t'
for x in range(20,36): g[7][x]='t'
# o riacho (água de vidro) cortando de cima para baixo, com uma ponte na trilha
for y in range(0,26):
    x=29+int(round(math.sin(y/3)*1.2))
    if y not in (12,7): g[y][x]='~'
# bordas: árvores de vidro (saídas: Orla no canto de baixo à esquerda, Bosque Fosco em cima no meio, a leste a clareira)
for x in range(0,40,2):
    if x not in (18,20): arv(x,0,x%3)
    if x>8: arv(x,25,(x+1)%3)
for y in range(1,25,2):
    arv(0,y,y%3)
    if y not in (11,13): arv(39,y,(y+2)%3)
prF=[]
predio(g,prF,13,2,11,5,'salaoVidro','O Conselho da Copa',19,'conselho','')
predio(g,prF,33,1,4,6,'torreVidro','A torre da Sentinela',34,'torre','')
predio(g,prF,4,3,6,4,'casaVidro','Casa',None)
predio(g,prF,4,15,6,4,'casaVidro','Casa',None)
predio(g,prF,31,15,6,4,'casaVidro','Casa',33,'casaElfo','')
predio(g,prF,23,17,5,4,'casaVidro','Casa',None)
for p in [[10,9],[27,10],[15,19],[33,22],[8,7],[24,4]]: arv(p[0],p[1],(p[0]+p[1])%3)
g[14][20]='W'; deco.append(dict(k='fonteVidro',x=19,y=14,w=2)); g[14][19]='W'
deco.append(dict(k='barraca',x=10,y=13,w=3,v=6)); deco.append(dict(k='barraca',x=14,y=13,w=3,v=3))
for (x,y) in [(9,11),(16,11),(24,11),(11,21),(35,11)]: deco.append(dict(k='musgoLuz',x=x,y=y))
spots=[dict(x=10,y=13,w=3,ks=['mercado'],nome='Mercado de Orvalho'),dict(x=14,y=13,w=3,ks=['mercado'],nome='Mercado de Orvalho'),
  dict(x=19,y=14,w=2,ks=['fonte'],nome='A fonte de vidro'),dict(x=34,y=6,w=1,fn='torreVidro',nome='A torre da Sentinela')]
saidas=[dict(x=19,y=0,w=2,h=1,ks=['rota'],nome='O Bosque Fosco'),dict(x=0,y=21,w=1,h=3,ks=['volta'],nome='A Orla (voltar)'),dict(x=39,y=11,w=1,h=3,ks=['clareira'],nome='A clareira do leste')]
npcs=[dict(id='oriel',x=21,y=8,rot=[[21,8,'olhar',500,'down'],[17,8,'ler',400,'down']],p='oriel',falas='oriel',ks=['conselho']),
  dict(id='sael',x=4,y=21,rot=[[4,21,'vigiar',600,'left'],[6,22,'olhar',300,'down']],p='sael',falas='sael',ks=['sael']),
  dict(id='elfo1',x=12,y=14,rot=[[12,14,'vender',600,'up']],p='elfo1',falas='elfo'),
  dict(id='elfo2',x=25,y=12,rot=[[25,12,'olhar',300,'up'],[34,12,'varrer',400,'left'],[22,9,'ler',300,'up']],p='elfo2',falas='elfo'),
  dict(id='elfo3',x=8,y=19,rot=[[8,19,'olhar',400,'right'],[14,22,'rezar',500,'up']],p='elfo3',falas='elfo',casa=True),
  dict(id='elfoC',x=22,y=15,rot=[[22,15,'brincar',300,'down'],[17,16,'brincar',300,'left']],p='elfoC',falas='elfoC')]
fim('copa',g,dict(nm='A Copa de Vidro',tema='vidro',pr=prF,deco=deco,spots=spots,saidas=saidas,npcs=npcs,chega=[2,22]))
# ======================= A CASA DO BAÚ por dentro (30x20) — T3 v19 =======================
g=grid(30,20,'.')
deco=[]
for x in range(30):
    g[0][x]='#'; g[1][x]='#'; g[19][x]='#'
for y in range(20): g[y][0]='#'; g[y][29]='#'
for x in range(30): g[9][x]='#'
for x in (5,6,17,18,23,24): g[9][x]='.'
for y in range(2,9): g[y][10]='#'; g[y][19]='#'
for y in range(10,19): g[y][9]='#'; g[y][20]='#'
for y in (13,14): g[y][9]='.'; g[y][20]='.'
g[19][14]='.'; g[19][15]='.'
def D(k,x,y,w=1,h=1,solid=True,**kw):
    if solid:
        for yy in range(y-h+1,y+1):
            for xx in range(x,x+w): g[yy][xx]='W'
    o=dict(k=k,x=x,y=y,w=w); o.update(kw); deco.append(o)
# quarto da Lume (cima, esquerda)
D('camaEstrelas',2,4,3,2); D('lampadas',6,2,3,1); D('janelaEstrela',4,1,2,1,solid=False); D('livrosLume',8,6,1,2); D('tapeteLume',3,7,1,1,solid=False)
# varanda e escada (cima, meio)
D('parapeito',11,2,8,1); D('vaso',11,4); D('vaso',18,4); D('escada',12,7,2,2); D('rede',16,5,2,1)
# quarto do casal (cima, direita)
D('camaCasal',23,5,4,3); D('criado',22,3); D('criado',27,3); D('guardaRoupa',20,2,2,1); D('janela',24,1,2,1,solid=False); D('cadeiraBalanco',27,7)
# cozinha (baixo, esquerda)
D('fogao',2,10,2,1); D('armario',2,18,3,1); D('barris',7,11,1,2); D('mesinha',3,15,3,1); D('panelas',1,13)
# sala (baixo, meio)
D('estante',10,10,2,1); D('lareira',13,10,3,1); D('quadro',17,1,2,1,solid=False); D('mesa',14,15,2,1); D('cadeira',13,15); D('cadeira',16,15); D('vaso',19,18)
# o canto do baú (baixo, direita)
D('prateleira',21,10,2,1); D('mesaGrim',25,10,3,1); D('camaTampa',23,16,3,2); D('bauPequeno',28,17)
spots=[dict(x=23,y=5,w=4,ks=['dormir'],nome='A cama do casal'),dict(x=23,y=16,w=3,ks=['dormir'],nome='A cama-tampa'),dict(x=10,y=10,w=2,ks=['lemb'],nome='A estante das lembranças'),
  dict(x=25,y=10,w=3,ks=['grim'],nome='A mesa do Grimório'),dict(x=20,y=2,w=2,ks=['equip'],nome='O guarda-roupa'),dict(x=14,y=15,w=2,ks=['form'],nome='A mesa da sala'),
  dict(x=21,y=10,w=2,fn='prateleira19',nome='A prateleira da esquerda'),dict(x=2,y=4,w=3,fn='camaEstrelas19',nome='A cama de estrelas'),dict(x=6,y=2,w=3,fn='lampadas19',nome='As lâmpadas da Lume'),
  dict(x=13,y=10,w=3,fn='lareira19',nome='A lareira'),dict(x=2,y=10,w=2,fn='fogao19',nome='O fogão'),dict(x=11,y=2,w=8,fn='varanda19',nome='A varanda'),dict(x=12,y=7,w=2,ks=['formas6'],nome='A escada'),dict(x=28,y=17,w=1,ks=['salvar'],nome='O bauzinho')]
saidas=[dict(x=14,y=19,w=2,h=1,ks=['sair'],nome='A porta-boca (sair)')]
npcs=[dict(id='lumeC',x=5,y=6,rot=[[5,6,'ler',500,'down'],[14,12,'olhar',400,'up'],[5,12,'mexer',300,'up'],[16,4,'olhar',300,'up']],p='lume',falas='lumeCasa',ks=['lume'])]
fim('casaBau',g,dict(nm='A Casa do Baú',tema='casa',pr=[],deco=deco,spots=spots,saidas=saidas,npcs=npcs,chega=[14,18],tapetes=[[12,12,6,4,'#8a2a3a'],[22,14,5,4,'#5a3a6a'],[2,6,4,2,'#6a5aa8'],[22,6,6,2,'#7a3a2a']]))
# ======================= validação =======================
def andavel(c): return c not in SOLID and c!='X' and c!='n'
for nome,d in MAPAS.items():
    rows=d['rows']; W=d['w']; H=d['h']
    assert all(len(r)==W for r in rows), nome
    sx,sy=d['chega']; assert andavel(rows[sy][sx]), (nome,'chegada',rows[sy][sx])
    vis={(sx,sy)}; q=collections.deque([(sx,sy)])
    while q:
        x,y=q.popleft()
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            a,b=x+dx,y+dy
            if 0<=a<W and 0<=b<H and (a,b) not in vis and andavel(rows[b][a]): vis.add((a,b)); q.append((a,b))
    def perto(x,y,w=1):   # alguma casa vizinha alcançável (para usar)
        for i in range(w):
            for dx,dy in ((0,1),(0,-1),(1,0),(-1,0),(0,0)):
                if (x+i+dx,y+dy) in vis: return True
        return False
    for s in d['spots']: assert perto(s['x'],s['y'],s.get('w',1)), (nome,'spot',s['nome'])
    for s in d['saidas']: assert any((s['x']+i,s['y']+j) in vis for i in range(s['w']) for j in range(s['h'])), (nome,'saida',s['nome'])
    for n in d['npcs']: assert andavel(rows[n['y']][n['x']]) and perto(n['x'],n['y']), (nome,'npc',n['id'],rows[n['y']][n['x']])
    for n in d['npcs']:
        for r in n.get('rot',[]): assert (r[0],r[1]) in vis, (nome,'rotina',n['id'],r)
    for p in d['pr']:
        if p['porta'] is not None: assert (p['porta'],p['y']+p['h']) in vis, (nome,'porta',p['nome'])
    print(nome, W,'x',H, 'alcançáveis', len(vis))
open('/home/claude/rpg3/src/t3_cidades12_mapas.js','w').write('// gerado por arte_ia/../cidades/mapas12.py — NÃO editar à mão\nconst CIDADES12 = '+json.dumps(MAPAS,ensure_ascii=False,separators=(',',':'))+';\n')
