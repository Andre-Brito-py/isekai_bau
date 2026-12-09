// ================= AS EXPEDIÇÕES SOBEM DE NÍVEL COM O JOGO (pedido do usuário: "garanta que as expedições vão subir de
// nível à medida que o jogo avança: mais difícil, mais recompensa; pode até ter uns mini-chefes, eventualmente").
// NÍVEL DA EXPEDIÇÃO = 1 + capítulos fechados (Cap. 2, 3, 4, 5 e Salgema): vai de 1 a 6. Aparece no topo da trilha.
//  INIMIGOS por nível: PV +15%, ataque +7% e defesa +2 POR NÍVEL; patrulhas ganham +1 bicho no nível 3 (máx. 3); o
//  acampamento ganha +1 no nível 4 (com mini-chefe, ficam só 3 com ele); e entram TIPOS NOVOS por região (bosque: lobo-de-geada, mariposa, vigia;
//  pedreira: vigia, engrenagem, ponteiro, capanga; estrada: capanga, cuco, imitador).
//  RECOMPENSA por nível: material da ida x(1 + 0,3 por nível acima do 1); XP e cobre das lutas x(1 + 0,2 por nível).
//  MINI-CHEFE (a partir do nível 2): às vezes o acampamento tem um chefe com nome (bandeira vermelha no mapa e aviso no
//  topo). Chance 25% + 10% por nível (máx. 65%) e garantido depois de 3 idas sem nenhum. Derrotar: +4 de cada material
//  da região, 60 + 30 por nível de cobre, +1 Inspiração e 50% de chance de uma PEÇA de equipamento que ainda não tem.
//  Bosque: Javali-Rei / (nv 4+) Lobo Velho do Bosque. Pedreira: Chefe da Pedreira / Sentinela Rachada.
//  Estrada: Carroça-Mímica / Barão da Estrada.

function tierExp7() { const F = G.flags || {}; return ['c2Fim3', 'c3Fim3', 'c4Fim3', 'c5Fim3', 'c6Santa'].filter(k => F[k]).length; }   // 0..5 (nível = +1)
const POOL_EXP7 = { bosque: [[0, 'javali'], [0, 'cao'], [0, 'sapo'], [2, 'loboGeada'], [3, 'mariposa'], [4, 'vigia']],
  pedreira: [[0, 'cacador'], [0, 'besteiro'], [0, 'javali'], [2, 'vigia'], [3, 'engrenagem'], [4, 'ponteiro'], [4, 'capanga']],
  estrada: [[0, 'cacador'], [0, 'cao'], [0, 'besteiro'], [1, 'capanga'], [3, 'cuco'], [4, 'imitador']] };
const MINI_EXP7 = { bosque: [{ id: 'javali', nome: 'Javali-Rei', hp: 4.5 }, { id: 'loboGeada', nome: 'Lobo Velho do Bosque', hp: 4.2, t: 3 }],
  pedreira: [{ id: 'capanga', nome: 'Chefe da Pedreira', hp: 3.4 }, { id: 'sentinela', nome: 'Sentinela Rachada', hp: 1.0, t: 3 }],
  estrada: [{ id: 'imitador', nome: 'Carroça-Mímica', hp: 4.6 }, { id: 'capanga', nome: 'Barão da Estrada', hp: 3.8, t: 3 }] };
const sorteia7 = L => L[Math.floor(Math.random() * L.length)];
const poolExp7 = (k, t) => (POOL_EXP7[k] || []).filter(([tt, id]) => tt <= t && INIM3[id]).map(([, id]) => id);
let ULT_EXP7 = null;   // o que aconteceu na ida (para o resumo)

// a trilha: patrulhas maiores e o mini-chefe sorteado
{ const _g7 = gerarExp7; gerarExp7 = function (k, seed) {
  const M = _g7.apply(this, arguments), t = tierExp7(), pool = poolExp7(k, t);
  for (const p of M.pats) { p.ids = p.ids.slice(); if (t >= 2) p.ids.push(sorteia7(pool)); if (t >= 3 && pool.length) p.ids[0] = sorteia7(pool); }
  const F = G.flags, chance = t >= 1 ? Math.min(0.65, 0.25 + 0.1 * t) : 0;
  if (t >= 1 && ((F.expSemMini7 || 0) >= 3 || Math.random() < chance)) { const op = MINI_EXP7[k].filter(m => (m.t || 0) <= t && INIM3[m.id]); M.mini = op[op.length - 1]; F.expSemMini7 = 0; }
  else F.expSemMini7 = (F.expSemMini7 || 0) + 1;
  M.tier = t; return M;
}; }
// as lutas da trilha levam o nível (e o acampamento, o reforço e o mini-chefe)
{ const _lv7 = lutaVila3; lutaVila3 = async function (cfg) {
  if (!EX7) return _lv7.apply(this, arguments);
  const t = EX7.M.tier || 0, k = EX7.M.k, pool = poolExp7(k, t), camp = EX7.acao && EX7.acao.tipo === 'camp';
  const c2 = Object.assign({}, cfg, { inimigos: cfg.inimigos.slice(), forca7: t });
  if (camp) { if (t >= 3) c2.inimigos.push(sorteia7(pool)); if (EX7.M.mini) { c2.inimigos.pop(); if (c2.inimigos.length > 3) c2.inimigos.pop(); c2.inimigos.unshift(EX7.M.mini.id); c2.mini7 = EX7.M.mini; } }
  const r = await _lv7.call(this, c2);
  if (r === 'win' && camp && EX7.M.mini) ULT_EXP7 = { mini: EX7.M.mini, t, k };
  return r;
}; }
// a força na arena
{ const _ar7 = arena3; arena3 = function (cfg) {
  const p = _ar7.apply(this, arguments);
  if (AR && cfg && cfg.forca7 != null) { const t = cfg.forca7; AR.forca7 = t; let miniFeito = false;
    for (const e of AR.u) { if (e.lado !== 'e') continue;
      const forte = cfg.mini7 && !miniFeito && e.id === cfg.mini7.id && (INIM3[e.id].mhp || 0) >= 1500;   // já é do porte de um chefe: não leva o reforço por nível
      if (forte) { miniFeito = true; e.nome = cfg.mini7.nome; e.chefe = true; e.mini7 = true; e.cap = false; continue; }
      const fh = 1 + 0.15 * t, fa = 1 + 0.07 * t; e.mhp = e.hp = Math.round(e.mhp * fh); e.atkF = Math.round((e.atkF || 0) * fa); e.atkM = Math.round((e.atkM || 0) * fa); e.defF = (e.defF || 0) + 2 * t; e.defM = (e.defM || 0) + 2 * t;
      if (cfg.mini7 && !miniFeito && e.id === cfg.mini7.id) { miniFeito = true; const m = cfg.mini7; e.mhp = e.hp = Math.round(e.mhp * m.hp); e.atkF = Math.round(e.atkF * 1.2); e.atkM = Math.round(e.atkM * 1.2); e.defF += 6; e.defM += 6; e.nome = m.nome; e.chefe = true; e.mini7 = true; e.cap = false; } }
    if (cfg.mini7) falaArena(cfg.mini7.nome + ' guarda o acampamento!'); }
  return p;
}; }
// XP e cobre das lutas crescem com o nível
{ const _vt7 = vitoria3; vitoria3 = async function (A) {
  const t = A && A.forca7; if (!t) return _vt7.apply(this, arguments);
  const ids = [...new Set(A.u.filter(u => u.lado === 'e').map(u => u.id))], sx = {}, sc = {}, f = 1 + 0.2 * t, mini = A.u.some(u => u.mini7);
  for (const id of ids) { sx[id] = XP3[id]; sc[id] = COBRE3[id]; XP3[id] = Math.round((XP3[id] || 20) * f * (mini && A.u.find(u => u.id === id && u.mini7) ? 2 : 1)); COBRE3[id] = Math.round((COBRE3[id] || 5) * f); }
  try { return await _vt7.apply(this, arguments); } finally { for (const id of ids) { if (sx[id] === undefined) delete XP3[id]; else XP3[id] = sx[id]; if (sc[id] === undefined) delete COBRE3[id]; else COBRE3[id] = sc[id]; } }
}; }
// no começo da ida: avisar quando o nível sobe
{ const _ex7 = exploraExp7; exploraExp7 = async function (k, ganho) { ULT_EXP7 = null; return _ex7.apply(this, arguments); }; }
// o resumo: material multiplicado + o prêmio do mini-chefe
{ const _fe7 = fimExp7; fimExp7 = async function (k, E, ganho, res) {
  const t = tierExp7();
  if (res !== 'perdeu' && t > 0) for (const m of Object.keys(ganho)) ganho[m] = Math.round(ganho[m] * (1 + 0.3 * t));
  const U = ULT_EXP7; ULT_EXP7 = null;
  if (res !== 'perdeu' && U) for (const m of Object.keys(EXPED3[k].mat)) ganho[m] = (ganho[m] || 0) + 4;
  await _fe7.apply(this, arguments);
  if (res === 'perdeu' || !U) return;
  const cob = 60 + 30 * U.t; G.cobres3 = (G.cobres3 || 0) + cob; G.inspira3 = (G.inspira3 || 0) + 1;
  const L = ['+' + cob + ' cobres', '+1 Inspiração', '+4 de cada material da região (já somados)'];
  if (Math.random() < 0.5) { const inv = eq3().inv, op = Object.keys(EQ3).filter(q => !EQ3[q].t2 && !inv[q] && (EQ3[q].who || []).some(w => G.grupo3.some(m => m.id === w))); if (op.length) { const q = sorteia7(op); inv[q] = (inv[q] || 0) + 1; L.push('uma peça: ' + EQ3[q].nm); } }
  sfx('item'); await say('* No meio do acampamento, as coisas de ' + U.mini.nome + '. Ninguém vai sentir falta.'); await say('[Mini-chefe: ' + L.join(', ') + '.]', 'sis'); salvar3();
}; }
// o nível e o mini-chefe à vista, na trilha
{ const _dx7 = desenhaExp7; desenhaExp7 = function (t) {
  _dx7.apply(this, arguments); if (!EX7) return;
  const M = EX7.M, nv = 'Nv ' + ((M.tier || 0) + 1), nome = EXPED3[M.k].nm + (W >= 330 ? ' · ' + horaFmt3() : ''), x0 = 4 + lineW(rich(nome)) + 10 + 3, w = lineW(rich(nv)) + 10;
  bx.fillStyle = 'rgba(70,40,10,0.85)'; bx.fillRect(x0, 4, w, 13); txt(nv, x0 + 5, 5, { col: '#ffd890' });
  if (M.mini && M.objs.find(o => o.tipo === 'camp' && o.ativo)) { const s = cabe7('Mini-chefe: ' + M.mini.nome, W - 12), sw = lineW(rich(s)) + 10; bx.fillStyle = 'rgba(80,10,10,0.85)'; bx.fillRect(4, 19, sw, 13); txt(s, 9, 20, { col: '#ffb0a0' }); }
}; }
{ const _do7 = desenhaObj7; desenhaObj7 = function (o, X, Y, t) {
  _do7.apply(this, arguments);
  if (o.tipo === 'camp' && o.ativo && EX7 && EX7.M.mini) { const w = Math.round(Math.sin(t * 0.15) * 2); bx.fillStyle = '#3a2a1a'; bx.fillRect(X - 14, Y - 30, 2, 34); bx.fillStyle = '#c81a1a'; bx.fillRect(X - 12, Y - 30, 14 + w, 9); bx.fillStyle = '#f0e8d0'; bx.fillRect(X - 8 + Math.round(w / 2), Y - 28, 4, 3); bx.fillRect(X - 7 + Math.round(w / 2), Y - 25, 2, 1); }
}; }
// a moça avisa quando as expedições sobem de nível (uma vez por nível, antes da trilha abrir)
{ const _ex7b = exploraExp7; exploraExp7 = async function (k, ganho) {
  const t = tierExp7(), F = G.flags;
  if (t > (F.tierExpVisto7 || 0)) { F.tierExpVisto7 = t; cena3(() => { bx.fillStyle = '#0a0a10'; bx.fillRect(0, 0, W, H); }, []); await fadeIn(8); await say('[As expedições subiram para o nível ' + (t + 1) + '. Bicho mais forte, mais bicho, e mais coisa para trazer. E às vezes alguém manda no acampamento.]', 'sis'); await fadeOut(8); }
  return _ex7b.apply(this, arguments);
}; }
