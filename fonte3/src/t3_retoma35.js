// ================= T3 v35: FECHOU NO MEIO DA MISSÃO? VOLTA DE ONDE PAROU =================
// Pedido do usuário: "se o jogo é fechado no meio de uma missão, o jogo volte de onde parou, e não para a vila".
// - Toda história do quadro (vmHistoria) marca G.flags.missao35 enquanto roda; toda rota (correRota6) marca G.flags.rota35.
//   Os capítulos já guardam o ponto (cNPt) e as rotas guardam o nó em que você está (rota6_<key>), então refazer a chamada
//   continua do mesmo lugar.
// - Ao abrir o jogo (primeira entrada na vila da sessão), se havia missão aberta: aviso curto e a missão continua sozinha.
//   História -> proximaHistoria3().run; rotas soltas do Cap. 6 (costa/forja/vidro) -> a visita daquela cidade, que pula o que
//   já foi visto e volta para a rota.
// - Também corrigido (o print do usuário): vmArt da feira8 sem 'v' (cores[undefined]) quebrava o desenho da vila.
let RET35 = false;
{ const _vh35 = vmHistoria; vmHistoria = async function (hist) {
  G.flags.missao35 = { nm: hist && hist.nm || '' }; salvar3();
  try { return await _vh35.apply(this, arguments); } finally { delete G.flags.missao35; salvar3(); } }; }
{ const _cr35 = correRota6; correRota6 = async function (R) {
  const antes = G.flags.rota35; G.flags.rota35 = R && R.key; salvar3();
  try { return await _cr35.apply(this, arguments); } finally { if (antes) G.flags.rota35 = antes; else delete G.flags.rota35; salvar3(); } }; }
const ROTA_SOLTA35 = {
  costa: () => typeof c6Salgema === 'function' && c6Salgema(),
  forja: () => typeof c6Forja === 'function' && c6Forja(),
  vidro: async () => { const ok = await correRota6(VIDRO17); if (ok && !G.flags.c6Vidro && typeof finalVidro17 === 'function') await finalVidro17(); }
};
async function retomar35() {
  const F = G.flags || {}; const m = F.missao35, r = F.rota35;
  if (!m && !r) return;
  let run = null, nome = '';
  if (m) { const h = proximaHistoria3(); if (h) { run = () => vmHistoria(h); nome = h.nm; } }
  if (!run && r && ROTA_SOLTA35[r]) { run = ROTA_SOLTA35[r]; nome = 'a expedição'; }
  if (!run) { delete F.missao35; delete F.rota35; salvar3(); return; }
  V.scene = 'card3'; V.fade = 1; const p = cartao3(['Continuando de onde parou', nome], { n: 150 }); await fadeIn(16); await p; await fadeOut(12);
  try { await run(); } catch (e) { console.error('retomar35', e); }
  salvar3();
}
{ const _sd35 = sede3; sede3 = async function () {
  if (!RET35) { RET35 = true; try { await retomar35(); } catch (e) { console.error(e); } }
  return _sd35.apply(this, arguments); }; }
// versão na tela de título (para saber se o aparelho já pegou a atualização)
const VERSAO3 = 'v38';
{ const _dt36 = drawTitle3; drawTitle3 = function () { const r = _dt36.apply(this, arguments); try { txt(VERSAO3, W - 4, H - 11, { align: 'right', col: 'rgba(200,190,255,0.55)' }); } catch (e) { } return r; }; }
