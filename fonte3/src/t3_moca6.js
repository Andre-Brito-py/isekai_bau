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
//  - ÂMBAR CHEIO (100) agora aparece no menu de QUALQUER um do grupo (a voz alcança todos) e não gasta a vez:
//      ECO DE PÁGINA · LEITURA TOTAL · AJUSTE FINO (os três da T2) + os dois novos da grade:
//      ROTA CALCULADA: quem está agindo ganha +3 passos e anda sem TRAVAR nesta vez.
//      DADO CORRIGIDO: o próximo dado desta vez não sai abaixo de 15 (e com vantagem: rola dois, fica o maior).
//  - AVALIAR = A LEITURA DELA: escolhe alguém e ela lê; inimigo lido fica LIDO de vez (gasta 1 de ação só na primeira
//    leitura de cada inimigo). A ficha mostra vida, escudo, passos, fraquezas, resistências, estados, A MIRA e os GOLPES
//    com o tipo de defesa de cada um (anel, desvio, sequência, agarrão), mais um comentário dela.
//  - PM: só a PRIMEIRA luta da T3 começa com a mana cheia; as outras seguem com a mana de antes (descansar enche).

// ---------- PM entre as lutas ----------
{ const _a6p = arena3; arena3 = function (cfg) {
  const p = _a6p.apply(this, arguments), A = AR;
  if (A) { const primeira = !G.flags.mpPrimeira6; G.flags.mpPrimeira6 = true;
    for (const u of A.u) if (u.lado === 'p' && !u.invocada) { const m = (G.grupo3 || []).find(q => q.id === u.id); if (!primeira && m && m.mp != null && m.mp < (m.mmp || 0)) u.mp = clamp(m.mp, 0, u.mmp); } }
  if (A && p && p.then) p.then(() => { for (const u of A.u) if (u.lado === 'p' && !u.invocada) { const m = (G.grupo3 || []).find(q => q.id === u.id); if (m) m.mp = Math.max(0, Math.round(u.mp)) >= (u.mmp || 0) ? m.mmp : Math.max(0, Math.round(u.mp)); } });
  if (A) { A.ambar = mocaT3() ? Math.max(A.ambar || 0, 25) : 0; A.falaMoca = null; A._mocaCd = {}; }
  return p;
}; }

// ---------- ela fala (rosto + frase, sem parar a luta) ----------
function falaMoca6(s, chave, cd = 600) {
  if (!AR || !mocaT3()) return; const C = AR._mocaCd || (AR._mocaCd = {}); if (chave && C[chave] && AR.tk - C[chave] < cd) return; if (chave) C[chave] = AR.tk;
  AR.falaMoca = { s, t: 0 }; sfx('blipTri', 1320);
}
{ const _dh = desenhaHud6; desenhaHud6 = function () {
  _dh.apply(this, arguments);
  const F = AR.falaMoca, topo = UI.stack[UI.stack.length - 1], livre = !topo || (topo.o && topo.o.batalha6); if (F && !livre) F.t = Math.min(F.t, 20); if (F && livre) { F.t++; const al = F.t < 8 ? F.t / 8 : F.t > 170 ? Math.max(0, (190 - F.t) / 20) : 1; if (F.t > 190) AR.falaMoca = null; else {
    const cx = cartoes6() ? (88 + W - 76) / 2 : W / 2, txw = Math.min(W - 180, lineW(rich(F.s)) + 12), w = txw + 30, x = Math.round(cx - w / 2), y = 54;
    bx.globalAlpha = al; box(x, y, w, 26, { fill: 'rgba(36,24,10,0.94)', edge: '#ffd890' }); const P = WHO.sis.portrait(); if (P) bx.drawImage(P, x + 3, y + 3, 20, 20); bx.globalAlpha = 1;
    const cols = Math.floor((txw - 6) / 6), L = wrapRich(rich(F.s, '#ffe8b0'), cols).slice(0, 2); L.forEach((ln, i) => TQ.push({ chars: ln, x: (x + 27 + TXO.x) / TXZ, y: (y + (L.length > 1 ? 2 : 7) + i * 11 + TXO.y) / TXZ, n: 1e9, sz: 1 / TXZ, alpha: al }));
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
{ const _amb6 = ambar3; ambar3 = function (n) { const a0 = AR ? AR.ambar || 0 : 0; _amb6.apply(this, arguments); if (AR && a0 < 100 && (AR.ambar || 0) >= 100) falaMoca6('Âmbar cheio. Me chama, em qualquer um de vocês.', 'cheio', 300); }; }
{ const _dn6m = dano; dano = function (u, d) { const vivo = u && u.hp > 0; const r = _dn6m.apply(this, arguments);
  if (u && vivo && u.hp <= 0 && u.lado === 'e') ambar3(8);
  if (u && u.id === 'bau' && u.lado === 'p' && u.hp > 0 && u.hp < u.mhp * 0.3) falaMoca6('Você está quebrando. Recua, guarda, bebe alguma coisa. Por mim.', 'baixo', 900);
  return r; }; }

// ---------- ÂMBAR no menu de todo mundo ----------
{ const _ow6m = openWin; openWin = function (w) {
  if (w && w.type === 'list' && w.o && w.o.batalha6 && mocaT3() && !w.o.items.some(i => i.k === 'ambar') && !w.o.batalha6.invocada) {
    const it = w.o.items, i = Math.max(0, it.findIndex(q => q.k === 'item'));
    it.splice(i, 0, { k: 'ambar', label: 'Âmbar', right: Math.floor(AR.ambar || 0) + '/100', disabled: (AR.ambar || 0) < 100, d: 'A Voz de Âmbar (' + G.nomeMoca + ') age por você, sem gastar a vez. Enche com golpes, páginas, dano, dado 20 e inimigo derrubado.' });
  }
  if (w && w.type === 'list' && w.o && w.o.batalha6) { const a = w.o.items.find(q => q.k === 'ambar'); if (a) a.d = 'A Voz de Âmbar (' + G.nomeMoca + ') age por você, sem gastar a vez: Eco de Página, Leitura Total, Ajuste Fino, Rota Calculada, Dado Corrigido. PASSIVAS: páginas -20% PM; 1 vez por luta quem cairia fica com 1; avisa golpe preparado; inimigo LIDO mostra a MIRA.'; const l = w.o.items.find(q => q.k === 'ler'); if (l) { l.label = 'Avaliar (' + G.nomeMoca + ')'; l.d = G.nomeMoca + ' lê alguém: vida, escudo, fraquezas, resistências, estados, a MIRA e os golpes (com o tipo de defesa). Inimigo lido fica LIDO de vez; a primeira leitura de cada inimigo custa 1 de ação.'; } }
  return _ow6m.apply(this, arguments);
}; }
// o "ler" também para quem não é o baú
{ const _ow6l = openWin; openWin = function (w) { if (w && w.type === 'list' && w.o && w.o.batalha6 && mocaT3() && !w.o.items.some(i => i.k === 'ler') && !w.o.batalha6.invocada) { const it = w.o.items, i = Math.max(0, it.findIndex(q => q.k === 'item')); it.splice(i, 0, { k: 'ler', label: 'Avaliar (' + G.nomeMoca + ')', d: '' }); } return _ow6l.apply(this, arguments); }; }
menuAmbar3 = async function (u) {
  const pg = AR.ultPagina;
  const ops = [
    { k: 'eco', label: 'Eco de Página', d: '[Eu relanço a última página. De graça. Com gosto.] Repete o último círculo do grupo, inteiro, sem gastar ação nem PM.', disabled: !pg },
    { k: 'leitura', label: 'Leitura Total', d: '[Eu leio todo mundo.] Todos os inimigos ficam LIDOS (mira à mostra) e QUEBRADOS (-30 em tudo) por 2.' },
    { k: 'ajuste', label: 'Ajuste Fino', d: '[Eu corrijo vocês.] O grupo perde os estados ruins e cura 15%. E o próximo círculo ignora visão e alcança +1.' },
    { k: 'rota', label: 'Rota Calculada', d: '[Eu faço a conta do caminho.] ' + u.nome + ' ganha +3 passos agora e anda sem TRAVAR nesta vez.' },
    { k: 'dado', label: 'Dado Corrigido', d: '[Deixa que eu jogo.] O próximo dado de ' + u.nome + ' nesta vez rola duas vezes, fica o maior, e não sai abaixo de 15.' }];
  const i = await list({ x: mx3(u), y: 46, w: 150, title: 'Âmbar · ' + G.nomeMoca + ' (não gasta a vez)', items: ops, desc: n => ops[n].d, descY: 196 });
  if (i < 0 || ops[i].disabled) return;
  const k = ops[i].k;
  if (k === 'rota') { AR.ambar = 0; sfx('rune'); u.ps += 3; u.semTravar6 = true; num(u, '+3 PASSOS', '#ffd890'); falaMoca6('Por aqui. Depois por ali. Não, por ali não. Por aqui.', 'rota', 0); return; }
  if (k === 'dado') { AR.ambar = 0; sfx('rune'); AR.dadoFix6 = u; num(u, 'DADO CORRIGIDO', '#ffd890'); falaMoca6('O próximo é meu.', 'dado', 0); return; }
  // os três da T2: usa a versão de antes (ela zera a barra)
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
{ const _pv6 = proximaVez; proximaVez = async function () { if (AR && AR.vez) AR.vez.semTravar6 = false; if (AR) AR.dadoFix6 = null; return _pv6.apply(this, arguments); }; }

// ---------- AVALIAR = a leitura dela ----------
const DEF_NM6 = { anel: 'anel', desvio: 'desvio', seq: 'sequência', agarrao: 'agarrão' };
analisar3 = async function (u) {
  const c = await escolherCasa(u, (x, y) => !!unidadeEm(x, y), '#ffd890'); if (!c) return;
  const o = unidadeEm(c.x, c.y);
  if (o.lado === 'e' && !o.st.revelado) { if (u.ap < 1) { falaMoca6('Sem ação nem para eu ler. Próxima vez.', 'semac', 0); return; } u.ap -= 1; o.st.revelado = 99; AR.fx.push({ k: 'sigilo', x: cxu(o), y: cyu(o) - 14, c: '#ffd890', t: 0 }); sfx('rune'); num(o, 'LIDO', '#ffd890'); await wait(12); }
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
