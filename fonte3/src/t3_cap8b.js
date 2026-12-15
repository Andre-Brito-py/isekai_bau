// ================= CAPÍTULO 8 — A OITAVA CADEIRA (T3 v21) — HISTÓRIA =================
// PARTE A, A CIDADE: de manhã, depois do feito, gente nova chega ao vale (famílias de Auren, soldados que voltaram de meia
//   pedindo trabalho). O vale vira CIDADE (G.flags.cidade8): o bairro novo do outro lado do rio. A CARTA DA CIDADE (a 1ª lei,
//   G.flags.lei8) e o nome (pode renomear). CASAL 1: a cortina da janela nova ("quando isso acabar...").
// PARTE B, AUREN: a cidade das lanternas antes do Conselho (passeio com visitas opcionais: a padaria do pão de baú, o
//   ANTIQUÁRIO onde uma caixa de música toca sozinha à noite (pista dos Guardados, c8Caixa), a casa do Marechal (ele largou a
//   farda), a Cândida (se mandou recado). A REGRA ANTIGA: a cadeira do mar não se dá; quem senta, a cadeira ACEITA ou não.
//   Ninguém sentou nela em 300 anos sem acordar do outro lado. O baú senta.
// PARTE C, O MAR DE ANTES (rota MAR8, 13 lugares): a madeira da cadeira é a do navio do ALMIRANTE, e lembra a última viagem.
//   A MARÉ (mecânica nova). Tripulação de sal, a Bruxa do Sal (maga), caranguejos de âmbar e gaivotas-lanterna (capturáveis,
//   total 25). As 5 PÁGINAS DO DIÁRIO DE BORDO (opcional; as 5 juntas = a última página inteira). MINI-CHEFES: o IMEDIATO
//   ("ninguém senta") e a ÁGUA-VIVA-LANTERNA (digere). LUTA EM DUPLA: a prancha (o baú e a Lume). CASAL 2: a noite no mastro
//   (a Lume tem medo de mar; dorme dentro da tampa). CHEFE: O ECO DO ALMIRANTE (a maré vira mais rápido; rende a 40%).
// PARTE D, O CONSELHO: as conchas caem da cadeira. Os votos, um por um (o Brann, o Kaarvo, a Santa, o Martelo, a Sentinela;
//   o Chanceler pela Lanterna: NÃO). O DOBRADOR está em dois lugares: "eu não voto em quem eu não dobrei". LUTA: o Eco Sem Sombra.
//   O TÍTULO (O Que Guarda / O Baú Sem Fundo / A Tampa do Mundo). O baú senta. A EVOLUÇÃO: CAIXA DE PANDORA (voz de sistema).
//   CASAL 3: a sacada. GANCHO: um convite com o selo da lanterna de um olho. -> Cap. 9.

// ---------- atores ----------
const atBrann8 = (x, y) => ({ x, y, img: t => brannArt(Math.floor(t / 40)) });
const atKaarvo8 = (x, y) => ({ x, y, img: t => kaarvoArt(Math.floor(t / 30), '') });
const atSanta8 = (x, y) => ({ x, y, img: t => santaArt6(Math.floor(t / 30)) });
const atDurgo8 = (x, y) => ({ x, y, img: t => pessoa5(DURGO6, Math.floor(t / 30), 'f', '') });
const atIth8 = (x, y) => ({ x, y, img: t => ithrienArt17(Math.floor(t / 30), '') });
const atChan8 = (x, y) => ({ x, y, img: t => chancelerArt(Math.floor(t / 30)) });
const atDob8 = (x, y, eco) => ({ x, y, img: t => dobradorArt8(Math.floor(t / 14), '', eco) });
const atAlm8 = (x, y) => ({ x, y, img: t => almiranteArt8(Math.floor(t / 26), '') });
const pags8 = () => (G.flags.pag8 || []).length;
function pegaPag8(n) { const L = G.flags.pag8 = G.flags.pag8 || []; if (!L.includes(n)) L.push(n); sfx('item'); }

// ---------- cenários ----------
function bgCidade8(t, hora = 'manha') {   // o vale virando cidade: o bairro novo de pedra do outro lado do rio, andaimes, bandeira
  bgVale3(t, hora);
  for (let i = 0; i < 4; i++) { const x = W - 30 - i * 34, h = 26 + (i % 2) * 8, y = 150; bx.fillStyle = '#a8a094'; bx.fillRect(x - 14, y - h, 28, h); bx.fillStyle = ['#3a5a8a', '#8a3a2a', '#5a6a3a', '#7a4a6a'][i]; bx.beginPath(); bx.moveTo(x - 17, y - h); bx.lineTo(x, y - h - 12); bx.lineTo(x + 17, y - h); bx.fill();
    bx.fillStyle = hora === 'noite' ? '#ffd070' : '#8ab8d8'; bx.fillRect(x - 3, y - h + 8, 6, 6); if (i === 1) { bx.strokeStyle = '#7a5a3a'; for (let j = 0; j < 3; j++) bx.strokeRect(x + 14.5, y - h + j * 9 + 0.5, 8, 9); } }
  bx.fillStyle = '#5a3a1a'; bx.fillRect(W - 16, 92, 2, 40); bx.fillStyle = '#c84a3a'; bx.fillRect(W - 14, 92 + Math.round(Math.sin(t / 20)), 12, 8); bx.fillStyle = '#f0e8d0'; bx.fillRect(W - 11, 94, 6, 4);
}
function bgMar8(t) {   // o MAR DE ANTES: verde-escuro, névoa de âmbar, uma lua; o navio do Almirante ao longe
  const g = bx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0c1420'); g.addColorStop(0.55, '#1a2e3a'); g.addColorStop(1, '#0e1a22'); bx.fillStyle = g; bx.fillRect(0, 0, W, H);
  bx.fillStyle = '#f4ecd0'; bx.beginPath(); bx.arc(W * 0.78, 40, 14, 0, 7); bx.fill(); luz3(W * 0.78, 40, 60, '#f4ecd0', 0.2);
  for (let i = 0; i < 6; i++) { bx.fillStyle = 'rgba(232,176,72,0.10)'; bx.fillRect(0, 70 + i * 16 + Math.sin(t / 50 + i) * 4, W, 7); }
  for (let y = 120; y < H; y += 5) for (let x = (y % 10) * 2; x < W; x += 22) { bx.fillStyle = y % 3 ? 'rgba(120,180,200,0.25)' : 'rgba(232,176,72,0.18)'; bx.fillRect(x + Math.round(Math.sin((t + y * 3) / 20) * 4), y, 9, 1); }
}
function bgNavio8(t, noite) {   // o convés: tábuas, o mastro grande, cordas, o mar em volta
  bgMar8(t); if (noite) { bx.fillStyle = 'rgba(6,10,24,0.35)'; bx.fillRect(0, 0, W, H); }
  const yb = 186 + Math.round(Math.sin(t / 40) * 2);
  bx.fillStyle = '#5a3a20'; bx.fillRect(0, yb, W, H - yb); for (let x = 0; x < W; x += 12) { bx.fillStyle = '#4a2e18'; bx.fillRect(x, yb, 1, H - yb); }
  bx.fillStyle = '#6a4a2a'; bx.fillRect(0, yb - 10, W, 4); for (let x = 6; x < W; x += 18) { bx.fillStyle = '#5a3a1a'; bx.fillRect(x, yb - 10, 3, 10); }
  const mx = W / 2 + 70; bx.fillStyle = '#4a2e18'; bx.fillRect(mx, 0, 7, yb); bx.fillStyle = '#d8ccb0'; bx.fillRect(mx - 46, 20, 99, 60 + Math.sin(t / 30) * 3); bx.fillStyle = 'rgba(0,0,0,0.15)'; bx.fillRect(mx - 46, 50, 99, 3);
  bx.strokeStyle = 'rgba(40,24,10,0.8)'; bx.beginPath(); bx.moveTo(mx + 3, 4); bx.lineTo(mx - 120, yb - 10); bx.moveTo(mx + 3, 4); bx.lineTo(mx + 120, yb - 10); bx.stroke();
}
function bgCadeira8(t, acesa) {   // o Salão à noite, e a oitava cadeira de perto: conchas, madeira de navio, cheiro de mar
  bgSalaoNoite5(t, true); const cx = W / 2;
  bx.fillStyle = '#3a2a1a'; bx.fillRect(cx - 18, 96, 36, 76); bx.fillStyle = '#2a1e12'; bx.fillRect(cx - 22, 140, 44, 30); bx.fillStyle = '#4a3420'; bx.fillRect(cx - 18, 96, 36, 4);
  for (let i = 0; i < 26; i++) { const x = cx - 20 + (hash(i, 1, 91) % 40), y = 98 + (hash(i, 2, 91) % 70); bx.fillStyle = ['#e8dcc8', '#d8c8b0', '#c8b8a0', '#f0e8d8'][i % 4]; bx.beginPath(); bx.arc(x, y, 2 + (i % 2), Math.PI, 0); bx.fill(); }
  if (acesa) { luz3(cx, 130, 90, '#7ac8e8', 0.35 + Math.sin(t / 10) * 0.08); for (let i = 0; i < 3; i++) if (t % 7 === i) poeira3(cx + rand(-20, 20), 170, 1, 'rgba(160,220,255,0.7)', { g: -0.03, v: 0.4, life: 60 }); }
}
function bgSalaoDia8(t) { bgSalao3(t); bx.fillStyle = 'rgba(255,240,200,0.08)'; bx.fillRect(0, 0, W, H); }

// ---------- PARTE A: a cidade ----------
async function aberturaCidade8() {
  G.humano3 = true;
  cena3(t => bgCidade8(t, 'manha'), so7([...grupo7(96), atM7('zacarias', 160, 178), atP7(RECRUTA7, 196, 182), atM7('neide', 226, 178)])); await fadeIn(18);
  await say('* Uma semana depois do feito, o vale acorda com fila. Não de inimigo: de GENTE. Carroças de Auren com móveis em cima, famílias inteiras, um carpinteiro com três aprendizes, uma professora de piano sem piano.');
  await say('Todo mundo quer morar no lugar que tem dono. — Eu nunca vi isso. Nem quando eu era menino, e eu vi muita coisa. Tá, eu vi pouca coisa.', 'quirino');
  await say('Eu fiz a chamada. Cento e doze pessoas novas. Cento e doze! Eu vou precisar de uma escola. E de um caderno maior.', 'neide');
  await say('* E na frente da fila, sem farda, sem bota, de chapéu na mão: doze soldados da Coroa. Dos quatrocentos e oitenta e sete. Na frente deles, o Recruta Elias, da cozinha.');
  await say('Senhor baú. — A gente voltou. A gente não sabe fazer outra coisa além de marchar e descascar batata. Mas a gente quer aprender a fazer casa.', 'recruta7');
  const r = await escolhaD20('* Doze homens de chapéu na mão. O Zacarias cruza os braços. A Rita também.', [
    { curto: 'Aceitar todos', txt: '"Fiquem. O Zacarias ensina. Ninguém aqui é resto."' },
    { curto: 'Aceitar com prova', txt: '"Fiquem. Um mês. Se o Zacarias disser que sim, a casa é de vocês."' },
    { curto: 'Mandar para casa', txt: '"Voltem para as suas mães. Elas devem estar morrendo de saudade."' }], 'n');
  G.flags.c8Soldados = ['todos', 'prova', 'casa'][r.i];
  if (r.i === 0) { await say('* O Zacarias suspira o suspiro mais comprido do mundo. E dá um martelo para cada um.'); await say('Martelo não é lança. Segura pelo cabo. — Não, pelo OUTRO cabo.', 'zacarias'); }
  else if (r.i === 1) { await say('Um mês. E quem errar a medida da tábua lava a louça da Dona Fia por uma semana. — É pior que guerra. Eu aviso.', 'zacarias'); }
  else { await say('* Os doze se olham. O Elias é o único que não vai. "Eu não tenho mãe, senhor. Eu tenho a cozinha." O Afonso dá um avental para ele sem dizer nada.'); }
  await say('* Em três semanas, o outro lado do rio vira bairro. Casas de pedra, não de tábua. Uma escola com sino de verdade. Um correio, que recebe um saco de cartas por dia, quase todas para o baú. Uma feira. E uma pedra na praça nova, com o escudo da Lurdinha pendurado.');
  G.flags.cidade8 = true; G.flags.faseVila3 = 3;
  await sis19('Registro', 'População: trezentas e quatro pessoas, duas cabras novas, um dragão. Prédios de pedra: seis. — Classificação: o vale não é mais vila. É CIDADE.');
  await fadeOut(12);
  // a carta da cidade
  cena3(t => bgCidade8(t, 'tarde'), so7([...grupo7(96), atM7('neide', 170, 178), atM7('quirino', 200, 182, 'sentado'), atM7('juvenal', 226, 178)])); await fadeIn(14);
  await say('* Toda cidade tem uma carta. A Neide traz papel, o Juvenal traz a tinta, a esquerda dele já mais firme. Falta a primeira lei. A que vai no alto, em letra grande.');
  const l = await escolhaD20('* A cidade inteira espera. A primeira lei é do baú.', [
    { curto: 'Ninguém é resto.', txt: '"Ninguém aqui é resto. Todo mundo tem nome, e o nome vai na chamada."' },
    { curto: 'Lampião não se esconde.', txt: '"Lampião não se esconde. Quem mora aqui acende a luz de noite, para dizer que tem gente."' },
    { curto: 'A porta fica aberta.', txt: '"A porta da cidade fica aberta. Quem chega com fome come primeiro e explica depois."' }], 'n');
  G.flags.lei8 = l.i;
  await say('* O Juvenal escreve com a esquerda. Fica torto. A Neide lê em voz alta. Ninguém aplaude: todo mundo fica quieto, que é o jeito de aplaudir uma lei.');
  const nmA = nomeVila3();
  const q = await escolhaD20('* O Quirino tosse. "E o nome? Cidade nova pede nome novo. Ou não. Vocês que sabem."', [{ curto: 'Manter "' + nmA.slice(0, 12) + '"', txt: '"O nome fica. Foi com ele que a gente aguentou."' }, { curto: 'Nome novo', txt: '(Escrever um nome novo na placa.)' }], 'n');
  if (q.i === 1) { let nm = ''; for (let i = 0; i < 3 && !nm; i++) nm = ((await textInput('O nome da cidade', nmA, 16, 'Como a cidade vai se chamar? (até 16 letras)')) || '').trim(); if (nm) vila3().nome = nm; await say('* O Juvenal pinta "' + nomeVila3() + '" na placa nova, de pedra. Torto. Bonito.'); }
  else await say('* "' + nmA + '". O Juvenal só reforça as letras com a esquerda. A placa vira de pedra. O nome continua.');
  await fadeOut(12);
  // CASAL 1: a cortina
  cena3(t => bgCasaBau6(t), [atorEu(110, 180), atorLume3(146, 178, 'frente')]); await fadeIn(14);
  await say('* De noite, na Casa do Baú. A Lume segura dois panos na frente da janela nova: um amarelo, um vermelho. Faz uma hora que ela segura os dois.');
  await say('Amarelo é mais alegre. Vermelho é mais quente. — Escolhe. Não, não escolhe. Eu escolho. Não, escolhe você.', 'lume');
  const c = await escolhaD20('* Ela olha para você com os dois panos levantados, como bandeira.', [{ curto: 'O amarelo', txt: '"O amarelo."' }, { curto: 'O vermelho', txt: '"O vermelho."' }, { curto: '"Os dois."', txt: '"Os dois. Metade cada."' }], 'n');
  G.flags.cortina8 = c.i;
  await say(c.i === 2 ? '...Isso é a coisa mais boba e mais certa que você já disse. Metade cada.' : 'Eu ia escolher esse. — Mentira, eu ia escolher o outro. Mas agora é esse.', 'lume');
  await say('* Ela pendura a cortina, torta. Senta no parapeito. Olha a cidade nova acesa, do outro lado do rio.');
  await say('Quando isso acabar... a Coroa, a luz, tudo. Quando acabar. — A gente fica aqui? Só aqui? Sem estrada?', 'lume');
  await say('Só aqui.', 'me');
  await say('Promete devagar. Que eu quero ouvir de novo amanhã.', 'lume');
  await say('[Registro: cortina pendurada torta. — Eu não vou corrigir. Nem mentalmente.]', 'sis');
  await fadeOut(12);
  // o recado do Brann
  cena3(t => bgCidade8(t, 'manha'), so7([...grupo7(96), atBrann8(196, 196)])); await fadeIn(12);
  await say('* De manhã, o chão do vale treme três vezes. O Brann chega a pé, como sempre, deixando buraco na estrada nova. A Neide anota o prejuízo.');
  await say('Lua cheia. Salão dos Pilares. — Cinco votos. O teu feito conta como o sexto, eu disse e eu mantenho. Mas tem a regra velha.', 'brann');
  await say('Que regra?', 'rita');
  await say('A cadeira do mar não se dá. — Quem senta, a CADEIRA aceita, ou não. Faz trezentos anos que ninguém senta nela e acorda do mesmo lado. O Chanceler está contando com isso.', 'brann');
  await say('[Eu também estou contando com isso. — Contando os jeitos de dar certo. Por enquanto: um. É o suficiente.]', 'sis');
  await fadeOut(12);
}

// ---------- PARTE B: Auren antes do Conselho ----------
async function aurenHub8() {
  G.humano3 = true;
  cena3(t => bgAurenRua3(t, 'tarde'), grupo7(110)); await fadeIn(16);
  if (!G.flags.c8Auren) { G.flags.c8Auren = true;
    await say('* Auren, véspera da lua cheia. A cidade das lanternas recebe o ônibus como recebe rei: com gente nas janelas. Só que rei ninguém aplaude. O ônibus, sim.');
    await say('* Crianças de baú de papelão na cabeça. Um bardo cantando a balada do exército de meia (já com quatro versos inventados). Na esquina, um menino vende "água da tampa", que é água.');
    await say('[O Conselho é amanhã à noite. Até lá, Auren é sua. — Eu sugiro não comprar a água.]', 'sis'); }
  for (;;) {
    cena3(t => bgAurenRua3(t, 'tarde'), grupo7(110)); if (V.fade > 0.5) await fadeIn(10);
    const F = G.flags, ops = [
      { k: 'salao', label: '> Ir ao Salão dos Pilares', d: 'A cadeira do mar. Quando estiver pronto.' },
      { k: 'padaria', label: (F.c8Pad ? '' : '* ') + 'A padaria do pão de baú', d: 'Onde tudo começou a ter dentinho.' },
      { k: 'antiq', label: (F.c8Caixa ? '' : '* ') + 'O antiquário da Rua das Velas', d: 'Dizem que uma coisa na vitrine toca sozinha, de noite.' },
      { k: 'marechal', label: (F.c8Mar ? '' : '* ') + 'A casa do Marechal', d: 'Ele largou a farda. Mora numa casa pequena perto do porto.' },
      { k: 'candida', label: (F.c8Can ? '' : '* ') + 'A Chancelaria', d: F.c7Candida ? 'A Cândida mandou dizer que tem uma janela aberta no terceiro andar.' : 'A porta de onde saem os decretos.' },
      { k: 'equip', label: 'Grupo e equipamento', d: 'Antes do Salão.' }];
    const i = await list({ x: -OXW() + Math.max(6, W - 170), y: 46, w: 160, title: 'Em Auren', items: ops, desc: n => ops[n] && ops[n].d, descY: 200 });
    if (i < 0) continue; const k = ops[i].k;
    if (k === 'salao') return;
    if (k === 'equip') { await telaEquip3(); salvar3(); continue; }
    await fadeOut(8);
    if (k === 'padaria') await padaria8(); else if (k === 'antiq') await antiquario8(); else if (k === 'marechal') await casaMarechal8(); else if (k === 'candida') await chancelaria8();
    await fadeOut(8);
  }
}
async function padaria8() {
  cena3(t => bgAurenRua3(t, 'tarde'), grupo7(110)); await fadeIn(10);
  if (G.flags.c8Pad) { await say('* A padeira acena com a pá do forno. Tem fila. O pão de baú esgota antes das dez.'); return; }
  G.flags.c8Pad = true;
  await say('* A padaria da Rua do Forno. Na vitrine, pães redondos com uma linha de dentinhos feita de amêndoa. A padeira, de bochecha de farinha, vê o baú e larga a pá.');
  await say('* Ela não diz nada. Ela embrulha seis pães, sem cobrar, e enfia no bolso da Lume. Depois um sétimo, "para o dragão". Depois um oitavo, "para a voz que fala de dentro". Ninguém nunca disse a ela que existia uma voz.');
  await say('[...Ela sabe de mim. — Eu vou guardar esse pão para sempre. Eu não como. Mas vou guardar.]', 'sis');
  itens3().frasco = (itens3().frasco || 0) + 1; await say('[E dentro do embrulho, um frasco de âmbar. "Para a viagem." +1 frasco.]', 'sis');
}
async function antiquario8() {
  cena3(t => { bgSalaEscura(t); luz3(W / 2, 120, 50, '#ffd890', 0.25); }, grupo7(110)); await fadeIn(10);
  if (G.flags.c8Caixa) { await say('* A vitrine está vazia no lugar onde a caixa ficava. Só a marca, no pó, de uma caixa quadrada.'); return; }
  G.flags.c8Caixa = true;
  await say('* O antiquário da Rua das Velas é escuro, cheio de relógio parado e espelho manchado. Na vitrine, sozinha, uma CAIXA DE MÚSICA de laca preta, com uma bailarina sem rosto em cima.');
  await say('* Ninguém dá corda. Ela toca. Três notas, uma pausa, três notas. Uma canção de ninar que a Lume reconhece sem nunca ter ouvido.');
  await say('* O dono, um velho magrinho de óculos de fundo de garrafa, fala sem tirar os olhos da caixa: "Ela toca sozinha toda noite, desde que eu era menino. Meu avô dizia: nunca venda essa. Nunca deixe ninguém dar corda. E nunca, NUNCA, durma do lado dela."');
  await say('* O Otávio, que veio junto para ver livros velhos, está pálido.');
  await say('Isso... está no livro do ' + nomeHor7() + '. O que ele não terminou de contar. — "A Guerra do Sono." Uma canção pôs uma capital inteira para dormir.', 'otavio');
  await say('[Ela sentiu a tampa. A música mudou de tom quando você entrou. — Ela quer. Como o ' + nomeHor7() + ' quis. Mas ainda não.]', 'sis');
  await say('* O baú não engole. A Lume põe a mão em cima da caixa, e a música para. Só por aquela noite.');
  await say('* Quando vocês saem, o velho fecha a vitrine com três cadeados. Da rua, mesmo assim, dá para ouvir. Três notas. Uma pausa.');
  await sis19('Registro', 'Terceiro dos Sete: localizado. Não tocar. Ainda não. — Eu odeio essa música. Eu não sei por que eu a conheço.');
}
async function casaMarechal8() {
  cena3(t => bgAurenRua3(t, 'tarde'), so7([...grupo7(96), atMar7(200, 196)])); await fadeIn(10);
  if (G.flags.c8Mar) { await say('* O Marechal está consertando um barco virado na calçada. Ele acena com a chave inglesa sem olhar.'); return; }
  G.flags.c8Mar = true;
  await say('* Uma casa pequena perto do porto. Na porta, sem armadura, de camisa e suspensório, o Marechal Brasão pinta uma cerca. Ele erra a tinta no próprio sapato.');
  await say('Trinta e um anos de farda e eu nunca tinha pintado uma cerca. — É mais difícil do que parece. Ela não obedece.', 'marechal7');
  await say('* Ele limpa a mão na calça e fica sério.');
  await say('Amanhã, no Salão, o Chanceler vai dizer NÃO. Ele diz pela Rainha. Ninguém nunca viu a Rainha dizer nada; ela sempre diz por alguém.', 'marechal7');
  await say('Eu servi trinta e um anos a uma luz que eu nunca vi tremular. — Até a manhã em que vocês me devolveram de meia. Eu estava olhando a janela. Eu vi.', 'marechal7');
  await say('* Ele tira do bolso um botão de farda, de prata, com a lanterna gravada, e entrega para o baú.');
  await say('Se um dia precisar de quatrocentos e oitenta e sete homens que sabem marchar e agora sabem fazer casa... é só mandar uma carta. A Cândida ensinou: em uma via só.', 'marechal7');
  G.flags.c8Marechal = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); sfx('item');
  await say('[+1 Inspiração. — E um aliado. O primeiro que veio do outro lado da luz.]', 'sis');
}
async function chancelaria8() {
  cena3(t => bgAurenPortao3(t, 'tarde'), grupo7(110)); await fadeIn(10);
  if (G.flags.c8Can) { await say('* A janela do terceiro andar está fechada. Num vaso, uma flor de papel, dobrada em quatro.'); return; }
  G.flags.c8Can = true;
  if (G.flags.c7Candida) {
    await say('* No terceiro andar da Chancelaria, uma janela aberta. Na janela, um cesto descendo numa corda. No cesto, um papel dobrado em quatro e uma bala de hortelã.');
    await say('[Eu leio. — "Item 1: amanhã ele vai pedir a REGRA VELHA, a da cadeira que aceita ou não. Item 2: ninguém lê a regra inteira. Item 3: eu li. A última linha diz: \'e quem a cadeira aceitar, nem a Coroa nem a Lanterna desfaz.\' Ele não sabe que eu li. — C. V."]', 'sis');
    await say('A Cândida está do nosso lado. — De um jeito muito Cândida, mas está.', 'lume');
    G.flags.c8Regra = true; await say('[A última linha da regra. Eu guardei. Amanhã ela vai valer muito.]', 'sis');
  } else {
    await say('* Na porta da Chancelaria, um escrivão prega um decreto novo: "Fica lembrada a REGRA DA CADEIRA DO MAR: quem a cadeira não aceitar, não acorda." Embaixo, a lanterna da Rainha, em cera branca.');
    await say('Eles estão contando com isso. — Eles PREGARAM na porta que estão contando com isso.', 'rita');
    await say('[Eu li a regra três vezes. Falta a última linha. Alguém rasgou a parte de baixo do papel. — Eu vou lembrar disso.]', 'sis');
  }
}
async function antesCadeira8() {
  cena3(t => bgCadeira8(t, false), so7([atorEu(96, 184), atorLume3(128, 182), atBrann8(196, 196)])); await fadeIn(18);
  G.humano3 = false;
  await say('* Meia-noite, no Salão dos Pilares. Ninguém mais. Só o Brann, que pediu para ver, e o grupo, que ninguém conseguiu mandar embora.');
  await say('* A oitava cadeira de perto: não é pedra como as outras. É MADEIRA. Madeira de navio, escura de sal, com conchas grudadas que ninguém conseguiu arrancar em trezentos anos. Cheira a mar. Num salão sem janela, cheira a mar.');
  await say('Era do Almirante. A última cadeira que a Coroa deu a alguém de fora. — Ele mandou fazer do mastro do navio dele. Depois foi viajar e não voltou.', 'brann');
  await say('E quem sentou depois?', 'rita');
  await say('Quatro. Em trezentos anos. Um dormiu e não acordou. Dois acordaram falando de um mar que não existe. O quarto... o quarto ainda está lá. Ninguém sabe onde é lá.', 'brann');
  if (G.flags.c6Vesper === 'cadeira') await say('* No chão, em volta da cadeira, os riscos de giz de cem noites. "VESPER", riscado. "VESPER", riscado. O baú prometeu. O baú lembra.');
  await say('* A Lume segura a alça do baú. Não para impedir. Para ir junto. A Rita segura o braço da Lume. O Tiago segura o casaco da Rita. Ninguém combinou.');
  await sis19('Aviso', 'A cadeira tem uma ficha. Velha, molhada, aberta. — Como a sua. Eu não sabia que existia outra assim.');
  await sis19('Pergunta', 'Deseja sentar?');
  await escolhaD20('* A cadeira espera. As conchas brilham um pouco, azuis.', [{ curto: 'Sentar.', txt: '(Sentar.)' }], 'n');
  cena3(t => bgCadeira8(t, true), so7([atorEu(110, 160), atorLume3(146, 182)])); sfx('rune'); shake(8);
  await say('* O baú senta. A madeira range como um casco virando. E o Salão inteiro ALAGA, de uma vez, sem uma gota: o mármore vira água, o teto vira céu de lua, as outras sete cadeiras viram mastros.');
  await say('* E vocês caem para dentro. Todos. Junto. Segurando um no outro.');
  await fadeOut(20);
}

// ---------- PARTE C: o MAR DE ANTES (rota) ----------
const MAR8 = { key: 'mar8', titulo: 'O MAR DE ANTES', bg: t => { bgMar8(t); bx.fillStyle = 'rgba(232,220,190,0.75)'; bx.fillRect(10, 10, W - 20, H - 20); bx.strokeStyle = '#5a4a3a'; bx.strokeRect(10.5, 10.5, W - 21, H - 21); }, inicio: 'S', fim: 'F', arena: { bioma: 'estrada', navio8: true, hora: 18 * 60 },
  recuo: '[A maré trouxe vocês de volta até o último lugar seco. Vida pela metade.]',
  nos: {
    S: { tipo: 'inicio', x: 0.05, y: 0.50, liga: ['a1', 'a2'] },
    a1: { tipo: 'luta', nm: 'O convés vazio', x: 0.14, y: 0.28, liga: ['b1'], d: 'Um navio inteiro, aceso, sem ninguém vivo. Só marujos de sal.', antes: () => antesConves8(), luta: { inimigos: ['marujoSal8', 'marujoSal8', 'gaivota8', 'marujoSal8'], tensao: 10 } },
    a2: { tipo: 'evento', nm: 'A cabine do capitão', x: 0.14, y: 0.76, liga: ['b1', 'b2'], d: 'Uma porta com uma âncora pintada. Uma página no chão.', run: () => cabine8() },
    b1: { tipo: 'luta', nm: 'O porão alagado', x: 0.27, y: 0.40, liga: ['c1'], d: 'Água pela cintura e coisas de âmbar andando de lado. A maré entra pelo casco.', antes: () => antesPorao8(), luta: { inimigos: ['caranguejo8', 'caranguejo8', 'marujoSal8', 'bruxaSal8'], mare8: true, tensao: 12 } },
    b2: { tipo: 'tesouro', nm: 'O baú do imediato', x: 0.27, y: 0.84, liga: ['c1'], d: 'Um baú de marinheiro, fechado, debaixo de uma rede.', run: () => bauImediato8() },
    c1: { tipo: 'mini', nm: 'Ninguém senta', x: 0.38, y: 0.58, liga: ['c2'], d: 'MINI-CHEFE: o imediato guarda a cadeira do capitão. Ele guarda há trezentos anos.', antes: () => antesImediato8(), luta: { inimigos: ['imediato8', 'marujoSal8', 'marujoSal8', 'bruxaSal8'], mare8: true, tensao: 20, rende: { imediato8: 0.35 } }, depois: () => depoisImediato8() },
    c2: { tipo: 'descanso', nm: 'A noite no mastro', x: 0.48, y: 0.30, liga: ['d1', 'd2'], d: 'O cesto da gávea. Dá para dormir lá em cima.', run: () => noiteMastro8() },
    d1: { tipo: 'luta', nm: 'A prancha', x: 0.58, y: 0.48, liga: ['e1'], d: 'LUTA EM DUPLA: a prancha só aguenta dois. O baú e a Lume.', antes: () => antesPrancha8(), luta: { inimigos: ['bruxaSal8', 'marujoSal8', 'gaivota8', 'caranguejo8'], duo8: true, tensao: 25 }, depois: () => depoisPrancha8() },
    d2: { tipo: 'evento', nm: 'A ilha que respira', x: 0.58, y: 0.84, liga: ['e1'], d: 'Uma ilha pequena que sobe e desce. Na areia, uma garrafa com papel dentro.', run: () => ilha8() },
    e1: { tipo: 'mini', nm: 'A água-viva-lanterna', x: 0.69, y: 0.62, liga: ['f1'], d: 'MINI-CHEFE: uma luz debaixo da água, do tamanho de uma casa. Ela não é deste mar.', antes: () => antesMedusa8(), luta: { inimigos: ['medusa8', 'gaivota8', 'gaivota8', 'bruxaSal8', 'marujoSal8'], mare8: true, tensao: 20 } },
    f1: { tipo: 'descanso', nm: 'O farol apagado', x: 0.79, y: 0.30, liga: ['g1'], d: 'Um farol numa pedra, sem luz. Lá dentro, a última página.', run: () => farol8() },
    g1: { tipo: 'elite', nm: 'A frota das lanternas', x: 0.88, y: 0.52, liga: ['G'], d: 'ELITE: no horizonte, velas brancas com lanternas. Foram elas que vieram atrás dele.', antes: () => antesFrota8(), luta: { inimigos: ['bruxaSal8', 'bruxaSal8', 'marujoSal8', 'marujoSal8', 'gaivota8', 'caranguejo8'], mare8: true, tensao: 15 } },
    G: { tipo: 'chefe', nm: 'O Almirante', x: 0.95, y: 0.76, liga: ['F'], d: 'CHEFE.', antes: () => antesAlmirante8(), luta: { inimigos: ['almirante8', 'marujoSal8', 'marujoSal8', 'gaivota8', 'bruxaSal8'], mare8: true, tensao: 20, rende: { almirante8: 0.4 } }, depois: () => { G.flags.c8Almirante = true; } },
    F: { tipo: 'fim', x: 0.98, y: 0.92, liga: [] }
  } };
Object.assign(HAZ7, {
  onda8: { p: '* Uma onda do tamanho de um prédio vem pelo lado. O navio inclina. Tudo o que não está preso escorrega.', ops: [
    { curto: 'Segurar na corda', txt: 'Agarrar a corda do mastro e segurar todo mundo.', teste: { pericia: 'atletismo', cd: 14 } },
    { curto: 'Dobrar a onda', txt: 'Abrir uma Dobra na frente da onda e mandar a água para o outro lado.', teste: { pericia: 'arcanismo', cd: 15, so: ['bau'] } }], ok: '* A onda passa por cima, salgada, e ninguém cai. A Rita cospe água e ri.', falha: '* Vocês rolam pelo convés até a amurada. Ninguém cai no mar. Por pouco. Por MUITO pouco.', volta: 'Esperar no porão a onda passar.' }
});
TRECHO7.mar8 = { st: () => rota6(MAR8), nos: { b1: 'onda8', e1: 'onda8', g1: 'onda8' } };
{ const _lr8 = lutaRota6; lutaRota6 = async function (R, cfg) {
  if (R && R.key === 'mar8' && cfg && cfg.duo8) cfg = Object.assign({}, cfg, { party: duoParty17() });
  return _lr8.call(this, R, cfg); }; }
{ const _a3D8 = arena3; arena3 = function (cfg) { const p = _a3D8.apply(this, arguments); if (AR && cfg && cfg.duo8) AR.duo17 = true; return p; }; }

async function antesConves8() {
  cena3(t => bgNavio8(t), so7([...grupo7(90), { x: 200, y: 186, img: t => marujoSalArt8(Math.floor(t / 20), '') }])); await fadeIn(12);
  if (!G.flags.c8Mar1) { G.flags.c8Mar1 = true;
    await say('* Vocês acordam molhados num convés. Um navio grande, de três mastros, aceso com lanternas de âmbar, andando sozinho por um mar sem margem. A lua não se mexe.');
    await say('Onde... — Ah, não. Água. Muita água. Água para todo lado. Eu sou FOGO.', 'lume');
    await say('[Nós estamos dentro da cadeira. — Dentro da lembrança da madeira dela. A madeira era o mastro de um navio, e o navio lembra a última viagem.]', 'sis');
    await say('[Isto é uma FICHA aberta, como a sua. Para sair, a gente precisa chegar ao fim da viagem. E alguém aqui vai decidir se a gente fica.]', 'sis'); }
  await say('* Pelo convés, marujos feitos de sal, com olhos de âmbar, viram a cabeça ao mesmo tempo. "Passageiro sem bilhete", diz um. "Joga no mar", dizem os outros.');
  await fadeOut(8);
}
async function cabine8() {
  cena3(t => { bgSalaEscura(t); luz3(W / 2, 110, 70, '#ffd890', 0.3); }, grupo7(110)); await fadeIn(10);
  await say('* A cabine do capitão: uma rede, uma mesa pregada no chão, mapas de mares que não existem mais, e uma página do diário de bordo caída debaixo da cadeira.');
  pegaPag8(1); await say('[PÁGINA 1 DE 5: "Dia 1. Zarpamos com ordem da Coroa para mapear as passagens do sul. A Rainha veio ao cais. Não envelheceu um dia desde a minha coroação de Pilar. Eu brinquei com ela sobre isso. Ela não riu." — A.]', 'sis');
  const r = await escolhaD20('* Na mesa, um mapa com um X a lápis, apagado e refeito muitas vezes.', [{ curto: 'Ler o mapa', txt: 'Decifrar o que o X marca.', teste: { pericia: 'arcanismo', cd: 13 } }, { curto: 'Deixar', txt: '(Deixar o mapa onde está.)' }], 'n');
  if (r.r && r.r.ok) { await say('* O X está num lugar do mar onde todas as passagens se cruzam. Embaixo, em letra pequena: "é para lá que vão as carruagens que não voltam." — Vocês não sabem o que isso quer dizer. O baú sente um frio na fechadura.'); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); await say('[+1 Inspiração.]', 'sis'); }
  await fadeOut(8);
}
async function antesPorao8() {
  cena3(t => { bgSalaEscura(t); bx.fillStyle = 'rgba(40,90,120,0.4)'; bx.fillRect(0, 170, W, H); }, grupo7(110)); await fadeIn(10);
  await say('* O porão está alagado até a cintura. Na água, coisas de âmbar andando de lado: caranguejos com bolhas presas na casca. E uma mulher de manto escuro, com um olho na testa.');
  await say('Eu conheço vocês. Eu vi vocês na carta. — Olha só. O mímico que guarda. Eu também guardava coisas. Rancor, principalmente.', 'bruxa8');
  await say('[BRUXA DO SAL: maga, Sal e Sombra. O OLHADO dela marca. A Maré de Sal é preparada e sela. — E a maré de verdade sobe aqui dentro. Fiquem longe das beiradas. Menos você: você boia.]', 'sis');
  await fadeOut(8);
}
async function bauImediato8() {
  cena3(t => bgNavio8(t), grupo7(110)); await fadeIn(10);
  await say('* Debaixo de uma rede de pesca, um baú de marinheiro, de madeira escura e ferragem de cobre. Fechado. O baú olha para ele. Ele não olha para o baú, porque é só um baú.');
  await say('Você vai falar com ele? — Você vai falar com ele. Eu sei que vai.', 'lume');
  await say('* O baú encosta a tampa na tampa do outro, devagar, como quem encosta a testa. Nada acontece. É só um baú. Mesmo assim, a fechadura dele abre sozinha, com um clique educado.');
  pegaPag8(2); itens3().frasco = (itens3().frasco || 0) + 1; sfx('item');
  await say('[PÁGINA 2 DE 5: "Dia 40. Achei o lugar onde as passagens se cruzam. Não é um lugar. É uma BOCA. As carruagens que a Coroa manda pelas passagens não chegam a lugar nenhum: descem. Eu vi o âmbar no fundo. Eu vi o que o âmbar era antes." — A.] E um frasco velho, ainda bom. +1 frasco.', 'sis');
  await say('[...Eu vou guardar essa página num lugar fundo. Ela me dá frio. Eu não sinto frio.]', 'sis');
  await fadeOut(8);
}
async function antesImediato8() {
  cena3(t => bgNavio8(t), so7([...grupo7(90), { x: 200, y: 198, img: t => imediatoArt8(Math.floor(t / 24), '') }])); await fadeIn(12);
  await say('* No castelo de popa, uma cadeira de capitão pregada no convés. Na frente dela, de arpão na mão, um homem enorme de sal, de casaco, com um colar de conchas.');
  await say('O capitão mandou não deixar ninguém sentar. — Trezentos anos. Quatro tentaram. Eu joguei os quatro no mar. Um ainda está nadando.', 'imediato8');
  await say('E se o capitão não voltar?', 'tiago');
  await say('Então eu guardo para sempre. — Guardar é o que se faz quando não se sabe mais o que fazer. Você devia saber disso, coisa de tampa.', 'imediato8');
  await sis19('Habilidade Avaliar', 'O Imediato. Arpão que puxa e derruba; varre o convés; e o NINGUÉM SENTA, preparado, mira em você. Rende a um terço. — Ele não é mau. Ele só está muito cansado.');
  await fadeOut(8);
}
async function depoisImediato8() {
  cena3(t => bgNavio8(t), so7([...grupo7(90), { x: 200, y: 198, img: () => imediatoArt8(0, 'hit') }])); await fadeIn(10);
  await say('* O Imediato cai sentado no convés, encostado na cadeira do capitão. O arpão rola. Ele ri, um riso de quem esperou muito para poder parar.');
  await say('Trezentos anos de guarda e eu perdi para um baú. — O capitão ia gostar. Ele dizia que só um baú sabe o que é guardar sem ser dono.', 'imediato8');
  await say('* Ele tira um anzol do colar de conchas e põe na tampa.');
  await say('Eu pescava sentado na cadeira dele quando ele não via. — Não conta para ele. Se você encontrar ele. Ele está no fim da viagem. Ele está sempre no fim da viagem.', 'imediato8');
  pegaPag8(3); darEquip3('anzolImediato8'); sfx('item');
  await say('[O ANZOL DO IMEDIATO (+14 ATQ, +8 DEF). — E no forro do casaco dele, a PÁGINA 3 DE 5: "Dia 41. Contei à Rainha. Ela agradeceu. Me deu uma lanterna de presente, para a viagem de volta. A lanterna tem um olho só." — A.]', 'sis');
  await fadeOut(8);
}
async function noiteMastro8() {
  const S = rota6(MAR8);
  if (!G.flags.c8Mastro) { G.flags.c8Mastro = true;
    cena3(t => bgNavio8(t, true), [atorEu(116, 120), atorLume3(150, 118, 'frente')]); await fadeIn(14);
    await say('* O cesto da gávea, lá no alto do mastro grande. O grupo dorme lá embaixo, encostado nas cordas. Aqui em cima só cabem dois. A Lume subiu primeiro, rápido, para não olhar para baixo. Para não olhar para a água.');
    await say('Eu tenho medo de mar. — Pronto. Falei. Eu sou fogo. Mar é o contrário de mim. Mar é o lugar onde eu deixo de existir.', 'lume');
    await say('* A chama dela fica pequena, encolhida, azul na ponta. O vento do mar de antes não sopra: ele PUXA.');
    await say('* O baú abre a tampa. Não para engolir. Para ela entrar.');
    await say('...Isso é ridículo. — Isso é a coisa menos romântica do mundo. Eu vou dormir dentro de um baú.', 'lume');
    await say('* Ela entra. Se encolhe no forro. Lá dentro é seco, morno, cheira a madeira e a papel velho. Em dois minutos ela está roncando. Pela fechadura.');
    await say('[Registro: a Lume está dentro. Ela está em cima da estante das lembranças. Ela está babando numa lembrança sua de quando você tinha nove anos. — Eu não vou acordar ela. Eu vou ficar olhando. É diferente.]', 'sis');
    await say('* O baú fica a noite inteira acordado no alto do mastro, com a tampa fechada devagar, segurando o mar de fora.');
    await fadeOut(14);
  }
  cena3(t => bgNavio8(t, true), []); await fadeIn(6);
  for (const m of partyPadrao3()) S.pv[m.id] = Math.min(m.mhp, (S.pv[m.id] != null ? S.pv[m.id] : m.mhp) + Math.round(m.mhp * 0.4));
  sfx('heal'); await say('[Descanso: 40% da vida. Se alguém cair mais à frente, a maré traz a gente de volta para cá.]', 'sis');
  await fadeOut(8);
}
async function antesPrancha8() {
  cena3(t => bgNavio8(t), so7([atorEu(110, 184), atorLume3(142, 182), { x: 206, y: 186, img: t => bruxaSalArt8(Math.floor(t / 22), '') }])); await fadeIn(10);
  await say('* Entre o navio e o próximo, uma prancha de madeira, por cima do mar. Ela range quando a Rita pisa. Ela RACHA quando o Tiago pisa atrás.');
  await say('Só aguenta dois. — Eu e você. Do outro lado, a bruxa. — Rita, Tiago, fiquem. Isso é coisa de casal.', 'lume');
  await say('Isso é coisa de PRANCHA.', 'rita');
  await say('[Luta em dupla. Vocês dois sozinhos. — Se um cair, o outro... Não. Ninguém cai. Eu calculei.]', 'sis');
  await fadeOut(8);
}
async function depoisPrancha8() {
  cena3(t => bgNavio8(t), [atorEu(110, 184), atorLume3(140, 182)]); await fadeIn(10);
  await say('* Do outro lado da prancha, a Lume está pingando, rindo e brava ao mesmo tempo. Uma onda pegou ela no meio da luta. Ela não apagou.');
  await say('Eu não apaguei. — Eu achei que ia apagar e não apaguei. Você estava na frente da onda. Você BOIOU na frente da onda pra mim.', 'lume');
  await say('* Ela torce o cabelo em cima da tampa dele, de propósito.');
  await say('Agora estamos quites. Molhados os dois.', 'lume');
  await fadeOut(8);
}
async function ilha8() {
  cena3(t => { bgMar8(t); const yy = 170 + Math.sin(t / 30) * 4; bx.fillStyle = '#c8b890'; bx.beginPath(); bx.ellipse(W / 2, yy + 10, 90, 16, 0, 0, 7); bx.fill(); }, grupo7(110)); await fadeIn(10);
  await say('* Uma ilha do tamanho de uma praça, que sobe e desce devagar como peito de quem dorme. Na areia, uma garrafa de vidro verde com um papel enrolado dentro.');
  await say('A ilha está respirando. — Ninguém mais acha estranho que a ilha está respirando?', 'tiago');
  await say('[É um bicho muito grande e muito velho, dormindo. Os dragões chamam esses de "pele velha". — Eu não sei por que eu sei isso. Melhor a gente não acordar.]', 'sis');
  pegaPag8(4); sfx('item');
  await say('[PÁGINA 4 DE 5: "Dia 52. A lanterna não apaga. Eu jogo ela no mar e ela volta para a mesa. Ela está ME VENDO. A tripulação começou a esquecer o próprio nome. Primeiro o grumete. Depois o cozinheiro." — A.]', 'sis');
  await say('* A Lume pega a mão do baú. A ilha suspira. Vocês voltam para o navio sem fazer barulho.');
  await fadeOut(8);
}
async function antesMedusa8() {
  cena3(t => { bgMar8(t); luz3(W / 2 + 60, 200, 80, '#f4f8ff', 0.3 + Math.sin(t / 10) * 0.1); }, so7([...grupo7(90), { x: 206, y: 196, img: t => medusaArt8(Math.floor(t / 10), '') }])); await fadeIn(12);
  await say('* Debaixo da água, uma luz. Branca. Grande como uma casa. Ela sobe devagar, e não é peixe, não é lua: é uma água-viva com uma LANTERNA acesa dentro do sino.');
  await say('* Onde ela encosta na água, a água fica parada. Onde ela encosta num marujo de sal, o marujo vira âmbar, devagar, de baixo para cima.');
  await say('[Ela não é deste mar. Ela não é desta lembrança. — Ela foi mandada. Ela é a coisa que comia a tripulação dele.]', 'sis');
  await say('* A lanterna dentro dela gira e olha para o baú. Tem um olho só.');
  await sis19('Habilidade Avaliar', 'Água-Viva-Lanterna. Ela DIGERE: cura a cada vez que age, e o Digerir dela agarra. Luz quase não dói. SOMBRA, VÃO e FAÍSCA doem. — Proposta: não deixar ela comer ninguém.');
  await fadeOut(8);
}
async function farol8() {
  const S = rota6(MAR8);
  cena3(t => { bgMar8(t); bx.fillStyle = '#5a5a66'; bx.fillRect(W / 2 - 12, 60, 24, 126); bx.fillStyle = '#2a2a34'; bx.fillRect(W / 2 - 16, 50, 32, 12); }, grupo7(110)); await fadeIn(12);
  if (!G.flags.c8Farol) { G.flags.c8Farol = true;
    await say('* Um farol numa pedra, no meio do mar de antes. Apagado. A Lume olha para ele de um jeito que ninguém entende, menos o baú.');
    await say('Farol apagado é o lugar mais triste do mundo. — Eu já fui um.', 'lume');
    await say('* Lá em cima, na sala da lâmpada, um caderno aberto. A última página do diário de bordo, com a letra tremida de quem escrevia sem enxergar.');
    pegaPag8(5); sfx('item');
    await say('[PÁGINA 5 DE 5: "Último dia. Escondi a prova onde o relógio dela não chega. Se a cadeira aceitar alguém, diga a ele: não se senta numa cadeira para mandar. Se senta para não deixar ninguém sentar no lugar errado." — A.]', 'sis');
    if (pags8() >= 5) { await say('[...Cinco de cinco. A viagem inteira. — Agora eu sei por que ele não voltou. Eu não vou dizer em voz alta aqui. A lanterna escuta. Mas eu sei. E você vai saber quando for a hora.]', 'sis'); G.flags.c8Diario = true; }
    else await say('[Faltam páginas. O diário tem buracos. — Talvez seja melhor assim. Talvez não.]', 'sis');
  }
  for (const m of partyPadrao3()) S.pv[m.id] = Math.min(m.mhp, (S.pv[m.id] != null ? S.pv[m.id] : m.mhp) + Math.round(m.mhp * 0.4));
  sfx('heal'); await say('[Descanso: 40% da vida.]', 'sis');
  await fadeOut(8);
}
async function antesFrota8() {
  cena3(t => { bgMar8(t); for (let i = 0; i < 5; i++) { const x = 40 + i * (W - 80) / 4, y = 110 + (i % 2) * 8; bx.fillStyle = '#e8e4d8'; bx.fillRect(x - 6, y - 20, 12, 18); bx.fillStyle = '#fffcf0'; bx.fillRect(x - 1, y - 26, 3, 4); luz3(x, y - 24, 10, '#fffcf0', 0.3); } }, grupo7(110)); await fadeIn(10);
  await say('* No horizonte, velas brancas. Cinco, dez, vinte. Em cada mastro, uma lanterna branca que não tremula. A frota que veio atrás dele, trezentos anos atrás. Ela ainda vem.');
  await say('[Esta parte da lembrança não é dele. Alguém escreveu por cima. — Eu reconheço a letra. Não vou dizer de quem. Vamos passar por ela.]', 'sis');
  await fadeOut(8);
}
async function antesAlmirante8() {
  cena3(t => bgNavio8(t), so7([...grupo7(90), atAlm8(204, 198)])); await fadeIn(14);
  await say('* O fim da viagem. Na proa, de costas para vocês, olhando um mar que não acaba, um homem de casaco azul-marinho e chapéu de três pontas. A pele dele é âmbar. A luz da lua passa através.');
  await say('Trezentos anos. — Quatro sentaram na minha cadeira. Um queria a cadeira. Dois queriam o mar. O quarto queria fugir. E você, coisa de tampa? O que você quer com a cadeira de um morto?', 'almirante8');
  const r = await escolhaD20('* O Almirante espera, com a mão na âncora.', [
    { curto: '"Não deixar ninguém sentar."', txt: '"Não quero mandar. Quero que ninguém sente no lugar errado."' },
    { curto: '"Guardar o vale."', txt: '"Eu tenho uma cidade. Ela precisa de um lugar na mesa."' },
    { curto: '"Terminar a sua viagem."', txt: '"Levar a sua prova até o fim. Você não conseguiu."' }], 'n');
  G.flags.c8Resp = r.i;
  if (r.i === 0 && G.flags.c8Diario) await say('...Você leu o diário inteiro. — Ninguém nunca leu o diário inteiro. Eu escrevi para ninguém e alguém leu.', 'almirante8');
  else if (r.i === 1) await say('Uma cidade. — Eu tinha um navio. É parecido. Só que o navio afunda e a cidade fica. Melhor a cidade.', 'almirante8');
  else await say('A minha viagem acabou no fundo, mímico. — Mas a prova não. A prova ainda está onde o relógio dela não chega. Você esteve lá. Eu sinto o cheiro do meu quarto em você.', 'almirante8');
  await say('Mas a cadeira não se dá. — A cadeira se ganha de quem estava sentado nela. Levanta a âncora, coisa de tampa.', 'almirante8');
  await sis19('Habilidade Avaliar', 'O Eco do Almirante. Âncora que prende, Rosa dos Ventos (mago: Sal e Céu, preparado), e quando ele sangrar, a MARÉ vira mais rápido: a cada 2 rodadas. Rende a 40%. — Proposta: lutar no meio do convés.');
  await fadeOut(10);
}

// ---------- PARTE D: o CONSELHO ----------
async function depoisMar8() {
  cena3(t => bgNavio8(t), so7([...grupo7(90), atAlm8(204, 198)])); await fadeIn(14);
  await say('* O Almirante abaixa a âncora. A pele de âmbar dele racha em linhas finas, como gelo na primavera. Ele não parece triste. Parece aliviado, como o Imediato.');
  await say('A cadeira é sua. — Senta nela para não deixar ninguém sentar no lugar errado. Foi o que eu não consegui.', 'almirante8');
  await say('* Ele tira um sextante do bolso do casaco e põe na tampa.');
  await say('Ela mede o ângulo das estrelas. E o da mentira. — Quando a luz tremular de novo, olhe por ele.', 'almirante8');
  darEquip3('sextante8'); sfx('item'); await say('[GANHOU: O SEXTANTE DO ALMIRANTE (+14 MAG, +10 RESIST, +1 VEL).]', 'sis');
  if (G.flags.c7Pagina) await say('[Bússola, luneta e sextante. — Os três instrumentos dele. Ele navegava com os três. Você também vai.]', 'sis');
  await say('* O Almirante vira para o mar, tira o chapéu, e o mar de antes inteiro se desmancha em água de verdade, que cai, e cai, e cai.');
  await fadeOut(20);
  cena3(t => bgCadeira8(t, false), so7([atorEu(110, 160), atorLume3(146, 182), atBrann8(206, 196)])); await fadeIn(20);
  await say('* O Salão. Mármore seco. Amanhecendo pelas frestas da cúpula. O grupo deitado no chão, encharcado, em volta da cadeira. O Brann sentado no degrau, esperando, como esperou a noite inteira.');
  await say('* E as conchas. As conchas que ninguém arrancou em trezentos anos estão no chão. Caíram todas. A madeira da cadeira está limpa, escura, viva.');
  await say('Ela aceitou. — HA. Ela aceitou! Eu vou contar isso no Ninho por cem anos!', 'brann');
  await fadeOut(14);
}
async function conselho8() {
  G.humano3 = false;
  cena3(t => bgSalaoDia8(t), so7([atorEu(124, 184), atorLume3(152, 184), atBrann8(26, 196), atKaarvo8(60, 194), atSanta8(93, 186), atDurgo8(180, 180), atIth8(206, 188), atChan8(232, 186)])); await fadeIn(18);
  await say('* A noite de lua cheia. O Salão dos Pilares, cheio. Pela primeira vez em trezentos anos, sete das oito cadeiras têm alguém. A oitava tem um baú do lado, encharcado ainda.');
  await say('* A cadeira da Lanterna tem uma lanterna em cima. Acesa. Ninguém senta: a Rainha nunca vem. O Chanceler fica em pé do lado, com o papel dela.');
  await say('Votação para a oitava cadeira. — Eu proponho. Eu já propus. Eu proponho de novo, mais alto. O BAÚ.', 'brann');
  await say('Eu mordi. Ele mordeu de volta. Sim.', 'kaarvo');
  await say('Ele curou um rio que eu não consegui curar. E devolveu quatrocentos e oitenta e sete filhos às mães, de meia. — Sim, e que Deus me perdoe a risada.', 'santa');
  await say('Eu cobro em ano. Ele pagou em cidade. — Sim. E a cadeira é de carvalho de navio. Boa madeira. Eu medi.', 'durgo6');
  await say('Em mil anos eu nunca errei uma flecha. — Errei a que mirei nele. Errei de propósito. Sim.', 'ithrien17');
  await say('* O Chanceler Ilídio Vaz desenrola o papel da Rainha. A voz dele é educada e fina como papel de carta.');
  await say('A Sereníssima Aurélia, Lanterna Que Não Se Apaga, vota NÃO. — Um mímico, guardião de um Guardado proibido, que engoliu um exército da Coroa. A cadeira não deve...', 'chanceler');
  if (G.flags.c8Regra) await say('[A última linha. — "E quem a cadeira aceitar, nem a Coroa nem a Lanterna desfaz." A Cândida leu. Eu guardei. Fale.]', 'sis');
  await say('A cadeira já aceitou. — As conchas caíram. Está no chão. Quer ver?', G.flags.c8Regra ? 'me' : 'brann');
  if (G.flags.c8Regra) await say('* O baú recita a última linha da regra velha, palavra por palavra, na voz da moça. O Chanceler fica branco. Ninguém além dele sabia que a linha existia. Na janela do Salão, lá fora, longe, uma lanterna no alto do Palácio pisca.');
  await say('Seis a um. — Falta um. O de sempre. Ele nunca vem.', 'brann');
  await say('* E alguém, sentado na sétima cadeira, a que ninguém viu ser ocupada, fecha um livro.');
  await fadeOut(10);
  cena3(t => bgSalaoDia8(t), so7([atorEu(120, 184), atorLume3(150, 184), atDob8(206, 198), atDob8(60, 198, true)])); await fadeIn(10);
  await say('* Alto, num manto de papel dobrado, violeta-escuro, cheio de vincos. No lugar do rosto, uma dobra lisa com uma linha. E outro igual, de pé, atrás do baú, ao mesmo tempo.');
  G.flags.dobNome8 = true;
  await say('Até que enfim. — Eu disse isso de longe, quando você engoliu o exército. Agora digo de perto.', 'dobrador8');
  await say('Trezentos anos eu fui o único no mundo que dobra o espaço. — Agora tem um baú.', 'dobrador8');
  await say('Eu não voto em quem eu não dobrei. — Kaarvo, você entende.', 'dobrador8');
  await say('Eu entendo. Bate nele, baú. — Ele está em dois lugares. Bate no certo.', 'kaarvo');
  await sis19('Habilidade Avaliar', 'O Dobrador. Pilar do topo. Eu não consigo ler a ficha dele: ela está dobrada. — Um deles não tem SOMBRA. Bater no eco não conta. Ele troca de lugar depois de agir. Ele vota sim quando sangrar o bastante. Eu acho. Eu espero.');
  await fadeOut(10);
  const r = await lutaVila3({ inimigos: ['dobrador8', 'eco8'], seed: 8801, bioma: 'pedreira', salao8: true, dobra8: true, hora: 12 * 60, obrigatoria: true, tensao: 30, bgPerda: t => bgSalaoDia8(t), rende: { dobrador8: 0.8 } });
  cena3(t => bgSalaoDia8(t), so7([atorEu(120, 184), atorLume3(150, 184), atDob8(206, 198)])); await fadeIn(12);
  await say('* O Dobrador para. Olha o próprio manto: um vinco novo, rasgado, que ninguém fez em trezentos anos. Ele passa o dedo pelo rasgo, devagar.');
  await say('Dobrou. — Sim.', 'dobrador8');
  await say('Sete a um. — Senta, baú. Antes que ela mande outro papel.', 'brann');
  G.flags.c8Votos = true; if (G.flags.votos5) for (const v of ['santa', 'martelo', 'sentinela', 'dobrador']) if (!G.flags.votos5.includes(v)) G.flags.votos5.push(v);
  await fadeOut(10);
}
async function ascensao8() {
  G.humano3 = false;
  cena3(t => bgSalaoDia8(t), so7([atorEu(120, 184), atorLume3(150, 184), atBrann8(40, 196), atSanta8(80, 186), atIth8(196, 188), atDob8(226, 198)])); await fadeIn(14);
  await say('* Todo Pilar tem um título. Não é o Pilar que escolhe: é o mundo, de tanto repetir. Os bardos de Auren já cantam três. A Neide fez uma lista. O Brann quer ouvir de você.');
  const t = await escolhaD20('* O Salão inteiro espera o nome.', [
    { curto: 'O Que Guarda', txt: 'O QUE GUARDA. "Eu não mando. Eu guardo."' },
    { curto: 'O Baú Sem Fundo', txt: 'O BAÚ SEM FUNDO. "Ninguém sabe o que cabe. Nem eu."' },
    { curto: 'A Tampa do Mundo', txt: 'A TAMPA DO MUNDO. "Quando fechar, fechou."' }], 'n');
  G.flags.titulo8 = ['guarda', 'semfundo', 'tampa'][t.i]; const TT = ['O Que Guarda', 'O Baú Sem Fundo', 'A Tampa do Mundo'][t.i];
  await say(['"O Que Guarda." — Bom. Curto. Dá para gritar numa batalha.', '"O Baú Sem Fundo." — HA! Os bardos vão adorar. Rima com muita coisa.', '"A Tampa do Mundo." — ...Isso dá um pouco de medo. Gostei.'][t.i], 'brann');
  await fadeOut(10);
  cena3(t => { bgCadeira8(t, true); bx.fillStyle = 'rgba(255,240,200,0.06)'; bx.fillRect(0, 0, W, H); }, so7([atorEu(110, 160), atorLume3(150, 184)])); await fadeIn(14);
  await say('* O baú sobe os três degraus. A madeira de navio está morna. Ele senta. Desta vez, o Salão não alaga. Desta vez, a cadeira só suspira, como casco que encontrou o porto.');
  if (G.flags.c6Vesper === 'cadeira') { await say('* E do lado da cadeira, no chão, onde os riscos de giz de cem noites ainda estão, o baú escreve com a ponta da tampa: VESPER. Sem risco.'); await say('[...Ninguém risca. Eu cuido.]', 'sis'); }
  await sis19('Aviso', 'Condição satisfeita: CADEIRA DE PILAR. Título reconhecido pelo mundo: ' + TT.toUpperCase() + '.');
  await sis19('Aviso', 'A ficha da cadeira e a sua ficha se tocaram. As duas estão abertas. — Uma porta abriu dentro de você. Uma forma que estava trancada desde antes da primeira porta.');
  await sis19('Proposta', 'Evolução disponível: CAIXA DE PANDORA. A primeira tranca do mundo.');
  await sis19('Pergunta', 'Deseja evoluir?');
  await escolhaD20('* A Lume, ao pé da escada, sorri com a boca tremendo.', [{ curto: 'Evoluir.', txt: '"Evoluir."' }], 'n');
  await sis19('Resposta', 'Executando. — Segura firme. Eu estou segurando também.');
  sfx('rune'); shake(10);
  cena3(t => { bgCadeira8(t, true); const k = Math.min(1, t / 120); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + t * 0.01, r = 140 - k * 100; bx.strokeStyle = 'rgba(200,190,220,0.8)'; bx.lineWidth = 2; bx.beginPath(); bx.moveTo(W / 2 + Math.cos(a) * r, 130 + Math.sin(a) * r * 0.5); bx.lineTo(W / 2, 140); bx.stroke(); } bx.lineWidth = 1;
    for (let i = 0; i < 12; i++) { const yy = 200 - ((t * 0.8 + i * 17) % 180); txt(LET6[(i * 7) % LET6.length], W / 2 - 60 + (i * 37) % 120, yy, { col: 'rgba(180,170,210,0.7)' }); } if (t % 40 < 20) txt('E', W / 2, 136, { align: 'center', col: '#ffd860' }); }, []);
  await say('* Correntes. De todos os lados do Salão, correntes de ferro antigo, mais antigas que a Coroa, saem do chão, do teto, das outras cadeiras, e vêm para o baú. Não para prendê-lo. Para ele SEGURAR.');
  await say('* A madeira escurece até ficar preta como tinta. As letras vermelhas que sempre giraram em volta dele param, uma por uma, e se prendem às correntes. Acorrentadas. Quietas.');
  await say('* E no fundo da tampa, onde não tem fundo, acende uma coisa pequena. Dourada. Pequena demais para ser vista. Uma letra só, que não vai embora.');
  EVO6.flash = 70; sfx('crit'); shake(18); await wait(24);
  G.flags.formaPandora6 = true; G.flags.forma6 = 'pandora'; syncForma6(); await wait(40);
  cena3(t => { bgCadeira8(t, true); bx.fillStyle = 'rgba(30,20,50,0.2)'; bx.fillRect(0, 0, W, H); }, so7([atorEu(110, 160), atorLume3(150, 184)])); await fadeIn(10);
  await sis19('Registro', 'CAIXA DE PANDORA. Antes da primeira porta, houve a primeira tranca. Os antigos guardaram nela tudo o que o mundo não aguentava ter solto, e no fundo deixaram uma coisa só. As correntes não a prendem: prendem o mundo do lado de fora.');
  await say('[As técnicas novas, eu já sei de cor: SOLTAR OS MALES (dois estados ruins em todos a até 4), CORRENTE DO PRIMEIRO SELO (enraíza e sela), TAMPA DO FIM (o golpe final, mais forte com males soltos) e O QUE FICOU NO FUNDO (o grupo cura e se limpa). ESPERANÇA: uma vez por luta, quando você cairia, uma luz pequena te levanta. — Na CASA DO BAÚ, "Formas do baú" troca quando quiser.]', 'sis');
  await say('* No Salão, os Pilares olham para um mímico preto, acorrentado, sentado numa cadeira de navio. O Brann gargalha. O Kaarvo mostra os dentes, satisfeito. A Santa faz o sinal da cruz e depois ri. O Durgo bate palma uma vez. A Sentinela inclina a cabeça.');
  await say('* E o Dobrador, pela primeira vez, abre a dobra do rosto: lá dentro, nada. Só uma boca, que sorri.');
  await say('Agora somos dois. — Cuidado com o que você guarda, ' + TT + '. Tudo o que é guardado, um dia, alguém quer abrir.', 'dobrador8');
  await say('* Na cadeira da Lanterna, a lanterna da Rainha, acesa há duzentos anos sem nunca piscar, faz uma coisa: ela diminui. Só um pouco. Como quem se afasta de uma janela.');
  await fadeOut(16);
  // CASAL 3: a sacada
  cena3(t => { bgAurenPortao3(t, 'noite'); bx.fillStyle = 'rgba(10,10,30,0.25)'; bx.fillRect(0, 0, W, H); }, [atorEu(110, 184), atorLume3(144, 182, 'frente')]); await fadeIn(16);
  await say('* A sacada do Salão, de madrugada. Auren inteira acesa lá embaixo. A Lume passa o dedo pelas correntes novas, uma por uma, como quem conta conta de rosário.');
  await say('Você ficou preto. E pesado. E com corrente. — Parece um baú de vilão. Eu gosto.', 'lume');
  await say('* Ela encontra a letra dourada lá no fundo da tampa, pequena, que não vai embora.');
  await say('Essa aqui sou eu. — Não, não sou. Mas eu vou fingir que sou.', 'lume');
  await say('Pilar ou não... — você ainda ronca pela fechadura. Eu vou contar para o Salão inteiro.', 'lume');
  await say('* Ela beija a tampa. Devagar. Lá embaixo, uma criança de baú de papelão na cabeça vê e grita, e a rua inteira assobia.');
  await say('[Registro: primeiro beijo de um Pilar em público. — Eu achei que ia ter ciúme. Eu tenho. Mas é um ciúme pequeno. Do tamanho da letra dourada.]', 'sis');
  await fadeOut(16);
  // GANCHO
  cena3(t => bgCidade8(t, 'manha'), so7([...grupo7(96), atM7('neide', 196, 178)])); await fadeIn(16);
  await say('* De volta à cidade. A Neide sai correndo do correio com uma carta na mão, branca de susto, segurando o envelope longe do corpo.');
  await say('Chegou essa. Sozinha. Ninguém trouxe. Estava em cima da mesa, e a porta estava trancada.', 'neide');
  await say('* Papel branco. Selo de cera branca. E no selo, uma lanterna de um olho só.');
  await say('[...É a mesma lanterna. A da carta. — A da primeira carta.]', 'sis');
  await say('* Dentro, uma letra bonita, educada, antiga: "Ao novo Pilar. Um chá, no Palácio. Só você. Há muito tempo que eu queria conhecer uma coisa que não envelhece como eu. — Aurélia."');
  await say('* A Lume lê por cima do ombro. A chama dela fica branca. E não volta a ser laranja por muito tempo.');
  G.flags.c8Convite = true; G.flags.c8Fim = true;
  await fadeOut(20); salvar3();
  V.scene = 'card3';
  const p = cartao3(['FIM DO CAPÍTULO 8', 'A Oitava Cadeira'], { n: 220 }); await fadeIn(20); await p;
  await cartao3(['Num salão com oito cadeiras,', 'uma lanterna diminui.'], { n: 280 });
  await cartao3(['Numa vitrine da Rua das Velas,', 'uma caixa de música', 'toca três notas e para.'], { n: 280 });
  await cartao3(['Capítulo 9 — O Chá da Rainha', 'em produção.'], { n: 260 });
  await fadeOut(16);
}

// ---------- o capítulo inteiro ----------
async function c8Cadeira() {
  const F = G.flags;
  if (!F.c8Pt) { await aberturaCidade8(); F.c8Pt = 1; salvar3(); await say('[A cidade é sua por enquanto. Ande pelo bairro novo do outro lado do rio. — Quando estiver pronto, o quadro de avisos leva até Auren, até o Conselho.]', 'sis'); return 'saiu'; }
  if (F.c8Pt === 1) { await aurenHub8(); await antesCadeira8(); F.c8Pt = 2; salvar3(); }
  if (F.c8Pt === 2) { G.humano3 = false; await correRota6(MAR8); F.c8Pt = 3; salvar3(); }
  if (F.c8Pt === 3) { await depoisMar8(); await conselho8(); F.c8Pt = 4; salvar3(); }
  if (F.c8Pt === 4) { await ascensao8(); F.c8Pt = 5; salvar3(); }
  return 'saiu';
}
HIST_EXTRA3.push(() => { const F = G.flags; if (!F.c7Fim || F.c8Fim) return null; return { nm: F.c8Pt ? 'O Conselho' : 'A Oitava Cadeira', d: F.c8Pt ? 'Lua cheia em Auren. A cadeira do mar espera.' : 'Uma semana depois do feito. Tem fila no portão do vale.', run: c8Cadeira }; });
{ const i = PRINC7.findIndex(p => p.cap === 'Capítulo 8'); const c8 = { cap: 'Capítulo 8', tit: 'A Oitava Cadeira', vis: () => fl7('c7Fim'), feita: () => fl7('c8Fim'),
  desc: 'O Conselho se reúne. A cadeira do mar, vaga há trezentos anos, não se dá: ela aceita ou não.', passos: [['O vale vira cidade', () => fl7('cidade8')], ['Sentar na cadeira do mar', () => (G.flags.c8Pt || 0) >= 2], ['O fim da viagem', () => fl7('c8Almirante')], ['Os votos', () => fl7('c8Votos')], ['A Oitava Cadeira', () => fl7('c8Fim')]] };
  if (i >= 0) PRINC7[i] = c8; else PRINC7.push(c8);
  PRINC7.push({ cap: 'Capítulo 9', tit: 'O Chá da Rainha', vis: () => fl7('c8Fim'), feita: () => false, desc: 'Um convite com o selo da lanterna de um olho. Só você. (Em produção.)', passos: [['Ir ao Palácio', () => false]] }); }
Object.assign(REACAO19, {
  imediato8: { amp: ['O Imediato', 'Um relógio de areia de pé? — O capitão tinha um igual. Ele dizia que era emprestado.'], sino: ['O Imediato', 'Sino de bordo não toca sozinho. Esse aí toca. Eu não gosto disso.'] },
  medusa8: { amp: ['* A lanterna', 'dentro da água-viva gira para a Ampulheta e fica olhando. Muito tempo.'], sino: ['* A lanterna', 'pisca uma vez quando o Sino toca. A primeira vez que ela pisca.'] },
  almirante8: { amp: ['O Almirante', 'A Ampulheta. — Então você também achou um. Cuidado: tem quem dê tudo para ter os sete.'], sino: ['O Almirante', 'O Sino do Chamado, num navio meu! — Toca, velho. Toca para a minha tripulação. Eles merecem marchar uma última vez.'] },
  dobrador8: { amp: ['O Dobrador', 'Ah. O mordomo. — Ele me deve uma hora desde a Guerra. Diga a ele que eu não esqueci.'], sino: ['O Dobrador', 'Você soltou o Sino num Salão de Pilares. — Eu estou começando a gostar de você.'] }
});
