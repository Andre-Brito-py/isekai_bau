// ================= TEMPORADA 3: ARTE (procedural, pixel art original) =================
// Bíblia (checklist gráfico da T3): 1 iluminação 2D, 2 partículas + clima, 3 impacto nas lutas; sombras sob personagens,
// tiles animados (água com color cycling), idle com respiração. Tudo original.
const A3 = {};
const memo3 = (k, f) => A3[k] || (A3[k] = f());
// ---------- tiles da arena (24 px) ----------
const CEL = 24;
function tile3(tipo, v, f) {
  const k = 't' + tipo + v + (tipo === 'agua' || tipo === 'fogo' || tipo === 'raio' ? f : ''); if (A3[k]) return A3[k];
  const P = new Pix(CEL, CEL);
  if (tipo === 'grama' || tipo === 'queimada') {
    const R = ramp(tipo === 'grama' ? '#4f8a46' : '#4a3a30');
    for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(R, 0.5 + ((hash(x, y, v) % 9) - 4) * 0.025 + (y / CEL) * -0.06, x, y));
    if (tipo === 'grama') for (let i = 0; i < 7; i++) { const x = 2 + hash(i, v, 3) % 20, y = 4 + hash(i, v, 5) % 18; P.p(x, y, R[4]); P.p(x, y - 1, R[3]); P.p(x + 1, y + 1, R[1]); }
    else for (let i = 0; i < 5; i++) P.p(2 + hash(i, v, 8) % 20, 2 + hash(i, v, 9) % 20, i % 2 ? '#1a1418' : '#7a5040');
  } else if (tipo === 'terra') {
    const R = ramp('#8a6a4a');
    for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(R, 0.48 + ((hash(x >> 1, y >> 1, v + 2) % 7) - 3) * 0.03, x, y));
    for (let i = 0; i < 4; i++) P.p(hash(i, v, 11) % 24, hash(i, v, 12) % 24, R[1]);
  } else if (tipo === 'agua') {
    // color cycling: as faixas de brilho andam com o tempo
    const R = ramp('#2f6aa8');
    for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) { const w = Math.sin((x + y * 0.6) / 3.2 + f * 0.9 + v) ; P.p(x, y, P.tone(R, 0.42 + w * 0.08 + (y / CEL) * -0.05, x, y)); }
    for (let i = 0; i < 3; i++) { const x = (hash(i, v, 4) % 18) + ((f * 2 + i * 5) % 6), y = 4 + i * 7; P.rect(x, y, 3, 1, '#a8d8ff'); }
  } else if (tipo === 'gelo') {
    const R = ramp('#9ad0e8');
    for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(R, 0.6 + ((hash(x, y, v) % 5) - 2) * 0.03, x, y));
    P.line(3, 18, 12, 9, '#e8f8ff'); P.line(12, 9, 20, 14, '#e8f8ff'); P.line(8, 4, 14, 20, '#6aa0c0');
  } else if (tipo === 'pedra') {
    const R = ramp('#7a7480');
    for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(ramp('#5a7a4a'), 0.45, x, y));
    P.ball(12, 13, 10, 9, R, { amb: 0.35 }); P.rect(5, 19, 15, 2, 'rgba(0,0,0,0.25)');
  } else if (tipo === 'fogo') {
    const R = ramp('#3a2a24');
    for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(R, 0.45 + ((hash(x, y, v) % 5) - 2) * 0.05, x, y));
    for (let i = 0; i < 6; i++) { const x = 2 + i * 4, h = 6 + ((f + i * 3) % 4) * 2; for (let y = 0; y < h; y++) P.p(x + (y % 2), CEL - 3 - y, y < 2 ? '#fff0a0' : y < h / 2 ? '#ffb040' : '#e85a28'); }
  } else if (tipo === 'sal') {
    for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(ramp('#5a7a4a'), 0.45, x, y));
    for (let x = 0; x < CEL; x++) { P.p(x, 11 + (x % 3 === 0 ? 1 : 0), '#f4f0e8'); P.p(x, 12, '#d8d0c8'); }
  }
  return A3[k] = P.canvas();
}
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
// ---------- cenários das cenas ----------
// A CLAREIRA DA VILA (bíblia: "a T3 começa com o primeiro barracão, fora do Vão"): vale de capim, a boca do bueiro de
// Auren ao longe, o esqueleto de madeira do primeiro barracão, fogueira, lonas, gente de Auren dormindo em redes.
function bgClareira(t, hora = 'manha') {
  const ceu = hora === 'manha' ? ['#f0b890', '#8ab0d8'] : hora === 'tarde' ? ['#f0a070', '#6a6aa8'] : ['#1a1430', '#2a2048'];
  const g = bx.createLinearGradient(0, 0, 0, 120); g.addColorStop(0, ceu[1]); g.addColorStop(1, ceu[0]); bx.fillStyle = g; bx.fillRect(0, 0, 240, 120);
  bx.fillStyle = hora === 'noite' ? '#1a1828' : '#5a6a8a'; for (let x = 0; x < 240; x++) { const h = 26 + Math.sin(x / 23) * 9 + Math.sin(x / 9) * 3; bx.fillRect(x, 104 - h, 1, h); }
  // Auren ao longe: torres com luz âmbar
  for (let i = 0; i < 9; i++) { const x = 140 + i * 10, h = 10 + (i * 7) % 14; bx.fillStyle = hora === 'noite' ? '#2a2440' : '#6a6888'; bx.fillRect(x, 96 - h, 6, h); bx.fillStyle = '#ffcf6a'; if ((i + Math.floor(t / 40)) % 3) bx.fillRect(x + 2, 99 - h, 2, 2); }
  const gr = bx.createLinearGradient(0, 96, 0, 240); gr.addColorStop(0, hora === 'noite' ? '#1e2a24' : '#5a8a4a'); gr.addColorStop(1, hora === 'noite' ? '#101814' : '#3a6a34'); bx.fillStyle = gr; bx.fillRect(0, 96, 240, 144);
  for (let i = 0; i < 90; i++) { const x = hash(i, 3, 1) % 240, y = 100 + hash(i, 4, 1) % 130, s = Math.sin(t / 25 + i) > 0 ? 1 : 0; bx.fillStyle = hora === 'noite' ? '#2a4a34' : '#7ab060'; bx.fillRect(x + s, y, 1, 3); bx.fillRect(x, y + 1, 1, 2); }
  // o barracão: esqueleto de vigas
  bx.fillStyle = '#6a4a30'; for (const x of [40, 64, 88]) bx.fillRect(x, 120, 4, 46); bx.fillRect(36, 118, 60, 4); bx.fillRect(40, 140, 52, 3);
  bx.fillStyle = '#8a6a40'; bx.beginPath(); bx.moveTo(34, 120); bx.lineTo(66, 100); bx.lineTo(98, 120); bx.lineTo(94, 120); bx.lineTo(66, 104); bx.lineTo(38, 120); bx.fill();
  bx.fillStyle = '#b89a6a'; bx.fillRect(44, 150, 44, 16); bx.fillStyle = '#9a7a4a'; for (let y = 152; y < 166; y += 4) bx.fillRect(44, y, 44, 1);
  // lona e redes
  bx.fillStyle = '#8a3a3a'; bx.beginPath(); bx.moveTo(150, 170); bx.lineTo(176, 146); bx.lineTo(202, 170); bx.fill(); bx.fillStyle = '#6a2a2a'; bx.fillRect(174, 146, 4, 26);
  // fogueira
  const fx = 120, fy = 196; bx.fillStyle = '#4a3a30'; bx.fillRect(fx - 9, fy - 2, 18, 4);
  for (let i = 0; i < 5; i++) { const h = 6 + ((Math.floor(t / 4) + i * 3) % 5) * 2; bx.fillStyle = i % 2 ? '#ffb040' : '#e85a28'; bx.fillRect(fx - 6 + i * 3, fy - 2 - h, 2, h); }
  bx.fillStyle = '#fff0a0'; bx.fillRect(fx - 1, fy - 8, 2, 5);
  if (t % 9 === 0) poeira3(fx + rand(-4, 4), fy - 10, 1, '#ffcf6a', { g: -0.02, v: 0.3, life: 50 });
  luz3(fx, fy - 6, hora === 'noite' ? 70 : 40, '#ffa040', hora === 'noite' ? 0.55 : 0.25);
  if (hora === 'noite') { bx.fillStyle = 'rgba(10,8,30,0.35)'; bx.fillRect(0, 0, 240, 240); luz3(fx, fy - 6, 60, '#ffa040', 0.4); }
  vinheta3(hora === 'noite' ? 0.7 : 0.4);
}
// cartões de montagem (o mundo fala do baú): taverna, Salão das Oito Cadeiras, sala sem janela, vale
function bgTaverna(t) { bx.fillStyle = '#1a100c'; bx.fillRect(0, 0, 240, 240); bx.fillStyle = '#3a2418'; bx.fillRect(0, 120, 240, 120); for (let x = 0; x < 240; x += 30) { bx.fillStyle = '#2a1810'; bx.fillRect(x, 0, 3, 120); } bx.fillStyle = '#5a3a24'; bx.fillRect(30, 130, 180, 8); for (let i = 0; i < 4; i++) { const x = 60 + i * 40; bx.fillStyle = '#c8a060'; bx.fillRect(x, 120, 6, 10); } luz3(120, 90, 90, '#ffa040', 0.45 + Math.sin(t / 8) * 0.04); bx.fillStyle = '#2a1a24'; bx.beginPath(); bx.ellipse(120, 116, 10, 24, 0, 0, 7); bx.fill(); bx.fillStyle = '#e8c8a0'; bx.beginPath(); bx.arc(120, 88, 6, 0, 7); bx.fill(); if (t % 20 === 0) poeira3(128, 82, 1, '#ffd890', { g: -0.03, v: 0.4, life: 60 }); particulas3(); vinheta3(0.7); }
function bgCadeiras(t) { bx.fillStyle = '#0c0a14'; bx.fillRect(0, 0, 240, 240); bx.fillStyle = '#1a1628'; bx.beginPath(); bx.ellipse(120, 150, 110, 40, 0, 0, 7); bx.fill(); for (let i = 0; i < 8; i++) { const a = Math.PI + (i / 7) * Math.PI, x = 120 + Math.cos(a) * 96, y = 150 + Math.sin(a) * 34; bx.fillStyle = i === 7 ? '#3a3a50' : '#5a4a6a'; bx.fillRect(x - 6, y - 30, 12, 30); bx.fillRect(x - 8, y - 8, 16, 4); if (i < 7) { bx.fillStyle = 'rgba(0,0,0,0.7)'; bx.beginPath(); bx.arc(x, y - 18, 5, 0, 7); bx.fill(); } else luz3(x, y - 16, 26, '#c8a0ff', 0.25 + Math.sin(t / 15) * 0.1); } vinheta3(0.75); }
function bgSalaEscura(t) { bx.fillStyle = '#0a0a0c'; bx.fillRect(0, 0, 240, 240); bx.fillStyle = '#c8b890'; bx.fillRect(60, 120, 120, 70); bx.fillStyle = '#8a7a5a'; for (let i = 0; i < 9; i++) bx.fillRect(70 + i * 12, 130 + (i * 7) % 40, 10, 1); bx.fillStyle = '#d84a3a'; bx.fillRect(140, 150, 3, 3); bx.fillStyle = '#1a1a1e'; bx.fillRect(150, 100, 30, 40); bx.fillRect(140, 140, 24, 6); luz3(120, 130, 80, '#8fc8ff', 0.3); vinheta3(0.85); }
function bgVale(t) { bgClareira(t, 'manha'); }
