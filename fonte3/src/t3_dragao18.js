// ================= T3 v18: O DRAGÃO CRESCE (as fases do filhote) =================
// Pedido do usuário: "o Gaia vai ficar crescendo durante a história, certo? pode criar aparências para ele à medida que
// amadurece, para ir parecendo mais e mais um dragão? deixe ele bem estiloso".
// QUATRO FASES (nível E história; a cena de crescimento toca no vale, uma vez por fase):
//   1 FILHOTE        (o de sempre, chibi)
//   2 DRAGONETE      nv 18 + fim do Cap. 5: pescoço comprido, asas de verdade, dois chifres, ponta do rabo do elemento
//   3 DRAGÃO JOVEM   nv 30 + Salgema: maior, peito com veios acesos, crina de espinhos, três pares de chifres, garras
//   4 DRAGÃO ADULTO  nv 42 + a Floresta de Vidro: asas abertas para o alto, coroa de chifres, núcleo aceso no peito,
//                    runas do elemento pelo corpo (pista dos SOPROS para a T4: "o que veio antes de nós")
// Cada fase: +10% de vida e ataque (uma vez), uma técnica nova (Rasante / Asas de Tempestade / Sopro Maior), e a arte nova
// vale na luta (tamanho real), no vale, nas cenas e no retrato. Arte original, desenhada por código, para os 5 elementos.

const NOME_FASE18 = ['', 'Filhote', 'Dragonete', 'Dragão Jovem', 'Dragão'];
function faseLv18(m) { if (!m) return 1; const F = G.flags || {}; let f = 1; if (m.lv >= 18 && F.c5Fim3) f = 2; if (m.lv >= 30 && F.c6Santa) f = 3; if (m.lv >= 42 && F.c6Vidro) f = 4; return f; }
const fase18 = () => Math.max(1, Math.min((G.flags && G.flags.dragFase18) || 1, faseLv18(filhote3())));
// um segmento grosso (pescoço, rabo): bolas ao longo de uma linha, afinando
function seg18(P, pts, r0, r1, R, amb = 0.35) {
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let acc = 0; for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx_, by] = pts[i], n = Math.max(1, Math.ceil(L[i - 1] * 1.5));
    for (let k = 0; k <= n; k++) { const t = (acc + L[i - 1] * k / n) / (tot || 1), r = r0 + (r1 - r0) * t; P.ball(ax + (bx_ - ax) * k / n, ay + (by - ay) * k / n, Math.max(0.7, r), Math.max(0.7, r * 0.92), R, { amb }); }
    acc += L[i - 1]; } }
// a ponta do rabo muda com o elemento
function pontaRabo18(P, x, y, el, E, s, f) {
  const k = Math.max(1, Math.round(s));
  if (el === 'brasa') { const h = 3 + (f % 2); P.poly([[x - 2 * k, y + 1], [x, y - h * k], [x + 2 * k, y + 1]], '#ff8a30'); P.poly([[x - 1 * k, y + 1], [x, y - (h - 1) * k], [x + 1 * k, y + 1]], '#ffe890'); }
  else if (el === 'geada') { P.poly([[x, y - 4 * k], [x + 2 * k, y], [x, y + 2 * k], [x - 2 * k, y]], '#c8f0ff'); P.line(x, y - 4 * k, x, y + 2 * k, '#ffffff'); }
  else if (el === 'faisca') { P.line(x, y - 4 * k, x + 2 * k, y - 1 * k, '#f0e0ff'); P.line(x + 2 * k, y - 1 * k, x - 1 * k, y, '#f0e0ff'); P.line(x - 1 * k, y, x + 1 * k, y + 3 * k, '#ffffff'); }
  else if (el === 'luz') { P.line(x - 2 * k, y, x + 2 * k, y, '#ffffff'); P.line(x, y - 2 * k, x, y + 2 * k, '#ffffff'); P.p(x, y, '#fff8d0'); }
  else { P.ball(x, y, 1.6 * k, 2 * k, ramp('#ffc040')); P.p(x, y - k, '#fff4c0'); }
}
// o desenho de uma fase (2, 3 ou 4). f = quadro (0..3), est = '' | 'atk' | 'hit'
const mixHex18 = (a, b, t) => { const A = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), B = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16)); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
function dragaoArt18(fase, f, el, est, sc) {
  const kk = 'drg18' + fase + el + (f % 4) + est + (sc || ''); if (A3[kk]) return A3[kk];
  const E = EL_FILHOTE3[el] || EL_FILHOTE3.ambar, s = sc || [0, 1, 1, 1.4, 1.85][fase];
  const topo = Math.round([0, 0, 12, 17, 25][fase] * s), W0 = Math.round(50 * s) + 6, H0 = Math.round(38 * s) + topo;
  const P = new Pix(W0, H0), C = ramp(E.corpo), Cd = ramp(shadeHex(E.corpo, 0.72)), B = ramp(E.barriga), brilho = E.brilho;
  const Mc = mixHex18(shadeHex(E.corpo, 0.62), E.barriga, 0.22), M = ramp(Mc), Md = ramp(shadeHex(Mc, 0.7));
  const X = v => Math.round(v * s) + 3, Y = v => Math.round(v * s) + topo, R0 = v => v * s;
  const bob = [0, 1, 1, 0][f % 4], fl = [0, -2, -3, -1][f % 4] * (fase >= 3 ? 1.4 : 1), atk = est === 'atk', chao = H0 - 2;
  const osso = ramp('#d8c8a4');
  // chifre afinando (polígono), da base até a ponta
  const chifre = (x0, y0, x1, y1, w) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, px = -dy / L * w / 2, py = dx / L * w / 2;
    P.poly([[x0 + px, y0 + py], [x1, y1], [x0 - px, y0 - py]], (x, y) => P.tone(osso, 0.35 + 0.6 * (1 - Math.hypot(x - x1, y - y1) / L), x, y)); P.p(Math.round(x1), Math.round(y1), '#ffffff'); };
  // ASA de morcego: ombro -> punho -> três dedos, borda recortada entre os dedos
  const asa = (dx, dy, R, MR, atras) => {
    const g = (fase === 4 ? 1.55 : fase === 3 ? 1.25 : 1) * (atras ? 0.82 : 1), A = v => v * s * g, sx = X(22) + dx, sy = Y(18 + bob) + dy;
    const wr = atras ? [sx + A(3), sy - A(fase === 4 ? 16 : 13) + fl] : [sx - A(6), sy - A(fase === 4 ? 15 : 12) + fl], t1 = [wr[0] - A(6), wr[1] - A(fase === 4 ? 8 : 5) + fl * 0.5], t2 = [wr[0] - A(13), wr[1] + A(0.5)], t3 = [wr[0] - A(10), wr[1] + A(9)], bk = [sx - A(8), sy + A(3)];
    const puxa = (a, b, k) => [(a[0] + b[0]) / 2 + (wr[0] - (a[0] + b[0]) / 2) * k, (a[1] + b[1]) / 2 + (wr[1] - (a[1] + b[1]) / 2) * k];
    const pts = [[sx, sy], wr, t1, puxa(t1, t2, 0.32), t2, puxa(t2, t3, 0.32), t3, puxa(t3, bk, 0.28), bk];
    const yT = Math.min(...pts.map(q => q[1])), yB = Math.max(...pts.map(q => q[1]));
    P.poly(pts, (x, y) => P.tone(MR, (atras ? 0.15 : 0.3) + 0.55 * (1 - (y - yT) / (yB - yT + 1)), x, y));
    for (const t of [t1, t2, t3]) { P.line(wr[0], wr[1], t[0], t[1], R[atras ? 0 : 1], 1); P.p(Math.round(t[0]), Math.round(t[1]), R[atras ? 1 : 3]); }
    P.line(sx, sy, wr[0], wr[1], R[atras ? 1 : 2], fase >= 3 ? 2 : 1); P.line(sx, sy - 1, wr[0], wr[1] - 1, R[atras ? 2 : 4]);
    P.p(Math.round(wr[0]) - 1, Math.round(wr[1]) - 1, '#f0e8d0'); P.p(Math.round(wr[0]) - 2, Math.round(wr[1]) - 2, '#f0e8d0');   // a garra do punho
  };
  asa(Math.round(4 * s), -Math.round(2 * s), Cd, Md, true);
  // pernas do outro lado
  P.ball(X(14) + 2, Y(29 + bob), R0(3.4), R0(3.8), Cd); P.line(X(14) + 2, Y(31 + bob), X(13) + 2, chao - 1, Cd[1], Math.max(2, X(2.6) - 3)); P.ball(X(27) + 2, Y(30 + bob), R0(2.6), R0(3), Cd); P.line(X(27) + 2, Y(31 + bob), X(29) + 2, chao - 1, Cd[1], Math.max(2, X(2.2) - 3));
  // rabo (mais grosso na base, curva em S) + espinhos
  const rabo = [[X(13), Y(26 + bob)], [X(7), Y(30)], [X(2), Y(30)], [X(-1), Y(25 - (f % 2))]]; seg18(P, rabo, R0(4), R0(1.1), C);
  for (let i = 0; i < 3; i++) { const [x, y] = rabo[i]; P.poly([[x - R0(1), y - R0(3)], [x + R0(0.5), y - R0(5.2)], [x + R0(1.5), y - R0(3)]], i % 2 ? brilho : B[3]); }
  pontaRabo18(P, rabo[3][0], rabo[3][1] - Math.round(2 * s), el, E, s, f);
  // corpo
  P.ball(X(20), Y(25 + bob), R0(10), R0(7), C, { amb: 0.26 });
  P.ball(X(21), Y(28 + bob), R0(7.5), R0(3.6), B, { amb: 0.3, clip: (x, y) => y > Y(25.5 + bob) });
  for (let i = 0; i < 4; i++) P.line(X(16.5 + i * 3), Y(27.5 + bob), X(16 + i * 3), Y(31 + bob), B[1]);
  // pernas deste lado: coxa forte, canela curta, garras claras
  const perna = (x0, y0, x1, r) => { P.ball(x0, y0, R0(r), R0(r * 1.15), C, { amb: 0.38 }); P.line(x0, y0 + R0(r * 0.6), x1, chao - 1, C[1], Math.max(2, Math.round(R0(2.6)))); P.rect(x1 - Math.round(R0(1.5)), chao - 1, Math.round(R0(4.5)), 2, C[0]);
    for (let i = 0; i < 3; i++) P.p(x1 - Math.round(R0(1.5)) + i * Math.max(1, Math.round(R0(1.5))) + 1, chao, '#f0e8d0'); };
  perna(X(13), Y(28.5 + bob), X(13), 4.2); perna(X(26), Y(29 + bob), X(28), 3.2);
  // espinhos das costas
  const nE = fase >= 3 ? 6 : 4; for (let i = 0; i < nE; i++) { const x = X(12 + i * (15 / nE)), y = Y(18.2 + bob + Math.abs(i - nE / 2) * 0.35), h = R0(fase >= 3 ? 3.6 : 2.6); P.poly([[x - R0(1.4), y + 1], [x - R0(0.4), y - h], [x + R0(1.4), y + 1]], i % 2 ? B[3] : brilho); }
  // pescoço em S, grosso na base
  const pesc = [[X(26), Y(22 + bob)], [X(30), Y(18 + bob)], [X(31), Y(13 + bob)], [X(33), Y(10 + bob)]]; seg18(P, pesc, R0(4.2), R0(2.9), C);
  for (let i = 0; i < 4; i++) P.line(X(28.4 + i * 0.9), Y(21.5 - i * 3 + bob), X(30.2 + i * 0.9), Y(21 - i * 3 + bob), B[2]);
  if (fase >= 3) for (let i = 0; i < 4; i++) { const x = X(27 + i * 1.6), y = Y(18 - i * 2.6 + bob); P.poly([[x, y], [x - R0(4), y - R0(2)], [x - R0(0.6), y + R0(1.6)]], i % 2 ? brilho : C[4]); }
  // cabeça: crânio, focinho em cunha, sobrancelha, bochecha com espinho
  const hx = X(35), hy = Y(9 + bob), jaw = atk ? Math.round(R0(2.6)) : 0;
  P.ball(hx, hy, R0(5.2), R0(4.4), C, { amb: 0.3 });
  P.poly([[hx - R0(0.5), hy - R0(3)], [hx + R0(9), hy - R0(0.6)], [hx + R0(9.2), hy + R0(1.4)], [hx + R0(1), hy + R0(2.4)]], (x, y) => P.tone(C, 0.55 + (hy - y) * 0.04, x, y));
  P.poly([[hx - R0(1.5), hy + R0(1.8)], [hx + R0(8), hy + R0(2) + jaw], [hx + R0(7), hy + R0(3.4) + jaw], [hx - R0(1.5), hy + R0(4)]], C[1]);
  if (atk) { P.poly([[hx + R0(1), hy + R0(2.1)], [hx + R0(8.5), hy + R0(1.6)], [hx + R0(7.5), hy + R0(2.1) + jaw]], '#2a0a0a'); P.poly([[hx + R0(5), hy + R0(2.3)], [hx + R0(11), hy + R0(1.4) + jaw / 2], [hx + R0(5), hy + R0(2.3) + jaw]], brilho); for (let i = 0; i < 3; i++) P.p(hx + Math.round(R0(2 + i * 2.2)), hy + Math.round(R0(2.2)), '#ffffff'); }
  P.p(hx + Math.round(R0(8)), hy - Math.round(R0(0.2)), C[0]);
  P.poly([[hx - R0(3), hy + R0(1.5)], [hx - R0(6.5), hy + R0(3.5)], [hx - R0(2), hy + R0(3)]], C[3]);   // espinho da bochecha
  P.line(hx - Math.round(R0(1.8)), hy - Math.round(R0(2.2)), hx + Math.round(R0(2.6)), hy - Math.round(R0(1.6)), C[0], fase >= 3 ? 2 : 1);   // sobrancelha
  const oc = fase >= 4 ? brilho : fase === 2 ? '#fff0b0' : '#ffe080';
  P.rect(hx - Math.round(R0(0.6)), hy - Math.round(R0(1.1)), Math.max(2, Math.round(R0(fase === 2 ? 2.8 : 2.4))), Math.max(1, Math.round(R0(fase === 2 ? 1.8 : 1.2))), oc); P.rect(hx + Math.round(R0(0.6)), hy - Math.round(R0(1.1)), 1, Math.max(1, Math.round(R0(1.3))), '#1a0c08');
  // chifres (para trás), mais e maiores a cada fase
  const ch = fase === 2 ? [[hx - R0(1.5), hy - R0(3), hx - R0(6.5), hy - R0(6), 2], [hx + R0(0.5), hy - R0(3.4), hx - R0(3), hy - R0(8), 2]] : [[hx - R0(1.5), hy - R0(3), hx - R0(9.5), hy - R0(6.5), R0(2.2)], [hx + R0(0.5), hy - R0(3.4), hx - R0(4.5), hy - R0(11), R0(2.2)]];
  if (fase >= 3) ch.push([hx - R0(3.5), hy - R0(0.5), hx - R0(10), hy - R0(1.2), R0(1.8)]);
  if (fase >= 4) { ch[1] = [hx + R0(0.5), hy - R0(3.6), hx - R0(5), hy - R0(13), R0(2.6)]; ch.push([hx + R0(2.5), hy - R0(3.4), hx + R0(1.5), hy - R0(7.5), R0(1.5)]); }
  for (const [a, b, c2, d, w] of ch) chifre(a, b, c2, d, Math.max(2, w));
  // a asa da frente
  asa(0, 0, C, M, false);
  // FASE 3+: veios acesos no peito; FASE 4: núcleo, runas e brasinhas
  if (fase >= 3) for (let i = 0; i < 3; i++) P.line(X(25 + i * 1.2), Y(22.5 + bob), X(27 + i * 1.2), Y(28 + bob), i === 1 ? '#ffffff' : brilho);
  if (fase >= 4) { P.ball(X(27), Y(25 + bob), R0(2), R0(2.2), ramp(brilho), { amb: 0.85 }); P.p(X(27), Y(25 + bob), '#ffffff');
    for (let i = 0; i < 6; i++) { const x = X(11 + i * 3), y = Y(21.5 + bob + (i % 2)); P.p(x, y, brilho); if (i % 2) P.p(x + 1, y - 1, brilho); else P.p(x - 1, y + 1, brilho); }
    if (el === 'brasa' || el === 'ambar') for (let i = 0; i < 3; i++) { const x = X(14 + i * 5), y = Y(15.5 + bob), h = 3 + ((f + i) % 3); P.poly([[x - 2, y], [x, y - h], [x + 2, y]], '#ff8a30'); P.p(x, y - 1, '#ffe890'); } }
  if (est === 'hit') for (let i = 0; i < P.c.length; i++) if (P.c[i] && i % 3 === 0) P.c[i] = '#ffffff';
  const c = P.outline().canvas(); c._esq = false; c._nativo = true; return A3[kk] = c;
}
// o desenho do dragão de agora (fase atual): para a luta, o vale, as cenas
function sprDragao18(t, est) { const fz = fase18(); if (fz < 2) return null; return dragaoArt18(fz, Math.floor(t / (fz >= 4 ? 16 : 13)), elF3(), est || ''); }
{ const _fa18 = filhoteArt3; window.filhoteArtBase18 = _fa18;
  filhoteArt3 = function (f, el = elF3(), est = '', k = 1) { const m = filhote3(); if (m && el === elF3() && !filhoteArt3.npc18 && fase18() >= 2) return dragaoArt18(fase18(), f, el, est || ''); return _fa18.apply(this, arguments); }; }
// os dragões do Ninho (NPCs) continuam filhotes de outra família
{ const _sg18 = sprGente12; sprGente12 = function (n) { if (n && (n.p === 'dragaoP' || n.p === 'dragaoP2')) { filhoteArt3.npc18 = true; try { return _sg18.apply(this, arguments); } finally { filhoteArt3.npc18 = false; } } return _sg18.apply(this, arguments); }; }
const ESC_LUTA18 = [0, 0, 1, 1.2, 1.3];   // na luta o adulto é desenhado numa escala menor (nítido), para não engolir os vizinhos
{ const _sf18 = sprFilhote3; sprFilhote3 = function (t, s) { const fz = fase18(); if (fz < 2) return _sf18.apply(this, arguments); if (!AR) return sprDragao18(t, s); return dragaoArt18(fz, Math.floor(t / (fz >= 4 ? 16 : 13)), elF3(), s || '', ESC_LUTA18[fz]); }; }
// o retrato acompanha a fase
WHO.filhote.portrait = () => memo3('rFil18' + elF3() + fase18(), () => { const fz = fase18(), c = mk(32, 32), x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  if (fz < 2) { x.drawImage(filhoteArtBase18(0, elF3(), '', 1), 12, 2, 14, 14, 2, 2, 28, 28); return c; }
  const a = dragaoArt18(fz, 0, elF3(), ''), s = [0, 1, 1, 1.4, 1.85][fz], oy = Math.round([0, 0, 12, 17, 25][fz] * s), hx = Math.round(37 * s) + 3, hy = Math.round(8 * s) + oy, r = Math.round(9 * s);
  x.fillStyle = '#1a1220'; x.fillRect(0, 0, 32, 32); x.drawImage(a, hx - r, hy - r, r * 2, r * 2, 0, 0, 32, 32); return c; });

// ---------- as técnicas de cada fase ----------
Object.assign(TEC3, {
  rasante18: { quem: 'filhote', fase18: 2, nm: 'Rasante', ac: 3, t: 10, pm: 0, rec: 1, alc: [1, 4], alvo: 'ini', d: 'DRAGONETE: voa baixo até o alvo e passa rasgando: x1,1 e pode deixar TONTO.',
    run: async (u, o) => { await golpe(u, o, 1.1); if (o.hp > 0) aplicarEst3(o, 'tonto', 1, 35); } },
  asas18: { quem: 'filhote', fase18: 3, nm: 'Asas de Tempestade', ac: 4, t: 25, pm: 0, rec: 3, alvo: 'si', d: 'DRAGÃO JOVEM: bate as asas: x0,7 em todo inimigo a até 2, e EMPURRA.',
    run: async (u) => { sfx('crit'); shake(5); if (typeof FX16 !== 'undefined') FX16.push({ anel: true, x: cxu(u), y: cyu(u) - 10, life: 24, max: 24, c: EL_FILHOTE3[u.el || 'ambar'].brilho, r: 34 });
      for (const q of AR.u.slice()) if (q.lado === 'e' && q.hp > 0 && ad(q, u) <= 2) { await golpe(u, q, 0.7, false, true); if (q.hp > 0 && typeof empurrar === 'function') await empurrar(u, q); } } },
  soproMaior18: { quem: 'filhote', fase18: 4, nm: 'Sopro Maior', ac: 5, t: 45, pm: 0, rec: 3, alc: [1, 4], alvo: 'ini', d: 'DRAGÃO: o sopro inteiro do elemento: x1,5 no alvo e x0,9 em quem estiver a 1 dele.',
    run: async (u, o) => { const el = u.el || 'ambar', T0 = TIPO3; try { if (typeof soproAnim16 === 'function') await soproAnim16(u, o, el === 'geada' ? 'geada' : 'brasa'); TIPO3 = EL_FILHOTE3[el].tipo;
      await golpe(u, o, 1.5, true); for (const q of AR.u.slice()) if (q !== o && q.lado === 'e' && q.hp > 0 && ad(q, o) === 1) await golpe(u, q, 0.9, true);
      if (o.hp > 0) aplicarEst3(o, { brasa: 'queimando', geada: 'lento', faisca: 'tonto', luz: 'tonto', ambar: 'fraco' }[el] || 'fraco', 2, 60); } finally { TIPO3 = T0; } } }
});
{ const _td18 = tecsDe3; tecsDe3 = function (u) { const L = _td18.apply(this, arguments); return L.filter(k => !TEC3[k].fase18 || (u && u.id === 'filhote' && fase18() >= TEC3[k].fase18)); }; }
{ const _ta18 = tecsDe3; tecsDe3 = function (u) { const L = _ta18.apply(this, arguments); if (u && u.id === 'filhote') for (const k of ['rasante18', 'asas18', 'soproMaior18']) if (!L.includes(k) && fase18() >= TEC3[k].fase18) L.push(k); return L; }; }

// ---------- a cena de crescer (no vale, uma vez por fase) ----------
const pendente18 = () => { const m = filhote3(); return !!m && faseLv18(m) > ((G.flags && G.flags.dragFase18) || 1); };
const FALA_FASE18 = {
  2: [['* De manhã, ' + '%N' + ' não está no ninho. Está no telhado da Casa do Baú, de asas abertas pela primeira vez. Asas DE VERDADE, finas, com osso e pele, que pegam o vento.'],
      ['lume', 'Ele... ele está VOANDO? Um metro! Ele voou um metro! — Eu vou chorar. Eu já estou chorando.'],
      ['rita', 'Pescoço comprido, chifre novo, cara de quem acha que manda no telhado. — É. Cresceu.'],
      ['sis', '[DRAGONETE. O corpo entendeu que é dragão. A cabeça ainda não. — Técnica nova: RASANTE.]']],
  3: [['* ' + '%N' + ' passou a noite inteira ao lado da forja, sem dormir, trocando de pele. De manhã, a pele velha está no chão como uma capa vazia. E ele está do tamanho de uma carroça.'],
      ['n', '* Três pares de chifres. Uma crina de espinhos descendo pelo pescoço. E no peito, por baixo das escamas, veios que acendem quando ele respira.'],
      ['tiago', 'Ele não cabe mais no banco do ônibus. — Ele vai querer ir no banco do ônibus. Eu sei que vai.'],
      ['lume', 'Vem cá. Vem cá, você. — Ele ainda deita a cabeça no meu colo. Só que agora a cabeça é do tamanho de mim.'],
      ['sis', '[DRAGÃO JOVEM. Os dragões do Norte chamam isso de "a primeira pele". — Técnica nova: ASAS DE TEMPESTADE.]']],
  4: [['* Naquela noite, ninguém no vale dorme. ' + '%N' + ' sobe no alto da colina e abre as asas, inteiras, para o céu. Elas cobrem a lua.'],
      ['n', '* Uma coroa de chifres. Um núcleo aceso no meio do peito, como uma forja que respira. E pelo corpo, letras. Marcas que ninguém pintou, que brilham na cor do elemento dele e que nenhum livro do vale sabe ler.'],
      ['sis', '[...Eu também não sei ler. É a primeira vez que eu digo isso. — São mais velhas que a Coroa. Mais velhas que os dragões do Norte.]'],
      ['n', '* E então ele ruge. Não é o rugidinho de filhote. É um rugido que faz os lampiões do Osvaldo tremerem até a estrada. Lá longe, nas montanhas do Norte, alguma coisa muito grande e muito velha abre um olho.'],
      ['rita', '...Eu lembro quando ele cabia numa panela.'],
      ['lume', 'Ele ainda cabe. — No coração, Rita. Não estraga.'],
      ['sis', '[DRAGÃO. Adulto. — Técnica nova: SOPRO MAIOR. E... o Juiz do Ninho vai querer ver ele. Eu tenho certeza.]']]
};
async function cenaCrescer18() {
  const m = filhote3(); if (!m) return; const de = (G.flags.dragFase18 || 1), para = Math.min(4, de + 1);
  const nome = m.nome || 'O filhote', lin = s => s.replace(/%N/g, nome);
  const atorD = (fz) => ({ x: 176, y: 182, img: t => fz < 2 ? filhoteArtBase18(Math.floor(t / 14), elF3(), '', 1) : dragaoArt18(fz, Math.floor(t / 13), elF3(), '') });
  cena3(t => bgVale3(t, para === 4 ? 'noite' : 'manha'), [atorEu(96, 172), atorLume3(130, 170), atorSp('rita', 62, 170), atorD(de)]); await fadeIn(14);
  await say(lin(FALA_FASE18[para][0][0]));
  // o brilho da troca
  sfx('rune'); for (let i = 0; i < 3; i++) { shake(4 + i * 3); await wait(10); }
  cena3(t => { bgVale3(t, para === 4 ? 'noite' : 'manha'); const k = Math.max(0, 1 - t / 50); if (k > 0) { bx.fillStyle = 'rgba(255,240,200,' + (k * 0.8) + ')'; bx.fillRect(0, 0, W, H); } luz3(176, 160, 40 + 10 * para, EL_FILHOTE3[elF3()].brilho, 0.25); }, [atorEu(96, 172), atorLume3(130, 170), atorSp('rita', 62, 170), atorD(para)]);
  sfx('crit');
  for (const [who, s] of FALA_FASE18[para].slice(1)) await say(lin(s), who === 'n' ? undefined : who);
  G.flags.dragFase18 = para;
  // fica mais forte (uma vez por fase)
  m.mhp = Math.round(m.mhp * 1.1); m.atkF = Math.round(m.atkF * 1.1); m.atkM = Math.round(m.atkM * 1.1); m.defF += 4; m.defM += 4; m.hp = m.mhp; if (para >= 3) m.ps = Math.max(m.ps || 4, 5);
  m.papel = NOME_FASE18[para] + ' de ' + (EL_FILHOTE3[m.el] || EL_FILHOTE3.ambar).nm + '. ' + ['', '', 'Já voa baixo.', 'Asas de tempestade, peito aceso.', 'Um dragão de verdade. Marcas que ninguém sabe ler.'][para];
  await say('[' + nome.toUpperCase() + ' CRESCEU: ' + NOME_FASE18[para].toUpperCase() + '. +10% de vida e ataque' + (para >= 3 ? ', +1 passo' : '') + '.]', 'sis');
  salvar3(); await fadeOut(14);
}
// no vale andável: quando uma fase nova fica pronta e o baú está parado, a cena toca
{ const _vmA18 = vmAtualiza; vmAtualiza = function () { const r = _vmA18.apply(this, arguments);
  try { if (!VM.acao && !VM.ocup && !UI.top() && V.fade < 0.3 && pendente18()) VM.acao = { tipo: 'obj', o: { k: 'crescer18' } }; } catch (e) { }
  return r; }; }
{ const _vu18 = vmUsar; vmUsar = async function (o) { if (o && o.k === 'crescer18') { await cenaCrescer18(); return 'saiu'; } return _vu18.apply(this, arguments); }; }
// o painel do filhote mostra a fase
{ const X = (typeof SEDE_SUB3 !== 'undefined' && SEDE_SUB3.filhoteV) || SEDE_EXTRA3.find(x => x.k === 'filhoteV'); if (X) { const _r = X.run; X.label = 'O dragão'; X.run = async function () {
  const m = filhote3(), fz = fase18(), E = EL_FILHOTE3[m.el] || EL_FILHOTE3.ambar, pw = Math.min(W - 16, 300), tecs = tecsDe3(m).map(k => TEC3[k].nm), L = [];
  L.push(cabe7(m.nome + ' · ' + NOME_FASE18[fz] + ' de ' + E.nm + ' · Nv ' + m.lv, pw - 16)); L.push(cabe7('PV ' + m.mhp + '  ATQ ' + m.atkF + '  MAG ' + m.atkM + '  DEF ' + m.defF, pw - 16));
  let lin = 'Técnicas: '; for (const t of tecs) { const nv = lin + (lin.endsWith(': ') ? '' : ', ') + t; if (lineW(rich(nv)) > pw - 20 && !lin.endsWith(': ')) { L.push(lin + ','); lin = '  ' + t; } else lin = nv; } L.push(lin);
  L.push(cabe7(fz >= 4 ? 'Fase final, por enquanto.' : 'Próxima fase: ' + NOME_FASE18[fz + 1] + ' (' + ['', 'nv 18 + fim do Cap. 5', 'nv 30 + Salgema', 'nv 42 + Floresta de Vidro'][fz] + ').', pw - 16));
  const _p = panel; panel = (lines, o) => _p(L, Object.assign({}, o, { title: 'O dragão', w: pw, x: -OXW() + Math.max(8, (W - pw) / 2) }));
  try { return await _r.apply(this, arguments); } finally { panel = _p; } }; } }
