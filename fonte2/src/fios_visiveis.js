// ================= FIOS DE ÂMBAR MAIS VISÍVEIS (pedido do usuário: "estou no local e não estou vendo") =================
// Antes: um risquinho de 2 px e luz pequena, sumia no escuro das Cisternas. Agora, enquanto NÃO foi pego:
//  - arte maior: fio grosso pingando do alto, gota grande que pulsa, halo dourado e faíscas subindo;
//  - luz grande (corta o escuro de longe) e um FACHO dourado subindo, visível a várias casas;
//  - rótulo no mapa "Fio de âmbar" quando você chega perto (como os outros lugares);
//  - depois de pego volta ao fio pequeno e quieto de antes.
const FIOB_C = {};
function fioAmbarArtG(f) {
  f = ((f % 64) + 64) % 64; if (FIOB_C[f]) return FIOB_C[f];
  const c = mk(30, 44), x = c.getContext('2d'), p = (Math.sin(f / 64 * Math.PI * 4) + 1) / 2;
  // halo
  for (let r = 14; r > 0; r -= 2) { x.fillStyle = `rgba(255,200,90,${(0.05 + p * 0.06) * (1 - r / 16)})`; x.beginPath(); x.ellipse(15, 30, r, r * 0.8, 0, 0, 7); x.fill(); }
  // o fio, grosso, com brilho correndo
  x.fillStyle = '#7a4a14'; x.fillRect(13, 0, 4, 30); x.fillStyle = '#e09a30'; x.fillRect(14, 0, 2, 30);
  const g = (f * 2) % 34; x.fillStyle = '#fff0b0'; x.fillRect(14, g - 4, 2, 4); x.fillStyle = '#ffd070'; x.fillRect(14, g, 2, 3);
  // a gota grande, pulsando
  const rr = 4 + Math.round(p * 1.5); x.fillStyle = '#a8681c'; x.beginPath(); x.ellipse(15, 33, rr + 1, rr + 2, 0, 0, 7); x.fill();
  x.fillStyle = '#ffb848'; x.beginPath(); x.ellipse(15, 33, rr, rr + 1, 0, 0, 7); x.fill();
  x.fillStyle = '#fff4c8'; x.fillRect(13, 31, 2, 2); x.fillStyle = '#ffffff'; x.fillRect(13, 31, 1, 1);
  // faíscas
  for (let i = 0; i < 4; i++) { const t = (f + i * 16) % 64, sx = 15 + Math.round(Math.sin(t * 0.3 + i) * (6 + i)), sy = 40 - Math.round(t * 0.6); if (sy > 1) { x.fillStyle = i % 2 ? '#fff0b0' : '#ffc860'; x.fillRect(sx, sy, 1, 1); if (i % 2 === 0) { x.fillRect(sx - 1, sy, 3, 1); x.fillRect(sx, sy - 1, 1, 3); } } }
  return FIOB_C[f] = c;
}
const FIO_FLAG = { fio8: 'c8Fio', fio9p: 'c9FioPoco', fio9a: 'c9FioAndar' };
{ const _lmF = loadMap2; loadMap2 = function () {
  const r = _lmF.apply(this, arguments);
  for (const e of W2.ents || []) if (FIO_FLAG[e.id] && !e._g) {
    e._g = true; const fl = FIO_FLAG[e.id], spr0 = e.spr;
    e.spr = () => G.flags[fl] ? spr0() : fioAmbarArtG(Math.floor(W2.t / 3));
    Object.defineProperty(e, 'luz', { get: () => G.flags[fl] ? 20 : 96, configurable: true });
  }
  return r;
}; }
// facho dourado subindo do fio (desenhado por cima do escuro, para achar de longe)
{ const _dwF = drawWorld2; drawWorld2 = function () {
  const r = _dwF.apply(this, arguments);
  try {
    if (V.scene !== 'world' || !W2.ents) return r;
    for (const e of W2.ents) if (FIO_FLAG[e.id] && !G.flags[FIO_FLAG[e.id]]) {
      if (!W2.cam) continue; const [ox, oy] = W2.cam;
      const sx = Math.round(e.px - ox + 8), sy = Math.round(e.py - oy), p = (Math.sin(W2.t / 10) + 1) / 2;
      bx.save(); bx.globalCompositeOperation = 'lighter';
      // facho largo e alto + brilho redondo no chão
      for (let i = 0; i < 5; i++) { const w = 18 - i * 3; bx.fillStyle = `rgba(255,180,70,${0.06 + p * 0.05})`; bx.fillRect(sx - w / 2, sy - 150 + i * 6, w, 172 - i * 6); }
      for (let r = 26; r > 2; r -= 4) { bx.fillStyle = `rgba(255,200,90,${0.05 + p * 0.05})`; bx.beginPath(); bx.ellipse(sx, sy + 20, r, r * 0.45, 0, 0, 7); bx.fill(); }
      bx.restore();
    }
  } catch (e) { }
  return r;
}; }
// rótulos
for (const [mapa, k, nm] of [['cisternas', 'fio8', 'c8Fio'], ['poco', 'fio9p', 'c9FioPoco'], ['andar1', 'fio9a', 'c9FioAndar']]) {
  const ant = ROTULOS_EXTRA[mapa];
  ROTULOS_EXTRA[mapa] = () => { const L = ant ? ant() : []; const m = MAPS2[mapa], e = m && m.ents.find(q => q.id === k); if (e && !G.flags[nm] && (k === 'fio8' || G.flags.c9Init)) L.push([e.x, e.y, 'Fio de âmbar']); return L; };
}
