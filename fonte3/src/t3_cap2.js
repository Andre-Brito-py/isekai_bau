// ================= TEMPORADA 3 — CAPÍTULO 2: O VALE SEM NOME =================
// Bíblia consultada: IDEIA DO VILAREJO (mapa-sede que cresce por fases; moradores trazem prédios; materiais vêm de
// exploração e lutas, SEM relógio de espera; o RPG e a história continuam o prato principal), PRIORIDADE MÁXIMA (1: o
// porquê da evolução em degraus — aqui só o primeiro degrau: o Otávio estranha a FICHA; 7: o OVO de dragão, que só choca
// no calor e o baú carrega dentro: "é quentinho"), FAMA (reações do mundo), TOM DE FINAL, d20 em diálogo e exploração.
// SEGREDOS (nunca no chat): quem paga os caçadores, o porquê fundo da evolução, a vilã.
//
// O QUE TEM:
//  - A SEDE (o vale): tela desenhada que MUDA com o que se constrói (fogueira comunal, paliçada, torre de vigia, forja
//    da Rita), com menu: Expedição, Construir, Conversar, Descansar, Grupo e equipamento, Seguir a história.
//  - MATERIAIS (madeira, pedra, ferro, couro) de 3 EXPEDIÇÕES (Bosque Velho, Pedreira Abandonada, Estrada de Auren), cada
//    uma com um EVENTO DE DADO e uma luta na grade (de noite fica escuro de verdade, pelo relógio da T3).
//  - PRÉDIOS MUDAM O JOGO: Fogueira (descansar dá Inspiração), Paliçada (a defesa do vale começa mais fácil), Torre
//    (lutas de expedição começam com os inimigos LIDOS e vantagem nos testes de Percepção), Forja (ATQ físico +8%).
//  - HISTÓRIA: dar NOME ao vale; o estudo do Otávio (1º degrau do porquê); a noite do ataque (2 ondas) e a chefe
//    SABRE, a Mestra-Caçadora; na carroça dela, uma caixa de chumbo com lacre de cera cara... e um OVO quente.
// FLAGS: c2Init3, c2Nome3, c2Estudo3, c2Ataque3, c2Sabre3, c2Ovo3, c2Fim3. Estado: G.vila3 { nome, mat, pred }.

// ---------- save: a T3 passa a guardar tudo o que já existia e não era salvo (equip, itens, cobres, relógio...) ----------
salvar3 = function () {
  try { localStorage.setItem(SAVE3, JSON.stringify({ name: G.name, species: G.species, nomeMoca: G.nomeMoca, her2: G.her2, flags: G.flags, grupo3: G.grupo3, criaturas: G.criaturas, magia3: G.magia3, cobres: G.cobres, time: G.time, cap: G.cap3 || 1, cap3: G.cap3 || 1,
    eq3: G.eq3, itens3: G.itens3, cobres3: G.cobres3, inspira3: G.inspira3, grim3: G.grim3, hora3: G.hora3, vila3: G.vila3, humano3: G.humano3 })); } catch (e) { }
};

// ---------- a vila ----------
const MAT3 = { madeira: { nm: 'Madeira', cor: '#c8945a' }, pedra: { nm: 'Pedra', cor: '#a8a8b8' }, ferro: { nm: 'Ferro', cor: '#8ac8e8' }, couro: { nm: 'Couro', cor: '#d8a070' } };
const PRED3 = {
  fogueira: { nm: 'Fogueira comunal', custo: { madeira: 6, pedra: 4 }, d: 'Pedra em roda e bancos. À noite, quem mora aqui conta história: DESCANSAR dá +1 Inspiração.' },
  palicada: { nm: 'Paliçada', custo: { madeira: 12, ferro: 2 }, d: 'Muro de troncos apontados. Na defesa do vale vocês começam com Tensão alta e um inimigo a menos.' },
  torre: { nm: 'Torre de vigia', custo: { madeira: 8, pedra: 6 }, d: 'Vê longe. Nas expedições os inimigos já começam LIDOS, e testes de Percepção têm VANTAGEM.' },
  forja: { nm: 'Forja da Rita', custo: { pedra: 8, ferro: 6, couro: 2 }, d: 'A Rita volta a bater ferro. ATQ físico do grupo +8% em toda luta.' }
};
function vila3() { G.vila3 = G.vila3 || { nome: '', mat: { madeira: 0, pedra: 0, ferro: 0, couro: 0 }, pred: {} }; return G.vila3; }
const temPred3 = k => !!vila3().pred[k];
const nomeVila3 = () => vila3().nome || 'o vale';
function podeConstruir3(k) { const V3 = vila3(); return Object.entries(PRED3[k].custo).every(([m, n]) => (V3.mat[m] || 0) >= n); }
function custoTxt3(c) { return Object.entries(c).map(([m, n]) => n + ' ' + MAT3[m].nm.toLowerCase()).join(', '); }
function horaFmt3(h = hora3()) { h = ((h % 1440) + 1440) % 1440; return String(Math.floor(h / 60)).padStart(2, '0') + ':' + String(h % 60).padStart(2, '0'); }
const horaCena3 = () => { const f = fase3(); return f === 'noite' || f === 'madrugada' ? 'noite' : f === 'tarde' || f === 'entardecer' ? 'tarde' : 'manha'; };

// ---------- arte: o vale que cresce ----------
function bgVale3(t, hora = horaCena3()) {
  bgClareira(t, hora);
  const O = OXW(), noite = hora === 'noite', P = vila3().pred;
  if (P.fogueira) {   // roda de pedra e dois bancos em volta da fogueira do bgClareira
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; bx.fillStyle = i % 2 ? '#8a8a98' : '#a8a8b4'; bx.fillRect(Math.round(O + 120 + Math.cos(a) * 11) - 2, Math.round(196 + Math.sin(a) * 4) - 1, 4, 3); }
    bx.fillStyle = '#6a4a2a'; bx.fillRect(O + 92, 200, 14, 3); bx.fillRect(O + 134, 200, 14, 3); bx.fillStyle = '#4a3020'; bx.fillRect(O + 94, 203, 2, 3); bx.fillRect(O + 104, 203, 2, 3); bx.fillRect(O + 136, 203, 2, 3); bx.fillRect(O + 146, 203, 2, 3);
    if (noite) luz3(O + 120, 192, 90, '#ffa040', 0.25);
  }
  if (P.torre) {   // torre de vigia de troncos, com lampião no alto
    const x = Math.min(W - 26, O + 222), y = 168;
    bx.fillStyle = '#5a3a20'; bx.fillRect(x - 8, y - 62, 3, 62); bx.fillRect(x + 6, y - 62, 3, 62);
    for (let i = 0; i < 5; i++) { bx.fillStyle = '#7a5230'; bx.fillRect(x - 8, y - 12 - i * 12, 17, 2); }
    bx.fillStyle = '#8a6038'; bx.fillRect(x - 11, y - 66, 23, 5); bx.fillStyle = '#6a2a2a'; bx.beginPath(); bx.moveTo(x - 13, y - 66); bx.lineTo(x + 1, y - 78); bx.lineTo(x + 15, y - 66); bx.fill();
    const fl = (Math.sin(t / 7) + 1) / 2; bx.fillStyle = '#ffd070'; bx.fillRect(x - 1, y - 72, 3, 3); luz3(x, y - 70, noite ? 60 : 22, '#ffc060', noite ? 0.45 + fl * 0.1 : 0.15);
  }
  if (P.forja) {   // forja: casinha de pedra com chaminé e brilho de brasa
    const x = W > 300 ? Math.max(6, O - 40) : O + 4, y = 172;
    bx.fillStyle = '#6a6a78'; bx.fillRect(x, y - 24, 30, 24); for (let i = 0; i < 6; i++) { bx.fillStyle = '#585866'; bx.fillRect(x + (i % 3) * 10 + (i > 2 ? 5 : 0), y - 20 + (i > 2 ? 10 : 0), 8, 1); }
    bx.fillStyle = '#3a2a2a'; bx.beginPath(); bx.moveTo(x - 3, y - 24); bx.lineTo(x + 15, y - 34); bx.lineTo(x + 33, y - 24); bx.fill();
    bx.fillStyle = '#4a4a56'; bx.fillRect(x + 22, y - 40, 6, 12);
    const fl = (Math.sin(t / 5) + 1) / 2; bx.fillStyle = `rgb(255,${120 + Math.round(fl * 60)},40)`; bx.fillRect(x + 6, y - 10, 10, 8); luz3(x + 11, y - 6, 30, '#ff8030', 0.3 + fl * 0.15);
    if (t % 10 === 0) poeira3(x + 25, y - 42, 1, 'rgba(120,110,120,0.6)', { g: -0.015, v: 0.2, life: 110, s: 2 });
    if (t % 30 === 0) poeira3(x + 11, y - 8, 3, '#ffb040', { g: 0.05, v: 0.8, life: 20 });
  }
  if (P.palicada) {   // estacas na frente da cena, deixando o meio aberto (o portão)
    for (let x = 2; x < W; x += 7) { if (Math.abs(x - W / 2) < 34) continue; const h = 16 + (hash(x, 3, 9) % 5); bx.fillStyle = '#6a4826'; bx.fillRect(x, 226 - h, 5, h); bx.fillStyle = '#8a6238'; bx.fillRect(x + 1, 226 - h, 2, h); bx.fillStyle = '#4a3018'; bx.beginPath(); bx.moveTo(x, 226 - h); bx.lineTo(x + 2.5, 220 - h); bx.lineTo(x + 5, 226 - h); bx.fill(); }
    bx.fillStyle = '#4a3018'; bx.fillRect(0, 214, W / 2 - 34, 2); bx.fillRect(W / 2 + 34, 214, W, 2);
  }
  if (vila3().nome) {   // placa com o nome do vale
    const nm = vila3().nome, tw = lineW(rich(nm)) + 8, x = Math.max(O + 22, Math.ceil(tw / 2) + 4), y = 198;
    bx.fillStyle = '#5a3a20'; bx.fillRect(x - 1, y - 4, 2, 16); bx.fillStyle = '#a07848'; bx.fillRect(x - tw / 2, y - 13, tw, 11); bx.fillStyle = '#6a4a28'; bx.fillRect(x - tw / 2, y - 3, tw, 1);
    txt(nm, x, y - 12, { align: 'center', col: '#2a1808' });
  }
}
function bgBosque3(t, hora = horaCena3()) {
  ceu3(t, hora); morros3(t, hora); campo3(t, hora);
  for (let i = 0; i < Math.ceil(W / 34); i++) arvore3(10 + i * 34 + (hash(i, 1, 3) % 12), 200 + (hash(i, 2, 3) % 30), 50 + (hash(i, 3, 3) % 30), t, i % 2 ? '#24482a' : '#2f5a34', i);
  if (hora === 'noite') { bx.fillStyle = 'rgba(8,8,28,0.45)'; bx.fillRect(0, 0, W, H); }
  bichos3(t, hora); vinheta3(hora === 'noite' ? 0.75 : 0.45);
}
function bgPedreira3(t, hora = horaCena3()) {
  ceu3(t, hora); morros3(t, hora);
  bx.fillStyle = '#7a7480'; bx.fillRect(0, 120, W, 120);
  for (let i = 0; i < W / 22; i++) { const x = i * 22, h = 30 + hash(i, 5, 2) % 40; bx.fillStyle = i % 2 ? '#8a8490' : '#6a6470'; bx.fillRect(x, 150 - h, 22, h); bx.fillStyle = '#5a5460'; bx.fillRect(x, 150 - h, 22, 2); }
  bx.fillStyle = '#5a4a3a'; bx.fillRect(W / 2 - 40, 170, 80, 4); bx.fillStyle = '#3a2a1a'; bx.fillRect(W / 2 - 38, 174, 3, 10); bx.fillRect(W / 2 + 35, 174, 3, 10);   // trilho velho
  if (t % 50 === 0) poeira3(rand(0, W), 140, 2, 'rgba(200,190,180,0.5)', { g: 0.01, v: 0.3, life: 80 });
  if (hora === 'noite') { bx.fillStyle = 'rgba(8,8,28,0.45)'; bx.fillRect(0, 0, W, H); }
  vinheta3(hora === 'noite' ? 0.75 : 0.45);
}
function bgEstrada3(t, hora = horaCena3()) {
  ceu3(t, hora); morros3(t, hora); campo3(t, hora);
  bx.fillStyle = '#a88a60'; bx.beginPath(); bx.moveTo(W / 2 - 14, 130); bx.lineTo(W / 2 + 14, 130); bx.lineTo(W / 2 + 90, H); bx.lineTo(W / 2 - 90, H); bx.fill();
  bx.fillStyle = '#8a6e48'; for (let i = 0; i < 12; i++) bx.fillRect(W / 2 - 4 + Math.sin(i) * 20, 140 + i * 9, 3, 2);
  arvore3(30, 210, 60, t, '#2f5a34', 1); if (W > 300) arvore3(W - 30, 214, 64, t, '#2a5030', 2);
  if (hora === 'noite') { bx.fillStyle = 'rgba(8,8,28,0.45)'; bx.fillRect(0, 0, W, H); }
  vinheta3(hora === 'noite' ? 0.75 : 0.4);
}

// ---------- inimigos novos ----------
// JAVALI-DE-ESPINHO: bicho do Bosque Velho, cerdas duras no lombo como espinhos; capturável.
function javaliArt(f, est) {
  const k = 'jav' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(34, 26), C = ramp('#6a4a3a'), b = f % 2;
  for (const [x, h] of [[8, 6], [12, 6 - b], [21, 6], [25, 6 - b]]) P.rect(x, 19, 3, h, C[1]);
  P.ball(16, 14, 12, 7, C, { amb: 0.4 }); P.ball(27, 14 - b, 6, 5, C);
  for (let i = 0; i < 7; i++) P.poly([[6 + i * 3, 9], [7 + i * 3, 3 + (i % 2) * 2], [9 + i * 3, 9]], i % 2 ? '#3a2a24' : '#5a3a2a');   // espinhos
  P.rect(31, 14 - b, 3, 3, '#4a3028'); P.p(33, 15 - b, '#1a1418');
  P.line(30, 17 - b, 33, 13 - b, '#f0e8d0'); P.p(28, 12 - b, est === 'atk' ? '#ff5a4a' : '#1a1418');
  P.line(4, 12, 1, 9 + b, C[2]);
  return A3[k] = P.outline().canvas();
}
function javaliMansoArt(f) { const k = 'javM' + (f % 2); if (A3[k]) return A3[k]; const c = mk(34, 26), x = c.getContext('2d'); x.drawImage(javaliArt(f, ''), 0, 0); x.fillStyle = '#ffb040'; x.fillRect(22, 11 - (f % 2), 3, 6); return A3[k] = c; }
// SABRE, a Mestra-Caçadora: o mesmo couro dos caçadores, mas com capa vermelha, trança prateada e duas correntes.
function sabreArt(f, est) {
  const k = 'sab' + (f % 2) + est; if (A3[k]) return A3[k];
  const c = mk(34, 48), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(cacadorArt(f, est), 2, 2);
  const b = f % 2;
  x.fillStyle = '#8a1a24'; x.fillRect(8, 21 + b, 18, 3); x.fillRect(7, 24 + b, 4, 16); x.fillStyle = '#b02a34'; x.fillRect(9, 21 + b, 14, 1);   // capa
  x.fillStyle = '#d8d8e8'; x.fillRect(22, 10 + b, 2, 14); x.fillStyle = '#a8a8c0'; for (let i = 0; i < 4; i++) x.fillRect(22, 12 + b + i * 3, 2, 1);   // trança
  x.fillStyle = '#8a8a9a'; for (let i = 0; i < 6; i++) x.fillRect(4 + (i % 2), 26 + i * 3 + b, 2, 2);   // segunda corrente
  x.fillStyle = '#ffd860'; x.fillRect(14, 28 + b, 3, 3);   // fivela de cera dourada
  return A3[k] = c;
}
function retratoSabre() { return memo3('rSab', () => { const c = mk(32, 32), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(sabreArt(0, ''), 4, 2, 26, 30, 3, 0, 26, 30); return c; }); }
function retratoGente3(k, pele, cab, roupa, extra) {
  return memo3('rG' + k, () => { const P = new Pix(32, 32), S = ramp(pele), R = ramp(roupa), Cb = ramp(cab);
    P.rect(6, 24, 20, 8, R[2]); P.rect(8, 23, 16, 2, R[3]); P.ball(16, 14, 8, 9, S, { amb: 0.4 }); P.ball(16, 7, 9, 5, Cb, { amb: 0.3 });
    P.rect(12, 14, 2, 2, '#2a1a1a'); P.rect(19, 14, 2, 2, '#2a1a1a'); P.rect(14, 19, 4, 1, '#8a4a3a');
    if (extra) extra(P); return P.outline().canvas(); });
}
Object.assign(INIM3, {
  javali: { nome: 'Javali-de-Espinho', mhp: 420, atkF: 70, efeito: ['fraco', 2, 35], atkM: 8, defF: 30, defM: 14, vel: 12, ten: 10, des: 8, ps: 5, ia: 'cao', cap: true, spr: (t, s) => javaliArt(Math.floor(t / 10), s), manso: javaliMansoArt, xp: 30 },
  sabre: { nome: 'Sabre, a Mestra-Caçadora', chefe: true, mhp: 3300, atkF: 124, efeito: ['enraizado', 1, 55], atkM: 44, defF: 50, defM: 40, vel: 14, ten: 20, des: 16, ps: 5, ia: 'cacador', alcance: 5, spr: (t, s) => sabreArt(Math.floor(t / 20), s), xp: 220 }
});
Object.assign(RES3, { javali: { fisico: 15, brasa: -25 }, sabre: { fisico: 25, vao: 60, faisca: -25 } });
Object.assign(MOVES3, {
  javali: [
    { nm: 'Chifrada', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Estouro', alc: [2, 3], reta: true, pow: 1.15, def: { k: 'desvio' }, salta: true, st: ['caido', 1, 45], p: 2, rec: 2 },
    { nm: 'Espinhos', alc: [1, 1], pow: 0.45, hits: 3, def: { k: 'seq', n: 3 }, p: 1, rec: 2 }],
  sabre: [
    { nm: 'Duas Correntes', alc: [1, 2], pow: 0.55, hits: 2, def: { k: 'seq', n: 4 }, largo: true, p: 3 },
    { nm: 'Gancho Duplo', alc: [2, 5], reta: true, pow: 0.8, def: { k: 'desvio' }, puxa: true, st: ['caido', 1, 60], p: 2, rec: 2 },
    { nm: 'Rede de Chumbo', alc: [2, 4], pow: 0.35, def: { k: 'agarrao' }, st: ['selado', 2, 100], prende: true, p: 2, rec: 3, quer: 'bau' },
    { nm: 'Corte do Cartaz', alc: [1, 2], pow: 2.0, def: { k: 'anel' }, prep: true, p: 2, rec: 3 }]
});
Object.assign(ESC3, { javali: 3, sabre: 7 }); Object.assign(FRAQ_FIS3, { javali: ['corte'], sabre: [] });
Object.assign(XP3, { javali: 32, sabre: 260 }); Object.assign(COBRE3, { javali: 4, sabre: 120 });
Object.assign(DROP3, { javali: [['frasco', 0.12]], sabre: [['frasco', 1], ['pluma', 1]] });
Object.assign(WHO, {
  afonso: { name: () => 'Seu Afonso', portrait: () => retratoGente3('afonso', '#d8a888', '#e8e8f0', '#e8e4dc', P => { P.rect(9, 1, 14, 5, '#f8f8f8'); P.rect(11, 0, 10, 2, '#ffffff'); }), voice: () => sfx('blipLow', 300), col: '#f0e0c8' },
  zelia: { name: () => 'Dona Zélia', portrait: () => retratoGente3('zelia', '#c89070', '#5a3a2a', '#6a8aa8', P => { P.rect(8, 4, 16, 2, '#c84a6a'); }), voice: () => sfx('blip', 640), col: '#f0d8e8' },
  sabre: { name: () => 'Sabre', portrait: () => retratoSabre(), voice: () => sfx('blipLow', 180), col: '#ffb0b0', edge: '#a02030' }
});

// ---------- fluxo: do fim do prólogo para o Cap. 2 ----------
fimDemo3 = async function () {
  await fadeOut(20); V.scene = 'card3';
  const p = cartao3(['FIM DO PRÓLOGO'], { n: 160 }); await fadeIn(20); await p;
  return capitulo2_3();
};
{ const _ct = continuar3; continuar3 = async function () {
  if ((G.flags || {}).c1Fim3) return capitulo2_3(true);
  return _ct.apply(this, arguments);
}; }
async function capitulo2_3() {
  G.cap3 = 2; vila3(); G.flags = G.flags || {};
  if (!G.flags.c2Init3) { await aberturaCap2_3(); G.flags.c2Init3 = true; salvar3(); }
  if (!G.flags.c2Nome3) { await nomeDoVale3(); G.flags.c2Nome3 = true; salvar3(); }
  return sede3();
}
async function aberturaCap2_3() {
  await fadeOut(1); V.scene = 'card3'; G.hora3 = 8 * 60;
  const p = cartao3(['CAPÍTULO 2', 'O Vale Sem Nome'], { n: 220 }); await fadeIn(30); await p;
  G.humano3 = true;
  cena3(t => bgVale3(t, 'manha'), [atorEu(110, 172), atorLume3(146, 170), atorSp('rita', 70, 170), { x: 196, y: 174, img: t => otavioArt(Math.floor(t / 24)) }]);
  await fadeIn(30);
  await say('* Três dias depois dos caçadores. O vale aprendeu a acordar com o barulho de martelo.');
  await say('* O Otávio dormiu no barracão, em cima de dois cadernos, abraçado num terceiro. Ele diz que foi "por método".');
  await say('* Um homem de avental chega com uma panela fumegando. Você conhece esse assobio: desafinado no mesmo lugar. É o cozinheiro do refeitório dos Pavios.');
  await say('Bom dia, Tio Baú. Sopa de raiz. Hoje ela não está triste. — Eu sou o Afonso, caso o senhor não lembre. O senhor devolveu a minha música.', 'afonso');
  await say('Eu lembro. O senhor ainda erra a mesma nota.', 'me');
  await say('Erro de propósito, agora. É assim que eu sei que é minha.', 'afonso');
  await say('* Atrás dele, a Dona Zélia, a lavadeira, conta nos dedos: dezenove pessoas, um bode, o menino do caixote e um padre que "veio ver o baú" e não foi mais embora.');
  await say('Dezenove, Tio. Dezenove e chegando. A gente precisa de muro, precisa de fogo de verdade, e precisa de alguém lá em cima olhando a estrada. Os caçadores vão voltar.', 'zelia');
  await say('[Ela está certa. Caçador que perde volta com mais gente. Em geral, de noite.]', 'sis');
  await say('Então a gente constrói. — Madeira tem no Bosque Velho. Pedra e ferro, na pedreira abandonada. O resto, a estrada de Auren dá.', 'rita');
  if (!G.flags.tutVila3) { G.flags.tutVila3 = true;
    await say('[A SEDE. Daqui saem as EXPEDIÇÕES (material + luta + um teste de dado). Com material, CONSTRUA: cada prédio muda o vale e muda o jogo. Nada aqui tem relógio de espera: o tempo só anda quando você sai ou descansa.]', 'sis'); }
}
async function nomeDoVale3() {
  await say('* O Afonso coloca uma tábua lisa na sua frente e um pedaço de carvão. A vila toda para o que está fazendo.');
  await say('Toda vila tem nome, Tio. Até vila de dezenove. — O senhor escolhe. O senhor foi o primeiro prego.', 'afonso');
  await say('[Eu sugeriria algo digno. Algo com "Vão" no nome. Ou com o meu nome. Brincadeira. Quase.]', 'sis');
  let nm = '';
  for (let i = 0; i < 3 && !nm; i++) nm = ((await textInput('O nome do vale', 'Vale do Baú', 16, 'Como o vale vai se chamar? (até 16 letras)')) || '').trim();
  vila3().nome = nm || 'Vale do Baú';
  sfx('item'); shake(2);
  await say('* Você escreve "' + vila3().nome + '" na tábua. O carvão range. O menino do caixote lê em voz alta, errando duas letras, e todo mundo aplaude assim mesmo.');
  await say(vila3().nome + '. — É. Tem cara de lugar que vai durar.', 'rita');
  await say('Tem cara de lugar que vai aparecer num mapa da Coroa daqui a um mês. Com uma flecha. E a palavra "problema".', 'otavio');
  await say('Que apareça.', 'lume');
}

// ---------- a SEDE ----------
async function sede3() {
  for (;;) {
    G.humano3 = fase3() !== 'noite' && fase3() !== 'madrugada';
    const atores = [atorEu(110, 172)];
    if (G.flags.c2Ovo3) atores.push({ x: 128, y: 176, img: t => ovoArt3(t) });
    atores.push(atorLume3(146, 170), atorSp('rita', 70, 170));
    if (!G.flags.c2Fim3 || G.flags.c3Init3) atores.push({ x: 196, y: 174, img: t => otavioArt(Math.floor(t / 24)) });
    for (const f of SEDE_ATORES3) f(atores);
    cena3(t => { bgVale3(t); hudVila3(); for (const h of SEDE_HUD3) h(t); }, atores); if (V.fade > 0.5) await fadeIn(16);
    const hist = proximaHistoria3();
    const ops = [
      { k: 'hist', label: hist ? '> ' + hist.nm : 'Seguir a história', d: hist ? hist.d : 'Nada urgente agora. ' + metaTxt3(), disabled: !hist },
      { k: 'exp', label: 'Expedição', d: 'Sair do vale atrás de material. Tem luta e tem dado. O relógio anda 3 horas.' },
      { k: 'cons', label: 'Construir', d: 'Gastar material em prédios. Cada um muda o vale e o jogo.' },
      { k: 'conv', label: 'Conversar', d: 'Falar com quem está no vale.' },
      { k: 'desc', label: 'Descansar', d: 'Dormir até de manhã. Cura todo mundo' + (temPred3('fogueira') ? ' e a fogueira dá +1 Inspiração.' : '.') },
      { k: 'equip', label: 'Grupo e equipamento', d: 'Trocar equipamento antes de sair.' },
      { k: 'salvar', label: 'Salvar', d: 'Guardar o jogo aqui.' }];
    for (const X of SEDE_EXTRA3) if (!X.cond || X.cond()) ops.splice(ops.length - 1, 0, X);
    const i = await list({ x: -OXW() + Math.max(6, W - 150), y: 52, w: 140, title: nomeVila3() + ' · ' + horaFmt3(), items: ops, desc: n => ops[n] && ops[n].d, descY: 200, allowDisabled: false });
    if (i < 0) continue;
    const k = ops[i].k;
    if (k === 'hist') { await hist.run(); salvar3(); if (G.flags.c2Fim3 && !G.flags.c2FimCard3) { G.flags.c2FimCard3 = true; salvar3(); await fimCap2Card3(); } continue; }
    if (k === 'exp') { await escolherExpedicao3(); salvar3(); continue; }
    if (k === 'cons') { await construir3(); salvar3(); continue; }
    if (k === 'conv') { await conversar3(); continue; }
    if (k === 'desc') { await descansar3(); salvar3(); continue; }
    if (k === 'equip') { await telaEquip3(); salvar3(); continue; }
    { const X = SEDE_EXTRA3.find(q => q.k === k); if (X) { await X.run(); salvar3(); continue; } }
    if (k === 'salvar') { salvar3(); sfx('item'); await say('* Salvo. ' + nomeVila3() + ', ' + horaFmt3() + '.'); }
  }
}
function hudVila3() {   // materiais no canto (o que dá para construir)
  const M = vila3().mat, curto = W < 330, ws = []; let x = 8;
  const L = Object.keys(MAT3).map(k => [k, (curto ? MAT3[k].nm.slice(0, 3) : MAT3[k].nm) + ' ' + (M[k] || 0)]);
  const g = curto ? 4 : 10, tot = L.reduce((s, [, t]) => s + 8 + lineW(rich(t)) + g, 0);
  bx.fillStyle = 'rgba(10,8,20,0.72)'; bx.fillRect(4, 4, tot + 6, 13);
  for (const [k, t] of L) { bx.fillStyle = MAT3[k].cor; bx.fillRect(x, 8, 5, 5); txt(t, x + 8, 5, { col: '#e8e0f0' }); x += 8 + lineW(rich(t)) + g; }
}
function metaTxt3() {
  const falta = ['fogueira', 'palicada', 'torre'].filter(k => !temPred3(k));
  if (!G.flags.c2Ataque3 && falta.length) return 'Meta: construir ' + falta.map(k => PRED3[k].nm).join(', ') + '.';
  return '';
}
// a história anda quando os requisitos estão prontos
const SEDE_EXTRA3 = [], SEDE_ATORES3 = [], SEDE_HUD3 = [];   // capítulos seguintes penduram opções novas na sede: { k, label, d, cond, run }
const HIST_EXTRA3 = [];   // e passos novos de história: funções que devolvem { nm, d, run } ou null
function proximaHistoria3() {
  const F = G.flags;
  for (const f of HIST_EXTRA3) { const h = f(); if (h) return h; }
  if (!F.c2Estudo3 && (F.c2Exp3 || 0) >= 1) return { nm: 'O caderno do Otávio', d: 'O Otávio quer "medir" você. Ele trouxe régua.', run: estudoOtavio3 };
  if (!F.c2Ataque3 && temPred3('fogueira') && temPred3('palicada') && temPred3('torre')) return { nm: 'A noite da estrada', d: 'A torre viu luzes na estrada. Muitas.', run: noiteAtaque3 };
  return null;
}

// ---------- expedições ----------
const EXPED3 = {
  bosque: { nm: 'Bosque Velho', d: 'Madeira e couro. Javalis-de-espinho e cães que fugiram dos caçadores.', bg: bgBosque3, bioma: 'bosque', mat: { madeira: [5, 7], couro: [1, 2] }, inim: () => ['javali', 'javali', 'cao', rand(0, 1) ? 'javali' : 'cao'] },
  pedreira: { nm: 'Pedreira Abandonada', d: 'Pedra e ferro. Saqueadores que acamparam lá dentro.', bg: bgPedreira3, bioma: 'pedreira', mat: { pedra: [5, 7], ferro: [1, 3] }, inim: () => ['cacador', 'besteiro', 'javali', 'cao'] },
  estrada: { nm: 'Estrada de Auren', d: 'Ferro e couro de mercador. Patrulhas de caçadores farejando o cartaz.', bg: bgEstrada3, bioma: 'clareira', mat: { ferro: [2, 3], couro: [2, 3], madeira: [1, 2] }, inim: () => ['cacador', 'cao', 'cao', 'besteiro', 'cao'] }
};
async function escolherExpedicao3() {
  const ks = Object.keys(EXPED3), ops = ks.map(k => ({ label: EXPED3[k].nm, right: Object.keys(EXPED3[k].mat).map(m => MAT3[m].nm.slice(0, 3)).join(' '), d: EXPED3[k].d }));
  const i = await list({ x: -OXW() + Math.max(6, (W - 200) / 2), y: 70, w: 200, title: 'Expedição (' + horaFmt3() + ', ' + fase3() + ')', items: ops, desc: n => ops[n] && ops[n].d, descY: 200 });
  if (i < 0) return;
  await expedicao3(ks[i]);
}
async function expedicao3(k) {
  const E = EXPED3[k], ganho = {};
  await fadeOut(16); G.humano3 = false;
  // a trilha de verdade (t3_explora7.js): mapa para explorar, dado nos obstáculos, patrulhas, acampamento no fim
  if (typeof exploraExp7 === 'function') { G.flags.c2Exp3 = (G.flags.c2Exp3 || 0) + 1; const res = await exploraExp7(k, ganho); return fimExp7(k, E, ganho, res); }
  cena3(t => E.bg(t), [atorEu(100, 176), atorLume3(130, 172), atorSp('rita', 70, 172)]); await fadeIn(16);
  await say('* ' + E.nm + '. ' + (fase3() === 'noite' || fase3() === 'madrugada' ? 'De noite tudo aqui parece maior. E mais perto.' : 'O caminho é bom de dia. Bom demais.'));
  G.flags.c2Exp3 = (G.flags.c2Exp3 || 0) + 1;
  // 1) o evento de dado
  await eventoExp3(k, ganho);
  // 2) a luta
  await say('* E, claro, alguém já estava aqui antes de vocês.');
  const cfg = { inimigos: E.inim(), seed: rand(1, 9999), bioma: E.bioma, hora: hora3(), lidos: temPred3('torre') };
  const r = await lutaVila3(cfg);
  if (r !== 'win') { G.hora3 = hora3() + 180; await say('[Recuamos. Sem material desta vez. Ninguém ficou para trás.]', 'sis'); for (const m of G.grupo3) m.hp = m.mhp; return; }
  // 3) o material
  for (const [m, [a, b]] of Object.entries(E.mat)) ganho[m] = (ganho[m] || 0) + Math.floor(rand(a, b + 1));
  const V3 = vila3(); for (const [m, n] of Object.entries(ganho)) V3.mat[m] = (V3.mat[m] || 0) + n;
  G.hora3 = hora3() + 180;
  cena3(t => E.bg(t), [atorEu(100, 176), atorLume3(130, 172), atorSp('rita', 70, 172)]); await fadeIn(12);
  sfx('item'); await panel(['Material levado para ' + nomeVila3() + ':', ...Object.entries(ganho).map(([m, n]) => '  ' + MAT3[m].nm + ' +' + n + '   (total ' + V3.mat[m] + ')')], { title: E.nm, x: -OXW() + Math.max(8, (W - 220) / 2), y: 70, w: 220 });
  await fadeOut(16);
}
async function lutaVila3(cfg) {
  for (let tent = 0; ; tent++) {
    await fadeOut(12);
    const p = arena3(Object.assign({}, cfg, { inimigos: cfg.inimigos.slice() }));
    await fadeIn(12);
    const r = await p; await fadeOut(16); AR = null;
    if (r === 'win') return r;
    for (const m of G.grupo3) m.hp = m.mhp;
    cena3(t => (cfg.bgPerda || bgVale3)(t), [atorEu(110, 172)]); await fadeIn(12);
    if (!cfg.obrigatoria) return r;
    await say('[De novo. Dica: ' + (tent % 2 ? 'mantenha a Lume atrás do baú e use o Guardar quando o golpe preparado brilhar.' : 'derrube primeiro quem bate de longe; o escudo dela quebra com Corte do Arsenal ou estocada da Rita.') + ']', 'sis');
  }
}
async function eventoExp3(k, ganho) {
  const add = (m, n) => { ganho[m] = (ganho[m] || 0) + n; };
  const torre = temPred3('torre');
  if (k === 'bosque') {
    const r = await escolhaD20('* Um carvalho caído bloqueia a trilha. Do outro lado, um tronco seco perfeito para viga.', [
      { curto: 'Erguer o carvalho', txt: 'Erguer o carvalho na força e passar por baixo.', teste: { pericia: 'atletismo', cd: 13, so: ['bau', 'rita'] } },
      { curto: 'Procurar a trilha', txt: 'Procurar a trilha dos javalis em volta.', teste: { pericia: 'percepcao', cd: 12, vant: torre } },
      { curto: 'Engolir o tronco', txt: 'Engolir o tronco seco inteiro. Baú é baú.', teste: { pericia: 'vigor', cd: 15, so: ['bau'] } },
      { curto: 'Dar a volta', txt: '(Dar a volta. Sem teste.)' }], 'n');
    if (r.r && r.r.ok) { add('madeira', r.r.crit ? 6 : 3); await say(r.i === 2 ? '* O tronco desce. Você sente gosto de serragem e de cupim indignado. Lá dentro, a voz arquiva: "viga, 1".' : '* Do outro lado, madeira boa de sobra. A Rita já vai marcando onde cortar.'); }
    else if (r.r) await say('* Nada feito. O carvalho continua lá, mais velho que todos vocês juntos, e um pouco ofendido.');
  } else if (k === 'pedreira') {
    const r = await escolhaD20('* Nas paredes da pedreira, um veio escuro brilha. Ferro. Mas o teto em cima está rachado.', [
      { curto: 'Ler a rocha', txt: 'Ler a rocha com o Vão e achar o ponto seguro.', teste: { pericia: 'arcanismo', cd: 13, so: ['bau'] } },
      { curto: 'Olhar as rachaduras', txt: 'Olhar bem as rachaduras antes de cavar.', teste: { pericia: 'percepcao', cd: 14, vant: torre } },
      { curto: 'Cavar rápido', txt: 'Cavar rápido e sair correndo.', teste: { pericia: 'acrobacia', cd: 14 } },
      { curto: 'Deixar o veio', txt: '(Deixar o veio. Sem teste.)' }], 'n');
    if (r.r && r.r.ok) { add('ferro', r.r.crit ? 4 : 2); add('pedra', 2); await say('* O veio sai inteiro. O teto range, pensa melhor e fica onde está.'); }
    else if (r.r) { await say('* O teto decide por vocês. Pedra para todo lado. Ninguém se machuca muito, e pelo menos a pedra dá para levar.'); add('pedra', 2); for (const m of G.grupo3) m.hp = Math.max(1, Math.round(m.hp - m.mhp * 0.1)); }
  } else {
    const r = await escolhaD20('* Um mercador de carroça para quando vê você. Ele reconhece o baú. Ele também reconhece o cartaz.', [
      { curto: 'Pechinchar', txt: '"Ferro e couro. Pago em cobre. Pago bem."', teste: { pericia: 'persuasao', cd: 13 } },
      { curto: 'Mostrar os dentes', txt: '(Abrir a tampa só um pouquinho.)', teste: { pericia: 'intimidacao', cd: 12 } },
      { curto: 'Desconfiar dele', txt: '(Ler se ele vai correr para os caçadores.)', teste: { pericia: 'intuicao', cd: 14 } },
      { curto: 'Deixar passar', txt: '(Deixar passar.)' }], 'n');
    if (r.r && r.r.ok) {
      if (r.i === 0) { G.cobres3 = Math.max(0, (G.cobres3 || 0) - 30); add('ferro', 3); add('couro', 2); await say('* Trinta cobres a menos, ferro e couro a mais. Ele ainda dá um desconto "pro herói da balada".'); }
      if (r.i === 1) { add('couro', 2); await say('* Ele deixa dois rolos de couro "de presente" e não para de sorrir até sumir na curva. Sorriso de quem vai contar isso no bar.'); }
      if (r.i === 2) { G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); add('ferro', 1); await say('* Ele não vai correr pros caçadores. Ele odeia caçador. Ele te dá um lingote "de graça" e o nome de uma taverna onde eles bebem. (+1 Inspiração)'); }
    } else if (r.r) await say('* O mercador estala o chicote e some na poeira. Daqui a pouco alguém em Auren vai saber onde você está.');
  }
}

// ---------- construir ----------
async function construir3() {
  for (;;) {
    const ks = Object.keys(PRED3), V3 = vila3();
    const trava = k => (typeof PRED_TRAVA3 !== 'undefined' && PRED_TRAVA3[k]) ? PRED_TRAVA3[k]() : '';   // motivo de história (não é material)
    const ops = ks.map(k => { const tv = V3.pred[k] ? '' : trava(k); return { label: PRED3[k].nm, right: V3.pred[k] ? 'feito' : tv ? 'trancado' : '', d: V3.pred[k] ? 'Já construído. ' + PRED3[k].d : (tv ? 'AINDA NÃO: ' + tv + ' ' : '') + 'Custa: ' + custoTxt3(PRED3[k].custo) + '. ' + PRED3[k].d, disabled: !!V3.pred[k] || !podeConstruir3(k) }; });
    const i = await list({ x: -OXW() + Math.max(6, (W - 210) / 2), y: 60, w: 210, title: 'Construir', items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true });
    if (i < 0) return;
    const k = ks[i];
    if (V3.pred[k]) continue;
    if (!podeConstruir3(k)) { sfx('cancel'); const tv = trava(k); await say(tv ? '[Ainda não: ' + tv + ']' : '[Falta material: ' + custoTxt3(PRED3[k].custo) + '.]', 'sis'); continue; }
    for (const [m, n] of Object.entries(PRED3[k].custo)) V3.mat[m] -= n;
    V3.pred[k] = true; sfx('item'); shake(3);
    for (let j = 0; j < 4; j++) poeira3(W / 2 + rand(-60, 60), 180, 6, '#c8a878');
    await falaPredio3(k);
  }
}
async function falaPredio3(k) {
  if (k === 'fogueira') { await say('* Pedra em roda, dois bancos e fogo de verdade. Na primeira noite, o Afonso conta a história de um baú que engoliu um cozinheiro e devolveu uma música. Ninguém acredita. Todo mundo pede de novo.'); await say('[Descansar agora dá +1 Inspiração.]', 'sis'); }
  if (k === 'palicada') { await say('* Troncos apontados para fora, um portão no meio. O menino do caixote fica de guarda nele com uma colher de pau.'); await say('Ninguém passa sem senha. A senha é "RAAAH".', 'n'); }
  if (k === 'torre') { await say('* A torre sobe torta, depois a Rita olha feio para ela e ela fica reta. Do alto dá para ver a estrada inteira até a curva de Auren.'); await say('[Lutas de expedição começam com os inimigos LIDOS. Testes de Percepção com VANTAGEM.]', 'sis'); }
  if (k === 'forja') { await say('* A Rita acende a forja e fica um tempo só olhando o fogo, sem dizer nada.'); await say('Faz um ano que eu não bato ferro. Achei que tinha esquecido. — A mão lembra.', 'rita'); await say('[ATQ físico do grupo +8% em toda luta.]', 'sis'); }
}
// forja: +8% ATQ físico do grupo na grade
{ const _a3F = arena3; arena3 = function (cfg) {
  const p = _a3F.apply(this, arguments);
  if (AR && temPred3('forja')) for (const u of AR.u) if (u.lado === 'p' && !u._forja) { u._forja = true; u.atkF = Math.round(u.atkF * 1.08); }
  return p;
}; }

// ---------- descansar ----------
async function descansar3() {
  await fadeOut(20);
  cena3(t => bgVale3(t, 'noite'), [atorBau(112, 176)]); await fadeIn(20);
  const fala = [
    '* A fogueira estala. Alguém toca uma viola com três cordas. O vale dorme em turnos.',
    '* De madrugada, a Lume vem sentar encostada na tampa. Ela não diz nada. Não precisa.',
    '* O Otávio fica acordado escrevendo. De vez em quando ele olha para você e risca alguma coisa.',
    '* A Rita afia a lança até a pedra cansar. Depois afia a pedra.'];
  await say(fala[(G.flags.descansos3 = (G.flags.descansos3 || 0) + 1) % fala.length]);
  for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; }
  if (temPred3('fogueira') && (G.inspira3 || 0) < 4) { G.inspira3 = (G.inspira3 || 0) + 1; await say('[A história do Afonso deu coragem. +1 Inspiração (' + G.inspira3 + ').]', 'sis'); }
  const d = Math.floor(hora3() / 1440) + 1; G.hora3 = d * 1440 + 7 * 60;
  await fadeOut(20);
}

// ---------- conversar ----------
async function conversar3(kF) {
  const ops = [{ k: 'lume', label: 'Lume' }, { k: 'rita', label: 'Rita' }, { k: 'sis', label: G.nomeMoca || 'A voz' }, { k: 'afonso', label: 'Seu Afonso' }, { k: 'zelia', label: 'Dona Zélia' }];
  if (!G.flags.c2Fim3 || G.flags.c3Init3) ops.splice(2, 0, { k: 'otavio', label: 'Otávio' });
  if (typeof CONV_EXTRA3 !== 'undefined') for (const c of CONV_EXTRA3) if (!c.cond || c.cond()) ops.push(c);
  const i = kF ? ops.findIndex(o => o.k === kF) : await list({ x: -OXW() + Math.max(6, (W - 140) / 2), y: 70, w: 140, title: 'Falar com', items: ops }); if (i < 0) return;
  const k = ops[i].k, F = G.flags, n = (F['conv_' + k] = (F['conv_' + k] || 0) + 1);
  const L = {
    lume: [['Você sabe o que eu gosto daqui? Ninguém pede pra eu brilhar mais forte. Eles só querem que eu fique.', 'lume'], ['...Quando o vale tiver muro, a gente pode plantar alguma coisa? Uma árvore. Uma só. Pra ver crescer.', 'lume'], [F.c2Ovo3 ? 'Ele mexeu de novo. O ovo. Eu senti pela tampa. — Não ri. Eu SENTI.' : 'Eu fico pensando no cartaz. "Vivo." — Não deixa eles chegarem perto de você. Por favor.', 'lume']],
    rita: [['Muro primeiro, cama depois. É assim que se faz quartel. — E vila. Mesma coisa com mais criança.', 'rita'], ['O Otávio é bom. Fala demais, mas é bom. Eu conheço gente da Coroa que não é. Ele não é desses.', 'rita'], [temPred3('forja') ? 'A forja tá quente. Se quiser, eu reforço aquela mandíbula de caçador. Ironia de graça.' : 'Se a gente fizer uma forja, eu volto a bater ferro. Pedra, ferro e um pouco de couro pro fole.', 'rita']],
    otavio: [['Eu mandei uma carta para a Cátedra perguntando de quem era o selo do cartaz. Não responderam. Eles sempre respondem.', 'otavio'], ['Posso medir a sua tampa? Só a tampa. — Por que a sua namorada está me olhando assim?', 'otavio'], ['A balada diz que você tem três metros. Eu medi. Você tem um metro e dois. Com a tampa aberta.', 'otavio']],
    sis: [['[Dezenove pessoas. Eu sei o nome de todas. Você sabe o de onze. Eu te passo os outros oito na hora certa.]', 'sis'], ['[O Otávio é perguntador. Perguntador é bom. Só não deixe ele perguntar MUITO.]', 'sis'], ['[Você está feliz aqui. Eu consigo medir isso. É a primeira medida que eu não quero arredondar.]', 'sis']],
    afonso: [['A sopa de amanhã é de cogumelo do Bosque Velho. Se o senhor trouxer cogumelo. E se não for dos que falam.', 'afonso'], ['Eu assobiava pra não esquecer quem eu era. Agora eu assobio porque dá vontade. É diferente, Tio.', 'afonso'], ['O padre perguntou se o senhor tem alma. Eu disse que o senhor tem várias. Ele foi rezar.', 'afonso']],
    zelia: [['Lavar roupa no riacho é bom. A água daqui não tem gosto de âmbar. O senhor sabia que a água de Auren tinha?', 'zelia'], ['Para que serve um dedal? Pra não furar o dedo. Eu aprendi de novo. Obrigada.', 'zelia'], ['Vinte e dois, Tio. Chegaram mais três ontem. Um deles é ferreiro. Um deles diz que é poeta.', 'zelia']]
  }[k];
  if (!L) { const c = CONV_EXTRA3.find(q => q.k === k); if (c) await c.run(n); return; }
  const [txt_, who] = L[(n - 1) % L.length]; await say(txt_, who);
}

// ---------- história: o caderno do Otávio (1º degrau do porquê) ----------
async function estudoOtavio3() {
  G.humano3 = false;
  cena3(t => bgVale3(t), [atorBau(112, 176), { x: 150, y: 174, img: t => otavioArt(Math.floor(t / 24)) }, atorLume3(80, 172)]); await fadeIn(16);
  await say('* O Otávio traça um círculo de leitura em volta de você. Desta vez o glifo está reto. Ele passou a noite treinando.');
  await say('Ficha de criatura. Todo monstro de masmorra tem uma. O Catálogo escreve, e quando o monstro para de crescer, a ficha FECHA. Lacra. Pronto, é aquilo para sempre.', 'otavio');
  await say('A sua... — Espera. Espera. — Ela continua sendo escrita. Agora. Enquanto eu olho. Uma linha nova, aqui. "Gosta de sopa de raiz."', 'otavio');
  await say('Eu gosto mesmo.', 'me');
  await say('Não é ISSO que importa! Ficha não fica aberta! Ficha aberta é... é como um livro que não aceita a última página!', 'otavio');
  await say('* Você sente a voz de âmbar ficar quieta dentro de você. Quieta do jeito que só fica quando escolhe não responder.');
  const r = await escolhaD20('* O Otávio olha para você esperando uma explicação. Você não tem uma.', [
    { curto: 'Perguntar à voz', txt: '(Por dentro:) "Por que a minha ficha não fecha?"', teste: { pericia: 'intuicao', cd: 15 } },
    { curto: 'Mudar de assunto', txt: '"Sopa de raiz é muito boa, Otávio. Você devia provar."', teste: { pericia: 'enganacao', cd: 11 } },
    { curto: 'Dizer a verdade', txt: '"Eu não sei. E isso me assusta um pouco."' }], 'n');
  if (r.i === 0) {
    if (r.r && r.r.ok) { await say('[...Porque eu não deixei.]', 'sis'); await say('* Só isso. Ela não explica. Mas você sentiu: não era mentira, e não era a verdade inteira.'); G.flags.c2Pergunta3 = true; }
    else await say('[Pergunta boa. Pergunta para outro dia.]', 'sis');
  } else if (r.i === 1) {
    if (r.r && r.r.ok) await say('...Eu nunca provei. — NÃO. Você está mudando de assunto. — ...Ela é boa mesmo?', 'otavio');
    else await say('Você está mudando de assunto. Eu escrevi um capítulo inteiro sobre gente que muda de assunto.', 'otavio');
  } else { await say('...Obrigado. Pela verdade. — A gente descobre junto, então. Eu e os meus cadernos.', 'otavio'); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); await say('[+1 Inspiração.]', 'sis'); }
  await say('Eu vou escrever para a Cátedra. — Não. Eu NÃO vou escrever para a Cátedra. Eu não sei mais quem lá dentro paga caçador.', 'otavio');
  await say('* Ele fecha o caderno devagar. Na capa, alguém escreveu, com letra de criança: "o livro do Tio Baú".');
  G.flags.c2Estudo3 = true;
}

// ---------- história: a noite da estrada (defesa do vale + Sabre) ----------
async function noiteAtaque3() {
  G.hora3 = Math.floor(hora3() / 1440) * 1440 + 22 * 60; G.humano3 = true;
  cena3(t => bgVale3(t, 'noite'), [atorEu(110, 172), atorLume3(146, 170), atorSp('rita', 70, 170), { x: 196, y: 174, img: t => otavioArt(Math.floor(t / 24)) }]); await fadeIn(20);
  await say('* Da torre, o sino de panela toca três vezes. Depois não para mais.');
  await say('LUZES NA ESTRADA! Muitas! E uma carroça com uma gaiola em cima!', 'zelia');
  await say('* Eles chegam em linha, com lanterna azul de faro. Na frente, uma mulher de capa vermelha e trança prateada, com DUAS correntes enroladas nos braços.');
  await say('Então é aqui. Um muro de pau, uma fogueira e um baú que virou prefeito. — Boa noite, ' + nomeVila3() + '. Eu sou a Sabre. Eu ensinei aqueles três idiotas que você mandou de volta.', 'sabre');
  await say('Eles voltaram inteiros. Você pode voltar também.', 'me');
  await say('Gentil. Eles disseram que você era gentil. — Eu não vim pela recompensa, dobrador. Eu vim porque quem me paga disse "vivo"... e "rápido". E eu nunca vi ninguém com pressa por um baú.', 'sabre');
  await say('[Ela está dizendo a verdade. E está com medo de quem paga. Gente assim luta até o fim.]', 'sis');
  const dl = await escolhaD20('* A paliçada range com o peso dos cães. O que você faz antes de abrir o portão?', [
    { curto: 'Ler a formação', txt: '(Do alto da torre, ver como eles vão entrar.)', teste: { pericia: 'percepcao', cd: 14, vant: temPred3('torre') } },
    { curto: 'Ameaçar a Sabre', txt: '"Cada cão que passar o muro, eu guardo. Pra sempre."', teste: { pericia: 'intimidacao', cd: 17 } },
    { curto: 'Perguntar quem paga', txt: '"Quem tem pressa por mim, Sabre? Me diz e ninguém se machuca."', teste: { pericia: 'persuasao', cd: 18 } },
    { curto: 'Abrir o portão', txt: '(Abrir o portão. Sem teste.)' }], 'n');
  const onda1 = ['cao', 'cao', 'besteiro', 'cacador', 'cao', 'besteiro'];
  if (temPred3('palicada')) onda1.pop();
  const cfg1 = { inimigos: onda1, seed: 2203, bioma: 'clareira', hora: hora3(), obrigatoria: true, tensao: temPred3('palicada') ? 30 : 0 };
  if (dl.r && dl.r.ok) {
    if (dl.i === 0) { cfg1.lidos = true; await say('* Dois besteiros pela esquerda, cães pelo riacho, um caçador segurando o portão. Você passa tudo para a Rita em quatro palavras.'); }
    if (dl.i === 1) { onda1.splice(onda1.indexOf('cao'), 1); await say('* Um dos cães ouve, entende o suficiente e vai embora pela estrada. A Sabre nem olha para trás.'); }
    if (dl.i === 2) { await say('...Alguém que paga com cera dourada e não assina. Alguém que tem MEDO de você, dobrador. Pensa nisso enquanto eu te levo.', 'sabre'); G.flags.c2Cera3 = true; }
  } else if (dl.r) await say('Bonito. Agora sai da frente do portão.', 'sabre');
  await say('* Você deixa a forma humana cair. A tampa abre. Do outro lado da paliçada, alguém grita "RAAAH" com uma colher de pau.');
  await virarGente3(false, CENA3.atores[0]);
  playMusic && TRACKS.luta2 && playMusic('luta2');
  await lutaVila3(cfg1);
  cena3(t => bgVale3(t, 'noite'), [atorBau(110, 176), atorLume3(146, 170), atorSp('rita', 70, 170)]); await fadeIn(16);
  await say('* A primeira linha recua. A Sabre desenrola as duas correntes. O barulho é de sino quebrado.');
  await say('Eu vou com eles. Você fica. — Não, sério: dessa vez você fica, baú. Eu entro.', 'sabre');
  await say('[Chefe: ela PRENDE com a Rede de Chumbo (sela o Vão) e prepara o Corte do Cartaz. Quando ela brilhar: Guardar. O chumbo resiste ao Vão; corte e faísca entram.]', 'sis');
  for (const m of G.grupo3) m.hp = Math.max(m.hp, Math.round(m.mhp * 0.6));
  await lutaVila3({ inimigos: ['sabre', 'cacador', 'cao', 'besteiro'], seed: 2204, bioma: 'clareira', hora: hora3(), obrigatoria: true, tensao: 20 });
  G.flags.c2Ataque3 = true; G.flags.c2Sabre3 = true; salvar3();
  await depoisSabre3();
}
async function depoisSabre3() {
  cena3(t => bgVale3(t, 'noite'), [atorEu(110, 172), atorLume3(146, 170), atorSp('rita', 70, 170), { x: 186, y: 182, img: t => sabreArt(0, '') }]);
  G.humano3 = true; await fadeIn(20);
  await say('* A Sabre está sentada na lama, com as duas correntes partidas no colo. Ela ri. É uma risada cansada.');
  await say('Um ano atrás eu teria te vendido sem piscar. — Hoje eu perdi pra um baú que tem prefeitura.', 'sabre');
  const r = await escolhaD20('* O vale inteiro espera para ver o que você faz com ela.', [
    { curto: 'Deixar ela ir', txt: '"Vai embora. Conta pra quem te paga que o vale tem muro."' },
    { curto: 'Ler o medo dela', txt: '(Entender do que ela tem medo.)', teste: { pericia: 'intuicao', cd: 13 } },
    { curto: 'Oferecer um lugar', txt: '"Fica. A gente precisa de alguém que saiba como caçador pensa."', teste: { pericia: 'persuasao', cd: 16 } }], 'n');
  if (r.i === 1 && r.r && r.r.ok) { await say('* Ela não tem medo de você. Ela tem medo de voltar de mãos vazias. Quem paga não aceita desculpa. Quem paga nunca aparece. Só o lacre aparece.'); G.flags.c2Cera3 = true; }
  if (r.i === 2 && r.r && r.r.ok) { await say('...Ficar. Num vale com nome, com uma fogueira e um menino de colher. — Eu vou pensar. Por enquanto, eu durmo do lado de FORA do muro.', 'sabre'); G.flags.sabreFica3 = true; }
  else if (r.i === 2) await say('Não força, dobrador. Eu ainda tenho uma corrente. Uma só, mas tenho.', 'sabre');
  if (!G.flags.sabreFica3) await say('* Ela se levanta, cospe para o lado e some na estrada, sem a carroça. Deixa a carroça para trás de propósito.');
  await say('* Em cima da carroça, embaixo da gaiola, uma CAIXA DE CHUMBO do tamanho de um travesseiro. Lacrada com cera dourada. Sem assinatura.');
  await say('Cera cara. — Isso não é pra mim. Isso nunca foi pra mim. — Ela ia te levar JUNTO com isso.', 'rita');
  const c = await escolhaD20('* A caixa de chumbo está... morna. Morna demais.', [
    { curto: 'Arrebentar o lacre', txt: 'Arrebentar o lacre na força.', teste: { pericia: 'atletismo', cd: 12, so: ['bau', 'rita'] } },
    { curto: 'Dobrar a tampa', txt: 'Dobrar o Vão por dentro do chumbo.', teste: { pericia: 'arcanismo', cd: 16, so: ['bau'] } },
    { curto: 'Esperar o Otávio', txt: '(Deixar o Otávio abrir com cuidado. Sem teste.)' }], 'n');
  if (c.r && !c.r.ok) await say(c.i === 1 ? '* O chumbo engole o Vão como esponja. Para isso ele foi feito. Você abre do jeito antigo: com os dentes.' : '* O lacre não cede. A Rita bufa e entrega para o Otávio.');
  await say('* Dentro, em palha seca e pano grosso: um OVO. Do tamanho de uma melancia pequena. Casca de cor de brasa, com veios dourados que pulsam devagar. Como um coração.');
  await say('[...Ovo de dragão. Vivo. Ele... bateu. Por dentro. Quando você chegou perto.]', 'sis');
  await say('Dragão. DRAGÃO. Ninguém vê um ovo de dragão há... — eu preciso sentar. Eu já estou sentado. Eu preciso sentar MAIS.', 'otavio');
  await say('* O ovo esfria rápido no ar da noite. Os veios começam a apagar.');
  await say('Ele tá com frio. — Ele precisa de calor. Agora.', 'lume');
  await say('* Você não pensa. Você abre a tampa e guarda o ovo lá dentro, perto de onde a voz mora, onde é sempre um pouco mais quente.');
  sfx('item'); shake(3);
  await say('[Guardado. A casca voltou a esquentar. Ele... ele se encostou na parede.]', 'sis');
  await say('É quentinho. — Eu acho que ele gostou.', 'me');
  await say('* Ninguém no vale dorme naquela noite. Todo mundo quer ouvir o baú bater duas vezes: uma por ele, outra pelo ovo.');
  await say('Quem paga caçador com cera dourada, compra ovo de dragão, e quer você VIVO e RÁPIDO... — Isso não é caçada. É encomenda.', 'rita');
  await say('[E quem encomenda vai mandar buscar. Com mais gente, ou com alguém que não perde.]', 'sis');
  G.flags.c2Ovo3 = true; G.flags.c2Fim3 = true; salvar3();
}
function ovoArt3(t) {   // o ovo, quando o baú está aberto na sede (brilho pulsando)
  const k = 'ovo' + (Math.floor(t / 12) % 4); if (A3[k]) return A3[k];
  const f = Math.floor(t / 12) % 4, P = new Pix(14, 16), C = ramp('#c8602a');
  P.ball(7, 9, 6, 7, C, { amb: 0.45 });
  const g = ['#ffd070', '#ffe090', '#ffc050', '#ffd070'][f];
  P.line(4, 5, 6, 11, g); P.line(9, 4, 8, 12, g); P.p(5, 6, '#fff0c0');
  return A3[k] = P.outline().canvas();
}
async function fimCap2Card3() {
  await fadeOut(20); V.scene = 'card3';
  const p = cartao3(['FIM DO CAPÍTULO 2', 'O Vale Sem Nome'], { n: 220 }); await fadeIn(20); await p;
  await cartao3(['O vale tem nome.', 'O baú tem um ovo.', 'E alguém, longe dali,', 'quebra um lacre de cera dourada', 'e escreve uma carta nova.'], { n: 360 });
  await cartao3(['Capítulo 3 em produção.', '', 'Até lá, o vale continua aberto:', 'expedições, prédios e conversas.'], { n: 300 });
  await fadeOut(16);
}
