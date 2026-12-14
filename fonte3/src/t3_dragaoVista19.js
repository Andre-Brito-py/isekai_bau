// ================= T3 v19: GAIA DE FRENTE E DE COSTAS (andando) =================
// Pedido: "adicionar sprites de caminhada do Gaia, ele não tem sprites de frente e costas, só de lado, isso deixa ele bem
// travado". Para as 4 fases (filhote de cabeção, dragonete, jovem, adulto) e os 5 elementos: vista de FRENTE (focinho para
// a câmera, os dois olhos, asas abertas atrás) e de COSTAS (espinhos da coluna, asas por cima, o rabo vindo para a câmera).
// 4 quadros de passo (pernas alternando, corpo balançando, asas batendo). Usado no vale, nas cidades e nas expedições.
function dragaoVista19(fase, vista, f, el) {
  const kk = 'dv19' + fase + vista + (f % 4) + el; if (A3[kk]) return A3[kk];
  const E = EL_FILHOTE3[el] || EL_FILHOTE3.ambar, bebe = fase === 1, s = [0, 0.8, 1, 1.4, 1.85][fase];
  const asaW = [0, 7, 15, 19, 24][fase], W0 = Math.round((22 + asaW * 2) * s) + 4, topo = Math.round([0, 2, 10, 14, 22][fase] * s), H0 = Math.round(34 * s) + topo;
  const P = new Pix(W0, H0), C = ramp(E.corpo), Cd = ramp(shadeHex(E.corpo, 0.72)), B = ramp(E.barriga), brilho = E.brilho;
  const Mc = mixHex18(shadeHex(E.corpo, 0.62), E.barriga, 0.22), M = ramp(Mc), osso = ramp('#d8c8a4');
  const cx = Math.round(W0 / 2), Y = v => Math.round(v * s) + topo, R = v => v * s, chao = H0 - 2;
  const pas = f % 4, bob = [0, 1, 0, 1][pas], fl = [0, -2, -3, -1][pas] * (fase >= 3 ? 1.3 : 1), costas = vista === 'c';
  const chifre = (x0, y0, x1, y1, w) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, px = -dy / L * w / 2, py = dx / L * w / 2;
    P.poly([[x0 + px, y0 + py], [x1, y1], [x0 - px, y0 - py]], (x, y) => P.tone(osso, 0.35 + 0.6 * (1 - Math.hypot(x - x1, y - y1) / L), x, y)); P.p(Math.round(x1), Math.round(y1), '#ffffff'); };
  // ASAS (as duas, espelhadas): atrás do corpo de frente; por cima das costas de costas
  const asas = (frente) => { if (bebe && !frente) return; for (const sd of [-1, 1]) {
    const A = v => v * s * (bebe ? 0.6 : 1), sx = cx + sd * R(4.5), sy = Y(16 + bob);
    const wr = [sx + sd * A(asaW * 0.45), sy - A(fase >= 4 ? 13 : 10) + fl], t1 = [wr[0] + sd * A(asaW * 0.45), wr[1] - A(fase >= 4 ? 5 : 3)], t2 = [wr[0] + sd * A(asaW * 0.6), wr[1] + A(6)], t3 = [wr[0] + sd * A(asaW * 0.3), wr[1] + A(13)], bk = [sx + sd * A(2), sy + A(5)];
    const puxa = (a, b, k) => [(a[0] + b[0]) / 2 + (wr[0] - (a[0] + b[0]) / 2) * k, (a[1] + b[1]) / 2 + (wr[1] - (a[1] + b[1]) / 2) * k];
    const pts = [[sx, sy], wr, t1, puxa(t1, t2, 0.3), t2, puxa(t2, t3, 0.3), t3, puxa(t3, bk, 0.28), bk];
    const yT = Math.min(...pts.map(q => q[1])), yB = Math.max(...pts.map(q => q[1]));
    P.poly(pts, (x, y) => P.tone(costas ? M : ramp(shadeHex(Mc, 0.85)), (costas ? 0.3 : 0.2) + 0.5 * (1 - (y - yT) / (yB - yT + 1)), x, y));
    for (const t of [t1, t2, t3]) P.line(wr[0], wr[1], t[0], t[1], C[1]);
    P.line(sx, sy, wr[0], wr[1], C[costas ? 3 : 2], fase >= 3 ? 2 : 1); P.p(Math.round(wr[0]), Math.round(wr[1]) - 1, '#f0e8d0'); } };
  // o rabo: de frente aparece de lado atrás do corpo; de costas vem para a câmera
  const rabo = () => { if (costas) { seg18(P, [[cx, Y(24 + bob)], [cx + R(2), Y(28)], [cx + R(1), Y(31)], [cx - R(1), Y(33)]], R(bebe ? 2.6 : 3.6), R(1.2), C); pontaRabo18(P, cx - Math.round(R(1)), chao - Math.round(R(1)), el, E, s * 0.8, f); }
    else { seg18(P, [[cx + R(5), Y(26 + bob)], [cx + R(10), Y(27)], [cx + R(13), Y(23 - (f % 2))]], R(bebe ? 2 : 2.8), R(1), Cd); pontaRabo18(P, cx + Math.round(R(13)), Y(21 - (f % 2)), el, E, s * 0.8, f); } };
  // pernas: dois pés na frente, alternando o passo
  const pernas = () => { for (const sd of [-1, 1]) { const up = (pas === 1 && sd < 0) || (pas === 3 && sd > 0) ? 1 : 0, x = cx + sd * R(bebe ? 3.5 : 4.5);
    P.ball(x, Y(25 + bob), R(bebe ? 2.4 : 3), R(bebe ? 2.6 : 3.4), costas ? Cd : C); P.rect(Math.round(x - R(1.6)), chao - 2 - up * 2, Math.max(3, Math.round(R(3.2))), 3, C[1]);
    if (!costas) for (let i = 0; i < 3; i++) P.p(Math.round(x - R(1.2)) + i * Math.max(1, Math.round(R(1.1))), chao - up * 2, '#f0e8d0'); } };
  if (!costas) asas(false);
  if (!costas) rabo();
  pernas();
  // corpo
  P.ball(cx, Y(21 + bob), R(bebe ? 6.5 : 7.5), R(bebe ? 6 : 7), C, { amb: 0.28 });
  if (!costas) { P.ball(cx, Y(22.5 + bob), R(bebe ? 4 : 4.6), R(bebe ? 4.2 : 5), B, { amb: 0.35 }); for (let i = 0; i < 3; i++) P.line(Math.round(cx - R(3)), Y(20 + i * 2.2 + bob), Math.round(cx + R(3)), Y(20 + i * 2.2 + bob), B[1]); }
  else { const nE = fase >= 3 ? 5 : bebe ? 2 : 4; for (let i = 0; i < nE; i++) { const y = Y(15 + i * (10 / nE) + bob); P.poly([[cx - R(1.5), y + R(1.2)], [cx, y - R(fase >= 3 ? 2.6 : 1.8)], [cx + R(1.5), y + R(1.2)]], i % 2 ? B[3] : brilho); } }
  if (costas) { asas(true); rabo(); }
  // pescoço + cabeça
  if (!bebe) seg18(P, [[cx, Y(16 + bob)], [cx, Y(costas ? 12 : 11) + bob]], R(costas ? 4 : 3.4), R(3.4), C);
  const hy = Y((bebe ? 10 : costas ? 9 : 8) + bob), hr = R(bebe ? 6.4 : costas ? 5.6 : 5);
  // chifres (atrás da cabeça)
  const ch = bebe ? [[R(2.5), R(3.5), R(4.5), R(6.5), 2]] : [[R(2.4), R(3.2), R(7.5), R(fase >= 4 ? 11 : 8.5), R(2.8)]];
  if (fase >= 3) ch.push([R(4), R(1), R(9), R(2.5), R(2)]);
  for (const [ax, ay, bx2, by2, w] of ch) for (const sd of [-1, 1]) chifre(cx + sd * ax, hy - ay, cx + sd * bx2, hy - by2, Math.max(2, w));
  P.ball(cx, hy, hr, hr * 0.9, C, { amb: 0.3 });
  if (!costas) {
    P.ball(cx, hy + R(bebe ? 2.6 : 3), R(bebe ? 3.4 : 3.2), R(bebe ? 2.4 : 2.6), ramp(C[3]), { amb: 0.4 });   // focinho para a câmera
    P.p(cx - Math.round(R(1.2)), hy + Math.round(R(3.2)), C[0]); P.p(cx + Math.round(R(1.2)), hy + Math.round(R(3.2)), C[0]);
    const ey = hy - Math.round(R(bebe ? 0.8 : 1)), ex = Math.round(R(bebe ? 3 : 2.6)), oc = fase >= 4 ? brilho : '#ffe080';
    for (const sd of [-1, 1]) { const x = cx + sd * ex; P.rect(x - (bebe ? 1 : 1), ey - (bebe ? 1 : 0), bebe ? 3 : 2, bebe ? 3 : Math.max(1, Math.round(R(1.3))), bebe ? '#1a0c08' : oc); if (bebe) P.p(x, ey - 1, '#ffffff'); else P.p(x, ey, '#1a0c08');
      P.line(x - sd * 1, ey - 2, x + sd * 2, ey - 3, C[0]); }   // sobrancelha
    for (const sd of [-1, 1]) P.poly([[cx + sd * hr * 0.8, hy + R(1)], [cx + sd * (hr + R(2.5)), hy + R(2.5)], [cx + sd * hr * 0.7, hy + R(2.6)]], C[3]);   // espinhos da bochecha
    if (fase >= 3) for (let i = 0; i < 3; i++) P.line(cx - Math.round(R(1)) + i * Math.max(1, Math.round(R(1))), Y(19 + bob), cx - Math.round(R(1.5)) + i * Math.max(1, Math.round(R(1.5))), Y(24 + bob), i === 1 ? '#ffffff' : brilho);
    if (fase >= 4) { P.ball(cx, Y(21.5 + bob), R(1.7), R(1.9), ramp(brilho), { amb: 0.85 }); P.p(cx, Y(21.5 + bob), '#ffffff'); }
  } else { P.line(cx, hy - Math.round(hr * 0.6), cx, hy + Math.round(hr * 0.7), C[1]); if (fase >= 4) for (let i = 0; i < 4; i++) P.p(cx + (i % 2 ? 2 : -2), Y(17 + i * 2 + bob), brilho); }
  const c = P.outline().canvas(); c._esq = false; return A3[kk] = c;
}
// a fase atual: 1 usa a vista do filhote de cabeção; 2-4 a do dragão
const vistaGaia19 = (dir, t, anda) => { const fz = fase18(); return dragaoVista19(fz, dir[1] < 0 ? 'c' : 'f', anda ? Math.floor(t / 7) : 0, elF3()); };
{ const _vs19 = vmSprNPC; vmSprNPC = function (n, t) { if (n && n.k === 'filhote' && n.dir && n.dir[1] && !n.dir[0] && filhote3()) return meia(vistaGaia19(n.dir, t, n.anda)); return _vs19.apply(this, arguments); }; }
{ const _sg19 = sprSeg7; sprSeg7 = function (id, t, dir, anda) { if (id === 'filhote' && dir && dir[1] && !dir[0] && filhote3()) return meia(vistaGaia19(dir, t, anda)); return _sg19.apply(this, arguments); }; }
// de lado, andando: o passo do lado também ganha quadros (o corpo balança com as pernas)
