// ================= T3 v26: O PESO DO BAÚ — o mundo reage ao que ele carrega =================
// Pedido do usuário: "as reações dos personagens quando veem o Baú com os Guardados afetam a história? Gostaria que fosse: houve
// guerras por eles e nem os grandes reis do passado tiveram mais de um. Quero reações no mundo: o baú e o seu domínio estão se
// tornando algo perigoso e poderoso — dois Guardados, a magia do Vão (que poucos na história dominam) e a moça de âmbar."
// O PESO (0–12) soma o que o baú carrega: Ampulheta +2, Sino +3 (DOIS juntos = coisa que nenhum rei teve), a magia do Vão +2,
// a moça de âmbar +1, o filhote de dragão +1, a Pandora +1, a cadeira de Pilar +1, a nação +1. Títulos que o mundo usa:
// "um baú famoso" (<4), "o Baú do Vão" (4+), "o Baú dos Dois" (7+, com os dois Guardados), "a Tampa do Mundo" (10+).
// CONSEQUÊNCIAS:
//  1) EVENTO "OS DOIS" (de manhã, no primeiro descanso depois de ter os dois): gente acampada no portão pedindo abrigo, o ÉDITO
//     DOS SETE pregado no portão (a única lei que todos os reinos assinaram juntos, antes da Coroa: "quem tiver dois dos Sete é
//     perigo de todos"), e a RESPOSTA PÚBLICA do baú (c26Resp): MOSTRAR os dois no portão / o JURAMENTO "nunca os sete" /
//     SILÊNCIO. Muda a relação com os reinos e o que vem depois. À noite, o grupo conversa sobre o peso (o casal no telhado).
//  2) EVENTO "AS EMBAIXADAS" (2 dias depois): Salgema (a Santa pede que ele nunca acorde os outros cinco: Terço de Sal), Fundo-de-
//     Forja (o COFRE DE CHUMBO "para o dia em que eles enlouquecerem": aceitar ou recusar) e as Caravanas do Sul (o MAPA DOS
//     RUMORES dos cinco que faltam, por 300 cobres: página do Catálogo; sementes da T4). A Floresta manda uma observadora.
//  3) EVENTO "A ORDEM DO SÉTIMO FECHO" (depois das embaixadas; mais cedo se ele ficou em silêncio): fanáticos que acreditam que
//     quem juntar os sete acaba com as guerras para sempre. Querem que o baú seja "o Fecho". Ele recusa, e de noite eles tentam
//     ROUBAR a Ampulheta: luta na porta da Casa do Baú (inimigos que sobem com o nível do grupo). O Irmão Cálamo foge por um
//     caco de espelho (gancho da T4: o Espelho).
//  4) NA LUTA: "O PESO" — com 7+, os inimigos comuns RECONHECEM o baú dos dois (podem começar FRACOS); os chefes o levam a sério
//     (começam com GRITO). 5) Moradores, Auren e os reinos ganham falas novas. 6) No Catálogo: "O Peso do Baú".

// ---------- o peso ----------
function peso26() { const F = G.flags; let p = 0;
  if (F.c5Amp3 || F.c5Fim3) p += 2; if (F.sinoFim11) p += 3; if (F.c3Fim3) p += 2; if (G.nomeMoca) p += 1;
  if (typeof filhote3 === 'function' && filhote3()) p += 1; if (F.formaPandora6) p += 1; if (F.c8Fim) p += 1; if (F.c10Nacao) p += 1; return p; }
const doisG26 = () => !!((G.flags.c5Amp3 || G.flags.c5Fim3) && G.flags.sinoFim11);
function titulo26() { const p = peso26(); return p >= 10 ? 'a Tampa do Mundo' : doisG26() && p >= 7 ? 'o Baú dos Dois' : p >= 4 ? 'o Baú do Vão' : 'um baú famoso'; }
const nmA26 = () => G.flags.nomeAmp3 || 'Horácio', nmS26 = () => G.flags.nomeSino11 || 'o Sino';

// ---------- gente nova ----------
const REFUG26 = { k: 'refug26', pele: '#c89070', cab: '#3a2a1a', corte: 'rabo', roupa: '#6a5a4a', roupa2: '#8a7a5a', voz: 380 };
const NOVICA26 = { k: 'novica26', pele: '#f0d0b0', cab: '#1a1a1a', corte: 'coque', roupa: '#2a2a3a', roupa2: '#f0f0f0', voz: 560 };
const ANAO26 = { k: 'anao26', pele: '#c8906a', cab: '#8a3a1a', corte: 'curto', barba: 'longa', roupa: '#4a4a52', avental: '#6a4a2a', voz: 180 };
const CARAV26 = { k: 'carav26', pele: '#a06a4a', cab: '#1a1010', corte: 'rabo', roupa: '#c8783a', roupa2: '#e8c060', chapeu: 'palha', voz: 460 };
const ELFA26 = { k: 'elfa26', pele: '#f0e0d0', cab: '#e8e8f0', corte: 'rabo', roupa: '#4a8a6a', roupa2: '#e8f0e8', voz: 700 };
const atP26 = (D, x, y, at = '') => ({ x, y, img: t => grande5(pessoa5(D, Math.floor(t / 30), 'f', at)) });
for (const [k, D, nm] of [['refug26', REFUG26, 'Refugiada de Pedra-Moura'], ['novica26', NOVICA26, 'Noviça de Salgema'], ['anao26', ANAO26, 'Engenheira Brunda'], ['carav26', CARAV26, 'Zahra, das Caravanas'], ['elfa26', ELFA26, 'Lys, da Floresta']])
  WHO[k] = { name: () => nm, portrait: () => retratoDe3('r' + k, () => pessoa5(D, 0, 'f', ''), 0, 0), voice: () => sfx('blip', D.voz || 400), col: '#f0e8d8' };

// ---------- 1) OS DOIS ----------
async function eventoDois26() {
  const F = G.flags; G.humano3 = true;
  cena3(t => bgVale3(t, 'manha'), so7([atorEu(96, 176), atorLume3(128, 172), atP26(REFUG26, 176, 180), atP26(Object.assign({}, REFUG26, { k: 'refug26b', cab: '#8a8a8a', corte: 'careca', roupa: '#4a4a3a' }), 204, 182, 'sentado')])); await fadeIn(16);
  await say('* De manhã, o portão do vale amanhece com gente. Não é feira. São famílias com trouxa nas costas, carroça de mão, criança no colo. Dormiram na estrada.');
  await say('A gente é de Pedra-Moura, três vales pra lá. — Diz que o baú tem DOIS. Dois dos Sete. Diz que o lugar mais seguro do mundo agora é do lado dele.', 'refug26');
  await say('Ninguém ataca quem tem dois, moço. Nem a Coroa. Nem o inverno, eu acho. — A gente pode ficar? A gente trabalha.', 'refug26');
  await say('* E pregado no portão, com um prego de ferro e um lacre de cera cinza, um papel velho. Não é da Coroa. É mais velho do que a Coroa. A letra é de pedra.');
  cena3(t => bgVale3(t, 'manha'), so7([atorEu(96, 176), atorLume3(128, 172), { x: 168, y: 176, img: t => otavioArt(Math.floor(t / 24)) }]));
  await say('Isso... isso é o ÉDITO DOS SETE. — Eu li sobre ele. Ninguém lê ele em voz alta há seiscentos anos. É a única lei que TODOS os reinos assinaram juntos, antes de existir Coroa.', 'otavio');
  await say('[Eu leio. — "Quem tiver um dos Sete, que o guarde. Quem tiver DOIS, é perigo de todos. Quem buscar os sete, que não encontre."]', 'sis');
  await say('[Alguém tirou isso de um arquivo, copiou e pregou no seu portão de madrugada. — Não tem assinatura. Tem o lacre cinza. Cinza é a cor de "todo mundo".]', 'sis');
  await say('Eu já fui proibido em sete idiomas. Esse aí é o mais bonito. — Posso emoldurar?', 'sino');
  await say('Silêncio, por favor. — Patrão, isso não é uma ameaça. É um aviso. As ameaças vêm depois dos avisos. Eu vi a ordem acontecer duas vezes.', 'amp');
  await say('* O vale inteiro está olhando. Os de Pedra-Moura também. Eles querem saber o que um baú com dois Guardados faz quando o mundo lembra que tem medo dele.');
  const r = await escolhaD20('* A resposta do vale vai correr pelas estradas antes do almoço.', [
    { curto: 'Mostrar os dois', txt: 'Abrir a tampa no portão e deixar os dois saírem. Que o mundo veja o que é, em vez de imaginar.' },
    { curto: 'O Juramento', txt: 'Escrever embaixo do Édito, no portão, para todos lerem: "Nunca os sete."' },
    { curto: 'Silêncio', txt: 'Tirar o papel, fechar o portão e não dizer nada a ninguém.' }], 'n');
  F.c26Resp = ['mostrar', 'jurar', 'silencio'][r.i];
  if (r.i === 0) {
    await say('* O baú abre a tampa no meio do portão. O mordomo de vidro sai primeiro, faz uma reverência para a estrada. Depois o Sino, que sai batendo os punhos de corrente e toca, uma vez, baixo. A estrada inteira treme.');
    await say('* Os de Pedra-Moura se ajoelham sem saber por quê. Um carroceiro que passava larga a carroça e corre. Uma criança aplaude.');
    await say('[A resposta do vale: "SIM. DOIS. E ESTÃO DO NOSSO LADO." — O Norte e os anões vão gostar. Auren e a Floresta, não. Medo é a moeda mais rápida do mundo.]', 'sis');
    mudaRel6({ norte: 1, forja: 1, auren: -1, vidro: -1 });
  } else if (r.i === 1) {
    await say('* A moça conduz a mão do baú, e as letras vermelhas descem da tampa para o papel e se escrevem sozinhas, embaixo do Édito, maiores do que ele: NUNCA OS SETE.');
    await say('* Os de Pedra-Moura leem devagar, movendo a boca. Um velho tira o chapéu.');
    await say('[A resposta do vale: um juramento público. — Salgema e a Floresta vão saber até amanhã. E quem quer os sete juntos também vai saber. Juramento é uma promessa e um alvo.]', 'sis');
    mudaRel6({ salgema: 1, vidro: 1, auren: 1 });
  } else {
    await say('* O baú tira o papel do portão, dobra, engole. O portão fecha. Os de Pedra-Moura ficam do lado de fora, olhando a madeira.');
    await say('[A resposta do vale: nenhuma. — Quando ninguém explica, as pessoas inventam. Até a noite vão dizer que você tem três. Até o fim da semana, sete.]', 'sis');
    mudaRel6({ sul: -1, salgema: -1 });
  }
  await say('* Os de Pedra-Moura ficam. ' + (r.i === 2 ? 'A Neide abre o portão de serviço escondida e faz a chamada mesmo assim.' : 'A Neide já está com a prancheta.') + ' Vinte e três nomes novos.');
  { const V3 = vila3(); V3.mat.madeira = (V3.mat.madeira || 0) + 6; V3.mat.pedra = (V3.mat.pedra || 0) + 4; }
  await say('[+23 moradores. +6 madeira, +4 pedra: eles trouxeram o que tinham. — E o mundo, de hoje em diante, te chama de outro jeito: "' + titulo26() + '".]', 'sis');
  await fadeOut(14);
  // de noite: o grupo
  cena3(t => bgVale3(t, 'noite'), so7([...grupo7(96)])); await fadeIn(14);
  await say('* De noite, em volta do fogo. Ninguém fala do papel. Todo mundo está pensando nele.');
  await say('Antes, as pessoas tinham medo de um baú. — Agora elas têm medo do que o baú carrega. É diferente. A primeira dá para resolver com um bom sorriso. A segunda, não.', 'rita');
  await say('Na Terra, quem tinha dois de alguma coisa era só rico. — Aqui é "perigo de todos". Eu acho que eu preferia o rico.', 'tiago');
  await say('[Somando: dois Guardados, a magia do Vão (quatro pessoas na história, contando você e o Dobrador), um dragão, e eu. — Eu fiz a conta três vezes. Ela não diminui.]', 'sis');
  await fadeOut(10);
  cena3(t => bgVale3(t, 'noite'), so7([atorEu(110, 176), atorLume3(140, 172)])); await fadeIn(12);
  await say('* No telhado da Casa do Baú, a Lume senta na tampa e fica balançando os pés.');
  await say('Você está ficando grande demais pro mundo, sabia? — Não de tamanho. De... peso. O mundo está pendendo pro seu lado, e ele não gosta.', 'lume');
  await say('E você?', 'me');
  await say('Eu sou fogo. Eu gosto de coisa pesada. — Lenha pesada queima mais tempo.', 'lume');
  await say('* Ela encosta a cabeça na alça. Lá embaixo, perto do portão, vinte e três pessoas dormem pela primeira vez sem medo, porque dormem do lado do baú. Isso também pesa. De outro jeito.');
  F.c26Dois = true; F.c26DiaDois = dia5(); await fadeOut(14);
}

// ---------- 2) AS EMBAIXADAS ----------
async function eventoEmbaixadas26() {
  const F = G.flags; G.humano3 = true;
  cena3(t => bgVale3(t, 'manha'), so7([atorEu(90, 176), atP26(NOVICA26, 140, 180), atP26(ANAO26, 172, 182), atP26(CARAV26, 204, 180)])); await fadeIn(16);
  await say('* Três estradas, três visitas na mesma manhã. Ninguém combinou. Todo mundo teve a mesma ideia ao mesmo tempo, que é como o medo funciona.');
  await say('A Santa mandou isto. — Ela pediu para eu dizer exatamente assim: "Filho, guarda os dois. E nunca, nunca acorda os outros cinco. Nem para salvar alguém. Principalmente para salvar alguém."', 'novica26');
  itens3().frasco = (itens3().frasco || 0) + 2; darEquip3('tercoSal26'); sfx('item');
  await say('[GANHOU: O TERÇO DE SAL (+16 RESIST, +60 PV) e +2 frascos. — Ela mandou rezar. Eu não sei rezar. Eu vou guardar a reza também.]', 'sis');
  await say('Engenheira Brunda, de Fundo-de-Forja. — O Martelo mandou um COFRE. Chumbo e ferro de estrela, tranca de sete pinos. É para o dia em que eles enlouquecerem e você precisar trancar de novo.', 'anao26');
  await say('E o Martelo pediu, se não for ofensa, para eu MEDIR a sua tampa. Ele quer saber como uma boca segura o que nenhum cofre segurou.', 'anao26');
  await say('Ofensa. Muita ofensa. — Patrão, um cofre "para quando eu enlouquecer". Que delicadeza.', 'amp');
  const c = await escolhaD20('* O cofre de chumbo é feio, honesto e muito pesado.', [{ curto: 'Aceitar o cofre', txt: 'Aceitar. E deixar medir. Quem tem medo de você merece ver que você também tem.' }, { curto: 'Recusar', txt: 'Recusar com educação. O que está guardado em mim não precisa de outro cadeado.' }], 'n');
  if (c.i === 0) { F.c26Cofre = true; mudaRel6({ forja: 1 }); { const V3 = vila3(); V3.mat.ferro = (V3.mat.ferro || 0) + 6; } await say('* A Brunda mede a tampa com uma fita de couro, por dentro e por fora, e anota tudo num caderno de pedra. Ela sai de olho arregalado: "Não tem fundo. NÃO TEM FUNDO." O cofre fica na Casa do Baú, servindo de banco.'); await say('[+6 ferro: a tranca de reserva. — E o mordomo não fala com ninguém até a janta.]', 'sis'); }
  else { F.c26Cofre = false; await say('* A Brunda guarda o caderno, séria. "O Martelo vai entender. Ele também não deixa ninguém medir a bigorna dele." Ela leva o cofre de volta na carroça, mas deixa a chave em cima da mesa. Por via das dúvidas.'); }
  await say('Zahra, das Caravanas do Sul. — Eu não vim pedir nada. Eu vim VENDER. As caravanas passam em todo lugar e ouvem tudo. Eu tenho um mapa.', 'carav26');
  await say('O MAPA DOS RUMORES: onde dizem que estão os outros cinco. Espelho, Tinteiro, Caixa, Urna, Gaiola. — Rumor de caravana não é certeza. Mas é mais do que qualquer reino tem.', 'carav26');
  const m = await escolhaD20('* Trezentos cobres. Ela nem pisca.', [{ curto: 'Comprar (300c)', txt: 'Comprar o mapa. Saber onde está o perigo também é guardar.' }, { curto: 'Não comprar', txt: 'Não. Quem procura os sete, que não encontre. Inclusive eu.' }], 'n');
  if (m.i === 0 && (G.cobres3 || 0) >= 300) { G.cobres3 -= 300; F.c26Mapa = true; mudaRel6({ sul: 1 }); await say('* Ela desenrola um mapa de couro de camelo, cheio de cruzinhas e pontos de interrogação. "Não mostre para ninguém. Especialmente para quem diz que não quer ver."'); await say('[Página nova no Catálogo: "Os Cinco Que Faltam". — Eu li o mapa uma vez e queimei a vontade de ler de novo.]', 'sis'); }
  else if (m.i === 0) await say('Volta quando tiver cobre. Rumor não estraga. — Só fica mais caro.', 'carav26');
  else { F.c26NaoMapa = true; mudaRel6({ salgema: 1 }); await say('Hm. — Um baú que não quer saber. Isso eu vou vender em todo lugar. "O baú que não quis o mapa." Vai valer mais do que o mapa.', 'carav26'); }
  cena3(t => bgVale3(t, 'manha'), so7([atorEu(90, 176), atP26(ELFA26, 176, 180)]));
  await say('* E quando todos foram embora, alguém que ninguém viu chegar está sentada no galho mais alto da árvore da praça. Cabelo prateado. Arco nas costas. Ela não desce.');
  await say('Lys, da Floresta de Vidro. A Sentinela me mandou. — Não para atacar. Para OLHAR. A Floresta quer saber o que você faz com dois. Eu vou ficar na árvore. Finja que eu sou um passarinho.', 'elfa26');
  await say('[Uma observadora. Ela vai ver tudo. — Bom. Eu também vejo tudo. Vamos ser duas.]', 'sis');
  F.c26Emb = true; F.c26DiaEmb = dia5(); await fadeOut(14);
}

// ---------- 3) A ORDEM DO SÉTIMO FECHO ----------
function devotoArt26(f, est, tipo = 'devoto') {   // DEVOTO DO SÉTIMO FECHO: manto cinza-claro, capuz, sete cadeadinhos no peito; PORTADOR: correntes nos braços; CÁLAMO: máscara com sete fechaduras
  const k = 'dev26' + tipo + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(30, 52), b = f % 2, M = ramp(tipo === 'calamo' ? '#e8e4dc' : '#b8b4ac'), a = est === 'atk' ? -4 : 0;
  P.poly([[5, 51], [9, 16 + b], [21, 16 + b], [25, 51]], M[2]); P.poly([[5, 51], [9, 16 + b], [11, 51]], M[1]);
  P.ball(15, 10 + b, 6, 7, ramp(tipo === 'calamo' ? '#f4f0e8' : '#a8a49c')); P.rect(11, 9 + b, 9, 4, '#1a1a1a');   // capuz e o escuro do rosto
  if (tipo === 'calamo') { P.rect(10, 7 + b, 11, 7, '#f8f4ec'); for (let i = 0; i < 7; i++) P.p(11 + (i % 4) * 3, 8 + Math.floor(i / 4) * 3 + b, '#2a2a2a'); P.poly([[8, 3 + b], [15, -2 + b + 2], [22, 3 + b]], '#c8a040'); }
  else P.p(13, 11 + b, '#ffd890'), P.p(17, 11 + b, '#ffd890');
  for (let i = 0; i < 7; i++) { const x = 10 + (i % 4) * 3, y = 22 + Math.floor(i / 4) * 4 + b; P.rect(x, y, 2, 2, '#c8a040'); P.p(x, y - 1, '#8a8a8a'); }   // os sete cadeadinhos
  if (tipo === 'portador') for (let y = 18; y < 44; y += 3) { P.rect(3 + a, y, 3, 2, '#8a8a94'); P.rect(24, y + 1, 3, 2, '#8a8a94'); }
  if (tipo === 'devoto') { P.ball(3 + a, 24, 3, 3, ramp('#ffd890'), { amb: 0.6 }); P.line(5 + a, 24, 9, 28, M[1]); }
  return A3[k] = P.outline().canvas();
}
WHO.calamo26 = { name: () => 'Irmão Cálamo', portrait: () => retratoDe3('cal26', () => devotoArt26(0, '', 'calamo'), 0, 1), voice: () => sfx('blipLow', 260), col: '#f0ece4', edge: '#c8a040' };
function ordemInim26() {   // os inimigos da Ordem sobem com o nível do grupo
  const ps = (G.grupo3 || []).filter(m => m.id !== 'filhote'), lv = ps.length ? ps.reduce((s, m) => s + (m.lv || 30), 0) / ps.length : 40, f = Math.max(0.45, Math.min(1.15, lv / 52));
  const R = (x) => Math.round(x * f);
  Object.assign(INIM3, {
    devoto26: { nome: 'Devoto do Sétimo Fecho', mhp: R(900), atkF: R(40), atkM: R(200), defF: 30, defM: 62, vel: 13, ten: 10, des: 12, ps: 3, ia: 'longe', alcance: 5, mago: { cor: '#ffd890', sig: 'Âmbar', sin: 'Sal' }, spr: (t, s) => devotoArt26(Math.floor(t / 24), s, 'devoto'), xp: R(170) },
    portador26: { nome: 'Portador de Corrente', mhp: R(1400), atkF: R(185), atkM: R(30), defF: 60, defM: 36, vel: 11, ten: 26, des: 8, ps: 3, ia: 'cao', spr: (t, s) => devotoArt26(Math.floor(t / 26), s, 'portador'), xp: R(180) },
    calamo26: { nome: 'Irmão Cálamo', chefe: true, mhp: R(9000), atkF: R(140), atkM: R(215), defF: 50, defM: 74, vel: 13, ten: 40, des: 12, ps: 3, ia: 'longe', alcance: 5, mago: { cor: '#e8e4dc', sig: 'Âmbar', sin: 'Sal' }, spr: (t, s) => esc6m(devotoArt26(Math.floor(t / 26), s, 'calamo'), 2), xp: R(1000) }
  });
}
ordemInim26();
Object.assign(RES3, { devoto26: { luz: 30, sombra: -30 }, portador26: { fisico: 20, faisca: -30 }, calamo26: { luz: 40, vao: -30, sombra: -20 } });
Object.assign(ESC3, { devoto26: 2, portador26: 5, calamo26: 9 });
Object.assign(FRAQ_FIS3, { devoto26: ['corte'], portador26: ['mordida'], calamo26: ['mordida'] });
Object.assign(XP3, { devoto26: 170, portador26: 180, calamo26: 1000 });
Object.assign(COBRE3, { devoto26: 20, portador26: 24, calamo26: 300 });
Object.assign(DROP3, { devoto26: [['tinta', 0.3]], calamo26: [['frasco', 2]] });
Object.assign(MOVES3, {
  devoto26: [
    { nm: 'Prece do Fecho', alc: [1, 5], pow: 0.7, tipo: 'luz', def: { k: 'desvio' }, st: ['selado', 1, 40], p: 3 },
    { nm: 'Sete Cadeados', pag: 'Âmbar + Sal', alc: [2, 5], pow: 0.9, largo: true, tipo: 'luz', def: { k: 'anel' }, prep: true, stPrep: ['enraizado', 1], p: 2, rec: 3 }],
  portador26: [
    { nm: 'Corrente', alc: [1, 2], reta: true, pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Laço do Fecho', alc: [1, 3], pow: 0.6, def: { k: 'agarrao' }, prende: true, st: ['lento', 1, 60], p: 2, rec: 2, quer: 'bau' }],
  calamo26: [
    { nm: 'Sermão', alc: [1, 5], pow: 0.8, tipo: 'luz', def: { k: 'seq', n: 4 }, st: ['tonto', 1, 40], p: 3 },
    { nm: 'Abrir a Tampa', alc: [1, 3], pow: 1.0, tipo: 'sombra', def: { k: 'agarrao' }, prende: true, st: ['fraco', 2, 80], p: 2, rec: 3, quer: 'bau' },
    { nm: 'O Sétimo Fecho', pag: 'Âmbar + Sal + Sombra', alc: [1, 6], pow: 1.25, largo: true, tipo: 'luz', def: { k: 'anel' }, prep: true, stPrep: ['quebrado', 2], p: 2, rec: 3 }]
});
EQ3.tercoSal26 = { nm: 'O Terço de Sal', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mdef: 16, mhp: 60 }, fx: [], d: 'Contas de sal do mar, presente da Santa. "Guarda os dois. Nunca acorda os outros cinco." +16 RESIST, +60 PV.' };
EQ3.cacoEspelho26 = { nm: 'O Caco de Espelho', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { atk: 14, mag: 14, spd: 1 }, fx: [], d: 'Ficou no chão depois que o Irmão Cálamo fugiu por ele. Às vezes reflete alguém que não está na sala. +14 ATQ, +14 MAG, +1 VEL.' };
function bgVelas26(t) { bgVale3(t, 'noite'); for (let i = 0; i < 18; i++) { const x = 20 + (i * 37) % (W - 40), y = 184 + (i * 7) % 16, a = 0.3 + Math.sin(t / 6 + i) * 0.08; luz3(x, y - 3, 16, '#ffc860', a); bx.fillStyle = '#f0e8d8'; bx.fillRect(x, y - 3, 1, 3); bx.fillStyle = '#ffd890'; bx.fillRect(x, y - 5, 1, 2); } }
async function eventoOrdem26() {
  const F = G.flags; G.humano3 = true; ordemInim26();
  cena3(t => bgVelas26(t), so7([atorEu(90, 176), atorLume3(118, 172), { x: 168, y: 180, img: t => devotoArt26(Math.floor(t / 30), '', 'devoto') }, { x: 196, y: 182, img: t => devotoArt26(Math.floor(t / 30) + 1, '', 'calamo') }, { x: 224, y: 180, img: t => devotoArt26(Math.floor(t / 30), '', 'devoto') }])); await fadeIn(16);
  await say('* De noite, o portão do vale está cheio de velas. Gente de manto cinza-claro, de joelhos na estrada, cantando baixo uma reza de uma palavra só, repetida: "fecha, fecha, fecha".');
  if (F.c26Resp === 'silencio') await say('* Eles vieram rápido. O silêncio do vale correu as estradas mais depressa do que qualquer resposta: "o baú não negou". Para quem quer acreditar, não negar é dizer sim.');
  if (F.c26Resp === 'jurar') await say('* Embaixo do Édito, alguém riscou o NÃO do juramento com carvão. Só o NÃO. Sobrou: "NUNCA OS SETE" com um risco no meio. Eles leram o juramento como um desafio.');
  await say('* Um deles se levanta. Alto, de máscara branca com sete buracos de fechadura no lugar do rosto.');
  await say('Irmão Cálamo, da Ordem do Sétimo Fecho. — Nós esperamos seiscentos anos por você. Nós esperamos por QUEM TIVESSE DOIS.', 'calamo26');
  await say('Toda guerra do mundo começou por um dos Sete. Se os sete estiverem num lugar só, numa boca que não digere, não existe mais motivo de guerra. Nunca mais. — Você é o Fecho. Você é o fim das guerras.', 'calamo26');
  await say('Isso... faz um sentido horrível. — Eu odeio quando a loucura faz sentido.', 'lume');
  await say('[Ele está dizendo a verdade, do jeito dele. — É isso que me dá medo. Gente que mente para em algum lugar. Gente que acredita não para.]', 'sis');
  await say('Patrão. — Em todas as sete guerras, alguém disse exatamente isso. "Junte e acaba." Ninguém nunca juntou. Todo mundo morreu tentando.', 'amp');
  const r = await escolhaD20('* Os de manto esperam, de joelhos, de vela na mão. Dezenas.', [
    { curto: '"Não."', txt: '"Não. Eu não sou o fim de nada. Vão para casa."' },
    { curto: '"Nunca os sete."', txt: '"Eu já disse no portão, e digo de novo: nunca os sete."' },
    { curto: 'Mandar o Sino tocar', txt: '(Deixar o Sino responder.)' }], 'n');
  if (r.i === 2) await say('* O Sino sai da tampa e toca uma vez. Metade das velas apaga. Metade dos de manto foge. A outra metade fica, e canta mais alto.');
  await say('* O Irmão Cálamo inclina a cabeça, devagar, como quem tem pena.');
  await say('Então nós juntaremos por você. — Começando pelo primeiro. O de vidro. O que te chama de mestre.', 'calamo26');
  await say('* As velas apagam todas ao mesmo tempo. E na escuridão, correntes.');
  await fadeOut(10);
  for (const m of G.grupo3) m.hp = Math.max(m.hp, Math.round(m.mhp * 0.8));
  const res = await lutaVila3({ inimigos: ['calamo26', 'portador26', 'devoto26', 'devoto26', 'portador26'], seed: 2601, bioma: 'clareira', hora: 23 * 60, tensao: 25, obrigatoria: true, bgPerda: t => bgVale3(t, 'noite'), rende: { calamo26: 0.3 }, c7: { moradores: ['zacarias', 'fia'], horacio: true } });
  cena3(t => bgVale3(t, 'noite'), so7([atorEu(90, 176), atorLume3(118, 172), atHor7(150, 178), { x: 200, y: 182, img: t => devotoArt26(0, 'hit', 'calamo') }])); await fadeIn(12);
  await say('* O Irmão Cálamo cai de joelhos na lama. A máscara racha. Por baixo, ninguém vê o rosto: ele tira do manto um caco de espelho do tamanho de uma mão e olha para ele.');
  await say('O Espelho nos mostrou o seu rosto antes de você nascer aqui. — Ele vai mostrar de novo. Para outros. Seis ainda dormem, Fecho.', 'calamo26');
  await say('* E ele entra no caco. Como quem entra por uma porta. O caco cai no chão, vazio, e reflete uma sala que não existe no vale.');
  darEquip3('cacoEspelho26'); sfx('item');
  await say('[GANHOU: O CACO DE ESPELHO (+14 ATQ, +14 MAG, +1 VEL). — Ele fugiu por um espelho. Isso não é magia que eu conheça. Isso é um DELES.]', 'sis');
  await say('Ninguém leva o mordomo. — Patrão... obrigado. Eu não sabia que eu me importava com quem me guarda. Eu me importo.', 'amp');
  await say('* A Lys, da Floresta, desce da árvore pela primeira vez. Olha o caco. Olha o baú. "Eu vou escrever para a Sentinela. Ela vai querer saber que você lutou para NÃO juntar." E sobe de novo.');
  mudaRel6({ vidro: 1, salgema: 1 }); insp10b26();
  F.c26Ordem = true; await fadeOut(14);
}
function insp10b26() { G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); }

// ---------- quando os eventos acontecem (de manhã, depois de dormir) ----------
{ const _ds26 = descansar3; descansar3 = async function () {
  const r = await _ds26.apply(this, arguments);
  const F = G.flags, d = dia5();
  try {
    if (doisG26() && !F.c26Dois) await eventoDois26();
    else if (F.c26Dois && !F.c26Emb && d >= (F.c26DiaDois || 0) + 2) await eventoEmbaixadas26();
    else if (F.c26Dois && !F.c26Ordem && (F.c26Emb || F.c26Resp === 'silencio') && d >= (F.c26DiaEmb != null ? F.c26DiaEmb : (F.c26DiaDois || 0)) + 2) await eventoOrdem26();
  } catch (e) { }
  salvar3(); return r; }; }

// ---------- 4) na luta: o peso ----------
{ const _nr26 = novaRodada; novaRodada = function () {
  if (AR && AR.rodada === 0 && !AR.peso26 && !AR.m10 && doisG26() && peso26() >= 7) { AR.peso26 = true;
    let n = 0, c = 0; for (const e of AR.u) if (e.lado === 'e' && e.hp > 0) { if (e.chefe) { aplicarEst3(e, 'grito', 1, 100, true); c++; } else if (!INIM3[e.id] || !INIM3[e.id].cap) { if (Math.random() < 0.45) { aplicarEst3(e, 'fraco', 1, 100, true); n++; } } }
    if (n || c) setTimeout(() => { if (AR && !AR.fimFeito) falaArena((n ? n + ' inimigo(s) reconhece(m) o Baú dos Dois e hesita(m): FRACO.' : '') + (c ? (n ? ' ' : '') + 'O chefe sabe quem você é: começa com GRITO.' : '')); }, 600);
  }
  return _nr26.apply(this, arguments); }; }

// ---------- 5) o que se fala ----------
const FALA26 = {
  zacarias: 'Dois, hein? — Eu fiz o portão para segurar caçador. Vou ter que fazer outro para segurar peregrino.',
  fia: 'Tem gente vindo de longe pedir benção para o seu baú, menino. Eu mando lavar as mãos primeiro.',
  quirino: 'Meu avô contava das Sete Guerras. Ele dizia que o mundo só não acabou porque ninguém teve dois. — Eu não vou contar essa parte para as crianças.',
  juvenal: 'Pintei uma placa nova pro portão: "AQUI MORAM DOIS". O Zacarias mandou tirar. Eu pintei menor.',
  osvaldo: 'O lampião da praça pisca quando o mordomo passa. E vibra quando o Sino passa. Eu anoto tudo. Ninguém me pediu, mas eu anoto.',
  lurdinha: 'Os meninos de Pedra-Moura acham que o Sino morde. Eu disse que só morde quem foge. Agora ninguém foge de nada. Funcionou!',
  zelia: 'Lavei a capa do mordomo e ela não molhou. A água não ficou nela. — Eu não lavo mais. Eu só dobro.',
  afonso: 'Agora eu cozinho para quarenta e dois, e um deles é um sino que não come mas quer prato. Eu ponho o prato.',
  josue: 'A rede do rio pegou um bilhete numa garrafa: "baú dos dois, me ajuda". De onde veio, eu não sei. Rio abaixo não tem ninguém.',
  cotinha: 'Fiz um bordado do baú com dois na tampa. A Neide disse que é perigoso. Eu bordei uma Lume em cima, para proteger.',
  severino: 'Vi gente de manto cinza na estrada, rezando de joelhos para o vale. Eu não gostei. Reza de joelhos para gente viva não presta.',
  marieta: 'As crianças inventaram uma brincadeira nova: "Édito". Um é o baú, os outros são os reinos, e todo mundo tem que fingir que não tem medo.',
  dita: 'Vendi pão para um anão, uma elfa e uma mulher do deserto na mesma manhã. No mesmo balcão. Isso nunca aconteceu no mundo, eu acho.',
  tonico: 'Quando eu crescer eu vou ter TRÊS! — Brincadeira, Dona Neide. Brincadeira.'
};
{ const _fm26 = falaMorador5; falaMorador5 = function (k) {
  const F = G.flags; if (F.c26Dois && FALA26[k]) { const v = (F.f26v = F.f26v || {}); if (!v[k]) { v[k] = 1; return FALA26[k]; } }
  return _fm26.apply(this, arguments); }; }
if (typeof FALA12 !== 'undefined') for (const [k, L] of Object.entries({
  feira: ['* A feirante abaixa a voz: "Diz que o baú tem dois dos Sete. Meu primo jura que viu o Sino passar voando. Sino não voa. Mas meu primo jura."'],
  guarda: ['* O guarda do portão finge que não te vê. Depois olha de novo. "Ordem da Chancelaria: não encarar o Baú dos Dois. Eu não estou encarando. Eu estou... conferindo."'],
  poeta: ['* O poeta de esquina já tem uma balada nova: "O Baú dos Dois e o Édito de Pedra". Ele cobra mais caro por essa. "É a mais pedida. Todo mundo gosta de ter medo cantando."'],
  pregoeiro: ['* O pregoeiro lê um aviso: "A Coroa lembra a todos que o Édito dos Sete continua valendo. Quem souber de um terceiro, avise." Ele olha para você e lê mais baixo.'],
  crianca: ['* Uma menina corre atrás de você: "É verdade que você tem um sino e uma ampulheta? Me mostra? Só um pouquinho?" A mãe puxa ela pelo braço, branca.'],
  salgema: ['* Um pescador de Salgema: "A Santa rezou três dias quando soube dos dois. Não por medo de você. Por medo de quem vai querer o que você tem."'],
  anao: ['* Um anão encosta a orelha numa parede e depois em você: "Hm. Os martelos lá embaixo ficam quietos quando você passa. Isso só aconteceu uma vez. Antes da Coroa."'],
  dragao: ['* O dragão velho fareja a sua tampa e solta fumaça pelo nariz: "Dois daqueles. Os Sopros não dormiriam tranquilos com isso. Eu também não durmo."']
})) { const F0 = FALA12[k]; if (typeof F0 === 'function') FALA12[k] = () => { const L0 = F0().slice(); if (G.flags.c26Dois) L0.push(...L); return L0; }; }

// ---------- 6) O PESO DO BAÚ, no Catálogo ----------
const RUMORES26 = { espelho: 'O ESPELHO: na Floresta de Vidro, "onde as árvores refletem quem não está". As caravanas evitam uma clareira inteira.', tinteiro: 'O TINTEIRO: debaixo da Chancelaria de Auren, num arquivo que não aparece em planta nenhuma. Os escrivães mais velhos não descem lá.', caixa: 'A CAIXA DE MÚSICA: numa vitrine de antiquário de Auren, tocando sozinha de noite. (Isso todo mundo sabe. Ninguém compra.)', urna: 'A URNA: nas catacumbas de Salgema, onde os mortos do mar são queimados. A Santa nunca desce lá. Nunca.', gaiola: 'A GAIOLA: no pico mais alto do Norte, onde o vento para. Os dragões não voam por cima daquele pico.' };
async function telaPeso26() {
  const F = G.flags, p = peso26(), R = rel6();
  const mot = [['Ampulheta (' + nmA26() + ')', F.c5Amp3 || F.c5Fim3, 2], ['Sino (' + nmS26() + ')', F.sinoFim11, 3], ['A magia do Vão', F.c3Fim3, 2], ['A moça de âmbar', !!G.nomeMoca, 1], ['O filhote de dragão', typeof filhote3 === 'function' && !!filhote3(), 1], ['A Caixa de Pandora', F.formaPandora6, 1], ['A oitava cadeira', F.c8Fim, 1], ['A nação', F.c10Nacao, 1]];
  const visao = k => { const v = R[k] || 0, f = p >= 7; return v >= 2 ? (f ? 'respeito e um pouco de medo' : 'respeito') : v >= 0 ? (f ? 'medo educado' : 'curiosidade') : (f ? 'MEDO. Contam os seus passos.' : 'desconfiança'); };
  const it = [{ label: 'Peso: ' + p + ' de 12', right: titulo26(), d: 'O mundo te chama de "' + titulo26() + '". ' + (doisG26() ? 'Nenhum rei da história teve dois Guardados ao mesmo tempo. O Édito dos Sete diz que quem tem dois é "perigo de todos".' : 'Ainda é só um. O mundo olha, mas ainda não se mexe.') }];
  for (const [nm, ok, v] of mot) it.push({ label: (ok ? '+' + v + ' ' : '   ') + nm, right: ok ? 'sim' : '-', d: ok ? 'Isso pesa. As pessoas sabem.' : 'Ainda não.' });
  for (const k of Object.keys(REINOS6)) it.push({ label: REINOS6[k].nm, right: visao(k), d: REINOS6[k].d + ' Hoje sentem por você: ' + visao(k) + '.' });
  if (F.c26Resp) it.push({ label: 'A resposta do vale', right: { mostrar: 'mostrou', jurar: 'jurou', silencio: 'calou' }[F.c26Resp], d: { mostrar: 'Você abriu a tampa no portão. O mundo viu os dois. Quem tem coragem respeita; quem não tem, foge.', jurar: '"Nunca os sete", escrito no portão. Salgema e a Floresta confiam um pouco mais. Quem quer os sete leu como desafio.', silencio: 'Você não disse nada. As estradas disseram por você: hoje já falam que você tem três.' }[F.c26Resp] });
  if (F.c26Mapa) for (const [k, s] of Object.entries(RUMORES26)) it.push({ label: 'Rumor: ' + k, right: 'mapa', d: s });
  await list({ x: -OXW() + Math.max(6, (W - 260) / 2), y: 36, w: Math.min(W - 12, 260), title: 'Catálogo: O Peso do Baú', items: it.map(x => ({ label: x.label, right: x.right, d: x.d })), desc: n => it[n] && it[n].d, descY: 200 });
}
SEDE_EXTRA3.push({ k: 'peso26', label: 'O Peso do Baú', cond: () => peso26() >= 4, d: 'O que o mundo acha do que você carrega.', run: telaPeso26 });
