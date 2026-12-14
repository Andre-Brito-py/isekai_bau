// ================= VIDA NO MAPA (pedido do usuário: "animais, vento, grama balançando, etc") =================
// VENTO: brisa que vai e volta + RAJADAS de vez em quando (folhas e pétalas atravessam a tela, a grama deita, as árvores
// inclinam, a fumaça das chaminés e o varal vão junto). GRAMA: tufos que balançam, flores de haste. ÁRVORES soltam folhas.
// NUVENS: sombras grandes passando pelo vale de dia. CHUVA FINA em alguns dias (poças, respingos, a fogueira chia).
// BICHOS: coelhos na beira do bosque (fogem quando você chega), PATOS nadando no rio (com filhotinhos em fila), SAPOS na
// margem, ABELHAS nas hortas e na estufa, LIBÉLULAS sobre a água, CORVOS nas estacas da paliçada (levantam voo), um BURRO
// amarrado perto do barracão (abana o rabo), bando de PÁSSAROS cruzando o céu; de noite CORUJAS nas árvores (olhos que piscam)
// e grilos (vagalumes já existiam).

const VIDA6 = { L: null, nuvens: null, sig: '' };
function vento6(t) {   // brisa + rajada
  const base = Math.sin(t / 400) * 0.35 + Math.sin(t / 137) * 0.15;
  if (!VIDA6.rajada && Math.random() < 0.0012) VIDA6.rajada = { t: 0, dur: 240 + Math.random() * 200, f: 0.8 + Math.random() * 0.8 };
  let g = 0; if (VIDA6.rajada) { const R = VIDA6.rajada; R.t++; g = Math.sin(Math.PI * R.t / R.dur) * R.f; if (R.t >= R.dur) VIDA6.rajada = null; }
  return base + g + (chuva6() ? 0.4 : 0);
}
const chuva6 = () => { const d = Math.floor(hora3() / 1440), h = H5(); return d % 5 === 2 && h >= 13 && h < 17.5; };

// ---------- bichos ----------
function coelhoArt6(f) { return memo3('coe6' + (f % 2), () => { const P = new Pix(10, 9), b = f % 2; P.ball(4, 6, 3, 2, ramp('#c8b8a0')); P.ball(7, 4 - b, 2, 2, ramp('#c8b8a0')); P.rect(6, 0 - b, 1, 3, '#b8a890'); P.rect(8, 0 - b, 1, 3, '#b8a890'); P.p(8, 4 - b, '#1a1a1a'); P.p(1, 5, '#f4f4f0'); return P.outline().canvas(); }); }
function patoArt6(f, mini) { return memo3('pat6' + (f % 2) + (mini ? 'm' : ''), () => { const s = mini ? 0.6 : 1, P = new Pix(12, 9), b = f % 2; if (mini) { P.ball(5, 5, 3, 2, ramp('#e8d070')); P.ball(8, 3, 2, 2, ramp('#e8d070')); P.p(10, 3, '#e8902a'); P.p(8, 2, '#1a1a1a'); } else { P.ball(5, 5, 5, 3, ramp('#f0ece4')); P.ball(9, 2, 2, 2, ramp('#3a7a4a')); P.rect(11, 2 + b, 1, 1, '#e8a02a'); P.p(9, 1, '#1a1a1a'); P.rect(2, 4, 4, 1, '#c8c4bc'); } return P.outline().canvas(); }); }
function sapoArt6(f) { return memo3('sp6' + (f % 2), () => { const P = new Pix(8, 6), b = f % 2; P.ball(4, 4, 3, 2 - b, ramp('#5a9a4a')); P.p(2, 1 + b, '#e8e870'); P.p(6, 1 + b, '#e8e870'); P.p(2, 2 + b, '#1a1a1a'); P.p(6, 2 + b, '#1a1a1a'); return P.outline().canvas(); }); }
function corvoArt6(f, voa) { return memo3('cor6' + (f % 2) + voa, () => { const P = new Pix(10, 8), b = f % 2; P.ball(5, 5, 3, 2, ramp('#2a2a34')); P.ball(7, 3, 2, 2, ramp('#2a2a34')); P.p(9, 3, '#5a5a60'); P.p(7, 2, '#e8e870'); if (voa) { P.rect(1, b ? 1 : 4, 4, 1, '#2a2a34'); P.rect(6, b ? 1 : 4, 3, 1, '#2a2a34'); } else P.rect(4, 7, 1, 1, '#5a5a60'); return P.outline().canvas(); }); }
function burroArt6(f) { return memo3('bur6' + (f % 3), () => { const P = new Pix(22, 18), r = [0, 1, 0][f % 3]; P.ball(10, 9, 7, 4, ramp('#8a7a6a')); P.ball(17, 5, 3, 3, ramp('#8a7a6a')); P.rect(19, 5, 3, 3, '#a89a8a'); P.rect(16, 0, 1, 4, '#7a6a5a'); P.rect(18, 0, 1, 4, '#7a6a5a'); P.p(18, 4, '#1a1a1a'); for (const x of [5, 8, 12, 15]) P.rect(x, 12, 2, 6, '#6a5a4a'); P.line(3, 8, 1 - r, 13 + r, '#5a4a3a'); P.rect(0 - r, 13 + r, 2, 2, '#3a2a1a'); P.rect(8, 6, 6, 1, '#7a3a2a'); return P.outline().canvas(); }); }
function vida6Iniciar() {
  const L = []; VIDA6.L = L; VIDA6.sig = VMG.sig;
  const borda = []; for (let y = 3; y < VMH - 3; y++) for (let x = 3; x < VMW - 3; x++) if (vmTile(x, y) === 'grama' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => vmTile(x + a, y + b) === 'arv') && vmLivre(x, y)) borda.push([x, y]);
  for (let i = 0; i < 5 && borda.length; i++) { const [x, y] = borda[(i * 97 + 13) % borda.length]; L.push({ k: 'coelho', x: x * 16 + 8, y: y * 16 + 10, hx: x * 16 + 8, hy: y * 16 + 10, f: 0, dir: 1, esp: Math.random() * 200, some: 0 }); }
  for (let i = 0; i < 2; i++) { const y = 6 + i * 11; L.push({ k: 'pato', y: y * 16, x: 0, dirY: i ? -1 : 1, f: 0, fil: i === 0 ? 3 : 0 }); }
  for (let i = 0; i < 4; i++) { const y = 4 + i * 6; L.push({ k: 'sapo', x: (vmRio(y) - 1) * 16 + 10, y: y * 16 + 10, f: 0, pulo: 0 }); }
  for (let i = 0; i < 8; i++) L.push({ k: 'abelha', cx: (37 + (i % 6)) * 16, cy: (19 + (i % 5)) * 16, f: i * 17 });
  if (onibusFora3 && onibusFora3() && G.flags.ruas31) for (let i = 0; i < 4; i++) L.push({ k: 'abelha', cx: (45 + i) * 16, cy: 7 * 16, f: i * 23 });
  for (let i = 0; i < 4; i++) L.push({ k: 'libelula', y0: (5 + i * 6) * 16, f: i * 40 });
  const estacas = (VMG.objs || []).filter(o => o.k === 'estaca'); for (let i = 0; i < 4 && estacas.length; i++) { const o = estacas[(i * 31 + 7) % estacas.length]; L.push({ k: 'corvo', px: o.x * 16 + 8, py: o.y * 16 - 2, x: o.x * 16 + 8, y: o.y * 16 - 2, voa: 0, f: 0 }); }
  L.push({ k: 'burro', x: 27 * 16, y: 11 * 16 + 4, f: 0 });
  VIDA6.nuvens = []; for (let i = 0; i < 4; i++) VIDA6.nuvens.push({ x: Math.random() * VMW * 16, y: Math.random() * VMH * 16, rx: 60 + Math.random() * 70, ry: 26 + Math.random() * 24 });
}
function vida6Atualiza(t) {
  for (const a of VIDA6.L) {
    const dp = Math.hypot(VM.px - (a.x || 0), VM.py - (a.y || 0));
    if (a.k === 'coelho') {
      if (a.some > 0) { a.some--; if (!a.some) { a.x = a.hx; a.y = a.hy; } continue; }
      if (dp < 40) { a.foge = 40; a.dir = a.x > VM.px ? 1 : -1; }
      if (a.foge) { a.foge--; a.f++; a.x += a.dir * 1.6; a.y += Math.sin(a.f / 3) * 0.6; if (!vmLivre(Math.floor(a.x / 16), Math.floor(a.y / 16))) { a.some = 400 + Math.random() * 400; a.foge = 0; } continue; }
      if (--a.esp <= 0) { a.esp = 80 + Math.random() * 220; a.pulos = 3 + Math.floor(Math.random() * 3); a.dir = Math.random() < 0.5 ? -1 : 1; }
      if (a.pulos > 0 && t % 12 === 0) { const nx = a.x + a.dir * 4; if (vmLivre(Math.floor(nx / 16), Math.floor(a.y / 16)) && Math.abs(nx - a.hx) < 60) a.x = nx; a.pulos--; a.f++; }
    }
    else if (a.k === 'pato') { a.f++; a.y += a.dirY * 0.18; if (a.y < 3 * 16 || a.y > (VMH - 3) * 16) a.dirY *= -1; const ty = Math.floor(a.y / 16); a.x = vmRio(ty) * 16 + 16 + Math.sin(a.f / 60) * 4; if (t % 40 === 0) VM.part.push({ x: a.x - 2, y: a.y + 6 - a.dirY * 4, vx: 0, vy: 0, life: 30, c: 'rgba(220,240,255,0.5)', s: 1 }); if (Math.random() < 0.0008) a.bolha = 70; }
    else if (a.k === 'sapo') { if (a.pulo > 0) { a.pulo--; a.x += a.pd * 0.8; a.y -= Math.sin(a.pulo / 10 * Math.PI) * 0.8; if (!a.pulo && dp < 30) VM.part.push({ x: a.x, y: a.y + 4, vx: 0, vy: -0.6, life: 12, c: '#a8d8ff', s: 1 }); } else if (dp < 28 || Math.random() < 0.002) { a.pulo = 10; a.pd = Math.random() < 0.5 ? -1 : 1; a.f++; } }
    else if (a.k === 'abelha' || a.k === 'libelula') a.f++;
    else if (a.k === 'corvo') { a.f++; if (!a.voa && dp < 50) { a.voa = 300; a.vx = (a.x > VM.px ? 1 : -1) * 1.5; a.vy = -1.2; sfx && Math.random() < 0.5 && sfx('blipLow', 300); } if (a.voa) { a.voa--; a.x += a.vx; a.y += a.vy; a.vy *= 0.99; if (a.voa < 120) { a.x += (a.px - a.x) * 0.03; a.y += (a.py - a.y) * 0.03; } if (!a.voa) { a.x = a.px; a.y = a.py; } } }
    else if (a.k === 'burro') a.f++;
  }
  for (const n of VIDA6.nuvens) { n.x += 0.12 + (VM.vento || 0) * 0.25; if (n.x - n.rx > VMW * 16) { n.x = -n.rx; n.y = Math.random() * VMH * 16; } }
}
// chão vivo: tufos de grama e flores que balançam, poças e respingos de chuva
// v19 (travamentos): cada tufo de capim vira uma imagenzinha guardada por (cor, altura, flor, balanço), em vez de ~18 fillRect
const TUFO19 = new Map();
function tufo19(cor, alt, flor, sw) { const k = cor * 1000 + alt * 100 + (flor + 1) * 20 + Math.round(sw * 2 + 20); let c = TUFO19.get(k); if (c) return c;
  c = mk(24, 14); const g = c.getContext('2d'), gx = 8, gy = 10; g.fillStyle = cor ? '#4a8a3a' : '#6aaa4a';
  for (let b = -1; b <= 1; b++) { const top = Math.round(sw * (1 + Math.abs(b) * 0.3)); g.fillRect(gx + b * 2, gy - 1, 1, 2); g.fillRect(gx + b * 2 + Math.round(top / 2), gy - alt + 1, 1, alt - 2); g.fillRect(gx + b * 2 + top, gy - alt, 1, 1); }
  if (flor >= 0) { const top = Math.round(sw * 1.3); g.fillStyle = '#5a9a4a'; g.fillRect(gx + 4 + Math.round(top / 2), gy - 4, 1, 4); g.fillStyle = ['#f0d040', '#e86a8a', '#f4f4f0', '#a86ae8'][flor]; g.fillRect(gx + 3 + top, gy - 6, 3, 2); g.fillRect(gx + 4 + top, gy - 7, 1, 1); g.fillStyle = '#e8a030'; g.fillRect(gx + 4 + top, gy - 6, 1, 1); }
  TUFO19.set(k, c); return c; }
function vmChaoVivo(t, cx, cy) {
  if (VIDA6.sig !== VMG.sig || !VIDA6.L) vida6Iniciar();
  VM.vento = vento6(t); vida6Atualiza(t);
  const V = VM.vento, chov = chuva6();
  for (let ty = Math.floor(cy / 16); ty <= Math.floor((cy + H) / 16) + 1; ty++) for (let tx = Math.floor(cx / 16); tx <= Math.floor((cx + W) / 16); tx++) {
    const k = vmTile(tx, ty); if (k !== 'grama' || VMG.solido[ty] && VMG.solido[ty][tx]) continue;
    const hsh = hash(tx, ty, 77); if (hsh % 3 === 0) continue;
    for (let i = 0; i < 2; i++) { const hh = hash(tx, ty, 80 + i), gx = tx * 16 + 2 + hh % 12 - cx, gy = ty * 16 + 6 + (hh >> 4) % 9 - cy, alt = 3 + hh % 3;
      const sw = Math.sin(t / 30 + tx * 0.7 + ty * 0.4 + i) * (0.6 + Math.abs(V) * 0.8) + V * 2.2;
      bx.drawImage(tufo19(hh % 4 ? 1 : 0, alt, hh % 11 === 0 ? hh % 4 : -1, Math.round(sw * 2) / 2), gx - 8, gy - 10);   // v19: tufo pronto (era ~18 retângulos por tufo)
    }
    if (chov && hash(tx, ty, 91) % 9 === 0) { bx.fillStyle = 'rgba(120,150,190,0.35)'; bx.beginPath(); bx.ellipse(tx * 16 + 8 - cx, ty * 16 + 10 - cy, 6, 2, 0, 0, 7); bx.fill(); if (Math.random() < 0.05) VM.part.push({ x: tx * 16 + 6 + Math.random() * 4, y: ty * 16 + 10, vx: 0, vy: -0.4, life: 8, c: 'rgba(200,220,255,0.7)', s: 1 }); }
  }
  // brilho na água e sombras de peixe
  if (t % 5 === 0) { const ty = Math.floor((cy + Math.random() * H) / 16), r = vmRio(ty); if (vmTile(r, ty) === 'agua') VM.part.push({ x: r * 16 + 4 + Math.random() * 24, y: ty * 16 + Math.random() * 16, vx: 0, vy: 0, life: 14, c: 'rgba(255,255,255,0.7)', s: 1 }); }
  // bichos que ficam no chão (desenhados antes de gente e prédios: são pequenos)
  for (const a of VIDA6.L) {
    let sx, sy; if (a.k === 'abelha' || a.k === 'libelula' || a.k === 'corvo') continue;
    sx = Math.round(a.x - cx); sy = Math.round(a.y - cy); if (sx < -30 || sx > W + 30 || sy < -30 || sy > H + 30) continue;
    if (a.k === 'coelho' && !a.some) flipDraw5(coelhoArt6(a.foge ? Math.floor(a.f / 2) : (a.pulos > 0 ? 1 : 0)), sx, sy, a.dir < 0);
    if (a.k === 'pato') { flipDraw5(patoArt6(Math.floor(a.f / 20)), sx, sy + 4, false); for (let i = 1; i <= (a.fil || 0); i++) flipDraw5(patoArt6(Math.floor((a.f + i * 7) / 20), true), sx + Math.sin((a.f - i * 25) / 60) * 3, sy + 4 - a.dirY * i * 9, false); if (a.bolha > 0) { a.bolha--; bx.fillStyle = 'rgba(255,250,235,0.92)'; bx.fillRect(sx - 2, sy - 16, 18, 8); txt('quá', sx - 1, sy - 17, { col: '#5a3a2a' }); } }
    if (a.k === 'sapo') flipDraw5(sapoArt6(a.pulo > 0 ? 1 : 0), sx, sy, a.pd < 0);
    if (a.k === 'burro' && VMG.objs.some(o => o.k === 'barracao')) { flipDraw5(burroArt6(Math.floor(a.f / 14)), sx, sy + 8, false); bx.strokeStyle = '#8a6a3a'; bx.beginPath(); bx.moveTo(sx + 8, sy - 6); bx.lineTo(sx + 16, sy - 2); bx.stroke(); bx.fillStyle = '#5a3a20'; bx.fillRect(sx + 15, sy - 6, 2, 10); if (Math.random() < 0.0015) { VM.part.push({ x: a.x + 10, y: a.y - 8, vx: 0, vy: -0.3, life: 40, c: '#ffffff', s: 1 }); } }
  }
}
// por cima: abelhas, libélulas, corvos, pássaros no céu, folhas e pétalas no vento, sombras de nuvem, chuva, corujas
function vmCeuVivo(t, cx, cy) {
  if (!VIDA6.L) return;
  const f = fase3(), noite = f === 'noite' || f === 'madrugada', V = VM.vento || 0;
  for (const a of VIDA6.L) {
    if (a.k === 'abelha' && !noite) { const x = a.cx + Math.sin(a.f / 23) * 14 + Math.sin(a.f / 7) * 3 - cx, y = a.cy + Math.cos(a.f / 31) * 10 + Math.sin(a.f / 5) * 2 - cy - 6; if (x < 0 || x > W || y < 0 || y > H) continue; bx.fillStyle = '#f0c830'; bx.fillRect(Math.round(x), Math.round(y), 2, 1); bx.fillStyle = '#1a1a1a'; bx.fillRect(Math.round(x) + 1, Math.round(y), 1, 1); if (a.f % 4 < 2) { bx.fillStyle = 'rgba(255,255,255,0.7)'; bx.fillRect(Math.round(x), Math.round(y) - 1, 2, 1); } }
    if (a.k === 'libelula' && !noite && !chuva6()) { const yy = a.y0 + Math.sin(a.f / 70) * 40, r = vmRio(Math.floor(yy / 16)), x = r * 16 + 14 + Math.sin(a.f / 40) * 26 - cx, y = yy - cy - 8 + Math.sin(a.f / 9) * 2; if (x < 0 || x > W || y < 0 || y > H) continue; bx.fillStyle = '#3ac8c8'; bx.fillRect(Math.round(x), Math.round(y), 4, 1); if (a.f % 3) { bx.fillStyle = 'rgba(220,255,255,0.6)'; bx.fillRect(Math.round(x) + 1, Math.round(y) - 1, 1, 1); bx.fillRect(Math.round(x) + 1, Math.round(y) + 1, 1, 1); } }
    if (a.k === 'corvo') { const sx = Math.round(a.x - cx), sy = Math.round(a.y - cy); if (sx < -20 || sx > W + 20 || sy < -20 || sy > H + 20) continue; flipDraw5(corvoArt6(Math.floor(a.f / (a.voa ? 4 : 30)), a.voa ? 1 : 0), sx, sy, (a.vx || 1) < 0); }
  }
  // folhas e pétalas carregadas pela rajada
  if (VIDA6.rajada && Math.random() < 0.35 + Math.abs(V) * 0.3) VM.part.push({ x: cx - 10, y: cy + Math.random() * H, vx: 1.2 + Math.random() * 1.2, vy: (Math.random() - 0.5) * 0.4, life: 260, c: ['#6aaa4a', '#c8a040', '#e88aa8', '#a8c860'][Math.floor(Math.random() * 4)], s: 2, osc: 0.3, leve: true });
  // folhas caindo das árvores
  if (t % 9 === 0) { const tx = Math.floor((cx + Math.random() * W) / 16), ty = Math.floor((cy + Math.random() * H) / 16); if (vmTile(tx, ty) === 'arv') VM.part.push({ x: tx * 16 + 8, y: ty * 16 - 8, vx: 0.1, vy: 0.25, life: 70, c: Math.random() < 0.5 ? '#6aaa4a' : '#c8a040', s: 1, osc: 0.25, leve: true }); }
  // sombras de nuvem (de dia)
  if (!noite && f !== 'entardecer') for (const n of VIDA6.nuvens) { const x = n.x - cx, y = n.y - cy; if (x + n.rx < 0 || x - n.rx > W || y + n.ry < 0 || y - n.ry > H) continue; bx.fillStyle = 'rgba(20,30,60,0.10)'; bx.beginPath(); bx.ellipse(x, y, n.rx, n.ry, 0, 0, 7); bx.ellipse(x + n.rx * 0.5, y - n.ry * 0.3, n.rx * 0.6, n.ry * 0.7, 0, 0, 7); bx.fill(); }
  // bando de pássaros cruzando o céu
  if (!noite && !VIDA6.bando && Math.random() < 0.0009) VIDA6.bando = { x: -40, y: 20 + Math.random() * 80, t: 0 };
  if (VIDA6.bando) { const B = VIDA6.bando; B.t++; B.x += 1.4; for (let i = 0; i < 6; i++) { const bxp = Math.round(B.x - Math.abs(i - 2.5) * 10), byp = Math.round(B.y + Math.abs(i - 2.5) * 6), a = Math.floor((B.t + i * 3) / 6) % 2; bx.fillStyle = '#2a2a34'; bx.fillRect(bxp - 2, byp - a, 2, 1); bx.fillRect(bxp, byp, 1, 1); bx.fillRect(bxp + 1, byp - a, 2, 1); bx.fillStyle = 'rgba(0,0,0,0.12)'; bx.fillRect(bxp, byp + 70, 3, 1); } if (B.x > W + 60) VIDA6.bando = null; }
  // chuva fina
  if (chuva6()) { bx.fillStyle = 'rgba(40,50,80,0.18)'; bx.fillRect(0, 0, W, H); bx.strokeStyle = 'rgba(190,210,240,0.55)'; bx.beginPath(); for (let i = 0; i < 70; i++) { const x = (i * 53 + t * (3 + V)) % (W + 20) - 10, y = (i * 37 + t * 6) % (H + 20) - 10; bx.moveTo(x, y); bx.lineTo(x - 1 - V * 2, y + 6); } bx.stroke(); }
  // corujas nas árvores (de noite)
  if (noite) for (let i = 0; i < 3; i++) { const tx = Math.floor(cx / 16) + 2 + ((i * 11 + 3) % Math.max(1, Math.floor(W / 16) - 4)), ty = Math.floor(cy / 16) + 1 + (i * 7) % 10; for (let k = 0; k < 6; k++) { const ax = tx + k, ay = ty; if (vmTile(ax, ay) === 'arv' && hash(ax, ay, 99) % 4 === 0) { if ((t + i * 70) % 220 < 200) { bx.fillStyle = '#ffd040'; bx.fillRect(ax * 16 + 6 - cx, ay * 16 - 4 - cy, 1, 1); bx.fillRect(ax * 16 + 9 - cx, ay * 16 - 4 - cy, 1, 1); } break; } } }
}
