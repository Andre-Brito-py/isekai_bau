// ================= TEMPORADA 3 — CAPÍTULO 5: A HORA GUARDADA =================
// Bíblia consultada: PRÓXIMO do Cap. 4 (filhote cresce; Batizar; volta a Auren com o Brann; a cadeira riscada; a
// AMPULHETA pela história); OS GUARDADOS (selados em objetos por gente de antes da Coroa; sentem o recipiente vivo; a
// Ampulheta = mordomo educado demais, mexe nas vezes, fica OBCECADA pelo baú; ganha-se derrotando/convencendo, o baú
// ENGOLE e o BATIZAR dá o nome verdadeiro; na luta é cara, fica poucas rodadas, um golpe-lenda); INVOCAÇÕES (só
// engolidas; BATIZAR evolui, custo de PM máximo, poucas vagas; sobem de nível lutando); OS OITO PILARES (o baú vai para a
// OITAVA CADEIRA depois de um feito de potência mundial; o LOBO se move "pelo desafio"; Brann pelos dragões);
// SEGREDOS: o Vesper quer a oitava cadeira (pode aparecer no jogo, nunca no chat); a "luz" não tem nome; o ALMIRANTE
// (o último oitavo) descobriu algo sobre a Rainha e sumiu — só pista. A Audiência do Cap. 3 (c3Aceitou3) pesa aqui.
//
// JOGABILIDADE NOVA:
//  - BATIZAR (sede): dar NOME a uma criatura engolida = forma nomeada (PV x1,4, ATQ x1,3, nome próprio). Custa 6% do PM
//    máximo do baú para sempre. 2 vagas na T3. Criaturas agora SOBEM DE NÍVEL lutando (a cada 2+nv lutas soltas).
//  - O DESAFIO DO LOBO: luta contra um PILAR (Kaarvo). Não precisa matar: "até ele sangrar a metade" (cfg.rende).
//  - A CISTERNA DO RELÓGIO (mapa de caminhos como a travessia, regra nova): a AREIA (12) cai 1 por passo e 1 a mais por
//    luta. Areia a zero = A HORA VIRA: toda luta depois ganha mais um Ponteiro. Nós novos: BANCO DO RELOJOEIRO (descanso),
//    SALA PARADA (o tempo não anda lá: recuperar areia OU preparar emboscada = inimigos LENTOS na próxima luta).
//  - CHEFE A AMPULHETA: a cada 3 rodadas a AREIA VIRA (alterna: o tempo volta = ela cura 10% / o tempo para = o grupo
//    fica LENTO). A 40% ela PARA e pede para servir.
//  - INVOCAÇÃO DE GUARDADO: técnica do baú "Chamar <nome>" (50 Tensão + 20 PM, 1 vez por luta). Fica 3 rodadas.
//    Golpe-lenda ao chegar: HORA ROUBADA (inimigos LENTOS 2 rodadas; aliados com Passo Ligeiro e Seiva).
//  - ARENA DO RELÓGIO: piso de pedra com engaste de latão, pilhas de engrenagem no lugar de pedras, colunas com pêndulo,
//    engrenagens gigantes girando ao fundo, filetes de areia caindo.
//  - SEDE: prédios novos NINHO (filhote +50% XP) e RELÓGIO DA PRAÇA (expedição anda 2 h em vez de 3; depois do cap.);
//    o vale vira VILA no fim (casas novas, lampiões, gente).
// FLAGS: c5Init3, c5Batizar3, c5Treino3, c5Cadeira3, c5Vesper3, c5Lobo3, votos5[], c5Cisterna3 (G.cis5), c5Amp3,
//        nomeAmp3, c5Achado3, c5Fim3, c5FimCard3, faseVila3.

// ================= ARTE =================
function kaarvoArt(f, est) {   // O LOBO DO INVERNO: homem-fera alto, pelo cinza-azulado, peito claro, manto de pele marrom, cicatriz no focinho, olhos azul-gelo
  const k = 'kaa' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(44, 58), b = f % 2, C = ramp('#6a7890'), B = ramp('#d0d8e4'), M = ramp('#6a4a32');
  P.rect(14, 44, 6, 12, C[1]); P.rect(24, 44, 6, 12, C[1]); P.rect(12, 54, 9, 3, '#2a2a34'); P.rect(23, 54, 9, 3, '#2a2a34');   // pernas
  P.poly([[10, 46], [11, 24 + b], [33, 24 + b], [34, 46]], C[2]); P.ball(22, 34 + b, 9, 9, B, { amb: 0.4 });                   // tronco e peito claro
  P.poly([[6, 30 + b], [9, 20 + b], [35, 20 + b], [38, 30 + b], [31, 26 + b], [13, 26 + b]], M[2]); for (let i = 0; i < 7; i++) P.p(8 + i * 4, 29 + b, M[4]);   // manto de pele
  const a = est === 'atk' ? -7 : 0;
  P.rect(4, 26 + b + a, 6, 16, C[2]); P.rect(34, 26 + b, 6, 16, C[2]); for (const x of [3, 5, 7, 9]) P.p(x, 42 + b + a, '#f0f8ff'); for (const x of [34, 36, 38, 40]) P.p(x, 42 + b, '#f0f8ff');   // braços e garras
  P.ball(20, 13 + b, 7, 7, C, { amb: 0.35 }); P.poly([[24, 10 + b], [36, 14 + b], [35, 18 + b], [24, 19 + b]], C[3]); P.rect(26, 16 + b, 9, 2, B[2]); P.p(36, 14 + b, '#14141c');   // cabeça e focinho
  P.poly([[14, 8 + b], [14, -1 + b], [19, 6 + b]], C[1]); P.p(15, 3 + b, '#c88a8a'); P.poly([[20, 6 + b], [23, -1 + b], [25, 7 + b]], C[1]);   // orelhas
  P.rect(22, 11 + b, 2, 2, '#8ae8ff'); P.p(23, 11 + b, '#ffffff'); P.line(25, 12 + b, 30, 18 + b, '#b07070');   // olho e cicatriz
  for (let i = 0; i < 5; i++) P.p(12 + i * 2, 20 + b + (i % 2), B[3]);   // juba de gelo
  if (est === 'atk') { P.rect(28, 18 + b, 7, 2, '#ffffff'); P.p(27, 19 + b, '#ff5a6a'); }
  return A3[k] = P.outline().canvas();
}
function vesperVelhoArt(f) {   // o Acendedor-Mor, depois: magro, casaco escuro de botões queimados, cabelo grisalho, lanterna APAGADA
  const k = 'vsp' + (f % 2); if (A3[k]) return A3[k];
  const P = new Pix(24, 48), b = f % 2, C = ramp('#2a3048');
  P.rect(8, 40, 3, 8, '#1a1a22'); P.rect(13, 40, 3, 8, '#1a1a22');
  P.poly([[5, 42], [7, 15], [17, 15], [19, 42]], C[2]); P.line(12, 16, 12, 41, C[1]); for (let i = 0; i < 4; i++) P.p(13, 19 + i * 5, '#6a5a3a');
  P.ball(12, 9, 5, 6, ramp('#d8c0a8'), { amb: 0.3 }); P.rect(7, 3, 10, 4, '#a8a8b0'); P.p(6, 7, '#a8a8b0'); P.p(17, 7, '#a8a8b0');   // rosto e cabelo grisalho
  P.p(10, 9, '#2a2a3a'); P.p(14, 9, '#2a2a3a'); P.line(10, 12, 14, 12, '#8a6a5a');
  P.rect(18, 26 + b, 1, 6, '#5a5a66'); P.rect(16, 32 + b, 5, 6, '#3a3a44'); P.rect(17, 33 + b, 3, 4, '#1a1a22');                // lanterna apagada
  return A3[k] = P.outline().canvas();
}
function ampulhetaArt(f, est, mini) {   // A AMPULHETA: moldura de latão, dois bulbos, na de cima uma figurinha de areia de fraque que se curva; luvas brancas flutuando
  const k = 'amp' + (f % 4) + est + (mini ? 'm' : ''); if (A3[k]) return A3[k];
  const P = new Pix(44, 64), L = ramp('#c8a050'), V = 'rgba(200,230,255,0.35)', S = ramp('#e8c070');
  P.rect(6, 2, 32, 5, L[2]); P.rect(6, 57, 32, 5, L[2]); P.rect(4, 1, 36, 2, L[3]); P.rect(4, 61, 36, 2, L[1]);
  for (const x of [7, 35]) { P.rect(x, 7, 2, 50, L[1]); P.p(x, 32, L[4]); }
  for (let y = 7; y < 57; y++) { const w = Math.max(1, Math.round(13 * Math.abs((y - 32) / 25) ** 0.8)); P.rect(22 - w, y, w * 2, 1, V); }   // vidro
  const q = f % 4; for (let y = 44 + q; y < 57; y++) { const w = Math.max(1, Math.round(13 * Math.abs((y - 32) / 25) ** 0.8) - 1); P.rect(22 - w, y, w * 2, 1, S[2]); }   // areia de baixo
  P.rect(21, 30, 2, 15, S[3]); P.p(22, 36 + q * 2, S[4]);                                                                         // o fio que cai
  // a figurinha de areia no bulbo de cima: fraque, curvada
  const cur = est === 'atk' ? 0 : (q % 2);
  P.ball(22, 13 + cur, 3, 3, S); P.poly([[18, 26], [19, 17 + cur], [25, 17 + cur], [26, 26]], S[1]); P.poly([[19, 26], [17, 29], [20, 27]], S[1]); P.poly([[25, 26], [27, 29], [24, 27]], S[1]);
  P.p(21, 13 + cur, '#1a1208'); P.p(23, 13 + cur, '#1a1208'); P.rect(21, 18 + cur, 2, 4, '#f4ecd8');
  const g = est === 'atk' ? 6 : Math.round(Math.sin(f) * 1);   // luvas
  P.ball(2 - Math.min(0, -g), 30 + g, 2, 2, ramp('#f4f4f8')); P.ball(42 - Math.max(0, g), 30 - g, 2, 2, ramp('#f4f4f8'));
  return A3[k] = P.outline().canvas();
}
function engrenagemArt(f, est) {   // roda dentada que rola, com um olho de vidro no meio
  const k = 'eng' + (f % 3) + est; if (A3[k]) return A3[k];
  const P = new Pix(30, 30), C = ramp('#9a7a40'), a0 = (f % 3) * 0.35;
  for (let i = 0; i < 10; i++) { const a = a0 + i / 10 * 6.283, x = 15 + Math.cos(a) * 12, y = 15 + Math.sin(a) * 12; P.rect(Math.round(x) - 2, Math.round(y) - 2, 4, 4, C[2]); }
  P.ball(15, 15, 11, 11, C, { amb: 0.4 }); P.ball(15, 15, 6, 6, ramp('#5a4a2a'));
  for (let i = 0; i < 4; i++) { const a = a0 + i * 1.57; P.line(15, 15, Math.round(15 + Math.cos(a) * 10), Math.round(15 + Math.sin(a) * 10), C[1]); }
  P.ball(15, 15, 3, 3, ramp(est === 'atk' ? '#ff5a4a' : '#8ae8ff')); P.p(14, 14, '#ffffff');
  return A3[k] = P.outline().canvas();
}
function ponteiroArt(f, est) {   // mostrador de relógio que anda em pernas finas, com um ponteiro de minuto como lança
  const k = 'pon' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(24, 36), b = f % 2;
  P.line(9, 24, 7 + b * 2, 35, '#3a3a44'); P.line(14, 24, 16 - b * 2, 35, '#3a3a44');
  P.ball(12, 14, 9, 9, ramp('#e8e0c8'), { amb: 0.3 }); P.ball(12, 14, 10, 10, ramp('#8a6a3a')); P.ball(12, 14, 8, 8, ramp('#f0e8d0'));
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; P.p(Math.round(12 + Math.cos(a) * 7), Math.round(14 + Math.sin(a) * 7), '#3a3a44'); }
  P.line(12, 14, 12, 9, '#1a1a22'); P.line(12, 14, 16, 15, '#1a1a22');
  const a = est === 'atk' ? -5 : 0; P.line(20, 30 + a, 22, 4 + a, '#c8c8d0'); P.poly([[21, 4 + a], [22, 0 + a], [23, 4 + a]], '#e8e8f0');
  return A3[k] = P.outline().canvas();
}
function cucoArt(f, est) {   // casinha de cuco com patas; o pássaro de madeira sai e cospe farpas
  const k = 'cuc' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(24, 32), b = f % 2, W_ = ramp('#7a4a2a');
  P.rect(7, 26, 2, 6, '#3a2a1a'); P.rect(15, 26, 2, 6, '#3a2a1a');
  P.rect(4, 10, 16, 17, W_[2]); P.poly([[2, 11], [12, 2], [22, 11]], W_[1]); P.rect(9, 13, 6, 6, '#1a1008');
  for (let i = 0; i < 3; i++) P.rect(6 + i * 5, 22, 2, 3, '#c8a050');
  if (est === 'atk' || b) { P.rect(11, 14, 8, 1, '#5a3a1a'); P.ball(19, 14, 3, 3, ramp('#d8b070')); P.p(22, 14, '#ff8a3a'); P.p(19, 13, '#1a1008'); }
  return A3[k] = P.outline().canvas();
}
function sentinelaArt(f, est) {   // ELITE: o Sentinela de Bronze, um autômato do tamanho de duas portas, peito de mostrador
  const k = 'sen' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(40, 56), b = f % 2, C = ramp('#8a6a3a');
  P.rect(11, 42, 7, 14, C[1]); P.rect(22, 42, 7, 14, C[1]);
  P.ball(20, 30, 15, 14, C, { amb: 0.4 }); P.ball(20, 30, 8, 8, ramp('#e8e0c8')); P.line(20, 30, 20, 24, '#1a1a22'); P.line(20, 30, 25, 31, '#1a1a22');
  const a = est === 'atk' ? -8 : 0; P.rect(1, 22 + a, 6, 22, C[2]); P.rect(33, 22 + b, 6, 22, C[2]); P.ball(4, 46 + a, 4, 4, C); P.ball(36, 46 + b, 4, 4, C);
  P.ball(20, 9 + b, 7, 6, C); P.rect(15, 8 + b, 10, 2, '#1a1a22'); P.rect(17, 8 + b, 2, 2, est === 'atk' ? '#ff4a3a' : '#ffd060'); P.rect(22, 8 + b, 2, 2, est === 'atk' ? '#ff4a3a' : '#ffd060');
  for (let i = 0; i < 3; i++) P.rect(14 + i * 5, 2 + b, 2, 3, C[3]);
  return A3[k] = P.outline().canvas();
}

// ---------- cenários ----------
function engrenagemFundo5(x, y, r, a, cor) {
  bx.fillStyle = cor; bx.beginPath();
  for (let i = 0; i < 24; i++) { const ang = a + i / 24 * 6.283, rr = i % 2 ? r : r * 0.86; bx.lineTo(x + Math.cos(ang) * rr, y + Math.sin(ang) * rr); }
  bx.fill(); bx.fillStyle = 'rgba(0,0,0,0.35)'; bx.beginPath(); bx.arc(x, y, r * 0.45, 0, 7); bx.fill();
  bx.strokeStyle = 'rgba(0,0,0,0.3)'; for (let i = 0; i < 4; i++) { const ang = a + i * 1.57; bx.beginPath(); bx.moveTo(x, y); bx.lineTo(x + Math.cos(ang) * r * 0.8, y + Math.sin(ang) * r * 0.8); bx.stroke(); }
}
function bgCisterna5(t) {   // abóbadas de tijolo, canal d'água, engrenagens na parede, fios de areia caindo do teto
  bx.fillStyle = '#120e14'; bx.fillRect(0, 0, W, H);
  for (let y = 0; y < 150; y += 6) for (let x = (y / 6 % 2) * 7; x < W; x += 14) { bx.fillStyle = (x * 3 + y) % 5 ? '#2a1e1c' : '#33241e'; bx.fillRect(x, y, 13, 5); }
  engrenagemFundo5(W * 0.22, 70, 46, t / 140, '#4a3a22'); engrenagemFundo5(W * 0.22 + 62, 108, 24, -t / 70, '#5a4628'); engrenagemFundo5(W * 0.8, 50, 36, -t / 110, '#3e3220');
  for (let i = 0; i < 4; i++) { const x = W * (0.12 + i * 0.27); bx.fillStyle = '#0c0a10'; bx.beginPath(); bx.moveTo(x - 30, 150); bx.lineTo(x - 30, 70); bx.quadraticCurveTo(x, 30, x + 30, 70); bx.lineTo(x + 30, 150); bx.fill(); }   // arcos
  for (let i = 0; i < 6; i++) { const x = (i * 83 + 40) % W, h = 60 + (i % 3) * 30; bx.fillStyle = 'rgba(232,192,112,0.55)'; bx.fillRect(x, 0, 1, h); if (t % 6 === i % 6) poeira3(x, h, 1, '#e8c070', { g: 0.05, v: 0.2, life: 30 }); bx.fillStyle = '#5a4628'; bx.beginPath(); bx.ellipse(x, 186, 8, 2, 0, 0, 7); bx.fill(); }   // fios de areia
  for (const x of [W * 0.3, W * 0.7]) { bx.fillStyle = '#3a2a1a'; bx.fillRect(x - 1, 96, 2, 10); bx.fillStyle = '#ffb050'; bx.fillRect(x - 2, 106, 4, 5); luz3(x, 108, 40, '#ffb050', 0.2 + Math.sin(t / 9 + x) * 0.04); }
  bx.fillStyle = '#1e1a22'; bx.fillRect(0, 150, W, 90);
  bx.fillStyle = '#16303a'; bx.fillRect(0, 214, W, 26); for (let i = 0; i < 20; i++) { bx.fillStyle = 'rgba(160,220,255,0.25)'; bx.fillRect((i * 37 + t * 0.4) % W, 218 + (i % 3) * 6, 8, 1); }
  vinheta3(0.75);
}
function bgCamara5(t, presa = true) {   // a câmara: uma ampulheta do tamanho de uma casa, acorrentada; dunas de areia; teto de engrenagens
  bx.fillStyle = '#100c10'; bx.fillRect(0, 0, W, H);
  for (let i = 0; i < 7; i++) engrenagemFundo5(i * W / 6, 6, 34 + (i % 2) * 10, (i % 2 ? -1 : 1) * t / 120, i % 2 ? '#3a2c1a' : '#4a3820');
  const cx = W / 2, top = 40, bot = 186;
  if (presa) {
    bx.fillStyle = '#6a5028'; bx.fillRect(cx - 50, top - 8, 100, 10); bx.fillRect(cx - 50, bot - 2, 100, 10);
    bx.fillStyle = '#4a3a20'; bx.fillRect(cx - 44, top, 5, bot - top); bx.fillRect(cx + 39, top, 5, bot - top);
    bx.fillStyle = 'rgba(200,230,255,0.12)'; bx.beginPath(); bx.moveTo(cx - 36, top + 2); bx.quadraticCurveTo(cx - 34, (top + bot) / 2 - 10, cx - 3, (top + bot) / 2); bx.quadraticCurveTo(cx - 34, (top + bot) / 2 + 10, cx - 36, bot - 2); bx.lineTo(cx + 36, bot - 2); bx.quadraticCurveTo(cx + 34, (top + bot) / 2 + 10, cx + 3, (top + bot) / 2); bx.quadraticCurveTo(cx + 34, (top + bot) / 2 - 10, cx + 36, top + 2); bx.fill();
    bx.fillStyle = '#e8c070'; bx.beginPath(); bx.moveTo(cx - 30, bot - 2); bx.quadraticCurveTo(cx, bot - 40, cx + 30, bot - 2); bx.fill();
    bx.fillStyle = 'rgba(232,192,112,0.8)'; bx.fillRect(cx - 1, (top + bot) / 2, 2, 50);   // o fio parado? NÃO: o fio está CAINDO PARA CIMA
    for (let i = 0; i < 6; i++) { const y = bot - 46 - ((t * 0.7 + i * 9) % 50); bx.fillStyle = '#ffe0a0'; bx.fillRect(cx, y, 1, 2); }
    bx.strokeStyle = '#5a5a66'; bx.lineWidth = 2; for (const [x0, y0, x1, y1] of [[0, 60, cx - 44, 90], [W, 60, cx + 44, 90], [0, 170, cx - 44, 150], [W, 170, cx + 44, 150]]) { bx.beginPath(); bx.moveTo(x0, y0); bx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 14, x1, y1); bx.stroke(); } bx.lineWidth = 1;   // correntes
    luz3(cx, (top + bot) / 2, 90, '#e8c070', 0.12 + Math.sin(t / 30) * 0.03);
  }
  bx.fillStyle = '#3a2c1c'; bx.fillRect(0, 186, W, 54); for (let i = 0; i < 6; i++) { bx.fillStyle = '#5a4628'; bx.beginPath(); bx.ellipse((i * 97 + 30) % W, 196 + (i % 3) * 10, 40, 8, 0, 3.14, 6.283); bx.fill(); }
  vinheta3(0.7);
}
function bgSalaoNoite5(t, vela = true) { bgSalao3(t); bx.fillStyle = 'rgba(6,6,20,0.55)'; bx.fillRect(0, 0, W, H); bx.fillStyle = 'rgba(170,190,255,0.10)'; bx.beginPath(); bx.moveTo(W * 0.15, 0); bx.lineTo(W * 0.35, 0); bx.lineTo(W * 0.62, 190); bx.lineTo(W * 0.42, 190); bx.fill();
  if (vela) { const R = Math.min(W / 2 - 22, 136), a = Math.PI + 7.5 / 8 * Math.PI, x = W / 2 + Math.cos(a) * R + 14, y = 168 + Math.sin(a) * 40; bx.fillStyle = '#e8e0d0'; bx.fillRect(x, y - 6, 2, 5); bx.fillStyle = '#ffc060'; bx.fillRect(x, y - 9 + (t % 12 < 6 ? 0 : 1), 2, 3); luz3(x, y - 8, 34, '#ffb050', 0.28); } }

// ---------- arena do RELÓGIO ----------
{ const _a3R = arena3; arena3 = function (cfg) { const p = _a3R.apply(this, arguments); if (AR) { AR.relogio = !!cfg.relogio; if (cfg.relogio) for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (AR.m[y][x].t === 'agua') AR.m[y][x].t = 'terra'; } return p; }; }
{ const _ttR = tileTopo; tileTopo = function (t, v, f) {
  if (!(AR && AR.relogio) || !['grama', 'arvore', 'pedra', 'terra'].includes(t)) return _ttR.apply(this, arguments);
  const k = 'rel' + v + (t === 'terra' ? 't' : ''); if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, CEL), R = ramp(t === 'terra' ? '#5a4632' : '#3e3a40');
  for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, (x === 0 || y === 0) ? R[1] : P.tone(R, 0.5 + ((hash(x, y, v + 13) % 7) - 3) * 0.02, x, y));
  if (t === 'terra') for (let i = 0; i < 5; i++) P.p(hash(i, v, 71) % 16, hash(i, v, 72) % 16, '#e8c070');   // areia espalhada
  else if (v === 1) { for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; P.p(Math.round(8 + Math.cos(a) * 4), Math.round(8 + Math.sin(a) * 4), '#a8843e'); } P.p(8, 8, '#c8a050'); }   // engaste de latão
  return T3C[k] = P.canvas();
}; }
{ const _tpR = tileParede; tileParede = function (h, t) { if (!(AR && AR.relogio)) return _tpR.apply(this, arguments); const k = 'parR' + h; if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, h * HZ); for (let y = 0; y < h * HZ; y++) for (let x = 0; x < CEL; x++) { const tij = (y % 4 === 0) || ((x + (Math.floor(y / 4) % 2) * 4) % 8 === 0); P.p(x, y, tij ? '#1e1614' : (y < 2 ? '#5a4632' : '#3a2a24')); } return T3C[k] = P.canvas(); }; }
{ const _paR = pedraArt; pedraArt = function (v) { if (!(AR && AR.relogio)) return _paR.apply(this, arguments);
  return memo3('cog' + v, () => { const P = new Pix(14, 13), C = ramp('#8a6a3a'); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + v; P.rect(Math.round(7 + Math.cos(a) * 5) - 1, Math.round(7 + Math.sin(a) * 5) - 1, 2, 2, C[2]); } P.ball(7, 7, 4, 4, C); P.ball(7, 7, 1, 1, ramp('#2a2018')); P.ball(11, 10, 2, 2, ramp('#a8843e')); return P.outline().canvas(); }); }; }
{ const _aaR = arvoreArena3; arvoreArena3 = function (x, y, t, i, q) { if (!(AR && AR.relogio)) return _aaR.apply(this, arguments);
  x = Math.round(x); y = Math.round(y); bx.fillStyle = '#4a3a2a'; bx.fillRect(x - 3, y - 30, 6, 30); bx.fillStyle = '#6a5438'; bx.fillRect(x - 4, y - 32, 8, 3); bx.fillRect(x - 4, y - 2, 8, 2);
  const a = Math.sin(t / 25 + i) * 0.5, px = x + Math.sin(a) * 12, py = y - 28 + Math.cos(a) * 12; bx.strokeStyle = '#a8843e'; bx.beginPath(); bx.moveTo(x, y - 28); bx.lineTo(px, py); bx.stroke(); bx.fillStyle = '#c8a050'; bx.beginPath(); bx.arc(px, py, 2.5, 0, 7); bx.fill(); }; }
{ const _faR = fundoArena3; fundoArena3 = function (t) { if (!(AR && AR.relogio)) return _faR.apply(this, arguments);
  bx.fillStyle = '#140e10'; bx.fillRect(0, 0, W, GY + 20);
  for (let i = 0; i < 5; i++) engrenagemFundo5(i * W / 4 + 20, GY - 4, 22 + (i % 2) * 8, (i % 2 ? -1 : 1) * t / 90, i % 2 ? '#3a2c1a' : '#4a3820');
  for (let i = 0; i < 5; i++) { const x = (i * 97 + 30) % W; bx.fillStyle = 'rgba(232,192,112,0.5)'; bx.fillRect(x, 0, 1, GY + 6); }
  bx.fillStyle = '#2a1e1a'; bx.fillRect(0, GY + 6, W, H);
}; }

// ================= INIMIGOS =================
Object.assign(INIM3, {
  engrenagem: { nome: 'Engrenagem-Vigia', mhp: 980, atkF: 104, atkM: 30, defF: 70, defM: 30, vel: 9, ten: 22, des: 6, ps: 3, ia: 'cao', cap: true, spr: (t, s) => engrenagemArt(Math.floor(t / 8), s), manso: f => engrenagemArt(f, ''), xp: 58 },
  ponteiro: { nome: 'Ponteiro', mhp: 560, atkF: 112, atkM: 30, defF: 30, defM: 30, vel: 20, ten: 10, des: 20, ps: 5, ia: 'cao', cap: true, spr: (t, s) => ponteiroArt(Math.floor(t / 10), s), manso: f => ponteiroArt(f, ''), xp: 52 },
  cuco: { nome: 'Cuco de Guarda', mhp: 520, atkF: 60, atkM: 110, defF: 30, defM: 50, vel: 13, ten: 12, des: 12, ps: 3, ia: 'cacador', alcance: 4, cap: true, spr: (t, s) => cucoArt(Math.floor(t / 20), s), manso: f => cucoArt(f, ''), xp: 54 },
  sentinela: { nome: 'Sentinela de Bronze', mhp: 3300, atkF: 138, atkM: 40, defF: 80, defM: 40, vel: 8, ten: 30, des: 4, ps: 3, ia: 'cao', spr: (t, s) => sentinelaArt(Math.floor(t / 24), s), xp: 240 },
  kaarvo: { nome: 'Kaarvo, o Lobo do Inverno', chefe: true, mhp: 11000, atkF: 170, atkM: 70, defF: 60, defM: 50, vel: 19, ten: 30, des: 22, ps: 5, ia: 'cao', spr: (t, s) => kaarvoArt(Math.floor(t / 14), s), xp: 650 },
  ampulheta: { nome: 'A Ampulheta', chefe: true, mhp: 7000, atkF: 80, atkM: 150, defF: 60, defM: 70, vel: 15, ten: 30, des: 14, ps: 3, ia: 'cacador', alcance: 3, spr: (t, s) => ampulhetaArt(Math.floor(t / 16), s), xp: 600 }
});
Object.assign(RES3, { engrenagem: { fisico: 30, faisca: -40, geada: -10 }, ponteiro: { faisca: -30 }, cuco: { brasa: -40, fisico: 10 }, sentinela: { fisico: 35, faisca: -40, vao: 20 }, kaarvo: { geada: 70, brasa: -20, fisico: 10 }, ampulheta: { vao: 40, luz: -20, fisico: 15 } });
Object.assign(ESC3, { engrenagem: 5, ponteiro: 3, cuco: 3, sentinela: 8, kaarvo: 10, ampulheta: 9 });
Object.assign(FRAQ_FIS3, { engrenagem: ['mordida'], ponteiro: ['corte'], cuco: ['corte', 'mordida'], sentinela: ['perfura'], kaarvo: ['perfura'], ampulheta: ['mordida'] });
Object.assign(MOVES3, {
  engrenagem: [
    { nm: 'Atropelo', alc: [1, 2], reta: true, pow: 1.1, def: { k: 'desvio' }, p: 3 },
    { nm: 'Dentes de Ferro', alc: [1, 1], pow: 0.45, hits: 3, def: { k: 'seq', n: 3 }, st: ['quebrado', 2, 40], p: 2, rec: 2 }],
  ponteiro: [
    { nm: 'Minuto', alc: [1, 1], pow: 0.55, hits: 2, def: { k: 'seq', n: 2 }, p: 3 },
    { nm: 'Hora Cheia', alc: [1, 2], reta: true, pow: 1.2, def: { k: 'anel' }, p: 2, rec: 2 }],
  cuco: [
    { nm: 'Farpa', alc: [2, 4], pow: 0.95, def: { k: 'desvio' }, p: 3 },
    { nm: 'Cuco!', alc: [1, 4], pow: 0.4, largo: true, def: { k: 'anel' }, st: ['tonto', 1, 45], p: 2, rec: 3 }],
  sentinela: [
    { nm: 'Punho de Bronze', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, p: 3 },
    { nm: 'Badalada', alc: [1, 2], pow: 0.7, largo: true, def: { k: 'anel' }, st: ['tonto', 1, 50], p: 2, rec: 2 },
    { nm: 'Meio-Dia', alc: [1, 3], pow: 2.0, def: { k: 'anel' }, prep: true, p: 2, rec: 3 }],
  kaarvo: [
    { nm: 'Mordida do Inverno', alc: [1, 1], pow: 1.05, tipo: 'geada', def: { k: 'anel' }, st: ['lento', 1, 45], p: 3 },
    { nm: 'Salto do Lobo', alc: [2, 4], reta: true, pow: 1.0, def: { k: 'desvio' }, p: 3, rec: 1 },
    { nm: 'Garras em Rajada', alc: [1, 1], pow: 0.35, hits: 4, def: { k: 'seq', n: 4 }, p: 2, rec: 2 },
    { nm: 'Uivo', alc: [1, 3], pow: 0.3, largo: true, def: { k: 'anel' }, st: ['fraco', 2, 60], p: 2, rec: 3 },
    { nm: 'A Mordida da Cadeira', alc: [1, 2], pow: 2.2, def: { k: 'anel' }, prep: true, p: 2, rec: 3 }],
  ampulheta: [
    { nm: 'Ponteiro de Vidro', alc: [1, 3], pow: 1.0, def: { k: 'desvio' }, p: 3 },
    { nm: 'Areia nos Olhos', alc: [1, 3], pow: 0.5, largo: true, def: { k: 'desvio' }, st: ['tonto', 1, 50], p: 2, rec: 2 },
    { nm: 'Com Licença, um Atraso', alc: [1, 3], pow: 0.4, def: { k: 'agarrao' }, st: ['lento', 2, 100], prende: true, p: 2, rec: 2, quer: 'bau' },
    { nm: 'O Minuto Roubado', alc: [1, 3], pow: 2.0, largo: true, def: { k: 'anel' }, prep: true, p: 2, rec: 3 }]
});
Object.assign(XP3, { engrenagem: 62, ponteiro: 56, cuco: 58, sentinela: 260, kaarvo: 700, ampulheta: 650 });
Object.assign(COBRE3, { engrenagem: 14, ponteiro: 10, cuco: 12, sentinela: 90, kaarvo: 0, ampulheta: 0 });
Object.assign(DROP3, { engrenagem: [['tinta', 0.2]], cuco: [['frasco', 0.12]], sentinela: [['frasco', 1], ['pluma', 0.5]] });
Object.assign(ARMA3, { engrenagem: { nm: 'Atropelo', min: 1, max: 1, forma: 'unico', pow: 1 }, ponteiro: { nm: 'Minuto', min: 1, max: 1, forma: 'unico', pow: 0.95 }, cuco: { nm: 'Farpa', min: 2, max: 4, forma: 'unico', pow: 0.9, mag: true, visao: true },
  ampulhetaG: { nm: 'Ponteiro de Areia', min: 1, max: 3, forma: 'perfura', pow: 1.0, mag: true } });
Object.assign(PASSOS3, { ampulhetaG: 3 });

// ---------- "RENDE": a luta acaba quando o chefe cai a uma fração (Pilar não morre num duelo; a Ampulheta para) ----------
{ const _a3Re = arena3; arena3 = function (cfg) { const p = _a3Re.apply(this, arguments); if (AR && cfg.rende) AR.rende = cfg.rende; return p; }; }
{ const _cfR = checarFim; checarFim = function () {
  if (AR && AR.rende && !AR.fimFeito) for (const [id, fr] of Object.entries(AR.rende)) { const e = AR.u.find(u => u.id === id && u.lado === 'e'); if (e && e.hp > 0 && e.hp <= e.mhp * fr) {
    AR.fimFeito = true; const r = AR.res; e.hp = Math.max(1, e.hp); falaArena(e.nome + (id === 'kaarvo' ? ' recua e ri: "CHEGA!"' : ' PARA.')); sfx('crit'); shake(8); setTimeout(() => r('win'), 1100); return true; } }
  return _cfR.apply(this, arguments);
}; }
// ---------- a AREIA VIRA (chefe Ampulheta), a cada 3 rodadas ----------
{ const _nrA = novaRodada; novaRodada = function () {
  const r = _nrA.apply(this, arguments);
  if (AR && !AR.fimFeito) {
    const amp = AR.u.find(u => u.id === 'ampulheta' && u.lado === 'e' && u.hp > 0);
    if (amp && AR.rodada > 1 && AR.rodada % 3 === 0) {
      AR.virou = (AR.virou || 0) + 1; shake(6); sfx('rune');
      if (AR.virou % 2) { const c = Math.round(amp.mhp * 0.1); amp.hp = Math.min(amp.mhp, amp.hp + c); num(amp, '+' + c, '#e8c070'); falaArena('A AREIA VIRA: o tempo dela anda para trás (cura).'); }
      else { for (const o of AR.u) if (o.lado === 'p' && o.hp > 0) aplicarEst3(o, 'lento', 1, 100, true); falaArena('A AREIA VIRA: o tempo de vocês PARA (todos LENTOS).'); }
      poeira3(cxu(amp), cyu(amp) - 20, 24, '#e8c070', { v: 1.6 });
    }
    // Guardado invocado: fica 3 rodadas
    for (const u of AR.u) if (u.guardado && u.hp > 0) { u.dura--; if (u.dura <= 0) { u.hp = 0; u.capturado = true; falaArena(u.nome + ' faz uma mesura e volta para a tampa.'); poeira3(cxu(u), cyu(u) - 12, 14, '#e8c070', { g: -0.03 }); } }
  }
  return r;
}; }
// ---------- criaturas sobem de nível lutando; BATIZADAS ficam mais fortes ----------
{ const _vt5 = vitoria3; vitoria3 = async function (A) {
  await _vt5.apply(this, arguments);
  const sub = [];
  for (const u of A.u) if (u.invocada && u.cria && !u.guardado) { const c = u.cria; c.xp = (c.xp || 0) + 1; if (c.xp >= 2 + c.lv) { c.xp = 0; c.lv++; sub.push((c.batizado || c.nome) + ' subiu para o nível ' + c.lv + '!'); } }
  if (G.flags.c5Ninho3 || (vila3().pred || {}).ninho) { const fu = A.u.find(u => u.id === 'filhote' && u.lado === 'p'); if (fu) { const m = filhote3(); if (m) { const bonus = Math.round((A.u.filter(u => u.lado === 'e').reduce((s, u) => s + (XP3[u.id] || 20), 0)) * 0.5); m.xp3 = (m.xp3 || 0) + bonus; while (m.xp3 >= xpProx3(m.lv)) { m.xp3 -= xpProx3(m.lv); m.lv++; m.mhp = Math.round(m.mhp * 1.05); m.atkF = Math.round(m.atkF * 1.04); m.atkM = Math.round(m.atkM * 1.04); sub.push(m.nome + ' subiu para o nível ' + m.lv + ' (Ninho)!'); } } } }
  if (sub.length) { sfx('item'); await panel(sub, { title: 'INVENTÁRIO VIVO', x: -OXW() + Math.max(8, (W - 260) / 2), y: 90, w: Math.min(W - 16, 260) }); }
}; }
{ const _so5 = soltar; soltar = async function (u, x, y) {
  const n0 = AR.u.length; await _so5.apply(this, arguments);
  const inv = AR.u.length > n0 ? AR.u[AR.u.length - 1] : null;
  if (inv && inv.cria && inv.cria.batizado) { inv.mhp = Math.round(inv.mhp * 1.4); inv.hp = inv.mhp; inv.atkF = Math.round(inv.atkF * 1.3); inv.atkM = Math.round((inv.atkM || 0) * 1.3); inv.nome = inv.cria.batizado; num(inv, inv.nome.toUpperCase(), '#ffd890'); }
}; }

// ---------- GUARDADO: a técnica "Chamar" ----------
TEC3.chamarAmp = { quem: 'bau', lv: 1, get nm() { return 'Chamar ' + (G.flags.nomeAmp3 || 'a Ampulheta'); }, ac: 4, t: 50, pm: 20, rec: 99, alvo: 'si',
  get d() { return 'GUARDADO. ' + (G.flags.nomeAmp3 || 'A Ampulheta') + ' sai da tampa por 3 rodadas. Ao chegar: HORA ROUBADA (inimigos LENTOS 2 rodadas; aliados com Passo Ligeiro e Seiva). 1 vez por luta.'; },
  run: async (u) => {
    if (AR.u.some(o => o.guardado && o.hp > 0)) { falaArena('Já está aqui.'); return; }
    const [x, y] = livrePerto3(u.x, u.y), nm = G.flags.nomeAmp3 || 'Ampulheta', lv = u.lv || 40;
    const A = novaUnidade({ id: 'ampulhetaG', nome: nm, lv, mhp: 2400 + lv * 20, mmp: 0, atkF: 80, atkM: 120 + lv, defF: 60, defM: 80, vel: 16, ten: 30, des: 14, dom: 0, ps: 3, spr: (t, s) => ampulhetaArt(Math.floor(t / 16), s), invocada: true, guardado: true, ia: null }, 'p', x, y);
    A.dura = 3; AR.u.push(A); AR.fila.unshift(A);
    u.st.atk = 24; sfx('door'); await wait(8); await corteSuper3(u, 'HORA ROUBADA');
    for (const o of AR.u) if (o.hp > 0) { if (o.lado === 'e') aplicarEst3(o, 'lento', 2, 100, true); else { aplicarEst3(o, 'esquiva', 1, 100, true); aplicarEst3(o, 'regen', 2, 100, true); } }
    poeira3(cx3(x), pyc(x, y) - 10, 30, '#e8c070', { v: 1.8 }); falaArena(nm + ': "Com a sua licença, mestre. Eu cuido do relógio."'); await wait(30);
  } };
{ const _td5 = tecsDe3; tecsDe3 = function (u) { const L = _td5.apply(this, arguments); return G.flags.c5Amp3 ? L : L.filter(k => k !== 'chamarAmp'); }; }

// ================= BATIZAR (sede) =================
// v42: as vagas de NOME crescem com o baú (pedido do usuário: no máximo 4): 2; 3 no nível 45; 4 no nível 60
function vagasNome3() { const b = (G.grupo3 || []).find(m => m.id === 'bau'), lv = (b && b.lv) || 30; return Math.min(4, 2 + (lv >= 45 ? 1 : 0) + (lv >= 60 ? 1 : 0)); }
function batizados3() { return (G.criaturas || []).concat((typeof viveiro7 === 'function' && viveiro7()) || []).filter(c => c.batizado).length; }   // v42: conta baú E Viveiro (antes, mandar um batizado ao Viveiro liberava um nome)
async function telaBatizar3() {
  if (!G.criaturas || !G.criaturas.length) { await say('[O inventário vivo está vazio. Para batizar, primeiro engula alguém: uma criatura com 40% da vida ou menos.]', 'sis'); return; }
  const ops = G.criaturas.map(c => ({ label: (c.batizado ? c.batizado + ' (' + INIM3[c.id].nome + ')' : c.nome), right: 'nv ' + c.lv, d: c.batizado ? 'Já tem nome. PV x1,4, ATQ x1,3. Sobe de nível lutando (' + (c.xp || 0) + '/' + (2 + c.lv) + ').' : 'Sem nome. Sobe de nível lutando (' + (c.xp || 0) + '/' + (2 + c.lv) + '). Batizar: PV x1,4, ATQ x1,3, nome próprio.', disabled: !!c.batizado }));
  const i = await list({ x: -OXW() + Math.max(6, (W - 220) / 2), y: 60, w: 220, title: 'Batizar (' + batizados3() + '/' + vagasNome3() + ' nomes)', items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true });
  if (i < 0) return; const c = G.criaturas[i]; if (c.batizado) return;
  if (batizados3() >= vagasNome3()) { await say('[Não. O Grimório só segura ' + vagasNome3() + ' nomes de criatura agora. Cada nome é um pedaço seu escrito fora de você. (Mais um nome cabe no nível 45 e outro no 60; no máximo 4. Para abrir vaga antes, só libertando um batizado.)]', 'sis'); return; }
  const bau = G.grupo3.find(m => m.id === 'bau'), custo = Math.round((bau.mmp || 100) * 0.06);
  const r = await escolhaD20('* Batizar ' + c.nome + '? O nome fica escrito no Grimório para sempre. (PM máximo do baú -' + custo + ')', [{ curto: 'Batizar', txt: 'Escrever o nome.' }, { curto: 'Agora não', txt: 'Deixar para depois.' }], 'n');
  if (r.i !== 0) return;
  let nm = ''; for (let k = 0; k < 3 && !nm; k++) nm = ((await textInput('O nome verdadeiro', '', 12, 'Como ' + c.nome + ' vai se chamar? (até 12 letras)')) || '').trim();
  if (!nm) return;
  c.batizado = nm; bau.mmp = Math.max(20, (bau.mmp || 100) - custo); bau.mp = Math.min(bau.mp || 0, bau.mmp);
  sfx('rune'); shake(4);
  await say('* A tampa abre sozinha. Uma linha nova no Grimório, em letra vermelha, escrita por uma mão que é a sua e não é: "' + nm + '".');
  await say('* De dentro, ' + c.nome + ' para de rosnar. Ele... ELE escuta o nome. E responde, do jeito dele.');
  await say('[Registrado. ' + nm + ' agora é alguém. Não é mais "um ' + INIM3[c.id].nome.toLowerCase() + '". — Isso custou um pedaço do seu PM. Valeu cada gota.]', 'sis');
}
SEDE_EXTRA3.push({ k: 'batizar', label: 'Batizar', cond: () => !!G.flags.c5Batizar3, d: 'Dar NOME a uma criatura engolida: ela vira alguém (mais forte). Poucas vagas. Custa PM máximo do baú.', run: telaBatizar3 });

// ---------- prédios novos ----------
Object.assign(PRED3, {
  ninho: { nm: 'Ninho do filhote', custo: { pedra: 10, madeira: 6, couro: 4 }, d: 'Pedra quente e palha. O filhote dorme lá e acorda maior: +50% de XP para ele em toda luta.' },
  relogio: { nm: 'Relógio da praça', custo: { madeira: 10, ferro: 8, pedra: 6 }, d: 'Uma torre com o relógio que a Ampulheta acerta todo dia. Expedições andam 2 h em vez de 3, e Descansar dá +1 Inspiração extra.' }
});
// por que um prédio está trancado mesmo com o material (aparece na descrição e ao tentar construir)
var PRED_TRAVA3 = { ninho: () => filhote3() ? '' : 'o ninho é para o filhote, e o ovo ainda não chocou.', relogio: () => G.flags.c5Amp3 ? '' : 'falta alguém no vale que saiba acertar um relógio de verdade.' };
{ const _pc5 = podeConstruir3; podeConstruir3 = function (k) { if (k === 'ninho' && !filhote3()) return false; if (k === 'relogio' && !G.flags.c5Amp3) return false; return _pc5.apply(this, arguments); }; }
{ const _fp5 = typeof falaPredio3 === 'function' ? falaPredio3 : null; if (_fp5) falaPredio3 = async function (k) {
  if (k === 'ninho') { await say('* Uma roda de pedra chata, palha seca, e as pedras de fogueira que o ' + ((filhote3() || {}).nome || 'filhote') + ' mais gosta. Ele deita na hora. Ronca fumacinha.'); return; }
  if (k === 'relogio') { await say('* A torre sobe em três dias. No quarto, ' + (G.flags.nomeAmp3 || 'a Ampulheta') + ' sobe a escada de manhã cedo e acerta o ponteiro com uma luva branca. "Agora, sim. Um vale civilizado."'); return; }
  return _fp5.apply(this, arguments); }; }
{ const _ex5 = expedicao3; expedicao3 = async function (k) { const h0 = G.hora3; const r = await _ex5.apply(this, arguments); if (temPred3('relogio') && G.hora3 - h0 >= 180) G.hora3 -= 60; return r; }; }
{ const _ds5 = descansar3; descansar3 = async function () { const r = await _ds5.apply(this, arguments); if (temPred3('relogio')) G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); return r; }; }
SEDE_HUD3.push(t => {   // desenha o ninho, a torre do relógio e, se for vila, casas novas
  const V3 = vila3();
  if (G.flags.faseVila3 >= 2) for (let i = 0; i < 4; i++) { const x = 40 + i * 30, y = 118 + (i % 2) * 6; bx.fillStyle = '#6a4a32'; bx.fillRect(x, y, 22, 16); bx.fillStyle = '#8a3a2a'; bx.beginPath(); bx.moveTo(x - 3, y + 1); bx.lineTo(x + 11, y - 9); bx.lineTo(x + 25, y + 1); bx.fill(); bx.fillStyle = (hora3() % 1440) > 18 * 60 || (hora3() % 1440) < 6 * 60 ? '#ffd070' : '#2a2030'; bx.fillRect(x + 8, y + 5, 5, 5); if (i % 2 === 0 && t % 30 === 0) poeira3(x + 18, y - 8, 1, 'rgba(200,200,210,0.6)', { g: -0.02, v: 0.2, life: 80 }); }
  if (V3.pred.ninho) { const x = 34, y = 200; bx.fillStyle = '#5a5a66'; bx.beginPath(); bx.ellipse(x, y, 20, 7, 0, 0, 7); bx.fill(); bx.fillStyle = '#c8a860'; bx.beginPath(); bx.ellipse(x, y - 1, 15, 4, 0, 0, 7); bx.fill(); if (t % 20 === 0) poeira3(x + rand(-8, 8), y - 4, 1, '#ff9a40', { g: -0.03, v: 0.2, life: 40 }); }
  if (V3.pred.relogio) { const x = 20, y = 150; bx.fillStyle = '#7a6a5a'; bx.fillRect(x - 7, y - 54, 14, 54); bx.fillStyle = '#5a3a2a'; bx.beginPath(); bx.moveTo(x - 10, y - 54); bx.lineTo(x, y - 68); bx.lineTo(x + 10, y - 54); bx.fill(); bx.fillStyle = '#f0e8d0'; bx.beginPath(); bx.arc(x, y - 44, 5, 0, 7); bx.fill();
    const m = (hora3() % 720) / 720 * 6.283, mi = (hora3() % 60) / 60 * 6.283; bx.strokeStyle = '#1a1a22'; bx.beginPath(); bx.moveTo(x, y - 44); bx.lineTo(x + Math.sin(m) * 3, y - 44 - Math.cos(m) * 3); bx.moveTo(x, y - 44); bx.lineTo(x + Math.sin(mi) * 4, y - 44 - Math.cos(mi) * 4); bx.stroke(); }
});
SEDE_HUD3[SEDE_HUD3.length - 1]._bg = true;
SEDE_ATORES3.push(a => { if (G.flags.c5Fim3) a.push({ x: 176, y: 176, img: t => ampulhetaArt(Math.floor(t / 16), '', true) }); });

// ================= A CISTERNA DO RELÓGIO (mapa de caminhos com AREIA) =================
const CIS5 = {
  nome: 'A Cisterna do Relógio',
  nos: {
    S: { x: 16, y: 104, tipo: 'inicio', liga: ['a1', 'b1'] },
    a1: { x: 54, y: 60, tipo: 'luta', liga: ['a2', 'b2'], inim: ['engrenagem', 'ponteiro'] },
    b1: { x: 54, y: 146, tipo: 'parado', liga: ['b2', 'c2'] },
    a2: { x: 94, y: 42, tipo: 'tesouro', liga: ['a3'] },
    b2: { x: 94, y: 104, tipo: 'luta', liga: ['a3', 'b3'], inim: ['cuco', 'cuco', 'ponteiro'] },
    c2: { x: 94, y: 162, tipo: 'evento', ev: 'almirante', liga: ['b3'] },
    a3: { x: 136, y: 70, tipo: 'banco', liga: ['a4', 'b4'] },
    b3: { x: 136, y: 140, tipo: 'elite', liga: ['b4', 'c4'], inim: ['sentinela', 'ponteiro'] },
    a4: { x: 176, y: 48, tipo: 'luta', liga: ['F'], inim: ['engrenagem', 'cuco', 'ponteiro'] },
    b4: { x: 176, y: 106, tipo: 'evento', ev: 'relojoeiro', liga: ['F'] },
    c4: { x: 176, y: 164, tipo: 'banco', liga: ['F'] },
    F: { x: 220, y: 104, tipo: 'fim', liga: [] }
  }
};
Object.assign(NOTIPO3, { banco: ['Banco do relojoeiro', '#ffa040'], parado: ['Sala parada', '#8ae8ff'] });
{ const _ico5 = icoNo3; icoNo3 = function (tipo, x, y, c) {
  x = Math.round(x); y = Math.round(y);
  if (tipo === 'banco') { bx.fillStyle = c; bx.fillRect(x - 4, y, 9, 2); bx.fillRect(x - 3, y + 2, 1, 2); bx.fillRect(x + 3, y + 2, 1, 2); bx.fillRect(x - 4, y - 3, 1, 3); return; }
  if (tipo === 'parado') { bx.fillStyle = c; bx.fillRect(x - 3, y - 4, 7, 1); bx.fillRect(x - 3, y + 3, 7, 1); bx.fillRect(x - 2, y - 3, 5, 1); bx.fillRect(x - 1, y - 2, 3, 1); bx.fillRect(x, y - 1, 1, 2); bx.fillRect(x - 1, y + 1, 3, 1); bx.fillRect(x - 2, y + 2, 5, 1); return; }
  return _ico5.apply(this, arguments);
}; }
function cis5() { G.cis5 = G.cis5 || { no: 'S', feitos: ['S'], banco: 'S', pv: {}, areia: 12, embosc: false }; return G.cis5; }
function desenhaCis5(t, sel) {
  bgCisterna5(t); bx.fillStyle = 'rgba(10,8,14,0.45)'; bx.fillRect(0, 0, W, H);
  const T = cis5(), N = CIS5.nos, X = n => W / 2 + (n.x - 120) * Math.min(1.45, (W - 20) / 230), Y = n => n.y;
  for (const [id, n] of Object.entries(N)) for (const l of n.liga) { const m = N[l], feito = T.feitos.includes(id) && T.feitos.includes(l); bx.strokeStyle = feito ? '#e8c070' : 'rgba(232,210,170,0.3)'; bx.setLineDash(feito ? [] : [3, 3]); bx.beginPath(); bx.moveTo(X(n), Y(n)); bx.lineTo(X(m), Y(m)); bx.stroke(); }
  bx.setLineDash([]);
  const prox = N[T.no].liga;
  for (const [id, n] of Object.entries(N)) {
    const [nm, cor] = NOTIPO3[n.tipo], x = X(n), y = Y(n), feito = T.feitos.includes(id), aqui = T.no === id, pode = prox.includes(id), s = sel === id, r = n.tipo === 'elite' || n.tipo === 'fim' ? 9 : 7, p = (Math.sin(t / 8) + 1) / 2;
    if (pode) { bx.fillStyle = `rgba(255,240,200,${0.12 + p * 0.15})`; bx.beginPath(); bx.arc(x, y, r + 5 + (s ? 3 : 0), 0, 7); bx.fill(); }
    bx.fillStyle = feito && !aqui ? '#4a4038' : '#1a1418'; bx.beginPath(); bx.arc(x, y, r, 0, 7); bx.fill();
    bx.strokeStyle = s ? '#ffffff' : cor; bx.lineWidth = s ? 2 : 1; bx.beginPath(); bx.arc(x, y, r, 0, 7); bx.stroke(); bx.lineWidth = 1;
    icoNo3(n.tipo, x, y, feito && !aqui ? '#7a7066' : cor);
    if (aqui) bx.drawImage(atorMini3(t), Math.round(x - 7), Math.round(y - r - 16));
  }
  bx.fillStyle = 'rgba(14,10,12,0.8)'; bx.fillRect(4, 4, 160, 26); txt(CIS5.nome, 8, 5, { col: '#f0e0c0' });
  // a ampulhetinha da AREIA
  const a = T.areia; bx.fillStyle = '#c8a050'; bx.fillRect(8, 17, 7, 1); bx.fillRect(8, 27, 7, 1); bx.fillStyle = '#e8c070'; bx.fillRect(9, 18 + Math.round((12 - a) / 12 * 4), 5, Math.max(0, Math.round(a / 12 * 4))); bx.fillRect(9, 26 - Math.round((12 - a) / 12 * 4), 5, Math.round((12 - a) / 12 * 4)); bx.fillRect(11, 22, 1, 2);
  txt(a > 0 ? 'Areia ' + a : 'A HORA VIROU', 18, 17, { col: a > 3 ? '#e8c070' : '#ff7a6a' });
  let gx = 90; for (const m of partyPadrao3()) { const pv = T.pv[m.id] != null ? T.pv[m.id] : m.mhp; bx.fillStyle = '#2a2030'; bx.fillRect(gx, 20, 14, 4); bx.fillStyle = pv / m.mhp < 0.35 ? '#ff5a5a' : '#5aff8a'; bx.fillRect(gx, 20, Math.round(14 * pv / m.mhp), 4); gx += 17; }
}
function descNo5(id) {
  const n = CIS5.nos[id]; if (!n) return ''; const nms = () => (n.inim || []).map(k => INIM3[k].nome).filter((v, i, a) => a.indexOf(v) === i).join(', ');
  return ({ luta: 'Luta: ' + nms() + '. (Luta gasta 1 de areia a mais.)', elite: 'ELITE: ' + nms() + '. Difícil; prêmio bom.', evento: 'Alguma coisa aqui ficou parada no tempo. Teste de dado.', banco: 'Um banco de relojoeiro: descansar ou acertar a areia.', tesouro: 'Um armário de relojoeiro trancado.', parado: 'Uma sala onde o tempo NÃO ANDA. Dá para roubar um pouco dele.', fim: 'A Câmara. Lá dentro, alguma coisa conta.' })[n.tipo] || '';
}
async function cisterna5() {
  const T = cis5(), N = CIS5.nos;
  for (;;) {
    if (T.no === 'F') return true;
    let sel = N[T.no].liga[0];
    V.scene = 'cena'; cena3(t => desenhaCis5(t, sel), []); if (V.fade > 0.5) await fadeIn(14);
    const ids = N[T.no].liga, ops = ids.map(id => ({ label: NOTIPO3[N[id].tipo][0], d: descNo5(id) }));
    ops.push({ label: 'Grupo e equipamento', d: 'Trocar equipamento (a vida não enche).' });
    const i = await list({ x: -OXW() + Math.max(6, (W - 210) / 2), y: 176, w: 210, title: 'Para onde?', items: ops, desc: n => { sel = ids[n] || sel; return ops[n] && ops[n].d; }, descY: 120, cancel: false });
    if (i === ids.length) { await telaEquip3(); continue; }
    const id = ids[i], n = N[id];
    const a0 = T.areia; T.areia = Math.max(0, T.areia - 1 - ((n.tipo === 'luta' || n.tipo === 'elite') ? 1 : 0));
    T.no = id; if (!T.feitos.includes(id)) T.feitos.push(id); salvar3();
    if (typeof trecho7 === 'function') await trecho7('cisterna', id);
    if (a0 > 0 && T.areia === 0) { cena3(t => bgCisterna5(t), [atorEu(110, 178), atorLume3(146, 176)]); await fadeIn(10); shake(10); sfx('crit'); await say('* Um estalo enorme, lá do fundo. Todas as engrenagens da parede param ao mesmo tempo... e voltam a girar AO CONTRÁRIO.'); await say('[A hora virou. Daqui para a frente, cada luta tem um Ponteiro a mais. — Andem.]', 'sis'); }
    const ok = await resolveNo5(id, n);
    if (ok === 'recuo') { T.no = T.banco; for (const m of partyPadrao3()) T.pv[m.id] = Math.round(m.mhp * 0.5); await say('[Vocês acordam no último banco de relojoeiro, sem saber como. A areia não voltou. A vida voltou pela metade.]', 'sis'); }
    salvar3();
  }
}
async function lutaCis5(cfg) {
  const T = cis5(), ps = partyPadrao3(), ini = cfg.inimigos.slice(); if (T.areia <= 0) ini.push('ponteiro');
  await fadeOut(12); const p = arena3(Object.assign({ bioma: 'pedreira', relogio: true, hora: 12 * 60, seed: rand(1, 9999) }, cfg, { inimigos: ini })); const A = AR;
  for (const u of A.u) if (u.lado === 'p' && T.pv[u.id] != null) u.hp = Math.max(1, Math.min(u.mhp, T.pv[u.id]));
  if (T.embosc) { T.embosc = false; for (const u of A.u) if (u.lado === 'e') aplicarEst3(u, 'lento', 2, 100, true); falaArena('EMBOSCADA: eles ainda estão parados no tempo!'); }
  await fadeIn(12); const r = await p; await fadeOut(14); AR = null;
  if (r === 'win') for (const u of A.u) if (u.lado === 'p' && !u.invocada && ps.find(m => m.id === u.id)) T.pv[u.id] = Math.max(1, u.hp);
  return r;
}
async function resolveNo5(id, n) {
  const T = cis5(), ps = partyPadrao3();
  if (n.tipo === 'luta' || n.tipo === 'elite') {
    cena3(t => bgCisterna5(t), [atorEu(100, 178), atorLume3(136, 176), { x: 190, y: 182, img: t => (n.tipo === 'elite' ? sentinelaArt : n.inim[0] === 'cuco' ? cucoArt : n.inim[0] === 'engrenagem' ? engrenagemArt : ponteiroArt)(Math.floor(t / 16), '') }]); await fadeIn(12);
    await say(n.tipo === 'elite' ? '* Duas portas de bronze. No meio delas, uma coisa do tamanho das duas portas abre dois olhos amarelos e diz, com voz de badalo: "Fora. De. Hora."' : n.inim[0] === 'cuco' ? '* Casinhas de cuco penduradas nas paredes, dezenas. Três delas abrem ao mesmo tempo.' : '* Tique. Taque. Tique. Uma engrenagem do tamanho de uma roda de carroça desce a rampa rolando, com um OLHO no meio. Atrás dela, ponteiros andando.');
    if (!G.flags.tutCis5) { G.flags.tutCis5 = true; await say('[Aqui embaixo a vida não enche entre as lutas, como no Passo Gelado. E a AREIA conta: cada passo, um grão; cada luta, dois. Quando acabar, a hora vira e o relógio fica do lado deles.]', 'sis'); }
    const r = await lutaCis5({ inimigos: n.inim });
    if (r !== 'win') return 'recuo';
    if (n.tipo === 'elite') { darEquip3('engrenagemMestra'); await say('* No peito do Sentinela, atrás do mostrador: uma engrenagem pequena, de ouro, que gira sozinha. (Engrenagem-Mestra)'); }
    return 'ok';
  }
  if (n.tipo === 'banco') {
    cena3(t => { bgCisterna5(t); fogueira3(t, W / 2, 196, true); }, [atorEu(96, 178), atorLume3(140, 176), atorSp('rita', 66, 176)]); await fadeIn(12);
    const r = await escolhaD20('* Um banco de relojoeiro, com lupa, pinças e um fogareiro que ainda acende. Uma coisa só antes de seguir.', [
      { curto: 'Descansar', txt: 'Fechar os olhos um pouco: todo mundo cura 40%.' },
      { curto: 'Acertar a areia', txt: '(Mexer nas engrenagens do banco: +4 de areia.)', teste: { pericia: 'arcanismo', cd: 13 } },
      { curto: 'Remendar', txt: 'Remendar o equipamento: +1 Inspiração e cura 20%.' }], 'n');
    T.banco = id;
    if (r.i === 0) { for (const m of ps) T.pv[m.id] = Math.min(m.mhp, (T.pv[m.id] != null ? T.pv[m.id] : m.mhp) + Math.round(m.mhp * 0.4)); await say('* Vocês dormem dez minutos. Parecem três horas. (O tempo aqui embaixo é preguiçoso.)'); }
    else if (r.i === 1) { if (r.r && r.r.ok) { T.areia += 4; await say('* Uma engrenagem a menos, uma mola a mais: lá do fundo, um suspiro de areia voltando para cima. (+4 de areia)'); } else { T.areia += 1; await say('* Você acerta alguma coisa. Não sabe bem o quê. Um grão sobe. (+1 de areia)'); } }
    else { G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); for (const m of ps) T.pv[m.id] = Math.min(m.mhp, (T.pv[m.id] != null ? T.pv[m.id] : m.mhp) + Math.round(m.mhp * 0.2)); await say('* A Rita usa a pinça do relojoeiro para tirar uma farpa de cuco do braço do Tiago. Ele chora. Diz que é a poeira.'); }
    return 'ok';
  }
  if (n.tipo === 'parado') {
    cena3(t => { bgCisterna5(0); bx.fillStyle = 'rgba(140,220,255,0.12)'; bx.fillRect(0, 0, W, H); }, [atorEu(100, 178), atorLume3(136, 176), { x: 176, y: 182, img: () => ponteiroArt(0, 'atk') }, { x: 200, y: 182, img: () => cucoArt(1, 'atk') }]); await fadeIn(12);
    await say('* Uma sala onde NADA se mexe. Um Ponteiro parado no meio do passo. Um cuco parado no meio do "cu-". Grãos de areia parados no ar, como estrelas. A chama da Lume não tremula.');
    await say('Eu não... eu não consigo piscar direito aqui. Que nojo. Que LINDO.', 'lume');
    const r = await escolhaD20('* O tempo aqui é uma coisa que dá para pegar com a mão.', [
      { curto: 'Roubar tempo', txt: '(Engolir um pouco do tempo parado: +3 de areia.)', teste: { pericia: 'arcanismo', cd: 12, so: ['bau'] } },
      { curto: 'Preparar emboscada', txt: 'Arrumar a sala para a próxima luta: eles vão chegar ainda parados (LENTOS).', teste: { pericia: 'furtividade', cd: 13 } },
      { curto: 'Ler a sala', txt: '(Ler por que o tempo parou aqui.)', teste: { pericia: 'percepcao', cd: 14 } }], 'n');
    if (r.i === 0) { if (r.r && r.r.ok) { T.areia += 3; await say('* Você abre a tampa. O tempo parado entra devagar, como mel frio. Tem gosto de domingo. (+3 de areia)'); } else { await say('* O tempo parado não entra. Ele GRUDA. Você passa meia hora tirando minuto da dobradiça.'); T.areia = Math.max(0, T.areia - 1); } }
    else if (r.i === 1) { if (r.r && r.r.ok) { T.embosc = true; await say('* Vocês arrumam tudo do jeito certo. Quando a próxima coisa entrar, vai entrar devagar. (EMBOSCADA na próxima luta)'); } else await say('* Vocês arrumam tudo. Quando saem, a sala desarruma sozinha, no tempo dela. Nada feito.'); }
    else { if (r.r && r.r.ok) { await say('[A sala está parada porque alguém, há muito tempo, deixou a hora dela GUARDADA em outro lugar. Lá no fundo. — Alguma coisa aqui embaixo guarda tempo como você guarda tralha.]', 'sis'); G.flags.pistaAmp5 = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); } else await say('* Você olha, olha, olha. A sala olha de volta. Ninguém pisca.'); }
    return 'ok';
  }
  if (n.tipo === 'tesouro') {
    cena3(t => bgCisterna5(t), [atorEu(110, 178), atorLume3(146, 176)]); await fadeIn(12);
    const r = await escolhaD20('* Um armário de relojoeiro com uma fechadura de doze dígitos. Os números mudam sozinhos.', [
      { curto: 'Abrir na mordida', txt: 'Morder a fechadura.', teste: { pericia: 'atletismo', cd: 14 } },
      { curto: 'Dobrar o Vão', txt: '(Dobrar o espaço por dentro da fechadura.)', teste: { pericia: 'arcanismo', cd: 13, so: ['bau'] } }], 'n');
    if (r.r && r.r.ok) { itens3().frasco = (itens3().frasco || 0) + 2; itens3().tinta = (itens3().tinta || 0) + 2; G.cobres3 = (G.cobres3 || 0) + 90; darEquip3('relogioBolso5'); await say('* Lá dentro: 2 frascos, 2 tintas, 90 cobres e um RELÓGIO DE BOLSO que anda um pouco mais depressa que o mundo. (Relógio Adiantado)'); }
    else { itens3().frasco = (itens3().frasco || 0) + 1; await say('* A porta cede só um palmo. Dá para puxar um frasco. O resto fica lá, rindo de vocês em doze dígitos.'); }
    return 'ok';
  }
  if (n.tipo === 'evento' && n.ev === 'almirante') {
    cena3(t => { bgCisterna5(t); bx.fillStyle = '#3a2a1a'; bx.fillRect(W / 2 - 20, 170, 40, 14); bx.fillStyle = '#5a7a9a'; bx.fillRect(W / 2 - 16, 166, 32, 4); }, [atorEu(100, 178), atorLume3(136, 176)]); await fadeIn(12);
    await say('* Um baú de marinheiro, velho, preso na parede com argamassa, como se alguém quisesse ter CERTEZA de que ele ia ficar aqui.');
    await say('* Na tampa, uma concha pintada. A mesma concha da cadeira vazia do Salão.');
    const r = await escolhaD20('* Ele está trancado. Mas é um baú. Você entende de baú.', [
      { curto: 'Conversar com ele', txt: '(Bater na tampa do jeito que você gostaria que batessem na sua.)', teste: { pericia: 'persuasao', cd: 12, so: ['bau'] } },
      { curto: 'Forçar', txt: 'Arrebentar a argamassa.', teste: { pericia: 'atletismo', cd: 15 } }], 'n');
    if (r.r && r.r.ok) {
      await say('* Clique. Lá dentro: uma bússola que aponta para baixo, um diário com as páginas coladas pelo sal, e uma folha solta, escrita com pressa:');
      await say('"O relógio da cidade anda para todos. Para a Luz, não. Ela não conta. Ela não envelhece. Eu guardei a prova onde o relógio dela não chega. Se eu não voltar do mar, quem sentar na minha cadeira, desça. — A."', 'sis');
      await say('[...Assinado "A". O Almirante. O último que sentou na oitava cadeira.]', 'sis');
      await say('"Ela não envelhece"... ela QUEM?', 'lume');
      await say('[Não diz. A página seguinte foi arrancada. — Guardei a folha. Não perguntem de novo agora.]', 'sis');
      G.flags.c5Almirante3 = true; darEquip3('bussolaAlmirante');
    } else { const fere = 0.1; for (const m of ps) T.pv[m.id] = Math.max(1, (T.pv[m.id] != null ? T.pv[m.id] : m.mhp) - Math.round(m.mhp * fere)); await say('* A argamassa não cede. O baú não abre. Ele fica lá, de concha virada para a parede, como quem não quer conversa. Vocês saem com as mãos raladas.'); }
    return 'ok';
  }
  if (n.tipo === 'evento' && n.ev === 'relojoeiro') {
    cena3(t => { bgCisterna5(t); bx.fillStyle = 'rgba(232,192,112,0.25)'; bx.beginPath(); bx.ellipse(W / 2 + 40, 170, 10, 24, 0, 0, 7); bx.fill(); }, [atorEu(100, 178), atorLume3(136, 176), atorSp('rita', 66, 176)]); await fadeIn(12);
    await say('* Um vulto de areia sentado num banco, consertando um relógio que não existe. Ele não olha para vocês.');
    await say('Atrasados. Todo mundo que desce aqui está atrasado. Ele está esperando há trezentos anos, sabia? Trezentos anos sem ninguém para servir.', 'sis');
    await say('[Isso fui eu lendo o que ele diz, em voz alta. Ele não fala com a boca. Fala com o barulho do ponteiro.]', 'sis');
    const r = await escolhaD20('* O relojoeiro de areia estende a mão: quer alguma coisa.', [
      { curto: 'Dar um minuto', txt: '(Dar a ele um pouco da sua areia: -2 de areia.)' },
      { curto: 'Perguntar quem espera', txt: '"Quem está esperando?"', teste: { pericia: 'intuicao', cd: 13 } },
      { curto: 'Seguir', txt: 'Passar por ele com respeito.' }], 'n');
    if (r.i === 0) { T.areia = Math.max(0, T.areia - 2); for (const m of ps) T.pv[m.id] = m.mhp; await say('* Ele pega os dois minutos, sopra neles e devolve uma coisa que não é tempo: é DESCANSO. Todo mundo se sente inteiro. (vida cheia)'); }
    else if (r.i === 1 && r.r && r.r.ok) { await say('"O mordomo. O Guardado da Hora. Por causa dele teve uma guerra que durou trinta e um anos. Gente de antes da Coroa prendeu ele num vidro para que ninguém mais fizesse guerra por ele. Ninguém lembra mais. ELE lembra. Ele é educado demais para contar."', 'sis'); G.flags.pistaAmp5 = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); }
    else await say('* O vulto de areia continua consertando o relógio que não existe. Quando vocês olham para trás, o banco está vazio.');
    return 'ok';
  }
  return 'ok';
}
Object.assign(EQ3, {
  engrenagemMestra: { nm: 'Engrenagem-Mestra', slot: 'reliquia', who: ['bau', 'lume', 'rita', 'tiago'], mod: { spd: 2, atk: 4 }, fx: [], d: 'Do peito do Sentinela. Gira sozinha. +2 VEL, +4 ATQ.' },
  relogioBolso5: { nm: 'Relógio Adiantado', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { spd: 2, mdef: 4 }, fx: [], d: 'Anda um pouco mais depressa que o mundo. +2 VEL, +4 RESIST.' },
  bussolaAlmirante: { nm: 'Bússola do Almirante', slot: 'reliquia', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mag: 8, mhp: 30 }, fx: [], d: 'Aponta para baixo. Sempre. +8 MAG, +30 PV.' }
});

// ================= FALAS =================
WHO.kaarvo = { name: () => 'Kaarvo', portrait: () => retratoDe3('kaarvo', () => kaarvoArt(0, ''), 10, 0), voice: () => sfx('blipLow', 110), col: '#d8ecff', edge: '#5a6a8a' };
WHO.vesper = { name: () => 'Vesper', portrait: () => retratoDe3('vesperV', () => vesperVelhoArt(0), 2, 0), voice: () => sfx('blipLow', 160), col: '#d0c8b8', edge: '#4a4a5a' };
WHO.amp = { name: () => G.flags.nomeAmp3 || 'A Ampulheta', portrait: () => retratoDe3('amp', () => ampulhetaArt(1, ''), 10, 4), voice: () => sfx('blip', 760), col: '#f0e0b0', edge: '#8a6a30' };

// ================= HISTÓRIA =================
HIST_EXTRA3.push(() => {
  const F = G.flags; if (!F.c4Fim3) return null;
  if (!F.c5Batizar3) return { nm: 'Um nome no Grimório', d: 'O Otávio tem uma teoria sobre nomes. E o filhote tem fome de briga.', run: c5Batizar3 };
  if (!F.c5Lobo3) return { nm: 'A cadeira riscada', d: 'Uma carta do Brann: "alguém risca a cadeira de noite. Venha."', run: c5Auren3 };
  if (!F.c5Amp3) return { nm: 'A Cisterna do Relógio', d: 'Debaixo do Salão, alguma coisa conta o tempo da cidade.', run: c5Cisterna3 };
  if (!F.c5Fim3) return { nm: 'De volta ao vale', d: 'Com um mordomo novo dentro da tampa.', run: fimCap5_3 };
  return null;
});
async function c5Batizar3() {
  G.flags.c5Init3 = true; G.cap3 = 5;
  await fadeOut(16); V.scene = 'card3'; const p = cartao3(['CAPÍTULO 5', 'A Hora Guardada'], { n: 220 }); await fadeIn(30); await p;
  G.humano3 = true; const nf = (filhote3() || {}).nome || 'o filhote';
  cena3(t => bgVale3(t, 'manha'), [atorEu(100, 172), atorLume3(136, 170), { x: 118, y: 180, img: t => filhoteArt3(Math.floor(t / 14), elF3(), '', 1) }, { x: 190, y: 174, img: t => otavioArt(Math.floor(t / 24)) }]); await fadeIn(20);
  await say('* Uma semana depois do Ninho. O vale acorda com ' + nf + ' perseguindo galinha, a Dona Zélia perseguindo ' + nf + ', e o menino da colher de pau perseguindo a Dona Zélia.');
  await say('Eu tenho uma TEORIA. — Escuta. O ' + nf + ' tem nome, certo? Ele responde. Ele OBEDECE. Mais ou menos. Os bichos que você engole não obedecem: eles só lutam porque estão dentro de você.', 'otavio');
  await say('E daí?', 'me');
  await say('E daí que o seu Grimório escreve. Você escreve PÁGINAS com ele. Se você escrever um NOME... a criatura vira alguém. Os magos antigos faziam isso com familiares. Ninguém consegue mais: falta tinta, falta a ficha aberta.', 'otavio');
  await say('[...Ele está certo. Odeio quando ele está certo. — Eu consigo escrever um nome. Mas cada nome é um pedaço do seu PM escrito FORA de você. Para sempre. Poucos nomes. Escolham bem.]', 'sis');
  await say('[BATIZAR liberado na sede. Engula uma criatura (40% da vida ou menos) e dê um nome a ela: vira forma nomeada, PV x1,4 e ATQ x1,3. 2 vagas. E agora as criaturas SOBEM DE NÍVEL lutando.]', 'sis');
  G.flags.c5Batizar3 = true;
  // treino: o filhote na luta com os javalis (e chance de engolir um)
  await say('Antes de batizar qualquer coisa, ' + nf + ' precisa aprender a brigar. Tem uns javalis no bosque que ele odeia. Pessoalmente.', 'rita');
  await say('[Treino: o FILHOTE luta junto. Se um javali cair a 40% ou menos, engula: será o primeiro batismo.]', 'sis');
  const r = await lutaVila3({ inimigos: ['javali', 'javali', 'loboGeada'], seed: 5101, bioma: 'bosque', hora: hora3(), tensao: 20 });
  cena3(t => bgVale3(t, 'tarde'), [atorEu(100, 172), atorLume3(136, 170), { x: 118, y: 180, img: t => filhoteArt3(Math.floor(t / 14), elF3(), '', 1) }]); await fadeIn(16);
  const m = filhote3();
  await say(r === 'win' ? '* ' + nf + ' volta do bosque com a cara suja, uma orelha de javali na boca e o peito estufado. Nível ' + (m ? m.lv : '?') + '. Ele não sabe o que é nível. Ele sabe que ganhou.' : '* ' + nf + ' volta do bosque bravo. Perdeu. Vai querer de novo amanhã. Igualzinho a alguém que eu conheço.');
  if (m && m.lv < 12) await say('[Quando ele chegar ao nível 12, ele fica GRANDE. O Ninho (Construir) faz ele crescer mais rápido.]', 'sis');
  G.flags.c5Treino3 = true; salvar3();
}
async function c5Auren3() {
  G.humano3 = true;
  if (!G.flags.c5Cadeira3) {
    cena3(t => bgAurenRua3(t, 'noite'), [atorEu(100, 178), atorLume3(136, 176), { x: 180, y: 186, img: t => brannArt(Math.floor(t / 40)) }]); await fadeIn(20);
    await say('* Auren, de noite. A Rua das Lanternas ainda tem bonecos de baú nas vitrines. Agora tem também bonecos de DRAGÃOZINHO. Alguém foi rápido.');
    await say('Três noites. Alguém entra no Salão, que fica trancado e com guarda, e risca a oitava cadeira. De manhã os riscos estão lá. A guarda não viu ninguém.', 'brann');
    await say('E por que isso importa para você?', 'me');
    await say('Porque eu PROPUS você para aquela cadeira, mímico. Ontem. No Conselho. — Feche a boca, você vai engolir um mosquito.', 'brann');
    await say('[...Ele o quê.]', 'sis');
    await say('Não é um convite. É uma briga. Cadeira de Pilar não se dá: se toma ou se ganha. Os outros têm que dizer sim. Amanhã cedo o Conselho decide se você entra na fila. — Hoje à noite, a gente descobre quem risca a cadeira.', 'brann');
    G.flags.c5Cadeira3 = true; salvar3();
  }
  if (!G.flags.c5Vesper3) await c5Vesper3();
  if (!G.flags.c5Lobo3) await c5Lobo3();
}
async function c5Vesper3() {
  cena3(t => bgSalaoNoite5(t), [atorEu(96, 182), atorLume3(128, 180)]); await fadeIn(24);
  await say('* O Salão dos Pilares à meia-noite. Oito cadeiras no escuro. Uma vela acesa, pequena, no pé da oitava.');
  const r = await escolhaD20('* Tem alguém sentado no degrau da cadeira vazia. De costas. Riscando a madeira com alguma coisa.', [
    { curto: 'Chegar sem barulho', txt: 'Andar até ele pela sombra.', teste: { pericia: 'furtividade', cd: 13 } },
    { curto: 'Falar alto', txt: '"Boa noite. A cadeira não é sua."', teste: { pericia: 'intimidacao', cd: 12 } },
    { curto: 'Ler de longe', txt: '(Ler quem é antes de chegar perto.)', teste: { pericia: 'percepcao', cd: 14 } }], 'n');
  cena3(t => bgSalaoNoite5(t), [atorEu(110, 182), atorLume3(140, 180), { x: 190, y: 182, img: t => vesperVelhoArt(Math.floor(t / 40)) }]);
  if (r.i === 2 && r.r && r.r.ok) await say('[...Eu conheço esse andar. Esse casaco. Essa lanterna, mesmo apagada. — Lume. Segura a minha alça.]', 'sis');
  else if (r.i === 0 && !(r.r && r.r.ok)) await say('* O chão de mármore estala debaixo da sua base. Ele nem se vira.');
  await say('* Ele se vira. Magro. Grisalho de um jeito que não era. O casaco de Acendedor-Mor com os botões queimados. Uma lanterna apagada no colo.');
  await say('...Vesper.', 'lume');
  const apagou = (G.her2 && G.her2.flags && G.her2.flags.c10Escolha) || (G.flags && G.flags.c10Escolha) || 'noite';
  await say(apagou === 'apagar' ? 'Menina. — Sim. Ainda no escuro. Você tinha razão: dá para viver. Não dá para dormir, mas dá para viver.' : 'Menina. — Eu apaguei o Farol de manhã, como prometi. Desde então eu não durmo. Eu ando.', 'vesper');
  await say('* Na madeira da cadeira, riscado mil vezes, um nome: VESPER. E cada um, riscado de novo por cima. Escrito e riscado. Escrito e riscado.');
  await say('Era para ser minha. — Doze anos de lâmpada. Doze anos de... de lote. A luz que me escreveu a carta prometeu esta cadeira.', 'vesper');
  await say('Toda noite eu venho, escrevo meu nome, e lembro que ela nunca ia me dar. E risco. — É o que um homem faz quando ainda precisa de um lugar para sentar.', 'vesper');
  await say('* Os riscos do chão, os "BAÚ" escritos pelas mãos do povo, estão todos em volta. Nenhum deles foi riscado. Ele desviou de todos.');
  await say('[Ele está dizendo a verdade. Ele não esconde mais nada. Não sobrou o que esconder.]', 'sis');
  const r2 = await escolhaD20('* Vesper olha para você, para a cadeira, para você de novo.', [
    { curto: 'Quem é a luz?', txt: '"Quem é a luz que te escreveu?"', teste: { pericia: 'intuicao', cd: 14 } },
    { curto: 'Sentar do lado', txt: '(Sentar no degrau do lado dele. Não dizer nada.)' },
    { curto: 'Ir embora', txt: '"A cadeira não vai ser sua. Pare de vir."' }], 'n');
  if (r2.i === 0) {
    if (r2.r && r2.r.ok) { await say('Eu nunca vi. Ninguém vê. — Mas uma coisa eu sei, porque passei doze anos lendo os relatórios dela: ela tem medo de UMA coisa só.', 'vesper'); await say('De relógio.', 'vesper'); G.flags.c5Medo3 = true; }
    else await say('Se eu soubesse o nome, menino, eu já teria riscado ele também.', 'vesper');
  } else if (r2.i === 1) { await say('* Vocês ficam sentados. A vela acaba. Ele fala primeiro.'); await say('...O Almirante. O último que sentou aí. Antes de sumir no mar, ele desceu na Cisterna, debaixo deste Salão. Ninguém mais desce. A guarda tem ordem de não deixar. — Eu nunca entendi por quê. Agora acho que entendo.', 'vesper'); G.flags.c5Medo3 = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); }
  else await say('Eu sei. — É por isso que eu risco.', 'vesper');
  await say('Debaixo deste Salão tem uma cisterna. E na cisterna tem uma coisa que conta o tempo de Auren. Gente de antes da Coroa prendeu ela lá. — Se vocês vão sentar nesta cadeira, desçam. Ele desceu.', 'vesper');
  await say('* Ele levanta, pega a lanterna apagada e sai pela porta lateral. A guarda não o vê. Ninguém nunca vê um homem que não tem mais luz.');
  G.flags.c5Vesper3 = true; salvar3();
}
async function c5Lobo3() {
  cena3(t => bgSalao3(t), [atorEu(96, 182), atorLume3(128, 180), { x: 156, y: 186, img: t => brannArt(Math.floor(t / 40)) }, { x: 196, y: 180, img: t => kaarvoArt(Math.floor(t / 30), '') }, { x: 60, y: 130, img: t => chancelerArt(Math.floor(t / 30)) }]); await fadeIn(24);
  await say('* De manhã, o Salão cheio de luz. Três cadeiras ocupadas: a do Dragão Pesado, a do LOBO, e a da Lanterna, onde senta o Chanceler Ilídio com o pergaminho no colo. As outras mandaram cartas.');
  await say('O Conselho ouve a proposta do Dragão Pesado. O mímico... o Portador do Vão... para a fila da oitava cadeira.', 'chanceler');
  if (G.flags.c3Aceitou3 === 'titulo') await say('A Coroa lembra que o candidato é MAGO DO REINO. A Coroa não se opõe. A Coroa... observa.', 'chanceler');
  else await say('A Coroa registra que o candidato RECUSOU o título de Mago do Reino. A Coroa vota NÃO.', 'chanceler');
  await say('* Um homem-lobo de pelo cinza-gelo, do tamanho de uma porta, levanta da cadeira dele. Ele cheira o ar. Cheira você.');
  await say('Kaarvo. O Lobo do Inverno. — Eu ganhei esta cadeira na mordida, baú. Eu era o mais novo. Todo mundo riu. Depois ninguém riu.', 'kaarvo');
  await say('Eu não voto em quem eu não mordi. — Lá fora. Agora. Até um de nós sangrar a METADE.', 'kaarvo');
  await say('Ele é um PILAR, ' + G.name + '. Ele derrubou um exército sozinho no Norte. — Não tenta vencer. Tenta não soltar. Igual à Sarça.', 'brann');
  await say('[CHEFE PILAR: Kaarvo é RÁPIDO (vel 19), anda 5 casas e resiste a GEADA. Fraco a BRASA. "A Mordida da Cadeira" é preparada: saia das casas vermelhas. A luta acaba quando ELE perde metade da vida.]', 'sis');
  for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; }
  await lutaVila3({ inimigos: ['kaarvo'], seed: 5201, bioma: 'pedreira', cidade: true, hora: 9 * 60, obrigatoria: true, rende: { kaarvo: 0.5 }, tensao: 20 });
  cena3(t => bgSalao3(t), [atorEu(96, 182), atorLume3(128, 180), { x: 156, y: 186, img: t => brannArt(Math.floor(t / 40)) }, { x: 196, y: 180, img: t => kaarvoArt(Math.floor(t / 30), '') }]); await fadeIn(16);
  await say('* Kaarvo lambe o sangue do focinho e RI. Um riso de lobo, que é meio uivo.');
  await say('Você me mordeu. Um BAÚ me mordeu. — Kaarvo vota SIM. E quem rir disso, eu mordo também.', 'kaarvo');
  await say('Dois a favor. Um contra. A fila tem um nome novo. — Faltam as outras cinco cadeiras, mímico. E um FEITO. Ninguém senta sem um feito que o mundo inteiro ouça.', 'brann');
  await say('[Fila da oitava cadeira: Brann (SIM), Kaarvo (SIM), a Lanterna (' + (G.flags.c3Aceitou3 === 'titulo' ? 'observa' : 'NÃO') + '). A Santa, a Sentinela, o Martelo e o Dobrador ainda não disseram nada.]', 'sis');
  G.flags.votos5 = ['brann', 'kaarvo']; G.flags.c5Lobo3 = true; darEquip3('presaKaarvo'); salvar3();
  await say('* Kaarvo arranca um dente de leite que ainda tinha, por algum motivo, e joga para você. "Para o filhote. Lobo e dragão brincam juntos, no Norte." (Presa do Lobo)');
}
Object.assign(EQ3, { presaKaarvo: { nm: 'Presa do Lobo', slot: 'amuleto', who: ['bau', 'rita', 'tiago', 'lume'], mod: { atk: 8, spd: 1 }, fx: [], d: 'De um Pilar. +8 ATQ, +1 VEL. Lobos não te encaram.' } });
async function c5Cisterna3() {
  if (!G.flags.c5Desceu3) {
    G.flags.c5Desceu3 = true; G.humano3 = true;
    cena3(t => bgSalaoNoite5(t, false), [atorEu(100, 182), atorLume3(136, 180), atorSp('rita', 66, 180)]); await fadeIn(20);
    await say('* Uma laje solta atrás da oitava cadeira. Uma escada que desce em caracol, com degraus gastos por um homem só, trezentos anos atrás.');
    await say('* Lá de baixo, sobe um barulho. Não é água. É TIQUE-TAQUE. Milhares.');
    G.cis5 = null; cis5(); for (const m of partyPadrao3()) cis5().pv[m.id] = m.mhp;
  }
  const ok = await cisterna5();
  if (ok) await chefeAmp5();
}
async function chefeAmp5() {
  if (!G.flags.c5Camara3) {
    cena3(t => bgCamara5(t, true), [atorEu(96, 194), atorLume3(132, 192)]); await fadeIn(24);
    await say('* A Câmara. Uma ampulheta do tamanho de uma casa, presa por correntes da grossura de um braço. A areia dentro dela cai... para CIMA.');
    await say('* Uma figurinha de areia, de fraque, no bulbo de cima, para de varrer quando vê vocês. Ela endireita a gravata. Ela se CURVA.');
    await say('Visitas. — Ah. AH. Perdão, perdão: faz trezentos anos que ninguém desce sem pressa. Sejam muito bem-vindos à hora de Auren.', 'amp');
    await say('* E então ela olha para você. Para a sua tampa. Para as suas dobradiças. A areia toda para no meio do ar.');
    await say('...Um recipiente. Um recipiente VIVO. — Com licença. Com toda a licença do mundo. Eu preciso ver se é verdade.', 'amp');
    await say('[CHEFE GUARDADO: a cada 3 rodadas a AREIA VIRA: uma vez ela CURA, na outra vocês ficam LENTOS. "Com Licença, um Atraso" prende o baú. "O Minuto Roubado" é preparado e largo. Ela é fraca a LUZ. A Lume é a chave aqui.]', 'sis');
    G.flags.c5Camara3 = true; salvar3();
  }
  const T = cis5();
  const r = await lutaCis5({ inimigos: ['ampulheta', 'ponteiro', 'ponteiro'], seed: 5301, rende: { ampulheta: 0.4 }, tensao: 30 });
  if (r !== 'win') { T.no = T.banco; for (const m of partyPadrao3()) T.pv[m.id] = Math.round(m.mhp * 0.6); cena3(t => bgCisterna5(t), [atorEu(110, 178)]); await fadeIn(12); await say('[Ela atrasou vocês até o último banco. Literalmente: vocês acordaram lá, uma hora antes. — De novo. Vida em 60%.]', 'sis'); G.flags.c5Desceu3 = true; return; }
  cena3(t => bgCamara5(t, true), [atorEu(96, 194), atorLume3(132, 192)]); await fadeIn(16);
  await say('* As correntes estalam. A areia para de subir. Pela primeira vez em trezentos anos, ela CAI.');
  await say('Chega. Chega, por favor. — É verdade. O senhor é um recipiente que ANDA. E que guarda sem digerir. Eu senti dentro do seu golpe: o senhor tem uma ficha aberta.', 'amp');
  await say('Senhor? — Eu sou um baú.', 'me');
  await say('O senhor é a coisa mais bonita que eu vi em trezentos anos. — Gente de antes da Coroa me pôs neste vidro para que ninguém mais usasse o tempo da cidade. Eles se foram. O vidro ficou. Eu fiquei. Contando.', 'amp');
  await say('Eu sou um MORDOMO, senhor. Um mordomo sem casa é só um relógio. — Se o senhor me engolir, eu troco a minha prisão por uma casa. E sirvo. Para sempre. Com licença.', 'amp');
  await say('Ele quer morar DENTRO de você. Igual o filhote. Igual a... — QUANTA gente cabe aí dentro?!', 'lume');
  await say('[Um Guardado. Um dos sete. — Se você engolir, eu escrevo o nome verdadeiro dele no Grimório, e ele obedece. Sem nome, ele obedece mal. E eu vou ter que dividir o espaço com um MORDOMO.]', 'sis');
  const e = await escolhaD20('* A Ampulheta espera, curvada, com uma luva estendida.', [
    { curto: 'Engolir e batizar', txt: '"Entra. Mas você vai ter um nome."' },
    { curto: 'Perguntar antes', txt: '"Por que gente de antes da Coroa te prendeu?"', teste: { pericia: 'intuicao', cd: 14 } }], 'n');
  if (e.i === 1) {
    if (e.r && e.r.ok) {
      await say('Porque houve uma GUERRA por mim, senhor. A Guerra da Hora Roubada. — Quem me tinha roubava tempo dos outros para não envelhecer. Uma cidade inteira envelhecia numa noite para um rei acordar mais moço.', 'amp');
      await say('Então os outros reis vieram me tirar dele. E depois vieram me tirar de quem me tirou. Trinta e um anos de guerra por um vidro com areia. Quando acabou, não sobrava ninguém com idade para lembrar como tinha começado.', 'amp');
      await say('Os que sobraram, a gente de antes da Coroa, juraram: nunca mais. E me fecharam aqui, onde ninguém mais pudesse me ter. — Comigo, outros seis. Cada um foi o motivo de uma guerra assim. Cada um foi fechado numa coisa.', 'amp');
      await say('Eu NÃO escolhi a quem servir, daquela vez. Hoje eu escolho.', 'amp');
      await say('[...Roubar o tempo dos outros para não envelhecer. — Anotado. Anotado em vermelho.]', 'sis'); G.flags.pistaTempo5 = true; }
    else await say('É uma história comprida e muito mal-educada, senhor. Outro dia. Eu prometo. Eu tenho tempo.', 'amp');
  }
  await say('* Você abre a tampa. A ampulheta inteira encolhe, encolhe, até caber na sua mão de baú. E entra, com uma mesura.');
  sfx('chomp'); shake(6);
  let nm = ''; for (let k = 0; k < 3 && !nm; k++) nm = ((await textInput('O nome verdadeiro do Guardado', 'Horácio', 12, 'O nome verdadeiro da Ampulheta (até 12 letras)')) || '').trim();
  nm = nm || 'Horácio'; G.flags.nomeAmp3 = nm; G.flags.c5Amp3 = true;
  sfx('rune'); shake(4);
  await say('* No Grimório, numa página que não estava lá, em letra de mordomo, com floreio: "' + nm + '".');
  await say(nm + '. — ' + nm + '. ' + nm.toUpperCase() + '. — Com licença: eu vou chorar um pouco. É a areia. É só a areia.', 'amp');
  await say('[GUARDADO no grupo: técnica do baú "Chamar ' + nm + '" (50 Tensão + 20 PM, 1 vez por luta). Ele fica 3 rodadas e chega com a HORA ROUBADA: inimigos LENTOS, aliados com Passo Ligeiro e Seiva.]', 'sis');
  await say('[...E ele já arrumou a minha estante. Sem pedir. Eu vou matar esse mordomo.]', 'sis');
  G.flags.c5Cisterna3 = true; salvar3();
}
async function fimCap5_3() {
  G.humano3 = true; const nm = G.flags.nomeAmp3 || 'Horácio';
  if (G.flags.c3Aceitou3 === 'titulo' && !G.flags.c5Achado3) {
    cena3(t => bgAurenRua3(t, 'manha'), [atorEu(100, 178), atorLume3(136, 176), { x: 186, y: 178, img: t => chancelerArt(Math.floor(t / 30)) }]); await fadeIn(20);
    await say('* Na saída de Auren, o Chanceler Ilídio, com dois guardas e o pergaminho.');
    await say('Mago do Reino. O acordo diz: qualquer achado de valor que diga respeito ao reino. — A Coroa pede a ampulheta da Cisterna.', 'chanceler');
    const r = await escolhaD20('* Dentro da tampa, ' + nm + ' fica quietinho. A areia nem cai.', [
      { curto: 'Recusar', txt: '"Ele não é um achado. Ele tem nome." (Perde o título de Mago do Reino.)' },
      { curto: 'Enganar', txt: '"Ampulheta? A da Cisterna quebrou. Só achei areia."', teste: { pericia: 'enganacao', cd: 15 } },
      { curto: 'Deixar ele falar', txt: '(Abrir a tampa e deixar ' + nm + ' responder.)', teste: { pericia: 'persuasao', cd: 13 } }], 'n');
    if (r.i === 0) { G.flags.c3Aceitou3 = 'recusou'; await say('Então o vale deixa de ser TERRA PROTEGIDA. — A Coroa registra. A Coroa lembra.', 'chanceler'); G.flags.c5Achado3 = 'recusou'; }
    else if (r.r && r.r.ok) { await say(r.i === 1 ? '...Areia. — A Coroa registra areia.' : 'Excelentíssimo Chanceler. Eu não sou um achado do reino. O reino é que foi um achado MEU: eu já contava as horas desta cidade quando ela era três pastores. Com licença.', r.i === 1 ? 'chanceler' : 'amp'); if (r.i === 2) await say('...A Coroa registra. — A Coroa precisa sentar.', 'chanceler'); G.flags.c5Achado3 = 'ficou'; }
    else { G.flags.c3Aceitou3 = 'recusou'; await say('A Coroa não gosta de ser enganada, Portador. Nem por baú, nem por relógio. — O título é revogado. O vale está por conta própria.', 'chanceler'); G.flags.c5Achado3 = 'revogado'; }
  }
  cena3(t => bgVale3(t, 'tarde'), [atorEu(96, 172), atorLume3(132, 170), atorSp('rita', 64, 170), { x: 116, y: 180, img: t => filhoteArt3(Math.floor(t / 14), elF3(), '', 1) }, { x: 170, y: 168, img: t => ampulhetaArt(Math.floor(t / 16), '', true) }, { x: 200, y: 174, img: t => otavioArt(Math.floor(t / 24)) }]); await fadeIn(20);
  await say('* No vale, ' + nm + ' sai da tampa, olha em volta, e põe a mão de luva no peito, ofendido.');
  await say('Senhor. Com todo o respeito. Isto é um ACAMPAMENTO. Não há um relógio. Ninguém sabe que horas são. O jantar é servido "quando fica pronto".', 'amp');
  await say('O jantar é servido quando fica pronto porque é assim que JANTAR funciona!', 'rita');
  await say('Não nesta casa, madame. Não mais.', 'amp');
  await say('* Em três dias o vale tem horário de jantar, uma lista de turnos de guarda, um mapa das casas e uma fila de gente de Auren pedindo para morar "no vale do baú que tem dragão e mordomo".');
  await say('[O VALE VIROU VILA. Casas novas, lampiões, gente. — Construir: RELÓGIO DA PRAÇA liberado (' + nm + ' acerta ele todo dia: expedições mais curtas, descanso melhor). O NINHO do filhote também.]', 'sis');
  await say('Ele vai ficar dentro de você também? Dormir dentro de você?', 'lume');
  await say('Ele é um mordomo, Lume. Ele dorme no armário.', 'me');
  await say('...Você tem um ARMÁRIO aí dentro?', 'lume');
  await say('[Tem agora. Ele montou um.]', 'sis');
  G.flags.faseVila3 = 2; G.flags.c5Fim3 = true;
  for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; }
  if (!G.flags.c5FimCard3) {
    G.flags.c5FimCard3 = true; salvar3(); await fadeOut(20); V.scene = 'card3';
    const p = cartao3(['FIM DO CAPÍTULO 5', 'A Hora Guardada'], { n: 220 }); await fadeIn(20); await p;
    await cartao3(['Em Auren, numa sala sem relógio,', 'alguém manda tirar', 'todos os relógios da cidade.', '', 'Ninguém entende a ordem.', 'Todo mundo obedece.'], { n: 380 });
    await cartao3(['Capítulo 6 em produção.', '', 'A fila da oitava cadeira', 'tem um nome novo.'], { n: 300 });
    await fadeOut(16);
  }
  salvar3();
}
// conversas
CONV_EXTRA3.push({ k: 'amp', get label() { return G.flags.nomeAmp3 || 'A Ampulheta'; }, cond: () => !!G.flags.c5Fim3, run: async n => {
  const L = [['O senhor dormiu de tampa aberta outra vez. Eu fechei. Com licença. O senhor ronca pela fechadura, sabia?', 'amp'], ['Eu reorganizei o inventário vivo por ordem de chegada. As criaturas reclamaram. Eu reorganizei as reclamações também.', 'amp'], ['A senhorita Lume me pediu para não chamá-la de "madame". Eu agora a chamo de "senhora". Ela ficou mais brava. Eu não entendo as pessoas jovens. Elas têm tão pouco tempo e o desperdiçam ficando bravas.', 'amp'], ['A outra voz, a de âmbar, não gosta de mim. Ela diz que eu mexo nas coisas dela. — Eu ARRUMO as coisas dela. É diferente.', 'amp'], ['Seis outros, senhor. Selados em seis outras coisas. Eu sinto eles às vezes, quando a areia fica quieta. — Não todos gostariam do senhor. Alguns, gostariam DEMAIS.', 'amp'],
    ['O Sino, senhor, foi a Guerra do Chamado: ele tocava e exércitos inteiros marchavam sem saber por quê. Ele tem orgulho disso. Eu nunca gostei do Sino.', 'amp'],
    ['Cada um de nós foi o prêmio ou o começo de uma guerra. As pessoas não se matam por ouro, senhor. Elas se matam por aquilo que o ouro não compra: tempo, voz, rosto, nome, sono, memória, céu. Nós éramos essas coisas.', 'amp'],
    ['Se um dia alguém juntar os sete, senhor... não. Com licença. Eu não devia ter começado essa frase.', 'amp']];
  const [s, w] = L[(n - 1) % L.length]; await say(s, w); } });
CONV_EXTRA3.push({ k: 'kaarvoC', label: 'Carta do Kaarvo', cond: () => !!G.flags.c5Lobo3 && !G.flags.c5Fim3, run: async n => { await say('* Uma carta com marca de dente no canto: "Baú. Se o filhote quiser aprender a caçar no gelo, manda. Kaarvo." Embaixo, outra letra: "Não manda. — a mãe do Kaarvo".'); } });
// ---------- sede: menu mais curto (formação, filhote e batizar num submenu só) ----------
{
  const tirar = ['filhoteV', 'batizar', 'formacao'], ex = {}; var SEDE_SUB3 = ex;
  for (const k of tirar) { const i = SEDE_EXTRA3.findIndex(q => q.k === k); if (i >= 0) { ex[k] = SEDE_EXTRA3[i]; SEDE_EXTRA3.splice(i, 1); } }
  SEDE_EXTRA3.push({ k: 'grupoC', label: 'Formação e criaturas', d: 'Quem sai com o baú, o filhote e os nomes do Grimório (Batizar).', cond: () => Object.values(ex).some(X => !X.cond || X.cond()), run: async () => {
    for (;;) {
      const L = tirar.map(k => ex[k]).filter(X => X && (!X.cond || X.cond()));
      const i = await list({ x: -OXW() + Math.max(6, W - 170), y: 70, w: 160, title: 'Formação e criaturas', items: L.map(X => ({ label: X.label, d: X.d })), desc: n => L[n] && L[n].d, descY: 200 });
      if (i < 0) return; await L[i].run(); salvar3();
    } } });
}
