// ================= CAPÍTULO 7 — O CERCO DO VALE (T3 v20) — MOTOR =================
// Pedido do usuário: "crie o próximo capítulo". Segue a bíblia (O ATAQUE AO VALE, "o Falmuth do baú") e as diretrizes
// (magos inimigos, 3+ momentos do casal, capítulo de 2h a 2h30, voz de sistema da moça nos momentos de sistema).
// Este arquivo tem a arte, os inimigos e as MECÂNICAS NOVAS; as cenas ficam em t3_cap7b.js.
// - AS HORAS (rota "O Atalho pelo Vão"): 72 horas até a terceira noite. Cada lugar custa horas; cair custa 6. O que sobrar
//   (G.flags.c7Folga) muda o tamanho do ataque que o vale aguenta sozinho.
// - TRÊS PELES DE ARENA: o VÃO por dentro (portas soltas no escuro, pilhas do que foi guardado), o VALE CERCADO (casas
//   acesas, lampiões do Osvaldo, barricadas de carroça) e o ACAMPAMENTO DAS LANTERNAS (tendas, postes de lanterna branca).
// - O CERCO (cfg.c7): ONDAS de inimigos; MORADORES na grade que agem sozinhos (o Zacarias segura, a Fia cura, a Lurdinha
//   bate, o Josué joga rede, o Osvaldo ilumina) e que é preciso proteger; o HORÁCIO luta como gente da casa; o SAEL (se
//   foi para o vale); e O 31: os faróis cegam no começo da luta e o baú pode mandar o ônibus AVANÇAR (1x por luta).
// - O CINZA: "eu não perco, eu ADIO". O dano nele vira DÍVIDA (ADIADO). A cada 3 rodadas o RELÓGIO DA PRAÇA bate e a conta
//   chega; o Horácio pode COBRAR A HORA quando quiser (com juros). Pela primeira vez, o Cinza perde.

// ---------- arte: os soldados da Coroa ----------
function lanceiroArt7(f, est) {   // LANCEIRO DA LANTERNA: elmo com uma lanterninha branca na crista, tabardo azul, escudo redondo, lança (olha para a esquerda)
  const k = 'lan7' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(30, 46), b = f % 2, C = ramp('#34508a'), M = ramp('#a8b0bc'), a = est === 'atk' ? -6 : 0;
  P.rect(11, 37, 3, 9, '#2a2a34'); P.rect(17, 37, 3, 9, '#2a2a34'); P.rect(10, 44, 5, 2, '#1a1a20'); P.rect(16, 44, 5, 2, '#1a1a20');
  P.poly([[8, 38], [10, 16 + b], [22, 16 + b], [24, 38]], C[2]); P.rect(15, 17 + b, 2, 20, '#e8e4d8'); P.rect(12, 22 + b, 8, 2, '#e8e4d8');   // tabardo com a lanterna branca
  P.rect(13, 24 + b, 6, 5, '#f8f4e8'); P.rect(14, 25 + b, 4, 3, '#fffef4');
  P.ball(16, 10 + b, 5, 5, ramp('#d8a880'), { amb: 0.3 }); P.p(14, 10 + b, '#1a1a20');
  P.poly([[10, 9 + b], [16, 2 + b], [22, 9 + b], [22, 11 + b], [10, 11 + b]], M[2]); P.rect(10, 10 + b, 12, 1, M[1]); P.rect(10, 11 + b, 2, 4, M[1]);   // elmo
  P.rect(15, -1 + b + 2, 3, 3, '#fffcf0'); P.p(16, 1 + b, '#ffffff');   // a lanterninha da crista
  P.line(27, 25 + b, 4 + a, 25 + b, '#8a6a3a'); P.line(27, 26 + b, 4 + a, 26 + b, '#6a4a2a'); P.poly([[4 + a, 23 + b], [-1 + a, 25 + b], [4 + a, 28 + b]], '#e8ecf4');   // a lança, na altura do peito
  P.ball(9, 31 + b, 6, 7, ramp('#34508a'), { amb: 0.2 }); P.ball(9, 31 + b, 4, 5, M, { amb: 0.2 }); P.rect(8, 29 + b, 3, 4, '#fffcf0');   // o escudo: borda azul, lanterna branca
  return A3[k] = P.outline().canvas();
}
function acendedorArt7(f, est) {   // ACENDEDOR DA COROA (mago): manto cinza-claro com barra laranja, capuz, cajado com gaiola de LANTERNA BRANCA
  const k = 'acd7' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(26, 46), b = f % 2, C = ramp('#c8c4cc'), a = est === 'atk' ? -3 : 0;
  P.poly([[6, 45], [9, 15 + b], [18, 15 + b], [21, 45]], C[2]); P.rect(6, 43, 16, 2, '#e07a30'); P.line(13, 16, 13, 43, '#e07a30');
  P.poly([[7, 14 + b], [13, 3 + b], [19, 14 + b], [18, 8 + b], [8, 8 + b]], C[3]); P.ball(13, 11 + b, 4, 4, ramp('#d0a080'), { amb: 0.4 });
  P.p(11, 11 + b, '#2a2a3a'); P.p(15, 11 + b, '#2a2a3a'); P.rect(9, 13 + b, 8, 1, C[1]);
  P.line(3, 4 + a, 3, 45, '#5a4a3a'); P.rect(0, a, 7, 8, '#3a3a44'); P.rect(1, 1 + a, 5, 6, '#fffcf0'); P.rect(2, 2 + a, 3, 4, '#ffffff');   // a gaiola: luz que não tremula
  if (est === 'atk') { P.p(0, -2 + a + 2, '#fff4c0'); P.p(6, -1 + a + 2, '#ffd890'); }
  return A3[k] = P.outline().canvas();
}
function brasArt7(f, est) {   // MESTRE-CAÇADOR BRÁS GARROTE: grandalhão, gola de pele, rede de dobra no ombro, gancho de ferro
  const k = 'bra7' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(36, 52), b = f % 2, C = ramp('#6a4a2a'), Pe = ramp('#8a7a6a'), a = est === 'atk' ? -7 : 0;
  P.rect(12, 42, 5, 10, '#3a2a1a'); P.rect(20, 42, 5, 10, '#3a2a1a'); P.rect(11, 50, 7, 2, '#1a1410'); P.rect(19, 50, 7, 2, '#1a1410');
  P.poly([[7, 44], [9, 18 + b], [28, 18 + b], [30, 44]], C[2]); P.rect(9, 32, 20, 3, '#3a2a1a'); P.rect(17, 32, 3, 3, '#c8a040');
  P.ball(18, 18 + b, 11, 4, Pe, { amb: 0.3 });   // gola de pele
  P.ball(18, 11 + b, 6, 6, ramp('#c89070'), { amb: 0.3 }); P.rect(12, 14 + b, 12, 4, '#5a3a22'); P.p(16, 10 + b, '#1a1410'); P.p(21, 10 + b, '#1a1410'); P.rect(15, 8 + b, 8, 1, '#3a2a1a');
  P.poly([[12, 7 + b], [18, 3 + b], [24, 7 + b], [24, 9 + b], [12, 9 + b]], '#4a3a2a');
  P.ball(30, 26 + b, 5, 9, ramp('#4a3a6a'), { amb: 0.3 });   // a rede de dobra enrolada no ombro (fios violeta que brilham)
  for (let i = 0; i < 4; i++) { P.line(26, 19 + i * 4 + b, 34, 21 + i * 4 + b, '#b890ff'); } for (let i = 0; i < 3; i++) P.line(27 + i * 3, 18 + b, 28 + i * 3, 34 + b, '#8a6aca'); P.p(31, 24 + b, '#f4ecff');
  P.line(8 + a, 28, 1 + a, 22, '#6a6a74'); P.line(1 + a, 22, 0 + a, 18, '#a8a8b4'); P.p(2 + a, 17, '#c8c8d4');   // o gancho
  return A3[k] = P.outline().canvas();
}
function marechalArt7(f, est) {   // MARECHAL AURÉLIO BRASÃO: armadura polida, capa branca, penacho, montante, lanterna branca no cinto
  const k = 'mar7' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(34, 56), b = f % 2, M = ramp('#b8c0cc'), Ca = ramp('#ecebe4'), a = est === 'atk' ? -8 : 0;
  P.poly([[6, 54], [9, 16 + b], [27, 16 + b], [30, 54]], Ca[2]); P.poly([[6, 54], [9, 16 + b], [12, 54]], Ca[1]);   // a capa branca
  P.rect(12, 44, 4, 10, M[1]); P.rect(19, 44, 4, 10, M[1]); P.rect(11, 52, 6, 2, '#2a2a34'); P.rect(18, 52, 6, 2, '#2a2a34');
  P.ball(17, 30 + b, 8, 13, M, { amb: 0.3 }); P.rect(10, 38 + b, 15, 2, '#c8a040'); P.rect(15, 22 + b, 5, 5, '#fffcf0'); P.rect(16, 23 + b, 3, 3, '#ffffff');   // peitoral com a lanterna
  P.ball(9, 21 + b, 4, 3, M); P.ball(25, 21 + b, 4, 3, M);
  P.ball(17, 11 + b, 6, 7, M, { amb: 0.25 }); P.rect(12, 10 + b, 10, 2, '#1a1a24'); P.p(14, 10 + b, '#ffd890'); P.p(19, 10 + b, '#ffd890');   // elmo fechado
  P.poly([[17, 4 + b], [24, -1 + b + 2], [30, 4 + b], [24, 3 + b]], '#e8e8f0'); P.poly([[17, 4 + b], [27, 0 + b + 3], [24, 6 + b]], '#c8c8d4');   // penacho
  P.rect(22, 40 + b, 3, 5, '#3a3a44'); P.rect(22, 41 + b, 3, 3, '#fff8e0');   // lanterna do cinto
  P.line(10 + a, 30, 0 + a, 6, '#d8dce8'); P.line(11 + a, 30, 1 + a, 6, '#a8b0c0'); P.rect(8 + a, 29, 6, 2, '#c8a040'); P.p(0 + a, 5, '#ffffff');   // o montante
  return A3[k] = P.outline().canvas();
}
const marechalBoss7 = (f, est) => esc6m(marechalArt7(f, est), 2);
function estandarteArt7(f) {   // O ESTANDARTE DA LANTERNA: mastro com a bandeira da Coroa e uma lanterna branca que NÃO tremula
  const k = 'est7' + (f % 4); if (A3[k]) return A3[k];
  const P = new Pix(30, 60), b = f % 4;
  P.rect(14, 8, 3, 52, '#6a5a3a'); P.rect(13, 56, 5, 4, '#3a2a1a');
  const ond = [0, 1, 2, 1][b]; P.poly([[17, 12], [29, 14 + ond], [29, 34 + ond], [17, 32]], '#2a3a7a'); P.rect(21, 19 + ond, 5, 8, '#e8e4d8'); P.rect(22, 20 + ond, 3, 5, '#fffef4');
  P.rect(10, 0, 11, 10, '#3a3a44'); P.rect(11, 1, 9, 8, '#fffcf0'); P.rect(13, 3, 5, 4, '#ffffff');
  for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283 + b * 0.3; P.p(Math.round(15 + Math.cos(an) * 9), Math.round(5 + Math.sin(an) * 7), '#fff4c0'); }
  return A3[k] = P.outline().canvas();
}
// ---------- arte: os bichos do Vão (olham para a DIREITA: dá para engolir) ----------
function mastimArt7(f, est) {   // MASTIM DE DOBRA: cão comprido cor de noite, olhos brancos, uma PORTA desenhada no flanco que brilha
  const k = 'mst7' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(40, 30), b = f % 2, C = ramp('#3a2a5a'), a = est === 'atk' ? 3 : 0;
  for (const [x, d] of [[9, b], [13, -b], [25, -b], [29, b]]) P.rect(x, 20, 3, 9 + d, C[1]);
  P.ball(20, 17, 12, 6, C, { amb: 0.35 }); P.poly([[29, 14], [35 + a, 9], [38 + a, 13], [34 + a, 19]], C[2]);
  P.ball(35 + a, 12, 4, 3, C); P.rect(37 + a, 13, 3, 2, C[1]); P.p(36 + a, 11, '#ffffff'); P.p(37 + a, 11, '#e8e0ff');
  P.poly([[31 + a, 8], [32 + a, 4], [34 + a, 8]], C[1]);
  P.rect(16, 13, 6, 8, '#1a1028'); P.rect(17, 14, 4, 7, est === 'hit' ? '#ffffff' : '#c890ff'); P.p(20, 17, '#ffe890');   // a porta no flanco
  for (let i = 0; i < 4; i++) P.p(4 - i + b, 13 + i, i % 2 ? '#6a5a9a' : '#9a8aca');   // rabo de fumaça
  const c = P.outline().canvas(); c._esq = false; return A3[k] = c;
}
function tracaArt7(f, est) {   // TRAÇA DO VÃO: mariposa de asas de PÁGINA (com letras), antenas de pena
  const k = 'trc7' + (f % 3) + est; if (A3[k]) return A3[k];
  const P = new Pix(28, 24), b = f % 3, ab = [0, 3, 1][b];
  P.poly([[13, 12], [3, 3 + ab], [1, 13], [11, 16]], '#ece4cc'); P.poly([[13, 12], [6, 21 - ab], [14, 19]], '#d8cfb4');
  for (let i = 0; i < 3; i++) P.line(4 + i * 2, 7 + i * 2 + ab, 9 + i, 8 + i * 2 + ab, '#5a5070');   // as letras
  P.ball(16, 13, 5, 3, ramp('#8a7a9a')); P.ball(21, 11, 3, 3, ramp('#9a8aaa')); P.p(23, 10, est === 'atk' ? '#ffffff' : '#ffd890');
  P.line(22, 8, 25, 2, '#c8b890'); P.line(23, 8, 27, 4, '#c8b890');
  const c = P.outline().canvas(); c._esq = false; return A3[k] = c;
}
WHO.bras7 = { name: () => 'Brás Garrote', portrait: () => retratoDe3('bra7', () => brasArt7(0, ''), 6, 2), voice: () => sfx('blipLow', 120), col: '#f0d8b8', edge: '#6a4a2a' };
WHO.marechal7 = { name: () => 'Marechal Brasão', portrait: () => retratoDe3('mar7', () => marechalArt7(0, ''), 1, 1), voice: () => sfx('blipLow', 160), col: '#e8ecf4', edge: '#4a5a7a' };
WHO.acendedor7 = { name: () => 'Acendedor da Coroa', portrait: () => retratoDe3('acd7', () => acendedorArt7(0, ''), 0, 2), voice: () => sfx('blip', 300), col: '#f4f0e8' };
WHO.horacio7 = { name: () => (G.flags.nomeAmp3 || 'Horácio'), portrait: () => (WHO.amp && WHO.amp.portrait ? WHO.amp.portrait() : retratoDe3('amp7', () => ampulhetaArt(0, ''), 0, 0)), voice: () => sfx('blipTri', 520), col: '#f8e8c8', edge: '#8a6a2a' };
// gente nova das cenas (pessoa5)
const ARAUTO7 = { k: 'arauto7', pele: '#e0b890', cab: '#3a2a1a', corte: 'curto', roupa: '#2a3a7a', roupa2: '#e8e4d8', colete: true, chapeu: 'boina', voz: 260 };
const RECRUTA7 = { k: 'recruta7', pele: '#c89070', cab: '#6a4a2a', corte: 'curto', roupa: '#34508a', roupa2: '#e8e4d8', voz: 560 };
WHO.arauto7 = { name: () => 'Arauto da Coroa', portrait: () => retrato5(ARAUTO7), voice: () => sfx('blip', 260), col: '#e8ecf4' };
WHO.recruta7 = { name: () => 'Recruta Elias', portrait: () => retrato5(RECRUTA7), voice: () => sfx('blip', 560), col: '#e8ecf4' };

// ---------- inimigos ----------
Object.assign(INIM3, {
  lanceiro7: { nome: 'Lanceiro da Lanterna', mhp: 1300, atkF: 180, atkM: 30, defF: 62, defM: 36, vel: 12, ten: 22, des: 10, ps: 3, ia: 'cao', spr: (t, s) => lanceiroArt7(Math.floor(t / 22), s), xp: 150 },
  besteiro7: { nome: 'Besteiro da Coroa', mhp: 840, atkF: 172, atkM: 20, defF: 34, defM: 30, vel: 13, ten: 10, des: 16, ps: 4, ia: 'longe', alcance: 6, spr: (t, s) => besteiroArt(Math.floor(t / 20), s), xp: 130 },
  acendedor7: { nome: 'Acendedor da Coroa', mhp: 920, atkF: 30, atkM: 200, defF: 28, defM: 64, vel: 12, ten: 10, des: 10, ps: 3, ia: 'longe', alcance: 5, mago: { cor: '#fff0c8', sig: 'Brasa', sin: 'Luz' }, spr: (t, s) => acendedorArt7(Math.floor(t / 20), s), xp: 150 },
  cacador7: { nome: 'Caçador Veterano', mhp: 1060, atkF: 166, atkM: 30, defF: 46, defM: 34, vel: 13, ten: 16, des: 14, ps: 4, ia: 'cacador', alcance: 4, efeito: ['quebrado', 2, 40], spr: (t, s) => cacadorArt(Math.floor(t / 20), s), xp: 140 },
  vigia7: { nome: 'Vigia de Capa Cinza', mhp: 1220, atkF: 176, atkM: 60, defF: 52, defM: 52, vel: 13, ten: 22, des: 14, ps: 4, ia: 'cacador', alcance: 3, efeito: ['selado', 1, 45], spr: (t, s) => vigiaArt(Math.floor(t / 24), s), xp: 150 },
  mastim7: { nome: 'Mastim de Dobra', mhp: 1000, atkF: 158, atkM: 40, defF: 44, defM: 40, vel: 17, ten: 14, des: 16, ps: 5, ia: 'cao', cap: true, spr: (t, s) => mastimArt7(Math.floor(t / 12), s), manso: f => mastimArt7(f, ''), xp: 120 },
  traca7: { nome: 'Traça do Vão', mhp: 580, atkF: 60, atkM: 150, defF: 26, defM: 44, vel: 20, ten: 8, des: 20, ps: 5, ia: 'cao', cap: true, spr: (t, s) => tracaArt7(Math.floor(t / 6), s), manso: f => tracaArt7(f, ''), xp: 80 },
  bras7: { nome: 'Brás Garrote', chefe: true, mhp: 13500, atkF: 205, atkM: 60, defF: 62, defM: 46, vel: 14, ten: 40, des: 14, ps: 4, ia: 'cacador', alcance: 4, spr: (t, s) => brasArt7(Math.floor(t / 22), s), xp: 700 },
  cinza7: { nome: 'O Cinza', chefe: true, mhp: 10400, atkF: 205, atkM: 205, defF: 70, defM: 70, vel: 14, ten: 99, des: 20, ps: 4, ia: 'cacador', alcance: 2, spr: (t, s) => cinzaArt(0, s), xp: 900 },
  marechal7: { nome: 'Marechal Brasão', chefe: true, mhp: 19500, atkF: 220, atkM: 150, defF: 70, defM: 58, vel: 14, ten: 45, des: 12, ps: 3, ia: 'cao', mago: { cor: '#f4f0e0', sig: 'Sal', sin: 'Luz' }, spr: (t, s) => marechalBoss7(Math.floor(t / 26), s), xp: 1400 },
  estandarte7: { nome: 'O Estandarte da Lanterna', chefe: true, mhp: 3800, atkF: 10, atkM: 140, defF: 80, defM: 30, vel: 9, ten: 99, des: 4, ps: 0, ia: 'longe', alcance: 9, spr: (t) => estandarteArt7(Math.floor(t / 10)), xp: 300 }
});
Object.assign(RES3, { lanceiro7: { fisico: 20, faisca: -30 }, besteiro7: { brasa: -20 }, acendedor7: { brasa: 40, luz: 30, geada: -30, sombra: -20 }, cacador7: { vao: 30, luz: -20 }, vigia7: { fisico: 20, vao: 50, luz: -20 },
  mastim7: { vao: 60, luz: -40 }, traca7: { vao: 40, brasa: -40, luz: -20 }, bras7: { vao: 40, fisico: 10, brasa: -20 }, cinza7: { vao: 50 }, marechal7: { fisico: 20, luz: 30, sombra: -20, vao: -20 }, estandarte7: { luz: 80, sombra: -50, vao: -40, mordida: -30 } });
Object.assign(ESC3, { lanceiro7: 5, besteiro7: 2, acendedor7: 2, cacador7: 3, vigia7: 4, mastim7: 3, traca7: 1, bras7: 8, cinza7: 10, marechal7: 11, estandarte7: 6 });
Object.assign(FRAQ_FIS3, { lanceiro7: ['perfura'], besteiro7: ['corte'], acendedor7: ['perfura', 'corte'], cacador7: ['corte'], vigia7: ['mordida'], mastim7: ['corte'], traca7: ['corte'], bras7: ['perfura'], cinza7: ['mordida'], marechal7: ['perfura'], estandarte7: ['mordida'] });
Object.assign(XP3, { lanceiro7: 150, besteiro7: 130, acendedor7: 150, cacador7: 140, vigia7: 150, mastim7: 120, traca7: 80, bras7: 700, cinza7: 900, marechal7: 1400, estandarte7: 300 });
Object.assign(COBRE3, { lanceiro7: 18, besteiro7: 14, acendedor7: 16, cacador7: 20, vigia7: 0, mastim7: 4, traca7: 3, bras7: 240, cinza7: 0, marechal7: 400, estandarte7: 0 });
Object.assign(DROP3, { lanceiro7: [['frasco', 0.12]], acendedor7: [['tinta', 0.3]], cacador7: [['frasco', 0.15]], bras7: [['frasco', 2], ['pluma', 1]], marechal7: [['frasco', 2], ['tinta', 2]] });
Object.assign(ARMA3, { mastim7: { nm: 'Mordida de Dobra', min: 1, max: 1, forma: 'unico', pow: 1.0 }, traca7: { nm: 'Asa de Página', min: 1, max: 2, forma: 'unico', pow: 0.8, mag: true } });
Object.assign(MOVES3, {
  lanceiro7: [
    { nm: 'Estocada', alc: [1, 2], reta: true, pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Avanço de Lança', alc: [2, 3], reta: true, pow: 0.9, def: { k: 'desvio' }, salta: true, st: ['caido', 1, 45], p: 2, rec: 2 },
    { nm: 'Parede de Escudos', alc: [1, 1], pow: 0.6, largo: true, def: { k: 'anel' }, st: ['fraco', 1, 40], p: 1, rec: 3 }],
  besteiro7: [
    { nm: 'Virote', alc: [2, 6], visao: true, pow: 0.95, def: { k: 'desvio' }, p: 3 },
    { nm: 'Virote Incendiário', alc: [2, 6], visao: true, pow: 0.75, def: { k: 'desvio' }, st: ['queimando', 2, 55], acende: true, p: 2, rec: 2 },
    { nm: 'Saraivada', alc: [2, 6], pow: 1.1, largo: true, def: { k: 'desvio' }, prep: true, p: 1, rec: 3 }],
  acendedor7: [
    { nm: 'Fagulha Branca', alc: [1, 5], pow: 0.65, tipo: 'luz', def: { k: 'desvio' }, st: ['azar', 1, 40], p: 3 },
    { nm: 'Lanterna Branca', pag: 'Brasa + Luz', alc: [2, 5], pow: 1.05, largo: true, tipo: 'brasa', def: { k: 'anel' }, prep: true, stPrep: ['queimando', 2], fogo7: true, p: 2, rec: 3 }],
  cacador7: [
    { nm: 'Facão', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, largo: true, p: 3 },
    { nm: 'Gancho de Corrente', alc: [2, 4], reta: true, pow: 0.75, def: { k: 'desvio' }, puxa: true, st: ['caido', 1, 50], p: 2, rec: 2 },
    { nm: 'Rede de Dobra', alc: [2, 3], pow: 0.35, def: { k: 'agarrao' }, st: ['selado', 1, 100], prende: true, p: 1, rec: 3, quer: 'bau' }],
  vigia7: [
    { nm: 'Toque Cinza', alc: [1, 2], pow: 0.95, def: { k: 'anel' }, p: 3 },
    { nm: 'Silêncio', alc: [1, 3], pow: 0.45, def: { k: 'desvio' }, st: ['selado', 1, 60], p: 2, rec: 2 }],
  mastim7: [
    { nm: 'Mordida de Dobra', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Salto Pela Porta', alc: [2, 4], pow: 0.85, def: { k: 'desvio' }, salta: true, st: ['marcado', 2, 50], p: 2, rec: 2 }],
  traca7: [
    { nm: 'Comer Página', alc: [1, 2], pow: 0.7, tipo: 'vao', def: { k: 'desvio' }, st: ['selado', 1, 35], p: 3 },
    { nm: 'Pó de Índice', alc: [1, 2], pow: 0.5, largo: true, tipo: 'vao', def: { k: 'desvio' }, st: ['tonto', 1, 35], p: 2, rec: 2 }],
  bras7: [
    { nm: 'Gancho de Mestre', alc: [2, 4], reta: true, pow: 0.9, def: { k: 'desvio' }, puxa: true, st: ['caido', 1, 60], p: 3 },
    { nm: 'Arpão Duplo', alc: [1, 2], pow: 0.55, hits: 2, def: { k: 'seq', n: 4 }, st: ['quebrado', 2, 50], p: 2, rec: 1 },
    { nm: 'A Rede Grande', alc: [1, 4], pow: 0.9, largo: true, tipo: 'vao', def: { k: 'anel' }, prep: true, stPrep: ['enraizado', 1], p: 2, rec: 3 },
    { nm: 'Cartaz de Recompensa', alc: [1, 1], pow: 1.7, def: { k: 'anel' }, prep: true, p: 1, rec: 4 }],
  cinza7: [
    { nm: 'Toque Cinza', alc: [1, 2], pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Silêncio', alc: [1, 3], pow: 0.5, def: { k: 'agarrao' }, st: ['selado', 1, 100], prende: true, p: 2, rec: 2, quer: 'bau' },
    { nm: 'O Que Não Perde', alc: [1, 3], pow: 1.6, largo: true, def: { k: 'anel' }, prep: true, p: 2, rec: 3 }],
  marechal7: [
    { nm: 'Corte de Comando', alc: [1, 1], pow: 1.05, largo: true, def: { k: 'anel' }, p: 3 },
    { nm: 'Avanço da Lanterna', alc: [2, 3], reta: true, pow: 1.0, salta: true, def: { k: 'desvio' }, st: ['caido', 1, 55], p: 2, rec: 2 },
    { nm: 'Decreto de Sal', pag: 'Sal + Luz', alc: [1, 5], pow: 1.2, largo: true, tipo: 'luz', def: { k: 'anel' }, prep: true, stPrep: ['fraco', 2], p: 2, rec: 3 },
    { nm: 'Pela Lanterna!', alc: [1, 2], pow: 1.9, def: { k: 'anel' }, prep: true, p: 1, rec: 4 }],
  estandarte7: [
    { nm: 'Clarão Que Não Tremula', alc: [1, 9], pow: 0.35, largo: true, tipo: 'luz', def: { k: 'desvio' }, st: ['azar', 1, 60], p: 3, rec: 1 }]
});
// os dois bichos novos que cabem no baú (total 23)
Object.assign(PAPEL_CRIA3, { mastim7: 'Pula por portas; marca e persegue', traca7: 'Rápida; come páginas (sela) e tonteia' });
Object.assign(TEC3, {
  c_salto7: { quem: 'mastim7', cria: true, nm: 'Salto Pela Porta', ac: 3, pm: 0, rec: 1, alc: [1, 4], alvo: 'ini', d: 'Some numa porta e sai do lado do alvo: x0,95 e MARCADO (60%).', run: async (u, o) => { const viz = vizinhos(o.x, o.y).find(([a, b]) => andavel(a, b) && !unidadeEm(a, b)); if (viz) { if (typeof vaoFx3 === 'function') vaoFx3(u.x, u.y); u.x = viz[0]; u.y = viz[1]; if (typeof vaoFx3 === 'function') vaoFx3(u.x, u.y); } await golpe(u, o, 0.95); if (o.hp > 0) aplicarEst3(o, 'marcado', 2, 60); } },
  c_farejar7: { quem: 'mastim7', cria: true, nm: 'Farejar o Vão', ac: 2, pm: 0, rec: 3, alvo: 'si', d: 'Fareja todo mundo: inimigos a até 4 ficam LIDOS e os aliados do lado ganham GRITO.', run: async (u) => { for (const q of AR.u) if (q.hp > 0 && ad(q, u) <= 4) { if (q.lado !== u.lado) aplicarEst3(q, 'revelado', 9, 100, true); else if (ad(q, u) <= 1) aplicarEst3(q, 'grito', 1, 100, true); } falaArena('O mastim fareja: inimigos LIDOS.'); sfx('rune'); } },
  c_matilha7: { quem: 'mastim7', cria: true, batiz: true, nm: 'Matilha de Portas', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: abre três portas; cada inimigo a até 3 leva x0,6 e fica LENTO (50%).', run: async (u) => { for (const q of AR.u.slice()) if (q.lado !== u.lado && q.hp > 0 && ad(q, u) <= 3) { if (typeof vaoFx3 === 'function') vaoFx3(q.x, q.y); await golpe(u, q, 0.6, false, true); if (q.hp > 0) aplicarEst3(q, 'lento', 1, 50); } } },
  c_comePag7: { quem: 'traca7', cria: true, nm: 'Comer Página', ac: 2, pm: 0, rec: 0, alc: [1, 2], alvo: 'ini', d: 'Come um pedaço do feitiço: x0,7 (mágico) e SELADO (40%).', run: async (u, o) => { const t0 = TIPO3; TIPO3 = 'vao'; try { await golpe(u, o, 0.7, true); } finally { TIPO3 = t0; } if (o.hp > 0) aplicarEst3(o, 'selado', 1, 40); } },
  c_po7: { quem: 'traca7', cria: true, nm: 'Pó de Índice', ac: 3, pm: 0, rec: 2, alc: [1, 2], alvo: 'ini', d: 'Sacode as asas: x0,5 no alvo e em quem está do lado, TONTO (40%).', run: async (u, o) => { for (const q of AR.u.slice()) if (q.lado !== u.lado && q.hp > 0 && ad(q, o) <= 1) { await golpe(u, q, 0.5, true, true); if (q.hp > 0) aplicarEst3(q, 'tonto', 1, 40); } } },
  c_nuvem7: { quem: 'traca7', cria: true, batiz: true, nm: 'Nuvem de Traças', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADA: o golpe preparado de cada inimigo a até 3 é COMIDO (cancela) e eles ficam com AZAR.', run: async (u) => { let n = 0; for (const q of AR.u) if (q.lado !== u.lado && q.hp > 0 && ad(q, u) <= 3) { if (q.prep) { q.prep = null; AR.avisos = (AR.avisos || []).filter(a => a.e !== q); n++; num(q, 'COMIDO', '#ece4cc'); } aplicarEst3(q, 'azar', 1, 70); } falaArena(n ? 'As traças comeram ' + n + ' golpe(s) preparado(s)!' : 'Uma nuvem de páginas.'); } }
});
// a "Lanterna Branca" do Acendedor deixa a área pegando fogo; o Avanço da Lanterna do Marechal também incendeia
{ const _iaF7 = iaTurno; iaTurno = async function (e) {
  const P = e && e.prep, fogo = P && P.M && P.M.fogo7 ? P.casas.slice() : null;
  const r = await _iaF7.apply(this, arguments);
  if (fogo && AR) for (const [a, b] of fogo) { const t = terreno(a, b); if (t === 'grama' || t === 'arvore' || t === 'terra') acender3(a, b); }
  return r;
}; }
// os novos bichos também aparecem nas expedições depois do capítulo
if (typeof POOL_EXP7 !== 'undefined') { if (POOL_EXP7.estrada) POOL_EXP7.estrada.push([1, 'mastim7']); if (POOL_EXP7.pedreira) POOL_EXP7.pedreira.push([1, 'traca7']); }
EQ3.redeDobra7 = { nm: 'Rede de Dobra', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { spd: 1, def: 8, mdef: 8 }, fx: [], d: 'A rede do Brás Garrote, dobrada até caber num bolso. Prende o que tenta fugir pelo Vão. +1 VEL, +8 DEF, +8 RESIST.' };
EQ3.mascaraCinza7 = { nm: 'Máscara Rachada', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mhp: 90, def: 6, mdef: 12 }, fx: [], d: 'A máscara do Cinza, partida ao meio. Por dentro não tem nada escrito. +90 PV, +6 DEF, +12 RESIST.' };
EQ3.lanternaApagada7 = { nm: 'A Lanterna do Estandarte', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { atk: 12, mag: 12, spd: 1 }, fx: [], d: 'A lanterna que "nunca apaga". O baú engoliu e ela apagou. Por dentro, gravada, uma lanterna menor. +12 ATQ, +12 MAG, +1 VEL.' };

// ---------- AS HORAS (o atalho pelo Vão) ----------
const horas7 = () => Math.max(0, G.flags.c7Horas != null ? G.flags.c7Horas : 72);
function gastaHoras7(h) { G.flags.c7Horas = Math.max(0, horas7() - h); }
{ const _tr7 = trecho7; trecho7 = async function (rota, id) {
  if (rota === 'atalho7') { const n = ATALHO7.nos[id]; if (n && n.h) { const S = rota6(ATALHO7); S.horas7 = S.horas7 || {}; if (!S.horas7[id]) { S.horas7[id] = true; gastaHoras7(n.h); } } }
  return _tr7.apply(this, arguments);
}; }
{ const _lr7 = lutaRota6; lutaRota6 = async function (R, cfg) {
  if (R && R.key === 'atalho7' && cfg && cfg.vao7 && !G.flags.tutVao7) { G.flags.tutVao7 = true; (async () => { for (let i = 0; i < 200 && !AR; i++) await wait(2); await wait(40); if (AR) falaMoca6('DENTRO DO VÃO: as PORTAS soltas no escuro dão passagem. Quem pisa numa porta pode sair por outra (como a Dobra, de graça, 1x por vez).', 'vao7', 9999); })(); }
  const ok = await _lr7.apply(this, arguments);
  if (R && R.key === 'atalho7' && !ok) { gastaHoras7(6); }
  return ok;
}; }
{ const _dr7 = desenhaRota6; desenhaRota6 = function (R, t, sel) { _dr7.apply(this, arguments); if (!R || R.key !== 'atalho7') return;
  const h = horas7(), noites = Math.ceil(h / 24), x = W - 74, y = 18;
  box(x, y, 68, 26, { fill: 'rgba(20,12,36,0.85)', edge: h <= 12 ? '#ff6a5a' : '#c890ff' });
  txt(h + ' horas', x + 34, y + 3, { align: 'center', col: h <= 12 ? '#ffb0a0' : '#f4ecff' });
  for (let i = 0; i < 3; i++) { const cx = x + 18 + i * 16, cy = y + 19, on = i < noites; bx.fillStyle = on ? '#f4ecd0' : '#3a2a4a'; bx.beginPath(); bx.arc(cx, cy, 3, 0, 7); bx.fill(); if (on) { bx.fillStyle = 'rgba(20,12,36,0.85)'; bx.beginPath(); bx.arc(cx + 1.5, cy - 1, 2.6, 0, 7); bx.fill(); } }
  const n = sel && R.nos[sel]; if (n && n.h) txt('-' + n.h + 'h', W / 2, 18, { align: 'center', col: '#c890ff' });
}; }

// ---------- AS PELES DE ARENA ----------
const pele7 = () => AR && AR.pele7;
{ const _a3P7 = arena3; arena3 = function (cfg) { PEND7 = cfg && cfg.c7 ? cfg : null; const p = _a3P7.apply(this, arguments);
  if (AR) { AR.pele7 = cfg.vao7 ? 'vao' : cfg.cerco7 ? 'cerco' : cfg.acamp7 ? 'acamp' : null; if (AR.c7) posExtras7(); if (AR.pele7 === 'vao') for (const L of AR.m) for (const c of L) if (c.t === 'grama' || c.t === 'agua') { c.t = 'terra'; c.flor = false; } }
  return p; }; }
// os extras do cerco entram DEPOIS que a largada foi arrumada: perto do grupo (o portão na frente, a cura atrás)
function posExtras7() { const ps = AR.u.filter(u => u.lado === 'p' && !u.morador7 && !u.extra7 && u.x >= 0), ax = ps.length ? Math.round(ps.reduce((s, u) => s + u.x, 0) / ps.length) : 3, ay = ps.length ? Math.round(ps.reduce((s, u) => s + u.y, 0) / ps.length) : Math.floor(ROWS / 2);
  let i = 0; for (const u of AR.u) { if (!(u.morador7 || u.extra7)) continue; const dx = u.papel7 === 'portao' ? 3 : u.papel7 === 'cura' ? -2 : u.papel7 === 'luz' ? -1 : u.horacio7 ? 1 : u.id === 'sael7' ? -2 : 1, dy = u.papel7 === 'portao' ? 0 : [-2, 2, -3, 3, 1][i++ % 5];
    const [a, b] = livrePerto3(clamp(ax + dx, 0, COLS - 1), clamp(ay + dy, 0, ROWS - 1)); u.x = a; u.y = b; } }
var PEND7 = null;
{ const _tt7 = tileTopo; tileTopo = function (t, v, f) {
  const P7 = pele7(); if (!P7 || !['grama', 'terra', 'pedra', 'arvore'].includes(t)) return _tt7.apply(this, arguments);
  const k = 'tt7' + P7 + t + v; if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, CEL);
  if (P7 === 'vao') { const R = ramp(t === 'terra' ? '#3a2a52' : '#2a2040'); for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) { const linha = (x + y * 3 + v * 5) % 11 === 0; P.p(x, y, linha ? R[3] : P.tone(R, 0.42 + ((hash(x, y, v + 70) % 5) - 2) * 0.03, x, y)); } if (v % 2) { P.p(4 + v, 5, '#c890ff'); P.p(10, 11 - v, '#f4ecff'); } }
  else if (P7 === 'cerco') { if (t === 'terra') { const R = ramp('#6a5a4a'); for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(R, 0.45 + ((hash(x, y, v + 71) % 7) - 3) * 0.03, x, y)); } else return _tt7.apply(this, arguments); }
  else { const R = ramp(t === 'terra' ? '#7a6a52' : '#5a6a3a'); for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) { const sulco = t === 'terra' && (y + (hash(Math.floor(x / 5), 0, v) % 3)) % 6 === 0; P.p(x, y, sulco ? R[1] : P.tone(R, 0.45 + ((hash(x, y, v + 72) % 7) - 3) * 0.035, x, y)); } }
  return T3C[k] = P.canvas();
}; }
{ const _tp7 = tileParede; tileParede = function (h, t) { if (pele7() !== 'vao') return _tp7.apply(this, arguments); const k = 'tp7v' + h; if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, h * HZ), R = ramp('#2a1e3e'); for (let y = 0; y < h * HZ; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(R, 0.38 - y * 0.012 + ((x * 7 + y * 3) % 13 === 0 ? 0.25 : 0), x, y)); return T3C[k] = P.canvas(); }; }
{ const _pa7 = pedraArt; pedraArt = function (v) { const P7 = pele7(); if (!P7) return _pa7.apply(this, arguments);
  return memo3('pd7' + P7 + v, () => {
    if (P7 === 'vao') { const P = new Pix(16, 18), C = ['#8a6a3a', '#5a5a7a', '#7a3a3a', '#3a6a5a'];   // o que foi guardado: uma pilha de coisas
      P.rect(1, 10, 14, 7, C[v % 4]); P.rect(1, 10, 14, 2, shadeHex(C[v % 4], 0.25)); P.rect(3, 4, 10, 6, C[(v + 1) % 4]); P.rect(5, 0, 6, 4, '#e8e0c8'); P.line(6, 1, 10, 1, '#5a5070'); P.p(7, 13, '#c8a040'); return P.outline().canvas(); }
    if (P7 === 'cerco') { const P = new Pix(18, 16);   // barricada: carroça virada e sacos
      P.rect(1, 6, 16, 7, '#7a5230'); for (let i = 0; i < 4; i++) P.rect(2 + i * 4, 6, 1, 7, '#5a3a20'); P.ball(4, 13, 3, 3, ramp('#4a3a2a')); P.ball(14, 13, 3, 3, ramp('#4a3a2a')); P.ball(9, 4, 4, 3, ramp('#c8b890')); return P.outline().canvas(); }
    const P = new Pix(16, 14); P.rect(1, 3, 14, 10, '#7a6a52'); P.rect(1, 3, 14, 2, '#9a8a6a'); P.line(1, 3, 14, 12, '#5a4a3a'); P.rect(6, 6, 4, 3, '#34508a'); P.rect(7, 7, 2, 1, '#e8e4d8'); return P.outline().canvas();   // caixote da Coroa
  }); }; }
{ const _aa7 = arvoreArena3; arvoreArena3 = function (x, y, t, i, q) { const P7 = pele7(); if (!P7) return _aa7.apply(this, arguments);
  const X = Math.round(x), Y = Math.round(y);
  if (P7 === 'vao') {   // uma PORTA solta no escuro, de pé, entreaberta (dá passagem)
    const fl = (Math.sin(t / 12 + i) + 1) / 2; bx.fillStyle = '#4a3a2a'; bx.fillRect(X - 7, Y - 30, 14, 30); bx.fillStyle = '#1a1028'; bx.fillRect(X - 5, Y - 28, 10, 28);
    bx.fillStyle = `rgba(200,144,255,${0.45 + fl * 0.35})`; bx.fillRect(X - 5 + 6, Y - 28, 4, 28); bx.fillStyle = '#c8a040'; bx.fillRect(X + 3, Y - 15, 2, 2); luz3(X + 2, Y - 14, 18, '#c890ff', 0.18 + fl * 0.08); return; }
  // lampião: na vila são os do Osvaldo (pedra-luz se a Oficina fez); no acampamento, postes de lanterna BRANCA
  const branco = P7 === 'acamp' || (typeof temInv6 === 'function' && temInv6('lente')), fl = branco ? 0.5 : (Math.sin(t / 9 + i) + 1) / 2;
  bx.fillStyle = '#2a2a34'; bx.fillRect(X - 1, Y - 26, 3, 26); bx.fillRect(X - 3, Y - 2, 7, 2); bx.fillStyle = '#3a3a44'; bx.fillRect(X - 3, Y - 31, 7, 6);
  bx.fillStyle = branco ? '#fffcf0' : `rgb(255,${200 + Math.round(fl * 40)},120)`; bx.fillRect(X - 2, Y - 30, 5, 4); luz3(x, y - 28, 26, branco ? '#f4f0ff' : '#ffc060', 0.22 + fl * 0.06); }; }
{ const _fa7 = fundoArena3; fundoArena3 = function (t) { const P7 = pele7(); if (!P7) return _fa7.apply(this, arguments);
  if (P7 === 'vao') { bx.fillStyle = '#0c0818'; bx.fillRect(0, 0, W, GY + 20);
    for (let i = 0; i < 40; i++) { const x = (hash(i, 1, 77) % W), y = (hash(i, 2, 77) % (GY + 10)); bx.fillStyle = i % 3 ? 'rgba(200,144,255,0.5)' : 'rgba(244,236,255,0.7)'; bx.fillRect(x, y, 1, 1); }
    for (let i = 0; i < 7; i++) { const x = ((i * 67 + t * 0.15 * (i % 2 ? 1 : -1)) % (W + 40)) - 20, y = 10 + (i * 23) % Math.max(20, GY - 20), s = 0.6 + (i % 3) * 0.2; bx.fillStyle = 'rgba(74,58,42,0.55)'; bx.fillRect(x, y, 10 * s, 18 * s); bx.fillStyle = 'rgba(200,144,255,0.25)'; bx.fillRect(x + 6 * s, y + 1, 3 * s, 16 * s); }
    bx.fillStyle = '#1a1028'; bx.fillRect(0, GY + 8, W, H); return; }
  if (P7 === 'cerco') { const g = bx.createLinearGradient(0, 0, 0, GY + 20); g.addColorStop(0, '#0e0a1e'); g.addColorStop(1, '#4a2a2a'); bx.fillStyle = g; bx.fillRect(0, 0, W, GY + 20);
    for (let i = 0; i < 36; i++) { const x = (i * 37 + 11) % W, y = 14 + (hash(i, 3, 78) % 22); bx.fillStyle = 'rgba(255,252,240,0.85)'; bx.fillRect(x, y, 1, 1); }   // as lanternas brancas no morro
    for (let i = 0; i < W / 28 + 1; i++) { const x = i * 28 - 8, h = 18 + hash(i, 4, 79) % 14, queima = hash(i, 5, 79) % 4 === 0; bx.fillStyle = i % 2 ? '#2a2234' : '#30283a'; bx.fillRect(x, GY + 8 - h, 24, h);
      bx.fillStyle = '#3a1a1a'; bx.beginPath(); bx.moveTo(x - 2, GY + 8 - h); bx.lineTo(x + 12, GY - 4 - h); bx.lineTo(x + 26, GY + 8 - h); bx.fill();
      bx.fillStyle = '#ffd070'; bx.fillRect(x + 9, GY + 13 - h, 5, 5);
      if (queima) { const fl = (Math.sin(t / 5 + i) + 1) / 2; luz3(x + 12, GY - 4 - h, 30, '#ff7030', 0.3 + fl * 0.15); if (t % 6 === i % 6) poeira3(x + 6 + (t % 13), GY - 6 - h, 1, '#ffb040', { g: -0.04, v: 0.6, life: 30 }); if (t % 14 === 0) poeira3(x + 12, GY - 10 - h, 1, 'rgba(90,80,90,0.6)', { g: -0.015, v: 0.3, life: 120, s: 2 }); } }
    bx.fillStyle = '#2a2a22'; bx.fillRect(0, GY + 8, W, H); return; }
  // acampamento: tendas da Coroa, mastros, postes de lanterna branca, de madrugada
  const g = bx.createLinearGradient(0, 0, 0, GY + 20); g.addColorStop(0, '#0e1022'); g.addColorStop(1, '#3a3a52'); bx.fillStyle = g; bx.fillRect(0, 0, W, GY + 20);
  for (let i = 0; i < W / 34 + 1; i++) { const x = i * 34 - 6, h = 16 + hash(i, 6, 80) % 8; bx.fillStyle = i % 2 ? '#c8c4b8' : '#b0ac9e'; bx.beginPath(); bx.moveTo(x, GY + 8); bx.lineTo(x + 15, GY + 8 - h); bx.lineTo(x + 30, GY + 8); bx.fill(); bx.fillStyle = '#5a5a6a'; bx.fillRect(x + 13, GY + 8 - h - 6, 2, 6); bx.fillStyle = '#2a3a7a'; bx.fillRect(x + 15, GY + 2 - h - 6, 6, 4); bx.fillStyle = '#ffd070'; bx.fillRect(x + 13, GY + 2, 4, 6); }
  for (let i = 0; i < 26; i++) { const x = (i * 41 + 5) % W, y = 18 + (hash(i, 7, 80) % 26); bx.fillStyle = 'rgba(255,252,240,0.85)'; bx.fillRect(x, y, 1, 1); }
  bx.fillStyle = '#3a3a34'; bx.fillRect(0, GY + 8, W, H);
}; }
// dentro do Vão, pisar numa PORTA (casa ao lado de uma árvore-porta) leva até outra porta: 1x por vez, de graça
{ const _aa7m = typeof andarAte === 'function' ? andarAte : null; if (_aa7m) andarAte = async function (u, cam, c) {
  const r = await _aa7m.apply(this, arguments);
  if (pele7() === 'vao' && u && u.hp > 0 && u.lado === 'p' && !u._porta7 && AR.portaRod7 !== AR.rodada + ':' + u.id) {
    const junto = vizinhos(u.x, u.y).some(([a, b]) => { const q = cel3(a, b); return q && q.t === 'arvore'; });
    if (junto) { const portas = []; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (AR.m[y][x].t === 'arvore' && ad({ x, y }, u) >= 5) portas.push([x, y]);
      if (portas.length && u.id === 'bau') { AR.portaRod7 = AR.rodada + ':' + u.id; const ini = AR.u.filter(o => o.lado === 'e' && o.hp > 0); portas.sort((p, q) => Math.min(...ini.map(o => ad({ x: p[0], y: p[1] }, o))) - Math.min(...ini.map(o => ad({ x: q[0], y: q[1] }, o))));
        const [px, py] = portas[0], dest = vizinhos(px, py).find(([a, b]) => andavel(a, b) && !unidadeEm(a, b));
        if (dest) { if (typeof vaoFx3 === 'function') vaoFx3(u.x, u.y); u.x = dest[0]; u.y = dest[1]; if (typeof vaoFx3 === 'function') vaoFx3(u.x, u.y); falaArena('A porta leva o baú para perto dos inimigos.'); sfx('door'); } } }
  }
  return r;
}; }

// ---------- O CERCO: extras, moradores, ondas, o 31 ----------
const MOR7 = {
  zacarias: { papel: 'portao', mhp: 1500, atkF: 110, defF: 60, defM: 30, nm: 'Mestre Zacarias', d: 'segura o portão' },
  lurdinha: { papel: 'espada', mhp: 700, atkF: 70, defF: 24, defM: 24, nm: 'Lurdinha', d: 'espada de pau' },
  fia: { papel: 'cura', mhp: 900, atkF: 40, defF: 30, defM: 50, nm: 'Dona Fia', d: 'cura quem estiver perto' },
  josue: { papel: 'rede', mhp: 1000, atkF: 80, defF: 34, defM: 30, nm: 'Josué', d: 'joga a rede de pesca' },
  osvaldo: { papel: 'luz', mhp: 850, atkF: 50, defF: 28, defM: 40, nm: 'Seu Osvaldo', d: 'ilumina (inimigos LIDOS)' }
};
function moradorUnid7(k) { const D = M3[k], B = MOR7[k];
  return novaUnidade({ id: 'm7_' + k, nome: B.nm, lv: 30, mhp: B.mhp, mmp: 0, atkF: B.atkF, atkM: 20, defF: B.defF, defM: B.defM, vel: 10, ten: 12, des: 8, dom: 0, ps: 2, morador7: k, papel7: B.papel,
    spr: (t) => pessoa5(D || { k: 'm7' + k, pele: '#c89070', cab: '#3a2a1a', corte: 'curto', roupa: '#6a5a4a' }, Math.floor(t / 30), 'f', '') }, 'p', 0, 0); }
function horacioUnid7() { const bau = (G.grupo3 || []).find(m => m.id === 'bau'), lv = (bau && bau.lv) || 50, fr = G.flags.c7Preco === 'areia' ? 0.85 : 1;
  return novaUnidade({ id: 'ampulhetaG', nome: (G.flags.nomeAmp3 || 'Horácio'), lv, mhp: Math.round((2600 + lv * 24) * fr), mmp: 0, atkF: 90, atkM: 140 + lv, defF: 62, defM: 84, vel: 16, ten: 30, des: 14, dom: 0, ps: 3, horacio7: true, spr: (t, s) => ampulhetaArt(Math.floor(t / 16), s) }, 'p', 0, 0); }
function saelUnid7() { return novaUnidade({ id: 'sael7', nome: 'Sael', lv: 48, mhp: 2400, mmp: 0, atkF: 175, atkM: 60, defF: 44, defM: 52, vel: 17, ten: 18, des: 18, dom: 0, ps: 4,
  spr: (t) => { const H = humano13('sael'); return H.f[Math.floor(t / 34) % 3 === 1 ? 1 : 0]; } }, 'p', 0, 0); }
ARMA3.sael7 = { nm: 'Arco de Vidro', min: 2, max: 6, forma: 'unico', pow: 1.0, visao: true }; PASSOS3.sael7 = 4;
ARMA3.m7_zacarias = { nm: 'Martelo', min: 1, max: 1, forma: 'unico', pow: 0.8 };
// a montagem: antes da primeira rodada, entram os extras do cerco
{ const _nr7 = novaRodada; novaRodada = function () {
  if (PEND7 && AR && AR.rodada === 0) { const cfg = PEND7; PEND7 = null; const C = cfg.c7;
    if (C) { AR.c7 = { ondas: (C.ondas || []).map(o => o.slice()), onda: 0, reforco: C.reforco ? C.reforco.slice() : null, bus: !!C.bus, cinza: !!C.cinza, adiado: 0, caidos: [], relogio: C.relogio !== false };
      const add = u => { u.x = -9; u.y = -9; u.extra7 = true; AR.u.push(u); return u; };
      if (C.horacio) add(horacioUnid7());
      if (C.sael && G.flags.c6Sael17 === 'vale') add(saelUnid7());
      (C.moradores || []).forEach(k => { if (!M3[k] || !MOR7[k]) return; add(moradorUnid7(k)); });
      posExtras7();
      if (AR.c7.bus) { for (const o of AR.u) if (o.lado === 'e') { aplicarEst3(o, 'azar', 1, 100, true); aplicarEst3(o, 'revelado', 9, 100, true); } AR.farois7 = 40; }
    }
  }
  if (AR && AR.c7 && AR.rodada >= 1 && !AR.fimFeito) {
    // o relógio da praça bate a cada 3 rodadas: a conta do Cinza chega
    if (AR.c7.cinza && AR.c7.relogio && (AR.rodada + 1) % 3 === 0) cobraAdiado7(1, 'O RELÓGIO DA PRAÇA BATE.');
    // reforços: no "segurar sozinho", mais lanternas descem o morro a cada 2 rodadas
    if (AR.c7.reforco && (AR.rodada + 1) % 2 === 0) { const mid = Math.floor(ROWS / 2); AR.c7.reforco.forEach((id, i) => { const b = INIM3[id]; if (!b) return; const [x, y] = livrePerto3(Math.min(COLS - 2, Math.floor(COLS / 2) + 7) - (i % 2), clamp(mid - 2 + i * 3, 0, ROWS - 1)); const e = novaUnidade(Object.assign({ id }, b), 'e', x, y); AR.u.push(e); poeira3(cxu(e), cyu(e) - 10, 8, '#fffcf0', { v: 1 }); }); falaArena('MAIS LANTERNAS DESCEM O MORRO!'); sfx('cancel'); }
  }
  return _nr7.apply(this, arguments);
}; }
// a vez dos moradores: agem sozinhos (não precisam de menu)
async function acaoMorador7(u) {
  AR.cur = { x: u.x, y: u.y }; await wait(10);
  const ini = AR.u.filter(o => o.lado === 'e' && o.hp > 0), viz = ini.filter(o => ad(o, u) === 1);
  if (u.papel7 === 'portao') { u.st.guarda = 1; aplicarEst3(u, 'vela', 1, 100, true); if (viz.length) await golpe(u, viz[0], 0.5); else falaArena(u.nome + ' segura o portão.'); }
  else if (u.papel7 === 'espada') { if (viz.length) { await golpe(u, viz[0], 0.35); if (Math.random() < 0.3) falaArena('Lurdinha: "TOMA! Isso é pela Rita!"'); } else falaArena('Lurdinha aperta a espada de pau.'); }
  else if (u.papel7 === 'cura') { const ali = AR.u.filter(o => o.lado === 'p' && o.hp > 0 && ad(o, u) <= 2 && o.hp < o.mhp).sort((a, b) => a.hp / a.mhp - b.hp / b.mhp)[0];
    if (ali) { const h = Math.round(ali.mhp * 0.09); ali.hp = Math.min(ali.mhp, ali.hp + h); num(ali, '+' + h, '#8aff9a'); sfx('heal'); falaArena('Dona Fia: "Fica quieto que eu já cuido."'); } else falaArena('Dona Fia mói erva no pilão.'); }
  else if (u.papel7 === 'rede') { const alvo = ini.filter(o => ad(o, u) <= 2)[0]; if (alvo) { aplicarEst3(alvo, 'lento', 1, 70); falaArena('Josué joga a rede de pesca.'); } else falaArena('Josué remenda a rede, com pressa.'); }
  else if (u.papel7 === 'luz') { let n = 0; for (const o of ini) if (ad(o, u) <= 4 && !o.st.revelado) { aplicarEst3(o, 'revelado', 9, 100, true); n++; } falaArena(n ? 'Seu Osvaldo acende o lampião: ' + n + ' inimigo(s) LIDO(S).' : 'Seu Osvaldo segura o lampião bem alto.'); }
  await wait(16);
}
{ const _pv7 = proximaVez; proximaVez = async function () {
  if (AR && AR.c7 && !AR.fimFeito) { while (AR.fila.length && AR.fila[0].hp <= 0) AR.fila.shift(); const u = AR.fila[0];
    if (u && u.morador7) { AR.fila.shift(); AR.vez = u; await acaoMorador7(u); if (checarFim()) return; return proximaVez(); } }
  return _pv7.apply(this, arguments);
}; }
// moradores não contam como "grupo de pé"; quando os inimigos acabam e ainda tem onda, a próxima entra
function entraOnda7() { const C = AR.c7, L = C.ondas[C.onda]; C.onda++; const mid = Math.floor(ROWS / 2);
  L.forEach((id, i) => { const b = INIM3[id]; if (!b) return; const col = Math.min(COLS - 2, Math.floor(COLS / 2) + 7) - (i % 3), row = clamp(mid + Math.round((i - (L.length - 1) / 2) * 1.6), 0, ROWS - 1); const [x, y] = livrePerto3(col, row); const e = novaUnidade(Object.assign({ id }, b), 'e', x, y); AR.u.push(e); poeira3(cxu(e), cyu(e) - 10, 8, '#fffcf0', { v: 1 }); });
  shake(6); sfx('cancel'); falaArena('MAIS LANTERNAS NA ESTRADA! (onda ' + (C.onda + 1) + ' de ' + (C.ondas.length + 1) + ')');
  if (C.onda === 1) falaMoca6('ONDAS: quando a linha cai, vem outra. Não gaste tudo na primeira.', 'onda7', 9999); }
{ const _cf7 = checarFim; checarFim = function () {
  if (AR && AR.c7 && !AR.fimFeito) {
    const ini = AR.u.filter(u => u.lado === 'e' && u.hp > 0).length, ali = AR.u.filter(u => u.lado === 'p' && !u.invocada && !u.morador7 && u.hp > 0).length;
    for (const m of AR.u) if (m.morador7 && m.hp <= 0 && !AR.c7.caidos.includes(m.morador7)) { AR.c7.caidos.push(m.morador7); falaArena(m.nome + ' caiu! (ferido, fora da luta)'); }
    if (!ini && ali && AR.c7.onda < AR.c7.ondas.length) { entraOnda7(); return false; }
    if (!ini || !ali) { AR.fimFeito = true; const r = AR.res; setTimeout(() => r(ini ? 'lose' : 'win'), 900); falaArena(ini ? 'O grupo caiu.' : 'Vitória!'); return true; }
    return false;
  }
  return _cf7.apply(this, arguments);
}; }
// O 31: o baú manda o ônibus AVANÇAR pela linha dele (1x por luta)
TEC3.onibus7 = { quem: 'bau', lv: 1, nm: 'O 31 Avança', ac: 2, pm: 0, rec: 99, alvo: 'si', humanoTb: true,
  d: 'O Tiago pisa fundo: o ônibus atravessa a LINHA do baú (e as duas do lado), buzina e faróis. Cada inimigo no caminho leva 14% da vida (chefes 5%) e CAI (60%). 1 vez por luta.',
  run: async (u) => { const ys = [u.y - 1, u.y, u.y + 1]; AR.bus7 = { y: u.y, t: 0 }; sfx('crit'); shake(10); falaArena('BUZINA! O 31 AVANÇA!');
    for (let i = 0; i < 26; i++) { AR.bus7.t = i; await wait(1); }
    for (const o of AR.u.slice()) if (o.lado === 'e' && o.hp > 0 && ys.includes(o.y)) { const d = Math.round(o.mhp * (o.chefe ? 0.05 : 0.14)); dano(o, d, '#ffd070', { tag: 'ÔNIBUS' }); if (o.hp > 0) aplicarEst3(o, 'caido', 1, 60); }
    await wait(16); AR.bus7 = null; } };
{ const _td7 = tecsDe3; tecsDe3 = function (u) { const L = _td7.apply(this, arguments); let R = L.filter(k => k !== 'onibus7');
  if (u && u.id === 'bau' && AR && AR.c7 && AR.c7.bus) R = R.concat(['onibus7']);
  if (u && u.id === 'ampulhetaG' && AR && AR.c7 && AR.c7.cinza) R = R.concat(['cobrar7']);
  if (G.flags.c7Sep || (AR && AR.u && AR.u.some(o => o.horacio7 && o.hp > 0))) R = R.filter(k => k !== 'chamarAmp');
  return R; }; }
{ const _dr7a = drawArena3; drawArena3 = function () { const r = _dr7a.apply(this, arguments); if (!AR) return r;
  if (AR.bus7) { const c = onibusArt5(true, 0), y = GY + AR.bus7.y * CEL - c.height + 16 - (typeof CAM3 !== 'undefined' ? 0 : 0), x = -c.width + (W + c.width) * (AR.bus7.t / 25); bx.drawImage(c, Math.round(x), Math.round(y)); luz3(x + c.width, y + c.height - 14, 60, '#fff8d0', 0.45); }
  if (AR.farois7 > 0) { AR.farois7--; bx.fillStyle = `rgba(255,250,220,${AR.farois7 / 60})`; bx.fillRect(0, 0, W, H); }
  if (AR.c7 && AR.c7.cinza && AR.c7.adiado > 0) { const s = 'ADIADO: ' + AR.c7.adiado; box(W / 2 - 54, 20, 108, 14, { fill: 'rgba(30,30,36,0.85)', edge: '#a8a8b8' }); txt(s, W / 2, 22, { align: 'center', col: '#e8e8f0' }); }
  return r; }; }

// ---------- O CINZA: o que é adiado, chega ----------
{ const _dn7 = dano; dano = function (u, v, cor, o = {}) {
  if (u && u.id === 'cinza7' && AR && AR.c7 && !AR.c7.pagando && v > 0) { AR.c7.adiado += Math.round(v); num(u, 'ADIADO', '#c8c8d0'); sfx('guard'); if (!G.flags.tutAdiado7) { G.flags.tutAdiado7 = true; falaMoca6('ADIADO: o dano no Cinza não some, vira DÍVIDA. O relógio da praça bate a cada 3 rodadas e a conta chega. O ' + nomeHor7() + ' pode COBRAR antes, com juros.', 'adi7', 9999); } return; }
  return _dn7.apply(this, arguments);
}; }
function cobraAdiado7(mult, msg) { const C = AR && AR.c7; if (!C) return; const c = AR.u.find(o => o.id === 'cinza7' && o.hp > 0); if (!c || C.adiado <= 0) return;
  const v = Math.round(C.adiado * mult); C.adiado = 0; C.pagando = true; try { dano(c, v, '#ffffff', { tag: mult > 1 ? 'COM JUROS' : 'A CONTA CHEGOU' }); } finally { C.pagando = false; }
  falaArena(msg + ' (' + v + ')'); shake(8); sfx('crit'); poeira3(cxu(c), cyu(c) - 20, 20, '#e8c070', { v: 1.6 }); }
TEC3.cobrar7 = { quem: 'ampulhetaG', cria: true, nm: 'Cobrar a Hora', ac: 3, pm: 0, rec: 2, alvo: 'si', d: 'O mordomo tira o relógio do bolso: TODO o dano ADIADO do Cinza chega AGORA, com 25% de juros.',
  run: async (u) => { if (!AR.c7 || !AR.c7.adiado) { falaArena('Nada a cobrar ainda.'); return; } falaArena((G.flags.nomeAmp3 || 'Horácio') + ': "Com licença. A hora do senhor chegou."'); await wait(10); cobraAdiado7(1.25, 'A HORA FOI COBRADA'); } };
// a Hora Certa (golpe-lenda do Guardado) também cobra
{ const T = TEC3.g_hora19; if (T) { const _r = T.run; T.run = async function (u) { const r = await _r.apply(this, arguments); if (AR && AR.c7 && AR.c7.cinza) cobraAdiado7(1.25, 'A HORA CERTA'); return r; }; } }
// o Estandarte: enquanto ele está de pé, toda rodada os soldados ganham GRITO e o Marechal cura 4%
{ const _nr7e = novaRodada; novaRodada = function () {
  if (AR && AR.rodada >= 1 && !AR.fimFeito) { const est = AR.u.find(u => u.id === 'estandarte7' && u.hp > 0);
    if (est) { for (const o of AR.u) if (o.lado === 'e' && o.hp > 0 && o !== est) { aplicarEst3(o, 'grito', 1, 100, true); if (o.id === 'marechal7') { const c = Math.round(o.mhp * 0.03); o.hp = Math.min(o.mhp, o.hp + c); num(o, '+' + c, '#fffcf0'); } } if (AR.rodada === 1) falaMoca6('O ESTANDARTE: enquanto a lanterna dele brilha, os soldados ganham GRITO e o Marechal se cura. Ele é fraco a mordida e a Vão.', 'est7', 9999); }
    else if (AR.u.some(u => u.id === 'estandarte7') && !AR.estCaiu7) { AR.estCaiu7 = true; const m = AR.u.find(u => u.id === 'marechal7' && u.hp > 0); if (m) { aplicarEst3(m, 'fraco', 2, 100, true); falaArena('A LANTERNA DO ESTANDARTE APAGOU. Os soldados olham uns para os outros.'); } } }
  return _nr7e.apply(this, arguments);
}; }
// sem o filhote e sem o Horácio na corrida (eles foram na frente para o vale)
{ const _pp7 = partyPadrao3; partyPadrao3 = function () { const L = _pp7.apply(this, arguments); return G.flags.c7Sep ? L.filter(m => m.id !== 'filhote') : L; }; }
// as reações dos que conhecem os Guardados (diretriz da v19)
Object.assign(REACAO19, {
  bras7: { amp: ['Brás Garrote', 'Duzentos anos de cartaz na parede da guilda. "A AMPULHETA. VIVA." — E está do SEU lado?'], sino: ['Brás Garrote', 'O Sino do Chamado. Meu avô dizia que se um dia tocasse de novo, era para largar tudo e correr. — Eu não vou correr. Eu vou... pensar.'] },
  cinza7: { amp: ['O Cinza', 'O relógio. — Claro. A única coisa que eu nunca consegui adiar.'], sino: ['O Cinza', 'O sino que faz marchar. A luz queria esse aí. A luz vai ficar zangada.'] },
  marechal7: { amp: ['Marechal Brasão', 'Então é verdade. Um Guardado num vale sem lei. — O decreto dizia isso. Eu achei que era exagero de escriba.'], sino: ['Marechal Brasão', 'O SINO? Isso está nos livros que a Chancelaria queimou. — Soldados, FIRMES! É só barulho! ...É só barulho.'] }
});
