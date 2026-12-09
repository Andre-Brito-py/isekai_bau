// ================= AJUSTES 9 (pedidos do usuário no começo do Cap. 3)
// 1) FORMA HUMANA não perde mais tudo: Soltar, Guardar e as técnicas de DOMADOR (Ordem, Troca, Lamber, Instigar,
//    Recolher, Golpe Combinado, Sacrifício) valem nas duas formas; na humana a captura é "Selar no Vão" (5 AÇ, com a mão).
//    O TESOURO DO BAÚ também vale na humana, e a arma improvisada EMPUNHADA com as mãos bate +35% e dura 3 rodadas.
//    Aro de Dentes 1.05 -> 1.15. Só o baú: Mordida, técnicas de mordida/tampa e as formas Dragão/Pandora.
// 2) ALIADO CAÍDO: o corpo fica DEITADO no chão, nítido, com uma PENA DOURADA pulsando em cima (antes era um fantasma a
//    40% que sumia na grama ou debaixo de quem pisasse ali). A Pena de Fênix alcança 2 casas; se alguém estiver em cima
//    do corpo, o aliado levanta na casa livre mais perto.
{ const _du9 = desenhaUnidade3; desenhaUnidade3 = function (u, t) {
  if (!(u && u.hp <= 0 && u.lado === 'p' && !u.invocada && !u.capturado && !(u.anim && u.anim.hit > 0))) return _du9.apply(this, arguments);
  try {
    const c0 = u.spr(0, '', u), c = meia(c0); if (!c) return;
    const x = Math.round(cxu(u)), y = Math.round(cyu(u));
    sombra3(x, y + 1, c.width * 0.5);
    bx.save(); bx.translate(x, y - 3); bx.rotate(-Math.PI / 2 * (u.face < 0 ? -1 : 1)); bx.globalAlpha = 0.85; bx.filter = 'grayscale(0.7) brightness(0.75)';
    bx.drawImage(c, Math.round(-c.width / 2), Math.round(-c.height * 0.55)); bx.restore(); bx.filter = 'none'; bx.globalAlpha = 1;
    // a pena dourada que marca o corpo
    const py = y - 18 + Math.round(Math.sin(t / 9) * 2), px = x; luz3(px, py, 9, '#ffd860', 0.3 + 0.15 * Math.sin(t / 7));
    const R = (a, b, w, h, col) => { bx.fillStyle = col; bx.fillRect(px + a, py + b, w, h); };
    R(0, -5, 1, 11, '#c89030'); R(1, -5, 2, 2, '#ffe890'); R(1, -3, 3, 2, '#ffd860'); R(1, -1, 3, 2, '#ffc030'); R(1, 1, 2, 2, '#e8a020'); R(-2, -4, 2, 2, '#ffe890'); R(-3, -2, 3, 2, '#ffd860'); R(-2, 0, 2, 2, '#ffc030');
    if (Math.floor(t / 20) % 2 === 0) txt('KO', x, y - 34, { align: 'center', col: '#ffb0a0' });
  } catch (e) { bx.restore && 0; return _du9.apply(this, arguments); }
}; }
