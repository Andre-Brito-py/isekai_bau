// ================= TEMPORADA 3: COMBATE TÁTICO EM GRADE + O BAÚ DOMADOR (v0.2) =================
// Bíblia (IDEIA DO USUÁRIO PARA A T3: COMBATE TÁTICO EM GRADE + O BAÚ DOMADOR) + pedido do usuário na v0.2:
//  "a câmera tem que ser bem mais distante": casas de 16 px, personagens em meia escala, grade que ocupa a tela larga
//  (até 24x10), MAIS inimigos por luta (o baú agora é poderoso e famoso) e espaço para as invocações.
//  "cenários bem elaborados, com relevos, biomas responsivos, animação de movimento no ambiente":
//   RELEVO: cada casa tem altura 0-2 (degraus com paredão). Subir 1 degrau custa +1 passo; 2 de diferença não dá.
//     De cima bate +15% (ALTO), de baixo -10%. Empurrado de um degrau leva dano de QUEDA.
//   BIOMA GERADO (clareira): capim, terra, riacho, árvores, pedras, morrinhos. Sempre há caminho entre os dois lados.
//   RESPONSIVO: o fogo ESPALHA no capim e nas árvores a cada rodada; geada congela água (gelo andável) e apaga fogo;
//     brasa derrete gelo; faísca corre pela água; seiva faz o capim queimado rebrotar; andar no capim levanta folhas;
//     cair na água espirra e molha.
//   MOVIMENTO: capim balança com rajadas de vento, árvores balançam e soltam folhas, água brilha e faz ondinhas,
//     sombras de nuvem passam pela arena, borboletas e pólen, fumaça e brasas no queimado.
//  Mecânicas: AÇÃO (6) + PASSOS; linha do tempo; TRAVAR; DIREÇÃO (costas x1.3, lado x1.12); EMPURRAR; círculos p/m/g;
//  ANEL de defesa (perfeito x0.3, bom x0.5); ENGOLIR (<=40%, capturável) e SOLTAR (age logo depois do baú).
const CEL = 16, HZ = 6;
let COLS = 20, ROWS = 10, GX = 40, GY = 40;
const ELEM3 = {
  brasa: { nm: 'Brasa', c: '#ff8a40', f: 1.0 }, geada: { nm: 'Geada', c: '#8fe3ff', f: 0.9 },
  faisca: { nm: 'Faísca', c: '#ffe066', f: 0.95 }, seiva: { nm: 'Seiva', c: '#8aff9a', f: 0, cura: 0.22 }
};
const TAM3 = { p: { nm: 'pequeno', pm: 5, pow: 1.25 }, m: { nm: 'médio', pm: 9, pow: 1.0 }, g: { nm: 'grande', pm: 14, pow: 0.85 } };
let AR = null;
const ad = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const dentro = (x, y) => x >= 0 && y >= 0 && x < COLS && y < ROWS;
function cel3(x, y) { return AR.m[y][x]; }
function alt3(x, y) { return dentro(x, y) ? AR.m[y][x].h : 0; }
function terreno(x, y) { return AR.m[y][x].t; }
// posição na tela: centro da casa (x) e "chão" da casa (y), contando a altura
const cx3 = (x) => GX + x * CEL + CEL / 2;
const pyc = (x, y) => GY + y * CEL + CEL - 3 - alt3(x, y) * HZ;
const cxu = u => cx3(u.x), cyu = u => pyc(u.x, u.y);
function unidadeEm(x, y) { return AR.u.find(u => u.hp > 0 && u.x === x && u.y === y); }
function andavel(x, y) { if (!dentro(x, y)) return false; const t = terreno(x, y); return t !== 'pedra' && t !== 'agua' && t !== 'arvore'; }
function passo3(x1, y1, x2, y2) { const d = alt3(x2, y2) - alt3(x1, y1); if (Math.abs(d) >= 2) return -1; return d > 0 ? 2 : 1; }
function inimigosDe(u) { return AR.u.filter(o => o.hp > 0 && o.lado !== u.lado); }
function vizinhos(x, y) { return [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [x + a, y + b]).filter(([a, b]) => dentro(a, b)); }
function corpo3(a, b) { return ad(a, b) === 1 && Math.abs(alt3(a.x, a.y) - alt3(b.x, b.y)) <= 1; }
function travados(u, x, y) { return inimigosDe(u).filter(o => corpo3(o, { x, y })).length; }
function alcance(u) {
  const D = {}, k = (x, y) => x + ',' + y, Q = [[u.x, u.y, 0]]; D[k(u.x, u.y)] = { c: 0, p: null };
  while (Q.length) {
    Q.sort((a, b) => a[2] - b[2]); const [x, y, c] = Q.shift();
    const sai = (x === u.x && y === u.y && u.escapou) ? 0 : travados(u, x, y);
    for (const [a, b] of vizinhos(x, y)) {
      if (!andavel(a, b) || unidadeEm(a, b)) continue;
      const pc = passo3(x, y, a, b); if (pc < 0) continue;
      const nc = c + pc + sai; if (nc > u.ps) continue;
      if (!D[k(a, b)] || D[k(a, b)].c > nc) { D[k(a, b)] = { c: nc, p: [x, y] }; Q.push([a, b, nc]); }
    }
  }
  return D;
}
function caminho(D, x, y) { const L = []; let n = [x, y]; while (n) { L.unshift(n); const d = D[n[0] + ',' + n[1]]; n = d && d.p; } return L; }

// ---------- sprites em meia escala (moda de cada bloco 2x2: preserva o contorno do pixel art) ----------
const MEIA = new WeakMap();
function meia(c) {
  if (!c) return c; let m = MEIA.get(c); if (m) return m;
  const w = Math.ceil(c.width / 2), h = Math.ceil(c.height / 2), src = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  m = mk(w, h); const x = m.getContext('2d'), id = x.createImageData(w, h), d = id.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const cs = []; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const X = i * 2 + a, Y = j * 2 + b; if (X >= c.width || Y >= c.height) continue; const o = (Y * c.width + X) * 4; if (src[o + 3] > 100) cs.push([src[o], src[o + 1], src[o + 2]]); }
    if (cs.length < 2) continue;
    let best = cs[0], bn = 0; for (const a of cs) { const n = cs.filter(b => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 40).length - (a[0] + a[1] + a[2]) / 2000; if (n > bn) { bn = n; best = a; } }
    const o = (j * w + i) * 4; d[o] = best[0]; d[o + 1] = best[1]; d[o + 2] = best[2]; d[o + 3] = 255;
  }
  x.putImageData(id, 0, 0); MEIA.set(c, m); return m;
}

// ---------- o bioma ----------
function ruido3(x, y, s, esc) { const f = (a, b) => (hash(a, b, s) % 1000) / 1000; const X = x / esc, Y = y / esc, x0 = Math.floor(X), y0 = Math.floor(Y), fx = X - x0, fy = Y - y0, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  return (f(x0, y0) * (1 - sx) + f(x0 + 1, y0) * sx) * (1 - sy) + (f(x0, y0 + 1) * (1 - sx) + f(x0 + 1, y0 + 1) * sx) * sy; }
function gerarBioma3(bioma, seed) {
  for (let tent = 0; tent < 40; tent++) {
    const s = seed + tent * 101, m = [];
    for (let y = 0; y < ROWS; y++) { m.push([]); for (let x = 0; x < COLS; x++) {
      const n = ruido3(x, y, s, 5) * 0.7 + ruido3(x, y, s + 7, 2.5) * 0.3, r = ruido3(x, y, s + 3, 4), v = hash(x, y, s) % 100;
      let h = n > 0.64 ? 2 : n > 0.5 ? 1 : 0, t = 'grama';
      // riacho serpenteando no meio
      const rio = Math.abs(y - (ROWS / 2 + Math.sin(x / 3 + s) * 2.2 + (ruido3(x, 0, s + 9, 3) - 0.5) * 3));
      if (bioma === 'clareira' && rio < 0.9 && x > 4 && x < COLS - 5) { t = 'agua'; h = 0; }
      else if (r > 0.68 && h === 0) t = 'terra';
      else if (v < 7) t = 'arvore'; else if (v < 10) t = 'pedra';
      m[y].push({ t, h, v: hash(x, y, s + 1) % 4, flor: v > 92 });
    } }
    AR.m = m;
    // lados de entrada livres e planos o bastante
    const lim = (x0, x1) => { for (let y = 1; y < ROWS - 1; y++) for (let x = x0; x <= x1; x++) { const c = m[y][x]; if (c.t !== 'grama' && c.t !== 'terra') c.t = 'grama'; c.h = Math.min(c.h, 1); } };
    lim(0, 3); lim(COLS - 4, COLS - 1);
    // pontes de gelo: nada (a água é para ser usada); mas tem que existir caminho por terra
    const ok = caminhoExiste3(1, Math.floor(ROWS / 2), COLS - 2, Math.floor(ROWS / 2));
    if (ok) return;
  }
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { AR.m[y][x].t = 'grama'; AR.m[y][x].h = 0; }
}
function caminhoExiste3(x0, y0, x1, y1) {
  const vis = new Set([x0 + ',' + y0]), Q = [[x0, y0]];
  while (Q.length) { const [x, y] = Q.shift(); if (x === x1 && y === y1) return true; for (const [a, b] of vizinhos(x, y)) { const k = a + ',' + b; if (vis.has(k) || !andavel(a, b) || passo3(x, y, a, b) < 0) continue; vis.add(k); Q.push([a, b]); } }
  return false;
}
// ---------- tiles (16 px) ----------
const T3C = {};
function tileTopo(t, v, f) {
  const k = t + v + (t === 'agua' || t === 'fogo' ? '_' + f : ''); if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, CEL);
  const base = (hex, j = 0.025) => { const R = ramp(hex); for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(R, 0.52 + ((hash(x, y, v + 9) % 9) - 4) * j - y * 0.004, x, y)); return R; };
  if (t === 'grama' || t === 'arvore' || t === 'pedra') { const R = base('#5a9a4a'); for (let i = 0; i < 5; i++) { const x = 1 + hash(i, v, 3) % 14, y = 2 + hash(i, v, 5) % 12; P.p(x, y, R[4]); P.p(x, y + 1, R[2]); } }
  else if (t === 'terra') { const R = base('#9a7a52', 0.035); for (let i = 0; i < 4; i++) P.p(hash(i, v, 11) % 16, hash(i, v, 12) % 16, R[1]); for (let i = 0; i < 2; i++) P.p(hash(i, v, 13) % 16, hash(i, v, 14) % 16, '#c8b898'); }
  else if (t === 'queimada') { base('#4a3a32', 0.04); for (let i = 0; i < 4; i++) P.p(1 + hash(i, v, 8) % 14, 1 + hash(i, v, 9) % 14, i % 2 ? '#1a1418' : '#8a5040'); }
  else if (t === 'agua') { const R = ramp('#2f6aa8'); for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) { const w = Math.sin((x + y * 0.7) / 2.6 + f * 0.8 + v); P.p(x, y, P.tone(R, 0.44 + w * 0.07 - y * 0.003, x, y)); } for (let i = 0; i < 2; i++) P.rect((hash(i, v, 4) % 10) + ((f + i * 3) % 5), 3 + i * 7, 3, 1, '#b0e0ff'); }
  else if (t === 'gelo') { base('#a8d8ec', 0.02); P.line(2, 12, 8, 6, '#eefaff'); P.line(8, 6, 13, 9, '#eefaff'); P.line(5, 2, 9, 13, '#78b0d0'); }
  else if (t === 'fogo') { base('#3a2a24', 0.05); for (let i = 0; i < 5; i++) { const x = 1 + i * 3, h = 4 + ((f + i * 3) % 4) * 2; for (let y = 0; y < h; y++) P.p(x + (y % 2), CEL - 2 - y, y < 2 ? '#fff0a0' : y < h / 2 ? '#ffb040' : '#e85a28'); } }
  return T3C[k] = P.canvas();
}
function tileParede(h, t) { // paredão de terra com camadas
  const k = 'par' + h + t; if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, h * HZ), R = ramp(t === 'agua' ? '#3a5a6a' : '#7a5a3a');
  for (let y = 0; y < h * HZ; y++) for (let x = 0; x < CEL; x++) P.p(x, y, P.tone(R, 0.42 - y * 0.02 + ((hash(x, y, 4) % 5) - 2) * 0.02 + (y % HZ === 0 ? 0.08 : 0), x, y));
  for (let x = 0; x < CEL; x++) P.p(x, 0, t === 'grama' || t === 'arvore' || t === 'pedra' ? '#3f7a34' : R[3]);
  return T3C[k] = P.canvas();
}
function pedraArt(v) { return memo3('ped' + v, () => { const P = new Pix(14, 12), R = ramp(['#8a8490', '#7a7a84', '#948a80', '#80888a'][v]); P.ball(7, 7, 6, 5, R, { amb: 0.35 }); P.p(5, 4, R[4]); return P.outline().canvas(); }); }
function arvoreArena3(x, y, t, i, queimando) {
  const sw = Math.sin(t / 45 + i) * 0.8 + Math.sin(t / 90) * 0.6;
  bx.fillStyle = '#4a3424'; bx.fillRect(x - 1, y - 9, 3, 9);
  const C = queimando ? ['#4a3020', '#6a4020', '#8a5020'] : ['#245a30', '#2f6a38', '#4a8a46'];
  for (let k = 0; k < 3; k++) { bx.fillStyle = C[k]; bx.beginPath(); bx.ellipse(Math.round(x + sw * (k + 1) * 0.5), y - 12 - k * 4, 8 - k * 2, 6 - k, 0, 0, 7); bx.fill(); }
  bx.fillStyle = queimando ? '#ffb040' : '#6aa858'; bx.fillRect(Math.round(x - 3 + sw), y - 22, 2, 1);
  if (!queimando && hash(i, Math.floor(t / 200), 3) % 7 === 0 && t % 200 === i % 200) poeira3(x, y - 14, 1, '#6aa858', { g: 0.01, v: 0.5, life: 90 });
  if (queimando && t % 6 === 0) poeira3(x + rand(-4, 4), y - 16, 1, '#ffb040', { g: -0.04, v: 0.3, life: 30 });
}

// ---------- ALCANCE E FORMA DOS ATAQUES (pedido do usuário: "distância de ataque, largura... uma mecânica de range") ----------
// min/max = distância (em casas, contando reto); reta = só em linha; forma: 'unico' (um alvo), 'perfura' (todos na linha
// até o máximo), 'largo' (o alvo e as duas casas do lado, uma varredura). visao = árvore e pedra no caminho bloqueiam.
// ALTURA: de cima, ataques à distância ganham +1 de alcance. Magias de círculo: alcance 5 (de cima, 6).
const ARMA3 = {
  bau: { nm: 'Mordida', min: 1, max: 1, forma: 'unico', pow: 1 },
  rita: { nm: 'Estocada', min: 1, max: 2, reta: true, forma: 'perfura', pow: 0.95 },
  lume: { nm: 'Lampejo', min: 2, max: 4, forma: 'unico', pow: 0.8, mag: true, visao: true },
  tiago: { nm: 'Varredura', min: 1, max: 1, forma: 'largo', pow: 0.85 },
  cao: { nm: 'Mordida', min: 1, max: 1, forma: 'unico', pow: 0.9 },
  cacador: { nm: 'Facão', min: 1, max: 1, forma: 'largo', pow: 0.85 },
  besteiro: { nm: 'Virote', min: 2, max: 5, forma: 'unico', pow: 0.9, visao: true }
};
function armaDe(u) { return ARMA3[u.id] || ARMA3.bau; }
function temVisao3(a, b) { // linha reta (Bresenham) sem árvore/pedra no meio
  let x0 = a.x, y0 = a.y; const x1 = b.x, y1 = b.y, dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let er = dx - dy;
  for (;;) { if (x0 === x1 && y0 === y1) return true; const e2 = er * 2; if (e2 > -dy) { er -= dy; x0 += sx; } if (e2 < dx) { er += dx; y0 += sy; } if (x0 === x1 && y0 === y1) return true; const t = terreno(x0, y0); if (t === 'arvore' || t === 'pedra') return false; if (alt3(x0, y0) >= 2 && alt3(a.x, a.y) < 2 && alt3(x1, y1) < 2) return false; }
}
function alcanceMax3(u, arma, alvo) { return arma.max + (arma.max > 1 && alvo && alt3(u.x, u.y) > alt3(alvo.x, alvo.y) ? 1 : 0); }
function podeAtingir3(u, x, y, arma = armaDe(u)) {
  const d = ad(u, { x, y }); if (d < arma.min || d > alcanceMax3(u, arma, { x, y })) return false;
  if (arma.reta && u.x !== x && u.y !== y) return false;
  if (d === 1 && Math.abs(alt3(u.x, u.y) - alt3(x, y)) > 1) return false;
  if (arma.visao && d > 1 && !temVisao3(u, { x, y })) return false;
  return true;
}
function areaAtaque3(u, x, y, arma = armaDe(u)) {
  const dx = Math.sign(x - u.x), dy = Math.sign(y - u.y);
  if (arma.forma === 'perfura') { const L = []; for (let i = 1; i <= alcanceMax3(u, arma, { x, y }); i++) { const a = u.x + dx * i, b = u.y + dy * i; if (!dentro(a, b) || ['arvore', 'pedra'].includes(terreno(a, b))) break; L.push([a, b]); } return L; }
  if (arma.forma === 'largo') { const L = [[x, y]]; if (dx) L.push([x, y - 1], [x, y + 1]); else L.push([x - 1, y], [x + 1, y]); return L.filter(([a, b]) => dentro(a, b)); }
  return [[x, y]];
}
async function ataque3(a, x, y, powX = 1) {
  const arma = armaDe(a), casas = areaAtaque3(a, x, y, arma), alvos = casas.map(([i, j]) => unidadeEm(i, j)).filter(o => o && o.lado !== a.lado);
  a.dir = [Math.sign(x - a.x), Math.sign(y - a.y)];
  if (ad(a, { x, y }) > 1) { a.st.atk = 12; a.anim.dx = -a.dir[0] * 2; sfx('swing'); AR.fx.push({ k: 'proj', a: { x: cxu(a), y: cyu(a) - 10 }, b: { x: cx3(x), y: pyc(x, y) - 8 }, t: 0, c: arma.mag ? '#fff0a0' : '#c8c0b0' }); await wait(10); a.anim.dx = 0; }
  if (arma.forma !== 'unico') AR.fx.push({ k: 'area', casas, t: 0 });
  for (const d of alvos) if (d.hp > 0) await golpe(a, d, arma.pow * powX, arma.mag, ad(a, d) > 1);
}
// ---------- montar a luta ----------
function novaUnidade(base, lado, x, y) {
  return Object.assign({ lado, x, y, dir: lado === 'p' ? [1, 0] : [-1, 0], hp: base.mhp, mp: base.mmp || 0, ap: 6, apMax: 6, ps: base.ps || 3, psMax: base.ps || 3, st: {}, anim: { dx: 0, dy: 0, sq: 0, hit: 0, flash: 0 } }, base);
}
const INIM3 = {
  cacador: { nome: 'Caçador de Dobras', mhp: 580, atkF: 66, efeito: ['quebrado', 2, 40], atkM: 20, defF: 34, defM: 26, vel: 11, ten: 10, des: 10, ps: 4, ia: 'cacador', alcance: 4, spr: (t, s) => cacadorArt(Math.floor(t / 20), s), xp: 40 },
  besteiro: { nome: 'Besteiro', mhp: 380, atkF: 62, efeito: ['enraizado', 1, 45], atkM: 10, defF: 22, defM: 22, vel: 12, ten: 6, des: 16, ps: 4, ia: 'longe', spr: (t, s) => besteiroArt(Math.floor(t / 20), s), xp: 35 },
  cao: { nome: 'Cão de Faro', mhp: 320, atkF: 52, efeito: ['fraco', 2, 35], atkM: 10, defF: 22, defM: 18, vel: 15, ten: 6, des: 14, ps: 6, ia: 'cao', cap: true, spr: (t, s) => caoFaroArt(Math.floor(t / 10), s), xp: 25 }
};
function tamanhoArena3() { COLS = clamp(Math.floor((W - 12) / CEL), 13, 24); ROWS = 10; GX = Math.floor((W - COLS * CEL) / 2); GY = 40; }
function arena3(cfg) {
  return new Promise(res => {
    tamanhoArena3();
    AR = { m: null, u: [], vez: null, fila: [], rodada: 0, cur: { x: 2, y: 4 }, modo: null, msg: [], res, fx: [], hitstop: 0, tut: cfg.tut, tk: 0, capturados: [], fogo: {} };
    gerarBioma3(cfg.bioma || 'clareira', cfg.seed || 7);
    const ps = cfg.party || partyPadrao3(), mid = Math.floor(ROWS / 2);
    const posP = [[2, mid], [1, mid - 2], [1, mid + 2], [2, mid + 3]];
    ps.forEach((m, i) => { const sp = (typeof SPR_EXTRA3 !== 'undefined' && SPR_EXTRA3[m.id]) ? SPR_EXTRA3[m.id] : m.id === 'bau' ? sprBau3 : m.id === 'lume' ? sprLume3 : m.id === 'tiago' ? sprTiago3 : m.id === 'filhote' ? sprFilhote3 : m.id === 'brann' ? sprBrann3 : sprRita3; const [x, y] = livrePerto3(posP[i][0], posP[i][1]); AR.u.push(novaUnidade(Object.assign({}, m, { spr: sp }), 'p', x, y)); });
    // inimigos: espalhados no lado direito, em leque
    cfg.inimigos.forEach((id, i) => { const b = INIM3[id]; const col = COLS - 3 - (i % 3) - (id === 'cacador' ? 1 : 0), row = clamp(mid + Math.round((i - (cfg.inimigos.length - 1) / 2) * 1.6), 0, ROWS - 1); const [x, y] = livrePerto3(col, row); AR.u.push(novaUnidade(Object.assign({ id }, b), 'e', x, y)); });
    V.scene = 'arena'; novaRodada();
  });
}
// quem luta: o baú e os dois primeiros da formação (sem o filhote), e o filhote sempre junto se já nasceu
function partyPadrao3() { const L = G.grupo3.filter(m => m.id !== 'filhote').slice(0, 3), f = G.grupo3.find(m => m.id === 'filhote'); return f ? [...L, f] : L; }
function livrePerto3(x, y) { for (let r = 0; r < 8; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const a = x + dx, b = y + dy; if (andavel(a, b) && !unidadeEm(a, b)) return [a, b]; } return [x, y]; }
function novaRodada() {
  AR.rodada++;
  if (AR.rodada > 1) espalharFogo3();
  AR.fila = AR.u.filter(u => u.hp > 0).sort((a, b) => b.vel - a.vel || (a.lado === 'p' ? -1 : 1));
  const inv = AR.fila.filter(u => u.invocada); for (const c of inv) { AR.fila.splice(AR.fila.indexOf(c), 1); const i = AR.fila.findIndex(u => u.id === 'bau'); AR.fila.splice(i + 1, 0, c); }
  proximaVez();
}
// BIOMA RESPONSIVO: o fogo espalha no capim e nas árvores; depois de 2 rodadas vira chão queimado (fumaça)
function espalharFogo3() {
  const novos = [];
  for (const k in AR.fogo) {
    const [x, y] = k.split(',').map(Number);
    if (AR.rodada >= AR.fogo[k]) { const c = cel3(x, y); c.t = 'queimada'; c.fogoArv = false; delete AR.fogo[k]; continue; }
    for (const [a, b] of vizinhos(x, y)) { const c = cel3(a, b); if (AR.fogo[a + ',' + b]) continue; if ((c.t === 'grama' && Math.random() < 0.3) || (c.t === 'arvore' && Math.random() < 0.5)) novos.push([a, b]); }
  }
  for (const [a, b] of novos) acender3(a, b);
  if (novos.length) falaArena('O fogo se espalha pelo capim!');
}
function acender3(x, y) { const c = cel3(x, y), k = x + ',' + y; if (AR.fogo[k]) return; if (c.t === 'arvore') c.fogoArv = true; else c.t = 'fogo'; AR.fogo[k] = AR.rodada + 2; }
async function proximaVez() {
  if (checarFim()) return;
  while (AR.fila.length && AR.fila[0].hp <= 0) AR.fila.shift();
  if (!AR.fila.length) return novaRodada();
  const u = AR.vez = AR.fila.shift(); u.ap = u.apMax; u.ps = u.psMax; u.escapou = false; u.st.guarda = 0;
  if (terreno(u.x, u.y) === 'fogo') { const d = Math.round(u.mhp * 0.08); dano(u, d, '#ff8a40', { tag: 'QUEIMA' }); await wait(20); if (u.hp <= 0) return proximaVez(); }
  if (u.st.atordoado) { u.st.atordoado = 0; falaArena(u.nome + ' está tonto e perde a vez.'); await wait(40); return proximaVez(); }
  AR.cur = { x: u.x, y: u.y };
  if (u.lado === 'e') { await wait(14); await iaTurno(u); return proximaVez(); }
  AR.modo = 'menu';
  if (AR.tut) await tutorial3(u);
  menuVez(u);
}
function checarFim() {
  const ini = AR.u.filter(u => u.lado === 'e' && u.hp > 0).length, ali = AR.u.filter(u => u.lado === 'p' && !u.invocada && u.hp > 0).length;
  if (!ini || !ali) { if (AR.fimFeito) return true; AR.fimFeito = true; const r = AR.res; setTimeout(() => r(ini ? 'lose' : 'win'), 900); falaArena(ini ? 'O grupo caiu.' : 'Vitória!'); return true; }
  return false;
}
function falaArena(s) { AR.msg.push({ s, t: Math.min(420, 150 + Math.max(0, String(s).length - 50) * 3) }); if (AR.msg.length > 3) AR.msg.shift(); }

// ---------- a vez do jogador ----------
// o menu fica do lado oposto ao personagem (coordenadas das janelas: 240 centralizado)
function mx3(u) { const OX = OXW(); return cxu(u) < W / 2 ? W - OX - 124 : -OX + 4; } // lado oposto ao personagem; ao escolher a casa o menu some
async function menuVez(u) {
  if (AR.fimFeito) return;
  const itens = [];
  itens.push({ k: 'andar', label: 'Andar', right: u.ps + ' passos', disabled: u.ps <= 0, d: 'Casa azul. Subir degrau custa +1 passo. Sair de perto de inimigo custa +1 por inimigo (TRAVAR).' });
  { const A = armaDe(u), alc = A.min === A.max ? 'alcance ' + A.max : 'alcance ' + A.min + '-' + A.max, fo = { unico: 'um alvo', perfura: 'atravessa a linha', largo: 'varre 3 casas' }[A.forma];
    itens.push({ k: 'golpe', label: A.nm, right: '3 AÇ', disabled: u.ap < 3, d: A.nm + ': ' + alc + (A.reta ? ' (só reto)' : '') + ', ' + fo + (A.visao ? ', precisa de linha de visão' : '') + '. Costas +30%, lado +12%, de cima +15% (e +1 de alcance).' }); }
  if (!u.invocada) itens.push({ k: 'magia', label: 'Círculo', right: 'PM', disabled: u.ap < 4 || u.mp < 5, d: 'Círculo de área (Brasa, Geada, Faísca, Seiva) p/m/g. Muda o terreno.' });
  if (u.id === 'bau') {
    itens.push({ k: 'engolir', label: 'Engolir', right: '4 AÇ', disabled: u.ap < 4, d: 'Engole inimigo vizinho FRACO (40% ou menos, capturável).' });
    itens.push({ k: 'soltar', label: 'Soltar', right: '3 AÇ', disabled: u.ap < 3 || !podeSoltar3(), d: 'Solta uma criatura a até 2 casas (em campo ' + emCampo3().length + '/' + controle3(u) + '; prontas ' + criaturasLivres3().length + '). Ela age logo depois do baú e tem golpes próprios.' });
    itens.push({ k: 'guardar', label: 'Guardar', right: '2 AÇ', disabled: u.ap < 2, d: 'Aliado vizinho leva metade do dano até a próxima vez do baú.' });
    itens.push({ k: 'dobra', label: 'Dobra do Vão', right: '4 AÇ 8 PM', disabled: u.ap < 4 || u.mp < 8, d: 'Reaparece numa casa livre a até 5, sem travar e ignorando degraus.' });
  }
  if (u.id === 'rita') itens.push({ k: 'investida', label: 'Investida', right: '4 AÇ', disabled: u.ap < 4, d: 'EMPURRA 1 casa. Bater em pedra/árvore/alguém ou cair de degrau: dano extra.' });
  if (u.id === 'lume') itens.push({ k: 'cantiga', label: 'Cantiga', right: '4 AÇ 10 PM', disabled: u.ap < 4 || u.mp < 10, d: 'Cura 18% de quem estiver a até 2 casas dela.' });
  itens.push({ k: 'fim', label: 'Encerrar vez', d: 'Passa a vez.' });
  const i = await list({ x: mx3(u), y: 46, w: 120, maxVis: 9, title: u.nome + '  AÇ ' + u.ap + ' · PM ' + Math.floor(u.mp), items: itens, desc: n => itens[n] && itens[n].d, descY: 196 });
  if (i < 0) return menuVez(u);
  const k = itens[i].k;
  if (k === 'fim') return proximaVez();
  if (k === 'andar') { const D = alcance(u); const alvo = await escolherCasa(u, (x, y) => D[x + ',' + y] && !(x === u.x && y === u.y), '#5ab0ff'); if (alvo) await andarAte(u, caminho(D, alvo.x, alvo.y), D[alvo.x + ',' + alvo.y].c); return menuVez(u); }
  if (k === 'golpe') { const A = armaDe(u); AR.alcVis = (x, y) => podeAtingir3(u, x, y, A); AR.areaPrev = (x, y) => podeAtingir3(u, x, y, A) ? areaAtaque3(u, x, y, A) : [];
    const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado !== u.lado && podeAtingir3(u, x, y, A); }, '#ff6a6a');
    AR.alcVis = AR.areaPrev = null; if (a) { u.ap -= 3; await ataque3(u, a.x, a.y); } return depoisAcao(u); }
  if (k === 'magia') { await circulo3(u); return depoisAcao(u); }
  if (k === 'engolir') { const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado === 'e' && corpo3(o, u); }, '#ffd890'); if (a) { u.ap -= 4; await engolir(u, unidadeEm(a.x, a.y)); } return depoisAcao(u); }
  if (k === 'soltar') { const a = await escolherCasa(u, (x, y) => ad({ x, y }, u) === 1 && andavel(x, y) && !unidadeEm(x, y), '#ffd890'); if (a) { u.ap -= 3; await soltar(u, a.x, a.y); } return depoisAcao(u); }
  if (k === 'guardar') { const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado === 'p' && o !== u && ad(o, u) === 1; }, '#8fe3d8'); if (a) { u.ap -= 2; const o = unidadeEm(a.x, a.y); o.st.coberto = u; u.st.guarda = 1; falaArena(u.nome + ' cobre ' + o.nome + '.'); sfx('item'); } return depoisAcao(u); }
  if (k === 'dobra') { const a = await escolherCasa(u, (x, y) => ad({ x, y }, u) <= 5 && ad({ x, y }, u) > 0 && andavel(x, y) && !unidadeEm(x, y), '#c890ff'); if (a) { u.ap -= 4; u.mp -= 8; await dobra(u, a.x, a.y); } return depoisAcao(u); }
  if (k === 'investida') { const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado === 'e' && corpo3(o, u); }, '#ff6a6a'); if (a) { u.ap -= 4; const o = unidadeEm(a.x, a.y); await golpe(u, o, 0.9); if (o.hp > 0) await empurrar(u, o); } return depoisAcao(u); }
  if (k === 'cantiga') { u.ap -= 4; u.mp -= 10; sfx('heal'); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 2) { const h = Math.round(o.mhp * 0.18); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); poeira3(cxu(o), cyu(o) - 10, 6, '#ffe8a0', { g: -0.04 }); } await wait(30); return depoisAcao(u); }
  return menuVez(u);
}
async function depoisAcao(u) { if (checarFim()) return; if (u.hp <= 0) return proximaVez(); if (u.ap <= 0 && u.ps <= 0) return proximaVez(); return menuVez(u); }

function escolherCasa(u, ok, cor) {
  return new Promise(r => {
    const L = []; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (ok(x, y)) L.push({ x, y });
    AR.marca = { ok, cor }; AR.modo = 'casa';
    // sem alvo possível: o cursor abre mesmo assim, mostrando o alcance, e explica (antes voltava direto ao menu)
    if (!L.length) { AR.cur = { x: u.x, y: u.y }; falaArena(AR.alcVis ? 'Nenhum alvo no alcance (área clara). Chegue mais perto. B volta.' : 'Nenhuma casa possível agora. B volta.'); sfx('cancel'); }
    else { L.sort((a, b) => ad(a, u) - ad(b, u)); AR.cur = { x: L[0].x, y: L[0].y }; }
    const w = { type: 'grade', update() {
      for (const [k, dx, dy] of [['left', -1, 0], ['right', 1, 0], ['up', 0, -1], ['down', 0, 1]]) if (navp(k)) { AR.cur.x = clamp(AR.cur.x + dx, 0, COLS - 1); AR.cur.y = clamp(AR.cur.y + dy, 0, ROWS - 1); sfx('move'); }
      if (btnp('a')) { if (ok(AR.cur.x, AR.cur.y)) { sfx('select'); closeWin(this); AR.marca = null; r({ x: AR.cur.x, y: AR.cur.y }); } else { sfx('cancel'); falaArena(AR.alcVis && !AR.alcVis(AR.cur.x, AR.cur.y) ? 'Fora do alcance.' : 'Não dá para usar aí.'); } }
      if (btnp('b')) { sfx('cancel'); closeWin(this); AR.marca = null; r(null); }
    }, draw() { txt('A escolhe · B volta', 120, 230, { align: 'center', col: '#8fe3d8', shadow: true }); } };
    openWin(w);
  });
}
async function andarAte(u, cam, custo) {
  u.ps -= custo; if (travados(u, u.x, u.y)) falaArena(u.nome + ' se solta da marcação.');
  for (let i = 1; i < cam.length; i++) {
    const [x, y] = cam[i], sobe = alt3(x, y) - alt3(u.x, u.y); u.dir = [Math.sign(x - u.x), Math.sign(y - u.y)];
    // passo animado: desliza entre as casas (com pulinho quando sobe/desce degrau)
    const x0 = cxu(u), y0 = cyu(u); u.x = x; u.y = y; const x1 = cxu(u), y1 = cyu(u);
    for (let f = 0; f < 6; f++) { const k = 1 - (f + 1) / 6; u.anim.dx = (x0 - x1) * k; u.anim.dy = (y0 - y1) * k - (sobe ? Math.sin((f + 1) / 6 * Math.PI) * 4 : 0); await wait(1); }
    u.anim.dx = u.anim.dy = 0; u.anim.sq = 3; sfx('step');
    const t = terreno(x, y);
    if (t === 'grama' && Math.random() < 0.6) poeira3(x1, y1 - 2, 3, '#8ac070', { v: 0.6 });
    if (t === 'terra' || t === 'queimada') poeira3(x1, y1, 2, t === 'terra' ? '#c8a878' : '#4a4048', { v: 0.4 });
    if (t === 'gelo') poeira3(x1, y1, 2, '#e8f8ff', { v: 0.5 });
    for (const [a, b] of vizinhos(x, y)) if (terreno(a, b) === 'agua' && Math.random() < 0.3) AR.fx.push({ k: 'onda', x: a, y: b, t: 0 });
  }
}
// ---------- dano ----------
function fatorDirecao(a, d) { const v = [a.x - d.x, a.y - d.y], dot = v[0] * d.dir[0] + v[1] * d.dir[1]; return dot < 0 ? ['COSTAS', 1.3] : dot === 0 ? ['LADO', 1.12] : ['', 1]; }
function fatorAltura(a, d) { const h = alt3(a.x, a.y) - alt3(d.x, d.y); return h > 0 ? ['ALTO', 1.15] : h < 0 ? ['', 0.9] : ['', 1]; }
function calc3(a, d, pow, mag) { const atq = mag ? a.atkM : a.atkF, df = mag ? d.defM : d.defF; return Math.max(1, Math.round(atq * pow * 3.2 * 60 / (60 + df) * rand(0.92, 1.08))); }
function dano(u, d, cor = '#ffffff', o = {}) {
  if (u.st.coberto && u.st.coberto.hp > 0 && u.st.coberto.st.guarda) { d = Math.round(d * 0.5); o.tag = (o.tag ? o.tag + ' ' : '') + 'COBERTO'; }
  u.hp = Math.max(0, u.hp - d); u.anim.hit = 10; u.anim.flash = 6;
  num(u, String(d), cor, o.tag); AR.hitstop = Math.max(AR.hitstop, o.forte ? 7 : 4); shake(o.forte ? 7 : 3);
  poeira3(cxu(u), cyu(u) - 8, o.forte ? 10 : 6, cor === '#ffffff' ? '#ffe8c8' : cor, { v: 1.2 });
  if (u.hp <= 0) { falaArena(u.nome + ' caiu.'); sfx('ko'); poeira3(cxu(u), cyu(u) - 6, 12, '#c8c0d8', { v: 1.4 }); }
}
function num(u, s, cor, tag) { AR.fx.push({ k: 'num', x: cxu(u), y: cyu(u) - 26, s, cor, tag, t: 0 }); }
async function golpe(a, d, pow, mag = false, longe = false) {
  if (!longe) a.dir = [Math.sign(d.x - a.x), Math.sign(d.y - a.y)];
  const [lado, f] = fatorDirecao(a, d), [alto, fa] = fatorAltura(a, d), crit = Math.random() < a.des / 160;
  if (!longe) { a.anim.dx = a.dir[0] * 5; a.anim.dy = a.dir[1] * 4; a.st.atk = 12; sfx('swing'); await wait(5); AR.fx.push({ k: 'corte', x: cxu(d), y: cyu(d) - 8, t: 0, d: a.dir }); }
  let v = calc3(a, d, pow * f * fa * (crit ? 1.5 : 1), mag);
  if (d.lado === 'p' && a.lado === 'e') v = await defesaAnel(d, v);
  dano(d, v, crit ? '#ffe066' : '#ffffff', { tag: [lado, alto, crit ? 'CRÍTICO' : ''].filter(Boolean).join(' '), forte: crit || lado === 'COSTAS' });
  sfx('hit'); await wait(12); a.anim.dx = a.anim.dy = 0;
}
async function empurrar(a, d) {
  const dx = Math.sign(d.x - a.x), dy = Math.sign(d.y - a.y), nx = d.x + dx, ny = d.y + dy;
  if (d.ten > 22 && Math.random() < 0.5) { falaArena(d.nome + ' finca o pé (Tenacidade).'); return; }
  const bloq = !dentro(nx, ny) || ['pedra', 'arvore'].includes(terreno(nx, ny)) || unidadeEm(nx, ny) || alt3(nx, ny) - alt3(d.x, d.y) >= 1;
  if (bloq) {
    const o = dentro(nx, ny) ? unidadeEm(nx, ny) : null;
    falaArena('Bate em ' + (o ? o.nome : !dentro(nx, ny) ? 'nada... e se estatela' : terreno(nx, ny) === 'arvore' ? 'uma árvore' : terreno(nx, ny) === 'pedra' ? 'pedra' : 'um paredão') + '!');
    dano(d, Math.round(d.mhp * 0.1), '#ffb040', { tag: 'BATIDA', forte: true }); if (o) dano(o, Math.round(o.mhp * 0.06), '#ffb040');
    if (dentro(nx, ny) && terreno(nx, ny) === 'arvore') for (let i = 0; i < 6; i++) poeira3(cx3(nx) + rand(-6, 6), pyc(nx, ny) - 16, 1, '#6aa858', { g: 0.02, v: 0.8, life: 60 });
    sfx('crit'); await wait(16); return;
  }
  const queda = alt3(d.x, d.y) - alt3(nx, ny);
  const x0 = cxu(d), y0 = cyu(d); d.x = nx; d.y = ny; const x1 = cxu(d), y1 = cyu(d);
  for (let f = 0; f < 6; f++) { const k = 1 - (f + 1) / 6; d.anim.dx = (x0 - x1) * k; d.anim.dy = (y0 - y1) * k; await wait(1); } d.anim.dx = d.anim.dy = 0;
  sfx('hit');
  if (queda > 0) { falaArena(d.nome + ' despenca do degrau!'); dano(d, Math.round(d.mhp * 0.07 * queda), '#ffb040', { tag: 'QUEDA', forte: true }); poeira3(x1, y1, 8, '#c8a878', { v: 1 }); }
  if (terreno(nx, ny) === 'agua') { falaArena(d.nome + ' cai na água!'); d.st.molhado = 2; for (let i = 0; i < 3; i++) AR.fx.push({ k: 'onda', x: nx, y: ny, t: -i * 6 }); poeira3(x1, y1 - 2, 10, '#b0e0ff', { v: 1.2 }); }
  await wait(8);
}
// O ANEL (defesa com timing)
function defesaAnel(d, v) {
  return new Promise(r => {
    const w = { type: 'anel', t: 0, n: 46, update() { this.t++; const raio = 34 * (1 - this.t / this.n) + 4;
      if (btnp('a')) { const e = Math.abs(raio - 12); fecha(this, e <= 3 ? 'perfeito' : e <= 7 ? 'bom' : 'erro'); }
      else if (this.t >= this.n) fecha(this, 'erro'); },
      draw() { const x = cxu(d) - OXW(), y = cyu(d) - 12, raio = 34 * (1 - this.t / this.n) + 4;
        bx.strokeStyle = 'rgba(255,255,255,0.85)'; bx.lineWidth = 2; bx.beginPath(); bx.arc(x, y, 12, 0, 7); bx.stroke();
        bx.strokeStyle = '#ff7aa8'; bx.beginPath(); bx.arc(x, y, raio, 0, 7); bx.stroke(); bx.lineWidth = 1; txt('A!', x, y - 4, { align: 'center', col: '#ffffff', shadow: true }); } };
    function fecha(win, q) { closeWin(win); const m = q === 'perfeito' ? 0.3 : q === 'bom' ? 0.5 : 1; if (q !== 'erro') { sfx(q === 'perfeito' ? 'parry' : 'block'); num(d, q === 'perfeito' ? 'PERFEITO' : 'BOM', q === 'perfeito' ? '#8fe3ff' : '#c8e8ff'); } r(Math.max(1, Math.round(v * m))); }
    openWin(w);
  });
}
// ---------- círculo em área ----------
const DESC_EL = { brasa: 'Fogo: QUEIMA capim e árvores (espalha!) e derrete gelo.', geada: 'Frio: CONGELA água (vira chão) e apaga fogo. Deixa lento.', faisca: 'Raio: corre pela ÁGUA; molhado leva x1.5.', seiva: 'Cura aliados na área; o chão queimado rebrota.' };
async function circulo3(u) {
  const els = G.magia3.elems.filter(e => ELEM3[e]);
  const ie = await list({ x: mx3(u), y: 46, w: 120, title: 'Elemento', items: els.map(e => ({ label: ELEM3[e].nm })), desc: n => DESC_EL[els[n]], descY: 196 });
  if (ie < 0) return;
  const tams = ['p', 'm', 'g'], dT = ['1 casa, mais forte.', 'Cruz de 5 casas.', 'Quadrado 3x3, mais fraco.'];
  const it = await list({ x: mx3(u), y: 46, w: 120, title: 'Tamanho', items: tams.map(k => ({ label: TAM3[k].nm, right: TAM3[k].pm + ' PM', disabled: u.mp < TAM3[k].pm })), desc: n => dT[n], descY: 196 });
  if (it < 0) return;
  const el = els[ie], tm = tams[it];
  const area = (x, y) => { const L = [[x, y]]; if (tm === 'm') L.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); if (tm === 'g') for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (a || b) L.push([x + a, y + b]); return L.filter(([a, b]) => dentro(a, b)); };
  AR.areaPrev = area;
  const rc = 5 + (alt3(u.x, u.y) >= 2 ? 1 : 0); AR.alcVis = (x, y) => ad({ x, y }, u) <= rc; const alvo = await escolherCasa(u, (x, y) => ad({ x, y }, u) <= rc, ELEM3[el].c); AR.alcVis = null;
  AR.areaPrev = null; if (!alvo) return;
  u.ap -= 4; u.mp -= TAM3[tm].pm; u.dir = [Math.sign(alvo.x - u.x) || u.dir[0], Math.sign(alvo.y - u.y)];
  await efeitoCirculo(u, el, tm, area(alvo.x, alvo.y));
}
async function efeitoCirculo(u, el, tm, casas) {
  const E = ELEM3[el];
  AR.fx.push({ k: 'circ', casas, c: E.c, t: 0 }); sfx('rune'); await wait(20);
  const alvos = new Set();
  for (const [x, y] of casas) { const o = unidadeEm(x, y); if (o) alvos.add(o); }
  let msg = '';
  for (const [x, y] of casas) {
    const c = cel3(x, y), t = c.t;
    if (el === 'brasa' && (t === 'grama' || t === 'arvore')) { acender3(x, y); msg = 'O capim pega fogo!'; }
    if (el === 'brasa' && t === 'gelo') { c.t = 'agua'; AR.fx.push({ k: 'onda', x, y, t: 0 }); msg = 'O gelo derrete.'; }
    if (el === 'geada' && t === 'agua') { c.t = 'gelo'; msg = 'A água congela: virou chão.'; }
    if (el === 'geada' && (t === 'fogo' || c.fogoArv)) { c.t = c.fogoArv ? 'arvore' : 'queimada'; c.fogoArv = false; delete AR.fogo[x + ',' + y]; poeira3(cx3(x), pyc(x, y) - 4, 5, '#c8c8d0', { g: -0.03 }); msg = 'O fogo apaga com um chiado.'; }
    if (el === 'seiva' && t === 'queimada') { c.t = 'grama'; poeira3(cx3(x), pyc(x, y) - 2, 4, '#8aff9a', { g: -0.03 }); msg = 'O chão queimado rebrota.'; }
  }
  if (el === 'faisca') {
    const agua = new Set(), fila = casas.filter(([x, y]) => terreno(x, y) === 'agua');
    while (fila.length) { const [x, y] = fila.shift(), k = x + ',' + y; if (agua.has(k)) continue; agua.add(k); for (const [a, b] of vizinhos(x, y)) if (terreno(a, b) === 'agua') fila.push([a, b]); }
    for (const k of agua) { const [x, y] = k.split(',').map(Number); for (const [a, b] of vizinhos(x, y)) { const o = unidadeEm(a, b); if (o) alvos.add(o); } AR.fx.push({ k: 'raio', x, y, t: 0 }); }
    if (agua.size) msg = 'A faísca corre pela água!';
  }
  if (msg) falaArena(msg);
  for (const o of alvos) {
    if (E.cura) { if (o.lado === u.lado) { const h = Math.round(o.mhp * E.cura); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); } continue; }
    let v = calc3(u, o, TAM3[tm].pow * E.f * (o.st.molhado && el === 'faisca' ? 1.5 : 1), true);
    if (o.lado === 'p' && u.lado === 'e') v = await defesaAnel(o, v);
    dano(o, v, E.c, { tag: o.st.molhado && el === 'faisca' ? 'MOLHADO' : '' });
    if (el === 'geada') o.ps = Math.max(1, o.ps - 1), o.st.lento = 1;
    await wait(5);
  }
  await wait(18);
}
// ---------- o BAÚ DOMADOR ----------
async function engolir(u, o) {
  u.dir = [Math.sign(o.x - u.x), Math.sign(o.y - u.y)];
  if (!o.cap) { falaArena('Grande demais para caber (ou não quer).'); sfx('cancel'); u.st.atk = 12; await wait(20); return; }
  if (o.hp > o.mhp * 0.4) { falaArena(o.nome + ' ainda está forte demais (40%).'); sfx('cancel'); u.st.atk = 12; await wait(20); return; }
  if (G.criaturas.length >= vagasVivo3()) { falaArena('O inventário vivo está cheio (' + vagasVivo3() + ').'); return; }
  u.st.atk = 30; sfx('chomp');
  const dx = cxu(u) - cxu(o), dy = cyu(u) - cyu(o);
  for (let i = 0; i < 14; i++) { o.anim.dx = dx * i / 14; o.anim.dy = dy * i / 14 - Math.sin(i / 14 * Math.PI) * 8; o.anim.esc = 1 - i / 14; await wait(1); }
  o.hp = 0; o.capturado = true; AR.capturados.push(o.id);
  G.criaturas.push({ id: o.id, nome: o.nome, lv: 1, xp: 0 });
  falaArena(o.nome + ' foi ENGOLIDO (' + G.criaturas.length + '/' + vagasVivo3() + ').'); sfx('item'); poeira3(cxu(u), cyu(u) - 12, 12, '#ffd890', { g: -0.03 });
  await wait(28);
  if (!G.flags.tutEngolir3) { G.flags.tutEngolir3 = true; await say('[Registrado. ' + o.nome + ' agora mora aqui dentro. Ele está bravo. Ele vai se acostumar. Todo mundo se acostuma com você.]', 'sis'); }
}
// v43: bicho sem arte 'mansa' própria (ex.: Sentinela de Bronze, Carroça-Mímica) sai da tampa com a PRÓPRIA arte (antes virava
// um cachorro genérico). A arte de inimigo olha para a esquerda: a cópia leva _esq para o lado do baú virar certo.
const ESQ43 = new WeakMap();
function esqCopia43(c) { if (!c) return c; let g = ESQ43.get(c); if (!g) { g = mk(c.width, c.height); g.getContext('2d').drawImage(c, 0, 0); g._esq = true; ESQ43.set(c, g); } return g; }
async function soltar(u, x, y) {
  let c = G.criaturas[0];
  if (G.criaturas.length > 1) { const i = await list({ x: mx3(u), y: 46, w: 120, title: 'Inventário vivo', items: G.criaturas.map(c => ({ label: c.nome, right: 'nv ' + c.lv })) }); if (i < 0) return; c = G.criaturas[i]; }
  const b = INIM3[c.id], k = 1 + c.lv * 0.1;
  const inv = novaUnidade(Object.assign({}, b, { id: c.id, nome: c.nome, mhp: Math.round(b.mhp * k), atkF: Math.round(b.atkF * (1 + c.lv * 0.08) * (1 + (u.dom || 10) / 100)), spr: (t, st) => (b.manso ? b.manso(Math.floor(t / 10)) : b.spr ? esqCopia43(b.spr(t, st || '')) : caoMansoArt(Math.floor(t / 10))), invocada: true, cria: c, ia: null }), 'p', x, y);
  AR.u.push(inv); AR.fila.unshift(inv);
  u.st.atk = 24; sfx('door'); AR.fx.push({ k: 'solta', x, y, t: 0 }); poeira3(cx3(x), pyc(x, y) - 6, 14, '#ffd890', { v: 1.2 });
  falaArena('A tampa abre: ' + c.nome + ' pula para a luta!'); await wait(22);
}
async function dobra(u, x, y) {
  AR.fx.push({ k: 'vao', x: u.x, y: u.y, t: 0 }); sfx('rune'); await wait(14);
  u.x = x; u.y = y; u.escapou = true; AR.fx.push({ k: 'vao', x, y, t: 0 }); await wait(14);
  falaArena('O baú some num Vão e reaparece.');
  if (!G.flags.tutDobraVista) { G.flags.tutDobraVista = true; await say('Ali! Ele DOBROU! É ele, é o dobrador! Vivo, ouviram? VIVO!', 'cacador'); }
}
// ---------- IA dos inimigos ----------
async function iaTurno(e) {
  const alvos = AR.u.filter(o => o.lado === 'p' && o.hp > 0);
  if (!alvos.length) return;
  const peso = o => ad(o, e) + (o.invocada ? (e.chefe ? 1.5 : -1.5) : 0) + (o.hp / o.mhp) * 2 + (e.id === 'cacador' && o.id === 'bau' ? -1 : 0);
  alvos.sort((a, b) => peso(a) - peso(b));
  const alvo = alvos[0];
  if (e.ia === 'cacador' && ad(e, alvo) > 1 && ad(e, alvo) <= e.alcance && (e.x === alvo.x || e.y === alvo.y) && e.ap >= 4 && livreEntre(e, alvo)) {
    e.ap -= 4; e.st.atk = 14; e.dir = [Math.sign(alvo.x - e.x), Math.sign(alvo.y - e.y)];
    falaArena(e.nome + ': gancho de corrente!'); sfx('swing'); AR.fx.push({ k: 'corrente', a: e, b: alvo, t: 0 }); await wait(14);
    let v = calc3(e, alvo, 0.7, false); v = await defesaAnel(alvo, v); dano(alvo, v);
    if (alvo.hp > 0 && alvo.ten < 20 + Math.random() * 10) { const nx = alvo.x - e.dir[0], ny = alvo.y - e.dir[1]; if (andavel(nx, ny) && !unidadeEm(nx, ny)) { alvo.x = nx; alvo.y = ny; falaArena(alvo.nome + ' é PUXADO.'); if (typeof aplicarEst3 === 'function') aplicarEst3(alvo, 'caido', 1, 55); } } else if (alvo.hp > 0) falaArena(alvo.nome + ' segura firme (Tenacidade).');
    await wait(14);
    if (corpo3(e, alvo) && e.ap >= 3 && alvo.hp > 0) { e.ap -= 3; await golpe(e, alvo, 0.8); }
    return;
  }
  // ataque genérico com alcance: se já alcança alguém, ataca; senão anda até uma casa de onde alcance (o de longe
  // prefere ficar a distância e no alto; o de perto prefere as costas)
  const A = armaDe(e), alvoDe = () => AR.u.filter(o => o.lado === 'p' && o.hp > 0 && podeAtingir3(e, o.x, o.y, A)).sort((a, b) => peso(a) - peso(b))[0];
  let t0 = alvoDe();
  if (!t0) {
    const D = alcance(e); let melhor = null, mc = 1e9; const ox = e.x, oy = e.y;
    for (const k in D) { const [x, y] = k.split(',').map(Number); if (terreno(x, y) === 'fogo') continue; e.x = x; e.y = y;
      const atinge = alvos.filter(o => podeAtingir3(e, o.x, o.y, A)), d1 = ad({ x, y }, alvo);
      let sc = (atinge.length ? -20 : d1 * 3) + D[k].c * 0.3 - alt3(x, y) * (A.max > 1 ? 1.5 : 0.3);
      if (A.max > 1 && atinge.length) sc -= Math.min(...atinge.map(o => ad(o, { x, y }))) * 1.2;
      if (A.max === 1) sc += (x === alvo.x - alvo.dir[0] && y === alvo.y - alvo.dir[1]) ? -0.5 : 0;
      if (sc < mc) { mc = sc; melhor = [x, y]; } }
    e.x = ox; e.y = oy;
    if (melhor && (melhor[0] !== e.x || melhor[1] !== e.y)) await andarAte(e, caminho(D, melhor[0], melhor[1]), D[melhor[0] + ',' + melhor[1]].c);
    t0 = alvoDe();
  }
  if (t0 && e.ap >= 3) { e.ap -= 3; await ataque3(e, t0.x, t0.y); if (e.id === 'cao' && e.ap >= 3 && t0.hp > 0 && podeAtingir3(e, t0.x, t0.y, A)) { e.ap -= 3; await ataque3(e, t0.x, t0.y, 0.65); } }
}
function livreEntre(a, b) { const dx = Math.sign(b.x - a.x), dy = Math.sign(b.y - a.y); let x = a.x + dx, y = a.y + dy; while (x !== b.x || y !== b.y) { if (!dentro(x, y) || ['pedra', 'arvore'].includes(terreno(x, y)) || unidadeEm(x, y)) return false; x += dx; y += dy; } return true; }

// ---------- atualizar e desenhar ----------
function updateArena3() {
  if (!AR) return; AR.tk++;
  for (const u of AR.u) { const a = u.anim; if (a.hit) a.hit--; if (a.flash) a.flash--; if (a.sq) a.sq--; if (u.st.atk) u.st.atk--; }
  for (const m of AR.msg) m.t--; AR.msg = AR.msg.filter(m => m.t > 0);
}
function fundoArena3(t) {
  // céu de manhã e morros atrás da arena (dá profundidade); mato denso na borda
  const g = bx.createLinearGradient(0, 0, 0, GY + 20); g.addColorStop(0, '#6a8ac8'); g.addColorStop(1, '#c8d0b0'); bx.fillStyle = g; bx.fillRect(0, 0, W, GY + 20);
  bx.fillStyle = '#7a8ab0'; bx.beginPath(); bx.moveTo(0, GY + 4); for (let x = 0; x <= W; x += 4) bx.lineTo(x, GY + 4 - (14 + Math.sin(x / 31) * 6)); bx.lineTo(W, GY + 4); bx.fill();
  bx.fillStyle = '#4a7a48'; bx.beginPath(); bx.moveTo(0, GY + 12); for (let x = 0; x <= W; x += 4) bx.lineTo(x, GY + 8 - (8 + Math.sin(x / 13 + 2) * 3)); bx.lineTo(W, GY + 12); bx.fill();
  bx.fillStyle = '#3a6a3a'; bx.fillRect(0, GY + 8, W, H);
  for (let i = 0; i < 30; i++) { const lado = i % 2, x = lado ? GX + COLS * CEL + 6 + (hash(i, 2, 5) % Math.max(1, GX - 10)) : 4 + (hash(i, 2, 5) % Math.max(1, GX - 10)), y = GY + 24 + (hash(i, 3, 5) % (ROWS * CEL)); if (GX > 20) arvoreArena3(x, y, t, i * 7, false); }
  for (let i = 0; i < W / 9; i++) { const x = i * 9 + (hash(i, 1, 3) % 6), sw = Math.sin(t / 40 + i) * 0.8; bx.fillStyle = i % 2 ? '#2f5a34' : '#245a30'; bx.beginPath(); bx.ellipse(x + sw, GY + 4, 7, 6, 0, 0, 7); bx.fill(); }
}
// CACHE DO CHÃO por linha (pedido do usuário: o fps travava ao andar): cada linha do mapa (topo, paredão, sombras e capim)
// vira uma imagem só, refeita apenas quando o terreno daquela linha muda (fogo, maré, gelo) ou, se tem água/fogo, a cada quadro
function linhaChao6(y, f) {
  const C = AR._linhas6 || (AR._linhas6 = []); let sig = '', anim = false;
  for (let x = 0; x < COLS; x++) { const c = AR.m[y][x], hb = y + 1 < ROWS ? AR.m[y + 1][x].h : -1, hu = y > 0 ? AR.m[y - 1][x].h : 0, hl = x > 0 ? AR.m[y][x - 1].h : 0; sig += c.t + c.h + c.v + (c.fogoArv ? 'F' : '') + (c.flor ? 'f' : '') + hb + hu + hl + '|'; if (c.t === 'agua' || c.t === 'fogo') anim = true; }
  if (anim) sig += '#' + f;
  const k = C[y]; if (k && k.sig === sig) return k;
  let topo = 1e9, fundo = -1e9;
  for (let x = 0; x < COLS; x++) { const c = AR.m[y][x], hb = y + 1 < ROWS ? AR.m[y + 1][x].h : -1, Y = y * CEL - c.h * HZ; topo = Math.min(topo, Y - 4); const ph = c.h > hb ? (c.h - Math.max(0, hb)) * HZ + (hb < 0 ? 4 : 0) : 0; fundo = Math.max(fundo, Y + CEL + ph); }
  const cv = (k && k.c.width === COLS * CEL && k.c.height === fundo - topo) ? k.c : mk(COLS * CEL, fundo - topo), g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height); g.imageSmoothingEnabled = false;
  for (let x = 0; x < COLS; x++) {
    const c = AR.m[y][x], X = x * CEL, h = c.h, Y = y * CEL - h * HZ - topo;
    const hb = y + 1 < ROWS ? AR.m[y + 1][x].h : -1, top = c.t === 'arvore' ? (c.fogoArv ? 'queimada' : 'grama') : c.t;
    g.drawImage(tileTopo(top, c.v, f), X, Y);
    if (h > hb) { const ph = (h - Math.max(0, hb)) * HZ + (hb < 0 ? 4 : 0); g.drawImage(tileParede(Math.ceil(ph / HZ), top), 0, 0, CEL, Math.min(ph, Math.ceil(ph / HZ) * HZ), X, Y + CEL, CEL, ph); }
    if (x > 0 && AR.m[y][x - 1].h > h) { g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(X, Y, 3, CEL); }
    if (y > 0 && AR.m[y - 1][x].h > h) { g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(X, Y, CEL, 3); }
    if (top === 'grama' && !AR.neve && !AR.ninho && !AR.relogio && !AR.costa) { g.fillStyle = '#8ac068'; for (let i = 0; i < 2; i++) { const gx = X + 3 + (hash(x, y, i) % 10), gy = Y + 5 + (hash(y, x, i) % 9); g.fillRect(gx, gy - 2, 1, 2); g.fillRect(gx + (i ? 1 : 0), gy - 3, 1, 1); } if (c.flor) { g.fillStyle = ['#ffe066', '#ff9ab0', '#ffffff', '#c8a0ff'][c.v]; g.fillRect(X + 4 + c.v * 2, Y + 9, 1, 1); } }
  }
  return C[y] = { sig, c: cv, oy: topo };
}
function drawArena3() {
  if (!AR) return;
  if (AR.hitstop > 0) AR.hitstop--;
  const t = AR.tk, f = Math.floor(t / 10) % 6;
  fundoArena3(t);
  // borda de baixo: mato
  bx.fillStyle = '#2a4a2c'; bx.fillRect(0, GY + ROWS * CEL, W, H);
  const raj = (t * 1.4) % (W + 200) - 100;
  const porLinha = {}; for (const u of AR.u) if (u.hp > 0 || (u.anim.hit > 0 && !u.capturado) || u.anim.esc > 0.05 || (u.lado === 'p' && !u.invocada && !u.capturado)) (porLinha[u.y] = porLinha[u.y] || []).push(u);
  for (let y = 0; y < ROWS; y++) {
    { const R = linhaChao6(y, f); bx.drawImage(R.c, GX, GY + R.oy); }
    for (let x = 0; x < COLS; x++) {
      const c = AR.m[y][x], X = GX + x * CEL, h = c.h, Y = GY + y * CEL - h * HZ;
      const hb = y + 1 < ROWS ? AR.m[y + 1][x].h : -1, top = c.t === 'arvore' ? (c.fogoArv ? 'queimada' : 'grama') : c.t;
      // (chão, paredões, sombras e capim agora vêm do cache da linha: linhaChao6)
      if (top === 'queimada' && (t + x * 7 + y * 3) % 50 === 0) poeira3(X + 8, Y + 6, 1, 'rgba(120,110,120,0.6)', { g: -0.02, v: 0.2, life: 60, s: 2 });
      if (top === 'fogo' || c.fogoArv) { luz3(X + 8, Y + 6, 22, '#ff8a40', 0.3); if ((t + x) % 8 === 0) poeira3(X + rand(3, 13), Y + 4, 1, '#ffb040', { g: -0.04, v: 0.3, life: 26 }); }
      if (top === 'agua' && (t + x * 31 + y * 17) % 140 === 0) AR.fx.push({ k: 'onda', x, y, t: 0 });
    }
    // casas marcadas desta linha (por cima do chão, antes dos bonecos)
    if (AR.alcVis && AR.marca) for (let x = 0; x < COLS; x++) if (AR.alcVis(x, y)) { bx.globalAlpha = 0.16; bx.fillStyle = '#ffe8b0'; bx.fillRect(GX + x * CEL, GY + y * CEL - alt3(x, y) * HZ, CEL, CEL); bx.globalAlpha = 1; }
    if (AR.marca) { const pul = 0.28 + Math.sin(t / 6) * 0.08; for (let x = 0; x < COLS; x++) if (AR.marca.ok(x, y)) { bx.globalAlpha = pul; bx.fillStyle = AR.marca.cor; bx.fillRect(GX + x * CEL + 1, GY + y * CEL - alt3(x, y) * HZ + 1, CEL - 2, CEL - 2); bx.globalAlpha = 1; } }
    if (AR.areaPrev && AR.marca) for (const [ax, ay] of AR.areaPrev(AR.cur.x, AR.cur.y)) if (ay === y) { bx.globalAlpha = 0.4; bx.fillStyle = '#ffffff'; bx.fillRect(GX + ax * CEL + 3, GY + ay * CEL - alt3(ax, ay) * HZ + 3, CEL - 6, CEL - 6); bx.globalAlpha = 1; }
    if (AR.minas) for (const mn of AR.minas) if (mn.y === y) { const X = cx3(mn.x), Y = pyc(mn.x, mn.y) - 1, cc = ELX3[mn.p.e1].c; bx.strokeStyle = cc; bx.globalAlpha = 0.6 + Math.sin(t / 8) * 0.2; bx.beginPath(); bx.ellipse(X, Y, 6, 3, 0, 0, 7); bx.stroke(); bx.beginPath(); bx.ellipse(X, Y, 3, 1.5, t / 20, 0, 7); bx.stroke(); bx.globalAlpha = 1; }
    if (AR.vez && AR.vez.hp > 0 && AR.vez.y === y) { const u = AR.vez; bx.strokeStyle = u.lado === 'p' ? '#8fe3d8' : '#ff7a7a'; bx.strokeRect(GX + u.x * CEL + 0.5, GY + u.y * CEL - alt3(u.x, u.y) * HZ + 0.5, CEL - 1, CEL - 1); }
    // decoração alta e bonecos desta linha
    for (let x = 0; x < COLS; x++) { const c = AR.m[y][x]; if (c.t === 'arvore') arvoreArena3(cx3(x), pyc(x, y) + 2, t, x * 13 + y, !!c.fogoArv); if (c.t === 'pedra') { const p = pedraArt(c.v); bx.drawImage(p, cx3(x) - 7, pyc(x, y) - 9); } }
    for (const u of (porLinha[y] || []).sort((a, b) => a.x - b.x)) desenhaUnidade3(u, t);
  }
  // sombras de nuvem passando pela arena
  for (let i = 0; i < 2; i++) { const x = ((t * 0.18 + i * 260) % (W + 240)) - 120; bx.fillStyle = 'rgba(10,20,30,0.10)'; bx.beginPath(); bx.ellipse(x, GY + 40 + i * 70, 70, 22, 0, 0, 7); bx.fill(); }
  // borboletas
  for (let i = 0; i < 3; i++) { const x = GX + (COLS * CEL) * (0.2 + i * 0.3) + Math.sin(t / 70 + i * 2) * 40, y = GY + 30 + i * 40 + Math.sin(t / 45 + i) * 12, a = Math.floor(t / 5 + i) % 2; bx.fillStyle = ['#ffe066', '#ffffff', '#ff9ab0'][i]; bx.fillRect(Math.round(x) - 1 - a, Math.round(y), 1 + a, 1); bx.fillRect(Math.round(x) + 1, Math.round(y), 1 + a, 1); }
  if (t % 9 === 0) poeira3(rand(GX, GX + COLS * CEL), rand(GY, GY + ROWS * CEL), 1, 'rgba(255,250,210,0.8)', { g: -0.004, v: 0.25, life: 120 });
  // efeitos
  for (const e of AR.fx) {
    e.t++;
    if (e.k === 'num') { const yy = e.y - Math.min(12, e.t * 0.6), al = Math.min(1, (60 - e.t) / 15); txt(e.s, e.x, yy, { align: 'center', col: e.cor, shadow: true, alpha: al }); if (e.tag) txt(e.tag, e.x, yy - 9, { align: 'center', col: '#ffe066', shadow: true, alpha: al }); }
    if (e.k === 'circ') { const p = Math.min(1, e.t / 18); for (const [x, y] of e.casas) { const X = cx3(x), Y = pyc(x, y) - 4; bx.strokeStyle = e.c; bx.globalAlpha = 1 - Math.max(0, (e.t - 20) / 20); bx.beginPath(); bx.arc(X, Y, 7 * p, 0, 7); bx.stroke(); bx.beginPath(); bx.arc(X, Y, 4 * p, e.t / 5, e.t / 5 + 4); bx.stroke(); bx.globalAlpha = 1; luz3(X, Y, 16, e.c, 0.4 * (1 - e.t / 40)); } }
    if (e.k === 'raio') { const X = cx3(e.x), Y = pyc(e.x, e.y) - 4; bx.strokeStyle = '#ffe066'; bx.beginPath(); bx.moveTo(X - 6, Y - 5); bx.lineTo(X, Y + 1); bx.lineTo(X - 2, Y + 3); bx.lineTo(X + 6, Y + 6); bx.stroke(); luz3(X, Y, 14, '#ffe066', 0.4); }
    if (e.k === 'onda' && e.t > 0) { const X = cx3(e.x), Y = pyc(e.x, e.y) - 1, r = e.t / 4; bx.strokeStyle = `rgba(220,240,255,${Math.max(0, 0.7 - e.t / 40)})`; bx.beginPath(); bx.ellipse(X, Y, r * 1.4, r * 0.6, 0, 0, 7); bx.stroke(); }
    if (e.k === 'corte') { const a = Math.min(1, e.t / 6), al = Math.max(0, 1 - e.t / 16); bx.strokeStyle = `rgba(255,255,240,${al})`; bx.lineWidth = 2; bx.beginPath(); bx.arc(e.x, e.y, 8, -2.2 + (e.d[0] < 0 ? Math.PI : 0), -2.2 + a * 2.6 + (e.d[0] < 0 ? Math.PI : 0)); bx.stroke(); bx.lineWidth = 1; }
    if (e.k === 'vao' || e.k === 'solta') { const X = cx3(e.x), Y = pyc(e.x, e.y) - 9, r = Math.max(0.5, e.k === 'vao' ? 3 + Math.sin(Math.min(e.t, 28) / 28 * Math.PI) * 9 : 3 + e.t * 0.7); bx.fillStyle = e.k === 'vao' ? '#1a0c30' : 'rgba(255,216,144,0.25)'; bx.beginPath(); bx.ellipse(X, Y, r * 0.6, r, 0, 0, 7); bx.fill(); bx.strokeStyle = e.k === 'vao' ? '#c890ff' : '#ffd890'; bx.beginPath(); bx.ellipse(X, Y, r * 0.6, r, 0, 0, 7); bx.stroke(); luz3(X, Y, 20, e.k === 'vao' ? '#a060ff' : '#ffd890', 0.4); }
    if (e.k === 'sigilo') { const p = Math.min(1, e.t / 14), al = Math.max(0, 1 - Math.max(0, e.t - 22) / 18); bx.globalAlpha = al; bx.strokeStyle = e.c; bx.beginPath(); bx.arc(e.x, e.y, 10 * p, 0, 7); bx.stroke(); bx.beginPath(); bx.arc(e.x, e.y, 6 * p, -e.t / 8, -e.t / 8 + 5); bx.stroke(); if (e.c2) { bx.strokeStyle = e.c2; bx.beginPath(); bx.arc(e.x, e.y, 8 * p, e.t / 6, e.t / 6 + 4); bx.stroke(); } for (let i = 0; i < 4; i++) { const a = i * 1.57 + e.t / 12; bx.fillStyle = e.c; bx.fillRect(Math.round(e.x + Math.cos(a) * 10 * p), Math.round(e.y + Math.sin(a) * 10 * p), 1, 1); } bx.globalAlpha = 1; luz3(e.x, e.y, 18, e.c, 0.35 * al); }
    if (e.k === 'proj') { const k = Math.min(1, e.t / 10), X = e.a.x + (e.b.x - e.a.x) * k, Y = e.a.y + (e.b.y - e.a.y) * k - Math.sin(k * Math.PI) * 6; bx.fillStyle = e.c; bx.fillRect(Math.round(X) - 1, Math.round(Y) - 1, 3, 2); luz3(X, Y, 8, e.c, 0.4); }
    if (e.k === 'area') { for (const [x, y] of e.casas) { bx.globalAlpha = Math.max(0, 0.45 - e.t / 40); bx.fillStyle = '#fff4e0'; bx.fillRect(GX + x * CEL + 1, GY + y * CEL - alt3(x, y) * HZ + 1, CEL - 2, CEL - 2); bx.globalAlpha = 1; } }
    if (e.k === 'corrente') { const X1 = cxu(e.a), Y1 = cyu(e.a) - 14, X2 = cxu(e.b), Y2 = cyu(e.b) - 8; bx.fillStyle = '#a8a8b8'; for (let i = 0; i <= 14; i++) bx.fillRect(Math.round(X1 + (X2 - X1) * i / 14), Math.round(Y1 + (Y2 - Y1) * i / 14 + Math.sin(i + e.t) * 1), 1, 1); }
  }
  AR.fx = AR.fx.filter(e => e.t < (e.k === 'num' ? 60 : e.k === 'onda' ? 40 : 40));
  particulas3();
  if (typeof noiteArena3 === 'function') noiteArena3(t);
  if (!AR.fase || AR.fase === 'manha') bx.fillStyle = 'rgba(255,220,170,0.05)'; else bx.fillStyle = 'rgba(0,0,0,0)'; bx.fillRect(0, 0, W, H);
  vinheta3(0.4);
  // cursor
  if (AR.marca) { const X = GX + AR.cur.x * CEL, Y = GY + AR.cur.y * CEL - alt3(AR.cur.x, AR.cur.y) * HZ, o = Math.floor(t / 8) % 2; bx.fillStyle = '#ffffff'; for (const [a, b] of [[0, 0], [CEL - 3, 0], [0, CEL - 3], [CEL - 3, CEL - 3]]) { const px = X + a + (a ? o : -o), py = Y + b + (b ? o : -o); bx.fillRect(px, py, 3, 1); bx.fillRect(px + (a ? 2 : 0), py, 1, 3); bx.fillRect(px, py + (b ? 2 : 0), 3, 1); }
    }
}
function desenhaUnidade3(u, t) {
  const a = u.anim, est = u.st.atk ? 'atk' : a.hit ? 'hit' : '', c0 = u.spr(t + u.id.length * 13 + u.x * 7, est, u), c = meia(c0); if (!c) return; if (c0 && c0._esq !== undefined) c._esq = c0._esq;
  if (u.dir[0]) u.face = u.dir[0];
  let x = cxu(u) + (a.dx || 0), y = cyu(u) + (a.dy || 0);
  if (u.andando && !u.walkArt) y -= Math.abs(Math.sin(t / 3)) * 2; // pulinho de passo (arte sem quadros de andar)
  if (a.hit) x += (a.hit % 2 ? 1 : -1);
  const esc = a.esc ?? 1, resp = Math.sin((t + u.x * 9) / 22) > 0.6 ? 1 : 0;
  const agua = terreno(u.x, u.y) === 'agua';
  sombra3(x, y + 1, c.width * 0.36 * esc);
  if (u.invocada) luz3(x, y - 6, 12, '#ffd890', 0.25);
  if (u.id === 'bau' && typeof bauIA3 === 'function' && bauIA3() && u.hp > 0) letrasPalimpsesto3(x, y - c.height * 0.6, t, 7, 3, 0.45);
  const face = u.face || (u.lado === 'e' ? -1 : 1), esq = olhaEsq3(c, u), flip = esq ? face > 0 : face < 0, w = c.width * esc, h = (c.height - resp + (a.sq ? -1 : 0)) * esc;
  const caido = u.hp <= 0 && !a.hit; if (caido) bx.globalAlpha = 0.4;
  bx.save(); if (flip) { bx.translate(Math.round(x), 0); bx.scale(-1, 1); bx.translate(-Math.round(x), 0); }
  bx.drawImage(c, Math.round(x - w / 2), Math.round(y - h), Math.round(w), Math.round(h));
  if (a.flash) { bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = a.flash / 8; bx.drawImage(c, Math.round(x - w / 2), Math.round(y - h), Math.round(w), Math.round(h)); bx.globalAlpha = 1; bx.globalCompositeOperation = 'source-over'; }
  bx.restore(); bx.globalAlpha = 1;
  if (agua) { bx.fillStyle = 'rgba(60,120,180,0.6)'; bx.fillRect(Math.round(x - w / 2), Math.round(y - 3), Math.round(w), 3); }
  if (u.hp > 0) { const bw = 12, px = Math.round(cxu(u) - bw / 2), py = Math.round(cyu(u) + 2); bx.fillStyle = '#120c1c'; bx.fillRect(px - 1, py - 1, bw + 2, 3); bx.fillStyle = u.lado === 'p' ? (u.invocada ? '#ffd890' : '#6ae08a') : '#ff6a6a'; bx.fillRect(px, py, Math.max(1, Math.round(bw * u.hp / u.mhp)), 1);
    bx.fillStyle = 'rgba(255,255,255,0.6)'; bx.fillRect(Math.round(cxu(u) + u.dir[0] * 7), Math.round(cyu(u) - 4 + u.dir[1] * 4), 1, 1);
    let ix = px; for (const k in EST3) if (u.st[k] && k !== 'revelado' && k !== 'veu') { bx.fillStyle = '#120c1c'; bx.fillRect(ix - 1, py + 2, 4, 4); bx.fillStyle = EST3[k].c; bx.fillRect(ix, py + 3, 2, 2); ix += 4; } }
}
// ---------- tutorial na primeira luta ----------
async function tutorial3(u) {
  const T = AR.tut; if (!T) return;
  if (u.id === 'bau' && !T.bau) { T.bau = true;
    await say('[Grade de combate. Cada um tem AÇÃO (golpes, círculos) e PASSOS (andar). A linha do tempo lá em cima diz quem age.]', 'sis');
    await say('[O terreno tem ALTURA: subir degrau custa passo, e de cima você bate mais forte. Sair de perto de um inimigo custa passo a mais: ele TRAVA.]', 'sis');
    await say('[E o que você faz de melhor: ENGOLIR. O cão de faro, quando estiver fraco, cabe na tampa. Depois você SOLTA ele do nosso lado.]', 'sis');
  } else if (u.id === 'rita' && !T.rita) { T.rita = true; await say('Investida empurra. Se ele cair do barranco ou bater numa árvore, melhor ainda.', 'rita'); }
  else if (u.id === 'lume' && !T.lume) { T.lume = true; await say('Eu fico de longe. Meu Lampejo alcança de longe, mas árvore e pedra no meio tapam. E não taca fogo no capim perto da gente, tá? Espalha.', 'lume'); }
}
async function arenaTeste3() {
  const hq = await choose('* Hora do treino?', ['Manhã', 'Entardecer', 'Noite'], 'n');
  const r = await arena3({ hora: [9 * 60, 18 * 60, 22 * 60][Math.max(0, hq)], inimigos: ['cacador', 'cao', 'besteiro', 'cao', 'cacador', 'cao', 'besteiro'], seed: Math.floor(Math.random() * 1000) });
  await fadeOut(10); AR = null; V.scene = 'title'; await fadeIn(10);
  await say(r === 'win' ? '* Treino vencido.' : '* Treino perdido. De novo?');
}
