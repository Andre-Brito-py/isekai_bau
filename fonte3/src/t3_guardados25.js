// ================= T3 v25: TRÊS AJUSTES DO USUÁRIO =================
// 1) "durante a batalha, o baú Tesouro do Dragão está andando de costas (veja se a Caixa de Pandora também está)": as folhas de
//    LADO da Arca do Dragão e da Pandora olham para a ESQUERDA (a fechadura fica à esquerda), ao contrário das do Escriba. Marca
//    esses quadros como _esq = true; o espelhamento da arena e da vila passa a acertar.
// 2) "peguei o Sino, porém, ele não aparece na vila, assim como a Ampulheta; os dois não precisam estar sempre na vila, já que eles
//    também ficam no baú": agenda própria dos Guardados (lugares fixos e fáceis de achar, por hora do dia) e DIAS NO BAÚ (cada um
//    some em alguns dias e de noite; quando volta, sai da tampa, do seu lado). A lista de gente da vila se refaz quando um Guardado
//    novo entra (antes o Sino só aparecia depois de recarregar o jogo).
// 3) "seria legal Otávio reagir aos guardados, ele é um estudioso de magia": cenas do Otávio com a Ampulheta e com o Sino (uma vez
//    cada), e depois falas sobre os mitos das Sete Guerras, em rodízio com as falas de sempre.

// ---------- 1) o lado certo do Dragão e da Pandora ----------
function ladoForma25() { if (typeof IA3 === 'undefined' || !IA3) return; for (const pre of ['d_', 'p_']) for (const s of ['lado', 'lado_andar', 'lado_abre']) { const L = IA3[pre + s]; if (L) for (const c of L) if (c) c._esq = true; } }
{ const _c25 = carregarIA3; carregarIA3 = function () { return _c25.apply(this, arguments).then(r => { ladoForma25(); return r; }); }; }
{ const _s25 = syncForma6; syncForma6 = function () { ladoForma25(); return _s25.apply(this, arguments); }; }
{ const _rf25 = respira6f; respira6f = function (c, t) { const g = _rf25.apply(this, arguments); if (g && c && g !== c) g._esq = c._esq; return g; }; }

// ---------- 2) os Guardados na vila ----------
const GUARD25 = ['amp', 'sino'];
function noBau25(k) {   // de noite, os dois dormem na tampa; de dia, alguns dias também (o dia decide, sempre igual no mesmo dia)
  const h = ((hora3() % 1440) + 1440) % 1440 / 60, dia = Math.floor(hora3() / 1440);
  if (h >= 22 || h < 6) return true;
  return hash(dia, k === 'amp' ? 3 : 7, 25) % 10 < 3;   // ~3 dias em 10 ficam no baú
}
{ const _ag25 = vmAgenda; vmAgenda = function (n) {
  if (n && !n.def && GUARD25.includes(n.k)) { const h = ((hora3() % 1440) + 1440) % 1440 / 60;
    if (noBau25(n.k)) return ['barracao', true];
    if (n.k === 'amp') return h < 10 ? ['barracao'] : h < 14 ? ['cozinha'] : h < 18 ? ['praca'] : ['fogo'];   // arruma a casa, ajuda na cozinha, acerta o relógio da praça, serve na fogueira
    return h < 12 ? ['forja'] : h < 17 ? ['portao'] : ['fogo']; }   // bate ferro com quem forja, vigia o portão, toca a hora da janta
  return _ag25.apply(this, arguments); }; }
{ const _an25 = vmAtualizaNPC; vmAtualizaNPC = function (n) {
  if (n && !n.def && GUARD25.includes(n.k)) {
    if (noBau25(n.k)) { n.sumiu = true; n.cam = []; n.noBau25 = true; return; }
    if (n.noBau25) { n.noBau25 = false; n.sumiu = false; n.lug = null; n.x = VM.px + 10; n.y = VM.py + 2; n.cam = [];   // sai da tampa, do seu lado
      if (VM.part) for (let i = 0; i < 10; i++) VM.part.push({ x: n.x, y: n.y - 10, vx: ri5(-6, 6) / 10, vy: -ri5(2, 8) / 10, life: 40, c: n.k === 'amp' ? '#ffd890' : '#f0b060', s: 1 }); }
  }
  return _an25.apply(this, arguments); }; }
{ const _as25 = vmAssinatura; vmAssinatura = function () { return _as25.apply(this, arguments) + '|' + (G.flags.sinoFim11 ? 'S' : '') + (G.flags.c5Fim3 ? 'A' : ''); }; }
// quem está no baú responde de dentro da tampa (menu de conversa continua funcionando)
{ const _mn25 = vmMontarNPCs; vmMontarNPCs = function () { const r = _mn25.apply(this, arguments);
  if (VM.npcs) for (const n of VM.npcs) if (GUARD25.includes(n.k) && !n.def) { n.noBau25 = noBau25(n.k); n.sumiu = n.noBau25; }
  return r; }; }

// ---------- 3) o Otávio e os Guardados ----------
const atOta25 = (x, y) => ({ x, y, img: t => otavioArt(Math.floor(t / 24)) });
async function otavioAmp25() {
  const nA = G.flags.nomeAmp3 || 'Horácio';
  cena3(t => bgVale3(t), so7([atorEu(96, 178), atOta25(140, 176), typeof atHor7 === 'function' ? atHor7(186, 180) : null])); await fadeIn(14);
  await say('* O Otávio está sentado no chão da tenda, cercado de livros abertos, todos na mesma página. Quando vê o mordomo de vidro atrás do baú, ele fica branco. Depois vermelho. Depois branco de novo.');
  await say('Isso... isso é... — Você sabe o que é isso? Você tem noção do que você ENGOLIU?', 'otavio');
  await say('"Os Sete Guardados." Capítulo um de qualquer tratado sério de magia antiga. Capítulo um, e ninguém passa do capítulo um, porque o resto do livro é NOTA DE RODAPÉ dizendo que não existe prova.', 'otavio');
  await say('A AMPULHETA. A Guerra da Hora Roubada. Trinta e um anos! Tem uma tapeçaria na Cátedra, de trinta metros, com uma cidade inteira envelhecendo numa noite. Os professores dizem que é ALEGORIA.', 'otavio');
  await say('Senhor estudante. — Não é alegoria. Eram trinta e quatro metros de cidade. A tapeçaria encolheu na lavagem.', 'amp');
  await say('* O Otávio senta de novo. Devagar. Como quem senta numa cadeira que não tem certeza se existe.');
  await say('Posso... posso fazer perguntas? Muitas? Eu tenho uma lista. Eu tenho uma lista desde os nove anos.', 'otavio');
  await say('Uma por dia, senhor. Antes do chá. — E nunca sobre o que eu fiz na guerra. Isso é da conta do meu patrão, e de mais ninguém.', 'amp');
  await say('[Um mago da Coroa entrevistando um Guardado no meio de um vale. — Eu vou registrar. Ninguém vai acreditar. Eu mesma não acredito, e eu estava aqui.]', 'sis');
  await say('Primeira pergunta: — Os livros dizem que eram SETE. Que, se alguém juntasse os sete... — A frase para aí em todos os livros. A página está rasgada em todos os livros. O que acontece se alguém juntar os sete?', 'otavio');
  await say('* O mordomo tira o relógio do bolso, olha, guarda de novo.');
  await say('Já é hora do chá, senhor estudante. — Amanhã.', 'amp');
  await say('...Ele não respondeu. Ele não respondeu! Isso é MUITO pior do que uma resposta! — Eu vou escrever isso. Eu vou escrever isso agora.', 'otavio');
  G.flags.ota25Amp = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); await say('[+1 Inspiração. ' + nA + ' sorriu de canto quando o Otávio saiu correndo atrás de tinta. Eu vi.]', 'sis');
  await fadeOut(12);
}
async function otavioSino25() {
  const nS = G.flags.nomeSino11 || 'o Sino', nA = G.flags.nomeAmp3 || 'Horácio';
  cena3(t => bgVale3(t), so7([atorEu(90, 178), atOta25(130, 176), typeof atorSino11 === 'function' ? atorSino11(196, 190, true) : null])); await fadeIn(14);
  await say('* O Otávio vê o Sino batendo no portão do vale com o punho de corrente, por diversão. Ele larga a pilha de livros no chão. Todos.');
  await say('Dois. — Você tem DOIS. Ninguém na história escrita teve dois Guardados ao mesmo tempo. Nem os reis da Guerra do Chamado tinham dois. Eles tinham UM, e brigavam por ele até não sobrar reino.', 'otavio');
  await say('O SINO. A Guerra do Chamado. "Ele tocava, e os exércitos marchavam sem saber por quê." Isso está nos livros que a Chancelaria QUEIMOU. Eu li a cópia de uma cópia de uma cópia, escondida num forro de cadeira.', 'otavio');
  await say('MARCHAVAM BONITO! — Você, de livro. Você marcharia? Você tem cara de quem tropeça marchando.', 'sino');
  await say('Eu tropeço andando parado, senhor Sino. — Uma pergunta, só uma: o som. Como o som QUEBRA proteção? Toda teoria de escudo diz que som não é força. É vibração. Vibração não...', 'otavio');
  await say('* O Sino dá um peteleco de corrente no próprio bronze. Um "DONG" pequeno, educado. Os óculos do Otávio racham dos dois lados ao mesmo tempo.');
  await say('Assim.', 'sino');
  await say('...Isso responde. Isso responde perfeitamente. — Obrigado. Eu vou precisar de óculos novos. E de um capítulo novo.', 'otavio');
  await say('Senhor estudante, uma pergunta por dia. Com ele também. — Ele não sabe contar, então eu conto por ele.', 'amp');
  await say('[' + nA + ' e ' + nS + ' no mesmo vale. O Otávio no meio dos dois com os óculos rachados. — Eu queria ter mão só para desenhar isso.]', 'sis');
  G.flags.ota25Sino = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); await say('[+1 Inspiração.]', 'sis');
  await fadeOut(12);
}
const MITOS25 = [
  () => 'Os Sete Guardados, pelo que dá para juntar dos livros: a Ampulheta, o Sino, o Espelho, o Tinteiro, a Caixa de Música, a Urna e a Gaiola. Cada um foi o MOTIVO de uma guerra. Ninguém mata por ouro desse jeito. Mata pelo que o ouro não compra.',
  () => 'O ESPELHO. A Guerra dos Reis Repetidos: três reinos coroaram o rei errado, porque o Espelho devolvia o rosto e a voz de qualquer um. — Imagina o que a Cátedra faria com isso. Não. Não imagina. Eu já imaginei e fiquei com medo.',
  () => 'O TINTEIRO. A Guerra dos Nomes Riscados. Ele reescrevia tratados e apagava linhagens. — A sua moça ficaria com ciúme dele. "Glifo torto" ela diz para MIM. Para ele, ela diria o quê?',
  () => 'A CAIXA DE MÚSICA. A Guerra do Sono: uma canção pôs uma capital para dormir, e os vizinhos a saquearam dormindo. — Dizem que ela parece uma criança. Os livros sempre falam disso em letra menor, como quem cochicha.',
  () => 'A URNA. A Guerra das Cinzas. Guardava o fogo dos mortos; quem a tinha queimava sem parar e curava os seus com o que sobrava. — É o único dos sete que os livros chamam de "ela" com respeito. Os outros, com medo.',
  () => 'A GAIOLA. A Guerra do Céu Fechado. Segurava os ventos: sem ela nenhum navio saía, com ela nenhum inimigo chegava. — Os livros dizem que ela "tem fome de porta aberta". Eu não sei o que isso quer dizer. Eu acho que não quero saber.',
  () => 'Por que selaram dentro de OBJETOS, e não mataram? — Porque não dava para matar. É a única teoria que todos os livros concordam. Eles não estão vivos do jeito que a gente está. Eles são a coisa que eles guardam.',
  () => G.flags.sinoFim11 ? 'Eu vi o ' + (G.flags.nomeSino11 || 'Sino') + ' e o ' + (G.flags.nomeAmp3 || 'Horácio') + ' discutindo quem acorda primeiro de manhã. Dois mitos de três mil anos discutindo como dois tios. A História não estava preparada para isso. EU não estava.' : 'O ' + (G.flags.nomeAmp3 || 'Horácio') + ' me corrigiu a data de uma batalha. Em dois séculos. Ele estava lá. Eu reescrevi três capítulos e chorei um pouco.',
  () => 'O nome. Os livros dizem que um Guardado sem nome "obedece mal". Você deu nome a ' + (G.flags.sinoFim11 ? 'dois' : 'um') + '. — Você sabe que isso é, tecnicamente, o maior ato de magia de vínculo registrado desde antes da Coroa? Não? Claro que não. Você é um baú.'
];
{ const _cv25 = conversar3; conversar3 = async function (kF) {
  if (kF === 'otavio') { const F = G.flags;
    if (F.c5Fim3 && !F.ota25Amp) { await otavioAmp25(); return; }
    if (F.sinoFim11 && !F.ota25Sino) { await otavioSino25(); return; }
    if (F.c5Fim3) { const n = (F.ota25n = (F.ota25n || 0) + 1); if (n % 2 === 1) { await say(MITOS25[Math.floor(n / 2) % MITOS25.length](), 'otavio'); return; } }
  }
  return _cv25.apply(this, arguments); }; }
// na lista "Falar com", o Otávio também conta (quando escolhido pelo menu)
{ const _l25 = list; let dentro = false; list = function (o) {
  const p = _l25.apply(this, arguments);
  if (!dentro && o && o.title === 'Falar com' && Array.isArray(o.items) && p && p.then) return p.then(async i => { const it = o.items[i]; if (it && it.k === 'otavio' && G.flags.c5Fim3 && (!G.flags.ota25Amp || (G.flags.sinoFim11 && !G.flags.ota25Sino))) { dentro = true; try { if (!G.flags.ota25Amp) await otavioAmp25(); else await otavioSino25(); } finally { dentro = false; } return -1; } return i; });
  return p; }; }
// quem já tem os Guardados não perde as cenas: elas tocam sozinhas na próxima vez que você volta para a vila
{ const _vm25 = sede3; sede3 = async function () {
  const F = G.flags;
  try { if (F.c5Fim3 && !F.ota25Amp && F.c3Init3) { await otavioAmp25(); salvar3(); }
    if (F.sinoFim11 && !F.ota25Sino && F.c3Init3) { await otavioSino25(); salvar3(); } } catch (e) { }
  return _vm25.apply(this, arguments); }; }
