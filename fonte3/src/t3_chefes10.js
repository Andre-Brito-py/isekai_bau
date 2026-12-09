// ================= CHEFES COM ARTE NOVA (pedido do usuário: "os chefes e mini chefes não têm uma aparência tão elaborada,
// consegue melhorar? desde a aparência do primeiro chefe (que agora está na vila [ela nem tem nome...]), os mini chefes e os demais")
// - Antes os chefes eram desenhados pequenos (34x48) e na luta ainda eram REDUZIDOS PELA METADE (como a arte dos heróis, que é
//   grande): ficavam com 17x24 pontos, menores que os heróis. Agora cada chefe tem arte nova, maior e com mais detalhe, e é
//   desenhada na luta em TAMANHO REAL (canvas._nativo). Nas cenas aparece a mesma arte.
// - SABRE ganha NOME: depois do Cap. 3, conversando com ela no vale (ela dorme do lado de fora do muro), ela conta o nome de
//   verdade: TEREZA. "Sabre era o nome do cartaz." (G.flags.nomeSabre10). O nome passa a aparecer nas falas.
const NAT10 = { on: false };
{ const _m10 = meia; meia = function (c) { if (c && c._nativo && NAT10.on) return c; if (c && c._nativo) { if (!c._meia10) c._meia10 = _m10(c); return c._meia10; } return _m10(c); }; }
{ const _du10 = desenhaUnidade3; desenhaUnidade3 = function () { NAT10.on = true; try { return _du10.apply(this, arguments); } finally { NAT10.on = false; } }; }
function nat10(P) { const c = P.outline().canvas(); c._nativo = true; return c; }
const memoN10 = (k, f) => A3[k] || (A3[k] = f());
// tecido que balança: polígono com a barra ondulada
const pano10 = (P, x0, y0, x1, y1, larg, onda, R) => { const pts = [[x0, y0], [x1, y0]]; for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push([x1 + (larg * 0.5) * t, y1 + Math.sin(t * 6 + onda) * 2]); } pts.push([x0 - larg * 0.3, y1 + Math.sin(onda) * 2]); P.poly(pts, (x, y) => P.tone(R, 0.65 - (y - y0) / (y1 - y0) * 0.35 + ((x * 3) % 7 === 0 ? -0.15 : 0), x, y)); };

// ---------- SABRE / TEREZA, a Mestra-Caçadora ----------
function sabre10(f, est) {
  return memoN10('sab10' + (f % 2) + est, () => {
    const P = new Pix(52, 60), b = f % 2, atk = est === 'atk', hit = est === 'hit', CAPA = ramp('#9a1a28'), COURO = ramp('#3a2a2a'), PELE = ramp('#d8a888'), FERRO = ramp('#8a8a9a');
    // capa rasgada atrás
    pano10(P, 14, 18 + b, 30, 50, 10, f * 0.8, CAPA); for (let i = 0; i < 4; i++) P.line(12 + i * 5, 48 + (i % 2) * 2, 13 + i * 5, 52, CAPA[0]);
    // pernas e botas
    P.cyl(19, 38, 5, 14, COURO); P.cyl(27, 38, 5, 14, COURO); P.rect(18, 49, 7, 4, '#1a1418'); P.rect(26, 49, 7, 4, '#1a1418'); P.rect(18, 49, 7, 1, '#5a4a48');
    // tronco: couraça de couro com tiras
    P.ball(25, 31, 8, 10, COURO, { amb: 0.3 }); for (let i = 0; i < 3; i++) P.line(18, 26 + i * 5, 32, 24 + i * 5, '#5a3a32');
    P.rect(19, 37, 13, 2, '#2a1a1a'); P.rect(24, 36, 3, 3, '#ffd040'); P.p(25, 37, '#fff4a0');   // cinto com a fivela de cera dourada
    // ombreira de metal e a corrente enrolada no braço
    P.ball(17, 23 + b, 4, 3, FERRO); P.ball(33, 23 + b, 4, 3, FERRO);
    const ab = atk ? -10 : 0;
    P.cyl(14, 24 + b, 4, 12, COURO); P.cyl(33, 24 + b + ab, 4, 12, COURO);
    for (let i = 0; i < 5; i++) { P.p(14 + (i % 2) * 2, 26 + i * 2 + b, FERRO[3]); P.p(33 + (i % 2) * 2, 26 + i * 2 + b + ab, FERRO[3]); }
    // as duas correntes com gancho
    if (atk) { for (let i = 0; i < 12; i++) { const a = -1.2 + i * 0.2, x = 35 + Math.cos(a) * (6 + i), y = 16 + Math.sin(a) * (6 + i) - 6; P.rect(x, y, 2, 2, i % 2 ? FERRO[3] : FERRO[1]); } P.poly([[48, 2], [51, 6], [47, 8], [49, 5]], FERRO[4]); }
    else { for (let i = 0; i < 9; i++) P.rect(36 + (i % 2), 35 + i * 2 + b, 2, 2, i % 2 ? FERRO[3] : FERRO[1]); P.poly([[36, 53], [40, 55], [37, 57], [38, 55]], FERRO[4]); }
    for (let i = 0; i < 9; i++) P.rect(12 - (i % 2), 35 + i * 2 + b, 2, 2, i % 2 ? FERRO[3] : FERRO[1]); P.poly([[11, 53], [7, 55], [10, 57], [9, 55]], FERRO[4]);
    // cabeça: meia-máscara de couro, olho de vidro azul, a trança branca
    P.ball(25, 12 + b, 6, 7, PELE, { amb: 0.35 }); P.poly([[19, 12 + b], [31, 12 + b], [31, 17 + b], [19, 17 + b]], COURO[1]); P.line(19, 12 + b, 31, 12 + b, COURO[3]);
    P.rect(21, 10 + b, 3, 2, '#1a1a2a'); P.rect(27, 10 + b, 3, 2, '#5ac8ff'); P.p(28, 10 + b, '#e8ffff');
    P.ball(25, 6 + b, 7, 4, ramp('#e8e8f0')); for (let i = 0; i < 9; i++) P.rect(31 + (i > 5 ? 1 : 0), 8 + i * 3 + b, 3, 3, i % 2 ? '#c8c8d8' : '#f0f0f8');   // trança
    P.line(19, 4 + b, 29, 2 + b, '#3a2a2a');   // faixa na testa
    if (hit) for (let i = 0; i < P.c.length; i++) if (P.c[i] && i % 3 === 0) P.c[i] = '#ffffff';
    return nat10(P);
  });
}
// ---------- O "BAÚ DO PEDÁGIO" ----------
function bauPedagio10(f, est) {
  return memoN10('bpd10' + (f % 2) + est, () => {
    const P = new Pix(56, 54), b = f % 2, atk = est === 'atk', MAD = ramp('#7a4a26'), LAT = ramp('#c8902a'), FER = ramp('#5a5a6a');
    // perninhas
    for (const x of [14, 22, 32, 40]) { P.cyl(x, 44, 4, 8, ramp('#5a3a22')); P.rect(x - 1, 51, 6, 2, '#2a1a10'); }
    // corpo do baú (barriga)
    P.ball(28, 36 + b, 20, 11, MAD, { amb: 0.3 }); P.rect(8, 26 + b, 41, 12, MAD[2]); for (let y = 27; y < 46; y += 4) P.line(9, y + b, 48, y + b, MAD[1]);
    for (const x of [10, 27, 44]) { P.rect(x, 25 + b, 3, 21, LAT[2]); P.rect(x, 25 + b, 1, 21, LAT[4]); for (let y = 27; y < 45; y += 5) P.p(x + 1, y + b, LAT[0]); }
    // tampa (aberta no ataque) com a fenda de moeda
    const ab = atk ? -9 : 0;
    P.poly([[7, 26 + b], [49, 26 + b], [47, 14 + b + ab], [9, 14 + b + ab]], (x, y) => P.tone(MAD, 0.75 - (y - 14) * 0.02, x, y)); P.rect(8, 13 + b + ab, 40, 3, LAT[3]);
    P.rect(22, 18 + b + ab, 12, 2, '#140c10');   // a fenda
    if (atk) { P.rect(10, 18 + b, 37, 8, '#3a0a14'); for (let i = 0; i < 9; i++) P.ball(12 + i * 4, 18 + b, 2, 2, LAT); for (let i = 0; i < 9; i++) P.poly([[11 + i * 4, 26 + b], [15 + i * 4, 26 + b], [13 + i * 4, 22 + b]], '#f0e8d0'); P.poly([[22, 24 + b], [34, 24 + b], [30, 32 + b], [24, 32 + b]], '#d84a5a'); }
    // olhos: dois lampiões
    for (const x of [17, 39]) { P.ball(x, 32 + b, 3, 3, ramp('#ffd060')); P.p(x, 31 + b, '#ffffff'); }
    if (!atk) { for (let i = 0; i < 8; i++) P.poly([[14 + i * 4, 38 + b], [18 + i * 4, 38 + b], [16 + i * 4, 41 + b]], '#f0e8d0'); }
    // a cancela listrada em cima e a catraca do lado
    for (let i = 0; i < 9; i++) P.rect(6 + i * 5, 6 + b + ab, 5, 4, i % 2 ? '#e8e8e8' : '#c82a2a'); P.cyl(4, 4 + b + ab, 3, 9, FER);
    P.cyl(50, 28 + b, 3, 10, FER); P.line(51, 28 + b, 55, 22 + b, FER[3]); P.line(51, 30 + b, 55, 36 + b, FER[3]);
    // a placa
    P.rect(18, 46 + b, 20, 6, '#e8dcb0'); P.line(18, 46 + b, 37, 46 + b, '#8a6a3a'); for (let i = 0; i < 6; i++) P.p(21 + i * 3, 49 + b, '#c82a2a');
    if (est === 'hit') for (let i = 0; i < P.c.length; i++) if (P.c[i] && i % 3 === 0) P.c[i] = '#ffffff';
    return nat10(P);
  });
}
// ---------- BENEDITO LANCE-ALTO, o Leiloeiro ----------
function leiloeiro10(f, est) {
  return memoN10('lei10' + (f % 2) + est, () => {
    const P = new Pix(52, 62), b = f % 2, atk = est === 'atk', CASACA = ramp('#8a1a3a'), COL = ramp('#e8d8a0'), PELE = ramp('#e0b090'), PRETO = ramp('#2a2430');
    P.cyl(19, 44, 6, 14, PRETO); P.cyl(27, 44, 6, 14, PRETO); P.rect(17, 56, 9, 4, '#0a0810'); P.rect(26, 56, 9, 4, '#0a0810'); P.p(19, 57, '#6a6a7a'); P.p(28, 57, '#6a6a7a');
    // casaca com cauda
    P.poly([[13, 24 + b], [37, 24 + b], [41, 50], [33, 52], [25, 46], [17, 52], [9, 50]], (x, y) => P.tone(CASACA, 0.7 - (y - 24) * 0.012 + (x < 25 ? 0.08 : 0), x, y));
    P.ball(25, 34 + b, 9, 10, ramp('#d8c070'), { amb: 0.3 });   // colete dourado (barriga de quem come bem)
    for (let i = 0; i < 4; i++) P.p(25, 28 + i * 4 + b, '#5a3a10');
    P.line(25, 32 + b, 32, 36 + b, '#ffd860'); P.ball(32, 37 + b, 2, 2, ramp('#ffd860'));   // corrente do relógio
    P.poly([[20, 22 + b], [30, 22 + b], [25, 28 + b]], COL[3]); P.rect(23, 24 + b, 4, 2, '#c82a2a');   // gola e gravata
    // braço esquerdo com a plaquinha de lance; o direito com o MARTELO
    P.cyl(9, 25 + b, 5, 14, CASACA); P.rect(5, 37 + b, 10, 7, '#f0e8d0'); P.line(5, 37 + b, 14, 37 + b, '#8a6a3a'); P.rect(7, 39 + b, 6, 1, '#c82a2a'); P.rect(8, 41 + b, 4, 1, '#2a2430');
    const ma = atk ? -14 : 0;
    P.cyl(37, 25 + b + (atk ? -6 : 0), 5, 13, CASACA); P.line(41, 34 + b + ma, 46, 22 + b + ma, '#6a4a2a', 2); P.rect(42, 16 + b + ma, 9, 7, '#8a5a2a'); P.rect(42, 16 + b + ma, 9, 2, '#b07a3a'); P.rect(42, 21 + b + ma, 9, 1, '#ffd860');
    // cabeça: bochechas, bigode, monóculo, cartola com faixa de ouro
    P.ball(25, 15 + b, 7, 7, PELE, { amb: 0.35 }); P.ball(20, 17 + b, 2, 2, ramp('#e89080')); P.ball(30, 17 + b, 2, 2, ramp('#e89080'));
    P.rect(21, 13 + b, 2, 2, '#1a1a2a'); P.ball(29, 14 + b, 3, 3, ramp('#a8d8f0')); P.p(29, 13 + b, '#ffffff'); P.line(31, 15 + b, 34, 24 + b, '#ffd860');
    P.poly([[18, 19 + b], [25, 18 + b], [32, 19 + b], [29, 21 + b], [25, 20 + b], [21, 21 + b]], '#4a3020');
    P.rect(16, 7 + b, 18, 2, PRETO[1]); P.cyl(18, -2 + b + 2, 14, 9, PRETO); P.rect(18, 4 + b, 14, 2, '#ffd860'); P.rect(15, 8 + b, 20, 2, PRETO[2]);
    if (est === 'hit') for (let i = 0; i < P.c.length; i++) if (P.c[i] && i % 3 === 0) P.c[i] = '#ffffff';
    return nat10(P);
  });
}
// ---------- WYRM DE GEADA (e o do Tributo, dourado) ----------
function wyrm10(f, est, ouro) {
  return memoN10('wy10' + (f % 2) + est + (ouro ? 'o' : ''), () => {
    const P = new Pix(76, 50), b = f % 2, atk = est === 'atk', E = ramp(ouro ? '#c8a050' : '#6ab0e0'), BAR = ramp(ouro ? '#f0e0a0' : '#d8f0ff'), CR = ramp(ouro ? '#ffd860' : '#a8e8ff');
    // corpo serpente em ondas (gomos)
    const pts = []; for (let i = 0; i <= 26; i++) { const t = i / 26; pts.push([6 + t * 52, 36 - Math.sin(t * 7 + f * 0.6) * 7 - t * 6]); }
    pts.forEach(([x, y], i) => { const r = 3 + Math.sin(i / 26 * Math.PI) * 4; P.ball(x, y, r, r, E, { amb: 0.3 }); });
    pts.forEach(([x, y], i) => { if (i % 2) return; const r = 3 + Math.sin(i / 26 * Math.PI) * 4; P.rect(x - 1, y + r - 2, 3, 2, BAR[2]); });
    // espinhos de cristal no dorso
    pts.forEach(([x, y], i) => { if (i % 3 || i < 3) return; const r = 3 + Math.sin(i / 26 * Math.PI) * 4; P.poly([[x - 2, y - r + 1], [x + 2, y - r + 1], [x + 1, y - r - 5 - (i % 2) * 2]], (xx, yy) => P.tone(CR, 0.9 - (y - yy) * 0.06, xx, yy)); });
    // nadadeira-asa
    P.poly([[34, 26 + b], [26, 8 + b * 2], [40, 14], [46, 6 + b], [44, 24]], (x, y) => P.tone(ramp(ouro ? '#e8c070' : '#a8d8f0'), 0.55 + (x % 4 === 0 ? 0.25 : 0), x, y));
    // cabeça
    const [hx, hy] = pts[26], ha = atk ? 4 : 0;
    P.ball(hx + 6, hy - 2, 8, 6, E, { amb: 0.35 }); P.poly([[hx + 10, hy - 4], [hx + 20, hy - 1 + ha], [hx + 10, hy + 2]], E[3]);
    if (atk) { P.poly([[hx + 10, hy + 2], [hx + 19, hy + 5 + ha], [hx + 10, hy + 5]], E[1]); for (let i = 0; i < 4; i++) P.p(hx + 11 + i * 2, hy + 2, '#ffffff'); for (let i = 0; i < 8; i++) P.p(hx + 21 + i, hy + 1 + (i % 3), i % 2 ? '#ffffff' : CR[3]); }
    P.poly([[hx + 2, hy - 7], [hx - 4, hy - 16], [hx + 5, hy - 9]], CR[3]); P.poly([[hx + 6, hy - 7], [hx + 4, hy - 17], [hx + 9, hy - 8]], CR[4]);   // chifres
    P.rect(hx + 8, hy - 4, 2, 2, ouro ? '#ff4a2a' : '#2a4aff'); P.p(hx + 8, hy - 4, '#ffffff');
    // cauda com leque de gelo
    P.poly([[4, 38], [0, 30 + b], [2, 42], [0, 48 - b], [8, 40]], CR[3]);
    if (est === 'hit') for (let i = 0; i < P.c.length; i++) if (P.c[i] && i % 3 === 0) P.c[i] = '#ffffff';
    return nat10(P);
  });
}
// ---------- SARÇA, a Guardiã (a dragoa do Tributo) ----------
function sarca10(f, est, adulta) {
  return memoN10('sar10' + (f % 2) + est + (adulta ? 'a' : ''), () => {
    const Wd = adulta ? 84 : 72, P = new Pix(Wd, 62), b = f % 2, atk = est === 'atk', E = ramp('#b8302a'), VEN = ramp('#f0a060'), AS = ramp('#8a1a2a'), CH = ramp(adulta ? '#ffd860' : '#e8c890'), o = adulta ? 6 : 0;
    // asa de trás
    P.poly([[30 + o, 24], [12 + o, 2 - b * 2], [4 + o, 10], [8 + o, 18], [2 + o, 26], [24 + o, 32]], (x, y) => P.tone(AS, 0.35 + ((x + y) % 6 === 0 ? 0.3 : 0), x, y));
    for (const [x, y] of [[12, 2], [4, 10], [2, 26]]) P.line(30 + o, 24, x + o, y - (x === 12 ? b * 2 : 0), AS[0]);
    // cauda com espinhos (sarça)
    const cauda = []; for (let i = 0; i <= 12; i++) cauda.push([8 + o - i * 0.6 + Math.sin(i * 0.5 + f * 0.5) * 2, 44 + i * 0.4]);
    P.poly([[16 + o, 40], [26 + o, 46], [2, 52], [0, 48]], E[1]); for (let i = 0; i < 5; i++) P.poly([[4 + i * 4, 49 - i], [6 + i * 4, 49 - i], [5 + i * 4, 44 - i]], CH[2]);
    // patas
    for (const x of [24, 34, 44, 52]) { P.cyl(x + o, 46, 6, 12, E); for (let k = 0; k < 3; k++) P.rect(x + o + k * 2, 57, 1, 3, '#f0e8d0'); }
    // corpo e barriga
    P.ball(40 + o, 40 + b, 18, 11, E, { amb: 0.3 }); P.ball(42 + o, 44 + b, 12, 6, VEN, { amb: 0.4 }); for (let i = 0; i < 5; i++) P.line(32 + o + i * 4, 41 + b, 33 + o + i * 4, 49 + b, VEN[1]);
    // pescoço e cabeça
    const hx = Wd - 16, hy = 16 + b + (atk ? 4 : 0);
    P.poly([[48 + o, 34 + b], [56 + o, 30 + b], [hx - 2, hy + 6], [hx - 8, hy + 10], [52 + o, 42 + b]], (x, y) => P.tone(E, 0.62, x, y));
    P.ball(hx, hy, 9, 7, E, { amb: 0.35 }); P.poly([[hx + 4, hy - 2], [hx + 15, hy + 2], [hx + 14, hy + 5], [hx + 4, hy + 5]], E[3]);
    if (atk) { P.poly([[hx + 4, hy + 5], [hx + 14, hy + 6], [hx + 4, hy + 9]], '#3a0a10'); for (let i = 0; i < 4; i++) P.p(hx + 6 + i * 2, hy + 5, '#ffffff'); for (let i = 0; i < 10; i++) P.ball(hx + 17 + i * 0.7, hy + 6 + Math.sin(i) * 2, 2, 2, ['#7a1a10', '#c83a18', '#f07a20', '#ffc040', '#fff0a0']); }
    P.rect(hx + 1, hy - 3, 3, 2, '#ffd040'); P.p(hx + 2, hy - 3, '#ffffff');
    // coroa de espinhos / chifres
    for (let i = 0; i < (adulta ? 6 : 4); i++) P.poly([[hx - 7 + i * 3, hy - 4], [hx - 5 + i * 3, hy - 4], [hx - 8 + i * 4, hy - 12 - (i % 2) * 3]], CH[2 + (i % 2)]);
    // espinhos no dorso
    for (let i = 0; i < 6; i++) P.poly([[28 + o + i * 4, 30 + b], [31 + o + i * 4, 30 + b], [29 + o + i * 4, 25 + b - (i % 2) * 2]], CH[2]);
    // asa da frente
    P.poly([[44 + o, 30 + b], [40 + o, 4 - b * 2], [52 + o, 12], [58 + o, 6 - b], [56 + o, 26]], (x, y) => P.tone(AS, 0.5 + ((x * 2 + y) % 7 === 0 ? 0.3 : 0), x, y));
    if (adulta) { P.ball(40 + o, 30 + b, 3, 3, ramp('#ffd860')); P.p(40 + o, 29 + b, '#ffffff'); }
    if (est === 'hit') for (let i = 0; i < P.c.length; i++) if (P.c[i] && i % 3 === 0) P.c[i] = '#ffffff';
    return nat10(P);
  });
}
// ---------- os de CAPA CINZA (o Cinza, o Faroleiro, o Fundidor): capa que não reflete luz, máscara lisa ----------
function capaCinza10(f, est, prop) {
  return memoN10('cc10' + prop + (f % 2) + est, () => {
    const P = new Pix(46, 62), b = f % 2, atk = est === 'atk', C = ['#3a3a42', '#4a4a52', '#58585f', '#64646a', '#6e6e74'];
    P.rect(17, 54, 5, 7, '#1a1a20'); P.rect(25, 54, 5, 7, '#1a1a20');
    // a capa: tons quase iguais (não reflete luz), dobras escuras
    P.poly([[8, 56], [12, 20 + b], [23, 12 + b], [34, 20 + b], [38, 56]], (x, y) => C[Math.max(0, Math.min(4, 2 + ((x - 23) % 7 === 0 ? -2 : 0) + (y > 50 ? -1 : 0)))]);
    for (let i = 0; i < 5; i++) P.line(13 + i * 5, 26 + b, 11 + i * 6, 55, C[0]);
    P.poly([[8, 56], [12, 54], [16, 57], [21, 54], [26, 57], [31, 54], [35, 57], [38, 56]], C[1]);
    // o capuz e a máscara LISA (sem rosto)
    P.poly([[14, 16 + b], [23, 2 + b], [32, 16 + b], [31, 24 + b], [15, 24 + b]], C[3]); P.ball(23, 16 + b, 6, 7, ramp('#dcdce0'), { amb: 0.4 }); P.line(18, 22 + b, 28, 22 + b, '#bcbcc4');
    if (atk) { P.rect(20, 15 + b, 2, 1, '#ffb040'); P.rect(25, 15 + b, 2, 1, '#ffb040'); }
    // a mão enluvada e o objeto
    const ya = atk ? -8 : 0;
    if (prop === 'selo') { P.ball(35, 34 + b + ya, 3, 3, ramp('#2a2a30')); P.ball(38, 34 + b + ya, 4, 4, ramp('#ffb030')); P.p(38, 33 + b + ya, '#fff0a0'); }
    if (prop === 'farol') { P.line(35, 36 + b + ya, 40, 26 + b + ya, '#4a4a52'); P.rect(36, 14 + b + ya, 9, 12, '#3a3a44'); P.rect(37, 16 + b + ya, 7, 8, '#ffe8a0'); P.rect(39, 17 + b + ya, 3, 6, '#ffffff'); P.poly([[36, 14 + b + ya], [40, 10 + b + ya], [45, 14 + b + ya]], '#3a3a44'); }
    if (prop === 'martelo') { P.line(34, 40 + b + ya, 40, 22 + b + ya, '#5a4a3a', 2); P.rect(35, 14 + b + ya, 11, 9, '#c8801a'); P.rect(36, 15 + b + ya, 9, 7, '#ffb830'); P.rect(37, 16 + b + ya, 4, 2, '#fff0a0'); }
    P.ball(34, 36 + b + ya, 3, 3, ramp('#2a2a30'));
    if (est === 'hit') for (let i = 0; i < P.c.length; i++) if (P.c[i] && i % 3 === 0) P.c[i] = '#ffffff';
    const c = nat10(P); return c;
  });
}
// ---------- SENTINELA DE BRONZE ----------
function sentinela10(f, est) {
  return memoN10('sen10' + (f % 2) + est, () => {
    const P = new Pix(60, 66), b = f % 2, atk = est === 'atk', BR = ramp('#b8803a'), BRe = ramp('#8a5a2a'), VID = ramp('#e8e0c8');
    P.cyl(20, 46, 8, 16, BRe); P.cyl(32, 46, 8, 16, BRe); P.rect(18, 60, 12, 4, BR[1]); P.rect(30, 60, 12, 4, BR[1]);
    P.ball(30, 34 + b, 16, 16, BR, { amb: 0.3 }); for (const [x, y] of [[18, 26], [42, 26], [16, 40], [44, 40], [30, 18]]) { P.ball(x, y + b, 1, 1, ramp('#ffd890')); }
    // o mostrador do relógio no peito (os ponteiros andam)
    P.ball(30, 34 + b, 9, 9, ramp('#4a3a20')); P.ball(30, 34 + b, 8, 8, VID, { amb: 0.5 }); for (let i = 0; i < 12; i++) P.p(30 + Math.round(Math.cos(i * 0.52) * 6), 34 + b + Math.round(Math.sin(i * 0.52) * 6), '#3a2a1a');
    P.line(30, 34 + b, 30 + Math.round(Math.cos(f * 0.3) * 5), 34 + b + Math.round(Math.sin(f * 0.3) * 5), '#2a1a10'); P.line(30, 34 + b, 33, 31 + b, '#c82a2a');
    // engrenagens no ombro
    for (const x of [12, 48]) { P.ball(x, 24 + b, 6, 6, BRe); for (let i = 0; i < 8; i++) P.rect(x + Math.round(Math.cos(i * 0.78 + f * 0.2) * 6) - 1, 24 + b + Math.round(Math.sin(i * 0.78 + f * 0.2) * 6) - 1, 2, 2, BR[3]); P.ball(x, 24 + b, 2, 2, ramp('#3a2a1a')); }
    // braços: punhos de malho
    const ya = atk ? -10 : 0;
    P.cyl(6, 28 + b, 6, 16, BRe); P.ball(9, 46 + b, 6, 5, BR); P.cyl(48, 28 + b + ya, 6, 16, BRe); P.ball(51, 46 + b + ya, 6, 5, BR);
    // cabeça de coruja (elmo) com olhos de lampião
    P.ball(30, 12 + b, 10, 8, BR, { amb: 0.35 }); P.poly([[20, 8 + b], [23, 0 + b], [26, 7 + b]], BR[3]); P.poly([[34, 7 + b], [37, 0 + b], [40, 8 + b]], BR[3]);
    for (const x of [25, 35]) { P.ball(x, 12 + b, 3, 3, ramp('#2a1a10')); P.ball(x, 12 + b, 2, 2, ramp(atk ? '#ff4a2a' : '#ffd060')); }
    P.poly([[28, 15 + b], [32, 15 + b], [30, 19 + b]], BR[1]);
    if (est === 'hit') for (let i = 0; i < P.c.length; i++) if (P.c[i] && i % 3 === 0) P.c[i] = '#ffffff';
    return nat10(P);
  });
}
// ---------- KAARVO, o Lobo do Inverno ----------
function kaarvo10(f, est) {
  return memoN10('kaa10' + (f % 2) + est, () => {
    const P = new Pix(64, 66), b = f % 2, atk = est === 'atk', PEL = ramp('#7a8aa8'), CL = ramp('#d8e4f0'), GE = ramp('#a8e0ff'), CO = ramp('#3a3a52');
    // cauda volumosa
    P.ball(10, 42 + b, 8, 12, PEL); P.ball(8, 36 + b, 5, 7, CL);
    // pernas de trás (digitígradas)
    P.ball(22, 52, 7, 8, PEL); P.cyl(18, 54, 5, 10, PEL); P.rect(16, 63, 9, 3, CO[1]); P.ball(42, 52, 7, 8, PEL); P.cyl(40, 54, 5, 10, PEL); P.rect(38, 63, 9, 3, CO[1]);
    // tronco peludo com peito claro e cicatrizes
    P.ball(32, 36 + b, 15, 16, PEL, { amb: 0.3 }); P.poly([[24, 24 + b], [44, 24 + b], [38, 44 + b], [34, 50 + b], [30, 44 + b]], (x, y) => P.tone(CL, 0.6 + ((x + y * 2) % 5 === 0 ? -0.25 : 0), x, y)); for (let i = 0; i < 5; i++) P.poly([[27 + i * 3, 40 + b + (i % 2) * 3], [29 + i * 3, 40 + b + (i % 2) * 3], [28 + i * 3, 46 + b + (i % 2) * 3]], CL[2]); for (let i = 0; i < 3; i++) P.line(22 + i * 3, 30 + b, 25 + i * 3, 37 + b, '#6a4a5a');
    for (let i = 0; i < 12; i++) P.p(20 + i * 2, 22 + b + (i % 2), PEL[4]);
    // ombreira de gelo e coleira de couro com runas
    P.poly([[14, 24 + b], [26, 18 + b], [28, 26 + b], [16, 30 + b]], (x, y) => P.tone(GE, 0.75 - (y - 18) * 0.03, x, y)); for (let i = 0; i < 3; i++) P.poly([[16 + i * 4, 22 + b], [19 + i * 4, 21 + b], [16 + i * 4, 14 + b - i]], GE[4]);
    P.rect(26, 22 + b, 16, 3, CO[2]); for (let i = 0; i < 4; i++) P.p(28 + i * 4, 23 + b, '#8ae0ff');
    // braços com garras
    const ya = atk ? -10 : 0;
    P.cyl(14, 30 + b, 6, 16, PEL); for (let k = 0; k < 4; k++) P.rect(13 + k * 2, 46 + b, 1, 4, '#f0f0f8');
    P.cyl(46, 28 + b + ya, 6, 16, PEL); for (let k = 0; k < 4; k++) P.line(46 + k * 2, 44 + b + ya, 47 + k * 2, 49 + b + ya, '#f0f0f8');
    // cabeça de lobo
    const hy = 12 + b + (atk ? 2 : 0);
    P.ball(32, hy, 10, 9, PEL, { amb: 0.35 }); P.poly([[36, hy - 2], [50, hy + 3], [48, hy + 7], [36, hy + 6]], PEL[3]); P.ball(36, hy + 4, 5, 3, CL);
    P.poly([[24, hy - 6], [26, hy - 18], [30, hy - 7]], PEL[2]); P.poly([[33, hy - 7], [37, hy - 18], [39, hy - 6]], PEL[2]); P.p(27, hy - 12, '#c87a8a'); P.p(36, hy - 12, '#c87a8a');
    P.rect(37, hy - 2, 3, 2, '#8af0ff'); P.p(38, hy - 2, '#ffffff'); P.rect(48, hy + 2, 2, 2, '#1a1a2a');
    if (atk) { P.poly([[38, hy + 6], [49, hy + 8], [40, hy + 11]], '#3a0a14'); for (let i = 0; i < 4; i++) P.p(40 + i * 2, hy + 7, '#ffffff'); }
    else for (let i = 0; i < 3; i++) P.p(40 + i * 3, hy + 6, '#ffffff');
    // névoa de gelo no chão
    for (let i = 0; i < 8; i++) P.p(8 + i * 7 + (f % 3), 64, '#e8f8ff');
    if (est === 'hit') for (let i = 0; i < P.c.length; i++) if (P.c[i] && i % 3 === 0) P.c[i] = '#ffffff';
    return nat10(P);
  });
}
// ---------- A AMPULHETA ----------
function ampulheta10(f, est) {
  return memoN10('amp10' + (f % 4) + est, () => {
    const P = new Pix(50, 70), atk = est === 'atk', MOL = ramp('#c8902a'), MAD = ramp('#6a3a22'), VID = '#2a2a40', AR = ramp('#e8c070'), q = f % 4;
    // tampas de madeira com metal
    for (const y of [2, 60]) { P.rect(4, y, 42, 7, MAD[2]); P.rect(4, y, 42, 2, MAD[3]); P.rect(4, y + 5, 42, 2, MAD[1]); P.rect(2, y + 2, 46, 3, MOL[2]); P.rect(2, y + 2, 46, 1, MOL[4]); }
    // colunas torneadas
    for (const x of [6, 41]) { P.cyl(x, 9, 4, 51, MOL); for (let y = 12; y < 58; y += 7) P.rect(x - 1, y, 6, 2, MOL[3]); }
    // o vidro (dois bulbos)
    P.poly([[11, 10], [39, 10], [27, 33], [27, 37], [39, 59], [11, 59], [23, 37], [23, 33]], VID); P.line(13, 12, 22, 31, '#5a5a7a'); P.line(13, 57, 22, 39, '#5a5a7a');
    // areia: em cima diminui, embaixo cresce; o fio cai
    const top = 6 + q, bot = 10 + q * 2;
    P.poly([[11 + top, 10 + top], [39 - top, 10 + top], [27, 33], [23, 33]], (x, y) => P.tone(AR, 0.7 - ((x + y) % 5 === 0 ? 0.2 : 0), x, y));
    P.poly([[11, 59], [39, 59], [34, 59 - bot], [16, 59 - bot]], (x, y) => P.tone(AR, 0.6 + ((x * 3 + y) % 7 === 0 ? 0.25 : 0), x, y)); P.ball(25, 59 - bot, 9, 3, AR);
    for (let y = 34; y < 59 - bot; y++) if ((y + q) % 3) P.p(25, y, AR[4]);
    // a menina sentada na areia de baixo (ela é a ampulheta), olhos fechados
    const my = 59 - bot - 9; P.ball(25, my + 6, 4, 4, ramp('#e8d8c8')); P.ball(25, my, 3, 3, ramp('#f0dcc8')); P.rect(22, my - 3, 7, 2, '#f0f0f0'); P.p(24, my, '#5a4a4a'); P.p(26, my, '#5a4a4a');
    // ponteiros flutuantes em volta
    for (const [a, r] of [[q * 0.4, 24], [Math.PI + q * 0.25, 26]]) { const x = 25 + Math.cos(a) * r, y = 35 + Math.sin(a) * r * 0.9; P.line(x, y, x + Math.cos(a + 1.6) * 5, y + Math.sin(a + 1.6) * 5, atk ? '#ff6a4a' : '#ffe8a0'); P.p(x, y, '#ffffff'); }
    if (atk) for (let i = 0; i < 6; i++) P.p(10 + i * 6, 34 + (i % 2) * 2, '#ffffff');
    if (est === 'hit') for (let i = 0; i < P.c.length; i++) if (P.c[i] && i % 3 === 0) P.c[i] = '#ffffff';
    return nat10(P);
  });
}
// ---------- O LEVIATÃ CALADO e a ÂNCORA DE ÂMBAR ----------
function leviata10(f, est) {
  return memoN10('lev10' + (f % 2) + est, () => {
    const P = new Pix(104, 74), b = f % 2, atk = est === 'atk', E = ramp('#2a8a88'), BAR = ramp('#a8e0c8'), CR = ramp('#68d0c8'), AM = ramp('#e8a030');
    // água (base)
    for (let x = 0; x < 104; x++) for (let y = 66; y < 74; y++) P.p(x, y, (x + y + f) % 6 === 0 ? '#c8f0f0' : y === 66 ? '#68c8d0' : '#2a6a8a');
    // corcovas atrás
    for (const [x, r] of [[14, 9], [34, 11], [56, 8]]) { P.ball(x, 66, r + 2, r, E, { amb: 0.3 }); for (let i = 0; i < 3; i++) P.poly([[x - 4 + i * 4, 66 - r + 2], [x - 2 + i * 4, 66 - r + 2], [x - 3 + i * 4, 66 - r - 4 - (i % 2) * 2]], CR[3]); }
    // pescoço que sobe da água
    const nx = 78, ny = 20 + b + (atk ? 3 : 0);
    for (let i = 0; i <= 14; i++) { const t = i / 14, x = 70 + Math.sin(t * 2.5) * 6 + t * 4, y = 66 - t * (66 - ny) ; P.ball(x, y, 10 - t * 2, 6, E, { amb: 0.3 }); if (i % 2 === 0) P.rect(x + 2, y - 2, 6, 3, BAR[2]); }
    // a âncora de âmbar CRAVADA no pescoço
    P.rect(62, 36 + b, 3, 16, AM[2]); P.rect(58, 38 + b, 11, 3, AM[3]); P.poly([[56, 50 + b], [60, 54 + b], [63, 50 + b]], AM[3]); P.poly([[64, 50 + b], [67, 54 + b], [71, 50 + b]], AM[3]); P.ball(63, 35 + b, 2, 2, AM);
    for (let i = 0; i < 5; i++) P.p(66 + i, 44 + b + i, '#ffe8a0');   // veios de âmbar se espalhando
    // a cabeça
    P.ball(nx, ny, 13, 9, E, { amb: 0.35 }); P.poly([[nx + 6, ny - 3], [nx + 24, ny + 2], [nx + 22, ny + 6], [nx + 6, ny + 6]], E[3]);
    if (atk) { P.poly([[nx + 6, ny + 6], [nx + 22, ny + 8], [nx + 6, ny + 12]], '#0a2a2a'); for (let i = 0; i < 6; i++) P.poly([[nx + 8 + i * 2.5, ny + 6], [nx + 10 + i * 2.5, ny + 6], [nx + 9 + i * 2.5, ny + 9]], '#f0f0e0'); }
    else { for (let i = 0; i < 6; i++) P.p(nx + 8 + i * 2.5, ny + 6, '#f0f0e0'); P.line(nx + 6, ny + 6, nx + 22, ny + 5, '#0a2a2a'); }
    P.rect(nx + 3, ny - 3, 4, 3, '#ffd040'); P.p(nx + 4, ny - 3, '#ffffff');   // olho de âmbar
    for (let i = 0; i < 4; i++) P.poly([[nx - 8 + i * 4, ny - 6], [nx - 5 + i * 4, ny - 7], [nx - 10 + i * 5, ny - 18 - (i % 2) * 3]], CR[2 + (i % 2)]);   // barbatanas da crista
    P.poly([[nx + 12, ny + 7], [nx + 14, ny + 14 + b], [nx + 9, ny + 9]], BAR[3]); P.poly([[nx + 6, ny + 8], [nx + 6, ny + 16 - b], [nx + 3, ny + 9]], BAR[3]);   // barbilhões
    if (est === 'hit') for (let i = 0; i < P.c.length; i++) if (P.c[i] && i % 3 === 0) P.c[i] = '#ffffff';
    return nat10(P);
  });
}
function ancora10(f) {
  return memoN10('anc10' + (f % 3), () => {
    const P = new Pix(40, 52), q = f % 3, AM = ramp('#e8a030'), FE = ramp('#5a5a66');
    for (let i = 0; i < 6; i++) P.rect(18 + (i % 2), i * 3, 4, 3, i % 2 ? FE[3] : FE[1]);
    P.ball(20, 18, 5, 5, AM); P.ball(20, 18, 2, 2, ramp('#3a2a10'));
    P.cyl(18, 22, 5, 22, AM); P.rect(8, 26, 25, 4, AM[3]); P.rect(8, 26, 25, 1, AM[4]); P.ball(8, 28, 3, 3, AM); P.ball(33, 28, 3, 3, AM);
    P.poly([[4, 40], [20, 48], [36, 40], [33, 38], [20, 44], [7, 38]], (x, y) => P.tone(AM, 0.75 - (y - 38) * 0.04, x, y)); P.poly([[2, 36], [6, 42], [9, 38]], AM[4]); P.poly([[38, 36], [34, 42], [31, 38]], AM[4]);
    for (let i = 0; i < 4; i++) P.p(20, 26 + i * 4 + (q === i % 3 ? 0 : 1), '#fff4c0');   // runas que pulsam
    for (let i = 0; i < 6; i++) P.p(20 + Math.round(Math.cos(i + q) * 14), 30 + Math.round(Math.sin(i + q) * 14), '#ffe890');
    return nat10(P);
  });
}
// ---------- O ACENDEDOR-MOR (nativo) e A LANTERNA ACESA ----------
function vesper10(f, est) {
  return memoN10('ves10' + (f % 2) + est, () => {
    const P = new Pix(40, 66), b = f % 2, atk = est === 'atk', C = ramp('#2a3048'), PELE = ramp('#d0b8a8');
    P.rect(14, 58, 4, 7, '#14141a'); P.rect(21, 58, 4, 7, '#14141a');
    P.poly([[8, 60], [11, 22 + b], [28, 22 + b], [31, 60]], (x, y) => P.tone(C, 0.6 - (y - 22) * 0.008 + (x === 19 ? -0.3 : 0), x, y)); for (let i = 0; i < 6; i++) P.ball(20, 26 + i * 5 + b, 1, 1, ramp('#b89a5a'));
    P.rect(11, 22 + b, 17, 3, C[3]); P.poly([[15, 22 + b], [24, 22 + b], [20, 27 + b]], '#e8e0d0');
    P.cyl(6, 24 + b, 5, 18, C); P.ball(8, 43 + b, 3, 3, PELE);
    // a cabeça velha
    P.ball(20, 13 + b, 7, 8, PELE, { amb: 0.35 }); P.ball(20, 6 + b, 8, 4, ramp('#eeeef2')); P.rect(12, 8 + b, 3, 6, '#eeeef2'); P.rect(25, 8 + b, 3, 6, '#eeeef2');
    P.p(17, 13 + b, '#2a2a3a'); P.p(23, 13 + b, '#2a2a3a'); P.line(16, 11 + b, 18, 11 + b, '#8a7a6a'); P.line(22, 11 + b, 24, 11 + b, '#8a7a6a'); P.line(17, 18 + b, 23, 18 + b, '#8a6a5a'); P.line(16, 15 + b, 16, 17 + b, '#b09888'); P.line(24, 15 + b, 24, 17 + b, '#b09888');
    // o braço da lanterna, com veios de âmbar
    const ya = atk ? -10 : 0;
    P.cyl(29, 24 + b + ya / 2, 5, 16, C); for (let i = 0; i < 6; i++) P.p(30 + (i % 2) * 2, 26 + i * 3 + b + ya / 2, '#ffb040');
    P.line(32, 40 + b + ya, 32, 44 + b + ya, '#5a5a66'); P.rect(27, 44 + b + ya, 11, 13, '#3a3a44'); P.rect(28, 46 + b + ya, 9, 9, '#ffc040'); P.rect(30, 48 + b + ya, 5, 4, '#fff4c0'); P.rect(31, 49 + b + ya, 3, 2, '#2a1a10'); P.p(32, 49 + b + ya, '#ffffff');
    if (est === 'hit') for (let i = 0; i < P.c.length; i++) if (P.c[i] && i % 3 === 0) P.c[i] = '#ffffff';
    return nat10(P);
  });
}
function lanterna10(f) {
  return memoN10('lan10' + (f % 4), () => {
    const P = new Pix(28, 44), q = f % 4;
    for (let i = 0; i < 4; i++) P.rect(13, i * 2, 2, 2, i % 2 ? '#7a7a86' : '#4a4a56');
    P.poly([[6, 10], [14, 6], [22, 10]], '#3a3a44'); P.rect(5, 10, 18, 3, '#4a4a56'); P.rect(5, 36, 18, 3, '#4a4a56'); P.rect(9, 39, 10, 2, '#3a3a44');
    P.rect(6, 13, 16, 23, '#5a4a30'); P.rect(7, 13, 14, 23, '#8a6a3a'); for (const x of [5, 13, 22]) P.rect(x, 13, 1, 23, '#3a3a44');
    P.ball(14, 25, 6, 8 + (q % 2), ['#7a3a10', '#c86a18', '#f0a030', '#ffd060', '#fff4c0']); P.ball(14, 25, 4, 3, ramp('#fff4c0')); P.ball(14, 25, 2, 2, ramp('#3a1a10')); P.p(14, 24, '#ffffff');   // a chama-olho
    for (let i = 0; i < 4; i++) P.p(3 - (q + i) % 3, 16 + i * 5, '#ffd060'); for (let i = 0; i < 4; i++) P.p(25 + (q + i) % 3, 18 + i * 5, '#ffd060');
    return nat10(P);
  });
}

// na LUTA, os de tamanho de gente ficam só um pouco maiores que os heróis (pedido: "cuidado para não ficarem grandes demais"):
// redução por maioria de cor (como o meia, mas para qualquer escala)
const RED10 = new WeakMap();
function reduz10(c, k) {
  if (!c || k >= 1) return c; let M = RED10.get(c); if (!M) RED10.set(c, M = {}); if (M[k]) return M[k];
  const w = Math.max(1, Math.round(c.width * k)), h = Math.max(1, Math.round(c.height * k)), src = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, m = mk(w, h), x = m.getContext('2d'), id = x.createImageData(w, h), d = id.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x0 = Math.floor(i / k), x1 = Math.max(x0 + 1, Math.floor((i + 1) / k)), y0 = Math.floor(j / k), y1 = Math.max(y0 + 1, Math.floor((j + 1) / k)), cs = []; let tot = 0;
    for (let Y = y0; Y < Math.min(y1, c.height); Y++) for (let X = x0; X < Math.min(x1, c.width); X++) { tot++; const o = (Y * c.width + X) * 4; if (src[o + 3] > 100) cs.push([src[o], src[o + 1], src[o + 2]]); }
    if (cs.length * 2 < tot) continue;
    let best = cs[0], bn = -1; for (const a of cs) { const n = cs.filter(b => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 40).length - (a[0] + a[1] + a[2]) / 2000; if (n > bn) { bn = n; best = a; } }
    const o = (j * w + i) * 4; d[o] = best[0]; d[o + 1] = best[1]; d[o + 2] = best[2]; d[o + 3] = 255; }
  x.putImageData(id, 0, 0); m._nativo = true; return M[k] = m;
}
const ESC10 = { sabre: 0.62, leiloeiro: 0.62, bauPedagio: 0.66, cinza: 0.62, faroleiro: 0.62, fundidor: 0.62, vesper6: 0.62, lanterna6: 0.75, ampulheta: 0.72, sentinela: 0.8, kaarvo: 0.85, ancora: 0.8 };
// ---------- ligar a arte nova (luta e cenas) ----------
{ const L = (k, fn) => { if (INIM3[k]) INIM3[k].spr = fn; };
  L('sabre', (t, s) => sabre10(Math.floor(t / 20), s)); L('bauPedagio', (t, s) => bauPedagio10(Math.floor(t / 18), s)); L('leiloeiro', (t, s) => leiloeiro10(Math.floor(t / 20), s));
  L('wyrm', (t, s) => wyrm10(Math.floor(t / 20), s)); L('wyrmTributo', (t, s) => wyrm10(Math.floor(t / 20), s, true)); L('sarca', (t, s) => sarca10(Math.floor(t / 18), s)); L('sarcaAdulta', (t, s) => sarca10(Math.floor(t / 18), s, true));
  L('cinza', (t, s) => capaCinza10(Math.floor(t / 24), s, 'selo')); L('faroleiro', (t, s) => capaCinza10(Math.floor(t / 22), s, 'farol')); L('fundidor', (t, s) => capaCinza10(Math.floor(t / 22), s, 'martelo'));
  L('sentinela', (t, s) => sentinela10(Math.floor(t / 24), s)); L('kaarvo', (t, s) => kaarvo10(Math.floor(t / 14), s)); L('ampulheta', (t, s) => ampulheta10(Math.floor(t / 16), s));
  L('leviata', (t, s) => leviata10(Math.floor(t / 24), s)); L('ancora', t => ancora10(Math.floor(t / 20))); L('vesper6', (t, s) => vesper10(Math.floor(t / 24), s)); L('lanterna6', t => lanterna10(Math.floor(t / 8)));
  for (const [k, e] of Object.entries(ESC10)) if (INIM3[k]) { const f0 = INIM3[k].spr; INIM3[k].spr = function () { return reduz10(f0.apply(this, arguments), e); }; }
}
// nas CENAS: as funções antigas desenham a arte nova (a vila continua usando a versão reduzida, por causa do meia)
sabreArt = (f, e) => sabre10(f, e || ''); bauPedagioArt = (f, e) => bauPedagio10(f, e || ''); leiloeiroArt = (f, e) => leiloeiro10(f, e || '');
wyrmArt = (f, e) => wyrm10(f, e || ''); sarcaArt = (f, e) => sarca10(f, e || ''); cinzaArt = (f, e) => capaCinza10(f, e || '', 'selo'); sentinelaArt = (f, e) => sentinela10(f, e || '');
kaarvoArt = (f, e) => kaarvo10(f, e || ''); ampulhetaArt = (f, e) => ampulheta10(f, e || ''); faroleiroArt6 = (f, e) => capaCinza10(f, e || '', 'farol'); leviataArt6 = (f, e) => leviata10(f, e || '');
ancoraArt6 = f => ancora10(f); fundidorArt6 = (f, e) => capaCinza10(f, e || '', 'martelo'); lanternaAcesaArt6 = f => lanterna10(f);
// os retratos (recorte da cabeça na arte nova)
{ const R = (k, fn, sx, sy) => memo3('rt10' + k, () => { const c = mk(32, 32), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(fn(), sx, sy, 32, 32, 0, 0, 32, 32); return c; });
  if (WHO.leiloeiro) WHO.leiloeiro.portrait = () => R('lei', () => leiloeiro10(0, ''), 9, 0); if (WHO.pedagio) WHO.pedagio.portrait = () => R('bpd', () => bauPedagio10(0, ''), 12, 14);
  if (WHO.kaarvo) WHO.kaarvo.portrait = () => R('kaa', () => kaarvo10(0, ''), 18, 0); if (WHO.amp) WHO.amp.portrait = () => R('amp', () => ampulheta10(1, ''), 9, 30);
  if (WHO.sarca) WHO.sarca.portrait = () => R('sar', () => sarca10(0, ''), 44, 2); if (WHO.cinza) WHO.cinza.portrait = () => R('cin', () => capaCinza10(0, '', 'selo'), 7, 2);
  if (WHO.faroleiro6) WHO.faroleiro6.portrait = () => R('far', () => capaCinza10(0, '', 'farol'), 7, 2); if (WHO.fundidor6) WHO.fundidor6.portrait = () => R('fun', () => capaCinza10(0, '', 'martelo'), 7, 2);
  if (WHO.leviata6) WHO.leviata6.portrait = () => R('lev', () => leviata10(0, ''), 66, 6);
  retratoSabre = () => R('sab', () => sabre10(0, ''), 9, 0); if (WHO.sabre) WHO.sabre.portrait = () => retratoSabre(); }

// ---------- O NOME DA SABRE: Tereza ----------
const nomeSabre10 = () => G.flags.nomeSabre10 ? 'Tereza' : 'Sabre';
if (WHO.sabre) { const n0 = WHO.sabre.name; WHO.sabre.name = () => G.flags.nomeSabre10 ? 'Tereza (Sabre)' : (typeof n0 === 'function' ? n0() : 'Sabre'); }
{ const C = (typeof CONV_EXTRA3 !== 'undefined' ? CONV_EXTRA3 : []).find(q => q.k === 'sabre');
  if (C) { const run0 = C.run; Object.defineProperty(C, 'label', { get: () => nomeSabre10(), configurable: true });
    C.run = async function (n) {
      if (G.flags.c3Fim3 && !G.flags.nomeSabre10) {
        await say('* Do lado de fora do muro, ela afia uma corrente. Não levanta a cabeça. Mas fala primeiro, o que nunca acontece.');
        await say('Você nunca me perguntou o nome. — Todo mundo pergunta. Para pôr no cartaz, para pôr na lista de pagamento, para gritar. Você não.', 'sabre');
        const r = await escolhaD20('* Ela para de afiar.', [{ curto: 'Perguntar agora', txt: '"Qual é o seu nome?"' }, { curto: 'Esperar', txt: '(Sentar do lado, sem falar.)' }], 'n');
        if (r.i === 0) await say('...Tereza. — Sabre era o nome do cartaz. Quem paga caçador não paga Tereza. Paga a lâmina.', 'sabre');
        else await say('* Vocês ficam em silêncio até a fogueira lá dentro baixar. Então ela diz, como quem larga uma coisa pesada: "Tereza." E mais nada. Depois: "Sabre era o nome do cartaz."');
        await say('Não espalha. — ...Pode espalhar. Tanto faz. Eu cansei de ser lâmina.', 'sabre');
        await say('[Tereza. Registrado. — Ela me deixou ouvir. Isso é novo.]', 'sis');
        G.flags.nomeSabre10 = true; salvar3(); return;
      }
      return run0.apply(this, arguments);
    }; } }
{ const _vmn10 = vmMontarNPCs; vmMontarNPCs = function () { const r = _vmn10.apply(this, arguments); try { for (const n of VM.npcs || []) if (n.k === 'sabre') n.nome = nomeSabre10(); } catch (e) { } return r; }; }
