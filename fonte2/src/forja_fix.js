// ================= A FORJA DA RITA QUE NINGUÉM ACHAVA (v141; pedido do usuário) =================
// "faça a forja da Rita funcionar, no jogo 2 eu nem cheguei a usar, ela sempre dizia que precisa de uma bigorna, mas nunca
// tive essa bigorna". A bigorna fica nas Galerias de Fuligem (Cap. 3), no escuro, e era fácil passar direto.
//  1) Quem JÁ passou do Cap. 3 sem ela: a Rita aparece com uma bigorna comprada em Auren (uma vez, no mapa) e explica
//     onde fica a forja (base: Marco > Entrar no Baú).
//  2) Nas Galerias, a bigorna agora brilha (facho de faíscas) e tem rótulo "Bigorna velha".
//  3) Antes de achar, a Rita dá a dica certa (onde ela está), em vez de só "falta bigorna".
{ const _uwB = updateWorld2; updateWorld2 = function () {
  _uwB();
  if (V.scene === 'world' && !window._bigAviso && !worldBusy2() && !W2.mv && !G.flags.bigorna && (G.flags.c3Fim || (G.cap || 0) >= 4)) {
    window._bigAviso = true;
    run2(async () => {
      sfx('item');
      await say('* A Rita aparece arrastando alguma coisa pesada pela alça, bufando, com cara de quem não pediu ajuda de propósito.', 'n');
      await say('Cansei de esperar a bigorna cair do céu. Troquei com um ferreiro de Auren por três dias de guarda na porta dele. — Pronto. Agora a forja FUNCIONA.', 'rita');
      G.flags.bigorna = true;
      await say('[A FORJA DA RITA está aberta: na base (num Marco: "Entrar no Baú"), fale com a Rita na forja. Ela reforça a tampa, os dentes e o forro do baú, faz tinta e forja equipamento com os materiais que os inimigos deixam.]', 'cat');
      save2();
    });
  }
}; }
{ const _ffB = falaForja; falaForja = async function () {
  if (!G.flags.bigorna && !G.flags.c3Fim) { await say('Sem bigorna não dá. — Eu vi uma velha nas Galerias de Fuligem, debaixo de Auren. Meio enterrada na fuligem, perto das grades de brasa. Se a gente passar lá, GUARDA ela.', 'rita'); return; }
  return _ffB.apply(this, arguments);
}; }
// rótulo e facho na bigorna das Galerias
{ const ant = ROTULOS_EXTRA.galerias1; ROTULOS_EXTRA.galerias1 = () => { const L = ant ? ant() : []; if (!G.flags.bigorna) L.push([GA1.bigorna[0], GA1.bigorna[1], 'Bigorna velha']); return L; }; }
{ const _dwB = drawWorld2; drawWorld2 = function () {
  const r = _dwB.apply(this, arguments);
  try {
    if (V.scene === 'world' && W2.id === 'galerias1' && !G.flags.bigorna && W2.cam) {
      const [ox, oy] = W2.cam, sx = Math.round(GA1.bigorna[0] * 16 - ox + 8), sy = Math.round(GA1.bigorna[1] * 16 - oy), p = (Math.sin(W2.t / 9) + 1) / 2;
      bx.save(); bx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 4; i++) { const w = 14 - i * 3; bx.fillStyle = `rgba(255,150,60,${0.06 + p * 0.05})`; bx.fillRect(sx - w / 2, sy - 110 + i * 6, w, 124 - i * 6); }
      for (let r2 = 20; r2 > 2; r2 -= 4) { bx.fillStyle = `rgba(255,170,80,${0.05 + p * 0.05})`; bx.beginPath(); bx.ellipse(sx, sy + 12, r2, r2 * 0.45, 0, 0, 7); bx.fill(); }
      bx.restore();
      if (W2.t % 6 === 0) { const a = Math.random() * 6.28; bx.fillStyle = '#ffd070'; bx.fillRect(sx + Math.round(Math.cos(a) * 8), sy - Math.round(Math.random() * 20), 1, 1); }
    }
  } catch (e) { }
  return r;
}; }
