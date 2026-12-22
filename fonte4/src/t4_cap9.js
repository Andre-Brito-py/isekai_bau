// ================= T4 · CAPÍTULO 9 — O CÉU FECHADO =================
// Depois do casamento, o vento para no mundo inteiro: roupa não seca, navio não sai, passarinho anda a pé. Ermo pôs o SINO
// (levado no Cap. 6), SEM VOZ, de guarda na torre da GAIOLA, no pico do Norte: sem a voz do Sino, os ventos não acordam.
// Poder novo: VOO (Gaia adulta leva o grupo; "Voar com <Gaia>" no bolso) e SOPRAR O VENTO (as correntes paradas entre as
// ilhas de nuvem voltam a correr com um sopro do baú). Antes do Sino tocar, o céu está FECHADO: as lutas daqui usam o AR
// PARADO do Cap. 6 (cfg.parado6). Depois, cfg.vento9 (o vento vira de 3 em 3 rodadas; na 3ª, a RAJADA empurra todo mundo
// que não é chefe uma casa; quem bate na borda leva 3%). Aliados: o Caio e o Beto.
// Etapas (G.flags.c9m4): 0 o céu parado (a Casa do Baú: o Caio, o Beto, a Irmã Celeste com a exigência da Igreja: a Gaiola
// tem de ser GUARDADA; o Nando conta o que sabe) · 1 a Ilha do Pouso (aprender a Soprar o Vento) · 2 as Ilhas Soltas: a
// AVE-TROVÃO PARADA (mini-chefe, rende 40%) segura as correntes da ilha da torre · 3 a Torre: O SINO SEM VOZ (chefe; rende
// 40% e o Soprar devolve a voz; o Sino VOLTA para o baú) · 4 a GAIOLA: gaiola9 'guardada' (nome; "Chamar <nome>" no Invocar
// Guardado; golpe-lenda CÉU FECHADO) | 'solta' (ela vai fundar os Ventaneiros nas ilhas de nuvem; volta no Cap. 11); o SOPRO
// DO VÃO aparece, antigo e cansado: "Você é o último." · 5 fim (próximo: A Pele Velha).
// Arte da Gaiola: folhas do usuário (v41; arte/gaiola/extrai_gaiola.py -> t4_arte_gaiola.js, ga_s_* selada e ga_l_* liberta).
GRUPO12.ceu9 = ['ceuA', 'ceuB', 'torre9'];
TEMA12.ceu9 = { base: ',', cor: { ',': '#e4ecf6', ';': '#cddcee', '~': '#7aa8dc', '.': '#9a7048', 'X': '#6a7a9a', 'W': '#e4ecf6', '#': '#a8b8d0', 't': '#c8d4e4' } };
const c9 = () => G.flags.c9m4 || 0;
const ehCeu9 = () => REINO4.grupo === 'ceu9';
const vento9 = () => G.flags.vento9 || (G.flags.vento9 = { a1r: 1, b1r: 1, b4: 1 });
const nmGaiola9 = () => G.flags.gaiolaNome9 || 'a Gaiola';
const iaOk9 = k => !!(IA3ok && IA3[k] && IA3[k].length);

// ---------- arte (provisória onde falta folha) ----------
function aveArt9(f, cor, alto) {   // uma andorinha parada no meio do voo (ou viva, se cor = null)
  const k = 'ave9' + (f % 2) + (cor || '') + (alto || 0); if (A3[k]) return A3[k]; const P = new Pix(34, 26), b = f % 2, C = ramp(cor || '#3a4a6a');
  P.ball(17, 15, 7, 5, C, { amb: 0.6 }); P.ball(17, 17, 5, 3, ramp('#e8e8f0')); P.ball(24, 12, 4, 4, C); P.rect(27, 12, 3, 1, '#e8a040'); P.p(25, 11, '#ffffff');
  for (let i = 0; i < 8; i++) { P.rect(4 + i * 1.5, 8 + (b ? i : 8 - i) * 0.6, 2, 2, C[1]); } P.rect(4, 17, 5, 2, C[1]); P.rect(2, 19, 3, 2, C[2]);
  let c = P.outline().canvas(); if (alto) c = escH5(c, alto); return A3[k] = c; }
function aveGrandeArt9(f) {   // A AVE-TROVÃO: um pássaro do tamanho de um ônibus, listras amarelas de raio, parado no meio do grito
  const k = 'avg9' + (f % 2); if (A3[k]) return A3[k]; const P = new Pix(96, 76), b = f % 2, C = ramp('#5a6a8a'), Y = ramp('#f0d040');
  for (const d of [-1, 1]) { for (let i = 0; i < 16; i++) P.rect(48 + d * (14 + i * 2), 30 - i * (b ? 1.2 : 0.9) + (i > 10 ? (i - 10) * 2 : 0), 3, 6 + (i % 3), C[1 + (i % 2)]); for (let i = 0; i < 5; i++) P.rect(48 + d * (18 + i * 5), 30 - i * 3, 2, 3, Y[1]); }
  P.ball(48, 42, 14, 16, C, { amb: 0.5 }); P.ball(48, 48, 9, 9, ramp('#d8dce8')); P.ball(48, 20, 9, 9, C, { amb: 0.6 }); P.rect(44, 20, 8, 3, Y[1]); P.rect(46, 24, 4, 6, '#e8a040'); P.rect(47, 29, 2, 2, '#c87020');
  P.rect(43, 17, 2, 2, '#ffffff'); P.rect(51, 17, 2, 2, '#ffffff'); for (let i = 0; i < 3; i++) P.rect(42 + i * 5, 2 + i, 2, 8, Y[2]); P.rect(40, 58, 4, 12, '#e8a040'); P.rect(52, 58, 4, 12, '#e8a040');
  return A3[k] = tint4(P.outline().canvas(), '#c8d4e8', 0.45); }
function gradeArt9(f) {   // a GRADE VIVA: barras de latão da Gaiola que criaram pernas e um olho de cadeado
  const k = 'grd9' + (f % 2); if (A3[k]) return A3[k]; const P = new Pix(36, 46), b = f % 2, L = ramp('#8a7a3a');
  P.ball(18, 10, 13, 8, L, { amb: 0.6 }); for (let i = 0; i < 6; i++) P.rect(7 + i * 4, 10, 2, 26, L[i % 2 ? 1 : 2]); P.rect(5, 34, 26, 4, L[1]); P.rect(5, 18, 26, 2, L[2]);
  P.ball(18, 24, 5, 5, ramp('#6a5a2a')); P.rect(16, 22, 4, 4, '#a8e0ff'); P.rect(17, 23, 2, 2, '#1a2a4a'); P.rect(8 - b, 38, 4, 7, L[2]); P.rect(24 + b, 38, 4, 7, L[2]); P.rect(17, 0, 2, 4, L[1]);
  return A3[k] = P.outline().canvas(); }
function nuvemArt9(f, parada) {   // a NUVEM PARADA: uma nuvenzinha de cara emburrada (de pé no ar, sem vento para empurrar)
  const k = 'nuv9' + (f % 2) + (parada ? 'p' : ''); if (A3[k]) return A3[k]; const P = new Pix(40, 30), b = f % 2, N = ramp('#dde6f2');
  P.ball(14, 18, 10, 8, N, { amb: 0.7 }); P.ball(26, 17, 11, 9, N, { amb: 0.7 }); P.ball(20, 11, 9, 8, N, { amb: 0.8 }); P.rect(6, 22, 28, 5, N[1]);
  P.rect(15, 15, 2, 2, '#3a4a6a'); P.rect(24, 15, 2, 2, '#3a4a6a'); P.rect(18, 20 + b, 5, 1, '#3a4a6a'); P.rect(12, 12, 4, 1, '#3a4a6a'); P.rect(25, 12, 4, 1, '#3a4a6a');
  for (let i = 0; i < 4; i++) P.rect(9 + i * 7, 27, 1, 2 + ((i + b) % 2), '#8ab0e0'); return A3[k] = P.outline('#8a9ab4').canvas(); }
function gaiolaArt9(f, aberta) {   // A GAIOLA SELADA (provisória): cúpula de latão esverdeado, vento preso com dois olhos, cadeado com selo
  if (iaOk9('ga_s_frente')) { const c = escH5(iaq('ga_s_frente', aberta ? 0 : f % 4), 70); if (!aberta) return c; return c._vaz9 || (c._vaz9 = tint4(c, '#5a5a4a', 0.5)); }   // aberta = a gaiola vazia, sem o vento dentro
  const k = 'gai9' + (f % 4) + (aberta ? 'a' : ''); if (A3[k]) return A3[k]; const P = new Pix(48, 70), L = ramp('#7a8a5a'), V = ramp('#b8d4f0');
  if (!aberta) { for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.28 + f * 0.4; P.rect(24 + Math.cos(a) * (6 + i % 5), 38 + Math.sin(a) * (8 + i % 6), 3, 2, V[i % 3]); } P.rect(19, 34, 3, 3, '#e8f8ff'); P.rect(27, 34, 3, 3, '#e8f8ff'); P.rect(20, 35, 1, 1, '#2a4a7a'); P.rect(28, 35, 1, 1, '#2a4a7a'); }
  P.ball(24, 18, 18, 12, L, { amb: 0.5 }); P.rect(6, 18, 36, 3, L[2]); for (let i = 0; i < 9; i++) P.rect(7 + i * 4, 20, 2, 40, L[i % 2 ? 1 : 2]); P.rect(4, 58, 40, 5, L[1]); P.rect(6, 63, 4, 5, L[2]); P.rect(38, 63, 4, 5, L[2]);
  P.rect(22, 0, 4, 7, L[1]); P.rect(20, 0, 3, 2, L[2]);
  if (!aberta) { P.ball(24, 52, 4, 4, ramp('#a87a3a')); P.rect(22, 51, 4, 3, '#2a3a8a'); for (let i = 0; i < 6; i++) { P.p(14 + i * 4, 48 + (i % 2) * 4, '#a8a8b8'); P.p(16 + i * 3, 56 - (i % 2) * 3, '#a8a8b8'); } }
  else { P.rect(30, 40, 12, 18, 'rgba(0,0,0,0)'); P.rect(40, 36, 2, 22, L[2]); }
  return A3[k] = P.outline().canvas(); }
function gaiolaLibArt9(f) {   // A GAIOLA LIBERTA (provisória): figura de vento, corpete de grades abertas, asas brancas de ponta azul
  if (iaOk9('ga_l_frente')) return escH5(iaq('ga_l_frente', f % 4), 74);
  const k = 'gal9' + (f % 2); if (A3[k]) return A3[k]; const base = tint4(escH5(humano13('dama').f[0], 62), '#d8ecff', 0.55), c = mk(base.width + 44, base.height + 8), x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  const b = f % 2; for (const d of [-1, 1]) for (let i = 0; i < 7; i++) { x.fillStyle = i > 4 ? '#3a5a9a' : '#f4f8ff'; x.fillRect(c.width / 2 + d * (8 + i * 3) - (d < 0 ? 3 : 0), 14 + i * 2 - b * 2, 3, 22 - i * 2); }
  x.drawImage(base, 22, 4 + b); x.fillStyle = '#8a9a5a'; for (let i = 0; i < 4; i++) x.fillRect(22 + base.width / 2 - 7 + i * 4, 4 + base.height * 0.3 + b, 1, 10); x.fillRect(22 + base.width / 2 - 2, 2 + b, 4, 3); return A3[k] = c; }
function soproVaoArt9(t) {   // O SOPRO DO VÃO: um dragão feito de espaço, comprido como uma cordilheira; dentro dele, estrelas paradas e um rio de luz
  const k = 'svao9'; let c = A3[k]; if (!c) { const Wc = 300, Hc = 150; c = A3[k] = mk(Wc, Hc); const x = c.getContext('2d');
    const corpo = new Path2D(), pts = [];
    for (let i = 0; i <= 60; i++) { const u = i / 60, px = 20 + u * 230, py = 96 + Math.sin(u * 6.6) * 22 - u * 30, r = 4 + Math.sin(Math.min(1, u * 1.3) * 3.14) * 15 * (0.4 + u * 0.6); pts.push([px, py, r]); corpo.moveTo(px + r, py); corpo.arc(px, py, r, 0, 6.29); }
    const [hx, hy] = pts[60]; corpo.moveTo(hx, hy); corpo.ellipse(hx + 14, hy - 6, 22, 12, -0.3, 0, 6.29); corpo.moveTo(hx + 30, hy - 8); corpo.lineTo(hx + 46, hy - 4); corpo.lineTo(hx + 30, hy + 2); corpo.closePath();
    for (const [a, b, d] of [[hx + 4, hy - 14, -1], [hx + 14, hy - 16, 1]]) { corpo.moveTo(a, b); corpo.quadraticCurveTo(a - 10 + d * 4, b - 24, a - 22, b - 30); corpo.lineTo(a + 4, b - 2); corpo.closePath(); }
    const asa = (bx0, by0, esc) => { corpo.moveTo(bx0, by0); corpo.quadraticCurveTo(bx0 - 30 * esc, by0 - 90 * esc, bx0 - 80 * esc, by0 - 110 * esc); for (let i = 0; i < 4; i++) corpo.quadraticCurveTo(bx0 - (70 - i * 18) * esc, by0 - (70 - i * 10) * esc, bx0 - (60 - i * 18) * esc, by0 - (100 - i * 22) * esc); corpo.lineTo(bx0 + 20 * esc, by0); corpo.closePath(); };
    asa(pts[34][0], pts[34][1] - 6, 0.95); asa(pts[24][0], pts[24][1] - 4, 0.75);
    const gr = x.createLinearGradient(0, 0, 0, Hc); gr.addColorStop(0, '#2a1e58'); gr.addColorStop(1, '#0c0a1c'); x.fillStyle = gr; x.fill(corpo);
    x.save(); x.clip(corpo); for (let i = 0; i < 260; i++) { const px = (i * 97) % Wc, py = (i * 61 + (i >> 3) * 7) % Hc; x.fillStyle = i % 9 === 0 ? '#ffd890' : i % 4 ? '#e8e4ff' : '#9a8aff'; x.fillRect(px, py, i % 17 === 0 ? 2 : 1, i % 17 === 0 ? 2 : 1); }
    x.strokeStyle = 'rgba(200,190,255,0.5)'; x.lineWidth = 3; x.beginPath(); pts.forEach(([px, py], i) => i ? x.lineTo(px, py) : x.moveTo(px, py)); x.stroke(); x.strokeStyle = 'rgba(255,240,200,0.7)'; x.lineWidth = 1; x.stroke(); x.restore();
    x.strokeStyle = 'rgba(170,160,255,0.55)'; x.lineWidth = 1; x.stroke(corpo); x.fillStyle = '#ffd890'; x.fillRect(Math.round(hx + 18), Math.round(hy - 9), 4, 2); x.fillStyle = '#fff4d0'; x.fillRect(Math.round(hx + 19), Math.round(hy - 9), 1, 1); }
  return c; }
function sinoMudoArt9(t) { let c = null; try { c = sinoArt11(t, '', false); } catch (e) { } if (!c) return mk(8, 8); const k = '_mud9'; return c[k] || (c[k] = tint4(c, '#9aa4b8', 0.55)); }
function bgCeu9(t, hora) {
  ceu3(t, hora || 'dia'); for (let i = 0; i < 9; i++) { const x = ((i * 71 + t * (0.2 + (i % 3) * 0.1)) % (W + 120)) - 60, y = 30 + (i * 23) % 110; bx.fillStyle = 'rgba(255,255,255,0.75)'; bx.beginPath(); bx.ellipse(x, y, 30 + (i % 3) * 10, 8, 0, 0, 7); bx.fill(); }
  bx.fillStyle = '#d8e4f2'; bx.fillRect(0, 160, W, H - 160); bx.fillStyle = '#e4ecf6'; bx.beginPath(); bx.ellipse(W / 2, 200, W * 0.7, 46, 0, 0, 7); bx.fill(); bx.fillStyle = '#cddcee'; bx.beginPath(); bx.ellipse(W / 2, 210, W * 0.55, 30, 0, 0, 7); bx.fill(); vinheta3(0.2); }
function bgTorre9(t, aberto) { bgCeu9(t, aberto ? 'tarde' : 'dia'); bx.fillStyle = '#7a8a9a'; bx.fillRect(0, 168, W, H - 168); for (let x = 0; x < W; x += 20) { bx.fillStyle = '#8a9aaa'; bx.fillRect(x, 168, 18, 4); }
  const g = gaiolaArt9(Math.floor(t / 30), !!aberto); bx.drawImage(g, Math.round(W / 2 + 40), 60); bx.fillStyle = '#5a5a6a'; bx.fillRect(Math.round(W / 2 + 40 + g.width / 2) - 1, 0, 2, 60); }
const atGaiola9 = (x, y) => ({ x, y, img: t => gaiolaArt9(Math.floor(t / 30), false) });
const atGaiolaL9 = (x, y) => ({ x, y, img: t => gaiolaLibArt9(Math.floor(t / 26)) });
const atSinoM9 = (x, y) => ({ x, y, img: t => sinoMudoArt9(t) });
const atSino9 = (x, y) => ({ x, y, img: t => { try { return sinoArt11(t, '', false) || mk(8, 8); } catch (e) { return mk(8, 8); } } });
// o retrato muda com a fala (folhas do usuário: 8 rostos de cada forma). Selada: neutra, triste, brava, assustada, curiosa,
// esperançosa, cansada, olhos fechados. Liberta: neutra, sorriso, brava, assustada, triste, rindo, desconfiada, olhos fechados.
let FALA_GA9 = '';
{ const _sayG = say; say = function (text, who) { if (who === 'gaiola9') FALA_GA9 = text; return _sayG.apply(this, arguments); }; }
function rostoGa9() { const s = FALA_GA9 || '', lib = !!G.flags.gaiola9;
  if (lib && iaOk9('ga_l_rosto')) { let i = 0; if (/acaba|sabia|Que bom|venho/.test(s)) i = 1; else if (/Ele tenta|Ninguém prende/.test(s)) i = 2; else if (/\?/.test(s)) i = 6; else if (/mil anos|Mil anos/.test(s)) i = 4; else if (/VENTANEIROS|rindo|Tem vento/.test(s)) i = 5; return iaq('ga_l_rosto', i); }
  if (iaOk9('ga_s_rosto')) { let i = 0; if (/Ninguém nunca|menos o meu|inveja/.test(s)) i = 1; else if (/Ermo|Ele tenta/.test(s)) i = 2; else if (/Tem céu|\?/.test(s)) i = 4; else if (/O céu\. Só o céu|Então eu vou/.test(s)) i = 5; else if (/Mil anos|mil anos/.test(s)) i = 6; return iaq('ga_s_rosto', i); }
  return retratoDe3('gaiola9', () => gaiolaArt9(0, false), 8, 22); }
WHO.gaiola9 = { name: () => (G.flags.gaiolaNome9 || 'A Gaiola'), voice: () => sfx('blipTri', 880), col: '#d8ecff', edge: '#5a8ad0', portrait: () => rostoGa9() };
WHO.soproVao9 = { name: () => 'O Sopro do Vão', voice: () => sfx('blipLow', 90), col: '#c8c0ff', edge: '#3a2a8a' };
// decorações dos mapas do céu
{ const _da9 = decoArt12; decoArt12 = function (o, t, noite) {
  const P = (w, h) => { const c = mk(w, h); return [c, c.getContext('2d')]; };
  switch (o.k) {
    case 'nuvem9': { const k = 'nvd9' + ((o.x + o.y) % 3); if (A3[k]) return A3[k]; const [c, g] = P(48, 20); g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(16, 12, 14, 7, 0, 0, 7); g.ellipse(30, 10, 14, 8, 0, 0, 7); g.fill(); return A3[k] = c; }
    case 'corrente9': { const id = (((CIDADES12[CID12.ult[REINO4.grupo]] || {}).ventos || []).find(v => v.x === o.x && v.y === o.y) || {}).id, on = id && vento9()[id], [c, g] = P(24, 24);
      for (let i = 0; i < 10; i++) { const a = (on ? t / 6 : 0) + i * 0.63, r = 3 + i; g.fillStyle = on ? (i % 2 ? '#ffffff' : '#bfe0ff') : '#a8b4c8'; g.fillRect(Math.round(12 + Math.cos(a) * r * 0.9), Math.round(12 + Math.sin(a) * r * 0.5), 2, 1); } return c; }
    case 'cataVento9': { const on = c9() >= 4, [c, g] = P(20, 34); g.fillStyle = '#5a5a6a'; g.fillRect(9, 10, 2, 24); const a = on ? t / 5 : 0.4; g.fillStyle = '#c8a040'; for (let i = 0; i < 4; i++) { const q = a + i * 1.57; g.fillRect(Math.round(10 + Math.cos(q) * 6) - 1, Math.round(10 + Math.sin(q) * 6) - 1, 3, 3); } return c; }
    case 'gaiola9': { const aberta = G.flags.gaiola9 === 'solta', gg = gaiolaArt9(Math.floor(t / 30), aberta || c9() >= 5); return gg; }
  }
  return _da9.apply(this, arguments); }; }
{ const _sg9 = sprGente12; sprGente12 = function (n, t) {
  if (n && n.p === 'aveParada9') return aveArt9(0, '#b8c4d8');
  if (n && n.p === 'aveP9') return aveArt9(Math.floor(t / 10), '#a8b4cc');
  if (n && n.p === 'gradeViva9') return gradeArt9(Math.floor(t / 20));
  if (n && n.p === 'nuvemP9') return nuvemArt9(Math.floor(t / 24), true);
  return _sg9.apply(this, arguments); }; }
Object.assign(NOME12, { aveParada9: 'Olhar', aveP9: 'Andorinha Parada', gradeViva9: 'Grade Viva', nuvemP9: 'Nuvem Parada' });

// ---------- inimigos ----------
Object.assign(INIM3, {
  aveP9: { nome: 'Andorinha Parada', prendido4: true, mhp: 6400, atkF: 3800, atkM: 900, defF: 50, defM: 70, vel: 17, ten: 30, des: 12, ps: 5, ia: 'longe', alcance: 3, spr: (t, s) => aveArt9(Math.floor(t / 8), '#a8b4cc', 30), xp: 440 },
  gradeViva9: { nome: 'Grade Viva', cap: true, mhp: 10400, atkF: 4100, atkM: 300, defF: 170, defM: 70, vel: 9, ten: 50, des: 8, ps: 3, ia: 'cao', spr: (t, s) => gradeArt9(Math.floor(t / 20)), xp: 520 },
  nuvemP9: { nome: 'Nuvem Parada', cap: true, mhp: 7400, atkF: 700, atkM: 3900, defF: 60, defM: 110, vel: 13, ten: 30, des: 10, ps: 3, ia: 'longe', alcance: 3, spr: (t, s) => nuvemArt9(Math.floor(t / 24), true), xp: 460 },
  aveTrovao9: { nome: 'A Ave-Trovão Parada', chefe: true, prendido4: true, mhp: 22000, atkF: 4300, atkM: 4500, defF: 90, defM: 100, vel: 15, ten: 70, des: 10, ps: 4, ia: 'longe', alcance: 5, spr: (t, s) => escH5(aveGrandeArt9(Math.floor(t / 20)), 80), xp: 5200 },
  sinoMudo9: { nome: 'O Sino Sem Voz', chefe: true, prendido4: true, mhp: 23500, atkF: 4400, atkM: 2400, defF: 120, defM: 100, vel: 11, ten: 90, des: 10, ps: 3, ia: 'cao', spr: (t, s) => escH5(sinoMudoArt9(t), 76), xp: 10500 }
});
Object.assign(RES3, { aveP9: { faisca: -20, geada: 10 }, gradeViva9: { fisico: 30, faisca: -40 }, nuvemP9: { fisico: 30, brasa: -30, faisca: 20 }, aveTrovao9: { faisca: 70, geada: -30 }, sinoMudo9: { fisico: 10, faisca: -30, vao: 0 } });
Object.assign(ESC3, { aveP9: 3, gradeViva9: 4, nuvemP9: 3, aveTrovao9: 9, sinoMudo9: 12 });
Object.assign(FRAQ_FIS3, { aveP9: ['corte'], gradeViva9: ['mordida'], nuvemP9: ['corte'], aveTrovao9: ['corte'], sinoMudo9: ['mordida'] });
Object.assign(XP3, { aveP9: 440, gradeViva9: 520, nuvemP9: 460, aveTrovao9: 5200, sinoMudo9: 10500 });
Object.assign(COBRE3, { aveP9: 0, gradeViva9: 60, nuvemP9: 30, aveTrovao9: 0, sinoMudo9: 0 });
Object.assign(DROP3, { gradeViva9: [['engrenagem6', 0.3], ['frasco', 0.1]], nuvemP9: [['orvalho5', 0.3]], aveP9: [['plumaA4', 0.08]] });
MOVES3.aveP9 = [{ nm: 'Mergulho Parado', alc: [1, 3], pow: 1.05, def: { k: 'desvio' }, p: 3 }, { nm: 'Bicada no Olho', alc: [1, 1], pow: 0.8, def: { k: 'anel' }, st: ['azar', 1, 45], p: 2, rec: 2 }];
MOVES3.gradeViva9 = [{ nm: 'Barra de Latão', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, st: ['quebrado', 1, 40], p: 3 }, { nm: 'Fechar a Grade', alc: [1, 1], pow: 0.8, def: { k: 'agarrao' }, prende: true, st: ['enraizado', 1, 60], p: 2, rec: 2 }];
MOVES3.nuvemP9 = [{ nm: 'Garoa Parada', alc: [1, 3], pow: 0.95, tipo: 'geada', def: { k: 'desvio' }, st: ['molhado', 2, 60], p: 3 }, { nm: 'Neblina', alc: [1, 3], pow: 0.7, largo: true, tipo: 'geada', def: { k: 'seq', n: 4 }, st: ['lento', 1, 50], p: 2, rec: 2 }];
MOVES3.aveTrovao9 = [{ nm: 'Raio Engolido', alc: [1, 5], pow: 1.0, tipo: 'faisca', def: { k: 'desvio' }, st: ['tonto', 1, 40], p: 3 }, { nm: 'Asa de Tempestade', alc: [1, 3], pow: 0.8, largo: true, tipo: 'faisca', def: { k: 'seq', n: 5 }, p: 2, rec: 2 },
  { nm: 'O Grito Que Não Saiu', alc: [1, 4], pow: 1.75, tipo: 'faisca', def: { k: 'anel' }, prep: true, p: 1, rec: 4 }];
MOVES3.sinoMudo9 = [{ nm: 'Badalada Muda', alc: [1, 2], pow: 1.1, def: { k: 'anel' }, st: ['tonto', 1, 45], p: 3 }, { nm: 'Dobre Sem Som', alc: [1, 3], pow: 0.8, largo: true, def: { k: 'seq', n: 4 }, st: ['quebrado', 2, 55], p: 2, rec: 2 },
  { nm: 'O Silêncio Inteiro', alc: [1, 3], pow: 1.8, def: { k: 'anel' }, prep: true, st: ['selado', 1, 70], p: 1, rec: 4 }];
Object.assign(LUTA4, {
  andorinhas9: { nm: 'Andorinhas Paradas', inimigos: ['aveP9', 'aveP9'], bioma: 'clareira', seed: 9901 },
  andorinhas9b: { nm: 'Andorinhas Paradas', inimigos: ['aveP9', 'aveP9', 'nuvemP9'], bioma: 'clareira', seed: 9902 },
  grades9: { nm: 'Grades Vivas', inimigos: ['gradeViva9', 'aveP9'], bioma: 'clareira', seed: 9903 },
  grades9b: { nm: 'Grades Vivas', inimigos: ['gradeViva9', 'gradeViva9', 'aveP9'], bioma: 'clareira', seed: 9904 },
  nuvens9: { nm: 'Nuvens Paradas', inimigos: ['nuvemP9', 'nuvemP9', 'aveP9'], bioma: 'clareira', seed: 9905 },
  mista9: { nm: 'O Céu Parado', inimigos: ['gradeViva9', 'nuvemP9', 'aveP9'], bioma: 'clareira', seed: 9906 }
});
{ const _lp9 = lutaPatrulha4; lutaPatrulha4 = async function (id) { if (ehCeu9()) { const _lv = lutaVila3; lutaVila3 = cfg => _lv(Object.assign({}, cfg, c9() >= 4 ? { vento9: true } : { parado6: true }, { ally4: ['caio', 'beto'], bgPerda: t => bgCeu9(t) })); try { return await _lp9.apply(this, arguments); } finally { lutaVila3 = _lv; } } return _lp9.apply(this, arguments); }; }
// as criaturas novas (capturáveis): Grade Viva (física) e Nuvem Parada (mágica)
CRIA_T4X.add('gradeViva9'); CRIA_T4X.add('nuvemP9'); MAGICA_CRIA4.add('nuvemP9');
Object.assign(ARMA3, { gradeViva9: { nm: 'Barra de Latão', min: 1, max: 1, forma: 'unico', pow: 1.05 }, nuvemP9: { nm: 'Garoa', min: 1, max: 3, forma: 'unico', pow: 0.95, mag: true } });
Object.assign(TEC3, {
  c9_barra: { quem: 'gradeViva9', cria: true, nm: 'Barra de Latão', ac: 3, pm: 0, rec: 0, alc: [1, 1], alvo: 'ini', d: 'x1,15 e QUEBRADO (40%).', run: async (u, o) => { await golpe(u, o, 1.15); if (o.hp > 0) aplicarEst3(o, 'quebrado', 1, 40); } },
  c9_grade: { quem: 'gradeViva9', cria: true, nm: 'Fechar a Grade', ac: 3, pm: 0, rec: 2, alc: [1, 1], alvo: 'ini', d: 'x0,8 e ENRAIZADO (60%): sem passos.', run: async (u, o) => { await golpe(u, o, 0.8); if (o.hp > 0) aplicarEst3(o, 'enraizado', 1, 60); } },
  c9_garoa: { quem: 'nuvemP9', cria: true, nm: 'Garoa', ac: 3, pm: 0, rec: 0, alc: [1, 3], alvo: 'ini', d: 'x1,0 (mágico, gelo) a até 3 casas e MOLHADO (60%).', run: async (u, o) => { TIPO3 = 'geada'; await golpe(u, o, 1.0, true); TIPO3 = 'fisico'; if (o.hp > 0) aplicarEst3(o, 'molhado', 2, 60); } },
  c9_neblina: { quem: 'nuvemP9', cria: true, nm: 'Neblina', ac: 3, pm: 0, rec: 2, alc: [1, 3], alvo: 'ini', d: 'x0,7 (mágico) e LENTO (55%).', run: async (u, o) => { await golpe(u, o, 0.7, true); if (o.hp > 0) aplicarEst3(o, 'lento', 1, 55); } }
});
Object.assign(PAPEL_CRIA3, { gradeViva9: 'Física: quebra a defesa e prende no lugar', nuvemP9: 'Mágica: molha e deixa lento' });

// ---------- a arena do VENTO ----------
const DIR9 = [[1, 0, 'leste'], [0, 1, 'sul'], [-1, 0, 'oeste'], [0, -1, 'norte']];
{ const _a9 = arena3; arena3 = function (cfg) { const p = _a9.apply(this, arguments); if (AR && cfg && cfg.vento9) AR.vento9 = true; return p; }; }
{ const _nr9 = novaRodada; novaRodada = function () { const r = _nr9.apply(this, arguments);
  try { if (AR && AR.vento9 && AR.rodada > 0) { const D = DIR9[Math.floor((AR.rodada - 1) / 3) % 4], fase = AR.rodada % 3;
    if (fase === 1) falaArena('O vento sopra para o ' + D[2].toUpperCase() + '. Daqui a 2 rodadas, RAJADA.');
    if (fase === 0) { const L = AR.u.filter(u => u.hp > 0 && !u.chefe && !u.parado4).sort((a, b) => (b.x * D[0] + b.y * D[1]) - (a.x * D[0] + a.y * D[1])); let bateu = 0;
      for (const u of L) { const a = u.x + D[0], b = u.y + D[1];
        if (dentro(a, b) && andavel(a, b) && !unidadeEm(a, b)) { u.x = a; u.y = b; poeira3(cxu(u), cyu(u), 4, '#e8f4ff', { v: 0.8 }); }
        else if (!dentro(a, b)) { let d = Math.round(u.mhp * 0.03); if (u.prendido4) d = Math.min(d, u.hp - 1); if (d > 0) { dano(u, d, '#bfe0ff', { tag: 'BATEU' }); bateu++; } } }
      shake(5); sfx('swing'); falaArena('RAJADA para o ' + D[2] + '! Todo mundo que não é chefe voa uma casa' + (bateu ? '; ' + bateu + ' bateu na borda.' : '.')); } } } catch (e) { console.error(e); }
  return r; }; }

// ---------- SOPRAR O VENTO, os pássaros parados, os lugares ----------
async function ventoUsa9(id) {
  const F = G.flags, d = CIDADES12[CID12.ult[REINO4.grupo]] || {}, V = (d.ventos || []).find(v => v.id === id); if (!V) return;
  if (!vento9()[id]) {
    if ((id === 'b2' || id === 'b3') && !F.aveTrovao9) { if (c9() === 2 && id === 'b3') return aveTrovao9(); return say('* A corrente que leva à ilha da torre está parada E presa: alguma coisa enorme, no ninho do fim da ilha de baixo, segura o vento com as asas.'); }
    const q = await choose('* Uma corrente de vento parada: um rastro de ar no céu, duro como vidro, que não vai a lugar nenhum.', ['Soprar a corrente', 'Deixar'], 'n', 0); if (q !== 0) return;
    sfx('rune'); vento9()[id] = 1;
    if (!F.soprouVento9) { F.soprouVento9 = true;
      await say('* Você sopra. O mesmo sopro que acorda os Prendidos. A corrente estremece, racha como gelo fino, e volta a CORRER, assobiando, levando uma pena perdida embora.', 'n');
      await say('[SOPRAR O VENTO. — As correntes são o ar do mundo, paradas. Elas acordam igual gente. Agora é só pular nela. — Não olha pra baixo. Eu olhei. Não recomendo.]', 'sis');
      await say('Eu vou pular num vento. — Meu pai ia ter um treco. Meu pai tem um treco toda vez que eu pulo em qualquer coisa.', 'caio'); }
    else await say('* Você sopra. A corrente racha, assobia e volta a correr.', 'n');
  }
  if (id === 'a1' && c9() === 1) { F.c9m4 = 2; salvar3(); }
  await fadeOut(8); sfx('swing'); irPara4(V.para, V.tx, V.ty);
}
const AVE9 = ['uma andorinha parada no ar, as asas abertas no meio da batida', 'um pardal de pé numa pedra de nuvem, de bico aberto, cantando sem som', 'um gavião parado em mergulho, as garras para a frente', 'três andorinhas em fila, paradas, como contas num fio', 'um pombo, só um pombo, parado com cara de quem esqueceu o que ia fazer', 'um bando inteiro de pardais presos numa bola no ar'];
async function soprar9(i) {
  const F = G.flags; F.soprou9 = F.soprou9 || {}; if (F.soprou9[i]) return;
  const q = await choose('* ' + AVE9[i][0].toUpperCase() + AVE9[i].slice(1) + '.', ['Soprar', 'Deixar'], 'n', 0); if (q !== 0) return;
  sfx('rune'); await say('* Você sopra. Penas tremem. O pássaro engasga, pisca, e cai meio metro antes de lembrar que sabe voar. Depois voa, gritando, ofendidíssimo.', 'n');
  F.soprou9[i] = 1; const n = Object.keys(F.soprou9).length; await say('[Pássaros soprados: ' + n + ' de 6.]', 'sis');
  if (n === 6) { const I = itens3(); I.plumaA4 = (I.plumaA4 || 0) + 2; I.frasco = (I.frasco || 0) + 1; sfx('item');
    await say('* Os seis pássaros voltam juntos, em bando, e largam no seu colo o que acharam pelo céu: duas Penas de Âmbar e um frasco perdido de algum navio.', 'n'); await say('[+2 Penas de Âmbar, +1 Frasco.]', 'sis'); }
}
{ const _np9 = npcs12; npcs12 = function (d) { let L = _np9.apply(this, arguments); if (!d) return L;
  if (d.tema === 'ceu9') { const S = G.flags.soprou9 || {}; L = L.filter(n => !(n.ks && /^soprar9_/.test(n.ks[0]) && S[n.ks[0].slice(8)])); }
  return L; }; }
{ const _or9 = opsRegiao4; opsRegiao4 = function (grupo) { const L = _or9.apply(this, arguments);
  for (const k of ['a1', 'a1r', 'b1', 'b1r', 'b2', 'b3', 'b4']) L.push({ k: 'vento9_' + k, label: 'A corrente de vento', d: '' });
  for (let i = 0; i < 6; i++) L.push({ k: 'soprar9_' + i, label: 'Soprar', d: '' });
  for (const [k, l] of [['aveTrovao9', 'O ninho'], ['sino9', 'O topo da torre'], ['gaiola9', 'A Gaiola']]) L.push({ k, label: l, d: '' });
  if (c9() >= 1) L.push({ k: 'voar9', label: 'Voar com ' + nomeGaia7(), d: 'Nas costas do dragão: a Capital ou o Céu do Norte.', menu: true });
  return L; }; }
FN12.tesouro_ca1 = async () => tesouro4(43, 8, { frasco: 1, plumaA4: 1 }, 600, 'Um baú preso na nuvem, de algum navio que voou alto demais: um frasco e uma Pena de Âmbar.');
FN12.tesouro_cb1 = async () => tesouro4(33, 8, { gole4: 3, velaB4: 2 }, 700, 'Um baú forrado de penas: goles e velas, tudo seco e cheiroso.');
FN12.tesouro_cb2 = async () => tesouro4(22, 33, { orvalho5: 2, bombaP4: 2 }, 900, 'Um baú de pedra-vento, leve como cortiça: poções de orvalho e bombas.');
FN12.tesouro_tg1 = async () => tesouro4(9, 17, { frasco: 2, tintaF4: 1 }, 1200, 'Um cofre de latão preso às grades da torre: dois frascos, uma Tinta Forte e moedas de sete reinos.');
async function voar9() {
  const nm = nomeGaia7(), noCeu = ehCeu9();
  const q = await choose('* ' + nm + ' abaixa o pescoço até o chão. Para onde?', ['A Capital', 'O Céu do Norte (a Ilha do Pouso)', 'Ficar'], 'n', noCeu ? 0 : 1);
  if (q === 2 || (q === 0 && !noCeu && REINO4.grupo === 'reino4') || (q === 1 && noCeu && CID12.ult[REINO4.grupo] === 'ceuA')) return;
  await fadeOut(10); sfx('swing'); if (q === 0) irPara4('capital', 35, 26); else irPara4('ceuA', 12, 17);
}
{ const _ur9 = usarRegiao4; usarRegiao4 = async function (k) {
  if (/^vento9_/.test(k)) { await ventoUsa9(k.slice(7)); return true; }
  if (/^soprar9_/.test(k)) { await soprar9(k.slice(8)); return true; }
  switch (k) {
    case 'voar9': await voar9(); return true;
    case 'aveTrovao9': if (c9() === 2) return aveTrovao9(); await say(G.flags.aveTrovao9 ? '* O ninho vazio da Ave-Trovão: palha, cascas de ovo do tamanho de banheiras e um cheiro de chuva.' : '* Um ninho enorme no fim da ilha.'); return true;
    case 'sino9': if (c9() === 3) return sinoMudo9(); if (c9() === 4) return gaiola9(); await say(c9() >= 5 ? '* O topo da torre. ' + (G.flags.gaiola9 === 'solta' ? 'A gaiola, aberta e vazia, balança no vento. Ninguém teve coragem de fechar a porta.' : 'O gancho vazio onde a gaiola ficava pendurada.') : '* O topo da torre.'); return true;
    case 'gaiola9': if (c9() === 4) return gaiola9(); return usarRegiao4('sino9');
  }
  return _ur9.apply(this, arguments); }; }
EVT4.push(async () => { for (const m of ['ceuA', 'ceuB', 'torre9']) if (typeof VAO_ORDEM4 !== 'undefined' && c9() >= 2 && !VAO_ORDEM4.includes(m)) VAO_ORDEM4.push(m); });

// ---------- a história ----------
{ const _h4c9 = histT4_4; histT4_4 = function () {
  const F = G.flags, s = c9();
  if ((F.c8m4 || 0) < 6) return _h4c9();
  if (s === 0) return { nm: 'O céu parado', d: 'Três dias sem vento nenhum no mundo. Alguém espera na Casa do Baú.', onde: 'A Casa do Baú', ks: ['casa'], run: partida9 };
  if (s === 1) return { nm: 'A Ilha do Pouso', d: 'As correntes de vento entre as ilhas estão paradas. Sopre uma.', onde: ehCeu9() ? 'A corrente de vento parada (leste da ilha)' : 'O Céu do Norte — "Voar com ' + nomeGaia7() + '" no bolso', ks: ['vento9_a1', 'voar9'], run: async () => (ULTK5 === 'voar9' ? voar9() : ventoUsa9('a1')) };
  if (s === 2) return { nm: 'As Ilhas Soltas', d: 'A ilha da torre só se alcança por corrente. Alguma coisa enorme, num ninho, segura o vento.', onde: ehCeu9() ? 'O ninho no fim da ilha de baixo (Ilhas Soltas)' : 'O Céu do Norte — "Voar com ' + nomeGaia7() + '"', ks: ['aveTrovao9', 'voar9'], run: async () => (ULTK5 === 'voar9' ? voar9() : aveTrovao9()) };
  if (s === 3) return { nm: 'A Torre da Gaiola', d: 'No topo, a Gaiola. E quem Ermo pôs de guarda.', onde: ehCeu9() ? 'O topo da Torre da Gaiola' : 'O Céu do Norte — "Voar com ' + nomeGaia7() + '"', ks: ['sino9', 'voar9'], run: async () => (ULTK5 === 'voar9' ? voar9() : sinoMudo9()) };
  if (s === 4) return { nm: 'A Gaiola', d: 'Ela segura os ventos. E quer o céu.', onde: 'O topo da Torre da Gaiola', ks: ['gaiola9', 'sino9'], run: gaiola9 };
  return null; }; }
async function partida9() {
  const F = G.flags; G.humano3 = fase3() !== 'noite' && fase3() !== 'madrugada';
  cena3(t => bgCasaBau6(t), so7([atorEu(96, 188), atorLume3(66, 188), atCaio4(150, 190), atBeto4(178, 188)])); await fadeIn(14);
  await say('* Três dias depois do casamento. A roupa no varal da Casa do Baú não seca. A fumaça da chaminé sobe reta, sem curva. Na janela, um pardal ANDA. A pé.', 'n');
  await say('A lua de mel vai ser num lugar com vento. — Qualquer lugar com vento. Eu aceito um corredor com a porta aberta.', 'lume');
  await say('O Kaarvo mandou eu correr até aqui. Lá no Norte a tempestade do pico PAROU. Os flocos de neve estão parados no ar. Dá pra encostar a cara neles.', 'caio');
  await say('E nenhum navio sai de Salgema. Nenhum. A Marola tentou remar até a ilha da frente e chorou de raiva. — O mar tá bem. O céu que não tá.', 'beto');
  await fadeOut(10);
  cena3(t => bgCasaBau6(t), so7([atorEu(96, 188), atorLume3(66, 188), atSanta8(160, 188), atNando5(200, 192)])); await fadeIn(12);
  await say('* E na porta, a pé, com a barra da roupa branca de poeira de estrada: a Irmã Celeste, a Santa de Salgema. Dois dias andando, sem navio.', 'n');
  await say('A Igreja dos Sopros mandou uma carta. Eu trouxe em mãos, porque nada voa. — "A Gaiola segura o ar do mundo. Se ela for solta, nada mais a segura. Que o Pilar-Baú a GUARDE, para sempre."', 'santa');
  await say('Eu não assino essa carta, baú. Eu só trago. — Mas a Igreja vai lembrar o que você fizer.', 'santa');
  await say('Ele pôs alguém de guarda lá em cima. — Eu vi, na Maré. Ermo sempre põe de guarda o que mais dói no outro.', 'nando');
  await say('Quem? — Eu não sei o nome. Eu só sei que ele não faz barulho nenhum. E devia fazer.', 'nando');
  await fadeOut(10);
  G.humano3 = false; cena3(t => { ceu3(t, 'dia'); for (let i = 0; i < 20; i++) { bx.fillStyle = 'rgba(255,255,255,0.6)'; bx.fillRect((i * 67 + t * 3) % W, 30 + (i * 41) % 140, 18, 2); } bx.fillStyle = 'rgba(220,230,245,0.7)'; bx.fillRect(0, 170, W, H - 170); }, so7([atGaiaA6(W / 2 - 30, 150, 'voo', 96)])); await fadeIn(12);
  await say('* ' + nomeGaia7() + ' não espera ninguém pedir. Abaixa o pescoço, todo mundo sobe, e ela levanta voo no ar parado, batendo as asas com força dobrada, porque não tem vento nenhum para ajudar.', 'n');
  await say('* Lá embaixo, o mundo inteiro está de bandeira murcha. Lá na frente, o pico do Norte. E em volta do pico, ilhas de nuvem dura, paradas como pedras no céu.', 'n');
  await say('[VOO: no bolso, "Voar com ' + nomeGaia7() + '" leva vocês do Céu do Norte para a Capital e de volta. O Caio e o Beto vêm junto.]', 'sis');
  F.c9m4 = 1; salvar3(); await fadeOut(12);
  irPara4('ceuA', 12, 17);
}
async function aveTrovao9() {
  const F = G.flags; G.humano3 = false;
  cena3(t => bgCeu9(t), so7([atorEu(90, 190), atorLume3(60, 190), atCaio4(34, 190), atBeto4(120, 190), { x: 196, y: 186, img: t => escH5(aveGrandeArt9(0), 96) }])); await fadeIn(14);
  await say('* No fim da ilha de baixo, num ninho de palha do tamanho de uma praça: um pássaro do tamanho de um ônibus. Penas de chumbo, listras amarelas de raio, o bico aberto no meio de um grito que nunca saiu.', 'n');
  await say('É um pombo. — Um pombo do tamanho do 31. Ninguém me convence do contrário.', 'caio');
  await say('[A AVE-TROVÃO. As tempestades do Norte nascem embaixo das asas dela. Ela está parada de asa aberta, e as asas seguram as duas correntes que levam à torre. — Cansa ela até 40%. Depois sopra.]', 'sis');
  await say('Eu vou cantar pra ela. Durante a briga. — Bicho grande gosta de música do mar. Eu acho. Eu nunca testei.', 'beto');
  await say('[O céu está FECHADO: o ar aqui está parado como em Auren. Quem começar a rodada longe de ' + nomeGaia7() + ' (mais de 2 casas) fica LENTO. Depois que o vento voltar, as lutas daqui de cima vão ter RAJADAS.]', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['aveTrovao9', 'aveP9', 'aveP9'], seed: 9910, bioma: 'clareira', parado6: true, ally4: ['caio', 'beto'], obrigatoria: true, tensao: 30, hora: 600, rende: { aveTrovao9: 0.4 }, bgPerda: t => bgCeu9(t) });
  cena3(t => bgCeu9(t), so7([atorEu(90, 190), atorLume3(60, 190), atCaio4(34, 190), atBeto4(120, 190), { x: 196, y: 186, img: t => escH5(aveGrandeArt9(Math.floor(t / 20)), 96) }])); await fadeIn(12);
  await say('* Você sopra. A Ave-Trovão engole o ar como quem sobe de um mergulho, e o grito sai, finalmente: um trovão inteiro, rolando pelas ilhas, sacudindo a nuvem debaixo dos seus pés.', 'n');
  await say('* Ela olha para ' + nomeGaia7() + '. Duas coisas grandes que voam. Abaixa a cabeça, como os dragões fazem para os Sopros. E fecha as asas. As duas correntes da ilha da torre se soltam.', 'n');
  await say('[As correntes para a ilha da torre estão livres. Sopre uma e pule.]', 'sis');
  F.aveTrovao9 = true; F.c9m4 = 3; aplicaPol4({ fama: 2 }); salvar3(); await fadeOut(12);
}
async function sinoMudo9() {
  const F = G.flags; G.humano3 = false;
  cena3(t => bgTorre9(t, false), so7([atorEu(70, 190), atorLume3(40, 190), atCaio4(14, 190), atBeto4(100, 190), atSinoM9(150, 184)])); await fadeIn(16);
  await say('* No topo da torre, pendurada no nada por uma corrente que some nas nuvens, a Gaiola. E na frente dela, de guarda, uma coisa que você conhece melhor do que conhece a própria tampa.', 'n');
  await say('* O SINO. O seu Sino. O que Ermo arrancou de você no Salão das Oito Cadeiras. Cinza, frio, a boca de bronze aberta e nenhum som saindo. Nem um.', 'n');
  await say('[...Ele tirou a VOZ dele. — Sem a voz do Sino, nada toca. Nada acorda. O vento é o mundo tocando, e ele não deixa tocar.]', 'sis');
  await say('* No bronze, escrito com dedo, como em vidro embaçado: "SEM VOZ, NÃO HÁ ORDEM. SEM VENTO, NÃO HÁ FUGA."', 'n');
  await say('Ele só segue quem vence ele no braço. — Foi o que ele disse, na primeira vez. Lembra? Então vence. De novo.', 'lume');
  await say('[O SINO SEM VOZ. Ele é Prendido agora: quando chegar a 40%, SOPRA. Devolve a voz dele. — Aqui no topo o ar é dele: nem parado, nem vento. Só silêncio.]', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['sinoMudo9', 'gradeViva9', 'aveP9'], seed: 9920, bioma: 'pedreira', ally4: ['caio', 'beto'], obrigatoria: true, tensao: 40, hora: 660, rende: { sinoMudo9: 0.4 }, bgPerda: t => bgTorre9(t, false) });
  cena3(t => bgTorre9(t, false), so7([atorEu(70, 190), atorLume3(40, 190), atCaio4(14, 190), atBeto4(100, 190), atSino9(150, 184)])); await fadeIn(12);
  await say('* Você sopra dentro da boca de bronze.', 'n');
  sfx('crit'); shake(14);
  await say('* E o Sino TOCA. Uma badalada só, tão funda que a torre inteira canta junto. Ela desce pelas ilhas, pelo pico, pelo Norte, pelo mundo.', 'n');
  await say('* E o vento ACORDA. Todo de uma vez. As nuvens começam a andar. A neve parada do pico cai. Lá longe, em Salgema, uma vela de navio enche como um peito.', 'n');
  await say('...Eu não segui ele. — Ele me levou. Não é a mesma coisa. Eu nunca segui ninguém que não me venceu no braço. — Você me venceu duas vezes, baú.', 'sino');
  await say('Eu volto. Para dentro. — E da próxima vez que alguém tentar me tirar de você, eu toco tão alto que ele fica surdo por mil anos.', 'sino');
  F.sinoLevado6 = false; F.sinoVolta9 = true; sfx('item');
  await say('[O SINO VOLTOU. Ele está no Invocar Guardado de novo, e na Capital, na agenda dele de sempre.]', 'sis');
  F.c9m4 = 4; aplicaPol4({ ord: 2, pil: 2 }); salvar3(); await fadeOut(12);
  await gaiola9();
}
async function gaiola9() {
  const F = G.flags; G.humano3 = false;
  cena3(t => bgTorre9(t, false), so7([atorEu(70, 190), atorLume3(40, 190), atCaio4(14, 190), atBeto4(100, 190)])); await fadeIn(12);
  await say('* Com o vento de volta, a Gaiola balança na corrente. Lá dentro, o ar gira, aperta, bate nas grades. E no meio do redemoinho, dois olhos cor de céu abrem e olham para você.', 'n');
  await say('Você é a boca que não engole. — Eu ouvi o Sino. Eu ouço tudo o que passa pelo ar. Todo o ar do mundo passa por mim.', 'gaiola9');
  await say('Os de antes da Coroa me puseram aqui para que nenhum exército chegasse por cima. Nenhum chegou. Nenhum navio saiu também. Nenhum pássaro sem pedir. Mil anos segurando o céu de todo mundo, menos o meu.', 'gaiola9');
  await say('Ermo quer que você me guarde. A Igreja quer que você me guarde. — Todo mundo quer que alguém me guarde. Ninguém nunca perguntou o que EU quero.', 'gaiola9');
  const p = await choose('* Ela espera. As grades tremem.', ['"O que você quer?"', '"Guardar não é prender. Eu aprendi isso semana passada."', '"Se eu te soltar, o Ermo te pega?"'], 'me', 0);
  await say(['...O céu. Só o céu. Uma vez. Ir até onde o vento acaba e ver se ele acaba mesmo.', 'Eu senti. Uma cidade inteira guardada dentro de você, e devolvida. Eu senti daqui. — Foi a primeira vez em mil anos que eu tive inveja de alguém.', 'Ele tenta. Ele sempre tenta. — Solta, eu sou o vento inteiro. Ninguém prende o vento inteiro. Nem ele.'][p], 'gaiola9');
  const r = await escolhaD20('* A Gaiola.', [
    { curto: 'Guardar', txt: '"Vem pra dentro. Você sai quando quiser. Você me ajuda quando quiser." (A Igreja e os Pilares ficam satisfeitos. Ela vira um Guardado: "Chamar" no Invocar Guardado, com o golpe-lenda CÉU FECHADO. Mas é uma gaiola dentro de um baú, e ela sabe disso.)' },
    { curto: 'Soltar', txt: '"Vai. O céu é seu." (A fama sobe muito; a Igreja e os Pilares não gostam nada. Ela vai embora e funda um povo nas ilhas de nuvem. Talvez volte. Talvez não.)' }], 'n');
  if (r.i === 0) {
    F.gaiola9 = 'guardada'; aplicaPol4({ pil: 5, ord: 2, fama: -2 });
    await say('* Você abre a tampa. A Gaiola olha muito tempo para dentro, para o escuro sem fundo.', 'n');
    await say('...Tem céu aí dentro? — Tem. Tem um pedaço. É pequeno, mas é meu? — Então eu vou.', 'gaiola9');
    sfx('door'); shake(8);
    await say('* O cadeado de bronze cai sozinho. O selo de cera azul racha. E o redemoinho sai da gaiola de latão e entra em você como quem entra numa casa nova, olhando tudo.', 'n');
    await say('Eu preciso de nome. — Não de cadeado. De NOME. A Urna me contou, no seu escuro. Ela disse que você dá nome bem.', 'gaiola9');
    let nm = ''; for (let k = 0; k < 3 && !nm; k++) nm = ((await textInput('O nome dela', 'Brisa', 12, 'O nome da Gaiola (até 12 letras)')) || '').trim();
    nm = nm || 'Brisa'; F.gaiolaNome9 = nm; sfx('heal');
    await say('...' + nm + '. — Tem vento no meu nome. Que bom.', 'gaiola9');
    await say('[' + nm.toUpperCase() + ', GUARDADA. No Invocar Guardado: ela sai por 3 rodadas com o CÉU ABERTO (aliados ganham PASSO LIGEIRO; inimigos são empurrados para longe de você) e um kit de vento. GOLPE-LENDA, 1 por luta: CÉU FECHADO.]', 'sis');
  } else {
    F.gaiola9 = 'solta'; aplicaPol4({ fama: 7, pil: -5, ord: -1 });
    await say('* Você mesmo arrebenta o cadeado. Com o dente. Que é o que você tem.', 'n');
    sfx('crit'); shake(10);
    await say('* A porta da gaiola abre. E o redemoinho não sai: EXPLODE. Um vento quente, gritando de alegria, sobe pela corrente, rasga as nuvens de cima e some no azul. A Gaiola de latão fica para trás, vazia, balançando.', 'n');
    await say('* Um minuto depois, uma figura de vento desce do alto, de asas brancas de ponta azul, de cabelo de pena, rindo como criança em piscina. Ela para na sua frente, flutuando.', 'n');
    cena3(t => bgTorre9(t, true), so7([atorEu(70, 190), atorLume3(40, 190), atCaio4(14, 190), atBeto4(100, 190), atGaiolaL9(170, 182)])); await fadeIn(6);
    await say('Ele acaba. O vento. Lá em cima, ele acaba. — E depois começa de novo. Eu não sabia disso. Ninguém me contou.', 'gaiola9');
    await say('As ilhas de nuvem precisam de gente que saiba onde o vento vai. Eu vou ensinar. Vou fazer um povo. Os VENTANEIROS. — E quando você precisar do céu inteiro, baú, você chama. Eu venho. Porque eu quero.', 'gaiola9');
    darEquip3('penaGaiola9'); sfx('item');
    await say('* Ela arranca uma pena da própria asa e prende em você. A pena é morna e se mexe sozinha, procurando o vento.', 'n');
    await say('[PENA DA GAIOLA (amuleto): +2 VEL, +12 MAG. — Ela foi embora. Mas o céu ficou aberto. E o vento, toda vez que passa por você agora, faz um barulho diferente. Parece que te cumprimenta.]', 'sis');
  }
  await fadeOut(14);
  // o Sopro do Vão
  cena3(t => { bgCeu9(t, 'tarde'); bx.fillStyle = 'rgba(20,16,40,' + Math.min(0.55, t / 300) + ')'; bx.fillRect(0, 0, W, H); const c = soproVaoArt9(t); bx.drawImage(c, Math.round(W / 2 - c.width / 2), 20 + Math.round(Math.sin(t / 50) * 3)); }, so7([atorEu(90, 196), atorLume3(60, 196), atCaio4(34, 196), atBeto4(120, 196)])); await fadeIn(30);
  await say('* E então, no fim da tarde, o céu escurece no meio do dia. Não é nuvem. É um CORPO. Comprido como uma cordilheira, escuro como o fundo de um poço, e dentro dele, estrelas. Estrelas paradas, e um rio de luz que corre devagar.', 'n');
  await say('* ' + nomeGaia7() + ' se deita na nuvem, de pescoço no chão. A Ave-Trovão, lá embaixo, também. O vento inteiro para por respeito, só por um instante, e volta.', 'n');
  await say('[...O SOPRO DO VÃO. — O último dos Sopros. O que fez o espaço entre as coisas. Ninguém vivo viu ele. Eu... eu acho que eu vi. Antes. Muito antes de eu ser âmbar.]', 'sis');
  await say('Pequeno recipiente. — Você me chamou. Não com a boca. Com o fundo. O seu fundo é o meu.', 'soproVao9');
  await say('Eu estou velho. Velho como a primeira palavra. — A minha pele vai cair. Logo. E quando cair, a profecia que todo mundo canta começa de verdade.', 'soproVao9');
  await say('"Quando o último Sopro trocar de pele..." — Eu sou o último Sopro, eles cantam. Eles estão errados. Eu sou o penúltimo.', 'soproVao9');
  await say('* O olho dele, do tamanho de um lago, olha para você. Para dentro de você. Para o Vão desperto que você carrega.', 'n');
  await say('Você é o último.', 'soproVao9');
  await say('* E ele vai embora, devagar, desenrolando-se pelo céu como quem não tem pressa nenhuma, porque não tem. A noite cai com estrelas novas no lugar onde ele estava.', 'n');
  await say('...Eu casei faz uma semana. — Uma semana. Alguém pode deixar a gente ter UMA semana.', 'lume');
  await say('Tu é um dragão, mano. — Tu é um DRAGÃO? Eu sempre soube. Eu falei isso na quinta série. Ninguém acreditou.', 'caio');
  F.c9m4 = 5; aplicaPol4({ fama: 3 }); salvar3(); await fadeOut(30);
  V.scene = 'card3'; await cartao3(['Fim do Capítulo 9', '', 'Próximo:', 'A Pele Velha'], { n: 220 });
  irPara4('capital', 35, 26); G.humano3 = true;
}
EQ3.penaGaiola9 = { nm: 'Pena da Gaiola', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mag: 12, spd: 2 }, fx: [], d: 'Uma pena de vento que se mexe sozinha. +12 MAG, +2 VEL.' };

// ---------- a GAIOLA GUARDADA: "Chamar <nome>" no Invocar Guardado ----------
TEC3.chamarGaiola9 = { quem: 'bau', humanoTb: true, ac: 4, pm: 24, rec: 99, alvo: 'si', get lv() { return G.flags.gaiola9 === 'guardada' ? 0 : 9999; },
  get nm() { return 'Chamar ' + (G.flags.gaiolaNome9 || 'a Gaiola'); },
  get d() { return 'GUARDADA. ' + (G.flags.gaiolaNome9 || 'A Gaiola') + ' sai da tampa por 3 rodadas com o CÉU ABERTO: todo aliado ganha PASSO LIGEIRO e todo inimigo a até 2 casas do baú é empurrado 2 casas para longe. Depois age com o kit de vento. 1 vez por luta.'; },
  run: async (u) => {
    if (AR.u.some(o => o.id === 'gaiolaG' && o.hp > 0)) { falaArena('Ela já está aqui.'); return; }
    const [x, y] = livrePerto3(u.x, u.y), lv = u.lv || 100, nm = G.flags.gaiolaNome9 || 'A Gaiola';
    const A = novaUnidade({ id: 'gaiolaG', nome: nm, lv, mhp: 2400 + lv * 22, mmp: 0, atkF: 60, atkM: 170 + lv * 1.6, defF: 60, defM: 110, vel: 18, ten: 40, des: 20, dom: 0, ps: 5,
      spr: (t, s) => (iaOk9('ga_l_arena') ? escH5(iaq('ga_l_arena', s === 'atk' ? 2 : s === 'hit' ? 4 : 0), 64) : escH5(gaiolaLibArt9(Math.floor(t / 26)), 64)), invocada: true, guardado: true, ia: null }, 'p', x, y);
    A.dura = 3; AR.u.push(A); AR.fila.unshift(A); sfx('swing'); if (typeof corteSuper3 === 'function') await corteSuper3(u, nm.toUpperCase() + ' SAI DA TAMPA');
    for (const o of AR.u) if (o.lado === 'p' && o.hp > 0) aplicarEst3(o, 'esquiva', 1, 100, true);
    for (const o of AR.u.filter(o => o.lado === 'e' && o.hp > 0 && ad(o, u) <= 2)) { const dx = Math.sign(o.x - u.x) || 1, dy = Math.sign(o.y - u.y); for (let i = 0; i < 2; i++) { const a = o.x + dx, b = o.y + dy; if (dentro(a, b) && andavel(a, b) && !unidadeEm(a, b)) { o.x = a; o.y = b; } } poeira3(cxu(o), cyu(o), 6, '#e8f4ff', { v: 1 }); }
    falaArena(nm + ': "Abre espaço. Eu cheguei."'); await wait(14); } };
GUARD46.push('chamarGaiola9');
ARMA3.gaiolaG = { nm: 'Rajada', min: 1, max: 3, forma: 'unico', pow: 0.95, mag: true };
Object.assign(TEC3, {
  g9_corte: { quem: 'gaiolaG', cria: true, nm: 'Vento Cortante', ac: 3, pm: 0, rec: 0, alc: [1, 4], alvo: 'ini', d: 'x1,15 (mágico) a até 4 casas e MARCADO (60%).', run: async (u, o) => { await golpe(u, o, 1.15, true); if (o.hp > 0) aplicarEst3(o, 'marcado', 2, 60); } },
  g9_asa: { quem: 'gaiolaG', cria: true, nm: 'Debaixo da Asa', ac: 2, pm: 0, rec: 2, alc: [0, 4], alvo: 'ali', d: 'Um aliado ganha PASSO LIGEIRO e VELA.', run: async (u, o) => { aplicarEst3(o, 'esquiva', 1, 100, true); aplicarEst3(o, 'vela', 1, 100, true); sfx('guard'); } },
  g9_furacao: { quem: 'gaiolaG', cria: true, nm: 'Redemoinho', ac: 3, pm: 0, rec: 2, alvo: 'si', d: 'Todo inimigo a até 2 casas leva x0,8 (mágico) e fica LENTO (55%).', run: async u => { for (const o of AR.u.filter(o => o.lado === 'e' && o.hp > 0 && ad(o, u) <= 2)) { await golpe(u, o, 0.8, true, true); if (o.hp > 0) aplicarEst3(o, 'lento', 1, 55); } } },
  g9_ceu: { quem: 'gaiolaG', cria: true, nm: 'Céu Fechado', ac: 5, pm: 0, rec: 99, alvo: 'si',
    get d() { return 'GOLPE-LENDA (1 por luta): ela fecha o céu do campo de uma vez. Ninguém voa, ninguém foge: todo inimigo CAI (comuns sempre; chefes 60%), fica ENRAIZADO por 2 e leva x0,9 (mágico).'; },
    run: async u => { if (AR.lendaGa9) { falaArena(u.nome + ': "Já fechei hoje. Fechar duas vezes é virar gaiola de novo."'); sfx('cancel'); return; }
      AR.lendaGa9 = true; shake(10); sfx('crit'); if (typeof corteSuper3 === 'function') await corteSuper3(u, 'CÉU FECHADO');
      for (const o of AR.u.filter(o => o.lado === 'e' && o.hp > 0)) { await golpe(u, o, 0.9, true, true); if (o.hp > 0) { aplicarEst3(o, 'caido', 1, o.chefe ? 60 : 100); aplicarEst3(o, 'enraizado', 2, o.chefe ? 60 : 100); } }
      falaArena(u.nome + ': "Mil anos eu segurei o céu de todo mundo. Agora eu seguro o de vocês. Só por um minuto."'); } }
});
PAPEL_G4.gaiolaG = { hp: 0.85, f: 0.6, m: 1.1, df: 0.85, dm: 1.0 };
