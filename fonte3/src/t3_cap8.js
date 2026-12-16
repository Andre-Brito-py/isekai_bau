// ================= CAPÍTULO 8 — A OITAVA CADEIRA (T3 v21) — MOTOR =================
// Pedido do usuário: "continue o próximo capítulo". Segue a bíblia: o baú senta na OITAVA CADEIRA (a "cadeira do mar", vaga
// há ~300 anos), com título escolhido (O Que Guarda / O Baú Sem Fundo / A Tampa do Mundo), e evolui para a forma de PILAR
// (CAIXA DE PANDORA, arte já feita pelo usuário); a vila vira CIDADE. Diretrizes: magos inimigos, 3+ momentos do casal,
// 2 mini-chefes + chefe, uma luta em dupla, segredo, voz de sistema da moça nos momentos de sistema.
// Este arquivo: arte, inimigos e MECÂNICAS NOVAS. A história fica em t3_cap8b.js.
// - A CIDADE (G.flags.cidade8): o bairro novo do outro lado do rio (escola da Neide, correio, feira, casas novas e a Pedra do
//   Cerco com o escudo da Lurdinha). Entra no mapa andável do vale.
// - A MARÉ (cfg.mare8): no navio de memória do Almirante, a cada 3 rodadas a maré sobe e lava as duas fileiras da beira:
//   quem está nelas leva 8% e fica LENTO. O BAÚ BOIA (é um baú): não leva nada e ganha +1 passo.
// - O ECO SEM SOMBRA (o Dobrador): ele está em dois lugares. Um deles não tem sombra; bater nele não conta. O eco volta toda
//   rodada. O de verdade DOBRA o espaço e troca de lugar no fim de cada vez dele.

// ---------- arte: a tripulação de memória ----------
function marujoSalArt8(f, est) {   // MARUJO DE SAL: um marinheiro feito de sal cristalizado, camisa listrada, gorro, facão
  const k = 'mrj8' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(26, 44), b = f % 2, S = ramp('#d8dce4'), a = est === 'atk' ? -5 : 0;
  P.rect(9, 35, 3, 9, S[1]); P.rect(15, 35, 3, 9, S[1]); P.rect(8, 42, 5, 2, '#3a3a44'); P.rect(14, 42, 5, 2, '#3a3a44');
  P.poly([[7, 36], [8, 16 + b], [20, 16 + b], [21, 36]], '#e8ecf4'); for (let y = 18; y < 36; y += 4) P.rect(8, y + b, 13, 2, '#3a5a9a');   // camisa listrada
  P.ball(14, 10 + b, 5, 5, S, { amb: 0.35 }); P.p(12, 10 + b, '#e8a040'); P.p(16, 10 + b, '#e8a040');   // olhos de âmbar
  for (let i = 0; i < 4; i++) P.p(11 + i * 2, 14 + b, S[3]);   // barba de cristal
  P.rect(9, 4 + b, 10, 3, '#2a3a6a'); P.rect(12, 3 + b, 4, 1, '#2a3a6a');
  P.line(6 + a, 26, 0 + a, 18, '#c8ccd4'); P.line(6 + a, 27, 1 + a, 20, '#a8acb4'); P.rect(5 + a, 25, 3, 3, '#6a4a2a');
  return A3[k] = P.outline().canvas();
}
function bruxaSalArt8(f, est) {   // BRUXA DO SAL (maga: Sal + Sombra): manto escuro com barra de crosta branca, cabelo preto comprido, o OLHO na testa
  const k = 'bxs8' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(26, 46), b = f % 2, C = ramp('#2a2a3a'), a = est === 'atk' ? -3 : 0;
  P.poly([[5, 45], [8, 15 + b], [19, 15 + b], [22, 45]], C[2]); for (let x = 5; x < 22; x += 2) P.rect(x, 42 + (x % 4 ? 0 : 1), 2, 3, '#e8ecf0');
  P.poly([[7, 16 + b], [8, 4 + b], [19, 4 + b], [20, 22 + b]], '#141018');   // o cabelo
  P.ball(13, 10 + b, 4, 5, ramp('#c8b8a8'), { amb: 0.4 }); P.p(11, 11 + b, '#3a2a3a'); P.p(15, 11 + b, '#3a2a3a');
  P.rect(12, 6 + b, 3, 2, '#ffffff'); P.p(13, 6 + b, '#8a2a4a');   // o olho na testa
  P.line(3, 6 + a, 3, 45, '#7a6a5a'); P.ball(3, 4 + a, 3, 3, ramp('#f0f4f8')); if (est === 'atk') { P.p(0, 1 + a, '#ffffff'); P.p(6, 2 + a, '#c8c8ff'); }
  return A3[k] = P.outline().canvas();
}
function imediatoArt8(f, est) {   // O IMEDIATO DE SAL: grandalhão de casaco, barba de cristais, arpão, um cordão de conchas
  const k = 'imd8' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(34, 54), b = f % 2, S = ramp('#d8dce4'), Ca = ramp('#2a3a5a'), a = est === 'atk' ? -8 : 0;
  P.rect(11, 44, 5, 10, '#3a3a44'); P.rect(19, 44, 5, 10, '#3a3a44'); P.rect(10, 52, 7, 2, '#1a1a20'); P.rect(18, 52, 7, 2, '#1a1a20');
  P.poly([[6, 46], [8, 18 + b], [27, 18 + b], [29, 46]], Ca[2]); P.rect(16, 18 + b, 3, 28, '#c8a040'); for (let i = 0; i < 4; i++) P.p(14 + i * 2, 22 + b + (i % 2), ['#f0d8c8', '#e8c0a8'][i % 2]);
  P.ball(17, 11 + b, 7, 7, S, { amb: 0.3 }); P.p(14, 10 + b, '#e8a040'); P.p(20, 10 + b, '#e8a040');
  for (let i = 0; i < 7; i++) P.rect(11 + i * 2, 15 + b + (i % 2), 1, 5, S[3 - (i % 2)]);   // barba de sal
  P.rect(10, 3 + b, 14, 3, '#1a2a4a'); P.rect(12, 1 + b, 10, 2, '#1a2a4a');
  P.line(4 + a, 2, 4 + a, 50, '#7a5a3a'); P.poly([[4 + a, 2], [0 + a, 8], [4 + a, -2 + 3], [8 + a, 8]], '#c8ccd8'); P.line(4 + a, 6, 1 + a, 10, '#a8acb8');
  return A3[k] = P.outline().canvas();
}
function almiranteArt8(f, est) {   // O ECO DO ALMIRANTE: capitão de casaco azul-marinho com dourado, chapéu de três pontas, corpo de âmbar translúcido, ÂNCORA na corrente
  const k = 'alm8' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(36, 58), b = f % 2, Am = ramp('#e0a040'), Ca = ramp('#1e2c52'), a = est === 'atk' ? 6 : 0;
  P.poly([[6, 56], [9, 18 + b], [27, 18 + b], [30, 56]], Ca[2]); P.poly([[6, 56], [9, 18 + b], [12, 56]], Ca[1]);
  for (let y = 22; y < 52; y += 5) { P.p(15, y + b, '#e8c060'); P.p(21, y + b, '#e8c060'); }
  P.rect(8, 18 + b, 6, 2, '#e8c060'); P.rect(22, 18 + b, 6, 2, '#e8c060');   // dragonas
  P.ball(18, 12 + b, 6, 7, Am, { amb: 0.3 }); P.p(15, 11 + b, '#fff8d0'); P.p(21, 11 + b, '#fff8d0');   // rosto de âmbar, olhos acesos
  for (let i = 0; i < 6; i++) P.rect(13 + i * 2, 16 + b + (i % 2), 1, 4, Am[1]);
  P.poly([[7, 6 + b], [18, 1 + b], [29, 6 + b], [26, 8 + b], [10, 8 + b]], '#141c34'); P.rect(9, 6 + b, 18, 2, '#e8c060');   // tricórnio
  for (let i = 0; i < 6; i++) P.p(28 + (i % 2), 26 + i * 3 + b, '#8a8a96');   // a corrente
  const ax = 30 + a, ay = 46; P.rect(ax - 1, ay - 8, 3, 12, '#6a6a76'); P.line(ax - 6, ay + 4, ax + 6, ay + 4, '#6a6a76'); P.line(ax - 6, ay + 4, ax - 7, ay, '#6a6a76'); P.line(ax + 6, ay + 4, ax + 7, ay, '#6a6a76'); P.rect(ax - 3, ay - 10, 7, 2, '#8a8a96');
  return A3[k] = P.outline().canvas();
}
const almiranteBoss8 = (f, est) => esc6m(almiranteArt8(f, est), 2);
function medusaArt8(f, est) {   // A ÁGUA-VIVA-LANTERNA: sino branco com uma LANTERNA acesa dentro, tentáculos de luz
  const k = 'mds8' + (f % 4) + est; if (A3[k]) return A3[k];
  const P = new Pix(40, 52), b = f % 4, pul = [0, 1, 2, 1][b];
  for (let i = 0; i < 7; i++) { const x0 = 8 + i * 4; for (let y = 22; y < 50; y += 2) P.p(x0 + Math.round(Math.sin(y / 5 + i + b) * 2), y, y % 4 ? '#c8d8ff' : '#f4f8ff'); }
  P.ball(20, 14, 15 + pul, 12, ramp('#e8ecff'), { amb: 0.5 }); P.rect(5 - pul, 20, 31 + pul * 2, 3, '#c8d0f0');
  P.rect(17, 9, 7, 9, '#3a3a44'); P.rect(18, 10, 5, 7, est === 'hit' ? '#ffffff' : '#fff4c0'); P.p(20, 12, '#ffffff');   // a lanterna dentro
  return A3[k] = P.outline().canvas();
}
function caranguejoArt8(f, est) {   // CARANGUEJO DE ÂMBAR: casco largo e chato de âmbar com bolhas presas, olhos em haste, duas pinças (a da direita enorme)
  const k = 'crg8' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(36, 24), b = f % 2, Am = ramp('#d89030'), a = est === 'atk' ? 3 : 0;
  for (let i = 0; i < 3; i++) { P.line(9 + i * 3, 16, 3 + i * 2, 22 - ((i + b) % 2), Am[1]); P.line(22 - i * 3, 16, 28 - i * 2, 22 - ((i + b + 1) % 2), Am[1]); }
  P.ball(16, 14, 11, 5, Am, { amb: 0.45 }); P.rect(6, 15, 21, 2, Am[1]); P.p(11, 12, '#fff4c0'); P.p(18, 11, '#fff4c0'); P.p(14, 15, '#fff4c0'); P.p(21, 13, '#fff4c0');
  P.line(13, 9, 13, 5, Am[1]); P.line(19, 9, 19, 5, Am[1]); P.ball(13, 4, 1, 1, ramp('#1a1010')); P.ball(19, 4, 1, 1, ramp('#1a1010'));
  P.line(7, 12, 4, 8, Am[1]); P.ball(4, 6, 3, 2, Am);   // pinça pequena
  P.line(25, 12, 29 + a, 8, Am[1]); P.ball(30 + a, 6, 5, 4, Am, { amb: 0.3 }); P.rect(31 + a, 5, 5, 1, '#1a1010');   // a pinça grande
  const c = P.outline().canvas(); c._esq = false; return A3[k] = c;
}
function gaivotaArt8(f, est) {   // GAIVOTA-LANTERNA: gaivota branca com o peito aceso como lanterna (olha para a DIREITA)
  const k = 'gvt8' + (f % 3) + est; if (A3[k]) return A3[k];
  const P = new Pix(30, 20), b = f % 3, ab = [0, -4, 2][b];
  P.poly([[13, 10], [2, 4 + ab], [6, 12]], '#e8ecf4'); P.poly([[15, 10], [27, 4 + ab], [22, 12]], '#d8dce4');
  P.ball(15, 11, 6, 4, ramp('#f4f8ff')); P.ball(15, 12, 3, 2, ramp('#ffd880')); P.ball(21, 8, 3, 3, ramp('#f4f8ff'));
  P.p(22, 7, '#1a1a20'); P.poly([[24, 8], [28, 9], [24, 10]], '#e8a040'); P.rect(6, 12, 3, 2, '#8a8a96');
  const c = P.outline().canvas(); c._esq = false; return A3[k] = c;
}
function dobradorArt8(f, est, eco) {   // O DOBRADOR: alto, manto de PAPEL DOBRADO violeta-escuro com vincos, rosto = uma dobra lisa com uma linha; quadradinhos de papel em volta
  const k = 'dob8' + (f % 4) + est + (eco ? 'e' : ''); if (A3[k]) return A3[k];
  const P = new Pix(34, 60), b = f % 4, C = ramp(eco ? '#8a7ac8' : '#3a2a6a'), lev = [0, 1, 2, 1][b];
  P.poly([[5, 58 - lev], [11, 14 - lev], [23, 14 - lev], [29, 58 - lev]], C[2]);
  for (let i = 0; i < 6; i++) P.line(8 + i * 4, 58 - lev, 14 + i * 1.5, 16 - lev, C[i % 2 ? 1 : 3]);   // os vincos
  P.poly([[11, 14 - lev], [17, 2 - lev], [23, 14 - lev], [17, 18 - lev]], C[3]);   // o capuz dobrado
  P.poly([[13, 9 - lev], [17, 5 - lev], [21, 9 - lev], [17, 14 - lev]], eco ? '#e8e4ff' : '#f0ecf8'); P.line(14, 10 - lev, 20, 10 - lev, '#1a1028');   // o rosto: uma dobra lisa e uma linha
  P.line(10, 28 - lev, 3, 36 - lev, C[3]); P.line(24, 28 - lev, 31, 34 - lev + (est === 'atk' ? -6 : 0), C[3]);
  for (let i = 0; i < 4; i++) { const x = (i * 9 + b * 3) % 32, y = 20 + (i * 11 + b * 2) % 30; P.rect(x, y, 2, 2, '#f0ecf8'); }
  const c = P.outline().canvas(); if (eco) { const d = c.getContext('2d'); d.globalCompositeOperation = 'destination-in'; d.fillStyle = 'rgba(0,0,0,0.6)'; d.fillRect(0, 0, c.width, c.height); } return A3[k] = c;
}
WHO.imediato8 = { name: () => 'O Imediato', portrait: () => retratoDe3('imd8', () => imediatoArt8(0, ''), 1, 0), voice: () => sfx('blipLow', 110), col: '#e8ecf4', edge: '#2a3a5a' };
WHO.almirante8 = { name: () => 'O Almirante', portrait: () => retratoDe3('alm8', () => almiranteArt8(0, ''), 0, 0), voice: () => sfx('blipLow', 140), col: '#ffe8b8', edge: '#1e2c52' };
WHO.dobrador8 = { name: () => G.flags.dobNome8 ? 'O Dobrador' : '???', portrait: () => retratoDe3('dob8', () => dobradorArt8(0, ''), 0, 0), voice: () => sfx('blip', 220), col: '#e8e0ff', edge: '#3a2a6a' };
WHO.bruxa8 = { name: () => 'Bruxa do Sal', portrait: () => retratoDe3('bxs8', () => bruxaSalArt8(0, ''), 0, 0), voice: () => sfx('blip', 340), col: '#f0f0f8' };

// ---------- inimigos ----------
Object.assign(INIM3, {
  marujoSal8: { nome: 'Marujo de Sal', mhp: 1320, atkF: 182, atkM: 30, defF: 56, defM: 40, vel: 13, ten: 18, des: 12, ps: 4, ia: 'cao', spr: (t, s) => marujoSalArt8(Math.floor(t / 20), s), xp: 160 },
  bruxaSal8: { nome: 'Bruxa do Sal', mhp: 960, atkF: 30, atkM: 205, defF: 30, defM: 66, vel: 12, ten: 10, des: 10, ps: 3, ia: 'longe', alcance: 5, mago: { cor: '#f0f4ff', sig: 'Sal', sin: 'Sombra' }, spr: (t, s) => bruxaSalArt8(Math.floor(t / 22), s), xp: 170 },
  caranguejo8: { nome: 'Caranguejo de Âmbar', mhp: 1500, atkF: 165, atkM: 20, defF: 80, defM: 40, vel: 10, ten: 26, des: 8, ps: 3, ia: 'cao', cap: true, spr: (t, s) => caranguejoArt8(Math.floor(t / 16), s), manso: f => caranguejoArt8(f, ''), xp: 140 },
  gaivota8: { nome: 'Gaivota-Lanterna', mhp: 640, atkF: 150, atkM: 120, defF: 28, defM: 40, vel: 21, ten: 8, des: 22, ps: 6, ia: 'cao', cap: true, spr: (t, s) => gaivotaArt8(Math.floor(t / 6), s), manso: f => gaivotaArt8(f, ''), xp: 90 },
  imediato8: { nome: 'O Imediato', chefe: true, mhp: 11000, atkF: 205, atkM: 40, defF: 70, defM: 48, vel: 13, ten: 42, des: 12, ps: 3, ia: 'cao', spr: (t, s) => imediatoArt8(Math.floor(t / 24), s), xp: 800 },
  medusa8: { nome: 'A Água-Viva-Lanterna', chefe: true, mhp: 13500, atkF: 60, atkM: 260, defF: 44, defM: 72, vel: 12, ten: 40, des: 10, ps: 3, ia: 'cao', spr: (t, s) => medusaArt8(Math.floor(t / 10), s), xp: 820 },
  almirante8: { nome: 'O Eco do Almirante', chefe: true, mhp: 23000, atkF: 255, atkM: 210, defF: 72, defM: 64, vel: 14, ten: 50, des: 14, ps: 3, ia: 'cao', mago: { cor: '#ffe0a0', sig: 'Sal', sin: 'Céu' }, spr: (t, s) => almiranteBoss8(Math.floor(t / 26), s), xp: 1600 },
  dobrador8: { nome: 'O Dobrador', chefe: true, mhp: 42000, atkF: 280, atkM: 280, defF: 95, defM: 95, vel: 18, ten: 99, des: 24, ps: 4, ia: 'cacador', alcance: 3, mago: { cor: '#c8b8ff', sig: 'Vão', sin: 'Vão' }, spr: (t, s) => esc6m(dobradorArt8(Math.floor(t / 14), s), 2), xp: 0 },
  eco8: { nome: 'O Dobrador', chefe: true, mhp: 1, atkF: 200, atkM: 200, defF: 0, defM: 0, vel: 18, ten: 99, des: 0, ps: 4, ia: 'cacador', alcance: 3, spr: (t, s) => esc6m(dobradorArt8(Math.floor(t / 14), s, true), 2), xp: 0 }
});
Object.assign(RES3, { marujoSal8: { fisico: 10, brasa: -20, geada: 20 }, bruxaSal8: { sombra: 40, luz: -30, brasa: -20 }, caranguejo8: { fisico: 30, faisca: -40, geada: 20 }, gaivota8: { vento: 30, faisca: -30 },
  imediato8: { fisico: 20, brasa: -20, faisca: -20 }, medusa8: { luz: 60, sombra: -40, vao: -30, faisca: -30 }, almirante8: { fisico: 20, geada: 30, brasa: -10, vao: -20 }, dobrador8: { vao: 60 }, eco8: {} });
Object.assign(ESC3, { marujoSal8: 4, bruxaSal8: 2, caranguejo8: 6, gaivota8: 1, imediato8: 9, medusa8: 8, almirante8: 12, dobrador8: 14, eco8: 0 });
Object.assign(FRAQ_FIS3, { marujoSal8: ['mordida'], bruxaSal8: ['perfura', 'corte'], caranguejo8: ['impacto'], gaivota8: ['perfura'], imediato8: ['impacto'], medusa8: ['corte'], almirante8: ['impacto'], dobrador8: [], eco8: [] });
Object.assign(XP3, { marujoSal8: 160, bruxaSal8: 170, caranguejo8: 140, gaivota8: 90, imediato8: 800, medusa8: 820, almirante8: 1600, dobrador8: 0, eco8: 0 });
Object.assign(COBRE3, { marujoSal8: 22, bruxaSal8: 18, caranguejo8: 6, gaivota8: 3, imediato8: 300, medusa8: 0, almirante8: 500, dobrador8: 0, eco8: 0 });
Object.assign(DROP3, { marujoSal8: [['frasco', 0.12]], bruxaSal8: [['tinta', 0.35]], imediato8: [['frasco', 2]], almirante8: [['frasco', 2], ['pluma', 1], ['tinta', 2]] });
Object.assign(ARMA3, { caranguejo8: { nm: 'Pinça de Âmbar', min: 1, max: 1, forma: 'unico', pow: 1.05 }, gaivota8: { nm: 'Bicada Acesa', min: 1, max: 2, forma: 'unico', pow: 0.85 } });
Object.assign(MOVES3, {
  marujoSal8: [
    { nm: 'Facão Salgado', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Abordagem', alc: [2, 3], pow: 0.9, salta: true, def: { k: 'desvio' }, st: ['caido', 1, 40], p: 2, rec: 2 },
    { nm: 'Punhado de Sal', alc: [1, 2], pow: 0.5, def: { k: 'desvio' }, st: ['azar', 1, 60], p: 1, rec: 2 }],
  bruxaSal8: [
    { nm: 'Olhado', alc: [1, 5], pow: 0.6, tipo: 'sombra', def: { k: 'desvio' }, st: ['marcado', 2, 70], p: 3 },
    { nm: 'Maré de Sal', pag: 'Sal + Sombra', alc: [2, 5], pow: 1.05, largo: true, tipo: 'sombra', def: { k: 'anel' }, prep: true, stPrep: ['selado', 1], p: 2, rec: 3 }],
  caranguejo8: [
    { nm: 'Pinça de Âmbar', alc: [1, 1], pow: 1.05, def: { k: 'anel' }, st: ['quebrado', 1, 40], p: 3 },
    { nm: 'Casco Fechado', alc: [1, 1], pow: 0.4, def: { k: 'anel' }, st: ['enraizado', 1, 50], p: 1, rec: 3 }],
  gaivota8: [
    { nm: 'Bicada Acesa', alc: [1, 2], pow: 0.85, def: { k: 'desvio' }, p: 3 },
    { nm: 'Grito de Farol', alc: [1, 3], pow: 0.4, largo: true, tipo: 'luz', def: { k: 'desvio' }, st: ['azar', 1, 50], p: 2, rec: 2 }],
  imediato8: [
    { nm: 'Arpão', alc: [2, 4], reta: true, pow: 0.95, def: { k: 'desvio' }, puxa: true, st: ['caido', 1, 55], p: 3 },
    { nm: 'Varrer o Convés', alc: [1, 1], pow: 1.1, largo: true, def: { k: 'anel' }, p: 2, rec: 1 },
    { nm: 'Ninguém Senta', alc: [1, 3], pow: 1.5, def: { k: 'anel' }, prep: true, p: 2, rec: 3, quer: 'bau' }],
  medusa8: [
    { nm: 'Toque de Luz', alc: [1, 2], pow: 0.9, tipo: 'luz', def: { k: 'desvio' }, st: ['tonto', 1, 35], p: 3 },
    { nm: 'Pulso da Lanterna', alc: [1, 3], pow: 0.8, largo: true, tipo: 'luz', def: { k: 'anel' }, p: 2, rec: 2 },
    { nm: 'Digerir', alc: [1, 1], pow: 1.6, tipo: 'luz', def: { k: 'agarrao' }, prende: true, st: ['fraco', 2, 100], p: 2, rec: 3 }],
  almirante8: [
    { nm: 'Sabre de Bordo', alc: [1, 1], pow: 1.05, largo: true, def: { k: 'anel' }, p: 3 },
    { nm: 'Âncora', alc: [2, 4], reta: true, pow: 1.0, def: { k: 'desvio' }, st: ['enraizado', 1, 80], p: 2, rec: 2 },
    { nm: 'Rosa dos Ventos', pag: 'Sal + Céu', alc: [1, 5], pow: 1.15, largo: true, tipo: 'vento', def: { k: 'anel' }, prep: true, stPrep: ['lento', 1], p: 2, rec: 3 },
    { nm: 'Abandonar o Navio!', alc: [1, 2], pow: 1.9, def: { k: 'anel' }, prep: true, p: 1, rec: 4 }],
  dobrador8: [
    { nm: 'Dobrar a Distância', alc: [1, 5], pow: 0.9, tipo: 'vao', def: { k: 'desvio' }, puxa: true, p: 3 },
    { nm: 'Página Dobrada', alc: [1, 3], pow: 1.0, largo: true, tipo: 'vao', def: { k: 'anel' }, p: 2, rec: 1 },
    { nm: 'O Espaço Entre', pag: 'Vão + Vão', alc: [1, 6], pow: 1.3, largo: true, tipo: 'vao', def: { k: 'anel' }, prep: true, stPrep: ['tonto', 1], p: 2, rec: 3 }],
  eco8: [
    { nm: 'Dobrar a Distância', alc: [1, 5], pow: 0.5, tipo: 'vao', def: { k: 'desvio' }, p: 3 }]
});
Object.assign(PAPEL_CRIA3, { caranguejo8: 'Tanque de âmbar: segura a linha e quebra escudo', gaivota8: 'Voa rápido; ilumina (azar) e revela' });
Object.assign(TEC3, {
  c_pinca8: { quem: 'caranguejo8', cria: true, nm: 'Pinça de Âmbar', ac: 3, pm: 0, rec: 0, alc: [1, 1], alvo: 'ini', d: 'x1,1 e QUEBRADO (50%).', run: async (u, o) => { await golpe(u, o, 1.1); if (o.hp > 0) aplicarEst3(o, 'quebrado', 1, 50); } },
  c_casco8: { quem: 'caranguejo8', cria: true, nm: 'Casco na Frente', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'Fecha o casco: VELA e GUARDA nele, e os aliados colados ganham VELA.', run: async (u) => { u.st.guarda = 1; aplicarEst3(u, 'vela', 2, 100, true); for (const q of AR.u) if (q.lado === u.lado && q !== u && q.hp > 0 && ad(q, u) <= 1) aplicarEst3(q, 'vela', 1, 100, true); falaArena('O caranguejo fecha o casco.'); sfx('guard'); } },
  c_mare8: { quem: 'caranguejo8', cria: true, batiz: true, nm: 'Maré Âmbar', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: o âmbar do casco vira onda: inimigos a até 2 levam x0,8 e ficam ENRAIZADOS (60%).', run: async (u) => { for (const q of AR.u.slice()) if (q.lado !== u.lado && q.hp > 0 && ad(q, u) <= 2) { await golpe(u, q, 0.8, false, true); if (q.hp > 0) aplicarEst3(q, 'enraizado', 1, 60); } } },
  c_bicada8: { quem: 'gaivota8', cria: true, nm: 'Bicada Acesa', ac: 2, pm: 0, rec: 0, alc: [1, 3], alvo: 'ini', d: 'Mergulha: x0,85 e LIDO.', run: async (u, o) => { await golpe(u, o, 0.85); if (o.hp > 0) aplicarEst3(o, 'revelado', 9, 100, true); } },
  c_farol8: { quem: 'gaivota8', cria: true, nm: 'Grito de Farol', ac: 3, pm: 0, rec: 2, alvo: 'si', d: 'O peito acende: inimigos a até 3 ficam com AZAR (60%).', run: async (u) => { for (const q of AR.u) if (q.lado !== u.lado && q.hp > 0 && ad(q, u) <= 3) aplicarEst3(q, 'azar', 1, 60); falaArena('A gaivota acende o peito.'); sfx('rune'); } },
  c_bando8: { quem: 'gaivota8', cria: true, batiz: true, nm: 'Bando do Porto', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADA: chama o bando: 4 bicadas x0,5 em inimigos aleatórios a até 4, cada uma com AZAR.', run: async (u) => { for (let i = 0; i < 4; i++) { const L = AR.u.filter(q => q.lado !== u.lado && q.hp > 0 && ad(q, u) <= 4); if (!L.length) break; const o = L[Math.floor(Math.random() * L.length)]; await golpe(u, o, 0.5, false, true); if (o.hp > 0) aplicarEst3(o, 'azar', 1, 100, true); } } }
});
EQ3.sextante8 = { nm: 'O Sextante do Almirante', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mag: 14, mdef: 10, spd: 1 }, fx: [], d: 'O último instrumento do Almirante. Mede o ângulo das estrelas e, dizem, o da mentira. +14 MAG, +10 RESIST, +1 VEL.' };
EQ3.anzolImediato8 = { nm: 'O Anzol do Imediato', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { atk: 14, def: 8 }, fx: [], d: 'Ele pescava sentado na cadeira do capitão quando o capitão não via. +14 ATQ, +8 DEF.' };

// ---------- A MARÉ ----------
{ const _a3M8 = arena3; arena3 = function (cfg) { const p = _a3M8.apply(this, arguments);
  if (AR) { AR.pele8 = cfg.navio8 ? 'navio' : cfg.salao8 ? 'salao' : null; if (cfg.mare8) AR.mare8 = { a: 0 }; if (cfg.dobra8) AR.dobra8 = { eco: 0 };
    if (AR.pele8) { AR.pele7 = null; for (const L of AR.m) for (const c of L) if (c.t === 'grama' || c.t === 'agua') { c.t = 'terra'; c.flor = false; } }
    if (AR.pele8 === 'salao') {   // o Salão é plano: mármore, e as oito cadeiras em fila no fundo
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const c = AR.m[y][x]; if (unidadeEm(x, y)) { c.t = 'terra'; c.h = 0; continue; } c.t = 'terra'; c.h = 0; c.flor = false; }
      const n = 8, x0 = Math.max(1, Math.floor(COLS / 2) - 7); for (let i = 0; i < n; i++) { const x = x0 + i * 2; if (x < COLS && !unidadeEm(x, 0)) AR.m[0][x].t = 'arvore'; } } }
  return p; }; }
function mareSobe8() { if (!AR || !AR.mare8) return; AR.mare8.a = 40; const ys = [0, ROWS - 1]; let n = 0;
  for (const u of AR.u) if (u.hp > 0 && ys.includes(u.y)) {
    if (u.id === 'bau') { aplicarEst3(u, 'vela', 1, 100, true); num(u, 'BOIA', '#a8e0ff'); continue; }
    if (u.lado === 'e' && u.chefe) continue;
    const d = Math.round(u.mhp * 0.08); dano(u, d, '#7ac8ff', { tag: 'MARÉ' }); if (u.hp > 0) aplicarEst3(u, 'lento', 1, 100, true); n++; }
  falaArena('A MARÉ SOBE: as beiradas do convés vão para baixo da água.' + (n ? '' : ' Ninguém estava lá.')); sfx('cancel'); shake(5);
  if (!G.flags.tutMare8) { G.flags.tutMare8 = true; falaMoca6('A MARÉ: a cada 3 rodadas a água lava a primeira e a última fileira: 8% e LENTO. O baú BOIA: lá ele não sofre nada e ainda ganha VELA.', 'mare8', 9999); } }
{ const _nr8 = novaRodada; novaRodada = function () {
  if (AR && AR.mare8 && AR.rodada >= 1 && !AR.fimFeito) { const almi = AR.u.find(u => u.id === 'almirante8' && u.hp > 0), cada = almi && almi.hp < almi.mhp * 0.6 ? 2 : 3; if ((AR.rodada + 1) % cada === 0) mareSobe8(); }
  if (AR && AR.dobra8 && AR.rodada >= 1 && !AR.fimFeito) { const real = AR.u.find(u => u.id === 'dobrador8' && u.hp > 0), eco = AR.u.find(u => u.id === 'eco8');
    if (real && (!eco || eco.hp <= 0)) { const alvo = AR.u.find(u => u.id === 'bau' && u.hp > 0) || real; const [x, y] = livrePerto3(alvo.x + 2, alvo.y); if (eco) { eco.hp = eco.mhp; eco.x = x; eco.y = y; eco.st = {}; } else { const e = novaUnidade(Object.assign({ id: 'eco8' }, INIM3.eco8), 'e', x, y); AR.u.push(e); } if (typeof vaoFx3 === 'function') vaoFx3(x, y); falaArena('O Dobrador está em DOIS lugares de novo.'); } }
  return _nr8.apply(this, arguments);
}; }
{ const _dr8 = drawArena3; drawArena3 = function () { const r = _dr8.apply(this, arguments); if (!AR) return r;
  if (AR.mare8) { if (AR.mare8.a > 0) AR.mare8.a--; const al = AR.mare8.a > 0 ? 0.35 * (AR.mare8.a / 40) + 0.12 : 0.1; for (const y of [0, ROWS - 1]) { const p = GY + y * CEL; bx.fillStyle = `rgba(80,160,220,${al})`; bx.fillRect(GX, p, COLS * CEL, CEL); for (let x = 0; x < COLS * CEL; x += 6) { bx.fillStyle = `rgba(220,240,255,${al + 0.1})`; bx.fillRect(GX + x + (Math.floor(FRAME / 6) % 6), p + 2 + Math.round(Math.sin((x + FRAME) / 9) * 1.5), 3, 1); } } }
  return r; }; }
// o Eco sem sombra: o dano nele some, e ele some com o primeiro golpe
{ const _dn8 = dano; dano = function (u, v, cor, o = {}) { if (u && u.id === 'eco8' && v > 0) { u.hp = 0; num(u, 'SEM SOMBRA', '#c8b8ff'); if (typeof vaoFx3 === 'function') vaoFx3(u.x, u.y); if (!G.flags.tutEco8) { G.flags.tutEco8 = true; falaMoca6('UM DELES NÃO TEM SOMBRA. O eco some com qualquer golpe, mas o golpe é perdido. Olhe o chão antes de bater.', 'eco8', 9999); } return; } return _dn8.apply(this, arguments); }; }
// o de verdade troca de lugar (dobra) depois de agir; a Água-Viva DIGERE (cura) depois de agir
{ const _ia8 = iaTurno; iaTurno = async function (e) { const r = await _ia8.apply(this, arguments);
  if (e && e.hp > 0 && AR && !AR.fimFeito) {
    if (e.id === 'dobrador8' && Math.random() < 0.6) { const L = []; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (andavel(x, y) && !unidadeEm(x, y)) L.push([x, y]); const alvo = AR.u.find(u => u.lado === 'p' && u.hp > 0); if (alvo && L.length) { L.sort((a, b) => Math.abs(ad({ x: a[0], y: a[1] }, alvo) - 2) - Math.abs(ad({ x: b[0], y: b[1] }, alvo) - 2)); const [x, y] = L[Math.floor(Math.random() * Math.min(4, L.length))]; if (typeof vaoFx3 === 'function') vaoFx3(e.x, e.y); e.x = x; e.y = y; if (typeof vaoFx3 === 'function') vaoFx3(x, y); } }
    if (e.id === 'medusa8') { const c = Math.round(e.mhp * 0.035); e.hp = Math.min(e.mhp, e.hp + c); num(e, '+' + c, '#f4f8ff'); if (!G.flags.tutDig8) { G.flags.tutDig8 = true; falaMoca6('Ela DIGERE: cura um pouco a cada vez. E o DIGERIR dela prende. Luz faz cócegas nela; SOMBRA, VÃO e FAÍSCA doem.', 'dig8', 9999); } }
  }
  return r; }; }
// sombra: só o de verdade tem
{ const _du8 = desenhaUnidade3; desenhaUnidade3 = function (u) { if (u && u.id === 'dobrador8' && u.hp > 0) { const X = cxu(u), Y = cyu(u); bx.fillStyle = 'rgba(10,6,24,0.55)'; bx.beginPath(); bx.ellipse(X, Y + 2, 12, 4, 0, 0, 7); bx.fill(); } return _du8.apply(this, arguments); }; }

// ---------- as peles: o NAVIO e o SALÃO ----------
{ const _tt8 = tileTopo; tileTopo = function (t, v, f) { const P8 = AR && AR.pele8; if (!P8 || !['grama', 'terra'].includes(t)) return _tt8.apply(this, arguments);
  const k = 'tt8' + P8 + t + v; if (T3C[k]) return T3C[k]; const P = new Pix(CEL, CEL);
  if (P8 === 'navio') { const R = ramp('#7a5434'); for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) { const tab = y % 6 === 0, prego = (x === 2 || x === CEL - 3) && y % 6 === 3; P.p(x, y, tab ? R[1] : prego ? '#3a3a40' : P.tone(R, 0.46 + ((hash(Math.floor(x / 8) + v, Math.floor(y / 6), 90) % 5) - 2) * 0.04, x, y)); } }
  else { const R = ramp('#3a3448'); for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) { const veio = (x * 3 + y * 5 + v * 7) % 23 === 0; P.p(x, y, veio ? '#8a7ac8' : P.tone(R, 0.45 + (((x + y) % 2) ? 0.02 : -0.02), x, y)); } }
  return T3C[k] = P.canvas(); }; }
{ const _pa8 = pedraArt; pedraArt = function (v) { const P8 = AR && AR.pele8; if (!P8) return _pa8.apply(this, arguments);
  return memo3('pd8' + P8 + v, () => { if (P8 === 'navio') { const P = new Pix(16, 18); P.ball(8, 10, 7, 8, ramp('#8a5a32'), { amb: 0.35 }); P.rect(1, 6, 14, 1, '#3a3a40'); P.rect(1, 14, 14, 1, '#3a3a40'); P.rect(6, 2, 4, 2, '#5a3a1a'); return P.outline().canvas(); }
    const P = new Pix(16, 22); P.rect(3, 2, 10, 18, '#4a3a5a'); P.rect(2, 12, 12, 8, '#3a2c48'); P.rect(3, 2, 10, 2, '#6a5480'); return P.outline().canvas(); }); }; }
{ const _ar8 = arvoreArena3; arvoreArena3 = function (x, y, t, i, q) { const P8 = AR && AR.pele8; if (!P8) return _ar8.apply(this, arguments); const X = Math.round(x), Y = Math.round(y);
  if (P8 === 'navio') { bx.fillStyle = '#5a3a1a'; bx.fillRect(X - 2, Y - 46, 5, 46); bx.fillStyle = '#7a5a3a'; bx.fillRect(X - 12, Y - 38, 25, 2); const vela = Math.sin(t / 30 + i) * 2; bx.fillStyle = 'rgba(232,224,200,0.85)'; bx.fillRect(X - 11, Y - 36, 23, 18 + vela); bx.fillStyle = 'rgba(180,170,150,0.5)'; bx.fillRect(X - 11, Y - 22 + vela, 23, 2); bx.strokeStyle = 'rgba(60,40,20,0.7)'; bx.beginPath(); bx.moveTo(X, Y - 46); bx.lineTo(X - 14, Y - 2); bx.moveTo(X, Y - 46); bx.lineTo(X + 14, Y - 2); bx.stroke(); return; }
  bx.fillStyle = '#2a2236'; bx.fillRect(X - 7, Y - 40, 14, 40); bx.fillStyle = '#3a2c48'; bx.fillRect(X - 9, Y - 12, 18, 12); const SIMB = ['#ffd070', '#7a8498', '#f0f0ff', '#a8e0c8', '#c8783a', '#c8c8d0', '#9a6aff', '#5a8aa8']; bx.fillStyle = SIMB[i % 8]; bx.globalAlpha = 0.8; bx.fillRect(X - 4, Y - 36, 8, 10); bx.globalAlpha = 1; }; }
{ const _fa8 = fundoArena3; fundoArena3 = function (t) { const P8 = AR && AR.pele8; if (!P8) return _fa8.apply(this, arguments);
  if (P8 === 'salao') { bgSalao3(t); bx.fillStyle = 'rgba(60,40,120,0.25)'; bx.fillRect(0, 0, W, H); return; }
  const g = bx.createLinearGradient(0, 0, 0, GY + 20); g.addColorStop(0, '#101828'); g.addColorStop(1, '#3a4a5a'); bx.fillStyle = g; bx.fillRect(0, 0, W, GY + 20);
  bx.fillStyle = 'rgba(232,176,72,0.12)'; for (let i = 0; i < 5; i++) bx.fillRect(0, 20 + i * 14 + Math.sin(t / 40 + i) * 3, W, 6);   // a névoa de âmbar
  bx.fillStyle = '#f4ecd0'; bx.beginPath(); bx.arc(W * 0.8, 24, 9, 0, 7); bx.fill();
  for (let x = 0; x < W; x += 4) { bx.fillStyle = '#2a4a5a'; bx.fillRect(x, GY + 6 + Math.round(Math.sin((x + t) / 14) * 2), 4, H); }
}; }

// ---------- A CIDADE: o bairro novo do outro lado do rio ----------
{ const _vx8 = vmExtraObjs; vmExtraObjs = function (obj, set, T) { _vx8.apply(this, arguments); if (!G.flags.cidade8) return;
  // v37: o BAIRRO NOVO mudou para o leste (x 57-72), depois da Rua do 31, com rua própria — nada mais se amontoa
  for (let x = 50; x <= 72; x++) set(x, 15, 'terra');
  for (let y = 4; y <= 25; y++) { set(64, y, 'terra'); set(65, y, 'terra'); }
  for (let y = 12; y <= 18; y++) for (let x = 58; x <= 71; x++) if (!(x >= 64 && x <= 65) && T[y] && T[y][x] === 'grama') set(x, y, 'praca');
  obj('escola8', 57, 4, 5, 3, { porta: [59, 7], nome: 'Escola da Neide' });
  obj('correio8', 68, 4, 3, 3, { porta: [69, 7], nome: 'Correio' });
  obj('feira8', 58, 10, 4, 2, { nome: 'Feira', v: 0 }); obj('feira8', 68, 10, 3, 2, { nome: 'Feira', v: 1 });
  obj('marco8', 70, 15, 1, 1, { nome: 'Pedra do Cerco' });
  obj('casaN8', 57, 20, 4, 3, { porta: [58, 23], nome: 'Casa nova', v: 0 }); obj('casaN8', 68, 20, 3, 3, { porta: [69, 23], nome: 'Casa nova', v: 1 });
  obj('lampiao', 62, 13, 1, 1, { nome: 'Lampião' }); obj('lampiao', 67, 17, 1, 1, { nome: 'Lampião' });
}; }
{ const _vaC8 = vmArt; vmArt = function (o, noite) {
  if (!['escola8', 'correio8', 'feira8', 'marco8', 'casaN8'].includes(o.k)) return _vaC8.apply(this, arguments);
  const k = 'vm8_' + o.k + (o.v || 0) + (noite ? 'n' : ''); if (A3[k]) return A3[k];
  const w = o.w * 16, hh = { escola8: 30, correio8: 26, feira8: 14, marco8: 10, casaN8: 24 }[o.k], h = o.h * 16 + hh, c = mk(w, h), x = c.getContext('2d');
  const jan = (jx, jy) => { x.fillStyle = '#2a1a10'; x.fillRect(jx - 1, jy - 1, 8, 8); x.fillStyle = noite ? '#ffd070' : '#8ab8d8'; x.fillRect(jx, jy, 6, 6); x.fillStyle = '#2a1a10'; x.fillRect(jx + 3, jy, 1, 6); x.fillRect(jx, jy + 3, 6, 1); };
  const pedra = (y0) => { x.fillStyle = '#a8a094'; x.fillRect(2, y0, w - 4, h - y0); for (let yy = y0; yy < h; yy += 6) for (let xx = 2 + ((yy - y0) / 6 % 2) * 6; xx < w - 2; xx += 12) { x.fillStyle = '#8a8276'; x.fillRect(xx, yy, 11, 1); x.fillRect(xx, yy, 1, 6); } };
  const tel = (cor, y1) => { x.fillStyle = cor; x.beginPath(); x.moveTo(-2, y1); x.lineTo(w / 2, 0); x.lineTo(w + 2, y1); x.fill(); x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(0, y1 - 2, w, 2); };
  const porta = (px) => { x.fillStyle = '#3a2210'; x.fillRect(px, h - 14, 10, 14); x.fillStyle = '#5a3a1a'; x.fillRect(px + 1, h - 13, 8, 13); };
  if (o.k === 'escola8') { pedra(22); tel('#3a5a8a', 26); jan(8, 32); jan(w - 16, 32); porta((o.porta[0] - o.x) * 16 + 3); x.fillStyle = '#c8a040'; x.fillRect(w / 2 - 3, 4, 6, 6); x.fillStyle = '#5a3a1a'; x.fillRect(w / 2 - 1, 10, 2, 6); x.fillStyle = '#e8e0c8'; x.fillRect(8, 24, w - 16, 5); x.fillStyle = '#3a2a1a'; for (let i = 0; i < 5; i++) x.fillRect(12 + i * 10, 26, 6, 1); }
  else if (o.k === 'correio8') { pedra(20); tel('#8a3a2a', 24); jan(6, 30); porta((o.porta[0] - o.x) * 16 + 3); x.fillStyle = '#c84a3a'; x.fillRect(w - 12, 30, 8, 12); x.fillStyle = '#2a1a10'; x.fillRect(w - 11, 33, 6, 1); x.fillStyle = '#f0e8d0'; x.fillRect(4, 22, 18, 6); x.fillStyle = '#c84a3a'; x.fillRect(6, 24, 4, 2); }
  else if (o.k === 'feira8') { const cores = [['#c84a3a', '#f0e8d0'], ['#3a7a4a', '#f0e8d0']][(o.v || 0) % 2]; for (let i = 0; i < w; i += 8) { x.fillStyle = cores[(i / 8) % 2]; x.fillRect(i, 2, 8, 8); } x.fillStyle = '#7a5a3a'; x.fillRect(2, 10, 2, h - 10); x.fillRect(w - 4, 10, 2, h - 10); x.fillStyle = '#8a6a4a'; x.fillRect(0, h - 14, w, 6);
    for (let i = 0; i < w / 8; i++) { x.fillStyle = ['#e8a040', '#c83a3a', '#8ac04a', '#e8d070'][i % 4]; x.beginPath(); x.arc(5 + i * 8, h - 15, 3, 0, 7); x.fill(); } }
  else if (o.k === 'marco8') { x.fillStyle = '#8a8a96'; x.fillRect(3, 6, 10, h - 6); x.fillStyle = '#6a6a76'; x.fillRect(3, 6, 10, 2); x.fillStyle = '#c8a060'; x.beginPath(); x.arc(8, 14, 5, 0, 7); x.fill(); x.fillStyle = '#8a5a2a'; x.fillRect(5, 12, 6, 4); x.fillStyle = '#3a2a1a'; x.fillRect(7, 11, 2, 1); }
  else { pedra(20); tel(['#5a6a3a', '#7a4a6a'][(o.v || 0) % 2], 24); jan(6, 30); if (w > 50) jan(w - 14, 30); porta((o.porta[0] - o.x) * 16 + 3); }
  return A3[k] = c; }; }
{ const _vl8 = vmLuzesExtra; vmLuzesExtra = function (furo) { _vl8.apply(this, arguments); if (!G.flags.cidade8 || !VMG.objs) return; for (const o of VMG.objs) if (o.k === 'escola8' || o.k === 'correio8' || o.k === 'casaN8') furo(o.x * 16 + o.w * 8, o.y * 16 + 20, 34, 0.7); }; }
const FALA8 = {
  escola8: ['* Na lousa, em letra redonda: "B de BAÚ. L de LUME. Q de QUIRINO (que conta mentira)." Doze crianças, duas cabras e o Tonico na primeira fila.', '* A Neide faz a chamada da escola. Todo mundo presente. Ela faz de novo, por garantia.'],
  correio8: ['* Um saco de cartas para o baú. Desenhos de crianças de Auren. Um pedido de casamento (para a Lume). Uma ameaça (para o Tiago, da Rita, por engano).', '* O carimbo novo do correio: um baú com dentinho. O Juvenal desenhou com a esquerda. Ficou torto. Ficou perfeito.'],
  feira8: ['* Pão de baú (com dentinho), pastel de vento, cocada da Dona Cotinha e espetinho de "rabo de dragão" que é de abóbora, ainda bem.', '* Um ferreiro de Auren vende "Lanças Iguais à da Rita". A Rita passa, olha, e não fala nada por um minuto inteiro.'],
  marco8: ['* A Pedra do Cerco. Nenhum nome de morto: ninguém morreu. Só uma frase, na letra torta do Juvenal: "ESTE VALE TEM DONO". E pendurado, o escudo de tampa de barril da Lurdinha.'],
  casaN8: ['* Gente nova. Uma família de Auren que veio depois do feito. Na porta, um baú pequeno de madeira, de enfeite, com dentinho pintado.', '* Um dos soldados que voltou de meia mora aqui. Agora ele conserta telhado. Ele diz que é a mesma coisa que guerra, só que no fim tem casa.']
};
{ const _vu8 = vmUsar; vmUsar = async function (o) { if (o && FALA8[o.k]) { const L = FALA8[o.k]; await say(L[(G.flags.f8i = ((G.flags.f8i || 0) + 1)) % L.length]); return; } return _vu8.apply(this, arguments); }; }
