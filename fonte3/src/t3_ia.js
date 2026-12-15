// ================= T3: ARTE NOVA DO USUÁRIO (folhas geradas por ele na IA de imagens; v0.3) =================
// Recortadas e reduzidas por arte_ia/extrai_bau.py e extrai_gente.py (fundo removido, paleta reduzida, contorno de 1 px).
//  - BAÚ ESCRIBA-PALIMPSESTO: parado/andar(pulo)/abrir em frente, lado e costas; expressões; mordida; dano; derrota.
//    Vale quando a herança tem evo7 'palimpsesto' (o caminho do usuário e o padrão). Retrato das falas = expressões
//    (tampa fechada / boca aberta alternando quando fala). As LETRAS VERMELHAS orbitando continuam desenhadas por código.
//  - FORMA HUMANA (cabelo creme, olhos vermelhos, casaco de pergaminho com texto riscado, cachecol vermelho): corpo
//    (frente/lado/costas, andar, ataque com o aro, caído) e 18 retratos com expressão escolhida pelo texto.
//  - LUME (nova arte: chama na cabeça, casaco claro com capa vinho): corpo, andar, magia, reações, sentada e 6 retratos.
const IA3 = {}; let IA3ok = false;
function carregarIA3() {
  const jobs = [];
  for (const [k, L] of Object.entries(ARTE_IA3)) { IA3[k] = []; L.forEach((u, i) => jobs.push(new Promise(r => { const im = new Image(); im.onload = () => { const c = mk(im.width, im.height); c.getContext('2d').drawImage(im, 0, 0); IA3[k][i] = c; r(); }; im.onerror = () => r(); im.src = u; }))); }
  return Promise.all(jobs).then(() => { for (const k in IA3) for (const c of IA3[k]) if (c) c._esq = false;   /* as artes de lado (baú, Dragão, Pandora) olham para a DIREITA (a tampa abre para a direita): antes marcadas como esquerda, o baú andava de costas */ IA3ok = true; });
}
const iaq = (k, i = 0) => { const L = IA3[k]; return L && L.length ? L[((i % L.length) + L.length) % L.length] : null; };
const bauIA3 = () => IA3ok && (!!(G.flags && G.flags.forma6) || !!(G.flags && G.flags.apar28) || ['palimpsesto', 'bibliotecario'].includes((G.her2 && G.her2.evo7) || 'palimpsesto'));
// ---------- o baú ----------
{ const _sb = sprBau3; sprBau3 = function (t, st) {
  if (!bauIA3()) return _sb(t, st);
  if (st === 'atk') return iaq('b_ataque', Math.floor((t / 6)) % 2);
  if (st === 'hit') return iaq('b_dano', 0);
  if (st === 'boca') return iaq('b_expr', 1);
  return iaq('b_frente', Math.floor(t / 16));
}; }
// letras vermelhas orbitando (a aura que o usuário gostou), em volta de um ponto
function letrasPalimpsesto3(x, y, t, raio = 14, n = 5, esc = 1) {
  const L = 'ABCDEFGHIJLMNOPQRSTUVXZ';
  for (let i = 0; i < n; i++) { const ph = ((t * 0.6 + i * 40) % 200) / 200, a = ph * 6.28 + i, cx = x + Math.cos(a) * (raio + ph * 8) * esc, cy = y + 6 - ph * 40 * esc; txt(L[(i * 7 + (t / 60 | 0)) % L.length], cx, cy, { col: (typeof corLetras28 === 'function' ? corLetras28() : ['#c83a3a', '#ff7a6a'])[i % 2], alpha: Math.sin(ph * 3.14) * 0.9 }); }
}
// ---------- retratos com expressão ----------
const EXP3 = { me: 0, lume: 0 };
function expHumano(t) {
  t = String(t).toLowerCase();
  if (/\?!|!\?|o quê|quem\?|\bé\?|sério\?/.test(t)) return 4;
  if (/haha|hehe|rá|kkk/.test(t)) return 7;
  if (/covarde|droga|cala|não!/.test(t)) return 8;
  if (/desculpa|saudade|último|perd|esque/.test(t)) return 9;
  if (/bom dia|obrigad|tá bom|tudo bem/.test(t)) return 13;
  if (/nariz|fila|encomenda|engraçad|guardei|só baú/.test(t)) return 1;
  if (/ela disse|ela mandou|três graus|torto/.test(t)) return 14;
  return 0;
}
function expLume(t) {
  t = String(t).toLowerCase();
  if (/o quê|\?!|mentira|como é que/.test(t)) return 4;
  if (/calada|humf|namorada|ninguém te perguntou|covarde/.test(t)) return 1;
  if (/haha|hehe|bom dia/.test(t)) return 5;
  if (/não fala assim|fiquei acordada/.test(t)) return 2;
  if (/dormindo|conferindo/.test(t)) return 3;
  return 0;
}
{ const _sayX = say; say = function (text, who = 'n', opt = {}) { if (who === 'me') EXP3.me = opt && opt.exp != null ? opt.exp : expHumano(text); if (who === 'lume') EXP3.lume = opt && opt.exp != null ? opt.exp : expLume(text); return _sayX(text, who, opt); }; }
{ const _pm = WHO.me.portrait; WHO.me.portrait = function (falando) {
  if (!IA3ok) return _pm.apply(this, arguments);
  if (G.humano3) return iaq('h_rosto', EXP3.me);
  if (bauIA3()) return iaq('b_expr', falando && Math.floor(FRAME / 7) % 2 ? 1 : 0);
  return _pm.apply(this, arguments);
}; }
Object.defineProperty(WHO.me, 'bigP', { get: () => IA3ok && (G.humano3 || bauIA3()), configurable: true });
WHO.me.bob = fala => fala ? (Math.floor(FRAME / 9) % 2) : 0;
Object.assign(WHO.lume, { portrait: () => IA3ok ? iaq('l_rosto', EXP3.lume) : PT('lumeh'), bob: fala => fala ? (Math.floor(FRAME / 9) % 2) : 0 });
Object.defineProperty(WHO.lume, 'bigP', { get: () => IA3ok, configurable: true });
// ---------- corpo nas cenas ----------
{ const _ae = atorEu; atorEu = function (x, y) {
  const a = _ae(x, y), _img = a.img;
  a.img = t => {
    if (IA3ok && G.humano3) return iaq('h_frente_p', 0); // um quadro só + a respiração de 1 px (igual aos outros)
    if (bauIA3()) return iaq('b_frente', Math.floor(t / 16));
    return _img(t);
  };
  a.aura = true; return a;
}; }
function atorLume3(x, y, pose = 'frente') {
  return { x, y, resp: true, img: t => {
    if (!IA3ok) { const L = IMG.sp.lumeHuman; return L && L.length ? L[Math.floor(t / 14) % L.length] : null; }
    if (pose === 'dorme') return iaq('l_sentada', 1);
    if (pose === 'brava') return iaq('l_reacao', 3);
    return iaq('l_frente', 0);
  } };
}
{ const _sl = sprLume3; sprLume3 = function (t, st) { if (!IA3ok) return _sl(t, st); if (st === 'atk') return iaq('l_magia', 3 + Math.floor(t / 8) % 2); return iaq('l_frente', 0); }; }
