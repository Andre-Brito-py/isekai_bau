// ================= VIAGEM RÁPIDA PELO VÃO (pedido do usuário: "a magia espacial de viagem rápida deve ser algo presente
// desde o início da T3"). A dobra que o baú aprendeu na T2 (bíblia T2: o mapa é a MAGIA ESPACIAL dele se manifestando,
// ele "sente o espaço dobrado") agora dobra a ESTRADA: "O QUE O VÃO LEMBRA", um mapa do mundo em pergaminho onde brilham
// os lugares em que ele já esteve. Escolher = a tampa abre, o ar rasga em âmbar e escuro, espiral, e o grupo sai do outro
// lado. Disponível no menu do vale e no portão desde o começo da temporada.
//  - EXPEDIÇÕES pelo Vão: 1 h em vez de 3. Mas magia espacial é raríssima e caçada: 1 em 4 vezes o rasgo CHAMA ATENÇÃO e
//    um Caçador de Dobras entra na luta (ele sentiu o rasgo).
//  - AUREN (depois do Cap. 3): mercado (preço muda com a relação com Auren) e o que a cidade anda dizendo.
//  - O NINHO DO NORTE (depois do Cap. 4): descansar no calor (o grupo cura tudo) e ouvir o Juiz.
//  - Os REINOS do Cap. 6 já estão no mapa, apagados com "?": o Vão só abre para onde o baú já esteve (VIAGEM6.extra).

const VIAGEM6 = {
  vale: { nm: () => nomeVila3() || 'O vale', x: 0.30, y: 0.52, tem: () => true, d: () => 'Casa. A Casa do Baú, a fogueira, a trompa. Você está aqui.' },
  bosque: { nm: () => 'Bosque Velho', x: 0.20, y: 0.40, tem: () => true, d: () => 'Expedição: madeira e couro. Pelo Vão: 1 h em vez de 3.', exp: 'bosque' },
  pedreira: { nm: () => 'Pedreira Abandonada', x: 0.22, y: 0.66, tem: () => true, d: () => 'Expedição: pedra e ferro. Pelo Vão: 1 h em vez de 3.', exp: 'pedreira' },
  estrada: { nm: () => 'Estrada de Auren', x: 0.42, y: 0.56, tem: () => true, d: () => 'Expedição: ferro e couro. Pelo Vão: 1 h em vez de 3.', exp: 'estrada' },
  auren: { nm: () => 'Auren', x: 0.56, y: 0.50, tem: () => !!G.flags.c3Fim3, d: () => 'A capital das lanternas. Mercado e o que a cidade anda dizendo.', run: () => visitaAuren6() },
  ninho: { nm: () => 'O Ninho do Norte', x: 0.46, y: 0.14, tem: () => !!G.flags.c4Fim3, d: () => 'A montanha dos dragões. Calor que cura e um Juiz que fala devagar.', run: () => visitaNinho6() },
  salgema: { nm: () => 'Salgema', x: 0.86, y: 0.42, tem: () => !!G.flags.visto_salgema, d: () => 'A costa do sal.' },
  vidro: { nm: () => 'Floresta de Vidro', x: 0.14, y: 0.84, tem: () => !!G.flags.visto_vidro, d: () => 'Onde nenhuma chama entra.' },
  forja: { nm: () => 'Fundo-de-Forja', x: 0.08, y: 0.22, tem: () => !!G.flags.visto_forja, d: () => 'Debaixo da montanha dos anões.' },
  sul: { nm: () => 'Rota do Sul', x: 0.62, y: 0.88, tem: () => !!G.flags.visto_sul, d: () => 'Desertos e caravanas.' }
};
// o mapa em pergaminho (desenhado uma vez)
function mapaMundo6(w, h) {
  const k = 'mm6' + w + 'x' + h; if (A3[k]) return A3[k];
  const c = mk(w, h), x = c.getContext('2d');
  x.fillStyle = '#e8d8b0'; x.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { x.fillStyle = i % 3 ? 'rgba(160,130,80,0.12)' : 'rgba(255,250,230,0.2)'; x.fillRect((i * 97) % w, (i * 61) % h, 2 + i % 3, 1); }
  // mar a leste (Salgema)
  x.fillStyle = '#9ab8c8'; x.beginPath(); x.moveTo(w * 0.8, 0); for (let i = 0; i <= 20; i++) x.lineTo(w * (0.78 + Math.sin(i * 1.3) * 0.03 + (i / 20) * 0.04), h * i / 20); x.lineTo(w, h); x.lineTo(w, 0); x.fill();
  for (let i = 0; i < 14; i++) { x.strokeStyle = 'rgba(70,110,140,0.5)'; x.beginPath(); const yy = 8 + i * (h / 14); x.moveTo(w * 0.86, yy); x.quadraticCurveTo(w * 0.89, yy - 3, w * 0.92, yy); x.stroke(); }
  // montanhas ao norte e a oeste (Norte, Fundo-de-Forja)
  const mont = (mx, my, s, cor) => { x.fillStyle = cor; x.beginPath(); x.moveTo(mx - s, my); x.lineTo(mx, my - s * 1.2); x.lineTo(mx + s, my); x.fill(); x.fillStyle = '#f4f0e8'; x.beginPath(); x.moveTo(mx - s * 0.3, my - s * 0.85); x.lineTo(mx, my - s * 1.2); x.lineTo(mx + s * 0.3, my - s * 0.85); x.fill(); };
  for (let i = 0; i < 9; i++) mont(w * (0.3 + i * 0.07), h * 0.2 + (i % 2) * 6, 10 + (i % 3) * 3, '#8a8078');
  for (let i = 0; i < 4; i++) mont(w * (0.04 + i * 0.05), h * 0.28 + (i % 2) * 5, 9 + i % 2 * 3, '#7a6a5a');
  // floresta de vidro (sudoeste) e deserto (sul)
  for (let i = 0; i < 18; i++) { const fx = w * (0.05 + (i % 6) * 0.04), fy = h * (0.76 + Math.floor(i / 6) * 0.07); x.fillStyle = i % 2 ? '#a8d8e0' : '#c8e8f0'; x.beginPath(); x.moveTo(fx, fy - 7); x.lineTo(fx + 3, fy); x.lineTo(fx - 3, fy); x.fill(); }
  for (let i = 0; i < 6; i++) { x.strokeStyle = '#c8a060'; x.beginPath(); x.arc(w * (0.5 + i * 0.07), h * 0.95, 8, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); }
  // bosques perto do vale
  for (let i = 0; i < 16; i++) { x.fillStyle = '#6a8a4a'; x.beginPath(); x.arc(w * (0.12 + (i % 5) * 0.03), h * (0.36 + Math.floor(i / 5) * 0.04), 3, 0, 7); x.fill(); }
  // rio e estradas (tracejado)
  x.strokeStyle = '#6a98b0'; x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.38, h * 0.2); x.quadraticCurveTo(w * 0.3, h * 0.5, w * 0.36, h); x.stroke(); x.lineWidth = 1;
  x.setLineDash([3, 3]); x.strokeStyle = '#8a6a3a'; x.beginPath(); x.moveTo(w * 0.30, h * 0.52); x.lineTo(w * 0.56, h * 0.50); x.moveTo(w * 0.56, h * 0.50); x.lineTo(w * 0.86, h * 0.42); x.moveTo(w * 0.56, h * 0.50); x.lineTo(w * 0.46, h * 0.14); x.moveTo(w * 0.56, h * 0.50); x.lineTo(w * 0.62, h * 0.88); x.moveTo(w * 0.30, h * 0.52); x.lineTo(w * 0.14, h * 0.84); x.moveTo(w * 0.30, h * 0.52); x.lineTo(w * 0.08, h * 0.22); x.stroke(); x.setLineDash([]);
  // rosa dos ventos e moldura
  x.strokeStyle = '#8a6a3a'; x.strokeRect(2.5, 2.5, w - 5, h - 5); x.strokeRect(5.5, 5.5, w - 11, h - 11);
  const rx = w - 22, ry = h - 22; x.fillStyle = '#8a3a2a'; x.beginPath(); x.moveTo(rx, ry - 10); x.lineTo(rx + 3, ry); x.lineTo(rx, ry + 10); x.lineTo(rx - 3, ry); x.fill(); x.fillStyle = '#5a4a3a'; x.beginPath(); x.moveTo(rx - 10, ry); x.lineTo(rx, ry - 3); x.lineTo(rx + 10, ry); x.lineTo(rx, ry + 3); x.fill();
  return A3[k] = c;
}
function telaViagem6() {
  return new Promise(res => {
    const ks = Object.keys(VIAGEM6); let i = 0;
    const w = { type: 'viagem6', t: 0,
      update() { this.t++;
        const a = VIAGEM6[ks[i]];
        const mover = (dx, dy) => { let best = -1, bd = 1e9; ks.forEach((k, j) => { if (j === i) return; const b = VIAGEM6[k], vx = b.x - a.x, vy = b.y - a.y, pr = vx * dx + vy * dy; if (pr <= 0.01) return; const d = Math.hypot(vx, vy) - pr * 0.5; if (d < bd) { bd = d; best = j; } }); if (best >= 0) { i = best; sfx('move'); } };
        if (navp('left')) mover(-1, 0); if (navp('right')) mover(1, 0); if (navp('up')) mover(0, -1); if (navp('down')) mover(0, 1);
        if (btnp('a')) { const b = VIAGEM6[ks[i]]; if (!b.tem()) { sfx('cancel'); this.nega = 40; } else { sfx('select'); closeWin(this, ks[i]); } }
        if (btnp('b')) { sfx('cancel'); closeWin(this, null); } },
      draw() {
        const x0 = -OXW() + 8, y0 = 50, mw = W - 16, mh = 142, M = mapaMundo6(mw, mh);
        bx.fillStyle = 'rgba(10,6,20,0.92)'; bx.fillRect(-OXW(), 0, W, H); bx.drawImage(M, x0, y0);
        txt('O QUE O VÃO LEMBRA', x0 + mw / 2, y0 - 13, { align: 'center', col: '#ffd890', shadow: true });
        ks.forEach((k, j) => { const b = VIAGEM6[k], px = x0 + b.x * mw, py = y0 + b.y * mh, tem = b.tem(), sel = j === i;
          if (tem) { luz3(px, py, sel ? 16 : 9, '#ffb040', sel ? 0.5 : 0.3); bx.fillStyle = k === 'vale' ? '#7a1a2a' : '#c89a30'; bx.fillRect(Math.round(px) - 2, Math.round(py) - 2, 5, 5); bx.fillStyle = '#fff0c0'; bx.fillRect(Math.round(px), Math.round(py), 1, 1); if (k === 'vale') { bx.fillStyle = '#2a1a10'; bx.fillRect(Math.round(px) + 3, Math.round(py) - 9, 1, 9); bx.fillStyle = '#7a1a2a'; bx.fillRect(Math.round(px) + 4, Math.round(py) - 9 + Math.round(Math.sin(this.t / 8)), 5, 3); } }
          else { bx.fillStyle = 'rgba(90,70,50,0.6)'; bx.fillRect(Math.round(px) - 2, Math.round(py) - 2, 5, 5); txt('?', px - 2, py - 14, { col: '#8a6a4a' }); }
          if (sel) { const r = 7 + Math.sin(this.t / 6) * 1.5; bx.strokeStyle = tem ? '#ff5a3a' : '#8a7a6a'; bx.beginPath(); bx.arc(px, py, r, 0, 7); bx.stroke(); } });
        const b = VIAGEM6[ks[i]], tem = b.tem();
        bx.fillStyle = 'rgba(20,14,30,0.92)'; bx.fillRect(x0, y0 + mh + 4, mw, 40); bx.strokeStyle = '#c89a30'; bx.strokeRect(x0 + 0.5, y0 + mh + 4.5, mw - 1, 39);
        txt((tem ? b.nm() : '???  ' + b.nm()), x0 + 6, y0 + mh + 8, { col: tem ? '#ffd890' : '#8a7a6a' });
        txt(this.nega > 0 ? (this.nega--, 'O Vão só abre para onde você já esteve.') : (tem ? b.d() : 'Ainda não. O Vão só abre para onde o baú já esteve.'), x0 + 6, y0 + mh + 22, { col: '#e8e0d0', w: mw - 12 });
      } };
    openWin(w).then(res);
  });
}
// o rasgo: âmbar e escuro, espiral, clarão
function rasgoVao6() {
  return new Promise(res => { const w = { type: 'rasgo6', t: 0, update() { if (++this.t >= 70) closeWin(this); },
    draw() { const t = this.t, cx = -OXW() + W / 2, cy = 120, k = Math.min(1, t / 30), sai = Math.max(0, (t - 45) / 25);
      bx.fillStyle = `rgba(10,4,20,${0.3 + k * 0.5})`; bx.fillRect(-OXW(), 0, W, H);
      const hh = 10 + k * 110, ww = 2 + k * 26;
      bx.fillStyle = '#1a0a20'; bx.beginPath(); bx.ellipse(cx, cy, ww, hh, 0, 0, 7); bx.fill();
      bx.strokeStyle = '#ffb040'; bx.lineWidth = 2; bx.beginPath(); bx.ellipse(cx, cy, ww, hh, 0, 0, 7); bx.stroke(); bx.lineWidth = 1;
      for (let i = 0; i < 24; i++) { const a = t / 6 + i * 0.6, r = (1 - ((t * 2 + i * 9) % 60) / 60) * 90; bx.fillStyle = i % 3 ? '#ffd060' : '#c870ff'; bx.fillRect(Math.round(cx + Math.cos(a) * r * (ww / 30 + 0.3)), Math.round(cy + Math.sin(a) * r), 2, 2); }
      luz3(cx, cy, 60 + k * 40, '#ffb040', 0.35 * k);
      if (sai > 0) { bx.globalAlpha = Math.min(1, sai * 1.6); bx.fillStyle = '#fff4d8'; bx.fillRect(-OXW(), 0, W, H); bx.globalAlpha = 1; } } };
    sfx('rune'); shake(6); openWin(w).then(res); });
}
async function viajarVao6() {
  if (!G.flags.tutViagem6) {
    G.flags.tutViagem6 = true;
    await say('[Lembra da dobra? A que você aprendeu lá embaixo, no Vão, e que me fez gritar a primeira vez? — Ela dobra mais do que uma casa de luta. Ela dobra a ESTRADA.]', 'sis');
    await say('[Aqui está o que o Vão lembra: todo lugar onde você já esteve fica brilhando por dentro de você. Escolhe um, abre a tampa, e a gente sai do outro lado.]', 'sis');
    await say('[Só não esquece: dobrador de espaço é a coisa mais rara do mundo, e tem gente que CAÇA isso. Um rasgo no ar chama atenção. — Eu fico de olho. Sempre.]', 'sis');
  }
  const k = await telaViagem6(); if (!k || k === 'vale') return;
  const D = VIAGEM6[k];
  await rasgoVao6(); await fadeOut(8);
  if (D.exp) { VAO6.chamou = Math.random() < 0.25; const h0 = hora3(); await expedicao3(D.exp); if (hora3() - h0 >= 180) G.hora3 = hora3() - 120; VAO6.chamou = false; return 'saiu'; }
  if (D.run) { G.hora3 = hora3() + 60; await D.run(); await rasgoVao6(); await fadeOut(8); return 'saiu'; }
}
const VAO6 = { chamou: false };
{ const _lv6 = lutaVila3; lutaVila3 = async function (cfg) { if (VAO6.chamou && cfg && cfg.inimigos && !cfg.inimigos.includes('cacador')) { cfg = Object.assign({}, cfg, { inimigos: cfg.inimigos.concat(['cacador']) }); VAO6.chamou = false; await say('[O rasgo chamou atenção. Tem um Caçador de Dobras chegando junto. Ele sentiu o Vão abrir, igual cachorro sente trovão.]', 'sis'); } return _lv6.call(this, cfg); }; }
SEDE_EXTRA3.push({ k: 'viagem6', label: 'Dobrar o Vão', d: 'Viagem rápida: abrir a tampa e sair em qualquer lugar onde você já esteve.', run: viajarVao6 });
{ const _vuV = vmUsar; vmUsar = async function (o) {
  if (o.k === 'portao') { const r = await escolhaD20('* O portão do vale. A estrada de pedra some na curva.', [{ curto: 'Sair a pé', txt: 'Expedição pela estrada (3 h).' }, { curto: 'Dobrar o Vão', txt: 'Viagem rápida para onde você já esteve.' }], 'n'); if (r.i === 1) return viajarVao6(); await escolherExpedicao3(); return 'saiu'; }
  return _vuV.apply(this, arguments);
}; }

// ---------- AUREN pelo Vão ----------
async function visitaAuren6() {
  cena3(t => bgAurenRua3(t), [atorEu(100, 178), atorLume3(134, 174)]); await fadeIn(14);
  if (!G.flags.aurenVao6) { G.flags.aurenVao6 = true; await say('* Vocês saem de um beco atrás de uma padaria de Auren. Uma senhora derruba um saco de farinha. Ninguém mais viu. Ela vai contar para todo mundo.'); }
  for (;;) {
    const rel = (G.flags.rel6 && G.flags.rel6.auren) || 0, fator = 1 - rel * 0.1, pr = { frasco: Math.round(55 * fator), tinta: Math.round(38 * fator) };
    const ops = [{ k: 'mercado', label: 'Mercado de Auren', d: 'Frasco ' + pr.frasco + 'c, Tinta ' + pr.tinta + 'c (o preço muda com o que Auren acha do seu território).' }, { k: 'ouvir', label: 'Ouvir a cidade', d: 'O que se diz nas esquinas.' }, { k: 'volta', label: 'Voltar pelo Vão', d: '' }];
    const i = await list({ x: -OXW() + Math.max(6, W - 180), y: 50, w: 170, title: 'Auren · ' + horaFmt3(), items: ops, desc: n => ops[n] && ops[n].d, descY: 200 });
    const k = i < 0 ? 'volta' : ops[i].k; if (k === 'volta') break;
    if (k === 'ouvir') { const L = ['* "Dizem que o baú do cartaz tem uma casa com dentes." "Dizem que tem um DRAGÃO." "Dizem que a casa é o dragão."', '* Um pregoeiro lê um aviso da Coroa: recompensa por informação sobre "dobradores de espaço não registrados". Ele olha para você. Você é um baú. Ele segue lendo.', '* Duas crianças brincam de "ônibus": uma vai na frente fazendo FOOOM e a outra atrás. A mãe manda parar. Elas não param.', '* Na porta da Torre, um aprendiz cola um desenho do moinho de engrenagens. Alguém escreveu embaixo: "IMPOSSÍVEL". Outro alguém riscou e escreveu: "lá tem".', '* As lanternas da avenida brilham como sempre. Perfeitamente como sempre.']; await say(L[(G.flags.aurenOuv6 = (G.flags.aurenOuv6 || 0) + 1) % L.length]); continue; }
    const os = [{ k: 'frasco', label: 'Frasco de Âmbar', right: pr.frasco + 'c' }, { k: 'tinta', label: 'Tinta de Superfície', right: pr.tinta + 'c' }];
    const j = await list({ x: -OXW() + Math.max(6, W - 180), y: 50, w: 170, title: 'Mercado (' + (G.cobres3 || 0) + 'c)', items: os });
    if (j < 0) continue; const it = os[j].k, c = pr[it]; if ((G.cobres3 || 0) < c) { sfx('cancel'); await say('* Falta cobre.'); continue; }
    G.cobres3 -= c; const I = itens3(); I[it] = (I[it] || 0) + 1; sfx('item');
  }
  await fadeOut(10);
}
// ---------- O NINHO pelo Vão ----------
async function visitaNinho6() {
  cena3(t => bgNinho3(t), [atorEu(100, 180), atorLume3(134, 176)].concat(filhote3() ? [{ x: 70, y: 182, img: t => sprFilhote3(t) }] : [])); await fadeIn(14);
  if (!G.flags.ninhoVao6) { G.flags.ninhoVao6 = true; await say('* O rasgo abre no meio do Ninho. Três dragões levantam a cabeça ao mesmo tempo. O Juiz abre um olho. Fecha. "Pelo menos bate na porta, mímico."', 'n'); }
  for (;;) {
    const ops = [{ k: 'calor', label: 'Descansar no calor', d: 'O calor do Ninho fecha qualquer ferida: o grupo inteiro volta com tudo cheio.' }, { k: 'juiz', label: 'Ouvir o Juiz', d: 'Ele fala devagar. Às vezes diz coisa que ninguém mais sabe.' }, { k: 'volta', label: 'Voltar pelo Vão', d: '' }];
    const i = await list({ x: -OXW() + Math.max(6, W - 180), y: 50, w: 170, title: 'O Ninho do Norte', items: ops, desc: n => ops[n] && ops[n].d, descY: 200 });
    const k = i < 0 ? 'volta' : ops[i].k; if (k === 'volta') break;
    if (k === 'calor') { for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; } sfx('heal'); await say('* Vocês deitam na pedra quente. A Lume ronca. O filhote ronca mais alto. Quando levantam, nada mais dói.'); }
    if (k === 'juiz') { const L = [['Antes de nós houve os Sopros. O mundo foi feito com poucos fôlegos. Nós somos o que sobrou do eco.', 'juiz'], ['Uma montanha é uma pele que alguém largou. Não sobe nela sem pedir licença.', 'juiz'], ['Você abre buracos no ar. Isso é coisa muito velha, mímico. Muito velha. Cuidado com quem gosta de buracos.', 'juiz'], ['O filhote cresceu. Você também. Só ele percebe.', 'juiz']]; const [s, w] = L[(G.flags.juizOuv6 = (G.flags.juizOuv6 || 0) + 1) % L.length]; await say(s, w); }
  }
  await fadeOut(10);
}
