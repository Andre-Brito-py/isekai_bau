// ================= T4: O REINO DO BAÚ (mapas andáveis) =================
// Pedido do usuário: "o reino do baú precisa ser maior, com mais mapas exploráveis, e claramente mais avançado em
// infraestrutura e comércio". O reino roda no MOTOR DAS CIDADES da T3 (cidade12: ruas, prédios em 3/4, gente com rotina,
// balões, noite com luzes), com mapas novos gerados por rpg4/mapas/mapas4.py (t4_reino_mapas.js):
//  A CAPITAL (88x56): calçada de pedra, a muralha nova, o rio com três pontes, a Praça do Coreto (chafariz, estátua do baú,
//    quadro de avisos), a Casa do Baú na colina, o Salão de Audiências, a Escola de Lança, o Grêmio das Criaturas, a Botica,
//    a Forja do Reino; no Bairro Novo, a Rua do 31 com o BONDE de pedra-luz (anda nos trilhos de verdade), a Oficina do 31,
//    a Casa da Moeda, o Correio das Conchas, o Armazém do 31, a Alfaiataria, a Estação e o Observatório.
//  O PORTO DO RIO: cais, guindastes, armazéns, a Alfândega, a Taverna da Âncora Mordida, o Estaleiro.
//  O MERCADO DAS LANTERNAS: o bairro de quem veio de Auren (pedra-luz em todo poste, a Casa da Lanterna, os Banhos Quentes).
//  O DISTRITO DAS EMBAIXADAS: uma ilha no rio com uma casa por povo (e a casa fechada de Corvalha).
//  (As Vilas, a Fronteira Leste e o Vão de Baixo entram nos próximos capítulos.)
GRUPO12.reino4 = ['capital', 'porto', 'mercado', 'embaixadas'];
TEMA12.reino = { base: ',', cor: { ',': '#9a94a2', ';': '#5a9a4a', 't': '#8a6a48', 'p': '#c8b898', '=': '#9a94a2', '.': '#9a7048', '~': '#3a6a9a', '#': '#9a9aa4', 'X': '#3a3440', 's': '#e0d4b0', 'r': '#6a6a72' } };
TEMA12.reinoPorto = { base: ',', cor: Object.assign({}, TEMA12.reino.cor, { ',': '#8a8494', '~': '#2e5e8a' }) };
TEMA12.reinoLuz = { base: ',', cor: Object.assign({}, TEMA12.reino.cor, { ',': '#8a8aa2', 'p': '#b8b4c8' }) };
const REINO4 = { anda: false, obj: null };
const ehReino4 = d => d && /^reino/.test(d.tema || '');

// ---------- o chão: praça em leque e o trilho do bonde ----------
{ const _ch4 = chao12; chao12 = function (d) {
  if (!ehReino4(d)) return _ch4.apply(this, arguments);
  const k = 'chao12' + d.nm; if (A3[k]) return A3[k]; const c = _ch4.apply(this, arguments), g = c.getContext('2d');
  const T = temaDe12(d), R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  for (let y = 0; y < d.h; y++) for (let x = 0; x < d.w; x++) { const ch = tile12(d, x, y), X = x * 16, Y = y * 16, hsh = (x * 73 + y * 151) % 97;
    if (ch === 'p') { const C = ramp(T.cor.p); R(X, Y, 16, 16, C[2]); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const v = (hsh + i * 3 + j * 5) % 5; R(X + i * 4, Y + j * 4, 3, 3, v === 0 ? C[3] : v === 1 ? C[1] : C[2]); } }
    if (ch === '=') { const C = ramp(T.cor[',']); R(X, Y, 16, 16, C[1]); for (let i = 0; i < 16; i += 4) R(X + i, Y + 2, 2, 12, '#5a4a3a'); R(X, Y + 4, 16, 2, '#c8c8d0'); R(X, Y + 10, 16, 2, '#c8c8d0'); R(X, Y + 5, 16, 1, '#7a7a84'); R(X, Y + 11, 16, 1, '#7a7a84'); }
    if (ch === ',' && tile12(d, x, y - 1) === ';') R(X, Y, 16, 2, '#d0ccd8');   // meio-fio
    if (ch === ';' && hsh % 11 === 0) { R(X + 5, Y + 7, 2, 2, ['#f0c040', '#e86890', '#f0f0f8', '#a878e8'][hsh % 4]); }
  }
  return A3[k] = c; }; }

// ---------- prédios novos (fachada 3/4 do motor + enfeites de cada um) ----------
Object.assign(COR_PRED12, {
  casaBau: ['#5a2a3a', '#e8d8b8'], salao: ['#4a3a2a', '#e8dcc0'], escola: ['#7a3a2a', '#d8c8a8'], gremio: ['#3a6a4a', '#d8d0b0'], sobrado: ['#8a4a3a', '#d8c4a0'], sobradoA: ['#6a4a6a', '#d0c0a8'], sobradoB: ['#3a5a7a', '#c8b8a0'],
  loja: ['#5a4a3a', '#e0d4b8'], forjaR: ['#3a2a2a', '#a8705a'], observatorio: ['#3a3a5a', '#d8d4e0'], oficina: ['#4a4a52', '#b8a888'], banco: ['#2a4a3a', '#e8e4d8'], correio: ['#3a4a8a', '#e8dcc8'],
  estacao: ['#6a3a2a', '#d8c8b0'], alfandega: ['#2a3a5a', '#d8d0c0'], taverna: ['#5a2a1a', '#b89870'], estaleiro: ['#5a4a3a', '#a88a6a'], casaLanterna: ['#3a3a4a', '#e8e0d0'], banhos: ['#3a6a7a', '#e0d8c8'],
  embaixada: ['#4a4a5a', '#e8e0d4'], capela: ['#5a5a7a', '#f0ece4'] });
const BAND4 = { coroa: ['#2a3a8a', '#e8c040'], salgema: ['#3a8a9a', '#f0f0f0'], forja: ['#8a2a1a', '#ffb040'], alcateia: ['#5a6a7a', '#e8e8f0'], vidro: ['#6ac8b8', '#e8fff8'], igreja: ['#f0ece4', '#8ab8e8'], auren: ['#e8c060', '#f8f0d8'], corvalha: ['#1a1a1a', '#c83a3a'] };
{ const _pa4 = predioArt12; predioArt12 = function (p, noite) {
  if (!COR_PRED12[p.e] || !['casaBau', 'salao', 'escola', 'gremio', 'loja', 'forjaR', 'observatorio', 'oficina', 'banco', 'correio', 'estacao', 'alfandega', 'taverna', 'estaleiro', 'casaLanterna', 'banhos', 'embaixada', 'capela', 'sobrado', 'sobradoA', 'sobradoB'].includes(p.e)) return _pa4.apply(this, arguments);
  const k = 'pr4' + p.e + p.x + 'x' + p.y + (noite ? 'N' : ''); if (A3[k]) return A3[k];
  const base = _pa4.apply(this, arguments), extra = 14, c = mk(base.width, base.height + extra), g = c.getContext('2d'); g.drawImage(base, 0, extra);
  const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); }, W0 = c.width, H0 = c.height, dx = p.porta != null ? (p.porta - p.x) * 16 : W0 / 2 - 8, yp = H0 - 28;
  if (p.e === 'loja') { const cor = p.cor || '#c84a4a'; for (let x = dx - 14; x < dx + 30; x += 6) { R(x, yp - 2, 6, 6, (Math.floor((x - dx) / 6) % 2) ? cor : '#f0ece0'); R(x + 1, yp + 4, 4, 2, (Math.floor((x - dx) / 6) % 2) ? cor : '#f0ece0'); } }
  if (p.e === 'observatorio') { g.fillStyle = '#c8ccd8'; g.beginPath(); g.ellipse(W0 / 2, extra + 12, W0 / 2 - 14, 16, 0, Math.PI, 0); g.fill(); R(W0 / 2 - 2, 2, 4, 16, '#3a3a52'); g.fillStyle = '#8a8ea0'; g.beginPath(); g.ellipse(W0 / 2, extra + 12, W0 / 2 - 14, 16, 0, Math.PI, Math.PI * 1.3); g.fill(); R(W0 / 2 + 10, 0, 14, 4, '#5a5a6a'); }
  if (p.e === 'oficina') { R(W0 - 30, 0, 10, extra + 18, '#5a4a4a'); R(W0 - 32, 0, 14, 3, '#3a2a2a'); const gx = 26, gy = extra + 12; g.fillStyle = '#c8a040'; g.beginPath(); g.arc(gx, gy, 8, 0, 7); g.fill(); for (let i = 0; i < 8; i++) R(gx + Math.cos(i * 0.785) * 9 - 1.5, gy + Math.sin(i * 0.785) * 9 - 1.5, 3, 3, '#c8a040'); g.fillStyle = '#4a4a52'; g.beginPath(); g.arc(gx, gy, 3, 0, 7); g.fill(); }
  if (p.e === 'estacao' || p.e === 'salao' || p.e === 'correio') { const cx = W0 / 2, cy = extra + 8; g.fillStyle = '#f0ece0'; g.beginPath(); g.arc(cx, cy, 7, 0, 7); g.fill(); g.strokeStyle = '#3a2a1a'; g.beginPath(); g.arc(cx, cy, 7, 0, 7); g.stroke(); R(cx, cy - 5, 1, 5, '#1a1a1a'); R(cx, cy, 4, 1, '#1a1a1a'); }
  if (p.e === 'salao') { for (let i = 0; i < 6; i++) R(8 + i * (W0 - 20) / 5, yp - 8, 5, 34, '#f0ece0'); R(0, yp - 10, W0, 3, '#c8a040'); }
  if (p.e === 'banco') { for (let i = 0; i < 4; i++) R(10 + i * (W0 - 24) / 3, yp - 4, 4, 30, '#f4f0e8'); R(W0 / 2 - 6, extra + 2, 12, 10, '#e8c040'); R(W0 / 2 - 4, extra + 4, 8, 6, '#c89a20'); }
  if (p.e === 'embaixada' || p.e === 'capela' || p.e === 'casaLanterna' || p.e === 'salao') { const B = BAND4[p.flag] || ['#e8c060', '#2a1a2a'], fx = W0 - 22; R(fx, 0, 2, extra + 14, '#4a3a2a'); R(fx + 2, 1, 14, 9, B[0]); R(fx + 6, 3, 6, 5, B[1]); }
  if (p.e === 'capela') { R(W0 / 2 - 2, 0, 4, 14, '#f0ece4'); R(W0 / 2 - 6, 4, 12, 3, '#f0ece4'); }
  if (p.e === 'casaLanterna') { R(W0 / 2 - 5, extra - 4, 10, 14, '#2a2a34'); R(W0 / 2 - 3, extra - 2, 6, 9, noite ? '#e8f4ff' : '#c8d8e8'); }
  if (p.e === 'casaBau') { R(dx - 2, H0 - 22, 20, 4, '#f4f0e8'); for (let i = 0; i < 5; i++) { R(dx - 1 + i * 4, H0 - 18, 2, 3, '#f4f0e8'); } R(dx + 2, H0 - 4, 12, 2, '#c84a5a'); g.fillStyle = '#e8c050'; g.fillRect(W0 / 2 - 6, extra + 4, 12, 4); g.fillRect(W0 / 2 - 4, extra + 1, 8, 3); }
  if (p.e === 'estaleiro') { g.strokeStyle = '#6a4a2a'; g.beginPath(); g.moveTo(8, H0 - 4); g.quadraticCurveTo(W0 / 2, H0 - 26, W0 - 8, H0 - 4); g.stroke(); }
  if (p.e === 'banhos') for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(240,240,250,0.5)'; g.beginPath(); g.arc(14 + i * 10, 6 + (i % 2) * 3, 4, 0, 7); g.fill(); }
  if (p.e === 'escola') { R(W0 - 16, 2, 2, extra + 10, '#8a6a3a'); R(W0 - 18, 0, 6, 4, '#c8c8d0'); }
  return A3[k] = c; }; }

// ---------- enfeites novos ----------
function corBand4() { return ({ tampa: ['#2a1a2a', '#e8c060'], cortina: ['#e8c040', '#d84a30'], apagada: ['#1a2a4a', '#f0f0f8'], onibus: ['#e8b020', '#1a1a1a'] })[G.flags.c10Band] || ['#2a1a2a', '#e8c060']; }
{ const _dc4 = decoArt12; decoArt12 = function (o, t, noite) {
  const k = 'dc4' + o.k + (o.w || 1) + (noite ? 'N' : ''), P = (w, h) => { const c = mk(w, h); return [c, c.getContext('2d')]; };
  switch (o.k) {
    case 'posteLuz': { if (A3[k]) return A3[k]; const [c, g] = P(10, 34); g.fillStyle = '#2a2a3a'; g.fillRect(4, 10, 2, 24); g.fillRect(2, 32, 6, 2); g.fillStyle = '#4a4a5a'; g.fillRect(1, 3, 8, 8); g.fillStyle = noite ? '#f0f8ff' : '#c8d8e8'; g.fillRect(2, 4, 6, 6); g.fillStyle = noite ? '#bfe0ff' : '#e8f4ff'; g.fillRect(3, 5, 2, 2); g.fillStyle = '#2a2a3a'; g.fillRect(3, 0, 4, 3); return A3[k] = c; }
    case 'coreto': { if (A3[k]) return A3[k]; const W0 = 80, [c, g] = P(W0, 64); g.fillStyle = '#d8d0c0'; g.fillRect(4, 48, W0 - 8, 16); g.fillStyle = '#b8b0a0'; g.fillRect(4, 58, W0 - 8, 6); for (let i = 0; i < 6; i++) { g.fillStyle = '#f0ece0'; g.fillRect(8 + i * (W0 - 20) / 5, 20, 4, 30); }
      g.fillStyle = '#8a3a3a'; g.beginPath(); g.moveTo(0, 22); g.lineTo(W0 / 2, 0); g.lineTo(W0, 22); g.fill(); g.fillStyle = '#6a2a2a'; g.fillRect(0, 20, W0, 4); g.fillStyle = '#e8c050'; g.fillRect(W0 / 2 - 2, 0, 4, 6); for (let i = 0; i < W0; i += 6) { g.fillStyle = '#f0ece0'; g.fillRect(i, 44, 3, 6); } return A3[k] = c; }
    case 'chafariz': { const [c, g] = P(32, 30); g.fillStyle = '#8a8a96'; g.beginPath(); g.ellipse(16, 22, 15, 7, 0, 0, 7); g.fill(); g.fillStyle = '#3a7ab0'; g.beginPath(); g.ellipse(16, 21, 12, 5, 0, 0, 7); g.fill(); g.fillStyle = '#9a9aa8'; g.fillRect(14, 6, 4, 15); g.fillStyle = '#bfe0ff';
      for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + t / 20, r = 4 + ((t + i * 5) % 20) / 3; g.fillRect(16 + Math.cos(a) * r, 8 + ((t + i * 7) % 14), 1, 2); } g.fillRect(15, 2, 2, 5); return c; }
    case 'estatua': { if (A3[k]) return A3[k]; const [c, g] = P(32, 46); g.fillStyle = '#7a7a86'; g.fillRect(4, 30, 24, 16); g.fillStyle = '#9a9aa8'; g.fillRect(4, 30, 24, 3); g.fillStyle = '#b8b8c4'; g.fillRect(7, 14, 18, 14); g.fillStyle = '#a8a8b4'; g.fillRect(6, 8, 20, 8); g.fillStyle = '#f0f0f8'; for (let i = 0; i < 4; i++) g.fillRect(9 + i * 4, 16, 2, 3); g.fillStyle = '#5a5a66'; g.fillRect(9, 36, 14, 1); g.fillRect(9, 39, 10, 1); return A3[k] = c; }
    case 'bandeira': { const [c, g] = P(30, 44), cor = corBand4(); g.fillStyle = '#4a3a2a'; g.fillRect(1, 2, 2, 42); for (let i = 0; i < 24; i++) { const dy = Math.round(Math.sin(t / 8 + i / 5) * 1.5); g.fillStyle = G.flags.c10Band === 'cortina' ? (i < 12 ? cor[0] : cor[1]) : cor[0]; g.fillRect(3 + i, 3 + dy, 1, 14); }
      g.fillStyle = cor[1]; if (G.flags.c10Band === 'tampa' || !G.flags.c10Band) { g.fillRect(10, 9, 10, 4); g.fillRect(11, 7, 8, 2); } else if (G.flags.c10Band === 'apagada') { g.fillRect(13, 6, 4, 8); } else if (G.flags.c10Band === 'onibus') { g.fillRect(9, 7, 3, 6); g.fillRect(15, 7, 2, 6); } return c; }
    case 'pontoBonde': { if (A3[k]) return A3[k]; const [c, g] = P(32, 30); g.fillStyle = '#3a3a4a'; g.fillRect(2, 6, 2, 24); g.fillRect(28, 6, 2, 24); g.fillStyle = '#8a3a3a'; g.fillRect(0, 2, 32, 6); g.fillStyle = '#e8c040'; g.fillRect(12, 0, 8, 10); g.fillStyle = '#1a1a1a'; g.fillRect(14, 3, 1, 4); g.fillRect(17, 3, 2, 1); g.fillRect(18, 3, 1, 4); g.fillStyle = '#6a4a2a'; g.fillRect(6, 22, 20, 3); return A3[k] = c; }
    case 'banco': { if (A3[k]) return A3[k]; const [c, g] = P(16, 12); g.fillStyle = '#7a5a3a'; g.fillRect(1, 4, 14, 3); g.fillRect(1, 0, 14, 2); g.fillStyle = '#3a3a44'; g.fillRect(2, 7, 2, 5); g.fillRect(12, 7, 2, 5); return A3[k] = c; }
    case 'guindaste': { if (A3[k]) return A3[k]; const [c, g] = P(32, 60); g.fillStyle = '#6a4a2a'; g.fillRect(6, 10, 4, 50); g.fillRect(2, 54, 14, 6); g.fillRect(6, 8, 26, 3); g.strokeStyle = '#5a3a1a'; g.beginPath(); g.moveTo(8, 30); g.lineTo(26, 11); g.stroke(); g.strokeStyle = '#c8c0a8'; g.beginPath(); g.moveTo(29, 11); g.lineTo(29, 36); g.stroke(); g.fillStyle = '#8a6a3a'; g.fillRect(24, 36, 10, 8); return A3[k] = c; }
    case 'caixotes': { if (A3[k]) return A3[k]; const [c, g] = P(16, 20); g.fillStyle = '#9a6a3a'; g.fillRect(0, 8, 16, 12); g.fillRect(3, 0, 11, 9); g.fillStyle = '#6a4a2a'; g.fillRect(0, 13, 16, 1); g.fillRect(7, 8, 1, 12); g.fillRect(3, 4, 11, 1); return A3[k] = c; }
    case 'lanternaApagada': { if (A3[k]) return A3[k]; const [c, g] = P(32, 54); g.fillStyle = '#6a6a76'; g.fillRect(4, 40, 24, 14); g.fillStyle = '#8a8a96'; g.fillRect(4, 40, 24, 2); g.fillStyle = '#3a3a44'; g.fillRect(15, 14, 2, 26); g.fillStyle = '#c8c0a0'; g.fillRect(8, 2, 16, 14); g.fillStyle = '#2a2a34'; g.fillRect(10, 4, 12, 10); g.fillStyle = '#4a4a54'; g.fillRect(14, 6, 4, 6); return A3[k] = c; }
  }
  return _dc4.apply(this, arguments); }; }
// luz dos postes de pedra-luz (branca-azulada, não treme)
{ const _fe4 = typeof furosExtra12 === 'function' ? furosExtra12 : null; furosExtra12 = function (furo, npcs) { if (_fe4) _fe4(furo, npcs); const d = CID12.d; if (!ehReino4(d)) return;
  for (const o of d.deco) { if (o.k === 'posteLuz') furo(o.x * 16 + 5, o.y * 16 - 10, 46, 0.92); if (o.k === 'chafariz' || o.k === 'coreto') furo(o.x * 16 + 16, o.y * 16 + 8, 40, 0.6); }
  for (const n of npcs || []) if (n.p === 'bonde' && !n.some) furo(n.px, n.py - 8, 44, 0.9); }; }

// ---------- gente: os da casa, os do reino, o bonde ----------
Object.assign(HUM13, {
  guardaR: { h: 50, skin: '#c8906a', hair: '#2a1a14', top: '#2a1a2a', bottom: '#3a3a4a', hat: '#e8c060', coat: '#3a2a3a' },
  mercador: { h: 49, skin: '#e0b090', hair: '#6a3a1a', top: '#c8a040', bottom: '#3a3a2a', hat: '#5a3a2a', coat: '#6a4a2a' },
  desperto: { h: 46, skin: '#c8b8b0', hair: '#5a5a5a', top: '#8a8a94', bottom: '#5a5a64' },
  fiscal: { h: 49, skin: '#e0b090', hair: '#2a2a2a', top: '#2a3a5a', bottom: '#2a2a3a', hat: '#1a1a2a', beard: true },
  estivador: { h: 51, skin: '#8a5a3a', hair: '#1a1a1a', hairStyle: 'careca', top: '#c8c0a8', bottom: '#4a4a3a' },
  estivador2: { h: 50, skin: '#c8906a', hair: '#8a4a1a', top: '#6a8a5a', bottom: '#3a3a3a', hat: '#c8a060' },
  marujo: { h: 49, skin: '#a8704a', hair: '#2a1a14', top: '#e8e8f0', bottom: '#2a3a6a', hat: '#2a3a6a', beard: true },
  contrab: { h: 48, skin: '#d8a078', hair: '#1a1a1a', hairStyle: 'longo', top: '#3a3a3a', bottom: '#2a2a2a', coat: '#2a2a32', hat: '#1a1a22' },
  fiel: { h: 46, skin: '#e0b090', hair: '#e8c070', hairStyle: 'longo', top: '#f0ece0', bottom: '#d8d0c0', coat: '#e8dcc0' },
  acendedor: { h: 49, skin: '#c8906a', hair: '#7a7a7a', top: '#3a3a5a', bottom: '#2a2a3a', hat: '#2a2a3a', beard: true },
  capa: { h: 50, skin: '#d8a078', hair: '#2a1a14', top: '#2a2a34', bottom: '#1a1a22', coat: '#3a3a4a', hat: '#2a2a34' },
  embCoroa: { h: 50, skin: '#f0c8a8', hair: '#c8a050', top: '#2a3a8a', bottom: '#1a1a3a', coat: '#2a3a8a', beard: true },
  embAuren: { h: 48, skin: '#e0b090', hair: '#2a1a1a', hairStyle: 'coque', top: '#e8c060', bottom: '#5a4a2a', coat: '#c8a040' },
  irma: { h: 46, skin: '#c89070', hair: '#2a1a14', hairStyle: 'longo', top: '#f0ece4', bottom: '#d8d4cc', hat: '#8ab8e8' },
  loboM: { h: 52, skin: '#8a8a94', hair: '#5a5a64', hairStyle: 'longo', top: '#5a4a3a', bottom: '#3a3a3a', coat: '#7a6a5a' }
});
const ESP4 = ['lume', 'rita', 'tiago', 'otavio', 'sabre', 'amp', 'filhote'];
{ const _sg4 = sprGente12; sprGente12 = function (n, t) {
  if (n.p === 'bonde') return bondeArt4(t, n.mov);
  if (ESP4.includes(n.p)) { try { return vmSprNPC({ k: n.p, dir: n.dir, anda: n.mov, x: n.px, y: n.py }, t); } catch (e) { return null; } }
  if (!HUM13[n.p] && typeof M3 !== 'undefined' && M3[n.p]) { const dir = n.dir[1] < 0 && !n.dir[0] ? 'c' : n.dir[1] > 0 && !n.dir[0] ? 'f' : 'l'; return pessoa5(M3[n.p], n.mov ? Math.floor(t / 9) : 0, dir, n.mov ? '' : (n.acao === 'martelar' ? 'martelar' : n.acao === 'sentar' ? 'sentado' : '')); }
  return _sg4.apply(this, arguments); }; }
// o BONDE de pedra-luz (pedido: infraestrutura): dois vagões verdes, o farol branco-azulado, o "31" no letreiro
function bondeArt4(t, mov) {
  const k = 'bonde4' + (mov ? Math.floor(t / 8) % 2 : 0); if (A3[k]) return A3[k];
  const c = mk(60, 30), g = c.getContext('2d'), R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); }, b = mov ? Math.floor(t / 8) % 2 : 0;
  for (const ox of [0, 31]) { R(ox, 6 + b, 29, 18, '#2a6a4a'); R(ox, 6 + b, 29, 3, '#3a8a5a'); R(ox, 20 + b, 29, 4, '#1a3a2a'); for (let i = 0; i < 4; i++) R(ox + 3 + i * 6, 10 + b, 4, 6, '#e8f4ff'); R(ox + 2, 24, 6, 4, '#2a2a2a'); R(ox + 20, 24, 6, 4, '#2a2a2a'); }
  R(29, 12 + b, 2, 8, '#1a1a1a'); R(22, 0, 16, 6, '#e8c040'); g.fillStyle = '#1a1a1a'; g.fillRect(27, 1, 1, 4); g.fillRect(30, 1, 2, 1); g.fillRect(31, 1, 1, 4);
  R(0, 13 + b, 2, 3, '#ffffff'); R(58, 13 + b, 2, 3, '#ffffff');
  c._esq = false; return A3[k] = c;
}
// quem aparece em cada momento (cond do mapa)
const COND4 = { desp4: () => !!G.flags.desp4, ada4: () => ada4(), capa4: () => (G.flags.c4s || 0) >= 2 };
{ const _np4 = npcs12; npcs12 = function (d) { const L = _np4.apply(this, arguments); return ehReino4(d) ? L.filter(n => !n.cond || (COND4[n.cond] && COND4[n.cond]())) : L; }; }
// os do grupo não andam atrás de você no reino (cada um tem a sua vida)
// v18 (o usuário: "nas zonas seguras eles podem ter rotinas próprias; só nos locais onde vão ocorrer lutas precisam andar
// junto"): o grupo anda atrás de você só nos mapas de PERIGO (os que têm patrulha/luta, e a Geleira funda); nas zonas
// seguras (Capital, Porto, Mercado, Embaixadas, a Alcateia) cada um tem a própria vida.
const PERIGO4 = new Set(['geleira2']);
function mapaPerigo4(d) { return !!d && (PERIGO4.has(d.id) || PERIGO4.has(CID12.ult && CID12.ult[REINO4.grupo]) || (d.npcs || []).some(n => n.luta)); }
{ const _pp4 = partyPadrao3; partyPadrao3 = function () { const L = _pp4.apply(this, arguments); if (!REINO4.anda) return L;
  return mapaPerigo4(CID12.d) ? L : L.filter(m => m.id === 'bau'); }; }
{ const _vs4 = vmSprNPC; vmSprNPC = function (o, t) { if (o && o.k === 'caio' && typeof amSpr4 === 'function') { try { const c = amSpr4('caio', o.dir || [0, 1], !!o.anda, t); if (c) return c; } catch (e) { } } return _vs4.apply(this, arguments); }; }

// ---------- falas ----------
const nomeAmp4 = () => G.flags.nomeAmp3 || 'o mordomo', nomeTampa4 = () => G.flags.nomeTampa29 || 'a Tampinha', nomeFil4 = () => (filhote3() || {}).nome || 'o dragão';
Object.assign(FALA12, {
  lume4: () => ['Um ano. Parece um dia. Parece dez anos. — Eu gosto quando você fica de gente na festa. Você dança mal dos dois jeitos.', 'A praça está toda enfeitada. A Neide mandou pendurar bandeirinha até no ' + nomeFil4() + '. Ele deixou.', 'Você está me olhando estranho a manhã inteira. ...Tem alguma coisa na minha cara?'],
  rita4: () => ['* A Rita corrige a pegada de uma menina na lança sem tirar o olho da fila: "De novo. A lança é um braço a mais, não um pau de vassoura."', 'Quarenta e uma alunas. Duas querem ser baú quando crescer. Eu disse que não é profissão.', 'O Brás dá aula de armadilha às terças. Ele finge que odeia. Ele trouxe bolo.'],
  otavio4: () => ['O livro passou de mil e duzentas para mil e quatrocentas páginas. A sua moça corrigiu as duzentas novas. "Glifo torto." Em todas.', 'Tem uma estrela no céu do Norte que não pisca mais. Estrela pisca por causa do ar. ...Eu não gosto disso.', 'O Observatório precisa de uma lente maior. A Oficina disse "mês que vem". Faz três meses.'],
  tereza4: () => ['* A Tereza encosta na parede da Escola, de braço cruzado: "A Rita treina as meninas. Eu treino quem acha que já sabe. Dá mais trabalho."', 'Caçador que sobrou virou guarda. Guarda que sobrou virou caçador. O reino precisa dos dois. A Guilda quer ser o exército. Eu ainda não decidi se deixo.'],
  zacarias4: () => ['Muralha nova, baú. Ainda está na altura do joelho, mas é de pedra. Pedra não tem pressa.', 'O pessoal do Vale quer tudo como era. O pessoal do 31 quer tudo como vai ser. Eu só quero que pare de chover no meu telhado.'],
  fia4: () => ['* Dona Fia, atrás do balcão da Botica, mói raiz no pilão: "Frasco de Âmbar sem âmbar. Dá o mesmo resultado e ninguém morre pra fazer."', 'Menino, você tá com cara de quem não dorme. Isso é coisa de noivo ou de rei. Os dois são doença.'],
  osvaldo4: () => ['* Seu Osvaldo, de óculos de solda na testa: "O bonde anda sozinho na pedra-luz. Eu só fico olhando para ele não ficar convencido."', 'Pedra-luz, roda de seiva, engrenagem. Ano que vem, o bonde vai até o porto. Se o Tesouro deixar. O Tesouro nunca deixa.'],
  neide4: () => ['* A Neide, com o caderno de leis debaixo do braço: "Lei número um: aqui todo mundo tem nome. Lei número quarenta e sete: proibido estacionar dragão na frente da Casa da Moeda."', 'A Casa da Moeda cunhou o primeiro cobre da Tampa. De um lado, a tampa. Do outro lado, a tampa também. Ninguém conseguiu decidir.'],
  cotinha4: () => ['* Dona Cotinha embrulha um doce em papel de seda: "Doce de festa, um ano de nação! Tem de goiaba, de leite e de baú." "...De baú?" "É de coco. O povo que chama assim."'],
  marieta4: () => ['* Marieta tira pão do cesto: "Pão de festa, com a tampa desenhada em cima. O Juvenal pintou trezentos. Na mão."'],
  tonico4: () => ['Baú! A Lurdinha disse que você vai fazer um discurso. Eu apostei que você vai engasgar. Não me faz perder.', 'Eu andei no bonde OITO VEZES hoje. O motorneiro disse que se eu andar a nona ele me adota.'],
  quirino4: () => ['* O Vô Quirino bate a bengala: "Um ano. Quando eu era menino, uma nação levava cem anos pra fazer aniversário. Essa aqui é apressada que nem quem fundou."'],
  guarda4: () => ['* O guarda bate a lança no chão: "Muralha da capital! Nada passa sem nome." Depois, mais baixo: "Nem bicho. O senhor sabe disso melhor que eu."', '* "Turno da noite agora tem lampião de pedra-luz. A gente enxerga tudo. Inclusive o que a gente não queria."'],
  mercador4: () => ['* Um mercador de Salgema conta moedas: "Disco de Canção, Conchinha de Ouvido, Lampião que não tremula. Só aqui. Eu volto todo mês. Minha esposa acha que eu tenho outra família."', '* "O cobre da Tampa vale mais que o da Coroa agora. A Coroa não gostou. A Coroa não gosta de muita coisa."'],
  despertos4: () => ['* Um homem de olhar parado, como quem ainda não acredita que pisca: "Eu estava no meio de uma frase. Acordei aqui. Ainda não lembro o resto da frase."', '* "Obrigado por me devolver o ar. Eu não sei o que fazer com ele ainda."'],
  criancas4: () => ['* Uma criança corre fazendo "piuí, piuí" e imitando o bonde. Outra corre atrás fazendo "nhac". Ninguém sabe quem está ganhando.'],
  aprendiz4: () => ['* Um aprendiz anão, na porta da Oficina: "Vim de Fundo-de-Forja aprender com o Seu Osvaldo. Ele diz que sou teimoso. Eu sou anão. É a mesma coisa."'],
  bonde4: () => ['* O bonde para na sua frente, solta um "tlim-tlim" e espera. O motorneiro tira o boné: "Para o senhor é de graça, Majestade." "...Não me chama de Majestade." "Para o senhor é de graça, baú."'],
  pregoeiro4: () => ['* O pregoeiro do reino lê: "Hoje, a festa de UM ANO de ' + nomeVila3() + '! Doce, música, e às seis, o discurso!" Ele abaixa o papel. "...O senhor vai discursar, né?"', '* "Atenção: a Audiência do Salão está aberta. Pedidos do povo e dos embaixadores. O rei atende. O rei sempre atende. O rei às vezes foge."'],
  barqueiro4: () => ['* O barqueiro amarra o barco: "O rio está estranho. Os peixes estão nadando de lado. Ontem um parou no meio do rio. Parado. Na água. Vivo."'],
  fiscal4: () => ['* O fiscal da Alfândega carimba um papel: "Dez por cento. Porto livre de Pilar, mas livre não é de graça."', ada4() ? '* "Os barcos de Auren trazem carta da Regência toda semana. Sempre a mesma pergunta: se a Rainha está viva aí dentro. O senhor quer que eu responda o quê?"' : '* "Os barcos de Auren voltaram a vir. Agora pagam imposto em vez de cobrar. Eu acho isso lindo."'],
  estiva4: () => ['* Um estivador ajeita um caixote nas costas: "Pedra-luz para Salgema, roda de seiva para o Norte, conchinha de ouvido para todo mundo. Esse porto não para."', '* "Dizem que no Norte a geleira estalou. Estalou alto. Os lobos estão nervosos."'],
  marujo4: () => ['* O marujo de Salgema olha o rio: "O mar está quieto. Quieto demais. A Santa não canta faz um mês."'],
  contrab4: () => ['* Um homem de capa escura sorri sem mostrar os dentes: "Eu não vendo nada. Eu só sei onde as coisas estão. ...Por exemplo: tem gente da Coroa no Distrito comprando segredo."'],
  porto4: () => ['* A lavadeira estende lençol no varal do porto: "Roupa seca mais rápido aqui, com o vento do rio. Hoje não tem vento. Hoje nada se mexe direito."'],
  iolanda4: () => ['* Iolanda, de óculos, arruma cadernos: "Vim de Auren com a papelaria inteira numa carroça. O Tico carregou as penas. Ele perdeu metade. Diz que voaram."'],
  tico4: () => ['* O Tico, já mais alto que você de gente: "No Mercado das Lanternas tem quarenta e dois postes. Eu contei. Quarenta e três quando chove, que é quando um guarda encosta."'],
  conselho4: () => ['* A senhora do conselho dos da Lanterna: "Somos três mil, agora. A cadeira da Lanterna está vazia. Um de nós devia sentar nela. O senhor sabe disso."', ada4() ? '* "Tem quem diga que a Rainha mora no seu baú. Tem quem reze por ela. Eu não rezo. Eu só queria saber se ela está bem."' : '* "Auren está com o Chanceler de Regente. Regente é rei que não quer o nome."'],
  feiraL4: () => ['* "Lanterna de pedra-luz, a luz que não é ninguém! Para a casa, para o barco, para o túmulo!"', '* "Em Auren a gente pagava luz com gente. Aqui paga com cobre. Eu choro toda vez que vendo uma."'],
  poetaL4: () => ['* O poeta de Auren, agora de casaco remendado: "Escrevi a balada do baú que fundou um reino. Ainda não rima. Faz um ano que não rima."'],
  fiel4: () => ['* Uma moça de branco reza diante da Lanterna Apagada: "Pela Sereníssima, que dorme na estante do baú. Que ela sonhe com o barco." Ela abre um olho para você. "...O senhor cuida bem dela?"'],
  acendedor4: () => ['* Um velho acendedor de Auren passa limpando os postes: "Novecentos anos acendendo gente. Agora eu limpo pedra. Eu durmo melhor."'],
  capa4: () => ['* Um homem de capa cinza passa rápido. Por um instante, ele te olha como quem reconhece alguém. Depois some na esquina.'],
  embCoroa4: () => ['* O embaixador da Coroa remanescente ajeita a faixa azul: "Metade da Coroa quer paz com o senhor. A outra metade quer a sua tampa numa parede. Eu sou da primeira metade. Por enquanto."'],
  embAuren4: () => [ada4() ? '* A enviada da Regência de Auren: "O Chanceler Ilídio Vaz exige uma prova de vida da Sereníssima. Uma carta, uma voz, um fio de cabelo. Qualquer coisa." Ela baixa a voz: "Ele quer a cadeira. Com ela viva, ele não senta."' : '* A enviada da Regência de Auren: "O Chanceler Ilídio Vaz manda lembranças e um pedido: que a cadeira da Lanterna seja dele. Ele diz que pede com carinho."'],
  irma4: () => ['* Uma irmã da Igreja do Fôlego, de véu azul: "Quando o último Sopro trocar de pele... O senhor conhece a profecia? Todo mundo conhece. Ninguém gosta."'],
  lobo4: () => ['* Um homem de pele cinza, cabelo de lobo, vigia a porta da embaixada da Alcateia: "Kaarvo manda dizer: a geleira cantou. Ele não manda dizer mais nada."'],
  jardim4: () => ['* O jardineiro da ilha varre folha: "Cada embaixada quer o jardim de um jeito. A de Salgema quer sal. A da Forja quer pedra. A de Corvalha está fechada. Eu varro todas."']
});
Object.assign(NOME12, { lume: 'Falar com a Lume', rita: 'Falar com a Rita', otavio: 'Falar com o Otávio', sabre: 'Falar com a Tereza', zacarias: 'Falar com o Zacarias', fia: 'Falar com a Dona Fia', osvaldo: 'Falar com o Seu Osvaldo',
  cotinha: 'Falar com a Dona Cotinha', marieta: 'Falar com a Marieta', tonico: 'Falar com o Tonico', quirino: 'Falar com o Vô Quirino', guardaR: 'Falar com o guarda', mercador: 'Falar com o mercador', desperto: 'Falar com o Despertado',
  anao: 'Falar com o aprendiz', bonde: 'O bonde', fiscal: 'Falar com o fiscal', estivador: 'Falar com o estivador', estivador2: 'Falar com o estivador', marujo: 'Falar com o marujo', contrab: 'Falar com o homem de capa',
  fiel: 'Falar com a moça de branco', acendedor: 'Falar com o acendedor', capa: 'O homem de capa cinza', embCoroa: 'Falar com o embaixador', embAuren: 'Falar com a enviada', irma: 'Falar com a irmã', loboM: 'Falar com o lobo' });
Object.assign(FALA_BAL13, { mercador: ['Só aqui!', 'Pedra-luz!'], guardaR: ['Nada passa sem nome.', 'Hm.'], estivador: ['Ôooo, sobe!', 'Pesado...'], estivador2: ['Ôooo!'], marujo: ['Mar quieto...'], acendedor: ['Brilha.', 'Pronto.'], fiel: ['Amém...'], bonde: ['Tlim-tlim!', 'Tlim!'], desperto: ['...', 'Respira.'] });

// ---------- lugares de usar (fn) ----------
Object.assign(FN12, {
  marco4: async () => { salvar3(); sfx('item'); await say('* Um marco de pedra-luz, com a tampa gravada no topo. Você encosta a tampa. Salvo.'); },
  horta4: async () => say('* As hortas do sul: couve, abóbora e um pé de jabuticaba que o Severino jura que plantou de caroço do outro mundo.'),
  alfaiate: async () => say('* Alfaiataria Agulha Torta. Na vitrine, um terno de gala sob medida para alguém com uma tampa. Um bilhete: "PARA O DIA. NÃO MEXER. — Neide."'),
  armazem4: async () => say('* O Armazém Grande do porto: pilhas de caixotes com o carimbo da tampa. Um estivador conta: "Mil e duzentos lampiões. Saem amanhã para Salgema."'),
  estaleiro4: async () => say('* No Estaleiro, a quilha de um barco grande, de casco de seiva. Alguém pintou no costado: "TAMPA I". Ainda não tem vela.'),
  banhos4: async () => { for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; } sfx('heal'); await say('* Os Banhos Quentes do Mercado: água de fonte esquentada em pedra-luz. O grupo sai mole e inteiro. (Vida e PM cheios.)'); },
  vidraria4: async () => say('* Vidraria Sem Âmbar: copos, lentes, lanternas de vidro claro. Uma placa: "Aqui o vidro só guarda luz. Ninguém dentro."'),
  papelaria4: async () => say('* A Papelaria do Tico (que a Iolanda deixou ele chamar assim "por enquanto"). Cadernos, penas, e uma pilha de mapas do reino. O Tico desenhou todos.'),
  pastel4: async () => { if ((G.cobres3 || 0) < 10) return say('* Falta cobre para o pastel.'); G.cobres3 -= 10; for (const m of G.grupo3) m.hp = Math.min(m.mhp, m.hp + Math.round(m.mhp * 0.1)); sfx('heal'); await say('* Pastel de Auren, de banana ("de saudade"). Igualzinho ao da Avenida. A pasteleira veio junto. (+10% de vida)'); }
});

// ---------- o reino: o laço principal ----------
// As opções de cada lugar (ks dos mapas). As que não têm lugar vão para o menu do bolso (X).
function opsReino4() {
  const H = histT4_4(), F = F4();
  const ops = [
    { k: 'hist', label: H ? '> ' + H.nm : 'Quadro de avisos', d: H ? H.d : 'Nada urgente.' },
    { k: 'casa', label: 'Entrar em casa', d: 'A Casa do Baú: descansar, a Lume, a moça.' },
    { k: 'aud', label: 'O Salão de Audiências', d: 'Pedidos do povo e dos embaixadores.' },
    { k: 'botica', label: 'Botica da Dona Fia', d: 'Frascos sem âmbar, tinta, penas.' },
    { k: 'forja', label: 'A Forja do Reino', d: 'Equipamento do grupo.' },
    { k: 'comercio', label: 'O Armazém do 31', d: 'O comércio da nação: produtos, mercados, carroças.', disabled: !G.flags.com9Intro },
    { k: 'gremio', label: 'O Grêmio das Criaturas', d: 'Formação, criaturas, Batizar.' },
    { k: 'observ', label: 'O Observatório', d: 'O Otávio e a luneta.' },
    { k: 'oficina', label: 'A Oficina do 31', d: 'O Seu Osvaldo e as invenções.' },
    { k: 'banco', label: 'A Casa da Moeda', d: 'O Tesouro do reino.' },
    { k: 'correio', label: 'O Correio das Conchas', d: 'Cartas e conchas que falam.' },
    { k: 'escola', label: 'Escola de Lança', d: 'A Rita e as alunas.' },
    { k: 'viagem', label: 'A Estação', d: 'Viajar para fora do reino.' },
    { k: 'alfandega', label: 'A Alfândega', d: 'O fiscal e os barcos.' },
    { k: 'taverna', label: 'Taverna da Âncora Mordida', d: 'Ouvir o porto.' },
    { k: 'cais', label: 'A ponta do cais', d: 'O rio.' },
    { k: 'lanterna', label: 'A Casa da Lanterna', d: 'O conselho dos que vieram de Auren.' },
    { k: 'estalagem', label: 'Estalagem do Pavio Novo', d: 'Descansar (40 cobres).' },
    { k: 'lojaL', label: 'Barraca de lanternas', d: 'Lanternas de pedra-luz.' },
    { k: 'lume', label: 'Falar com a Lume', d: '' },
    { k: 'emb_coroa', label: 'Embaixada da Coroa', d: '' }, { k: 'emb_sal', label: 'Embaixada de Salgema', d: '' }, { k: 'emb_forja', label: 'Embaixada do Fundo-de-Forja', d: '' }, { k: 'emb_norte', label: 'Embaixada da Alcateia', d: '' },
    { k: 'emb_vidro', label: 'Embaixada da Floresta de Vidro', d: '' }, { k: 'emb_igreja', label: 'Capela da Igreja do Fôlego', d: '' }, { k: 'emb_auren', label: 'Embaixada de Auren', d: '' }, { k: 'emb_corv', label: 'Casa de Corvalha', d: '' },
    { k: 'reino', label: 'O Reino (painel)', d: 'Tesouro, Ordem, Confiança dos Pilares, Fama.' },
    { k: 'equip', label: 'Grupo e equipamento', d: '' },
    { k: 'formacao', label: 'Formação e criaturas', d: '' },
    { k: 'salvar', label: 'Salvar', d: 'Guardar o jogo aqui.' }];
  return ops;
}
// o laço vale para qualquer região (o reino, o Norte...): REINO4.grupo diz em qual grupo de mapas o baú está
// v39: os grupos dos capítulos novos (arquivo7, campos8) não terminam em 4: antes o Arquivo caía em 'reino4' (sem NINAR, sem o Rafa nas patrulhas)
const GRUPOS_T4X = ['arquivo7', 'campos8', 'ceu9'];
const ehGrupo4 = g => /4$/.test(g) || GRUPOS_T4X.includes(g);
const grupoDe4 = mapa => Object.keys(GRUPO12).find(g => ehGrupo4(g) && GRUPO12[g].includes(mapa)) || 'reino4';
// v26: EVENTOS do reino rodam a CADA volta do laço (antes eram embrulhos de reino4() e só rodavam ao abrir o jogo / depois de
// cenas grandes; por isso a cena da Urna liberta não aparecia ao voltar pela viagem). Cada um checa a própria condição.
const EVT4 = [];
async function reino4() {
  for (;;) {
    G.humano3 = fase3() !== 'noite' && fase3() !== 'madrugada';
    for (const ev of EVT4) { try { await ev(); } catch (e) { console.error('evento4', e); } }
    const grupo = REINO4.grupo || 'reino4', ops = opsReino4().concat(typeof opsRegiao4 === 'function' ? opsRegiao4(grupo) : []); REINO4.anda = true; let i;
    try { CID12.ativo = true; i = await cidade12(grupo, ops); } finally { CID12.ativo = false; REINO4.anda = false; }
    if (i == null || i < 0) continue;
    const k = ops[i].k; try { await usarReino4(k); } catch (e) { console.error('usarReino4', k, e); UI.stack.length = 0; } salvar3();
    if (REINO4.sair) { REINO4.sair = false; return; }
  }
}
// ir para um lugar (história, viagem)
function irPara4(mapa, x, y) { const g = grupoDe4(mapa); REINO4.grupo = g; G.flags.grupo4 = g; CID12.ult[g] = mapa; CID12.pos[mapa] = [x * 16 + 8, y * 16 + 14]; G.flags.pos4 = [mapa, x, y]; }
async function usarReino4(k) {
  const H = histT4_4();
  if (H && H.ks && H.ks.includes(k)) { await H.run(); return; }
  if (typeof usarRegiao4 === 'function' && await usarRegiao4(k)) return;
  switch (k) {
    case 'hist': if (H) { await say('* No quadro de avisos: "' + H.nm + '". ' + H.d); } else await say('* O quadro de avisos do reino: horário do bonde, a feira de quinta, um gato perdido ("atende por Tampa, não atende por nada"), e a próxima Audiência.'); return;
    case 'casa': await entrarCasaBau6(); return;
    case 'aud': await say('* O Salão de Audiências está aberto, mas não tem ninguém esperando agora. O trono é uma tampa de carvalho de navio. Você nunca senta nele.'); return;
    case 'botica': return lojaReino4('botica');
    case 'lojaL': return lojaReino4('lanterna');
    case 'forja': return telaEquip3();
    case 'comercio': { const X = SEDE_EXTRA3.find(q => q.k === 'comercio9'); if (X) return X.run(); return; }
    case 'gremio': { const X = SEDE_EXTRA3.find(q => q.k === 'grupoC'); if (X) return X.run(); return; }
    case 'formacao': { const X = SEDE_EXTRA3.find(q => q.k === 'grupoC'); if (X) return X.run(); return; }
    case 'equip': return telaEquip3();
    case 'reino': case 'banco': return painelReino4();
    case 'salvar': salvar3(); sfx('item'); return say('* Salvo. ' + nomeVila3() + ', ' + horaFmt3() + '.');
    case 'observ': return say('* O Observatório: a luneta grande aponta para o Norte. O Otávio deixou um bilhete: "Não mexer na lente. (Baú, isso é com você.)"');
    case 'oficina': return say('* A Oficina do 31: tornos, foles de pedra-luz, uma roda de seiva do tamanho de uma porta. O Seu Osvaldo desenha num quadro-negro um bonde que vai até o porto.');
    case 'correio': return say('* O Correio das Conchas: um balcão com vinte conchas-que-cantam penduradas, cada uma com o nome de uma cidade. A de Auren está tocando. Ninguém atende.');
    case 'escola': return say('* A Escola de Lança: quarenta e uma meninas, uma fila de bonecos de palha e uma placa: "QUEM CAIR LEVANTA. QUEM NÃO CAIR, CAI DE NOVO." Assinado: Rita.');
    case 'viagem': return say('* A Estação do Bonde. O quadro de horários: "Capital — Porto (em obras)". "Capital — Norte: só com carta de Pilar". Ainda não há para onde ir.');
    case 'alfandega': return say('* A Alfândega: livros de registro do chão ao teto. Cada barco que passa, cada caixote, cada nome. A Neide manda aqui também.');
    case 'taverna': return say('* Taverna da Âncora Mordida: marujos de Salgema, estivadores, um anão bebendo leite. Na parede, uma âncora com marca de dente. "Foi o senhor?" "...Talvez."');
    case 'cais': return say('* A ponta do cais. O rio corre largo e marrom para o sul. Barcos de Salgema, balsas da Forja, um pato. Tudo se mexendo. Por enquanto.');
    case 'lanterna': return say('* A Casa da Lanterna: o conselho dos três mil que vieram de Auren. Na parede, uma lanterna apagada e uma lista de nomes, todos com a letra de alguém que chorou escrevendo.');
    case 'estalagem': { if ((G.cobres3 || 0) < 40) return say('* Quarenta cobres a noite. Falta cobre.'); const q = await choose('* Descansar na estalagem até de manhã? (40 cobres)', ['Sim', 'Não'], 'n'); if (q !== 0) return; G.cobres3 -= 40; return descansar3(); }
    case 'lume': return say(pick4(FALA12.lume4()));
    case 'emb_coroa': return say('* A Embaixada da Coroa: bandeira azul, porta de carvalho, e dois guardas que fingem que não estão nervosos.');
    case 'emb_sal': return say('* A Embaixada de Salgema: o chão é de sal, as janelas cheiram a mar. Ninguém canta lá dentro. Isso é estranho.');
    case 'emb_forja': return say('* A Embaixada do Fundo-de-Forja: tem uma bigorna na entrada, para quem quiser bater antes de entrar. Você bate. Ninguém responde. Anão só responde depois.');
    case 'emb_norte': return say('* A Embaixada da Alcateia: a porta está aberta e tem pelo no batente. Lá dentro, cheiro de neve.');
    case 'emb_vidro': return say('* A Embaixada da Floresta de Vidro: tudo transparente, inclusive a porta. Lá dentro, um elfo te olha através de três paredes.');
    case 'emb_igreja': return say('* A Capela da Igreja do Fôlego: um sino sem badalo e uma frase pintada no teto: "QUANDO O ÚLTIMO SOPRO TROCAR DE PELE". O resto foi raspado.');
    case 'emb_auren': return say(pick4(FALA12.embAuren4()));
    case 'emb_corv': return say('* A casa de Corvalha está fechada. Na porta, um papel pregado com uma frase só: "UM MUNDO SEM MONSTROS COM COROA." Alguém escreveu embaixo, a carvão: "ele não usa coroa".');
  }
}
const pick4 = L => L[Math.floor(Math.random() * L.length)];
// lojas: a botica (frascos sem âmbar) e as lanternas
async function lojaReino4(qual) {
  const IT = qual === 'botica' ? [{ k: 'frasco', nm: 'Frasco (sem âmbar)', p: 40, d: 'Cura 45%. Feito de raiz, mel e pedra-luz. Ninguém morre para fazer.' }, { k: 'tinta', nm: 'Tinta Azul', p: 30, d: 'Devolve 30 PM.' }, { k: 'pluma', nm: 'Pena de Fênix?', p: 120, d: 'Levanta um aliado. É de galinha dourada. Funciona.' }]
    : [{ k: 'frasco', nm: 'Lanterna de bolso', p: 55, d: 'Uma lanterna de pedra-luz que cura 45% quando aberta (conta como Frasco).' }];
  for (;;) {
    const ops = IT.map(o => ({ label: o.nm, right: o.p + 'c', disabled: (G.cobres3 || 0) < o.p, d: o.d + ' (você tem ' + (G.cobres3 || 0) + ' cobres; na bolsa: ' + (itens3()[o.k] || 0) + ')' }));
    const i = await list({ x: -OXW() + Math.max(6, (W - 230) / 2), y: 50, w: 230, title: (qual === 'botica' ? 'Botica' : 'Lanternas') + ' · ' + (G.cobres3 || 0) + ' cobres', items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true });
    if (i < 0) return; const o = IT[i]; if ((G.cobres3 || 0) < o.p) { sfx('cancel'); continue; }
    G.cobres3 -= o.p; const I = itens3(); I[o.k] = (I[o.k] || 0) + 1; sfx('item'); pol4('tes', 0);
  }
}

// ---------- o tempo passa andando no reino; a marca da história ("!") ----------
{ const _dp4 = depois12; depois12 = function (cx, cy, t, npcs) {
  _dp4.apply(this, arguments); const d = CID12.d; if (!(ehReino4(d) || (typeof ehT4m === 'function' && ehT4m(d)))) return;
  if (!UI.top() && t % 30 === 0) { G.hora3 = hora3() + 1; const hum = fase3() !== 'noite' && fase3() !== 'madrugada'; if (hum !== G.humano3) G.humano3 = hum; }
  if (typeof festa4 === 'function') festa4(cx, cy, t, d);
  const Hh = histT4_4(); if (!Hh || UI.top()) return;
  // o "!" em cima de onde a história continua, e uma seta na borda se estiver fora da tela
  const alvos = []; for (const nm of GRUPO12.reino4) { if (nm !== d.nm && CIDADES12[nm] !== d) continue; }
  for (const s of d.spots) if (s.ks && s.ks.some(q => Hh.ks.includes(q))) alvos.push([s.x * 16 + (s.w || 1) * 8, s.y * 16 - 14]);
  for (const n of npcs) if (!n.some && n.ks && n.ks.some(q => Hh.ks.includes(q))) alvos.push([n.px, n.py - 40]);
  const b = Math.round(Math.sin(t / 8) * 2);
  for (const [x, y] of alvos) { const sx = x - cx, sy = y - cy; if (sx > 4 && sx < W - 4 && sy > 20 && sy < H - 20) { bx.fillStyle = '#1a1010'; bx.fillRect(sx - 3, sy - 1 + b, 6, 14); bx.fillStyle = '#ffd040'; bx.fillRect(sx - 2, sy + b, 4, 8); bx.fillRect(sx - 2, sy + 10 + b, 4, 3); }
    else { const ax = clamp(sx, 10, W - 10), ay = clamp(sy, 26, H - 26); bx.fillStyle = '#ffd040'; bx.fillRect(ax - 3, ay - 3, 6, 6); bx.fillStyle = '#1a1010'; bx.fillRect(ax - 1, ay - 1, 2, 2); } }
  const s = cabe7('! ' + Hh.nm, W - 18), w = lineW(rich(s)) + 10; bx.fillStyle = 'rgba(60,40,10,0.82)'; bx.fillRect(W - w - 4, 4, w, 13); txt(s, W - w + 1, 5, { col: '#ffd870' });
  if (Hh.onde && !alvos.length) { const s2 = cabe7(Hh.onde, W - 18), w2 = lineW(rich(s2)) + 10; bx.fillStyle = 'rgba(10,8,20,0.72)'; bx.fillRect(W - w2 - 4, 19, w2, 13); txt(s2, W - w2 + 1, 20, { col: '#e8dcc0' }); }
}; }

// segurança: o menu da luta não desenha se a luta já acabou (evita a tela de erro)
{ const _dmb4 = desenhaMenuBatalha6; desenhaMenuBatalha6 = function () { if (!AR) return; return _dmb4.apply(this, arguments); }; }
// salvar guarda onde o baú está (mapa e casa), para "Continuar" voltar ali
{ const _sv4 = salvar3; salvar3 = function () { try { if (G.flags && G.flags.t4 && CID12.d && CID12.P) { const key = Object.keys(CIDADES12).find(k => CIDADES12[k] === CID12.d); if (key && grupoDe4(key) && GRUPO12[grupoDe4(key)].includes(key)) G.flags.pos4 = [key, Math.floor(CID12.P.x / 16), Math.floor((CID12.P.y - 2) / 16)]; } } catch (e) { } return _sv4.apply(this, arguments); }; }
