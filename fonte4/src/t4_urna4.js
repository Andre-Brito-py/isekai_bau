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
{ const _r4u = reino4; reino4 = async function () { const F = G.flags;
  if (F.urna4 === 'guardada' && !F.urnaNome4 && (REINO4.grupo || 'reino4') === 'reino4') await nomeiaUrna4();
  return _r4u.apply(this, arguments); }; }
{ const T = TEC3.chamarUrna4; if (T) Object.defineProperty(T, 'nm', { get() { return G.flags.urnaNome4 ? 'Chamar ' + G.flags.urnaNome4 : 'Chamar a Urna'; }, configurable: true }); }
