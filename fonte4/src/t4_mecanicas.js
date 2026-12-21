// ================= T4 · CRIATURAS MECÂNICAS (v36, pedido do usuário: "golens e coisas assim, para capturar") =================
// O FERRO-VELHO DO 31 (mapa ferroVelho, portão ao lado da Garagem do 31 na Capital): a sucata das plantas do 31 que o reino
// estudou GANHOU VIDA (fôlego do Vão que vaza da Garagem). Seis criaturas mecânicas, todas capturáveis, com kit e básico no
// atributo certo: Golem de Sucata (F, tanque), Aranha de Corda (F, rápida, prende), Coruja de Latão (M, longe, queima),
// Tatu-Engrenagem (F, derruba, protege), Caldeirinha a Vapor (M, área, azar), Vigia de Lata (F, contra-ataque). Duas também
// andam em Fundo-de-Forja (caldeira na Boca, golem no Coração). O ZÉ PARAFUSO (sucateiro) troca ENGRENAGENS VIVAS (drop) por
// prêmios: 3 → 500 cobres e uma Tinta Forte; 6 → a CHAVE DO 31 (amuleto).
if (!GRUPO12.reino4.includes('ferroVelho')) GRUPO12.reino4.push('ferroVelho');
const metal6 = c => ramp(c);
function golemSucArt6(f, s) { const k = 'gs6' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(44, 54), b = f % 2, M = metal6('#8a8a96'), F = metal6('#a86a3a');
  P.ball(22, 34, 15, 14, M, { amb: 0.4 }); P.ball(22, 13, 9, 8, M, { amb: 0.5 }); P.rect(14, 11, 16, 3, '#2a2a30'); P.rect(16, 12, 3, 1, '#ffb040'); P.rect(25, 12, 3, 1, '#ffb040');
  P.rect(3, 24 + b, 8, 16, F[1]); P.rect(33, 24 - b, 8, 16, F[1]); P.rect(2, 38 + b, 10, 6, M[2]); P.rect(32, 38 - b, 10, 6, M[2]); P.rect(12, 46, 8, 7, M[1]); P.rect(24, 46, 8, 7, M[1]);
  for (let i = 0; i < 5; i++) P.p(12 + i * 5, 28 + (i % 2) * 6, '#5a5a66'); P.rect(18, 30, 8, 6, '#c84a3a'); P.rect(20, 32, 4, 2, '#ffd060'); return A3[k] = P.outline().canvas(); }
function aranhaCArt6(f, s) { const k = 'ac6' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(46, 30), b = f % 2, M = metal6('#b8a070');
  for (let i = 0; i < 4; i++) { const y = 12 + i * 3; P.rect(2 + (i + b) % 2 * 2, y + 6, 12, 2, '#6a5a3a'); P.rect(32 - (i + b) % 2 * 2, y + 6, 12, 2, '#6a5a3a'); P.rect(1, y + 8, 2, 6, '#4a3a2a'); P.rect(43, y + 8, 2, 6, '#4a3a2a'); }
  P.ball(23, 15, 10, 8, M, { amb: 0.5 }); P.ball(23, 8, 6, 5, M); P.rect(20, 7, 2, 2, '#ff4a4a'); P.rect(25, 7, 2, 2, '#ff4a4a'); P.rect(21, 15, 4, 4, '#e8c860'); P.p(23, 14, '#2a2a2a'); P.rect(22, 0, 2, 4, '#8a8a8a'); return A3[k] = P.outline().canvas(); }
function corujaArt6(f, s) { const k = 'cl6' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(34, 42), b = f % 2, M = metal6('#c8a040');
  P.ball(17, 26, 11, 13, M, { amb: 0.5 }); P.ball(17, 12, 10, 9, M, { amb: 0.6 }); P.ball(12, 12, 4, 4, ramp('#e8f0f4')); P.ball(22, 12, 4, 4, ramp('#e8f0f4')); P.rect(11, 11, 2, 2, '#ff8a20'); P.rect(21, 11, 2, 2, '#ff8a20');
  P.rect(16, 15, 2, 3, '#6a4a1a'); P.rect(8, 2, 4, 5, M[2]); P.rect(22, 2, 4, 5, M[2]); P.rect(3, 20 + b, 5, 14, M[1]); P.rect(26, 20 - b, 5, 14, M[1]); for (let i = 0; i < 4; i++) P.rect(11 + i * 3, 26 + (i % 2) * 4, 2, 2, '#8a6a20'); P.rect(12, 38, 3, 4, '#6a4a1a'); P.rect(19, 38, 3, 4, '#6a4a1a');
  return A3[k] = P.outline().canvas(); }
function tatuArt6(f, s) { const k = 'te6' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(46, 32), b = f % 2, M = metal6('#7a8a9a');
  P.ball(22, 18, 17, 12, M, { amb: 0.4 }); for (let i = 0; i < 6; i++) { P.rect(8 + i * 5, 7, 2, 20, '#4a5a6a'); P.p(9 + i * 5, 9 + (i % 2) * 4, '#c8d8e8'); }
  P.ball(39, 20, 5, 5, M); P.rect(41, 18, 2, 2, '#ffd060'); P.rect(3, 18, 6, 3, M[2]); P.rect(10, 27, 5, 4 + b, '#3a4a5a'); P.rect(30, 27, 5, 4 - b, '#3a4a5a'); P.ball(15, 26, 3, 3, ramp('#c8a040')); P.ball(29, 26, 3, 3, ramp('#c8a040')); return A3[k] = P.outline().canvas(); }
function caldeiraArt6(f, s) { const k = 'cv6' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(36, 46), b = f % 2, M = metal6('#a85a3a');
  P.ball(18, 28, 13, 14, M, { amb: 0.4 }); P.rect(8, 18, 20, 3, '#5a3a2a'); P.rect(14, 4, 8, 14, M[1]); P.rect(13, 2, 10, 3, M[2]); P.rect(13, 30, 10, 6, '#2a1a14'); P.rect(15, 32, 6, 3, b ? '#ffb040' : '#ff7020');
  P.rect(6, 40, 6, 5, '#4a2a1a'); P.rect(24, 40, 6, 5, '#4a2a1a'); P.rect(28, 24, 6, 2, '#8a8a8a'); P.ball(33, 25, 2, 2, ramp('#c8c8c8')); for (let i = 0; i < 3; i++) P.p(16 + i * 2, 0 - b + i, '#e8e8f0'); return A3[k] = P.outline().canvas(); }
function vigiaArt6(f, s) { const k = 'vl6' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(36, 58), b = f % 2, M = metal6('#c8b040'), A = metal6('#3a6aa8');
  P.rect(8, 18, 20, 26, M[1]); P.rect(10, 20, 16, 10, '#e8f0f4'); P.rect(11, 21, 14, 8, '#8ac8e8'); P.p(14, 24, '#2a2a2a'); P.p(21, 24, '#2a2a2a'); P.rect(14, 27, 8, 1, '#2a2a2a');   // a janela do ônibus é o rosto
  P.rect(10, 6, 16, 12, A[1]); P.rect(12, 8, 12, 4, '#2a2a30'); P.rect(13, 9, 10, 2, '#ffd060'); P.rect(15, 2, 6, 4, A[2]); P.rect(2, 20 + b, 6, 18, M[2]); P.rect(28, 20 - b, 6, 18, M[2]);
  P.rect(10, 44, 6, 13, '#3a3a40'); P.rect(20, 44, 6, 13, '#3a3a40'); P.rect(12, 33, 12, 3, '#2a2a30'); return A3[k] = P.outline().canvas(); }
Object.assign(INIM3, {
  golemSuc4: { nome: 'Golem de Sucata', cap: true, mhp: 11200, atkF: 3700, atkM: 400, defF: 150, defM: 50, vel: 9, ten: 50, des: 8, ps: 3, ia: 'cao', spr: (t, s) => golemSucArt6(Math.floor(t / 26), s), xp: 520 },
  aranhaC4: { nome: 'Aranha de Corda', cap: true, mhp: 6400, atkF: 3500, atkM: 500, defF: 60, defM: 50, vel: 20, ten: 20, des: 22, ps: 6, ia: 'cao', spr: (t, s) => aranhaCArt6(Math.floor(t / 8), s), xp: 400 },
  coruja4: { nome: 'Coruja de Latão', cap: true, mhp: 6000, atkF: 600, atkM: 3900, defF: 50, defM: 90, vel: 15, ten: 20, des: 18, ps: 4, ia: 'longe', alcance: 4, mago: { cor: '#ffb040', sig: 'Brasa', sin: 'Lente' }, spr: (t, s) => corujaArt6(Math.floor(t / 20), s), xp: 420 },
  tatuE4: { nome: 'Tatu-Engrenagem', cap: true, mhp: 9600, atkF: 3400, atkM: 300, defF: 170, defM: 60, vel: 12, ten: 40, des: 10, ps: 4, ia: 'cao', spr: (t, s) => tatuArt6(Math.floor(t / 14), s), xp: 460 },
  caldeira4: { nome: 'Caldeirinha a Vapor', cap: true, mhp: 7800, atkF: 700, atkM: 3700, defF: 90, defM: 70, vel: 11, ten: 30, des: 12, ps: 3, ia: 'longe', alcance: 3, mago: { cor: '#e8e8f0', sig: 'Brasa', sin: 'Vapor' }, spr: (t, s) => caldeiraArt6(Math.floor(t / 16), s), xp: 440 },
  sentinelaS4: { nome: 'Vigia de Lata', cap: true, mhp: 10200, atkF: 3800, atkM: 900, defF: 110, defM: 80, vel: 13, ten: 40, des: 14, ps: 4, ia: 'cao', spr: (t, s) => vigiaArt6(Math.floor(t / 24), s), xp: 560 }
});
Object.assign(RES3, { golemSuc4: { fisico: 30, faisca: -40 }, aranhaC4: { faisca: -30 }, coruja4: { brasa: 50, geada: -30 }, tatuE4: { fisico: 40, faisca: -30 }, caldeira4: { brasa: 60, geada: -40 }, sentinelaS4: { fisico: 20, faisca: -40 } });
Object.assign(ESC3, { golemSuc4: 4, aranhaC4: 3, coruja4: 3, tatuE4: 4, caldeira4: 3, sentinelaS4: 4 });
Object.assign(FRAQ_FIS3, { golemSuc4: ['mordida'], aranhaC4: ['corte'], coruja4: ['corte'], tatuE4: ['mordida'], caldeira4: ['mordida'], sentinelaS4: ['mordida'] });
Object.assign(XP3, { golemSuc4: 520, aranhaC4: 400, coruja4: 420, tatuE4: 460, caldeira4: 440, sentinelaS4: 560 });
Object.assign(COBRE3, { golemSuc4: 60, aranhaC4: 30, coruja4: 40, tatuE4: 50, caldeira4: 40, sentinelaS4: 90 });
ITEM3.engrenagem6 = { nm: 'Engrenagem Viva', d: 'Uma engrenagem que ainda gira sozinha. O Zé Parafuso, no Ferro-Velho, troca por coisa boa.', ap: 0, alvo: 'nenhum' };
Object.assign(DROP3, { golemSuc4: [['engrenagem6', 0.5], ['frasco', 0.1]], aranhaC4: [['engrenagem6', 0.4]], coruja4: [['engrenagem6', 0.4], ['tintaF4', 0.1]], tatuE4: [['engrenagem6', 0.5]], caldeira4: [['engrenagem6', 0.4], ['gole4', 0.2]], sentinelaS4: [['engrenagem6', 0.6], ['velaB4', 0.15]] });
MOVES3.golemSuc4 = [{ nm: 'Punho de Sucata', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, st: ['quebrado', 1, 40], p: 3 }, { nm: 'Abraço de Ferro', alc: [1, 1], pow: 0.8, def: { k: 'agarrao' }, prende: true, p: 2, rec: 2 }];
MOVES3.aranhaC4 = [{ nm: 'Pinças de Corda', alc: [1, 1], pow: 0.9, def: { k: 'seq', n: 4 }, p: 3 }, { nm: 'Fio de Aço', alc: [1, 3], pow: 0.7, def: { k: 'desvio' }, st: ['enraizado', 1, 50], p: 2, rec: 2 }];
MOVES3.coruja4 = [{ nm: 'Lente Ardente', alc: [1, 4], pow: 1.0, tipo: 'brasa', def: { k: 'desvio' }, st: ['queimando', 2, 40], p: 3 }, { nm: 'Pio de Alarme', alc: [1, 3], pow: 0.7, largo: true, def: { k: 'anel' }, st: ['tonto', 1, 40], p: 2, rec: 2 }];
MOVES3.tatuE4 = [{ nm: 'Rolamento', alc: [1, 3], pow: 1.0, def: { k: 'desvio' }, st: ['caido', 1, 35], p: 3 }, { nm: 'Casco Fechado', alc: [1, 1], pow: 0.8, def: { k: 'anel' }, p: 2, rec: 2 }];
MOVES3.caldeira4 = [{ nm: 'Bafo de Vapor', alc: [1, 3], pow: 0.8, largo: true, tipo: 'brasa', def: { k: 'seq', n: 4 }, st: ['azar', 1, 45], p: 3 }, { nm: 'Apito', alc: [1, 3], pow: 1.0, tipo: 'brasa', def: { k: 'desvio' }, st: ['queimando', 2, 50], p: 2, rec: 2 }];
MOVES3.sentinelaS4 = [{ nm: 'Catraca', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, p: 3 }, { nm: 'Parada Obrigatória', alc: [1, 2], pow: 0.9, def: { k: 'desvio' }, st: ['lento', 1, 50], p: 2, rec: 2 }];
Object.assign(LUTA4, {
  golens4: { nm: 'Golem de Sucata', inimigos: ['golemSuc4', 'aranhaC4'], bioma: 'pedreira', seed: 7601 },
  aranhas4: { nm: 'Aranhas de Corda', inimigos: ['aranhaC4', 'aranhaC4', 'aranhaC4'], bioma: 'pedreira', seed: 7602 },
  corujas4: { nm: 'Corujas de Latão', inimigos: ['coruja4', 'coruja4', 'aranhaC4'], bioma: 'pedreira', seed: 7603 },
  tatus4: { nm: 'Tatus-Engrenagem', inimigos: ['tatuE4', 'tatuE4'], bioma: 'pedreira', seed: 7604 },
  caldeiras4: { nm: 'Caldeirinhas a Vapor', inimigos: ['caldeira4', 'golemSuc4'], bioma: 'pedreira', seed: 7605 },
  mista4: { nm: 'Vigia de Lata', inimigos: ['sentinelaS4', 'coruja4', 'tatuE4'], bioma: 'pedreira', seed: 7606 }
});
// ----- os kits (2 golpes cada) e o ataque básico, no atributo certo -----
MAGICA_CRIA4.add('coruja4'); MAGICA_CRIA4.add('caldeira4');
Object.assign(ARMA3, {
  golemSuc4: { nm: 'Punho de Ferro', min: 1, max: 1, forma: 'unico', pow: 1.1 }, aranhaC4: { nm: 'Pinça', min: 1, max: 1, forma: 'unico', pow: 0.95 },
  coruja4: { nm: 'Lente', min: 1, max: 4, forma: 'unico', pow: 0.95, mag: true }, tatuE4: { nm: 'Couraça', min: 1, max: 1, forma: 'unico', pow: 1.0 },
  caldeira4: { nm: 'Jato de Vapor', min: 1, max: 3, forma: 'unico', pow: 0.95, mag: true }, sentinelaS4: { nm: 'Catraca', min: 1, max: 1, forma: 'unico', pow: 1.05 }
});
Object.assign(TEC3, {
  m6_punho: { quem: 'golemSuc4', cria: true, nm: 'Punho de Sucata', ac: 3, pm: 0, rec: 0, alc: [1, 1], alvo: 'ini', d: 'x1,2 e QUEBRADO (45%).', run: async (u, o) => { await golpe(u, o, 1.2); if (o.hp > 0) aplicarEst3(o, 'quebrado', 2, 45); shake(3); } },
  m6_remendo: { quem: 'golemSuc4', cria: true, nm: 'Remendo', ac: 2, pm: 0, rec: 3, alvo: 'si', d: 'Aperta os próprios parafusos: cura 25% e GUARDA.', run: async u => { const h = Math.round(u.mhp * 0.25); u.hp = Math.min(u.mhp, u.hp + h); num(u, '+' + h, '#8aff9a'); u.st.guarda = 1; sfx('guard'); } },
  m6_fio: { quem: 'aranhaC4', cria: true, nm: 'Fio de Aço', ac: 3, pm: 0, rec: 0, alc: [1, 3], alvo: 'ini', d: 'x0,8 a até 3 casas e ENRAIZADO (50%).', run: async (u, o) => { await golpe(u, o, 0.8); if (o.hp > 0) aplicarEst3(o, 'enraizado', 1, 50); } },
  m6_corda: { quem: 'aranhaC4', cria: true, nm: 'Dar Corda', ac: 1, pm: 0, rec: 2, alc: [0, 2], alvo: 'ali', d: 'Dá corda num aliado: PASSO LIGEIRO e GRITO por 1.', run: async (u, o) => { aplicarEst3(o, 'esquiva', 1, 100, true); aplicarEst3(o, 'grito', 1, 100, true); sfx('rune'); } },
  m6_lente: { quem: 'coruja4', cria: true, nm: 'Lente Ardente', ac: 3, pm: 0, rec: 0, alc: [1, 4], alvo: 'ini', d: 'x1,05 (mágico) a até 4 casas e QUEIMANDO (50%).', run: async (u, o) => { await comTipo14('brasa', () => golpe(u, o, 1.05, true)); if (o.hp > 0) aplicarEst3(o, 'queimando', 2, 50); } },
  m6_vigia: { quem: 'coruja4', cria: true, nm: 'Olho de Vigia', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'Inimigos a até 4 ficam LIDOS e MARCADOS (a magia neles dói mais).', run: async u => { for (const o of vivosC4('e').filter(o => ad(o, u) <= 4)) { aplicarEst3(o, 'revelado', 2, 100, true); aplicarEst3(o, 'marcado', 2, 100, true); } sfx('rune'); } },
  m6_rolar: { quem: 'tatuE4', cria: true, nm: 'Rolamento', ac: 3, pm: 0, rec: 0, alc: [1, 1], alvo: 'ini', d: 'x1,1 e pode DERRUBAR (40%).', run: async (u, o) => { await golpe(u, o, 1.1); if (o.hp > 0) aplicarEst3(o, 'caido', 1, 40); } },
  m6_couraca: { quem: 'tatuE4', cria: true, nm: 'Couraça de Engrenagem', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'GUARDA em si e VELA nos aliados colados.', run: async u => { u.st.guarda = 1; for (const o of vivosC4('p').filter(o => o !== u && ad(o, u) <= 1)) aplicarEst3(o, 'vela', 1, 100, true); sfx('guard'); } },
  m6_vapor: { quem: 'caldeira4', cria: true, nm: 'Bafo de Vapor', ac: 4, pm: 0, rec: 2, alvo: 'si', d: 'x0,6 (mágico) em todo inimigo a até 2 casas e AZAR (45%).', run: async u => { for (const o of vivosC4('e').filter(o => ad(o, u) <= 2)) { await comTipo14('brasa', () => golpe(u, o, 0.6, true, true)); if (o.hp > 0) aplicarEst3(o, 'azar', 1, 45); } } },
  m6_valvula: { quem: 'caldeira4', cria: true, nm: 'Válvula Morna', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'Aliados a até 2 curam 12% e ganham SEIVA por 2.', run: async u => { for (const o of vivosC4('p').filter(o => ad(o, u) <= 2)) { const h = Math.round(o.mhp * 0.12); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); aplicarEst3(o, 'regen', 2, 100, true); } sfx('heal'); } },
  m6_catraca: { quem: 'sentinelaS4', cria: true, nm: 'Catraca', ac: 3, pm: 0, rec: 0, alc: [1, 1], alvo: 'ini', d: 'x1,15 e LENTO (45%): "parada obrigatória".', run: async (u, o) => { await golpe(u, o, 1.15); if (o.hp > 0) aplicarEst3(o, 'lento', 1, 45); } },
  m6_ponto: { quem: 'sentinelaS4', cria: true, nm: 'Ponto Final', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'Trava as portas: GUARDA e CONTRAGOLPE por 2.', run: async u => { u.st.guarda = 1; aplicarEst3(u, 'contra', 2, 100, true); sfx('guard'); } }
});
Object.assign(PAPEL_CRIA3, { golemSuc4: 'Tanque físico: racha a defesa e se remenda', aranhaC4: 'Física e rápida: prende e acelera aliados', coruja4: 'Mágica de longe: queima e marca', tatuE4: 'Físico: derruba e protege os colados', caldeira4: 'Mágica em área: azar e cura de vapor', sentinelaS4: 'Físico: freia e contra-ataca' });
// ----- o Ferro-Velho: lugares, o Zé Parafuso -----
Object.assign(HUM13, {});
Object.assign(FALA12, { zeParafuso6: () => ['* O Zé Parafuso: "Essa sucata era das plantas do 31. Aí o fôlego do Vão vazou da Garagem e ela LEVANTOU. Agora morde. Captura, que é bicho bom de ter."', '* "Engrenagem viva! Me traz, que eu pago. Eu sou sucateiro, não sou bobo."'] });
FN12.tesouro_fv1 = async () => tesouro4(46, 30, { bombaP4: 2, rede4: 2 }, 500, 'Uma caixa de ferramentas do 31: bombas de pólvora, redes e cobres esquecidos.');
FN12.tesouro_fv2 = async () => tesouro4(3, 3, { plumaA4: 1, frasco: 1 }, 700, 'O cofre de um ônibus antigo, com a moedeira cheia. E embaixo, uma Pena de Âmbar.');
EQ3.chave31_6 = { nm: 'Chave do 31', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { atk: 14, mag: 14, def: 8 }, fx: ['domador'], d: 'A chave de ignição do 31. +14 ATQ, +14 MAG, +8 DEF e DOMADOR (as criaturas soltas batem 20% mais).' };
{ const _or7 = opsRegiao4; opsRegiao4 = function (g) { const L = _or7.apply(this, arguments); for (const [k, l] of [['ferroVelho', 'O Ferro-Velho do 31'], ['zeParafuso', 'O Zé Parafuso'], ['voltaFerro', 'A Garagem do 31']]) L.push({ k, label: l, d: '' }); return L; }; }
{ const _ur7 = usarRegiao4; usarRegiao4 = async function (k) {
  if (k === 'ferroVelho') { if (!G.flags.vistoFV6) { G.flags.vistoFV6 = true; await say('* Atrás da Garagem do 31, um portão de tela com uma placa torta: "FERRO-VELHO. NÃO ALIMENTE A SUCATA." Do outro lado, alguma coisa de lata vira a cabeça na sua direção.', 'n'); await say('[Criaturas MECÂNICAS. — Todas dá pra capturar. Ferro não gosta de faísca; lembra disso.]', 'sis'); } await fadeOut(10); irPara4('ferroVelho', 24, 30); return true; }
  if (k === 'voltaFerro') { await fadeOut(10); irPara4('capital', 80, 17); return true; }
  if (k === 'zeParafuso') return zeParafuso6();
  return _ur7.apply(this, arguments); }; }
async function zeParafuso6() { const F = G.flags, I = itens3(), n = I.engrenagem6 || 0; F.engr6 = F.engr6 || 0;
  await say(pick4(FALA12.zeParafuso6()));
  if (n <= 0) return say('[Engrenagens entregues: ' + F.engr6 + '. Aos 3: 500 cobres e uma Tinta Forte. Aos 6: a CHAVE DO 31. As criaturas do Ferro-Velho deixam cair.]', 'sis');
  const q = await choose('* Entregar ' + n + ' Engrenagem(ns) Viva(s) ao Zé?', ['Entregar', 'Agora não'], 'n', 0); if (q !== 0) return true;
  I.engrenagem6 = 0; const a = F.engr6; F.engr6 += n; sfx('item');
  if (a < 3 && F.engr6 >= 3) { G.cobres3 = (G.cobres3 || 0) + 500; I.tintaF4 = (I.tintaF4 || 0) + 1; await say('* "Três! Toma: quinhentos cobres e uma Tinta Forte, que um mago esqueceu aqui."'); }
  if (a < 6 && F.engr6 >= 6) { darEquip3('chave31_6'); await say('* O Zé tira do pescoço uma chave velha num barbante. "A chave de ignição do 31. O de verdade. Ele foi embora sem ela. Fica com você: bicho de lata obedece quem tem a chave."'); await say('[CHAVE DO 31 (+14 ATQ, +14 MAG, +8 DEF; DOMADOR).]', 'sis'); }
  if (F.engr6 < 6) await say('[Engrenagens entregues: ' + F.engr6 + ' de 6.]', 'sis'); return true; }
EVT4.push(async () => { if (typeof VAO_ORDEM4 !== 'undefined' && G.flags.vistoFV6 && !VAO_ORDEM4.includes('ferroVelho')) VAO_ORDEM4.push('ferroVelho'); });
// ----- enfeites do Ferro-Velho -----
{ const _da7 = decoArt12; decoArt12 = function (o, t, noite) {
  const P = (w, h) => { const c = mk(w, h); return [c, c.getContext('2d')]; };
  if (o.k === 'sucata6') { const k = 'suc6' + o.w + 'x' + o.h + ((o.x * 3 + o.y) % 3); if (A3[k]) return A3[k]; const w = (o.w || 2) * 16, h = (o.h || 2) * 16 + 10, [c, g] = P(w, h), r = (o.x * 7 + o.y * 13) % 97;
    g.fillStyle = '#5a5a62'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.2, h * 0.35); g.lineTo(w * 0.5, 4); g.lineTo(w * 0.8, h * 0.3); g.lineTo(w, h); g.fill();
    for (let i = 0; i < w * h / 90; i++) { const x = (i * 37 + r * 11) % w, y = h * 0.25 + ((i * 53 + r) % (h * 0.7)); g.fillStyle = ['#8a8a96', '#a86a3a', '#c8a040', '#6a7a8a', '#3a3a40', '#c84a3a'][(i + r) % 6]; g.fillRect(x, y, 3 + i % 4, 2 + (i % 3)); }
    g.fillStyle = '#2a2a30'; g.beginPath(); g.arc(w * 0.35, h * 0.6, 4, 0, 7); g.fill(); g.strokeStyle = '#c8a040'; g.beginPath(); g.arc(w * 0.65, h * 0.55, 5, 0, 7); g.stroke(); return A3[k] = c; }
  if (o.k === 'carcaca6') { const k = 'carc6'; if (A3[k]) return A3[k]; const [c, g] = P(128, 56); g.fillStyle = '#c8b040'; g.fillRect(4, 10, 120, 36); g.fillStyle = '#3a6aa8'; g.fillRect(4, 30, 120, 6);
    for (let i = 0; i < 6; i++) { g.fillStyle = i === 2 ? '#2a2a30' : '#8ac8e8'; g.fillRect(12 + i * 18, 14, 12, 12); } g.fillStyle = '#2a2a30'; g.beginPath(); g.arc(28, 48, 7, 0, 7); g.fill(); g.fillStyle = '#5a5a62'; g.fillRect(90, 42, 16, 10);
    g.fillStyle = '#e8e0c8'; g.font = '8px monospace'; g.fillText('31', 106, 24); g.fillStyle = 'rgba(90,60,30,0.5)'; g.fillRect(60, 10, 30, 36); return A3[k] = c; }
  if (o.k === 'guindaste6') { const [c, g] = P(48, 80); g.fillStyle = '#c8a040'; g.fillRect(20, 10, 6, 70); g.fillRect(4, 8, 44, 5); g.strokeStyle = '#3a3a40'; g.beginPath(); g.moveTo(8, 13); g.lineTo(8, 40); g.stroke(); g.fillStyle = '#5a5a62'; g.fillRect(4, 40, 9, 6); return c; }
  return _da7.apply(this, arguments); }; }
