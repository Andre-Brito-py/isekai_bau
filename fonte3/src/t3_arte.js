// ================= TEMPORADA 3: ARTE (procedural, pixel art original) =================
// Bíblia (checklist gráfico da T3): 1 iluminação 2D, 2 partículas + clima, 3 impacto nas lutas; sombras sob personagens,
// tiles animados (água com color cycling), idle com respiração. Tudo original.
const A3 = {};
const memo3 = (k, f) => A3[k] || (A3[k] = f());
// ---------- inimigos ----------
// CAÇADOR DE DOBRAS: guilda que caça quem dobra espaço (bíblia: magia espacial é raríssima e cobiçada). Capuz de couro,
// máscara de vidro fumê com uma lente só, um GANCHO DE CORRENTE (puxa a presa) e um lampião de vidro azul na cintura.
function cacadorArt(f, est) {
  const k = 'cac' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(30, 46), Cu = ramp('#6a4a34'), Ca = ramp('#3a3448'), Fe = ramp('#8a8a9a');
  const b = f % 2 ? 1 : 0, at = est === 'atk';
  P.rect(10, 38, 4, 7, Ca[1]); P.rect(16, 38, 4, 7, Ca[1]); P.rect(9, 44, 6, 2, '#1a1418'); P.rect(15, 44, 6, 2, '#1a1418');
  for (let y = 18; y < 40; y++) for (let x = 7; x < 23; x++) if (Math.abs(x - 15) < 7 + (y - 18) / 6) P.p(x, y + b, P.tone(Cu, 0.6 - (y - 18) / 50 - (x - 7) / 60, x, y));
  P.rect(8, 28 + b, 14, 2, '#2a1a14'); P.rect(18, 29 + b, 3, 4, '#5ac8ff'); P.p(19, 30 + b, '#e8fbff');
  P.ball(15, 13 + b, 7, 7, Cu, { amb: 0.4 }); P.rect(10, 12 + b, 10, 5, '#1a1824'); P.ball(17, 14 + b, 2, 2, ramp('#8fe3ff'));
  if (at) { P.line(22, 20, 29, 8, Fe[3]); P.poly([[27, 4], [30, 8], [27, 10]], Fe[4]); }
  else { P.line(22, 22 + b, 24, 34 + b, Fe[2]); for (let i = 0; i < 4; i++) P.rect(23, 34 + b + i * 2, 2, 1, Fe[3]); P.poly([[22, 42], [26, 40], [26, 44]], Fe[4]); }
  return A3[k] = P.outline().canvas();
}
// CÃO DE FARO: cão magro de focinho comprido, coleira com sininho de vidro (fareja dobras). CAPTURÁVEL pelo Baú Domador.
function caoFaroArt(f, est) {
  const k = 'cao' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(34, 24), C = ramp('#8a6a5a'), b = f % 2;
  for (const [x, h] of [[8, 6], [12, 6 - b], [22, 6], [26, 6 - b]]) P.rect(x, 17, 3, h, C[1]);
  P.ball(17, 13, 11, 6, C, { amb: 0.4 }); P.ball(27, 9 - b, 5, 4, C);
  P.poly([[30, 7 - b], [34, 10 - b], [30, 12 - b]], C[2]); P.p(33, 10 - b, '#1a1418');
  P.poly([[24, 4 - b], [26, 0], [27, 5 - b]], C[1]); P.p(28, 8 - b, est === 'atk' ? '#ff5a4a' : '#1a1418');
  P.rect(22, 12 - b, 4, 2, '#3a6a9a'); P.p(24, 14 - b, '#8fe3ff');
  P.line(6, 10, 1, 4 + b * 2, C[2]);
  return A3[k] = P.outline().canvas();
}
// criatura capturada (no inventário vivo): o mesmo cão, mais manso (coleira trocada por uma fita âmbar)
function caoMansoArt(f) { const k = 'caoM' + (f % 2); if (A3[k]) return A3[k]; const c = mk(34, 24), x = c.getContext('2d'); x.drawImage(caoFaroArt(f, ''), 0, 0); x.fillStyle = '#ffb040'; x.fillRect(22, 12 - (f % 2), 4, 2); return A3[k] = c; }
// ---------- OTÁVIO (bíblia: aprendiz de magia rúnica da Coroa, arrogante e brilhante) ----------
// Toga azul de academia com bordado dourado, cabelo preto partido ao meio, óculos redondos, pilha de cadernos.
function otavioArt(f) {
  const k = 'ota' + (f % 2); if (A3[k]) return A3[k];
  const P = new Pix(26, 48), T = ramp('#2a4a9a'), Pe = ramp('#d8a880'), b = f % 2 ? 1 : 0;
  P.rect(9, 40, 3, 7, '#2a2430'); P.rect(14, 40, 3, 7, '#2a2430'); P.rect(8, 46, 5, 2, '#140e18'); P.rect(14, 46, 5, 2, '#140e18');
  for (let y = 18; y < 42; y++) for (let x = 5; x < 21; x++) if (Math.abs(x - 13) < 6 + (y - 18) / 7) P.p(x, y + b, P.tone(T, 0.62 - (y - 18) / 50 - (x - 5) / 70, x, y));
  P.rect(12, 19 + b, 2, 22, '#d8b050'); P.rect(6, 30 + b, 14, 1, '#d8b050');
  P.rect(17, 26 + b, 7, 9, '#e8e0c8'); P.rect(17, 28 + b, 7, 1, '#8a3a3a'); P.rect(17, 31 + b, 7, 1, '#3a6a3a');
  P.ball(13, 12 + b, 7, 7, Pe, { amb: 0.5 });
  P.rect(6, 4 + b, 14, 5, '#1a1420'); P.rect(6, 4 + b, 6, 7, '#1a1420'); P.rect(14, 4 + b, 6, 7, '#1a1420'); P.rect(12, 4 + b, 2, 3, '#2a2030');
  P.rect(8, 11 + b, 4, 3, '#e8f4ff'); P.rect(14, 11 + b, 4, 3, '#e8f4ff'); P.rect(12, 12 + b, 2, 1, '#3a3440'); P.p(9, 12 + b, '#1a1420'); P.p(15, 12 + b, '#1a1420');
  P.rect(11, 16 + b, 4, 1, '#8a4a3a');
  return A3[k] = P.outline().canvas();
}
function retratoOtavio() { return memo3('rOta', () => { const c = mk(32, 32), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(otavioArt(0), 3, 1, 26, 30, 0, 0, 26 * 1.25, 30 * 1.25); return c; }); }
function retratoCacador() { return memo3('rCac', () => { const c = mk(32, 32), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(cacadorArt(0, ''), 4, 2, 24, 28, 2, 0, 28, 32); return c; }); }
// ---------- personagens herdados ----------
function sprBau3(t, st) { const ch = IMG.chest[G.species] || IMG.chest.arca; if (st === 'atk' || st === 'boca') return ch.front; return (Math.floor(t / 40) % 4 === 3) ? ch.closed : (ch.three || ch.front); }
function sprLume3(t) { const L = (IMG.sp.lumeHuman && IMG.sp.lumeHuman.length) ? IMG.sp.lumeHuman : IMG.sp.lume; return L[Math.floor(t / 14) % L.length]; }
function sprRita3(t) { const L = IMG.sp.rita; return L[Math.floor(t / 18) % L.length]; }
function sprTiago3(t) { const L = IMG.sp.tiago; return L[Math.floor(t / 18) % L.length]; }
// BESTEIRO dos caçadores: o mesmo couro, capuz verde-musgo e uma besta curta de dobradiça (ataca de longe, 2-5 casas)
function besteiroArt(f, est) {
  const k = 'bes' + (f % 2) + est; if (A3[k]) return A3[k];
  const c = mk(30, 46), x = c.getContext('2d'); x.drawImage(cacadorArt(f, ''), 0, 0);
  const id = x.getImageData(0, 0, 30, 20), d = id.data; for (let i = 0; i < d.length; i += 4) if (d[i + 3] && d[i] > d[i + 2] + 20 && d[i] > 60) { const r = d[i]; d[i] = r * 0.55; d[i + 1] = r * 0.8; d[i + 2] = r * 0.45; } x.putImageData(id, 0, 0);
  const a = est === 'atk' ? -2 : 0; x.fillStyle = '#5a3a24'; x.fillRect(16, 24 + a, 13, 3); x.fillStyle = '#8a8a9a'; x.fillRect(26, 20 + a, 2, 11); x.fillStyle = '#e8e0d0'; x.fillRect(27, 21 + a, 1, 9); x.fillStyle = '#c8c0b0'; x.fillRect(18, 25 + a, 10, 1);
  return A3[k] = c;
}
