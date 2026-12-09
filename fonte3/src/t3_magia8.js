// ================= MAIS VIDA NAS MAGIAS E TÉCNICAS (pedido do usuário: "adicione algumas animações e interações extras
// nas magias e técnicas, da sua escolha, para ficar bem variado e me surpreender").
// 1) COMBOS DE ELEMENTO (no golpe de verdade, com nome na tela e efeito próprio):
//    ELETROCUTADO: faísca em quem está MOLHADO (+35% e raios pulando no corpo) · ESTILHAÇO: golpe físico em quem está
//    CONGELADO (+50%, o gelo explode em cacos, sai do congelado) · VAPOR: brasa em quem está MOLHADO (-25% de dano, mas
//    nuvem de vapor que deixa TONTO e seca) · ENREGELADO: geada em quem está MOLHADO (vira CONGELADO na hora) ·
//    FOGARÉU: vento em quem está QUEIMANDO (+25% e o fogo aumenta) · SOMBRA NA LUZ: luz em quem está FRACO (+20%).
// 2) O TERRENO RESPONDE A MAIS COISAS: vento ESPALHA o fogo que já existe (árvores e capim vizinhos pegam), areia ABAFA o
//    fogo, faísca ELETRIFICA a água ligada (arcos correndo pela água), seiva faz BROTAR mudas de árvore em chão
//    queimado/cratera (cobertura nova!) e capim com flor.
// 3) OS ESTADOS NO CORPO (enquanto durarem): bloco de GELO em volta (congelado), CHAMAS (queimando), ESTRELAS girando
//    (tonto), "z" subindo (dormindo), CIPÓS no pé (enraizado), GOTAS (molhado), MIRA vermelha (marcado), ANEL de selo
//    (selado), aura de GRITO, VELA acesa, + verde subindo (seiva), RACHADURAS (quebrado).
// 4) AS TÉCNICAS COM MAIS PESO: a MORDIDA do baú (bicho) vira MANDÍBULAS de baú fechando no alvo; o DADO 20 vira um
//    QUADRO DE IMPACTO (clarão, linhas de velocidade, tudo para um instante); cura vira anel e cruzes verdes subindo;
//    e inimigo derrotado SE DESFAZ EM PIXELS (os pixels do próprio desenho dele voando) com uma alminha subindo.

// ---------- 1) combos ----------
const COMBO7 = (o, tipo) => {
  const s = o.st || {};
  if (tipo === 'faisca' && s.molhado) return { k: 'ELETROCUTADO', f: 1.35, c: '#fff6a0' };
  if ((tipo === 'fisico' || tipo === 'corte' || tipo === 'mordida') && s.congelado) return { k: 'ESTILHAÇO', f: 1.5, c: '#cff6ff' };
  if (tipo === 'brasa' && s.molhado) return { k: 'VAPOR', f: 0.75, c: '#e8e8f0' };
  if (tipo === 'geada' && s.molhado) return { k: 'ENREGELADO', f: 1.1, c: '#8fe3ff' };
  if (tipo === 'vento' && s.queimando) return { k: 'FOGARÉU', f: 1.25, c: '#ff8a40' };
  if (tipo === 'luz' && s.fraco) return { k: 'SOMBRA NA LUZ', f: 1.2, c: '#fff0b0' };
  return null;
};
{ const _dc8 = dano; dano = function (o, v, cor, opt) {
  if (AR && o && o.hp > 0 && v > 0 && typeof TIPO3 !== 'undefined') {
    const tipo = (opt && opt.tipo) || TIPO3, C = COMBO7(o, tipo === 'fisico' && AR._ventoAtivo7 ? 'vento' : tipo);
    if (C) { arguments[1] = Math.max(1, Math.round(v * C.f)); num(o, C.k + '!', C.c); fxCombo7(o, C.k);
      if (C.k === 'ESTILHAÇO') o.st.congelado = 0; if (C.k === 'VAPOR') { o.st.molhado = 0; aplicarEst3(o, 'tonto', 1, 60, true); } if (C.k === 'ENREGELADO') { o.st.molhado = 0; aplicarEst3(o, 'congelado', 1, 100, true); } if (C.k === 'FOGARÉU') o.st.queimando = Math.max(o.st.queimando || 0, 3); }
  }
  const vivo = o && o.hp > 0, r = _dc8.apply(this, arguments);
  if (AR && o && vivo && o.hp <= 0 && o.lado === 'e') desfazPixels7(o);
  if (AR && AR.crit7 && o && o.lado !== (AR.vez && AR.vez.lado)) { AR.crit7 = false; quadroImpacto7(o); }
  return r;
}; }
function fxCombo7(o, k) {
  const X = cxu(o), Y = cyu(o) - 12;
  if (k === 'ELETROCUTADO') fx7({ max: 16, d: f => { if (f.t % 2) for (let i = 0; i < 2; i++) raio7(X + rr7(-10, 10), Y + rr7(-14, 0), X + rr7(-10, 10), Y + rr7(-4, 12), '#ffe066', 1); } });
  if (k === 'ESTILHAÇO') for (let i = 0; i < 16; i++) P7({ tipo: 'caco', x: X, y: Y, vx: rr7(-2.5, 2.5), vy: rr7(-3, -0.5), ay: 0.15, life: 30, s: rr7(2, 4), vr: rr7(-0.4, 0.4), c: ['#ffffff', '#cff6ff', '#8fe3ff'] });
  if (k === 'VAPOR') for (let i = 0; i < 12; i++) P7({ tipo: 'fumaca', x: X + rr7(-6, 6), y: Y + rr7(-2, 6), vx: rr7(-0.4, 0.4), vy: rr7(-0.9, -0.4), drag: 0.97, life: 50, s: rr7(3, 5), cresce: 1.8, c: ['rgba(240,240,250,0.6)', 'rgba(220,220,235,0.35)', 'rgba(200,200,220,0.15)'] });
  if (k === 'ENREGELADO') for (let i = 0; i < 10; i++) P7({ x: X + rr7(-8, 8), y: Y + rr7(-8, 8), vy: -0.3, life: 40, s: 2, c: ['#ffffff', '#8fe3ff'], glow: true });
  if (k === 'FOGARÉU') for (let i = 0; i < 18; i++) P7({ x: X, y: Y + 6, vx: rr7(-1.5, 1.5), vy: rr7(-2.5, -0.8), drag: 0.96, life: 30, s: rr7(1, 3), c: ['#ffe080', '#ff8a30', '#a02010'], glow: true });
  if (k === 'SOMBRA NA LUZ') fx7({ max: 20, d: f => { bx.save(); bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = 1 - f.t / 20; bx.strokeStyle = '#fff0b0'; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; bx.beginPath(); bx.moveTo(X + Math.cos(a) * 4, Y + Math.sin(a) * 4); bx.lineTo(X + Math.cos(a) * (8 + f.t), Y + Math.sin(a) * (8 + f.t)); bx.stroke(); } bx.restore(); } });
  shake(3);
}
// o vento conta como "vento" para o combo enquanto a página dele age
{ const _lp8 = lancarPagina3; lancarPagina3 = async function (u, p) { const v = p && (p.e1 === 'vento' || p.e2 === 'vento'); if (v && AR) AR._ventoAtivo7 = true; try { return await _lp8.apply(this, arguments); } finally { if (AR) AR._ventoAtivo7 = false; } }; }

// ---------- 2) o terreno responde ----------
{ const _te8 = terrenoElem3; terrenoElem3 = function (el, casas) {
  const r = _te8.apply(this, arguments); if (!AR) return r; let msg = '';
  if (el === 'vento') { const novos = []; for (const [x, y] of casas) { const c = cel3(x, y); if (c.t === 'fogo' || c.fogoArv) for (const [a, b] of vizinhos(x, y)) { const v = cel3(a, b); if ((v.t === 'grama' || v.t === 'arvore') && Math.random() < 0.65) novos.push([a, b]); } }
    for (const [a, b] of novos) { acender3(a, b); for (let i = 0; i < 6; i++) P7({ x: cxC7(a), y: cyC7(a, b), vx: rr7(-1, 1), vy: rr7(-1.5, -0.3), life: 30, s: 2, c: ['#ffe080', '#ff8a30'], glow: true }); } if (novos.length) msg = 'O vento espalha o fogo!'; }
  if (el === 'areia') for (const [x, y] of casas) { const c = cel3(x, y); if (c.t === 'fogo' || c.fogoArv) { c.t = c.fogoArv ? 'arvore' : 'queimada'; c.fogoArv = false; delete AR.fogo[x + ',' + y]; for (let i = 0; i < 6; i++) P7({ tipo: 'fumaca', x: cxC7(x), y: cyC7(x, y), vy: -0.4, life: 40, s: 3, cresce: 1.5, c: ['rgba(200,180,140,0.5)', 'rgba(160,150,130,0.25)'] }); msg = 'A areia abafa o fogo.'; } }
  if (el === 'faisca') { const ag = []; const seen = new Set(), fila = casas.filter(([x, y]) => terreno(x, y) === 'agua'); while (fila.length && ag.length < 30) { const [x, y] = fila.shift(), k = x + ',' + y; if (seen.has(k)) continue; seen.add(k); ag.push([x, y]); for (const [a, b] of vizinhos(x, y)) if (terreno(a, b) === 'agua') fila.push([a, b]); }
    if (ag.length) { msg = 'A água conduz o raio!'; fx7({ max: 30, d: f => { if (f.t % 2) return; for (const [x, y] of ag) if (Math.random() < 0.45) { const X = cxC7(x), Y = cyC7(x, y) + 4; raio7(X - 6, Y + rr7(-2, 2), X + 6, Y + rr7(-2, 2), '#ffe066', 1); } } }); } }
  if (el === 'seiva') { let brotou = 0; for (const [x, y] of casas) { const c = cel3(x, y); if ((c.t === 'queimada' || c.t === 'cratera') && !unidadeEm(x, y)) { if (Math.random() < 0.35 && brotou < 3) { c.t = 'arvore'; c.fogoArv = false; brotou++; } else c.t = 'grama'; for (let i = 0; i < 6; i++) P7({ tipo: 'folha', x: cxC7(x), y: cyC7(x, y), vx: rr7(-0.6, 0.6), vy: rr7(-1.2, -0.4), life: 40, vr: 0.2, c: ['#8aff9a', '#3aa85a'] }); } }
    if (brotou) msg = 'Brotam árvores novas do chão queimado!'; }
  if (msg) falaArena(msg);
  return r;
}; }

// ---------- 3) os estados no corpo ----------
function desenhaEstados7() {
  if (!AR) return; const t = AR.tk;
  for (const u of AR.u) { if (u.hp <= 0 || u.capturado) continue; const s = u.st || {}, X = cxu(u), Y = cyu(u), topo = Y - 28;
    if (s.congelado) { bx.save(); bx.globalAlpha = 0.45; bx.fillStyle = '#bfefff'; bx.fillRect(X - 9, Y - 24, 18, 26); bx.globalAlpha = 0.8; bx.strokeStyle = '#eaffff'; bx.strokeRect(X - 9.5, Y - 24.5, 19, 27); bx.fillStyle = '#ffffff'; bx.fillRect(X - 7, Y - 22, 2, 8); bx.fillRect(X + 4, Y - 10, 1, 6); bx.restore(); if (t % 20 === 0) P7({ x: X + rr7(-8, 8), y: Y - 24, vy: 0.2, life: 30, s: 1, c: '#ffffff' }); }
    if (s.queimando) for (let i = 0; i < 3; i++) { const fx = X - 6 + i * 6, h = 4 + ((t + i * 7) >> 2) % 4; bx.fillStyle = '#ff5a20'; bx.fillRect(fx, Y - 8 - h, 3, h); bx.fillStyle = '#ffd060'; bx.fillRect(fx + 1, Y - 7 - h + 1, 1, h - 1); if ((t + i * 5) % 14 === 0) P7({ x: fx + 1, y: Y - 10 - h, vy: -0.7, vx: rr7(-0.2, 0.2), life: 20, s: 1, c: ['#ffd060', '#ff5a20'], glow: true }); }
    if (s.tonto) for (let i = 0; i < 3; i++) { const a = t * 0.12 + i * 2.09, sx = X + Math.cos(a) * 9, sy = topo - 2 + Math.sin(a) * 3; bx.fillStyle = '#ffe066'; bx.fillRect(Math.round(sx), Math.round(sy) - 1, 1, 3); bx.fillRect(Math.round(sx) - 1, Math.round(sy), 3, 1); }
    if (s.sono) { const k = (t % 60) / 60, zx = X + 6 + k * 6, zy = topo - k * 10; bx.globalAlpha = 1 - k; bx.fillStyle = '#c8d8ff'; bx.fillRect(Math.round(zx), Math.round(zy), 4, 1); bx.fillRect(Math.round(zx) + 2, Math.round(zy) + 1, 1, 1); bx.fillRect(Math.round(zx) + 1, Math.round(zy) + 2, 1, 1); bx.fillRect(Math.round(zx), Math.round(zy) + 3, 4, 1); bx.globalAlpha = 1; }
    if (s.enraizado) { bx.strokeStyle = '#3a8a3a'; bx.lineWidth = 1; for (let i = 0; i < 3; i++) { bx.beginPath(); bx.moveTo(X - 8 + i * 8, Y + 2); bx.quadraticCurveTo(X - 6 + i * 8 + Math.sin(t * 0.05 + i) * 2, Y - 6, X - 2 + i * 4, Y - 9); bx.stroke(); } bx.fillStyle = '#8aff9a'; bx.fillRect(X - 3, Y - 9, 2, 2); }
    if (s.molhado && t % 12 === 0) P7({ x: X + rr7(-6, 6), y: Y - 20, vy: 1.2, ay: 0.05, life: 18, s: 1, c: '#8fd0ff' });
    if (s.marcado) { const r = 7 + Math.sin(t * 0.15); bx.strokeStyle = '#ff4a3a'; bx.beginPath(); bx.arc(X, topo - 6, r, 0, 7); bx.stroke(); bx.fillStyle = '#ff4a3a'; bx.fillRect(X - r - 2, topo - 6, 4, 1); bx.fillRect(X + r - 2, topo - 6, 4, 1); bx.fillRect(X, topo - 6 - r - 2, 1, 4); }
    if (s.selado) { bx.save(); bx.globalAlpha = 0.8; bx.strokeStyle = '#c890ff'; bx.beginPath(); bx.ellipse(X, Y - 12, 11, 4, 0, 0, 7); bx.stroke(); for (let i = 0; i < 6; i++) { const a = t * 0.05 + i * 1.05; bx.fillStyle = '#e8c8ff'; bx.fillRect(Math.round(X + Math.cos(a) * 11), Math.round(Y - 12 + Math.sin(a) * 4), 2, 2); } bx.restore(); }
    if (s.grito) { bx.save(); bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = 0.25 + 0.15 * Math.sin(t * 0.2); bx.fillStyle = '#ff6a3a'; bx.beginPath(); bx.ellipse(X, Y - 10, 12, 16, 0, 0, 7); bx.fill(); bx.restore(); }
    if (s.vela) { bx.fillStyle = '#f2ecdc'; bx.fillRect(X + 10, Y - 6, 2, 5); bx.fillStyle = t % 10 < 5 ? '#ffd060' : '#ff9a30'; bx.fillRect(X + 10, Y - 9, 2, 3); luz3(X + 11, Y - 8, 8, '#ffd060', 0.3); }
    if (s.regen && t % 16 === 0) P7({ x: X + rr7(-6, 6), y: Y - 6, vy: -0.6, life: 26, s: 2, c: '#8aff9a', glow: true });
    if (s.quebrado) { bx.strokeStyle = 'rgba(40,30,30,0.7)'; bx.beginPath(); bx.moveTo(X - 6, Y - 18); bx.lineTo(X - 2, Y - 13); bx.lineTo(X - 4, Y - 8); bx.moveTo(X + 5, Y - 16); bx.lineTo(X + 2, Y - 11); bx.stroke(); }
  }
}
{ const _da8 = drawArena3; drawArena3 = function () { _da8.apply(this, arguments); try { desenhaEstados7(); } catch (e) { } }; }

// ---------- 4) técnicas com mais peso ----------
// a MORDIDA do baú: mandíbulas de baú fechando no alvo
{ const _gm8 = golpe; golpe = async function (a, d, pow, mag = false, longe = false) {
  if (AR && !AR.auto && a && d && a.id === 'bau' && !a.humano && !mag && !longe) { const X = cxu(d), Y = cyu(d) - 12;
    fx7({ max: 16, d: f => { const k = f.t < 8 ? f.t / 8 : 1, ab = 12 * (1 - k), al = f.t > 10 ? 1 - (f.t - 10) / 6 : 1; bx.globalAlpha = al;
      for (const s of [-1, 1]) { const y0 = Y + s * (ab + 2); bx.fillStyle = '#7a4a22'; bx.fillRect(X - 14, s < 0 ? y0 - 8 : y0, 28, 8); bx.fillStyle = '#c89a30'; bx.fillRect(X - 14, s < 0 ? y0 - 8 : y0 + 6, 28, 2); bx.fillStyle = '#f4f0e0'; for (let i = 0; i < 6; i++) { const tx = X - 12 + i * 5; if (s < 0) { bx.fillRect(tx, y0, 3, 3); bx.fillRect(tx + 1, y0 + 3, 1, 1); } else { bx.fillRect(tx + 2, y0 - 3, 3, 3); bx.fillRect(tx + 3, y0 - 4, 1, 1); } } }
      bx.globalAlpha = 1; if (f.t === 8) { shake(3); for (let i = 0; i < 8; i++) P7({ tipo: 'risco', x: X, y: Y, vx: rr7(-2.5, 2.5), vy: rr7(-2, 2), life: 10, s: 1, c: '#ffffff', glow: true }); } } });
    await wait(8); }
  return _gm8.apply(this, arguments);
}; }
// o dado 20: quadro de impacto
{ const _da8d = dadoAcao6; dadoAcao6 = async function () { const r = await _da8d.apply(this, arguments); if (AR && !AR.auto && r && r.d === 20) AR.crit7 = true; return r; }; }
function quadroImpacto7(o) {
  const X = cxu(o), Y = cyu(o) - 12; AR.hitstop = Math.max(AR.hitstop || 0, 8); shake(6); sfx('crit');
  fx7({ max: 18, d: f => { if (f.t < 3) { bx.save(); bx.globalAlpha = 0.85 - f.t * 0.25; bx.fillStyle = '#ffffff'; bx.fillRect(0, 0, W, H); bx.restore(); }
    bx.save(); bx.globalAlpha = 1 - f.t / 18; bx.strokeStyle = '#ffffff'; bx.lineWidth = 1; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28 + 0.1, r0 = 16 + f.t * 2, r1 = r0 + 20 + (i % 3) * 8; bx.beginPath(); bx.moveTo(X + Math.cos(a) * r0, Y + Math.sin(a) * r0 * 0.7); bx.lineTo(X + Math.cos(a) * r1, Y + Math.sin(a) * r1 * 0.7); bx.stroke(); } bx.restore(); } });
}
// cura: anel e cruzes verdes subindo
{ const _nm8 = num; num = function (u, s, cor) { const r = _nm8.apply(this, arguments);
  if (AR && u && typeof s === 'string' && /^\+\d/.test(s) && /8aff9a|9be58a/i.test(String(cor))) { const X = cxu(u), Y = cyu(u);
    fx7({ max: 24, d: f => { bx.save(); bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = 1 - f.t / 24; bx.strokeStyle = '#8aff9a'; bx.beginPath(); bx.ellipse(X, Y, 6 + f.t, (6 + f.t) * 0.4, 0, 0, 7); bx.stroke(); bx.restore(); } });
    for (let i = 0; i < 5; i++) { const px = X + rr7(-8, 8); fx7({ max: 30, d: f => { const yy = Y - 4 - f.t * 0.8 - i * 3; bx.globalAlpha = 1 - f.t / 30; bx.fillStyle = '#b8ffc0'; bx.fillRect(Math.round(px) - 1, Math.round(yy), 3, 1); bx.fillRect(Math.round(px), Math.round(yy) - 1, 1, 3); bx.globalAlpha = 1; } }); } }
  return r; }; }
// derrotado: se desfaz nos próprios pixels + uma alminha
function desfazPixels7(o) {
  try { const c0 = o.spr ? o.spr(AR.tk, '') : null, c = c0 && meia(c0); if (!c || !c.width) return; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, x0 = cxu(o) - c.width / 2, y0 = cyu(o) + 2 - c.height;
    const passo = c.width * c.height > 900 ? 2 : 1; let n = 0;
    for (let y = 0; y < c.height; y += passo) for (let x = 0; x < c.width; x += passo) { const i = (y * c.width + x) * 4; if (d[i + 3] < 128 || n > 260) continue; n++; const col = 'rgb(' + d[i] + ',' + d[i + 1] + ',' + d[i + 2] + ')';
      P7({ x: x0 + x, y: y0 + y, vx: rr7(-1.6, 1.6) + (x - c.width / 2) * 0.08, vy: rr7(-2.4, -0.6) - (c.height - y) * 0.03, drag: 0.95, ay: -0.02, life: rr7(34, 64), s: passo + 1, c: col }); }
    { const X0 = cxu(o), Y0 = cyu(o) - 8; fx7({ max: 14, d: f => { bx.save(); bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = 1 - f.t / 14; bx.strokeStyle = '#ffffff'; bx.lineWidth = 2; bx.beginPath(); bx.arc(X0, Y0, 4 + f.t * 2, 0, 7); bx.stroke(); bx.restore(); } }); }
    const X = cxu(o), Y = cyu(o) - 10; fx7({ max: 50, d: f => { const yy = Y - f.t * 0.9, xx = X + Math.sin(f.t * 0.2) * 3; bx.save(); bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = 1 - f.t / 50; luz3(xx, yy, 8, '#e8f0ff', 0.6); bx.fillStyle = '#ffffff'; bx.fillRect(Math.round(xx) - 1, Math.round(yy) - 1, 3, 3); bx.restore(); } });
  } catch (e) { }
}
// textos que saem do mesmo alvo ao mesmo tempo não se empilham: cada novo nasce um degrau acima
{ const _nm9 = num; num = function (u) { const r = _nm9.apply(this, arguments); if (AR && AR.fx.length) { const e = AR.fx[AR.fx.length - 1]; if (e && e.k === 'num') { const n = AR.fx.filter(q => q !== e && q.k === 'num' && Math.abs(q.x - e.x) < 14 && q.t < 26).length; if (n) e.y -= 10 * Math.min(4, n); } } return r; }; }
