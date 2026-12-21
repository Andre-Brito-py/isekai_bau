// ================= T4 · CAPÍTULO 8 — A LEGIÃO DO BAÚ =================
// (antes "A Legião da Tampa"; o usuário achou o termo "tampa" usado demais.) A DEFESA DA CAPITAL.
// Ermo põe em marcha a MARÉ BRANCA: tudo o que ele parou (gente de Auren, elfos da Floresta, soldados da Coroa) anda para a
// Capital, com lanternas brancas, sem respirar, atrás do ARAUTO. Três dias. E o casamento é na sexta.
// Etapas (G.flags.c8m4): 0 o aviso (Observatório: o Otávio e o Dobrador) · 1 A LEGIÃO: cada um que já lutou com o baú comanda
// uma frente (leg8: amp na Casa do Baú, duda na Forja, caio na Escola de Lança, beto no Correio das Conchas, caixa no coreto
// se a Caixa estiver guardada). Cada general vira uma TROPA na luta do cerco (cfg.legiao8: de rodada em rodada, uma tropa age)
// · 2 OS CAMPOS DE FORA (portão oeste: batedores Prendidos, 6 lavradores parados para SOPRAR, a torre, o moinho) e a PONTE
// VELHA: o PORTA-ESTANDARTE PARADO (mini-chefe, rende 40%) traz o recado do Nando · 3 a VÉSPERA (de noite, no muro: a Lume; a
// Rita e a fita; front8 'portao' (Caio e Duda) | 'ponte' (Beto e Rafa)) · 4 O CERCO (o portão oeste ao amanhecer): a Maré, a
// frente escolhida, o ARAUTO na praça (rende 50%); Ermo desce a CALMARIA sobre a Capital inteira; só o baú se mexe; "guarda o
// último fôlego sem o prender": o baú GUARDA o fôlego da cidade dentro dele, e o Vão acorda: O VÃO DESPERTO (escolha 1 de 3,
// t4_formafinal.js); A MÃO BRANCA (duelo solo na Calmaria); o fôlego devolvido · 5 O CASAMENTO (a praça do coreto, ao pôr do
// sol) · 6 fim.
GRUPO12.campos8 = ['campos8', 'ponte8'];
TEMA12.campos8 = { base: ',', cor: Object.assign({}, TEMA12.reino.cor) };
const c8 = () => G.flags.c8m4 || 0;
const leg8 = () => G.flags.leg8 || (G.flags.leg8 = {});
const GENERAIS8 = () => ['amp', 'duda', 'caio', 'beto'].concat(G.flags.caixa45 ? ['caixa'] : []);
const ehCampos8 = () => REINO4.grupo === 'campos8';
const nmCaixa8 = () => (typeof nmCx45 === 'function' ? nmCx45() : 'a Caixa');
const nmAmp8 = () => G.flags.nomeAmp3 || 'a Ampulheta';

// ---------- atores e fundos ----------
const atAmp8 = (x, y) => ({ x, y, img: t => (typeof ampDesp11 === 'function' && ampDesp11() ? iaq('ad_frente', Math.floor(t / 30) % 3) : null) || ampulhetaArt(Math.floor(t / 16), '', true) });
const atCaixa8 = (x, y) => ({ x, y, img: t => libertaArt45(t, '') });
const atRita8 = (x, y) => atorSp('rita', x, y);
function bgMuro8(t, hora) {   // em cima do muro da Capital: a cidade atrás, os campos na frente, a fileira de lanternas brancas no horizonte
  ceu3(t, hora || 'noite'); const noite = hora === 'noite' || !hora;
  bx.fillStyle = noite ? '#1e2a1e' : '#5a7a3a'; bx.fillRect(0, 120, W, 40);
  for (let i = 0; i < 70; i++) { const x = (i * 37 + 11) % W, y = 112 + (i * 7) % 8 + Math.sin(t / 40 + i) * 0.4; bx.fillStyle = 'rgba(250,250,255,' + (noite ? 0.9 : 0.5) + ')'; bx.fillRect(Math.round(x), Math.round(y), 1, 1); if (noite && i % 9 === 0) luz3(x, y, 5, '#eef2ff', 0.15); }
  bx.fillStyle = '#6a6470'; bx.fillRect(0, 158, W, 12); for (let x = 0; x < W; x += 16) { bx.fillStyle = '#7a7480'; bx.fillRect(x, 150, 10, 10); }
  bx.fillStyle = '#4a4450'; bx.fillRect(0, 170, W, H - 170); for (let x = 6; x < W; x += 40) { bx.fillStyle = '#ffd890'; bx.fillRect(x, 176, 2, 3); if (noite) luz3(x + 1, 177, 18, '#ffd890', 0.2); }
  vinheta3(noite ? 0.5 : 0.25); }
function bgCerco8(t, modo) {   // o portão oeste: a Maré Branca chegando pelos campos; 'calma' = tudo parado (Calmaria)
  ceu3(t, modo === 'alvorada' ? 'manha' : modo === 'tarde' ? 'tarde' : 'dia');
  bx.fillStyle = '#7a8a4a'; bx.fillRect(0, 110, W, 60); for (let i = 0; i < 12; i++) { bx.fillStyle = i % 2 ? '#c8b060' : '#a89040'; bx.fillRect(i * W / 12, 118 + (i % 3) * 6, W / 12 - 4, 4); }
  const n = modo === 'longe' ? 50 : 110; for (let i = 0; i < n; i++) { const x = (i * 29 + 5) % W, y = 110 + (i * 13) % (modo === 'longe' ? 10 : 40), mv = modo === 'calma' ? 0 : Math.sin(t / 12 + i) * 0.6;
    bx.fillStyle = '#d8dce8'; bx.fillRect(Math.round(x), Math.round(y + mv), 2, 5); bx.fillStyle = '#f4f6ff'; bx.fillRect(Math.round(x), Math.round(y - 2 + mv), 2, 2); if (i % 7 === 0) luz3(x, y - 3, 6, '#f4f6ff', 0.2); }
  bx.fillStyle = '#5a5460'; bx.fillRect(0, 160, W, 12); for (let x = 0; x < W; x += 16) { bx.fillStyle = '#6a6470'; bx.fillRect(x, 152, 10, 10); }
  bx.fillStyle = '#7a6a5a'; bx.fillRect(0, 172, W, H - 172);
  if (modo === 'calma') { bx.fillStyle = 'rgba(200,215,235,0.35)'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { bx.fillStyle = 'rgba(245,248,255,0.8)'; bx.fillRect((i * 53) % W, (i * 37) % H, 1, 1); } }
  vinheta3(0.3); }
function bgCasamento8(t, hora) {   // a praça do coreto enfeitada: bandeirinhas, flores, lanternas de pedra-luz, o coreto no fundo
  ceu3(t, hora || 'tarde'); bx.fillStyle = '#5a8a3a'; bx.fillRect(0, 150, W, H - 150); bx.fillStyle = '#b8a888'; bx.fillRect(0, 168, W, H - 168);
  try { const c = coretoArt19(t, hora === 'noite'); if (c) bx.drawImage(c, Math.round(W / 2 - c.width / 2), 168 - c.height); } catch (e) { }
  const cs = ['#e84a4a', '#f0c030', '#3a8ae8', '#4ac84a', '#e86ac8', '#ffffff']; for (let r = 0; r < 2; r++) for (let x = 0; x < W; x += 12) { const y = 26 + r * 20 + 8 * Math.sin(Math.PI * x / W); bx.fillStyle = cs[(x / 12 + r) % 6]; bx.beginPath(); bx.moveTo(x, y); bx.lineTo(x + 9, y); bx.lineTo(x + 4, y + 8); bx.fill(); }
  for (let i = 0; i < 14; i++) { const x = 8 + i * (W - 16) / 13; bx.fillStyle = ['#f0e0f0', '#ffd8e0', '#fff4c0'][i % 3]; bx.fillRect(Math.round(x), 164, 3, 3); bx.fillStyle = '#4a8a3a'; bx.fillRect(Math.round(x) + 1, 167, 1, 2); }
  for (let i = 0; i < 4; i++) { const x = 30 + i * (W - 60) / 3; bx.fillStyle = '#6a6470'; bx.fillRect(x, 120, 2, 48); bx.fillStyle = '#ffe8a0'; bx.fillRect(x - 2, 116, 6, 5); luz3(x + 1, 118, 26, '#ffe0a0', hora === 'noite' ? 0.35 : 0.15); }
  for (let i = 0; i < 18; i++) { const ph = ((t * 0.4 + i * 37) % 200) / 200; bx.globalAlpha = Math.sin(ph * 3.14) * 0.8; bx.fillStyle = cs[i % 6]; bx.fillRect(Math.round((i * 47 + Math.sin(t / 20 + i) * 8) % W), Math.round(ph * 160), 2, 2); } bx.globalAlpha = 1;
  vinheta3(0.25); }

// ---------- inimigos: a Maré Branca ----------
const gente8 = (k, h, cor, a) => (t, s) => { const L = humano13(k); const c = escH5(L.s[Math.floor(t / 30) % 2] || L.f[0], h); return cor ? tint4(c, cor, a) : c; };
function estandarteArt8(f) {   // o Porta-Estandarte: um guarda grande, parado, com a bandeira branca de Ermo (sem desenho nenhum: é isso que assusta)
  const k = 'est8' + (f % 2); if (A3[k]) return A3[k]; const base = gente8('guardaR', 72, '#c8d0e0', 0.55)(f * 30, ''), c = mk(base.width + 26, base.height + 18), x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.fillStyle = '#5a4a3a'; x.fillRect(base.width + 4, 0, 3, c.height - 4); const o = (f % 2) * 2; x.fillStyle = '#f4f6fa'; x.fillRect(base.width + 7, 2, 18, 22 + o); x.fillStyle = '#dfe4ee'; x.fillRect(base.width + 7, 14, 18, 2); x.fillRect(base.width + 21 - o, 24 + o, 4, 3);
  x.drawImage(base, 0, 18); return A3[k] = c; }
function maoArt8(f) {   // A MÃO BRANCA: Ermo não vem. Manda a mão. Um avatar maior, liso, sem dobra, com os dedos abertos sobre a cidade
  const k = 'mao8' + (f % 2); if (A3[k]) return A3[k]; const e = escH5(ermoArt6(f), 96), c = mk(e.width + 40, e.height + 10), x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.globalAlpha = 0.35; x.fillStyle = '#e8ecf4'; x.beginPath(); x.ellipse(c.width / 2, c.height / 2, c.width / 2, c.height / 2, 0, 0, 7); x.fill(); x.globalAlpha = 1;
  x.drawImage(e, 20, 10); x.fillStyle = '#f8f9fc'; for (let i = 0; i < 5; i++) { x.fillRect(6 + i * 3, 30 - (i === 2 ? 4 : i % 2 ? 2 : 0) + (f % 2), 2, 10); x.fillRect(c.width - 20 + i * 3, 30 - (i === 2 ? 4 : i % 2 ? 2 : 0) - (f % 2), 2, 10); }
  return A3[k] = c; }
Object.assign(INIM3, {
  soldadoP8: { nome: 'Soldado da Maré', prendido4: true, mhp: 9200, atkF: 4100, atkM: 500, defF: 110, defM: 60, vel: 11, ten: 40, des: 10, ps: 3, ia: 'cao', spr: gente8('guarda', 50, '#c8d0e0', 0.6), xp: 460 },
  arqueiroP8: { nome: 'Arqueiro Parado da Floresta', prendido4: true, mhp: 7000, atkF: 3900, atkM: 900, defF: 60, defM: 80, vel: 15, ten: 30, des: 20, ps: 4, ia: 'longe', alcance: 5, spr: gente8('guardaElfo', 54, '#c8d8e8', 0.55), xp: 460 },
  lanceiroP8: { nome: 'Lanceiro da Maré', prendido4: true, mhp: 9800, atkF: 4300, atkM: 400, defF: 130, defM: 60, vel: 10, ten: 50, des: 10, ps: 3, ia: 'cao', spr: gente8('guardaR', 52, '#c0c8d8', 0.6), xp: 480 },
  estandarteP8: { nome: 'O Porta-Estandarte Parado', chefe: true, prendido4: true, mhp: 22500, atkF: 4600, atkM: 1800, defF: 130, defM: 90, vel: 11, ten: 70, des: 12, ps: 3, ia: 'cao', spr: (t, s) => estandarteArt8(Math.floor(t / 34)), xp: 4600 },
  arautoC8: { nome: 'O Arauto', chefe: true, mhp: 48000, atkF: 5500, atkM: 3900, defF: 90, defM: 100, vel: 17, ten: 80, des: 22, ps: 4, ia: 'longe', alcance: 6, spr: (t, s) => nandoXSpr5(t, s), xp: 9800 },
  maoErmo8: { nome: 'A Mão Branca', chefe: true, mhp: 12200, atkF: 3090, atkM: 3390, defF: 90, defM: 90, vel: 13, ten: 99, des: 16, ps: 3, ia: 'cao', spr: (t, s) => maoArt8(Math.floor(t / 30)), xp: 12000 }
});
Object.assign(RES3, { soldadoP8: { fisico: 10, luz: -30 }, arqueiroP8: { luz: -30, geada: 10 }, lanceiroP8: { fisico: 20, luz: -30 }, estandarteP8: { fisico: 20, luz: -30, brasa: -20 }, arautoC8: { luz: -20, fisico: 10 }, maoErmo8: { vao: -40, luz: 20, fisico: 10 } });
Object.assign(ESC3, { soldadoP8: 4, arqueiroP8: 3, lanceiroP8: 4, estandarteP8: 9, arautoC8: 12, maoErmo8: 14 });
Object.assign(FRAQ_FIS3, { soldadoP8: ['mordida'], arqueiroP8: ['corte'], lanceiroP8: ['mordida'], estandarteP8: ['mordida'], arautoC8: ['corte'], maoErmo8: ['mordida'] });
Object.assign(XP3, { soldadoP8: 460, arqueiroP8: 460, lanceiroP8: 480, estandarteP8: 4600, arautoC8: 9800, maoErmo8: 12000 });
Object.assign(COBRE3, { soldadoP8: 0, arqueiroP8: 0, lanceiroP8: 0, estandarteP8: 0, arautoC8: 0, maoErmo8: 0 });
Object.assign(DROP3, { soldadoP8: [['velaB4', 0.2], ['frasco', 0.1]], arqueiroP8: [['gole4', 0.25]], lanceiroP8: [['frasco', 0.15]] });
MOVES3.soldadoP8 = [{ nm: 'Espada Sem Fôlego', alc: [1, 1], pow: 1.05, def: { k: 'anel' }, p: 3 }, { nm: 'Escudo na Cara', alc: [1, 1], pow: 0.8, def: { k: 'anel' }, st: ['tonto', 1, 40], p: 2, rec: 2 }];
MOVES3.arqueiroP8 = [{ nm: 'Flecha de Lanterna', alc: [2, 5], pow: 1.0, def: { k: 'desvio' }, st: ['marcado', 2, 50], p: 3 }, { nm: 'Chuva Parada', alc: [2, 5], pow: 0.7, largo: true, def: { k: 'seq', n: 4 }, p: 2, rec: 3 }];
MOVES3.lanceiroP8 = [{ nm: 'Lança da Coroa', alc: [1, 2], pow: 1.1, def: { k: 'anel' }, st: ['quebrado', 1, 40], p: 3 }, { nm: 'Muro de Lanças', alc: [1, 2], pow: 0.8, largo: true, def: { k: 'seq', n: 3 }, st: ['lento', 1, 50], p: 2, rec: 2 }];
MOVES3.estandarteP8 = [{ nm: 'Haste da Bandeira', alc: [1, 2], pow: 1.1, def: { k: 'anel' }, st: ['caido', 1, 35], p: 3 }, { nm: 'A Bandeira Sem Desenho', alc: [1, 4], pow: 0.7, largo: true, def: { k: 'seq', n: 4 }, st: ['fraco', 2, 55], p: 2, rec: 2 },
  { nm: 'Avançar, Maré', alc: [1, 3], pow: 1.7, def: { k: 'anel' }, prep: true, p: 1, rec: 4 }];
MOVES3.arautoC8 = (MOVES3.arauto6 || []).map(m => Object.assign({}, m)).concat([{ nm: 'A Flecha Que Erra de Propósito', alc: [2, 6], pow: 1.5, def: { k: 'desvio' }, prep: true, p: 1, rec: 4 }]);
MOVES3.maoErmo8 = [{ nm: 'Dedo no Peito', alc: [1, 1], pow: 1.05, def: { k: 'anel' }, st: ['lento', 1, 50], p: 3, quer: 'bau' },
  { nm: 'O Ar Que Para', alc: [1, 3], pow: 0.85, tipo: 'vao', largo: true, def: { k: 'seq', n: 5 }, st: ['fraco', 2, 55], p: 2, rec: 2, quer: 'bau' },
  { nm: 'A Mão Que Fecha', alc: [1, 2], pow: 0.8, def: { k: 'agarrao' }, prende: true, st: ['selado', 1, 60], p: 2, rec: 3, quer: 'bau' },
  { nm: 'Silêncio', alc: [1, 4], pow: 1.8, tipo: 'vao', def: { k: 'anel' }, prep: true, p: 1, rec: 4, quer: 'bau' }];
Object.assign(LUTA4, {
  batedores8: { nm: 'Batedores da Maré', inimigos: ['soldadoP8', 'soldadoP8'], bioma: 'estrada', seed: 8801 },
  batedores8b: { nm: 'Batedores da Maré', inimigos: ['soldadoP8', 'arqueiroP8', 'soldadoP8'], bioma: 'estrada', seed: 8802 },
  arqueiros8: { nm: 'Arqueiros Parados', inimigos: ['arqueiroP8', 'arqueiroP8', 'soldadoP8'], bioma: 'estrada', seed: 8803 },
  lanceiros8: { nm: 'Lanceiros da Maré', inimigos: ['lanceiroP8', 'lanceiroP8', 'arqueiroP8'], bioma: 'estrada', seed: 8804 },
  mista8: { nm: 'A Vanguarda', inimigos: ['lanceiroP8', 'soldadoP8', 'arqueiroP8', 'arqueiroP8'], bioma: 'estrada', seed: 8805 }
});
{ const _lp8 = lutaPatrulha4; lutaPatrulha4 = async function (id) { if (ehCampos8()) { const _lv = lutaVila3; lutaVila3 = cfg => _lv(Object.assign({}, cfg, { bgPerda: t => bgCerco8(t, 'longe') })); try { return await _lp8.apply(this, arguments); } finally { lutaVila3 = _lv; } } return _lp8.apply(this, arguments); }; }
// no mapa, os batedores são gente (tingida de branco): o mesmo gerador
{ const _sg8 = sprGente12; sprGente12 = function (n, t) {
  const B = n && { soldadoP8: ['guarda', '#c8d0e0'], arqueiroP8: ['guardaElfo', '#c8d8e8'], lanceiroP8: ['guardaR', '#c0c8d8'] }[n.p];
  if (B) { const c = _sg8.call(this, Object.assign({}, n, { p: B[0] }), t); return c ? tint4(c, B[1], 0.6) : c; }
  return _sg8.apply(this, arguments); }; }
Object.assign(NOME12, { soldadoP8: 'Soldado da Maré', arqueiroP8: 'Arqueiro Parado', lanceiroP8: 'Lanceiro da Maré' });

// ---------- A LEGIÃO na luta: cada general é uma TROPA que age, uma por rodada, em rodízio ----------
// a tropa nunca derruba um Prendido (derrubar no golpe é perder ele para sempre): para em 1 de vida
function feroz8(o, f, cor, tag) { let d = Math.round(o.mhp * f); if (o.prendido4) d = Math.min(d, o.hp - 1); if (d > 0) dano(o, d, cor, { tag }); }
const TROPA8 = {
  amp: { nm: () => nmAmp8(), f: () => { const L = AR.u.filter(o => o.lado === 'e' && o.hp > 0); for (const o of L) aplicarEst3(o, 'lento', 1, 100, true); return 'atrasa o relógio deles: todo inimigo fica LENTO.'; } },
  duda: { nm: () => 'O Duda', f: () => { const L = AR.u.filter(o => o.lado === 'p' && o.hp > 0).sort((a, b) => b.x - a.x).slice(0, 2); for (const o of L) { aplicarEst3(o, 'vela', 1, 100, true); num(o, 'MURALHA', '#c8a878'); } return 'ergue muralha de campo: os dois da frente ganham VELA.'; } },
  caio: { nm: () => 'O Caio', f: () => { const L = AR.u.filter(o => o.lado === 'e' && o.hp > 0).sort(() => Math.random() - 0.5).slice(0, 2); for (const o of L) feroz8(o, 0.04, '#d8c8a8', 'ALCATEIA'); return 'solta a Alcateia: dois inimigos levam mordida (4%).'; } },
  beto: { nm: () => (G.flags.piratas4 === 'marinha' ? 'A Capitã Marola' : 'O Beto'), f: () => { if (G.flags.piratas4 === 'marinha') { for (const o of AR.u.filter(o => o.lado === 'e' && o.hp > 0)) feroz8(o, o.chefe ? 0.015 : 0.03, '#e8c890', 'CANHÃO'); return 'a frota no rio atira: canhão em todo inimigo.'; }
    for (const o of AR.u.filter(o => o.lado === 'p' && o.hp > 0)) { const h = Math.round(o.mhp * 0.05); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8ae0ff'); } return 'canta a música do mar: o grupo cura 5%.'; } },
  caixa: { nm: () => nmCaixa8(), f: () => { const L = AR.u.filter(o => o.lado === 'e' && o.hp > 0 && !o.chefe); const o = L[Math.floor(Math.random() * L.length)]; if (o) aplicarEst3(o, 'sono', 1, 55); return 'canta a Cantiga de Ninar por cima da muralha' + (o ? ': um soldado boceja.' : '.'); } },
  urna: { nm: () => G.flags.urnaNome4 || 'A Urna', f: () => { const L = AR.u.filter(o => o.lado === 'e' && o.hp > 0); const o = L[Math.floor(Math.random() * L.length)]; if (o) aplicarEst3(o, 'queimando', 2, 80); return 'acende o fogo dos mortos na frente deles.'; } }
};
function tropas8() { const L = GENERAIS8().filter(k => leg8()[k]); if (G.flags.urna4 === 'guardada' && leg8().amp) L.push('urna'); return L; }
{ const _a8 = arena3; arena3 = function (cfg) { const p = _a8.apply(this, arguments); if (AR && cfg && cfg.legiao8) AR.legiao8 = tropas8(); return p; }; }
{ const _nr8 = novaRodada; novaRodada = function () { const r = _nr8.apply(this, arguments);
  try { if (AR && AR.legiao8 && AR.legiao8.length && AR.rodada > 0) { const k = AR.legiao8[(AR.rodada - 1) % AR.legiao8.length], T = TROPA8[k]; if (T) { const msg = T.f(); falaArena('A LEGIÃO — ' + T.nm() + ' ' + msg); sfx('buff'); } } } catch (e) { console.error(e); }
  return r; }; }

// ---------- falas, lugares, Soprar ----------
const LAV8 = ['um lavrador com a foice no alto, no meio do golpe no trigo', 'uma moça com um balde, a água parada no ar entre o balde e o cocho', 'um velho sentado na cerca, o cachimbo aceso e a fumaça em pé', 'um menino correndo atrás de uma galinha; a galinha também parou, no meio do pulo', 'uma mulher pendurando roupa, o lençol inflado de um vento que não está mais lá', 'um moleiro carregando um saco de farinha nas costas, curvado'];
async function soprar8(i) {
  const F = G.flags; F.soprou8 = F.soprou8 || {}; if (F.soprou8[i]) return;
  const q = await choose('* Parado no meio do gesto: ' + LAV8[i] + '.', ['Soprar', 'Deixar'], 'n', 0); if (q !== 0) return;
  sfx('rune'); await say('* Você chega perto e SOPRA. O ar sai quente, de um lugar fundo. A pessoa engasga, tosse e respira. Olha em volta. Você aponta o portão oeste, e ela corre para a Capital.', 'n');
  F.soprou8[i] = 1; const n = Object.keys(F.soprou8).length; await say('[Fôlego devolvido: ' + n + ' de 6. — Cada um que corre para dentro do muro é um a menos marchando contra ele.]', 'sis');
  if (n === 6) { const I = itens3(); I.frasco = (I.frasco || 0) + 2; G.cobres3 = (G.cobres3 || 0) + 800; aplicaPol4({ fama: 2 }); sfx('item');
    await say('* Mais tarde, no portão, os seis te esperam: o moleiro, a moça do balde, o velho do cachimbo. Trazem o que salvaram de casa. "Não é muito, Majestade. É o que o celeiro tinha." Dois frascos de âmbar e um saco de moedas de cobre.', 'n');
    await say('[+2 Frascos de Âmbar, +800 cobres. — E seis pessoas que vão contar pra todo mundo quem soprou nelas.]', 'sis'); }
}
{ const _np8 = npcs12; npcs12 = function (d) { let L = _np8.apply(this, arguments); if (!d) return L;
  if (d.tema === 'campos8') { const S = G.flags.soprou8 || {}; L = L.filter(n => !(n.ks && /^soprar8_/.test(n.ks[0]) && S[n.ks[0].slice(8)])); }
  return L; }; }
{ const _or8x = opsRegiao4; opsRegiao4 = function (grupo) { const L = _or8x.apply(this, arguments);
  for (const [k, l] of [['campos8', 'O portão oeste'], ['voltaCampos8', 'A Capital'], ['torre8', 'A torre de vigia'], ['moinho8', 'O moinho parado'], ['estandarte8', 'O meio da ponte'], ['horizonte8', 'A estrada branca']]) L.push({ k, label: l, d: '' });
  for (let i = 0; i < 6; i++) L.push({ k: 'soprar8_' + i, label: 'Soprar', d: '' });
  return L; }; }
FN12.tesouro_cf1 = async () => tesouro4(60, 30, { frasco: 1, gole4: 2, velaB4: 2 }, 500, 'Uma caixa de sementes trancada, com fundo falso: um frasco, goles e velas. O lavrador guardava para o inverno.');
FN12.tesouro_cf2 = async () => tesouro4(3, 14, { plumaA4: 1, orvalho5: 2 }, 900, 'O cofre do moleiro, enterrado sob a pedra do moinho velho: uma Pena de Âmbar e duas poções de orvalho.');
{ const _ur8x = usarRegiao4; usarRegiao4 = async function (k) {
  const F = G.flags;
  if (/^soprar8_/.test(k)) { await soprar8(k.slice(8)); return true; }
  switch (k) {
    case 'campos8': if (c8() >= 2 && c8() < 4) { await fadeOut(10); irPara4('campos8', 61, 20); return true; } if (c8() >= 5) { await say('* O portão oeste, aberto de novo. As carroças dos Campos de Fora entram com trigo e saem com tijolo. Alguém pendurou uma lanterna branca apagada no arco, de lembrança.'); return true; }
      await say('* O portão oeste da Capital. Do outro lado, os Campos de Fora: trigo, moinhos, a estrada que vai para Auren.'); return true;
    case 'voltaCampos8': await fadeOut(10); irPara4('capital', 4, 27); return true;
    case 'torre8': await say(c8() >= 3 ? '* A torre de vigia velha. Lá de cima, a fileira de lanternas brancas está mais perto. Bem mais perto.' : '* Você sobe a torre de vigia velha. Lá de cima, no horizonte do oeste, uma linha fina e branca, como giz num quadro: lanternas. Milhares. Andando sem pressa.');
      await say('[Ninguém corre na Maré. Gente que não respira não cansa e não tem pressa. — Isso é o pior.]', 'sis'); return true;
    case 'moinho8': await say('* O moinho parado. As pás estão em pé, contra o vento que não sopra. Lá dentro, a farinha suspensa no ar como neblina, brilhando na luz da porta.'); return true;
    case 'horizonte8': await horizonte8(); return true;
    case 'estandarte8': if (c8() === 2) return estandarte8(); await say('* O meio da Ponte Velha. A bandeira branca sem desenho ficou presa no parapeito. Ninguém teve coragem de jogar no rio.'); return true;
  }
  return _ur8x.apply(this, arguments); }; }

// ---------- a história ----------
{ const _h4c8 = histT4_4; histT4_4 = function () {
  const F = G.flags, s = c8();
  if ((F.c7m4 || 0) < 5) return _h4c8();
  if (s === 0) return { nm: 'O que o Otávio viu', d: 'O Otávio mandou chamar com urgência. Não é estrela.', onde: 'O Observatório do Otávio (a colina do leste)', ks: ['observ'], run: aviso8 };
  if (s === 1) { const L = GENERAIS8().filter(k => !leg8()[k]), O = { amp: ['casa', 'Casa do Baú (' + nmAmp8() + ')'], duda: ['forja', 'Forja do Reino (o Duda)'], caio: ['escola', 'Escola de Lança (o Caio e a Rita)'], beto: ['correio', 'Correio das Conchas (o Beto)'], caixa: ['fogueira6', 'o coreto (' + nmCaixa8() + ')'] };
    return { nm: 'A Legião', d: 'Cada um que já lutou com você comanda uma frente. Faltam: ' + L.map(k => O[k][1]).join('; ') + '.', onde: L.map(k => O[k][1]).join(' · '), ks: L.map(k => O[k][0]),
      run: async () => { const k = L.find(q => O[q][0] === ULTK5) || L[0]; return general8(k); } }; }
  if (s === 2) return { nm: 'Os Campos de Fora', d: 'Os batedores da Maré estão nas fazendas a oeste do muro. Sopre quem puder. Na Ponte Velha, alguém segura a bandeira deles.', onde: ehCampos8() ? 'A Ponte Velha (oeste dos Campos) — o meio da ponte' : 'O portão oeste da Capital', ks: ['campos8', 'estandarte8'], run: async () => (ULTK5 === 'estandarte8' ? estandarte8() : usarRegiao4('campos8')) };
  if (s === 3) return { nm: 'A véspera', d: 'Amanhã a Maré chega. Hoje é a última noite antes.', onde: ehCampos8() ? 'Volte à Capital' : 'A Casa do Baú', ks: ['casa', 'voltaCampos8'], run: async () => (ULTK5 === 'voltaCampos8' ? (await fadeOut(10), irPara4('capital', 4, 27)) : vespera8()) };
  if (s === 4) return { nm: 'O cerco', d: 'A Maré Branca chegou ao portão oeste.', onde: 'O portão oeste da Capital', ks: ['campos8'], run: cerco8 };
  if (s === 5) return { nm: 'Sexta-feira', d: 'O casamento. Na praça do coreto, ao pôr do sol.', onde: 'A praça do coreto', ks: ['fogueira6'], run: casamento8 };
  return null; }; }

async function aviso8() {
  const F = G.flags; G.humano3 = fase3() !== 'noite' && fase3() !== 'madrugada';
  cena3(t => bgMuro8(t, 'noite'), so7([atorEu(96, 188), atorLume3(66, 188), atOta40(140, 186), atDob8(196, 188)])); await fadeIn(14);
  await say('* O Observatório, de noite. O Otávio não olha pela luneta: está com ela apontada para o OESTE, rente ao chão. O Dobrador está do lado dele, imóvel, como quem espera um trem.', 'n');
  await say('Os cinco Parados que vocês venceram voltaram a piscar. Vau, Norte, Leste, Oeste, Sul. — Eu ia dar uma festa. Aí eu olhei para baixo.', 'otavio');
  await say('Olha. Aquela linha branca, no horizonte. Não é estrela. Estrela não anda.', 'otavio');
  await say('* Pela luneta, a linha vira gente. Milhares. Com lanternas brancas na mão, de luz fria, andando em fileira pela estrada de Auren. Ninguém fala. Ninguém tosse. Ninguém tropeça.', 'n');
  await say('É tudo o que ele parou. — Auren inteira. Os elfos da Floresta que ficaram no vidro. Os soldados da Coroa. Os barqueiros do rio. Ele não deixou nada parado à toa. Ele estava juntando.', 'dobrador8');
  await say('A Maré Branca. Na frente, um arqueiro de capa escura. — Chegam em três dias. Na quinta, de manhã.', 'dobrador8');
  await say('* Ninguém fala por um tempo. Lá embaixo, na praça do coreto, alguém já pendurou as primeiras bandeirinhas. Para sexta.', 'n');
  await say('...O casamento é sexta.', 'lume');
  const q = await choose('* A Lume não olha para você. Olha para as bandeirinhas.', ['"A gente adia. Só um pouco."', '"Sexta é sexta."', 'Pegar a mão dela.'], 'me', 1);
  F.aviso8 = q;
  await say(['Não. — Se a gente adiar, ele decidiu o dia do meu casamento. Ele não decide nada meu. A gente casa sexta. Eles chegam quinta. Então a gente tem até quinta pra ganhar.', 'Sexta é sexta. — Viu, professor? Ele entendeu. Eles chegam quinta. A gente tem até quinta pra ganhar.', '* Ela aperta de volta, com força. "Sexta. Eles chegam quinta. A gente tem até quinta pra ganhar." Não é pergunta.'][q], q === 2 ? 'n' : 'lume');
  await say('[Uma cidade não se defende com um baú só. Por grande que ele seja. — Mas você não é um baú só. Você é o que tem dentro.]', 'sis');
  await say('[Cada um que já lutou do seu lado comanda uma FRENTE. A LEGIÃO. — ' + nmAmp8() + ' na Casa. O Duda na Forja. O Caio na Escola de Lança. O Beto no Correio das Conchas' + (F.caixa45 ? '. E ' + nmCaixa8() + ', que está escondida no coreto desde que ouviu a palavra "guerra"' : '') + '.]', 'sis');
  await say('[Na luta do cerco, cada general vira uma TROPA: de rodada em rodada, uma delas age sozinha. Quanto mais generais, mais ajuda.]', 'sis');
  F.c8m4 = 1; F.leg8 = {}; salvar3(); await fadeOut(14);
}
async function general8(k) {
  const F = G.flags; G.humano3 = fase3() !== 'noite' && fase3() !== 'madrugada';
  if (k === 'amp') {
    cena3(t => bgCasaBau6(t), so7([atorEu(96, 188), atorLume3(66, 188), atAmp8(160, 184)].concat(F.urna4 === 'guardada' ? [atUrnaL4(200, 188)] : []))); await fadeIn(12);
    await say('* Na Casa do Baú, ' + nmAmp8() + ' já sabe. Ela sempre sabe. A mesa está coberta de mapas da Capital, com grãos de areia marcando cada portão.', 'n');
    await say('Majestade. Eu tomei a liberdade de fazer uma escala. — Quem cava a vala trabalha nas horas compridas. Quem vigia, nas curtas. Ninguém trabalha mais de oito. Nem em guerra. Principalmente em guerra.', 'amp');
    await say('E na luta? — Eu sou um relógio, Majestade. Na luta eu atraso o relógio DELES. Um segundo em cada passo. Parece pouco. Em mil passos, é uma tarde inteira.', 'amp');
    if (F.urna4 === 'guardada') { await say('* ' + (F.urnaNome4 || 'A Urna') + ', no canto, levanta a cabeça de cinza.', 'n'); await say('Eu fico perto da muralha. — Quem cair, eu acendo. Eu sei fazer isso. É a única coisa que eu sempre soube.', 'urnaL'); }
    await say('[' + nmAmp8().toUpperCase() + ' na Legião: na luta, ATRASA o relógio deles (todo inimigo fica LENTO).' + (F.urna4 === 'guardada' ? ' E ' + (F.urnaNome4 || 'a Urna') + ' QUEIMA a frente deles.' : '') + ']', 'sis');
  }
  if (k === 'duda') {
    cena3(t => bgForja6(t), so7([atorEu(96, 188), atorLume3(66, 188), atDuda4(160, 190)])); await fadeIn(12);
    await say('* A Forja do Reino está vermelha de noite e de dia. O Duda não dorme há dois dias. Ninguém consegue tirar o martelo da mão dele.', 'n');
    await say('Muralha de campo. A mesma de Fundo-de-Forja: pedra, ferro e teimosia. Eu ergo onde precisar, em uma hora. — O problema é que eu só tenho pedra pra UM lugar.', 'duda');
    const q = await choose('* Onde vão as muralhas do Duda?', ['As pontes do rio (por onde os refugiados fogem)', 'O portão oeste (por onde a Maré chega)'], 'me', 0);
    F.muralha8 = q === 0 ? 'pontes' : 'portao'; aplicaPol4(q === 0 ? { fama: 2 } : { ord: 2 });
    await say(q === 0 ? 'Gente primeiro. — Eu sabia que ia dizer isso. Já mandei carregar a pedra pras pontes.' : 'Ninguém entra. — Feio, prático e anão. Gostei.', 'duda');
    await say('E outra coisa. — Quando acabar, eu quero ser chamado pra fazer as alianças. As de casamento. Eu já tenho o ouro. Não pergunta de onde.', 'duda');
    await say('[O DUDA na Legião: na luta, ergue MURALHA DE CAMPO (os dois da frente ganham VELA).]', 'sis');
  }
  if (k === 'caio') {
    cena3(t => bgVale3(t, 'tarde'), so7([atorEu(96, 188), atorLume3(66, 188), atCaio4(150, 188), atRita8(190, 184)])); await fadeIn(12);
    await say('* Na Escola de Lança, a Rita põe padeiro, cocheiro e menino de recado em fileira. O Caio anda na frente deles mostrando como segura a lança. Está segurando errado.', 'n');
    await say('Mão de cima mais pra trás, Caio. — Você segura lança igual segura cachorro-quente.', 'rita');
    await say('Eu seguro tudo igual cachorro-quente. Por isso eu nunca deixo cair nada.', 'caio');
    await say('* O Caio sobe no muro da Escola, põe as duas mãos na boca e UIVA. Longe, muito longe, ao norte, a Alcateia responde. Um uivo atrás do outro, chegando.', 'n');
    await say('Eles vêm. O Kaarvo deve uma ao baú, e lobo paga dívida. — E se eu morrer, eu quero que tu leia meu nome no casamento. Na hora do brinde. Bem alto.', 'caio');
    await say('* A Rita se aproxima enquanto o Caio grita com os lobos. Fala baixo, só para você.', 'n');
    await say('Eu vou estar do seu lado esquerdo. Na muralha, na praça, onde for. — Sempre estive. Não é nada. É só onde eu fico.', 'rita');
    await say('[O CAIO na Legião: na luta, solta a ALCATEIA (dois inimigos levam mordida).]', 'sis');
  }
  if (k === 'beto') {
    cena3(t => bgVale3(t, 'manha'), so7([atorEu(96, 188), atorLume3(66, 188)])); await fadeIn(12);
    await say('* No Correio das Conchas, a funcionária te entrega uma concha grande, ainda molhada. "Chegou agora. Com urgência. Pelo rio." Você encosta no ouvido.', 'n');
    await say('...Oi. — Aqui é o Beto. Do mar. — Eu sei que tu sabe. É que eu nunca falei numa concha antes.', 'beto');
    if (F.piratas4 === 'marinha') await say('A Capitã Marola tá subindo o rio com a frota inteira. Ela disse, abre aspas: "Diz pro rei-baú que eu nunca perdi uma batalha de rio, porque eu nunca lutei uma. Vai ser a primeira." Fecha aspas.', 'beto');
    else await say('Os pescadores de Salgema tão subindo o rio comigo. E a Irmã Celeste mandou o mar junto. Não o mar inteiro. Um pedaço. O pedaço que canta.', 'beto');
    await say('E eu vou cantar. Alto. — Tu me ensinou que eu posso cantar alto.', 'beto');
    await say('[O BETO na Legião: na luta, ' + (F.piratas4 === 'marinha' ? 'a FROTA da Marola atira (canhão em todo inimigo).' : 'canta a MÚSICA DO MAR (o grupo cura).') + ']', 'sis');
  }
  if (k === 'caixa') {
    cena3(t => bgFogueira6(t, 'tarde'), so7([atorEu(96, 188), atorLume3(66, 188), atCaixa8(170, 186)])); await fadeIn(12);
    await say('* Debaixo do coreto, entre as bandeirinhas que caíram, ' + nmCaixa8() + ' está encolhida, abraçando os joelhos de porcelana.', 'n');
    await say('Eu não sei brigar de guerra. — Eu sei brigar de criança. De puxar cabelo. De esconder sapato. Guerra não tem sapato pra esconder.', 'caixa45');
    const q = await choose('* Ela espera. Ela sempre espera um trato.', ['"Você canta no casamento."', '"Você não precisa brigar. Só cantar."', '"Eu te pego no colo depois. Só um pouco."'], 'me', 0);
    await say(['...NO CASAMENTO? Na frente de todo mundo? Com vestido? — Eu canto. Eu canto a guerra inteira se for preciso. E depois eu canto no casamento. Prometido é prometido.', 'Só cantar? — Eu sei só cantar. Eu sou ótima em só cantar. Eu canto por cima do muro, e eles bocejam, e caem de sono de cara no chão. Bem feito.', '...Só um pouco? — Tá. Tá bom. Mas eu escolho a hora. E a hora é logo depois da guerra.'][q], 'caixa45');
    F.caixaTrato8 = q;
    await say('[' + nmCaixa8().toUpperCase() + ' na Legião: na luta, canta a CANTIGA DE NINAR por cima da muralha (um inimigo comum pode dormir).]', 'sis');
  }
  leg8()[k] = 1; sfx('item');
  const falta = GENERAIS8().filter(q => !leg8()[q]).length;
  if (!falta) {
    await say('[A Legião está completa. — Agora precisamos saber como ELES lutam. Os batedores da Maré já estão nos Campos de Fora, as fazendas a oeste do muro. O portão oeste.]', 'sis');
    F.c8m4 = 2; aplicaPol4({ ord: 2, pil: 2 });
  } else await say('[Falta' + (falta > 1 ? 'm ' + falta : ' 1') + ' na Legião.]', 'sis');
  salvar3(); await fadeOut(12);
}
async function horizonte8() {
  G.humano3 = fase3() !== 'noite' && fase3() !== 'madrugada';
  cena3(t => bgCerco8(t, 'longe'), so7([atorEu(96, 188), atorLume3(66, 188)])); await fadeIn(12);
  await say('* Do outro lado da Ponte Velha, a estrada de Auren está branca de ponta a ponta. Não é neve. São lanternas, uma atrás da outra, até onde o olho vai.', 'n');
  await say('Elas não balançam. — Quem carrega lanterna andando, a lanterna balança. Essas não balançam.', 'lume');
  await say('[Daqui até a Capital, um dia e meio no passo deles. — Eles param à noite? Eles não param à noite. Eles não param.]', 'sis');
  await fadeOut(10);
}
async function estandarte8() {
  const F = G.flags; G.humano3 = fase3() !== 'noite' && fase3() !== 'madrugada';
  cena3(t => bgCerco8(t, 'longe'), so7([atorEu(96, 190), atorLume3(66, 190), atRafa6(36, 190), { x: 196, y: 188, img: t => estandarteArt8(Math.floor(t / 34)) }])); await fadeIn(14);
  await say('* No meio da Ponte Velha, sozinho, um soldado enorme segura uma bandeira branca. Lisa. Sem brasão, sem cor, sem nada. É isso que dá medo: uma bandeira que não diz de quem é.', 'n');
  await say('[O PORTA-ESTANDARTE. Um sargento da guarda de Auren, pelas dragonas. Parado há semanas. — Enquanto essa bandeira estiver em pé na ponte, os batedores sabem por onde voltar.]', 'sis');
  await say('Eu conheço essa cara. — Sargento Teodoro. Ele me multou uma vez em Auren porque a minha capa estava "suja demais pra rua principal".', 'rafa');
  await say('[Faz ele CANSAR. Com 40% da vida ele afrouxa a mão. — Aí você sopra.]', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['estandarteP8', 'soldadoP8', 'arqueiroP8'], seed: 8810, bioma: 'estrada', ally4: ['rafa'], obrigatoria: true, tensao: 30, hora: 600, rende: { estandarteP8: 0.4 }, bgPerda: t => bgCerco8(t, 'longe') });
  cena3(t => bgCerco8(t, 'longe'), so7([atorEu(96, 190), atorLume3(66, 190), atRafa6(36, 190), atHum5('guarda', 190, 190)])); await fadeIn(12);
  await say('* A bandeira cai no parapeito. Você sopra. O sargento respira fundo, com o barulho de quem sai da água, e cai sentado na ponte.', 'n');
  await say('...Majestade. — Eu sei quem o senhor é. Eu ouvia tudo. Lá dentro a gente ouve tudo. Só não consegue mexer nem um dedo.', 'n');
  await say('O arqueiro de capa escura. Ele anda na frente de todos. Toda noite ele para na beira da estrada e fala sozinho. A gente ouve.', 'n');
  await say('Ele pediu para a gente, se algum de nós acordasse, dar um recado. — "Leva a Lume pra longe na sexta."', 'n');
  await say('* O vento, que não soprava na ponte, sopra. Uma vez.', 'n');
  await say('...O Nando sabe que é sexta. — Claro que sabe. Ele é o padrinho. Ele organizou a lista de convidados.', 'lume');
  await say('[O Nando está avisando. — Ou está pedindo para alguém fazer ele parar. As duas coisas ao mesmo tempo, igual no Portão de Auren.]', 'sis');
  F.c8m4 = 3; F.estandarte8 = true; aplicaPol4({ fama: 2 }); salvar3(); await fadeOut(14);
  await cartao3(['Quarta-feira, de noite.', 'Em cima do muro da Capital.'], { n: 140 });
}
async function vespera8() {
  const F = G.flags; G.humano3 = false;
  cena3(t => bgMuro8(t, 'noite'), so7([atorEu(110, 188), atorLume3(80, 186)])); await fadeIn(16);
  await say('* De noite, em cima do muro oeste. Do outro lado dos Campos de Fora, a linha de lanternas brancas virou um rio de luz. Mais perto que ontem. Bem mais.', 'n');
  await say('Eu provei o vestido hoje. — A Alfaiataria Agulha Torta. A dona chorou quando eu vesti. Ela disse que era emoção. Eu acho que eu pisei no pé dela.', 'lume');
  await say('Como ele é?', 'me');
  await say('Segredo. — É azul. — Droga. Era segredo.', 'lume');
  await say('* Ela encosta a testa em você, do jeito que só ela faz. As chamas do cabelo dela, que ficaram brancas no Portão de Auren, voltaram a ser laranja. Quase.', 'n');
  await say('O Nando mandou recado pra me levar pra longe. — Ele acha que me salva assim. Igual ele achou que salvava todo mundo fazendo o trato.', 'lume');
  await say('Eu não vou pra longe. Eu vou ficar do seu lado. Amanhã, sexta, depois. Não é pedido. É aviso.', 'lume');
  await fadeOut(10);
  cena3(t => bgMuro8(t, 'noite'), so7([atorEu(110, 188), atRita8(150, 184)])); await fadeIn(10);
  await say('* Mais tarde, a Lume desce para dormir. A Rita sobe o muro, de lança nas costas. Senta longe. Depois chega mais perto. Não muito.', 'n');
  await say('Toma. — A fita da minha primeira lança. Vermelha. Era da minha mãe. Pra dar sorte. — Só sorte. Não é mais nada.', 'rita');
  await say('* Ela amarra a fita em você sem esperar resposta e já está descendo a escada quando fala de novo, sem virar.', 'n');
  await say('Amanhã é o portão ou a ponte. Você tem que escolher onde você fica. — Eu fico do seu lado esquerdo. Já falei.', 'rita');
  const r = await escolhaD20('* Onde o baú fica quando a Maré chegar.', [
    { curto: 'O portão oeste', txt: '"Eu seguro o portão. Quem passar pelo portão, passa por mim." (O Caio e o Duda lutam do seu lado. A ordem sobe: o rei na frente da tropa.)' },
    { curto: 'As pontes do rio', txt: '"Eu fico nas pontes, onde estão os que fogem." (O Beto e o Rafa lutam do seu lado. A fama sobe: o rei com o povo.)' }], 'n');
  F.front8 = r.i === 0 ? 'portao' : 'ponte'; aplicaPol4(r.i === 0 ? { ord: 3 } : { fama: 3 });
  await say(r.i === 0 ? '[O PORTÃO. — O Caio já está afiando os dentes. Literalmente.]' : '[AS PONTES. — O Beto subiu o rio cantando. O Rafa já está dobrando gente de uma margem pra outra.]', 'sis');
  await say('[O resto da Legião fica em volta, como tropa. Amanhã, quando a Maré chegar, vá ao PORTÃO OESTE.]', 'sis');
  F.c8m4 = 4; salvar3(); await fadeOut(20);
  await cartao3(['Quinta-feira.', 'O dia em que a Maré chegou.'], { n: 160 });
  irPara4('capital', 4, 27);
}
const aliados8 = () => (G.flags.front8 === 'ponte' ? ['beto', 'rafa'] : ['caio', 'duda']);
async function cerco8() {
  const F = G.flags, al = aliados8(); G.humano3 = false;
  cena3(t => bgCerco8(t, 'alvorada'), so7([atorEu(110, 190), atorLume3(80, 190), atRita8(52, 186)].concat(al.includes('caio') ? [atCaio4(150, 190), atDuda4(176, 192)] : [atBeto4(150, 190), atRafa6(176, 190)]))); await fadeIn(16);
  await say('* Quinta-feira, de manhã. A Maré Branca chega aos Campos de Fora sem barulho nenhum. Milhares de pessoas andando no trigo e o trigo nem balança.', 'n');
  await say('* Em cima do muro, a Legião: ' + tropas8().map(k => TROPA8[k].nm()).join(', ') + '. Atrás deles, a Capital inteira de janela fechada.', 'n');
  await say('[Eles são Prendidos. Quem cai no golpe, não respira mais NUNCA. Quem chega a 20% da vida, você SOPRA (no menu da vez) e ele acorda. — Eu sei que é pedir muito numa guerra. Eu peço assim mesmo.]', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['soldadoP8', 'soldadoP8', 'lanceiroP8', 'arqueiroP8'], seed: 8820, bioma: 'estrada', legiao8: true, ally4: al.slice(), obrigatoria: true, tensao: 30, hora: 420, bgPerda: t => bgCerco8(t, 'alvorada') });
  cena3(t => bgCerco8(t, 'dia'), so7([atorEu(110, 190), atorLume3(80, 190)])); await fadeIn(10);
  await say('* A primeira fileira cai, ou acorda, ou recua. A segunda já está no lugar dela. Não tem grito, não tem tambor. Tem passo.', 'n');
  if (F.front8 === 'ponte') await say('* Nas pontes do rio, a fila de gente fugindo dos Campos de Fora não para. ' + (F.muralha8 === 'pontes' ? 'As muralhas do Duda seguram as cabeceiras.' : 'Sem as muralhas do Duda, a cabeceira norte quase cede.') + ' E por trás da fila, a Maré.', 'n');
  else await say('* No portão oeste, a Maré encosta no muro como água em pedra. ' + (F.muralha8 === 'portao' ? 'As muralhas do Duda aguentam.' : 'O portão range, sem as muralhas do Duda.') + ' Os lanceiros vêm em bloco.', 'n');
  await fadeOut(10);
  await lutaVila3({ inimigos: F.front8 === 'ponte' ? ['lanceiroP8', 'arqueiroP8', 'arqueiroP8', 'soldadoP8'] : ['lanceiroP8', 'lanceiroP8', 'soldadoP8', 'arqueiroP8'], seed: 8821, bioma: 'estrada', legiao8: true, ally4: al.slice(), obrigatoria: true, tensao: 40, hora: 600, bgPerda: t => bgCerco8(t, 'dia') });
  // o Arauto, na praça
  cena3(t => bgFogueira6(t, 'tarde'), so7([atorEu(96, 190), atorLume3(66, 190), atCaio4(36, 190), atNandoX5(200, 190)])); await fadeIn(14);
  await say('* De tarde, alguém abre um caminho pela Maré como quem abre uma cortina. Passa pelo muro onde ele é mais baixo. Atravessa a cidade vazia. E para na praça do coreto, debaixo das bandeirinhas do casamento.', 'n');
  await say('Eu pedi pra levarem ela pra longe. — Eu PEDI.', 'arauto');
  await say('E eu não fui. — Oi, Nando. Você está atrasado pra prova do terno.', 'lume');
  await say('* O Arauto olha as bandeirinhas em volta. Ele conhece a cor de cada uma. Ele escolheu.', 'n');
  await say('Ele me prometeu que vocês voltam. Todos. Que a mãe dele tira o prato da mesa e põe de novo. — ' + (F.resp6 === 'mae' ? 'Você mesmo disse. Se pudesse, você voltava pela sua mãe.' : F.resp6 === 'nao' ? 'Você disse que não voltaria. Eu não acreditei. Eu ainda não acredito.' : 'Você disse que não sabia se voltaria. "Não sei" é quase sim.'), 'arauto');
  await say('[Ele está do outro lado da praça, de arco na mão, e o arco treme. — Cansa ele. Até ele baixar. Igual em Auren. E dessa vez, não deixa ele ir embora.]', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['arautoC8', 'arqueiroP8', 'lanceiroP8', 'soldadoP8'], seed: 8830, bioma: 'estrada', legiao8: true, ally4: al.slice(), obrigatoria: true, tensao: 50, hora: 900, rende: { arautoC8: 0.5 }, bgPerda: t => bgFogueira6(t, 'tarde') });
  cena3(t => bgFogueira6(t, 'tarde'), so7([atorEu(96, 190), atorLume3(66, 190), atCaio4(36, 190), atNandoX5(180, 190)])); await fadeIn(12);
  await say('* O Arauto cai sobre um joelho, embaixo do coreto. Ele larga o arco. Dessa vez não pega de volta.', 'n');
  await say('Eu errei de propósito. — A tarde inteira. Eu treinei um ano pra não errar, e eu passei a tarde errando de propósito. — Eu não quero que ele ganhe. Eu só queria voltar pra casa.', 'arauto');
  await say('Casa é onde a gente tá, Nando. Tu que me ensinou isso, na quinta série. Eu chorei porque mudei de rua.', 'caio');
  await say('* O Nando ri. Um riso curto, molhado, de gente. E então ele para de rir. Para de tudo. Ele olha para cima, para o céu, como quem ouve o próprio nome.', 'n');
  // a Calmaria desce
  sfx('crit'); shake(10);
  cena3(t => bgCerco8(t, 'calma'), so7([atorEu(110, 190), atorLume3(80, 190), atCaio4(50, 190), atNandoX5(180, 190), atErmo6(214, 186)])); await fadeIn(6);
  await say('* E o mundo para.', 'n');
  await say('* Não é um silêncio. É a falta do barulho que existe embaixo de todo silêncio: o ar entrando nas pessoas. A Capital inteira para de respirar no mesmo segundo. As bandeirinhas, no meio do balanço. A Lume, no meio de uma palavra. O Caio, de mão estendida para o Nando.', 'n');
  await say('* Só você se mexe. Você não respira. Você nunca respirou.', 'n');
  await say('Obrigado por me trazer até aqui, Arauto. — Uma cidade inteira presa num lugar só. É mais fácil de levar.', 'ermo6');
  await say('* Ermo, de branco sem dobra, está de pé no coreto. Ele não chegou. Ele simplesmente está. As palavras dele aparecem escritas no ar, e o ar não balança.', 'n');
  await say('Ninguém morre comigo, baú. Eu só seguro. — E você é o recipiente. Eu li as linhas arrancadas antes do Tinteiro nascer. "Uma boca que não engole." Você vai guardar tudo isso para mim.', 'ermo6');
  await say('[...Eu ainda estou aqui. Eu não respiro também. — Eu sou âmbar. Âmbar não respira. Âmbar GUARDA.]', 'sis');
  await say('[Ouve as linhas. As duas, inteiras. "Só uma boca que não engole guarda o último fôlego SEM O PRENDER." — Ele quer que você prenda. A profecia diz que você GUARDA.]', 'sis');
  await say('[Guardar é diferente de prender. Você guardou a Ampulheta, o Sino, a Caixa. Eles saem quando querem. — Guarda o fôlego deles. Dentro de você. Onde ele não alcança. E devolve depois.]', 'sis');
  const q = await choose('* A Capital inteira parada em volta de você. A Lume no meio de uma palavra.', ['Abrir.', 'Abrir. Inteiro.'], 'me', 0);
  F.abre8 = q;
  await say('* Você abre. Mais do que nunca abriu. Mais do que a tampa abre, mais do que o fundo vai. E o ar da Capital, que Ermo segurava, ENTRA. Não como comida. Como gente entrando em casa na chuva.', 'n');
  await say('* O fôlego de cada um. Do padeiro. Da Dona Fia. Do gato Pipoca. Do Caio, quente, com cheiro de bala de menta. Da Lume, que é fogo e tem gosto de fim de tarde. Tudo dentro de você. Guardado. Nada preso.', 'n');
  await say('[O fundo... está ACORDANDO. O Vão que você tem dentro. Ele estava esperando você aprender a diferença.]', 'sis');
  await fadeOut(10);
  const forma = await vaoDesperto4();
  // a Mão Branca: o duelo na Calmaria
  cena3(t => bgCerco8(t, 'calma'), so7([atorEu(96, 190), { x: 190, y: 188, img: t => maoArt8(Math.floor(t / 30)) }])); await fadeIn(10);
  await say('Interessante. — Um recipiente que se recusa a ser recipiente. — Eu não vou lutar com você. Eu nunca luto. Eu mando a mão.', 'ermo6');
  await say('* Ermo abre a mão. E a mão desce do coreto, grande, branca, lisa, com dedos demais, e vem andando na praça parada.', 'n');
  await say('[A MÃO BRANCA. — Só você se mexe aqui. Ninguém vai ajudar. — Eu vou. Eu sou âmbar. Eu falo de dentro.]', 'sis');
  await fadeOut(10);
  const b = (G.grupo3 || []).find(m => m.id === 'bau');
  await lutaVila3({ inimigos: ['maoErmo8'], seed: 8840, bioma: 'estrada', party: b ? [b] : undefined, calmaria4: true, obrigatoria: true, tensao: 40, hora: 960, bgPerda: t => bgCerco8(t, 'calma') });
  // devolver
  cena3(t => bgFogueira6(t, 'tarde'), so7([atorEu(110, 190), atorLume3(80, 190), atCaio4(50, 190), atNandoX5(180, 190)])); await fadeIn(16);
  await say('* A Mão Branca se desfaz como cal molhada. Lá no coreto, Ermo olha para a própria mão vazia, devagar, como quem não conhece aquela mão.', 'n');
  await say('Guardou. Não prendeu. — Eu não li isso direito. Vou ler de novo. Com calma. — Eu tenho calma.', 'ermo6');
  await say('* E ele vai embora sem ir: num instante está lá, no outro não está mais. E a Maré, lá fora, fica sem ninguém segurando.', 'n');
  await say('* Você abre de novo. E devolve. O fôlego sai de você como sai de uma chaleira: quente, inteiro, cada um voltando para o dono certo. A Capital inteira respira de uma vez. Uma cidade tossindo junto.', 'n');
  await say('* E lá fora, nos Campos de Fora, a Maré Branca também tosse. Milhares de pessoas acordando no trigo, com lanternas brancas na mão, sem saber como chegaram ali.', 'n');
  await say('...pa — palavra. Eu tava no meio de uma palavra. — Por que você tá desse jeito? — Que roupa é essa? — VOCÊ TÁ LINDO.', 'lume');
  await say('* O Nando está sentado no chão da praça, respirando. Só respirando. O Caio está sentado do lado dele, de braço passado no ombro dele, sem falar nada.', 'n');
  await say('Eu... ainda sou padrinho? — Eu ainda sei a lista de convidados de cor.', 'nando');
  await say('Tu é padrinho, palhaço. E amanhã tu vai de terno.', 'caio');
  await say('[Ele não está livre. Ermo ainda tem a ponta da linha. Eu sinto. — Mas ele está aqui, respirando com a gente. Hoje é o bastante.]', 'sis');
  F.c8m4 = 5; F.cerco8 = true; F.nandoVolta8 = true; aplicaPol4({ fama: 5, pil: 4, ord: 2 }); salvar3(); await fadeOut(20);
  await cartao3(['Sexta-feira.'], { n: 120 });
  irPara4('capital', 35, 26);
}
async function casamento8() {
  const F = G.flags, nf = FF4[formaFinal4()] || null; G.humano3 = true;
  const conv = () => [atorLume3(130, 190), atRita8(40, 186), atCaio4(160, 192), atDuda4(182, 194), atBeto4(204, 192), atNando5(226, 192)];
  cena3(t => bgCasamento8(t, 'tarde'), so7([atorEu(96, 190), atOta40(113, 168)].concat(conv()))); await fadeIn(20);
  await say('* A praça do coreto. As bandeirinhas que o Nando escolheu, todas de volta no lugar. Os moradores da Rua do 31 trouxeram cadeira de casa. Os refugiados de Auren trouxeram flor do campo. Os lavradores dos Campos de Fora trouxeram pão.', 'n');
  await say('* O Otávio vai celebrar, de chapéu novo. Ele ensaiou a semana inteira e ainda assim esquece a primeira frase.', 'n');
  await say('Queridos... queridos todos. — Respirando. — Estamos aqui reunidos, respirando, o que já é muita coisa nesta semana.', 'otavio');
  await say('* A Lume entra pelo corredor de cadeiras. O vestido é azul, como ela contou sem querer. As chamas do cabelo dela estão presas com uma fita dourada e não se comportam.', 'n');
  await say('* No seu lado esquerdo, como sempre, a Rita. Na mão dela, a lança. Ela jura que é por tradição.', 'n');
  if (F.caixa45) await say('* E então ' + nmCaixa8() + ' sobe no coreto, de vestido de festa, e canta. Ela prometeu. Prometido é prometido. A praça inteira fica quieta de um jeito bom.', 'n');
  await say('* O Duda entrega as alianças. São de ouro de forja, um pouco tortas, e brilham mais do que deviam. "Não pergunta de onde veio o ouro."', 'n');
  await say('Os votos. — O noivo primeiro, que é o que tem mais coisa pra dizer. E o que vai demorar mais. Por favor, não demore muito: o sol vai se pôr.', 'otavio');
  const v = await choose('* A Lume na sua frente. A Capital inteira em volta, respirando.', ['"Eu morri uma vez. Valeu a pena só pra chegar aqui."', '"Eu prometo guardar. Nunca prender."', '"Eu não sei fazer voto. Eu sei te esperar em toda porta. Eu faço isso."'], 'me', 1);
  F.voto8 = v;
  await say(['* A praça inteira prende o fôlego. Por um bom motivo, dessa vez. O Caio chora alto. Ele nega até hoje.', '* A Lume ri e chora ao mesmo tempo. Ela sabe o que quer dizer. Ela estava parada no meio de uma palavra quando você aprendeu.', '* A Lume segura a sua mão com as duas dela, com força. "Isso é voto, seu bobo. É o melhor voto."'][v], 'n');
  await say('Eu prometo esquentar. — Quando o mundo inteiro parar, eu vou ser o fogo que não para. E eu prometo brigar com você toda semana, porque eu gosto.', 'lume');
  // o pôr do sol: a forma de verdade
  sfx('rune'); G.humano3 = false;
  cena3(t => { bgCasamento8(t, 'noite'); luz3(W / 2 - 24, 150, 90, nf ? nf.cor : '#ffd890', 0.25); }, so7([atorEu(96, 190), atOta40(113, 168)].concat(conv()))); await fadeIn(8);
  await say('* E o sol se põe. No meio do sim. Você vira o que você é de noite, na frente de todo mundo: ' + (nf ? 'o ' + nf.nm : 'o baú') + ', inteiro, com o Vão acordado dentro.', 'n');
  await say('* Ninguém se assusta. Os moradores da Rua do 31 aplaudem. Uma criança de Auren aponta e diz "olha, o rei virou casa". A mãe manda ela ficar quieta. Ela não fica.', 'n');
  await say('Sim pros dois. — Eu já tinha dito. Eu digo de novo. SIM PROS DOIS.', 'lume');
  await say('...Então, pelos poderes que me foram dados por ninguém, porque ninguém sabe quem casa rei com moça de fogo... — Pode beijar a noiva. Do jeito que der.', 'otavio');
  await say('* Dá. Dá de um jeito só de vocês dois. A praça inteira grita. Uma lanterna de pedra-luz estoura de tanta alegria. Ninguém se importa.', 'n');
  await say('[Eu registrei. Eu registrei tudo. A hora, o vento, a cor do vestido, quem chorou primeiro. — Foi o Caio. — E eu. Eu chorei também. Âmbar chora para dentro.]', 'sis');
  await fadeOut(14);
  cena3(t => bgCasamento8(t, 'noite'), so7([atorEu(110, 190), atNando5(160, 192), atCaio4(196, 192)])); await fadeIn(12);
  await say('* Mais tarde, quando a festa está barulhenta, o Nando se aproxima, de terno emprestado e arco nenhum.', 'n');
  await say('Eu tenho uma coisa pra te contar. Depois. Não hoje. — Ermo não vai embora. Ele foi buscar o que falta. O céu.', 'nando');
  await say('A Gaiola. — Os ventos. Lá no pico do Norte, onde o Caio sentiu o cheiro. Ele vai fechar o céu.', 'nando');
  await say('* E então ele faz uma coisa que não fazia desde a quinta série: puxa você pra dançar. Mal. O Caio entra no meio. Pior ainda.', 'n');
  F.c8m4 = 6; F.casados8 = true; aplicaPol4({ fama: 4, pil: 2 }); salvar3(); await fadeOut(30);
  V.scene = 'card3'; await cartao3(['Fim do Capítulo 8', '', 'Próximo:', 'O Céu Fechado'], { n: 220 });
  irPara4('capital', 35, 26); G.humano3 = true;
}

// ---------- a forma humana ganha traços da forma escolhida ----------
// Pedido do usuário (T1): "a forma humana final tem traços da evolução com que o jogador termina". Depois do Vão Desperto,
// o baú de gente ganha um detalhe da forma: BASTIÃO (uma faixa de pedra azulada no cabelo e um contorno frio), ÂMBAR (uma
// mecha cor de âmbar e uma fita vermelha), NINHO (um ramo de folha e uma florzinha no cabelo).
const TRACO8 = new WeakMap();
function traco8(c) {
  const k = formaFinal4(); if (!c || !k) return c; let M = TRACO8.get(c); if (M && M[k]) return M[k]; if (!M) { M = {}; TRACO8.set(c, M); }
  const w = c.width, h = c.height, r = mk(w, h), x = r.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0);
  let d; try { d = x.getImageData(0, 0, w, h); } catch (e) { return M[k] = c; }
  let top = -1; for (let y = 0; y < h && top < 0; y++) for (let i = 0; i < w; i++) if (d.data[(y * w + i) * 4 + 3] > 40) { top = y; break; }
  if (top < 0) return M[k] = c;
  const faixa = Math.max(3, Math.round(h * 0.16)); let sx = 0, n = 0, x0 = w, x1 = 0;
  for (let y = top; y < Math.min(h, top + faixa); y++) for (let i = 0; i < w; i++) if (d.data[(y * w + i) * 4 + 3] > 40) { sx += i; n++; x0 = Math.min(x0, i); x1 = Math.max(x1, i); }
  const cx = Math.round(sx / Math.max(1, n)), s = Math.max(2, Math.round(h / 40));
  if (k === 'ambar') {   // a mecha: os pixels mais escuros do alto do cabelo, do lado esquerdo, viram âmbar
    for (let y = top; y < Math.min(h, top + faixa); y++) for (let i = x0; i <= Math.min(x1, cx); i++) { const p = (y * w + i) * 4; if (d.data[p + 3] > 40 && (d.data[p] + d.data[p + 1] + d.data[p + 2]) < 330) { const l = (d.data[p] + d.data[p + 1] + d.data[p + 2]) / 3; d.data[p] = Math.min(255, 150 + l); d.data[p + 1] = Math.min(255, 80 + l * 0.7); d.data[p + 2] = 20 + l * 0.2; } }
    x.putImageData(d, 0, 0); x.fillStyle = '#c8282a'; x.fillRect(x1 - s, top + Math.round(faixa * 0.6), 2 * s, 2 * s); x.fillRect(x1 + s, top + Math.round(faixa * 0.6) + s, s, 3 * s); x.fillStyle = '#ff5a4a'; x.fillRect(x1 - s, top + Math.round(faixa * 0.6), s, s);
  } else if (k === 'bastiao') {
    x.fillStyle = '#5a6272'; x.fillRect(x0 + s, top + Math.round(faixa * 0.45), Math.max(2, x1 - x0 - 2 * s), s + 1); x.fillStyle = '#8ab4e8'; x.fillRect(cx - s, top + Math.round(faixa * 0.45), 2 * s, s);
    x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(138,180,232,0.12)'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over';
  } else if (k === 'ninho') {
    const fx = Math.round((cx + x1) / 2), fy = Math.max(0, top - s); x.fillStyle = '#4a8a2a'; x.fillRect(fx - 2 * s, fy + s, 3 * s, s); x.fillRect(fx - 3 * s, fy, s, s); x.fillStyle = '#6aa83a'; x.fillRect(fx - 2 * s, fy, s, s);
    x.fillStyle = '#f0c8e0'; x.fillRect(fx + s, fy, 2 * s, 2 * s); x.fillStyle = '#fff0a0'; x.fillRect(fx + s, fy, s, s);
  }
  r._esq = c._esq; return M[k] = r;
}
{ const _sh8 = sprHumano3; sprHumano3 = function () { const c = _sh8.apply(this, arguments); return formaFinal4() && G.humano3 ? traco8(c) : c; }; }
{ const _hu8 = humano3; humano3 = function () { const A = _hu8.apply(this, arguments); const k = formaFinal4(); if (!k || !A) return A; A._ff8 = A._ff8 || {}; if (!A._ff8[k]) A._ff8[k] = { body: A.body.map(traco8), port: A.port.map(traco8) }; return A._ff8[k]; }; }
