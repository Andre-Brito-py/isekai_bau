// ================= O BAÚ MEXE A BOCA QUANDO FALA (v128) =================
// Pedido do usuário: "no jogo 1, o baú movia a boca para falar na caixinha de diálogo dele, coloque isso aqui também".
// Como na T1: enquanto o texto está sendo escrito, o retrato alterna a tampa ABERTA (front) e FECHADA (closed), a cada
// 6 quadros. Parou de escrever = tampa aberta, parada. Na forma humana, o retrato de rosto continua (anda.js).
const PT_FECHADO = {};
function ptBauFechado() {
  const sp = G.species, C = IMG.chest && IMG.chest[sp]; if (!C || !C.closed) return null;
  if (PT_FECHADO[sp]) return PT_FECHADO[sp];
  const c = mk(32, 32), x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  const ref = C.front || C.closed, s = Math.min(32 / ref.width, 32 / ref.height), w = Math.round(ref.width * s), h = Math.round(ref.height * s);
  x.drawImage(C.closed, (32 - w) >> 1, (32 - h) >> 1, w, h);
  return PT_FECHADO[sp] = c;
}
{ const _pmF = WHO.me.portrait; WHO.me.portrait = function (falando) {
  const p = _pmF.apply(this, arguments);
  try { if (falando && !(typeof rostoSt === 'function' && rostoSt().on) && Math.floor(FRAME / 6) % 2) { const f = ptBauFechado(); if (f) return f; } } catch (e) { }
  return p;
}; }
