// ================= T4 v21: OS GUARDADOS NO REINO + O GRIMÓRIO E A PESQUISA DE FUSÕES (pedidos do usuário) =================
// 1) "adicione a mesma rotina que os guardados tinham no reino na T3": na CAPITAL, com a agenda da T3 (t3_guardados25):
//    A AMPULHETA (o mordomo): 6-10 varre a frente da Casa do Baú · 10-14 ajuda na cozinha (a Pastelaria do Seu Ozório) ·
//    14-18 acerta o relógio do Salão · 18-22 serve na praça · de noite dorme na tampa. O SINO: 6-12 bate ferro na Forja do
//    Reino · 12-17 vigia a porta do Salão · 17-22 toca a hora da janta na praça · de noite na tampa. Os dois ficam ~3 dias
//    em 10 dentro do baú (noBau25, o mesmo dia da T3). A CAIXA: de dia anda atrás de você pela Capital, dançando (pirueta
//    parada); de noite em casa. Falar com eles: as falas da T3 (CONV_EXTRA3) e as novas da Capital.
// 2) "onde consulto o grimório para refazer e criar feitiços? como pesquiso novas combinações?": menu (X/☰) > GRIMÓRIO:
//    abrir o Grimório (a mesa de escrever da T3), PESQUISAR UMA FUSÃO (escolhe dois sigilos; 1 tinta por tentativa; se
//    fecha, aprende o SELO; se não fecha, ganha uma pista de com quem um deles mistura) e os selos conhecidos. A Ofélia
//    continua ensinando um selo por dia junto com as tintas (Cartório).

Object.assign(COND4, {
  g4_amp: () => !!G.flags.c5Fim3, g4_sino: () => !!G.flags.sinoFim11, g4_caixa45: () => !!G.flags.caixa45
});
const GUARD_T4 = ['amp', 'sino', 'caixa45'];
const dentroBau4 = p => { try { if (p === 'caixa45') return !diaCx45(); return noBau25(p); } catch (e) { return false; } };
{ const _naG = npcAnda12; npcAnda12 = function (n, todos) {
  if (!n || !GUARD_T4.includes(n.p) || !n.horas) return _naG.apply(this, arguments);
  if (dentroBau4(n.p)) { n.some = true; n.mov = false; return; }
  const R = rotHora4(n); if (R.r === 'casa') { n.some = true; n.mov = false; return; }
  if (n.some) { n.some = false; if (CID12.P) { n.px = CID12.P.x + 12; n.py = CID12.P.y + 2; } n._poof = 30; }   // volta saindo da tampa, do seu lado
  if (n.p === 'caixa45') n.fantasma = true;   // v24: ela anda colada em você: não pode te prender
  if (n.p === 'caixa45' && R.r[0][2] === 'segue' && CID12.P) {   // anda atrás de você, dançando
    const P = CID12.P, dx = P.x - 14 - n.px, dy = P.y + 6 - n.py, d = Math.hypot(dx, dy);
    if (d > 260) { n.px = P.x - 14; n.py = P.y + 6; }
    if (d > 20) { const v = Math.min(1.25, 0.4 + d / 80); n.px += dx / d * v; n.py += dy / d * v; n.mov = true; n.dir = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy) || 1]; }
    else { n.mov = false; if (--n._esp <= 0 || !n._esp) { n._esp = 90 + Math.floor(Math.random() * 120); n._gira = 40; } }
    if (n._gira > 0) { n._gira--; n.dir = [[0, 1], [1, 0], [0, -1], [-1, 0]][Math.floor(n._gira / 5) % 4]; }
    return; }
  return _naG.apply(this, arguments); }; }
{ const _sgG = sprGente12; sprGente12 = function (n, t) {
  if (n && GUARD_T4.includes(n.p)) { try { const c = vmSprNPC({ k: n.p, dir: n.dir || [0, 1], anda: !!n.mov, x: n.px, y: n.py, gira: n._gira || 0 }, t); if (c) return c; } catch (e) { } }
  return _sgG.apply(this, arguments); }; }
{ const _dpG = depois12; depois12 = function (cx, cy, t, npcs) { _dpG.apply(this, arguments);
  for (const n of npcs || []) if (n._poof > 0 && !n.some) { n._poof--; for (let i = 0; i < 3; i++) { bx.fillStyle = n.p === 'amp' ? '#ffd890' : '#f0b060'; bx.fillRect(Math.round(n.px - cx + Math.sin(t * 0.3 + i * 2) * 8), Math.round(n.py - cy - 10 - (30 - n._poof) * 0.6 - i * 3), 1, 1); } } }; }
const FALA_G4 = {
  amp: ['A Capital tem quarenta e dois relógios, senhor. Trinta e nove estavam errados. Agora são quarenta e dois certos. Com licença.', 'O Seu Ozório me deixa cortar a cebola. Diz que eu corto "no tempo certo". Eu corto no tempo certo.', 'O relógio do Salão atrasa três minutos por semana. Eu adianto três minutos toda quinta. Ninguém precisa saber.'],
  sino: ['Na Forja do Reino eu sou a bigorna. Eles batem, eu canto. Ninguém se machuca. QUASE ninguém.', 'Eu vigio a porta do Salão. Embaixador da Coroa entra, eu olho. Ele anda mais reto. HA!', 'Hora da janta: eu toco DEVAGAR. A cidade inteira para e vai comer. Isso é mandar com o porquê, baú. Eu aprendi.'],
  caixa45: ['* Ela gira na sua frente, para, faz uma reverência e continua dançando atrás de você. A Capital inteira já se acostumou.', '* Ela aponta para o coreto, depois para você, depois para a Lume. Gira duas vezes. Você entende: "o baile é hoje".', '* Uma criança imita a pirueta dela e cai sentada. A Caixa para, ajuda a criança a levantar, e ensina de novo. Devagar.']
};
{ const _opG = opsReino4; opsReino4 = function () { const L = _opG.apply(this, arguments);
  for (const k of GUARD_T4) L.push({ k: 'srv4_g_' + k, label: k === 'amp' ? (G.flags.nomeAmp3 || 'A Ampulheta') : k === 'sino' ? (G.flags.nomeSino11 || 'O Sino') : (typeof nmCx45 === 'function' ? nmCx45() : 'A Caixa'), d: '' });
  const i = L.findIndex(o => o.k === 'vao4'); L.splice(i >= 0 ? i + 1 : L.length, 0, { k: 'grim4', label: 'Grimório', d: 'Escrever e refazer as páginas de magia; pesquisar fusões novas; ver os selos.', menu: true });
  return L; }; }
async function falaGuardado4(k) {
  const F = G.flags, n = (F['fg4' + k] = (F['fg4' + k] || 0) + 1);
  const conv = (typeof CONV_EXTRA3 !== 'undefined') && CONV_EXTRA3.find(c => c.k === k);
  if (conv && n % 2 === 0) { try { return await conv.run(Math.floor(n / 2)); } catch (e) { } }
  const L = FALA_G4[k]; await say(L[Math.floor(n / 2) % L.length], k === 'caixa45' ? 'n' : k);
}
// ---------- a pesquisa de fusões ----------
async function pesquisaFusao4() {
  const Gm = grim3(), S = selos8(), E = (Gm.elems || []).filter(e => ELX3[e]);
  if (E.length < 2) return say('[Para pesquisar uma fusão, é preciso conhecer pelo menos dois sigilos.]', 'sis');
  const pick = async (tit, excl) => { const ops = E.filter(e => e !== excl).map(e => ({ e, label: ELX3[e].nm, d: 'Sigilo de ' + ELX3[e].nm + '.' })); ops.push({ e: null, label: 'Voltar', d: '' });
    const i = await list({ x: -OXW() + Math.max(6, (W - 170) / 2), y: 30, w: 170, title: tit, items: ops, desc: n => ops[n] && ops[n].d, descY: 196, maxVis: 9 }); return i < 0 ? null : ops[i].e; };
  for (;;) {
    const conhecidas = Object.keys(FUS8).filter(k => S[k]).length, possiveis = Object.keys(FUS8).filter(k => k.split('+').every(e => E.includes(e))).length;
    await say('[Pesquisa de fusões: ' + conhecidas + ' selos conhecidos; com os seus sigilos dá para descobrir ' + Math.max(0, possiveis - Object.keys(FUS8).filter(k => S[k] && k.split('+').every(e => E.includes(e))).length) + ' ainda. Cada tentativa gasta 1 tinta (você tem ' + tintaTotal8() + ').]', 'sis');
    const a = await pick('1º sigilo'); if (!a) return; const b = await pick('2º sigilo', a); if (!b) return;
    const k = chaveFus8(a, b), F = FUS8[k];
    if (F && S[k]) { await say('[' + ELX3[a].nm + ' + ' + ELX3[b].nm + ' = ' + F.nm + '. Esse selo você já tem: ' + F.d + '.]', 'sis'); continue; }
    if (tintaTotal8() < 1) { await say('[Sem tinta. A Ofélia vende no Cartório; a Botica e a Madame Pavio também.]', 'sis'); return; }
    gastaTinta8(1); sfx('rune');
    if (F) { S[k] = 1; sfx('item'); await say('* Você traça os dois sigilos lado a lado. As linhas se procuram, se encostam e FECHAM num desenho só. {y}Selo de fusão: ' + ELX3[a].nm + ' + ' + ELX3[b].nm + ' = ' + F.nm + '{/} (' + F.d + '). Já dá para escrever no Grimório.'); }
    else { const pista = Object.keys(FUS8).filter(q => !S[q] && q.split('+').includes(a) && q.split('+').every(e => E.includes(e)));
      await say('* As linhas de ' + ELX3[a].nm + ' e ' + ELX3[b].nm + ' se empurram e não fecham. A tinta escorre.' + (pista.length ? ' Mas a ponta do ' + ELX3[a].nm + ' puxa para outro lado, como quem aponta: {y}' + ELX3[pista[0].split('+').find(e => e !== a)].nm + '{/}.' : ' O ' + ELX3[a].nm + ' já não tem fusão nova com os seus sigilos.')); }
  }
}
async function grimorio4() {
  for (;;) {
    const ops = [{ k: 'abrir', label: 'Abrir o Grimório', d: 'Escrever, refazer ou apagar páginas: sigilo, sinais, marca, tamanho, e traçar o anel.' },
      { k: 'pesq', label: 'Pesquisar uma fusão', d: 'Junte dois sigilos e veja se fecham num selo novo. 1 tinta por tentativa.' },
      { k: 'selos', label: 'Selos conhecidos', d: 'As fusões que você já sabe traçar.' }, { k: 'sair', label: 'Fechar', d: '' }];
    const i = await list({ x: -OXW() + Math.max(6, (W - 190) / 2), y: 50, w: 190, title: 'Grimório', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 });
    const k = i < 0 ? 'sair' : ops[i].k; if (k === 'sair') return;
    if (k === 'abrir') await telaGrimorio8(); if (k === 'pesq') await pesquisaFusao4(); if (k === 'selos') await verSelos8();
  }
}
{ const _usG = usarReino4; usarReino4 = async function (k) {
  if (k === 'grim4') return grimorio4();
  if (k.startsWith('srv4_g_') && FALA_G4[k.slice(7)]) return falaGuardado4(k.slice(7));
  return _usG.apply(this, arguments); }; }
