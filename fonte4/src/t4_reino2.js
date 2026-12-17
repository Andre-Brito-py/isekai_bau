// ================= T4: O REINO CRESCE — as Vilas, a Fronteira Leste e o Vão de Baixo =================
// Pedido do usuário: "continue nas áreas do reino do baú a serem exploradas". Três mapas novos no grupo do reino:
//  AS VILAS DO REINO (portão norte da Capital): Vila do Moinho (o moinho PAROU: o vento não sopra lá há três dias; o Círculo
//    de Calmaria das Vilas: o Espantalho Parado), Pedreira Velha (a pedra da muralha; a fala muda com a Audiência do Cap. 1),
//    Brejo das Rãs (palafitas, a Vó Iara). Patrulhas: javalis prendidos, sapos-gigantes, desertores.
//  A FRONTEIRA LESTE (leste das Vilas): o Forte, o Pedágio (escolha política), o Pouso do Viajante, contrabando, o Círculo de
//    Calmaria da Fronteira (o Cavaleiro Parado), a estrada da Coroa (fechada por enquanto).
//  O VÃO DE BAIXO (alçapão perto do Grêmio): túneis da gente de antes da Coroa, runas, sombras, o Guardião do Vão; um canto
//    ESCURO que só a BRASA DA URNA (Cap. 3) ilumina; a porta selada para o andar de baixo (abre nos próximos atos).
GRUPO12.reino4.push('vilas', 'fronteira', 'vaoBaixo');
TEMA12.vilas = { base: ';', cor: { ';': '#5a9a4a', 't': '#a08060', 'h': '#6a4a2a', '~': '#3a6a8a', '.': '#8a6a42', 'r': '#6a6a6a', 'X': '#3a3440', ',': '#9a94a2', 'T': '#2a5a2a' } };
TEMA12.vao = { base: 'v', cor: { 'v': '#4a4458', 'r': '#22202c', 'X': '#1a1820' } };
const T4TEMAS = ['neve', 'gelo', 'vilas', 'vao', 'forja'];
const ehT4m = d => !!(d && G.flags && G.flags.t4 && (ehReino4(d) || T4TEMAS.includes(d.tema)));
{ const _ch4v = chao12; chao12 = function (d) {
  if (!d || !['vilas', 'vao'].includes(d.tema)) return _ch4v.apply(this, arguments);
  const k = 'chao12' + d.nm; if (A3[k]) return A3[k]; const c = _ch4v.apply(this, arguments), g = c.getContext('2d'), T = temaDe12(d), R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  for (let y = 0; y < d.h; y++) for (let x = 0; x < d.w; x++) { const ch = tile12(d, x, y), X = x * 16, Y = y * 16, hsh = (x * 73 + y * 151) % 97, C = ramp(T.cor[ch] || T.cor[T.base]);
    if (ch === 'h') { R(X, Y, 16, 16, C[2]); for (let i = 0; i < 4; i++) { R(X + 1 + i * 4, Y + 5, 2, 6, '#5aa040'); if (hash(x, y, i) % 2) R(X + 1 + i * 4, Y + 3, 2, 2, '#e8c040'); } }
    else if (ch === 't') { R(X, Y, 16, 16, C[2]); for (let i = 0; i < 4; i++) R(X + (hsh * (i + 2)) % 14, Y + (hsh * (i + 5)) % 14, 2, 1, i % 2 ? C[1] : C[3]); }
    else if (ch === 'v') { R(X, Y, 16, 16, C[2]); R(X, Y, 16, 1, C[1]); R(X, Y, 1, 16, C[1]); if (hsh % 7 === 0) R(X + 5, Y + 6, 5, 1, '#7a6aa0'); }
    else if (ch === 'r' && d.tema === 'vao') { R(X, Y, 16, 16, C[1]); if (tile12(d, x, y + 1) === 'v') { R(X, Y + 11, 16, 5, C[0]); R(X, Y + 10, 16, 1, '#5a5070'); } }
    else if (ch === 'r') { R(X, Y, 16, 16, C[2]); R(X + (hsh % 9), Y + (hsh % 7), 5, 3, C[3]); R(X + ((hsh * 3) % 11), Y + 9, 4, 2, C[1]); }
    else if (ch === '.') { R(X, Y, 16, 16, C[2]); for (let j = 0; j < 4; j++) R(X, Y + j * 4 + 3, 16, 1, C[1]); }
  }
  return A3[k] = c; }; }
Object.assign(COR_PRED12, { moinho: ['#8a3a2a', '#e0d0b0'], palafita: ['#6a5a3a', '#a8885a'], forte: ['#4a4a52', '#9a9aa2'], pedagio: ['#6a3a2a', '#c8b898'], portaoAnao: ['#3a2a26', '#5a4a44'], salaoMartelo: ['#3a2a26', '#6a5040'] });
{ const _pa4v = predioArt12; predioArt12 = function (p, noite) {
  if (!['moinho', 'palafita', 'forte', 'pedagio', 'portaoAnao', 'salaoMartelo'].includes(p.e)) return _pa4v.apply(this, arguments);
  const base0 = ['portaoAnao', 'salaoMartelo'].includes(p.e) ? Object.assign({}, p, { e: p.e === 'portaoAnao' ? 'oficinaAnao' : 'forjaMae' }) : p;
  const k = 'pr4v' + p.e + p.x + 'x' + p.y + (noite ? 'N' : '') + (p.e === 'moinho' ? (G.flags.moinho4 ? 'g' : 's') : ''); if (A3[k] && p.e !== 'moinho') return A3[k];
  const base = _pa4v.call(this, base0, noite), ex = p.e === 'moinho' ? 30 : p.e === 'forte' ? 12 : 0, c = mk(base.width, base.height + ex), g = c.getContext('2d'); g.drawImage(base, 0, ex);
  const W0 = c.width, H0 = c.height, R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  if (p.e === 'moinho') { const cx = W0 / 2, cy = 22, a = G.flags.moinho4 ? FRAME / 30 : 0.4; g.strokeStyle = '#5a3a1a'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { const b = a + i * Math.PI / 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(b) * 22, cy + Math.sin(b) * 22); g.stroke(); g.fillStyle = '#e8e0c8'; g.save(); g.translate(cx, cy); g.rotate(b); g.fillRect(6, 1, 15, 5); g.restore(); } g.lineWidth = 1; R(cx - 2, cy - 2, 4, 4, '#3a2a1a'); return c; }
  if (p.e === 'palafita') { for (let i = 0; i < 4; i++) R(4 + i * (W0 - 12) / 3, H0 - 8, 3, 8, '#5a3a1a'); }
  if (p.e === 'forte') { for (let x = 0; x < W0; x += 10) R(x, 0, 6, 12, '#5a5a62'); R(W0 / 2 - 1, -0, 2, 12, '#3a2a1a'); const B = corBand4(); R(W0 / 2 + 1, 0, 12, 7, B[0]); R(W0 / 2 + 4, 2, 5, 3, B[1]); }
  if (p.e === 'pedagio') { R(W0 - 4, H0 - 30, 3, 30, '#5a3a1a'); R(W0, H0 - 28, 0, 0, '#000'); }
  if (p.e === 'portaoAnao') { R(W0 / 2 - 20, H0 - 40, 40, 40, '#1a0e0a'); for (let i = 0; i < 5; i++) R(W0 / 2 - 18 + i * 9, H0 - 40, 3, 40, '#6a5a4a'); }
  if (p.e === 'salaoMartelo') { R(W0 / 2 - 6, 6, 12, 22, '#8a8a96'); R(W0 / 2 - 14, 6, 28, 8, '#9a9aa6'); }
  return A3[k] = c; }; }
{ const _dc4v = decoArt12; decoArt12 = function (o, t, noite) {
  const k = 'dc4v' + o.k + (o.w || 1) + (noite ? 'N' : ''), P = (w, h) => { const c = mk(w, h); return [c, c.getContext('2d')]; };
  switch (o.k) {
    case 'pedrasCorte': { if (A3[k]) return A3[k]; const [c, g] = P(48, 30); for (let i = 0; i < 3; i++) { g.fillStyle = ['#9a9aa2', '#8a8a92', '#aaaab2'][i]; g.fillRect(2 + i * 15, 10 + (i % 2) * 6, 13, 12); g.fillStyle = '#6a6a72'; g.fillRect(2 + i * 15, 21 + (i % 2) * 6, 13, 2); } return A3[k] = c; }
    case 'alcapao': { if (A3[k]) return A3[k]; const [c, g] = P(16, 12); g.fillStyle = '#4a4a52'; g.fillRect(0, 2, 16, 10); g.fillStyle = '#2a2a32'; g.fillRect(2, 4, 12, 6); g.fillStyle = '#8a7a5a'; g.fillRect(6, 6, 4, 2); return A3[k] = c; }
    case 'runaVao': { const [c, g] = P(16, 22); g.fillStyle = '#3a3448'; g.fillRect(3, 4, 10, 18); g.fillStyle = `rgba(170,140,255,${0.5 + Math.sin(t / 20 + o.x) * 0.3})`; g.fillRect(6, 8, 4, 2); g.fillRect(7, 10, 2, 6); g.fillRect(5, 14, 6, 1); return c; }
    case 'portaSelada': { if (A3[k]) return A3[k]; const [c, g] = P(64, 40); g.fillStyle = '#2a2638'; g.fillRect(4, 0, 56, 40); g.strokeStyle = '#8a70d0'; g.beginPath(); g.arc(32, 20, 12, 0, 7); g.stroke(); g.beginPath(); g.moveTo(32, 8); g.lineTo(32, 32); g.moveTo(20, 20); g.lineTo(44, 20); g.stroke(); return A3[k] = c; }
    case 'escuro': return null;
    case 'elevador': { const [c, g] = P(48, 60), y = 30 + Math.round(Math.sin(t / 60) * 2); g.fillStyle = '#3a3a42'; g.fillRect(4, 0, 2, 60); g.fillRect(42, 0, 2, 60); g.strokeStyle = '#8a8a96'; g.beginPath(); g.moveTo(24, 0); g.lineTo(24, y - 16); g.stroke(); g.fillStyle = '#5a4a3a'; g.fillRect(8, y - 16, 32, 26); g.strokeStyle = '#2a2026'; for (let x = 10; x < 40; x += 5) { g.beginPath(); g.moveTo(x, y - 16); g.lineTo(x, y + 10); g.stroke(); } g.fillStyle = '#ffb040'; g.fillRect(22, y - 12, 4, 3); return c; }
  }
  return _dc4v.apply(this, arguments); }; }
// o Vão de Baixo é escuro: só a luz em volta do baú (e das runas); o canto escuro só com a Brasa da Urna
{ const _dp4v = depois12; depois12 = function (cx, cy, t, npcs) {
  const d = CID12.d;
  if (d && d.tema === 'vao' && CID12.P) { const E = REINO4.escV || (REINO4.escV = mk(W, H)); if (E.width !== W || E.height !== H) { E.width = W; E.height = H; } const x = E.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
    x.fillStyle = 'rgba(6,4,14,0.78)'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'destination-out';
    const furo = (wx, wy, r, k) => { const sx = wx - cx, sy = wy - cy; const gr = x.createRadialGradient(sx, sy, 0, sx, sy, r); gr.addColorStop(0, `rgba(0,0,0,${k})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.beginPath(); x.arc(sx, sy, r, 0, 7); x.fill(); };
    const brasa = !!G.flags.brasa4, esc = d.deco.find(o => o.k === 'escuro'), noEscuro = esc && CID12.P.x / 16 >= esc.x && CID12.P.x / 16 < esc.x + esc.w && CID12.P.y / 16 >= esc.y && CID12.P.y / 16 < esc.y + esc.h;
    furo(CID12.P.x, CID12.P.y - 8, noEscuro && !brasa ? 16 : brasa ? 80 : 58, 0.95);
    for (const o of d.deco) if (o.k === 'runaVao' || o.k === 'portaSelada' || o.k === 'marco') furo(o.x * 16 + 8, o.y * 16, 34, 0.7);
    x.globalCompositeOperation = 'source-over'; bx.drawImage(E, 0, 0); if (brasa) luz3(CID12.P.x - cx, CID12.P.y - cy - 10, 50, '#ff9a40', 0.18); }
  return _dp4v.apply(this, arguments); }; }

COND4.despVilas4 = () => !!G.flags.despVilas4;
// ---------- gente e falas ----------
Object.assign(FALA12, {
  benta4: () => [G.flags.moinho4 ? '* Dona Benta: "O moinho voltou! Ventou de manhã, de repente, como quem lembra. Toma um pão. Toma dois."' : '* Dona Benta, de mãos na cintura: "Três dias sem vento. Nem uma folha mexe. O moinho parou no meio da volta. No meio do mato tem um círculo onde a neblina não sai do lugar. Eu não chego perto."'],
  vilas4: () => ['* "Aqui é longe da Capital, mas o bonde vai chegar. O Seu Osvaldo prometeu. Ele promete muito."', '* "Quem nasce na Vila do Moinho já nasce com farinha no cabelo."'],
  capataz4: () => [G.flags.muralha4 ? '* O capataz da Pedreira: "Pedra pra muralha, dia e noite. As casas da vila ficam pra depois. O povo resmunga, mas resmunga atrás de muro."' : G.flags.casas4 ? '* O capataz da Pedreira: "Pedra pra casa nova! Três telhados novos essa semana. A muralha que espere, ela é de pedra, tem paciência."' : '* O capataz: "Metade pra muralha, metade pras casas. Ninguém tá feliz, então tá certo."'],
  iara4: () => [G.flags.ra4 ? '* Vó Iara: "As rãs voltaram a cantar. Eu durmo melhor com barulho. Silêncio é coisa de quem foi embora."' : '* Vó Iara, pescando de cócoras: "As rãs pararam de cantar ao mesmo tempo, menino. Ao mesmo tempo. Bicho não combina nada. Alguém combinou por elas."'],
  capitao4: () => ['* O capitão da Fronteira, de barba por fazer: "Desertores da Coroa no mato, contrabandista no rio, e a outra metade da Coroa mandando carta toda semana dizendo que a fronteira é deles. A gente dorme de bota."'],
  cobrador4: () => [G.flags.pedagio4 ? '* O cobrador: "O pedágio está como o senhor mandou. Uns pagam sorrindo, outros pagam xingando. Pagar, todos pagam."' : '* O cobrador do pedágio, com um livro grosso: "Os mercadores da Coroa passam aqui pra vender no reino. O senhor decide quanto eles pagam."'],
  mascate4: () => ['* Um mascate no Pouso: "Vim da Coroa vender agulha. Vou voltar vendendo lampião de pedra-luz. Lá do outro lado vale o triplo. Não conta pro fiscal."']
});
Object.assign(FALA_BAL13, { fazendeira: ['Ai, ai.', 'Bom dia!'] });
// ---------- inimigos do reino ----------
const tint4 = (c, cor, a = 0.35) => { if (!c) return c; const k = c; let m = (TINT4.get(k) || {})[cor]; if (m) return m; m = mk(c.width, c.height); const g = m.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a; g.fillStyle = cor; g.fillRect(0, 0, c.width, c.height); m._esq = c._esq; const o = TINT4.get(k) || {}; o[cor] = m; TINT4.set(k, o); return m; };
const TINT4 = new WeakMap();
function sombraArt4(f, s) { const k = 'sombraV4' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(30, 40), b = f % 2, S = ramp('#3a2a5a');
  P.ball(15, 22, 11, 14, S, { amb: 0.3 }); P.ball(15, 10, 7, 7, S); P.rect(10, 9, 3, 2, '#c8a8ff'); P.rect(17, 9, 3, 2, '#c8a8ff'); for (let i = 0; i < 4; i++) P.rect(5 + i * 6, 34 - (i % 2) * 2 + b, 3, 6, S[1]); return A3[k] = P.outline().canvas(); }
function espantalhoArt4(f, s) { const k = 'esp4' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(40, 56), b = f % 2;
  P.rect(19, 18, 3, 38, '#6a4a2a'); P.rect(4, 24, 32, 3, '#6a4a2a'); P.ball(20, 32, 9, 12, ramp('#8a6a3a')); P.ball(20, 12, 7, 7, ramp('#d8c080')); P.rect(9, 2, 22, 4, '#5a3a1a'); P.rect(14, 0, 12, 4, '#5a3a1a');
  P.rect(16, 11, 2, 2, '#f0f4ff'); P.rect(22, 11, 2, 2, '#f0f4ff'); P.rect(17, 16, 6, 1, '#3a2a1a'); for (let i = 0; i < 6; i++) P.rect(3 + i * 6, 26 + b, 1, 5, '#d8c080'); for (let i = 0; i < 6; i++) P.p((i * 11 + 3) % 38, (i * 7 + 4) % 50, '#e8f4ff'); return A3[k] = P.outline().canvas(); }
Object.assign(INIM3, {
  javaliP4: { nome: 'Javali Prendido', prendido4: true, mhp: 6000, atkF: 3500, atkM: 900, defF: 60, defM: 40, vel: 13, ten: 24, des: 10, ps: 5, ia: 'cao', spr: (t, s) => tint4(javaliArt(Math.floor(t / 12), s), '#c8d8f0', 0.45), xp: 280 },
  sapoG4: { nome: 'Sapo-Gigante do Brejo', mhp: 8500, atkF: 3100, atkM: 2400, defF: 55, defM: 55, vel: 11, ten: 30, des: 12, ps: 4, ia: 'cao', cap: true, spr: (t, s) => sapoArt(Math.floor(t / 16), s), xp: 330 },
  desertor4: { nome: 'Desertor da Coroa', mhp: 8000, atkF: 4200, atkM: 1000, defF: 70, defM: 45, vel: 13, ten: 26, des: 16, ps: 4, ia: 'cao', spr: (t, s) => lanceiroArt7(Math.floor(t / 20), s), xp: 320 },
  besteiroD4: { nome: 'Besteiro Desertor', mhp: 6200, atkF: 4400, atkM: 900, defF: 45, defM: 40, vel: 14, ten: 18, des: 20, ps: 4, ia: 'longe', alcance: 5, spr: (t, s) => besteiroArt(Math.floor(t / 20), s), xp: 300 },
  sombraV4: { nome: 'Sombra do Vão', mhp: 7600, atkF: 3000, atkM: 4500, defF: 40, defM: 80, vel: 16, ten: 30, des: 18, ps: 5, ia: 'longe', alcance: 4, mago: { cor: '#a88aff', sig: 'Vão', sin: 'Sombra' }, spr: (t, s) => sombraArt4(Math.floor(t / 14), s), xp: 360 },
  guardiaoV4: { nome: 'O Guardião do Vão', chefe: true, mhp: 21500, atkF: 3400, atkM: 2850, defF: 90, defM: 80, vel: 10, ten: 70, des: 12, ps: 3, ia: 'cao', spr: (t, s) => tint4(sentinelaArt(Math.floor(t / 26), s), '#6a50b0', 0.4), xp: 3500 },
  espantalhoP4: { nome: 'O Espantalho Parado', chefe: true, prendido4: true, mhp: 7000, atkF: 2150, atkM: 1700, defF: 60, defM: 60, vel: 12, ten: 50, des: 14, ps: 3, ia: 'cao', spr: (t, s) => espantalhoArt4(Math.floor(t / 24), s), xp: 2400 },
  cavaleiroP4: { nome: 'O Cavaleiro Parado', chefe: true, prendido4: true, mhp: 7000, atkF: 2150, atkM: 1000, defF: 90, defM: 60, vel: 13, ten: 60, des: 16, ps: 4, ia: 'cao', spr: (t, s) => tint4(lanceiroArt7(Math.floor(t / 24), s), '#c8d8f0', 0.5), xp: 2600 }
});
Object.assign(RES3, { javaliP4: { geada: 30 }, sapoG4: { faisca: -30, geada: -20, seiva: 30 }, desertor4: {}, besteiroD4: {}, sombraV4: { vao: 60, luz: -50, brasa: -20 }, guardiaoV4: { fisico: 20, faisca: -40, vao: 40 }, espantalhoP4: { brasa: -50, seiva: 30 }, cavaleiroP4: { fisico: 20, geada: 30, faisca: -30 } });
Object.assign(ESC3, { javaliP4: 3, sapoG4: 3, desertor4: 4, besteiroD4: 2, sombraV4: 3, guardiaoV4: 10, espantalhoP4: 6, cavaleiroP4: 8 });
Object.assign(FRAQ_FIS3, { javaliP4: ['corte'], sapoG4: ['mordida'], desertor4: ['mordida'], besteiroD4: ['corte'], sombraV4: ['mordida'], guardiaoV4: ['mordida'], espantalhoP4: ['corte'], cavaleiroP4: ['mordida'] });
Object.assign(XP3, { javaliP4: 280, sapoG4: 330, desertor4: 320, besteiroD4: 300, sombraV4: 360, guardiaoV4: 3500, espantalhoP4: 2400, cavaleiroP4: 2600 });
Object.assign(COBRE3, { javaliP4: 0, sapoG4: 10, desertor4: 60, besteiroD4: 50, sombraV4: 0, guardiaoV4: 300, espantalhoP4: 0, cavaleiroP4: 0 });
MOVES3.javaliP4 = [{ nm: 'Investida Parada', alc: [1, 3], reta: true, pow: 1.1, def: { k: 'desvio' }, st: ['caido', 1, 40], p: 3 }, { nm: 'Presa', alc: [1, 1], pow: 0.9, def: { k: 'anel' }, p: 2 }];
MOVES3.sapoG4 = [{ nm: 'Língua', alc: [1, 3], reta: true, pow: 0.8, def: { k: 'agarrao' }, puxa: true, p: 2, rec: 2 }, { nm: 'Barrigada', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, st: ['molhado', 2, 70], p: 3 }, { nm: 'Coaxo do Brejo', pag: 'Seiva + Água', alc: [1, 4], pow: 0.7, largo: true, tipo: 'seiva', def: { k: 'desvio' }, st: ['lento', 1, 50], p: 2, rec: 3 }];
MOVES3.desertor4 = [{ nm: 'Lança da Coroa', alc: [1, 2], reta: true, pow: 1.0, def: { k: 'anel' }, p: 3 }, { nm: 'Golpe Sujo', alc: [1, 1], pow: 0.8, def: { k: 'seq', n: 4 }, st: ['tonto', 1, 40], p: 2, rec: 2 }];
MOVES3.besteiroD4 = [{ nm: 'Virote', alc: [2, 5], pow: 1.0, def: { k: 'desvio' }, p: 3 }, { nm: 'Virote Farpado', alc: [2, 5], pow: 0.8, def: { k: 'desvio' }, st: ['enraizado', 1, 50], p: 2, rec: 2 }];
MOVES3.sombraV4 = [{ nm: 'Toque Frio', alc: [1, 1], pow: 0.9, tipo: 'sombra', def: { k: 'anel' }, p: 3 }, { nm: 'Dobra Pequena', pag: 'Vão + Sombra', alc: [1, 4], pow: 0.9, tipo: 'vao', def: { k: 'desvio' }, st: ['azar', 1, 50], p: 2, rec: 2 }];
MOVES3.guardiaoV4 = [{ nm: 'Punho de Bronze', alc: [1, 1], pow: 1.2, def: { k: 'anel' }, st: ['caido', 1, 40], p: 3 }, { nm: 'Runa que Pesa', pag: 'Vão + Peso', alc: [1, 4], pow: 0.9, largo: true, tipo: 'vao', def: { k: 'desvio' }, st: ['lento', 2, 60], p: 2, rec: 2 }, { nm: 'A Hora Certa', alc: [1, 2], pow: 1.8, def: { k: 'anel' }, prep: true, p: 1, rec: 4 }];
MOVES3.espantalhoP4 = [{ nm: 'Braço de Pau', alc: [1, 2], pow: 1.1, def: { k: 'anel' }, p: 3 }, { nm: 'Palha ao Vento Parado', alc: [1, 3], pow: 0.8, largo: true, def: { k: 'desvio' }, st: ['azar', 1, 60], p: 2, rec: 2 }, { nm: 'O Corvo Não Vem', alc: [1, 2], pow: 1.6, def: { k: 'anel' }, prep: true, p: 1, rec: 3 }];
MOVES3.cavaleiroP4 = [{ nm: 'Carga Parada', alc: [2, 4], reta: true, pow: 1.2, def: { k: 'desvio' }, st: ['caido', 1, 50], p: 3 }, { nm: 'Escudo e Espada', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 3 }, { nm: 'Juramento', alc: [1, 1], pow: 1.8, def: { k: 'anel' }, prep: true, p: 1, rec: 3 }];
Object.assign(LUTA4, {
  javalis: { nm: 'Javalis Prendidos', inimigos: ['javaliP4', 'javaliP4', 'javaliP4'], bioma: 'clareira', seed: 4301 },
  sapos: { nm: 'Sapos-Gigantes', inimigos: ['sapoG4', 'sapoG4'], bioma: 'clareira', seed: 4302 },
  desertores: { nm: 'Desertores da Coroa', inimigos: ['desertor4', 'desertor4', 'besteiroD4'], bioma: 'estrada', seed: 4303 },
  desertores2: { nm: 'Desertores da Coroa', inimigos: ['desertor4', 'besteiroD4', 'besteiroD4'], bioma: 'estrada', seed: 4311 },
  besteiros: { nm: 'Besteiros Desertores', inimigos: ['besteiroD4', 'besteiroD4', 'desertor4'], bioma: 'bosque', seed: 4312 },
  lobosF: { nm: 'Lobos Prendidos', inimigos: ['loboP4', 'loboP4', 'loboP4'], bioma: 'clareira', seed: 4313 },
  sombras: { nm: 'Sombras do Vão', inimigos: ['sombraV4', 'sombraV4'], bioma: 'pedreira', seed: 4321 },
  sombras2: { nm: 'Sombras do Vão', inimigos: ['sombraV4', 'sombraV4', 'sombraV4'], bioma: 'pedreira', seed: 4322 },
  guardiao: { nm: 'O Guardião do Vão', inimigos: ['guardiaoV4', 'sombraV4'], bioma: 'pedreira', seed: 4323 }
});
// ---------- lugares do reino novo ----------
{ const _or4 = opsRegiao4; opsRegiao4 = function (grupo) { const L = _or4.apply(this, arguments);
  for (const k of ['vao', 'vaoFundo', 'moinho', 'pedreira', 'brejo', 'forte', 'pedagio', 'pouso', 'coroaEstrada', 'circulo2', 'circulo3']) L.push({ k, label: ({ vao: 'O alçapão (o Vão de Baixo)', vaoFundo: 'A porta selada', moinho: 'O Moinho', pedreira: 'A Pedreira Velha', brejo: 'A palafita da Vó Iara', forte: 'O Forte', pedagio: 'O Pedágio', pouso: 'Pouso do Viajante', coroaEstrada: 'A estrada da Coroa', circulo2: 'O Círculo de Calmaria das Vilas', circulo3: 'O Círculo de Calmaria da Fronteira' })[k], d: '' });
  return L; }; }
{ const _ur4 = usarRegiao4; usarRegiao4 = async function (k) {
  const F = G.flags;
  switch (k) {
    case 'vao': { const q = await choose('* Um alçapão de pedra, com a tampa gravada. Embaixo, uma escada que desce para o escuro e um cheiro de Vão.', ['Descer', 'Agora não'], 'n'); if (q === 0) { await fadeOut(12); irPara4('vaoBaixo', 28, 36); } return true; }
    case 'vaoFundo': await say('* Uma porta redonda de pedra escura, com uma runa em cruz. Ela não abre. Mas ela RESPIRA. Bem devagar. [Um andar mais fundo. Ainda não é hora.]'); return true;
    case 'moinho': await say(pick4(FALA12.benta4())); return true;
    case 'pedreira': await say(pick4(FALA12.capataz4())); return true;
    case 'brejo': if (!F.iara4) { F.iara4 = true; const I = itens3(); I.tinta = (I.tinta || 0) + 2; await say('* A Vó Iara te dá duas garrafinhas de tinta azul "de rã" (é de anil). "Para quando faltar cor. Hoje falta."'); } else await say(pick4(FALA12.iara4())); return true;
    case 'forte': { await say(pick4(FALA12.capitao4())); const n = ['desertores', 'desertores2', 'besteiros'].filter(q => { const npc = Object.values(CIDADES12).flatMap(D => D.npcs || []).find(x => x.luta === q); return npc && F['venc4_' + npc.id]; }).length; const pago = F.recompensa4 || 0; if (n > pago) { G.cobres3 = (G.cobres3 || 0) + (n - pago) * 150; F.recompensa4 = n; sfx('item'); await say('* O capitão conta os desertores que você trouxe de volta, vivos e envergonhados. "Recompensa do Forte." (+' + (n - pago) * 150 + ' cobres)'); } return true; }
    case 'pedagio': if (F.pedagio4) { await say(pick4(FALA12.cobrador4())); return true; }
      await pedido4('O Pedágio da Fronteira: os mercadores da Coroa passam por aqui.', 'n', '* O cobrador: "Quanto eles pagam, majestade?"', [
        { curto: 'Pedágio alto', txt: 'Vinte por cento. A Coroa cobrou do vale por anos.', pol: { tes: 10, fama: -2, pil: -3 }, flag: { pedagio4: 'alto' }, depois: '* "A outra metade da Coroa vai adorar isso." O capitão diz isso sem rir.' },
        { curto: 'Pedágio justo', txt: 'Cinco por cento, igual para todo mundo.', pol: { tes: 4, ord: 3 }, flag: { pedagio4: 'justo' }, depois: '* O cobrador anota. "Igual pra todo mundo." Ele parece gostar da frase.' },
        { curto: 'Sem pedágio', txt: 'Estrada livre. Que venham vender.', pol: { fama: 5, tes: -3, pil: 2 }, flag: { pedagio4: 'livre' }, depois: '* No Pouso do Viajante, os mascates da Coroa brindam ao baú. Um deles chora um pouco.' }]); return true;
    case 'pouso': { if ((G.cobres3 || 0) < 40) return say('* Quarenta cobres a noite. Falta cobre.'), true; const q = await choose('* Descansar no Pouso do Viajante? (40 cobres)', ['Sim', 'Não'], 'n'); if (q === 0) { G.cobres3 -= 40; await descansar3(); } return true; }
    case 'coroaEstrada': await say('* A estrada segue para o leste, para o que sobrou da Coroa. Uma placa nova, pregada em cima da velha: "TERRAS DA COROA REMANESCENTE. BAÚS NÃO." [Ainda não é hora de atravessar.]'); return true;
    case 'circulo2': return circulo4('circ2_4', 'espantalhoP4', '* No meio do mato, um círculo de neblina parada. Dentro, um espantalho do tamanho de uma casa, de braço aberto, parado no meio de espantar um corvo que também está parado no ar.', async () => { F.moinho4 = true; aplicaPol4({ fama: 3 }); await say('* O espantalho respira palha e cai sentado. O corvo termina o voo. E o vento VOLTA, de uma vez, pelas Vilas inteiras. Lá longe, o moinho da Dona Benta dá a primeira volta em três dias. (Fama +3)'); });
    case 'circulo3': return circulo4('circ3_4', 'cavaleiroP4', '* Um círculo de ar parado no meio do capim. Dentro, um cavaleiro da Coroa, de lança baixa, parado no meio de uma carga contra ninguém.', async () => { aplicaPol4({ pil: 2, ord: 2 }); const I = itens3(); I.pluma = (I.pluma || 0) + 1; await say('* O cavaleiro solta a lança e chora de joelhos. "Eu estava desertando. Eu estava indo pra casa." Ele vai para a casa dele, a pé. (+1 Pena; Ordem +2, Pilares +2)'); });
  }
  return _ur4.apply(this, arguments); }; }
async function circulo4(flag, inimigo, txt0, fim) {
  const F = G.flags; if (F[flag]) { await say('* O círculo está apagado. Só o chão, e o vento passando.'); return true; }
  const q = await choose(txt0 + ' Calmaria: só o baú entra.', ['Entrar (só o baú)', 'Deixar para depois'], 'n'); if (q !== 0) return true;
  const b = G.grupo3.find(m => m.id === 'bau'); b.hp = b.mhp; b.mp = b.mmp;
  const r = await lutaVila3({ inimigos: [inimigo], seed: 4220, bioma: 'estrada', party: [b], calmaria4: true, obrigatoria: false, tensao: 30, hora: 600, bgPerda: t => bgVale3(t, 'dia') });
  if (r === 'win') { F[flag] = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); G.cobres3 = (G.cobres3 || 0) + 300; await fim(); salvar3(); }
  return true;
}
Object.assign(FN12, {
  tesouro_v1: async () => tesouro4(74, 4, { frasco: 2, tinta: 1 }, 200, 'No meio do mato, um baú de viajante esquecido. Dentro, frascos e um bilhete: "SE ACHAR, É SEU. — Alguém que já foi embora."'),
  tesouro_f1: async () => tesouro4(56, 37, { frasco: 1, pluma: 1 }, 600, 'Caixotes de contrabando com o selo da Coroa raspado. Cobres, um frasco e uma pena dourada.'),
  tesouro_vb1: async () => tesouro4(46, 6, { pluma: 1, frasco: 2 }, 400, 'Um baú pequeno, de madeira preta, com a tampa gravada igual à sua. Dentro, coisas guardadas por alguém de antes da Coroa.'),
  tesouro_vb2: async () => { if (!G.flags.brasa4) return say('* Escuro demais. Você sente que tem alguma coisa ali, mas a sua tampa bate em pedra e pedra. (Uma luz que não apaga ajudaria.)'); return tesouro4(6, 30, { pluma: 2, frasco: 2 }, 800, 'A Brasa da Urna acende o canto. Um baú de pedra, aberto há séculos por dentro: alguém se escondeu aqui. Deixou presentes para quem viesse.'); }
});
