// ================= T3: MAIS BICHOS PARA ENGOLIR (v14) =================
// Pedido do usuário: "nos outros mapas tem bichos bem variados para serem capturados? no primeiro só tem dois, mas durante o
// jogo gostaria que tivessem várias opções". Antes: 8 espécies (cão, javali, sapo, mariposa, lobo-de-geada, engrenagem,
// ponteiro, cuco). Agora: +6 NOVAS nas expedições (2 por região, entrando com o nível da expedição) e +5 que já existiam na
// história e passam a caber (gaivota e caranguejo de Salgema; brasa fria, fole frio e golem de escória do Fundo-de-Forja).
// Cada uma: arte, golpes de inimigo, golpe básico de criatura, 2 técnicas + 1 de BATIZADA, papel no time.
//  BOSQUE:   Ouriço-de-Musgo (tanque de espinho, nv 0) · Corvo-Ladrão (rouba brilho, voa, nv 1)
//  PEDREIRA: Lagartixa-de-Pedra (derruba e troca de pele, nv 0) · Morcego-de-Mina (suga vida e ouve no escuro, nv 2)
//  ESTRADA:  Raposa-Lanterna (luz e truque, nv 1) · Besouro-Carroceiro (empurra e aguenta, nv 2)

// ---------- arte (Pix, mesmo jeito dos outros bichos) ----------
function ouricoArt14(f, est) { const k = 'our14' + (f % 2) + est; if (A3[k]) return A3[k]; const P = new Pix(24, 18), b = f % 2, C = ramp('#6a8a4a'), E = ramp('#4a5a3a');
  P.ball(12, 11 - b, 9, 6, E, { amb: 0.35 }); for (let i = 0; i < 9; i++) { const x = 4 + i * 2; P.rect(x, 4 - b + (i % 2), 1, 3, E[3]); P.p(x, 3 - b + (i % 2), '#c8d8a0'); }
  P.ball(19, 13 - b, 4, 3, ramp('#c8a878')); P.p(21, 12 - b, '#1a1a1a'); P.p(23, 13 - b, '#3a2a2a'); P.rect(6, 16, 3, 2, C[1]); P.rect(15, 16, 3, 2, C[1]);
  for (let i = 0; i < 4; i++) P.p(7 + i * 3, 8 - b, '#8ac85a');
  if (est === 'atk') for (let i = 0; i < 5; i++) P.p(2 + i * 5, 1, '#e8f0c0');
  { const c = P.outline().canvas(); c._esq = false; return A3[k] = c; } }
function corvoArt14(f, est) { const k = 'cor14' + (f % 3) + est; if (A3[k]) return A3[k]; const P = new Pix(26, 20), a = [0, 3, 1][f % 3], C = ramp('#3a3448');
  P.ball(13, 11, 6, 5, C, { amb: 0.35 }); P.ball(18, 7, 3, 3, C); P.p(19, 6, '#ffd040'); P.poly([[21, 7], [25, 8], [21, 9]], '#c8a040');
  P.poly([[10, 10], [1, 4 + a], [3, 13 - a], [11, 13]], C[1]); P.poly([[14, 10], [24, 3 + a], [23, 12 - a], [15, 13]], C[2]); P.poly([[8, 14], [3, 18], [9, 17]], C[1]);
  P.rect(12, 16, 1, 3, '#c8a040'); P.rect(15, 16, 1, 3, '#c8a040'); if (est === 'atk') { P.p(4, 6, '#ffe8a0'); P.p(6, 3, '#ffe8a0'); P.p(2, 9, '#ffe8a0'); }
  { const c = P.outline().canvas(); c._esq = false; return A3[k] = c; } }
function lagartoArt14(f, est) { const k = 'lag14' + (f % 2) + est; if (A3[k]) return A3[k]; const P = new Pix(28, 14), b = f % 2, C = ramp('#8a7a6a');
  P.ball(13, 8, 7, 4, C, { amb: 0.4 }); P.ball(22, 7, 4, 3, C); P.p(24, 6, '#ffd040'); P.p(25, 6, '#1a1a1a'); P.poly([[6, 8], [0, 10 - b], [1, 11], [7, 10]], C[1]);
  for (let i = 0; i < 4; i++) P.rect(9 + i * 3, 4, 2, 2, C[3]); P.rect(8, 11, 2, 3 - b, C[1]); P.rect(17, 11, 2, 2 + b, C[1]);
  if (est === 'atk') P.rect(26, 8, 2, 1, '#e86a8a');
  { const c = P.outline().canvas(); c._esq = false; return A3[k] = c; } }
function morcegoArt14(f, est) { const k = 'mor14' + (f % 3) + est; if (A3[k]) return A3[k]; const P = new Pix(28, 16), a = [0, 4, 2][f % 3], C = ramp('#5a3a5a');
  P.ball(14, 8, 4, 4, C); P.rect(11, 3, 2, 3, C[2]); P.rect(15, 3, 2, 3, C[2]); P.p(12, 7, '#ff6a6a'); P.p(15, 7, '#ff6a6a'); P.p(13, 10, '#f0f0f0'); P.p(14, 10, '#f0f0f0');
  P.poly([[11, 8], [1, 3 + a], [3, 9], [1, 12 - a / 2], [11, 11]], C[1]); P.poly([[17, 8], [27, 3 + a], [25, 9], [27, 12 - a / 2], [17, 11]], C[1]);
  if (est === 'atk') { P.p(13, 12, '#ff4a4a'); P.p(14, 13, '#ff4a4a'); }
  { const c = P.outline().canvas(); c._esq = false; return A3[k] = c; } }
function raposaArt14(f, est) { const k = 'rap14' + (f % 2) + est; if (A3[k]) return A3[k]; const P = new Pix(28, 20), b = f % 2, C = ramp('#d8783a');
  P.ball(13, 12, 7, 4, C, { amb: 0.4 }); P.ball(21, 8, 4, 4, C); P.poly([[18, 5], [19, 0], [21, 4]], C[2]); P.poly([[22, 4], [24, 0], [24, 5]], C[2]); P.p(23, 8, '#1a1a1a'); P.p(25, 10, '#2a1a1a'); P.rect(19, 10, 4, 2, '#f0e8d8');
  P.ball(4, 9 - b, 4, 3, C); P.ball(2, 7 - b, 2, 2, ramp('#fff0a0')); P.rect(9, 15, 2, 4 - b, C[1]); P.rect(16, 15, 2, 3 + b, C[1]);
  if (est === 'atk') P.ball(26, 6, 2, 2, ramp('#fff0a0'));
  { const c = P.outline().canvas(); c._esq = false; return A3[k] = c; } }
function besouroArt14(f, est) { const k = 'bes14' + (f % 2) + est; if (A3[k]) return A3[k]; const P = new Pix(26, 18), b = f % 2, C = ramp('#3a5a7a');
  P.ball(12, 10, 9, 6, C, { amb: 0.35 }); P.rect(12, 4, 1, 12, C[0]); P.ball(21, 10, 3, 3, ramp('#2a2a34')); P.poly([[22, 8], [26, 2], [24, 9]], '#4a4a54'); P.p(22, 9, '#ffd040');
  for (let i = 0; i < 3; i++) { P.rect(6 + i * 5, 15, 1, 3 - ((i + b) % 2), '#2a2a34'); } P.p(8, 7, C[4]); P.p(15, 6, C[4]);
  if (est === 'atk') for (let i = 0; i < 3; i++) P.p(24 + (i % 2), 4 + i * 2, '#e8e0c8');
  { const c = P.outline().canvas(); c._esq = false; return A3[k] = c; } }

// ---------- os bichos ----------
Object.assign(INIM3, {
  ourico: { nome: 'Ouriço-de-Musgo', mhp: 460, atkF: 62, atkM: 20, defF: 44, defM: 22, vel: 9, ten: 14, des: 6, ps: 3, ia: 'cao', cap: true, spr: (t, s) => ouricoArt14(Math.floor(t / 16), s), manso: f => ouricoArt14(f, ''), xp: 36 },
  corvo: { nome: 'Corvo-Ladrão', mhp: 300, atkF: 66, atkM: 40, defF: 20, defM: 30, vel: 19, ten: 10, des: 20, ps: 5, ia: 'cacador', alcance: 2, cap: true, spr: (t, s) => corvoArt14(Math.floor(t / 8), s), manso: f => corvoArt14(f, ''), xp: 38 },
  lagarto: { nome: 'Lagartixa-de-Pedra', mhp: 400, atkF: 70, atkM: 20, defF: 40, defM: 26, vel: 14, ten: 12, des: 14, ps: 4, ia: 'cao', cap: true, spr: (t, s) => lagartoArt14(Math.floor(t / 10), s), manso: f => lagartoArt14(f, ''), xp: 38 },
  morcego: { nome: 'Morcego-de-Mina', mhp: 340, atkF: 64, atkM: 60, defF: 22, defM: 34, vel: 18, ten: 12, des: 18, ps: 5, ia: 'cao', cap: true, spr: (t, s) => morcegoArt14(Math.floor(t / 7), s), manso: f => morcegoArt14(f, ''), xp: 44 },
  raposa: { nome: 'Raposa-Lanterna', mhp: 360, atkF: 50, atkM: 82, defF: 24, defM: 40, vel: 16, ten: 14, des: 18, ps: 4, ia: 'cacador', alcance: 3, cap: true, spr: (t, s) => raposaArt14(Math.floor(t / 12), s), manso: f => raposaArt14(f, ''), xp: 42 },
  besouro: { nome: 'Besouro-Carroceiro', mhp: 560, atkF: 72, atkM: 10, defF: 56, defM: 24, vel: 8, ten: 18, des: 4, ps: 3, ia: 'cao', cap: true, spr: (t, s) => besouroArt14(Math.floor(t / 14), s), manso: f => besouroArt14(f, ''), xp: 46 }
});
Object.assign(RES3, { ourico: { fisico: 20, brasa: -30 }, corvo: { sombra: 30, faisca: -30 }, lagarto: { fisico: 20, geada: -40 }, morcego: { sombra: 40, luz: -40 }, raposa: { luz: 40, brasa: 20, geada: -30 }, besouro: { fisico: 35, faisca: -40 } });
Object.assign(ESC3, { ourico: 4, corvo: 2, lagarto: 3, morcego: 2, raposa: 3, besouro: 5 });
Object.assign(FRAQ_FIS3, { ourico: ['corte'], corvo: ['perfura'], lagarto: ['mordida'], morcego: ['corte'], raposa: ['mordida'], besouro: ['perfura'] });
Object.assign(XP3, { ourico: 36, corvo: 38, lagarto: 38, morcego: 44, raposa: 42, besouro: 46 }); Object.assign(COBRE3, { ourico: 3, corvo: 6, lagarto: 4, morcego: 4, raposa: 5, besouro: 5 });
Object.assign(MOVES3, {
  ourico: [{ nm: 'Rolar', alc: [1, 2], reta: true, pow: 0.9, def: { k: 'desvio' }, p: 3 }, { nm: 'Espinhos', alc: [1, 1], pow: 0.5, largo: true, def: { k: 'anel' }, st: ['fraco', 1, 40], p: 2, rec: 2 }],
  corvo: [{ nm: 'Bicada', alc: [1, 2], pow: 0.9, def: { k: 'desvio' }, p: 3 }, { nm: 'Roubo de Brilho', alc: [1, 2], pow: 0.5, def: { k: 'desvio' }, st: ['fraco', 2, 55], p: 2, rec: 2 }],
  lagarto: [{ nm: 'Rabada', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, st: ['caido', 1, 40], p: 3 }, { nm: 'Mordida Rápida', alc: [1, 1], pow: 0.45, hits: 2, def: { k: 'seq', n: 2 }, p: 2, rec: 1 }],
  morcego: [{ nm: 'Chupão', alc: [1, 1], pow: 0.9, def: { k: 'anel' }, p: 3 }, { nm: 'Guincho', alc: [1, 3], pow: 0.4, largo: true, def: { k: 'desvio' }, st: ['tonto', 1, 40], p: 2, rec: 2 }],
  raposa: [{ nm: 'Fogo-Fátuo', alc: [2, 3], pow: 0.9, tipo: 'luz', def: { k: 'desvio' }, p: 3 }, { nm: 'Rabo de Luz', alc: [1, 3], pow: 0.4, tipo: 'luz', def: { k: 'desvio' }, st: ['tonto', 1, 45], p: 2, rec: 2 }],
  besouro: [{ nm: 'Chifrada de Carroça', alc: [1, 2], reta: true, pow: 1.1, def: { k: 'anel' }, p: 3 }, { nm: 'Casca Dura', alc: [1, 1], pow: 0.6, def: { k: 'anel' }, st: ['quebrado', 2, 40], p: 2, rec: 2 }]
});
// ---------- os que já existiam e agora cabem ----------
for (const k of ['gaivotaSal', 'caranguejoSal', 'brasaFria', 'foleFrio', 'golemEscoria']) if (INIM3[k]) { const b = INIM3[k], s0 = b.spr; b.cap = true; if (!b.manso) b.manso = f => s0(f * 16, ''); }
Object.assign(ARMA3, {
  ourico: { nm: 'Espinho', min: 1, max: 1, forma: 'unico', pow: 0.9 }, corvo: { nm: 'Bicada', min: 1, max: 2, forma: 'unico', pow: 0.85 }, lagarto: { nm: 'Rabada', min: 1, max: 1, forma: 'unico', pow: 0.95 },
  morcego: { nm: 'Chupão', min: 1, max: 1, forma: 'unico', pow: 0.9 }, raposa: { nm: 'Fogo-Fátuo', min: 1, max: 3, forma: 'unico', pow: 0.8, mag: true }, besouro: { nm: 'Chifre', min: 1, max: 1, forma: 'unico', pow: 0.95 },
  gaivotaSal: { nm: 'Bico', min: 1, max: 2, forma: 'unico', pow: 0.85 }, caranguejoSal: { nm: 'Pinça', min: 1, max: 1, forma: 'unico', pow: 1.0 }, brasaFria: { nm: 'Chama Fria', min: 1, max: 2, forma: 'unico', pow: 0.85, mag: true },
  foleFrio: { nm: 'Sopro', min: 1, max: 3, reta: true, forma: 'unico', pow: 0.75, mag: true }, golemEscoria: { nm: 'Punho de Escória', min: 1, max: 1, forma: 'unico', pow: 1.05 }
});
Object.assign(PAPEL_CRIA3, { ourico: 'Tanque: contragolpe de espinho', corvo: 'Ladrão: enfraquece e dá Tensão', lagarto: 'Derruba; troca de pele (cura)', morcego: 'Suga vida; acha quem se esconde', raposa: 'Luz à distância: tontura', besouro: 'Tanque que empurra longe',
  gaivotaSal: 'Voo rápido: marca de cima', caranguejoSal: 'Tanque de sal: guarda os outros', brasaFria: 'Fogo frio: lentidão', foleFrio: 'Sopro em linha: empurra e esfria', golemEscoria: 'Pesado: racha escudos' });
const comTipo14 = async (tp, fn) => { const t0 = TIPO3; TIPO3 = tp; try { await fn(); } finally { TIPO3 = t0; } };
Object.assign(TEC3, {
  // OURIÇO
  c_rolar: { quem: 'ourico', cria: true, nm: 'Rolar', ac: 3, pm: 0, rec: 1, alc: [1, 2], reta: true, alvo: 'ini', d: 'Rola até o alvo: x1,0 e EMPURRA.', run: async (u, o) => { await golpe(u, o, 1.0); if (o.hp > 0) await empurrar(u, o); } },
  c_bolaEspinho: { quem: 'ourico', cria: true, nm: 'Bola de Espinho', ac: 2, pm: 0, rec: 3, alvo: 'si', d: 'Vira bola: GUARDA e CONTRAGOLPE por 2.', run: async (u) => { u.st.guardaPost = 1; aplicarEst3(u, 'contra', 2, 100); sfx('guard'); } },
  c_chuvaEspinho: { quem: 'ourico', cria: true, batiz: true, nm: 'Chuva de Espinho', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: espinhos em todo inimigo a até 2 (x0,6) e ENFRAQUECE.', run: async (u) => { for (const q of AR.u.slice()) if (q.lado === 'e' && q.hp > 0 && ad(q, u) <= 2) { await golpe(u, q, 0.6, false, true); if (q.hp > 0) aplicarEst3(q, 'fraco', 2, 60); } } },
  // CORVO
  c_bicada: { quem: 'corvo', cria: true, nm: 'Bicada no Olho', ac: 3, pm: 0, alc: [1, 2], alvo: 'ini', d: 'x0,9 e TONTO (35%).', run: async (u, o) => { await golpe(u, o, 0.9); if (o.hp > 0) aplicarEst3(o, 'tonto', 1, 35); } },
  c_roubo: { quem: 'corvo', cria: true, nm: 'Roubo de Brilho', ac: 3, pm: 0, rec: 2, alc: [1, 2], alvo: 'ini', d: 'Rouba o que brilha: alvo ENFRAQUECIDO e o grupo ganha +10 de TENSÃO.', run: async (u, o) => { await golpe(u, o, 0.5); if (o.hp > 0) aplicarEst3(o, 'fraco', 2, 80); if (AR.tensao != null) AR.tensao = Math.min(100, AR.tensao + 10); num(u, '+10 TENSÃO', '#ffb040'); } },
  c_revoada: { quem: 'corvo', cria: true, batiz: true, nm: 'Revoada', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: um bando desce: 4 bicadas (x0,45) em inimigos a até 3, ao acaso.', run: async (u) => { for (let i = 0; i < 4; i++) { const L = AR.u.filter(q => q.lado === 'e' && q.hp > 0 && ad(q, u) <= 3); if (!L.length) break; await golpe(u, L[Math.floor(Math.random() * L.length)], 0.45, false, true); await wait(3); } } },
  // LAGARTIXA
  c_rabada: { quem: 'lagarto', cria: true, nm: 'Rabada', ac: 3, pm: 0, alc: [1, 1], alvo: 'ini', d: 'x1,0 e DERRUBA (50%).', run: async (u, o) => { await golpe(u, o, 1.0); if (o.hp > 0) aplicarEst3(o, 'caido', 1, 50); } },
  c_muda: { quem: 'lagarto', cria: true, nm: 'Trocar de Pele', ac: 3, pm: 0, rec: 3, alvo: 'si', d: 'Larga a pele velha: cura 30% e limpa os estados.', run: async (u) => { const c = Math.round(u.mhp * 0.3); u.hp = Math.min(u.mhp, u.hp + c); limparEst3(u); num(u, '+' + c, '#6aff8a'); } },
  c_parede: { quem: 'lagarto', cria: true, batiz: true, nm: 'Subir na Parede', ac: 2, pm: 0, rec: 2, alc: [1, 4], alvo: 'casa', d: 'BATIZADO: corre pela pedra até uma casa livre e ganha PASSO LIGEIRO.', run: async (u, x, y) => { if (andavel(x, y) && !unidadeEm(x, y)) { u.x = x; u.y = y; } aplicarEst3(u, 'esquiva', 1, 100, true); } },
  // MORCEGO
  c_sugar: { quem: 'morcego', cria: true, nm: 'Sugar', ac: 3, pm: 0, alc: [1, 1], alvo: 'ini', d: 'x0,9 e cura metade do dano que fez.', run: async (u, o) => { const h0 = o.hp; await golpe(u, o, 0.9); const c = Math.max(0, Math.round((h0 - Math.max(0, o.hp)) / 2)); u.hp = Math.min(u.mhp, u.hp + c); if (c) num(u, '+' + c, '#6aff8a'); } },
  c_eco: { quem: 'morcego', cria: true, nm: 'Eco', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'Grita no escuro: todo inimigo a até 4 fica LIDO e MARCADO.', run: async (u) => { for (const q of AR.u) if (q.lado === 'e' && q.hp > 0 && ad(q, u) <= 4) { aplicarEst3(q, 'revelado', 2, 100, true); aplicarEst3(q, 'marcado', 2, 100, true); } sfx('blip', 1400); } },
  c_nuvemAsas: { quem: 'morcego', cria: true, batiz: true, nm: 'Nuvem de Asas', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: a colônia inteira: inimigos colados x0,5, TONTOS (55%), e ele cura o que fizer.', run: async (u) => { for (const q of AR.u.slice()) if (q.lado === 'e' && q.hp > 0 && ad(q, u) === 1) { const h0 = q.hp; await golpe(u, q, 0.5, false, true); u.hp = Math.min(u.mhp, u.hp + Math.round((h0 - Math.max(0, q.hp)) / 2)); if (q.hp > 0) aplicarEst3(q, 'tonto', 1, 55); } } },
  // RAPOSA
  c_fatuo: { quem: 'raposa', cria: true, nm: 'Fogo-Fátuo', ac: 3, pm: 0, alc: [2, 3], alvo: 'ini', visao: true, d: 'Luz de longe: x0,95 mágico.', run: async (u, o) => { await comTipo14('luz', () => golpe(u, o, 0.95, true, true)); } },
  c_truque: { quem: 'raposa', cria: true, nm: 'Truque', ac: 2, pm: 0, rec: 2, alc: [1, 3], alvo: 'ini', d: 'Some e aparece: o alvo fica TONTO (55%) e a raposa ganha PASSO LIGEIRO.', run: async (u, o) => { aplicarEst3(o, 'tonto', 1, 55); aplicarEst3(u, 'esquiva', 1, 100, true); sfx('rune'); } },
  c_noveCaudas: { quem: 'raposa', cria: true, batiz: true, nm: 'Nove Lanternas', ac: 4, pm: 0, rec: 3, alc: [2, 4], alvo: 'casa', area: (u, x, y) => { const L = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) L.push([x + dx, y + dy]); return L; }, d: 'BATIZADO: 3x3 de luz: x0,6 e MARCADO.', run: async (u, x, y, cs) => { for (const [a, b] of cs) { const o = unidadeEm(a, b); if (o && o.lado === 'e' && o.hp > 0) { await comTipo14('luz', () => golpe(u, o, 0.6, true, true)); if (o.hp > 0) aplicarEst3(o, 'marcado', 2, 100, true); } } } },
  // BESOURO
  c_empurrao: { quem: 'besouro', cria: true, nm: 'Empurrão', ac: 3, pm: 0, rec: 1, alc: [1, 1], alvo: 'ini', d: 'x0,9 e EMPURRA DUAS casas.', run: async (u, o) => { await golpe(u, o, 0.9); if (o.hp > 0) { await empurrar(u, o); if (o.hp > 0) await empurrar(u, o); } } },
  c_carapaca: { quem: 'besouro', cria: true, nm: 'Carapaça', ac: 2, pm: 0, rec: 3, alvo: 'si', d: 'Fecha a casca: GUARDA e SEIVA por 2.', run: async (u) => { u.st.guardaPost = 1; aplicarEst3(u, 'regen', 2, 100); sfx('guard'); } },
  c_carroca: { quem: 'besouro', cria: true, batiz: true, nm: 'Carroça Desgovernada', ac: 4, pm: 0, rec: 3, alc: [2, 4], reta: true, alvo: 'ini', d: 'BATIZADO: corre em linha e atropela: x1,3 e DERRUBA.', run: async (u, o) => { const dx = Math.sign(o.x - u.x), dy = Math.sign(o.y - u.y); while (ad(u, o) > 1 && andavel(u.x + dx, u.y + dy) && !unidadeEm(u.x + dx, u.y + dy)) { u.x += dx; u.y += dy; await wait(3); } await golpe(u, o, 1.3); if (o.hp > 0) aplicarEst3(o, 'caido', 1, 100); } },
  // GAIVOTA-SAL
  c_mergulho: { quem: 'gaivotaSal', cria: true, nm: 'Mergulho', ac: 3, pm: 0, alc: [1, 3], alvo: 'ini', d: 'Desce de cima: x0,9 e MARCADO.', run: async (u, o) => { await golpe(u, o, 0.9, false, true); if (o.hp > 0) aplicarEst3(o, 'marcado', 2, 100, true); } },
  c_grasnar: { quem: 'gaivotaSal', cria: true, nm: 'Grasnar', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'Inimigos a até 2: TONTOS (40%).', run: async (u) => { for (const q of AR.u) if (q.lado === 'e' && q.hp > 0 && ad(q, u) <= 2) aplicarEst3(q, 'tonto', 1, 40); } },
  c_marAlto: { quem: 'gaivotaSal', cria: true, batiz: true, nm: 'Vento do Mar', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: aliados a até 3 ganham PASSO LIGEIRO e +1 passo.', run: async (u) => { for (const q of AR.u) if (q.lado === 'p' && q.hp > 0 && ad(q, u) <= 3) { aplicarEst3(q, 'esquiva', 1, 100, true); q.ps += 1; } } },
  // CARANGUEJO-DE-SAL
  c_pinca: { quem: 'caranguejoSal', cria: true, nm: 'Pinça', ac: 3, pm: 0, alc: [1, 1], alvo: 'ini', d: 'x1,0 e prende: ENRAIZADO (50%).', run: async (u, o) => { await golpe(u, o, 1.0); if (o.hp > 0) aplicarEst3(o, 'enraizado', 1, 50); } },
  c_muralhaSal: { quem: 'caranguejoSal', cria: true, nm: 'Muralha de Sal', ac: 2, pm: 0, rec: 3, alc: [1, 2], alvo: 'ali', aliTodos: true, d: 'Põe um aliado atrás da casca: VELA (o próximo golpe nele sai pela metade).', run: async (u, o) => { aplicarEst3(o, 'vela', 1, 100, true); sfx('guard'); } },
  c_cristal: { quem: 'caranguejoSal', cria: true, batiz: true, nm: 'Cristal de Sal', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: aliados a até 2 ganham VELA e curam 10%.', run: async (u) => { for (const q of AR.u) if (q.lado === 'p' && q.hp > 0 && ad(q, u) <= 2) { aplicarEst3(q, 'vela', 1, 100, true); const c = Math.round(q.mhp * 0.1); q.hp = Math.min(q.mhp, q.hp + c); num(q, '+' + c, '#6aff8a'); } } },
  // BRASA FRIA
  c_chamaFria: { quem: 'brasaFria', cria: true, nm: 'Chama Fria', ac: 3, pm: 0, alc: [1, 2], alvo: 'ini', d: 'Geada mágica x0,9 e LENTO (60%).', run: async (u, o) => { await comTipo14('geada', () => golpe(u, o, 0.9, true, true)); if (o.hp > 0) aplicarEst3(o, 'lento', 1, 60); } },
  c_reacender: { quem: 'brasaFria', cria: true, nm: 'Reacender', ac: 2, pm: 0, rec: 3, alc: [1, 3], alvo: 'ali', aliTodos: true, d: 'Um aliado ganha GRITO (+20% de dano) por 2.', run: async (u, o) => { aplicarEst3(o, 'grito', 2, 100, true); } },
  c_invernoBrasa: { quem: 'brasaFria', cria: true, batiz: true, nm: 'Inverno na Brasa', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: inimigos a até 2: geada x0,6 e chance de CONGELAR.', run: async (u) => { for (const q of AR.u.slice()) if (q.lado === 'e' && q.hp > 0 && ad(q, u) <= 2) { await comTipo14('geada', () => golpe(u, q, 0.6, true, true)); if (q.hp > 0) aplicarEst3(q, 'congelado', 1, 40); } } },
  // FOLE FRIO
  c_sopro: { quem: 'foleFrio', cria: true, nm: 'Sopro Gelado', ac: 3, pm: 0, alc: [1, 3], reta: true, alvo: 'ini', d: 'Geada em linha x0,8 e EMPURRA.', run: async (u, o) => { await comTipo14('geada', () => golpe(u, o, 0.8, true, true)); if (o.hp > 0) await empurrar(u, o); } },
  c_abanar: { quem: 'foleFrio', cria: true, nm: 'Abanar', ac: 2, pm: 0, rec: 2, alc: [1, 3], alvo: 'ali', aliTodos: true, d: 'Apaga o fogo de um aliado (tira Queimando) e dá +1 passo.', run: async (u, o) => { delete o.st.queimando; o.ps += 1; num(o, '+1 PASSO', '#e8f8ff'); } },
  c_ventania: { quem: 'foleFrio', cria: true, batiz: true, nm: 'Ventania de Forja', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: empurra TODO inimigo colado e deixa LENTO.', run: async (u) => { for (const q of AR.u.slice()) if (q.lado === 'e' && q.hp > 0 && ad(q, u) === 1) { await empurrar(u, q); aplicarEst3(q, 'lento', 2, 100, true); } } },
  // GOLEM DE ESCÓRIA
  c_punhoEscoria: { quem: 'golemEscoria', cria: true, nm: 'Punho de Escória', ac: 3, pm: 0, alc: [1, 1], alvo: 'ini', d: 'x1,15 e RACHA (escudo e defesa) 60%.', run: async (u, o) => { await golpe(u, o, 1.15); if (o.hp > 0) aplicarEst3(o, 'quebrado', 2, 60); } },
  c_parar: { quem: 'golemEscoria', cria: true, nm: 'Ficar de Pé', ac: 2, pm: 0, rec: 3, alvo: 'si', d: 'Vira pedra: GUARDA, e todo inimigo colado prefere bater nele.', run: async (u) => { u.st.guardaPost = 1; aplicarEst3(u, 'contra', 1, 100); sfx('guard'); } },
  c_desabar: { quem: 'golemEscoria', cria: true, batiz: true, nm: 'Desabar', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: cai por cima: inimigos colados x0,9 e DERRUBADOS.', run: async (u) => { for (const q of AR.u.slice()) if (q.lado === 'e' && q.hp > 0 && ad(q, u) === 1) { await golpe(u, q, 0.9, false, true); if (q.hp > 0) aplicarEst3(q, 'caido', 1, 100); } shake(6); } }
});
// ---------- onde eles aparecem (expedições: entram com o nível da expedição) ----------
POOL_EXP7.bosque.push([0, 'ourico'], [1, 'corvo']);
POOL_EXP7.pedreira.push([0, 'lagarto'], [2, 'morcego']);
POOL_EXP7.estrada.push([1, 'raposa'], [2, 'besouro']);
// na trilha comum (antes do nível da expedição subir) os bichos novos também aparecem às vezes
if (typeof EXPED3 !== 'undefined') {
  const extra = { bosque: ['ourico', 'Ouriços-de-Musgo'], pedreira: ['lagarto', 'Lagartixas-de-Pedra'], estrada: ['corvo', 'Corvos-Ladrões'] };
  for (const [k, [id, nm]] of Object.entries(extra)) if (EXPED3[k]) { const f0 = EXPED3[k].inim; EXPED3[k].inim = () => { const L = f0(); if (Math.random() < 0.45) L.push(id); return L; }; EXPED3[k].d += ' ' + nm + ' (dá para engolir).'; }
}
