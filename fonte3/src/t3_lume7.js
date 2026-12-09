// ================= O MENU DE LUTA DA LUME (pedido do usuário: "arrume o menu de luta da Lume: as técnicas e magias dela
// estão todas no mesmo lugar; ainda nem consegui encontrar a Acalanto, a habilidade de cura tão característica dela").
// 1) AS TRÊS DE SEMPRE VOLTAM (eram as primeiras dela na T2 e tinham ficado de fora da grade):
//    ACALANTO (cura 35% de um aliado a até 4, ou dela mesma, e tira queimando/lento/congelado; 2 AÇ, 8 PM) — com o
//    Microfone de Lata vira ACALANTO EM CORO (25% em todo aliado a até 3; 3 AÇ, 16 PM), como a peça sempre prometeu.
//    VELA PROTETORA (uma velinha ao lado do aliado: metade do próximo golpe e cura 10%; 2 AÇ, 6 PM).
//    OFUSCAR (clarão nos olhos: luz 0.6 e LENTO; 3 AÇ, 10 PM; alcance 1-5 com visão).
// 2) O MENU EM GRUPOS: "Técnicas/Cantigas" abre primeiro os grupos — CURA (Acalanto sempre em primeiro), PROTEÇÃO E
//    APOIO, LUZ (ATAQUE) — com quantas estão prontas em cada; dentro, só as daquele grupo. B volta aos grupos.

const TEC_L7 = {
  acalanto: { quem: 'lume', lv: 1, nm: 'Acalanto', ac: 2, pm: 8, alc: [0, 4], alvo: 'ali', d: 'A canção de ninar dela: cura 35% da vida de um aliado (ou dela) e tira Queimando, Lento e Congelado.',
    run: async (u, o) => { sfx('heal'); for (let i = 0; i < 3; i++) AR.fx.push({ k: 'proj', a: { x: cxu(u), y: cyu(u) - 12 }, b: { x: cxu(o) - 6 + i * 6, y: cyu(o) - 16 }, t: -i * 3, c: i % 2 ? '#ffd060' : '#fff0a0' }); await wait(10);
      const h = Math.round(o.mhp * 0.35); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); for (const k of ['queimando', 'lento', 'congelado']) o.st[k] = 0; luz3(cxu(o), cyu(o) - 10, 24, '#ffd060', 0.4); } },
  acalantoCoro: { quem: 'lume', lv: 1, nm: 'Acalanto em Coro', ac: 3, pm: 16, alvo: 'si', fxReq: 'microfone', d: 'Com o Microfone de Lata: o Acalanto para todo mundo. Cura 25% de cada aliado a até 3 e tira Queimando, Lento e Congelado.',
    run: async (u) => { sfx('heal'); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 3) { const h = Math.round(o.mhp * 0.25); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); for (const k of ['queimando', 'lento', 'congelado']) o.st[k] = 0; } shake(2); } },
  velaProt: { quem: 'lume', lv: 1, nm: 'Vela Protetora', ac: 2, pm: 6, alc: [0, 4], alvo: 'ali', d: 'Uma velinha acesa ao lado do aliado: o próximo golpe que ele levar sai pela metade, e cura 10% agora.',
    run: async (u, o) => { sfx('buff'); o.st.vela = 1; const h = Math.round(o.mhp * 0.1); o.hp = Math.min(o.mhp, o.hp + h); num(o, 'VELA +' + h, '#ffd890'); luz3(cxu(o), cyu(o) - 10, 18, '#ffd890', 0.35); } },
  ofuscar: { quem: 'lume', lv: 1, nm: 'Ofuscar', ac: 3, pm: 10, alc: [1, 5], visao: true, alvo: 'ini', d: 'Um clarão nos olhos de um inimigo: luz (0.6) e ele fica LENTO.',
    run: async (u, o) => { TIPO3 = 'luz'; AR.fx.push({ k: 'proj', a: { x: cxu(u), y: cyu(u) - 10 }, b: { x: cxu(o), y: cyu(o) - 10 }, t: 0, c: '#ffffff' }); await wait(8); await golpe(u, o, 0.6, true, true); if (o.hp > 0) { aplicarEst3(o, 'lento', 1, 80); num(o, 'OFUSCADO', '#fff0a0'); } } }
};
Object.assign(TEC3, TEC_L7);
// o Acalanto em Coro só com o Microfone (e aí ele SUBSTITUI o Acalanto, como na T2)
{ const _tl7 = tecsDe3; tecsDe3 = function (u) { let L = _tl7.apply(this, arguments); if (!u || u.id !== 'lume') return L;
  const mic = !!(u.fx && u.fx.microfone); L = L.filter(k => k !== (mic ? 'acalanto' : 'acalantoCoro'));
  for (const k of ['acalanto', 'velaProt', 'ofuscar']) if (!L.includes(k) && (k !== 'acalanto' || !mic)) L.push(k); if (mic && !L.includes('acalantoCoro')) L.push('acalantoCoro');
  return L; }; }

// ---------- o menu em grupos ----------
const GRUPOS_L7 = [
  { nm: 'Cura', cor: '#8aff9a', d: 'Curar e tirar os males: Acalanto, Canção, Lareira Viva, Cantiga de Acordar, Canção da Fonte.', ks: ['acalanto', 'acalantoCoro', 'cancao', 'lareiraViva', 'acordar', 'fonte'] },
  { nm: 'Proteção e apoio', cor: '#ffd890', d: 'Velas, passos, coragem e leitura: Vela Protetora, Coro de Velas, Marcha, Verso Novo, Vela-guia.', ks: ['velaProt', 'coroVelas', 'marcha', 'versoNovo', 'velaGuia'] },
  { nm: 'Luz (ataque)', cor: '#fff0a0', d: 'A luz que machuca: Ofuscar, Faísca Tripla, Serenata, Desafino, Lamento, Canção de Ninar, Aurora, Raio da Alvorada.', ks: ['ofuscar', 'faiscaTripla', 'serenata', 'desafino', 'lamento', 'ninar', 'aurora', 'raioAurora'] }
];
{ const _ls7 = list; list = async function (o) {
  if (!(o && typeof o.title === 'string' && o.title.startsWith('Técnicas/Cantigas') && Array.isArray(o.items) && o.items.length && o.items[0].t)) return _ls7.apply(this, arguments);
  const L = o.items, usados = new Set(), grupos = GRUPOS_L7.map(g => { const idx = []; for (const k of g.ks) { const j = L.findIndex(q => q.t === k); if (j >= 0) { idx.push(j); usados.add(j); } } return Object.assign({}, g, { idx }); });
  const resto = L.map((q, j) => j).filter(j => !usados.has(j)); if (resto.length) grupos.push({ nm: 'Outras', cor: '#c8c0d8', d: 'O resto do que ela sabe.', idx: resto });
  const G7 = grupos.filter(g => g.idx.length);
  for (;;) {
    const ops = G7.map(g => { const prontas = g.idx.filter(j => !L[j].disabled).length; return { label: g.nm, right: prontas + '/' + g.idx.length, col: g.cor, disabled: false, d: g.d + ' (' + prontas + ' prontas agora.)' }; });
    const gi = await _ls7.call(this, Object.assign({}, o, { title: o.title.replace('Técnicas/Cantigas', 'Cantigas'), items: ops, desc: n => ops[n] && ops[n].d, maxVis: 6 }));
    if (gi < 0) return -1;
    const g = G7[gi], sub = g.idx.map(j => L[j]);
    const si = await _ls7.call(this, Object.assign({}, o, { title: g.nm, items: sub, desc: n => sub[n] && sub[n].d, allowDisabled: false }));
    if (si >= 0) return g.idx[si];
  }
}; }
