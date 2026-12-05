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
  const F = PAL2.f, fr = F.b_frente, ab = F.b_frente_abre, vivo = respira2(F.b_expr[1]);
  Object.defineProperties(T, {
    _ia: { value: true },
    closed: { get: () => fr[0], configurable: true },
    closedSmall: { get: () => fr[0], configurable: true },
    // parado: tampa entreaberta, OLHOS VERMELHOS à mostra (pedido: "só fica de olhos fechados"), respirando;
    // o piscar (closed) continua vindo do bauFrame de sempre, de vez em quando
    three: { get: () => vivo[Math.floor(((typeof BT !== 'undefined' && BT.on ? BT.t : FRAME) || 0) / 16) % vivo.length], configurable: true },
    idle: { get: () => vivo[Math.floor(((typeof BT !== 'undefined' && BT.on ? BT.t : FRAME) || 0) / 16) % vivo.length], configurable: true },
    three_l: { get: () => vivo[0], configurable: true },
    // tampa aberta de verdade; na luta a boca "mastiga" entre os dois quadros mais abertos
    front: { get: () => (typeof BT !== 'undefined' && BT.on) ? ab[1 + (Math.floor(BT.t / 6) % 2)] : ab[2], configurable: true }
  });
}
// respiração: o mesmo quadro, achatado 1 px na expiração (ancorado no chão)
function respira2(c) {
  const ach = mk(c.width, c.height), x = ach.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, c.width, c.height, 0, 1, c.width, c.height - 1);
  return [c, c, ach, ach];
}
// cache dos retratos amarrado à forma e à arte carregada (antes podia ficar o retrato velho guardado)
let PAL2_RK = '';
{ const _PT = PT; PT = function (k) {
  if (k === 'me') { let rk = ''; try { rk = (typeof formaArca === 'function' ? formaArca() : '') + '|' + PAL2.ok + '|' + IMG.ready; } catch (e) { }
    if (rk !== PAL2_RK) { PAL2_RK = rk; delete PTC.me; try { for (const q in PT_FECHADO) delete PT_FECHADO[q]; } catch (e) { } } }
  return _PT(k);
}; }
// ---------- no mapa: o baú pequeno também vira a arte nova (meia escala, andar de 6 quadros em 3 direções) ----------
function palMapa2() { return PAL2.ok && !deRosto() && typeof formaArca === 'function' && formaArca() === 'palimpsesto' && PAL2.f.m_frente; }
{ const _dpP = drawPlayer; drawPlayer = function (ox, oy) {
  if (!palMapa2() || (typeof TP !== 'undefined' && TP.on && TP.semBau)) return _dpP(ox, oy);
  const D = IMG_MAP_T['evo_palimpsesto'], guard = D ? { ...D } : null, VZ = mk(1, 1);
  if (D) for (const d of Object.keys(guard)) D[d] = guard[d].map(() => VZ);   // a base desenha só a sombra
  try { _dpP(ox, oy); } finally { if (D) Object.assign(D, guard); }
  const F = PAL2.f, dir = W2.dir || 'down', moving = !!W2.mv;
  const base = dir === 'up' ? 'costas' : dir === 'down' ? 'frente' : 'lado';
  // de frente e de lado: tampa entreaberta com os OLHOS vermelhos (pedido: "só com a tampa fechada, sem os olhos");
  // pisca (tampa fechada) de vez em quando; de costas não tem olho
  const pisca = !moving && (W2.t % 190) < 7;
  let fr = base === 'costas' ? F.m_costas[moving ? 0 : Math.floor(W2.t / 16) % F.m_costas.length]
    : pisca ? F['m_' + base][0] : (base === 'frente' ? F.m_olho_f[0] : F.m_olho_l[0]);
  if (dir === 'right') fr = flipC(fr);   // a arte de lado olha para a esquerda
  const x = Math.round(W2.px - ox + 8 - fr.width / 2), y = Math.round(W2.py - oy);
  if (W2.float) { const b = Math.sin(W2.t / 12) * 1.5, hv = fr.height - 9; bx.drawImage(fr, 0, 0, fr.width, hv, x, Math.round(y + 13 - hv + b), fr.width, hv); return; }
  // pulinhos como o baú antigo: sobe no meio do passo, estica no ar, achata ao pousar e inclina para onde vai
  const k = moving ? W2.mv.k / 8 : 1, hop = moving ? -Math.abs(Math.sin(k * Math.PI)) * 4 : 0;
  const sq = moving ? (k < 0.15 || k > 0.9 ? 1 : 0) : 0, air = moving ? Math.abs(Math.sin(k * Math.PI)) : 0;
  const resp = moving ? 0 : (Math.floor(W2.t / 24) % 2) * 0.04;   // respiração parado
  const sx = 1 + sq * 0.14 - air * 0.06, sy = 1 - sq * 0.12 + air * 0.08 - resp, lean = moving ? (dir === 'left' ? -1 : dir === 'right' ? 1 : 0) : 0;
  const w = Math.round(fr.width * sx), h = Math.round(fr.height * sy);
  bx.save(); bx.translate(Math.round(W2.px - ox + 8), Math.round(y + 17 + hop)); if (lean) bx.transform(1, 0, -lean * 0.12, 1, 0, 0);
  bx.drawImage(fr, -Math.round(w / 2), -h, w, h); bx.restore();
}; }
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
