// ================= T3: VÃO + ÂMBAR = MAGIA DO TEMPO (v15) =================
// Pedido do usuário: "misturando Vão com Âmbar dá magias de Tempo; tem bastante potencial (duas coisas muito fortes, e o âmbar
// é tão importante na história): crie magias que, dependendo de como são montadas, criam distorções temporais diferentes
// (parar o tempo numa área, voltar o tempo de uma área ou alvo...)".
// A fusão Âmbar + Vão continua se chamando BOLSO DO TEMPO no selo, mas o que ela FAZ depende dos SINAIS da página:
//   Dardo    BOLSO DO TEMPO        o alvo fica PARADO NO TEMPO (perde a próxima vez)
//   Coro     MINUTO PARADO         todo inimigo em volta de você: PARADO NO TEMPO (75%) — a área fica cor de âmbar
//   Onda     CORRENTEZA DO TEMPO   quem a onda atravessa vai para o FIM da fila e fica LENTO
//   Véu      VOLTAR O PONTEIRO     o aliado VOLTA a como estava no começo da rodada: vida, lugar e sem os maus estados
//   Corrente PRESSA ROUBADA        os alvos vão para o fim da fila e você ganha +2 AÇ por alvo (máx. +4)
//   Âncora   REBOBINAR             o inimigo volta para onde estava no começo da rodada, PERDE a cura e as proteções que
//                                  ganhou desde então, e pode ficar PARADO (40%)
//   Mina     ARMADILHA DE AMPULHETA quem pisa fica PARADO NO TEMPO
//   Chave    ADIANTAR O RELÓGIO    os maus estados do alvo duram +2 e as proteções dele acabam AGORA
// Chefes resistem a PARADO (a chance cai, como nos outros estados). Marca Eco repete na rodada seguinte, como sempre.
EST3.parado = { nm: 'Parado no Tempo', c: '#ffc860', d: 'Perde a vez: o tempo dele parou.' };
const TEMPO15 = { dardo: 'Bolso do Tempo', coro: 'Minuto Parado', onda: 'Correnteza do Tempo', veu: 'Voltar o Ponteiro', corrente: 'Pressa Roubada', ancora: 'Rebobinar', mina: 'Armadilha de Ampulheta', chave: 'Adiantar o Relógio' };
const ehTempo15 = p => p && p.e2 && [p.e1, p.e2].sort().join('+') === 'ambar+vao';
FUS8['ambar+vao'] = { nm: 'Bolso do Tempo', d: 'MAGIA DO TEMPO: o efeito muda com os sinais (Dardo para, Coro para a área, Onda atrasa, Véu volta o ponteiro de um aliado, Corrente rouba a pressa, Âncora rebobina, Mina prende, Chave adianta o relógio)' };
{ const _nf = nomeFus8; nomeFus8 = function (p) { return ehTempo15(p) ? (TEMPO15[p.f] || 'Bolso do Tempo') : _nf.apply(this, arguments); }; }
{ const _dp = descPagina3; descPagina3 = function (p) { const s = _dp.apply(this, arguments); if (!ehTempo15(p)) return s;
  const D = { dardo: 'o alvo fica PARADO NO TEMPO (perde a próxima vez)', coro: 'inimigos em volta de você: PARADOS NO TEMPO (75%)', onda: 'quem a onda atravessa vai para o fim da fila e fica LENTO', veu: 'o aliado VOLTA a como estava no começo da rodada (vida, lugar, sem maus estados)', corrente: 'os alvos vão para o fim da fila e você ganha +2 AÇ por alvo (máx. +4)', ancora: 'o inimigo VOLTA para onde estava no começo da rodada e perde a cura e as proteções que ganhou; pode PARAR (40%)', mina: 'quem pisa fica PARADO NO TEMPO', chave: 'os maus estados do alvo duram +2 e as proteções dele acabam agora' }[p.f];
  return s + ' MAGIA DO TEMPO (' + TEMPO15[p.f] + '): ' + D + '.'; }; }
// ---------- a fotografia do começo da rodada (para voltar o tempo) ----------
{ const _nr = novaRodada; novaRodada = function () { if (AR) for (const u of AR.u) if (u.hp > 0) u.snap15 = { hp: u.hp, x: u.x, y: u.y, st: Object.assign({}, u.st) }; return _nr.apply(this, arguments); }; }
// ---------- PARADO NO TEMPO: perde a vez ----------
{ const _pv = proximaVez; proximaVez = async function () {
  if (AR && !AR.fimFeito) { while (AR.fila.length && AR.fila[0].hp <= 0) AR.fila.shift(); const u = AR.fila[0];
    if (u && u.st.parado > 0) { u.st.parado--; AR.fila.shift(); AR.vez = u; falaArena(u.nome + ': o tempo dele está parado.'); relogio15(u, 'para'); await wait(40); return proximaVez(); } }
  return _pv.apply(this, arguments); }; }
// ---------- os efeitos ----------
const POS15 = ['vela', 'reflete', 'esquiva', 'contra', 'regen', 'grito'], NEG15 = ['queimando', 'molhado', 'lento', 'congelado', 'tonto', 'sono', 'marcado', 'enraizado', 'quebrado', 'selado', 'fraco', 'praga', 'azar', 'parado'];
const paraFila15 = o => { const i = AR.fila.indexOf(o); if (i >= 0) { AR.fila.splice(i, 1); AR.fila.push(o); } };
{ const _lp = lancarPagina3; lancarPagina3 = async function (u, p, x, y) { if (AR) AR.tempo15 = ehTempo15(p) ? { p, ja: new Set(), u, ganho: 0 } : null;
  const r = await _lp.apply(this, arguments);
  if (AR && ehTempo15(p) && p.f === 'veu') for (const [a, b] of areaPagina3(u, p, x, y)) { const o = unidadeEm(a, b); if (o && o.lado === u.lado && o.hp > 0) efeitoElem3(u, o, ELX3.ambar, x, y); }
  if (AR && p && p.f !== 'mina') AR.tempo15 = null; return r; }; }
// a Mina de tempo: quando alguém pisa, o efeito é o da página da mina
{ const _cm = checarMinas3; checarMinas3 = async function (u) { const m = AR && (AR.minas || []).find(q => q.x === u.x && q.y === u.y && ehTempo15(q.p)); if (m) AR.tempo15 = { p: m.p, ja: new Set(), u: m.u, ganho: 0 }; try { return await _cm.apply(this, arguments); } finally { if (m && AR) AR.tempo15 = null; } }; }
{ const _ef = efeitoElem3; efeitoElem3 = function (u, o, E, x, y) {
  const T = AR && AR.tempo15; if (!T || !(E === ELX3.ambar || E === ELX3.vao)) return _ef.apply(this, arguments);
  if (!o || o.hp <= 0 || T.ja.has(o)) return; T.ja.add(o);
  const f = T.p.f, inimigo = o.lado !== u.lado;
  num(o, (TEMPO15[f] || 'TEMPO').toUpperCase(), '#ffc860');
  if (f === 'dardo' || f === 'mina') { if (inimigo) aplicarEst3(o, 'parado', 1, 100); relogio15(o, 'para'); }
  else if (f === 'coro') { if (inimigo) aplicarEst3(o, 'parado', 1, 75); relogio15(o, 'para'); AR.ambar15 = { x: u.x, y: u.y, r: (TAMG[T.p.t || 'm'] || TAMG.m).raio + 1, t: 0 }; }
  else if (f === 'onda') { if (inimigo) { paraFila15(o); aplicarEst3(o, 'lento', 2, 100, true); } relogio15(o, 'atrasa'); }
  else if (f === 'corrente') { if (inimigo) { paraFila15(o); if (T.ganho < 4) { T.ganho += 2; u.ap = (u.ap || 0) + 2; num(u, '+2 AÇ', '#ffc860'); } } relogio15(o, 'rouba'); }
  else if (f === 'veu') { const S = o.snap15; if (S) { if (S.hp > o.hp) { num(o, '+' + (S.hp - o.hp), '#8aff9a'); o.hp = S.hp; } if ((S.x !== o.x || S.y !== o.y) && andavel(S.x, S.y) && !unidadeEm(S.x, S.y)) { o.x = S.x; o.y = S.y; } for (const k of NEG15) if (o.st[k] && !(S.st && S.st[k])) o.st[k] = 0; } relogio15(o, 'volta'); }
  else if (f === 'ancora') { const S = o.snap15; if (S && inimigo) { if (o.hp > S.hp) { num(o, '-' + (o.hp - S.hp) + ' (cura desfeita)', '#ffc860'); o.hp = S.hp; } for (const k of POS15) if (o.st[k] && !(S.st && S.st[k])) o.st[k] = 0; if ((S.x !== o.x || S.y !== o.y) && andavel(S.x, S.y) && !unidadeEm(S.x, S.y)) { o.x = S.x; o.y = S.y; } aplicarEst3(o, 'parado', 1, 40); } relogio15(o, 'volta'); }
  else if (f === 'chave') { if (inimigo) { for (const k of NEG15) if (o.st[k] > 0) o.st[k] += 2; for (const k of POS15) o.st[k] = 0; } relogio15(o, 'adianta'); }
  else _ef.apply(this, arguments);
}; }
// ---------- o relógio de âmbar sobre o alvo (para / volta / atrasa / adianta / rouba) ----------
function relogio15(u, modo) { if (!AR) return; (AR.relogios15 = AR.relogios15 || []).push({ u, modo, t: 0 }); }
{ const _da = drawArena3; drawArena3 = function () { const r = _da.apply(this, arguments); if (!AR) return r;
  // a área do Minuto Parado fica cor de âmbar por um instante
  if (AR.ambar15) { const A = AR.ambar15; A.t++; if (A.t > 70) AR.ambar15 = null; else { bx.save(); bx.globalAlpha = 0.28 * (1 - A.t / 70); bx.fillStyle = '#ffb040';
    for (let j = -A.r; j <= A.r; j++) for (let i = -A.r; i <= A.r; i++) if (Math.abs(i) + Math.abs(j) <= A.r && dentro(A.x + i, A.y + j)) { const c = cxu({ x: A.x + i, y: A.y + j }), d = cyu({ x: A.x + i, y: A.y + j }); bx.fillRect(Math.round(c - 8), Math.round(d - 5), 16, 9); } bx.restore(); } }
  if (AR.relogios15) for (let i = AR.relogios15.length - 1; i >= 0; i--) { const R = AR.relogios15[i]; R.t++; if (R.t > 70 || !R.u) { AR.relogios15.splice(i, 1); continue; }
    const a = R.t < 8 ? R.t / 8 : R.t > 58 ? (70 - R.t) / 12 : 1, cx = Math.round(cxu(R.u)), cy = Math.round(cyu(R.u) - 48);
    bx.save(); bx.globalAlpha = a; luz3(cx, cy, 26, '#ffb040', 0.25);
    bx.fillStyle = '#3a2410'; bx.beginPath(); bx.arc(cx, cy, 10, 0, 7); bx.fill(); bx.fillStyle = '#ffd890'; bx.beginPath(); bx.arc(cx, cy, 9, 0, 7); bx.fill(); bx.fillStyle = '#ffb040'; bx.beginPath(); bx.arc(cx, cy, 7, 0, 7); bx.fill();
    bx.fillStyle = '#3a2410'; for (let k = 0; k < 12; k++) { const an = k / 12 * 6.283; bx.fillRect(Math.round(cx + Math.cos(an) * 6), Math.round(cy + Math.sin(an) * 6), 1, 1); }
    const vel = { para: 0, volta: -0.25, atrasa: 0.04, adianta: 0.35, rouba: 0.2 }[R.modo] || 0, tre = R.modo === 'para' ? Math.sin(R.t * 1.3) * 0.03 : 0;
    const aM = -1.57 + R.t * vel + tre, aH = -1.57 + R.t * vel / 12 + 1.2;
    bx.strokeStyle = '#2a1a08'; bx.lineWidth = 1; bx.beginPath(); bx.moveTo(cx, cy); bx.lineTo(cx + Math.cos(aM) * 6, cy + Math.sin(aM) * 6); bx.stroke(); bx.beginPath(); bx.moveTo(cx, cy); bx.lineTo(cx + Math.cos(aH) * 4, cy + Math.sin(aH) * 4); bx.stroke();
    if (R.modo === 'volta' && R.t % 10 < 5) { bx.fillStyle = '#ffe8a0'; bx.fillRect(cx - 14, cy - 1, 3, 1); bx.fillRect(cx - 13, cy - 2, 1, 3); }
    bx.restore(); }
  return r; }; }
// ---------- na demonstração do livro: um relógio de âmbar sobre quem é atingido ----------
{ const _dm = demo15; demo15 = function (p, x, y, w, h, t) { _dm.apply(this, arguments); if (!ehTempo15(p)) return;
  const f = t % 150; if (f < 48 || f > 110) return; bx.save(); bx.fillStyle = '#c8901a'; bx.strokeStyle = '#6a4a10'; const C = 9, cols = Math.max(7, Math.min(11, Math.floor((w - 4) / C))), gx = Math.round(x + (w - cols * C) / 2), gy = Math.round(y + (h - 5 * C) / 2) + 2;
  const pos = p.f === 'veu' ? [[1, 0]] : p.f === 'coro' ? [[1, 1], [2, 2], [1, 3]] : [[cols - 3, 2]];
  for (const [i, j] of pos) { const cx = gx + i * C + 4.5, cy = gy + j * C - 4; bx.beginPath(); bx.arc(cx, cy, 3.5, 0, 7); bx.fill(); bx.stroke(); const a = p.f === 'veu' || p.f === 'ancora' ? -t * 0.2 : p.f === 'dardo' || p.f === 'coro' || p.f === 'mina' ? -1.57 : t * 0.2; bx.beginPath(); bx.moveTo(cx, cy); bx.lineTo(cx + Math.cos(a) * 3, cy + Math.sin(a) * 3); bx.stroke(); }
  bx.restore(); }; }
