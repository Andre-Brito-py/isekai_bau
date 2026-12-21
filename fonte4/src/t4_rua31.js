// ================= T4 v10: A RUA DO 31 E O CASAL DO CORETO NA CAPITAL (pedido do usuário) =================
// "senti falta dos que moravam no bairro do 31, e antes estavam dentro do Vão, como o casal do coreto e o pessoal que vivia
// dentro do ônibus; adicione ao mapa em suas rotinas e funções".
// Na Capital, Bairro Novo, a RUA DO 31 (y 47-52): a Pastelaria do Seu Ozório, o Cartório da Ofélia, a Loja da Madame Pavio.
// A GARAGEM DO 31 na frente da Oficina do 31 — VAZIA: o 31 foi pela Porta com o Seu Jorge no fim da T3 (v11, o usuário
// lembrou). Ficou a vaga, a mancha de óleo, o 31 pintado na parede e o rádio que o Seu Jorge deixou; se o Tiago ficou, a
// CARROÇA 32 dele mora ali. A estufa do Musgo nas
// hortas do sul. A Dona Marlene e o Seu Valdir na Praça do Coreto. Cada um com ROTINA POR HORA (npc.horas, mapas4.py):
//  Ozório: 5-10 prepara, 10-17 vende na porta, 17-22 na praça; Pavio: 7-18 loja, 18-22h30 na garagem vazia (ela ilumina);
//  Ofélia: 9-17 cartório, 17-23 sentada na vaga do 31; Musgo: 6-18 hortas, noite na estufa; Dona Cida (gata): 10-16 dorme no
//  telhado da garagem, 16-20 na porta da pastelaria, de noite ronda a cidade; Marlene: 7-11 aula de valsa, 11-14 pastelaria,
//  14-17h30 coreto, 17h30-22 dança com o Valdir; Valdir: banco do coreto, conversa com o Vô Quirino, lê, dança.
// FUNÇÕES (as mesmas da T3, 1x por dia): refeição do Ozório (3 lutas), selo da Ofélia (2 tintas/30c), loja da Madame
// Pavio, colheita do Musgo (erva = +1 frasco, ou flor azul = +1 Inspiração), fofoca da Dona Cida (pista do que fazer +
// boato), BAILE NO CORETO (3 lutas em VELA). Fora do horário, as portas dizem quando abrem.
// Aparecem conforme a herança da T3 (ALMAS31, herCoreto19: Valdir só se voltou a ser gente).

const DO31_4 = ['ozorio', 'madamePavio', 'ofelia', 'musgo', 'cidaGata'];
const hora4h = () => (((hora3() % 1440) + 1440) % 1440) / 60;
const tem31_4 = k => { try { return onibusFora3() && ALMAS31().includes(k); } catch (e) { return true; } };
Object.assign(COND4, {
  h31_ozorio: () => tem31_4('ozorio'), h31_madamePavio: () => tem31_4('madamePavio'), h31_ofelia: () => tem31_4('ofelia'),
  h31_musgo: () => tem31_4('musgo'), h31_cidaGata: () => tem31_4('cidaGata'),
  h31_marlene19: () => { try { return herCoreto19().marlene; } catch (e) { return true; } },
  h31_valdir19: () => { try { return herCoreto19().valdirH; } catch (e) { return false; } }
});
// rotina por hora: horas = [[h0, h1, rotina | 'casa'], ...] (h1 pode passar de 24)
function rotHora4(n) { const h = hora4h(); for (const [a, b, r] of n.horas) if ((h >= a && h < b) || (h + 24 >= a && h + 24 < b)) return { i: n.horas.findIndex(q => q[0] === a), r }; return { i: 0, r: n.horas[0][2] }; }
{ const _np31 = npcs12; npcs12 = function (d) { const L = _np31.apply(this, arguments);
  for (const n of L) if (n.horas) { const R = rotHora4(n); n._hi = R.i; n.casa = 0; if (R.r === 'casa') { n.some = true; n.rot = null; } else { n.rot = R.r; n.ri = 0; n.px = R.r[0][0] * 16 + 8; n.py = R.r[0][1] * 16 + 14; n.dir = DIRV13[R.r[0][4]] || [0, 1]; } }
  return L; }; }
{ const _na31 = npcAnda12; npcAnda12 = function (n, todos) {
  if (n.horas) { const R = rotHora4(n);
    if (R.i !== n._hi) { n._hi = R.i; n.acaoT = 0; n.acao = null; n.cam = null; n.alvoPx = null; n.pausa = 20;
      if (R.r === 'casa') { n.rot = null; } else { const vinhaDeCasa = n.some; n.rot = R.r; n.ri = 0; if (vinhaDeCasa) { n.px = R.r[0][0] * 16 + 8; n.py = R.r[0][1] * 16 + 14; } } }
    if (R.r === 'casa') { n.some = true; n.mov = false; return; }
    n.some = false; }
  return _na31.apply(this, arguments); }; }
BOB13.dancar = t => Math.round(Math.sin(t / 9) * 1.5);
// os sprites: os do 31 com a arte da T2, o casal com a arte da T3
{ const _sg31 = sprGente12; sprGente12 = function (n, t) {
  if (n && (DO31_4.includes(n.p) || n.p === 'marlene19' || n.p === 'valdir19') && typeof M3 !== 'undefined' && M3[n.p] && M3[n.p].spr) {
    try { const c = M3[n.p].spr({ dir: n.dir, anda: n.mov }, t); if (c) { if (n.acao === 'dancar' && !n.mov) c._esq = Math.floor(t / 40) % 2 === 0; return c; } } catch (e) { } }
  return _sg31.apply(this, arguments); }; }
// a garagem vazia do 31 e a estufa
{ const _dc31 = decoArt12; decoArt12 = function (o, t, noite) {
  if (o.k === 'coreto' && typeof coretoArt19 === 'function') { try { return coretoArt19(t, noite); } catch (e) { } }   // o coreto de Velhágua da T3 (no casco do Seu Valdir)
  if (o.k === 'onibus31') return garagem31Art4(noite);
  if (o.k === 'estufa4') { const k = 'estufa4' + (noite ? 'N' : ''); if (A3[k]) return A3[k]; const c = mk(30, 30), g = c.getContext('2d');
    g.fillStyle = '#5a4a3a'; g.fillRect(2, 26, 26, 4); g.fillStyle = noite ? 'rgba(255,220,140,0.75)' : 'rgba(180,230,220,0.7)'; g.fillRect(3, 10, 24, 16); g.beginPath(); g.moveTo(1, 11); g.lineTo(15, 1); g.lineTo(29, 11); g.fill();
    g.fillStyle = '#3a5a4a'; for (const x of [3, 11, 19, 26]) g.fillRect(x, 10, 1, 16); g.fillRect(3, 17, 24, 1); g.strokeStyle = '#3a5a4a'; g.beginPath(); g.moveTo(1, 11); g.lineTo(15, 1); g.lineTo(29, 11); g.stroke();
    g.fillStyle = '#4a9a3a'; for (let i = 0; i < 6; i++) g.fillRect(5 + i * 4, 20 - (i % 2) * 3, 3, 5); g.fillStyle = '#6a9ae8'; g.fillRect(14, 16, 2, 2); g.fillStyle = '#e86a4a'; g.fillRect(22, 19, 2, 2);
    return A3[k] = c; }
  return _dc31.apply(this, arguments); }; }

// ---------- falas (um ano depois, na Capital) ----------
const FALA31_4 = {
  ozorio: ['Bom dia, Majestade! — Tá bom, tá bom, BAÚ. Pastel? Caldo? Café? O de hoje é de queijo com aquela erva do Musgo.', 'Um ano de Capital e eu ainda cozinho para quarenta como se fosse o ônibus cheio. Sobra. Ninguém reclama da sobra.', 'O Seu Afonso abriu uma barraca de pastel do outro lado do rio. Salgado. Muito salgado. Eu fui lá dizer. Ele disse que o meu é apimentado. A gente almoça junto toda quinta para brigar.', 'Às vezes eu ainda faço quarenta e um pastéis. Um a mais. Era o do Seu Jorge. Eu como em pé, na garagem, olhando a vaga.', 'Fala para a Lume que guardei o de goiabada para ela. O de goiabada não vai para a vitrine. É lei. A Neide escreveu.'],
  madamePavio: ['Bem-vinda, majestade de tampa. E NÃO, eu não sou desses Pavios. — Um ano e ainda me perguntam. Eu respondo com elegância.', 'Agora a cidade tem poste de pedra-luz. Bonito. Frio. Eu continuo acesa por princípio.', 'O Seu Osvaldo me convidou para ver o bonde novo. Fomos. Ele segurou a minha mão para eu subir. Eu não precisava. Eu deixei.', 'De noite eu vou para a garagem. Está vazia, mas alguém tem que iluminar. Eu ilumino melhor que farol. Eu ilumino melhor que o 31 iluminava, e olha que ele tinha dois.'],
  ofelia: ['Cartório da Ofélia, VÁLIDO EM QUALQUER MUNDO. Inclusive neste. Principalmente neste.', 'Eu registrei mil e duzentos nomes este ano. Cada um com a letra mais bonita que eu tenho. Nome bem escrito dura mais.', 'De noite eu sento na vaga do 31, no lugar onde era a minha janela. O ônibus foi. O lugar ficou. Fantasma é bicho de costume.', 'A Regência de Auren mandou um papel pedindo "comprovante de existência" da nação. Eu carimbei VÁLIDO e mandei de volta. Com uma flor do Musgo.'],
  musgo: ['* O Musgo te oferece um tomate. Ele é perfeito. Você não sabe o que fazer com um tomate perfeito.', '* O Musgo aponta para a estufa, depois para a horta, depois para a cidade inteira. Você entende "tudo isso cresceu". Pode ser "vai chover". Os dois.', '* Um passarinho pousa na cabeça do Musgo. Ele para de trabalhar até o passarinho ir embora. Demora meia hora. Ele não liga.'],
  cidaGata: ['Miau. — Brincadeira, querido. Eu sei de TUDO. Agora a cidade é grande e eu sei de tudo do mesmo jeito. Dá mais trabalho.', 'O teto do 31 foi embora pela Porta. Que falta de consideração. Agora eu durmo no telhado da garagem. É mais baixo. É meu.', 'A Neide anda com o caderno de leis debaixo do braço. Tem uma lei sobre mim. Número sessenta e um: "a gata dorme onde quiser". Eu ditei.']
};
const FOFOCA4 = ['Fofoca: o embaixador da Coroa pediu PASTEL escondido. Duas vezes. Pagou com moeda de ouro e pediu segredo. Eu não prometi nada.', 'Fofoca: o Otávio fica no Observatório até de madrugada. Não é estrela que ele olha. É a janela da Casa do Baú. Para ver se vocês estão bem. Que fofo. Que esquisito.', 'Fofoca: tem gente nas Vilas dizendo que viu um lobo de pé conversando com uma criança. Eu acho que é o Caio. Eu acho que é sempre o Caio.', 'Fofoca: o Seu Valdir ensaia os passos sozinho no coreto de madrugada. Para não pisar no pé da Marlene. Ele pisa assim mesmo.', 'Fofoca: o bonde passou do ponto três vezes ontem. O motorneiro estava olhando a Madame Pavio. Ela sabe. Ela gosta.'];
const FALA_MARL4 = ['Um, dois, três. — Na Capital o chão é de pedra. Pedra é ótimo para valsa. Pedra não reclama.', 'Cinquenta e três anos de casada. Ele ainda pisa no meu pé. Eu ainda deixo.', 'A criançada da cidade vem para a aula de manhã. Doze agora. E a galinha. A galinha não perde uma.', 'Você e a Lume dançaram mal na festa de um ano. Bonito, mas mal. Aparece de manhã que eu conserto.'];
const FALA_VALD4 = ['Cabo Valdir, às ordens. — Aposentado. Às ordens assim mesmo.', 'O Vô Quirino conta da guerra dele, eu conto da minha. Nenhum dos dois lembra direito. A gente concorda em tudo.', 'O casco ficou de calço no coreto. De vez em quando eu durmo encostado nele. Saudade de ser jabuti? Não. Saudade de dormir doze horas.', 'Ensaio sozinho de madrugada. Não conta para ela.'];

// ---------- as funções ----------
const ABRE4 = { ozorio: [5, 17, 'A Pastelaria abre às cinco da manhã e fecha às cinco da tarde.'], ofelia: [9, 17, 'O Cartório abre às nove e fecha às cinco da tarde.'], madamePavio: [7, 18, 'A Loja abre às sete e fecha às seis da tarde.'] };
const aberto4 = k => { const A = ABRE4[k], h = hora4h(); return !A || (h >= A[0] && h < A[1]); };
async function fala31_4(k) { const L = FALA31_4[k], i = (G.flags['f31_' + k] = ((G.flags['f31_' + k] || 0) + 1)) % L.length; await say(L[i], k === 'musgo' ? 'n' : k); }
async function colheitaMusgo4() { const d = dia5(); if (G.flags.colhDia4 === d) return;
  const ops = [{ label: 'Erva de cura', d: '+1 Frasco de Âmbar.' }, { label: 'A flor azul', d: '+1 Inspiração (máximo 4).' }, { label: 'Agora não', d: '' }];
  const i = await list({ x: -OXW() + Math.max(6, (W - 170) / 2), y: 60, w: 170, title: 'Colheita do Musgo', items: ops, desc: n => ops[n].d, descY: 196 }); if (i < 0 || i === 2) return;
  G.flags.colhDia4 = d; if (i === 0) itens3().frasco = (itens3().frasco || 0) + 1; else G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); sfx('item');
  await say(i === 0 ? '* O Musgo arranca um maço de erva com a raiz, sacode a terra e põe na sua mão. Cheira a chuva. [+1 Frasco de Âmbar]' : '* A flor azul que ninguém do reino conhece. O Musgo prende atrás da sua fechadura. A Lume vai perguntar quem te deu flor. [+1 Inspiração]'); }
async function fofocaCida4() { const H = histT4_4(), i = (G.flags.fofoca4 = ((G.flags.fofoca4 || 0) + 1)) % FOFOCA4.length; await say(FOFOCA4[i], 'cidaGata');
  if (H && H.nm) await say('E psiu: "' + H.nm + '". ' + (H.onde ? 'É em ' + H.onde + '. ' : '') + 'Não fui eu que te contei.', 'cidaGata'); }
async function baile4() { const dia = dia5(), vH = (() => { try { return herCoreto19().valdirH; } catch (e) { return false; } })();
  if (G.flags.baileDia19 === dia) { await say('Hoje já teve baile. Amanhã tem de novo. Sábado é todo dia agora.', vH ? 'valdir' : 'marlene'); return; }
  G.flags.baileDia19 = dia; G.valsa19 = 3; await fadeOut(14);
  V.scene = 'card3'; const p = cartao3(['Baile no coreto', 'um, dois, três; um, dois, três'], { n: 160 }); await fadeIn(10); await p; await fadeOut(10);
  await say('* A Praça do Coreto enche. O bonde para de propósito. As luzinhas acendem no tempo da música, e a Capital inteira dança: guarda, estivador, embaixador, criança. ' + (vH ? 'O Seu Valdir conduz a Lume. A Dona Marlene conduz você, e não aceita desculpa.' : 'A Dona Marlene conduz a Lume, e depois você, e não aceita desculpa.'));
  try { if (temBeijo3()) await say('* Na última valsa, a Lume vem buscar você. Ela não pergunta. Ela nunca pergunta.'); } catch (e) { }
  sfx('heal'); await say('[BAILE NO CORETO: nas próximas 3 lutas, o grupo começa em VELA (o primeiro golpe em cada um sai pela metade).]', 'sis'); }
async function casal4(k) { const vald = k === 'valdir19', quem = vald ? 'valdir' : 'marlene';
  const r = await choose('* ' + (vald ? 'O Seu Valdir ajeita o bigode.' : 'A Dona Marlene te olha por cima dos óculos.'), ['Baile no coreto', 'Conversar', 'Até mais'], quem, 2);
  if (r === 0) return baile4();
  if (r === 1) { const L = vald ? FALA_VALD4 : FALA_MARL4, i = (G.flags['fc4' + k] = ((G.flags['fc4' + k] || 0) + 1)) % L.length; await say(L[i], quem); } }
function garagem31Art4(noite) {
  const tiago = G.flags.c10Tiago === 'ficou', k = 'gar31' + (noite ? 'N' : '') + (tiago ? 'T' : ''); if (A3[k]) return A3[k];
  const c = mk(144, 62), g = c.getContext('2d'), R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  R(4, 14, 136, 44, '#2a2228'); for (let y = 14; y < 58; y += 4) R(4, y, 136, 1, '#342a30');   // fundo de tábua
  R(8, 18, 34, 20, '#1e3a5a'); R(8, 18, 34, 1, '#6a4a2a'); for (let i = 0; i < 5; i++) R(10, 21 + i * 3, 10 + (i * 7) % 18, 1, '#c8e0f0');   // as PLANTAS do 31 na parede (papel azul)
  g.strokeStyle = '#c8e0f0'; g.beginPath(); g.arc(30, 32, 3, 0, 7); g.moveTo(24, 29); g.lineTo(38, 29); g.stroke(); R(44, 20, 12, 15, '#e8dcc0'); R(46, 23, 8, 1, '#5a5a6a'); R(46, 26, 6, 1, '#5a5a6a'); R(46, 29, 7, 1, '#5a5a6a');
  g.fillStyle = '#e8c040'; g.font = 'bold 14px monospace'; g.textAlign = 'center'; g.fillText('31', 72, 32);   // o 31 pintado
  R(4, 54, 136, 4, '#5a5458'); g.fillStyle = 'rgba(10,8,12,0.75)'; g.beginPath(); g.ellipse(46, 55, 22, 3, 0, 0, 7); g.fill(); R(22, 55, 20, 1, '#1a1418'); R(52, 55, 20, 1, '#1a1418');   // a vaga: mancha de óleo e pneu
  // o PROTÓTIPO do reino: chassi de madeira e ferro, rodas de seiva, um motor de pedra-luz aceso
  R(86, 44, 46, 3, '#6a5a4a'); for (const x of [86, 108, 129]) R(x, 32, 3, 12, '#8a6a44'); R(86, 32, 46, 2, '#8a6a44'); R(92, 38, 12, 6, '#4a4a54'); R(95, 40, 6, 2, noite ? '#bfe8ff' : '#8fd0e8');
  for (const x of [92, 126]) { g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(x, 51, 5, 0, 7); g.fill(); g.fillStyle = '#5a5a5a'; g.beginPath(); g.arc(x, 51, 2, 0, 7); g.fill(); }
  R(112, 36, 10, 6, '#c8c0a8'); g.fillStyle = '#3a3a3a'; g.font = 'bold 6px monospace'; g.fillText('P-1', 117, 41);
  for (const x of [2, 70, 138]) R(x, 12, 4, 46, '#6a4a2a');
  for (let i = 0; i < 9; i++) { R(i * 16, 2 + (i % 2), 16, 12, i % 2 ? '#8a3a2a' : '#9a4a32'); R(i * 16, 2 + (i % 2), 16, 2, '#b85a3a'); } R(0, 12, 144, 2, '#5a2a1a');
  if (noite) { g.fillStyle = 'rgba(255,200,120,0.16)'; g.fillRect(6, 16, 132, 40); }
  return A3[k] = c;
}
async function onibus4() {
  const tiago = G.flags.c10Tiago === 'ficou';
  if (!G.flags.garagem4) { G.flags.garagem4 = 1;
    await say('* A Garagem do 31. Vazia. O 31 foi pela Porta com o Seu Jorge, cheio de gente com nome, e não voltou. Ninguém esperava que voltasse.');
    await say('* Ficou a vaga do tamanho dele: uma mancha de óleo no chão, duas marcas de pneu e o "31" pintado na parede. Ninguém deixa parar nada ali.');
    await say('* Mas ficou mais coisa. Na parede, em papel azul, AS PLANTAS DO 31: um ano de desenho do Seu Osvaldo e do Zacarias, que mediram cada parafuso antes do ônibus ir embora. E do lado da vaga, um chassi de madeira e ferro, de rodas de seiva e um motor de pedra-luz aceso: o P-1.' + (tiago ? ' O Tiago passa aqui toda tarde dar palpite. Ele é o único do reino que já andou de ônibus todo dia.' : '')); }
  for (;;) { const d = dia5(), ops = [
    { k: 'radio', label: 'Ligar o rádio', d: 'O rádio do 31: o Seu Jorge arrancou do painel e deixou de presente.' + (G.flags.radioDia5 === d ? ' (já ouviu hoje)' : ' (1ª vez no dia: +1 Inspiração)') },
    { k: 'plantas', label: 'As plantas do 31', d: 'O que o reino aprendeu com o ônibus, e o que vem agora.' },
    { k: 'p1', label: 'O protótipo (P-1)', d: 'A primeira coisa que anda sozinha feita neste mundo.' },
    { k: 'vaga', label: 'Olhar a vaga', d: 'O lugar do 31.' },
    { k: 'sair', label: 'Sair', d: '' }];
    const i = await list({ x: -OXW() + Math.max(6, (W - 190) / 2), y: 50, w: 190, title: 'A Garagem do 31', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 }); const k = i < 0 ? 'sair' : ops[i].k;
    if (k === 'sair') break;
    if (k === 'radio') { const L = ['* Chiado, e então um violão. Os da Rua do 31 vão chegando, um por um, e sentam no chão da garagem, em volta da vaga. Ninguém fala. Todo mundo fica quieto, junto.', '* A Ofélia, sentada no lugar onde era a janela dela, mexe os lábios na letra. Ela sabe a letra. Ela sempre soube.', G.flags.c10Tiago === 'foi' ? '* No meio do chiado, numa estação que não existe: uma buzina, duas. E uma voz de cobrador anunciando o ponto. Todo mundo finge que não ouviu. Todo mundo ouviu.' : '* Uma música lenta. A Madame Pavio fecha os olhos e a chama dela fica mais baixa e mais azul.'];
      await say(L[(G.flags.radioN5 = (G.flags.radioN5 || 0) + 1) % L.length]);
      if (G.flags.radioDia5 !== d) { G.flags.radioDia5 = d; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); await say('[+1 Inspiração.]', 'sis'); } }
    if (k === 'plantas') { const F = G.flags, L = [
      '* Folha 1, "LUZ SEM FOGO": os faróis do 31. Virou o poste de pedra-luz que acende a Capital inteira. Na margem, a letra do Seu Osvaldo: "a gente copiou mal e deu certo".',
      '* Folha 2, "A RODA QUE AFUNDA": o pneu. O Zacarias passou três meses apertando roda. Virou a roda de seiva do bonde. "Não é borracha. Ninguém sabe o que é borracha. É seiva cozida, e funciona."',
      '* Folha 3, "A VOZ QUE CANTA SOZINHA": o rádio, desmontado em quarenta pedaços e montado de novo. Ainda não fala com ninguém. Ainda.',
      '* Folha 4, "O MOTOR": a maior folha, e a mais riscada. Um coração de pedra-luz no lugar do fogo. Embaixo, sublinhado três vezes: "SEM CAVALO. SEM GENTE PUXANDO. SEM PAVIO."',
      '* Folha 5, em branco, só com um título a lápis: "O QUE VEM DEPOIS DO BONDE". E uma lista: "estrada até o porto · carroça sem cavalo · ponte que levanta · um 32 nosso". O "32" foi apagado e escrito de novo, mais forte.'];
      await say(L[(F.plantas4 = ((F.plantas4 || 0) + 1)) % L.length]); if (!F.plantasT4) { F.plantasT4 = 1; await say('Um ano copiando um ônibus que não está mais aqui. — Majestade, o 31 foi embora, mas ensinou. E coisa ensinada não vai embora pela porta.', 'osvaldo4'); } }
    if (k === 'p1') { const L = ['* O P-1 anda três metros, sozinho, e para. O Seu Osvaldo aplaude como se fosse o fim do mundo. O Zacarias anota: "três metros".', '* O motor de pedra-luz zune baixinho. A Dona Cida dorme em cima dele: é quente. Ninguém tem coragem de tirar.', '* Uma plaquinha no chassi: "PROTÓTIPO 1 DO REINO. NÃO É O 31. É NOSSO."'];
      await say(L[(G.flags.p1_4 = ((G.flags.p1_4 || 0) + 1)) % L.length]); }
    if (k === 'vaga') { const L = ['* A mancha de óleo tem o formato exato do motor. O Musgo plantou uma flor no canto da vaga. Ninguém arrancou.', '* Alguém escreveu a giz na parede, embaixo do 31: "BOA VIAGEM, SEU JORGE". Cada um que passa reforça o giz.', '* Você fica parado no meio da vaga. Ela é maior que você. Ela vai ser sempre maior que você.'];
      await say(L[(G.flags.vaga4 = (G.flags.vaga4 || 0) + 1) % L.length]); } }
}
{ const _op31 = opsReino4; opsReino4 = function () { const L = _op31.apply(this, arguments);
  L.push({ k: 'pastel4', label: 'A Pastelaria do Seu Ozório', d: 'Refeição do dia: 3 lutas mais fortes.' }, { k: 'cartorio4', label: 'O Cartório da Ofélia', d: '2 tintas por 30 cobres, 1x por dia.' },
    { k: 'lojaPavio4', label: 'A Loja da Madame Pavio', d: 'Frascos, tintas, a Vela de Âmbar.' }, { k: 'onibus4', label: 'A Garagem do 31', d: 'A vaga do 31, as plantas e o protótipo do reino.' }, { k: 'estufa4', label: 'A estufa do Musgo', d: 'Verão o ano inteiro.' });
  for (const k of DO31_4.concat(['marlene19', 'valdir19'])) L.push({ k: 'srv4_' + k, label: (WHO[k === 'marlene19' ? 'marlene' : k === 'valdir19' ? 'valdir' : k] || { name: () => k }).name(), d: '' });
  return L; }; }
{ const _us31 = usarReino4; usarReino4 = async function (k) {
  if (k === 'pastel4' || k === 'cartorio4' || k === 'lojaPavio4') { const q = { pastel4: 'ozorio', cartorio4: 'ofelia', lojaPavio4: 'madamePavio' }[k];
    if (!tem31_4(q)) return say('* A porta está fechada. Ninguém mora aqui ainda.');
    if (!aberto4(q)) return say('* Fechado. Na porta, um papel: "' + ABRE4[q][2] + '"');
    if (k === 'pastel4') await say('* Cheiro de pastel e café passado no pano. Um cartaz à mão: "PASTEL DO 31: vento, carne, queijo, goiabada (NÃO É PARA VENDER)".');
    if (k === 'cartorio4') await say('* Papel até o teto, uma pena nova e um carimbo: "VÁLIDO EM QUALQUER MUNDO".');
    return SERV5[q](); }
  if (k === 'onibus4') return onibus4();
  if (k === 'estufa4') return say(hora4h() >= 18 || hora4h() < 6 ? '* Dentro da estufa é verão o ano inteiro. O Musgo dorme encostado na parede de vidro, com um passarinho no ombro.' : '* Dentro da estufa é verão o ano inteiro: tomate, ervas, e a flor azul que ninguém do reino conhece.');
  if (k.startsWith('srv4_') && FALA31_4[k.slice(5)]) { const q = k.slice(5);
    if (q === 'marlene19' || q === 'valdir19') return casal4(q);
    if (q === 'cidaGata') { await fala31_4(q); return fofocaCida4(); }
    if (q === 'musgo') { await fala31_4(q); return colheitaMusgo4(); }
    await fala31_4(q); if (aberto4(q) && SERV5[q]) return SERV5[q](); return; }
  return _us31.apply(this, arguments); }; }
