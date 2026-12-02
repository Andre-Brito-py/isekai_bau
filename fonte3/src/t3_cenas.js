// ================= T3: CENÁRIOS DAS CENAS (tela cheia, animados) =================
// Bíblia (checklist gráfico da T3): 1 luz 2D, 2 partículas + clima, 3 impacto. Pedido do usuário (v0.2): cenários bem
// elaborados, com relevo e MOVIMENTO no ambiente. Tudo desenhado na largura toda (W), com parallax, vento, nuvens,
// sombras de nuvem passando no chão, pássaros, borboletas, pólen, fumaça.
// Coordenadas de cena: o meio da tela é W/2; os ATORES continuam em coordenadas de 240 (deslocados por OXW()).
function vento3(t) { return Math.sin(t / 90) * 0.6 + Math.sin(t / 37) * 0.3; }
function arvore3(x, y, h, t, cor = '#2f5a34', i = 0) {
  const sw = Math.sin(t / 40 + i) * 1.5 + vento3(t);
  bx.fillStyle = '#4a3424'; bx.fillRect(Math.round(x - 1), Math.round(y - h * 0.45), 3, Math.round(h * 0.45));
  const R = [cor, '#3f7044', '#5a8a4a'];
  for (let k = 0; k < 3; k++) { const r = h * (0.36 - k * 0.08), cy = y - h * (0.55 + k * 0.17); bx.fillStyle = R[k]; bx.beginPath(); bx.ellipse(Math.round(x + sw * (k + 1) * 0.6), Math.round(cy), r, r * 0.8, 0, 0, 7); bx.fill(); }
}
function ceu3(t, hora) {
  const C = { manha: ['#7aa0d8', '#f4c49a'], tarde: ['#6a6aa8', '#f0a070'], noite: ['#0e0c22', '#2a2048'] }[hora] || ['#7aa0d8', '#f4c49a'];
  const g = bx.createLinearGradient(0, 0, 0, 130); g.addColorStop(0, C[0]); g.addColorStop(1, C[1]); bx.fillStyle = g; bx.fillRect(0, 0, W, 130);
  if (hora !== 'noite') { luz3(W * 0.78, 54, 70, hora === 'tarde' ? '#ff9050' : '#fff0c0', 0.5); bx.fillStyle = hora === 'tarde' ? '#ffd0a0' : '#fff8e0'; bx.beginPath(); bx.arc(Math.round(W * 0.78), 54, 9, 0, 7); bx.fill(); }
  else for (let i = 0; i < W / 3; i++) { bx.fillStyle = `rgba(220,210,255,${0.3 + ((Math.sin(t / 25 + i) + 1) / 2) * 0.5})`; bx.fillRect(hash(i, 1, 4) % W, hash(i, 2, 4) % 100, 1, 1); }
  // nuvens em duas camadas
  for (let i = 0; i < 7; i++) {
    const sp = i < 3 ? 0.05 : 0.11, x = ((hash(i, 3, 9) % (W + 120)) + t * sp) % (W + 120) - 60, y = 14 + (hash(i, 4, 9) % 50), w = 30 + hash(i, 5, 9) % 40;
    bx.fillStyle = hora === 'noite' ? 'rgba(60,50,90,0.4)' : i < 3 ? 'rgba(255,240,230,0.55)' : 'rgba(255,250,245,0.8)';
    bx.beginPath(); bx.ellipse(x, y, w / 2, 5, 0, 0, 7); bx.ellipse(x - w / 5, y - 3, w / 4, 5, 0, 0, 7); bx.ellipse(x + w / 6, y - 4, w / 5, 5, 0, 0, 7); bx.fill();
  }
}
function morros3(t, hora) {
  const n = hora === 'noite';
  bx.fillStyle = n ? '#18142c' : '#7a8ab0'; for (let x = 0; x < W; x++) { const h = 44 + Math.sin(x / 41) * 14 + Math.sin(x / 13) * 3; bx.fillRect(x, 112 - h, 1, h); }
  // Auren ao longe: torres com janelas âmbar piscando
  const ax = W * 0.62; for (let i = 0; i < 11; i++) { const x = Math.round(ax + i * 9), h = 10 + (i * 7) % 16; bx.fillStyle = n ? '#241e3a' : '#6a6c90'; bx.fillRect(x, 100 - h, 6, h); if (i === 5) { bx.fillRect(x + 1, 86 - h, 4, 14); bx.fillStyle = '#ffcf6a'; bx.fillRect(x + 2, 89 - h, 2, 2); } bx.fillStyle = '#ffcf6a'; if ((i + Math.floor(t / 47)) % 3) bx.fillRect(x + 2, 103 - h, 2, 2); }
  bx.fillStyle = n ? '#1e2a26' : '#5a7a5a'; for (let x = 0; x < W; x++) { const h = 20 + Math.sin(x / 23 + 1) * 7 + Math.sin(x / 9) * 2; bx.fillRect(x, 118 - h, 1, h + 4); }
  // fileira de árvores no morro do meio, balançando
  for (let i = 0; i < W / 18; i++) { const x = i * 18 + (hash(i, 7, 2) % 10), y = 112 - Math.sin(x / 23 + 1) * 7 + 4; arvore3(x, y, 14 + hash(i, 8, 2) % 8, t, n ? '#14201a' : '#2f5a34', i); }
}
function campo3(t, hora) {
  const n = hora === 'noite';
  const gr = bx.createLinearGradient(0, 112, 0, 240); gr.addColorStop(0, n ? '#1e2e24' : '#6a9a52'); gr.addColorStop(1, n ? '#0e1612' : '#3e6a36'); bx.fillStyle = gr; bx.fillRect(0, 112, W, 128);
  // sombras de nuvem passando pelo chão
  for (let i = 0; i < 3; i++) { const x = ((t * 0.11 + i * 210) % (W + 200)) - 100; bx.fillStyle = 'rgba(20,30,40,0.10)'; bx.beginPath(); bx.ellipse(x, 150 + i * 30, 60, 10, 0, 0, 7); bx.fill(); }
  // trilha de terra até o barracão
  bx.fillStyle = n ? '#2a2420' : '#a08a62'; bx.beginPath(); bx.moveTo(W * 0.5 - 10, 240); bx.quadraticCurveTo(W * 0.45, 170, W * 0.3, 140); bx.lineTo(W * 0.3 + 10, 140); bx.quadraticCurveTo(W * 0.5, 175, W * 0.5 + 20, 240); bx.fill();
  // capim: lâminas que dobram com o vento (uma rajada atravessa a tela)
  const raj = (t * 1.6) % (W + 300) - 150;
  for (let i = 0; i < W * 0.6; i++) {
    const x = hash(i, 3, 1) % W, y = 116 + hash(i, 4, 1) % 124, h = 2 + (y - 112) / 30;
    const ger = Math.sin(t / 30 + x / 20) * 0.6 + (Math.abs(x - raj) < 40 ? 2 * (1 - Math.abs(x - raj) / 40) : 0);
    bx.fillStyle = n ? '#2a4a34' : (i % 3 ? '#8ac068' : '#5a9a48');
    bx.fillRect(Math.round(x), Math.round(y - h), 1, Math.round(h)); bx.fillRect(Math.round(x + ger), Math.round(y - h - 1), 1, 1);
  }
  // flores
  for (let i = 0; i < W / 12; i++) { const x = hash(i, 9, 3) % W, y = 130 + hash(i, 10, 3) % 100; bx.fillStyle = ['#ffe066', '#ff9ab0', '#ffffff', '#c8a0ff'][i % 4]; bx.fillRect(x, y, 1, 1); }
}
function bichos3(t, hora) {
  if (hora === 'noite') { for (let i = 0; i < 14; i++) { const x = (hash(i, 1, 6) % W + Math.sin(t / 50 + i) * 20 + W) % W, y = 130 + hash(i, 2, 6) % 90 + Math.sin(t / 23 + i * 2) * 6; bx.globalAlpha = 0.4 + Math.sin(t / 9 + i) * 0.4; bx.fillStyle = '#ffe890'; bx.fillRect(Math.round(x), Math.round(y), 1, 1); luz3(x, y, 6, '#ffe890', 0.25); } bx.globalAlpha = 1; return; }
  // pássaros em V
  for (let i = 0; i < 4; i++) { const x = ((t * 0.5 + i * 13 + 60) % (W + 80)) - 40, y = 36 + i * 4 + Math.sin(t / 20 + i) * 2, a = Math.floor(t / 8 + i) % 2; bx.fillStyle = '#3a3448'; bx.fillRect(Math.round(x), Math.round(y), 1, 1); bx.fillRect(Math.round(x) - 2, Math.round(y) - 1 + a, 2, 1); bx.fillRect(Math.round(x) + 1, Math.round(y) - 1 + a, 2, 1); }
  // borboletas
  for (let i = 0; i < 3; i++) { const x = W * (0.2 + i * 0.3) + Math.sin(t / 70 + i * 2) * 30, y = 150 + Math.sin(t / 45 + i) * 14, a = Math.floor(t / 5 + i) % 2; bx.fillStyle = ['#ffe066', '#ffffff', '#ff9ab0'][i]; bx.fillRect(Math.round(x) - 1 - a, Math.round(y), 1 + a, 1 + a); bx.fillRect(Math.round(x) + 1, Math.round(y), 1 + a, 1 + a); }
  // pólen
  if (t % 6 === 0) poeira3(rand(0, W), rand(120, 220), 1, 'rgba(255,250,210,0.8)', { g: -0.005, v: 0.25, life: 120 });
}
function barracao3(t, x0) {
  // esqueleto de vigas + meia parede de tábua + um morador pregando (o martelo sobe e desce)
  bx.fillStyle = '#6a4a30'; for (const x of [0, 24, 48]) bx.fillRect(x0 + x, 120, 4, 46); bx.fillRect(x0 - 4, 118, 60, 4); bx.fillRect(x0, 140, 52, 3);
  bx.fillStyle = '#8a6a40'; bx.beginPath(); bx.moveTo(x0 - 6, 120); bx.lineTo(x0 + 26, 100); bx.lineTo(x0 + 58, 120); bx.lineTo(x0 + 54, 120); bx.lineTo(x0 + 26, 104); bx.lineTo(x0 - 2, 120); bx.fill();
  bx.fillStyle = '#b89a6a'; bx.fillRect(x0 + 4, 150, 44, 16); bx.fillStyle = '#9a7a4a'; for (let y = 152; y < 166; y += 4) bx.fillRect(x0 + 4, y, 44, 1);
  const mx = x0 + 62, my = 160, up = Math.floor(t / 14) % 2; bx.fillStyle = '#6a5a8a'; bx.fillRect(mx, my - 10, 5, 8); bx.fillStyle = '#e8b890'; bx.fillRect(mx + 1, my - 14, 3, 4); bx.fillStyle = '#3a3040'; bx.fillRect(mx, my - 2, 2, 4); bx.fillRect(mx + 3, my - 2, 2, 4);
  bx.fillStyle = '#5a4a3a'; bx.fillRect(mx - 2, my - (up ? 14 : 9), 2, 5); bx.fillStyle = '#8a8a9a'; bx.fillRect(mx - 4, my - (up ? 15 : 10), 4, 2);
  if (!up && t % 28 === 14) { sfx('bump'); poeira3(mx - 4, my - 9, 3, '#c8a878', { v: 0.6 }); }
}
function fogueira3(t, x, y, noite) {
  bx.fillStyle = '#4a3a30'; bx.fillRect(x - 9, y - 2, 18, 4); bx.fillStyle = '#6a5a4a'; bx.fillRect(x - 11, y, 4, 2); bx.fillRect(x + 7, y, 4, 2);
  for (let i = 0; i < 5; i++) { const h = 6 + ((Math.floor(t / 4) + i * 3) % 5) * 2; bx.fillStyle = i % 2 ? '#ffb040' : '#e85a28'; bx.fillRect(x - 6 + i * 3, y - 2 - h, 2, h); }
  bx.fillStyle = '#fff0a0'; bx.fillRect(x - 1, y - 8, 2, 5);
  if (t % 9 === 0) poeira3(x + rand(-4, 4), y - 10, 1, '#ffcf6a', { g: -0.02, v: 0.3, life: 50 });
  if (t % 7 === 0) poeira3(x + rand(-2, 2), y - 16, 1, 'rgba(140,130,140,0.5)', { g: -0.015, v: 0.2, life: 90, s: 2 });
  luz3(x, y - 6, noite ? 70 : 40, '#ffa040', noite ? 0.55 : 0.22 + Math.sin(t / 6) * 0.03);
}

// ---------- detalhes vivos da clareira (pedido do usuário: "deixe o ambiente da primeira cena mais elaborado") ----------
function raiosSol3(t) { // feixes de luz da manhã atravessando o ar
  bx.save(); bx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 5; i++) { const x0 = W * 0.78 - i * 40, a = 0.05 + Math.sin(t / 60 + i) * 0.02; bx.fillStyle = `rgba(255,230,170,${a})`; bx.beginPath(); bx.moveTo(x0, 40); bx.lineTo(x0 - 120 - i * 30, 240); bx.lineTo(x0 - 90 - i * 30, 240); bx.lineTo(x0 + 6, 40); bx.fill(); }
  bx.restore();
}
function nevoa3(t, y0, a = 0.35) { for (let i = 0; i < 6; i++) { const x = ((t * (0.08 + i * 0.02) + i * 140) % (W + 200)) - 100; bx.fillStyle = `rgba(240,236,250,${a * (0.5 + (i % 3) * 0.2)})`; bx.beginPath(); bx.ellipse(x, y0 + (i % 3) * 5, 70, 5, 0, 0, 7); bx.fill(); } }
function riacho3(t) { // riacho cruzando a frente da cena, com pontezinha de tábua
  const y = (x) => 214 + Math.sin(x / 40) * 6;
  for (let x = 0; x < W; x++) { const yy = y(x); bx.fillStyle = '#2f6aa8'; bx.fillRect(x, Math.round(yy), 1, 12); bx.fillStyle = '#4a8ac8'; bx.fillRect(x, Math.round(yy) + 2, 1, 2); if ((x + Math.floor(t / 3)) % 23 < 3) { bx.fillStyle = '#c8ecff'; bx.fillRect(x, Math.round(yy) + 4 + (x % 3), 1, 1); } bx.fillStyle = '#5a7a3a'; bx.fillRect(x, Math.round(yy) - 1, 1, 1); }
  const px = OXW() + 196; bx.fillStyle = '#7a5a3a'; for (let i = 0; i < 6; i++) bx.fillRect(px + i * 4, Math.round(y(px)) - 2, 3, 14); bx.fillStyle = '#5a4028'; bx.fillRect(px - 1, Math.round(y(px)) - 3, 25, 1);
  if (t % 50 === 0) poeira3(rand(0, W), 220, 1, '#e8f8ff', { g: -0.01, v: 0.2, life: 30 });
}
function varal3(t, x1, x2, y) { // varal de lampiões e roupas entre o barracão e a lona
  bx.strokeStyle = '#3a3030'; bx.beginPath(); bx.moveTo(x1, y); bx.quadraticCurveTo((x1 + x2) / 2, y + 10, x2, y); bx.stroke();
  const n = 6; for (let i = 1; i < n; i++) { const k = i / n, x = x1 + (x2 - x1) * k, yy = y + 10 * 4 * k * (1 - k) * 0.5 * 2, sw = Math.sin(t / 25 + i) * 1.5;
    if (i % 2) { bx.fillStyle = ['#d86a5a', '#e8e0c8', '#5a8ac8'][i % 3]; bx.fillRect(Math.round(x - 3 + sw * 0.3), Math.round(yy), 6, 7 + (i % 3)); }
    else { bx.fillStyle = '#ffcf6a'; bx.fillRect(Math.round(x + sw * 0.2) - 1, Math.round(yy) + 1, 3, 3); luz3(x, yy + 2, 10, '#ffb040', 0.25 + Math.sin(t / 7 + i) * 0.05); } }
}
function moradores3(t) { // dois ex-Pavios carregando uma tábua, indo e voltando; um varrendo
  const O = OXW(), ida = Math.floor(t / 900) % 2, k = (t % 900) / 900, x = O + (ida ? 230 - k * 190 : 40 + k * 190), y = 140, p = Math.floor(t / 10) % 2;
  for (const dx of [0, 18]) { bx.fillStyle = '#5a5a7a'; bx.fillRect(Math.round(x + dx), y - 10, 5, 7); bx.fillStyle = '#e8b890'; bx.fillRect(Math.round(x + dx) + 1, y - 14, 3, 4); bx.fillStyle = '#2a2430'; bx.fillRect(Math.round(x + dx) + (p ? 0 : 1), y - 3, 2, 4); bx.fillRect(Math.round(x + dx) + (p ? 3 : 2), y - 3, 2, 4); }
  bx.fillStyle = '#b8945a'; bx.fillRect(Math.round(x) - 2, y - 12, 27, 2);
  sombra3(x + 2, y + 1, 4); sombra3(x + 20, y + 1, 4);
}
function madeira3(x, y) { bx.fillStyle = '#8a6a40'; for (let i = 0; i < 4; i++) bx.fillRect(x + (i % 2) * 2, y - i * 3, 22, 2); bx.fillStyle = '#5a4028'; for (let i = 0; i < 4; i++) bx.fillRect(x + (i % 2) * 2, y - i * 3 + 2, 22, 1); }
// A CLAREIRA DA VILA (bíblia: "a T3 começa com o primeiro barracão, fora do Vão")
function bgClareira(t, hora = 'manha') {
  ceu3(t, hora); morros3(t, hora);
  if (hora === 'manha') nevoa3(t, 108, 0.35);
  campo3(t, hora);
  const O = OXW();
  madeira3(O + 8, 168);
  barracao3(t, O + 40);
  // chaminé improvisada: fumaça subindo do barracão
  if (t % 12 === 0) poeira3(O + 52 + rand(-1, 1), 100, 1, 'rgba(200,196,210,0.55)', { g: -0.012, v: 0.18, life: 150, s: 2 });
  // lona vermelha balançando
  const lx = O + 176, lw = Math.sin(t / 30) * 1.5; bx.fillStyle = '#8a3a3a'; bx.beginPath(); bx.moveTo(lx - 26, 170); bx.lineTo(lx + lw, 146); bx.lineTo(lx + 26, 170); bx.fill(); bx.fillStyle = '#6a2a2a'; bx.fillRect(lx - 2, 146, 4, 26);
  // árvores grandes nas bordas (moldura viva) em telas largas
  if (W > 300) { arvore3(18, 236, 70, t, '#2a5030', 1); arvore3(W - 22, 232, 62, t, '#2a5030', 2); arvore3(W - 60, 200, 40, t, '#2f5a34', 3); }
  varal3(t, O + 98, O + 176, 128);
  fogueira3(t, O + 120, 196, hora === 'noite');
  moradores3(t);
  riacho3(t);
  bichos3(t, hora);
  if (hora === 'manha') raiosSol3(t);
  if (hora === 'noite') { bx.fillStyle = 'rgba(10,8,30,0.3)'; bx.fillRect(0, 0, W, H); luz3(O + 120, 190, 60, '#ffa040', 0.4); }
  vinheta3(hora === 'noite' ? 0.7 : 0.35);
}
function bgTaverna(t) {
  const cx = W / 2;
  bx.fillStyle = '#1a100c'; bx.fillRect(0, 0, W, H); bx.fillStyle = '#3a2418'; bx.fillRect(0, 120, W, 120);
  for (let x = 0; x < W; x += 30) { bx.fillStyle = '#2a1810'; bx.fillRect(x, 0, 3, 120); }
  bx.fillStyle = '#5a3a24'; bx.fillRect(cx - 90, 130, 180, 8);
  for (let i = 0; i < Math.floor(W / 40); i++) { const x = 14 + i * 40; if (Math.abs(x - cx) < 20) continue; bx.fillStyle = '#c8a060'; bx.fillRect(x, 120, 6, 10); bx.fillStyle = '#2a1a24'; bx.beginPath(); bx.ellipse(x + 3, 150, 7, 12, 0, 0, 7); bx.fill(); bx.fillStyle = '#c89878'; bx.beginPath(); bx.arc(x + 3, 134 + (Math.floor(t / 20 + i) % 2), 4, 0, 7); bx.fill(); }
  luz3(cx, 90, 90, '#ffa040', 0.45 + Math.sin(t / 8) * 0.04);
  bx.fillStyle = '#2a1a24'; bx.beginPath(); bx.ellipse(cx, 116, 10, 24, 0, 0, 7); bx.fill(); bx.fillStyle = '#e8c8a0'; bx.beginPath(); bx.arc(cx, 88, 6, 0, 7); bx.fill();
  // o bardo dedilha: alaúde e notas subindo
  bx.fillStyle = '#a8703a'; bx.fillRect(cx + 4, 104, 12, 6); bx.fillRect(cx + 14, 100, 10, 2);
  if (t % 24 === 0) poeira3(cx + 10, 96, 1, '#ffd890', { g: -0.03, v: 0.4, life: 70, s: 2 });
  particulas3(); vinheta3(0.7);
}
function bgCadeiras(t) {
  const cx = W / 2;
  bx.fillStyle = '#0c0a14'; bx.fillRect(0, 0, W, H);
  for (let i = 0; i < W / 30; i++) { bx.fillStyle = '#141020'; bx.fillRect(i * 30 + 8, 20, 10, 120); }
  bx.fillStyle = '#1a1628'; bx.beginPath(); bx.ellipse(cx, 150, 110, 40, 0, 0, 7); bx.fill();
  for (let i = 0; i < 8; i++) { const a = Math.PI + (i / 7) * Math.PI, x = cx + Math.cos(a) * 96, y = 150 + Math.sin(a) * 34; bx.fillStyle = i === 7 ? '#3a3a50' : '#5a4a6a'; bx.fillRect(x - 6, y - 30, 12, 30); bx.fillRect(x - 8, y - 8, 16, 4); if (i < 7) { bx.fillStyle = 'rgba(0,0,0,0.7)'; bx.beginPath(); bx.arc(x, y - 18, 5, 0, 7); bx.fill(); } else luz3(x, y - 16, 26, '#c8a0ff', 0.25 + Math.sin(t / 15) * 0.1); }
  if (t % 10 === 0) poeira3(rand(0, W), rand(30, 140), 1, 'rgba(200,180,255,0.5)', { g: 0.004, v: 0.15, life: 120 });
  particulas3(); vinheta3(0.75);
}
function bgSalaEscura(t) {
  const cx = W / 2;
  bx.fillStyle = '#0a0a0c'; bx.fillRect(0, 0, W, H);
  // lampião balançando na corrente
  const sw = Math.sin(t / 40) * 10, lx = cx + 40 + sw; bx.strokeStyle = '#3a3a40'; bx.beginPath(); bx.moveTo(cx + 40, 0); bx.lineTo(lx, 60); bx.stroke(); bx.fillStyle = '#5ac8ff'; bx.fillRect(Math.round(lx) - 3, 60, 6, 8);
  luz3(lx, 64, 90, '#5aa8ff', 0.35);
  bx.fillStyle = '#c8b890'; bx.fillRect(cx - 60, 120, 120, 70); bx.fillStyle = '#8a7a5a'; for (let i = 0; i < 9; i++) bx.fillRect(cx - 50 + i * 12, 130 + (i * 7) % 40, 10, 1);
  bx.fillStyle = '#d84a3a'; bx.fillRect(cx + 20, 150, 3, 3);
  bx.fillStyle = '#1a1a1e'; bx.fillRect(cx + 30, 100, 30, 40); bx.fillRect(cx + 20, 140, 24, 6);
  vinheta3(0.85);
}
