// ================= CAPÍTULO 10 — A TAMPA DO MUNDO (T3 v24, O FINAL DA TRILOGIA ORIGINAL) — MOTOR =================
// Pedido do usuário: "crie o último capítulo, faça ele ser o mais incrível e impressionante possível".
// Este arquivo: arte, inimigos, MECÂNICAS e trilha. A história fica em t3_cap10b.js. (Segredos só aqui e na bíblia.)
// - A CIDADE QUE DORME (cfg.sono10): Auren dorme na rua. Só o que está GUARDADO está acordado: o baú, o filhote, o mordomo.
//   Sonâmbulos (gente dormindo que anda; não morre: acorda e cai sentada), NOTAS DE NINAR (magas: preparam o sono).
// - A CAIXA DE MÚSICA (mini-chefe, 5º dos Sete): enquanto a CHAVE DE CORDA gira, a cada 3 rodadas ela toca A CANÇÃO DO
//   SONO (o grupo dorme). Quebrar a chave para a música por 2 rodadas; a bailarina dá corda de novo.
// - O PAVIO-MOR (mini-chefe): o Seu Jorge, sem lembrança, de vara de acender. A cada 2 rodadas ACENDE um aliado (Grito + cura).
//   A BUZINA DO 31 (técnica "O 31 Avança") nele não machuca: ele LEMBRA da buzina (Fraco + Tonto), uma vez.
// - A PORTA (chefe final, 3 fases):
//   1) A SERENÍSSIMA (cfg.adaA10): cada LANTERNA acesa é alguém, e ela bebe: cura por lanterna acesa. Qualquer um do grupo
//      pode APAGAR LANTERNA encostado. A cada 4 rodadas ela acende uma nova.
//   2) A LANTERNA DE NOVECENTOS ANOS (cfg.adaB10): A PORTA ABRE EM 4 (contagem). Em zero, a viagem puxa todo mundo que não
//      está em GUARDA (22% e sono). QUEBRAR o escudo dela fecha a porta de novo. OS PILARES: cada um que votou no baú
//      atende UMA VEZ (técnica do baú, com retrato em corte). Os 487 do Marechal e os moradores lutam junto.
//   3) ADA, A REMADORA (cfg.adaC10): dentro do baú. A MOÇA conduz o corpo. Ada tem 3 CAMADAS DE ÂMBAR (dano x0,3).
//      FICHA ABERTA ("o que não fecha não se digere") tira uma camada. A cada 4 rodadas ela DIGERE UMA LEMBRANÇA do baú
//      (as lembranças lutam do lado dele: o pastel, a voz da mãe, o ponto de ônibus, a primeira chama da Lume) e ganha
//      uma camada de volta. Proteja as lembranças.

// ---------- arte ----------
function sonambuloArt10(f, est, v = 0) {   // SONÂMBULO: gente de Auren de camisola, olhos fechados, braços para a frente, gorro de dormir
  const k = 'son10' + v + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(24, 46), b = f % 2, R = ramp(['#e8e0f0', '#d8e8f0', '#f0e0d0', '#e0d8c8'][v % 4]), pe = ramp(['#e8c0a0', '#c89070', '#a06a4a', '#f0d0b8'][v % 4]), a = est === 'atk' ? -2 : 0;
  P.rect(8, 41, 3, 5, pe[2]); P.rect(13, 41, 3, 5, pe[2]);
  P.poly([[5, 43], [8, 18 + b], [16, 18 + b], [19, 43]], R[2]); P.poly([[5, 43], [8, 18 + b], [9, 43]], R[1]); P.rect(8, 30, 9, 1, R[1]);
  P.rect(8, 20 + b, 3, 3, R[1]); P.rect(1 + a, 21 + b, 8, 2, pe[2]); P.rect(1 + a, 25 + b, 8, 2, pe[1]); P.rect(0 + a, 21 + b, 2, 2, pe[3]); P.rect(0 + a, 25 + b, 2, 2, pe[2]);   // os braços esticados, de quem anda dormindo
  P.ball(12, 11 + b, 5, 6, pe, { amb: 0.4 }); P.rect(8, 11 + b, 3, 1, '#3a2a2a'); P.rect(13, 11 + b, 3, 1, '#3a2a2a'); P.p(11, 15 + b, '#8a5a4a');
  P.poly([[6, 8 + b], [12, 0 + b], [18, 8 + b]], ['#b8a8e0', '#e0b0b0', '#a8c8a8', '#c8c0e8'][v % 4]); P.p(19, 1 + b, '#ffffff'); P.p(18, 0 + b, '#ffffff');
  if (f % 2 === 0) { P.rect(19, 4, 3, 1, '#c8c0ff'); P.p(20, 5, '#c8c0ff'); P.rect(19, 6, 3, 1, '#c8c0ff'); }   // um z
  return A3[k] = P.outline().canvas();
}
function notaArt10(f, est) {   // NOTA DE NINAR: uma colcheia de veludo roxo que flutua, com olhinhos sonolentos (maga: Canto + Sombra)
  const k = 'not10' + (f % 4) + est; if (A3[k]) return A3[k];
  const P = new Pix(22, 30), y = [0, 1, 2, 1][f % 4], R = ramp(est === 'hit' ? '#e8d8ff' : '#9a70e0');
  P.ball(8, 22 - y, 6, 5, R, { amb: 0.4 }); P.rect(13, 4 - y, 2, 19, R[1]); P.poly([[15, 4 - y], [21, 9 - y], [20, 13 - y], [15, 9 - y]], R[2]);
  P.rect(5, 22 - y, 2, 1, '#2a1a3a'); P.rect(9, 22 - y, 2, 1, '#2a1a3a'); P.p(7, 25 - y, '#f0c0e0');
  if (est === 'atk') { P.p(3, 14 - y, '#fff4c0'); P.p(1, 12 - y, '#fff4c0'); P.p(4, 10 - y, '#fff4c0'); }
  return A3[k] = P.outline().canvas();
}
function pavioArt10(f, est, var10 = '') {   // PAVIO DA COROA: acendedor de postes, casaco cinza, vara comprida com chama de âmbar; 'jorge' = o Pavio-Mor (boné, bigode); 'livre' = o Seu Jorge de volta
  const k = 'pav10' + var10 + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(32, 56), b = f % 2, J = var10 === 'jorge' || var10 === 'livre', livre = var10 === 'livre';
  const C = ramp(livre ? '#3a5a8a' : J ? '#4a4a58' : '#5a5a66'), pe = ramp(livre ? '#c89070' : '#d8d0c0'), a = est === 'atk' ? -6 : 0;
  P.rect(10, 44, 4, 12, '#2a2a30'); P.rect(16, 44, 4, 12, '#2a2a30'); P.rect(9, 54, 6, 2, '#1a1a1a'); P.rect(15, 54, 6, 2, '#1a1a1a');
  P.poly([[7, 47], [9, 18 + b], [22, 18 + b], [24, 47]], C[2]); P.poly([[7, 47], [9, 18 + b], [11, 47]], C[1]); for (let y = 22; y < 44; y += 5) P.p(15, y + b, '#c8a040');
  if (livre) { P.rect(11, 18 + b, 9, 4, '#e8e8f0'); P.rect(14, 22 + b, 3, 2, '#c83a3a'); }   // camisa de motorista, gravata
  P.ball(15, 11 + b, 5, 6, pe, { amb: 0.45 });
  if (J) { P.rect(11, 14 + b, 8, 2, '#c8c8c8'); P.p(10, 15 + b, '#c8c8c8'); P.p(19, 15 + b, '#c8c8c8'); }   // o bigode
  P.p(13, 11 + b, livre ? '#2a1a1a' : '#ffd070'); P.p(17, 11 + b, livre ? '#2a1a1a' : '#ffd070');
  if (J) { P.rect(9, 4 + b, 13, 4, '#2a3a6a'); P.rect(8, 7 + b, 9, 2, '#1a2a4a'); P.rect(14, 5 + b, 3, 2, '#e8c040'); }   // o boné, com o 31
  else { P.rect(9, 3 + b, 13, 5, '#2a2a30'); P.rect(7, 7 + b, 17, 2, '#2a2a30'); }
  if (!livre) { P.line(27 + a, 54, 27 + a / 2, 2, '#6a5a3a'); P.ball(27 + a / 2, 3, 3, 4, ramp('#ffb040'), { amb: 0.6 }); P.p(27 + a / 2, 1, '#fff4c0'); P.rect(24, 28 + b, 4, 4, pe[1]); }
  else { P.rect(22, 26 + b, 4, 4, pe[1]); P.rect(23, 30 + b, 6, 5, '#e8c040'); }   // o Jorge livre segura o volante imaginário... não: o boné na mão
  const c = P.outline().canvas(); if (livre) c._esq = false; return A3[k] = c;
}
function caixaArt10(f, est) {   // A CAIXA DE MÚSICA: caixa de jacarandá com friso de ouro, tampa aberta com espelho, bailarina de porcelana de olhos vazios, chave de corda girando
  const k = 'cxm10' + (f % 4) + est; if (A3[k]) return A3[k];
  const P = new Pix(46, 46), b = f % 4, W1 = ramp(est === 'hit' ? '#c08060' : '#6a3a20'), Au = ramp('#e8c060');
  P.rect(5, 44, 6, 2, '#2a1a10'); P.rect(35, 44, 6, 2, '#2a1a10');
  P.rect(4, 26, 38, 18, W1[2]); P.rect(4, 26, 38, 2, Au[2]); P.rect(4, 42, 38, 2, Au[1]); P.rect(4, 26, 2, 18, W1[1]);
  for (let x = 10; x < 40; x += 8) P.rect(x, 32, 4, 6, W1[3]);   // marchetaria
  P.poly([[4, 26], [8, 6], [42, 6], [42, 26]], W1[1]); P.poly([[10, 22], [12, 9], [38, 9], [38, 22]], '#c8c0d8'); P.rect(14, 12, 8, 2, '#f0ecff');   // a tampa e o espelho
  const br = [0, 1, 0, -1][b];   // a bailarina gira
  P.poly([[19, 25], [23, 17], [27, 25]], '#f4f0f4'); P.rect(22, 11, 3, 7, '#f0e8e8'); P.ball(23, 8, 3, 3, ramp('#f8f0ec'), { amb: 0.5 }); P.p(22, 8, '#1a1a1a'); P.p(24, 8, '#1a1a1a');
  P.line(23, 12, 18 + br * 2, 8 - Math.abs(br), '#f0e8e8'); P.line(24, 12, 28 + br * 2, 8 - Math.abs(br), '#f0e8e8');
  const ch = [[0, -4], [3, -3], [4, 0], [3, 3]][b];   // a chave de corda, do lado
  P.rect(42, 33, 3, 3, Au[1]); P.line(44, 34, 44 + ch[0], 34 + ch[1], Au[2], 2); P.ball(44 + ch[0], 34 + ch[1], 2, 2, Au);
  if (est === 'atk') { P.p(30, 4, '#fff4c0'); P.p(33, 2, '#fff4c0'); P.p(27, 1, '#fff4c0'); }
  return A3[k] = P.outline().canvas();
}
function chaveArt10(f, est) {   // A CHAVE DE CORDA, solta, flutuando e girando
  const k = 'chv10' + (f % 4) + est; if (A3[k]) return A3[k];
  const P = new Pix(20, 32), y = [0, 1, 2, 1][f % 4], Au = ramp(est === 'hit' ? '#fff0c0' : '#d8a840');
  P.ball(10, 7 - y + 2, 7, 6, Au, { amb: 0.45 }); P.ball(10, 7 - y + 2, 3, 2, ramp('#2a1a10')); P.rect(9, 13 - y + 2, 3, 15, Au[2]); P.rect(9, 24 - y + 2, 6, 2, Au[1]); P.rect(9, 20 - y + 2, 5, 2, Au[1]);
  return A3[k] = P.outline().canvas();
}
function adaArt10(f, est) {   // A SERENÍSSIMA, de corpo inteiro, com um anel de lanterninhas girando em volta
  const k = 'ada10' + (f % 8) + est; if (A3[k]) return A3[k];
  const g = mk(60, 72), x = g.getContext('2d'), base = aureliaArt9(f % 4, est === 'atk' ? 'olho' : ''); x.drawImage(base, 15, 12);
  for (let i = 0; i < 6; i++) { const a = (f / 8 + i / 6) * Math.PI * 2, lx = Math.round(30 + Math.cos(a) * 26), ly = Math.round(36 + Math.sin(a) * 9); if (Math.sin(a) < 0 && i % 2) continue;
    x.fillStyle = '#3a3a40'; x.fillRect(lx - 2, ly - 3, 5, 5); x.fillStyle = est === 'hit' ? '#ffffff' : '#fff4c0'; x.fillRect(lx - 1, ly - 2, 3, 3); x.fillStyle = '#2a2a2a'; x.fillRect(lx, ly - 1, 1, 1); }
  return A3[k] = g;
}
function lanternaArt10(f, est) {   // A LANTERNA DE NOVECENTOS ANOS: lanterna de ferro do tamanho de uma torre, vidro de âmbar, a Ada dentro, um olho na tampa, correntes
  const k = 'lan10' + (f % 4) + est; if (A3[k]) return A3[k];
  const P = new Pix(66, 86), b = f % 4, Am = ramp(est === 'hit' ? '#fff4c0' : '#e8a030'), Fe = ramp('#3a3a44');
  P.ball(33, 4, 5, 4, Fe); P.ball(33, 4, 2, 2, ramp('#140c18'));   // a argola
  P.poly([[14, 20], [33, 8], [52, 20]], Fe[2]); P.rect(12, 19, 42, 4, Fe[1]);   // o chapéu
  P.ball(33, 15, 6, 4, ramp('#f8f4ec'), { amb: 0.4 }); P.ball(33 + [0, 1, 0, -1][b], 15, 3, 3, ramp('#e8a020')); P.p(33 + [0, 1, 0, -1][b], 15, '#140c18');   // o OLHO
  P.ball(33, 50, 22, 27, Am, { amb: 0.4 });   // o vidro
  P.poly([[27, 70], [30, 44], [36, 44], [39, 70]], '#f8f4ec'); P.ball(33, 39, 3, 4, ramp('#f0d8c0')); P.poly([[29, 37], [33, 33], [37, 37], [38, 52], [28, 52]], '#d8a858');   // a Ada lá dentro
  for (let x = 13; x <= 53; x += 8) P.rect(x, 23, 2, 54, Fe[1]); P.rect(10, 76, 46, 5, Fe[2]); P.rect(14, 81, 38, 4, Fe[1]);   // grades e base
  for (const s of [0, 1]) { const x0 = s ? 56 : 9; for (let y = 26; y < 70; y += 4) P.rect(x0 + ((y / 4 + b) % 2), y, 2, 3, '#8a8a94'); }   // correntes
  if (est === 'hit') { P.line(24, 34, 30, 50, '#ffffff'); P.line(30, 50, 26, 62, '#ffffff'); }
  return A3[k] = P.outline().canvas();
}
function remadoraArt10(f, est) {   // ADA, A REMADORA: dezenove anos, gorro de lã vermelho, trança cor de mel, suéter de pescador, botas, um REMO; olhos castanhos, comuns
  const k = 'rem10' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(32, 56), b = f % 2, Su = ramp('#4a5a6a'), pe = ramp('#f0d0b0'), at = est === 'atk';
  P.rect(11, 42, 4, 12, '#2a2a34'); P.rect(17, 42, 4, 12, '#2a2a34'); P.rect(10, 52, 6, 4, '#3a2a1a'); P.rect(16, 52, 6, 4, '#3a2a1a');
  P.poly([[8, 44], [9, 19 + b], [23, 19 + b], [24, 44]], Su[2]); for (let y = 22; y < 42; y += 3) for (let x = 10; x < 23; x += 3) P.p(x + (y % 2), y + b, Su[1]);   // o tricô
  P.ball(16, 12 + b, 5, 6, pe, { amb: 0.45 }); P.p(14, 12 + b, '#4a2a1a'); P.p(18, 12 + b, '#4a2a1a'); P.p(13, 14 + b, '#d0907a'); P.p(19, 14 + b, '#d0907a'); P.rect(15, 16 + b, 3, 1, '#b87a6a');
  P.rect(10, 4 + b, 12, 5, '#9a2a2a'); P.ball(16, 4 + b, 6, 3, ramp('#9a2a2a')); P.rect(15, 0 + b, 2, 2, '#e8e0d0');   // o gorro
  P.rect(10, 8 + b, 12, 2, '#d8a858'); for (let y = 9; y < 31; y += 3) { P.rect(20 + (y % 2), y + b, 3, 2, '#d8a858'); P.p(21 + (y % 2), y + 2 + b, '#b08038'); } P.p(22, 31 + b, '#c83a3a');   // franja e a trança
  if (at) { P.line(2, 14, 30, 34, '#8a6a4a', 2); P.ball(4, 15, 4, 3, ramp('#8a6a4a')); }
  else { P.line(6, 54, 26, 6, '#8a6a4a', 2); P.ball(7, 51, 3, 5, ramp('#8a6a4a')); }   // o remo
  return A3[k] = P.outline().canvas();
}
function memoriaArt10(f, tipo) {   // UMA LEMBRANÇA DO BAÚ: um globo de âmbar com uma coisa dentro (pastel, a voz da mãe, o ponto do 31, a primeira chama da Lume)
  const k = 'mem10' + tipo + (f % 4); if (A3[k]) return A3[k];
  const P = new Pix(22, 26), y = [0, 1, 2, 1][f % 4];
  P.ball(11, 12 - y, 9, 9, ramp('#ffd890'), { amb: 0.6 });
  if (tipo === 'pastel') { for (let x = 4; x <= 18; x++) { const hh = Math.round(Math.sqrt(Math.max(0, 49 - (x - 11) * (x - 11)))); P.rect(x, 15 - y - hh, 1, hh + 1, '#e8b060'); P.p(x, 15 - y - hh, '#f8d890'); if (x % 2) P.p(x, 16 - y, '#b07a30'); } }
  else if (tipo === 'mae') { P.ball(9, 10 - y, 2, 2, ramp('#e86a6a')); P.ball(13, 10 - y, 2, 2, ramp('#e86a6a')); P.poly([[7, 11 - y], [11, 16 - y], [15, 11 - y]], '#e86a6a'); }
  else if (tipo === 'ponto') { P.rect(10, 8 - y, 2, 10, '#5a5a5a'); P.rect(6, 6 - y, 10, 5, '#e8c020'); P.rect(7, 7 - y, 3, 1, '#1a1a1a'); P.p(9, 8 - y, '#1a1a1a'); P.rect(8, 8 - y, 1, 1, '#1a1a1a'); P.rect(7, 9 - y, 3, 1, '#1a1a1a'); P.rect(12, 7 - y, 1, 3, '#1a1a1a'); P.p(11, 7 - y, '#1a1a1a'); }
  else { P.ball(11, 13 - y, 3, 4, ramp('#ff8a30')); P.ball(11, 11 - y, 2, 3, ramp('#ffd060')); }
  P.rect(8, 22, 6, 2, 'rgba(255,216,144,0.6)');
  const c = P.outline().canvas(); c._esq = false; return A3[k] = c;
}
WHO.caixa10 = { name: () => 'A Caixa de Música', portrait: () => retratoDe3('cxm10', () => caixaArt10(0, ''), 6, 4), voice: () => sfx('blipTri', 880), col: '#f0e0ff', edge: '#b890e0' };
WHO.jorge10 = { name: () => G.flags.c10Jorge ? 'Seu Jorge' : 'O Pavio-Mor', portrait: () => retratoDe3(G.flags.c10Jorge ? 'jor10b' : 'jor10', () => pavioArt10(0, '', G.flags.c10Jorge ? 'livre' : 'jorge'), 1, 1), voice: () => sfx('blipLow', 170), col: '#e8e0d0' };
WHO.ada10 = { name: () => 'Ada', portrait: () => retratoDe3('rem10', () => remadoraArt10(0, ''), 0, 1), voice: () => sfx('blipTri', 560), col: '#f8f0e0', edge: '#9a2a2a' };

// ---------- inimigos ----------
const varSon10 = u => u ? (u._v10 != null ? u._v10 : (u._v10 = Math.floor(Math.random() * 4))) : 0;
Object.assign(INIM3, {
  sonambulo10: { nome: 'Sonâmbulo', mhp: 1150, atkF: 158, atkM: 30, defF: 36, defM: 36, vel: 9, ten: 10, des: 6, ps: 2, ia: 'cao', spr: (t, s, u) => sonambuloArt10(Math.floor(t / 30), s, varSon10(u)), xp: 60 },
  notaNinar10: { nome: 'Nota de Ninar', mhp: 820, atkF: 30, atkM: 205, defF: 30, defM: 64, vel: 14, ten: 10, des: 16, ps: 4, ia: 'longe', alcance: 5, mago: { cor: '#b0a0ff', sig: 'Canto', sin: 'Sombra' }, spr: (t, s) => notaArt10(Math.floor(t / 10), s), xp: 150 },
  pavio10: { nome: 'Pavio da Coroa', mhp: 1350, atkF: 186, atkM: 150, defF: 52, defM: 50, vel: 11, ten: 20, des: 10, ps: 3, ia: 'cao', spr: (t, s) => pavioArt10(Math.floor(t / 24), s), xp: 170 },
  caixa10: { nome: 'A Caixa de Música', chefe: true, mhp: 12500, atkF: 120, atkM: 210, defF: 56, defM: 72, vel: 12, ten: 60, des: 8, ps: 0, ia: 'longe', alcance: 6, mago: { cor: '#e8c8ff', sig: 'Canto', sin: 'Sombra' }, spr: (t, s) => esc6m(caixaArt10(Math.floor(t / 10), s), 2), xp: 1200 },
  corda10: { nome: 'A Chave de Corda', mhp: 1500, atkF: 60, atkM: 20, defF: 24, defM: 24, vel: 5, ten: 99, des: 0, ps: 0, ia: 'longe', alcance: 1, spr: (t, s) => chaveArt10(Math.floor(t / 8), s), xp: 0 },
  jorge10: { nome: 'O Pavio-Mor', chefe: true, mhp: 9500, atkF: 180, atkM: 180, defF: 62, defM: 60, vel: 12, ten: 50, des: 10, ps: 3, ia: 'cao', spr: (t, s) => esc6m(pavioArt10(Math.floor(t / 26), s, 'jorge'), 2), xp: 1500 },
  adaA10: { nome: 'A Sereníssima', chefe: true, mhp: 17000, atkF: 140, atkM: 210, defF: 60, defM: 86, vel: 14, ten: 70, des: 14, ps: 3, ia: 'longe', alcance: 6, mago: { cor: '#fff4c8', sig: 'Âmbar', sin: 'Luz' }, spr: (t, s) => esc6m(adaArt10(Math.floor(t / 10), s), 2), xp: 0 },
  adaB10: { nome: 'A Lanterna de Novecentos Anos', chefe: true, mhp: 15000, atkF: 155, atkM: 165, defF: 70, defM: 80, vel: 11, ten: 90, des: 6, ps: 0, ia: 'longe', alcance: 9, mago: { cor: '#ffc860', sig: 'Âmbar', sin: 'Âmbar' }, spr: (t, s) => esc6m(lanternaArt10(Math.floor(t / 12), s), 2), xp: 0 },
  adaC10: { nome: 'Ada', chefe: true, mhp: 3800, atkF: 96, atkM: 96, defF: 38, defM: 38, vel: 14, ten: 60, des: 14, ps: 4, ia: 'cao', mago: { cor: '#c8e0f0', sig: 'Geada', sin: 'Sombra' }, spr: (t, s) => esc6m(remadoraArt10(Math.floor(t / 26), s), 2), xp: 0 }
});
Object.assign(RES3, { sonambulo10: { sombra: 30 }, notaNinar10: { sombra: 40, luz: -20, faisca: -30 }, pavio10: { luz: 40, brasa: 40, geada: -30, vao: -20 }, caixa10: { sombra: 40, faisca: -40, brasa: -20 }, corda10: {},
  jorge10: { luz: 40, brasa: 50, geada: -30 }, adaA10: { luz: 60, sombra: -30, vao: -20 }, adaB10: { luz: 80, brasa: 50, sombra: -30, vao: -30, geada: -20 }, adaC10: { geada: 30, vao: -30, brasa: -20 } });
Object.assign(ESC3, { sonambulo10: 3, notaNinar10: 2, pavio10: 4, caixa10: 9, corda10: 2, jorge10: 10, adaA10: 12, adaB10: 14, adaC10: 8 });
Object.assign(FRAQ_FIS3, { sonambulo10: ['corte'], notaNinar10: ['corte'], pavio10: ['mordida'], caixa10: ['mordida'], corda10: ['mordida', 'corte'], jorge10: ['corte'], adaA10: ['mordida'], adaB10: ['corte'], adaC10: ['mordida', 'corte'] });
Object.assign(XP3, { sonambulo10: 60, notaNinar10: 150, pavio10: 170, caixa10: 1200, corda10: 0, jorge10: 1500, adaA10: 0, adaB10: 0, adaC10: 0 });
Object.assign(COBRE3, { sonambulo10: 0, notaNinar10: 6, pavio10: 22, caixa10: 0, corda10: 0, jorge10: 0, adaA10: 0, adaB10: 0, adaC10: 0 });
Object.assign(DROP3, { notaNinar10: [['tinta', 0.3]], pavio10: [['frasco', 0.15]], caixa10: [['frasco', 2]], jorge10: [['frasco', 2]] });
Object.assign(MOVES3, {
  sonambulo10: [
    { nm: 'Abraço Sonâmbulo', alc: [1, 1], pow: 0.9, def: { k: 'agarrao' }, st: ['sono', 1, 25], p: 3 },
    { nm: 'Tropeço', alc: [1, 1], pow: 0.7, largo: true, def: { k: 'anel' }, st: ['caido', 1, 30], p: 2, rec: 2 }],
  notaNinar10: [
    { nm: 'Nota Aguda', alc: [1, 5], pow: 0.75, tipo: 'faisca', def: { k: 'desvio' }, st: ['tonto', 1, 40], p: 3 },
    { nm: 'Canção de Ninar', pag: 'Canto + Sombra', alc: [2, 5], pow: 0.7, largo: true, tipo: 'sombra', def: { k: 'anel' }, prep: true, stPrep: ['sono', 1], p: 2, rec: 3 }],
  pavio10: [
    { nm: 'Vara de Acender', alc: [1, 2], reta: true, pow: 1.0, tipo: 'brasa', def: { k: 'anel' }, st: ['queimando', 2, 40], p: 3 },
    { nm: 'Acender o Pavio', alc: [1, 3], pow: 0.8, tipo: 'luz', def: { k: 'desvio' }, st: ['azar', 1, 50], p: 2, rec: 2 }],
  caixa10: [
    { nm: 'Ciranda', alc: [1, 3], pow: 0.8, largo: true, tipo: 'sombra', def: { k: 'seq', n: 4 }, st: ['tonto', 1, 40], p: 3 },
    { nm: 'Bailarina de Porcelana', alc: [1, 6], pow: 1.0, tipo: 'sombra', def: { k: 'desvio' }, st: ['fraco', 1, 50], p: 3 },
    { nm: 'A Música Para', pag: 'Canto + Sombra', alc: [1, 6], pow: 1.25, largo: true, tipo: 'sombra', def: { k: 'anel' }, prep: true, stPrep: ['lento', 1], p: 2, rec: 3 }],
  corda10: [{ nm: 'Tique-Taque', alc: [1, 1], pow: 0.3, def: { k: 'anel' }, p: 1 }],
  jorge10: [
    { nm: 'Vara de Acender', alc: [1, 2], reta: true, pow: 1.1, tipo: 'brasa', def: { k: 'anel' }, st: ['queimando', 2, 50], p: 3 },
    { nm: 'Boa Noite', alc: [1, 3], pow: 0.8, tipo: 'luz', def: { k: 'desvio' }, st: ['sono', 1, 40], p: 2, rec: 2 },
    { nm: 'A Ronda dos Postes', pag: 'Luz + Brasa', alc: [1, 5], pow: 1.2, largo: true, tipo: 'brasa', def: { k: 'anel' }, prep: true, stPrep: ['queimando', 2], p: 2, rec: 3 }],
  adaA10: [
    { nm: 'Olhar da Lanterna', alc: [1, 6], pow: 0.8, tipo: 'luz', def: { k: 'desvio' }, st: ['azar', 1, 60], p: 3 },
    { nm: 'Chá Frio', alc: [1, 4], pow: 0.9, tipo: 'sombra', def: { k: 'seq', n: 5 }, st: ['sono', 1, 35], p: 2, rec: 2 },
    { nm: 'Decreto da Luz', pag: 'Âmbar + Luz', alc: [1, 6], pow: 1.3, largo: true, tipo: 'luz', def: { k: 'anel' }, prep: true, stPrep: ['quebrado', 2], p: 2, rec: 3 },
    { nm: 'Novecentos Anos', alc: [1, 3], pow: 1.75, tipo: 'luz', def: { k: 'anel' }, prep: true, p: 1, rec: 4, quer: 'bau' }],
  adaB10: [
    { nm: 'Raio de Âmbar', alc: [1, 9], pow: 0.8, tipo: 'luz', def: { k: 'desvio' }, st: ['queimando', 2, 40], p: 3 },
    { nm: 'O Inverno Escuro', pag: 'Sombra + Geada', alc: [1, 9], pow: 0.8, largo: true, tipo: 'geada', def: { k: 'anel' }, st: ['lento', 1, 50], p: 2, rec: 2 },
    { nm: 'O Chamado', alc: [2, 9], pow: 0.75, tipo: 'luz', def: { k: 'agarrao' }, puxa: true, prende: true, st: ['fraco', 2, 100], p: 2, rec: 3 },
    { nm: 'Cem Mil Luzes', pag: 'Âmbar + Âmbar + Âmbar', alc: [1, 9], pow: 1.15, largo: true, tipo: 'luz', def: { k: 'anel' }, prep: true, stPrep: ['azar', 1], p: 1, rec: 4 }],
  adaC10: [
    { nm: 'O Remo', alc: [1, 2], pow: 1.05, def: { k: 'anel' }, st: ['caido', 1, 30], p: 3 },
    { nm: 'Neblina do Norte', pag: 'Geada + Sombra', alc: [1, 5], pow: 0.85, largo: true, tipo: 'geada', def: { k: 'anel' }, st: ['azar', 1, 60], p: 2, rec: 2 },
    { nm: 'Digerir', alc: [1, 3], pow: 0.9, tipo: 'luz', def: { k: 'agarrao' }, prende: true, st: ['fraco', 1, 60], p: 2, rec: 3, quer: 'bau' }]
});

// ---------- aliados: os 487, os Pilares, as lembranças ----------
const PILAR10 = {
  brann: { nm: 'Brann, o Chumbo', tec: 'Rugido do Pilar', d: 'O grupo inteiro ganha GRITO e VELA.', art: f => brannArt(f) },
  kaarvo: { nm: 'Kaarvo, o Lobo do Inverno', tec: 'A Mordida de Volta', d: 'O lobo morde o chefe: 7% da vida dele, e ele CAI.', art: f => kaarvoArt(f, '') },
  santa: { nm: 'A Santa de Salgema', tec: 'Sal Que Cura', d: 'Cura 35% do grupo e tira os estados ruins.', art: f => santaArt6(f) },
  durgo: { nm: 'Mestre Durgo, o Martelo', tec: 'Um Ano de Martelo', d: 'O chefe fica QUEBRADO e FRACO, e o escudo dele perde 4 pontos.', art: f => pessoa5(DURGO6, f, 'f', '') },
  ithrien: { nm: 'Ithrien, a Sentinela', tec: 'A Flecha Que Não Erra', d: '5% da vida do chefe, LIDO e MARCADO.', art: f => ithrienArt17(f, '') },
  dobrador: { nm: 'O Dobrador', tec: 'Dobra de Pilar', d: 'Todos os inimigos ficam LENTOS e o grupo ganha PASSO LIGEIRO.', art: f => dobradorArt8(f, '', false) }
};
const chefe10 = () => AR && AR.u.find(u => u.lado === 'e' && u.hp > 0 && u.chefe);
function cutIn10(nm, frase, art) { if (!AR) return; AR.cut10 = { nm, frase, art, t: 0 }; sfx('rune'); shake(8); }
for (const [k, P] of Object.entries(PILAR10)) TEC3['pil10_' + k] = { quem: 'pilar10', nm: P.tec, ac: 1, pm: 0, rec: 99, alvo: 'si', humanoTb: true, d: 'PILAR (1 vez por luta, qualquer um do grupo chama): ' + P.nm + '. ' + P.d,
  run: async (u) => { (AR.pilUsado10 = AR.pilUsado10 || {})[k] = true; cutIn10(P.nm, P.tec, P.art); await wait(46); const c = chefe10(), ps = AR.u.filter(o => o.lado === 'p' && o.hp > 0);
    if (k === 'brann') for (const o of ps) { aplicarEst3(o, 'grito', 2, 100, true); aplicarEst3(o, 'vela', 1, 100, true); }
    if (k === 'kaarvo' && c) { dano(c, Math.round(c.mhp * 0.07), '#c8e0ff', { tag: 'PILAR' }); if (c.hp > 0) aplicarEst3(c, 'caido', 1, 100, true); }
    if (k === 'santa') for (const o of ps) { limparEst3(o); const h = Math.round(o.mhp * 0.35); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); }
    if (k === 'durgo' && c) { aplicarEst3(c, 'quebrado', 2, 100, true); aplicarEst3(c, 'fraco', 2, 100, true); if (c.escMax && !c.st.quebra) { c.esc = Math.max(1, (c.esc || 0) - 3); escudoHit3(c, (FRAQ_FIS3[c.id] || ['mordida'])[0], 0); } }
    if (k === 'ithrien' && c) { dano(c, Math.round(c.mhp * 0.05), '#e8fff0', { tag: 'PILAR' }); if (c.hp > 0) { aplicarEst3(c, 'revelado', 9, 100, true); aplicarEst3(c, 'marcado', 2, 100, true); } }
    if (k === 'dobrador') { for (const o of AR.u) if (o.lado === 'e' && o.hp > 0) aplicarEst3(o, 'lento', 2, 100, true); for (const o of ps) aplicarEst3(o, 'esquiva', 1, 100, true); }
    sfx('crit'); await wait(10); } };
TEC3.apagar10 = { quem: 'apagar10', nm: 'Apagar Lanterna', ac: 2, pm: 0, rec: 0, alvo: 'si', humanoTb: true, d: 'Apaga a lanterna encostada. Cada lanterna acesa é alguém, e ela bebe dele: menos luz, menos cura para ela.',
  run: async (u) => { if (!apagaPerto9(u, 1)) falaArena('Nenhuma lanterna encostada.'); } };
TEC3.ficha10 = { quem: 'ficha10', nm: 'Ficha Aberta', ac: 3, pm: 0, rec: 1, alvo: 'ini', alc: [1, 4], pode: (u, o) => o.id === 'adaC10', d: 'O que não fecha não se digere. Tira uma CAMADA DE ÂMBAR da Ada e bate (mágico x1,2; sem âmbar, x1,6).',
  run: async (u, o) => { if (AR.amb10 > 0) { AR.amb10--; num(o, 'ÂMBAR -1', '#ffd890'); poeira3(cxu(o), cyu(o) - 16, 18, '#ffd890', { v: 1.6 }); falaArena(AR.amb10 ? 'Uma camada de âmbar racha e cai. (' + AR.amb10 + ' restam)' : 'O ÂMBAR DELA RACHA INTEIRO. Agora é só uma moça de gorro.'); }
    await golpe(u, o, AR.amb10 > 0 ? 1.2 : 1.6, true); } };
const MEM10 = { pastel: { nm: 'O Pastel da Feira', mhp: 2200 }, mae: { nm: 'A Voz da Mãe', mhp: 2000 }, ponto: { nm: 'O Ponto do 31', mhp: 2400 }, lume: { nm: 'A Primeira Chama', mhp: 2300 } };
function memoriaUnid10(k) { const B = MEM10[k];
  return novaUnidade({ id: 'mem10_' + k, nome: B.nm, lv: 40, mhp: B.mhp, mmp: 0, atkF: 60, atkM: 120, defF: 40, defM: 50, vel: 10, ten: 20, des: 6, dom: 0, ps: 0, morador7: 'mem_' + k, papel7: 'mem_' + k, spr: (t) => memoriaArt10(Math.floor(t / 10), k) }, 'p', 0, 0); }
function soldadoUnid10(i) { return novaUnidade({ id: 'sold10_' + i, nome: ['Soldado de Meia', 'Cabo de Meia', 'Sargento de Meia'][i % 3], lv: 40, mhp: 1500, mmp: 0, atkF: 150, atkM: 20, defF: 58, defM: 34, vel: 11, ten: 18, des: 8, dom: 0, ps: 2, morador7: 'sold' + i, papel7: 'lanca',
  spr: (t, s) => { const c = lanceiroArt7(Math.floor(t / 24), s); c._esq = true; return c; } }, 'p', 0, 0); }
function marechalUnid10() { return novaUnidade({ id: 'mar10', nome: 'Marechal Brasão', lv: 46, mhp: 2600, mmp: 0, atkF: 170, atkM: 40, defF: 66, defM: 44, vel: 12, ten: 30, des: 10, dom: 0, ps: 2, morador7: 'marechal', papel7: 'comando',
  spr: (t, s) => { const c = marechalArt7(Math.floor(t / 26), s); c._esq = true; return c; } }, 'p', 0, 0); }
{ const _am10 = acaoMorador7; acaoMorador7 = async function (u) {
  const P = u.papel7 || ''; if (!(P.startsWith('mem_') || P === 'lanca' || P === 'comando')) return _am10.apply(this, arguments);
  AR.cur = { x: u.x, y: u.y }; await wait(10);
  const ini = AR.u.filter(o => o.lado === 'e' && o.hp > 0), viz = ini.filter(o => ad(o, u) === 1), bau = AR.u.find(o => o.id === 'bau' && o.hp > 0);
  if (P === 'mem_pastel') { if (bau && bau.hp < bau.mhp) { const h = Math.round(bau.mhp * 0.1); bau.hp = Math.min(bau.mhp, bau.hp + h); num(bau, '+' + h, '#8aff9a'); sfx('heal'); } falaArena('O gosto do pastel da feira, de carne, numa terça. O baú lembra. (+10%)'); }
  else if (P === 'mem_mae') { if (bau) { aplicarEst3(bau, 'vela', 1, 100, true); } falaArena('"Vem almoçar, menino." Uma voz da cozinha. (VELA no baú)'); }
  else if (P === 'mem_ponto') { if (bau) aplicarEst3(bau, 'grito', 1, 100, true); tensao3(12); falaArena('O ponto do 31, às seis e quarenta, com garoa. (GRITO, +12 Tensão)'); }
  else if (P === 'mem_lume') { const a = ini.find(o => o.chefe) || ini[0]; if (a) { await golpe(u, a, 0.5, true); falaArena('A primeira vez que a Lume acendeu dentro dele. Ainda queima.'); } }
  else if (P === 'lanca') { const lg = ini.filter(o => ad(o, u) <= 4).sort((a, b) => ad(a, u) - ad(b, u))[0]; if (viz.length) await golpe(u, viz[0], 0.45); else if (lg) { await golpe(u, lg, 0.3); falaArena(u.nome + ' arremessa a lança.'); } else { aplicarEst3(u, 'vela', 1, 100, true); falaArena(u.nome + ' segura a linha.'); } }
  else if (P === 'comando') { let n = 0; for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && o !== u && ad(o, u) <= 3) { aplicarEst3(o, 'grito', 1, 100, true); n++; }
    if (viz.length) await golpe(u, viz[0], 0.6); falaArena('Marechal: "' + ['FIRMES!', 'Pela cidade que dá nome a todo mundo!', 'Quatrocentos e oitenta e sete, AVANTE!'][AR.rodada % 3] + '"' + (n ? ' (GRITO em ' + n + ')' : '')); }
  await wait(16);
}; }

// ---------- montagem: grupo, peles, extras ----------
let PEND10 = null;
const partySono10 = () => ['bau', 'filhote'].map(k => G.grupo3.find(m => m.id === k)).filter(Boolean);
{ const _a3_10 = arena3; arena3 = function (cfg) {
  if (cfg && cfg.sono10 && !cfg.party) cfg = Object.assign({}, cfg, { party: partySono10() });
  if (cfg && cfg.adaC10 && !cfg.party) { const b = G.grupo3.find(m => m.id === 'bau'); cfg = Object.assign({}, cfg, { party: b ? [b] : partyPadrao3().slice(0, 1) }); }
  if (cfg && cfg.duo10 && !cfg.party) cfg = Object.assign({}, cfg, { party: duoParty17(), duo8: true });
  PEND10 = cfg && (cfg.adaB10 || cfg.adaC10 || cfg.guerra10) ? cfg : null;
  const p = _a3_10.call(this, cfg);
  if (AR) { AR.pele10 = cfg.sono10 ? 'sono' : cfg.lua10 ? 'lua' : (cfg.adaA10 || cfg.adaB10) ? 'terraco' : cfg.adaC10 ? 'fundo' : null;
    AR.m10 = cfg.caixa10 ? 'caixa' : cfg.jorge10 ? 'jorge' : cfg.adaA10 ? 'adaA' : cfg.adaB10 ? 'adaB' : cfg.adaC10 ? 'adaC' : null;
    if (cfg.duo10) AR.duo17 = true;
    if (AR.pele10) { AR.pele7 = AR.pele8 = AR.pele9 = null;
      for (const L of AR.m) for (const c of L) { if (c.t === 'grama' || c.t === 'agua') c.t = 'terra'; c.flor = false; c.h = 0; }
      for (const L of AR.m) for (const c of L) if (c.t === 'arvore' && (AR.pele10 !== 'terraco' && AR.pele10 !== 'lua')) c.t = 'pedra';
      if (AR.pele10 === 'terraco' || AR.pele10 === 'lua') { for (const L of AR.m) for (const c of L) if (c.t === 'arvore') c.t = 'terra';
        const n = AR.pele10 === 'terraco' ? (cfg.adaA10 ? 7 : 4) : 4; for (let i = 0, tent = 0; i < n && tent < 200; tent++) { const x = 3 + Math.floor(Math.random() * (COLS - 6)), y = 1 + Math.floor(Math.random() * (ROWS - 2)); if (!unidadeEm(x, y) && AR.m[y][x].t === 'terra') { AR.m[y][x].t = 'arvore'; i++; } } }
      if (AR.pele10 === 'fundo') for (const L of AR.m) for (const c of L) if (c.t === 'pedra' && Math.random() < 0.5) c.t = 'terra';
    }
    if (AR.m10 === 'caixa') { AR.cd10 = 3; AR.chaveFora10 = 0; }
    if (AR.m10 === 'adaB') AR.porta10 = 4;
    if (AR.m10 === 'adaC') AR.amb10 = 3;
    if (AR.m10 === 'adaB' || AR.m10 === 'jorge') AR.pil10 = (cfg.pilares10 || []).slice();
    if (cfg.mus10 && typeof playMusic === 'function' && TRACKS[cfg.mus10]) playMusic(cfg.mus10);
  }
  return p; }; }
// os extras do capítulo: soldados, Marechal, lembranças (entram na rodada 0, depois do grupo)
{ const _nr10m = novaRodada; novaRodada = function () {
  if (PEND10 && AR && AR.rodada === 0) { const cfg = PEND10; PEND10 = null;
    const add = u => { u.x = -9; u.y = -9; u.extra7 = true; AR.u.push(u); return u; };
    if (cfg.marechal10 && (cfg.marechal10 !== 'se' || G.flags.c8Marechal)) add(marechalUnid10());
    for (let i = 0; i < (cfg.soldados10 || 0); i++) add(soldadoUnid10(i));
    if (cfg.adaC10) for (const k of ['pastel', 'mae', 'ponto', 'lume']) add(memoriaUnid10(k));
    if (typeof posExtras7 === 'function') posExtras7();
    if (cfg.adaC10) { const b = AR.u.find(o => o.id === 'bau'); if (b) { b.nome = (G.nomeMoca || 'Lira') + ' (no baú)'; } }
  }
  return _nr10m.apply(this, arguments);
}; }
// rende também nas lutas com extras (o checarFim do cerco não olha o rende)
{ const _cf10 = checarFim; checarFim = function () {
  if (AR && AR.c7 && AR.rende && !AR.fimFeito) for (const [id, fr] of Object.entries(AR.rende)) { const e = AR.u.find(u => u.id === id && u.lado === 'e'); if (e && e.hp > 0 && e.hp <= e.mhp * fr) {
    AR.fimFeito = true; const r = AR.res; e.hp = Math.max(1, e.hp); falaArena(e.nome + ' PARA.'); sfx('crit'); shake(8); setTimeout(() => r('win'), 1100); return true; } }
  return _cf10.apply(this, arguments);
}; }
// as técnicas do capítulo
{ const _td10 = tecsDe3; tecsDe3 = function (u) { let L = _td10.apply(this, arguments).filter(k => !k.startsWith('pil10_') && k !== 'apagar10' && k !== 'ficha10');
  if (!AR || !u || u.lado !== 'p') return L;
  if (!u.invocada && !u.morador7 && !u.extra7 && AR.pil10 && AR.pil10.length) L = L.concat(AR.pil10.filter(k => !(AR.pilUsado10 || {})[k]).map(k => 'pil10_' + k).filter(k => TEC3[k]));
  if (AR.m10 === 'adaA' && !u.invocada && !u.morador7) L = L.concat(['apagar10']);
  if (AR.m10 === 'adaC' && u.id === 'bau') L = L.concat(['ficha10']);
  return L; }; }

// ---------- as mecânicas, rodada a rodada ----------
function acendeNova10() { const ps = AR.u.filter(o => o.lado === 'p' && o.hp > 0); if (!ps.length) return; const a = ps[Math.floor(Math.random() * ps.length)];
  for (let r = 2; r < 6; r++) for (let t = 0; t < 12; t++) { const x = clamp(a.x + rand(-r, r) | 0, 1, COLS - 2), y = clamp(a.y + rand(-r, r) | 0, 0, ROWS - 1); if (!unidadeEm(x, y) && AR.m[y][x].t === 'terra' && Math.abs(x - a.x) + Math.abs(y - a.y) >= 2) { AR.m[y][x].t = 'arvore'; poeira3(cx3(x), pyc(x, y) - 30, 10, '#fff4c0', { v: 1 }); return true; } } }
{ const _nr10 = novaRodada; novaRodada = function () {
  if (AR && AR.m10 && AR.rodada >= 1 && !AR.fimFeito) {
    const R = AR.rodada + 1;
    if (AR.m10 === 'caixa') { const cx = AR.u.find(u => u.id === 'caixa10' && u.hp > 0), ch = AR.u.find(u => u.id === 'corda10' && u.hp > 0);
      if (cx) { if (!ch) { AR.chaveFora10++; if (AR.chaveFora10 > 2) { AR.chaveFora10 = 0; AR.cd10 = 3; const [x, y] = livrePerto3(clamp(cx.x - 2, 0, COLS - 1), clamp(cx.y + 2, 0, ROWS - 1)); AR.u.push(novaUnidade(Object.assign({ id: 'corda10' }, INIM3.corda10), 'e', x, y)); falaArena('A bailarina estica o braço de porcelana: uma CHAVE DE CORDA nova sai da caixa.'); } }
        else { AR.cd10--; if (AR.cd10 <= 0) { AR.cd10 = 3; let n = 0; for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && !o.horacio7) { if (aplicarEst3(o, 'sono', 1, 60) !== false && o.st.sono) n++; }
          falaArena('A CANÇÃO DO SONO. Três notas. Uma pausa.' + (n ? ' (' + n + ' dormiram)' : '')); shake(5); sfx('rune'); for (let i = 0; i < 12; i++) poeira3(cxu(cx), cyu(cx) - 30, 1, '#d8c8ff', { g: -0.03, v: 1.2, life: 70 }); } }
        if (!G.flags.tutCaixa10) { G.flags.tutCaixa10 = true; falaMoca6('A CORDA: enquanto a CHAVE gira, a cada 3 rodadas ela toca a Canção do Sono. Quebre a CHAVE: a música para por um tempo.', 'caixa10', 9999); } } }
    if (AR.m10 === 'jorge') { const j = AR.u.find(u => u.id === 'jorge10' && u.hp > 0);
      if (j && R % 2 === 0) { const al = AR.u.filter(o => o.lado === 'e' && o.hp > 0 && o !== j).sort((a, b) => a.hp / a.mhp - b.hp / b.mhp)[0] || j; aplicarEst3(al, 'grito', 1, 100, true); const h = Math.round(al.mhp * 0.04); al.hp = Math.min(al.mhp, al.hp + h); num(al, '+' + h, '#ffd070'); falaArena('O Pavio-Mor encosta a vara: ' + al.nome + ' ACENDE. (Grito, +4%)'); }
      if (!G.flags.tutJorge10) { G.flags.tutJorge10 = true; falaMoca6('Ele ACENDE os dele a cada 2 rodadas. — E o 31 está aqui. Se o ônibus passar por ele... eu não sei. Tente.', 'jorge10', 9999); } }
    if (AR.m10 === 'adaA') { const a = AR.u.find(u => u.id === 'adaA10' && u.hp > 0);
      if (a) { const n = lanternas9().length, pct = Math.min(0.018, n * 0.003); if (n) { const h = Math.round(a.mhp * pct); a.hp = Math.min(a.mhp, a.hp + h); num(a, '+' + h + ' (' + n + ' luzes)', '#fff4c0'); }
        if (R % 4 === 0 && lanternas9().length < 8 && acendeNova10()) falaArena('Ela estala os dedos: uma lanterna nova acende. Mais alguém.');
        if (!G.flags.tutAdaA10) { G.flags.tutAdaA10 = true; falaMoca6('Cada LANTERNA acesa é alguém, e ela bebe: ela se cura por lanterna. Qualquer um encostado pode APAGAR. Apaga. Todas.', 'adaA10', 9999); } } }
    if (AR.m10 === 'adaB') { const a = AR.u.find(u => u.id === 'adaB10' && u.hp > 0);
      const sol = AR.u.filter(o => o.lado === 'p' && o.hp > 0 && (o.papel7 === 'lanca' || o.papel7 === 'comando')).length;
      if (a && sol) { const d = Math.round(a.mhp * 0.008 * sol); dano(a, d, '#e8e8f0', { tag: 'LANÇAS' }); falaArena('Os de meia jogam lanças nas correntes da Lanterna. (' + d + ')'); }
      if (a && a.hp > 0) { AR.porta10--; if (AR.porta10 <= 0) { AR.porta10 = 4; let n = 0;
          for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && !o.morador7) { if (o.st.guarda) { num(o, 'SEGUROU', '#c8e8ff'); continue; } const d = Math.round(o.mhp * 0.12); o.hp = Math.max(1, o.hp - d); num(o, '-' + d, '#ffd890'); aplicarEst3(o, 'sono', 1, 35); n++; }
          AR.flash10 = 30; shake(12); sfx('crit'); falaArena('A PORTA ABRE. A viagem puxa ' + n + ' de vocês pela alma. (Quem estava em GUARDA segurou.)'); }
        if (!G.flags.tutAdaB10) { G.flags.tutAdaB10 = true; falaMoca6('A PORTA: em zero, ela puxa todo mundo que não estiver em GUARDA. QUEBRAR o escudo dela fecha a porta de novo. E os Pilares estão ouvindo: qualquer um do grupo pode chamar. Cada Pilar, uma vez.', 'adaB10', 9999); } } }
    if (AR.m10 === 'adaC') { const a = AR.u.find(u => u.id === 'adaC10' && u.hp > 0);
      if (a && R % 4 === 0 && AR.amb10 < 3) { const m = AR.u.filter(o => o.morador7 && String(o.papel7).startsWith('mem_') && o.hp > 0)[0];
        if (m) { m.hp = 0; num(m, 'DIGERIDA', '#ffd890'); poeira3(cxu(m), cyu(m) - 10, 16, '#ffd890', { v: 1.2 }); falaArena('Ada DIGERE uma lembrança: ' + m.nome + '. E fica mais dura.'); }
        else { const h = Math.round(a.mhp * 0.05); a.hp = Math.min(a.mhp, a.hp + h); num(a, '+' + h, '#ffd890'); falaArena('Sem lembrança para digerir, ela se fecha no âmbar dela mesma.'); }
        AR.amb10++; }
      if (!G.flags.tutAdaC10) { G.flags.tutAdaC10 = true; falaMoca6('Eu estou no comando. Ela tem 3 CAMADAS DE ÂMBAR: dano x0,3. FICHA ABERTA tira uma. A cada 4 rodadas ela DIGERE uma lembrança sua e fecha uma camada. As suas lembranças lutam do nosso lado. Protege elas. Protege a gente.', 'adaC10', 9999); } }
  }
  return _nr10.apply(this, arguments);
}; }
// a QUEBRA fecha a Porta
{ const _eh10 = escudoHit3; escudoHit3 = function (o) { const antes = o && o.st && o.st.quebra; const r = _eh10.apply(this, arguments);
  if (AR && o && !antes && o.st && o.st.quebra && o.id === 'adaB10' && AR.m10 === 'adaB') { AR.porta10 = 4; falaArena('O ESCUDO DELA QUEBROU: A PORTA FECHA DE NOVO. (4 rodadas)'); }
  return r; }; }
// dano: o âmbar da Ada; a buzina que o Jorge conhece; o sonâmbulo que acorda
{ const _dn10 = dano; dano = function (u, v, cor, o = {}) {
  if (u && u.id === 'adaC10' && AR && AR.amb10 > 0 && v > 0) v = Math.round(v * 0.3);
  if (u && u.id === 'jorge10' && o && o.tag === 'ÔNIBUS' && AR && !AR.buzina10) { AR.buzina10 = true; aplicarEst3(u, 'fraco', 2, 100, true); aplicarEst3(u, 'tonto', 1, 100, true); num(u, 'A BUZINA...', '#ffe8a0');
    falaArena('O Pavio-Mor para. Vira a cabeça para o ônibus. "...Essa buzina. Eu conheço essa buzina." (FRACO, TONTO)'); return; }
  const antes = u ? u.hp : 0, r = _dn10.call(this, u, v, cor, o);
  if (u && u.id === 'sonambulo10' && antes > 0 && u.hp <= 0 && AR) falaArena('O sonâmbulo acorda, cai sentado na calçada e volta a dormir. Ninguém se machucou de verdade.');
  return r; }; }

// ---------- desenho: peles, contagens, o corte dos Pilares ----------
{ const _dr10 = drawArena3; drawArena3 = function () { const r = _dr10.apply(this, arguments); if (!AR) return r;
  if (AR.pele10 === 'sono') { bx.fillStyle = 'rgba(30,20,70,0.08)'; bx.fillRect(0, 0, W, H); }
  if (AR.pele10 === 'fundo') { bx.fillStyle = 'rgba(40,10,20,0.12)'; bx.fillRect(0, 0, W, H); }
  if (AR.pele10 === 'terraco' || AR.pele10 === 'lua') { const L = lanternas9(); for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (L.some(([a, b]) => Math.abs(a - x) + Math.abs(b - y) <= 1)) { bx.fillStyle = 'rgba(255,236,170,0.09)'; bx.fillRect(GX + x * CEL, GY + y * CEL, CEL, CEL); } }
  let s = null, ed = '#c8a060';
  if (AR.m10 === 'caixa') { const ch = AR.u.some(u => u.id === 'corda10' && u.hp > 0); s = ch ? 'CANÇÃO DO SONO EM ' + AR.cd10 : 'A CHAVE CAIU: SILÊNCIO'; ed = ch ? '#b890e0' : '#8aff9a'; }
  if (AR.m10 === 'adaA') { s = 'LUZES ACESAS: ' + lanternas9().length; ed = '#fff4c0'; }
  if (AR.m10 === 'adaB') { s = 'A PORTA ABRE EM ' + AR.porta10; ed = AR.porta10 <= 1 ? '#ff8a5a' : '#ffd890'; }
  if (AR.m10 === 'adaC') { s = 'ÂMBAR: ' + '#'.repeat(AR.amb10) + '-'.repeat(3 - AR.amb10); ed = AR.amb10 ? '#ffd890' : '#8aff9a'; }
  if (s) { const w = Math.min(150, W - 12); box(6, H - 22, w, 14, { fill: 'rgba(20,14,24,0.86)', edge: ed }); txt(s, 6 + w / 2, H - 20, { align: 'center', col: '#f0e8d8' }); }
  if (AR.flash10 > 0) { AR.flash10--; bx.fillStyle = `rgba(255,240,200,${AR.flash10 / 50})`; bx.fillRect(0, 0, W, H); }
  if (AR.cut10) try { const C = AR.cut10; C.t++; const k = Math.min(1, C.t / 8, (52 - C.t) / 8); if (C.t > 52) AR.cut10 = null; else {
    const y0 = H / 2 - 34, hh = 68; bx.globalAlpha = 0.9 * k; bx.fillStyle = '#0a0812'; bx.fillRect(0, y0, W, hh); bx.fillStyle = '#c8a060'; bx.fillRect(0, y0, W, 2); bx.fillRect(0, y0 + hh - 2, W, 2);
    for (let i = 0; i < 10; i++) { bx.fillStyle = 'rgba(255,216,144,0.12)'; bx.fillRect(((i * 53 + C.t * 9) % (W + 60)) - 30, y0 + 6 + (i * 13) % (hh - 12), 40, 1); }
    const img = C.art(Math.floor(C.t / 8)); if (img) { const z = Math.min(2, (hh - 6) / img.height); bx.drawImage(img, Math.round(W / 2 - 120 + (1 - k) * -40), Math.round(y0 + hh - 3 - img.height * z), Math.round(img.width * z), Math.round(img.height * z)); }
    txt(C.nm.toUpperCase(), W / 2 + 30, y0 + 18, { align: 'center', col: '#ffd890', alpha: k, shadow: true, w: Math.min(220, W - 100) }); txt(C.frase, W / 2 + 30, y0 + 36, { align: 'center', col: '#f0e8f8', alpha: k, shadow: true, w: Math.min(220, W - 100) });
    bx.globalAlpha = 1; } } catch (e) { bx.globalAlpha = 1; AR.cut10 = null; }
  return r; }; }
{ const _tt10 = tileTopo; tileTopo = function (t, v, f) { const P = AR && AR.pele10; if (!P || !['grama', 'terra', 'pedra', 'arvore'].includes(t)) return _tt10.apply(this, arguments); if (t === 'pedra' || t === 'arvore') t = 'terra';
  const k = 'tt10' + P + v; if (T3C[k]) return T3C[k]; const X = new Pix(CEL, CEL);
  if (P === 'terraco') { const R = ramp('#d8d0c4'); for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) { const borda = x === 0 || y === 0, veio = (x * 3 + y * 2 + v * 7) % 31 === 0; X.p(x, y, borda ? R[1] : veio ? '#a89880' : X.tone(R, ((x >> 3) + (y >> 3)) % 2 ? 0.5 : 0.4, x, y)); } }
  else if (P === 'fundo') { const R = ramp('#6a3428'); for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) { const tab = y % 8 === 0, letra = (x * 7 + y * 5 + v * 11) % 53 === 0; X.p(x, y, tab ? R[0] : letra ? '#ff7a6a' : X.tone(R, 0.42 + ((hash(x, y, v + 7) % 5) - 2) * 0.03, x, y)); } }
  else { const R = ramp(P === 'sono' ? '#6a6a8c' : '#6a6272'); for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) { const junta = (y % 6 === 0) || ((x + (Math.floor(y / 6) % 2) * 4) % 8 === 0); X.p(x, y, junta ? R[0] : X.tone(R, 0.42 + ((hash(x, y, v + 31) % 5) - 2) * 0.04, x, y)); } }
  return T3C[k] = X.canvas(); }; }
{ const _pa10 = pedraArt; pedraArt = function (v) { const P = AR && AR.pele10; if (!P) return _pa10.apply(this, arguments);
  return memo3('pd10' + P + (v % 3), () => { const X = new Pix(16, 26);
    if (P === 'sono') { if (v % 3 === 0) { X.rect(1, 18, 14, 6, '#e8e0f0'); X.ball(3, 18, 3, 3, ramp('#e8c0a0')); X.rect(5, 16, 9, 3, '#b8a8e0'); } else if (v % 3 === 1) { X.rect(2, 12, 12, 12, '#6a4a2a'); X.rect(2, 12, 12, 2, '#8a6a3a'); X.rect(2, 18, 12, 1, '#4a3018'); } else { X.rect(1, 14, 14, 3, '#5a3a24'); X.rect(2, 17, 2, 7, '#3a2a18'); X.rect(12, 17, 2, 7, '#3a2a18'); X.ball(7, 13, 3, 2, ramp('#d8b890')); } return X.outline().canvas(); }   // gente dormindo no chão, barril, banco com alguém
    if (P === 'fundo') { X.rect(1, 4, 14, 20, '#4a2418'); for (let i = 0; i < 3; i++) { X.rect(2, 6 + i * 6, 12, 1, '#2a1410'); X.ball(5 + i * 3, 9 + i * 6, 2, 2, ramp('#ffd890')); } return X.outline().canvas(); }   // estante de lembranças
    X.rect(4, 4, 8, 20, '#e8e4dc'); X.rect(3, 2, 10, 3, '#c8c0b0'); X.rect(3, 22, 10, 3, '#c8c0b0'); X.rect(5, 4, 1, 18, '#f8f4ec'); return X.outline().canvas(); }); }; }
{ const _ar10 = arvoreArena3; arvoreArena3 = function (x, y, t, i, q) { const P = AR && AR.pele10; if (!P || (P !== 'terraco' && P !== 'lua')) return _ar10.apply(this, arguments); const X = Math.round(x), Y = Math.round(y);
  if (P === 'lua') { bx.fillStyle = '#2a2a30'; bx.fillRect(X - 1, Y - 34, 3, 34); bx.fillRect(X - 4, Y - 2, 9, 2); bx.fillStyle = '#3a3a40'; bx.fillRect(X - 4, Y - 42, 9, 9); bx.fillStyle = '#ffc860'; bx.fillRect(X - 3, Y - 41, 7, 7); luz3(x, y - 38, 22, '#ffc860', 0.18); return; }
  bx.fillStyle = '#c8a040'; bx.fillRect(X - 1, Y - 30, 3, 30); bx.fillRect(X - 4, Y - 2, 9, 2); bx.fillStyle = '#3a3a40'; bx.fillRect(X - 4, Y - 38, 9, 9); bx.fillStyle = '#fffcf0'; bx.fillRect(X - 3, Y - 37, 7, 7); bx.fillStyle = '#2a2a2a'; bx.fillRect(X, Y - 34, 1, 1);
  luz3(x, y - 34, 24, '#fff4d8', 0.16 + Math.sin(t / 9 + x) * 0.03); }; }
function luaCheia10(x, y, r, t) { luz3(x, y, r * 3, '#fff8e0', 0.35); bx.fillStyle = '#fbf6e4'; bx.beginPath(); bx.arc(x, y, r, 0, 7); bx.fill(); bx.fillStyle = 'rgba(200,190,170,0.5)'; for (const [a, b, c] of [[-0.3, -0.2, 0.22], [0.25, 0.1, 0.16], [-0.05, 0.35, 0.12], [0.35, -0.35, 0.1]]) { bx.beginPath(); bx.arc(x + a * r, y + b * r, c * r, 0, 7); bx.fill(); } }
function porta10(x, y, r, t, ab = 1) {   // A PORTA: um círculo de luz no céu, com neblina saindo e escadas de âmbar descendo
  luz3(x, y, r * 2.6, '#ffe0a0', 0.3 * ab); bx.strokeStyle = `rgba(255,232,170,${0.8 * ab})`; bx.lineWidth = 2; bx.beginPath(); bx.arc(x, y, r, 0, 7); bx.stroke(); bx.lineWidth = 1;
  bx.fillStyle = `rgba(230,236,240,${0.55 * ab})`; bx.beginPath(); bx.arc(x, y, r - 3, 0, 7); bx.fill();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + t / 60; bx.fillStyle = `rgba(255,216,144,${0.7 * ab})`; bx.fillRect(Math.round(x + Math.cos(a) * (r + 4)), Math.round(y + Math.sin(a) * (r + 4)), 2, 2); }
  for (let i = 0; i < 5; i++) { const nx = x + Math.sin(t / 30 + i * 2) * r * 0.7, ny = y + r * 0.6 + ((t * 0.3 + i * 13) % 40); bx.fillStyle = `rgba(240,240,248,${0.25 * ab})`; bx.beginPath(); bx.ellipse(nx, ny, 14, 5, 0, 0, 7); bx.fill(); } }
{ const _fa10 = fundoArena3; fundoArena3 = function (t) { const P = AR && AR.pele10; if (!P) return _fa10.apply(this, arguments); const hz = GY + 20;
  if (P === 'fundo') { bx.fillStyle = '#12060a'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { const x = (hash(i, 3, 10) % W + t * (0.1 + (i % 3) * 0.05)) % W, y = hash(i, 5, 10) % hz; bx.fillStyle = i % 9 === 0 ? '#ffd890' : 'rgba(255,122,106,0.7)'; bx.fillRect(Math.round(x), y, 2, 3); }
    for (let i = 0; i < 4; i++) { const x = (i + 0.5) * W / 4; bx.strokeStyle = 'rgba(120,110,130,0.5)'; for (let y = 0; y < hz; y += 4) bx.strokeRect(x + Math.sin(y / 8 + i) * 2, y, 3, 3); } bx.fillStyle = '#2a1010'; bx.fillRect(0, hz - 12, W, H); return; }
  const noite = P !== 'terraco' || true; const g = bx.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, P === 'sono' ? '#0a0818' : '#0c0a20'); g.addColorStop(1, P === 'sono' ? '#1e1838' : '#2a2448'); bx.fillStyle = g; bx.fillRect(0, 0, W, hz);
  for (let i = 0; i < W / 4; i++) { bx.fillStyle = `rgba(220,210,255,${0.3 + ((Math.sin(t / 25 + i) + 1) / 2) * 0.4})`; bx.fillRect(hash(i, 1, 41) % W, hash(i, 2, 41) % (hz - 10), 1, 1); }
  if (P === 'sono') { for (let i = 0; i < 6; i++) { const x = ((i * 67 + t * 0.4) % (W + 20)) - 10, y = 8 + (i * 11) % 30 + Math.sin(t / 20 + i) * 3; bx.fillStyle = 'rgba(200,180,255,0.6)'; bx.fillRect(Math.round(x), Math.round(y), 2, 2); bx.fillRect(Math.round(x) + 1, Math.round(y) - 5, 1, 5); } }
  else luaCheia10(W * 0.8, 22, 14, t);
  if (P === 'terraco') porta10(W * 0.3, 26, 18, t, AR.m10 === 'adaB' ? 1 : 0.5);
  bx.fillStyle = P === 'terraco' ? '#1a1828' : '#141224'; for (let x = 0; x < W; x += 14) { const h = 8 + hash(x, 3, 77) % 16; bx.fillRect(x, hz - h, 13, h); if (hash(x, 4, 77) % 3 === 0) { bx.fillStyle = P === 'sono' ? '#3a3050' : '#ffc860'; bx.fillRect(x + 4, hz - h + 3, 2, 2); bx.fillStyle = P === 'terraco' ? '#1a1828' : '#141224'; } }
  bx.fillStyle = P === 'terraco' ? '#b8ac98' : '#2a2838'; bx.fillRect(0, hz - 12, W, H); }; }

// ---------- trilha ----------
Object.assign(TRACKS, {
  caixa10: { bpm: 84, bars: 8, chords: 'Am Am F E Am Dm E Am', bass: 'whole', bassVol: 0.05,
    lead: 'E6:2 C6:2 A5:2 .:10 | E6:2 C6:2 A5:2 .:10 | F6:2 D6:2 A5:2 .:2 C6:4 B5:4 | G#5:8 .:8 | E6:2 C6:2 A5:2 .:10 | D6:2 A5:2 F5:2 .:2 A5:4 D6:4 | E6:4 D6:2 C6:2 B5:4 G#5:4 | A5:12 .:4',
    leadWave: 'sine', leadVol: 0.07, arp: { rate: 2, vol: 0.012, wave: 'triangle', pat: [0, 2, 1, 2] } },
  ada10: { bpm: 168, bars: 8, chords: 'Dm Bb C A Dm Bb Gm A', bass: 'oct8', bassVol: 0.18,
    lead: 'D5:2 F5:2 A5:4 D6:4 C6:2 A5:2 | Bb5:4 A5:2 G5:2 F5:4 D5:4 | C6:2 Bb5:2 A5:2 G5:2 E5:4 C5:4 | C#5:4 E5:4 A5:6 .:2 | D6:3 C6:1 A5:2 F5:2 D5:4 A5:4 | Bb5:2 D6:2 F6:4 E6:2 D6:2 Bb5:4 | G5:2 Bb5:2 D6:4 C6:2 Bb5:2 G5:4 | A5:4 C#6:4 E6:4 A6:4',
    leadVol: 0.074, lead2: 'D4:4 F4:4 A4:4 F4:4 | Bb3:4 D4:4 F4:4 D4:4 | C4:4 E4:4 G4:4 E4:4 | A3:4 C#4:4 E4:4 C#4:4 | D4:4 F4:4 A4:4 F4:4 | Bb3:4 D4:4 F4:4 D4:4 | G3:4 Bb3:4 D4:4 Bb3:4 | A3:4 C#4:4 E4:4 A4:4',
    lead2Wave: 0.125, lead2Vol: 0.03, drums: 'k.h.s.hkk.h.s.hs', hatVol: 0.045, pad: true, padVol: 0.016 },
  despedida10: { bpm: 72, bars: 8, chords: 'C G Am F C G F G', bass: 'whole', bassVol: 0.08,
    lead: 'E5:6 D5:2 C5:8 | D5:4 G5:4 B4:8 | C5:4 E5:4 A5:6 G5:2 | F5:12 .:4 | E5:4 G5:4 C6:6 B5:2 | B5:4 A5:4 G5:8 | A5:4 F5:4 C5:4 F5:4 | G5:12 .:4',
    leadWave: 'triangle', leadVol: 0.07, arp: { rate: 4, vol: 0.016, wave: 'triangle', pat: [0, 1, 2, 1] }, pad: true, padVol: 0.026 },
  creditos10: { bpm: 100, bars: 8, chords: 'D A Bm G D A G A', bass: 'walk', bassVol: 0.12,
    lead: 'F#5:4 A5:4 D6:6 C#6:2 | B5:4 A5:4 E5:8 | F#5:4 D5:4 B4:4 D5:2 E5:2 | D5:8 B4:8 | A5:4 F#5:2 A5:2 D6:8 | C#6:4 B5:2 A5:2 E5:8 | G5:4 F#5:4 E5:4 D5:4 | E5:12 .:4',
    leadWave: 0.25, leadVol: 0.062, arp: { rate: 2, vol: 0.016 }, drums: 'k...h...k.k.h...', hatVol: 0.025, pad: true, padVol: 0.02 }
});
if (typeof LUTA_MUS7 !== 'undefined') LUTA_MUS7.push('ada10', 'caixa10');

// ---------- reações dos Guardados ----------
Object.assign(REACAO19, {
  caixa10: { amp: ['A Caixa de Música', 'O relógio de areia! Você ficou velho, Ampulheta. — Eu não. Eu nunca fico. Brinca comigo?'], sino: ['A Caixa de Música', 'O SINO! Toca comigo! Toca comigo! — Ah. Você só toca para marchar. Que chato.'] },
  jorge10: { amp: ['* O Pavio-Mor', 'olha a Ampulheta e a vara treme na mão dele. Alguma coisa nele quer perguntar as horas.'], sino: ['* O Pavio-Mor', 'ouve o Sino e, por um segundo, bate continência. Ninguém sabe por quê. Nem ele.'] },
  adaA10: { amp: ['Ada', 'A Ampulheta. — A primeira coisa que eu roubei, novecentos anos atrás, foi uma hora. Você lembra de mim, não lembra?'], sino: ['Ada', 'O Sino do Chamado. Que inveja. Você chamava exércitos. Eu só sei chamar ônibus.'] },
  adaB10: { amp: ['* A Lanterna', 'pisca para a Ampulheta, devagar, como quem conta. Os grãos de areia lá dentro param de cair.'], sino: ['* A Lanterna', 'responde ao Sino com cem mil luzes piscando juntas. Lá embaixo, a cidade inteira acorda assustada.'] },
  adaC10: { amp: ['Ada', '...Eu tinha um relógio de bolso. Do meu pai. Eu nunca soube que horas eram na barca.'], sino: ['Ada', 'Na minha vila tinha um sino de neblina. Ele tocava para os barcos acharem o caminho de casa.'] }
});
