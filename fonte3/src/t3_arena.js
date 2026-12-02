// ================= TEMPORADA 3: COMBATE TÁTICO EM GRADE + O BAÚ DOMADOR (protótipo) =================
// Bíblia (IDEIA DO USUÁRIO PARA A T3: COMBATE TÁTICO EM GRADE + O BAÚ DOMADOR):
//  - arena 9x7 casas; AÇÃO (golpes/feitiços) + PASSOS (andar); LINHA DO TEMPO visível (invocações incluídas).
//  - TRAVAR: sair de perto de inimigo custa +1 passo por inimigo vizinho (a DESTREZA pode escapar de graça).
//  - DIREÇÃO: pelas costas +30%, de lado +12%. EMPURRAR: colisão com pedra/parede/unidade causa dano.
//  - TERRENO: fogo queima grama; frio congela água (vira gelo, andável); faísca na água atinge todos na mesma água.
//  - MAGIA DE CÍRCULO EM ÁREA: tamanho p (1 casa), m (cruz), g (3x3); onde desenhar é estratégia; custa PM.
//  - DEFESAS COM TIMING no turno do inimigo (o ANEL): perfeito 30%, bom 50%.
//  - O BAÚ DOMADOR: ENGOLIR inimigo enfraquecido (captura) e SOLTAR a criatura numa casa vizinha; ela age logo depois
//    do baú, controlada pelo jogador. Inimigos espertos caçam a invocação.
//  - Papéis: o BAÚ é tanque e COBERTURA (Guardar), DOBRA o espaço (o Vão); a RITA segura a linha e empurra; a LUME apoia.
const COLS = 9, ROWS = 7, GX = 12, GY = 30;
const ELEM3 = {
  brasa: { nm: 'Brasa', c: '#ff8a40', f: 1.0 }, geada: { nm: 'Geada', c: '#8fe3ff', f: 0.9 },
  faisca: { nm: 'Faísca', c: '#ffe066', f: 0.95 }, seiva: { nm: 'Seiva', c: '#8aff9a', f: 0, cura: 0.22 }
};
const TAM3 = { p: { nm: 'pequeno', pm: 5, pow: 1.25 }, m: { nm: 'médio', pm: 9, pow: 1.0 }, g: { nm: 'grande', pm: 14, pow: 0.85 } };
let AR = null;
const ad = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const dentro = (x, y) => x >= 0 && y >= 0 && x < COLS && y < ROWS;
const cx3 = x => GX + x * CEL + CEL / 2, cy3 = y => GY + y * CEL + CEL;
function unidadeEm(x, y) { return AR.u.find(u => u.hp > 0 && u.x === x && u.y === y); }
function terreno(x, y) { return AR.t[y][x]; }
function andavel(x, y) { if (!dentro(x, y)) return false; const t = terreno(x, y); return t !== 'pedra' && t !== 'agua'; }
function inimigosDe(u) { return AR.u.filter(o => o.hp > 0 && o.lado !== u.lado); }
function vizinhos(x, y) { return [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [x + a, y + b]).filter(([a, b]) => dentro(a, b)); }
function travados(u, x, y) { return inimigosDe(u).filter(o => ad(o, { x, y }) === 1).length; }
// BFS com custo de passos (travar)
function alcance(u) {
  const D = {}, k = (x, y) => x + ',' + y, Q = [[u.x, u.y, 0]]; D[k(u.x, u.y)] = { c: 0, p: null };
  while (Q.length) {
    Q.sort((a, b) => a[2] - b[2]); const [x, y, c] = Q.shift();
    const sai = travados(u, x, y), custoSair = (x === u.x && y === u.y && u.escapou) ? 0 : sai;
    for (const [a, b] of vizinhos(x, y)) {
      if (!andavel(a, b) || unidadeEm(a, b)) continue;
      const nc = c + 1 + custoSair; if (nc > u.ps) continue;
      if (!D[k(a, b)] || D[k(a, b)].c > nc) { D[k(a, b)] = { c: nc, p: [x, y] }; Q.push([a, b, nc]); }
    }
  }
  return D;
}
function caminho(D, x, y) { const L = []; let n = [x, y]; while (n) { L.unshift(n); const d = D[n[0] + ',' + n[1]]; n = d && d.p; } return L; }

// ---------- montar a luta ----------
function novaUnidade(base, lado, x, y) {
  return Object.assign({ lado, x, y, dir: lado === 'p' ? [1, 0] : [-1, 0], hp: base.mhp, mp: base.mmp || 0, ap: 6, apMax: 6, ps: base.ps || 3, psMax: base.ps || 3, st: {}, anim: { dx: 0, dy: 0, sq: 0, hit: 0, flash: 0 }, ct: 0 }, base);
}
const INIM3 = {
  cacador: { nome: 'Caçador de Dobras', mhp: 420, atkF: 58, atkM: 20, defF: 34, defM: 26, vel: 11, ten: 10, des: 10, ps: 3, ia: 'cacador', alcance: 3, spr: (t, s) => cacadorArt(Math.floor(t / 20), s), h: 46, xp: 40 },
  cao: { nome: 'Cão de Faro', mhp: 260, atkF: 48, atkM: 10, defF: 22, defM: 18, vel: 15, ten: 6, des: 14, ps: 5, ia: 'cao', cap: true, spr: (t, s) => caoFaroArt(Math.floor(t / 10), s), h: 24, xp: 25 }
};
function arena3(cfg) {
  return new Promise(res => {
    const t = []; for (let y = 0; y < ROWS; y++) { t.push([]); for (let x = 0; x < COLS; x++) t[y].push((cfg.mapa && cfg.mapa[y][x]) || 'grama'); }
    AR = { t, u: [], vez: null, fila: [], rodada: 0, cur: { x: 2, y: 3 }, modo: null, msg: [], res, fx: [], hitstop: 0, tut: cfg.tut, tk: 0, capturados: [], fimCb: cfg.fim };
    const ps = cfg.party || G.grupo3.slice(0, 3);
    const posP = cfg.posP || [[1, 3], [0, 2], [0, 4]];
    ps.forEach((m, i) => { const sp = m.id === 'bau' ? sprBau3 : m.id === 'lume' ? sprLume3 : m.id === 'tiago' ? sprTiago3 : sprRita3; AR.u.push(novaUnidade(Object.assign({}, m, { spr: sp, h: m.id === 'bau' ? 30 : 48 }), 'p', posP[i][0], posP[i][1])); });
    for (const [id, x, y] of cfg.inimigos) { const b = INIM3[id]; AR.u.push(novaUnidade(Object.assign({ id, mhp: b.mhp }, b), 'e', x, y)); }
    V.scene = 'arena'; novaRodada();
  });
}
function novaRodada() {
  AR.rodada++;
  AR.fila = AR.u.filter(u => u.hp > 0).sort((a, b) => b.vel - a.vel || (a.lado === 'p' ? -1 : 1));
  // a criatura invocada age logo depois de quem invocou
  const inv = AR.fila.filter(u => u.invocada); for (const c of inv) { AR.fila.splice(AR.fila.indexOf(c), 1); const i = AR.fila.findIndex(u => u.id === 'bau'); AR.fila.splice(i + 1, 0, c); }
  proximaVez();
}
async function proximaVez() {
  if (checarFim()) return;
  while (AR.fila.length && AR.fila[0].hp <= 0) AR.fila.shift();
  if (!AR.fila.length) return novaRodada();
  const u = AR.vez = AR.fila.shift(); u.ap = u.apMax; u.ps = u.psMax; u.escapou = false; u.st.guarda = 0;
  // terreno em chamas queima quem começa a vez em cima
  if (terreno(u.x, u.y) === 'fogo') { const d = Math.round(u.mhp * 0.08); dano(u, d, '#ff8a40'); await wait(20); if (u.hp <= 0) return proximaVez(); }
  if (u.st.atordoado) { u.st.atordoado = 0; falaArena(u.nome + ' está tonto e perde a vez.'); await wait(40); return proximaVez(); }
  AR.cur = { x: u.x, y: u.y };
  if (u.lado === 'e') { await wait(18); await iaTurno(u); return proximaVez(); }
  AR.modo = 'menu';
  if (AR.tut) await tutorial3(u);
  menuVez(u);
}
function checarFim() {
  const ini = AR.u.filter(u => u.lado === 'e' && u.hp > 0).length, ali = AR.u.filter(u => u.lado === 'p' && !u.invocada && u.hp > 0).length;
  if (!ini || !ali) { if (AR.fimFeito) return true; AR.fimFeito = true; const r = AR.res; setTimeout(() => r(ini ? 'lose' : 'win'), 900); falaArena(ini ? 'O grupo caiu.' : 'Vitória!'); return true; }
  return false;
}
function falaArena(s) { AR.msg.push({ s, t: 120 }); if (AR.msg.length > 3) AR.msg.shift(); }

// ---------- a vez do jogador ----------
async function menuVez(u) {
  if (AR.fimFeito) return;
  const itens = [];
  itens.push({ k: 'andar', label: 'Andar', right: u.ps + ' passos', disabled: u.ps <= 0, d: 'Escolha uma casa azul. Sair de perto de inimigo custa +1 passo por inimigo (TRAVAR).' });
  itens.push({ k: 'golpe', label: u.id === 'bau' ? 'Mordida' : u.invocada ? 'Morder' : 'Golpe', right: '3 AÇ', disabled: u.ap < 3, d: 'Ataque na casa vizinha. Pelas costas +30%, de lado +12%.' });
  if (!u.invocada) itens.push({ k: 'magia', label: 'Círculo', right: 'PM', disabled: u.ap < 4 || u.mp < 5, d: 'Desenha um círculo de área (Brasa, Geada, Faísca, Seiva) em p/m/g. Mexe com o terreno.' });
  if (u.id === 'bau') {
    itens.push({ k: 'engolir', label: 'Engolir', right: '4 AÇ', disabled: u.ap < 4, d: 'BAÚ DOMADOR: engole um inimigo vizinho FRACO (40% da vida ou menos, e capturável). Ele vai para o inventário vivo.' });
    itens.push({ k: 'soltar', label: 'Soltar', right: '3 AÇ', disabled: u.ap < 3 || !G.criaturas.length || AR.u.some(o => o.invocada && o.hp > 0), d: 'Abre a tampa e solta uma criatura numa casa vizinha. Ela age logo depois do baú. Uma por vez.' });
    itens.push({ k: 'guardar', label: 'Guardar', right: '2 AÇ', disabled: u.ap < 2, d: 'Cobertura viva: um aliado vizinho leva metade do dano até a próxima vez do baú.' });
    itens.push({ k: 'dobra', label: 'Dobra do Vão', right: '4 AÇ 8 PM', disabled: u.ap < 4 || u.mp < 8, d: 'Abre um Vão e reaparece em qualquer casa livre a até 4 de distância, sem travar. Chama atenção.' });
  }
  if (u.id === 'rita') itens.push({ k: 'investida', label: 'Investida', right: '4 AÇ', disabled: u.ap < 4, d: 'Golpe de lança que EMPURRA 1 casa. Se bater em pedra, parede ou alguém: dano extra.' });
  if (u.id === 'lume') itens.push({ k: 'cantiga', label: 'Cantiga', right: '4 AÇ 10 PM', disabled: u.ap < 4 || u.mp < 10, d: 'Cura 18% de quem estiver a até 2 casas dela.' });
  itens.push({ k: 'fim', label: 'Encerrar vez', d: 'Passa a vez. O que sobrou de ação e passos se perde.' });
  const i = await list({ x: mx3(u), y: 64, w: 112, maxVis: 9, title: u.nome + '  AÇ ' + u.ap + ' · PM ' + Math.floor(u.mp), items: itens, desc: n => itens[n] && itens[n].d, descY: 206 });
  if (i < 0) return menuVez(u);
  const k = itens[i].k;
  if (k === 'fim') return proximaVez();
  if (k === 'andar') { const D = alcance(u); const alvo = await escolherCasa(u, (x, y) => D[x + ',' + y] && !(x === u.x && y === u.y), '#5ab0ff'); if (alvo) await andarAte(u, caminho(D, alvo.x, alvo.y), D[alvo.x + ',' + alvo.y].c); return menuVez(u); }
  if (k === 'golpe') { const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado !== u.lado && ad(o, u) === 1; }, '#ff6a6a'); if (a) { u.ap -= 3; await golpe(u, unidadeEm(a.x, a.y), 1); } return depoisAcao(u); }
  if (k === 'magia') { await circulo3(u); return depoisAcao(u); }
  if (k === 'engolir') { const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado === 'e' && ad(o, u) === 1; }, '#ffd890'); if (a) { u.ap -= 4; await engolir(u, unidadeEm(a.x, a.y)); } return depoisAcao(u); }
  if (k === 'soltar') { const a = await escolherCasa(u, (x, y) => ad({ x, y }, u) === 1 && andavel(x, y) && !unidadeEm(x, y), '#ffd890'); if (a) { u.ap -= 3; await soltar(u, a.x, a.y); } return depoisAcao(u); }
  if (k === 'guardar') { const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado === 'p' && o !== u && ad(o, u) === 1; }, '#8fe3d8'); if (a) { u.ap -= 2; const o = unidadeEm(a.x, a.y); o.st.coberto = u; u.st.guarda = 1; falaArena(u.nome + ' cobre ' + o.nome + '.'); sfx('item'); } return depoisAcao(u); }
  if (k === 'dobra') { const a = await escolherCasa(u, (x, y) => ad({ x, y }, u) <= 4 && ad({ x, y }, u) > 0 && andavel(x, y) && !unidadeEm(x, y), '#c890ff'); if (a) { u.ap -= 4; u.mp -= 8; await dobra(u, a.x, a.y); } return depoisAcao(u); }
  if (k === 'investida') { const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado === 'e' && ad(o, u) === 1; }, '#ff6a6a'); if (a) { u.ap -= 4; const o = unidadeEm(a.x, a.y); await golpe(u, o, 0.9); if (o.hp > 0) await empurrar(u, o); } return depoisAcao(u); }
  if (k === 'cantiga') { u.ap -= 4; u.mp -= 10; sfx('heal'); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 2) { const h = Math.round(o.mhp * 0.18); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); poeira3(cx3(o.x), cy3(o.y) - 20, 6, '#ffe8a0', { g: -0.04 }); } await wait(30); return depoisAcao(u); }
  return menuVez(u);
}
function mx3(u) { return u.x <= 4 ? 124 : 4; }
async function depoisAcao(u) { if (checarFim()) return; if (u.hp <= 0) return proximaVez(); if (u.ap <= 0 && u.ps <= 0) return proximaVez(); return menuVez(u); }

// cursor na grade (analógico/setas + A; B cancela)
function escolherCasa(u, ok, cor) {
  return new Promise(r => {
    AR.marca = { ok, cor }; AR.modo = 'casa';
    let first = null; for (let y = 0; y < ROWS && !first; y++) for (let x = 0; x < COLS && !first; x++) if (ok(x, y)) first = { x, y };
    if (!first) { AR.marca = null; falaArena('Nenhuma casa possível.'); sfx('cancel'); return r(null); }
    const perto = []; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (ok(x, y)) perto.push({ x, y });
    perto.sort((a, b) => ad(a, u) - ad(b, u)); AR.cur = { x: perto[0].x, y: perto[0].y };
    const w = { type: 'grade', update() {
      for (const [k, dx, dy] of [['left', -1, 0], ['right', 1, 0], ['up', 0, -1], ['down', 0, 1]]) if (navp(k)) { AR.cur.x = clamp(AR.cur.x + dx, 0, COLS - 1); AR.cur.y = clamp(AR.cur.y + dy, 0, ROWS - 1); sfx('move'); }
      if (btnp('a')) { if (ok(AR.cur.x, AR.cur.y)) { sfx('select'); closeWin(this); AR.marca = null; r({ x: AR.cur.x, y: AR.cur.y }); } else sfx('cancel'); }
      if (btnp('b')) { sfx('cancel'); closeWin(this); AR.marca = null; r(null); }
    }, draw() { txt('A escolhe · B volta', 120, 214, { align: 'center', col: '#8fe3d8', shadow: true }); } };
    openWin(w);
  });
}
async function andarAte(u, cam, custo) {
  u.ps -= custo; if (travados(u, u.x, u.y)) falaArena(u.nome + ' se solta da marcação (' + travados(u, u.x, u.y) + ' passo a mais).');
  for (let i = 1; i < cam.length; i++) { const [x, y] = cam[i]; u.dir = [Math.sign(x - u.x), Math.sign(y - u.y)]; u.x = x; u.y = y; u.anim.sq = 3; sfx('step'); if (terreno(x, y) === 'grama' && Math.random() < 0.5) poeira3(cx3(x), cy3(y) - 2, 3, '#8ac070'); await wait(7); }
}
// ---------- dano ----------
function fatorDirecao(a, d) {
  const v = [a.x - d.x, a.y - d.y]; // de onde vem o golpe, visto do defensor
  const dot = v[0] * d.dir[0] + v[1] * d.dir[1];
  return dot < 0 ? ['COSTAS', 1.3] : dot === 0 ? ['LADO', 1.12] : ['', 1];
}
function calc3(a, d, pow, mag) {
  const atq = mag ? a.atkM : a.atkF, df = mag ? d.defM : d.defF;
  let v = atq * pow * 3.2 * 60 / (60 + df);
  return Math.max(1, Math.round(v * rand(0.92, 1.08)));
}
function dano(u, d, cor = '#ffffff', o = {}) {
  if (u.st.coberto && u.st.coberto.hp > 0 && u.st.coberto.st.guarda) { d = Math.round(d * 0.5); o.tag = (o.tag ? o.tag + ' ' : '') + 'COBERTO'; }
  u.hp = Math.max(0, u.hp - d); u.anim.hit = 10; u.anim.flash = 6;
  num(u, String(d), cor, o.tag); AR.hitstop = Math.max(AR.hitstop, o.forte ? 7 : 4); shake(o.forte ? 8 : 4);
  poeira3(cx3(u.x), cy3(u.y) - 16, o.forte ? 10 : 6, cor === '#ffffff' ? '#ffe8c8' : cor, { v: 1.4 });
  if (u.hp <= 0) { falaArena(u.nome + ' caiu.'); sfx('ko'); poeira3(cx3(u.x), cy3(u.y) - 10, 14, '#c8c0d8', { v: 1.6 }); }
}
function num(u, s, cor, tag) { AR.fx.push({ k: 'num', x: cx3(u.x), y: cy3(u.y) - (u.h || 30) - 4, s, cor, tag, t: 0 }); }
async function golpe(a, d, pow) {
  a.dir = [Math.sign(d.x - a.x), Math.sign(d.y - a.y)];
  const [lado, f] = fatorDirecao(a, d), crit = Math.random() < a.des / 160;
  a.anim.dx = a.dir[0] * 7; a.anim.dy = a.dir[1] * 5; a.st.atk = 12; sfx('swing'); await wait(6);
  let v = calc3(a, d, pow * f * (crit ? 1.5 : 1), false);
  if (d.lado === 'p' && a.lado === 'e') v = await defesaAnel(d, v);
  dano(d, v, crit ? '#ffe066' : '#ffffff', { tag: [lado, crit ? 'CRÍTICO' : ''].filter(Boolean).join(' '), forte: crit || lado === 'COSTAS' });
  sfx('hit'); await wait(14); a.anim.dx = a.anim.dy = 0;
}
async function empurrar(a, d) {
  const dx = Math.sign(d.x - a.x), dy = Math.sign(d.y - a.y), nx = d.x + dx, ny = d.y + dy;
  if (d.ten > 22 && Math.random() < 0.5) { falaArena(d.nome + ' finca o pé (Tenacidade).'); return; }
  if (!dentro(nx, ny) || terreno(nx, ny) === 'pedra' || unidadeEm(nx, ny)) {
    const o = dentro(nx, ny) ? unidadeEm(nx, ny) : null;
    falaArena('Bate em ' + (o ? o.nome : terreno(nx, ny) === 'pedra' ? 'pedra' : 'parede') + '!'); dano(d, Math.round(d.mhp * 0.1), '#ffb040', { tag: 'BATIDA', forte: true }); if (o) dano(o, Math.round(o.mhp * 0.06), '#ffb040');
    sfx('crit'); await wait(18); return;
  }
  d.x = nx; d.y = ny; sfx('hit'); await wait(10);
  if (terreno(nx, ny) === 'agua') { falaArena(d.nome + ' cai na água!'); d.st.molhado = 2; }
}
// O ANEL (defesa com timing, a herança da série): o anel fecha; aperte A quando ele encostar no alvo
function defesaAnel(d, v) {
  return new Promise(r => {
    const w = { type: 'anel', t: 0, n: 46, update() { this.t++; const raio = 34 * (1 - this.t / this.n) + 4;
      if (btnp('a')) { const e = Math.abs(raio - 12); const q = e <= 3 ? 'perfeito' : e <= 7 ? 'bom' : 'erro'; fecha(this, q); }
      else if (this.t >= this.n) fecha(this, 'erro'); },
      draw() { const x = cx3(d.x), y = cy3(d.y) - 18, raio = 34 * (1 - this.t / this.n) + 4;
        bx.strokeStyle = 'rgba(255,255,255,0.85)'; bx.lineWidth = 2; bx.beginPath(); bx.arc(x, y, 12, 0, 7); bx.stroke();
        bx.strokeStyle = '#ff7aa8'; bx.lineWidth = 2; bx.beginPath(); bx.arc(x, y, raio, 0, 7); bx.stroke(); txt('A!', x, y - 4, { align: 'center', col: '#ffffff', shadow: true }); } };
    function fecha(win, q) { closeWin(win); const m = q === 'perfeito' ? 0.3 : q === 'bom' ? 0.5 : 1; if (q !== 'erro') { sfx(q === 'perfeito' ? 'parry' : 'block'); num(d, q === 'perfeito' ? 'PERFEITO' : 'BOM', q === 'perfeito' ? '#8fe3ff' : '#c8e8ff'); } r(Math.max(1, Math.round(v * m))); }
    openWin(w);
  });
}
// ---------- círculo em área ----------
async function circulo3(u) {
  const els = G.magia3.elems.filter(e => ELEM3[e]);
  const ie = await list({ x: mx3(u), y: 64, w: 112, title: 'Elemento', items: els.map(e => ({ label: ELEM3[e].nm, d: { brasa: 'Fogo: dano; QUEIMA a grama (vira fogo por 2 rodadas).', geada: 'Frio: dano; CONGELA a água (vira gelo andável) e deixa lento.', faisca: 'Raio: dano; na ÁGUA atinge todos na mesma poça (molhados levam mais).', seiva: 'Vida: cura os aliados na área (não fere).' }[e] })), desc: n => ({ brasa: 'Fogo: dano; QUEIMA a grama.', geada: 'Frio: CONGELA a água.', faisca: 'Raio: corre pela ÁGUA.', seiva: 'Cura aliados na área.' })[els[n]], descY: 206 });
  if (ie < 0) return;
  const tams = ['p', 'm', 'g'], it = await list({ x: mx3(u), y: 64, w: 112, title: 'Tamanho do círculo', items: tams.map(k => ({ label: TAM3[k].nm, right: TAM3[k].pm + ' PM', disabled: u.mp < TAM3[k].pm, d: k === 'p' ? '1 casa, mais forte.' : k === 'm' ? 'Cruz de 5 casas.' : 'Quadrado 3x3, mais fraco.' })), desc: n => ['1 casa, mais forte.', 'Cruz de 5 casas.', 'Quadrado 3x3, mais fraco.'][n], descY: 206 });
  if (it < 0) return;
  const el = els[ie], tm = tams[it];
  const area = (x, y) => { const L = [[x, y]]; if (tm === 'm') L.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); if (tm === 'g') for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (a || b) L.push([x + a, y + b]); return L.filter(([a, b]) => dentro(a, b)); };
  AR.areaPrev = area;
  const alvo = await escolherCasa(u, (x, y) => ad({ x, y }, u) <= 4, ELEM3[el].c);
  AR.areaPrev = null; if (!alvo) return;
  u.ap -= 4; u.mp -= TAM3[tm].pm; u.dir = [Math.sign(alvo.x - u.x) || u.dir[0], Math.sign(alvo.y - u.y)];
  await efeitoCirculo(u, el, tm, area(alvo.x, alvo.y));
}
async function efeitoCirculo(u, el, tm, casas) {
  const E = ELEM3[el];
  AR.fx.push({ k: 'circ', casas, c: E.c, t: 0 }); sfx('rune'); await wait(22);
  let alvos = new Set();
  for (const [x, y] of casas) { const o = unidadeEm(x, y); if (o) alvos.add(o); }
  // terreno
  for (const [x, y] of casas) {
    const t = terreno(x, y);
    if (el === 'brasa' && t === 'grama') { AR.t[y][x] = 'fogo'; AR.queima = AR.queima || {}; AR.queima[x + ',' + y] = AR.rodada + 2; }
    if (el === 'geada' && t === 'agua') AR.t[y][x] = 'gelo';
    if (el === 'geada' && t === 'fogo') AR.t[y][x] = 'queimada';
  }
  if (el === 'faisca') { // a faísca corre pela água: todo mundo em pé na água ligada (ou molhado) leva
    const agua = new Set(); const fila = casas.filter(([x, y]) => terreno(x, y) === 'agua');
    while (fila.length) { const [x, y] = fila.shift(); const k = x + ',' + y; if (agua.has(k)) continue; agua.add(k); for (const [a, b] of vizinhos(x, y)) if (terreno(a, b) === 'agua') fila.push([a, b]); }
    for (const k of agua) { const [x, y] = k.split(',').map(Number); for (const [a, b] of vizinhos(x, y)) { const o = unidadeEm(a, b); if (o) alvos.add(o); } AR.fx.push({ k: 'raio', x, y, t: 0 }); }
    if (agua.size) falaArena('A faísca corre pela água!');
  }
  for (const o of alvos) {
    if (E.cura) { if (o.lado === u.lado) { const h = Math.round(o.mhp * E.cura); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); } continue; }
    let v = calc3(u, o, TAM3[tm].pow * E.f * (o.st.molhado && el === 'faisca' ? 1.5 : 1), true);
    if (o.lado === 'p' && u.lado === 'e') v = await defesaAnel(o, v);
    dano(o, v, E.c, { tag: o.st.molhado && el === 'faisca' ? 'MOLHADO' : '' });
    if (el === 'geada') o.ps = Math.max(1, o.ps - 1), o.st.lento = 1;
    await wait(6);
  }
  await wait(20);
}
// ---------- o BAÚ DOMADOR ----------
async function engolir(u, o) {
  u.dir = [Math.sign(o.x - u.x), Math.sign(o.y - u.y)];
  if (!o.cap) { falaArena('Grande demais para caber (ou não quer).'); sfx('cancel'); u.st.atk = 12; await wait(20); return; }
  if (o.hp > o.mhp * 0.4) { falaArena(o.nome + ' ainda está forte demais. Enfraqueça antes (40%).'); sfx('cancel'); u.st.atk = 12; await wait(20); return; }
  if (G.criaturas.length >= 4) { falaArena('O inventário vivo está cheio (4).'); return; }
  u.st.atk = 30; sfx('chomp'); AR.fx.push({ k: 'engole', x: o.x, y: o.y, alvo: u, t: 0 });
  for (let i = 0; i < 14; i++) { o.anim.dx = (cx3(u.x) - cx3(o.x)) * i / 14; o.anim.dy = (cy3(u.y) - cy3(o.y)) * i / 14; o.anim.esc = 1 - i / 14; await wait(1); }
  o.hp = 0; o.capturado = true; AR.capturados.push(o.id);
  G.criaturas.push({ id: o.id, nome: o.nome, lv: 1, xp: 0, quedas: 0 });
  falaArena(o.nome + ' foi ENGOLIDO. Inventário vivo: ' + G.criaturas.length + '/4.'); sfx('item'); poeira3(cx3(u.x), cy3(u.y) - 20, 12, '#ffd890', { g: -0.03 });
  await wait(30);
  if (!G.flags.tutEngolir3) { G.flags.tutEngolir3 = true; await say('[Registrado. ' + o.nome + ' agora mora aqui dentro. Ele está bravo. Ele vai se acostumar. Todo mundo se acostuma com você.]', 'sis'); }
}
async function soltar(u, x, y) {
  let c = G.criaturas[0];
  if (G.criaturas.length > 1) { const i = await list({ x: mx3(u), y: 64, w: 112, title: 'Inventário vivo', items: G.criaturas.map(c => ({ label: c.nome, right: 'nv ' + c.lv })) }); if (i < 0) return; c = G.criaturas[i]; }
  const b = INIM3[c.id];
  const inv = novaUnidade(Object.assign({ id: c.id, nome: c.nome + ' (seu)', mhp: Math.round(b.mhp * (1 + c.lv * 0.1)) }, b, { mhp: Math.round(b.mhp * (1 + c.lv * 0.1)), atkF: Math.round(b.atkF * (1 + c.lv * 0.08) * (1 + (u.dom || 10) / 100)), spr: (t, s) => caoMansoArt(Math.floor(t / 10)), invocada: true, cria: c, ia: null }), 'p', x, y);
  inv.nome = c.nome; AR.u.push(inv);
  const i = AR.fila.indexOf(u); AR.fila.unshift(inv);
  u.st.atk = 24; sfx('door'); AR.fx.push({ k: 'solta', x, y, t: 0 }); poeira3(cx3(x), cy3(y) - 10, 14, '#ffd890', { v: 1.4 });
  falaArena('A tampa abre: ' + c.nome + ' pula para a luta!'); await wait(24);
}
async function dobra(u, x, y) {
  AR.fx.push({ k: 'vao', x: u.x, y: u.y, t: 0 }); sfx('rune'); await wait(16);
  u.x = x; u.y = y; u.escapou = true; AR.fx.push({ k: 'vao', x, y, t: 0 }); await wait(16);
  falaArena('O baú some num Vão e reaparece.');
  for (const e of AR.u) if (e.lado === 'e' && e.hp > 0 && e.id === 'cacador' && !e.viuDobra) { e.viuDobra = true; }
  if (!G.flags.tutDobraVista) { G.flags.tutDobraVista = true; await say('Ali! Ele DOBROU! É ele, é o dobrador! Vivo, ouviram? VIVO!', 'cacador'); }
}
// ---------- IA dos inimigos ----------
async function iaTurno(e) {
  const alvos = AR.u.filter(o => o.lado === 'p' && o.hp > 0);
  if (!alvos.length) return;
  // bíblia: inimigos espertos caçam a invocação; os caçadores querem o BAÚ (vivo) e preferem os mais fracos por perto
  const peso = o => ad(o, e) + (o.invocada ? -3 : 0) + (o.hp / o.mhp) * 2 + (e.id === 'cacador' && o.id === 'bau' ? -1 : 0);
  alvos.sort((a, b) => peso(a) - peso(b));
  const alvo = alvos[0];
  // gancho de corrente (caçador): puxa de longe, em linha reta, até 3 casas
  if (e.ia === 'cacador' && ad(e, alvo) > 1 && ad(e, alvo) <= e.alcance && (e.x === alvo.x || e.y === alvo.y) && e.ap >= 4 && livreEntre(e, alvo)) {
    e.ap -= 4; e.st.atk = 14; e.dir = [Math.sign(alvo.x - e.x), Math.sign(alvo.y - e.y)];
    falaArena(e.nome + ': Gancho de corrente!'); sfx('swing'); AR.fx.push({ k: 'corrente', a: e, b: alvo, t: 0 }); await wait(14);
    let v = calc3(e, alvo, 0.7, false); v = await defesaAnel(alvo, v); dano(alvo, v);
    if (alvo.hp > 0 && alvo.ten < 20 + Math.random() * 10) { const nx = alvo.x - e.dir[0], ny = alvo.y - e.dir[1]; if (andavel(nx, ny) && !unidadeEm(nx, ny)) { alvo.x = nx; alvo.y = ny; falaArena(alvo.nome + ' é PUXADO.'); } } else if (alvo.hp > 0) falaArena(alvo.nome + ' segura firme (Tenacidade).');
    await wait(16);
    if (ad(e, alvo) === 1 && e.ap >= 3 && alvo.hp > 0) { e.ap -= 3; await golpe(e, alvo, 0.8); }
    return;
  }
  // andar até ficar vizinho (de preferência pelas costas)
  if (ad(e, alvo) > 1) {
    const D = alcance(e); let melhor = null, mc = 1e9;
    for (const k in D) { const [x, y] = k.split(',').map(Number); if (terreno(x, y) === 'fogo') continue; const d1 = ad({ x, y }, alvo), costas = (x === alvo.x - alvo.dir[0] && y === alvo.y - alvo.dir[1]) ? -0.5 : 0, sc = d1 * 3 + D[k].c * 0.3 + costas; if (sc < mc) { mc = sc; melhor = [x, y]; } }
    if (melhor && (melhor[0] !== e.x || melhor[1] !== e.y)) await andarAte(e, caminho(D, melhor[0], melhor[1]), D[melhor[0] + ',' + melhor[1]].c);
  }
  if (ad(e, alvo) === 1 && e.ap >= 3) { e.ap -= 3; await golpe(e, alvo, e.id === 'cao' ? 0.9 : 1); if (e.id === 'cao' && e.ap >= 3 && alvo.hp > 0) { e.ap -= 3; await golpe(e, alvo, 0.6); } }
  else { const viz = AR.u.find(o => o.lado === 'p' && o.hp > 0 && ad(o, e) === 1); if (viz && e.ap >= 3) { e.ap -= 3; await golpe(e, viz, 1); } }
}
function livreEntre(a, b) { const dx = Math.sign(b.x - a.x), dy = Math.sign(b.y - a.y); let x = a.x + dx, y = a.y + dy; while (x !== b.x || y !== b.y) { if (!dentro(x, y) || terreno(x, y) === 'pedra' || unidadeEm(x, y)) return false; x += dx; y += dy; } return true; }

// ---------- atualizar e desenhar ----------
function updateArena3() {
  if (!AR) return; AR.tk++;
  if (AR.queima) for (const k in AR.queima) if (AR.rodada >= AR.queima[k]) { const [x, y] = k.split(',').map(Number); if (AR.t[y][x] === 'fogo') AR.t[y][x] = 'queimada'; delete AR.queima[k]; }
  for (const u of AR.u) { const a = u.anim; if (a.hit) a.hit--; if (a.flash) a.flash--; if (a.sq) a.sq--; if (u.st.atk) u.st.atk--; }
  for (const m of AR.msg) m.t--; AR.msg = AR.msg.filter(m => m.t > 0);
}
function drawArena3() {
  if (!AR) return;
  if (AR.hitstop > 0) AR.hitstop--;
  const t = AR.tk;
  bx.fillStyle = '#16121e'; bx.fillRect(0, 0, 240, 240);
  // moldura de mato em volta da arena (parallax leve)
  for (let i = 0; i < 40; i++) { const x = (hash(i, 9, 2) % 260) - 10, y = GY - 8 + (i % 2) * (ROWS * CEL + 8); bx.fillStyle = i % 3 ? '#2a3a24' : '#34482c'; bx.fillRect(x, y, 14, 8); }
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) bx.drawImage(tile3(AR.t[y][x], (x * 7 + y * 3) % 4, Math.floor(t / 10) % 6), GX + x * CEL, GY + y * CEL);
  // grade fina
  bx.fillStyle = 'rgba(0,0,0,0.14)'; for (let x = 0; x <= COLS; x++) bx.fillRect(GX + x * CEL, GY, 1, ROWS * CEL); for (let y = 0; y <= ROWS; y++) bx.fillRect(GX, GY + y * CEL, COLS * CEL, 1);
  // casas possíveis
  if (AR.marca) { const pul = 0.25 + Math.sin(t / 6) * 0.08; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (AR.marca.ok(x, y)) { bx.globalAlpha = pul; bx.fillStyle = AR.marca.cor; bx.fillRect(GX + x * CEL + 1, GY + y * CEL + 1, CEL - 2, CEL - 2); bx.globalAlpha = 1; } }
  if (AR.areaPrev && AR.marca) { for (const [x, y] of AR.areaPrev(AR.cur.x, AR.cur.y)) { bx.globalAlpha = 0.35; bx.fillStyle = '#ffffff'; bx.fillRect(GX + x * CEL + 3, GY + y * CEL + 3, CEL - 6, CEL - 6); bx.globalAlpha = 1; } }
  // vez atual
  if (AR.vez && AR.vez.hp > 0) { const u = AR.vez; bx.strokeStyle = u.lado === 'p' ? '#8fe3d8' : '#ff7a7a'; bx.lineWidth = 1; bx.strokeRect(GX + u.x * CEL + 1.5, GY + u.y * CEL + 1.5, CEL - 3, CEL - 3); }
  // unidades (ordenadas por linha)
  const L = AR.u.filter(u => u.hp > 0 || (u.anim.hit > 0 && !u.capturado)).sort((a, b) => a.y - b.y);
  for (const u of L) {
    const a = u.anim, est = u.st.atk ? 'atk' : '', c = u.spr(t + (u.id.length * 13), est); if (!c) continue;
    let x = cx3(u.x) + (a.dx || 0), y = cy3(u.y) - 2 + (a.dy || 0);
    if (a.hit) x += (a.hit % 2 ? 1 : -1) * 2;
    const resp = Math.sin((t + u.x * 9) / 22) > 0.6 ? 1 : 0, esc = a.esc ?? 1;
    sombra3(x, y + 1, c.width * 0.33 * esc);
    if (u.invocada) luz3(x, y - 8, 18, '#ffd890', 0.25);
    const flip = u.lado === 'e' ? u.dir[0] > 0 : u.dir[0] < 0;
    const w = c.width * esc, h = (c.height - resp + (a.sq ? -1 : 0)) * esc;
    bx.save(); if (flip) { bx.translate(Math.round(x), 0); bx.scale(-1, 1); bx.translate(-Math.round(x), 0); }
    bx.drawImage(c, Math.round(x - w / 2), Math.round(y - h), Math.round(w), Math.round(h));
    if (a.flash) { bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = a.flash / 8; bx.drawImage(c, Math.round(x - w / 2), Math.round(y - h), Math.round(w), Math.round(h)); bx.globalAlpha = 1; bx.globalCompositeOperation = 'source-over'; }
    bx.restore();
    if (u.hp > 0) { const bw = 18, px = Math.round(cx3(u.x) - bw / 2), py = Math.round(cy3(u.y) - 3); bx.fillStyle = '#120c1c'; bx.fillRect(px - 1, py - 1, bw + 2, 4); bx.fillStyle = u.lado === 'p' ? (u.invocada ? '#ffd890' : '#6ae08a') : '#ff6a6a'; bx.fillRect(px, py, Math.round(bw * u.hp / u.mhp), 2);
      // seta de direção
      bx.fillStyle = 'rgba(255,255,255,0.55)'; bx.fillRect(Math.round(cx3(u.x) + u.dir[0] * 10) - 1, Math.round(cy3(u.y) - 9 + u.dir[1] * 6) - 1, 2, 2); }
  }
  // efeitos
  for (const f of AR.fx) {
    f.t++;
    if (f.k === 'num') { const yy = f.y - Math.min(14, f.t * 0.7); txt(f.s, f.x, yy, { align: 'center', col: f.cor, shadow: true, alpha: Math.min(1, (60 - f.t) / 15) }); if (f.tag) txt(f.tag, f.x, yy - 10, { align: 'center', col: '#ffe066', shadow: true, alpha: Math.min(1, (60 - f.t) / 15) }); }
    if (f.k === 'circ') { const p = Math.min(1, f.t / 20); for (const [x, y] of f.casas) { const X = GX + x * CEL + CEL / 2, Y = GY + y * CEL + CEL / 2; bx.strokeStyle = f.c; bx.globalAlpha = 1 - Math.max(0, (f.t - 20) / 20); bx.lineWidth = 1; bx.beginPath(); bx.arc(X, Y, 10 * p, 0, 7); bx.stroke(); bx.beginPath(); bx.arc(X, Y, 6 * p, f.t / 5, f.t / 5 + 4); bx.stroke(); bx.globalAlpha = 1; luz3(X, Y, 20, f.c, 0.4 * (1 - f.t / 40)); } }
    if (f.k === 'raio') { const X = GX + f.x * CEL + 12, Y = GY + f.y * CEL + 12; bx.strokeStyle = '#ffe066'; bx.beginPath(); bx.moveTo(X - 8, Y - 6); bx.lineTo(X, Y + 2); bx.lineTo(X - 3, Y + 4); bx.lineTo(X + 8, Y + 8); bx.stroke(); }
    if (f.k === 'vao' || f.k === 'solta') { const X = cx3(f.x), Y = cy3(f.y) - 14, r = f.k === 'vao' ? 4 + Math.sin(f.t / 32 * Math.PI) * 14 : 4 + f.t; bx.fillStyle = f.k === 'vao' ? '#1a0c30' : 'rgba(255,216,144,0.25)'; bx.beginPath(); bx.ellipse(X, Y, r * 0.6, r, 0, 0, 7); bx.fill(); bx.strokeStyle = f.k === 'vao' ? '#c890ff' : '#ffd890'; bx.beginPath(); bx.ellipse(X, Y, r * 0.6, r, 0, 0, 7); bx.stroke(); luz3(X, Y, 26, f.k === 'vao' ? '#a060ff' : '#ffd890', 0.4); }
    if (f.k === 'corrente') { const X1 = cx3(f.a.x), Y1 = cy3(f.a.y) - 24, X2 = cx3(f.b.x), Y2 = cy3(f.b.y) - 16; bx.fillStyle = '#a8a8b8'; for (let i = 0; i <= 12; i++) bx.fillRect(Math.round(X1 + (X2 - X1) * i / 12), Math.round(Y1 + (Y2 - Y1) * i / 12 + Math.sin(i + f.t) * 1), 2, 2); }
  }
  AR.fx = AR.fx.filter(f => f.t < (f.k === 'num' ? 60 : 40));
  particulas3();
  // luz: amanhecer frio + vinheta (bíblia: camada de luz)
  bx.fillStyle = 'rgba(40,30,80,0.10)'; bx.fillRect(0, 0, 240, 240);
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (AR.t[y][x] === 'fogo') luz3(GX + x * CEL + 12, GY + y * CEL + 12, 30, '#ff8a40', 0.35);
  vinheta3(0.45);
  // cursor
  if (AR.marca) { const X = GX + AR.cur.x * CEL, Y = GY + AR.cur.y * CEL, o = Math.floor(t / 8) % 2; bx.fillStyle = '#ffffff'; for (const [a, b] of [[0, 0], [CEL - 4, 0], [0, CEL - 4], [CEL - 4, CEL - 4]]) { bx.fillRect(X + a - o + (a ? 2 * o : 0), Y + b - o + (b ? 2 * o : 0), 4, 1); bx.fillRect(X + a - o + (a ? 2 * o : 0) + (a ? 3 : 0), Y + b - o + (b ? 2 * o : 0), 1, 4); } const o2 = unidadeEm(AR.cur.x, AR.cur.y); if (o2) txt(o2.nome + '  ' + o2.hp + '/' + o2.mhp, 120, 20, { align: 'center', col: o2.lado === 'p' ? '#8fe3d8' : '#ff9a9a', shadow: true }); }
  // LINHA DO TEMPO
  const fila = [AR.vez, ...AR.fila].filter(u => u && u.hp > 0).slice(0, 8);
  fila.forEach((u, i) => { const X = 6 + i * 22, Y = 4; box(X, Y, 20, 20, { fill: i === 0 ? 'rgba(60,40,90,0.9)' : 'rgba(9,12,22,0.86)', edge: u.lado === 'p' ? (u.invocada ? '#ffd890' : '#8fe3d8') : '#ff7a7a', bw: 1 }); const c = u.spr(0, ''); const s = Math.min(16 / c.width, 16 / c.height); bx.drawImage(c, Math.round(X + 10 - c.width * s / 2), Math.round(Y + 18 - c.height * s), Math.round(c.width * s), Math.round(c.height * s)); });
  if (!AR.marca) txt('Rodada ' + AR.rodada, 234, 8, { align: 'right', col: '#c8c0d8' });
  // mensagens
  AR.msg.forEach((m, i) => txt(m.s, 120, 202 + i * 11 - (AR.msg.length - 1) * 11 + 10, { align: 'center', col: '#e8e0f0', shadow: true, alpha: Math.min(1, m.t / 30) }));
  // painel do ativo
  if (AR.vez && AR.vez.lado === 'p' && !UI.stack.length) { const u = AR.vez; txt(u.nome + '  PV ' + u.hp + '/' + u.mhp + '  PM ' + Math.floor(u.mp) + '  AÇ ' + u.ap + '  passos ' + u.ps, 120, 228, { align: 'center', col: '#ffe8b0', shadow: true }); }
}
// ---------- tutorial na primeira luta ----------
async function tutorial3(u) {
  const T = AR.tut; if (!T) return;
  if (u.id === 'bau' && !T.bau) { T.bau = true;
    await say('[Grade de combate. Cada um tem AÇÃO (golpes, círculos) e PASSOS (andar). A linha do tempo lá em cima diz quem age.]', 'sis');
    await say('[Sair de perto de um inimigo custa um passo a mais por inimigo: ele TRAVA. Golpe pelas COSTAS dói mais. A seta pequena mostra para onde cada um olha.]', 'sis');
    await say('[E o que você faz de melhor: ENGOLIR. O cão de faro, quando estiver fraco, cabe na tampa. Depois você SOLTA ele do nosso lado.]', 'sis');
  } else if (u.id === 'rita' && !T.rita) { T.rita = true; await say('Investida empurra. Se ele bater na pedra, melhor ainda.', 'rita'); }
  else if (u.id === 'lume' && !T.lume) { T.lume = true; await say('Eu fico de longe. Tem água ali: se eu congelar, vira chão. Se alguém jogar faísca... todo mundo molhado leva junto!', 'lume'); }
}
// arena de teste (pelo título)
async function arenaTeste3() {
  const r = await arena3({ mapa: MAPA_CLAREIRA, inimigos: [['cacador', 7, 2], ['cacador', 7, 4], ['cao', 6, 3]] });
  await fadeOut(10); AR = null; V.scene = 'title'; await fadeIn(10);
  await say(r === 'win' ? '* Treino vencido.' : '* Treino perdido. De novo?');
}
const MAPA_CLAREIRA = [
  ['grama', 'grama', 'grama', 'grama', 'grama', 'pedra', 'grama', 'grama', 'grama'],
  ['grama', 'grama', 'grama', 'agua', 'agua', 'grama', 'grama', 'grama', 'grama'],
  ['grama', 'terra', 'grama', 'agua', 'agua', 'agua', 'grama', 'grama', 'grama'],
  ['grama', 'terra', 'terra', 'grama', 'agua', 'grama', 'grama', 'terra', 'grama'],
  ['grama', 'grama', 'terra', 'grama', 'grama', 'grama', 'pedra', 'terra', 'grama'],
  ['grama', 'pedra', 'grama', 'grama', 'grama', 'grama', 'grama', 'grama', 'grama'],
  ['grama', 'grama', 'grama', 'grama', 'pedra', 'grama', 'grama', 'grama', 'grama']];
