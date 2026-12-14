// ================= T3 v19: A CASA DO BAÚ POR DENTRO (andável) =================
// Pedido: "a casa do baú está com o mesmo interior do barracão, quando é descrito que tem o quarto da Lume, o quarto do
// casal, um lugar do baú, entre outros cômodos". Agora a porta-boca leva a um MAPA ANDÁVEL (motor das cidades, mapa
// 'casaBau', tema 'casa'): em cima, o QUARTO DA LUME (cama de estrelas, a coleção de lâmpadas, a janela de estrela, os
// livros), a VARANDA (rede, parapeito, vasos do Musgo, a escada) e o QUARTO DO CASAL (cama larga, criados-mudos, guarda-roupa,
// cadeira de balanço); embaixo, a COZINHA (fogão a lenha, armário, barris, mesinha, panelas), a SALA (lareira, a ESTANTE DAS
// LEMBRANÇAS, a mesa com duas cadeiras, o quadro do Juvenal) e O CANTO DO BAÚ (a cama-tampa no tapete redondo, a
// PRATELEIRA DA ESQUERDA da moça, a mesa do Grimório, um bauzinho onde se salva). A Lume anda pela casa de noite (lê no
// quarto, mexe a panela, olha a lareira). Os do grupo não entram atrás: a casa é dos dois.
GRUPO12.casa = ['casaBau'];
TEMA12.casa = { base: '.', cor: { '.': '#8a5a32', '#': '#c8b494', 'X': '#5a3a22', 't': '#8a5a32' } };
{ const _gt19 = grupoTitulo12; grupoTitulo12 = function (title) { if (/^Casa do Baú/.test(String(title || ''))) return 'casa'; return _gt19.apply(this, arguments); }; }
let CASA19 = false;
{ const _pp19 = partyPadrao3; partyPadrao3 = function () { const L = _pp19.apply(this, arguments); return CASA19 ? L.filter(m => m.id === 'bau') : L; }; }
// chão: tábuas + tapetes; paredes com rodapé
{ const _ch19 = chao12; chao12 = function (d) { if (!d || d.tema !== 'casa') return _ch19.apply(this, arguments);
  const k = 'chao12' + d.nm; if (A3[k]) return A3[k]; const c = _ch19.apply(this, arguments), g = c.getContext('2d');
  for (let y = 0; y < d.h; y++) for (let x = 0; x < d.w; x++) if (tile12(d, x, y) === '#' && tile12(d, x, y + 1) !== '#') { g.fillStyle = '#6a4a2a'; g.fillRect(x * 16, y * 16 + 12, 16, 4); g.fillStyle = '#8a6a3a'; g.fillRect(x * 16, y * 16 + 12, 16, 1); }
  for (const [x, y, w, h, cor] of d.tapetes || []) { const R = ramp(cor), X = x * 16 + 2, Y = y * 16 + 2, Wd = w * 16 - 4, Hd = h * 16 - 4;
    g.fillStyle = R[1]; g.fillRect(X, Y, Wd, Hd); g.fillStyle = R[2]; g.fillRect(X + 2, Y + 2, Wd - 4, Hd - 4); g.strokeStyle = '#e8c050'; g.strokeRect(X + 4.5, Y + 4.5, Wd - 9, Hd - 9);
    for (let i = X + 6; i < X + Wd - 6; i += 8) { g.fillStyle = R[3]; g.fillRect(i, Y + Hd / 2 - 1, 4, 2); } for (let i = X; i < X + Wd; i += 3) { g.fillStyle = '#e8d8b0'; g.fillRect(i, Y - 2, 1, 2); g.fillRect(i, Y + Hd, 1, 2); } }
  return A3[k] = c; }; }
// os móveis
function moveis19(o, t, noite) {
  const k = o.k, w = (o.w || 1) * 16, fogo = Math.floor(t / 7) % 3;
  const tem = ['camaEstrelas', 'lampadas', 'janelaEstrela', 'livrosLume', 'parapeito', 'vaso', 'escada', 'rede', 'camaCasal', 'criado', 'guardaRoupa', 'janela', 'cadeiraBalanco', 'fogao', 'armario', 'barris', 'mesinha', 'panelas', 'estante', 'lareira', 'quadro', 'mesa', 'cadeira', 'prateleira', 'mesaGrim', 'camaTampa', 'bauPequeno', 'tapeteLume'].includes(k);
  if (!tem) return null;
  const anim = ['lareira', 'fogao', 'lampadas', 'camaEstrelas', 'janelaEstrela'].includes(k);
  return memo3('mv19' + k + w + (noite ? 'N' : '') + (anim ? fogo : '') + (k === 'estante' ? TROFEUS6.filter(q => q.cond()).length : ''), () => {
    const hh = { camaEstrelas: 44, lampadas: 30, janelaEstrela: 20, livrosLume: 36, parapeito: 18, vaso: 22, escada: 34, rede: 20, camaCasal: 52, criado: 16, guardaRoupa: 38, janela: 20, cadeiraBalanco: 22, fogao: 30, armario: 34, barris: 34, mesinha: 18, panelas: 18, estante: 40, lareira: 38, quadro: 20, mesa: 18, cadeira: 20, prateleira: 32, mesaGrim: 24, camaTampa: 32, bauPequeno: 16, tapeteLume: 4 }[k] || 20;
    const c = mk(w, hh), g = c.getContext('2d'), R = (x, y, ww, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(ww), Math.round(h)); }, B = hh;
    const mad = ['#4a2e18', '#6a4228', '#8a5a34', '#a8784a'];
    switch (k) {
      case 'camaEstrelas': R(2, B - 30, w - 4, 26, mad[1]); R(4, B - 28, w - 8, 22, '#e8e0f0'); R(4, B - 18, w - 8, 12, '#6a5aa8'); R(6, B - 27, 12, 7, '#f4f0ff');
        R(1, 0, 3, B - 4, mad[0]); R(w - 4, 0, 3, B - 4, mad[0]); R(1, 0, w - 2, 3, mad[0]); g.fillStyle = 'rgba(180,170,230,0.45)'; g.fillRect(3, 3, w - 6, 10);
        for (let i = 0; i < 5; i++) { const x = 6 + i * ((w - 12) / 4); R(x, 3, 1, 4 + (i % 3) * 2, 'rgba(255,255,255,0.5)'); R(x - 1, 7 + (i % 3) * 2, 3, 3, (fogo + i) % 3 ? '#fff0a0' : '#c8b860'); } break;
      case 'lampadas': R(0, B - 24, w, 3, mad[1]); R(0, B - 12, w, 3, mad[1]); R(1, B - 24, 2, 24, mad[0]); R(w - 3, B - 24, 2, 24, mad[0]);
        for (let i = 0; i < 6; i++) { const x = 4 + i * ((w - 10) / 5), y = i % 2 ? B - 13 : B - 25, cor = ['#ffd860', '#ff9a5a', '#a8e0ff', '#e8a8ff', '#c8ff9a', '#ffe8c0'][i];
          R(x, y - 7, 5, 6, '#3a3a40'); R(x + 1, y - 6, 3, 4, (fogo + i) % 3 === 0 ? '#ffffff' : cor); R(x + 2, y - 9, 1, 2, '#3a3a40'); } break;
      case 'janelaEstrela': { g.fillStyle = noite ? '#ffe0a0' : '#a8d8f0'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 4 : 9; g.lineTo(w / 2 + Math.cos(a) * rr, 10 + Math.sin(a) * rr); } g.fill(); g.strokeStyle = mad[0]; g.stroke(); break; }
      case 'livrosLume': R(1, 0, 14, B, mad[1]); for (let r = 0; r < 4; r++) { R(1, r * 9 + 7, 14, 2, mad[0]); for (let i = 0; i < 4; i++) R(3 + i * 3, r * 9 + 1, 2, 6, ['#a83a3a', '#3a6aa8', '#e8c050', '#5a8a3a'][(i + r) % 4]); } break;
      case 'tapeteLume': return mk(1, 1);
      case 'parapeito': R(0, B - 6, w, 6, mad[1]); R(0, B - 16, w, 3, mad[2]); for (let x = 2; x < w; x += 6) R(x, B - 14, 2, 9, mad[1]); for (let i = 0; i < w; i += 24) { R(i + 6, B - 20, 10, 4, '#4a8a3a'); R(i + 8, B - 22, 3, 2, '#e86a8a'); } break;
      case 'vaso': R(3, B - 9, 10, 9, '#b8603a'); R(3, B - 9, 10, 2, '#d87a4a'); g.fillStyle = '#4a8a3a'; g.beginPath(); g.ellipse(8, B - 14, 7, 7, 0, 0, 7); g.fill(); R(5, B - 18, 2, 2, '#e8e070'); break;
      case 'escada': for (let i = 0; i < 6; i++) { R(2, B - 6 - i * 5, w - 4, 4, mad[2 - (i % 2)]); R(2, B - 2 - i * 5, w - 4, 1, mad[0]); } R(0, 0, 2, B, mad[0]); R(w - 2, 0, 2, B, mad[0]); break;
      case 'rede': R(0, 0, 2, B, mad[0]); R(w - 2, 0, 2, B, mad[0]); g.fillStyle = '#c8a050'; g.beginPath(); g.moveTo(2, 4); g.quadraticCurveTo(w / 2, B + 4, w - 2, 4); g.lineTo(w - 2, 7); g.quadraticCurveTo(w / 2, B + 8, 2, 7); g.fill(); for (let x = 4; x < w - 4; x += 4) R(x, B / 2 + 2, 2, 2, '#a83a3a'); break;
      case 'camaCasal': R(0, 0, w, 14, mad[0]); R(2, 2, w - 4, 10, mad[2]); for (let i = 6; i < w - 4; i += 10) R(i, 4, 6, 6, mad[1]);   // cabeceira entalhada
        R(2, 14, w - 4, B - 16, '#f0e8d8'); R(2, B - 22, w - 4, 20, '#7a2a3a'); R(2, B - 22, w - 4, 2, '#a83a4a'); for (let i = 6; i < w - 6; i += 8) R(i, B - 14, 3, 3, '#e8c050');
        R(6, 15, w / 2 - 10, 8, '#ffffff'); R(w / 2 + 4, 15, w / 2 - 10, 8, '#ffffff'); R(0, B - 3, w, 3, mad[0]); break;
      case 'criado': R(1, B - 12, 14, 12, mad[1]); R(1, B - 12, 14, 2, mad[2]); R(6, B - 7, 4, 1, '#e8c050'); R(5, B - 16, 5, 4, '#f0e8d0'); R(7, B - 18, 1, 2, noite ? '#ffd860' : '#8a8a8a'); break;
      case 'guardaRoupa': R(1, 0, w - 2, B, mad[1]); R(3, 2, w / 2 - 4, B - 6, mad[2]); R(w / 2 + 1, 2, w / 2 - 4, B - 6, mad[2]); R(w / 2 - 3, B / 2, 2, 3, '#e8c050'); R(w / 2 + 1, B / 2, 2, 3, '#e8c050'); break;
      case 'janela': R(2, 2, w - 4, 16, mad[0]); R(4, 4, w - 8, 12, noite ? '#2a3a6a' : '#a8d8f0'); R(w / 2 - 1, 4, 2, 12, mad[0]); if (noite) { R(8, 6, 1, 1, '#ffffff'); R(w - 10, 9, 1, 1, '#ffffff'); } break;
      case 'cadeiraBalanco': R(3, 0, 2, B - 4, mad[0]); R(3, 10, 10, 3, mad[2]); R(11, 10, 2, 8, mad[0]); g.strokeStyle = mad[0]; g.beginPath(); g.arc(8, B - 12, 10, 0.4, 2.7); g.stroke(); R(5, 6, 6, 4, '#e8d8b0'); break;
      case 'fogao': R(1, B - 22, w - 2, 22, '#6a6a70'); R(1, B - 22, w - 2, 3, '#8a8a90'); R(4, B - 12, 10, 8, '#2a1a14'); if (fogo !== 1) { R(6, B - 10, 6, 5, '#ff8a30'); R(8, B - 9, 2, 3, '#ffe890'); } R(18, B - 26, 10, 6, '#3a3a40'); R(20, B - 30, 6, 4, '#4a4a52'); R(w - 6, 0, 4, B - 22, '#5a5a60'); break;
      case 'armario': R(0, B - 30, w, 30, mad[1]); for (let i = 0; i < 3; i++) R(2 + i * (w / 3), B - 28, w / 3 - 3, 12, mad[2]); R(0, B - 14, w, 2, mad[0]); for (let i = 0; i < 5; i++) R(4 + i * 9, B - 12, 5, 7, ['#e8d8b0', '#c86a3a', '#e8e8e0', '#8aa860', '#d8a050'][i]); break;
      case 'barris': for (const y of [B - 15, B - 32]) { R(2, y, 12, 14, mad[2]); R(2, y + 3, 12, 1, '#5a5a5a'); R(2, y + 10, 12, 1, '#5a5a5a'); R(5, y, 6, 2, mad[1]); } break;
      case 'mesinha': R(2, B - 14, w - 4, 4, mad[2]); R(4, B - 10, 2, 10, mad[0]); R(w - 6, B - 10, 2, 10, mad[0]); R(8, B - 18, 8, 4, '#e8e8e0'); R(w - 18, B - 17, 6, 3, '#c83a3a'); R(w / 2, B - 19, 6, 5, '#e8c050'); break;
      case 'panelas': R(2, B - 10, 12, 8, '#3a3a40'); R(1, B - 11, 14, 2, '#5a5a60'); R(5, B - 16, 6, 4, '#b8603a'); break;
      case 'estante': { R(0, 0, w, B, mad[1]); for (let r = 0; r < 3; r++) R(1, 10 + r * 12, w - 2, 2, mad[0]); const L = TROFEUS6.filter(q => q.cond());
        L.slice(0, 9).forEach((q, i) => { const x = 3 + (i % 3) * 9, y = 9 + Math.floor(i / 3) * 12; R(x, y - 6, 5, 6, q.cor); R(x + 1, y - 5, 1, 1, '#ffffff'); }); break; }
      case 'lareira': R(0, 0, w, B, '#8a7a6a'); for (let y = 2; y < B; y += 6) for (let x = (y / 6) % 2 * 6; x < w; x += 12) R(x, y, 11, 5, '#9a8a7a'); R(10, B - 20, w - 20, 20, '#2a1a14'); R(6, B - 24, w - 12, 4, '#6a5a4a');
        for (let i = 0; i < 3; i++) { const h = 6 + ((fogo + i) % 3) * 3; R(14 + i * 7, B - 4 - h, 5, h, '#ff8a30'); R(15 + i * 7, B - 2 - h, 3, h - 2, '#ffe890'); } R(12, B - 3, w - 24, 2, '#4a2a1a');
        R(w / 2 - 10, 2, 20, 12, mad[0]); R(w / 2 - 8, 4, 16, 8, '#e8d8b0'); R(w / 2 - 5, 7, 3, 4, '#7a3a2a'); R(w / 2 + 2, 6, 2, 5, '#e8c070'); break;
      case 'quadro': R(4, 2, w - 8, 15, mad[0]); R(6, 4, w - 12, 11, '#e8d8b0'); R(9, 8, 4, 6, '#7a3a2a'); R(15, 7, 3, 7, '#e8c070'); R(w - 14, 9, 3, 5, '#5a7aa8'); R(w - 10, 8, 3, 6, '#c86a3a'); break;
      case 'mesa': R(0, B - 14, w, 5, mad[2]); R(0, B - 14, w, 1, mad[3]); R(3, B - 9, 2, 9, mad[0]); R(w - 5, B - 9, 2, 9, mad[0]); R(6, B - 18, 7, 4, '#e8e8e0'); R(w - 12, B - 19, 4, 5, '#c83a3a'); R(w / 2 - 2, B - 22, 3, 8, '#f0e8d0'); R(w / 2 - 1, B - 24, 1, 2, '#ffd860'); break;
      case 'cadeira': R(3, 0, 2, B, mad[0]); R(11, 0, 2, B, mad[0]); R(3, 2, 10, 5, mad[2]); R(3, B - 8, 10, 3, mad[2]); break;
      case 'prateleira': R(0, B - 30, w, 2, mad[0]); R(0, B - 16, w, 2, mad[0]); R(1, B - 30, 2, 30, mad[0]); R(w - 3, B - 30, 2, 30, mad[0]);
        R(4, B - 28, 3, 12, '#5a3a6a'); R(8, B - 27, 3, 11, '#3a5a6a'); R(13, B - 26, 8, 10, '#e8c050'); R(15, B - 24, 4, 6, '#ffe890'); R(24, B - 27, 4, 11, '#8a2a3a');   // a "plaquinha" e os livros dela
        R(4, B - 14, 10, 6, '#f0e8d0'); R(5, B - 12, 8, 1, '#5a3a20'); R(18, B - 14, 8, 8, '#c8a050'); g.fillStyle = '#ffd860'; g.fillRect(21, B - 12, 2, 2); break;
      case 'mesaGrim': R(0, B - 12, w, 5, mad[2]); R(2, B - 7, 2, 7, mad[0]); R(w - 4, B - 7, 2, 7, mad[0]); R(w / 2 - 10, B - 18, 20, 6, '#5a2a2a'); R(w / 2 - 9, B - 17, 8, 4, '#f0e8d0'); R(w / 2 + 1, B - 17, 8, 4, '#f0e8d0');
        g.fillStyle = 'rgba(200,160,255,0.6)'; g.fillRect(w / 2 - 4, B - 22 - fogo, 1, 1); g.fillRect(w / 2 + 4, B - 23 + fogo, 1, 1); R(w - 10, B - 20, 2, 8, '#e8e8f0'); R(6, B - 16, 4, 4, '#3a3a6a'); break;
      case 'camaTampa': { const RR = ramp('#7a3a2a'); g.fillStyle = RR[1]; g.beginPath(); g.ellipse(w / 2, B - 10, w / 2 - 1, 10, 0, 0, 7); g.fill(); g.fillStyle = RR[2]; g.beginPath(); g.ellipse(w / 2, B - 12, w / 2 - 4, 8, 0, 0, 7); g.fill();
        R(4, B - 16, w - 8, 3, '#e8c050'); for (let i = 8; i < w - 6; i += 6) { R(i, B - 13, 3, 3, '#f0e8d0'); } R(w / 2 - 3, B - 20, 6, 4, '#c8a050'); break; }
      case 'bauPequeno': R(1, B - 10, 14, 10, mad[1]); R(1, B - 12, 14, 3, mad[2]); R(7, B - 8, 2, 3, '#e8c050'); break;
    }
    return c; });
}
{ const _dc19 = decoArt12; decoArt12 = function (o, t, noite) { const c = moveis19(o, t, noite); return c || _dc19.apply(this, arguments); }; }
// a Lume, andando pela casa (é NPC aqui dentro)
{ const _sg19 = sprGente12; sprGente12 = function (n, t) { if (n && n.p === 'lume') return meia(sprLume3(t, '', { dir: n.dir, andando: n.mov, st: {}, lado: 'p' })); return _sg19.apply(this, arguments); }; }
NOME12.lumeC = 'Falar com a Lume'; NOME12.lume = 'Falar com a Lume'; NOME12.lumeCasa = 'Falar com a Lume';
FALA12.lumeCasa = () => ['* A Lume.'];
Object.assign(FN12, {
  prateleira19: async () => { await say('* A PRATELEIRA DA ESQUERDA. Uma plaquinha de madeira, letra caprichada do Juvenal: "DA MOÇA. NÃO MEXER." Em cima, dois livros que ninguém aqui sabe ler, um vidrinho de tinta azul e um sino pequeno.');
    await say('[...Eu não tenho mãos. Eu não leio livros de papel. Eu não toco sino. — É a coisa mais bonita que já fizeram para mim. Não comente.]', 'sis'); },
  camaEstrelas19: async () => say(temBeijo3() ? '* A cama de estrelas da Lume. Arrumada demais: quase ninguém dorme nela. Em cima do travesseiro, um livro aberto virado para baixo, marcando a página com um fio de cabelo de fogo.' : '* A cama de estrelas da Lume, com as estrelas de pano que a Dona Cotinha costurou. Trinta furos no dedo. Ela conta para todo mundo.'),
  lampadas19: async () => { await say('* A coleção da Lume: lâmpadas. Seis. De lata, de vidro, uma de igreja, uma de mineiro. Todas VAZIAS, de porta aberta.');
    await say('* Ela não explica a coleção. Mas toda lâmpada que ela acha presa, fechada, com alguma coisa dentro, ela abre. E guarda aqui, aberta, para lembrar.'); },
  lareira19: async () => say(H5() >= 18 || H5() < 6 ? '* A lareira estala. A Lume acendeu de manhã e ela continua acesa sozinha: lenha boa do Zacarias e um pouco de teimosia de quem acendeu.' : '* A lareira, com brasa guardada debaixo da cinza. Em cima, o quadro do Juvenal: o grupo inteiro, com o baú no meio e uma Lume do tamanho de uma casa.'),
  fogao19: async () => say(['* O fogão a lenha. Uma panela de sopa que alguém do vale sempre deixa "só para esquentar a casa". Nunca é a mesma pessoa. Nunca falta.', '* No fogão, um bilhete da Dona Fia: "Comam. Os dois. Eu sei que o baú não precisa. Coma assim mesmo."'][Math.floor(Math.random() * 2)]),
  varanda19: async () => { await say('* A VARANDA. Daqui dá para ver o vale inteiro: a praça, o rio, a Rua do 31, o ninho, o portão.' + (G.flags.coreto19 ? ' E, do outro lado do rio, o coreto, de luzinhas acesas.' : ''));
    if (temBeijo3()) await say('* Na rede, duas almofadas: uma com uma tampa bordada, outra com uma chama. A Dona Zélia jura que não foi ela.'); }
});
// a entrada: o mesmo menu de antes, mas o mapa é a casa
{ const _ec19 = entrarCasaBau6_; entrarCasaBau6_ = async function () {
  const D = CIDADES12.casaBau; if (!D) return _ec19.apply(this, arguments);
  D._npcs0 = D._npcs0 || D.npcs.slice();
  CASA19 = true;
  try {
    if (!G.flags.casaDentro6 || !G.flags.casaAndavel19) { cena3(t => bgCasaBau6(t), [Object.assign(atorEu(104, 174), { aura: true })]); await fadeIn(12);
      if (!G.flags.casaDentro6) await say('* Cheiro de madeira nova, de cera de vela e da sopa que alguém deixou na lareira "só para esquentar a casa".');
      await say('[A CASA DO BAÚ: ande pelos cômodos. Em cima, o quarto da Lume, a varanda e o quarto de vocês; embaixo, a cozinha, a sala e o seu canto (a cama-tampa, o Grimório, a minha prateleira). O bauzinho do canto salva.]', 'sis');
      G.flags.casaDentro6 = true; G.flags.casaAndavel19 = true; await fadeOut(8); }
    for (;;) {
      const comLume = lumeEmCasa6(); D.npcs = comLume ? D._npcs0 : [];
      const ops = [{ k: 'dormir', label: 'Descansar', d: temBeijo3() ? 'Dormir até de manhã (o quarto de vocês, ou a cama-tampa).' : 'Dormir até de manhã na cama-tampa.' },
        { k: 'lume', label: 'Falar com a Lume', d: comLume ? 'Ela está em casa.' : 'Ela não está em casa agora (volta à noite).', disabled: !comLume },
        ...((G.flags.formaDragao6 || G.flags.formaPandora6) ? [{ k: 'formas6', label: 'Formas (lá em cima)', d: 'As formas do baú.' }] : []),
        { k: 'lemb', label: 'A estante das lembranças', d: 'Os troféus da história.' }, { k: 'grim', label: 'O Grimório', d: 'Reescrever e apagar páginas.' },
        { k: 'equip', label: 'Guarda-roupa (equipamento)', d: 'Trocar o equipamento.' }, { k: 'form', label: 'Mesa da sala (formação)', d: 'Quem sai com o baú; o viveiro.' },
        { k: 'salvar', label: 'Salvar', d: 'No bauzinho do canto.' }, { k: 'sair', label: 'Sair pela porta-boca', d: '' }];
      const i = await list({ x: -OXW() + Math.max(6, W - 170), y: 40, w: 160, title: 'Casa do Baú', items: ops, desc: n => ops[n] && ops[n].d, descY: 210, allowDisabled: true });
      const k = i < 0 ? 'sair' : ops[i].k; if (k === 'sair') break;
      if (k === 'grim') { const X = SEDE_EXTRA3.find(q => q.k === 'grim8') || (typeof SEDE_SUB3 !== 'undefined' && SEDE_SUB3.grim8); if (X) await X.run(); else if (typeof telaGrimorio8 === 'function') await telaGrimorio8(); continue; }
      if (k === 'dormir' || k === 'lume' || k === 'formas6' || k === 'equip' || k === 'form' || k === 'salvar' || k === 'lemb') {
        // reaproveita o que a casa já fazia (cenas de dormir, falas da Lume, estante)
        const r = await casaAcao19(k, comLume); if (r === 'saiu') break; }
    }
  } finally { CASA19 = false; D.npcs = D._npcs0; }
  await fadeOut(8);
}; }
async function casaAcao19(k, comLume) {
  if (k === 'formas6') return telaFormas6();
  if (k === 'equip') return telaEquip3();
  if (k === 'form') { const X = SEDE_EXTRA3.find(q => q.k === 'grupoC'); if (X) return X.run(); return; }
  if (k === 'salvar') { salvar3(); sfx('item'); return say('* Salvo. Em casa.'); }
  if (k === 'lume') { const L = FALA_LUME_CASA6(), n = (G.flags.lumeCasaN6 = (G.flags.lumeCasaN6 || 0) + 1); for (const [s, w] of L[(n - 1) % L.length]) await say(s, w); return; }
  if (k === 'lemb') { const L = TROFEUS6.filter(q => q.cond()); const o2 = L.map(q => ({ label: q.nm, d: q.d })); return list({ x: -OXW() + Math.max(6, (W - 240) / 2), y: 40, w: 240, title: 'A estante das lembranças (' + L.length + ')', items: o2, desc: n => o2[n] && o2[n].d, descY: 210 }); }
  if (k === 'dormir') {
    cena3(t => bgCasaBau6(t), [Object.assign(atorEu(104, 174), { aura: true }), ...(comLume ? [atorLume3(54, 170, 'dorme')] : [])]); await fadeIn(8);
    if (comLume && temBeijo3()) await say(['* A Lume apaga a vela do criado-mudo. A lareira lá embaixo cuida do resto. Você deixa a forma de gente acesa só mais um pouco, porque ela pediu.', '* "Fica de gente hoje?", ela pergunta, já sabendo a resposta. A porta do quarto grande fecha devagar.', '* A casa range, se acomoda, fica quieta. Lá fora, os olhos vermelhos da porta apagam sozinhos. Até a casa sabe a hora de não olhar.'][(G.flags.lumeCasaN6 || 0) % 3]);
    else await say('* A cama-tampa é macia do jeito certo. Você dorme como baú: de tampa encostada, ouvindo a casa.');
    await descansar3(); return 'saiu';
  }
}
// a porta-boca abre a CASA (antes o interior do Barracão, de outro arquivo, pegava a porta primeiro)
{ const _vuC19 = vmUsar; vmUsar = async function (o) { if (o && o.k === 'barracao' && casaBau6()) { await entrarCasaBau6(); return 'saiu'; } return _vuC19.apply(this, arguments); }; }
