// ================= T3: CÂMERA MÓVEL E MAGIA DE VÃO DE MOVIMENTO (v0.5) =================
// Pedido do usuário: "o jogador pode mover a câmera pelo mapa, a fim de visualizar outros elementos da luta" e
// "skills focadas em movimento (talvez só o baú tenha no início, com alguma magia de Vão), para trabalhar essa questão
// de batalha em movimento no mapa".
// CÂMERA: o mapa agora é MAIOR que a tela (até 30x14). A câmera segue quem age e o cursor; no menu, "Olhar o mapa"
//   solta a câmera (direcional anda, A/B volta). Os dois lados começam perto do meio (2-3 vezes de distância).
// VÃO (só o baú, nas duas formas; magia espacial dele desde a T2; custa PM, não Tensão):
//   Dobra do Vão (já existia: reaparece a até 5) · TROCA DE VÃO (troca de lugar com qualquer um a até 5; inimigo
//   testa Tenacidade) · PUXÃO DO VÃO (traz alguém em linha reta, até 4, para colado em você) · EMPURRÃO DO VÃO (joga
//   um inimigo vizinho 3 casas para trás; bater em algo dói e derruba) · PORTAL DO VÃO (abre dois portais ligados por 3
//   rodadas: aliado que pisa num sai no outro, de graça; recarga).
// Os inimigos espertos (caçadores) odeiam dobra: a Rede de Dobra deixa SELADO (sem Vão nem círculos).

// ---------- câmera ----------
const CAM3 = { x: 0, y: 0, tx: 0, ty: 0, livre: false };
tamanhoArena3 = function () { COLS = clamp(Math.floor((W - 20) / CEL) + 6, 18, 30); ROWS = 14; GX = 18; GY = 40; CAM3.x = CAM3.tx = 0; CAM3.y = CAM3.ty = 0; };
const VIEW3 = () => ({ x0: W >= 330 ? 82 : 18, y0: 40, w: W - (W >= 330 ? 86 : 22), h: 240 - 40 - 16 });
function aplicarCam3() {
  const V3 = VIEW3(), mw = COLS * CEL, mh = ROWS * CEL;
  const maxX = Math.max(0, mw - V3.w), maxY = Math.max(0, mh + 12 - V3.h);
  CAM3.tx = clamp(CAM3.tx, 0, maxX); CAM3.ty = clamp(CAM3.ty, -10, maxY);
  CAM3.x += (CAM3.tx - CAM3.x) * 0.2; CAM3.y += (CAM3.ty - CAM3.y) * 0.2;
  if (Math.abs(CAM3.tx - CAM3.x) < 0.5) CAM3.x = CAM3.tx; if (Math.abs(CAM3.ty - CAM3.y) < 0.5) CAM3.y = CAM3.ty;
  GX = Math.round(mw < V3.w ? V3.x0 + (V3.w - mw) / 2 : V3.x0 - CAM3.x);
  GY = Math.round(V3.y0 + 10 - CAM3.y);
}
function focarCam3(x, y, margem = 48) {
  const V3 = VIEW3(), px = x * CEL + CEL / 2, py = y * CEL;
  if (px - CAM3.tx < margem) CAM3.tx = px - margem; if (px - CAM3.tx > V3.w - margem) CAM3.tx = px - V3.w + margem;
  if (py - CAM3.ty < margem * 0.6) CAM3.ty = py - margem * 0.6; if (py - CAM3.ty > V3.h - margem * 0.9) CAM3.ty = py - V3.h + margem * 0.9;
}
{ const _dr = drawArena3; drawArena3 = function () {
  if (AR) {
    if (!CAM3.livre) { if (AR.marca) focarCam3(AR.cur.x, AR.cur.y); else if (AR.vez && AR.vez.hp > 0) focarCam3(AR.vez.x, AR.vez.y, 70); }
    aplicarCam3();
  }
  _dr.apply(this, arguments);
  if (AR && CAM3.livre) { txt('OLHANDO O MAPA · direcional move · A/B volta', W / 2, 228, { align: 'center', col: '#8fe3d8', shadow: true }); }
  // mini-mapa (canto de baixo à direita): onde está cada um e o que a tela mostra
  if (AR) { const s = 2, mw = COLS * s, mh = ROWS * s, X = W - mw - 6, Y = 34; bx.fillStyle = 'rgba(9,12,22,0.75)'; bx.fillRect(X - 2, Y - 2, mw + 4, mh + 4);
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const t = AR.m[y][x].t; bx.fillStyle = t === 'agua' ? '#2f6aa8' : t === 'arvore' ? '#245a30' : t === 'pedra' ? '#7a7a84' : t === 'fogo' ? '#ff8a40' : AR.m[y][x].h ? '#5a8a4a' : '#3e6a36'; bx.fillRect(X + x * s, Y + y * s, s, s); }
    for (const u of AR.u) if (u.hp > 0) { bx.fillStyle = u.lado === 'p' ? (u.invocada ? '#ffd890' : '#8fe3d8') : '#ff5a5a'; bx.fillRect(X + u.x * s, Y + u.y * s, s, s); }
    const V3 = VIEW3(); bx.strokeStyle = 'rgba(255,255,255,0.7)'; bx.strokeRect(X + Math.round((V3.x0 - GX) / CEL * s) + 0.5, Y + Math.round((V3.y0 + 10 - GY) / CEL * s) + 0.5, Math.round(V3.w / CEL * s), Math.round(V3.h / CEL * s)); }
}; }
async function olharMapa3() {
  CAM3.livre = true;
  await new Promise(r => { openWin({ type: 'camera', update() {
    const sp = 4; if (KEYS.left) CAM3.tx -= sp; if (KEYS.right) CAM3.tx += sp; if (KEYS.up) CAM3.ty -= sp; if (KEYS.down) CAM3.ty += sp;
    if (btnp('a') || btnp('b')) { closeWin(this); r(); }
  }, draw() {} }); });
  CAM3.livre = false;
}
// largada: os dois lados perto do meio do mapa (mapa grande, mas a luta começa logo)
{ const _a3 = arena3; arena3 = function (cfg) {
  const p = _a3.apply(this, arguments);
  if (AR && !cfg.posFixa) {
    const mid = Math.floor(ROWS / 2), c0 = Math.floor(COLS / 2) - 6, c1 = Math.floor(COLS / 2) + 5;
    const ps = AR.u.filter(u => u.lado === 'p'), es = AR.u.filter(u => u.lado === 'e');
    for (const u of AR.u) { u.x = -9; u.y = -9; }
    [[c0, mid], [c0 - 1, mid - 2], [c0 - 1, mid + 2], [c0, mid + 3]].slice(0, ps.length).forEach(([x, y], i) => { const [a, b] = livrePerto3(x, y); ps[i].x = a; ps[i].y = b; });
    es.forEach((u, i) => { const col = c1 + (i % 3) + (u.id === 'besteiro' ? 2 : 0), row = clamp(mid + Math.round((i - (es.length - 1) / 2) * 1.7), 0, ROWS - 1); const [a, b] = livrePerto3(col, row); u.x = a; u.y = b; });
    focarCam3(ps[0].x, ps[0].y, 90); CAM3.x = CAM3.tx; CAM3.y = CAM3.ty;
  }
  return p;
}; }
// o gerador: caminho garantido entre as largadas novas
{ const _gb = gerarBioma3; gerarBioma3 = function (bioma, seed) {
  _gb.apply(this, arguments);
  const mid = Math.floor(ROWS / 2), c0 = Math.floor(COLS / 2) - 6, c1 = Math.floor(COLS / 2) + 5;
  for (const [x0, x1] of [[c0 - 2, c0 + 1], [c1 - 1, c1 + 4]]) for (let y = mid - 3; y <= mid + 3; y++) for (let x = Math.max(0, x0); x <= Math.min(COLS - 1, x1); x++) { const c = AR.m[y][x]; if (c.t !== 'grama' && c.t !== 'terra') c.t = 'grama'; c.h = Math.min(c.h, 1); }
  if (!caminhoExiste3(c0, mid, c1, mid)) for (let x = c0; x <= c1; x++) { const c = AR.m[mid][x]; if (c.t === 'agua') c.t = 'gelo'; else if (!andavel(x, mid)) c.t = 'grama'; c.h = 0; }
}; }

// ---------- MAGIA DE VÃO DE MOVIMENTO (só o baú, nas duas formas) ----------
function vaoFx3(x, y) { AR.fx.push({ k: 'vao', x, y, t: 0 }); for (let i = 0; i < 8; i++) poeira3(cx3(x) + rand(-6, 6), pyc(x, y) - rand(2, 18), 1, i % 2 ? '#c890ff' : '#f4ecff', { g: -0.02, v: 0.5, life: 40 }); }
async function teleporta3(o, x, y) { vaoFx3(o.x, o.y); sfx('rune'); await wait(10); o.x = x; o.y = y; vaoFx3(x, y); await wait(10); if (terreno(x, y) === 'fogo') aplicarEst3(o, 'queimando', 2, 100, true); await checarMinas3(o); }
Object.assign(TEC3, {
  trocaVao: { quem: 'bau', ambos: true, nm: 'Troca de Vão', ac: 3, pm: 10, alc: [1, 5], alvo: 'qualquer', vao: true, d: 'Troca de lugar com QUALQUER um a até 5 (aliado: de graça; inimigo: teste de Tenacidade). Tira aliado do sufoco, joga inimigo no fogo ou no glifo.',
    run: async (u, o) => { if (o.lado !== u.lado && Math.random() * 100 >= chanceEstado3(o, 85)) { num(o, 'RESISTIU', '#c8c0d8'); return; } const ux = u.x, uy = u.y, ox = o.x, oy = o.y; vaoFx3(ux, uy); vaoFx3(ox, oy); sfx('rune'); await wait(12); u.x = ox; u.y = oy; o.x = ux; o.y = uy; u.escapou = true; await wait(8); for (const q of [u, o]) { if (terreno(q.x, q.y) === 'fogo') aplicarEst3(q, 'queimando', 2, 100, true); await checarMinas3(q); } falaArena('Troca de Vão!'); } },
  puxaoVao: { quem: 'bau', ambos: true, nm: 'Puxão do Vão', ac: 2, pm: 8, alc: [2, 4], reta: true, alvo: 'qualquer', vao: true, d: 'Traz alguém em linha reta (até 4) para colado em você. Aliado em perigo vem para perto; inimigo de longe vem para a boca.',
    run: async (u, o) => { if (o.lado !== u.lado && Math.random() * 100 >= chanceEstado3(o, 90)) { num(o, 'RESISTIU', '#c8c0d8'); return; } const dx = Math.sign(o.x - u.x), dy = Math.sign(o.y - u.y); let nx = u.x + dx, ny = u.y + dy; if (unidadeEm(nx, ny) || !andavel(nx, ny)) { num(o, 'BLOQUEADO', '#c8c0d8'); return; } AR.fx.push({ k: 'corrente', a: u, b: o, t: 0 }); await teleporta3(o, nx, ny); num(o, 'PUXADO', '#c890ff'); } },
  empurraoVao: { quem: 'bau', ambos: true, nm: 'Empurrão do Vão', ac: 3, pm: 10, alc: [1, 1], alvo: 'ini', vao: true, d: 'Um soco de espaço: joga o inimigo vizinho 3 casas para trás. Se bater em algo: dano e CAÍDO. Se cair na água: MOLHADO.',
    run: async (u, o) => { vaoFx3(o.x, o.y); TIPO3 = 'vao'; for (let i = 0; i < 3 && o.hp > 0; i++) { const ox = o.x, oy = o.y; await empurrar(u, o); if (o.x === ox && o.y === oy) { aplicarEst3(o, 'caido', 1, 80); break; } u.x += 0; } TIPO3 = 'fisico'; } },
  portalVao: { quem: 'bau', ambos: true, nm: 'Portal do Vão', ac: 4, pm: 15, rec: 3, alc: [2, 7], alvo: 'casa', vao: true, d: 'Abre DOIS portais ligados (um aos seus pés, outro onde escolher) por 3 rodadas. Aliado que pisa num sai no outro, sem gastar passo. Inimigo não atravessa.',
    pode: null, run: async (u, x, y) => { AR.portais = (AR.portais || []).filter(p => p.u !== u); AR.portais.push({ u, a: { x: u.x, y: u.y }, b: { x, y }, ate: AR.rodada + 3 }); vaoFx3(u.x, u.y); vaoFx3(x, y); sfx('rune'); falaArena('Dois portais do Vão se abrem.'); if (!G.flags.tutPortal3) { G.flags.tutPortal3 = true; await say('[Portais ligados por 3 rodadas. Qualquer aliado que pisar num sai no outro, de graça. Use para cercar, fugir ou levar a Rita até o fundo deles.]', 'sis'); } } }
});
TEC3.portalVao.area = null;
// tecsDe3: técnicas de Vão valem nas duas formas; o Selado bloqueia
{ const _t = tecsDe3; tecsDe3 = function (u) { const L = _t(u); if (u.id === 'bau' && u.humano) for (const [k, T] of Object.entries(TEC3)) if (T.ambos && !L.includes(k)) L.push(k); return L; }; }
{ const _pt = podeTec3; podeTec3 = function (u, T, x, y) {
  if (T.vao && u.st.selado) return false;
  if (T.alvo === 'qualquer') { const d = ad(u, { x, y }), o = unidadeEm(x, y); if (!o || o === u) return false; if (d < T.alc[0] || d > T.alc[1]) return false; if (T.reta && u.x !== x && u.y !== y) return false; return true; }
  if (T === TEC3.portalVao) { const d = ad(u, { x, y }); return d >= 2 && d <= 7 && andavel(x, y) && !unidadeEm(x, y); }
  return _pt.apply(this, arguments);
}; }
// portais: aliado que termina um passo num portal sai no outro
{ const _aa = andarAte; andarAte = async function (u, cam, custo) {
  await _aa.apply(this, arguments);
  if (!AR.portais || u.lado !== 'p' || u.hp <= 0) return;
  AR.portais = AR.portais.filter(p => p.ate >= AR.rodada);
  for (const p of AR.portais) { const ini = (u.x === p.a.x && u.y === p.a.y) ? p.b : (u.x === p.b.x && u.y === p.b.y) ? p.a : null; if (ini && !unidadeEm(ini.x, ini.y)) { falaArena(u.nome + ' atravessa o portal.'); await teleporta3(u, ini.x, ini.y); break; } }
}; }
// desenha os portais (por cima do chão)
{ const _dr2 = drawArena3; drawArena3 = function () {
  _dr2.apply(this, arguments);
  if (!AR || !AR.portais) return; const t = AR.tk;
  for (const p of AR.portais) for (const c of [p.a, p.b]) { const X = cx3(c.x), Y = pyc(c.x, c.y) - 1; bx.strokeStyle = '#c890ff'; bx.globalAlpha = 0.8; bx.beginPath(); bx.ellipse(X, Y, 7, 3, 0, 0, 7); bx.stroke(); bx.strokeStyle = '#f4ecff'; bx.beginPath(); bx.ellipse(X, Y, 4 + Math.sin(t / 6) * 1.5, 1.8, 0, 0, 7); bx.stroke(); bx.globalAlpha = 1; luz3(X, Y - 4, 14, '#a060ff', 0.3); if (t % 10 === 0) poeira3(X + rand(-5, 5), Y, 1, '#c890ff', { g: -0.03, v: 0.2, life: 30 }); }
}; }
// "Olhar o mapa" no menu de todo mundo
{ const _m = menuVez3b; menuVez3b = async function (u) {
  const _list = list; let aberto = true;
  list = function (o) { if (aberto && o && o.items && o.title && o.title.startsWith(u.nome)) { aberto = false; o.items.splice(o.items.length - 1, 0, { k: 'cam', label: 'Olhar o mapa', d: 'Solta a câmera: o direcional passeia pelo mapa para ver inimigos, terreno e portais. A ou B volta. O mini-mapa no canto mostra tudo.' }); const p = _list.call(this, o); list = _list; return p.then(i => { if (i >= 0 && o.items[i] && o.items[i].k === 'cam') { AR._olhar = true; } return i; }); } return _list.apply(this, arguments); };
  try { return await _m.apply(this, arguments); } finally { list = _list; }
}; }
{ const _ex = _menuV4Exec; _menuV4Exec = async function (u, k) { if (AR._olhar || k === 'cam') { AR._olhar = false; await olharMapa3(); return menuVez3b(u); } return _ex.apply(this, arguments); }; }
