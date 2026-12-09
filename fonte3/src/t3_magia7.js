// ================= AS MAGIAS DO GRIMÓRIO, BONITAS DE VERDADE (pedido do usuário: "melhorar o visual das magias do
// grimório... efeitos elaborados, como o buraco negro sugando inimigos e elementos do mapa, árvores e pedras, magia de
// vento cortante cortando as coisas, efeitos de explosão, quando usar o eco ter vários círculos mágicos disparando a
// magia... tudo bem elaborado mesmo").
// COMO FICOU: toda página do grimório agora tem 3 tempos antes do dano:
//  1) O CÍRCULO: um círculo mágico grande no chão de quem lança (3 anéis girando em sentidos opostos, runas, a cor do
//     sigilo; com dois sigilos, o anel de dentro é do segundo), coluna de luz e faíscas subindo.
//     ECO (a marca Eco, ou o Eco de Página da moça): 3 a 5 CÍRCULOS aparecem no ar em volta e DISPARAM em sequência.
//  2) O CAMINHO: projétil com rastro (Dardo/Âncora/Chave/Corrente), onda que corre casa a casa (Onda), anel de choque
//     (Coro), glifo afundando (Mina).
//  3) O IMPACTO, por sigilo:
//     BRASA explosão (bola de fogo, brasas, fumaça, anel de choque, chão chamuscado) · PÓLVORA explosões em cadeia que
//     ESTILHAÇAM as pedras da área · GEADA estacas de gelo brotando e estilhaçando · SEIVA cipós crescendo, folhas e
//     flores · FAÍSCA raios caindo do céu com clarão · FULIGEM/SOMBRA tentáculos e fumaça escura · AREIA redemoinho ·
//     SAL cristais estourando · ÂMBAR hexágonos de resina que se cristalizam e partem · CANTO notas e ondas de som ·
//     CÉU pilar de luz e plumas · VENTO lâminas em meia-lua CORTANDO: as árvores da área caem cortadas e as pedras se
//     partem (o terreno muda de verdade) · VÃO um BURACO NEGRO: anel de acreção, o chão se dobra, e árvores e pedras
//     da área são ARRANCADAS e sugadas em espiral (somem do mapa); os inimigos são puxados (a regra do Vão).
//  O tamanho (pequeno/médio/grande) aumenta tudo. Fica mais lento? ~1 s a mais por página; vale.

const MG7 = { ps: [], fx: [], decal: [] };
const P7 = (o) => { if (MG7.ps.length < 900) MG7.ps.push(Object.assign({ vx: 0, vy: 0, ax: 0, ay: 0, drag: 1, life: 30, s: 2, c: '#fff', glow: false, t: 0, rot: 0, vr: 0 }, o)); };
const rr7 = (a, b) => a + Math.random() * (b - a);
const cores7 = { brasa: ['#ffe080', '#ffa040', '#ff5a20', '#a02010'], polvora: ['#fff0b0', '#ffb040', '#ff6a3a', '#6a2a1a'], geada: ['#ffffff', '#cff6ff', '#8fe3ff', '#4a9ad8'], seiva: ['#e8ffd0', '#8aff9a', '#3aa85a', '#1e6a30'],
  faisca: ['#ffffff', '#fff6a0', '#ffe066', '#c8a020'], fuligem: ['#9a90a8', '#6a6070', '#3a3440', '#1a1820'], areia: ['#fff0c8', '#e0c890', '#b89a60', '#7a6040'], sal: ['#ffffff', '#f4f0e8', '#d8e8f0', '#a8c0d0'],
  ambar: ['#fff0b0', '#ffd060', '#ffb040', '#a86a10'], sombra: ['#d0a8ff', '#7a5aa8', '#4a2a78', '#1a0a2a'], vento: ['#ffffff', '#e8fff8', '#bff0e0', '#8ad8c0'], canto: ['#ffffff', '#ffd0f0', '#ff9ad8', '#c86aa8'],
  ceu: ['#ffffff', '#fffbe0', '#fff0b0', '#e8c870'], vao: ['#ffffff', '#e8c8ff', '#c890ff', '#5a2a9a'] };
const cor7 = (el, i) => (cores7[el] || cores7.ambar)[i];
const cxC7 = x => cx3(x), cyC7 = (x, y) => pyc(x, y) - 6;

// ---------- desenho (por cima do mundo, antes do HUD) ----------
function desenhaMagia7() {
  if (!AR) { MG7.ps.length = 0; MG7.fx.length = 0; MG7.decal.length = 0; return; }
  // marcas no chão (chamuscado, gelo, flores)
  for (let i = MG7.decal.length - 1; i >= 0; i--) { const d = MG7.decal[i]; d.t++; const a = Math.min(1, (d.max - d.t) / 60) * d.a; if (d.t > d.max) { MG7.decal.splice(i, 1); continue; } bx.globalAlpha = a; bx.fillStyle = d.c; bx.beginPath(); bx.ellipse(d.x, d.y, d.r, d.r * 0.45, 0, 0, 7); bx.fill(); bx.globalAlpha = 1; }
  // efeitos "grandes" (círculos, buraco negro, raios...)
  for (let i = MG7.fx.length - 1; i >= 0; i--) { const f = MG7.fx[i]; f.t++; if (f.d(f) === false || f.t > (f.max || 999)) MG7.fx.splice(i, 1); }
  // partículas
  const L = MG7.ps;
  for (let i = L.length - 1; i >= 0; i--) { const p = L[i]; p.t++; if (p.t > p.life) { L.splice(i, 1); continue; }
    if (p.alvo) { const dx = p.alvo.x - p.x, dy = p.alvo.y - p.y, d = Math.hypot(dx, dy) || 1, f = p.puxa || 0.4; p.vx += dx / d * f - dy / d * f * (p.giro || 0); p.vy += dy / d * f + dx / d * f * (p.giro || 0); if (d < 4) { p.t = p.life; continue; } }
    p.vx = (p.vx + p.ax) * p.drag; p.vy = (p.vy + p.ay) * p.drag; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    const k = 1 - p.t / p.life, a = (p.fade === false ? 1 : Math.min(1, k * 1.6)) * (p.a ?? 1);
    if (p.img) { bx.save(); bx.globalAlpha = a; bx.translate(p.x, p.y); bx.rotate(p.rot); const sc = (p.sc ?? 1) * (p.encolhe ? Math.max(0.05, k) : 1); bx.scale(sc, sc); bx.drawImage(p.img, -p.img.width / 2, -p.img.height / 2); bx.restore(); continue; }
    if (p.glow) bx.globalCompositeOperation = 'lighter';
    bx.globalAlpha = a; const c = Array.isArray(p.c) ? p.c[Math.min(p.c.length - 1, Math.floor((1 - k) * p.c.length))] : p.c;
    if (p.tipo === 'risco') { bx.strokeStyle = c; bx.lineWidth = p.s; bx.beginPath(); bx.moveTo(p.x, p.y); bx.lineTo(p.x - p.vx * (p.cauda || 3), p.y - p.vy * (p.cauda || 3)); bx.stroke(); }
    else if (p.tipo === 'fumaca') { const r = p.s * (1 + (1 - k) * (p.cresce || 2)); bx.fillStyle = c; bx.beginPath(); bx.arc(p.x, p.y, r, 0, 7); bx.fill(); }
    else if (p.tipo === 'nota') { bx.fillStyle = c; bx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); bx.fillRect(Math.round(p.x) + 1, Math.round(p.y) - 5, 1, 5); bx.fillRect(Math.round(p.x) + 2, Math.round(p.y) - 5, 2, 1); }
    else if (p.tipo === 'caco') { bx.save(); bx.translate(p.x, p.y); bx.rotate(p.rot); bx.fillStyle = c; bx.beginPath(); bx.moveTo(0, -p.s); bx.lineTo(p.s * 0.6, p.s * 0.6); bx.lineTo(-p.s * 0.6, p.s * 0.4); bx.fill(); bx.restore(); }
    else if (p.tipo === 'folha') { bx.save(); bx.translate(p.x, p.y); bx.rotate(p.rot); bx.fillStyle = c; bx.fillRect(-2, -1, 4, 2); bx.fillRect(-1, -2, 2, 4); bx.restore(); }
    else { const s = Math.max(1, Math.round(p.s * (p.encolhe ? k : 1))); bx.fillStyle = c; bx.fillRect(Math.round(p.x - s / 2), Math.round(p.y - s / 2), s, s); }
    bx.globalAlpha = 1; bx.globalCompositeOperation = 'source-over'; bx.lineWidth = 1;
  }
}
{ const _da7 = drawArena3; drawArena3 = function () { _da7.apply(this, arguments); try { desenhaMagia7(); } catch (e) { MG7.ps.length = 0; MG7.fx.length = 0; } }; }

// ---------- peças de desenho ----------
function circuloMagico7(x, y, R, c1, c2, f, alpha = 1, achata = 0.45, semBrilho = false) {
  const t = f.t, ab = Math.min(1, t / 12) * alpha;
  bx.save(); bx.globalAlpha = ab; bx.globalCompositeOperation = 'lighter';
  if (!semBrilho) { const g = bx.createRadialGradient(x, y, 0, x, y, R * 1.3); g.addColorStop(0, c1 + '55'); g.addColorStop(1, c1 + '00'); bx.fillStyle = g; bx.beginPath(); bx.ellipse(x, y, R * 1.3, R * 1.3 * achata, 0, 0, 7); bx.fill(); } else { bx.fillStyle = 'rgba(10,6,20,0.55)'; bx.globalCompositeOperation = 'source-over'; bx.beginPath(); bx.ellipse(x, y, R, R * achata, 0, 0, 7); bx.fill(); bx.globalCompositeOperation = 'lighter'; }
  const anel = (r, cor, rot, n, tipo) => { bx.strokeStyle = cor; bx.lineWidth = 1; bx.beginPath(); bx.ellipse(x, y, r, r * achata, 0, 0, 7); bx.stroke();
    for (let i = 0; i < n; i++) { const a = rot + i / n * Math.PI * 2, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * achata; bx.fillStyle = cor;
      if (tipo === 0) bx.fillRect(Math.round(px) - 1, Math.round(py) - 1, 3, 2); else if (tipo === 1) { bx.fillRect(Math.round(px), Math.round(py) - 2, 1, 4); bx.fillRect(Math.round(px) - 1, Math.round(py), 3, 1); } else bx.fillRect(Math.round(px), Math.round(py), 2, 2); } };
  const rot = t * 0.04;
  anel(R, c1, rot, 12, 0); anel(R * 0.78, c2 || c1, -rot * 1.4, 8, 1); anel(R * 0.5, c1, rot * 2, 6, 2);
  // a estrela de dentro (hexagrama girando)
  bx.strokeStyle = c2 || c1; bx.beginPath(); for (let i = 0; i <= 6; i++) { const a = -rot * 0.8 + i * Math.PI * 2 / 3 * (i % 2 ? 1 : 1), px = x + Math.cos(a + (i % 2) * Math.PI / 3) * R * 0.5, py = y + Math.sin(a + (i % 2) * Math.PI / 3) * R * 0.5 * achata; if (i) bx.lineTo(px, py); else bx.moveTo(px, py); } bx.stroke();
  bx.restore();
}
function raio7(x0, y0, x1, y1, c, w = 2) {   // relâmpago serrilhado
  const pts = [[x0, y0]], n = Math.max(4, Math.floor(Math.hypot(x1 - x0, y1 - y0) / 8)); for (let i = 1; i < n; i++) { const k = i / n; pts.push([x0 + (x1 - x0) * k + rr7(-5, 5), y0 + (y1 - y0) * k + rr7(-3, 3)]); } pts.push([x1, y1]);
  bx.save(); bx.globalCompositeOperation = 'lighter'; for (const [lw, cc, a] of [[w + 4, c, 0.25], [w + 1, c, 0.7], [1, '#ffffff', 1]]) { bx.globalAlpha = a; bx.strokeStyle = cc; bx.lineWidth = lw; bx.beginPath(); pts.forEach(([a1, b1], i) => i ? bx.lineTo(a1, b1) : bx.moveTo(a1, b1)); bx.stroke(); } bx.restore();
}
// "fotografia" de uma árvore da arena (para ela voar inteira)
function fotoArvore7(i) { const c = mk(24, 30), g = c.getContext('2d'), old = bx; bx = g; try { arvoreArena3(12, 28, 0, i, false); } finally { bx = old; } return c; }
const fx7 = (o) => { MG7.fx.push(Object.assign({ t: 0 }, o)); };
const esperaFx7 = (n) => wait(n);

// ---------- 1) O CÍRCULO ----------
async function fxCirculo7(u, p, eco) {
  const E1 = ELX3[p.e1], E2 = p.e2 && ELX3[p.e2], c1 = E1.c, c2 = E2 ? E2.c : null, R = 14 + (p.t === 'g' ? 6 : p.t === 'm' ? 3 : 0), x = cxu(u), y = cyu(u) + 2;
  fx7({ max: 70, d: f => { const fim = f.t > 50 ? 1 - (f.t - 50) / 20 : 1; circuloMagico7(x, y, R, c1, c2, f, fim);
    if (f.t < 46) { bx.save(); bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = 0.25 * fim * Math.min(1, f.t / 10); const g = bx.createLinearGradient(0, y - 60, 0, y); g.addColorStop(0, c1 + '00'); g.addColorStop(1, c1); bx.fillStyle = g; bx.fillRect(x - R * 0.5, y - 60, R, 60); bx.restore(); }
    if (f.t % 2 === 0 && f.t < 40) { const a = Math.random() * 6.28; P7({ x: x + Math.cos(a) * R, y: y + Math.sin(a) * R * 0.45, vy: rr7(-1.2, -0.5), life: 30, s: 2, c: [c2 || c1, c1, '#ffffff'], glow: true, encolhe: true }); } } });
  sfx('rune'); await esperaFx7(18);
  if (eco) {   // vários círculos no ar, em leque
    const n = p.t === 'g' ? 5 : p.t === 'm' ? 4 : 3, L = [];
    for (let i = 0; i < n; i++) { const a = Math.PI + (i + 0.5) / n * Math.PI, cx = x + Math.cos(a) * 26, cy = y - 22 + Math.sin(a) * 12; L.push([cx, cy]); const d0 = i * 4;
      fx7({ max: 90, d: f => { if (f.t < d0) return; const ff = { t: f.t - d0 }; circuloMagico7(cx, cy, 10, c1, c2, ff, f.t > 70 ? 1 - (f.t - 70) / 20 : 1, 0.95, true); } }); }
    await esperaFx7(14); return L;
  }
  return null;
}
// ---------- 2) O CAMINHO ----------
async function fxCaminho7(u, p, x, y, casas, origens) {
  const E1 = ELX3[p.e1], c = E1.c, el = p.e1, tx = cxC7(x), ty = cyC7(x, y);
  const proj = async (ox, oy, ax, ay, dur, sz) => { const t0 = { v: 0 }; fx7({ max: dur + 2, d: f => { const k = Math.min(1, f.t / dur), X = ox + (ax - ox) * k, Y = oy + (ay - oy) * k - Math.sin(k * Math.PI) * 10;
      bx.save(); bx.globalCompositeOperation = 'lighter'; luz3(X, Y, 10 + sz * 3, c, 0.6); bx.fillStyle = '#ffffff'; bx.fillRect(Math.round(X) - 1, Math.round(Y) - 1, 3, 3); bx.restore();
      for (let i = 0; i < 2; i++) P7({ x: X, y: Y, vx: rr7(-0.4, 0.4), vy: rr7(-0.4, 0.4), life: 16, s: sz, c: [cor7(el, 0), cor7(el, 1), cor7(el, 2)], glow: true, encolhe: true });
      void t0; } }); await esperaFx7(dur); };
  if (origens) { for (let i = 0; i < origens.length; i++) { const [ox, oy] = origens[i], ax = tx + rr7(-6, 6), ay = ty + rr7(-4, 4); sfx('blipTri', 900 + i * 120); fx7({ max: 8, d: f => { bx.save(); bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = 1 - f.t / 8; bx.strokeStyle = c; bx.lineWidth = 3; bx.beginPath(); bx.moveTo(ox, oy); bx.lineTo(ax, ay); bx.stroke(); bx.strokeStyle = '#ffffff'; bx.lineWidth = 1; bx.stroke(); bx.restore(); } }); proj(ox, oy, ax, ay, 12, 2); await esperaFx7(5); } await esperaFx7(10); return; }
  const F = FORMA3G[p.f];
  if (p.f === 'dardo' || p.f === 'ancora' || p.f === 'chave' || p.f === 'corrente') { await proj(cxu(u), cyu(u) - 10, tx, ty, p.f === 'ancora' ? 16 : 11, p.f === 'ancora' ? 3 : 2); return; }
  if (F.linha || p.f === 'onda') { for (const [a, b] of casas) { const X = cxC7(a), Y = cyC7(a, b); for (let i = 0; i < 6; i++) P7({ x: X + rr7(-6, 6), y: Y + rr7(-3, 3), vx: (a - u.x) * 0.6 + rr7(-0.3, 0.3), vy: rr7(-0.8, 0), life: 22, s: 2, c: [cor7(el, 0), cor7(el, 1), cor7(el, 2)], glow: true, encolhe: true }); await esperaFx7(2); } return; }
  if (F.coro) { const X = cxu(u), Y = cyu(u); fx7({ max: 24, d: f => { const r = f.t * 3.2; bx.save(); bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = 1 - f.t / 24; bx.strokeStyle = c; bx.lineWidth = 2; bx.beginPath(); bx.ellipse(X, Y, r, r * 0.5, 0, 0, 7); bx.stroke(); bx.restore(); } }); await esperaFx7(10); return; }
  if (F.mina) { fx7({ max: 30, d: f => { circuloMagico7(tx, ty + 4, 8 * (1 - f.t / 40), c, null, f, 1 - f.t / 30); } }); await esperaFx7(12); }
}
// ---------- 3) O IMPACTO ----------
async function fxImpacto7(u, p, x, y, casas, el, forca) {
  const tx = cxC7(x), ty = cyC7(x, y), C = i => cor7(el, i), big = forca;
  const porCasa = (fn) => casas.forEach(([a, b], i) => fn(cxC7(a), cyC7(a, b), a, b, i));
  switch (el) {
    case 'brasa': case 'polvora': {
      const n = el === 'polvora' ? Math.min(4, casas.length) : 1, pontos = el === 'polvora' ? casas.slice().sort(() => Math.random() - 0.5).slice(0, n) : [[x, y]];
      for (const [a, b] of pontos) { const X = cxC7(a), Y = cyC7(a, b), R = 10 + big * 6;
        fx7({ max: 22, d: f => { const k = f.t / 22; bx.save(); bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = 1 - k; const g = bx.createRadialGradient(X, Y, 0, X, Y, R * (0.4 + k)); g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, C(1)); g.addColorStop(1, C(2) + '00'); bx.fillStyle = g; bx.beginPath(); bx.arc(X, Y, R * (0.4 + k), 0, 7); bx.fill(); bx.strokeStyle = C(0); bx.lineWidth = 2; bx.beginPath(); bx.ellipse(X, Y + 4, R * 2 * k, R * k, 0, 0, 7); bx.stroke(); bx.restore(); } });
        for (let i = 0; i < 26 + big * 10; i++) { const a = Math.random() * 6.28, v = rr7(1, 3.5); P7({ x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.7 - 1, ay: 0.08, drag: 0.94, life: rr7(18, 34), s: rr7(1, 3), c: [C(0), C(1), C(2), C(3)], glow: true }); }
        for (let i = 0; i < 8 + big * 3; i++) P7({ tipo: 'fumaca', x: X + rr7(-6, 6), y: Y + rr7(-3, 3), vx: rr7(-0.3, 0.3), vy: rr7(-0.7, -0.3), drag: 0.98, life: rr7(40, 70), s: rr7(3, 5), cresce: 1.6, c: ['rgba(80,70,70,0.5)', 'rgba(60,55,60,0.35)', 'rgba(40,40,45,0.2)'] });
        MG7.decal.push({ x: X, y: Y + 4, r: R, c: '#1a1210', a: 0.45, t: 0, max: 360 }); shake(el === 'polvora' ? 7 : 4); sfx('brasa');
        if (el === 'polvora' || big >= 2) explodeTerreno7(a, b, el === 'polvora' ? 1 : 0);
        else { const c0 = cel3(a, b); if (c0.t === 'grama' || c0.t === 'terra') c0.t = 'queimada'; }
        await esperaFx7(el === 'polvora' ? 7 : 4); }
      if (el === 'polvora') for (const [a, b] of casas) { const c0 = cel3(a, b); if (c0.t === 'pedra') estilhacaPedra7(a, b); else if (c0.t === 'grama' && Math.random() < 0.6) c0.t = 'queimada'; }
      await esperaFx7(14); break; }
    case 'geada': {
      porCasa((X, Y, a, b, i) => { const d0 = i * 2, h = 10 + big * 5 + Math.random() * 6, w = 3 + Math.random() * 2;
        fx7({ max: 60 + d0, d: f => { const tt = f.t - d0; if (tt < 0) return; const k = Math.min(1, tt / 6), quebra = tt > 40;
          if (!quebra) { bx.fillStyle = C(2); bx.beginPath(); bx.moveTo(X - w, Y + 4); bx.lineTo(X, Y + 4 - h * k); bx.lineTo(X + w, Y + 4); bx.fill(); bx.fillStyle = C(0); bx.beginPath(); bx.moveTo(X - 1, Y + 3); bx.lineTo(X, Y + 4 - h * k * 0.9); bx.lineTo(X + 1, Y + 3); bx.fill();
            bx.fillStyle = C(1); bx.beginPath(); bx.moveTo(X + w - 1, Y + 4); bx.lineTo(X + w + 3, Y + 4 - h * 0.5 * k); bx.lineTo(X + w + 4, Y + 4); bx.fill(); }
          if (tt === 41) for (let j = 0; j < 7; j++) P7({ tipo: 'caco', x: X, y: Y - h / 2, vx: rr7(-1.8, 1.8), vy: rr7(-2.5, -0.5), ay: 0.14, life: 26, s: rr7(2, 3.5), vr: rr7(-0.3, 0.3), c: [C(0), C(1), C(2)] }); } });
        for (let j = 0; j < 4; j++) P7({ x: X + rr7(-7, 7), y: Y + rr7(-4, 4), vy: rr7(-0.3, -0.1), life: 60, s: 1, c: C(0), glow: true }); });
      sfx('geada'); await esperaFx7(24); break; }
    case 'seiva': {
      porCasa((X, Y, a, b, i) => { const curvas = 2 + big, d0 = i * 2;
        for (let j = 0; j < curvas; j++) { const lado = j % 2 ? 1 : -1, h = 12 + Math.random() * 8 + big * 3;
          fx7({ max: 56, d: f => { const tt = f.t - d0; if (tt < 0) return; const k = Math.min(1, tt / 16), al = f.t > 40 ? 1 - (f.t - 40) / 16 : 1; bx.globalAlpha = al; bx.strokeStyle = C(3); bx.lineWidth = 2; bx.beginPath(); bx.moveTo(X + lado * 2, Y + 4);
            const N = 10; for (let s = 1; s <= N * k; s++) { const q = s / N; bx.lineTo(X + lado * 2 + Math.sin(q * 5 + j) * 4 * lado, Y + 4 - q * h); } bx.stroke(); bx.strokeStyle = C(1); bx.lineWidth = 1; bx.stroke(); bx.lineWidth = 1;
            if (k >= 1) { bx.fillStyle = C(1); bx.fillRect(X + lado * 4, Y + 4 - h * 0.6, 3, 2); bx.fillStyle = '#ff9ac0'; bx.fillRect(X + lado * 2 + Math.sin(5 + j) * 4 * lado - 1, Y + 4 - h - 1, 3, 3); } bx.globalAlpha = 1; } }); }
        for (let j = 0; j < 5; j++) P7({ tipo: 'folha', x: X + rr7(-6, 6), y: Y - rr7(4, 16), vx: rr7(-0.4, 0.4), vy: rr7(-0.3, 0.2), ay: 0.02, life: 60, vr: rr7(-0.15, 0.15), c: [C(1), C(2)] });
        MG7.decal.push({ x: X, y: Y + 4, r: 6, c: '#3a8a3a', a: 0.35, t: 0, max: 300 }); });
      sfx('seiva'); await esperaFx7(26); break; }
    case 'faisca': {
      const alvos = casas.filter(([a, b], i) => i % (big > 1 ? 1 : 2) === 0 || unidadeEm(a, b));
      for (const [a, b] of alvos.slice(0, 7)) { const X = cxC7(a), Y = cyC7(a, b);
        fx7({ max: 10, d: f => { if (f.t % 3 !== 2) raio7(X + rr7(-10, 10), 0, X, Y, C(2), 2); if (f.t < 3) { bx.save(); bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = 0.25; bx.fillStyle = '#fffbe0'; bx.fillRect(0, 0, W, H); bx.restore(); } } });
        for (let i = 0; i < 12; i++) { const an = Math.random() * 6.28, v = rr7(1, 3); P7({ tipo: 'risco', x: X, y: Y, vx: Math.cos(an) * v, vy: Math.sin(an) * v - 1, ay: 0.12, life: 14, s: 1, c: [C(0), C(1), C(2)], glow: true }); }
        MG7.decal.push({ x: X, y: Y + 4, r: 5, c: '#2a2410', a: 0.4, t: 0, max: 240 }); shake(3); sfx('blipTri', 1800); await esperaFx7(4); }
      await esperaFx7(10); break; }
    case 'fuligem': case 'sombra': {
      porCasa((X, Y, a, b, i) => { const n = 2 + big;
        for (let j = 0; j < n; j++) { const lado = rr7(-1, 1), h = 14 + Math.random() * 8;
          fx7({ max: 46, d: f => { const k = Math.min(1, f.t / 12), al = f.t > 30 ? 1 - (f.t - 30) / 16 : 1; bx.globalAlpha = al * 0.9; bx.strokeStyle = C(3); bx.lineWidth = 3; bx.beginPath(); bx.moveTo(X + lado * 5, Y + 5);
            for (let s = 1; s <= 8 * k; s++) { const q = s / 8; bx.lineTo(X + lado * 5 + Math.sin(q * 6 + f.t * 0.15 + j) * 5, Y + 5 - q * h); } bx.stroke(); bx.strokeStyle = C(1); bx.lineWidth = 1; bx.stroke(); bx.globalAlpha = 1; } }); }
        for (let j = 0; j < 4; j++) P7({ tipo: 'fumaca', x: X + rr7(-5, 5), y: Y + rr7(-2, 2), vx: rr7(-0.2, 0.2), vy: rr7(-0.5, -0.2), drag: 0.98, life: rr7(40, 60), s: rr7(2, 4), cresce: 1.4, c: [C(2) + 'aa', C(3) + '88', C(3) + '33'] }); });
      sfx('rune'); await esperaFx7(24); break; }
    case 'areia': {
      fx7({ max: 50, d: f => { if (f.t % 1 === 0 && f.t < 36) for (let i = 0; i < 3 + big; i++) { const an = Math.random() * 6.28, r = 6 + big * 6; P7({ x: tx + Math.cos(an) * r, y: ty + Math.sin(an) * r * 0.5, alvo: { x: tx, y: ty - 10 }, giro: 0.9, puxa: 0.18, drag: 0.92, life: 30, s: rr7(1, 2), c: [C(0), C(1), C(2)] }); } } });
      sfx('rumble'); await esperaFx7(30); break; }
    case 'sal': case 'ambar': {
      porCasa((X, Y, a, b, i) => { const hexa = el === 'ambar';
        fx7({ max: 40, d: f => { const k = Math.min(1, f.t / 10), al = f.t > 26 ? 1 - (f.t - 26) / 14 : 1; bx.save(); bx.globalAlpha = al; bx.fillStyle = C(2); bx.strokeStyle = C(0);
          if (hexa) { const R = 6 * k + big; bx.beginPath(); for (let s = 0; s <= 6; s++) { const an = s / 6 * 6.28 + 0.5; s ? bx.lineTo(X + Math.cos(an) * R, Y - 4 + Math.sin(an) * R) : bx.moveTo(X + Math.cos(an) * R, Y - 4 + Math.sin(an) * R); } bx.globalAlpha = al * 0.55; bx.fill(); bx.globalAlpha = al; bx.stroke(); }
          else for (let s = 0; s < 3; s++) { const hh = (8 + s * 3) * k, xx = X - 4 + s * 4; bx.beginPath(); bx.moveTo(xx - 2, Y + 4); bx.lineTo(xx, Y + 4 - hh); bx.lineTo(xx + 2, Y + 4); bx.fill(); }
          bx.restore(); if (f.t === 27) for (let j = 0; j < 8; j++) P7({ tipo: 'caco', x: X, y: Y - 4, vx: rr7(-1.6, 1.6), vy: rr7(-2, -0.4), ay: 0.12, life: 24, s: rr7(1.5, 3), vr: rr7(-0.3, 0.3), c: [C(0), C(1), C(2)], glow: hexa }); } }); });
      sfx('rune'); await esperaFx7(30); break; }
    case 'canto': {
      fx7({ max: 40, d: f => { for (let r = 0; r < 3; r++) { const rr = ((f.t * 1.4 + r * 12) % 36) + 2; bx.save(); bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = (1 - rr / 38) * 0.8; bx.strokeStyle = C(2); bx.beginPath(); bx.ellipse(tx, ty, rr * (1 + big * 0.3), rr * 0.5 * (1 + big * 0.3), 0, 0, 7); bx.stroke(); bx.restore(); } } });
      for (let i = 0; i < 10 + big * 4; i++) P7({ tipo: 'nota', x: tx + rr7(-14, 14), y: ty + rr7(-4, 4), vx: rr7(-0.4, 0.4), vy: rr7(-0.9, -0.4), life: rr7(30, 50), c: [C(0), C(1), C(2)] });
      sfx('heal'); await esperaFx7(26); break; }
    case 'ceu': {
      fx7({ max: 36, d: f => { const k = f.t < 6 ? f.t / 6 : f.t > 24 ? 1 - (f.t - 24) / 12 : 1, w = (10 + big * 6) * k; bx.save(); bx.globalCompositeOperation = 'lighter'; const g = bx.createLinearGradient(tx - w, 0, tx + w, 0); g.addColorStop(0, C(2) + '00'); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, C(2) + '00'); bx.globalAlpha = 0.85; bx.fillStyle = g; bx.fillRect(tx - w, 0, w * 2, ty + 6); bx.restore(); } });
      for (let i = 0; i < 14; i++) P7({ x: tx + rr7(-12, 12), y: ty - rr7(0, 40), vx: rr7(-0.3, 0.3), vy: rr7(0.2, 0.6), life: 50, s: 2, c: [C(0), C(1)], glow: true });
      sfx('save'); await esperaFx7(26); break; }
    case 'vento': {
      // lâminas em meia-lua cortando a área; árvores caem cortadas; pedras partem
      const n = 3 + big * 2;
      for (let i = 0; i < n; i++) { const yy = ty + rr7(-14, 14), dir = i % 2 ? -1 : 1, x0 = tx - dir * 70;
        fx7({ max: 22, d: f => { const k = f.t / 18, X = x0 + dir * 140 * k; if (k > 1) return; bx.save(); bx.globalCompositeOperation = 'lighter'; bx.strokeStyle = C(0); bx.lineWidth = 2; bx.globalAlpha = 0.9; bx.beginPath(); bx.ellipse(X, yy, 8, 14, 0, dir > 0 ? -1.2 : 1.94, dir > 0 ? 1.2 : 4.34); bx.stroke(); bx.globalAlpha = 0.35; bx.lineWidth = 1; bx.beginPath(); bx.moveTo(X - dir * 30, yy); bx.lineTo(X, yy); bx.stroke(); bx.restore();
          if (f.t % 2 === 0) P7({ tipo: 'risco', x: X, y: yy + rr7(-8, 8), vx: dir * 3, vy: 0, life: 8, s: 1, c: C(1), cauda: 3, glow: true }); } }); await esperaFx7(3); }
      for (const [a, b] of casas) { const c0 = cel3(a, b), X = cxC7(a), Y = cyC7(a, b);
        if (c0.t === 'arvore') { const img = fotoArvore7(a * 13 + b); c0.t = 'grama'; c0.fogoArv = false;
          P7({ img, x: X, y: Y - 8, vx: rr7(-0.6, 0.6) || 0.5, vy: -1.2, ay: 0.12, vr: (Math.random() < 0.5 ? -1 : 1) * 0.08, life: 40, fade: true });
          for (let j = 0; j < 10; j++) P7({ tipo: 'folha', x: X + rr7(-6, 6), y: Y - rr7(6, 18), vx: rr7(-1.2, 1.2), vy: rr7(-1, 0.2), ay: 0.03, life: 50, vr: rr7(-0.2, 0.2), c: ['#4a8a46', '#2f6a38'] });
          MG7.decal.push({ x: X, y: Y + 4, r: 3, c: '#7a5030', a: 0.9, t: 0, max: 900 }); }
        if (c0.t === 'pedra') { const P = pedraArt(c0.v); c0.t = 'grama'; for (const dx of [-1, 1]) P7({ img: P, x: X + dx * 3, y: Y - 4, vx: dx * 1.2, vy: -1.4, ay: 0.15, vr: dx * 0.15, life: 30, sc: 0.6 }); for (let j = 0; j < 6; j++) P7({ tipo: 'caco', x: X, y: Y - 2, vx: rr7(-1.5, 1.5), vy: rr7(-2, -0.5), ay: 0.12, life: 22, s: 2, c: ['#c8c0c8', '#8a8490'] }); } }
      sfx('swing'); await esperaFx7(20); break; }
    case 'vao': {
      // o BURACO NEGRO
      const R = 8 + big * 4, raioSuga = 2 + big;
      fx7({ max: 70, d: f => { const k = f.t < 10 ? f.t / 10 : f.t > 56 ? Math.max(0, 1 - (f.t - 56) / 14) : 1, r = R * k;
        bx.save(); bx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 2; i++) { bx.strokeStyle = i ? C(2) : C(1); bx.globalAlpha = 0.8 * k; bx.lineWidth = 2 - i; bx.beginPath(); bx.ellipse(tx, ty - 6, r * (1.9 + i * 0.5), r * (0.6 + i * 0.2), f.t * 0.05, 0, 7); bx.stroke(); }
        const g = bx.createRadialGradient(tx, ty - 6, r * 0.6, tx, ty - 6, r * 3); g.addColorStop(0, C(2) + 'aa'); g.addColorStop(1, C(3) + '00'); bx.fillStyle = g; bx.globalAlpha = 0.6 * k; bx.beginPath(); bx.arc(tx, ty - 6, r * 3, 0, 7); bx.fill(); bx.restore();
        bx.fillStyle = '#05000a'; bx.beginPath(); bx.arc(tx, ty - 6, r, 0, 7); bx.fill(); bx.strokeStyle = '#ffffff'; bx.globalAlpha = 0.7 * k; bx.beginPath(); bx.arc(tx, ty - 6, r + 0.5, 0, 7); bx.stroke(); bx.globalAlpha = 1;
        if (f.t < 54) for (let i = 0; i < 4; i++) { const an = Math.random() * 6.28, d = rr7(30, 60); P7({ x: tx + Math.cos(an) * d, y: ty - 6 + Math.sin(an) * d * 0.6, alvo: { x: tx, y: ty - 6 }, giro: 1.2, puxa: 0.35, drag: 0.9, life: 50, s: rr7(1, 2), c: [C(1), C(2), C(0)], glow: true }); } } });
      await esperaFx7(10);
      // árvores e pedras perto do centro são ARRANCADAS e sugadas
      const L = []; for (let b = 0; b < ROWS; b++) for (let a = 0; a < COLS; a++) { const c0 = cel3(a, b); if ((c0.t === 'arvore' || c0.t === 'pedra') && Math.max(Math.abs(a - x), Math.abs(b - y)) <= raioSuga) L.push([a, b, c0]); }
      for (const [a, b, c0] of L) { const X = cxC7(a), Y = cyC7(a, b), img = c0.t === 'arvore' ? fotoArvore7(a * 13 + b) : pedraArt(c0.v);
        if (c0.t === 'arvore') for (let j = 0; j < 6; j++) P7({ tipo: 'folha', x: X, y: Y - 10, alvo: { x: tx, y: ty - 6 }, giro: 1, puxa: 0.3, drag: 0.92, life: 50, vr: 0.3, c: ['#4a8a46', '#2f6a38'] });
        c0.t = 'grama'; c0.fogoArv = false; MG7.decal.push({ x: X, y: Y + 4, r: 5, c: '#2a1a10', a: 0.5, t: 0, max: 600 });
        P7({ img, x: X, y: Y - 8, alvo: { x: tx, y: ty - 6 }, giro: 1.1, puxa: 0.28, drag: 0.93, vr: 0.25, life: 70, encolhe: true, sc: 1 }); await esperaFx7(2); }
      sfx('rumble'); shake(5); await esperaFx7(38); break; }
  }
}
// ---------- a EXPLOSÃO muda o cenário (pedido: "a explosão, como a pólvora, também deveria mudar o cenário, queimando,
// explodindo e abrindo buracos") ----------
// CRATERA: chão novo ('cratera'): buraco escuro com borda chamuscada e entulho; anda-se por ela, e onde o chão era alto
// ela afunda um degrau (muda altura e visão). PÓLVORA: cada explosão abre cratera; árvore no ponto EXPLODE em pedaços em
// chamas; pedras da área ESTILHAÇAM; árvores em volta PEGAM FOGO; capim em volta vira queimado. BRASA: o centro queima;
// a brasa GRANDE também abre cratera.
function estilhacaPedra7(a, b) { const c0 = cel3(a, b), X = cxC7(a), Y = cyC7(a, b), P = pedraArt(c0.v); c0.t = 'cratera';
  for (let i = 0; i < 4; i++) P7({ img: P, x: X, y: Y - 4, vx: rr7(-2.5, 2.5), vy: rr7(-3.5, -1.5), ay: 0.18, life: 34, vr: rr7(-0.3, 0.3), sc: 0.45 });
  for (let i = 0; i < 8; i++) P7({ tipo: 'caco', x: X, y: Y - 2, vx: rr7(-2, 2), vy: rr7(-2.5, -0.5), ay: 0.14, life: 26, s: rr7(1.5, 3), vr: rr7(-0.3, 0.3), c: ['#c8c0c8', '#8a8490', '#5a5460'] }); }
function explodeTerreno7(a, b, forte) {
  const c0 = cel3(a, b), X = cxC7(a), Y = cyC7(a, b);
  if (c0.t === 'agua') { for (let i = 0; i < 14; i++) P7({ x: X, y: Y, vx: rr7(-1.5, 1.5), vy: rr7(-3.5, -1.5), ay: 0.18, life: 30, s: 2, c: ['#ffffff', '#8fd0ff', '#4a8ad8'] }); return; }
  if (c0.t === 'arvore') { const img = fotoArvore7(a * 13 + b); for (let i = 0; i < 3; i++) P7({ img, x: X + rr7(-3, 3), y: Y - 10, vx: rr7(-2.2, 2.2), vy: rr7(-3.5, -2), ay: 0.16, vr: rr7(-0.3, 0.3), life: 40, sc: 0.45 });
    for (let i = 0; i < 12; i++) P7({ x: X, y: Y - 8, vx: rr7(-2, 2), vy: rr7(-3, -1), ay: 0.1, life: 40, s: 2, c: ['#ffe080', '#ff8a30', '#6a3a20'], glow: true }); }
  if (c0.t === 'pedra') { estilhacaPedra7(a, b); }
  c0.t = 'cratera'; c0.fogoArv = false; delete AR.fogo[a + ',' + b]; if (forte && c0.h > 0 && !unidadeEm(a, b)) c0.h -= 1;
  MG7.decal.push({ x: X, y: Y + 4, r: 12, c: '#140c08', a: 0.5, t: 0, max: 900 });
  // em volta: árvores pegam fogo, capim queima
  for (const [p, q] of vizinhos(a, b)) { if (!dentro(p, q)) continue; const v = cel3(p, q); if (v.t === 'arvore' && Math.random() < 0.7) acender3(p, q); else if (v.t === 'grama' && Math.random() < 0.5) v.t = 'queimada'; }
}
// o chão de cratera
{ const _tt7 = tileTopo; tileTopo = function (t, v, f) {
  if (t !== 'cratera') return _tt7.apply(this, arguments);
  const k = 'cratera' + v; if (T3C[k]) return T3C[k];
  const c = mk(CEL, CEL), g = c.getContext('2d'); g.drawImage(_tt7('queimada', v, f), 0, 0);
  g.fillStyle = '#2a1e18'; g.beginPath(); g.ellipse(8, 8.5, 7, 5.5, 0, 0, 7); g.fill(); g.fillStyle = '#140c0a'; g.beginPath(); g.ellipse(8, 9, 5, 3.6, 0, 0, 7); g.fill();
  g.fillStyle = '#0a0606'; g.beginPath(); g.ellipse(8, 9.5, 3, 2, 0, 0, 7); g.fill(); g.fillStyle = '#6a5040'; for (const [x, y] of [[2, 4], [13, 6], [4, 13], [12, 12], [8, 3]]) g.fillRect(x, y, 2, 1);
  g.fillStyle = '#8a6a50'; g.fillRect(3, 6, 1, 1); g.fillRect(12, 10, 1, 1); g.fillStyle = 'rgba(255,120,40,0.35)'; g.fillRect(6, 9, 1, 1); g.fillRect(9, 10, 1, 1);
  return T3C[k] = c;
}; }

// ---------- tudo junto, antes da página fazer o que faz ----------
{ const _lp7 = lancarPagina3; lancarPagina3 = async function (u, p, x, y, fator = 1, gratis = false) {
  try {
    if (AR && !AR.auto && p && ELX3[p.e1]) {
      const eco = gratis || p.m === 'eco', casas = areaPagina3(u, p, x, y), forca = p.t === 'g' ? 2 : p.t === 'm' ? 1 : 0;
      const origens = await fxCirculo7(u, p, eco);
      if (!FORMA3G[p.f].aliado) { await fxCaminho7(u, p, x, y, casas, origens); await fxImpacto7(u, p, x, y, casas, p.e1, forca); if (p.e2 && p.e2 !== p.e1) await fxImpacto7(u, p, x, y, casas, p.e2, Math.max(0, forca - 1)); }
      else { for (const [a, b] of casas) { const X = cxC7(a), Y = cyC7(a, b); fx7({ max: 40, d: f => circuloMagico7(X, Y + 4, 8, ELX3[p.e1].c, p.e2 && ELX3[p.e2].c, f, f.t > 26 ? 1 - (f.t - 26) / 14 : 1) }); } await esperaFx7(16); }
    }
  } catch (e) { console.error('magia7', e); }
  return _lp7.apply(this, arguments);
}; }
