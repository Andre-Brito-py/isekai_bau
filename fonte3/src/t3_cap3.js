// ================= TEMPORADA 3 — CAPÍTULO 3: A CADEIRA DO MAR =================
// Bíblia consultada: PRÓXIMO do Cap. 2 (o ovo como mecânica; Tiago jogável; a Sabre se ficou; a viagem para a capital
// pelo convite da Coroa; pista do Sino), OS OITO PILARES (a oitava cadeira vaga há ~300 anos, "a cadeira do mar";
// alguém repete o nome dele no Salão; BRANN ESCAMA-DE-CHUMBO, draconato, ponte com os DRAGÕES), POWER LEVEL (fama por
// REAÇÕES: crianças brincam de baú, imitadores, bardos, cobiça), OS GUARDADOS (pista do SINO num campanário vazio),
// MAGIA ESPACIAL RARÍSSIMA (a Coroa quer "registrar" o Vão), TOM DE FINAL.
// SEGREDOS (nunca no chat; aqui só pistas que o JOGO pode dar): a Rainha nunca aparece (o Chanceler fala "pela
// Lanterna"; atrás da cortina, uma luz que NÃO tremula); quem paga em cera dourada continua sem nome.
//
// ESTRUTURA (passos de história na sede, depois a capital):
//  H1 O ovo e o frio (tutorial do ovo) · H2 O Número Trinta (Tiago entra; treino; Formação) · H3 A estrada de Auren
//  (exige o ovo com 40+ de calor; evento de dado; IMITADORES: o "Baú do Pedágio" e os caixotes) · AUREN (hub próprio:
//  Audiência de dia, Rua das Lanternas, Mercado, Campanário à noite, Estalagem, O ovo, Formação) · a Audiência (o
//  Chanceler; escolha com dado) · o Salão dos Pilares (a oitava cadeira; BRANN sente o ovo) · a volta pela feira
//  noturna: o LEILOEIRO que vendeu o ovo (chefe) · fim: de volta ao vale.
// FLAGS: c3Init3, c3Ovo3, c3Tiago3, c3Estrada3, c3Auren3, c3Rua3, c3Sino3, c3Audiencia3, c3Aceitou3, c3Salao3,
//        c3Brann3, c3Leilao3, c3Fim3, c3FimCard3.

// ---------- arte: gente nova ----------
function chancelerArt(f) {
  const k = 'chan' + (f % 2); if (A3[k]) return A3[k];
  const P = new Pix(24, 44), b = f % 2, S = ramp('#d8b8a0'), R = ramp('#1a1a2a');
  P.rect(8, 40, 3, 4, '#0a0a14'); P.rect(13, 40, 3, 4, '#0a0a14');
  P.poly([[5, 41], [8, 16 + b], [16, 16 + b], [19, 41]], R[2]); P.line(12, 18 + b, 12, 40, R[3]);
  P.rect(8, 15 + b, 8, 3, '#f0f0f0');                         // gola branca
  for (let i = 0; i < 6; i++) P.p(8 + i, 19 + b + (i % 2), '#ffd860'); P.rect(11, 21 + b, 3, 3, '#ffd860');   // corrente de ouro e medalhão
  P.ball(12, 9 + b, 5, 6, S, { amb: 0.4 }); P.rect(7, 3 + b, 10, 3, '#8a8a90'); P.p(10, 9 + b, '#1a1418'); P.p(14, 9 + b, '#1a1418'); P.rect(10, 12 + b, 4, 1, '#8a5a4a');
  P.rect(17, 24 + b, 2, 8, R[3]); P.rect(17, 31 + b, 3, 3, S[2]);   // mão segurando o rolo
  P.rect(19, 28 + b, 2, 8, '#e8dcc0');
  return A3[k] = P.outline().canvas();
}
function brannArt(f) {   // draconato de chumbo: enorme, pesado, sem asas que voem, escamas cinza-azuladas, chifres
  const k = 'brann' + (f % 2); if (A3[k]) return A3[k];
  const P = new Pix(48, 64), b = f % 2, C = ramp('#6a7488'), D = ramp('#4a5266');
  P.rect(12, 54, 9, 10, D[1]); P.rect(27, 54, 9, 10, D[1]); P.rect(10, 61, 12, 3, '#2a2e3a'); P.rect(26, 61, 12, 3, '#2a2e3a');
  P.ball(24, 40 + b, 16, 16, C, { amb: 0.4 });                                       // tronco
  for (let i = 0; i < 12; i++) P.p(14 + (i * 7) % 20, 30 + b + (i * 5) % 20, C[1]);     // escamas
  P.rect(18, 32 + b, 12, 18, '#8a7a5a'); for (let i = 0; i < 5; i++) P.rect(18, 33 + b + i * 3, 12, 1, '#6a5a40');   // barriga de placas
  P.ball(7, 38 + b, 6, 11, C); P.ball(41, 38 + b, 6, 11, C); P.rect(3, 46 + b, 8, 6, D[2]); P.rect(37, 46 + b, 8, 6, D[2]);   // braços e punhos
  P.ball(24, 16 + b, 10, 9, C, { amb: 0.35 }); P.rect(16, 20 + b, 16, 5, C[1]);           // cabeça e focinho
  P.poly([[15, 10 + b], [9, 1 + b], [18, 8 + b]], '#c8c0a8'); P.poly([[33, 10 + b], [39, 1 + b], [30, 8 + b]], '#c8c0a8');   // chifres
  P.rect(19, 14 + b, 3, 2, '#ffb040'); P.rect(27, 14 + b, 3, 2, '#ffb040'); P.p(20, 14 + b, '#1a1418'); P.p(28, 14 + b, '#1a1418');
  P.rect(20, 22 + b, 9, 1, '#2a2e3a'); P.p(22, 21 + b, '#c8c8d0');
  P.poly([[10, 26 + b], [2, 22 + b], [6, 32 + b]], D[1]); P.poly([[38, 26 + b], [46, 22 + b], [42, 32 + b]], D[1]);   // asinhas que não voam
  return A3[k] = P.outline().canvas();
}
function leiloeiroArt(f, est) {
  const k = 'lei' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(36, 48), b = f % 2, S = ramp('#e0b898'), V = ramp('#8a1a2a');
  P.rect(11, 42, 5, 6, '#1a1418'); P.rect(20, 42, 5, 6, '#1a1418');
  P.ball(18, 32 + b, 12, 12, V, { amb: 0.4 }); P.rect(16, 22 + b, 4, 20, '#f0e8d0'); for (let i = 0; i < 3; i++) P.p(18, 26 + b + i * 5, '#ffd860');   // casaca de veludo
  P.line(12, 30 + b, 16, 38 + b, '#ffd860');                                            // corrente do relógio
  P.ball(18, 14 + b, 7, 7, S, { amb: 0.4 }); P.rect(12, 17 + b, 12, 2, '#5a3a2a');          // bigodão
  P.rect(11, 2 + b, 14, 7, '#1a1418'); P.rect(9, 8 + b, 18, 2, '#1a1418'); P.rect(11, 7 + b, 14, 1, '#8a1a2a');   // cartola
  P.p(15, 13 + b, '#1a1418'); P.p(21, 13 + b, '#1a1418'); P.rect(19, 12 + b, 4, 3, '#c8e8ff'); P.p(22, 15 + b, '#ffd860');   // monóculo
  const a = est === 'atk' ? -6 : 0; P.rect(28, 26 + b + a, 3, 12, S[2]); P.rect(26, 22 + b + a, 9, 5, '#7a4a2a'); P.rect(29, 24 + b + a, 2, 10, '#5a3a20');   // martelo de leilão
  return A3[k] = P.outline().canvas();
}
function imitadorArt(f, est) {   // gente dentro de um caixote pintado de "baú": furos de olho, dentes pintados de vermelho
  const k = 'imi' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(28, 38), b = f % 2, S = ramp('#c89070');
  P.rect(8, 31, 4, 7, '#3a2a24'); P.rect(16, 31, 4, 7, '#3a2a24'); P.rect(7, 36, 6, 2, '#1a1418'); P.rect(15, 36, 6, 2, '#1a1418');
  P.rect(4, 12 + b, 20, 20, '#8a5a30'); for (let i = 0; i < 4; i++) P.rect(4, 14 + b + i * 5, 20, 1, '#6a4020'); P.rect(4, 12 + b, 2, 20, '#5a3a1a'); P.rect(22, 12 + b, 2, 20, '#5a3a1a');
  P.rect(6, 22 + b, 16, 3, '#2a1010'); for (let i = 0; i < 5; i++) P.poly([[7 + i * 3, 22 + b], [8 + i * 3, est === 'atk' ? 26 + b : 24 + b], [9 + i * 3, 22 + b]], '#e84a3a');   // "dentes" pintados
  P.rect(8, 16 + b, 3, 2, '#1a1418'); P.rect(17, 16 + b, 3, 2, '#1a1418'); P.p(9, 16 + b, '#ffffff');   // furos dos olhos
  P.ball(14, 7 + b, 5, 5, S); P.rect(9, 3 + b, 10, 3, '#6a4a2a'); P.p(12, 7 + b, '#1a1418'); P.p(16, 7 + b, '#1a1418');
  P.rect(1, 18 + b, 3, 8, S[2]); P.rect(24, 18 + b, 3, 8, S[2]); P.rect(25, 12 + b + (est === 'atk' ? -3 : 0), 2, 9, '#5a3a20');   // porrete
  return A3[k] = P.outline().canvas();
}
function bauPedagioArt(f, est) {   // o chefe dos imitadores: um baú de pedágio de verdade, roubado, com um homem dentro
  const k = 'bpd' + (f % 2) + est; if (A3[k]) return A3[k];
  const c = mk(36, 46), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(imitadorArt(f, est), 4, 6, 28, 38);
  x.fillStyle = '#c8a040'; x.fillRect(6, 16, 24, 2); x.fillRect(6, 34, 24, 2); x.fillStyle = '#ffd860'; x.fillRect(16, 26, 4, 4);   // ferragens douradas pintadas
  x.fillStyle = '#e8e0c8'; x.fillRect(4, 2, 28, 6); x.fillStyle = '#c84a3a'; x.font = '6px monospace';
  x.fillStyle = '#8a2a2a'; for (let i = 0; i < 6; i++) x.fillRect(6 + i * 4, 4, 2, 2);   // placa "PEDÁGIO" (riscos)
  return A3[k] = c;
}
function capangaArt(f, est) {
  const k = 'cap' + (f % 2) + est; if (A3[k]) return A3[k];
  const c = mk(30, 44), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(cacadorArt(f, est), 0, 0);
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(120,40,50,0.32)'; x.fillRect(0, 14, 30, 30); x.globalCompositeOperation = 'source-over';
  x.fillStyle = '#ffd860'; x.fillRect(12, 22, 2, 2);   // broche de leilão
  return A3[k] = c;
}
const retratoDe3 = (k, art, sx, sy) => memo3('rt' + k, () => { const c = mk(32, 32), x = c.getContext('2d'); x.imageSmoothingEnabled = false; const a = art(); x.drawImage(a, sx, sy, 32, 32, 0, 0, 32, 32); return c; });
Object.assign(WHO, {
  chanceler: { name: () => 'Chanceler Ilídio Vaz', portrait: () => retratoDe3('chan', () => chancelerArt(0), -4, 0), voice: () => sfx('blip', 420), col: '#e8e0ff' },
  brann: { name: () => 'Brann Escama-de-Chumbo', portrait: () => retratoDe3('brann', () => brannArt(0), 8, 2), voice: () => sfx('blipLow', 90), col: '#c8d0e8', edge: '#5a6478' },
  leiloeiro: { name: () => 'Benedito Lance-Alto', portrait: () => retratoDe3('lei', () => leiloeiroArt(0, ''), 2, 0), voice: () => sfx('blip', 300), col: '#ffd0d8' },
  pedagio: { name: () => 'O "Baú do Pedágio"', portrait: () => retratoDe3('bpd', () => bauPedagioArt(0, ''), 2, 2), voice: () => sfx('blipLow', 240), col: '#f0d8b8' },
  bardo: { name: () => 'Bardo de esquina', portrait: () => retratoGente3('bardo', '#e0b898', '#c86a2a', '#3a6a4a', P => { P.rect(8, 3, 16, 3, '#2a5a3a'); P.p(22, 2, '#ff4a4a'); }), voice: () => sfx('blip', 700), col: '#e8f0c8' },
  menino: { name: () => 'Menino de Auren', portrait: () => retratoGente3('menino', '#c89070', '#3a2a1a', '#4a6aa8'), voice: () => sfx('blip', 900), col: '#f0f0ff' }
});

// ---------- inimigos do capítulo ----------
Object.assign(INIM3, {
  imitador: { nome: 'Imitador de Baú', mhp: 500, atkF: 84, atkM: 10, defF: 34, defM: 18, vel: 11, ten: 12, des: 9, ps: 3, ia: 'cao', spr: (t, s) => imitadorArt(Math.floor(t / 16), s), xp: 34 },
  bauPedagio: { nome: 'O "Baú do Pedágio"', chefe: true, mhp: 2000, atkF: 124, atkM: 20, defF: 46, defM: 26, vel: 12, ten: 18, des: 12, ps: 3, ia: 'cao', spr: (t, s) => bauPedagioArt(Math.floor(t / 18), s), xp: 140 },
  capanga: { nome: 'Capanga do Leilão', mhp: 760, atkF: 108, atkM: 14, defF: 40, defM: 24, vel: 12, ten: 14, des: 11, ps: 3, ia: 'cacador', alcance: 3, efeito: ['lento', 1, 45], spr: (t, s) => capangaArt(Math.floor(t / 20), s), xp: 46 },
  leiloeiro: { nome: 'Benedito Lance-Alto', chefe: true, mhp: 4300, atkF: 132, atkM: 110, defF: 48, defM: 50, vel: 13, ten: 20, des: 14, ps: 3, ia: 'longe', alcance: 4, spr: (t, s) => leiloeiroArt(Math.floor(t / 20), s), xp: 300 }
});
Object.assign(RES3, { imitador: { fisico: 0, brasa: -30 }, bauPedagio: { fisico: 15, brasa: -30, vao: 20 }, capanga: { fisico: 15, faisca: -20 }, leiloeiro: { fisico: 10, luz: -25, vao: 40, brasa: 15 } });
Object.assign(ESC3, { imitador: 3, bauPedagio: 6, capanga: 4, leiloeiro: 8 });
Object.assign(FRAQ_FIS3, { imitador: ['mordida'], bauPedagio: ['mordida'], capanga: ['corte'], leiloeiro: [] });
Object.assign(MOVES3, {
  imitador: [
    { nm: 'Mordida de Mentira', alc: [1, 1], pow: 0.9, def: { k: 'anel' }, p: 3 },
    { nm: 'Porretada', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, st: ['tonto', 1, 35], p: 2, rec: 2 }],
  bauPedagio: [
    { nm: 'Cobrar Pedágio', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Tampa de Madeira', alc: [1, 2], pow: 0.5, hits: 3, def: { k: 'seq', n: 3 }, largo: true, p: 2, rec: 2 },
    { nm: 'O Grande Calote', alc: [1, 2], pow: 1.9, def: { k: 'anel' }, prep: true, p: 2, rec: 3 }],
  capanga: [
    { nm: 'Soco-Inglês', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Corrente de Leilão', alc: [2, 3], reta: true, pow: 0.7, def: { k: 'desvio' }, puxa: true, p: 2, rec: 2 }],
  leiloeiro: [
    { nm: 'Dou-lhe Uma', alc: [1, 4], pow: 0.8, def: { k: 'desvio' }, p: 3 },
    { nm: 'Lote Fechado', alc: [2, 4], pow: 0.4, def: { k: 'agarrao' }, st: ['selado', 2, 100], prende: true, p: 2, rec: 3, quer: 'bau' },
    { nm: 'Arremate', alc: [1, 3], pow: 0.5, hits: 3, def: { k: 'seq', n: 4 }, largo: true, p: 2, rec: 2 },
    { nm: 'VENDIDO!', alc: [1, 3], pow: 2.2, def: { k: 'anel' }, prep: true, p: 2, rec: 3 }]
});
Object.assign(XP3, { imitador: 36, bauPedagio: 160, capanga: 50, leiloeiro: 340 }); Object.assign(COBRE3, { imitador: 8, bauPedagio: 60, capanga: 14, leiloeiro: 200 });
Object.assign(DROP3, { imitador: [['frasco', 0.15]], bauPedagio: [['tinta', 1]], capanga: [['frasco', 0.25]], leiloeiro: [['pluma', 1], ['frasco', 1]] });
// o Leiloeiro PAGA capanga: uma vez por luta, abaixo de metade, cura os capangas vivos em 25% e grita um lance
{ const _iaL = iaTurno; iaTurno = async function (e) {
  if (e.id === 'leiloeiro' && !e._pagou && e.hp < e.mhp * 0.5) { const C = AR.u.filter(q => q.id === 'capanga' && q.hp > 0); if (C.length) { e._pagou = true; falaArena('Benedito: "Dobro o pagamento de quem me trouxer aquela tampa!"'); sfx('item'); for (const q of C) { const h = Math.round(q.mhp * 0.25); q.hp = Math.min(q.mhp, q.hp + h); num(q, '+' + h, '#ffd860'); aplicarEst3(q, 'grito', 2); } await wait(30); return; } }
  return _iaL.apply(this, arguments);
}; }

// FÚRIA DE CHEFE (como no jogo 1): abaixo de metade da vida, todo chefe age DUAS vezes por vez
{ const _iaF = iaTurno; iaTurno = async function (e) {
  await _iaF.apply(this, arguments);
  if (e && e.chefe && e.hp > 0 && e.hp < e.mhp * 0.5 && AR && !AR.fimFeito && AR.u.some(o => o.lado === 'p' && o.hp > 0)) {
    if (!e._furia) { e._furia = true; falaArena(e.nome + ' entra em FÚRIA: age duas vezes!'); num(e, 'FÚRIA', '#ff4a4a'); sfx('crit'); shake(6); await wait(30); }
    e.ap = Math.max(e.ap, 3); await wait(10); await _iaF.apply(this, arguments);
  }
}; }

// ---------- arena de cidade (calçada, caixotes, postes de lampião, telhados ao fundo) ----------
{ const _a3C = arena3; arena3 = function (cfg) { const p = _a3C.apply(this, arguments); if (AR) AR.cidade = !!cfg.cidade; return p; }; }
{ const _tt = tileTopo; tileTopo = function (t, v, f) {
  if (!(AR && AR.cidade) || !['grama', 'arvore', 'pedra', 'terra'].includes(t)) return _tt.apply(this, arguments);
  const k = 'cal' + v + (t === 'terra' ? 't' : ''); if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, CEL), R = ramp(t === 'terra' ? '#8a7a6a' : '#7a7a86');
  for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) { const jx = (Math.floor(y / 4) % 2) * 2, borda = (x + jx) % 4 === 0 || y % 4 === 0; P.p(x, y, borda ? R[1] : P.tone(R, 0.5 + ((hash(Math.floor((x + jx) / 4), Math.floor(y / 4), v) % 7) - 3) * 0.03, x, y)); }
  return T3C[k] = P.canvas();
}; }
{ const _tp = tileParede; tileParede = function (h, t) { if (!(AR && AR.cidade)) return _tp.apply(this, arguments); const k = 'parC' + h; if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, h * HZ), R = ramp('#6a6470'); for (let y = 0; y < h * HZ; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(R, 0.42 - y * 0.015 + (((x + (Math.floor(y / 3) % 2) * 3) % 6 === 0 || y % 3 === 0) ? -0.08 : 0), x, y)); return T3C[k] = P.canvas(); }; }
{ const _pa = pedraArt; pedraArt = function (v) { if (!(AR && AR.cidade)) return _pa.apply(this, arguments);
  return memo3('cx' + v, () => { const P = new Pix(14, 13), R = ramp(['#9a6a3a', '#8a5a30', '#a07040', '#7a5028'][v]); P.rect(1, 2, 12, 11, R[2]); P.rect(1, 2, 12, 2, R[3]); for (let i = 0; i < 3; i++) P.rect(1, 5 + i * 3, 12, 1, R[1]); P.line(1, 2, 12, 12, R[1]); P.p(3, 7, '#c8a060'); return P.outline().canvas(); }); }; }
{ const _aa = arvoreArena3; arvoreArena3 = function (x, y, t, i, q) { if (!(AR && AR.cidade)) return _aa.apply(this, arguments);
  // poste de lampião no lugar da árvore
  bx.fillStyle = '#2a2a34'; bx.fillRect(Math.round(x) - 1, Math.round(y) - 26, 3, 26); bx.fillRect(Math.round(x) - 3, Math.round(y) - 2, 7, 2);
  bx.fillStyle = '#3a3a44'; bx.fillRect(Math.round(x) - 3, Math.round(y) - 31, 7, 6); const fl = (Math.sin(t / 9 + i) + 1) / 2;
  bx.fillStyle = `rgb(255,${200 + Math.round(fl * 40)},120)`; bx.fillRect(Math.round(x) - 2, Math.round(y) - 30, 5, 4); luz3(x, y - 28, 26, '#ffc060', 0.22 + fl * 0.06); }; }
{ const _fa = fundoArena3; fundoArena3 = function (t) { if (!(AR && AR.cidade)) return _fa.apply(this, arguments);
  const g = bx.createLinearGradient(0, 0, 0, GY + 20); g.addColorStop(0, '#2a2a4a'); g.addColorStop(1, '#6a5a6a'); bx.fillStyle = g; bx.fillRect(0, 0, W, GY + 20);
  for (let i = 0; i < W / 26 + 1; i++) { const x = i * 26 - 6, h = 18 + hash(i, 4, 7) % 16; bx.fillStyle = i % 2 ? '#3a3448' : '#443c52'; bx.fillRect(x, GY + 8 - h, 24, h); bx.fillStyle = '#5a2a2a'; bx.beginPath(); bx.moveTo(x - 2, GY + 8 - h); bx.lineTo(x + 12, GY - 2 - h); bx.lineTo(x + 26, GY + 8 - h); bx.fill(); if (hash(i, 5, 7) % 2) { bx.fillStyle = '#ffd070'; bx.fillRect(x + 8, GY + 14 - h, 4, 4); } }
  bx.fillStyle = '#4a4450'; bx.fillRect(0, GY + 8, W, H); }; }

// ---------- cenários de Auren ----------
function telhados3(t, yb, noite) {
  for (let i = 0; i < W / 30 + 2; i++) { const x = i * 30 - 10, h = 40 + hash(i, 1, 21) % 50; bx.fillStyle = noite ? (i % 2 ? '#1e1a2c' : '#241e34') : (i % 2 ? '#8a7a8a' : '#9a8a94'); bx.fillRect(x, yb - h, 28, h);
    bx.fillStyle = noite ? '#2a1a24' : '#7a3a34'; bx.beginPath(); bx.moveTo(x - 3, yb - h); bx.lineTo(x + 14, yb - h - 14); bx.lineTo(x + 31, yb - h); bx.fill();
    for (let j = 0; j < 3; j++) if (hash(i, j, 22) % 3) { const on = noite || hash(i, j, 23) % 4 === 0; bx.fillStyle = on ? '#ffd070' : '#5a5060'; bx.fillRect(x + 5 + (j % 2) * 12, yb - h + 10 + Math.floor(j / 2) * 14, 5, 6); if (on && noite) luz3(x + 7 + (j % 2) * 12, yb - h + 13 + Math.floor(j / 2) * 14, 10, '#ffc060', 0.12); } }
}
function lanterninhas3(t, y0, noite) {   // varais de lanternas atravessando a rua (Auren = cidade das lanternas)
  for (let r = 0; r < 2; r++) { const yy = y0 + r * 26; bx.strokeStyle = '#2a2030'; bx.beginPath(); for (let x = 0; x <= W; x += 6) bx.lineTo(x, yy + Math.sin(x / W * Math.PI) * 14); bx.stroke();
    for (let i = 0; i < W / 22; i++) { const x = 11 + i * 22 + r * 11, y = yy + Math.sin(x / W * Math.PI) * 14 + 2, fl = (Math.sin(t / 10 + i) + 1) / 2; bx.fillStyle = ['#ffb040', '#ff7a5a', '#ffe070'][(i + r) % 3]; bx.fillRect(x - 2, y, 5, 6); if (noite) luz3(x, y + 3, 14, '#ffb060', 0.25 + fl * 0.08); } }
}
function bgAurenPortao3(t, hora = horaCena3()) {
  const noite = hora === 'noite'; ceu3(t, hora); morros3(t, hora);
  telhados3(t, 128, noite);
  const cx = W / 2; bx.fillStyle = noite ? '#2a2636' : '#8a8494'; bx.fillRect(0, 96, W, 54);   // muralha
  for (let x = 0; x < W; x += 12) { bx.fillStyle = noite ? '#221e2e' : '#7a7484'; bx.fillRect(x, 90, 8, 8); }
  bx.fillStyle = noite ? '#1a1622' : '#5a5464'; bx.fillRect(cx - 28, 104, 56, 46); bx.fillStyle = noite ? '#0e0c14' : '#2a2430'; bx.beginPath(); bx.ellipse(cx, 116, 22, 16, 0, Math.PI, 0); bx.fill(); bx.fillRect(cx - 22, 116, 44, 34);
  for (const s of [-1, 1]) { const x = cx + s * 40, fl = (Math.sin(t / 7 + s) + 1) / 2; bx.fillStyle = '#3a3440'; bx.fillRect(x - 1, 82, 3, 14); bx.fillStyle = '#ffd070'; bx.fillRect(x - 3, 78, 7, 6); luz3(x, 81, noite ? 40 : 16, '#ffc060', noite ? 0.45 + fl * 0.1 : 0.15); }
  bx.fillStyle = '#c8a040'; bx.fillRect(cx - 6, 92, 12, 8); bx.fillStyle = '#fff0b0'; bx.fillRect(cx - 2, 94, 4, 4);   // o brasão: uma lanterna
  bx.fillStyle = noite ? '#3a3440' : '#a89a80'; bx.fillRect(0, 150, W, 90); bx.fillStyle = noite ? '#2e2a36' : '#988a70'; for (let i = 0; i < W / 10; i++) bx.fillRect(i * 10 + (i % 3), 160 + (i * 7) % 60, 6, 1);
  moradores3(t, 'tarde'); vinheta3(noite ? 0.75 : 0.4);
}
function bgAurenRua3(t, hora = horaCena3()) {
  const noite = hora === 'noite'; ceu3(t, hora);
  telhados3(t, 150, noite); lanterninhas3(t, 60, noite);
  bx.fillStyle = noite ? '#34303e' : '#a89a88'; bx.fillRect(0, 150, W, 90);
  for (let y = 150; y < 240; y += 6) for (let x = (y / 6 % 2) * 6; x < W; x += 12) { bx.fillStyle = noite ? '#2c2836' : '#9a8c7a'; bx.fillRect(x, y, 10, 1); }
  // cartaz na parede e pichação
  const px = W > 300 ? 40 : 20; bx.fillStyle = '#e8dcc0'; bx.fillRect(px, 112, 26, 32); bx.fillStyle = '#8a2a2a'; bx.fillRect(px + 3, 115, 20, 4); bx.fillStyle = '#8a5a30'; bx.fillRect(px + 7, 122, 12, 10); bx.fillStyle = '#2a1a1a'; bx.fillRect(px + 9, 127, 8, 2); bx.fillStyle = '#8a2a2a'; bx.fillRect(px + 5, 136, 16, 3);
  if (W > 300) { bx.fillStyle = '#ffd860'; txt('O BAÚ É NOSSO', W - 96, 124, { col: noite ? '#a08a3a' : '#d8a830' }); }
  // o bardo na esquina
  const bxx = W - 54; bx.fillStyle = '#2a5a3a'; bx.fillRect(bxx, 158, 10, 18); bx.fillStyle = '#e0b898'; bx.fillRect(bxx + 2, 150, 6, 7); bx.fillStyle = '#a8703a'; bx.fillRect(bxx + 8, 164, 9, 5);
  if (t % 26 === 0) poeira3(bxx + 12, 156, 1, '#ffd890', { g: -0.03, v: 0.4, life: 70, s: 2 });
  vinheta3(noite ? 0.7 : 0.35);
}
function bgAudiencia3(t) {
  const cx = W / 2; bx.fillStyle = '#14101e'; bx.fillRect(0, 0, W, H);
  for (let i = -3; i <= 3; i++) { const x = cx + i * 46; bx.fillStyle = '#2a2436'; bx.fillRect(x - 7, 20, 14, 140); bx.fillStyle = '#3a3248'; bx.fillRect(x - 7, 20, 3, 140); bx.fillStyle = '#4a3a24'; bx.fillRect(x - 9, 18, 18, 4); }
  bx.fillStyle = '#6a1a24'; bx.beginPath(); bx.moveTo(cx - 20, 240); bx.lineTo(cx - 10, 116); bx.lineTo(cx + 10, 116); bx.lineTo(cx + 20, 240); bx.fill();   // tapete
  for (let i = 0; i < 4; i++) { bx.fillStyle = '#3a3248'; bx.fillRect(cx - 46 + i * 2, 110 - i * 6, 92 - i * 4, 6); }   // degraus
  bx.fillStyle = '#3a1020'; bx.fillRect(cx - 34, 30, 68, 64); for (let i = 0; i < 8; i++) { bx.fillStyle = i % 2 ? '#4a1428' : '#380e1e'; bx.fillRect(cx - 34 + i * 8.5, 30, 8.5, 64); }   // a cortina
  // atrás da cortina: uma luz âmbar FIXA, que não tremula (as tochas do salão tremulam; ela não)
  bx.fillStyle = 'rgba(255,190,90,0.22)'; bx.fillRect(cx - 30, 40, 60, 50); luz3(cx, 62, 48, '#ffb848', 0.35);
  for (const s of [-1, 1]) { const x = cx + s * 92, fl = (Math.sin(t / 5 + s * 3) + 1) / 2; bx.fillStyle = '#ff9040'; bx.fillRect(x - 2, 84 - fl * 3, 5, 6 + fl * 3); luz3(x, 86, 40, '#ff9040', 0.3 + fl * 0.15); }
  vinheta3(0.7);
}
function bgSalao3(t) {   // o Salão dos Pilares: oito cadeiras em meia-lua, um estandarte em cima de cada
  const cx = W / 2; bx.fillStyle = '#0e0c18'; bx.fillRect(0, 0, W, H);
  const g = bx.createRadialGradient(cx, 40, 10, cx, 40, 220); g.addColorStop(0, 'rgba(120,100,160,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); bx.fillStyle = g; bx.fillRect(0, 0, W, H);
  bx.fillStyle = '#1e1a2c'; bx.beginPath(); bx.ellipse(cx, 170, Math.min(W / 2 - 10, 150), 46, 0, 0, 7); bx.fill();
  const SIMB = ['#ffd070', '#7a8498', '#f0f0ff', '#a8e0c8', '#c8783a', '#c8c8d0', '#9a6aff', '#5a8aa8'];   // lanterna, chumbo, sal, vidro, forja, lobo, dobra, MAR
  for (let i = 0; i < 8; i++) {
    const a = Math.PI + (i + 0.5) / 8 * Math.PI, R = Math.min(W / 2 - 22, 136), x = cx + Math.cos(a) * R, y = 168 + Math.sin(a) * 40;
    const vazia = i === 7, h = 44;
    bx.fillStyle = vazia ? '#2a2a36' : '#4a3a5a'; bx.fillRect(x - 9, y - h, 18, h); bx.fillStyle = vazia ? '#20202a' : '#3a2c48'; bx.fillRect(x - 11, y - 14, 22, 14);
    bx.fillStyle = vazia ? '#3a3a44' : '#6a5480'; bx.fillRect(x - 9, y - h, 18, 3);
    bx.fillStyle = SIMB[i]; bx.globalAlpha = vazia ? 0.35 : 0.9; bx.fillRect(x - 6, y - h - 24, 12, 18); bx.globalAlpha = 1;   // estandarte
    if (vazia) { for (let j = 0; j < 3; j++) { bx.fillStyle = '#7aa8c8'; bx.fillRect(x - 5 + j * 4, y - h - 16 + (j % 2) * 2, 3, 1); } if (t % 18 === 0) poeira3(x + rand(-8, 8), y - rand(0, 40), 1, 'rgba(200,200,220,0.6)', { g: 0.004, v: 0.1, life: 140 }); }
  }
  if (t % 10 === 0) poeira3(rand(0, W), rand(30, 140), 1, 'rgba(200,180,255,0.5)', { g: 0.004, v: 0.15, life: 120 });
  vinheta3(0.7);
}
function bgCampanario3(t) {
  const cx = W / 2; bx.fillStyle = '#0c0c18'; bx.fillRect(0, 0, W, H);
  bx.fillStyle = '#1a1a2a'; bx.fillRect(cx - 120, 0, 240, H); for (let y = 0; y < H; y += 10) for (let x = cx - 120 + (y / 10 % 2) * 10; x < cx + 120; x += 20) { bx.fillStyle = '#16162a'; bx.fillRect(x, y, 18, 1); }
  bx.fillStyle = '#2a3050'; bx.beginPath(); bx.ellipse(cx + 70, 60, 16, 26, 0, 0, 7); bx.fill(); bx.fillStyle = '#e8e8ff'; bx.beginPath(); bx.arc(cx + 74, 52, 6, 0, 7); bx.fill();   // janela com a lua
  luz3(cx + 70, 60, 70, '#a8b8ff', 0.22);
  bx.fillStyle = '#3a2a1a'; bx.fillRect(cx - 70, 22, 140, 8);   // viga
  const sw = Math.sin(t / 60) * 0.06; bx.save(); bx.translate(cx, 30); bx.rotate(sw);
  const R = ramp('#8a6a3a'); bx.fillStyle = R[2]; bx.beginPath(); bx.moveTo(-26, 64); bx.quadraticCurveTo(-24, 6, 0, 4); bx.quadraticCurveTo(24, 6, 26, 64); bx.fill(); bx.fillStyle = R[3]; bx.fillRect(-28, 62, 56, 6); bx.fillStyle = R[1]; bx.fillRect(-14, 10, 3, 50);
  bx.strokeStyle = '#1a1010'; bx.lineWidth = 1.5; bx.beginPath(); bx.moveTo(6, 8); bx.lineTo(2, 24); bx.lineTo(9, 38); bx.lineTo(4, 62); bx.stroke(); bx.lineWidth = 1;   // a rachadura
  bx.restore();
  bx.fillStyle = '#2a2a3a'; bx.fillRect(0, 196, W, 44);
  if (t % 90 < 2) poeira3(cx, 90, 6, 'rgba(255,200,120,0.5)', { v: 0.6, life: 40 });
  vinheta3(0.85);
}
function bgMercado3(t) {
  ceu3(t, 'noite'); telhados3(t, 130, true); lanterninhas3(t, 70, true);
  bx.fillStyle = '#2e2a38'; bx.fillRect(0, 130, W, 110);
  for (let i = 0; i < W / 64 + 1; i++) { const x = i * 64 + 6; bx.fillStyle = '#3a2a1a'; bx.fillRect(x, 150, 2, 34); bx.fillRect(x + 46, 150, 2, 34); bx.fillStyle = ['#8a2a3a', '#2a5a6a', '#6a5a2a'][i % 3]; bx.beginPath(); bx.moveTo(x - 4, 152); bx.lineTo(x + 24, 140); bx.lineTo(x + 52, 152); bx.fill(); bx.fillStyle = '#5a3a24'; bx.fillRect(x, 172, 48, 6); luz3(x + 24, 160, 26, '#ffb060', 0.25); }
  bx.fillStyle = '#1e3448'; bx.fillRect(0, 212, W, 28); for (let x = 0; x < W; x += 8) { bx.fillStyle = '#2a4a64'; bx.fillRect(x + (Math.floor(t / 10) % 8), 218 + (x % 3) * 5, 4, 1); }   // canal
  vinheta3(0.75);
}

// ---------- os passos de história na SEDE ----------
HIST_EXTRA3.push(() => {
  const F = G.flags; if (!F.c2Fim3) return null;
  if (!F.c3Ovo3) return { nm: 'O ovo e o frio', d: 'O Otávio passou a noite lendo sobre ovos de dragão. Ele tem uma lista. E uma cara de preocupação.', run: c3Ovo3 };
  if (!F.c3Tiago3) return { nm: 'O Número Trinta', d: 'Alguém subiu a estrada a pé, com uma mochila e sem o uniforme da Coroa.', run: c3Tiago3 };
  if (!F.c3Estrada3) return { nm: 'A estrada de Auren', d: ovo3().calor >= 40 ? 'A Audiência é em Auren. O ovo vai junto, dentro do baú.' : 'A Audiência é em Auren. (O ovo está frio demais para viajar: aqueça até 40.)', run: c3Estrada3 };
  if (!F.c3Fim3) return { nm: 'Voltar para Auren', d: 'A capital espera. O ovo vai junto.', run: aurenHub3 };
  return null;
});
async function c3Ovo3() {
  G.flags.c3Init3 = true; ovo3(); G.cap3 = 3;
  await fadeOut(16); V.scene = 'card3'; const p = cartao3(['CAPÍTULO 3', 'A Cadeira do Mar'], { n: 220 }); await fadeIn(30); await p;
  G.humano3 = false;
  cena3(t => { bgVale3(t, 'manha'); }, [atorEu(110, 176), { x: 128, y: 178, img: t => ovoArtG3(t, 1) }, atorLume3(150, 170), { x: 186, y: 174, img: t => otavioArt(Math.floor(t / 24)) }]); await fadeIn(20);
  await say('* De manhã, o ovo está em cima de uma almofada, do lado da tampa aberta. A almofada é da Lume. Ninguém perguntou.');
  await say('Três livros. Dois dizem coisas diferentes. Um diz que dragão nasce de pedra, mas esse eu acho que é poesia. — O que os três concordam: CALOR. Sempre. Sem parar.', 'otavio');
  await say('Ovo de dragão esfria, o filhote dorme. Esfria demais, ele... esquece de nascer por um tempo. E nasce diferente.', 'otavio');
  await say('Diferente como?', 'lume');
  await say('Com o que esquentou ele. Fogo de forja faz um. Luz faz outro. Frio, outro. Um livro diz que já nasceu dragão de tempestade porque a mãe chocou no alto de um raio. — Esse eu também acho que é poesia.', 'otavio');
  await say('[Eu estou medindo a temperatura da casca. Calor ' + ovo3().calor + '. Ele cai quando a gente sai de casa. Sobe com forja, fogueira, a luz da Lume à noite, e histórias. Sim. Histórias. Ele escuta.]', 'sis');
  await say('[E quando você apanha de fogo ou de gelo com ele aí dentro, ele SENTE. Isso também conta.]', 'sis');
  await say('Então ele vai ser o que a gente fizer dele. — Que medo.', 'me');
  await say('Que lindo, você quer dizer.', 'lume');
  await say('[Nova opção na sede: O OVO. O que você usar para aquecer decide o que ele vai ser. Não tem resposta certa.]', 'sis');
  G.flags.c3Ovo3 = true;
}
async function c3Tiago3() {
  G.humano3 = true;
  cena3(t => bgVale3(t), [atorEu(100, 172), atorLume3(140, 170), atorSp('rita', 64, 170), atorSp('tiago', 220, 172)]); await fadeIn(16);
  await say('* Ele sobe a estrada a pé, sem cavalo, sem escolta, com a mochila torta e a espada enrolada num pano. Sem o uniforme azul.');
  await say('Oi. — Eu trouxe pão. Do Afonso não é, mas é pão.', 'tiago');
  await say('Cadê a farda, Trinta?', 'rita');
  await say('Devolvi. Eles mandaram eu vir buscar você pra Audiência. "Com escolta e com cortesia." — Eu perguntei se a cortesia vinha com corrente. Não responderam.', 'tiago');
  await say('* Ele desenrola a espada. No lugar do número gravado na lâmina, tem uma raspagem funda, feita à mão.', 'n');
  await say('Eu fui o número trinta deles. Agora eu sou só Tiago. — Se vocês aceitarem um Tiago, é claro.', 'tiago');
  await say('[Herói da Coroa, desertor da Coroa, convidado para uma Audiência da Coroa. Isso não é um currículo, é uma confissão.]', 'sis');
  const r = await escolhaD20('* O vale inteiro está olhando. O menino da colher de pau também.', [
    { curto: 'Aceitar na hora', txt: '"Aceito. A gente precisa de alguém que sabe como a Coroa pensa."' },
    { curto: 'Ler se é armadilha', txt: '(Entender se ele veio mesmo sozinho.)', teste: { pericia: 'intuicao', cd: 12 } },
    { curto: 'Brincar com ele', txt: '"Só se você aguentar a sopa de raiz."', teste: { pericia: 'persuasao', cd: 10 } }], 'n');
  if (r.i === 1 && r.r && r.r.ok) await say('* Ele veio sozinho. Ele andou dois dias. Os pés dele estão em carne viva e ele não disse nada.');
  if (r.i === 2 && r.r && r.r.ok) await say('Eu aguento qualquer coisa. Eu fui herói da Coroa. — Que sopa é essa? Por que o Afonso está sorrindo assim?', 'tiago');
  entraTiago3(); darEquip3('espadaTrinta'); darEquip3('escudoBalde');
  sfx('item'); await say('[O TIAGO entrou no grupo. Ele protege quem está COLADO nele (Interpor) e quebra escudo como ninguém (Golpe do Trinta). Sede: FORMAÇÃO escolhe quem sai com você: o baú e mais dois.]', 'sis');
  await say('Antes de ir pra capital, eu quero ver como ele luta. — Bosque Velho. Javali. Agora.', 'rita');
  for (const m of G.grupo3) m.hp = m.mhp;
  const party = [G.grupo3.find(m => m.id === 'bau'), G.grupo3.find(m => m.id === 'tiago'), G.grupo3.find(m => m.id === 'rita') || G.grupo3[1]];
  G.flags.tutTiago3 = false;
  await lutaVila3({ inimigos: ['javali', 'javali', 'javali'], seed: 3101, bioma: 'bosque', hora: hora3(), party, obrigatoria: true, tutTiago: true });
  cena3(t => bgBosque3(t), [atorEu(100, 172), atorSp('rita', 64, 170), atorSp('tiago', 150, 172)]); await fadeIn(16);
  await say('Ele entra na frente dos outros. Sempre. Isso é bom e é um problema.', 'rita');
  await say('É o que eu sei fazer. A Coroa me ensinou a entrar na frente. Só não disse na frente de QUEM.', 'tiago');
  G.flags.c3Tiago3 = true;
}
{ const _mvT = menuVez3; menuVez3 = async function (u) { if (AR && u && u.id === 'tiago' && !G.flags.tutTiago3) { G.flags.tutTiago3 = true; await say('[Vez do TIAGO. INTERPOR: até a próxima vez dele, golpe em aliado COLADO nele vem nele, mais fraco. GOLPE DO TRINTA: tira 2 de escudo, fraco ou não. Fique colado em quem apanha.]', 'sis'); } return _mvT.apply(this, arguments); }; }

async function c3Estrada3() {
  if (ovo3().calor < 40) { await say('[Não. Ele está a ' + ovo3().calor + '. Dois dias de estrada assim e ele dorme de vez. Aqueça antes: forja, fogueira, a luz da Lume à noite.]', 'sis'); return; }
  G.humano3 = true;
  cena3(t => bgVale3(t), [atorEu(110, 172), atorLume3(146, 170), atorSp('rita', 70, 170), atorSp('tiago', 190, 172)]); await fadeIn(16);
  await say('* Quem fica: o Afonso, a Zélia, o Otávio (ele vai escrever para a Cátedra, ou não, ou sim) e o menino da colher de pau, que agora é "capitão do portão".');
  if (G.flags.sabreFica3) await say('* A Sabre, que dorme do lado de fora do muro, levanta uma mão quando vocês passam. É o mais perto de "boa viagem" que ela sabe dizer.');
  await say('Dois dias de estrada até Auren. O ovo vai dentro de você. — Se ele chutar, me avisa.', 'lume');
  await mudaCalor3(-12);
  G.hora3 = Math.floor(hora3() / 1440) * 1440 + 1440 + 15 * 60;
  await fadeOut(16);
  cena3(t => bgEstrada3(t, 'tarde'), [atorEu(100, 176), atorLume3(130, 172), atorSp('rita', 70, 172), atorSp('tiago', 160, 174)]); await fadeIn(16);
  await say('* No segundo dia, numa curva da estrada, uma cancela de madeira. Uma placa pintada à mão: "PEDÁGIO DO BAÚ. 5 COBRES. ELE MORDE."');
  await say('* Atrás da cancela, quatro sujeitos dentro de caixotes pintados de marrom, com dentes vermelhos desenhados. E um quinto dentro de um baú de verdade, com ferragem dourada pintada de tinta.');
  await say('PARADOS! Este é o temido BAÚ DO VÃO! Quem passa paga, quem não paga é... guardado! — Bwahaha. Bwa. Ha.', 'pedagio');
  await say('...', 'me');
  await say('[Ele está usando você como fantasia. Mal feita. A fechadura dele é uma fivela de cinto.]', 'sis');
  await say('Você tá vendo isso? TEM FÃ-CLUBE. Tem FANTASIA. — Eu nunca tive fantasia. Eu era o número trinta.', 'tiago');
  const r = await escolhaD20('* O "Baú do Pedágio" bate o porrete na tampa de madeira. Ela solta um pedaço.', [
    { curto: 'Abrir a tampa', txt: '(Abrir a SUA tampa. Devagar. Toda.)', teste: { pericia: 'intimidacao', cd: 14 } },
    { curto: 'Pagar 5 cobres', txt: '"Cinco cobres pela piada. Vale."' },
    { curto: 'Desmascarar', txt: '"Essa fechadura é uma fivela de cinto."', teste: { pericia: 'enganacao', cd: 12 } }], 'n');
  let inim = ['bauPedagio', 'imitador', 'imitador', 'imitador', 'imitador'];
  if (r.i === 1) { G.cobres3 = Math.max(0, (G.cobres3 || 0) - 5); await say('...Ele PAGOU. O baú de verdade PAGOU o pedágio do baú. — Pessoal. Pessoal, acho que a gente tá em apuros.', 'pedagio'); await say('* Eles atacam mesmo assim. Ninguém nunca disse que fã-clube é inteligente.'); }
  else if (r.r && r.r.ok) {
    if (r.i === 0) { inim = ['bauPedagio', 'imitador', 'imitador']; await say('* Você abre a tampa. Toda. Com os dentes. Com o escuro lá dentro. Com o ovo brilhando lá no fundo como um olho. Dois caixotes saem correndo pela estrada, ainda dentro dos caixotes.'); }
    else { inim = ['bauPedagio', 'imitador', 'imitador', 'imitador']; await say('...É uma fivela linda, tá? Era do meu pai! — PEGA ELES!', 'pedagio'); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); }
  } else if (r.r) await say('* O "Baú do Pedágio" ri tão alto que a tampa de madeira cai. Ele põe de volta com dignidade.');
  await lutaVila3({ inimigos: inim, seed: 3203, bioma: 'estrada', hora: hora3(), obrigatoria: true });
  cena3(t => bgEstrada3(t, 'tarde'), [atorEu(100, 176), atorLume3(130, 172), atorSp('rita', 70, 172), atorSp('tiago', 160, 174), { x: 196, y: 180, img: t => bauPedagioArt(0, '') }]); await fadeIn(16);
  await say('Tá bom, tá bom! A gente só queria cobrar pedágio com fama! Todo mundo em Auren tá fazendo dinheiro com o senhor, por que a gente não?', 'pedagio');
  await say('Todo mundo?', 'me');
  await say('Tem boneco de baú na feira. Tem pão em formato de baú. Tem uma peça de teatro onde o senhor engole um dragão! — Eu vi a peça três vezes. Chorei em duas.', 'pedagio');
  await say('[...Engole um dragão. Interessante. Eles não sabem nada e acertaram uma coisa.]', 'sis');
  await say('* O ovo dá uma batida. Só uma. Como quem ri baixinho.');
  G.flags.c3Estrada3 = true;
  return aurenHub3(true);
}

// ---------- AUREN: hub próprio ----------
async function aurenHub3(chegada) {
  if (chegada || !G.flags.c3Auren3) await chegadaAuren3();
  for (;;) {
    if (G.flags.c3Fim3) return;
    const noite = ['noite', 'madrugada'].includes(fase3()), dia = !noite;
    G.humano3 = dia;
    cena3(t => { bgAurenRua3(t); for (const h of SEDE_HUD3) h(t); }, [atorEu(110, 176), atorLume3(146, 172), atorSp(G.grupo3[2] && G.grupo3[2].id === 'tiago' ? 'tiago' : 'rita', 74, 172)]);
    if (V.fade > 0.5) await fadeIn(14);
    const F = G.flags, ops = [];
    if (!F.c3Audiencia3) ops.push({ k: 'aud', label: dia ? '> A Audiência' : 'A Audiência (de dia)', disabled: !dia, d: dia ? 'O Palácio da Lanterna. O Chanceler espera.' : 'A Coroa só recebe de dia.' });
    else if (!F.c3Salao3) ops.push({ k: 'salao', label: '> O Salão dos Pilares', d: 'O Chanceler disse que alguém queria ver você lá.' });
    else ops.push({ k: 'volta', label: noite ? '> Voltar pelo mercado' : 'Voltar (à noite)', disabled: !noite, d: noite ? 'Sair da cidade pela feira noturna, sem chamar atenção.' : 'De dia tem gente demais. Saiam à noite, pela feira.' });
    ops.push({ k: 'rua', label: 'Rua das Lanternas', d: 'Ver como a capital fala de você.' });
    ops.push({ k: 'loja', label: 'Mercado', disabled: noite, d: noite ? 'De noite, só a feira noturna (e ela não é para compras).' : 'Frascos, tinta, e um carvão especial para o ovo.' });
    ops.push({ k: 'sino', label: 'O campanário', disabled: dia, d: dia ? 'A torre do sino velho. Dizem que ele toca sozinho às três da manhã.' : 'A torre do sino velho. Já é noite.' });
    ops.push({ k: 'ovo', label: 'O ovo', d: 'Ver e aquecer o ovo (aqui não tem forja nem fogueira).' });
    ops.push({ k: 'esperar', label: noite ? 'Dormir (estalagem)' : 'Esperar a noite', d: noite ? 'Estalagem: 20 cobres. Cura todo mundo; o ovo dorme quentinho. Acorda de manhã.' : 'Passar a tarde numa taverna até escurecer.' });
    if (FORMA_OK3()) ops.push({ k: 'formacao', label: 'Formação', d: 'O baú e mais dois.' });
    ops.push({ k: 'equip', label: 'Grupo e equipamento', d: 'Trocar equipamento.' });
    ops.push({ k: 'salvar', label: 'Salvar', d: 'Guardar o jogo.' });
    const i = await list({ x: -OXW() + Math.max(6, W - 156), y: 40, w: 150, title: 'Auren · ' + horaFmt3(), items: ops, desc: n => ops[n] && ops[n].d, descY: 200, allowDisabled: true });
    if (i < 0) continue; const k = ops[i].k; if (ops[i].disabled) { sfx('cancel'); continue; }
    if (k === 'aud') await audiencia3();
    else if (k === 'salao') await salaoPilares3();
    else if (k === 'volta') { await feiraNoturna3(); if (G.flags.c3Fim3) { await fimCap3_3(); return; } }
    else if (k === 'rua') await ruaLanternas3();
    else if (k === 'loja') await lojaAuren3();
    else if (k === 'sino') await campanario3();
    else if (k === 'ovo') await telaOvoAuren3();
    else if (k === 'esperar') await esperarAuren3(noite);
    else if (k === 'formacao') await telaFormacao3();
    else if (k === 'equip') await telaEquip3();
    if (k === 'salvar') { sfx('item'); await say('* Salvo. Auren, ' + horaFmt3() + '.'); }
    salvar3();
  }
}
// a sede deixa voltar para Auren se o jogo foi salvo lá (continuar)
{ const _cap2 = capitulo2_3; capitulo2_3 = async function (ret) { if (G.flags && G.flags.c3Estrada3 && !G.flags.c3Fim3) { vila3(); await aurenHub3(false); } return _cap2.apply(this, arguments); }; }
async function chegadaAuren3() {
  G.humano3 = true; G.hora3 = Math.floor(hora3() / 1440) * 1440 + 17 * 60;
  await fadeOut(16);
  cena3(t => bgAurenPortao3(t, 'tarde'), [atorEu(110, 178), atorLume3(146, 176), atorSp('rita', 76, 176), atorSp('tiago', 180, 178)]); await fadeIn(24);
  await say('* AUREN. A Capital Acesa. A muralha tem uma lanterna em cima de cada torre, e todas acendem na mesma hora, como se alguém respirasse.');
  await say('* No portão, os guardas olham a sua forma de gente, depois olham de novo, depois um deles cutuca o outro e aponta para o cartaz pregado na guarita. Ninguém se mexe.');
  await say('Eles não vão prender você. — Você tem convite. E eles têm medo. As duas coisas ao mesmo tempo, isso é Auren inteira.', 'tiago');
  await say('* Uma fila de crianças passa correndo com caixotes na cabeça. "EU SOU O BAÚ!" "NÃO, EU SOU O BAÚ, VOCÊ É O DRAGÃO!"');
  await say('Eu quero um caixote.', 'lume');
  G.flags.c3Auren3 = true; salvar3();
}
async function ruaLanternas3() {
  const noite = ['noite', 'madrugada'].includes(fase3()), n = (G.flags.c3Rua3 = (G.flags.c3Rua3 || 0) + 1);
  cena3(t => bgAurenRua3(t), [atorEu(100, 176), atorLume3(136, 174), { x: 168, y: 178, img: t => imitadorArt(Math.floor(t / 20), '') }]);
  if (n === 1) {
    await say('* O bardo da esquina reconhece você na primeira nota. Ele não para de tocar. Ele toca MAIS ALTO.');
    await say('🎵 "E o baú de TRÊS METROS abriu a tampa pro mar, e o farol, de vergonha, voltou a brilhar!" 🎵'.replace(/🎵/g, '~'), 'bardo');
    await say('Três metros.', 'me');
    await say('Licença poética! — O senhor quer uma cópia da letra? Assinada? Eu assino, o senhor assina, vale o dobro.', 'bardo');
    await say('* Um menino puxa a sua manga. Ele segura um pão em formato de baú, com uma cara feliz desenhada de glacê.');
    await say('Moço. Você conhece o Baú? De verdade? Ele é bonzinho? Minha mãe diz que ele come gente ruim e devolve gente boa.', 'menino');
    const r = await escolhaD20('* O menino espera. O bardo parou de tocar para ouvir.', [
      { curto: 'Dizer a verdade', txt: '"Ele tenta ser. Nem sempre consegue. Mas tenta."' },
      { curto: 'Fazer mistério', txt: '"Dizem que ele está mais perto do que você pensa."', teste: { pericia: 'enganacao', cd: 11 } },
      { curto: 'Mostrar a tampa', txt: '(Deixar a forma humana piscar, só um segundo.)', teste: { pericia: 'arcanismo', cd: 13, so: ['bau'] } }], 'n');
    if (r.i === 2 && r.r && r.r.ok) { await say('* Por um segundo, no lugar do moço, um baú com olhos vermelhos. O menino arregala os olhos, segura o pão com as duas mãos e diz, sério: "eu NÃO vou contar pra ninguém". Depois sai correndo para contar pra todo mundo.'); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); await say('[+1 Inspiração.]', 'sis'); }
    else if (r.i === 0) await say('Tenta já tá bom. Meu pai também tenta. — Toma. É de nozes.', 'menino');
    else await say('* O menino olha para os lados, assustado e feliz, e some na multidão com o pão em cima da cabeça.');
  } else {
    const L = [
      ['* Numa banca: bonecos de baú de pano, de madeira, de lata. Um deles tem dois metros e uma placa "TAMANHO REAL". Não é.', null],
      ['* Dois guardas discutem baixo numa esquina: "...e se ele quiser a cadeira?" "Que cadeira?" "A DO MAR, idiota."', null],
      ['* Uma senhora oferece um baú vazio "abençoado pelo próprio" para guardar enxoval. Você não abençoou nada. Ela vende três enquanto você olha.', null],
      [noite ? '* De noite, as lanternas da rua acendem todas no mesmo segundo. A Lume aperta a sua mão. Ela não gosta de luz que obedece assim.' : '* Um cartaz novo, ainda com cola fresca: "DOBRADOR DE ESPAÇO. VIVO. RECOMPENSA DOBRADA." Embaixo, alguém escreveu a lápis: "não".', null]];
    const [s] = L[(n - 2) % L.length]; await say(s);
  }
}
async function lojaAuren3() {
  const ITENS = [{ k: 'frasco', nm: 'Frasco de Âmbar (com selo)', p: 30, d: 'Cura 45%. Com o selo da Coroa e imposto.' }, { k: 'tinta', nm: 'Tinta Azul', p: 25, d: 'Devolve 30 PM.' }, { k: 'pluma', nm: 'Pena de Fênix?', p: 90, d: 'Levanta um aliado caído. É de galinha dourada.' }, { k: 'carvao', nm: 'Carvão de Forja Real', p: 50, d: 'Para o ovo: +40 de calor, Brasa +2.' }, { k: 'velaCera', nm: 'Vela de Cera de Abelha', p: 35, d: 'Para o ovo: +25 de calor, Luz +1, Âmbar +1. Cheiro de igreja.' }];
  for (;;) {
    const ops = ITENS.map(o => ({ label: o.nm, right: o.p + 'c', disabled: (G.cobres3 || 0) < o.p, d: o.d + ' (você tem ' + (G.cobres3 || 0) + ' cobres)' }));
    const i = await list({ x: -OXW() + Math.max(6, (W - 220) / 2), y: 50, w: 220, title: 'Mercado de Auren · ' + (G.cobres3 || 0) + ' cobres', items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true });
    if (i < 0) return; const o = ITENS[i]; if ((G.cobres3 || 0) < o.p) { sfx('cancel'); continue; }
    G.cobres3 -= o.p; sfx('item');
    if (o.k === 'carvao') { ovo3().af.brasa += 2; await mudaCalor3(40, true); await say('* O carvão real queima azul e sem fumaça. O ovo bebe o calor como quem bebe água.'); }
    else if (o.k === 'velaCera') { const O = ovo3(); O.af.luz += 1; O.af.ambar += 1; await mudaCalor3(25, true); await say('* A vela de cera queima devagar ao lado da casca. A Lume fica olhando a chama, quieta, por muito tempo.'); }
    else { itens3()[o.k] = (itens3()[o.k] || 0) + 1; }
  }
}
async function telaOvoAuren3() {
  for (;;) {
    const O = ovo3(), noite = ['noite', 'madrugada'].includes(fase3()), dia = Math.floor(hora3() / 1440);
    const ops = [
      { k: 'lume', label: 'Na luz da Lume', right: '+25', disabled: !noite, d: noite ? '+25 calor, Luz +2.' : 'Só à noite.' },
      { k: 'hist', label: 'Contar uma história', right: '+6', disabled: O.hoje === dia, d: O.hoje === dia ? 'Já contou hoje.' : '+6 calor, Âmbar +1.' }];
    const afTxt = Object.entries(O.af).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([e, n]) => AF3[e].nm + ' ' + n).join(', ');
    const i = await list({ x: -OXW() + Math.max(6, (W - 200) / 2), y: 60, w: 200, title: 'O ovo · calor ' + O.calor + '/100', items: ops, desc: n => (ops[n] ? ops[n].d + '\n' : '') + 'Afinidades: ' + afTxt + '. (No Mercado tem carvão e vela.)', descY: 190, allowDisabled: true });
    if (i < 0) return; if (ops[i].disabled) { sfx('cancel'); continue; }
    sfx('item');
    if (ops[i].k === 'lume') { O.af.luz += 2; await mudaCalor3(25, true); await say('* No quarto da estalagem, a Lume vira lustre e abraça o ovo. Lá fora, as lanternas da cidade obedecem. A dela, não.'); }
    else { O.hoje = dia; O.af.ambar += 1; await mudaCalor3(6, true); await say('* Você conta ao ovo a história de uma cidade inteira acesa à mão, bairro por bairro. Ele escuta até o fim.'); }
  }
}
async function esperarAuren3(noite) {
  await fadeOut(16);
  if (noite) {
    if ((G.cobres3 || 0) < 20) { await say('* Sem cobre para a estalagem. Vocês dormem num celeiro atrás do mercado. O ovo dorme dentro do baú. Ninguém cura tanto quanto queria.'); for (const m of G.grupo3) m.hp = Math.max(m.hp, Math.round(m.mhp * 0.7)); }
    else { G.cobres3 -= 20; for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; } }
    ovo3().af.ambar += 1; await mudaCalor3(12, true);
    G.hora3 = (Math.floor(hora3() / 1440) + (hora3() % 1440 >= 12 * 60 ? 1 : 0)) * 1440 + 8 * 60;
  } else { G.hora3 = Math.floor(hora3() / 1440) * 1440 + 20 * 60; await mudaCalor3(-4, true); }
}
async function campanario3() {
  G.humano3 = false;
  cena3(t => bgCampanario3(t), [atorEu(96, 178), atorLume3(150, 176)]); await fadeIn(16);
  if (!G.flags.c3Sino3) {
    await say('* A torre está fechada há anos. O padre de Auren diz que o sino rachou numa noite de inverno, sozinho, sem ninguém tocar. Desde então, ele não toca. Quase.');
    await say('* Três da manhã. O sino não balança. Mas ele SOA. Baixo. Grave. Como alguém que pigarreia no escuro.');
    const r = await escolhaD20('* O som para quando você chega perto. Como se o sino tivesse... prestado atenção.', [
      { curto: 'Ler o bronze', txt: '(Ler o sino com o Vão.)', teste: { pericia: 'arcanismo', cd: 15, so: ['bau'] } },
      { curto: 'Encostar a tampa', txt: '(Encostar a tampa no bronze, como quem escuta uma parede.)', teste: { pericia: 'percepcao', cd: 13 } },
      { curto: 'Ir embora', txt: '(Deixar o sino em paz.)' }], 'n');
    if (r.r && r.r.ok) {
      await say('[...Tem alguém DENTRO do bronze. Muito velho. Mais velho que a Coroa. Ele não está dormindo: está ESPERANDO.]', 'sis');
      await say('* Uma nota só. Funda. Que você sente nos dentes. Uma pergunta, numa língua que não é língua.');
      await say('[Ele perguntou se você é "o recipiente que anda". — Eu não respondi. Vamos embora. Agora. Por favor.]', 'sis');
      G.flags.c3SinoLido3 = true;
    } else if (r.r) await say('* Nada. Só bronze frio e uma rachadura que desce torta até a boca do sino. Mas a Lume não quer ficar. Ela diz que a torre está "olhando".');
    else await say('* Você vai embora. Atrás de você, o sino pigarreia de novo. Mais baixo. Quase decepcionado.');
    G.flags.c3Sino3 = true;
  } else await say(G.flags.c3SinoLido3 ? '* O sino continua quieto. Quando você entra, ele faz um som curto, como quem cumprimenta. Ainda não é hora. Ele sabe. Você também.' : '* O sino rachado, a lua na janela, a poeira. Nada responde. Por enquanto.');
  G.humano3 = true;
}

// ---------- a Audiência ----------
async function audiencia3() {
  G.humano3 = true;
  cena3(t => bgAudiencia3(t), [atorEu(110, 178), atorLume3(146, 176), { x: 120, y: 118, img: t => chancelerArt(Math.floor(t / 30)) }]); await fadeIn(24);
  await say('* O Palácio da Lanterna. Colunas que somem no escuro, tapete vermelho, tochas que tremulam com o vento das portas. No alto dos degraus, uma cortina grossa. E atrás dela, uma luz.');
  await say('* As tochas tremulam. A luz atrás da cortina não. Nem uma vez.');
  await say('Portador do Vão. — Sua Majestade, a Lanterna Que Não Se Apaga, agradece a sua vinda. Eu sou o Chanceler Ilídio Vaz. Ela fala por mim, hoje.', 'chanceler');
  await say('Ela não vai sair dali?', 'lume');
  await say('Sua Majestade não sai, senhorita. Sua Majestade ILUMINA. — Vamos ao que interessa.', 'chanceler');
  await say('* Ele desenrola um pergaminho comprido. Tão comprido que a ponta desce os degraus.');
  await say('A Coroa reconhece o vale como TERRA PROTEGIDA. Nenhum caçador, nenhum cartaz, nenhuma recompensa. Em troca: o Portador do Vão aceita o título de MAGO DO REINO.', 'chanceler');
  await say('E se apresenta à Cátedra uma vez por mês para... estudo. Uma ficha. Uns desenhos. Uns círculos. Nada que doa.', 'chanceler');
  await say('E entrega à Coroa, para guarda, qualquer achado de valor que diga respeito ao reino. — Qualquer achado.', 'chanceler');
  await say('[Ele olhou para a sua tampa quando disse "achado". Duas vezes.]', 'sis');
  const r = await escolhaD20('* A sala inteira espera. A luz atrás da cortina não se mexe.', [
    { curto: 'Ler o Chanceler', txt: '(Entender o que ele não está dizendo.)', teste: { pericia: 'intuicao', cd: 15 } },
    { curto: 'Perguntar dos caçadores', txt: '"Quem paga os caçadores, Chanceler? Com cera dourada?"', teste: { pericia: 'persuasao', cd: 16 } },
    { curto: 'Encarar a cortina', txt: '(Olhar direto para a luz atrás da cortina.)', teste: { pericia: 'vigor', cd: 14 } }], 'n');
  if (r.i === 0) {
    if (r.r && r.r.ok) { await say('* Ele não sabe do ovo. Ele sabe que existe ALGUMA COISA. Alguém mandou ele perguntar "qualquer achado" sem dizer qual. Ele está com medo de errar a pergunta.'); G.flags.c3LeuChan3 = true; }
    else await say('* Ele é uma parede bem educada. Você não lê nada além de um homem que dorme pouco.');
  } else if (r.i === 1) {
    if (r.r && r.r.ok) { await say('...A Coroa não paga caçador. A Coroa NUNCA precisou pagar caçador. — Cera dourada... muita gente usa cera dourada. Muita gente rica.', 'chanceler'); await say('* Ele engoliu em seco antes de "muita gente". Ele está mentindo, ou está com medo de quem não está mentindo.'); }
    else await say('Caçadores são um problema do campo, Portador. Aqui é o palácio. Aqui não há caçadores. Só cortesia.', 'chanceler');
  } else {
    if (r.r && r.r.ok) { await say('* Você olha. A luz olha de volta. Não é como uma lanterna: é como um OLHO que não pisca. Por um instante, a voz de âmbar fica tão quieta que você acha que ela foi embora.'); await say('[...Desculpe. Eu estou aqui. — Eu só não gosto dessa luz.]', 'sis'); G.flags.c3OlhouLuz3 = true; }
    else await say('* A luz é forte demais para olhar. Seus olhos de gente lacrimejam. O Chanceler sorri de leve, como se já tivesse visto muita gente tentar.');
  }
  const c = await escolhaD20('* "Então, Portador?"', [
    { curto: 'Aceitar com condição', txt: '"Aceito o título. Sem ficha, sem Cátedra, sem achado nenhum."', teste: { pericia: 'persuasao', cd: 14 } },
    { curto: 'Recusar com educação', txt: '"Obrigado. O vale se protege sozinho."' },
    { curto: 'Pedir tempo', txt: '"Eu respondo depois de conhecer a cidade."' }], 'n');
  if (c.i === 0 && c.r && c.r.ok) { await say('...Sua Majestade aceita. O título, sem cláusulas. — Por enquanto.', 'chanceler'); G.flags.c3Aceitou3 = 'titulo'; await say('* Ele assina sem olhar a luz. Ninguém ali olha a luz para assinar.'); }
  else if (c.i === 0) { await say('A Coroa não negocia cláusulas, Portador. Ou tudo, ou o campo. — Mas não precisa responder hoje.', 'chanceler'); G.flags.c3Aceitou3 = 'nao'; }
  else if (c.i === 1) { await say('O vale se protege sozinho. — Que interessante. Que corajoso. Que... campo.', 'chanceler'); G.flags.c3Aceitou3 = 'recusou'; }
  else { await say('Tempo. — Claro. A Coroa tem todo o tempo do mundo, Portador. Literalmente.', 'chanceler'); G.flags.c3Aceitou3 = 'tempo'; }
  await say('Uma última coisa. Há alguém no Salão dos Pilares que pediu para ver você. Não é comum alguém DE LÁ pedir. Eu iria, se fosse o senhor.', 'chanceler');
  G.flags.c3Audiencia3 = true; salvar3();
}

// ---------- o Salão dos Pilares ----------
async function salaoPilares3() {
  G.humano3 = true;
  cena3(t => bgSalao3(t), [atorEu(110, 178), atorLume3(146, 176), atorSp('rita', 76, 176)]); await fadeIn(24);
  await say('* O Salão dos Pilares. Oito cadeiras em meia-lua, cada uma com um estandarte. Sete estão gastas de uso. A oitava tem poeira, conchas esculpidas no espaldar, e um estandarte azul desbotado.');
  await say('A cadeira do mar. Vazia há trezentos anos. O último que sentou ali sumiu numa viagem. — Ninguém fala o nome dele.', 'tiago');
  await say('* No chão, gravado na pedra, na frente da oitava cadeira, alguém riscou com faca, muitas vezes, uma palavra só. Riscos de mãos diferentes. Uns velhos. Uns desta semana.');
  await say('* "BAÚ."');
  await say('[...Eles estão escrevendo você na cadeira. Os guardas, os criados, as crianças que entram escondidas. Isso não é um título. É uma reza.]', 'sis');
  await say('* Uma voz grave, de dentro da sombra atrás das cadeiras, como uma pedra rolando morro abaixo devagar:');
  await say('Eu pedi para o deixarem entrar. — Não vim ver você, mímico. Vim ver o que você CARREGA.', 'brann');
  cena3(t => bgSalao3(t), [atorEu(96, 178), atorLume3(130, 176), atorSp('rita', 62, 176), { x: 184, y: 182, img: t => brannArt(Math.floor(t / 40)) }]);
  await say('* Ele é enorme. Escamas cor de chumbo, chifres de osso velho, asas pequenas demais para voar. O chão range quando ele se apoia. É BRANN ESCAMA-DE-CHUMBO. O Guerreiro Dragão Pesado. Um dos Oito.');
  await say('Ele dormiu numa ponte e acabou uma guerra. — É ele. É ELE MESMO.', 'tiago');
  await say('Eu sinto o cheiro do meu povo em você, mímico. Uma casca. Quente. Batendo.', 'brann');
  const r = await escolhaD20('* Ele se abaixa até os olhos dele ficarem na altura da sua tampa. Cada olho é do tamanho de um punho.', [
    { curto: 'Mostrar o ovo', txt: '(Abrir a tampa e mostrar o ovo.)' },
    { curto: 'Negar', txt: '"Eu não carrego nada."', teste: { pericia: 'enganacao', cd: 20 } },
    { curto: 'Perguntar dele', txt: '"O que o senhor sabe de quem vendeu esse ovo?"', teste: { pericia: 'persuasao', cd: 13 } }], 'n');
  if (r.i === 1 && !(r.r && r.r.ok)) await say('Chumbo não ouve mentira, mímico. Chumbo AFUNDA nela. — Abre.', 'brann');
  if (r.i === 1 && r.r && r.r.ok) await say('...Você mente bem para um baú. Mas o ovo bateu enquanto você mentia. Ele não sabe mentir ainda. — Abre.', 'brann');
  if (r.i === 2 && r.r && r.r.ok) { await say('Sei que foi roubado de um ninho do Norte há uma estação, e que nenhum dragão vende filho. Sei que alguém em Auren comprou. E sei que quem vendeu mora na feira noturna e usa chapéu alto.', 'brann'); G.flags.c3PistaLeilao3 = true; }
  G.humano3 = false;
  cena3(t => bgSalao3(t), [atorEu(96, 180), { x: 114, y: 182, img: t => ovoArtG3(t, 2) }, atorLume3(130, 176), { x: 184, y: 182, img: t => brannArt(Math.floor(t / 40)) }]);
  await say('* A tampa abre. O ovo está lá dentro, ' + (ovo3().calor >= 50 ? 'quente e brilhando em ' + AF3[afMaior3()].nm.toLowerCase() + '.' : 'morno demais, com os veios fracos.'));
  await say('* Brann fica muito tempo olhando. Quando fala de novo, a voz dele é mais baixa. Quase um avô.');
  if (ovo3().calor >= 50) await say('Você está cuidando. — Bem. Do seu jeito estranho, mas bem. Ele vai nascer forte.', 'brann');
  else await say('Está frio. Você está tentando, eu vejo. Mas um ovo do meu povo precisa de mais do que boa vontade. Esquenta ele, mímico.', 'brann');
  await say('Os dragões do Norte vão querer ele de volta. Ou vão querer conhecer quem chocou. Ou os dois. — Quando ele nascer, venha me ver. Eu levo vocês até a Montanha.', 'brann');
  await say('O senhor não vai tomar ele?', 'lume');
  await say('Tomar um ovo de quem está dando calor para ele? Eu sou pesado, menina. Não sou burro.', 'brann');
  await say('* Ele se levanta. O chão agradece. Antes de sair, ele para na frente da oitava cadeira, olha os riscos no chão, e bufa uma risada que sacode a poeira das conchas.');
  await say('Um mímico. — O mundo está ficando interessante de novo.', 'brann');
  G.flags.c3Salao3 = true; G.flags.c3Brann3 = true; G.humano3 = true; salvar3();
  await say('[Agora vamos embora desta cidade. À noite, pela feira, sem cortejo. Eu não gosto de luz que não pisca.]', 'sis');
}

// ---------- a feira noturna e o Leiloeiro ----------
async function feiraNoturna3() {
  G.humano3 = true;
  cena3(t => bgMercado3(t), [atorEu(100, 178), atorLume3(136, 176), atorSp('rita', 66, 176), { x: 192, y: 176, img: t => leiloeiroArt(Math.floor(t / 30), '') }]); await fadeIn(20);
  await say('* A feira noturna de Auren vende o que a feira do dia finge que não existe. Lâmpadas de âmbar sem selo, mapas de masmorra, dentes de coisa grande. E, num palco de madeira, um homem de cartola e casaca de veludo vermelho, com um martelo de leilão.');
  await say('Senhoras e senhores, o lote da noite! Esperem! — Esperem. Ora, ora, ORA. Será possível? O DOBRADOR, em pessoa, na minha feira!', 'leiloeiro');
  await say('Benedito Lance-Alto, ao seu dispor. Eu vendo de tudo. Eu VENDI de tudo. Inclusive uma caixa de chumbo, quentinha, para um cliente que paga em cera dourada.', 'leiloeiro');
  if (G.flags.c3PistaLeilao3) await say('Chapéu alto. — Foi ele que vendeu o ovo.', 'rita');
  await say('Você vendeu um filho de dragão.', 'me');
  await say('Eu vendi um LOTE. O que tem dentro do lote é problema de quem arremata! — E agora o lote fugiu, a caixa de chumbo voltou vazia, e o meu cliente está... insatisfeito. Muito.', 'leiloeiro');
  await say('Ele quer o ovo de volta. Eu quero a minha reputação de volta. Vocês querem ir embora. — Ninguém vai sair contente. Rapazes!', 'leiloeiro');
  await say('* Capangas de broche dourado saem de trás das barracas. Um besteiro no telhado. As lanternas da feira se apagam uma por uma, menos as do palco.');
  await say('[CHEFE. Ele PAGA os capangas quando fica abaixo da metade (cura e Grito neles). Derrube os capangas antes. "LOTE FECHADO" sela o Vão; "VENDIDO!" é golpe preparado: saia das casas vermelhas. Fraco a LUZ.]', 'sis');
  await lutaVila3({ inimigos: ['leiloeiro', 'capanga', 'capanga', 'besteiro'], seed: 3301, bioma: 'clareira', cidade: true, hora: hora3(), obrigatoria: true, tensao: 15 });
  cena3(t => bgMercado3(t), [atorEu(100, 178), atorLume3(136, 176), atorSp('rita', 66, 176), { x: 192, y: 182, img: t => leiloeiroArt(0, '') }]); await fadeIn(16);
  await say('* Benedito está sentado no próprio palco, com a cartola amassada e o martelo partido ao meio.');
  await say('Tá bom. Tá bom! Eu não sei quem é! Ninguém sabe! — O pedido chega por baixo da porta, com cera dourada sem desenho. O pagamento chega do mesmo jeito. E sempre, SEMPRE, com cheiro de âmbar.', 'leiloeiro');
  await say('Cheiro de âmbar bom. Âmbar de verdade. Não de farmácia. — Isso é tudo o que eu sei, juro pela minha cartola.', 'leiloeiro');
  await say('[Âmbar de verdade é monopólio da Coroa. Quem tem âmbar de verdade para PERFUMAR uma carta...]', 'sis');
  await say('Muita gente rica, o Chanceler disse.', 'tiago');
  await say('Ou pouca gente. Muito rica.', 'rita');
  G.flags.c3Leilao3 = true; G.flags.c3Fim3 = true; salvar3();
}
async function fimCap3_3() {
  await fadeOut(16); G.hora3 = Math.floor(hora3() / 1440) * 1440 + 1440 * 2 + 9 * 60; await mudaCalor3(-12, true);
  G.humano3 = true;
  cena3(t => bgVale3(t, 'manha'), [atorEu(110, 172), atorLume3(146, 170), atorSp('rita', 70, 170), atorSp('tiago', 190, 172)]); await fadeIn(24);
  await say('* Dois dias depois, o vale aparece na curva da estrada. A fogueira acesa. A torre de vigia com o lampião. E o menino da colher de pau gritando "RAAAH" do portão.');
  await say('* O ovo bate três vezes dentro de você quando vocês passam pela paliçada. Três. Você conta.');
  await say('[Ele reconheceu a casa. — Ele sabe o que é casa. Já.]', 'sis');
  if (!G.flags.c3FimCard3) {
    G.flags.c3FimCard3 = true; await fadeOut(20); V.scene = 'card3';
    const p = cartao3(['FIM DO CAPÍTULO 3', 'A Cadeira do Mar'], { n: 220 }); await fadeIn(20); await p;
    await cartao3(['No Salão dos Pilares,', 'alguém risca a pedra de novo.', '', 'Na Montanha do Norte,', 'um dragão muito velho abre um olho.'], { n: 360 });
    await cartao3(['Capítulo 4 em produção.', '', 'O vale continua aberto:', 'o ovo, as expedições, a formação.'], { n: 300 });
    await fadeOut(16);
  }
  salvar3();
}
// conversas novas na sede
const CONV_EXTRA3 = [
  { k: 'tiago', label: 'Tiago', cond: temTiago3, run: async n => { const L = ['Eu dormi no barracão. O Otávio fala dormindo. Em latim, eu acho. Ou em ovo.', 'Sabe o que é bom aqui? Ninguém me chama de número. O menino da colher me chama de "moço do pão". Eu aceito.', 'Quando a Coroa mandar alguém de novo, e vai mandar, eu fico na frente. É o que eu faço. Mas dessa vez eu escolhi a frente.']; await say(L[(n - 1) % L.length], 'tiago'); } },
  { k: 'sabre', label: 'Sabre', cond: () => !!G.flags.sabreFica3, run: async n => { const L = ['Eu durmo do lado de fora do muro. Não insiste. — ...O Afonso deixa sopa no portão. Eu não pedi. Eu como.', 'Quem paga com cera dourada não perdoa caçador que falha. Se aparecer gente de capa cinza na estrada, me chama primeiro.', 'O ovo? Já vi muita coisa ser vendida, baú. Nunca vi ninguém cantar pra mercadoria. — Vocês são estranhos. Eu tô ficando.']; await say(L[(n - 1) % L.length], 'sabre'); } }
];
