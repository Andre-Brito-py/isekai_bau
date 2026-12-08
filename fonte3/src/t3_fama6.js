// ================= A FAMA DO DOMÍNIO DO BAÚ (pedido do usuário: "essas invenções têm que ser vistas como impressionantes,
// tanto pelos moradores quanto pelo pessoal de fora, chamando atenção para os domínios do baú").
//  - FAMA = invenções prontas (0-8). Cada ponto traz FORASTEIROS ao vale (mercador, aprendiz da Guilda, bardo, sábio da
//    Torre, medidor da Coroa, caravaneira do Sul, filho de nobre), que passam o dia EM VOLTA DAS INVENÇÕES de boca aberta
//    ("!" e "?" em cima da cabeça) e falam do que viram e do que se diz lá fora.
//  - Os MORADORES ganham falas de ORGULHO para cada invenção (o que os de fora disseram, o que eles mesmos acham).
//  - Cada cena de invenção ganha a reação de fora (Auren, a estrada, a Coroa).
//  - EVENTOS DE FAMA (de manhã): 2 = os APRENDIZES DE AUREN (estudos -1 dia); 4 = a PROPOSTA DA GUILDA (ensinar / vender /
//    recusar); 6 = a CARTA DA COROA ("toda invenção feita em terra do reino pertence ao reino") e a resposta do vale: a
//    bandeira no portão e a placa nova, "DOMÍNIO DO BAÚ". Sementes do Cerco (Cap. 7).

const nomeDom6 = () => G.flags.nomeDom6 || 'Domínio do Baú';
const DOM6 = t => String(t).split('{{DOM}}').join(nomeDom6()).split('{{DOMU}}').join(nomeDom6().toUpperCase());
const fama6 = () => Object.keys((G.flags.ofic6 || { feitos: {} }).feitos).length;
const estrelas6 = () => { const f = fama6(); return '*'.repeat(Math.ceil(f / 2)) + '.'.repeat(4 - Math.ceil(f / 2)); };
const REINOS6 = {
  auren: { nm: 'Auren, a Coroa', d: 'A capital das lanternas. A Guilda, a Torre, a Coroa e o Chanceler. Brilha, cobra e mede tudo com corda.' },
  salgema: { nm: 'Salgema', d: 'A cidade-santuário do sal, na costa, onde a Santa (Irmã Celeste) cura cidades. Gente de barco, sal e concha.' },
  vidro: { nm: 'A Floresta de Vidro', d: 'O reino élfico de árvores de cristal onde nenhuma chama entra. A Sentinela de Mil Anos vigia a fronteira.' },
  forja: { nm: 'Fundo-de-Forja', d: 'O reino anão debaixo da montanha, do Mestre Durgo, o Martelo que fez a Coroa. Ninguém lá gosta de ser segundo.' },
  norte: { nm: 'O Norte', d: 'A montanha dos dragões e a tundra do Lobo do Inverno. Respeitam força e palavra cumprida.' },
  sul: { nm: 'As Caravanas do Sul', d: 'Desertos, rotas e mercadores que vão a todo lugar e contam tudo a todo mundo.' }
};
const rel6 = () => (G.flags.rel6 = G.flags.rel6 || { auren: 0, salgema: 0, vidro: 0, forja: 0, norte: 0, sul: 0 });
function mudaRel6(o) { const R = rel6(); for (const [k, v] of Object.entries(o)) R[k] = Math.max(-3, Math.min(3, (R[k] || 0) + v)); }
const REL_INV6 = { lente: { vidro: 1, salgema: 1 }, roda: { sul: 1 }, engrenagem: { forja: 1, vidro: -1 }, buzina: { norte: 1 }, radio: { salgema: 1, auren: 1 }, bateria: { forja: -1, norte: 1 }, letreiro: { auren: 1, sul: 1 }, estrada: { sul: 1, auren: -1 } };
const OPINIAO6 = {
  auren: ['Em Auren ninguém fala do vale.', 'Em Auren, o vale é "aquele baú do cartaz".', 'Em Auren, metade admira e metade mede.', 'Auren copia o que pode e cobiça o que não pode.', 'Auren manda aprendiz, carta e espião. Na mesma semana.', 'Em Auren, as crianças brincam de ônibus e os nobres perguntam o preço.', 'Auren fala do {{DOM}} como fala de um reino vizinho.'],
  salgema: ['Salgema nunca ouviu falar.', 'Em Salgema, falam de uma luz que não apaga no vento.', 'Os barqueiros de Salgema querem conchas e pedra-luz.', 'Salgema chama o vale de "o porto sem mar".', 'A Santa pergunta pelo vale nas orações.', 'Salgema abriria as portas sem pedir nada.', 'Em Salgema, o baú já tem uma vela acesa no santuário.'],
  vidro: ['A Floresta não sabe que o vale existe.', 'A Floresta desconfia de quem faz máquina.', 'Os elfos acham as engrenagens rudes e a luz bonita.', 'A Sentinela mandou um vigia escrever relatório.', 'A Floresta deixaria o baú passar pela fronteira.', 'A Sentinela quer ver de perto.', 'Na Floresta de Vidro, o baú é chamado "o que acende sem queimar".'],
  forja: ['Fundo-de-Forja não liga para vilarejo.', 'Os anões riem do "moinho de madeira".', 'Os anões dizem que vocês roubaram o fogo deles.', 'Em Fundo-de-Forja, querem medir forças com a Oficina.', 'Os anões respeitam a forja azul. A contragosto.', 'O Martelo perguntou o nome do mordomo.', 'Fundo-de-Forja trataria o vale como um igual.'],
  norte: ['O Norte não desce a montanha por vilarejo.', 'No Norte, falam do baú que carrega um dragão.', 'O Lobo levantou as orelhas para a trompa.', 'O Norte respeita quem fica forte sem brigar.', 'Os dragões dizem que o ouro está bem guardado.', 'O Norte atenderia a trompa do vale.', 'No Norte, cantam o baú junto com os Sopros.'],
  sul: ['As caravanas passam longe.', 'As caravanas começaram a parar no vale.', 'O vale está em vermelho nos mapas do Sul.', 'O Sul conta do {{DOM}} em toda feira.', 'As caravanas trazem coisa de longe só para o vale.', 'O Sul chamaria o baú de rei, se ele deixasse.', 'No Sul, "baú" virou sinônimo de "lugar seguro".']
};
async function telaReinos6() {
  const R = rel6(), ks = Object.keys(REINOS6), barra = v => ['---', '--', '-', '·', '+', '++', '+++'][v + 3];
  const ops = ks.map(k => ({ label: REINOS6[k].nm, right: barra(R[k] || 0), d: REINOS6[k].d + ' — ' + OPINIAO6[k][Math.max(0, Math.min(6, (R[k] || 0) + 3 + (fama6() >= 4 && !(R[k] < 0) ? 1 : 0)))] }));
  await list({ x: -OXW() + Math.max(6, (W - 230) / 2), y: 40, w: 230, title: 'Os reinos lá fora (fama ' + estrelas6() + ')', items: ops, desc: n => ops[n] && DOM6(ops[n].d), descY: 170 });
}
const diasInv6 = k => Math.max(1, INV6[k].dias - (G.flags.aprendizes6 ? 1 : 0));

// ---------- os forasteiros ----------
const FORA6 = [
  { k: 'f6mercador', nome: 'Mercador de Auren', min: 1, casa: 3, pele: '#d8a878', cab: '#3a2a1a', corte: 'curto', bigode: '#3a2a1a', roupa: '#8a3a2a', roupa2: '#c8a050', colete: true, chapeu: 'palha', voz: 300,
    L: ['Eu vendo lampião há vinte anos. Vim aqui para ver se era verdade. — É verdade. Eu vou mudar de ramo.', 'Em Auren já tem fila na porta da Guilda perguntando "onde fica o Vale do Baú". Eu digo. Cobro, mas digo.', 'Uma carroça que não pula na pedra! Eu perdi três jarros de vinho na vida por causa de pedra. TRÊS.'] },
  { k: 'f6aprendiz', nome: 'Aprendiz da Guilda', min: 2, casa: 4, pele: '#f0c8a0', cab: '#c8783a', corte: 'rabo', roupa: '#4a5a8a', calca: '#2a2a3a', voz: 640,
    L: ['O meu mestre na Guilda diz que isto aqui é impossível. Eu desenhei o moinho e mandei para ele. Ele não respondeu mais.', 'Dentes que conversam com dentes. Eu escrevi isso na parede do meu quarto.', 'Eu andei três dias para ver uma roda de água. Valeu cada passo. Eu vou andar três dias de volta só para contar.'] },
  { k: 'f6salgema', reino: 'salgema', nome: 'Salineira de Salgema', min: 3, casa: 2, pele: '#c8906a', cab: '#f0f0f0', corte: 'tranca', roupa: '#e8e8e0', xale: '#5a8ab0', voz: 620,
    L: ['Na Salgema a gente fala com concha desde menina. Mas as nossas só devolvem o barulho do mar. A de vocês devolve GENTE. A Irmã Celeste vai querer ver.', 'Uma luz que não apaga com vento de mar! Os nossos faroleiros choram toda noite de tempestade. Eu vou levar uma pedra dessas nem que seja no dente.', 'A Santa cura cidades com sal. Vocês curam a noite com pedra. Eu acho que ela vai gostar de vocês. Ela gosta de quem cuida de muita gente ao mesmo tempo.'] },
  { k: 'f6elfo', reino: 'vidro', nome: 'Vigia da Floresta de Vidro', min: 4, casa: 3, pele: '#e8e0d0', cab: '#d8e8f0', corte: 'longo', roupa: '#4a7a6a', roupa2: '#c8e8e0', sorriso: false, voz: 700,
    L: ['Na Floresta de Vidro nenhuma chama entra. Fogo racha as árvores. — Uma luz sem fogo. A Sentinela mandou eu ver se era verdade. Ela nunca erra; o meu relatório também não pode errar.', 'As engrenagens de vocês mordem a madeira. Isso me incomoda. A pedra-luz não morde nada. Isso me incomoda MAIS, porque eu gostei.', 'Mil anos a Sentinela vigia a fronteira. Ela nunca pediu para ver nada de perto. Ela pediu para ver isto.'] },
  { k: 'f6anao', reino: 'forja', nome: 'Ferreiro de Fundo-de-Forja', min: 5, casa: 4, pele: '#b8805a', cab: '#8a3a1a', corte: 'curto', barba: 'longa', roupa: '#5a4a3a', roupa2: '#8a8a90', colete: true, voz: 160,
    L: ['O Mestre Durgo fez a Coroa de Auren. NÓS fazemos as coisas que os reis usam. — Nós não fazemos faísca azul. Ainda. Eu vim ver por quê.', 'Moinho de dente. Hm. Hm-hm. Quem fez os dentes? Um MORDOMO? — Eu quero conhecer esse mordomo. Eu quero brigar com esse mordomo. Depois eu quero beber com ele.', 'Em Fundo-de-Forja dizem que o {{DOM}} roubou o fogo dos anões. Eu digo que ninguém rouba fogo: ou acende ou não acende. Vocês acenderam.'] },
  { k: 'f6norte', reino: 'norte', nome: 'Caçador do Norte', min: 6, casa: 5, pele: '#e8d0c0', cab: '#c8c8c8', corte: 'rabo', barba: 'curta', roupa: '#8a8a9a', roupa2: '#e8e8f0', voz: 220,
    L: ['A trompa de vocês subiu a montanha com o vento. Lá em cima, o Lobo levantou as orelhas. Ele não levanta as orelhas para nada.', 'No Norte a gente respeita quem é forte. Mas um lugar que fica forte SEM brigar... isso a gente não sabia que existia.', 'Os dragões do Ninho mandam dizer que o ouro está bem guardado. Eu não sei o que isso quer dizer. Eles disseram que o senhor sabe.'] },
  { k: 'f6bardo', nome: 'Bardo de Passagem', min: 3, casa: 5, pele: '#e0b890', cab: '#e8c870', corte: 'longo', roupa: '#6a3a8a', roupa2: '#e8c050', chapeu: 'boina', voz: 560,
    L: ['Eu tinha uma balada do baú que engolia dragões. Agora preciso de outra: a do baú que ensina pedra a acender.', '"No vale do baú, a noite não tem medo / a luz não queima, a roda não tem segredo." — Ainda tá ruim. Vou melhorar.', 'Em toda taverna daqui até o mar, quando alguém fala de luz sem fogo, alguém responde: "ah, isso é coisa do {{DOM}}".'] },
  { k: 'f6sabio', nome: 'Sábio da Torre de Auren', min: 4, casa: 6, pele: '#c89870', cab: '#e8e8e8', corte: 'curto', barba: 'longa', roupa: '#2a3a5a', roupa2: '#c8c8d8', velho: true, oculos: true, ferramenta: 'cajado', voz: 180,
    L: ['A Torre levou duzentos anos para entender a pólvora de vela. Vocês fizeram um moinho que pensa em uma semana. — Eu não sei se fico feliz ou com medo. As duas.', 'Uma concha que repete a voz de outra concha a três dias de distância. Os magos da Torre chamam isso de "milagre". O seu pessoal chama de "terça-feira".', 'Eu pedi para estudar na Oficina. A professora me fez fazer uma prova. Eu tirei sete. O Juvenal entortou o sete.'] },
  { k: 'f6medidor', nome: 'Medidor da Coroa', min: 5, casa: 7, pele: '#e8c0a0', cab: '#1a1a1a', corte: 'curto', roupa: '#2a3a7a', roupa2: '#e8d070', calca: '#1a1a2a', chapeu: 'boina', ferramenta: 'cajado', sorriso: false, voz: 260,
    L: ['...Quarenta e dois passos de estrada. Lisa. Sem buraco. — Não fale comigo. Eu estou medindo.', 'A Coroa quer saber quantas rodas, quantas luzes, quantos dentes. Eu anoto. Eu não opino. — ...É muito bonito. Isso eu não anoto.', 'Eu meço tudo com a corda. A corda não sabe medir uma luz que não tremula.'] },
  { k: 'f6caravana', nome: 'Caravaneira do Sul', min: 6, casa: 8, pele: '#8a5a3a', cab: '#1a1a1a', corte: 'tranca', roupa: '#c8783a', xale: '#e8c050', voz: 600,
    L: ['Lá no Sul ninguém fala "o vale". Falam "o {{DOM}}", como quem fala de um reino. Eu vim ver o rei. Ele é uma caixa. Eu adorei.', 'Trouxe sal, seda e um mapa onde o seu vale não existe. Vou levar de volta um mapa onde ele existe EM VERMELHO.', 'A trompa de vocês se ouve do vau do rio. Os meus camelos param para ouvir. Camelo não para por nada.'] },
  { k: 'f6nobre', nome: 'Filho de Nobre de Auren', min: 7, casa: 9, pele: '#f0d0b0', cab: '#e8d090', corte: 'curto', roupa: '#e8e8f0', roupa2: '#8a2a3a', colete: true, voz: 480,
    L: ['Meu pai tem um castelo com quarenta velas por corredor. Eu prefiro uma rua de vocês. Não conta para ele.', 'Eu vim comprar uma pedra-luz para o meu quarto. A Madame Pavio disse que NÃO é desses Pavios e me vendeu uma vela. Eu nem sei o que aconteceu.', 'Em Auren as crianças brincam de "ônibus": uma vai na frente fazendo FOOOM e as outras vão atrás. Eu brinquei. Eu tenho dezenove anos.'] }
];
for (const D of FORA6) { D.f6 = true; D.rot = h => h < 7 || h >= 21 ? ['casa', 'casa'] : h < 18 ? ['maravilha6', 'olhar'] : ['fogo', 'sentado']; WHO[D.k] = { name: () => D.nome, portrait: () => retrato5(D), voice: () => sfx(D.voz < 400 ? 'blipLow' : 'blip', D.voz), col: '#e8e0f8' }; }
{ const _mn6 = vmMontarNPCs; vmMontarNPCs = function () {
  _mn6.apply(this, arguments);
  const f = fama6(); if (!f || !VM.npcs) return;
  for (const D of FORA6) if (f >= D.min) { const n = { k: D.k, nome: D.nome, def: D, casa: D.casa, x: 0, y: 0, dir: [0, 1], cam: [], espera: ri5(30, 120), sumiu: false, f: 0 }; const [lug, some] = vmAgenda(n); const [tx, ty] = vmLugarTile(n, lug); n.x = tx * 16 + 8; n.y = ty * 16 + 12; n.sumiu = !!some; n.lug = lug; VM.npcs.push(n); }
}; }
// os pontos de "boca aberta": em volta de cada invenção
{ const _vc6f = vmConstruir; vmConstruir = function () {
  _vc6f.apply(this, arguments);
  const P = []; if (G.flags.oficina6) P.push([51, 9], [50, 10], [52, 10]);
  if (temInv6('engrenagem')) P.push([36, 26], [37, 25], [35, 27]);
  if (temInv6('roda')) P.push([20, 22], [19, 23]);
  if (temInv6('estrada')) P.push([22, 25], [21, 27], [23, 23]);
  if (temInv6('lente') && typeof LAMP5 !== 'undefined') for (const [x, y] of LAMP5.slice(0, 3)) P.push([x + 1, y]);
  if (temInv6('buzina')) P.push([25, 26], [28, 25]);
  if (temInv6('bateria')) P.push([28, 22], [30, 22]);
  VMLUG.maravilha6 = P.length ? P : VMLUG.praca;
}; }
{ const _vs6f = vmAssinatura; vmAssinatura = function () { return _vs6f.apply(this, arguments) + '|fa' + fama6() + (G.flags.dominio6 ? 'D' : ''); }; }
// os de fora não param de se espantar: "!" e "?" bem mais vezes, e olham para a invenção mais perto
{ const _vd6f = vmDesenha; vmDesenha = function (t) {
  if (VM.npcs) for (const n of VM.npcs) if (n.def && n.def.f6 && n.ativ === 'olhar' && !n.anda && (!n.bolha || n.bolha.t <= 0) && Math.random() < 0.012) n.bolha = { t: 70, s: ['!', '!', '?', '♥', '!'][Math.floor(Math.random() * 5)] };
  return _vd6f.apply(this, arguments);
}; }

// ---------- o orgulho dos moradores (uma fala nova por invenção, antes das outras) ----------
const ORGULHO6 = {
  lente: { afonso: 'Um mercador de Auren ficou PARADO na frente do lampião a noite inteira. Eu levei sopa para ele. Ele comeu olhando para a luz.', cotinha: 'Sabe o que disseram em Auren? Que aqui a noite tem MEDO da gente. Fui eu que espalhei. Mas é verdade.', juvenal: 'Eu pintei o poste do lampião de azul. O Osvaldo disse que não precisava. Precisava. É um poste de luz que não precisa de ninguém: merece ser bonito.' },
  roda: { josue: 'Uma carroça de Auren veio buscar peixe e voltou de mãos vazias. O homem só queria olhar a roda. Eu dei peixe de graça. Ele nem viu.', zelia: 'A roda do Zacarias não sujou a minha roupa no varal. Carroça que não espirra lama! É o fim do mundo. Um fim bom.' },
  engrenagem: { quirino: 'Na minha vida inteira, o rio só levava coisa embora. Agora ele trabalha para a gente. Eu fico olhando e penso: o que mais a gente achou que era só assim, e não é?', marieta: 'A farinha do moinho é tão fina que o pão cresce sozinho. Eu mandei um pão para Auren. Voltou uma carta perguntando "COMO".', tonico: 'O moinho é o meu lugar preferido. Eu conto as voltas. Eu cheguei em trezentos. O mordomo disse que eu errei uma.' },
  buzina: { lurdinha: 'Quando a trompa toca, os de fora pulam. Os daqui só levantam a cabeça e sorriem. É assim que se sabe quem é do vale.', dita: 'Eu varro a estrada e escuto a trompa. Dá vontade de varrer mais rápido. Dá vontade de ser maior.' },
  radio: { fia: 'Uma curandeira de Auren falou comigo pela concha. Perguntou do unguento de sapo. Eu disse que é segredo. Mas eu disse com orgulho.', cotinha: 'A concha! Eu falo com a minha prima de Auren toda manhã! A fofoca agora chega fresca! Isso é a maior invenção da HISTÓRIA.' },
  bateria: { lurdinha: 'A Rita me deixou segurar a lâmina de faísca. Ela estalou. Eu gritei. A Rita riu. A RITA RIU.', severino: 'As cabras não chegam perto da forja azul. Eu também não. Mas os de fora ficam lá, de queixo caído, até a Rita mandar embora.' },
  letreiro: { tonico: 'Eu sei ler "BAÚ" e "VALE". E "COM ACENTO". A professora disse que eu sou o primeiro da turma. A turma é eu e uma galinha.', quirino: 'Escreveram as minhas histórias na cartilha. Agora elas vão para longe sem mim. É estranho. É bonito. Coisa de avô.' },
  estrada: { afonso: 'Os de fora chegam pela estrada nova e a primeira coisa que perguntam é "onde fica a cozinha do Afonso". Eu fiquei famoso de tabela. Aceito.', zacarias: 'Teve gente de Auren pedindo para fazer uma estrada igual lá. Eu disse que ensino. A estrada é do vale, mas o saber é de quem quiser.', juvenal: 'Eu pintei a faixa do meio da estrada. Reta. A única coisa reta que eu pintei além do número 1. — A Coroa mandou medir. Mediram a minha faixa. Está perfeita.' }
};
{ const _fm6 = falaMorador5; falaMorador5 = function (k) {
  const D = FORA6.find(q => q.k === k); if (D) { const s = (G.flags.f6vistos = G.flags.f6vistos || {}); const L = D.L.map((t, i) => [t, i]).filter(([, i]) => !s[k + i]); const [t, i] = (L.length ? L : D.L.map((t, i) => [t, i]))[Math.floor(Math.random() * (L.length || D.L.length))]; s[k + i] = 1; return DOM6(t); }
  const vis = (G.flags.org6 = G.flags.org6 || {});
  for (const inv of ORD6) if (temInv6(inv) && ORGULHO6[inv] && ORGULHO6[inv][k] && !vis[inv + k]) { vis[inv + k] = 1; return ORGULHO6[inv][k]; }
  return _fm6.apply(this, arguments);
}; }

// ---------- a reação de fora nas cenas de invenção ----------
const FORA_INV6 = {
  lente: [['* Na primeira noite de pedra-luz, uma carroça de Auren para no portão. O cocheiro desce, tira o chapéu e fica olhando os postes. Não entra. Só olha. Depois vai embora devagar, olhando para trás.']],
  roda: [['* Um mercador de passagem oferece CEM cobres pela roda. O Zacarias diz que não vende. O mercador oferece duzentos. O Zacarias diz que ensina. O mercador não sabe o que fazer com isso.']],
  engrenagem: [['* Em uma semana, gente de três vilas vem ver a roda do rio. Fazem fila na margem. O mordomo cobra silêncio na fila. Ninguém discute com o mordomo.']],
  buzina: [['* Dizem que em Auren, a meio dia de viagem, um guarda da muralha ouviu a trompa e tocou o sino da cidade achando que era ataque. A Coroa mandou perguntar o que era. A Ofélia respondeu por carta: "É o vale dizendo bom dia."']],
  radio: [['* No mesmo dia, a notícia da concha chega à Torre de Auren. Pela concha. Os magos da Torre ficam três horas discutindo se aquilo é magia. A Neide responde: "É educação."']],
  bateria: [['* Ferreiros de Auren aparecem na forja com a desculpa de "comprar prego". Ficam a tarde inteira olhando a faísca azul. Compram um prego cada um.']],
  letreiro: [['* Uma cartilha do vale aparece numa escola de Auren. Ninguém sabe como chegou lá. Na primeira página, alguém escreveu: "BAÚ se escreve com acento." As crianças de Auren agora também escrevem.']],
  estrada: [['* A estrada vira o caminho mais usado da região. Os mapas de Auren ganham um traço novo, e no fim do traço alguém escreve, sem saber de onde veio o nome: "DOMÍNIO DO BAÚ".']]
};
for (const k in FORA_INV6) if (FALA_INV6[k]) FALA_INV6[k].push(...FORA_INV6[k]);
{ const _ci6 = cenaInvencao6; cenaInvencao6 = async function (k) { await _ci6.apply(this, arguments); if (REL_INV6[k]) mudaRel6(REL_INV6[k]); if (VM.npcs && VMG.solido && VMG.solido[VMH - 1]) vmMontarNPCs(); }; }

// ---------- os EVENTOS DE FAMA (de manhã, depois do descanso) ----------
{ const _ds6f = descansar3; descansar3 = async function () {
  const r = await _ds6f.apply(this, arguments);
  const F = G.flags, f = fama6();
  if (f >= 2 && !F.aprendizes6) { F.aprendizes6 = true; await eventoAprendizes6(); }
  else if (f >= 4 && !F.guilda6) { F.guilda6 = true; await eventoGuilda6(); }
  else if (f >= 6 && !F.dominio6) { F.dominio6 = true; await eventoCoroa6(); }
  if (VM.npcs && VMG.solido && VMG.solido[VMH - 1]) vmMontarNPCs(); salvar3(); return r;
}; }
async function eventoAprendizes6() {
  cena3(t => bgVale3(t, 'manha'), [atorEu(100, 176), atorLume3(134, 172), { x: 176, y: 178, img: t => grande5(pessoa5(FORA6[1], 0, 'f', 'sentado')) }]); await fadeIn(14);
  await say('* De manhã, três jovens de capa de viagem estão sentados na porta da Oficina do 31. Dormiram ali. Um deles ainda segura um desenho do moinho, borrado de orvalho.');
  await say('Senhor... baú. A gente é da Guilda de Auren. Aprendiz. — A gente veio sem permissão. O mestre disse que se a gente viesse, não precisava voltar.', 'f6aprendiz');
  await say('A gente quer aprender. Varrer o chão, carregar tora, qualquer coisa. Só deixa a gente olhar.', 'f6aprendiz');
  await say('* A Profª Neide aparece com uma prancheta. Ela já tinha três fichas de matrícula prontas.', 'n');
  await say('Nome, idade, de onde veio e por que quer estudar. — E não se senta no banco do motorista.', 'neide');
  await say('[OS APRENDIZES DE AUREN: agora sobra mão na oficina. Todo estudo novo leva 1 dia a menos. — E a Guilda de Auren acabou de perder três aprendizes para um baú. Isso vai ter volta.]', 'sis');
  await fadeOut(12);
}
async function eventoGuilda6() {
  cena3(t => bgVale3(t, 'manha'), [atorEu(100, 176), atorLume3(134, 172), { x: 180, y: 178, img: t => grande5(pessoa5(FORA6[0], 0, 'f', 'sentado')) }]); await fadeIn(14);
  await say('* Uma carruagem com o brasão da Guilda de Auren sobe a estrada. Dela desce um homem gordo, de anéis em todos os dedos, que cumprimenta o baú com uma reverência um pouco longa demais.');
  await say('Mestre-de-Guilda Ambrósio Vidal. Ao seu dispor. — Vou ser direto, que eu sou comerciante: a Guilda quer o SEGREDO. A pedra-luz e o moinho. Quatrocentos cobres. Hoje. Em ouro.', 'f6mercador');
  await say('[É muito dinheiro. É também a primeira vez que alguém de Auren chama o vale de "o senhor" e não de "aquele baú".]', 'sis');
  const r = await escolhaD20('* O que o vale responde?', [{ curto: 'Ensinar de graça', txt: 'Quem quiser aprender, que venha.' }, { curto: 'Vender por 400', txt: 'Leva o segredo e deixa o ouro.' }, { curto: 'Recusar', txt: 'O que é do vale fica no vale.' }], 'n');
  if (r.i === 0) { F6set('ensina'); mudaRel6({ salgema: 1, vidro: 1, forja: 1, sul: 1, norte: 1, auren: -1 }); await say('Não está à venda. Está à disposição. — Quem quiser aprender, vem pela estrada. A Neide matricula. O Zacarias ensina.', 'me'); await say('...O senhor está me dizendo que vai DAR o que a Guilda guarda há duzentos anos?', 'f6mercador'); await say('Eu estou dizendo que o que é bom anda. Igual ônibus.', 'me'); await say('[ESCOLHA: ENSINAR. Mais gente de fora vem aprender e paga em material: todo dia +1 ferro e +1 couro na porta da oficina. A Guilda fica sem o monopólio. Há quem ame isso. Há quem odeie.]', 'sis'); }
  else if (r.i === 1) { F6set('vende'); mudaRel6({ auren: 2, forja: -1, sul: 1 }); G.cobres3 = (G.cobres3 || 0) + 400; await say('Fechado. Leva o desenho. O Osvaldo explica o resto.', 'me'); await say('* O Ambrósio sai sorrindo. Em um mês, Auren tem uma rua com pedra-luz. Os bardos de Auren cantam que a luz veio "do Domínio do Baú", que é como lá fora já chamam o vale. A Guilda não gosta da letra. Mas a letra pega.', 'n'); await say('[ESCOLHA: VENDER. +400 cobres. Auren brilha com a luz do vale, e todo mundo sabe de onde veio.]', 'sis'); }
  else { F6set('recusa'); mudaRel6({ auren: -2, norte: 1, forja: 1 }); await say('Não. — O que o vale faz, o vale guarda.', 'me'); await say('Hm. Hm-hm. — A Guilda lembra de quem diz não, senhor baú. A Coroa também.', 'f6mercador'); await say('[ESCOLHA: RECUSAR. O segredo é só do vale: as invenções rendem 50% a mais por dia (moinho, mercadores, concha). E agora há gente importante de olho na porta.]', 'sis'); }
  await fadeOut(12);
}
const F6set = v => { G.flags.guildaEsc6 = v; };
// efeitos da escolha da Guilda, todo dia
{ const _ds6g = descansar3; descansar3 = async function () {
  const V3 = vila3(), m0 = Object.assign({}, V3.mat), c0 = G.cobres3 || 0;
  const r = await _ds6g.apply(this, arguments);
  const e = G.flags.guildaEsc6;
  if (e === 'ensina') { V3.mat.ferro = (V3.mat.ferro || 0) + 1; V3.mat.couro = (V3.mat.couro || 0) + 1; }
  if (e === 'recusa') { for (const m of ['madeira', 'pedra']) { const g = (V3.mat[m] || 0) - (m0[m] || 0); if (g > 0) V3.mat[m] += Math.ceil(g / 2); } const gc = (G.cobres3 || 0) - c0; if (gc > 0) G.cobres3 += Math.ceil(gc / 2); }
  return r;
}; }
async function eventoCoroa6() {
  cena3(t => bgVale3(t, 'manha'), [atorEu(100, 176), atorLume3(134, 172), { x: 182, y: 178, img: t => grande5(pessoa5(FORA6[4], 0, 'f', 'sentado')) }]); await fadeIn(14);
  await say('* O Medidor da Coroa volta. Dessa vez sem corda. Com uma carta de lacre azul e dois guardas que ficam olhando os lampiões em vez de olhar para frente.');
  await say('"Ao senhor do vale que a Coroa não reconhece." — É assim que começa. Eu não escrevi. Eu só leio.', 'f6medidor');
  await say('"Toda invenção feita em terra do reino PERTENCE ao reino. O Vale apresentará à Coroa a lista das suas máquinas, rodas, luzes e conchas, e o modo de fazê-las, no prazo de uma lua."', 'f6medidor');
  await say('...E se não apresentar?', 'lume');
  await say('A carta não diz. — Cartas da Coroa nunca dizem a segunda parte. A segunda parte vem a cavalo.', 'f6medidor');
  await say('* O vale inteiro está em volta. Ninguém diz nada. Então a Ofélia atravessa a praça, pega a carta da mão do Medidor e carimba. Duas vezes.');
  await say('RECEBIDO. — E embaixo: NÃO ACEITO. Válido em qualquer mundo.', 'ofelia');
  await say('* O Medidor olha o carimbo por muito tempo. Depois dobra a carta, guarda no peito, e diz baixinho, só para você:');
  await say('Eu medi tudo, senhor. Cada passo. Cada luz. — Na Coroa ninguém acredita nos meus números. Eles vão vir ver. Muitos. — Eu queria que o senhor soubesse antes.', 'f6medidor');
  mudaRel6({ auren: -1, norte: 1, salgema: 1 });
  await say('* Naquela tarde, o Juvenal pinta uma placa nova para o portão. A Dona Zélia costura uma bandeira igual à da Casa do Baú: vinho, com a tampa dentuça em ouro. Ninguém mandou. Ninguém precisou.');
  await say('Lá fora já chamam a gente de "Domínio do Baú". — Mas nome de terra quem dá é quem mora nela. O senhor escolhe.', 'juvenal');
  let nm = ''; for (let i = 0; i < 3 && !nm; i++) nm = ((await textInput('O nome do território', 'Domínio do Baú', 18, 'O nome da terra do baú (até 18 letras). A vila continua "' + nomeVila3() + '".')) || '').trim();
  G.flags.nomeDom6 = nm || 'Domínio do Baú';
  await say('* A placa diz: ' + nomeDom6().toUpperCase() + '. Embaixo, menor: "' + nomeVila3() + '". A primeira letra está torta. Ninguém corrige.');
  await say('[Registrado: ' + nomeDom6() + '. Daqui a pouco é assim que os reinos vão escrever no mapa. — Dá para mudar na placa do portão enquanto ainda é só um domínio.]', 'sis');
  await say('[O vale deixou de ser uma vila no mapa de alguém. Agora ele tem bandeira, estrada, luz e uma resposta carimbada. A Coroa vai vir ver. Muitos. — Eu vou estar lendo cada um deles.]', 'sis');
  await fadeOut(12);
}
// a bandeira do vale no portão e a placa nova
{ const _vd6d = vmDesenha; vmDesenha = function (t) {
  const r = _vd6d.apply(this, arguments);
  if (!G.flags.dominio6 || !VMG.objs || UI.top()) return r;
  const o = VMG.objs.find(q => q.k === 'placa'); if (!o) return r;
  const [cx, cy] = VM.cam, mx = o.x * 16 + 14 - cx, my = (o.y + 1) * 16 - 40 - cy, V = VM.vento || 0;
  bx.fillStyle = '#3a2a1a'; bx.fillRect(mx, my, 2, 40);
  for (let i = 0; i < 16; i++) { const ond = Math.round(Math.sin(t / 8 - i / 2) * (1 + Math.abs(V))), ax = mx + 2 + i, ay = my + 1 + ond; bx.fillStyle = '#7a1a2a'; bx.fillRect(ax, ay, 1, 10); if (i >= 5 && i <= 11) { bx.fillStyle = '#e8c050'; bx.fillRect(ax, ay + 3, 1, 2); if (i % 2) { bx.fillStyle = '#f4ecd8'; bx.fillRect(ax, ay + 5, 1, 1); } } }
  return r;
}; }
{ const _vu6f = vmUsar; vmUsar = async function (o) {
  if (o.k === 'placa' && G.flags.dominio6) {
    const r = await escolhaD20('* A placa diz "' + nomeDom6().toUpperCase() + '" e, embaixo, menor, "' + nomeVila3() + '". A bandeira vinho bate no vento em cima dela. Quem chega pela estrada de pedra para aqui, tira o chapéu e só depois entra.', [{ curto: 'Deixar como está', txt: 'O nome está bom.' }, { curto: 'Rebatizar o território', txt: 'O Juvenal pinta de novo.' }], 'n');
    if (r.i === 1) { const nm = ((await textInput('O nome do território', nomeDom6(), 18, 'O nome da terra do baú (até 18 letras).')) || '').trim(); if (nm) { G.flags.nomeDom6 = nm; sfx('item'); await say('Pinto de novo. — A primeira letra vai sair torta de novo. É tradição.', 'juvenal'); salvar3(); } }
    return;
  }
  return _vu6f.apply(this, arguments);
}; }
// cada forasteiro escolhe um ponto diferente de espanto (não empilham no mesmo lugar)
{ const _lt6 = vmLugarTile; vmLugarTile = function (n, lug) {
  if (lug === 'maravilha6' && n.def && n.def.f6 && VMLUG.maravilha6 && VMLUG.maravilha6.length) { const P = VMLUG.maravilha6, i = FORA6.indexOf(n.def), p = P[(i * 3 + (FRAME >> 12)) % P.length]; return vmLivre(p[0], p[1]) ? p : vmPerto(p[0], p[1]); }
  return _lt6.apply(this, arguments);
}; }

// ---------- A AMEAÇA QUE ATRAVESSA OS REINOS (pedido do usuário: "devem haver missões nesses outros reinos, pois essa é a
// ameaça global"). Depois do Domínio, a Concha-que-Canta traz os PEDIDOS: cada reino tem uma ferida, e todas têm o mesmo
// cheiro. Isto ABRE o Cap. 6 (as missões nos reinos, que também valem o voto de cada Pilar). SEGREDO: nunca dizer quem.
const SINAL6 = {
  salgema: 'O mar de Salgema parou de cantar. As conchas da costa só devolvem silêncio, e a Santa não dorme há nove noites.',
  vidro: 'Na Floresta de Vidro, árvores de cristal ficam foscas de dentro para fora, como vidro bafejado. A Sentinela errou uma flecha. A primeira em mil anos.',
  forja: 'Em Fundo-de-Forja, as forjas mais fundas esfriam sozinhas, e os anões que trabalham nelas acordam de cabelo branco.',
  norte: 'No Norte, a geleira que os dragões chamam de "pele velha" rachou de cima a baixo. O Juiz não fala com ninguém desde então.',
  sul: 'As caravanas contam de vilas no caminho do Sul que acordaram sem lembrar o próprio nome.',
  auren: 'Em Auren, tudo normal. As lanternas brilham como sempre. Perfeitamente como sempre.'
};
const MISSAO6 = {
  salgema: 'MISSÃO (Cap. 6): descer à costa e descobrir o que calou o mar — e ganhar o voto da Santa.',
  vidro: 'MISSÃO (Cap. 6): entrar na Floresta de Vidro, onde nenhuma chama entra, levando uma luz que não queima.',
  forja: 'MISSÃO (Cap. 6): descer a Fundo-de-Forja e achar quem está bebendo o calor (e os anos) das forjas. O Martelo cobra caro.',
  norte: 'MISSÃO (Cap. 6): subir à geleira rachada com o filhote e o Juiz.',
  sul: 'MISSÃO (Cap. 6): seguir a rota das vilas sem nome.',
  auren: 'Nada a fazer em Auren. Por enquanto.'
};
{ const _tr6 = telaReinos6; telaReinos6 = async function () {
  if (!G.flags.sinais6) return _tr6.apply(this, arguments);
  const R = rel6(), ks = Object.keys(REINOS6), barra = v => ['---', '--', '-', '·', '+', '++', '+++'][v + 3];
  const ops = ks.map(k => ({ label: REINOS6[k].nm, right: barra(R[k] || 0), d: 'SINAL: ' + SINAL6[k] + '  ' + MISSAO6[k] }));
  await list({ x: -OXW() + Math.max(6, (W - 230) / 2), y: 40, w: 230, title: 'Os reinos lá fora (fama ' + estrelas6() + ')', items: ops, desc: n => ops[n] && DOM6(ops[n].d), descY: 170 });
}; }
{ const _ds6s = descansar3; descansar3 = async function () {
  const r = await _ds6s.apply(this, arguments);
  if (G.flags.dominio6 && fama6() >= 7 && !G.flags.sinais6 && G.flags.dominioDia6 != null && dia5() > G.flags.dominioDia6) { G.flags.sinais6 = true; await eventoSinais6(); salvar3(); }
  if (G.flags.dominio6 && G.flags.dominioDia6 == null) G.flags.dominioDia6 = dia5();
  return r;
}; }
async function eventoSinais6() {
  cena3(t => bgVale3(t, 'noite'), [atorEu(100, 176), atorLume3(134, 172), { x: 182, y: 178, img: t => grande5(pessoa5(M3.ofelia || FORA6[2], 0, 'f', 'sentado')) }]); await fadeIn(14);
  await say('* De madrugada, a Ofélia bate na Casa do Baú com a concha nos braços. A concha não para de falar. Não é uma voz. São várias, uma por cima da outra.');
  await say('Salgema. A Floresta. Os anões. O Norte. As caravanas. — Todo mundo ligou ao mesmo tempo. Eu não consegui carimbar nada. Eu não consegui nem ENTENDER.', 'ofelia');
  for (const k of ['salgema', 'vidro', 'forja', 'norte', 'sul']) await say('* ' + SINAL6[k]);
  await say('* E, de Auren, nada. A concha de Auren está em silêncio. Lá, dizem, está tudo normal.');
  await say('[Eu li cada voz duas vezes. Cinco reinos, cinco feridas diferentes. — E em todas, o mesmo resto no fundo: cheiro de âmbar queimado. E um homem de capa cinza visto no lugar dois dias antes.]', 'sis');
  await say('Eles estão pedindo ajuda para... a gente? Para o vale?', 'lume');
  await say('[Para o ' + nomeDom6() + '. Ninguém pede ajuda para uma vila. Pede para um reino.]', 'sis');
  await say('...Então a gente vai.', 'me');
  await say('* Lá fora, a trompa toca sozinha uma vez, com o vento. O vale inteiro acorda e olha para a Casa do Baú. Ninguém pergunta nada. Todo mundo já sabe que vai mudar.');
  await say('[OS REINOS PEDEM: em "Os reinos lá fora", na Oficina, cada reino agora mostra o SINAL e a MISSÃO. As viagens começam no Capítulo 6.]', 'sis');
  await fadeOut(12);
}
