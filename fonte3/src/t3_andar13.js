// ================= T3: TIAGO E RITA ANDAM DE VERDADE (v13.1) =================
// Pedido do usuário: "Tiago não tem sprites de caminhada, ele só se arrasta". Os dois usam a arte antiga da T2: 4 quadros de
// frente (respirando), 2 de lado e 2 de costas, sem passo. Antes o jogo mostrava sempre a FRENTE e escorregava o boneco.
// Agora: a vista certa pela direção (frente / lado / costas) e um CICLO DE PASSO de 4 quadros feito a partir dela
// (as pernas se alternam: a de trás sobe e recua, a da frente desce e avança; o corpo balança 1 px), sem redesenhar a arte.
const PASSO13 = new Map();
function passo13(c, f, lado) {   // f 0..3: 0 e 2 = pernas juntas (corpo embaixo), 1 = perna A à frente, 3 = perna B à frente
  if (!c) return c; let M = PASSO13.get(c); if (!M) PASSO13.set(c, M = {}); if (M[f]) return M[f];
  const w = c.width, h = c.height, src = c.getContext('2d').getImageData(0, 0, w, h), o = mk(w, h), x = o.getContext('2d'), out = x.createImageData(w, h);
  // onde começam as pernas: a linha mais baixa do cinto ~ 70% da altura do que é opaco
  let y0 = h, y1 = 0, xs = [];
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) if (src.data[(y * w + i) * 4 + 3] > 0) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const hip = Math.round(y0 + (y1 - y0) * (lado ? 0.66 : 0.7));
  for (let i = 0; i < w; i++) for (let y = hip; y <= y1; y++) if (src.data[(y * w + i) * 4 + 3] > 0) { xs.push(i); break; }
  const meio = xs.length ? Math.round((Math.min(...xs) + Math.max(...xs)) / 2) : Math.round(w / 2);
  const bob = f % 2 ? 0 : 1;   // pernas juntas: o corpo desce 1 px
  const put = (tx, ty, si) => { if (tx < 0 || ty < 0 || tx >= w || ty >= h) return; const d = (ty * w + tx) * 4; if (src.data[si + 3] === 0) return; out.data[d] = src.data[si]; out.data[d + 1] = src.data[si + 1]; out.data[d + 2] = src.data[si + 2]; out.data[d + 3] = src.data[si + 3]; };
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) {
    const si = (y * w + i) * 4; if (src.data[si + 3] === 0) continue;
    if (y < hip) { put(i, y + bob, si); continue; }
    const a = i < meio, k = (y - hip) / Math.max(1, y1 - hip);   // 0 no quadril, 1 no pé
    let dx = 0, dy = bob;
    if (f === 1 || f === 3) {
      const frente = (f === 1) === a;   // qual perna está à frente neste quadro
      if (lado) { dx = Math.round((frente ? 3 : -3) * k); dy = frente ? 0 : -Math.round(2 * k); }
      else { dy = frente ? 0 : -Math.round(2 * k); dx = 0; }
    }
    put(i + dx, y + dy, si);
  }
  x.putImageData(out, 0, 0); o._esq = false; return M[f] = o;
}
function vistaVelha13(k, u, t) {
  const F = IMG.sp[k] || [], S = (IMG.spf && IMG.spf[k]) || {};
  const d = u ? dirNome3(u) : 'frente';
  if (d === 'lado' && S.s && S.s.length) return { c: S.s[u && u.andando ? 0 : Math.floor(t / 40) % S.s.length], lado: true };
  if (d === 'costas' && S.b && S.b.length) return { c: S.b[Math.floor(t / 40) % S.b.length], lado: false };
  return { c: F[u && u.andando ? 0 : Math.floor(t / 18) % F.length], lado: false };
}
function sprAnda13(k, _orig) { return function (t, st, u) {
  if (!u || st === 'atk' || st === 'hit' || !IMG.sp[k]) return _orig.apply(this, arguments);
  const V0 = vistaVelha13(k, u, t); if (!V0.c) return _orig.apply(this, arguments);
  if (u.andando) return passo13(V0.c, Math.floor(t / 6) % 4, V0.lado);
  V0.c._esq = false; return V0.c;
}; }
sprTiago3 = sprAnda13('tiago', sprTiago3); sprRita3 = sprAnda13('rita', sprRita3);
// na luta: eles agora têm quadros de andar (sem o pulinho de quem desliza)
{ const _nu = novaUnidade; novaUnidade = function (base, lado) { const u = _nu.apply(this, arguments); if (u && lado === 'p' && (u.id === 'tiago' || u.id === 'rita')) u.walkArt = true; return u; }; }
// no vale (e nas cidades, que usam o mesmo desenho dos moradores)
{ const _vs = vmSprNPC; vmSprNPC = function (n, t) {
  if (n && !n.def && (n.k === 'tiago' || n.k === 'rita')) { const f = n.k === 'tiago' ? sprTiago3 : sprRita3; return meia(f(t, '', { dir: n.dir || [0, 1], andando: !!n.anda, st: {}, lado: 'p' })); }
  return _vs.apply(this, arguments); }; }
