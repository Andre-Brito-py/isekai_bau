// ================= O COMÉRCIO DA CIDADE (T3 v22) =================
// Pedido do usuário: "adicione também questões comerciais da cidade, produtos vendidos diferenciados que somente a cidade do
// jogador possa, devido a fatores tecnológicos do ônibus e do fone da Lume (que também foi algo tecnológico levado ao outro mundo)".
// - O BALCÃO DO 31 (cena de abertura, quando o vale já é cidade): mercadores batem na porta querendo o que só existe aqui. A
//   Ofélia vira escrivã do comércio, o Elias (ou o Afonso) cuida do armazém. A Lume empresta o FONE REMENDADO para a oficina.
// - PRODUTOS que só a cidade faz, um por invenção da Oficina do 31 (lampião de pedra-luz, roda de seiva, relógio de engrenagem,
//   trompa dobrada, par de conchas-que-cantam, lâmina de faísca, cartilha da prensa) + DOIS ESTUDOS NOVOS a partir do fone da
//   Lume: a CONCHINHA DE OUVIDO (ímã + "cabelo de cobre" enrolado + membrana: a voz da concha só para um ouvido) e a CONCHA QUE
//   LEMBRA (o primeiro gravador: a roda de engrenagem gira um disco de cera e a agulha risca o som; o DISCO DE CANÇÃO com a voz
//   da Lume). Produção diária no ARMAZÉM (conta ao descansar).
// - SEIS MERCADOS (os reinos): cada um paga mais por umas coisas e menos por outras; o preço sobe e desce todo dia; vender muito
//   do mesmo satura (o preço cai e volta devagar); a relação com o reino mexe no preço. CARROÇAS levam a carga e voltam em dias.
// - AS QUESTÕES: o MONOPÓLIO DA LUZ (em Auren, luz é da Lanterna: o Fiscal cobra 30% sobre a pedra-luz; pagar, passar pela Dobra
//   sem imposto e com risco, ou vender em outro lugar; com a Oitava Cadeira, "cidade de Pilar é porto livre": 10%), caminhos com
//   bandidos (a trompa espanta), pedágio, encomendas especiais, a Guilda de Auren tentando COPIAR (a luz deles tremula).
// - INVESTIR: o dinheiro do comércio volta para a cidade (oficinas maiores, armazém, segunda carroça, casa de câmbio de material).

const PROD9 = {
  lampiao: { nm: 'Lampião de Pedra-Luz', inv: 'lente', p: 12, dia: 2, luz: true, d: 'Luz branca que não tremula e não precisa de óleo. Só existe um lugar no mundo que faz.' },
  roda: { nm: 'Roda de Seiva', inv: 'roda', p: 18, dia: 1, d: 'Roda dura e macia ao mesmo tempo. Carroça que não pula na pedra.' },
  relogio: { nm: 'Relógio de Engrenagem', inv: 'engrenagem', p: 30, dia: 1, d: 'Dentes que conversam com dentes. Marca a hora sem sol e sem areia.' },
  trompa: { nm: 'Trompa Dobrada', inv: 'buzina', p: 15, dia: 1, d: 'Bronze dobrado três vezes. Ouve-se do outro lado do vale.' },
  concha: { nm: 'Par de Conchas-que-Cantam', inv: 'radio', p: 40, dia: 1, d: 'O que se diz numa, a outra repete. Duas cidades conversando sem cavalo.' },
  faisca: { nm: 'Lâmina de Faísca', inv: 'bateria', p: 38, dia: 1, d: 'Ferro temperado com o raio que dorme no fole. Corta mais fundo, pesa menos.' },
  cartilha: { nm: 'Cartilha da Prensa', inv: 'letreiro', p: 5, dia: 6, d: 'Cem páginas iguais num dia. Os setes tortos, à mão, pelo Juvenal.' },
  ouvido: { nm: 'Conchinha de Ouvido', inv: 'fone', p: 55, dia: 1, d: 'Do fone da Lume. A voz da concha, só para um ouvido. Ninguém do lado escuta.' },
  disco: { nm: 'Disco de Canção', inv: 'gravador', p: 70, dia: 1, d: 'Um disco de cera que canta com a voz da Lume. Gira, e ela está ali.' }
};
const ORD9 = ['lampiao', 'roda', 'relogio', 'trompa', 'concha', 'faisca', 'cartilha', 'ouvido', 'disco'];
const MERC9 = {
  auren: { nm: 'Auren', dias: 2, d: 'A capital. Paga bem por luz e por novidade, mas a LUZ é monopólio da Lanterna.', dem: { lampiao: 1.6, roda: 1.0, relogio: 1.3, trompa: 0.7, concha: 1.4, faisca: 0.9, cartilha: 1.2, ouvido: 1.5, disco: 1.1 }, cond: () => true },
  sul: { nm: 'As Caravanas do Sul', dias: 3, d: 'Compram de tudo e vendem para todo mundo. Pagam médio, nunca saturam rápido.', dem: { lampiao: 1.1, roda: 1.4, relogio: 1.1, trompa: 1.0, concha: 1.1, faisca: 1.0, cartilha: 0.9, ouvido: 1.1, disco: 1.2 }, sat: 0.5, cond: () => true },
  salgema: { nm: 'Salgema', dias: 2, d: 'A cidade do sal e da Santa. Escolas, barcos e capelas escuras.', dem: { lampiao: 1.4, roda: 0.9, relogio: 1.0, trompa: 1.2, concha: 1.3, faisca: 0.6, cartilha: 1.7, ouvido: 1.0, disco: 1.4 }, cond: () => !!G.flags.c6Santa },
  forja: { nm: 'Fundo-de-Forja', dias: 3, d: 'Os anões do Martelo. Minas escuras, barulho de bigorna, orgulho de ferreiro.', dem: { lampiao: 1.6, roda: 1.2, relogio: 1.5, trompa: 0.8, concha: 1.0, faisca: 1.0, cartilha: 0.7, ouvido: 1.4, disco: 0.6 }, cond: () => !!G.flags.c6Martelo },
  norte: { nm: 'O Norte', dias: 4, d: 'Os dragões e a tundra. Trompas para chamar de longe, rodas para a neve, lâminas.', dem: { lampiao: 1.0, roda: 1.3, relogio: 0.6, trompa: 1.7, concha: 1.1, faisca: 1.4, cartilha: 0.5, ouvido: 1.1, disco: 0.8 }, cond: () => !!(G.flags.c5Fim3 || G.flags.c6Init) },
  vidro: { nm: 'A Floresta de Vidro', dias: 3, d: 'Os elfos. Têm luz de cristal e não querem a sua; querem MÚSICA e quem escute longe.', dem: { lampiao: 0.5, roda: 0.6, relogio: 0.8, trompa: 0.6, concha: 1.2, faisca: 0.5, cartilha: 1.1, ouvido: 1.5, disco: 1.9 }, cond: () => !!G.flags.c6Vidro }
};
const ORDM9 = ['auren', 'sul', 'salgema', 'forja', 'norte', 'vidro'];
const INVEST9 = {
  oficinas: { nm: 'Oficinas maiores', c: 260, d: 'Cada produto sai +1 por dia.', max: 2 },
  armazem: { nm: 'Armazém Grande', c: 180, d: 'O armazém guarda o dobro de cada coisa (24).', max: 1 },
  carroca: { nm: 'Segunda Carroça', c: 240, d: 'Duas carroças na estrada ao mesmo tempo.', max: 1 },
  cambio: { nm: 'Casa de Câmbio', c: 150, d: 'Comprar madeira, pedra, ferro e couro no balcão (para a Oficina e a Forja).', max: 1 },
  guarda: { nm: 'Escolta da Cidade', c: 200, d: 'Os soldados que voltaram de meia acompanham as carroças: bandido não chega perto.', max: 1, cond: () => G.flags.c8Soldados && G.flags.c8Soldados !== 'casa' }
};
const COM9 = () => { const C = G.flags.com9 = G.flags.com9 || { est: {}, car: [], dia: null, sat: {}, dem: {}, inv: {}, total: 0, vendas: 0 }; C.est = C.est || {}; C.car = C.car || []; C.sat = C.sat || {}; C.dem = C.dem || {}; C.inv = C.inv || {}; return C; };
const temProd9 = k => temInv6(PROD9[k].inv);
const capArm9 = () => (COM9().inv.armazem ? 24 : 12);
const prodDia9 = k => PROD9[k].dia + (COM9().inv.oficinas || 0);
const maxCar9 = () => (COM9().inv.carroca ? 2 : 1);
const pilar9 = () => !!G.flags.c8Fim;
function taxa9(m, k) { if (m !== 'auren') return m === 'sul' ? 0.05 : 0; if (PROD9[k].luz) return pilar9() ? 0.1 : 0.3; return pilar9() ? 0.05 : 0.1; }
function preco9(m, k) { const C = COM9(), M = MERC9[m], d = (C.dem[m] && C.dem[m][k]) || 1, s = (C.sat[m] && C.sat[m][k]) || 0, rel = (rel6()[m] || 0);
  return Math.max(1, Math.round(PROD9[k].p * (M.dem[k] || 1) * d * (1 - s) * (1 + rel * 0.06))); }
function diasCar9(m) { return Math.max(1, MERC9[m].dias - (m === 'auren' && temInv6('estrada') ? 1 : 0) - (temInv6('roda') && MERC9[m].dias >= 3 ? 1 : 0)); }

// ---------- os dois estudos novos (do fone da Lume) ----------
Object.assign(INV6, {
  fone: { nm: 'Conchinha de Ouvido', peca: 'o fone da Lume', quem: 'a Ofélia, o Tiago e a Lume', custo: { ferro: 4, couro: 3, pedra: 2 }, dias: 2, req: ['radio'],
    d: 'A Lume emprestou o fone remendado. Por dentro: uma pedrinha que puxa ferro, um fio de cobre fino como cabelo enrolado nela, e uma pele que treme. "Um alto-falante pequenininho", disse o Tiago. A Ofélia enrolou cobre a noite inteira.',
    ef: 'Produto novo: CONCHINHA DE OUVIDO (a voz da concha só para um ouvido). Os reinos pagam muito.' },
  gravador: { nm: 'Concha que Lembra', peca: 'o fone e o motor juntos', quem: 'o mordomo, o Tiago e a Lume', custo: { madeira: 6, ferro: 6, pedra: 3 }, dias: 3, req: ['fone', 'engrenagem'],
    d: 'Se a pele do fone treme com a voz, uma agulha presa nela pode RISCAR a voz na cera. E se a engrenagem girar a cera certinho, a agulha lê o risco de volta. O mordomo chamou de "um relógio que guarda som".',
    ef: 'Produto novo: DISCO DE CANÇÃO, com a voz da Lume. O mais caro de todos.' }
});
Object.assign(FALA_INV6, {
  fone: [['* Na mesa da Ofélia, uma concha do tamanho de uma noz, com um fio de cobre enrolado dentro e uma pele de tambor mais fina que papel.'], ['* A Ofélia põe a conchinha no ouvido. Do outro lado do vale, o Tiago fala baixinho na concha grande: "Ofélia. Ofélia. Você me ouve?"'], ['...Ouço. — E ninguém mais ouve. Isso é perigoso. Isso é MARAVILHOSO.', 'ofelia'], ['* A Lume pega o fone de volta, com uma volta nova de fita, mais caprichada, feita pelo Juvenal. Ela não diz nada. Ela aperta o fone na mão por um tempo comprido.']],
  gravador: [['* Um disco de cera girando em cima de uma engrenagem de relógio. Uma agulha presa numa pele de tambor. Um funil de lata.'], ['Canta, Lume. Qualquer coisa. Pro funil.', 'tiago'], ['* Ela canta três versos, envergonhada, olhando para o chão. A agulha risca. O mordomo vira a engrenagem para trás, devagar, e põe a agulha no começo.'], ['* E o disco canta. Com a voz dela. Chiando, pequena, de longe, mas é ela.']]
});
function abreEstudos9() { if (G.flags.com9Intro) for (const k of ['fone', 'gravador']) if (!ORD6.includes(k)) ORD6.push(k); }
{ const _vc9 = vmConstruir; vmConstruir = function () { abreEstudos9(); return _vc9.apply(this, arguments); }; }
// a Lume ouvindo a própria voz (momento do casal), quando a Concha que Lembra fica pronta
{ const _ci9 = cenaInvencao6; cenaInvencao6 = async function (k) { const r = await _ci9.apply(this, arguments);
  if (k === 'gravador' && !G.flags.disco9) { G.flags.disco9 = true;
    cena3(t => bgCasaBau6(t), [atorEu(110, 180), atorLume3(146, 178, 'frente')]); await fadeIn(14);
    await say('* De noite, na Casa do Baú. Em cima da mesa, o primeiro disco. O único que ninguém vai vender: o dos três versos envergonhados.');
    await say('Eu odeio a minha voz gravada. — Toda pessoa do mundo odeia a própria voz gravada. Isso é uma regra. Eu acabei de descobrir.', 'lume');
    await say('* O baú gira a engrenagem. A agulha desce. Os três versos enchem a sala, chiando.');
    await say('...Você vai ficar ouvindo isso quando eu não estiver aqui?', 'lume');
    await say('Vou ficar ouvindo isso quando você ESTIVER aqui.', 'me');
    await say('* Ela fica vermelha até a chama. Depois, devagar, ela pega o disco, sopra a poeira, e guarda dentro da tampa. Ela mesma. Do lado da estante das lembranças.');
    await say('[Registro: um disco guardado. — Ele não é uma lembrança. Ainda. Mas eu arrumei um lugar bom para ele.]', 'sis');
    await fadeOut(14);
  }
  return r; }; }

// ---------- a abertura: o Balcão do 31 ----------
const pendCom9 = () => !!(G.flags.cidade8 && !G.flags.com9Intro && !(typeof VM !== 'undefined' && (VM.cut5 || VM.cut6)));
async function cenaBalcao9() {
  G.flags.com9Intro = true; abreEstudos9();
  const elias = G.flags.c8Soldados !== 'casa' || true;
  cena3(t => bgCidade8(t, 'manha'), so7([...grupo7(90), { x: 168, y: 178, img: t => pessoa5(M3.ofelia && M3.ofelia.pele ? M3.ofelia : FORA6[2], Math.floor(t / 30), 'f', '') }, atP7(RECRUTA7, 198, 182), atM7('zacarias', 228, 178)])); await fadeIn(16);
  await say('* Na porta da feira nova, uma fila de carroças que não são de gente querendo morar: são de gente querendo COMPRAR. Mercadores de Auren, do Sul, de Salgema. Um anão de barba trançada. Uma elfa de capuz que pergunta, baixinho, se é verdade que aqui tem "luz que não pisca".');
  await say('Pedra-luz, eles querem. Roda de seiva. A concha que fala. — Chefe, eles querem tudo que a oficina fez. E pagam em PRATA.', 'zacarias');
  await say('* O Tiago coça a cabeça. Ele olha o ônibus, parado do lado da oficina, com o capô aberto e o banco do motorista onde ninguém senta.');
  await say('No meu mundo, isso tinha nome. Uma cidade que faz uma coisa que ninguém mais faz. — Eles chamavam de "exportar". E de "ficar rico". Nessa ordem.', 'tiago');
  await say('[Análise: tudo o que a Oficina do 31 fez é ÚNICO. Ninguém no mundo tem o modelo. A Guilda de Auren já tentou copiar a pedra-luz: a luz deles tremula. — Proposta: um balcão de comércio. Uma escrivã, um armazém, carroças.]', 'sis');
  await say('A escrivã sou eu. Eu já carimbo tudo mesmo. Eu carimbo o vento se deixar.', 'ofelia');
  await say(G.flags.c8Soldados === 'casa' ? 'E o armazém fica comigo. Eu sei contar batata. Batata e lampião é a mesma coisa: tem que contar duas vezes.' : 'E o armazém fica comigo e com os rapazes. A gente sabe contar batata. Batata e lampião é a mesma coisa: conta duas vezes.', 'recruta7');
  await fadeOut(10);
  cena3(t => bgCidade8(t, 'tarde'), [atorEu(100, 184), atorLume3(132, 182, 'frente'), atorSp('tiago', 168, 182)]); await fadeIn(12);
  await say('* De tarde, a Lume aparece na oficina com a mão fechada. Ela abre: o fone. O fone de fio remendado com fita, o da Terra. O que ela escutava os ensaios de volta no 31.');
  await say('O Tiago disse que dentro de um fone tem um alto-falante pequeno. — Que se a Oficina entender o fone, faz a concha falar baixinho, só para um ouvido. E que depois dá até para GUARDAR uma voz.', 'lume');
  await say('* Ela segura o fone mais um pouco. É a única coisa que ela trouxe de lá.');
  await say('Empresta. Três dias. — Você devolve com a fita. Eu gosto da fita.', 'lume');
  await say('Devolvo com a fita.', 'me');
  await say('[Estudos novos na Oficina do 31: CONCHINHA DE OUVIDO (depois da Concha-que-Canta) e CONCHA QUE LEMBRA (depois da conchinha e do moinho). — E o BALCÃO DO COMÉRCIO abriu: na feira da cidade nova, ou pelo Catálogo.]', 'sis');
  await fadeOut(12);
}
{ const _vmA9 = vmAtualiza; vmAtualiza = function () { const r = _vmA9.apply(this, arguments);
  try { if (!VM.acao && !VM.ocup && !UI.top() && V.fade < 0.3 && pendCom9() && !(typeof pendLore19 === 'function' && pendLore19())) VM.acao = { tipo: 'obj', o: { k: 'com9Intro' } }; } catch (e) { }
  return r; }; }
{ const _vu9 = vmUsar; vmUsar = async function (o) {
  if (o && o.k === 'com9Intro') { await cenaBalcao9(); return 'saiu'; }
  if (o && o.k === 'feira8' && G.flags.com9Intro) { const i = await list({ x: -OXW() + Math.max(6, (W - Math.min(170, W - 12)) / 2), y: 70, w: Math.min(170, W - 12), title: 'A Feira', items: [{ label: 'Balcão do Comércio', d: 'O armazém, as carroças, os mercados.' }, { label: 'Passear pela feira', d: 'Ver o que tem.' }], desc: n => [ 'O armazém, as carroças, os mercados.', 'Ver o que tem.'][n] });
    if (i === 0) { await telaComercio9(); return; } if (i < 0) return; }
  return _vu9.apply(this, arguments);
}; }
SEDE_EXTRA3.push({ k: 'comercio9', label: 'Comércio da cidade', cond: () => !!G.flags.com9Intro, d: 'O Balcão do 31: armazém, carroças, mercados, investimentos.', run: () => telaComercio9() });

// ---------- o dia: produção, preços, carroças que voltam ----------
function passaDias9() { const C = COM9(), hoje = dia5(); if (C.dia == null) { C.dia = hoje; return 0; } const n = Math.min(5, Math.max(0, hoje - C.dia)); C.dia = hoje; if (!n) return 0;
  for (let d = 0; d < n; d++) {
    for (const k of ORD9) if (temProd9(k)) C.est[k] = Math.min(capArm9(), (C.est[k] || 0) + prodDia9(k));
    for (const m of ORDM9) { C.sat[m] = C.sat[m] || {}; C.dem[m] = C.dem[m] || {}; for (const k of ORD9) { C.sat[m][k] = Math.max(0, ((C.sat[m][k] || 0) * 0.7) - 0.01); const v = (C.dem[m][k] || 1) + (Math.random() - 0.5) * 0.16; C.dem[m][k] = Math.max(0.75, Math.min(1.3, v * 0.9 + 0.1)); } }
  }
  return n; }
async function voltaCarrocas9(L) { const C = COM9(), hoje = dia5(), voltam = C.car.filter(c => hoje >= c.fim); C.car = C.car.filter(c => hoje < c.fim);
  for (const c of voltam) {
    let v = c.valor, ev = '';
    const r = Math.random();
    if (r < 0.14) { if (COM9().inv.guarda || temInv6('buzina')) ev = (COM9().inv.guarda ? 'A escolta' : 'A trompa da carroça') + ' espantou bandidos na estrada.'; else { const perd = Math.round(v * 0.3); v -= perd; ev = 'Bandidos na estrada levaram ' + perd + 'c.'; } }
    else if (r < 0.24 && c.m === 'auren' && c.dobra) { const perd = Math.round(v * 0.5); v -= perd; mudaRel6({ auren: -1 }); ev = 'O Fiscal da Lanterna pegou a carga pela Dobra: confiscou ' + perd + 'c. (Auren -1)'; }
    else if (r < 0.34) { const b = Math.round(v * 0.2); v += b; ev = 'Encomenda especial no caminho: +' + b + 'c.'; }
    else if (r < 0.40 && c.m !== 'auren') { ev = 'Um mercador de Auren tentou comprar a ROTA. A Ofélia carimbou "NÃO" três vezes.'; }
    G.cobres3 = (G.cobres3 || 0) + v; C.total += v; C.vendas++; if (MERC9[c.m] && Math.random() < 0.5) { const o = {}; o[c.m] = 1; if ((rel6()[c.m] || 0) < 2) mudaRel6(o); }
    L.push('Carroça de ' + MERC9[c.m].nm + ': +' + v + 'c.'); if (ev) L.push('  ' + ev);
  } }
{ const _ds9 = descansar3; descansar3 = async function () { const r = await _ds9.apply(this, arguments);
  if (!G.flags.com9Intro) return r; const n = passaDias9(), L = []; await voltaCarrocas9(L);
  if (n) { const P = ORD9.filter(temProd9).map(k => prodDia9(k) * n); if (P.length) L.unshift('Armazém: ' + P.reduce((s, x) => s + x, 0) + ' produtos novos.'); }
  if (L.length) { sfx('item'); await panel(L.map(l => l.length > 40 ? l.slice(0, 40) : l), { title: 'Balcão do 31', x: -OXW() + Math.max(6, (W - Math.min(260, W - 12)) / 2), y: 70, w: Math.min(260, W - 12) }); salvar3(); }
  return r; }; }

// ---------- a tela do Balcão ----------
function quebra9(s, w) { const P = s.split(' '), L = []; let l = ''; for (const p of P) { const t = l ? l + ' ' + p : p; if (lineW(rich(t)) > w && l) { L.push(l); l = p; } else l = t; } if (l) L.push(l); return L; }
async function telaComercio9() {
  const C = COM9(); passaDias9(); { const L = []; await voltaCarrocas9(L); if (L.length) { sfx('item'); await panel(L.map(l => l.slice(0, 42)), { title: 'Voltaram', x: -OXW() + Math.max(6, (W - Math.min(260, W - 12)) / 2), y: 60, w: Math.min(260, W - 12) }); } }
  for (;;) {
    const prods = ORD9.filter(temProd9), est = prods.reduce((s, k) => s + (C.est[k] || 0), 0);
    const ops = [
      { k: 'arm', label: 'Armazém', right: est + '', d: prods.length ? 'O que a cidade fez e ainda não vendeu. Produz quando você descansa.' : 'Nada ainda: cada invenção da Oficina do 31 vira um produto.' },
      { k: 'car', label: 'Mandar carroça', right: C.car.length + '/' + maxCar9(), disabled: C.car.length >= maxCar9() || !est, d: C.car.length >= maxCar9() ? 'Todas as carroças estão na estrada.' : !est ? 'O armazém está vazio.' : 'Escolher um mercado e o que levar.' },
      { k: 'mer', label: 'Preços nos mercados', d: 'Quem paga mais pelo quê, hoje.' },
      { k: 'est', label: 'Carroças na estrada', right: C.car.length + '', d: C.car.length ? C.car.map(c => MERC9[c.m].nm + ' (' + Math.max(0, c.fim - dia5()) + 'd)').join(', ') : 'Nenhuma.' },
      { k: 'inv', label: 'Investir na cidade', d: 'O dinheiro do comércio volta para a cidade.' },
      { k: 'cam', label: 'Casa de Câmbio', disabled: !C.inv.cambio, d: C.inv.cambio ? 'Comprar material para a Oficina e a Forja.' : 'Precisa investir na Casa de Câmbio.' },
      { k: 'sair', label: 'Sair', d: 'Cobres: ' + (G.cobres3 || 0) + '. Vendido até hoje: ' + C.total + 'c em ' + C.vendas + ' viagens.' }];
    const i = await list({ x: -OXW() + Math.max(6, (W - Math.min(210, W - 12)) / 2), y: 40, w: Math.min(210, W - 12), title: 'Balcão do 31 · ' + (G.cobres3 || 0) + 'c', items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true });
    if (i < 0 || ops[i].k === 'sair') return;
    const k = ops[i].k; if (ops[i].disabled) { sfx('cancel'); continue; }
    if (k === 'arm') { const L = prods.length ? prods.map(p => PROD9[p].nm.slice(0, 20).padEnd(21, ' ') + (C.est[p] || 0) + '/' + capArm9() + ' +' + prodDia9(p) + '/d') : ['Nada ainda.']; await panel(L, { title: 'Armazém', x: -OXW() + Math.max(6, (W - Math.min(280, W - 12)) / 2), y: 40, w: Math.min(280, W - 12) }); }
    else if (k === 'mer') await telaPrecos9();
    else if (k === 'est') { await panel(C.car.length ? C.car.map(c => MERC9[c.m].nm + ': ' + c.valor + 'c, volta em ' + Math.max(0, c.fim - dia5()) + 'd') : ['Nenhuma carroça na estrada.'], { title: 'Na estrada', x: -OXW() + Math.max(6, (W - Math.min(240, W - 12)) / 2), y: 60, w: Math.min(240, W - 12) }); }
    else if (k === 'car') await mandarCarroca9();
    else if (k === 'inv') await telaInvest9();
    else if (k === 'cam') await telaCambio9();
  }
}
async function telaPrecos9() {
  const C = COM9(), ms = ORDM9.filter(m => MERC9[m].cond());
  for (;;) {
    const ops = ms.map(m => { const best = ORD9.filter(temProd9).sort((a, b) => preco9(m, b) - preco9(m, a))[0]; return { k: m, label: MERC9[m].nm, right: diasCar9(m) + 'd', d: MERC9[m].d + (best ? ' Melhor hoje: ' + PROD9[best].nm + ' (' + preco9(m, best) + 'c).' : '') }; });
    const i = await list({ x: -OXW() + Math.max(6, (W - Math.min(200, W - 12)) / 2), y: 40, w: Math.min(200, W - 12), title: 'Os mercados', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 });
    if (i < 0) return; const m = ops[i].k;
    const L = ORD9.filter(temProd9).map(p => { const t = taxa9(m, p); return PROD9[p].nm.slice(0, 22).padEnd(23, ' ') + String(preco9(m, p)).padStart(3, ' ') + 'c' + (t ? '  -' + Math.round(t * 100) + '%' : ''); });
    if (m === 'auren') L.push(pilar9() ? 'Porto livre: luz paga 10%.' : 'Luz é da Lanterna: 30%.');
    await panel(L.length ? L : ['Nada para vender ainda.'], { title: MERC9[m].nm + ' (rel. ' + (rel6()[m] || 0) + ')', x: -OXW() + Math.max(6, (W - Math.min(290, W - 12)) / 2), y: 40, w: Math.min(290, W - 12) });
  }
}
async function mandarCarroca9() {
  const C = COM9(), ms = ORDM9.filter(m => MERC9[m].cond());
  const ops = ms.map(m => { const v = ORD9.filter(temProd9).reduce((s, p) => s + Math.round((C.est[p] || 0) * preco9(m, p) * (1 - taxa9(m, p))), 0); return { k: m, label: MERC9[m].nm, right: diasCar9(m) + 'd', d: 'Levando tudo do armazém: uns ' + v + 'c (antes da saturação). ' + MERC9[m].d }; });
  const i = await list({ x: -OXW() + Math.max(6, (W - Math.min(210, W - 12)) / 2), y: 40, w: Math.min(210, W - 12), title: 'Para onde?', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 });
  if (i < 0) return; const m = ops[i].k;
  // escolher o que levar
  const sel = {}; for (const p of ORD9) if (temProd9(p) && (C.est[p] || 0) > 0 && (MERC9[m].dem[p] || 1) >= 1) sel[p] = true;
  for (;;) {
    const ps = ORD9.filter(p => temProd9(p) && (C.est[p] || 0) > 0);
    const its = ps.map(p => ({ k: p, label: (sel[p] ? '[x] ' : '[ ] ') + PROD9[p].nm.slice(0, 26), right: (C.est[p] || 0) + '×' + preco9(m, p), d: PROD9[p].d + (taxa9(m, p) ? ' Imposto: ' + Math.round(taxa9(m, p) * 100) + '%.' : '') }));
    its.push({ k: 'ok', label: '> Partir', d: 'A carroça sai agora. Volta em ' + diasCar9(m) + ' dia(s) (contam quando você descansa).' });
    const j = await list({ x: -OXW() + Math.max(6, (W - Math.min(268, W - 12)) / 2), y: 36, w: Math.min(268, W - 12), title: 'Levar para ' + MERC9[m].nm, items: its, desc: n => its[n] && its[n].d, descY: 196 });
    if (j < 0) return; const q = its[j].k;
    if (q !== 'ok') { sel[q] = !sel[q]; sfx('select'); continue; }
    const leva = ORD9.filter(p => sel[p] && (C.est[p] || 0) > 0); if (!leva.length) { sfx('cancel'); continue; }
    let dobra = false;
    if (m === 'auren' && leva.some(p => PROD9[p].luz) && !pilar9()) {
      if (!G.flags.fiscal9) await cenaFiscal9();
      const e = await escolhaD20('* A carga tem LUZ. Em Auren, luz é da Lanterna.', [{ curto: 'Pagar o imposto', txt: 'Pagar os 30% do Fiscal da Lanterna.' }, { curto: 'Pela Dobra', txt: 'O baú dobra a carga direto para o mercado: sem imposto, mas se o Fiscal pegar, confisca metade.' }], 'n');
      dobra = e.i === 1;
    }
    let valor = 0; C.sat[m] = C.sat[m] || {};
    for (const p of leva) { const n = C.est[p]; for (let u = 0; u < n; u++) { valor += Math.round(preco9(m, p) * (1 - (dobra && PROD9[p].luz ? 0 : taxa9(m, p)))); C.sat[m][p] = Math.min(0.6, (C.sat[m][p] || 0) + 0.04 * (MERC9[m].sat || 1)); } C.est[p] = 0; }
    C.car.push({ m, valor, fim: dia5() + diasCar9(m), dobra }); sfx('door');
    await say('* A carroça de roda de seiva sai pelo portão, carregada, com a bandeira da cidade na traseira. A Ofélia carimba a guia. O Elias conta as caixas duas vezes. Valor estimado: ' + valor + ' cobres.');
    salvar3(); return;
  }
}
async function cenaFiscal9() {
  G.flags.fiscal9 = true;
  await say('* No portão, um homem magro de farda azul e luvas brancas, com um livro-caixa debaixo do braço e uma lanternazinha presa no chapéu.');
  await say('Fiscal da Lanterna, a serviço da Chancelaria. — Toda LUZ vendida em Auren pertence à Sereníssima. Desde sempre. Está escrito. Trinta por cento sobre cada lampião de pedra-luz.', 'arauto7');
  await say('Trinta? Isso é roubo com carimbo.', 'rita');
  await say('[É a lei de Auren. — Mas é a lei SÓ de Auren. Em Salgema e em Fundo-de-Forja, ninguém cobra pela luz. E existe outro caminho: a Dobra. Sem imposto. Com risco.]', 'sis');
  if (pilar9()) await say('Mas... a cidade de um Pilar é porto livre. Dez por cento, então. — Por cortesia.', 'arauto7');
}
async function telaInvest9() {
  const C = COM9();
  for (;;) {
    const ks = Object.keys(INVEST9).filter(k => !INVEST9[k].cond || INVEST9[k].cond());
    const ops = ks.map(k => { const I = INVEST9[k], lv = C.inv[k] || 0, cheio = lv >= I.max, c = I.c * (lv + 1); return { k, label: I.nm + (I.max > 1 ? ' ' + lv + '/' + I.max : ''), right: cheio ? 'feito' : c + 'c', disabled: cheio || (G.cobres3 || 0) < c, d: I.d + (cheio ? '' : ' Custa ' + c + 'c.') }; });
    const i = await list({ x: -OXW() + Math.max(6, (W - Math.min(220, W - 12)) / 2), y: 40, w: Math.min(220, W - 12), title: 'Investir · ' + (G.cobres3 || 0) + 'c', items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true });
    if (i < 0) return; const k = ops[i].k; if (ops[i].disabled) { sfx('cancel'); continue; }
    const I = INVEST9[k], c = I.c * ((C.inv[k] || 0) + 1); G.cobres3 -= c; C.inv[k] = (C.inv[k] || 0) + 1; sfx('crit'); shake(3);
    await say({ oficinas: '* O Zacarias e os rapazes de meia levantam um galpão novo do lado da oficina. Duas bancadas a mais. O Juvenal pinta "31" na porta, torto.', armazem: '* O armazém ganha um andar de cima. O Elias conta as prateleiras novas duas vezes. Depois três.', carroca: '* Uma segunda carroça de roda de seiva, com a bandeira da cidade. O Tiago pinta "32" nela. "É a irmã mais nova."', cambio: '* Uma salinha do lado do correio, com balança, pesos de bronze e a Ofélia de óculos. Agora dá para comprar madeira, pedra, ferro e couro.', guarda: '* Os soldados que voltaram de meia pegam a lança de novo, mas de outro jeito: para ir JUNTO das carroças. Ninguém mais toca neles na estrada.' }[k]);
    salvar3();
  }
}
const CAMBIO9 = { madeira: 6, pedra: 6, ferro: 10, couro: 8 };
async function telaCambio9() {
  for (;;) {
    const M = vila3().mat, ops = Object.keys(CAMBIO9).map(m => ({ k: m, label: '5 ' + NOME_MAT9[m], right: CAMBIO9[m] * 5 + 'c', disabled: (G.cobres3 || 0) < CAMBIO9[m] * 5, d: 'Você tem ' + (M[m] || 0) + ' ' + NOME_MAT9[m] + ' e ' + (G.cobres3 || 0) + ' cobres.' }));
    const i = await list({ x: -OXW() + Math.max(6, (W - Math.min(180, W - 12)) / 2), y: 50, w: Math.min(180, W - 12), title: 'Casa de Câmbio', items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true });
    if (i < 0) return; if (ops[i].disabled) { sfx('cancel'); continue; } const m = ops[i].k; G.cobres3 -= CAMBIO9[m] * 5; M[m] = (M[m] || 0) + 5; sfx('item'); salvar3();
  }
}
// a Guilda de Auren tenta copiar (uma vez, depois de 3 viagens) e a fama dos produtos
{ const _vmA9b = vmAtualiza; vmAtualiza = function () { const r = _vmA9b.apply(this, arguments);
  try { const C = G.flags.com9; if (C && C.vendas >= 3 && !G.flags.copia9 && !VM.acao && !VM.ocup && !UI.top() && V.fade < 0.3) VM.acao = { tipo: 'obj', o: { k: 'copia9' } }; } catch (e) { }
  return r; }; }
{ const _vu9b = vmUsar; vmUsar = async function (o) { if (o && o.k === 'copia9') { G.flags.copia9 = true;
  cena3(t => bgCidade8(t, 'tarde'), so7([...grupo7(90), atM7('osvaldo', 180, 178), atP7(ARAUTO7, 214, 182)])); await fadeIn(12);
  await say('* Chega pelo correio, de Auren, uma caixa. Dentro, um lampião da Guilda de Auren, de âmbar lapidado, com uma luz branca. E um bilhete: "Ofereço três mil cobres pelo segredo. — A Guilda."');
  await say('* O Seu Osvaldo segura o lampião deles na frente do rosto. A luz é branca. E tremula. Bem pouquinho. Mas tremula.');
  await say('Eles lixaram o âmbar certinho. Mas não puseram o Vão dentro. — Eles não TÊM Vão. Só o chefe tem.', 'osvaldo');
  const e = await escolhaD20('* Três mil cobres. Pelo segredo da pedra-luz.', [{ curto: 'Recusar', txt: '"O segredo fica aqui."' }, { curto: 'Vender a licença', txt: '"Vendemos a licença: eles nos mandam o âmbar, a gente põe o Vão, eles revendem. Metade cada."' }], 'n');
  G.flags.copia9r = e.i;
  if (e.i === 0) { await say('* A Ofélia escreve a resposta. Uma palavra. Carimba três vezes. O preço da pedra-luz em Auren sobe, porque agora todo mundo sabe que ela é só daqui.'); const C = COM9(); C.dem.auren = C.dem.auren || {}; C.dem.auren.lampiao = 1.3; }
  else { await say('* A Guilda aceita em dois dias. Chega um carregamento de âmbar bruto toda semana. A cidade põe o Vão dentro e devolve. É menos lucro por peça, mas é lucro todo dia, e Auren fica dependendo do vale.'); G.flags.licenca9 = true; mudaRel6({ auren: 1 }); }
  await fadeOut(10); return 'saiu'; } return _vu9b.apply(this, arguments); }; }
// a licença rende um pouco todo dia
{ const _ds9b = descansar3; descansar3 = async function () { const r = await _ds9b.apply(this, arguments); if (G.flags.licenca9) G.cobres3 = (G.cobres3 || 0) + 20; return r; }; }
