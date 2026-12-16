// ================= T3 v32: O TESTE DO DOBRADOR É DO BAÚ =================
// Pedido do usuário: na luta contra o Dobrador (Cap. 8, a votação da cadeira) não faz sentido os outros aliados lutarem:
// é o teste para o baú virar Pilar. Só o baú — e, no máximo, o dragão, que é "invocação" dele.
// - lutaVila3 seed 8801: party = [baú, dragão (se houver)]. O Dobrador traz o eco dele; o baú traz o dragão. Simetria.
// - Cena antes: o Dobrador proíbe o grupo ("cadeira não se senta em grupo"), a Lume protesta e cede, o Brann confirma a
//   regra velha, o Dobrador aceita o dragão ("é seu, como o meu eco é meu").
// - Na luta: falas da arquibancada (Lume, Brann, Kaarvo, Santa) e do Dobrador em algumas rodadas.
// - Depois: uma cena curta, o Dobrador reconhece que o baú lutou sozinho.
let PIL32 = null;
const partyPilar32 = () => ['bau', 'filhote'].map(k => (G.grupo3 || []).find(m => m.id === k)).filter(Boolean);
async function antesDobra32() {
  const fil = filhote3(), ng = typeof nomeGaia7 === 'function' ? nomeGaia7() : 'o dragão';
  cena3(t => bgSalaoDia8(t), so7([atorEu(120, 184), atorLume3(150, 184), atBrann8(22, 196), atDob8(206, 198)].concat(fil ? [atGaia7(76, 192)] : []))); await fadeIn(10);
  await say('* A Lume dá um passo para o lado do baú. Os outros também. O Dobrador levanta um dedo, sem pressa, e o passo deles dobra: eles chegam exatamente onde estavam.');
  await say('Não. — Cadeira não se senta em grupo. Ninguém subiu aqueles degraus de mão dada. Se eu vou dobrar alguém, eu dobro UM.', 'dobrador8');
  await say('Ele luta comigo desde a primeira porta. Eu não vou ficar olhando de—', 'lume');
  await say('Vai, menina. — É a regra velha, mais velha que a Coroa. Eu subi sozinho. O Kaarvo subiu sozinho. A Santa subiu sozinha e de chinelo. Ninguém ganha cadeira com o braço dos outros.', 'brann');
  await say('* A Lume aperta a lanterna até os dedos ficarem brancos. Depois dá um passo para trás. Só um.');
  await say('Então dobra ele de uma vez. Ele não quebra. — Eu já tentei. Ele só abre a tampa e ri.', 'lume');
  if (fil) {
    await say('* ' + ng + ' não recua. Fica de pé atrás do baú, as asas meio abertas, e olha para o Dobrador sem piscar.');
    await say('E o dragão? — ...O dragão pode. Ele é seu, como esse aí atrás de você é meu.', 'dobrador8');
    await say('* O eco, de pé atrás do baú, inclina a dobra do rosto, como quem cumprimenta.');
    await say('Eu trago o meu eco. Você traz o seu filho. — Justo. Eu gosto de justo. É raro.', 'dobrador8');
  } else await say('Sozinho, então. Eu trago o meu eco. Você traz a sua tampa. — Justo.', 'dobrador8');
  await say('[...Sem a Lume. Sem ninguém para curar. Tudo que tiver que ser feito, quem faz é a gente. — Eu fico aqui dentro. Isso conta como junto.]', 'sis');
  await fadeOut(10);
}
async function depoisDobra32(r) {
  cena3(t => bgSalaoDia8(t), so7([atorEu(120, 184), atorLume3(150, 184), atDob8(206, 198)].concat(filhote3() ? [atGaia7(76, 192)] : []))); await fadeIn(10);
  await say('Ninguém segurou a sua tampa. Ninguém curou a sua madeira. — É isso que a cadeira quer saber. Não se você tem amigos. Se você fica de pé quando eles não podem entrar.', 'dobrador8');
  await say('* A Lume já está do lado do baú antes do Dobrador terminar a frase. Ninguém viu ela atravessar o Salão. Nem o Dobrador.');
  await say('...Isso aí foi uma dobra? — Não. Foi pior. Foi pressa.', 'dobrador8');
  await fadeOut(8);
}
const ARQ32 = [
  [1, 'Lume (da arquibancada): "Eu tô AQUI! Eu tô olhando! Não ouse cair!"'],
  [2, 'O Dobrador: "Sem cura. Sem escudo de ninguém. Como é a madeira sozinha, baú?"'],
  [3, 'Brann (da arquibancada): "Bate no que tem SOMBRA! HA! Eu não disse nada, eu não disse nada."'],
  [4, 'Kaarvo (da arquibancada): "Ele está cansando. Dobrar dói. Eu sei porque eu mordi."'],
  [6, 'Santa (da arquibancada): "Vai, meu filho! Ai, Deus me perdoe, eu tô torcendo num voto."'],
  [8, 'O Dobrador: "Trezentos anos sem ninguém me fazer suar. — Continua."']
];
{ const _lv32 = lutaVila3; lutaVila3 = async function (cfg) {
  if (cfg && cfg.seed === 8801 && cfg.dobra8 && !cfg.party) {
    try { await antesDobra32(); } catch (e) { }
    PIL32 = {}; let r; try { r = await _lv32.call(this, Object.assign({}, cfg, { party: partyPilar32(), pilar32: true })); } finally { PIL32 = null; }
    try { await depoisDobra32(r); } catch (e) { }
    return r;
  }
  return _lv32.apply(this, arguments); }; }
{ const _a32 = arena3; arena3 = function (cfg) { const p = _a32.apply(this, arguments); if (AR && cfg && cfg.pilar32) { AR.pilar32 = PIL32 || {}; AR.rende = Object.assign({}, AR.rende, { dobrador8: 0.88 });   /* duelo: basta sangrar 12% */
    for (const e of AR.u) if (e.lado === 'e' && (e.id === 'dobrador8' || e.id === 'eco8')) { e.atkF = Math.round(e.atkF * 0.8); e.atkM = Math.round(e.atkM * 0.8); } } return p; }; }
{ const _nr32 = novaRodada; novaRodada = function () {
  try { const P = AR && (AR.pilar32 || PIL32); if (P && !AR.fimFeito) { const n = AR.rodada + 1, L = ARQ32.find(a => a[0] === n && !P[n]); if (L) { P[n] = 1; setTimeout(() => { if (AR && !AR.fimFeito) falaArena(L[1]); }, 600); } } } catch (e) { }
  return _nr32.apply(this, arguments); }; }
