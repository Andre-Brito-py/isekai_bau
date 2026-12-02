// ================= T3: A MOÇA DE ÂMBAR (retrato da T2) E A FORMA HUMANA DO BAÚ =================
// Bíblia: a moça usa a MESMA arte da T2 (arte_moca.js: retrato 44x62 com 5 expressões escolhidas pelo texto: 0 sorriso de
// canto, 1 rindo, 2 lendo, 3 triste, 4 bico de ciúme). Na T3 ela já tem nome (fundida ao Catálogo): rosto sempre visível.
// FORMA HUMANA (pedido do usuário na T3: "vamos usar a forma humana do baú mais vezes"): a Runa do Rosto já não cansa
// como na T2: ele passa o DIA de gente (cenas, vila, conversas) e volta a baú para dormir e para lutar (por enquanto).
// A arte é a mesma do fim da T1/T2 (arte_rosto.js, corpo pela linha de 4º grau herdada; Vazio fica translúcido).
function iaRosto(e) {
  const c = mk(e.w, e.h), x = c.getContext('2d'), id = x.createImageData(e.w, e.h), b = atob(e.d), P = [];
  for (let i = 0; i < e.p.length; i += 6) P.push([parseInt(e.p.substr(i, 2), 16), parseInt(e.p.substr(i + 2, 2), 16), parseInt(e.p.substr(i + 4, 2), 16)]);
  for (let i = 0; i < b.length; i++) { const k = b.charCodeAt(i); if (!k) continue; const q = P[k - 1]; id.data[i * 4] = q[0]; id.data[i * 4 + 1] = q[1]; id.data[i * 4 + 2] = q[2]; id.data[i * 4 + 3] = 255; }
  x.putImageData(id, 0, 0); return c;
}
// ---------- a moça ----------
const MOCA = { exp: 0, c: {} };
function mocaPort(i) { const k = 'p' + i; if (!MOCA.c[k]) MOCA.c[k] = iaRosto(ARTE_MOCA.port[i]); return MOCA.c[k]; }
function mocaSp(k) { if (!MOCA.c[k]) MOCA.c[k] = iaRosto(ARTE_MOCA.sp[k]); return MOCA.c[k]; }
function expMoca(t) {
  t = String(t).toLowerCase();
  if (/ciúme|hmpf|namoradinha|lendária|alma dele|fui eu|eu faço melhor|eu já estava/.test(t)) return 4;
  if (/haha|hehe|de nada|quentinho|eu deixei|covarde/.test(t)) return 1;
  if (/desculpa|frio|sozinh|medo|metade|escuro|eu\.\]$/.test(t)) return 3;
  if (/\bli\b|leio|lendo|\bler\b|leitura|grade|registrado|recalculando|glifo|graus|dica|calcul/.test(t)) return 2;
  return 0;
}
{ const _sayM = say; say = function (text, who = 'n', opt = {}) { if (who === 'sis') MOCA.exp = opt && opt.exp != null ? opt.exp : expMoca(text); return _sayM(text, who, opt); }; }
Object.assign(WHO.sis, { bigP: true, portrait: () => mocaPort(MOCA.exp), bob: fala => fala ? (Math.floor(FRAME / 8) % 2) : 0 });

// ---------- a forma humana ----------
function corpoHumano3() { const H = G.her2 || {}, f = (H.t1 && H.t1.face) || {}; return { body: f.body || 'carniceiro', aura: f.aura || (G.species === 'vazio' ? 'vazio' : 'arca') }; }
const HUM3 = {};
function humano3() {
  const k = corpoHumano3(), key = k.body + k.aura; if (HUM3[key]) return HUM3[key];
  const A = ARTE_ROSTO[k.body] || ARTE_ROSTO.carniceiro;
  const fx = cv => { if (k.aura === 'vazio') { const x = cv.getContext('2d'), d = x.getImageData(0, 0, cv.width, cv.height); for (let i = 0; i < d.data.length; i += 4) { const q = i >> 2; if (d.data[i + 3] && ((q % cv.width) + Math.floor(q / cv.width)) % 3 === 0) d.data[i + 3] = 120; } x.putImageData(d, 0, 0); } return cv; };
  return HUM3[key] = { body: A.body.map(iaRosto).map(fx), port: A.port.map(iaRosto).map(fx) };
}
// G.humano3: true = ele está de gente nesta cena (retrato e ator mudam)
{ const _p = WHO.me.portrait; WHO.me.portrait = function (falando) {
  if (G.humano3) { const A = humano3(); return A.port[falando ? Math.floor(FRAME / 7) % 2 : (Math.floor(FRAME / 90) % 12 === 0 ? 2 % A.port.length : 0)]; }
  return _p.apply(this, arguments);
}; }
// ator de cena: troca sozinho entre baú e gente conforme G.humano3 (com o puff de luz na troca)
function atorEu(x, y) {
  return { x, y, eu: true, img: t => {
    if (G.humano3) { const A = humano3(); return A.body[Math.floor(t / 34) % A.body.length]; }
    const ch = IMG.chest[G.species] || IMG.chest.arca; return (Math.floor(t / 50) % 5 === 4) ? ch.closed : (ch.three || ch.front);
  } };
}
async function virarGente3(sim, ator) {
  sfx('rune');
  const x = ator ? ator.x : 120, y = ator ? ator.y : 170, sx = W / 2 + (x - 120) * (W > 300 ? 1.45 : 1), sy = y - 24;
  for (let i = 0; i < 18; i++) poeira3(sx + rand(-8, 8), sy - rand(0, 30), 1, i % 2 ? '#ffd870' : '#fff4d8', { g: -0.05, v: 0.6, life: 40 });
  CENA3.flash = { x, y, t: 0 };
  await wait(10); G.humano3 = sim; await wait(14);
}
