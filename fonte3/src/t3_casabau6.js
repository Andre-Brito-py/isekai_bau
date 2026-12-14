// ================= A CASA DO BAÚ (pedido do usuário: "trabalhe bem na casa do baú, já que ele é o líder do lugar, e o
// pessoal é muito leal e grato, criam uma boa casa para ele, e a Lume vive lá com nosso protagonista") =================
// O vale, em segredo, transforma o velho barracão num SOLAR de dois andares: térreo de pedra com a PORTA EM FORMA DE BOCA
// DE BAÚ (dentes de madeira entalhados pelo Zacarias), duas janelinhas redondas acima da porta que acendem à noite como os
// OLHOS do baú, andar de cima em enxaimel com a VARANDA e a JANELA DE ESTRELA do quarto da Lume (brilha com a chama dela),
// telhado vermelho, TORRINHA com o CATA-VENTO EM FORMA DE BAÚ e a BANDEIRA do vale (tampa com dentes) que balança com o
// vento, chaminé, jardim com as flores do Musgo, o número 1 do Juvenal ("o único número reto que eu pintei na vida").
// DENTRO: sala com lareira, a CAMA-TAMPA do baú, a CAMA DE ESTRELAS da Lume, a mesa com duas cadeiras, o quadro do Juvenal,
// e a ESTANTE DAS LEMBRANÇAS (troféus que aparecem conforme a história: casca do ovo, presa do Kaarvo, dente do Ardósia,
// bússola do Almirante, engrenagem-mestra...). Descansar, falar com a Lume (falas de casa), ver as lembranças, salvar.

const casaBau6 = () => !!G.flags.casaBau6 || !!(typeof VM !== 'undefined' && VM.cut6);
{ const _vc6 = vmConstruir; vmConstruir = function () { _vc6.apply(this, arguments); if (casaBau6()) { const o = VMG.objs.find(q => q.k === 'barracao'); if (o) { o.casaBau = true; o.nome = 'Casa do Baú'; } } }; }
{ const _vs6 = vmAssinatura; vmAssinatura = function () { return _vs6.apply(this, arguments) + (casaBau6() ? '|cb' : ''); }; }

function casaBauArt6(o, noite) {
  const w = o.w * 16, h = o.h * 16 + 80, base = h - 4, c = mk(w, h), x = c.getContext('2d');
  janela5.reg = o._jan = [];
  // fundação
  for (let i = 0; i < w; i += 7) { px5(x, (i / 7) % 2 ? '#6a6458' : '#7a7468', i, base, 6, 4); px5(x, '#9a968a', i, base, 6, 1); }
  // TÉRREO de pedra (34 px)
  const t0 = base - 36;
  for (let r = 0; r < 9; r++) for (let i = 0; i < w; i += 9) { const sx = i + (r % 2) * 4; px5(x, sombra5('#9a9080', 0.82 + ((i * 3 + r * 7) % 5) * 0.05), Math.max(2, sx), t0 + r * 4, Math.min(8, w - 2 - sx), 3); }
  // ANDAR DE CIMA em enxaimel (34 px)
  const s0 = t0 - 32;
  px5(x, '#efe4c8', 4, s0, w - 8, 32); for (let i = 0; i < 30; i++) px5(x, '#e2d6b8', 6 + (i * 41) % (w - 12), s0 + 2 + (i * 17) % 28, 2, 1);
  const V = '#4a2a1a'; px5(x, V, 4, s0, w - 8, 3); px5(x, V, 4, s0 + 29, w - 8, 3); for (const vx of [4, 30, w / 2 - 2, w - 34, w - 8]) px5(x, V, vx, s0, 4, 32);
  x.strokeStyle = V; x.lineWidth = 2; x.beginPath(); for (const [a, b] of [[8, 30], [w - 30, w - 8]]) { x.moveTo(a, s0 + 29); x.lineTo(b, s0 + 3); x.moveTo(a, s0 + 3); x.lineTo(b, s0 + 29); } x.stroke(); x.lineWidth = 1;
  px5(x, 'rgba(0,0,0,0.22)', 4, s0, w - 8, 3); px5(x, 'rgba(0,0,0,0.25)', 2, t0, w - 4, 2);   // sombras de beiral e do andar
  // TELHADO
  const r0 = s0 - 34; telhado5(x, -2, r0 + 4, w + 4, 30, '#9a2e24', true);
  // chaminé
  px5(x, '#8a4a32', w - 30, r0 - 8, 10, 22); for (let yy = r0 - 6; yy < r0 + 14; yy += 3) px5(x, '#6a3a26', w - 30, yy, 10, 1); px5(x, '#5a5a60', w - 31, r0 - 9, 12, 2); o._cham6 = [w - 25, r0 - 9];
  // TORRINHA com telhado cônico (à esquerda) + cata-vento de baú
  const tx = 6, tw = 26, tt = r0 - 6;
  for (let yy = tt; yy < s0 + 32; yy += 4) for (let i = 0; i < tw; i += 7) px5(x, sombra5('#8a8274', 0.85 + ((i + yy) % 3) * 0.06), tx + i + ((yy / 4) % 2) * 3, yy, Math.min(6, tw - i - ((yy / 4) % 2) * 3), 3);
  x.fillStyle = '#6a2a22'; x.beginPath(); x.moveTo(tx - 4, tt + 2); x.lineTo(tx + tw / 2, tt - 30); x.lineTo(tx + tw + 4, tt + 2); x.fill();
  x.fillStyle = '#8a3a2a'; x.beginPath(); x.moveTo(tx + tw / 2, tt - 30); x.lineTo(tx + tw + 4, tt + 2); x.lineTo(tx + tw / 2 + 3, tt + 2); x.fill();
  for (let i = 0; i < 5; i++) px5(x, '#4a1a14', tx - 2 + i * 6, tt - 2 - i * 0, 4, 1);
  janela5(x, tx + 8, tt + 10, noite, null, false, 9, 11);
  px5(x, '#2a2a30', tx + tw / 2, tt - 40, 1, 11);   // haste do cata-vento
  px5(x, '#c89a30', tx + tw / 2 - 4, tt - 44, 9, 5); px5(x, '#e8c050', tx + tw / 2 - 4, tt - 44, 9, 2); px5(x, '#2a2a30', tx + tw / 2 - 1, tt - 41, 2, 1); px5(x, '#ffffff', tx + tw / 2 - 3, tt - 40, 1, 1); px5(x, '#ffffff', tx + tw / 2 + 2, tt - 40, 1, 1);   // o baúzinho de latão
  o._mastro6 = [tx + tw / 2, tt - 30];
  // ANDAR DE CIMA: janelas + a JANELA DE ESTRELA da Lume + varanda
  janela5(x, 38, s0 + 8, noite, '#3a6a4a', true, 10, 10); janela5(x, w - 48, s0 + 8, noite, '#3a6a4a', true, 10, 10);
  const ex = w / 2 + 14, ey = s0 + 13; x.fillStyle = '#4a2a1a'; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 4 : 9; x.lineTo(ex + Math.cos(a) * (r + 1.5), ey + Math.sin(a) * (r + 1.5)); } x.fill();
  x.fillStyle = noite ? '#ffd890' : '#8ab8e0'; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 3.4 : 8; x.lineTo(ex + Math.cos(a) * r, ey + Math.sin(a) * r); } x.fill();
  o._estrela6 = [ex, ey];
  // varanda
  px5(x, '#5a3a20', w / 2 - 26, s0 + 26, 52, 3); for (let i = 0; i < 52; i += 4) px5(x, '#7a5030', w / 2 - 26 + i, s0 + 20, 2, 7); px5(x, '#7a5030', w / 2 - 26, s0 + 19, 52, 2);
  for (const vx of [w / 2 - 24, w / 2 + 18]) { px5(x, '#b8603a', vx, s0 + 15, 6, 5); px5(x, '#4a8a3a', vx - 1, s0 + 11, 8, 4); px5(x, '#e86a8a', vx + 1, s0 + 10, 1, 1); px5(x, '#f0d040', vx + 4, s0 + 11, 1, 1); }
  // TÉRREO: a porta-boca de baú
  const dx = 44, dw = 32, dy = base - 24;
  px5(x, '#3a2618', dx - 3, dy - 2, dw + 6, 26); x.fillStyle = '#3a2618'; x.beginPath(); x.ellipse(dx + dw / 2, dy, dw / 2 + 3, 9, 0, Math.PI, 0); x.fill();
  px5(x, '#6a3a20', dx, dy, dw, 24); x.fillStyle = '#6a3a20'; x.beginPath(); x.ellipse(dx + dw / 2, dy, dw / 2, 7, 0, Math.PI, 0); x.fill();
  for (let i = 3; i < dw; i += 4) px5(x, '#4a2a14', dx + i, dy - 4, 1, 28);
  px5(x, '#2a1a10', dx + dw / 2, dy - 6, 1, 30);
  for (let i = 0; i < 7; i++) { const a = Math.PI + (i + 0.5) / 7 * Math.PI, rx = dx + dw / 2 + Math.cos(a) * (dw / 2 + 1), ry = dy + Math.sin(a) * 8; x.fillStyle = '#f4ecd8'; x.beginPath(); x.moveTo(rx - 2, ry); x.lineTo(rx + 2, ry); x.lineTo(rx + (rx < dx + dw / 2 ? 1 : -1) * 0.5, ry + 4); x.fill(); }   // dentes no arco
  for (const ix of [dx + 4, dx + dw - 6]) { x.fillStyle = '#f4ecd8'; x.beginPath(); x.moveTo(ix - 1, base - 1); x.lineTo(ix + 3, base - 1); x.lineTo(ix + 1, base - 5); x.fill(); }   // presas de baixo
  px5(x, '#c89a30', dx + dw / 2 - 3, dy + 8, 6, 7); px5(x, '#2a1a10', dx + dw / 2 - 1, dy + 10, 2, 3);   // a fechadura (maçaneta)
  // os "olhos" da casa: duas janelinhas redondas acima da porta
  for (const ox of [dx + 6, dx + dw - 6]) { x.fillStyle = '#3a2618'; x.beginPath(); x.arc(ox, dy - 14, 5, 0, 7); x.fill(); x.fillStyle = noite ? '#ff5a3a' : '#7aa0c8'; x.beginPath(); x.arc(ox, dy - 14, 3.5, 0, 7); x.fill(); if (noite) { px5(x, '#ffd0a0', ox - 1, dy - 16, 1, 1); } }
  // placa com o baú entalhado e o número 1
  px5(x, '#5a3a1a', dx + 6, dy - 30, 20, 9); px5(x, '#c8a070', dx + 7, dy - 29, 18, 7); px5(x, '#7a3a2a', dx + 10, dy - 27, 8, 4); px5(x, '#e8c050', dx + 13, dy - 26, 2, 1); px5(x, '#2a3a6a', dx + 21, dy - 28, 1, 5);
  // janelas do térreo
  janela5(x, 14, t0 + 12, noite, '#3a6a4a', true, 11, 11); janela5(x, w - 28, t0 + 12, noite, '#3a6a4a', true, 11, 11);
  // lampiões dos dois lados da porta (presente do Osvaldo)
  for (const lx of [dx - 9, dx + dw + 5]) { px5(x, '#2a2a30', lx, dy - 6, 5, 1); px5(x, '#2a2a30', lx + 1, dy - 5, 3, 6); px5(x, noite ? '#ffd070' : '#a8a070', lx + 2, dy - 4, 1, 4); }
  // jardim
  for (const [gx, gw] of [[2, 30], [w - 32, 30]]) { px5(x, '#5a3a22', gx, base - 3, gw, 3); for (let i = 0; i < gw; i += 3) { px5(x, '#4a8a3a', gx + i, base - 6, 2, 3); px5(x, ['#e84a6a', '#f0d040', '#e8e8f0', '#a86ae8', '#4a8ae8'][(i / 3 + gx) % 5], gx + i, base - 7, 1, 1); } }
  return c;
}
{ const _vaB = vmArt; vmArt = function (o, noite) { if (o.k === 'barracao' && casaBau6()) { const k = 'cb6' + (noite ? 'n' : ''); return A3[k] || (A3[k] = casaBauArt6(o, noite)); } return _vaB.apply(this, arguments); }; }
// bandeira que balança, fumaça, a estrela da Lume acesa, os olhos da casa, janelas brilhando
{ const _vdB = vmDesenha; vmDesenha = function (t) {
  const r = _vdB.apply(this, arguments);
  const o = casaBau6() && VMG.objs && VMG.objs.find(q => q.casaBau); if (!o) return r;
  const noite = ['noite', 'madrugada', 'entardecer'].includes(fase3()), c = vmArt(o, noite), [cx, cy] = VM.cam, ox = o.x * 16 - cx, oy = (o.y + o.h) * 16 - c.height - cy;
  if (ox > W || ox + c.width < 0 || oy > H || oy + c.height < 0) return r;
  if (UI.top() || !o._mastro6) return r;
  // a bandeira do vale no mastro da torrinha (tampa com dentes num pano vinho)
  const [mx, my] = o._mastro6, V = VM.vento || 0; bx.fillStyle = '#2a2a30'; bx.fillRect(ox + mx + 6, oy + my - 2, 1, 14);
  for (let i = 0; i < 14; i++) { const ond = Math.round(Math.sin(t / 8 - i / 2) * (1 + Math.abs(V)) ), ax = ox + mx + 7 + i, ay = oy + my - 2 + ond + Math.round(i * Math.max(0, 0.6 - Math.abs(V)) * 0.3); bx.fillStyle = '#7a1a2a'; bx.fillRect(ax, ay, 1, 8); if (i >= 4 && i <= 9) { bx.fillStyle = '#e8c050'; bx.fillRect(ax, ay + 2, 1, 1); if (i % 2) { bx.fillStyle = '#f4ecd8'; bx.fillRect(ax, ay + 4, 1, 1); } } }
  if (noite) { const [ex, ey] = o._estrela6, k = 0.75 + Math.sin(t / 12) * 0.15; bx.globalAlpha = k; bx.fillStyle = '#ffe0a0'; bx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 3.4 : 8; bx.lineTo(ox + ex + Math.cos(a) * rr, oy + ey + Math.sin(a) * rr); } bx.fill(); bx.globalAlpha = 1; luz3(ox + ex, oy + ey, 30, '#ffb050', 0.25);
    const dx = 44, dw = 32, dy = c.height - 4 - 24; for (const e of [dx + 6, dx + dw - 6]) { bx.fillStyle = (t % 200) < 8 ? '#3a1a10' : '#ff5a3a'; bx.beginPath(); bx.arc(ox + e, oy + dy - 14, 3.5, 0, 7); bx.fill(); luz3(ox + e, oy + dy - 14, 10, '#ff5a3a', 0.2); }
    for (const [X, Y, w, h] of o._jan) { bx.globalAlpha = 0.8; bx.fillStyle = '#ffcf6a'; bx.fillRect(ox + X, oy + Y, w, h); bx.fillStyle = '#3a2618'; bx.fillRect(ox + X + (w >> 1), oy + Y, 1, h); bx.fillRect(ox + X, oy + Y + (h >> 1), w, 1); bx.globalAlpha = 1; } }
  return r;
}; }
{ const _lx6 = vmLuzesExtra; vmLuzesExtra = function (furo) { _lx6.apply(this, arguments); const o = casaBau6() && VMG.objs.find(q => q.casaBau); if (o) { furo(o.x * 16 + 64, (o.y + o.h) * 16 - 20, 60, 0.85); furo(o.x * 16 + 78, (o.y + o.h) * 16 - 70, 34, 0.8); } }; }

// ---------- DENTRO DA CASA ----------
const TROFEUS6 = [
  { k: 'tijolo', nm: 'O primeiro tijolo do vale', d: 'Do dia em que o vale era só uma fogueira e uma promessa.', cond: () => !!G.flags.c2Fim3, cor: '#a8503a' },
  { k: 'casca', nm: 'Um pedaço da casca do ovo', d: 'Morno até hoje. Quem chocou sabe.', cond: () => !!G.flags.c4Nasceu3, cor: '#f0e0c0' },
  { k: 'dente', nm: 'O Dente de Ardósia', d: '"Para lembrar de onde ele veio." Do tamanho de uma faca.', cond: () => (G.flags.favor4 || 0) >= 5, cor: '#d8d0b8' },
  { k: 'presa', nm: 'A presa de leite do Kaarvo', d: 'Um Pilar arrancou e jogou para o filhote. Lobo e dragão brincam juntos, no Norte.', cond: () => !!G.flags.c5Lobo3, cor: '#e8e8f0' },
  { k: 'bussola', nm: 'A bússola do Almirante', d: 'Aponta para baixo. Sempre.', cond: () => !!G.flags.c5Almirante3, cor: '#5a7a9a' },
  { k: 'areia', nm: 'Um vidrinho de areia que cai para cima', d: 'Presente do mordomo. "Para quando o senhor quiser um minuto a mais."', cond: () => !!G.flags.c5Amp3, cor: '#e8c070' },
  { k: 'colher', nm: 'Uma colher de pau', d: 'O Tonico deu. Disse que é para o caso de o senhor precisar de uma colher. Ele não explicou mais.', cond: () => true, cor: '#a87a4a' },
  { k: 'pastel', nm: 'Um pastel de vento envernizado', d: 'A Dona Cotinha envernizou. "Para durar." Durou.', cond: () => !!G.flags.maca5 || !!G.flags.c3Fim3, cor: '#e8a040' },
  { k: 'boné', nm: 'Uma foto pintada do ônibus', d: 'O Juvenal pintou de memória. O letreiro está certo. O sete do lado está torto.', cond: () => !!G.flags.onibus5, cor: '#3a6ab0' }
];
function bgCasaBau6(t) {
  const h = H5(), noite = h >= 18.5 || h < 6;
  // parede: tábuas embaixo, reboco em cima
  bx.fillStyle = '#e8dcc0'; bx.fillRect(0, 0, W, 150); for (let i = 0; i < 40; i++) { bx.fillStyle = '#ddd0b0'; bx.fillRect((i * 53) % W, (i * 29) % 140, 3, 1); }
  for (let x = 0; x < W; x += 14) { bx.fillStyle = (x / 14) % 2 ? '#7a5030' : '#83573a'; bx.fillRect(x, 96, 14, 54); bx.fillStyle = '#5a3a20'; bx.fillRect(x, 96, 1, 54); }
  bx.fillStyle = '#4a2a1a'; bx.fillRect(0, 92, W, 5); bx.fillRect(0, 0, W, 6); for (const vx of [W * 0.25, W * 0.75]) bx.fillRect(vx, 0, 6, 96);
  // janela redonda grande (o céu da hora)
  const jx = W / 2, jy = 46; bx.fillStyle = '#4a2a1a'; bx.beginPath(); bx.arc(jx, jy, 30, 0, 7); bx.fill();
  const g = bx.createLinearGradient(0, jy - 28, 0, jy + 28); if (noite) { g.addColorStop(0, '#0a1030'); g.addColorStop(1, '#2a3060'); } else if (h < 8 || h > 17) { g.addColorStop(0, '#f0a070'); g.addColorStop(1, '#f8d8a0'); } else { g.addColorStop(0, '#6aa8e8'); g.addColorStop(1, '#c8e8f8'); }
  bx.fillStyle = g; bx.beginPath(); bx.arc(jx, jy, 27, 0, 7); bx.fill();
  if (noite) for (let i = 0; i < 12; i++) { const a = i * 2.4, r = (i * 7) % 24; if ((t + i * 13) % 80 < 70) { bx.fillStyle = '#ffffff'; bx.fillRect(jx + Math.cos(a) * r, jy + Math.sin(a) * r, 1, 1); } }
  else { bx.fillStyle = '#5a9a4a'; bx.beginPath(); bx.arc(jx, jy + 40, 34, Math.PI * 1.2, Math.PI * 1.8); bx.fill(); }
  bx.strokeStyle = '#4a2a1a'; bx.lineWidth = 2; bx.beginPath(); bx.moveTo(jx - 27, jy); bx.lineTo(jx + 27, jy); bx.moveTo(jx, jy - 27); bx.lineTo(jx, jy + 27); bx.stroke(); bx.lineWidth = 1;
  // lareira (direita)
  const lx = W - 110; bx.fillStyle = '#8a8274'; bx.fillRect(lx, 64, 80, 86); for (let r = 0; r < 10; r++) for (let i = 0; i < 80; i += 10) { bx.fillStyle = (i + r) % 20 ? '#9a9284' : '#7a7266'; bx.fillRect(lx + i + (r % 2) * 5, 64 + r * 9, 9, 8); }
  bx.fillStyle = '#5a3a20'; bx.fillRect(lx - 6, 60, 92, 6); bx.fillStyle = '#1a1010'; bx.fillRect(lx + 16, 104, 48, 46); bx.beginPath(); bx.ellipse(lx + 40, 104, 24, 10, 0, Math.PI, 0); bx.fill();
  fogueira3(t, lx + 40, 146, true); luz3(lx + 40, 130, 70, '#ff9a40', 0.25 + Math.sin(t / 7) * 0.04);
  // em cima da lareira: o quadro do Juvenal (o grupo) e a ESTANTE DAS LEMBRANÇAS do lado
  bx.fillStyle = '#5a3a1a'; bx.fillRect(lx + 14, 22, 52, 32); bx.fillStyle = '#e8d8b0'; bx.fillRect(lx + 17, 25, 46, 26); bx.fillStyle = '#7a3a2a'; bx.fillRect(lx + 22, 38, 10, 9); bx.fillStyle = '#ffd860'; bx.fillRect(lx + 26, 41, 2, 1); bx.fillStyle = '#e8c070'; bx.fillRect(lx + 36, 32, 5, 15); bx.fillStyle = '#ffb040'; bx.fillRect(lx + 38, 29, 2, 3); bx.fillStyle = '#c83a3a'; bx.fillRect(lx + 46, 34, 6, 13); bx.fillStyle = '#c83a2a'; bx.fillRect(lx + 55, 46, 2, 1);
  const ex0 = 18; bx.fillStyle = '#5a3a1a'; for (let r = 0; r < 3; r++) bx.fillRect(ex0, 34 + r * 22, 78, 3); bx.fillRect(ex0, 30, 3, 70); bx.fillRect(ex0 + 75, 30, 3, 70);
  const L = TROFEUS6.filter(q => q.cond()); L.forEach((q, i) => { const sx = ex0 + 8 + (i % 4) * 17, sy = 34 + Math.floor(i / 4) * 22 - 1; bx.fillStyle = q.cor; if (q.k === 'presa' || q.k === 'dente') { bx.beginPath(); bx.moveTo(sx, sy); bx.lineTo(sx + 6, sy); bx.lineTo(sx + 3, sy - 10); bx.fill(); } else if (q.k === 'bussola') { bx.beginPath(); bx.arc(sx + 3, sy - 4, 4, 0, 7); bx.fill(); bx.fillStyle = '#c83a2a'; bx.fillRect(sx + 3, sy - 4, 1, 4); } else if (q.k === 'areia') { bx.fillRect(sx + 1, sy - 9, 5, 9); bx.fillStyle = '#a8d0ff'; bx.fillRect(sx + 1, sy - 9, 5, 1); } else if (q.k === 'colher') { bx.fillRect(sx + 3, sy - 11, 1, 11); bx.beginPath(); bx.ellipse(sx + 3, sy - 11, 2, 3, 0, 0, 7); bx.fill(); } else if (q.k === 'casca') { bx.beginPath(); bx.ellipse(sx + 3, sy - 3, 5, 3, 0, Math.PI, 0); bx.fill(); bx.fillStyle = '#8a6a3a'; bx.fillRect(sx, sy - 4, 2, 1); } else { bx.fillRect(sx, sy - 6, 8, 6); } });
  // chão de tábuas
  for (let y = 150; y < H; y += 8) { bx.fillStyle = (y / 8) % 2 ? '#8a5a32' : '#7a4e2a'; bx.fillRect(0, y, W, 8); for (let x = ((y / 8) % 3) * 23; x < W; x += 70) { bx.fillStyle = '#5a3a1e'; bx.fillRect(x, y, 1, 8); } }
  // tapete redondo e a CAMA-TAMPA do baú (almofadão em forma de tampa)
  bx.fillStyle = '#8a2a3a'; bx.beginPath(); bx.ellipse(W / 2 - 40, 196, 70, 18, 0, 0, 7); bx.fill(); bx.strokeStyle = '#e8c050'; bx.beginPath(); bx.ellipse(W / 2 - 40, 196, 62, 14, 0, 0, 7); bx.stroke();
  // a cama de estrelas da Lume (esquerda): dossel com estrelinhas penduradas
  const cx0 = 40; bx.fillStyle = '#5a3a20'; bx.fillRect(cx0, 110, 4, 64); bx.fillRect(cx0 + 66, 110, 4, 64); bx.fillRect(cx0, 108, 70, 4);
  bx.fillStyle = 'rgba(180,170,230,0.5)'; bx.beginPath(); bx.moveTo(cx0 + 2, 112); bx.quadraticCurveTo(cx0 + 35, 132, cx0 + 68, 112); bx.lineTo(cx0 + 68, 150); bx.lineTo(cx0 + 2, 150); bx.fill();
  for (let i = 0; i < 7; i++) { const sx = cx0 + 8 + i * 9, sy = 120 + (i % 3) * 6 + Math.sin(t / 30 + i) * 1.5; bx.strokeStyle = 'rgba(255,255,255,0.4)'; bx.beginPath(); bx.moveTo(sx, 112); bx.lineTo(sx, sy); bx.stroke(); bx.fillStyle = (t + i * 20) % 90 < 70 ? '#fff0a0' : '#c8b860'; bx.fillRect(sx - 1, sy, 3, 3); bx.fillRect(sx, sy - 1, 1, 5); }
  bx.fillStyle = '#e8e0f0'; bx.fillRect(cx0 + 4, 150, 62, 18); bx.fillStyle = '#6a5aa8'; bx.fillRect(cx0 + 4, 158, 62, 10); bx.fillStyle = '#f4f0ff'; bx.fillRect(cx0 + 8, 151, 18, 7);
  // mesa e duas cadeiras
  bx.fillStyle = '#6a4228'; bx.fillRect(W / 2 + 24, 176, 54, 6); bx.fillRect(W / 2 + 28, 182, 4, 22); bx.fillRect(W / 2 + 70, 182, 4, 22); bx.fillStyle = '#e8e8e0'; bx.fillRect(W / 2 + 36, 172, 8, 4); bx.fillStyle = '#c83a3a'; bx.fillRect(W / 2 + 58, 170, 4, 6);
  for (const sx of [W / 2 + 14, W / 2 + 82]) { bx.fillStyle = '#5a3a20'; bx.fillRect(sx, 184, 12, 3); bx.fillRect(sx, 170, 2, 30); bx.fillRect(sx + 10, 187, 2, 13); }
  // planta e escada para o andar de cima
  bx.fillStyle = '#b8603a'; bx.fillRect(W - 24, 178, 14, 14); bx.fillStyle = '#4a8a3a'; bx.beginPath(); bx.ellipse(W - 17, 172, 12, 10, 0, 0, 7); bx.fill();
  vinheta3(noite ? 0.55 : 0.25);
}
function lumeEmCasa6() { const h = H5(); return h >= 20 || h < 7 || G.flags.lumeEmCasaSempre6; }
async function entrarCasaBau6() {
  const hum0 = G.humano3; G.humano3 = false;   // em casa ele fica de baú, de tampa aberta
  try { return await entrarCasaBau6_(); } finally { G.humano3 = hum0; }
}
async function entrarCasaBau6_() {
  const comLume = lumeEmCasa6(), atores = [Object.assign(atorEu(104, 174), { aura: true })];
  if (comLume) atores.push(Object.assign(atorLume3(54, 170, H5() >= 22 || H5() < 6 ? 'dorme' : 'frente'), {}));
  cena3(t => bgCasaBau6(t), atores); await fadeIn(12);
  if (!G.flags.casaDentro6) { G.flags.casaDentro6 = true; await say('* Cheiro de madeira nova, de cera de vela e da sopa que alguém deixou na lareira "só para esquentar a casa".'); }
  for (;;) {
    const ops = [{ k: 'dormir', label: 'Descansar', d: 'Dormir até de manhã na cama-tampa.' }, { k: 'lume', label: 'Falar com a Lume', d: comLume ? 'Ela está em casa.' : 'Ela não está em casa agora (volta à noite).', disabled: !comLume }, ...((G.flags.formaDragao6 || G.flags.formaPandora6) ? [{ k: 'formas6', label: 'Formas do baú', d: 'Trocar de forma (agora: ' + F6().curto + ').' }] : []), { k: 'lemb', label: 'A estante das lembranças', d: 'O que a viagem deixou.' }, { k: 'equip', label: 'Grupo e equipamento', d: 'Trocar equipamento.' }, { k: 'form', label: 'Formação e criaturas', d: 'Quem sai com o baú; o filhote; Batizar.' }, { k: 'salvar', label: 'Salvar', d: '' }, { k: 'sair', label: 'Sair', d: '' }];
    const i = await list({ x: -OXW() + Math.max(6, W - 170), y: 40, w: 160, title: 'Casa do Baú', items: ops, desc: n => ops[n] && ops[n].d, descY: 210, allowDisabled: true });
    const k = i < 0 ? 'sair' : ops[i].k;
    if (k === 'sair') break;
    if (k === 'dormir') { if (comLume && temBeijo3()) { await say(['* A Lume apaga a vela da mesa. A lareira cuida do resto. Você deixa a forma de gente acesa só mais um pouco, porque ela pediu.', '* "Fica de gente hoje?", ela pergunta, já sabendo a resposta. A porta do quarto grande fecha devagar.', '* A casa range, se acomoda, fica quieta. Lá fora, os olhos vermelhos da porta apagam sozinhos. Até a casa sabe a hora de não olhar.'][(G.flags.lumeCasaN6 || 0) % 3]); } await descansar3(); return 'saiu'; }
    if (k === 'formas6') await telaFormas6();
    if (k === 'equip') await telaEquip3();
    if (k === 'form') { const X = SEDE_EXTRA3.find(q => q.k === 'grupoC'); if (X) await X.run(); }
    if (k === 'salvar') { salvar3(); sfx('item'); await say('* Salvo. Em casa.'); }
    if (k === 'lume') { const L = FALA_LUME_CASA6(), n = (G.flags.lumeCasaN6 = (G.flags.lumeCasaN6 || 0) + 1); const lst = L[(n - 1) % L.length]; for (const [s, w] of lst) await say(s, w); }
    if (k === 'lemb') { const L = TROFEUS6.filter(q => q.cond()); const o2 = L.map(q => ({ label: q.nm, d: q.d })); await list({ x: -OXW() + Math.max(6, (W - 240) / 2), y: 40, w: 240, title: 'A estante das lembranças (' + L.length + ')', items: o2, desc: n => o2[n] && o2[n].d, descY: 210 }); }
  }
  await fadeOut(8);
}
const FALA_LUME_CASA6 = () => temBeijo3() ? FALA_LUME_CASA6_BASE.concat(FALA_LUME_CASAL6) : FALA_LUME_CASA6_BASE;
const FALA_LUME_CASAL6 = [
  [['Fica de gente um pouco? — Não é nada. É que a sua mão humana é quente, e a tampa é... a tampa.', 'lume'], ['* Ela segura a sua mão por cima da mesa e não solta. A sopa esfria. Ninguém reclama.']],
  [['Eu escolhi você duas vezes, sabia? Uma no Vão, quando não tinha mais ninguém. E outra aqui, quando tinha o vale inteiro. — A segunda vale mais.', 'lume']],
  [['O Tonico perguntou se a gente vai casar. Eu disse que a gente já é casado de um jeito que não tem papel. Ele disse "que nem baú e tampa". — Aquele menino às vezes acerta.', 'lume']]
];
const FALA_LUME_CASA6_BASE = [
  [['Tem uma cama. Que é MINHA. Com estrela pendurada. — Eu fiquei a tarde inteira deitada olhando as estrelas de pano. Não conta para a Rita.', 'lume']],
  [['Uma casa com o nosso nome. Com a nossa cama. — Parece casa de gente casada, sabia? A Dona Cotinha já chama a gente de "o casal do número 1".', 'lume'], ['...A gente é o casal do número 1.', 'me'], ['* A chama da Lume fica mais alta por um segundo inteiro.']],
  [['A Dona Zélia bordou o nosso nome no pano da mesa. O seu e o meu. Do lado. — Eu não sei por que isso me deu vontade de chorar.', 'lume']],
  [['Às vezes eu acordo de noite e escuto você respirando pela fechadura. É um barulho bom. É o barulho de alguém que não foi embora.', 'lume']],
  [['O povo fez essa casa para você porque você é o chefe. — Não. Eu sei que não é isso. Eles fizeram porque queriam que você ficasse.', 'lume'], ['[Eles fizeram porque queriam que VOCÊS ficassem. Os dois. — Eu li os riscos do Zacarias nas vigas. Ele escreveu "para o baú e a moça da chama. Os dois."]', 'sis']],
  [['Quando a gente for velho, a gente vai ficar aqui, né? Velho de verdade. Baú velho e vela velha, sentados na varanda, xingando os corvos.', 'lume']]
];
{ const _vuB = vmUsar; vmUsar = async function (o) { if (o.k === 'barracao' && casaBau6()) return entrarCasaBau6(); return _vuB.apply(this, arguments); }; }

// ---------- A CENA: uma casa para o baú ----------
HIST_EXTRA3.push(() => { const F = G.flags; if (!F.c5Fim3 || F.casaBau6 || (F.onibus5 && !F.ruas31)) return null; return { nm: 'Um pano sobre o barracão', d: 'Faz dias que o vale cochicha quando você passa.', run: cenaCasaBau6 }; });
async function cenaCasaBau6() {
  G.humano3 = false;
  G.hora3 = Math.floor(hora3() / 1440) * 1440 + 1440 + 9 * 60; vmConstruir(); vmMontarNPCs();
  const o = VMG.objs.find(q => q.k === 'barracao');
  VM.px = 22 * 16 + 8; VM.py = 13 * 16; VM.camY = 0; VM.dir = [0, -1]; VM.cut6 = { pano: true }; vmConstruir();
  for (const n of VM.npcs) { n.sumiu = false; n.cam = []; n.espera = 9999; const [tx, ty] = vmPerto(15 + Math.floor(Math.random() * 15), 11 + Math.floor(Math.random() * 3)); n.x = tx * 16 + 8; n.y = ty * 16 + 12; n.dir = [0, -1]; }
  VM.ocup = true;
  cena3(t => { VM.tk++; vmDesenha(t); if (VM.cut6 && VM.cut6.pano && o) { const c = vmArt(o, false), [cx, cy] = VM.cam, ox = o.x * 16 - cx, oy = (o.y + o.h) * 16 - 160 - cy; bx.fillStyle = '#e8e4dc'; bx.beginPath(); bx.moveTo(ox - 6, oy + 150); bx.lineTo(ox - 2, oy + 30); bx.quadraticCurveTo(ox + 64, oy - 10, ox + 130, oy + 30); bx.lineTo(ox + 134, oy + 150); bx.fill(); for (let i = 0; i < 10; i++) { bx.fillStyle = 'rgba(0,0,0,0.08)'; bx.fillRect(ox + 4 + i * 13 + Math.sin(t / 20 + i) * 2, oy + 36, 2, 112); } for (const [px_, py_, cor] of [[20, 70, '#e8a0b0'], [80, 90, '#a0c8e8'], [50, 120, '#f0e070']]) { bx.fillStyle = cor; bx.fillRect(ox + px_, oy + py_, 12, 10); } } if (VM.cut6 && VM.cut6.confete) { if (Math.random() < 0.6) VM.part.push({ x: VM.cam[0] + Math.random() * W, y: VM.cam[1] - 4, vx: (Math.random() - 0.5) * 0.6, vy: 0.8 + Math.random(), life: 200, c: ['#e84a6a', '#f0d040', '#4a8ae8', '#6aba4a', '#ffffff'][Math.floor(Math.random() * 5)], s: 2, osc: 0.3 }); } }, []); await fadeIn(20);
  await say('* De manhã cedo, o vale inteiro está parado na praça. Ninguém trabalhando. Ninguém varrendo. Até as galinhas estão quietas.');
  await say('* O barracão sumiu. No lugar dele, uma coisa ENORME coberta com lençóis costurados uns nos outros. Os lençóis da Dona Zélia. Dá para reconhecer o rasgo em forma de tampa.');
  await say('Ninguém fala nada. NINGUÉM fala nada! — Tonico, eu tô vendo você abrir a boca.', 'cotinha');
  await say('Eu não ia falar! Eu ia RESPIRAR!', 'tonico');
  await say('* O Mestre Zacarias sobe numa escada, com a corda do pano na mão. Ele olha para você. Ele está com os olhos vermelhos e finge que é serragem.');
  await say('Senhor baú. — O vale não tem muito. Tem pedra, tem madeira, tem braço. E tem memória, que o senhor devolveu para metade de nós.', 'zacarias');
  await say('A gente pensou: o homem... o baú que trouxe todo mundo para cá dorme num BARRACÃO. Com a moça da chama. No mesmo barracão onde a gente guarda as enxadas.', 'zacarias');
  await say('Não pode.', 'zacarias');
  VM.cut6.pano = false; VM.cut6.confete = true; sfx('item'); sfx('crit'); shake(6);
  await say('* Ele puxa. Os lençóis caem como uma onda.');
  await say('* Uma casa. Dois andares. Pedra embaixo, madeira e reboco em cima. Uma torrinha com um cata-vento em forma de BAÚ. Uma bandeira vinho com uma tampa dentuça bordada em ouro. E a porta...');
  await say('* A porta é uma BOCA. Um arco de madeira com dentes entalhados, um por um. Em cima dela, duas janelinhas redondas, de vidro vermelho. São os seus olhos.');
  await say('Os dentes fui eu. Trinta e dois. Contei os seus de longe, numa tarde que o senhor bocejou.', 'zacarias');
  await say('Os vidros vermelhos fui eu. De noite acendem. Para quem vier de longe saber que o dono está em casa.', 'osvaldo');
  await say('O número fui eu. Número 1. — É o único número reto que eu pintei na vida. Não tinha coragem de entortar esse.', 'juvenal');
  await say('As flores do jardim são do Musgo. Ele não fala, mas ele plantou uma de cada cor que existe no vale. Ele contou.', 'fia');
  if (M3.neide && onibusFora3()) await say('E agora você tem ENDEREÇO. Casa do Baú, número 1, Vale. — Toda pessoa precisa de um endereço. Até as que são baú.', 'neide');
  await say('O líder de um lugar não é quem manda nele, menino-baú. É quem o lugar quer de volta toda vez que sai. — A gente quer você de volta. Toda vez.', 'quirino');
  await say('...', 'me');
  await say('[Ele não consegue falar. Eu registro por ele: a fechadura dele está tremendo.]', 'sis');
  await say('E... e lá em cima? A janela em forma de estrela? — De quem é?', 'lume');
  await say('Sua, moça. O quarto com a cama de estrelas é seu: um canto só seu, para as suas coisas. A Dona Cotinha costurou as estrelas uma por uma. Furou o dedo trinta vezes. Contou para todo mundo.', 'zelia');
  if (temBeijo3()) { await say('E o quarto grande, do outro lado da varanda, com a cama LARGA... esse é dos dois. — A gente é velho, minha filha. Não é cego.', 'zelia'); await say('ZÉLIA!', 'cotinha'); await say('* O vale inteiro, de repente, acha o céu muito interessante. A chama da Lume fica da cor de uma brasa.'); }
  await say('Meu? Um quarto MEU? — Na casa... na casa dele?', 'lume');
  await say('Na nossa casa, Lume.', 'me');
  await say('* A Lume não responde. Ela corre para dentro. Lá de cima, pela janela de estrela, a chama dela acende tão forte que o vale inteiro aplaude achando que é parte da festa.');
  await fadeOut(20); VM.cut6 = null; VM.camY = null; G.flags.casaBau6 = true; vmConstruir(); vmMontarNPCs(); VM.ocup = false;
  await entrarCasaBau6Primeira();
  salvar3();
  return 'saiu';
}
async function entrarCasaBau6Primeira() {
  G.flags.lumeEmCasaSempre6 = true;
  cena3(t => bgCasaBau6(t), [Object.assign(atorEu(104, 174), { aura: true }), atorLume3(54, 170, 'frente')]); await fadeIn(16);
  await say('* Lá dentro: uma lareira acesa, uma mesa com duas cadeiras, um tapete vinho redondo e, no meio dele, um almofadão enorme em forma de TAMPA.');
  await say('* Na parede, um quadro do Juvenal: um baú e uma moça de chama, de mãos dadas — a mão dele, a de gente. Em volta, o vale inteiro em bonequinhos. O baú tem dentes demais. Está perfeito.');
  await say('* E, num canto, uma cama de dossel com estrelinhas de pano penduradas, que balançam quando a Lume passa.');
  await say('A primeira cama que é minha. — Na vida inteira. Nas duas vidas, se contar a de vela.', 'lume');
  await say('* Ela senta na beirada. Passa a mão no lençol. Olha para você.');
  if (temBeijo3()) { await say('O quarto de estrelas é meu, para quando eu quiser ler, ou ficar brava, ou guardar as minhas coisas. — Mas dormir... eu durmo onde você dorme. Isso não muda com casa nenhuma.', 'lume'); await say('* Ela atravessa a sala, encosta a testa na sua tampa e fica ali. A casa fica quieta em volta de vocês dois, como se tivesse sido feita para isso.'); }
  await say('Boa noite, baú. — Eu sei que é de manhã. Eu só queria dizer isso numa casa nossa.', 'lume');
  await say('[A CASA DO BAÚ: pela porta-boca você descansa, fala com a Lume (à noite ela está em casa), vê a ESTANTE DAS LEMBRANÇAS (cresce com a história) e salva. — Ninguém fez um quarto para mim. Tudo bem. Eu moro em você. É o melhor quarto da casa.]', 'sis');
  G.flags.lumeEmCasaSempre6 = false;
  await fadeOut(12);
}
// a Lume volta para casa à noite (a agenda dela já ia para o barracão, que agora é a casa)
