// ================= T4 · CAPÍTULO 4 — O MAR QUE PAROU DE CANTAR =================
// Roteiro (planejamento da T4 + bíblia): Salgema está SEM MARÉ: o SOPRO DO SAL está doente, e o mar é a pele dele. A Irmã
// Celeste (a Santa) não dorme há semanas. O BETO (tritão, sacerdote que "ouve o mar") passou um ano sozinho numa praia antes
// da Santa achá-lo, e foi de novo para lá ouvir o mar e não voltou. Ele reconhece o baú pelo desenho que fazia em todo
// caderno da escola (o BAÚ MORDEDOR, o herói que o André inventou para um trabalho da quinta série). PODER NOVO: a MARÉ DO
// BETO (pedras da maré: sobe/baixa a água em pontos marcados; MARE4). Nas GRUTAS DO SAL, o coração do Sopro tem um ARPÃO
// DE ÁGUA PARADA cravado; a SEREIA CALADA guarda o arpão (mini-chefe; rende). No RECIFE, os PIRATAS da Capitã Marola passam
// fome desde que o mar parou: PRENDER ou chamar para a MARINHA do reino (política; a marinha atira na batalha). Batalha de
// NAVIOS contra o OESTE PARADO (o convés ADERNA a cada 3 rodadas: quem não estiver colado num MASTRO escorrega e bate na
// amurada). No fim o Beto canta, o mar volta a cantar com ele, a Santa dorme. E na praia, ao pôr do sol, com o mar cantando
// de novo, o baú finalmente PEDE A LUME EM CASAMENTO (a Tampinha devolve o anel sozinha). Noivos (noivos4).
// Estado: G.flags.c4m4 = 0 o navio · 1 a Santa · 2 a praia (Beto) · 3 o coração do Sopro · 4 os piratas · 5 o Oeste · 6 fim.
// Tamanho: 4 mapas novos (porto de Salgema, Praia do Caderno, Grutas do Sal, Recife), 6 inimigos + mini-chefe + chefe, o
// Beto aliado, a maré, 4 baús, o farol do Mestre Bento (óleo de enguia), os 4 desenhos do Beto (técnica dupla O DESENHO),
// as salinas (recompensa), o Mercado do Sal, a escolha dos piratas, a batalha de navios e o pedido.
GRUPO12.salgema4 = ['salgemaP', 'praiaC', 'grutasS', 'recife'];
TEMA12.salgema.cor.p = '#f0ece4';
TEMA12.grutaSal = { base: 'B', cor: { B: '#4e5a62', r: '#262e34', '~': '#2a5a7a', s: '#c8c0a8', ',': '#8a9aa0', X: '#262e34', '.': '#6a5040', p: '#e8ecf0', W: '#4e5a62' } };
const ehSal4 = () => REINO4.grupo === 'salgema4';
const nomeBeto4 = () => 'Beto';
// ---------- a maré ----------
const MARE4 = { praiaC: { rects: [[2, 20, 50, 7]], seco: 's' }, grutasS: { rects: [[20, 17, 8, 6]], seco: 'B' } };
function estMare4(m) { const F = G.flags; F.mare4 = F.mare4 || {}; return F.mare4[m] || 'alta'; }
function aplicarMare4() {
  for (const [m, Z] of Object.entries(MARE4)) { const d = CIDADES12[m]; if (!d) continue; if (!d._rowsBaixa) d._rowsBaixa = d.rows.slice();
    const est = estMare4(m); if (d._mareAtual === est) continue; d._mareAtual = est;
    const rows = d._rowsBaixa.map(r => r.split(''));
    if (est === 'alta') for (const [x, y, w, h] of Z.rects) for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (rows[j] && rows[j][i] === Z.seco) rows[j][i] = '~';
    d.rows = rows.map(r => r.join('')); for (const k of Object.keys(A3)) if (k.startsWith('chao12' + d.nm) || k.startsWith('mm4' + m)) delete A3[k]; }
}
EVT4.push(async () => aplicarMare4());
async function pedraMare4() {
  const F = G.flags, m = CID12.ult[REINO4.grupo]; if (!MARE4[m]) return say('* Uma pedra lisa com uma onda gravada. Ela não responde a nada aqui.');
  if (!F.mareBeto4) return say('* Uma pedra lisa, gasta pelo mar, com uma onda gravada. Alguém de Salgema saberia o que fazer com ela. Você não.');
  const alta = estMare4(m) === 'alta'; const q = await choose('* A pedra da maré. A água agora está ' + (alta ? 'ALTA.' : 'BAIXA.'), [alta ? 'Baixar a maré' : 'Subir a maré', 'Deixar'], 'n', 1); if (q !== 0) return;
  cena3(t => bgPraia4(t, 'tarde'), so7([atorEu(110, 186), atBeto4(150, 188)])); await fadeIn(8);
  await say(alta ? 'Encosta a mão na pedra comigo. — Não empurra. Pede. O mar é educado, ele só não gosta de grito.' : 'Agora pede de volta. — Ele gosta de voltar. Todo mundo gosta de voltar.', 'beto');
  sfx('rune'); shake(4); F.mare4[m] = alta ? 'baixa' : 'alta'; aplicarMare4();
  await say(alta ? '* A água recua devagar, como lençol puxado. Aparecem pedras, poças, um caminho de areia molhada.' : '* A água volta, mansa, e cobre o caminho de novo.'); await fadeOut(8);
}
// ---------- arte ----------
function bgPraia4(t, hora) { ceu3(t, hora || 'tarde'); const sea = (G.flags.c4m4 || 0) >= 6 ? 1 : 0;
  bx.fillStyle = '#3a6a8a'; bx.fillRect(0, 120, W, 50); for (let i = 0; i < 14; i++) { bx.fillStyle = 'rgba(200,230,255,0.35)'; bx.fillRect((i * 47 + (sea ? t * 0.6 : 0)) % W, 126 + (i % 4) * 10, 18, 1); }
  bx.fillStyle = '#e0d4b0'; bx.fillRect(0, 170, W, H - 170); bx.fillStyle = '#c8bc98'; for (let i = 0; i < 30; i++) bx.fillRect((i * 31) % W, 176 + (i * 7) % 40, 3, 1);
  bx.fillStyle = '#5a4a3a'; bx.fillRect(30, 140, 50, 34); bx.fillStyle = '#7a5a3a'; bx.beginPath(); bx.moveTo(24, 142); bx.lineTo(55, 122); bx.lineTo(86, 142); bx.fill(); vinheta3(0.3); }
function bgGruta4(t) { bx.fillStyle = '#1a2228'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { bx.fillStyle = '#262e34'; bx.beginPath(); bx.moveTo(i * W / 8 - 20, 0); bx.lineTo(i * W / 8 + 10, 70 + (i % 3) * 20); bx.lineTo(i * W / 8 + 30, 0); bx.fill(); }
  bx.fillStyle = '#2a5a7a'; bx.fillRect(0, 150, W, 26); for (let i = 0; i < 10; i++) { bx.fillStyle = 'rgba(160,220,255,0.3)'; bx.fillRect((i * 53) % W, 155 + (i % 3) * 6, 14, 1); }
  bx.fillStyle = '#4e5a62'; bx.fillRect(0, 176, W, H - 176); luz3(W / 2, 110, 120, '#8fd0e8', 0.18); vinheta3(0.55); }
function bgCoracaoSopro4(t) { bgGruta4(t); const cx = W / 2, cy = 96, s = 1 + Math.sin(t / 40) * 0.03, cura = (G.flags.c4m4 || 0) >= 4;
  bx.fillStyle = cura ? '#5a9ab8' : '#4a5a6a'; bx.beginPath(); bx.ellipse(cx, cy, 130 * s, 52 * s, 0, 0, 7); bx.fill(); bx.fillStyle = cura ? '#8ad0e8' : '#6a7a88'; bx.beginPath(); bx.ellipse(cx, cy - 6, 110 * s, 34 * s, 0, 0, 7); bx.fill();
  for (let i = 0; i < 7; i++) { bx.fillStyle = cura ? 'rgba(220,250,255,0.6)' : 'rgba(170,180,190,0.5)'; bx.fillRect(cx - 90 + i * 28, cy - 20 + (i % 2) * 8, 10, 3); }
  bx.fillStyle = '#e8f0f4'; bx.beginPath(); bx.arc(cx + 70, cy - 8, 6, 0, 7); bx.fill(); bx.fillStyle = '#1a2a3a'; bx.beginPath(); bx.arc(cx + 70, cy - 8, 3, 0, 7); bx.fill();
  if (!cura) { bx.strokeStyle = '#c8e8f8'; bx.lineWidth = 4; bx.beginPath(); bx.moveTo(cx - 20, cy - 70); bx.lineTo(cx - 5, cy + 10); bx.stroke(); bx.lineWidth = 1; for (let i = 0; i < 6; i++) { bx.fillStyle = '#e8f8ff'; bx.fillRect(cx - 18 + i * 2, cy - 66 + i * 12, 2, 2); } }
  luz3(cx, cy, 160, cura ? '#8ae0ff' : '#8a9aaa', 0.25); }
function bgConves4(t) { ceu3(t, 'tarde'); bx.fillStyle = '#2a5a7a'; bx.fillRect(0, 110, W, 60); bx.fillStyle = '#6a4a2a'; bx.fillRect(0, 160, W, H - 160); for (let i = 0; i < W; i += 22) { bx.fillStyle = '#5a3a1a'; bx.fillRect(i, 160, 1, H - 160); }
  bx.fillStyle = '#4a3020'; bx.fillRect(W * 0.6, 20, 6, 140); bx.fillStyle = '#e8e0d0'; bx.fillRect(W * 0.6 + 6, 30, 50, 60); bx.fillStyle = '#8a9aaa'; bx.beginPath(); bx.moveTo(W - 90, 150); bx.lineTo(W - 20, 150); bx.lineTo(W - 30, 170); bx.lineTo(W - 80, 170); bx.fill(); vinheta3(0.3); }
function sereiaArt4(f, s) { const k = 'sereia4' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(40, 58), b = f % 2, A = ramp('#7ab8c8'), C = ramp('#e8d8c8'), Hh = ramp('#3a6a7a');
  P.ball(20, 18, 7, 8, C); P.ball(20, 32, 8, 10, C, { amb: 0.4 }); P.ball(20, 46, 7, 8, A); P.rect(15, 50, 10, 4, A[1]); P.rect(10 + b, 53, 8, 4, A[2]); P.rect(22 - b, 53, 8, 4, A[2]);
  P.rect(12, 10, 16, 6, Hh[2]); P.rect(10, 14, 4, 22, Hh[1]); P.rect(26, 14, 4, 22, Hh[1]); P.rect(16, 18, 2, 1, '#e8f8ff'); P.rect(22, 18, 2, 1, '#e8f8ff'); P.rect(17, 22, 6, 1, '#8a9aaa');   // sem boca: uma linha
  for (let i = 0; i < 4; i++) P.p(8 + i * 8, 28 + (i % 2) * 6, '#c8f0ff'); return A3[k] = P.outline().canvas(); }
function oesteArt4(f, s) { const k = 'oeste4' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(62, 76), b = f % 2, A = ramp('#5a8aa8'), V = ramp('#2a3a4a'), C = ramp('#c8e0ec');
  P.ball(31, 48, 18, 24, V, { amb: 0.4 }); P.ball(31, 18, 10, 11, C); P.rect(16, 6, 30, 5, V[2]); P.rect(22, 1, 18, 6, V[1]); P.rect(14, 9, 34, 2, '#c8a040');   // o tricórnio
  P.rect(25, 17, 4, 2, '#e8f8ff'); P.rect(34, 17, 4, 2, '#e8f8ff'); P.rect(26, 24, 10, 1, '#4a5a6a');
  for (let i = 0; i < 10; i++) P.p((i * 11 + 3) % 60, 30 + (i * 7) % 40, '#bfe8ff');   // gotas PARADAS no ar
  P.rect(48, 22 - b, 3, 46, '#6a5a3a'); P.rect(44, 20 - b, 11, 3, A[2]); P.rect(45, 64, 10, 6, A[1]); return A3[k] = P.outline().canvas(); }
function enguiaArt4(f, s) { const k = 'enguia4' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(44, 30), b = f % 2, A = ramp('#4a7a5a');
  for (let i = 0; i < 8; i++) P.ball(6 + i * 4.5, 16 + Math.round(Math.sin(i * 0.9 + b) * 4), 4, 4, A); P.rect(37, 10 + b, 3, 2, '#e8f8a0'); P.rect(40, 14 + b, 3, 1, '#2a2a2a');
  for (let i = 0; i < 4; i++) P.p(8 + i * 8, 10 + (i % 2) * 3, '#c8ffe0'); return A3[k] = P.outline().canvas(); }
const atBeto4 = (x, y) => ({ x, y, img: t => escAm4('beto', 'cena', iaq('am_beto_frente', 0)) || fimH13(humano13('beto_t').f[0]) });
const atSanta4 = (x, y) => ({ x, y, img: t => santaArt6(Math.floor(t / 40)) });
const atMarola4 = (x, y) => ({ x, y, img: t => escH5(humano13('marola').f[0], 54) });
Object.assign(HUM13, {
  santa: { h: 47, skin: '#e0b090', hair: '#1a1a1a', hairStyle: 'longo', top: '#2a2a3a', bottom: '#2a2a3a', hat: '#e8e8ec' },
  marola: { h: 50, skin: '#a8704a', hair: '#8a2a1a', hairStyle: 'longo', top: '#8a2a2a', bottom: '#3a2a1a', hat: '#2a1a1a', coat: '#3a2a1a' },
  pirata: { h: 48, skin: '#c8906a', hair: '#2a1a14', top: '#c8c0a8', bottom: '#3a3a4a', hat: '#8a2a2a', beard: true },
  pirata2: { h: 47, skin: '#8a5a3a', hair: '#1a1a1a', hairStyle: 'longo', top: '#3a5a7a', bottom: '#3a2a2a' }
});
WHO.marola = { name: () => 'Capitã Marola', portrait: () => rosto4('marola'), voice: () => sfx('blipLow', 300), col: '#f0b0a0' };
WHO.bento = WHO.bento || { name: () => 'Mestre Bento', portrait: () => rosto4('bento'), voice: () => sfx('blipLow', 260), col: '#c8d8f0' };
let FALA_BETO4 = '';
{ const _sayB = say; say = function (text, who) { if (who === 'beto') FALA_BETO4 = text; return _sayB.apply(this, arguments); }; }
WHO.beto.portrait = () => ((G.flags.c4m4 || 0) >= 2 ? (rostoAm4('beto', FALA_BETO4) || rosto4('beto_t')) : rosto4('beto_t'));
// decorações e o coração do Sopro
{ const _da44 = decoArt12; decoArt12 = function (o, t, noite) {
  const P = (w, h) => { const c = mk(w, h); return [c, c.getContext('2d')]; };
  switch (o.k) {
    case 'pedraMare': { const [c, g] = P(18, 20); g.fillStyle = '#6a7a84'; g.beginPath(); g.ellipse(9, 13, 8, 7, 0, 0, 7); g.fill(); g.fillStyle = '#8a9aa4'; g.beginPath(); g.ellipse(8, 11, 6, 4, 0, 0, 7); g.fill();
      g.strokeStyle = G.flags.mareBeto4 ? '#8fe3ff' : '#c8d8e0'; g.beginPath(); for (let i = 0; i < 12; i++) g.lineTo(3 + i, 12 + Math.sin(i / 1.8 + t / 20) * 2); g.stroke(); return c; }
    case 'desenhoAreia': { if (G.flags['des4_' + o.x + '_' + o.y]) return null; const [c, g] = P(24, 14); g.strokeStyle = '#a89a78'; g.strokeRect(5, 4, 14, 8); g.beginPath(); g.moveTo(5, 6); g.lineTo(19, 6); g.stroke(); for (let i = 0; i < 4; i++) { g.fillStyle = '#a89a78'; g.fillRect(7 + i * 3, 6, 1, 2); } return c; }
    case 'poca': { const [c, g] = P(22, 10); g.fillStyle = '#5a8aa8'; g.beginPath(); g.ellipse(11, 5, 10, 4, 0, 0, 7); g.fill(); g.fillStyle = '#9ac8e0'; g.fillRect(6, 3, 4, 1); g.fillStyle = '#e86a4a'; g.fillRect(14, 5, 2, 2); return c; }
    case 'barcoEncalhado': { const [c, g] = P(48, 26); g.fillStyle = '#6a4422'; g.beginPath(); g.moveTo(0, 10); g.lineTo(48, 6); g.lineTo(40, 24); g.lineTo(6, 24); g.fill(); g.fillStyle = '#8a5a32'; g.fillRect(4, 10, 40, 3); g.fillStyle = '#4a3020'; g.fillRect(22, 0, 2, 10); g.fillStyle = 'rgba(30,50,70,0.5)'; g.fillRect(0, 22, 48, 4); return c; }
    case 'naufragio': { const [c, g] = P(128, 60); g.fillStyle = '#4a3020'; g.beginPath(); g.moveTo(4, 18); g.lineTo(124, 10); g.lineTo(112, 58); g.lineTo(14, 58); g.fill(); for (let i = 10; i < 120; i += 9) { g.fillStyle = '#5a3a24'; g.fillRect(i, 14, 2, 44); }
      g.fillStyle = '#2a1a10'; g.fillRect(56, 34, 18, 24); g.fillStyle = noite ? '#ffb040' : '#8a5a2a'; g.fillRect(60, 38, 10, 18); g.fillStyle = '#c8c0a8'; g.fillRect(20, 0, 30, 14); g.fillStyle = '#1a1a1a'; g.fillRect(30, 4, 8, 6); return c; }
    case 'fogueiraP': { const [c, g] = P(18, 18); g.fillStyle = '#4a3020'; g.fillRect(3, 14, 12, 3); const f = Math.floor(t / 8) % 3; g.fillStyle = '#ff6a20'; g.fillRect(6, 6 + f, 6, 8 - f); g.fillStyle = '#ffd060'; g.fillRect(8, 9, 2, 5); return c; }
  }
  return _da44.apply(this, arguments); }; }
{ const _pa44 = predioArt12; predioArt12 = function (p, noite) {
  if (p && p.e === 'coracaoSopro') { const k = 'cs4' + noite + ((G.flags.c4m4 || 0) >= 4 ? 'c' : ''); if (A3[k]) return A3[k]; const W0 = p.w * 16, H0 = p.h * 16 + 20, c = mk(W0, H0), g = c.getContext('2d');
    g.fillStyle = '#262e34'; g.fillRect(0, 0, W0, H0); g.fillStyle = '#1a2228'; g.beginPath(); g.ellipse(W0 / 2, H0, W0 / 2 - 8, H0 - 10, 0, Math.PI, 0); g.fill();
    const cura = (G.flags.c4m4 || 0) >= 4; g.fillStyle = cura ? '#5a9ab8' : '#4a5a6a'; g.beginPath(); g.ellipse(W0 / 2, H0 - 16, 30, 16, 0, 0, 7); g.fill(); g.fillStyle = cura ? '#bff0ff' : '#8a9aaa'; g.fillRect(W0 / 2 - 2, H0 - 24, 4, 4);
    return A3[k] = c; }
  return _pa44.apply(this, arguments); }; }
// as fachadas de Salgema: tijolo de sal branco e telhado azul
{ const _fa44 = fachada4; fachada4 = function (p, noite) { if (CID12.d && CID12.d.tema === 'salgema') { const _e = EST4[p.e]; EST4[p.e] = q => Object.assign(_e(q), { gc: '#e8e4dc', uc: '#f4f0e8', um: 'reboco', gm: p.e === 'capela' || p.e === 'casaLanterna' ? 'pedra' : 'reboco', tl: p.e === 'casaLanterna' ? '#a83a3a' : '#3a6aa8', tt: 'ardosia' });
    try { return _fa44.call(this, p, noite); } finally { EST4[p.e] = _e; } } return _fa44.apply(this, arguments); }; }
{ const _pa44b = predioArt12; predioArt12 = function (p, noite) { if (p && CID12.d && CID12.d.tema === 'salgema' && EST4[p.e]) { const k = 'pr4s' + p.e + p.x + 'x' + p.y + (noite ? 'N' : ''); if (A3[k]) return A3[k]; try { return A3[k] = fachada4(p, noite); } catch (e) { } } return _pa44b.apply(this, arguments); }; }
// ---------- inimigos ----------
Object.assign(INIM3, {
  caranguejoS4: { nome: 'Caranguejo de Sal Velho', mhp: 9200, atkF: 3500, atkM: 400, defF: 120, defM: 40, vel: 9, ten: 40, des: 8, ps: 2, ia: 'cao', cap: true, spr: (t, s) => tint4(caranguejoArt6(Math.floor(t / 18), s), '#e8f0f8', 0.3), xp: 400 },
  gaivotaS4: { nome: 'Gaivota de Tempestade', mhp: 5600, atkF: 3300, atkM: 200, defF: 40, defM: 40, vel: 18, ten: 10, des: 22, ps: 6, ia: 'cao', spr: (t, s) => tint4(gaivotaArt6(Math.floor(t / 8), s), '#8a9aaa', 0.35), xp: 300 },
  afogadoP4: { nome: 'Afogado Prendido', prendido4: true, mhp: 8200, atkF: 2600, atkM: 3500, defF: 50, defM: 80, vel: 11, ten: 30, des: 12, ps: 3, ia: 'longe', alcance: 3, spr: (t, s) => tint4(afogadoArt6(Math.floor(t / 14), s), '#a8c8e0', 0.4), xp: 420 },
  enguiaP4: { nome: 'Enguia de Água Parada', mhp: 6800, atkF: 2400, atkM: 3800, defF: 40, defM: 70, vel: 15, ten: 24, des: 18, ps: 4, ia: 'longe', alcance: 4, cap: true, mago: { cor: '#8fe3ff', sig: 'Faísca', sin: 'Calmaria' }, spr: (t, s) => enguiaArt4(Math.floor(t / 10), s), xp: 420 },
  pirataR4: { nome: 'Pirata do Recife', mhp: 8400, atkF: 4100, atkM: 600, defF: 70, defM: 50, vel: 13, ten: 26, des: 16, ps: 4, ia: 'cao', spr: (t, s) => lanceiroArt7(Math.floor(t / 20), s), xp: 380 },
  marolaC4: { nome: 'Capitã Marola', chefe: true, mhp: 15500, atkF: 4300, atkM: 1200, defF: 80, defM: 60, vel: 14, ten: 60, des: 18, ps: 4, ia: 'cao', spr: (t, s) => fimH13(humano13('marola').f[Math.floor(t / 30) % 2] || humano13('marola').f[0]), xp: 3000 },
  sereiaC4: { nome: 'A Sereia Calada', chefe: true, mhp: 17500, atkF: 2600, atkM: 3800, defF: 70, defM: 90, vel: 13, ten: 70, des: 16, ps: 3, ia: 'longe', alcance: 4, mago: { cor: '#8fe3ff', sig: 'Água', sin: 'Silêncio' }, spr: (t, s) => sereiaArt4(Math.floor(t / 20), s), xp: 3600 },
  marujoP4: { nome: 'Marujo Parado', mhp: 6800, atkF: 3400, atkM: 800, defF: 70, defM: 50, vel: 12, ten: 30, des: 14, ps: 4, ia: 'cao', spr: (t, s) => tint4(afogadoArt6(Math.floor(t / 14), s), '#c8c8d8', 0.55), xp: 380 },
  oesteParado4: { nome: 'O Oeste Parado', chefe: true, mhp: 19000, atkF: 2700, atkM: 2750, defF: 90, defM: 90, vel: 12, ten: 90, des: 14, ps: 3, ia: 'cao', mago: { cor: '#bfe8ff', sig: 'Água', sin: 'Calmaria' }, spr: (t, s) => oesteArt4(Math.floor(t / 26), s), xp: 8000 }
});
Object.assign(RES3, { caranguejoS4: { fisico: 30, brasa: -30, faisca: -30 }, gaivotaS4: { faisca: -30 }, afogadoP4: { fisico: 20, luz: -40, brasa: -20 }, enguiaP4: { faisca: 60, geada: -30 }, pirataR4: {}, marolaC4: { fisico: 10 }, sereiaC4: { geada: 30, faisca: -30, brasa: -20 }, marujoP4: { fisico: 20, luz: -30 }, oesteParado4: { geada: 40, faisca: -40, brasa: -20, fisico: 10 } });
Object.assign(ESC3, { caranguejoS4: 3, gaivotaS4: 3, afogadoP4: 5, enguiaP4: 3, pirataR4: 3, marolaC4: 8, sereiaC4: 8, marujoP4: 4, oesteParado4: 12 });
Object.assign(FRAQ_FIS3, { caranguejoS4: ['mordida'], gaivotaS4: ['corte'], afogadoP4: ['mordida'], enguiaP4: ['corte'], pirataR4: ['corte'], marolaC4: ['mordida'], sereiaC4: ['corte'], marujoP4: ['mordida'], oesteParado4: ['mordida'] });
Object.assign(XP3, { caranguejoS4: 400, gaivotaS4: 300, afogadoP4: 420, enguiaP4: 420, pirataR4: 380, marolaC4: 3000, sereiaC4: 3600, marujoP4: 380, oesteParado4: 8000 });
Object.assign(COBRE3, { caranguejoS4: 30, gaivotaS4: 15, afogadoP4: 0, enguiaP4: 20, pirataR4: 60, marolaC4: 400, sereiaC4: 0, marujoP4: 0, oesteParado4: 0 });
Object.assign(DROP3, { caranguejoS4: [['frasco', 0.2], ['gole4', 0.25]], gaivotaS4: [['pimenta4', 0.2]], afogadoP4: [['tinta', 0.25], ['velaB4', 0.15]], enguiaP4: [['oleoEnguia4', 0.6], ['tintaF4', 0.12]], pirataR4: [['bombaP4', 0.3], ['rede4', 0.2]] });
ITEM3.oleoEnguia4 = { nm: 'Óleo de Enguia', d: 'Arde limpo e não apaga com vento. O Mestre Bento quer três para o farol.', ap: 2, alvo: 'vivo', alc: 1 };
MOVES3.caranguejoS4 = [{ nm: 'Pinça de Sal', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, st: ['quebrado', 1, 40], p: 3 }, { nm: 'Carapaça', alc: [1, 1], pow: 0.7, def: { k: 'agarrao' }, prende: true, p: 2, rec: 2 }];
MOVES3.gaivotaS4 = [{ nm: 'Rasante', alc: [1, 2], pow: 0.9, def: { k: 'desvio' }, p: 3 }, { nm: 'Bico de Tempestade', alc: [1, 1], pow: 1.2, def: { k: 'anel' }, st: ['azar', 1, 40], p: 2, rec: 2 }];
MOVES3.afogadoP4 = [{ nm: 'Abraço Frio', alc: [1, 1], pow: 1.0, def: { k: 'agarrao' }, prende: true, st: ['molhado', 2, 100], p: 2 }, { nm: 'Água na Garganta', alc: [1, 3], pow: 0.9, tipo: 'geada', def: { k: 'desvio' }, st: ['selado', 1, 45], p: 3, rec: 1 }];
MOVES3.enguiaP4 = [{ nm: 'Descarga', alc: [1, 4], pow: 1.0, tipo: 'faisca', def: { k: 'desvio' }, st: ['tonto', 1, 40], p: 3 }, { nm: 'Choque Parado', pag: 'Faísca + Calmaria', alc: [1, 4], pow: 0.8, largo: true, tipo: 'faisca', def: { k: 'anel' }, st: ['lento', 1, 50], p: 2, rec: 2 }];
MOVES3.pirataR4 = [{ nm: 'Cutelo', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, p: 3 }, { nm: 'Pistola de Pederneira', alc: [2, 4], pow: 0.9, def: { k: 'desvio' }, p: 2, rec: 2 }];
MOVES3.marolaC4 = [{ nm: 'Sabre da Capitã', alc: [1, 1], pow: 1.2, def: { k: 'anel' }, p: 3 }, { nm: 'Abordagem!', alc: [1, 3], pow: 1.0, largo: true, def: { k: 'seq', n: 4 }, p: 2, rec: 2 }, { nm: 'Barril de Pólvora', alc: [2, 4], pow: 1.5, def: { k: 'desvio' }, prep: true, st: ['queimando', 2, 60], p: 1, rec: 3 }];
MOVES3.sereiaC4 = [{ nm: 'Canto Calado', pag: 'Água + Silêncio', alc: [1, 4], pow: 0.9, tipo: 'geada', def: { k: 'anel' }, st: ['selado', 1, 60], p: 3 }, { nm: 'Maré Parada', alc: [1, 4], pow: 0.8, largo: true, tipo: 'geada', def: { k: 'seq', n: 4 }, st: ['lento', 2, 60], p: 2, rec: 2 }, { nm: 'O Arpão', alc: [1, 3], pow: 1.6, def: { k: 'anel' }, prep: true, p: 1, rec: 4 }];
MOVES3.marujoP4 = [{ nm: 'Remo Parado', alc: [1, 1], pow: 1.05, def: { k: 'anel' }, st: ['caido', 1, 30], p: 3 }, { nm: 'Corda Molhada', alc: [1, 2], pow: 0.8, def: { k: 'agarrao' }, prende: true, p: 2, rec: 2 }];
MOVES3.oesteParado4 = [{ nm: 'Âncora de Água', alc: [1, 2], pow: 1.15, def: { k: 'anel' }, st: ['lento', 1, 50], p: 3 }, { nm: 'Calmaria do Oeste', pag: 'Água + Calmaria', alc: [1, 5], pow: 0.75, largo: true, tipo: 'geada', def: { k: 'seq', n: 5 }, st: ['molhado', 2, 100], p: 2, rec: 2 }, { nm: 'A Onda que Não Cai', alc: [1, 4], pow: 1.7, def: { k: 'desvio' }, prep: true, p: 1, rec: 4 }];
Object.assign(LUTA4, {
  caranguejos4: { nm: 'Caranguejos de Sal Velhos', inimigos: ['caranguejoS4', 'caranguejoS4'], bioma: 'pedreira', seed: 4501 },
  gaivotas4: { nm: 'Gaivotas de Tempestade', inimigos: ['gaivotaS4', 'gaivotaS4', 'gaivotaS4'], bioma: 'pedreira', seed: 4502 },
  afogados4: { nm: 'Afogados Prendidos', inimigos: ['afogadoP4', 'afogadoP4', 'caranguejoS4'], bioma: 'pedreira', seed: 4503 },
  afogados4b: { nm: 'Afogados Prendidos', inimigos: ['afogadoP4', 'afogadoP4', 'enguiaP4'], bioma: 'pedreira', seed: 4504 },
  enguias4: { nm: 'Enguias de Água Parada', inimigos: ['enguiaP4', 'enguiaP4', 'afogadoP4'], bioma: 'pedreira', seed: 4505 }
});
{ const _lp44 = lutaPatrulha4; lutaPatrulha4 = async function (id) { if (ehSal4()) { const _lv = lutaVila3; const m = CID12.ult[REINO4.grupo];
    lutaVila3 = cfg => _lv(Object.assign({}, cfg, { bgPerda: t => (m === 'grutasS' ? bgGruta4(t) : bgPraia4(t, 'tarde')), costa: m !== 'grutasS', ally4: (G.flags.c4m4 || 0) >= 3 ? ['beto'] : null })); try { return await _lp44.apply(this, arguments); } finally { lutaVila3 = _lv; } } return _lp44.apply(this, arguments); }; }
// ---------- o BETO (aliado que você controla): a maré ----------
function betoSpr4(t, s) { const L = IA3.am_beto_arena; if (L && L.length) return escAm4('beto', 'arena', L[Math.floor(t / 30) % 2]); return fimH13(humano13('beto_t').s[0]); }
function betoUnid4() { const bau = (G.grupo3 || []).find(m => m.id === 'bau'), lv = (bau && bau.lv) || 100;
  return novaUnidade({ id: 'beto4', nome: 'Beto', lv, mhp: 11800 + (lv - 100) * 110, mmp: 140, atkF: 90, atkM: 210 + (lv - 100) * 2, defF: 90, defM: 130, vel: 12, ten: 40, des: 14, dom: 0, ps: 4, spr: betoSpr4 }, 'p', 0, 0); }
ARMA3.beto4 = { nm: 'Tridente de Concha', min: 1, max: 2, forma: 'reto', pow: 1.0 }; PASSOS3.beto4 = 4;
TEC3.betoMare4 = { quem: 'beto4', nm: 'Maré que Cura', ac: 3, pm: 0, rec: 1, alvo: 'si', d: 'A água sobe em volta dele: todo aliado a até 2 casas cura 18% e ganha SEIVA (cura 8% por 2 vezes).',
  run: async u => { for (const o of AR.u.filter(o => o.lado === 'p' && o.hp > 0 && ad(o, u) <= 2)) { const h = Math.round(o.mhp * 0.18); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); aplicarEst3(o, 'regen', 2, 100, true); } sfx('heal'); falaArena('Beto: "Respira. O mar respira junto."'); } };
TEC3.betoRede4 = { quem: 'beto4', nm: 'Rede d\u2019Água', ac: 3, pm: 0, rec: 1, alvo: 'ini', alc: [1, 3], d: 'Prende o inimigo numa bolha de água: ENRAIZADO por 2 e MOLHADO.', run: async (u, o) => { await golpe(u, o, 0.7, true); if (o.hp > 0) { aplicarEst3(o, 'enraizado', 2, 90); aplicarEst3(o, 'molhado', 2, 100, true); } } };
TEC3.betoCanto4 = { quem: 'beto4', nm: 'Canto do Fundo', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'Ele canta baixinho, a voz que nunca falava alto: inimigos a até 3 casas DORMEM (40%; chefes 15%).',
  run: async u => { for (const o of AR.u.filter(o => o.lado === 'e' && o.hp > 0 && ad(o, u) <= 3)) aplicarEst3(o, 'sono', 1, o.chefe ? 15 : 40); sfx('rune'); falaArena('Beto canta. Até a areia escuta.'); } };
{ const _td44 = tecsDe3; tecsDe3 = function (u) { if (u && u.id === 'beto4') return ['betoMare4', 'betoRede4', 'betoCanto4']; return _td44.apply(this, arguments); }; }
{ const _nr44 = novaRodada; novaRodada = function () {
  try { if (AR && AR.rodada === 0 && PALLY4 && PALLY4.includes('beto')) { const mid = Math.floor(ROWS / 2), u = betoUnid4(), [x, y] = livrePerto3(3, mid + 1); u.x = x; u.y = y; AR.u.push(u); PALLY4 = PALLY4.filter(q => q !== 'beto'); } } catch (e) { console.error(e); }
  return _nr44.apply(this, arguments); }; }
// ---------- O DESENHO (técnica dupla: o baú e o Beto) — os 4 desenhos do caderno ----------
TEC3.desenho4 = { quem: 'bau', humanoTb: true, nm: 'O Desenho (com o Beto)', ac: 4, pm: 25, rec: 99, alvo: 'si', get lv() { return G.flags.desenho4 ? 0 : 9999; },
  d: 'Lembrança da quinta série: o Beto desenha o BAÚ MORDEDOR na areia e ele sai do chão. Todo inimigo leva uma mordida (x0,9 do baú) e todo aliado ganha GRITO por 2. 1 vez por luta.',
  run: async u => { cutIn10('O Baú Mordedor', 'O Desenho', f => escAm4('beto', 'arena', iaq('am_beto_arena', 0))); await wait(30);
    for (const o of AR.u.filter(o => o.lado === 'e' && o.hp > 0)) await golpe(u, o, 0.9, false, true); for (const o of AR.u.filter(o => o.lado === 'p' && o.hp > 0)) aplicarEst3(o, 'grito', 2, 100, true); sfx('chomp'); } };
async function desenhoAreia4(i, x, y) { const F = G.flags, k = 'des4_' + x + '_' + y; if (F[k]) return say('* Só areia lisa. O desenho você já guardou.');
  F[k] = 1; F.desenhos4 = (F.desenhos4 || 0) + 1; sfx('item');
  const L = ['* Um baú com dentes, desenhado na areia com um graveto. Embaixo, em letra de criança caprichada: "O BAÚ MORDEDOR, cap. 1".', '* O Baú Mordedor engolindo um dragão. O dragão parece feliz. Do lado: "ele não come, ele GUARDA".', '* O Baú Mordedor com quatro amigos em volta. Um tem orelha de lobo. Um é baixinho e segura um martelo. Um tem escama no braço. Um está de costas.'];
  await say(L[(i - 1) % L.length]); await checaDesenho4(); }
async function checaDesenho4() { const F = G.flags; if ((F.desenhos4 || 0) >= 4 && !F.desenho4) { F.desenho4 = true; await say('[Os quatro desenhos do Beto. — Uma lembrança inteira da Terra, guardada. TÉCNICA DUPLA NOVA: O DESENHO (o baú e o Beto, 1 vez por luta).]', 'sis'); } }
// ---------- a batalha de navios: o convés aderna ----------
{ const _a44 = arena3; arena3 = function (cfg) { const p = _a44.apply(this, arguments);
  if (AR && cfg && cfg.conves4) { AR.conves4 = 3; AR.adern4 = 1; AR.mastros4 = []; AR.marinha4 = G.flags.piratas4 === 'marinha'; const mid = Math.floor(ROWS / 2), cx = Math.floor(COLS / 2);
    for (const [x, y] of [[cx - 2, mid - 2], [cx - 2, mid + 2], [cx + 2, mid]]) { const [a, b] = livrePerto3(x, y); AR.m[b][a].t = 'pedra'; AR.mastros4.push([a, b]); } }
  return p; }; }
const noMastro4 = u => AR.mastros4 && AR.mastros4.some(([x, y]) => Math.abs(x - u.x) + Math.abs(y - u.y) === 1);
{ const _nr44c = novaRodada; novaRodada = function () { const r = _nr44c.apply(this, arguments);
  try { if (AR && AR.conves4 && AR.rodada > 0) {
    if (AR.marinha4 && AR.u.some(o => o.lado === 'e' && o.hp > 0)) { for (const o of AR.u) if (o.lado === 'e' && o.hp > 0) dano(o, Math.round(o.mhp * (o.chefe ? 0.012 : 0.03)), '#ffb060', { tag: 'CANHÃO' }); falaArena('Os canhões do Recife: a marinha da Capitã Marola atira junto.'); }
    AR.conves4--; if (AR.conves4 === 1) falaArena('O navio range. Na PRÓXIMA rodada ele ADERNA para a ' + (AR.adern4 > 0 ? 'direita' : 'esquerda') + '. Segurem num MASTRO.');
    if (AR.conves4 <= 0) { AR.conves4 = 3; const dx = AR.adern4; AR.adern4 = -AR.adern4; let n = 0;
      const ord = AR.u.filter(u => u.hp > 0 && !u.parado4 && !(u.lado === 'e' && u.chefe)).sort((a, b) => dx > 0 ? b.x - a.x : a.x - b.x);
      for (const u of ord) { if (u.lado === 'p' && noMastro4(u)) { num(u, 'SEGUROU', '#e8d8b0'); continue; } let k = 0; while (k < 2 && andavel(u.x + dx, u.y) && !unidadeEm(u.x + dx, u.y)) { u.x += dx; k++; }
        if (k < 2) { dano(u, Math.round(u.mhp * (u.lado === 'p' ? 0.06 : 0.06)), '#c8b090', { tag: 'AMURADA' }); n++; } }
      falaArena('O NAVIO ADERNA! ' + (n ? n + ' batem na amurada.' : 'Todo mundo segurou firme.')); shake(8); checarFim(); } } } catch (e) { }
  return r; }; }
{ const _dh44 = desenhaHud6; desenhaHud6 = function () { if (AR && AR.conves4) { bx.fillStyle = 'rgba(110,70,30,0.12)'; bx.fillRect(0, 0, W, H); if (AR.conves4 === 1) { bx.fillStyle = 'rgba(200,230,255,0.10)'; bx.fillRect(0, 0, W, H); } } return _dh44.apply(this, arguments); }; }

// ---------- falas ----------
Object.assign(FALA12, {
  celeste4: () => [(G.flags.c4m4 || 0) >= 6 ? 'Eu dormi. Doze horas. Deus me acordou com um caranguejo no pé. — Obrigada, filho.' : 'Vai com Deus. E com sal. — E se você achar o meu menino do mar, diz que eu não estou brava. Estou só acordada.'],
  bento4: () => [G.flags.farol4 ? '* O Mestre Bento: "O farol acende de novo. Com óleo de enguia. Arde limpo. Os barcos vão achar o caminho de casa, quando o mar deixar."' : '* O Mestre Bento: "Óleo de enguia, três frascos. Arde limpo e não apaga com vento. As enguias moram nas grutas. As grutas moram debaixo da maré. Boa sorte."'],
  salineira4: () => [(G.flags.c4m4 || 0) >= 6 ? '* "O sal voltou a ter gosto de mar. Esquisito dizer isso, né? Mas tinha perdido."' : '* A salineira: "Sem maré não entra água nova nas salinas. O sal tá ficando amargo. Os caranguejos velhos tão comendo o resto. Bicho folgado."'],
  pescadorS4: () => [(G.flags.c4m4 || 0) >= 6 ? '* "O mar cantou de novo! Meu barco desencalhou sozinho. Eu chorei. Não conta pra ninguém."' : '* Um pescador olha o mar liso como vidro: "Faz quarenta dias que o mar não mexe. Peixe parado embaixo d\'água, de olho aberto. Dá pra ver. Não dá pra pescar."'],
  velhaS4: () => ['* Uma velha de Salgema: "O mar é a pele de um bicho grande, moço. Quando o bicho adoece, a pele para. Minha avó dizia. Ninguém acreditava. Agora acreditam."'],
  criancaS4: () => ['* "Você é o rei-baú? O moço peixe desenhava você! Na areia! Antes de você chegar! Ele é bruxo?"'],
  marola4: () => [G.flags.piratas4 === 'marinha' ? 'Capitã da Marinha do Reino. — Eu ainda não sei ficar parada numa reunião. Mas o soldo chega. E a gente come.' : G.flags.piratas4 === 'presos' ? '* A Capitã Marola, de mãos amarradas, cospe de lado: "Rei-baú. Lembra de mim quando a fome chegar no SEU porto."' : 'Recife é nosso, baú. O mar parou, os barcos pararam, a fome não parou. Vai embora antes que eu te venda por peso.'],
  piratas4: () => ['* "Três semanas comendo alga. Alga, capitã. ALGA."', '* Um pirata afia o cutelo olhando para você: "Baú dá quanto no mercado de Auren?"']
});
// ---------- lugares e viagem ----------
{ const _or44 = opsRegiao4; opsRegiao4 = function (grupo) { const L = _or44.apply(this, arguments);
  for (const [k, l] of [['santa4', 'O Santuário de Concha'], ['farol4', 'O Farol'], ['tavernaS', 'A Rede Vazia'], ['mercadoS', 'O Mercado do Sal'], ['capitania4', 'A Capitania'], ['salinas4', 'As salinas'], ['navio4', 'O navio do reino'], ['cabanaBeto', 'A cabana do Beto'], ['mare4', 'A pedra da maré'], ['sopro4', 'O Coração do Sopro'], ['marola4', 'O acampamento dos piratas']]) L.push({ k, label: l, d: '' });
  return L; }; }
Object.assign(FN12, {
  desenho4_1: async () => desenhoAreia4(1, 30, 9), desenho4_2: async () => desenhoAreia4(2, 40, 12), desenho4_3: async () => desenhoAreia4(3, 18, 14),
  tesouro_pc1: async () => tesouro4(20, 24, { frasco: 2, oleoEnguia4: 1 }, 300, 'Meio enterrado onde a maré cobria: frascos, um óleo de enguia e cobres de um barco que não voltou.'),
  tesouro_gs1: async () => tesouro4(44, 15, { tintaF4: 1, pluma: 1 }, 400, 'Um baú de naufrágio, seco por dentro. Uma Tinta Forte e uma pena dourada embrulhadas em lona.'),
  tesouro_gs2: async () => tesouro4(24, 30, { plumaA4: 1, frasco: 1 }, 500, 'Atrás da água que só baixa com a maré: uma Pena de Âmbar e um frasco. Alguém guardou isso para quem soubesse pedir ao mar.'),
  tesouro_rc1: async () => { if (!G.flags.piratas4) return say('* O baú dos piratas, com três cadeados e um pirata sentado em cima. Não agora.'); return tesouro4(6, 10, { bombaP4: 3, rede4: 2 }, 800, G.flags.piratas4 === 'marinha' ? 'A Capitã Marola joga a chave para você: "Imposto da marinha. Adiantado."' : 'O baú dos piratas, confiscado pela Coroa do Baú. Bombas, redes e o saque de um mês.'); }
});
{ const _ur44 = usarRegiao4; usarRegiao4 = async function (k) {
  const F = G.flags;
  switch (k) {
    case 'santa4': await say(pick4(FALA12.celeste4()), 'santa'); return true;
    case 'farol4': return farolBento4();
    case 'tavernaS': if ((G.cobres3 || 0) < 40) { await say('* Quarenta cobres a rede. Falta cobre.'); return true; } { const q = await choose('* A Rede Vazia: dormir numa rede de pescador? (40 cobres)', ['Sim', 'Não'], 'n'); if (q === 0) { G.cobres3 -= 40; await descansar3(); } } return true;
    case 'mercadoS': await lojaReino4('sal'); return true;
    case 'capitania4': await say((F.c4m4 || 0) >= 6 ? '* A Capitania: mapas do mar presos na parede, todos com a mesma anotação nova: "CANTA DE NOVO".' : '* A Capitania: o capitão do porto rabisca mapas inúteis. "Sem maré, sem corrente, sem vento de mar. Os barcos não saem. Uma frota inteira parada lá fora, no oeste, sem ninguém dentro."'); return true;
    case 'salinas4': return salinas4();
    case 'navio4': return navioVolta4();
    case 'cabanaBeto': await say((F.c4m4 || 0) >= 3 ? '* A cabana de madeira de barco do Beto. Na parede, um ano de desenhos: o mar, o mar, o mar, e num canto, pequeno, um baú com dentes.' : '* Uma cabana de madeira de barco. A porta está aberta. Lá dentro, desenhos de carvão em todas as tábuas.'); return true;
    case 'mare4': await pedraMare4(); return true;
    case 'sopro4': await say((F.c4m4 || 0) >= 4 ? '* O Coração do Sopro bate devagar, azul e limpo. A água em volta canta baixinho.' : '* Uma gruta funda que respira. Alguma coisa enorme está viva aqui embaixo, e está doente.'); return true;
    case 'marola4': await say(pick4(FALA12.marola4()), 'marola'); return true;
  }
  return _ur44.apply(this, arguments); }; }
EVT4.push(async () => { if (typeof LOJAS4 !== 'undefined' && !LOJAS4.sal) Object.assign(LOJAS4, { sal: { nm: 'O Mercado do Sal', it: [['frasco', 45], ['gole4', 20], ['cha4', 25], ['rede4', 35], ['seiva4', 40], ['tintaF4', 75], ['oleoEnguia4', 90, 'Óleo de enguia de contrabando. Caro, mas arde limpo.']] } }); });
async function farolBento4() { const F = G.flags, I = itens3();
  if (F.farol4) return say(pick4(FALA12.bento4()), 'bento');
  if ((I.oleoEnguia4 || 0) >= 3) { I.oleoEnguia4 -= 3; F.farol4 = true; cena3(t => bgSalgema6(t, 'noite'), so7([atorEu(96, 178), atorLume3(126, 174), atBeto4(60, 180)])); await fadeIn(12);
    await say('* O Mestre Bento derrama o óleo de enguia na lâmpada grande. A chama pega azul, depois branca. O farol acende e varre o mar parado, de ponta a ponta.', 'n');
    await say('Arde limpo. — Obrigado, rei-baú. Pega isso. Era do meu pai, que era faroleiro antes de mim. Ele dizia que luz guardada não serve.', 'bento');
    G.cobres3 = (G.cobres3 || 0) + 600; I.velaB4 = (I.velaB4 || 0) + 2; I.plumaA4 = (I.plumaA4 || 0) + 1; sfx('item');
    await say('[600 cobres, 2 Velas de Bolso e uma Pena de Âmbar. O farol de Salgema aceso de novo.]', 'sis'); await fadeOut(12); return true; }
  await say(pick4(FALA12.bento4()), 'bento'); await say('[Óleo de enguia: ' + (I.oleoEnguia4 || 0) + ' de 3. As Enguias de Água Parada deixam cair; o Mercado do Sal vende caro.]', 'sis'); return true; }
async function salinas4() { const F = G.flags;
  if (F.salinas4 === 2) return say(pick4(FALA12.salineira4()));
  if (!F.salinas4) { F.salinas4 = 1; F.salinasV4 = 0; await say('* A salineira: "Os caranguejos velhos comem o sal que sobra. Se o rei-baú der um jeito nos da praia, eu pago. Em sal e em cobre."'); await say('[Salinas: vença os caranguejos de sal da Praia do Caderno.]', 'sis'); return true; }
  if (G.flags.venc4_pc1) { F.salinas4 = 2; G.cobres3 = (G.cobres3 || 0) + 450; const I = itens3(); I.gole4 = (I.gole4 || 0) + 3; sfx('item'); await say('* "Os caranguejos sumiram da praia! Toma, toma." [450 cobres e 3 Goles de Âmbar.]'); return true; }
  await say('* "Ainda tem caranguejo velho na praia. Eu vejo daqui. Ele me olha."'); return true; }
async function navioVolta4() { const F = G.flags; const q = await choose('* O navio do reino, amarrado no cais de Salgema. Os remadores esperam.', ['Voltar ao Porto do Rio', 'Ficar'], 'n', 1); if (q !== 0) return true;
  await fadeOut(14); irPara4('porto', 50, 17); return true; }
// no Porto do Rio, depois da primeira viagem, o cais leva a Salgema
{ const _us44 = usarReino4; usarReino4 = async function (k) {
  if (k === 'cais' && G.flags.visto_salgema && !(histT4_4() && (histT4_4().ks || []).includes('cais'))) { const q = await choose('* A ponta do cais. O navio do reino faz a linha para Salgema.', ['Ir a Salgema', 'Ficar'], 'n', 1); if (q === 0) { await fadeOut(14); irPara4('salgemaP', 47, 27); } return; }
  return _us44.apply(this, arguments); }; }

// ---------- a história do Cap. 4 ----------
{ const _h4c4 = histT4_4; histT4_4 = function () {
  const F = G.flags, s = F.c4m4 || 0;
  if ((F.c3s4 || 0) < 4) return _h4c4();
  if (s === 0) return { nm: 'O mar calado', d: 'O mar de Salgema parou de cantar. O Duda perguntou pelo Beto. O navio do reino sai da ponta do cais do Porto do Rio.', onde: 'A ponta do cais (Porto do Rio)', ks: ['cais'], run: navioIda4 };
  if (s === 1) return { nm: 'A Santa que não dorme', d: 'A Irmã Celeste não dorme há semanas. Ela sabe onde está o Beto.', onde: 'O Santuário de Concha (Salgema)', ks: ['santa4'], run: santaAcordada4 };
  if (s === 2) return { nm: 'O menino do mar', d: 'O Beto foi ouvir o mar na Praia do Caderno, a praia onde viveu sozinho um ano, e não voltou.', onde: 'A cabana na Praia do Caderno (oeste de Salgema)', ks: ['cabanaBeto'], run: reencontroBeto4 };
  if (s === 3) { const alta = estMare4('grutasS') === 'alta';   // v42: com a maré alta nas grutas, o objetivo aponta para a PEDRA DA MARÉ do salão (antes só dizia "baixe a maré")
    if (alta) return { nm: 'O coração do Sopro', d: 'O Sopro do Sal está doente lá embaixo, nas Grutas do Sal. A água corta o caminho: use a PEDRA DA MARÉ do salão das grutas para baixar a maré.', onde: 'A pedra da maré (Grutas do Sal, o salão a leste da água)', ks: ['mare4', 'sopro4'], run: async () => (ULTK5 === 'sopro4' ? coracaoSopro4() : pedraMare4()) };
    return { nm: 'O coração do Sopro', d: 'O Sopro do Sal está doente lá embaixo, nas Grutas do Sal. A maré está baixa: desça.', onde: 'O Coração do Sopro (Grutas do Sal, sudoeste)', ks: ['sopro4'], run: coracaoSopro4 }; }
  if (s === 4) return { nm: 'Os piratas do Recife', d: 'A frota parada do Oeste vem buscar o Sopro. Só os piratas da Capitã Marola conhecem o caminho por fora.', onde: 'O Recife (pelas Grutas, saída noroeste)', ks: ['marola4'], run: piratas4 };
  if (s === 5) return { nm: 'O Oeste Parado', d: 'A frota sem ninguém dentro está no oeste. O navio do reino sai da Capitania de Salgema.', onde: 'A Capitania (Salgema)', ks: ['capitania4'], run: oeste4 };
  return null; }; }
async function navioIda4() {
  const F = G.flags; await fadeOut(14); cena3(t => bgPorto4(t), so7([atorEu(110, 186), atorLume3(80, 186), (G.grupo3 || []).some(m => m.id === 'caio') ? atCaio4(150, 186) : null])); await fadeIn(14);
  await say('* O navio do reino é uma barca larga de remo, nova, com a tampa de baú pintada na vela. Três dias de rio até o mar.', 'n');
  await say('O Duda disse que o Beto desenhava o mar. Sempre o mar. — Você acha que ele virou peixe?', 'lume');
  if ((G.grupo3 || []).some(m => m.id === 'caio')) await say('Se virou peixe, eu como. — Brincadeira. Eu abraço. Depois eu como.', 'caio');
  await fadeOut(12); cena3(t => bgSalgema6(t, 'tarde'), so7([atorEu(110, 186), atorLume3(80, 186)])); await fadeIn(16);
  await say('* Salgema: a cidade de tijolo de sal no morro, os telhados azuis, o farol listrado. Igual a um ano atrás. Menos o mar.', 'n');
  await say('* O mar está liso como vidro. Sem onda, sem espuma, sem barulho. Os barcos de pesca encalhados na lama do porto. O vento vem do mar e não traz cheiro de nada.', 'n');
  await say('[...O mar não está morto. Ele está prendendo a respiração. — Igual ao Colosso. Igual à Pele Velha. Igual à duna. Alguém está parando o mundo, um pedaço de cada vez.]', 'sis');
  F.c4m4 = 1; F.visto_salgema = true; (F.vist4 = F.vist4 || {}).salgemaP = 1; salvar3(); await fadeOut(14); irPara4('salgemaP', 47, 27);
}
async function santaAcordada4() {
  const F = G.flags; cena3(t => bgSalgema6(t, 'tarde'), so7([atorEu(96, 178), atorLume3(126, 174), atSanta4(186, 180)])); await fadeIn(14);
  await say('* No Santuário de Concha, a fila de doentes vai até a rua. No fim dela, a Irmã Celeste, com os pés de sal no chão frio, cura um por um. Ela tem olheiras de semanas.', 'n');
  await say('O rei-baú. — Deus continua ocupado. Por isso manda baú. Duas vezes, agora.', 'santa');
  await say('O mar é a pele do Sopro do Sal, filho. Um bicho mais velho que Salgema, mais velho que a Coroa. Quando ele respira, a maré sobe. Quando ele sonha, o mar canta.', 'santa');
  await say('Há quarenta dias ele parou de respirar. Ele não morreu. Eu sinto ele, lá embaixo. Ele está... preso no meio de uma respiração.', 'santa');
  await say('E desde que ele parou, eu não durmo. Porque se eu dormir e ele morrer, eu nunca vou me perdoar de não ter estado acordada.', 'santa');
  await say('Irmã, a senhora precisa dormir. — A senhora está mais cinza que o Otávio depois de uma semana de luneta.', 'lume');
  await say('Eu tinha alguém que me fazia dormir. Um menino do mar. Eu achei ele há um ano, numa praia a oeste, sozinho, desenhando na areia. Ele cantava para eu dormir. Ele nunca falava alto. Só cantava.', 'santa');
  await say('Ele foi para aquela praia há três dias, "ouvir o mar". Não voltou. — Ele se chama Roberto. Mas ele disse que os amigos chamavam de Beto.', 'santa');
  await say('* Você para. A Lume segura a sua mão. Ela já sabe.', 'n');
  await say('[O Beto. — O quarto. Ele está vivo, ele está perto, e ele está sozinho numa praia de novo.]', 'sis');
  await say('A Praia do Caderno. Saída oeste da cidade, pela areia. — Leva ele para casa. E diz que eu não estou brava. Estou só acordada.', 'santa');
  F.c4m4 = 2; salvar3(); await fadeOut(14);
}
async function reencontroBeto4() {
  const F = G.flags; G.humano3 = false;   // ele reconhece pelo DESENHO: o baú aparece de BAÚ
  cena3(t => bgPraia4(t, 'tarde'), so7([atorEu(110, 186), atorLume3(76, 186), atBeto4(196, 188)])); await fadeIn(14);
  await say('* Na frente da cabana, um rapaz magro de cabelo molhado está sentado na areia. A pele dele é de escama cinza-azulada até o pescoço, com guelras finas atrás da orelha e nadadeiras nos tornozelos; as escamas estão opacas, sem brilho. Ele desenha na areia com um graveto. Não levanta os olhos.', 'n');
  await say('* Ele está desenhando um baú. Com dentes. Com a tampa meio aberta. Com o mesmo risco torto no canto da fechadura que você tem.', 'n');
  await say('* Ele levanta os olhos. Olha o desenho. Olha você. Olha o desenho de novo.', 'n');
  await say('...O Baú Mordedor.', 'beto');
  await say('* É a voz mais baixa que você já ouviu. Do jeito que era na quinta série, quando a professora pedia para ele ler em voz alta e ele lia para dentro.', 'n');
  await say('Quinta série. Trabalho de português. "Invente um herói." — O ' + nomeTerra4() + ' inventou o Baú Mordedor. Um baú que guardava as coisas de todo mundo e mordia quem mexesse. Eu desenhei. Ganhamos nota nove.', 'beto');
  await say('Eu desenhei o Baú Mordedor em todo caderno. Da quinta série até o último ano. Em todo canto de página. — No dia do enterro, eu desenhei um no caixão. Por dentro. Com caneta. Ninguém viu.', 'beto');
  await say('* Você não consegue falar. A tampa treme. A Lume aperta a sua alça.', 'n');
  await say('Desenha o risco da fechadura de novo. Do jeito que você fazia. — Agora.', 'me');
  await say('* O Beto desenha. O risco torto, no canto, do lado esquerdo. Igual. Ninguém mais no mundo sabe desse risco. Ele era um erro de caneta que virou marca.', 'n');
  await say('...É você. Eu sabia. Eu desenhei você um ano inteiro nessa praia, esperando você chegar. Eu achei que era loucura. A Irmã disse que era oração.', 'beto');
  await say('* Ele chora sem barulho. Ele sempre chorou sem barulho. Você abre a tampa e ele encosta a testa na madeira, como quem encosta numa porta de casa.', 'n');
  await say('[Não diz nada. — Ele não precisa. Ele sempre ouviu melhor que falou.]', 'sis');
  await say('Eu vim ouvir o mar. Ele parou de falar comigo. — Eu ouço o mar desde que acordei aqui. Era a única voz. Agora ele está... calado. Como eu ficava.', 'beto');
  await say('A Irmã Celeste não dorme. Ela disse que não está brava. Está só acordada.', 'lume');
  await say('...Eu cantava para ela dormir. — Eu volto. Mas antes eu preciso descer. O Sopro está lá embaixo, nas grutas, e a maré está alta. A maré está PARADA alta.', 'beto');
  await say('Eu consigo baixar. Pouco. Com ajuda. — A maré é educada. Ela só não gosta de grito. Põe a mão aqui, na pedra.', 'beto');
  F.mareBeto4 = true; (F.mare4 = F.mare4 || {}).praiaC = 'baixa'; aplicarMare4(); sfx('rune'); shake(4);
  await say('* Você encosta a mão de baú na pedra da maré, do lado da mão de escama do Beto. A água recua devagar, como lençol puxado. Aparece um caminho de areia molhada até a boca das grutas.', 'n');
  await say('[PODER NOVO: a MARÉ DO BETO. Nas PEDRAS DA MARÉ, sobe ou baixa a água em pontos marcados (abre caminhos, mostra baús). O BETO luta com vocês nas terras de Salgema: MARÉ QUE CURA, REDE D\u2019ÁGUA, CANTO DO FUNDO.]', 'sis');
  await say('E os desenhos? — Esse aqui é o primeiro. Tem mais três na praia, que a maré não levou. Se você achar os quatro... eu te mostro uma coisa. Uma lembrança. Do jeito que a gente fazia.', 'beto');
  F.desenhos4 = (F.desenhos4 || 0) + 1; F.c4m4 = 3; salvar3(); await fadeOut(14);
}
async function coracaoSopro4() {
  const F = G.flags; cena3(t => bgCoracaoSopro4(t), so7([atorEu(96, 196), atorLume3(64, 196), atBeto4(132, 198)])); await fadeIn(14);
  await say('* No fundo das Grutas do Sal, a água abre numa câmara enorme. E dentro dela, encostado no fundo, o SOPRO DO SAL: um bicho do tamanho de uma ilha, de couro azul-acinzentado, com um olho fechado do tamanho de uma porta.', 'n');
  await say('* Ele não respira. O peito parado no meio de uma respiração, há quarenta dias. E cravado no lado dele, um ARPÃO feito de água parada: água que não cai, dura como vidro.', 'n');
  await say('...Alguém fez um arpão de mar. — Quem consegue fazer o mar ficar parado de pé?', 'beto');
  cena3(t => bgCoracaoSopro4(t), so7([atorEu(96, 196), atorLume3(64, 196), atBeto4(132, 198), { x: 214, y: 198, img: t => sereiaArt4(Math.floor(t / 20), '') }])); sfx('blipLow', 200);
  await say('* Do arpão desce uma figura: uma sereia de cabelo verde-escuro, os olhos claros, e no lugar da boca, uma linha reta. Ela segura o arpão como quem segura um bebê.', 'n');
  await say('[A SEREIA CALADA. — Ela é do Sopro. Ela era a voz dele. Alguém calou ela primeiro, e com a voz dela fez o arpão. Ela está PRESA, igual aos prendidos. Ela não quer, mas ela vai lutar.]', 'sis');
  await say('Eu conheço ela. — Era ela que cantava comigo, de noite, quando eu estava sozinho na praia. Eu achava que era o mar. Era ela.', 'beto');
  await say('[Não precisa matar. — Faça ela cansar até a METADE da força, e o Beto canta. É o canto dele que solta. SOPRAR ajuda os presos em volta.]', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['sereiaC4', 'afogadoP4'], seed: 4220, bioma: 'pedreira', ally4: ['beto'], obrigatoria: true, tensao: 30, hora: 600, rende: { sereiaC4: 0.45 }, bgPerda: t => bgCoracaoSopro4(t) });
  cena3(t => bgCoracaoSopro4(t), so7([atorEu(96, 196), atorLume3(64, 196), atBeto4(132, 198), { x: 214, y: 198, img: t => sereiaArt4(Math.floor(t / 20), '') }])); await fadeIn(14);
  await say('* A Sereia Calada cai de joelhos na água rasa. O Beto vai até ela devagar, descalço na pedra molhada, e senta do lado dela.', 'n');
  await say('* E ele canta. Baixinho. Uma canção sem palavras, a mesma que ele cantava sozinho na praia. Primeiro só ele. Depois, muito longe, uma segunda voz, que sai da linha reta no rosto dela e vira boca.', 'n');
  await say('...Obrigada. — Eu cantava para você. Você cantava de volta. Eu achava que ninguém ouvia.', 'n');
  await say('* A sereia solta o arpão. Ele racha. O Sopro do Sal estremece inteiro, a gruta inteira estremece, e ele SOLTA a respiração de quarenta dias de uma vez: um sopro quente que apaga as tochas e levanta o cabelo de todo mundo.', 'n');
  F.c4m4 = 4; for (const k of Object.keys(A3)) if (k.startsWith('cs4')) delete A3[k];
  await say('* Mas o mar lá fora não volta. A sereia olha para o oeste, pela parede da gruta, como quem olha através dela.', 'n');
  await say('Ele vem buscar. O OESTE. — Uma frota sem ninguém dentro, parada no mar, esperando o Sopro morrer para levar a última respiração dele para o Ermo. Ele vem pelo lado de fora do Recife. Só quem mora no Recife sabe passar.', 'n');
  await say('O Recife é dos piratas. — A Capitã Marola. Ela me deu peixe uma vez, quando eu estava sozinho. Ela disse que era para eu não contar para ninguém que ela tinha coração.', 'beto');
  salvar3(); await fadeOut(14);
}
async function piratas4() {
  const F = G.flags; cena3(t => bgPraia4(t, 'tarde'), so7([atorEu(96, 186), atorLume3(64, 186), atBeto4(128, 188), atMarola4(200, 186)])); await fadeIn(14);
  await say('* O Recife é um navio virado em cima das pedras, transformado em casa. Piratas magros em volta de uma fogueira pequena. E na frente, de chapéu e sabre, a Capitã Marola.', 'n');
  await say('Rei-baú. Veio cobrar imposto de gente que come alga? — Fala rápido. A fome deixa a gente com pouca paciência e muita pólvora.', 'marola');
  await say('* Você conta: o Sopro, o arpão, a frota sem ninguém. Ela escuta sem piscar. Quando você termina, ela olha para o mar parado por um tempo comprido.', 'n');
  await say('Eu sei passar por fora do Recife. De olho fechado. — Mas por que eu levaria a Coroa do Baú até lá? O mar parado foi a primeira coisa justa que aconteceu com Salgema: parou pra todo mundo. Até pros ricos.', 'marola');
  await say('[...Ela está com fome, não está com raiva. — E o povo de Salgema tem medo dela. O que você faz com ela é o que a costa inteira vai lembrar.]', 'sis');
  const r = await escolhaD20('* A Capitã Marola e os piratas do Recife.', [
    { curto: 'Chamar para a marinha', txt: '"Vocês conhecem o mar melhor que qualquer um. O reino paga soldo, dá navio e dá comida. Vem ser a marinha do Baú." (Fama e confiança dos Pilares sobem; o tesouro paga. Na batalha, os canhões dela atiram com vocês.)' },
    { curto: 'Prender os piratas', txt: '"Vocês roubaram a costa um ano inteiro. Acabou. Vocês vêm presos, e quem guia o navio é você, de corrente." (A ordem sobe; os Pilares franzem a testa. Antes, a Capitã luta.)' }], 'n');
  if (r.i === 0) {
    F.piratas4 = 'marinha'; aplicaPol4({ tes: -6, fama: 5, pil: 3 }); G.cobres3 = Math.max(0, (G.cobres3 || 0) - 500);
    await say('...Soldo? — Soldo todo mês? Com comida? — Rapaziada, ouviram? A gente virou GOVERNO.', 'marola');
    await say('* Os piratas riem pela primeira vez em semanas. Um chora. A Capitã finge que não vê, e cospe de lado para disfarçar.', 'n');
    await say('Capitã Marola, da Marinha do Reino do Baú. — Feio. Eu gostei. Os meus canhões vão com vocês. E o primeiro peixe que o mar soltar é da Santa.', 'marola');
    await say('[A MARINHA DO RECIFE. Na batalha de navios, os canhões dela acertam todos os inimigos no começo de cada rodada. 500 cobres de soldo adiantado.]', 'sis');
  } else {
    F.piratas4 = 'presos'; aplicaPol4({ ord: 6, pil: -3, fama: 1 });
    await say('Presos. — Então vem me prender, rei-baú. Pirata não entrega o sabre. Pirata PERDE o sabre.', 'marola'); await fadeOut(10);
    await lutaVila3({ inimigos: ['marolaC4', 'pirataR4', 'pirataR4'], seed: 4220, bioma: 'pedreira', costa: true, ally4: ['beto'], obrigatoria: true, tensao: 30, hora: 600, bgPerda: t => bgPraia4(t, 'tarde') });
    cena3(t => bgPraia4(t, 'tarde'), so7([atorEu(96, 186), atorLume3(64, 186), atBeto4(128, 188), atMarola4(200, 186)])); await fadeIn(14);
    await say('* A Capitã Marola entrega o sabre com as duas mãos, do jeito certo, como manda o costume. Os piratas são amarrados. Ela olha você nos olhos o tempo todo.', 'n');
    await say('Eu guio o seu navio. De corrente. — E depois eu volto para a cadeia, e lembro. Pirata lembra.', 'marola');
  }
  F.c4m4 = 5; salvar3(); await fadeOut(14);
}
async function oeste4() {
  const F = G.flags; cena3(t => bgConves4(t), so7([atorEu(96, 186), atorLume3(64, 186), atBeto4(128, 188), atMarola4(176, 186)])); await fadeIn(14);
  await say('* O navio do reino sai da Capitania com a Capitã Marola ao leme' + (F.piratas4 === 'presos' ? ', de corrente no pé,' : ', e a frota pirata atrás,') + ' contornando o Recife por fora, por um caminho de pedra que só ela vê.', 'n');
  await say('* E então, no oeste, a frota. Trinta navios antigos, de velas rasgadas, parados no mar parado. Sem vento, sem gente no leme. Em cima da água, de pé, um capitão de tricórnio feito de mar que não cai.', 'n');
  await say('[O OESTE PARADO. — O quarto. Leste, Norte, o do Vau, e agora o do mar. Eles não falam. Eles só esperam o mundo parar inteiro.]', 'sis');
  await say('Eu ouço ele. — Ele não tem voz. Ele tem... silêncio com forma. Ele quer o último fôlego do Sopro. Para guardar. Igual a você guarda, baú. Só que para sempre, e sozinho.', 'beto');
  await say('[O CONVÉS ADERNA a cada 3 rodadas: quem não estiver COLADO num MASTRO escorrega e bate na amurada. Eu aviso uma rodada antes.' + (F.piratas4 === 'marinha' ? ' Os canhões da Marinha do Recife atiram em todos eles no começo de cada rodada.' : '') + ']', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['oesteParado4', 'marujoP4', 'marujoP4'], seed: 4220, bioma: 'pedreira', costa: true, conves4: true, ally4: ['beto'], obrigatoria: true, tensao: 30, hora: 600, bgPerda: t => bgConves4(t) });
  cena3(t => bgConves4(t), so7([atorEu(96, 186), atorLume3(64, 186), atBeto4(128, 188)])); await fadeIn(14);
  await say('* O Oeste Parado se desfaz como uma onda que finalmente quebra: de uma vez, com barulho, com espuma. A água dele cai no mar, e o mar RECEBE.', 'n');
  await say('* Os trinta navios afundam devagar, sem ninguém dentro, como quem vai dormir.', 'n');
  await say('* E o mar continua liso. Calado. O Beto vai até a amurada, olha a água, e respira fundo.', 'n');
  await say('Ele esqueceu a música. — Quarenta dias sem cantar. Ele não lembra como começa.', 'beto');
  await say('Então começa você. — Você sempre soube começar baixinho.', 'lume');
  await say('* O Beto, que nunca falava alto, que lia para dentro, que chorava sem barulho, abre a boca no meio do mar e CANTA. Alto. A voz mais alta que ele já teve.', 'n');
  await say('"Volta, maré, que eu guardei teu lugar; / volta, que a areia ainda lembra o teu nome; / quem cala um ano aprende a escutar, / quem escuta um ano aprende a chamar."', 'beto');
  await say('* E o mar responde. Uma onda, longe. Depois outra. Depois o barulho inteiro de uma vez: espuma, gaivota, vento salgado, o casco batendo. O MAR CANTA. E canta a música do Beto, de volta, mais alto que ele.', 'n');
  F.c4m4 = 6; salvar3(); await fadeOut(20);
  // a Santa dorme
  cena3(t => bgSalgema6(t, 'noite'), so7([atorEu(96, 178), atorLume3(126, 174), atBeto4(60, 180), atSanta4(186, 180)])); await fadeIn(16);
  await say('* Em Salgema, a cidade inteira está no cais, olhando o mar se mexer. Os barcos de pesca boiando de novo. As salinas enchendo. Crianças correndo atrás da espuma.', 'n');
  await say('* No Santuário, a Irmã Celeste está sentada na escada, com os pés de sal na água que voltou. O Beto senta do lado dela. Canta baixinho. Ela dorme no meio da primeira estrofe, com a cabeça no ombro dele.', 'n');
  await say('[...O Beto fica. — Ele é de Salgema agora. Ele é o menino do mar da Santa. Mas ele é seu também. Igual ao Caio, igual ao Duda.]', 'sis');
  await fadeOut(16);
  await pedido4cena();
}
// ---------- O PEDIDO ----------
async function pedido4cena() {
  const F = G.flags, tampa = nomeTampa4(); G.humano3 = true;
  cena3(t => bgPraia4(t, 'tarde'), so7([atorEu(118, 186), atorLume3(82, 186)])); await fadeIn(20);
  await say('* No dia seguinte, a Praia do Caderno. Pôr do sol. O mar cantando baixinho, indo e vindo, como quem respira dormindo.', 'n');
  await say('* Você e a Lume andam descalços na areia molhada. Sem plano. Pela primeira vez em quatro capítulos de planos, você não tem plano nenhum.', 'n');
  await say('Você ficou quieto o dia inteiro. — Quieto de baú. Não quieto de gente.', 'lume');
  await say('* Atrás de vocês, alguma coisa pula na areia. ' + tampa + ', a porta-joias, que engoliu a caixinha do anel na festa de um ano e não devolveu por nada, nem com cócegas, nem com promessa, nem com ameaça do Caio.', 'n');
  await say('* Ela para na sua frente. Abre a tampinha sozinha. E lá dentro, na almofadinha de veludo, a caixinha.', 'n');
  await say('[...Ela estava esperando. — Ela é um porta-joias, ela sabe a hora de uma joia. Não era na festa. Não era na frente de todo mundo. Era aqui.]', 'sis');
  await say('* A Lume vê. Ela põe as duas mãos na boca. As chamas do cabelo dela ficam pequenas e azuis, do jeito que ficam quando ela está com medo de uma coisa boa.', 'n');
  const r = await choose('* Você pega a caixinha. O sol encosta no mar. O que você diz?', ['"Eu guardo tudo. Deixa eu guardar você também."', '"Eu era o cara que perdia o ônibus. Não quero perder você."', '"Casa comigo. — Eu não ensaiei. Eu ensaiei quatro capítulos e esqueci tudo."'], 'me', 0);
  await say(['Eu guardo tudo. As coisas de todo mundo, os mortos da Urna, um dragão, um reino inteiro. — Deixa eu guardar você também. Não dentro. Do lado.', 'Eu era o cara que perdia o ônibus. Que chegava atrasado em tudo. Eu morri atrasado. — Eu não quero perder você. Eu quero chegar cedo, pela primeira vez, todo dia, do seu lado.', 'Casa comigo. — Eu não ensaiei. Mentira. Eu ensaiei quatro capítulos inteiros e agora esqueci tudo. Casa comigo. É só isso que eu lembro.'][r], 'me');
  await say('* E nesse instante o sol afunda no mar. A última luz some. E você, sem querer, volta a ser baú, no meio do pedido, com a caixinha em cima da tampa.', 'n');
  G.humano3 = false; cena3(t => bgPraia4(t, 'noite'), so7([atorEu(118, 186), atorLume3(82, 186)]));
  await say('[...Não. — Não agora. NÃO AGORA. Tudo bem. Tudo bem. Ela já viu. Ela sabe.]', 'sis');
  await say('* A Lume ri. Um riso molhado, que vira choro, que vira riso de novo. Ela se ajoelha na areia, na frente da sua tampa, e pega a caixinha.', 'n');
  await say('Sim. — Sim para o de gente. Sim para o de baú. Eu disse sim para os dois. Eu sempre ia dizer sim para os dois.', 'lume');
  await say('* Ela põe o anel no dedo sozinha. Depois encosta a testa na sua tampa, do jeito que só ela faz, e fica ali. O mar canta. ' + tampa + ' fecha a tampinha, satisfeita, e dorme na areia.', 'n');
  await say('[Noivos. — Eu registrei. Com a letra mais bonita que eu tenho. Em vermelho, não: em dourado.]', 'sis');
  F.noivos4 = true; aplicaPol4({ fama: 4 }); salvar3();
  await say('* Lá em cima, no alto das dunas, sem ninguém ver, o Beto desenha na areia: um baú com dentes e, do lado, uma moça de cabelo de fogo. E entre os dois, pela primeira vez em todos os desenhos dele, um coração.', 'n');
  await fadeOut(30);
  V.scene = 'card3'; await cartao3(['Fim do Capítulo 4', '', 'Próximo:', 'Os Reis Repetidos'], { n: 220 });
  irPara4('salgemaP', 26, 21); G.humano3 = true;
}

// ---------- mapa do mundo e viagem rápida ----------
EVT4.push(async () => { const M = MUNDO4.find(m => m.id === 'salgema'); if (M && !M.g) { M.g = 'salgema4'; M.d = () => 'A costa do sal: o porto no morro, a Praia do Caderno, as Grutas do Sal e o Recife. O navio do reino sai do Porto do Rio.'; }
  for (const m of ['salgemaP', 'praiaC', 'grutasS', 'recife']) if (!VAO_ORDEM4.includes(m)) VAO_ORDEM4.push(m); });
{ const _dv44 = destinosVao4; destinosVao4 = function () { return _dv44.apply(this, arguments).map(o => grupoDe4(o.m) === 'salgema4' ? Object.assign(o, { d: 'Salgema, no mar.' }) : o); }; }
