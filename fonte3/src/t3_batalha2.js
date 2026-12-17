// ================= T3: REVISÃO PESADA DA BATALHA (v0.5) — A ALMA DA T2 NA GRADE =================
// Pedido do usuário: "faça uma revisão bem pesada na batalha, ela deve ter elementos da T2, mas nesse novo estilo de
// luta, revise isso de ponta a ponta". Bíblia da T2 (COMBATE, battle2.js) trazida para a grade:
//  - ACERTO NO TEMPO nos ataques: anel amarelo no golpe; CERTEIRO = x1.5.
//  - DEFESAS COM TIMING variadas no turno do inimigo: ANEL (perfeito x0.12 + contra-ataque + 9 Tensão; bom x0.5),
//    DESVIO (aperte a direção da seta), SEQUÊNCIA (setas em ordem; cada erro é um golpe inteiro), AGARRÃO (A sem parar).
//  - ESCUDO + FRAQUEZAS: cada inimigo tem escudo (pontos brancos); golpe no que ele é FRACO tira 1 (técnicas tiram mais).
//    Escudo zerado = QUEBRA: perde a vez, leva x2 até agir de novo e o GOLPE PREPARADO é cancelado. As fraquezas
//    aparecem ao acertar, com a Vela-guia ou com a Leitura.
//  - GOLPE PREPARADO: o inimigo marca as casas ("!" vermelho na linha do tempo e no chão) e solta na vez seguinte.
//    Dá para sair da área ou QUEBRAR o escudo dele antes.
//  - TENSÃO (barra de 4 gomos): técnicas custam Tensão (como na T2); DUPLAS custam 50; SUPER custa 100, com cena de corte.
//    Ganha batendo, apanhando e defendendo bem. As cantigas da Lume e os círculos custam PM.
//  - DUPLAS da T2: Canção-Escudo (Baú+Lume), Lança de Tampa (Baú+Rita), Lança Acesa (Lume+Rita).
//  - SUPERS: Engolir o Mundo (baú), Vão de Dentes (forma humana), Lustre de Mil Velas (Lume), Carga da Escudeira (Rita).
//  - GUARDA: encerra a vez em postura (próximo dano x0.7, janelas de defesa mais largas, +10 Tensão).
//  - FIM DA LUTA: tela de vitória com XP, subida de nível, cobres e o que caiu (e a criatura engolida).

// ---------- Tensão ----------
function tensao3(n) { if (!AR) return; const a = AR.tensao || 0; AR.tensao = clamp(a + n, 0, 100); if (Math.floor(a / 25) < Math.floor(AR.tensao / 25) && n > 0) sfx('item'); }
const CUSTO_T3 = { mordidaGulosa: 20, cuspeTralha: 25, tampaRefletora: 25, mastigar: 35, bocaVao: 55, marcaRuna: 25, reescrever: 30, passoLigeiro: 15, maoFirme: 15, golpeADois: 30,
  cancao: 30, velaGuia: 15, acordar: 15, faiscaTripla: 25, ninar: 30, coroVelas: 40, aurora: 55,
  investida: 20, escudoErguido: 15, lancaAtravessada: 30, contraGolpe: 25, grito: 30, golpePedagio: 50 };
for (const [k, t] of Object.entries(CUSTO_T3)) if (TEC3[k]) { TEC3[k].t = t; TEC3[k].pm = 0; if (!['bocaVao', 'aurora', 'golpePedagio', 'ninar'].includes(k)) delete TEC3[k].rec; }
delete TEC3.vaoDentes; // virou SUPER (100 de Tensão)
// cantigas da Lume (PM, como na T2: cantigas.js)
Object.assign(TEC3, {
  desafino: { quem: 'lume', lv: 1, nm: 'Desafino', ac: 3, pm: 10, alc: [1, 4], alvo: 'ini', cantiga: true, d: 'Cantiga: canta ERRADO de propósito. Luz leve e TONTO (teste).',
    run: async (u, o) => { TIPO3 = 'luz'; await golpe(u, o, 0.35, true, true); TIPO3 = 'fisico'; aplicarEst3(o, 'tonto', 1, 70); } },
  marcha: { quem: 'lume', lv: 1, nm: 'Marcha', ac: 3, pm: 14, alvo: 'si', cantiga: true, d: 'Cantiga: aliados a até 3 ganham +1 passo agora e Grito (+20%) por 2.',
    run: async (u) => { for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 3) { o.ps++; aplicarEst3(o, 'grito', 2, 100, true); num(o, 'MARCHA', '#ffd0f0'); } } },
  fonte: { quem: 'lume', lv: 1, nm: 'Canção da Fonte', ac: 2, pm: 6, alc: [1, 3], alvo: 'ali', cantiga: true, d: 'Cantiga: devolve 25 PM a um aliado (não a ela).',
    pode: (u, o) => o !== u, run: async (u, o) => { o.mp = Math.min(o.mmp || 999, o.mp + 25); num(o, '+25 PM', '#8fd0ff'); } },
  serenata: { quem: 'lume', lv: 1, nm: 'Serenata de Luz', ac: 4, pm: 22, alc: [2, 5], visao: true, alvo: 'ini', cantiga: true, brk: 1, d: 'Cantiga: a magia mais forte de um alvo só (luz x1.6, tira 1 escudo a mais).',
    run: async (u, o) => { TIPO3 = 'luz'; AR._brk = 1; await golpe(u, o, 1.6, true, true); AR._brk = 0; TIPO3 = 'fisico'; } }
});
// quanto cada técnica quebra de escudo além do normal (T2: brk)
Object.assign(TEC3.mastigar, { brk: 2 }); Object.assign(TEC3.investida, { brk: 1 }); Object.assign(TEC3.lancaAtravessada, { brk: 1 }); Object.assign(TEC3.golpePedagio, { brk: 3 }); Object.assign(TEC3.cuspeTralha, { brk: 1 });

// ---------- ESCUDO, FRAQUEZAS e QUEBRA ----------
const ESC3 = { cao: 3, cacador: 5, besteiro: 4 };
const FRAQ_FIS3 = { cao: ['mordida'], cacador: ['corte'], besteiro: ['mordida', 'corte'] }; // físicos (além das resistências negativas)
function tipoDoGolpe3(a, mag) { return mag ? TIPO3 : (a.id === 'bau' && !a.humano ? 'mordida' : 'corte'); }
function eFraco3(o, tipo) { if (tipo === 'mordida' || tipo === 'corte') return (FRAQ_FIS3[o.id] || []).includes(tipo) || resDe3(o, 'fisico') < 0; return resDe3(o, tipo) < 0; }
function escudoHit3(o, tipo, extra = 0) {
  if (!o || o.lado !== 'e' || o.hp <= 0 || !o.escMax || o.st.quebra) return;
  if (!eFraco3(o, tipo)) return;
  (o.conhece = o.conhece || {})[tipo] = true;
  o.esc = Math.max(0, o.esc - 1 - extra); num(o, 'FRACO!', '#ffe066'); tensao3(4);
  if (o.esc <= 0) {
    o.st.quebra = 1; o.prep = null; AR.avisos = (AR.avisos || []).filter(a => a.e !== o);
    num(o, 'QUEBRA!', '#ffffff'); sfx('crit'); shake(9); AR.hitstop = 10; falaArena(o.nome + ' QUEBROU: perde a vez e leva o dobro!'); tensao3(10);
    for (let i = 0; i < 14; i++) poeira3(cxu(o), cyu(o) - 12, 1, i % 2 ? '#ffffff' : '#c8e8ff', { v: 1.8, life: 40 });
    if (!G.flags.tutQuebra3) { G.flags.tutQuebra3 = true; AR.tutQ = true; }
  }
}
{ const _c = calc3; calc3 = function (a, d, pow, mag) { let v = _c.apply(this, arguments); if (d.st.quebra) v *= 2; if (d.st.guardaPost) { v = v * 0.7; } return Math.max(1, Math.round(v)); }; }
{ const _nu = novaUnidade; novaUnidade = function (base, lado, x, y) { const u = _nu.apply(this, arguments); if (lado === 'e' && !u.invocada) { u.escMax = u.esc = ESC3[u.id] || 3; u.recM = {}; } return u; }; }

// ---------- ACERTO NO TEMPO (ataque do jogador) e DEFESAS VARIADAS ----------
function anelAtaque3(d) {
  if (AR.auto || !d) return Promise.resolve(1);
  return new Promise(r => {
    const n = 30, w = { type: 'anelAtk', t: 0, update() { this.t++; const raio = 26 * (1 - this.t / n) + 4;
      if (btnp('a')) { closeWin(this); const ok = Math.abs(raio - 9) <= 4; if (ok) { num(d, 'CERTEIRO', '#ffe066'); sfx('crit'); tensao3(5); } r(ok ? 1.5 : 1); }
      else if (this.t >= n) { closeWin(this); r(1); } },
      draw() { const x = cxu(d) - OXW(), y = cyu(d) - 10, raio = 26 * (1 - this.t / n) + 4; bx.strokeStyle = 'rgba(255,224,102,0.5)'; bx.beginPath(); bx.arc(x, y, 9, 0, 7); bx.stroke(); bx.strokeStyle = '#ffe066'; bx.lineWidth = 2; bx.beginPath(); bx.arc(x, y, raio, 0, 7); bx.stroke(); bx.lineWidth = 1; } };
    openWin(w);
  });
}
const SETAS3 = ['left', 'right', 'up', 'down'], SIMB3 = { left: '<', right: '>', up: '^', down: 'v' };
function desenhaSeta3(x, y, k, cor) { bx.fillStyle = cor; const P = { left: [[0, 3], [3, 0], [3, 6]], right: [[6, 3], [3, 0], [3, 6]], up: [[3, 0], [0, 3], [6, 3]], down: [[3, 6], [0, 3], [6, 3]] }[k]; bx.beginPath(); bx.moveTo(x + P[0][0] * 1.5, y + P[0][1] * 1.5); for (const [a, b] of P.slice(1)) bx.lineTo(x + a * 1.5, y + b * 1.5); bx.fill(); bx.fillRect(x + (k === 'left' ? 4 : k === 'right' ? 0 : 3), y + (k === 'up' ? 4 : k === 'down' ? 0 : 3), k === 'left' || k === 'right' ? 6 : 3, k === 'up' || k === 'down' ? 6 : 3); }
function defDesvio3(d, v, folga) {
  return new Promise(r => {
    const k = SETAS3[Math.floor(Math.random() * 4)], n = Math.round(34 * folga), w = { type: 'desvio', t: 0, update() { this.t++;
      for (const s of SETAS3) if (btnp(s)) { closeWin(this); const q = s !== k ? 'erro' : this.t <= n * 0.45 ? 'perfeito' : 'bom'; fim(q); return; }
      if (btnp('a') || this.t >= n) { closeWin(this); fim('erro'); } },
      draw() { const x = cxu(d) - OXW(), y = cyu(d) - 34; box(x - 12, y - 4, 24, 20, { fill: 'rgba(9,12,22,0.9)', edge: '#8fe3ff', bw: 1 }); desenhaSeta3(x - 5, y + 1, k, this.t % 8 < 4 ? '#8fe3ff' : '#ffffff'); bx.fillStyle = '#8fe3ff'; bx.fillRect(x - 10, y + 13, Math.round(20 * (1 - this.t / n)), 2); txt('DESVIE', x, y - 12, { align: 'center', col: '#8fe3ff', shadow: true }); } };
    function fim(q) { const m = q === 'perfeito' ? 0.15 : q === 'bom' ? 0.45 : 1; posDef3(d, q); r(Math.max(1, Math.round(v * m))); }
    openWin(w);
  });
}
function defSeq3(d, v, nH = 3, folga) {
  return new Promise(r => {
    const L = Array.from({ length: nH }, () => SETAS3[Math.floor(Math.random() * 4)]), n = Math.round((22 + nH * 14) * folga); let i = 0, erros = 0;
    const w = { type: 'seq', t: 0, update() { this.t++;
      for (const s of SETAS3) if (btnp(s)) { if (s === L[i]) { sfx('select'); } else { erros++; sfx('cancel'); } i++; if (i >= nH) { closeWin(this); fim(); } return; }
      if (this.t >= n) { erros += nH - i; closeWin(this); fim(); } },
      draw() { const x = cxu(d) - OXW() - nH * 7, y = cyu(d) - 36; box(x - 4, y - 4, nH * 14 + 8, 20, { fill: 'rgba(9,12,22,0.9)', edge: '#ffb0d0', bw: 1 }); L.forEach((s, j) => desenhaSeta3(x + j * 14, y + 1, s, j < i ? '#5a5a6a' : j === i ? '#ffffff' : '#ffb0d0')); bx.fillStyle = '#ffb0d0'; bx.fillRect(x, y + 14, Math.round(nH * 14 * (1 - this.t / n)), 2); txt('SEQUÊNCIA', cxu(d) - OXW(), y - 12, { align: 'center', col: '#ffb0d0', shadow: true }); } };
    function fim() { const acertos = nH - erros, m = (erros + acertos * 0.15) / nH; posDef3(d, erros === 0 ? 'perfeito' : erros < nH ? 'bom' : 'erro'); r(Math.max(1, Math.round(v * m))); }
    openWin(w);
  });
}
function defAgarrao3(d, v, folga) {
  return new Promise(r => {
    const n = Math.round(70 * folga); let f = 0;
    const w = { type: 'agarrao', t: 0, update() { this.t++; if (btnp('a')) { f += 0.11; sfx('move'); } f = Math.max(0, f - 0.006); if (f >= 1) { closeWin(this); posDef3(d, 'bom'); num(d, 'ESCAPOU', '#c8e8ff'); r(Math.max(1, Math.round(v * 0.25))); } else if (this.t >= n) { closeWin(this); posDef3(d, 'erro'); d._preso = true; r(v); } },
      draw() { const x = cxu(d) - OXW(), y = cyu(d) - 34; box(x - 22, y - 4, 44, 16, { fill: 'rgba(9,12,22,0.9)', edge: '#ffd890', bw: 1 }); bx.fillStyle = '#ffd890'; bx.fillRect(x - 18, y + 2, Math.round(36 * Math.min(1, f)), 4); txt('A A A!', x, y - 12, { align: 'center', col: '#ffd890', shadow: true }); } };
    openWin(w);
  });
}
function posDef3(d, q) { if (q === 'perfeito') { num(d, 'PERFEITO', '#8fe3ff'); sfx('parry'); tensao3(9); } else if (q === 'bom') { num(d, 'BOM', '#c8e8ff'); sfx('block'); tensao3(4); } }
// a defesa que aparece depende do golpe do inimigo (AR._def); Guarda e Passo deixam a janela mais larga
{ const _da = defesaAnel; defesaAnel = function (d, v) {
  if (d.lado !== 'p' || d.invocada && AR.auto) return _da.apply(this, arguments);
  const folga = d.st.guardaPost ? 1.4 : 1, D = AR._def || { k: 'anel' };
  if (D.k === 'desvio') return defDesvio3(d, v, folga);
  if (D.k === 'seq') return defSeq3(d, v, D.n || 3, folga);
  if (D.k === 'agarrao') return defAgarrao3(d, v, folga);
  return defAnel3(d, v, folga);
}; }
function defAnel3(d, v, folga) {
  return new Promise(r => {
    const n = Math.round(46 * folga), w = { type: 'anel', t: 0, update() { this.t++; const raio = 34 * (1 - this.t / n) + 4;
      if (btnp('a')) { const e = Math.abs(raio - 12); fim(this, e <= 3 * folga ? 'perfeito' : e <= 7 * folga ? 'bom' : 'erro'); } else if (this.t >= n) fim(this, 'erro'); },
      draw() { const x = cxu(d) - OXW(), y = cyu(d) - 12, raio = 34 * (1 - this.t / n) + 4; bx.strokeStyle = 'rgba(255,255,255,0.85)'; bx.lineWidth = 2; bx.beginPath(); bx.arc(x, y, 12, 0, 7); bx.stroke(); bx.strokeStyle = '#ff7aa8'; bx.beginPath(); bx.arc(x, y, raio, 0, 7); bx.stroke(); bx.lineWidth = 1; txt('A!', x, y - 4, { align: 'center', col: '#ffffff', shadow: true }); } };
    function fim(win, q) { closeWin(win); posDef3(d, q); if (q === 'perfeito') AR._contra = d; r(Math.max(1, Math.round(v * (q === 'perfeito' ? 0.12 : q === 'bom' ? 0.5 : 1)))); }
    openWin(w);
  });
}
// golpe: acerto no tempo (jogador), escudo/fraqueza, contra-ataque do anel perfeito, Tensão
{ const _g = golpe; golpe = async function (a, d, pow, mag = false, longe = false) {
  let k = 1; if (a.lado === 'p' && !a.invocada && d.lado === 'e' && !AR._semTempo) k = await anelAtaque3(d);
  const hp0 = d.hp, tipo = tipoDoGolpe3(a, mag);
  await _g.call(this, a, d, pow * k, mag, longe);
  if (d.hp < hp0) { escudoHit3(d, tipo, AR._brk || 0); if (a.lado === 'p') tensao3(6); else tensao3(5); }
  if (AR._contra === d && a.hp > 0 && corpo3(a, d) && d.hp > 0) { AR._contra = null; num(d, 'CONTRA!', '#8fe3ff'); AR._semTempo = true; await _g.call(this, d, a, 0.6, false, false); AR._semTempo = false; }
  AR._contra = null;
}; }
// círculos também tiram escudo (TIPO3 é o elemento da página)
{ const _d = dano; dano = function (u, v, cor, o = {}) { const r = _d.apply(this, arguments); if (AR && AR._pagina && u.lado === 'e') escudoHit3(u, TIPO3, AR._pagina.brk || 0); if (u.st.guardaPost && u.lado === 'p') u.st.guardaPost = 0; return r; }; }
{ const _lp = lancarPagina3; lancarPagina3 = async function (u, p, x, y, fator, gratis) { AR._pagina = { brk: p.e2 ? 1 : 0 }; try { await _lp.apply(this, arguments); } finally { AR._pagina = null; } }; }
// QUEBRA e Guarda no começo da vez
{ const _pv = proximaVez; proximaVez = async function () {
  if (AR && !AR.fimFeito) {
    while (AR.fila.length && AR.fila[0].hp <= 0) AR.fila.shift();
    const u = AR.fila[0];
    if (u && u.st.quebra) { AR.fila.shift(); AR.vez = u; u.st.quebra = 0; u.esc = u.escMax; falaArena(u.nome + ' se recompõe do QUEBRA (escudo cheio).'); await wait(30); if (AR.tutQ) { AR.tutQ = false; await say('[QUEBRA! Quando o escudo zera, ele perde a vez, leva o dobro e o golpe preparado dele some. Bata no que ele é FRACO.]', 'sis'); } return proximaVez(); }
    if (u && u.lado === 'p') u.st.guardaPost = 0;
  }
  return _pv.apply(this, arguments);
}; }

// ---------- os GOLPES dos inimigos (listas variadas, defesa própria, golpe preparado) ----------
const MOVES3 = {
  cao: [
    { nm: 'Mordida', alc: [1, 1], pow: 0.9, def: { k: 'anel' }, p: 3 },
    { nm: 'Bote', alc: [2, 3], reta: true, pow: 1.05, def: { k: 'desvio' }, salta: true, p: 2 },
    { nm: 'Rasgar', alc: [1, 1], pow: 0.4, hits: 3, def: { k: 'seq', n: 3 }, p: 2, rec: 2 }],
  cacador: [
    { nm: 'Facão', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, largo: true, p: 3 },
    { nm: 'Gancho de Corrente', alc: [2, 4], reta: true, pow: 0.7, def: { k: 'desvio' }, puxa: true, st: ['caido', 1, 55], p: 2, rec: 2 },
    { nm: 'Rede de Dobra', alc: [2, 3], pow: 0.3, def: { k: 'agarrao' }, st: ['selado', 2, 100], prende: true, p: 2, rec: 3, quer: 'bau' },
    { nm: 'Golpe do Cartaz', alc: [1, 2], pow: 1.8, def: { k: 'anel' }, prep: true, p: 2, rec: 3 }],
  besteiro: [
    { nm: 'Virote', alc: [2, 5], visao: true, pow: 0.9, def: { k: 'desvio' }, p: 3 },
    { nm: 'Virote Incendiário', alc: [2, 5], visao: true, pow: 0.7, def: { k: 'desvio' }, st: ['queimando', 2, 60], acende: true, p: 2, rec: 2 },
    { nm: 'Rajada', alc: [2, 4], visao: true, pow: 0.4, hits: 3, def: { k: 'seq', n: 3 }, p: 2, rec: 3 }]
};
function podeMove3(e, M, x, y) { return podeAtingir3(e, x, y, { min: M.alc[0], max: M.alc[1], reta: M.reta, visao: M.visao }); }
function areaPrep3(e, x, y) { return [[x, y], [x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([a, b]) => dentro(a, b)); }
async function usarMove3(e, M, o) {
  const x = o.x, y = o.y; e.dir = [Math.sign(x - e.x) || e.dir[0], Math.sign(y - e.y)]; e.st.atk = 14;
  falaArena(e.nome + ': ' + M.nm + '!');
  if (M.prep) { // marca a área e solta na próxima vez dele
    e.prep = { M, casas: areaPrep3(e, x, y) }; AR.avisos = (AR.avisos || []).concat([{ e, casas: e.prep.casas }]); num(e, '!', '#ff4a4a'); sfx('cancel');
    if (!G.flags.tutPrep3) { G.flags.tutPrep3 = true; await say('[GOLPE PREPARADO. As casas vermelhas vão explodir na próxima vez dele. Saia de lá, ou QUEBRE o escudo dele antes.]', 'sis'); }
    return;
  }
  if (M.salta) { const viz = vizinhos(x, y).filter(([a, b]) => andavel(a, b) && !unidadeEm(a, b)).sort((p, q) => ad({ x: p[0], y: p[1] }, e) - ad({ x: q[0], y: q[1] }, e))[0]; if (viz) { const x0 = cxu(e), y0 = cyu(e); e.x = viz[0]; e.y = viz[1]; const x1 = cxu(e), y1 = cyu(e); for (let f = 0; f < 8; f++) { const k = 1 - (f + 1) / 8; e.anim.dx = (x0 - x1) * k; e.anim.dy = (y0 - y1) * k - Math.sin((f + 1) / 8 * Math.PI) * 10; await wait(1); } e.anim.dx = e.anim.dy = 0; } }
  if (M.puxa) AR.fx.push({ k: 'corrente', a: e, b: o, t: 0 });
  const longe = ad(e, o) > 1;
  if (longe && !M.puxa) { AR.fx.push({ k: 'proj', a: { x: cxu(e), y: cyu(e) - 10 }, b: { x: cxu(o), y: cyu(o) - 8 }, t: 0, c: M.acende ? '#ff8a40' : '#c8c0b0' }); await wait(8); }
  AR._def = M.def;
  const alvos = M.largo ? areaAtaque3(e, x, y, { forma: 'largo', max: 1 }).map(([a, b]) => unidadeEm(a, b)).filter(q => q && q.lado !== e.lado) : [o];
  for (const q of alvos) {
    if (M.hits) { const h0 = q.hp; for (let i = 0; i < 1; i++) await golpe(e, q, M.pow * M.hits, false, longe); }
    else await golpe(e, q, M.pow, false, longe);
    if (q.hp > 0 && M.st) aplicarEst3(q, M.st[0], M.st[1], M.st[2]);
    if (q.hp > 0 && M.prende && q._preso) { aplicarEst3(q, 'enraizado', 1); q._preso = false; }
    if (q.hp > 0 && M.puxa) { const nx = e.x + Math.sign(q.x - e.x), ny = e.y + Math.sign(q.y - e.y); if (andavel(nx, ny) && !unidadeEm(nx, ny)) { q.x = nx; q.y = ny; num(q, 'PUXADO', '#a8a8b8'); } }
  }
  if (M.acende && (terreno(x, y) === 'grama' || terreno(x, y) === 'arvore')) acender3(x, y);
  if (M.quer === 'bau' && o.id === 'bau' && !G.flags.tutRede3) { G.flags.tutRede3 = true; await say('Rede de dobra! Agora você não dobra por um tempo, dobrador. Vivo. VIVO!', 'cacador'); }
  AR._def = null;
}
iaTurno = async function (e) {
  prepVez3(e);
  // 1) golpe preparado da vez passada: explode nas casas marcadas
  if (e.prep) {
    const P = e.prep; e.prep = null; AR.avisos = (AR.avisos || []).filter(a => a.e !== e);
    falaArena(e.nome + ' solta o ' + P.M.nm + '!'); shake(8); sfx('crit'); e.st.atk = 16;
    for (const [a, b] of P.casas) { AR.fx.push({ k: 'area', casas: [[a, b]], t: 0 }); poeira3(cx3(a), pyc(a, b) - 4, 4, '#ff8a6a', { v: 1.2 }); }
    AR._def = P.M.def;
    for (const [a, b] of P.casas) { const q = unidadeEm(a, b); if (q && q.lado !== e.lado) await golpe(e, q, P.M.pow, false, true); }
    AR._def = null; return;
  }
  for (const k in e.recM) if (e.recM[k] > 0) e.recM[k]--;
  const alvos = AR.u.filter(o => o.lado === 'p' && o.hp > 0);
  if (!alvos.length) return;
  const peso = o => ad(o, e) + (o.invocada ? (e.chefe ? 1.5 : -1.5) : 0) + (o.hp / o.mhp) * 2 + (e.id === 'cacador' && o.id === 'bau' ? -1.5 : 0);
  const L = (MOVES3[e.id] || [{ nm: 'Golpe', alc: [1, 1], pow: 1, def: { k: 'anel' }, p: 1 }]);
  const escolher = () => { const op = []; for (const M of L) { if (e.recM[M.nm] > 0) continue; for (const o of alvos) if (podeMove3(e, M, o.x, o.y) && (!M.quer || o.id === M.quer || Math.random() < 0.3)) op.push({ M, o, sc: M.p * 2 - peso(o) * 0.5 + (M.rec ? 1.5 : 0) + Math.random() * 1.5 }); } op.sort((a, b) => b.sc - a.sc); return op[0]; };
  let ch = escolher();
  if (!ch && e.ps > 0) {
    const D = alcance(e); let melhor = null, mc = 1e9; const ox = e.x, oy = e.y, alvo = alvos.sort((a, b) => peso(a) - peso(b))[0];
    const longo = Math.max(...L.map(M => M.alc[1])) > 1;
    for (const k in D) { const [x, y] = k.split(',').map(Number); if (terreno(x, y) === 'fogo') continue; if ((AR.avisos || []).some(a => a.e.lado === e.lado ? false : a.casas.some(([i, j]) => i === x && j === y))) continue; e.x = x; e.y = y;
      const atinge = alvos.filter(o => L.some(M => podeMove3(e, M, o.x, o.y))), d1 = ad({ x, y }, alvo);
      let sc = (atinge.length ? -20 : d1 * 3) + D[k].c * 0.3 - alt3(x, y) * (longo ? 1.5 : 0.3);
      if (longo && atinge.length) sc -= Math.min(...atinge.map(o => ad(o, { x, y }))) * 1.2;
      if (!longo) sc += (x === alvo.x - alvo.dir[0] && y === alvo.y - alvo.dir[1]) ? -0.6 : 0;
      if (sc < mc) { mc = sc; melhor = [x, y]; } }
    e.x = ox; e.y = oy;
    if (melhor && (melhor[0] !== e.x || melhor[1] !== e.y)) await andarAte(e, caminho(D, melhor[0], melhor[1]), D[melhor[0] + ',' + melhor[1]].c);
    if (e.hp <= 0) return;
    ch = escolher();
  }
  if (ch) await usarMove3(e, ch.M, ch.o);
};
{ const _ia = iaTurno; iaTurno = async function (e) { await _ia(e); const ch2 = e.hp > 0 && e.id === 'cao' && !e.prep; if (ch2) { const L = MOVES3.cao, o = AR.u.filter(q => q.lado === 'p' && q.hp > 0 && podeMove3(e, L[0], q.x, q.y))[0]; if (o && Math.random() < 0.6) await usarMove3(e, Object.assign({}, L[0], { pow: 0.55 }), o); } }; }
{ const _um2 = usarMove3; usarMove3 = async function (e, M, o) { if (M.rec) e.recM[M.nm] = M.rec + 1; return _um2(e, M, o); }; }

// ---------- DUPLAS e SUPERS ----------
const DUPLA3 = {
  cancaoEscudo: { quem: ['bau', 'lume'], nm: 'Canção-Escudo', d: 'O baú vira concha e a Lume canta dentro: aliados a até 3 do baú ganham VELA e curam 25%.', alvo: 'si',
    run: async (u) => { const b = AR.u.find(q => q.id === 'bau'); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, b) <= 3) { o.st.vela = 1; const h = Math.round(o.mhp * 0.25); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); } } },
  lancaTampa: { quem: ['bau', 'rita'], nm: 'Lança de Tampa', d: 'A Rita estoca ATRAVÉS do baú: linha de 4 casas a partir dele, x1.6, tira 2 de escudo.', alvo: 'linhaBau',
    run: async (u, x, y) => { const b = AR.u.find(q => q.id === 'bau'), r = AR.u.find(q => q.id === 'rita'); const dx = Math.sign(x - b.x), dy = Math.sign(y - b.y); AR._brk = 2; for (let i = 1; i <= 4; i++) { const o = unidadeEm(b.x + dx * i, b.y + dy * i); if (o && o.lado === 'e') await golpe(r, o, 1.6, false, true); } AR._brk = 0; } },
  lancaAcesa: { quem: ['lume', 'rita'], nm: 'Lança Acesa', d: 'A Lume acende a lança da Rita: estocada de FOGO num alvo colado na Rita, x1.7, Queimando, tira 2 de escudo.', alvo: 'iniRita',
    run: async (u, x, y) => { const r = AR.u.find(q => q.id === 'rita'), o = unidadeEm(x, y); TIPO3 = 'brasa'; AR._brk = 2; await golpe(r, o, 1.7, true, true); AR._brk = 0; TIPO3 = 'fisico'; aplicarEst3(o, 'queimando', 2, 80); } }
};
const SUPER3 = {
  bau: { nm: 'Engolir o Mundo', d: 'A tampa abre até o céu: todo inimigo a até 3 é PUXADO e mordido (Vão x1.6); quem estiver fraco e couber é ENGOLIDO.',
    run: async (u) => { TIPO3 = 'vao'; AR._brk = 1; for (const o of AR.u.slice()) if (o.lado === 'e' && o.hp > 0 && ad(o, u) <= 3) { puxarPara3(o, u.x, u.y); await golpe(u, o, 1.6, true, true); if (o.hp > 0 && o.cap && o.hp <= o.mhp * 0.4 && G.criaturas.length < vagasVivo3()) await engolir(u, o); } AR._brk = 0; TIPO3 = 'fisico'; } },
  bauH: { nm: 'Vão de Dentes', d: 'Some num Vão, reaparece colado no alvo a até 5 e fecha o aro (x2.4) + corte em volta. Tira 3 de escudo.', alvo: 'ini', alc: [1, 5],
    run: async (u, o) => { const viz = vizinhos(o.x, o.y).filter(([a, b]) => andavel(a, b) && !unidadeEm(a, b))[0]; if (viz) { AR.fx.push({ k: 'vao', x: u.x, y: u.y, t: 0 }); await wait(10); u.x = viz[0]; u.y = viz[1]; AR.fx.push({ k: 'vao', x: u.x, y: u.y, t: 0 }); } shake(10); AR._brk = 3; await golpe(u, o, 2.4); AR._brk = 0; for (const q of AR.u) if (q.hp > 0 && q.lado !== u.lado && q !== o && ad(q, u) === 1) await golpe(u, q, 0.7); } },
  lume: { nm: 'Lustre de Mil Velas', d: 'Mil velas acendem: luz x1.4 em todo inimigo a até 6, VELA em todos os aliados.',
    run: async (u) => { TIPO3 = 'luz'; AR._semTempo = true; for (const o of AR.u.slice()) if (o.lado === 'e' && o.hp > 0 && ad(o, u) <= 6) await golpe(u, o, 1.4, true, true); AR._semTempo = false; TIPO3 = 'fisico'; for (const o of AR.u) if (o.lado === 'p' && o.hp > 0) o.st.vela = 1; } },
  rita: { nm: 'Carga da Escudeira', d: 'Corre em linha reta até 5 casas atropelando: x1.3 em cada um, empurra e derruba.', alvo: 'reta',
    run: async (u, x, y) => { const dx = Math.sign(x - u.x), dy = Math.sign(y - u.y); AR._semTempo = true; for (let i = 0; i < 5; i++) { const nx = u.x + dx, ny = u.y + dy; if (!dentro(nx, ny) || !andavel(nx, ny) || passo3(u.x, u.y, nx, ny) < 0) break; const o = unidadeEm(nx, ny); if (o && o.lado === 'e') { AR._brk = 1; await golpe(u, o, 1.3); AR._brk = 0; if (o.hp > 0) { await empurrar(u, o); aplicarEst3(o, 'caido', 1, 70); } if (unidadeEm(nx, ny)) break; } else if (o) break; u.x = nx; u.y = ny; await wait(3); } AR._semTempo = false; } }
};
async function corteSuper3(u, nm) { // cena de corte (T2: SUPER com cena de corte)
  return new Promise(r => { const w = { type: 'corte', t: 0, update() { this.t++; if (this.t > 48) { closeWin(this); r(); } }, draw() {
    const k = Math.min(1, this.t / 10), O = OXW(), al = this.t > 38 ? (48 - this.t) / 10 : 1;
    bx.globalAlpha = 0.75 * al; bx.fillStyle = '#0a0612'; bx.fillRect(-O, 80, W, 70); bx.globalAlpha = al;
    bx.fillStyle = u.id === 'lume' ? '#ffb040' : u.id === 'rita' ? '#e86050' : '#c83a3a'; bx.fillRect(-O, 80, Math.round(W * k), 2); bx.fillRect(-O + W - Math.round(W * k), 148, Math.round(W * k), 2);
    const P = u.id === 'lume' ? WHO.lume.portrait() : u.id === 'bau' ? WHO.me.portrait(false) : PT('rita'); if (P) bx.drawImage(P, Math.round(-O + 20 + (1 - k) * -60), 115 - P.height / 2);
    txt(nm.toUpperCase(), 140, 104, { align: 'center', col: '#ffffff', sz: 1.5, shadow: true, alpha: al }); txt('SUPER', 140, 126, { align: 'center', col: '#ffe066', shadow: true, alpha: al }); bx.globalAlpha = 1; } }; openWin(w); sfx('rune'); shake(6); });
}
async function menuEspecial3(u) {
  const ops = [];
  for (const [k, D] of Object.entries(DUPLA3)) if (D.quem.includes(u.id)) { const par = AR.u.find(q => q.id === D.quem.find(i => i !== u.id) && q.hp > 0); const perto = par && ad(par, u) <= 3; ops.push({ k, tipo: 'dupla', label: D.nm, right: '50 T', disabled: !perto || (AR.tensao || 0) < 50 || u.ap < 4, d: D.d + ' Precisa do par a até 3 casas. 50 de Tensão, 4 de ação (o par não perde a vez).' }); }
  const S = SUPER3[u.humano ? 'bauH' : u.id]; if (S) ops.push({ k: 'super', tipo: 'super', label: S.nm, right: '100 T', disabled: (AR.tensao || 0) < 100 || u.ap < 6, d: 'SUPER: ' + S.d + ' 100 de Tensão, 6 de ação.' });
  if (!ops.length) return;
  const i = await list({ x: mx3(u), y: 46, w: 136, title: 'Dupla / Super', items: ops, desc: n => ops[n].d, descY: 196 });
  if (i < 0 || ops[i].disabled) return;
  const op = ops[i];
  if (op.tipo === 'super') {
    let x = u.x, y = u.y;
    if (S.alvo === 'ini') { AR.alcVis = (a, b) => ad(u, { x: a, y: b }) <= 5; const c = await escolherCasa(u, (a, b) => { const o = unidadeEm(a, b); return o && o.lado === 'e' && ad(u, o) <= 5; }, '#ff6a6a'); AR.alcVis = null; if (!c) return; x = c.x; y = c.y; }
    if (S.alvo === 'reta') { const c = await escolherCasa(u, (a, b) => ad(u, { x: a, y: b }) === 1, '#ff6a6a'); if (!c) return; x = c.x; y = c.y; }
    AR.tensao -= 100; u.ap -= 6; await corteSuper3(u, S.nm);
    if (S.alvo === 'ini') await S.run(u, unidadeEm(x, y)); else await S.run(u, x, y);
    return;
  }
  const D = DUPLA3[op.k]; let x = u.x, y = u.y;
  if (D.alvo === 'linhaBau') { const b = AR.u.find(q => q.id === 'bau'); const c = await escolherCasa(u, (a, bb) => ad(b, { x: a, y: bb }) === 1, '#ff6a6a'); if (!c) return; x = c.x; y = c.y; }
  if (D.alvo === 'iniRita') { const r = AR.u.find(q => q.id === 'rita'); const c = await escolherCasa(u, (a, b) => { const o = unidadeEm(a, b); return o && o.lado === 'e' && corpo3(o, r); }, '#ff6a6a'); if (!c) return; x = c.x; y = c.y; }
  AR.tensao -= 50; u.ap -= 4; await corteSuper3(u, D.nm); await D.run(u, x, y);
}
// técnicas: custo em Tensão (T) ou PM (cantigas); quebra de escudo extra (brk)
{ const _ut = usarTec3; usarTec3 = async function (u, k) { const T = TEC3[k]; if (T.t && (AR.tensao || 0) < T.t) { falaArena('Falta Tensão (' + T.t + ').'); return false; } AR._brk = T.brk || 0; const ok = await _ut.apply(this, arguments); AR._brk = 0; if (ok && T.t) AR.tensao -= T.t; return ok; }; }

// ---------- GUARDA ----------
async function guarda3(u) { u.st.guardaPost = 1; tensao3(10); num(u, 'GUARDA', '#c8e8ff'); sfx('guard'); falaArena(u.nome + ' fica em guarda.'); await wait(10); }

// ---------- MENU DA VEZ (final) ----------
const _menuV4 = menuVez3;
menuVez3 = async function (u) {
  if (AR.fimFeito) return;
  if (!G.flags.tutTensao3 && u.lado === 'p') { G.flags.tutTensao3 = true; await say('[Duas barras para você: TENSÃO (esquerda; enche batendo, apanhando e defendendo) paga TÉCNICAS, DUPLAS (50) e o SUPER (100). E os inimigos têm ESCUDO: bata no que eles são FRACOS para QUEBRAR.]', 'sis'); await say('[No seu golpe aparece um anel amarelo: aperte A quando ele encostar no círculo. CERTEIRO bate x1.5. Na vez deles, cada golpe pede uma defesa diferente: anel, desvio, sequência ou agarrão.]', 'sis'); }
  return menuVez3b(u);
};
async function menuVez3b(u) {
  const A = armaDe(u), tecs0 = tecsDe3(u), tecs = tecs0.filter(t => t !== 'invocarGuardado46'), T = AR.tensao || 0;   // v48: Invocar Guardado tem item próprio
  const itens = [];
  itens.push({ k: 'andar', label: 'Andar', right: u.ps + '/' + (u.psMax || u.ps) + ' passos', disabled: u.ps <= 0 || !!u.st.enraizado, d: 'Limite por vez: ' + (u.psMax || u.ps) + ' passos. Subir degrau custa +1. Sair do lado de inimigo custa +1 por inimigo (TRAVAR); pelas COSTAS dele é de graça.' });
  itens.push({ k: 'golpe', label: A.nm, right: '3 AÇ', disabled: u.ap < 3, d: A.nm + ': alcance ' + (A.min === A.max ? A.max : A.min + '-' + A.max) + (A.reta ? ' (reto)' : '') + ', ' + { unico: 'um alvo', perfura: 'atravessa', largo: 'varre 3 casas' }[A.forma] + '. Anel amarelo: CERTEIRO x1.5. Costas +30%, lado +12%, do alto +15%.' });
  if (tecs.length) itens.push({ k: 'tec', label: u.id === 'lume' ? 'Técnicas/Cantigas' : 'Técnicas', right: 'T ' + T, d: 'Técnicas da T2: custam ação + TENSÃO (as cantigas da Lume custam PM). Algumas têm recarga.' });
  if (!u.invocada && (DUPLA3 && Object.values(DUPLA3).some(D => D.quem.includes(u.id)) || SUPER3[u.id])) itens.push({ k: 'esp', label: 'Dupla / Super', right: T >= 100 ? 'SUPER!' : T >= 50 ? 'dupla' : '', d: 'DUPLAS (50 de Tensão, com o par a até 3 casas) e o SUPER (100). Cena de corte.' });
  if (!u.invocada && u.id === 'bau') itens.push({ k: 'grim', label: 'Grimório', right: grim3().paginas.length + ' pág', disabled: !!u.st.selado, d: u.st.selado ? 'SELADO pela rede de dobra: sem círculos nesta vez.' : 'Os CÍRCULOS da T2: sigilo, sinais, marca e tamanho. Custam ação + PM. Tiram escudo de quem for fraco ao elemento. Escritas FORA da luta (menu do vale > Grimório).' });
  if (u.id === 'bau') {
    if (!u.humano) itens.push({ k: 'engolir', label: 'Engolir', right: '4 AÇ', disabled: u.ap < 4, d: 'Engole inimigo vizinho FRACO (40% ou menos, capturável).' });
    else itens.push({ k: 'selar9', label: 'Selar no Vão', right: '5 AÇ', disabled: u.ap < 5, d: 'Com a mão, abre um Vão no inimigo vizinho FRACO (40% ou menos, capturável) e o guarda. Uma ação a mais que a mordida.' });
    itens.push({ k: 'soltar', label: 'Soltar', right: '3 AÇ', disabled: u.ap < 3 || !podeSoltar3(), d: 'Solta uma criatura a até 2 casas (em campo ' + emCampo3().length + '/' + controle3(u) + '; prontas ' + criaturasLivres3().length + '). Ela age logo depois do baú e tem golpes próprios.' });
    if (tecs0.includes('invocarGuardado46')) { const G6 = TEC3.invocarGuardado46, dn = G6._donos || [], todos = dn.length && dn.every(q => ((u.rec || {})[q] || 0) > 0);
      itens.push({ k: 'guard46', label: 'Invocar Guardado', right: todos ? 'já vieram' : G6.ac + 'AÇ ' + G6.t + 'T', disabled: todos || u.ap < G6.ac || u.mp < G6.pm || T < G6.t, d: (T < G6.t ? 'Falta Tensão (' + G6.t + '). ' : '') + G6.d }); }
    if (typeof itensVez4 === 'function') itensVez4(u, itens);   // T4: Soprar etc.
    itens.push({ k: 'guardar', label: 'Guardar', right: '2 AÇ', disabled: u.ap < 2, d: 'Aliado vizinho leva metade do dano até a próxima vez do baú.' });
    itens.push({ k: 'dobra', label: 'Dobra do Vão', right: '4 AÇ 8 PM', disabled: u.ap < 4 || u.mp < 8 || !!u.st.selado, d: u.st.selado ? 'SELADO: a rede de dobra não deixa dobrar.' : 'Reaparece numa casa livre a até 5, sem travar e ignorando degraus.' });
    itens.push({ k: 'forma', label: u.humano ? 'Virar baú' : 'Virar gente', right: '2 AÇ', disabled: u.ap < 2, d: u.humano ? 'Volta a ser baú: a Mordida, as técnicas de mordida/tampa e as formas Dragão/Pandora.' : 'Forma humana: Aro de Dentes (varre 3, CORTE), +1 passo, +ATQ, -DEF; Passo Ligeiro, Mão Firme, Golpe a Dois e o SUPER Vão de Dentes.' });
    if (mocaT3()) itens.push({ k: 'ambar', label: 'Âmbar', right: Math.floor(AR.ambar || 0) + '/100', disabled: (AR.ambar || 0) < 100, d: 'A Voz de Âmbar (' + G.nomeMoca + '), sem gastar a vez: Eco de Página, Leitura Total ou Ajuste Fino.' });
    itens.push({ k: 'ler', label: 'Avaliar', d: 'O Catálogo (a voz de âmbar) lê qualquer um: vida, escudo, FRAQUEZAS já descobertas, resistências, estados. Não gasta a vez.' });
  }
  if (!u.invocada) itens.push({ k: 'item', label: 'Itens', right: Object.values(itens3()).reduce((a, b) => a + b, 0) + '', d: 'Frasco de Âmbar, Tinta Azul e Pena de Fênix?. Em você ou num aliado colado. 2 de ação.' });
  itens.push({ k: 'guarda', label: 'Guarda', d: 'Encerra a vez em postura: o próximo dano sai x0.7, as defesas ficam mais fáceis e ganha 10 de Tensão.' });
  itens.push({ k: 'fim', label: 'Encerrar vez', d: 'Passa a vez.' });
  const i = await list({ x: mx3(u), y: 40, w: 150, maxVis: 10, batalha6: u, title: u.nome + '  AÇ ' + u.ap + ' · PM ' + Math.floor(u.mp), items: itens, desc: n => itens[n] && itens[n].d, descY: 196 });
  if (i < 0) return menuVez3b(u);
  const k = itens[i].k;
  if (itens[i].disabled) { sfx('cancel'); return menuVez3b(u); }
  if (k === 'guarda') { await guarda3(u); return proximaVez(); }
  if (k === 'esp') { await menuEspecial3(u); return depoisAcao(u); }
  if (k === 'guard46') { await usarTec3(u, 'invocarGuardado46'); return depoisAcao(u); }
  if (k && String(k).startsWith('x4') && typeof usarItemVez4 === 'function') { await usarItemVez4(u, k); return depoisAcao(u); }
  if (k === 'tec') {
    const L = tecs.map(t => { const T2 = TEC3[t], r = (u.rec || {})[t] || 0; const custo = T2.t ? T2.t + 'T' : T2.pm ? T2.pm + 'PM' : ''; return { t, label: T2.nm, right: r ? 'recarga ' + r : T2.ac + 'AÇ ' + custo, disabled: r > 0 || u.ap < T2.ac || u.mp < (T2.pm || 0) || (T2.t && T < T2.t), d: T2.d + (T2.alc ? ' Alcance ' + T2.alc[0] + '-' + T2.alc[1] + (T2.visao ? ', visão' : '') + '.' : '') + (T2.brk ? ' Tira +' + T2.brk + ' de escudo.' : '') + (T2.rec ? ' Recarga ' + T2.rec + '.' : '') }; });
    const j = await list({ x: Math.min(mx3(u), W - OXW() - 146), y: 40, w: 140, maxVis: 10, title: (u.id === 'lume' ? 'Técnicas/Cantigas' : 'Técnicas') + '  T ' + T, items: L, desc: n => L[n].d, descY: 196 });
    if (j >= 0 && !L[j].disabled) await usarTec3(u, L[j].t);
    return depoisAcao(u);
  }
  if (k === 'ler') { await analisar3(u); return menuVez3b(u); }
  return _menuV4Exec(u, k);
}
// reaproveita os ramos do menu v0.4 (andar, golpe, grimório, engolir, soltar, guardar, dobra, forma, âmbar, itens)
async function _menuV4Exec(u, k) {
  const A = armaDe(u);
  if (k === 'fim') return proximaVez();
  if (k === 'andar') { const D = alcance(u); const alvo = await escolherCasa(u, (x, y) => D[x + ',' + y] && !(x === u.x && y === u.y), '#5ab0ff'); if (alvo) await andarAte(u, caminho(D, alvo.x, alvo.y), D[alvo.x + ',' + alvo.y].c); return depoisAcao(u); }
  if (k === 'golpe') { AR.alcVis = (x, y) => podeAtingir3(u, x, y, A); AR.areaPrev = (x, y) => podeAtingir3(u, x, y, A) ? areaAtaque3(u, x, y, A) : [];
    const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado !== u.lado && podeAtingir3(u, x, y, A); }, '#ff6a6a');
    AR.alcVis = AR.areaPrev = null; if (a) { u.ap -= 3; await ataque3(u, a.x, a.y); if (u.escriba && !u.humano) u.mp = Math.min(u.mmp, u.mp + 6); ambar3(6); } return depoisAcao(u); }
  if (k === 'grim') { await menuGrimorio3(u); return depoisAcao(u); }
  if (k === 'item') { await menuItens3(u); return depoisAcao(u); }
  if (k === 'forma') { u.ap -= 2; await virarForma3(u); u.psMax = u.humano ? 4 : 3; u.ps = Math.min(u.ps + (u.humano ? 1 : 0), u.psMax); return depoisAcao(u); }
  if (k === 'ambar') { await menuAmbar3(u); return depoisAcao(u); }
  if (k === 'selar9') { const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado === 'e' && corpo3(o, u); }, '#ffd890'); if (a) { u.ap -= 5; await engolir(u, unidadeEm(a.x, a.y)); ambar3(12); } return depoisAcao(u); }
  if (k === 'engolir') { const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado === 'e' && corpo3(o, u); }, '#ffd890'); if (a) { u.ap -= 4; await engolir(u, unidadeEm(a.x, a.y)); ambar3(12); } return depoisAcao(u); }
  if (k === 'soltar') { const a = await escolherCasa(u, (x, y) => ad({ x, y }, u) >= 1 && ad({ x, y }, u) <= 2 && andavel(x, y) && !unidadeEm(x, y), '#ffd890'); if (a) { u.ap -= 3; await soltar(u, a.x, a.y); } return depoisAcao(u); }
  if (k === 'guardar') { const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado === 'p' && o !== u && ad(o, u) === 1; }, '#8fe3d8'); if (a) { u.ap -= 2; const o = unidadeEm(a.x, a.y); o.st.coberto = u; u.st.guarda = 1; falaArena(u.nome + ' cobre ' + o.nome + '.'); sfx('item'); } return depoisAcao(u); }
  if (k === 'dobra') { const a = await escolherCasa(u, (x, y) => ad({ x, y }, u) <= 5 && ad({ x, y }, u) > 0 && andavel(x, y) && !unidadeEm(x, y), '#c890ff'); if (a) { u.ap -= 4; u.mp -= 8; await dobra(u, a.x, a.y); await checarMinas3(u); } return depoisAcao(u); }
  return menuVez3b(u);
}
// Avaliar mostra escudo e fraquezas descobertas
{ const _an = analisar3; analisar3 = async function (u) {
  const c = await escolherCasa(u, (x, y) => !!unidadeEm(x, y), '#ffd890'); if (!c) return;
  const o = unidadeEm(c.x, c.y), lido = o.lado === 'p' || o.st.revelado;
  const fr = o.lado === 'e' ? ['mordida', 'corte', ...Object.keys(TIPOS3).filter(t => t !== 'fisico')].filter(t => eFraco3(o, t) && (lido || (o.conhece || {})[t])).map(t => ({ mordida: 'Mordida', corte: 'Corte' })[t] || TIPOS3[t]) : [];
  const L = [o.nome + '   PV ' + o.hp + '/' + o.mhp + (o.lado === 'e' ? '   ESCUDO ' + (o.esc || 0) + '/' + (o.escMax || 0) : '   PM ' + Math.floor(o.mp || 0)),
    'Passos ' + (o.psMax || 3) + '  Vel ' + o.vel + '  Ten ' + o.ten + '  Des ' + o.des,
    o.lado === 'e' ? 'Fraco a: ' + (fr.join(', ') || (lido ? 'nada' : '? (acerte, Vela-guia ou Leitura)')) : 'Resist.: ' + (Object.keys(TIPOS3).map(t => { const r = resDe3(o, t); return r ? TIPOS3[t] + ' ' + (r > 0 ? '+' : '') + r : null; }).filter(Boolean).join(', ') || 'nenhuma'),
    o.lado === 'e' && lido ? 'Resiste: ' + (Object.keys(TIPOS3).filter(t => resDe3(o, t) > 0).map(t => TIPOS3[t]).join(', ') || 'nada') : '',
    o.lado === 'e' && MOVES3[o.id] ? 'Golpes: ' + MOVES3[o.id].map(M => M.nm).join(', ') : '',
    'Estados: ' + (Object.keys(EST3).filter(k => o.st[k] && k !== 'revelado').map(k => EST3[k].nm).join(', ') || 'nenhum') + '   (chance de estado nele: ' + chanceEstado3(o, 60) + '%)'].filter(Boolean);
  await panel(L, { title: 'Avaliar', x: -OXW() + 8, y: 50, w: Math.min(W - 16, 380) });
}; }
EST3.quebrado.nm = 'Rachado';

// ---------- HUD: Tensão (4 gomos), Âmbar, escudos, avisos de golpe preparado ----------
{ const _da = drawArena3; drawArena3 = function () {
  _da.apply(this, arguments);
  if (!AR) return;
  const t = AR.tk;
  // casas do golpe preparado (vermelho pulsando) e "!" em quem prepara
  for (const a of AR.avisos || []) { for (const [x, y] of a.casas) { bx.globalAlpha = 0.28 + Math.sin(t / 5) * 0.12; bx.fillStyle = '#ff3a3a'; bx.fillRect(GX + x * CEL + 1, GY + y * CEL - alt3(x, y) * HZ + 1, CEL - 2, CEL - 2); bx.globalAlpha = 1; } if (a.e.hp > 0) txt('!', cxu(a.e), cyu(a.e) - 36 - (t % 20 < 10 ? 1 : 0), { align: 'center', col: '#ff4a4a', shadow: true }); }
  // escudo (pontos brancos) em cima da vida dos inimigos
  for (const u of AR.u) if (u.lado === 'e' && u.hp > 0 && u.escMax > 12) { const X = Math.round(cxu(u)), Y = Math.round(cyu(u) - 1); bx.fillStyle = '#120c1c'; bx.fillRect(X - 4, Y - 1, 9, 6); bx.fillStyle = u.st.quebra ? '#ff6a6a' : '#e8e8f0'; bx.fillRect(X - 3, Y, 7, 3); bx.fillRect(X - 2, Y + 3, 5, 1); bx.fillRect(X - 1, Y + 4, 3, 1); }   /* escudo que não quebra: um ícone, não 99 pontinhos */
  for (const u of AR.u) if (u.lado === 'e' && u.hp > 0 && u.escMax && u.escMax <= 12) { const px = Math.round(cxu(u) - u.escMax * 1.5), py = Math.round(cyu(u) - 1); for (let i = 0; i < u.escMax; i++) { bx.fillStyle = '#120c1c'; bx.fillRect(px + i * 3 - 1, py - 1, 3, 3); bx.fillStyle = u.st.quebra ? '#ff6a6a' : i < u.esc ? '#ffffff' : '#4a4a5a'; bx.fillRect(px + i * 3, py, 2, 2); } }
}; }

// ---------- FIM DA LUTA: vitória com XP, nível, cobres e o que caiu ----------
const XP3 = { cao: 30, cacador: 55, besteiro: 45 }, COBRE3 = { cao: 6, cacador: 22, besteiro: 16 }, DROP3 = { cao: [['frasco', 0.15]], cacador: [['frasco', 0.35], ['pluma', 0.08]], besteiro: [['tinta', 0.35]] };
const xpProx3 = lv => 60 + lv * 12;
{ const _a3 = arena3; arena3 = function (cfg) {
  const p = _a3.apply(this, arguments), A = AR; A.tensao = 20 + A.u.filter(u => u.lado === 'p' && (u.lv || 1) >= 20).length * 5;
  return p.then(async r => { if (r === 'win' && !cfg.semPremio) await vitoria3(A); return r; });
}; }
async function vitoria3(A) {
  const mortos = A.u.filter(u => u.lado === 'e'), xp = mortos.reduce((s, u) => s + (XP3[u.id] || 20), 0), cobre = mortos.reduce((s, u) => s + (COBRE3[u.id] || 5), 0);
  const I = itens3(), achou = []; for (const u of mortos) for (const [k, ch] of DROP3[u.id] || []) if (Math.random() < ch) { I[k] = (I[k] || 0) + 1; achou.push(ITEM3[k].nm); }
  G.cobres3 = (G.cobres3 || (G.her2 && G.her2.cobres) || 0) + cobre;
  const L = ['XP +' + xp + '   Cobres +' + cobre + '  (total ' + G.cobres3 + ')'];
  for (const m of G.grupo3) { const vivo = A.u.find(u => u.id === m.id && u.lado === 'p'); if (!vivo) continue; const ganho = vivo.hp > 0 ? xp : Math.round(xp / 2); m.xp3 = (m.xp3 || 0) + ganho; let subiu = 0; while (m.xp3 >= xpProx3(m.lv)) { m.xp3 -= xpProx3(m.lv); m.lv++; subiu++; m.mhp = Math.round(m.mhp * 1.04 + 4); m.mmp = Math.round((m.mmp || 0) * 1.03 + 2); m.atkF += 2; m.atkM += 2; m.defF += 1; m.defM += 1; } L.push(m.nome + '  nv ' + m.lv + (subiu ? '  SUBIU! (+PV +ATQ +MAG)' : '  (' + m.xp3 + '/' + xpProx3(m.lv) + ' XP)')); }
  if (achou.length) L.push('Caiu: ' + achou.join(', '));
  if (A.capturados.length) L.push('Engolido: ' + A.capturados.map(k => INIM3[k].nome).join(', ') + ' (inventário vivo ' + G.criaturas.length + '/' + vagasVivo3() + ')');
  sfx('item'); await panel(L, { title: 'VITÓRIA', x: -OXW() + Math.max(8, (W - 300) / 2), y: 60, w: Math.min(W - 16, 300) });
}
