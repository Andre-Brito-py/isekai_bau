// ================= ARMAS DO TESOURO ANIMADAS (pedido: "as armas dessas habilidades estão bem animadas? assim como as magias do
// grimório"). Antes a arma era um ícone de 5 px parado. Agora:
// - ARTE NOVA de cada arma (16 px, contorno, brilho, cor da raridade): faca, lança, machado, espada-ponte, cetro, moeda.
// - INVOCAÇÃO: a tampa solta um pilar de luz da cor da raridade, a arma SOBE girando e desacelera, anéis e faíscas;
//   ÉPICA tem raios; LENDÁRIA escurece a tela, dá clarão e chuva de moedas.
// - NO CORPO: a arma flutua ao lado do dono, balançando, com rastro de brilho.
// - GOLPE COM A ARMA: ela voa até o alvo num ARCO (rastro em meia-lua da cor da raridade) e o impacto muda por arma: faca =
//   três riscos rápidos; lança = estocada em linha; machado = pancada com lascas e tremor; espada = corte enorme com brasas;
//   cetro = raio dourado do céu.
// - PORTAIS DO ACERVO: os tiros usam a arte nova, giram (faca, machado, moeda) ou vão de ponta (lança, espada, cetro), com o
//   mesmo impacto por arma.
const ARTE_ARMA9 = {
  faca: ['................', '................', '...........##...', '..........#ww#..', '.........#wws#..', '........#wws#...', '.......#wws#....', '......#wws#.....', '.....#wws#......', '....##ss#.......', '...#bb##........', '..#bbb#.........', '.#bbb#..........', '.#bb#...........', '..##............', '................'],
  lanca: ['............###.', '...........#www#', '..........#wwss#', '...........#ss#.', '..........#bs#..', '.........#bb#...', '........#bb#....', '.......#bb#.....', '......#bb#......', '.....#bb#.......', '....#bb#........', '...#bb#.........', '..#bb#..........', '.#bb#...........', '.##.............', '................'],
  machado: ['................', '......####......', '....##wwww#.....', '...#wwwssss#....', '...#wwsss##b#...', '....#sss#.#bb#..', '.....###.#bb#...', '........#bb#....', '.......#bb#.....', '......#bb#......', '.....#bb#.......', '....#bb#........', '...#bb#.........', '..#bb#..........', '..##............', '................'],
  espada: ['.............##.', '............#ww#', '...........#wws#', '..........#wws#.', '.........#wws#..', '........#wws#...', '.......#wws#....', '......#wws#.....', '..#..#wws#......', '..##gwws#.......', '...#ggs#........', '...#gg#g#.......', '..#bb#..##......', '.#bb#...........', '.##.............', '................'],
  cetro: ['..........###...', '.........#ggg#..', '........#gRgBg#.', '........#ggggg#.', '.........#ggg#..', '........#gg##...', '.......#gg#.....', '......#gg#......', '.....#gg#.......', '....#gg#........', '...#gg#.........', '..#gg#..........', '.#gg#...........', '.##.............', '................', '................'],
  moeda: ['................', '................', '................', '.....######.....', '....#gggggg#....', '...#gwwggggg#...', '...#gwgg##gg#...', '...#gggg#ggg#...', '...#ggg##ggg#...', '...#gggggggg#...', '....#gggggg#....', '.....######.....', '................', '................', '................', '................']
};
const ARTE9C = {};
function arteArma9(ic, cor) {
  const k = ic + cor; if (ARTE9C[k]) return ARTE9C[k];
  const P = ARTE_ARMA9[ic] || ARTE_ARMA9.faca, c = mk(16, 16), g = c.getContext('2d');
  const C = { '#': '#140c18', w: '#ffffff', s: '#a8b4c8', b: '#7a4a28', g: '#ffc030', R: '#ff4a4a', B: '#4a8aff' };
  P.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '.') return; g.fillStyle = ch === 's' && cor ? cor : C[ch]; g.fillRect(x, y, 1, 1); }));
  return ARTE9C[k] = c;
}
// desenha a arma (centro x,y), girada, escala sc
function arma9(ic, cor, x, y, ang = 0, sc = 1, alpha = 1) {
  const a = arteArma9(ic, cor); bx.save(); bx.globalAlpha = alpha; bx.translate(Math.round(x), Math.round(y)); bx.rotate(ang); bx.scale(sc, sc); bx.drawImage(a, -8, -8); bx.restore(); bx.globalAlpha = 1;
}
// o ícone pequeno de antes vira a arte nova (o desenho em cima do dono e os tiros dos portais usam isto)
iconeArma6 = function (x, y, A) { luz3(x, y, 10, A.cor || '#ffd860', 0.3); arma9(A.ic, A.cor, x, y, -0.5, 1); };

// ---------- invocação ----------
async function fxTesouro9(u, A, i) {
  if (AR.auto) return; const x = cxu(u), y0 = cyu(u) - 8, c = A.cor, L = i >= 4, E = i >= 3;
  if (typeof sfx7 === 'function') sfx7(L ? 'ceu' : 'cristal');
  fx7({ max: 56, d: f => { const k = f.t / 56, up = Math.min(1, f.t / 30), y = y0 - 26 * (1 - Math.pow(1 - up, 3)), giro = (1 - up) * 14 + f.t * 0.02;
    if (L && f.t < 40) { bx.fillStyle = 'rgba(10,6,20,' + (0.45 * Math.sin(f.t / 40 * Math.PI)) + ')'; bx.fillRect(0, 0, W, H); }
    // pilar de luz
    bx.save(); bx.globalCompositeOperation = 'lighter'; const al = Math.max(0, 1 - k * 1.1); bx.globalAlpha = al * 0.55; bx.fillStyle = c; bx.fillRect(Math.round(x - 5 - (E ? 3 : 0)), 0, 10 + (E ? 6 : 0), Math.round(y0)); bx.globalAlpha = al; bx.fillStyle = '#ffffff'; bx.fillRect(Math.round(x - 1), 0, 2, Math.round(y0)); bx.restore();
    // anéis no chão e na arma
    for (let q = 0; q < (E ? 3 : 2); q++) { const r = ((f.t * 0.9 + q * 9) % 26); bx.globalAlpha = Math.max(0, 1 - r / 26) * 0.9; bx.strokeStyle = c; bx.lineWidth = 1; bx.beginPath(); bx.ellipse(x, y0 + 6, r, r * 0.4, 0, 0, 7); bx.stroke(); }
    bx.globalAlpha = 1; luz3(x, y, 16 + (L ? 10 : 0), c, 0.5);
    arma9(A.ic, c, x, y, giro, up < 1 ? 1 + (1 - up) * 0.4 : 1.25 + Math.sin(f.t / 4) * 0.05);
    if (f.t % 2 === 0) P7({ x: x + (Math.random() - 0.5) * 14, y: y + (Math.random() - 0.5) * 14, vy: -0.5, life: 20, s: 1, c: Math.random() < 0.5 ? c : '#ffffff', glow: true });
    if (E && f.t % 5 < 2) raio7(x + Math.sin(f.t * 7) * 18, y - 26, x, y, c, 1);
    if (L && f.t === 30) { shake(6); for (let q = 0; q < 26; q++) P7({ x, y, vx: Math.cos(q) * (1 + Math.random() * 2), vy: Math.sin(q) * 1.5 - 1.5, ay: 0.08, life: 40, s: 2, c: q % 3 ? '#ffd860' : '#ffffff', glow: true }); }
    if (L && f.t >= 28 && f.t < 34) { bx.fillStyle = 'rgba(255,240,200,' + (0.5 - (f.t - 28) * 0.08) + ')'; bx.fillRect(0, 0, W, H); } } });
  await wait(L ? 44 : 34);
}

// ---------- impacto por arma ----------
function impactoArma9(ic, c, x, y, ang) {
  const N = (n, f) => { for (let q = 0; q < n; q++) f(q); };
  if (ic === 'faca') { N(3, q => fx7({ max: 10, d: f => { if (f.t < q * 2) return; const k = (f.t - q * 2) / 8; bx.globalAlpha = Math.max(0, 1 - k); bx.strokeStyle = '#ffffff'; bx.lineWidth = 1; bx.beginPath(); bx.moveTo(x - 9 + q * 3, y - 8 + q); bx.lineTo(x + 7 + q * 3, y + 6 - q * 2); bx.stroke(); bx.globalAlpha = 1; } })); N(8, q => P7({ x, y, vx: Math.cos(q * 0.8) * 1.5, vy: Math.sin(q * 0.8) * 1.5, life: 10, s: 1, c: '#ffffff', glow: true })); }
  else if (ic === 'lanca') { fx7({ max: 12, d: f => { const k = f.t / 12; bx.globalAlpha = 1 - k; bx.fillStyle = c; bx.save(); bx.translate(x, y); bx.rotate(ang); bx.fillRect(-4, -1, 26 * (0.4 + k), 2); bx.fillStyle = '#ffffff'; bx.fillRect(0, 0, 22 * (0.4 + k), 1); bx.restore(); bx.globalAlpha = 1; } }); N(6, q => P7({ x, y, vx: Math.cos(ang) * (2 + q * 0.4) + (Math.random() - 0.5), vy: Math.sin(ang) * (2 + q * 0.4) + (Math.random() - 0.5), life: 12, s: 1, c, glow: true })); }
  else if (ic === 'machado') { shake(4); N(12, q => P7({ x, y: y + 6, vx: (Math.random() - 0.5) * 3, vy: -1.5 - Math.random() * 2, ay: 0.15, life: 24, s: 2, c: q % 3 ? '#8a6a48' : c })); fx7({ max: 14, d: f => { bx.globalAlpha = 1 - f.t / 14; bx.strokeStyle = c; bx.lineWidth = 2; bx.beginPath(); bx.ellipse(x, y + 6, 4 + f.t * 1.5, (4 + f.t * 1.5) * 0.4, 0, 0, 7); bx.stroke(); bx.globalAlpha = 1; } }); }
  else if (ic === 'espada') { shake(3); fx7({ max: 14, d: f => { const k = f.t / 14; bx.globalAlpha = 1 - k; bx.strokeStyle = c; bx.lineWidth = 3; bx.beginPath(); bx.arc(x, y, 14, -2.4 + k * 0.6, 0.6 + k * 0.6); bx.stroke(); bx.strokeStyle = '#ffffff'; bx.lineWidth = 1; bx.beginPath(); bx.arc(x, y, 14, -2.2 + k * 0.6, 0.4 + k * 0.6); bx.stroke(); bx.globalAlpha = 1; } }); N(10, q => P7({ x: x + (Math.random() - 0.5) * 16, y, vx: (Math.random() - 0.5) * 1.5, vy: -1 - Math.random(), life: 26, s: 1, c: q % 2 ? '#ff8a30' : '#ffd860', glow: true })); }
  else if (ic === 'cetro') { fx7({ max: 12, d: f => { if (f.t % 4 < 3) { raio7(x, y - 70, x, y, '#ffd860', 3); if (f.t < 6) raio7(x + 4, y - 60, x, y, '#ffffff', 1); } luz3(x, y, 20, '#ffd860', 0.5 * (1 - f.t / 12)); } }); shake(4); N(14, q => P7({ x, y, vx: Math.cos(q * 0.45) * 2, vy: Math.sin(q * 0.45) * 2, life: 18, s: 2, c: q % 2 ? '#ffd860' : '#ffffff', glow: true })); }
  else { N(6, q => P7({ x, y, vx: (Math.random() - 0.5) * 2.5, vy: -1.5 - Math.random(), ay: 0.15, life: 22, s: 1, c: '#ffd860', glow: true })); }
  if (typeof sfx7 === 'function') sfx7({ faca: 'estilhaco', lanca: 'disparo', machado: 'impacto', espada: 'fogareu', cetro: 'trovao', moeda: 'cristal' }[ic] || 'impacto');
}

// ---------- o golpe com a arma: ela voa em arco até o alvo ----------
{ const _g9 = golpe; golpe = async function (a, d, pow, mag, longe) {
  const A = a && a.armaT6;
  if (!AR || AR.auto || !A || !d || armaDe(a) !== A || (AR.tk - (a._sw9 || -99)) < 8) return _g9.apply(this, arguments);
  a._sw9 = AR.tk;
  const x0 = cxu(a) + 9, y0 = cyu(a) - 20, x1 = cxu(d), y1 = cyu(d) - 10, dur = 12, lado = x1 >= x0 ? 1 : -1, ang = Math.atan2(y1 - y0, x1 - x0);
  if (typeof sfx7 === 'function') sfx7('vento');
  await new Promise(res => fx7({ max: dur + 1, d: f => { const k = Math.min(1, f.t / dur), x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 14;
    // rastro em meia-lua
    P7({ x, y, life: 10, s: 2, c: A.cor, glow: true, encolhe: true }); P7({ x: x + (Math.random() - 0.5) * 4, y: y + (Math.random() - 0.5) * 4, life: 8, s: 1, c: '#ffffff', glow: true });
    bx.globalAlpha = 1; luz3(x, y, 10, A.cor, 0.4);
    const giro = A.ic === 'lanca' || A.ic === 'cetro' ? ang + Math.PI / 4 : -0.8 * lado + k * 2.6 * lado;
    arma9(A.ic, A.cor, x, y, giro, 1.2);
    if (f.t >= dur) res(); } }));
  impactoArma9(A.ic, A.cor, x1, y1, ang);
  return _g9.apply(this, arguments);
}; }
// no corpo: rastro de brilho embaixo da arma que flutua
{ const _h9 = desenhaHud6; desenhaHud6 = function () { const r = _h9.apply(this, arguments);
  try { if (AR && AR.tk % 3 === 0) for (const u of AR.u) if (u.armaT6 && u.hp > 0 && AR.rodada <= u.armaT6.ate) P7({ x: cxu(u) + 9 + (Math.random() - 0.5) * 8, y: cyu(u) - 16, vy: -0.3, life: 16, s: 1, c: u.armaT6.cor, glow: true }); } catch (e) { }
  return r; }; }
