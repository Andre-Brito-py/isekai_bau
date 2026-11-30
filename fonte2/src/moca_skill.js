// ================= A VOZ DE ÂMBAR: A MOÇA COMO HABILIDADE DO BAÚ (v124) =================
// Pedido do usuário: "acho que em gameplay não tem muita utilidade ela assumir o corpo dele, mas torne ela uma skill
// passiva/ativa bem útil" e "faça ela ser útil também no jogo 2, bem útil, para que seja possível ver o potencial dela".
// Modelo Ciel: ela vive na alma do baú; não luta sozinha; calcula, lê, conjura em paralelo.
// Liberada quando ela aparece (o fio das Cisternas, Cap. 8) ou no Cap. 9, o que vier primeiro.
//  PASSIVAS (sempre ligadas):
//   - CÁLCULO DE CÍRCULO: as páginas do Grimório custam 20% menos PM ao baú (ela fecha o círculo por ele).
//   - PRESSENTIMENTO: uma vez por luta, quando um golpe ia derrubar alguém do grupo, ela avisa a tempo: a pessoa fica com 1 PV.
//   - (a LEITURA dos três fios continua igual: o Avaliar deixa LIDO.)
//  ATIVA: barra de ÂMBAR (0-100), começa cada luta em 25. Enche com defesa perfeita (+16), boa (+8), golpe recebido (+5) e
//   página lançada pelo baú (+12). Cheia: comando ÂMBAR do baú, que NÃO gasta a vez (conjuração em paralelo):
//     ECO DE PÁGINA: ela relança agora, de graça, a última página que o baú usou nesta luta.
//     LEITURA TOTAL: todos os inimigos ficam LIDOS (3 golpes) e perdem 3 de escudo.
//     AJUSTE FINO: tira os males do grupo (veneno, queimadura, silêncio, cegueira, tontura...) e cura 15% da vida de todos.
const mocaAtiva = () => !!(G.flags && (G.flags.c8Fio || G.flags.c9Init));
const MALES_AMB = ['poison', 'burn', 'silence', 'blind', 'tonto', 'medo', 'preso', 'frio', 'lento', 'sono', 'fraco'];
function ambarMais(n) { if (!mocaAtiva() || !BT || !BT.party) return; const a0 = BT.ambar || 0; BT.ambar = Math.min(100, a0 + n); if (a0 < 100 && BT.ambar >= 100) { const b = BT.party.find(m => m.id === 'bau'); if (b) { const [x, y] = unitCenter(b); popNum(x, y - 44, 'ÂMBAR!', '#ffd890'); } sfx('rune'); } }

// início da luta
{ const _b2A = battle2; battle2 = function (cfg) { const p = _b2A.apply(this, arguments); try { BT.ambar = mocaAtiva() ? 25 : 0; BT._pressent = false; BT._ultS = null; } catch (e) { } return p; }; }

// CÁLCULO DE CÍRCULO (custo -20%)
{ const _pgA = pagina3; pagina3 = function (s) { const P = _pgA(s); if (mocaAtiva() && P.mp) { P.mp0 = P.mp; P.mp = Math.max(1, Math.round(P.mp * 0.8)); } return P; }; }

// última página do baú + barra
{ const _feA = feitico3; feitico3 = function (s) {
  const F = _feA(s), run0 = F.run;
  F.run = async function (m, t) { const r = await run0.apply(this, arguments); if (m && m.id === 'bau' && !BT._ecoAmb) { BT._ultS = s; ambarMais(12); } return r; };
  return F;
}; }
{ const _fsA = foeStrike; foeStrike = async function (e, t, pow, o = {}) {
  const r = await _fsA.apply(this, arguments);
  if (t && t.side === 'p') ambarMais(r === 'perfeito' ? 16 : r === 'bom' ? 8 : 5);
  return r;
}; }

// PRESSENTIMENTO
{ const _hmA = hurtMember; hurtMember = function (m, d0, o = {}) {
  if (mocaAtiva() && BT && !BT._pressent && m && m.hp > 1) {
    let d = d0; if (m.def0) d *= 0.5; d = Math.max(1, Math.round(d));
    if (d >= m.hp) {
      BT._pressent = true; const r = _hmA(m, 0.0001 + Math.max(0, m.hp - 1) / (m.def0 ? 0.5 : 1), o);
      const [x, y] = unitCenter(m); popNum(x, y - 30, 'PRESSENTIMENTO', '#ffd890'); callout('"' + (m.id === 'bau' ? 'Abaixa!' : m.name + ', pro lado!') + '"', '#ffd890', 50);
      return r;
    }
  }
  return _hmA.apply(this, arguments);
}; }

// comando ÂMBAR
CMD.splice(2, 0, { k: 'ambar', nm: 'Âmbar', ic: () => 'avaliar',
  desc: () => 'A moça conjura junto com você. NÃO gasta a vez. Eco de Página (relança a última página, de graça), Leitura Total (todos LIDOS e -3 de escudo) ou Ajuste Fino (tira os males e cura 15%). Barra: ' + Math.floor(BT.ambar || 0) + '/100.',
  only: m => m.id === 'bau' && mocaAtiva(), need: () => (BT.ambar || 0) >= 100, why: 'A barra de âmbar ainda não encheu' });
{ const _dcA = doCommand; doCommand = async function (m, k) {
  if (k !== 'ambar') return _dcA.apply(this, arguments);
  const ops = [BT._ultS ? 'Eco de Página' : 'Eco (sem página)', 'Leitura Total', 'Ajuste Fino', 'Agora não'];
  BT.menu.hidden = true;
  const c = await choose('{o}o que eu faço?{/}', ops, 'eco8', 3);
  if (c === 3 || c < 0 || (c === 0 && !BT._ultS)) { BT.menu.hidden = false; return false; }
  let alvo = null;
  if (c === 0) { const F = feitico3(BT._ultS); if (F.tgt === 'e' || F.tgt === 'foe' || !F.tgt) { alvo = await pickTarget('e', { pref: BT.lastTarget }); if (!alvo) { BT.menu.hidden = false; return false; } } }
  BT.ambar = 0;
  await act(m, async () => {
    const [x, y] = unitCenter(m);
    sfx('rune'); await tw(18, p => { fxRing(x, y - 10, 6 + p * 26, '#ffd890', 1 - p); brilho(x, y - 10, 4 + p * 10, '#ffe8a0', 1 - p); });
    if (c === 0) {
      callout('"Eu desenho essa. Você respira."', '#ffd890', 50);
      BT._ecoAmb = true; try { const F = feitico3(BT._ultS); await F.run(m, alvo || alive(BT.foes)[0]); } finally { BT._ecoAmb = false; }
    } else if (c === 1) {
      callout('"Eu li todos. Escuta a minha voz."', '#ffd890', 50);
      for (const e of alive(BT.foes)) { e.st.lido = Math.max(e.st.lido || 0, 3); if (e.shield) e.shield = Math.max(0, e.shield - 3); const [ex, ey] = unitCenter(e); popNum(ex, ey - 30, 'LIDO', '#ffd890'); if (typeof preverMira === 'function') preverMira(e); }
    } else {
      callout('"Fica parado. Eu arrumo."', '#ffd890', 50);
      for (const u of alive(BT.party)) { for (const s of MALES_AMB) if (u.st[s]) u.st[s] = 0; const h = Math.round(u.mhp * 0.15); u.hp = Math.min(u.mhp, u.hp + h); const [ux, uy] = unitCenter(u); popNum(ux, uy - 10, '+' + h, '#9be58a'); }
      sfx('heal');
    }
  });
  if (!G.flags.tutAmbar) { G.flags.tutAmbar = true; await say('[A moça conjurou em paralelo: o baú ainda tem a vez dele. A barra de âmbar enche quando vocês defendem bem e quando o baú lança páginas.]', 'cat'); }
  if (BT.menu) BT.menu.hidden = false;
  return false;
}; }
// barra de âmbar desenhada sob o baú
{ const _duA = drawUnit; drawUnit = function (u) {
  const r = _duA.apply(this, arguments);
  if (u && u.id === 'bau' && u.hp > 0 && mocaAtiva() && BT && BT.on !== false) {
    const [x, y] = unitCenter(u), a = Math.floor(BT.ambar || 0), w = 26, X = Math.round(x - w / 2), Y = Math.round(u.y + 4);
    bx.fillStyle = '#1a1008'; bx.fillRect(X - 1, Y - 1, w + 2, 4); bx.fillStyle = a >= 100 ? (Math.floor(BT.t / 8) % 2 ? '#ffe8a0' : '#ffd060') : '#c8902a'; bx.fillRect(X, Y, Math.round(w * a / 100), 2);
  }
  return r;
}; }
// apresentação, uma vez, na primeira luta depois que ela chegou
{ const _b2T = battle2; battle2 = function (cfg) {
  const p = _b2T.apply(this, arguments);
  if (mocaAtiva() && !G.flags.tutAmbar0) { G.flags.tutAmbar0 = true; try { callout('Voz de Âmbar: páginas -20% PM · salva alguém 1x · barra âmbar = comando ÂMBAR', '#ffd890', 160); } catch (e) { } }
  return p;
}; }
