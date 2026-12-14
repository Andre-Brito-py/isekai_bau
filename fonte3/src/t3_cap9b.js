// ================= CAPÍTULO 9 — O CHÁ DA RAINHA (T3 v23) — HISTÓRIA =================
// PARTE A, O CONVITE: o grupo lê a carta (a moça Avalia: papel de 900 anos, tinta de âmbar). "Só você." A BRIGA DE VERDADE do
//   casal (a Lume quer ir; ele vai sozinho; c9Briga) e a noite sem ela (no telhado). Ele parte de manhã sem despedida.
// PARTE B, O PALÁCIO (rota PALACIO9, o baú SOZINHO): a porta da frente está fechada ("venha pelos fundos; quero ver como você
//   anda numa casa que não é sua"). A LUZ QUE VÊ (alarme, escuro, Apagar Lanterna). O CORREDOR DOS RETRATOS (900 anos da
//   mesma mulher; o mais antigo pintado em tábua de barca, com um remo; a plaquinha: ADA; SEGREDO), a SALA DAS CARRUAGENS (uma
//   barca, uma carruagem, um ônibus com 31 bonequinhos; um deles é um baú), o ARQUIVO DAS PASSAGENS (Viagem 0 a Viagem 3),
//   a cozinha (chá às cinco que ninguém bebe). MINI-CHEFES: a CAMAREIRA-MOR e o CHANCELER.
// PARTE C, O CHÁ: a Sereníssima Aurélia. Ela é DE LÁ (uma barca de pescadores, 900 anos atrás). Ela CHAMOU O 31. Toda luz de
//   Auren é alguém. "Nós somos iguais" (o espelho moral da evolução). "Olá, metade" (a moça: "Eu não sou sua."). A OFERTA: a
//   volta para a Terra para todos do 31 que ainda têm nome, em troca de não atrapalhar a próxima viagem; prazo: a lua cheia.
//   O nome: ADA. "Venha ver de onde vem a luz."
// PARTE D, O CORAÇÃO (rota curta CORACAO9): o grupo chega (a Cândida, o Marechal); a RECONCILIAÇÃO e "se você voltar, eu não
//   existo lá" (c9Volta); CHEFE: O CORAÇÃO DE AUREN. A REVIRAVOLTA: as lanternas de Auren apagam; três notas, uma pausa; a
//   cidade inteira dorme na rua; a Lume dorme nos braços dele no meio da frase. -> Cap. 10, A Tampa do Mundo (final).

const atAur9 = (x, y, est = '') => ({ x, y, img: t => aureliaArt9(Math.floor(t / 40), est) });
const nmAda9 = () => G.flags.nomeAda9 ? 'Ada' : 'a Rainha';

// ---------- cenários ----------
function bgPalacioInt9(t, sala = 'corredor') {   // o Palácio por dentro: mármore creme, colunas, molduras douradas, lanternas de um olho
  bx.fillStyle = '#e8e0d0'; bx.fillRect(0, 0, W, H); const cx = W / 2;
  for (let x = -10; x < W; x += 56) { bx.fillStyle = '#d8cfbc'; bx.fillRect(x, 0, 14, 196); bx.fillStyle = '#c8bca4'; bx.fillRect(x, 0, 14, 6); bx.fillRect(x, 190, 14, 6); }
  if (sala === 'corredor' || sala === 'retratos') for (let i = 0; i < 6; i++) { const x = 20 + i * 56 - (W > 400 ? 0 : 10); bx.fillStyle = '#c8a040'; bx.fillRect(x + 14, 60, 30, 40); bx.fillStyle = sala === 'retratos' ? ['#5a3a2a', '#4a3a3a', '#3a3a4a', '#4a4030', '#3a2a20', '#2a2018'][i] : '#6a5a4a'; bx.fillRect(x + 16, 62, 26, 36);
    if (sala === 'retratos') { bx.fillStyle = '#d8a858'; bx.fillRect(x + 22, 68, 14, 20); bx.fillStyle = '#f0d8c0'; bx.fillRect(x + 25, 70, 8, 8); bx.fillStyle = '#f4f0e8'; bx.fillRect(x + 23, 80, 12, 16); } }
  if (sala === 'carruagens') { for (let i = 0; i < 3; i++) { const x = cx - 90 + i * 70; bx.fillStyle = 'rgba(200,220,240,0.35)'; bx.fillRect(x, 110, 50, 40); bx.strokeStyle = '#c8a040'; bx.strokeRect(x + 0.5, 110.5, 50, 40); bx.fillStyle = ['#6a4a2a', '#1a1a20', '#d8a020'][i]; bx.fillRect(x + 8, 132, 34, 10); if (i === 0) { bx.fillRect(x + 23, 118, 2, 14); } if (i === 1) { bx.fillRect(x + 12, 122, 22, 12); } if (i === 2) { bx.fillStyle = '#8ab8d8'; for (let j = 0; j < 4; j++) bx.fillRect(x + 11 + j * 7, 134, 4, 3); } } }
  if (sala === 'arquivo') for (let i = 0; i < 8; i++) { const x = 10 + i * (W / 8); bx.fillStyle = '#5a3a2a'; bx.fillRect(x, 50, W / 8 - 6, 140); for (let j = 0; j < 7; j++) { bx.fillStyle = ['#8a2a2a', '#2a4a6a', '#6a5a2a', '#3a3a3a'][(i + j) % 4]; bx.fillRect(x + 3, 56 + j * 19, W / 8 - 12, 15); } }
  if (sala === 'jardim') { bx.fillStyle = 'rgba(150,200,220,0.3)'; bx.fillRect(0, 0, W, 130); for (let i = 0; i < 8; i++) { bx.fillStyle = '#3a6a3a'; bx.beginPath(); bx.arc(20 + i * W / 8, 170, 18, 0, 7); bx.fill(); bx.fillStyle = '#e8c8e0'; bx.fillRect(16 + i * W / 8, 160, 3, 3); } }
  if (sala === 'cozinha') { bx.fillStyle = '#8a6a4a'; bx.fillRect(0, 140, W, 60); bx.fillStyle = '#3a2a20'; bx.fillRect(cx - 30, 90, 60, 50); luz3(cx, 120, 50, '#ff9040', 0.3); }
  for (let i = 0; i < 3; i++) { const x = 40 + i * (W - 80) / 2; bx.fillStyle = '#3a3a40'; bx.fillRect(x - 4, 30, 9, 10); bx.fillStyle = '#fffcf0'; bx.fillRect(x - 3, 31, 7, 8); bx.fillStyle = '#2a2a2a'; bx.fillRect(x, 34, 1, 1); luz3(x, 34, 40, '#fff4d8', 0.25); }
  bx.fillStyle = '#c8bca4'; bx.fillRect(0, 196, W, H); for (let x = 0; x < W; x += 16) { bx.fillStyle = (x / 16) % 2 ? '#d8cfbc' : '#bcb098'; bx.fillRect(x, 196, 16, H); }
}
function bgCha9(t) {   // a sala do chá: mesa redonda, duas xícaras, janela grande para Auren ao entardecer
  bgPalacioInt9(t, 'sala'); const cx = W / 2;
  bx.fillStyle = '#2a3048'; bx.fillRect(cx - 70, 40, 140, 100); const g = bx.createLinearGradient(0, 40, 0, 140); g.addColorStop(0, '#e89860'); g.addColorStop(1, '#5a4a6a'); bx.fillStyle = g; bx.fillRect(cx - 66, 44, 132, 92);
  for (let i = 0; i < 14; i++) { bx.fillStyle = '#2a2034'; const h = 10 + hash(i, 1, 96) % 30; bx.fillRect(cx - 66 + i * 10, 136 - h, 9, h); bx.fillStyle = '#ffe8a0'; bx.fillRect(cx - 62 + i * 10, 136 - h + 4, 2, 2); }
  bx.fillStyle = '#c8a040'; bx.fillRect(cx - 70, 88, 140, 3); bx.fillRect(cx - 1, 40, 3, 100);
  bx.fillStyle = '#5a3a2a'; bx.fillRect(cx - 34, 156, 68, 5); bx.fillRect(cx - 3, 161, 6, 10); bx.fillRect(cx - 12, 170, 24, 2); bx.fillStyle = '#f4f0e8'; bx.fillRect(cx - 36, 152, 72, 5); bx.fillStyle = '#e8e0d0'; bx.fillRect(cx - 36, 157, 72, 3);
  bx.fillStyle = '#ffffff'; bx.fillRect(cx - 22, 146, 7, 6); bx.fillRect(cx + 15, 146, 7, 6); bx.fillStyle = '#c8a040'; bx.fillRect(cx - 4, 144, 8, 8); for (let i = 0; i < 2; i++) if (t % 30 < 20) { bx.fillStyle = 'rgba(232,192,112,0.5)'; bx.fillRect(cx - 19 + i * 37, 140 - (t % 30) / 4, 1, 4); }
}
function bgFornalha9(t, rach) {   // o Coração de Auren, embaixo do Palácio: uma fornalha de âmbar, rostos lá dentro
  const g = bx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a0c06'); g.addColorStop(1, '#4a2208'); bx.fillStyle = g; bx.fillRect(0, 0, W, H);
  const cx = W / 2, c = coracaoArt9(Math.floor(t / 12), ''); bx.drawImage(c, Math.round(cx - c.width), 186 - c.height * 2, c.width * 2, c.height * 2); luz3(cx, 120, 120, '#ff9030', 0.35 + Math.sin(t / 10) * 0.05);
  if (rach) { bx.strokeStyle = '#fff8d0'; bx.beginPath(); bx.moveTo(cx - 10, 60); bx.lineTo(cx + 4, 90); bx.lineTo(cx - 6, 120); bx.lineTo(cx + 8, 150); bx.stroke(); }
  for (let i = 0; i < 4; i++) if (t % 9 === i) poeira3(cx + rand(-40, 40), 60, 1, '#ffb040', { g: -0.04, v: 0.6, life: 50 });
  bx.fillStyle = '#2a1a10'; bx.fillRect(0, 186, W, H);
}

// ---------- PARTE A: o convite e a briga ----------
async function convite9() {
  G.humano3 = false;
  cena3(t => bgCasaBau6(t), so7([...grupo7(96)])); await fadeIn(16);
  await say('* A carta está aberta em cima da mesa da Casa do Baú. Ninguém encosta nela. Faz uma hora que todo mundo está olhando para ela, como se ela pudesse levantar e morder.');
  await sis19('Habilidade Avaliar', 'Papel: fibra de linho. Idade: uns novecentos anos. Tinta: ÂMBAR diluído. A cera é recente. — A carta é mais velha que a Coroa. A letra é a mesma da última página do Catálogo da T... da masmorra. A mesma da primeira carta.');
  await say('É armadilha. Eu não sei de quê, mas é. Toda vez que alguém educado demais me oferece chá, é armadilha.', 'rita');
  await say('É chá, Rita. — Tá, é armadilha. Mas também é chá.', 'tiago');
  await say('Só você. — Ela escreveu SÓ VOCÊ. Então eu vou junto.', 'lume');
  const r = await escolhaD20('* A Lume já está de pé, com o casaco na mão.', [
    { curto: '"Só eu."', txt: '"Ela escreveu só eu. Se eu levar vocês, ela tem quatro para machucar em vez de um."' },
    { curto: '"Fica com a cidade."', txt: '"Alguém precisa ficar com a cidade. Se der errado, alguém precisa estar aqui."' },
    { curto: '"Eu volto."', txt: '"É um chá. Eu volto antes da janta."' }], 'n');
  G.flags.c9Briga = r.i;
  await say(['Quatro para machucar. — Você está contando a gente como PESO? Como coisa que ela pode quebrar?', 'A cidade tem trezentas pessoas e um dragão. A cidade não precisa de mim. VOCÊ precisa de mim, seu baú cabeçudo.', 'Antes da janta. — Você fala como se fosse a padaria. É a mulher que escreve com âmbar, baú!'][r.i], 'lume');
  await say('* E aí ela fala a coisa que nenhum dos dois esperava que ela falasse.');
  await say('Você prometeu. No escuro do Vão, você prometeu que não ia fazer nada que te faça deixar de ser você. — E você é o que guarda. Quem guarda não manda os outros para longe.', 'lume');
  await say('Eu não estou mandando ninguém para longe. Eu estou indo sozinho.', 'me');
  await say('É A MESMA COISA!', 'lume');
  await say('* A chama dela sobe até o teto e chamusca a viga. A Rita puxa o Tiago pelo braço e sai sem fazer barulho. A porta fica aberta.');
  await say('Tá. Vai. Vai tomar o seu chá. — Eu não vou estar aqui na porta para dizer tchau. Para você aprender.', 'lume');
  await say('* Ela sai. Bate a porta. A casa fica fria de uma vez, como fica quando alguém apaga o fogão. A cortina, metade de cada cor, balança.');
  await fadeOut(14);
  cena3(t => bgCidade8(t, 'noite'), so7([atorEu(96, 184), atorSp('rita', 136, 182)])); await fadeIn(14);
  await say('* De noite. A Rita senta do lado do baú na varanda, de pernas cruzadas, com a lança no colo.');
  await say('Você é muito burro, baú. Com todo o respeito. — Ela não está brava porque você vai. Ela está brava porque você DECIDIU sozinho.', 'rita');
  await say('* O baú não responde. Lá em cima, no telhado da Casa do Baú, uma luz pequena, laranja, que não desce a noite inteira.');
  await say('[Ela está no telhado. — Eu não vou dizer o que ela está fazendo. Ela me pediu. É a primeira vez que ela me pede alguma coisa.]', 'sis');
  await fadeOut(14);
  cena3(t => bgCidade8(t, 'manha'), so7([atorEu(110, 184), atorSp('tiago', 150, 182)])); await fadeIn(14);
  await say('* De manhã cedo. A porta da Casa do Baú está fechada. A Lume não aparece. O Tiago entrega uma marmita embrulhada num pano.');
  await say('Ela mandou isso. Ela disse para eu dizer que não foi ela que mandou.', 'tiago');
  await say('* Dentro da marmita: nada para comer. Um cachecol amarelo e vermelho, metade de cada cor. Ainda quente.');
  await say('[...Ela tricotou a noite inteira. Com fogo. Eu não sabia que dava para tricotar com fogo. — Leve. Eu vou fingir que não sei de quem é.]', 'sis');
  await say('* O baú abre uma Dobra no meio da praça. Do outro lado, Auren. Ele olha uma vez para o telhado vazio. E vai.');
  await fadeOut(16);
}

// ---------- PARTE B: o Palácio (rota, sozinho) ----------
const PALACIO9 = { key: 'palacio9', titulo: 'O PALÁCIO DAS LANTERNAS', bg: t => { bgPalacioInt9(t, 'corredor'); bx.fillStyle = 'rgba(240,232,215,0.78)'; bx.fillRect(10, 10, W - 20, H - 20); bx.strokeStyle = '#c8a040'; bx.strokeRect(10.5, 10.5, W - 21, H - 21); }, inicio: 'S', fim: 'F',
  arena: { bioma: 'pedreira', palacio9: true, hora: 15 * 60, solo14: 0.78 },
  recuo: '[Os guardas levaram o baú de volta até o último canto escuro. Educadamente. Vida pela metade.]',
  nos: {
    S: { tipo: 'inicio', x: 0.05, y: 0.50, liga: ['a1', 'a2'] },
    a1: { tipo: 'luta', nm: 'O portão de serviço', x: 0.15, y: 0.28, liga: ['b1'], d: 'Pelos fundos, como ela pediu. Guardas de rosto de âmbar.', antes: () => antesPortao9(), luta: { inimigos: ['guardaAmbar9', 'escrivao9'], tensao: 15 } },
    a2: { tipo: 'evento', nm: 'O corredor dos retratos', x: 0.15, y: 0.76, liga: ['b1', 'b2'], d: 'Um corredor comprido de quadros. A mesma moldura, de novo e de novo.', run: () => retratos9() },
    b1: { tipo: 'luta', nm: 'A ala das damas', x: 0.28, y: 0.40, liga: ['c1'], d: 'Damas de companhia de leque aceso. E mariposas grandes, atrás da luz.', luta: { inimigos: ['dama9', 'dama9', 'mariposa9'], tensao: 15 } },
    b2: { tipo: 'tesouro', nm: 'A sala das carruagens', x: 0.28, y: 0.84, liga: ['c1'], d: 'Três redomas de vidro, com três miniaturas dentro.', run: () => carruagens9() },
    c1: { tipo: 'mini', nm: 'A Camareira-Mor', x: 0.40, y: 0.58, liga: ['c2'], d: 'MINI-CHEFE: a velha das chaves. Nada abre nem fecha nesta casa sem ela.', antes: () => antesCamareira9(), luta: { inimigos: ['camareira9', 'mariposa9'], tensao: 20, rende: { camareira9: 0.35 } }, depois: () => depoisCamareira9() },
    c2: { tipo: 'descanso', nm: 'O jardim de inverno', x: 0.51, y: 0.30, liga: ['d1', 'd2'], d: 'Uma estufa de vidro, quente, com flores que não deviam existir no inverno.', run: () => jardim9() },
    d1: { tipo: 'luta', nm: 'O arquivo das passagens', x: 0.62, y: 0.48, liga: ['e1'], d: 'Estantes até o teto. Escrivães que não piscam.', luta: { inimigos: ['escrivao9', 'escrivao9', 'guardaAmbar9', 'mariposa9'], tensao: 15 }, depois: () => arquivo9() },
    d2: { tipo: 'evento', nm: 'A cozinha', x: 0.62, y: 0.84, liga: ['e1'], d: 'Cheiro de pão. A única porta do Palácio que está aberta.', run: () => cozinha9() },
    e1: { tipo: 'mini', nm: 'O Chanceler', x: 0.78, y: 0.62, liga: ['F'], d: 'MINI-CHEFE: o homem que diz NÃO em nome dela, esperando no corredor do chá.', antes: () => antesChanceler9(), luta: { inimigos: ['chanceler9', 'escrivao9', 'guardaAmbar9'], tensao: 20, rende: { chanceler9: 0.35 } }, depois: () => depoisChanceler9() },
    F: { tipo: 'fim', x: 0.95, y: 0.88, liga: [] }
  } };
TRECHO7.palacio9 = { st: () => rota6(PALACIO9), nos: {} };
{ const _lr9 = lutaRota6; lutaRota6 = async function (R, cfg) { if (R && R.key === 'palacio9') cfg = Object.assign({}, cfg, { party: soloParty14() }); return _lr9.call(this, R, cfg); }; }
async function antesPortao9() {
  cena3(t => bgAurenPortao3(t, 'tarde'), so7([atorEu(110, 184)])); await fadeIn(12);
  if (!G.flags.c9Portao) { G.flags.c9Portao = true;
    await say('* A porta da frente do Palácio está fechada. Uma porta de bronze do tamanho de uma casa, sem fechadura do lado de fora. Presa nela, com um alfinete de pérola, um bilhete.');
    await say('[Eu leio. — "Venha pelos fundos. Quero ver como você anda numa casa que não é sua. Chá às cinco. — A."]', 'sis');
    await say('[...Ela quer ver você ANDAR. Ela quer ver o que você faz. — Tudo o que você fizer aqui dentro, ela vai saber. As lanternas têm olho.]', 'sis'); }
  await say('* No portão de serviço, dois guardas de armadura branca viram a cabeça ao mesmo tempo. O rosto deles brilha, devagar, como mel contra o sol. Âmbar.');
  await fadeOut(8);
}
async function retratos9() {
  cena3(t => bgPalacioInt9(t, 'retratos'), so7([atorEu(110, 184)])); await fadeIn(12);
  await say('* Um corredor de retratos. Rainha depois de rainha, século depois de século. A roupa muda. O penteado muda. O pintor muda: dá para ver na pincelada.');
  await say('* O rosto não muda. Nunca. É a mesma moça, com os mesmos olhos cor de mel, olhando do mesmo jeito, por novecentos anos de parede.');
  const r = await escolhaD20('* No fim do corredor, o retrato mais velho: pintado em tábua, não em tela. Tábua de barco.', [{ curto: 'Olhar de perto', txt: 'Ler o que está escrito embaixo, sob a camada de verniz.', teste: { pericia: 'percepcao', cd: 14 } }, { curto: 'Seguir', txt: '(Não olhar. Seguir pelo corredor.)' }], 'n');
  if (r.r && r.r.ok) {
    G.flags.c9Placa = true;
    await say('* No retrato mais velho, a moça não usa coroa. Usa um gorro de lã e segura um REMO. Atrás dela, neblina e uma barca de pescador. Embaixo, debaixo do verniz, raspado mas não o bastante, um nome de três letras.');
    await say('[...A-D-A. — Ada.]', 'sis');
    await say('[Eu conheço esse nome. Eu não sei de onde. — Eu não gosto de não saber de onde.]', 'sis');
    G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); await say('[+1 Inspiração. E um frio que não é meu.]', 'sis');
  } else await say('* O baú passa sem olhar. Mesmo assim, ele sente: todos os retratos viram os olhos, devagar, para acompanhar.');
  await fadeOut(8);
}
async function carruagens9() {
  cena3(t => bgPalacioInt9(t, 'carruagens'), so7([atorEu(110, 184)])); await fadeIn(12);
  await say('* Três redomas de vidro, como num museu. Em cada uma, uma miniatura perfeita, do tamanho de um gato.');
  await say('* A primeira: uma BARCA de pescador, de madeira escura, com uma vela remendada. Dentro, onze bonequinhos de pano.');
  await say('* A segunda: uma CARRUAGEM preta, de quatro cavalos, com uma lanterna no teto. Dentro, nove bonequinhos de cera. Um deles segura um livro grosso e um carimbo.');
  await say('* A terceira: um ÔNIBUS amarelo. Número 31 na frente. Dentro, trinta e um bonequinhos de porcelana, sentados nos lugares certos. O que senta no fundo, perto da janela, não é um bonequinho. É um baú do tamanho de um dado.');
  await say('[...Ela coleciona. — Ela coleciona as viagens. Como quem guarda uma lembrança de cada férias.]', 'sis');
  await say('* Embaixo da redoma do ônibus, uma gaveta destrancada. Dentro, frascos de âmbar novos, arrumados em fila, com etiqueta: "PARA O LOTE 3".');
  itens3().frasco = (itens3().frasco || 0) + 2; itens3().tinta = (itens3().tinta || 0) + 1; sfx('item');
  await say('[+2 frascos, +1 tinta. — Eu não vou ler a etiqueta de novo. Eu já li.]', 'sis');
  await fadeOut(8);
}
async function antesCamareira9() {
  cena3(t => bgPalacioInt9(t, 'corredor'), so7([atorEu(110, 184), { x: 200, y: 196, img: t => camareiraArt9(Math.floor(t / 24), '') }])); await fadeIn(12);
  await say('* No meio do corredor, uma velha de preto, de coque grisalho, com um molho de chaves enorme na cintura. Ela não se mexe. As chaves tilintam sozinhas.');
  await say('Setenta anos eu arrumo esta casa. — Nenhum móvel sai do lugar sem eu saber. Nenhuma porta abre. Nenhuma coisa entra. Coisa, sim. Você é uma COISA.', 'camareira9');
  await say('Ela me disse para deixar você passar. — Ela também disse que eu podia ver se você é digno de passar. Eu escolho a segunda.', 'camareira9');
  await sis19('Habilidade Avaliar', 'A Camareira-Mor. Maga: Sal e Sombra. TRANCAR agarra e sela você; A CASA É DELA é preparado, área, enfraquece. Rende a um terço. — E a lanterna no peito dela tem um olho. Não fique no claro.');
  await fadeOut(8);
}
async function depoisCamareira9() {
  cena3(t => bgPalacioInt9(t, 'corredor'), so7([atorEu(110, 184), { x: 200, y: 196, img: () => camareiraArt9(0, 'hit') }])); await fadeIn(10);
  await say('* A Camareira-Mor senta no chão, devagar, como quem senta numa cadeira que só ela vê. Ela tira o molho de chaves da cintura e pesa na mão.');
  await say('Setenta anos. — Eu entrei aqui com quinze. Ela tinha a mesma cara. Hoje eu tenho essa e ela tem a mesma. Eu nunca perguntei. A gente não pergunta, aqui.', 'camareira9');
  await say('* Ela joga as chaves para o baú.');
  await say('Cento e doze chaves. Uma delas abre o quarto onde ninguém entra. Eu nunca soube qual. — Pergunta você. Você não é daqui.', 'camareira9');
  darEquip3('chaveMestra9'); sfx('item'); await say('[GANHOU: O MOLHO DA CAMAREIRA (+10 DEF, +14 RESIST, +80 PV).]', 'sis');
  await fadeOut(8);
}
async function jardim9() {
  const S = rota6(PALACIO9);
  if (!G.flags.c9Jardim) { G.flags.c9Jardim = true;
    cena3(t => bgPalacioInt9(t, 'jardim'), so7([atorEu(116, 184)])); await fadeIn(14);
    await say('* Uma estufa de vidro, quente, cheia de flores que não deviam abrir no inverno. O baú senta debaixo de uma laranjeira. Pela primeira vez desde a Dobra, não tem ninguém olhando. Nem lanterna.');
    await say('* O cachecol, metade de cada cor, está enrolado na alça. Ele ainda está quente.');
    await say('[Posso falar uma coisa que não é de sistema?]', 'sis');
    await say('[Desde a porta dos fundos eu ouço uma voz. Baixinha. Parecida com a minha. — Não. Igual à minha. Mais velha.]', 'sis');
    await say('[Eu tenho medo. Eu nunca tive medo de nada, porque eu não tinha nada. Agora eu tenho você, a Lume, a estante das lembranças, um disco de cera. — Eu tenho medo de que ela me tire isso.]', 'sis');
    const r = await escolhaD20('* A estufa fica em silêncio. Uma flor cai.', [{ curto: '"Ninguém tira."', txt: '"Ninguém tira. O que está guardado não é digerido. Você me ensinou."' }, { curto: '"Eu tenho medo também."', txt: '"Eu também tenho medo."' }], 'n');
    if (r.i === 0) await say('[...Eu te ensinei. — É verdade. Eu esqueço que eu também estou guardada.]', 'sis');
    else await say('[...Então somos dois. — Desculpa. Três. A Lume tem medo de mar. Ela me contou. Ela também conta coisas para mim, sabia?]', 'sis');
    await fadeOut(12);
  }
  cena3(t => bgPalacioInt9(t, 'jardim'), []); await fadeIn(6);
  for (const m of soloParty14()) S.pv[m.id] = Math.min(m.mhp, (S.pv[m.id] != null ? S.pv[m.id] : m.mhp) + Math.round(m.mhp * 0.45));
  sfx('heal'); await say('[Descanso: 45% da vida. Se cair mais à frente, os guardas trazem você de volta para cá.]', 'sis');
  await fadeOut(8);
}
async function arquivo9() {
  cena3(t => bgPalacioInt9(t, 'arquivo'), so7([atorEu(110, 184)])); await fadeIn(12);
  await say('* No fim do arquivo, num atril, um livro aberto, grosso como um baú pequeno. Na lombada, em letra de ouro: PASSAGENS.');
  await say('[Eu leio. — "Viagem 0: uma barca. Onze almas. Mar do Norte, numa noite de neblina. Lote de âmbar: primeiro."]', 'sis');
  await say('[— "Viagem 1: (página queimada)." — "Viagem 2: uma carruagem. Nove almas e uma escrivã. Junto, o Oitavo Pilar, que sabia demais. Lote de âmbar: completo."]', 'sis');
  await say('[— "Viagem 3: um ônibus. Linha 31. Trinta e uma almas. Lote de âmbar: em andamento." — Embaixo, uma linha só, com outra letra, apertada: "uma delas não digere."]', 'sis');
  await say('[...Viagem 3. — A masmorra dizia "Viagem 3", e a gente só conhecia duas. Agora são quatro. Ela contou todas.]', 'sis');
  G.flags.c9Arquivo = true; await fadeOut(8);
}
async function cozinha9() {
  cena3(t => bgPalacioInt9(t, 'cozinha'), so7([atorEu(100, 184), atP7({ k: 'coz9', pele: '#c89070', cab: '#5a3a2a', corte: 'coque', roupa: '#e8e4d8', roupa2: '#c8a040', voz: 300 }, 160, 180)])); await fadeIn(12);
  await say('* A cozinha do Palácio, enorme, quente, a única porta aberta da casa. Uma cozinheira de avental, de bochecha vermelha, olha o baú e não grita.');
  if (G.flags.c8Soldados && G.flags.c8Soldados !== 'casa') await say('* "O Elias mandou dizer que se o senhor passasse por aqui era para comer alguma coisa." Ela empurra um prato de pão com manteiga. "Ele é meu sobrinho. Ele escreve toda semana do seu vale. Diz que lá tem nome para todo mundo."');
  else await say('* "Come alguma coisa. Ninguém nesta casa come. Eu cozinho para quarenta e ninguém come." Ela empurra um prato de pão com manteiga.');
  await say('* Ela baixa a voz.');
  await say('* "Toda tarde, às cinco, eu faço chá. Duas xícaras. Há trinta anos. Ninguém nunca bebeu. Hoje ela mandou fazer de um jeito diferente: com âmbar raspado dentro. Eu não sei o que isso quer dizer. Eu não gostei."');
  const S = rota6(PALACIO9); for (const m of soloParty14()) S.pv[m.id] = Math.min(m.mhp, (S.pv[m.id] != null ? S.pv[m.id] : m.mhp) + Math.round(m.mhp * 0.25)); sfx('heal');
  G.flags.c9Cozinha = true; await say('[+25% de vida. E um aviso: não beba o chá.]', 'sis');
  await fadeOut(8);
}
async function antesChanceler9() {
  cena3(t => bgPalacioInt9(t, 'corredor'), so7([atorEu(110, 184), atChan8(200, 186)])); await fadeIn(12);
  await say('* No corredor do chá, de costas para uma porta dupla de vidro fosco, o Chanceler Ilídio Vaz. Sem o papel dela na mão, pela primeira vez. Ele parece menor sem o papel.');
  await say('Ela vai te oferecer alguma coisa. Ela sempre oferece. — Ela me ofereceu esta casa, trinta anos atrás, e eu nunca saí dela.', 'chanceler');
  await say('Trinta anos eu falei por ela. Eu nunca vi ela. Ela fala pela lanterna, e eu escrevo. — E eu não vou deixar uma COISA entrar onde eu nunca entrei.', 'chanceler');
  await sis19('Habilidade Avaliar', 'O Chanceler. Mago de Sal e Luz: SEM EFEITO tira o que é bom de você; DECRETO DE EXPULSÃO é preparado e deixa lento; ASSINATURA é o golpe dele, preparado, em você. Rende a um terço. — Ele está com medo. Muito.');
  await fadeOut(8);
}
async function depoisChanceler9() {
  cena3(t => bgPalacioInt9(t, 'corredor'), so7([atorEu(110, 184), atChan8(200, 186)])); await fadeIn(10);
  await say('* O Chanceler cai sentado contra a porta de vidro. A pena dele quebra ao meio. Ele olha para ela como quem olha para um dedo que perdeu.');
  await say('...Pode passar. Ela está esperando. Ela sempre está esperando. — Diz a ela que eu tentei. Não. Não diz nada. Ela já sabe.', 'chanceler');
  darEquip3('penaChanceler9'); sfx('item'); await say('[GANHOU: A PENA DO CHANCELER (+18 MAG, +1 VEL). — São cinco horas.]', 'sis');
  G.flags.c9Chanceler = true; await fadeOut(10);
}

// ---------- PARTE C: o CHÁ ----------
async function cha9() {
  G.humano3 = true;
  cena3(t => bgCha9(t), so7([atorEu(86, 184), atAur9(160, 182)])); await fadeIn(24);
  await say('* A porta de vidro abre sozinha. Uma sala redonda, quente, com uma janela do tamanho da parede e Auren inteira lá embaixo, acendendo para a noite. Uma mesa. Duas xícaras. Uma cadeira só.');
  await say('* E ela. Vestido branco de gola alta. Cabelo cor de mel até a cintura. Olhos dourados. Uma lanterninha pendurada no pescoço. Ela parece ter vinte anos. Ela parece ter visto todos os anos.');
  await say('Sente. — Ah, não. Você não senta. Você é uma coisa onde as pessoas sentam. Que divertido. Fique de pé, então, como os meus guardas.', 'aurelia9');
  await say('Você andou bem pela minha casa. Apagou as minhas lanternas. Venceu a minha camareira, coitada, e o meu Chanceler, coitado também. — Eu gosto de quem anda numa casa que não é sua como se fosse.', 'aurelia9');
  await say('* Ela serve o chá. Cheira a mel e a alguma coisa velha, de museu. Ela não bebe o dela. Ele não bebe o dele.');
  if (G.flags.c9Cozinha) await say('[Âmbar raspado no chá. — Não beba. A cozinheira avisou. Eu também aviso. Duas vezes.]', 'sis');
  await say('Você ficou bonito de preto. As correntes. A primeira tranca. — Eu conheci a primeira tranca, sabia? Não pessoalmente. Mas eu li sobre ela quando ainda se escrevia em pedra.', 'aurelia9');
  await fadeOut(10);
  cena3(t => bgCha9(t), so7([atorEu(86, 184), atAur9(160, 182, 'olho')])); await fadeIn(10);
  await say('Vou poupar você das perguntas. Eu sei todas. Todos fazem as mesmas, a cada trezentos anos.', 'aurelia9');
  await say('Eu também era de lá. Do seu mundo. — Uma barca de pescador, no mar do norte, numa noite de neblina. Eu tinha dezenove anos. Eu remava. A neblina abriu e a água desceu.', 'aurelia9');
  await say('Eu caí numa masmorra que digere. Como você. Ela me espremeu, degrau por degrau, lembrança por lembrança. E quando faltava pouco para eu virar âmbar, eu aprendi a única coisa que me salvou: CHAMAR.', 'aurelia9');
  await say('Eu abri uma porta para o seu mundo e ofereci outra viagem no meu lugar. A masmorra aceitou. Ela sempre aceita. Ela tem fome.', 'aurelia9');
  await say('* Ela vira a xícara devagar no pires, sem olhar para ela.');
  await say('Desde então, a cada trezentos anos, eu chamo. Uma carruagem. Uma outra coisa, que eu não lembro mais. — E um ônibus. Linha 31. Trinta e uma almas.', 'aurelia9');
  await say('Fui eu que chamei o 31.', 'aurelia9');
  await say('* O baú não se mexe. Nas correntes dele, as letras acorrentadas começam a tremer.');
  await say('O âmbar que sai delas me mantém assim. — E acende Auren. Toda luz desta cidade é alguém. A padaria do seu pão de baú assa com alguém. A sua cadeira de Pilar foi iluminada por alguém, na noite da votação.', 'aurelia9');
  await say('[...]', 'sis');
  await fadeOut(10);
  cena3(t => bgCha9(t), so7([atorEu(86, 184), atAur9(160, 182)])); await fadeIn(10);
  await say('E você. — Você é a parte que eu não esperava. A que não digere. Eu olho você subir os degraus e não virar âmbar, e eu sinto uma coisa que eu não sentia há seiscentos anos. Inveja.', 'aurelia9');
  await say('Mas não se engane. Nós somos iguais. Eu não envelheço porque como âmbar. VOCÊ evolui porque come âmbar. Cada degrau que você subiu na superfície, alguém foi espremido para você subir.', 'aurelia9');
  await say('A diferença é que eu admito.', 'aurelia9');
  await say('* E aí ela olha para a tampa. Não para o baú. Para DENTRO da tampa. E sorri, um sorriso pequeno, quase carinhoso.');
  await say('Olá, metade.', 'aurelia9');
  await say('[...]', 'sis');
  await say('Você ainda está aí dentro, minha metade que chora? Eu arranquei você de mim novecentos anos atrás, e você foi parar justo dentro de um baú. — Que poesia. Eu sempre disse que você era a parte dramática.', 'aurelia9');
  await say('* Silêncio. Um silêncio comprido. E aí, pela primeira vez, a voz da moça sai da tampa sem colchete nenhum, alta, para a sala inteira ouvir.');
  await say('Eu não sou sua.', 'sis');
  await say('* A Rainha ri. Um riso bonito, de sino pequeno.');
  await say('Todo mundo é de alguém, querida. — Bem. Vamos ao que interessa.', 'aurelia9');
  await fadeOut(10);
  cena3(t => bgCha9(t), so7([atorEu(86, 184), atAur9(160, 182, 'olho')])); await fadeIn(10);
  await say('Eu sei abrir a passagem de volta. Só eu, no mundo inteiro. — Para a Terra. Para o ponto de ônibus. Para antes da neblina.', 'aurelia9');
  await say('Você. A menina da lança. O menino do banco do lado. Todos do 31 que ainda têm nome. Eu devolvo vocês. É uma oferta sincera. Eu não minto. Mentir dá trabalho, e eu tenho a eternidade para não trabalhar.', 'aurelia9');
  await say('Em troca, uma coisa só: não me atrapalhe a próxima viagem. — Daqui a trezentos anos. Você nem vai estar aqui para ver. Ninguém que você ama vai estar.', 'aurelia9');
  const r = await escolhaD20('* Lá embaixo, Auren acende, lanterna por lanterna. Cada uma é alguém.', [
    { curto: '"Não."', txt: '"Não."' },
    { curto: '"Por que eu acreditaria?"', txt: '"Por que eu acreditaria em você?"' },
    { curto: '(Não dizer nada)', txt: '(Não dizer nada. Olhar para a cidade acendendo.)' }], 'n');
  G.flags.c9Resposta = r.i;
  if (r.i === 0) await say('Ninguém diz sim na primeira vez. — Você vai pensar na menina da lança dormindo na cama dela, na Terra. Você vai pensar à noite. Eu conheço a noite.', 'aurelia9');
  else if (r.i === 1) await say('Porque eu não preciso mentir para você. Você é UM baú. Eu sou a luz de uma cidade inteira. — Gente grande não mente para gente pequena. Não precisa.', 'aurelia9');
  else await say('* Ela segue o olhar dele até a janela. "Bonita, não é? Novecentos anos e eu ainda acho bonita. É o que me resta de gente."');
  await say('Lua cheia. A próxima. — Na lua cheia, eu abro a porta. Quem estiver na frente dela, volta. Quem não estiver, fica. E quem estiver no meio do caminho...', 'aurelia9');
  await say('* Ela não termina a frase.');
  await say('Ah. Você não perguntou o meu nome. Ninguém pergunta há novecentos anos. — Ada. Era Ada, na barca.', 'aurelia9');
  G.flags.nomeAda9 = true;
  await say('Antes de ir, desça. — Venha ver de onde vem a luz. Você é curioso. Coisas que guardam são sempre curiosas.', 'aurelia9');
  await say('* O chão da sala abre em degraus, um por um, como as teclas de um piano descendo. Lá embaixo, um calor alaranjado. A Rainha já não está na cadeira. A xícara dela está cheia. A dele também.');
  await fadeOut(18);
}

// ---------- PARTE D: o Coração ----------
const CORACAO9 = { key: 'coracao9', titulo: 'O CORAÇÃO DE AUREN', bg: t => { bgFornalha9(t); bx.fillStyle = 'rgba(40,20,8,0.75)'; bx.fillRect(10, 10, W - 20, H - 20); bx.strokeStyle = '#e8a040'; bx.strokeRect(10.5, 10.5, W - 21, H - 21); }, inicio: 'S', fim: 'F',
  arena: { bioma: 'pedreira', fornalha9: true, hora: 12 * 60 }, recuo: '[A escada devolveu vocês ao último patamar. Vida pela metade.]',
  nos: {
    S: { tipo: 'inicio', x: 0.08, y: 0.5, liga: ['f1'] },
    f1: { tipo: 'luta', nm: 'A escada da fornalha', x: 0.3, y: 0.3, liga: ['f2'], d: 'Degraus de pedra quente. E passos atrás: alguém está descendo também.', antes: () => chegamTodos9(), luta: { inimigos: ['guardaAmbar9', 'guardaAmbar9', 'dama9', 'casca9'], tensao: 20 } },
    f2: { tipo: 'descanso', nm: 'O patamar', x: 0.55, y: 0.66, liga: ['G'], d: 'Um patamar de pedra antes da porta de ferro. Dá para respirar. Dá para conversar.', run: () => reencontro9() },
    G: { tipo: 'chefe', nm: 'O Coração de Auren', x: 0.82, y: 0.4, liga: ['F'], d: 'CHEFE.', antes: () => antesCoracao9(), luta: { inimigos: ['coracao9', 'casca9', 'casca9', 'dama9'], tensao: 25 }, depois: () => { G.flags.c9Coracao = true; } },
    F: { tipo: 'fim', x: 0.96, y: 0.88, liga: [] }
  } };
TRECHO7.coracao9 = { st: () => rota6(CORACAO9), nos: {} };
async function chegamTodos9() {
  if (G.flags.c9Chegam) { cena3(t => bgFornalha9(t), grupo7(96)); await fadeIn(8); await say('* Guardas de âmbar subindo a escada, de alabarda em pé.'); await fadeOut(8); return; }
  G.flags.c9Chegam = true; G.humano3 = false;
  cena3(t => bgFornalha9(t), so7([atorEu(110, 184)])); await fadeIn(14);
  await say('* A escada desce em caracol, cada vez mais quente. No meio dela, o baú para. Passos. Atrás. Rápidos, de bota, e um passo mais leve que não faz barulho nenhum, porque não pisa: flutua.');
  cena3(t => bgFornalha9(t), so7([...grupo7(96)])); await fadeIn(6);
  await say('Achou que ia se livrar da gente com uma marmita? — A Cândida desceu um cesto pela janela da Chancelaria. Com uma corda de quarenta metros. Eu nunca mais vou subir num cesto.', 'rita');
  if (G.flags.c8Marechal) await say('E o Marechal abriu o portão de serviço com o botão de prata. Os guardas bateram continência para ele. Por hábito. Ele pediu desculpa para eles depois.', 'tiago');
  else await say('E a gente entrou pela cozinha. A cozinheira deu pão para todo mundo. Ela disse que era sobrinha de alguém. Eu não entendi de quem.', 'tiago');
  await say('* A Lume é a última. Ela não olha para ele. Ela passa por ele na escada, de queixo levantado, e fica na frente. Entre ele e o calor lá de baixo.');
  await say('Eu não vim por você. Eu vim porque a Rita ia cair do cesto.', 'lume');
  await say('Eu NÃO ia cair do cesto.', 'rita');
  await say('* Lá embaixo, guardas de âmbar sobem a escada.');
  await fadeOut(8);
}
async function reencontro9() {
  const S = rota6(CORACAO9);
  if (!G.flags.c9Reencontro) { G.flags.c9Reencontro = true;
    cena3(t => bgFornalha9(t), [atorEu(106, 184), atorLume3(140, 182, 'frente')]); await fadeIn(14);
    await say('* O patamar. A Rita e o Tiago descem na frente, sem falar nada, para dar espaço. A Lume fica. De braços cruzados. A chama dela está baixa e vermelha.');
    await say('* O baú conta tudo. A barca. O 31. A luz que é alguém. A oferta. A Lume ouve sem interromper. Quando ele termina, ela fica um tempo calada.');
    await say('A Terra. — Você e a Rita e o Tiago voltam para a Terra. Para o ponto de ônibus. Para antes da neblina.', 'lume');
    await say('E eu? — Eu sou fogo de uma lâmpada DAQUI. Eu nunca estive no seu mundo. Se você voltar, eu não existo lá. Eu não existo em lugar nenhum lá.', 'lume');
    await say('* A chama dela treme. Não de raiva.');
    const r = await escolhaD20('* No patamar quente, ela espera a resposta. Ela tem medo da resposta.', [
      { curto: '"Eu não vou."', txt: '"Eu não vou. Meu lugar é onde a cortina tem duas cores."' },
      { curto: '"Eu não sei."', txt: '"Eu não sei. A Rita tem mãe lá. O Tiago tem tudo lá. Eu não sei."' },
      { curto: '"Juntos ou ninguém."', txt: '"Ou a gente vai junto, de algum jeito, ou ninguém vai."' }], 'n');
    G.flags.c9Volta = r.i;
    if (r.i === 0) await say('* Ela ri e chora ao mesmo tempo, um riso molhado. "Seu baú cabeçudo." Ela bate na tampa, duas vezes, que é o jeito dela de dizer outra coisa.');
    else if (r.i === 1) { await say('...Obrigada por não mentir. — Eu ia saber se você mentisse. Eu sempre sei.', 'lume'); await say('* Ela encosta a testa na tampa. "Então a gente descobre junto. Não sozinho. JUNTO. Essa era a briga inteira, sabia?"'); }
    else await say('Juntos. — Isso não existe, sabia? Não tem porta para fogo no seu mundo. Mas eu gostei. Eu vou fingir que existe até a lua cheia.', 'lume');
    await say('Desculpa ter decidido sozinho.', 'me');
    await say('Desculpa ter queimado a viga. — Não. Eu não peço desculpa pela viga. A viga mereceu.', 'lume');
    await say('* Ela desenrola o cachecol da alça e enrola de novo, direito. Depois pega a mão dele (a forma humana voltou sozinha, ninguém sabe como) e não solta mais até a porta de ferro.');
    await say('[Registro: briga encerrada. Duração: um dia e uma noite. Viga: chamuscada. — Eu fiquei do lado da Lume a briga inteira. Eu não ia contar. Contei.]', 'sis');
    await fadeOut(12);
  }
  cena3(t => bgFornalha9(t), []); await fadeIn(6);
  for (const m of partyPadrao3()) S.pv[m.id] = Math.min(m.mhp, (S.pv[m.id] != null ? S.pv[m.id] : m.mhp) + Math.round(m.mhp * 0.5));
  sfx('heal'); await say('[Descanso: 50% da vida.]', 'sis'); await fadeOut(8);
}
async function antesCoracao9() {
  cena3(t => bgFornalha9(t), so7([...grupo7(80)])); await fadeIn(14);
  await say('* A porta de ferro abre para uma sala do tamanho de uma catedral. No meio, presa por grades e correntes, uma fornalha de âmbar do tamanho de uma casa, batendo devagar como um coração. De dentro dela sobem canos para cima, para a cidade. Para cada lanterna de Auren.');
  await say('* E no âmbar, olhando para fora, ROSTOS. Muitos. Parados. Um pescador de gorro. Uma moça de cabelo trançado. Um homem de farda de marinheiro, com três instrumentos no cinto.');
  await sis19('Habilidade Avaliar', 'O Coração de Auren. Composição: quarenta e uma mil e duzentas lembranças espremidas. Ele CHAMA O LOTE: cascas de âmbar que explodem quando caem e o curam se caírem perto dele. Abaixo da metade, o VIDRO racha: o Vão dói o dobro.');
  await say('[...Uma das lembranças lá dentro tem o meu cheiro. — Bate. Por favor. Antes que eu pense.]', 'sis');
  await say('* O Coração sente o 31 na tampa. E abre a porta da fornalha, como uma boca.');
  await fadeOut(10);
}
async function fimCap9() {
  cena3(t => bgFornalha9(t, true), so7([...grupo7(96)])); await fadeIn(14);
  await say('* O Coração para de bater. Não morre: para. A fornalha fica morna. O vidro, rachado de cima a baixo. Os rostos lá dentro, pela primeira vez em séculos, fecham os olhos.');
  await say('* O baú pode abrir a tampa agora. Pode engolir tudo. Pode tirar cada lembrança de lá de dentro e guardar, como guardou as dele.');
  await sis19('Aviso', 'Se o Coração for aberto agora, todas as lanternas de Auren apagam. Cem mil pessoas no escuro, no começo do inverno. Os hospitais. A padaria. As crianças do pão de baú.');
  await sis19('Proposta', 'Não agora. Não assim. — Eu também quero. Eu QUERO. Mas não assim.');
  await say('* O baú arranca um caco do vidro, do tamanho de uma mão, e guarda. Lá dentro, bem baixinho, alguém diz um nome. Não dá para entender qual.');
  darEquip3('cacoCoracao9'); sfx('item'); await say('[GANHOU: CACO DO CORAÇÃO (+16 ATQ, +16 MAG, +120 PV). — Eu vou guardar o nome que ele disse, até eu entender.]', 'sis');
  await fadeOut(16);
  // a reviravolta
  cena3(t => { bgAurenPortao3(t, 'noite'); bx.fillStyle = 'rgba(0,0,10,0.15)'; bx.fillRect(0, 0, W, H); }, so7([...grupo7(96)])); await fadeIn(16);
  await say('* Lá fora, na escadaria do Palácio, é noite. Auren está acesa como sempre. Vocês descem os degraus em silêncio. A Lume segura a mão dele. A Rita boceja. O Tiago conta as estrelas.');
  await say('* E aí, de uma vez, sem barulho, TODAS as lanternas de Auren apagam.');
  cena3(t => { bgAurenPortao3(t, 'noite'); bx.fillStyle = 'rgba(0,0,8,0.7)'; bx.fillRect(0, 0, W, H); }, so7([...grupo7(96)]));
  await say('* Escuro. Um escuro que Auren não conhecia há novecentos anos. Em algum lugar, um cachorro uiva. Em algum lugar, uma criança chora.');
  await say('* E no silêncio, da Rua das Velas, vem uma música. Três notas. Uma pausa. Três notas.');
  await say(G.flags.c8Caixa ? '[A caixa de música. — A do antiquário. Alguém quebrou a vitrine. Alguém DEU CORDA.]' : '[Uma caixa de música. — Alguém deu corda numa coisa que não devia ser tocada. Eu conheço essa música. Eu odeio essa música.]', 'sis');
  await say('* Na rua, as pessoas param. Um guarda senta no degrau. Uma padeira deita no balcão. Um bardo abraça o alaúde e fecha os olhos. A cidade inteira, de uma vez, DORME. Na rua. Onde estiver.');
  await say('* O Tiago cai sentado. A Rita encosta na coluna, tenta levantar a lança, não consegue. "Baú... isso não é... justo..." E dorme.');
  await say('Ei. — Ei, não. Eu não estou com sono. Eu sou FOGO, fogo não dorme...', 'lume');
  await say('* Ela encosta a cabeça no peito dele. A chama dela abaixa, abaixa, até virar uma brasa pequena.');
  await say('Lua cheia, ela disse. — Se eu dormir até a lua cheia... me acorda. Promete. Me acorda antes da porta...', 'lume');
  await say('* E ela dorme. No meio da frase.');
  await say('* Em Auren inteira, no escuro, só duas coisas estão acordadas. Um baú, segurando uma moça que dorme. E, lá no alto do Palácio, na janela mais alta, uma luz. Uma só. A que nunca apaga.');
  await say('[O que está guardado não dorme. — Eu estou aqui. Eu não vou dormir. Eu nunca vou dormir. Eu vou contar os dias até a lua cheia com você.]', 'sis');
  G.flags.c9Fim = true; salvar3();
  await fadeOut(24);
  V.scene = 'card3';
  const p = cartao3(['FIM DO CAPÍTULO 9', 'O Chá da Rainha'], { n: 220 }); await fadeIn(20); await p;
  await cartao3(['Numa sala redonda do Palácio,', 'duas xícaras cheias', 'esfriam devagar.'], { n: 280 });
  await cartao3(['Em Auren, cem mil pessoas', 'dormem na rua.', 'Três notas. Uma pausa.'], { n: 280 });
  await cartao3(['Capítulo 10 — A Tampa do Mundo', '(o final)', 'em produção.'], { n: 280 });
  await fadeOut(16);
}

// ---------- o capítulo inteiro ----------
async function c9Cha() {
  const F = G.flags;
  if (!F.c9Pt) { await convite9(); F.c9Pt = 1; salvar3(); }
  if (F.c9Pt === 1) { G.humano3 = false; await correRota6(PALACIO9); F.c9Pt = 2; salvar3(); }
  if (F.c9Pt === 2) { await cha9(); F.c9Pt = 3; salvar3(); }
  if (F.c9Pt === 3) { G.humano3 = false; await correRota6(CORACAO9); F.c9Pt = 4; salvar3(); }
  if (F.c9Pt === 4) { await fimCap9(); F.c9Pt = 5; salvar3(); }
  return 'saiu';
}
HIST_EXTRA3.push(() => { const F = G.flags; if (!F.c8Fim || F.c9Fim) return null; return { nm: 'O Chá da Rainha', d: F.c9Pt ? 'Continuar: o Palácio de Auren.' : 'Um convite com a lanterna de um olho. Só você.', run: c9Cha }; });
{ const i = PRINC7.findIndex(p => p.cap === 'Capítulo 9'); const c9 = { cap: 'Capítulo 9', tit: 'O Chá da Rainha', vis: () => fl7('c8Fim'), feita: () => fl7('c9Fim'),
  desc: 'Um convite com o selo da lanterna de um olho. Um chá no Palácio. Só você.', passos: [['Ler o convite', () => (G.flags.c9Pt || 0) >= 1], ['Andar pela casa dela', () => (G.flags.c9Pt || 0) >= 2], ['O chá', () => (G.flags.c9Pt || 0) >= 3], ['De onde vem a luz', () => fl7('c9Coracao')], ['Três notas', () => fl7('c9Fim')]] };
  if (i >= 0) PRINC7[i] = c9; else PRINC7.push(c9);
  PRINC7.push({ cap: 'Capítulo 10', tit: 'A Tampa do Mundo', vis: () => fl7('c9Fim'), feita: () => false, desc: 'Auren dorme. A lua cheia vem. O final. (Em produção.)', passos: [['Acordar a Lume', () => false]] }); }
Object.assign(REACAO19, {
  camareira9: { amp: ['A Camareira-Mor', 'Um relógio de areia de pé. — Tem um igual no quarto onde ninguém entra. Parado. Eu tiro o pó dele toda semana.'], sino: ['A Camareira-Mor', 'Sino nesta casa só toca quando ela manda. — Esse aí não pediu licença.'] },
  chanceler9: { amp: ['O Chanceler', 'A Ampulheta! Isso é proibido pelo Juramento! Eu ESCREVI o Juramento! — Bom. Eu copiei.'], sino: ['O Chanceler', 'O Sino do Chamado no Palácio da Lanterna. Ela vai ficar... ela vai...  Eu nunca vi ela ficar nada.'] },
  coracao9: { amp: ['* O Coração', 'para de bater por um segundo quando a Ampulheta abre. Os rostos no âmbar viram para ela. Todos.'], sino: ['* O Coração', 'responde ao Sino com um gemido grave, de casco de navio. Lá em cima, as lanternas da cidade piscam juntas.'] }
});
