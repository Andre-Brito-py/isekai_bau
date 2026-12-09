// ================= T3: O SIGILO OLHADO (v14) =================
// Pedido do usuário: "um novo sigilo chamado OLHADO, focado em status negativos, são maldições, mas gosto do termo regional
// 'mal olhado'; temática de OLHOS dentro de CÍRCULOS MÁGICOS no céu em cima do alvo para impor os efeitos, que devem ser bem
// variados, dependendo do que se combina (ou só o Olhado); pode ser no capítulo 3 ou 4" (+ imagem: dois círculos rúnicos
// dourados com um olho escuro e íris acesa, pairando no céu).
//  - QUEM ENSINA: DONA ZULMIRA, a benzedeira do Bairro Baixo de Auren (ramo de arruda, copo d'água com carvão). Cap. 3, ao
//    falar com ela no mapa de Auren. Se o jogador não falar, no começo do Cap. 4 ela aparece no portão do vale.
//    "Quem aprende a tirar, aprende a botar. Só não bote em quem não merece."
//  - O SIGILO: pouco dano (60%), muita maldição. Ao lançar, abre um PAR DE OLHOS (cada um num círculo rúnico) NO CÉU em cima de cada alvo, olhando para ele
//    (abre, encara, pisca e fecha). Sozinho = MAU-OLHADO. Com cada elemento, um olhar diferente (tabela OLHADO14).
//  - ESTADOS NOVOS: PRAGA (perde 5% da vida no começo da vez e -15 em todas as resistências) e AZAR (o próximo golpe dele
//    tem 50% de chance de errar).
EST3.praga = { nm: 'Praga', c: '#c84a9a', d: 'Perde 5% da vida no começo da vez; -15 em todas as resistências.' };
EST3.azar = { nm: 'Azar', c: '#a87ae8', d: 'O próximo golpe dele tem 50% de chance de errar.' };
ELX3.olhado = { nm: 'Olhado', c: '#ffb050', tipo: 'sombra', st: null, olhado: true };
ELEM3.olhado = ELX3.olhado;
RAIZ.olhado = 'Oc';
SIG8.olhado = [".........", "..#####..", ".#.....#.", "#..###..#", "#.#.#.#.#", "#..###..#", ".#.....#.", "..#####..", "........."];
const OLHADO14 = {
  '': { nm: 'Mau-Olhado', d: 'FRACO e MARCADO', fx: [['fraco', 2, 85], ['marcado', 2, 100]] },
  olhado: { nm: 'Olho Gordo', d: 'PRAGA, FRACO e MARCADO', fx: [['praga', 3, 85], ['fraco', 2, 85], ['marcado', 2, 100]] },
  brasa: { nm: 'Olho de Brasa', d: 'QUEIMANDO e PRAGA', fx: [['queimando', 3, 80], ['praga', 2, 70]] },
  geada: { nm: 'Olhar Gelado', d: 'CONGELA (55%) e LENTO', fx: [['congelado', 1, 55], ['lento', 2, 90]] },
  seiva: { nm: 'Olho Comprido', d: 'PRAGA e a vida que ela tira cura o seu grupo', fx: [['praga', 3, 80]], extra: 'rouba' },
  faisca: { nm: 'Olhar Fulminante', d: 'TONTO e AZAR', fx: [['tonto', 1, 70], ['azar', 2, 85]] },
  fuligem: { nm: 'Quebranto', d: 'FRACO forte, LENTO e AZAR', fx: [['fraco', 3, 90], ['lento', 2, 70], ['azar', 1, 60]] },
  areia: { nm: 'Cisco no Olho', d: 'AZAR e LIDO', fx: [['azar', 2, 90], ['revelado', 2, 100]] },
  sal: { nm: 'Sal Grosso', d: 'arranca as proteções do alvo e RACHA', fx: [['quebrado', 2, 90]], extra: 'tira' },
  ambar: { nm: 'Olho de Âmbar', d: 'ENRAIZADO e MARCADO', fx: [['enraizado', 2, 80], ['marcado', 2, 100]] },
  sombra: { nm: 'Olho do Breu', d: 'DORME e PRAGA', fx: [['sono', 2, 65], ['praga', 2, 75]] },
  vento: { nm: 'Olhar Torto', d: 'TONTO e o alvo gira para o lado', fx: [['tonto', 1, 75]], extra: 'gira' },
  polvora: { nm: 'Olhar que Estoura', d: 'QUEIMANDO, MARCADO e estoura em quem está colado', fx: [['queimando', 2, 70], ['marcado', 2, 100]], extra: 'estoura' },
  canto: { nm: 'Benzedura', d: 'faz o alvo DORMIR e tira os maus estados de quem está perto de você', fx: [['sono', 1, 60]], extra: 'benze' },
  ceu: { nm: 'Olho do Céu', d: 'LIDO, MARCADO e RACHA', fx: [['revelado', 3, 100], ['marcado', 2, 100], ['quebrado', 1, 80]] },
  vao: { nm: 'Olho do Vão', d: 'puxa, SELA a magia e PRAGA', fx: [['selado', 1, 75], ['praga', 2, 75]], extra: 'puxa' }
};
for (const [k, O] of Object.entries(OLHADO14)) if (k && k !== 'olhado') FUS8[chaveFus8('olhado', k)] = { nm: O.nm, d: 'maldição: ' + O.d };
// ---------- os estados ----------
{ const _tk = tickEst3; tickEst3 = function (u) { _tk.apply(this, arguments); for (const k of ['praga', 'azar']) if (u.st[k] > 0) u.st[k]--; }; }
{ const _rd = resDe3; resDe3 = function (u, tipo) { const r = _rd.apply(this, arguments); return u && u.st && u.st.praga && tipo !== 'puro' ? Math.max(-100, r - 15) : r; }; }
{ const _pv = proximaVez; proximaVez = async function () {
  if (AR && !AR.fimFeito) { while (AR.fila.length && AR.fila[0].hp <= 0) AR.fila.shift(); const u = AR.fila[0];
    if (u && u.st.praga && u.hp > 0) { const d = Math.max(1, Math.round(u.mhp * 0.05)); dano(u, d, '#c84a9a', { tag: 'PRAGA' }); await wait(12); } }
  return _pv.apply(this, arguments); }; }
{ const _g = golpe; golpe = async function (a, d) {
  if (a && a.st && a.st.azar && AR) { a.st.azar = 0; if (Math.random() < 0.5) { num(d, 'ERROU! (AZAR)', '#a87ae8'); sfx('cancel'); await wait(10); return; } }
  return _g.apply(this, arguments); }; }
// ---------- o feitiço ----------
{ const _lp = lancarPagina3; lancarPagina3 = function (u, p, x, y, fator = 1, gratis = false) {
  if (p && (p.e1 === 'olhado' || p.e2 === 'olhado')) { AR.olhado14 = { p, ja: new Set() }; return _lp.call(this, u, p, x, y, fator * 0.6, gratis); }
  return _lp.apply(this, arguments); }; }
{ const _ef = efeitoElem3; efeitoElem3 = function (u, o, E, x, y) {
  if (!(E && E.olhado)) return _ef.apply(this, arguments);
  if (!o || o.hp <= 0 || !AR || !AR.olhado14 || AR.olhado14.ja.has(o)) return;
  const p = AR.olhado14.p; AR.olhado14.ja.add(o);
  const par = p.e1 === 'olhado' ? (p.e2 || '') : p.e1, O = OLHADO14[par] || OLHADO14[''];
  (AR.olhos14 = AR.olhos14 || []).push({ k: 'olho14', u: o, t: 0, c: (ELX3[par] && ELX3[par].c) || '#ffb050', g: p.t === 'g' ? 1.3 : p.t === 'p' ? 0.8 : 1 });
  num(o, O.nm.toUpperCase(), '#ffb050');
  for (const [st, dur, ch] of O.fx) aplicarEst3(o, st, dur, ch);
  if (O.extra === 'rouba') { const h = Math.max(1, Math.round(o.mhp * 0.05)); for (const q of AR.u) if (q.lado === u.lado && q.hp > 0 && ad(q, u) <= 3) { q.hp = Math.min(q.mhp, q.hp + h); num(q, '+' + h, '#8aff9a'); } }
  if (O.extra === 'tira') { let t = false; for (const k of ['vela', 'reflete', 'esquiva', 'contra', 'regen', 'grito']) if (o.st[k]) { o.st[k] = 0; t = true; } if (o.esc && o.escMax) { o.esc = Math.max(0, o.esc - 2); t = true; } if (t) num(o, 'SEM PROTEÇÃO', '#f4f0e8'); }
  if (O.extra === 'gira') { const L = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => andavel(o.x + dx, o.y + dy) && !unidadeEm(o.x + dx, o.y + dy)); if (L.length) { const [dx, dy] = L[Math.floor(Math.random() * L.length)]; o.x += dx; o.y += dy; } }
  if (O.extra === 'estoura') for (const q of AR.u) if (q.hp > 0 && q !== o && q.lado === o.lado && ad(q, o) === 1) dano(q, Math.round(o.mhp * 0.05 + u.atkM * 0.25), '#ff6a3a', { tag: 'OLHO ESTOURA' });
  if (O.extra === 'benze') for (const q of AR.u) if (q.lado === u.lado && q.hp > 0 && ad(q, u) <= 2) limparEst3(q);
  if (O.extra === 'puxa' && !(o.x === x && o.y === y)) puxarPara3(o, x, y);
}; }
// ---------- o OLHO no céu ----------
function olho14(f, cx, cy, k) {   // UM PAR de olhos, cada um no seu círculo rúnico, lado a lado, olhando PARA BAIXO (para o alvo)
  const t = f.t, abre = Math.min(1, t / 10), fecha = t > 62 ? Math.max(0, 1 - (t - 62) / 10) : 1, a = abre * fecha; if (a <= 0) return;
  const R = 15 * k, ry = R * 0.78, c = f.c;
  bx.save(); bx.globalAlpha = Math.min(1, a * 1.2);
  luz3(cx, cy, R * 2.6, '#ffb050', 0.16 * a);
  for (const lado of [-1, 1]) {
    const ox = Math.round(cx + lado * (R + 1)), gira = (t * 0.025) * lado;
    // anéis rúnicos
    bx.strokeStyle = '#ffd890'; bx.lineWidth = 1;
    bx.beginPath(); bx.ellipse(ox, cy, R, ry, 0, 0, 7); bx.stroke();
    bx.beginPath(); bx.ellipse(ox, cy, R - 3, ry - 3, 0, 0, 7); bx.stroke();
    bx.globalAlpha = Math.min(1, a) * 0.5; bx.beginPath(); for (let i = 0; i < 5; i++) { const an = gira + i * 2.513 - 1.57, x = ox + Math.cos(an) * (R - 3), y = cy + Math.sin(an) * (ry - 3); i ? bx.lineTo(x, y) : bx.moveTo(x, y); } bx.closePath(); bx.stroke(); bx.globalAlpha = Math.min(1, a * 1.2);
    bx.fillStyle = '#ffe8b0'; for (let i = 0; i < 16; i++) { const an = gira + i / 16 * 6.283, x = ox + Math.cos(an) * (R - 1.5), y = cy + Math.sin(an) * (ry - 1.5); bx.fillRect(Math.round(x), Math.round(y), 1, 1 + (i % 2)); }
    // o olho: amêndoa escura que abre e pisca
    const ab = (t < 10 ? t / 10 : t > 50 && t < 54 ? 0.12 : t > 62 ? fecha : 1) * ry * 0.42, w = R * 0.78;
    bx.fillStyle = '#100810'; bx.beginPath(); bx.moveTo(ox - w, cy); bx.quadraticCurveTo(ox, cy - ab * 2, ox + w, cy); bx.quadraticCurveTo(ox, cy + ab * 2, ox - w, cy); bx.fill();
    if (ab > 1.2) { const ir = Math.min(ab * 0.95, R * 0.3), px = ox - lado * 1, py = cy + Math.min(ab * 0.45, 2.5);   // olhando para baixo, um pouco para dentro
      bx.fillStyle = '#ff9a40'; bx.beginPath(); bx.arc(px, py, ir + 1, 0, 7); bx.fill(); bx.fillStyle = c; bx.beginPath(); bx.arc(px, py, ir, 0, 7); bx.fill();
      bx.strokeStyle = '#ffe8b0'; bx.beginPath(); bx.arc(px, py, Math.max(1, ir * 0.6), 0, 7); bx.stroke();
      bx.fillStyle = '#fff4d0'; bx.fillRect(Math.round(px - 1), Math.round(py - 1), 2, 2); }
  }
  bx.restore();
}
{ const _da = drawArena3; drawArena3 = function () { const r = _da.apply(this, arguments);
  if (AR && AR.olhos14) for (let i = AR.olhos14.length - 1; i >= 0; i--) { const f = AR.olhos14[i]; f.t++; if (f.t > 74 || !f.u) { AR.olhos14.splice(i, 1); continue; }
    const cx = cxu(f.u), cy = cyu(f.u) - 62 - Math.sin(f.t / 8) * 1.5; olho14(f, Math.round(cx), Math.round(cy), f.g);
    if (f.t >= 20 && f.t <= 26) { bx.save(); bx.strokeStyle = 'rgba(255,200,120,0.45)'; for (const l of [-1, 1]) { bx.beginPath(); bx.moveTo(cx + l * 16 * f.g, cy + 4); bx.lineTo(cxu(f.u), cyu(f.u) - 12); bx.stroke(); } bx.restore(); } }
  return r; }; }

// ---------- quem ensina: DONA ZULMIRA, a benzedeira ----------
HUM13.benz = { h: 42, skin: '#a8704a', hair: '#e8e4e0', hairStyle: 'coque', top: '#2a3a5a', bottom: '#1a2234', apron: '#e8e0d0',
  extra: (P, o) => { if (o.view !== 'b') { P.rect(o.cx + (o.view === 's' ? 2 : 4), o.hcY - 7, 2, 4, '#4a8a3a'); P.p(o.cx + (o.view === 's' ? 3 : 5), o.hcY - 8, '#6ac85a'); } } };
WHO.benz = { name: () => 'Dona Zulmira', portrait: () => memo3('rt14benz', () => { const f = humano13('benz').f[0], c = mk(32, 32), x = c.getContext('2d'); x.fillStyle = '#1a1424'; x.fillRect(0, 0, 32, 32); x.imageSmoothingEnabled = false; x.drawImage(f, 0, 0, 24, 24, 0, 2, 32, 32); return c; }), voice: () => sfx('blip', 330), col: '#f0e0d0' };
NOME12.benz = 'Falar com a benzedeira';
FALA_BAL13.benz = ['Arruda, sal e fé.', 'Hmm... tem olho aí.'];
FALA12.benz = () => [G.flags.olhado14 ? 'Botou olhado em quem não merecia? Não? Então tá. Vai com Deus.' : '...', 'Copo d\'água com carvão: se afunda, tem olhado. O seu afundou três vezes, meu filho.'];
CIDADES12.baixo.npcs.push({ id: 'benzedeira', x: 20, y: 22, p: 'benz', falas: 'benz', rot: [[20, 22, 'sentar', 900, 'down'], [20, 22, 'rezar', 400, 'down']], casa: 1 });
async function benzedeira14(noPortao) {
  if (G.flags.olhado14) return false;
  if (!noPortao) await say('* Uma senhora num banquinho na beira do canal. Ramo de arruda atrás da orelha, um copo d\'água no colo, três carvões no fundo.');
  else await say('* No portão do vale, uma senhora de Auren, de banquinho debaixo do braço e ramo de arruda atrás da orelha. Ela veio a pé. "Você não passou lá. Então eu vim."');
  await say('Chega aqui, meu filho. Não, não precisa abrir a tampa. — Eu já vi. Tem OLHO em cima de você.', 'benz');
  await say('Olho de inveja, olho de cobiça, olho de gente que quer o que você guarda. Muito olho. Você atrai.', 'benz');
  await say('Isso é... coisa de vó?', 'lume');
  await say('É coisa de quem viveu, menina. — Mau-olhado não é feitiço. É o olhar que PESA. E o que pesa, dá para devolver.', 'benz');
  await say('* Ela joga um carvão no copo. Afunda. Joga outro. Afunda. Joga o terceiro. Afunda, e a água fica turva.');
  await say('[...Ela tem razão. Tem um desenho nos olhares que caem em você. Um padrão. — Se eu consigo ler, eu consigo ESCREVER.]', 'sis');
  await say('Quem aprende a tirar, aprende a botar. — Só não bote em quem não merece. O olhado volta para quem bota à toa.', 'benz');
  await say('* Ela desenha um olho no ar com o dedo molhado. No céu em cima do canal, um círculo de letras douradas se abre, e dentro dele um olho escuro que pisca uma vez. Depois some.');
  sfx('rune'); shake(3);
  const Gm = grim3(); if (!Gm.elems.includes('olhado')) Gm.elems.push('olhado');
  const S = selos8(); for (const k of [chaveFus8('olhado', 'fuligem'), chaveFus8('olhado', 'sal'), chaveFus8('olhado', 'canto')]) S[k] = 1;
  G.flags.olhado14 = true;
  await say('[NOVO SIGILO: OLHADO. Maldições: um olho num círculo no céu, em cima do alvo. Pouco dano, muita praga. Sozinho é MAU-OLHADO (Fraco e Marcado). Combinado, cada elemento vira um olhar: QUEBRANTO com Fuligem, SAL GROSSO com Sal, BENZEDURA com Canto (selos que ela ensinou agora); os outros a Ofélia ensina. Estados novos: PRAGA e AZAR. Escreva no Grimório.]', 'sis');
  await say('E reza antes de dormir. Baú também reza. — Vai.', 'benz');
  salvar3(); return true;
}
// falar com ela no mapa (cidade12 chama FALA_ESP12 antes da fala comum)
const FALA_ESP12 = { benzedeira: async () => { if (!G.flags.olhado14) { await benzedeira14(false); return true; } return false; } };
// Cap. 4: se não falou com ela em Auren, ela vem até o vale
{ const _c4 = c4Rachou3; c4Rachou3 = async function () { const r = await _c4.apply(this, arguments); if (!G.flags.olhado14) { cena3(t => bgVale3(t, 'manha'), [atorEu(96, 172), atorLume3(132, 170), { x: 186, y: 176, img: t => humano13('benz').f[Math.floor(t / 30) % 2] }]); await fadeIn(12); await benzedeira14(true); } return r; }; }
