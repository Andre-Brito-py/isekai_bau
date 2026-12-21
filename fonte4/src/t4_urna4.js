// ================= T4 v25: A URNA COM A ARTE DO USUÁRIO (folhas "selada" e "liberta", t4_arte_urna.js) =================
// SELADA (un_s_*): a Urna-objeto com o véu de renda e as flores de bronze — o chefe do Cap. 3, as cenas da Forja-Mãe e o
// cut-in do Velório enquanto ela não tem nome. LIBERTA (un_l_*): se o baú a GUARDA (urna4 'guardada'), na primeira noite
// na Capital a tampa abre sozinha e ela sai de gente — uma moça de véu e cabelo de cinza, com a urna no colo — e o baú
// dá o NOME dela (urnaNome4; padrão "Cinza"). Daí em diante: retrato nas falas, cut-in do Velório com ela, e ROTINA na
// Capital (6-10 hortas com o Musgo · 10-14 banco da praça · 14-18 escadinha do coreto · 18-22 frente da Casa do Baú,
// olhando a janela · de noite, dentro do baú). Prompt e folhas: regra de arte dos guardados (bíblia).
const unF4 = (k, i) => { const L = IA3[k]; return L && L.length ? iaq(k, (i || 0) % L.length) : null; };
function escUn4(c, alvo) { if (!c) return c; const k = '_un' + alvo; if (c[k]) return c[k]; const f = alvo / c.height, r = mk(Math.max(1, Math.round(c.width * f)), alvo), x = r.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, r.width, r.height); return c[k] = r; }
// a Urna selada no lugar do desenho procedural (chefe, cenas, cut-in)
{ const _ua4 = urnaArt4; urnaArt4 = function (f, s) { const c = unF4('un_s_frente', Math.floor(f || 0) % 4); return c ? escUn4(c, 58) : _ua4.apply(this, arguments); }; }
const urnaLiberta4 = () => G.flags.urna4 === 'guardada' && !!G.flags.urnaNome4;
const atUrnaL4 = (x, y, i) => ({ x, y, img: t => escUn4(unF4('un_l_frente', i || 0), 56) });
// retrato
let FALA_UN4 = '';
WHO.urnaL = { name: () => G.flags.urnaNome4 || 'A Urna', voice: () => sfx('blip', 330), col: '#ffc8a0', portrait: () => { const L = IA3.un_l_rosto; if (!L) return null; const s = FALA_UN4;
  let i = 0; if (/obrigad|sorri|bonit|gost/i.test(s)) i = 1; else if (/chor|morto|mortos|saudade|lembr/i.test(s)) i = 4; else if (/!|\?/.test(s)) i = 5; else if (/dorm|cansad|silêncio/i.test(s)) i = 2; return iaq('un_l_rosto', Math.min(i, L.length - 1)); } };
{ const _sayU = say; say = function (text, who, opt) { if (who === 'urnaL') FALA_UN4 = text; return _sayU.apply(this, arguments); }; }
// o Velório com ela
if (typeof cutIn10 === 'function') { const _ci = cutIn10; cutIn10 = function (nm, tec, art) { if (nm === 'A Urna' || nm === nomeUrna4()) { if (urnaLiberta4()) return _ci.call(this, G.flags.urnaNome4, tec, f => escUn4(unF4('un_l_arena', 2), 64)); return _ci.call(this, nm, tec, f => escUn4(unF4('un_s_arena', f % 3 === 0 ? 0 : 2), 64)); } return _ci.apply(this, arguments); }; }
// no mapa
COND4.g4_urnaL = () => urnaLiberta4();
function urnaSpr4(n, t) { const d = n.dir || [0, 1], v = d[1] < 0 && !d[0] ? 'costas' : d[1] > 0 && !d[0] ? 'frente' : 'lado', L = IA3['un_l_' + v]; if (!L) return null;
  const i = n.mov && L.length > 1 ? 1 + Math.floor(t / 9) % (L.length - 1) : 0; let c = escUn4(iaq('un_l_' + v, i), 31);
  if (v === 'lado' && d[0] < 0) { const k = '_unEsq'; if (!c[k]) { const r = mk(c.width, c.height), x = r.getContext('2d'); x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); c[k] = r; } c = c[k]; } return c; }
{ const _sgU = sprGente12; sprGente12 = function (n, t) { if (n && n.p === 'urnaL') { const c = urnaSpr4(n, t); if (c) return c; } return _sgU.apply(this, arguments); }; }
const FALA_UN_L4 = ['...As flores do Musgo não têm nome. Eu dou nome a elas, baixinho. Ele deixa.', 'Na praça tem gente viva rindo. Eu gosto de ouvir. Os meus mortos também gostam. Eles ficam quietos para ouvir.', 'Eu fico olhando a sua janela de noite. Não é para vigiar. É que tem luz acesa. Mil anos sem janela acesa.', 'Dentro de você é morno. Os meus mortos dizem que você guarda bem. Eles sabem. Eles foram guardados muito tempo.'];
{ const _opU = opsReino4; opsReino4 = function () { const L = _opU.apply(this, arguments); L.push({ k: 'srv4_g_urnaL', label: G.flags.urnaNome4 || 'A Urna', d: '' }); return L; }; }
{ const _usU = usarReino4; usarReino4 = async function (k) { if (k === 'srv4_g_urnaL') { const n = (G.flags.fUn4 = (G.flags.fUn4 || 0) + 1); return say(FALA_UN_L4[n % FALA_UN_L4.length], 'urnaL'); } return _usU.apply(this, arguments); }; }
// a primeira noite: a tampa abre sozinha, e ela ganha nome
async function nomeiaUrna4() {
  const F = G.flags; G.humano3 = false;
  cena3(t => bgNacao10(t, F.c10Band), so7([atorEu(110, 186), atorLume3(70, 186), { x: 150, y: 190, img: t => urnaArt4(Math.floor(t / 20), '') }])); await fadeIn(16);
  await say('* A primeira noite em casa depois da Forja. A Capital dorme. E a sua tampa abre sozinha.', 'n');
  await say('* A Urna sai devagar, como quem pede licença. O véu de renda escorre da boca de bronze, e as brasas com rosto ficam em volta, olhando.', 'n');
  await say('[...Ela está tentando ter forma. — Mil anos sendo coisa. Ela não lembra como é ser alguém. Fica quieto. Deixa.]', 'sis');
  cena3(t => bgNacao10(t, F.c10Band), so7([atorEu(110, 186), atorLume3(70, 186), atUrnaL4(152, 188)])); sfx('rune'); shake(3);
  await say('* E o véu levanta. Embaixo dele, uma moça: cabelo da cor da cinza, olhos fundos e mansos, a urna segura no colo como quem segura um bebê dormindo.', 'n');
  await say('...Oi. — Desculpa. Faz tempo que eu não tenho boca. Eu esqueci que boca é para falar e não só para guardar.', 'urnaL');
  await say('Ela é linda. — Ela é TRISTE e linda. Que injustiça. Baú, ela precisa de nome. Ninguém sai de dentro de você sem nome.', 'lume');
  await say('Meus mortos me chamavam de muitas coisas. Nenhuma era minha. — Você escolhe? Você guarda bem. Você deve dar nome bem.', 'urnaL');
  let nm = ''; for (let k = 0; k < 3 && !nm; k++) nm = ((await textInput('O nome dela', 'Cinza', 12, 'O nome da Urna (até 12 letras)')) || '').trim();
  nm = nm || 'Cinza'; F.urnaNome4 = nm; sfx('heal');
  await say('...' + nm + '. — ' + nm + '. Eu tenho um nome que é meu.', 'urnaL');
  await say('* Ela repete baixinho mais umas três vezes, como quem experimenta um sapato novo. As brasas com rosto fazem um barulhinho que parece riso.', 'n');
  await say('Eu volto para dentro de você para dormir. Mas de dia eu queria ver a cidade. Ver gente viva. Posso?', 'urnaL');
  await say('Pode. — Ele deixa. Ele sempre deixa. Vem, ' + nm + ', eu te mostro onde o Musgo planta as flores.', 'lume');
  await say('[' + nm.toUpperCase() + ' agora anda pela Capital de dia (hortas, praça, coreto, a frente da Casa). No Invocar Guardado, ela vem de gente.]', 'sis');
  await fadeOut(14);
}
EVT4.push(async function () {  /* _r4u */ const F = G.flags;
  if (F.urna4 === 'guardada' && !F.urnaNome4 && (REINO4.grupo || 'reino4') === 'reino4') await nomeiaUrna4();
  });
{ const T = TEC3.chamarUrna4; if (T) Object.defineProperty(T, 'nm', { get() { return G.flags.urnaNome4 ? 'Chamar ' + G.flags.urnaNome4 : 'Chamar a Urna'; }, configurable: true }); }
// v26 ("em Invocar Guardado aparece só 'a Urna' e ela não é invocada"): ela SAI DA TAMPA de verdade — uma unidade no campo
// por 3 rodadas (de gente se tiver nome, selada se não), com o Velório na chegada e um kit próprio. Cresce com o baú (v20).
TEC3.chamarUrna4.run = async (u) => {
  if (AR.u.some(o => o.id === 'urnaG' && o.hp > 0)) { falaArena('Ela já está aqui.'); return; }
  const [x, y] = livrePerto3(u.x, u.y), lv = u.lv || 100, lib = urnaLiberta4(), nm = lib ? G.flags.urnaNome4 : 'A Urna';
  const A = novaUnidade({ id: 'urnaG', nome: nm, lv, mhp: 2600 + lv * 24, mmp: 0, atkF: 60, atkM: 160 + lv * 1.6, defF: 70, defM: 110, vel: 12, ten: 40, des: 12, dom: 0, ps: 3,
    spr: (t, s) => { const pre = lib ? 'un_l_' : 'un_s_'; const c = s === 'atk' ? unF4(pre + 'arena', 1) : s === 'hit' ? unF4(pre + 'arena', 3) : unF4(pre + 'frente', Math.floor(t / 20) % 4); return escUn4(c, s === 'atk' || s === 'hit' ? 60 : 54); },
    invocada: true, guardado: true, ia: null }, 'p', x, y);
  A.dura = 3; AR.u.push(A); AR.fila.unshift(A);
  sfx('door'); await wait(8); if (typeof corteSuper3 === 'function') await corteSuper3(u, lib ? nm.toUpperCase() + ' SAI DA TAMPA' : 'A URNA SAI DA TAMPA');
  poeira3(cx3(x), pyc(x, y) - 10, 30, '#ffb070', { v: 1.4 }); await velorio4(true);
  falaArena(nm + ': "' + (lib ? 'Os meus mortos vieram ajudar os seus vivos."' : '..."')); await wait(16);
};
Object.defineProperty(TEC3.chamarUrna4, 'd', { get() { return 'GUARDADA. ' + (urnaLiberta4() ? G.flags.urnaNome4 : 'A Urna') + ' sai da tampa por 3 rodadas e começa com o VELÓRIO (todo inimigo queima; todo aliado cura 25% e perde os estados ruins). Depois age com o kit dela. 1 vez por luta.'; }, configurable: true });
const vivosU4 = l => AR.u.filter(o => o.hp > 0 && (l === 'e' ? o.lado === 'e' : o.lado === 'p'));
Object.assign(TEC3, {
  u_fogo4: { quem: 'urnaG', cria: true, nm: 'Fogo dos Mortos', ac: 3, pm: 0, rec: 0, alc: [1, 4], alvo: 'ini', d: 'x1,15 (mágico) a até 4 casas, e QUEIMANDO (70%).', run: async (u, o) => { await golpe(u, o, 1.15, true); if (o.hp > 0) aplicarEst3(o, 'queimando', 2, 70); } },
  u_cinza4: { quem: 'urnaG', cria: true, nm: 'Cinza que Lembra', ac: 3, pm: 0, rec: 1, alc: [1, 4], alvo: 'ali', d: 'Cura 22% de um aliado e tira os estados ruins.', run: async (u, o) => { const h = Math.round(o.mhp * 0.22); o.hp = Math.min(o.mhp, o.hp + h); limparEst3(o); num(o, '+' + h, '#8aff9a'); sfx('heal'); } },
  u_vigilia4: { quem: 'urnaG', cria: true, nm: 'Vigília', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'Todo aliado a até 2 casas ganha VELA (o próximo golpe sai pela metade).', run: async u => { for (const o of vivosU4('p').filter(o => ad(o, u) <= 2)) aplicarEst3(o, 'vela', 1, 100, true); sfx('guard'); falaArena('As brasas com rosto ficam de pé em volta de vocês.'); } }
});
// ---------- o GOLPE-LENDA da Urna (v32): só depois de NOMEADA (liberta), 1 por luta, como os outros guardados ----------
// O ÚLTIMO ADEUS: os mortos dela devolvem os seus. Todo aliado CAÍDO levanta com 35% e VELA; todo inimigo leva x1,0 (mágico)
// e fica FRACO por 2 (60%). Uma vez por LUTA, mesmo se ela for chamada de novo (AR.lendaUn4).
TEC3.u_adeus4 = { quem: 'urnaG', cria: true, nm: 'O Último Adeus', ac: 5, pm: 0, rec: 99, alvo: 'si',
  get lv() { return urnaLiberta4() ? 0 : 9999; },
  get d() { return 'GOLPE-LENDA (1 por luta): os mortos de ' + (G.flags.urnaNome4 || 'a Urna') + ' devolvem os seus. Todo aliado CAÍDO levanta com 35% e VELA; todo inimigo leva x1,0 (mágico) e fica FRACO por 2 (60%).'; },
  run: async (u) => {
    if (AR.lendaUn4) { falaArena(u.nome + ': "...Eu já me despedi hoje. Uma vez por noite basta."'); sfx('cancel'); return; }
    AR.lendaUn4 = true; shake(8); sfx('crit'); if (typeof corteSuper3 === 'function') await corteSuper3(u, 'O ÚLTIMO ADEUS');
    for (const a of AR.u.filter(o => o.hp <= 0 && o.lado === 'p' && !o.capturado && !o.invocada)) {
      if (AR.u.some(q => q !== a && q.hp > 0 && q.x === a.x && q.y === a.y)) { const [x, y] = livrePerto3(a.x, a.y); a.x = x; a.y = y; }
      a.hp = Math.round(a.mhp * 0.35); a.st = {}; aplicarEst3(a, 'vela', 1, 100, true); num(a, 'DE PÉ!', '#ffd890'); if (!AR.fila.includes(a)) AR.fila.push(a); }
    for (const o of vivosU4('e')) { await golpe(u, o, 1.0, true, true); if (o.hp > 0) aplicarEst3(o, 'fraco', 2, 60); }
    poeira3(cxu(u), cyu(u) - 10, 40, '#ffb070', { v: 1.6 });
    falaArena(u.nome + ': "Vão. Eu digo adeus por vocês. Eu sei dizer adeus. É a única coisa que eu sei."'); } };
