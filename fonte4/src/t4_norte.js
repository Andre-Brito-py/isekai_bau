// ================= T4 · CAPÍTULO 2 — O LOBO QUE CHAMA PELO NOME (o Norte) =================
// Roteiro: o mensageiro-lobo é o CAIO (o goleiro da rua), que só acredita quando o baú termina a piada de goleiro que só os
// dois conheciam. A Lume quer saber se ele é "namorado mesmo". Kaarvo chama: a geleira cantou. A ESTRADA DO NORTE é um
// mapa de caminhos (a fazenda dos Brum e o conflito lobos x fazendeiros, a fonte quente, a ruína com baú, o Círculo de
// Calmaria opcional, patrulhas VISÍVEIS: encostar = luta). Na ALCATEIA: a PROVA DO UIVO (o baú sozinho contra Kaarvo: lei
// dos lobos, "um Pilar só pede ajuda a outro depois de lutar com ele sozinho"), o tratado de caça (Audiência no Norte).
// A PELE VELHA do Sopro do Inverno (a geleira por dentro, dois andares): o Caio luta junto (FARO, MORDIDA, UIVO); o chefe é
// o NORTE PARADO, que vira a alcateia em estátua: FONTES QUENTES no campo (quem está colado numa fonte não congela).
// Gancho: do alto da pele, a GAIOLA no pico, fechada. Poder novo: o FARO DO LOBO (o Caio ensina; acha o que está escondido).
// Estado: G.flags.c2s4 = 0 (não começou) · 1 reencontro feito, ir ao Norte · 2 na Alcateia, a Prova · 3 a geleira · 4 fim.
GRUPO12.norte4 = ['norteEstrada', 'alcateia', 'geleira1', 'geleira2'];
TEMA12.neve = { base: 'k', cor: { 'k': '#e8eef6', ',': '#c8ccd8', 'g': '#a8d0e8', 'r': '#6a7080', '~': '#3a6a9a', 'q': '#5aa8b8', 'X': '#3a3440', 't': '#8a7a6a', 'p': '#c8c4d0' } };
TEMA12.gelo = { base: 'g', cor: { 'g': '#9ac8e0', 'r': '#4a6a8a', ',': '#b8d8ec', 'k': '#e0ecf6', 'X': '#2a3a5a' } };
const ehNorte4 = d => d && (d.tema === 'neve' || d.tema === 'gelo');
{ const _ch4n = chao12; chao12 = function (d) {
  if (!ehNorte4(d)) return _ch4n.apply(this, arguments);
  const k = 'chao12' + d.nm; if (A3[k]) return A3[k]; const c = _ch4n.apply(this, arguments), g = c.getContext('2d'), T = temaDe12(d), R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  for (let y = 0; y < d.h; y++) for (let x = 0; x < d.w; x++) { const ch = tile12(d, x, y), X = x * 16, Y = y * 16, hsh = (x * 73 + y * 151) % 97, C = ramp(T.cor[ch] || T.cor[T.base]);
    if (ch === 'k') { R(X, Y, 16, 16, C[3]); for (let i = 0; i < 4; i++) R(X + (hsh * (i + 2)) % 14, Y + (hsh * (i + 5)) % 14, 2, 1, i % 2 ? C[2] : '#ffffff'); }
    else if (ch === ',') { R(X, Y, 16, 16, C[2]); for (let i = 0; i < 3; i++) R(X + (hsh * (i + 3)) % 12, Y + 3 + i * 5, 4, 1, C[1]); }
    else if (ch === 'g') { R(X, Y, 16, 16, C[2]); R(X + (hsh % 10), Y + (hsh % 7), 5, 1, '#e8f6ff'); if (hsh % 5 === 0) { R(X + 2, Y + 11, 9, 1, C[1]); R(X + 10, Y + 9, 1, 3, C[1]); } }
    else if (ch === 'q') { R(X, Y, 16, 16, '#4a9aaa'); R(X, Y, 16, 2, '#8a8a96'); R(X + (hsh % 9), Y + 6 + (hsh % 5), 4, 1, '#bfeef0'); }
    else if (ch === 'r') { R(X, Y, 16, 16, C[1]); R(X + (hsh % 11), Y + (hsh % 9), 4, 2, C[2]); if (tile12(d, x, y + 1) !== 'r') { R(X, Y + 12, 16, 4, C[0]); R(X, Y + 11, 16, 1, d.tema === 'gelo' ? '#c8e8f8' : '#f0f4f8'); } if (tile12(d, x, y - 1) !== 'r' && d.tema === 'neve') R(X, Y, 16, 3, '#f4f8fc'); }
  }
  return A3[k] = c; }; }
Object.assign(COR_PRED12, { cabanaPele: ['#7a5a3a', '#8a6a4a'], celeiro: ['#8a2a2a', '#a8784a'], ruina: ['#5a5a62', '#8a8a92'], toca: ['#5a4a3a', '#6a5a4a'] });
{ const _pa4n = predioArt12; predioArt12 = function (p, noite) {
  if (!['cabanaPele', 'celeiro', 'ruina', 'toca'].includes(p.e)) return _pa4n.apply(this, arguments);
  const k = 'pr4n' + p.e + p.x + 'x' + p.y + (noite ? 'N' : ''); if (A3[k]) return A3[k];
  const base = _pa4n.apply(this, arguments), c = mk(base.width, base.height + 8), g = c.getContext('2d'); g.drawImage(base, 0, 8);
  const W0 = c.width, R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  // neve no telhado
  for (let x = 0; x < W0; x++) R(x, 8 + Math.round(Math.sin(x / 5) * 1.5), 1, 4 + (x % 3 === 0 ? 1 : 0), '#f4f8fc');
  if (p.e === 'cabanaPele' || p.e === 'toca') for (let i = 0; i < 3; i++) { R(6 + i * (W0 - 20) / 2, 16, 10, 7, '#a8885a'); R(7 + i * (W0 - 20) / 2, 17, 8, 1, '#7a5a3a'); }
  if (p.e === 'toca') { R(W0 / 2 - 14, 0, 28, 10, '#4a3a2a'); g.fillStyle = '#e8e0d0'; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(W0 / 2 - 12 + i * 6, 2); g.lineTo(W0 / 2 - 9 + i * 6, 9); g.lineTo(W0 / 2 - 6 + i * 6, 2); g.fill(); } }
  if (p.e === 'ruina') { g.clearRect(W0 - 30, 8, 30, 20); R(W0 - 28, 24, 6, 10, '#6a6a72'); }
  return A3[k] = c; }; }
{ const _dc4n = decoArt12; decoArt12 = function (o, t, noite) {
  const k = 'dc4n' + o.k + (o.w || 1) + (noite ? 'N' : ''), P = (w, h) => { const c = mk(w, h); return [c, c.getContext('2d')]; };
  switch (o.k) {
    case 'pinheiro': { const kk = k + ((o.x + o.y) % 2); if (A3[kk]) return A3[kk]; const [c, g] = P(24, 40); g.fillStyle = '#5a3a22'; g.fillRect(10, 30, 4, 10); for (let i = 0; i < 4; i++) { const y = 2 + i * 7, w = 6 + i * 4; g.fillStyle = (o.x + o.y) % 2 ? '#2a5a4a' : '#2e6a4a'; g.beginPath(); g.moveTo(12, y); g.lineTo(12 - w, y + 10); g.lineTo(12 + w, y + 10); g.fill(); g.fillStyle = '#f4f8fc'; g.fillRect(12 - w + 2, y + 8, w * 2 - 4, 2); } return A3[kk] = c; }
    case 'pedraNeve': { if (A3[k]) return A3[k]; const [c, g] = P(20, 14); g.fillStyle = '#7a8090'; g.beginPath(); g.ellipse(10, 9, 9, 5, 0, 0, 7); g.fill(); g.fillStyle = '#f4f8fc'; g.beginPath(); g.ellipse(10, 6, 7, 3, 0, 0, 7); g.fill(); return A3[k] = c; }
    case 'vapor': { const W0 = (o.w || 1) * 16, [c, g] = P(W0, 24); for (let i = 0; i < 6; i++) { const x = (i * 11 + t * 0.3) % W0, y = 20 - ((t * 0.4 + i * 9) % 22); g.fillStyle = `rgba(240,248,255,${0.35 * (y / 20)})`; g.beginPath(); g.arc(x, y, 3 + (i % 3), 0, 7); g.fill(); } return c; }
    case 'cerca': { if (A3[k]) return A3[k]; const W0 = (o.w || 1) * 16, [c, g] = P(W0, 14); g.fillStyle = '#6a4a2a'; g.fillRect(0, 4, W0, 2); g.fillRect(0, 9, W0, 2); for (let x = 0; x < W0; x += 8) g.fillRect(x, 0, 2, 14); g.fillStyle = '#f4f8fc'; for (let x = 0; x < W0; x += 8) g.fillRect(x, 0, 2, 1); return A3[k] = c; }
    case 'bauTesouro': { const aberto = !!(G.flags['tes4_' + o.x + '_' + o.y]); const [c, g] = P(16, 14); g.fillStyle = '#6a4a2a'; g.fillRect(1, 5, 14, 9); g.fillStyle = '#c8a040'; g.fillRect(1, 8, 14, 1); g.fillRect(7, 6, 2, 4); g.fillStyle = aberto ? '#2a1a10' : '#8a6a3a'; g.fillRect(1, aberto ? 1 : 2, 14, aberto ? 3 : 4); if (!aberto && t % 90 < 10) { g.fillStyle = '#fff4c0'; g.fillRect(12, 3, 2, 2); } return c; }
    case 'circulo': { const W0 = (o.w || 1) * 16, H0 = (o.h || 1) * 16, [c, g] = P(W0, H0); g.strokeStyle = 'rgba(200,215,240,0.8)'; g.lineWidth = 2; g.beginPath(); g.ellipse(W0 / 2, H0 / 2, W0 / 2 - 2, H0 / 2 - 2, 0, 0, 7); g.stroke(); g.globalAlpha = 0.3 + Math.sin(t / 30) * 0.1; g.fillStyle = '#c8d8f0'; g.beginPath(); g.ellipse(W0 / 2, H0 / 2, W0 / 2 - 4, H0 / 2 - 4, 0, 0, 7); g.fill(); return c; }
    case 'pedraUivo': { if (A3[k]) return A3[k]; const [c, g] = P(80, 56); g.fillStyle = '#5a6070'; g.beginPath(); g.moveTo(4, 56); g.lineTo(20, 18); g.lineTo(44, 4); g.lineTo(66, 20); g.lineTo(78, 56); g.fill(); g.fillStyle = '#7a8090'; g.beginPath(); g.moveTo(20, 18); g.lineTo(44, 4); g.lineTo(46, 30); g.fill(); g.fillStyle = '#f4f8fc'; g.beginPath(); g.moveTo(32, 10); g.lineTo(44, 4); g.lineTo(56, 12); g.lineTo(44, 10); g.fill(); g.strokeStyle = '#3a4050'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(30 + i * 8, 30); g.lineTo(34 + i * 8, 44); g.stroke(); } return A3[k] = c; }
    case 'totem': { if (A3[k]) return A3[k]; const [c, g] = P(14, 40); g.fillStyle = '#6a4a2a'; g.fillRect(3, 6, 8, 34); g.fillStyle = '#8a8a96'; g.beginPath(); g.moveTo(1, 8); g.lineTo(7, 0); g.lineTo(13, 8); g.fill(); g.fillStyle = '#e8e0d0'; g.fillRect(4, 12, 2, 2); g.fillRect(8, 12, 2, 2); g.fillStyle = '#c84a3a'; g.fillRect(4, 22, 6, 2); return A3[k] = c; }
    case 'fogueiraL': { const [c, g] = P(18, 18); g.fillStyle = '#4a3a2a'; g.fillRect(2, 13, 14, 4); const f = Math.floor(t / 6) % 3; g.fillStyle = '#ff8a30'; g.fillRect(5, 6 + f, 8, 8 - f); g.fillStyle = '#ffe070'; g.fillRect(7, 9, 4, 5); return c; }
    case 'loboGelo': { const kk = k + ((o.x * 7 + o.y) % 3); if (A3[kk]) return A3[kk]; const src = typeof kaarvoArt === 'function' ? null : null; const [c, g] = P(28, 30), v = (o.x * 7 + o.y) % 3;
      g.fillStyle = 'rgba(190,225,245,0.85)'; g.fillRect(4, 10, 20, 20); g.fillStyle = '#7a8a9a'; g.fillRect(8, 14, 12, 12); g.fillRect(6, 8, 8, 8); g.beginPath(); g.moveTo(7, 8); g.lineTo(9, 2); g.lineTo(11, 8); g.fill(); g.beginPath(); g.moveTo(11, 8); g.lineTo(13, 2); g.lineTo(15, 8); g.fill(); g.fillStyle = '#e8f6ff'; g.fillRect(4, 10, 2, 18); g.fillRect(4, 10, 20, 2); if (v === 1) { g.fillStyle = '#5a6a7a'; g.fillRect(16, 20, 8, 3); } return A3[kk] = c; }
    case 'paredeRastro': { const [c, g] = P(32, 22); g.fillStyle = 'rgba(200,230,250,0.9)'; g.fillRect(0, 0, 32, 22); g.fillStyle = '#e8f6ff'; g.fillRect(2, 2, 2, 18); if (G.flags.faro4) { g.fillStyle = '#a87a4a'; for (let i = 0; i < 4; i++) g.fillRect(6 + i * 6, 14 - (i % 2) * 3, 3, 2); } return c; }
    case 'tronoGelo': { if (A3[k]) return A3[k]; const [c, g] = P(64, 52); g.fillStyle = '#c8e8f8'; g.beginPath(); g.moveTo(4, 52); g.lineTo(10, 6); g.lineTo(22, 18); g.lineTo(32, 0); g.lineTo(42, 18); g.lineTo(54, 6); g.lineTo(60, 52); g.fill(); g.fillStyle = '#8ab8d8'; g.fillRect(20, 30, 24, 22); return A3[k] = c; }
  }
  return _dc4n.apply(this, arguments); }; }
{ const _fe4n = furosExtra12; furosExtra12 = function (furo, npcs) { _fe4n(furo, npcs); const d = CID12.d; if (!ehNorte4(d)) return;
  for (const o of d.deco) { if (o.k === 'fogueiraL') furo(o.x * 16 + 8, o.y * 16 + 6, 50, 0.9); if (o.k === 'vapor') furo(o.x * 16 + (o.w || 1) * 8, o.y * 16 + 16, 40, 0.6); } }; }
// a geleira por dentro é sempre meio escura (azul)
{ const _dp4n = depois12; depois12 = function (cx, cy, t, npcs) { const d = CID12.d; if (d && d.tema === 'gelo') { bx.fillStyle = 'rgba(30,60,110,0.22)'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 18; i++) { bx.fillStyle = 'rgba(230,245,255,0.6)'; bx.fillRect((hash(i, 2, 5) + t * 0.1 * (i % 3)) % W, (hash(i, 3, 5) + t * 0.3) % H, 1, 1); } }
  else if (d && d.tema === 'neve') for (let i = 0; i < 30; i++) { bx.fillStyle = 'rgba(255,255,255,0.75)'; bx.fillRect(Math.round((hash(i, 1, 4) + t * (0.2 + (i % 3) * 0.1) + Math.sin(t / 40 + i) * 6) % W), Math.round((hash(i, 6, 4) + t * (0.5 + (i % 4) * 0.15)) % H), 1 + (i % 4 === 0), 1 + (i % 4 === 0)); }
  _dp4n.apply(this, arguments); }; }

// ---------- gente do Norte (o povo-lobo: orelhas e focinho por cima do gerador de gente) ----------
const orelhas4 = (pelo, focinho) => (P, o) => { const c = o.cx, y = o.hcY, side = o.view === 's';
  P.rect(c - 5, y - 10, 3, 5, pelo); P.rect(c + 2, y - 10, 3, 5, pelo); P.p(c - 4, y - 9, '#e8b0a0'); P.p(c + 3, y - 9, '#e8b0a0');
  if (o.view === 'f') { P.rect(c - 2, y + 2, 4, 3, focinho); P.p(c - 1, y + 2, '#1a1a1a'); P.p(c, y + 2, '#1a1a1a'); }
  else if (side) { P.rect(c - 9, y + 1, 4, 3, focinho); P.p(c - 9, y + 1, '#1a1a1a'); } };
Object.assign(HUM13, {
  fazendeiro: { h: 50, skin: '#e0b090', hair: '#8a5a2a', top: '#8a3a2a', bottom: '#4a4a3a', hat: '#c8a060', beard: true, coat: '#6a4a2a' },
  fazendeira: { h: 47, skin: '#d8a078', hair: '#e8c070', hairStyle: 'coque', top: '#4a6a8a', bottom: '#6a4a3a', apron: '#e8dcc0' },
  caioL: { h: 54, skin: '#9a9aa8', hair: '#6a6a78', hairStyle: 'longo', top: '#3a9a4a', bottom: '#4a3a2a', coat: '#6a5a4a', extra: orelhas4('#7a7a88', '#b8b8c4') },
  kaarvoM: { h: 58, skin: '#8a94a8', hair: '#c8d0e0', hairStyle: 'longo', top: '#e8e8f0', bottom: '#3a3a4a', coat: '#6a4a2a', beard: true, extra: orelhas4('#9aa4b8', '#d0d8e8') },
  lobo1: { h: 51, skin: '#8a7a6a', hair: '#5a4a3a', top: '#6a4a2a', bottom: '#3a3a3a', extra: orelhas4('#6a5a4a', '#a8988a') },
  lobo2: { h: 53, skin: '#9a9aa8', hair: '#3a3a44', top: '#5a5a6a', bottom: '#2a2a34', coat: '#7a6a5a', extra: orelhas4('#4a4a54', '#b8b8c4') },
  lobo3: { h: 47, skin: '#a8a0a0', hair: '#e8e0e0', hairStyle: 'longo', top: '#8a4a5a', bottom: '#4a3a3a', extra: orelhas4('#d8d0d0', '#e8e0e0') },
  lobo4: { h: 46, skin: '#8a8a94', hair: '#f0f0f4', hairStyle: 'longo', top: '#4a4a5a', bottom: '#3a3a44', beard: true, extra: orelhas4('#c8c8d0', '#d8d8e0') },
  loboF: { h: 34, skin: '#a8a0a0', hair: '#8a7a6a', top: '#c84a3a', bottom: '#3a3a5a', extra: orelhas4('#8a7a6a', '#c8b8a8') }
});
// patrulhas: o desenho do primeiro inimigo da luta, um pouco menor
{ const _sg4n = sprGente12; sprGente12 = function (n, t) {
  if (n.luta && LUTA4[n.luta]) { const k = LUTA4[n.luta].inimigos[0], I = INIM3[k]; const c = I && I.spr ? I.spr(t, '') : null; if (!c) return null; const r = reduz10(c, Math.min(0.75, 40 / c.height)); if (r) r._esq = c._esq; return r; }
  return _sg4n.apply(this, arguments); }; }

// ---------- PATRULHAS VISÍVEIS: encostar = luta (como na T2). Vencida, some (G.flags.venc4_<id>). ----------
const LUTA4 = {
  lobosP: { nm: 'Lobos Prendidos', inimigos: ['loboP4', 'loboP4', 'loboP4'], bioma: 'clareira', seed: 4201 },
  lobosP2: { nm: 'Lobos Prendidos', inimigos: ['loboP4', 'loboP4', 'batedor4'], bioma: 'clareira', seed: 4202 },
  urso: { nm: 'Urso de Geada', inimigos: ['ursoG4', 'loboP4'], bioma: 'bosque', seed: 4203 },
  batedores: { nm: 'Batedores Parados', inimigos: ['batedor4', 'batedor4', 'loboP4'], bioma: 'clareira', seed: 4204 },
  lobosP3: { nm: 'Lobos Prendidos', inimigos: ['loboP4', 'loboP4', 'loboP4', 'loboP4'], bioma: 'pedreira', seed: 4211, gelo: true },
  batedores2: { nm: 'Batedores Parados', inimigos: ['batedor4', 'batedor4', 'ursoG4'], bioma: 'pedreira', seed: 4212, gelo: true },
  urso2: { nm: 'Urso de Geada', inimigos: ['ursoG4', 'ursoG4'], bioma: 'pedreira', seed: 4213, gelo: true }
};
{ const _np4n = npcs12; npcs12 = function (d) { const L = _np4n.apply(this, arguments); return L.filter(n => !n.luta || !G.flags['venc4_' + n.id]); }; }
{ const _dp4p = depois12; depois12 = function (cx, cy, t, npcs) {
  _dp4p.apply(this, arguments); const d = CID12.d; if (!d) return;
  for (const n of npcs) { if (!n.luta) continue; if (!n._sd) { n._sd = { x: 0, y: 0, w: 3, h: 3, ks: ['luta:' + n.id], nome: (LUTA4[n.luta] || {}).nm || 'Patrulha' }; d.saidas.push(n._sd); }
    if (n.some || G.flags['venc4_' + n.id]) { n._sd.x = -99; continue; } n._sd.x = Math.floor(n.px / 16) - 1; n._sd.y = Math.floor((n.py - 2) / 16) - 1;
    const sx = n.px - cx, sy = n.py - cy; if (sx > 0 && sx < W && sy > 0 && sy < H && Math.floor(t / 20) % 2) { bx.fillStyle = '#ff5a4a'; bx.fillRect(sx - 1, sy - 46, 3, 5); bx.fillRect(sx - 1, sy - 39, 3, 2); } }
  // tira as patrulhas de mapas que não estão na tela (o _sd fica no mapa antigo, mas longe)
}; }
{ const _c12 = cidade12; cidade12 = async function (grupo, ops) { for (const nm of GRUPO12[grupo] || []) { const D = CIDADES12[nm]; if (D) D.saidas = D.saidas.filter(s => !(s.ks && String(s.ks[0]).startsWith('luta:'))); } return _c12.apply(this, arguments); }; }
async function lutaPatrulha4(id) {
  const d = Object.values(CIDADES12).find(D => (D.npcs || []).some(n => n.id === id)), n = d && d.npcs.find(q => q.id === id), L = n && LUTA4[n.luta]; if (!L) return;
  const r = await lutaVila3({ inimigos: L.inimigos.slice(), seed: L.seed + ri5(0, 50), bioma: L.bioma, hora: hora3() % 1440, tensao: 10, gelo4: !!L.gelo, bgPerda: t => bgNeve4(t) });
  if (r === 'win') { G.flags['venc4_' + id] = 1; salvar3(); }
  else { for (const m of G.grupo3) { m.hp = m.mhp; } await say('[Recuamos. Eles continuam lá. — Tentem de novo, ou deem a volta: no Norte, quase sempre tem outro caminho.]', 'sis'); }
}
function bgNeve4(t) { ceu3(t, 'dia'); bx.fillStyle = '#c8d0dc'; for (let x = 0; x < W; x++) { const h = 40 + Math.sin(x / 31) * 14 + Math.sin(x / 9) * 3; bx.fillRect(x, 130 - h, 1, h); } bx.fillStyle = '#e8eef6'; bx.fillRect(0, 130, W, H - 130); for (let i = 0; i < 40; i++) { bx.fillStyle = '#ffffff'; bx.fillRect((hash(i, 1, 4) + t * 0.3) % W, (hash(i, 2, 4) + t * 0.6) % 130, 1, 1); } vinheta3(0.3); }
// o campo das lutas no Norte fica coberto de neve (tingido)
{ const _dh4n = desenhaHud6; desenhaHud6 = function () { if (AR && AR.gelo4) { bx.fillStyle = 'rgba(225,238,252,0.24)'; bx.fillRect(0, 0, W, H); } return _dh4n.apply(this, arguments); }; }
{ const _a4n = arena3; arena3 = function (cfg) { const p = _a4n.apply(this, arguments); if (AR && cfg && (cfg.gelo4 || cfg.neve4)) AR.gelo4 = true; return p; }; }

// ---------- os inimigos do Norte ----------
function loboPArt4(f, s) { const k = 'loboP4' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(40, 30), b = f % 2, L = ramp('#9aa4b4');
  P.ball(20, 18, 13, 7, L); P.ball(31, 12, 6, 5, L); P.rect(35, 13, 5, 3, L[2]); P.p(39, 13, '#1a1a1a'); P.rect(29, 5, 2, 4, L[1]); P.rect(32, 5, 2, 4, L[1]); P.rect(32, 10, 2, 2, '#f0f4ff');
  for (const x of [11, 15, 24, 28]) P.rect(x, 23, 3, 7 - (x % 2 ? b : 0), L[1]); P.rect(5, 14, 4, 2, L[2]); P.rect(3, 12, 3, 2, L[2]);
  for (let i = 0; i < 5; i++) P.p((i * 9 + 4) % 38, (i * 5 + 2) % 12, '#e8f4ff'); return A3[k] = P.outline().canvas(); }
function ursoArt4(f, s) { const k = 'urso4' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(52, 44), b = f % 2, L = ramp('#e0e8f0');
  P.ball(24, 26, 20, 14, L); P.ball(40, 16, 10, 9, L); P.rect(46, 18, 6, 5, L[2]); P.p(51, 18, '#1a1a1a'); P.ball(35, 8, 3, 3, L); P.ball(44, 8, 3, 3, L); P.rect(42, 13, 2, 2, '#1a1a1a');
  for (const x of [8, 16, 28, 36]) P.rect(x, 36, 6, 8 - (x % 16 === 8 ? b : 0), L[1]); for (let i = 0; i < 6; i++) P.rect(6 + i * 6, 16 + (i % 2) * 4, 3, 1, '#a8c8e0'); return A3[k] = P.outline().canvas(); }
function batedorArt4(f, s) { const k = 'bat4' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(28, 46), b = f % 2, A = ramp('#a8c8e0'), M = ramp('#3a4a6a');
  P.rect(9, 34, 4, 12, M[1]); P.rect(15, 34, 4, 12, M[1]); P.ball(14, 26, 8, 10, A, { amb: 0.4 }); P.ball(14, 10, 6, 7, A); P.rect(10, 9, 8, 2, '#1a2a4a'); P.rect(11, 9, 2, 1, '#e8f6ff'); P.rect(15, 9, 2, 1, '#e8f6ff');
  P.rect(13, 0, 2, 4, '#e8f6ff'); P.rect(3, 18, 4, 14, M[2]); P.rect(22, 16 - b, 2, 22, '#c8e8f8'); P.rect(20, 14 - b, 6, 3, '#e8f6ff'); return A3[k] = P.outline().canvas(); }
function norteParadoArt4(f, s) { const k = 'np4' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(56, 70), b = f % 2, A = ramp('#c8e0f0'), M = ramp('#2a3a5a');
  P.rect(18, 50, 7, 20, M[1]); P.rect(31, 50, 7, 20, M[1]); P.ball(28, 38, 16, 16, A, { amb: 0.4 }); P.ball(28, 16, 10, 10, A); P.rect(21, 14, 14, 3, '#0a1428'); P.rect(23, 15, 3, 1, '#ffffff'); P.rect(30, 15, 3, 1, '#ffffff');
  for (let i = 0; i < 5; i++) P.rect(19 + i * 4, 2 + (i % 2) * 3, 3, 8 - (i % 2) * 3, '#e8f6ff'); P.rect(4, 26, 8, 24, M[2]); P.rect(44, 20 - b, 3, 46, '#e8f6ff'); P.rect(41, 18 - b, 9, 4, '#ffffff');
  P.rect(10, 28, 36, 2, '#e8f6ff'); return A3[k] = P.outline().canvas(); }
Object.assign(INIM3, {
  loboP4: { nome: 'Lobo Prendido', prendido4: true, mhp: 6500, atkF: 3800, atkM: 1200, defF: 50, defM: 45, vel: 16, ten: 20, des: 16, ps: 5, ia: 'cao', spr: (t, s) => loboPArt4(Math.floor(t / 12), s), xp: 260 },
  ursoG4: { nome: 'Urso de Geada', mhp: 16000, atkF: 4600, atkM: 1500, defF: 80, defM: 50, vel: 9, ten: 40, des: 8, ps: 3, ia: 'cao', cap: true, spr: (t, s) => ursoArt4(Math.floor(t / 24), s), xp: 520 },
  batedor4: { nome: 'Batedor Parado', mhp: 7000, atkF: 3000, atkM: 3800, defF: 55, defM: 70, vel: 13, ten: 24, des: 14, ps: 4, ia: 'longe', alcance: 4, mago: { cor: '#c8e8f8', sig: 'Geada', sin: 'Silêncio' }, spr: (t, s) => batedorArt4(Math.floor(t / 20), s), xp: 340 },
  norteParado4: { nome: 'O Norte Parado', chefe: true, mhp: 21500, atkF: 2950, atkM: 2800, defF: 80, defM: 80, vel: 12, ten: 90, des: 14, ps: 3, ia: 'cao', mago: { cor: '#e8f6ff', sig: 'Geada', sin: 'Calmaria' }, spr: (t, s) => norteParadoArt4(Math.floor(t / 26), s), xp: 6000 },
  kaarvo4: Object.assign({}, INIM3.kaarvo, { nome: 'Kaarvo, o Lobo do Inverno', mhp: 10000, atkF: 3650, atkM: 1600, defF: 70, defM: 60, xp: 3000 }),
  cacadorP4: { nome: 'O Caçador Parado', chefe: true, prendido4: true, mhp: 10000, atkF: 4300, atkM: 1500, defF: 60, defM: 60, vel: 15, ten: 50, des: 20, ps: 4, ia: 'cao', spr: (t, s) => batedorArt4(Math.floor(t / 16), s), xp: 2500 }
});
Object.assign(RES3, { loboP4: { geada: 50, brasa: -30 }, ursoG4: { geada: 60, brasa: -40 }, batedor4: { geada: 70, brasa: -30, faisca: -20 }, norteParado4: { geada: 90, brasa: -40, faisca: -20 }, kaarvo4: RES3.kaarvo || { geada: 50 }, cacadorP4: { geada: 50 } });
Object.assign(ESC3, { loboP4: 2, ursoG4: 5, batedor4: 3, norteParado4: 12, kaarvo4: ESC3.kaarvo || 8, cacadorP4: 6 });
Object.assign(FRAQ_FIS3, { loboP4: ['mordida'], ursoG4: ['corte'], batedor4: ['mordida'], norteParado4: ['mordida'], kaarvo4: FRAQ_FIS3.kaarvo || ['corte'], cacadorP4: ['corte'] });
Object.assign(XP3, { loboP4: 260, ursoG4: 520, batedor4: 340, norteParado4: 6000, kaarvo4: 3000, cacadorP4: 2500 });
Object.assign(COBRE3, { loboP4: 0, ursoG4: 30, batedor4: 40, norteParado4: 0, kaarvo4: 0, cacadorP4: 0 });
MOVES3.loboP4 = [{ nm: 'Mordida Parada', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, st: ['lento', 1, 40], p: 3 }, { nm: 'Salto sem Ar', alc: [2, 4], reta: true, pow: 0.9, def: { k: 'desvio' }, p: 2, rec: 2 }];
MOVES3.ursoG4 = [{ nm: 'Patada de Geada', alc: [1, 1], pow: 1.2, tipo: 'geada', def: { k: 'anel' }, st: ['caido', 1, 40], p: 3 }, { nm: 'Abraço de Urso', alc: [1, 1], pow: 0.8, def: { k: 'agarrao' }, prende: true, p: 2, rec: 3 }];
MOVES3.batedor4 = [{ nm: 'Lança de Gelo', alc: [1, 2], reta: true, pow: 0.9, def: { k: 'anel' }, p: 3 }, { nm: 'Silêncio Branco', pag: 'Geada + Silêncio', alc: [1, 4], pow: 0.8, largo: true, tipo: 'geada', def: { k: 'desvio' }, st: ['selado', 1, 50], p: 2, rec: 2 }];
MOVES3.norteParado4 = [
  { nm: 'Lança do Inverno', alc: [1, 2], reta: true, pow: 1.1, tipo: 'geada', def: { k: 'anel' }, st: ['lento', 1, 50], p: 3 },
  { nm: 'Vento que Não Sopra', pag: 'Geada + Calmaria', alc: [1, 5], pow: 0.8, largo: true, tipo: 'geada', def: { k: 'desvio' }, st: ['selado', 1, 50], p: 2, rec: 2 },
  { nm: 'Estátua', alc: [1, 3], pow: 0.6, def: { k: 'seq', n: 5 }, st: ['congelado', 1, 60], p: 2, rec: 3 }];
MOVES3.kaarvo4 = (MOVES3.kaarvo || []).map(M => Object.assign({}, M));
MOVES3.cacadorP4 = [{ nm: 'Flecha Parada', alc: [2, 5], pow: 1.0, def: { k: 'desvio' }, p: 3 }, { nm: 'Faca de Gelo', alc: [1, 1], pow: 1.2, def: { k: 'anel' }, st: ['lento', 1, 40], p: 2 }];

// ---------- o Norte Parado: o INVERNO PARADO (a cada 3 rodadas) e as FONTES QUENTES ----------
// Quem está numa casa COLADA numa fonte quente (vapor) não congela. Os outros ficam PARADOS 1 rodada.
{ const _a4f = arena3; arena3 = function (cfg) { const p = _a4f.apply(this, arguments);
  if (AR && cfg && cfg.fontes4) { AR.fontes4 = []; const b0 = AR.u.find(u => u.id === 'bau') || { x: 4, y: Math.floor(ROWS / 2) }; for (const [x, y] of [[b0.x - 2, b0.y - 3], [b0.x - 2, b0.y + 3], [b0.x + 2, b0.y], [b0.x + 4, b0.y - 4], [b0.x + 4, b0.y + 4]]) { const [a, b] = livrePerto3(x, y); AR.fontes4.push([a, b]); AR.m[b][a].t = 'agua'; } AR.inverno4 = 3; }
  return p; }; }
const naFonte4 = u => AR.fontes4 && AR.fontes4.some(([x, y]) => Math.abs(x - u.x) + Math.abs(y - u.y) === 1);
{ const _nr4f = novaRodada; novaRodada = function () {
  const r = _nr4f.apply(this, arguments);
  try { if (AR && AR.fontes4 && AR.u.some(o => o.id === 'norteParado4' && o.hp > 0) && AR.rodada > 1) {
    AR.inverno4--; if (AR.inverno4 === 1) falaArena('O Norte Parado ergue a lança. O ar começa a parar. (Na PRÓXIMA rodada: INVERNO PARADO. Fiquem colados numa FONTE QUENTE.)');
    if (AR.inverno4 <= 0) { AR.inverno4 = 3; let n = 0; for (const u of AR.u) if (u.lado === 'p' && u.hp > 0 && !u.parado4) { if (naFonte4(u)) num(u, 'VAPOR', '#bfeef0'); else { u.st.congelado = Math.max(u.st.congelado || 0, 1); num(u, 'PARADO', '#c8e8f8'); n++; } }
      falaArena('INVERNO PARADO. ' + (n ? n + ' do grupo ficam parados no meio do gesto.' : 'O vapor das fontes segura todo mundo.')); shake(6); } } } catch (e) { }
  return r; }; }
{ const _dh4f = desenhaHud6; desenhaHud6 = function () {
  if (AR && AR.fontes4) for (const [x, y] of AR.fontes4) { const sx = cxu({ x, y }), sy = cyu({ x, y }); for (let i = 0; i < 4; i++) { const yy = sy - 6 - ((AR.tk * 0.4 + i * 7) % 24); bx.fillStyle = `rgba(240,250,255,${0.5 - ((AR.tk * 0.4 + i * 7) % 24) / 50})`; bx.beginPath(); bx.arc(sx + Math.sin(AR.tk / 20 + i) * 4, yy, 3, 0, 7); bx.fill(); } }
  if (AR && AR.fontes4 && AR.inverno4 === 1) { bx.fillStyle = 'rgba(200,230,255,0.10)'; bx.fillRect(0, 0, W, H); }
  return _dh4f.apply(this, arguments); }; }

// ---------- o CAIO (aliado que você controla) ----------
function caioSpr4(t, s) { const H = humano13('caioL'); const c = H.s[Math.floor(t / 30) % 2]; const r = reduz10(c, 0.82); if (r) r._esq = false; return r; }
function caioUnid4() { const bau = (G.grupo3 || []).find(m => m.id === 'bau'), lv = (bau && bau.lv) || 100;
  return novaUnidade({ id: 'caio4', nome: 'Caio', lv, mhp: 9000 + (lv - 100) * 90, mmp: 120, atkF: 210 + (lv - 100) * 2, atkM: 80, defF: 95, defM: 70, vel: 18, ten: 26, des: 22, dom: 0, ps: 5, spr: caioSpr4 }, 'p', 0, 0); }
ARMA3.caio4 = { nm: 'Garras', min: 1, max: 1, forma: 'unico', pow: 1.15 }; PASSOS3.caio4 = 5;
TEC3.caioMord4 = { quem: 'caio4', nm: 'Mordida de Goleiro', ac: 3, pm: 0, rec: 1, alvo: 'ini', alc: [1, 1], d: 'Pula e morde: x1.4 e o alvo CAI. ("Eu defendia, agora eu ataco.")', run: async (u, o) => { await golpe(u, o, 1.4); if (o.hp > 0) aplicarEst3(o, 'caido', 1, 75); } };
TEC3.caioUivo4 = { quem: 'caio4', nm: 'Uivo da Rua', ac: 3, pm: 0, rec: 3, alvo: 'si', d: 'O grupo inteiro ganha GRITO (+20% de dano) por 2 rodadas.', run: async (u) => { for (const o of AR.u) if (o.lado === 'p' && o.hp > 0) aplicarEst3(o, 'grito', 2, 100, true); sfx('crit'); falaArena('Caio: "AUUUUU— ...foi mal, ainda tô aprendendo."'); } };
TEC3.caioFaro4 = { quem: 'caio4', nm: 'Faro', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'Fareja o campo: todos os inimigos ficam LIDOS e MARCADOS (magia +30%).', run: async (u) => { for (const o of AR.u) if (o.lado === 'e' && o.hp > 0) { aplicarEst3(o, 'revelado', 9, 100, true); aplicarEst3(o, 'marcado', 2, 100, true); } falaArena('Caio: "Cheiro de gelo velho. E de medo. Ali, ali e ali."'); } };
{ const _td4c = tecsDe3; tecsDe3 = function (u) { if (u && u.id === 'caio4') return ['caioMord4', 'caioUivo4', 'caioFaro4']; return _td4c.apply(this, arguments); }; }
let PALLY4 = null;
{ const _nr4c = novaRodada; novaRodada = function () {
  try { if (AR && AR.rodada === 0 && PALLY4) { const L = PALLY4; PALLY4 = null; const mid = Math.floor(ROWS / 2); if (L.includes('caio')) { const u = caioUnid4(), [x, y] = livrePerto3(2, mid + 1); u.x = x; u.y = y; AR.u.push(u); } } } catch (e) { console.error(e); }
  return _nr4c.apply(this, arguments); }; }
{ const _a4c2 = arena3; arena3 = function (cfg) { PALLY4 = cfg && cfg.ally4 ? cfg.ally4.slice() : null; const p = _a4c2.apply(this, arguments);
  try { if (AR) { const b = AR.u.find(u => u.id === 'bau') || AR.u.find(u => u.lado === 'p'); for (const u of AR.u) if (u.x < 0 && !u.extra7) { const [x, y] = livrePerto3(Math.max(0, b.x - 1), b.y + 1); u.x = x; u.y = y; } } } catch (e) { }
  return p; }; }

// ---------- a ARTE DOS CINCO (folhas do usuário, t4_arte_amigos.js: am_<nome>_frente/costas/lado/arena/rosto) ----------
// Andando: quadros 1..n da direção; parado: quadro 0. O lado olha para a DIREITA. Os retratos mudam com o texto.
const AM4 = { caioL: 'caio', dudaA: 'duda', betoA: 'beto', rafaA: 'rafa', nandoA: 'nando' };
// ALTURAS DOS CINCO (pedido: "o Caio ficou minúsculo; o único pequeno deve ser o anão, o maior o elfo"): as folhas vieram
// em ~36 px; cada um é ampliado para a altura certa em cada lugar (cena: o baú de gente tem ~53 e a Lume ~60; mapa: gente ~32;
// luta: a Lume ~60). Nando (elfo) o mais alto; Caio (lobo) alto; Rafa e Beto da altura do baú; Duda (anão) baixinho.
const ALT_AM4 = { cena: { nando: 64, caio: 58, rafa: 55, beto: 55, duda: 38 }, mapa: { nando: 38, caio: 35, rafa: 33, beto: 33, duda: 23 }, arena: { nando: 66, caio: 60, rafa: 57, beto: 57, duda: 40 } };
function escAm4(nome, onde, c) {
  if (!c) return c; const ref = iaq('am_' + nome + (onde === 'arena' ? '_arena' : '_frente'), 0), alvo = (ALT_AM4[onde] || {})[nome]; if (!ref || !alvo) return c;
  const f = alvo / ref.height, k = '_esc4' + onde; if (c[k]) return c[k];
  const r = mk(Math.max(1, Math.round(c.width * f)), Math.max(1, Math.round(c.height * f))), x = r.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, r.width, r.height); r._esq = c._esq; return c[k] = r;
}
function amSpr4(nome, dir, mov, t) { return escAm4(nome, 'mapa', amSpr4b(nome, dir, mov, t)); }
function amSpr4b(nome, dir, mov, t) {
  const v = dir[1] < 0 && !dir[0] ? 'costas' : dir[1] > 0 && !dir[0] ? 'frente' : 'lado', L = IA3['am_' + nome + '_' + v]; if (!L || !L.length) return null;
  const c = mov && L.length > 1 ? L[1 + Math.floor(t / 9) % (L.length - 1)] : L[0]; return c;
}
{ const _sg4a = sprGente12; sprGente12 = function (n, t) { const nm = AM4[n.p]; if (nm && IA3['am_' + nm + '_frente']) { const c = amSpr4(nm, n.dir, n.mov, t); if (c) return c; } return _sg4a.apply(this, arguments); }; }
const atAm4 = (nome, x, y) => ({ x, y, img: t => (IA3['am_' + nome + '_frente'] ? escAm4(nome, 'cena', iaq('am_' + nome + '_frente', 0)) : null) });
function rostoAm4(nome, txt) { const L = IA3['am_' + nome + '_rosto']; if (!L || !L.length) return null; const s = String(txt || '');
  let i = 0; if (/haha|kkk|rindo|rir|piada|É TU|brincadeira/i.test(s)) i = 1; else if (/!|MANO|não, não/i.test(s)) i = 2; else if (/chor|morreu|enterro|saudade|medo/i.test(s)) i = Math.min(L.length - 1, 5); return L[Math.min(i, L.length - 1)]; }
let FALA_AM4 = '';
{ const _sayA = say; say = function (text, who, opt) { if (who === 'caio') FALA_AM4 = text; return _sayA.apply(this, arguments); }; }
WHO.caio.portrait = () => ((G.flags.c4s || 0) >= 5 ? (rostoAm4('caio', FALA_AM4) || rosto4('caioL')) : rosto4('caio_t'));
// nas cenas e na luta, o Caio com a arte nova
caioSpr4 = function (t, s) { const L = IA3.am_caio_arena; if (L && L.length) return escAm4('caio', 'arena', L[Math.floor(t / 30) % 2]); const H = humano13('caioL'); const c = H.s[Math.floor(t / 30) % 2]; const r = reduz10(c, 0.82); if (r) r._esq = false; return r; };
