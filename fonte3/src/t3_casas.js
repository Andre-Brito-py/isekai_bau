// ================= CASAS COM MAIS CUIDADO (pedido do usuário: "as aparências das casas estão simples demais") ===========
// Cada casa: fundação de pedra, parede num de 5 ESTILOS (enxaimel, tábua vertical, pedra+reboco, ripa pintada, taipa caiada),
// TELHADO de telhas em fileiras (cumeeira, beiral com sombra, musgo), CHAMINÉ de tijolo com fumaça, JANELAS com veneziana,
// floreira e luz quente de noite (silhueta lá dentro), PORTA com batente, dobradiça e degrau, o NÚMERO pintado pelo Juvenal
// (todo 7 torto), e um detalhe de vida por casa (lampião de parede, lenha, barril, trepadeira, vaso, banquinho, gato de
// barro). O barracão vira um galpão de toras com varanda; a cozinha do Afonso, uma casa de pedra com forno de barro.

const ESTILO5 = [
  { parede: 'enxaimel', reboco: '#e8dcc0', viga: '#5a3a22', telha: '#a8482e', veneziana: '#3a6a4a', vida: 'lenha' },
  { parede: 'tabua', madeira: '#9a6a42', telha: '#5a5a6a', veneziana: '#8a3a2a', vida: 'barril' },
  { parede: 'pedra', reboco: '#d8ccb0', pedra: '#8a8478', telha: '#7a4a2a', veneziana: '#2a4a7a', vida: 'trepadeira' },
  { parede: 'ripa', ripa: '#6a8aa8', telha: '#8a3a2a', veneziana: '#e8d8b0', vida: 'vaso' },
  { parede: 'taipa', reboco: '#f0e8d8', viga: '#7a5a3a', telha: '#b85a3a', veneziana: '#4a7a8a', vida: 'banco' },
  { parede: 'tabua', madeira: '#7a5a3a', telha: '#4a5a3a', veneziana: '#c8a040', vida: 'lampiao' },
  { parede: 'enxaimel', reboco: '#f4ecd0', viga: '#4a2a1a', telha: '#c86a3a', veneziana: '#a83a3a', vida: 'lampiao' },   // pastelaria
  { parede: 'ripa', ripa: '#c8b070', telha: '#3a5a4a', veneziana: '#2a4a3a', vida: 'banco' },                            // escola
  { parede: 'pedra', reboco: '#e0d0e8', pedra: '#7a7088', telha: '#4a3a5a', veneziana: '#6a3a6a', vida: 'lampiao' },     // loja da Madame Pavio
  { parede: 'taipa', reboco: '#e8eef4', viga: '#5a6a7a', telha: '#5a6a8a', veneziana: '#3a4a6a', vida: 'vaso' }          // cartório da Ofélia
];
const px5 = (x, c, X, Y, w = 1, h = 1) => { x.fillStyle = c; x.fillRect(X, Y, w, h); };
function sombra5(c, f) { const n = parseInt(c.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, k = v => Math.max(0, Math.min(255, Math.round(v * f))); return '#' + ((1 << 24) + (k(r) << 16) + (k(g) << 8) + k(b)).toString(16).slice(1); }
function telhado5(x, x0, y0, w, h, cor, musgo) {
  // beiral e telhas em fileiras desencontradas, mais escuras embaixo; cumeeira em cima
  for (let r = 0; r < Math.ceil(h / 4); r++) { const yy = y0 + r * 4, ins = Math.max(0, 3 - r), off = r % 2 ? 4 : 0;
    for (let i = -1; i < w / 8 + 1; i++) { const tx = x0 + ins + i * 8 + off; if (tx > x0 + w - ins) break; const tw = Math.min(8, x0 + w - ins - tx); if (tw <= 0) continue; const tint = 0.85 + ((i * 7 + r * 3) % 5) * 0.05;
      px5(x, sombra5(cor, tint * (0.95 - r * 0.02)), Math.max(x0 + ins, tx), yy, tw - 1, 4); px5(x, sombra5(cor, tint * 1.18), Math.max(x0 + ins, tx), yy, tw - 1, 1); px5(x, sombra5(cor, 0.55), tx + tw - 1, yy, 1, 4); }
    px5(x, sombra5(cor, 0.6), x0 + ins, yy + 3, w - ins * 2, 1); }
  px5(x, sombra5(cor, 0.7), x0 + 3, y0 - 2, w - 6, 3); px5(x, sombra5(cor, 1.25), x0 + 3, y0 - 2, w - 6, 1);   // cumeeira
  px5(x, sombra5(cor, 0.45), x0 - 1, y0 + h, w + 2, 2);   // beiral
  if (musgo) for (let i = 0; i < 6; i++) px5(x, i % 2 ? '#5a8a3a' : '#7aaa4a', x0 + 4 + ((i * 23) % (w - 10)), y0 + h - 4 - (i % 3) * 4, 3, 1);
}
function janela5(x, X, Y, noite, venez, flores, w = 10, h = 10) {
  if (janela5.reg) janela5.reg.push([X, Y, w, h]);
  px5(x, '#3a2618', X - 2, Y - 2, w + 4, h + 4); px5(x, '#6a4a2a', X - 1, Y - 1, w + 2, h + 2);
  if (noite) { px5(x, '#ffcf6a', X, Y, w, h); px5(x, '#ffe8a8', X + 1, Y + 1, w - 2, 3); px5(x, 'rgba(90,50,20,0.55)', X + 3, Y + h - 5, 3, 5); px5(x, 'rgba(90,50,20,0.55)', X + 3, Y + h - 7, 2, 2); }
  else { px5(x, '#6a9ac8', X, Y, w, h); px5(x, '#a8d0f0', X + 1, Y + 1, 2, h - 3); px5(x, '#4a7aa8', X, Y + h - 2, w, 2); }
  px5(x, '#3a2618', X + (w >> 1), Y, 1, h); px5(x, '#3a2618', X, Y + (h >> 1), w, 1);
  if (venez) { for (const sx of [X - 6, X + w + 2]) { px5(x, venez, sx, Y - 1, 4, h + 2); for (let yy = Y; yy < Y + h; yy += 2) px5(x, sombra5(venez, 0.7), sx, yy, 4, 1); } }
  px5(x, '#5a3a22', X - 2, Y + h + 2, w + 4, 2);
  if (flores) { px5(x, '#6a4a2a', X - 1, Y + h + 4, w + 2, 3); for (let i = 0; i < w; i += 2) { px5(x, '#4a8a3a', X + i, Y + h + 2, 1, 2); px5(x, ['#e84a6a', '#f0d040', '#e8e8f0', '#c86ae8'][(i + X) % 4], X + i, Y + h + 1, 1, 1); } }
}
function porta5(x, X, Y, h, cor, num, noite) {
  px5(x, '#3a2618', X - 2, Y - 2, 14, h + 2); px5(x, sombra5(cor, 1), X, Y, 10, h);
  for (let i = 2; i < 10; i += 3) px5(x, sombra5(cor, 0.75), X + i, Y, 1, h);
  px5(x, '#2a2a30', X + 1, Y + 3, 3, 1); px5(x, '#2a2a30', X + 1, Y + h - 5, 3, 1); px5(x, '#e8c070', X + 8, Y + (h >> 1), 1, 2);
  if (noite) px5(x, 'rgba(255,200,100,0.6)', X, Y + h - 1, 10, 1);
  px5(x, '#8a8478', X - 3, Y + h, 16, 2); px5(x, '#a8a498', X - 3, Y + h, 16, 1);   // degrau
  if (num != null) { const D = { 1: ['01', '11', '01', '01', '01'], 2: ['11', '01', '11', '10', '11'], 3: ['11', '01', '11', '01', '11'], 4: ['101', '101', '111', '001', '001'], 5: ['11', '10', '11', '01', '11'], 6: ['11', '10', '11', '11', '11'], 7: ['111', '001', '010', '010', '100'], 8: ['11', '11', '00', '11', '11'], 9: ['11', '11', '11', '01', '11'] }[num] || ['1'];
    px5(x, '#f0e8d0', X + 12, Y + 2, 6, 8); D.forEach((row, ry) => [...row].forEach((v, rx) => { if (v === '1') px5(x, num === 7 ? '#c83a2a' : '#2a3a6a', X + 13 + rx + (num === 7 && ry > 2 ? 1 : 0), Y + 3 + ry, 1, 1); })); }
}
function casaArt5(o, noite) {
  janela5.reg = o._jan = [];
  const S = ESTILO5[(o.v || 0) % ESTILO5.length], w = o.w * 16, roofH = 30, h = o.h * 16 + 30, base = h - 4, wallH = base - roofH;
  const c = mk(w, h), x = c.getContext('2d'), wy = base - wallH;   // topo da parede (logo abaixo do beiral)
  // fundação
  for (let i = 0; i < w; i += 6) { px5(x, (i / 6) % 2 ? '#7a7468' : '#8a8478', i, base, 5, 4); px5(x, '#a8a498', i, base, 5, 1); }
  // parede
  if (S.parede === 'enxaimel' || S.parede === 'taipa') { px5(x, S.reboco, 2, wy, w - 4, wallH); for (let i = 0; i < 18; i++) px5(x, sombra5(S.reboco, 0.92), 4 + (i * 37) % (w - 8), wy + 3 + (i * 13) % (wallH - 4), 2, 1);
    if (S.parede === 'enxaimel') { for (const vx of [2, w / 2 - 2, w - 6]) px5(x, S.viga, vx, wy, 4, wallH); px5(x, S.viga, 2, wy, w - 4, 3); const mv = wy + Math.round(wallH / 2) - 2; px5(x, S.viga, 2, mv, w - 4, 2); x.strokeStyle = S.viga; x.lineWidth = 2; x.beginPath(); x.moveTo(6, mv); x.lineTo(w / 2 - 2, wy + 3); x.moveTo(w - 6, mv); x.lineTo(w / 2 + 2, wy + 3); x.moveTo(6, mv + 2); x.lineTo(w / 2 - 2, base - 1); x.moveTo(w - 6, mv + 2); x.lineTo(w / 2 + 2, base - 1); x.stroke(); x.lineWidth = 1; }
    else { px5(x, S.viga, 2, wy, w - 4, 2); px5(x, sombra5(S.reboco, 0.8), 2, base - 3, w - 4, 3); } }
  else if (S.parede === 'tabua') { for (let i = 2; i < w - 2; i += 4) { px5(x, sombra5(S.madeira, 0.9 + ((i * 5) % 3) * 0.06), i, wy, 4, wallH); px5(x, sombra5(S.madeira, 0.6), i + 3, wy, 1, wallH); if ((i * 7) % 5 === 0) px5(x, sombra5(S.madeira, 0.55), i + 1, wy + 8 + (i % 13), 2, 1); } }
  else if (S.parede === 'pedra') { px5(x, S.reboco, 2, wy, w - 4, wallH); for (let r = 0; r < 3; r++) for (let i = 0; i < w; i += 7) { const sx = i + (r % 2) * 3; px5(x, sombra5(S.pedra, 0.9 + ((i + r) % 3) * 0.08), Math.max(2, sx), base - 4 - (r + 1) * 4, Math.min(6, w - 2 - sx), 3); } }
  else if (S.parede === 'ripa') { for (let yy = wy; yy < base; yy += 3) { px5(x, S.ripa, 2, yy, w - 4, 3); px5(x, sombra5(S.ripa, 1.15), 2, yy, w - 4, 1); px5(x, sombra5(S.ripa, 0.7), 2, yy + 2, w - 4, 1); } px5(x, '#f0ece0', 2, wy, 2, wallH); px5(x, '#f0ece0', w - 4, wy, 2, wallH); }
  px5(x, 'rgba(0,0,0,0.25)', 2, wy, w - 4, 3);   // sombra do beiral
  // telhado + chaminé
  const chx = (o.v || 0) % 2 ? w - 16 : 8; px5(x, '#8a4a32', chx, 2, 8, 14); for (let yy = 4; yy < 16; yy += 3) px5(x, '#6a3a26', chx, yy, 8, 1); px5(x, '#5a5a60', chx - 1, 1, 10, 2);
  telhado5(x, 0, 4, w, roofH - 4, S.telha, (o.v || 0) % 3 === 2);
  o._cham = [chx + 4, 1];
  // porta, janelas, número
  const portaX = Math.round(((o.porta ? o.porta[0] : o.x + 1) - o.x) * 16 + 3), ph = 17;
  porta5(x, portaX, base - ph, ph, S.parede === 'tabua' ? '#6a4228' : '#7a4a2a', (o.v || 0) + 1, noite);
  const janX = portaX < w / 2 ? w - 20 : 8; janela5(x, janX, wy + 10, noite, S.veneziana, true);
  if (w >= 64) janela5(x, portaX < w / 2 ? janX - 18 : janX + 18, wy + 4, noite, null, false, 8, 7);
  // vida
  const v = S.vida;
  if (v === 'lenha') { const lx = portaX < w / 2 ? w - 12 : 2; for (let r = 0; r < 3; r++) for (let i = 0; i < 3 - r; i++) { px5(x, '#7a5030', lx + i * 3 + r, base - 4 - r * 3, 3, 3); px5(x, '#c8a070', lx + i * 3 + r + 1, base - 3 - r * 3, 1, 1); } }
  if (v === 'barril') { const bx_ = portaX < w / 2 ? w - 11 : 3; px5(x, '#7a5030', bx_, base - 9, 7, 9); px5(x, '#3a3a40', bx_, base - 7, 7, 1); px5(x, '#3a3a40', bx_, base - 3, 7, 1); px5(x, '#9a6a42', bx_ + 1, base - 9, 2, 9); }
  if (v === 'trepadeira') { for (let i = 0; i < 26; i++) { const tx = (portaX < w / 2 ? w - 6 : 3) + Math.round(Math.sin(i / 3) * 2), ty = base - 2 - i; px5(x, i % 3 ? '#4a8a3a' : '#6aaa4a', tx, ty, 2, 1); if (i % 5 === 0) px5(x, '#e86a8a', tx + 2, ty, 1, 1); } }
  if (v === 'vaso') { for (const vx of [portaX - 8, portaX + 14]) { if (vx < 1 || vx > w - 7) continue; px5(x, '#b8603a', vx, base - 5, 5, 5); px5(x, '#4a8a3a', vx - 1, base - 9, 7, 4); px5(x, '#f0d040', vx + 2, base - 10, 1, 1); } }
  if (v === 'banco') { const bx_ = portaX < w / 2 ? w - 18 : 4; px5(x, '#7a5030', bx_, base - 5, 13, 2); px5(x, '#5a3a20', bx_ + 1, base - 3, 1, 3); px5(x, '#5a3a20', bx_ + 11, base - 3, 1, 3); }
  if (v === 'lampiao') { const lx = portaX + 14; px5(x, '#2a2a30', lx, base - ph - 4, 5, 1); px5(x, '#2a2a30', lx + 1, base - ph - 3, 3, 5); px5(x, noite ? '#ffd070' : '#a8a070', lx + 2, base - ph - 2, 1, 3); }
  // placas da Rua do 31 (pendurada num braço de ferro)
  if (o.placa) { const sx = portaX + 13, sy = base - ph - 13; px5(x, '#2a2a30', sx, sy, 10, 1); px5(x, '#2a2a30', sx + 1, sy + 1, 1, 2); px5(x, '#2a2a30', sx + 8, sy + 1, 1, 2); px5(x, '#5a3a1a', sx - 1, sy + 3, 13, 9); px5(x, '#e8d8b0', sx, sy + 4, 11, 7);
    if (o.placa === 'pastel') { x.fillStyle = '#e8a040'; x.beginPath(); x.ellipse(sx + 5.5, sy + 8, 4.5, 2, 0, 3.14, 6.28); x.fill(); px5(x, '#c8802a', sx + 1, sy + 8, 9, 1); }
    if (o.placa === 'escola') { px5(x, '#2a4a3a', sx + 1, sy + 5, 9, 5); px5(x, '#ffffff', sx + 2, sy + 7, 2, 1); px5(x, '#ffffff', sx + 6, sy + 6, 1, 3); px5(x, '#ffffff', sx + 5, sy + 7, 3, 1); px5(x, '#c8a050', w / 2 - 2, 0, 4, 4); }
    if (o.placa === 'velas') for (let i = 0; i < 3; i++) { px5(x, '#f0e8d8', sx + 2 + i * 3, sy + 6, 2, 4); px5(x, '#ffb040', sx + 2 + i * 3, sy + 5, 2, 1); }
    if (o.placa === 'cartorio') { px5(x, '#f4f0e4', sx + 2, sy + 5, 6, 5); px5(x, '#3a4a8a', sx + 8, sy + 4, 1, 5); } }
  return c;
}
function barracaoArt5(o, noite) {   // galpão de toras com varanda, telhado de palha grossa, duas janelas, porta dupla
  janela5.reg = o._jan = [];
  const w = o.w * 16, h = o.h * 16 + 34, base = h - 4, wy = 43, c = mk(w, h), x = c.getContext('2d');
  for (let i = 0; i < w; i += 7) { px5(x, (i / 7) % 2 ? '#7a7468' : '#8a8478', i, base, 6, 4); px5(x, '#a8a498', i, base, 6, 1); }
  for (let yy = wy; yy < base; yy += 5) { px5(x, '#7a5030', 2, yy, w - 4, 5); px5(x, '#9a6a42', 2, yy + 1, w - 4, 1); px5(x, '#4a2a18', 2, yy + 4, w - 4, 1); px5(x, '#c8a070', 0, yy + 1, 3, 3); px5(x, '#c8a070', w - 3, yy + 1, 3, 3); }
  // telhado de palha
  for (let r = 0; r < 9; r++) { const yy = 6 + r * 4, ins = Math.max(0, 8 - r * 2); px5(x, r % 2 ? '#c8a060' : '#b89050', ins, yy, w - ins * 2, 4); for (let i = ins; i < w - ins; i += 3) px5(x, '#8a6a32', i + (r % 2), yy + 3, 1, 1); }
  px5(x, '#8a6a32', 6, 4, w - 12, 3); px5(x, '#5a4020', -1, 42, w + 2, 2);
  px5(x, 'rgba(0,0,0,0.3)', 2, wy, w - 4, 3);
  // chaminé de pedra
  px5(x, '#7a7468', w - 24, 0, 9, 16); for (let yy = 2; yy < 16; yy += 3) px5(x, '#5a564e', w - 24, yy, 9, 1); o._cham = [w - 20, 0];
  // varanda: postes e sombra
  px5(x, 'rgba(0,0,0,0.18)', 10, base - 22, w - 20, 22); for (const vx of [10, w / 2 - 14, w / 2 + 12, w - 13]) px5(x, '#5a3a20', vx, wy + 2, 3, base - wy - 2);
  const portaX = Math.round(((o.porta ? o.porta[0] : o.x + 3) - o.x) * 16 - 2);
  px5(x, '#3a2618', portaX - 2, base - 22, 24, 22); for (const dx of [0, 11]) { px5(x, '#6a4228', portaX + dx, base - 20, 9, 20); for (let i = 2; i < 9; i += 3) px5(x, '#4a2a18', portaX + dx + i, base - 20, 1, 20); px5(x, '#2a2a30', portaX + dx, base - 15, 9, 1); px5(x, '#2a2a30', portaX + dx, base - 6, 9, 1); }
  px5(x, noite ? 'rgba(255,200,100,0.6)' : '#2a1a10', portaX + 9, base - 20, 2, 20);
  janela5(x, 22, wy + 16, noite, '#3a6a4a', true, 12, 10); janela5(x, w - 34, wy + 16, noite, '#3a6a4a', true, 12, 10); janela5(x, 36, wy + 4, noite, null, false, 8, 6); janela5(x, w - 44, wy + 4, noite, null, false, 8, 6);
  // banco e lenha
  px5(x, '#7a5030', w - 30, base - 5, 14, 2); px5(x, '#5a3a20', w - 29, base - 3, 1, 3); px5(x, '#5a3a20', w - 18, base - 3, 1, 3);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) { px5(x, '#7a5030', 4 + i * 3 + r, base - 4 - r * 3, 3, 3); px5(x, '#c8a070', 5 + i * 3 + r, base - 3 - r * 3, 1, 1); }
  // placa "BARRACÃO" e o baú desenhado a giz
  px5(x, '#5a3a1a', portaX - 4, wy + 3, 28, 7); px5(x, '#e8d8b0', portaX - 3, wy + 4, 26, 5); px5(x, '#7a4a2a', portaX + 4, wy + 5, 10, 3); px5(x, '#e8c070', portaX + 8, wy + 6, 2, 1);
  return c;
}
function cozinhaArt5(o, noite) {   // casa de pedra do Afonso, chaminé larga, forno de barro do lado de fora
  janela5.reg = o._jan = [];
  const w = o.w * 16, h = o.h * 16 + 30, base = h - 4, wy = 30, c = mk(w, h), x = c.getContext('2d');
  for (let r = 0; r < Math.ceil((base - wy) / 4); r++) for (let i = 0; i < w; i += 8) { const sx = i + (r % 2) * 4; px5(x, sombra5('#a89a88', 0.85 + ((i + r * 3) % 4) * 0.07), Math.max(2, sx), wy + r * 4, Math.min(7, w - 2 - sx), 3); }
  px5(x, 'rgba(0,0,0,0.25)', 2, wy, w - 4, 3);
  px5(x, '#6a6a72', w - 18, 0, 12, 18); for (let yy = 2; yy < 18; yy += 3) px5(x, '#4a4a52', w - 18, yy, 12, 1); o._cham = [w - 12, 0];
  telhado5(x, 0, 5, w, 24, '#8a3a2a', true);
  const portaX = Math.round(((o.porta ? o.porta[0] : o.x + 2) - o.x) * 16 + 3); porta5(x, portaX, base - 17, 17, '#7a4a2a', null, noite);
  janela5(x, 8, wy + 12, noite, '#c8a040', true); janela5(x, 30, wy + 6, noite, null, false, 8, 7);
  // forno de barro (cúpula) com boca acesa
  const fx = w - 22; x.fillStyle = '#a86a42'; x.beginPath(); x.ellipse(fx + 9, base - 2, 10, 12, 0, 3.14, 6.28); x.fill(); px5(x, '#c8885a', fx + 3, base - 12, 4, 2); px5(x, '#2a1a10', fx + 5, base - 7, 8, 6); px5(x, noite ? '#ff9a40' : '#e8602a', fx + 6, base - 5, 6, 4);
  // placa de colher e panela
  px5(x, '#5a3a1a', portaX + 13, base - 26, 10, 8); px5(x, '#e8d8b0', portaX + 14, base - 25, 8, 6); px5(x, '#5a5a60', portaX + 15, base - 23, 5, 3); px5(x, '#5a5a60', portaX + 20, base - 24, 1, 2);
  return c;
}
{ const _vaC = vmArt; vmArt = function (o, noite) {
  const k = 'c5' + o.k + (o.v || 0) + (o.placa || '') + (noite ? 'n' : '') + o.w + 'x' + o.h + (o.porta ? o.porta[0] - o.x : '');
  if (o.k === 'casa') return A3[k] || (A3[k] = casaArt5(o, noite));
  if (o.k === 'barracao') return A3[k] || (A3[k] = barracaoArt5(o, noite));
  if (o.k === 'cozinha') return A3[k] || (A3[k] = cozinhaArt5(o, noite));
  return _vaC.apply(this, arguments);
}; }
// fumaça das chaminés das casas (de manhã cedo e ao entardecer: tem gente cozinhando)
{ const _vdC = vmDesenha; vmDesenha = function (t) {
  const h = H5(), cozinhando = (h >= 6 && h < 9) || (h >= 17 && h < 21);
  if (cozinhando && t % 16 === 0 && VMG.objs) for (const o of VMG.objs) if (o.k === 'casa' && o._cham && (hash(o.x, o.y, Math.floor(t / 300)) % 3)) { const c = vmArt(o, false); VM.part.push({ x: o.x * 16 + o._cham[0], y: (o.y + o.h) * 16 - c.height + o._cham[1], vx: 0.08 + Math.random() * 0.1, vy: -0.25, life: 80, c: 'rgba(215,215,225,0.45)', s: 2, leve: true }); }
  const r = _vdC.apply(this, arguments);
  const f = fase3(); if ((f === 'noite' || f === 'madrugada' || f === 'entardecer') && VMG.objs) { const [cx, cy] = VM.cam, a = f === 'entardecer' ? 0.35 : 0.8;
    for (const o of VMG.objs) { if (!o._jan || !['casa', 'barracao', 'cozinha'].includes(o.k)) continue; const c = vmArt(o, true), ox = o.x * 16 - cx, oy = (o.y + o.h) * 16 - c.height - cy; if (ox > W || ox + c.width < 0 || oy > H || oy + c.height < 0) continue;
      for (const [X, Y, w, h] of o._jan) { bx.globalAlpha = a; bx.fillStyle = '#ffcf6a'; bx.fillRect(ox + X, oy + Y, w, h); bx.fillStyle = '#ffe8a8'; bx.fillRect(ox + X + 1, oy + Y + 1, w - 2, 2); bx.fillStyle = '#3a2618'; bx.fillRect(ox + X + (w >> 1), oy + Y, 1, h); bx.fillRect(ox + X, oy + Y + (h >> 1), w, 1); bx.globalAlpha = 1; luz3(ox + X + w / 2, oy + Y + h / 2, 16, '#ffb050', 0.12 * a); } } }
  return r;
}; }
