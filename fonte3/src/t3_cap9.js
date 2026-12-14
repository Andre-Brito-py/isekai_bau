// ================= CAPÍTULO 9 — O CHÁ DA RAINHA (T3 v23) — MOTOR =================
// Pedido do usuário: "continue para o próximo capítulo". O penúltimo da T3. Segue a bíblia (SEGREDO DA TRILOGIA, pago SÓ no
// jogo): o convite com a lanterna de um olho; o Palácio de Auren por dentro; o chá; a oferta da volta para a Terra; a fonte
// da luz de Auren; a Guerra do Sono recomeça. Diretrizes: magos inimigos, 3+ momentos do casal (incluindo uma BRIGA de
// verdade e a reconciliação), 2 mini-chefes + chefe, luta do baú SOZINHO, segredo, reviravolta, voz de sistema.
// Este arquivo: arte, inimigos e MECÂNICAS NOVAS. A história fica em t3_cap9b.js.
// - A LUZ QUE VÊ (cfg.palacio9): no Palácio, as LANTERNAS (postes) iluminam até 2 casas. Começar a rodada no claro dá
//   ALARME (+1, até 3): cada alarme chama um Guarda de Âmbar. No ESCURO, o baú leva 30% menos dano. A técnica APAGAR
//   LANTERNA (o baú engole a lanterna do lado) muda o mapa. A Mariposa da Corte (capturável) também come luz.
// - O CORAÇÃO DE AUREN (chefe): uma fornalha de âmbar com rostos dentro. Ele CHAMA O LOTE (cascas de âmbar que explodem
//   quando caem) e cada vez que uma casca cai perto dele, ele se cura. Abaixo de 50% abre o VIDRO e leva o dobro de Vão.

// ---------- arte ----------
function guardaAmbarArt9(f, est) {   // GUARDA DE ÂMBAR: armadura branca, alabarda, a pele do rosto e das mãos meio virada âmbar
  const k = 'gam9' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(30, 50), b = f % 2, M = ramp('#e8e4dc'), Am = ramp('#e0a040'), a = est === 'atk' ? -3 : 0;
  P.rect(11, 40, 4, 10, M[1]); P.rect(17, 40, 4, 10, M[1]); P.rect(10, 48, 6, 2, '#4a3a2a'); P.rect(16, 48, 6, 2, '#4a3a2a');
  P.poly([[8, 42], [9, 17 + b], [23, 17 + b], [24, 42]], M[2]); P.rect(15, 18 + b, 2, 23, '#c8a040'); P.rect(9, 30 + b, 15, 2, '#c8a040');
  P.ball(16, 10 + b, 5, 6, Am, { amb: 0.35 }); P.rect(12, 9 + b, 8, 2, '#3a2a1a'); P.p(14, 9 + b, '#fff4c0'); P.p(18, 9 + b, '#fff4c0');   // o rosto de âmbar
  P.poly([[10, 7 + b], [16, 1 + b], [22, 7 + b]], M[3]); P.rect(15, -1 + b + 1, 2, 2, '#fffcf0');
  P.line(5 + a, 0, 5 + a, 48, '#7a5a3a'); P.poly([[5 + a, 2], [0 + a, 8], [5 + a, 12], [9 + a, 6]], '#d8dce8'); P.rect(3 + a, 26, 5, 3, Am[2]);   // alabarda e a mão de âmbar
  return A3[k] = P.outline().canvas();
}
function damaArt9(f, est) {   // DAMA DE COMPANHIA (maga Luz + Âmbar): vestido branco armado, leque de luz, coque alto, véu
  const k = 'dam9' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(28, 46), b = f % 2, V = ramp('#f0ece4'), a = est === 'atk' ? -4 : 0;
  P.poly([[3, 45], [9, 20 + b], [19, 20 + b], [25, 45]], V[2]); for (let x = 4; x < 25; x += 4) P.line(x, 45, 14, 22 + b, V[1]);
  P.ball(14, 18 + b, 5, 4, V); P.ball(14, 11 + b, 4, 5, ramp('#e8c8b0'), { amb: 0.4 }); P.p(12, 11 + b, '#3a2a2a'); P.p(16, 11 + b, '#3a2a2a');
  P.ball(14, 4 + b, 4, 4, ramp('#c8a060')); P.rect(9, 6 + b, 10, 1, 'rgba(255,255,255,0.7)');
  P.poly([[6 + a, 22], [0 + a, 14], [3 + a, 12], [8 + a, 20]], '#fff4c8'); for (let i = 0; i < 3; i++) P.line(6 + a, 21, 1 + i * 2 + a, 13 + i, '#e8c060');   // o leque
  return A3[k] = P.outline().canvas();
}
function escrivaoArt9(f, est) {   // ESCRIVÃO DE DECRETOS: toga preta, pena gigante, rolo de decreto, óculos
  const k = 'esv9' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(24, 44), b = f % 2, T = ramp('#2a2a34'), a = est === 'atk' ? -4 : 0;
  P.poly([[5, 43], [7, 16 + b], [17, 16 + b], [19, 43]], T[2]); P.rect(11, 16 + b, 2, 27, '#e8e4dc');
  P.ball(12, 10 + b, 4, 5, ramp('#d8b8a0'), { amb: 0.4 }); P.rect(9, 9 + b, 3, 2, '#a8c8e8'); P.rect(13, 9 + b, 3, 2, '#a8c8e8'); P.rect(9, 4 + b, 7, 2, '#1a1a24');
  P.rect(1 + a, 20, 6, 12, '#f0e8d0'); P.rect(1 + a, 20, 6, 2, '#c8b890'); P.rect(1 + a, 30, 6, 2, '#c8b890'); P.p(3 + a, 25, '#c83a3a');
  P.line(19, 18 + b, 23, 6 + b, '#f0f0f8'); P.line(20, 18 + b, 23, 8 + b, '#d8d8e8');
  return A3[k] = P.outline().canvas();
}
function camareiraArt9(f, est) {   // A CAMAREIRA-MOR: velha, de preto, molho de chaves enorme na cintura, uma lanterna de um olho no peito
  const k = 'cam9' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(32, 52), b = f % 2, T = ramp('#1e1e26'), a = est === 'atk' ? -5 : 0;
  P.poly([[5, 51], [9, 18 + b], [23, 18 + b], [27, 51]], T[2]); P.rect(9, 18 + b, 14, 3, '#e8e4dc');
  P.ball(16, 11 + b, 5, 6, ramp('#d8c0a8'), { amb: 0.5 }); P.p(13, 11 + b, '#2a2a2a'); P.p(18, 11 + b, '#2a2a2a'); P.rect(13, 14 + b, 6, 1, '#8a6a5a');
  P.ball(16, 5 + b, 6, 3, ramp('#c8c8d0'));   // coque grisalho
  P.rect(14, 24 + b, 5, 6, '#3a3a44'); P.rect(15, 25 + b, 3, 4, '#fffcf0'); P.p(16, 26 + b, '#2a2a2a');   // a lanterna de um olho, no peito
  for (let i = 0; i < 7; i++) P.line(9 + i * 2 + a / 2, 34 + b, 8 + i * 2 + a / 2, 40 + b + (i % 3), '#c8a040');   // as chaves
  return A3[k] = P.outline().canvas();
}
function mariposaCorteArt9(f, est) {   // MARIPOSA DA CORTE: mariposa grande, asas de veludo creme com "olhos" desenhados, come luz (olha para a DIREITA)
  const k = 'mrp9' + (f % 3) + est; if (A3[k]) return A3[k];
  const P = new Pix(32, 26), b = f % 3, ab = [0, 4, 2][b];
  P.poly([[15, 13], [2, 2 + ab], [1, 15], [13, 18]], '#e8dcc0'); P.poly([[17, 13], [30, 2 + ab], [31, 15], [19, 18]], '#d8ccb0');
  P.ball(8, 9 + ab / 2, 3, 3, ramp('#8a6a4a')); P.ball(24, 9 + ab / 2, 3, 3, ramp('#8a6a4a')); P.p(8, 9 + ab / 2, '#1a1010'); P.p(24, 9 + ab / 2, '#1a1010');
  P.ball(16, 14, 3, 7, ramp('#b8a080')); P.line(15, 7, 12, 2, '#c8b090'); P.line(17, 7, 20, 2, '#c8b090');
  if (est === 'atk') P.ball(16, 4, 2, 2, ramp('#fff4c0'));
  const c = P.outline().canvas(); c._esq = false; return A3[k] = c;
}
function coracaoArt9(f, est) {   // O CORAÇÃO DE AUREN: uma fornalha de âmbar do tamanho de uma casa; dentro do âmbar, ROSTOS; grades de ferro; fole
  const k = 'cor9' + (f % 4) + est; if (A3[k]) return A3[k];
  const P = new Pix(60, 64), b = f % 4, pul = [0, 1, 2, 1][b], Am = ramp(est === 'hit' ? '#fff0b0' : '#e09030');
  P.rect(6, 56, 48, 8, '#3a2a20'); P.rect(4, 54, 52, 3, '#5a4030');
  P.ball(30, 32, 22 + pul, 24 + pul, Am, { amb: 0.45 });
  for (let i = 0; i < 7; i++) { const x = 14 + (i * 11) % 32, y = 18 + (i * 7) % 26; P.p(x, y, '#5a2a10'); P.p(x + 3, y, '#5a2a10'); P.rect(x + 1, y + 3, 2, 1, '#5a2a10'); }   // rostos no âmbar
  for (let x = 10; x <= 50; x += 8) P.rect(x, 10, 2, 46, '#2a2a30');   // as grades
  P.rect(8, 22, 44, 2, '#2a2a30'); P.rect(8, 40, 44, 2, '#2a2a30');
  P.rect(26, 0, 8, 10, '#3a3a40'); for (let i = 0; i < 3; i++) P.rect(27 + i * 2, -2 + 2 - (b + i) % 3, 2, 2, '#9a9aa4');   // chaminé
  return A3[k] = P.outline().canvas();
}
function cascaArt9(f, est) {   // CASCA DE ÂMBAR: uma pessoa de âmbar, sem rosto, andando devagar
  const k = 'csc9' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(22, 42), b = f % 2, Am = ramp(est === 'hit' ? '#ffe0a0' : '#d88a28');
  P.rect(7, 32, 3, 10 - b, Am[1]); P.rect(12, 32, 3, 10 - (1 - b), Am[1]);
  P.ball(11, 24, 6, 10, Am, { amb: 0.45 }); P.ball(11, 9, 5, 6, Am, { amb: 0.4 }); P.p(9, 18, '#fff4c0'); P.p(13, 26, '#fff4c0');
  P.line(5, 20, 2, 30 + b, Am[1]); P.line(17, 20, 20, 30 - b, Am[1]);
  return A3[k] = P.outline().canvas();
}
function aureliaArt9(f, est) {   // A SERENÍSSIMA AURÉLIA: vestido branco de gola alta, cabelo cor de mel até a cintura, olhos dourados, uma lanterninha pendurada no pescoço
  const k = 'aur9' + (f % 4) + est; if (A3[k]) return A3[k];
  const P = new Pix(30, 58), b = f % 4 === 1 ? 1 : 0, V = ramp('#f4f0e8');
  P.poly([[4, 57], [10, 20 + b], [20, 20 + b], [26, 57]], V[2]); P.poly([[4, 57], [10, 20 + b], [12, 57]], V[1]); for (let y = 30; y < 56; y += 6) P.rect(10, y, 10, 1, '#e8dcc0');
  P.poly([[8, 10 + b], [9, 4 + b], [21, 4 + b], [22, 12 + b], [24, 40 + b], [20, 22 + b], [10, 22 + b], [6, 40 + b]], '#d8a858');   // o cabelo, mel, até a cintura
  P.ball(15, 11 + b, 5, 6, ramp('#f0d8c0'), { amb: 0.5 }); P.p(13, 11 + b, '#e8a020'); P.p(17, 11 + b, '#e8a020'); P.rect(14, 15 + b, 3, 1, '#c88a7a');
  P.rect(11, 17 + b, 8, 3, V[3]);   // gola alta
  P.rect(14, 22 + b, 3, 4, '#3a3a40'); P.rect(15, 23 + b, 1, 2, '#fffcf0');   // a lanterninha de um olho
  for (let i = 0; i < 5; i++) P.p(10 + i * 2.5, 3 + b, '#fff4c0');   // diadema de luzinhas
  if (est === 'olho') { P.p(13, 11 + b, '#fffcf0'); P.p(17, 11 + b, '#fffcf0'); }
  return A3[k] = P.outline().canvas();
}
WHO.aurelia9 = { name: () => G.flags.nomeAda9 ? 'Ada' : 'Aurélia', portrait: () => retratoDe3('aur9', () => aureliaArt9(0, ''), 0, 1), voice: () => sfx('blipTri', 620), col: '#fff8e8', edge: '#c8a060' };
WHO.camareira9 = { name: () => 'A Camareira-Mor', portrait: () => retratoDe3('cam9', () => camareiraArt9(0, ''), 1, 1), voice: () => sfx('blipLow', 200), col: '#e8e4dc' };
WHO.dama9 = { name: () => 'Dama de Companhia', portrait: () => retratoDe3('dam9', () => damaArt9(0, ''), 0, 1), voice: () => sfx('blip', 520), col: '#fff8f0' };

// ---------- inimigos ----------
Object.assign(INIM3, {
  guardaAmbar9: { nome: 'Guarda de Âmbar', mhp: 1350, atkF: 186, atkM: 40, defF: 66, defM: 40, vel: 12, ten: 26, des: 10, ps: 3, ia: 'cao', spr: (t, s) => guardaAmbarArt9(Math.floor(t / 22), s), xp: 180 },
  dama9: { nome: 'Dama de Companhia', mhp: 1040, atkF: 30, atkM: 215, defF: 32, defM: 70, vel: 13, ten: 10, des: 12, ps: 3, ia: 'longe', alcance: 5, mago: { cor: '#fff4c8', sig: 'Luz', sin: 'Âmbar' }, spr: (t, s) => damaArt9(Math.floor(t / 22), s), xp: 180 },
  escrivao9: { nome: 'Escrivão de Decretos', mhp: 980, atkF: 30, atkM: 205, defF: 30, defM: 68, vel: 12, ten: 10, des: 10, ps: 3, ia: 'longe', alcance: 5, mago: { cor: '#f0e8d0', sig: 'Sal', sin: 'Luz' }, spr: (t, s) => escrivaoArt9(Math.floor(t / 22), s), xp: 170 },
  mariposa9: { nome: 'Mariposa da Corte', mhp: 760, atkF: 120, atkM: 160, defF: 30, defM: 50, vel: 20, ten: 8, des: 22, ps: 6, ia: 'cao', cap: true, spr: (t, s) => mariposaCorteArt9(Math.floor(t / 6), s), manso: f => mariposaCorteArt9(f, ''), xp: 110 },
  camareira9: { nome: 'A Camareira-Mor', chefe: true, mhp: 6000, atkF: 150, atkM: 198, defF: 36, defM: 50, vel: 13, ten: 40, des: 12, ps: 3, ia: 'longe', alcance: 4, mago: { cor: '#c8a040', sig: 'Sal', sin: 'Sombra' }, spr: (t, s) => esc6m(camareiraArt9(Math.floor(t / 24), s), 2), xp: 900 },
  chanceler9: { nome: 'O Chanceler', chefe: true, mhp: 12500, atkF: 120, atkM: 235, defF: 50, defM: 80, vel: 12, ten: 45, des: 10, ps: 2, ia: 'longe', alcance: 5, mago: { cor: '#f0e8d0', sig: 'Sal', sin: 'Luz' }, spr: (t, s) => esc6m(chancelerArt(Math.floor(t / 30)), 2), xp: 950 },
  coracao9: { nome: 'O Coração de Auren', chefe: true, mhp: 17000, atkF: 205, atkM: 225, defF: 70, defM: 70, vel: 10, ten: 60, des: 4, ps: 0, ia: 'longe', alcance: 9, spr: (t, s) => esc6m(coracaoArt9(Math.floor(t / 12), s), 2), xp: 2000 },
  casca9: { nome: 'Casca de Âmbar', mhp: 1100, atkF: 170, atkM: 40, defF: 40, defM: 40, vel: 8, ten: 6, des: 2, ps: 2, ia: 'cao', spr: (t, s) => cascaArt9(Math.floor(t / 28), s), xp: 40 }
});
Object.assign(RES3, { guardaAmbar9: { fisico: 20, luz: 40, vao: -20 }, dama9: { luz: 50, sombra: -30, vao: -20 }, escrivao9: { luz: 30, brasa: -30 }, mariposa9: { luz: 60, brasa: -40, vento: -20 },
  camareira9: { sombra: 40, luz: 20, faisca: -30 }, chanceler9: { luz: 40, brasa: -30, mordida: -20 }, coracao9: { brasa: 80, luz: 80, geada: -20, vao: -30 }, casca9: { brasa: 50, luz: 50, geada: -30 } });
Object.assign(ESC3, { guardaAmbar9: 6, dama9: 2, escrivao9: 2, mariposa9: 1, camareira9: 9, chanceler9: 10, coracao9: 14, casca9: 2 });
Object.assign(FRAQ_FIS3, { guardaAmbar9: ['impacto'], dama9: ['corte'], escrivao9: ['corte', 'perfura'], mariposa9: ['corte'], camareira9: ['perfura'], chanceler9: ['mordida'], coracao9: ['impacto'], casca9: ['impacto'] });
Object.assign(XP3, { guardaAmbar9: 180, dama9: 180, escrivao9: 170, mariposa9: 110, camareira9: 900, chanceler9: 950, coracao9: 2000, casca9: 40 });
Object.assign(COBRE3, { guardaAmbar9: 24, dama9: 22, escrivao9: 20, mariposa9: 4, camareira9: 300, chanceler9: 600, coracao9: 0, casca9: 0 });
Object.assign(DROP3, { guardaAmbar9: [['frasco', 0.14]], dama9: [['tinta', 0.35]], escrivao9: [['tinta', 0.35]], camareira9: [['frasco', 2]], chanceler9: [['frasco', 2], ['tinta', 2]] });
ARMA3.mariposa9 = { nm: 'Pó de Veludo', min: 1, max: 2, forma: 'unico', pow: 0.8, mag: true };
Object.assign(MOVES3, {
  guardaAmbar9: [
    { nm: 'Alabarda', alc: [1, 2], reta: true, pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Varredura', alc: [1, 1], pow: 0.9, largo: true, def: { k: 'anel' }, st: ['caido', 1, 40], p: 2, rec: 2 },
    { nm: 'Em Nome da Luz', alc: [1, 2], pow: 1.6, def: { k: 'anel' }, prep: true, p: 1, rec: 3, quer: 'bau' }],
  dama9: [
    { nm: 'Leque de Luz', alc: [1, 5], pow: 0.65, tipo: 'luz', def: { k: 'desvio' }, st: ['azar', 1, 60], p: 3 },
    { nm: 'O Lustre', pag: 'Luz + Âmbar', alc: [2, 5], pow: 1.1, largo: true, tipo: 'luz', def: { k: 'anel' }, prep: true, stPrep: ['tonto', 1], p: 2, rec: 3 }],
  escrivao9: [
    { nm: 'Carimbo', alc: [1, 4], pow: 0.7, tipo: 'luz', def: { k: 'desvio' }, st: ['quebrado', 2, 50], p: 3 },
    { nm: 'Decreto: Proibido Andar', pag: 'Sal + Luz', alc: [2, 5], pow: 0.8, largo: true, tipo: 'luz', def: { k: 'anel' }, prep: true, stPrep: ['enraizado', 1], p: 2, rec: 3 }],
  mariposa9: [
    { nm: 'Pó de Veludo', alc: [1, 2], pow: 0.8, tipo: 'sombra', def: { k: 'desvio' }, st: ['tonto', 1, 30], p: 3 },
    { nm: 'Olhos nas Asas', alc: [1, 3], pow: 0.4, largo: true, def: { k: 'desvio' }, st: ['azar', 1, 60], p: 2, rec: 2 }],
  camareira9: [
    { nm: 'Molho de Chaves', alc: [1, 2], pow: 1.0, def: { k: 'seq', n: 4 }, st: ['quebrado', 1, 50], p: 3 },
    { nm: 'Trancar', alc: [1, 4], pow: 0.6, tipo: 'sombra', def: { k: 'agarrao' }, prende: true, st: ['selado', 1, 60], p: 2, rec: 3, quer: 'bau' },
    { nm: 'A Casa É Dela', pag: 'Sal + Sombra', alc: [1, 5], pow: 1.05, largo: true, tipo: 'sombra', def: { k: 'anel' }, prep: true, stPrep: ['fraco', 2], p: 2, rec: 3 }],
  chanceler9: [
    { nm: 'Sem Efeito', alc: [1, 5], pow: 0.8, tipo: 'luz', def: { k: 'desvio' }, apaga9: true, p: 3 },
    { nm: 'Decreto de Expulsão', pag: 'Sal + Luz', alc: [1, 5], pow: 1.15, largo: true, tipo: 'luz', def: { k: 'anel' }, prep: true, stPrep: ['lento', 2], p: 2, rec: 3 },
    { nm: 'Assinatura', alc: [1, 3], pow: 1.8, tipo: 'luz', def: { k: 'anel' }, prep: true, p: 1, rec: 4, quer: 'bau' }],
  coracao9: [
    { nm: 'Fornalha', alc: [1, 4], pow: 0.85, largo: true, tipo: 'brasa', def: { k: 'anel' }, st: ['queimando', 2, 50], p: 3 },
    { nm: 'Luz de Cem Invernos', pag: 'Âmbar + Âmbar', alc: [1, 9], pow: 1.1, largo: true, tipo: 'luz', def: { k: 'anel' }, prep: true, stPrep: ['azar', 1], p: 2, rec: 3 },
    { nm: 'Puxar Para Dentro', alc: [2, 9], pow: 0.9, tipo: 'luz', def: { k: 'agarrao' }, puxa: true, prende: true, st: ['fraco', 2, 100], p: 2, rec: 3, quer: 'bau' }],
  casca9: [
    { nm: 'Abraço de Âmbar', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, st: ['enraizado', 1, 40], p: 3 }]
});
Object.assign(PAPEL_CRIA3, { mariposa9: 'Come luz: apaga lanternas e deixa os inimigos com azar' });
Object.assign(TEC3, {
  c_veludo9: { quem: 'mariposa9', cria: true, nm: 'Pó de Veludo', ac: 2, pm: 0, rec: 0, alc: [1, 2], alvo: 'ini', d: 'x0,8 (mágico) e TONTO (35%).', run: async (u, o) => { await golpe(u, o, 0.8, true); if (o.hp > 0) aplicarEst3(o, 'tonto', 1, 35); } },
  c_comeLuz9: { quem: 'mariposa9', cria: true, nm: 'Comer a Luz', ac: 3, pm: 0, rec: 2, alvo: 'si', d: 'Apaga a lanterna mais perto (até 3) e os inimigos a até 3 ficam com AZAR.', run: async (u) => { apagaPerto9(u, 3); for (const q of AR.u) if (q.lado !== u.lado && q.hp > 0 && ad(q, u) <= 3) aplicarEst3(q, 'azar', 1, 80); } },
  c_noite9: { quem: 'mariposa9', cria: true, batiz: true, nm: 'Noite de Veludo', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADA: todas as luzes a até 4 apagam; os inimigos a até 4 ficam com AZAR e LENTOS (50%).', run: async (u) => { for (let i = 0; i < 4; i++) apagaPerto9(u, 4); for (const q of AR.u) if (q.lado !== u.lado && q.hp > 0 && ad(q, u) <= 4) { aplicarEst3(q, 'azar', 1, 100, true); aplicarEst3(q, 'lento', 1, 50); } } },
  apagar9: { quem: 'bau', lv: 1, nm: 'Apagar Lanterna', ac: 1, pm: 0, rec: 0, alvo: 'si', humanoTb: true, d: 'Engole a lanterna do lado: o claro em volta dela vira escuro. (No escuro: menos 30% de dano e nenhum alarme.)', run: async (u) => { if (!apagaPerto9(u, 1)) { falaArena('Nenhuma lanterna encostada.'); return; } } }
});
EQ3.chaveMestra9 = { nm: 'O Molho da Camareira', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { def: 10, mdef: 14, mhp: 80 }, fx: [], d: 'Cento e doze chaves. Uma delas abre o quarto onde ninguém entra. Ninguém sabe qual. +10 DEF, +14 RESIST, +80 PV.' };
EQ3.penaChanceler9 = { nm: 'A Pena do Chanceler', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mag: 18, spd: 1 }, fx: [], d: 'Assinou trezentos decretos em nome de quem nunca assina. +18 MAG, +1 VEL.' };
EQ3.cacoCoracao9 = { nm: 'Caco do Coração', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { atk: 16, mag: 16, mhp: 120 }, fx: [], d: 'Um caco de âmbar do Coração de Auren. Quente. Às vezes, se você encosta o ouvido, alguém dentro fala. +16 ATQ, +16 MAG, +120 PV.' };

// ---------- A LUZ QUE VÊ ----------
const pal9 = () => AR && AR.pele9 === 'palacio';
function lanternas9() { const L = []; if (!AR) return L; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (AR.m[y][x].t === 'arvore') L.push([x, y]); return L; }
function aceso9(x, y) { return lanternas9().some(([a, b]) => Math.abs(a - x) + Math.abs(b - y) <= 2); }
function apagaPerto9(u, r) { const L = lanternas9().filter(([a, b]) => Math.abs(a - u.x) + Math.abs(b - u.y) <= r).sort((p, q) => (Math.abs(p[0] - u.x) + Math.abs(p[1] - u.y)) - (Math.abs(q[0] - u.x) + Math.abs(q[1] - u.y)));
  if (!L.length) return false; const [x, y] = L[0]; AR.m[y][x].t = 'pedra'; AR.m[y][x].apagada9 = true; poeira3(cx3(x), pyc(x, y) - 20, 10, '#2a2a30', { v: 0.6 }); sfx('door'); falaArena(u.id === 'bau' ? 'O baú engole a lanterna. O canto fica escuro.' : 'A luz some.'); return true; }
{ const _a3P9 = arena3; arena3 = function (cfg) { const p = _a3P9.apply(this, arguments);
  if (AR) { AR.pele9 = cfg.palacio9 ? 'palacio' : cfg.fornalha9 ? 'fornalha' : null;
    if (AR.pele9) { AR.pele7 = AR.pele8 = null; for (const L of AR.m) for (const c of L) { if (c.t === 'grama' || c.t === 'agua') c.t = 'terra'; c.flor = false; c.h = 0; } }
    if (AR.pele9 === 'palacio') { AR.alarme9 = 0; for (const L of AR.m) for (const c of L) if (c.t === 'arvore' && Math.random() < 0.25) c.t = 'terra';
      const n0 = lanternas9().length; if (n0 < 4) for (let i = 0; i < 6; i++) { const x = 2 + Math.floor(Math.random() * (COLS - 4)), y = 1 + Math.floor(Math.random() * (ROWS - 2)); if (!unidadeEm(x, y) && AR.m[y][x].t === 'terra') AR.m[y][x].t = 'arvore'; } }
    if (AR.pele9 === 'fornalha') for (const L of AR.m) for (const c of L) if (c.t === 'arvore') c.t = 'pedra';
  }
  return p; }; }
{ const _nr9 = novaRodada; novaRodada = function () {
  if (pal9() && AR.rodada >= 1 && !AR.fimFeito) { const b = AR.u.find(u => u.id === 'bau' && u.hp > 0);
    if (b && aceso9(b.x, b.y) && AR.alarme9 < 3) { AR.alarme9++; const [x, y] = livrePerto3(COLS - 2, clamp(b.y + (AR.alarme9 % 2 ? 2 : -2), 0, ROWS - 1)); const e = novaUnidade(Object.assign({ id: 'guardaAmbar9' }, INIM3.guardaAmbar9), 'e', x, y); AR.u.push(e);
      falaArena('ALARME ' + AR.alarme9 + '/3: a lanterna viu o baú. Um Guarda de Âmbar chega.'); sfx('cancel'); shake(4); }
    if (!G.flags.tutLuz9) { G.flags.tutLuz9 = true; falaMoca6('A LUZ QUE VÊ: as lanternas veem até 2 casas. Se você começar a rodada no claro, toca o ALARME e vem um guarda. No escuro, você leva 30% menos. Técnica nova: APAGAR LANTERNA.', 'luz9', 9999); } }
  if (AR && AR.u && AR.u.some(u => u.id === 'coracao9' && u.hp > 0) && AR.rodada >= 1 && !AR.fimFeito) { const c = AR.u.find(u => u.id === 'coracao9'), vivas = AR.u.filter(u => u.id === 'casca9' && u.hp > 0).length;
    if ((AR.rodada + 1) % 3 === 0 && vivas < 2) { const [x, y] = livrePerto3(c.x - 2, clamp(c.y + (AR.rodada % 2 ? 2 : -2), 0, ROWS - 1)); AR.u.push(novaUnidade(Object.assign({ id: 'casca9' }, INIM3.casca9), 'e', x, y)); falaArena('O Coração CHAMA O LOTE (a cada 3 rodadas): uma casca de âmbar sai da fornalha.'); }
    if (!AR.vidro9 && c.hp < c.mhp * 0.5) { AR.vidro9 = true; falaArena('O VIDRO DO CORAÇÃO RACHA. Lá dentro, os rostos olham para fora.'); falaMoca6('O vidro abriu: agora o Vão dói o DOBRO nele. — E os rostos... não. Depois. Bate.', 'vidro9', 9999); } }
  return _nr9.apply(this, arguments);
}; }
{ const _dn9 = dano; dano = function (u, v, cor, o = {}) {
  if (u && u.id === 'bau' && pal9() && v > 0 && !aceso9(u.x, u.y)) v = Math.round(v * 0.7);
  if (u && u.id === 'coracao9' && AR && AR.vidro9 && v > 0 && TIPO3 === 'vao') v = Math.round(v * 2);
  const antes = u ? u.hp : 0, r = _dn9.call(this, u, v, cor, o);
  if (u && u.id === 'casca9' && antes > 0 && u.hp <= 0 && AR) { const c = AR.u.find(q => q.id === 'coracao9' && q.hp > 0);
    for (const q of AR.u) if (q.lado === 'p' && q.hp > 0 && ad(q, u) <= 1) { const d = Math.round(q.mhp * 0.05); q.hp = Math.max(1, q.hp - d); num(q, '-' + d, '#ffb040'); }
    if (c && ad(c, u) <= 3) { const h = Math.round(c.mhp * 0.02); c.hp = Math.min(c.mhp, c.hp + h); num(c, '+' + h, '#ffd070'); }
    poeira3(cxu(u), cyu(u) - 10, 14, '#e8a040', { v: 1.4 }); }
  return r; }; }
// o "Sem Efeito" do Chanceler apaga os efeitos bons do alvo
{ const _um9 = usarMove3; usarMove3 = async function (e, M, o) { const r = await _um9.apply(this, arguments); if (M && M.apaga9 && o && o.hp > 0) { for (const s of ['vela', 'grito', 'seiva', 'regen', 'esquiva', 'guarda']) if (o.st && o.st[s]) delete o.st[s]; num(o, 'SEM EFEITO', '#f0e8d0'); } return r; }; }
{ const _td9 = tecsDe3; tecsDe3 = function (u) { const L = _td9.apply(this, arguments); const R = L.filter(k => k !== 'apagar9'); return u && u.id === 'bau' && pal9() ? R.concat(['apagar9']) : R; }; }
// desenho: o claro e o escuro; as lanternas; o mármore
{ const _dr9 = drawArena3; drawArena3 = function () { const r = _dr9.apply(this, arguments); if (!pal9()) return r;
  const L = lanternas9(); for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const on = L.some(([a, b]) => Math.abs(a - x) + Math.abs(b - y) <= 2); bx.fillStyle = on ? 'rgba(255,236,170,0.10)' : 'rgba(10,8,30,0.22)'; bx.fillRect(GX + x * CEL, GY + y * CEL, CEL, CEL); }
  box(6, H - 22, 78, 14, { fill: 'rgba(20,16,10,0.85)', edge: AR.alarme9 ? '#ff8a5a' : '#c8a060' }); txt('ALARME ' + AR.alarme9 + '/3', 45, H - 20, { align: 'center', col: AR.alarme9 ? '#ffb090' : '#f0e0b0' });
  return r; }; }
{ const _tt9 = tileTopo; tileTopo = function (t, v, f) { const P9 = AR && AR.pele9; if (!P9 || !['grama', 'terra', 'pedra', 'arvore'].includes(t)) return _tt9.apply(this, arguments); if (t === 'pedra' || t === 'arvore') { t = 'terra'; }
  const k = 'tt9' + P9 + t + v; if (T3C[k]) return T3C[k]; const P = new Pix(CEL, CEL);
  if (P9 === 'palacio') { const R = ramp('#d8d0c0'); for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) { const borda = x === 0 || y === 0, veio = (x * 2 + y * 3 + v * 5) % 29 === 0; P.p(x, y, borda ? R[1] : veio ? '#b0a080' : P.tone(R, ((x >> 3) + (y >> 3)) % 2 ? 0.55 : 0.42, x, y)); } }
  else { const R = ramp('#4a3020'); for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) { const brasa = (x * 5 + y * 7 + v * 3) % 37 === 0; P.p(x, y, brasa ? '#ffa040' : P.tone(R, 0.42 + ((hash(x, y, v + 95) % 5) - 2) * 0.04, x, y)); } }
  return T3C[k] = P.canvas(); }; }
{ const _pa9 = pedraArt; pedraArt = function (v) { const P9 = AR && AR.pele9; if (!P9) return _pa9.apply(this, arguments);
  return memo3('pd9' + P9 + v, () => { const P = new Pix(16, 26);
    if (P9 === 'palacio') { P.rect(4, 4, 8, 20, '#e8e4dc'); P.rect(3, 2, 10, 3, '#c8c0b0'); P.rect(3, 22, 10, 3, '#c8c0b0'); P.rect(5, 4, 1, 18, '#f8f4ec'); return P.outline().canvas(); }   // coluna (ou lanterna apagada)
    P.ball(8, 18, 7, 7, ramp('#c87a28'), { amb: 0.5 }); P.p(6, 16, '#5a2a10'); P.p(9, 16, '#5a2a10'); return P.outline().canvas(); }); }; }   // bloco de âmbar com um rosto
{ const _ar9 = arvoreArena3; arvoreArena3 = function (x, y, t, i, q) { const P9 = AR && AR.pele9; if (!P9) return _ar9.apply(this, arguments); const X = Math.round(x), Y = Math.round(y);
  bx.fillStyle = '#c8a040'; bx.fillRect(X - 1, Y - 30, 3, 30); bx.fillRect(X - 4, Y - 2, 9, 2); bx.fillStyle = '#3a3a40'; bx.fillRect(X - 4, Y - 38, 9, 9); bx.fillStyle = '#fffcf0'; bx.fillRect(X - 3, Y - 37, 7, 7); bx.fillStyle = '#2a2a2a'; bx.fillRect(X, Y - 34, 1, 1);   // a lanterna tem um olho
  luz3(x, y - 34, 34, '#fff4d8', 0.3); }; }
{ const _fa9 = fundoArena3; fundoArena3 = function (t) { const P9 = AR && AR.pele9; if (!P9) return _fa9.apply(this, arguments);
  if (P9 === 'palacio') { bx.fillStyle = '#e8e0d0'; bx.fillRect(0, 0, W, GY + 20); for (let x = 0; x < W; x += 40) { bx.fillStyle = '#d0c8b4'; bx.fillRect(x + 4, 0, 10, GY + 20); bx.fillStyle = '#6a5a4a'; bx.fillRect(x + 20, 10, 14, 18); bx.fillStyle = '#c8a060'; bx.strokeStyle = '#c8a060'; bx.strokeRect(x + 19.5, 9.5, 15, 19); } bx.fillStyle = '#b8ac94'; bx.fillRect(0, GY + 8, W, H); return; }
  const g = bx.createLinearGradient(0, 0, 0, GY + 20); g.addColorStop(0, '#1a0e08'); g.addColorStop(1, '#6a3810'); bx.fillStyle = g; bx.fillRect(0, 0, W, GY + 20);
  for (let i = 0; i < 6; i++) { const x = (i * 71 + 20) % W; luz3(x, GY - 10, 40, '#ff9030', 0.2 + Math.sin(t / 8 + i) * 0.05); } bx.fillStyle = '#2a1a10'; bx.fillRect(0, GY + 8, W, H); }; }
