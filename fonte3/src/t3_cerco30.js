// ================= T3 v30: NO CERCO, O GUARDADO E O DRAGÃO LUTAM PARA GANHAR TEMPO =================
// Pedido do usuário: "o mordomo Ampulheta está sendo chamado de Horácio, esse não é o nome que dei" (corrigido: todas as falas
// usam G.flags.nomeAmp3) e "ele foi mandado só como mensageiro? É um Guardado e um Dragão, eles podem fazer mais: ganhar
// tempo lutando, algo mais relevante".
// - 1ª NOITE, "A GUARDA AVANÇADA": batedores e um mastim chegam de noite para contar as portas do vale. O mordomo e o dragão
//   lutam SOZINHOS (luta jogável). Vencer: a vanguarda nunca volta, o exército espera = +8 HORAS no relógio do Atalho
//   (G.flags.c7Horas) e o cerco começa sem o batedor.
// - 2ª NOITE, "O VAU": sapadores da Coroa montam uma ponte de barcos no vau do rio. O dragão queima a ponte e o mordomo
//   "estica" a noite deles (luta jogável; o Zacarias corta as cordas por baixo). Vencer: +10 HORAS, e o ataque ao portão vem SEM os reforços e
//   dura 1 rodada a menos.
// - Perder não trava a história: eles recuam feridos e o exército chega no horário de antes.
// - Mais horas = o 31 chega mais cedo (folga7: cedo/justo/tarde muda o tamanho do ataque e o estado do vale).
const nmAmp30 = () => G.flags.nomeAmp3 || 'Horácio';
async function guardaAvancada30() {
  const F = G.flags, fil = filhote3(); if (F.c30Guarda) return;
  cena3(t => bgCerco7(t, 'calmo'), so7([atHor7(120, 180), atGaia7(170, 188)])); await fadeIn(12);
  await say('* Mais tarde, na mesma noite. O rio está quieto demais. Do outro lado, sem lanterna, quatro sombras atravessam a água pelo raso.');
  await say('Batedores. — Vieram contar as nossas portas, as nossas camas e os nossos velhos. Amanhã o exército inteiro sabe onde bater.', 'amp');
  await say('* O dragão abaixa a cabeça até a altura do mordomo. Os dois olham para a água. Nenhum dos dois acorda o vale.');
  await say('O senhor da casa pediu que eu segurasse o relógio. — Segurar o relógio, às vezes, é não deixar ninguém contar as horas dos outros. Vamos, ' + nomeGaia7() + '. Sem barulho.', 'amp');
  await say('[O MORDOMO E O DRAGÃO, SOZINHOS. Se a vanguarda não voltar, o exército vai ter que esperar. — Cada hora que eles ganham aqui é uma hora a mais para a gente chegar.]', 'sis');
  await fadeOut(10);
  const r = await lutaVila3({ inimigos: ['batedor17', 'batedor17', 'mastim7', 'cacador7'], seed: 7201, bioma: 'clareira', cerco7: true, hora: 1 * 60, obrigatoria: false, tensao: 20,
    party: fil ? [fil] : [], bgPerda: t => bgCerco7(t, 'calmo'), c7: { horacio: true } });
  cena3(t => bgCerco7(t, 'calmo'), so7([atHor7(120, 180), atGaia7(170, 188)])); await fadeIn(10);
  if (r === 'win') {
    F.c30Guarda = 'win'; gastaHoras7(-8);
    await say('* Nenhum batedor volta para o outro lado do rio. O mordomo limpa as luvas num lenço e dobra o lenço em quatro.');
    await say('Eles vão esperar a vanguarda até amanhã à tarde. Ninguém ataca um lugar que não contou. — É uma questão de educação militar.', 'amp');
    await say('[+8 HORAS no relógio do Atalho. A vanguarda sumiu e o exército vai esperar. — Ele lutou sem nos chamar. Ele não precisava de nós. Isso me deu medo e orgulho, nessa ordem.]', 'sis');
  } else {
    F.c30Guarda = 'lose';
    await say('* Um batedor escapa pelo raso, mancando, com o mapa debaixo do braço. O dragão sangra de leve numa asa. O mordomo tem a gravata torta pela primeira vez em trezentos anos.');
    await say('Um escapou. — Amanhã eles sabem onde é a padaria. Eu sinto muito, mestre.', 'amp');
    await say('[Sem horas a mais. Mas eles tentaram sozinhos, no escuro, sem ninguém pedir. — Eu vou contar isso para o baú.]', 'sis');
  }
  await fadeOut(10);
}
async function vau30() {
  const F = G.flags, fil = filhote3(); if (F.c30Vau) return;
  cena3(t => bgCerco7(t, 'antes'), so7([atHor7(100, 180), atGaia7(150, 188), atM7('zacarias', 196, 178)])); await fadeIn(12);
  await say('* Meia-noite. No vau do rio, barulho de martelo abafado em pano. Sapadores da Coroa amarram barcos lado a lado com corda: uma ponte. De manhã, o exército atravessa sem molhar a bota.');
  await say('Uma ponte de barcos leva meia noite para montar. — Eu posso fazer ela levar a noite INTEIRA. E o seu dragão pode fazer ela não existir de manhã.', 'amp');
  await say('Eu vou junto. Se eu ficar aqui olhando, eu fico louco. — E eu sei desamarrar barco. Eu sou carpinteiro, eu sei onde a corda cansa.', 'zacarias');
  await say('[O VAU: o mordomo e o dragão seguram os sapadores enquanto o Zacarias, por baixo da ponte, corta as cordas. Se a ponte cair, o ataque ao portão vem sem os reforços e mais curto.]', 'sis');
  await fadeOut(10);
  const r = await lutaVila3({ inimigos: ['lanceiro7', 'besteiro7', 'cacador7'], seed: 7202, bioma: 'clareira', cerco7: true, hora: 0, obrigatoria: false, tensao: 20,
    party: fil ? [fil] : [], bgPerda: t => bgCerco7(t, 'antes'), c7: { horacio: true } });
  cena3(t => bgCerco7(t, 'antes'), so7([atHor7(100, 180), atGaia7(150, 188), atM7('zacarias', 196, 178)])); await fadeIn(10);
  if (r === 'win') {
    F.c30Vau = 'win'; gastaHoras7(-10);
    await say('* O dragão respira uma vez sobre o vau, devagar. A ponte de barcos pega fogo de ponta a ponta. O Zacarias corta a última corda e a ponte vai embora rio abaixo, acesa, como um cortejo.');
    await say('* E o mordomo tira o relógio do bolso e gira a coroa para trás, só um pouco. Do outro lado do rio, os sapadores que fugiram acordam achando que ainda é meia-noite. Eles vão levar a noite inteira para entender.');
    await say('Uma hora roubada, devolvida com atraso. — Na Guerra eu fazia isso com cidades. Hoje eu fiz com uma ponte. Eu prefiro a ponte.', 'amp');
    await say('[+10 HORAS, e o ataque ao portão vem SEM os reforços e mais curto. — O vale está segurando o exército da Coroa com um dragão, um carpinteiro e um mordomo. E está ganhando.]', 'sis');
  } else {
    F.c30Vau = 'lose';
    await say('* A ponte fica de pé, meio queimada. O Zacarias volta molhado até o pescoço, com um corte na testa. O dragão volta mancando.');
    await say('Eles atravessam de manhã. — Mas atravessam com medo. Já é alguma coisa.', 'zacarias');
  }
  await fadeOut(10);
}
{ const _e1 = enquanto1_7; enquanto1_7 = async function () { await _e1.apply(this, arguments); try { await guardaAvancada30(); } catch (e) { } salvar3(); }; }
{ const _e2 = enquanto2_7; enquanto2_7 = async function () { await _e2.apply(this, arguments); try { await vau30(); } catch (e) { } salvar3(); }; }
// o ataque ao portão muda com o que eles fizeram
{ const _lv30 = lutaVila3; lutaVila3 = function (cfg) {
  if (cfg && cfg.seed === 7101 && cfg.cerco7) { const F = G.flags; cfg = Object.assign({}, cfg, { inimigos: cfg.inimigos.slice() }); cfg.c7 = Object.assign({}, cfg.c7);
    if (F.c30Guarda === 'win') { const i = cfg.inimigos.indexOf('batedor17'); if (i >= 0) cfg.inimigos.splice(i, 1); }
    if (F.c30Vau === 'win') { cfg.c7.reforco = null; if (cfg.sobreviver) cfg.sobreviver = Math.max(3, cfg.sobreviver - 1); } }
  return _lv30.call(this, cfg); }; }
