// ================= T4 v11: CONSUMÍVEIS (pedido do usuário: "na T3 tinham bem poucos se comparado aos outros jogos") =================
// A bolsa passa de 3 para 16 consumíveis, em 4 famílias, cada um com custo de ação (1 ou 2), alcance e alvo próprios:
//  CURA: Frasco de Âmbar (45%), Gole de Âmbar (20%, 1 ação), Pastel de Viagem (15% em quem estiver a até 2 casas).
//  PM / VIDA: Tinta Azul (+30 PM), Tinta Forte (+70 PM), Pena de Fênix? (levanta, 30%), Pena de Âmbar (levanta, 70% + Vela).
//  APOIO: Chá de Arruda (limpa os estados ruins), Pimenta do Afonso (Grito: +20% de dano), Rapadura (+25 Tensão),
//         Seiva em Pote (Seiva 3 vezes), Vela de Bolso (Vela: o próximo golpe sai pela metade).
//  ARREMESSO (no inimigo, a distância): Bomba de Pimenta (dano + Tonto), Gelo do Norte (Congela; chefe não), Rede de Pesca
//         (Enraizado), Pedra-luz Rachada (dano + Lido + Marcado).
// ONDE: Botica da Dona Fia (Capital: cura e apoio), Barraca de Lanternas (Mercado: arremessos), Loja da Madame Pavio (Rua do
// 31: tintas, velas, a Pena de Âmbar), e os inimigos da T4 deixam cair (DROP3). Na luta, o menu Itens só lista o que tem.
Object.assign(ITEM3, {
  frasco: Object.assign(ITEM3.frasco, { ap: 2, alvo: 'vivo', alc: 1 }),
  gole4: { nm: 'Gole de Âmbar', d: 'Cura 20% da vida. Rápido: 1 de ação.', ap: 1, alvo: 'vivo', alc: 1 },
  pastelV4: { nm: 'Pastel de Viagem', d: 'O Seu Ozório embrulhou. Cura 15% de você e de todo aliado a até 2 casas.', ap: 2, alvo: 'area' },
  tinta: Object.assign(ITEM3.tinta, { ap: 2, alvo: 'vivo', alc: 1 }),
  tintaF4: { nm: 'Tinta Forte', d: 'Devolve 70 PM a você ou a um aliado colado.', ap: 2, alvo: 'vivo', alc: 1 },
  pluma: Object.assign(ITEM3.pluma, { ap: 2, alvo: 'caido', alc: 2 }),
  plumaA4: { nm: 'Pena de Âmbar', d: 'Levanta um aliado caído a até 2 casas com 70% da vida e em VELA. Essa é de verdade.', ap: 2, alvo: 'caido', alc: 2 },
  cha4: { nm: 'Chá de Arruda', d: 'Da Dona Fia. Tira fogo, gelo, sono, tontura, lentidão, raiz, fraqueza, marca e selo de você ou de um aliado colado.', ap: 1, alvo: 'vivo', alc: 1 },
  pimenta4: { nm: 'Pimenta do Afonso', d: 'GRITO por 3 vezes: +20% de dano. Arde até a alma.', ap: 1, alvo: 'vivo', alc: 1 },
  rapadura4: { nm: 'Rapadura', d: '+25 de Tensão para o grupo.', ap: 1, alvo: 'eu' },
  seiva4: { nm: 'Seiva em Pote', d: 'SEIVA por 3 vezes: cura 8% no começo de cada vez.', ap: 1, alvo: 'vivo', alc: 1 },
  velaB4: { nm: 'Vela de Bolso', d: 'Da Madame Pavio. VELA: o próximo golpe recebido sai pela metade.', ap: 1, alvo: 'vivo', alc: 1 },
  bombaP4: { nm: 'Bomba de Pimenta', d: 'Arremesso até 4 casas: 6% da vida do alvo (chefe 2%) e TONTO (-3 de ação; a Tenacidade pode resistir).', ap: 2, alvo: 'inimigo', alc: 4 },
  gelo4: { nm: 'Gelo do Norte', d: 'Arremesso até 3 casas: CONGELA o alvo por 1 vez (a Tenacidade pode resistir). Chefe não congela.', ap: 2, alvo: 'inimigo', alc: 3 },
  rede4: { nm: 'Rede de Pesca', d: 'Arremesso até 3 casas: ENRAIZADO por 2 vezes (sem passos).', ap: 2, alvo: 'inimigo', alc: 3 },
  pedraL4: { nm: 'Pedra-luz Rachada', d: 'Arremesso até 4 casas: 10% da vida do alvo (chefe 3%), LIDO e MARCADO (magia +30%).', ap: 2, alvo: 'inimigo', alc: 4 }
});
const ORDEM_IT4 = ['frasco', 'gole4', 'pastelV4', 'tinta', 'tintaF4', 'pluma', 'plumaA4', 'cha4', 'pimenta4', 'rapadura4', 'seiva4', 'velaB4', 'bombaP4', 'gelo4', 'rede4', 'pedraL4'];
const RUINS4 = ['queimando', 'lento', 'congelado', 'tonto', 'sono', 'fraco', 'marcado', 'caido', 'enraizado', 'quebrado', 'reescrito', 'selado'];

menuItens3 = async function (u) {
  const I = itens3(), ks = ORDEM_IT4.filter(k => ITEM3[k] && (I[k] || 0) > 0);
  if (!ks.length) { falaArena('A bolsa está vazia. A Botica, o Mercado e a Madame Pavio vendem.'); sfx('cancel'); return; }
  const L = ks.map(k => { const T = ITEM3[k], ap = T.ap || 2; return { k, label: T.nm, right: 'x' + I[k], disabled: u.ap < ap, d: T.d + ' (' + ap + ' de ação)' }; });
  const i = await list({ x: mx3(u), y: 40, w: 150, title: 'Itens', items: L, desc: n => L[n].d, descY: 196, allowDisabled: true });
  if (i < 0 || L[i].disabled) return;
  const k = L[i].k, T = ITEM3[k], ap = T.ap || 2, rr = T.alc || 1;
  let alvo = null;
  if (T.alvo === 'eu' || T.alvo === 'area') alvo = u;
  else if (T.alvo === 'caido') {
    if (!AR.u.some(o => o.hp <= 0 && !o.capturado && o.lado === 'p' && !o.invocada && ad(u, o) <= rr)) { falaArena('Ninguém caído a até 2 casas. Chegue mais perto.'); sfx('cancel'); return; }
    AR.alcVis = (x, y) => ad(u, { x, y }) <= rr; const c = await escolherCasa(u, (x, y) => ad(u, { x, y }) <= rr && !!caidoEm3(x, y), '#8aff9a'); AR.alcVis = null; if (!c) return; alvo = caidoEm3(c.x, c.y);
  } else {
    const inim = T.alvo === 'inimigo', cor = inim ? '#ff8a6a' : '#8aff9a';
    const ok = (x, y) => { if (ad(u, { x, y }) > rr) return false; const o = unidadeEm(x, y); return !!o && (inim ? o.lado !== 'p' : o.lado === 'p'); };
    AR.alcVis = (x, y) => ad(u, { x, y }) <= rr; const c = await escolherCasa(u, ok, cor); AR.alcVis = null; if (!c) return; alvo = unidadeEm(c.x, c.y);
  }
  if (!alvo) return;
  u.ap -= ap; I[k]--;
  await efeitoItem4(k, u, alvo);
  try { if (T.alvo === 'inimigo' && typeof checarFim === 'function') checarFim(); } catch (e) { }
};
async function efeitoItem4(k, u, o) {
  const cura = (a, f) => { if (a.hp <= 0) return; const h = Math.round(a.mhp * f); a.hp = Math.min(a.mhp, a.hp + h); num(a, '+' + h, '#8aff9a'); };
  const pm = (a, n) => { a.mp = Math.min(a.mmp || (a.mp + n), (a.mp || 0) + n); num(a, '+' + n + ' PM', '#8fd0ff'); };
  const fx = (a, c) => poeira3(cxu(a), cyu(a) - 10, 8, c, { g: -0.04 });
  const levanta = (a, f) => { if (AR.u.some(q => q !== a && q.hp > 0 && q.x === a.x && q.y === a.y)) { const L = []; for (let yy = 0; yy < ROWS; yy++) for (let xx = 0; xx < COLS; xx++) if (andavel(xx, yy) && !unidadeEm(xx, yy)) L.push([xx, yy]); L.sort((p, q) => ad({ x: p[0], y: p[1] }, a) - ad({ x: q[0], y: q[1] }, a)); if (L[0]) { a.x = L[0][0]; a.y = L[0][1]; } }
    a.hp = Math.round(a.mhp * f); a.st = {}; num(a, 'DE PÉ!', '#ffd890'); falaArena(a.nome + ' levanta.'); if (!AR.fila.includes(a)) AR.fila.push(a); };
  const golpeIt = (a, f, fc) => { const v = Math.max(1, Math.round(a.mhp * (a.chefe ? fc : f))); dano(a, v, '#ffb070', { tag: ITEM3[k].nm.toUpperCase() }); };
  switch (k) {
    case 'frasco': cura(o, 0.45); o.st.queimando = 0; sfx('heal'); fx(o, '#ffe8a0'); break;
    case 'gole4': cura(o, 0.20); sfx('heal'); fx(o, '#ffe8a0'); break;
    case 'pastelV4': for (const a of AR.u) if (a.lado === 'p' && a.hp > 0 && !a.invocada && ad(a, u) <= 2) { cura(a, 0.15); fx(a, '#f0c870'); } sfx('heal'); falaArena('Pastel de Viagem: todo mundo morde ao mesmo tempo.'); break;
    case 'tinta': pm(o, 30); sfx('heal'); fx(o, '#8fd0ff'); break;
    case 'tintaF4': pm(o, 70); sfx('heal'); fx(o, '#8fd0ff'); break;
    case 'pluma': levanta(o, 0.3); sfx('heal'); fx(o, '#ffe066'); break;
    case 'plumaA4': levanta(o, 0.7); aplicarEst3(o, 'vela', 1, 100, true); sfx('heal'); fx(o, '#ffb040'); break;
    case 'cha4': { let n = 0; for (const s of RUINS4) if (o.st[s]) { o.st[s] = 0; n++; } num(o, n ? 'LIMPO' : 'NADA A LIMPAR', '#8aff9a'); sfx('heal'); fx(o, '#8aff9a'); break; }
    case 'pimenta4': aplicarEst3(o, 'grito', 3, 100, true); num(o, 'GRITO', '#ff9a40'); sfx('crit'); fx(o, '#ff6a2a'); break;
    case 'rapadura4': tensao3(25); num(u, '+25 TENSÃO', '#ffd060'); sfx('item'); break;
    case 'seiva4': aplicarEst3(o, 'regen', 3, 100, true); num(o, 'SEIVA', '#8aff9a'); sfx('heal'); fx(o, '#8aff9a'); break;
    case 'velaB4': aplicarEst3(o, 'vela', 1, 100, true); num(o, 'VELA', '#ffd890'); sfx('heal'); fx(o, '#ffd890'); break;
    case 'bombaP4': sfx('swing'); await wait(8); golpeIt(o, 0.06, 0.02); aplicarEst3(o, 'tonto', 1, 85); fx(o, '#ff6a2a'); break;
    case 'gelo4': sfx('swing'); await wait(8); if (o.chefe) { num(o, 'NÃO CONGELA', '#c8f0ff'); falaArena(o.nome + ' é grande demais para um caco de gelo.'); } else aplicarEst3(o, 'congelado', 1, 95); fx(o, '#c8f0ff'); break;
    case 'rede4': sfx('swing'); await wait(8); aplicarEst3(o, 'enraizado', 2, 100); fx(o, '#c8b090'); break;
    case 'pedraL4': sfx('swing'); await wait(8); golpeIt(o, 0.10, 0.03); aplicarEst3(o, 'revelado', 3, 100, true); aplicarEst3(o, 'marcado', 2, 100, true); fx(o, '#fff0b0'); break;
  }
  await wait(16);
}
// ---------- os inimigos da T4 deixam cair ----------
Object.assign(DROP3, {
  loboP4: [['gole4', 0.25], ['gelo4', 0.12]], ursoG4: [['pastelV4', 0.3], ['gelo4', 0.25]], batedor4: [['rede4', 0.2], ['tinta', 0.2]], cacadorP4: [['pimenta4', 0.25], ['frasco', 0.2]],
  javaliP4: [['gole4', 0.3], ['rapadura4', 0.15]], sapoG4: [['cha4', 0.3], ['seiva4', 0.15]], desertor4: [['bombaP4', 0.2], ['frasco', 0.2]], besteiroD4: [['rede4', 0.25], ['tinta', 0.2]],
  sombraV4: [['tintaF4', 0.15], ['pedraL4', 0.15]], espantalhoP4: [['seiva4', 0.3]], cavaleiroP4: [['velaB4', 0.3]],
  salamandra4: [['cha4', 0.25], ['bombaP4', 0.15]], prendidoA4: [['gole4', 0.3], ['pedraL4', 0.12]], vultoAreia4: [['tintaF4', 0.2], ['rede4', 0.15]]
});
// ---------- as lojas ----------
const LOJAS4 = {
  botica: { nm: 'Botica da Dona Fia', it: [['frasco', 40], ['gole4', 18], ['pastelV4', 45, 'Embrulhado pelo Seu Ozório, vendido pela Dona Fia. Os dois brigam pelo lucro.'], ['tinta', 30], ['pluma', 120], ['cha4', 25], ['pimenta4', 35], ['rapadura4', 25], ['seiva4', 40]] },
  lanterna: { nm: 'Barraca de Lanternas', it: [['frasco', 55, 'Uma lanterna de pedra-luz que cura 45% quando aberta (conta como Frasco).'], ['bombaP4', 45], ['gelo4', 60], ['rede4', 40], ['pedraL4', 75]] },
  pavio: { nm: 'Loja da Madame Pavio', it: [['frasco', 45], ['tinta', 30], ['tintaF4', 70], ['velaB4', 35], ['plumaA4', 300], ['velaAmbar5', 120, 'Queima sem gastar. +6 RESIST, +3 MAG (amuleto). Só uma.']] }
};
lojaReino4 = async function (qual) {
  const Lj = LOJAS4[qual] || LOJAS4.botica, I = itens3();
  for (;;) {
    const IT = Lj.it.filter(([k]) => !(k === 'velaAmbar5' && G.flags.vela5));
    const ops = IT.map(([k, p, d]) => { const T = ITEM3[k] || { nm: 'Vela de Âmbar', d: '' }; return { label: T.nm, right: p + 'c', disabled: (G.cobres3 || 0) < p, d: (d || T.d) + (ITEM3[k] ? ' (na bolsa: ' + (I[k] || 0) + ')' : '') }; });
    ops.push({ label: 'Sair', right: '', d: '' });
    const i = await list({ x: -OXW() + Math.max(6, (W - 240) / 2), y: 34, w: 240, title: Lj.nm + ' · ' + (G.cobres3 || 0) + ' cobres', items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true, maxVis: 9 });
    if (i < 0 || i >= IT.length) return; const [k, p] = IT[i]; if ((G.cobres3 || 0) < p) { sfx('cancel'); continue; }
    G.cobres3 -= p; if (k === 'velaAmbar5') { G.flags.vela5 = true; darEquip3('velaAmbar5'); } else I[k] = (I[k] || 0) + 1; sfx('item');
  }
};
if (typeof SERV5 !== 'undefined') SERV5.madamePavio = async () => lojaReino4('pavio');
// um presente para começar (uma vez): a cesta da Dona Fia na porta da Casa do Baú
{ const _r4k = reino4; reino4 = async function () {
  if (G.flags && G.flags.t4 && !G.flags.kitItens4 && (G.flags.c4s || 0) >= 1) { G.flags.kitItens4 = 1; const I = itens3(); for (const [k, n] of [['gole4', 3], ['cha4', 2], ['pimenta4', 1], ['bombaP4', 2], ['velaB4', 1]]) I[k] = (I[k] || 0) + n;
    try { await say('* Na porta da Casa do Baú, uma cesta com um bilhete torto: "Coisa nova na Botica. Prova. Se não prestar, devolve. Não devolve. — Fia." [3 Goles de Âmbar, 2 Chás de Arruda, 1 Pimenta do Afonso, 2 Bombas de Pimenta, 1 Vela de Bolso]'); } catch (e) { } }
  return _r4k.apply(this, arguments); }; }
