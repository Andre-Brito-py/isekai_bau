// ================= T3 v19b: SEM TRAVADAS NAS TRANSIÇÕES =================
// Pedido: "os travamentos acontecem logo depois de terminar uma missão, ou quando a pesquisa do ônibus é incluída".
// Causa: as duas coisas reconstroem o vale (vmConstruir) e, logo em seguida, o jogo precisava desenhar de uma vez o chão
// inteiro do mapa e os desenhos que ainda não existiam (o dragão nas 4 direções, o coreto, o casal, os retratos...). Cada um
// custa 10-25 ms num computador; num celular, várias vezes isso, tudo no mesmo instante = o jogo "congela".
// 1) o chão do vale agora monta por azulejos prontos (vilamapa, v19b);
// 2) PRÉ-AQUECIMENTO: com o jogo parado ou andando no vale, um desenho caro por vez é preparado em segundo plano (no máximo 1 a
//    cada 4 quadros, e só quando o quadro está leve), antes de ser preciso.
const FILA19 = []; let FILAK19 = '';
function enfileira19() {
  const m = typeof filhote3 === 'function' && filhote3(), k = (m ? fase18() + elF3() : '') + (G.flags && G.flags.coreto19 ? 'c' : '');
  if (k === FILAK19) return; FILAK19 = k; FILA19.length = 0;
  if (m) { const fz = fase18(), el = elF3();
    for (let f = 0; f < 4; f++) { if (fz >= 2) FILA19.push(() => dragaoArt18(fz, f, el, '')); FILA19.push(() => dragaoVista19(fz, 'f', f, el)); FILA19.push(() => dragaoVista19(fz, 'c', f, el)); }
    if (fz >= 2) for (let f = 0; f < 4; f++) { FILA19.push(() => dragaoArt18(fz, f, el, '', ESC_LUTA18[fz])); } if (fz >= 2) { FILA19.push(() => dragaoArt18(fz, 0, el, 'atk', ESC_LUTA18[fz])); FILA19.push(() => dragaoArt18(fz, 1, el, 'hit', ESC_LUTA18[fz])); } }
  if (G.flags && G.flags.coreto19) { for (let i = 0; i < 6; i++) FILA19.push(() => coretoArt19(i * 40 % 80 + (i % 3) * 12, i >= 3)); FILA19.push(() => humano13('marlene19')); FILA19.push(() => humano13('valdir19')); }
}
{ const _tk19 = tick; let n19 = 0; tick = function () { _tk19.apply(this, arguments);
  try { if (++n19 % ((typeof TKC3 !== 'undefined' && TKC3 > 9) ? 12 : 4) === 0 && G && G.flags && !(AR && AR.u && V.scene === 'arena' && AR.anima)) { if (n19 % 120 === 0) enfileira19(); const f = FILA19.shift(); if (f) f(); } } catch (e) { FILA19.length = 0; }
}; }
