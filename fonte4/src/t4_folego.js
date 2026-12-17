// ================= T4: O FÔLEGO (Prendidos, Soprar, Calmaria) =================
// PRENDIDOS: gente e bichos de quem Ermo tirou o fôlego. Vivos, parados no meio de um gesto, lutam quando ele manda.
//  SOPRAR (ação do baú, item próprio no menu da vez, 3 AÇ): num Prendido vizinho com 20% da vida ou menos, devolve o ar.
//  Ele acorda e sai da luta (conta como vencido). Quem é derrubado no golpe, em vez disso, não respira nunca mais:
//  F.salvos4 / F.perdidos4 contam para o final (quem aparece na batalha final e no epílogo).
// CALMARIA (cfg.calmaria4): a zona onde nada que respira se mexe. Só o baú (que não respira). O dragão, por descender de
//  um Sopro, aguenta 2 rodadas e congela no começo da 3ª (fica PARADO: não age, não leva dano).
// ---------- Soprar ----------
TEC3.soprar4 = { quem: 'bau', humanoTb: true, nm: 'Soprar', ac: 3, pm: 0, rec: 0, alvo: 'ini', alc: [1, 1], pode: (u, o) => !!o.prendido4 && o.hp > 0 && o.hp <= o.mhp * 0.2,
  d: 'Devolve o fôlego a um Prendido vizinho com 20% da vida ou menos. Ele acorda e sai da luta. Derrubar um Prendido no golpe é perder ele para sempre.',
  run: async (u, o) => { o.soprando4 = true; sfx('rune'); for (let i = 0; i < 14; i++) { poeira3(cxu(o) + ri5(-10, 10), cyu(o) - 10 - i, 2, '#e8f4ff', { v: 0.6, g: -0.05 }); await wait(2); }
    dano(o, o.hp, '#bfe0ff', { tag: 'FÔLEGO' }); o.soprando4 = false; await wait(16); } };
{ const _td4 = tecsDe3; tecsDe3 = function (u) { return _td4.apply(this, arguments).filter(k => k !== 'soprar4'); }; }
// item próprio no menu da vez (o gancho itensVez4/usarItemVez4 está no menu da T3)
function itensVez4(u, itens) {
  if (!AR || u.id !== 'bau' || !AR.u.some(o => o.lado === 'e' && o.prendido4 && o.hp > 0)) return;
  const T = TEC3.soprar4, perto = AR.u.some(o => o.lado === 'e' && T.pode(u, o) && ad(u, o) === 1);
  const i = itens.findIndex(q => q.k === 'guardar'); const it = { k: 'x4soprar', label: 'Soprar', right: '3 AÇ', disabled: !perto || u.ap < 3,
    d: perto ? 'Devolve o fôlego ao Prendido vizinho. Ele acorda e a luta com ele acaba.' : 'SOPRAR: chegue perto de um Prendido com 20% da vida ou menos (barra azul). Derrubar no golpe é perder ele para sempre.' };
  if (i >= 0) itens.splice(i, 0, it); else itens.push(it);
}
async function usarItemVez4(u, k) { if (k === 'x4soprar') await usarTec3(u, 'soprar4'); }
// salvo ou perdido + PARADO (Calmaria) não leva dano
{ const _dn4 = dano; dano = function (u, d, cor, o) {
  if (u && u.parado4) { u.st.congelado = 999; num(u, 'PARADO', '#c8d8f0'); return; }
  const vivo = u && u.hp > 0, r = _dn4.apply(this, arguments);
  if (u && vivo && u.hp <= 0 && u.prendido4) { const F = G.flags;
    if (u.soprando4) { F.salvos4 = (F.salvos4 || 0) + 1; u.salvo4 = true; falaArena(u.nome + ' respira. Uma vez, fundo, como quem sai da água. E acorda.'); AR.fx.push({ k: 'sigilo', x: cxu(u), y: cyu(u) - 14, c: '#bfe0ff', t: 0 }); }
    else { F.perdidos4 = (F.perdidos4 || 0) + 1; falaArena('[' + u.nome + ' não respira mais. Nunca mais vai.]'); } }
  return r; }; }
// a barra de vida do Prendido fica AZUL abaixo de 20% (dá para soprar)
{ const _dh4 = desenhaHud6; desenhaHud6 = function () {
  if (AR && AR.calmaria4) { const t = AR.tk || 0; bx.fillStyle = 'rgba(190,210,235,0.16)'; bx.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { const x = (hash(i, 7, 3) % W), y = (hash(i, 9, 3) % H); bx.fillStyle = 'rgba(235,245,255,0.75)'; bx.fillRect(x, y, 1, i % 3 ? 1 : 2); }   // gotas paradas no ar
    if (t % 240 < 120) { const s = 'CALMARIA'; txt(s, W / 2, 30, { align: 'center', col: 'rgba(220,232,255,0.55)' }); } }
  _dh4.apply(this, arguments);
  if (AR) for (const o of AR.u) if (o.lado === 'e' && o.prendido4 && o.hp > 0 && o.hp <= o.mhp * 0.2) { const x = cxu(o), y = cyu(o) - 44 + Math.round(Math.sin((AR.tk || 0) / 8) * 2); bx.fillStyle = '#1a2a3a'; bx.fillRect(x - 13, y - 1, 26, 11); bx.fillStyle = '#bfe0ff'; bx.fillRect(x - 12, y, 24, 9); txt('ar', x, y, { align: 'center', col: '#1a2a3a' }); }
}; }
// ---------- a Calmaria ----------
{ const _a4c = arena3; arena3 = function (cfg) { const p = _a4c.apply(this, arguments); if (AR && cfg && cfg.calmaria4) { AR.calmaria4 = { r: 0 }; } return p; }; }
{ const _nr4 = novaRodada; novaRodada = function () {
  const r = _nr4.apply(this, arguments);
  try { if (AR && AR.calmaria4 && AR.rodada === 3) for (const u of AR.u) if (u.lado === 'p' && u.id !== 'bau' && u.hp > 0 && !u.parado4) { u.parado4 = true; u.st.congelado = 999; { const ini = AR.u.filter(o => o.lado === 'e' && o.hp > 0); let best = null, bd = -1; for (let y = 0; y < ROWS; y++) for (let x = 0; x < 2; x++) { if (!andavel(x, y) || unidadeEm(x, y)) continue; const d = Math.min(...ini.map(o => ad(o, { x, y }))); if (d > bd) { bd = d; best = [x, y]; } } if (best) { poeira3(cxu(u), cyu(u) - 8, 10, '#c8d8f0', { v: 1 }); u.x = best[0]; u.y = best[1]; } } falaArena('A Calmaria alcança ' + u.nome + '. Ela recua para a borda com o resto da força e fica parada no meio do gesto. Viva. Sem ar.'); } } catch (e) { }
  return r; }; }

// ---------- o Colosso do Vau (o Primeiro Prendido, Cap. 1) ----------
function colossoArt4(f, s) {
  const k = 'colosso4' + (f % 2) + (s || ''); if (A3[k]) return A3[k];
  const P = new Pix(60, 76), b = f % 2, L = ramp('#6a6a5a'), Lm = ramp('#4a5a3a'), Ar = ramp('#c8d8e8');
  // pernas de lodo, juncos
  P.rect(16, 52, 10, 24, L[1]); P.rect(34, 52, 10, 24, L[1]); P.rect(15, 70, 12, 6, L[0]); P.rect(33, 70, 12, 6, L[0]);
  for (let i = 0; i < 6; i++) P.rect(12 + i * 7, 48 + (i % 2) * 3, 1, 10, Lm[3]);
  // tronco enorme, ombros de pedra de rio
  P.ball(30, 38, 22, 18, L, { amb: 0.4 }); P.ball(10, 26, 9, 8, L); P.ball(50, 26, 9, 8, L);
  for (let i = 0; i < 9; i++) P.ball(8 + (i * 13) % 46, 24 + (i * 7) % 26, 2, 2, Lm);
  // o PEITO OCO: onde o ar devia estar
  P.ball(30, 36, 7, 7, ramp('#1a1e2a')); P.ball(30, 36, 4, 4, ramp('#2a3a4a')); for (let i = 0; i < 4; i++) P.p(27 + i * 2, 33 + (i % 2) * 5, Ar[3]);
  // braços pendurados (parados no meio do gesto)
  P.rect(4, 30, 7, 24 + b, L[1]); P.rect(49, 30, 7, 22 - b, L[1]); P.ball(7, 56 + b, 5, 4, L); P.ball(52, 53 - b, 5, 4, L);
  // cabeça pequena, olhos BRANCOS sem pupila
  P.ball(30, 14, 9, 9, L); P.rect(24, 12, 4, 3, '#f0f4ff'); P.rect(33, 12, 4, 3, '#f0f4ff'); P.rect(26, 19, 8, 1, L[0]);
  // gotas de água paradas no ar em volta
  for (let i = 0; i < 10; i++) P.p((i * 23 + 5) % 58, (i * 17 + 4) % 50, '#e8f4ff');
  const c = P.outline().canvas(); return A3[k] = c;
}
INIM3.colosso4 = { nome: 'O Colosso do Vau', chefe: true, prendido4: true, mhp: 7000, atkF: 2900, atkM: 2700, defF: 60, defM: 60, vel: 9, ten: 90, des: 8, ps: 2, ia: 'cao', spr: (t, s) => colossoArt4(Math.floor(t / 30), s), xp: 0 };
Object.assign(RES3, { colosso4: { geada: 50, faisca: -30, brasa: -20, vao: 0 } });
Object.assign(ESC3, { colosso4: 10 }); Object.assign(FRAQ_FIS3, { colosso4: ['mordida'] }); Object.assign(XP3, { colosso4: 4000 }); Object.assign(COBRE3, { colosso4: 0 });
MOVES3.colosso4 = [
  { nm: 'Passo Parado', alc: [1, 1], pow: 1.15, def: { k: 'anel' }, st: ['caido', 1, 40], p: 3, quer: 'bau' },
  { nm: 'Mão de Lodo', alc: [1, 2], pow: 0.8, def: { k: 'agarrao' }, prende: true, st: ['lento', 2, 70], p: 2, rec: 2, quer: 'bau' },
  { nm: 'Silêncio', alc: [1, 3], pow: 0.7, largo: true, tipo: 'geada', def: { k: 'desvio' }, st: ['selado', 1, 60], p: 2, rec: 2 },
  { nm: 'O Ar Que Não Vem', alc: [1, 2], pow: 1.7, tipo: 'geada', def: { k: 'anel' }, prep: true, stPrep: ['quebrado', 2], p: 1, rec: 3, quer: 'bau' }];
// a cada 3 rodadas ele TENTA respirar: puxa o ar do campo, e o baú (que não respira) sente a tampa ser puxada
{ const _nr4b = novaRodada; novaRodada = function () {
  const r = _nr4b.apply(this, arguments);
  try { const c = AR && AR.u.find(o => o.id === 'colosso4' && o.hp > 0); if (c && AR.rodada > 1 && AR.rodada % 3 === 0) { aplicarEst3(c, 'grito', 2, 100, true); falaArena('O Colosso tenta respirar. O peito oco puxa o ar do campo inteiro, e nada entra. Ele fica com raiva (GRITO).'); } } catch (e) { }
  return r; }; }

// na Calmaria, se o baú cai, acabou: os parados não lutam por ele
{ const _cf4 = checarFim; checarFim = function () { try { if (AR && AR.calmaria4) { const b = AR.u.find(u => u.id === 'bau' && u.lado === 'p'); if (b && b.hp <= 0) for (const u of AR.u) if (u.lado === 'p' && u.parado4) u.hp = 0; } } catch (e) { } return _cf4.apply(this, arguments); }; }
