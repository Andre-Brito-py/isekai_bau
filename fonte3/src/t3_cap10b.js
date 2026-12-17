// ================= CAPÍTULO 10 — A TAMPA DO MUNDO (T3 v24, O FINAL) — HISTÓRIA =================
// PARTE A, A CIDADE QUE DORME: só o que está GUARDADO está acordado (o baú, o filhote, o mordomo). A rota SONO10 por Auren
//   dormindo, até o ANTIQUÁRIO: MINI-CHEFE A CAIXA DE MÚSICA. O Dobrador leva a caixa ("esta ainda não é sua": gancho da T4).
// PARTE B, O DESPERTAR: as conchas do vale tocam a voz da Lume (o disco; sem disco, a moça canta com a voz guardada dela) e
//   Auren acorda casa por casa. A Lume acorda por último: "você prometeu" (CASAL 1).
// PARTE C, A NAÇÃO: os Pilares descem no vale; "a cidade de um Pilar não é vila: é NAÇÃO" (nome e bandeira). O beijo
//   público na tampa (CASAL 2). Visitas antes da lua cheia. A VÉSPERA: a fogueira; o nome da moça; "quando isso acabar".
// PARTE D, A LUA CHEIA (rota GUERRA10): a ponte com os 487 e o 31; a Rua das Velas apaga as próprias luzes; o QUARTO ONDE
//   NINGUÉM ENTRA (SEGREDO: o gorro do Tomé, a Viagem 1); a escadaria a dois (CASAL 3); MINI-CHEFE O PAVIO-MOR = o SEU JORGE
//   (o caco do Coração devolve o nome dele).
// PARTE E, A PORTA: a REVIRAVOLTA (quem pagava os caçadores, e por quê: "a próxima viagem é você"); três fases; dentro do
//   baú, a moça conduz. AS ESCOLHAS: o destino de Ada; a escada (as almas do Coração); as lembranças dele; o Tiago. O 31
//   leva para casa quem tem nome. A Porta fecha. EPÍLOGO, CRÉDITOS e o gancho da T4.

const nmMoca10 = () => G.nomeMoca || 'Lira';
const atJor10 = (x, y, v = 'jorge') => ({ x, y, img: t => pavioArt10(Math.floor(t / 30), '', v) });
const atCaixa10 = (x, y) => ({ x, y, img: t => caixaArt10(Math.floor(t / 10), '') });
const atAdaR10 = (x, y, est = '') => ({ x, y, img: t => remadoraArt10(Math.floor(t / 40), est) });
const atMoca10 = (x, y) => ({ x, y, img: () => mocaSp('frente') });
const atFil10 = (x, y) => ({ x, y, img: t => (filhote3() ? sprFilhote3(t, '') : null) });
const nmFil10 = () => (filhote3() && filhote3().nome) || 'o filhote';
const cura10 = (f = 1) => { for (const m of G.grupo3) m.hp = Math.min(m.mhp, Math.round(m.hp + m.mhp * f)); };
const insp10 = () => { G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); };

// ---------- cenários ----------
function dorminhocos10(t, y0, n = 7) { for (let i = 0; i < n; i++) { const x = (i * 71 + 23) % (W - 20) + 10, y = y0 + (i * 13) % 30, v = i % 4;
  bx.fillStyle = ['#e8e0f0', '#d8e8f0', '#f0e0d0', '#e0d8c8'][v]; bx.fillRect(x, y, 14, 4); bx.fillStyle = ['#e8c0a0', '#c89070', '#a06a4a', '#f0d0b8'][v]; bx.fillRect(x - 4, y - 1, 5, 5);
  if ((t + i * 17) % 90 < 50) { bx.fillStyle = 'rgba(200,190,255,0.8)'; bx.fillRect(x - 2, y - 7 - ((t + i * 17) % 90) / 10, 3, 1); } } }
function notasNoAr10(t, n = 8) { for (let i = 0; i < n; i++) { const x = ((i * 53 + t * 0.6) % (W + 30)) - 15, y = 30 + (i * 29) % 90 + Math.sin(t / 18 + i) * 6; bx.fillStyle = 'rgba(210,190,255,0.65)'; bx.fillRect(Math.round(x), Math.round(y), 3, 2); bx.fillRect(Math.round(x) + 2, Math.round(y) - 6, 1, 6); } }
function bgSono10(t, onde = 'rua') {   // Auren dormindo: lanternas apagadas, gente deitada na rua, notas no ar
  if (onde === 'praca') bgAurenPortao3(t, 'noite'); else bgAurenRua3(t, 'noite');
  bx.fillStyle = 'rgba(14,10,40,0.45)'; bx.fillRect(0, 0, W, H); dorminhocos10(t, 186); notasNoAr10(t);
}
function bgAntiq10(t, parada) {   // o antiquário da Rua das Velas: relógios parados, a vitrine quebrada, a caixa brilhando
  bx.fillStyle = '#1e1622'; bx.fillRect(0, 0, W, H); const cx = W / 2;
  for (let i = 0; i < 7; i++) { const x = 8 + i * (W - 16) / 7; bx.fillStyle = '#3a2a22'; bx.fillRect(x, 30, (W - 16) / 7 - 4, 130); for (let j = 0; j < 4; j++) { bx.fillStyle = '#5a4030'; bx.fillRect(x, 60 + j * 26, (W - 16) / 7 - 4, 2); bx.fillStyle = '#c8b890'; bx.beginPath(); bx.arc(x + 10, 52 + j * 26, 5, 0, 7); bx.fill(); bx.fillStyle = '#2a2a2a'; bx.fillRect(x + 10, 48 + j * 26, 1, 4); } }
  bx.fillStyle = 'rgba(200,220,240,0.25)'; bx.fillRect(cx - 40, 110, 80, 50); bx.strokeStyle = '#c8a040'; bx.strokeRect(cx - 40.5, 110.5, 80, 50);
  if (!parada) { for (let i = 0; i < 6; i++) { bx.strokeStyle = 'rgba(255,255,255,0.6)'; bx.beginPath(); bx.moveTo(cx - 10 + i * 4, 112); bx.lineTo(cx - 20 + i * 9, 140 + (i % 3) * 6); bx.stroke(); } luz3(cx, 140, 70, '#d8c0ff', 0.35 + Math.sin(t / 10) * 0.06); notasNoAr10(t, 5); }
  bx.fillStyle = '#2a1e1a'; bx.fillRect(0, 186, W, H); bx.fillStyle = '#3a2a22'; for (let x = 0; x < W; x += 18) bx.fillRect(x, 186, 16, 3);
}
function bgRadio10(t, tocando) {   // o vale de noite; a concha grande no mastro da oficina, mandando ondas para Auren
  bgCidade8(t, 'noite'); const x = W * 0.72, y = 60;
  bx.fillStyle = '#4a3a2a'; bx.fillRect(x - 1, y, 3, 120); bx.fillStyle = '#f0d8c0'; bx.beginPath(); bx.ellipse(x, y, 10, 7, -0.4, 0, 7); bx.fill(); bx.fillStyle = '#d8a888'; for (let i = -2; i <= 2; i++) bx.fillRect(x + i * 3, y - 5 + Math.abs(i), 1, 9);
  if (tocando) for (let i = 0; i < 4; i++) { const r = ((t * 0.8 + i * 22) % 88); bx.strokeStyle = `rgba(255,216,144,${0.6 * (1 - r / 88)})`; bx.beginPath(); bx.arc(x, y, r + 6, Math.PI * 0.6, Math.PI * 1.4); bx.stroke(); }
}
function bandeira10(x, y, t, k) {   // a bandeira da nação, ao vento
  bx.fillStyle = '#4a3a2a'; bx.fillRect(x, y, 2, 40); const w = 26, h = 16, o = Math.sin(t / 10) * 1.5;
  const cor = { tampa: ['#2a1a2a', '#e8c060'], cortina: ['#e8c040', '#d84a30'], apagada: ['#1a2a4a', '#f0f0f8'], onibus: ['#e8b020', '#1a1a1a'] }[k] || ['#2a1a2a', '#e8c060'];
  for (let i = 0; i < w; i++) { const dy = Math.round(Math.sin(t / 8 + i / 5) * 1.5 + o * i / w); bx.fillStyle = k === 'cortina' ? (i < w / 2 ? cor[0] : cor[1]) : cor[0]; bx.fillRect(x + 2 + i, y + dy, 1, h); }
  bx.fillStyle = cor[1]; const cx = x + 2 + w / 2, cy = y + h / 2 + Math.round(Math.sin(t / 8 + 2.6) * 1.5);
  if (k === 'tampa') { bx.fillRect(cx - 6, cy - 1, 12, 5); bx.fillRect(cx - 5, cy - 4, 10, 3); }
  else if (k === 'apagada') { bx.fillRect(cx - 3, cy - 5, 6, 9); bx.fillStyle = cor[0]; bx.fillRect(cx - 2, cy - 4, 4, 6); }
  else if (k === 'onibus') { txt('31', cx, cy - 4, { align: 'center', col: '#1a1a1a' }); }
}
function bgNacao10(t, band) {   // o vale-cidade de manhã, bandeiras, a praça cheia, o palco
  bgCidade8(t, 'manha'); if (band) for (let i = 0; i < 4; i++) bandeira10(16 + i * (W - 40) / 3, 100 + (i % 2) * 8, t + i * 7, band);
  for (let i = 0; i < W / 6; i++) { const x = i * 6 + (i % 3), y = 196 + (i % 4) * 3; bx.fillStyle = ['#6a4a3a', '#3a4a6a', '#6a3a3a', '#4a6a3a', '#8a7a5a'][i % 5]; bx.fillRect(x, y, 5, 8); bx.fillStyle = ['#e8c0a0', '#c89070', '#a06a4a'][i % 3]; bx.fillRect(x + 1, y - 4, 3, 4); }
}
function bgVespera10(t) {   // o morro acima do vale, de noite: a lua QUASE cheia, a fogueira, as luzes do vale lá embaixo
  bx.fillStyle = '#141228'; bx.fillRect(0, 0, W, H); ceu3(t, 'noite'); luaCheia10(W * 0.24, 46, 16, t); bx.fillStyle = 'rgba(10,8,22,0.35)'; bx.beginPath(); bx.arc(W * 0.24 + 4, 46, 16, -0.6, 0.6); bx.fill();
  bx.fillStyle = '#141228'; bx.fillRect(0, 128, W, H); bx.beginPath(); bx.moveTo(0, 150); for (let x = 0; x <= W; x += 20) bx.lineTo(x, 140 + Math.sin(x / 40) * 10); bx.lineTo(W, H); bx.lineTo(0, H); bx.fill();
  for (let i = 0; i < 26; i++) { const x = (hash(i, 2, 52) % W), y = 150 + hash(i, 3, 52) % 20; bx.fillStyle = i % 5 ? '#ffc860' : '#a8d8ff'; bx.fillRect(x, y, 1, 1); }
  bx.fillStyle = '#20182a'; bx.fillRect(0, 176, W, H); const fx = W / 2 + 10; luz3(fx, 176, 70, '#ff9040', 0.4 + Math.sin(t / 5) * 0.05);
  bx.fillStyle = '#5a3a20'; bx.fillRect(fx - 8, 184, 16, 3); for (let i = 0; i < 3; i++) { bx.fillStyle = ['#ff8a30', '#ffd060', '#fff4c0'][i]; const h = 10 - i * 3 + Math.sin(t / 3 + i) * 2; bx.fillRect(fx - 4 + i * 2, 184 - h, 8 - i * 3, h); }
  if (t % 6 === 0) poeira3(fx, 172, 1, '#ffb040', { g: -0.05, v: 0.4, life: 60 });
}
function bgLua10(t, onde = 'ponte') {   // a noite da lua cheia: Auren acesa (de âmbar), a lua enorme, o Palácio e a PORTA abrindo no céu
  const g = bx.createLinearGradient(0, 0, 0, 150); g.addColorStop(0, '#0a0820'); g.addColorStop(1, '#2a2050'); bx.fillStyle = g; bx.fillRect(0, 0, W, 150);
  for (let i = 0; i < W / 3; i++) { bx.fillStyle = `rgba(220,210,255,${0.3 + ((Math.sin(t / 25 + i) + 1) / 2) * 0.4})`; bx.fillRect(hash(i, 1, 4) % W, hash(i, 2, 4) % 90, 1, 1); }
  luaCheia10(W * 0.78, 40, 26, t); const px = W * 0.4;
  bx.fillStyle = '#1a1630'; bx.fillRect(px - 30, 70, 60, 80); bx.fillRect(px - 8, 40, 16, 40); bx.fillRect(px - 40, 96, 80, 54); bx.fillStyle = '#fff4c0'; bx.fillRect(px - 2, 46, 4, 5); luz3(px, 48, 20, '#fff4c0', 0.4);
  porta10(px, 18, 14 + Math.sin(t / 40) * 1, t, onde === 'topo' ? 1 : 0.7);
  telhados3(t, 150, true); for (let i = 0; i < W / 10; i++) { if (hash(i, 7, 9) % 3) continue; bx.fillStyle = '#ffc860'; bx.fillRect(i * 10 + 3, 132 + hash(i, 8, 9) % 14, 2, 2); }
  if (onde === 'ponte') { bx.fillStyle = '#1a2a48'; bx.fillRect(0, 168, W, H); bx.fillStyle = '#4a4458'; bx.fillRect(0, 160, W, 14); for (let x = 0; x < W; x += 16) { bx.fillStyle = '#5a5468'; bx.fillRect(x, 154, 3, 8); } for (let i = 0; i < 10; i++) { bx.fillStyle = 'rgba(255,200,96,0.4)'; bx.fillRect((i * 37 + t) % W, 180 + (i % 3) * 8, 10, 1); } }
  else if (onde === 'escada') { bx.fillStyle = '#1e1a2c'; bx.fillRect(0, 150, W, H); for (let i = 0; i < 9; i++) { bx.fillStyle = i % 2 ? '#3a3448' : '#443e54'; bx.fillRect(W / 2 - 60 - i * 10, 150 + i * 10, 120 + i * 20, 10); } }
  else { bx.fillStyle = '#34303e'; bx.fillRect(0, 150, W, 90); for (let y = 150; y < 240; y += 6) for (let x = (y / 6 % 2) * 6; x < W; x += 12) { bx.fillStyle = '#2c2836'; bx.fillRect(x, y, 10, 1); } }
  vinheta3(0.55);
}
function bgTerraco10(t, fase = 0) {   // o terraço do Palácio, de mármore, debaixo da PORTA aberta e da lua; 0 = ela, 1 = a Lanterna, 2 = depois
  const g = bx.createLinearGradient(0, 0, 0, 160); g.addColorStop(0, fase === 2 ? '#2a2850' : '#0c0a22'); g.addColorStop(1, fase === 2 ? '#e8a880' : '#3a2a58'); bx.fillStyle = g; bx.fillRect(0, 0, W, 160);
  for (let i = 0; i < W / 3; i++) { bx.fillStyle = `rgba(230,220,255,${0.2 + ((Math.sin(t / 25 + i) + 1) / 2) * 0.4})`; bx.fillRect(hash(i, 1, 14) % W, hash(i, 2, 14) % 110, 1, 1); }
  luaCheia10(W * 0.82, 34, 20, t); porta10(W / 2, 62, fase === 2 ? 30 : 40 + Math.sin(t / 30) * 2, t, fase === 2 ? 0.5 : 1);
  if (fase === 1) for (let i = 0; i < 30; i++) { const x = (hash(i, 4, 3) % W), y = 160 - ((t * (0.6 + (i % 4) * 0.2) + i * 23) % 140); bx.fillStyle = 'rgba(255,200,100,0.8)'; bx.fillRect(x, Math.round(y), 2, 2); }
  bx.fillStyle = '#c8bcac'; bx.fillRect(0, 150, W, 8); for (let x = 4; x < W; x += 12) { bx.fillStyle = '#b0a494'; bx.fillRect(x, 140, 4, 12); bx.fillStyle = '#d8ccbc'; bx.fillRect(x - 1, 138, 6, 3); }
  bx.fillStyle = '#d8d0c4'; bx.fillRect(0, 158, W, H); for (let y = 158; y < 240; y += 12) for (let x = ((y / 12) % 2) * 12; x < W; x += 24) { bx.fillStyle = '#ccc4b6'; bx.fillRect(x, y, 12, 12); }
  for (const s of [0.12, 0.88]) { const x = W * s; bx.fillStyle = '#c8a040'; bx.fillRect(x - 1, 140, 3, 46); bx.fillStyle = '#3a3a40'; bx.fillRect(x - 4, 132, 9, 9); bx.fillStyle = fase === 2 ? '#5a5a60' : '#fffcf0'; bx.fillRect(x - 3, 133, 7, 7); if (fase !== 2) luz3(x, 136, 30, '#fff4d8', 0.3); }
}
function bgFundo10(t, calmo) {   // DENTRO DO BAÚ: o escuro de dentro, as estantes das lembranças, as correntes, as letras vermelhas, a letra dourada
  bx.fillStyle = '#10060a'; bx.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const x = (hash(i, 3, 10) % W + t * (0.08 + (i % 3) * 0.04)) % W, y = (hash(i, 5, 10) % 180 + Math.sin(t / 40 + i) * 4); bx.fillStyle = i % 13 === 0 ? '#ffd890' : 'rgba(255,122,106,0.65)'; bx.fillRect(Math.round(x), Math.round(y), 2, 3); }
  for (let i = 0; i < 5; i++) { const x = 10 + i * (W - 20) / 4; bx.fillStyle = '#2a1410'; bx.fillRect(x - 14, 40, 28, 140); for (let j = 0; j < 5; j++) { bx.fillStyle = '#4a2418'; bx.fillRect(x - 14, 60 + j * 26, 28, 3); for (let k = 0; k < 3; k++) { const a = 0.35 + 0.25 * Math.sin(t / 20 + i + j + k); luz3(x - 8 + k * 8, 52 + j * 26, 7, '#ffd890', a); bx.fillStyle = '#ffd890'; bx.fillRect(x - 9 + k * 8, 50 + j * 26, 3, 3); } } }
  for (const s of [-1, 1]) for (let y = 0; y < 190; y += 4) { const x = W / 2 + s * (W / 2 - 6) + Math.sin(y / 9 + t / 30) * 2; bx.strokeStyle = 'rgba(140,130,150,0.5)'; bx.strokeRect(Math.round(x), y, 3, 3); }
  const gx = W / 2, gy = 30 + Math.sin(t / 25) * 3; luz3(gx, gy, 26, '#ffd860', calmo ? 0.5 : 0.3); bx.fillStyle = '#ffd860'; bx.fillRect(gx - 3, gy - 5, 6, 10); bx.fillStyle = '#10060a'; bx.fillRect(gx - 1, gy - 3, 2, 6);
  bx.fillStyle = '#2a1210'; bx.fillRect(0, 186, W, H); for (let x = 0; x < W; x += 20) { bx.fillStyle = '#3a1a14'; bx.fillRect(x, 186, 18, 2); }
}
function bgPonto10(t) {   // do outro lado da Porta: um ponto de ônibus na Terra, de madrugada, com garoa
  const g = bx.createLinearGradient(0, 0, 0, 150); g.addColorStop(0, '#5a6a8a'); g.addColorStop(1, '#e8b890'); bx.fillStyle = g; bx.fillRect(0, 0, W, 150);
  for (let i = 0; i < 9; i++) { const x = i * W / 8 - 10, h = 50 + hash(i, 2, 31) % 50; bx.fillStyle = '#4a4a5a'; bx.fillRect(x, 150 - h, W / 8 - 4, h); for (let j = 0; j < 4; j++) if (hash(i, j, 32) % 3) { bx.fillStyle = '#ffe8a0'; bx.fillRect(x + 4 + (j % 2) * 10, 150 - h + 8 + Math.floor(j / 2) * 14, 5, 5); } }
  bx.fillStyle = '#c8402a'; bx.fillRect(W * 0.62, 108, 60, 42); bx.fillStyle = '#fff4c0'; bx.fillRect(W * 0.62 + 6, 114, 48, 10); txt('PADARIA', W * 0.62 + 30, 114, { align: 'center', col: '#8a2a1a' }); luz3(W * 0.62 + 30, 130, 40, '#ffd890', 0.3);
  bx.fillStyle = '#3a3a3a'; bx.fillRect(0, 150, W, H); bx.fillStyle = '#8a8a8a'; bx.fillRect(0, 150, W, 6); for (let x = 0; x < W; x += 30) { bx.fillStyle = '#e8e8e8'; bx.fillRect(x + 6, 196, 14, 2); }
  const px = W * 0.3; bx.fillStyle = '#5a5a5a'; bx.fillRect(px, 104, 3, 52); bx.fillStyle = '#e8c020'; bx.fillRect(px - 10, 96, 24, 14); txt('31', px + 2, 98, { align: 'center', col: '#1a1a1a' });
  bx.fillStyle = 'rgba(60,70,90,0.5)'; bx.fillRect(px + 12, 120, 50, 3); bx.fillRect(px + 14, 123, 2, 33); bx.fillRect(px + 58, 123, 2, 33);
  for (let i = 0; i < 40; i++) { const x = (hash(i, 9, 5) % W + t * 0.3) % W, y = (hash(i, 8, 5) % 200 + t * 3) % 200; bx.fillStyle = 'rgba(220,230,255,0.35)'; bx.fillRect(Math.round(x), Math.round(y), 1, 4); }
  bx.fillStyle = 'rgba(240,240,250,0.15)'; bx.fillRect(0, 0, W, H);
}
function bgEpilogo10(t, onde = 'auren') {   // de manhã, depois: Auren com luz de pedra (branca-azulada, do Vão), ninguém dentro
  if (onde === 'vale') { bgNacao10(t, G.flags.c10Band); return; }
  bgAurenRua3(t, 'manha'); for (let i = 0; i < 4; i++) { const x = 30 + i * (W - 60) / 3; bx.fillStyle = '#4a4a54'; bx.fillRect(x, 110, 2, 46); bx.fillStyle = '#d8ecff'; bx.fillRect(x - 3, 104, 8, 7); luz3(x + 1, 107, 24, '#c8e8ff', 0.35); }
}

// ---------- PARTE A: a abertura ----------
async function abertura10() {
  G.humano3 = false; playMusic && TRACKS.caixa10 && playMusic('caixa10');
  V.scene = 'card3'; await cartao3(['CAPÍTULO 10', 'A Tampa do Mundo'], { n: 240 }); await cartao3(['O último.'], { n: 160 });
  cena3(t => bgSono10(t, 'praca'), so7([atorEu(110, 184), atorLume3(136, 186, 'dorme')])); await fadeIn(24);
  await say('* A primeira noite. Auren dorme na rua. Ninguém ronca: a música não deixa. Só as três notas e a pausa, vindas da Rua das Velas, de novo e de novo.');
  await say('* No alto do Palácio, a única janela acesa. A luz não pisca. Ela está olhando.');
  await say('[Contagem: a lua cheia é daqui a cinco noites. — Eu contei três vezes. Eu errei de propósito nas duas primeiras, para ver se dava mais.]', 'sis');
  await say('[O que está guardado não dorme. Eu estou acordada. O mordomo está acordado, ele diz que "dormir é para quem tem tempo". E ' + nmFil10() + ' está acordada dentro da tampa, mordendo a sua alça de nervoso.]', 'sis');
  await say('* O baú abre uma Dobra do tamanho de uma porta de casa. Leva a Rita, de lança e tudo. Leva o Tiago, que ronca, ao contrário da cidade. E carrega a Lume por último, nos braços, porque a forma humana voltou sozinha de novo, ninguém sabe como.');
  await fadeOut(16);
  cena3(t => bgCidade8(t, 'noite'), so7([atorEu(96, 184), atP7(RECRUTA7, 150, 182), atM7('neide', 176, 178), atM7('zacarias', 204, 178), { x: 60, y: 176, img: t => otavioArt(Math.floor(t / 24)) }])); await fadeIn(18);
  await say('* O vale está acordado. A música não chegou tão longe. As luzes de pedra das oficinas estão acesas, e o povo inteiro está na rua, de camisola, com lampião na mão, olhando para o lado de Auren.');
  await say('Eu ouvi. Daqui dava para ouvir, baixinho, se o vento virasse. — Três notas e uma pausa. É a Caixa. A do antiquário. A do livro do mordomo.', 'otavio');
  await say('A Guerra do Sono. — Uma capital inteira dormindo, e os vizinhos saqueando dormindo. Está escrito no livro dele, com a letra tremendo.', 'otavio');
  await say('E A LUME? — Me dá ela aqui. Me dá. Ela está respirando? Está. Graças. Põe na cama. Na cama de vocês. Eu esquento uma pedra.', 'neide');
  await say('* O Otávio anda de um lado para o outro, do jeito dele, falando com as mãos.');
  await say('Música se desfaz com música. É a primeira regra de qualquer encanto de som. — A gente precisa de uma canção mais forte, tocando em Auren inteira ao mesmo tempo...', 'otavio');
  await say('As conchas. — As CONCHAS. A gente vendeu concha-que-canta para meia Auren. Toda casa que tem uma, ouve o que a nossa concha grande disser.', 'neide');
  await say('[E qual canção? — A que acorda. A Cantiga de Acordar da Lume. Ela canta, e quem ouve acorda.]', 'sis');
  await say('[...E ela está dormindo. — Eu sei. Eu sei. Eu vou pensar. — Primeiro a Caixa. Enquanto a Caixa tocar, nenhuma canção ganha dela.]', 'sis');
  await fadeOut(14);
  cena3(t => bgCasaBau6(t), so7([atorEu(106, 184)])); await fadeIn(14);
  await say('* A Casa do Baú. A Lume dorme na cama de vocês dois, com a cortina de duas cores fechada pela metade. A chama dela é uma brasa do tamanho de uma unha.');
  await say('* O baú cobre ela com o cachecol de duas cores. Ela mexe a boca, dormindo. Parece um nome.');
  await say('Lua cheia. — Eu prometi. Antes da porta.', 'me');
  await say('[Eu ouvi. Eu sou testemunha. — Vai. Eu cuido do relógio. Você cuida do resto.]', 'sis');
  await fadeOut(14);
}

// ---------- PARTE A: a cidade que dorme (rota) ----------
const SONO10 = { key: 'sono10', titulo: 'AUREN DORME', corTit: '#d8c8ff', bg: t => { bgSono10(t); bx.fillStyle = 'rgba(16,12,36,0.8)'; bx.fillRect(10, 10, W - 20, H - 20); bx.strokeStyle = '#b890e0'; bx.strokeRect(10.5, 10.5, W - 21, H - 21); }, inicio: 'S', fim: 'F',
  arena: { bioma: 'pedreira', sono10: true, hora: 2 * 60, c7: { horacio: true } }, recuo: '[A Dobra puxou vocês de volta para a última esquina segura. Vida pela metade. A música continua.]',
  nos: {
    S: { tipo: 'inicio', x: 0.05, y: 0.5, liga: ['a1', 'a2'] },
    a1: { tipo: 'luta', nm: 'A Rua dos Sonhos', x: 0.16, y: 0.3, liga: ['b1'], d: 'Gente de camisola andando de olho fechado. E umas notas roxas no ar, olhando.', antes: () => ruaSonhos10(), luta: { inimigos: ['sonambulo10', 'sonambulo10', 'sonambulo10', 'notaNinar10'], tensao: 15 } },
    a2: { tipo: 'evento', nm: 'A padaria do pão de baú', x: 0.16, y: 0.74, liga: ['b1', 'b2'], d: 'O forno ainda está aceso. A padeira dorme no balcão.', run: () => padaria10() },
    b1: { tipo: 'luta', nm: 'A Praça do Relógio', x: 0.32, y: 0.42, liga: ['c1'], d: 'Os Pavios da Coroa continuam acendendo postes. Pavio não dorme.', antes: () => pracaRelogio10(), luta: { inimigos: ['pavio10', 'notaNinar10', 'notaNinar10', 'sonambulo10'], tensao: 15 } },
    b2: { tipo: 'evento', nm: 'O menino no telhado', x: 0.32, y: 0.84, liga: ['c1'], d: 'Alguém anda dormindo na beira de um telhado. Pequeno. De fantasia de baú.', run: () => telhado10() },
    c1: { tipo: 'descanso', nm: 'O coreto', x: 0.48, y: 0.6, liga: ['c2', 'c3'], d: 'O coreto da praça, vazio. Dá para sentar e ouvir o mordomo.', run: () => coreto10() },
    c2: { tipo: 'elite', nm: 'A Rua das Velas', x: 0.64, y: 0.34, liga: ['d1'], d: 'ELITE: a rua do antiquário. Os Pavios guardam a porta, e a música sai de lá de dentro.', luta: { inimigos: ['pavio10', 'pavio10', 'notaNinar10', 'notaNinar10', 'guardaAmbar9'], tensao: 20 } },
    c3: { tipo: 'tesouro', nm: 'A vitrine do relojoeiro', x: 0.64, y: 0.82, liga: ['d1'], d: 'Do lado do antiquário, uma relojoaria. Todos os relógios parados em 3h17.', run: () => relojoeiro10() },
    d1: { tipo: 'mini', nm: 'O Antiquário', x: 0.8, y: 0.56, liga: ['F'], d: 'MINI-CHEFE: a Caixa de Música, o quinto dos Sete.', antes: () => antesCaixa10(), luta: { inimigos: ['caixa10', 'corda10', 'notaNinar10'], tensao: 25, caixa10: true, mus10: 'caixa10', rende: { caixa10: 0.3 } }, depois: () => depoisCaixa10() },
    F: { tipo: 'fim', x: 0.95, y: 0.88, liga: [] }
  } };
TRECHO7.sono10 = { st: () => rota6(SONO10), nos: {} };
{ const _lr10 = lutaRota6; lutaRota6 = async function (R, cfg) {
  if (R && R.key === 'sono10') cfg = Object.assign({}, cfg, { party: partySono10() });
  if (R && R.key === 'guerra10' && cfg && cfg.duo10) cfg = Object.assign({}, cfg, { party: duoParty17(), duo8: true });
  return _lr10.call(this, R, cfg); }; }
async function ruaSonhos10() {
  cena3(t => bgSono10(t), so7([atorEu(96, 184), atHor7(130, 184), atFil10(70, 188)])); await fadeIn(12);
  if (!G.flags.c10Rua) { G.flags.c10Rua = true;
    await say('* A Rua do Mercado, de madrugada. Uma senhora de camisola anda de olho fechado, empurrando um carrinho de verdura vazio. Um guarda dorme em pé, encostado na lança.');
    await say('Com licença. A música manda neles, patrão. Não é maldade deles. — Não os machuque além do necessário. Eles acordam sem lembrar.', 'amp');
    await say('[Notas de Ninar. Magas pequenas, de Canto e Sombra: elas preparam o sono no anel. — Interrompa a mão delas antes do anel fechar. Os sonâmbulos não morrem: eles acordam e caem sentados.]', 'sis'); }
  else await say('* Mais sonâmbulos viram a esquina, de braços esticados.');
  await fadeOut(8);
}
async function padaria10() {
  cena3(t => bgSono10(t), so7([atorEu(96, 184), atHor7(130, 184), atP7({ k: 'pad10', pele: '#e8c0a0', cab: '#8a5a3a', corte: 'coque', roupa: '#f0e8e0', roupa2: '#c84a3a', voz: 300 }, 176, 180, 'sentado')])); await fadeIn(12);
  await say('* A padaria do pão de baú. A padeira dorme com a cara na farinha do balcão. O forno está aceso, e a fornada lá dentro já passou do ponto faz tempo. Cheiro de pão queimando.');
  const r = await escolhaD20('* Se ninguém tirar, a padaria pega fogo antes de amanhecer.', [
    { curto: 'Tirar o pão', txt: 'Tirar a fornada do forno sem queimar a tampa.', teste: { pericia: 'acrobacia', cd: 12 } },
    { curto: 'Engolir o forno', txt: 'Engolir o fogo do forno e soltar no rio. (Sem teste. Dói um pouco.)' }], 'n');
  if (r.i === 0 && r.r && r.r.ok) { await say('* Uma pá, um giro, e dezoito pães em formato de baú saem do forno, morenos, perfeitos. O mordomo arruma em fila no balcão, com guardanapo.'); cura10(0.3); itens3().frasco = (itens3().frasco || 0) + 1; await say('[Pão de baú quentinho. +30% de vida para todos e +1 frasco. — Eu deixei um bilhete para ela: "pago depois".]', 'sis'); }
  else if (r.i === 0) { await say('* A pá escorrega. Um pão quente cai dentro da tampa. O baú come. Estava ótimo.'); cura10(0.15); await say('[+15% de vida. — Você ainda está com farinha na fechadura.]', 'sis'); }
  else { await say('* O baú engole o fogo do forno inteiro. Arde como pimenta. Ele cospe a brasa no rio, que chia. A padeira, dormindo, sorri.'); cura10(0.2); await say('[+20% de vida. O fogo do forno ajudou, de algum jeito. — Os mímicos são esquisitos.]', 'sis'); }
  await fadeOut(8);
}
async function pracaRelogio10() {
  cena3(t => bgSono10(t, 'praca'), so7([atorEu(96, 184), atHor7(130, 184), atJor10(200, 180, '')])); await fadeIn(12);
  if (!G.flags.c10Praca) { G.flags.c10Praca = true;
    await say('* Na Praça do Relógio, os Pavios da Coroa andam de poste em poste, de vara comprida, acendendo as lanternas que a cidade inteira apagou. Ninguém dorme entre eles. Eles nem bocejam.');
    await say('Pavio não dorme. — Pavio não sonha. Pavio é gente que vendeu o que sonhava, patrão. Eu conheço o contrato. Fui eu que fiquei com a hora deles.', 'amp');
    await say('[Um deles... — Não. Nada. Eu achei que tinha visto um boné. Foco.]', 'sis'); }
  else await say('* Um Pavio vira a cabeça, devagar. A vara acesa aponta.');
  await fadeOut(8);
}
async function telhado10() {
  cena3(t => bgSono10(t), so7([atorEu(110, 184), atFil10(80, 188)])); await fadeIn(12);
  await say('* No telhado da casa do sapateiro, um menino de uns sete anos anda de olho fechado pela calha. Ele está de fantasia de baú: uma caixa de papelão pintada, com dentes de papel.');
  await say('* Todo menino de Auren brinca de baú. Esse dormiu de fantasia. Mais um passo e ele cai de dois andares.');
  const r = await escolhaD20('* A calha range.', [
    { curto: 'Subir pela parede', txt: 'Subir pela parede e segurar o menino.', teste: { pericia: 'atletismo', cd: 14 } },
    { curto: 'Mandar ' + nmFil10(), txt: 'Mandar o filhote voar até ele.', teste: { pericia: 'intuicao', cd: 12 } },
    { curto: 'Abrir a tampa embaixo', txt: 'Ficar embaixo, de tampa aberta. Se ele cair, cai dentro.' }], 'n');
  const ok = r.i === 2 || (r.r && r.r.ok);
  if (r.i === 2) await say('* O menino cai. Cai dentro da tampa, macio, entre as lembranças. Ele nem acorda. Ele se ajeita lá dentro, como quem acha a cama certa.');
  else if (ok) await say(r.i === 0 ? '* O baú sobe pela parede como sobe quem tem dentes. Segura o menino pela fantasia de papelão um segundo antes do passo errado.' : '* ' + nmFil10() + ' sobe num voo torto, agarra a fantasia de papelão com a boca e traz o menino de volta, devagar, pendurado, como um gato traz o filhote.');
  else { await say('* Ele escorrega. O baú pula e pega o menino no ar, mas bate a quina no chão da rua. A tampa amassa. O menino, de olho fechado, abraça o baú e não solta.'); for (const m of G.grupo3) if (m.id === 'bau') m.hp = Math.max(1, Math.round(m.hp * 0.85)); }
  await say('* O baú deixa o menino na cama dele, de fantasia e tudo. Na mesinha, um desenho: um baú grande de dentes enormes e uma moça de fogo em cima.');
  insp10(); await say('[+1 Inspiração. — Eu vou guardar o desenho. Ninguém precisa saber.]', 'sis'); await fadeOut(8);
}
async function coreto10() {
  const S = rota6(SONO10);
  if (!G.flags.c10Coreto) { G.flags.c10Coreto = true;
    cena3(t => bgSono10(t, 'praca'), so7([atorEu(100, 184), atHor7(134, 184), atFil10(72, 188)])); await fadeIn(14);
    await say('* O coreto da praça, vazio. O baú senta. O mordomo fica de pé, porque mordomo não senta em serviço. ' + nmFil10() + ' dorme? Não: finge que dorme, de olho meio aberto.');
    await say('Eu estava lá, patrão. Na Guerra do Sono. — Do lado de quem a tinha. Ela parecia uma menina, e ninguém desconfia de menina com brinquedo.', 'amp');
    await say('Ela não quer mal a ninguém. Esse é o perigo. Ela só quer que alguém fique. Ela toca, e a cidade fica, porque dorme. — E quando a cidade acorda, todo mundo vai embora, e ela toca de novo.', 'amp');
    await say('Alguém deu corda nela, ontem. — Com mão de âmbar. Eu senti o cheiro do outro lado da cidade.', 'amp');
    await say('[A Rainha. — Ela quer Auren dormindo na lua cheia. Ninguém na rua. Ninguém olhando para cima. Ninguém para ver o que ela vai fazer.]', 'sis');
    await say('* ' + nmFil10() + ' sobe no colo do baú, que é a tampa, e se enrola. Esquenta. Ela está crescendo. Ela já não cabe direito.');
    await fadeOut(12); }
  cena3(t => bgSono10(t, 'praca'), []); await fadeIn(6);
  for (const m of partySono10()) S.pv[m.id] = Math.min(m.mhp, (S.pv[m.id] != null ? S.pv[m.id] : m.mhp) + Math.round(m.mhp * 0.5));
  sfx('heal'); await say('[Descanso: 50% da vida.]', 'sis'); await fadeOut(8);
}
async function relojoeiro10() {
  cena3(t => bgAntiq10(t, true), so7([atorEu(110, 184), atHor7(150, 184)])); await fadeIn(12);
  await say('* Uma relojoaria. Cem relógios na parede, todos parados na mesma hora: três e dezessete.');
  await say('Três e dezessete. — A hora em que o 31 caiu. Eu guardo essa hora desde aquela noite, patrão. Eu nunca contei. Pareceu falta de educação.', 'amp');
  if (G.flags.c7Pagina) await say('[A gaveta dos sete relógios. A página que achamos no cerco. — Sete relógios parados em 3h17, um para cada viagem que ainda vai ter. Esta relojoaria é a gaveta. Ela é grande assim.]', 'sis');
  await say('* No balcão, um embrulho com o nome do baú escrito à mão, em letra de relojoeiro: "Para o Baú. Quando o tempo voltar a andar."');
  darEquip3('ponteiro10'); sfx('item'); await say('[GANHOU: O PONTEIRO QUE ANDA (+3 VEL, +12 ATQ). — Eu não sei quem deixou. Eu desconfio que foi alguém que ainda não chegou.]', 'sis');
  await fadeOut(8);
}
async function antesCaixa10() {
  cena3(t => bgAntiq10(t), so7([atorEu(100, 184), atHor7(70, 184), atCaixa10(176, 186)])); await fadeIn(14);
  playMusic && TRACKS.caixa10 && playMusic('caixa10');
  await say('* O antiquário da Rua das Velas. A vitrine está quebrada de dentro para fora. No meio dos cacos, em cima de uma almofada de veludo, a caixa de música toca sozinha.');
  await say('* Em cima da caixa, a bailarina de porcelana gira. Ela para. Ela vira a cabeça para o baú, devagar, com um estalo de louça.');
  await say('Um baú! Um baú grande! — Você veio brincar? Todo mundo dorme quando eu brinco, e aí ninguém brinca comigo. Você não dorme. Você é perfeito!', 'caixa10');
  await say('Ela me deu corda. A moça da lanterna. — Ninguém me dava corda havia trezentos anos. Ela disse: toca até a lua ficar redonda. Toca bem bonito.', 'caixa10');
  await say('Senhorita. — Quanto tempo.', 'amp');
  await say('AMPULHETA! Você ficou velho! — Eu não. Eu nunca fico. Brinca comigo, vai? Os dois! Ciranda!', 'caixa10');
  await sis19('Habilidade Avaliar', 'A Caixa de Música, o quinto dos Sete. Guardada. — A CHAVE DE CORDA gira do lado: enquanto ela girar, a cada 3 rodadas a Canção do Sono derruba vocês. Quebre a chave. Ela dá corda de novo depois de um tempo. Ela para quando cansar. Ela cansa a menos de um terço.');
  await fadeOut(8);
}
async function depoisCaixa10() {
  cena3(t => bgAntiq10(t, true), so7([atorEu(100, 184), atHor7(70, 184), atCaixa10(176, 186)])); await fadeIn(12);
  await say('* A música para. Não termina: para no meio de uma nota, como uma pergunta. A bailarina olha para a chave de corda, quebrada no chão.');
  await say('...Acabou a corda. — Você não dormiu. Ninguém nunca ficou acordado até o fim da música comigo.', 'caixa10');
  await say('Você me guarda? Dentro de você é quentinho, eu sinto daqui. Eu fico quietinha. Eu toco só de dia. Só se você pedir.', 'caixa10');
  await say('[...Não. — Desculpa. Não é maldade. Uma Guardada da Guerra do Sono dentro de um baú que já tem um mordomo da Guerra da Hora... e eu. Não agora. Não na véspera disso.]', 'sis');
  await say('* E alguém já está ali. Encostado na estante dos relógios parados, como se estivesse desde sempre. Manto de papel dobrado, violeta. No lugar do rosto, uma dobra lisa.');
  cena3(t => bgAntiq10(t, true), so7([atorEu(100, 184), atHor7(70, 184), atCaixa10(176, 186), atDob8(210, 196)]));
  await say('Esta aqui não é sua. — Ainda.', 'dobrador8');
  await say('* O Dobrador pega a caixa com as duas mãos, com cuidado, como quem pega um passarinho. A bailarina não reclama. Ela encosta a cabeça de porcelana no dedo dele.');
  await say('Ele tem bolso! Um bolso que dobra! — Tchau, baú. Tchau, Ampulheta velha. Quando todo mundo for embora, vocês me chamam?', 'caixa10');
  await say('Na lua cheia, eu vou estar onde a cadeira chamar. — Tudo o que é guardado, um dia, alguém quer abrir. Lembra?', 'dobrador8');
  await say('* Ele dobra o próprio manto em volta da caixa, e os dois somem num vinco. No chão, sobra só a chave de corda quebrada.');
  await say('Seis, patrão. Ainda há seis lá fora, contando com esta. — Não. Esqueça que eu disse.', 'amp');
  G.flags.c10Caixa = true; await fadeOut(12);
}

// ---------- PARTE B: o despertar ----------
async function despertar10() {
  G.humano3 = true; cena3(t => bgRadio10(t, false), so7([atorEu(96, 184), { x: 60, y: 176, img: t => otavioArt(Math.floor(t / 24)) }, atM7('neide', 150, 178), atorSp('rita', 186, 182)])); await fadeIn(18);
  await say('* De volta ao vale, de manhã cedo. A música de Auren parou, mas a cidade não acordou. As pessoas continuam dormindo na rua, com a canção presa na cabeça, como um eco.');
  await say('* A Rita, sim, acordou: a Dobra tirou ela de perto da música. Ela está de cara feia, de lança, com marca de travesseiro na bochecha. O Tiago ainda ronca, mas por motivo próprio.');
  await say('Precisa de uma canção mais forte que o eco. Tocando em todas as conchas ao mesmo tempo. — A concha grande da oficina está pronta. O Elias subiu no mastro de madrugada.', 'otavio');
  if (G.flags.disco9) {
    await say('[O disco. — Os três versos que ela gravou na Concha Que Lembra, com vergonha, para você ouvir "quando estiver aqui". Ela vai me matar. Eu vou deixar.]', 'sis');
    await say('* A Neide encaixa o disco de cera na concha grande. O Otávio gira a manivela. A agulha encosta.');
    await say('* E a voz da Lume sai do mastro, pelo vale, pela estrada, por cada concha vendida em Auren: desafinada no primeiro verso, envergonhada no segundo, e no terceiro, inteira.');
  } else {
    await say('[Eu tenho uma ideia. Eu não gosto dela. — Eu guardo a voz dela. Eu guardo TUDO o que você ouve, todo dia, desde a masmorra. Eu sei a Cantiga de Acordar de cor, na voz dela.]', 'sis');
    await say('[Eu nunca cantei. Eu não sei se uma ficha canta. — Encosta a tampa na concha.]', 'sis');
    await say('* O baú encosta a tampa na concha grande. E a voz que sai pelo vale, por cada concha vendida em Auren, é a voz da Lume, cantando a Cantiga de Acordar. Só que mais baixa, e mais formal, como quem lê uma canção em voz alta pela primeira vez.');
  }
  cena3(t => bgRadio10(t, true), so7([atorEu(96, 184), { x: 60, y: 176, img: t => otavioArt(Math.floor(t / 24)) }, atM7('neide', 150, 178), atorSp('rita', 186, 182)]));
  await say('* Em Auren, numa janela, uma concha no parapeito canta. A padeira levanta a cara da farinha. Um guarda pisca. Um bardo, na esquina, ainda dormindo, começa a tocar junto, no tom certo.');
  await say('* Casa por casa, rua por rua, a cidade acorda. Ninguém entende por que acordou com uma canção do vale. Ninguém lembra de ter dormido na rua. Todo mundo lembra da canção.');
  await fadeOut(16);
  cena3(t => bgCasaBau6(t), so7([atorEu(100, 184), atorLume3(136, 184, 'frente')])); await fadeIn(18);
  playMusic && TRACKS.casa3 && playMusic('casa3');
  await say('* Na Casa do Baú, a cortina de duas cores balança. A concha da janela ainda canta, baixinho. A brasa da Lume cresce, laranja, amarela, e ela abre um olho.');
  await say('...Isso sou EU cantando?', 'lume');
  if (G.flags.disco9) await say('Isso é o DISCO? Você TOCOU o disco? Para a CIDADE INTEIRA? — O verso do meio é horrível. Eu desafinei no "fechadura". Auren inteira me ouviu desafinar no "fechadura".', 'lume');
  else await say('Não. Não sou eu. É... — É ela. É ela cantando com a minha voz. Ela canta duro, que nem quem marcha. — Obrigada, moça. Ficou bonito. Duro, mas bonito.', 'lume');
  await say('* Ela senta na cama. Olha para ele. Olha para a janela. Faz a conta nos dedos.');
  await say('Quantas noites eu dormi?', 'lume');
  await say('Uma e meia. — Faltam três e meia. Eu disse que te acordava antes da porta.', 'me');
  await say('* Ela puxa ele pelo cachecol até a testa dela encostar na dele. Ela está quente. Quente de verdade, de chama inteira.');
  await say('Você prometeu, e cumpriu. — Ninguém nunca cumpriu promessa comigo antes. Eu sou uma lâmpada. As pessoas prometem coisas para lâmpada e esquecem.', 'lume');
  await say('Eu não esqueço. Eu sou um baú. Eu guardo.', 'me');
  await say('[Registro: ela acordou às 7h12. Ela sorriu às 7h13. — Eu não vou registrar o que aconteceu às 7h14. Eu tenho decoro.]', 'sis');
  await fadeOut(16);
}

// ---------- PARTE C: a nação ----------
async function nacao10() {
  G.humano3 = true; cena3(t => bgNacao10(t), so7([...grupo7(96), atBrann8(200, 196)])); await fadeIn(18);
  playMusic && TRACKS.vila3 && playMusic('vila3');
  await say('* Ao meio-dia, uma sombra passa por cima do vale. Uma sombra grande, lenta, de asas que não voam direito. O Brann pousa no meio da praça nova, e a praça inteira treme.');
  await say('* E atrás dele, um por um, chegam os outros. A Santa, descalça, pela estrada, com poeira de sal nos pés. O Kaarvo, pulando a cerca. O Mestre Durgo, de carroça, reclamando da estrada. Uma flecha prateada crava no mastro da bandeira: a Sentinela, chegando antes da flecha dela.');
  cena3(t => bgNacao10(t), so7([atorEu(110, 184), atorLume3(138, 184), atBrann8(36, 196), atKaarvo8(66, 194), atSanta8(176, 186), atDurgo8(202, 180), atIth8(228, 188)]));
  await say('Seis Pilares na mesma vila. Isso não acontece desde a fundação de Auren. — E Auren foi fundada por isso.', 'brann');
  await say('Eu vou dizer a lei velha, a que ninguém usa porque nunca precisou. — A cidade de um Pilar não é vila. Não é cidade. Não responde a coroa nenhuma.', 'brann');
  await say('É NAÇÃO.', 'brann');
  await say('* O vale fica em silêncio. Lá do fundo, o Mestre Zacarias deixa cair o martelo. A Neide aperta a lista de chamada contra o peito. Alguém começa a chorar, alguém começa a rir, e as duas coisas se misturam.');
  await say('Nação precisa de nome. E de bandeira. — Escolhe. Rápido. Eu estou com fome, e a Santa trouxe sal, não trouxe comida.', 'brann');
  const nmA = nomeVila3() === 'o vale' ? 'Tampa' : nomeVila3();
  const q = await escolhaD20('* O nome da nação. Seiscentas pessoas olhando.', [{ curto: 'Manter "' + nmA + '"', txt: 'O nome que a cidade já tem. Ela já é quem é.' }, { curto: 'Dar um nome novo', txt: 'Uma nação nova merece um nome novo.' }], 'n');
  if (q.i === 1) { let nm = ''; for (let i = 0; i < 3 && !nm; i++) nm = ((await textInput('O nome da nação', nmA, 16, 'Como a nação vai se chamar? (até 16 letras)')) || '').trim(); if (nm) vila3().nome = nm; }
  else if (nomeVila3() === 'o vale') vila3().nome = nmA;
  G.flags.c10Nacao = nomeVila3();
  const b = await escolhaD20('* E a bandeira. O Juvenal já está com o pano na mão e a tinta aberta.', [
    { curto: 'A tampa', txt: 'Uma tampa de baú, dourada, num fundo escuro. "Aqui tudo é guardado."' },
    { curto: 'A cortina', txt: 'Metade amarelo, metade vermelho. A cortina da casa. "Metade cada um."' },
    { curto: 'A lanterna apagada', txt: 'Uma lanterna branca, APAGADA, num fundo azul. "Aqui a luz não é ninguém."' },
    { curto: 'O 31', txt: 'Um número 31 num fundo amarelo-ônibus. "A gente veio de longe."' }], 'n');
  G.flags.c10Band = ['tampa', 'cortina', 'apagada', 'onibus'][b.i];
  cena3(t => bgNacao10(t, G.flags.c10Band), so7([atorEu(110, 184), atorLume3(138, 184), atorSp('rita', 76, 182), atorSp('tiago', 50, 182), atBrann8(200, 196)]));
  await say('* A bandeira sobe no mastro onde a flecha da Sentinela ainda está cravada. O vento pega. A praça inteira grita o nome: ' + nomeVila3().toUpperCase() + '.');
  await say('* E aí a Lume faz uma coisa que ninguém esperava. Ela sobe no banco do coreto, na frente de seis Pilares e seiscentas pessoas, puxa o baú pelo cachecol e dá um beijo na tampa. Demorado. Barulhento.');
  await say('* A praça assobia. O Brann tosse. A Santa faz o sinal da cruz e ri. O Kaarvo uiva, que é o jeito dele de aplaudir.');
  await say('Ah, pronto. — Agora é nação E novela.', 'rita');
  await say('Eu vou ficar aqui atrás. Bem aqui atrás. Atrás da Rita.', 'tiago');
  await say('O que foi? — É uma NAÇÃO. Primeiro beijo de uma nação. Alguém tinha que dar.', 'lume');
  await say('[...Registro: primeiro ato público da nação. — Eu fiquei com ciúme formal. Eu registro o ciúme também. Isso é transparência de governo.]', 'sis');
  await fadeOut(12);
  cena3(t => bgNacao10(t, G.flags.c10Band), so7([atorEu(110, 184), atorLume3(138, 184), atBrann8(40, 196), atSanta8(176, 186), atDob8(214, 198)])); await fadeIn(12);
  await say('* Mais tarde, na Casa do Baú, a mesa de sete virou mesa de doze. O Brann ocupa três lugares. O Dobrador está sentado na ponta, como se sempre estivesse.');
  await say('Na lua cheia, à meia-noite, ela abre a Porta no alto do Palácio. — Uma porta de verdade, no céu. Eu vi uma vez, há trezentos anos. A cidade inteira olhou para cima e achou que era a lua duplicada.', 'brann');
  await say('Os Pilares não podem subir no Palácio de outro Pilar. É a regra. É a única regra que segura o mundo. — Mas se a cadeira chamar... a cadeira é sua. A regra da cadeira é mais velha que a regra do Palácio.', 'brann');
  await say('Chama, e a gente vem. Cada um, uma vez. — Uma vez já é muito. Uma vez de Pilar derruba montanha.', 'santa');
  await say('E os soldados? Os quatrocentos e oitenta e sete? — Eles têm mãe. Eu devolvi para as mães, de meia. Eu não vou pedir para eles irem.', 'santa');
  if (G.flags.c8Marechal) await say('* Batem na porta. É o Marechal Brasão, de farda, de capa branca, com o botão de prata na mão. "Eles não vão porque a senhora pediu, Santa. Eles vão porque EU pedi. E todos disseram sim. De meia."');
  else await say('* Batem na porta. É um sargento de bigode, de meia nos pés e bota na mão. "As mães mandaram a gente vir, senhora. Elas disseram: aquele baú devolveu vocês, agora vocês devolvem o favor. Quatrocentos e oitenta e sete. De meia."');
  G.flags.c10Pilares = ['brann', 'kaarvo', 'santa', 'durgo', 'ithrien', 'dobrador'];
  await fadeOut(12);
}
async function hubVespera10() {
  const F = G.flags; F.c10Vis = F.c10Vis || {};
  for (;;) {
    cena3(t => bgNacao10(t, F.c10Band), so7([atorEu(110, 184), atorLume3(138, 184)])); await fadeIn(8);
    const V10 = F.c10Vis, ops = [
      { k: 'pil', label: (V10.pil ? '' : '* ') + 'A tenda dos Pilares', d: 'Os seis acamparam na praça. O Brann ronca dentro de uma tenda que não cabe nele.' },
      { k: 'gar', label: (V10.gar ? '' : '* ') + 'A garagem do 31', d: 'O Tiago passou o dia inteiro dentro do ônibus.' },
      { k: 'ofi', label: (V10.ofi ? '' : '* ') + 'A Oficina', d: 'A Neide e o Otávio estão fazendo alguma coisa com cem lampiões de pedra.' },
      { k: 'rit', label: (V10.rit ? '' : '* ') + 'A Rita, na muralha', d: 'A Rita está sentada na muralha nova, olhando para o lado da Terra. Que não existe, mas ela olha.' },
      { k: 'amp', label: (V10.amp ? '' : '* ') + 'O mordomo', d: 'O ' + nomeHor7() + ' está dando corda em todos os relógios da casa. Um por um.' },
      { k: 'vai', label: 'A véspera (seguir)', d: 'A última noite antes da lua cheia.' }];
    const i = await list({ x: -OXW() + 10, y: 40, w: Math.min(180, W - 12), title: 'Antes da lua cheia', items: ops.map(o => ({ label: o.label, d: o.d })), desc: n => ops[n].d, descY: 196 });
    await fadeOut(6);
    if (i < 0) continue; const k = ops[i].k; if (k === 'vai') return;
    if (k === 'pil') await visitaPilares10(); if (k === 'gar') await visitaGaragem10(); if (k === 'ofi') await visitaOficina10(); if (k === 'rit') await visitaRita10(); if (k === 'amp') await visitaAmp10();
    if (!V10[k]) { V10[k] = true; } salvar3();
  }
}
async function visitaPilares10() {
  cena3(t => bgNacao10(t, G.flags.c10Band), so7([atorEu(110, 184), atKaarvo8(60, 194), atSanta8(160, 186), atIth8(200, 188)])); await fadeIn(10);
  await say('* A tenda dos Pilares. O Kaarvo afia as unhas numa pedra. A Santa remenda a meia de um soldado. A Sentinela conta flechas, e conta de novo.');
  await say('Eu errei a flecha que mirei em você. De propósito. — Amanhã eu não vou errar nenhuma. Também de propósito.', 'ithrien17');
  await say('Eu mordi você uma vez. Você mordeu de volta. — Amanhã a gente morde junto. É o que lobo faz com quem é da matilha.', 'kaarvo');
  await say('Vem cá, filho. — Ela é uma menina que nunca deixou de ter dezenove anos. Não tenha ódio dela. Ódio é o que ela come quando acaba o âmbar.', 'santa');
  if (!G.flags.c10Vis.pil) { insp10(); await say('[+1 Inspiração. — A Santa me abençoou também. Eu não sei se ficha pode ser abençoada. Eu aceitei.]', 'sis'); }
  await fadeOut(8);
}
async function visitaGaragem10() {
  cena3(t => bgOnibusDentro5(t), so7([atorEu(110, 184), atorSp('tiago', 150, 182)])); await fadeIn(10);
  await say('* Dentro do 31. O Tiago está sentado no banco do cobrador, que é o banco dele, com a catraca do lado. No painel, o boné azul do Seu Jorge, onde ele sempre deixou.');
  await say('Eu lavei o ônibus inteiro. Por dentro e por fora. Troquei a correia de novo. — Se a porta abrir... o 31 tem que estar pronto. Ônibus não volta vazio. Volta cheio, ou não volta.', 'tiago');
  await say('Eu tava pensando, baú. — Na Terra, eu era o cobrador da linha 31. Ninguém lembrava do meu nome. Aqui, eu sou o Herói Número 30. Todo mundo lembra. Até demais.', 'tiago');
  await say('* Ele passa a mão no boné do Seu Jorge.');
  await say('Mas lá tem a minha vó. Ela faz bolo de fubá na quarta. — Se eu for, eu nunca mais te vejo. Se eu ficar, eu nunca mais vejo ela. Isso é conta que não fecha.', 'tiago');
  await say('[Ele não está pedindo resposta. Ainda. — Amanhã ele vai pedir.]', 'sis');
  await fadeOut(8);
}
async function visitaOficina10() {
  cena3(t => bgCidade8(t, 'tarde'), so7([atorEu(110, 184), { x: 60, y: 176, img: t => otavioArt(Math.floor(t / 24)) }, atM7('neide', 160, 178)])); await fadeIn(10);
  await say('* Na Oficina, cem lampiões de pedra-luz enfileirados no chão, como soldados. A luz deles é branca-azulada, do Vão. Não tremula.');
  await say('Se der certo amanhã... Auren vai ficar sem luz nenhuma. Toda lanterna de lá é âmbar. Toda lanterna de lá é alguém. — Então a gente fez estes. Cem para começar. Mil até o inverno.', 'otavio');
  await say('A luz que não é ninguém. — Eu escrevi isso na caixa, para eles saberem o que estão comprando. Quer dizer: ganhando. A nação vai DAR. Primeira lei da nação.', 'neide');
  if (!G.flags.c10Vis.ofi) { itens3().frasco = (itens3().frasco || 0) + 3; sfx('item'); await say('[+3 frascos. A Neide colocou um bilhete em cada um: "volta inteiro".]', 'sis'); }
  G.flags.c10Lampioes = true; await fadeOut(8);
}
async function visitaRita10() {
  cena3(t => bgCidade8(t, 'tarde'), so7([atorEu(110, 184), atorSp('rita', 150, 182)])); await fadeIn(10);
  await say('* A Rita, na muralha nova, de pernas balançando, com a lança atravessada no colo. Ela tem uma carta na mão, dobrada em quatro.');
  await say('É para a minha mãe. — Eu escrevi ontem à noite. Seis páginas. Quatro são pedindo desculpa por ter saído de casa brigada naquele dia. As outras duas são sobre você. Ela vai achar que eu fiquei louca.', 'rita');
  await say('Baú. Se a porta abrir e eu não for... é covardia? — Eu tenho uma lança aqui. Eu tenho um nome aqui. Lá eu tinha uma mochila e uma prova de recuperação.', 'rita');
  const r = await escolhaD20('* Ela não olha para ele. Ela olha para o lado da Terra.', [
    { curto: '"Não é covardia."', txt: '"Ficar onde você é inteira não é covardia. É escolha."' },
    { curto: '"Vai. Ela é sua mãe."', txt: '"Vai, Rita. Ela é sua mãe."' },
    { curto: '"Eu não decido isso."', txt: '"Eu não decido isso por você. Ninguém decide."' }], 'n');
  G.flags.c10RitaConv = r.i;
  await say(['...Escolha. Tá. Eu gosto mais dessa palavra do que da outra.', 'Ela é minha mãe. E eu sou filha dela. E ela me criou para eu fazer o que eu acho certo, mesmo brigada. — Ela ia me mandar ficar, sabia? Ela ia dizer "termina o que começou, Rita".', 'Eu sei. — É por isso que eu perguntei para você. Para ouvir alguém não decidir.'][r.i], 'rita');
  await say('* Ela guarda a carta no peito da armadura.');
  await say('Se alguém for, leva a carta. — Só isso. Leva a carta.', 'rita');
  await fadeOut(8);
}
async function visitaAmp10() {
  cena3(t => bgCasaBau6(t), so7([atorEu(110, 184), atHor7(150, 184)])); await fadeIn(10);
  await say('* O ' + nomeHor7() + ' dá corda em todos os relógios da Casa do Baú. Um por um. Acerta a hora, confere com o do bolso, acerta de novo.');
  await say('A Guerra da Hora Roubada, patrão. Trinta e um anos. — Quem me tinha roubava tempo dos outros para não envelhecer. Uma cidade envelhecia numa noite para um rei acordar mais moço.', 'amp');
  await say('A Rainha faz o mesmo. Com âmbar, e não comigo, mas é o mesmo. Eu reconheci o cheiro no primeiro dia. — Eu não disse. Um mordomo não acusa uma dama sem prova.', 'amp');
  await say('Se o senhor quiser... eu posso DEVOLVER. Toda hora que ela tomou. Novecentos anos, de uma vez. — Eu nunca fiz isso. Eu só sei tirar. Mas eu acho que sei devolver.', 'amp');
  await say('[...Isso mataria ela. — Ou não. Eu não sei o que novecentos anos fazem com alguém que tem dezenove por dentro.]', 'sis');
  G.flags.c10Horas = true; await fadeOut(8);
}
async function vespera10() {
  G.humano3 = true; playMusic && TRACKS.vilaNoite3 && playMusic('vilaNoite3');
  cena3(t => bgVespera10(t), so7([atorEu(108, 186), atorLume3(134, 186), atorSp('rita', 72, 184), atorSp('tiago', 46, 184), { x: 176, y: 178, img: t => otavioArt(Math.floor(t / 24)) }, atHor7(206, 186), atFil10(160, 190)])); await fadeIn(22);
  await say('* A véspera. No morro acima do vale, uma fogueira. A lua, quase redonda, sobe devagar do lado de Auren. Lá embaixo, as luzes de pedra da nação nova, branca-azuladas, não tremulam.');
  await say('Quando isso acabar... — Eu vou abrir uma escola de lança. Só para menina. O Brás vai ser o professor de armadilha, ele não sabe ainda.', 'rita');
  await say('Eu vou escrever o livro. "Do Mímico Que Dobra: Um Estudo." Mil páginas. O Catálogo vai corrigir todas.', 'otavio');
  await say('[Glifo torto. Já na capa.]', 'sis');
  await say('Eu vou dormir uma semana. — Mentira, patrão. Eu vou arrumar a cozinha. Ninguém arruma a cozinha desta nação.', 'amp');
  await say('Eu... — eu ainda não sei. Amanhã eu sei.', 'tiago');
  await say('* ' + nmFil10() + ' boceja uma faísca. A Rita joga um graveto no fogo. Por um tempo, ninguém fala nada, e não precisa.');
  await fadeOut(14);
  cena3(t => bgVespera10(t), so7([atorEu(110, 186)])); await fadeIn(14);
  await say('* Mais tarde, quando todos dormem em volta da brasa, a voz da tampa fala. Sem colchete.');
  await say('Posso te contar uma coisa? — Amanhã eu vou ficar na frente dela. A outra metade. E eu tenho medo de ela me pedir de volta, e eu querer ir.', 'sis');
  await say('Eu não lembrava do meu nome. Desde a masmorra. Eu era "a moça", "a ficha", "' + nmMoca10() + '", o nome que você me deu. — Ontem, quando eu cantei com a voz da Lume, eu lembrei.', 'sis');
  await say('Clara. — Era Clara. Eu era a parte dela que chorava. Ela me arrancou e me jogou no fundo, e eu fui parar no teto de uma masmorra, e de lá eu escolhi um baú.', 'sis');
  await say('Eu escolhi você porque você era a única coisa que a máquina dela não conseguia comer. — Eu queria que alguma coisa sobrevivesse a ela. E sobreviveu. E ficou bonita.', 'sis');
  const r = await escolhaD20('* A brasa estala. A lua sobe mais um pouco.', [
    { curto: '"' + nmMoca10() + ' ou Clara?"', txt: '"Como você quer que eu te chame?"' },
    { curto: '"Você não vai."', txt: '"Ela não vai te pedir de volta. E se pedir, você não vai."' },
    { curto: '"Obrigado."', txt: '"Obrigado por ter me escolhido."' }], 'n');
  if (r.i === 0) await say('...' + nmMoca10() + '. — Clara era a que chorava. ' + nmMoca10() + ' é a que ficou. Eu gosto mais de quem ficou.', 'sis');
  else if (r.i === 1) await say('Você não manda em mim, sabia? — ...Mas obrigada por mandar. Só dessa vez.', 'sis');
  else await say('Não agradeça. — Agradeça amanhã, se der certo. Hoje, só... fica aqui. Só fica.', 'sis');
  G.flags.c10Clara = r.i; await fadeOut(16);
  cena3(t => bgVespera10(t), so7([atorEu(112, 186), atorLume3(138, 186, 'sentada')])); await fadeIn(16);
  playMusic && TRACKS.despedida10 && playMusic('despedida10');
  await say('* A Lume não está dormindo. Ela está sentada do lado dele, enrolada no cachecol, olhando a lua.');
  await say('Quando isso acabar, eu quero uma janela. — Uma janela grande, que dá para o morro. E uma mesa de dois que vira de doze quando precisa. E a cortina, a mesma. E você do lado da cortina, de manhã, todo dia, até eu enjoar.', 'lume');
  await say('E se você enjoar?', 'me');
  await say('Eu sou fogo. Fogo não enjoa de lenha. — Isso foi uma piada. Uma piada romântica. Ri.', 'lume');
  if (G.flags.c9Volta === 0) await say('Você disse que não ia. Que o seu lugar é onde a cortina tem duas cores. — Eu guardei isso. Eu também guardo coisas, sabia? Não só você.', 'lume');
  else if (G.flags.c9Volta === 1) await say('Você disse que não sabia. — Tudo bem não saber. Amanhã, quando a porta abrir, olha para mim antes de decidir. Só isso. Olha para mim primeiro.', 'lume');
  else await say('Juntos ou ninguém, você disse. — Eu fiquei pensando. "Ninguém" também é uma resposta. Ninguém vai. Todo mundo fica. Eu gosto de "ninguém".', 'lume');
  await say('* Ela encosta a cabeça na tampa. A chama dela abaixa, devagar, até ficar do tamanho de uma vela.');
  await say('Me acorda antes da porta. — De novo. Só de manha.', 'lume');
  await say('* E ela dorme, roncando pela fechadura. Ele não dorme. Ele fica olhando a lua ficar redonda.');
  await fadeOut(20);
}

// ---------- PARTE D: a lua cheia (rota) ----------
const GUERRA10 = { key: 'guerra10', titulo: 'A NOITE DA LUA CHEIA', corTit: '#ffd890', bg: t => { bgLua10(t, 'rua'); bx.fillStyle = 'rgba(12,10,30,0.78)'; bx.fillRect(10, 10, W - 20, H - 20); bx.strokeStyle = '#ffd890'; bx.strokeRect(10.5, 10.5, W - 21, H - 21); }, inicio: 'S', fim: 'F',
  arena: { bioma: 'pedreira', lua10: true, hora: 23 * 60 }, recuo: '[Os soldados de meia puxaram vocês para trás da linha. Vida pela metade. A lua não espera.]',
  nos: {
    S: { tipo: 'inicio', x: 0.05, y: 0.5, liga: ['a1'] },
    a1: { tipo: 'luta', nm: 'A Ponte de Auren', x: 0.17, y: 0.5, liga: ['a2', 'b1'], d: 'A Guarda de Âmbar inteira na ponte. E o 31, de farol aceso, atrás de vocês. E quatrocentos e oitenta e sete de meia.', antes: () => ponte10(), luta: { inimigos: ['guardaAmbar9', 'pavio10'], tensao: 25, guerra10: true, marechal10: 'se', soldados10: 3, c7: { bus: true, ondas: [['guardaAmbar9', 'escrivao9'], ['dama9', 'pavio10']] } } },
    a2: { tipo: 'evento', nm: 'A Rua das Velas, acordada', x: 0.32, y: 0.24, liga: ['b2'], d: 'O povo de Auren está na rua, olhando para cima. Ninguém entende o que é aquilo no céu.', run: () => ruaVelas10() },
    b1: { tipo: 'tesouro', nm: 'O quarto onde ninguém entra', x: 0.36, y: 0.78, liga: ['b2'], d: 'Uma porta no muro dos fundos do Palácio. Uma fechadura. Cento e doze chaves no seu molho.', run: () => quarto10() },
    b2: { tipo: 'luta', nm: 'A escadaria (a dois)', x: 0.52, y: 0.5, liga: ['c1'], d: 'A escadaria do Palácio é estreita. Só passam dois. A Lume já escolheu quem.', antes: () => escadaria10(), luta: { inimigos: ['guardaAmbar9', 'pavio10', 'dama9'], tensao: 30, duo10: true }, depois: () => depoisEscadaria10() },
    c1: { tipo: 'descanso', nm: 'O último patamar', x: 0.68, y: 0.3, liga: ['d1'], d: 'O patamar antes do último lance. A Porta já está aberta lá em cima.', run: () => patamar10() },
    d1: { tipo: 'mini', nm: 'O Pavio-Mor', x: 0.82, y: 0.56, liga: ['F'], d: 'MINI-CHEFE: quem acende a escada da Rainha. Ele usa um boné.', antes: () => antesJorge10(), luta: { inimigos: ['jorge10', 'pavio10'], tensao: 25, jorge10: true, rende: { jorge10: 0.35 }, guerra10: true, c7: { bus: true } }, depois: () => depoisJorge10() },
    F: { tipo: 'fim', x: 0.96, y: 0.86, liga: [] }
  } };
TRECHO7.guerra10 = { st: () => rota6(GUERRA10), nos: {} };
async function ponte10() {
  cena3(t => bgLua10(t, 'ponte'), so7([...grupo7(96), G.flags.c8Marechal ? { x: 200, y: 184, img: t => marechalArt7(Math.floor(t / 26), '') } : null])); await fadeIn(16);
  if (!G.flags.c10Ponte) { G.flags.c10Ponte = true; playMusic && TRACKS.travessia3 && playMusic('travessia3');
    await say('* A noite da lua cheia. A lua está enorme em cima de Auren, maior do que devia, e no alto do Palácio, no céu, um círculo de luz se abre devagar, como um olho acordando. A Porta.');
    await say('* Na Ponte de Auren, a Guarda de Âmbar inteira em fila. Atrás de vocês, o 31, de farol aceso, com o Tiago no volante. E atrás do 31, quatrocentos e oitenta e sete soldados de meia, de lança erguida.');
    if (G.flags.c8Marechal) await say('Soldados! — Eu jurei proteger a Coroa. A Coroa é a cidade, não a lanterna. AVANTE!', 'marechal7');
    await say('Eu dirijo, mas eu buzino também. — Quando você mandar, baú. O 31 avança.', 'tiago');
    await say('[A ponte vem em três levas, cada uma menor que a coragem de vocês. Os soldados seguram a linha; o Marechal dá Grito a quem estiver perto dele. E o 31 passa por cima de quem estiver na sua fileira. — Uma vez. Escolha a hora.]', 'sis'); }
  else await say('* A Guarda de Âmbar fecha a ponte de novo.');
  await fadeOut(8);
}
async function ruaVelas10() {
  cena3(t => bgLua10(t, 'rua'), so7([...grupo7(96), atM7('quirino', 200, 182)])); await fadeIn(12);
  await say('* A Rua das Velas está cheia de gente acordada, de camisola, olhando para a Porta no céu. Ninguém entende. Ninguém lembra que dormiu. Todo mundo lembra da canção.');
  await say('* Em toda janela, uma lanterna de âmbar acesa. Em toda esquina. A Rua das Velas tem esse nome porque nunca apaga.');
  await say('[Cada lanterna é alguém. — Lá em cima, ela vai beber delas. Quanto mais acesa a cidade, mais forte ela fica.]', 'sis');
  const r = await escolhaD20('* O povo olha para o baú. Eles conhecem o baú. Toda criança daqui brinca de baú.', [
    { curto: 'Contar a verdade', txt: 'Subir num caixote e contar de onde vem a luz de Auren.', teste: { pericia: 'persuasao', cd: 14 } },
    { curto: 'Mostrar o caco', txt: 'Mostrar o Caco do Coração. Deixar eles ouvirem a voz lá dentro.', teste: { pericia: 'intuicao', cd: 12 } },
    { curto: 'Seguir', txt: '(Não há tempo. Seguir para o Palácio.)' }], 'n');
  if (r.i < 2 && r.r && r.r.ok) {
    G.flags.c10Apagam = true;
    await say(r.i === 0 ? '* O baú conta. A barca. O âmbar. Que toda luz da cidade é alguém. A rua fica em silêncio. Uma velha olha para a lanterna da própria janela por muito tempo.' : '* O baú estende o caco. Uma menina encosta o ouvido. Lá dentro, bem baixinho, alguém está pedindo para voltar para casa. Ela larga o caco e corre para a mãe.');
    await say('* E aí a velha sopra a lanterna dela. Não apaga: âmbar não apaga com sopro. Ela cobre com um pano preto. O vizinho cobre a dele. E o outro.');
    await say('* Rua por rua, Auren se cobre. Um pano preto em cada lanterna. Na noite da lua cheia, pela primeira vez em novecentos anos, a cidade fica escura de PROPÓSITO.');
    await say('[...Eles escolheram ficar no escuro para que ela não beba. — Eu vou lembrar disso para sempre. Eu posso lembrar para sempre. É a vantagem de ser eu.]', 'sis');
    insp10();
  } else if (r.i < 2) await say('* Eles ouvem, mas não entendem. Uma lanterna é uma lanterna. Alguém ri, nervoso. A rua continua acesa.');
  else await say('* Não há tempo. A rua fica acesa, olhando para cima.');
  await fadeOut(8);
}
async function quarto10() {
  cena3(t => bgPalacioInt9(t, 'corredor'), so7([atorEu(110, 184), atorLume3(140, 184)])); await fadeIn(12);
  await say('* Nos fundos do Palácio, no muro coberto de hera, uma porta pequena, de madeira de barco, sem maçaneta. Só uma fechadura. Ninguém passou por aqui em novecentos anos: a hera cresceu por cima da fechadura.');
  await say('[O molho da Camareira. Cento e doze chaves. Uma delas abre o quarto onde ninguém entra. — Ela nunca soube qual. Eu vou tentar ler qual.]', 'sis');
  const r = await escolhaD20('* Cento e doze chaves. A lua não espera.', [
    { curto: 'Procurar a chave', txt: 'Olhar as chaves uma por uma. A certa vai ser a mais velha, a mais simples.', teste: { pericia: 'percepcao', cd: 15 } },
    { curto: 'Morder a fechadura', txt: 'Morder a fechadura. (Fechadura velha de barco quebra fácil. Ou não.)', teste: { pericia: 'atletismo', cd: 16 } },
    { curto: 'Deixar', txt: '(Deixar o quarto fechado. Não é hora.)' }], 'n');
  if (r.i === 2 || !(r.r && r.r.ok)) { await say(r.i === 2 ? '* O baú deixa a porta como está. A hera balança.' : '* Nenhuma das chaves serve. Ou serve, e a mão treme. A porta fica fechada, e a lua sobe.'); await fadeOut(8); return; }
  G.flags.c10Quarto = true;
  await say(r.i === 0 ? '* A chave certa é a mais feia do molho: de ferro de prego, torta, feita à mão. Ela gira como se tivesse sido usada ontem.' : '* A fechadura de barco estala e cede, como uma madeira velha cansada de segurar.');
  cena3(t => { bgPalacioInt9(t, 'cozinha'); bx.fillStyle = 'rgba(20,24,40,0.6)'; bx.fillRect(0, 0, W, H); }, so7([atorEu(110, 184), atorLume3(140, 184)]));
  await say('* Um quarto pequeno, de pescador. Uma cama estreita. Uma rede de pesca pendurada na parede, de novecentos anos, que não apodreceu, porque nada aqui envelhece. Cheiro de sal.');
  await say('* Em cima da cama, dobrado com cuidado, um gorro de lã vermelho. Pequeno. Gorro de criança. Igual ao do retrato mais velho, só que pequeno.');
  await say('* E embaixo dele, uma carta, em letra de moça de dezenove anos, apertada, de quem aprendeu a escrever tarde:');
  await say('* "Tomé. Se você estiver lendo isso, a neblina abriu de novo e você veio me buscar, que nem eu sabia que você ia vir, porque você é teimoso. Eu chamei uma viagem para sair daqui. Eu não sabia que ia ser o seu barco. Eu não sabia. Me perdoa. Eu vou tirar isso de mim, senão eu não aguento. Eu vou tirar a parte que chora."');
  await say('[...Viagem 1. A página queimada do arquivo. — Era o irmão dela. O primeiro que ela chamou foi o irmão dela, que saiu de barco na neblina para procurar a irmã.]', 'sis');
  await say('[E a parte que chora, ela arrancou. Ela me arrancou. — Eu chorava pelo Tomé. Eu não lembrava por quem eu chorava. Agora eu lembro.]', 'sis');
  await say('* A Lume pega o gorro pequeno com as duas mãos, devagar, e entrega para o baú. Ela não diz nada. Ela não precisa.');
  darEquip3('gorroTome10'); sfx('item'); await say('[GANHOU: O GORRO DO TOMÉ (+20 RESIST, +100 PV). — Guarda. Ela vai precisar ver isso.]', 'sis');
  await fadeOut(10);
}
async function escadaria10() {
  cena3(t => bgLua10(t, 'escada'), so7([atorEu(106, 184), atorLume3(134, 184)])); await fadeIn(12);
  if (!G.flags.c10Escada) { G.flags.c10Escada = true;
    await say('* A escadaria do Palácio, de mármore, estreita como uma garganta. Só passam dois de cada vez. Lá embaixo, os outros seguram a porta contra a guarda.');
    await say('Eu vou com ele. — Não discute, Rita. Eu vou com ele, e você segura a porta, e o Tiago segura o ônibus, e todo mundo segura alguma coisa. Eu seguro ele.', 'lume');
    await say('Eu não ia discutir. — Eu ia dizer "vai". Eu ia dizer bonito. Agora não digo mais.', 'rita');
    await say('[Luta a dois. Fiquem perto: um protege o outro. — Se um cair, o outro vai sentir. Eu sei, porque eu vou sentir pelos dois.]', 'sis'); }
  else await say('* A guarda desce a escada de novo, de alabarda baixa.');
  await fadeOut(8);
}
async function depoisEscadaria10() {
  if (G.flags.c10EscadaD) return; G.flags.c10EscadaD = true;
  cena3(t => bgLua10(t, 'escada'), so7([atorEu(106, 184), atorLume3(132, 184)])); await fadeIn(12);
  await say('* No meio da escadaria, a tampa está amassada de um golpe de alabarda que era para ela. Ela viu. Ela senta no degrau, puxa o baú para perto e põe as duas mãos no amassado.');
  await say('* Ela esquenta a tampa. Devagar. O metal amolece e volta para o lugar, com um estalo, e fica quente o resto da noite.');
  await say('Da próxima vez, desvia. — Eu sou fogo, alabarda me atravessa. Você é um BAÚ. Você amassa.', 'lume');
  await say('Eu sei.', 'me');
  await say('Então por que você entrou na frente?', 'lume');
  await say('Porque você estava atrás.', 'me');
  await say('* Ela fica um tempo calada. Depois bate duas vezes na tampa, que é o jeito dela de dizer outra coisa, e levanta.');
  await fadeOut(10);
}
async function patamar10() {
  const S = rota6(GUERRA10);
  if (!G.flags.c10Patamar) { G.flags.c10Patamar = true;
    cena3(t => bgLua10(t, 'topo'), so7([...grupo7(96)])); await fadeIn(14);
    await say('* O último patamar. O grupo inteiro de novo, ofegante, sujo de âmbar, a Rita com a lança torta, o Tiago com a buzina do 31 na mão, arrancada do painel "para dar sorte".');
    await say('* Lá em cima, a Porta já está inteira aberta no céu. De dentro dela sai neblina. Neblina do mar do norte, com cheiro de sal, descendo os telhados do Palácio.');
    await say('Eu tenho uma coisa para dizer, e eu vou dizer agora, porque se eu disser depois vai parecer despedida. — Vocês são a melhor coisa que aconteceu desde o ônibus. Pronto. Falei. Ninguém comenta.', 'rita');
    await say('* Ninguém comenta. O Tiago chora um pouco, discretamente, na manga.');
    await fadeOut(10); }
  cena3(t => bgLua10(t, 'topo'), []); await fadeIn(6);
  for (const m of partyPadrao3()) S.pv[m.id] = Math.min(m.mhp, (S.pv[m.id] != null ? S.pv[m.id] : m.mhp) + Math.round(m.mhp * 0.6));
  sfx('heal'); await say('[Descanso: 60% da vida.]', 'sis'); await fadeOut(8);
}
async function antesJorge10() {
  cena3(t => bgLua10(t, 'topo'), so7([...grupo7(80), atJor10(206, 180)])); await fadeIn(12);
  if (!G.flags.c10JorgeV) { G.flags.c10JorgeV = true;
    await say('* No último lance da escada, um Pavio sozinho acende as lanternas do caminho da Porta. Mais velho que os outros. De bigode. E na cabeça, em vez do chapéu dos Pavios, um boné azul, desbotado, com um número costurado: 31.');
    await say('Boa noite. — Eu acendo os postes da Coroa. A senhora mandou acender até lá em cima. Ninguém passa.', 'jorge10');
    await say('* O Tiago para. O baú para. A Rita abaixa a lança, devagar.');
    await say('...Seu Jorge?', 'tiago');
    await say('Eu não conheço esse nome, menino. — Eu acendo os postes da Coroa.', 'jorge10');
    await say('[O motorista do 31. Ele trocou as lembranças dele pela vida de vocês, na outra temporada da sua vida. — Ele virou Pavio. Ela recolhe os Pavios.]', 'sis');
    await say('[Rende a um terço. Não machuque mais do que precisa. — E o 31 está aqui embaixo. Ele conhece aquela buzina melhor que o próprio nome.]', 'sis'); }
  else await say('Boa noite. Ninguém passa.', 'jorge10');
  await fadeOut(8);
}
async function depoisJorge10() {
  cena3(t => bgLua10(t, 'topo'), so7([...grupo7(80), atJor10(206, 180)])); await fadeIn(12);
  await say('* O Pavio-Mor cai de joelhos no degrau. A vara de acender rola escada abaixo, apagada.');
  await say('* E dentro da tampa, o Caco do Coração esquenta. Muito. A voz que estava lá dentro desde a fornalha, a que dizia um nome que ninguém entendia, fala alto agora.');
  await say('[...É ele. O nome que o caco dizia. — É JORGE. As lembranças que ele trocou foram para o Coração, como tudo. Um pedaço delas ficou no caco. O resto... eu tenho um jeito.]', 'sis');
  await say('* O baú encosta o caco na testa do velho. O âmbar derrete como mel no sol e entra pela pele dele.');
  await say('* Ele pisca. Olha para as próprias mãos. Olha para o Tiago. Olha para o boné, que tira da cabeça devagar, e vira, e lê o número.');
  await say('...Linha 31. — Terminal Norte, via centro. Seis e quarenta.', 'jorge10');
  G.flags.c10Jorge = true;
  cena3(t => bgLua10(t, 'topo'), so7([...grupo7(80), atJor10(206, 180, 'livre')]));
  await say('Tiago? Que cara é essa, moleque? — E esse baú... esse baú andou no meu ônibus. No banco do fundo. Eu lembro. Eu lembro de tudo. Eu lembro da neblina.', 'jorge10');
  await say('* O Tiago abraça o Seu Jorge e não solta. O velho bate nas costas dele com a mão grande, do jeito de motorista, de quem já consolou passageiro em ponto final.');
  await say('Onde é que está o meu ônibus? — Ônibus meu não fica parado em ponto estranho. Lá em cima, você disse? Tem uma porta lá em cima?', 'jorge10');
  await say('Então é a próxima parada. — Vai, baú. Eu dou a volta com o 31 e espero vocês lá em cima. Motorista não sobe escada. Motorista dá a volta.', 'jorge10');
  darEquip3('boneJorge10'); sfx('item'); await say('[GANHOU: O BONÉ DO MOTORISTA (+2 VEL, +12 DEF, +90 PV). Ele colocou na tampa. — "Para dar sorte. Ele sempre deu."]', 'sis');
  await fadeOut(12);
}

// ---------- PARTE E: a Porta ----------
async function cenaPorta10() {
  const F = G.flags; G.humano3 = false;
  if ((F.c10F || 0) < 1) {
    cena3(t => bgTerraco10(t, 0), so7([...grupo7(80), atAur9(196, 184)])); await fadeIn(22);
    playMusic && TRACKS.despedida10 && playMusic(null);
    await say('* O terraço mais alto do Palácio. Mármore branco, frio de lua. Em cima, a Porta inteira aberta no céu, do tamanho de uma praça, com neblina caindo pelas bordas como cachoeira lenta.');
    await say('* E ela. Vestido branco de gola alta. Cabelo cor de mel até a cintura. Uma xícara de chá na mão, que ela não bebe.');
    await say('Vocês vieram todos. — Que bonito. Eu disse "só você", no convite. Ninguém nunca lê o convite inteiro.', 'aurelia9');
    await say('A Porta está aberta. Do outro lado, o ponto de ônibus. Antes da neblina. — Eu cumpro o que eu ofereço. A menina da lança. O menino do banco. Podem ir. Agora. Eu não minto.', 'aurelia9');
    await say('Por que você mandou caçar ele? — Os caçadores. A cera dourada. Desde o primeiro dia. "Vivo e rápido." Isso era você.', 'rita');
    await say('* A Rainha olha para a Rita como quem olha para um móvel que falou.');
    await say('Claro que era eu. Quem mais paga com âmbar de verdade?', 'aurelia9');
    await say('Vivo, porque morto não serve. Rápido, porque eu estou cansada. — Você ainda não entendeu, baú? A próxima viagem não é daqui a trezentos anos.', 'aurelia9');
    await say('A próxima viagem é VOCÊ.', 'aurelia9');
    await say('* Ela larga a xícara. A xícara não cai: fica parada no ar.');
    await say('Novecentos anos eu como gente para não envelhecer. A cada trezentos anos eu tenho que chamar mais. Dá trabalho. Dá culpa, quando eu lembro de ter culpa. — E aí cai, na minha masmorra, uma coisa que NÃO DIGERE.', 'aurelia9');
    await say('Uma casa que não deixa nada apodrecer. Um recipiente perfeito. — Eu entro em você, e nunca mais preciso de âmbar. Nunca mais chamo ninguém. Eu fico jovem dentro de uma tampa, para sempre, e o mundo fica em paz. Não é bonito? Eu estou te oferecendo ser o herói, baú.', 'aurelia9');
    await say('[Não.]', 'sis');
    await say('* A voz da tampa sai sem colchete, para o terraço inteiro ouvir.');
    await say('A casa já tem dona. — Eu moro aqui. Eu cheguei primeiro. E eu não divido o meu baú com ninguém. Nem comigo.', 'sis');
    await say('* A Rainha ri, aquele riso de sino pequeno. E as lanternas do terraço viram os olhos para vocês, todas juntas.');
    await sis19('Habilidade Avaliar', 'A Sereníssima. Pilar. Maga de Âmbar e Luz. Cada LANTERNA ACESA é alguém, e ela bebe: cura por lanterna. Apaguem, qualquer um encostado. A cada 4 rodadas ela acende mais uma. NOVECENTOS ANOS é preparado em você. — Ela não está usando nem um décimo.' + (F.c10Apagam ? ' E a cidade lá embaixo está coberta de pano preto. Ela tem menos de onde beber.' : ''));
    await fadeOut(10);
    for (const m of G.grupo3) m.hp = m.mhp;
    await lutaVila3({ inimigos: ['adaA10', 'guardaAmbar9', 'dama9'], seed: 1001, bioma: 'pedreira', adaA10: true, hora: 0, mus10: 'ada10', obrigatoria: true, tensao: 40, bgPerda: t => bgTerraco10(t, 0), rende: { adaA10: 0.2 }, c7: { horacio: true } });
    F.c10F = 1; salvar3();
  }
  if (F.c10F === 1) {
    cena3(t => bgTerraco10(t, 1), so7([...grupo7(80), atAur9(196, 184, 'olho')])); await fadeIn(14);
    await say('* A Rainha cambaleia. O vestido branco está rasgado na barra. Pela primeira vez em novecentos anos, tem uma gota de suor na testa dela.');
    await say('Chega de chá. — Eu vou beber tudo.', 'aurelia9');
    if (F.c10Apagam) await say('* Ela abre os braços para a cidade. E a cidade está escura, coberta de pano. Ela franze a testa. Ela abre os braços para BAIXO, para o Palácio, para a fornalha: e a luz sobe pelos canos, do Coração rachado, em fios de âmbar.');
    else await say('* Ela abre os braços para a cidade. E todas as lanternas de Auren, de uma vez, sobem. Arrancadas das janelas, das esquinas, dos postes. Cem mil luzes subindo pelo céu como faísca de fogueira, na direção dela.');
    await say('* A luz entra nela. Ela cresce. O vestido vira ferro. O cabelo vira vidro. O corpo vira uma LANTERNA do tamanho de uma torre, com ela lá dentro, pequena, e um olho enorme na tampa.');
    await say('* E de algum lugar muito alto, por cima da Porta, um rugido. Um rugido de chumbo que faz o Palácio inteiro tremer.');
    cena3(t => bgTerraco10(t, 1), so7([...grupo7(80), atBrann8(214, 196), atDob8(30, 198)]));
    await say('A CADEIRA CHAMOU. — Ninguém ouviu, mas a cadeira chamou. E a regra da cadeira é mais velha que a do Palácio.', 'brann');
    await say('Chama a gente, baú. Cada um, uma vez. — E quando ela cair, a gente nunca esteve aqui. Pilar não sobe em Palácio de Pilar.', 'brann');
    await say('* Pelas bordas do terraço sobem os outros: o lobo, a Santa descalça, o anão de martelo, a Sentinela de arco. E atrás deles, pela escada, os soldados de meia, que subiram correndo os oitocentos degraus.');
    await sis19('Habilidade Avaliar', 'A Lanterna de Novecentos Anos. A PORTA ABRE EM 4: em zero, ela puxa todo mundo que não estiver em GUARDA. QUEBRAR o escudo dela fecha a porta de novo. — E os Pilares: qualquer um de vocês pode chamar, nas técnicas. Cada um atende uma vez. Escolha a hora de cada um.');
    await fadeOut(10);
    for (const m of G.grupo3) m.hp = m.mhp;
    await lutaVila3({ inimigos: ['adaB10', 'guardaAmbar9'], seed: 1002, bioma: 'pedreira', adaB10: true, hora: 0, mus10: 'ada10', obrigatoria: true, tensao: 50, bgPerda: t => bgTerraco10(t, 1), rende: { adaB10: 0.12 }, pilares10: G.flags.c10Pilares || Object.keys(PILAR10), marechal10: !!F.c8Marechal, soldados10: 2, guerra10: true, c7: {} });
    F.c10F = 2; salvar3();
  }
  if (F.c10F === 2) {
    cena3(t => bgTerraco10(t, 1), so7([...grupo7(80)])); await fadeIn(14);
    await say('* O vidro da Lanterna racha de cima a baixo. A luz que ela bebeu escorre pelas rachaduras, como mel derramado, e sobe pela Porta, para o céu.');
    await say('* E de dentro dela, rasgando o ferro, ela PULA. Pequena de novo, de vestido rasgado, de cabelo solto, de olho dourado arregalado.');
    await say('* Ela não pula para longe. Ela pula para DENTRO. Para a tampa aberta do baú.');
    await say('Se eu não vou ter você... — EU ENTRO!', 'aurelia9');
    await say('* A tampa fecha sozinha. Com ela dentro. E tudo fica escuro.');
    await fadeOut(30);
    cena3(t => bgFundo10(t), so7([atMoca10(110, 186)])); await fadeIn(30);
    playMusic && TRACKS.vao3 && playMusic('vao3');
    await say('* Dentro do baú. O fundo. Nunca ninguém viu o fundo. Estantes que sobem até onde a vista não chega, cheias de lembranças guardadas em globos de âmbar: cada uma que ele pagou para evoluir. As correntes da Pandora pendem do escuro. As letras vermelhas voam devagar como peixes. Lá no alto, uma letra dourada.');
    await say('* No meio do fundo, de pé, a moça. Não em colchete. Não em voz. De corpo: âmbar, cabelo de luz, olhos que leem.');
    await say('Ele desmaiou. — A tampa fechou com ela dentro, e o baú desmaiou do lado de fora. É a primeira vez que alguém entra sem ser engolido.', 'sis');
    await say('Então agora sou eu. — Eu conduzo. Só dessa vez. Eu sempre quis saber como é ter mãos.', 'sis');
    cena3(t => bgFundo10(t), so7([atMoca10(90, 186), atAdaR10(170, 184)]));
    await say('* Do outro lado das estantes, uma moça. Não de vestido branco: de gorro de lã vermelho, suéter de pescador, botas, um remo na mão. Trança cor de mel. Olhos castanhos, comuns, assustados.');
    await say('Aqui dentro ninguém consegue mentir o rosto. — Olá, Ada.', 'sis');
    await say('* Ada olha para as próprias mãos. Mãos de dezenove anos, de calo de remo. Ela não via essas mãos havia novecentos anos.');
    await say('Isso... não é justo. Eu estava bonita. Eu estava eterna.', 'ada10');
    await say('Você estava com fome. — Aqui dentro não tem fome. Aqui dentro, o que é guardado não é digerido, e não digere ninguém. Eu vou te mostrar.', 'sis');
    await say('Eu vou comer tudo o que tem aqui. Cada lembrança dele. E quando não sobrar nada, eu sou a dona da casa.', 'ada10');
    if (!F.mocaEvo48) await evoMoca48();
    await sis19('Aviso', 'EU ESTOU NO CONTROLE. Ada: 3 CAMADAS DE ÂMBAR (dano x0,3). FICHA ABERTA tira uma camada: o que não fecha não se digere. A cada 4 rodadas ela DIGERE uma lembrança e fecha uma camada. As lembranças dele lutam do nosso lado. Protege elas.');
    await fadeOut(10);
    for (const m of G.grupo3) m.hp = m.mhp;
    await lutaVila3({ inimigos: ['adaC10'], seed: 1003, bioma: 'pedreira', adaC10: true, hora: 0, mus10: 'ada10', obrigatoria: true, tensao: 50, bgPerda: t => bgFundo10(t), rende: { adaC10: 0.15 }, c7: {} });
    F.c10F = 3; salvar3();
  }
}

// ---------- as escolhas ----------
async function escolhas10() {
  const F = G.flags;
  cena3(t => bgFundo10(t, true), so7([atMoca10(96, 186), atAdaR10(156, 186, '')])); await fadeIn(18);
  playMusic && TRACKS.despedida10 && playMusic('despedida10');
  await say('* Ada cai sentada no chão do fundo do baú. O remo rola. O âmbar dela está todo no chão, em cacos, como casca de ovo. Ela respira como quem remou a noite inteira.');
  await say('* A moça se ajoelha na frente dela. As duas têm o mesmo rosto. Uma com gorro. Uma com luz.');
  await say('Eu sou a parte que chora. — Você me arrancou porque eu chorava, e você não conseguia chamar mais ninguém se chorasse.', 'sis');
  if (F.c10Quarto) await say('Eu chorava pelo Tomé.', 'sis');
  await say('* Ada levanta os olhos. ' + (F.c10Quarto ? 'O nome bate nela como uma onda.' : 'Ela não lembra por quem.'));
  if (F.c10Quarto) {
    await say('* A moça tira o gorro pequeno, de criança, de dentro da luz dela, e põe no colo de Ada.');
    await say('...Tomé. — Ele tinha onze anos. Ele saiu de barco na neblina para me procurar. Ele era teimoso. Ele... — Eu chamei a viagem. Eu não sabia que era ele. Eu NÃO SABIA.', 'ada10');
    await say('* E Ada chora. Pela primeira vez em novecentos anos. Um choro feio, de criança, de nariz escorrendo. A moça segura a mão dela. Não solta.');
  } else await say('* Ada abre a boca para dizer alguma coisa e não diz. Ela não lembra mais por quem era o choro. Só lembra que era muito.');
  await say('[...Ele acordou. Do lado de fora. — A decisão é dele. Sempre foi. Eu só segurei a casa.]', 'sis');
  await fadeOut(12);
  cena3(t => bgFundo10(t, true), so7([atorEu(86, 184), atMoca10(124, 186), atAdaR10(170, 186)])); await fadeIn(12);
  await say('* O baú está aqui dentro agora, de alguma forma. De forma humana. No fundo de si mesmo.');
  if (F.mocaEvo48) { await say('...Você mudou.', 'me'); await say('[Eu me arrumei. A casa ia receber visita. — Depois você elogia. Agora tem uma moça de gorro esperando.]', 'sis'); }
  const ops = [
    { curto: 'Guardar', txt: '"Fica aqui. Guardada. O que está guardado não é digerido, e não digere ninguém. Nem você."' },
    { curto: 'Devolver as horas', txt: '(O mordomo devolve os novecentos anos que ela tomou. De uma vez.)' }];
  if (F.c10Quarto) ops.push({ curto: 'A neblina', txt: '"A Porta está aberta. Do outro lado tem neblina. Vai procurar o Tomé."' });
  const r = await escolhaD20('* O destino de Ada.', ops, 'n');
  F.c10Ada = ['guardar', 'horas', 'nevoa'][r.i];
  if (r.i === 0) {
    await say('Guardada? — Eu? Numa estante? Do lado de um pastel?', 'ada10');
    await say('Do meu lado. — Eu sou você. A parte que você não quis. Agora a parte que você não quis cuida da parte que você quis. É justo. É bonito, até.', 'sis');
    await say('* Ada olha em volta: as estantes, as lembranças, a letra dourada. Não tem fome aqui. Pela primeira vez em novecentos anos, não tem fome nenhuma.');
    await say('...Eu posso dormir? Eu não durmo desde a barca.', 'ada10');
    await say('* A moça arruma um lugar para ela na estante mais baixa, do lado de uma lembrança de tarde de domingo. Ada deita, de gorro, com o remo no colo. E dorme. A moça cobre ela com a própria luz.');
    await say('[Registro: uma hóspede. Silenciosa. — Eu cuido dela. Ela é eu. Ninguém risca o que eu guardo. Nem ela.]', 'sis');
  } else if (r.i === 1) {
    await say('* O baú abre a tampa por dentro, e o mordomo entra no fundo, de luvas brancas, com o relógio de bolso na mão aberta.');
    await say('Senhorita. — Com licença. Eu vim devolver.', 'amp');
    await say('* Ele gira a coroa do relógio para trás. Uma vez. E novecentos anos voltam, todos, de uma vez, para o lugar deles.');
    await say('* Ada não grita. Ela sorri. O cabelo dela fica branco, depois prata, depois areia. Ela fica velha, mais velha, antiga, e fica leve.');
    await say('Obrigada. — Eu estava tão cansada. Ninguém nunca me deixou ficar velha.', 'ada10');
    await say('* E ela vira areia de âmbar, fina, morna, que o mordomo recolhe com cuidado numa ampulheta pequena, nova. Ele fecha a tampa da ampulheta e guarda no bolso do colete.');
    await say('Eu guardo o tempo dela, patrão. — Alguém precisa lembrar que ela também foi moça. Eu lembro. É o meu ofício.', 'amp');
  } else {
    await say('O Tomé... ainda está lá? — Na neblina?', 'ada10');
    await say('Eu não sei. Ninguém sabe o que tem do outro lado de uma neblina de novecentos anos. — Mas você é a única que pode procurar.', 'sis');
    await say('* Ada levanta. Pega o remo. Põe o gorro grande na cabeça e o pequeno no bolso do suéter, do lado do coração.');
    await say('* O baú abre a tampa. Lá fora, no terraço, a Porta. E da Porta desce, devagar, da neblina, uma barca de pescador, de madeira escura, com uma vela remendada. Vazia. Esperando.');
    await say('Se eu achar ele... eu conto de você. Do baú que não digere. — Ele vai rir. Ele ria de tudo.', 'ada10');
    await say('* Ela sobe na barca, sozinha. Rema. Uma vez, duas, e some na neblina, de costas, sem olhar para trás, como quem rema para casa.');
    await say('[...Tchau, metade. — Ela não ouviu. Tudo bem. Eu disse.]', 'sis');
  }
  await fadeOut(14);
  // a escada: o Coração
  cena3(t => bgTerraco10(t, 2), so7([...grupo7(80)])); await fadeIn(16);
  await say('* De volta ao terraço. A Lanterna é uma carcaça de ferro, vazia. A Porta continua aberta, e lá embaixo, por baixo do Palácio, o Coração de Auren bate devagar, rachado, cheio de rostos.');
  await say('[Quarenta e uma mil e duzentas lembranças espremidas. Gente. — A Porta está aberta para casa. Ela fecha quando a lua passar.]', 'sis');
  await say('[Você pode ABRIR o Coração: elas sobem pela Porta, como luz, e vão para onde quer que gente vá. Ou pode GUARDAR: engolir o Coração inteiro e cuidar delas, para sempre, dentro de você, onde nada apodrece. — As duas coisas são bonitas. Só uma é livre.]', 'sis');
  const e = await escolhaD20('* A escada que ela construiu. O que fazer com o que sobrou dela.', [
    { curto: 'Abrir o Coração', txt: 'Abrir. Deixar todo mundo ir para casa.' },
    { curto: 'Guardar o Coração', txt: 'Guardar. Ninguém mais vai ser espremido. Eles ficam seguros, comigo.' }], 'n');
  F.c10Escada = e.i === 0 ? 'livre' : 'guardado';
  if (e.i === 0) {
    await say('* O baú desce pela Dobra até a fornalha e abre a porta de ferro do Coração com as duas mãos.');
    await say('* E elas sobem. Quarenta e uma mil e duzentas luzes de âmbar, pelos canos, pelas paredes, pelo céu de Auren, devagar, como sementes de dente-de-leão. Um pescador de gorro. Uma moça de trança. Um homem de farda de marinheiro, com três instrumentos no cinto, que acena.');
    await say('* Em Auren, as pessoas saem na rua e olham para cima. Ninguém entende. Todo mundo chora.');
    await say('[A escada foi usada contra quem a construiu. — Nunca mais ninguém sobe nela. Nem você.]', 'sis');
  } else {
    await say('* O baú desce pela Dobra até a fornalha e abre a tampa. O Coração inteiro entra, devagar, com os rostos dentro, e se acomoda no fundo, numa estante nova, a maior de todas.');
    await say('* Os rostos no âmbar abrem os olhos. Olham em volta. A estante das lembranças. A moça. A letra dourada. E, um por um, fecham os olhos de novo, em paz, como quem chega num lugar quente.');
    await say('[Ninguém mais vai ser espremido. — Eu vou ler para eles, todo dia, como eu lia para você. Eu tenho muito tempo.]', 'sis');
  }
  // as lembranças dele
  await say('[Uma coisa ainda. — As suas. Cada lembrança que você pagou para evoluir está aqui, guardada. O pastel. A voz da cozinha. O seu nome da Terra. Eu guardei todas. Eu posso devolver.]', 'sis');
  const l = await escolhaD20('* A estante dele, a menor, a primeira.', [
    { curto: 'Pegar de volta', txt: '"Eu quero lembrar."' },
    { curto: 'Deixar com ela', txt: '"Guarda você. Você guarda melhor do que eu."' }], 'n');
  F.c10Lembr = l.i === 0 ? 'voltaram' : 'com ela';
  if (l.i === 0) { await say('* A moça abre a estante. As lembranças voltam como água morna. O gosto do pastel de carne de uma feira de terça. A voz da cozinha chamando para o almoço. Um nome.');
    await say('* O nome dele. O da Terra. Ele diz o nome baixinho, uma vez. Só a moça ouve. Ela sorri.'); }
  else { await say('[...Eu guardo. — E quando você quiser, numa noite qualquer, eu leio uma para você. Como história de dormir.]', 'sis'); }
  await fadeOut(14);
}

// ---------- a despedida na Porta ----------
async function despedida10() {
  const F = G.flags; G.humano3 = true;
  cena3(t => bgTerraco10(t, 2), so7([...grupo7(80), atJor10(206, 180, 'livre')])); await fadeIn(18);
  await say('* Uma buzina. Duas. Pela escadaria de serviço, que não existe, que o Seu Jorge achou porque motorista sempre acha o caminho, sobe o 31. Amarelo. De farol aceso. Com a correia nova.');
  await say('Linha 31! — Terminal Norte, via centro, via Porta! Quem tem nome, embarca! Quem não tem, embarca também, que hoje é de graça!', 'jorge10');
  await say('* E eles vêm. Das ruas de Auren, das masmorras, das vilas, dos lugares onde o baú encontrou cada um: os do 31 que ainda têm nome. Uma senhora de sacola. Um estudante de mochila. Um homem de terno amassado. Sobem um por um. O Seu Jorge cumprimenta todos pelo nome.');
  await say('* O Tiago está do lado da porta do ônibus. Do lado da catraca. Com a buzina do 31 na mão.');
  await say('Baú. — Agora eu pergunto. E aí, irmão?', 'tiago');
  const t = await escolhaD20('* O Tiago espera a resposta. O Seu Jorge espera também, de olho no espelho.', [
    { curto: '"Vai, Tiago."', txt: '"Vai. A sua vó faz bolo de fubá na quarta."' },
    { curto: '"Fica."', txt: '"Fica. Aqui todo mundo lembra do seu nome."' },
    { curto: '"Você já sabe."', txt: '"Você já sabe, Tiago. Você sabe desde a garagem."' }], 'n');
  const vai = t.i === 0 || (t.i === 2 && !(F.c10TiagoFica));
  F.c10Tiago = vai ? 'foi' : 'ficou';
  if (vai) {
    await say('* O Tiago ri, um riso molhado. Ele devolve a buzina para o Seu Jorge e sobe no degrau do ônibus. Senta no banco do cobrador. O banco dele.');
    await say('Eu nunca cobrei a sua passagem, sabia? Desde o primeiro dia. — Fica de crédito. Um dia você paga. Eu sei que paga.', 'tiago');
    await say('Herói Número 30, se apresentando para o último turno. — Seu Jorge, pode fechar a porta. Todo mundo sentado.', 'tiago');
  } else {
    await say('* O Tiago olha para o ônibus por muito tempo. Depois desce do degrau. Entrega a buzina para o Seu Jorge.');
    await say('Leva um recado para a minha vó? — Diz que eu virei herói. Diz que eu como direito. Diz que eu sinto falta do bolo de quarta. Diz que eu fiquei porque aqui tem gente que precisa de mim. Ela vai entender. Ela sempre entendeu.', 'tiago');
    await say('Eu levo, moleque. Palavra de motorista.', 'jorge10');
  }
  await say('* A Rita chega por último, de lança no ombro. Ela tira a carta de seis páginas do peito da armadura e entrega para ' + (vai ? 'o Tiago' : 'o Seu Jorge') + '.');
  await say('Para a minha mãe. Rua das Acácias, quarenta e dois. — Eu fico. Eu tenho uma escola de lança para abrir.', 'rita');
  await say('* A porta do 31 fecha com aquele chiado de ar. E o baú fica parado na frente da Porta. Do outro lado da neblina, por um segundo, dá para ver.');
  cena3(t => bgPonto10(t), so7([]));
  await say('* Um ponto de ônibus. Garoa. Seis e quarenta da manhã. Uma padaria acendendo a luz. Um poste com a placa amarela: 31.');
  await say('* Ele lembra. ' + (F.c10Lembr === 'voltaram' ? 'Ele lembra de tudo agora: o frio da garoa, o cheiro do pão, o banco do fundo, perto da janela.' : 'Ele não lembra de quase nada. Mas o corpo lembra: o frio da garoa, o cheiro do pão, o banco do fundo.'));
  cena3(t => bgTerraco10(t, 2), so7([atorEu(110, 184), atorLume3(138, 184)]));
  await say('* E uma mão quente segura a mão dele. A Lume não diz nada. Ela fez o que pediu: olhou para ele primeiro.');
  const fala = F.c9Volta === 0 ? 'Eu disse que não ia. — O meu lugar é onde a cortina tem duas cores.' : F.c9Volta === 1 ? 'Eu não sabia. — Agora eu sei. Eu olhei para você primeiro.' : 'Juntos ou ninguém. — Ninguém, então. Fica todo mundo.';
  await say(fala, 'me');
  await say('Seu baú cabeçudo. — Eu ia te deixar ir, sabia? Eu ia. Eu ia chorar uma semana e queimar a viga de novo, mas eu ia.', 'lume');
  await say('* O 31 buzina duas vezes, que é o jeito do Seu Jorge de dizer outra coisa. E entra na Porta, de farol aceso, devagar, como quem sai do ponto final. A luz amarela fica cada vez menor dentro da neblina.');
  await say('* E a Porta fecha. Não com barulho. Como uma pálpebra.');
  await fadeOut(30);
}

// ---------- epílogo ----------
async function epilogo10() {
  const F = G.flags; G.humano3 = true; playMusic && TRACKS.despedida10 && playMusic('despedida10');
  V.scene = 'card3'; await cartao3(['Depois.'], { n: 160 });
  cena3(t => bgEpilogo10(t, 'auren'), so7([])); await fadeIn(20);
  await say('* Auren amanhece sem âmbar. Pela primeira vez em novecentos anos, nenhuma luz da cidade é alguém.');
  if (F.c10Lampioes) await say('* Nos postes da Rua das Velas, lampiões de pedra-luz, branca-azulada, do Vão. Presente da nação de ' + nomeVila3() + '. Na caixa de cada um, na letra da Neide: "A luz que não é ninguém."');
  else await say('* Nos postes, velas comuns, de cera de abelha. Tremulam. As pessoas acham bonito que tremulem.');
  await say('* No Salão dos Pilares, a cadeira da Lanterna está vazia, sem lanterna em cima. Ninguém senta. Na oitava, de carvalho de navio, um baú. Ele não senta para mandar. Senta para não deixar ninguém sentar no lugar errado.');
  await fadeOut(14);
  cena3(t => bgEpilogo10(t, 'vale'), so7([...grupo7(96)].slice(0, F.c10Tiago === 'foi' ? 3 : 4))); await fadeIn(18);
  await say('* A nação de ' + nomeVila3() + ' tem seiscentas pessoas, um dragão, um mordomo, uma escola de lança só para meninas e uma lei que a Neide escreveu na primeira página do caderno: "Aqui todo mundo tem nome."');
  await say('* A Rita abre a escola de lança. O Brás dá aula de armadilha sem saber direito como aceitou. As meninas chamam a Rita de "professora" e ela finge que não gosta.');
  await say('* O Otávio escreve o livro. Mil e duzentas páginas. A moça corrige todas. "Glifo torto", na página um. "Glifo torto", na página mil e duzentos.');
  await say('* ' + nmFil10() + ' cresce. Um dia, ela vai ser grande demais para a casa. Ninguém sabe como ela vai ser. Ela também não. Ela gosta disso.');
  await say('* Na pedra dos mestres anões, em Fundo-de-Forja, uma vela que não apaga, do lado de um nome que ninguém risca: VESPER. Alguém sempre deixa uma flor. Ninguém sabe quem.');
  if (F.c10Tiago === 'foi') await say('* De vez em quando, numa noite de garoa, o rádio do barracão pega sozinho uma estação que não existe. Uma buzina, duas. E uma voz de cobrador, rindo: "Fica de crédito."');
  else await say('* O Tiago dirige a carroça número 32 do comércio da nação. Ele pintou "31" embaixo do 32, pequenininho. Quando passa pela estrada, buzina duas vezes, com uma buzina que ele mesmo fez.');
  await fadeOut(16);
  cena3(t => bgCasaBau6(t), so7([atorEu(100, 184), atorLume3(134, 184, 'frente')])); await fadeIn(20);
  await say('* E na Casa do Baú, de manhã, a cortina de duas cores balança. A janela nova, grande, dá para o morro.');
  await say('* A Lume bate duas vezes na tampa.');
  await say('Bom dia, baú.', 'lume');
  await say('Bom dia.', 'me');
  await say('[Registro final da temporada. — Ninguém foi digerido. Uma nação foi fundada. Uma porta foi fechada. Eu tenho um nome, e ele é o que você me deu.]', 'sis');
  await say('[...Eu ainda vou ler você todo dia. Só que agora, por gosto.]', 'sis');
  await fadeOut(30);
  darEquip3('tampaMundo10'); F.c10Fim = true; F.c10Pt = 9; salvar3();
  try { localStorage.setItem('renasci_heranca3', JSON.stringify({ v: 1, nome: G.name, especie: G.species, nomeMoca: G.nomeMoca, nacao: nomeVila3(), bandeira: F.c10Band, ada: F.c10Ada, escada: F.c10Escada, lembr: F.c10Lembr, tiago: F.c10Tiago, jorge: !!F.c10Jorge, quarto: !!F.c10Quarto, caixa: !!F.c10Caixa, mocaEvo: !!F.mocaEvo48, grupo: G.grupo3.map(m => ({ id: m.id, lv: m.lv })) })); } catch (e) { }
}
async function creditos10() {
  playMusic && TRACKS.creditos10 && playMusic('creditos10');
  const L = ['RENASCI COMO BAÚ', 'A Trilogia', '', 'Temporada 1 — a masmorra', 'Temporada 2 — a superfície', 'Temporada 3 — o Baú do Vão', '', 'Ideia, direção e teste', 'André', '', 'O baú', G.name || 'o baú', '', 'A Lume', '', 'A moça de âmbar', nmMoca10() + ', que um dia foi Clara', '',
    'A Rita · O Tiago · O Otávio', 'O ' + nomeHor7() + ' · ' + (filhote3() ? nmFil10() : 'o ovo'), 'O Seu Jorge, motorista da linha 31', '', 'Os Pilares', 'Brann · Kaarvo · a Santa · Durgo', 'Ithrien · o Dobrador', '',
    'A Neide, o Zacarias, a Dona Fia', 'o Juvenal, o Quirino, a Lurdinha', 'e seiscentos que têm nome', '', 'Em memória de', 'Vesper', 'que pediu um lugar onde', 'o nome não fosse riscado', '', 'E de Ada,', 'que remava.', '', 'Tudo aqui é original:', 'arte, música, nomes e mundo.', '', 'Obrigado por jogar até o fim.'];
  const n = L.length * 26 + 260; let i = 0;
  cena3(t => { bx.fillStyle = '#06040c'; bx.fillRect(0, 0, W, H); for (let k = 0; k < W / 3; k++) { bx.fillStyle = `rgba(220,210,255,${0.2 + ((Math.sin(t / 25 + k) + 1) / 2) * 0.3})`; bx.fillRect(hash(k, 1, 44) % W, hash(k, 2, 44) % H, 1, 1); }
    const y0 = H + 10 - t * 0.5; L.forEach((s, j) => { const y = y0 + j * 13; if (y < -12 || y > H + 12) return; const big = j === 0 || s === 'A Lume' || s === 'O baú' || s === 'Os Pilares' || s === 'A moça de âmbar' || s === 'Em memória de'; txt(s, W / 2, y, { align: 'center', col: big ? '#ffd890' : '#e8e0f0', shadow: true, w: W - 20 }); });
    const px = ((t * 0.6) % (W + 260)) - 200, gy = H - 18; bx.fillStyle = 'rgba(6,4,12,0.85)'; bx.fillRect(0, gy - 40, W, 58);
    const quem = [t2 => atorEu(0, 0).img(t2), t2 => atorLume3(0, 0).img(t2), t2 => (IMG.sp.rita || [])[Math.floor(t2 / 18) % ((IMG.sp.rita || [1]).length)], t2 => (IMG.sp.tiago || [])[Math.floor(t2 / 18) % ((IMG.sp.tiago || [1]).length)], t2 => pavioArt10(Math.floor(t2 / 20), '', 'livre'), t2 => otavioArt(Math.floor(t2 / 24))];
    quem.forEach((f, j) => { let c = null; try { c = f(t); } catch (e) { } if (!c) return; const x = Math.round(px + j * 34), y = gy - c.height; bx.drawImage(c, x, y); });
  }, []);
  await fadeIn(30);
  for (; i < n; i++) { await wait(1); if (i > 90 && (btnp('a') || btnp('b'))) break; }
  await fadeOut(30);
  V.scene = 'card3';
  await cartao3(['FIM', 'da trilogia original'], { n: 260 });
  cena3(t => { bgAntiq10(t, true); bx.fillStyle = 'rgba(0,0,0,0.5)'; bx.fillRect(0, 0, W, H); }, so7([atDob8(120, 196)])); await fadeIn(30);
  await say('* Num lugar que não está em mapa nenhum, um bolso que dobra. Dentro dele, uma caixa de música toca três notas e para.');
  await say('Seis ainda dormem. — E um dragão muito velho, numa montanha que respira, disse ontem uma frase que ninguém ouvia havia mil anos.', 'dobrador8');
  await say('"Quando o último Sopro trocar de pele..."', 'dobrador8');
  await say('* Ele não termina a frase.');
  await fadeOut(30);
  V.scene = 'card3'; await cartao3(['Renasci como Baú', 'continua.'], { n: 260 });
}

// ---------- o capítulo inteiro ----------
async function c10Final() {
  const F = G.flags;
  if (!F.c10Pt) { await abertura10(); F.c10Pt = 1; salvar3(); }
  if (F.c10Pt === 1) { G.humano3 = false; await correRota6(SONO10); F.c10Pt = 2; salvar3(); }
  if (F.c10Pt === 2) { await despertar10(); F.c10Pt = 3; salvar3(); }
  if (F.c10Pt === 3) { await nacao10(); F.c10Pt = 4; salvar3(); }
  if (F.c10Pt === 4) { await hubVespera10(); await vespera10(); F.c10Pt = 5; salvar3(); }
  if (F.c10Pt === 5) { G.humano3 = false; await correRota6(GUERRA10); F.c10Pt = 6; salvar3(); }
  if (F.c10Pt === 6) { await cenaPorta10(); F.c10Pt = 7; salvar3(); }
  if (F.c10Pt === 7) { await escolhas10(); await despedida10(); F.c10Pt = 8; salvar3(); }
  if (F.c10Pt === 8) { await epilogo10(); await creditos10(); }
  if (typeof playMusic === 'function') playMusic(null);
  return 'saiu';
}
HIST_EXTRA3.push(() => { const F = G.flags; if (!F.c9Fim || F.c10Fim) return null; return { nm: 'A Tampa do Mundo', d: F.c10Pt ? 'Continuar o final.' : 'Auren dorme. A lua cheia vem. O último capítulo.', run: c10Final }; });
{ const i = PRINC7.findIndex(p => p.cap === 'Capítulo 10'); const c10 = { cap: 'Capítulo 10', tit: 'A Tampa do Mundo', vis: () => fl7('c9Fim'), feita: () => fl7('c10Fim'),
  desc: 'Auren dorme. A lua cheia vem. O final da trilogia original.', passos: [['Acordar a Lume', () => (G.flags.c10Pt || 0) >= 3], ['A nação', () => (G.flags.c10Pt || 0) >= 4], ['A véspera', () => (G.flags.c10Pt || 0) >= 5], ['A lua cheia', () => (G.flags.c10Pt || 0) >= 6], ['A Porta', () => (G.flags.c10Pt || 0) >= 7], ['Depois', () => fl7('c10Fim')]] };
  if (i >= 0) PRINC7[i] = c10; else PRINC7.push(c10); }
Object.assign(EQ3, {
  ponteiro10: { nm: 'O Ponteiro Que Anda', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { atk: 12, spd: 3 }, fx: [], d: 'Um ponteiro de relógio que não para em 3h17. +12 ATQ, +3 VEL.' },
  gorroTome10: { nm: 'O Gorro do Tomé', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mdef: 20, mhp: 100 }, fx: [], d: 'Um gorro de lã vermelho, de criança. Cheira a sal. +20 RESIST, +100 PV.' },
  boneJorge10: { nm: 'O Boné do Motorista', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { def: 12, mhp: 90, spd: 2 }, fx: [], d: 'Boné azul desbotado, com 31 costurado. "Para dar sorte." +12 DEF, +90 PV, +2 VEL.' },
  tampaMundo10: { nm: 'A Tampa do Mundo', slot: 'amuleto', who: ['bau'], mod: { atk: 30, mag: 30, def: 20, mdef: 20, mhp: 300 }, fx: [], d: 'Não é um objeto. É um título que virou peso. +30 ATQ, +30 MAG, +20 DEF, +20 RESIST, +300 PV.' }
});
Object.assign(REACAO19, {});
