// ================= T4: AS CONSTRUÇÕES DO REINO, ELABORADAS (pedido do usuário) =================
// "a casa do baú está bem diferente do jogo T3, está muito simples, igual todo o reino; as construções não estão elaboradas".
// 1) A CASA DO BAÚ na Capital é a MESMA casa da T3 (casaBauArt6: torrinha com cata-vento de baú, enxaimel, janela de
//    estrela da Lume, varanda, porta-boca com presas, lampiões do Osvaldo, jardim).
// 2) Os outros prédios do reino ganham FACHADA DE VERDADE: alicerce, térreo (pedra, tijolo, reboco, madeira, vitrine),
//    andar de cima (enxaimel, reboco colorido, tijolo, tábuas), telhado de quatro águas em fileiras de telha (telha, ardósia
//    ou cobre), águas-furtadas, chaminés, janelas com venezianas e floreiras, porta com degrau e lampiões, e o enfeite
//    próprio de cada um (colunas, relógio, cúpula, engrenagem, toldo, placa pendurada, sino, cata-vento, vapor...).
// As casas de morador variam de cor pela posição (nenhuma rua com duas iguais em seguida).

const PAST4 = ['#e8b8a0', '#e8d8a0', '#b8d0e0', '#c8e0b8', '#e0c0d8', '#f0e4cc', '#d8c0a8', '#b8c8d8'];
const VENEZ4 = ['#3a6a4a', '#2a4a7a', '#7a3a3a', '#5a3a6a', '#3a5a5a', '#6a5a2a'];
const TELHA4 = ['#9a3a2a', '#7a4a2a', '#4a5266', '#8a2e2e', '#5a4a3a'];
const hash4 = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0); };

// ---------- peças ----------
// parede: 'pedra' | 'tijolo' | 'reboco' | 'enxaimel' | 'madeira' | 'vitrine'
function parede4(x, mat, X, Y, w, h, cor, madeira) {
  if (mat === 'pedra') {
    px5(x, sombra5(cor, 0.6), X, Y, w, h);
    for (let r = 0, yy = Y; yy < Y + h; r++, yy += 5) for (let i = -((r % 2) * 5); i < w; i += 10) { const sx = Math.max(X, X + i), ex = Math.min(X + w, X + i + 9); if (ex <= sx) continue;
      px5(x, sombra5(cor, 0.86 + ((i * 3 + r * 7) % 5) * 0.05), sx, yy, ex - sx, Math.min(4, Y + h - yy)); px5(x, sombra5(cor, 1.1), sx, yy, ex - sx, 1); }
  } else if (mat === 'tijolo') {
    px5(x, sombra5(cor, 0.7), X, Y, w, h);
    for (let r = 0, yy = Y; yy < Y + h; r++, yy += 3) for (let i = -((r % 2) * 3); i < w; i += 6) { const sx = Math.max(X, X + i), ex = Math.min(X + w, X + i + 5); if (ex <= sx) continue;
      px5(x, sombra5(cor, 0.9 + ((i + r * 5) % 4) * 0.05), sx, yy, ex - sx, Math.min(2, Y + h - yy)); }
  } else if (mat === 'madeira') {
    px5(x, cor, X, Y, w, h);
    for (let yy = Y; yy < Y + h; yy += 4) { px5(x, sombra5(cor, 0.72), X, yy + 3, w, 1); px5(x, sombra5(cor, 1.12), X, yy, w, 1); for (let i = (yy * 7) % 23; i < w; i += 23) px5(x, sombra5(cor, 0.8), X + i, yy, 1, 3); }
  } else {   // reboco (e base do enxaimel)
    px5(x, cor, X, Y, w, h);
    for (let i = 0; i < w * h / 40; i++) px5(x, sombra5(cor, 0.93), X + (i * 37) % w, Y + (i * 17) % h, 2, 1);
    if (mat === 'enxaimel') { const V = madeira || '#4a2a1a'; px5(x, V, X, Y, w, 2); px5(x, V, X, Y + h - 2, w, 2);
      const n = Math.max(2, Math.round(w / 26)), st = (w - 3) / n; for (let i = 0; i <= n; i++) px5(x, V, Math.round(X + i * st), Y, 3, h);
      x.strokeStyle = V; x.lineWidth = 2; x.beginPath(); for (let i = 0; i < n; i += 2) { const a = X + i * st + 3, b = X + (i + 1) * st; x.moveTo(a, Y + h - 2); x.lineTo(b, Y + 2); } x.stroke(); x.lineWidth = 1; }
    else { px5(x, sombra5(cor, 0.8), X, Y, 3, h); px5(x, sombra5(cor, 0.8), X + w - 3, Y, 3, h); for (let yy = Y + 1; yy < Y + h; yy += 6) { px5(x, sombra5(cor, 1.08), X, yy, 4, 3); px5(x, sombra5(cor, 1.08), X + w - 4, yy, 4, 3); } }   // cunhais
  }
}
// telhado de quatro águas visto de cima-frente: fileiras de telha, as águas dos lados mais escuras, cumeeira, beiral
function telhado4(x, X, Y, w, h, cor, tipo) {
  const ins = Math.min(Math.round(w * 0.14), 20), rows = Math.ceil(h / 4);
  for (let r = 0; r < rows; r++) { const yy = Y + r * 4, k = r / Math.max(1, rows - 1), il = Math.round(ins * (1 - k)), x0 = X + il - 1, x1 = X + w - il + 1;
    px5(x, sombra5(cor, 0.62), X - 1 + Math.round(il * 0.35), yy, Math.max(0, x0 - X + 1 - Math.round(il * 0.35)), Math.min(4, Y + h - yy));   // água esquerda
    px5(x, sombra5(cor, 0.5), x1, yy, Math.max(0, X + w + 1 - Math.round(il * 0.35) - x1), Math.min(4, Y + h - yy));   // água direita
    if (tipo === 'cobre') { px5(x, sombra5(cor, 0.95 - k * 0.1), x0, yy, x1 - x0, 4); for (let i = x0 + 3; i < x1; i += 7) px5(x, sombra5(cor, 1.25), i, yy, 1, 4); continue; }
    const tw = tipo === 'ardosia' ? 6 : 8, off = r % 2 ? tw >> 1 : 0;
    for (let i = x0 - off; i < x1; i += tw) { const sx = Math.max(x0, i), ex = Math.min(x1, i + tw); if (ex <= sx) continue; const tint = 0.86 + (hash4(i, r) % 5) * 0.045;
      px5(x, sombra5(cor, tint * (0.98 - k * 0.08)), sx, yy, ex - sx - 1, 4); px5(x, sombra5(cor, tint * 1.2), sx, yy, ex - sx - 1, 1); px5(x, sombra5(cor, 0.55), ex - 1, yy, 1, 4); }
    px5(x, sombra5(cor, 0.58), x0, yy + 3, x1 - x0, 1); }
  px5(x, sombra5(cor, 0.7), X + ins - 2, Y - 2, w - ins * 2 + 4, 3); px5(x, sombra5(cor, 1.3), X + ins - 2, Y - 2, w - ins * 2 + 4, 1);   // cumeeira
  px5(x, sombra5(cor, 0.4), X - 2, Y + h, w + 4, 2); px5(x, 'rgba(0,0,0,0.28)', X, Y + h + 2, w, 3);   // beiral e a sombra dele na parede
}
function chamine4(x, X, Y, h, cor) { const c = cor || '#8a4a32'; px5(x, c, X, Y, 9, h); for (let yy = Y + 2; yy < Y + h; yy += 3) px5(x, sombra5(c, 0.75), X, yy, 9, 1); px5(x, sombra5(c, 1.2), X, Y, 2, h); px5(x, '#4a4a52', X - 1, Y - 2, 11, 3); px5(x, '#2a2a30', X + 2, Y - 1, 5, 1); }
function aguaFurtada4(x, X, Y, cor, noite) {   // janelinha no telhado
  px5(x, '#e8dcc0', X, Y + 4, 14, 12); x.fillStyle = sombra5(cor, 0.8); x.beginPath(); x.moveTo(X - 3, Y + 6); x.lineTo(X + 7, Y - 2); x.lineTo(X + 17, Y + 6); x.fill();
  x.fillStyle = sombra5(cor, 1.1); x.beginPath(); x.moveTo(X - 3, Y + 6); x.lineTo(X + 7, Y - 2); x.lineTo(X + 7, Y); x.lineTo(X, Y + 6); x.fill();
  janela5(x, X + 3, Y + 7, noite, null, false, 8, 7); }
function janelaArco4(x, X, Y, w, h, noite, moldura) {
  const m = moldura || '#e8e0cc'; x.fillStyle = m; x.beginPath(); x.ellipse(X + w / 2, Y + w / 2, w / 2 + 2, w / 2 + 2, 0, Math.PI, 0); x.fill(); px5(x, m, X - 2, Y + w / 2, w + 4, h - w / 2 + 2);
  x.fillStyle = noite ? '#ffcf6a' : '#5a8ab8'; x.beginPath(); x.ellipse(X + w / 2, Y + w / 2, w / 2, w / 2, 0, Math.PI, 0); x.fill(); px5(x, noite ? '#ffcf6a' : '#5a8ab8', X, Y + w / 2, w, h - w / 2);
  if (!noite) px5(x, '#a8d0f0', X + 1, Y + w / 2 - 1, 2, h - w / 2 - 2); px5(x, '#3a2618', X + (w >> 1), Y + 1, 1, h - 1); px5(x, '#3a2618', X, Y + w / 2 + 2, w, 1); px5(x, sombra5(m, 0.7), X - 2, Y + h, w + 4, 2); }
function portaGrande4(x, X, Y, w, h, cor, noite, arco) {   // porta com moldura, degrau e lampiões
  px5(x, '#3a2618', X - 3, Y - 2, w + 6, h + 2); if (arco) { x.fillStyle = '#3a2618'; x.beginPath(); x.ellipse(X + w / 2, Y, w / 2 + 3, 6, 0, Math.PI, 0); x.fill(); x.fillStyle = noite ? '#ffd890' : '#8ab0d0'; x.beginPath(); x.ellipse(X + w / 2, Y, w / 2 - 1, 4, 0, Math.PI, 0); x.fill(); }
  px5(x, cor, X, Y, w, h); for (let i = 2; i < w; i += 3) px5(x, sombra5(cor, 0.72), X + i, Y, 1, h); px5(x, sombra5(cor, 1.2), X, Y, w, 1);
  if (w >= 12) px5(x, '#2a1a10', X + (w >> 1), Y, 1, h); px5(x, '#e8c070', X + (w >> 1) - 2, Y + (h >> 1), 1, 2); if (w >= 12) px5(x, '#e8c070', X + (w >> 1) + 2, Y + (h >> 1), 1, 2);
  if (noite) px5(x, 'rgba(255,200,100,0.6)', X, Y + h - 1, w, 1);
  px5(x, '#8a8478', X - 4, Y + h, w + 8, 2); px5(x, '#b0aca0', X - 4, Y + h, w + 8, 1);
  for (const lx of [X - 9, X + w + 4]) { px5(x, '#2a2a30', lx, Y + 1, 5, 1); px5(x, '#2a2a30', lx + 1, Y + 2, 3, 6); px5(x, noite ? '#ffe0a0' : '#c8d4e0', lx + 2, Y + 3, 1, 4); }
}
function placaPend4(x, X, Y, desenho) {   // placa pendurada num braço de ferro
  px5(x, '#2a2a30', X, Y, 14, 1); px5(x, '#2a2a30', X, Y, 1, 4); px5(x, '#2a2a30', X + 4, Y + 1, 1, 3); px5(x, '#2a2a30', X + 11, Y + 1, 1, 3);
  px5(x, '#5a3a1a', X + 2, Y + 4, 12, 10); px5(x, '#c8a070', X + 3, Y + 5, 10, 8); if (desenho) desenho(X + 3, Y + 5); }
function floreira4(x, X, Y, w) { px5(x, '#6a4a2a', X, Y + 2, w, 3); for (let i = 0; i < w; i += 2) { px5(x, '#4a8a3a', X + i, Y, 1, 2); px5(x, ['#e84a6a', '#f0d040', '#e8e8f0', '#c86ae8'][(i + X) % 4], X + i, Y - 1, 1, 1); } }
function toldo4(x, X, Y, w, cor) { for (let i = 0; i < w; i += 6) { const c = (i / 6) % 2 ? cor : '#f0ece0'; px5(x, c, X + i, Y, Math.min(6, w - i), 6); x.fillStyle = c; x.beginPath(); x.moveTo(X + i, Y + 6); x.lineTo(X + Math.min(i + 6, w), Y + 6); x.lineTo(X + i + 3, Y + 9); x.fill(); } px5(x, 'rgba(0,0,0,0.25)', X, Y + 9, w, 3); px5(x, sombra5(cor, 0.6), X, Y - 1, w, 1); }
function relogio4(x, cx, cy, r) { x.fillStyle = '#3a2a1a'; x.beginPath(); x.arc(cx, cy, r + 2, 0, 7); x.fill(); x.fillStyle = '#c8a040'; x.beginPath(); x.arc(cx, cy, r + 1, 0, 7); x.fill(); x.fillStyle = '#f4f0e4'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  for (let i = 0; i < 12; i += 3) px5(x, '#3a2a1a', Math.round(cx + Math.cos(i / 6 * Math.PI) * (r - 1.5)), Math.round(cy + Math.sin(i / 6 * Math.PI) * (r - 1.5)), 1, 1); px5(x, '#1a1a1a', cx, cy - r + 2, 1, r - 2); px5(x, '#1a1a1a', cx, cy, r - 3, 1); }
function colunas4(x, X, Y, w, h, n, cor) { const c = cor || '#f0ece4'; for (let i = 0; i < n; i++) { const cx = Math.round(X + (i + 0.5) * w / n) - 3; px5(x, sombra5(c, 0.8), cx - 1, Y, 8, 3); px5(x, c, cx, Y + 3, 6, h - 6); px5(x, sombra5(c, 0.78), cx + 4, Y + 3, 2, h - 6); px5(x, sombra5(c, 1.08), cx + 1, Y + 3, 1, h - 6); px5(x, sombra5(c, 0.8), cx - 1, Y + h - 3, 8, 3); } }
function frontao4(x, X, Y, w, h, cor) { x.fillStyle = sombra5(cor, 0.75); x.beginPath(); x.moveTo(X - 2, Y + h); x.lineTo(X + w / 2, Y - 1); x.lineTo(X + w + 2, Y + h); x.fill(); x.fillStyle = cor; x.beginPath(); x.moveTo(X + 3, Y + h - 2); x.lineTo(X + w / 2, Y + 3); x.lineTo(X + w - 3, Y + h - 2); x.fill(); px5(x, sombra5(cor, 0.6), X - 2, Y + h, w + 4, 2); }
function emblemaTampa4(x, cx, cy) { px5(x, '#c89a30', cx - 6, cy - 2, 12, 6); px5(x, '#e8c050', cx - 5, cy - 4, 10, 3); px5(x, '#e8c050', cx - 6, cy - 2, 12, 1); px5(x, '#5a3a1a', cx - 1, cy + 1, 2, 2); }

// ---------- os estilos ----------
// gm/gc: térreo (material, cor); um/uc: andar de cima; tl: telha; tt: tipo de telhado; an: andares de cima; extra(x, L) desenha o enfeite
const EST4 = {
  sobrado: p => ({ gm: 'pedra', gc: '#a89c88', um: 'enxaimel', uc: PAST4[hash4(p.x, p.y) % 8], tl: TELHA4[hash4(p.y, p.x) % 5], tt: 'telha', ven: VENEZ4[hash4(p.x + 3, p.y) % 6], casa: true }),
  sobradoA: p => ({ gm: 'reboco', gc: PAST4[hash4(p.x, p.y + 1) % 8], um: 'reboco', uc: PAST4[hash4(p.x, p.y + 1) % 8], tl: '#4a5266', tt: 'ardosia', ven: VENEZ4[hash4(p.x, p.y + 5) % 6], casa: true }),
  sobradoB: p => ({ gm: 'tijolo', gc: '#a85a42', um: 'reboco', uc: PAST4[hash4(p.x + 7, p.y) % 8], tl: TELHA4[hash4(p.x, p.y + 2) % 5], tt: 'telha', ven: VENEZ4[hash4(p.x, p.y + 9) % 6], casa: true }),
  loja: p => ({ gm: 'vitrine', gc: '#5a3a22', um: 'reboco', uc: PAST4[hash4(p.x, p.y) % 8], tl: '#8a3a2a', tt: 'telha', ven: VENEZ4[hash4(p.x, 2) % 6], toldo: p.cor || '#c84a4a' }),
  escola: () => ({ gm: 'tijolo', gc: '#a8503a', um: 'enxaimel', uc: '#f0e4c8', tl: '#7a2e24', tt: 'telha', ven: '#2a4a7a', sino: true }),
  gremio: () => ({ gm: 'madeira', gc: '#7a5a3a', um: 'madeira', uc: '#5a7a4a', tl: '#4a6a3a', tt: 'telha', ven: '#c89a30', musgo: true }),
  salao: () => ({ gm: 'pedra', gc: '#d0c8b4', um: 'reboco', uc: '#f0e8d4', tl: '#3a6a6a', tt: 'cobre', ven: null, an: 1, grande: true }),
  forjaR: () => ({ gm: 'pedra', gc: '#6a625a', um: 'pedra', uc: '#7a726a', tl: '#3a3a44', tt: 'ardosia', ven: null }),
  observatorio: () => ({ gm: 'pedra', gc: '#8a8aa0', um: 'reboco', uc: '#d8d4e0', tl: '#3a3a5a', tt: 'ardosia', ven: '#3a3a6a' }),
  oficina: () => ({ gm: 'tijolo', gc: '#8a4a3a', um: 'tijolo', uc: '#9a5a44', tl: '#4a4a52', tt: 'ardosia', ven: null }),
  banco: () => ({ gm: 'pedra', gc: '#e0dccc', um: 'reboco', uc: '#ece8dc', tl: '#2a4a3a', tt: 'cobre', ven: null, grande: true }),
  correio: () => ({ gm: 'pedra', gc: '#b0a890', um: 'reboco', uc: '#a8c0e0', tl: '#3a4a8a', tt: 'ardosia', ven: '#2a3a6a' }),
  estacao: () => ({ gm: 'tijolo', gc: '#9a5038', um: 'reboco', uc: '#e8dcc0', tl: '#5a3a2a', tt: 'telha', ven: '#3a6a4a' }),
  alfandega: () => ({ gm: 'pedra', gc: '#b8b0a0', um: 'reboco', uc: '#e0d8c4', tl: '#2a3a5a', tt: 'ardosia', ven: '#2a3a5a' }),
  taverna: () => ({ gm: 'madeira', gc: '#5a3a22', um: 'enxaimel', uc: '#e8d8b0', tl: '#6a3a22', tt: 'telha', ven: '#7a3a2a' }),
  estaleiro: () => ({ gm: 'madeira', gc: '#7a5a3a', um: 'madeira', uc: '#8a6a44', tl: '#5a4a3a', tt: 'telha', ven: null, an: 0 }),
  armazem: () => ({ gm: 'madeira', gc: '#8a6a44', um: 'madeira', uc: '#7a5a3a', tl: '#5a4a3a', tt: 'telha', ven: null }),
  casaLanterna: () => ({ gm: 'pedra', gc: '#7a7a8a', um: 'reboco', uc: '#e8e4dc', tl: '#3a3a4a', tt: 'ardosia', ven: '#3a3a5a' }),
  banhos: () => ({ gm: 'pedra', gc: '#c8c0b0', um: 'reboco', uc: '#a8d0d8', tl: '#3a6a7a', tt: 'cobre', ven: '#3a6a7a' }),
  embaixada: p => ({ gm: 'pedra', gc: '#c8c0b0', um: 'reboco', uc: (BAND4[p.flag] || ['#e8e0d4'])[0] === '#1a1a1a' ? '#8a8a8a' : sombra5((BAND4[p.flag] || ['#c8c0b0'])[0], 1.6), tl: '#4a4a5a', tt: 'ardosia', ven: (BAND4[p.flag] || ['#3a3a5a'])[0] }),
  capela: () => ({ gm: 'pedra', gc: '#d8d4cc', um: 'pedra', uc: '#e0dcd4', tl: '#5a5a7a', tt: 'ardosia', ven: null }),
  estalagem: () => ({ gm: 'pedra', gc: '#a09480', um: 'enxaimel', uc: '#f0e0c0', tl: '#8a3a2a', tt: 'telha', ven: '#3a6a4a', an: 2 }),
  celeiro: () => ({ gm: 'madeira', gc: '#9a3a2a', um: 'madeira', uc: '#9a3a2a', tl: '#5a4a3a', tt: 'telha', ven: null, an: 0 })
};

function fachada4(p, noite) {
  const S = EST4[p.e](p), W0 = p.w * 16, TOP = 22, H0 = p.h * 16 + TOP, c = mk(W0, H0), x = c.getContext('2d');
  janela5.reg = null;
  const an = S.an != null ? S.an : p.h >= 7 ? 2 : 1, G0 = S.grande ? 36 : 30, U = 26, fund = 3;
  const base = H0 - fund, gT = base - G0, uT = gT - an * U, roofH = Math.max(18, uT - 6), rT = uT - roofH;
  const dxc = p.porta != null ? (p.porta - p.x) * 16 + 8 : (S.casa ? Math.round(W0 / 2) : null);
  // alicerce
  for (let i = 0; i < W0; i += 7) { px5(x, (i / 7) % 2 ? '#6a6458' : '#7a7468', i, base, 6, fund); px5(x, '#9a968a', i, base, 6, 1); }
  // telhado primeiro (as paredes ficam por cima do beiral de baixo)
  telhado4(x, 0, rT, W0, roofH, S.tl, S.tt);
  if (S.musgo) for (let i = 0; i < 8; i++) px5(x, i % 2 ? '#5a8a3a' : '#7aaa4a', 10 + ((i * 29) % (W0 - 20)), rT + roofH - 5 - (i % 3) * 5, 3, 1);
  // térreo
  if (S.gm === 'vitrine') {
    parede4(x, 'madeira', 0, gT, W0, G0, S.gc);
    const vw = Math.max(18, Math.round((W0 - 40) / 2)); for (const vx of [6, W0 - 6 - vw]) { if (dxc != null && Math.abs(vx + vw / 2 - dxc) < vw / 2 + 8) continue;
      px5(x, '#2a1a10', vx - 1, gT + 9, vw + 2, G0 - 12); px5(x, noite ? '#ffd890' : '#7aa8d0', vx, gT + 10, vw, G0 - 14); if (!noite) px5(x, '#b8d8f0', vx + 2, gT + 11, 3, G0 - 17); px5(x, '#2a1a10', vx + (vw >> 1), gT + 10, 1, G0 - 14);
      for (let i = 2; i < vw - 2; i += 5) px5(x, ['#e8c050', '#c84a4a', '#4a8a5a', '#e8e0d0', '#5a7ac8'][(i + vx) % 5], vx + i, base - 8, 3, 3); }
    toldo4(x, 2, gT + 1, W0 - 4, S.toldo);
  } else parede4(x, S.gm, 0, gT, W0, G0, S.gc, '#4a2a1a');
  // andares de cima
  for (let a = 0; a < an; a++) { const y0 = uT + a * U; parede4(x, S.um, 0, y0, W0, U, S.uc, '#4a2a1a'); px5(x, 'rgba(0,0,0,0.18)', 0, y0 + U - 2, W0, 2); }
  px5(x, sombra5(S.gc, 0.55), 0, gT, W0, 2);   // cinta entre os andares
  // janelas dos andares de cima
  const nj = Math.max(1, Math.floor((W0 - 8) / 26));
  for (let a = 0; a < an; a++) for (let i = 0; i < nj; i++) { const jx = Math.round((i + 0.5) * W0 / nj) - 5, jy = uT + a * U + 7;
    if (S.grande) janelaArco4(x, jx, jy - 3, 10, 16, noite); else janela5(x, jx, jy, noite, S.ven, S.casa && a === an - 1 && (i + p.x) % 2 === 0, 10, 10); }
  // janelas do térreo (longe da porta)
  if (S.gm !== 'vitrine') { const ng = Math.max(1, Math.floor((W0 - 8) / 24)); for (let i = 0; i < ng; i++) { const jx = Math.round((i + 0.5) * W0 / ng) - 5; if (dxc != null && Math.abs(jx + 5 - dxc) < 18) continue;
    if (S.grande) janelaArco4(x, jx, gT + 8, 10, 20, noite); else janela5(x, jx, gT + 9, noite, S.ven, !!S.casa, 10, 11); } }
  // águas-furtadas e chaminés
  if (roofH >= 30 && !S.grande && !['observatorio', 'oficina', 'capela'].includes(p.e)) { const nd = Math.max(1, Math.floor(W0 / 56)); for (let i = 0; i < nd; i++) aguaFurtada4(x, Math.round((i + 0.5) * W0 / nd) - 7, rT + Math.round(roofH * 0.42), S.tl, noite); }
  if (!S.grande && p.e !== 'capela') { chamine4(x, W0 - 22 - (hash4(p.x, p.y) % 3) * 6, rT - 6, 16, S.gm === 'tijolo' ? '#8a4a32' : '#7a6a62'); if (W0 >= 140) chamine4(x, 14, rT - 2, 12); }
  // porta
  if (dxc != null) { const pw = S.grande ? 22 : 12, ph = S.grande ? 26 : 20; portaGrande4(x, dxc - (pw >> 1), base - ph, pw, ph, S.casa ? sombra5(S.ven || '#6a3a20', 1.1) : '#6a3a20', noite, S.grande || p.e === 'capela' || p.e === 'estalagem'); }
  // enfeites próprios
  const ex = EXTRA4[p.e]; if (ex) ex(x, { W0, H0, base, gT, uT, rT, roofH, dxc, noite, S, p, G0, an });
  // contorno inferior (sombra no chão)
  px5(x, 'rgba(0,0,0,0.25)', 0, H0 - 1, W0, 1);
  return c;
}
const EXTRA4 = {
  salao: (x, L) => { const { W0, gT, uT, rT, roofH, base, dxc, noite } = L; colunas4(x, 6, gT - 2, W0 - 12, L.G0 + 1, Math.max(4, Math.round(W0 / 30)), '#f4f0e4');
    portaGrande4(x, dxc - 11, base - 26, 22, 26, '#6a3a20', noite, true); frontao4(x, W0 / 2 - 34, uT - 12, 68, 18, '#efe8d8'); emblemaTampa4(x, Math.round(W0 / 2), uT - 1);
    relogio4(x, Math.round(W0 / 2), rT + Math.round(roofH / 2) - 2, 8); px5(x, '#c8a040', 0, gT - 3, W0, 2); },
  banco: (x, L) => { const { W0, gT, uT, base, dxc, noite } = L; colunas4(x, 4, uT - 2, W0 - 8, base - uT + 2, 4, '#f8f4ec'); frontao4(x, 2, uT - 16, W0 - 4, 16, '#ece6d8');
    x.fillStyle = '#c89a20'; x.beginPath(); x.arc(W0 / 2, uT - 6, 5, 0, 7); x.fill(); x.fillStyle = '#e8c050'; x.beginPath(); x.arc(W0 / 2, uT - 6, 3.5, 0, 7); x.fill(); px5(x, '#8a6a10', W0 / 2 - 1, uT - 8, 2, 4);
    portaGrande4(x, dxc - 8, base - 24, 16, 24, '#3a4a3a', noite, true); },
  escola: (x, L) => { const { W0, rT, base, dxc } = L; px5(x, '#5a3a22', W0 / 2 - 7, rT - 14, 14, 14); px5(x, '#3a2618', W0 / 2 - 5, rT - 11, 10, 9); px5(x, '#c8a040', W0 / 2 - 3, rT - 10, 6, 6); px5(x, '#a87a20', W0 / 2 - 4, rT - 5, 8, 2);
    x.fillStyle = '#7a2e24'; x.beginPath(); x.moveTo(W0 / 2 - 10, rT - 13); x.lineTo(W0 / 2, rT - 22); x.lineTo(W0 / 2 + 10, rT - 13); x.fill();
    placaPend4(x, dxc + 10, base - 28, (X, Y) => { px5(x, '#5a3a1a', X + 1, Y + 6, 8, 1); px5(x, '#c8c8d0', X + 7, Y + 5, 2, 3); });
    for (let i = 0; i < 2; i++) { const bx2 = i ? W0 - 12 : 4; px5(x, '#7a5a3a', bx2 + 3, base - 18, 2, 18); px5(x, '#c8a878', bx2, base - 16, 8, 8); px5(x, '#a87a4a', bx2 + 2, base - 20, 4, 4); } },
  gremio: (x, L) => { const { dxc, base } = L; placaPend4(x, dxc + 10, base - 28, (X, Y) => { px5(x, '#4a2a1a', X + 3, Y + 4, 4, 3); for (const [a, b] of [[1, 1], [4, 0], [7, 1]]) px5(x, '#4a2a1a', X + a, Y + b, 2, 2); });
    px5(x, '#6a4a2a', 4, base - 8, 10, 8); px5(x, '#e8c050', 5, base - 10, 8, 2); px5(x, '#8a6a3a', L.W0 - 16, base - 10, 12, 10); px5(x, '#a88a5a', L.W0 - 16, base - 10, 12, 2); },
  forjaR: (x, L) => { const { W0, rT, base, dxc, noite, gT } = L; chamine4(x, 10, rT - 22, 30, '#5a4a44'); for (let i = 0; i < 3; i++) { x.fillStyle = `rgba(200,200,210,${0.5 - i * 0.12})`; x.beginPath(); x.arc(15 + i * 4, rT - 28 - i * 7, 4 + i * 2, 0, 7); x.fill(); }
    const fx = dxc + 20; if (fx + 26 < W0) { px5(x, '#1a0a08', fx, gT + 8, 24, base - gT - 8); x.fillStyle = '#1a0a08'; x.beginPath(); x.ellipse(fx + 12, gT + 8, 12, 5, 0, Math.PI, 0); x.fill(); px5(x, '#ff6a18', fx + 3, base - 9, 18, 7); px5(x, '#ffb040', fx + 6, base - 13, 12, 5); px5(x, '#fff0a0', fx + 9, base - 11, 6, 2); }
    placaPend4(x, dxc - 26, base - 28, (X, Y) => { px5(x, '#3a3a44', X + 1, Y + 2, 8, 2); px5(x, '#3a3a44', X + 3, Y + 4, 4, 3); px5(x, '#3a3a44', X + 2, Y + 7, 6, 1); }); },
  observatorio: (x, L) => { const { W0, rT } = L; const R = Math.round(W0 / 2 - 10); x.fillStyle = '#c8ccd8'; x.beginPath(); x.ellipse(W0 / 2, rT + 10, R, 20, 0, Math.PI, 0); x.fill(); x.fillStyle = '#9aa0b4'; x.beginPath(); x.ellipse(W0 / 2, rT + 10, R, 20, 0, Math.PI, Math.PI * 1.35); x.lineTo(W0 / 2, rT + 10); x.fill();
    for (let i = -2; i <= 2; i++) px5(x, '#8a90a4', Math.round(W0 / 2 + i * R / 3), rT - 6 + Math.abs(i) * 4, 1, 16 - Math.abs(i) * 4); px5(x, '#2a2a40', W0 / 2 - 3, rT - 10, 6, 20);
    x.strokeStyle = '#c89a30'; x.lineWidth = 3; x.beginPath(); x.moveTo(W0 / 2, rT - 2); x.lineTo(W0 / 2 + 16, rT - 16); x.stroke(); x.lineWidth = 1; px5(x, '#e8c050', W0 / 2 + 15, rT - 18, 4, 4); },
  oficina: (x, L) => { const { W0, rT, roofH, base, dxc, noite, gT } = L; for (let i = 0; i < W0 - 20; i += 18) { px5(x, '#2a2a34', 10 + i, rT + 4, 14, roofH - 10); px5(x, noite ? '#ffd890' : '#8ab0c8', 12 + i, rT + 6, 10, roofH - 16); }
    const gx = 22, gy = gT - 8; x.fillStyle = '#a87a20'; x.beginPath(); x.arc(gx, gy, 10, 0, 7); x.fill(); for (let i = 0; i < 8; i++) px5(x, '#a87a20', Math.round(gx + Math.cos(i * 0.785) * 11 - 2), Math.round(gy + Math.sin(i * 0.785) * 11 - 2), 4, 4); x.fillStyle = '#e8c050'; x.beginPath(); x.arc(gx, gy, 7, 0, 7); x.fill(); x.fillStyle = '#5a3a1a'; x.beginPath(); x.arc(gx, gy, 3, 0, 7); x.fill();
    const gw = 40, gx2 = W0 - gw - 10; px5(x, '#2a1a10', gx2 - 2, gT + 4, gw + 4, base - gT - 4); for (let yy = gT + 6; yy < base; yy += 4) { px5(x, '#6a6a72', gx2, yy, gw, 3); px5(x, '#8a8a92', gx2, yy, gw, 1); }
    chamine4(x, W0 - 30, rT - 18, 26, '#6a3a2a'); for (let i = 0; i < 3; i++) { x.fillStyle = `rgba(210,210,220,${0.45 - i * 0.12})`; x.beginPath(); x.arc(W0 - 24 + i * 5, rT - 24 - i * 7, 4 + i * 2, 0, 7); x.fill(); } },
  correio: (x, L) => { const { W0, rT, roofH, base, dxc } = L; relogio4(x, Math.round(W0 / 2), rT + Math.round(roofH / 2), 7);
    px5(x, '#2a3a8a', dxc + 12, base - 14, 8, 14); px5(x, '#3a4aa8', dxc + 12, base - 16, 8, 3); px5(x, '#1a1a1a', dxc + 13, base - 11, 6, 1);
    placaPend4(x, dxc - 28, base - 28, (X, Y) => { x.fillStyle = '#e8a0a0'; x.beginPath(); x.moveTo(X + 1, Y + 7); x.lineTo(X + 5, Y + 1); x.lineTo(X + 9, Y + 7); x.fill(); for (let i = 2; i < 9; i += 2) px5(x, '#a85a5a', X + i, Y + 3 + Math.abs(5 - i) / 2, 1, 4); }); },
  estacao: (x, L) => { const { W0, rT, roofH, base, gT } = L; relogio4(x, Math.round(W0 / 2), rT + Math.round(roofH / 2), 8); px5(x, '#4a3a2a', 0, gT - 2, W0, 4); for (let i = 4; i < W0; i += 20) px5(x, '#3a3a44', i, gT + 2, 2, base - gT - 2); for (let i = 0; i < W0; i += 6) px5(x, '#e8c040', i, gT + 2, 3, 2); },
  alfandega: (x, L) => { const { W0, rT, base, dxc } = L; R4flag(x, W0 - 20, rT - 18, '#2a3a8a', '#e8c040'); px5(x, '#8a6a3a', 6, base - 10, 12, 10); px5(x, '#6a4a2a', 6, base - 6, 12, 1); px5(x, '#8a6a3a', 9, base - 18, 10, 8); },
  taverna: (x, L) => { const { W0, base, dxc } = L; placaPend4(x, dxc + 10, base - 28, (X, Y) => { px5(x, '#c8c0a0', X + 2, Y + 1, 5, 6); px5(x, '#f0e8d0', X + 2, Y, 5, 2); px5(x, '#c8c0a0', X + 7, Y + 2, 2, 3); });
    for (const bx2 of [4, 14]) { px5(x, '#7a4a2a', bx2, base - 10, 9, 10); px5(x, '#4a2a1a', bx2, base - 7, 9, 1); px5(x, '#4a2a1a', bx2, base - 3, 9, 1); px5(x, '#9a6a3a', bx2 + 1, base - 10, 7, 1); } },
  estaleiro: (x, L) => { const { W0, base, gT } = L; px5(x, '#1a1208', 10, gT + 4, W0 - 20, base - gT - 4); x.strokeStyle = '#a8784a'; x.lineWidth = 2; for (let i = 0; i < 5; i++) { const cx = 20 + i * (W0 - 40) / 4; x.beginPath(); x.moveTo(cx, base - 2); x.quadraticCurveTo(cx + 2, base - 16, cx, gT + 10); x.stroke(); } x.beginPath(); x.moveTo(14, base - 4); x.quadraticCurveTo(W0 / 2, base + 2, W0 - 14, base - 6); x.stroke(); x.lineWidth = 1; },
  armazem: (x, L) => { const { W0, rT, base, gT } = L; px5(x, '#4a3a2a', W0 / 2 - 2, rT - 4, 4, 10); px5(x, '#4a3a2a', W0 / 2 - 2, rT - 4, 18, 3); px5(x, '#c8c0a8', W0 / 2 + 13, rT - 1, 1, 14); px5(x, '#8a6a3a', W0 / 2 + 10, rT + 13, 7, 6);
    const dw = 26, dx = Math.round(W0 / 2 - dw / 2); px5(x, '#3a2618', dx - 2, gT + 6, dw + 4, base - gT - 6); for (const s of [0, 1]) { const X = dx + s * dw / 2; px5(x, '#8a5a32', X, gT + 8, dw / 2 - 1, base - gT - 8); x.strokeStyle = '#5a3a1a'; x.beginPath(); x.moveTo(X, gT + 8); x.lineTo(X + dw / 2 - 1, base); x.moveTo(X + dw / 2 - 1, gT + 8); x.lineTo(X, base); x.stroke(); }
    for (const bx2 of [4, W0 - 14]) { px5(x, '#9a6a3a', bx2, base - 9, 10, 9); px5(x, '#6a4a2a', bx2, base - 5, 10, 1); px5(x, '#6a4a2a', bx2 + 4, base - 9, 1, 9); } },
  celeiro: (x, L) => { const { W0, base, gT } = L; const dw = 28, dx = Math.round(W0 / 2 - dw / 2); px5(x, '#f0ece0', dx - 2, gT + 2, dw + 4, base - gT - 2); px5(x, '#8a2a1a', dx, gT + 4, dw, base - gT - 4); x.strokeStyle = '#f0ece0'; x.lineWidth = 2; x.beginPath(); x.moveTo(dx, gT + 4); x.lineTo(dx + dw, base); x.moveTo(dx + dw, gT + 4); x.lineTo(dx, base); x.stroke(); x.lineWidth = 1; px5(x, '#d8c060', dx + 2, gT - 10, dw - 4, 4); },
  casaLanterna: (x, L) => { const { W0, rT, noite } = L; const tx = Math.round(W0 / 2 - 8); px5(x, '#5a5a6a', tx, rT - 20, 16, 24); px5(x, '#3a3a4a', tx - 2, rT - 22, 20, 3); px5(x, noite ? '#f0f8ff' : '#c8d8e8', tx + 3, rT - 16, 10, 12); px5(x, noite ? '#ffffff' : '#e0ecf4', tx + 6, rT - 13, 4, 6);
    x.fillStyle = '#3a3a4a'; x.beginPath(); x.moveTo(tx - 3, rT - 21); x.lineTo(tx + 8, rT - 30); x.lineTo(tx + 19, rT - 21); x.fill(); R4flag(x, W0 - 20, rT - 14, '#e8c060', '#f8f0d8'); },
  banhos: (x, L) => { const { W0, rT } = L; x.fillStyle = '#5a9aa8'; x.beginPath(); x.ellipse(W0 / 2, rT + 8, 20, 14, 0, Math.PI, 0); x.fill(); x.fillStyle = '#7ab8c4'; x.beginPath(); x.ellipse(W0 / 2 - 4, rT + 6, 10, 8, 0, Math.PI, 0); x.fill();
    for (let i = 0; i < 4; i++) { x.fillStyle = `rgba(240,244,250,${0.55 - i * 0.1})`; x.beginPath(); x.arc(W0 / 2 - 10 + i * 7, rT - 8 - (i % 2) * 6 - i * 2, 4 + i, 0, 7); x.fill(); } },
  embaixada: (x, L) => { const { W0, rT, gT, base, p } = L; const B = BAND4[p.flag] || ['#e8c060', '#2a1a2a']; colunas4(x, (L.dxc || W0 / 2) - 18, gT - 2, 36, base - gT + 2, 2, '#f4f0e8'); R4flag(x, W0 - 20, rT - 18, B[0], B[1]); if (W0 > 100) R4flag(x, 6, rT - 18, B[0], B[1]); },
  capela: (x, L) => { const { W0, rT, gT, noite } = L; const tx = Math.round(W0 / 2 - 9); px5(x, '#d8d4cc', tx, rT - 26, 18, 32); for (let yy = rT - 26; yy < rT + 6; yy += 5) px5(x, '#c0bcb4', tx, yy, 18, 1);
    px5(x, '#2a2a34', tx + 5, rT - 22, 8, 10); px5(x, '#c8a040', tx + 6, rT - 19, 6, 6); x.fillStyle = '#5a5a7a'; x.beginPath(); x.moveTo(tx - 3, rT - 25); x.lineTo(tx + 9, rT - 44); x.lineTo(tx + 21, rT - 25); x.fill();
    px5(x, '#f0ece4', tx + 8, rT - 52, 2, 9); px5(x, '#f0ece4', tx + 5, rT - 49, 8, 2);
    const cx = Math.round(W0 / 2), cy = gT - 12; x.fillStyle = '#4a4a5a'; x.beginPath(); x.arc(cx, cy, 8, 0, 7); x.fill(); for (let i = 0; i < 8; i++) { x.fillStyle = ['#8ab8e8', '#e8c060', '#e86a8a', '#8ae8b8'][i % 4]; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, 6.5, i * 0.785, (i + 1) * 0.785); x.fill(); } px5(x, noite ? '#fff0c0' : '#f0f0f8', cx - 1, cy - 1, 2, 2); },
  estalagem: (x, L) => { const { W0, base, dxc, uT } = L; placaPend4(x, dxc + 10, base - 28, (X, Y) => { px5(x, '#2a2a40', X + 2, Y + 3, 6, 4); px5(x, '#e8c050', X + 4, Y + 1, 2, 3); });
    px5(x, '#5a3a20', 8, uT + 26 + 20, W0 - 16, 3); for (let i = 0; i < W0 - 16; i += 4) px5(x, '#7a5030', 8 + i, uT + 26 + 14, 2, 7); px5(x, '#7a5030', 8, uT + 26 + 13, W0 - 16, 2); },
  loja: (x, L) => { const { dxc, base, p } = L; placaPend4(x, dxc + 10, base - 28, (X, Y) => { px5(x, p.cor || '#c84a4a', X + 2, Y + 2, 6, 4); px5(x, '#f0ece0', X + 3, Y + 3, 4, 2); }); },
  sobrado: (x, L) => casaExtra4(x, L), sobradoA: (x, L) => casaExtra4(x, L), sobradoB: (x, L) => casaExtra4(x, L)
};
function R4flag(x, X, Y, c1, c2) { px5(x, '#4a3a2a', X, Y, 2, 26); px5(x, c1, X + 2, Y + 1, 14, 9); px5(x, c2, X + 6, Y + 3, 6, 5); px5(x, sombra5(c1, 0.7), X + 2, Y + 9, 14, 1); }
function casaExtra4(x, L) {   // casa de morador: varal, gato na janela, vaso, bicicleta... um detalhe por casa
  const { W0, base, p, uT, noite } = L, v = hash4(p.x * 3, p.y) % 4;
  if (v === 0) { px5(x, '#4a8a3a', 4, base - 8, 8, 6); px5(x, '#b8603a', 5, base - 4, 6, 4); px5(x, '#e86a8a', 6, base - 10, 2, 2); px5(x, '#f0d040', 9, base - 9, 2, 2); }
  else if (v === 1) { px5(x, '#8a8a92', W0 - 14, base - 8, 10, 8); px5(x, '#6a6a72', W0 - 14, base - 8, 10, 2); px5(x, '#4a8a3a', W0 - 12, base - 11, 6, 3); }
  else if (v === 2) { const yy = uT + 4; px5(x, '#2a2a30', 2, yy, 1, 1); x.strokeStyle = '#d8d0c0'; x.beginPath(); x.moveTo(2, yy); x.quadraticCurveTo(14, yy + 4, 26, yy); x.stroke(); for (const [a, c] of [[6, '#e86a6a'], [12, '#6a9ae8'], [18, '#f0e8d8']]) px5(x, c, a, yy + 2, 4, 5); }
  else { px5(x, '#2a1a10', W0 - 16, base - 10, 2, 10); px5(x, '#2a1a10', W0 - 8, base - 10, 2, 10); px5(x, '#6a4a2a', W0 - 17, base - 11, 11, 2); px5(x, noite ? '#ffd070' : '#7a7a82', W0 - 13, base - 14, 3, 3); }
}

// ---------- ligar ----------
{ const _pa4b = predioArt12; predioArt12 = function (p, noite) {
  if (p && p.e === 'casaBau' && typeof casaBauArt6 === 'function') { const k = 'pr4casaBau' + (noite ? 'N' : ''); if (A3[k]) return A3[k]; const o = { k: 'barracao', x: p.x, y: p.y, w: p.w, h: p.h }; const c = casaBauArt6(o, noite); janela5.reg = null; return A3[k] = c; }
  if (!p || !EST4[p.e] || !(typeof ehReino4 === 'function' && (ehReino4(CID12.d) || (CID12.d && CID12.d.tema === 'vilas')))) return _pa4b.apply(this, arguments);
  const k = 'pr4f' + p.e + p.x + 'x' + p.y + (noite ? 'N' : ''); if (A3[k]) return A3[k];
  try { return A3[k] = fachada4(p, noite); } catch (e) { console.error('fachada4', p.e, e); return _pa4b.apply(this, arguments); } }; }
