// ================= T4 · CAPÍTULO 5 — OS REIS REPETIDOS =================
// Roteiro (planejamento da T4 + bíblia): a Floresta de Vidro está SOB SUSPEITA (cartas com o selo dela prometem coisas a todos
// os reinos) e há ESPIÕES da CORTE DOS ROSTOS em todas as embaixadas, inclusive na do reino. Quem faz isso é o ESPELHO, o
// Guardado do rosto, que NÃO é prisioneiro de ninguém: ele comanda a Corte, uma rede de impostores que vende rostos e vozes.
// REGRA DAS CÓPIAS: cópia do Espelho NÃO TEM REFLEXO, e erra sempre no que mudou DEPOIS que o rosto foi copiado.
// Etapas (G.flags.c5m4): 0 o embaixador repetido (Distrito das Embaixadas) · 1 os espiões (4 suspeitos, 3 são cópias;
// depois a escolha: EXPOR ou CONTRAINFORMAÇÃO) · 2 a Floresta (a "Sentinela" fria na Torre) · 3 o NANDO nas Clareiras (abraça o
// baú antes de qualquer prova; ensina o REFLEXO: atravessar espelhos; vira aliado) · 4 a SENTINELA REPETIDA (duas Ithriens
// falsas na Torre; mini-chefe; a verdadeira sai do espelho) · 5 a FEIRA DOS ROSTOS (debaixo das Clareiras; Madame Sem-Rosto:
// pagar como rei ou brigar como rei → o convite) · 6 o SALÃO DOS ESPELHOS e o TRONO DOS ROSTOS: o Espelho prende todo mundo nos
// reflexos e deixa só o original: O BAÚ CONTRA A PRÓPRIA CÓPIA (sozinho). Depois o Espelho fecha negócio com o SUL PARADO e
// some. E o Nando, preso no reflexo, viu o que Ermo mostrou: a Terra, o velório, a mãe do amigo. "Eu posso desfazer." · 7 fim.
// Extras: os 3 ELFOS SEM ROSTO (rostos no Salão, nas Clareiras e na Feira), os 5 CACOS DE MEMÓRIA (técnica dupla A FOTO DE
// TURMA, baú + Nando), Loja de Cacos, Pousada do Orvalho, Mascareiro, 4 baús, a luta na arena com REFLEXOS (a cada 3 rodadas a
// Corte faz uma cópia de vidro do mais forte do grupo).
GRUPO12.vidro4 = ['vidroA', 'vidroB', 'vidroC', 'vidroD', 'vidroE'];
TEMA12.vidro = { base: ';', cor: { ';': '#8ab8b0', ',': '#d8ecec', 'r': '#6a9aa8', '~': '#8ac8e0', 'X': '#5a7a88', 'W': '#8ab8b0', '.': '#a8c8c8' } };
TEMA12.vidroEsc = { base: ',', cor: { ',': '#4a5a6a', 'r': '#1a2230', '~': '#3a6a8a', 'X': '#1a2230', 'W': '#4a5a6a' } };
const ehVidro5 = () => REINO4.grupo === 'vidro4';
let ULTK5 = '';
{ const _u5 = usarReino4; usarReino4 = async function (k) { ULTK5 = k; return _u5.apply(this, arguments); }; }
{ const _np5 = npcs12; npcs12 = function (d) { const L = _np5.apply(this, arguments); return d && /^vidro/.test(d.tema || '') ? L.filter(n => !n.cond || (COND4[n.cond] && COND4[n.cond]())) : L; }; }
const c5 = () => G.flags.c5m4 || 0;
Object.assign(COND4, {
  susp5: () => c5() === 1,
  ithrienV5: () => c5() >= 2,
  nandoB5: () => c5() === 3,
  nandoV5: () => c5() >= 7
});
// ---------- gente ----------
const orelha5 = skin => (P, o) => { if (o.view !== 's') { P.rect(o.cx - 7, o.hcY - 2, 2, 3, skin); P.rect(o.cx + 5, o.hcY - 2, 2, 3, skin); P.p(o.cx - 8, o.hcY - 3, skin); P.p(o.cx + 7, o.hcY - 3, skin); } else P.rect(o.cx - 1, o.hcY - 3, 2, 3, skin); };
const semRostoX5 = skin => (P, o) => { orelha5(skin)(P, o); if (o.view === 'f') P.rect(o.cx - 4, o.hcY - 1, 8, 5, skin); };
const mascara5 = cor => (P, o) => { if (o.view === 'f') { P.rect(o.cx - 4, o.hcY - 2, 8, 4, cor); P.rect(o.cx - 3, o.hcY - 1, 2, 1, '#1a1a1a'); P.rect(o.cx + 1, o.hcY - 1, 2, 1, '#1a1a1a'); } };
Object.assign(HUM13, {
  ithrien: { h: 54, skin: '#e8d8d0', hair: '#d8dce8', hairStyle: 'longo', top: '#d8e8e0', bottom: '#5a7a6a', coat: '#6a8a7a', extra: orelha5('#e8d8d0') },
  elfoG: { h: 52, skin: '#d8c8c0', hair: '#c8d0d8', hairStyle: 'longo', top: '#8ab8b0', bottom: '#4a6a6a', hat: '#a8d8e0', extra: orelha5('#d8c8c0') },
  elfoSR: { h: 51, skin: '#d8c8c0', hair: '#a8b0b8', hairStyle: 'longo', top: '#c8d8d8', bottom: '#5a6a7a', extra: semRostoX5('#d8c8c0') },
  elfaSR: { h: 49, skin: '#e0d0c8', hair: '#e8d8a8', hairStyle: 'longo', top: '#d8c8e0', bottom: '#6a5a7a', extra: semRostoX5('#e0d0c8') },
  elfaV: { h: 49, skin: '#e0d0c8', hair: '#e8e0c0', hairStyle: 'longo', top: '#a8d0c8', bottom: '#4a6a6a', extra: orelha5('#e0d0c8') },
  elfoC: { h: 36, skin: '#e0d0c8', hair: '#c8d8e8', top: '#a8c8e8', bottom: '#4a5a6a', extra: orelha5('#e0d0c8') },
  elarin: { h: 53, skin: '#d8c8c0', hair: '#e8ecf0', hairStyle: 'longo', top: '#e8f0f0', bottom: '#6a8a8a', coat: '#8ab8b0', extra: orelha5('#d8c8c0') },
  madameSR: { h: 50, skin: '#e8e0e0', hair: '#1a1a24', hairStyle: 'coque', top: '#4a2a4a', bottom: '#2a1a2a', coat: '#6a3a6a', extra: (P, o) => { if (o.view === 'f') P.rect(o.cx - 4, o.hcY - 2, 8, 6, '#f4f4f8'); } },
  mascareiro: { h: 48, skin: '#c8a888', hair: '#4a3a2a', top: '#6a5a3a', bottom: '#3a2a1a', hat: '#2a2a2a', extra: mascara5('#e8d8a8') },
  impostor: { h: 49, skin: '#d0b090', hair: '#3a2a2a', top: '#5a4a6a', bottom: '#2a2a3a', coat: '#3a3a4a', extra: mascara5('#c8c8d8') },
  impostor2: { h: 47, skin: '#c89878', hair: '#8a3a2a', hairStyle: 'longo', top: '#7a3a4a', bottom: '#2a2a3a', extra: mascara5('#f0c8c8') },
  guardaRosto: { h: 52, skin: '#b88868', hair: '#1a1a1a', top: '#2a2a3a', bottom: '#1a1a2a', hat: '#4a2a4a', coat: '#3a2a3a', extra: mascara5('#e8e8f0') }
});
Object.assign(NOME12, { ithrien: 'Falar com a Sentinela', elfoG: 'Falar com o sentinela', elfoSR: 'Olhar o elfo sem rosto', elfaSR: 'Olhar a elfa sem rosto', elfaV: 'Falar com a elfa', elfoC: 'Falar com a criança', elarin: 'Falar com o embaixador', madameSR: 'Falar com a Madame', mascareiro: 'Falar com o Mascareiro', impostor: 'Falar com o freguês', impostor2: 'Falar com a freguesa', guardaRosto: 'Falar com o guarda' });
WHO.madame5 = { name: () => 'Madame Sem-Rosto', portrait: () => rosto4('madameSR'), voice: () => sfx('blip', 700), col: '#e8c8e8' };
WHO.elarin5 = { name: () => 'Elarin, embaixador', portrait: () => rosto4('elarin'), voice: () => sfx('blipLow', 360), col: '#d8f0f0' };
WHO.espelho5 = { name: () => 'O Espelho', portrait: () => PORT4.esp5 || (PORT4.esp5 = rostoArt4(espelhoArt5(0, ''), 22, 4, 28)), voice: () => sfx('blip', 760), col: '#e8f4ff' };
WHO.ermo5 = { name: () => '...', voice: () => sfx('blipLow', 120), col: '#9a9aaa' };
let FALA_NANDO5 = '';
{ const _sayN = say; say = function (text, who) { if (who === 'nando') FALA_NANDO5 = text; return _sayN.apply(this, arguments); }; }
WHO.nando.portrait = () => (c5() >= 3 ? (rostoAm4('nando', FALA_NANDO5) || rosto4('nando_t')) : rosto4('nando_t'));
const atNando5 = (x, y) => ({ x, y, img: t => escAm4('nando', 'cena', iaq('am_nando_frente', 0)) || fimH13(humano13('nando_t').f[0]) });
const atIth5 = (x, y, falsa) => ({ x, y, img: t => falsa ? tint4(ithrienArt17(Math.floor(t / 30), '', true), '#bfe8ff', 0.3) : ithrienArt17(Math.floor(t / 30), '', true) });
function escH5(c, alvo) { if (!c) return c; const k = '_h5' + alvo; if (c[k]) return c[k]; let y0 = c.height, y1 = 0; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  for (let i = 3; i < d.length; i += 4) if (d[i]) { const y = Math.floor((i >> 2) / c.width); if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const f = alvo / Math.max(1, y1 - y0 + 1), r = mk(Math.max(1, Math.round(c.width * f)), Math.max(1, Math.round(c.height * f))), x = r.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, r.width, r.height); r._esq = false; return c[k] = r; }
const atHum5 = (k, x, y) => ({ x, y, img: t => escH5(humano13(k).f[Math.floor(t / 40) % 2], Math.round(((HUM13[k] && HUM13[k].h) || 50) * 1.08)) });
const atEsp5 = (x, y) => ({ x, y, img: t => espelhoArt5(Math.floor(t / 24), '') });
// ---------- arte ----------
function espelhoArt5(f, s) {   // O ESPELHO, livre: alto, manto de prata líquida, a cabeça é um espelho oval com um sorriso; coroa de três coroas
  const k = 'esp5' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(48, 74), b = f % 2, Pr = ramp('#c8d0dc'), Az = ramp('#8ab8d8');
  P.ball(24, 52, 14, 22, Pr, { amb: 0.5 }); P.rect(12, 58, 24, 14, Pr[1]); for (let i = 0; i < 6; i++) P.rect(12 + i * 4, 70 - (i % 2) * 2, 3, 4, Pr[2]);
  P.ball(24, 20, 11, 14, Az, { amb: 0.6 }); P.ball(24, 20, 9, 12, ramp('#e8f4ff'), { amb: 0.7 }); P.rect(16 + b, 14, 3, 6, '#ffffff');
  P.rect(18, 26, 12, 1, '#4a5a7a'); P.rect(17, 25, 1, 1, '#4a5a7a'); P.rect(30, 25, 1, 1, '#4a5a7a');   // o sorriso
  for (let i = 0; i < 3; i++) { const x = 14 + i * 8; P.rect(x, 3 - (i === 1 ? 2 : 0), 6, 3, '#e8c860'); P.p(x, 1 - (i === 1 ? 2 : 0), '#e8c860'); P.p(x + 5, 1 - (i === 1 ? 2 : 0), '#e8c860'); P.p(x + 2, 0 - (i === 1 ? 2 : 0), '#ff6a8a'); }
  P.rect(6, 40 - b, 6, 3, Pr[2]); P.rect(36, 40 + b, 6, 3, Pr[2]); for (let i = 0; i < 6; i++) P.p(8 + i * 7, 46 + (i * 5) % 20, '#ffffff');
  return A3[k] = P.outline().canvas(); }
function reflexoArt5(f, s) { const k = 'rfx5' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(30, 50), b = f % 2, A = ramp('#a8d8e8');
  P.ball(15, 12, 7, 8, A, { amb: 0.6 }); P.ball(15, 30, 8, 12, A, { amb: 0.5 }); P.rect(9, 40, 4, 9 - b, A[1]); P.rect(17, 40, 4, 8 + b, A[1]); P.rect(5, 24 + b, 3, 10, A[2]); P.rect(22, 24 - b, 3, 10, A[2]);
  for (let i = 0; i < 5; i++) P.p(8 + i * 3, 18 + i * 5, '#ffffff'); P.rect(12, 11, 2, 1, '#2a4a6a'); P.rect(17, 11, 2, 1, '#2a4a6a'); return A3[k] = P.outline().canvas(); }
function impostorArt5(f, s, tipo) { const c = fimH13(humano13(tipo || 'impostor').s[f % 2]); return c; }
function bgEmb5(t) { ceu3(t, 'dia'); bx.fillStyle = '#5a9a4a'; bx.fillRect(0, 150, W, H - 150); bx.fillStyle = '#d8ecec'; bx.fillRect(W / 2 - 90, 60, 180, 110); bx.fillStyle = '#a8d8e0'; for (let i = 0; i < 6; i++) bx.fillRect(W / 2 - 80 + i * 28, 70, 20, 40);
  bx.fillStyle = 'rgba(200,240,255,0.5)'; bx.fillRect(W / 2 - 20, 116, 40, 54); bx.fillStyle = '#8ab8b0'; bx.beginPath(); bx.moveTo(W / 2 - 100, 62); bx.lineTo(W / 2, 30); bx.lineTo(W / 2 + 100, 62); bx.fill(); bx.fillStyle = '#9a94a2'; bx.fillRect(0, 170, W, 10); vinheta3(0.25); }
function bgVidraca5(t, hora) { bgVidro17(t, 'limpa'); if (hora === 'noite') { bx.fillStyle = 'rgba(10,20,50,0.45)'; bx.fillRect(0, 0, W, H); } }
function bgFeira5(t) { bx.fillStyle = '#1a2230'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { const x = (i * 61) % W, y = 30 + (i % 3) * 30; bx.fillStyle = '#2a3446'; bx.fillRect(x, y, 28, 36); bx.fillStyle = 'rgba(200,230,255,0.25)'; bx.fillRect(x + 3, y + 3, 22, 30); bx.fillStyle = '#e8e0d0'; bx.beginPath(); bx.ellipse(x + 14, y + 16, 6, 8, 0, 0, 7); bx.fill(); bx.fillStyle = '#1a1a1a'; bx.fillRect(x + 10, y + 14, 2, 1); bx.fillRect(x + 16, y + 14, 2, 1); }
  bx.fillStyle = '#4a5a6a'; bx.fillRect(0, 170, W, H - 170); luz3(W / 2, 40, 140, '#e8c8ff', 0.2); vinheta3(0.5); }
function bgTrono5(t) { bx.fillStyle = '#10161e'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 7; i++) { const x = 14 + i * (W - 28) / 6; bx.fillStyle = '#2a3446'; bx.fillRect(x - 14, 26, 28, 120); bx.fillStyle = 'rgba(190,225,255,' + (0.18 + 0.08 * Math.sin(t / 30 + i)) + ')'; bx.fillRect(x - 11, 30, 22, 112); }
  bx.fillStyle = '#c8d0dc'; bx.fillRect(W / 2 - 36, 60, 72, 100); bx.fillStyle = '#e8f4ff'; bx.fillRect(W / 2 - 30, 66, 60, 88); bx.fillStyle = '#e8c860'; bx.fillRect(W / 2 - 40, 56, 80, 6);
  bx.fillStyle = '#3a4a5a'; bx.fillRect(0, 170, W, H - 170); luz3(W / 2, 110, 150, '#bfe8ff', 0.22); vinheta3(0.55); }
function bgTerra5(t) {   // a visão: a Terra, de noite, com chuva; a capela do velório; a mãe na janela
  bx.fillStyle = '#141820'; bx.fillRect(0, 0, W, H); bx.fillStyle = '#2a2a34'; bx.fillRect(W / 2 - 80, 50, 160, 130); bx.fillStyle = '#3a3440'; bx.beginPath(); bx.moveTo(W / 2 - 90, 52); bx.lineTo(W / 2, 14); bx.lineTo(W / 2 + 90, 52); bx.fill();
  bx.fillStyle = '#e8d8a0'; bx.fillRect(W / 2 - 4, 4, 8, 20); bx.fillRect(W / 2 - 10, 10, 20, 6);
  bx.fillStyle = '#ffd890'; bx.fillRect(W / 2 - 50, 80, 30, 40); bx.fillRect(W / 2 + 20, 80, 30, 40); bx.fillStyle = '#1a1414'; bx.beginPath(); bx.ellipse(W / 2 + 35, 108, 6, 12, 0, 0, 7); bx.fill(); bx.beginPath(); bx.arc(W / 2 + 35, 93, 5, 0, 7); bx.fill();
  bx.fillStyle = '#5a3a2a'; bx.fillRect(W / 2 - 20, 150, 40, 16); bx.fillStyle = '#2a2a2a'; bx.fillRect(0, 180, W, H - 180);
  for (let i = 0; i < 80; i++) { bx.fillStyle = 'rgba(180,190,220,0.4)'; const x = (i * 37 + t * 2) % W, y = (i * 53 + t * 7) % H; bx.fillRect(x, y, 1, 5); } vinheta3(0.6); }
{ const _da5 = decoArt12; decoArt12 = function (o, t, noite) {
  const P = (w, h) => { const c = mk(w, h); return [c, c.getContext('2d')]; };
  switch (o.k) {
    case 'arvoreVidro': { const k = 'av5' + (noite ? 1 : 0) + ((o.x * 7 + o.y) % 3); if (A3[k]) return A3[k]; const [c, g] = P(30, 44), v = (o.x * 7 + o.y) % 3;
      g.fillStyle = '#8aa8b0'; g.fillRect(13, 28, 4, 16); const cs = ['#bfe8f0', '#d8f0e8', '#c8d8f8'][v]; g.fillStyle = cs; g.beginPath(); g.moveTo(15, 0); g.lineTo(28, 24); g.lineTo(20, 32); g.lineTo(10, 32); g.lineTo(2, 24); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.moveTo(15, 3); g.lineTo(9, 22); g.lineTo(13, 22); g.fill(); g.strokeStyle = '#6a9aa8'; g.beginPath(); g.moveTo(15, 0); g.lineTo(28, 24); g.lineTo(20, 32); g.lineTo(10, 32); g.lineTo(2, 24); g.closePath(); g.stroke(); return A3[k] = c; }
    case 'fonteV': { const [c, g] = P(32, 30); g.fillStyle = '#a8c8d0'; g.beginPath(); g.ellipse(16, 22, 15, 7, 0, 0, 7); g.fill(); g.fillStyle = '#8ac8e0'; g.beginPath(); g.ellipse(16, 21, 12, 5, 0, 0, 7); g.fill(); g.fillStyle = '#d8f0f8'; g.fillRect(14, 4, 4, 16); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(15, 2 + Math.floor(t / 8) % 3, 2, 3); return c; }
    case 'espelhoV': case 'espelhoParede': { const [c, g] = P(18, 28); g.fillStyle = '#c8d0dc'; g.fillRect(1, 1, 16, 26); g.fillStyle = G.flags.reflexo4 ? '#bfe8ff' : '#8aa0b0'; g.fillRect(3, 3, 12, 22); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(5, 5 + Math.floor(t / 12) % 14, 2, 6); g.fillStyle = '#e8c860'; g.fillRect(6, 0, 6, 2); return c; }
    case 'alvoV': { const [c, g] = P(18, 22); g.fillStyle = '#8a6a48'; g.fillRect(8, 12, 2, 10); g.fillStyle = '#e8f0f0'; g.beginPath(); g.arc(9, 9, 8, 0, 7); g.fill(); g.fillStyle = '#c84a4a'; g.beginPath(); g.arc(9, 9, 5, 0, 7); g.fill(); g.fillStyle = '#e8f0f0'; g.beginPath(); g.arc(9, 9, 2, 0, 7); g.fill(); g.fillStyle = '#bfe8ff'; g.fillRect(9, 5, 1, 5); return c; }
    case 'cacoV': { if (G.flags['caco5_' + o.x + '_' + o.y]) return null; const [c, g] = P(12, 10); g.fillStyle = '#e8f8ff'; g.beginPath(); g.moveTo(2, 8); g.lineTo(6, 1); g.lineTo(10, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,' + (0.5 + 0.5 * Math.sin(t / 10)) + ')'; g.fillRect(5, 3, 2, 2); return c; }
    case 'bancaRosto': { const [c, g] = P(48, 36); g.fillStyle = '#4a2a4a'; g.fillRect(0, 14, 48, 22); g.fillStyle = '#6a3a6a'; g.fillRect(0, 10, 48, 6); for (let i = 0; i < 5; i++) { const x = 4 + i * 9; g.fillStyle = ['#f0e8e0', '#e8c8c8', '#d8d8f0', '#e8e0c0', '#c8e8d8'][i]; g.beginPath(); g.ellipse(x + 3, 6, 4, 5, 0, 0, 7); g.fill(); g.fillStyle = '#1a1a1a'; g.fillRect(x + 1, 5, 1, 1); g.fillRect(x + 4, 5, 1, 1); } return c; }
    case 'lustreV': { const [c, g] = P(64, 48); g.strokeStyle = '#c8d0dc'; g.beginPath(); g.moveTo(32, 0); g.lineTo(32, 16); g.stroke(); for (let i = 0; i < 7; i++) { g.fillStyle = 'rgba(200,240,255,0.8)'; g.beginPath(); g.moveTo(6 + i * 9, 18); g.lineTo(10 + i * 9, 34 + (i % 2) * 6); g.lineTo(14 + i * 9, 18); g.fill(); } g.fillStyle = '#e8c860'; g.fillRect(4, 16, 56, 3); return c; }
    case 'estatuaV': { const [c, g] = P(18, 34); g.fillStyle = '#5a6a7a'; g.fillRect(2, 28, 14, 6); g.fillStyle = '#a8c0d0'; g.beginPath(); g.ellipse(9, 18, 5, 9, 0, 0, 7); g.fill(); g.beginPath(); g.arc(9, 7, 4, 0, 7); g.fill(); g.fillStyle = '#e8f4ff'; g.fillRect(7, 6, 4, 2); return c; }
  }
  return _da5.apply(this, arguments); }; }
{ const _pa5 = predioArt12; predioArt12 = function (p, noite) {
  if (p && (p.e === 'casaV' || p.e === 'torreV' || p.e === 'tronoEsp')) { const k = 'pv5' + p.e + p.w + 'x' + p.h + (noite ? 'N' : ''); if (A3[k]) return A3[k];
    const W0 = p.w * 16, ext = p.e === 'torreV' ? 60 : 20, H0 = p.h * 16 + ext, c = mk(W0, H0), g = c.getContext('2d'), base = ext;
    if (p.e === 'tronoEsp') { g.fillStyle = '#2a3446'; g.fillRect(0, base - 10, W0, H0 - base + 10); for (let i = 0; i < p.w; i++) { g.fillStyle = 'rgba(190,225,255,0.25)'; g.fillRect(i * 16 + 3, base, 10, H0 - base - 10); }
      g.fillStyle = '#c8d0dc'; g.fillRect(W0 / 2 - 22, 4, 44, H0 - 4); g.fillStyle = '#e8f4ff'; g.fillRect(W0 / 2 - 18, 10, 36, H0 - 20); g.fillStyle = '#e8c860'; g.fillRect(W0 / 2 - 26, 0, 52, 6); return A3[k] = c; }
    const parede = '#cfe8ec', vidro = noite ? '#ffe8a0' : '#9ad0e0', teto = p.e === 'torreV' ? '#6aa8b8' : '#7ab8c0';
    g.fillStyle = parede; g.fillRect(2, base, W0 - 4, H0 - base); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(2, base, 6, H0 - base);
    g.fillStyle = teto; g.beginPath(); g.moveTo(0, base + 4); g.lineTo(W0 / 2, p.e === 'torreV' ? 0 : 2); g.lineTo(W0, base + 4); g.fill(); g.strokeStyle = '#4a7a88'; g.stroke();
    if (p.e === 'torreV') { g.fillStyle = parede; g.fillRect(W0 / 2 - 18, 10, 36, base); g.fillStyle = vidro; g.fillRect(W0 / 2 - 8, 18, 16, 20); g.fillStyle = '#e8f8ff'; g.fillRect(W0 / 2 - 2, 0, 4, 10); }
    for (let i = 0; i < Math.floor(p.w / 2); i++) { g.fillStyle = vidro; g.fillRect(8 + i * 32, base + 12, 14, 16); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(10 + i * 32, base + 14, 3, 6); }
    if (p.porta != null) { const px = (p.porta - p.x) * 16; g.fillStyle = '#6a9aa8'; g.fillRect(px + 2, H0 - 22, 12, 22); g.fillStyle = 'rgba(220,245,255,0.6)'; g.fillRect(px + 4, H0 - 20, 8, 18); }
    if (p.placa) { g.fillStyle = '#2a4a5a'; g.fillRect(W0 / 2 - 24, base + 2, 48, 9); g.fillStyle = '#e8f8ff'; g.font = '7px monospace'; g.textAlign = 'center'; g.fillText(p.placa, W0 / 2, base + 9); }
    return A3[k] = c; }
  return _pa5.apply(this, arguments); }; }

// ---------- inimigos ----------
const tintI5 = (id, cor, a) => (t, s) => { const b = INIM3[id]; return b && b.spr ? tint4(b.spr(t, s), cor, a) : reflexoArt5(Math.floor(t / 14), s); };
Object.assign(INIM3, {
  cervoV4: { nome: 'Cervo de Vidro Velho', mhp: 9800, atkF: 3600, atkM: 300, defF: 110, defM: 50, vel: 15, ten: 30, des: 14, ps: 5, ia: 'cao', cap: true, spr: tintI5('cervo17', '#d8f4ff', 0.35), xp: 460 },
  vespaV4: { nome: 'Vespa-Prisma Rainha', mhp: 6400, atkF: 3400, atkM: 900, defF: 50, defM: 60, vel: 22, ten: 12, des: 22, ps: 6, ia: 'cao', cap: true, spr: tintI5('vespa17', '#f0c8ff', 0.3), xp: 380 },
  batedorV4: { nome: 'Batedor da Corte', mhp: 8200, atkF: 3900, atkM: 400, defF: 80, defM: 50, vel: 16, ten: 24, des: 18, ps: 4, ia: 'cao', spr: tintI5('batedor17', '#6a4a7a', 0.35), xp: 420 },
  reflexoS4: { nome: 'Reflexo Solto', mhp: 7000, atkF: 2600, atkM: 3600, defF: 50, defM: 90, vel: 14, ten: 20, des: 16, ps: 4, ia: 'longe', alcance: 3, mago: { cor: '#bfe8ff', sig: 'Luz', sin: 'Reflexo' }, spr: (t, s) => reflexoArt5(Math.floor(t / 14), s), xp: 420 },
  impostor4: { nome: 'Impostor da Corte', mhp: 7600, atkF: 3700, atkM: 1800, defF: 70, defM: 70, vel: 15, ten: 24, des: 18, ps: 4, ia: 'cao', spr: (t, s) => impostorArt5(Math.floor(t / 30), s, 'impostor'), xp: 400 },
  guardaRosto4: { nome: 'Guarda dos Rostos', mhp: 10400, atkF: 4000, atkM: 600, defF: 110, defM: 70, vel: 12, ten: 40, des: 12, ps: 3, ia: 'cao', spr: (t, s) => impostorArt5(Math.floor(t / 30), s, 'guardaRosto'), xp: 480 },
  sentinelaR4: { nome: 'A Sentinela Repetida', chefe: true, mhp: 11500, atkF: 3900, atkM: 2600, defF: 70, defM: 80, vel: 18, ten: 60, des: 20, ps: 3, ia: 'longe', alcance: 5, spr: (t, s) => tint4(ithrienArt17(Math.floor(t / 30), s, true), '#bfe8ff', 0.3), xp: 2600 },
  reflexo4: { nome: 'Reflexo', mhp: 3200, atkF: 2300, atkM: 2300, defF: 40, defM: 40, vel: 14, ten: 10, des: 14, ps: 4, ia: 'cao', spr: (t, s) => reflexoArt5(Math.floor(t / 14), s), xp: 60 },
  copiaBau4: { nome: 'O Baú Repetido', chefe: true, mhp: 7800, atkF: 2400, atkM: 2400, defF: 80, defM: 80, vel: 12, ten: 90, des: 14, ps: 3, ia: 'cao', spr: (t, s) => reflexoArt5(Math.floor(t / 14), s), xp: 9000 }
});
Object.assign(RES3, { cervoV4: { fisico: 20, brasa: -20 }, vespaV4: { geada: -30 }, batedorV4: {}, reflexoS4: { luz: 60, fisico: -30 }, impostor4: {}, guardaRosto4: { fisico: 20 }, sentinelaR4: { luz: 30, fisico: -20 }, reflexo4: { fisico: -40 }, copiaBau4: {} });
Object.assign(ESC3, { cervoV4: 3, vespaV4: 3, batedorV4: 3, reflexoS4: 4, impostor4: 3, guardaRosto4: 4, sentinelaR4: 8, reflexo4: 1, copiaBau4: 1 });
Object.assign(FRAQ_FIS3, { cervoV4: ['mordida'], vespaV4: ['corte'], batedorV4: ['corte'], reflexoS4: ['mordida'], impostor4: ['corte'], guardaRosto4: ['mordida'], sentinelaR4: ['mordida'], reflexo4: ['mordida'], copiaBau4: [] });
Object.assign(XP3, { cervoV4: 460, vespaV4: 380, batedorV4: 420, reflexoS4: 420, impostor4: 400, guardaRosto4: 480, sentinelaR4: 2600, reflexo4: 60, copiaBau4: 9000 });
Object.assign(COBRE3, { cervoV4: 30, vespaV4: 20, batedorV4: 80, reflexoS4: 0, impostor4: 120, guardaRosto4: 150, sentinelaR4: 0, reflexo4: 0, copiaBau4: 0 });
Object.assign(DROP3, { cervoV4: [['gole4', 0.3]], vespaV4: [['pimenta4', 0.25]], batedorV4: [['bombaP4', 0.3], ['frasco', 0.15]], reflexoS4: [['tintaF4', 0.15], ['pluma', 0.1]], impostor4: [['rede4', 0.25]], guardaRosto4: [['frasco', 0.25], ['velaB4', 0.2]] });
MOVES3.cervoV4 = [{ nm: 'Galhada de Cristal', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, st: ['caido', 1, 35], p: 3 }, { nm: 'Investida Refletida', alc: [1, 3], pow: 1.0, def: { k: 'desvio' }, p: 2, rec: 2 }];
MOVES3.vespaV4 = [{ nm: 'Ferrão-Prisma', alc: [1, 1], pow: 0.9, def: { k: 'anel' }, st: ['azar', 1, 40], p: 3 }, { nm: 'Enxame de Luz', alc: [1, 2], pow: 0.8, largo: true, def: { k: 'seq', n: 4 }, p: 2, rec: 2 }];
MOVES3.batedorV4 = [{ nm: 'Faca de Máscara', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, st: ['quebrado', 2, 40], p: 3 }, { nm: 'Troca de Rosto', alc: [1, 2], pow: 0.9, def: { k: 'desvio' }, st: ['tonto', 1, 40], p: 2, rec: 2 }];
MOVES3.reflexoS4 = [{ nm: 'Raio Devolvido', alc: [1, 3], pow: 1.0, tipo: 'luz', def: { k: 'desvio' }, p: 3 }, { nm: 'Espelhar', pag: 'Luz + Reflexo', alc: [1, 3], pow: 0.8, largo: true, tipo: 'luz', def: { k: 'anel' }, st: ['azar', 1, 50], p: 2, rec: 2 }];
MOVES3.impostor4 = [{ nm: 'Punhal Emprestado', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, p: 3 }, { nm: 'A Sua Voz', alc: [1, 3], pow: 0.9, tipo: 'luz', def: { k: 'desvio' }, st: ['selado', 1, 40], p: 2, rec: 2 }];
MOVES3.guardaRosto4 = [{ nm: 'Alabarda de Prata', alc: [1, 2], pow: 1.1, def: { k: 'anel' }, p: 3 }, { nm: 'Escudo de Rostos', alc: [1, 1], pow: 0.8, def: { k: 'agarrao' }, prende: true, p: 2, rec: 2 }];
MOVES3.sentinelaR4 = [{ nm: 'A Flecha Que Erra Certo', alc: [2, 5], pow: 1.05, def: { k: 'desvio' }, st: ['marcado', 2, 70], p: 3 }, { nm: 'Chuva de Vidro', alc: [2, 5], pow: 0.8, largo: true, def: { k: 'seq', n: 4 }, p: 2, rec: 2 }, { nm: 'A Flecha Que Não Erra', alc: [2, 6], pow: 1.6, def: { k: 'anel' }, prep: true, p: 1, rec: 4 }];
MOVES3.reflexo4 = [{ nm: 'Golpe Copiado', alc: [1, 2], pow: 1.0, def: { k: 'anel' }, p: 3 }];
const ULTG5 = { m: 1 };
MOVES3.copiaBau4 = [{ nm: 'Mordida Repetida', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, st: ['quebrado', 1, 40], p: 3 },
  { nm: 'O Seu Golpe, Devolvido', alc: [1, 2], get pow() { return Math.max(0.9, Math.min(1.5, ULTG5.m * 0.75)); }, def: { k: 'seq', n: 4 }, p: 2, rec: 2 },
  { nm: 'Tampa de Espelho', alc: [1, 1], pow: 0.7, def: { k: 'agarrao' }, prende: true, st: ['tonto', 1, 50], p: 1, rec: 3 },
  { nm: 'Os Reis Repetidos', alc: [1, 3], pow: 1.6, def: { k: 'desvio' }, prep: true, p: 1, rec: 4 }];
Object.assign(LUTA4, {
  cervosV4: { nm: 'Cervos de Vidro', inimigos: ['cervoV4', 'cervoV4'], bioma: 'clareira', seed: 5501 },
  vespasV4: { nm: 'Vespas-Prisma', inimigos: ['vespaV4', 'vespaV4', 'vespaV4'], bioma: 'clareira', seed: 5502 },
  reflexosV4: { nm: 'Reflexos Soltos', inimigos: ['reflexoS4', 'reflexoS4', 'batedorV4'], bioma: 'clareira', seed: 5503 },
  reflexosV4b: { nm: 'Reflexos Soltos', inimigos: ['reflexoS4', 'reflexoS4', 'reflexoS4'], bioma: 'clareira', seed: 5504 },
  batedoresV4: { nm: 'Batedores da Corte', inimigos: ['batedorV4', 'batedorV4', 'impostor4'], bioma: 'clareira', seed: 5505 },
  guardasR4: { nm: 'Guardas dos Rostos', inimigos: ['guardaRosto4', 'impostor4', 'impostor4'], bioma: 'clareira', seed: 5506 }
});
{ const _lp5 = lutaPatrulha4; lutaPatrulha4 = async function (id) { if (ehVidro5()) { const _lv = lutaVila3; const m = CID12.ult[REINO4.grupo];
    lutaVila3 = cfg => _lv(Object.assign({}, cfg, { vidro: m === 'vidroA' || m === 'vidroB', vidro4: true, bgPerda: t => (/vidro[CDE]/.test(m) ? bgFeira5(t) : bgVidraca5(t)), ally4: c5() >= 4 ? ['nando'] : null })); try { return await _lp5.apply(this, arguments); } finally { lutaVila3 = _lv; } } return _lp5.apply(this, arguments); }; }
// ---------- a arena da Floresta: REFLEXOS (a cada 3 rodadas, uma cópia de vidro do mais forte do grupo) ----------
{ const _a5 = arena3; arena3 = function (cfg) {
  if (cfg && cfg.copia4 && !cfg.party) { const b = G.grupo3.find(m => m.id === 'bau'); cfg = Object.assign({}, cfg, { party: b ? [b] : partyPadrao3().slice(0, 1) }); }
  const p = _a5.call(this, cfg); if (AR && cfg && cfg.vidro4) AR.vidro4 = 2;
  if (AR && cfg && cfg.copia4) { AR.copia4 = true; AR.contra5 = G.flags.espioes5 === 'contra'; const B = AR.u.find(u => u.lado === 'p' && u.id === 'bau'), C = AR.u.find(u => u.id === 'copiaBau4');
    if (B && C) { C.nome = 'O Baú Repetido'; C.spr = (t, s) => { const c = B.spr(t, s, B); return c ? tint4(c, '#bfe8ff', 0.4) : reflexoArt5(Math.floor(t / 14), s); };
      if (AR.contra5) { aplicarEst3(C, 'fraco', 2, 100, true); aplicarEst3(C, 'tonto', 1, 100, true); AR.msgContra5 = true; } } }
  return p; }; }
{ const _nr5 = novaRodada; novaRodada = function () { const r = _nr5.apply(this, arguments);
  try {
    if (AR && AR.msgContra5 && AR.rodada >= 1) { AR.msgContra5 = false; falaArena('A cópia hesita: ela decorou as notícias FALSAS que os espiões levaram. Ela te esperava amanhã.'); }
    if (AR && AR.copia4 && AR.rodada > 1 && AR.rodada % 4 === 0) { const B = AR.u.find(u => u.lado === 'p' && u.id === 'bau' && u.hp > 0); if (B) { aplicarEst3(B, 'grito', 2, 100, true); const h = Math.round(B.mhp * 0.08); B.hp = Math.min(B.mhp, B.hp + h); num(B, '+' + h, '#8aff9a'); falaArena('De dentro de um espelho, a Lume bate no vidro com as duas mãos e grita o seu nome. O de VERDADE.'); } }
    if (AR && AR.vidro4 && AR.rodada > 0) { AR.vidro4--; if (AR.vidro4 <= 0) { AR.vidro4 = 3; const vivos = AR.u.filter(u => u.lado === 'e' && u.hp > 0);
      if (vivos.length && AR.u.filter(u => u.id === 'reflexo4' && u.hp > 0).length < 2) { const alvo = AR.u.filter(u => u.lado === 'p' && u.hp > 0 && !u.invocada).sort((a, b) => (b.atkF + b.atkM) - (a.atkF + a.atkM))[0];
        if (alvo) { const [x, y] = livrePerto3(COLS - 3, clamp(alvo.y, 0, ROWS - 1)); const u = novaUnidade(Object.assign({ id: 'reflexo4' }, INIM3.reflexo4, { nome: 'Reflexo de ' + (alvo.nome || '?'),
            spr: (t, s) => { const c = alvo.spr && alvo.spr(t, s, alvo); return c ? tint4(c, '#bfe8ff', 0.55) : reflexoArt5(Math.floor(t / 14), s); } }), 'e', x, y);
          u.hp = u.mhp; AR.u.push(u); poeira3(cxu(u), cyu(u), 14, '#e8f8ff', { v: 1 }); sfx('rune'); falaArena('Um espelho da Corte pisca: sai um REFLEXO de ' + (alvo.nome || 'alguém') + '. Cópia não tem reflexo, mas bate igual.'); } } } }
  } catch (e) { console.error(e); }
  return r; }; }
{ const _gp5 = golpe; golpe = async function (u, o, mult) { if (AR && AR.copia4 && u && u.lado === 'p') ULTG5.m = mult || 1; if (u && u.id === 'nando4' && o && o.id === 'reflexo4') mult = (mult || 1) * 2; return _gp5.call(this, u, o, mult, ...[].slice.call(arguments, 3)); }; }
{ const _dh5 = desenhaHud6; desenhaHud6 = function () { if (AR && (AR.vidro4 || AR.copia4)) { bx.fillStyle = 'rgba(190,230,255,0.08)'; bx.fillRect(0, 0, W, H); } return _dh5.apply(this, arguments); }; }
// ---------- o NANDO (aliado que você controla): arqueiro de vidro, área e precisão ----------
function nandoSpr5(t, s) { const L = IA3.am_nando_arena; if (L && L.length) return escAm4('nando', 'arena', L[Math.floor(t / 30) % 2]); return fimH13(humano13('nando_t').s[0]); }
function nandoUnid5() { const bau = (G.grupo3 || []).find(m => m.id === 'bau'), lv = (bau && bau.lv) || 100;
  return novaUnidade({ id: 'nando4', nome: 'Nando', lv, mhp: 10400 + (lv - 100) * 100, mmp: 100, atkF: 230 + (lv - 100) * 2, atkM: 120, defF: 80, defM: 100, vel: 15, ten: 40, des: 22, dom: 0, ps: 4, spr: nandoSpr5 }, 'p', 0, 0); }
ARMA3.nando4 = { nm: 'Arco de Vidro', min: 2, max: 6, forma: 'unico', pow: 1.0, visao: true }; PASSOS3.nando4 = 4;
TEC3.nandoFlecha5 = { quem: 'nando4', nm: 'Flecha de Vidro', ac: 3, pm: 0, rec: 0, alvo: 'ini', alc: [2, 6], d: 'x1.3 e MARCADO por 2. Se o alvo JÁ estava marcado, x2.0. Contra REFLEXOS, sempre dobro.',
  run: async (u, o) => { const m = !!(o.st && o.st.marcado); await golpe(u, o, m ? 2.0 : 1.3); if (o.hp > 0) aplicarEst3(o, 'marcado', 2, 100, true); falaArena(m ? 'Nando: "Segunda flecha. Sempre a segunda."' : 'Nando: "Marcado. Agora é fácil."'); } };
TEC3.nandoChuva5 = { quem: 'nando4', nm: 'Chuva de Cacos', ac: 4, pm: 0, rec: 2, alvo: 'ini', alc: [2, 6], d: 'O alvo e todo inimigo a 1 casa dele levam x0.8 e ficam com AZAR (40%).',
  run: async (u, o) => { for (const e of AR.u.filter(e => e.lado === 'e' && e.hp > 0 && ad(e, o) <= 1)) { await golpe(u, e, 0.8); if (e.hp > 0) aplicarEst3(e, 'azar', 1, 40); } sfx('crit'); } };
TEC3.nandoMira5 = { quem: 'nando4', nm: 'O Mais Velho', ac: 2, pm: 0, rec: 3, alvo: 'si', d: 'Ele organiza a turma como sempre organizou: todo aliado ganha GRITO por 2 e o mais ferido cura 15%.',
  run: async u => { const al = AR.u.filter(o => o.lado === 'p' && o.hp > 0); for (const o of al) aplicarEst3(o, 'grito', 2, 100, true); const f = al.sort((a, b) => a.hp / a.mhp - b.hp / b.mhp)[0]; if (f) { const h = Math.round(f.mhp * 0.15); f.hp = Math.min(f.mhp, f.hp + h); num(f, '+' + h, '#8aff9a'); } falaArena('Nando: "Fila. Um de cada vez. Eu conto até três."'); } };
{ const _td5 = tecsDe3; tecsDe3 = function (u) { if (u && u.id === 'nando4') return ['nandoFlecha5', 'nandoChuva5', 'nandoMira5']; return _td5.apply(this, arguments); }; }
{ const _nr5n = novaRodada; novaRodada = function () {
  try { if (AR && AR.rodada === 0 && PALLY4 && PALLY4.includes('nando')) { const mid = Math.floor(ROWS / 2), u = nandoUnid5(), [x, y] = livrePerto3(2, mid - 2); u.x = x; u.y = y; AR.u.push(u); PALLY4 = PALLY4.filter(q => q !== 'nando'); } } catch (e) { console.error(e); }
  return _nr5n.apply(this, arguments); }; }
// ---------- A FOTO DE TURMA (técnica dupla: o baú e o Nando) — os 5 cacos de memória ----------
TEC3.fotoTurma5 = { quem: 'bau', humanoTb: true, nm: 'A Foto de Turma (com o Nando)', ac: 4, pm: 25, rec: 99, alvo: 'si', get lv() { return G.flags.foto5 ? 0 : 9999; },
  d: 'Oitava série, a foto do fim do ano, o Nando arrumando todo mundo na fila. Todo aliado cura 20% e ganha GRITO e VELA por 2; todo inimigo fica TONTO (chefes 30%). 1 vez por luta.',
  run: async u => { cutIn10('Xis!', 'A Foto de Turma', f => escAm4('nando', 'arena', iaq('am_nando_arena', 0))); await wait(30); shake(4); sfx('crit');
    for (const o of AR.u.filter(o => o.lado === 'p' && o.hp > 0)) { const h = Math.round(o.mhp * 0.2); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); aplicarEst3(o, 'grito', 2, 100, true); aplicarEst3(o, 'vela', 2, 100, true); }
    for (const o of AR.u.filter(o => o.lado === 'e' && o.hp > 0)) aplicarEst3(o, 'tonto', 1, o.chefe ? 30 : 100, !o.chefe); } };
const CACOS5 = { 1: ['vidroB', 50, 38, 'o Caio de goleiro, de luva furada, dando um pulo que nunca foi tão alto'], 2: ['vidroB', 8, 3, 'o Duda de cabelo arrepiado, segurando uma chave de fenda que ele tinha roubado da aula de ciências'], 3: ['vidroB', 34, 6, 'o Beto no canto da fila, desenhando no braço da cadeira, sem olhar pra câmera'], 4: ['vidroD', 6, 33, 'o Rafa fazendo chifrinho na cabeça de alguém, pego no flagra pelo flash'], 5: ['vidroD', 44, 6, 'um menino magro de mochila torta no meio da fila, rindo de alguma coisa. Você. Atrás de você, o Nando, com a mão no seu ombro, arrumando a fila'] };
for (const i of [1, 2, 3, 4, 5]) FN12['caco5_' + i] = async () => { const F = G.flags, [m, x, y, txt] = CACOS5[i], k = 'caco5_' + x + '_' + y; if (F[k]) return say('* Só o lugar onde o caco estava.');
  F[k] = 1; F.cacos5 = (F.cacos5 || 0) + 1; sfx('item'); await say('* Um caco de espelho que não reflete o que está na frente dele. Ele mostra um pedaço de uma FOTO: ' + txt + '.');
  await say('[Caco de memória ' + F.cacos5 + ' de 5. — Esse lugar guarda o que os espelhos viram. E alguém, um dia, olhou para uma foto nossa na frente de um espelho.]', 'sis');
  if (F.cacos5 >= 5 && !F.foto5) { F.foto5 = true; await say('* Os cinco cacos se encaixam sozinhos na sua mão: a foto de turma da oitava série, inteira. Embaixo, em caneta: "8ºB — ninguém sai da fila. N."', 'n');
    await say('[A foto que o Nando levou para a homenagem. — TÉCNICA DUPLA NOVA: A FOTO DE TURMA (o baú e o Nando, 1 vez por luta).]', 'sis'); } };
// ---------- os espelhos (REFLEXO) ----------
const ESP5 = {}; for (const [mk_, d] of Object.entries(CIDADES12)) for (const e of d.espelhos || []) ESP5['esp5_' + e.id] = Object.assign({ de: mk_ }, e);
async function usarEspelho5(k) { const e = ESP5[k], F = G.flags; if (!e) return;
  if (!F.reflexo4) return say('* Um espelho de moldura de prata. Ele mostra você, e atrás de você, um lugar que não está atrás de você. Você encosta a mão: é só vidro.');
  if (e.req && !F[e.req]) return say('* O espelho mostra um salão enorme cheio de espelhos. Mas ele está FOSCO, como se alguém tivesse bafejado nele. — Precisa de convite.');
  sfx('rune'); await fadeOut(10); irPara4(e.para, e.tx, e.ty); }
// ---------- falas ----------
Object.assign(FALA12, {
  ithrienV5: () => [c5() < 5 ? '* A Sentinela não olha para você: "A Floresta não recebe o reino, Majestade. Vá embora."' : (G.flags.rostos5ok >= 3 ? 'Os três rostos voltaram. Eu fiquei devendo uma coisa que não se paga. — Eu odeio dever.' : 'Eu fiquei duas semanas presa no meu próprio espelho, vendo uma cópia mandar nos meus. — Não me olhe assim. Eu estou bem. Eu sou de vidro.')],
  guardaV5: () => [c5() >= 5 ? '* O sentinela de vidro bate o arco no peito: "A Sentinela voltou. A de verdade. Ela xingou três pessoas hoje. Estamos todos felizes."' : '* O sentinela de vidro: "A Sentinela anda estranha. Ela sorri. Ela nunca sorri."'],
  semRosto5: () => ['* O elfo vira o rosto para você. Não tem rosto: só pele lisa, como uma pedra de rio. Ele escreve no ar com o dedo: "VENDERAM".'],
  elfos5: () => ['* "Na Floresta ninguém mente. O vidro não deixa." — "...Até agora."', '* Uma criança elfa encosta o nariz na sua perna e olha o reflexo dela na sua tampa. "Você reflete torto. Gostei."'],
  lojaV5: () => ['* "Cacos, flechas, poções de orvalho. Tudo transparente, inclusive o preço."'],
  nandoV5: () => ['Eu vou ser o padrinho. Eu já decidi. A Lume já aceitou. Você nem foi consultado.', 'Às vezes o vidro da janela me mostra outra coisa. — Deve ser cansaço. Esquece.', 'Eu organizei a sua homenagem, sabia? Eu escrevi um discurso. Eu nunca terminei de ler.'],
  madame5: () => ['* Madame Sem-Rosto ajeita a máscara branca: "Rostos, vozes, assinaturas. Tudo com garantia. A garantia é que ninguém vai saber."'],
  mascara5: () => ['* O Mascareiro: "Rosto de rei? Rosto de noiva? Rosto de morto? Tenho de tudo. Só não tenho o seu. Ainda."'],
  feira5: () => ['* Um freguês experimenta um rosto de velho no lugar do dele. Fica bem. Ele compra.', '* "Eu sou a embaixadora de Corvalha. Hoje. Amanhã eu sou outra coisa."', '* Uma moça de máscara olha para você por muito tempo. "Quanto é o rosto do rei-baú?" — "Não está à venda." — "Tudo está à venda. Pergunta pro Espelho."'],
  guardaR5: () => ['* O guarda da Corte não mexe a máscara: "Sem convite, não passa. Com convite, também não, se a Madame não gostar de você."'],
  susp5: () => ['* Alguém olha para você um segundo a mais do que devia.']
});
// ---------- lugares e viagem ----------
{ const _or5 = opsRegiao4; opsRegiao4 = function (grupo) { const L = _or5.apply(this, arguments);
  for (const [k, l] of [['torre4', 'A Torre da Sentinela'], ['pousadaV', 'A Pousada do Orvalho'], ['lojaV', 'A Loja de Cacos'], ['casaNando', 'A casa do Nando'], ['nandoV', 'O Nando'], ['nando4', 'A clareira do arqueiro'], ['corte4', 'Madame Sem-Rosto'], ['lojaRosto', 'O Mascareiro'], ['trono4', 'O Trono dos Rostos'], ['voltaVidro5', 'A estrada (voltar ao reino)'], ['semR1', 'Um elfo sem rosto'], ['semR2', 'Uma elfa sem rosto'], ['semR3', 'Um elfo sem rosto'], ['susp5_1', 'O copeiro da Coroa'], ['susp5_2', 'O guarda lobo'], ['susp5_3', 'A irmã da capela'], ['susp5_4', 'O escrivão de Salgema']]) L.push({ k, label: l, d: '' });
  for (const k of Object.keys(ESP5)) L.push({ k, label: 'Um espelho', d: '' });
  return L; }; }
Object.assign(LOJAS4, { vidro: { nm: 'A Loja de Cacos', it: [['frasco', 50], ['gole4', 20], ['tintaF4', 75], ['orvalho5', 60], ['pimenta4', 35], ['plumaA4', 320], ['cacoAmuleto5', 900, 'Um caco de vidro da Floresta num cordão. +18 MAG, +10 RESIST (amuleto). Só um.']] },
  rosto: { nm: 'O Mascareiro', it: [['bombaP4', 50], ['rede4', 40], ['velaB4', 40], ['mascara5', 150]] } });
ITEM3.orvalho5 = { nm: 'Poção de Orvalho', d: 'Orvalho de folha de vidro: cura 30% e tira AZAR e TONTO de um aliado.', ap: 2, alvo: 'vivo', alc: 1 };
ITEM3.mascara5 = { nm: 'Máscara da Corte', d: 'Uma máscara branca sem expressão. Um inimigo comum fica TONTO por 1 rodada (ele não sabe quem você é).', ap: 2, alvo: 'inimigo', alc: 3 };
ORDEM_IT4.push('orvalho5', 'mascara5');
EQ3.cacoAmuleto5 = { nm: 'Caco da Floresta', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mag: 18, mdef: 10 }, fx: [], d: 'Um caco de vidro da Floresta num cordão. +18 MAG, +10 RESIST.' };
EQ3.lagrimaIth5 = { nm: 'Lágrima da Sentinela', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { atk: 20, mag: 20, spd: 1 }, fx: [], d: 'Ithrien nunca chorou. Isso aqui é vidro. Ela insiste. +20 ATQ, +20 MAG, +1 VEL.' };
{ const _ef5 = typeof efeitoItem4 === 'function' ? efeitoItem4 : null; if (_ef5) efeitoItem4 = async function (k, u, o) {
  if (k === 'orvalho5' && o) { const h = Math.round(o.mhp * 0.3); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); for (const s of ['azar', 'tonto']) if (o.st) delete o.st[s]; return true; }
  if (k === 'mascara5' && o) { aplicarEst3(o, 'tonto', 1, o.chefe ? 0 : 100, true); falaArena(o.chefe ? 'O chefe ri da máscara.' : 'Ele olha a máscara e não sabe mais quem é quem.'); return true; }
  return _ef5.apply(this, arguments); }; }
{ const _ur5 = usarRegiao4; usarRegiao4 = async function (k) {
  const F = G.flags;
  if (ESP5[k]) { await usarEspelho5(k); return true; }
  if (/^susp5_/.test(k)) { await suspeito5(k); return true; }
  if (/^semR/.test(k)) { await semRosto5(k); return true; }
  switch (k) {
    case 'torre4': await say(pick4(FALA12.ithrienV5()), c5() >= 5 ? 'ithrien17' : 'n'); return true;
    case 'pousadaV': if ((G.cobres3 || 0) < 40) { await say('* Quarenta cobres a noite. Falta cobre.'); return true; } { const q = await choose('* A Pousada do Orvalho: dormir numa cama de folha de vidro? (40 cobres)', ['Sim', 'Não'], 'n'); if (q === 0) { G.cobres3 -= 40; await descansar3(); } } return true;
    case 'lojaV': await lojaReino4('vidro'); return true;
    case 'lojaRosto': return mascareiro5();
    case 'casaNando': await say(c5() >= 7 ? '* A casa do Nando: arrumada demais. Na mesa, um papel com um discurso pela metade. Ele cobriu com um livro quando você olhou.' : '* A casa de um sentinela. Arco na parede, flecha no chão, cama feita com régua.'); return true;
    case 'nandoV': await say(pick4(FALA12.nandoV5()), 'nando'); return true;
    case 'corte4': await say(pick4(FALA12.madame5()), 'madame5'); return true;
    case 'trono4': await say('* O Trono dos Rostos, vazio. O espelho atrás dele está rachado de cima a baixo. Nenhum reflexo. Nem o seu.'); return true;
    case 'voltaVidro5': { const q = await choose('* A estrada de vidro até o reino. Dois dias de carroça.', ['Voltar à Capital', 'Ficar'], 'n', 1); if (q === 0) { await fadeOut(14); irPara4('capital', 81, 42); } return true; }
  }
  return _ur5.apply(this, arguments); }; }
async function mascareiro5() { const F = G.flags;
  if (c5() >= 5 && !F.rostoF5) { const q = await choose('* O Mascareiro tem, pendurado no meio dos outros, um rosto de elfo. Sem dono. "Quatrocentos cobres. Rosto de elfo dura muito."', ['Comprar o rosto (400)', 'Ver a loja', 'Sair'], 'n', 2);
    if (q === 0) { if ((G.cobres3 || 0) < 400) return say('* "Sem cobre, sem cara."'); G.cobres3 -= 400; F.rostoF5 = true; F.rostosT5 = (F.rostosT5 || 0) + 1; sfx('item'); await say('[Um rosto de elfo, guardado num pano. — Leve para a Vidraça.]', 'sis'); return true; }
    if (q === 2) return true; }
  await lojaReino4('rosto'); return true; }
FN12.tesouro_vb1 = async () => tesouro4(6, 40, { orvalho5: 2, frasco: 1 }, 400, 'Um baú de vidro, limpo por dentro: duas Poções de Orvalho, um frasco e cobres.');
FN12.tesouro_vb2 = async () => { const F = G.flags, k = 'tes4_58_12'; const ja = F[k]; await tesouro4(58, 12, { plumaA4: 1 }, 600, 'Atrás da parede de vidro: uma Pena de Âmbar, cobres... e, embrulhado em seda, um ROSTO de elfo. Ainda quente.'); if (!ja) { F.rostosT5 = (F.rostosT5 || 0) + 1; await say('[Um rosto de elfo. — Leve para a Vidraça.]', 'sis'); } };
FN12.tesouro_vd1 = async () => tesouro4(52, 36, { tintaF4: 2, bombaP4: 2 }, 700, 'Um baú de prata da Corte: tinta forte, bombas e o pagamento de alguém que não veio buscar.');
FN12.tesouro_vd2 = async () => { const F = G.flags, k = 'tes4_10_6'; const ja = F[k]; await tesouro4(10, 6, { velaB4: 2 }, 800, 'O cofre de um impostor: velas, cobres... e um ROSTO de elfo numa caixinha com etiqueta: "ENTREGAR AO ESPELHO".'); if (!ja) { F.rostosT5 = (F.rostosT5 || 0) + 1; await say('[Um rosto de elfo. — Leve para a Vidraça.]', 'sis'); } };
async function semRosto5(k) { const F = G.flags; F.rostosD5 = F.rostosD5 || {};
  if (F.rostosD5[k]) return say(['* O elfo, de rosto de volta, ri de qualquer coisa. Ele tinha esquecido como é rir com a cara.', '* A elfa passa a mão no próprio rosto o tempo todo. "Tá no lugar. Tá no lugar."', '* "Eu me olhei no lago três horas. Eu era bonito e não sabia."'][['semR1', 'semR2', 'semR3'].indexOf(k)]);
  const tem = (F.rostosT5 || 0) - Object.keys(F.rostosD5).length;
  if (tem <= 0) return say(pick4(FALA12.semRosto5()));
  F.rostosD5[k] = 1; F.rostos5ok = Object.keys(F.rostosD5).length; sfx('heal');
  cena3(t => bgVidraca5(t), so7([atorEu(96, 186), atorLume3(64, 186), atHum5(k === 'semR2' ? 'elfaV' : 'elfaV', 160, 186)])); await fadeIn(10);
  await say('* Você tira o rosto do pano. Ele sobe sozinho, como folha em água, e encaixa. Olhos, boca, uma pinta no queixo. A pessoa pisca pela primeira vez em semanas e chora sem saber fazer barulho direito.', 'n');
  G.cobres3 = (G.cobres3 || 0) + 300; const I = itens3(); I.orvalho5 = (I.orvalho5 || 0) + 1; await say('[300 cobres e uma Poção de Orvalho. Rostos devolvidos: ' + F.rostos5ok + ' de 3.]', 'sis');
  if (F.rostos5ok >= 3 && c5() >= 5) { darEquip3('lagrimaIth5'); await say('* A Sentinela Ithrien atravessa a praça e para na sua frente. Ela não agradece. Ela põe na sua mão um caco de vidro em forma de gota.', 'n'); await say('[LÁGRIMA DA SENTINELA (+20 ATQ, +20 MAG, +1 VEL).]', 'sis'); }
  await fadeOut(10); }
// a Estação: a Floresta de Vidro (depois dos espiões)
{ const _vg5 = viagem4; viagem4 = async function () {
  const F = G.flags; if (c5() < 2) return _vg5.apply(this, arguments);
  const ops = [{ label: 'O Norte', d: 'Carroça até a fronteira, depois a Estrada do Norte.' }, { label: 'Fundo-de-Forja', d: 'Carroça até a montanha. Depois, a Boca.' }, { label: 'A Floresta de Vidro', d: 'Dois dias de carroça para o sudoeste, até onde as árvores viram cristal.' }, { label: 'Ficar', d: '' }];
  const i = await list({ x: -OXW() + Math.max(6, (W - 200) / 2), y: 60, w: 200, title: 'A Estação · destinos', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 });
  if (i === 0) { await fadeOut(12); irPara4('norteEstrada', 31, 42); return true; }
  if (i === 1) { await fadeOut(14); irPara4('forjaBoca', 26, 30); return true; }
  if (i === 2) { if (c5() === 2 && !F.visto_vidro) return chegadaVidro5(); await fadeOut(14); irPara4('vidroA', 30, 38); return true; }
  return true; }; }
EVT4.push(async () => { const M = MUNDO4.find(m => m.id === 'vidro'); if (M && !M.g) { M.g = 'vidro4'; M.d = () => 'Árvores de cristal, a Vidraça dos elfos, as Clareiras de Reflexo e, debaixo delas, o que ninguém deveria achar.'; }
  for (const m of ['vidroA', 'vidroB', 'vidroC', 'vidroD']) if (!VAO_ORDEM4.includes(m)) VAO_ORDEM4.push(m); });
{ const _dv5 = destinosVao4; destinosVao4 = function () { return _dv5.apply(this, arguments).map(o => grupoDe4(o.m) === 'vidro4' ? Object.assign(o, { d: 'A Floresta de Vidro.' }) : o); }; }

// ---------- a história do Cap. 5 ----------
{ const _h4c5 = histT4_4; histT4_4 = function () {
  const F = G.flags, s = c5();
  if ((F.c4m4 || 0) < 6) return _h4c5();
  if (s === 0) return { nm: 'O embaixador repetido', d: 'Cartas com o selo da Floresta de Vidro prometem coisas a todos os reinos. O embaixador Elarin pede uma audiência urgente.', onde: 'A Embaixada da Floresta de Vidro (Distrito das Embaixadas)', ks: ['emb_vidro'], run: embaixador5 };
  if (s === 1) { const ach = (F.susp5 || {}); return { nm: 'Os espiões da Corte', d: 'A Corte dos Rostos tem espiões no Distrito. Cópias erram sempre no que mudou DEPOIS que o rosto foi copiado. Achados: ' + Object.values(ach).filter(v => v === 'espiao').length + ' de 3.', onde: 'O Distrito das Embaixadas (os suspeitos)', ks: ['susp5_1', 'susp5_2', 'susp5_3', 'susp5_4'], run: async () => suspeito5(ULTK5) }; }
  if (s === 2) return { nm: 'A Floresta sob suspeita', d: 'A Floresta de Vidro fechou as portas. O Nando, seu amigo, é sentinela lá. A Estação tem carroça.', onde: ehVidro5() ? 'A Torre da Sentinela (Vidraça)' : 'A Estação do Bonde (Bairro Novo)', ks: ['viagem', 'torre4'], run: async () => (ehVidro5() ? sentinelaFria5() : viagem4()) };
  if (s === 3) return { nm: 'O mais velho', d: 'O Nando foi para as Clareiras de Reflexo atrás de cópias e não voltou.', onde: 'A clareira do arqueiro (Clareiras, sudoeste)', ks: ['nando4'], run: reencontroNando5 };
  if (s === 4) return { nm: 'A Sentinela Repetida', d: '"A Sentinela nunca me chamou de Nando." Há alguma coisa errada na Torre.', onde: 'A Torre da Sentinela (Vidraça)', ks: ['torre4'], run: sentinelaRepetida5 };
  if (s === 5) return { nm: 'A Feira dos Rostos', d: 'Debaixo das Clareiras, a Corte dos Rostos vende rostos e vozes. O espelho fundo das Clareiras leva até lá.', onde: 'Madame Sem-Rosto (a Feira, pelo espelho do nordeste das Clareiras)', ks: ['corte4'], run: madame5 };
  if (s === 6) return { nm: 'Os Reis Repetidos', d: 'O espelho da Feira leva ao Salão dos Espelhos. No fim dele, o Trono dos Rostos.', onde: 'O Trono dos Rostos (Salão dos Espelhos → norte)', ks: ['trono4'], run: trono5 };
  return null; }; }
async function embaixador5() {
  const F = G.flags; cena3(t => bgEmb5(t), so7([atorEu(70, 186), atorLume3(40, 186), atHum5('elarin', 160, 186), atHum5('elarin', 200, 186)])); await fadeIn(14);
  await say('* Na Embaixada da Floresta de Vidro, tudo é transparente: a porta, as paredes, as mesas. E no meio da sala, DOIS embaixadores Elarin. Iguais. Até a ruga no canto do olho.', 'n');
  await say('Majestade. Graças ao vidro. — Esse aí entrou hoje de manhã dizendo que era eu. Ele sabe tudo que eu sei. Ele sabe até o nome do meu primeiro cavalo.', 'elarin5');
  await say('Majestade. Graças ao vidro. — Esse aí entrou hoje de manhã dizendo que era eu. Ele sabe tudo que eu sei. Ele sabe até o nome do meu primeiro cavalo.', 'elarin5');
  await say('* A Lume olha de um para o outro. Depois olha para a porta de vidro atrás deles. E puxa a sua alça devagar, sem dizer nada.', 'n');
  await say('* Na porta de vidro, o reflexo da sala: a mesa, as cortinas, a Lume, você... e UM embaixador. Só o da ESQUERDA tem reflexo.', 'n');
  const q = await choose('* Qual dos dois é o Elarin de verdade?', ['O da esquerda', 'O da direita'], 'me', 0);
  if (q === 1) { await say('* O da direita sorri. Um sorriso que não é de elfo. "Errou, Majestade." O rosto dele escorre como cera, e por baixo tem uma máscara branca.', 'n'); await say('[...Ele não tinha reflexo, e eu não falei nada? Eu falei. Você que não ouviu. — Tudo bem: agora ele vai brigar.]', 'sis'); }
  else { await say('* Você aponta o da direita. Ele ri. Um riso que não é de elfo. O rosto dele escorre como cera, e por baixo tem uma máscara branca.', 'n'); await say('[CÓPIA DO ESPELHO NÃO TEM REFLEXO. — Guardei isso com a etiqueta mais grossa que eu tenho.]', 'sis'); }
  await say('A Corte dos Rostos manda lembranças, Majestade. O Espelho quer muito conhecer o senhor. De perto. Bem de perto.', 'n');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['impostor4', 'impostor4'], seed: 5100, bioma: 'clareira', obrigatoria: true, tensao: 20, hora: 600, bgPerda: t => bgEmb5(t) });
  cena3(t => bgEmb5(t), so7([atorEu(70, 186), atorLume3(40, 186), atHum5('elarin', 160, 186)])); await fadeIn(14);
  await say('Majestade, a Floresta está sob suspeita em todos os reinos. Há duas semanas, cartas com o NOSSO selo prometem guerra para uns e paz para outros. Não fomos nós.', 'elarin5');
  await say('É a Corte dos Rostos: a rede de impostores do Espelho, o Guardado do rosto. Ele não é prisioneiro de ninguém. Ele vende rostos, vozes e assinaturas para quem pagar.', 'elarin5');
  await say('E eles têm gente aqui. No Distrito. Em todas as embaixadas, inclusive na do reino. Eu sei de pelo menos TRÊS.', 'elarin5');
  await say('Uma dica de quem estudou isso a vida inteira: a cópia sabe tudo o que o copiado sabia NO DIA da cópia. Ela erra sempre no que mudou DEPOIS.', 'elarin5');
  await say('[ESPIÕES: 4 suspeitos no Distrito; 3 são cópias. Fale com eles, ouça o que eles erram, e ACUSE. Acusar um inocente custa caro.]', 'sis');
  F.c5m4 = 1; F.susp5 = {}; salvar3(); await fadeOut(14);
}
const SUSP5 = {
  susp5_1: { nm: 'O copeiro da Coroa', p: 'passante', espiao: true, falas: ['Majestade! A Rainha Ada manda lembranças. Ela me disse ontem, no chá, que sente sua falta.', 'Eu sirvo o chá da Embaixada há vinte anos. Nunca derramei uma gota. Nunca.'], erro: 'A Ada DORME no Arquivo do reino desde o fim da guerra. Ela não toma chá com ninguém.' },
  susp5_2: { nm: 'O guarda lobo', p: 'loboM', espiao: true, falas: ['Kaarvo manda dizer que a fronteira está calma. Que nenhum lobo vai passar dos marcos.', 'Caio? Que Caio? Na Alcateia não tem nenhum Caio.'], erro: 'Todo lobo da Alcateia conhece o Caio desde o Norte. Ele dançou com a filha do Kaarvo na fogueira.' },
  susp5_3: { nm: 'A irmã da capela', p: 'fiel', espiao: false, falas: ['A profecia tem oito linhas, Majestade, mas a Igreja só lê até a quarta. A quinta dá medo. Eu leio escondida.', 'Rezo pelo senhor toda noite. Pelo senhor e pela moça de fogo. Ouvi dizer que tem casamento.'], erro: '' },
  susp5_4: { nm: 'O escrivão de Salgema', p: 'pescador', espiao: true, falas: ['Que tristeza o mar parado, né, Majestade? Faz meses. A Santa não dorme. Coitada.', 'Eu escrevo as cartas da Embaixada de Salgema. Letra bonita. Quer ver?'], erro: 'O mar voltou a cantar. A Santa dorme doze horas por noite. O Beto canta pra ela.' }
};
async function suspeito5(k) {
  const F = G.flags, S = SUSP5[k]; if (!S) return; F.susp5 = F.susp5 || {};
  if (F.susp5[k]) return say(F.susp5[k] === 'espiao' ? '* O lugar onde o espião estava. Só uma máscara branca no chão, já rachada.' : '* A irmã da capela reza. Ela te perdoou. Ela faz questão de te lembrar que te perdoou.');
  cena3(t => bgEmb5(t), so7([atorEu(80, 186), atorLume3(50, 186), atHum5(S.p, 170, 186)])); await fadeIn(10);
  for (const f of S.falas) await say(f, 'n');
  if (k === 'susp5_2' && (G.grupo3 || []).some(m => m.id === 'caio')) await say('* O Caio cheira o ar perto do guarda e franze o nariz: "Mano. Ele não tem cheiro. Lobo SEMPRE tem cheiro."', 'n');
  const q = await choose('* ' + S.nm + '.', ['Acusar: "Você é uma cópia."', 'Deixar quieto (por enquanto)'], 'me', 1);
  if (q !== 0) { await fadeOut(10); return; }
  if (S.espiao) {
    await say('* "...' + S.erro + '" Você diz. O rosto dele escorre como cera. Por baixo, a máscara branca da Corte.', 'n'); await fadeOut(10);
    await lutaVila3({ inimigos: ['impostor4', k === 'susp5_2' ? 'batedorV4' : 'impostor4'], seed: 5110 + Object.keys(F.susp5).length, bioma: 'clareira', obrigatoria: true, tensao: 20, hora: 600, bgPerda: t => bgEmb5(t) });
    F.susp5[k] = 'espiao'; sfx('item'); await say('[Um espião da Corte a menos. — ' + Object.values(F.susp5).filter(v => v === 'espiao').length + ' de 3.]', 'sis');
  } else {
    F.susp5[k] = 'inocente'; aplicaPol4({ fama: -2, pil: -1 }); await say('* A irmã arregala os olhos. Ela tem reflexo. Ela tem reflexo em tudo: na janela, na poça, na sua tampa. "...Eu? Eu sou da Igreja há quarenta anos, Majestade."', 'n');
    await say('[...Ela é de verdade. O Distrito inteiro viu. — Fama do reino caiu um pouco. Ela perdoa. Ela vai perdoar em voz alta, toda vez que passar por você.]', 'sis'); await fadeOut(10);
  }
  if (Object.values(F.susp5).filter(v => v === 'espiao').length >= 3) await espioes5();
}
async function espioes5() {
  const F = G.flags; cena3(t => bgEmb5(t), so7([atorEu(70, 186), atorLume3(40, 186), atHum5('elarin', 170, 186)])); await fadeIn(14);
  await say('Três máscaras. Três espiões. — Majestade, o que o reino faz com isso decide o que os outros reinos vão pensar da Floresta. E do senhor.', 'elarin5');
  const r = await escolhaD20('* Os espiões da Corte dos Rostos.', [
    { curto: 'Expor no Salão', txt: '"Amanhã, no Salão de Audiências, com todas as embaixadas: as máscaras na mesa. Todo mundo vê que a Floresta foi copiada." (A ordem e a fama sobem; os Pilares não gostam de ser feitos de bobos em público.)' },
    { curto: 'Contrainformação', txt: '"Ninguém fica sabendo. Os espiões continuam presos, mas as cartas deles continuam saindo, escritas por nós. A Corte vai acreditar no que a gente quiser." (O tesouro agradece; a ordem cai um pouco. E a Corte vai esperar o reino no dia errado.)' }], 'n');
  if (r.i === 0) { F.espioes5 = 'expor'; aplicaPol4({ ord: 5, fama: 3, pil: -3 }); await say('* No dia seguinte, três máscaras brancas em cima da mesa do Salão. O embaixador da Coroa fica branco. O de Corvalha sai antes do fim. A Floresta de Vidro, pela primeira vez em semanas, é olhada com pena e não com raiva.', 'n'); }
  else { F.espioes5 = 'contra'; aplicaPol4({ tes: 4, ord: -2 }); await say('* Naquela noite, três cartas saem do Distrito com as assinaturas certas e as mentiras certas: "O rei-baú só vai à Floresta no mês que vem." Em algum lugar, alguém sem rosto acredita.', 'n'); }
  await say('A Floresta fechou as portas para todo mundo, Majestade. Até para nós. — Mas tem um sentinela lá que vai abrir para o senhor. Um arqueiro chamado Fernando. Ele fala de um amigo que virou baú.', 'elarin5');
  await say('* O Nando. O mais velho da turma. O que organizava a fila da foto, a vaquinha do lanche, a festa surpresa que nunca era surpresa.', 'n');
  F.c5m4 = 2; salvar3(); await fadeOut(14);
}
async function chegadaVidro5() {
  const F = G.flags; await fadeOut(14); cena3(t => bgVidraca5(t), so7([atorEu(110, 186), atorLume3(80, 186), (G.grupo3 || []).some(m => m.id === 'caio') ? atCaio4(146, 186) : null])); await fadeIn(16);
  await say('* Dois dias de carroça. Primeiro as árvores ficam mais claras. Depois mais finas. Depois TRANSPARENTES. A Floresta de Vidro: um bosque inteiro de cristal, com a luz passando por dentro dos troncos.', 'n');
  await say('* Na entrada da Vidraça, a aldeia dos elfos, os sentinelas baixam os arcos quando veem a Lume. Ninguém sorri. Três elfos na praça não têm rosto: só pele lisa, como pedra de rio.', 'n');
  await say('[Rostos VENDIDOS. — Eu vou fingir que não fiquei com medo. Você finge também.]', 'sis');
  F.visto_vidro = true; (F.vist4 = F.vist4 || {}).vidroA = 1; salvar3(); await fadeOut(14); irPara4('vidroA', 30, 38);
}
async function sentinelaFria5() {
  const F = G.flags; cena3(t => bgVidraca5(t), so7([atorEu(96, 186), atorLume3(64, 186), atIth5(186, 188, false)])); await fadeIn(14);
  await say('* No alto da Torre, a Sentinela Ithrien. A mesma do ano passado: alta, cabelo de prata, o arco de vidro. Ela sorri quando vê você.', 'n');
  await say('[...Ela SORRI.]', 'sis');
  await say('Majestade. Que honra. — A Floresta não recebe o reino agora. Há coisas que a Floresta precisa resolver sozinha.', 'n');
  await say('O seu amigo, o sentinela Nando, foi para as Clareiras de Reflexo há três dias, atrás de cópias. Ele não voltou. — Vá buscá-lo, se quiser. E depois vão embora. Os dois.', 'n');
  await say('* Ela volta para a janela. Você olha para a janela também: o vidro reflete a sala, a Lume, você. A Sentinela está de costas para o vidro, e o vidro não mostra as costas dela.', 'n');
  await say('[...Ela não tem reflexo. — Não fala nada. Ainda não. Primeiro o Nando.]', 'sis');
  F.c5m4 = 3; salvar3(); await fadeOut(14);
}
async function reencontroNando5() {
  const F = G.flags; G.humano3 = false;
  cena3(t => bgVidro17(t, 'fosca'), so7([atorEu(96, 186), atorLume3(64, 186), atNando5(206, 190)])); await fadeIn(14);
  await say('* Na clareira, um elfo alto de pele escura e cabeça raspada, com o corpo meio de vidro nos ombros e nos braços, atira flechas num alvo. Uma atrás da outra. Todas no meio. Ele está cansado de um jeito que flecha nenhuma resolve.', 'n');
  await say('* Atrás do alvo, quatro REFLEXOS: cópias de vidro de gente que você não conhece. Ele derruba uma por uma sem olhar.', 'n');
  await say('* Ele ouve passos. Vira com a flecha puxada. Vê a Lume. Vê você. A flecha abaixa devagar.', 'n');
  await say('* Ele larga o arco no chão. Atravessa a clareira em quatro passos compridos. E abraça o baú. Antes de qualquer pergunta, antes de qualquer prova. Abraça com o corpo inteiro, como quem abraça alguém que voltou da chuva.', 'n');
  await say('...Eu sabia. — Eu sabia desde o dia que contaram de um baú que chorou no próprio velório. Só podia ser você. Você chorava em todo filme. Até em filme de ação.', 'nando');
  await say('[Ele não pediu prova. — O Caio pediu cheiro, o Duda pediu dobradiça, o Beto pediu desenho. Ele não pediu nada.]', 'sis');
  await say('Prova é pra quem tem dúvida. — Cópia não chora antes de ser abraçada. Você está chorando desde que eu baixei a flecha.', 'nando');
  await say('* Ele se afasta, segura a sua tampa com as duas mãos e olha bem. Do jeito que olhava para a fila da foto antes de deixar o fotógrafo bater.', 'n');
  await say('Eu organizei a sua homenagem. A missa, a coroa de flores, a vaquinha. Eu escrevi um discurso. — Eu nunca terminei de ler. Eu travei na terceira linha e o Caio leu o resto.', 'nando');
  await say('E aí no trem a gente fez um brinde pra você e... aqui estamos. Eu virei elfo. De vidro. Os elfos acham que eu sou um presságio. Eu acho que eu sou um cara de Mossoró com orelha pontuda.', 'nando');
  await say('...Mossoró? Você é de Mossoró?', 'lume');
  await say('* O Nando olha para a Lume. Olha para o anel no dedo dela. Olha para você. Abre um sorriso que vai de uma orelha pontuda até a outra.', 'n');
  await say('NÃO. — Noivos? NOIVOS? Eu vou ser o padrinho. Eu já decidi. Ninguém mais se candidata. Eu organizo a festa. Eu organizo a fila.', 'nando');
  await say('Ele organiza tudo? — Eu gostei dele.', 'lume');
  await say('* Depois a cara dele fecha, de sentinela de novo.', 'n');
  await say('A Sentinela anda estranha há duas semanas. — Ela sorri. Ela me chama de "Nando". Ela NUNCA me chamou de Nando. Ela me chama de "menino de vidro", desde o primeiro dia.', 'nando');
  await say('E a Floresta está cheia de reflexos soltos. Eu venho caçando eles sozinho. Eles saem dos espelhos. Eu ENTRO nos espelhos. — É a única coisa boa de ser de vidro.', 'nando');
  await say('Põe a tampa encostada no espelho e não pensa em nada. Igual quando a gente pulava o muro da escola: não olha pra baixo.', 'nando');
  F.reflexo4 = true; sfx('rune');
  await say('[PODER NOVO: o REFLEXO. Os ESPELHOS de moldura de prata levam para o outro lado das paredes de vidro. — O NANDO luta com vocês nas terras da Floresta: FLECHA DE VIDRO, CHUVA DE CACOS, O MAIS VELHO. Na Floresta, a Corte faz REFLEXOS do mais forte de vocês a cada 3 rodadas: a flecha dele quebra reflexo pela metade do esforço.]', 'sis');
  F.c5m4 = 4; salvar3(); await fadeOut(14);
}
async function sentinelaRepetida5() {
  const F = G.flags; cena3(t => bgVidraca5(t), so7([atorEu(96, 186), atorLume3(64, 186), atNando5(128, 190), atIth5(190, 188, true), atIth5(226, 188, true)])); await fadeIn(14);
  await say('* No alto da Torre, a Sentinela está à janela. E outra Sentinela está sentada na cadeira dela. As duas olham para vocês ao mesmo tempo, com o mesmo sorriso.', 'n');
  await say('Menino de vidro. — Ah, não. Nando. Desculpe. Nando.', 'n');
  await say('Nenhuma das duas. — Nenhuma das duas tem reflexo. Cadê ela? CADÊ ELA?', 'nando');
  await say('* As duas riem juntas. Atrás delas, no espelho grande da Torre, uma mulher de cabelo de prata bate no vidro por dentro com os punhos fechados. Sem som.', 'n');
  await say('[A de VERDADE está presa no espelho. — Quebra as cópias, e o espelho solta.]', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['sentinelaR4', 'sentinelaR4'], seed: 5200, bioma: 'clareira', vidro: true, vidro4: true, ally4: ['nando'], obrigatoria: true, tensao: 30, hora: 600, bgPerda: t => bgVidraca5(t) });
  cena3(t => bgVidraca5(t), so7([atorEu(96, 186), atorLume3(64, 186), atNando5(128, 190), atIth5(196, 188, false)])); await fadeIn(14);
  await say('* As duas cópias racham juntas e caem como vidro de janela. O espelho grande da Torre se parte ao meio, e a Sentinela Ithrien sai de dentro dele, de joelhos, com o cabelo cheio de caco.', 'n');
  await say('Duas semanas. — Duas semanas vendo uma coisa com a minha cara dar ordens aos meus. Vendendo os rostos dos meus. Sorrindo.', 'ithrien17');
  await say('Menino de vidro. — Você demorou.', 'ithrien17');
  await say('...Ela me chamou de menino de vidro. — É ela. É ela mesmo.', 'nando');
  await say('* A Sentinela levanta, tira um caco do cabelo, olha para você, e por um segundo a cara de pedra dela quase quebra.', 'n');
  await say('Rei-baú. Eu errei uma flecha em você, um ano atrás, de propósito. Hoje você veio me tirar de um espelho. — Estamos quites. Não espere que eu diga mais nada.', 'ithrien17');
  await say('A Corte dos Rostos tem uma FEIRA debaixo das Clareiras. Só se chega pelo espelho fundo, no nordeste. Lá eles vendem o que roubam. E de lá se chega ao Salão do Espelho.', 'ithrien17');
  await say('Ele vai querer o seu rosto, baú. O rosto do rei de uma nação. Com ele, qualquer impostor senta no seu trono, e o reino inteiro se curva. — Três reinos já coroaram o rei errado por causa dele.', 'ithrien17');
  await say('[Os elfos sem rosto: os rostos deles estão espalhados pela Corte. Se acharmos, devolvemos. — Eu já sei que você vai querer. Eu já anotei.]', 'sis');
  F.c5m4 = 5; salvar3(); await fadeOut(14);
}
async function madame5() {
  const F = G.flags; cena3(t => bgFeira5(t), so7([atorEu(96, 186), atorLume3(64, 186), atNando5(128, 190), atHum5('madameSR', 200, 186)])); await fadeIn(14);
  await say('* A Feira dos Rostos: um salão de vidro escuro debaixo da terra, com barracas de rostos pendurados como máscaras de carnaval. Gente compra a cara de outra gente, experimenta, devolve, regateia.', 'n');
  await say('* No camarote do meio, uma mulher de máscara branca lisa, sem furos para os olhos. Ela vira a cabeça para você antes de você falar.', 'n');
  await say('O rei-baú, em pessoa. Que raro. — A gente costuma vender o senhor por encomenda. Saiu caro, o senhor. O seu rosto de gente é bonito. O de baú, os clientes acham exótico.', 'madame5');
  await say('O Espelho recebe reis. Só reis. — Prove que é rei, Majestade. Rei paga como rei, ou briga como rei. A escolha é sua. Eu fico com qualquer uma.', 'madame5');
  const pode = (G.cobres3 || 0) >= 1500;
  const q = await choose('* Madame Sem-Rosto e o convite para o Salão.', [pode ? 'Pagar como rei (1500 cobres)' : 'Pagar como rei (faltam cobres: 1500)', 'Brigar como rei'], 'me', 1);
  if (q === 0 && pode) { G.cobres3 -= 1500; await say('Generoso. Os generosos são os mais fáceis de copiar. — O convite, Majestade. O espelho do fundo agora reconhece o senhor.', 'madame5'); }
  else { if (q === 0) await say('* Você conta os cobres. A Madame ri antes de você terminar. "Rei sem cobre briga."', 'n');
    await say('Brigar, então. — Guardas. Tomem cuidado com a tampa. Ela é a parte cara.', 'madame5'); await fadeOut(10);
    await lutaVila3({ inimigos: ['guardaRosto4', 'guardaRosto4', 'impostor4'], seed: 5300, bioma: 'clareira', vidro4: true, ally4: ['nando'], obrigatoria: true, tensao: 25, hora: 600, bgPerda: t => bgFeira5(t) });
    cena3(t => bgFeira5(t), so7([atorEu(96, 186), atorLume3(64, 186), atNando5(128, 190), atHum5('madameSR', 200, 186)])); await fadeIn(10);
    await say('Briga como rei. Ótimo. Gosto dos dois tipos. — O convite. O espelho do fundo reconhece o senhor agora. Boa sorte. Eu já vendi ingresso.', 'madame5'); }
  F.convite4 = true; F.c5m4 = 6; salvar3();
  await say('[O CONVITE: o espelho do nordeste da Feira agora leva ao Salão dos Espelhos. — Antes de ir, salva. Eu tenho um pressentimento com cara de baú.]', 'sis'); await fadeOut(14);
}
async function trono5() {
  const F = G.flags; cena3(t => bgTrono5(t), so7([atorEu(96, 190), atorLume3(64, 190), atNando5(128, 192), atEsp5(186, 182)])); await fadeIn(16);
  await say('* O Trono dos Rostos: um salão de espelhos do chão ao teto. No meio, um espelho oval do tamanho de uma porta, de moldura de prata. E na frente dele, sentado no trono, alguém que é o próprio espelho.', 'n');
  await say('* Um manto de prata que escorre como água. No lugar da cabeça, um espelho oval com um sorriso desenhado. E em cima, uma coroa feita de três coroas menores, todas tortas.', 'n');
  await say('O rei-baú! Finalmente! — Ah, olha só a tampa. A dobradiça. O jeito que você fica parado. Eu vou ficar LINDO de você.', 'espelho5');
  await say('* A voz dele muda no meio da frase. Vira a voz da Lume. Vira a voz do Nando. Vira a SUA voz, de gente, a que você tinha na Terra.', 'n');
  await say('Os reis antigos me chamavam de "o Espelho Fiel". Eu devolvia a cada um o rosto que ele queria ver. — Três reinos coroaram o rei errado, e o rei errado era sempre mais bonito. Ninguém reclamou.', 'espelho5');
  await say('Hoje eu tenho freguês para o seu rosto. Freguês grande. Mas ele quer o ORIGINAL no lugar da cópia, não a cópia no lugar do original. Então eu fico com a cópia, e ele fica com você.', 'espelho5');
  await say('Ninguém leva ele. — Eu já enterrei ele uma vez. Eu não organizo outro enterro.', 'nando');
  await say('Que lindo. Que AMIGO. — Fica aí dentro, então.', 'espelho5');
  await say('* Os espelhos do salão piscam todos juntos. Quando a luz volta, a Lume está do lado de DENTRO de um espelho, batendo no vidro. O Nando está dentro de outro. Todos os seus. Só você ficou do lado de fora.', 'n');
  await say('* E na sua frente, saindo do espelho oval, um baú. Igual a você. A mesma tampa, a mesma dobradiça, o mesmo risco torto no canto da fechadura. Ele abre a tampa no mesmo segundo que você.', 'n');
  await say('[...É você. Cópia perfeita: tudo que você sabe fazer, ele sabe. — Mas cópia não tem reflexo. E ele não tem a Lume batendo no vidro por ele. Você tem.]', 'sis');
  await say('Vamos ver qual dos dois o reino coroa, Majestade.', 'espelho5');
  await fadeOut(12);
  await lutaVila3({ inimigos: ['copiaBau4'], seed: 5400, bioma: 'clareira', vidro: true, copia4: true, obrigatoria: true, tensao: 40, hora: 600, bgPerda: t => bgTrono5(t) });
  cena3(t => bgTrono5(t), so7([atorEu(96, 190), atEsp5(186, 182)])); await fadeIn(14);
  await say('* A cópia racha. Começa pela fechadura, pelo risco torto, e sobe até a tampa. Ela olha para você com a sua cara e se desfaz em caco no chão.', 'n');
  await say('Ah. — Que pena. A cópia era mais bonita.', 'espelho5');
  await say('* O Espelho não parece triste. Ele parece um comerciante que perdeu uma venda e lembrou que tem outra.', 'n');
  await say('Tudo bem. Tudo bem! Eu não precisava do rosto. Eu precisava do NEGÓCIO. E o negócio, Majestade, eu fechei ontem.', 'espelho5');
  cena3(t => { bgTrono5(t); bx.fillStyle = 'rgba(200,200,190,0.18)'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { bx.fillStyle = 'rgba(230,220,200,0.6)'; bx.fillRect((i * 47) % W, (i * 29) % 160, 2, 1); } }, so7([atorEu(96, 190), atEsp5(186, 182)]));
  await say('* Atrás do Espelho, no espelho grande, o reflexo do salão muda. Aparece um deserto. Um vento parado no meio dele, de pé: areia suspensa no ar em forma de gente, sem rosto, imóvel.', 'n');
  await say('[O SUL PARADO. — O quinto. Leste, Norte, o do Vau, o Oeste, e agora o do Sul. E esse não veio lutar. Ele veio BUSCAR.]', 'sis');
  await say('Ele não tem rosto. Imagina o que um cliente sem rosto paga por um Guardado que tem TODOS. — Adeus, Majestade. A gente se vê. Eu vou estar com a cara de alguém que você ama.', 'espelho5');
  sfx('crit'); shake(10);
  await say('* O Espelho mergulha no espelho grande como quem pula num lago. O vidro se fecha atrás dele, liso. Depois racha de cima a baixo. E fica só vidro. Nenhum reflexo. Nem o seu.', 'n');
  await fadeOut(16);
  // os outros saem dos espelhos; o Nando demora
  cena3(t => bgTrono5(t), so7([atorEu(96, 190), atorLume3(64, 190)])); await fadeIn(14);
  await say('* Os espelhos do salão se apagam um por um, e quem estava dentro cai para fora: a Lume primeiro, direto na sua tampa, chorando de raiva. Depois os outros.', 'n');
  await say('Ele te copiou. Ele te copiou INTEIRO. — Eu vi pelo vidro. Ele mordia igual. Ele parava igual. Mas ele não olhava pra cá. Você olhou pra cá o tempo todo.', 'lume');
  await say('* O último espelho a se apagar é o do Nando. Ele demora. Ele demora muito mais que os outros.', 'n');
  await fadeOut(16);
  // a visão
  cena3(t => bgTerra5(t), []); await fadeIn(20);
  await say('* Dentro do espelho, o Nando não vê o salão. Ele vê a Terra. Uma noite de chuva. A capela pequena do bairro, onde foi o velório.', 'n');
  await say('* Na janela iluminada da casa da frente, uma mulher de cabelo preso, de roupa escura, olha para a rua faz um ano. A mãe do amigo. Ela ainda põe a mesa para dois às vezes, e depois tira.', 'n');
  await say('Você organizou tudo, não foi? A missa. As flores. A fila. — E não conseguiu organizar a única coisa que importava.', 'ermo5');
  await say('* A voz não vem de lugar nenhum. É calma. É gentil. Não tem fôlego.', 'n');
  await say('Eu posso levar vocês de volta. Todos os cinco. E ele também. — E aquela noite não acontece. O ônibus não perde a hora. Ela não tira o prato da mesa.', 'ermo5');
  await say('Eu posso DESFAZER. Pensa nisso, menino de vidro. Você é o mais velho. Alguém precisa decidir pelos outros.', 'ermo5');
  await fadeOut(20);
  cena3(t => bgVidraca5(t, 'noite'), so7([atorEu(96, 186), atorLume3(64, 186), atNando5(160, 190)])); await fadeIn(16);
  await say('* De volta à Vidraça, de noite. Os elfos acendem lanternas dentro das árvores de vidro, e a Floresta inteira brilha como uma cidade vista de avião.', 'n');
  await say('* O Nando está quieto. Ele, que nunca fica quieto. Ele olha para a janela de vidro da casa dele por muito tempo.', 'n');
  await say('Tá tudo bem, Nando? — Você ficou lá dentro mais tempo.', 'lume');
  await say('...Tá. Tá sim. — O vidro me mostrou umas coisas. Cansaço. Esquece.', 'nando');
  await say('Amanhã eu vou com vocês para o Conselho. Os Pilares vão se reunir, todos, pela primeira vez em anos. — E os outros vão estar lá. O Caio, o Duda, o Beto. O Rafa, se alguém achar o Rafa.', 'nando');
  await say('Os cinco juntos. A turma inteira. — Eu organizo a fila.', 'nando');
  await say('[...Ele sorriu. Mas ele não olhou para a janela enquanto sorria. — Eu anotei. Não sei por que eu anotei. Eu só anotei.]', 'sis');
  F.c5m4 = 7; aplicaPol4({ fama: 3 }); salvar3();
  await fadeOut(30);
  V.scene = 'card3'; await cartao3(['Fim do Capítulo 5', '', 'Próximo:', 'O Conselho das Oito Cadeiras'], { n: 220 });
  irPara4('vidroA', 30, 30); G.humano3 = true;
}
// ---------- a ARTE DO ESPELHO (folhas do usuário, t4_arte_espelho.js: es_s_* selado, es_l_* liberto) ----------
// No Cap. 5 ele aparece LIBERTO (é livre). A forma selada fica guardada para quando ele for guardado (Cap. 10, se der).
let FALA_ESP5 = '';
{ const _sayE = say; say = function (text, who) { if (who === 'espelho5') FALA_ESP5 = text; return _sayE.apply(this, arguments); }; }
{ const _ea5 = espelhoArt5; espelhoArt5 = function (f, s) { const L = IA3.es_l_frente; if (!L || !L.length) return _ea5.apply(this, arguments);
  const c = iaq('es_l_exp', (Math.floor(f / 3) % 2) ? 6 : 5) || iaq('es_l_frente', 0); return escH5(c, 74); }; }
WHO.espelho5.portrait = () => { const L = IA3.es_l_rosto; if (!L || !L.length) return PORT4.esp5 || (PORT4.esp5 = rostoArt4(espelhoArt5(0, ''), 22, 4, 28)); const s = FALA_ESP5;
  let i = 0; if (/LINDO|Finalmente|Que lindo|AMIGO/.test(s)) i = 2; else if (/Ah\.|pena/i.test(s)) i = 6; else if (/!/.test(s)) i = 3; else if (/Adeus|negócio|NEGÓCIO/i.test(s)) i = 4; else if (/\?/.test(s)) i = 5;
  return iaq('es_l_rosto', Math.min(i, L.length - 1)); };
// ---------- a ARTE DO NANDO ARAUTO (folha do usuário, t4_arte_arauto.js: am_nandoX_*) — pronta para o Cap. 6 ----------
// Mesma altura do Nando em cena, mapa e luta. Use atNandoX5 nas cenas, nandoXSpr5 na luta e WHO.arauto para as falas.
Object.assign(ALT_AM4.cena, { nandoX: ALT_AM4.cena.nando }); Object.assign(ALT_AM4.mapa, { nandoX: ALT_AM4.mapa.nando }); Object.assign(ALT_AM4.arena, { nandoX: ALT_AM4.arena.nando });
AM4.nandoX = 'nandoX';
const atNandoX5 = (x, y) => ({ x, y, img: t => escAm4('nandoX', 'cena', iaq('am_nandoX_frente', 0)) || escAm4('nando', 'cena', iaq('am_nando_frente', 0)) });
function nandoXSpr5(t, s) { const L = IA3.am_nandoX_arena; if (L && L.length) return escAm4('nandoX', 'arena', L[Math.floor(t / 30) % 2]); return nandoSpr5(t, s); }
let FALA_NX5 = '';
{ const _sayX = say; say = function (text, who) { if (who === 'arauto') FALA_NX5 = text; return _sayX.apply(this, arguments); }; }
WHO.arauto = { name: () => 'O Arauto', voice: () => sfx('blipLow', 300), col: '#c8b8e8', portrait: () => { const L = IA3.am_nandoX_rosto; if (!L || !L.length) return WHO.nando.portrait(); const s = FALA_NX5;
  let i = 0; if (/chor|desculp|perdão|mãe/i.test(s)) i = 6; else if (/!/.test(s)) i = 4; else if (/\.\.\.|cansad|não sei/i.test(s)) i = 7; else if (/você|vocês/i.test(s)) i = 1; else if (/volta|casa|desfaz/i.test(s)) i = 5;
  return L[Math.min(i, L.length - 1)]; } };
