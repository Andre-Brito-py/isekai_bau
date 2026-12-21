// ================= T4 · CAPÍTULO 6 — O CONSELHO DAS OITO CADEIRAS =================
// A virada do meio da temporada. Etapas (G.flags.c6m4):
// 0 A NOITE DOS SEIS: fogueira de São João na praça (mapa fogueira6); de TARDE (o baú de gente). Os cinco em volta do fogo.
// 1 falar com cada um (memória da Terra + conselho PÉSSIMO de casamento + uma resposta). O Rafa só chega depois dos outros
//   quatro: é o "homem de capa" do Distrito, agente do Dobrador; reconhece o baú pelo 31 (pegavam o mesmo, toda manhã) e pelo
//   "me empresta vinte". O Nando pergunta: "se você pudesse voltar, voltaria?" (resp6). No fim o sol se põe no meio da dança e
//   o baú vira baú; todo mundo ri. O Nando olha o fogo tempo demais.
// 2 O CONSELHO em Auren (Estação → aurenR → o Salão, salaoC): falar com os Pilares (cada um com o seu amigo), sentar na cadeira.
//   Proposta do baú (conselho6: 'guerra' | 'abrigo'). A profecia, até a quarta linha. O Rafa conta que a viagem foi "INSPIRADA"
//   (um homem de branco num sonho). O NANDO abre as portas: a CALMARIA. ERMO (avatar: homem de branco sem dobra, sem sombra,
//   fala escrita no ar) toca o BRANN: vira PRENDIDO (mini-chefe, rende). Ermo tira o SINO de dentro do baú (sinoLevado6). Auren
//   PARA. O Dobrador dobra os Pilares para longe; o Rafa some.
// 3 AUREN PARADA (aurenP): devolver o fôlego a 8 pessoas paradas (SOPRAR no mapa); patrulhas de Prendidos e ECOS do Sul;
//   arena "AR PARADO" (parado6): quem começa a rodada a mais de 2 casas do DRAGÃO fica LENTO. No PORTÃO DO SUL, o ARAUTO (o
//   Nando) — chefe, rende 50% (ele não cai: ele vai embora). A Calmaria fecha a cidade atrás: a GAIA chega à FORMA ADULTA
//   (folha do usuário, am_gaiaA_*; gaiaAdulta6) e carrega todo mundo.
// 4 O CAMPO DOS REFUGIADOS (campoR, fora do muro leste da Capital): escolha refug6 'portas' | 'campo'; a Ithrien e a culpa.
// 5 fim. Extras: a menina e o gato, o ferreiro de Auren, a enfermaria (3 frascos), o Empório Real, a Estalagem, o baú do Portão,
//   os 8 salvos de Auren (todos: o Lenço de Auren).
GRUPO12.auren6 = ['aurenR', 'salaoC', 'aurenP', 'portaoA'];
for (const m of ['fogueira6', 'campoR']) if (!GRUPO12.reino4.includes(m)) GRUPO12.reino4.push(m);
TEMA12.salao6 = { base: ',', cor: { ',': '#8a8494', 'X': '#2a2434', ';': '#6a6474', 'W': '#8a8494' } };
TEMA12.parado6 = { base: ',', cor: Object.fromEntries(Object.entries(TEMA12.reino.cor).map(([k, v]) => { const n = parseInt(v.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, l = Math.round(r * 0.3 + g * 0.59 + b * 0.11);
  const f = c => Math.round(l * 0.75 + c * 0.25 * 0.9 + 18); return [k, '#' + [f(r) - 6, f(g), f(b) + 14].map(c => Math.max(0, Math.min(255, c)).toString(16).padStart(2, '0')).join('')]; })) };
const c6 = () => G.flags.c6m4 || 0;
const ehAuren6 = () => REINO4.grupo === 'auren6';
// prédios e enfeites de Auren parada: os mesmos de Auren viva, sem cor
{ const _pa6 = predioArt12; predioArt12 = function (p, noite) {
  const d = CID12.d; if (d && d.tema === 'parado6' && p && p.e !== 'salaoPilares') { const k = 'pp6' + p.e + p.x + 'x' + p.y; if (A3[k]) return A3[k]; d.tema = 'reino'; let c; try { c = predioArt12(p, false); } finally { d.tema = 'parado6'; } return A3[k] = c ? tint4(c, '#a8b4c4', 0.6) : c; }
  if (p && (p.e === 'salaoPilares' || p.e === 'tendaG6')) { const k = 'sp6' + p.e + p.w + (d && d.tema === 'parado6' ? 'P' : '') + (noite ? 'N' : ''); if (A3[k]) return A3[k];
    const W0 = p.w * 16, ext = p.e === 'salaoPilares' ? 44 : 14, H0 = p.h * 16 + ext, c = mk(W0, H0), g = c.getContext('2d');
    if (p.e === 'tendaG6') { g.fillStyle = '#c8b898'; g.beginPath(); g.moveTo(0, H0); g.lineTo(W0 / 2, 0); g.lineTo(W0, H0); g.fill(); g.fillStyle = '#a89878'; g.beginPath(); g.moveTo(W0 / 2, 0); g.lineTo(W0, H0); g.lineTo(W0 / 2 + 4, H0); g.fill();
      g.fillStyle = '#4a3a2a'; g.fillRect(W0 / 2 - 8, H0 - 22, 16, 22); g.fillStyle = '#c84a4a'; g.fillRect(W0 / 2 - 2, 2, 4, 10); return A3[k] = c; }
    g.fillStyle = '#d8d0c0'; g.fillRect(4, ext, W0 - 8, H0 - ext); g.fillStyle = '#b8b0a0'; for (let i = 0; i < 10; i++) g.fillRect(14 + i * (W0 - 28) / 9, ext + 10, 6, H0 - ext - 10);
    g.fillStyle = '#5a4a7a'; g.beginPath(); g.moveTo(0, ext + 6); g.lineTo(W0 / 2, 0); g.lineTo(W0, ext + 6); g.fill(); g.fillStyle = '#e8c860'; g.fillRect(0, ext + 4, W0, 4);
    for (let i = 0; i < 8; i++) { g.fillStyle = ['#c84a4a', '#8a9aaa', '#3a6aa8', '#a86a2a', '#6ab8c8', '#6a6a7a', '#e8c860', '#2a2a2a'][i]; g.fillRect(20 + i * (W0 - 40) / 7, ext + 12, 8, 18); }
    g.fillStyle = '#3a2a2a'; g.fillRect(W0 / 2 - 14, H0 - 30, 28, 30); g.fillStyle = noite ? '#ffd890' : '#6a4a2a'; g.fillRect(W0 / 2 - 10, H0 - 26, 20, 26);
    const r = d && d.tema === 'parado6' ? tint4(c, '#a8b4c4', 0.6) : c; return A3[k] = r; }
  return _pa6.apply(this, arguments); }; }
{ const _da6 = decoArt12; decoArt12 = function (o, t, noite) {
  const P = (w, h) => { const c = mk(w, h); return [c, c.getContext('2d')]; };
  switch (o.k) {
    case 'fogueiraSJ': { const [c, g] = P(32, 36); g.fillStyle = '#5a3a1a'; for (let i = 0; i < 4; i++) { g.save(); g.translate(16, 30); g.rotate(-0.6 + i * 0.4); g.fillRect(-14, -2, 28, 4); g.restore(); } const f = Math.floor(t / 6) % 3;
      g.fillStyle = '#ff6a20'; g.beginPath(); g.moveTo(5, 30); g.quadraticCurveTo(16, -2 + f * 2, 27, 30); g.fill(); g.fillStyle = '#ffc040'; g.beginPath(); g.moveTo(10, 30); g.quadraticCurveTo(16, 8 + f, 22, 30); g.fill(); g.fillStyle = '#fff0b0'; g.fillRect(15, 20, 2, 8); return c; }
    case 'bandeirasSJ': { const w = (o.w || 1) * 16, [c, g] = P(w, 16); g.strokeStyle = '#4a3a2a'; g.beginPath(); g.moveTo(0, 2); g.quadraticCurveTo(w / 2, 10, w, 2); g.stroke(); const cs = ['#e84a4a', '#f0c030', '#3a8ae8', '#4ac84a', '#e86ac8'];
      for (let x = 4, i = 0; x < w - 4; x += 10, i++) { const y = 2 + 8 * Math.sin(Math.PI * x / w); g.fillStyle = cs[i % 5]; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8, y); g.lineTo(x + 4, y + 7); g.fill(); } return c; }
    case 'barracaSJ': { const [c, g] = P(48, 40); g.fillStyle = '#8a5a2a'; g.fillRect(2, 16, 44, 22); g.fillStyle = '#e84a4a'; for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#f8f0e0' : '#e84a4a'; g.fillRect(i * 8, 6, 8, 10); }
      g.fillStyle = '#f0d070'; g.fillRect(8, 20, 8, 6); g.fillStyle = '#d8a040'; g.fillRect(22, 20, 6, 8); g.fillStyle = '#c87040'; g.fillRect(34, 20, 8, 6); return c; }
    case 'cadeiraP': { const cs = ['#c84a4a', '#8a9aaa', '#3a6aa8', '#a86a2a', '#6ab8c8', '#6a6a7a', '#e8c860', '#2a2a2a'], i = o.i || 0, [c, g] = P(18, 28); g.fillStyle = '#4a3a2a'; g.fillRect(2, 18, 14, 10); g.fillStyle = cs[i]; g.fillRect(3, 2, 12, 18); g.fillStyle = '#e8c860'; g.fillRect(3, 2, 12, 2);
      if (i === 6) { g.fillStyle = 'rgba(255,230,160,' + (0.4 + 0.3 * Math.sin(t / 20)) + ')'; g.fillRect(6, 6, 6, 8); } return c; }
    case 'mesaC': { const [c, g] = P(96, 48); g.fillStyle = '#4a2a1a'; g.beginPath(); g.ellipse(48, 22, 46, 18, 0, 0, 7); g.fill(); g.fillStyle = '#6a3a2a'; g.beginPath(); g.ellipse(48, 20, 42, 14, 0, 0, 7); g.fill(); g.fillStyle = '#e8e0c8'; g.fillRect(40, 14, 16, 10); return c; }
    case 'estandartes6': { const w = (o.w || 1) * 16, [c, g] = P(w, 30); for (let i = 0; i < 8; i++) { const x = 8 + i * (w - 16) / 7; g.fillStyle = ['#c84a4a', '#8a9aaa', '#3a6aa8', '#a86a2a', '#6ab8c8', '#6a6a7a', '#e8c860', '#2a2a2a'][i]; g.fillRect(x - 5, 2, 10, 24); g.beginPath(); g.moveTo(x - 5, 26); g.lineTo(x, 22); g.lineTo(x + 5, 26); g.fill(); } return c; }
    case 'arcoPortao6': { const [c, g] = P(192, 80); g.fillStyle = '#6a6470'; g.fillRect(0, 10, 192, 70); g.fillStyle = '#4a4450'; for (let y = 14; y < 80; y += 8) for (let x = (y / 8) % 2 ? 0 : 8; x < 192; x += 16) g.fillRect(x, y, 14, 6);
      g.fillStyle = '#1a1a22'; g.beginPath(); g.moveTo(80, 80); g.lineTo(80, 30); g.quadraticCurveTo(96, 14, 112, 30); g.lineTo(112, 80); g.fill(); g.fillStyle = '#e8c860'; g.fillRect(0, 8, 192, 4); return CID12.d && CID12.d.tema === 'parado6' ? tint4(c, '#a8b4c4', 0.5) : c; }
    case 'tenda6': { const [c, g] = P(64, 44); g.fillStyle = ['#c8b898', '#a8a8b8', '#b89878'][(o.x + o.y) % 3]; g.beginPath(); g.moveTo(2, 44); g.lineTo(32, 6); g.lineTo(62, 44); g.fill(); g.fillStyle = 'rgba(0,0,0,0.2)'; g.beginPath(); g.moveTo(32, 6); g.lineTo(62, 44); g.lineTo(36, 44); g.fill();
      g.fillStyle = '#3a2a1a'; g.fillRect(26, 30, 12, 14); g.fillStyle = '#6a4a2a'; g.fillRect(31, 2, 2, 6); return c; }
  }
  const r = _da6.apply(this, arguments); if (r && CID12.d && CID12.d.tema === 'parado6' && o.k !== 'marco' && o.k !== 'bauTesouro') { const k = 'dp6' + o.k + (o.w || 1); return A3[k] || (A3[k] = tint4(r, '#a8b4c4', 0.6)); } return r; }; }

// ---------- gente ----------
Object.assign(HUM13, {
  dancarina: { h: 46, skin: '#c8906a', hair: '#2a1a14', hairStyle: 'longo', top: '#e84a6a', bottom: '#f0c030', hat: '#d8b060' },
  camponesa: { h: 45, skin: '#b8805a', hair: '#4a2a1a', hairStyle: 'coque', top: '#4a8ac8', bottom: '#e8e0c8' },
  velho: { h: 46, skin: '#c8a080', hair: '#e8e8e8', top: '#6a5a4a', bottom: '#3a3a3a', hat: '#8a6a3a', beard: true },
  anaoG: { h: 34, skin: '#c8906a', hair: '#8a3a1a', top: '#6a4a3a', bottom: '#3a2a1a', beard: true },
  ferreiro: { h: 50, skin: '#a8704a', hair: '#1a1a1a', top: '#5a3a2a', bottom: '#2a2a2a', coat: '#3a2a1a' }
});
Object.assign(NOME12, { dancarina: 'Falar com a dançarina', camponesa: 'Falar com a moça', velho: 'Falar com o velho', anaoG: 'Falar com o anão', ferreiro: 'Falar com o ferreiro' });
const PIL6 = { brannP: f => brannArt(f), kaarvoP: f => kaarvoArt(f, ''), santaP: f => santaArt6(f), durgoP: f => pessoa5(DURGO6, f, 'f', ''), ithrienP: f => ithrienArt17(f, ''), dobradorP: f => dobradorArt8(f, '') };
const ALT_PIL6 = { brannP: 42, kaarvoP: 40, santaP: 33, durgoP: 26, ithrienP: 37, dobradorP: 36 };
const PAR6 = ['passante', 'dama', 'velha', 'crianca'];
{ const _sg6 = sprGente12; sprGente12 = function (n, t) {
  if (n && PIL6[n.p]) { try { return escH5(PIL6[n.p](Math.floor(t / 40) % 2), ALT_PIL6[n.p]); } catch (e) { } }
  if (n && /^parado[0-3]$/.test(n.p)) { const b = PAR6[+n.p.slice(6)], k = 'par6' + b; if (A3[k]) return A3[k]; const c = _sg6.call(this, Object.assign({}, n, { p: b, mov: 0 }), 0); return c ? (A3[k] = tint4(c, '#b8c8d8', 0.65)) : c; }
  if (n && n.p === 'prendidoC') { const c = _sg6.call(this, Object.assign({}, n, { p: 'guarda' }), t); return c ? tint4(c, '#a8b8c8', 0.6) : c; }
  if (n && n.p === 'sulP6') return ecoSulArt6(Math.floor(t / 20), '', 0.7);
  return _sg6.apply(this, arguments); }; }
Object.assign(NOME12, { brannP: 'Falar com o Brann', kaarvoP: 'Falar com o Kaarvo', santaP: 'Falar com a Irmã Celeste', durgoP: 'Falar com o Mestre Durgo', ithrienP: 'Falar com a Sentinela', dobradorP: 'Falar com o Dobrador', parado0: 'Olhar', parado1: 'Olhar', parado2: 'Olhar', parado3: 'Olhar' });
{ const _np6 = npcs12; npcs12 = function (d) { let L = _np6.apply(this, arguments); if (!d) return L;
  if (d.tema === 'salao6' || d.tema === 'parado6') L = L.filter(n => !n.cond || (COND4[n.cond] && COND4[n.cond]()));
  if (d.tema === 'parado6') { const S = G.flags.soprou6 || {}; L = L.filter(n => !(n.ks && /^soprar6_/.test(n.ks[0]) && S[n.ks[0].slice(8)])); }
  return L; }; }
Object.assign(COND4, {
  am6_caio: () => c6() === 1, am6_duda: () => c6() === 1, am6_beto: () => c6() === 1, am6_nando: () => c6() === 1,
  am6_rafa: () => c6() === 1 && Object.keys(G.flags.am6 || {}).filter(k => k !== 'rafa').length >= 4,
  pil6: () => c6() === 2, campo6: () => c6() >= 4
});
const PILW6 = () => PAR6;
WHO.ermo6 = { name: () => 'Ermo', voice: () => null, col: '#e8ecf4' };
WHO.rafa.portrait = () => rostoAm4('rafa', FALA_RAFA6) || rosto4('rafa_t');
let FALA_RAFA6 = '';
{ const _sayR = say; say = function (text, who) { if (who === 'rafa') FALA_RAFA6 = text; return _sayR.apply(this, arguments); }; }
const atRafa6 = (x, y) => atAm4('rafa', x, y);
const atErmo6 = (x, y) => ({ x, y, img: t => ermoArt6(Math.floor(t / 30)) });
function ermoArt6(f) {   // o avatar de Ermo: homem alto de roupa branca SEM NENHUMA DOBRA; não faz sombra; o rosto é liso de luz
  const k = 'ermo6' + (f % 2); if (A3[k]) return A3[k]; const P = new Pix(30, 78), B = ramp('#f4f6fa');
  P.rect(9, 20, 12, 50, B[2]); P.rect(10, 20, 10, 50, B[3] || '#ffffff'); P.rect(11, 70, 3, 7, '#e8ecf4'); P.rect(16, 70, 3, 7, '#e8ecf4');
  P.rect(5, 22, 4, 26, B[2]); P.rect(21, 22, 4, 26, B[2]); P.ball(15, 11, 6, 8, ramp('#f8f8fc'), { amb: 0.9 }); P.rect(12, 11, 6, 1, '#e8ecf4');
  for (let i = 0; i < 4; i++) P.p(4 + i * 7, 6 + ((i + f) % 3) * 20, '#dfe6f0'); return A3[k] = P.outline('#c8d0dc').canvas(); }
function ecoSulArt6(f, s, a) { const k = 'eco6' + (f % 2) + (s || '') + (a || 1); if (A3[k]) return A3[k]; const P = new Pix(32, 50), b = f % 2, A = ramp('#e8c8a0');
  P.ball(16, 14, 7, 8, A, { amb: 0.6 }); P.ball(16, 32, 9, 14, A, { amb: 0.5 }); P.rect(8, 40, 16, 8, A[1]); for (let i = 0; i < 7; i++) P.p(4 + i * 4, 4 + ((i * 7 + b * 3) % 40), '#fff0d0');
  P.rect(13, 13, 2, 1, '#8a5a3a'); P.rect(18, 13, 2, 1, '#8a5a3a'); P.rect(14, 18, 4, 2, '#8a5a3a'); let c = P.outline().canvas(); if (a && a < 1) { const r = mk(c.width, c.height), x = r.getContext('2d'); x.globalAlpha = a; x.drawImage(c, 0, 0); c = r; } return A3[k] = c; }
function sulArt6(f) { const k = 'sul6' + (f % 2); if (A3[k]) return A3[k]; const P = new Pix(44, 76), b = f % 2, A = ramp('#e8b880'), V = ramp('#c8784a');
  P.ball(22, 46, 14, 26, V, { amb: 0.4 }); P.ball(22, 16, 8, 10, A, { amb: 0.6 }); P.rect(14, 4, 16, 12, '#f0d8a0'); P.rect(18, 15, 2, 1, '#6a3a2a'); P.rect(24, 15, 2, 1, '#6a3a2a'); P.rect(19, 21, 6, 3, '#6a3a2a');   // a boca aberta: canta e nada sobe
  for (let i = 0; i < 10; i++) P.p(4 + (i * 9) % 38, 4 + ((i * 13 + b * 5) % 66), '#fff0c0'); return A3[k] = P.outline().canvas(); }
// ---------- GAIA ADULTA (folha do usuário, t4_arte_gaia.js: am_gaiaA_*) ----------
const gaiaAd6 = () => !!(G.flags && G.flags.gaiaAdulta6 && IA3.am_gaiaA_frente);
function gaiaA6(kind, f, alto, flip) { const L = IA3['am_gaiaA_' + kind] || IA3.am_gaiaA_frente; const c = L[((f % L.length) + L.length) % L.length]; const k = '_ga6' + alto + (flip ? 'F' : ''); if (c[k]) return c[k];
  const e = alto / c.height, r = mk(Math.max(1, Math.round(c.width * e)), Math.max(1, Math.round(c.height * e))), x = r.getContext('2d'); x.imageSmoothingEnabled = false; if (flip) { x.translate(r.width, 0); x.scale(-1, 1); } x.drawImage(c, 0, 0, r.width, r.height); r._esq = false; return c[k] = r; }
{ const _dA6 = dragaoArt18; dragaoArt18 = function (fase, f, el, est, sc) { if (!gaiaAd6()) return _dA6.apply(this, arguments); const ref = _dA6.call(this, Math.min(fase, 4), f, el, est, sc), h = Math.round(((ref && ref.height) || 60) * 1.3);
  const atk = /atk|sopro|golpe|ataque/.test(est || ''); return gaiaA6(atk ? 'arena' : 'lado', atk ? 0 : f, h, true); }; }
{ const _dV6 = dragaoVista19; dragaoVista19 = function (fase, vista, f, el) { if (!gaiaAd6()) return _dV6.apply(this, arguments); const ref = _dV6.apply(this, arguments), h = Math.round(((ref && ref.height) || 40) * 1.3);
  return gaiaA6(vista === 'c' ? 'costas' : 'frente', f, h, false); }; }
{ const _fA6 = filhoteArt3; filhoteArt3 = function (f, el, est, k) { if (!gaiaAd6()) return _fA6.apply(this, arguments); return gaiaA6('frente', f, Math.round(92 * (k || 1)), false); }; }
const atGaiaA6 = (x, y, kind, alto) => ({ x, y, img: t => gaiaA6(kind || 'frente', Math.floor(t / 20), alto || 96, false) });
// retrato da Gaia adulta (quando ela fala com WHO.filhote)
{ const W0 = WHO.filhote; if (W0) { const _p = W0.portrait; W0.portrait = function () { if (gaiaAd6() && IA3.am_gaiaA_rosto) return iaq('am_gaiaA_rosto', 0); return _p ? _p.apply(this, arguments) : null; }; } }

// ---------- inimigos ----------
const gente6 = (k, h, cor, a) => (t, s) => { const c = escH5(humano13(k).s[Math.floor(t / 30) % 2] || humano13(k).f[0], h); return cor ? tint4(c, cor, a) : c; };
Object.assign(INIM3, {
  prendidoC6: { nome: 'Guarda Prendido', prendido4: true, mhp: 8800, atkF: 4000, atkM: 600, defF: 100, defM: 60, vel: 11, ten: 40, des: 10, ps: 3, ia: 'cao', spr: gente6('guarda', 50, '#a8b8c8', 0.6), xp: 440 },
  cidadaoP6: { nome: 'Cidadão Prendido', prendido4: true, mhp: 6200, atkF: 3300, atkM: 600, defF: 60, defM: 50, vel: 12, ten: 30, des: 12, ps: 3, ia: 'cao', spr: gente6('passante', 46, '#b8c8d8', 0.6), xp: 300 },
  ecoSul6: { nome: 'Eco do Sul Parado', mhp: 7200, atkF: 1800, atkM: 4000, defF: 50, defM: 100, vel: 15, ten: 30, des: 18, ps: 4, ia: 'longe', alcance: 4, mago: { cor: '#ffd8a0', sig: 'Brasa', sin: 'Calmaria' }, spr: (t, s) => ecoSulArt6(Math.floor(t / 20), s), xp: 460 },
  brannP6: { nome: 'Brann, Prendido', chefe: true, prendido4: true, mhp: 18500, atkF: 4400, atkM: 1200, defF: 130, defM: 80, vel: 11, ten: 80, des: 10, ps: 3, ia: 'cao', spr: (t, s) => tint4(escH5(brannArt(Math.floor(t / 40)), 76), '#a8b8c8', 0.45), xp: 5000 },
  arauto6: { nome: 'O Arauto', chefe: true, mhp: 29500, atkF: 4350, atkM: 3150, defF: 90, defM: 100, vel: 17, ten: 80, des: 22, ps: 4, ia: 'longe', alcance: 6, spr: (t, s) => nandoXSpr5(t, s), xp: 9000 }
});
Object.assign(RES3, { prendidoC6: { fisico: 10, luz: -30 }, cidadaoP6: { luz: -30 }, ecoSul6: { brasa: 80, geada: -40 }, brannP6: { fisico: 20, brasa: 30, geada: -20 }, arauto6: { luz: -20, fisico: 10 } });
Object.assign(ESC3, { prendidoC6: 4, cidadaoP6: 3, ecoSul6: 4, brannP6: 10, arauto6: 12 });
Object.assign(FRAQ_FIS3, { prendidoC6: ['mordida'], cidadaoP6: ['corte'], ecoSul6: ['corte'], brannP6: ['mordida'], arauto6: ['corte'] });
Object.assign(XP3, { prendidoC6: 440, cidadaoP6: 300, ecoSul6: 460, brannP6: 5000, arauto6: 9000 });
Object.assign(COBRE3, { prendidoC6: 0, cidadaoP6: 0, ecoSul6: 30, brannP6: 0, arauto6: 0 });
Object.assign(DROP3, { prendidoC6: [['velaB4', 0.25], ['frasco', 0.12]], ecoSul6: [['tintaF4', 0.2], ['gole4', 0.3]] });
MOVES3.prendidoC6 = [{ nm: 'Alabarda Parada', alc: [1, 2], pow: 1.05, def: { k: 'anel' }, p: 3 }, { nm: 'Abraço Sem Fôlego', alc: [1, 1], pow: 0.8, def: { k: 'agarrao' }, prende: true, st: ['lento', 1, 60], p: 2, rec: 2 }];
MOVES3.cidadaoP6 = [{ nm: 'Gesto Interrompido', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 3 }, { nm: 'Agarrar a Manga', alc: [1, 1], pow: 0.7, def: { k: 'agarrao' }, prende: true, p: 2, rec: 2 }];
MOVES3.ecoSul6 = [{ nm: 'Nota que Não Sobe', alc: [1, 4], pow: 1.0, tipo: 'brasa', def: { k: 'desvio' }, st: ['queimando', 2, 50], p: 3 }, { nm: 'Ar Quente Parado', pag: 'Brasa + Calmaria', alc: [1, 4], pow: 0.8, largo: true, tipo: 'brasa', def: { k: 'seq', n: 4 }, st: ['lento', 1, 50], p: 2, rec: 2 }];
MOVES3.brannP6 = [{ nm: 'Punho de Chumbo', alc: [1, 1], pow: 1.15, def: { k: 'anel' }, st: ['caido', 1, 40], p: 3 }, { nm: 'Rugido Sem Ar', alc: [1, 3], pow: 0.85, largo: true, def: { k: 'seq', n: 4 }, st: ['tonto', 1, 50], p: 2, rec: 2 }, { nm: 'A Escama que Desaba', alc: [1, 2], pow: 1.7, def: { k: 'desvio' }, prep: true, p: 1, rec: 4 }];
MOVES3.arauto6 = [{ nm: 'Flecha Negra', alc: [2, 6], pow: 1.05, def: { k: 'desvio' }, st: ['marcado', 2, 70], p: 3 }, { nm: 'Chuva de Vidro Negro', alc: [2, 6], pow: 0.8, largo: true, def: { k: 'seq', n: 5 }, st: ['azar', 1, 50], p: 2, rec: 2 },
  { nm: 'O Mais Velho Decide', alc: [2, 6], pow: 1.7, def: { k: 'anel' }, prep: true, p: 1, rec: 4 }, { nm: 'Calar o Grupo', pag: 'Vidro + Calmaria', alc: [1, 4], pow: 0.6, largo: true, def: { k: 'anel' }, st: ['selado', 1, 55], p: 1, rec: 3 }];
Object.assign(LUTA4, {
  prendidos6: { nm: 'Prendidos de Auren', inimigos: ['prendidoC6', 'cidadaoP6', 'cidadaoP6'], bioma: 'estrada', seed: 6501 },
  prendidos6b: { nm: 'Prendidos de Auren', inimigos: ['prendidoC6', 'prendidoC6', 'ecoSul6'], bioma: 'estrada', seed: 6502 },
  ventoSul6: { nm: 'Ecos do Sul Parado', inimigos: ['ecoSul6', 'ecoSul6', 'cidadaoP6'], bioma: 'estrada', seed: 6503 }
});
{ const _lp6 = lutaPatrulha4; lutaPatrulha4 = async function (id) { if (ehAuren6()) { const _lv = lutaVila3; lutaVila3 = cfg => _lv(Object.assign({}, cfg, { parado6: true, bgPerda: t => bgAurenParada6(t), ally4: ['duda', 'beto'] })); try { return await _lp6.apply(this, arguments); } finally { lutaVila3 = _lv; } } return _lp6.apply(this, arguments); }; }
// ---------- arena: AR PARADO (perto do sopro do dragão o ar ainda mexe) ----------
{ const _a6 = arena3; arena3 = function (cfg) { const p = _a6.apply(this, arguments); if (AR && cfg && cfg.parado6) AR.parado6 = true; return p; }; }
{ const _nr6 = novaRodada; novaRodada = function () { const r = _nr6.apply(this, arguments);
  try { if (AR && AR.parado6 && AR.rodada > 0) { const D = AR.u.find(u => u.id === 'filhote' && u.hp > 0); let n = 0;
    for (const u of AR.u) if (u.lado === 'p' && u.hp > 0 && u !== D && !(D && ad(u, D) <= 2)) { aplicarEst3(u, 'lento', 1, 100, true); n++; }
    if (AR.rodada === 1) falaArena(D ? 'O AR ESTÁ PARADO. Só em volta do sopro de ' + nomeGaia7() + ' ele ainda mexe: quem começar longe dela (mais de 2 casas) fica LENTO.' : 'O AR ESTÁ PARADO: todo mundo fica LENTO. (Perto do dragão, o ar ainda mexe.)');
    else if (n) num(AR.u.find(u => u.lado === 'p' && u.hp > 0), 'AR PARADO', '#a8b8c8'); } } catch (e) { }
  return r; }; }
// o Nando não luta mais com vocês depois do Conselho
{ const _lp6n = lutaPatrulha4; lutaPatrulha4 = async function (id) { if (ehVidro5 && ehVidro5() && c6() >= 3) { const _lv = lutaVila3; lutaVila3 = cfg => _lv(Object.assign({}, cfg, { ally4: (cfg.ally4 || []).filter(a => a !== 'nando') })); try { return await _lp6n.apply(this, arguments); } finally { lutaVila3 = _lv; } } return _lp6n.apply(this, arguments); }; }
// ---------- o SINO levado ----------
{ const _td6 = tecsDe3; tecsDe3 = function (u) { let L = _td6.apply(this, arguments);
  if (u && u.id === 'bau' && G.flags.sinoLevado6) { const T = TEC3.invocarGuardado46; if (T && T._donos) { T._donos = T._donos.filter(k => k !== 'chamarSino'); if (!T._donos.length) L = L.filter(k => k !== 'invocarGuardado46'); } L = L.filter(k => k !== 'chamarSino'); }
  return L; }; }
{ const _cs6 = COND4.g4_sino; COND4.g4_sino = () => !G.flags.sinoLevado6 && (_cs6 ? _cs6() : true); }
// ---------- cenários ----------
function bgFogueira6(t, hora) { ceu3(t, hora || 'tarde'); bx.fillStyle = '#4a7a3a'; bx.fillRect(0, 150, W, H - 150); bx.fillStyle = '#8a7a6a'; bx.fillRect(0, 170, W, H - 170);
  const cs = ['#e84a4a', '#f0c030', '#3a8ae8', '#4ac84a', '#e86ac8']; for (let r = 0; r < 2; r++) for (let x = 0; x < W; x += 12) { const y = 30 + r * 22 + 8 * Math.sin(Math.PI * x / W); bx.fillStyle = cs[(x / 12 + r) % 5]; bx.beginPath(); bx.moveTo(x, y); bx.lineTo(x + 9, y); bx.lineTo(x + 4, y + 8); bx.fill(); }
  const cx = W / 2, f = Math.floor(t / 6) % 3; bx.fillStyle = '#5a3a1a'; bx.fillRect(cx - 18, 168, 36, 6); bx.fillStyle = '#ff6a20'; bx.beginPath(); bx.moveTo(cx - 16, 170); bx.quadraticCurveTo(cx, 120 + f * 3, cx + 16, 170); bx.fill();
  bx.fillStyle = '#ffc040'; bx.beginPath(); bx.moveTo(cx - 9, 170); bx.quadraticCurveTo(cx, 140 + f * 2, cx + 9, 170); bx.fill(); luz3(cx, 150, 150, '#ffb060', hora === 'noite' ? 0.35 : 0.18); vinheta3(0.3); }
function bgAurenParada6(t) { bgAurenRua3(t, 'dia'); bx.fillStyle = 'rgba(170,185,205,0.45)'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 50; i++) { bx.fillStyle = 'rgba(240,245,255,0.7)'; bx.fillRect((i * 53) % W, (i * 37) % H, 1, 1); } }
function bgCampo6(t, hora) { ceu3(t, hora || 'manha'); bx.fillStyle = '#6a8a4a'; bx.fillRect(0, 150, W, H - 150); for (let i = 0; i < 6; i++) { const x = 20 + i * (W - 40) / 5; bx.fillStyle = ['#c8b898', '#a8a8b8', '#b89878'][i % 3]; bx.beginPath(); bx.moveTo(x - 26, 172); bx.lineTo(x, 128); bx.lineTo(x + 26, 172); bx.fill(); }
  bx.fillStyle = '#7a6a5a'; bx.fillRect(0, 172, W, H - 172); vinheta3(0.25); }
// ---------- falas ----------
Object.assign(FALA12, {
  quadrilha6: () => ['* "Anarriê! Olha a cobra! É mentira!"', '* Alguém grita "balancê" e metade da praça erra o lado.', '* Uma velha serve quentão num copo de barro: "Pro rei-baú, dose dupla. Baú aguenta."'],
  auren6: () => [c6() >= 3 ? '* ...' : '* "Os Pilares todos aqui de uma vez! Desde a guerra da Rainha não se via isso."', '* "Dizem que o rei-baú vai pedir a oitava cadeira de vez. Dizem que o Brann apoia."', '* Uma criança de Auren aponta para você: "Mãe, é o do desenho! O que morde!"'],
  lobos6: () => ['* Um lobo da guarda do Kaarvo: "O Caio tá aí? O Kaarvo mandou ver se ele comeu."'],
  anoes6: () => ['* Um anão da comitiva do Durgo reclama do chão: "Pedra mole. Cidade de gente alta."'],
  elfos6: () => ['* Um sentinela de vidro procura alguém na multidão: "O Nando saiu cedo. Disse que ia ver a porta do Salão. Sozinho."'],
  salgema6: () => ['* Um marinheiro de Salgema: "A Santa dormiu a viagem inteira. O Beto cantou. Nunca vi o mar tão calmo — do jeito bom."'],
  guardaSalao6: () => ['* O guarda do Salão: "As portas abrem quando o último Pilar chegar, Majestade. Faltava o senhor."'],
  lider6: () => ['* Dona Ceci, a mais velha de Auren: "A gente saiu correndo com o que tinha nas mãos. Eu tinha uma colher. Trouxe a colher."'],
  refug6: () => ['* "Eu vi o meu marido parar no meio da rua. No meio de uma palavra. Ele ainda está lá, com a boca aberta."', '* "Obrigado pelo campo, Majestade. Dormir no chão é melhor que dormir parado."', '* "O senhor viu o dragão? Ela carregou a gente. Ela ficou GRANDE. Eu nunca vou esquecer."'],
  menina6f: () => ['* "O Pipoca fugiu! Ele é laranja e tem medo de tudo. Ele sempre se esconde atrás das coisas."']
});
// ---------- lugares ----------
{ const _or6 = opsRegiao4; opsRegiao4 = function (grupo) { const L = _or6.apply(this, arguments);
  for (const [k, l] of [['salao6', 'O Salão das Oito Cadeiras'], ['estalagem6', 'A Estalagem da Coroa Torta'], ['emporio6', 'O Empório Real'], ['arquivo6', 'O Grande Arquivo'], ['lobos6', 'A Casa dos Lobos'], ['voltaAuren6', 'A estrada'], ['conselho6', 'A cadeira do baú'], ['arauto6', 'O arco do portão'], ['enfermaria6', 'A Enfermaria'], ['cozinha6', 'A Cozinha do Campo'], ['campo6', 'Dona Ceci'], ['menina6', 'A menina do gato'], ['ferreiro6', 'O ferreiro de Auren'], ['beto6e', 'O Beto'], ['voltaCampo6', 'A Capital'], ['volta6', 'A Capital'], ['fogueira6', 'A praça']]) L.push({ k, label: l, d: '' });
  for (const k of ['caio', 'duda', 'beto', 'nando', 'rafa']) L.push({ k: 'amigo6_' + k, label: 'Falar', d: '' });
  for (const k of ['brann', 'kaarvo', 'santa', 'durgo', 'ithrien', 'dobrador']) L.push({ k: 'pilar6_' + k, label: 'Falar', d: '' });
  for (let i = 0; i < 8; i++) L.push({ k: 'soprar6_' + i, label: 'Soprar', d: '' });
  return L; }; }
Object.assign(LOJAS4, { auren: { nm: 'O Empório Real', it: [['frasco', 55], ['gole4', 22], ['tintaF4', 80], ['plumaA4', 340], ['velaB4', 45], ['orvalho5', 65], ['bombaP4', 55], ['lencoAuren6', 1200, 'Lenço bordado com a coroa de Auren. +15 ATQ, +15 MAG, +1 VEL (amuleto). Só um.']] } });
EQ3.lencoAuren6 = { nm: 'Lenço de Auren', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { atk: 15, mag: 15, spd: 1 }, fx: [], d: 'Bordado com a coroa de Auren. +15 ATQ, +15 MAG, +1 VEL.' };
FN12.tesouro_pa1 = async () => tesouro4(6, 13, { frasco: 2, plumaA4: 1 }, 900, 'Um baú largado na fuga, com o cadeado aberto: frascos, uma Pena de Âmbar e as economias de alguém que precisou correr.');
FN12.gato6 = async () => { const F = G.flags; if (c6() < 4 || !F.menina6 || F.gato6) return say('* Só lona e corda.'); F.gato6 = true; sfx('item'); await say('* Atrás das tendas, encolhido num caixote, um gato laranja tremendo. Ele olha para você, avalia, e pula direto na sua mão. Pelo visto ele não tem medo de TUDO.'); await say('[O Pipoca. — Leve até a menina.]', 'sis'); };
{ const _ur6 = usarRegiao4; usarRegiao4 = async function (k) {
  const F = G.flags;
  if (/^amigo6_/.test(k)) { await amigo6(k.slice(7)); return true; }
  if (/^pilar6_/.test(k)) { await pilar6(k.slice(7)); return true; }
  if (/^soprar6_/.test(k)) { await soprar6(k.slice(8)); return true; }
  switch (k) {
    case 'fogueira6': if (c6() >= 2) { await say('* A praça do coreto. Ainda tem bandeirinha pendurada. Ninguém teve coragem de tirar.'); return true; } if (c6() === 1) { await fadeOut(10); irPara4('fogueira6', 20, 22); return true; } await say('* A praça do coreto.'); return true;
    case 'volta6': await fadeOut(10); irPara4('capital', 35, 26); return true;
    case 'salao6': if (c6() === 2) { await fadeOut(10); irPara4('salaoC', 20, 22); return true; } await say(c6() >= 3 ? '* As portas do Salão estão fechadas por dentro. Atrás delas, nenhum som.' : '* O Salão das Oito Cadeiras. Fechado até o dia do Conselho.'); return true;
    case 'estalagem6': if ((G.cobres3 || 0) < 50) { await say('* Cinquenta cobres a noite em Auren. Falta cobre.'); return true; } { const q = await choose('* A Estalagem da Coroa Torta: dormir? (50 cobres)', ['Sim', 'Não'], 'n'); if (q === 0) { G.cobres3 -= 50; await descansar3(); } } return true;
    case 'emporio6': await lojaReino4('auren'); return true;
    case 'arquivo6': await say(c6() >= 3 ? '* O Grande Arquivo, parado como todo o resto. Mas a porta... a porta está entreaberta. E lá dentro, longe, alguém vira uma página.' : '* O Grande Arquivo de Auren. Fechado "por ordem do Cartório". Que cartório? O porteiro não sabe dizer.'); return true;
    case 'lobos6': await say(pick4(FALA12.lobos6())); return true;
    case 'voltaAuren6': { const q = await choose('* A estrada até o reino.', ['Voltar à Capital', 'Ficar'], 'n', 1); if (q === 0) { await fadeOut(14); irPara4('capital', 81, 42); } return true; }
    case 'conselho6': if (c6() === 2) return conselho6(); await say('* A cadeira do baú. Vazia.'); return true;
    case 'arauto6': if (c6() === 3) return arauto6(); await say('* O arco do Portão do Sul.'); return true;
    case 'campo6': if (ehReino4 && CID12.ult[REINO4.grupo] === 'capital') { if (c6() >= 4) { await fadeOut(10); irPara4('campoR', 2, 17); } else await say('* A saída do leste. Só estrada e capim.'); return true; } if (c6() === 4) return refugiados6(); await say(pick4(FALA12.lider6()), 'n'); return true;
    case 'voltaCampo6': await fadeOut(10); irPara4('capital', 84, 43); return true;
    case 'enfermaria6': return enfermaria6();
    case 'cozinha6': await say('* A Cozinha do Campo: um caldeirão enorme, gente de Auren e gente da Capital descascando batata lado a lado. A Rita comanda a fila como comanda uma tropa.'); return true;
    case 'menina6': return menina6();
    case 'ferreiro6': return ferreiro6();
    case 'beto6e': await say(c6() >= 5 ? 'Eu canto de noite pra eles dormirem. Igual fazia pra Irmã. — Funciona. Menos com o Caio. O Caio ronca por cima.' : 'A Irmã Celeste mandou eu ficar e cuidar. Eu fico. — Eu também não tenho pra onde ir agora. O Nando era quem sabia o caminho de tudo.', 'beto'); return true;
  }
  return _ur6.apply(this, arguments); }; }
async function enfermaria6() { const F = G.flags, I = itens3();
  if (F.enferm6) return say('* A Enfermaria: os feridos dormem. Os frascos que você trouxe estão enfileirados numa prateleira, com o seu nome escrito a carvão.');
  if ((I.frasco || 0) < 3) return say('* A Enfermaria: "Falta tudo, Majestade. Se o senhor tiver três frascos de âmbar, salva três pessoas hoje."');
  const q = await choose('* Dar 3 Frascos de Âmbar para a Enfermaria?', ['Dar', 'Agora não'], 'n', 0); if (q !== 0) return true;
  I.frasco -= 3; F.enferm6 = true; aplicaPol4({ fama: 2 }); G.cobres3 = (G.cobres3 || 0) + 0; I.orvalho5 = (I.orvalho5 || 0) + 2; sfx('heal');
  await say('* O curandeiro de Auren chora um pouco, de cansaço. Depois te dá duas Poções de Orvalho que trouxe da Floresta, "para quem cuida dos outros".'); await say('[Fama do reino +2. Duas Poções de Orvalho.]', 'sis'); return true; }
async function menina6() { const F = G.flags; if (F.gatoOk6) return say('* A menina dorme abraçada no Pipoca. O Pipoca dorme abraçado na colher da Dona Ceci. Ninguém sabe como.');
  if (F.gato6) { F.gatoOk6 = true; sfx('heal'); const I = itens3(); I.gole4 = (I.gole4 || 0) + 3; G.cobres3 = (G.cobres3 || 0) + 200; await say('* "PIPOCA!" A menina segura o gato com tanta força que ele reclama. A mãe dela te dá o que sobrou da bolsa: três Goles de Âmbar e duzentos cobres. Você tenta recusar. Ela não deixa.'); return true; }
  F.menina6 = true; await say(pick4(FALA12.menina6f())); await say('[A menina e o gato: procure atrás das tendas.]', 'sis'); return true; }
async function ferreiro6() { const F = G.flags; if (F.ferreiro6) return say('* O ferreiro de Auren trabalha na Oficina do 31 agora. Ele manda dizer que o martelo de lá é leve demais.');
  const q = await choose('* O ferreiro de Auren: "Eu não sei ficar parado, Majestade. Parado foi o que aconteceu com a minha cidade."', ['Mandar para a Oficina do 31', 'Pedir que descanse'], 'me', 0);
  if (q === 0) { F.ferreiro6 = true; aplicaPol4({ ord: 2 }); await say('* Ele aperta a sua mão (ou a sua alça) e vai, quase correndo. [Ordem +2. A Oficina ganhou um ferreiro.]', 'n'); } else await say('* "Descansar." Ele senta. Levanta de novo. Senta. "Eu tento, Majestade."', 'n'); return true; }

// ---------- a história ----------
{ const _h4c6 = histT4_4; histT4_4 = function () {
  const F = G.flags, s = c6();
  if ((F.c5m4 || 0) < 7) return _h4c6();
  if (s === 0) return { nm: 'A Noite dos Seis', d: 'Noite de São João. Pela primeira vez, os cinco estão na Capital ao mesmo tempo. A Lume armou uma fogueira na praça.', onde: 'A praça do coreto (Capital)', ks: ['fogueira6'], run: noiteIntro6 };
  if (s === 1) { const n = Object.keys(F.am6 || {}).length; return { nm: 'Os cinco', d: 'Fale com cada um em volta da fogueira (' + n + ' de 5).' + (n >= 4 && !(F.am6 || {}).rafa ? ' Alguém de capa está chegando.' : ''), onde: 'A fogueira de São João (praça)', ks: ['amigo6_caio', 'amigo6_duda', 'amigo6_beto', 'amigo6_nando', 'amigo6_rafa', 'fogueira6'], run: async () => (/^amigo6_/.test(ULTK5) ? amigo6(ULTK5.slice(7)) : (await fadeOut(10), irPara4('fogueira6', 20, 22))) }; }
  if (s === 2) return { nm: 'O Conselho das Oito Cadeiras', d: 'Os Pilares se reúnem em Auren. A Estação tem carroça. No Salão, sente na sua cadeira quando estiver pronto.', onde: ehAuren6() ? 'O Salão das Oito Cadeiras (Auren)' : 'A Estação do Bonde (Bairro Novo)', ks: ['viagem', 'salao6', 'conselho6'], run: async () => (ULTK5 === 'viagem' ? viagem4() : ULTK5 === 'salao6' ? (await fadeOut(10), irPara4('salaoC', 20, 22)) : conselho6()) };
  if (s === 3) return { nm: 'Auren parada', d: 'Auren parou de respirar. Devolva o fôlego a quem der (SOPRAR) e saia pelo Portão do Sul.', onde: 'O Portão do Sul (Auren)', ks: ['arauto6'], run: arauto6 };
  if (s === 4) return { nm: 'Os de Auren', d: 'Os que escaparam de Auren estão do lado de fora do muro leste da Capital.', onde: 'O Campo dos Refugiados (saída do leste da Capital)', ks: ['campo6'], run: async () => (CID12.ult[REINO4.grupo] === 'capital' ? (await fadeOut(10), irPara4('campoR', 2, 17)) : refugiados6()) };
  return null; }; }
{ const _vg6 = viagem4; viagem4 = async function () {
  if (c6() < 2) return _vg6.apply(this, arguments);
  const ops = [{ label: 'O Norte', d: 'Carroça até a fronteira, depois a Estrada do Norte.' }, { label: 'Fundo-de-Forja', d: 'Carroça até a montanha.' }, { label: 'A Floresta de Vidro', d: 'Dois dias para o sudoeste.' },
    { label: 'Auren', d: c6() >= 3 ? 'Auren está PARADA. Nenhuma carroça vai.' : 'A cidade da Coroa. O Conselho dos Pilares.' }, { label: 'Ficar', d: '' }];
  const i = await list({ x: -OXW() + Math.max(6, (W - 200) / 2), y: 60, w: 200, title: 'A Estação · destinos', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 });
  if (i === 0) { await fadeOut(12); irPara4('norteEstrada', 31, 42); return true; }
  if (i === 1) { await fadeOut(14); irPara4('forjaBoca', 26, 30); return true; }
  if (i === 2) { await fadeOut(14); irPara4('vidroA', 30, 38); return true; }
  if (i === 3) { if (c6() >= 3) { await say('* O cocheiro balança a cabeça. "Ninguém volta de lá respirando, Majestade."'); return true; } await fadeOut(14);
    if (!G.flags.visto_auren6) { G.flags.visto_auren6 = true; (G.flags.vist4 = G.flags.vist4 || {}).aurenR = 1; cena3(t => bgAurenRua3(t, 'dia'), so7([atorEu(110, 186), atorLume3(80, 186)])); await fadeIn(14);
      await say('* Auren, a cidade da Coroa. Um ano depois da Rainha. As torres brancas, o mercado, o cheiro de pão. E nas ruas, as bandeiras dos oito Pilares penduradas juntas pela primeira vez em décadas.', 'n');
      await say('[Lobos do Norte, anões da Forja, marinheiros de Salgema, sentinelas de vidro. — Todo mundo veio. E todo mundo olha pra você.]', 'sis'); await fadeOut(10); }
    irPara4('aurenR', 32, 36); return true; }
  return true; }; }
// ===== A NOITE DOS SEIS =====
async function noiteIntro6() {
  const F = G.flags, dia = Math.floor((G.hora3 || 0) / 1440); G.hora3 = dia * 1440 + 17 * 60; G.humano3 = true;
  cena3(t => bgFogueira6(t, 'tarde'), so7([atorEu(110, 186), atorLume3(80, 186)])); await fadeIn(16);
  await say('* Vinte e três de junho. Véspera de São João. A Lume passou três dias pendurando bandeirinha na praça do coreto, de lado a lado, com a Tampinha segurando a escada.', 'n');
  await say('Eles vieram. Todos. — O Caio do Norte, o Duda da Forja, o Beto de Salgema, o Nando da Floresta. Eu mandei carta pra cada um com a mesma frase: "festa de São João na cidade dele".', 'lume');
  await say('* Você para. É a frase do trem. A promessa: "ano que vem a gente vai junto na festa da tua cidade". Eles vieram. Só que a cidade, agora, é sua.', 'n');
  await say('[...Ainda é de tarde. Você ainda é de gente. — Aproveita. Quando o sol for, eu aviso. Ou não aviso. Vai ser engraçado.]', 'sis');
  F.c6m4 = 1; F.am6 = {}; salvar3(); await fadeOut(14); irPara4('fogueira6', 20, 22);
}
const AMIGO6 = {
  caio: async () => {
    await say('Mano. MANO. — Fogueira de São João com bandeirinha e quentão. Tu montou o interior inteiro aqui. Só falta o forró ruim do carro de som.', 'caio');
    await say('Lembra do pênalti? Final do interclasse, oitava série, tu no gol, eu batendo. Eu chutei no meio. Tu pulou pro lado. — Eu fiz o gol mais fácil da minha vida e tu chorou de raiva.', 'caio');
    await say('Conselho de casamento, já que tu vai casar e ninguém me perguntou: entrada da noiva com o hino do time. Todo mundo de pé. Ela vai chorar. De emoção ou de raiva, mas vai chorar.', 'caio');
    const r = await choose('* O Caio espera a resposta com a cara mais séria do mundo.', ['"Ela não torce pra time nenhum."', '"Eu pulei pro lado porque você sempre chutava no canto."', '"Vou pensar." (Não vai.)'], 'me', 1);
    await say(['Então ela torce pro nosso. Pronto. Resolvido. Casamento é isso: um time.', '...Eu SEMPRE chutava no canto? — Tu sabia. Tu sabia e mesmo assim pulou. Tu queria que eu fizesse o gol, desgraçado.', 'Tu não vai pensar. Eu te conheço. Tu vai é guardar. Tu guarda tudo.'][r], 'caio'); },
  duda: async () => {
    await say('Baú de gente. Com joelho e tudo. — Faz um agachamento aí. Não? Tá. Eu vejo depois.', 'duda');
    await say('Lembra da porta do 31? A que emperrava? Tu segurou e eu enfiei um clipe de papel no trinco. Durou dois anos. O motorista chamava de "a gambiarra dos meninos".', 'duda');
    await say('Conselho de casamento: faz o anel você mesmo. Eu te empresto a forja. Se der errado, solda. Se a solda soltar, é sinal. — Sinal de quê eu não sei. Mas é sinal.', 'duda');
    const r = await choose('* O Duda já está medindo o seu dedo com um barbante.', ['"O anel já está no dedo dela, Duda."', '"Quando eu era só tampa, você me consertou do jeito errado. Funcionou."', '"Faz um pra você. Pra quando for a sua vez."'], 'me', 1);
    await say(['Então faz o SEU. Noivo de anel feito à mão é outro nível. — Me dá o dedo. Me dá o dedo.', 'Do jeito errado funciona melhor. É a minha filosofia de vida. E de solda.', '...Minha vez. Tá. Vou fingir que não fiquei vermelho. É o fogo.'][r], 'duda'); },
  beto: async () => {
    await say('* O Beto está sentado no chão perto da fogueira, desenhando na terra com um graveto. Um baú, uma moça de fogo, e cinco bonequinhos em volta.', 'n');
    await say('Eu nunca vi você de gente, aqui. — Você continua de mochila torta. Nem tem mochila e continua torto.', 'beto');
    await say('Conselho de casamento: não fala nada no altar. Fala em desenho. Você desenha mal, então ela vai rir, e quando ela ri ela fica mais bonita. — A Lume me disse isso. Que quando ela ri o cabelo dela fica mais alto.', 'beto');
    const r = await choose('* Ele te passa o graveto.', ['Desenhar a Lume (mal)', 'Desenhar os seis em volta da fogueira', 'Devolver o graveto: "desenha você"'], 'me', 1);
    await say(['* Você desenha. Sai uma batata com cabelo. O Beto ri sem barulho até chorar. "Ela vai amar."', '* Você desenha seis riscos em volta de um sol. O Beto olha muito tempo. Depois apaga o sétimo risco que você não fez, só com o dedo, bem devagar, como quem arruma um lugar à mesa.', '* Ele desenha. O Baú Mordedor de terno. Com gravata. "Eu já tinha esse desenho pronto há um ano."'][r], 'n'); },
  nando: async () => {
    await say('* O Nando organizou a fila do quentão, a fila da pamonha e a fila da quadrilha. Agora está sentado, sozinho, olhando o fogo.', 'n');
    await say('Eu fiz um checklist do seu casamento. Catorze itens. O item um é "avisar o noivo que ele vai casar". O item dois é "impedir o Caio de escolher a música".', 'nando');
    await say('* Ele ri. Depois para de rir no meio, como quem tropeça.', 'n');
    await say('Posso te perguntar uma coisa? — Se você pudesse voltar. Pra Terra. Pra antes daquela noite, do ônibus. Ninguém morria. Sua mãe não tirava o prato da mesa. — Você voltaria?', 'nando');
    const r = await choose('* O fogo estala. O Nando não olha para você.', ['"Não. A minha vida é aqui agora."', '"Eu não sei, Nando."', '"Pela minha mãe... talvez."'], 'me', 1);
    Fl6().resp6 = ['nao', 'naosei', 'mae'][r];
    await say(['...Tá. — Tá certo. Você tem uma nação. Uma noiva. Um dragão. Faz sentido.', 'Ninguém sabe. — Eu também não sei. Acho que é por isso que eu perguntei.', '...Eu também pensei nela. Na sua mãe. Eu organizei o velório, sabia? Eu segurei a mão dela na hora do caixão descer. — Ela não soltava.'][r], 'nando');
    await say('* Ele bate no seu ombro duas vezes, do jeito do mais velho, e levanta para arrumar a fila de novo. Mas não arruma nada. Fica parado na frente do fogo.', 'n'); },
  rafa: async () => {
    G.humano3 = true; cena3(t => bgFogueira6(t, 'tarde'), so7([atorEu(110, 186), atorLume3(80, 186), atRafa6(200, 188)]));
    await say('* O homem de capa cinza do Distrito das Embaixadas. Ele baixa o capuz. Cabelo bagunçado, sorriso de quem deve dinheiro a meio mundo.', 'n');
    await say('E aí, tampinha. — Me empresta vinte?', 'rafa');
    await say('* A frase. A mesma, toda manhã, no ponto do 31. Ele pedia vinte, você não tinha, ele dizia "então me paga a passagem", e você pagava. Toda manhã. Três anos.', 'n');
    await say('Eu te vi no Distrito, sabia? Meses. Eu sou agente do Dobrador agora: capa, dobra, informação. Eu te vi de baú, de gente, de rei. — Eu não tive coragem de chegar. Eu devo vinte reais pra um rei.', 'rafa');
    await say('A gente pegava o mesmo 31. Seis e quarenta. Você sempre sentava no fundo e dormia, e eu te acordava no seu ponto. — No dia do ônibus... eu não tava no ônibus. Eu tinha perdido a hora.', 'rafa');
    await say('* Ele diz a última frase depressa, como quem arranca um band-aid.', 'n');
    await say('Dinheiro de Pilar paga dívida antiga? — Pergunta séria. Eu tenho conta aberta em três reinos. Uma é com o Dobrador. Essa eu não posso pagar com dinheiro.', 'rafa');
    const r = await choose('* O Rafa estende a mão, palma pra cima, rindo.', ['Dar vinte cobres pra ele', '"Você me deve três anos de passagem."', '"Como vocês vieram parar aqui, Rafa?"'], 'me', 1);
    if (r === 0) { G.cobres3 = Math.max(0, (G.cobres3 || 0) - 20); await say('...Tu deu. Tu DEU. — Três anos e tu nunca deu. Agora que é rei, deu. — Eu vou guardar essa moeda até morrer.', 'rafa'); }
    else if (r === 1) await say('Três anos de passagem a três e cinquenta... — Eu faço a conta depois. Eu sempre faço a conta depois.', 'rafa');
    else { await say('* O sorriso dele não muda. Os olhos mudam.', 'n'); await say('...De trem, ué. O trem da festa. Túnel, escuro, acordei num beco. — Depois eu te conto direito. Hoje é festa.', 'rafa'); Fl6().rafaFugiu6 = true; }
    await say('Conselho de casamento? — Casa escondido e avisa depois. Funciona sempre. Quer dizer, nunca testei. Mas na teoria é perfeito.', 'rafa'); }
};
const Fl6 = () => G.flags;
async function amigo6(k) {
  const F = G.flags; F.am6 = F.am6 || {}; if (F.am6[k]) return say(['* ' + ({ caio: 'O Caio dança quadrilha errando todos os passos com muita confiança.', duda: 'O Duda conserta a barraca de pamonha, que não estava quebrada.', beto: 'O Beto desenha.', nando: 'O Nando arruma a fila do quentão. De novo.', rafa: 'O Rafa pede vinte pra todo mundo da praça. Alguns dão.' })[k]][0]);
  G.humano3 = true; const at = { caio: atCaio4, duda: atDuda4, beto: atBeto4, nando: atNando5 }[k];
  if (k !== 'rafa') { cena3(t => bgFogueira6(t, 'tarde'), so7([atorEu(110, 186), atorLume3(80, 186), at ? at(196, 188) : null])); await fadeIn(10); }
  else await fadeIn(10);
  await AMIGO6[k](); F.am6[k] = 1; salvar3(); await fadeOut(10);
  if (Object.keys(F.am6).length >= 5) return noiteSeis6();
  if (Object.keys(F.am6).filter(q => q !== 'rafa').length === 4 && !F.am6.rafa) await say('[...Tem alguém de capa encostado no coreto, olhando pra cá. Desde o começo da festa. — Vai lá.]', 'sis');
}
async function noiteSeis6() {
  const F = G.flags; G.humano3 = true;
  cena3(t => bgFogueira6(t, 'tarde'), so7([atorEu(118, 186), atorLume3(150, 186), atCaio4(46, 188), atDuda4(76, 190), atBeto4(184, 188), atNando5(214, 190), atRafa6(20, 188)])); await fadeIn(16);
  await say('* Os seis em volta do fogo. Seis. Do jeito que era pra ter sido na festa do ano passado, se o ônibus não tivesse chegado atrasado e o trem não tivesse entrado no túnel.', 'n');
  await say('Um brinde. — Igual o do trem. "Pro que não veio." — Só que ele veio. Então... pro que VEIO.', 'nando');
  await say('PRO QUE VEIO!', 'caio');
  await say('* Seis copos de barro batem. O quentão derrama no chão. O Beto ri sem barulho. O Duda reclama do copo. O Rafa bebe o dele e o do Duda.', 'n');
  await say('* A sanfona começa. A Lume puxa você para a quadrilha. "Anarriê!" Você erra o lado. Todo mundo erra o lado. A Lume ri e o cabelo dela sobe meio metro.', 'n');
  await say('* E no meio do "balancê", o sol encosta no telhado da Casa da Moeda. A última luz some.', 'n');
  G.humano3 = false; cena3(t => bgFogueira6(t, 'noite'), so7([atorEu(118, 186), atorLume3(150, 186), atCaio4(46, 188), atDuda4(76, 190), atBeto4(184, 188), atNando5(214, 190), atRafa6(20, 188)])); shake(3); sfx('chomp');
  await say('* E você vira baú. No meio da quadrilha. De mãos dadas com a Lume — agora de alça dada com a Lume.', 'n');
  await say('...KKKKKKKKKKKK. — Ele virou baú NO BALANCÊ. Eu vou contar isso no seu casamento. Eu vou contar isso no seu ENTERRO. No segundo.', 'caio');
  await say('Continua dançando. — Baú dança. Eu já vi baú dançar? Não. Mas continua.', 'lume');
  await say('* Vocês dançam até o fogo virar brasa. A praça inteira dança com um baú. Ninguém acha estranho. Faz um ano que ninguém aqui acha estranho.', 'n');
  await say('* No fim da noite, cada um vai dormindo onde cai. O Caio no banco. O Duda no coreto. O Beto encostado na Gaia. O Rafa sumiu: deixou um bilhete preso na sua fechadura, "te devo vinte. R."', 'n');
  await say('* O Nando é o último acordado. Ele olha para o fogo muito tempo. Os olhos dele, de vidro, refletem a brasa. E por um instante, só um, o reflexo no vidro dele não é de fogo: é de uma janela acesa numa noite de chuva.', 'n');
  await say('[...Eu vi isso. — Eu vou fingir que não vi, porque é festa. Mas eu anotei.]', 'sis');
  await say('Amanhã, o Conselho. Em Auren. Os oito Pilares, pela primeira vez em décadas. — Vai dormir, rei-baú. Eu apago o fogo.', 'nando');
  F.c6m4 = 2; salvar3(); await fadeOut(20);
  await cartao3(['No dia seguinte...', '', 'Auren.'], { n: 120 }); irPara4('capital', 35, 26);
}
// ===== O CONSELHO =====
const FALA_PIL6 = {
  brann: ['O baú. Na cadeira que eu propus para ele, um ano atrás. — Senta direito. Pilar não se esparrama.', 'Eu sou o mais antigo dessa mesa. Eu vi seis Conselhos acabarem em guerra. Esse não vai. Eu não deixo.'],
  kaarvo: ['O meu filhote, o Caio, comeu três pratos na sua festa. Eu sei. Ele me escreveu. Ele escreve mal. — Cuida dele hoje. Ele vai querer ficar do seu lado. O lugar dele é do meu.', '...Ou não. Eu também era filhote de alguém.'],
  santa: ['Eu dormi, filho. Doze horas por noite, desde o mar. O Beto canta. — Mas hoje eu sonhei com um homem de branco que não fazia sombra. Acordei sem ar.'],
  durgo: ['O Duda acendeu forja nova. Eu disse que não aceitava herdeiro de fora. Eu ainda não aceito. — Mas eu trouxe ele no meu carro. Ele roncou a viagem inteira. Que nem eu.'],
  ithrien: ['O Nando saiu cedo. Ele disse que ia "ver a porta". Ele é a minha sentinela de confiança. Eu confio nele mais que no meu arco.', '...Ele não me chamou de nada hoje. Nem de Sentinela.'],
  dobrador: ['* O Dobrador inclina o rosto liso para você. Na dobra onde deveria haver boca, uma voz:', '"O meu agente esteve na sua festa. Ele não deveria. Eu sabia que ia. — Hoje, baú, olhe as PORTAS. Não a mesa."']
};
async function pilar6(k) {
  const at = { brann: atBrann8, kaarvo: atKaarvo8, santa: atSanta8, durgo: atDurgo8, ithrien: atIth8, dobrador: (x, y) => atDob8(x, y) }[k];
  const who = { brann: 'brann', kaarvo: 'kaarvo', santa: 'santa', durgo: 'durgo6', ithrien: 'ithrien17', dobrador: 'n' }[k];
  cena3(t => bgSalao3(t), so7([atorEu(100, 190), atorLume3(70, 190), at(196, 190)])); await fadeIn(10);
  for (const l of FALA_PIL6[k]) await say(l, l.startsWith('*') ? 'n' : who); await fadeOut(10);
}
async function conselho6() {
  const F = G.flags; G.humano3 = false;
  const roda = () => so7([atBrann8(40, 186), atKaarvo8(76, 188), atSanta8(110, 186), atorEu(146, 188), atDurgo8(178, 190), atIth8(208, 188), atDob8(236, 188)]);
  cena3(t => bgSalao3(t), roda()); await fadeIn(16);
  await say('* O Conselho começa ao pôr do sol, como manda o costume. As oito cadeiras em meia-lua. Sete Pilares sentados: o Brann, o Kaarvo, a Irmã Celeste, o Mestre Durgo, a Sentinela Ithrien, o Dobrador e você. A oitava, a da Lanterna, vazia, com a luzinha acesa de sempre.', 'n');
  await say('* Atrás de cada cadeira, de pé, o amigo de cada Pilar: o Caio atrás do Kaarvo, o Duda atrás do Durgo, o Beto atrás da Santa, o Nando atrás da Ithrien, o Rafa de capa atrás do Dobrador. E a Lume atrás de você, com a mão na sua tampa.', 'n');
  await say('Este Conselho está aberto. O primeiro desde a Rainha. — Os Ventos Parados atacaram o Norte, a Forja, o mar e a Floresta. Um de cada vez. Na região de cada amigo do baú. Isso não é acaso.', 'brann');
  await say('A profecia. Todo mundo sabe as quatro linhas. Eu leio para constar.', 'brann');
  await cartao3(['Quando o último Sopro trocar de pele,', 'o que não respirou vai respirar.', 'Sete coisas voltarão a ser uma,', 'e tudo o que respira vai parar.'], { n: 220 });
  await say('"Sete coisas": os Guardados. O Tempo, a Voz, o Rosto, o Nome, o Sono, a Memória dos mortos, o Ar. — O baú tem dois, ou três. Ermo quer os sete. Ermo quer o BAÚ.', 'brann');
  await say('Então o baú fala. É o Pilar mais novo e o mais caçado. O que a Coroa do Baú propõe?', 'brann');
  const r = await escolhaD20('* A proposta do baú ao Conselho.', [
    { curto: 'Aliança de guerra', txt: '"Um comando só. Os oito Pilares juntos, as tropas de todos sob uma bandeira, antes que os Ventos peguem a gente um por um." (Ordem e confiança dos Pilares sobem; o tesouro sente.)' },
    { curto: 'Pacto de abrigo', txt: '"Cada Pilar cuida do seu, mas todas as portas abrem para quem fugir da Calmaria. Ninguém fica parado do lado de fora." (A fama do reino sobe; os Pilares acham fraco.)' }], 'n');
  if (r.i === 0) { F.conselho6 = 'guerra'; aplicaPol4({ ord: 4, pil: 4, tes: -4 }); await say('Um comando. — Eu voto sim. E o comando é de quem?', 'kaarvo'); await say('Do mais antigo. Por enquanto. — Depois a gente briga.', 'brann'); }
  else { F.conselho6 = 'abrigo'; aplicaPol4({ fama: 5, pil: -2 }); await say('Portas abertas. — Salgema abre as dela. O mar já foi fechado demais.', 'santa'); await say('Fraco. — Mas certo. Eu voto sim. Não conta pra ninguém.', 'durgo6'); }
  await say('* E então, de trás da cadeira do Dobrador, o Rafa tira o capuz.', 'n');
  await say('Antes de votar... eu preciso falar uma coisa. Do trem. — A ideia da viagem. "Vamos na festa da cidade dele." Fui eu que dei.', 'rafa');
  await say('E eu não tive a ideia. Eu sonhei. Um homem de branco, sem sombra, sentado no fundo do 31, no meu sonho, me disse: "vai na festa do teu amigo. Leva os outros." — Eu acordei e mandei no grupo. A viagem foi... INSPIRADA.', 'rafa');
  await say('* O Salão fica em silêncio. O Dobrador não se mexe. A Lume aperta a sua alça até doer.', 'n');
  await say('[...Um homem de branco que não faz sombra. — A Santa sonhou com ele hoje. O Rafa sonhou com ele um ano atrás. Alguém chamou os cinco PRA CÁ.]', 'sis');
  await say('* E nesse silêncio, uma cadeira arrasta. Não é de Pilar. É o Nando, saindo de trás da Ithrien. Ele atravessa o Salão em passos compridos, sem olhar para ninguém, até as portas grandes.', 'n');
  await say('Nando? — NANDO. Senta.', 'ithrien17');
  await say('Desculpa. — Eu sou o mais velho. Alguém tem que decidir pelos outros.', 'nando');
  await say(F.resp6 === 'mae' ? '* Ele olha para você. "Você disse \'talvez\'. Pela sua mãe. Eu ouvi. — É o suficiente."' : F.resp6 === 'naosei' ? '* Ele olha para você. "Você disse que não sabia. — Então eu decido. Eu sempre decidi a fila."' : '* Ele olha para você. "Você disse que não voltaria. — Mas você não viu ela tirando o prato. Eu vi."', 'n');
  sfx('crit'); shake(10);
  await say('* O Nando abre as portas do Salão.', 'n');
  cena3(t => { bgSalao3(t); bx.fillStyle = 'rgba(230,236,245,0.25)'; bx.fillRect(0, 0, W, H); }, so7([atBrann8(40, 186), atKaarvo8(76, 188), atorEu(146, 188), atErmo6(206, 182), atNando5(236, 190)]));
  await say('* E o ar para. Não fica frio, não fica escuro. Só para. As velas param de tremer. A poeira para no meio da luz. O som some, como algodão nos ouvidos.', 'n');
  await say('* Pela porta entra um homem alto de roupa branca sem nenhuma dobra. Ele não faz sombra no chão de mármore. Ele não tem rosto: tem uma luz lisa onde o rosto devia estar.', 'n');
  await say('Obrigado, menino de vidro.', 'ermo6');
  await say('* Ele não fala. As palavras aparecem escritas no ar, em letra branca, e somem devagar como respiração no vidro.', 'n');
  await say('ERMO. — Não existe Pilar nessa mesa que chegue perto dele. Nem eu. Nem você. Ainda não. — FOGE, BAÚ.', 'brann');
  await say('* O Brann se levanta, enorme, a escama de chumbo rangendo, e vai para cima do homem de branco com o punho fechado.', 'n');
  await say('* Ermo só encosta um dedo no peito dele. E o Brann para. No meio do passo, no meio do rugido, de boca aberta. O mais antigo dos Pilares, parado como estátua.', 'n');
  await say('Ele luta para mim agora. — Ele não morreu. Ninguém morre comigo. Só para.', 'ermo6');
  await say('[PRENDIDO. — O Brann vem pra cima da gente. Não dá pra devolver o fôlego dele agora: o ar daqui é de Ermo. Faz ele CANSAR e corre.]', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['brannP6', 'prendidoC6', 'prendidoC6'], seed: 6200, bioma: 'estrada', parado6: true, ally4: ['duda', 'beto'], obrigatoria: true, tensao: 30, hora: 600, rende: { brannP6: 0.4 }, bgPerda: t => bgSalao3(t) });
  G.humano3 = false; cena3(t => { bgSalao3(t); bx.fillStyle = 'rgba(230,236,245,0.25)'; bx.fillRect(0, 0, W, H); }, so7([atorEu(126, 188), atorLume3(96, 188), atErmo6(176, 182), atNando5(226, 190)])); await fadeIn(14);
  await say('* O Brann cai de joelhos, parado, e Ermo o recolhe com um gesto, como quem guarda um livro na estante. O Brann some numa dobra de ar branco.', 'n');
  await say('E agora o que é meu.', 'ermo6');
  await say('* Ermo encosta a mão na sua tampa. Não é frio. É pior: não é nada. Você sente a mão dele entrar, atravessar o Vão, passar pelo mordomo, pela Caixa, pela Urna... e parar no Sino.', 'n');
  await say('Não. — NÃO. Essa casa é minha. A voz dessa casa é minha.', 'sino');
  await say('* E o Sino toca. Uma última badalada, de dentro de você, tão alta que racha o mármore do Salão. E então ele sai. Pela sua tampa, na mão de Ermo, como um coração tirado do peito.', 'n');
  F.sinoLevado6 = true; shake(12); sfx('crit');
  await say('[...O SINO. — A voz. Ele levou a voz. Eu procurei dentro de você: o lugar dele está vazio. Ainda quente.]', 'sis');
  await say('A voz. — Faltam cinco.', 'ermo6');
  await say('* Ermo vira as costas. O Nando vai atrás dele. Na porta, o Nando para, sem se virar.', 'n');
  await say('Eu vou trazer todo mundo de volta. Você também. A sua mãe vai ter os dois pratos. — Eu prometo. Eu sou o mais velho.', 'nando');
  await say('* E a porta fecha. E do lado de fora, Auren para.', 'n');
  await fadeOut(14);
  cena3(t => bgSalao3(t), so7([atorEu(126, 188), atorLume3(96, 188), atDob8(176, 188), atCaio4(60, 188), atDuda4(36, 190)])); await fadeIn(12);
  await say('* O Dobrador dobra o ar uma vez, duas, três: a Santa, o Durgo, o Kaarvo, a Ithrien somem em vincos, mandados de volta para casa. Na quarta dobra, o vinco não abre. O ar está parado demais.', 'n');
  await say('"Eu não consigo dobrar mais ninguém. O ar não deixa. — O meu agente sumiu. O Rafa. Ele dobrou sozinho, antes de mim. Ele sabia dobrar sozinho. Eu não ensinei."', 'n');
  await say('"Saiam a pé. Pelo Portão do Sul. — E devolvam o fôlego a quem der, no caminho. Cada um que vocês soprarem é um que não vai lutar para ele."', 'n');
  await say('[SOPRAR, no mapa: em Auren parada, chegue perto de quem está parado e devolva o fôlego. — E na luta, o AR ESTÁ PARADO: perto do dragão, o ar ainda mexe.]', 'sis');
  F.c6m4 = 3; F.soprou6 = {}; salvar3(); await fadeOut(14); irPara4('aurenP', 32, 14);
}
async function soprar6(i) {
  const F = G.flags; F.soprou6 = F.soprou6 || {}; if (F.soprou6[i]) return;
  const q = await choose('* Uma pessoa parada no meio de um gesto: ' + ['um homem com a mão levantada, chamando um táxi que não existe', 'uma senhora carregando pão, a boca aberta no meio de uma risada', 'uma velha regando uma planta: a água parada no ar, como vidro', 'um menino pulando amarelinha, parado a um palmo do chão', 'um soldado olhando para cima, para o céu que parou', 'um casal de mãos dadas, parados um de frente pro outro', 'um pescador de Salgema com uma corda na mão', 'uma moça correndo, o cabelo parado no ar'][+i % 8] + '.', ['Soprar', 'Deixar'], 'me', 0);
  if (q !== 0) return;
  sfx('rune'); await say('* Você abre a tampa e sopra. O ar sai de você quente, de um lugar que nem você sabia que tinha. A pessoa engasga, tosse, respira. Olha em volta sem entender. Você aponta o sul. Ela corre.', 'n');
  F.soprou6[i] = 1; const n = Object.keys(F.soprou6).length; await say('[Fôlego devolvido: ' + n + ' de 8. — Cada um que corre é um a menos para ele.]', 'sis');
  if (n === 8) { darEquip3('lencoAuren6'); await say('* A última, a moça que corria, para um segundo antes de ir. Tira do pescoço um lenço bordado com a coroa de Auren e amarra na sua alça. "Pra dar sorte. A gente vai precisar."', 'n'); await say('[LENÇO DE AUREN (+15 ATQ, +15 MAG, +1 VEL).]', 'sis'); }
}
// ===== O ARAUTO e a forma adulta =====
async function arauto6() {
  const F = G.flags; cena3(t => bgAurenPortao3(t, 'dia'), so7([atorEu(96, 188), atorLume3(66, 188), atCaio4(40, 188), atNandoX5(196, 190)])); await fadeIn(14);
  await say('* No arco do Portão do Sul, de pé, alguém espera. O Nando. Mas o vidro dele ficou fumê, quase preto, rachado de linhas finas que brilham cinza. A capa é de vento parado: não balança. A poeira em volta dele não cai.', 'n');
  await say('O ARAUTO. — Foi isso que ele me chamou. Eu falo por ele quando ele não pode escrever no ar.', 'arauto');
  await say('Nando. — Tira esse negócio. Tu tá parecendo vilão de novela.', 'caio');
  await say('Eu não estou com raiva de vocês. Eu nunca estive. — Ele vai desfazer aquela noite. O ônibus não atrasa. O trem não entra no túnel. A gente volta. TODOS. E ele também, de gente, inteiro.', 'arauto');
  await say('E o que você paga, Nando? — O que ele quer em troca?', 'lume');
  await say('Os sete. E o baú. — O baú não morre, Lume. Ninguém morre com ele. Só... para. É só um baú. Ele já foi só um baú uma vez.', 'arauto');
  await say('* A Lume dá um passo para a frente. As chamas do cabelo dela ficam brancas.', 'n');
  await say('[Ele não vai deixar a gente passar. — Mas olha os olhos dele. Ele não quer ganhar. Ele quer que alguém faça ele parar. — Cansa ele. Até ele baixar o arco.]', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['arauto6', 'prendidoC6', 'cidadaoP6'], seed: 6300, bioma: 'estrada', parado6: true, ally4: ['duda', 'beto'], obrigatoria: true, tensao: 40, hora: 600, rende: { arauto6: 0.5 }, bgPerda: t => bgAurenParada6(t) });
  cena3(t => bgAurenPortao3(t, 'dia'), so7([atorEu(96, 188), atorLume3(66, 188), atCaio4(40, 188), atDuda4(130, 190), atBeto4(156, 188), atNandoX5(206, 190)])); await fadeIn(14);
  await say('* O Arauto cai sobre um joelho. O arco negro escorrega da mão. Ele olha para o arco no chão como quem não sabe de onde ele veio.', 'n');
  await say('...Eu não consigo. — Eu treinei um ano pra não errar. E eu não consigo acertar em vocês.', 'arauto');
  await say('Então vem com a gente. Ninguém vai te cobrar nada. Eu cobro. Mas depois.', 'duda');
  await say('* O Beto, que nunca fala alto, dá um passo e estende a mão. O Nando olha para ela muito tempo.', 'n');
  await say('* E atrás dele, Auren inteira estremece. A Calmaria vem andando pela avenida como uma onda que não molha: onde ela passa, tudo para. As árvores, a água dos chafarizes, os pássaros no ar.', 'n');
  await say('Ele está chamando. — Desculpa. De novo. Eu vou pedir desculpa até vocês voltarem pra casa. E depois disso eu paro.', 'arauto');
  await say('* O Nando pega o arco e some dentro da Calmaria, como quem entra num lago de costas.', 'n');
  await say('[A onda. Ela vem pra cá. — O portão é estreito, a estrada é longa, a gente não chega. A GENTE NÃO CHEGA.]', 'sis');
  await gaiaAdulta6();
}
async function gaiaAdulta6() {
  const F = G.flags, nm = nomeGaia7();
  cena3(t => { bgAurenPortao3(t, 'dia'); bx.fillStyle = 'rgba(220,230,245,' + Math.min(0.5, t / 400) + ')'; bx.fillRect(0, 0, W, H); }, so7([atorEu(96, 188), atorLume3(66, 188), atCaio4(36, 188), atDuda4(126, 190), atBeto4(150, 188), atGaia7(196, 186)]));
  await say('* E então ' + nm + ' passa na frente de todo mundo. Pequena perto da onda branca. Ela abre as asas, que não são grandes o bastante para nada. E ruge.', 'n');
  await say('* Não sai fogo. Sai AR. Um sopro quente, vivo, que bate na Calmaria e faz a onda branca recuar um metro. Dois. A poeira parada volta a cair.', 'n');
  await say('[...Esse sopro. — Ele é igual ao seu, de quando você sopra os Prendidos. Igual ao do Vão. — De onde ela tirou isso?]', 'sis');
  F.gaiaAdulta6 = true; sfx('crit'); shake(16);
  await fadeOut(8);
  cena3(t => { bgAurenPortao3(t, 'dia'); luz3(W / 2, 110, 200, '#ffc070', 0.35 + 0.1 * Math.sin(t / 10)); }, so7([atorEu(70, 196), atorLume3(44, 196), atGaiaA6(172, 192, 'frente', 118)])); await fadeIn(6);
  await say('* E ' + nm + ' CRESCE. As escamas racham como casca de ovo e por baixo vêm outras, maiores, cor de ferrugem e brasa. O pescoço estica. Os chifres curvam para trás. As asas abrem, e abrem, e não param de abrir, e nas membranas aparecem círculos dourados, como mostradores de relógio.', 'n');
  await say('* Ela olha para você com olhos de âmbar do tamanho da sua tampa inteira. E abaixa o pescoço até o chão. Como quem diz: sobe.', 'n');
  await say('...Mano. — MANO. O dragão. O DRAGÃO.', 'caio');
  await say('Ela é nossa filha, Caio. Mais respeito. — SOBE TODO MUNDO.', 'lume');
  await fadeOut(10);
  cena3(t => { ceu3(t, 'tarde'); for (let i = 0; i < 20; i++) { bx.fillStyle = 'rgba(255,255,255,0.6)'; bx.fillRect((i * 67 + t * 3) % W, 30 + (i * 41) % 140, 18, 2); } bx.fillStyle = 'rgba(200,210,225,0.7)'; bx.fillRect(0, 170, W, H - 170); }, so7([atGaiaA6(W / 2 - 30, 150, 'voo', 96)])); await fadeIn(10);
  await say('* ' + nm + ' levanta voo com seis pessoas nas costas e um baú preso no meio delas. A Calmaria fecha o portão embaixo, um segundo tarde demais.', 'n');
  await say('* Lá de cima, Auren parece uma maquete. Tudo parado: os barcos no rio, as bandeiras dos oito Pilares, a fumaça das chaminés em pé como colunas. Uma cidade inteira prendendo a respiração.', 'n');
  await say('* E pela estrada do sul, pequenininhos, correndo, os que vocês sopraram. ' + Object.keys(F.soprou6 || {}).length + ' pontinhos de gente viva.', 'n');
  await say('[GAIA, FORMA ADULTA. — Ela cresceu do tamanho que a gente precisava. Eu não sei como. Eu só sei que eu nunca vou parar de olhar pra ela.]', 'sis');
  F.c6m4 = 4; aplicaPol4({ fama: 3 }); salvar3(); await fadeOut(20);
  await cartao3(['Na manhã seguinte,', 'do lado de fora do muro leste da Capital...'], { n: 140 }); irPara4('campoR', 24, 22);
}
async function refugiados6() {
  const F = G.flags, n = Object.keys(F.soprou6 || {}).length; G.humano3 = true;
  cena3(t => bgCampo6(t, 'manha'), so7([atorEu(110, 186), atorLume3(80, 186), atHum5('velho', 190, 186)])); await fadeIn(14);
  await say('* O Campo: tendas de lona, fogueiras pequenas, gente de Auren sentada no chão com o que conseguiu carregar. A Rita organizou a cozinha. O Tiago, as tendas. O Otávio conta as pessoas três vezes e chega em números diferentes.', 'n');
  await say('* E mais gente chega a cada hora. Os ' + n + ' que vocês sopraram. E os que eles sopraram no caminho: o sopro pega, como bocejo. Quem recebe fôlego aprende a devolver.', 'n');
  await say('Dona Ceci, de Auren. A mais velha. Me mandaram falar com o senhor. — A gente é muita gente, Majestade. E a Capital tem muro.', 'n');
  const r = await escolhaD20('* Os refugiados de Auren.', [
    { curto: 'Abrir as portas', txt: '"A Capital é de quem precisar dela. Ninguém dorme do lado de fora do muro." (Fama sobe muito; a ordem e o tesouro sofrem: é muita gente de uma vez.)' },
    { curto: 'Campo organizado', txt: '"O Campo fica, mas vira bairro: água, cozinha, guarda, escola. E quem quiser trabalhar, entra." (A ordem sobe; a fama cai um pouco: tem gente que vai dizer que o rei-baú fechou a porta.)' }], 'n');
  if (r.i === 0) { F.refug6 = 'portas'; aplicaPol4({ fama: 6, ord: -3, tes: -4 }); await say('* Naquela tarde, o portão leste fica aberto até a noite. A Neide faz a chamada de cada família na entrada. A Rua do 31 divide pastel. A Capital fica apertada, barulhenta e viva.', 'n'); }
  else { F.refug6 = 'campo'; aplicaPol4({ ord: 4, fama: -2, tes: -2 }); await say('* O Campo ganha nome: o Bairro de Auren-de-Fora. Água encanada até o fim do mês, uma escola numa tenda grande, e a Rita treinando quem quiser lança. Tem gente que reclama do muro. Tem gente que dorme pela primeira vez.', 'n'); }
  await fadeOut(12);
  cena3(t => bgCampo6(t, 'tarde'), so7([atorEu(110, 186), atorLume3(80, 186), atIth8(190, 188)])); await fadeIn(14);
  await say('* No fim da tarde, a Sentinela Ithrien aparece no Campo. Sozinha, sem escolta, a pé. Ela veio da Floresta numa dobra que o Dobrador conseguiu abrir antes de tudo parar.', 'n');
  await say('Ele era a minha sentinela de confiança. Eu dei a ele a chave da Floresta. Eu dei a ele a porta do Salão. — Eu deveria ter visto. Eu VEJO tudo. É o meu nome.', 'ithrien17');
  await say('A Floresta vai ser chamada de traidora em todos os reinos. Com razão. — Eu não vim pedir perdão. Eu vim dizer que a Floresta vai lutar. Do lado de quem o reino decidir que ela pode lutar.', 'ithrien17');
  await say('[...O perdão da Floresta é uma decisão pra depois. Pra quando a gente souber o que fazer com o Nando. — Eu guardei a pergunta. Com cuidado.]', 'sis');
  await fadeOut(14);
  G.humano3 = false; cena3(t => bgCampo6(t, 'noite'), so7([atorEu(110, 188), atorLume3(80, 186), atCaio4(150, 188), atDuda4(176, 190), atBeto4(200, 188)])); await fadeIn(16);
  await say('* De noite, em cima do muro leste, um baú e uma moça de fogo. E três amigos sentados num muro que não foi feito para sentar.', 'n');
  await say('Ele levou o Sino. Ele levou o Brann. Ele levou o Nando. — E o Rafa sumiu de novo, com vinte cobres meus.', 'duda');
  await say('O Nando quer que a gente volte pra casa. — Ele organizou o meu velório, sabia? Ele organiza tudo. Ele organizou isso também.', 'me');
  await say('Então a gente desorganiza. — A gente vai buscar ele. Igual ele buscava a gente na saída da escola.', 'caio');
  await say('* O Beto não diz nada. Ele canta. Baixinho, a música do mar. Lá embaixo, no Campo, as fogueiras vão apagando uma por uma, e as pessoas de Auren dormem. Pela primeira vez, respirando fundo.', 'n');
  await say('* Lá longe, ao norte, no céu, uma estrela que estava parada há mil anos pisca. Uma vez. Como quem respira.', 'n');
  F.c6m4 = 5; salvar3(); await fadeOut(30);
  V.scene = 'card3'; await cartao3(['Fim do Capítulo 6', '', 'Próximo:', 'O Arquivo dos Nomes Riscados'], { n: 220 });
  irPara4('campoR', 24, 22); G.humano3 = true;
}
