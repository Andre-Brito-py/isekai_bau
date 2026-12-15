// ================= HUD DE BATALHA REPAGINADO + DADO DE AÇÃO + TESOURO DO BAÚ =================
// Pedido do usuário (jogando a T3 no celular): "a hud está meio confusa; todos começam sem mana; quando andam, trava o fps;
// melhore a aparência do menu de batalha; as mensagens de ação ficam em cima da caixa de diálogo, posicione melhor; dê uma
// repaginada, deixe bem bonito e funcional". E: "o sistema de dados também na luta, sem o jogador girar toda vez: um dado
// rodando rapidinho em cima da cabeça do personagem, com um resultado que afeta habilidades, magias e golpes". E: "ainda
// está como Cuspir Tralha e não como o Tesouro da T3; melhore essa habilidade, na T2 ficou fraquinha".
// LAYOUT (canto de cima, longe do joystick e dos botões A/B do celular):
//   - faixa do topo: RODADA + LINHA DO TEMPO (quem age agora maior, "!" golpe preparado, "Q" quebrado)
//   - logo abaixo, à esquerda: TENSÃO (4 gomos) e a barra de ÂMBAR
//   - coluna da esquerda: um CARTÃO por personagem (rosto, PV, PM, pontos de ação e passos; quem age brilha)
//   - REGISTRO DE AÇÕES no alto, no centro (nunca mais em cima da caixa de diálogo), em pílulas que somem
//   - DICA DO CURSOR em cima da casa apontada (nome e vida de quem está lá, ou o terreno)
//   - mini-mapa no canto de cima à direita, abaixo dos botões do celular
// MENU DE BATALHA: cabeçalho com rosto, PV/PM, pontos de ação e passos; ícone por ação; custos em fichas coloridas
// (amarelo = ação, azul = PM, verde = passos, laranja = Tensão); descrição embaixo do menu.

const HUDC6 = { ac: '#ffd860', pm: '#6ab8ff', pv: '#6ae08a', ten: '#ffb040', bord: '#8fe3d8', ini: '#ff7a7a', fundo: 'rgba(9,12,22,0.86)', fundo2: 'rgba(20,26,44,0.92)' };
const cartoes6 = () => W >= 330;
function barra6(x, y, w, h, f, cor, fundo = '#1a1426') { x = Math.round(x); y = Math.round(y); bx.fillStyle = '#05040a'; bx.fillRect(x - 1, y - 1, w + 2, h + 2); bx.fillStyle = fundo; bx.fillRect(x, y, w, h); const fw = Math.round(w * clamp(f, 0, 1)); if (fw > 0) { bx.fillStyle = cor; bx.fillRect(x, y, fw, h); bx.fillStyle = 'rgba(255,255,255,0.28)'; bx.fillRect(x, y, fw, 1); } }
function rosto6(u, x, y, s) {   // o boneco reduzido, cortado na parte de cima (cabeça e ombros)
  const c = meia(u.spr(0, '', u)); if (!c) return; const k = Math.min(1, (s * 1.4) / c.width, (s * 1.7) / c.height), w = c.width * k, h = c.height * k;
  bx.save(); bx.beginPath(); bx.rect(x, y, s, s); bx.clip(); const esq = typeof olhaEsq3 === 'function' && olhaEsq3(c, u);
  if (esq) { bx.translate(x + s / 2, 0); bx.scale(-1, 1); bx.translate(-(x + s / 2), 0); }
  bx.drawImage(c, Math.round(x + (s - w) / 2), Math.round(y + 1), Math.round(w), Math.round(h)); bx.restore();
}
function filaHud6() { const prox = AR.u.filter(u => u.hp > 0).sort((a, b) => b.vel - a.vel); return [AR.vez, ...AR.fila, ...prox, ...prox].filter(u => u && u.hp > 0); }
function janelaPorCima6(x0, y0, x1, y1) {   // alguma janela (não a de fala) cobre esta área?
  for (const w of UI.stack) { const o = w.o; if (!o || w.type === 'dialog') continue; const X = (o.x || 0) + OXW(), Y = o.y || 0, Wd = o.w || 0, Hd = o.h || 200; if (X < x1 && X + Wd > x0 && Y < y1 && Y + Hd > y0) return true; }
  return false;
}
function desenhaHud6() {
  const t = AR.tk, topoW = W - 76;
  // ---- faixa do topo: rodada + linha do tempo ----
  box(2, 2, 28, 20, { fill: HUDC6.fundo2, edge: HUDC6.bord, bw: 1 }); txt('R' + AR.rodada, 16, 6, { align: 'center', col: '#ffffff' });
  const F = filaHud6(), nT = Math.max(3, Math.min(F.length, 12, Math.floor((topoW - 34) / 17)));
  let fx = 34;
  F.slice(0, nT).forEach((u, i) => {
    const cur = i === 0, s = cur ? 20 : 15, y = cur ? 2 : 4, cor = u.lado === 'p' ? (u.invocada ? '#ffd890' : HUDC6.bord) : HUDC6.ini;
    box(fx, y, s, s + 1, { fill: cur ? 'rgba(70,50,110,0.95)' : HUDC6.fundo, edge: cor, bw: 1 });
    rosto6(u, fx + 1, y + 1, s - 2);
    bx.fillStyle = cor; bx.fillRect(fx + 2, y + s - 1, Math.max(1, Math.round((s - 4) * u.hp / u.mhp)), 1);
    if (u.prep) txt('!', fx + s - 4, y - 2, { col: '#ff4a4a', shadow: true });
    if (u.st.quebra) txt('Q', fx + s - 5, y + s - 9, { col: '#ffffff', shadow: true, sz: 0.75 });
    if (cur) { bx.fillStyle = cor; bx.fillRect(fx + s / 2 - 1, y + s + 3, 3, 2); }
    fx += s + 2;
  });
  if (F.length > nT) txt('…', fx + 1, 8, { col: '#8a9aa8' });
  // ---- tensão + âmbar ----
  const T = AR.tensao || 0, tx = 4, ty = 26;
  box(tx - 2, ty - 2, 82, mocaT3() ? 24 : 20, { fill: HUDC6.fundo, edge: HUDC6.ten, bw: 1 });
  txt('Tensão', tx + 1, ty - 1, { col: HUDC6.ten }); txt(String(Math.floor(T)), tx + 76, ty - 1, { align: 'right', col: T >= 100 ? '#fff0a0' : '#ffe8b0' });
  for (let g = 0; g < 4; g++) { const f = clamp((T - g * 25) / 25, 0, 1); barra6(tx + 2 + g * 19, ty + 12, 17, 3, f, T >= 100 ? (t % 10 < 5 ? '#fff0a0' : HUDC6.ten) : HUDC6.ten); }
  if (mocaT3()) { const a = AR.ambar || 0; barra6(tx + 2, ty + 18, 74, 2, a / 100, a >= 100 ? (t % 12 < 6 ? '#fff0c0' : '#ffd890') : '#d8a850'); }
  // ---- cartões do grupo ----
  if (cartoes6()) {
    const P = AR.u.filter(u => u.lado === 'p' && !u.invocada && !u.capturado && !u.morador7).slice(0, Math.max(3, Math.floor((H - (mocaT3() ? 52 : 48) - 2) / 29)));
    const y0 = mocaT3() ? 52 : 48, cobre = janelaPorCima6(0, y0, 86, y0 + P.length * 29);
    P.forEach((u, i) => {
      const y = y0 + i * 29, cur = AR.vez === u, ko = u.hp <= 0, cor = ko ? '#5a5060' : cur ? '#ffe8b0' : HUDC6.bord;
      box(2, y, 82, 27, { fill: cur ? 'rgba(40,34,70,0.94)' : HUDC6.fundo, edge: cor, bw: 1 });
      if (cur) { bx.fillStyle = '#ffe8b0'; bx.fillRect(2, y + 3, 2, 21); }
      bx.globalAlpha = ko ? 0.35 : 1; rosto6(u, 5, y + 4, 19); bx.globalAlpha = 1;
      barra6(27, y + 15, 54, 3, u.hp / u.mhp, u.hp / u.mhp < 0.3 ? '#ff6a5a' : HUDC6.pv);
      barra6(27, y + 20, 54, 2, (u.mmp || 0) ? u.mp / u.mmp : 0, HUDC6.pm);
      // pontos de ação (losangos) e passos
      const apM = u.apMax || 6; if (cur) for (let j = 0; j < apM; j++) { const px = 27 + j * 5, py = y + 23; bx.fillStyle = j < u.ap ? HUDC6.ac : '#3a3040'; bx.fillRect(px + 1, py, 2, 1); bx.fillRect(px, py + 1, 4, 1); bx.fillRect(px + 1, py + 2, 2, 1); }
      if (!cobre) { const hs = ko ? 'KO' : String(u.hp), cab = 54 - lineW(rich(hs)) - 3; let nm = u.nome.length > 6 ? u.nome.slice(0, 6) : u.nome; while (nm.length > 2 && lineW(rich(nm)) > cab) nm = nm.slice(0, -1); txt(nm, 27, y + 2, { col: ko ? '#7a6a80' : '#f0ecf8' }); txt(hs, 81, y + 2, { align: 'right', col: ko ? '#ff6a6a' : '#c8f0d0' }); }
      const est = Object.keys(EST3).filter(k => u.st[k] && k !== 'revelado' && k !== 'veu').slice(0, 5); est.forEach((k, j) => { bx.fillStyle = '#05040a'; bx.fillRect(58 + j * 5, y + 23, 4, 3); bx.fillStyle = EST3[k].c; bx.fillRect(59 + j * 5, y + 24, 2, 2); });
    });
  }
  // ---- registro de ações: pílulas no alto, no centro ----
  const _tp9 = UI.stack[UI.stack.length - 1], _mx9 = _tp9 && _tp9.o && _tp9.o.batalha6 ? _tp9.o.x + OXW() - 4 : 1e9, _L9 = cartoes6() ? 88 : 0, _R9 = Math.min(topoW, _mx9 > _L9 + 80 ? _mx9 : 1e9);
  const cx = (_L9 + _R9) / 2, L = _mx9 < 1e9 && _mx9 <= _L9 + 80 ? [] : AR.msg.slice(-2);   /* tela estreita: o menu cobre tudo, o registro espera */   /* o registro não passa por baixo do menu da luta */
  { let y = 26; L.forEach(m => { const s = m.s, mxW = _R9 - _L9 - 8, cpl = Math.max(8, Math.floor((mxW - 10) / 6)), al = Math.min(1, m.t / 30);   /* v31: frase longa quebra em até 3 linhas (sem cortar fala) */
    const ls = []; let cur = ''; for (const wd of s.split(' ')) { if ((cur ? cur + ' ' + wd : wd).length > cpl && cur) { ls.push(cur); cur = wd; } else cur = cur ? cur + ' ' + wd : wd; } if (cur) ls.push(cur);
    if (ls.length > 3) { ls.length = 3; ls[2] = ls[2].slice(0, cpl - 1) + '…'; }
    const w = Math.min(mxW, Math.max(...ls.map(l => lineW(rich(l)))) + 12), h = 12 + (ls.length - 1) * 11;
    bx.globalAlpha = al * 0.9; box(cx - w / 2, y, w, h, { fill: 'rgba(12,10,24,0.9)', edge: '#c8b8ff', bw: 1 }); bx.globalAlpha = 1;
    ls.forEach((l, k) => txt(l.length > cpl ? l.slice(0, cpl - 1) + '…' : l, cx, y + 1 + k * 11, { align: 'center', col: '#fff4e0', alpha: al })); y += h + 1; }); }
  // ---- dica do cursor ----
  if (AR.marca && !UI.stack.some(w => w.type === 'dialog')) {
    const o = unidadeEm(AR.cur.x, AR.cur.y), c = AR.m[AR.cur.y][AR.cur.x], X = cx3(AR.cur.x), Y = pyc(AR.cur.x, AR.cur.y) - 30;
    const nomeT = { grama: 'capim', terra: 'terra', agua: 'água', gelo: 'gelo', fogo: 'fogo', queimada: 'queimado', pedra: 'pedra', arvore: 'árvore' }[c.t] || c.t;
    const l1 = o ? o.nome : nomeT + (c.h ? ' · alt ' + c.h : ''), w = Math.max(44, lineW(rich(l1)) + 10), bxX = clamp(X - w / 2, 2, W - w - 2), by = Math.max(46, Y - (o ? 18 : 10));
    box(bxX, by, w, o ? 18 : 12, { fill: 'rgba(9,12,22,0.92)', edge: o ? (o.lado === 'p' ? HUDC6.bord : HUDC6.ini) : '#a8a090', bw: 1 });
    txt(l1, bxX + w / 2, by + 1, { align: 'center', col: o ? (o.lado === 'p' ? '#c8fff4' : '#ffc8c8') : '#e8e0c8', sz: o ? 1 : 0.8 });
    if (o) barra6(bxX + 4, by + 13, w - 8, 2, o.hp / o.mhp, o.lado === 'p' ? HUDC6.pv : '#ff6a6a');
  }
  // ---- os DADOS em cima da cabeça ----
  for (const f of AR.fx6 || []) {
    f.t++; const u = f.u, sp = f.t < 16, c0 = meia(u.spr(0, '', u)), hy = cyu(u) - (c0 ? c0.height : 26) - 10 + (u.anim.dy || 0), x = cxu(u) + (u.anim.dx || 0);
    const al = f.t > 44 ? Math.max(0, (56 - f.t) / 12) : 1, n = sp ? 1 + ((f.t * 7 + f.d) % 20) : f.d, cor = f.d === 20 ? '#ffc030' : f.d === 1 ? '#7a1820' : f.d >= 15 ? '#2f9a6a' : f.d <= 6 ? '#b8602a' : '#4a5aa8';
    bx.globalAlpha = al; desenhaD20(x, hy - (sp ? Math.sin(f.t / 16 * Math.PI) * 6 : 0), 9, sp ? n : f.d, sp ? '#5a5a7a' : cor, sp ? (16 - f.t) / 3 : 0, f.d === 20 && !sp ? 0.5 : 0); bx.globalAlpha = 1;
    if (!sp && f.rot) txt(f.rot, x, hy - 24, { align: 'center', col: f.d === 20 ? '#ffe070' : f.d === 1 ? '#ff6a6a' : f.d >= 15 ? '#8affb0' : '#ffb070', shadow: true, alpha: al });
  }
  if (AR.fx6) AR.fx6 = AR.fx6.filter(f => f.t < 56);
  // ---- arma do Tesouro em cima do baú ----
  for (const u of AR.u) if (u.armaT6 && u.hp > 0 && AR.rodada <= u.armaT6.ate) { const x = cxu(u) + 10, y = cyu(u) - 22 + Math.sin(t / 10) * 2; if (typeof arma9 === 'function') { luz3(x, y, 12, u.armaT6.cor, 0.3 + 0.1 * Math.sin(t / 6)); arma9(u.armaT6.ic, u.armaT6.cor, x, y, -0.6 + Math.sin(t / 14) * 0.15, 1); } else iconeArma6(x, y, u.armaT6); }
}
{ const _dh6 = drawArena3; drawArena3 = function () { _dh6.apply(this, arguments); if (AR) desenhaHud6(); }; }

// ---------- MENU DE BATALHA ----------
const ICO6 = {   // ícones 9x9 (linhas de um "desenho" em texto)
  andar: ['..##.....', '..###....', '..###....', '...##....', '....##...', '....###..', '.....##..', '...####..', '...####..'],
  golpe: ['.......##', '......###', '.....###.', '....###..', '#..###...', '.####....', '..##.....', '.#..#....', '#........'],
  tec: ['....#....', '....#....', '.#.###.#.', '..#####..', '#########', '..#####..', '.#.###.#.', '....#....', '....#....'],
  esp: ['#.......#', '.#..#..#.', '..#.#.#..', '...###...', '#########', '...###...', '..#.#.#..', '.#..#..#.', '#.......#'],
  grim: ['.#######.', '.#.....##', '.#.###.##', '.#.....##', '.#.###.##', '.#.....##', '.#######.', '..######.', '.........'],
  engolir: ['#########', '#.#.#.#.#', '.........', '.........', '.........', '.........', '#.#.#.#.#', '#########', '.........'],
  soltar: ['.##...##.', '.##...##.', '.........', '##.....##', '##.....##', '...###...', '..#####..', '..#####..', '...###...'],
  guardar: ['.#######.', '#########', '###...###', '###...###', '.##...##.', '.###.###.', '..#####..', '...###...', '....#....'],
  dobra: ['..#####..', '.#.....#.', '#..###..#', '#.#...#.#', '#.#.#.#.#', '#.#..#..#', '#..##..#.', '.#.....#.', '..####...'],
  forma: ['...###...', '...###...', '....#....', '.#######.', '....#....', '....#....', '...#.#...', '..#...#..', '.#.....#.'],
  ambar: ['....#....', '...###...', '..##.##..', '.##...##.', '##..#..##', '.##...##.', '..##.##..', '...###...', '....#....'],
  ler: ['.........', '..#####..', '.#.....#.', '#..###..#', '#.#####.#', '#..###..#', '.#.....#.', '..#####..', '.........'],
  item: ['...###...', '....#....', '...###...', '..#...#..', '.#.....#.', '.#######.', '.#######.', '.#######.', '..#####..'],
  guarda: ['.#######.', '#.......#', '#.#####.#', '#.#####.#', '.#.###.#.', '.#.###.#.', '..#.#.#..', '...#.#...', '....#....'],
  fim: ['#########', '.#.....#.', '..#...#..', '...#.#...', '....#....', '...#.#...', '..#...#..', '.#.....#.', '#########'],
  cam: ['.........', '.#######.', '#.......#', '#..###..#', '#..###..#', '#.......#', '.#######.', '.........', '.........'],
  tesouro: ['.#######.', '#########', '#...#...#', '#########', '#..###..#', '#..#.#..#', '#.......#', '#########', '.........']
};
// losango 7x7 com contorno (pontos de AÇÃO)
function losango6(x, y, cor, borda) { const L = [[3, 1], [2, 3], [1, 5], [0, 7], [1, 5], [2, 3], [3, 1]]; L.forEach(([a, n], j) => { bx.fillStyle = borda; bx.fillRect(x + a - 1, y + j, n + 2, 1); }); bx.fillStyle = borda; bx.fillRect(x + 3, y - 1, 1, 1); bx.fillRect(x + 3, y + 7, 1, 1); L.forEach(([a, n], j) => { bx.fillStyle = cor; bx.fillRect(x + a, y + j, n, 1); }); bx.fillStyle = 'rgba(255,255,255,0.55)'; bx.fillRect(x + 3, y + 1, 1, 2); }
function icone6(k, x, y, cor) { const I = ICO6[k] || ICO6.tec; bx.fillStyle = cor; for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) if (I[j][i] === '#') bx.fillRect(x + i, y + j, 1, 1); }
function ficha6(x, y, s, cor) { const w = lineW(rich(s)) + 6; bx.fillStyle = cor; bx.globalAlpha = 0.2; bx.fillRect(Math.round(x - w), y - 1, Math.round(w), 12); bx.globalAlpha = 1; bx.fillStyle = cor; bx.fillRect(Math.round(x - w), y - 1, 1, 12); txt(s, x - 3, y, { align: 'right', col: cor }); return w + 2; }
function fichasCusto6(right, x, y, dis) {
  if (!right) return; let s = String(right), xx = x;
  const put = (v, cor) => { xx -= ficha6(xx, y, v, dis ? '#6a6078' : cor); };
  let m;
  if ((m = s.match(/(\d+)\s*\/\s*(\d+)\s*passos/))) { put(m[1] + '/' + m[2], HUDC6.pv); return; }
  const pm = s.match(/(\d+)\s*PM/), ac = s.match(/(\d+)\s*AÇ/);
  if (pm) put(pm[1] + ' PM', HUDC6.pm); if (ac) put(ac[1] + ' AÇ', HUDC6.ac);
  if (!pm && !ac) put(s, /SUPER|dupla|T\s*\d/.test(s) ? HUDC6.ten : '#b8aecb');
}
function desenhaMenuBatalha6(w) {
  const o = w.o, u = o.batalha6, it = o.items, wd = Math.max(150, o.w), mv = Math.min(it.length, o.maxVis || 10), hh = 40, foot = 42, h = hh + mv * 13 + 6 + foot;
  const x = o.x, y = Math.max(26, Math.min(o.y, 238 - h)); o.w = wd; o.h = h;
  const cor = u.lado === 'p' ? HUDC6.bord : HUDC6.ini;
  box(x, y, wd, h, { fill: 'rgba(10,12,26,0.95)', edge: cor });
  // cabeçalho: rosto, nome, PV/PM, ação e passos
  box(x + 4, y + 4, 26, 26, { fill: 'rgba(40,34,70,0.95)', edge: cor, bw: 1 }); rosto6(u, x + 5, y + 5, 24);
  txt(u.nome, x + 34, y + 3, { col: '#ffffff' }); txt(u.hp + ' PV', x + wd - 6, y + 3, { align: 'right', col: '#c8f0d0' });
  barra6(x + 34, y + 16, wd - 40, 3, u.hp / u.mhp, HUDC6.pv); barra6(x + 34, y + 21, wd - 40, 2, (u.mmp || 0) ? u.mp / u.mmp : 0, HUDC6.pm);
  // AÇÕES bem à vista: losangos grandes + "AÇ 4/6"; o custo da opção marcada pisca nos losangos que ela vai gastar
  { const sel = it[w.idx], mc = sel && !sel.disabled && String(sel.right || '').match(/(\d+)\s*AÇ/), custo = mc ? +mc[1] : 0, pis = Math.floor(AR.tk / 8) % 2;
    txt('AÇ', x + 34, y + 25, { col: HUDC6.ac }); const apM = u.apMax || 6;
    for (let j = 0; j < apM; j++) { const px = x + 50 + j * 10, py = y + 26, cheio = j < u.ap, vai = cheio && j >= u.ap - custo;
      losango6(px, py, cheio ? (vai ? (pis ? '#ffffff' : '#ff9a50') : HUDC6.ac) : '#2a2434', cheio ? '#5a4010' : '#4a4258'); }
  }
  txt(Math.floor(u.mp) + ' PM', x + wd - 6, y + 25, { align: 'right', col: '#a8d0ff' });
  bx.fillStyle = cor; bx.globalAlpha = 0.3; bx.fillRect(x + 4, y + hh - 2, wd - 8, 1); bx.globalAlpha = 1;
  // itens
  for (let i = 0; i < mv && i + w.scroll < it.length; i++) {
    const k = i + w.scroll, item = it[k], sel = k === w.idx, yy = y + hh + i * 13, dis = item.disabled;
    if (sel) { const g = bx.createLinearGradient(x, 0, x + wd, 0); g.addColorStop(0, 'rgba(143,227,216,0.32)'); g.addColorStop(1, 'rgba(143,227,216,0.04)'); bx.fillStyle = g; bx.fillRect(x + 3, yy - 1, wd - 6, 13); bx.fillStyle = cor; bx.fillRect(x + 3, yy - 1, 2, 13); }
    icone6(item.k, x + 8, yy + 1, dis ? '#4a4258' : sel ? '#ffffff' : (item.k === 'fim' ? '#a89ab8' : cor));
    let lb = String(item.label); const cab = Math.floor((wd - 74) / 6); if (lb.length > cab && !lb.includes('{')) lb = lb.slice(0, cab - 1) + '…';
    txt(lb, x + 21, yy, { col: dis ? '#5a5068' : sel ? '#ffffff' : '#d8e0e8' });
    fichasCusto6(item.right, x + wd - 5, yy + 1, dis);
  }
  if (it.length > mv) { if (w.scroll > 0) txt('▲', x + wd - 12, y + hh - 2, { col: '#8a9aa8' }); if (w.scroll + mv < it.length) txt('▼', x + wd - 12, y + hh + mv * 13 - 6, { col: '#8a9aa8' }); }
  // rodapé: a descrição da ação (3 linhas; textos longos viram páginas sozinhas)
  const fy = y + h - foot; bx.fillStyle = 'rgba(30,26,52,0.95)'; bx.fillRect(x + 3, fy, wd - 6, foot - 3); bx.fillStyle = cor; bx.globalAlpha = 0.3; bx.fillRect(x + 3, fy, wd - 6, 1); bx.globalAlpha = 1;
  if (o.desc) { const d = o.desc(w.idx); if (d) { const cols = Math.floor((wd - 14) / 6), Ld = wrapRich(rich(d), cols), pags = Math.ceil(Ld.length / 3);
    if (w._dI !== w.idx) { w._dI = w.idx; w._dP = 0; w._dT = 0; } if (pags > 1 && ++w._dT > 170) { w._dT = 0; w._dP = (w._dP + 1) % pags; }
    Ld.slice(w._dP * 3, w._dP * 3 + 3).forEach((ln, i) => TQ.push({ chars: ln, x: (x + 7 + TXO.x) / TXZ, y: (fy + 3 + i * 12 + TXO.y) / TXZ, n: 1e9, sz: 1 / TXZ }));
    if (pags > 1) for (let p = 0; p < pags; p++) { bx.fillStyle = p === w._dP ? '#ffffff' : '#4a4258'; bx.fillRect(x + wd - 8 - (pags - p) * 4, fy + foot - 7, 2, 2); } } }
}
// AÇÕES também no campo: losangos no chão de quem está agindo, e "-3 AÇ" sobe quando gasta
{ const _dhA = desenhaHud6; desenhaHud6 = function () { _dhA.apply(this, arguments);
  const u = AR.vez; if (!u || u.lado !== 'p' || u.hp <= 0) return; const apM = u.apMax || 6;
  if (u._apV6 != null && u.ap < u._apV6 && AR.vez === u._apQ6) num(u, '-' + (u._apV6 - u.ap) + ' AÇ', HUDC6.ac); u._apV6 = u.ap; u._apQ6 = u;
  const x0 = Math.round(cxu(u) - apM * 3 + 1), y0 = Math.round(cyu(u) + 5);
  bx.fillStyle = 'rgba(8,6,16,0.65)'; bx.fillRect(x0 - 2, y0 - 1, apM * 6 + 3, 7);
  for (let j = 0; j < apM; j++) { const px = x0 + j * 6; bx.fillStyle = j < u.ap ? HUDC6.ac : '#3a3040'; bx.fillRect(px + 1, y0, 3, 1); bx.fillRect(px, y0 + 1, 5, 3); bx.fillRect(px + 1, y0 + 4, 3, 1); }
}; }
{ const _ow6 = openWin; openWin = function (w) { if (w && w.type === 'list' && w.o && w.o.batalha6) w.draw = function () { desenhaMenuBatalha6(this); }; return _ow6.apply(this, arguments); }; }
// o menu nunca fica por cima dos cartões do grupo
mx3 = function (u) { const OX = OXW(); return cxu(u) < W / 2 ? W - OX - 156 : -OX + (cartoes6() ? 88 : 4); };

// ---------- PM: toda luta começa com a mana cheia ----------

// ---------- O DADO DE AÇÃO ----------
// Toda ação do grupo (golpe, técnica, página do grimório) rola um d20 em cima da cabeça de quem age. O número vale para
// acertar (contra a CA) e muda a força: 1 FALHA (x0.6, nada de estado), 2-6 FRACO (x0.85, estados -20), 7-14 normal,
// 15-19 FORTE (x1.2, estados +15), 20 CRÍTICO (golpe x2, magia x1.25, estado garantido, +10 de Tensão).
function nivelDado6(d) { return d === 1 ? { m: 0.6, rot: 'FALHA', est: -999 } : d <= 6 ? { m: 0.85, rot: 'FRACO', est: -20 } : d <= 14 ? { m: 1, rot: '', est: 0 } : d <= 19 ? { m: 1.2, rot: 'FORTE', est: 15 } : { m: 1.25, rot: 'CRÍTICO!', est: 999 }; }
async function dadoAcao6(u) {
  if (!AR || !u || u.lado !== 'p' || AR.auto || (G.op3 && G.op3.dadoLuta === 'manual') || AR.acao6) return AR && AR.acao6;
  let d = 1 + Math.floor(Math.random() * 20); if (u.armaT6 && u.armaT6.sorte && d < 20 && Math.random() < 0.25) d++;
  const N = nivelDado6(d), f = { u, d, t: 0, rot: N.rot }; (AR.fx6 = AR.fx6 || []).push(f);
  sfx('move'); await wait(16); sfx(d === 20 ? 'crit' : d === 1 ? 'miss' : 'select'); if (d === 20) { shake(4); tensao3(10); }
  AR.acao6 = Object.assign({ u, d }, N); await wait(6); return AR.acao6;
}
{ const _at6 = ataque3; ataque3 = async function (a) { if (a && a.lado === 'p' && !AR.acao6) { await dadoAcao6(a); try { return await _at6.apply(this, arguments); } finally { if (AR) AR.acao6 = null; } } return _at6.apply(this, arguments); }; }
{ const _ra6 = rolarAtaque3; rolarAtaque3 = async function (a, d, mag, longe) {
  const A = AR && AR.acao6; if (!A || A.u !== a) return _ra6.apply(this, arguments);
  let vant = false, desv = false; const v = [a.x - d.x, a.y - d.y]; if (v[0] * d.dir[0] + v[1] * d.dir[1] < 0) vant = true; if (alt3(a.x, a.y) > alt3(d.x, d.y)) vant = true; if (d.st.caido && !longe) vant = true; if (a.st.fraco) desv = true; if (vant && desv) vant = desv = false;
  const b = bonusAtq3(a, mag), cd = ca3(d), e = A.d + (vant ? 3 : 0) - (desv ? 3 : 0);
  return { d: A.d, total: e + b, crit: A.d === 20, falhaC: A.d === 1, ok: A.d === 20 || (A.d !== 1 && e + b >= cd) };
}; }
{ const _c6d = calc3; calc3 = function (a, d, pow, mag) { let v = _c6d.apply(this, arguments); const A = AR && AR.acao6; if (A && A.u === a) v = Math.max(1, Math.round(v * (A.d === 20 && !mag ? 1 : A.m))); return v; }; }
{ const _e6d = aplicarEst3; aplicarEst3 = function (u, k, dur, base = 100, quiet) {
  const A = AR && AR.acao6; if (A && u && u.lado !== A.u.lado && A.est) { if (A.est <= -999) return false; base = A.est >= 999 ? 100 : clamp(base + A.est, 5, 100); }
  return _e6d.call(this, u, k, dur, base, quiet);
}; }

// ---------- TESOURO DO BAÚ (no lugar do Cuspe de Tralha) ----------
// Abre a tampa e tira uma ARMA dos tesouros guardados. O DADO decide a raridade. A arma vira a arma do baú por 2 rodadas
// (o golpe básico passa a ser ela) e já ataca na hora o inimigo mais perto ao alcance. Na Arca do Dragão o tesouro é maior
// (+3 na raridade).
const TESOUROS6 = [
  { r: 'COMUM', cor: '#c8c8c8', nm: 'Faca de Cozinha Encantada', min: 1, max: 1, forma: 'unico', pow: 1.3, ic: 'faca', d: 'Corta melhor que devia. A Dona Cotinha ia querer de volta.' },
  { r: 'INCOMUM', cor: '#6ae08a', nm: 'Lança do Farol Velho', min: 1, max: 3, reta: true, forma: 'perfura', pow: 1.25, ic: 'lanca', d: 'Atravessa a linha. Cheira a sal.' },
  { r: 'RARA', cor: '#6ab8ff', nm: 'Machado de Pedra-Luz', min: 1, max: 1, forma: 'largo', pow: 1.5, ic: 'machado', luz: true, d: 'Varre 3 casas e REVELA quem acerta.' },
  { r: 'ÉPICA', cor: '#c870ff', nm: 'A Espada-Ponte', min: 1, max: 2, forma: 'largo', pow: 1.85, ic: 'espada', queima: true, d: 'Do tamanho de uma ponte. Varre 3, alcance 2, QUEIMA.' },
  { r: 'LENDÁRIA', cor: '#ffc030', nm: 'O Cetro do Primeiro Tributo', min: 1, max: 4, forma: 'perfura', pow: 2.3, mag: true, ic: 'cetro', sorte: true, d: 'O ouro mais antigo do mundo. Atravessa 4 casas e dá SORTE no dado.' }
];
function iconeArma6(x, y, A) {
  x = Math.round(x); y = Math.round(y); const c = A.cor; luz3(x, y, 8, c, 0.35); bx.fillStyle = '#120c1c';
  const R = (a, b, w, h, col) => { bx.fillStyle = col; bx.fillRect(x + a, y + b, w, h); };
  if (A.ic === 'faca') { R(-1, -4, 2, 5, '#e8e8f0'); R(-1, 1, 2, 3, '#8a5a30'); }
  else if (A.ic === 'lanca') { R(0, -6, 1, 12, '#8a6a40'); R(-1, -8, 3, 3, '#e8e8f0'); }
  else if (A.ic === 'machado') { R(0, -5, 1, 10, '#8a6a40'); R(1, -5, 4, 4, '#c8f0ff'); R(1, -4, 3, 2, '#ffffff'); }
  else if (A.ic === 'espada') { R(0, -8, 2, 11, '#e8e8f0'); R(-2, 3, 6, 1, '#c89a30'); R(0, 4, 2, 3, '#8a3a2a'); }
  else { R(0, -5, 1, 10, '#e8b030'); R(-2, -8, 5, 3, '#ffd860'); R(-1, -9, 1, 1, '#ff4a4a'); R(1, -9, 1, 1, '#4a8aff'); }
  bx.fillStyle = c; bx.fillRect(x - 3, y + 7, 7, 1);
}
TEC3.tesouro6 = { quem: 'bau', lv: 9, nm: 'Tesouro do Baú', ac: 4, pm: 0, t: 25, rec: 2, alvo: 'si', d: 'Abre a tampa e tira uma ARMA dos tesouros guardados. O DADO decide a raridade (comum, incomum, rara, épica, LENDÁRIA). Ela vira a arma do baú por 2 rodadas e já ataca na hora o inimigo mais perto. Na FORMA HUMANA, empunhada com as mãos: +35% de dano e 3 rodadas.', humanoTb: true,
  run: async (u) => {
    const d = (AR.acao6 && AR.acao6.d) || (1 + Math.floor(Math.random() * 20)), dd = Math.min(20, d + (typeof forma6 === 'function' && forma6() === 'dragao' ? 3 : 0) + (typeof acervoDado9 === 'function' ? acervoDado9() : 0));
    const i = dd >= 20 ? 4 : dd >= 18 ? 3 : dd >= 14 ? 2 : dd >= 8 ? 1 : 0, A = Object.assign({}, TESOUROS6[i]);
    sfx('rune'); for (let j = 0; j < 14; j++) poeira3(cxu(u), cyu(u) - 12, 1, j % 2 ? A.cor : '#ffe8a0', { v: 1.4, g: -0.02 }); AR.fx.push({ k: 'sigilo', x: cxu(u), y: cyu(u) - 14, c: A.cor, t: 0 });
    if (typeof fxTesouro9 === 'function') await fxTesouro9(u, A, i);
    num(u, A.r + '!', A.cor, A.nm); await wait(18);
    if (typeof acervoArma9 === 'function') acervoArma9(u, A);
    A.base9 = A.pow; if (u.humano) { A.pow = +(A.pow * 1.35).toFixed(2); A.nm9 = true; }
    A.ate = AR.rodada + (u.humano ? 3 : 2); u.armaT6 = A; if (i >= 3) shake(6);
    falaArena(G.name + (u.humano ? ' enfia a mão no Vão e puxa: ' : ' tira do fundo: ') + A.nm + ' (' + A.r + '). ' + A.d + (u.humano ? ' Nas mãos: +35% e 1 rodada a mais.' : ''));
    const alvos = AR.u.filter(o => o.lado !== u.lado && o.hp > 0 && podeAtingir3(u, o.x, o.y, A)).sort((a, b) => ad(a, u) - ad(b, u));
    if (alvos.length) await ataque3(u, alvos[0].x, alvos[0].y, 1);
  } };
{ const _ad6 = armaDe; armaDe = function (u) { if (u && u.armaT6 && AR && AR.rodada <= u.armaT6.ate) return u.armaT6; if (u && u.armaT6 && AR && AR.rodada > u.armaT6.ate) { falaArena('O tesouro volta para o fundo do baú.'); u.armaT6 = null; } return _ad6.apply(this, arguments); }; }
{ const _g6t = golpe; golpe = async function (a, d, pow, mag, longe) { const r = await _g6t.apply(this, arguments); const A = a && a.armaT6; if (A && armaDe(a) === A && d && d.hp > 0) { if (A.luz) d.st.revelado = 99; if (A.queima) aplicarEst3(d, 'queimando', 2, 70); } return r; }; }
{ const _tq6 = tecsDe3; tecsDe3 = function (u) { const L = _tq6.apply(this, arguments).filter(k => k !== 'cuspeTralha'); const i = L.indexOf('tesouro6'); if (i > 1) { L.splice(i, 1); L.splice(1, 0, 'tesouro6'); } return L; }; }
