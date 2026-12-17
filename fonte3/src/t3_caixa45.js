// ================= T3 v45: A CAIXA DE MÚSICA — ARTE NOVA E A CAPTURA =================
// Pedido do usuário: folhas da Caixa de Música (forma SELADA e forma LIBERTA, feitas por ele) + "gostaria que fosse possível
// capturá-la também".
// - ARTE: a Caixa (mini-chefe do Antiquário, Cap. 10) usa as folhas dele (cx_*); retrato com o rosto da bailarina.
// - CAPTURA (pós-jogo, coerente com a história): no Antiquário o baú disse "Não agora. Não na véspera disso." e o Dobrador a
//   levou ("Esta aqui não é sua. — Ainda." / "Na lua cheia, eu vou estar onde a cadeira chamar"). Depois do fim do Cap. 10,
//   ao entrar no vale DE NOITE, A LUA CHEIA: o Dobrador aparece no portão e devolve a caixa. Agora é depois. O baú a guarda,
//   e de dentro da tampa sai, pela primeira vez em trezentos anos, a forma LIBERTA: a menina de porcelana (cl_*). Nome dado
//   pelo jogador (G.flags.nomeCaixa45). Se recusar, ela volta na próxima noite.
// - GUARDADA: entra na página dos Guardados (Guerra do Sono), técnica do baú "Chamar <nome>" (3 rodadas; chega com LENTO e
//   SONO nos inimigos) e o kit dela: Pirueta, Cantiga de Ninar, Dar Corda, e o GOLPE-LENDA A Canção do Sono (1 por luta).
// - NO MAPA: de dia anda pelo vale atrás da Tampinha (as duas brincam; sem Tampinha, atrás do baú); de noite, em casa
//   (dorme perto da lareira). Falas próprias; a Lume e a Ampulheta reagem uma vez.
const nmCx45 = () => G.flags.nomeCaixa45 || 'Cantiga';
const iaOk45 = k => typeof IA3ok !== 'undefined' && IA3ok && IA3[k] && IA3[k].length;
// ---------- arte: a Caixa selada (inimiga e nas cenas) ----------
{ const _cx45 = caixaArt10; caixaArt10 = function (f, est) {
  const k = est === 'hit' ? 'cx_dano' : est === 'atk' ? 'cx_ataque' : 'cx_frente';
  if (iaOk45(k)) return iaq(k, est === 'hit' ? 0 : f); return _cx45.apply(this, arguments); }; }
if (typeof WHO !== 'undefined' && WHO.caixa10) WHO.caixa10.portrait = () => (iaOk45('cx_rosto') ? iaq('cx_rosto', 0) : retratoDe3('cxm10', () => caixaArt10(0, ''), 6, 4));
// a forma liberta
const LADO45 = new WeakMap();
function libertaArt45(t, est, dir) {
  if (!iaOk45('cl_frente')) return caixaArt10(Math.floor(t / 10), '');
  if (est === 'atk') return iaq('cl_ataque', Math.floor(t / 8));
  if (est === 'hit') return iaq('cl_dano', 0);
  if (est === 'canta') return iaq('cl_dano', 2 + Math.floor(t / 20) % 2);
  if (dir && dir[1] < 0) return iaq('cl_costas', Math.floor(t / 14));
  if (dir && dir[0]) { const c = iaq('cl_lado', Math.floor(t / 10)); if (c && !LADO45.has(c)) { c._esq = true; LADO45.set(c, 1); } return c; }
  return iaq('cl_frente', Math.floor(t / 14));
}
const ROSTO45 = { n: 0, feliz: 1, triste: 2, medo: 3, brava: 4, sono: 5 };
WHO.caixa45 = { name: () => nmCx45(), portrait: () => (iaOk45('cl_rosto') ? iaq('cl_rosto', 0) : WHO.caixa10.portrait()), voice: () => sfx('blipTri', 940), col: '#f4e8ff', edge: '#9a70d0' };
const atLib45 = (x, y, est) => ({ x, y, img: t => libertaArt45(t, est || '') });

// ---------- a lua cheia ----------
function bgLua45(t) { bgVale3(t, 'noite'); const x = W - 70, y = 34; bx.fillStyle = 'rgba(255,250,220,0.12)'; bx.beginPath(); bx.arc(x, y, 26, 0, 7); bx.fill(); bx.fillStyle = '#f8f4dc'; bx.beginPath(); bx.arc(x, y, 14, 0, 7); bx.fill(); bx.fillStyle = '#e8e0c0'; bx.fillRect(x - 5, y - 3, 3, 3); bx.fillRect(x + 4, y + 4, 2, 2); }
async function luaCheia45() {
  const F = G.flags;
  cena3(t => bgLua45(t), so7([atorEu(110, 184), atorLume3(146, 182), atHor7(76, 184)])); await fadeIn(16);
  await say('* Lua cheia. Redonda de verdade, do jeito que só fica uma vez por mês. O vale está dormindo, e pela primeira vez em muito tempo, dormindo de cansaço bom.');
  await say('* No portão, sem ter passado pelo portão, alguém está de pé. Manto de papel dobrado, violeta. No lugar do rosto, uma dobra lisa. Nas mãos, com cuidado de quem segura um passarinho, uma caixa de jacarandá.');
  cena3(t => bgLua45(t), so7([atorEu(110, 184), atorLume3(146, 182), atHor7(76, 184), atDob8(214, 198), atCaixa10(192, 186)]));
  await say('Eu disse: na lua cheia, eu estaria onde a cadeira chamasse. — A cadeira agora é sua. Então ela chamou daqui.', 'dobrador8');
  await say(F.c10Caixa ? 'Ela não parou de perguntar de você. Trezentos anos sem ninguém para brincar, e ela gastou o meu bolso inteiro falando de um baú que não dormiu.' : 'Ela estava num antiquário que ninguém visitou. Tocando para ninguém. — Eu a guardei no meu bolso enquanto o mundo decidia o que ia ser.', 'dobrador8');
  await say('BAÚ! A lua ficou redonda! Todo mundo foi embora? Acabou a guerra? — Agora você me chama?', 'caixa10');
  await say('[Na véspera eu disse "não agora". — Agora é depois.]', 'sis');
  const r = await escolhaD20('* A bailarina de porcelana para de girar e espera, com a cabeça inclinada.', [{ curto: 'Guardar', txt: '"Vem. Dentro de mim é quentinho. Você disse."' }, { curto: 'Ainda não', txt: '"Mais uma lua. Eu preciso arrumar um lugar bonito para você."' }], 'n');
  if (r.i === 1) { await say('Mais uma lua. — Ela espera. Ela é boa de esperar. Eu é que não sou.', 'dobrador8'); await say('* Os dois somem num vinco. Na próxima noite de lua, o portão vai ter alguém de novo.'); await fadeOut(12); return false; }
  await say('* O Dobrador entrega a caixa. Ela é leve. É mais leve do que devia: só o que é muito amado pesa tão pouco.');
  await say('Tudo o que é guardado, um dia, alguém quer abrir. — Abra devagar.', 'dobrador8');
  await say('* E ele dobra o manto em volta de si mesmo e não está mais ali. Só o vinco no ar, que demora um pouco para desamassar.');
  await fadeOut(10);
  await libertar45(t => bgLua45(t));
  return true;
}
async function libertar45(BG, comLume = true) {
  const F = G.flags;
  const LU = comLume ? [atorLume3(150, 182)] : [];
  cena3(t => { BG(t); bx.fillStyle = 'rgba(200,170,255,' + (0.18 + 0.08 * Math.sin(t / 8)) + ')'; bx.fillRect(0, 0, W, H); }, so7([atorEu(110, 184), atHor7(76, 184)].concat(LU))); await fadeIn(10);
  sfx('door'); shake(4);
  await say('* A tampa do baú abre. A caixa entra. A tampa fecha. — Três notas, uma pausa, três notas, vindo de dentro da madeira.');
  await say('* E então a tampa abre de novo, sozinha. De dentro dela sai uma coisa que não é caixa nenhuma: uma menina pequena, de porcelana, de tutu lilás, com uma chave de corda dourada nas costas, piscando como quem acorda.');
  cena3(t => { BG(t); bx.fillStyle = 'rgba(200,170,255,0.14)'; bx.fillRect(0, 0, W, H); }, so7([atorEu(110, 184), atHor7(76, 184), atLib45(130, 190)].concat(LU)));
  await say('...Eu tenho PÉ. — Eu tenho dois pés! Ninguém nunca me tirou da caixa. Dentro de você eu não preciso ser a caixa. Eu posso ser eu!', 'caixa45');
  await say('* Ela dá uma pirueta na grama. Erra. Cai sentada. Ri. A risada é um carrilhão pequeno.');
  await say('Senhorita. — Fazia muito tempo que eu não a via de pés.', 'amp');
  await say('AMPULHETA VELHA! — Você me pega no colo? Não, eu sou grande. Você me pega no colo só um pouco?', 'caixa45');
  if (comLume) await say('Ela tem trezentos anos e o tamanho da Lurdinha. — Eu vou ter que comprar mais travesseiro. A Tampinha vai ficar com ciúme.', 'lume');
  let nm = ''; for (let i = 0; i < 3 && !nm; i++) nm = ((await textInput('O nome dela', 'Cantiga', 14, 'Como a menina da caixa vai se chamar? (até 14 letras)')) || '').trim();
  F.nomeCaixa45 = nm || 'Cantiga'; F.caixa45 = true; salvar3();
  await say('...' + nmCx45() + '. — Ninguém nunca me deu nome. Me davam corda. — ' + nmCx45() + '! ' + nmCx45() + '! Eu vou cantar meu nome até a lua ficar quadrada!', 'caixa45');
  await sis19('Guardado', 'A CAIXA DE MÚSICA (' + nmCx45() + ') agora está no baú. Técnica nova do baú: CHAMAR ' + nmCx45().toUpperCase() + '.');
  await say('[Três Guardados dentro de mim. Um mordomo, um sino e uma menina que toca. — Eu virei uma casa mesmo. Com sala de música.]', 'sis');
  await fadeOut(14); salvar3();
}
// v45b (pedido do usuário: 'não quero que ela seja capturável apenas no pós-jogo'): a escolha aparece JÁ no Antiquário,
// no lugar do 'não agora'. Quem recusa segue a história de antes (o Dobrador a leva) e tem a Lua Cheia depois do fim.
{ const _dc45 = depoisCaixa10; depoisCaixa10 = async function () {
  cena3(t => bgAntiq10(t, true), so7([atorEu(100, 184), atHor7(70, 184), atCaixa10(176, 186)])); await fadeIn(12);
  await say('* A música para. Não termina: para no meio de uma nota, como uma pergunta. A bailarina olha para a chave de corda, quebrada no chão.');
  await say('...Acabou a corda. — Você não dormiu. Ninguém nunca ficou acordado até o fim da música comigo.', 'caixa10');
  await say('Você me guarda? Dentro de você é quentinho, eu sinto daqui. Eu fico quietinha. Eu toco só de dia. Só se você pedir.', 'caixa10');
  const r = await escolhaD20('* Uma Guardada da Guerra do Sono, na véspera da lua cheia, pedindo para entrar.', [{ curto: 'Guardar', txt: '"Vem. Agora."' }, { curto: 'Não agora', txt: '"Não agora. Não na véspera disso."' }], 'n');
  if (r.i === 1) { await fadeOut(6); return _dc45.apply(this, arguments); }
  await say('[...Sim. — Um mordomo da Guerra da Hora, um sino, e agora isso. Se é para virar casa, que seja casa com música.]', 'sis');
  await say('* E alguém já está ali. Encostado na estante dos relógios parados. Manto de papel dobrado, violeta. No lugar do rosto, uma dobra lisa.');
  cena3(t => bgAntiq10(t, true), so7([atorEu(100, 184), atHor7(70, 184), atCaixa10(176, 186), atDob8(210, 196)]));
  await say('Eu vim buscá-la. — Mas ela já escolheu. Eu não tiro de ninguém o que alguém escolheu guardar.', 'dobrador8');
  await say('Na lua cheia, eu vou estar onde a cadeira chamar. — Cuide do que é seu, baú. Tudo o que é guardado, um dia, alguém quer abrir.', 'dobrador8');
  await say('* Ele some num vinco. A bailarina acena para o ar, onde ele estava.');
  await fadeOut(8);
  await libertar45(t => bgAntiq10(t, true), false);
  G.flags.c10Caixa = true; G.flags.cxCedo45 = true; salvar3();
}; }
{ const _sd45 = sede3; sede3 = async function () {
  const F = G.flags;
  try { if (F.c10Fim && !F.caixa45 && (fase3() === 'noite' || fase3() === 'madrugada') && F.lua45 !== dia5()) { F.lua45 = dia5(); await luaCheia45(); } } catch (e) { console.error(e); }
  return _sd45.apply(this, arguments); }; }
VALE7.push({ quem: 'a lua', tit: 'A Lua Cheia', vis: () => fl7('c10Fim'), feita: () => !!G.flags.caixa45, desc: 'Alguém prometeu estar onde a cadeira chamasse, na lua cheia.',
  passos: [['Entrar no vale depois que anoitecer', () => !!G.flags.caixa45]] });
// página dos Guardados
{ const q = GUERRAS19.find(g => g.k === 'caixa'); if (q) { q.cond = () => !!G.flags.caixa45; q.nm = () => 'A CAIXA DE MÚSICA (' + nmCx45() + ')'; q.d = () => G.flags.caixa45 ? 'A canção que faz dormir. Quem a tinha punha cidades inteiras para dormir e saqueava. Ela só queria alguém que ficasse acordado até o fim da música. Agora tem pé, nome e um baú.' : 'Um boato: uma canção pôs uma capital inteira para dormir.'; } }

// ---------- na luta: "Chamar <nome>" ----------
const sonoChance45 = (o, p) => (o.chefe ? p * 0.4 : p);
TEC3.chamarCaixa45 = { quem: 'bau', lv: 1, get nm() { return 'Chamar ' + nmCx45(); }, ac: 4, t: 60, pm: 25, rec: 99, alvo: 'si',
  get d() { return 'GUARDADA. ' + nmCx45() + ' sai da tampa por 3 rodadas, dançando: os inimigos ficam LENTOS e podem DORMIR (chefes resistem). Ela age em seguida, com o kit dela. 1 vez por luta.'; },
  run: async (u) => {
    if (AR.u.some(o => o.guardadoC45 && o.hp > 0)) { falaArena('Ela já está aqui.'); return; }
    const [x, y] = livrePerto3(u.x, u.y), lv = u.lv || 50;
    const A = novaUnidade({ id: 'caixaG', nome: nmCx45(), lv, mhp: 2200 + lv * 22, mmp: 0, atkF: 60, atkM: 150 + lv * 1.5, defF: 50, defM: 90, vel: 18, ten: 24, des: 22, dom: 0, ps: 4,
      spr: (t, s) => libertaArt45(t, s === 'atk' ? 'atk' : s === 'hit' ? 'hit' : ''), invocada: true, guardado: true, guardadoC45: true, ia: null }, 'p', x, y);
    A.dura = 3; AR.u.push(A); AR.fila.unshift(A);
    sfx('door'); await wait(8); if (typeof corteSuper3 === 'function') await corteSuper3(u, 'A CAIXA ABRE');
    for (const o of AR.u) if (o.lado === 'e' && o.hp > 0) { aplicarEst3(o, 'lento', 1, 100, true); aplicarEst3(o, 'sono', 1, sonoChance45(o, 40)); }
    poeira3(cx3(x), pyc(x, y) - 10, 30, '#d8b8ff', { v: 1.6 }); falaArena(nmCx45() + ': "Três notas, uma pausa... shhh. Dorme."'); await wait(24);
  } };
{ const _td45 = tecsDe3; tecsDe3 = function (u) { let L = _td45.apply(this, arguments);
  if (u && u.id === 'bau' && G.flags.caixa45 && !L.includes('chamarCaixa45')) L = L.concat(['chamarCaixa45']);
  if (!G.flags.caixa45) L = L.filter(k => k !== 'chamarCaixa45'); return L; }; }
Object.assign(TEC3, {
  k_pirueta45: { quem: 'caixaG', cria: true, nm: 'Pirueta', ac: 3, pm: 0, rec: 0, alc: [1, 3], alvo: 'ini', d: 'Uma pirueta que solta notas: x1,1 (mágico) e TONTO (30%).',
    run: async (u, o) => { await golpe(u, o, 1.1, true); if (o.hp > 0) aplicarEst3(o, 'tonto', 1, 30); poeira3(cxu(o), cyu(o) - 10, 12, '#d8b8ff', { v: 1.2 }); } },
  k_ninar45: { quem: 'caixaG', cria: true, nm: 'Cantiga de Ninar', ac: 3, pm: 0, rec: 2, alvo: 'si', d: 'Inimigos a até 2: SONO (45%; chefes 18%).',
    run: async (u) => { let n = 0; for (const q of AR.u) if (q.lado === 'e' && q.hp > 0 && ad(q, u) <= 2) { aplicarEst3(q, 'sono', 1, sonoChance45(q, 45)); n++; } sfx('rune'); falaArena(u.nome + ' canta baixinho.' + (n ? '' : ' Ninguém perto para ouvir.')); } },
  k_corda45: { quem: 'caixaG', cria: true, nm: 'Dar Corda', ac: 2, pm: 0, rec: 2, alc: [1, 4], alvo: 'ali', d: 'Gira a chave de alguém: cura 18% e REGENERA por 2 rodadas.',
    run: async (u, o) => { const h = Math.round(o.mhp * 0.18); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); aplicarEst3(o, 'regen', 2, 100, true); sfx('heal'); } },
  k_cancao45: { quem: 'caixaG', cria: true, nm: 'A Canção do Sono', ac: 5, pm: 0, rec: 99, alvo: 'si', d: 'GOLPE-LENDA (1 por luta): a música da Guerra do Sono, mas para o lado certo. Todos os inimigos: SONO (70%; chefes 28%). Aliados ganham VELA.',
    run: async (u) => { shake(6); sfx('crit'); if (typeof corteSuper3 === 'function') await corteSuper3(u, 'A CANÇÃO DO SONO');
      for (const o of AR.u) if (o.hp > 0) { if (o.lado === 'e') aplicarEst3(o, 'sono', 1, sonoChance45(o, 70)); else aplicarEst3(o, 'vela', 1, 100, true); }
      falaArena(u.nome + ': "Desta vez, eu escolho quem dorme."'); } }
});

// ---------- no mapa: de dia no vale (atrás da Tampinha), de noite em casa ----------
const diaCx45 = () => { const h = typeof H5 === 'function' ? H5() : hora3() / 60; return h >= 7 && h < 19; };
{ const _mn45 = vmMontarNPCs; vmMontarNPCs = function () { const r = _mn45.apply(this, arguments);
  try { if (G.flags.caixa45 && VM.npcs) VM.npcs.push({ k: 'caixa45', nome: nmCx45(), x: VM.px - 14, y: VM.py + 8, dir: [0, 1], cam: [], espera: 40, sumiu: !diaCx45(), f: 0, lug: 'segue2' }); } catch (e) { }
  return r; }; }
{ const _an45 = vmAtualizaNPC; vmAtualizaNPC = function (n) {
  if (n.k !== 'caixa45') return _an45.apply(this, arguments);
  n.sumiu = !diaCx45(); if (n.sumiu) return;
  const tp = VM.npcs.find(q => q.k === 'tampa38' && !q.sumiu), alvo = tp || { x: VM.px, y: VM.py };
  const dx = alvo.x - n.x, dy = alvo.y - n.y, d = Math.hypot(dx, dy);
  if (d > 220) { n.x = alvo.x - 14; n.y = alvo.y + 6; }
  if (d > 20) { const v = Math.min(1.2, 0.4 + d / 80); n.x += dx / d * v; n.y += dy / d * v; n.anda = true; n.dir = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]; }
  else { n.anda = false; if (--n.espera <= 0) { n.espera = ri5(60, 180); n.gira = 40; } }
  if (n.gira > 0) { n.gira--; n.dir = [[0, 1], [1, 0], [0, -1], [-1, 0]][Math.floor(n.gira / 5) % 4]; }   // pirueta parada
  n.f++; }; }
{ const _sn45 = vmSprNPC; vmSprNPC = function (n, t) { if (n.k === 'caixa45') { const c = libertaArt45(t, '', n.anda || n.gira > 0 ? n.dir : null, (t % 240) > 90); const m = c && meia(c); if (m && c._esq) m._esq = true; return m; } return _sn45.apply(this, arguments); }; }
const FALA45 = () => { const nf = (filhote3() || {}).nome || 'o dragão', L = [
  '* ' + nmCx45() + ' faz uma reverência de bailarina, a saia de tule abrindo como flor. "Bom dia, baú! Hoje eu toco só de dia. Eu prometi."',
  '* Ela mostra a chave de corda nas costas. "Gira um pouquinho? Só um pouquinho. Não precisa. Eu só gosto quando alguém gira."',
  '* "' + nmTampa29() + ' é minha irmã agora. Ela não sabe cantar. Ela faz TEC TEC. É o melhor tambor do mundo."',
  '* "Ninguém dormiu hoje quando eu cantei. Eu cantei BAIXINHO. Eu estou aprendendo a cantar sem fazer ninguém dormir. É difícil!"',
  '* "' + nf + ' deixou eu sentar na cabeça. Lá de cima a lua fica mais perto. Ela ainda é redonda."',
  '* Ela segura a sua madeira com as duas mãos de porcelana. "Obrigada por ficar acordado até o fim da música." E sai pulando antes de você responder.'];
  return L; };
async function falarCx45() { const F = G.flags; F.cf45 = (F.cf45 || 0) + 1; const L = FALA45(); await say(L[(F.cf45 - 1) % L.length]); }
{ const _vf45 = vmFalar; vmFalar = async function (n) {
  const F = G.flags;
  if (n && n.k === 'caixa45') return falarCx45();
  if (n && F.caixa45 && (n.k === 'lume' || n.k === 'otavio') && !(F.cx45p || {})[n.k]) { (F.cx45p = F.cx45p || {})[n.k] = 1;
    if (n.k === 'lume') { await say('Ela dorme do lado da lareira, de mão dada com a ' + nmTampa29() + '. — Eu fico olhando um tempão. Depois eu lembro que tenho que dormir também.', 'lume'); return; }
    await say('A Guardada da Guerra do Sono, de PÉ, comendo pastel do Afonso! — Ela não come. Ela segura o pastel e cheira. Eu anotei. Eu anoto tudo dela. Ela anota tudo de mim. Temos um acordo.', 'otavio'); return; }
  return _vf45.apply(this, arguments); }; }
// em casa, de noite
{ const _np45 = npcs12; npcs12 = function (d) { const L = _np45.apply(this, arguments);
  try { if (G.flags.caixa45 && typeof CIDADES12 !== 'undefined' && d === CIDADES12.casaBau && !diaCx45()) {
    const n = { id: 'caixaC45', p: 'caixa45', x: 12, y: 13, falas: 'caixaC45', rot: [[12, 13, 'olhar', 360, 'down'], [21, 15, 'dormir', 500, 'down'], [8, 12, 'olhar', 260, 'up']] };
    const one = _np45.call(this, { npcs: [n] })[0]; if (one) L.push(one); } } catch (e) { }
  return L; }; }
{ const _sg45 = sprGente12; sprGente12 = function (n, t) { if (n && n.p === 'caixa45') { const dorme = n.rot && n.rot[n.ri] && n.rot[n.ri][2] === 'dormir' && !n.mov; const c = libertaArt45(t, dorme ? 'canta' : '', n.mov ? n.dir : null, true); const m = c && meia(c); if (m && c._esq) m._esq = true; return m; } return _sg45.apply(this, arguments); }; }
FALA_ESP12.caixaC45 = async () => { await say(['* ' + nmCx45() + ' está sentada no tapete, cantarolando sem som: só mexe a boca, para não fazer ninguém dormir.', '* Ela mostra uma coisa: a Lume costurou uma capinha de lã para a chave de corda dela. "Para não pegar frio na corda."', '* Ela já está meio dormindo, encostada na ' + nmTampa29() + '. A chave de corda gira devagarinho sozinha, como um coração.'][ri5(0, 2)]); return true; };
Object.defineProperty(NOME12, 'caixa45', { get: () => 'Falar com ' + nmCx45(), configurable: true });
{ const _fe45 = typeof furosExtra12 === 'function' ? furosExtra12 : null; furosExtra12 = function (furo, npcs) { if (_fe45) _fe45(furo, npcs); for (const n of npcs || []) if (n.p === 'caixa45') furo(n.px, n.py - 6, 26, 0.7); }; }

// ---------- v46: NOTAS ANIMADAS POR CÓDIGO (as folhas novas vêm sem notas; pedido do usuário) ----------
// idle: 3 notas sobem balançando e somem; ataque: anel de 6 notas girando; canta (ninar): notas lentas, largas.
// A arte ganha uma margem (em cima e dos lados, nunca embaixo: o pé continua no mesmo lugar).
const NOTA45 = ['.##.', '.#.#', '.#..', '##..', '##..'];   // colcheia 4x5
const NOTA45b = ['.##', '.#.', '.#.', '##.', '##.'];       // semínima
function notaPix45(x, X, Y, tipo, al, e = 2) {   // e = tamanho do pixel da nota (2: continua visível com a arte reduzida pela metade na luta e no vale)
  const P = tipo ? NOTA45b : NOTA45; x.globalAlpha = al;
  for (let j = 0; j < P.length; j++) for (let i = 0; i < P[j].length; i++) if (P[j][i] === '#') { x.fillStyle = '#4a2a7a'; x.fillRect(X + (i - 1) * e, Y + (j - 1) * e, e * 3, e * 3); }
  for (let j = 0; j < P.length; j++) for (let i = 0; i < P[j].length; i++) if (P[j][i] === '#') { x.fillStyle = (i + j) % 3 ? '#d8b8ff' : '#f4e8ff'; x.fillRect(X + i * e, Y + j * e, e, e); }
  x.globalAlpha = 1;
}
const NOTAS_CACHE45 = new WeakMap();
function comNotas45(c, step, modo) {
  if (!c || !modo) return c; let M = NOTAS_CACHE45.get(c); if (!M) { M = {}; NOTAS_CACHE45.set(c, M); }
  const k = modo + step; if (M[k]) return M[k];
  const m = 16, g = mk(c.width + m * 2, c.height + m), x = g.getContext('2d'), w = g.width, h = g.height, cx = w / 2;
  if (modo === 'atk') {   // atrás e na frente: metade do anel antes da arte, metade depois
    const pts = []; for (let i = 0; i < 6; i++) { const a = step / 12 * Math.PI * 2 + i * Math.PI / 3; pts.push([cx + Math.cos(a) * (w / 2 - 8) - 4, h * 0.55 + Math.sin(a) * h * 0.16 - 2, Math.sin(a), i % 2]); }
    for (const p of pts) if (p[2] < 0) notaPix45(x, p[0], p[1], p[3], 0.7);
    x.drawImage(c, m, m); for (const p of pts) if (p[2] >= 0) notaPix45(x, p[0], p[1], p[3], 1);
  } else {
    x.drawImage(c, m, m); const n = modo === 'canta' ? 4 : 3, vel = modo === 'canta' ? 2 : 3;
    for (let i = 0; i < n; i++) { const ph = (step + i * Math.floor(12 / n)) % 12; if (ph > 10) continue;
      const lado = i % 2 ? 1 : -1, X = cx + lado * (w * 0.3 + Math.sin(ph / 12 * Math.PI * 2 + i) * (modo === 'canta' ? 6 : 3)) - 4, Y = h * 0.6 - ph * vel * 1.5;
      notaPix45(x, X, Y, i % 2, ph > 7 ? (10 - ph) / 3 : Math.min(1, ph / 2 + 0.3)); }
  }
  g._esq = c._esq; return M[k] = g;
}
const passo45 = t => Math.floor(t / 6) % 12;
// a selada (inimiga e cenas): notas em pé e no ataque
{ const _cxn = caixaArt10; caixaArt10 = function (f, est) { const c = _cxn.apply(this, arguments); if (!iaOk45('cx_frente') || est === 'hit') return c;
  return comNotas45(c, (f * 2) % 12, est === 'atk' ? 'atk' : 'idle'); }; }
// a liberta
{ const _lbn = libertaArt45; libertaArt45 = function (t, est, dir, semNota) { const c = _lbn.apply(this, arguments);
  if (semNota || est === 'hit' || !iaOk45('cl_frente')) return c;
  return comNotas45(c, passo45(t), est === 'atk' ? 'atk' : est === 'canta' ? 'canta' : 'idle'); }; }
