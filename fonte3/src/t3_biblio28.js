// ================= T3 v28: O ESCRIBA-BIBLIOTECÁRIO (arte do usuário, feita na IA de imagens a partir dos prompts) =================
// Pedido: "adicione ao jogo" as folhas do baú-estante e da forma humana do Bibliotecário (a outra escolha do Cap. 7 da T2).
// - Quem terminou a T2 como Escriba-Bibliotecário (herança evo7 'bibliotecario') já começa a T3 com essa aparência.
// - Qualquer um pode trocar no Catálogo: "Aparência do baú" (Palimpsesto / Bibliotecário). É só visual: atributos, técnicas e
//   história não mudam (G.flags.apar28).
// - Chaves: bi_* (baú) e hb_* (humano). Os quadros de LADO do baú-estante olham para a ESQUERDA (_esq). As letras que orbitam
//   ficam DOURADAS e VERDE-ÁGUA no Bibliotecário (vermelhas no Palimpsesto). Retratos: as 18 expressões novas foram ligadas às
//   mesmas emoções das do Palimpsesto (o texto escolhe a expressão do mesmo jeito).
const apar28 = () => (G.flags && G.flags.apar28) || ((G.her2 && G.her2.evo7) === 'bibliotecario' ? 'bibliotecario' : 'palimpsesto');
const ehBib28 = () => apar28() === 'bibliotecario';
function corLetras28() { return ehBib28() ? ['#ffd060', '#8fe3d8'] : ['#c83a3a', '#ff7a6a']; }
const ROSTO28 = [0, 1, 7, 8, 6, 6, 3, 2, 15, 14, 17, 14, 16, 5, 10, 9, 11, 16];   // emoção do Palimpsesto -> retrato do Bibliotecário
let PAL28 = null, IA3A28 = null;
function prepBib28() {   // monta as listas derivadas uma vez
  if (!IA3ok || IA3.hb_ataque) return;
  for (const k of ['bi_lado', 'bi_lado_andar', 'bi_lado_abre']) for (const c of IA3[k] || []) if (c) c._esq = true;
  const at = IA3.hb_ataque_raw || [], R = IA3.hb_rosto_raw || [];
  IA3.hb_ataque = [at[0], at[0], at[0], at[0], at[0], at[1], at[2], at[3], at[3]];
  IA3.hb_rosto = ROSTO28.map(i => R[i] || R[0]);
  IA3.hb_frente_p = IA3.hb_frente; IA3.hb_lado = [IA3.hb_andar_lado[0]]; IA3.hb_lado2 = IA3.hb_lado; IA3.hb_costas = [IA3.hb_andar_costas[0]];
  IA3.hb_andar2 = IA3.hb_andar_frente; IA3.hb_caido = [(IA3.hb_caido || [])[1] || (IA3.hb_caido || [])[0]];
  const ab = IA3.bi_frente_abre, ex = IA3.bi_expr; IA3.bi_expr = [ex[0], ab[1], ex[4], ex[5], ex[2]];
}
function syncApar28() {
  if (!IA3ok) return; const a = apar28(); if (IA3A28 === a) return;
  prepBib28();
  if (!PAL28) { PAL28 = {}; const fonte = (typeof IA3B6 !== 'undefined' && IA3B6) ? IA3B6 : IA3; for (const k of Object.keys(IA3)) if (k.startsWith('h_')) PAL28[k] = IA3[k]; for (const k of Object.keys(fonte)) if (k.startsWith('b_')) PAL28[k] = fonte[k]; }
  const bib = a === 'bibliotecario';
  for (const k in PAL28) { const s = k.slice(2), alt = IA3[(k[0] === 'b' ? 'bi_' : 'hb_') + s]; const v = bib && alt && alt.length ? alt : PAL28[k];
    if (k[0] === 'b') { if (typeof IA3B6 !== 'undefined' && IA3B6) IA3B6[k] = v; IA3[k] = v; } else IA3[k] = v; }
  if (typeof IA3F6 !== 'undefined') IA3F6 = null;   // a forma (Dragão/Pandora) se refaz por cima
  IA3A28 = a;
}
{ const _sf28 = syncForma6; syncForma6 = function () { syncApar28(); return _sf28.apply(this, arguments); }; }
{ const _sh28 = sprHumano3; sprHumano3 = function () { syncApar28(); return _sh28.apply(this, arguments); }; }
{ const _ae28 = atorEu; atorEu = function () { syncApar28(); return _ae28.apply(this, arguments); }; }
{ const _pm28 = WHO.me.portrait; WHO.me.portrait = function () { syncApar28(); return _pm28.apply(this, arguments); }; }
{ const _ld28 = typeof carregar3 === 'function' ? carregar3 : null; if (_ld28) carregar3 = function () { const r = _ld28.apply(this, arguments); IA3A28 = null; return r; }; }
async function telaAparencia28() {
  const ops = [{ label: 'Escriba-Palimpsesto', right: apar28() === 'palimpsesto' ? 'atual' : '', d: 'Pergaminho raspado e reescrito, penas cruzadas, letras vermelhas. Na forma humana: cabelo de marfim, olhos vermelhos.' },
    { label: 'Escriba-Bibliotecário', right: apar28() === 'bibliotecario' ? 'atual' : '', d: 'O corpo é uma estante de lombadas, livro aberto na tampa, fitas de marcador. Na forma humana: cabelo castanho com fitas, olhos verde-água, casaco de bibliotecário.' }];
  const i = await list({ x: -OXW() + Math.max(6, (W - 230) / 2), y: 60, w: Math.min(W - 12, 230), title: 'Aparência do baú', items: ops, desc: n => ops[n] && (ops[n].d + ' (Só a aparência: atributos, técnicas e história não mudam.)'), descY: 196 });
  if (i < 0) return; G.flags.apar28 = i === 1 ? 'bibliotecario' : 'palimpsesto'; IA3A28 = null; syncApar28(); sfx('item'); salvar3();
  await say('[Aparência trocada para ' + ops[i].label + '. — Por fora, outro. Por dentro, o mesmo baú. Eu conferi.]', 'sis');
}
SEDE_EXTRA3.push({ k: 'apar28', label: 'Aparência do baú', cond: () => true, d: 'Trocar o visual entre Palimpsesto e Bibliotecário (só a aparência).', run: telaAparencia28 });
