// ================= CAPÍTULO 6 — OS REINOS PEDEM (parte 1: SALGEMA, O MAR CALADO) =================
// Pedido do usuário: "devem haver missões nesses outros reinos, pois essa é a ameaça global"; "o baú vai viajar para outros
// reinos nessa temporada". Bíblia: as outras cadeiras (a SANTA de Salgema como aliada natural; o MARTELO pede anos de vida;
// a SENTINELA na Floresta de Vidro; o DOBRADOR); e os SINAIS (t3_fama6): cada reino com uma ferida, o mesmo cheiro de âmbar
// queimado e um capa cinza dois dias antes (SEGREDO: nunca dizer quem).
// ABERTURA: "Os reinos pedem" (depois da Casa do Baú e da Oficina). Se os sinais ainda não vieram pela fama, a concha toca
// agora. O CONSELHO DO DOMÍNIO na Casa do Baú: votos (Brann, Kaarvo), faltam a Santa, o Martelo, a Sentinela, o Dobrador.
// Salgema primeiro. A VIAGEM NO 31: o Tiago dirige o ônibus pela estrada de pedra até a costa ("o 31 vê o mar").
// SALGEMA: cidade de tijolo de sal, salinas, farol apagado, MAR PARADO (sem onda, sem som). A SANTA é a IRMÃ CELESTE, a
// freira do sininho de lata de Velhágua (T2): "Eu disse que Deus andava ocupado com a enchente. Agora é com o mar." Ela
// cura a cidade com o próprio corpo; os pés viraram sal.
// MECÂNICA NOVA: A ROTA (mapa de caminhos reutilizável: rota6) pela COSTA CALADA + MARÉ na arena (a cada 3 rodadas sobe e
// desce: inunda a beira, quem está no raso fica MOLHADO e LENTO, os bichos do mar se curam) + SILÊNCIO (SELADO) dos
// afogados e da âncora (a Concha-que-Canta da Oficina bloqueia o primeiro silêncio de cada rodada).
// INIMIGOS: Caranguejo-de-Sal (casca: DEF alta, fraco a fogo e raio; engolível), Afogado Calado (fantasma: silencia, puxa
// para o fundo), Gaivota-Sal (rápida, rasante). MINI-CHEFE: O Faroleiro Cinza (vigia do Cinza que apagou o farol).
// CHEFE: O LEVIATÃ CALADO + A ÂNCORA DE ÂMBAR cravada na garganta dele (enquanto a âncora existe ele se cura e silencia;
// quebrar a âncora = ele fica fraco; ele RENDE a 40%: não se mata, se liberta). FIM: a âncora quebra, o mar CANTA, a Lume
// canta junto (eco da Dona Badalada), a Santa dorme pela primeira vez em nove noites e dá o VOTO + o Sal da Santa.
// Na âncora: uma LANTERNA minúscula gravada. (SEGREDO: ninguém explica.) Salgema entra no mapa do Vão.
// FLAGS: c6Init, c6Pt (ponto do arco), visto_salgema, c6Faroleiro, c6Leviata, c6Santa, votos5 += 'santa'.

// ---------- arte: Salgema ----------
function bgSalgema6(t, hora = 'tarde') {
  ceu3(t, hora);
  const hz = 104, noite = hora === 'noite';
  // o MAR PARADO: liso como vidro, sem onda (o mar não canta). Depois do arco, ondas voltam.
  const canta = !!G.flags.c6Leviata;
  const g = bx.createLinearGradient(0, hz, 0, 150); g.addColorStop(0, noite ? '#1a2a48' : '#7ab0c8'); g.addColorStop(1, noite ? '#0e1a30' : '#4a88a8'); bx.fillStyle = g; bx.fillRect(0, hz, W, 46);
  for (let i = 0; i < 26; i++) { const y = hz + 3 + (i % 9) * 5, x = (hash(i, 2, 7) % W) + (canta ? Math.sin(t / 20 + i) * 6 : 0); bx.fillStyle = canta ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.18)'; bx.fillRect(Math.round(x), y, canta ? 8 : 14, 1); }
  // farol na ponta (apagado até o farol voltar)
  const fx = W - 46; bx.fillStyle = '#8a8278'; bx.fillRect(fx - 4, hz - 6, 30, 10);
  bx.fillStyle = '#f0ece4'; bx.fillRect(fx + 4, hz - 52, 12, 46); for (let i = 0; i < 4; i++) { bx.fillStyle = '#b83a2a'; bx.fillRect(fx + 4, hz - 48 + i * 12, 12, 4); }
  bx.fillStyle = '#3a3a44'; bx.fillRect(fx + 2, hz - 60, 16, 8); bx.fillStyle = G.flags.c6Farol ? '#fff8d8' : '#4a4a54'; bx.fillRect(fx + 5, hz - 58, 10, 5);
  if (G.flags.c6Farol) { luz3(fx + 10, hz - 56, 40, '#fff0c0', 0.4); bx.globalAlpha = 0.15; bx.fillStyle = '#fff8d8'; bx.beginPath(); const a = t / 60; bx.moveTo(fx + 10, hz - 56); bx.lineTo(fx + 10 + Math.cos(a) * 200, hz - 56 + Math.sin(a) * 30 - 10); bx.lineTo(fx + 10 + Math.cos(a) * 200, hz - 56 + Math.sin(a) * 30 + 10); bx.fill(); bx.globalAlpha = 1; }
  // o morro de pedra clara onde a cidade fica (a cidade não fica no mar)
  bx.fillStyle = '#c8bca0'; bx.beginPath(); bx.moveTo(0, 150); bx.lineTo(0, 112); bx.quadraticCurveTo(W * 0.25, 92, W * 0.45, 108); bx.quadraticCurveTo(W * 0.62, 118, W * 0.74, 124); bx.lineTo(W * 0.78, 150); bx.fill();
  bx.fillStyle = '#b8ac90'; for (let i = 0; i < 30; i++) bx.fillRect(hash(i, 7, 7) % Math.round(W * 0.74), 118 + (i * 7) % 30, 6, 1);
  // a cidade de SAL: casas brancas de tijolo de sal, telhados azuis, subindo o morro
  for (let i = 0; i < 12; i++) { const x = 6 + i * (W * 0.72 - 20) / 12, y = 150 - (i % 4) * 9 - (i > 4 && i < 9 ? 14 : 0), w = 22 + (i % 3) * 6, h = 18 + (i % 2) * 8;
    bx.fillStyle = '#f4f2ea'; bx.fillRect(Math.round(x), y - h, w, h); bx.fillStyle = '#e0dcd0'; for (let r = 0; r < h; r += 4) bx.fillRect(Math.round(x), y - h + r, w, 1);
    bx.fillStyle = ['#3a6a9a', '#4a7aaa', '#2a5a8a'][i % 3]; bx.beginPath(); bx.moveTo(x - 2, y - h); bx.lineTo(x + w / 2, y - h - 9); bx.lineTo(x + w + 2, y - h); bx.fill();
    bx.fillStyle = noite ? '#ffd890' : '#5a8ab0'; bx.fillRect(Math.round(x + 5), y - h + 6, 4, 5); if (w > 26) bx.fillRect(Math.round(x + w - 9), y - h + 6, 4, 5); bx.fillStyle = '#7a5a3a'; bx.fillRect(Math.round(x + w / 2 - 2), y - 8, 5, 8); }
  // o santuário de concha no alto
  const sx = W * 0.42, sy = 96; bx.fillStyle = '#f8f4ec'; bx.beginPath(); bx.moveTo(sx - 20, sy + 8); bx.quadraticCurveTo(sx, sy - 26, sx + 20, sy + 8); bx.fill(); for (let i = 0; i < 6; i++) { bx.strokeStyle = '#d8d0c0'; bx.beginPath(); bx.moveTo(sx, sy + 8); bx.lineTo(sx - 18 + i * 7, sy - 4 - Math.abs(i - 2.5) * 3); bx.stroke(); }
  // chão: salinas em quadrados e o cais
  bx.fillStyle = '#d8d4c8'; bx.fillRect(0, 150, W, H - 150);
  for (let y = 158; y < H; y += 14) for (let x = ((y / 14) % 2) * 10; x < W; x += 22) { bx.fillStyle = '#c8e0e8'; bx.fillRect(x, y, 18, 10); bx.fillStyle = '#f8f8f4'; bx.fillRect(x + 2, y + 2, 4 + (x % 5), 2); }
  if (noite) vinheta3(0.5); else vinheta3(0.18);
}
function bgCostaRota6(t) {   // o mapa da Costa Calada (desenho de fundo da rota)
  bx.fillStyle = '#e8dcc0'; bx.fillRect(0, 0, W, H);
  bx.fillStyle = '#9ac0d0'; bx.beginPath(); bx.moveTo(W, 0); for (let i = 0; i <= 12; i++) bx.lineTo(W * (0.62 + Math.sin(i * 1.7) * 0.04 + i * 0.012), H * i / 12); bx.lineTo(W, H); bx.fill();
  for (let i = 0; i < 18; i++) { bx.fillStyle = 'rgba(255,255,255,0.35)'; bx.fillRect(W * 0.72 + (hash(i, 1, 3) % (W * 0.26)), (hash(i, 2, 3) % H), 10, 1); }
  for (let i = 0; i < 40; i++) { bx.fillStyle = i % 3 ? '#f8f8f0' : '#d0c8b0'; bx.fillRect(hash(i, 4, 5) % Math.round(W * 0.6), hash(i, 5, 5) % H, 3, 2); }   // salinas
  bx.strokeStyle = '#8a6a3a'; bx.strokeRect(2.5, 2.5, W - 5, H - 5);
}
function caranguejoArt6(f, est) {   // CARANGUEJO-DE-SAL: casca branca de cristal de sal, pinças grandes, olhinhos em haste
  const k = 'car6' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(34, 24), b = f % 2, C = ramp('#c86a4a'), S = ramp('#f0ece4');
  for (let i = 0; i < 3; i++) { P.line(8 - i * 2, 16 + i * 2, 4 - i * 3, 21 + b, C[1]); P.line(26 + i * 2, 16 + i * 2, 30 + i * 3, 21 + b, C[1]); }
  P.ball(17, 14, 11, 7, C, { amb: 0.4 }); for (let i = 0; i < 7; i++) P.poly([[8 + i * 3, 10], [10 + i * 3, 4 + (i % 2) * 2], [12 + i * 3, 10]], i % 2 ? S[3] : S[2]);   // crosta de sal
  const a = est === 'atk' ? -3 : 0;
  P.ball(4, 9 + a, 4, 4, C); P.poly([[1, 6 + a], [3, 2 + a], [6, 6 + a]], C[3]); P.ball(30, 9 + b, 4, 4, C); P.poly([[28, 6 + b], [31, 2 + b], [33, 6 + b]], C[3]);   // pinças
  P.line(14, 8, 13, 4, C[1]); P.line(20, 8, 21, 4, C[1]); P.rect(12, 2, 3, 3, '#141018'); P.rect(20, 2, 3, 3, '#141018'); P.p(13, 2, '#ffffff'); P.p(21, 2, '#ffffff');
  return A3[k] = P.outline().canvas();
}
function afogadoArt6(f, est) {   // AFOGADO CALADO: vulto de água verde-azulada, sem boca (costurada com alga), lanterna afogada no peito
  const k = 'afo6' + (f % 3) + est; if (A3[k]) return A3[k];
  const P = new Pix(26, 42), b = f % 3, C = ramp('#4a8a8a');
  P.poly([[5, 40], [7, 14], [19, 14], [21, 40], [17, 37 + (b % 2)], [13, 40], [9, 37]], 'rgba(90,150,160,0.85)');
  for (let i = 0; i < 4; i++) P.line(7 + i * 4, 18, 6 + i * 4 + b, 38, 'rgba(160,220,220,0.4)');
  P.ball(13, 9, 6, 7, C, { amb: 0.4 }); P.rect(9, 8, 3, 2, '#e8fff8'); P.rect(15, 8, 3, 2, '#e8fff8');
  P.line(9, 13, 17, 13, '#2a4a3a'); for (let i = 0; i < 4; i++) P.p(10 + i * 2, 12 + (i % 2) * 2, '#3a6a3a');   // boca costurada de alga
  P.rect(11, 22, 5, 6, '#5a4a2a'); P.rect(12, 23, 3, 4, est === 'atk' ? '#ffb040' : '#3a3a30');   // a lanterna afogada
  if (est === 'atk') { P.line(4, 18, 0, 24, C[3]); P.line(22, 18, 26, 24, C[3]); }
  return A3[k] = P.outline().canvas();
}
function gaivotaArt6(f, est) {   // GAIVOTA-SAL: branca, asa larga, bico laranja; cristais de sal nas penas
  const k = 'gai6' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(32, 22), b = f % 2, C = ramp('#e8ecf0');
  P.ball(16, 13, 7, 5, C, { amb: 0.3 }); P.ball(23, 10, 4, 4, C); P.poly([[26, 10], [31, 11], [26, 12]], '#f0902a'); P.p(24, 9, '#141418');
  if (b) { P.poly([[10, 12], [2, 4], [14, 10]], C[2]); P.poly([[18, 11], [22, 2], [20, 12]], C[3]); } else { P.poly([[10, 12], [0, 16], [14, 14]], C[2]); P.poly([[18, 12], [26, 20], [20, 14]], C[3]); }
  P.poly([[9, 13], [4, 15], [9, 15]], '#5a6a78'); P.p(14, 12, '#c8e8f8'); P.p(18, 15, '#c8e8f8');
  return A3[k] = P.outline().canvas();
}
function faroleiroArt6(f, est) {   // O FAROLEIRO CINZA: vigia alto de capa cinza que não reflete luz, máscara lisa, lanterna escura numa corrente
  const k = 'far6' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(34, 50), b = f % 2, C = ramp('#6a6a72');
  P.rect(11, 42, 4, 8, '#2a2a30'); P.rect(19, 42, 4, 8, '#2a2a30');
  P.poly([[6, 44], [9, 14 + b], [25, 14 + b], [28, 44]], C[1]); P.poly([[9, 14 + b], [17, 10 + b], [25, 14 + b], [24, 42], [10, 42]], C[2]);
  P.ball(17, 8 + b, 6, 6, ramp('#d8d8dc'), { amb: 0.2 }); P.rect(13, 7 + b, 3, 1, '#1a1a20'); P.rect(18, 7 + b, 3, 1, '#1a1a20');   // máscara lisa
  P.poly([[10, 6 + b], [17, 0 + b], [24, 6 + b], [24, 10 + b], [10, 10 + b]], C[1]);   // capuz
  const a = est === 'atk' ? -6 : 0; P.line(26, 20 + b, 30 + a, 30, '#3a3a44'); P.rect(27 + a, 30, 7, 9, '#2a2a30'); P.rect(28 + a, 31, 5, 7, est === 'atk' ? '#1a1a1a' : '#3a3a48'); P.p(30 + a, 34, '#8a8aa8');
  return A3[k] = P.outline().canvas();
}
function leviataArt6(f, est) {   // O LEVIATÃ CALADO: serpente-do-mar enorme, escamas verde-mar e pérola, barbatanas de leque, olhos tristes; a ÂNCORA DE ÂMBAR cravada na garganta
  const k = 'lev6' + (f % 4) + est + (G.flags.c6AncoraQuebrou ? 'q' : ''); if (A3[k]) return A3[k];
  const P = new Pix(80, 66), b = f % 4, C = ramp('#3a8a8a'), Pe = ramp('#d8e8e0'), Fn = ramp('#5ab0b8');
  // água em volta (onde o corpo entra e sai)
  for (let i = 0; i < 80; i += 2) { P.rect(i, 60 + ((i / 2 + b) % 3 === 0 ? 1 : 0), 2, 6, '#4a8aa8'); if ((i + b * 4) % 10 === 0) P.rect(i, 60, 3, 1, '#c8f0f8'); }
  // anéis do corpo saindo da água (três curvas)
  for (const [cx, cy, r] of [[14, 56, 9], [34, 52, 11], [66, 56, 8]]) { P.ball(cx, cy - (b % 2), r, r * 0.8, C, { amb: 0.35 }); for (let i = -r + 2; i < r - 2; i += 3) P.p(cx + i, cy - r * 0.6 - (b % 2), Pe[3]); P.poly([[cx - 3, cy - r], [cx, cy - r - 7], [cx + 3, cy - r]], Fn[2]); }
  // pescoço que sobe
  for (let i = 0; i < 12; i++) { const y = 50 - i * 3.2, x = 50 + Math.sin(i / 3 + b * 0.3) * 3; P.ball(Math.round(x), Math.round(y), 7 - i * 0.15, 4, C, { amb: 0.3 }); P.rect(Math.round(x) - 3, Math.round(y) + 1, 6, 1, Pe[2]); }
  // cabeça
  const hx = 50, hy = 10 + (b % 2), boca = est === 'atk';
  P.poly([[hx - 12, hy + 2], [hx + 4, hy - 6], [hx + 18, hy + 2], [hx + 16, hy + 9], [hx - 10, hy + 9]], C[2]);
  P.ball(hx, hy + 2, 11, 7, C, { amb: 0.35 }); P.poly([[hx - 12, hy], [hx - 22, hy - 8], [hx - 8, hy - 4]], Fn[3]); P.poly([[hx + 6, hy - 4], [hx + 12, hy - 14], [hx + 14, hy - 2]], Fn[3]);   // barbatanas de leque
  P.rect(hx + 4, hy, 4, 3, '#f4fff8'); P.p(hx + 6, hy + 1, '#1a2a3a'); P.line(hx + 3, hy + 4, hx + 8, hy + 5, '#2a5a6a');   // o olho triste (com lágrima)
  P.p(hx + 7, hy + 6, '#c8f0ff'); P.p(hx + 7, hy + 7, '#c8f0ff');
  if (boca) { P.rect(hx + 8, hy + 6, 10, 4, '#1a1018'); for (let i = 0; i < 4; i++) P.p(hx + 9 + i * 2, hy + 6, '#ffffff'); }
  // a ÂNCORA DE ÂMBAR cravada na garganta (some quando quebra; fica a cicatriz)
  if (!G.flags.c6AncoraQuebrou) { const ax = hx + 2, ay = hy + 16; P.rect(ax - 1, ay - 2, 3, 14, '#c88a20'); P.rect(ax - 5, ay, 11, 2, '#e8a830'); P.poly([[ax - 6, ay + 10], [ax, ay + 14], [ax + 6, ay + 10], [ax + 4, ay + 9], [ax, ay + 12], [ax - 4, ay + 9]], '#e8a830'); P.ball(ax, ay - 3, 2, 2, ramp('#ffc040')); P.p(ax, ay + 4, '#fff0b0'); }
  else { P.line(hx - 1, hy + 14, hx + 5, hy + 20, '#8ab8b0'); }
  return A3[k] = P.outline().canvas();
}
function ancoraArt6(f) {   // A ÂNCORA DE ÂMBAR (a parte que se ataca): presa no recife, corrente que sobe até a garganta dele; uma lanterninha gravada
  const k = 'anc6' + (f % 2); if (A3[k]) return A3[k];
  const P = new Pix(30, 40), b = f % 2, A = ramp('#d89a30');
  P.rect(13, 2, 4, 30, A[2]); P.rect(5, 6, 20, 4, A[3]); P.ball(15, 3, 3, 3, A);
  P.poly([[2, 28], [15, 38], [28, 28], [24, 26], [15, 33], [6, 26]], A[2]); P.poly([[2, 28], [0, 24], [5, 26]], A[3]); P.poly([[28, 28], [30, 24], [25, 26]], A[3]);
  P.rect(14, 14, 2, 4, '#5a3a10'); P.rect(13, 13, 4, 1, '#5a3a10'); P.p(15, 18, b ? '#fff0b0' : '#ffd060');   // a lanterninha gravada
  for (let i = 0; i < 6; i++) P.p(4 + i * 4, 36 - (i % 2), '#e8f0f0');   // crosta de sal no pé
  return A3[k] = P.outline().canvas();
}
function santaArt6(f) {   // a IRMÃ CELESTE (a Santa): hábito escuro com a faixa branca, véu, cabelo escuro, DESCALÇA, pés cobertos de sal; rosário de conchas
  const k = 'san6' + (f % 2); if (A3[k]) return A3[k]; return A3[k] = esc6(santaArt6b(f), 1.45); }
function esc6(c, z) { const g = mk(Math.round(c.width * z), Math.round(c.height * z)), x = g.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, g.width, g.height); return g; }
function santaArt6b(f) {
  const P = new Pix(22, 46), b = f % 2, R = ramp('#2a2a3a');
  P.rect(6, 42, 4, 4, '#f4f4f0'); P.rect(12, 42, 4, 4, '#f4f4f0'); P.p(7, 41, '#ffffff'); P.p(13, 41, '#ffffff');   // pés de sal
  P.poly([[4, 43], [6, 14], [16, 14], [18, 43]], R[2]); P.line(11, 15, 11, 42, R[1]);
  P.rect(5, 12, 12, 3, '#f2ecdc');   // a faixa branca
  P.ball(11, 8, 4, 5, ramp('#e0b090'), { amb: 0.3 }); P.poly([[5, 10], [6, 2], [11, 0], [16, 2], [17, 10], [16, 16], [6, 16]], R[1]); P.ball(11, 8, 4, 5, ramp('#e0b090'), { amb: 0.3 });
  P.rect(7, 4, 8, 1, '#f2ecdc'); P.p(9, 8, '#2a2a3a'); P.p(13, 8, '#2a2a3a'); P.p(11, 11, '#c87a6a');
  for (let i = 0; i < 5; i++) P.p(8 + i, 20 + (i % 2) + b * 0, i % 2 ? '#e8d8c8' : '#a8c8d8');   // rosário de conchas
  P.p(9, 10, '#f8fcff'); P.p(13, 10, '#f8fcff');   // lágrimas de sal
  return P.outline().canvas();
}
function retratoSanta6() {
  return memo3('rSanta6', () => { const P = new Pix(32, 32), S = ramp('#e0b090'), R = ramp('#2a2a3a');
    P.rect(4, 24, 24, 8, R[2]); P.rect(8, 24, 16, 3, '#f2ecdc'); for (let i = 0; i < 7; i++) P.p(10 + i * 2, 28 + (i % 2), i % 2 ? '#e8d8c8' : '#a8c8d8');
    P.poly([[4, 26], [5, 6], [16, 1], [27, 6], [28, 26]], R[1]); P.ball(16, 15, 8, 9, S, { amb: 0.35 });
    P.rect(8, 6, 16, 2, '#f2ecdc'); P.rect(10, 8, 12, 3, R[2]);
    P.rect(11, 14, 3, 2, '#ffffff'); P.rect(19, 14, 3, 2, '#ffffff'); P.rect(12, 14, 2, 2, '#3a3040'); P.rect(20, 14, 2, 2, '#3a3040'); P.p(12, 14, '#ffffff'); P.p(20, 14, '#ffffff');
    P.line(10, 12, 13, 13, R[0]); P.line(19, 13, 22, 12, R[0]); P.line(14, 21, 18, 21, '#b8705a'); P.p(13, 20, '#b8705a'); P.p(19, 20, '#b8705a');
    P.p(12, 17, '#f8fcff'); P.p(12, 18, '#e8f4ff'); P.p(21, 18, '#f8fcff');   // lágrimas que viraram sal
    P.rect(10, 17, 2, 1, 'rgba(255,150,150,0.4)'); P.rect(21, 17, 2, 1, 'rgba(255,150,150,0.4)');
    return P.outline().canvas(); });
}
WHO.santa = { name: () => 'Irmã Celeste', portrait: () => retratoSanta6(), voice: () => sfx('blipTri', 760), col: '#f0f0ff', edge: '#8aa8c8' };
WHO.bento6 = { name: () => 'Mestre Bento, o faroleiro', portrait: () => retrato5({ k: 'bento6', pele: '#c8986a', cab: '#e8e8e8', corte: 'curto', barba: 'longa', roupa: '#2a4a6a', velho: true, chapeu: 'boina' }), voice: () => sfx('blipLow', 200), col: '#d8e8ff' };
WHO.faroleiro6 = { name: () => 'O Faroleiro Cinza', portrait: () => retratoDe3('far6', () => faroleiroArt6(0, ''), 8, 4), voice: () => sfx('blipLow', 120), col: '#c8c8d0', edge: '#5a5a62' };
WHO.leviata6 = { name: () => 'O Leviatã', portrait: () => retratoDe3('lev6', () => leviataArt6(0, ''), 36, 2), voice: () => sfx('blipLow', 70), col: '#a8e8e8', edge: '#2a6a6a' };

// ---------- inimigos ----------
Object.assign(INIM3, {
  caranguejoSal: { nome: 'Caranguejo-de-Sal', mhp: 920, atkF: 124, atkM: 20, defF: 82, defM: 30, vel: 9, ten: 20, des: 8, ps: 2, ia: 'cao', efeito: ['quebrado', 2, 30], spr: (t, s) => caranguejoArt6(Math.floor(t / 18), s), xp: 120, mar6: true },
  afogado: { nome: 'Afogado Calado', mhp: 720, atkF: 70, atkM: 122, defF: 34, defM: 62, vel: 12, ten: 14, des: 12, ps: 3, ia: 'longe', alcance: 3, spr: (t, s) => afogadoArt6(Math.floor(t / 14), s), xp: 140, mar6: true },
  gaivotaSal: { nome: 'Gaivota-Sal', mhp: 500, atkF: 104, atkM: 10, defF: 26, defM: 26, vel: 18, ten: 6, des: 18, ps: 6, ia: 'cao', spr: (t, s) => gaivotaArt6(Math.floor(t / 8), s), xp: 70 },
  faroleiro: { nome: 'O Faroleiro Cinza', chefe: true, mhp: 6400, atkF: 146, atkM: 126, defF: 52, defM: 52, vel: 13, ten: 28, des: 14, ps: 3, ia: 'cacador', alcance: 4, spr: (t, s) => faroleiroArt6(Math.floor(t / 22), s), xp: 520 },
  leviata: { nome: 'O Leviatã Calado', chefe: true, mhp: 10000, atkF: 132, atkM: 122, defF: 52, defM: 46, vel: 12, ten: 44, des: 12, ps: 1, ia: 'cao', spr: (t, s) => leviataArt6(Math.floor(t / 24), s), xp: 900, mar6: true },
  ancora: { nome: 'Âncora de Âmbar', chefe: true, mhp: 1600, atkF: 10, atkM: 120, defF: 60, defM: 20, vel: 8, ten: 99, des: 6, ps: 0, ia: 'longe', alcance: 9, spr: (t, s) => ancoraArt6(Math.floor(t / 30)), xp: 200 }
});
Object.assign(RES3, { caranguejoSal: { fisico: 35, brasa: -30, faisca: -25 }, afogado: { fisico: 30, luz: -40, vao: 20 }, gaivotaSal: { faisca: -30 }, faroleiro: { luz: 30, vao: 20 }, leviata: { fisico: 15, faisca: -30, geada: 30 }, ancora: { fisico: 40, luz: -50, vao: -25 } });
Object.assign(ESC3, { caranguejoSal: 6, afogado: 99, gaivotaSal: 4, faroleiro: 99, leviata: 99, ancora: 99 });
Object.assign(FRAQ_FIS3, { caranguejoSal: ['mordida'], afogado: [], gaivotaSal: ['corte'], faroleiro: ['perfura'], leviata: ['perfura'], ancora: ['mordida'] });
Object.assign(XP3, { caranguejoSal: 120, afogado: 140, gaivotaSal: 70, faroleiro: 520, leviata: 900, ancora: 200 });
Object.assign(COBRE3, { caranguejoSal: 14, afogado: 10, gaivotaSal: 6, faroleiro: 120, leviata: 0, ancora: 0 });
Object.assign(DROP3, { caranguejoSal: [['frasco', 0.15]], afogado: [['tinta', 0.25]], gaivotaSal: [['pluma', 0.2]], faroleiro: [['frasco', 1], ['tinta', 1]] });
Object.assign(ARMA3, { caranguejoSal: { nm: 'Pinça de Sal', min: 1, max: 1, forma: 'unico', pow: 1.05 }, gaivotaSal: { nm: 'Rasante', min: 1, max: 2, forma: 'unico', pow: 0.9 } });
Object.assign(MOVES3, {
  caranguejoSal: [
    { nm: 'Pinça', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Pinça Dupla', alc: [1, 1], pow: 0.55, hits: 2, def: { k: 'seq', n: 3 }, st: ['quebrado', 2, 40], p: 2, rec: 2 },
    { nm: 'Jato Salgado', alc: [1, 3], pow: 0.6, largo: true, def: { k: 'desvio' }, st: ['molhado', 2, 80], p: 2, rec: 2 }],
  afogado: [
    { nm: 'Mão Fria', alc: [1, 1], pow: 0.9, def: { k: 'anel' }, st: ['lento', 1, 50], p: 3 },
    { nm: 'Silêncio do Fundo', alc: [1, 4], pow: 0.5, tipo: 'vao', def: { k: 'desvio' }, st: ['selado', 1, 70], p: 3, rec: 2 },
    { nm: 'Puxar para o Fundo', alc: [1, 3], pow: 0.5, def: { k: 'agarrao' }, st: ['molhado', 2, 100], prende: true, p: 2, rec: 3 }],
  gaivotaSal: [
    { nm: 'Bicada', alc: [1, 1], pow: 0.9, def: { k: 'anel' }, p: 3 },
    { nm: 'Rasante', alc: [1, 3], reta: true, pow: 0.8, def: { k: 'desvio' }, st: ['tonto', 1, 30], p: 2, rec: 1 }],
  faroleiro: [
    { nm: 'Lanterna Cega', alc: [1, 3], pow: 0.7, largo: true, def: { k: 'desvio' }, st: ['tonto', 1, 55], p: 3, rec: 2 },
    { nm: 'Corrente do Farol', alc: [2, 4], pow: 0.6, def: { k: 'agarrao' }, st: ['lento', 2, 100], prende: true, p: 2, rec: 2, quer: 'bau' },
    { nm: 'Gancho Cinza', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, p: 3 },
    { nm: 'Apagar', alc: [1, 4], pow: 1.6, largo: true, tipo: 'vao', def: { k: 'anel' }, st: ['selado', 1, 80], prep: true, p: 2, rec: 3 }],
  leviata: [
    { nm: 'Mordida do Fundo', alc: [1, 2], pow: 1.1, def: { k: 'anel' }, p: 3 },
    { nm: 'Onda Muda', alc: [1, 4], pow: 0.6, largo: true, def: { k: 'desvio' }, st: ['molhado', 2, 100], p: 3, rec: 2 },
    { nm: 'Cauda de Recife', alc: [1, 3], pow: 0.4, hits: 3, largo: true, def: { k: 'seq', n: 4 }, st: ['lento', 1, 40], p: 2, rec: 2 },
    { nm: 'O Canto Roubado', alc: [1, 5], pow: 1.8, largo: true, tipo: 'vao', def: { k: 'anel' }, prep: true, p: 2, rec: 3 }],
  ancora: [
    { nm: 'Pulso Calado', alc: [1, 9], pow: 0.35, largo: true, tipo: 'vao', def: { k: 'desvio' }, st: ['selado', 1, 45], p: 3, rec: 2 }]
});

// ---------- arena da COSTA: areia, sal, recife; MARÉ e o mar no alto ----------
{ const _a3C = arena3; arena3 = function (cfg) { const p = _a3C.apply(this, arguments);
  if (AR) { AR.costa = !!cfg.costa; AR.mare = false; AR.conchaRod6 = -1;
    if (cfg.costa) { for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const c = AR.m[y][x]; if (y <= 1) { c.t = 'agua'; c.h = 0; } else if (c.t === 'agua') c.t = 'terra'; else if (c.t === 'arvore' && hash(x, y, 4) % 2) c.t = 'pedra'; }
      if (!G.flags.tutMare6) { G.flags.tutMare6 = true; AR.tutMare6 = true; }
      // o RECIFE do chefe: praia aberta na frente dele; a âncora presa (não anda) logo atrás
      const lv = AR.u.find(u => u.id === 'leviata'), an = AR.u.find(u => u.id === 'ancora');
      if (lv) { const mid = Math.floor(ROWS / 2); for (let y = 2; y < ROWS; y++) for (let x = COLS - 10; x < COLS; x++) { const c = AR.m[y][x]; c.t = 'terra'; c.h = 0; }
        lv.x = COLS - 5; lv.y = mid; if (an) { an.x = COLS - 7; an.y = mid + 1; an.st.enraizado = 999; } } } }
  return p; }; }
{ const _ttC = tileTopo; tileTopo = function (t, v, f) {
  if (!(AR && AR.costa) || !['grama', 'terra', 'pedra', 'arvore'].includes(t)) return _ttC.apply(this, arguments);
  const k = 'cos' + t + v; if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, CEL), R = ramp(t === 'terra' ? '#d8c89a' : '#e8e0c8');
  for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, (x === 0 || y === 0) ? R[2] : P.tone(R, 0.55 + ((hash(x, y, v + 31) % 7) - 3) * 0.025, x, y));
  for (let i = 0; i < 4; i++) P.p(hash(i, v, 81) % 16, hash(i, v, 82) % 16, i % 2 ? '#ffffff' : '#c8b88a');   // sal e conchinhas
  if (t === 'grama' && v === 2) { P.line(3, 12, 4, 6, '#8aa858'); P.line(6, 12, 7, 7, '#7a9848'); }   // capim de duna
  return T3C[k] = P.canvas();
}; }
{ const _paC = pedraArt; pedraArt = function (v) { if (!(AR && AR.costa)) return _paC.apply(this, arguments);
  return memo3('coral6' + v, () => { const P = new Pix(14, 14), C = ramp(v % 2 ? '#e88a8a' : '#e8e4dc'); P.ball(7, 9, 6, 4, ramp('#8a8a90')); for (let i = 0; i < 4; i++) P.line(4 + i * 2, 9, 3 + i * 3, 2 + (i % 2) * 2, C[2]); P.p(3, 2, '#ffffff'); P.p(9, 2, '#ffffff'); return P.outline().canvas(); }); }; }
{ const _aaC = arvoreArena3; arvoreArena3 = function (x, y, t, i, q) { if (!(AR && AR.costa)) return _aaC.apply(this, arguments);
  x = Math.round(x); y = Math.round(y); bx.fillStyle = '#f4f2ea'; bx.fillRect(x - 4, y - 22, 8, 22); bx.fillStyle = '#e0dcd0'; for (let r = 0; r < 22; r += 4) bx.fillRect(x - 4, y - 22 + r, 8, 1); bx.fillStyle = '#ffffff'; bx.fillRect(x - 3, y - 24, 6, 3); }; }   // pilares de sal
{ const _faC = fundoArena3; fundoArena3 = function (t) { if (!(AR && AR.costa)) return _faC.apply(this, arguments);
  const g = bx.createLinearGradient(0, 0, 0, GY + 20); g.addColorStop(0, '#8ab8d8'); g.addColorStop(1, '#d8e8f0'); bx.fillStyle = g; bx.fillRect(0, 0, W, GY + 20);
  bx.fillStyle = G.flags.c6Leviata ? '#5a98b8' : '#6a9ab0'; bx.fillRect(0, GY - 6, W, 30);
  for (let i = 0; i < 10; i++) { bx.fillStyle = 'rgba(255,255,255,' + (G.flags.c6Leviata ? 0.5 : 0.15) + ')'; bx.fillRect((hash(i, 3, 3) % W) + (G.flags.c6Leviata ? Math.sin(t / 20 + i) * 4 : 0), GY - 2 + (i % 4) * 4, 10, 1); }
  bx.fillStyle = '#f0ece4'; bx.fillRect(W - 40, GY - 40, 10, 36); bx.fillStyle = '#b83a2a'; for (let i = 0; i < 3; i++) bx.fillRect(W - 40, GY - 36 + i * 11, 10, 4);
  bx.fillStyle = '#d8d4c8'; bx.fillRect(0, GY + 20, W, H); }; }
// a MARÉ: a cada 3 rodadas sobe/desce. Alta: a beira (linhas 2 e 3) vira água onde não tem ninguém; quem está no chão baixo
// (altura 0) fica MOLHADO e LENTO; os bichos do mar se curam 8%. Baixa: a água volta a ser areia.
{ const _nrC = novaRodada; novaRodada = function () {
  const r = _nrC.apply(this, arguments);
  if (AR && AR.costa && !AR.fimFeito && AR.rodada > 1 && AR.rodada % 3 === 0) {
    AR.mare = !AR.mare; sfx('rune'); shake(4);
    if (AR.mare) {
      for (const y of [2, 3]) for (let x = 0; x < COLS; x++) { const c = AR.m[y][x]; if (c.t !== 'agua' && c.t !== 'pedra' && !unidadeEm(x, y) && c.h === 0) { c.mare6 = c.t; c.t = 'agua'; AR.fx.push({ k: 'onda', x, y, t: -((x * 3) % 12) }); } }
      for (const u of AR.u) if (u.hp > 0 && alt3(u.x, u.y) === 0) { if (INIM3[u.id] && INIM3[u.id].mar6 && u.lado === 'e') { const c = Math.round(u.mhp * 0.08); u.hp = Math.min(u.mhp, u.hp + c); num(u, '+' + c, '#8ae8e8'); } else { aplicarEst3(u, 'molhado', 2, 100, true); aplicarEst3(u, 'lento', 1, 100, true); } }
      falaArena('A MARÉ SOBE: a beira afoga, quem está no chão baixo fica MOLHADO e LENTO. O mar cura os dele.');
    } else {
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const c = AR.m[y][x]; if (c.mare6) { c.t = c.mare6; delete c.mare6; } }
      falaArena('A MARÉ DESCE: a areia volta. Sobem conchas e sal.');
    }
  }
  // a âncora: enquanto existir, cura o leviatã 3% por rodada
  if (AR && AR.costa && !AR.fimFeito && AR.rodada > 1) { const an = AR.u.find(u => u.id === 'ancora' && u.lado === 'e' && u.hp > 0), lv = AR.u.find(u => u.id === 'leviata' && u.lado === 'e' && u.hp > 0);
    if (an && lv) { const c = Math.round(lv.mhp * 0.03); lv.hp = Math.min(lv.mhp, lv.hp + c); num(lv, '+' + c, '#ffc040'); AR.fx.push({ k: 'proj', a: { x: cxu(an), y: cyu(an) - 14 }, b: { x: cxu(lv), y: cyu(lv) - 20 }, t: 0, c: '#ffc040' }); }
    if (!an && lv && !AR.ancoraQ6) { AR.ancoraQ6 = true; G.flags.c6AncoraQuebrou = true; lv.atkF = Math.round(lv.atkF * 0.75); lv.atkM = Math.round(lv.atkM * 0.75); aplicarEst3(lv, 'fraco', 3, 100, true); falaArena('A ÂNCORA QUEBROU! O leviatã para de se curar e perde a força: agora é só um bicho ferido.'); } }
  return r;
}; }
// a CONCHA-QUE-CANTA (invenção da Oficina) segura o primeiro silêncio de cada rodada
{ const _ae6c = aplicarEst3; aplicarEst3 = function (u, k, dur, base, quiet) {
  if (AR && AR.costa && k === 'selado' && u && u.lado === 'p' && temInv6 && temInv6('radio') && AR.conchaRod6 !== AR.rodada) { AR.conchaRod6 = AR.rodada; num(u, 'CONCHA', '#e8d8c8'); falaArena('A Concha-que-Canta chia mais alto que o silêncio. (bloqueou o Selado)'); return; }
  return _ae6c.apply(this, arguments);
}; }

// ---------- A ROTA (mapa de caminhos reutilizável para os reinos) ----------
function rota6(R) { const k = 'rota6_' + R.key; return G.flags[k] || (G.flags[k] = { no: R.inicio, feitos: [R.inicio], fog: R.inicio, pv: {} }); }
const ICON6 = { luta: ['Luta', '#c84a3a'], elite: ['Elite', '#a83ac8'], evento: ['Evento', '#3a8ac8'], descanso: ['Descanso', '#e8a030'], tesouro: ['Tesouro', '#e8c840'], mini: ['Mini-chefe', '#c83a6a'], chefe: ['CHEFE', '#8a1a2a'], inicio: ['Partida', '#6a6a6a'], fim: ['Fim', '#6a6a6a'] };
function desenhaRota6(R, t, sel) {
  R.bg(t); const S = rota6(R), N = R.nos, P = id => [N[id].x * W, 26 + N[id].y * 170];
  for (const id in N) for (const j of N[id].liga) { const [a, b] = P(id), [c, d] = P(j); bx.strokeStyle = S.feitos.includes(id) && S.feitos.includes(j) ? '#8a5a2a' : 'rgba(120,90,60,0.5)'; bx.setLineDash([3, 3]); bx.beginPath(); bx.moveTo(a, b); bx.lineTo(c, d); bx.stroke(); bx.setLineDash([]); }
  for (const id in N) { const [x, y] = P(id), n = N[id], [nm, cor] = ICON6[n.tipo], feito = S.feitos.includes(id) && id !== S.no;
    bx.fillStyle = feito ? '#8a8070' : cor; bx.beginPath(); bx.arc(x, y, n.tipo === 'chefe' ? 7 : 5, 0, 7); bx.fill(); bx.strokeStyle = '#2a1a10'; bx.stroke();
    if (id === S.no) { const r = 9 + Math.sin(t / 6) * 1.5; bx.strokeStyle = '#ff5a3a'; bx.beginPath(); bx.arc(x, y, r, 0, 7); bx.stroke(); }
    if (id === sel) { bx.strokeStyle = '#ffffff'; bx.beginPath(); bx.arc(x, y, 11, 0, 7); bx.stroke(); } }
  txt(R.titulo, W / 2, 6, { align: 'center', col: R.corTit || '#5a3a1a' });
}
async function correRota6(R) {
  const S = rota6(R), N = R.nos;
  for (;;) {
    if (S.no === R.fim) return true;
    const ids = N[S.no].liga; let sel = ids[0];
    cena3(t => desenhaRota6(R, t, sel), []); if (V.fade > 0.5) await fadeIn(14);
    const ops = ids.map(id => ({ label: ICON6[N[id].tipo][0] + (N[id].nm ? ': ' + N[id].nm : ''), d: N[id].d || '' }));
    ops.push({ label: 'Grupo e equipamento', d: 'Trocar equipamento (a vida não enche na rota).' });
    const i = await list({ x: -OXW() + Math.max(6, (W - 220) / 2), y: 176, w: 220, title: 'Para onde?', items: ops, desc: n => { sel = ids[n] || sel; return ops[n] && ops[n].d; }, descY: 120, cancel: false });
    if (i === ids.length) { await telaEquip3(); continue; }
    const id = ids[i], n = N[id]; S.no = id; if (!S.feitos.includes(id)) S.feitos.push(id); salvar3();
    if (typeof trecho7 === 'function') await trecho7(R.key, id);
    let ok = true;
    if (n.tipo === 'luta' || n.tipo === 'elite' || n.tipo === 'mini' || n.tipo === 'chefe') { if (n.antes) await n.antes(); ok = await lutaRota6(R, n.luta); if (ok && n.depois) await n.depois(); }
    else if (n.tipo === 'descanso') { S.fog = id; await (n.run ? n.run() : descansoRota6(R)); }
    else if (n.run) await n.run();
    if (!ok) { S.no = S.fog; for (const m of partyPadrao3()) S.pv[m.id] = Math.round(m.mhp * 0.5); await say(R.recuo, 'sis'); }
    salvar3();
  }
}
async function lutaRota6(R, cfg) {
  const S = rota6(R), ps = partyPadrao3();
  await fadeOut(12); const p = arena3(Object.assign({ bioma: 'pedreira', hora: hora3(), seed: ri5(1, 9999) }, R.arena || {}, cfg, { inimigos: cfg.inimigos.slice() })); const A = AR;
  for (const u of A.u) if (u.lado === 'p' && S.pv[u.id] != null) u.hp = Math.max(1, Math.min(u.mhp, S.pv[u.id]));
  if (A.tutMare6) { A.tutMare6 = false; (async () => { await wait(30); falaArena('[A MARÉ: a cada 3 rodadas ela sobe ou desce. Fiquem no ALTO quando ela subir.]'); })(); }
  await fadeIn(12); const r = await p; await fadeOut(14); AR = null;
  if (r === 'win') { for (const u of A.u) if (u.lado === 'p' && !u.invocada && ps.find(m => m.id === u.id)) S.pv[u.id] = Math.max(1, u.hp); return true; }
  return false;
}
async function descansoRota6(R) {
  const S = rota6(R); for (const m of partyPadrao3()) S.pv[m.id] = Math.min(m.mhp, (S.pv[m.id] != null ? S.pv[m.id] : m.mhp) + Math.round(m.mhp * 0.4));
  sfx('heal'); await say('[Descanso: todo mundo recupera 40% da vida. Se cair mais à frente, a gente volta para cá.]', 'sis');
}

// ---------- a ROTA da Costa Calada ----------
const COSTA6 = { key: 'costa', titulo: 'A COSTA CALADA', bg: bgCostaRota6, inicio: 'S', fim: 'F', arena: { costa: true, bioma: 'pedreira' },
  recuo: '[O mar devolveu vocês na última fogueira. Ninguém ficou para trás. Vida pela metade.]',
  nos: {
    S: { tipo: 'inicio', x: 0.10, y: 0.50, liga: ['a1', 'a2'] },
    a1: { tipo: 'luta', nm: 'As salinas', x: 0.24, y: 0.30, liga: ['b1'], d: 'Caranguejos que comem o sal das salinas. A maré começa aqui.', luta: { inimigos: ['caranguejoSal', 'caranguejoSal', 'gaivotaSal'], tensao: 10 } },
    a2: { tipo: 'evento', nm: 'As conchas mudas', x: 0.24, y: 0.72, liga: ['b1', 'b2'], d: 'Uma praia cheia de conchas que não fazem barulho nenhum.', run: () => eventoConchas6() },
    b1: { tipo: 'luta', nm: 'O cais afundado', x: 0.42, y: 0.40, liga: ['c1'], d: 'Os afogados sobem pelo cais. Eles não falam. Eles CALAM.', luta: { inimigos: ['afogado', 'afogado', 'caranguejoSal'] } },
    b2: { tipo: 'tesouro', nm: 'O barco virado', x: 0.42, y: 0.82, liga: ['c1'], d: 'Um barco de pesca de casco para cima. Alguém deixou coisa lá dentro.', run: () => tesouroBarco6() },
    c1: { tipo: 'descanso', nm: 'O farol apagado', x: 0.56, y: 0.56, liga: ['d1', 'd2'], d: 'O farol que não acende. O velho faroleiro mora embaixo.', run: () => descansoFarol6() },
    d1: { tipo: 'elite', nm: 'O ninho das gaivotas', x: 0.70, y: 0.30, liga: ['e1'], d: 'ELITE: o bando inteiro e dois caranguejos velhos. Rende uma bolsa de sal-bento.', luta: { inimigos: ['gaivotaSal', 'gaivotaSal', 'gaivotaSal', 'caranguejoSal', 'caranguejoSal'], tensao: 15 }, depois: async () => { itens3().frasco = (itens3().frasco || 0) + 2; G.cobres3 = (G.cobres3 || 0) + 80; sfx('item'); await say('* No ninho: 2 frascos, 80 cobres e um monte de penas com cristal de sal. A Lume pega uma para o cabelo.'); } },
    d2: { tipo: 'luta', nm: 'A escadaria do farol', x: 0.70, y: 0.76, liga: ['e1'], d: 'Alguém trancou a escada do farol por dentro. Tem afogado na porta.', luta: { inimigos: ['afogado', 'gaivotaSal', 'caranguejoSal'] } },
    e1: { tipo: 'mini', nm: 'O alto do farol', x: 0.80, y: 0.52, liga: ['f1'], d: 'MINI-CHEFE: quem apagou o farol.', antes: () => antesFaroleiro6(), luta: { inimigos: ['faroleiro', 'afogado', 'afogado'], tensao: 20, hora: 21 * 60 }, depois: () => depoisFaroleiro6() },
    f1: { tipo: 'descanso', nm: 'O farol aceso', x: 0.88, y: 0.30, liga: ['G'], d: 'O farol aceso de novo. Daqui se vê o recife onde o mar parou.', run: async () => { await descansoRota6(COSTA6); await say('* Lá embaixo, no recife, a água não mexe. No meio dela, uma coisa brilha cor de âmbar. E alguma coisa ENORME respira sem fazer barulho.'); } },
    G: { tipo: 'chefe', nm: 'O recife calado', x: 0.93, y: 0.66, liga: ['F'], d: 'CHEFE.', antes: () => antesLeviata6(), luta: { inimigos: ['leviata', 'ancora'], tensao: 20, rende: { leviata: 0.5 }, hora: 17 * 60 }, depois: () => depoisLeviata6() },
    F: { tipo: 'fim', x: 0.97, y: 0.9, liga: [] }
  } };
async function eventoConchas6() {
  cena3(t => bgSalgema6(t, 'tarde'), [atorEu(100, 178), atorLume3(134, 174)]); await fadeIn(10);
  await say('* A praia inteira é de conchas. Milhares. Você pega uma e encosta na tampa, por hábito. Não tem barulho de mar lá dentro. Não tem NADA.');
  const r = await escolhaD20('* E se você escutar com o Vão?', [{ curto: 'Escutar com o Vão', txt: 'Dobrar o espaço dentro da concha até ouvir o que sobrou.', teste: { pericia: 'arcanismo', cd: 14 } }, { curto: 'Deixar quieto', txt: 'Concha muda é concha muda.' }], 'n');
  if (r.i === 0 && r.r && r.r.ok) { await say('* Dentro, bem no fundo, uma nota. Uma só. Presa. Como alguém cantando com a mão de outra pessoa tapando a boca.'); await say('[A música do mar não acabou. Ela está PRESA. Alguém está segurando. — E segurando de um lugar só, lá longe, no recife.]', 'sis'); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); await say('[+1 Inspiração. E agora eu sei para onde a gente vai.]', 'sis'); }
  else if (r.i === 0) { await say('* Você dobra o espaço dentro da concha e ela RACHA na sua tampa. Um caco corta a madeira. Dói mais do que devia.'); const S = rota6(COSTA6); for (const m of partyPadrao3()) if (m.id === 'bau') S.pv.bau = Math.max(1, (S.pv.bau != null ? S.pv.bau : m.mhp) - Math.round(m.mhp * 0.1)); }
  else await say('* A Lume enche o bolso de conchas mudas assim mesmo. "Quando o mar voltar, elas voltam junto."');
  await fadeOut(8);
}
async function tesouroBarco6() {
  cena3(t => bgSalgema6(t, 'tarde'), [atorEu(100, 178), atorLume3(134, 174)]); await fadeIn(10);
  await say('* Debaixo do barco: uma caixa de pescador amarrada com corda de três nós. Dentro, 2 frascos, uma tinta e um anzol de osso de baleia.');
  itens3().frasco = (itens3().frasco || 0) + 2; itens3().tinta = (itens3().tinta || 0) + 1; darEquip3('anzolBaleia6'); sfx('item');
  await say('* E uma carta molhada: "Se alguém achar, diga a Marta que eu fui ver o recife. O mar parou e eu fui ver por quê." Ninguém voltou para buscar.');
  await fadeOut(8);
}
EQ3.anzolBaleia6 = { nm: 'Anzol de Osso de Baleia', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { spd: 2, atk: 8 }, fx: [], d: 'De um pescador que foi ver o recife. Pesca o que está escondido. +2 VEL, +8 ATQ.' };
EQ3.salSanta6 = { nm: 'Sal da Santa', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mhp: 70, mdef: 10, def: 4 }, fx: [], d: 'Um punhado do sal dos pés da Irmã Celeste, num saquinho de pano. Não pesa nada. +70 PV, +10 RESIST, +4 DEF.' };
async function descansoFarol6() {
  cena3(t => bgSalgema6(t, 'noite'), [atorEu(96, 178), atorLume3(130, 174), { x: 176, y: 178, img: t => grande5(pessoa5({ k: 'bento6', pele: '#c8986a', cab: '#e8e8e8', corte: 'curto', barba: 'longa', roupa: '#2a4a6a', velho: true, chapeu: 'boina' }, 0, 'f', 'sentado')) }]); await fadeIn(10);
  if (!G.flags.c6Bento) { G.flags.c6Bento = true;
    await say('Quarenta anos acendendo esse farol. Nunca falhou uma noite. Aí, nove noites atrás, subiu um homem de capa cinza. Disse que era da Coroa. Trancou a escada. O farol apagou.', 'bento6');
    await say('Sem farol, os barcos não saem. Sem barco, Salgema não come. E sem o mar cantar, o sal não cura. — A Irmã está segurando a cidade sozinha. Com os pés.', 'bento6');
    if (temInv6('lente')) await say('* O velho vê a pedra-luz no lampião que a Lume carrega e para de falar. "Luz que não precisa de ninguém. — Depois que vocês tirarem aquele homem de lá, eu quero UMA dessas. Por favor."');
  } else await say('* O velho faroleiro esquenta uma sopa de peixe sem peixe. Ninguém reclama.');
  await descansoRota6(COSTA6); await fadeOut(8);
}
async function antesFaroleiro6() {
  cena3(t => bgSalgema6(t, 'noite'), [atorEu(96, 178), atorLume3(130, 174), atorSp('rita', 64, 176), { x: 190, y: 182, img: t => faroleiroArt6(Math.floor(t / 22), '') }]); await fadeIn(12);
  await say('* No alto do farol, a lente gigante está coberta com um pano cinza. Na frente dela, um homem alto de capa cinza segura uma lanterna escura. A máscara dele é lisa. Não reflete o luar.');
  await say('Ordem de cima. O farol fica apagado. — Não é pessoal, baú. Eu não tenho pessoal.', 'faroleiro6');
  await say('Que cima? A Coroa?', 'rita');
  await say('Mais em cima.', 'faroleiro6');
  await say('[Capa que não reflete luz. É a mesma do Norte. Do homem que "não perde". Esse aqui é dos que vigiam por ele.]', 'sis');
  await fadeOut(10);
}
async function depoisFaroleiro6() {
  G.flags.c6Faroleiro = true; G.flags.c6Farol = true;
  cena3(t => bgSalgema6(t, 'noite'), [atorEu(96, 178), atorLume3(130, 174), atorSp('rita', 64, 176)]); await fadeIn(12);
  await say('* O homem cinza cai de joelhos. Antes que alguém chegue perto, a capa dele se fecha sobre ele como uma porta, e não tem mais ninguém lá dentro. Só a capa, dobrada no chão.');
  await say('[Ele não fugiu. Ele foi PUXADO. — Igual ao Cinza do Norte. Alguém recolhe os seus quando eles perdem.]', 'sis');
  await say('* A Rita arranca o pano da lente. A Lume encosta a chama no pavio. O farol de Salgema acende, e o facho gira por cima da cidade inteira, e lá embaixo, uma por uma, janelas se abrem.');
  if (temInv6('lente')) { await say('* E o baú tira da tampa uma pedra-luz do vale e prende no lugar do pavio. Branca, firme, sem tremer. O Mestre Bento chora lá embaixo. Dá para ouvir daqui.'); mudaRel6({ salgema: 1 }); }
  await fadeOut(10);
}
async function antesLeviata6() {
  cena3(t => bgSalgema6(t, 'tarde'), [atorEu(96, 180), atorLume3(130, 176), atorSp('rita', 64, 178), { x: 196, y: 196, img: t => esc6m(leviataArt6(Math.floor(t / 24), ''), 2) }]); await fadeIn(14);
  await say('* O recife. A água parada como vidro. E, saindo dela devagar, sem fazer UM barulho, uma serpente do mar do tamanho de uma rua.');
  await say('* Escamas verde-mar e pérola. Barbatanas de leque. Olhos enormes, molhados, cansados. E na garganta, cravada até a metade, uma ÂNCORA cor de âmbar, presa ao recife por uma corrente.');
  await say('[É ELE. Ele é o canto do mar de Salgema. Toda onda, toda concha, todo sal que cura: é a voz DELE. — Alguém prendeu uma âncora na garganta dele e calou o mar inteiro.]', 'sis');
  await say('Ele está sofrendo. Ele não quer brigar. Ele quer... — Ele quer cantar e não consegue.', 'lume');
  await say('* O leviatã abre a boca para vocês. Não sai som. Só a dor. E a água se levanta junto com ele.');
  await say('[ÂNCORA DE ÂMBAR: enquanto ela existir, ele se CURA toda rodada e o pulso dela SELA vocês. Quebrem a âncora (fraca a LUZ e MORDIDA) e ele perde a força. Ele RENDE na metade da vida: não é para matar. É para soltar. — E a maré continua.]', 'sis');
  await fadeOut(10);
}
async function depoisLeviata6() {
  G.flags.c6Leviata = true; G.flags.c6AncoraQuebrou = true;
  cena3(t => bgSalgema6(t, 'tarde'), [atorEu(96, 180), atorLume3(130, 176), atorSp('rita', 64, 178), { x: 196, y: 196, img: t => esc6m(leviataArt6(Math.floor(t / 24), ''), 2) }]); await fadeIn(14);
  await say('* O leviatã afunda a cabeça na água, cansado. A âncora, rachada, ainda está presa. O baú chega perto. Abre a tampa. E MORDE a âncora.');
  sfx('crit'); shake(10);
  await say('* O âmbar estala entre os dentes como vidro velho. Tem gosto de vela queimada e de alguma coisa muito antiga, que não é sua. Você cospe. Os cacos afundam sem barulho.');
  await say('* Na maior das lascas, gravada pequenininha, uma LANTERNA.');
  await say('[...Eu vi. Eu registrei. — Eu não vou dizer nada agora. Agora é dele.]', 'sis');
  await say('* O leviatã ergue a cabeça. Abre a boca. E CANTA.');
  sfx('heal');
  await say('* É um som grave, que entra pelos pés. A água começa a se mexer. Uma onda. Duas. Mil. Todas as conchas da praia acordam ao mesmo tempo, e as que estão no bolso da Lume também.');
  await say('* A Lume não pede licença. Ela canta junto. A mesma canção que cantou uma vez para um sino velho afundado num rio. O leviatã olha para ela. E responde no mesmo tom.');
  await say('Ele disse obrigado. — Eu não sei como eu sei. Mas ele disse.', 'lume');
  await say('* A serpente afunda devagar, cantando, e o mar de Salgema volta a ser barulhento, salgado e vivo.');
  await fadeOut(16);
  await finalSalgema6();
}
async function finalSalgema6() {
  G.flags.c6Santa = true; G.flags.votos5 = (G.flags.votos5 || ['brann', 'kaarvo']); if (!G.flags.votos5.includes('santa')) G.flags.votos5.push('santa'); darEquip3('salSanta6'); mudaRel6({ salgema: 2 });
  G.humano3 = true;
  cena3(t => bgSalgema6(t, 'noite'), [atorEu(92, 178), atorLume3(126, 174), atorSp('rita', 60, 176), { x: 176, y: 180, img: t => santaArt6(Math.floor(t / 40)) }]); await fadeIn(16);
  await say('* De noite, no santuário de concha, a cidade inteira dorme de janela aberta para ouvir o mar. A Irmã Celeste está sentada nos degraus. Os pés dela, cobertos de sal, finalmente param de brilhar.');
  await say('Nove noites. — Eu tinha esquecido como o mar é barulhento. Que coisa boa, um barulho.', 'santa');
  await say('Eu disse uma vez, numa cidade que afundava, que Deus andava muito ocupado com a enchente. — Ele continua ocupado. Por isso manda um baú.', 'santa');
  await say('A senhora era a freira do sininho de lata! Em Velhágua! Você sabia, baú?', 'lume');
  await say('Eu ando descalça de cidade em cidade, menina. Às vezes a cidade precisa de uma santa. Às vezes só de alguém que toque o sininho na hora certa. É o mesmo trabalho.', 'santa');
  await say('* Ela olha para o baú por muito tempo. Depois para a moça de âmbar, que ninguém mais vê. Ela vê.', 'n');
  await say('Você também está aí. Eu sinto. Cuida dele. Ele carrega mais do que sabe. — E você carrega mais do que diz.', 'santa');
  await say('[...Ela me VÊ. Ninguém me vê. — Eu não sei se gostei disso. Eu acho que gostei.]', 'sis');
  await say('O Brann veio me contar da cadeira riscada. Eu disse que ia pensar. Eu pensei. — O meu voto é seu, ' + (G.flags.nomeDom6 || 'Domínio do Baú') + '. Não por me salvar. Porque você mordeu uma âncora para um bicho que nem sabia falar obrigado.', 'santa');
  await say('* Ela tira um punhado de sal dos próprios pés, amarra num pano e põe na mão do baú.');
  await say('Para quando doer. — E escuta: o que calou o mar não era daqui. Esse âmbar está em mais lugares. Eu sinto, igual se sente febre numa cidade inteira. Os anões estão com frio no fundo da montanha. Vai lá antes que esfriem de vez.', 'santa');
  await say('[VOTO DA SANTA: 3 de 8 (o Brann, o Kaarvo e a Irmã Celeste). GANHOU: SAL DA SANTA (+70 PV, +10 RESIST, +4 DEF). SALGEMA entrou no mapa do Vão. — E ela disse "anões com frio". Fundo-de-Forja.]', 'sis');
  G.flags.visto_salgema = true;
  await fadeOut(16); salvar3();
}

// ---------- a ABERTURA do capítulo ----------
HIST_EXTRA3.push(() => { const F = G.flags; if (!F.c5Fim3 || !F.casaBau6 || !F.oficina6 || F.c6Init) return null; return { nm: 'Cap. 6 — Os reinos pedem', d: 'A concha não para de chamar. É hora de sair de casa.', run: c6Abertura }; });
HIST_EXTRA3.push(() => { const F = G.flags; if (!F.c6Init || F.c6Santa) return null; return { nm: 'Salgema: o mar calado', d: 'A Costa Calada, o farol apagado, o recife.', run: c6Salgema }; });
async function c6Abertura() {
  G.flags.c6Init = true;
  if (!G.flags.sinais6) { G.flags.sinais6 = true; await eventoSinais6(); }
  G.humano3 = true;
  cena3(t => bgCasaBau6(t), [atorEu(104, 174), atorLume3(54, 170), atorSp('rita', 150, 176)]); await fadeIn(16);
  await say('* Na Casa do Baú, em volta da mesa de duas cadeiras, que virou mesa de sete com bancos do Zacarias: a Lume, a Rita, o Tiago, a Neide com a lista, o mordomo com o relógio e o filhote dormindo em cima do mapa.');
  await say('[O Conselho do ' + (G.flags.nomeDom6 || 'Domínio') + '. — Primeira reunião oficial. Eu anoto. Ninguém fala ao mesmo tempo. Tiago, isso foi para você.]', 'sis');
  await say('Os votos. O Brann, por ser o Brann. O Kaarvo, por ter apanhado. Faltam a Santa, o Martelo, a Sentinela e o tal do Dobrador. — Cinco reinos pedindo ajuda. A gente tem um ônibus, um dragão e uma trompa.', 'rita');
  await say('E a Casa. Alguém precisa ficar para a Casa.', 'lume');
  await say('A Casa fica com o vale. O vale já se defendeu antes de existir. — Agora ele tem trompa.', 'me');
  await say('[Salgema primeiro. A Santa é aliada natural, a ferida está aberta e a concha de lá chora mais alto que as outras. Além disso... é o MAR. O ônibus nunca viu o mar.]', 'sis');
  await say('O ônibus nunca viu o mar. — Eu também nunca vi o mar daqui. Bora.', 'tiago');
  await fadeOut(16);
  await viagemOnibus6();
  G.flags.c6Pt = 1; salvar3();
  return c6Salgema();
}
async function viagemOnibus6() {
  let x = -160; const sky = 'tarde';
  cena3(t => { ceu3(t, sky); const hz = 110; bx.fillStyle = '#6a9a5a'; for (let i = 0; i < 6; i++) { const mx = ((i * 140 - t * 0.4) % (W + 200)) - 100; bx.beginPath(); bx.moveTo(mx, hz + 20); bx.lineTo(mx + 70, hz - 20 - (i % 3) * 10); bx.lineTo(mx + 140, hz + 20); bx.fill(); }
    if (t > 200) { const a = Math.min(1, (t - 200) / 120); bx.globalAlpha = a; bx.fillStyle = '#6aa8c8'; bx.fillRect(0, hz - 4, W, 26); for (let i = 0; i < 20; i++) { bx.fillStyle = 'rgba(255,255,255,0.6)'; bx.fillRect((hash(i, 1, 2) % W) + Math.sin(t / 15 + i) * 5, hz + (i % 5) * 4, 8, 1); } bx.globalAlpha = 1; }
    bx.fillStyle = '#8aa858'; bx.fillRect(0, 132, W, 40); bx.fillStyle = '#9a9488'; bx.fillRect(0, 160, W, 26); bx.fillStyle = '#f4f0e0'; for (let i = 0; i < W; i += 24) bx.fillRect((i - t * 2) % (W + 24), 172, 12, 2);
    bx.fillStyle = '#7a9a4a'; bx.fillRect(0, 186, W, H);
    x = Math.min(W / 2 - 72, x + 1.2); const c = onibusArt5(false, 0); bx.drawImage(c, Math.round(x), 172 - c.height + (Math.floor(t / 6) % 2)); luz3(x + 4, 160, 24, '#fff8d0', 0.2); }, []);
  await fadeIn(16);
  await say('* O 31 sai pelo portão do vale, buzina uma vez (o vale inteiro acena da paliçada) e pega a estrada de pedra-batida.');
  await say('* O Tiago dirige do banco do lado, com o pé esticado até o pedal, como sempre. O banco do motorista vai vazio. O boné vai no painel. Ninguém comenta.');
  await say('* A Lume passa a viagem com a testa na janela. O filhote passa a viagem com a cabeça para fora da outra janela, de língua de fogo de fora.');
  for (let i = 0; i < 80; i++) await wait(1);
  await say('* Na curva do segundo dia, o mundo acaba numa linha azul.');
  await say('O MAR! — O ônibus tá vendo o mar! Gente, o 31 tá VENDO o MAR!', 'tiago');
  await say('* O Tiago buzina três vezes. Do outro lado não vem onda nenhuma. O mar está liso, parado, mudo. A buzina volta do horizonte sem eco.');
  await say('[...É bonito. E está errado. Mar não fica quieto assim. — Está todo mundo ouvindo o mesmo silêncio que eu?]', 'sis');
  await fadeOut(16);
}
async function c6Salgema() {
  G.humano3 = true;
  if ((G.flags.c6Pt || 0) < 2) {
    cena3(t => bgSalgema6(t, 'tarde'), [atorEu(92, 178), atorLume3(126, 174), atorSp('rita', 60, 176), { x: 186, y: 180, img: t => santaArt6(Math.floor(t / 40)) }]); await fadeIn(16);
    const rel = (G.flags.rel6 && G.flags.rel6.salgema) || 0;
    await say('* SALGEMA. Uma cidade inteira de tijolo de sal, branca como dente, telhado azul, salinas quadradinhas até a beira. E nenhum barulho. Nem gaivota. Nem onda. Nem gente: as pessoas falam baixo, com medo de acordar alguma coisa.');
    if (rel >= 2) await say('* Mas quando o 31 para na praça, uma criança aponta e grita "É O DOMÍNIO DO BAÚ! O DA CONCHA!" e as janelas se abrem todas de uma vez. A notícia chegou antes de vocês.');
    else if (rel >= 0) await say('* Quando o 31 para na praça, as janelas se abrem de frestinha. Alguém sussurra "é o da concha". Alguém responde "é o do cartaz".');
    else await say('* Quando o 31 para na praça, as janelas se FECHAM. Alguém pendura um pano na porta: "aqui não". O nome do vale chegou aqui torto.');
    await say('* No meio da praça, uma fila. Doentes, velhos, crianças com febre. No fim da fila, sentada num banquinho, uma freira descalça põe a mão na testa de cada um. Os pés dela não são mais pés: são dois montes de sal brilhando.');
    await say('Próximo. — Ah. — Eu conheço essa tampa.', 'santa');
    await say('[Um PILAR. Uma das oito pessoas mais fortes do mundo. E ela está... sentada num banquinho de feira.]', 'sis');
    await say('A senhora é a Santa? — A senhora tá machucada.', 'lume');
    await say('Eu estou trabalhando, menina. — Faz nove noites que o mar parou de cantar. O sal daqui cura porque o mar canta nele. Agora não canta. Então eu curo com o que eu tenho.', 'santa');
    await say('E o que a senhora tem?', 'me');
    await say('Os pés. Por enquanto. — Vocês vieram pelo voto?', 'santa');
    await say('A gente veio pelo mar.', 'me');
    await say('* Ela sorri pela primeira vez. Um sorriso cansado, de quem não dorme.');
    await say('Então desçam a Costa. O farol apagou na mesma noite em que o mar calou. O Mestre Bento sabe o resto. — E voltem. Eu não saio daqui. Eu não posso.', 'santa');
    G.flags.c6Pt = 2; G.flags.visto_salgema = true; salvar3();
    await fadeOut(14);
  }
  const ok = await correRota6(COSTA6);
  if (ok && !G.flags.c6Santa) await finalSalgema6();
  return 'saiu';
}
// Salgema pelo Vão, depois do arco
VIAGEM6.salgema.run = () => visitaSalgema6();
VIAGEM6.salgema.d = () => G.flags.c6Santa ? 'A costa do sal. O mar canta. A Santa está no santuário.' : 'A costa do sal. O mar está calado.';
async function visitaSalgema6() {
  if (!G.flags.c6Santa) { await c6Salgema(); return; }
  cena3(t => bgSalgema6(t, 'tarde'), [atorEu(92, 178), atorLume3(126, 174), { x: 186, y: 180, img: t => santaArt6(Math.floor(t / 40)) }]); await fadeIn(12);
  for (;;) {
    const rel = (G.flags.rel6 && G.flags.rel6.salgema) || 0, pr = Math.round(50 * (1 - rel * 0.1));
    const ops = [{ k: 'bencao', label: 'Bênção do sal', d: 'A Irmã põe a mão na tampa: o grupo cura tudo e as criaturas feridas saram.' }, { k: 'porto', label: 'Mercado do porto', d: 'Frasco ' + pr + 'c (o preço muda com o que Salgema acha de vocês).' }, { k: 'mar', label: 'Ouvir o mar', d: 'Ele canta agora.' }, { k: 'volta', label: 'Voltar pelo Vão', d: '' }];
    const i = await list({ x: -OXW() + Math.max(6, W - 180), y: 50, w: 170, title: 'Salgema', items: ops, desc: n => ops[n] && ops[n].d, descY: 200 });
    const k = i < 0 ? 'volta' : ops[i].k; if (k === 'volta') break;
    if (k === 'bencao') { for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; } for (const c of G.criaturas || []) { c.ferido = false; c.quedas = 0; } sfx('heal'); await say(['Vai com Deus. E com sal.', 'Fecha a tampa quando chover, menino. Madeira molhada é madeira triste.', 'O mar mandou dizer que está ótimo. Eu traduzo, não invento.'][(G.flags.bencao6 = (G.flags.bencao6 || 0) + 1) % 3], 'santa'); }
    if (k === 'mar') await say(['* As ondas quebram e cada uma faz um barulho diferente. As crianças dizem que dá para pedir música.', '* Lá longe, uma barbatana de leque aparece e some. Ele está cantando grave hoje. Os barcos saem cheios.', '* O Mestre Bento acende o farol com a pedra-luz do vale. Ele chama de "a vela teimosa".'][(G.flags.mar6 = (G.flags.mar6 || 0) + 1) % 3]);
    if (k === 'porto') { if ((G.cobres3 || 0) < pr) { await say('* Falta cobre.'); continue; } G.cobres3 -= pr; itens3().frasco = (itens3().frasco || 0) + 1; sfx('item'); }
  }
  await fadeOut(10);
}
const ESC6M = new WeakMap(); function esc6m(c, z) { let g = ESC6M.get(c); if (!g) { g = esc6(c, z); ESC6M.set(c, g); } return g; }
