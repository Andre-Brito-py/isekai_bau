// ================= A VOZ DE ÂMBAR NA LUTA DA T3 (pedido do usuário: "na T2, a moça de âmbar tinha uma mecânica muito boa e
// habilidades, não vi isso se mantendo na T3, pode ajustar? de acordo com o novo estilo do jogo; gosto muito das mecânicas
// dela e do avaliar também, que agora é ela quem faz"). E: "nem toda luta deve começar de mana cheia, só a primeira".
// O QUE VOLTOU DA T2 (moca_skill.js, leitura2.js), adaptado para a grade:
//  - ELA FALA NA LUTA: o rosto dela aparece no alto com uma frase curta (sem parar a luta): pressentimento, golpe
//    preparado, dado 20, dado 1, âmbar cheio, baú quase caindo. Cada aviso tem razão de ser.
//  - PASSIVAS: CÁLCULO (páginas -20% PM, já existia) · PRESSENTIMENTO (1x por luta quem cairia fica com 1, já existia, agora
//    com o rosto dela) · AVISO DE GOLPE PREPARADO (quem prepara um golpe fica LIDO na hora e ela avisa) · A MIRA: todo
//    inimigo LIDO mostra em quem vai bater (olho âmbar nele, linha tracejada até o alvo, setinha no alvo) e ELE BATE MESMO
//    NESSE se puder (dá para se preparar, cobrir, guardar, tirar o alvo de lá).
//  - BARRA DE ÂMBAR começa em 25 (como na T2) e enche também com dado 20 (+10) e inimigo derrubado (+8).
//  - ÂMBAR CHEIO (100) no menu do BAÚ (só ele fala com ela) e não gasta a vez:
//      ECO DE PÁGINA · LEITURA TOTAL · AJUSTE FINO (os três da T2) + os dois novos da grade:
//      ROTA CALCULADA: quem está agindo ganha +3 passos e anda sem TRAVAR nesta vez.
//      DADO CORRIGIDO: o próximo dado desta vez não sai abaixo de 15 (e com vantagem: rola dois, fica o maior).
//  - AVALIAR (só no menu do baú) = A LEITURA DELA: escolhe alguém e ela lê; inimigo lido fica LIDO de vez (gasta 1 de ação só na primeira
//    leitura de cada inimigo). A ficha mostra vida, escudo, passos, fraquezas, resistências, estados, A MIRA e os GOLPES
//    com o tipo de defesa de cada um (anel, desvio, sequência, agarrão), mais um comentário dela.
//  - PM: só a PRIMEIRA luta da T3 começa com a mana cheia; as outras seguem com a mana de antes (descansar enche).

// ---------- PM entre as lutas ----------
{ const _a6p = arena3; arena3 = function (cfg) {
  const p = _a6p.apply(this, arguments), A = AR;
  if (A) { const primeira = !G.flags.mpPrimeira6; G.flags.mpPrimeira6 = true;
    for (const u of A.u) if (u.lado === 'p' && !u.invocada) { const m = (G.grupo3 || []).find(q => q.id === u.id); if (!primeira && m && m.mp != null && m.mp < (m.mmp || 0)) u.mp = clamp(m.mp, 0, u.mmp); } }
  if (A && p && p.then) p.then(() => { for (const u of A.u) if (u.lado === 'p' && !u.invocada) { const m = (G.grupo3 || []).find(q => q.id === u.id); if (m) m.mp = Math.max(0, Math.round(u.mp)) >= (u.mmp || 0) ? m.mmp : Math.max(0, Math.round(u.mp)); } });
  if (A) { A.ambar = mocaT3() ? Math.max(A.ambar || 0, G.flags.mocaEvo48 ? 40 : 25) : 0; A.falaMoca = null; A._mocaCd = {}; }
  return p;
}; }

// ---------- ela fala (rosto + frase, sem parar a luta) ----------
function falaMoca6(s, chave, cd = 600) {
  if (!AR || !mocaT3()) return; const C = AR._mocaCd || (AR._mocaCd = {}); if (chave && C[chave] && AR.tk - C[chave] < cd) return; if (chave) C[chave] = AR.tk;
  AR.falaMoca = { s, t: 0 }; sfx('blipTri', 1320);
}
{ const _dh = desenhaHud6; desenhaHud6 = function () {
  _dh.apply(this, arguments);
  const F = AR.falaMoca, topo = UI.stack[UI.stack.length - 1], livre = !topo || (topo.o && topo.o.batalha6 && topo.o.x + OXW() > (cartoes6() ? 88 : 4) + 80); if (F && !livre) F.t = Math.min(F.t, 20); if (F && livre) { F.t++; const fimF = 190 + Math.max(0, (F.pags || 1) - 1) * 110, al = F.t < 8 ? F.t / 8 : F.t > fimF - 20 ? Math.max(0, (fimF - F.t) / 20) : 1; if (F.t > fimF) AR.falaMoca = null; else {
    // faixa BAIXA e fixa (2 linhas, 24 px), na largura toda que sobra; frase longa vira páginas que trocam sozinhas
    const L0 = cartoes6() ? 88 : 4, R0 = Math.min(cartoes6() ? W - 76 : W - 4, topo && topo.o && topo.o.batalha6 && topo.o.x + OXW() > L0 + 80 ? topo.o.x + OXW() - 4 : 1e9), livre = R0 - L0 - 8, cx = (L0 + R0) / 2,   /* não passa por baixo do menu da luta (texto vazado) */ SZ = S >= 3 ? 0.8 : 1, txw = Math.min(livre - 26, lineW(rich(F.s), SZ) + 8), cols = Math.max(8, Math.floor((txw - 4) / (6 * SZ)));
    const Lt = wrapRich(rich(F.s, '#ffe8b0'), cols), pags = Math.ceil(Lt.length / 2), pg = Math.min(pags - 1, Math.floor(F.t / 110)), L = Lt.slice(pg * 2, pg * 2 + 2);
    F.pags = pags;
    const h = 22, w = txw + 26, x = Math.round(cx - w / 2), y = 54;
    bx.globalAlpha = al; box(x, y, w, h, { fill: 'rgba(36,24,10,0.94)', edge: '#ffd890' }); const P = WHO.sis.portrait(); if (P) { bx.save(); bx.beginPath(); bx.rect(x + 3, y + 3, 16, 16); bx.clip(); bx.drawImage(P, x + 3 - 2, y + 3 - 1, 20, 20 * P.height / P.width); bx.restore(); }
    if (pags > 1) for (let k = 0; k < pags; k++) { bx.fillStyle = k === pg ? '#ffd890' : '#5a4020'; bx.fillRect(x + w - 4 - (pags - k) * 3, y + h - 3, 2, 1); }
    bx.globalAlpha = 1;
    L.forEach((ln, i) => TQ.push({ chars: ln, x: (x + 22 + TXO.x) / TXZ, y: (y + (L.length > 1 ? 1.5 : 6) + i * 9.5 + TXO.y) / TXZ, n: 1e9, sz: SZ / TXZ, alpha: al }));
  } }
  // a MIRA dos inimigos lidos: olho âmbar no inimigo, linha tracejada até o alvo, setinha no alvo
  const t = AR.tk;
  for (const e of AR.u) { if (e.lado !== 'e' || e.hp <= 0 || !e.st.revelado || e.prep) continue; if (AR.vez !== e) e._mira = miraDe6(e); const m = e._mira; if (!m || m.hp <= 0) continue;
    const x0 = cxu(e), y0 = cyu(e) - 30, x1 = cxu(m), y1 = cyu(m) - 30;
    bx.fillStyle = '#ffd890'; bx.fillRect(x0 - 2, y0 - 1, 5, 3); bx.fillStyle = '#5a3a10'; bx.fillRect(x0, y0, 1, 1);   // o olho
    bx.globalAlpha = 0.85; const n = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / 5)); for (let i = 1; i < n; i++) if ((i + Math.floor(t / 6)) % 2) { const X = Math.round(x0 + (x1 - x0) * i / n), Y = Math.round(y0 + (y1 - y0) * i / n); bx.fillStyle = '#3a2408'; bx.fillRect(X - 1, Y - 1, 4, 4); bx.fillStyle = '#ffd890'; bx.fillRect(X, Y, 2, 2); } bx.globalAlpha = 1;
    const b = Math.floor(t / 10) % 2; bx.fillStyle = '#ffb040'; bx.fillRect(x1 - 2, y1 - 3 + b, 5, 1); bx.fillRect(x1 - 1, y1 - 2 + b, 3, 1); bx.fillRect(x1, y1 - 1 + b, 1, 1);
  }
}; }
// a mira: o mesmo peso que a IA usa para escolher o alvo (sem a parte aleatória)
function miraDe6(e) { const alvos = AR.u.filter(o => o.lado === 'p' && o.hp > 0); if (!alvos.length) return null; const peso = o => ad(o, e) + (o.invocada ? (e.chefe ? 1.5 : -1.5) : 0) + (o.hp / o.mhp) * 2 + (e.id === 'cacador' && o.id === 'bau' ? -1.5 : 0); return alvos.sort((a, b) => peso(a) - peso(b))[0]; }
// e ele BATE MESMO no alvo previsto, se algum golpe alcança
{ const _ia6 = iaTurno; iaTurno = async function (e) { AR._miraF = e && e.st && e.st.revelado && e._mira && e._mira.hp > 0 ? { e, alvo: e._mira } : null; try { return await _ia6.apply(this, arguments); } finally { if (AR) AR._miraF = null; } }; }
{ const _pm6 = podeMove3; podeMove3 = function (e, M, x, y) {
  const F = AR && AR._miraF; const ok = _pm6.apply(this, arguments);
  if (!F || F.e !== e || !ok) return ok; const a = F.alvo; if (a.x === x && a.y === y) return true;
  return !_pm6.call(this, e, M, a.x, a.y);   // se este golpe alcança o alvo previsto, só vale nele
}; }

// ---------- avisos e barra ----------
{ const _um6 = usarMove3; usarMove3 = async function (e, M, o) {
  if (M && M.prep && e.lado === 'e') { e.st.revelado = Math.max(e.st.revelado || 0, 3); falaMoca6(e.nome + ' está preparando ' + M.nm + '. Saiam das casas vermelhas. Ou quebrem ele antes.', 'prep' + e.id, 300); }
  return _um6.apply(this, arguments);
}; }
{ const _fa6 = falaArena; falaArena = function (s) { _fa6.apply(this, arguments); if (typeof s === 'string' && s.startsWith('[Eu vi chegando.]')) falaMoca6('Eu vi chegando. ' + s.slice(18) + ' Não faz isso comigo de novo.', 'press', 0); }; }
{ const _d6m = dadoAcao6; dadoAcao6 = async function (u) {
  const fix = AR && AR.dadoFix6 && AR.dadoFix6 === u && !AR.acao6;
  const r = await _d6m.apply(this, arguments);
  if (fix && AR.acao6) { const d2 = 1 + Math.floor(Math.random() * 20), d = Math.max(15, AR.acao6.d, d2); Object.assign(AR.acao6, { d }, nivelDado6(d)); const f = (AR.fx6 || []).filter(q => q.u === u).pop(); if (f) { f.d = d; f.rot = nivelDado6(d).rot || 'CORRIGIDO'; } AR.dadoFix6 = null; falaMoca6('Corrigido. ' + d + '. Agradece depois.', 'fix', 0); }
  if (r && r.d === 20) { ambar3(10); falaMoca6(['Lindo. Faz de novo.', 'Vinte. Eu anotei.', 'Isso foi bonito. Não conta pra Lume que eu disse.'][Math.floor(Math.random() * 3)], 'd20', 400); }
  if (r && r.d === 1) falaMoca6(['...Vou fingir que não vi.', 'Um. Eu não vou comentar. Já comentei.', 'Respira. O dado não sabe quem você é.'][Math.floor(Math.random() * 3)], 'd1', 400);
  return AR && AR.acao6 || r;
}; }
{ const _amb6 = ambar3; ambar3 = function (n) { const a0 = AR ? AR.ambar || 0 : 0; _amb6.apply(this, arguments); if (AR && a0 < 100 && (AR.ambar || 0) >= 100) falaMoca6('Âmbar cheio. Me chama.', 'cheio', 300); }; }
{ const _dn6m = dano; dano = function (u, d) { const vivo = u && u.hp > 0; const r = _dn6m.apply(this, arguments);
  if (u && vivo && u.hp <= 0 && u.lado === 'e') ambar3(8);
  if (u && u.id === 'bau' && u.lado === 'p' && u.hp > 0 && u.hp < u.mhp * 0.3) falaMoca6('Você está quebrando. Recua, guarda, bebe alguma coisa. Por mim.', 'baixo', 900);
  return r; }; }

// ---------- UMA opção COM O NOME DELA no menu do baú (pedido: "não vi o menu com as habilidades da moça; crie uma opção com
// o nome dela no menu para escolher as habilidades dela; e o avaliar só pode ser usado uma vez por vez do baú") ----------
// O menu do baú tem agora "<nome dela>" (com a barra de Âmbar ao lado). Dentro: AVALIAR (1 vez por vez do baú) e as 5
// habilidades de ÂMBAR (precisam da barra cheia, 100). Nada disso gasta a vez. As passivas dela aparecem na descrição.
{ const _ow6m = openWin; openWin = function (w) {
  if (w && w.type === 'list' && w.o && w.o.batalha6 && mocaT3()) { const it = w.o.items, u = w.o.batalha6, a = it.find(q => q.k === 'ambar');
    if (a) { const n = Math.floor(AR.ambar || 0), li = it.findIndex(q => q.k === 'ler'); if (li >= 0) it.splice(li, 1);
      Object.assign(a, { label: G.nomeMoca, right: (n >= 100 ? 'ÂMBAR!' : 'Âmbar ' + n), disabled: false, d: 'As habilidades de ' + G.nomeMoca + ' (não gastam a vez): Avaliar' + (u.avaliou7 ? ' (já usado nesta vez)' : '') + ' e, com o Âmbar cheio, Eco de Página, Leitura Total, Ajuste Fino, Rota Calculada' + (G.flags.mocaEvo48 ? ', Dado Corrigido e Arquivar' : ' e Dado Corrigido') + '. PASSIVAS: páginas -20% PM; 1 vez por luta quem cairia fica com 1; avisa golpe preparado; inimigo LIDO mostra a MIRA.' }); } }
  return _ow6m.apply(this, arguments);
}; }
menuAmbar3 = async function (u) {
  const pg = AR.ultPagina, cheio = (AR.ambar || 0) >= 100, n = Math.floor(AR.ambar || 0), req = cheio ? '' : '100';
  const ops = [
    { k: 'ler', label: 'Avaliar', right: u.avaliou7 ? 'usado' : '', disabled: !!u.avaliou7, d: u.avaliou7 ? 'Já avaliou nesta vez. Na próxima vez do baú, de novo.' : '[Deixa eu ler.] Escolha alguém: vida, escudo, fraquezas, resistências, estados, a MIRA e os golpes. Inimigo lido fica LIDO de vez (' + (G.flags.mocaEvo48 ? 'de graça: ela é um Arquivo' : 'a 1ª leitura de cada inimigo custa 1 de ação') + '). 1 vez por vez do baú.' },
    { k: 'eco', label: 'Eco de Página', right: req, disabled: !cheio || !pg, d: '[Eu relanço a última página. De graça. Com gosto.] Repete o último círculo do grupo, inteiro, sem gastar ação nem PM.' + (pg ? '' : ' (Ninguém lançou página ainda.)') },
    { k: 'leitura', label: 'Leitura Total', right: req, disabled: !cheio, d: '[Eu leio todo mundo.] Todos os inimigos ficam LIDOS (mira à mostra) e QUEBRADOS (-30 em tudo) por 2.' },
    { k: 'ajuste', label: 'Ajuste Fino', right: req, disabled: !cheio, d: '[Eu corrijo vocês.] O grupo perde os estados ruins e cura 15%. E o próximo círculo ignora visão e alcança +1.' },
    { k: 'rota', label: 'Rota Calculada', right: req, disabled: !cheio, d: '[Eu faço a conta do caminho.] ' + u.nome + ' ganha +3 passos agora e anda sem TRAVAR nesta vez.' },
    { k: 'dado', label: 'Dado Corrigido', right: req, disabled: !cheio, d: '[Deixa que eu jogo.] O próximo dado de ' + u.nome + ' nesta vez rola duas vezes, fica o maior, e não sai abaixo de 15.' }];
  if (G.flags.mocaEvo48) ops.push({ k: 'arquivar', label: 'Arquivar', right: req, disabled: !cheio, d: '[Isso eu guardo.] Um inimigo: o golpe PREPARADO dele vai para uma estante e não acontece; o ESCUDO cai e ele fica LENTO por 2. Em quem tem camada de âmbar, tira uma.' });
  const i = await list({ x: mx3(u), y: 46, w: 160, title: G.nomeMoca + ' · Âmbar ' + n + '/100', items: ops, desc: j => ops[j] && ops[j].d, descY: 196, allowDisabled: true });
  if (i < 0) return;
  if (ops[i].disabled) { sfx('cancel'); if (ops[i].k !== 'ler' && !cheio) falaMoca6('Ainda não. O âmbar está em ' + n + '. Me dá mais um pouco.', 'naocheio', 120); return menuAmbar3(u); }
  const k = ops[i].k;
  if (k === 'ler') { u.avaliou7 = true; await analisar3(u); return; }
  if (k === 'rota') { AR.ambar = 0; sfx('rune'); u.ps += 3; u.semTravar6 = true; num(u, '+3 PASSOS', '#ffd890'); falaMoca6('Por aqui. Depois por ali. Não, por ali não. Por aqui.', 'rota', 0); return; }
  if (k === 'arquivar') return arquivar48(u);
  if (k === 'dado') { AR.ambar = 0; sfx('rune'); AR.dadoFix6 = u; num(u, 'DADO CORRIGIDO', '#ffd890'); falaMoca6('O próximo é meu.', 'dado', 0); return; }
  AR._ambarK6 = k; return ambarT2_6(u, k);
};
async function ambarT2_6(u, k) {
  AR.ambar = 0; sfx('rune');
  if (k === 'eco') { const { p, u: q } = AR.ultPagina; falaMoca6('Página relida.', 'eco', 0); const alvo = await escolherCasa(q, (x, y) => podeLancar3(q, p, x, y), ELX3[p.e1].c); if (alvo) await lancarPagina3(q, p, alvo.x, alvo.y, 1, true); return; }
  if (k === 'leitura') { falaMoca6('Todos lidos. Os pontos fracos estão em vermelho, e eu sei em quem cada um vai bater. De nada.', 'leit', 0); for (const o of AR.u) if (o.lado === 'e' && o.hp > 0) { o.st.revelado = 99; aplicarEst3(o, 'quebrado', 2, 100, true); AR.fx.push({ k: 'sigilo', x: cxu(o), y: cyu(o) - 14, c: '#ffd890', t: 0 }); } await wait(20); return; }
  if (k === 'ajuste') { falaMoca6('Ajustado. Respira.', 'ajus', 0); AR._ajuste = true; for (const o of AR.u) if (o.lado === 'p' && o.hp > 0) { limparEst3(o); const h = Math.round(o.mhp * 0.15); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); } sfx('heal'); await wait(20); }
}
// sem travar (Rota Calculada): sair de perto de inimigo não custa nada nesta vez
{ const _tv6 = travados; travados = function (u, x, y) { return u && u.semTravar6 ? 0 : _tv6.apply(this, arguments); }; }
{ const _pv6 = proximaVez; proximaVez = async function () { if (AR && AR.vez) { AR.vez.semTravar6 = false; AR.vez.avaliou7 = false; } if (AR) AR.dadoFix6 = null; return _pv6.apply(this, arguments); }; }

// ---------- AVALIAR = a leitura dela ----------
const DEF_NM6 = { anel: 'anel', desvio: 'desvio', seq: 'sequência', agarrao: 'agarrão' };
analisar3 = async function (u) {
  const c = await escolherCasa(u, (x, y) => !!unidadeEm(x, y), '#ffd890'); if (!c) return;
  const o = unidadeEm(c.x, c.y);
  if (o.lado === 'e' && !o.st.revelado) { const cA = G.flags.mocaEvo48 ? 0 : 1; if (u.ap < cA) { falaMoca6('Sem ação nem para eu ler. Próxima vez.', 'semac', 0); return; } u.ap -= cA; o.st.revelado = 99; AR.fx.push({ k: 'sigilo', x: cxu(o), y: cyu(o) - 14, c: '#ffd890', t: 0 }); sfx('rune'); num(o, 'LIDO', '#ffd890'); await wait(12); }
  const lido = o.lado === 'p' || o.st.revelado;
  const fr = o.lado === 'e' ? ['mordida', 'corte', ...Object.keys(TIPOS3).filter(t => t !== 'fisico')].filter(t => eFraco3(o, t)).map(t => ({ mordida: 'Mordida', corte: 'Corte' })[t] || TIPOS3[t]) : [];
  const mira = o.lado === 'e' ? (o._mira = miraDe6(o)) : null;
  const L = [o.nome + '   PV ' + o.hp + '/' + o.mhp + (o.lado === 'e' ? '   ESCUDO ' + (o.esc || 0) + '/' + (o.escMax || 0) : '   PM ' + Math.floor(o.mp || 0) + '/' + (o.mmp || 0)),
    'Passos ' + (o.psMax || 3) + '  Vel ' + o.vel + '  Ten ' + o.ten + '  Des ' + o.des + '  CA ' + ca3(o),
    o.lado === 'e' ? '{y}Fraco a:{/} ' + (fr.join(', ') || 'nada') : 'Resist.: ' + (Object.keys(TIPOS3).map(t => { const r = resDe3(o, t); return r ? TIPOS3[t] + ' ' + (r > 0 ? '+' : '') + r : null; }).filter(Boolean).join(', ') || 'nenhuma'),
    o.lado === 'e' ? 'Resiste: ' + (Object.keys(TIPOS3).filter(t => resDe3(o, t) > 0).map(t => TIPOS3[t] + ' ' + resDe3(o, t)).join(', ') || 'nada') : '',
    mira ? '{o}MIRA:{/} vai em ' + mira.nome + (o.prep ? ' (agora: golpe preparado!)' : '') : '',
    o.lado === 'e' && MOVES3[o.id] ? 'Golpes: ' + MOVES3[o.id].map(M => M.nm + ' (' + (DEF_NM6[(M.def || {}).k] || '?') + (M.prep ? ', preparado' : '') + ')').join(', ') : '',
    'Estados: ' + (Object.keys(EST3).filter(k => o.st[k] && k !== 'revelado').map(k => EST3[k].nm).join(', ') || 'nenhum') + '   (chance de estado nele: ' + chanceEstado3(o, 60) + '%)'].filter(Boolean);
  const com = o.lado === 'p' ? (o.id === 'lume' ? 'Ela está bem. Eu sempre confiro. Sempre.' : o.id === 'bau' ? 'Você. Eu sei tudo de você. Literalmente.' : 'Do nosso lado. Por enquanto, gosto dela.') : o.chefe ? 'Esse é grande. Me deixa ler de novo daqui a pouco.' : fr.length ? 'Bate onde eu marquei em amarelo.' : 'Nenhum ponto fraco. Só paciência.';
  await panel(L.concat(['', '[' + com + ']']), { title: 'Leitura de ' + G.nomeMoca, x: -OXW() + (cartoes6() ? 88 : 8), y: 46, w: Math.min(W - (cartoes6() ? 96 : 16), 400) });
};
