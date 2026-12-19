// ================= T4 · CAPÍTULO 3 — A FORJA DEBAIXO DO MUNDO =================
// Roteiro (planejamento da T4): o Fundo-de-Forja é um MAPA VERTICAL de três andares ligados por elevadores (a Boca, a
// Cidade, o Coração). O DUDA é o herdeiro do Martelo e reconhece o baú pela tampa remendada do jeito errado ("quem te
// consertou?"). Durgo cobra o TRATADO DE MINÉRIO (Audiência na forja). A forja funciona com o fogo dos mortos que sai da
// URNA, e a Urna está ACORDADA: ela escolheu cuidar dos anões mortos. Duelo solo (o fogo dela queima memórias; as do baú
// estão guardadas, não digeridas). Depois o LESTE PARADO ataca para levá-la a Ermo: chefe com o Duda aliado (FORJA DE
// CAMPO: o Duda ergue MURALHAS no campo; a DUNA PARADA acerta quem não estiver colado numa muralha). ESCOLHA: respeitar a
// Urna (aliada: o FAVOR DA URNA, 1 vez por luta) ou guardá-la (Guardado: "Velório" no Invocar Guardado; a forja esfria e o
// Duda acende outra). PODER NOVO: a BRASA DA URNA (acende o escuro e derrete gelo fino).
// Estado: G.flags.c3s4 = 0 viajar · 1 a oficina do Duda · 2 o Martelo (tratado) · 3 o Coração (Urna + Leste) · 4 fim.
GRUPO12.forja4 = ['forjaBoca', 'forjaCidade', 'forjaCoracao'];
Object.assign(TEMA12.forja.cor, { ',': '#7a6a5a', 'v': '#5a4a42' });
COND4.duda4 = () => (G.flags.c3s4 || 0) >= 2;
const nomeUrna4 = () => (G.flags && G.flags.urnaNome4) || 'a Urna';
// ---------- arte ----------
function urnaArt4(f, s) { const k = 'urna4' + (f % 3) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(44, 56), b = f % 3, B = ramp('#a8783a');
  P.ball(22, 38, 16, 16, B, { amb: 0.45 }); P.rect(12, 18, 20, 6, B[2]); P.rect(10, 16, 24, 3, B[3]); P.rect(14, 52, 16, 4, B[1]);
  for (let i = 0; i < 5; i++) P.rect(10 + i * 6, 34, 3, 2, '#e8c060'); P.rect(13, 42, 18, 1, B[1]);
  const F = ['#ff6a20', '#ffb040', '#fff0a0'];
  for (let i = 0; i < 7; i++) { const x = 14 + i * 2.5 + ((i + b) % 2), h = 6 + ((i * 3 + b * 5) % 9); P.rect(Math.round(x), 16 - h, 2, h, F[(i + b) % 3]); }
  P.rect(16, 4 - (b % 2), 2, 2, '#c8c8d0'); P.rect(25, 2 + (b % 2), 2, 2, '#c8c8d0');   // as caras dos mortos na fumaça
  return A3[k] = P.outline().canvas(); }
function vultoArt4(f, s) { const k = 'vulto4' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(30, 46), b = f % 2, A = ramp('#c8a870');
  P.ball(15, 28, 9, 14, A, { amb: 0.35 }); P.ball(15, 11, 6, 7, A); P.rect(10, 9, 10, 4, '#5a4a2a'); P.rect(12, 10, 2, 1, '#fff4c0'); P.rect(17, 10, 2, 1, '#fff4c0');
  for (let i = 0; i < 6; i++) P.p(3 + (i * 5) % 26, 40 + (i % 3) - b, A[1]); P.rect(24, 16 - b, 2, 22, '#8a6a3a'); return A3[k] = P.outline().canvas(); }
function lesteArt4(f, s) { const k = 'leste4' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(60, 72), b = f % 2, A = ramp('#d8b878'), V = ramp('#8a5a3a');
  P.ball(30, 44, 18, 24, A, { amb: 0.4 }); P.ball(30, 16, 10, 11, A); P.rect(18, 8, 24, 6, V[2]); P.rect(16, 12, 6, 30, V[1]); P.rect(38, 12, 6, 30, V[1]);
  P.rect(24, 15, 4, 2, '#fff8d0'); P.rect(33, 15, 4, 2, '#fff8d0'); P.rect(25, 22, 10, 1, '#5a3a1a');
  for (let i = 0; i < 12; i++) P.p((i * 13 + 4) % 58, (i * 9 + 6) % 66, '#f0dca0');   // grãos de areia PARADOS no ar
  P.rect(46, 20 - b, 3, 44, '#6a4a2a'); P.rect(42, 18 - b, 11, 4, '#c8a060'); return A3[k] = P.outline().canvas(); }
function salamandraArt4(f, s) { return tint4(lagartoArt14(f, s), '#ff5a20', 0.4); }
function mineiroPArt4(f, s) { return tint4(fundidorArt6(f, s), '#c8d8f0', 0.45); }
// ---------- inimigos ----------
Object.assign(INIM3, {
  salamandra4: { nome: 'Salamandra de Lava', mhp: 7200, atkF: 3300, atkM: 3600, defF: 60, defM: 70, vel: 15, ten: 26, des: 14, ps: 5, ia: 'cao', cap: true, spr: (t, s) => salamandraArt4(Math.floor(t / 12), s), xp: 360 },
  prendidoA4: { nome: 'Mineiro Prendido', prendido4: true, mhp: 7800, atkF: 3700, atkM: 800, defF: 90, defM: 50, vel: 10, ten: 40, des: 10, ps: 3, ia: 'cao', spr: (t, s) => mineiroPArt4(Math.floor(t / 22), s), xp: 380 },
  vultoAreia4: { nome: 'Vulto de Areia', mhp: 6100, atkF: 2550, atkM: 3400, defF: 50, defM: 75, vel: 14, ten: 30, des: 16, ps: 4, ia: 'longe', alcance: 4, mago: { cor: '#e8d090', sig: 'Areia', sin: 'Calmaria' }, spr: (t, s) => vultoArt4(Math.floor(t / 18), s), xp: 380 },
  lesteParado4: { nome: 'O Leste Parado', chefe: true, mhp: 22500, atkF: 2950, atkM: 3050, defF: 85, defM: 85, vel: 12, ten: 90, des: 14, ps: 3, ia: 'cao', mago: { cor: '#f0dca0', sig: 'Areia', sin: 'Calmaria' }, spr: (t, s) => lesteArt4(Math.floor(t / 26), s), xp: 7000 },
  urna4: { nome: 'A Urna (selvagem)', chefe: true, mhp: 10800, atkF: 2550, atkM: 3620, defF: 70, defM: 80, vel: 11, ten: 80, des: 12, ps: 2, ia: 'longe', alcance: 4, mago: { cor: '#ff8a30', sig: 'Brasa', sin: 'Memória' }, spr: (t, s) => urnaArt4(Math.floor(t / 10), s), xp: 3200 }
});
Object.assign(RES3, { salamandra4: { brasa: 90, geada: -50 }, prendidoA4: { fisico: 10 }, vultoAreia4: { faisca: 40, geada: -30, seiva: -20 }, lesteParado4: { faisca: 60, geada: -30, seiva: -30, brasa: 20 }, urna4: { brasa: 100, geada: -40, vao: -20 } });
Object.assign(ESC3, { salamandra4: 3, prendidoA4: 5, vultoAreia4: 3, lesteParado4: 12, urna4: 8 });
Object.assign(FRAQ_FIS3, { salamandra4: ['corte'], prendidoA4: ['mordida'], vultoAreia4: ['corte'], lesteParado4: ['mordida'], urna4: ['mordida'] });
Object.assign(XP3, { salamandra4: 360, prendidoA4: 380, vultoAreia4: 380, lesteParado4: 7000, urna4: 3200 });
Object.assign(COBRE3, { salamandra4: 20, prendidoA4: 0, vultoAreia4: 0, lesteParado4: 0, urna4: 0 });
MOVES3.salamandra4 = [{ nm: 'Mordida de Brasa', alc: [1, 1], pow: 1.0, tipo: 'brasa', def: { k: 'anel' }, st: ['queimando', 2, 50], p: 3 }, { nm: 'Cuspe de Lava', alc: [2, 4], pow: 0.9, tipo: 'brasa', def: { k: 'desvio' }, p: 2, rec: 2 }];
MOVES3.prendidoA4 = [{ nm: 'Picareta Parada', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, st: ['quebrado', 1, 50], p: 3 }, { nm: 'Desmoronar', alc: [1, 2], pow: 0.9, largo: true, def: { k: 'desvio' }, st: ['caido', 1, 40], p: 2, rec: 2 }];
MOVES3.vultoAreia4 = [{ nm: 'Grão no Olho', alc: [1, 4], pow: 0.8, def: { k: 'desvio' }, st: ['azar', 1, 50], p: 3 }, { nm: 'Areia que Não Cai', pag: 'Areia + Calmaria', alc: [1, 4], pow: 0.9, largo: true, tipo: 'faisca', def: { k: 'anel' }, st: ['selado', 1, 50], p: 2, rec: 2 }];
MOVES3.lesteParado4 = [{ nm: 'Lâmina de Duna', alc: [1, 2], pow: 1.1, def: { k: 'anel' }, p: 3 }, { nm: 'Miragem', pag: 'Areia + Calmaria', alc: [1, 5], pow: 0.8, def: { k: 'seq', n: 5 }, st: ['azar', 2, 60], p: 2, rec: 2 }, { nm: 'Sede', alc: [1, 3], pow: 0.9, def: { k: 'agarrao' }, prende: true, st: ['fraco', 2, 70], p: 2, rec: 3 }];
MOVES3.urna4 = [{ nm: 'Fogo dos Mortos', alc: [1, 4], pow: 1.0, tipo: 'brasa', def: { k: 'desvio' }, st: ['queimando', 2, 60], p: 3 }, { nm: 'Cinza que Lembra', pag: 'Brasa + Memória', alc: [1, 4], pow: 0.8, largo: true, tipo: 'brasa', def: { k: 'anel' }, st: ['tonto', 1, 50], p: 2, rec: 2 }, { nm: 'O Velório', alc: [1, 3], pow: 1.7, tipo: 'brasa', def: { k: 'anel' }, prep: true, p: 1, rec: 4 }];
Object.assign(LUTA4, {
  salamandras: { nm: 'Salamandras de Lava', inimigos: ['salamandra4', 'salamandra4'], bioma: 'pedreira', seed: 4401 },
  salamandras2: { nm: 'Salamandras de Lava', inimigos: ['salamandra4', 'salamandra4', 'prendidoA4'], bioma: 'pedreira', seed: 4402 },
  mineirosP: { nm: 'Mineiros Prendidos', inimigos: ['prendidoA4', 'prendidoA4', 'salamandra4'], bioma: 'pedreira', seed: 4403 },
  mineirosP2: { nm: 'Mineiros Prendidos', inimigos: ['prendidoA4', 'prendidoA4', 'prendidoA4'], bioma: 'pedreira', seed: 4404 }
});
// as lutas na forja: escuro de forja (tingido quente)
{ const _a4fo = arena3; arena3 = function (cfg) { const p = _a4fo.apply(this, arguments); if (AR && cfg && cfg.forja4) AR.forja4 = true; return p; }; }
{ const _dh4fo = desenhaHud6; desenhaHud6 = function () { if (AR && AR.forja4) { bx.fillStyle = 'rgba(80,30,10,0.18)'; bx.fillRect(0, 0, W, H); } return _dh4fo.apply(this, arguments); }; }
{ const _lp4f = lutaPatrulha4; lutaPatrulha4 = async function (id) { if (REINO4.grupo === 'forja4') { const _lv = lutaVila3; lutaVila3 = cfg => _lv(Object.assign({}, cfg, { forja4: true, ally4: (G.flags.c3s4 || 0) >= 3 ? ['duda'] : null })); try { return await _lp4f.apply(this, arguments); } finally { lutaVila3 = _lv; } } return _lp4f.apply(this, arguments); }; }

// ---------- o DUDA (aliado que você controla): forja de campo ----------
function dudaSpr4(t, s) { const L = IA3.am_duda_arena; if (L && L.length) return escAm4('duda', 'arena', L[Math.floor(t / 30) % 2]); return fimH13(humano13('duda_t').s[0]); }
function dudaUnid4() { const bau = (G.grupo3 || []).find(m => m.id === 'bau'), lv = (bau && bau.lv) || 100;
  return novaUnidade({ id: 'duda4', nome: 'Duda', lv, mhp: 13500 + (lv - 100) * 120, mmp: 100, atkF: 200 + (lv - 100) * 2, atkM: 60, defF: 140, defM: 90, vel: 11, ten: 40, des: 12, dom: 0, ps: 3, spr: dudaSpr4 }, 'p', 0, 0); }
ARMA3.duda4 = { nm: 'Martelo', min: 1, max: 1, forma: 'unico', pow: 1.2 }; PASSOS3.duda4 = 3;
TEC3.dudaMuralha4 = { quem: 'duda4', nm: 'Muralha de Campo', ac: 3, pm: 0, rec: 2, alvo: 'si', d: 'Ergue até 2 MURALHAS de pedra nas casas livres coladas no Duda. Bloqueiam caminho e protegem da DUNA PARADA quem estiver colado nelas.',
  run: async (u) => { let n = 0; for (const [dx, dy] of [[1, 0], [0, -1], [0, 1], [-1, 0], [1, -1], [1, 1]]) { if (n >= 2) break; const x = u.x + dx, y = u.y + dy; if (!andavel(x, y) || unidadeEm(x, y)) continue; AR.m[y][x].t = 'pedra'; (AR.muralhas4 = AR.muralhas4 || []).push([x, y]); poeira3(cxu({ x, y }), cyu({ x, y }), 10, '#a89a8a', { v: 1 }); n++; }
    sfx('hit'); falaArena(n ? 'Duda: "Gambiarra de pedra! Fica atrás, mano!"' : 'Duda: "Não tem onde botar muralha aqui. Sai da frente."'); await wait(16); } };
TEC3.dudaConserto4 = { quem: 'duda4', nm: 'Gambiarra', ac: 3, pm: 0, rec: 2, alvo: 'ali', alc: [1, 1], d: 'Conserta o aliado colado no meio da luta: cura 25% e ele ganha VELA (o próximo golpe sai pela metade).',
  run: async (u, o) => { const h = Math.round(o.mhp * 0.25); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); aplicarEst3(o, 'vela', 1, 100, true); sfx('heal'); falaArena('Duda: "Fita, prego e fé. Tá novo."'); } };
TEC3.dudaMartelada4 = { quem: 'duda4', nm: 'Martelada de Herdeiro', ac: 4, pm: 0, rec: 2, alvo: 'ini', alc: [1, 1], d: 'x1.6 e o alvo fica QUEBRADO (resistências -30) por 2.', run: async (u, o) => { await golpe(u, o, 1.6); if (o.hp > 0) aplicarEst3(o, 'quebrado', 2, 100, true); } };
{ const _td4d = tecsDe3; tecsDe3 = function (u) { if (u && u.id === 'duda4') return ['dudaMuralha4', 'dudaConserto4', 'dudaMartelada4']; return _td4d.apply(this, arguments); }; }
{ const _nr4d = novaRodada; novaRodada = function () {
  try { if (AR && AR.rodada === 0 && PALLY4 && PALLY4.includes('duda')) { const mid = Math.floor(ROWS / 2), u = dudaUnid4(), [x, y] = livrePerto3(3, mid - 1); u.x = x; u.y = y; AR.u.push(u); PALLY4 = PALLY4.filter(q => q !== 'duda'); } } catch (e) { console.error(e); }
  return _nr4d.apply(this, arguments); }; }
// ---------- a DUNA PARADA do Leste (a cada 3 rodadas) ----------
{ const _a4d = arena3; arena3 = function (cfg) { const p = _a4d.apply(this, arguments);
  if (AR && cfg && cfg.duna4) { AR.duna4 = 3; AR.muralhas4 = []; const b0 = AR.u.find(u => u.id === 'bau') || { x: 4, y: 5 }; for (const [x, y] of [[b0.x + 1, b0.y - 1], [b0.x + 1, b0.y + 2]]) { const [a, b] = livrePerto3(x, y); AR.m[b][a].t = 'pedra'; AR.muralhas4.push([a, b]); } }
  return p; }; }
const naMuralha4 = u => AR.muralhas4 && AR.muralhas4.some(([x, y]) => Math.abs(x - u.x) + Math.abs(y - u.y) === 1);
{ const _nr4du = novaRodada; novaRodada = function () {
  const r = _nr4du.apply(this, arguments);
  try { if (AR && AR.duna4 && AR.u.some(o => o.id === 'lesteParado4' && o.hp > 0) && AR.rodada > 1) {
    AR.duna4--; if (AR.duna4 === 1) falaArena('O Leste Parado levanta os braços. A areia do campo inteiro sobe e FICA no ar. (Na PRÓXIMA rodada: DUNA PARADA. Fiquem colados numa MURALHA.)');
    if (AR.duna4 <= 0) { AR.duna4 = 3; let n = 0; for (const u of AR.u) if (u.lado === 'p' && u.hp > 0 && !u.parado4) { if (naMuralha4(u)) num(u, 'ABRIGO', '#e8d8b0'); else { dano(u, Math.round(u.mhp * 0.20), '#e8d090', { tag: 'DUNA' }); aplicarEst3(u, 'lento', 1, 100, true); n++; } }
      falaArena('DUNA PARADA. ' + (n ? n + ' do grupo levam a areia inteira.' : 'As muralhas do Duda seguram a areia.')); shake(8); checarFim(); } } } catch (e) { }
  return r; }; }
{ const _dh4du = desenhaHud6; desenhaHud6 = function () { if (AR && AR.duna4 === 1) { for (let i = 0; i < 60; i++) { bx.fillStyle = 'rgba(232,208,144,0.7)'; bx.fillRect(hash(i, 4, 8) % W, hash(i, 5, 8) % H, 1, 1); } bx.fillStyle = 'rgba(200,170,100,0.10)'; bx.fillRect(0, 0, W, H); } return _dh4du.apply(this, arguments); }; }

// ---------- a Urna depois da escolha ----------
// aliada: o FAVOR DA URNA (técnica do baú, 1 vez por luta); guardada: ela entra no Invocar Guardado (Velório).
const velorio4 = async (forte) => { cutIn10('A Urna', 'O Velório', f => urnaArt4(f, '')); await wait(40); const k = forte ? 0.25 : 0.15;
  for (const o of AR.u) if (o.lado === 'e' && o.hp > 0) { aplicarEst3(o, 'queimando', 2, 100, true); dano(o, Math.round(o.mhp * 0.04), '#ff8a30', { tag: 'VELÓRIO' }); }
  for (const o of AR.u) if (o.lado === 'p' && o.hp > 0) { const h = Math.round(o.mhp * k); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); limparEst3(o); } sfx('crit'); await wait(12); };
TEC3.favorUrna4 = { quem: 'bau', humanoTb: true, nm: 'Favor da Urna', ac: 2, pm: 0, rec: 99, alvo: 'si', get lv() { return G.flags.urna4 === 'aliada' ? 0 : 9999; }, d: 'A Urna, aliada da forja, manda o fogo dos mortos UMA vez por luta: todo inimigo queima, todo aliado cura 15% e perde os estados ruins.', run: async () => velorio4(false) };
TEC3.chamarUrna4 = { quem: 'bau', humanoTb: true, nm: 'Chamar a Urna', ac: 4, pm: 20, rec: 99, alvo: 'si', get lv() { return G.flags.urna4 === 'guardada' ? 0 : 9999; }, d: 'GUARDADO: o Velório. Todo inimigo queima, todo aliado cura 25% e perde os estados ruins.', run: async () => velorio4(true) };
GUARD46.push('chamarUrna4');
Object.assign(FALA12, {
  guardaF4: () => ['* O guarda anão do portão: "Superfície? Chapéu? Nome? ...Baú. Tá. Pode passar. O Mestre Durgo disse que se aparecesse um baú com cara de quem não paga imposto, era pra deixar."'],
  cambista4: () => [G.flags.minerio4 ? '* O cambista: "Pedra-luz do reino, ferro da forja. Desde o tratado, a balança sorri."' : '* O cambista de minério: "Pedra-luz da superfície vale ouro aqui embaixo. O Mestre Durgo quer as minas do reino. O reino quer as armas da forja. Alguém vai sair chorando."'],
  mineiro4: () => ['* Um mineiro de barba cheia de pó: "Lá embaixo, no Coração, a forja tá quente demais. A Urna acordou. Ela canta de noite, um canto de enterro. Bonito. Dá medo."'],
  durgo4: () => ['* Mestre Durgo bate o martelo uma vez: "Anão não agradece. Anão esquenta." Depois, mais baixo: "O meu herdeiro fala de você como se fosse irmão. Isso me irrita. E me alegra."'],
  duda4: () => ['Tua tampa tá torta, mano. Quem te consertou foi um cego? Vem cá que eu acerto.', 'Eu mando nessa oficina. Na Terra eu mandava na rua. Aqui eu mando em anão. É a mesma coisa, só que mais barbudo.', 'O Caio virou LOBO? E tu virou BAÚ? E eu virei ANÃO? A gente tá num desenho animado, né.'],
  hilda4: () => ['* Hilda nem tira o olho da peça: "O garoto novo é bom. Teimoso. Chegou chorando e saiu martelando. Igual a todo mundo que presta."'],
  anoes4: () => ['* "O herdeiro do Mestre é da superfície. Da superfície de OUTRO MUNDO. A gente não comenta. A gente comenta muito."', '* Um anão carrega uma bigorna nas costas como quem carrega um gato.']
});
Object.assign(FN12, { vesper4: async () => say('* A pedra dos mestres. O último nome, mais novo que os outros: VESPER. Uma vela que não apaga. Alguém deixou uma flor hoje.') });
// ---------- lugares e viagem ----------
{ const _or4f = opsRegiao4; opsRegiao4 = function (grupo) { const L = _or4f.apply(this, arguments);
  for (const k of ['portaoF', 'cambio', 'guarita', 'elevCidade', 'elevBoca', 'elevCoracao', 'elevCidade2', 'durgo', 'duda', 'tavernaF', 'urna']) L.push({ k, label: ({ portaoF: 'O Portão', cambio: 'Câmbio de Minério', guarita: 'A guarita', elevCidade: 'O elevador (descer à Cidade)', elevBoca: 'O elevador (subir à Boca)', elevCoracao: 'O elevador grande (descer ao Coração)', elevCidade2: 'O elevador grande (subir à Cidade)', durgo: 'O Salão do Martelo', duda: 'A Oficina do Duda', tavernaF: 'Taverna da Bigorna Fria', urna: 'A Forja-Mãe' })[k], d: '' });
  return L; }; }
{ const _ur4f = usarRegiao4; usarRegiao4 = async function (k) {
  const F = G.flags, elev = async (mapa, x, y, txt) => { sfx('blipLow', 200); await fadeOut(14); if (txt) { cena3(t => { bx.fillStyle = '#1a0e0a'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 20; i++) { bx.fillStyle = '#3a2a22'; bx.fillRect((i * 37) % W, (t * 2 + i * 23) % H, 6, 2); } }, []); await fadeIn(6); await say(txt); await fadeOut(8); } irPara4(mapa, x, y); };
  switch (k) {
    case 'elevCidade': await elev('forjaCidade', 47, 33, F.elevVisto4 ? null : '* A gaiola de ferro desce pela corrente, rangendo. A rocha passa pela grade, camada por camada: cinza, vermelha, preta. O ar esquenta. Lá embaixo, uma cidade inteira acesa em fogo.'); F.elevVisto4 = true; return true;
    case 'elevBoca': await elev('forjaBoca', 47, 18); return true;
    case 'elevCoracao': if ((F.c3s4 || 0) < 3) { await say('* Dois anões cruzam os martelos na frente do elevador grande. "O Coração está fechado. Ordem do Mestre."'); return true; } await elev('forjaCoracao', 7, 29, '* O elevador grande desce mais fundo do que devia ser possível. O calor bate na tampa como mão. Lá embaixo, rios de lava e um canto. Um canto de enterro.'); return true;
    case 'elevCidade2': await elev('forjaCidade', 7, 33); return true;
    case 'portaoF': await say(pick4(FALA12.guardaF4())); return true;
    case 'cambio': await say(pick4(FALA12.cambista4())); return true;
    case 'guarita': await say('* A guarita do portão. Um anão dorme de capacete. Na parede, um cartaz desbotado da T... de antigamente: "PROCURA-SE: O BAÚ". Alguém escreveu embaixo: "achamos, é gente boa".'); return true;
    case 'durgo': await say(pick4(FALA12.durgo4()), 'durgo6'); return true;
    case 'duda': await say(pick4(FALA12.duda4()), 'duda'); return true;
    case 'tavernaF': if ((G.cobres3 || 0) < 40) { await say('* Quarenta cobres o quarto. Falta cobre.'); return true; } { const q = await choose('* Taverna da Bigorna Fria: dormir aqui? (40 cobres; cama de pedra quente)', ['Sim', 'Não'], 'n'); if (q === 0) { G.cobres3 -= 40; await descansar3(); } } return true;
    case 'urna': await say(F.urna4 === 'guardada' ? '* A Forja-Mãe nova, acesa pelo Duda com o martelo dele. O fogo é menor. É de gente viva.' : '* A Forja-Mãe arde. Dentro dela, a Urna canta baixinho para os mortos. Ela sabe que você está aqui. Ela não se importa.'); return true;
  }
  return _ur4f.apply(this, arguments); }; }
{ const _vg4 = viagem4; viagem4 = async function () {
  const F = G.flags; if ((F.c2s4 || 0) < 4) return _vg4.apply(this, arguments);
  const ops = [{ label: 'O Norte', d: 'Carroça até a fronteira, depois a Estrada do Norte.' }, { label: 'Fundo-de-Forja', d: 'Carroça até a montanha. Depois, a Boca.' }, { label: 'Ficar', d: '' }];
  const i = await list({ x: -OXW() + Math.max(6, (W - 200) / 2), y: 60, w: 200, title: 'A Estação · destinos', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 });
  if (i === 0) { await fadeOut(12); irPara4('norteEstrada', 31, 42); return true; }
  if (i === 1) { await fadeOut(14); if (!F.forjaVista4) { cena3(t => bgForjaFora4(t), so7([atorEu(110, 186), atorLume3(80, 186), atCaio4(140, 186)])); await fadeIn(14); await say('* Dois dias de carroça até a montanha. O Caio cheira o ar o caminho inteiro. "Ferro. Suor. E gente mandona. É ele, mano. Eu sei que é."'); F.forjaVista4 = true; await fadeOut(12); } irPara4('forjaBoca', 26, 30); return true; }
  return true; }; }
function bgForjaFora4(t) { ceu3(t, 'tarde'); bx.fillStyle = '#5a4a46'; bx.beginPath(); bx.moveTo(0, 190); bx.lineTo(W * 0.35, 40); bx.lineTo(W * 0.5, 60); bx.lineTo(W * 0.7, 20); bx.lineTo(W, 170); bx.lineTo(W, H); bx.lineTo(0, H); bx.fill();
  bx.fillStyle = '#1a0e0a'; bx.fillRect(W * 0.46, 140, 40, 50); bx.fillStyle = '#ff8a30'; bx.fillRect(W * 0.46 + 4, 150, 32, 40); luz3(W * 0.46 + 20, 170, 60, '#ff8a30', 0.35);
  for (let i = 0; i < 6; i++) { bx.fillStyle = 'rgba(80,70,70,0.5)'; bx.beginPath(); bx.arc(W * 0.7 + Math.sin(t / 30 + i) * 6, 20 - ((t * 0.3 + i * 12) % 60), 6 + i, 0, 7); bx.fill(); } bx.fillStyle = '#6a5a4a'; bx.fillRect(0, 190, W, H - 190); vinheta3(0.35); }
function bgCoracao4(t) { bx.fillStyle = '#1a0806'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) { bx.fillStyle = '#2a120c'; bx.fillRect(i * W / 7 - 10, 0, 22, 150); }
  bx.fillStyle = '#a82a0a'; bx.fillRect(0, 160, W, 14); for (let i = 0; i < 20; i++) { bx.fillStyle = i % 2 ? '#ff7a18' : '#ffc040'; bx.fillRect((i * 31 + t) % W, 163 + (i % 3) * 3, 8, 2); }
  bx.fillStyle = '#3a2a26'; bx.fillRect(W / 2 - 60, 40, 120, 110); bx.fillStyle = '#1a0806'; bx.fillRect(W / 2 - 40, 70, 80, 80); const c = urnaArt4(Math.floor(t / 10), ''); if (c) bx.drawImage(c, W / 2 - c.width / 2, 150 - c.height); luz3(W / 2, 120, 90, '#ff8a30', 0.35);
  bx.fillStyle = '#4a3a2a'; bx.fillRect(0, 174, W, H - 174); vinheta3(0.5); }

// ---------- a história do Cap. 3 ----------
const atDuda4 = (x, y) => ({ x, y, img: t => escAm4('duda', 'cena', iaq('am_duda_frente', 0)) || fimH13(humano13('duda_t').f[0]) });
const atDurgo4 = (x, y) => ({ x, y, img: t => pessoa5(DURGO6, Math.floor(t / 30), 'f', '') });
let FALA_DUDA4 = '';
{ const _sayD = say; say = function (text, who) { if (who === 'duda') FALA_DUDA4 = text; return _sayD.apply(this, arguments); }; }
WHO.duda.portrait = () => ((G.flags.c3s4 || 0) >= 1 ? (rostoAm4('duda', FALA_DUDA4) || rosto4('duda_t')) : rosto4('duda_t'));
{ const _h4c3 = histT4_4; histT4_4 = function () {
  const F = G.flags, s = F.c3s4 || 0;
  if ((F.c2s4 || 0) < 4) return _h4c3();
  if (s === 0) return { nm: 'O cheiro de ferro', d: 'O Caio sente "cheiro de Duda" vindo do Fundo-de-Forja. A Estação tem carroça até a montanha.', onde: REINO4.grupo === 'forja4' ? 'Desça pelo elevador até a Cidade' : 'A Estação do Bonde (Bairro Novo)', ks: ['viagem', 'elevCidade'], run: async () => { if (REINO4.grupo !== 'forja4') return viagem4(); F.c3s4 = 1; return usarRegiao4('elevCidade'); } };
  if (s === 1) return { nm: 'A oficina do herdeiro', d: 'O herdeiro do Martelo tem uma oficina na Cidade. Dizem que ele veio "da superfície de outro mundo".', onde: REINO4.grupo === 'forja4' ? 'A Oficina do Duda (Cidade, oeste)' : 'Fundo-de-Forja', ks: ['duda', 'elevCidade'], run: async () => { if (REINO4.grupo === 'forja4' && CID12.d === CIDADES12.forjaCidade) return reencontroDuda4(); return usarRegiao4('elevCidade'); } };
  if (s === 2) return { nm: 'O Martelo', d: 'Mestre Durgo quer falar com o rei da superfície. Sobre minas. E sobre a Urna.', onde: 'O Salão do Martelo (Cidade, norte)', ks: ['durgo'], run: martelo4 };
  if (s === 3) return { nm: 'O Coração da forja', d: 'A Urna acordou lá embaixo, e o Leste Parado está vindo buscá-la.', onde: REINO4.grupo === 'forja4' ? 'O elevador grande → a Forja-Mãe' : 'Fundo-de-Forja', ks: ['urna', 'elevCoracao'], run: async () => { if (CID12.d === CIDADES12.forjaCoracao) return coracao4(); return usarRegiao4('elevCoracao'); } };
  return null; }; }
async function reencontroDuda4() {
  const F = G.flags; G.humano3 = false;   // v15: o Duda reconhece pela dobradiça: o baú aparece de BAÚ
  cena3(t => bgCoracao4(t), so7([atorEu(96, 186), atorLume3(64, 186), atCaio4(126, 186), atDuda4(196, 188)])); await fadeIn(14);
  await say('* A Oficina do herdeiro: ferramenta pendurada em ordem de tamanho, um quadro com tarefas riscadas, e um anão de barba ruiva trançada gritando com três aprendizes ao mesmo tempo.', 'n');
  await say('NÃO é assim que segura a tenaz! — Quem botou a lima no lugar do formão? Eu vou descobrir. Eu SEMPRE descubro.', 'duda');
  await say('* O Caio para na porta e começa a tremer de rir antes de falar qualquer coisa.', 'n');
  await say('...Mano. Olha a BARBA dele.', 'caio');
  await say('* O anão se vira. Vê um homem-lobo de camisa de goleiro rindo na porta da oficina dele. A tenaz cai da mão.', 'n');
  await say('...Caio? CAIO? Tu tá PELUDO. Tu tá com RABO. — Peraí. Peraí. Eu tô vendo coisa. É o calor da forja.', 'duda');
  await say('Eu também achei isso quando acordei. Mano, olha quem eu trouxe.', 'caio');
  await say('* O Duda olha para você. Primeiro para o rosto de gente. Depois desce o olho, como mecânico olha carro. E para na tampa. Na tampa do baú, no remendo da dobradiça.', 'n');
  await say('...Quem te consertou? — Essa dobradiça tá do jeito errado. Prego do lado de fora. Só um cara no mundo prega dobradiça assim, que eu passei a infância inteira consertando o que ele quebrava.', 'duda');
  await say('Eu mesmo. Com a boca.', 'me');
  await say('* O Duda não chora. Ele cruza os braços, fecha a cara, respira fundo, e fica vermelho até a raiz da barba. Depois anda até você e te dá um abraço de anão, que é um abraço que quebra costela de baú.', 'n');
  await say('Tu morreu. Eu organizei a vaquinha da coroa de flores. Eu escolhi a FONTE da faixa. — E tu tá aqui, sendo um baú, com dobradiça torta. Eu vou consertar isso agora. Fica parado.', 'duda');
  await say('[Registro: segundo amigo. Este conserta tudo e manda em todo mundo. — Eu gostei dele. Ele organiza prateleira.]', 'sis');
  await say('Cadê os outros? O Beto, o Rafa, o Nando? Vocês caíram junto?', 'duda');
  await say('Não sei, mano. Eu tô procurando faz quatro anos. — Achei esse aí primeiro porque ele faz barulho.', 'caio');
  await say('O Mestre Durgo quer falar contigo. Coisa de Pilar com Pilar. Minério, tratado, papel. E a Urna. — Lá embaixo tem uma coisa acordada, e ele tá com medo. Anão não tem medo. Ele tá.', 'duda');
  F.c3s4 = 2; await fadeOut(12);
}
async function martelo4() {
  const F = G.flags; G.humano3 = true;
  cena3(t => bgCoracao4(t), so7([atorEu(96, 186), atorLume3(64, 186), atDuda4(140, 188), atDurgo4(196, 188)])); await fadeIn(14);
  await say('Baú. — Pilar com Pilar, sem chapéu e sem conversa: eu preciso de pedra-luz das suas minas. Você precisa das minhas armas. A guerra vem. Todo mundo sabe que vem.', 'durgo6');
  await pedido4('O tratado de minério com o Fundo-de-Forja.', 'durgo6', 'Eu quero a Pedreira Velha e as minas do norte do seu reino. Em troca, a forja faz as armas da sua gente pela metade do preço.', [
    { curto: 'Ceder as minas', txt: 'As minas do norte para a forja. Armas pela metade.', pol: { pil: 8, tes: 6, fama: -4, ord: -2 }, flag: { minerio4: 'minas' }, depois: '* Durgo bate o martelo uma vez. "Feito." Lá nas Vilas, o capataz da Pedreira vai reclamar por um ano.' },
    { curto: 'Sociedade', txt: 'As minas continuam do reino; a forja manda mestres, e o lucro é meio a meio.', pol: { pil: 4, tes: 3, ord: 2 }, flag: { minerio4: 'meio' }, depois: '* "Meio a meio. Anão odeia meio a meio." Ele aceita. Anão odeia e aceita muita coisa.' },
    { curto: 'Pedra-luz só por venda', txt: 'O reino vende pedra-luz pelo preço de mercado. Sem minas.', pol: { tes: 8, pil: -5 }, flag: { minerio4: 'venda' }, depois: '* "Comerciante." Durgo diz isso como quem cospe. Mas paga.' }]);
  await say('Agora a Urna. — A Forja-Mãe queima com o fogo dos nossos mortos. Mil anos de anão, cada um uma brasa. A Urna guarda esse fogo. Ela dormia. Acordou.', 'durgo6');
  await say('Ela escolheu ficar. Cuidar dos mortos que acendem a forja. E agora tem uma coisa de areia parada rondando as minas, perguntando por ela. Eu não sei quem é. Eu sei que não respira.', 'durgo6');
  await say('[O Leste Parado. Um dos Quatro Ventos. Ele quer a Urna para o Primeiro Fôlego.]', 'sis');
  await say('Eu vou com vocês. A forja é a minha casa agora. — E alguém tem que levantar muralha enquanto o baú faz a cara feia dele.', 'duda');
  await say('[O DUDA entra nas lutas lá de baixo como aliado: MURALHA DE CAMPO (ergue pedra no campo), GAMBIARRA (cura e dá Vela) e MARTELADA DE HERDEIRO (quebra as resistências).]', 'sis');
  F.c3s4 = 3; await fadeOut(12);
}
async function coracao4() {
  const F = G.flags; G.humano3 = false;
  cena3(t => bgCoracao4(t), so7([atorEu(110, 186), atorLume3(70, 186), atDuda4(140, 188), atCaio4(40, 186)])); await fadeIn(16);
  await say('* A Forja-Mãe. Uma boca de pedra do tamanho de uma catedral, e dentro dela, no meio do fogo, uma URNA de bronze. Em volta dela, brasas flutuando. Cada brasa tem um rosto. Barbas, tranças, sorrisos de anão.', 'n');
  await say('* A Urna canta. Não com boca: com o fogo. Um canto de enterro, lento, bonito. Os rostos nas brasas cantam junto.', 'n');
  await say('[Ela é um dos Sete. A memória dos mortos. — Ela sabe que você é um recipiente. Ela não quer ir para dentro de nada. Ela vai testar se você queima.]', 'sis');
  await say('* O fogo se vira para você. Só para você. A Lume dá um passo e o fogo a empurra de volta com carinho, como quem tira uma criança da beira do fogão.', 'n');
  await say('[O fogo dela queima lembranças. As de todo mundo, menos as suas: as suas estão guardadas, não digeridas. — Só você entra. Acalme ela: 60% da vida dela basta.]', 'sis');
  await fadeOut(10);
  const b = G.grupo3.find(m => m.id === 'bau'); b.hp = b.mhp; b.mp = b.mmp;
  await lutaVila3({ inimigos: ['urna4'], seed: 4220, bioma: 'estrada', party: [b], forja4: true, obrigatoria: true, tensao: 20, hora: 600, rende: { urna4: 0.4 }, bgPerda: t => bgCoracao4(t) });
  cena3(t => bgCoracao4(t), so7([atorEu(110, 186), atorLume3(70, 186), atDuda4(140, 188), atCaio4(40, 186)])); await fadeIn(12);
  await say('* O fogo baixa. A Urna para de cantar. As brasas com rosto chegam perto da sua tampa, uma por uma, e olham. Uma delas, de barba branca, sorri.', 'n');
  await say('[Ela leu você. — Ela viu o que você guarda. Ela não tem medo de você agora.]', 'sis');
  await say('* E então a areia entra. Pelo elevador, pelas rachaduras, pela lava. Areia que não cai: fica parada no ar, grão por grão, como neblina de vidro.', 'n');
  cena3(t => bgCoracao4(t), so7([atorEu(110, 186), atorLume3(70, 186), atDuda4(140, 188), atCaio4(40, 186), { x: 212, y: 196, img: t => lesteArt4(Math.floor(t / 26), '') }]));
  await say('O Primeiro Fôlego quer a memória dos mortos. — Quem respira esquece. Quem não respira, guarda. Ela vem comigo.', 'n');
  await say('Não vem não. — CAIO, segura os da esquerda. LUME, atrás de mim. Baú, faz a cara feia.', 'duda');
  await say('[O LESTE PARADO. A cada três rodadas, a DUNA PARADA: quem não estiver COLADO numa MURALHA leva a areia inteira. O Duda já ergueu duas. Ele ergue mais. Eu aviso uma rodada antes.]', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['lesteParado4', 'vultoAreia4', 'vultoAreia4'], seed: 4420, bioma: 'pedreira', forja4: true, duna4: true, ally4: ['duda'], obrigatoria: true, tensao: 30, hora: 600, bgPerda: t => bgCoracao4(t) });
  cena3(t => bgCoracao4(t), so7([atorEu(110, 186), atorLume3(70, 186), atDuda4(140, 188), atCaio4(40, 186), atDurgo4(190, 188)])); await fadeIn(14);
  await say('* O Leste Parado se desfaz de uma vez, como castelo de areia quando a onda chega. A areia cai. Finalmente cai, toda, no chão, e vira só areia.', 'n');
  await say('* A Urna olha para você. As brasas olham. Mestre Durgo chega correndo pelo elevador, de martelo na mão, tarde demais e furioso por isso.', 'n');
  await say('[Ela quer saber o que você vai fazer com ela. — Ela pode ficar. Ou pode ir para dentro de você. Ela deixa você escolher. Isso é raro.]', 'sis');
  const r = await escolhaD20('* A Urna, a memória dos mortos.', [
    { curto: 'Respeitar a escolha dela', txt: '"Fica com eles. Eles precisam de você mais do que eu." (Ela vira aliada da forja e do reino: um FAVOR por luta.)' },
    { curto: 'Pedir para guardá-la', txt: '"O Leste volta. Dentro de mim ninguém te leva." (Ela vira Guardado. A forja esfria até o Duda acender outra.)' }], 'n');
  if (r.i === 0) {
    F.urna4 = 'aliada'; aplicaPol4({ pil: 6, fama: 3 });
    await say('* A Urna volta para o fundo da Forja-Mãe. O canto recomeça, mais alto. E uma brasa sai do fogo, pequena, e pousa na sua tampa. Não queima. Esquenta.', 'n');
    await say('Ela te deu uma brasa. — Ninguém nunca ganhou brasa da Urna. Nem eu. Mil anos de martelo e ela me dá ATENÇÃO, no máximo.', 'durgo6');
  } else {
    F.urna4 = 'guardada'; aplicaPol4({ pil: -3, ord: 4 });
    await say('* A Urna inclina a boca de bronze. As brasas com rosto entram nela, uma por uma, como gente entrando em casa. E ela entra na sua tampa. Morna. Pesada. Cheia de gente.', 'n');
    await say('* A Forja-Mãe apaga. Pela primeira vez em mil anos, o Fundo-de-Forja fica no escuro. Os anões param de bater martelo, todos ao mesmo tempo.', 'n');
    await say('* E o Duda pega um carvão, bate o martelo dele na bigorna velha, uma vez, duas, cem, até sair faísca. E acende a forja nova. Pequena. Viva.', 'n');
    await say('...Fogo de gente viva. É menor. — Mas é nosso. O garoto acendeu. O HERDEIRO acendeu.', 'durgo6');
  }
  F.brasa4 = true; F.salvos4 = (F.salvos4 || 0) + 6;
  await say('[PODER NOVO: a BRASA DA URNA. Uma luz que não apaga: acende passagens escuras (o canto escuro do Vão de Baixo, por exemplo) e derrete gelo fino.]', 'sis');
  await say('* Mais tarde, na oficina, o Duda conserta a dobradiça da sua tampa. Direito. Pela primeira vez na vida de alguém.', 'n');
  await say('Eu fico, mano. A forja é minha casa agora. — Mas se tu precisar de muralha, tu grita. Eu vou de elevador, carroça, a pé. Eu vou.', 'duda');
  await say('O Beto. — Alguém sabe do Beto? O mar de Salgema parou de cantar. A Santa não canta. E o Beto... o Beto desenhava o mar. Sempre o mar.', 'duda');
  F.c3s4 = 4; salvar3(); await fadeOut(30);
  V.scene = 'card3'; await cartao3(['Fim do Capítulo 3', '', 'Próximo:', 'O Mar Que Parou de Cantar'], { n: 220 });
  irPara4('forjaCidade', 9, 30); G.humano3 = true;
}
