// ================= TEMPORADA 3 — CAPÍTULO 1 (prólogo): O PRIMEIRO PREGO =================
// Bíblia consultada: PRIORIDADE MÁXIMA DA T3 (1 o porquê da evolução: o OTÁVIO estranha logo no começo; 3 a companheira
// Ciel, agora a voz de âmbar fundida ao Catálogo; 4 o elenco masculino: Tiago fixo, Otávio entra; 5 a grade + o domador;
// 6 o vilarejo: começa com o primeiro barracão fora do Vão), TOM DO ROMANCE (casal adulto, implícito, nunca explícito;
// "ronca pela fechadura"), LUME x MOÇA (quem é mais especial; só agora, na T3), a FAMA DO BAÚ (power level de lore: o
// mundo inteiro já ouviu falar dele), o TOM DE FINAL (temporada da despedida: tudo bonito tem cara de último).
// SEGREDOS (nunca revelar aqui): a vilã, a Oitava Cadeira de quem a quer, o porquê fundo da evolução.

// aliases de efeitos que a T3 usa e o sintetizador da T2 chama por outro nome
{ const _s = sfx; const AL = { swing: 'miss', ko: 'die', chomp: 'bite', door: 'gate', parry: 'guard', block: 'guard' }; sfx = function (n, p) { return _s(AL[n] || n, p); }; }

const temBeijo3 = () => !!(G.her2 && G.her2.escolhas && G.her2.escolhas.beijo);
async function viraDia3(ator) {
  await say('* Você acende a Runa do Rosto. Um ano atrás ela derretia em meia hora; agora segura o dia inteiro. O baú vira gente com um estalo de luz âmbar.');
  await virarGente3(true, ator);
  await say('Bom dia pra você também, Rita.', 'me');
}
function atorBau(x, y) { return { x, y, img: t => { const ch = IMG.chest[G.species] || IMG.chest.arca; return (Math.floor(t / 50) % 5 === 4) ? ch.closed : (ch.three || ch.front); } }; }
function atorSp(k, x, y, vel = 18) { return { x, y, img: t => { const L = IMG.sp[k]; return L && L.length ? L[Math.floor(t / vel) % L.length] : null; } }; }

async function capitulo1_3(retomar) {
  G.cap3 = 1; G.flags = G.flags || {};
  if (!G.flags.c1Montagem3) { await montagemFama3(); G.flags.c1Montagem3 = true; salvar3(); }
  if (!G.flags.c1Manha3) { await manha3(); G.flags.c1Manha3 = true; salvar3(); }
  if (!G.flags.c1Luta3) { await ataqueCacadores3(); G.flags.c1Luta3 = true; salvar3(); }
  if (!G.flags.c1Otavio3) { await chegaOtavio3(); G.flags.c1Otavio3 = true; }
  G.flags.c1Fim3 = true; salvar3();
  return fimDemo3();
}

// ---------- 1. o mundo já sabe o nome dele (power level de lore) ----------
async function montagemFama3() {
  await fadeOut(1); V.scene = 'card3';
  const p = cartao3(['TEMPORADA 3', 'O Baú do Vão'], { n: 220 }); await fadeIn(30); await p;
  await cartao3(['Um ano antes, um baú', 'de masmorra acendeu o Farol', 'de uma cidade inteira.', '', 'Hoje, cada um conta', 'isso de um jeito.'], { n: 260 });
  const bgCrianca = t => { bgClareira(t, 'tarde'); const ch = IMG.chest[G.species] || IMG.chest.arca; const k = IMG.sp.nina || IMG.sp.pip; bx.globalAlpha = 0.9; const O = OXW(); bx.drawImage(ch.closed, O + 60, 140); bx.globalAlpha = 1; if (k && k.length) { bx.drawImage(k[Math.floor(t / 16) % k.length], O + 100, 144 + Math.round(Math.sin(t / 6) * 2)); bx.drawImage(k[Math.floor(t / 20) % k.length], O + 140, 146); } vinheta3(0.5); };
  await cartao3(['Em Auren, as crianças', 'brincam de "baú".', 'Quem for pego é engolido.', 'E vira amigo.'], { n: 300, bg: bgCrianca });
  await cartao3(['Nas tavernas, um bardo canta', 'o Baú que Acendeu o Farol.', 'Na versão dele, o baú tem', 'três metros e cospe fogo.'], { n: 300, bg: bgTaverna });
  await cartao3(['No Salão das Oito Cadeiras,', 'sete potências decidem o mundo.', 'A oitava está vazia.', 'Alguém repete um nome ali.'], { n: 320, bg: bgCadeiras });
  await cartao3(['Num porão sem janela,', 'um cartaz novo:', 'DOBRADOR DE ESPAÇO. VIVO.', 'Recompensa: o que pedir.'], { n: 300, bg: bgSalaEscura });
  await cartao3(['E num vale sem nome,', 'do lado de fora do Vão,', 'alguém bate o primeiro prego.'], { n: 260, bg: t => { bgClareira(t, 'manha'); if (t % 40 === 0) poeira3(OXW() + 100, 150, 5, '#c8a878'); } });
}

// ---------- 2. a manhã no vale (casal adulto implícito; a briga das duas; o correio) ----------
async function manha3() {
  G.hora3 = 7 * 60 + 40;
  G.humano3 = false; const atores = [atorEu(110, 172)];
  if (temBeijo3()) atores.push(atorLume3(132, 178, 'dorme'));
  cena3(t => bgClareira(t, 'manha'), atores);
  await fadeIn(30);
  await say('* Manhã no vale. O primeiro barracão ainda cheira a serragem e a café passado no pano.');
  if (temBeijo3()) {
    await say('* A Lume dorme abraçada na tampa. A camisa que ela está usando é grande demais para ela. É a camisa da sua forma humana.');
    atores.push(atorSp('rita', 64, 168));
    await say('Bom dia, casal. Da próxima vez, fechem o rasgo. A parede do barracão é de tábua.', 'rita');
    atores[1] = Object.assign(atores[1], atorLume3(132, 174)); atores[1].x = 140;
    await say('...Eu não tava dormindo. Eu tava conferindo a fechadura.', 'lume');
    await say('A noite inteira? Fazendo AQUELE barulho, a noite inteira?', 'rita');
    await say('...CALADA. — E você, baú. Você ronca pela fechadura, sabia? Eu nunca conheci ninguém que ronca pela fechadura.', 'lume');
    await say('Eu nem tenho nariz.', 'me');
    await say('EXATAMENTE. Como é que você consegue?!', 'lume');
    await say('* Ela dá um beijo rápido na tampa, como quem carimba carta, e sai pisando duro. Está sorrindo. A Rita revira os olhos tão alto que dá para ouvir.');
    await viraDia3(atores[0]);
    // a briga das duas (bíblia: humor recorrente da T3; modelo do usuário)
    await say('[Bom dia. Você dormiu seis horas e doze minutos. Ela passou as duas primeiras olhando você dormir.]', 'sis');
    await say('ISSO É MENTIRA. — Como é que ela sabe disso? Ela não DORME?', 'lume');
    await say('[Eu não durmo. Eu moro aqui. Eu já estava aqui quando você chegou.]', 'sis');
    await say('Eu sou a NAMORADA dele!', 'lume');
    await say('[Eu sou parte da ALMA dele.]', 'sis');
    await say('Humf! Você é só uma habilidade.', 'lume');
    await say('[Uma habilidade LENDÁRIA. E você? É só uma namoradinha.]', 'sis');
    await say('O QUÊ?!', 'lume');
    const c = await choose('* As duas olham para você. Bem, uma olha. A outra está dentro de você, o que é pior.', ['Vocês duas são especiais.', 'Eu vou... ver o café.'], 'n');
    if (c === 0) { await say('QUAL MAIS?', 'lume'); await say('[QUAL MAIS?]', 'sis'); await say('* Piorou. A Rita senta num tronco. Se pipoca existisse neste mundo, ela estaria comendo.'); }
    else { await say('Covarde.', 'lume'); await say('[Covarde. — Concordo com ela. Registre: a primeira vez.]', 'sis'); }
  } else {
    atores.push(atorLume3(150, 168), atorSp('rita', 64, 168));
    await say('* A Lume já está acordada, sentada na pedra, olhando o vale. Tem alguma coisa que vocês dois ainda não disseram. Faz um ano que não dizem.');
    await say('Bom dia. — Você ronca pela fechadura, sabia?', 'lume');
    await say('Eu nem tenho nariz.', 'me');
    await say('Pois é. Fiquei acordada tentando entender.', 'lume');
    await say('[Duas horas. Eu contei.]', 'sis');
    await say('Ninguém te perguntou, voz.', 'lume');
    await viraDia3(atores[0]);
  }
  // o vilarejo e a fama
  await say('* Lá embaixo, os ex-Pavios que não tinham para onde voltar levantam paredes. Um menino corre até você com um caixote velho na cabeça.');
  await say('Tio Baú! Tio Baú! Eu sou você! RAAAH! Me engole!', 'n');
  await say('* Ele foge gritando antes da resposta. Do outro lado do vale, três carroças de gente que você nunca viu esperam para "ver o baú". Uma trouxe flores. Outra trouxe um padre.');
  await say('Eu era um baú de masmorra. Agora eu tenho fila.', 'me');
  if (!G.flags.presentesFila3) { G.flags.presentesFila3 = true;
    await say('* E a fila trouxe presentes. O menino do caixote pregou RODINHAS DE CARRINHO num pedaço de tábua "pro Tio Baú correr mais". Uma benzedeira amarrou uma FITA. O bardo deixou a LUNETA dele "pra moça da luz mirar". Uma mensageira da Coroa, de folga, largou as GREVAS na cerca. E alguém costurou uma BANDEIROLA: EU VI O BAÚ.');
    for (const k of ['rodinhas', 'fitaBenzedeira', 'lunetaBardo', 'grevasCorredora', 'bandeirola']) darEquip3(k);
    await say('[Cinco itens novos no inventário. Equipamento muda o jeito de lutar: passos, alcance, imunidades. Eu anotaria.]', 'sis');
  }
  atores.push(atorSp('tiago', 190, 170));
  await say('Bem-vindo ao meu antigo emprego. — Correio! Dois envelopes. Um é convite. O outro é um cartaz com a sua cara. Bom... com a sua tampa.', 'tiago');
  await say('* O primeiro tem o selo da Coroa, papel grosso, cheiro de cera cara: "A Coroa convida o Portador do Vão a se apresentar na capital, para tratar de assuntos de interesse do reino."');
  await say('"Convida." Com a Coroa, convite é intimação de roupa limpa. Eu sei. Eu fui o número trinta deles.', 'tiago');
  await say('* O segundo é um cartaz arrancado de uma parede de Auren. Um desenho torto de um baú com dentes. Embaixo: DOBRADOR DE ESPAÇO. VIVO. RECOMPENSA: O QUE PEDIR.');
  await say('Vivo. Sempre tem um "vivo". Quem escreve "vivo" quer abrir.', 'rita');
  await say('[Magia espacial é rara a ponto de ter preço. E quem quer um dobrador vivo quer o que está dentro dele. Ou seja: eu.]', 'sis');
  await say('* Ninguém ri. Pela primeira vez em muito tempo, o vale fica em silêncio de verdade.');
  await say('Tudo que é bom aqui tem cara de último. Já repararam?', 'rita');
  await say('Não fala assim.', 'lume');
  await say('Eu falo porque eu quero que dure. — Pronto. Falei. Agora alguém me passa o café.', 'rita');
}

// ---------- 3. os caçadores (tutorial da grade) ----------
async function ataqueCacadores3() {
  G.humano3 = true; const eu = atorEu(110, 172); cena3(t => bgClareira(t, 'manha'), [eu, atorLume3(150, 168), atorSp('rita', 70, 170)]);
  shake(6); sfx('rumble');
  await say('* Um latido. Depois outro. Não são cachorros da vila: esses farejam o ar como quem fareja dinheiro.');
  CENA3.atores.push({ x: 206, y: 176, img: t => caoFaroArt(Math.floor(t / 10), '') }, { x: 222, y: 168, img: t => cacadorArt(Math.floor(t / 20), '') });
  await say('Bom dia, vizinhança. Desculpa o barulho. Viemos buscar uma caixa.', 'cacador');
  await say('Encomenda errada. Aqui só tem baú.', 'me');
  await say('Engraçadinho. O cartaz disse que você era engraçadinho. — Soltem os cães. Besteiro, pro alto do barranco. Vivo, ouviram? A gente não ganha nada por tampa quebrada.', 'cacador');
  // TESTE D20 no diálogo (v0.6): o que você diz muda a luta
  const cfgLuta = { inimigos: ['cao', 'cacador', 'besteiro', 'cao', 'cao', 'cacador', 'cao'], tut: {}, seed: 31 };
  if (!G.flags.d20Primeiro3) { G.flags.d20Primeiro3 = true; await say('[Antes de responder: neste mundo, coisa difícil se decide no DADO. Um d20, mais o seu bônus, contra a CD. Você gira. Se falhar, uma INSPIRAÇÃO deixa rolar de novo. Você tem ' + (G.inspira3 || 1) + '.]', 'sis'); }
  const dl = await escolhaD20('* Os cães rosnam. O caçador sorri. O que você faz?', [
    { curto: 'Ameaçar com a fama', txt: '"A balada não exagera. Quem quer ser engolido primeiro?"', teste: { pericia: 'intimidacao', cd: 16 } },
    { curto: 'Mentir: "já fui vendido"', txt: '"O baú que vocês querem já foi vendido. Pra Coroa."', teste: { pericia: 'enganacao', cd: 17 } },
    { curto: 'Contar quantos são', txt: '(Ficar quieto e contar quantos são, onde estão e quem manca.)', teste: { pericia: 'percepcao', cd: 13 } },
    { curto: 'Só abrir a tampa', txt: '(Só abrir a tampa. Sem teste.)' }], 'n');
  if (dl.r) {
    if (dl.i === 0 && dl.r.ok) { await say('* Você abre a tampa devagar. Bem devagar. Os dentes fazem aquele som de gaveta velha. Dois dos cães recuam, ganem e somem no mato.' + (dl.r.crit ? ' O besteiro olha para os cães, olha para você, e vai atrás deles.' : '')); cfgLuta.inimigos.splice(cfgLuta.inimigos.indexOf('cao'), 1); cfgLuta.inimigos.splice(cfgLuta.inimigos.indexOf('cao'), 1); if (dl.r.crit) cfgLuta.inimigos.splice(cfgLuta.inimigos.indexOf('besteiro'), 1); await say('Volta aqui, seus... — Tá. Tá bom. A gente dá conta.', 'cacador'); }
    else if (dl.i === 0) { await say('* Você abre a tampa. Um dos cães LATE para dentro dela. Os outros riem do jeito que cachorro ri. A fama, pelo jeito, não chegou nos cachorros.'); cfgLuta.tensao = -10; }
    else if (dl.i === 1 && dl.r.ok) { await say('Pra... Coroa? Ninguém falou de Coroa. — Isso muda o preço. Isso muda TUDO. — Ah, que se dane, pega ele!', 'cacador'); await say('* Ele hesitou. Meio segundo. Meio segundo é muito tempo numa briga.'); cfgLuta.tensao = 30; }
    else if (dl.i === 1) { await say('Hah! A Coroa mandou o CONVITE, dobrador. A gente viu o carteiro. — Cães!', 'cacador'); }
    else if (dl.i === 2 && dl.r.ok) { await say('* Dois caçadores. Um besteiro no barranco, à esquerda do pinheiro. Quatro cães, um deles manca da pata de trás. Você conta tudo. E a voz anota tudo.'); await say('[Lidos. Todos. Fraquezas à mostra desde o primeiro golpe.]', 'sis'); cfgLuta.lidos = true; cfgLuta.tensao = 15; }
    else if (dl.i === 2) await say('* Você conta três cães. Depois cinco. Depois desiste. Cachorro não fica parado.');
  }
  await say('Eu levo os meninos pro barracão! Vocês seguram a clareira!', 'tiago');
  await say('* Você deixa a forma humana cair como quem tira um casaco. Para brigar, a tampa ainda é a melhor arma.');
  await virarGente3(false, eu);
  await say('[Eu leio a grade por você. Faça o que você sabe fazer melhor: engolir problema.]', 'sis');
  if (await choose('* Antes de os cães chegarem: ajustar o equipamento?', ['Sim, rapidinho', 'Não, vamos'], 'n') === 0) await telaEquip3();
  playMusic && TRACKS.luta2 && playMusic('luta2');
  for (;;) {
    await fadeOut(12);
    const p = arena3(Object.assign({}, cfgLuta, { inimigos: cfgLuta.inimigos.slice() }));
    await fadeIn(12);
    const r = await p; await fadeOut(16); AR = null;
    if (r === 'win') break;
    cena3(t => bgClareira(t, 'manha'), [atorEu(110, 172)]); await fadeIn(16);
    await say('[Recalculando. Dica: lute de cima do morrinho, e não deixe os cães cercarem a Lume. Os que entrarem no riacho levam Faísca. Enfraqueça um e ENGULA.]', 'sis');
    for (const m of G.grupo3) m.hp = m.mhp;
  }
  const capt = G.criaturas.filter(c => c.id === 'cao').length;
  cena3(t => bgClareira(t, 'manha'), [atorEu(110, 172), atorLume3(150, 168), atorSp('rita', 70, 170)]);
  await fadeIn(20);
  if (capt) {
    await say('* De dentro de você, alguma coisa rosna. Depois arranha. Depois, muito devagar, abana o rabo contra a sua parede de madeira.');
    await say('Você comeu o cachorro.', 'lume');
    await say('Eu GUARDEI o cachorro.', 'me');
    await say('[Ele está confortável. Mordeu um pote de geleia. Eu deixei.]', 'sis');
  } else await say('* Os cães fogem ganindo pelo mato. O caçador grande tropeça na própria corrente e some atrás deles.');
  await carrocaCacadores3();
}
// ---------- EXPLORAÇÃO COM DADO (v0.6): quebrar, abrir, passar ----------
async function carrocaCacadores3() {
  if (G.flags.c1Carroca3) return; G.flags.c1Carroca3 = true;
  await say('* Na beira da clareira ficou a carroça dos caçadores. Em cima, uma GAIOLA DE CORRENTE com um cadeado do tamanho de um punho. Dentro: sacos, uma caixa comprida e um maço de papel.');
  const feito = {}; let aberto = false;
  while (!aberto) {
    const ops = [];
    if (!feito.arrebentar) ops.push({ k: 'arrebentar', curto: 'Arrebentar a corrente', txt: 'Arrebentar a corrente na força bruta.', teste: { pericia: 'atletismo', cd: 15, so: ['bau', 'rita'] } });
    if (!feito.dobrar) ops.push({ k: 'dobrar', curto: 'Dobrar o cadeado', txt: 'Dobrar um pedacinho do Vão dentro do cadeado.', teste: { pericia: 'arcanismo', cd: 13, so: ['bau'] } });
    if (!feito.morder) ops.push({ k: 'morder', curto: 'Morder o cadeado', txt: 'Morder o cadeado. É um baú: tem VANTAGEM.', teste: { pericia: 'atletismo', cd: 16, so: ['bau'], vant: true } });
    ops.push({ k: 'deixar', curto: 'Deixar pro Tiago', txt: 'Deixar para o Tiago abrir com um pé de cabra, mais tarde. (Alguém da fila pode levar alguma coisa antes.)' });
    const r = await escolhaD20('* Como abrir a gaiola?', ops, 'n'); const op = ops[r.i];
    if (op.k === 'deixar') { await say('* O Tiago abre depois, xingando o pé de cabra. Já não tem tanta coisa dentro: alguém da fila levou a caixa comprida "de lembrança".'); itens3().frasco++; break; }
    feito[op.k] = true;
    if (r.r.ok) { aberto = true;
      if (op.k === 'arrebentar') await say('* A corrente estala, depois cede, depois voa longe e acerta um balde. O balde nunca mais foi o mesmo.');
      if (op.k === 'dobrar') await say('* Você dobra um pedacinho do Vão DENTRO do cadeado. Ele não quebra: ele simplesmente deixa de estar trancado. O Otávio, se estivesse aqui, ia precisar sentar.');
      if (op.k === 'morder') await say('* CLAC. O cadeado agora é dois cadeados. Nenhum deles funciona. Você sente gosto de ferro e de vitória.');
    } else {
      if (op.k === 'arrebentar') await say(r.r.falhaC ? '* Você puxa, a carroça vem junto e a roda cai no seu pé. Se você tivesse pé.' : '* A corrente range e ri de você.');
      if (op.k === 'dobrar') await say(r.r.falhaC ? '* O Vão abre torto e o cadeado aparece do lado de DENTRO da gaiola. Ainda trancado.' : '* O espaço dentro do cadeado é pequeno demais. Ele escorrega de você.');
      if (op.k === 'morder') await say('* Um dente estala. Não é o do cadeado.');
    }
  }
  if (aberto) {
    await say('* Dentro: uma MANDÍBULA de ferro de caçador (feita para prender bicho como você), dois frascos de âmbar e um maço de cartazes. Todos com o mesmo desenho torto do baú. Todos com o mesmo selo de cera cara no verso.');
    darEquip3('mandibulaCacador'); itens3().frasco += 2;
    await say('[Mandíbula de Caçador: com ela, ENGOLIR funciona até 55%. Ironia registrada.]', 'sis');
    await say('Cera cara. De novo. — Isso aqui não foi impresso em porão, baú. Foi impresso em gráfica.', 'rita');
  }
}


// ---------- 4. o Otávio (o começo do porquê: "isso não devia ser possível") ----------
async function chegaOtavio3() {
  const ota = { x: 196, y: 174, img: t => otavioArt(Math.floor(t / 24)) };
  CENA3.atores.push(ota);
  sfx('rune'); await say('* Palmas. Lentas, uma de cada vez. Um rapaz de manto azul da Coroa desce a trilha sem pressa, como quem chega atrasado de propósito.');
  await say('Fascinante. Um mímico. EVOLUÍDO. Fora da masmorra.', 'otavio');
  await say('...Isso não devia ser possível. Monstro de masmorra não evolui fora da masmorra. Está em todos os tratados. Eu escrevi dois.', 'otavio');
  await say('* Ele traça um círculo de leitura no ar, com uma precisão de quem treinou a vida inteira. As linhas brilham. Uma delas fica um pouquinho para o lado.');
  await say('[Glifo torto.]', 'sis');
  await say('Ela disse que o seu glifo tá torto.', 'me');
  await say('Ela QUEM? — Não tem ninguém aqui. Eu não ouvi nada.', 'otavio');
  await say('* Ele olha para a Lume, para a Rita, para você. Ninguém mais ouviu. Só você.', 'n');
  await say('...Por que só você ouve? Os heróis ouvem o sistema por um tempo, depois para. Você não parou. Você... conversa com ele?', 'otavio');
  await say('[Diga que eu sou uma habilidade lendária.]', 'sis');
  await say('Ela mandou dizer que é uma habilidade lendária.', 'me');
  await say('Ela. ELA. — Otávio. Aprendiz da Cátedra Rúnica da Coroa. Mandaram eu entregar o convite pessoalmente. Pelo jeito, o carteiro chegou antes.', 'otavio');
  await say('E pelo jeito os caçadores também. Eles estavam com o seu cartaz, Otávio. Com cheiro de cera cara.', 'rita');
  await say('* O rapaz fica vermelho até as orelhas. Ele não sabia. Dá para ver que ele não sabia, e que vai passar a noite pensando nisso.');
  await say('* Você acende a Runa do Rosto na frente dele. O Otávio dá um passo para trás, tropeça no próprio manto e senta na grama.');
  await virarGente3(true, CENA3.atores[0]);
  await say('E... e ainda vira GENTE. Por quanto tempo?', 'otavio');
  await say('O dia todo, agora. Antes eu derretia em meia hora.', 'me');
  await say('[Ele melhorou. Eu ajudei.]', 'sis');
  const dt = await escolhaD20('* O Otávio ainda olha para o próprio glifo, sem graça.', [
    { curto: 'Ler o rosto dele', txt: '(Perceber se ele sabia do cartaz.)', teste: { pericia: 'intuicao', cd: 12 } },
    { curto: 'Corrigir o glifo dele', txt: 'Corrigir os três graus do glifo dele, na frente de todo mundo.', teste: { pericia: 'arcanismo', cd: 15, so: ['bau'] } },
    { curto: 'Deixar quieto', txt: '(Deixar quieto.)' }], 'n');
  if (dt.r && dt.i === 0) { if (dt.r.ok) { await say('* Ele não sabia. As mãos dele tremem de raiva, não de medo. Alguém usou o selo da Coroa para pagar caçador, e ele vai descobrir quem.'); await say('...Obrigado por não perguntar em voz alta.', 'otavio'); G.flags.otavioConfia3 = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); } else await say('* Você não consegue ler o rapaz. Ele é educado demais para isso.'); }
  if (dt.r && dt.i === 1) { if (dt.r.ok) { await say('* Você estica uma linha de luz âmbar e endireita o glifo dele. Três graus. O círculo inteiro acende do jeito certo pela primeira vez.'); await say('...Você. Faz. Isso. Sem. Giz?! — Eu preciso de um caderno. Eu preciso de DOIS cadernos.', 'otavio'); G.flags.otavioFa3 = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); } else { await say('* Você estica a linha âmbar e o glifo dele dá um estalo e apaga. A Rita assobia baixinho.'); await say('Ah. Agora ele está torto e APAGADO. Obrigado.', 'otavio'); } }
  await say('Eu vou com vocês até a capital. Para... estudar. Só estudar. — E o meu glifo NÃO está torto.', 'otavio');
  await say('[Está. Três graus.]', 'sis');
  await say('Ela disse três graus.', 'me');
  await say('* Atrás de vocês, o menino de caixote na cabeça grita "RAAAH" para um pato. Alguém bate o segundo prego. O vale ainda não tem nome.');
}

// ---------- fim do protótipo ----------
async function fimDemo3() {
  await fadeOut(20); V.scene = 'card3';
  const p = cartao3(['FIM DO PRÓLOGO', 'O Baú do Vão — Capítulo 1'], { n: 240 }); await fadeIn(20); await p;
  await cartao3(['Protótipo da Temporada 3', '(v0.1)', '', 'A luta em grade, o Engolir', 'e o Soltar estão aqui para', 'você testar o ritmo.', '', 'Rápido? Lento? Difícil?'], { n: 600 });
  V.scene = 'title'; return titleFlow3();
}
