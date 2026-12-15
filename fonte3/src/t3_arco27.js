// ================= T3 v27: O ARCO DA SENTINELA — raridade MÍTICA (vermelha, acima da LENDÁRIA dourada) =================
// Pedido do usuário: "entre as armas do acervo, adicione um arco e flecha, que tem o requisito de pegar o item da Floresta de
// Vidro ao vencer a luta contra a Sentinela (a primeira flecha que errou). Depois de pegar esse item, o arco fica disponível
// entre as armas sorteadas na arma do acerto (a que você invoca aleatoriamente e usa para atacar no lugar do aro de dentes).
// Como é bem especial, dê uma raridade nova, MÍTICA, vermelha, acima da dourada (o cetro). Quando pega a flecha, o arco sai
// com 100% de chance na primeira vez que a habilidade é usada; depois volta a ser aleatório."
// - Requisito: ter A FLECHA QUE ERROU (flechaErrou17) no grupo (no corpo ou na mochila).
// - Sorteio: d20 NATURAL 20 = MÍTICA; ou, com o dado já em 20 pelos bônus (Arca do Dragão, Acervo), 25% de chance. A primeira
//   vez depois da flecha: 100%.
// - O ARCO DA SENTINELA: alcance 2–7, pow 2,6, a flecha voa RETA (não gira), NÃO ERRA (tira a esquiva do alvo) e deixa o alvo
//   LIDO e MARCADO. Invocação com o pilar de luz vermelho e a cena inteira da LENDÁRIA; impacto de vidro e luz vermelha.
const MITICA27 = { r: 'MÍTICA', cor: '#ff3a3a', nm: 'O Arco da Sentinela', min: 2, max: 7, forma: 'unico', pow: 2.6, ic: 'arco', mitico: true,
  d: 'O arco que esperava pela flecha que errou. Alcance 7, NÃO ERRA, deixa LIDO e MARCADO.' };
const temFlecha27 = () => { try { return !!((eq3().inv || {}).flechaErrou17 > 0); } catch (e) { return false; } };
ARTE_ARMA9.arco = ['.....##.........', '....#ws#........', '...#ws#.#.......', '...#s#..#.......', '..#ws#..#.......', '..#s#...#.......', '..#s#...#..##...', '.#bb#####wwwRR#.', '..#s#...#..##...', '..#s#...#.......', '..#ws#..#.......', '...#s#..#.......', '...#ws#.#.......', '....#ws#........', '.....##.........', '................'];
// o sorteio
{ const T = TEC3.tesouro6, _run = T.run;
  T.run = async function (u) {
    if (!temFlecha27() || !AR) return _run.apply(this, arguments);
    const F = G.flags, primeiro = !F.arco27Primeiro;
    const d = (AR.acao6 && AR.acao6.d) || (1 + Math.floor(Math.random() * 20));
    const dd = Math.min(20, d + (typeof forma6 === 'function' && forma6() === 'dragao' ? 3 : 0) + (typeof acervoDado9 === 'function' ? acervoDado9() : 0));
    const mit = primeiro || d === 20 || (dd >= 20 && Math.random() < 0.25);
    if (!mit) return _run.apply(this, arguments);
    F.arco27Primeiro = true;
    const A = Object.assign({}, MITICA27);
    sfx('rune'); for (let j = 0; j < 20; j++) poeira3(cxu(u), cyu(u) - 12, 1, j % 2 ? A.cor : '#ffffff', { v: 1.6, g: -0.02 }); AR.fx.push({ k: 'sigilo', x: cxu(u), y: cyu(u) - 14, c: A.cor, t: 0 });
    if (typeof fxTesouro9 === 'function') await fxTesouro9(u, A, 5);
    num(u, 'MÍTICA!', A.cor, A.nm); shake(8); await wait(20);
    if (typeof acervoArma9 === 'function') acervoArma9(u, A);
    A.base9 = A.pow; if (u.humano) { A.pow = +(A.pow * 1.35).toFixed(2); A.nm9 = true; }
    A.ate = AR.rodada + (u.humano ? 3 : 2); u.armaT6 = A;
    if (primeiro) falaMoca6('Isso não estava no fundo do baú. — A flecha que errou chamou o arco dela. Ele veio de onde quer que a Sentinela guardasse o resto do erro. MÍTICA. Eu nunca escrevi essa palavra antes.', 'arco27', 9999);
    falaArena(G.name + (u.humano ? ' estende a mão e o arco já está nela: ' : ' abre a tampa e um arco de vidro sai sozinho: ') + A.nm + ' (MÍTICA). ' + A.d + (u.humano ? ' Nas mãos: +35% e 1 rodada a mais.' : ''));
    const alvos = AR.u.filter(o => o.lado !== u.lado && o.hp > 0 && podeAtingir3(u, o.x, o.y, A)).sort((a, b) => ad(a, u) - ad(b, u));
    if (alvos.length) await ataque3(u, alvos[0].x, alvos[0].y, 1);
  }; }
// o tiro: a flecha vai RETA, não erra, e marca
{ const _g27 = golpe; golpe = async function (a, d, pow, mag, longe) {
  const A = a && a.armaT6;
  if (!AR || !A || A.ic !== 'arco' || !d || armaDe(a) !== A) return _g27.apply(this, arguments);
  if (d.st) delete d.st.esquiva;   // a flecha que não erra
  if (!AR.auto) { a._sw9 = AR.tk;   // pula o voo em arco das outras armas
    const x0 = cxu(a) + 9, y0 = cyu(a) - 18, x1 = cxu(d), y1 = cyu(d) - 10, dur = 8, ang = Math.atan2(y1 - y0, x1 - x0);
    if (typeof sfx7 === 'function') sfx7('disparo');
    await new Promise(res => fx7({ max: dur + 1, d: f => { const k = Math.min(1, f.t / dur), x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k;
      bx.save(); bx.globalCompositeOperation = 'lighter'; bx.strokeStyle = 'rgba(255,90,90,0.7)'; bx.lineWidth = 2; bx.beginPath(); bx.moveTo(x0 + (x1 - x0) * Math.max(0, k - 0.5), y0 + (y1 - y0) * Math.max(0, k - 0.5)); bx.lineTo(x, y); bx.stroke(); bx.restore();
      bx.save(); bx.translate(Math.round(x), Math.round(y)); bx.rotate(ang); bx.fillStyle = '#ffffff'; bx.fillRect(-8, -1, 10, 1); bx.fillStyle = '#ff3a3a'; bx.fillRect(2, -1, 3, 2); bx.fillStyle = '#c8f0ff'; bx.fillRect(-9, -2, 2, 1); bx.fillRect(-9, 1, 2, 1); bx.restore();
      luz3(x, y, 8, '#ff5a5a', 0.4); if (f.t >= dur) res(); } }));
    fx7({ max: 14, d: f => { const k = f.t / 14; bx.globalAlpha = 1 - k; bx.strokeStyle = '#ff3a3a'; bx.lineWidth = 1; bx.beginPath(); bx.arc(x1, y1, 4 + k * 14, 0, 7); bx.stroke(); bx.strokeStyle = '#ffffff'; bx.beginPath(); bx.arc(x1, y1, 2 + k * 8, 0, 7); bx.stroke(); bx.globalAlpha = 1; luz3(x1, y1, 16, '#ff5a5a', 0.5 * (1 - k)); } });
    for (let q = 0; q < 10; q++) P7({ x: x1, y: y1, vx: (Math.random() - 0.5) * 3, vy: -1 - Math.random() * 1.5, ay: 0.12, life: 22, s: 1, c: q % 2 ? '#c8f0ff' : '#ff6a6a', glow: true });
    if (typeof sfx7 === 'function') sfx7('cristal'); shake(3); }
  const r = await _g27.apply(this, arguments);
  if (d && d.hp > 0) { d.st.revelado = 99; aplicarEst3(d, 'marcado', 2, 100, true); }
  return r; }; }
// a descrição do Tesouro conta do arco depois da flecha
{ const T = TEC3.tesouro6, desc = Object.getOwnPropertyDescriptor(T, 'd');
  const base = desc && desc.get ? desc.get : (() => desc ? desc.value : '');
  Object.defineProperty(T, 'd', { get: () => base() + (temFlecha27() ? ' MÍTICA (vermelha): O ARCO DA SENTINELA, chamado pela Flecha Que Errou' + (G.flags.arco27Primeiro ? ' (20 natural; ou dado em 20 com bônus, 25%).' : ' — na PRÓXIMA vez, ele vem com certeza.') : ''), configurable: true }); }
