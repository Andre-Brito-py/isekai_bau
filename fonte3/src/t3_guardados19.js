// ================= T3 v19: OS GUARDADOS GANHAM KIT, LORE E REAÇÕES =================
// Pedidos: "os guardados terem apenas uma habilidade é bem pouco para uma invocação tão especial"; "não vi muitas explicações
// sobre o que são os guardados e sua relevância e poder no mundo"; "reação de alguns personagens que conheçam a história
// escondida dos guardados reagindo ao ver o Baú invocando um, ou vendo que agora é um subordinado dele".
// 1) KIT: a chegada (Hora Roubada / O Chamado) continua; agora eles ficam 4 rodadas e, na vez deles, têm QUATRO técnicas:
//    AMPULHETA: Serviço de Chá (cura 22% e limpa), Areia nos Olhos (x0,9 e LENTO), Adiantar o Ponteiro (um aliado age logo
//    em seguida, com Passo Ligeiro), A HORA CERTA (1x: todos os inimigos PARADOS NO TEMPO 1 rodada).
//    SINO: Badalada (x1,25 e TONTO), Dobre (x0,7 em volta e FRACO), Muralha de Bronze (Guarda + Vela em volta),
//    TOQUE DE RECOLHER (1x: inimigos perdem o escudo inteiro e podem CAIR).
// 2) LORE: cena única no vale, "O QUE NÓS SOMOS" (o Horácio explica: sete seres, sete recipientes, sete guerras, a gente de
//    antes da Coroa, o "nunca mais"; e por que eles querem o baú: um RECIPIENTE VIVO). O Vô Quirino ouve e conta o que a avó
//    dele contava. + página do Catálogo "Os Guardados" (no menu do vale), que cresce com o que se descobre.
// 3) REAÇÕES: quando o baú chama um Guardado, quem sabe a história reage (a Sabre, o Kaarvo, a Sarça, o Acendedor-Mor, a
//    Sentinela, a Mestra-Escriba, as capas cinzas, o leiloeiro...); gente comum entra em pânico. Fora da luta: falas em
//    Auren (a lenda do sino que fazia marchar), na Copa (a Sentinela tem mil anos e lembra), no Ninho (os dragões lembram).
const nmAmp19 = () => G.flags.nomeAmp3 || 'a Ampulheta', nmSino19 = () => G.flags.nomeSino11 || 'o Sino';
// ---------- 1) o kit ----------
const vivos19 = l => AR.u.filter(o => o.hp > 0 && (l === 'e' ? o.lado === 'e' : o.lado === 'p'));
Object.assign(TEC3, {
  g_cha19: { quem: 'ampulhetaG', cria: true, nm: 'Serviço de Chá', ac: 2, pm: 0, rec: 2, alc: [1, 4], alvo: 'ali', d: 'Uma xícara no tempo certo: cura 22% da vida de um aliado e tira os estados ruins.',
    run: async (u, o) => { const h = Math.round(o.mhp * 0.22); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); if (typeof limparEst3 === 'function') limparEst3(o); sfx('heal'); falaArena(u.nome + ': "Açúcar? Não. O senhor já é doce o bastante."'); } },
  g_areia19: { quem: 'ampulhetaG', cria: true, nm: 'Areia nos Olhos', ac: 3, pm: 0, rec: 1, alc: [1, 4], alvo: 'ini', d: 'Um punhado de areia do tempo: x0,9 (mágico) e LENTO por 2 rodadas (70%).',
    run: async (u, o) => { const t0 = TIPO3; TIPO3 = 'ambar'; try { await golpe(u, o, 0.9, true, true); } finally { TIPO3 = t0; } if (o.hp > 0) aplicarEst3(o, 'lento', 2, 70); poeira3(cxu(o), cyu(o) - 10, 14, '#e8c070', { v: 1.2 }); } },
  g_ponteiro19: { quem: 'ampulhetaG', cria: true, nm: 'Adiantar o Ponteiro', ac: 2, pm: 0, rec: 3, alc: [1, 6], alvo: 'ali', d: 'Empurra o ponteiro de um aliado: ele age LOGO EM SEGUIDA, com Passo Ligeiro.',
    run: async (u, o) => { const i = AR.fila.indexOf(o); if (i > 0) AR.fila.splice(i, 1); if (i !== 0) AR.fila.unshift(o); aplicarEst3(o, 'esquiva', 1, 100, true); num(o, 'AGORA', '#e8c070'); sfx('rune'); if (typeof relogio15 === 'function') relogio15(o, 'anda'); falaArena(u.nome + ' adianta o relógio de ' + o.nome + '.'); } },
  g_hora19: { quem: 'ampulhetaG', cria: true, nm: 'A Hora Certa', ac: 5, pm: 0, rec: 99, alvo: 'si', d: 'GOLPE-LENDA (1 por luta): o tempo dos inimigos PARA por 1 rodada. Aliados ganham Seiva.',
    run: async (u) => { shake(8); sfx('crit'); if (typeof corteSuper3 === 'function') await corteSuper3(u, 'A HORA CERTA'); for (const o of vivos19('e')) { aplicarEst3(o, 'parado', 1, 100, true); if (typeof relogio15 === 'function') relogio15(o, 'para'); } for (const o of vivos19('p')) aplicarEst3(o, 'regen', 2, 100, true);
      falaArena(u.nome + ': "São três da tarde. Para os senhores, para sempre um pouco."'); } },
  g_badalada19: { quem: 'sinoG', cria: true, nm: 'Badalada', ac: 3, pm: 0, rec: 0, alc: [1, 1], alvo: 'ini', d: 'O sino inteiro na cabeça de alguém: x1,25 e TONTO (40%).',
    run: async (u, o) => { await golpe(u, o, 1.25); if (o.hp > 0) aplicarEst3(o, 'tonto', 1, 40); shake(5); } },
  g_dobre19: { quem: 'sinoG', cria: true, nm: 'Dobre', ac: 4, pm: 0, rec: 2, alvo: 'si', d: 'Um dobre grave: x0,7 em todo inimigo a até 2, e FRACO (60%).',
    run: async (u) => { sfx('crit'); if (typeof ondaSom11 === 'function') ondaSom11(u, u.x, u.y); for (const o of vivos19('e').filter(o => ad(o, u) <= 2)) { await golpe(u, o, 0.7, false, true); if (o.hp > 0) aplicarEst3(o, 'fraco', 1, 60); } } },
  g_muralha19: { quem: 'sinoG', cria: true, nm: 'Muralha de Bronze', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'Planta o pé: GUARDA nele e VELA nos aliados colados.',
    run: async (u) => { u.st.guarda = 1; for (const o of vivos19('p').filter(o => o !== u && ad(o, u) <= 1)) aplicarEst3(o, 'vela', 1, 100, true); sfx('guard'); falaArena(u.nome + ': "Atrás de mim. É para isso que bronze serve."'); } },
  g_recolher19: { quem: 'sinoG', cria: true, nm: 'Toque de Recolher', ac: 5, pm: 0, rec: 99, alvo: 'si', d: 'GOLPE-LENDA (1 por luta): todo inimigo perde o ESCUDO inteiro e pode CAIR (50%).',
    run: async (u) => { shake(10); sfx('crit'); if (typeof corteSuper3 === 'function') await corteSuper3(u, 'TOQUE DE RECOLHER'); for (const o of vivos19('e')) { if (o.escMax) o.esc = 0; aplicarEst3(o, 'caido', 1, 50); num(o, 'SEM ESCUDO', '#f0b060'); }
      falaArena(u.nome + ': "RECOLHER. Todo mundo para casa. Quem não tem casa, para o chão."'); } }
});
// ficam 4 rodadas (eram 3)
for (const k of ['chamarAmp', 'chamarSino']) { const T = TEC3[k]; if (!T) continue; const _r = T.run; T.run = async function (u) { const antes = new Set(AR.u); await _r.apply(this, arguments); const g = AR.u.find(o => !antes.has(o) && o.guardado); if (g) { g.dura = 4; await reacao19(k === 'chamarAmp' ? 'amp' : 'sino', g); } }; }
try { const dA = Object.getOwnPropertyDescriptor(TEC3.chamarAmp, 'd'); Object.defineProperty(TEC3.chamarAmp, 'd', { get() { return 'GUARDADO. ' + nmAmp19().replace(/^a /, 'A ') + ' sai da tampa por 4 rodadas. Ao chegar: HORA ROUBADA (inimigos LENTOS; aliados com Passo Ligeiro e Seiva). Na vez dele: Serviço de Chá, Areia nos Olhos, Adiantar o Ponteiro e A HORA CERTA (golpe-lenda).'; } }); } catch (e) { }
try { Object.defineProperty(TEC3.chamarSino, 'd', { get() { return 'GUARDADO. ' + nmSino19().replace(/^o /, 'O ') + ' sai da tampa por 4 rodadas e TOCA O CHAMADO (inimigos perdem metade do escudo, aliados com Grito). Na vez dele: Badalada, Dobre, Muralha de Bronze e TOQUE DE RECOLHER (golpe-lenda).'; } }); } catch (e) { }
// ---------- 3) reações na luta ----------
const REACAO19 = {
  sabre: { amp: ['Sabre', 'Isso... isso é a AMPULHETA. A da Hora Roubada. — Os caçadores têm um cartaz desse aí há duzentos anos. Ninguém nunca recebeu a recompensa.'], sino: ['Sabre', 'O Sino do Chamado. — Você engoliu uma GUERRA, baú. Tem ideia do que está carregando?'] },
  kaarvo: { amp: ['Kaarvo', '...O ladrão de horas. Eu era filhote quando ele parou o inverno de uma cidade inteira. — Ele te OBEDECE?'], sino: ['Kaarvo', 'Esse sino tocou e os homens do sul subiram a montanha sem saber por quê. Eu comi muitos. — Ele lembra de mim.'] },
  sarca: { amp: ['Sarça', 'Não. Não. Um GUARDADO fora do vidro. Quem quebrou o juramento?'], sino: ['Sarça', 'Os de antes da Coroa morreram para calar esse sino. E você TOCA ele.'] },
  vesper6: { amp: ['O Acendedor-Mor', 'Interessante. Muito interessante. — Um baú que coleciona Guardados. A Coroa vai querer saber disso. EU queria saber disso primeiro.'], sino: ['O Acendedor-Mor', 'O Sino do Chamado. Dois. Você tem DOIS. — Isso muda contas que eu fiz há muito tempo.'] },
  ithrien17: { amp: ['Ithrien', 'Mil anos e eu ainda conheço esse tique-taque. A Hora Roubada. — Ele chama você de MESTRE? Que o vidro nos proteja.'], sino: ['Ithrien', 'Eu vi exércitos subirem a Floresta atrás desse som. Eu atirei em todos. Eles não paravam. — Agora ele toca para você.'] },
  candida17: { amp: ['Cândida', 'Item... item não catalogado. A Chancelaria tem um arquivo INTEIRO sobre isso, lacrado. Eu nunca tive autorização para ler.'], sino: ['Cândida', 'Isso está no índice proibido. Página um. — Eu vou precisar de três vias para descrever o que eu estou vendo.'] },
  leiloeiro: { amp: ['Benedito', 'Uma AMPULHETA DOS SETE! Eu dou— eu dou qualquer coisa. Eu dou a minha MÃE.'], sino: ['Benedito', 'O sino do campanário! Lote fechado, lote FECHADO!'] },
  faroleiro: { amp: ['Capa Cinza', 'Registrado. O baú carrega um dos Sete. — Ordem de cima vai querer saber.'], sino: ['Capa Cinza', 'Dois dos Sete. — Isso não estava no relatório.'] },
  fundidor: { amp: ['Capa Cinza', 'Registrado. O baú carrega um dos Sete. — Ordem de cima vai querer saber.'], sino: ['Capa Cinza', 'Dois dos Sete. — Isso não estava no relatório.'] },
  semRef17: { amp: ['O Vigia Sem Reflexo', 'Um Guardado. Fora do vidro. Obedecendo. — Lá em cima disseram que isso era impossível.'], sino: ['O Vigia Sem Reflexo', 'O Chamado. — A máscara treme. Até quem não tem rosto tem medo desse som.'] }
};
const POVO19 = { amp: ['UMA AMPULHETA QUE ANDA! É a da história! A que rouba os anos!', 'Ele... ele está ficando mais velho só de olhar?! EU ESTOU FICANDO MAIS VELHO?!', 'Minha avó dizia: quando a areia sobe, corre. A AREIA ESTÁ SUBINDO!'], sino: ['O sino da guerra! Quem ouvir, marcha! TAMPEM OS OUVIDOS!', 'Isso é o Sino do Chamado! Ele... ele está do lado DELE?!', 'Não olha pra ele, não escuta ele, não MARCHA!'] };
async function reacao19(qual, g) {
  if (!AR) return; await wait(20);
  const e = AR.u.find(o => o.lado === 'e' && o.hp > 0 && REACAO19[o.id]);
  if (e) { const [quem, txt] = REACAO19[e.id][qual]; falaArena(quem + ': "' + txt + '"'); G.flags['reac19' + e.id + qual] = true; await wait(50); return; }
  const gente = AR.u.find(o => o.lado === 'e' && o.hp > 0 && INIM3[o.id] && !INIM3[o.id].cap && !INIM3[o.id].chefe);
  if (gente && Math.random() < 0.7) { const L = POVO19[qual]; falaArena(gente.nome + ': "' + L[Math.floor(Math.random() * L.length)] + '"'); if (Math.random() < 0.35) { aplicarEst3(gente, 'tonto', 1, 100); num(gente, 'PÂNICO', '#ffd890'); } await wait(40); }
}
// ---------- 2) a cena "O que nós somos" e o Catálogo ----------
const pendLore19 = () => !!(G.flags.c5Amp3 && !G.flags.lore19 && !(typeof VM !== 'undefined' && (VM.cut5 || VM.cut6)) && !pendente18() && !(typeof pendCoreto19 === 'function' && pendCoreto19()));
async function cenaLore19() {
  G.flags.lore19 = true; const sino = !!G.flags.sinoFim11, amp = nmAmp19().replace(/^a /, 'A ');
  const atAmp = { x: 160, y: 176, img: t => ampDesp11() && typeof iaq === 'function' ? (iaq('ad_frente', Math.floor(t / 30) % 3) || ampulhetaArt(Math.floor(t / 16), '', true)) : ampulhetaArt(Math.floor(t / 16), '', true) };
  cena3(t => bgVale3(t, 'noite'), [atorEu(96, 172), atorLume3(128, 170), atAmp, ...(M3.quirino ? [{ x: 58, y: 176, img: () => pessoa5(M3.quirino, 0, 'f', 'sentado') }] : [])]); await fadeIn(14);
  await say('* Noite, na fogueira da praça. O Vô Quirino conta uma história de assombração para a criançada. ' + amp + ' serve o chá de todo mundo, impecável. No meio da história, o velho para. Olha para o mordomo. Olha muito.');
  await say('...A Hora Roubada. — Minha avó contava. Um rei que acordava moço toda manhã, e a cidade dele acordava velha. Diziam que ele tinha um relógio de areia que andava sozinho. Que servia o chá.', 'quirino');
  await say('* ' + amp + ' pousa o bule. Pela primeira vez desde que entrou na tampa, ele não sorri.');
  await say('A sua avó tinha boa memória, senhor. Melhor que a da maioria dos reis. — Com sua licença, mestre. Eu acho que está na hora de eu contar o que nós somos.', 'amp');
  await say('Antes da Coroa, antes das cidades de pedra, houve SETE coisas que as pessoas queriam mais do que ouro. O tempo. A voz que manda. O rosto. O nome. O sono. A memória dos mortos. O céu aberto.', 'amp');
  await say('Nós ÉRAMOS essas coisas. Não as tínhamos: éramos. E as pessoas não se matam por ouro, mestre. Se matam pelo que o ouro não compra. Houve sete guerras, uma por nós. Eu fui o prêmio de uma que durou trinta e um anos.', 'amp');
  if (sino) await say('E EU FUI O MOTIVO DE OUTRA! — Eu tocava e os exércitos MARCHAVAM. Nenhum deles sabia por quê. ERA LINDO.', 'sino');
  if (sino) await say('Ninguém perguntou, Badaró.', 'amp');
  await say('Quando acabou a última guerra, os que sobraram, uma aliança de povos que nem existe mais, juraram "nunca mais". Pegaram cada um de nós e FECHARAM dentro de um objeto. Um vidro. Um bronze. Uma moldura. Em lugares onde ninguém pudesse nos ter.', 'amp');
  await say('Séculos presos fizeram de nós o próprio objeto. Por isso eu sou uma ampulheta que serve chá. E por isso o mundo nos teme sem lembrar por quê.', 'amp');
  await say('E... por que vocês seguem ele?', 'lume');
  await say('* O mordomo olha para o baú do jeito que um náufrago olha para um barco.');
  await say('Porque nós fomos FEITOS recipientes, senhorita. Prisões. — E ele é um recipiente VIVO. Que abre a tampa por dentro. Que deixa sair. Para nós, mestre, o senhor não é um dono. É a primeira casa com porta.', 'amp');
  await say('E... se alguém juntasse os sete?', 'me');
  await say('* ' + amp + ' recolhe as xícaras, uma por uma. Demora. Quando fala, a voz é baixa.');
  await say('Então o mundo ia lembrar. De tudo. De uma vez. — Mais chá, senhor Quirino?', 'amp');
  await say('[{y}Registro:{/} Informação adicionada ao Catálogo: OS GUARDADOS. Sete seres, sete recipientes, sete guerras. Confirmados no inventário: ' + (sino ? 'dois' : 'um') + '. {y}Observação:{/} Ele não terminou a frase de propósito. Eu também não vou terminar.]', 'sis');
  await fadeOut(14);
}
{ const _vmA19L = vmAtualiza; vmAtualiza = function () { const r = _vmA19L.apply(this, arguments);
  try { if (!VM.acao && !VM.ocup && !UI.top() && V.fade < 0.3 && pendLore19() && H5() >= 18) VM.acao = { tipo: 'obj', o: { k: 'lore19' } }; } catch (e) { }
  return r; }; }
{ const _vuL19 = vmUsar; vmUsar = async function (o) { if (o && o.k === 'lore19') { await cenaLore19(); return 'saiu'; } return _vuL19.apply(this, arguments); }; }

// a página do Catálogo
const GUERRAS19 = [
  { k: 'amp', g: 'A Guerra da Hora Roubada', cond: () => G.flags.c5Amp3, nm: () => 'A AMPULHETA (' + nmAmp19().replace(/^a /, '') + ')', d: () => 'O tempo. Quem a tinha roubava anos dos outros para não envelhecer. Trinta e um anos de guerra. Hoje serve chá e chama o baú de mestre.' },
  { k: 'sino', g: 'A Guerra do Chamado', cond: () => G.flags.sinoFim11, nm: () => 'O SINO (' + nmSino19().replace(/^o /, '') + ')', d: () => 'A voz que manda. Tocava e exércitos marchavam sem saber por quê. Tem orgulho disso. Só segue quem o vence no braço.' },
  { k: 'espelho', g: 'A Guerra dos Reis Repetidos', cond: () => G.flags.c6Espelho17, nm: () => 'O ESPELHO (?)', d: () => 'O rosto. Três reinos coroaram o rei errado. Na Floresta de Vidro há uma moldura vazia: "aqui dormiu o rosto de três reis". Saiu, ou foi levado.' },
  { k: 'tinteiro', g: 'A Guerra dos Nomes Riscados', cond: () => false, nm: () => '???', d: () => 'Um boato: tratados reescritos, linhagens apagadas. Ninguém sabia mais quem era herdeiro.' },
  { k: 'caixa', g: 'A Guerra do Sono', cond: () => false, nm: () => '???', d: () => 'Um boato: uma canção pôs uma capital inteira para dormir.' },
  { k: 'urna', g: 'A Guerra das Cinzas', cond: () => false, nm: () => '???', d: () => 'Um boato: o fogo dos mortos, que queimava sem parar.' },
  { k: 'gaiola', g: 'A Guerra do Céu Fechado', cond: () => false, nm: () => '???', d: () => 'Um boato: sem ela nenhum navio saía; com ela nenhum inimigo chegava.' }];
async function telaGuardados19() {
  const it = GUERRAS19.map(q => ({ label: q.cond() ? q.nm() : q.g, right: q.cond() ? 'no baú' : (q.k === 'espelho' && G.flags.c6Espelho17 ? 'pista' : '?'), d: (q.cond() ? q.g + '. ' : '') + q.d() }));
  it.unshift({ label: 'O que são', d: 'Sete seres antiquíssimos que ERAM o que o ouro não compra. Cada um foi o motivo de uma guerra. A gente de antes da Coroa os fechou em objetos e jurou "nunca mais". Querem o baú: um recipiente vivo é uma casa com porta.' });
  await list({ x: -OXW() + Math.max(6, (W - 260) / 2), y: 40, w: Math.min(W - 12, 260), title: 'Catálogo: Os Guardados', items: it, desc: n => it[n] && it[n].d, descY: 200 });
}
SEDE_EXTRA3.push({ k: 'guardados19', label: 'Os Guardados', cond: () => !!G.flags.lore19, d: 'A página do Catálogo sobre os Sete.', run: telaGuardados19 });
// ---------- fora da luta: quem sabe, reage ----------
{ const F0 = FALA12.avenida, F1 = FALA12.baixo;
  if (F0) FALA12.avenida = () => { const L = F0().slice(); if (G.flags.sinoFim11) L.push('* Um senhor de cartola, baixinho: "O sino do campanário sumiu. Minha bisavó dizia que, quando ele tocava, os homens iam para a guerra sem saber por quê. — Dizem que agora ele mora num baú. Eu não quero saber."'); if (G.flags.c5Amp3) L.push('* Uma dama de leque: "Um mordomo de areia andando atrás do baú. A Chancelaria mandou queimar os livros que falavam disso, sabia? Eu li um antes."'); return L; };
  if (F1) FALA12.baixo = () => { const L = F1().slice(); if (G.flags.sinoFim11) L.push('* A lavadeira para de bater roupa: "Ouvi dizer que o sino do campanário tocou uma vez antes de sumir. Meu marido levantou da cama e foi até a porta, de olho fechado. Eu segurei ele."'); return L; }; }
{ const F2 = FALA12.oriel; if (F2) FALA12.oriel = () => { const L = F2().slice(); if (G.flags.c5Amp3) L.push('* Oriel olha para a sua tampa por muito tempo. "Você carrega um dos Sete. A floresta sente. As árvores ficam quietas quando você passa, como ficavam na Guerra da Hora Roubada. — Cuidado com quem quer juntá-los."'); return L; }; }
{ const T0 = FN12.torreVidro; FN12.torreVidro = async () => { if (G.flags.c6Vidro && G.flags.c5Amp3 && !G.flags.ithLore19) { G.flags.ithLore19 = true;
  await say('* Lá em cima da torre, a Sentinela desce dois degraus para olhar você de perto. Para a tampa. Para o que está dentro.');
  await say('Eu tinha cem anos na Guerra da Hora Roubada. Eu vi uma cidade envelhecer numa noite. — E agora ele mora em você, e te chama de mestre.', 'ithrien17');
  await say('Os de antes da Coroa morreram jurando que ninguém nunca mais teria dois deles juntos. ' + (G.flags.sinoFim11 ? 'Você tem DOIS. ' : '') + '— Eu não vou te pedir para soltar. Eu vou te pedir para nunca ter os sete.', 'ithrien17'); return; }
  return T0(); }; }
