// ================= CAPÍTULO 6, PARTE 2 — FUNDO-DE-FORJA, AS FORJAS FRIAS (e O DESTINO DO ACENDEDOR-MOR)
// Pedido do usuário: "pode seguir para o próximo capítulo, e lembre-se de mostrar o acendedor mor e seu destino, da forma
// que quiser, afinal, ele era um personagem 'bom' que foi usado de forma trágica".
// - ABERTURA (depois do voto da Santa): a estrada da montanha no 31; FUNDO-DE-FORJA: salão escavado, forjas do tamanho de
//   casas quase apagadas, anões jovens de cabelo BRANCO (ECO do segredo, nunca explicar). O MARTELO (Mestre Durgo) não
//   recebe ninguém: "aqui se paga em ano".
// - MECÂNICA NOVA: O FRIO DO FUNDO (arena 'forja'): BRASEIROS de ferro no mapa; no começo de cada rodada, quem do grupo não
//   está a até 2 casas de um braseiro ACESO sente o frio (-4% da vida e pode ficar LENTO). Página de BRASA (ou fusão com
//   brasa) acende braseiro apagado na área. Os bichos do frio não sentem frio.
// - A ROTA "AS GALERIAS FRIAS" (mesmo mapa de caminhos da Costa): galerias, a menina de cabelo branco (Hilda, 19 anos),
//   foles, bigorna esquecida, os CANOS DE ÂMBAR que sobem a montanha, salão das bigornas (elite), O FUNDIDOR CINZA
//   (mini-chefe, o vigia de capa cinza daqui), e A FORJA-MÃE (chefe).
// - O ACENDEDOR-MOR (chefe): o Vesper, muito mais velho. A LANTERNA dele está ACESA de novo, com o calor das forjas e os
//   anos dos anões, e ela segura ele de pé. Ele não quer lutar: "Bate na LANTERNA, menino. Não em mim." A LANTERNA ACESA
//   (unidade presa ao lado dele) apaga um braseiro por rodada e cura o Vesper; fraca a GEADA e MORDIDA, e a BRASA
//   alimenta ela. Ele RENDE a 35%.
// - O DESTINO: ele abre a lanterna com as próprias mãos e devolve tudo para a Forja-Mãe (os cabelos dos anões escurecem).
//   A lanterna era o que segurava ele. Ele pede que alguém escreva o nome dele onde ninguém risque. ESCOLHA (G.flags.c6Vesper):
//   'nome' (a moça registra: "Ninguém risca o que eu guardo"), 'cadeira' (o baú promete escrever o nome dele ao lado na
//   oitava cadeira), 'cantiga' (a Lume canta). Ele morre em paz, no escuro, "com gente dentro". O baú guarda a LANTERNA VAZIA.
//   Cartão: em Auren, à meia-noite, ninguém risca a oitava cadeira; no alto do palácio uma luz pisca uma vez.
// - O VOTO DO MARTELO: Durgo cobra UM ANO. Pagar (a Tampa do Martelo) / pedir pelo feito (Persuasão CD 15) / recusar.
// - A CONFISSÃO DA MOÇA (de noite, na Forja-Mãe acesa): ela escolheu o corpo dele; mostra as lembranças guardadas.
// - Depois: Fundo-de-Forja no mapa do Vão; a lanterna vai para o vale (o Osvaldo acende toda noite).

// ---------- arte ----------
function bgForja6(t, quente) {
  const g = bx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#120c10'); g.addColorStop(1, quente ? '#3a1a10' : '#1a1a24'); bx.fillStyle = g; bx.fillRect(0, 0, W, H);
  // paredes de rocha escavada, com veios
  bx.fillStyle = '#241c22'; for (let i = 0; i < 14; i++) { const x = (i * 47) % (W + 40) - 20; bx.beginPath(); bx.moveTo(x, 0); bx.lineTo(x + 30, 0); bx.lineTo(x + 18 + (i % 3) * 6, 70 + (i % 4) * 8); bx.lineTo(x - 6, 60); bx.fill(); }
  bx.fillStyle = quente ? 'rgba(255,140,60,0.35)' : 'rgba(120,140,170,0.18)'; for (let i = 0; i < 18; i++) bx.fillRect(hash(i, 3, 9) % W, 10 + hash(i, 4, 9) % 80, 6 + (i % 4) * 3, 1);
  // as três FORJAS do tamanho de casa (bocas em arco)
  for (let i = 0; i < 3; i++) { const cx = W * (0.2 + i * 0.3), y = 150, w = 54, h = 62;
    bx.fillStyle = '#3a2e2a'; bx.fillRect(cx - w / 2 - 6, y - h - 8, w + 12, h + 8); bx.fillStyle = '#4a3a34'; for (let r = 0; r < h; r += 8) bx.fillRect(cx - w / 2 - 6, y - h - 8 + r, w + 12, 1);
    const fogo = quente ? 1 : 0.25 + 0.05 * Math.sin(t / 30 + i);
    bx.fillStyle = '#0a0608'; bx.beginPath(); bx.moveTo(cx - w / 2 + 6, y); bx.lineTo(cx - w / 2 + 6, y - h + 22); bx.quadraticCurveTo(cx, y - h - 6, cx + w / 2 - 6, y - h + 22); bx.lineTo(cx + w / 2 - 6, y); bx.fill();
    const gg = bx.createRadialGradient(cx, y - 10, 2, cx, y - 10, 34); gg.addColorStop(0, quente ? '#fff0a0' : '#c87a4a'); gg.addColorStop(0.4, quente ? '#ff8a30' : '#6a3a2a'); gg.addColorStop(1, 'rgba(0,0,0,0)');
    bx.globalAlpha = fogo; bx.fillStyle = gg; bx.fillRect(cx - 34, y - 46, 68, 46); bx.globalAlpha = 1;
    if (quente && t % 4 === 0) poeira3(cx + rand(-10, 10), y - 16, 1, '#ffb040', { g: -0.05, v: 0.4, life: 40 });
    luz3(cx, y - 14, quente ? 60 : 26, quente ? '#ff9a40' : '#7a8ab0', quente ? 0.35 : 0.12); }
  // correntes penduradas e a bigorna
  for (let i = 0; i < 6; i++) { const x = 20 + i * (W - 40) / 5; bx.fillStyle = '#4a4a52'; for (let y = 0; y < 30 + (i % 3) * 14; y += 4) bx.fillRect(x + (y % 8 ? 0 : 1), y, 2, 3); }
  bx.fillStyle = '#2a2228'; bx.fillRect(0, 150, W, H - 150); bx.fillStyle = '#342a2e'; for (let y = 156; y < H; y += 10) for (let x = ((y / 10) % 2) * 12; x < W; x += 24) bx.fillRect(x, y, 22, 8);
  if (!quente) { bx.fillStyle = 'rgba(160,190,230,0.06)'; bx.fillRect(0, 0, W, H); }
  vinheta3(0.45);
}
function bgForjaRota6(t) {   // o mapa das Galerias Frias (pergaminho)
  bx.fillStyle = '#d8cbb0'; bx.fillRect(0, 0, W, H);
  bx.fillStyle = '#b8a888'; for (let i = 0; i < 26; i++) { const x = hash(i, 1, 5) % W, y = hash(i, 2, 5) % H; bx.beginPath(); bx.moveTo(x, y); bx.lineTo(x + 14, y - 10); bx.lineTo(x + 28, y); bx.fill(); }
  bx.strokeStyle = 'rgba(200,120,40,0.5)'; bx.lineWidth = 2; bx.beginPath(); bx.moveTo(W * 0.93, H * 0.66); bx.lineTo(W * 0.98, 10); bx.stroke(); bx.lineWidth = 1;   // o cano de âmbar subindo
  bx.strokeStyle = '#6a4a2a'; bx.strokeRect(2.5, 2.5, W - 5, H - 5);
}
function brasaFriaArt6(f, est) {   // BRASA FRIA: um carvão apagado com uma chama azul-cinza que treme; olhinhos de cinza
  const k = 'bfr6' + (f % 3) + est; if (A3[k]) return A3[k];
  const P = new Pix(20, 24), b = f % 3, C = ramp('#8aa0c0');
  P.poly([[3, 20], [5, 8 - b], [10, 1 + b], [15, 7 + b], [17, 20]], C[2]); P.poly([[6, 19], [8, 10], [10, 5 + b], [12, 10], [14, 19]], C[3]); P.poly([[8, 18], [10, 11], [12, 18]], '#e8f0ff');
  P.ball(10, 20, 6, 3, ramp('#3a3438')); P.p(7, 20, '#c86a3a'); P.p(13, 21, '#c86a3a');
  P.rect(7, 13, 2, 2, '#1a1a24'); P.rect(11, 13, 2, 2, '#1a1a24'); if (est === 'atk') P.line(8, 17, 12, 17, '#1a1a24');
  return A3[k] = P.outline().canvas();
}
function golemEscoriaArt6(f, est) {   // GOLEM DE ESCÓRIA: pedra de refugo de forja, rachaduras que eram laranja e agora estão cinza-azuladas
  const k = 'gol6' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(32, 36), b = f % 2, C = ramp('#5a5058'), a = est === 'atk' ? -4 : 0;
  P.rect(9, 28, 5, 8, C[1]); P.rect(18, 28, 5, 8, C[1]);
  P.ball(16, 18, 11, 11, C, { amb: 0.35 }); P.ball(16, 6 + b, 6, 5, C);
  P.ball(4, 16 + a, 4, 6, C); P.ball(28, 16 + b, 4, 6, C);
  for (const [x0, y0, x1, y1] of [[10, 12, 14, 20], [14, 20, 12, 26], [20, 14, 23, 22], [16, 9, 18, 14]]) P.line(x0, y0, x1, y1, est === 'atk' ? '#ff8a40' : '#7a9ab8');
  P.rect(13, 5 + b, 2, 2, '#ffb060'); P.rect(18, 5 + b, 2, 2, '#ffb060');
  return A3[k] = P.outline().canvas();
}
function foleFrioArt6(f, est) {   // FOLE FRIO: um fole de couro de forja que criou asas de morcego e sopra geada
  const k = 'fol6' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(32, 20), b = f % 2, C = ramp('#7a5a3a');
  if (b) { P.poly([[10, 9], [1, 2], [4, 10], [0, 14], [11, 12]], '#4a3a3a'); P.poly([[22, 9], [31, 2], [28, 10], [32, 14], [21, 12]], '#4a3a3a'); }
  else { P.poly([[10, 10], [0, 16], [11, 13]], '#4a3a3a'); P.poly([[22, 10], [32, 16], [21, 13]], '#4a3a3a'); }
  P.poly([[10, 5], [22, 5], [24, 15], [8, 15]], C[2]); for (let i = 0; i < 3; i++) P.line(10, 7 + i * 3, 22, 7 + i * 3, C[1]);
  P.rect(14, 15, 4, 4, '#8a8a92'); P.rect(15, 18, 2, 2, '#c8e8ff');   // o bico
  P.rect(12, 7, 2, 2, '#c8f0ff'); P.rect(18, 7, 2, 2, '#c8f0ff');
  if (est === 'atk') for (let i = 0; i < 4; i++) P.p(14 + i, 19 + (i % 2), '#e8ffff');
  return A3[k] = P.outline().canvas();
}
function fundidorArt6(f, est) {   // O FUNDIDOR CINZA: vigia de capa cinza que não reflete luz, máscara lisa, martelo de ÂMBAR
  const k = 'fun6' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(36, 50), b = f % 2, C = ramp('#6a6a72'), a = est === 'atk' ? -8 : 0;
  P.rect(12, 42, 4, 8, '#2a2a30'); P.rect(20, 42, 4, 8, '#2a2a30');
  P.poly([[6, 44], [9, 14 + b], [27, 14 + b], [30, 44]], C[1]); P.poly([[9, 14 + b], [18, 10 + b], [27, 14 + b], [26, 42], [10, 42]], C[2]);
  P.ball(18, 8 + b, 6, 6, ramp('#d8d8dc'), { amb: 0.2 }); P.rect(14, 7 + b, 3, 1, '#1a1a20'); P.rect(19, 7 + b, 3, 1, '#1a1a20');
  P.poly([[11, 6 + b], [18, 0 + b], [25, 6 + b], [25, 10 + b], [11, 10 + b]], C[1]);
  P.line(28, 22 + a, 33, 10 + a, '#5a4a3a'); P.rect(29, 4 + a, 7, 7, '#c88a20'); P.rect(30, 5 + a, 5, 5, '#ffc040'); P.p(31, 6 + a, '#fff0a0');   // o martelo de âmbar
  return A3[k] = P.outline().canvas();
}
function vesperLuz6(f, est) {   // O ACENDEDOR-MOR, agora: mais velho ainda, cabelo branco, a LANTERNA ACESA presa na mão (veios de âmbar subindo pelo braço)
  const k = 'vsl6' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(26, 48), b = f % 2, C = ramp('#2a3048'), a = est === 'atk' ? -6 : 0;
  P.rect(8, 40, 3, 8, '#1a1a22'); P.rect(13, 40, 3, 8, '#1a1a22');
  P.poly([[5, 42], [7, 15 + b], [17, 15 + b], [19, 42]], C[2]); P.line(12, 16, 12, 41, C[1]); for (let i = 0; i < 4; i++) P.p(13, 19 + i * 5, '#6a5a3a');
  P.ball(12, 9 + b, 5, 6, ramp('#d0b8a8'), { amb: 0.35 }); P.rect(7, 3 + b, 10, 4, '#eeeef2'); P.p(6, 7 + b, '#eeeef2'); P.p(17, 7 + b, '#eeeef2');
  P.p(10, 9 + b, '#2a2a3a'); P.p(14, 9 + b, '#2a2a3a'); P.line(9, 11 + b, 10, 11 + b, '#9a8070'); P.line(14, 11 + b, 15, 11 + b, '#9a8070'); P.line(10, 13 + b, 14, 13 + b, '#8a6a5a');
  for (let i = 0; i < 5; i++) P.p(17 + (i % 2), 18 + i * 2, '#ffb040');   // veios de âmbar no braço
  P.rect(19, 22 + a, 1, 6, '#5a5a66'); P.rect(17, 28 + a, 7, 8, '#3a3a44'); P.rect(18, 29 + a, 5, 6, '#ffc040'); P.rect(19, 30 + a, 3, 3, '#fff4c0');   // lanterna ACESA
  return A3[k] = P.outline().canvas();
}
function vesperBoss6(f, est) { return esc6m(vesperLuz6(f, est), 2); }
function lanternaAcesaArt6(f) {   // A LANTERNA ACESA (unidade presa ao lado dele): flutua numa corrente; a chama tem um formato de OLHO
  const k = 'lan6' + (f % 4); if (A3[k]) return A3[k];
  const P = new Pix(22, 34), b = f % 4;
  P.line(11, 0, 11, 6, '#5a5a66'); P.rect(6, 6, 10, 3, '#3a3a44'); P.rect(5, 26, 12, 3, '#3a3a44');
  P.rect(6, 9, 10, 17, 'rgba(255,220,140,0.35)'); P.rect(5, 9, 1, 17, '#3a3a44'); P.rect(16, 9, 1, 17, '#3a3a44');
  P.ball(11, 18, 4, 5 + (b % 2), ramp('#ffb030')); P.ball(11, 18, 2, 3, ramp('#fff4c0')); P.rect(10, 17, 3, 2, '#2a1a10'); P.p(11, 17, '#ffffff');   // a chama-olho
  for (let i = 0; i < 3; i++) P.p(4 - (b + i) % 3, 12 + i * 5, '#ffd060');
  return A3[k] = P.outline().canvas();
}
const DURGO6 = { k: 'durgo6', pele: '#c8906a', cab: '#2a1a14', corte: 'curto', barba: 'longa', roupa: '#5a2a1a', avental: '#8a5a3a' };
const HILDA6 = { k: 'hilda6', pele: '#e0b090', cab: '#f0f0f4', corte: 'tranca', roupa: '#4a5a3a', saia: true, mini: true };
const ANAO6 = i => ({ k: 'anao6' + i, pele: ['#c8906a', '#d8a078', '#b8805a'][i % 3], cab: '#eeeef2', corte: 'curto', barba: i % 2 ? 'longa' : '', roupa: ['#3a4a5a', '#5a3a2a', '#4a4a3a'][i % 3], avental: '#6a4a2a', mini: true });
WHO.durgo6 = { name: () => 'Mestre Durgo, o Martelo', portrait: () => retrato5(DURGO6), voice: () => sfx('blipLow', 110), col: '#ffd8a8', edge: '#7a3a1a' };
WHO.hilda6 = { name: () => 'Hilda', portrait: () => retrato5(HILDA6), voice: () => sfx('blipTri', 520), col: '#e8f0ff' };
WHO.fundidor6 = { name: () => 'O Fundidor Cinza', portrait: () => retratoDe3('fun6', () => fundidorArt6(0, ''), 9, 4), voice: () => sfx('blipLow', 120), col: '#c8c8d0', edge: '#5a5a62' };
const atorAnao6 = (D, x, y, ativ) => ({ x, y, img: t => grande5(pessoa5(D, Math.floor(t / 30), 'f', ativ)) });

// ---------- inimigos ----------
Object.assign(INIM3, {
  brasaFria: { nome: 'Brasa Fria', mhp: 640, atkF: 70, atkM: 126, defF: 40, defM: 56, vel: 14, ten: 10, des: 14, ps: 4, ia: 'longe', alcance: 3, spr: (t, s) => brasaFriaArt6(Math.floor(t / 10), s), xp: 120, frio6: true },
  golemEscoria: { nome: 'Golem de Escória', mhp: 1250, atkF: 138, atkM: 20, defF: 96, defM: 30, vel: 7, ten: 30, des: 6, ps: 2, ia: 'cao', efeito: ['quebrado', 2, 35], spr: (t, s) => golemEscoriaArt6(Math.floor(t / 26), s), xp: 170, frio6: true },
  foleFrio: { nome: 'Fole Frio', mhp: 560, atkF: 112, atkM: 60, defF: 30, defM: 30, vel: 19, ten: 8, des: 18, ps: 6, ia: 'cao', spr: (t, s) => foleFrioArt6(Math.floor(t / 7), s), xp: 90, frio6: true },
  fundidor: { nome: 'O Fundidor Cinza', chefe: true, mhp: 6000, atkF: 146, atkM: 120, defF: 60, defM: 50, vel: 12, ten: 30, des: 12, ps: 3, ia: 'cao', spr: (t, s) => fundidorArt6(Math.floor(t / 22), s), xp: 600, frio6: true },
  vesper6: { nome: 'O Acendedor-Mor', chefe: true, mhp: 10500, atkF: 120, atkM: 150, defF: 48, defM: 64, vel: 13, ten: 40, des: 14, ps: 2, ia: 'longe', alcance: 4, spr: (t, s) => vesperBoss6(Math.floor(t / 24), s), xp: 1000, frio6: true },
  lanterna6: { nome: 'A Lanterna Acesa', chefe: true, mhp: 1900, atkF: 10, atkM: 130, defF: 60, defM: 40, vel: 9, ten: 99, des: 6, ps: 0, ia: 'longe', alcance: 9, spr: (t, s) => lanternaAcesaArt6(Math.floor(t / 8)), xp: 250, frio6: true }
});
Object.assign(RES3, { brasaFria: { brasa: -40, geada: 40, fisico: 10 }, golemEscoria: { fisico: 35, faisca: -30, geada: -20 }, foleFrio: { brasa: -30, geada: 50 }, fundidor: { luz: 30, vao: 20, geada: -20 }, vesper6: { luz: 40, brasa: 20, vao: -20 }, lanterna6: { fisico: 40, geada: -50, vao: -25, brasa: 60, luz: 50 } });
Object.assign(ESC3, { brasaFria: 4, golemEscoria: 6, foleFrio: 3, fundidor: 8, vesper6: 10, lanterna6: 6 });
Object.assign(FRAQ_FIS3, { brasaFria: [], golemEscoria: ['perfura'], foleFrio: ['corte'], fundidor: ['perfura'], vesper6: ['corte'], lanterna6: ['mordida'] });
Object.assign(XP3, { brasaFria: 120, golemEscoria: 170, foleFrio: 90, fundidor: 600, vesper6: 1000, lanterna6: 250 });
Object.assign(COBRE3, { brasaFria: 12, golemEscoria: 20, foleFrio: 8, fundidor: 140, vesper6: 0, lanterna6: 0 });
Object.assign(DROP3, { brasaFria: [['tinta', 0.25]], golemEscoria: [['frasco', 0.18]], foleFrio: [['pluma', 0.12]], fundidor: [['frasco', 1], ['tinta', 1], ['pluma', 1]] });
Object.assign(ARMA3, { golemEscoria: { nm: 'Punho de Escória', min: 1, max: 1, forma: 'unico', pow: 1.05 }, foleFrio: { nm: 'Rasante', min: 1, max: 2, forma: 'unico', pow: 0.9 } });
Object.assign(MOVES3, {
  brasaFria: [
    { nm: 'Toque Frio', alc: [1, 3], pow: 0.8, tipo: 'geada', def: { k: 'desvio' }, st: ['lento', 1, 45], p: 3 },
    { nm: 'Sopro de Cinza', alc: [1, 3], pow: 0.5, largo: true, def: { k: 'desvio' }, st: ['tonto', 1, 35], p: 2, rec: 2 }],
  golemEscoria: [
    { nm: 'Punho de Escória', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Desabar', alc: [1, 2], pow: 0.7, largo: true, def: { k: 'anel' }, st: ['caido', 1, 45], p: 2, rec: 2 },
    { nm: 'Escória Fria', alc: [1, 1], pow: 0.5, hits: 2, def: { k: 'seq', n: 3 }, st: ['quebrado', 2, 40], p: 2, rec: 2 }],
  foleFrio: [
    { nm: 'Rasante', alc: [1, 2], pow: 0.9, def: { k: 'anel' }, p: 3 },
    { nm: 'Sopro de Geada', alc: [1, 3], reta: true, pow: 0.6, largo: true, tipo: 'geada', def: { k: 'desvio' }, st: ['lento', 2, 55], p: 2, rec: 2 }],
  fundidor: [
    { nm: 'Martelo de Âmbar', alc: [1, 1], pow: 1.15, def: { k: 'anel' }, st: ['quebrado', 2, 40], p: 3 },
    { nm: 'Bater a Bigorna', alc: [1, 3], pow: 0.6, largo: true, def: { k: 'anel' }, st: ['tonto', 1, 40], p: 2, rec: 2 },
    { nm: 'Corrente de Forja', alc: [2, 4], pow: 0.5, def: { k: 'agarrao' }, st: ['lento', 2, 100], prende: true, p: 2, rec: 2, quer: 'bau' },
    { nm: 'Esfriar o Fundo', alc: [1, 5], pow: 1.6, largo: true, tipo: 'geada', def: { k: 'anel' }, st: ['lento', 2, 70], prep: true, p: 2, rec: 3 }],
  vesper6: [
    { nm: 'Anotação', alc: [1, 4], pow: 0.8, tipo: 'luz', def: { k: 'desvio' }, st: ['revelado', 2, 100], p: 3 },
    { nm: 'Contabilidade', alc: [1, 4], pow: 0.45, hits: 3, tipo: 'luz', def: { k: 'seq', n: 4 }, p: 2, rec: 2 },
    { nm: 'Luz de Cem Invernos', alc: [1, 6], pow: 1.7, largo: true, tipo: 'luz', def: { k: 'anel' }, st: ['tonto', 1, 50], prep: true, p: 2, rec: 3 }],
  lanterna6: [
    { nm: 'Puxar os Anos', alc: [1, 9], pow: 0.4, largo: true, tipo: 'luz', def: { k: 'desvio' }, st: ['fraco', 1, 40], p: 3, rec: 2 }]
});

// ---------- a arena da FORJA: basalto, braseiros, o frio do fundo ----------
const brasOk6 = c => c && c.bras6;
{ const _a3F = arena3; arena3 = function (cfg) { const p = _a3F.apply(this, arguments);
  if (AR) { AR.forja6 = !!cfg.forja;
    if (cfg.forja) {
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const c = AR.m[y][x]; if (c.t === 'grama' || c.t === 'agua' || c.t === 'queimada') c.t = 'terra'; if (c.t === 'arvore') c.t = 'pedra'; }
      // os BRASEIROS: 4 a 5, no meio do mapa (casas livres), metade acesos
      const L = []; for (let y = 1; y < ROWS - 1; y++) for (let x = 2; x < COLS - 2; x++) if (AR.m[y][x].t === 'terra' && !unidadeEm(x, y) && x % 3 === 1 && (y + x) % 2 === 0) L.push([x, y]);
      L.sort((a, b) => hash(a[0], a[1], cfg.seed || 7) % 97 - hash(b[0], b[1], cfg.seed || 7) % 97);
      L.slice(0, 5).forEach(([x, y], i) => { const c = AR.m[y][x]; c.t = 'pedra'; c.bras6 = i % 2 === 0 ? 'aceso' : 'apagado'; });
      // o chefe: o Vesper no fundo, a lanterna presa ao lado
      const vs = AR.u.find(u => u.id === 'vesper6'), ln = AR.u.find(u => u.id === 'lanterna6');
      if (vs) { const mid = Math.floor(ROWS / 2); for (const [dx, dy] of [[0, 0], [-2, 1], [-1, 0], [0, 1], [-2, 0]]) { const c = AR.m[mid + dy] && AR.m[mid + dy][COLS - 3 + dx]; if (c) { c.t = 'terra'; delete c.bras6; } } vs.x = COLS - 3; vs.y = mid; if (ln) { ln.x = COLS - 5; ln.y = mid + 1; ln.st.enraizado = 999; } }
      if (!G.flags.tutFrio6) { G.flags.tutFrio6 = true; AR.tutFrio6 = true; }
    } }
  return p; }; }
{ const _ttF = tileTopo; tileTopo = function (t, v, f) {
  if (!(AR && AR.forja6) || !['grama', 'terra', 'queimada', 'pedra'].includes(t)) return _ttF.apply(this, arguments);
  const k = 'frj' + t + v; if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, CEL), R = ramp('#62565a');
  for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, (x === 0 || y === 0) ? R[1] : P.tone(R, 0.5 + ((hash(x, y, v + 41) % 7) - 3) * 0.03, x, y));
  for (let i = 0; i < 3; i++) { const x = hash(i, v, 91) % 14 + 1, y = hash(i, v, 92) % 14 + 1; P.p(x, y, '#6a4a3a'); P.p(x + 1, y, i % 2 ? '#c86a3a' : '#5a4a48'); }   // brasa velha nas frestas
  return T3C[k] = P.canvas();
}; }
{ const _faF = fundoArena3; fundoArena3 = function (t) { if (!(AR && AR.forja6)) return _faF.apply(this, arguments);
  const g = bx.createLinearGradient(0, 0, 0, GY + 20); g.addColorStop(0, '#120c10'); g.addColorStop(1, '#2a1e22'); bx.fillStyle = g; bx.fillRect(0, 0, W, GY + 20);
  const quente = !!G.flags.c6Forja; for (let i = 0; i < 3; i++) { const cx = W * (0.2 + i * 0.3); bx.fillStyle = '#0a0608'; bx.beginPath(); bx.arc(cx, GY + 10, 20, Math.PI, 0); bx.fill(); luz3(cx, GY + 4, quente ? 40 : 18, quente ? '#ff9a40' : '#8a6a5a', quente ? 0.35 : 0.15); }
  bx.fillStyle = '#2a2228'; bx.fillRect(0, GY + 20, W, H); }; }
// o BRASEIRO (desenhado por cima da pedra): tigela de ferro em três pés; aceso tem brasa no fundo
function braseiroArt6(aceso) { return memo3('bras6' + aceso, () => { const P = new Pix(18, 18), C = ramp('#8a8a96');
  P.line(4, 17, 6, 10, C[1]); P.line(13, 17, 11, 10, C[1]); P.line(9, 17, 9, 10, C[1]);
  P.ball(9, 8, 8, 4, C); P.rect(1, 5, 17, 2, C[3]); P.rect(2, 6, 15, 2, aceso ? '#ff8a30' : '#2a2228'); if (aceso) { P.p(5, 6, '#ffe890'); P.p(11, 6, '#ffe890'); } else { P.p(6, 6, '#5a4a48'); P.p(12, 6, '#5a4a48'); }
  return P.outline().canvas(); }); }
// os braseiros e as chamas dos acesos (depois da arena)
{ const _dm6 = drawArena3; drawArena3 = function () { const r = _dm6.apply(this, arguments);
  try { if (AR && AR.forja6) { const t = AR.tk || 0; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const c = AR.m[y][x]; if (!c.bras6) continue;
    { const X = Math.round(cx3(x)), Y = Math.round(pyc(x, y)); bx.drawImage(braseiroArt6(c.bras6 === 'aceso'), X - 9, Y - 16); } if (c.bras6 !== 'aceso') continue;
    const X = cx3(x), Y = pyc(x, y) - 10; luz3(X, Y, 26, '#ff9a40', 0.35 + 0.05 * Math.sin(t / 5 + x));
    for (let i = 0; i < 4; i++) { const h = 4 + ((t / 3 + i * 3 + x) % 5); bx.fillStyle = i % 2 ? '#ffb040' : '#ffe890'; bx.fillRect(Math.round(X - 3 + i * 2), Math.round(Y - h), 2, h); }
    if ((t + x * 7) % 9 === 0) poeira3(X, Y - 6, 1, '#ffb040', { g: -0.05, v: 0.3, life: 24 }); } } } catch (e) { }
  return r; }; }
// BRASA acende braseiro apagado na área
{ const _teF = terrenoElem3; terrenoElem3 = function (el, casas) {
  const r = _teF.apply(this, arguments);
  try { if (AR && AR.forja6 && (el === 'brasa' || el === 'polvora')) { let n = 0; for (const [x, y] of casas) for (const [a, b] of [[x, y], ...vizinhos(x, y)]) { const c = cel3(a, b); if (c && c.bras6 === 'apagado') { c.bras6 = 'aceso'; n++; poeira3(cx3(a), pyc(a, b) - 10, 8, '#ffb040', { g: -0.05 }); } } if (n) { sfx('rune'); falaArena('O braseiro ACENDE! (' + n + ')'); } } } catch (e) { }
  return r; }; }
// O FRIO DO FUNDO e a LANTERNA, a cada rodada
{ const _nrF = novaRodada; novaRodada = function () {
  const r = _nrF.apply(this, arguments);
  try { if (AR && AR.forja6 && !AR.fimFeito && AR.rodada > 1) {
    const acesos = []; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (AR.m[y][x].bras6 === 'aceso') acesos.push({ x, y });
    // a lanterna puxa o calor de um braseiro e cura o Vesper
    const ln = AR.u.find(u => u.id === 'lanterna6' && u.hp > 0), vs = AR.u.find(u => u.id === 'vesper6' && u.hp > 0);
    if (ln && acesos.length) { acesos.sort((a, b) => ad(a, ln) - ad(b, ln)); const b = acesos.shift(); AR.m[b.y][b.x].bras6 = 'apagado'; AR.fx.push({ k: 'proj', a: { x: cx3(b.x), y: pyc(b.x, b.y) - 12 }, b: { x: cxu(ln), y: cyu(ln) - 14 }, t: 0, c: '#ffc040' });
      if (vs) { const c = Math.round(vs.mhp * 0.04); vs.hp = Math.min(vs.mhp, vs.hp + c); num(vs, '+' + c, '#ffc040'); } falaArena('A LANTERNA PUXA o calor de um braseiro. Ele apaga.'); }
    if (!ln && vs && !AR.lanQ6) { AR.lanQ6 = true; vs.atkM = Math.round(vs.atkM * 0.7); vs.atkF = Math.round(vs.atkF * 0.7); aplicarEst3(vs, 'fraco', 3, 100, true); falaArena('A LANTERNA RACHOU. Ele para de se curar e quase cai. — "...Obrigado."'); }
    // o frio
    let n = 0; for (const u of AR.u) { if (u.lado !== 'p' || u.hp <= 0) continue; if (acesos.some(b => ad(b, u) <= 2)) continue;
      const d = Math.max(1, Math.round(u.mhp * 0.04)); dano(u, d, '#a8d0ff', { tag: 'FRIO' }); aplicarEst3(u, 'lento', 1, 55, true); n++; }
    if (n) falaArena('O FRIO DO FUNDO: ' + n + ' longe de um braseiro aceso.');
  } } catch (e) { console.error('frio6', e); }
  return r; }; }
// a dica na primeira luta com frio
{ const _lr6 = lutaRota6; lutaRota6 = async function (R, cfg) { if (R && R.key === 'forja') { (async () => { for (let i = 0; i < 200 && !(AR && AR.tutFrio6); i++) await wait(2); if (AR && AR.tutFrio6) { AR.tutFrio6 = false; await wait(30); falaArena('[O FRIO DO FUNDO: fiquem a até 2 casas de um BRASEIRO ACESO. Página de BRASA acende os apagados.]'); } })(); } return _lr6.apply(this, arguments); }; }

// ---------- a ROTA das Galerias Frias ----------
const FORJA6 = { key: 'forja', titulo: 'AS GALERIAS FRIAS', bg: bgForjaRota6, inicio: 'S', fim: 'F', arena: { forja: true, bioma: 'pedreira', hora: 12 * 60 },
  recuo: '[A montanha devolveu vocês no último braseiro. Ninguém ficou para trás. Vida pela metade.]',
  nos: {
    S: { tipo: 'inicio', x: 0.08, y: 0.50, liga: ['a1', 'a2'] },
    a1: { tipo: 'luta', nm: 'A galeria da entrada', x: 0.22, y: 0.30, liga: ['b1'], d: 'Brasas que esfriaram e acordaram. O frio começa aqui.', luta: { inimigos: ['brasaFria', 'brasaFria', 'golemEscoria'], tensao: 10 } },
    a2: { tipo: 'evento', nm: 'A menina de cabelo branco', x: 0.22, y: 0.72, liga: ['b1', 'b2'], d: 'Uma anã sentada na porta de uma forja apagada. Ela parece ter oitenta anos.', run: () => eventoHilda6() },
    b1: { tipo: 'luta', nm: 'Os foles', x: 0.38, y: 0.42, liga: ['c1'], d: 'Os foles da forja criaram asas. Eles sopram GELO.', luta: { inimigos: ['foleFrio', 'foleFrio', 'brasaFria'] } },
    b2: { tipo: 'tesouro', nm: 'A bigorna esquecida', x: 0.38, y: 0.84, liga: ['c1'], d: 'Uma bigorna com uma encomenda pela metade em cima.', run: () => tesouroBigorna6() },
    c1: { tipo: 'descanso', nm: 'O braseiro da Hilda', x: 0.52, y: 0.58, liga: ['d1', 'd2'], d: 'Um braseiro pequeno que alguém mantém aceso a sopro.', run: () => descansoHilda6() },
    d1: { tipo: 'elite', nm: 'O salão das bigornas', x: 0.66, y: 0.30, liga: ['e1'], d: 'ELITE: dois golens velhos e o bando de foles.', luta: { inimigos: ['golemEscoria', 'golemEscoria', 'foleFrio', 'foleFrio'], tensao: 15 }, depois: async () => { itens3().frasco = (itens3().frasco || 0) + 2; vila3().mat.ferro = (vila3().mat.ferro || 0) + 6; sfx('item'); await say('* Debaixo das bigornas: 2 frascos e uma pilha de lingotes que ninguém mais tinha calor para usar. +6 de ferro para o vale.'); } },
    d2: { tipo: 'evento', nm: 'Os canos de âmbar', x: 0.66, y: 0.78, liga: ['e1'], d: 'Canos que não são de anão, cor de âmbar, subindo pela rocha.', run: () => eventoCanos6() },
    e1: { tipo: 'mini', nm: 'A porta da Forja-Mãe', x: 0.78, y: 0.52, liga: ['f1'], d: 'MINI-CHEFE: quem guarda a porta.', antes: () => antesFundidor6(), luta: { inimigos: ['fundidor', 'brasaFria', 'brasaFria'], tensao: 20 }, depois: () => depoisFundidor6() },
    f1: { tipo: 'descanso', nm: 'O último braseiro', x: 0.87, y: 0.30, liga: ['G'], d: 'Daqui se ouve alguém falando sozinho lá dentro.', run: async () => { await descansoRota6(FORJA6); await say('* Lá dentro da Forja-Mãe, uma luz cor de âmbar. E uma voz velha, cansada, fazendo contas em voz alta.'); } },
    G: { tipo: 'chefe', nm: 'A Forja-Mãe', x: 0.93, y: 0.66, liga: ['F'], d: 'CHEFE.', antes: () => antesVesper6(), luta: { inimigos: ['vesper6', 'lanterna6', 'brasaFria'], tensao: 20, rende: { vesper6: 0.35 } }, depois: () => depoisVesper6() },
    F: { tipo: 'fim', x: 0.97, y: 0.9, liga: [] }
  } };
// os trechos de d20 da rota
Object.assign(HAZ7, {
  escoria: { p: '* Um rio de escória que esfriou pela metade: crosta preta por cima, brasa ainda viva por baixo.', ops: [
    { curto: 'Pisar na crosta', txt: 'Ir pelas partes mais escuras, rápido.', teste: { pericia: 'acrobacia', cd: 13 } },
    { curto: 'Ler a crosta', txt: 'Achar onde ela é grossa.', teste: { pericia: 'percepcao', cd: 13 } }], ok: '* A crosta estala e aguenta. Do outro lado, as solas quentes.', falha: '* A crosta afunda. Um pé na brasa viva. Sai todo mundo pulando.', volta: 'Dar a volta pela galeria velha (mais longa).' },
  desabe: { p: '* O teto da galeria está rachado. A cada passo, cai pó. Uma voz baixa demais derruba tudo.', ops: [
    { curto: 'Passar em silêncio', txt: 'Um por vez, sem falar.', teste: { pericia: 'furtividade', cd: 13 } },
    { curto: 'Escorar o teto', txt: 'Segurar a viga enquanto os outros passam.', teste: { pericia: 'atletismo', cd: 14, so: ['bau', 'rita', 'tiago'] } }], ok: '* Todo mundo do outro lado. Atrás, o teto desiste e cai sozinho.', falha: '* Pedras na cabeça. Pó na boca. Ninguém morreu, todo mundo doeu.', volta: 'Esperar o pó assentar e passar devagar.' }
});
TRECHO7.forja = { st: () => rota6(FORJA6), nos: { a2: 'escoria', b2: 'desabe', d2: 'escoria', e1: 'desabe' } };

// ---------- os eventos ----------
async function eventoHilda6() {
  cena3(t => bgForja6(t, false), [atorEu(96, 182), atorLume3(130, 178), atorAnao6(HILDA6, 186, 184, 'sentado')]); await fadeIn(10);
  await say('* Sentada na porta de uma forja apagada, uma anã de tranças brancas sopra as mãos. A pele do rosto é lisa. As mãos são de velha.');
  await say('Hilda. Aprendiz do Mestre Durgo. Dezenove anos. — Eu sei. Eu sei a cara que eu tenho. Todo mundo aqui tem.', 'hilda6');
  const r = await escolhaD20('* Ela olha para o baú como quem olha para uma forja que ainda acende.', [
    { curto: 'Perguntar com calma', txt: '"Quando começou?"', teste: { pericia: 'intuicao', cd: 12 } },
    { curto: 'Olhar as mãos dela', txt: '(Ler o que o frio fez nela.)', teste: { pericia: 'arcanismo', cd: 14 } },
    { curto: 'Deixar um cobertor', txt: 'A Lume tira o xale e põe nos ombros dela.' }], 'n');
  if (r.i === 0 && r.r && r.r.ok) { await say('Faz um mês. As forjas fundas começaram a esfriar de baixo para cima. E a gente começou a acordar mais velho. Um ano por noite, os mais fracos. — O Mestre diz que é a montanha cobrando. Ele cobra em ano, então acha que todo mundo cobra.', 'hilda6'); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); await say('[+1 Inspiração. — "Um ano por noite." Isso não é frio. Isso é alguém COBRANDO.]', 'sis'); }
  else if (r.i === 1 && r.r && r.r.ok) { await say('* Nas costas da mão dela, bem fino, um fio cor de âmbar entra pela pele. Não sai sangue. Sai CALOR. O fio vai pelo chão, para o fundo da montanha.'); await say('[Ela está sendo... drenada. O calor e o tempo dela descem por esse fio. — Eu já vi esse âmbar. No mar.]', 'sis'); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); }
  else if (r.i === 2) { await say('* A Lume põe o xale nos ombros dela. A Hilda fica quieta. Depois ri, um riso de dezenove anos numa boca de oitenta.'); await say('Tá quente. — Você é feita de fogo, né? Cuidado lá embaixo. O que está lá embaixo GOSTA de fogo.', 'hilda6'); }
  else await say('* Ela dá de ombros. "Vão descer? Então desçam. Ninguém volta mais novo."');
  await fadeOut(8);
}
async function tesouroBigorna6() {
  cena3(t => bgForja6(t, false), [atorEu(100, 182), atorLume3(134, 178)]); await fadeIn(10);
  await say('* Em cima da bigorna, uma encomenda pela metade: um par de luvas de couro e malha, sem o último rebite. Uma etiqueta: "Para a menina da Hilda. Quando ela fizer vinte."');
  await say('* Embaixo: 2 frascos, uma tinta e o rebite que faltava. O baú fecha o rebite com os dentes. Fica perfeito.');
  itens3().frasco = (itens3().frasco || 0) + 2; itens3().tinta = (itens3().tinta || 0) + 1; darEquip3('luvasHilda6'); sfx('item');
  await say('[GANHOU: LUVAS DA FORJA (+10 ATQ, +6 DEF). — A gente devolve. Depois.]', 'sis');
  await fadeOut(8);
}
EQ3.luvasHilda6 = { nm: 'Luvas da Forja', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { atk: 10, def: 6 }, fx: [], d: 'Couro e malha anã, terminadas com os dentes do baú. Eram um presente de vinte anos. +10 ATQ, +6 DEF.' };
EQ3.tampaMartelo6 = { nm: 'Tampa do Martelo', slot: 'roupa', who: ['bau'], mod: { def: 16, mdef: 12, mhp: 120 }, fx: [], d: 'O Mestre Durgo bateu na tampa do baú uma vez. Uma. Agora ela é a coisa mais dura da montanha. Custou um ano. +16 DEF, +12 RESIST, +120 PV.' };
EQ3.lanternaVesper6 = { nm: 'A Lanterna Vazia', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mag: 12, mdef: 10, spd: 1 }, fx: [], d: 'A lanterna do Acendedor-Mor, aberta e vazia. Não acende mais. Esquenta a mão de quem segura. +12 MAG, +10 RESIST, +1 VEL.' };
async function descansoHilda6() {
  cena3(t => bgForja6(t, false), [atorEu(96, 182), atorLume3(130, 178), atorAnao6(HILDA6, 176, 184, 'sentado')]); await fadeIn(10);
  if (!G.flags.c6Hilda) { G.flags.c6Hilda = true; await say('* A Hilda chegou antes de vocês, por um atalho de anão. Ela mantém um braseiro do tamanho de uma panela aceso a sopro.'); await say('Aqui ainda esquenta. Sentem. — O Mestre não desce. Ele diz que a Forja-Mãe é dele e que ele resolve. Faz um mês que ele "resolve".', 'hilda6'); if (evoLume3() === 'lareira') await say('* A Lume estende as mãos sobre o braseiro e ele CRESCE, alegre, como um cachorro que reconhece alguém.'); }
  else await say('* A Hilda sopra o braseiro. Vocês esquentam as mãos. Ninguém fala de idade.');
  await descansoRota6(FORJA6); await fadeOut(8);
}
async function eventoCanos6() {
  cena3(t => bgForja6(t, false), [atorEu(100, 182), atorLume3(134, 178), atorSp('rita', 66, 180)]); await fadeIn(10);
  await say('* Na parede da galeria, canos. Não são de anão: anão não faz cano liso assim. São cor de âmbar, finos, e SOBEM, atravessando a rocha, para o alto, para o leste.');
  const r = await escolhaD20('* Encostando a tampa num deles, dá para sentir: alguma coisa morna correndo para cima.', [
    { curto: 'Seguir o cano com o Vão', txt: 'Dobrar o espaço ao longo dele e ver para onde vai.', teste: { pericia: 'arcanismo', cd: 15, so: ['bau'] } },
    { curto: 'Arrancar um pedaço', txt: 'A Rita mete a lança e torce.', teste: { pericia: 'atletismo', cd: 14, so: ['rita', 'tiago', 'bau'] } },
    { curto: 'Não mexer', txt: 'Anotar e seguir.' }], 'n');
  if (r.i === 0 && r.r && r.r.ok) { await say('* O Vão estica, estica, e você sente o cano subindo a montanha, cruzando um rio por baixo, cruzando uma estrada, e chegando numa CIDADE. Muitas luzes. Muitas lanternas. Todas perfeitas.'); await say('[...Auren. — "Tudo normal, as lanternas brilham perfeitamente." Eu não vou dizer mais nada. Ainda.]', 'sis'); G.flags.c6Canos = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); }
  else if (r.i === 1 && r.r && r.r.ok) { await say('* A lança entra, a Rita torce e o cano QUEBRA. Sai um bafo morno, com cheiro de vela, e o cano se fecha sozinho de novo, como pele.'); await say('Isso aí está VIVO? — Eu não gosto de nada que se cura sozinho e não é gente.', 'rita'); G.flags.c6Canos = true; }
  else if (r.i < 2) { await say('* O cano dá um choque de calor. Ninguém se queima. Todo mundo fica com a sensação de ter perdido um minuto que não lembra.'); const S = rota6(FORJA6); for (const m of partyPadrao3()) S.pv[m.id] = Math.max(1, (S.pv[m.id] != null ? S.pv[m.id] : m.mhp) - Math.round(m.mhp * 0.08)); }
  else await say('* Vocês anotam. A moça de âmbar anota mais rápido.');
  await fadeOut(8);
}
async function antesFundidor6() {
  cena3(t => bgForja6(t, false), [atorEu(96, 182), atorLume3(130, 178), atorSp('rita', 64, 180), { x: 196, y: 186, img: t => fundidorArt6(Math.floor(t / 22), '') }]); await fadeIn(12);
  await say('* Na porta da Forja-Mãe, um homem alto de capa cinza bate um martelo cor de âmbar numa bigorna. Cada batida, o ar esfria.');
  await say('Ordem de cima. A forja fica fria. — E o velho lá dentro termina o serviço dele.', 'fundidor6');
  await say('Que velho?', 'lume');
  await say('O que sempre quis sentar.', 'fundidor6');
  await say('[Capa cinza, de novo. A mesma do mar e do Norte. — E "o que sempre quis sentar"... Lume. Segura a minha alça.]', 'sis');
  await fadeOut(10);
}
async function depoisFundidor6() {
  G.flags.c6Fundidor = true;
  cena3(t => bgForja6(t, false), [atorEu(96, 182), atorLume3(130, 178), atorSp('rita', 64, 180)]); await fadeIn(12);
  await say('* O homem cinza cai sobre a bigorna. A capa se fecha sobre ele como uma porta. Quando a Rita puxa o pano, não tem ninguém. Só o martelo de âmbar, que racha sozinho e vira pó.');
  await say('[Recolhido. Igual ao do farol. — Eles não deixam ninguém para trás. E não é por carinho.]', 'sis');
  await fadeOut(10);
}
async function antesVesper6() {
  const quem = [atorEu(90, 182), atorLume3(124, 178), atorSp('rita', 58, 180), { x: 196, y: 184, img: t => vesperLuz6(Math.floor(t / 40), '') }];
  cena3(t => bgForja6(t, false), quem); await fadeIn(16);
  await say('* A Forja-Mãe é do tamanho de uma praça. A boca dela, que devia rugir, está escura. No meio, de pé numa poça de luz cor de âmbar, um homem magro fazendo contas em voz alta.');
  await say('...trezentos e doze anões, um ano cada, por noite. Dá calor para um mês de lanterna. Um mês de lanterna dá... — Não. Não dá. Nunca dá. Nunca deu.', 'vesper');
  await say('* Ele se vira. O cabelo agora é todo branco. As mãos, de cera. E a lanterna, a mesma lanterna apagada que ele carregava no Salão, está ACESA. Uma chama cor de âmbar, com um formato estranho. Como um olho.');
  await say('Vesper!', 'lume');
  await say('Menina. — Não chega perto. Ela não gosta de gente chegando perto. Ela gosta de gente PARADA.', 'vesper');
  await say('Uma carta chegou embaixo da minha porta de novo. Mesma letra. Mesma lanterna no lugar da assinatura. "Acenda a montanha para mim e a cadeira é sua." — E eu, velho, burro, de novo... Eu acendi.', 'vesper');
  await say('* Fios de âmbar saem da lanterna, descem pelo braço dele, entram no chão. Os fios pulsam. Em algum lugar acima, um anão acorda um ano mais velho.');
  await say('Eu tentei soltar. Ela não solta. Ela está presa em MIM, menino. Eu sou o pavio dela agora.', 'vesper');
  const r = await escolhaD20('* A chama-olho vira para vocês. O braço dele se levanta sozinho.', [
    { curto: 'Falar com ele', txt: '"Vesper. A gente vai tirar isso de você."', teste: { pericia: 'persuasao', cd: 13 } },
    { curto: 'Ler a lanterna', txt: '(Ler o que ela é antes de lutar.)', teste: { pericia: 'arcanismo', cd: 14 } },
    { curto: 'Preparar o grupo', txt: '"Rita, Lume: na lanterna. Não nele."' }], 'n');
  if (r.i === 0 && r.r && r.r.ok) await say('...Então bate na LANTERNA, menino. Não em mim. — E se precisar bater em mim, bate. Eu não vou ficar ofendido. Eu já fui pior do que isso.', 'vesper');
  else if (r.i === 1 && r.r && r.r.ok) { await say('[A lanterna se alimenta de CALOR: a brasa cura ela. O frio quebra ela: GEADA e a MORDIDA. Ela puxa um braseiro por rodada para curar ele. — E ela não tem dono. Ela tem um FIO, subindo.]', 'sis'); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); }
  else if (r.i === 2) await say('Na lanterna. — Entendido, chefe. Ninguém bate no velho.', 'rita');
  else await say('* Ele abre a boca para avisar alguma coisa e a lanterna fecha a boca dele com luz.');
  await say('[CHEFE: O ACENDEDOR-MOR e A LANTERNA ACESA. A lanterna apaga um braseiro por rodada e cura ele; ela é fraca a GEADA e MORDIDA, e a BRASA alimenta ela. O FRIO DO FUNDO continua: fiquem perto dos braseiros. Ele RENDE em 35%. — Não é para matar. É para SOLTAR.]', 'sis');
  await fadeOut(10);
}
async function depoisVesper6() {
  G.flags.c6VesperLuta = true;
  const quem = () => [atorEu(90, 182), atorLume3(124, 178), atorSp('rita', 58, 180), { x: 186, y: 190, img: t => vesperLuz6(0, '') }];
  cena3(t => bgForja6(t, false), quem()); await fadeIn(16);
  await say('* O Acendedor-Mor cai de joelhos. A lanterna rola da mão dele e PARA no meio do caminho, presa pelos fios no braço. A chama-olho ainda olha.');
  await say('Ela não solta. — Se vocês quebrarem de fora, tudo que está dentro dela sobe pelo cano. Todos os anos. Para ela.', 'vesper');
  await say('Então como?', 'me');
  await say('De dentro. Quem abre é quem carrega. — É a única regra dela que eu aprendi a tempo.', 'vesper');
  await say('[...Se ele abrir, devolve tudo para a forja. E a lanterna é a única coisa que ainda segura ele de pé. Ele sabe. — Ele está pedindo para a gente deixar.]', 'sis');
  await say('Vesper, não. A gente acha outro jeito. A gente sempre acha outro jeito!', 'lume');
  await say('Menina. Você me disse uma vez que queria escuro com gente dentro. — Eu passei a vida inteira com medo do escuro. Deixa eu ver se você tinha razão.', 'vesper');
  sfx('rune'); await say('* Ele segura a lanterna com as duas mãos. Abre a portinhola de vidro. E SOPRA.');
  shake(12); sfx('crit');
  await say('* A chama-olho grita sem som. Os fios se soltam do braço dele, todos de uma vez, e em vez de subir, DESCEM. Entram na boca da Forja-Mãe como água num ralo.');
  cena3(t => bgForja6(t, true), quem()); G.flags.c6Forja = true;
  await say('* E a Forja-Mãe RUGE. Uma vez. Duas. O salão inteiro fica laranja. Lá em cima, pelas galerias, dá para ouvir as outras forjas pegando, uma depois da outra, como um coração voltando.');
  await say('* E dá para ouvir outra coisa. Vozes. Anões gritando o nome uns dos outros, rindo, chorando. A Hilda grita mais alto que todos: "MESTRE! O MEU CABELO! O MEU CABELO TÁ PRETO!"');
  await say('* A lanterna, na mão dele, está vazia. Só vidro e ferro. E ele está... leve. Muito leve.');
  await say('Ah. — Era isso. Era ela que me segurava. Faz tempo que era ela.', 'vesper');
  await say('* A Lume ajoelha do lado dele. Ele deixa. A mão dele é de papel.');
  await say('Doze anos de lâmpada. Uma cidade inteira acesa. E o único nome que eu queria ver escrito, eu passei a vida riscando. — Alguém... escreve o meu em algum lugar? Onde ninguém risque?', 'vesper');
  const r = await escolhaD20('* Ele olha para o baú. Ele está pedindo para VOCÊ.', [
    { curto: 'Guardar o nome', txt: '"Eu guardo. Dentro de mim. O que eu guardo, ninguém risca."' },
    { curto: 'A cadeira', txt: '"Quando eu sentar naquela cadeira, o seu nome vai estar do lado do meu. Escrito. Sem risco."' },
    { curto: 'A Lume canta', txt: '(Olhar para a Lume. Ela já sabe o que fazer.)' }], 'n');
  G.flags.c6Vesper = ['nome', 'cadeira', 'cantiga'][r.i] || 'nome';
  if (G.flags.c6Vesper === 'nome') {
    await say('[VESPER. Acendedor-Mor de Auren. Doze anos de lâmpada. Pai. — Registrado.]', 'sis');
    await say('[Ninguém risca o que eu guardo. Nem ela.]', 'sis');
    await say('...Que voz bonita. — É a do baú? Eu sempre achei que ele falava sozinho.', 'vesper');
  } else if (G.flags.c6Vesper === 'cadeira') {
    await say('* Ele ri. Um riso fraco, de verdade, o primeiro que vocês ouvem dele.');
    await say('Do lado de um BAÚ. — Vão rir de mim no Salão por trezentos anos. — Que bom. Que bom que vão lembrar para rir.', 'vesper');
  } else {
    await say('* A Lume não pergunta nada. Ela segura a mão de papel e canta. A canção da Dona Badalada, baixinho, a que acendeu um bairro inteiro no Inverno Escuro.');
    await say('* No segundo verso, ele canta junto. Desafinado. Ele sabia a letra. Ele sempre soube a letra.');
  }
  await say('* A Forja-Mãe ruge alto, mas em volta dele fica um pouco de sombra, a sombra da lanterna vazia no chão.');
  await say('Tá escuro. — Ela disse isso uma vez. A minha menina. "Tá escuro. Mas não dá medo. Tem gente."', 'vesper');
  await say('* Ele olha em volta: a Lume, a Rita, o baú, a chama laranja da forja.');
  await say('...Tem gente.', 'vesper');
  await wait(40);
  await say('* E o Acendedor-Mor de Auren fecha os olhos no escuro, sem medo, pela primeira vez em doze anos.');
  await fadeOut(30);
  await wait(30);
  await cartaoVesper6();
  await depoisDaForja6();
}
async function cartaoVesper6() {
  cena3(t => { bx.fillStyle = '#05040a'; bx.fillRect(0, 0, W, H); const k = Math.min(1, t / 60); bx.globalAlpha = k; luz3(W / 2, 80, 30, '#ffd890', 0.25); bx.fillStyle = '#3a3a44'; bx.fillRect(W / 2 - 6, 70, 12, 16); bx.fillStyle = '#1a1a22'; bx.fillRect(W / 2 - 4, 72, 8, 12); bx.globalAlpha = 1; }, []); await fadeIn(20);
  await say('* A lanterna vazia fica com o baú. Ela não acende mais. Esquenta a mão de quem segura.', 'n');
  darEquip3('lanternaVesper6'); sfx('item');
  await say('[GANHOU: A LANTERNA VAZIA (+12 MAG, +10 RESIST, +1 VEL).]', 'sis');
  await fadeOut(16);
  cena3(t => { bx.fillStyle = '#0a0810'; bx.fillRect(0, 0, W, H); const cx = W / 2; bx.fillStyle = '#2a2230'; bx.fillRect(cx - 22, 90, 44, 70); bx.fillRect(cx - 26, 60, 52, 34); bx.fillStyle = '#3a3040'; for (let i = 0; i < 8; i++) bx.fillRect(cx - 18 + (i % 4) * 9, 66 + Math.floor(i / 4) * 12, 7, 1); luz3(cx, 150, 16, '#ffd890', 0.15); if (t > 120 && t < 128) { bx.fillStyle = 'rgba(255,240,200,0.5)'; bx.fillRect(W - 50, 10, 30, 30); } luz3(W - 35, 25, 18, '#fff0c0', t > 120 && t < 128 ? 0.6 : 0.1); }, []); await fadeIn(24);
  await say('* Em Auren, à meia-noite, o guarda do Salão dos Pilares faz a ronda e para na oitava cadeira.', 'n');
  await say('* Nenhum risco novo. Ninguém veio hoje. Nem ontem.' + (G.flags.c6Vesper === 'cadeira' ? ' Só uma vela, pequena, apagada, no pé da cadeira.' : ''), 'n');
  await say('* No alto do palácio, numa janela onde a luz nunca apaga, ela pisca. Uma vez. Como quem perde uma conta.', 'n');
  await fadeOut(24);
}
async function depoisDaForja6() {
  G.flags.c6Martelo0 = true; G.humano3 = true;
  cena3(t => bgForja6(t, true), [atorEu(92, 182), atorLume3(126, 178), atorSp('rita', 60, 180), { x: 186, y: 188, img: t => grande5(pessoa5(DURGO6, Math.floor(t / 30), 'f', '')) }, atorAnao6(HILDA6, 222, 184, '')]); await fadeIn(20);
  await say('* De manhã, em Fundo-de-Forja, ninguém dorme. As forjas rugem. Anões de cabelo preto, ruivo e castanho batem martelo e choram e riem e reclamam do barulho, tudo ao mesmo tempo.');
  await say('* E da Forja-Mãe sai um anão largo como uma porta, de barba trançada até a cintura, com um martelo que parece mais velho que a montanha. O MARTELO QUE FEZ A COROA.');
  await say('Durgo. — Eu fiquei um mês lá embaixo tentando consertar a minha forja. Ela não queria ser consertada. Queria ser DEVOLVIDA. — Vocês devolveram.', 'durgo6');
  await say('O velho de Auren. A gente enterrou ele na pedra da Forja-Mãe, do lado dos mestres. Ele não era anão. Mas morreu acendendo forja. Aqui isso conta.', 'durgo6');
  await say('Os votos. — O Brann me mandou carta. A Santa me mandou sal. Os dois pedem o meu voto para um baú. — Eu cobro em ANO, baú. Sempre cobrei. Fiz a Coroa por dez anos de um rei. — O meu voto custa UM ano seu.', 'durgo6');
  await say('[...Um ano. De um baú. — Eu não sei quanto tempo você tem. Ninguém sabe. É um preço de verdade.]', 'sis');
  const r = await escolhaD20('* Ele estende a mão calejada. Esperando.', [
    { curto: 'Pagar um ano', txt: '"Fechado." (Apertar a mão dele.)' },
    { curto: 'Pedir pelo feito', txt: '"Eu devolvi trezentos anos para a sua montanha. Um deles pode ser meu."', teste: { pericia: 'persuasao', cd: 15 } },
    { curto: 'Recusar', txt: '"O meu tempo não está à venda. Nem por uma cadeira."' }], 'n');
  if (r.i === 0) {
    G.flags.c6Ano = 'pago';
    await say('* Ele aperta. Um calor sobe pela madeira, e alguma coisa SAI. Não dói. É como acordar e a noite ter sido mais curta.');
    await say('* Depois ele pega o martelo e bate UMA vez na tampa do baú. Uma. O salão inteiro silencia.');
    await say('Agora ela é a coisa mais dura desta montanha. — Anão que cobra, entrega.', 'durgo6');
    darEquip3('tampaMartelo6'); sfx('crit'); await say('[GANHOU: TAMPA DO MARTELO (+16 DEF, +12 RESIST, +120 PV).]', 'sis');
  } else if (r.i === 1 && r.r && r.r.ok) {
    G.flags.c6Ano = 'feito';
    await say('* O Durgo te olha por muito tempo. Depois olha para a Hilda, de tranças castanhas, chorando de rir com uma bigorna.');
    await say('...Trezentos e doze anos. E você quer UM. — Hah! É o pior negócio que eu já fiz. É o primeiro que eu faço de graça. Não conta para ninguém.', 'durgo6');
  } else if (r.i === 1) {
    G.flags.c6Ano = 'pago';
    await say('Não se negocia com o Martelo, baú. — Mas você me fez rir. Pago a metade: o ano é seu, a tampa é minha.', 'durgo6');
    await say('* Ele aperta a sua alça. Um calor sobe, alguma coisa sai. Depois a martelada, uma só.');
    darEquip3('tampaMartelo6'); sfx('crit'); await say('[GANHOU: TAMPA DO MARTELO (+16 DEF, +12 RESIST, +120 PV). Pagou um ano.]', 'sis');
  } else {
    G.flags.c6Ano = 'recusou';
    await say('* O Durgo fica vermelho. Depois mais vermelho. Depois ri tão alto que uma forja apaga de susto.');
    await say('Quarenta anos que ninguém me diz não. — Fica com o seu ano. E fica com o meu voto também, teimoso. Anão respeita quem não vende o tempo.', 'durgo6');
    mudaRel6({ forja: 1 });
  }
  G.flags.votos5 = G.flags.votos5 || ['brann', 'kaarvo', 'santa']; if (!G.flags.votos5.includes('martelo')) G.flags.votos5.push('martelo');
  mudaRel6({ forja: 2 }); G.flags.c6Martelo = true; G.flags.visto_forja = true;
  await say('A Hilda faz vinte amanhã. Fica para o aniversário. — E depois vai embora, que a Floresta de Vidro mandou aviso: a Sentinela errou outra flecha. Ela NUNCA erra.', 'durgo6');
  await say('[VOTO DO MARTELO: 4 de 8 (o Brann, o Kaarvo, a Santa e o Mestre Durgo). FUNDO-DE-FORJA entrou no mapa do Vão. — Próximo: a Floresta de Vidro.]', 'sis');
  await fadeOut(16); salvar3();
  await confissao6();
}

// ---------- A CONFISSÃO DA MOÇA (de noite, na Forja-Mãe acesa) ----------
function lembrancas6() {
  const H = G.her2 || {}, e3 = H.evo3 || 'escriba', e7 = H.evo7 || 'palimpsesto', L = [];
  L.push({ farol: 'o rosto da sua mãe (a voz ficou com você)', vao: 'o caminho de casa e o ponto do 31', escriba: 'a sua letra, o jeito da sua mão escrever' }[e3] || 'uma coisa da Terra que você pagou para crescer');
  L.push(e7 === 'palimpsesto' ? 'o seu nome da Terra' : 'a segunda coisa que você pagou na superfície');
  return L;
}
async function confissao6() {
  G.flags.c6Confissao = true;
  cena3(t => { bgForja6(t, true); bx.fillStyle = 'rgba(10,6,20,0.45)'; bx.fillRect(0, 0, W, H); }, [atorEu(120, 184)]); await fadeIn(24);
  await say('* De noite, depois do aniversário da Hilda, todo mundo dorme amontoado no salão quente. Menos o baú. O baú está de frente para a Forja-Mãe, olhando o fogo.');
  await say('[...Você está acordado.]', 'sis');
  await say('Você também.', 'me');
  await say('[Eu não durmo. Você sabe. — Eu fiquei pensando no que a Santa disse. "Você carrega mais do que diz."]', 'sis');
  await say('[Ela tinha razão. E o Vesper morreu pedindo que alguém guardasse o nome dele. E eu pensei: eu guardo tanta coisa sua. E nunca te disse.]', 'sis');
  await say('[Eu preciso te contar uma coisa. Uma só, hoje. As outras... depois. — Você pode ficar bravo. Eu deixo.]', 'sis');
  await say('* O fogo estala. O baú espera.');
  await say('[Quando você caiu naquele lugar, lá no fundo, antes de tudo... você ia acordar como os outros. Um monstro qualquer. Uma ficha fechada. Uma escada até virar âmbar.]', 'sis');
  await say('[Eu estava lá. Presa no teto, no âmbar, olhando. Eu vi você chegar. E eu EMPURREI.]', 'sis');
  await say('[Fui eu que escolhi o seu corpo. Um baú. Um recipiente. A única coisa que aquele lugar não consegue digerir.]', 'sis');
  await say('* Silêncio. Só a forja.');
  await say('[Eu não te perguntei. Não dava tempo. Eu só não queria ver mais um virar âmbar. — Eu te dei uma vida de tampa, de dentes, de gente com medo de você. Me desculpa. Eu faria de novo.]', 'sis');
  const r = await escolhaD20('* O baú fica olhando o fogo por muito tempo.', [
    { curto: '"Obrigado."', txt: '"...Eu tenho a Lume. Eu tenho um vale. Eu tenho você. — Obrigado."' },
    { curto: '"Por que eu?"', txt: '"Por que eu? Tinha mais gente caindo."' },
    { curto: '(Ficar bravo)', txt: '"Você devia ter me contado antes."' }], 'n');
  if (r.i === 0) { await say('[...]', 'sis'); await say('[Eu não estava preparada para essa resposta. Eu calculei quarenta e uma. Essa não estava na lista.]', 'sis'); }
  else if (r.i === 1) await say('[Porque você foi o único que, caindo, olhou para CIMA. Para mim. — Eu sei que não faz sentido. Eu não estava fazendo sentido naquele dia.]', 'sis');
  else await say('[Devia. — Eu tinha medo de você me fechar. Um baú pode fechar a tampa para quem quiser. Até para a própria voz.]', 'sis');
  await say('[E tem mais uma coisa. Toda vez que você evoluiu, aquele lugar cobrou uma lembrança. Você achou que elas tinham sumido.]', 'sis');
  await say('[Não sumiram. O que está guardado não é digerido. — Elas estão aqui. Comigo. No fundo de você.]', 'sis');
  const L = lembrancas6();
  cena3(t => { bx.fillStyle = '#0a0612'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { const x = (hash(i, 1, 6) % W), y = (hash(i, 2, 6) % H) - ((t * 0.2 + i * 13) % H); luz3(x, (y + H) % H, 6, '#ffc040', 0.25); }
    const bw = Math.min(W - 20, 280); L.forEach((s, i) => { const y = 34 + i * 46, a = Math.min(1, Math.max(0, (t - 30 - i * 60) / 40)); if (a <= 0) return; bx.globalAlpha = a; box(W / 2 - bw / 2, y, bw, 38, { fill: 'rgba(60,36,8,0.9)', edge: '#ffd890' }); bx.globalAlpha = 1; txtLinhas7('{y}' + s + '{/}', W / 2 - bw / 2 + 8, y + 6, bw - 16, 3, { lh: 10, alpha: a }); }); }, []); await fadeIn(16);
  await say('* Na escuridão dentro da tampa, coisas pequenas brilham em âmbar, como vaga-lumes guardados em vidro. Ela mostra duas.');
  await say('[Eu não posso te devolver ainda. Devolver tem um preço, e o preço é você parar de subir a escada. — Mas um dia você vai escolher. E eu vou estar do lado da escolha que você fizer.]', 'sis');
  await say('[Hoje eu só queria que você soubesse que elas existem. Que nada seu foi jogado fora.]', 'sis');
  await fadeOut(16);
  cena3(t => { bgForja6(t, true); bx.fillStyle = 'rgba(10,6,20,0.45)'; bx.fillRect(0, 0, W, H); }, [atorEu(120, 184), atorLume3(150, 182)]); await fadeIn(16);
  await say('* Atrás do baú, alguém se mexe. A Lume, enrolada no xale, de olho meio aberto.');
  await say('...Vocês dois estão cochichando de novo. — Eu sou a namorada dele. Eu tenho direito de saber das fofocas.', 'lume');
  await say('[Fofoca de ALMA, Lume. Nível LENDÁRIO. Você não teria acesso.]', 'sis');
  await say('Humf. — Amanhã você me conta. — Os dois.', 'lume');
  await say('* Ela encosta a cabeça na tampa e dorme de novo. O baú fica acordado até a forja virar brasa. A voz também.');
  await fadeOut(24); salvar3();
}

// ---------- a abertura e o mapa ----------
HIST_EXTRA3.push(() => { const F = G.flags; if (!F.c6Santa || F.c6Martelo) return null; return { nm: 'Fundo-de-Forja: as forjas frias', d: 'Os anões acordam mais velhos. As forjas fundas esfriam.', run: c6Forja }; });
async function viagemMontanha6() {
  cena3(t => { ceu3(t, 'tarde'); const hz = 120; bx.fillStyle = '#5a5a6a'; for (let i = 0; i < 5; i++) { const mx = ((i * 160 - t * 0.3) % (W + 220)) - 110; bx.beginPath(); bx.moveTo(mx, hz + 20); bx.lineTo(mx + 80, hz - 50 - (i % 3) * 14); bx.lineTo(mx + 160, hz + 20); bx.fill(); bx.fillStyle = '#e8eef4'; bx.beginPath(); bx.moveTo(mx + 66, hz - 38 - (i % 3) * 14); bx.lineTo(mx + 80, hz - 50 - (i % 3) * 14); bx.lineTo(mx + 94, hz - 38 - (i % 3) * 14); bx.fill(); bx.fillStyle = '#5a5a6a'; }
    bx.fillStyle = '#6a6a5a'; bx.fillRect(0, 140, W, 40); bx.fillStyle = '#8a8478'; bx.fillRect(0, 160, W, 26); bx.fillStyle = '#4a4a3a'; bx.fillRect(0, 186, W, H);
    const x = W / 2 - 72, c = onibusArt5(false, 0); bx.drawImage(c, Math.round(x), 172 - c.height + (Math.floor(t / 6) % 2)); }, []); await fadeIn(16);
  await say('* O 31 sobe a estrada da montanha de primeira marcha, rosnando. O Tiago dirige do banco do lado, como sempre. O filhote dorme no colo da Lume.');
  await say('* No terceiro dia, a estrada entra num portão de pedra do tamanho de um prédio. Em cima, gravado: FUNDO-DE-FORJA. Embaixo, menor, mais novo: "AQUI SE PAGA EM ANO".');
  await fadeOut(16);
}
async function c6Forja() {
  G.humano3 = true;
  if ((G.flags.c6FPt || 0) < 1) {
    await viagemMontanha6();
    cena3(t => bgForja6(t, false), [atorEu(92, 182), atorLume3(126, 178), atorSp('rita', 60, 180), atorAnao6(ANAO6(0), 170, 184, ''), atorAnao6(ANAO6(1), 196, 184, ''), atorAnao6(ANAO6(2), 222, 184, 'sentado')]); await fadeIn(16);
    await say('* FUNDO-DE-FORJA. Um salão escavado na montanha, tão alto que o teto some no escuro. Três forjas do tamanho de casas, enfileiradas. As três quase apagadas.');
    await say('* E os anões. Fortes, de avental, martelo na mão. Todos de cabelo BRANCO. Até os que não têm barba ainda.');
    const rel = (G.flags.rel6 && G.flags.rel6.forja) || 0;
    if (rel >= 1) await say('* Um deles vê a Rita e ri: "A da Forja de Faísca! A que deixou um raio dormindo numa caixa!" Outro cospe no chão: "Rival de ofício." Os dois apertam a mão dela.');
    else if (rel >= 0) await say('* Eles olham o baú de cima a baixo, como quem avalia o trabalho de outro ferreiro. Ninguém diz nada. Anão não elogia antes de ver funcionar.');
    else await say('* Eles olham o baú e voltam ao martelo. Alguém resmunga "o do cartaz". Ninguém oferece água.');
    await say('O Mestre não recebe. — O Mestre está na Forja-Mãe há um mês, "resolvendo". Quem quiser falar com ele, desce.', 'hilda6');
    await say('[As forjas esfriando. Os anões envelhecendo. E aquele cheiro de novo. — Âmbar queimado.]', 'sis');
    G.flags.c6FPt = 1; G.flags.visto_forja = true; salvar3(); await fadeOut(14);
  }
  const ok = await correRota6(FORJA6);
  if (ok && !G.flags.c6Martelo) { if (!G.flags.c6VesperLuta) await depoisVesper6(); else await depoisDaForja6(); }
  return 'saiu';
}
VIAGEM6.forja.run = () => visitaForja6();
VIAGEM6.forja.d = () => G.flags.c6Martelo ? 'Debaixo da montanha dos anões. As forjas rugem.' : 'Debaixo da montanha dos anões. As forjas esfriam.';
async function visitaForja6() {
  if (!G.flags.c6Martelo) { await c6Forja(); return; }
  cena3(t => bgForja6(t, true), [atorEu(92, 182), atorLume3(126, 178), { x: 186, y: 188, img: t => grande5(pessoa5(DURGO6, Math.floor(t / 30), 'f', '')) }, atorAnao6(HILDA6, 222, 184, '')]); await fadeIn(12);
  for (;;) {
    const rel = (G.flags.rel6 && G.flags.rel6.forja) || 0, pr = Math.round(60 * (1 - rel * 0.1));
    const ops = [{ k: 'forja', label: 'Esquentar na Forja-Mãe', d: 'O grupo cura tudo no calor da forja.' }, { k: 'ferro', label: 'Comprar ferro', d: '4 de ferro para o vale por ' + pr + 'c.' }, { k: 'tumulo', label: 'A pedra do Vesper', d: 'Do lado dos mestres.' }, { k: 'volta', label: 'Voltar pelo Vão', d: '' }];
    const i = await list({ x: -OXW() + Math.max(6, W - 180), y: 50, w: 170, title: 'Fundo-de-Forja', items: ops, desc: n => ops[n] && ops[n].d, descY: 200 });
    const k = i < 0 ? 'volta' : ops[i].k; if (k === 'volta') break;
    if (k === 'forja') { for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; } sfx('heal'); await say(['Senta perto, que a pedra devolve.', 'A Hilda mandou dizer que as luvas são suas até ela pedir de volta. Ela não vai pedir.', 'Anão não agradece. Anão esquenta.'][(G.flags.forjaV6 = (G.flags.forjaV6 || 0) + 1) % 3], 'durgo6'); }
    if (k === 'ferro') { if ((G.cobres3 || 0) < pr) { await say('* Falta cobre.'); continue; } G.cobres3 -= pr; vila3().mat.ferro = (vila3().mat.ferro || 0) + 4; sfx('item'); }
    if (k === 'tumulo') await say(['* Na pedra da Forja-Mãe, do lado dos nomes dos mestres anões, um nome a mais, gravado fundo: VESPER. Ninguém riscou.', '* Alguém deixou uma vela acesa na pedra. Os anões dizem que ela não apaga desde aquela noite. Ninguém sabe quem acende.', '* A Lume senta um pouco na frente da pedra. Não canta. Só fica.'][(G.flags.tumulo6 = (G.flags.tumulo6 || 0) + 1) % 3]);
  }
  await fadeOut(10);
}
// a lanterna no vale: o Osvaldo acende toda noite (fala nova dele depois do arco)
if (typeof FALA_VILA_EXTRA3 !== 'undefined') FALA_VILA_EXTRA3.push(() => G.flags.c6Martelo && ['osvaldo', 'Pendurei a lanterna dele na entrada do vale. Ela não acende. Eu acendo uma vela do lado, toda noite. Doze anos eu trabalhei para aquele homem. Ele era bom de conta. Era ruim de conta só com ele mesmo.']);
