// ================= T3 v29: SURPRESAS (pedido: "adicione coisas que eu não sei... não me explique o contexto") =================
// NÃO CONTAR NO CHAT. Só a bíblia sabe.
// 1) A TAMPINHA (filha do baú): depois do Cap. 5, com a Casa do Baú, na 6ª manhã dormida em casa, o porta-joias da Lume
//    amanhece VIVO: um mímico recém-nascido. Mímicos são FEITOS por masmorras; nunca ninguém viu um mímico FAZER outro. O Vão
//    do baú vazou, noite após noite, para a caixinha do lado da cama. (Ecoa o segredo de por que o baú evolui sem revelar.)
//    Nome do jogador (padrão "Tampinha"). Técnica do baú CHAMAR <NOME> (1x por luta, 4 rodadas, invocação controlável) com
//    a técnica própria ECO: imita o último golpe que um inimigo usou (mesmo poder e estado). Arte por código; a do usuário
//    pode vir depois (prompt entregue sem contexto).
// 2) O FIM DA CANÇÃO: a Lume (alma nº 12, musicista de rua do banco do fundo do 31) canta a vida inteira a música do
//    título sem saber como termina. No banco do fundo do 31, de noite, presa na mola: uma PASSAGEM da linha 31 daquela noite,
//    com o FIM DA MÚSICA escrito a lápis no verso, na letra do baú da Terra (ele sentava no banco da frente dela e ouvia;
//    ia entregar no ponto final; o ônibus nunca chegou). Achada na T2 pós-final (G.her2.flags.passagem31) ou na T3 (menu do
//    31: "O banco do fundo", de noite). Na noite seguinte, na Casa do Baú, ela canta a música INTEIRA pela primeira vez (a
//    trilha do título). Ganhos: cantiga da Lume O FIM DA CANÇÃO (1x por luta) e A PASSAGEM COM A LETRA para o baú.
const nmTampa29 = () => G.flags.nomeTampa29 || 'Tampinha';
function tampinhaArt29(f, est) {   // porta-joias de veludo vinho com friso dourado, tampa que abre, dentinhos de pérola, olhos grandes
  const k = 'tp29' + (f % 4) + est; if (A3[k]) return A3[k];
  const P = new Pix(22, 20), b = [0, 1, 0, 0][f % 4], ab = est === 'atk' ? 4 : f % 8 === 3 ? 1 : 0, V = ramp(est === 'hit' ? '#e0a0b0' : '#7a2a4a'), Au = ramp('#e8c060');
  P.rect(3, 18, 3, 2, Au[1]); P.rect(16, 18, 3, 2, Au[1]);
  P.rect(2, 9 + b, 18, 9, V[2]); P.rect(2, 9 + b, 18, 1, Au[2]); P.rect(2, 17, 18, 1, Au[1]); P.rect(2, 9 + b, 1, 9, V[1]);
  P.rect(10, 12 + b, 2, 3, Au[2]);   // fecho
  P.poly([[2, 9 + b], [4, 3 + b - ab], [18, 3 + b - ab], [20, 9 + b]], V[1]); P.rect(4, 3 + b - ab, 14, 1, Au[2]);
  if (ab) { P.rect(3, 8 + b, 16, 1 + Math.min(2, ab), '#1a0a10'); for (let x = 4; x < 18; x += 2) P.p(x, 8 + b, '#f8f4ec'); }
  else for (let x = 4; x < 18; x += 2) P.p(x, 9 + b, '#f8f4ec');
  P.ball(7, 6 + b - ab, 2, 2, ramp('#f8f4ec')); P.ball(15, 6 + b - ab, 2, 2, ramp('#f8f4ec')); P.p(7, 6 + b - ab, '#1a1a2a'); P.p(15, 6 + b - ab, '#1a1a2a'); P.p(8, 5 + b - ab, '#ffffff'); P.p(16, 5 + b - ab, '#ffffff');
  P.p(11, 1 + b - ab, '#c8e8ff');   // uma pedrinha na tampa
  const c = P.outline().canvas(); c._esq = false; return A3[k] = c;
}
// arte do usuário (tp_*), quando carregada; senão a de código
function tampaIA29(t, s, u) {
  if (typeof IA3ok === 'undefined' || !IA3ok || !IA3.tp_frente) return null;
  if (s === 'atk') return iaq('tp_ataque', Math.floor(t / 6));
  if (s === 'hit') return iaq('tp_dano', 0);
  if (s === 'dorme') return iaq('tp_dorme', Math.floor(t / 40));
  const d = u && u.dir ? (u.dir[1] < 0 && !u.dir[0] ? 'costas' : u.dir[1] > 0 && !u.dir[0] ? 'frente' : 'lado') : 'frente';
  if (u && u.andando) return iaq('tp_' + d + '_andar', Math.floor(t / 5));
  if (d === 'frente' && Math.floor(t / 60) % 5 === 4) return iaq('tp_frente_abre', Math.floor(t / 10) % 3);
  return iaq('tp_' + d, 0);
}
const atTampa29 = (x, y, s = '') => ({ x, y, img: t => tampaIA29(t, s) || tampinhaArt29(Math.floor(t / 14), '') });
WHO.tampa29 = { name: () => nmTampa29(), portrait: () => (typeof IA3ok !== 'undefined' && IA3ok && IA3.tp_expr ? iaq('tp_expr', 0) : retratoDe3('tp29r', () => tampinhaArt29(0, ''), 0, 0)), voice: () => sfx('blipTri', 1100), col: '#f8e8f0', edge: '#7a2a4a' };

// ---------- 1) A TAMPINHA ----------
async function cenaTampinha29() {
  const F = G.flags; G.humano3 = true;
  cena3(t => bgCasaBau6(t), so7([atorEu(96, 184), atorLume3(130, 184, 'frente')])); await fadeIn(18);
  await say('* De manhã, na Casa do Baú. A Lume está sentada na cama, olhando fixo para a prateleira.');
  await say('Baú. — Acorda. Acorda agora. O meu porta-joias... mordeu o meu dedo.', 'lume');
  await say('* O porta-joias de veludo vinho, o que ela ganhou na feira e deixou do lado da cama desde o primeiro dia. A tampinha abre. Fecha. Abre. Lá dentro, em vez dos brincos, duas fileiras de dentinhos de pérola.');
  cena3(t => bgCasaBau6(t), so7([atorEu(96, 184), atorLume3(130, 184, 'frente'), atTampa29(168, 180)]));
  await say('* E dois olhos. Pequenos, redondos, novíssimos. Olhando para o baú do jeito que um filhote olha para o primeiro rosto que vê.');
  await sis19('Aviso', 'Criatura detectada. Espécie: MÍMICO. Idade: dois dias. Origem: masmorra... [ERRO]. Origem: masmorra... [ERRO]. Origem: VOCÊ.');
  await say('[...Eu procurei três vezes. Mímicos não nascem. Mímicos são FEITOS: é a masmorra que faz, devagar, com fome e escuro. Nunca ninguém viu um mímico fazer outro mímico.]', 'sis');
  await say('[Noite após noite, você dormiu do lado dessa caixinha. E o seu Vão vazou. Um pouquinho por noite. — Ela tem os seus dentes. Exatamente os seus dentes, em pequeno.]', 'sis');
  await say('* A caixinha pula da prateleira, cai de tampa, se ajeita e pula de novo, até o baú. Encosta a tampinha na tampa dele. Faz um barulho de dobradiça feliz.');
  await say('Ela... gostou de você. — Ela gostou de você primeiro. Eu que dei a casa pra ela, sabia? Isso é injusto.', 'lume');
  await say('* A Lume pega a caixinha no colo. A caixinha morde o cachecol dela, devagar, sem força, e dorme.');
  await say('Baú. — A gente tem... a gente é... ela é NOSSA?', 'lume');
  const q = await escolhaD20('* A caixinha ronca. Um ronco de dobradiça.', [{ curto: '"É nossa."', txt: '"É nossa."' }, { curto: '"É sua."', txt: '"A caixa era sua. Ela é sua."' }, { curto: '"Ela é dela mesma."', txt: '"Ninguém é de ninguém aqui. Mas ela fica."' }], 'n');
  await say(['...Nossa. — Tá. Nossa. Eu vou precisar sentar. Eu já estou sentada. Eu vou precisar sentar mais.', 'Mentira. Ela tem os seus dentes. Ela é dos dois. — Mas obrigada por dizer.', 'Ela fica. — Ela fica e a gente cuida. Isso eu entendo.'][q.i], 'lume');
  let nm = ''; for (let i = 0; i < 3 && !nm; i++) nm = ((await textInput('O nome dela', 'Tampinha', 14, 'Como a caixinha vai se chamar? (até 14 letras)')) || '').trim();
  F.nomeTampa29 = nm || 'Tampinha';
  await say('* "' + nmTampa29() + '." A caixinha abre um olho quando ouve. Fecha de novo. Aceitou.');
  await say('[Registro: ' + nmTampa29() + '. Filha de um baú e de uma caixa de brincos. — Eu não sei o que ela vai virar. Ninguém sabe. Isso é a melhor coisa que eu escrevi este ano.]', 'sis');
  await say('[Na luta: CHAMAR ' + nmTampa29().toUpperCase() + ' (uma vez por luta). Ela imita o último golpe que um inimigo usou. — Ela aprendeu a fazer isso com você. Você faz isso com todo mundo.]', 'sis');
  F.tampa29 = true; await fadeOut(16);
}
TEC3.chamarTampa29 = { quem: 'bau', lv: 1, get nm() { return 'Chamar ' + nmTampa29(); }, ac: 2, t: 0, pm: 10, rec: 99, alvo: 'si', humanoTb: true,
  get d() { return nmTampa29() + ' sai da tampa por 4 rodadas (você controla). Técnica dela, ECO: imita o último golpe que um inimigo usou nesta luta, com a mesma força e o mesmo estado. 1 vez por luta.'; },
  run: async (u) => {
    if (AR.u.some(o => o.id === 'tampinhaG' && o.hp > 0)) { falaArena('Ela já está aqui, mordendo alguma coisa.'); return; }
    const [x, y] = livrePerto3(u.x, u.y), lv = u.lv || 40;
    const A = novaUnidade({ id: 'tampinhaG', nome: nmTampa29(), lv, mhp: 900 + lv * 18, mmp: 0, atkF: 100 + lv * 2, atkM: 100 + lv * 2, defF: 50, defM: 50, vel: 18, ten: 16, des: 16, dom: 0, ps: 4, spr: (t, s, u) => tampaIA29(t, s, u) || tampinhaArt29(Math.floor(t / 10), s), invocada: true, ia: null }, 'p', x, y);
    A.dura = 4; AR.u.push(A); AR.fila.unshift(A); sfx('door'); poeira3(cx3(x), pyc(x, y) - 8, 18, '#e8c060', { v: 1.4 });
    falaArena(nmTampa29() + ' pula da tampa, cai de cabeça, se ajeita e mostra os dentinhos.');
  } };
TEC3.eco29 = { quem: 'eco29', nm: 'Eco', ac: 3, pm: 0, rec: 1, alvo: 'ini', alc: [1, 5],
  get d() { const E = AR && AR.eco29; return 'Imita o último golpe de um inimigo: ' + (E ? E.M.nm + ' (força ' + (E.M.pow || 1) + (E.M.st ? ', ' + E.M.st[0].toUpperCase() : '') + ')' : 'nenhum ainda: ela só morde') + '.'; },
  run: async (u, o) => {
    const E = AR.eco29, M = E ? E.M : { nm: 'Mordidinha', pow: 0.8 }, mag = !!(M.tipo && M.tipo !== 'fisico'), pow = Math.min(1.8, (M.pow || 1) * 1.1);
    falaArena(nmTampa29() + ' imita: "' + M.nm + '"!' + (E ? ' (' + E.e.nome + ' ficou com cara de ofendido.)' : ''));
    poeira3(cxu(o), cyu(o) - 12, 12, '#e8c060', { v: 1.2 }); await golpe(u, o, pow, mag);
    if (o.hp > 0 && M.st) aplicarEst3(o, M.st[0], M.st[1] || 1, Math.max(50, M.st[2] || 60));
  } };
{ const _um29 = usarMove3; usarMove3 = async function (e, M, o) { if (AR && e && e.lado === 'e' && M && M.nm && (M.pow || 0) > 0) AR.eco29 = { M, e }; return _um29.apply(this, arguments); }; }
{ const _td29 = tecsDe3; tecsDe3 = function (u) { let L = _td29.apply(this, arguments);
  if (u && u.id === 'tampinhaG') return ['eco29'];
  if (u && u.id === 'bau' && G.flags.tampa29 && !L.includes('chamarTampa29')) L = L.concat(['chamarTampa29']);
  if (!G.flags.tampa29) L = L.filter(k => k !== 'chamarTampa29');
  return L; }; }
// a Tampinha vai embora quando acabam as rodadas
{ const _nr29 = novaRodada; novaRodada = function () { if (AR) for (const o of AR.u) if (o.id === 'tampinhaG' && o.hp > 0 && o.dura != null) { o.dura--; if (o.dura <= 0) { o.hp = 0; falaArena(nmTampa29() + ' volta para dentro da tampa, cansada e feliz.'); } } return _nr29.apply(this, arguments); }; }

// ---------- 2) O FIM DA CANÇÃO ----------
const passagem29 = () => !!(G.flags.passagem31T3 || (G.her2 && G.her2.flags && G.her2.flags.passagem31));
async function bancoFundo29() {
  const h = ((hora3() % 1440) + 1440) % 1440 / 60;
  if (G.flags.passagem31T3 || G.flags.fimCancao29) { await say('* O banco do fundo. A mola ainda está solta. Não tem mais nada ali. Já está onde devia estar.'); return; }
  if (h >= 6 && h < 20) { await say('* O banco do fundo. De dia, é só um banco: couro rachado, uma mola solta que espeta. A Lume nunca senta aqui. Ela não sabe por quê.'); return; }
  await say('* O banco do fundo, de noite. A lua entra pela janela e acende a mola solta do assento. Tem alguma coisa presa nela. Papel.');
  await say('* Uma passagem de ônibus, dobrada em quatro, amarelada. LINHA 31 — TERMINAL NORTE VIA CENTRO. 02h40. A data daquela noite.');
  await say('* No verso, a lápis, com letra apertada de quem escreve no colo com o ônibus balançando: versos. Quatro. Riscados e reescritos. O último sem risco nenhum.');
  await say('[...É letra da Terra. — É a SUA letra. Eu conheço a sua letra melhor do que você. Eu leio você todo dia.]', 'sis');
  await say('[Eu não vou ler em voz alta. Isso não é meu. — Guarda. Hoje à noite, em casa, você sabe para quem é.]', 'sis');
  G.flags.passagem31T3 = true; sfx('item'); salvar3();
}
// o menu do 31 ganha o banco do fundo
{ const _l29 = list; list = function (o) {
  if (!o || o.title !== 'O 31' || !Array.isArray(o.items) || !G.flags.casaBau6) return _l29.apply(this, arguments);
  const items = o.items.slice(), j = Math.max(0, items.length - 1); items.splice(j, 0, { label: 'O banco do fundo', d: 'O último banco, perto da janela de trás.' });
  const o2 = Object.assign({}, o, { items, desc: n => n === j ? items[j].d : o.desc(n > j ? n - 1 : n) });
  return (async () => { for (;;) { const i = await _l29.call(this, o2); if (i === j) { await bancoFundo29(); continue; } return i > j ? i - 1 : i; } })();
}; }
async function cenaFimCancao29() {
  const F = G.flags; G.humano3 = true;
  cena3(t => { bgCasaBau6(t); bx.fillStyle = 'rgba(10,8,30,0.45)'; bx.fillRect(0, 0, W, H); luz3(W / 2 + 20, 170, 60, '#ffb060', 0.35); }, so7([atorEu(100, 184), atorLume3(134, 184, 'frente')])); await fadeIn(20);
  playMusic && playMusic(null);
  await say('* De noite, na Casa do Baú. A Lume está sentada na janela, cantarolando baixinho a música de sempre. Ela para onde sempre para. No mesmo verso. Ela nunca soube o resto.');
  await say('* O baú tira a passagem da tampa e coloca no colo dela, sem dizer nada.');
  await say('...Uma passagem do 31? — Duas e quarenta. Era o último. Eu pegava esse. Eu sentava no fundo e cantava pra não dormir, e o motorista fingia que não ouvia.', 'lume');
  await say('* Ela vira o papel. Lê o verso. Lê de novo. A chama dela, que estava pequena, sobe até o teto.');
  await say('Isso é a minha música. — É o RESTO da minha música. Do jeito que eu nunca consegui terminar. Quem... quem escreveu isso?', 'lume');
  await say('* A voz da tampa fala, sem colchete, baixo.');
  await say('Ele. — Na Terra. Ele sentava no banco da frente do seu. Toda noite, no último 31. Ele ouvia. Ele escreveu o fim no verso da passagem, para te entregar no ponto final.', 'sis');
  await say('O ônibus não chegou no ponto final.', 'sis');
  if (F.c10Lembr === 'voltaram') await say('* E ele lembra. Um pedaço: a nuca de uma moça de cabelo bagunçado, no banco de trás, cantando baixinho contra o vidro frio. Ele nunca teve coragem de virar.');
  else await say('* Ele não lembra. Ele pagou essa lembrança há muito tempo. Mas o lápis na mão, o balanço do ônibus, a coragem que não veio: isso o corpo lembra.');
  await say('* A Lume não chora. Ela levanta. Ela respira fundo, do jeito que respirava no fundo do 31. E canta.');
  playMusic && TRACKS.titulo3 && playMusic('titulo3');
  cena3(t => { bgCasaBau6(t); bx.fillStyle = 'rgba(10,8,30,0.35)'; bx.fillRect(0, 0, W, H); luz3(W / 2 + 14, 150, 90 + Math.sin(t / 10) * 6, '#ffc870', 0.5); for (let i = 0; i < 10; i++) { const x = (i * 47 + t * 0.4) % W, y = 150 - ((t * 0.5 + i * 30) % 140); bx.fillStyle = 'rgba(255,220,150,0.8)'; bx.fillRect(Math.round(x), Math.round(y), 2, 1); bx.fillRect(Math.round(x) + 1, Math.round(y) - 3, 1, 3); } }, so7([atorEu(100, 184), atorLume3(134, 184, 'frente')]));
  await say('* Ela canta o começo, que todo mundo do vale conhece. Canta o meio, que ela sempre cantou. E chega no verso onde sempre parou.');
  await say('* E passa.');
  await say('* A música termina. Pela primeira vez em duas vidas. Termina de um jeito simples, quase bobo, do jeito que um rapaz tímido escreveria num ônibus às duas e quarenta da manhã.');
  await say('* Lá fora, o vale inteiro está acordado na porta de casa, em silêncio. Ninguém sabe por quê. O Vô Quirino tira o chapéu. A Dona Fia chora na arruda.' + (filhote3() ? ' ' + ((filhote3() || {}).nome || 'O filhote') + ', no ninho, canta junto o último verso, desafinado.' : ''));
  await say('...Você me ouviu cantar duas vidas inteiras. — E não virou pra trás nenhuma vez, né? Covarde. Seu baú covarde.', 'lume');
  await say('Eu virei agora.', 'me');
  await say('* Ela ri, um riso molhado, e encosta a testa na dele. A passagem fica no peitoril da janela, aberta, com o verso para cima.');
  await say('[Registro: a música do 31 tem fim. — Eu guardei. Agora ninguém mais esquece como termina. Nem ela. Nem eu.]', 'sis');
  F.fimCancao29 = true; darEquip3('passagem29'); sfx('item');
  await say('[A LUME aprendeu a cantiga O FIM DA CANÇÃO (1 vez por luta). GANHOU: A PASSAGEM COM A LETRA (para o baú).]', 'sis');
  await fadeOut(20);
}
TEC3.fimCancao29 = { quem: 'lume', lv: 1, nm: 'O Fim da Canção', ac: 4, pm: 30, rec: 99, alvo: 'si', cantiga: true,
  d: 'Cantiga, 1 vez por luta: a música do 31, inteira. Todo o grupo cura 40%, perde os estados ruins e ganha GRITO por 2; os inimigos que ouvem podem ficar TONTOS.',
  run: async (u) => {
    if (typeof corteSuper3 === 'function') await corteSuper3(u, 'O FIM DA CANÇÃO');
    for (const o of AR.u) if (o.hp > 0) { if (o.lado === 'p') { if (typeof limparEst3 === 'function') limparEst3(o); const h = Math.round(o.mhp * 0.4); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); aplicarEst3(o, 'grito', 2, 100, true); } else aplicarEst3(o, 'tonto', 1, 55); }
    for (let i = 0; i < 24; i++) poeira3(cxu(u), cyu(u) - 20, 1, i % 2 ? '#ffd890' : '#ffffff', { g: -0.04, v: 1.6, life: 70 });
    sfx('heal'); falaArena('A Lume canta a música do 31 até o fim. O campo inteiro para para ouvir.'); await wait(20);
  } };
{ const _td29b = tecsDe3; tecsDe3 = function (u) { let L = _td29b.apply(this, arguments); if (u && u.id === 'lume' && G.flags.fimCancao29 && !L.includes('fimCancao29')) L = L.concat(['fimCancao29']); if (!G.flags.fimCancao29) L = L.filter(k => k !== 'fimCancao29'); return L; }; }
EQ3.passagem29 = { nm: 'A Passagem Com a Letra', slot: 'amuleto', who: ['bau'], mod: { atk: 16, mag: 16, spd: 2, mhp: 120 }, fx: [], d: 'Linha 31, 02h40. No verso, a lápis, o fim de uma música. +16 ATQ, +16 MAG, +2 VEL, +120 PV.' };

// ---------- quando acontecem ----------
{ const _ds29 = descansar3; descansar3 = async function () {
  const F = G.flags;
  try { if (passagem29() && F.casaBau6 && !F.fimCancao29) { await cenaFimCancao29(); salvar3(); } } catch (e) { }
  const r = await _ds29.apply(this, arguments);
  try { if (F.c5Fim3 && F.casaBau6 && !F.tampa29) { F.noitesCasa29 = (F.noitesCasa29 || 0) + 1; if (F.noitesCasa29 >= 6) { await cenaTampinha29(); salvar3(); } } } catch (e) { }
  return r; }; }
