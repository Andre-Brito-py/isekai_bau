// ================= T4 v13: AJUSTES (relatos do usuário) =================
// 1) "a Gaia está com 35k de vida; ela tem que ser a de mais vida, mas assim fica invencível": a vida da Gaia passa a ter
//    TETO: o maior entre 2x a vida do baú e 1,15x a maior vida do resto do grupo (ela continua a de mais vida). Aplicado no começo de cada luta e a cada volta no reino (pega subida
//    de nível também). A vida atual cai na mesma proporção.
// 2) "depois da luta contra o gigante no cais, fiquei travado": o fim do Cap. 1 punha o baú em (30,12) do Porto, que é um
//    caixote (sólido). irPara4 agora procura a casa andável mais perto sempre que o destino for sólido (conserta também quem
//    salvou travado: o "Continuar" passa por irPara4).
function ajusteGaia4() {
  try { const P = G.grupo3 || [], g = P.find(m => m.id === 'filhote'); if (!g) return; const outros = P.filter(m => m !== g && m.mhp > 0); if (!outros.length) return;
    const bau = P.find(m => m.id === 'bau'), teto = Math.round(Math.max(Math.max(...outros.map(m => m.mhp)) * 1.15, (bau ? bau.mhp : 0) * 2)); if (g.mhp <= teto) return; const f = g.hp / g.mhp; g.mhp = teto; g.hp = Math.max(1, Math.round(teto * f)); } catch (e) { }
}
{ const _a3g = arena3; arena3 = function (cfg) { ajusteGaia4(); const r = _a3g.apply(this, arguments);
  try { if (AR) for (const u of AR.u) if (u.id === 'filhote' && u.lado === 'p') { const m = (G.grupo3 || []).find(q => q.id === 'filhote'); if (m && u.mhp > m.mhp) { u.mhp = m.mhp; u.hp = Math.min(u.hp, u.mhp); } } } catch (e) { }
  return r; }; }
{ const _r4g = reino4; reino4 = async function () { ajusteGaia4(); return _r4g.apply(this, arguments); }; }
{ const _ip4 = irPara4; irPara4 = function (mapa, x, y) {
  try { const d = CIDADES12[mapa]; if (d) { const sol = (a, b) => a < 0 || b < 0 || a >= d.w || b >= d.h || SOLIDO12.has((d.rows[b] || '')[a]);
    if (sol(x, y)) { const vis = new Set([x + ',' + y]), q = [[x, y]]; while (q.length) { const [a, b] = q.shift(); if (!sol(a, b)) { x = a; y = b; break; }
      for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) { const k = (a + dx) + ',' + (b + dy); if (!vis.has(k) && a + dx >= 0 && b + dy >= 0 && a + dx < d.w && b + dy < d.h) { vis.add(k); q.push([a + dx, b + dy]); } } } } } } catch (e) { }
  return _ip4.call(this, mapa, x, y); }; }
