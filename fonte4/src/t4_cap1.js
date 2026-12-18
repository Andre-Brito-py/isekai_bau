// ================= T4 · CAPÍTULO 1 — O TREM DA FESTA =================
// Roteiro (planejamento da T4): abre na Casa do Baú de madrugada (ele pensando em como pedir a Lume em casamento; o Arquivo
// faz uma lista de ideias, todas ruins); flashback na Terra (o trem de São João, os cinco amigos, a promessa "ano que vem
// a gente vai junto", o túnel que inspira); um ano depois da T3, a festa de UM ANO da nação (o mapa aberto do reino; a
// primeira tentativa de pedido falha: a Tampinha, que é um porta-joias, engole a caixinha do anel); a primeira AUDIÊNCIA;
// a lua cheia no Observatório (o Dobrador: a geleira do Norte rachou antes da hora); o COLOSSO DO VAU sobe o rio até o porto
// (zona de Calmaria: duelo do baú, o primeiro SOPRAR); os Despertados; o gancho: um mensageiro-lobo de Kaarvo vê o baú bater
// na tampa daquele jeito nervoso e sussurra o nome da Terra dele.
// Estado: G.flags.c4s = 0 prólogo · 1 festa · 2 audiência · 3 lua cheia · 4 colosso · 5 fim do capítulo.
const nomeTerra4 = () => G.name || 'André';
// ---------- os cinco, na Terra (humanos, desenhados pelo gerador de gente da T3) ----------
Object.assign(HUM13, {
  duda_t: { h: 47, skin: '#e0b090', hair: '#3a2a1a', top: '#c84a3a', bottom: '#3a4a6a', hat: '#d8b860' },
  caio_t: { h: 52, skin: '#a8704a', hair: '#1a1a1a', top: '#3a9a4a', bottom: '#e8e8f0' },
  beto_t: { h: 49, skin: '#c8906a', hair: '#2a1a14', hairStyle: 'longo', top: '#4a4a5a', bottom: '#2a2a3a', coat: '#5a5a6a' },
  rafa_t: { h: 50, skin: '#d8a078', hair: '#5a3a1a', top: '#e8c040', bottom: '#2a3a5a', coat: '#c86a3a' },
  nando_t: { h: 53, skin: '#8a5a3a', hair: '#1a1a1a', hairStyle: 'careca', top: '#e8e4dc', bottom: '#3a3a4a', beard: true,
    extra: (P, o) => { if (o.view === 'f') { P.rect(o.cx - 5, o.hcY, 4, 2, '#1a1a1a'); P.rect(o.cx + 1, o.hcY, 4, 2, '#1a1a1a'); P.rect(o.cx - 1, o.hcY, 2, 1, '#1a1a1a'); } } }
});
const atAmigo4 = (k, x, y) => ({ x, y, img: t => fimH13(humano13(k).f[Math.floor((t + x) / 34) % 3 === 1 ? 1 : 0]) });
// retratos: o rosto do gerador de gente, recortado e ampliado
const PORT4 = {};
function rosto4(k) { if (PORT4[k]) return PORT4[k]; const src = humano13(k).f[0], c = mk(32, 32), g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(src, 0, 0, 24, 24, 0, 0, 32, 32); return PORT4[k] = c; }
function rostoArt4(cv, sx, sy, sw) { const c = mk(32, 32), g = c.getContext('2d'); g.imageSmoothingEnabled = false; if (cv) g.drawImage(cv, sx, sy, sw, sw, 0, 0, 32, 32); return c; }
Object.assign(WHO, {
  duda: { name: () => 'Duda', portrait: () => rosto4('duda_t'), voice: () => sfx('blip', 520), col: '#f0d0c0' },
  caio: { name: () => 'Caio', portrait: () => rosto4('caio_t'), voice: () => sfx('blip', 600), col: '#c8f0c8' },
  beto: { name: () => 'Beto', portrait: () => rosto4('beto_t'), voice: () => sfx('blipLow', 380), col: '#d0d0e8' },
  rafa: { name: () => 'Rafa', portrait: () => rosto4('rafa_t'), voice: () => sfx('blip', 680), col: '#f8e0a0' },
  nando: { name: () => 'Nando', portrait: () => rosto4('nando_t'), voice: () => sfx('blipLow', 340), col: '#e8e0d0' },
  lobo4: { name: () => 'O mensageiro', portrait: () => rosto4('loboM'), voice: () => sfx('blipLow', 300), col: '#d8d8e8' },
  colosso4: { name: () => 'O Colosso', portrait: () => PORT4.col || (PORT4.col = rostoArt4(colossoArt4(0, ''), 16, 2, 28)), voice: () => sfx('blipLow', 200), col: '#c8d8e8' },
  neide4: { name: () => 'Neide', portrait: () => rosto4('dama'), voice: () => sfx('blip', 620), col: '#f0e0d0' },
  osvaldo4: { name: () => 'Seu Osvaldo', portrait: () => (typeof retrato5 === 'function' && M3.osvaldo) ? retrato5(M3.osvaldo) : rosto4('acendedor'), voice: () => sfx('blipLow', 420), col: '#f0e8d0' },
  enviada4: { name: () => 'A enviada de Auren', portrait: () => rosto4('embAuren'), voice: () => sfx('blip', 560), col: '#f8e8b0' }
});
// ---------- fundos ----------
function bgTrem4(t, fase) {   // o vagão do trem de São João, de noite: bandeirinhas, janelas, a sanfona no fundo
  if (fase === 'clarao') { bx.fillStyle = '#ffffff'; bx.fillRect(0, 0, W, H); return; }
  bx.fillStyle = '#5a3a2a'; bx.fillRect(0, 0, W, H);
  bx.fillStyle = '#e8dcc0'; bx.fillRect(0, 10, W, 120); bx.fillStyle = '#c8b898'; bx.fillRect(0, 126, W, 6);
  for (let i = 0; i < 5; i++) { const x = 14 + i * (W - 28) / 4 - 24, y = 34; bx.fillStyle = '#3a2a1a'; bx.fillRect(x - 2, y - 2, 52, 40);
    if (fase === 'tunel') { bx.fillStyle = '#050508'; bx.fillRect(x, y, 48, 36); }
    else { bx.fillStyle = '#0a1030'; bx.fillRect(x, y, 48, 36); for (let j = 0; j < 3; j++) { const lx = (x + 48 - ((t * 2 + i * 37 + j * 61) % 70)); if (lx > x && lx < x + 46) { bx.fillStyle = j ? '#ffd070' : '#ff9a50'; bx.fillRect(lx, y + 20 + j * 4, 2, 2); } } bx.fillStyle = '#141838'; bx.fillRect(x, y + 28, 48, 8); }
    bx.fillStyle = 'rgba(255,255,255,0.12)'; bx.fillRect(x + 3, y + 2, 6, 30); }
  // bandeirinhas de São João no teto
  const cores = ['#e84a4a', '#f0c040', '#3a9ae8', '#4ac860', '#e870c0', '#f08a30'], esticadas = fase === 'tunel';
  for (let r = 0; r < 2; r++) { const y0 = 14 + r * 10; bx.strokeStyle = '#6a4a2a'; bx.beginPath(); bx.moveTo(0, y0); bx.quadraticCurveTo(W / 2, y0 + 8, W, y0); bx.stroke();
    for (let x = 4 + r * 6; x < W; x += 12) { const yy = y0 + Math.sin(x / W * Math.PI) * 8 * 0.5 + 1, sw = esticadas ? 5 : Math.sin(t / 10 + x) * 1.2; bx.fillStyle = cores[(x / 12 + r) % cores.length | 0]; bx.beginPath(); bx.moveTo(x, yy); bx.lineTo(x + 8, yy); bx.lineTo(x + 4 + sw, yy + 7); bx.fill(); } }
  // bancos e corredor
  bx.fillStyle = '#7a4a2a'; bx.fillRect(0, 150, W, H - 150); for (let x = 0; x < W; x += 40) { bx.fillStyle = '#8a2a2a'; bx.fillRect(x + 2, 132, 30, 26); bx.fillStyle = '#6a1a1a'; bx.fillRect(x + 2, 152, 30, 6); }
  bx.fillStyle = '#6a4228'; for (let y = 160; y < H; y += 10) bx.fillRect(0, y, W, 1);
  if (fase === 'tunel') { bx.fillStyle = `rgba(0,0,0,${0.35 + Math.sin(t / 3) * 0.15})`; bx.fillRect(0, 0, W, H); }
  vinheta3(0.45);
}
function bgPorto4(t, parado) {   // o porto do rio de manhã; com "parado", tudo para: pássaro no ar, gota no ar, o rio liso
  const tt = parado ? 0 : t; ceu3(tt, 'dia');
  bx.fillStyle = '#6a8a6a'; for (let x = 0; x < W; x++) { const h = 20 + Math.sin(x / 37) * 6; bx.fillRect(x, 104 - h, 1, h); }
  bx.fillStyle = '#2e5e8a'; bx.fillRect(0, 104, W, 60); for (let i = 0; i < 30; i++) { const x = (i * 53 + tt * 0.5) % W, y = 108 + (i * 17) % 50; bx.fillStyle = 'rgba(200,230,255,0.3)'; bx.fillRect(x, y, 8, 1); }
  // o Colosso saindo do rio
  const c = colossoArt4(0, ''); if (c) { const s = 1.6; bx.drawImage(c, W * 0.62, 104 - c.height * s + 34, c.width * s, c.height * s); }
  // o cais e os caixotes
  bx.fillStyle = '#8a6a48'; bx.fillRect(0, 150, W, 14); for (let x = 0; x < W; x += 12) { bx.fillStyle = '#6a4a2a'; bx.fillRect(x, 150, 1, 14); }
  bx.fillStyle = '#8a8494'; bx.fillRect(0, 164, W, H - 164);
  for (let i = 0; i < 4; i++) { bx.fillStyle = '#9a6a3a'; bx.fillRect(20 + i * 18, 140, 14, 12); }
  // pássaros parados no ar
  for (let i = 0; i < 5; i++) { const x = (40 + i * 61 + (parado ? 0 : t * 0.8)) % W, y = 40 + (i * 13) % 30; bx.fillStyle = '#2a2a3a'; bx.fillRect(x, y, 3, 1); bx.fillRect(x - 2, y - 1, 2, 1); bx.fillRect(x + 3, y - 1, 2, 1); }
  if (parado) { bx.fillStyle = 'rgba(200,215,235,0.18)'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { bx.fillStyle = 'rgba(240,248,255,0.8)'; bx.fillRect(hash(i, 3, 9) % W, hash(i, 4, 9) % H, 1, 1); } }
  vinheta3(0.3);
}
function bgAudiencia4(t) {   // o Salão de Audiências do reino: carvalho de navio, o vitral da tampa, o trono-tampa
  bx.fillStyle = '#3a2618'; bx.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 16) { bx.fillStyle = (x / 16) % 2 ? '#5a3a22' : '#62402a'; bx.fillRect(x, 0, 16, 150); bx.fillStyle = '#2a180e'; bx.fillRect(x, 0, 1, 150); }
  const cx = W / 2; bx.fillStyle = '#2a180e'; bx.fillRect(cx - 34, 12, 68, 76); const cores = ['#e8c050', '#3a6ab0', '#c84a3a', '#4aa860'];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { bx.fillStyle = cores[(i + j) % 4]; bx.fillRect(cx - 30 + i * 15, 16 + j * 18, 14, 17); }
  bx.fillStyle = '#e8c050'; bx.fillRect(cx - 16, 40, 32, 12); bx.fillRect(cx - 12, 34, 24, 7); luz3(cx, 50, 60, '#ffe8a0', 0.25 + Math.sin(t / 40) * 0.05);
  for (const x of [cx - 90, cx + 76]) { bx.fillStyle = '#e8dcc0'; bx.fillRect(x, 20, 14, 130); bx.fillStyle = '#c8b898'; bx.fillRect(x, 20, 3, 130); }
  bx.fillStyle = '#6a4228'; bx.fillRect(0, 150, W, H - 150); for (let y = 150; y < H; y += 8) { bx.fillStyle = '#5a3820'; bx.fillRect(0, y, W, 1); }
  bx.fillStyle = '#8a2a3a'; bx.fillRect(cx - 24, 150, 48, H - 150);
  bx.fillStyle = '#4a2a18'; bx.fillRect(cx - 30, 112, 60, 40); bx.fillStyle = '#6a4228'; bx.fillRect(cx - 34, 104, 68, 12); bx.fillStyle = '#e8c050'; bx.fillRect(cx - 34, 104, 68, 2);
  for (let i = 0; i < 5; i++) { bx.fillStyle = '#2a1a2a'; bx.fillRect(14 + i * 12, 160 + (i % 2) * 4, 8, 22); bx.fillStyle = '#c89070'; bx.fillRect(15 + i * 12, 154 + (i % 2) * 4, 6, 6); }
  for (let i = 0; i < 5; i++) { bx.fillStyle = '#3a4a6a'; bx.fillRect(W - 74 + i * 12, 160 + (i % 2) * 4, 8, 22); bx.fillStyle = '#e0b090'; bx.fillRect(W - 73 + i * 12, 154 + (i % 2) * 4, 6, 6); }
  vinheta3(0.4);
}
// a festa: bandeirinhas pela praça (dia da festa)
function festa4(cx, cy, t, d) {
  if (d.nm !== 'A Capital' || (G.flags.c4s || 0) > 2 || ['noite', 'madrugada'].includes(fase3())) return;
  const cores = ['#e84a4a', '#f0c040', '#3a9ae8', '#4ac860', '#e870c0'];
  const fio = (x0, y0, x1, y1) => { const n = Math.floor(Math.hypot(x1 - x0, y1 - y0) / 9); for (let i = 0; i < n; i++) { const u = i / n, x = x0 + (x1 - x0) * u - cx, y = y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * 14 - cy; if (x < -10 || x > W + 10 || y < -10 || y > H + 10) continue; bx.fillStyle = cores[i % 5]; bx.beginPath(); bx.moveTo(x, y); bx.lineTo(x + 7, y); bx.lineTo(x + 3.5 + Math.sin(t / 9 + i) * 1.2, y + 6); bx.fill(); } };
  fio(27 * 16, 18 * 16, 35 * 16, 20 * 16); fio(35 * 16, 20 * 16, 45 * 16, 18 * 16); fio(27 * 16, 29 * 16, 35 * 16, 21 * 16); fio(35 * 16, 21 * 16, 45 * 16, 29 * 16);
}

// ---------- a história do capítulo (o que o "!" aponta) ----------
function histT4_4() {
  const s = G.flags.c4s || 0;
  if (s === 1) return { nm: 'A festa de um ano', d: 'A nação faz um ano. A Lume está na Praça do Coreto. (E a caixinha está guardada dentro de você.)', onde: 'Praça do Coreto, na Capital', ks: ['lume'], run: festaLume4 };
  if (s === 2) return { nm: 'A primeira Audiência', d: 'O pregoeiro anunciou: o Salão está aberto para os pedidos do povo e dos embaixadores.', onde: 'O Salão de Audiências (norte da praça)', ks: ['aud'], run: audiencia1_4 };
  if (s === 3) return { nm: 'A lua cheia', d: 'O Otávio pediu que você fosse ao Observatório de noite. "É lua cheia. Alguém sempre aparece na lua cheia."', onde: 'O Observatório (colina do Bairro Novo)', ks: ['observ'], run: luaCheia1_4 };
  if (s === 4) return { nm: 'Alguma coisa sobe o rio', d: 'O sino do porto está tocando sem parar. Corram para o cais.', onde: 'O Porto do Rio (saída sul da Capital)', ks: ['cais'], run: colosso1_4 };
  return null;
}

// ---------- abrir o capítulo ----------
async function capitulo1_4(cont) {
  const F = G.flags;
  if (!cont || !F.c4s) { if (!F.c4s) { await prologo1_4(); F.c4s = 1; G.hora3 = Math.floor(hora3() / 1440) * 1440 + 9 * 60; irPara4('capital', 8, 11); salvar3(); } }
  if (cont && F.pos4) irPara4(F.pos4[0], F.pos4[1], F.pos4[2]);
  if (F.c4s >= 5 && !F.c4FimCard) { F.c4FimCard = true; salvar3(); }
  await reino4();
}
async function prologo1_4() {
  const F = G.flags; playMusic && TRACKS.casa3 && playMusic('casa3');
  V.scene = 'card3'; await cartao3(['Renasci como Baú 4', 'O Último Sopro', '', 'Capítulo 1', 'O Trem da Festa'], { n: 200 });
  G.humano3 = false; cena3(t => bgCasaBau6(t), so7([Object.assign(atorEu(150, 176), {}), atorLume3(64, 168, 'dorme')])); await fadeIn(30);
  await say('* Três e quarenta da madrugada. A casa dorme. A lareira é só brasa. A Lume dorme de boca aberta, abraçada no travesseiro, com um pé para fora da coberta.');
  await say('* O baú não dorme. Baú não precisa. Mas hoje ele também não está descansando: está olhando para ela e fazendo contas.');
  await say('[Você está há duas horas e onze minutos olhando para ela sem piscar. Baú não pisca. Mesmo assim, é muito tempo.]', 'sis');
  await say('...Eu vou pedir ela em casamento.', 'me');
  await say('[Eu sei. Você pensa isso alto. Você pensa TUDO alto. — Eu preparei uma lista de propostas. Por ordem de risco.]', 'sis');
  await say('[Proposta 1: engolir um anel e devolver na hora certa. Risco de digestão: nulo. Risco de nojo: altíssimo.]', 'sis');
  await say('[Proposta 2: pedir para ' + nomeFil4() + ' escrever "CASA COMIGO" com fogo no céu. Risco: incêndio na colina. De novo.]', 'sis');
  await say('[Proposta 3: pedir de joelhos. Erro: baú não tem joelho. De gente, você tem, mas treme.]', 'sis');
  await say('[Proposta 4: pedir para ' + nomeAmp4() + ' pedir por você. Ele já respondeu: "Patrão, eu sou mordomo. Não sou cupido. Mas posso passar a camisa."]', 'sis');
  await say('...Você está gostando disso.', 'me');
  await say('[Registro: estou adorando.]', 'sis');
  if (ada4()) await say('[A hóspede acordou um pouco agora, lá na estante de baixo. Ela sugeriu um barco. — Ela sugere barco para tudo. Voltou a dormir.]', 'sis');
  await say('* A Lume se mexe. Resmunga alguma coisa sobre a tampa estar fria. Puxa a coberta. Dorme de novo, sorrindo de canto.');
  await say('Na festa. Amanhã. Na praça, de dia. — A caixinha você guarda.', 'me');
  await say('[Guardada na prateleira da esquerda. A minha prateleira. Do lado do meu nome. — Ninguém mexe.]', 'sis');
  await say('* Lá fora, por um instante, o vento para. Nem uma folha. Nem um grilo. Depois volta, como se nada.');
  await fadeOut(30);
  // ---- a Terra ----
  V.scene = 'card3'; await cartao3(['Na Terra.', 'Um ano depois do enterro.'], { n: 170 });
  playMusic && TRACKS.vila3 && playMusic('vila3');
  const amigos = [atAmigo4('nando_t', 40, 176), atAmigo4('rafa_t', 82, 178), atAmigo4('caio_t', 128, 176), atAmigo4('duda_t', 170, 178), atAmigo4('beto_t', 212, 178)];
  let fase = ''; cena3(t => bgTrem4(t, fase), amigos); await fadeIn(24);
  await say('* O trem da festa de São João sacode nos trilhos. Bandeirinha no teto do vagão, sanfona no fundo, cheiro de milho assado e de gente feliz.');
  await say('* Num banco perto da janela, cinco amigos que se conhecem desde a rua de terra. Um lugar sobrando entre eles. Ninguém senta.');
  await say('Um ano, hein.', 'nando');
  await say('Ele ia estar aqui reclamando do calor. E chegando atrasado. Ele perdia TUDO. Perdia ônibus, perdia chave, perdia pênalti.', 'caio');
  await say('Pênalti ele perdeu UM. Tu que ficou no gol e pulou pro lado errado.', 'duda');
  await say('...Detalhe técnico.', 'caio');
  await say('Ele me devia vinte conto.', 'rafa');
  await say('ELE te devia? Tu que devia pra ele, Rafa. Desde a oitava série.', 'duda');
  await say('Então tá quite. Ele que me espere pra cobrar.', 'rafa');
  await say('* O Beto não fala. Desenha no caderno, de cabeça baixa. Um quadrado. Uma tampa. Dentes.', 'n');
  await say('Que desenho é esse, Beto?', 'nando');
  await say('...Sei lá. Saiu.', 'beto');
  await say('A gente prometeu, lembra? "Ano que vem a gente vai junto, na festa da tua cidade." E ele riu, disse que a gente não ia aguentar uma noite de forró.', 'duda');
  await say('Então a gente veio. Por ele.', 'nando');
  await say('* O Caio levanta um copo de guaraná quente.', 'n');
  await say('Pro ' + nomeTerra4() + ', que perdia o ônibus.', 'caio');
  await say('* Cinco copos de plástico batem. "PRO ' + nomeTerra4().toUpperCase() + '!" Uma senhora do banco de trás aplaude sem saber por quê.', 'n');
  await fadeOut(10); fase = 'tunel'; await fadeIn(4);
  await say('* O trem entra num túnel. As luzes do vagão piscam. A sanfona para no meio da nota.', 'n');
  await say('* E do lado de fora, no escuro, uma coisa ENORME puxa o ar. Os ouvidos estalam. As bandeirinhas se esticam todas para o mesmo lado, para a frente, como se o túnel estivesse inspirando.', 'n');
  await say('...Gente?', 'rafa');
  fase = 'clarao'; sfx('crit'); shake(10); await wait(40);
  await fadeOut(40);
  V.scene = 'card3'; await cartao3(['O trem não saiu do túnel.'], { n: 160 });
  V.scene = 'card3'; await cartao3(['Hoje.', 'Um ano depois da Oitava Cadeira.', '', nomeVila3() + ' faz um ano.'], { n: 190 });
}

// ---------- 1. a festa (e a primeira tentativa) ----------
async function festaLume4() {
  const F = G.flags; G.humano3 = true; playMusic && TRACKS.vila3 && playMusic('vila3');
  const fil = filhote3(), at = so7([atorEu(110, 184), atorLume3(140, 184), atorSp('rita', 64, 182), F.c10Tiago !== 'foi' ? atorSp('tiago', 40, 182) : null, fil ? atGaia7(196, 186) : null]);
  cena3(t => bgNacao10(t, F.c10Band), at); await fadeIn(16);
  await say('* A Praça do Coreto lotada. Bandeirinha de ponta a ponta, o bonde enfeitado com flor, Dona Cotinha vendendo doce "de baú" (é de coco), o Juvenal pintando tampinha na bochecha das crianças.');
  await say('Você veio! Achei que ia se esconder na Oficina de novo. — A Neide quer que você fale alguma coisa no coreto. Ela disse "curto". Ela sublinhou "curto" três vezes.', 'lume');
  await say('* No coreto, a Neide bate no copo com uma colher. Seiscentas pessoas. Não: mais de mil, agora. Silêncio.', 'n');
  const r = await escolhaD20('* O discurso de um ano. Mil pessoas olhando para um rei que não tem mãos para segurar papel.', [
    { curto: 'Curto, como a Neide pediu', txt: '"Um ano. Aqui todo mundo tem nome. Obrigado. Agora vamos comer."' },
    { curto: 'Engraçado', txt: '"Um ano atrás eu era um baú com dívida. Hoje eu sou um baú com dívida E uma nação."', teste: { pericia: 'persuasao', cd: 13 } },
    { curto: 'Sério', txt: '"Ninguém aqui foi digerido. Ninguém vai ser. É a única lei que eu sei escrever."', teste: { pericia: 'intuicao', cd: 12 } }], 'n');
  if (r.i === 0) { aplicaPol4({ ord: 3 }); await say('* Curto. A Neide aplaude primeiro, de alívio. Depois todo mundo. Alguém grita "E O DOCE?" e a praça inteira ri. (Ordem +3)', 'n'); }
  else if (r.i === 1) { if (r.r && r.r.ok) { aplicaPol4({ fama: 5 }); await say('* A praça explode em riso. O Vô Quirino bate a bengala no chão de tanto rir. Vão contar essa piada por um ano. (Fama +5)', 'n'); } else { aplicaPol4({ fama: 1 }); await say('* Metade ri. A outra metade não entendeu a parte da dívida. O Tonico ri de qualquer jeito, alto, para ajudar. (Fama +1)', 'n'); } }
  else { if (r.r && r.r.ok) { aplicaPol4({ ord: 4, fama: 3 }); await say('* Silêncio. Depois, uma senhora do Mercado das Lanternas começa a bater palma devagar, chorando. Depois todo mundo. (Ordem +4, Fama +3)', 'n'); } else { aplicaPol4({ ord: 2 }); await say('* A frase sai torta, mas sai. As pessoas entendem o que você quis dizer. É o que importa. (Ordem +2)', 'n'); } }
  await say('* A sanfona do Seu Osvaldo começa um xote. A Lume te puxa pela mão para o meio da praça.', 'n');
  await say('Você dança mal. — Não para. Eu gosto.', 'lume');
  await say('[Agora. A música está boa, ela está rindo, a luz está bonita. Estatisticamente, é agora.]', 'sis');
  await say('Lume, eu queria te perguntar uma coisa. Faz tempo. Eu—', 'me');
  await say('[Caixinha liberada da prateleira da esquerda. Boa sorte. Eu estou olhando.]', 'sis');
  if (F.tampa29 || true) {
    await say('* A tampa se abre um dedo para a caixinha sair. E nesse dedo, rápida como um espirro, ' + nomeTampa4() + ' pula do meio da multidão.', 'n');
    await say('* Ela vê a caixinha. Uma caixinha pequena, de veludo, com dobradiça. Uma IRMÃ. Ela abre a tampa de porta-joias, faz "tec", e engole a caixinha inteira.', 'n');
    await say('* Tec tec. E sai correndo, feliz, por baixo das pernas de mil pessoas, com a caixinha do anel dentro dela.', 'n');
  }
  await say('...O que ela pegou?', 'lume');
  await say('Nada. — Um brinco. Um brinco meu.', 'me');
  await say('Você não usa brinco.', 'lume');
  await say('[...Registro: tentativa número um. Inimigo: um porta-joias de um palmo. Resultado: derrota completa.]', 'sis');
  await say('* A Lume olha para você com o canto da boca subindo. Ela não pergunta mais nada. Ela sabe que não precisa. Ainda.', 'n');
  await say('* No coreto, o pregoeiro do reino bate o sino: "A AUDIÊNCIA DO SALÃO ESTÁ ABERTA! PEDIDOS DO POVO E DOS EMBAIXADORES!"', 'n');
  await say('Vai, majestade. — Eu vou atrás da ' + nomeTampa4() + '. Ela foge mais de mim do que de você.', 'lume');
  F.c4s = 2; F.anelTampa4 = true; await fadeOut(12);
  irPara4('capital', 35, 15); G.hora3 = Math.floor(hora3() / 1440) * 1440 + 14 * 60;
}

// ---------- 2. a primeira Audiência ----------
async function pedido4(titulo, quem, fala, ops) {
  await say('* ' + titulo, 'n'); if (fala) await say(fala, quem);
  const r = await escolhaD20('* O que o rei decide?', ops.map(o => ({ curto: o.curto, txt: o.txt + (o.pol ? ' (' + polTxt4(o.pol) + ')' : '') })), 'n');
  const o = ops[r.i]; if (o.pol) aplicaPol4(o.pol); if (o.flag) Object.assign(G.flags, o.flag); if (o.depois) await say(o.depois, o.quem || 'n');
  return r.i;
}
async function audiencia1_4() {
  const F = G.flags; G.humano3 = true;
  cena3(t => bgAudiencia4(t), so7([atorEu(120, 184), atorLume3(150, 184)])); await fadeIn(14);
  if (!F.audTut4) { F.audTut4 = true; await say('[AUDIÊNCIA: cada pedido é uma escolha. Ela mexe nas quatro medidas do reino (TESOURO, ORDEM, CONFIANÇA DOS PILARES e FAMA) e, mais tarde, no que se vê nas ruas. O painel do reino fica na Casa da Moeda e no menu (X).]', 'sis'); }
  await say('* O Salão de Audiências: carvalho de navio, vitral com uma tampa, e um trono que é uma tampa enorme onde você nunca senta. A Neide, de escrivã, abre o livro.', 'n');
  await pedido4('Primeiro pedido: os do 31.', 'osvaldo4', 'Majestade. — Baú. O bonde. Ele vai da muralha até a Estação e para. O porto fica logo ali, e o povo carrega caixote nas costas. Eu quero o trilho até o porto.', [
    { curto: 'Estender o trilho', txt: 'O Tesouro paga a obra.', pol: { tes: -12, fama: 5, ord: 2 }, flag: { bondePorto4: true }, depois: '* O Seu Osvaldo tira o boné e esquece de botar de volta. Os do 31 aplaudem no fundo do Salão.' },
    { curto: 'Cobrar passagem', txt: 'A obra sai, mas a passagem passa a custar um cobre.', pol: { tes: -4, ord: -3, fama: 1 }, flag: { bondePorto4: true, bondePago4: true }, depois: '* "Um cobre?" Alguém resmunga no fundo. Mas a obra sai.' },
    { curto: 'Ainda não', txt: 'O Tesouro guarda o dinheiro para o inverno.', pol: { tes: 4, fama: -4 }, depois: '* O Seu Osvaldo concorda, devagar. Ele já tinha desenhado o trilho até o porto. Ele dobra o desenho e guarda no bolso.' }]);
  await pedido4('Segundo pedido: os do Vale.', 'zacarias', 'A muralha está levando toda a pedra da Pedreira Velha. O pessoal do Vale quer pedra pra telhado e pra chão de casa. Muralha não mora ninguém dentro.', [
    { curto: 'A muralha primeiro', txt: 'Um reino sem muralha é um convite.', pol: { ord: 6, fama: -3 }, flag: { muralha4: true }, depois: '* O Zacarias suspira. "Pedra não tem pressa. Mas telhado pinga." Ele aceita.' },
    { curto: 'As casas primeiro', txt: 'A muralha espera.', pol: { fama: 5, ord: -4 }, flag: { casas4: true }, depois: '* O Zacarias aperta a sua tampa com as duas mãos. A Dona Fia, atrás dele, diz "eu falei".' },
    { curto: 'Metade e metade', txt: 'Dois dias para a muralha, um para as casas.', pol: { tes: -3, ord: 2, fama: 2 }, depois: '* Ninguém fica feliz. Ninguém fica bravo. A Neide anota: "decisão de rei".' }]);
  if (ada4()) {
    await pedido4('Terceiro pedido: a Regência de Auren.', 'enviada4', 'O Chanceler Ilídio Vaz, Regente de Auren, exige prova de vida da Sereníssima. Ele diz que, sem prova, ela está morta. E se ela está morta, a cadeira da Lanterna pode ter dono.', [
      { curto: 'Deixar falar com ela', txt: 'A moça leva a voz da enviada até a estante de baixo.', pol: { pil: 6, ord: 2 }, flag: { adaProva4: true }, depois: '[Ela acordou. Ela disse: "Fala pro Ilídio que eu lembro da cara dele quando era menino. Ele roubava vela." — A enviada ficou branca. É ela.]', quem: 'sis' },
      { curto: 'Recusar', txt: '"Ela dorme. Ninguém acorda quem dorme na minha casa."', pol: { pil: -4, fama: 3 }, flag: { adaRecusa4: true }, depois: '* A enviada fecha o livro. "O Chanceler vai dizer que o baú comeu a Rainha." Lá fora, os Fiéis da Sereníssima aplaudem você. O Chanceler não.' }]);
  } else {
    await pedido4('Terceiro pedido: os da Lanterna.', 'n', '* A senhora do conselho dos que vieram de Auren: "A cadeira da Lanterna está vazia. Somos três mil aqui. Um de nós devia sentar nela. Leve isso ao Conselho dos Pilares."', [
      { curto: 'Levar ao Conselho', txt: 'Defender um dos da Lanterna na cadeira.', pol: { pil: -3, fama: 6 }, flag: { lanternaPedido4: true }, depois: '* O Mercado das Lanternas inteiro vai saber disso antes do anoitecer.' },
      { curto: 'A cadeira não é minha', txt: 'Quem senta ali é o Conselho que decide.', pol: { pil: 5, fama: -3 }, depois: '* A senhora concorda com a cabeça, sem sorrir. "O Chanceler pensa o mesmo. Por isso a gente pediu ao senhor."' }]);
  }
  await say('* A Neide fecha o livro. "Audiência encerrada." E bem baixinho, só para você: "O Otávio pediu para você ir ao Observatório de noite. É lua cheia."', 'n');
  F.c4s = 3; await fadeOut(12); irPara4('capital', 35, 15);
}

// ---------- 3. a lua cheia ----------
async function luaCheia1_4() {
  const F = G.flags;
  if (!['noite', 'madrugada'].includes(fase3())) { const q = await choose('* O Otávio pediu de noite. Esperar a lua subir?', ['Esperar até a noite', 'Ainda não'], 'n'); if (q !== 0) return; await fadeOut(16); G.hora3 = Math.floor(hora3() / 1440) * 1440 + 21 * 60; }
  G.humano3 = false; playMusic && TRACKS.travessia3 && playMusic('travessia3');
  const ot = { x: 70, y: 180, img: t => otavioArt(Math.floor(t / 20)) };
  cena3(t => bgVespera10(t), so7([atorEu(124, 184), ot])); await fadeIn(16);
  await say('* A colina do Observatório. Lá embaixo, o reino aceso em pedra-luz, branco-azulado, sem tremer. Lá em cima, a lua cheia.', 'n');
  await say('Olha isso. — Não, pela luneta. Aquela estrela do Norte. Ela não pisca. Estrela pisca por causa do ar entre ela e a gente. Se não pisca...', 'otavio');
  await say('...não tem ar no caminho.', 'me');
  await say('* Um vinco aparece no ar, do lado da luneta, como uma página dobrada ao meio. E do vinco sai o Dobrador, de rosto liso, sem pressa.', 'n');
  cena3(t => bgVespera10(t), so7([atorEu(124, 184), ot, atDob8(184, 188)]));
  await say('Na lua cheia, onde a cadeira chamar. Eu prometi. — Boa noite, professor. Boa noite, baú. Feliz aniversário para a sua nação.', 'dobrador8');
  await say('Você não veio dar parabéns.', 'me');
  await say('Não. — A geleira do Norte rachou. A pele velha do Sopro do Inverno. Ela devia rachar daqui a trezentos anos. Rachou ontem.', 'dobrador8');
  await say('Todo mundo conhece a profecia. Até as crianças. — "Quando o último Sopro trocar de pele, o que não respirou vai respirar..."', 'dobrador8');
  await say('"...e tudo o que respira vai parar." — Eu sei o resto. Todo mundo sabe o resto. É a parte que ninguém canta.', 'otavio');
  await say('Alguém está prendendo o ar do mundo, baú. Devagar. Um bicho aqui, um barco ali. — Cuide do que é seu. Amanhã alguma coisa sobe o seu rio.', 'dobrador8');
  if (ada4()) await say('E cuide da hóspede. Tem gente lá fora que acha que você comeu um Pilar. Tem gente que acha isso uma ótima ideia.', 'dobrador8');
  await say('[...Ele sabe da Ada. Ele sabe da caixinha. Ele sabe de tudo. Eu não gosto dele. — Eu gosto um pouco dele.]', 'sis');
  await say('* O Dobrador dobra o ar e some. A luneta treme. Por um segundo, o vento para em cima da colina inteira. Depois volta.', 'n');
  F.c4s = 4; await fadeOut(16);
  G.hora3 = (Math.floor(hora3() / 1440) + 1) * 1440 + 7 * 60; irPara4('capital', 54, 50);
  cena3(t => bgCasaBau6(t), so7([atorEu(120, 176)])); await fadeIn(10);
  await say('* De manhã. O sino do porto toca. Não toca as horas: toca sem parar, como se alguém estivesse pendurado na corda.', 'n');
  await fadeOut(10);
}

// ---------- 4. o Colosso do Vau ----------
async function colosso1_4() {
  const F = G.flags; G.humano3 = true; const fil = filhote3();
  cena3(t => bgPorto4(t, false), so7([atorEu(70, 186), atorLume3(40, 186), atorSp('rita', 20, 184)])); await fadeIn(14);
  await say('* O porto inteiro de pé no cais. Os barcos parados no meio do rio. E no meio do rio, saindo da água marrom, uma coisa grande demais.', 'n');
  await say('* Um gigante de lodo e pedra de rio, de juncos nas pernas, com um buraco no peito onde devia ter ar. Os olhos brancos, sem nada dentro. Ele anda devagar. Um passo. Outro. Cada passo, a água em volta para de se mexer.', 'n');
  await say('[É o Colosso do Vau. Ele dorme debaixo do rio desde antes da nação. Ele nunca saiu. — Ele não está respirando.]', 'sis');
  cena3(t => bgPorto4(t, true), so7([atorEu(70, 186), atorLume3(40, 186), atorSp('rita', 20, 184)]));
  await say('* E então o mundo para. Um pássaro, parado no ar, de asa aberta. Uma gota, parada no meio da queda. O barulho do porto some de uma vez, como se alguém tivesse tampado o mundo.', 'n');
  await say('* A Lume está no meio de um passo, de boca aberta, a mão estendida para você. Não pisca. A Rita, com a lança no meio do giro. Ninguém se mexe.', 'n');
  await say('* Só você. Porque você não respira.', 'n');
  await say('[CALMARIA. Tudo o que respira, para. Eles estão vivos, eu consigo ler. Parados. — Você é o único que se mexe aqui dentro.]', 'sis');
  if (fil) await say('* ' + nomeFil4() + ' ainda se mexe. Devagar, com esforço, as asas pesadas. Ela vem do lado do baú. [Ela descende de um Sopro. Ela aguenta um pouco. Não muito.]', 'n');
  await say('[O Colosso é um PRENDIDO: vivo, sem ar. Derrubar ele no golpe é perder ele para sempre. Leve ele até 20% da vida e use SOPRAR, colado nele. Você devolve o ar. — É isso que você é, agora. Uma boca que devolve.]', 'sis');
  await fadeOut(10);
  const party = ['bau', 'filhote'].map(k => G.grupo3.find(m => m.id === k)).filter(Boolean);
  for (const m of party) { m.hp = m.mhp; m.mp = m.mmp; }
  await lutaVila3({ inimigos: ['colosso4'], seed: 4101, bioma: 'estrada', party, calmaria4: true, obrigatoria: true, tensao: 30, hora: 480, bgPerda: t => bgPorto4(t, true) });
  const c = !!(F.salvos4 || 0);
  cena3(t => bgPorto4(t, false), so7([atorEu(70, 186), atorLume3(40, 186), atorSp('rita', 20, 184), fil ? atGaia7(104, 188) : null])); await fadeIn(16);
  if (c) {
    await say('* O Colosso cai sentado no rio, e a água sobe até o cais. E ele RESPIRA. Uma vez, fundo, como quem sai de baixo d\'água depois de mil anos. O peito oco se enche de vento.', 'n');
    await say('Eu... estava... respirando. — Aí parou. Alguém puxou. Lá de cima. Do Norte. Um fôlego tão grande que levou o meu junto.', 'colosso4');
    await say('Obrigado, boca que não engole. — Eu volto para baixo do rio. Eu vou dormir com um olho aberto agora.', 'colosso4');
    await say('* E ele afunda, devagar, sem levantar uma onda. No meio do rio, os barcos voltam a balançar. Os passageiros de um barco de Salgema caem sentados no convés, tossindo, chorando, vivos.', 'n');
  } else {
    await say('* O Colosso cai. E não respira. O lodo do corpo dele escorre para o rio e vira só rio. Não sobra nada para enterrar.', 'n');
    await say('[...Ele não vai acordar. — Os outros, sim. A Calmaria acabou com ele. Olha os barcos.]', 'sis');
    await say('* No meio do rio, os barcos voltam a balançar. Os passageiros de um barco de Salgema caem sentados no convés, tossindo, chorando, vivos.', 'n');
  }
  await say('* A Lume termina o passo que tinha começado. Ela chega em você antes de entender o que aconteceu.', 'n');
  await say('Eu fiquei parada. Eu via tudo e não conseguia... — Você foi sozinho. De novo.', 'lume');
  await say('Não fui sozinho. Você estava olhando.', 'me');
  F.desp4 = true;
  await pedido4('Os Despertados: quarenta e dois passageiros de Salgema e três pescadores do rio, que estavam parados há dias. Ninguém sabe para onde mandar.', 'n', '', [
    { curto: 'Abrigar na Capital', txt: 'Casa, sopa e trabalho na Oficina.', pol: { fama: 6, ord: -4, tes: -5 }, flag: { despCapital4: true }, depois: '* A Dona Fia já está distribuindo cobertor antes de você terminar de falar.' },
    { curto: 'Mandar para as Vilas', txt: 'A Vila do Moinho precisa de braços.', pol: { tes: -2, ord: 3 }, flag: { despVilas4: true }, depois: '* Os Despertados sobem nas carroças. Um deles pergunta: "Lá tem vento?" "Tem." "...Então eu vou."' },
    { curto: 'A Igreja do Fôlego cuida', txt: 'As irmãs pediram para cuidar deles.', pol: { pil: 3, fama: -3 }, flag: { despIgreja4: true }, depois: '* As irmãs de véu azul levam os Despertados para a ilha. Uma delas olha para você de um jeito que você não gosta.' }]);
  // o gancho: o mensageiro-lobo
  cena3(t => bgPorto4(t, false), so7([atorEu(110, 186), { x: 172, y: 184, img: () => fimH13(humano13('loboM').f[0]) }])); await fadeIn(10);
  await say('* No fim do cais, um homem de pele cinza e cabelo de lobo, com a capa da Alcateia de Kaarvo, chegou correndo com uma carta. Ele parou no meio do caminho. Está te olhando.', 'n');
  await say('* Você bate na tampa. Duas vezes rápido, uma devagar. Uma mania. Você faz isso desde que... desde sempre. Quando está nervoso.', 'n');
  await say('* O mensageiro arregala os olhos. A carta escorrega da mão dele.', 'n');
  await say('...Toc-toc... toc? — Ninguém mais faz isso. Ninguém no mundo faz isso. Só o...', 'lobo4');
  await say('* Ele chega mais perto. A voz sai num fio, rouca, como quem fala um nome que não fala há anos.', 'n');
  await say('...' + nomeTerra4() + '?', 'lobo4');
  await fadeOut(30);
  F.c4s = 5; salvar3();
  V.scene = 'card3'; await cartao3(['Fim do Capítulo 1', '', 'Próximo:', 'O Lobo Que Chama pelo Nome'], { n: 220 });
  irPara4('porto', 30, 13); G.humano3 = true;
}
