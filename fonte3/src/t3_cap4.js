// ================= TEMPORADA 3 — CAPÍTULO 4: O NINHO DO NORTE =================
// Bíblia consultada: DRAGÕES (reino nas montanhas do norte; "um dragão muito antigo e rabugento que julga o grupo";
// mais velhos que a Coroa; Brann é a ponte), o OVO (filhote nasce no meio da T3, elemento pela escolha/ambiente),
// OS SOPROS (pistas: "pele velha", o ovo reagindo a um lugar assim, uma fala do juiz sobre "o que veio antes de nós"),
// PRÓXIMO do Cap. 3 (Montanha do Norte com o Brann; provas; o filhote nasce com nome do jogador; quem pagou manda alguém
// "que não perde", capa cinza). TOM DE FINAL. SEGREDOS: quem paga continua sem nome (o Cinza não diz; só "a luz").
//
// JOGABILIDADE NOVA:
//  - A TRAVESSIA (mapa de caminhos): o Passo Gelado é um mapa de nós ligados. Você escolhe por onde ir: LUTA, EVENTO de
//    dado, FOGUEIRA, TESOURO, ELITE. A VIDA DO GRUPO NÃO ENCHE entre as lutas (só fogueira, frasco e técnicas), e o FRIO
//    come o calor do ovo a cada passo (nevasca = mais). Perder uma luta = o Brann carrega vocês de volta para a última
//    fogueira (vida pela metade). Caminho seguro x caminho rico.
//  - ARENA DE NEVE: chão de neve, pinheiros nevados, rochas de gelo, lagos congelados escorregadios (gelo).
//  - INIMIGOS DE ELEMENTO: os golpes dos bichos do Norte são de GEADA (o ovo sente; o baú apanhando de geada esfria o ovo).
//  - AS PROVAS do juiz: do CALOR (como o ovo chegou), da PALAVRA (3 testes de dado seguidos) e da FORÇA (Sarça, a
//    Guardiã). O resultado muda o FAVOR dos dragões (G.flags.favor4) e o que eles dizem/dão.
//  - O FILHOTE nasce (nome do jogador; elemento = afinidade maior) e entra na luta como 4ª unidade.
//  - SOBREVIVER: o Cinza não leva dano ("NADA"). A luta é aguentar 6 rodadas protegendo o filhote; na 4ª, o BRANN chega
//    como aliado CONTROLADO POR VOCÊ.
// FLAGS: c4Init3, c4Rachou3, c4Brann3, c4Trav3 (G.trav3), c4Chegou3, c4Calor3, c4Palavra3 (0-3), c4Forca3, c4Nasceu3,
//        c4Cinza3, c4Fim3, c4FimCard3, favor4.

// ---------- arena de neve ----------
{ const _a3N = arena3; arena3 = function (cfg) { const p = _a3N.apply(this, arguments); if (AR) { AR.neve = !!cfg.neve; if (cfg.neve) for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (AR.m[y][x].t === 'agua') AR.m[y][x].t = 'gelo'; } return p; }; }
{ const _ttN = tileTopo; tileTopo = function (t, v, f) {
  if (!(AR && AR.neve) || !['grama', 'arvore', 'pedra', 'terra'].includes(t)) return _ttN.apply(this, arguments);
  const k = 'nev' + v + (t === 'terra' ? 't' : ''); if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, CEL), R = ramp(t === 'terra' ? '#c8ccd8' : '#e8eef8');
  for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(R, 0.55 + ((hash(x, y, v + 4) % 9) - 4) * 0.018 - y * 0.004, x, y));
  for (let i = 0; i < 3; i++) P.p(hash(i, v, 31) % 16, hash(i, v, 32) % 16, '#ffffff');
  if (t === 'terra') for (let i = 0; i < 3; i++) P.p(hash(i, v, 33) % 16, hash(i, v, 34) % 16, '#9aa0b0');
  return T3C[k] = P.canvas();
}; }
{ const _tpN = tileParede; tileParede = function (h, t) { if (!(AR && AR.neve)) return _tpN.apply(this, arguments); const k = 'parN' + h; if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, h * HZ), R = ramp('#8a96b0'); for (let y = 0; y < h * HZ; y++) for (let x = 0; x < CEL; x++) P.p(x, y, y < 2 ? '#f4f8ff' : P.tone(R, 0.5 - y * 0.02 + ((x * 7 + y * 3) % 11 === 0 ? 0.1 : 0), x, y)); return T3C[k] = P.canvas(); }; }
{ const _paN = pedraArt; pedraArt = function (v) { if (!(AR && AR.neve)) return _paN.apply(this, arguments);
  return memo3('gr' + v, () => { const P = new Pix(14, 13), R = ramp(['#8ab8d8', '#9ac8e0', '#7aa8c8', '#a8d0e8'][v]); P.poly([[1, 12], [4, 3], [8, 1], [12, 5], [13, 12]], R[2]); P.poly([[4, 3], [8, 1], [9, 6], [5, 8]], R[4]); P.line(8, 1, 7, 11, R[1]); P.rect(1, 11, 13, 2, '#f4f8ff'); return P.outline().canvas(); }); }; }
{ const _aaN = arvoreArena3; arvoreArena3 = function (x, y, t, i, q) { if (!(AR && AR.neve)) return _aaN.apply(this, arguments);
  const sw = Math.sin(t / 50 + i) * 0.6; x = Math.round(x); y = Math.round(y);
  bx.fillStyle = '#3a2a20'; bx.fillRect(x - 1, y - 6, 3, 6);
  for (let j = 0; j < 3; j++) { const w = 12 - j * 3, yy = y - 6 - j * 7; bx.fillStyle = '#1e4a3a'; bx.beginPath(); bx.moveTo(x - w + sw, yy); bx.lineTo(x + sw * 1.5, yy - 10); bx.lineTo(x + w + sw, yy); bx.fill(); bx.fillStyle = '#f0f6ff'; bx.beginPath(); bx.moveTo(x - w + 3 + sw, yy - 2); bx.lineTo(x + sw * 1.5, yy - 10); bx.lineTo(x + w - 3 + sw, yy - 2); bx.fill(); }
}; }
{ const _faN = fundoArena3; fundoArena3 = function (t) { if (!(AR && AR.neve)) return _faN.apply(this, arguments);
  const g = bx.createLinearGradient(0, 0, 0, GY + 20); g.addColorStop(0, '#5a6a9a'); g.addColorStop(1, '#c8d4ea'); bx.fillStyle = g; bx.fillRect(0, 0, W, GY + 20);
  for (let i = 0; i < W / 50 + 1; i++) { const x = i * 50 - 10, h = 26 + hash(i, 6, 3) % 14; bx.fillStyle = '#8a96b8'; bx.beginPath(); bx.moveTo(x - 20, GY + 6); bx.lineTo(x + 14, GY + 6 - h); bx.lineTo(x + 50, GY + 6); bx.fill(); bx.fillStyle = '#f4f8ff'; bx.beginPath(); bx.moveTo(x + 6, GY + 14 - h); bx.lineTo(x + 14, GY + 6 - h); bx.lineTo(x + 22, GY + 14 - h); bx.fill(); }
  bx.fillStyle = '#dce4f2'; bx.fillRect(0, GY + 6, W, H);
  if (AR.nevasca) for (let i = 0; i < 40; i++) { const x = (i * 53 + t * (1.2 + (i % 3) * 0.4)) % W, y = (i * 37 + t * (0.8 + (i % 4) * 0.3)) % H; bx.fillStyle = 'rgba(255,255,255,0.7)'; bx.fillRect(x, y, i % 3 ? 1 : 2, i % 3 ? 1 : 2); }
}; }
{ const _dwN = drawArena3; drawArena3 = function () { _dwN.apply(this, arguments); if (AR && AR.nevasca) { const t = AR.tk || 0; for (let i = 0; i < 50; i++) { const x = (i * 71 + t * (1.6 + (i % 3) * 0.5)) % W, y = (i * 43 + t * (1 + (i % 4) * 0.35)) % H; bx.fillStyle = 'rgba(255,255,255,0.55)'; bx.fillRect(x, y, i % 4 ? 1 : 2, 1); } } }; }
{ const _a3V = arena3; arena3 = function (cfg) { const p = _a3V.apply(this, arguments); if (AR) AR.nevasca = !!cfg.nevasca; return p; }; }
// ---------- arena do NINHO: basalto, veios de lava, agulhas de obsidiana ----------
{ const _a3K = arena3; arena3 = function (cfg) { const p = _a3K.apply(this, arguments); if (AR) AR.ninho = !!cfg.ninho; return p; }; }
{ const _ttK = tileTopo; tileTopo = function (t, v, f) {
  if (!(AR && AR.ninho) || !['grama', 'arvore', 'pedra', 'terra'].includes(t)) return _ttK.apply(this, arguments);
  const k = 'nin' + v + (t === 'terra' ? 't' : '') + (f % 2); if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, CEL), R = ramp(t === 'terra' ? '#3a2a2a' : '#2e2830');
  for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(R, 0.5 + ((hash(x, y, v + 9) % 9) - 4) * 0.02, x, y));
  for (let i = 0; i < 4; i++) P.p(hash(i, v, 61) % 16, hash(i, v, 62) % 16, '#4a3a40');
  if (t === 'terra') { const c = f % 2 ? '#ffb040' : '#ff7a30'; let x = hash(v, 1, 63) % 10 + 3; for (let y = 2; y < 14; y++) { P.p(x, y, c); if (y % 3 === 0) x += (hash(y, v, 64) % 3) - 1; } }
  return T3C[k] = P.canvas();
}; }
{ const _tpK = tileParede; tileParede = function (h, t) { if (!(AR && AR.ninho)) return _tpK.apply(this, arguments); const k = 'parK' + h; if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, h * HZ), R = ramp('#3a3038'); for (let y = 0; y < h * HZ; y++) for (let x = 0; x < CEL; x++) P.p(x, y, (x % 5 === 0) ? R[1] : P.tone(R, 0.45 - y * 0.015, x, y)); for (let y = 3; y < h * HZ; y += 7) P.p((y * 3) % CEL, y, '#ff8a30'); return T3C[k] = P.canvas(); }; }
{ const _paK = pedraArt; pedraArt = function (v) { if (!(AR && AR.ninho)) return _paK.apply(this, arguments);
  return memo3('obs' + v, () => { const P = new Pix(14, 13), R = ramp('#2a2030'); P.poly([[2, 12], [5, 2], [9, 0], [12, 12]], R[2]); P.line(6, 2, 5, 11, R[4]); P.p(9, 1, '#a080c0'); P.rect(2, 11, 11, 2, '#ff7a30'); return P.outline().canvas(); }); }; }
{ const _aaK = arvoreArena3; arvoreArena3 = function (x, y, t, i, q) { if (!(AR && AR.ninho)) return _aaK.apply(this, arguments);
  x = Math.round(x); y = Math.round(y); bx.fillStyle = '#241c24'; bx.beginPath(); bx.moveTo(x - 6, y); bx.lineTo(x - 1, y - 30); bx.lineTo(x + 1, y - 30); bx.lineTo(x + 6, y); bx.fill(); bx.fillStyle = '#3a2e3a'; bx.fillRect(x - 1, y - 28, 1, 26);
  const p = (Math.sin(t / 15 + i) + 1) / 2; bx.fillStyle = `rgba(255,${120 + Math.round(p * 60)},40,0.9)`; bx.fillRect(x + 2, y - 12, 1, 8); }; }
{ const _faK = fundoArena3; fundoArena3 = function (t) { if (!(AR && AR.ninho)) return _faK.apply(this, arguments);
  bx.fillStyle = '#140c10'; bx.fillRect(0, 0, W, GY + 20);
  for (let i = 0; i < W / 18 + 1; i++) { const h = 14 + hash(i, 2, 51) % 22; bx.fillStyle = i % 2 ? '#241418' : '#2a181c'; bx.fillRect(i * 18, 0, 18, h); }
  for (let i = 0; i < 4; i++) { const x = (i * 113 + 40) % W, p = (Math.sin(t / 20 + i) + 1) / 2; bx.strokeStyle = `rgba(255,${110 + Math.round(p * 60)},40,0.8)`; bx.beginPath(); bx.moveTo(x, 6); bx.lineTo(x + 6, 24); bx.lineTo(x - 3, GY + 10); bx.stroke(); }
  const ab = Math.max(0, Math.sin(t / 90)); if (ab > 0.2) { bx.fillStyle = '#ffc040'; bx.beginPath(); bx.ellipse(W - 40, 18, 10, ab * 4, 0, 0, 7); bx.fill(); bx.fillStyle = '#1a1418'; bx.fillRect(W - 41, 18 - ab * 4, 2, ab * 8); }   // o olho do Juiz, sempre lá
  bx.fillStyle = '#2a1a1a'; bx.fillRect(0, GY + 6, W, H);
  for (let i = 0; i < 12; i++) { const x = (i * 47 + t * 0.3) % W, y = H - ((t * 0.6 + i * 30) % (H - GY)); bx.fillStyle = i % 2 ? '#ffb040' : '#ff6a30'; bx.fillRect(x, y, 1, 1); }   // brasas subindo
}; }
// golpes de inimigo com elemento (M.tipo)
{ const _um = usarMove3; usarMove3 = async function (e, M, o) { const t0 = TIPO3; if (M && M.tipo) TIPO3 = M.tipo; try { return await _um.apply(this, arguments); } finally { TIPO3 = t0; } }; }

// ---------- arte: o Norte ----------
function loboGeadaArt(f, est) {
  const k = 'lob' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(32, 24), b = f % 2, C = ramp('#c8d4e8');
  for (const [x, h] of [[7, 6], [11, 6 - b], [20, 6], [24, 6 - b]]) P.rect(x, 17, 2, h, C[1]);
  P.ball(15, 13, 10, 6, C, { amb: 0.4 }); P.poly([[4, 12], [0, 7 + b], [2, 14]], C[2]);
  P.ball(25, 9 - b, 5, 4, C); P.poly([[23, 5 - b], [24, 0 - b], [26, 5 - b]], C[1]); P.poly([[27, 5 - b], [29, 1 - b], [29, 6 - b]], C[1]);
  P.rect(28, 10 - b, 4, 2, C[2]); P.p(31, 10 - b, '#2a2a3a'); P.p(26, 8 - b, est === 'atk' ? '#ff4a6a' : '#4ab8ff');
  for (let i = 0; i < 5; i++) P.p(9 + i * 3, 8 + (i % 2), '#ffffff');   // pelo gelado nas costas
  if (est === 'atk') P.rect(28, 12 - b, 3, 1, '#ffffff');
  return A3[k] = P.outline().canvas();
}
function vigiaArt(f, est) {   // os vigias de capa cinza: sem rosto, máscara lisa de porcelana, capa que não balança
  const k = 'vig' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(26, 44), b = f % 2, C = ramp('#7a7a86');
  P.rect(9, 38, 3, 6, '#2a2a34'); P.rect(14, 38, 3, 6, '#2a2a34');
  P.poly([[3, 40], [8, 12 + b], [18, 12 + b], [23, 40]], C[2]); P.line(13, 14 + b, 13, 39, C[1]); P.poly([[3, 40], [8, 12 + b], [6, 40]], C[1]);
  P.ball(13, 8 + b, 6, 6, C, { amb: 0.3 }); P.ball(13, 9 + b, 4, 4, ramp('#e8e4dc'));   // capuz e máscara
  P.p(11, 8 + b, '#2a2a34'); P.p(15, 8 + b, '#2a2a34');
  const a = est === 'atk' ? -4 : 0; P.rect(20, 18 + b + a, 2, 14, '#5a5a66'); P.rect(19, 16 + b + a, 4, 3, '#c8c8d0');   // bastão com ponta de chumbo
  return A3[k] = P.outline().canvas();
}
function wyrmArt(f, est) {   // serpente de gelo: corpo em S, crista de cristal
  const k = 'wyr' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(44, 34), b = f % 2, C = ramp('#6a9ac0');
  for (let i = 0; i < 9; i++) { const x = 4 + i * 4, y = 24 + Math.round(Math.sin(i * 0.9 + b) * 4); P.ball(x, y, 4, 4, C); if (i % 2) P.poly([[x - 1, y - 4], [x, y - 8], [x + 2, y - 4]], '#d8f0ff'); }
  P.ball(38, 14 - b, 6, 5, C, { amb: 0.35 }); P.rect(40, 16 - b, 4, 3, C[1]); P.p(39, 12 - b, est === 'atk' ? '#ff4a6a' : '#e8ffff');
  P.poly([[34, 9 - b], [36, 2 - b], [38, 9 - b]], '#d8f0ff'); P.poly([[38, 9 - b], [41, 3 - b], [42, 10 - b]], '#d8f0ff');
  if (est === 'atk') P.rect(42, 19 - b, 2, 2, '#ffffff');
  return A3[k] = P.outline().canvas();
}
function sarcaArt(f, est) {   // Sarça, a Guardiã: dragoa jovem de brasa, do tamanho de um cavalo, chifres em espinho
  const k = 'sar' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(52, 44), b = f % 2, C = ramp('#b8402a'), B = ramp('#ffb060');
  P.poly([[4, 30], [0, 20 + b], [3, 18 + b], [12, 28]], C[1]);                                   // rabo
  P.ball(22, 30, 13, 9, C, { amb: 0.4 }); P.ball(22, 33, 8, 5, B);
  for (const x of [13, 18, 27, 32]) P.rect(x, 36, 4, 8, C[1]);
  const w = b ? -3 : 0; P.poly([[16, 22], [6, 4 + w], [24, 18]], C[2]); P.poly([[26, 20], [34, 2 + w], [32, 22]], C[2]); P.line(16, 21, 8, 6 + w, '#ffd070');   // asas
  P.ball(40, 18 - b, 9, 7, C, { amb: 0.35 }); P.rect(44, 20 - b, 8, 4, C[1]);
  for (let i = 0; i < 4; i++) P.poly([[34 + i * 3, 12 - b], [35 + i * 3, 4 - b - (i % 2) * 2], [37 + i * 3, 12 - b]], '#3a1a14');   // espinhos
  P.rect(41, 15 - b, 3, 2, '#ffe060'); P.p(42, 15 - b, '#1a1418');
  if (est === 'atk') { P.rect(48, 23 - b, 4, 2, '#ffd070'); P.p(51, 22 - b, '#ffffff'); }
  return A3[k] = P.outline().canvas();
}
function cinzaArt(f, est) {   // O CINZA: alto, capa cinza que não reflete luz, máscara sem traço nenhum; nunca muda de pose
  const k = 'cin' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(30, 54), C = ramp('#8a8a92');
  P.poly([[3, 52], [9, 12], [21, 12], [27, 52]], C[2]); P.poly([[3, 52], [9, 12], [8, 52]], C[1]); P.poly([[22, 12], [27, 52], [23, 52]], C[3]);
  P.ball(15, 8, 6, 7, C, { amb: 0.25 }); P.ball(15, 9, 4, 5, ramp('#f0ece4'));
  P.rect(14, 22, 2, 28, C[1]);
  if (est === 'atk') { P.rect(22, 20, 2, 20, '#4a4a54'); P.rect(20, 18, 6, 3, '#c8c8d0'); }
  return A3[k] = P.outline().canvas();
}
function brannArena3(t, s) { const k = 'brA' + (Math.floor(t / 30) % 2); if (A3[k]) return A3[k]; const c = mk(36, 48), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(brannArt(Math.floor(t / 30)), 0, 0, 36, 48); return A3[k] = c; }
function sprBrann3(t, s) { return brannArena3(t, s); }
// cenários
function bgMontanha3(t, hora = 'tarde', aurora = false) {
  const noite = hora === 'noite'; ceu3(t, noite ? 'noite' : 'manha');
  if (aurora) for (let i = 0; i < 3; i++) { bx.fillStyle = ['rgba(90,255,180,0.10)', 'rgba(140,120,255,0.08)', 'rgba(90,220,255,0.08)'][i]; bx.beginPath(); for (let x = 0; x <= W; x += 8) bx.lineTo(x, 30 + i * 14 + Math.sin(x / 40 + t / 80 + i) * 10); bx.lineTo(W, 0); bx.lineTo(0, 0); bx.fill(); }
  for (let L = 0; L < 3; L++) for (let i = 0; i < W / 70 + 2; i++) { const x = i * 70 - 30 + L * 23, h = 50 + L * 20 + hash(i, L, 41) % 30, base = 150 + L * 22; bx.fillStyle = noite ? ['#2a3048', '#222840', '#1a2034'][L] : ['#8a96b8', '#6a7898', '#4a5878'][L]; bx.beginPath(); bx.moveTo(x - 50, base); bx.lineTo(x + 10, base - h); bx.lineTo(x + 70, base); bx.fill(); bx.fillStyle = noite ? '#c8d0e8' : '#f4f8ff'; bx.beginPath(); bx.moveTo(x - 6, base - h + 18); bx.lineTo(x + 10, base - h); bx.lineTo(x + 26, base - h + 18); bx.fill(); }
  bx.fillStyle = noite ? '#c8d0e0' : '#eef2fa'; bx.fillRect(0, 190, W, 50);
  for (let i = 0; i < 26; i++) { const x = (i * 61 + t * (0.6 + (i % 3) * 0.3)) % W, y = (i * 29 + t * (0.5 + (i % 4) * 0.2)) % H; bx.fillStyle = 'rgba(255,255,255,0.75)'; bx.fillRect(x, y, 1, 1); }
  vinheta3(noite ? 0.75 : 0.35);
}
function bgNinho3(t, juiz = true) {   // a caverna-ninho: basalto, veios de lava, o juiz como uma montanha com olho
  bx.fillStyle = '#140c10'; bx.fillRect(0, 0, W, H);
  for (let i = 0; i < W / 18 + 1; i++) { const x = i * 18, h = 30 + hash(i, 2, 51) % 40; bx.fillStyle = i % 2 ? '#241418' : '#2a181c'; bx.fillRect(x, 0, 18, h); bx.fillStyle = '#1a1014'; bx.fillRect(x, h - 3, 18, 3); }
  for (let i = 0; i < 5; i++) { const x = (i * 97) % W, p = (Math.sin(t / 20 + i) + 1) / 2; bx.strokeStyle = `rgba(255,${110 + Math.round(p * 60)},40,0.8)`; bx.lineWidth = 2; bx.beginPath(); bx.moveTo(x, 40); bx.lineTo(x + 10, 90); bx.lineTo(x - 6, 140); bx.stroke(); bx.lineWidth = 1; luz3(x + 4, 90, 30, '#ff7030', 0.18 + p * 0.1); }
  if (juiz) {   // o juiz: cabeça gigante de ardósia ao fundo, maior que a tela; um olho dourado que abre e fecha devagar
    const cx = W / 2 + 30, cy = 96, resp = Math.sin(t / 60) * 1.5;
    const P = (pts, c) => { bx.fillStyle = c; bx.beginPath(); pts.forEach(([x, y], i) => i ? bx.lineTo(cx + x, cy + y + resp) : bx.moveTo(cx + x, cy + y + resp)); bx.fill(); };
    P([[-150, -20], [-110, -70], [-30, -84], [40, -70], [70, -40], [170, -10], [200, 30], [180, 56], [60, 62], [-80, 70], [-150, 40]], '#33333f');   // crânio + focinho
    P([[60, 30], [180, 40], [190, 58], [60, 64]], '#2a2a34');                                                                                   // mandíbula
    P([[-90, -60], [-30, -76], [20, -64], [-10, -40], [-70, -36]], '#3e3e4c');                                                                  // arcada do olho
    P([[-110, -64], [-190, -130], [-120, -100], [-80, -70]], '#b8b098'); P([[-60, -78], [-90, -150], [-40, -100], [-20, -80]], '#a8a088');     // chifres
    for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { const x = -130 + i * 26 + (r % 2) * 13, y = -10 + r * 16 - Math.abs(i - 5) * 2; bx.fillStyle = (i + r) % 3 ? '#2c2c38' : '#40404e'; bx.beginPath(); bx.arc(cx + x, cy + y + resp, 8, 3.14, 6.28); bx.fill(); }   // escamas
    for (let i = 0; i < 7; i++) { bx.fillStyle = '#d8d0b8'; bx.beginPath(); bx.moveTo(cx + 74 + i * 16, cy + 31 + resp); bx.lineTo(cx + 80 + i * 16, cy + 42 + resp); bx.lineTo(cx + 86 + i * 16, cy + 31 + resp); bx.fill(); }   // dentes
    bx.fillStyle = '#14101a'; bx.beginPath(); bx.ellipse(cx + 176, cy + 4 + resp, 6, 3, 0.4, 0, 7); bx.fill();                                  // narina
    const ab = Math.max(0, Math.sin(t / 90)), ex = cx - 40, ey = cy - 46 + resp;
    bx.fillStyle = '#14101a'; bx.beginPath(); bx.ellipse(ex, ey, 20, 3 + ab * 9, 0, 0, 7); bx.fill();
    if (ab > 0.15) { bx.fillStyle = '#ffc040'; bx.beginPath(); bx.ellipse(ex, ey, 16, ab * 8, 0, 0, 7); bx.fill(); bx.fillStyle = '#ffe890'; bx.fillRect(ex - 10, ey - 2, 4, 2); bx.fillStyle = '#14101a'; bx.fillRect(ex - 2, ey - ab * 7, 4, ab * 14); luz3(ex, ey, 46, '#ffc040', 0.25 * ab); }
    if (t % 140 < 70) poeira3(cx + 180, cy + 2 + resp, 1, 'rgba(200,180,170,0.35)', { g: -0.03, v: 0.4, life: 90, s: 3 });   // o bafo pela narina
  }
  bx.fillStyle = '#2a1a1a'; bx.fillRect(0, 186, W, 54); for (let i = 0; i < W / 12; i++) { bx.fillStyle = '#3a2420'; bx.fillRect(i * 12 + (i % 3), 188 + (i * 5) % 40, 8, 2); }
  vinheta3(0.7);
}

// ---------- inimigos do capítulo ----------
Object.assign(INIM3, {
  loboGeada: { nome: 'Lobo-de-Geada', mhp: 600, atkF: 110, atkM: 30, defF: 32, defM: 30, vel: 16, ten: 10, des: 16, ps: 6, ia: 'cao', cap: true, spr: (t, s) => loboGeadaArt(Math.floor(t / 10), s), manso: f => loboGeadaArt(f, ''), xp: 46 },
  vigia: { nome: 'Vigia de Capa Cinza', mhp: 740, atkF: 114, atkM: 40, defF: 44, defM: 44, vel: 12, ten: 18, des: 12, ps: 4, ia: 'cacador', alcance: 3, efeito: ['selado', 1, 45], spr: (t, s) => vigiaArt(Math.floor(t / 24), s), xp: 60 },
  wyrm: { nome: 'Wyrm de Geada', mhp: 3000, atkF: 136, atkM: 60, defF: 50, defM: 40, vel: 11, ten: 22, des: 10, ps: 3, ia: 'cao', spr: (t, s) => wyrmArt(Math.floor(t / 20), s), xp: 200 },
  sarca: { nome: 'Sarça, a Guardiã', chefe: true, mhp: 4600, atkF: 124, atkM: 110, defF: 52, defM: 46, vel: 14, ten: 22, des: 14, ps: 4, ia: 'cao', spr: (t, s) => sarcaArt(Math.floor(t / 18), s), xp: 380 },
  cinza: { nome: 'O Cinza', mhp: 9999, atkF: 120, atkM: 120, defF: 999, defM: 999, vel: 13, ten: 99, des: 20, ps: 4, ia: 'cacador', alcance: 2, spr: (t, s) => cinzaArt(0, s), xp: 0 }
});
Object.assign(RES3, { loboGeada: { geada: 60, brasa: -30 }, vigia: { fisico: 20, vao: 50, luz: -20 }, wyrm: { geada: 80, brasa: -35, faisca: 10 }, sarca: { brasa: 70, geada: -30, fisico: 10 }, cinza: {} });
Object.assign(ESC3, { loboGeada: 3, vigia: 5, wyrm: 7, sarca: 9, cinza: 99 });
Object.assign(FRAQ_FIS3, { loboGeada: ['corte'], vigia: ['mordida'], wyrm: ['perfura'], sarca: [], cinza: [] });
Object.assign(MOVES3, {
  loboGeada: [
    { nm: 'Mordida Fria', alc: [1, 1], pow: 1.0, tipo: 'geada', def: { k: 'anel' }, st: ['lento', 1, 35], p: 3 },
    { nm: 'Matilha', alc: [1, 1], pow: 0.4, hits: 3, tipo: 'geada', def: { k: 'seq', n: 3 }, p: 2, rec: 2 }],
  vigia: [
    { nm: 'Bastão de Chumbo', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Laço Cinza', alc: [2, 3], pow: 0.5, def: { k: 'agarrao' }, st: ['selado', 2, 100], prende: true, p: 2, rec: 3, quer: 'bau' }],
  wyrm: [
    { nm: 'Bote', alc: [1, 2], reta: true, pow: 1.1, tipo: 'geada', def: { k: 'desvio' }, p: 3 },
    { nm: 'Sopro Gelado', alc: [1, 3], pow: 0.7, tipo: 'geada', largo: true, def: { k: 'desvio' }, st: ['congelado', 1, 40], p: 2, rec: 2 },
    { nm: 'Avalanche', alc: [1, 3], pow: 1.9, tipo: 'geada', def: { k: 'anel' }, prep: true, p: 2, rec: 3 }],
  sarca: [
    { nm: 'Garra', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Sopro de Brasa', alc: [1, 3], pow: 0.75, tipo: 'brasa', largo: true, def: { k: 'desvio' }, st: ['queimando', 2, 55], p: 3, rec: 2 },
    { nm: 'Rabo de Espinho', alc: [1, 2], pow: 0.45, hits: 3, def: { k: 'seq', n: 4 }, largo: true, p: 2, rec: 2 },
    { nm: 'Coração do Vulcão', alc: [1, 3], pow: 2.1, tipo: 'brasa', def: { k: 'anel' }, prep: true, p: 2, rec: 3 }],
  cinza: [
    { nm: 'Toque Cinza', alc: [1, 2], pow: 1.0, def: { k: 'anel' }, p: 3, quer: 'filhote' },
    { nm: 'Silêncio', alc: [1, 3], pow: 0.4, def: { k: 'agarrao' }, st: ['selado', 2, 100], prende: true, p: 2, rec: 2, quer: 'bau' },
    { nm: 'O Que Não Perde', alc: [1, 3], pow: 1.6, def: { k: 'anel' }, prep: true, p: 2, rec: 3 }]
});
Object.assign(XP3, { loboGeada: 50, vigia: 64, wyrm: 230, sarca: 420, cinza: 0 }); Object.assign(COBRE3, { loboGeada: 6, vigia: 20, wyrm: 80, sarca: 0, cinza: 0 });
Object.assign(DROP3, { loboGeada: [['frasco', 0.15]], vigia: [['tinta', 0.3]], wyrm: [['pluma', 1], ['frasco', 1]], sarca: [['frasco', 1]] });
// o Cinza não leva dano ("NADA"); o golpe "quer: filhote" mira o filhote se ele estiver vivo
{ const _dnC = dano; dano = function (u, v, cor, o = {}) { if (u && u.id === 'cinza') { num(u, 'NADA', '#c8c8d0'); sfx('guard'); return; } return _dnC.apply(this, arguments); }; }
// sobreviver N rodadas; o Brann chega na rodada cfg.brann
{ const _nrS = novaRodada; novaRodada = function () {
  const cfg = AR && AR.cfgS;
  if (cfg && AR.rodada + 1 > cfg.sobreviver && !AR.fimFeito) { AR.fimFeito = true; const r = AR.res; falaArena('Vocês aguentaram!'); setTimeout(() => r('win'), 900); return; }
  if (cfg && cfg.brann && AR.rodada + 1 === cfg.brann && !AR.u.some(u => u.id === 'brann')) {
    const [x, y] = livrePerto3(1, Math.floor(ROWS / 2)); const B = { id: 'brann', nome: 'Brann', lv: 60, mhp: 3200, mmp: 0, atkF: 150, atkM: 40, defF: 90, defM: 60, vel: 9, ten: 30, des: 8, dom: 0, ps: 3, papel: 'O Guerreiro Dragão Pesado.', spr: sprBrann3 };
    AR.u.push(novaUnidade(B, 'p', x, y)); falaArena('BRANN CHEGOU! (você controla)'); shake(10); sfx('crit'); poeira3(GX + x * CEL + 8, GY + y * CEL, 20, '#c8c8d0', { v: 2 });
  }
  return _nrS.apply(this, arguments);
}; }
{ const _a3S = arena3; arena3 = function (cfg) { const p = _a3S.apply(this, arguments); if (AR && cfg.sobreviver) AR.cfgS = cfg; return p; }; }
ARMA3.brann = { nm: 'Punho de Chumbo', min: 1, max: 1, forma: 'largo', pow: 1.3 };
PASSOS3.brann = 3;
// se o filhote cair na luta de sobreviver, perde (protegê-lo é o objetivo)
{ const _cfS = checarFim; checarFim = function () {
  if (AR && AR.cfgS && AR.cfgS.protege && !AR.fimFeito) { const f = AR.u.find(u => u.id === AR.cfgS.protege); if (f && f.hp <= 0) { AR.fimFeito = true; const r = AR.res; falaArena('O filhote caiu.'); setTimeout(() => r('lose'), 900); return true; } }
  return _cfS.apply(this, arguments);
}; }
// "quer: 'filhote'": o iaTurno mira o filhote quando o golpe pede (reusa o mecanismo 'quer' do baú, se existir)
WHO.juiz = { name: () => 'Ardósia, o Juiz', portrait: () => memo3('rJuiz', () => { const P = new Pix(32, 32), C = ramp('#4a4a5a'); P.ball(16, 18, 15, 12, C, { amb: 0.4 }); P.rect(6, 16, 8, 3, '#1a1418'); P.rect(7, 16, 6, 2, '#ffc040'); P.p(9, 16, '#1a1418'); P.poly([[4, 10], [0, 0], [10, 8]], '#c8c0a8'); return P.outline().canvas(); }), voice: () => sfx('blipLow', 70), col: '#e8d8b0', edge: '#6a5a3a' };
WHO.sarca = { name: () => 'Sarça', portrait: () => retratoDe3('sarca', () => sarcaArt(0, ''), 26, 4), voice: () => sfx('blip', 520), col: '#ffc0a0', edge: '#a03020' };
WHO.cinza = { name: () => 'O Cinza', portrait: () => retratoDe3('cinza', () => cinzaArt(0, ''), 0, 0), voice: () => sfx('blipLow', 140), col: '#d8d8e0', edge: '#5a5a66' };
WHO.filhote = { name: () => (filhote3() && filhote3().nome) || 'Filhote', portrait: () => memo3('rFil' + elF3(), () => { const c = mk(32, 32), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(filhoteArt3(0, elF3(), '', 1), 12, 2, 14, 14, 2, 2, 28, 28); return c; }), voice: () => sfx('blip', 1100), col: '#ffe8c8' };

// ================= A TRAVESSIA (mapa de caminhos) =================
const TRAV4 = {
  nome: 'O Passo Gelado',
  nos: {
    S: { x: 16, y: 104, tipo: 'inicio', liga: ['a1', 'b1'] },
    a1: { x: 54, y: 66, tipo: 'luta', liga: ['a2', 'b2'], inim: ['loboGeada', 'loboGeada', 'loboGeada'] },
    b1: { x: 54, y: 142, tipo: 'evento', ev: 'ponte', liga: ['b2', 'c2'], neve: true },
    a2: { x: 94, y: 46, tipo: 'fogueira', liga: ['a3'] },
    b2: { x: 94, y: 104, tipo: 'luta', liga: ['a3', 'b3'], inim: ['vigia', 'loboGeada', 'loboGeada'], neve: true },
    c2: { x: 94, y: 160, tipo: 'tesouro', liga: ['b3'] },
    a3: { x: 136, y: 76, tipo: 'evento', ev: 'aurora', liga: ['a4', 'b4'] },
    b3: { x: 136, y: 140, tipo: 'elite', liga: ['b4', 'c4'], inim: ['wyrm', 'loboGeada'], neve: true },
    a4: { x: 176, y: 52, tipo: 'luta', liga: ['F'], inim: ['vigia', 'vigia', 'loboGeada'] },
    b4: { x: 176, y: 108, tipo: 'fogueira', liga: ['F'] },
    c4: { x: 176, y: 162, tipo: 'evento', ev: 'pele', liga: ['F'] },
    F: { x: 220, y: 104, tipo: 'fim', liga: [] }
  }
};
const NOTIPO3 = { inicio: ['Início', '#c8c8d0'], luta: ['Luta', '#ff7a6a'], evento: ['Evento', '#ffd070'], fogueira: ['Fogueira', '#ffa040'], tesouro: ['Tesouro', '#8af0a0'], elite: ['ELITE', '#ff4a8a'], fim: ['Portão do Ninho', '#c8a0ff'] };
function trav3() { G.trav3 = G.trav3 || { no: 'S', feitos: ['S'], fog: 'S', pv: {} }; return G.trav3; }
function desenhaTrav3(t, sel) {
  bgMontanha3(t, 'tarde');
  bx.fillStyle = 'rgba(10,12,24,0.35)'; bx.fillRect(0, 0, W, H);
  const T = trav3(), N = TRAV4.nos, X = n => W / 2 + (n.x - 120) * Math.min(1.45, (W - 20) / 230), Y = n => n.y;
  for (const [id, n] of Object.entries(N)) for (const l of n.liga) { const m = N[l], feito = T.feitos.includes(id) && T.feitos.includes(l); bx.strokeStyle = feito ? '#ffd070' : 'rgba(220,230,255,0.35)'; bx.setLineDash(feito ? [] : [3, 3]); bx.beginPath(); bx.moveTo(X(n), Y(n)); bx.lineTo(X(m), Y(m)); bx.stroke(); }
  bx.setLineDash([]);
  const prox = N[T.no].liga;
  for (const [id, n] of Object.entries(N)) {
    const [nm, cor] = NOTIPO3[n.tipo], x = X(n), y = Y(n), feito = T.feitos.includes(id), aqui = T.no === id, pode = prox.includes(id), s = sel === id;
    const r = n.tipo === 'elite' || n.tipo === 'fim' ? 9 : 7, p = (Math.sin(t / 8) + 1) / 2;
    if (pode) { bx.fillStyle = `rgba(255,255,255,${0.12 + p * 0.15})`; bx.beginPath(); bx.arc(x, y, r + 5 + (s ? 3 : 0), 0, 7); bx.fill(); }
    bx.fillStyle = feito && !aqui ? '#4a4a5a' : '#1a1a2a'; bx.beginPath(); bx.arc(x, y, r, 0, 7); bx.fill();
    bx.strokeStyle = s ? '#ffffff' : cor; bx.lineWidth = s ? 2 : 1; bx.beginPath(); bx.arc(x, y, r, 0, 7); bx.stroke(); bx.lineWidth = 1;
    icoNo3(n.tipo, x, y, feito && !aqui ? '#7a7a8a' : cor);
    if (n.neve && !feito) { bx.fillStyle = '#e8f4ff'; bx.fillRect(x + r - 2, y - r - 3, 3, 1); bx.fillRect(x + r - 1, y - r - 4, 1, 3); }
    if (aqui) { bx.drawImage(atorMini3(t), Math.round(x - 7), Math.round(y - r - 16)); }
  }
  // legenda: calor do ovo e vida do grupo
  bx.fillStyle = 'rgba(10,8,20,0.75)'; bx.fillRect(4, 4, 150, 24);
  txt(TRAV4.nome, 8, 5, { col: '#e8e8ff' });
  if (temOvo3() && !filhote3()) { const O = ovo3(); bx.drawImage(ovoArtG3(t, 1), 8, 16, 7, 8); bx.fillStyle = '#2a2030'; bx.fillRect(18, 19, 50, 4); bx.fillStyle = O.calor < 25 ? '#8fb0ff' : '#ff8a40'; bx.fillRect(18, 19, Math.round(50 * O.calor / 100), 4); }
  let gx = 76; for (const m of partyPadrao3()) { const pv = T.pv[m.id] != null ? T.pv[m.id] : m.mhp; bx.fillStyle = '#2a2030'; bx.fillRect(gx, 19, 16, 4); bx.fillStyle = pv / m.mhp < 0.35 ? '#ff5a5a' : '#5aff8a'; bx.fillRect(gx, 19, Math.round(16 * pv / m.mhp), 4); gx += 19; }
}
function atorMini3(t) { return memo3('miniB' + (Math.floor(t / 20) % 2), () => { const P = new Pix(14, 12), C = ramp('#8a5a30'); const b = Math.floor(t / 20) % 2; P.rect(1, 3 + b, 12, 8 - b, C[2]); P.rect(1, 2 + b, 12, 3, C[3]); P.rect(6, 6 + b, 2, 2, '#ffd860'); P.p(4, 4 + b, '#ff3a4a'); P.p(9, 4 + b, '#ff3a4a'); return P.outline().canvas(); }); }
function icoNo3(tipo, x, y, c) {
  x = Math.round(x); y = Math.round(y); bx.fillStyle = c;
  if (tipo === 'luta') { bx.fillRect(x - 3, y - 3, 1, 1); bx.fillRect(x - 2, y - 2, 1, 1); bx.fillRect(x - 1, y - 1, 3, 3); bx.fillRect(x + 2, y + 2, 1, 1); bx.fillRect(x + 2, y - 3, 1, 1); bx.fillRect(x + 1, y - 2, 1, 1); bx.fillRect(x - 3, y + 2, 1, 1); bx.fillRect(x - 2, y + 1, 1, 1); }
  else if (tipo === 'elite') { for (let i = -4; i <= 4; i++) { bx.fillRect(x + i, y + Math.abs(i) - 3, 1, 1); } bx.fillRect(x - 1, y - 1, 3, 4); }
  else if (tipo === 'evento') { bx.fillRect(x - 1, y - 4, 3, 1); bx.fillRect(x + 2, y - 3, 1, 2); bx.fillRect(x, y - 1, 2, 1); bx.fillRect(x, y, 1, 2); bx.fillRect(x, y + 3, 1, 1); }
  else if (tipo === 'fogueira') { bx.fillRect(x - 3, y + 2, 7, 1); bx.fillRect(x - 1, y - 1, 3, 3); bx.fillRect(x, y - 4, 1, 3); bx.fillStyle = '#ffe070'; bx.fillRect(x, y, 1, 1); }
  else if (tipo === 'tesouro') { bx.fillRect(x - 3, y - 1, 7, 4); bx.fillRect(x - 3, y - 3, 7, 2); bx.fillStyle = '#1a1a2a'; bx.fillRect(x - 3, y - 1, 7, 1); bx.fillStyle = '#ffd860'; bx.fillRect(x, y, 1, 1); }
  else if (tipo === 'fim') { bx.fillRect(x - 3, y - 4, 7, 8); bx.fillStyle = '#1a1a2a'; bx.fillRect(x - 1, y - 1, 3, 5); }
  else { bx.fillRect(x - 1, y - 1, 3, 3); }
}
function descNo3(id) {
  const n = TRAV4.nos[id]; if (!n) return '';
  const base = { luta: 'Luta: ' + (n.inim || []).map(k => INIM3[k].nome).filter((v, i, a) => a.indexOf(v) === i).join(', ') + '.', elite: 'ELITE: ' + (n.inim || []).map(k => INIM3[k].nome).filter((v, i, a) => a.indexOf(v) === i).join(', ') + '. Difícil; prêmio bom.', evento: 'Alguma coisa no caminho. Teste de dado.', fogueira: 'Descansar um pouco: vida e calor do ovo.', tesouro: 'Um esconderijo de caçador abandonado.', fim: 'O Portão do Ninho dos dragões.' }[n.tipo] || '';
  return base + (n.neve ? ' NEVASCA: o ovo esfria mais.' : '');
}
// passo: anda até o nó escolhido, aplica o frio, resolve o nó
async function travessia3() {
  const T = trav3(), N = TRAV4.nos;
  for (;;) {
    if (T.no === 'F') return true;
    let sel = N[T.no].liga[0];
    V.scene = 'cena'; cena3(t => desenhaTrav3(t, sel), []); if (V.fade > 0.5) await fadeIn(14);
    const ids = N[T.no].liga, ops = ids.map(id => ({ label: NOTIPO3[N[id].tipo][0] + (N[id].neve ? ' (nevasca)' : ''), d: descNo3(id) }));
    ops.push({ label: 'Grupo e equipamento', d: 'Trocar equipamento (a vida não enche).' });
    const i = await list({ x: -OXW() + Math.max(6, (W - 210) / 2), y: 176, w: 210, title: 'Para onde?', items: ops, desc: n => { sel = ids[n] || sel; return ops[n] && ops[n].d; }, descY: 120, cancel: false });
    if (i === ids.length) { await telaEquip3(); continue; }
    const id = ids[i], n = N[id];
    // o frio do caminho
    if (temOvo3() && !filhote3()) await mudaCalor3(n.neve ? -10 : -6);
    T.no = id; if (!T.feitos.includes(id)) T.feitos.push(id); salvar3();
    if (typeof trecho7 === 'function') await trecho7('passo', id);   // o d20 pelo caminho (t3_d20mapas7.js)
    const ok = await resolveNo3(id, n);
    if (ok === 'recuo') { T.no = T.fog; for (const m of partyPadrao3()) T.pv[m.id] = Math.round(m.mhp * 0.5); await say('[O Brann carregou vocês de volta até a última fogueira. Ninguém ficou para trás. Vida pela metade.]', 'sis'); }
    salvar3();
  }
}
async function lutaTrav3(cfg) {
  const T = trav3(), ps = partyPadrao3();
  await fadeOut(12); const p = arena3(Object.assign({ bioma: 'clareira', neve: true, hora: hora3(), seed: rand(1, 9999) }, cfg, { inimigos: cfg.inimigos.slice() })); const A = AR;
  for (const u of A.u) if (u.lado === 'p' && T.pv[u.id] != null) u.hp = Math.max(1, Math.min(u.mhp, T.pv[u.id]));
  await fadeIn(12); const r = await p; await fadeOut(14); AR = null;
  if (r === 'win') for (const u of A.u) if (u.lado === 'p' && !u.invocada && ps.find(m => m.id === u.id)) T.pv[u.id] = Math.max(1, u.hp);
  return r;
}
async function resolveNo3(id, n) {
  const T = trav3();
  if (n.tipo === 'luta' || n.tipo === 'elite') {
    cena3(t => bgMontanha3(t), [atorEu(100, 176), atorLume3(136, 172), { x: 186, y: 178, img: t => (n.tipo === 'elite' ? wyrmArt : n.inim[0] === 'vigia' ? vigiaArt : loboGeadaArt)(Math.floor(t / 20), '') }]); await fadeIn(12);
    await say(n.tipo === 'elite' ? '* A neve na frente de vocês se mexe. Não é neve. É um corpo comprido, de escama de gelo, que levanta a cabeça devagar.' : n.inim[0] === 'vigia' ? '* Figuras de capa cinza na neve, imóveis. Máscaras lisas. Elas não pisam: elas ESTÃO lá.' : '* Uivos. Lobos brancos saem de trás das pedras, em leque, como quem já fez isso muitas vezes.');
    if (!G.flags.tutTrav3) { G.flags.tutTrav3 = true; await say('[Na travessia a VIDA NÃO ENCHE entre as lutas. Frasco, cura da Lume e fogueira são tudo o que vocês têm. E os golpes dos bichos do Norte são de GEADA: o ovo sente.]', 'sis'); }
    const r = await lutaTrav3({ inimigos: n.inim, nevasca: !!n.neve });
    if (r !== 'win') return 'recuo';
    if (n.tipo === 'elite') { const V3 = vila3(); V3.mat.ferro = (V3.mat.ferro || 0) + 4; V3.mat.couro = (V3.mat.couro || 0) + 3; darEquip3('escamaWyrm'); await say('* Da carcaça do wyrm: uma escama de gelo do tamanho de um escudo. A Rita já sabe o que fazer com ela. (Escama de Wyrm; +4 ferro, +3 couro)'); }
    return 'ok';
  }
  if (n.tipo === 'fogueira') {
    cena3(t => { bgMontanha3(t, 'noite'); fogueira3(t, W / 2, 196, true); }, [atorEu(96, 176), atorLume3(140, 172), atorSp('rita', 66, 172)]); await fadeIn(12);
    const r = await escolhaD20('* Uma fogueira num abrigo de pedra. O vento uiva do lado de fora. Dá para fazer UMA coisa antes de seguir.', [
      { curto: 'Descansar', txt: 'Dormir um pouco: todo mundo cura 40%.' },
      { curto: 'Aquecer o ovo', txt: 'Ficar acordado esquentando o ovo: +30 de calor.' },
      { curto: 'Afiar e remendar', txt: 'Remendar o equipamento: +1 Inspiração e cura 20%.' }], 'n');
    T.fog = id;
    const ps = partyPadrao3();
    if (r.i === 0) { for (const m of ps) T.pv[m.id] = Math.min(m.mhp, (T.pv[m.id] != null ? T.pv[m.id] : m.mhp) + Math.round(m.mhp * 0.4)); await say('* Vocês dormem em pilha, o baú no meio. A Lume diz que é o lugar mais quente da montanha. Ninguém discute.'); }
    else if (r.i === 1) { if (temOvo3() && !filhote3()) { ovo3().af.brasa += 1; await mudaCalor3(30, true); } await say('* Você passa a noite com a tampa aberta perto do fogo. O ovo bate devagar, no ritmo da lenha estalando.'); }
    else { G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); for (const m of ps) T.pv[m.id] = Math.min(m.mhp, (T.pv[m.id] != null ? T.pv[m.id] : m.mhp) + Math.round(m.mhp * 0.2)); await say('* A Rita costura, o Tiago afia, a Lume canta baixinho. Ninguém dorme, e todo mundo acorda melhor.'); }
    return 'ok';
  }
  if (n.tipo === 'tesouro') {
    cena3(t => bgMontanha3(t), [atorEu(110, 176), atorLume3(146, 172)]); await fadeIn(12);
    await say('* Um esconderijo de caçador, abandonado às pressas. Sacos de mantimento, um baú pequeno (de verdade, sem dentes) e uma capa cinza dobrada.');
    itens3().frasco = (itens3().frasco || 0) + 2; itens3().tinta = (itens3().tinta || 0) + 1; G.cobres3 = (G.cobres3 || 0) + 60; darEquip3('capaCinza');
    await say('* 2 frascos, 1 tinta, 60 cobres e a CAPA CINZA (equipamento: os vigias não miram quem a usa primeiro).');
    await say('[A capa é de um deles. Eles vieram ANTES de nós. Eles sabiam o caminho.]', 'sis');
    return 'ok';
  }
  if (n.tipo === 'evento') return eventoTrav3(n.ev);
  return 'ok';
}
async function eventoTrav3(ev) {
  const T = trav3(), ps = partyPadrao3(), fere = f => { for (const m of ps) T.pv[m.id] = Math.max(1, (T.pv[m.id] != null ? T.pv[m.id] : m.mhp) - Math.round(m.mhp * f)); };
  if (ev === 'ponte') {
    cena3(t => bgMontanha3(t), [atorEu(100, 176), atorLume3(136, 172), atorSp('rita', 66, 172)]); await fadeIn(12);
    const r = await escolhaD20('* Uma ponte de gelo sobre uma fenda sem fundo. Ela estala. A nevasca empurra de lado.', [
      { curto: 'Atravessar correndo', txt: 'Um de cada vez, correndo.', teste: { pericia: 'acrobacia', cd: 13 } },
      { curto: 'Dobrar o Vão', txt: '(Dobrar o espaço e pular a fenda inteira.)', teste: { pericia: 'arcanismo', cd: 15, so: ['bau'] } },
      { curto: 'Achar outro caminho', txt: 'Procurar um caminho mais seguro em volta.', teste: { pericia: 'percepcao', cd: 12 } }], 'n');
    if (r.r && r.r.ok) await say(r.i === 1 ? '* O mundo dobra. Vocês aparecem do outro lado com neve até o joelho e o estômago no lugar errado. A ponte cai logo depois, sozinha.' : '* Do outro lado, inteiros. A ponte cai atrás de vocês como se estivesse esperando.');
    else { fere(0.15); if (temOvo3() && !filhote3()) await mudaCalor3(-8); await say('* A ponte cede. Vocês se seguram na borda, na corda, uns nos outros. Todo mundo sobe. Todo mundo sobe machucado e molhado de neve.'); }
    return 'ok';
  }
  if (ev === 'aurora') {
    cena3(t => bgMontanha3(t, 'noite', true), [atorEu(100, 176), atorLume3(136, 172)]); await fadeIn(16);
    await say('* No alto do passo, o céu abre. Uma aurora verde e violeta, enorme, se mexendo como cortina.');
    const r = await escolhaD20('* O ovo bate forte quando a luz da aurora encosta na sua tampa.', [
      { curto: 'Abrir a tampa', txt: '(Deixar a aurora entrar e tocar o ovo.)' },
      { curto: 'Ler o céu', txt: '(Ler a aurora com o Vão.)', teste: { pericia: 'arcanismo', cd: 14, so: ['bau'] } },
      { curto: 'A Lume canta', txt: 'A Lume canta para a aurora.', teste: { pericia: 'persuasao', cd: 12, so: ['lume'] } }], 'n');
    if (r.i === 0) { if (temOvo3() && !filhote3()) { ovo3().af.luz += 2; ovo3().af.faisca += 1; await mudaCalor3(10, true); } await say('* A aurora entra. Por um momento, o seu interior inteiro fica verde. O ovo bate três vezes, rápido. Ele GOSTOU. (Luz +2, Faísca +1)'); }
    else if (r.r && r.r.ok) { if (r.i === 1) { await say('[...Isso não é aurora. É uma PELE. Uma pele enorme de luz que alguém largou no céu há muito tempo, e que ainda brilha.]', 'sis'); G.flags.pistaPele3 = true; } else { G.inspira3 = Math.min(4, (G.inspira3 || 0) + 2); await say('* A Lume canta, e a aurora, juro, desce um pouco para ouvir. (+2 Inspiração)'); } }
    else if (r.r) await say('* A aurora some antes de vocês entenderem qualquer coisa. Fica só o frio, e a sensação de ter sido OLHADO de muito alto.');
    return 'ok';
  }
  if (ev === 'pele') {
    cena3(t => { bgMontanha3(t, 'tarde'); bx.fillStyle = 'rgba(200,220,255,0.25)'; bx.beginPath(); bx.ellipse(W / 2, 150, W / 2 - 10, 30, 0, 0, 7); bx.fill(); }, [atorEu(100, 176), atorLume3(136, 172)]); await fadeIn(12);
    await say('* Uma geleira inteira com padrão de escama. Escamas do tamanho de casas, transparentes, uma depois da outra, descendo a montanha.');
    await say('O Brann parou de andar. Ele tirou o capacete. Brann não tira o capacete.', 'rita');
    await say('A pele velha. — A gente não fala do que veio antes de nós. A gente só tira o chapéu quando passa.', 'brann');
    if (temOvo3() && !filhote3()) { ovo3().af.geada += 1; ovo3().af.ambar += 1; await say('* O ovo fica completamente quieto. Não frio: QUIETO. Como quem escuta uma história muito antiga. (Geada +1, Âmbar +1)'); }
    G.flags.pistaPele3 = true;
    return 'ok';
  }
  return 'ok';
}
// equipamentos novos do capítulo
Object.assign(EQ3, {
  escamaWyrm: { nm: 'Escama de Wyrm', slot: 'roupa', who: ['bau', 'rita', 'tiago'], mod: { def: 8, mdef: 6, mhp: 40 }, fx: [], d: 'Escama de gelo do Wyrm do Passo. +8 DEF, +6 RESIST, +40 PV; frio te arranha menos.' },
  capaCinza: { nm: 'Capa Cinza', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mdef: 6, spd: 1 }, fx: [], d: 'De um vigia. Não reflete luz. +6 RESIST, +1 VEL.' },
  dentePai: { nm: 'Dente de Ardósia', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { atk: 6, mag: 6, mhp: 30 }, fx: [], d: 'O juiz arrancou um dente e jogou para você. "Para lembrar." +6 ATQ, +6 MAG, +30 PV.' }
});
{ const _rd = resDe3; resDe3 = function (o, t) { let r = _rd.apply(this, arguments); if (o && o.lado === 'p' && t === 'geada') { const eq = G.eq3 && G.eq3.eq && G.eq3.eq[o.id]; if (eq && Object.values(eq).includes('escamaWyrm')) r += 30; } return r; }; }

// ================= HISTÓRIA =================
HIST_EXTRA3.push(() => {
  const F = G.flags; if (!F.c3Fim3) return null;
  if (!F.c4Rachou3) return { nm: 'A casca rachou', d: 'De madrugada, um estalo dentro do baú. Uma linha fina na casca.', run: c4Rachou3 };
  if (!F.c4Chegou3) return { nm: 'O Passo Gelado', d: ovo3().calor >= 60 ? 'O Brann espera na estrada do Norte.' : 'O Brann espera. (O ovo precisa de 60 de calor para a montanha: ele está a ' + ovo3().calor + '.)', run: c4Passo3 };
  if (!F.c4Fim3) return { nm: 'O Ninho', d: 'O Juiz espera no Ninho.', run: c4Ninho3 };
  return null;
});
async function c4Rachou3() {
  G.flags.c4Init3 = true; G.cap3 = 4;
  await fadeOut(16); V.scene = 'card3'; const p = cartao3(['CAPÍTULO 4', 'O Ninho do Norte'], { n: 220 }); await fadeIn(30); await p;
  G.humano3 = false; G.hora3 = Math.floor(hora3() / 1440) * 1440 + 1440 + 4 * 60;
  cena3(t => bgVale3(t, 'noite'), [atorEu(110, 176), { x: 128, y: 178, img: t => ovoArtG3(t, 1) }, atorLume3(150, 170)]); await fadeIn(20);
  await say('* Quatro da manhã. Um estalo seco dentro de você, como gelo partindo num copo.');
  await say('[Uma rachadura. Fina. Do topo até a metade da casca. — Ele está tentando SAIR.]', 'sis');
  await say('Agora? AGORA? A gente não leu o capítulo do parto! O Otávio não escreveu esse capítulo!', 'lume');
  await say('* A casca está quente. Quente demais. E a rachadura não aumenta: ela PULSA, como se o filhote tivesse desistido no meio e esperasse alguma coisa.');
  await say('* No portão, o menino da colher de pau grita que tem um dragão na estrada. Ninguém acredita. Depois todo mundo acredita.');
  G.humano3 = true;
  cena3(t => bgVale3(t, 'manha'), [atorEu(96, 172), atorLume3(132, 170), atorSp('rita', 64, 170), { x: 190, y: 182, img: t => brannArt(Math.floor(t / 40)) }]); await fadeIn(16);
  await say('* É o Brann. A pé. Com uma mochila do tamanho de uma carroça e neve nas escamas.');
  await say('Eu senti a casca rachar daqui a três vales. — Filhote do meu povo não nasce em vale de gente, mímico. Nasce no NINHO. Com calor de montanha. Com o Juiz olhando.', 'brann');
  await say('Se nascer fora, ele nasce sozinho. Dragão que nasce sozinho não sabe quem é.', 'brann');
  await say('Então a gente vai.', 'me');
  await say('O Passo Gelado. Três dias de neve. O ovo vai esfriar no caminho, e o caminho tem dono: lobo, wyrm, e gente de capa cinza que eu não conheço e não gosto.', 'brann');
  await say('[Lá a vida NÃO enche entre as lutas. Levem frascos. Escolham o caminho com cuidado: seguro, ou rico.]', 'sis');
  G.flags.c4Rachou3 = true;
}
async function c4Passo3() {
  if (ovo3().calor < 60) { await say('[Ele está a ' + ovo3().calor + '. Para a montanha, 60 no mínimo. Forja, fogueira, a luz da Lume à noite. — E não demore: a casca já rachou.]', 'sis'); return; }
  if (!G.flags.c4Brann3) {
    G.flags.c4Brann3 = true; G.humano3 = true;
    cena3(t => bgMontanha3(t), [atorEu(100, 176), atorLume3(136, 172), atorSp('rita', 66, 172), { x: 190, y: 182, img: t => brannArt(Math.floor(t / 40)) }]); await fadeIn(20);
    await say('* A estrada do Norte acaba numa parede branca. O Brann aponta para cima.');
    await say('Daqui eu ando atrás de vocês, não na frente. O Juiz precisa ver VOCÊS chegarem. — Se caírem, eu carrego. Só isso.', 'brann');
    G.trav3 = null; trav3(); for (const m of partyPadrao3()) trav3().pv[m.id] = m.mhp;
  }
  const ok = await travessia3();
  if (ok) { G.flags.c4Chegou3 = true; salvar3(); await c4Ninho3(); }
}
async function c4Ninho3() {
  if (!G.flags.c4Calor3) {
    G.humano3 = false;
    cena3(t => bgNinho3(t), [atorEu(96, 178), atorLume3(132, 176), atorSp('rita', 64, 176), { x: 186, y: 184, img: t => brannArt(Math.floor(t / 40)) }]); await fadeIn(24);
    await say('* O Portão do Ninho é uma boca na montanha. Lá dentro: calor de forno, veios de lava na parede, e um cheiro de pedra queimada que gruda na língua.');
    await say('* E então a parede do fundo abre um olho.');
    await say('* Não é parede. É uma CABEÇA. Cinza-ardósia, maior que o barracão do vale. Um olho dourado, do tamanho de uma porta, abre devagar, e fecha, e abre.');
    await say('...Um baú. — Brann, você trouxe um BAÚ para o meu Ninho.', 'juiz');
    await say('Trouxe um ovo, Ardósia. Dentro de um baú.', 'brann');
    await say('Eu tenho dois mil e trezentos anos. Eu vi a Coroa ser uma tribo de pastor. Eu vi o mar ter outro nome. Eu nunca vi um ovo chegar DENTRO de um baú. — Abre.', 'juiz');
    const O = ovo3();
    await say('* A tampa abre. O ovo está ' + (O.calor >= 70 ? 'quente, brilhando forte em ' + AF3[afMaior3()].nm.toLowerCase() + '.' : O.calor >= 40 ? 'morno, com os veios acesos mas fracos.' : 'frio. Os veios mal brilham.'));
    if (O.calor >= 70) { await say('...Quente. Cuidado de verdade. — A primeira prova, a do CALOR, ele já passou. Por causa de você, mímico. Isso me irrita.', 'juiz'); G.flags.favor4 = (G.flags.favor4 || 0) + 2; }
    else if (O.calor >= 40) { await say('Morno. Chegou vivo. Chegou cansado. — Passa. Por pouco.', 'juiz'); G.flags.favor4 = (G.flags.favor4 || 0) + 1; }
    else { await say('Frio. Vocês o trouxeram pela neve e deixaram esfriar. — Passa porque está vivo. Só por isso.', 'juiz'); }
    if (O.frio) await say('E ele já esfriou antes. Eu sinto. Ele vai lembrar. Dragão sempre lembra.', 'juiz');
    G.flags.c4Calor3 = true; salvar3();
  }
  if (G.flags.c4Palavra3 == null) await provaPalavra3();
  if (!G.flags.c4Forca3) { const ok = await provaForca3(); if (!ok) return; }
  if (!G.flags.c4Nasceu3) await nascimento3();
  if (!G.flags.c4Cinza3) { const ok = await ataqueCinza3(); if (!ok) return; }
  if (!G.flags.c4Fim3) await fimCap4_3();
}
async function provaPalavra3() {
  G.humano3 = true;
  cena3(t => bgNinho3(t), [atorEu(100, 178), atorLume3(136, 176)]); await fadeIn(14);
  await say('A segunda prova é a da PALAVRA. Eu pergunto. Você responde. Dragão não mente; mímico, eu não sei.', 'juiz');
  let pts = 0;
  const q = [
    ['Por que um baú choca o ovo de outro povo?', [{ curto: 'Porque ele estava com frio', txt: '"Porque ele estava com frio. E eu tinha onde guardar."', teste: { pericia: 'intuicao', cd: 12 } }, { curto: 'Porque eu escolhi', txt: '"Porque eu escolhi. Ninguém me mandou."', teste: { pericia: 'persuasao', cd: 14 } }, { curto: 'Não sei', txt: '"Eu não sei. Eu só não consegui não fazer."', teste: { pericia: 'vigor', cd: 13 } }]],
    ['Quando ele crescer, ele vai ser seu, ou do meu povo?', [{ curto: 'Dele mesmo', txt: '"Dele mesmo. Ele escolhe."', teste: { pericia: 'persuasao', cd: 13 } }, { curto: 'Da família', txt: '"Da família. E família pode ser dois povos."', teste: { pericia: 'intuicao', cd: 14 } }, { curto: 'Meu', txt: '"Meu. Eu chocou. Quer dizer. Eu choquei."', teste: { pericia: 'intimidacao', cd: 17 } }]],
    ['O que você é, mímico?', [{ curto: 'Um baú', txt: '"Um baú. Com gente dentro."', teste: { pericia: 'intuicao', cd: 13 } }, { curto: 'Ainda não sei', txt: '"Ainda não sei. Eu continuo mudando."', teste: { pericia: 'arcanismo', cd: 15 } }, { curto: 'Um pai', txt: '"Hoje? Um pai nervoso."', teste: { pericia: 'persuasao', cd: 12 } }]]];
  for (const [p, ops] of q) {
    await say(p, 'juiz');
    const r = await escolhaD20('* O olho do tamanho de uma porta espera.', ops, 'n');
    if (r.r && r.r.ok) { pts++; await say(['Hm.', '...Hm.', 'HM.'][pts - 1], 'juiz'); }
    else await say(['Palavra torta.', 'Você respondeu o que achou que eu queria ouvir.', 'Resposta de quem ainda tem medo.'][q.indexOf(q.find(x => x[0] === p))], 'juiz');
    if (p === 'O que você é, mímico?' && r.i === 1 && r.r && r.r.ok) { await say('Continua mudando. — Eu conheci coisas assim, mímico. Antes de nós. Não pergunte. Nós não falamos do que veio antes de nós.', 'juiz'); G.flags.pistaAntes3 = true; }
  }
  G.flags.c4Palavra3 = pts; G.flags.favor4 = (G.flags.favor4 || 0) + pts;
  await say(pts >= 2 ? 'Passou. Você fala como quem não tem nada a vender. É raro, na sua espécie. Na minha também.' : 'Passou. Mal. Mas a palavra não é a prova que importa para um ovo. A próxima é.', 'juiz');
  salvar3();
}
async function provaForca3() {
  cena3(t => bgNinho3(t), [atorEu(96, 178), atorLume3(132, 176), { x: 186, y: 184, img: t => sarcaArt(Math.floor(t / 18), '') }]); await fadeIn(14);
  await say('* Do teto do Ninho, uma dragoa desce batendo as asas. Vermelha de brasa, do tamanho de um cavalo, com espinhos no lombo e cara de quem acordou cedo para isso.');
  await say('A Guardiã do Ninho. Sarça. — Eu protejo os ovos daqui desde antes de você ser madeira, baú. Se você vai sair daqui com um dos nossos, você vai sair passando por mim.', 'sarca');
  await say('A terceira prova é a da FORÇA. Não precisa vencer, mímico. Precisa NÃO SOLTAR. — Mas seria bom vencer.', 'juiz');
  await say('[CHEFE: Sarça é de BRASA: resiste a fogo, é FRACA A GEADA. O Sopro de Brasa queima em área; "Coração do Vulcão" é preparado: saia das casas vermelhas. Golpe de fogo no baú AQUECE o ovo... e conta na afinidade.]', 'sis');
  for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; }
  const r = await lutaVila3({ inimigos: ['sarca'], seed: 4401, bioma: 'pedreira', ninho: true, bgPerda: t => bgNinho3(t), hora: 13 * 60, obrigatoria: true, tensao: 10 });
  cena3(t => bgNinho3(t), [atorEu(96, 178), atorLume3(132, 176), { x: 186, y: 188, img: t => sarcaArt(0, '') }]); await fadeIn(14);
  await say('* A Sarça pousa, ofegante, com a cauda enrolada em volta das patas. Ela olha para você por muito tempo.');
  await say('...Você não soltou. Nem quando eu queimei a sua tampa. — Tá. Tá bom. Passou.', 'sarca');
  G.flags.c4Forca3 = true; G.flags.favor4 = (G.flags.favor4 || 0) + 2; salvar3(); return true;
}
async function nascimento3() {
  G.humano3 = false;
  cena3(t => { bgNinho3(t, true); luz3(W / 2, 170, 80, AF3[afMaior3()].c, 0.3 + Math.sin(t / 10) * 0.1); }, [atorEu(110, 178), atorLume3(146, 176), { x: 128, y: 182, img: t => ovoArtG3(t, 2) }]); await fadeIn(24);
  await say('* No centro do Ninho, uma bacia de basalto quente. O Juiz sopra devagar, e o ar fica com cor de brasa.');
  await say('Põe ele na pedra. E fica perto. Ele vai procurar o calor que conhece primeiro.', 'juiz');
  await say('* A casca racha de vez. Um pedaço cai. Depois outro. Lá de dentro, um focinho. Um olho, enorme, molhado, piscando para a luz do Ninho.');
  const el = afMaior3(), E = EL_FILHOTE3[el];
  await say('* Ele é ' + { brasa: 'vermelho de brasa, com a barriga cor de pão saindo do forno', luz: 'claro como a luz da Lume, com escamas que brilham quando ele respira', geada: 'azul de gelo, com a barriga branca, e solta fumacinha fria quando espirra', faisca: 'violeta, com faíscas pulando entre os chifrinhos', ambar: 'cor de âmbar, morno, translúcido nas asinhas, como o vidro de uma lanterna' }[el] + '.');
  await say('* Ele olha para o Juiz. Olha para a Lume. Olha para o Brann. E anda, tropeçando nas próprias asas, até a sua tampa. E entra.');
  await say('[Ele... ele veio PARA DENTRO. Para perto de mim. — Ele conhece a minha voz. Eu falei com ele todos os dias.]', 'sis');
  await say('Dragão de ' + E.nm.toUpperCase() + '. — Do jeito que vocês esquentaram. É sempre assim. É sempre culpa de quem chocou.', 'juiz');
  await say('Ele precisa de um nome. Nome de dragão quem dá é quem chocou. Pensa bem: ele vai carregar esse nome por mil anos.', 'brann');
  let nm = '';
  for (let i = 0; i < 3 && !nm; i++) nm = ((await textInput('O nome do filhote', { brasa: 'Tição', luz: 'Lampião', geada: 'Orvalho', faisca: 'Estalo', ambar: 'Mel' }[el], 12, 'Como ele vai se chamar? (até 12 letras)')) || '').trim();
  nm = nm || 'Filhote';
  const m = nasceFilhote3(nm);
  sfx('item'); shake(4);
  await say(nm + '.', 'me');
  await say('* ' + nm + ' espirra ' + { brasa: 'uma faísca', luz: 'uma luzinha', geada: 'um floco de neve', faisca: 'um estalinho', ambar: 'um bafo morno' }[el] + ' e dorme na hora, dentro da sua tampa, enrolado.');
  await say('...' + nm + '. — Que nome de gente. — Gostei.', 'juiz');
  await say('[O FILHOTE entrou no grupo. Ele luta SEMPRE junto (não ocupa lugar na formação), cresce lutando e, no nível 12, fica grande. Técnicas: ' + tecsDe3(m).map(k => TEC3[k].nm).join(', ') + '.]', 'sis');
  if ((G.flags.favor4 || 0) >= 5) { darEquip3('dentePai'); await say('* O Juiz arranca um dente com a língua, um dente do tamanho de uma faca, e joga aos seus pés. "Para lembrar de onde ele veio." (Dente de Ardósia)'); }
  G.flags.c4Nasceu3 = true; salvar3();
}
async function ataqueCinza3() {
  G.humano3 = true;
  cena3(t => bgNinho3(t, true), [atorEu(100, 178), atorLume3(136, 176), { x: 118, y: 184, img: t => filhoteArt3(Math.floor(t / 14), elF3(), '', 1) }, { x: 196, y: 182, img: t => cinzaArt(0, '') }]); await fadeIn(16);
  await say('* A festa no Ninho dura até as brasas baixarem. Então todas as brasas baixam ao mesmo tempo.');
  await say('* No portão, uma figura alta, de capa cinza que não reflete a lava. Uma máscara lisa, sem boca, sem olho. Ela não entrou. Ela simplesmente ESTÁ lá.');
  await say('Boa noite. — Eu vim buscar o lote.', 'cinza');
  await say('O lote dormiu dentro de mim e tem nome. Você chegou tarde.', 'me');
  await say('Eu nunca chego tarde. Eu nunca chego cedo. Eu chego. — Eu não perco, dobrador. Você pode bater em mim a noite inteira. Pergunte aos meus.', 'cinza');
  await say('Ardósia! O Juiz!', 'lume');
  await say('O Juiz não se mexe há trezentos anos, menina. Ele só abre o olho. — Brann foi ao portão de baixo. Vocês têm que segurar até ele subir.', 'sarca');
  await say('[SOBREVIVER 6 RODADAS. Ele NÃO leva dano. Ele quer o FILHOTE: se o filhote cair, acabou. Tiago com Interpor, a Rita na frente, a Lume curando. Na rodada 4 o BRANN chega, e você controla ele.]', 'sis');
  for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; }
  const r = await lutaVila3({ inimigos: ['cinza', 'vigia', 'vigia'], seed: 4501, bioma: 'pedreira', ninho: true, bgPerda: t => bgNinho3(t), hora: 23 * 60, obrigatoria: true, sobreviver: 6, brann: 4, protege: 'filhote', tensao: 20 });
  cena3(t => bgNinho3(t, true), [atorEu(96, 178), atorLume3(132, 176), { x: 114, y: 184, img: t => filhoteArt3(Math.floor(t / 14), elF3(), '', 1) }, { x: 156, y: 186, img: t => brannArt(Math.floor(t / 40)) }, { x: 204, y: 182, img: t => cinzaArt(0, '') }]); await fadeIn(14);
  await say('* O Brann está entre vocês e o Cinza, ofegando, com o punho de chumbo rachado. O Cinza olha para o punho. Depois para o filhote. Depois para você.');
  await say('Hm. — Eu não perco, dobrador. Eu ADIO.', 'cinza');
  await say('Quem te manda?', 'me');
  await say('A luz. — Boa noite, ' + (filhote3() ? filhote3().nome : 'pequeno') + '.', 'cinza');
  await say('* E ele não está mais lá. Nenhum passo. Nenhuma pegada na cinza do chão.');
  await say('[...A luz. Ele disse "a luz". — Eu vou fingir que não ouvi. Por enquanto.]', 'sis');
  G.flags.c4Cinza3 = true; salvar3(); return true;
}
async function fimCap4_3() {
  G.humano3 = true;
  cena3(t => bgMontanha3(t, 'manha'), [atorEu(100, 176), atorLume3(136, 172), atorSp('rita', 66, 172), { x: 118, y: 182, img: t => filhoteArt3(Math.floor(t / 14), elF3(), '', 1) }, { x: 190, y: 182, img: t => brannArt(Math.floor(t / 40)) }]); await fadeIn(20);
  await say('* Na saída do Ninho, a Sarça e o Brann. Atrás deles, no fundo da montanha, o olho do Juiz, aberto.');
  await say('Os dragões do Norte não entram na briga de gente. Nunca entraram. — Mas um dos nossos está no seu vale agora. Se alguém tocar nele, a montanha DESCE.', 'sarca');
  await say('Eu vou com vocês até a estrada. Depois eu volto para Auren. Tem uma cadeira lá que alguém anda riscando. — Eu quero ver quem.', 'brann');
  await say('* ' + filhote3().nome + ' acorda, bocejа, e tenta morder o rabo da Sarça. Ela deixa.'.replace('bocejа', 'boceja'));
  G.flags.c4Fim3 = true;
  for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; }
  G.hora3 = Math.floor(hora3() / 1440) * 1440 + 1440 * 3 + 9 * 60;
  if (!G.flags.c4FimCard3) {
    G.flags.c4FimCard3 = true; await fadeOut(20); V.scene = 'card3';
    const p = cartao3(['FIM DO CAPÍTULO 4', 'O Ninho do Norte'], { n: 220 }); await fadeIn(20); await p;
    await cartao3(['Em Auren, atrás de uma cortina,', 'uma luz que não pisca', 'ouve a palavra "adio"', '', 'e, pela primeira vez em muito tempo,', 'tremula.'], { n: 380 });
    await cartao3(['Capítulo 5 em produção.', '', 'O vale continua aberto,', 'e agora tem um dragão.'], { n: 300 });
    await fadeOut(16);
  }
  salvar3();
}
// conversas
CONV_EXTRA3.push({ k: 'filhote', label: 'O filhote', cond: () => !!filhote3(), run: async n => { const nm = filhote3().nome, L = ['* ' + nm + ' sobe na sua tampa e dorme. Isso não é uma conversa. Você não se importa.', '* ' + nm + ' traz uma pedra, larga aos seus pés, e espera. Você não sabe o que fazer com a pedra. Ele também não. Vocês ficam felizes assim.', '* Você conta para ' + nm + ' do dia em que ele era um ovo e um homem de cartola tentou vender ele. Ele morde o ar, bravo, do tamanho dele.']; await say(L[(n - 1) % L.length]); } });
CONV_EXTRA3.push({ k: 'brannV', label: 'Brann', cond: () => !!G.flags.c4Brann3 && !G.flags.c4Fim3, run: async n => { const L = ['Eu dormi numa ponte uma vez. Acabou uma guerra. Não foi de propósito. Eu só estava cansado.', 'O Juiz é meu tataravô. Ou tatatataravô. Ele perdeu a conta. Eu perdi o respeito por ele aos quinhentos anos.', 'Gente de capa cinza no meu Norte. Eu não gosto. Eu não gosto de coisa que não faz barulho.']; await say(L[(n - 1) % L.length], 'brann'); } });
// ---------- save: o ovo (bug antigo: o calor/afinidade não iam para o save) e a travessia ----------
{ const _sv4 = salvar3; salvar3 = function () { _sv4.apply(this, arguments); try { const o = JSON.parse(localStorage.getItem(SAVE3) || '{}'); o.ovo3 = G.ovo3; o.trav3 = G.trav3; localStorage.setItem(SAVE3, JSON.stringify(o)); } catch (e) { } }; }
