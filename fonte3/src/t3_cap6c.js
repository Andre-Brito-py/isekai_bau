// ================= CAPÍTULO 6, PARTE 3 — A FLORESTA DE VIDRO (T3 v17) =================
// Pedido do usuário: "com tudo que temos conversado, continue para o próximo capítulo". Segue as DIRETRIZES da bíblia:
// inimigos MAGOS (com o anel visível e o nome da página), MOMENTOS DO CASAL (a Lume e o baú), capítulo LONGO (mapa andável
// da cidade élfica + rota com 13 lugares + 2 mini-chefes + chefe + luta em dupla + 3 missões com escolha + acampamento +
// um segredo grande + uma reviravolta que leva ao Cerco).
// - A ORLA: "nenhuma chama entra". A Lume é fogo. Briga de casal de verdade; ela entra NA TAMPA (G.flags.lumeTampa17) e
//   viaja guardada (fala pela fechadura). Sem ela, lutam o baú, a Rita e o Tiago.
// - A COPA DE VIDRO (cidade andável): o Conselho (a Tecelã Oriel), o Sael (o vigia que visitou o vale e foi castigado:
//   MISSÃO 1), o Mercado de Orvalho, a fonte, a torre vazia da Sentinela.
// - MECÂNICA NOVA: O VIDRO (arena cfg.vidro): as árvores são de cristal, FOSCAS ou LIMPAS. Os de CAPA CINZA (e o Olho)
//   ficam OCULTOS no vidro: levam METADE do dano, a não ser que quem bate (ou eles) esteja a até 2 casas de uma árvore
//   LIMPA (o reflexo mostra). Luz/Canto/Âmbar/Céu limpam as árvores da área; a LUZ DA LUME limpa as que estão perto dela a
//   cada rodada. BRASA numa árvore de vidro RACHA a árvore: cacos em quem está do lado (e os elfos vão saber).
// - MAGOS INIMIGOS: Escriba da Coroa (Fuligem+Sal: Quebranto de Tinta sela), Cantora de Lanterna (Canto+Céu: cura e dá
//   Grito aos dela; Hino preparado), a Mestra-Escriba Cândida (mini-chefe, três páginas). Quando um mago prepara, um ANEL
//   RÚNICO gira no pé dele e o nome da página aparece; quebrar o escudo dele antes de fechar cancela.
// - ROTA "O BOSQUE FOSCO": trilha fosca / OS LENHADORES DE VIDRO (MISSÃO 2) / batedores cinza (1º mago) / a fonte calada /
//   ACAMPAMENTO (o casal de noite) / O LABIRINTO DE REFLEXOS (mini-chefe em DUPLA: a Lume sai da tampa) / A CLAREIRA QUE NÃO
//   APARECE (SEGREDO: o Espelho Vazio, pista do Guardado do Espelho; MISSÃO 3) / o coro das lanternas / a clareira das
//   flechas (elite) / o acampamento da Escriba (mini-chefe maga) / o pé da Árvore-Mãe / A SENTINELA (chefe).
// - CHEFE: ITHRIEN, A SENTINELA (Pilar), com um MAU-OLHADO DE ÂMBAR cravado na vista (O OLHO DE ÂMBAR, unidade presa no alto:
//   toda rodada olha um do grupo, deixa MARCADO e com AZAR e escurece uma árvore limpa; só se encara pelo reflexo). Quebrado o
//   olho, ela fica fraca e RENDE a 35%. FIM: o baú BENZE (a reza da Dona Zulmira: quem aprende a botar, aprende a tirar).
// - A REVIRAVOLTA: ela nunca errou: as flechas "perdidas" pregaram capas cinzas invisíveis no vidro. Eles não vieram pela
//   floresta: vieram para segurar o baú LONGE DE CASA. Os cinco pedidos ao mesmo tempo eram para espalhar o baú pelo mapa.
//   Com a vista de volta ela vê, a nordeste, QUINHENTAS LANTERNAS BRANCAS na estrada do vale. Três noites. -> Cap. 7.
// - VOTO DA SENTINELA: 5 de 8. A Copa de Vidro entra no mapa do Vão (cidade andável depois do capítulo também).

// ---------- cenários ----------
function bgVidro17(t, modo = 'fosca') {
  const noite = modo === 'noite', limpa = modo === 'limpa', orla = modo === 'orla';
  const g = bx.createLinearGradient(0, 0, 0, H);
  if (noite) { g.addColorStop(0, '#081420'); g.addColorStop(1, '#182c34'); } else if (limpa) { g.addColorStop(0, '#b8e8f4'); g.addColorStop(1, '#eafaf4'); } else { g.addColorStop(0, '#98a6a8'); g.addColorStop(1, '#c4ccc8'); }
  bx.fillStyle = g; bx.fillRect(0, 0, W, H);
  if (noite) for (let i = 0; i < 40; i++) { bx.fillStyle = i % 5 ? 'rgba(220,240,255,0.5)' : '#ffffff'; bx.fillRect(hash(i, 3, 17) % W, hash(i, 5, 17) % 90, 1, 1); }
  // raios de luz entre as copas
  if (limpa) { bx.fillStyle = 'rgba(255,255,255,0.16)'; for (let i = 0; i < 4; i++) { const x = (i * 97 + 30 + Math.sin(t / 90 + i) * 6) % W; bx.beginPath(); bx.moveTo(x, 0); bx.lineTo(x + 26, 0); bx.lineTo(x + 70, 170); bx.lineTo(x + 34, 170); bx.fill(); } }
  // árvores de cristal ao fundo (duas camadas)
  for (let c = 0; c < 2; c++) for (let i = 0; i < 9; i++) {
    const x = ((i * 61 + c * 33 + 11) % (W + 40)) - 20, base = 166 - c * 6, h = 96 + (hash(i, c, 4) % 60) - c * 18;
    if (orla && x < W * 0.38) { bx.fillStyle = c ? '#2a4a2a' : '#3a6a34'; bx.fillRect(x - 2, base - h * 0.6, 5, h * 0.6); bx.beginPath(); bx.ellipse(x, base - h * 0.62, 18, 24, 0, 0, 7); bx.fill(); continue; }
    const brilho = noite ? 0.25 : limpa ? 0.6 : 0.82, tron = limpa ? '#9ae8f4' : noite ? '#5a8aa0' : '#b8c4c4';
    bx.globalAlpha = (c ? 0.55 : 0.8) * brilho + 0.15; bx.fillStyle = tron;
    bx.beginPath(); bx.moveTo(x - 4, base); bx.lineTo(x - 2, base - h); bx.lineTo(x + 2, base - h); bx.lineTo(x + 4, base); bx.fill();
    // copa: prismas
    for (let k = 0; k < 5; k++) { const px = x + ((k * 13) % 26) - 13, py = base - h + 10 - (k % 3) * 10, s = 10 + (k % 3) * 3; bx.fillStyle = k % 2 ? tron : (limpa ? '#d8f8ff' : noite ? '#7aa8c0' : '#d0d6d4');
      bx.beginPath(); bx.moveTo(px, py - s); bx.lineTo(px + s * 0.6, py); bx.lineTo(px, py + s * 0.5); bx.lineTo(px - s * 0.6, py); bx.fill(); }
    bx.globalAlpha = 1;
    if (limpa && (t + i * 17) % 40 < 3) { bx.fillStyle = ['#ff9ad0', '#ffe890', '#9affc8', '#a8c8ff'][(i + c) % 4]; bx.fillRect(x - 6 + (t % 12), base - h + 8, 2, 2); }
  }
  // chão
  const ch = noite ? '#1e3a3a' : limpa ? '#5aa08a' : orla ? '#5a8a58' : '#7a8a84'; bx.fillStyle = ch; bx.fillRect(0, 160, W, H - 160);
  bx.fillStyle = noite ? '#2a4a4a' : limpa ? '#7ac8b0' : '#8a9894'; for (let i = 0; i < 40; i++) { const x = hash(i, 9, 3) % W, y = 166 + hash(i, 8, 3) % (H - 170); bx.fillRect(x, y, 3, 1); bx.fillRect(x + 1, y - 1, 1, 1); }
  if (!noite) for (let i = 0; i < 12; i++) { const x = hash(i, 2, 77) % W, y = 172 + hash(i, 4, 77) % (H - 178); bx.fillStyle = limpa ? '#c8f8ff' : '#c0c8c6'; bx.fillRect(x, y, 2, 3); bx.fillStyle = 'rgba(255,255,255,0.7)'; bx.fillRect(x, y, 1, 1); }
  if (!limpa && !noite) { bx.fillStyle = 'rgba(200,205,200,0.10)'; bx.fillRect(0, 0, W, H); }
  vinheta3(noite ? 0.55 : 0.3);
}
function bgVidroRota17(t) {   // o mapa do Bosque Fosco (pergaminho)
  bx.fillStyle = '#d6dccb'; bx.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { const x = hash(i, 1, 8) % W, y = 20 + hash(i, 2, 8) % (H - 30); bx.strokeStyle = 'rgba(90,120,120,0.35)'; bx.beginPath(); bx.moveTo(x, y + 10); bx.lineTo(x, y - 4); bx.moveTo(x - 5, y + 2); bx.lineTo(x, y - 6); bx.lineTo(x + 5, y + 2); bx.stroke(); }
  bx.strokeStyle = 'rgba(80,140,170,0.35)'; bx.lineWidth = 2; bx.beginPath(); bx.moveTo(W * 0.5, 0); for (let i = 0; i <= 12; i++) bx.lineTo(W * (0.5 + Math.sin(i) * 0.04), i * H / 12); bx.stroke(); bx.lineWidth = 1;
  bx.strokeStyle = '#5a6a5a'; bx.strokeRect(2.5, 2.5, W - 5, H - 5);
}

// ---------- gente: os elfos (orelhas pontudas em cima da arte da T2 e dos retratos) ----------
const orelha17 = (P, o) => { const hr = Math.max(5, Math.round(6 * o.s)), c = '#f0dcc8', d = '#c8a890';
  if (o.view === 'f') { for (let i = 0; i < 3; i++) { P.p(o.cx - hr - 1 - i, o.hcY - 1 - i, i === 2 ? d : c); P.p(o.cx + hr + i, o.hcY - 1 - i, i === 2 ? d : c); } }
  else if (o.view === 's') for (let i = 0; i < 3; i++) P.p(o.cx + 2 + i, o.hcY - 1 - i, i === 2 ? d : c); };
const elfoX17 = extra => (P, o) => { orelha17(P, o); if (extra) extra(P, o); };
Object.assign(HUM13, {
  oriel: { h: 47, skin: '#f0dcc8', hair: '#e8eef4', hairStyle: 'longo', top: '#e0ece4', bottom: '#4a6a5a', coat: '#3a6a5a', extra: elfoX17((P, o) => { if (o.view === 'f') { P.rect(o.cx + 6, o.tT - 4, 1, 30, '#c8e8f0'); P.rect(o.cx + 5, o.tT - 6, 3, 3, '#9ae8f4'); } }) },
  sael: { h: 50, skin: '#f0dcc8', hair: '#e8dca0', top: '#3a6a5a', bottom: '#2a3a34', coat: '#4a7a5a', extra: elfoX17((P, o) => { if (o.view !== 'b') P.line(o.cx - 7, o.tT - 2, o.cx - 9, o.tT + 16, '#a8e0ec'); }) },
  elfo1: { h: 46, skin: '#f0dcc8', hair: '#f0e8d0', hairStyle: 'longo', top: '#7ab8a8', bottom: '#3a5a50', apron: '#e8f0ec', extra: elfoX17() },
  elfo2: { h: 50, skin: '#e8d0b8', hair: '#c8d8e0', top: '#5a7a8a', bottom: '#2a3440', coat: '#4a6a7a', extra: elfoX17() },
  elfo3: { h: 46, skin: '#f0dcc8', hair: '#e0d0f0', hairStyle: 'coque', top: '#a8c8d8', bottom: '#4a5a6a', extra: elfoX17() },
  elfoC: { h: 34, skin: '#f0dcc8', hair: '#f0f0d0', top: '#9ad8c8', bottom: '#4a6a5a', extra: elfoX17() },
  guardaElfo: { h: 52, skin: '#e8d0b8', hair: '#d8e4ec', hairStyle: 'longo', top: '#6a8a8a', bottom: '#2a3a3a', coat: '#3a5a5a', extra: elfoX17((P, o) => { if (o.view !== 'b') { P.rect(o.cx + 7, o.tT - 10, 1, 34, '#c8e8f0'); P.p(o.cx + 7, o.tT - 11, '#ffffff'); } }) }
});
const rostoHum17 = k => memo3('rt17' + k, () => { const f = humano13(k).f[0], c = mk(32, 32), x = c.getContext('2d'); x.fillStyle = '#16242a'; x.fillRect(0, 0, 32, 32); x.imageSmoothingEnabled = false; x.drawImage(f, 0, 0, 24, 24, 0, 2, 32, 32); return c; });
const atorHum17 = (k, x, y, v = 'f') => ({ x, y, img: t => { const H13 = humano13(k), L = H13[v] || H13.f; return L[Math.floor(t / 34) % 3 === 1 ? 1 : 0]; } });
const brilhoTampa17 = (x, y) => ({ x, y, img: t => memo3('bt17' + (Math.floor(t / 12) % 3), () => { const c = mk(9, 9), g = c.getContext('2d'), k = Math.floor(t / 12) % 3; g.fillStyle = ['rgba(255,190,90,0.5)', 'rgba(255,210,120,0.7)', 'rgba(255,170,70,0.4)'][k]; g.fillRect(1, 1, 7, 7); g.fillStyle = '#fff0b0'; g.fillRect(3, 3, 3, 3); return c; }) });
WHO.oriel17 = { name: () => 'Oriel, a Tecelã', portrait: () => rostoHum17('oriel'), voice: () => sfx('blipTri', 700), col: '#e0f4f0', edge: '#3a6a5a' };
WHO.sael17 = { name: () => 'Sael', portrait: () => rostoHum17('sael'), voice: () => sfx('blipTri', 600), col: '#e8f4d8', edge: '#4a7a5a' };
WHO.guardaE17 = { name: () => 'Guarda da Orla', portrait: () => rostoHum17('guardaElfo'), voice: () => sfx('blipLow', 300), col: '#d8ece8', edge: '#3a5a5a' };
WHO.elfo17 = { name: () => 'Elfa da Copa', portrait: () => rostoHum17('elfo1'), voice: () => sfx('blipTri', 760), col: '#e0f4f0' };
WHO.lenhador17 = { name: () => 'Seu Bráulio', portrait: () => retrato5({ k: 'bra17', pele: '#c8906a', cab: '#5a3a22', corte: 'curto', roupa: '#6a4a2a', barba: 'curta' }), voice: () => sfx('blipLow', 150), col: '#f0d8b8' };

// ---------- arte dos inimigos ----------
function batedorArt17(f, est) {   // BATEDOR CINZA: agachado, capa cinza que não reflete, máscara lisa, faca (olha para a esquerda)
  const k = 'bat17' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(26, 44), b = f % 2, C = ramp('#6a6a72'), a = est === 'atk' ? -5 : 0;
  P.rect(9, 36, 3, 8, '#2a2a30'); P.rect(15, 36, 3, 8, '#2a2a30');
  P.poly([[4, 38], [7, 12 + b], [21, 12 + b], [24, 38]], C[1]); P.poly([[7, 12 + b], [14, 8 + b], [21, 12 + b], [20, 36], [8, 36]], C[2]);
  P.ball(14, 8 + b, 5, 5, ramp('#d8d8dc'), { amb: 0.2 }); P.rect(10, 7 + b, 3, 1, '#1a1a20'); P.rect(15, 7 + b, 3, 1, '#1a1a20');
  P.poly([[8, 6 + b], [14, 0 + b], [20, 6 + b], [20, 10 + b], [8, 10 + b]], C[1]);
  P.line(6 + a, 22, 1 + a, 26, '#c8c8d0'); P.p(1 + a, 27, '#ffffff'); P.rect(6, 21, 2, 3, '#4a4a52');   // a faca
  return A3[k] = P.outline().canvas();
}
function escribaArt17(f, est) {   // ESCRIBA DA COROA: túnica azul com barra dourada, boina, livro aberto brilhando, pena
  const k = 'esc17' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(24, 42), b = f % 2, C = ramp('#3a4a7a'), a = est === 'atk' ? -6 : 0;
  P.rect(8, 35, 3, 7, '#2a2a3a'); P.rect(13, 35, 3, 7, '#2a2a3a');
  P.poly([[5, 38], [8, 14 + b], [16, 14 + b], [19, 38]], C[2]); P.rect(5, 36, 15, 2, '#d8b040'); P.line(12, 15, 12, 36, '#d8b040');
  P.ball(12, 9 + b, 5, 5, ramp('#e0b090'), { amb: 0.3 }); P.rect(7, 4 + b, 10, 3, '#2a2a4a'); P.rect(6, 6 + b, 3, 1, '#2a2a4a'); P.p(9, 9 + b, '#1a1a1a'); P.p(14, 9 + b, '#1a1a1a');
  P.rect(1, 20 + a / 2, 8, 6, '#e8e0c8'); P.line(5, 20 + a / 2, 5, 26 + a / 2, '#8a7a5a'); P.p(2, 22 + a / 2, '#5a5a7a'); P.p(7, 23 + a / 2, '#5a5a7a');   // o livro
  if (est === 'atk') { P.p(4, 18 + a / 2, '#a8e0ff'); P.p(6, 17 + a / 2, '#ffffff'); }
  P.line(19, 20 + a, 22, 12 + a, '#e8e8f0'); P.p(22, 11 + a, '#1a1a2a');   // a pena
  return A3[k] = P.outline().canvas();
}
function cantoraArt17(f, est) {   // CANTORA DE LANTERNA: hábito branco, capuz, cajado com uma lanterna branca (sem chama: luz de "lá de cima")
  const k = 'can17' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(24, 44), b = f % 2, C = ramp('#d8d4e0');
  P.poly([[5, 42], [8, 14 + b], [17, 14 + b], [20, 42]], C[2]); P.line(8, 30, 17, 30, '#c8a040');
  P.ball(12, 10 + b, 5, 5, ramp('#e8c0a0'), { amb: 0.3 }); P.poly([[6, 12 + b], [12, 2 + b], [18, 12 + b], [17, 6 + b], [7, 6 + b]], C[3]);
  P.p(10, 10 + b, '#2a2a3a'); P.p(14, 10 + b, '#2a2a3a'); if (est === 'atk') P.rect(11, 13 + b, 2, 2, '#5a2a2a'); else P.p(12, 13 + b, '#8a4a4a');
  P.line(3, 6, 3, 43, '#8a7a5a'); P.rect(0, 2, 7, 6, '#4a4a52'); P.rect(1, 3, 5, 4, '#fffcf0'); P.p(3, 4, '#ffffff');   // a lanterna branca
  return A3[k] = P.outline().canvas();
}
function cervoArt17(f, est) {   // CERVO FOSCO: cervo de vidro leitoso, galhada de cristal (olha para a DIREITA: é capturável)
  const k = 'cer17' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(40, 38), b = f % 2, C = ramp('#b8d0d0'), a = est === 'atk' ? 3 : 0;
  for (const [x, d] of [[11, b], [15, -b], [26, -b], [30, b]]) P.rect(x, 26, 2, 11 + d, C[1]);
  P.ball(20, 22, 12, 6, C, { amb: 0.4 }); P.poly([[28, 20], [33 + a, 12], [37 + a, 14], [33 + a, 22]], C[2]);
  P.ball(34 + a, 12, 3, 3, C); P.p(35 + a, 11, '#1a2a3a'); P.p(37 + a, 13, '#5a7a8a');
  for (const [x0, y0, x1, y1] of [[32, 9, 29, 2], [29, 2, 27, 0], [30, 5, 33, 1], [35, 9, 38, 3], [38, 3, 39, 0]]) P.line(x0 + a, y0, x1 + a, y1, est === 'hit' ? '#ffffff' : '#9ae8f4');
  for (let i = 0; i < 4; i++) P.p(14 + i * 4, 19 + (i % 2), '#e8f8ff');
  const c = P.outline().canvas(); c._esq = false; return A3[k] = c;
}
function vespaArt17(f, est) {   // VESPA-PRISMA: corpo de vidro listrado, asas que fazem arco-íris (olha para a DIREITA)
  const k = 'vsp17' + (f % 3) + est; if (A3[k]) return A3[k];
  const P = new Pix(26, 22), b = f % 3, cores = ['#ff9ad0', '#ffe890', '#9affc8', '#a8c8ff'];
  P.poly([[8, 4 - b], [13, 10], [4, 9]], cores[b % 4]); P.poly([[13, 4 + b], [16, 10], [10, 9]], cores[(b + 2) % 4]);
  P.ball(8, 14, 6, 4, ramp('#8ab8c8')); for (let i = 0; i < 3; i++) P.line(4 + i * 3, 11, 4 + i * 3, 17, '#3a5a6a');
  P.ball(17, 12, 4, 4, ramp('#a8d8e8')); P.p(19, 11, '#1a1a2a'); P.p(20, 12, '#ffffff');
  P.line(2, 14, 0, 17, est === 'atk' ? '#ffffff' : '#c8e8f0');
  const c = P.outline().canvas(); c._esq = false; return A3[k] = c;
}
function semReflexoArt17(f, est) {   // O VIGIA SEM REFLEXO: alto, capa cinza, a máscara é um ESPELHO que não mostra nada
  const k = 'srf17' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(32, 54), b = f % 2, C = ramp('#5e5e66'), a = est === 'atk' ? -7 : 0;
  P.rect(11, 46, 4, 8, '#26262c'); P.rect(18, 46, 4, 8, '#26262c');
  P.poly([[4, 48], [8, 16 + b], [24, 16 + b], [28, 48]], C[1]); P.poly([[8, 16 + b], [16, 12 + b], [24, 16 + b], [23, 46], [9, 46]], C[2]);
  P.ball(16, 9 + b, 6, 7, ramp('#a8b0b8'), { amb: 0.1 }); P.ball(16, 9 + b, 4, 5, ramp('#d8e0e8'), { amb: 0 }); P.line(13, 6 + b, 19, 12 + b, '#ffffff');   // máscara-espelho, vazia
  P.poly([[9, 6 + b], [16, -1 + b], [23, 6 + b], [23, 11 + b], [9, 11 + b]], C[1]); P.rect(12, 6 + b, 8, 8, '#a8b0b8'); P.rect(13, 7 + b, 6, 6, '#d8e0e8'); P.p(14, 8 + b, '#ffffff');
  P.line(7 + a, 26, 0 + a, 22, '#d8d8e0'); P.line(7 + a, 27, 0 + a, 23, '#a8a8b0'); P.rect(7, 25, 3, 3, '#3a3a42');   // lâmina longa
  return A3[k] = P.outline().canvas();
}
function candidaArt17(f, est) {   // A MESTRA-ESCRIBA CÂNDIDA VAZ: senhora de coque grisalho, túnica azul-real com dourado, o LIVRO grande flutuando
  const k = 'cnd17' + (f % 2) + est; if (A3[k]) return A3[k];
  const P = new Pix(34, 52), b = f % 2, C = ramp('#2a3a7a'), a = est === 'atk' ? -4 : 0;
  P.rect(16, 45, 3, 7, '#1a1a2a'); P.rect(21, 45, 3, 7, '#1a1a2a');
  P.poly([[12, 48], [15, 18 + b], [25, 18 + b], [28, 48]], C[2]); P.rect(12, 45, 17, 3, '#e0c050'); P.line(20, 19, 20, 45, '#e0c050'); P.rect(17, 18 + b, 7, 2, '#e0c050');
  P.ball(20, 12 + b, 5, 6, ramp('#e0b898'), { amb: 0.35 }); P.ball(20, 6 + b, 5, 3, ramp('#9a9aa4')); P.ball(20, 2 + b, 2, 2, ramp('#9a9aa4'));
  P.p(18, 12 + b, '#1a1a2a'); P.p(22, 12 + b, '#1a1a2a'); P.rect(17, 11 + b, 7, 1, '#c8c8d0'); P.line(18, 15 + b, 22, 15 + b, '#8a5a4a');   // óculos de leitura e boca reta
  const by = 14 + a + (f % 2);   // o livro flutuando à esquerda
  P.rect(0, by, 12, 9, '#5a2a2a'); P.rect(1, by + 1, 10, 7, '#f0e8d0'); P.line(6, by + 1, 6, by + 8, '#8a7a5a'); for (let i = 0; i < 3; i++) { P.line(2, by + 2 + i * 2, 4, by + 2 + i * 2, '#3a3a5a'); P.line(8, by + 2 + i * 2, 10, by + 2 + i * 2, '#3a3a5a'); }
  if (est === 'atk') { P.p(3, by - 2, '#a8e0ff'); P.p(8, by - 3, '#ffffff'); P.p(11, by - 1, '#ffe890'); }
  return A3[k] = P.outline().canvas();
}
function ithrienArt17(f, est, livre) {   // ITHRIEN, A SENTINELA: alta, cabelo prateado longo, orelhas, capa verde-branca, ARCO DE VIDRO; os olhos com película de âmbar (ou limpos)
  const k = 'ith17' + (f % 2) + est + (livre ? 'L' : ''); if (A3[k]) return A3[k];
  const P = new Pix(30, 56), b = f % 2, C = ramp('#d8e8e0'), V = ramp('#3a6a5a'), S = ramp('#f0dcc8'), a = est === 'atk' ? 1 : 0;
  P.rect(12, 46, 3, 10, '#2a3a34'); P.rect(17, 46, 3, 10, '#2a3a34');
  P.poly([[6, 50], [10, 18 + b], [22, 18 + b], [26, 50]], V[2]); P.poly([[10, 18 + b], [16, 15 + b], [22, 18 + b], [21, 46], [11, 46]], C[2]); P.line(16, 18, 16, 46, C[1]);
  for (let y = 12; y < 40; y++) { P.p(9 - (y > 30 ? 1 : 0), y + b, '#e8eef4'); P.p(23 + (y > 30 ? 1 : 0), y + b, '#dde6ee'); }   // cabelo longo prateado
  P.ball(16, 10 + b, 6, 7, S, { amb: 0.3 }); P.ball(16, 5 + b, 7, 4, ramp('#eef2f6'), { amb: 0.2 });
  P.p(9, 9 + b, '#f0dcc8'); P.p(8, 8 + b, '#f0dcc8'); P.p(7, 7 + b, '#c8a890'); P.p(23, 9 + b, '#f0dcc8'); P.p(24, 8 + b, '#f0dcc8'); P.p(25, 7 + b, '#c8a890');   // orelhas
  if (livre) { P.rect(12, 10 + b, 2, 2, '#3a8a5a'); P.rect(18, 10 + b, 2, 2, '#3a8a5a'); P.p(12, 10 + b, '#ffffff'); P.p(18, 10 + b, '#ffffff'); }
  else { P.rect(11, 9 + b, 10, 3, '#ffb040'); P.rect(12, 10 + b, 2, 1, '#fff0b0'); P.rect(18, 10 + b, 2, 1, '#fff0b0'); }   // a película de âmbar nos olhos
  P.line(14, 15 + b, 18, 15 + b, '#b07a6a');
  // o arco de vidro (na mão esquerda, à esquerda do corpo) e a corda
  const ax = 4 - a; for (let y = 14; y <= 42; y++) { const dx = Math.round(Math.sin((y - 14) / 28 * Math.PI) * -4); P.p(ax + dx, y, '#9ae8f4'); if (y % 6 === 0) P.p(ax + dx, y, '#ffffff'); }
  P.line(ax, 14, ax + (est === 'atk' ? 6 : 2), 28, '#e8f8ff'); P.line(ax + (est === 'atk' ? 6 : 2), 28, ax, 42, '#e8f8ff');
  if (est === 'atk') { P.line(ax - 2, 28, ax + 10, 28, '#c8f0ff'); P.p(ax - 3, 28, '#ffffff'); }
  return A3[k] = P.outline().canvas();
}
const ithrienBoss17 = (f, est) => esc6m(ithrienArt17(f, est, !!(G.flags && G.flags.c6Benzida17)), 2);
function olhoAmbarArt17(f) {   // O OLHO DE ÂMBAR: um mau-olhado cravado no ar, num círculo de runas, com fios descendo
  const k = 'oam17' + (f % 4); if (A3[k]) return A3[k];
  const P = new Pix(36, 34), b = f % 4, ab = b === 3 ? 1 : 4;
  for (let i = 0; i < 24; i++) { const an = i / 24 * 6.283 + b * 0.1, x = Math.round(18 + Math.cos(an) * 16), y = Math.round(14 + Math.sin(an) * 11); P.p(x, y, i % 3 ? '#ffd890' : '#fff4d0'); }
  for (let i = 0; i < 5; i++) { const an = i * 1.2566 + b * 0.2, x = Math.round(18 + Math.cos(an) * 13), y = Math.round(14 + Math.sin(an) * 9); P.rect(x, y, 2, 2, '#ffb040'); }
  P.poly([[6, 14], [18, 14 - ab * 2], [30, 14], [18, 14 + ab * 2]], '#1a0c08');
  if (ab > 1) { P.ball(18, 14, 4, 4, ramp('#ffa030')); P.ball(18, 14, 2, 2, ramp('#3a1a08')); P.p(17, 13, '#ffffff'); }
  for (let i = 0; i < 3; i++) P.line(12 + i * 6, 26, 10 + i * 7, 33, 'rgba(255,190,80,0.8)');
  return A3[k] = P.outline().canvas();
}
WHO.ithrien17 = { name: () => 'Ithrien, a Sentinela', portrait: () => retratoDe3('ith17' + (G.flags.c6Benzida17 ? 'L' : ''), () => ithrienArt17(0, '', !!G.flags.c6Benzida17), 1, 0), voice: () => sfx('blipTri', 820), col: '#e8fff4', edge: '#3a6a5a' };
WHO.candida17 = { name: () => 'Mestra-Escriba Cândida', portrait: () => retratoDe3('cnd17', () => candidaArt17(0, ''), 4, 0), voice: () => sfx('blip', 380), col: '#d8e0ff', edge: '#2a3a7a' };
WHO.semRef17 = { name: () => 'O Vigia Sem Reflexo', portrait: () => retratoDe3('srf17', () => semReflexoArt17(0, ''), 0, 0), voice: () => sfx('blipLow', 110), col: '#c8c8d0', edge: '#5a5a62' };

// ---------- inimigos ----------
Object.assign(INIM3, {
  batedor17: { nome: 'Batedor Cinza', mhp: 980, atkF: 150, atkM: 40, defF: 40, defM: 36, vel: 16, ten: 12, des: 14, ps: 4, ia: 'cao', capa17: true, spr: (t, s) => batedorArt17(Math.floor(t / 18), s), xp: 130 },
  escriba17: { nome: 'Escriba da Coroa', mhp: 700, atkF: 30, atkM: 175, defF: 24, defM: 60, vel: 12, ten: 8, des: 10, ps: 3, ia: 'longe', alcance: 5, mago: { cor: '#8ab0ff', sig: 'Fuligem', sin: 'Sal' }, spr: (t, s) => escribaArt17(Math.floor(t / 20), s), xp: 140 },
  cantora17: { nome: 'Cantora de Lanterna', mhp: 760, atkF: 30, atkM: 145, defF: 26, defM: 56, vel: 13, ten: 8, des: 10, ps: 3, ia: 'longe', alcance: 4, mago: { cor: '#fff4c0', sig: 'Canto', sin: 'Céu' }, spr: (t, s) => cantoraArt17(Math.floor(t / 22), s), xp: 140 },
  cervo17: { nome: 'Cervo Fosco', mhp: 900, atkF: 140, atkM: 20, defF: 50, defM: 30, vel: 15, ten: 14, des: 12, ps: 4, ia: 'cao', cap: true, spr: (t, s) => cervoArt17(Math.floor(t / 16), s), manso: f => cervoArt17(f, ''), xp: 110 },
  vespa17: { nome: 'Vespa-Prisma', mhp: 420, atkF: 115, atkM: 40, defF: 24, defM: 24, vel: 22, ten: 6, des: 20, ps: 6, ia: 'cao', cap: true, spr: (t, s) => vespaArt17(Math.floor(t / 5), s), manso: f => vespaArt17(f, ''), xp: 70 },
  semRef17: { nome: 'O Vigia Sem Reflexo', chefe: true, mhp: 5400, atkF: 146, atkM: 60, defF: 52, defM: 44, vel: 16, ten: 30, des: 16, ps: 4, ia: 'cao', capa17: true, spr: (t, s) => semReflexoArt17(Math.floor(t / 20), s), xp: 600 },
  candida17: { nome: 'Mestra-Escriba Cândida', chefe: true, mhp: 10500, atkF: 50, atkM: 210, defF: 40, defM: 80, vel: 12, ten: 30, des: 12, ps: 3, ia: 'longe', alcance: 6, mago: { cor: '#e0c050', sig: 'Fuligem', sin: 'Sal' }, spr: (t, s) => candidaArt17(Math.floor(t / 20), s), xp: 650 },
  ithrien17: { nome: 'Ithrien, a Sentinela', chefe: true, mhp: 14500, atkF: 225, atkM: 170, defF: 56, defM: 60, vel: 18, ten: 40, des: 18, ps: 3, ia: 'longe', alcance: 6, spr: (t, s) => ithrienBoss17(Math.floor(t / 24), s), xp: 1100 },
  olho17: { nome: 'O Olho de Âmbar', chefe: true, mhp: 3200, atkF: 10, atkM: 180, defF: 50, defM: 40, vel: 10, ten: 99, des: 6, ps: 0, ia: 'longe', alcance: 9, capa17: true, spr: (t, s) => olhoAmbarArt17(Math.floor(t / 10)), xp: 260 }
});
Object.assign(RES3, { batedor17: { luz: -30, sombra: 30 }, escriba17: { fisico: -20, sombra: 30 }, cantora17: { fisico: -20, luz: 40, sombra: -30 }, cervo17: { fisico: 15, brasa: -30, luz: 30 }, vespa17: { luz: 30, geada: -30 },
  semRef17: { luz: -30, sombra: 40, fisico: 10 }, candida17: { sombra: 40, luz: 20, fisico: -15 }, ithrien17: { luz: 30, vento: 30, sombra: -20 }, olho17: { brasa: 60, luz: -50, mordida: -40, geada: 20, fisico: 20 } });
Object.assign(ESC3, { batedor17: 3, escriba17: 2, cantora17: 2, cervo17: 4, vespa17: 2, semRef17: 7, candida17: 6, ithrien17: 10, olho17: 5 });
Object.assign(FRAQ_FIS3, { batedor17: ['corte'], escriba17: ['perfura', 'corte'], cantora17: ['perfura'], cervo17: ['mordida'], vespa17: ['corte'], semRef17: ['perfura'], candida17: ['corte'], ithrien17: ['corte'], olho17: ['mordida'] });
Object.assign(XP3, { batedor17: 130, escriba17: 140, cantora17: 140, cervo17: 110, vespa17: 70, semRef17: 600, candida17: 650, ithrien17: 1100, olho17: 260 });
Object.assign(COBRE3, { batedor17: 16, escriba17: 18, cantora17: 14, cervo17: 8, vespa17: 5, semRef17: 160, candida17: 220, ithrien17: 0, olho17: 0 });
Object.assign(DROP3, { escriba17: [['tinta', 0.35]], cantora17: [['frasco', 0.2]], batedor17: [['pluma', 0.08]], semRef17: [['frasco', 1], ['pluma', 1]], candida17: [['tinta', 2], ['frasco', 1]] });
Object.assign(ARMA3, { cervo17: { nm: 'Chifrada', min: 1, max: 1, forma: 'unico', pow: 1.0 }, vespa17: { nm: 'Ferrão', min: 1, max: 2, forma: 'unico', pow: 0.8 } });
Object.assign(MOVES3, {
  batedor17: [
    { nm: 'Faca Cinza', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 3 },
    { nm: 'Passo Sem Reflexo', alc: [1, 3], pow: 0.7, def: { k: 'desvio' }, st: ['azar', 1, 50], p: 2, rec: 2 }],
  escriba17: [
    { nm: 'Risco de Tinta', alc: [1, 5], pow: 0.6, tipo: 'sombra', def: { k: 'desvio' }, p: 3 },
    { nm: 'Quebranto de Tinta', pag: 'Fuligem + Sal', alc: [2, 5], pow: 0.9, largo: true, tipo: 'sombra', def: { k: 'anel' }, prep: true, stPrep: ['selado', 1], p: 2, rec: 3 }],
  cantora17: [
    { nm: 'Nota Aguda', alc: [1, 4], pow: 0.65, tipo: 'luz', def: { k: 'desvio' }, st: ['tonto', 1, 30], p: 3 },
    { nm: 'Hino da Lanterna', pag: 'Canto + Céu', alc: [2, 5], pow: 1.0, largo: true, tipo: 'luz', def: { k: 'anel' }, prep: true, stPrep: ['fraco', 2], p: 2, rec: 3 }],
  cervo17: [
    { nm: 'Chifrada', alc: [1, 1], pow: 1.05, def: { k: 'anel' }, p: 3 },
    { nm: 'Galope de Vidro', alc: [1, 3], reta: true, pow: 0.8, def: { k: 'desvio' }, st: ['caido', 1, 40], p: 2, rec: 2 }],
  vespa17: [
    { nm: 'Ferrão Prisma', alc: [1, 2], pow: 0.45, hits: 2, def: { k: 'seq', n: 3 }, p: 3 },
    { nm: 'Refração', alc: [1, 3], pow: 0.5, largo: true, tipo: 'luz', def: { k: 'desvio' }, st: ['tonto', 1, 35], p: 2, rec: 2 }],
  semRef17: [
    { nm: 'Lâmina Sem Reflexo', alc: [1, 1], pow: 1.15, def: { k: 'anel' }, st: ['quebrado', 2, 40], p: 3 },
    { nm: 'Some no Vidro', alc: [1, 3], pow: 0.8, def: { k: 'desvio' }, st: ['azar', 2, 60], p: 2, rec: 2 },
    { nm: 'O Corte Que Ninguém Viu', alc: [1, 4], pow: 1.6, largo: true, def: { k: 'anel' }, prep: true, p: 2, rec: 3 }],
  candida17: [
    { nm: 'Risco Real', alc: [1, 6], pow: 0.75, tipo: 'sombra', def: { k: 'desvio' }, p: 3 },
    { nm: 'Quebranto Salgado', pag: 'Fuligem + Sal', alc: [2, 6], pow: 1.2, largo: true, tipo: 'sombra', def: { k: 'anel' }, prep: true, stPrep: ['selado', 1], p: 2, rec: 3 },
    { nm: 'Chuva de Vírgulas', pag: 'Tinta + Vento', alc: [1, 5], pow: 0.4, hits: 3, tipo: 'sombra', def: { k: 'seq', n: 4 }, p: 2, rec: 2 },
    { nm: 'Selo da Coroa', pag: 'Sal + Âmbar', alc: [1, 6], pow: 1.6, largo: true, tipo: 'luz', def: { k: 'anel' }, prep: true, stPrep: ['fraco', 2], p: 1, rec: 4 }],
  ithrien17: [
    { nm: 'Flecha de Vidro', alc: [2, 6], pow: 1.0, def: { k: 'desvio' }, p: 3 },
    { nm: 'Chuva de Prismas', alc: [2, 6], pow: 0.6, largo: true, tipo: 'luz', def: { k: 'desvio' }, st: ['tonto', 1, 40], p: 2, rec: 2 },
    { nm: 'Coice de Folha', alc: [1, 1], pow: 0.9, def: { k: 'anel' }, st: ['caido', 1, 50], p: 2 },
    { nm: 'A Flecha Que Não Erra', alc: [2, 9], pow: 1.9, def: { k: 'anel' }, prep: true, p: 2, rec: 3 }],
  olho17: [
    { nm: 'Puxar a Vista', alc: [1, 9], pow: 0.35, largo: true, tipo: 'luz', def: { k: 'desvio' }, st: ['azar', 2, 70], p: 3, rec: 2 }]
});
// as duas criaturas novas que cabem no baú
Object.assign(PAPEL_CRIA3, { cervo17: 'Galope que derruba; limpa o vidro', vespa17: 'Rápida: ferrão duplo e tontura' });
Object.assign(TEC3, {
  c_galope17: { quem: 'cervo17', cria: true, nm: 'Galope de Vidro', ac: 3, pm: 0, rec: 1, alc: [1, 3], reta: true, alvo: 'ini', d: 'Galopa até o alvo: x1,0 e DERRUBA (50%).', run: async (u, o) => { await golpe(u, o, 1.0); if (o.hp > 0) aplicarEst3(o, 'caido', 1, 50); } },
  c_galhada17: { quem: 'cervo17', cria: true, nm: 'Galhada Clara', ac: 2, pm: 0, rec: 3, alvo: 'si', d: 'Sacode a galhada: as árvores de vidro a até 2 ficam LIMPAS e os aliados do lado ganham VELA.', run: async (u) => { limpaPerto17(u, 2); for (const q of AR.u) if (q.lado === u.lado && q.hp > 0 && ad(q, u) <= 1) aplicarEst3(q, 'vela', 1, 100, true); sfx('rune'); } },
  c_cervoLimpo17: { quem: 'cervo17', cria: true, batiz: true, nm: 'O Cervo Limpo', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: cura 10% do grupo a até 2 e tira os estados ruins.', run: async (u) => { for (const q of AR.u) if (q.lado === u.lado && q.hp > 0 && ad(q, u) <= 2) { const h = Math.round(q.mhp * 0.1); q.hp = Math.min(q.mhp, q.hp + h); num(q, '+' + h, '#8aff9a'); if (typeof limparEst3 === 'function') limparEst3(q); } sfx('heal'); } },
  c_ferrao17: { quem: 'vespa17', cria: true, nm: 'Ferrão Prisma', ac: 2, pm: 0, rec: 0, alc: [1, 2], alvo: 'ini', d: 'Dois ferrões: x0,5 cada.', run: async (u, o) => { await golpe(u, o, 0.5); if (o.hp > 0) await golpe(u, o, 0.5); } },
  c_refracao17: { quem: 'vespa17', cria: true, nm: 'Refração', ac: 3, pm: 0, rec: 2, alc: [1, 3], alvo: 'ini', d: 'Luz quebrada no olho: x0,6 e TONTO (50%).', run: async (u, o) => { const t0 = TIPO3; TIPO3 = 'luz'; try { await golpe(u, o, 0.6, true); } finally { TIPO3 = t0; } if (o.hp > 0) aplicarEst3(o, 'tonto', 1, 50); } },
  c_enxame17: { quem: 'vespa17', cria: true, batiz: true, nm: 'Enxame de Arco-Íris', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADA: x0,4 em todo inimigo a até 3 e AZAR.', run: async (u) => { for (const q of AR.u.slice()) if (q.lado !== u.lado && q.hp > 0 && ad(q, u) <= 3) { await golpe(u, q, 0.4, false, true); if (q.hp > 0) aplicarEst3(q, 'azar', 1, 70); } } }
});
// um mago raro nas expedições (diretriz: inimigos que lançam magia)
if (typeof POOL_EXP7 !== 'undefined') { if (POOL_EXP7.estrada) POOL_EXP7.estrada.push([2, 'escriba17']); if (POOL_EXP7.bosque) POOL_EXP7.bosque.push([2, 'cantora17']); }

// ---------- A ARENA DE VIDRO ----------
const VID_LIMPA17 = ['luz', 'canto', 'ambar', 'ceu'];
const vidCel17 = (x, y) => { const c = cel3(x, y); return c && c.t === 'arvore' && c.vid17 ? c : null; };
function arvoresVid17() { const L = []; if (!AR) return L; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const c = AR.m[y][x]; if (c.t === 'arvore' && c.vid17) L.push({ x, y, c }); } return L; }
function limpaPerto17(u, r) { if (!(AR && AR.vidro17)) return 0; let n = 0; for (const a of arvoresVid17()) if (a.c.vid17 === 'fosca' && ad(a, u) <= r) { a.c.vid17 = 'limpa'; n++; brilhoVid17(a.x, a.y); } return n; }
function brilhoVid17(x, y) { for (let i = 0; i < 5; i++) poeira3(cx3(x) + rand(-5, 5), pyc(x, y) - 14 - rand(0, 10), 1, ['#ffffff', '#c8f8ff', '#ff9ad0', '#ffe890'][i % 4], { g: -0.02, v: 0.5, life: 30 }); }
function reflexo17(u) { if (!(AR && AR.vidro17)) return true; if (u.st && u.st.reflexo17 > 0) return true;
  const L = arvoresVid17().filter(a => a.c.vid17 === 'limpa'); if (L.some(a => ad(a, u) <= 2)) return true;
  const v = AR.vez; return !!(v && v.lado !== u.lado && L.some(a => ad(a, v) <= 2)); }
const oculto17 = u => !!(AR && AR.vidro17 && u && u.lado === 'e' && u.hp > 0 && INIM3[u.id] && INIM3[u.id].capa17 && !reflexo17(u));
{ const _a3V = arena3; arena3 = function (cfg) { const p = _a3V.apply(this, arguments);
  if (AR && cfg && cfg.vidro) { AR.vidro17 = true; AR.racha17 = 0;
    const fosca = cfg.fosca != null ? cfg.fosca : 0.7;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const c = AR.m[y][x]; if (c.t === 'agua') c.t = 'grama'; }
    let L = arvoresVid17(), n = 0; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (AR.m[y][x].t === 'arvore') n++;
    // garante umas 7 árvores no meio do mapa (longe de onde o grupo e os inimigos nascem)
    for (let tent = 0; n < 7 && tent < 200; tent++) { const x = 4 + hash(tent, 3, cfg.seed || 9) % (COLS - 8), y = hash(tent, 7, cfg.seed || 9) % ROWS, c = AR.m[y][x]; if (c.t !== 'grama' && c.t !== 'terra') continue; if (unidadeEm(x, y)) continue; c.t = 'arvore'; n++; }
    let i = 0; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const c = AR.m[y][x]; if (c.t !== 'arvore') continue; c.vid17 = (hash(x, y, (cfg.seed || 5) + 31) % 100) < fosca * 100 ? 'fosca' : 'limpa'; c.fogoArv = false; AR.vidI17 = AR.vidI17 || {}; AR.vidI17[x * 13 + y] = c; i++; }
    // o Olho de Âmbar e a Sentinela: no fundo; o olho preso no alto
    const ol = AR.u.find(u => u.id === 'olho17'), it = AR.u.find(u => u.id === 'ithrien17');
    if (ol) { const mid = Math.floor(ROWS / 2); const pos = livrePerto3(COLS - 2, mid - 2); ol.x = pos[0]; ol.y = pos[1]; ol.st.enraizado = 999; }
    if (it) { const mid = Math.floor(ROWS / 2); const pos = livrePerto3(COLS - 3, mid + 1); it.x = pos[0]; it.y = pos[1]; }
    if (!G.flags.tutVidro17) { G.flags.tutVidro17 = true; AR.tutVidro17 = true; }
    if (cfg.duo17) AR.duo17 = true;
  }
  return p; }; }
// árvore de vidro (no lugar da árvore de folha)
function arvVidroArt17(estado, i) { return memo3('av17' + estado + (i % 3), () => { const c = mk(22, 34), g = c.getContext('2d'), limpa = estado === 'limpa';
  const T = limpa ? ['#5ab8d0', '#9ae8f4', '#e8fcff'] : ['#8a9a9a', '#b4c0c0', '#dfe4e2'];
  g.fillStyle = T[0]; g.fillRect(10, 18, 3, 16); g.fillStyle = T[1]; g.fillRect(11, 18, 1, 16);
  const pr = (x, y, s, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s * 0.65, y); g.lineTo(x, y + s * 0.55); g.lineTo(x - s * 0.65, y); g.fill(); };
  pr(11, 12, 10, T[0]); pr(7 + (i % 2), 15, 6, T[1]); pr(15 - (i % 2), 14, 6, T[1]); pr(11, 7, 6, T[2]);
  g.fillStyle = limpa ? '#ffffff' : 'rgba(255,255,255,0.4)'; g.fillRect(9, 5, 1, 3); g.fillRect(14, 11, 1, 2);
  return c; }); }
{ const _aaV = arvoreArena3; arvoreArena3 = function (x, y, t, i, q) { if (!(AR && AR.vidro17)) return _aaV.apply(this, arguments);
  const c = AR.vidI17 && AR.vidI17[i], est = c && c.vid17 ? c.vid17 : 'fosca';
  bx.drawImage(arvVidroArt17(est, i), Math.round(x - 11), Math.round(y - 33));
  if (est === 'limpa') { luz3(x, y - 16, 14, '#c8f8ff', 0.18 + 0.05 * Math.sin(t / 12 + i)); if ((t + i * 7) % 50 < 2) { bx.fillStyle = ['#ff9ad0', '#ffe890', '#9affc8'][(i + Math.floor(t / 50)) % 3]; bx.fillRect(Math.round(x - 4 + (i % 8)), Math.round(y - 26), 2, 2); } }
}; }
// o fundo: troncos de cristal atrás do mapa
{ const _faV = fundoArena3; fundoArena3 = function (t) { if (!(AR && AR.vidro17)) return _faV.apply(this, arguments);
  const g = bx.createLinearGradient(0, 0, 0, GY + 20); g.addColorStop(0, '#a8c4c8'); g.addColorStop(1, '#d8e8e4'); bx.fillStyle = g; bx.fillRect(0, 0, W, GY + 20);
  for (let i = 0; i < 12; i++) { const x = (i * 47 + 9) % W, h = 40 + (i * 13) % 30; bx.globalAlpha = 0.45; bx.fillStyle = i % 2 ? '#9ad8e4' : '#c0d0d0'; bx.fillRect(x, GY + 20 - h, 3, h); bx.beginPath(); bx.moveTo(x + 1, GY + 8 - h); bx.lineTo(x + 9, GY + 20 - h); bx.lineTo(x + 1, GY + 28 - h); bx.lineTo(x - 7, GY + 20 - h); bx.fill(); bx.globalAlpha = 1; }
  bx.fillStyle = '#5a8a7a'; bx.fillRect(0, GY + 20, W, H); }; }
// o chão: capim azul-esverdeado com lascas de cristal
{ const _ttV = tileTopo; tileTopo = function (t, v, f) {
  if (!(AR && AR.vidro17) || !['grama', 'arvore'].includes(t)) return _ttV.apply(this, arguments);
  const k = 'vdt' + t + v; if (T3C[k]) return T3C[k];
  const P = new Pix(CEL, CEL), R = ramp('#5a9a88');
  for (let y = 0; y < CEL; y++) for (let x = 0; x < CEL; x++) P.p(x, y, (x === 0 || y === 0) ? R[1] : P.tone(R, 0.52 + ((hash(x, y, v + 61) % 7) - 3) * 0.03, x, y));
  for (let i = 0; i < 3; i++) { const x = hash(i, v, 71) % 13 + 1, y = hash(i, v, 72) % 13 + 2; P.p(x, y, '#c8f4f8'); P.p(x, y - 1, '#e8ffff'); }
  return T3C[k] = P.canvas();
}; }
// BRASA na árvore de vidro: RACHA (cacos em quem está do lado)
function racha17(x, y) { const c = cel3(x, y); if (!c || !c.vid17) return; c.t = 'terra'; c.vid17 = null; c.fogoArv = false;
  sfx('crit'); shake(5); for (let i = 0; i < 14; i++) poeira3(cx3(x), pyc(x, y) - 14, 1, i % 2 ? '#c8f8ff' : '#ffffff', { v: 2, life: 40 });
  for (const u of AR.u) if (u.hp > 0 && ad(u, { x, y }) <= 1) dano(u, Math.max(1, Math.round(u.mhp * 0.08)), '#c8f8ff', { tag: 'CACOS' });
  AR.racha17 = (AR.racha17 || 0) + 1; G.flags.vidroRachado17 = (G.flags.vidroRachado17 || 0) + 1;
  falaArena('Uma árvore de vidro RACHOU. Cacos para todo lado.');
  if (!G.flags.tutRacha17) { G.flags.tutRacha17 = true; (async () => { await wait(20); falaMoca6('Fogo não queima vidro: QUEBRA. E os elfos contam cada árvore.', 'racha17', 9999); })(); } }
{ const _acV = acender3; acender3 = function (x, y) { if (AR && AR.vidro17 && vidCel17(x, y)) return racha17(x, y); return _acV.apply(this, arguments); }; }
{ const _teV = terrenoElem3; terrenoElem3 = function (el, casas) {
  const r = _teV.apply(this, arguments);
  try { if (AR && AR.vidro17) { let n = 0;
    if (VID_LIMPA17.includes(el)) for (const [x, y] of casas) for (const [a, b] of [[x, y], ...vizinhos(x, y)]) { const c = vidCel17(a, b); if (c && c.vid17 === 'fosca') { c.vid17 = 'limpa'; n++; brilhoVid17(a, b); } }
    if (el === 'brasa' || el === 'polvora') for (const [x, y] of casas) if (vidCel17(x, y)) racha17(x, y);
    if (n) { sfx('rune'); falaArena('O vidro LIMPA (' + n + '). O reflexo volta.'); } } } catch (e) { }
  return r; }; }
// OCULTO: metade do dano, a não ser pelo reflexo. Luz/canto/âmbar acertando mostram por 2 rodadas.
{ const _dnV = dano; dano = function (u, d, cor, o = {}) {
  if (AR && AR.vidro17 && u && u.lado === 'e' && INIM3[u.id] && INIM3[u.id].capa17 && d > 0) {
    if (VID_LIMPA17.includes(TIPO3) || (AR.vez && AR.vez.id === 'lume')) { u.st.reflexo17 = Math.max(u.st.reflexo17 || 0, 2); }
    else if (oculto17(u)) { d = Math.max(1, Math.round(d * 0.5)); o.tag = (o.tag ? o.tag + ' ' : '') + 'OCULTO'; }
  }
  const vivo = u && u.hp > 0, r = _dnV.call(this, u, d, cor, o);
  if (AR && AR.duo17 && vivo && u.hp <= 0 && (u.id === 'bau' || u.id === 'lume')) falaArena(u.id === 'bau' ? 'A Lume grita o nome dele. A chama dela fica BRANCA.' : 'O baú ruge. A tampa bate sozinha, uma, duas vezes.');
  return r; }; }
{ const _tkV = tickEst3; tickEst3 = function (u) { const r = _tkV.apply(this, arguments); if (u && u.st && u.st.reflexo17 > 0) u.st.reflexo17--; return r; }; }
// desenho: oculto fica translúcido; com reflexo, um contorno de vidro
{ const _duV = desenhaUnidade3; desenhaUnidade3 = function (u, t) {
  if (!(AR && AR.vidro17 && u.lado === 'e' && INIM3[u.id] && INIM3[u.id].capa17 && u.hp > 0)) return _duV.apply(this, arguments);
  const oc = oculto17(u); const a0 = bx.globalAlpha; if (oc) bx.globalAlpha = 0.32 + 0.08 * Math.sin(t / 9);
  try { _duV.apply(this, arguments); } finally { bx.globalAlpha = a0; }
  if (!oc && (t % 30) < 15) { bx.save(); bx.strokeStyle = 'rgba(200,248,255,0.7)'; bx.strokeRect(Math.round(cxu(u) - 7) + 0.5, Math.round(cyu(u) - 22) + 0.5, 14, 22); bx.restore(); }
}; }
// a cada rodada: a luz da Lume limpa; o Olho de Âmbar olha alguém e escurece uma árvore
{ const _nrV = novaRodada; novaRodada = function () {
  const r = _nrV.apply(this, arguments);
  try { if (AR && AR.vidro17 && !AR.fimFeito && AR.rodada > 1) {
    const lu = AR.u.find(u => u.id === 'lume' && u.lado === 'p' && u.hp > 0); if (lu) { const n = limpaPerto17(lu, 2); if (n) falaArena('A luz da Lume não queima: LIMPA o vidro (' + n + ').'); }
    const ol = AR.u.find(u => u.id === 'olho17' && u.hp > 0), it = AR.u.find(u => u.id === 'ithrien17' && u.hp > 0);
    if (ol) { const ps = AR.u.filter(u => u.lado === 'p' && u.hp > 0 && !u.invocada); const q = ps[Math.floor(Math.random() * ps.length)];
      if (q) { aplicarEst3(q, 'marcado', 2, 100, true); aplicarEst3(q, 'azar', 1, 100, true); num(q, 'OLHADO', '#ffb040'); AR.olhos14 = AR.olhos14 || []; AR.olhos14.push({ u: q, t: 0, c: '#ffb040', g: 0.8 }); AR.mira17 = q;
        const L = arvoresVid17().filter(a => a.c.vid17 === 'limpa').sort((a, b) => ad(a, q) - ad(b, q)); if (L[0]) { L[0].c.vid17 = 'fosca'; }
        falaArena('O OLHO DE ÂMBAR olha ' + q.nome + '. Uma árvore perto escurece.'); } }
    if (!ol && it && !AR.olhoQ17) { AR.olhoQ17 = true; it.atkF = Math.round(it.atkF * 0.7); it.atkM = Math.round(it.atkM * 0.7); aplicarEst3(it, 'fraco', 3, 100, true); AR.mira17 = null; falaArena('O OLHO RACHOU. Ela pisca. Pela primeira vez em mil anos, ela PISCA.'); }
  } } catch (e) { console.error('vidro17', e); }
  return r; }; }
// a Sentinela mira em quem o Olho olhou (a Flecha Que Não Erra vai nele)
{ const _pmV = podeMove3; podeMove3 = function (e, M, x, y) { const ok = _pmV.apply(this, arguments);
  if (ok && AR && e && e.id === 'ithrien17' && M && M.prep && AR.mira17 && AR.mira17.hp > 0 && AR.vez === e) { const q = unidadeEm(x, y); if (q && q !== AR.mira17 && _pmV.call(this, e, M, AR.mira17.x, AR.mira17.y)) return false; }
  return ok; }; }

// ---------- MAGOS INIMIGOS: o anel rúnico, o nome da página, a cura da Cantora ----------
const magoDe17 = e => e && e.lado === 'e' && INIM3[e.id] && INIM3[e.id].mago;
{ const _umM = usarMove3; usarMove3 = async function (e, M, o) {
  if (magoDe17(e) && M && M.prep && AR) {
    e.pag17 = { nm: M.nm, pag: M.pag || (INIM3[e.id].mago.sig + ' + ' + INIM3[e.id].mago.sin), t: 0 };
    const tut = !G.flags.tutMago17; G.flags.tutMago17 = true; sfx('rune');
    (async () => { await wait(12); falaMoca6(e.nome + ' está escrevendo: ' + e.pag17.pag + '. ' + (tut ? 'O anel fecha na próxima vez dele: quebre o escudo dele, ou saia das casas vermelhas.' : 'Quebre antes do anel fechar.'), 'pag17' + e.id, 120); })();
  }
  return _umM.apply(this, arguments); }; }
{ const _iaM = iaTurno; iaTurno = async function (e) {
  // a Cantora cura e dá Grito aos dela, quando alguém está mal
  if (AR && e && e.id === 'cantora17' && !e.prep && e.hp > 0 && !e.st.selado) { e.cd17 = (e.cd17 || 0) - 1;
    if (e.cd17 <= 0) { const L = AR.u.filter(q => q.lado === e.lado && q.hp > 0 && q.hp / q.mhp < 0.7).sort((a, b) => a.hp / a.mhp - b.hp / b.mhp);
      if (L[0]) { const q = L[0], h = Math.round(q.mhp * 0.14); q.hp = Math.min(q.mhp, q.hp + h); num(q, '+' + h, '#fff4c0'); aplicarEst3(q, 'grito', 2, 100, true); e.cd17 = 3; e.st.atk = 14;
        sfx('heal'); FX16.push({ anel: true, x: cxu(q), y: cyu(q) - 10, life: 22, max: 22, c: '#fff4c0', r: 14, fecha: true }); falaArena('A Cantora canta para ' + q.nome + ': cura e GRITO. (Ela é a prioridade.)');
        if (!G.flags.tutCantora17) { G.flags.tutCantora17 = true; await wait(10); falaMoca6('A Cantora cura os dela e dá Grito. Enquanto ela cantar, essa luta não acaba. Ela primeiro.', 'cant17', 9999); }
        await wait(16); return; } } }
  const P = e && e.prep; const r = await _iaM.apply(this, arguments);
  if (P && AR && magoDe17(e)) { e.pag17 = null; const cor = INIM3[e.id].mago.cor;
    FX16.push({ anel: true, x: cxu(e), y: cyu(e) - 4, life: 24, max: 24, c: cor, r: 20 }); FX16.push({ flash: true, x: cxu(e), y: cyu(e) - 10, life: 10, max: 10, c: cor, r: 26 });
    if (P.M.stPrep) for (const [a, b] of P.casas) { const q = unidadeEm(a, b); if (q && q.lado !== e.lado && q.hp > 0) aplicarEst3(q, P.M.stPrep[0], P.M.stPrep[1], 100); } }
  return r; }; }
// o anel que gira no pé de quem está escrevendo (e some se o escudo quebrar)
function anelMago17(e, t) { const M = INIM3[e.id].mago, x = cxu(e), y = cyu(e) + 1, g = t * 0.05, R = 15, ry = 6;
  bx.save(); bx.strokeStyle = M.cor; bx.globalAlpha = 0.85; bx.lineWidth = 1;
  bx.beginPath(); bx.ellipse(x, y, R, ry, 0, 0, 7); bx.stroke(); bx.beginPath(); bx.ellipse(x, y, R - 4, ry - 2, 0, 0, 7); bx.stroke();
  bx.beginPath(); for (let i = 0; i < 6; i++) { const an = g + i * 2.094 * (i % 2 ? 1 : 1), px = x + Math.cos(an) * (R - 4), py = y + Math.sin(an) * (ry - 2); i ? bx.lineTo(px, py) : bx.moveTo(px, py); } bx.closePath(); bx.stroke();
  bx.fillStyle = M.cor; for (let i = 0; i < 12; i++) { const an = -g * 1.5 + i / 12 * 6.283; bx.fillRect(Math.round(x + Math.cos(an) * (R - 1.5)), Math.round(y + Math.sin(an) * (ry - 0.5)), 1, 2); }
  // a página flutuando, com o traço subindo
  const py = cyu(e) - 32 - Math.sin(t / 8) * 1.5; bx.globalAlpha = 0.9; bx.fillStyle = '#f0e8d0'; bx.fillRect(Math.round(x - 5), Math.round(py), 10, 8); bx.fillStyle = M.cor; bx.fillRect(Math.round(x - 3), Math.round(py + 2), 6, 1); bx.fillRect(Math.round(x - 3), Math.round(py + 4), 4, 1);
  luz3(x, y - 4, 18, M.cor, 0.18); bx.restore(); }
{ const _daM = drawArena3; drawArena3 = function () { const r = _daM.apply(this, arguments);
  try { if (AR) { const t = AR.tk || FRAME; for (const e of AR.u) if (e.hp > 0 && e.prep && magoDe17(e)) anelMago17(e, t); } } catch (er) { }
  return r; }; }

// ---------- a Lume NA TAMPA: fora das lutas e das cidades enquanto estiver guardada ----------
{ const _ppV = partyPadrao3; partyPadrao3 = function () { if (!(G.flags && G.flags.lumeTampa17)) return _ppV.apply(this, arguments);
  const L = G.grupo3.filter(m => m.id !== 'filhote' && m.id !== 'lume').slice(0, 3), f = G.grupo3.find(m => m.id === 'filhote'); return f ? [...L, f] : L; }; }
const duoParty17 = () => ['bau', 'lume'].map(k => G.grupo3.find(m => m.id === k)).filter(Boolean);

// ---------- A COPA DE VIDRO (cidade andável) ----------
GRUPO12.vidro = ['copa'];
TEMA12.vidro = { base: ';', cor: { ';': '#5a9a88', 't': '#c8dcd4', '~': '#6ab8c8', 'X': '#2a4a4a', 'r': '#6a8a8a', '#': '#9ab8b8' } };
{ const _gt = grupoTitulo12; grupoTitulo12 = function (title) { if (/^Floresta de Vidro\b/.test(String(title || ''))) return 'vidro'; return _gt.apply(this, arguments); }; }
{ const _pa = predioArt12; predioArt12 = function (p, noite) {
  if (!['casaVidro', 'salaoVidro', 'torreVidro'].includes(p.e)) return _pa.apply(this, arguments);
  const limpa = !!G.flags.c6Vidro, k = 'pr17' + p.e + p.w + 'x' + p.h + (p.porta != null ? p.porta - p.x : 'n') + (noite ? 'N' : '') + (limpa ? 'L' : ''); if (A3[k]) return A3[k];
  const W0 = p.w * 16, extra = p.e === 'torreVidro' ? 34 : p.e === 'salaoVidro' ? 18 : 12, H0 = p.h * 16 + extra, c = mk(W0, H0), g = c.getContext('2d');
  const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const V = limpa ? ['#4aa8c0', '#8ae0f0', '#d8fcff'] : ['#7a9090', '#a8b8b8', '#d8e0de'], jan = noite ? '#b8ffd8' : (limpa ? '#e8fcff' : '#c8d8d8');
  const pr = (x, y, s, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s * 0.65, y); g.lineTo(x, y + s * 0.55); g.lineTo(x - s * 0.65, y); g.fill(); };
  if (p.e === 'torreVidro') {
    R(W0 / 2 - 6, 8, 12, H0 - 8, V[0]); R(W0 / 2 - 4, 8, 3, H0 - 8, V[1]); for (let y = 16; y < H0; y += 10) R(W0 / 2 - 6, y, 12, 1, V[2]);
    pr(W0 / 2, 10, 12, V[1]); pr(W0 / 2, 6, 7, V[2]); R(2, 26, W0 - 4, 4, '#6a5a3a'); R(2, 26, W0 - 4, 1, '#9a8a5a');   // o balcão
    for (let y = 30; y < 58; y++) { const dx = Math.round(Math.sin((y - 30) / 28 * Math.PI) * 4); R(3 - dx, y, 1, 1, '#9ae8f4'); }   // um arco de vidro pendurado
    R(W0 / 2 - 3, H0 - 34, 6, 8, jan);
  } else {
    const ytel = p.e === 'salaoVidro' ? 22 : 14, yp = H0 - (p.e === 'salaoVidro' ? 34 : 28);
    // a copa de prismas (o telhado)
    R(4, ytel, W0 - 8, yp - ytel, V[0]); for (let i = 0; i < Math.ceil(W0 / 10); i++) pr(6 + i * 10, ytel + 2 + (i % 2) * 3, 9, i % 2 ? V[1] : V[2]);
    if (p.e === 'salaoVidro') { for (let i = 0; i < 3; i++) pr(W0 / 2 - 24 + i * 24, 12, 12, V[2]); pr(W0 / 2, 6, 14, V[1]); }
    // paredes de madeira clara com vidraças
    R(0, yp, W0, H0 - yp, '#c8b898'); R(0, yp, W0, 2, '#e8dcc0'); R(0, H0 - 3, W0, 3, '#8a7a5a');
    const nj = Math.max(1, Math.floor(W0 / 22)); for (let i = 0; i < nj; i++) { const jx = Math.round((i + 0.5) * W0 / nj) - 4; if (p.porta != null && Math.abs(jx + 4 - ((p.porta - p.x) * 16 + 8)) < 12) continue; R(jx, yp + 7, 8, 10, '#6a5a3a'); R(jx + 1, yp + 8, 6, 8, jan); R(jx + 4, yp + 8, 1, 8, '#6a5a3a'); }
    if (p.e === 'salaoVidro') for (let i = 0; i < 5; i++) R(6 + i * ((W0 - 16) / 4), yp, 4, H0 - yp - 3, V[1]);
  }
  if (p.porta != null) { const dx = (p.porta - p.x) * 16, big = p.e === 'salaoVidro';
    if (big) { R(dx - 6, H0 - 26, 28, 26, '#4a3a22'); R(dx - 4, H0 - 24, 24, 24, noite ? '#b8ffd8' : '#e8fcff'); R(dx + 7, H0 - 24, 2, 24, '#4a3a22'); }
    else { R(dx + 2, H0 - 18, 12, 18, '#3a2a1a'); R(dx + 3, H0 - 17, 10, 17, '#8a6a4a'); R(dx + 10, H0 - 9, 2, 2, '#c8f0ff'); } }
  return A3[k] = c; }; }
{ const _dcV = decoArt12; decoArt12 = function (o, t, noite) {
  const limpa = !!G.flags.c6Vidro;
  if (o.k === 'arvoreVidro') return memo3('dv17a' + (o.v || 0) + (limpa ? 'L' : '') + (noite ? 'N' : ''), () => { const c = mk(26, 42), g = c.getContext('2d'), T = limpa ? ['#4aa8c0', '#8ae0f0', '#e8fcff'] : ['#7a9090', '#a8b8b8', '#d8e0de'];
    const pr = (x, y, s, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s * 0.65, y); g.lineTo(x, y + s * 0.55); g.lineTo(x - s * 0.65, y); g.fill(); };
    g.fillStyle = T[0]; g.fillRect(11, 22, 4, 20); g.fillStyle = T[1]; g.fillRect(12, 22, 1, 20);
    pr(13, 15, 13, T[0]); pr(8 + (o.v || 0), 19, 7, T[1]); pr(18 - (o.v || 0), 18, 7, T[1]); pr(13, 9, 8, T[2]);
    g.fillStyle = noite ? 'rgba(184,255,216,0.6)' : '#ffffff'; g.fillRect(10, 6, 1, 3); g.fillRect(16, 14, 1, 2); return c; });
  if (o.k === 'fonteVidro') return memo3('dv17f' + (limpa ? 'L' : '') + (Math.floor(t / 10) % 3), () => { const c = mk(32, 26), g = c.getContext('2d');
    g.fillStyle = '#9ab8b8'; g.fillRect(2, 14, 28, 10); g.fillStyle = '#c8e0e0'; g.fillRect(2, 14, 28, 2); g.fillStyle = limpa ? '#6ac8e0' : '#8aa8b0'; g.fillRect(5, 16, 22, 5);
    g.fillStyle = limpa ? '#9ae8f4' : '#b8c4c4'; g.fillRect(14, 2, 4, 14); g.fillStyle = '#ffffff'; if (limpa) { const k = Math.floor(t / 10) % 3; g.fillRect(12 - k, 4 + k * 3, 1, 2); g.fillRect(19 + k, 4 + k * 3, 1, 2); } return c; });
  if (o.k === 'musgoLuz') return memo3('dv17m' + (noite ? 'N' : ''), () => { const c = mk(14, 12), g = c.getContext('2d'); g.fillStyle = '#6a7a7a'; g.fillRect(1, 5, 12, 7); g.fillStyle = noite ? '#b8ffd8' : '#6aa868'; g.fillRect(2, 3, 10, 3); g.fillRect(4, 2, 5, 1); if (noite) { g.fillStyle = '#ffffff'; g.fillRect(5, 3, 1, 1); g.fillRect(9, 4, 1, 1); } return c; });
  return _dcV.apply(this, arguments); }; }
Object.assign(NOME12, { oriel: 'Falar com a Tecelã', sael: 'Falar com o Sael', elfo1: 'Falar com a vendedora', elfo2: 'Falar com o elfo', elfo3: 'Falar com a elfa', elfoC: 'Falar com a criança' });
Object.assign(FALA12, {
  oriel: () => G.flags.c6Vidro ? ['* A Tecelã passa a mão num tronco de vidro e ele responde com uma nota limpa. "Ouviu? Mil anos e ela ainda canta afinado. A floresta lembra de quem a limpou."', '* Oriel: "A Sentinela voltou para a torre. Ela olha para o nordeste o dia inteiro. Para o seu vale. Ela não diz, mas está preocupada com vocês."']
    : ['* Oriel, a Tecelã: "O vidro é uma voz parada. Quando ele fica fosco, é porque alguém está calando ele. Ninguém cala uma floresta inteira por acaso."', '* Oriel: "Fale comigo no Conselho, baú. Lá dentro as paredes não repetem o que a gente diz."'],
  sael: () => ['* Sael encosta no tronco, de arco no ombro. "' + (G.flags.c6Sael17 === 'vale' ? 'Quando der, eu vou pro vale. O seu Zacarias me deve uma conversa sobre portão.' : G.flags.c6Sael17 === 'livre' ? 'Livre! Cem anos a menos de Orla. Eu vou contar a sua história de novo. Agora com permissão.' : 'Cem anos de Orla. Eu faço as contas toda manhã. Ainda dá noventa e nove e uns quebrados.') + '"'],
  elfo: () => G.flags.c6Vidro ? ['* "As árvores cantam de novo. A gente tinha esquecido como era alto."', '* Um elfo afina uma flauta de vidro: "A Sentinela piscou. Ninguém aqui tinha visto ela piscar. As crianças fizeram uma festa."', '* "Uma chama que não queima. A minha avó dizia que isso era história para criança dormir. A minha avó vai ter que se desculpar."']
    : ['* "As árvores estão foscas de dentro para fora. Como vidro bafejado. Ninguém bafejou."', '* Uma elfa varre cacos de vidro: "Alguém de fora rachou uma árvore perto da Orla. A floresta conta cada uma, sabia?"', '* "Ela errou uma flecha. Depois sete. A Sentinela não ERRA. Se ela erra, é o mundo que está errado."'],
  elfoC: () => ['* Uma criança elfa te olha pela fresta dos dedos: "Você é o baú que come gente?" ...Ela pensa. "Você come elfo?" ...Ela sai correndo, rindo.', '* A criança encosta o ouvido na sua tampa. "Tem alguém aí dentro cantando."' + (G.flags.lumeTampa17 ? ' Você finge que não ouviu nada.' : '')]
});
PORTA12.conselho = { ks: ['conselho'] }; PORTA12.casaElfo = { fn: 'casaElfo17' };
FN12.casaElfo17 = async () => say(G.flags.c6Vidro ? '* Uma casa élfica. Na janela, uma criança acena para a Lume com as duas mãos. A mãe dela também acena. Com uma mão só, mas acena.' : '* Uma casa élfica, de porta fechada. Lá dentro, alguém afina uma flauta de vidro e erra a mesma nota, de novo e de novo.');
FN12.torreVidro = async () => say(G.flags.c6Vidro ? '* A torre da Sentinela. Lá em cima, uma silhueta de arco no ombro olha para o nordeste. Ela levanta a mão para você. Uma vez.' : '* A torre da Sentinela está vazia. Na porta, um aviso em letra élfica antiga, que a voz de âmbar lê para você: "FUI À ÁRVORE-MÃE. NÃO ME SIGAM." Faz um mês.');

// ---------- a ROTA do Bosque Fosco ----------
const VIDRO17 = { key: 'vidro', titulo: 'O BOSQUE FOSCO', bg: bgVidroRota17, inicio: 'S', fim: 'F', arena: { vidro: true, bioma: 'clareira', hora: 11 * 60 },
  recuo: '[O bosque devolveu vocês no último acampamento. O vidro anota quem passa. Vida pela metade.]',
  nos: {
    S: { tipo: 'inicio', x: 0.06, y: 0.50, liga: ['a1', 'a2'] },
    a1: { tipo: 'luta', nm: 'A trilha fosca', x: 0.17, y: 0.28, liga: ['b1'], d: 'Bichos de vidro que ficaram foscos e bravos.', luta: { inimigos: ['vespa17', 'vespa17', 'cervo17'], tensao: 10, fosca: 0.8 } },
    a2: { tipo: 'evento', nm: 'Os lenhadores de vidro', x: 0.17, y: 0.74, liga: ['b1', 'b2'], d: 'Barulho de serrote. Alguém está cortando uma árvore de vidro.', run: () => eventoLenhadores17() },
    b1: { tipo: 'luta', nm: 'Os batedores cinza', x: 0.31, y: 0.36, liga: ['c1'], d: 'Capas cinzas no vidro. E alguém de túnica azul, com um livro.', antes: () => antesBatedores17(), luta: { inimigos: ['batedor17', 'batedor17', 'escriba17'], tensao: 10, fosca: 0.75 } },
    b2: { tipo: 'tesouro', nm: 'A fonte calada', x: 0.31, y: 0.84, liga: ['c1'], d: 'Uma fonte de vidro que canta desafinado.', run: () => tesouroFonte17() },
    c1: { tipo: 'descanso', nm: 'Acampamento na clareira', x: 0.43, y: 0.60, liga: ['d1'], d: 'Uma clareira redonda. Dá para dormir aqui.', run: () => acampamento17() },
    d1: { tipo: 'mini', nm: 'O labirinto de reflexos', x: 0.53, y: 0.30, liga: ['d2', 'e1'], d: 'MINI-CHEFE: paredes de vidro que mostram quem não está ali.', antes: () => antesSemRef17(), luta: { inimigos: ['semRef17', 'batedor17'], tensao: 25, duo17: true, fosca: 0.85, solo14: 0.72 }, depois: () => depoisSemRef17() },
    d2: { tipo: 'evento', nm: 'A clareira que não aparece', x: 0.57, y: 0.84, liga: ['e1'], d: 'Um lugar que o mapa não desenha. Só quem olha de lado vê.', run: () => eventoEspelho17() },
    e1: { tipo: 'luta', nm: 'O coro das lanternas', x: 0.66, y: 0.54, liga: ['f1', 'f2'], d: 'Duas lanternas brancas cantam. As árvores em volta escurecem.', antes: () => antesCoro17(), luta: { inimigos: ['cantora17', 'cantora17', 'batedor17', 'escriba17', 'cervo17'], tensao: 12 } },
    f1: { tipo: 'elite', nm: 'A clareira das flechas', x: 0.76, y: 0.26, liga: ['g1'], d: 'ELITE. Flechas de vidro cravadas nos troncos, na altura do peito.', luta: { inimigos: ['cervo17', 'cervo17', 'batedor17', 'batedor17', 'vespa17'], tensao: 15, fosca: 0.8 }, depois: () => depoisFlechas17() },
    f2: { tipo: 'evento', nm: 'Os presos no vidro', x: 0.76, y: 0.80, liga: ['g1'], d: 'Dentro dos troncos foscos, sombras paradas. Sombras com forma de gente.', run: () => eventoPresos17() },
    g1: { tipo: 'mini', nm: 'O acampamento da Escriba', x: 0.85, y: 0.52, liga: ['h1'], d: 'MINI-CHEFE: tendas com a bandeira da Coroa no meio da floresta.', antes: () => antesCandida17(), luta: { inimigos: ['candida17', 'escriba17', 'cantora17', 'batedor17', 'batedor17'], tensao: 20, rende: { candida17: 0.3 } }, depois: () => depoisCandida17() },
    h1: { tipo: 'descanso', nm: 'O pé da Árvore-Mãe', x: 0.90, y: 0.24, liga: ['G'], d: 'A maior árvore de vidro do mundo. Lá em cima, alguém com um arco.', run: () => descansoArvore17() },
    G: { tipo: 'chefe', nm: 'A Sentinela', x: 0.95, y: 0.62, liga: ['F'], d: 'CHEFE.', antes: () => antesIthrien17(), luta: { inimigos: ['ithrien17', 'olho17', 'batedor17', 'batedor17'], tensao: 20, rende: { ithrien17: 0.35 }, fosca: 0.75 }, depois: () => depoisIthrien17() },
    F: { tipo: 'fim', x: 0.98, y: 0.9, liga: [] }
  } };
Object.assign(HAZ7, {
  espinhoVidro: { p: '* Um trecho de capim de vidro: cada folha é uma lâmina fina. Brilha bonito. Corta feio.', ops: [
    { curto: 'Passar com cuidado', txt: 'Pé ante pé, olhando onde pisa.', teste: { pericia: 'acrobacia', cd: 13 } },
    { curto: 'Abrir caminho', txt: 'Quebrar as folhas com a tampa (ou a lança).', teste: { pericia: 'atletismo', cd: 13, so: ['bau', 'rita', 'tiago'] } }], ok: '* Todo mundo do outro lado, inteiro. O capim tilinta atrás, como quem aplaude.', falha: '* Cortes finos nas pernas. Nada grave. Tudo arde.', volta: 'Dar a volta pelo riacho (mais longa).' },
  reflexos: { p: '* Árvores limpas em volta, e em cada uma, o reflexo de vocês. Um dos reflexos está um passo atrasado.', ops: [
    { curto: 'Não olhar', txt: 'Olhar para o chão e andar.', teste: { pericia: 'intuicao', cd: 13 } },
    { curto: 'Ler o reflexo', txt: 'Descobrir o que está atrasando.', teste: { pericia: 'arcanismo', cd: 14 } }], ok: '* O reflexo atrasado para, envergonhado, e some. Era só a floresta brincando. Ou não.', falha: '* Vocês andam meia hora em círculo atrás do reflexo errado. Os pés reclamam.', volta: 'Seguir o riacho até o vidro acabar.' }
});
TRECHO7.vidro = { st: () => rota6(VIDRO17), nos: { a2: 'espinhoVidro', c1: 'reflexos', e1: 'espinhoVidro', g1: 'reflexos' } };
{ const _lrV = lutaRota6; lutaRota6 = async function (R, cfg) {
  if (R && R.key === 'vidro') {
    if (cfg && cfg.duo17) cfg = Object.assign({}, cfg, { party: duoParty17() });
    (async () => { for (let i = 0; i < 200 && !(AR && AR.tutVidro17); i++) await wait(2); if (AR && AR.tutVidro17) { AR.tutVidro17 = false; await wait(30); falaMoca6('O VIDRO: os de capa cinza ficam OCULTOS e levam metade do dano. Perto de uma árvore LIMPA, o reflexo mostra eles. Luz, Canto e Âmbar limpam o vidro. Brasa RACHA.', 'vid17', 9999); falaArena('Capa cinza no vidro: OCULTO.'); } })();
  }
  return _lrV.call(this, R, cfg); }; }

// ---------- a viagem e a Orla (o casal briga) ----------
async function viagemVidro17() {
  cena3(t => { ceu3(t, 'tarde'); const hz = 128; for (let i = 0; i < 8; i++) { const mx = ((i * 90 - t * 0.5) % (W + 120)) - 60; bx.fillStyle = i % 2 ? '#2a5a3a' : '#3a6a40'; bx.beginPath(); bx.ellipse(mx, hz, 30, 40, 0, 0, 7); bx.fill(); }
    bx.fillStyle = '#6a6a5a'; bx.fillRect(0, 150, W, 30); bx.fillStyle = '#8a8478'; bx.fillRect(0, 160, W, 22); bx.fillStyle = '#3a4a2a'; bx.fillRect(0, 182, W, H);
    const x = W / 2 - 72, c = onibusArt5(false, 0); bx.drawImage(c, Math.round(x), 172 - c.height + (Math.floor(t / 6) % 2)); }, []); await fadeIn(16);
  await say('* O 31 desce para o sudoeste por estradas cada vez mais estreitas. O Tiago dirige do banco do lado, como sempre. A Rita conta as horas de viagem nos dedos e erra de propósito para irritar a moça de âmbar.');
  await say('[Onze. São onze horas, Rita. Você disse nove três vezes.]', 'sis');
  await say('* No quarto dia, as árvores da beira da estrada começam a ter um brilho estranho nas folhas. No quinto, as folhas são de VIDRO. A estrada termina numa fileira de troncos transparentes tão juntos que nem a luz passa direito.');
  await fadeOut(16);
}
async function orla17() {
  const guarda = atorHum17('guardaElfo', 210, 186), quem = () => [atorEu(100, 184), atorLume3(134, 180), atorSp('rita', 66, 182), atorSp('tiago', 40, 182), guarda];
  cena3(t => bgVidro17(t, 'orla'), quem()); await fadeIn(16);
  await say('* A ORLA da Floresta de Vidro. De um lado, árvores de folha. Do outro, árvores de cristal, foscas como vidro bafejado. No meio, um elfo alto de lança de vidro, parado como se fizesse parte da cerca.');
  await say('Baú do Vão. A Copa sabe que vocês vêm. A Copa agradece. — A chama fica.', 'guardaE17');
  await say('...Como é que é?', 'lume');
  await say('Nenhuma chama entra na Floresta de Vidro. Há trezentos anos alguém entrou com uma tocha e um pomar inteiro virou areia derretida. Lei é lei. A chama fica.', 'guardaE17');
  await say('Eu não sou uma "chama". Eu sou uma PESSOA que, por acaso, é feita de fogo. Tem diferença.', 'lume');
  await say('Para o vidro, não tem.', 'guardaE17');
  await say('* A Lume olha para o baú. Esperando. O baú abre a boca para dizer alguma coisa sobre os votos, sobre a missão, sobre ser só por uns dias.');
  const r = await escolhaD20('* O guarda não se mexe. A Lume ainda está esperando.', [
    { curto: '"A gente precisa do voto."', txt: '"Lume... a gente precisa desse voto. É só por uns dias."' },
    { curto: 'Brigar com o guarda', txt: '"Então ninguém entra." (Fechar a tampa e virar as costas para a Orla.)' },
    { curto: 'Ficar quieto', txt: '(Não dizer nada. Olhar para ela.)' }], 'n');
  if (r.i === 0) {
    await say('* A cara da Lume muda. Não fica brava. Fica pequena, o que é pior.');
    await say('"É só por uns dias." — Sabe quantas vezes eu ouvi isso, presa numa lâmpada? "Fica aí, é só por uns dias." — Tudo bem. Vai buscar o seu voto.', 'lume');
  } else if (r.i === 1) {
    await say('* A Lume segura a tampa antes de ela fechar.');
    await say('Não. Não faz isso. Não vira as costas para um reino por minha causa, isso é... — Isso é bonito e é burro. Eu não quero ser o motivo de você perder uma cadeira.', 'lume');
    await say('E eu também não quero ficar do lado de fora. — Pronto. Falei as duas coisas. Elas não cabem juntas.', 'lume');
  } else {
    await say('* O silêncio dura demais. A Lume entende o silêncio do jeito errado. Silêncio é sempre entendido do jeito errado.');
    await say('...Tá. Entendi. — Eu espero no ônibus.', 'lume');
  }
  cena3(t => bgVidro17(t, 'orla'), [atorEu(100, 184), atorSp('rita', 66, 182), atorSp('tiago', 40, 182), guarda]);
  await say('* Ela vai até o 31 e senta no degrau da porta, de costas. A chama dela está baixa. A Rita cruza os braços e olha para o baú como quem diz "e aí, gênio?".');
  await say('Vai lá. — Eu seguro o elfo. Conversando. Eu sei conversar.', 'rita');
  await say('Ela não sabe conversar.', 'tiago');
  await say('Eu sei SEGURAR. — Vai.', 'rita');
  cena3(t => { bgVidro17(t, 'orla'); bx.fillStyle = 'rgba(30,20,10,0.25)'; bx.fillRect(0, 0, W, H); }, [atorEu(118, 184), atorLume3(150, 182, 'frente')]); await fadeIn(10);
  await say('* No degrau do ônibus, a Lume encolhe os joelhos. O baú encosta do lado dela. Por um tempo, só o barulho do vidro tilintando com o vento.');
  await say('Eu sei que é importante. Eu sei. — É que toda vez que alguém diz "a chama fica"... eu fico. Eu passei tempo demais ficando.', 'lume');
  await say('* E aí o baú tem uma ideia. Uma ideia ruim, provavelmente. Ele abre a tampa. Lá dentro, o escuro morno de sempre, as letras subindo devagar.');
  await say('Vem comigo. Do único jeito que ninguém vai poder dizer que você ficou.', 'me');
  await say('...', 'lume');
  await say('Você está me pedindo para MORAR NA SUA TAMPA?', 'lume');
  await say('Por uns dias. — O que está guardado não é digerido.', 'me');
  await say('[Com licença. Eu moro aqui. Há regras. Não mexam no índice. Não deitem em cima das lembranças. E a minha prateleira é a da esquerda.]', 'sis');
  await say('* A Lume olha para a tampa aberta. Depois para o baú. Depois ri, um riso molhado, de quem estava quase chorando e desistiu.');
  await say('Esse é o pedido mais esquisito que alguém já me fez. — Sim. Claro que sim, seu bobo.', 'lume');
  sfx('rune'); G.flags.lumeTampa17 = true; G.humano3 = false;
  cena3(t => bgVidro17(t, 'orla'), [atorEu(118, 184), brilhoTampa17(121, 168)]);
  await say('* Ela se encolhe, vira uma bolinha de luz do tamanho de uma vela, e entra. A tampa fecha. Pela fechadura sai um fiozinho de brilho âmbar.');
  await say('...Tem cheiro de você aqui dentro. — E tem uma voz me olhando feio.', 'lume');
  await say('[Eu não olho feio. Eu não tenho olhos. Eu tenho OPINIÕES.]', 'sis');
  cena3(t => bgVidro17(t, 'orla'), [atorEu(100, 184), brilhoTampa17(103, 168), atorSp('rita', 66, 182), atorSp('tiago', 40, 182), guarda]); await fadeIn(8);
  await say('* De volta à Orla, o guarda olha para o baú. Olha para o ônibus vazio. Olha de novo para o baú. A fechadura dá uma piscadinha âmbar.');
  await say('...A chama ficou?', 'guardaE17');
  await say('Ficou. Ficou muito. Ficou demais. Podemos passar?', 'rita');
  await say('* O elfo estreita os olhos. Depois dá um passo para o lado. "Baú não queima." Atrás dele, um elfo jovem, de arco no ombro, arregala os olhos para a fechadura e tapa a própria boca com as duas mãos.');
  await say('[LUME NA TAMPA: até ela poder sair, quem luta com você são a Rita e o Tiago. Ela ouve tudo. Ela comenta tudo. — Isso não é uma ameaça, é um aviso.]', 'sis');
  await fadeOut(14);
}
async function chegadaCopa17() {
  cena3(t => bgVidro17(t, 'fosca'), [atorEu(96, 184), brilhoTampa17(99, 168), atorSp('rita', 62, 182), atorSp('tiago', 36, 182), atorHum17('oriel', 176, 186), atorHum17('sael', 214, 186)]); await fadeIn(16);
  await say('* A COPA DE VIDRO: uma cidade construída entre as raízes e os galhos de árvores de cristal do tamanho de torres. Pontes de madeira clara. Casas com teto de prismas. Tudo devia brilhar. Tudo está fosco, cinza, apagado por dentro.');
  await say('Eu sou Oriel. Tecelã da Copa. Eu teço o canto do vidro: cada árvore tem uma nota, e a floresta inteira é uma música. — Era.', 'oriel17');
  await say('Faz um mês que o vidro fica fosco de dentro para fora. Faz um mês que a Sentinela subiu a Árvore-Mãe e não desceu. Ela errou uma flecha. Depois outra. Depois sete.', 'oriel17');
  await say('A Sentinela NUNCA erra, baú. Se a Sentinela erra, é o mundo que está torto.', 'oriel17');
  await say('* O elfo jovem do arco, que veio correndo atrás de vocês desde a Orla, não aguenta mais.');
  await say('É ELE! O baú do vale! Eu fui lá, Tecelã, eu fui no vale dele! Tem um moinho que pensa e uma casa que morde e uma moça de fogo que— hmf—', 'sael17');
  await say('* A Rita tapa a boca dele com a mão. Ele faz que sim com a cabeça, olhos enormes, olhando para a fechadura.', 'n');
  await say('Sael. O vigia que foi ao mundo de fora sem permissão e voltou contando histórias de "uma chama que não queima". — O Conselho o mandou guardar a Orla por cem anos. Ele acha que é pouco.', 'oriel17');
  await say('É pouco! Valeu a pena! — Desculpa. Eu falo alto quando eu tô certo.', 'sael17');
  await say('O Conselho quer ouvir você, baú, sobre o Sael e sobre a floresta. E o caminho para a Árvore-Mãe fica ao norte: o BOSQUE FOSCO. Ninguém que entrou voltou com vontade de contar.', 'oriel17');
  await say('[A COPA DE VIDRO: ande pela cidade. O CONSELHO (a casa grande) ouve você sobre o Sael. O caminho do NORTE leva ao Bosque Fosco: lá dentro a vida não enche. A fonte da praça cura.]', 'sis');
  await fadeOut(12);
}

// ---------- a Copa: o hub ----------
async function conselho17() {
  cena3(t => { bgVidro17(t, G.flags.c6Vidro ? 'limpa' : 'fosca'); bx.fillStyle = 'rgba(20,40,40,0.25)'; bx.fillRect(0, 0, W, H); }, [atorEu(90, 184), ...(G.flags.lumeTampa17 ? [brilhoTampa17(93, 168)] : [atorLume3(124, 180)]), atorHum17('oriel', 166, 186), atorHum17('elfo2', 198, 186), atorHum17('elfo3', 228, 186), atorHum17('sael', 46, 186)]); await fadeIn(12);
  if (G.flags.c6Sael17) { await say(G.flags.c6Vidro ? 'A Copa não esquece quem a limpou. Nem quem defendeu um dos nossos. — O Conselho está sempre aberto para você.' : 'O Conselho já ouviu você. Agora a floresta precisa que você ande, não que você fale.', 'oriel17'); await fadeOut(10); return; }
  await say('* O CONSELHO DA COPA: um salão de vidro fosco, cinco cadeiras de raiz, cinco elfos muito velhos. Oriel no meio. O Sael de pé, sozinho, no centro, de arco no chão.');
  await say('Sael da Orla foi ao mundo de fora sem a bênção. Ficou seis dias num vale de humanos. Voltou contando de uma chama que não queima, e trouxe uma semente de fogo de presente para a filha do ferreiro.', 'oriel17');
  await say('A semente não pegou! Era uma semente de PIMENTA! O seu Afonso me deu!', 'sael17');
  await say('A lei diz cem anos de Orla. — O baú esteve com ele. O que o baú diz?', 'oriel17');
  const r = await escolhaD20('* Cinco pares de olhos de vidro em cima de você. O Sael segura a respiração.', [
    { curto: 'Defender o Sael', txt: '"Ele foi ver com os próprios olhos o que vocês só conhecem de boato. Isso é coragem, não crime."', teste: { pericia: 'persuasao', cd: 13 } },
    { curto: 'Convidar para o vale', txt: '"Se a floresta não quer ele, o vale quer. A porta está aberta."' },
    { curto: 'Respeitar a lei', txt: '"A floresta é de vocês. A lei também. Eu não vim mudar a lei de ninguém."' }], 'n');
  if (r.i === 0 && r.r && r.r.ok) {
    G.flags.c6Sael17 = 'livre'; mudaRel6({ vidro: 1 });
    await say('* Os cinco anciãos se olham. Muito tempo. Elfo decide devagar. Por fim, a Tecelã bate o cajado de vidro no chão: uma nota limpa, a primeira que vocês ouvem na Copa.');
    await say('Cem anos viram... um. Um ano de Orla, para lembrar que a bênção existe. — E depois, Sael, você vai contar a história do baú no Conselho. Inteira. Com permissão.', 'oriel17');
    await say('UM ANO! — Eu posso ficar um ano! Eu fico um ano de cabeça para baixo! Obrigado, baú!', 'sael17');
  } else if (r.i === 0) {
    G.flags.c6Sael17 = 'ficou';
    await say('* As palavras saem tortas. Um ancião boceja. Outro anota alguma coisa e risca. A Tecelã suspira.');
    await say('Bonito. Mas a lei não muda por bonito. — Cem anos, Sael. Sinto muito.', 'oriel17');
    await say('...Tudo bem. Eu conto as árvores da Orla. São quatro mil cento e doze. Eu sei de cor.', 'sael17');
  } else if (r.i === 1) {
    G.flags.c6Sael17 = 'vale'; mudaRel6({ vidro: -1 });
    await say('* Silêncio de vidro. Um dos anciãos se levanta, ofendido. A Tecelã levanta a mão e ele senta de novo.');
    await say('Você está oferecendo a um elfo da Copa uma casa FORA da floresta. — Ninguém fez isso em mil anos.', 'oriel17');
    await say('Eu aceito. — Desculpa, Tecelã. Eu aceito. Eu volto para visitar. Eu juro pelo vidro.', 'sael17');
    await say('...Então vá com a bênção, que pelo menos isso a gente ainda dá. — O Conselho não vai esquecer, baú. Nem para o bem, nem para o mal.', 'oriel17');
  } else {
    G.flags.c6Sael17 = 'ficou'; mudaRel6({ vidro: 1 });
    await say('* A Tecelã inclina a cabeça, surpresa. Os anciãos murmuram. "Um forasteiro que respeita a lei." "Isso é raro." "Isso é RARÍSSIMO."');
    await say('Obrigada, baú. — Cem anos, Sael. Mas a Copa vai lembrar que o baú não passou por cima da gente.', 'oriel17');
    await say('* O Sael pega o arco do chão, faz uma reverência pequena e sai. Na porta, ele pisca para você. Ele não parece tão triste quanto devia.');
  }
  await say('[MISSÃO DO SAEL: resolvida (' + ({ livre: 'um ano de Orla, depois livre', vale: 'ele vai para o vale', ficou: 'cem anos de Orla' })[G.flags.c6Sael17] + '). — A floresta lembra das escolhas. Eu também.]', 'sis');
  salvar3(); await fadeOut(10);
}
async function copa17() {
  for (;;) {
    const rel = (G.flags.rel6 && G.flags.rel6.vidro) || 0, f = 1 - rel * 0.1, pr = { frasco: Math.round(56 * f), tinta: Math.round(40 * f) };
    const ops = [];
    ops.push(G.flags.c6Vidro ? { k: 'rota', label: 'O Bosque Fosco', d: 'O bosque agora canta. Não há mais nada lá para você.', disabled: true } : { k: 'rota', label: 'Entrar no Bosque Fosco', d: 'Ao norte, até a Árvore-Mãe. Lá dentro a vida não enche; os acampamentos curam um pouco.' });
    ops.push({ k: 'conselho', label: 'O Conselho da Copa', d: G.flags.c6Sael17 ? 'Oriel e os anciãos.' : 'O Conselho quer ouvir você sobre o Sael. (MISSÃO)' });
    ops.push({ k: 'sael', label: 'Sael, o vigia', d: 'O elfo que foi ao vale.' });
    ops.push({ k: 'mercado', label: 'Mercado de Orvalho', d: 'Orvalho de vidro (frasco) ' + pr.frasco + 'c, Tinta de seiva ' + pr.tinta + 'c.' });
    ops.push({ k: 'fonte', label: 'A fonte de vidro', d: G.flags.c6Vidro ? 'A água canta. O grupo cura tudo.' : 'A água ainda é boa, mesmo fosca. O grupo cura tudo.' });
    ops.push({ k: 'clareira', label: 'A clareira do leste', d: G.flags.c6Espelho17 ? 'A moldura vazia. Ninguém mexeu.' : 'O lugar que o mapa não desenha.', disabled: !G.flags.c6Vidro && !G.flags.c6EspTent17 });
    ops.push({ k: 'equip', label: 'Grupo e equipamento', d: 'Trocar o equipamento.' });
    ops.push({ k: 'volta', label: 'Voltar pelo Vão', d: G.flags.c6Vidro ? '' : 'Voltar para o vale (dá para voltar à Copa depois pelo Vão).' });
    const i = await list({ x: -OXW() + Math.max(6, W - 190), y: 50, w: 180, title: 'Floresta de Vidro · A Copa', items: ops, desc: n => ops[n] && ops[n].d, descY: 200 });
    const k = i < 0 ? 'volta' : ops[i].k; if (k === 'volta') break;
    if (k === 'rota') { const ok = await correRota6(VIDRO17); if (ok && !G.flags.c6Vidro) await finalVidro17(); return 'saiu'; }
    if (k === 'conselho') await conselho17();
    if (k === 'sael') await falaSael17();
    if (k === 'equip') await telaEquip3();
    if (k === 'mercado') { const it = await list({ x: -OXW() + Math.max(6, W - 190), y: 60, w: 180, title: 'Mercado de Orvalho', items: [{ label: 'Orvalho de vidro (frasco)', right: pr.frasco + 'c' }, { label: 'Tinta de seiva', right: pr.tinta + 'c' }, { label: 'Nada' }] });
      const custo = [pr.frasco, pr.tinta][it]; if (custo == null) continue; if ((G.cobres3 || 0) < custo) { await say('* Falta cobre. A vendedora sorri com pena. Elfo tem pena devagar.'); continue; }
      G.cobres3 -= custo; itens3()[it === 0 ? 'frasco' : 'tinta'] = (itens3()[it === 0 ? 'frasco' : 'tinta'] || 0) + 1; sfx('item'); await say('* Embrulhado em folha de vidro.'); }
    if (k === 'fonte') { for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; } sfx('heal'); await say(G.flags.c6Vidro ? '* A fonte canta uma nota limpa enquanto vocês bebem. Todo mundo cura tudo. A Lume molha os dedos e a água ferve um pouquinho. Ninguém briga com ela.' : '* A água é fria e um pouco amarga, como vidro molhado. Todo mundo cura tudo.'); }
    if (k === 'clareira') await clareiraLeste17();
  }
  return 'saiu';
}
async function falaSael17() {
  cena3(t => bgVidro17(t, G.flags.c6Vidro ? 'limpa' : 'orla'), [atorEu(100, 184), ...(G.flags.lumeTampa17 ? [brilhoTampa17(103, 168)] : [atorLume3(134, 180)]), atorHum17('sael', 190, 186)]); await fadeIn(10);
  const n = (G.flags.saelF17 = (G.flags.saelF17 || 0) + 1);
  if (!G.flags.c6Sael17) await say(['Eu vi. Eu vi ela entrar na tampa. Eu não conto. Eu juro pelo vidro. — Mas é a coisa mais romântica que eu já vi na vida e eu tenho trezentos anos.', 'O Conselho vai te chamar. Fala bonito. Ou fala verdadeiro. A Tecelã gosta mais do verdadeiro, mas os outros quatro gostam do bonito.', 'No vale eu comi um pastel de saudade. Eu penso nele até hoje.'][n % 3], 'sael17');
  else if (G.flags.lumeTampa17) await say(['Oi, moça da tampa! — ...Ela respondeu? Eu ouvi um "oi". Eu ouvi!', 'Se precisar de alguém para olhar a Orla enquanto vocês salvam a floresta: sou eu. Literalmente. É o meu castigo.'][n % 2], 'sael17');
  else await say(['A floresta toda está falando da moça de fogo. Os velhos estão bravos. As crianças fizeram uma música. A música é melhor.', 'Eu sempre soube. Desde o vale. Uma chama que não queima. Eu falei, ninguém acreditou. Agora acreditam.'][n % 2], 'sael17');
  if (G.flags.lumeTampa17 && n === 2) await say('Oi, Sael. — Eu também vi você me vendo. Obrigada por não contar.', 'lume');
  await fadeOut(8);
}

// ---------- os eventos da rota ----------
async function eventoLenhadores17() {
  const L = (G.flags.lumeTampa17 ? [brilhoTampa17(103, 168)] : [atorLume3(134, 180)]);
  cena3(t => bgVidro17(t, 'fosca'), [atorEu(100, 184), ...L, atorSp('rita', 66, 182), { x: 196, y: 188, img: () => grande5(pessoa5({ k: 'bra17', pele: '#c8906a', cab: '#5a3a22', corte: 'curto', roupa: '#6a4a2a', barba: 'curta', ferramenta: 'cajado' }, 0, 'f', '')) }, { x: 228, y: 188, img: t => grande5(pessoa5({ k: 'len17', pele: '#a8704a', cab: '#2a1a14', corte: 'curto', roupa: '#5a5a3a' }, Math.floor(t / 20), 'l', 'martelar')) }]); await fadeIn(12);
  await say('* Num trecho de árvores foscas, três homens de Auren serram um tronco de vidro com um serrote de dentes de diamante. O vidro grita baixinho a cada puxada. Um quarto homem, de chapéu, anota num caderno.');
  await say('Ô! — Calma, calma. A gente é trabalhador. Bráulio, lenhador. De Auren. Com licença da Guilda.', 'lenhador17');
  await say('Vidro de árvore vale ouro lá em cima. A Guilda compra tudo: as lanternas novas do Palácio são de vidro élfico, sabia? Mais limpo. Brilha mais. — E fosco assim, ninguém aqui dentro quer mesmo.', 'lenhador17');
  await say('[As lanternas do Palácio. De vidro desta floresta. — Eu não vou concluir nada. Eu vou só anotar com letra grande.]', 'sis');
  const r = await escolhaD20('* O serrote para no meio do tronco. O vidro continua gemendo.', [
    { curto: 'Entregar aos elfos', txt: '"Larguem o serrote. Vocês vão explicar isso para o Conselho da Copa."' },
    { curto: 'Deixar ir', txt: '"Vão embora. Agora. E não voltem."' },
    { curto: 'Fazer replantar', txt: '"Vocês vão colar esse tronco e plantar dez no lugar. Eu ensino como."', teste: { pericia: 'persuasao', cd: 13 } }], 'n');
  if (r.i === 0) {
    G.flags.c6Lenha17 = 'entregou'; mudaRel6({ vidro: 1, auren: -1 });
    await say('* O Bráulio olha para a tampa, para a lança da Rita, e solta o serrote. Os outros também.');
    await say('...Tá. Tá bom. — Mas fica sabendo: quem paga a gente é um homem de capa cinza, na estrada. Moeda nova da Coroa. A gente nem sabe o nome dele.', 'lenhador17');
    await say('* Duas sentinelas élficas aparecem do nada, como se estivessem esperando. Levam os quatro. Uma delas toca a sua tampa com dois dedos, em agradecimento.');
  } else if (r.i === 1) {
    G.flags.c6Lenha17 = 'soltou'; mudaRel6({ vidro: -1 });
    await say('* Eles não esperam a segunda vez. Saem correndo, deixando o serrote. O Bráulio volta, pega o serrote, e enfia um saquinho de cobres na sua frente.');
    await say('Pelo silêncio. — E... quem paga a gente é um de capa cinza, na estrada. Só para você saber de quem ter medo.', 'lenhador17');
    G.cobres3 = (G.cobres3 || 0) + 80; sfx('item');
    await say('[+80 cobres. — Silêncio comprado. Eu anotei o preço. E anotei que a floresta viu.]', 'sis');
  } else if (r.r && r.r.ok) {
    G.flags.c6Lenha17 = 'plantou'; mudaRel6({ vidro: 1 });
    await say('* O baú mostra: a resina do próprio tronco, esquentada (a fechadura dá uma piscadinha âmbar e a resina amolece na hora), cola o vidro de volta. Os quatro homens trabalham a tarde inteira.');
    await say('* No fim, o tronco está colado, com uma cicatriz brilhante. E dez mudinhas de vidro, do tamanho de um dedo, plantadas em volta. O Bráulio olha para elas como quem olha para filho.');
    await say('Eu nunca plantei nada na vida. Só cortei. — Pega. É a semente que sobrou. Dizem que nasce até em pedra. — E, baú: quem paga a gente é um de capa cinza. Na estrada. Toma cuidado.', 'lenhador17');
    darEquip3('sementeVidro17'); sfx('item'); await say('[GANHOU: SEMENTE DE VIDRO (+8 RESIST, +60 PV). — E a floresta ganhou dez árvores. Ela não esquece.]', 'sis');
  } else {
    G.flags.c6Lenha17 = 'fugiu'; mudaRel6({ vidro: -1 });
    await say('* "Replantar? Com que dinheiro?" Os quatro trocam um olhar e correm para dentro do bosque, deixando o tronco meio serrado gemendo atrás.');
    await say('...Ótimo. Agora tem quatro lenhadores perdidos numa floresta que corta. — Eles vão sair. Mais magros.', 'rita');
  }
  await say('[MISSÃO DOS LENHADORES: resolvida. — E uma pista: quem paga é uma capa cinza. Sempre uma capa cinza.]', 'sis');
  await fadeOut(10);
}
EQ3.sementeVidro17 = { nm: 'Semente de Vidro', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mdef: 8, mhp: 60 }, fx: [], d: 'Uma semente transparente que um lenhador nunca plantou. Dizem que nasce até em pedra. +8 RESIST, +60 PV.' };
EQ3.cacoEspelho17 = { nm: 'Caco da Moldura', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mag: 10, mdef: 10, spd: 1 }, fx: [], d: 'Uma lasca de vidro que caiu de uma moldura vazia. Às vezes, nela, o seu reflexo demora meio segundo. +10 MAG, +10 RESIST, +1 VEL.' };
EQ3.flechaErrou17 = { nm: 'A Flecha Que Errou', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { atk: 14, spd: 1, mdef: 6 }, fx: [], d: 'A primeira flecha "errada" da Sentinela em mil anos. Ela não errou: pregou uma capa cinza no vidro. +14 ATQ, +1 VEL, +6 RESIST.' };
async function antesBatedores17() {
  cena3(t => bgVidro17(t, 'fosca'), [atorEu(100, 184), ...(G.flags.lumeTampa17 ? [brilhoTampa17(103, 168)] : [atorLume3(134, 180)]), atorSp('rita', 66, 182), atorSp('tiago', 40, 182), { x: 200, y: 190, img: t => escribaArt17(Math.floor(t / 20), '') }]); await fadeIn(10);
  await say('* Entre as árvores foscas, um rapaz de túnica azul com barra dourada lê em voz alta de um livro aberto. Cada palavra que ele lê, uma árvore em volta fica um pouco mais cinza.');
  await say('"...item quatrocentos e doze: árvore de vidro, luz média, ENCAMINHAR." — Ah. É você. O item um.', 'n');
  await say('[Um ESCRIBA. Ele escreve páginas como você: sigilo e sinais. — Ele vai abrir um anel no chão. Quando o anel fechar, a página cai. Pare a mão dele antes.]', 'sis');
  await say('* Atrás dele, duas silhuetas de capa cinza aparecem e desaparecem no vidro, como reflexos que esqueceram de seguir alguém.');
  await fadeOut(8);
}
async function tesouroFonte17() {
  cena3(t => bgVidro17(t, 'fosca'), [atorEu(100, 184), ...(G.flags.lumeTampa17 ? [brilhoTampa17(103, 168)] : [atorLume3(134, 180)]), atorSp('rita', 66, 182)]); await fadeIn(10);
  await say('* Uma fonte de vidro no meio do bosque. A água cai em notas, como um xilofone, mas todas as notas estão meio tom abaixo. Desafinada.');
  if (G.flags.lumeTampa17) { await say('* De dentro da tampa, a Lume cantarola. Só um pedaço da canção da Dona Badalada, baixinho. A fonte, por um instante, acerta a nota. Depois desafina de novo, como quem se lembra que está triste.'); await say('...Ela gostou. — Não conta para os elfos que a chama cantou para a fonte deles.', 'lume'); }
  else { await say('* A Lume põe a mão na água e cantarola. A fonte acerta a nota, e continua acertando. Uma árvore do lado clareia um pouquinho.'); }
  await say('* No fundo da bacia, coisas que viajantes jogaram por mil anos: moedas, botões, uma chave sem porta. E 2 frascos lacrados com cera élfica, e um vidrinho de tinta azul.');
  itens3().frasco = (itens3().frasco || 0) + 2; itens3().tinta = (itens3().tinta || 0) + 1; sfx('item');
  await say('[+2 frascos, +1 tinta. — A chave sem porta eu guardei. Não pergunte por quê. Um dia alguém pergunta por ela.]', 'sis');
  await fadeOut(8);
}
async function acampamento17() {
  const L = !G.flags.lumeTampa17;
  cena3(t => bgVidro17(t, 'noite'), [atorEu(110, 184), atorSp('rita', 60, 186), atorSp('tiago', 30, 186), ...(L ? [atorLume3(146, 182)] : [brilhoTampa17(113, 168)])]); await fadeIn(16);
  if (!G.flags.acamp17) {
    G.flags.acamp17 = true;
    await say('* De noite, numa clareira redonda, o grupo acampa. Fogueira não pode. A Rita reclama do frio. O Tiago entalha um pedaço de madeira que trouxe da Orla, de língua para fora, concentrado.');
    await say('O que é isso?', 'rita');
    await say('Um ônibus. — Pequeno. Para pendurar no retrovisor do 31. Ele merece um chaveiro.', 'tiago');
    await say('...Isso é a coisa mais bonita e mais triste que eu já ouvi. Me dá aqui, a roda está torta.', 'rita');
    await say('* Os dois brigam pela madeira por meia hora e dormem encostados um no outro sem perceber. O baú fica acordado, de frente para o escuro de vidro.');
    await say('...Ei. — Eles dormiram? Eles dormiram. Me deixa sair. Só um pouquinho. Ninguém está olhando.', 'lume');
    await say('[A Copa tem vigias. Eu estou olhando. Tecnicamente.]', 'sis');
    await say('Você não conta.', 'lume');
    await say('[...Eu nunca conto. É o meu defeito mais grave.]', 'sis');
    sfx('rune'); cena3(t => bgVidro17(t, 'noite'), [atorEu(118, 184), atorLume3(118, 158, 'frente'), atorSp('rita', 54, 186), atorSp('tiago', 26, 186)]);
    await say('* A tampa abre. A Lume sai espreguiçando, como quem acorda num quarto apertado, e senta EM CIMA da tampa, de pernas cruzadas. A luz dela bate nas árvores em volta.');
    await say('* E as árvores, foscas, CLAREIAM. Não pegam fogo. Não derretem. Ficam limpas, transparentes, e cantam uma nota baixinha, como quem boceja.');
    await say('...Olha. Olha o que eu fiz. — Não queimou. Eu não queimei nada.', 'lume');
    await say('* Ela fica olhando as árvores por um tempo. Depois deita de costas na tampa, olhando o céu pelos galhos de vidro.');
    await say('Quando isso acabar... a cadeira, as cartas, as capas cinzas, tudo... — Eu quero uma casa. Com janela para o vale. Uma mesa. E você de mesa de cabeceira.', 'lume');
    await say('Mesa de cabeceira?', 'me');
    await say('Você guarda os meus livros. Eu acendo a sua tampa para você ler à noite. É um acordo justo. — Eu pensei muito nisso. Lá dentro tem tempo de pensar.', 'lume');
    await say('* Silêncio. Depois, mais baixo:');
    await say('A Rita disse que tudo de bonito, este ano, tem cara de último. — Promete que não é?', 'lume');
    const r = await escolhaD20('* A Lume vira de lado e encosta a testa na madeira da tampa.', [
      { curto: '"Prometo."', txt: '"Prometo."' },
      { curto: '"Se for, vai ser o melhor."', txt: '"Prometo que, se for o último, vai ser o melhor último que já existiu."' },
      { curto: '(Encostar nela)', txt: '(Não prometer. Esquentar a tampa até ela ficar morna embaixo dela.)' }], 'n');
    if (r.i === 0) { await say('Mentiroso. — Mas eu gostei. Promete de novo amanhã.', 'lume'); }
    else if (r.i === 1) { await say('* Ela ri com a cara na madeira, um riso abafado.'); await say('Isso não é promessa, é discurso. — Eu aceito discurso. Hoje eu aceito.', 'lume'); }
    else { await say('* A tampa esquenta devagar, como pedra no sol. A Lume fecha os olhos.'); await say('...Isso conta como promessa. Eu decidi que conta.', 'lume'); }
    await say('* Ela dorme ali mesmo, em cima. Lá pelas tantas, sonolenta, ela escorrega de volta para dentro da tampa, e o resto da noite um roncozinho sai pela fechadura, fino, como chaleira.');
    await say('[...Eu não ouvi nada da conversa. Eu não durmo, mas eu não ouvi nada. — O ronco, eu ouvi. Vai ficar registrado.]', 'sis');
    if (G.flags.lumeTampa17) await say('* De manhã, as árvores em volta da clareira estão limpas, cantando. Nas copas, alguém de arco no ombro olha para elas por muito tempo e vai embora correndo para a Copa.');
  } else await say('* A mesma clareira. As árvores que a Lume limpou continuam cantando baixinho. Todo mundo dorme melhor aqui.');
  await descansoRota6(VIDRO17); await fadeOut(12);
}
async function antesSemRef17() {
  cena3(t => bgVidro17(t, 'limpa'), [atorEu(100, 184), brilhoTampa17(103, 168), atorSp('rita', 66, 182), atorSp('tiago', 40, 182)]); await fadeIn(12);
  await say('* O LABIRINTO DE REFLEXOS: aqui as árvores não são foscas. São limpas demais. Paredes de vidro em todas as direções, e em cada uma, cem baús, cem Ritas, cem Tiagos.');
  await say('Eu odeio isso aqui. — Qual de vocês é a Rita de verdade? — Eu. Óbvio. Eu sou a de verdade.', 'rita');
  sfx('cancel'); shake(6);
  await say('* A Rita dá um passo para o lado de um reflexo, e o reflexo dá um passo para o lado DELA. O vidro fecha como uma porta. Ela está do outro lado, batendo com a lança, sem som. O Tiago corre para ela e o vidro fecha atrás dele também.');
  cena3(t => bgVidro17(t, 'limpa'), [atorEu(110, 184), brilhoTampa17(113, 168), { x: 206, y: 192, img: t => semReflexoArt17(Math.floor(t / 20), '') }]); await fadeIn(6);
  await say('* E de dentro do vidro sai um homem alto, de capa cinza. No lugar do rosto, uma máscara-espelho. Nela, você não aparece. Nada aparece.');
  await say('Ordem de cima. O baú. Sozinho. — Assim é mais fácil.', 'semRef17');
  await say('* A fechadura do baú acende, forte, como um olho abrindo.');
  await say('Ele disse SOZINHO?', 'lume');
  sfx('crit'); shake(10); G.flags.lumeTampa17 = false;
  cena3(t => bgVidro17(t, 'limpa'), [atorEu(100, 184), atorLume3(132, 180, 'frente'), { x: 206, y: 192, img: t => semReflexoArt17(Math.floor(t / 20), '') }]);
  await say('* A tampa ABRE sozinha. A Lume sai inteira, de uma vez, alta, a chama branca na ponta. As paredes de vidro em volta refletem a luz dela cem vezes.');
  await say('Ninguém chama ele de "sozinho" e sai andando. — Não enquanto eu for chama.', 'lume');
  await say('[DUPLA: você e a Lume. A luz dela LIMPA o vidro: perto de árvore limpa, ele aparece e leva o dano inteiro. Fiquem perto um do outro. — E... boa sorte. Aos dois.]', 'sis');
  await fadeOut(8);
}
async function depoisSemRef17() {
  G.flags.c6SemRef17 = true; G.flags.lumeTampa17 = false;
  cena3(t => bgVidro17(t, 'limpa'), [atorEu(100, 184), atorLume3(132, 180)]); await fadeIn(12);
  await say('* O homem sem reflexo cai. A capa se fecha sobre ele como uma porta, e quando a Lume puxa o pano, não tem ninguém. A máscara-espelho rola no chão e, por um instante, mostra o rosto da Lume. Depois racha.');
  await say('[Recolhido. Como os outros. — Ele disse "sozinho" como quem cumpre uma instrução. Alguém QUERIA você sozinho, longe.]', 'sis');
  sfx('crit'); shake(5);
  cena3(t => bgVidro17(t, 'limpa'), [atorEu(100, 184), atorLume3(132, 180), atorSp('rita', 66, 182), atorSp('tiago', 40, 182), atorHum17('sael', 190, 186), atorHum17('guardaElfo', 222, 186)]);
  await say('* As paredes de vidro racham de cima a baixo e caem como cortina. A Rita sai de lança erguida, o Tiago atrás. E, entre as árvores, aparecem elfos. Uma patrulha inteira. O Sael na frente, de boca aberta.');
  await say('Uma chama. — Na Floresta de Vidro.', 'guardaE17');
  await say('* A Lume dá um passo para a frente, ficando entre a patrulha e o baú. Ela não apaga.');
  await say('Pode me levar para o Conselho. Pode. — Mas olha as árvores primeiro.', 'lume');
  await say('* Os elfos olham. Em volta do labirinto, onde a Lume lutou, todas as árvores estão limpas. Transparentes. Cantando uma nota longa e afinada, como a floresta não cantava fazia um mês.');
  await say('...Ela não queimou. — Ela LIMPOU. Eu falei. Eu falei para todo mundo!', 'sael17');
  await say('* O guarda da patrulha fica muito tempo quieto. Elfo decide devagar.');
  await say('Isso é para o Conselho. E para a Sentinela. — Até lá, a chama anda. Sob a palavra do vigia da Orla.', 'guardaE17');
  await say('A minha palavra! Alguém confiou na minha palavra! — Tecelã nenhuma vai acreditar nisso.', 'sael17');
  cena3(t => bgVidro17(t, 'limpa'), [atorEu(110, 184), atorLume3(140, 180)]); await fadeIn(6);
  await say('* Quando a patrulha se afasta, a Lume se vira para o baú. A chama dela ainda está branca na ponta.');
  await say('Você saiu.', 'me');
  await say('Ele disse "sozinho". — Eu morei uns dias na sua tampa, eu sei o tamanho do escuro aí dentro. Ninguém te deixa sozinho nele. Nem você mesmo.', 'lume');
  await say('* Ela encosta a testa na tampa. A Rita, de longe, revira os olhos tão alto que dá para ouvir. O Tiago acha uma pedra muito interessante no chão.');
  await say('Ótimo. Agora ela vai ficar insuportável.', 'rita');
  await say('Eu acho bonito. — Desculpa. Eu acho bonito.', 'tiago');
  await say('[A LUME ESTÁ LIVRE: daqui para a frente ela luta, e a luz dela limpa o vidro em volta a cada rodada. — Eu vou sentir falta do roncozinho. Não contem para ela.]', 'sis');
  await fadeOut(10); salvar3();
}
async function eventoEspelho17() {
  cena3(t => bgVidro17(t, 'fosca'), [atorEu(100, 184), atorLume3(134, 180), atorSp('rita', 66, 182)]); await fadeIn(10);
  await say('* Um trecho do bosque onde o mapa da moça de âmbar fica em branco. Não tem nada. Só árvores. Mas toda vez que você olha direto, o canto do olho vê uma clareira.');
  const ops = [{ curto: 'Procurar com cuidado', txt: 'Andar devagar, olhando cada tronco.', teste: { pericia: 'percepcao', cd: 15 } }, { curto: 'Deixar a voz ler', txt: '(A moça de âmbar lê o que o mapa não desenha.)', teste: { pericia: 'arcanismo', cd: 14 } }];
  if (G.flags.olhado14) ops.push({ curto: 'Olhar de lado', txt: '(O Olhado vê o que se esconde: olhar sem olhar, como a Dona Zulmira ensinou.)' });
  ops.push({ curto: 'Deixar para lá', txt: 'Seguir em frente.' });
  const r = await escolhaD20('* A clareira some quando você olha. Aparece quando você não olha.', ops, 'n');
  const ok = (r.r && r.r.ok) || (G.flags.olhado14 && r.i === 2);
  if (!ok) { G.flags.c6EspTent17 = true; await say(r.i === ops.length - 1 ? '* Vocês seguem. Atrás, alguma coisa fica olhando vocês irem embora.' : '* Só árvores. Só árvores. A sensação de que alguma coisa olhou de volta e achou graça.'); await say('[Ela continua lá. Dá para voltar depois, pela Copa: a clareira do leste.]', 'sis'); await fadeOut(8); return; }
  await espelho17(); await fadeOut(8);
}
async function clareiraLeste17() {
  if (G.flags.c6Espelho17) { cena3(t => bgVidro17(t, 'limpa'), [atorEu(110, 184), ...(G.flags.lumeTampa17 ? [] : [atorLume3(144, 180)])]); await fadeIn(8); await say('* A moldura vazia continua no altar de vidro. Ninguém mexeu. Ninguém tem coragem. Quando você passa na frente, ela não mostra nada. Você fica aliviado e um pouco triste.'); await fadeOut(8); return; }
  cena3(t => bgVidro17(t, 'fosca'), [atorEu(110, 184)]); await fadeIn(8);
  const r = await escolhaD20('* A clareira do leste. O lugar que o mapa não desenha.', [{ curto: 'Procurar com cuidado', txt: 'Devagar, tronco por tronco.', teste: { pericia: 'percepcao', cd: 14 } }, { curto: 'Deixar a voz ler', txt: '(A moça de âmbar lê o que o mapa não desenha.)', teste: { pericia: 'arcanismo', cd: 13 } }, { curto: 'Voltar', txt: 'Outro dia.' }], 'n');
  if (r.r && r.r.ok) await espelho17(); else await say('* Só árvores. Mas desta vez você tem certeza: alguma coisa ali dentro sabe o seu nome.');
  await fadeOut(8);
}
async function espelho17() {
  G.flags.c6Espelho17 = true;
  cena3(t => { bgVidro17(t, 'limpa'); bx.fillStyle = 'rgba(20,30,40,0.35)'; bx.fillRect(0, 0, W, H); const cx = W / 2 + 40, y = 96; bx.fillStyle = '#9aa4b0'; bx.fillRect(cx - 18, y + 52, 36, 10); bx.fillStyle = '#c8d0dc'; bx.fillRect(cx - 16, y - 6, 32, 58); bx.fillStyle = '#5a6470'; bx.fillRect(cx - 12, y - 2, 24, 50); bx.fillStyle = '#7a8a98'; bx.fillRect(cx - 12, y - 2, 24, 2); for (let i = 0; i < 6; i++) { bx.fillStyle = '#e0e8f0'; bx.fillRect(cx - 18 + (i % 2) * 34, y + i * 9, 2, 4); }
    if (t > 60 && t < 200) { const a = Math.min(1, (t - 60) / 40) * (t > 160 ? Math.max(0, (200 - t) / 40) : 1); bx.globalAlpha = a * 0.85; bx.fillStyle = '#d8b8a0'; bx.beginPath(); bx.ellipse(cx, y + 18, 7, 9, 0, 0, 7); bx.fill(); bx.fillStyle = '#2a2a30'; bx.fillRect(cx - 7, y + 8, 14, 5); bx.fillStyle = '#3a4a6a'; bx.fillRect(cx - 10, y + 28, 20, 18); bx.fillStyle = '#5a4a3a'; bx.fillRect(cx + 6, y + 30, 4, 12); bx.globalAlpha = 1; } },
    [atorEu(110, 184), ...(G.flags.lumeTampa17 ? [] : [atorLume3(80, 180)])]); await fadeIn(14);
  await say('* A clareira aparece de uma vez, como quem desiste de se esconder. No meio, um altar de vidro velho. Em cima, de pé, uma MOLDURA de prata, grande, trabalhada. Vazia. Sem vidro, sem espelho, sem nada.');
  await say('* Na base, uma inscrição numa língua que nem os elfos usam mais. A voz de âmbar lê devagar:');
  await say('[...AQUI DORMIU O ROSTO DE TRÊS REIS. QUE NINGUÉM O ACORDE.]', 'sis');
  await say('[Três reinos coroaram o rei errado, uma vez. Há um nome para isso nos livros velhos: a Guerra dos Reis Repetidos. — Alguma coisa morou nessa moldura. Saiu. Ou foi levada. Ninguém lembra. Só a moldura lembra.]', 'sis');
  await say('* O baú chega perto. E a moldura vazia, por um segundo, MOSTRA alguém: um rapaz de olheira funda, cabelo molhado de chuva, mochila nas costas, segurando a alça de um ônibus que não está ali.');
  await say('* Você não reconhece o rosto. Mas o rapaz te olha como quem reconhece você.');
  await say('[...Esse é você. De antes.]', 'sis');
  await say('[Molduras velhas guardam o que passa na frente delas. Essa aqui estava com fome de rosto. — Desculpa. Eu não sabia que ela ia mostrar.]', 'sis');
  if (!G.flags.lumeTampa17) { await say('* A Lume fica olhando a moldura muito tempo depois que o rosto some.'); await say('...Você era bonitinho. — Molhado. Cansado. Bonitinho. — Eu ia gostar de você de qualquer jeito, sabia?', 'lume'); }
  await say('* No chão, aos pés do altar, uma lasca de vidro antigo, que parece ter caído da moldura há muito tempo. Quando você a pega, o seu reflexo nela demora meio segundo para acompanhar.');
  darEquip3('cacoEspelho17'); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); sfx('item');
  await say('[GANHOU: CACO DA MOLDURA (+10 MAG, +10 RESIST, +1 VEL) e +1 Inspiração. — SEGREDO DA FLORESTA: a moldura vazia. Eu vou fingir que não fiquei com medo.]', 'sis');
  if (G.flags.c5Amp3) await say('* (No vale, dias depois, o ' + nomeHor7() + ' ouve essa história e derruba uma xícara pela primeira vez em trezentos anos. "Vazia, o senhor disse? ...Vazia." Ele não fala mais nada sobre isso.)');
}
async function antesCoro17() {
  cena3(t => bgVidro17(t, 'fosca'), [atorEu(100, 184), atorLume3(134, 180), atorSp('rita', 66, 182), { x: 196, y: 190, img: t => cantoraArt17(Math.floor(t / 22), '') }, { x: 230, y: 190, img: t => cantoraArt17(Math.floor(t / 22) + 1, '') }]); await fadeIn(10);
  await say('* Duas mulheres de hábito branco, com cajados que levam lanternas sem chama, cantam um hino lento. A cada verso, a luz das árvores em volta escorre pelo chão até as lanternas delas. As árvores ficam cinza. As lanternas ficam mais brancas.');
  await say('Elas estão BEBENDO a floresta! — Com música! Isso é nojento!', 'lume');
  await say('[CANTORAS DE LANTERNA: curam os delas e dão Grito. E o hino delas é preparado, com anel. — Elas primeiro. Sempre elas primeiro.]', 'sis');
  await fadeOut(8);
}
async function depoisFlechas17() {
  cena3(t => bgVidro17(t, 'fosca'), [atorEu(100, 184), atorLume3(134, 180), atorSp('rita', 66, 182), atorSp('tiago', 40, 182)]); await fadeIn(10);
  await say('* Depois da luta, vocês olham direito para as flechas cravadas nos troncos. Flechas de vidro, finíssimas, todas na altura do peito de um homem.');
  await say('* E em cada uma, presa na ponta contra o tronco, um retalho de pano CINZA. Pano que não reflete luz nenhuma.');
  await say('Isso não é flecha perdida. — Isso é flecha que acertou alguém que a gente não vê.', 'rita');
  await say('[...Sete flechas. Sete retalhos. A Sentinela não errou nenhuma. — Ela estava atirando em capas cinzas escondidas no vidro.]', 'sis');
  itens3().frasco = (itens3().frasco || 0) + 1; itens3().pluma = (itens3().pluma || 0) + 1; sfx('item');
  await say('* Entre as raízes, uma bolsa de couro de batedor: 1 frasco e 1 pena dourada.');
  await fadeOut(8);
}
async function eventoPresos17() {
  cena3(t => bgVidro17(t, 'fosca'), [atorEu(100, 184), atorLume3(134, 180), atorSp('rita', 66, 182)]); await fadeIn(10);
  await say('* Dentro dos troncos foscos, sombras paradas. Quando a luz bate de lado, dá para ver: são elfos. De pé, no meio do passo, dentro do vidro. Uma mulher com um cesto. Um velho de cajado. Uma criança.');
  await say('[O vidro ficou fosco em volta deles. Eles estão... vivos. Muito devagar. O que tirou a luz da árvore tirou o tempo deles junto.]', 'sis');
  const r = await escolhaD20('* A criança dentro do vidro tem os olhos abertos.', [
    { curto: 'A Lume encosta', txt: 'A Lume põe as duas mãos no tronco e dá toda a luz que tem.' },
    { curto: 'Abrir com o Vão', txt: 'Dobrar o espaço em volta do vidro, sem quebrar.', teste: { pericia: 'arcanismo', cd: 14, so: ['bau'] } },
    { curto: 'Marcar e seguir', txt: 'Marcar as árvores para a Tecelã e seguir em frente.' }], 'n');
  if (r.i === 0) { const S = rota6(VIDRO17), lu = G.grupo3.find(m => m.id === 'lume'); if (lu) S.pv.lume = Math.max(1, (S.pv.lume != null ? S.pv.lume : lu.mhp) - Math.round(lu.mhp * 0.25));
    await say('* A Lume encosta as mãos e a luz dela entra no vidro como água em terra seca. As três árvores clareiam. Os elfos lá dentro piscam, tropeçam para fora, caem sentados no capim, tossindo. A criança agarra a perna da Lume e não solta.');
    await say('...Tudo bem. Tudo bem. Você está aqui fora. — Eu sei como é ficar preso numa coisa transparente. Eu sei.', 'lume');
    await say('* A Lume fica pálida. A chama dela demora para voltar ao tamanho normal. (A Lume perde 25% da vida nesta rota.)'); mudaRel6({ vidro: 1 }); G.flags.c6Presos17 = 'lume'; }
  else if (r.r && r.r.ok) { await say('* O Vão dobra em volta do vidro como mão em volta de ovo. O tronco não racha: ele se ABRE, devagar, e devolve os três elfos para fora, tontos e inteiros.'); await say('[Feito. Sem cacos. — Isso foi delicado. Eu fiquei impressionada. Não vou dizer isso de novo.]', 'sis'); mudaRel6({ vidro: 1 }); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); G.flags.c6Presos17 = 'vao'; }
  else if (r.i === 1) { await say('* O Vão escorrega. Um tronco racha em cima. A criança lá dentro continua de olhos abertos. Vocês marcam a árvore com uma fita e prometem voltar. Prometer dói.'); G.flags.c6Presos17 = 'marcou'; }
  else { await say('* Vocês amarram fitas nos três troncos. A Tecelã vai saber. Prometer dói, mas às vezes é o que dá.'); G.flags.c6Presos17 = 'marcou'; }
  await fadeOut(8);
}
async function antesCandida17() {
  cena3(t => bgVidro17(t, 'fosca'), [atorEu(96, 184), atorLume3(128, 180), atorSp('rita', 62, 182), atorSp('tiago', 36, 182), { x: 196, y: 192, img: t => candidaArt17(Math.floor(t / 20), '') }, { x: 228, y: 190, img: t => escribaArt17(Math.floor(t / 20), '') }]); await fadeIn(12);
  await say('* No meio da floresta, um acampamento com a bandeira da Coroa. Tendas, mesas, escrivaninhas. Escribas de túnica azul escrevendo em rolos compridos. Num deles, em letra bonita: "INVENTÁRIO DA FLORESTA DE VIDRO. ÁRVORES: 4.112. LUZ EXTRAÍVEL: ..."');
  await say('* Na mesa maior, uma senhora de coque grisalho e óculos de leitura não levanta os olhos do papel. Ao lado dela, um livro do tamanho de uma porta flutua aberto.');
  await say('Cândida Vaz. Mestra-Escriba da Chancelaria. — Por ordem do Chanceler, esta floresta está sob INVENTÁRIO. Vocês estão atrapalhando a contagem.', 'candida17');
  await say('Vocês estão APAGANDO a floresta.', 'lume');
  await say('Estamos ENCAMINHANDO a luz dela para onde ela é útil. — Ah. E o item um. Que conveniente.', 'candida17');
  await say('* Ela vira uma página. No chão, em volta dela, um anel de runas acende, dourado. Ela levanta os olhos pela primeira vez, por cima dos óculos.');
  await say('Você não é o único que escreve, baú.', 'candida17');
  await say('[Ela escreve como você: sigilo e sinais, páginas inteiras. Os anéis dela são grandes e fecham devagar. QUEBRE o escudo dela antes que fechem. — E não deixe a cantora curar.]', 'sis');
  await fadeOut(10);
}
async function depoisCandida17() {
  G.flags.c6Candida17v = true;
  cena3(t => bgVidro17(t, 'fosca'), [atorEu(96, 184), atorLume3(128, 180), atorSp('rita', 62, 182), atorSp('tiago', 36, 182), { x: 200, y: 196, img: () => candidaArt17(0, 'hit') }]); await fadeIn(10);
  await say('* A Mestra-Escriba cai sentada na própria cadeira. O livro grande fecha sozinho com um baque. Ela tira os óculos, limpa na manga, e põe de volta, como se isso fosse resolver alguma coisa.');
  await say('Eu só ASSINO o que mandam, baú. Eu sou boa em assinar.', 'candida17');
  await say('Quem manda?', 'me');
  await say('O Chanceler. Está tudo assinado. Selado. Em três vias.', 'candida17');
  await say('E quem manda no Chanceler?', 'rita');
  await say('* A Cândida olha para o nordeste, por entre as árvores. Para onde fica Auren. E fecha a boca.');
  await say('...No alto do Palácio tem uma janela onde a luz nunca apaga. Ninguém que trabalha lá olha para ela. — Eu nunca olhei. Eu tenho quarenta anos de casa. Eu NUNCA olhei.', 'candida17');
  await say('* Na mesa dela, o rolo do inventário. A moça de âmbar lê por cima do seu ombro, e a voz dela muda.');
  await say('[...Primeira linha. "ITEM 1: O BAÚ DO VÃO. STATUS: LONGE DE CASA."]', 'sis');
  await say('* Ninguém fala nada por um tempo. A Lume segura a sua alça.');
  const r = await escolhaD20('* A Mestra-Escriba espera, de mãos cruzadas, como quem espera um carimbo.', [
    { curto: 'Entregar aos elfos', txt: '"Os elfos decidem o que fazer com quem contou as árvores deles."' },
    { curto: 'Soltar com um recado', txt: '"Volte. E diga ao Chanceler que o item um leu o inventário."' },
    { curto: 'Perguntar mais', txt: '"Longe de casa. Por quê?"', teste: { pericia: 'intimidacao', cd: 15 } }], 'n');
  if (r.i === 0) { G.flags.c6Candida17 = 'elfos'; mudaRel6({ vidro: 1 }); await say('* Ela entrega o próprio livro sem resistir. "Em três vias", ela murmura para os elfos que a levam. Ninguém ri.'); }
  else if (r.i === 1) { G.flags.c6Candida17 = 'recado'; mudaRel6({ auren: 1 }); await say('* Ela se levanta, ajeita a túnica, recolhe os óculos. "Recado recebido. Em uma via só." E vai embora, a pé, sem olhar para trás. Os escribas correm atrás dela, deixando tudo.'); }
  else if (r.r && r.r.ok) { G.flags.c6Candida17 = 'falou'; await say('* A tampa abre só um pouquinho. Os dentes aparecem. A Mestra-Escriba engole em seco.'); await say('...Porque é mais fácil mexer num vale quando o dono do vale está longe. — É só o que eu sei! Eu não li o resto da ordem, eu juro, eu só copiei!', 'candida17'); await say('[Mexer no vale. — Ela disse "mexer no vale".]', 'sis'); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); }
  else { G.flags.c6Candida17 = 'elfos'; await say('* Ela só repete "em três vias" até os elfos chegarem e a levarem. Você nunca vai saber se ela estava com medo ou se é sempre assim.'); }
  await fadeOut(10); salvar3();
}
async function descansoArvore17() {
  cena3(t => { bgVidro17(t, 'fosca'); const cx = W / 2 + 60; bx.fillStyle = 'rgba(180,196,196,0.9)'; bx.fillRect(cx - 14, 20, 28, 150); bx.fillStyle = 'rgba(255,180,70,0.7)'; for (let i = 0; i < 8; i++) bx.fillRect(cx - 10 + (i * 5) % 20, 60 + i * 13, 2, 9); },
    [atorEu(90, 184), atorLume3(124, 180), atorSp('rita', 58, 182), atorSp('tiago', 32, 182), ...(G.flags.c6Sael17 === 'ficou' ? [] : [atorHum17('sael', 180, 186)])]); await fadeIn(12);
  if (!G.flags.c6Arvore17) { G.flags.c6Arvore17 = true;
    await say('* O PÉ DA ÁRVORE-MÃE. O tronco tem a largura de uma praça e sobe até sumir. Era a árvore mais limpa do mundo. Agora está fosca, e por dentro dela sobem veios cor de âmbar, como raízes ao contrário.');
    await say('* Lá em cima, num galho, uma silhueta de arco esticado aponta para o nada. Atira. A flecha some no vidro. Ela puxa outra.');
    if (G.flags.c6Sael17 !== 'ficou') await say('É ela. A Sentinela. — Ela está atirando em alguma coisa há um mês sem parar para comer. Eu trouxe pão. Ela nunca desce para pegar.', 'sael17');
    await say('[Os veios de âmbar sobem para a copa. Igual à âncora no mar. Igual aos canos na montanha. — Eu estou ficando cansada de estar certa.]', 'sis'); }
  else await say('* A Árvore-Mãe, fosca, com os veios de âmbar subindo. Lá em cima, o arco não para.');
  await descansoRota6(VIDRO17); await fadeOut(10);
}
async function antesIthrien17() {
  const it = { x: 210, y: 194, img: t => ithrienArt17(Math.floor(t / 40), '', false) }, ol = { x: 210, y: 120, img: t => olhoAmbarArt17(Math.floor(t / 10)) };
  cena3(t => bgVidro17(t, 'fosca'), [atorEu(96, 184), atorLume3(128, 180), atorSp('rita', 62, 182), atorSp('tiago', 36, 182), it, ol]); await fadeIn(16);
  await say('* A Sentinela desce. Não pula: desce, galho por galho, sem fazer barulho, como folha caindo. Alta, cabelo prateado até a cintura, um arco de vidro que pega a pouca luz e devolve em arco-íris.');
  await say('* E os olhos dela estão cobertos por uma película cor de âmbar. Em cima da cabeça, no ar, preso num círculo de runas, um OLHO grande, de âmbar, aberto, olhando para vocês.');
  await say('Quem está aí? — Eu vejo tudo. Eu vejo cada folha da floresta, cada passo, cada respiração. E não vejo NADA. — Mil anos sem errar e agora eu só erro.', 'ithrien17');
  await say('[...É um OLHADO. De âmbar. Igual ao que a Dona Zulmira tira com copo d\'água e carvão. — Só que do tamanho de um Pilar.]', 'sis');
  if (G.flags.olhado14) await say('* Você lembra da benzedeira na beira do canal, mexendo o copo: "Quem aprende a tirar, aprende a botar." — E quem aprendeu a botar...', 'n');
  const r = await escolhaD20('* O arco sobe. A ponta da flecha procura vocês, tremendo.', [
    { curto: 'Falar com ela', txt: '"Sentinela! A gente veio tirar isso de você!"', teste: { pericia: 'persuasao', cd: 14 } },
    { curto: 'Ler o olho', txt: '(Ler o olho de âmbar antes da luta.)', teste: { pericia: 'arcanismo', cd: 14 } },
    { curto: '"Lume, comigo."', txt: '"Lume. Do meu lado."' }], 'n');
  if (r.i === 0 && r.r && r.r.ok) await say('...Uma voz de baú. — Se você veio tirar, então tire depressa, porque o meu braço não é meu. Atire no OLHO. Não em mim. Em mim você não acerta.', 'ithrien17');
  else if (r.i === 1 && r.r && r.r.ok) { await say('[Ele escolhe um de vocês por rodada e deixa MARCADO e com AZAR: a Flecha Que Não Erra vai nesse. Ele está escondido no vidro: só leva o dano inteiro de quem estiver perto de árvore LIMPA. E ele apaga uma árvore limpa por rodada.]', 'sis'); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); }
  else if (r.i === 2) { await say('* A Lume para do seu lado. A chama dela sobe.'); await say('Se ela errar, erra nós dois. — E ela não vai errar nós dois.', 'lume'); }
  else await say('* A flecha dela sai antes da resposta e passa a um palmo da tampa. Ela grita, de raiva dela mesma.');
  await say('[CHEFE: ITHRIEN e O OLHO DE ÂMBAR. O olho marca alguém por rodada (MARCADO e AZAR) e a FLECHA QUE NÃO ERRA vai nele. O olho está oculto no vidro: dano cheio só de quem está perto de árvore LIMPA, ou com luz. A Lume limpa o vidro andando. Quebrado o olho, ela enfraquece e RENDE em 35%. — Não é para matar. É para BENZER.]', 'sis');
  await fadeOut(10);
}
async function depoisIthrien17() { G.flags.c6IthrienLuta17 = true; }
async function finalVidro17() {
  const it = (livre) => ({ x: 200, y: 196, img: t => ithrienArt17(Math.floor(t / 40), '', livre) });
  const quem = (livre) => [atorEu(96, 184), atorLume3(128, 180), atorSp('rita', 62, 182), atorSp('tiago', 36, 182), it(livre)];
  cena3(t => { bgVidro17(t, 'fosca'); if (t % 40 < 30) { bx.globalAlpha = 0.6; bx.drawImage(olhoAmbarArt17(3), W / 2 + 54, 96); bx.globalAlpha = 1; } }, quem(false)); await fadeIn(16);
  await say('* A Sentinela cai de joelhos. O arco escorrega da mão dela. Lá em cima, o olho de âmbar está rachado, piscando torto, mas ainda preso na vista dela por fios finos.');
  await say('Tira. — Por favor. Eu não sei pedir, eu nunca pedi nada. Tira.', 'ithrien17');
  if (G.flags.olhado14) {
    await say('* O baú sabe o que fazer. Ele aprendeu na beira de um canal, com uma senhora de lenço e arruda atrás da orelha.');
    await say('* A Rita traz água da fonte num copo de vidro. A Lume segura três pedrinhas de carvão na mão até elas virarem brasa: a única chama que entrou na Floresta de Vidro acende o carvão da reza. O baú põe o copo na frente da Sentinela.');
    await say('Com dois te botaram. Com três eu te tiro. — Com a água, com o carvão e com a graça de quem guarda.', 'me');
    sfx('rune'); await say('* Um carvão afunda. Dois. TRÊS. A água ferve. O olho de âmbar lá no alto dá um grito sem som, encolhe, encolhe, e cai DENTRO do copo como uma pedrinha, apagado.');
  } else {
    await say('* O baú pula. A tampa abre no ar e MORDE o olho de âmbar, com runas e tudo. Gosto de vela queimada. A Lume segura as mãos da Sentinela e canta, baixinho, enquanto os fios se soltam um por um.');
  }
  await say('* No olho apagado, gravada por trás, bem pequena, uma LANTERNA.');
  await say('[Eu vi. Eu registrei. — Terceira vez. No mar, na montanha, e agora na floresta. A mesma assinatura.]', 'sis');
  G.flags.c6Benzida17 = true; shake(6); sfx('crit');
  cena3(t => bgVidro17(t, 'limpa'), quem(true)); await fadeIn(8);
  await say('* A película de âmbar escorre dos olhos da Sentinela como lágrima. Os olhos dela são verdes. Muito verdes. E a primeira coisa que eles veem é a Lume.');
  await say('* E em volta, a Árvore-Mãe CLAREIA, de baixo para cima, como copo enchendo de luz. Depois as árvores do lado. Depois as outras. A Floresta de Vidro inteira acende, transparente, e CANTA: milhares de notas ao mesmo tempo, afinadas, a música que a Tecelã tece há mil anos.');
  await say('...Uma chama. Na minha floresta.', 'ithrien17');
  await say('* A Lume não se mexe. A Rita aperta a lança. A Sentinela olha para as árvores limpas em volta da Lume, para as mãos dela, para o jeito que ela está do lado do baú.');
  await say('Uma chama que não queima o que ama. — Mil anos eu esperei para ver uma dessas. Achei que era história de vovó.', 'ithrien17');
  await say('...Eu também achava.', 'lume');
  await fadeOut(12);
  // a reviravolta
  cena3(t => bgVidro17(t, 'limpa'), quem(true)); await fadeIn(12);
  await say('Vocês acham que eu errei. — Eu nunca errei. Venham ver.', 'ithrien17');
  await say('* Ela leva vocês por entre as árvores limpas. Agora, com o vidro transparente, dá para ver o que estava escondido no fosco: em sete troncos, sete capas cinzas PREGADAS por flechas de vidro. Vazias. Quem estava dentro foi recolhido. As capas ficaram.');
  await say('Eles chegaram há um mês. Escondidos no vidro. Eu atirei, e eles apagavam a floresta para eu não ver, e eu atirei de novo. — Eles não vieram pela floresta, baú. Eles não tocaram em nada que importa para eles.', 'ithrien17');
  await say('Eles ficaram ESPERANDO. — Esperando você.', 'ithrien17');
  await say('[...O mar calado. As forjas frias. A floresta fosca. A geleira rachada. As vilas sem nome. — Cinco pedidos no mesmo dia.]', 'sis');
  await say('[Ninguém pede ajuda para uma vila. Pede para um reino. E alguém fez CINCO reinos pedirem ao mesmo tempo. — Alguém espalhou a gente pelo mapa. "ITEM 1: LONGE DE CASA."]', 'sis');
  await say('* A Sentinela já está subindo a Árvore-Mãe, galho por galho, rápida agora, com os olhos novos. Lá do alto, ela olha para o nordeste. Muito tempo. Quando ela fala, a voz desce clara pelo vidro.');
  await say('Uma estrada. Uma ponte de pedra. Um vale com uma bandeira de baú no portão. — E na estrada, andando de noite, quinhentas lanternas brancas. Soldados da Coroa. Capas cinzas na frente.', 'ithrien17');
  await say('No passo deles... três noites.', 'ithrien17');
  await wait(30); sfx('cancel');
  await say('* Ninguém respira. O Tiago deixa cair o chaveiro de ônibus que estava entalhando. A Rita fica branca. A Lume agarra a alça do baú com as duas mãos, com tanta força que a madeira estala.');
  await say('[O vale. — O Zacarias, a Fia, a Lurdinha, o Vô Quirino, o Osvaldo... — O ' + nomeHor7() + ' está lá. O filhote... ]', 'sis');
  await fadeOut(14);
  // o voto e o adeus da floresta
  cena3(t => bgVidro17(t, 'limpa'), [atorEu(96, 184), atorLume3(128, 180), atorSp('rita', 62, 182), atorSp('tiago', 36, 182), atorHum17('sael', 160, 186), it(true), atorHum17('oriel', 226, 186)]); await fadeIn(12);
  await say('* A Sentinela desce. Atrás dela, a Copa inteira vem chegando pela trilha: a Tecelã, os anciãos, as crianças, o Sael na frente correndo.');
  await say('O voto da Sentinela é seu, baú. Eu não precisava ver você lutar. Eu vi quem luta do seu lado. — Isso basta para uma cadeira.', 'ithrien17');
  await say('E isto. — A primeira flecha que eu "errei". Ela pregou um deles no vidro. Leve. Você vai precisar de coisas que acertam o que ninguém vê.', 'ithrien17');
  darEquip3('flechaErrou17'); sfx('item'); await say('[GANHOU: A FLECHA QUE ERROU (+14 ATQ, +1 VEL, +6 RESIST).]', 'sis');
  G.flags.votos5 = G.flags.votos5 || ['brann', 'kaarvo', 'santa', 'martelo']; if (!G.flags.votos5.includes('sentinela')) G.flags.votos5.push('sentinela');
  if (G.flags.c6Sael17 === 'ficou') { await say('E, Tecelã: cem anos é muito para quem só contou a verdade. O vigia da Orla está livre. Por ordem da Sentinela, que voltou a enxergar.', 'ithrien17'); await say('* O Sael abre a boca, fecha, abre de novo, e começa a chorar e rir ao mesmo tempo, que é o jeito élfico de agradecer.'); G.flags.c6Sael17 = 'livre'; }
  else if (G.flags.c6Sael17 === 'vale') await say('E o Sael vai com vocês para o vale. Que bom. Eu sempre achei que ele era rápido demais para a Orla.', 'ithrien17');
  await say('* E então a Sentinela se vira para o Conselho e diz, alto, para a Copa inteira ouvir:');
  await say('A chama dele entra na Floresta de Vidro quando quiser. — Pela porta da frente.', 'ithrien17');
  await say('* A Lume fica vermelha. Depois mais vermelha. Depois, na frente da Sentinela, da Tecelã, do Conselho inteiro e de duzentos elfos, ela se abaixa e BEIJA a tampa do baú. As árvores em volta tocam um acorde inteiro, como sino de vidro.');
  await say('Na frente da SENTINELA, Lume. — Na frente de um PILAR.', 'rita');
  await say('* O Tiago olha para o céu com muito interesse. Uma criança elfa bate palmas. Oriel sorri do jeito que só gente de mil anos sorri: devagar e sem pressa de parar.');
  await say('[Registro: beijo público número... eu parei de contar. — Mentira. Eu não parei. Eu nunca paro.]', 'sis');
  await say('[VOTO DA SENTINELA: 5 de 8 (o Brann, o Kaarvo, a Santa, o Martelo e a Sentinela). A COPA DE VIDRO entrou no mapa do Vão. — E agora... casa.]', 'sis');
  mudaRel6({ vidro: 2 }); G.flags.c6Vidro = true; G.flags.visto_vidro = true; G.flags.lumeTampa17 = false; G.flags.c7Aviso17 = true;
  await fadeOut(16); salvar3();
  await cartaoFimVidro17();
}
async function cartaoFimVidro17() {
  V.scene = 'card3';
  const p = cartao3(['FIM DO CAPÍTULO 6, PARTE 3', 'A Floresta de Vidro'], { n: 220 }); await fadeIn(20); await p;
  await cartao3(['Numa estrada de pedra, de noite,', 'quinhentas lanternas brancas', 'andam sem fazer barulho.', '', 'Na frente, capas cinzas', 'que não refletem nada.'], { n: 380 });
  await cartao3(['Num vale com uma bandeira de baú,', 'o Osvaldo acende os lampiões', 'como toda noite.', '', 'Ninguém ali sabe ainda.'], { n: 340 });
  await cartao3(['Capítulo 7 — O Cerco do Vale', 'em produção.', '', 'Três noites.'], { n: 300 });
  await fadeOut(16);
}

// ---------- abertura, mapa do Vão, missões ----------
async function c6Vidro17() {
  if ((G.flags.c6VPt17 || 0) < 1) { await viagemVidro17(); await orla17(); await chegadaCopa17(); G.flags.c6VPt17 = 1; G.flags.visto_vidro = true; salvar3(); }
  else { cena3(t => bgVidro17(t, 'fosca'), [atorEu(100, 184), ...(G.flags.lumeTampa17 ? [brilhoTampa17(103, 168)] : [atorLume3(134, 180)])]); await fadeIn(10);
    await say(G.flags.lumeTampa17 ? '* A Copa de Vidro, fosca como sempre. A fechadura dá uma piscadinha: "De volta. Eu estava com saudade do meu canto aqui dentro."' : '* A Copa de Vidro. Os elfos ainda olham para a Lume de lado, mas ninguém mais aponta lança.'); await fadeOut(8); }
  await copa17();
  return 'saiu';
}
HIST_EXTRA3.push(() => { const F = G.flags; if (!F.c6Martelo || F.c6Vidro) return null; return { nm: 'A Floresta de Vidro', d: 'Árvores de cristal ficando foscas. A Sentinela errou uma flecha. Nenhuma chama entra.', run: c6Vidro17 }; });
VIAGEM6.vidro.run = () => G.flags.c6Vidro ? copa17() : c6Vidro17();
VIAGEM6.vidro.d = () => G.flags.c6Vidro ? 'A Copa de Vidro. As árvores cantam de novo.' : 'Onde nenhuma chama entra.';
// o diário: o Capítulo 6 ganha as partes 2 e 3, e o 7 aparece
{ const c6 = PRINC7.find(p => p.cap === 'Capítulo 6'); if (c6) { c6.passos = [['Ouvir a Concha', () => fl7('c6Init')], ['Salgema: o mar calado', () => fl7('c6Santa')], ['Fundo-de-Forja: as forjas frias', () => fl7('c6Martelo')], ['A Floresta de Vidro', () => fl7('c6Vidro')]]; c6.feita = () => fl7('c6Vidro'); }
  PRINC7.push({ cap: 'Capítulo 7', tit: 'O Cerco do Vale', vis: () => fl7('c7Aviso17'), feita: () => false, desc: 'Quinhentas lanternas brancas na estrada do vale. Três noites. (Em produção.)', passos: [['Voltar para casa a tempo', () => false]] }); }
