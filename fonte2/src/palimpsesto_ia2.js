// ================= ESCRIBA-PALIMPSESTO COM A ARTE NOVA (v da T2 pós-T3) =================
// Pedido do usuário (print da luta no Arquivo): "nessa forma parece que ele tem apenas uma pequena abertura, e não se abre.
// como um baú de fato, só uma boquinha pequena na frente". O corpo procedural (arcaCorpo) só levantava a tampa 7 px,
// então a "boca aberta" era uma fresta. Agora o Palimpsesto usa as mesmas folhas de IA que o usuário fez para a T3
// (ARTE_PAL2): parado ele respira (4 quadros), ao morder/conjurar a TAMPA ABRE de verdade (dentes, olhos vermelhos lá
// dentro), ao apanhar recua (b_dano) e caído fica tombado (b_derrota). O retrato que fala alterna fechado/aberto.
// O mapa continua com o baú pequeno de 16 px (a arte de IA não reduz bem a esse tamanho).
const PAL2 = { ok: false, f: {} };
function carregaPal2() {
  const ks = Object.keys(ARTE_PAL2); let falta = 0;
  for (const k of ks) { PAL2.f[k] = []; ARTE_PAL2[k].forEach((u, i) => { falta++; const im = new Image(); im.onload = () => { const c = mk(im.width, im.height); c.getContext('2d').drawImage(im, 0, 0); PAL2.f[k][i] = c; if (--falta === 0) palPronto2(); }; im.src = u; }); }
}
function palPronto2() {
  PAL2.ok = true;
  try { delete PTC.me; if (typeof PT_FECHADO !== 'undefined') for (const k in PT_FECHADO) delete PT_FECHADO[k]; } catch (e) { }
  if (ARCA_OK.palimpsesto) aplicaPal2();
}
function aplicaPal2() {
  const T = IMG_CHEST_T['evo_palimpsesto']; if (!T || !PAL2.ok || T._ia) return;
  const F = PAL2.f, fr = F.b_frente, ab = F.b_frente_abre;
  Object.defineProperties(T, {
    _ia: { value: true },
    closed: { get: () => fr[0], configurable: true },
    closedSmall: { get: () => fr[0], configurable: true },
    // parado: respira (os 4 quadros da frente)
    three: { get: () => fr[Math.floor(((typeof BT !== 'undefined' && BT.on ? BT.t : FRAME) || 0) / 14) % fr.length], configurable: true },
    idle: { get: () => fr[Math.floor(((typeof BT !== 'undefined' && BT.on ? BT.t : FRAME) || 0) / 14) % fr.length], configurable: true },
    three_l: { get: () => fr[0], configurable: true },
    // tampa aberta de verdade; na luta a boca "mastiga" entre os dois quadros mais abertos
    front: { get: () => (typeof BT !== 'undefined' && BT.on) ? ab[1 + (Math.floor(BT.t / 6) % 2)] : ab[2], configurable: true }
  });
}
{ const _ga = garantirArca; garantirArca = function (k) { _ga(k); if (k === 'palimpsesto') aplicaPal2(); }; }
{ const _bfP = bauFrame; bauFrame = function (u) {
  try {
    if (u && !u.humano && PAL2.ok && typeof formaArca === 'function' && formaArca() === 'palimpsesto') {
      if (u.hp <= 0) return PAL2.f.b_derrota[2];
      if (u.flash > 0 && !u.pose) return PAL2.f.b_dano[0];
    }
  } catch (e) { }
  return _bfP(u);
}; }
carregaPal2();
