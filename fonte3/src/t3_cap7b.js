// ================= CAPÍTULO 7 — O CERCO DO VALE (T3 v20) — HISTÓRIA =================
// PARTE A, A CORRIDA: 72 horas. O baú abre uma Dobra do tamanho do 31 e corta caminho POR DENTRO do Vão. O Gaia voa na
//   frente com o Horácio nas costas. Duas noites no escuro (o casal), "enquanto isso, no vale" (o vale se prepara), os
//   caçadores de dobras (MINI-CHEFE Brás Garrote), a porta que pede a chave sem porta (SEGREDO: a página do Almirante), o
//   cavaleiro sozinho (a Cândida manda recado, se o baú mandou recado), a retaguarda das lanternas.
// PARTE B, O CERCO: a terceira noite. O Arauto lê o decreto. O vale segura sozinho (o Gaia, o Horácio, o Zacarias, a
//   Lurdinha, o Sael). O 31 sai de uma Dobra no meio da estrada, buzinando, de faróis acesos. A praça em ondas. O CINZA
//   (o que é adiado chega). O CUSTO: o Vô Quirino. O Horácio volta uns minutos, a um preço que o jogador escolhe.
// PARTE C, A RESPOSTA: o baú vai até o acampamento das lanternas. CHEFE: o Marechal Brasão e o Estandarte. O FEITO: o baú
//   ENGOLE O EXÉRCITO INTEIRO, vivo, e devolve todos de meia, sem arma e sem lanterna, na escadaria do Palácio de Auren.
//   A janela onde a luz nunca apaga TREMULA pela primeira vez. O mundo inteiro ouve. -> Cap. 8, A Oitava Cadeira.

// ---------- atores ----------
const atHor7 = (x, y) => ({ x, y, img: t => (typeof ampDesp11 === 'function' && ampDesp11() && typeof iaq === 'function' ? iaq('ad_frente', Math.floor(t / 30) % 3) : null) || ampulhetaArt(Math.floor(t / 16), '', true) });
const atGaia7 = (x, y) => (typeof filhote3 === 'function' && filhote3()) ? { x, y, img: t => filhoteArt3(Math.floor(t / 14), elF3(), '', 1) } : null;
const atM7 = (k, x, y, ativ = '') => (M3[k] && M3[k].pele) ? { x, y, img: t => pessoa5(M3[k], Math.floor(t / 30), 'f', ativ) } : null;
const atP7 = (D, x, y, ativ = '') => ({ x, y, img: t => pessoa5(D, Math.floor(t / 30), 'f', ativ) });
const atCinza7 = (x, y, rach) => ({ x, y, img: () => rach ? mascaraRach7() : cinzaArt(0, '') });
const atMar7 = (x, y, est = '') => ({ x, y, img: t => marechalArt7(Math.floor(t / 26), est) });
const grupo7 = (x0 = 96) => [atorEu(x0, 184), atorLume3(x0 + 32, 180), atorSp('rita', x0 - 34, 182), atorSp('tiago', x0 - 60, 182)];
const so7 = L => L.filter(Boolean);
const nomeGaia7 = () => (filhote3() && filhote3().nome) || 'o filhote';
const nomeHor7 = () => G.flags.nomeAmp3 || 'Horácio';
function mascaraRach7() { return memo3('mrc7', () => { const P = new Pix(20, 14); P.ball(6, 7, 5, 6, ramp('#d8d8dc')); P.ball(14, 7, 5, 6, ramp('#c8c8cc')); P.line(10, 0, 9, 13, '#2a2a30'); return P.outline().canvas(); }); }

// ---------- cenários ----------
function bgAtalhoRota7(t) {   // o mapa do atalho: pergaminho violeta, portas desenhadas, três luas
  bx.fillStyle = '#d8d0e4'; bx.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { const x = hash(i, 1, 81) % W, y = 24 + hash(i, 2, 81) % (H - 40); bx.strokeStyle = 'rgba(90,60,130,0.3)'; bx.strokeRect(x + 0.5, y + 0.5, 6, 10); bx.fillStyle = 'rgba(200,144,255,0.3)'; bx.fillRect(x + 4, y + 1, 2, 9); }
  bx.strokeStyle = 'rgba(70,50,110,0.35)'; bx.lineWidth = 2; bx.beginPath(); bx.moveTo(0, H * 0.5); for (let i = 0; i <= 16; i++) bx.lineTo(i * W / 16, H * (0.5 + Math.sin(i * 0.9) * 0.06)); bx.stroke(); bx.lineWidth = 1;
  txt('Floresta', 22, H - 16, { col: '#5a4a7a' }); txt('o vale', W - 52, H - 16, { col: '#5a4a7a' });
  bx.strokeStyle = '#5a4a6a'; bx.strokeRect(2.5, 2.5, W - 5, H - 5);
}
function bgVao7(t, onibus) {   // DENTRO DO VÃO: escuro violeta, portas soltas boiando, pilhas do que foi guardado; o 31 de faróis acesos
  bx.fillStyle = '#0c0818'; bx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const x = (hash(i, 1, 82) + t * 0.05 * (1 + i % 3)) % W, y = hash(i, 2, 82) % H; bx.fillStyle = i % 4 ? 'rgba(200,144,255,0.45)' : 'rgba(244,236,255,0.8)'; bx.fillRect(Math.round(x), y, 1, 1); }
  for (let i = 0; i < 9; i++) { const x = ((i * 61 + t * 0.2 * (i % 2 ? 1 : -1)) % (W + 60)) - 30, y = 20 + (i * 37) % 120, s = 0.6 + (i % 3) * 0.3; bx.fillStyle = 'rgba(74,58,42,0.8)'; bx.fillRect(x, y, 12 * s, 22 * s); bx.fillStyle = '#1a1028'; bx.fillRect(x + 2 * s, y + 2 * s, 8 * s, 20 * s); bx.fillStyle = `rgba(200,144,255,${0.3 + 0.2 * Math.sin(t / 15 + i)})`; bx.fillRect(x + 7 * s, y + 2 * s, 3 * s, 20 * s); }
  bx.fillStyle = '#1a1028'; bx.fillRect(0, 196, W, H); for (let x = 0; x < W; x += 9) { bx.fillStyle = '#2a2040'; bx.fillRect(x, 196 + (x % 3), 7, 2); }
  for (let i = 0; i < 6; i++) { const x = (hash(i, 3, 83) % W), c = ['#8a6a3a', '#5a5a7a', '#7a3a3a', '#3a6a5a'][i % 4]; bx.fillStyle = c; bx.fillRect(x, 188, 16, 9); bx.fillStyle = '#e8e0c8'; bx.fillRect(x + 4, 182, 8, 6); }
  if (onibus) { const c = onibusArt5(true, 0), bxp = Math.round(W / 2 - 72 + Math.sin(t / 40) * 4); bx.drawImage(c, bxp, 196 - c.height + (Math.floor(t / 6) % 2)); bx.fillStyle = 'rgba(255,250,220,0.12)'; bx.beginPath(); bx.moveTo(bxp + 140, 180); bx.lineTo(W, 140); bx.lineTo(W, 214); bx.fill(); }
}
function bgCerco7(t, modo = 'antes') {   // o vale na terceira noite: lanternas brancas no morro; depois, fogo; depois, a alvorada
  bgVale3(t, modo === 'alvorada' ? 'manha' : 'noite');
  if (modo === 'calmo') return;
  if (modo === 'alvorada') { bx.fillStyle = 'rgba(120,80,60,0.25)'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) if (t % 20 === i) poeira3(hash(i, 9, 84) % W, 140 + (i * 13) % 40, 1, 'rgba(90,80,90,0.5)', { g: -0.012, v: 0.25, life: 140, s: 2 }); return; }
  for (let i = 0; i < 60; i++) { const x = (i * 29 + 7) % W, y = 92 + (hash(i, 3, 85) % 26) + Math.sin(t / 30 + i) * 0.5; bx.fillStyle = 'rgba(255,252,240,0.9)'; bx.fillRect(Math.round(x), Math.round(y), 1, 2); if (i % 6 === 0) luz3(x, y, 6, '#f4f0ff', 0.15); }
  if (modo === 'fogo') { for (let i = 0; i < 4; i++) { const x = 30 + i * (W / 4), fl = (Math.sin(t / 5 + i * 2) + 1) / 2; luz3(x, 150, 60, '#ff6020', 0.25 + fl * 0.12); if (t % 4 === i) poeira3(x + rand(-10, 10), 150, 1, '#ffb040', { g: -0.05, v: 0.7, life: 30 }); if (t % 10 === i) poeira3(x, 140, 1, 'rgba(80,70,80,0.6)', { g: -0.02, v: 0.3, life: 140, s: 2 }); } bx.fillStyle = 'rgba(80,20,10,0.18)'; bx.fillRect(0, 0, W, H); }
}
function bgAcamp7(t) {   // o acampamento das lanternas, de madrugada: fileiras de tendas, cavalos, quinhentas lanternas brancas
  ceu3(t, 'noite'); morros3(t, 'noite');
  bx.fillStyle = '#23262a'; bx.fillRect(0, 118, W, H);
  for (let r = 0; r < 3; r++) for (let i = 0; i < W / 46 + 2; i++) { const x = i * 46 - 20 + r * 23 + (hash(i, r, 87) % 9), y = 128 + r * 14, h = 9 + r * 4, c = ['#5a5a62', '#6a6a70', '#7e7c78'][r];
    bx.fillStyle = c; bx.beginPath(); bx.moveTo(x, y); bx.lineTo(x + 10 + r * 2, y - h); bx.lineTo(x + 20 + r * 4, y); bx.fill(); bx.fillStyle = '#1a1a20'; bx.fillRect(x + 9 + r * 2, y - 4 - r, 3, 4 + r);
    if ((i + r) % 2) { bx.fillStyle = '#ffd070'; bx.fillRect(x + 10 + r * 2, y - 3 - r, 1, 2 + r); }
    bx.fillStyle = '#4a4a52'; bx.fillRect(x + 24 + r * 3, y - h - 6, 1, h + 6); bx.fillStyle = '#fffcf0'; bx.fillRect(x + 23 + r * 3, y - h - 9, 3, 3); luz3(x + 24 + r * 3, y - h - 8, 7 + r * 2, '#f4f0ff', 0.25); }
  bx.fillStyle = '#2e322e'; bx.fillRect(0, 170, W, H); bx.fillStyle = '#3a3a34'; bx.fillRect(0, 186, W, 4);
}
function bgPalacio7(t, gente) {   // a escadaria do Palácio de Auren, de manhã; a janela lá no alto
  ceu3(t, 'manha'); const cx = W / 2;
  telhados3(t, 150, false);
  bx.fillStyle = '#a8a094'; bx.fillRect(0, 170, W, H); for (let y = 172; y < H; y += 6) for (let x = (y / 6 % 2) * 8; x < W; x += 16) { bx.fillStyle = '#9a9286'; bx.fillRect(x, y, 15, 1); bx.fillRect(x, y, 1, 6); }
  bx.fillStyle = '#d8d0c0'; bx.fillRect(cx - 90, 30, 180, 150); bx.fillStyle = '#c8c0b0'; for (let i = 0; i < 6; i++) bx.fillRect(cx - 80 + i * 32, 40, 10, 140);
  bx.fillStyle = '#b8b0a0'; bx.beginPath(); bx.moveTo(cx - 100, 32); bx.lineTo(cx, 6); bx.lineTo(cx + 100, 32); bx.fill();
  const fl = t % 90 < 6 ? 0.3 : 1; bx.fillStyle = `rgba(255,250,230,${fl})`; bx.fillRect(cx - 4, 12, 8, 12); luz3(cx, 18, 22, '#fff8e0', 0.4 * fl);   // a janela onde a luz nunca apaga
  bx.fillStyle = '#5a3a2a'; bx.fillRect(cx - 16, 140, 32, 40);
  for (let i = 0; i < 6; i++) { bx.fillStyle = i % 2 ? '#c8c0b0' : '#b8b0a0'; bx.fillRect(cx - 110 - i * 8, 180 + i * 6, 220 + i * 16, 6); }
  if (gente) for (let i = 0; i < 90; i++) { const x = (hash(i, 1, 86) % (W - 20)) + 10, y = 186 + (hash(i, 2, 86) % 34); bx.fillStyle = ['#e8e4d8', '#d8d0c0', '#c8c4b8'][i % 3]; bx.fillRect(x, y - 6, 4, 6); bx.fillStyle = ['#e0b890', '#c89070', '#8a5a3a'][i % 3]; bx.fillRect(x, y - 9, 4, 3); }
}

// ---------- a ROTA "O ATALHO PELO VÃO" ----------
const ATALHO7 = { key: 'atalho7', titulo: 'O ATALHO PELO VÃO', bg: bgAtalhoRota7, inicio: 'S', fim: 'F', arena: { bioma: 'estrada', hora: 22 * 60 },
  recuo: '[O Vão cuspiu vocês de volta no último lugar onde pararam. Seis horas perdidas. Vida pela metade.]',
  nos: {
    S: { tipo: 'inicio', x: 0.05, y: 0.52, liga: ['a1', 'a2'] },
    a1: { tipo: 'luta', nm: 'A estrada do sul', h: 8, x: 0.15, y: 0.30, liga: ['b1'], d: '8 horas. Alguém deixou soldados na estrada para atrasar o ônibus.', antes: () => antesEstrada7(), luta: { inimigos: ['lanceiro7', 'besteiro7', 'batedor17'], tensao: 10 } },
    a2: { tipo: 'evento', nm: 'A primeira porta grande', h: 6, x: 0.15, y: 0.76, liga: ['b1', 'b2'], d: '6 horas. Abrir uma Dobra do tamanho do 31. Ninguém nunca tentou.', run: () => eventoPorta7() },
    b1: { tipo: 'luta', nm: 'O corredor das coisas guardadas', h: 4, x: 0.27, y: 0.40, liga: ['c1'], d: '4 horas. Dentro do Vão, as coisas que caíram nele ao longo dos séculos. Algumas comem papel.', luta: { inimigos: ['traca7', 'traca7', 'mastim7', 'mastim7'], vao7: true, bioma: 'pedreira', tensao: 10 } },
    b2: { tipo: 'tesouro', nm: 'A carroça esquecida', h: 5, x: 0.27, y: 0.84, liga: ['c1'], d: '5 horas. Uma carroça inteira boiando no escuro, com a carga amarrada.', run: () => tesouroCarroca7() },
    c1: { tipo: 'descanso', nm: 'A primeira noite', x: 0.38, y: 0.60, liga: ['d1', 'd2'], d: 'O 31 parado no escuro. Dormir custa 12 horas; cochilar, 4.', run: () => noite1_7() },
    d1: { tipo: 'luta', nm: 'Faro no escuro', h: 5, x: 0.49, y: 0.32, liga: ['e1'], d: '5 horas. Cães que farejam portas. E quem segura a coleira.', antes: () => antesFaro7(), luta: { inimigos: ['cacador7', 'mastim7', 'mastim7', 'traca7'], vao7: true, bioma: 'pedreira', tensao: 12 } },
    d2: { tipo: 'evento', nm: 'A porta que pede chave', h: 5, x: 0.49, y: 0.84, liga: ['e1'], d: '5 horas. Uma porta de pé no escuro, trancada. A única trancada.', run: () => portaChave7() },
    e1: { tipo: 'mini', nm: 'A rede grande', h: 6, x: 0.60, y: 0.56, liga: ['f1'], d: '6 horas. MINI-CHEFE: alguém esticou uma rede de dobra no meio do caminho.', antes: () => antesBras7(), luta: { inimigos: ['bras7', 'cacador7', 'mastim7', 'mastim7'], vao7: true, bioma: 'pedreira', tensao: 20, rende: { bras7: 0.3 } }, depois: () => depoisBras7() },
    f1: { tipo: 'descanso', nm: 'A segunda noite', x: 0.70, y: 0.28, liga: ['g1', 'g2'], d: 'Perto da saída. Dormir custa 12 horas; cochilar, 4.', run: () => noite2_7() },
    g1: { tipo: 'luta', nm: 'A saída: a ponte de pedra', h: 6, x: 0.80, y: 0.46, liga: ['h1'], d: '6 horas. O Vão abre numa ponte de pedra. Do outro lado, soldados de lanterna branca.', antes: () => antesPonte7(), luta: { inimigos: ['lanceiro7', 'lanceiro7', 'acendedor7', 'besteiro7'], tensao: 12 } },
    g2: { tipo: 'evento', nm: 'Um cavaleiro sozinho', h: 5, x: 0.80, y: 0.82, liga: ['h1'], d: '5 horas. Um cavalo na estrada, de noite, vindo de Auren a galope.', run: () => cavaleiro7() },
    h1: { tipo: 'elite', nm: 'A retaguarda das lanternas', h: 5, x: 0.91, y: 0.60, liga: ['F'], d: '5 horas. ELITE: a última linha entre o 31 e o vale.', antes: () => antesRetaguarda7(), luta: { inimigos: ['lanceiro7', 'lanceiro7', 'acendedor7', 'escriba17', 'vigia7'], tensao: 15 } },
    F: { tipo: 'fim', x: 0.97, y: 0.9, liga: [] }
  } };
Object.assign(HAZ7, {
  vaoFundo7: { p: '* O chão do Vão some debaixo das rodas. Embaixo, o escuro desce até não ter mais fundo.', ops: [
    { curto: 'Dobrar uma ponte', txt: 'Dobrar o espaço por baixo das rodas, uma casa de cada vez.', teste: { pericia: 'arcanismo', cd: 14, so: ['bau'] } },
    { curto: 'Pisar fundo', txt: '"Tiago, PISA."', teste: { pericia: 'atletismo', cd: 14 } }], ok: '* O 31 passa por cima do nada com as quatro rodas no ar. O Tiago grita o tempo todo. De alegria, ele jura.', falha: '* Uma roda cai no escuro. Vocês empurram o ônibus de volta, uma hora inteira, no braço.', volta: 'Dar a volta pelas pilhas de coisas guardadas.' },
  lanternas7: { p: '* Na beira da estrada, uma fileira de lanternas brancas de vigia. Se uma piscar, as outras sabem.', ops: [
    { curto: 'Passar apagado', txt: 'Faróis apagados, motor baixinho, no escuro.', teste: { pericia: 'furtividade', cd: 14 } },
    { curto: 'Ler a fileira', txt: 'Descobrir como elas conversam.', teste: { pericia: 'arcanismo', cd: 14 } }], ok: '* As lanternas não piscam. O 31 passa como um boi grande e educado.', falha: '* Uma lanterna pisca. Duas. Vocês correm, mas alguém lá na frente sabe que vocês vêm.', volta: 'Sair da estrada e cortar pelo mato.' }
});
TRECHO7.atalho7 = { st: () => rota6(ATALHO7), nos: { b1: 'vaoFundo7', e1: 'vaoFundo7', g1: 'lanternas7', h1: 'lanternas7' } };
// falha no d20 do atalho também custa horas
{ const _tr7b = trecho7; trecho7 = async function (rota, id) { const S = rota === 'atalho7' ? rota6(ATALHO7) : null, antes = S && S.d20 && S.d20[id]; const r = await _tr7b.apply(this, arguments);
  if (S && !antes && S.d20 && S.d20[id] && S.d20[id] !== 'ok') { gastaHoras7(S.d20[id] === 'volta' ? 2 : 3); await say('[' + (S.d20[id] === 'volta' ? 'A volta custou 2 horas.' : 'Perdemos 3 horas.') + ' Faltam ' + horas7() + '.]', 'sis'); }
  return r; }; }

// ---------- PARTE A: a abertura ----------
async function abertura7() {
  G.humano3 = true;
  cena3(t => bgVidro17(t, 'orla'), so7([...grupo7(96), atorHum17('sael', 200, 186)])); await fadeIn(16);
  await say('* A Orla, de madrugada. Ninguém dormiu. O 31 está com o motor ligado desde que a Sentinela desceu da árvore. A Rita já arrumou as coisas de todo mundo duas vezes.');
  await say('Pela estrada, são cinco dias. Eu fiz a conta com o mapa da Neide. Cinco dias, se não chover.', 'tiago');
  await sis19('Resposta', 'Pela estrada: cento e dez horas. Eles chegam em setenta e duas.');
  await say('* Ninguém fala nada. A Lume olha para o baú. O baú olha para a estrada. E aí o baú olha para BAIXO. Para a própria sombra. Para o escuro dentro da tampa.');
  await say('Então a gente não vai pela estrada.', 'me');
  await sis19('Aviso', 'A Dobra do Vão nunca foi aberta para um volume desse tamanho. Um ônibus inteiro, quatro pessoas, uma voz. Probabilidade de sucesso: não calculável.');
  await sis19('Proposta', 'Abrir uma Dobra do tamanho do 31 e cortar caminho POR DENTRO do Vão. Cada porta que a gente atravessa economiza horas de estrada. Cada porta custa alguma coisa.');
  await sis19('Pergunta', 'Deseja executar?');
  await escolhaD20('* A Rita já está subindo no ônibus. O Tiago já está no banco do lado.', [{ curto: 'Executar.', txt: '"Executar."' }, { curto: '"Executar. Agora."', txt: '"Executar. Agora. Antes que eu pense."' }], 'n');
  await sis19('Resposta', 'Entendido. — Eu sabia que você ia dizer isso. Eu já tinha começado a calcular.');
  await fadeOut(10);
  // o Gaia e o Horácio vão na frente
  cena3(t => bgVidro17(t, 'orla'), so7([atorEu(96, 184), atorLume3(128, 180), atHor7(160, 182), atGaia7(206, 190)])); await fadeIn(12);
  await say('* Antes do ônibus, a tampa abre. De dentro dela sai o mordomo, de luvas e colete, ajeitando a gravata como quem vai servir o chá.');
  await say('Mestre. Com a sua licença. — Eu viajo de outro jeito. Eu pulo as horas que ninguém está usando. Eu chego antes.', 'amp');
  await say('E o ' + nomeGaia7() + ' voa. — O vale é dele também. Ele nasceu de lá.', 'lume');
  const fase = typeof fase18 === 'function' ? fase18() : 1;
  await say(fase >= 4 ? '* O dragão abre as asas. Elas cobrem a lua inteira. As árvores de vidro da Orla cantam com o vento que ele faz.' : fase >= 3 ? '* O dragão abre as asas, largas, cheias de veias acesas. As árvores de vidro tilintam.' : '* O dragão abre as asas, ainda novas, ainda finas. Ele bate três vezes e o chão levanta poeira.');
  await say('* O ' + nomeGaia7() + ' abaixa o pescoço. O mordomo sobe nas costas dele com toda a dignidade possível para um senhor de luvas brancas subindo num dragão.');
  await say('Segure o relógio até eu chegar.', 'me');
  await say('O relógio, a casa, o fogão e a Dona Fia, mestre. Nessa ordem. — A Dona Fia, talvez primeiro.', 'amp');
  await say('* A Lume encosta a testa no focinho do dragão. "Cuida deles." O dragão faz um barulho baixo, de chaleira, que é o jeito dele de prometer. E sobe. Em três batidas, ele é um ponto no céu. Em cinco, nada.');
  G.flags.c7Sep = true;
  await sis19('Registro', 'O ' + nomeHor7() + ' e o ' + nomeGaia7() + ' foram na frente. Até a gente chegar, você não pode chamar o ' + nomeHor7() + ' nas lutas, e o dragão não luta com a gente.');
  await fadeOut(10);
  cena3(t => bgVao7(t, true), []); await fadeIn(20);
  await say('* O baú abre a tampa. Não para engolir: para DOBRAR. O ar da Orla dobra como papel, e no meio da estrada aparece uma porta do tamanho de um ônibus, com o escuro do outro lado.');
  await say('* O Tiago engata a primeira. O 31 entra no Vão de faróis acesos, buzinando, e a porta fecha atrás.');
  await say('Eu vou contar isso para os meus netos. Eu não vou ter netos, mas eu vou contar.', 'tiago');
  await say('[Setenta e duas horas. Cada lugar no mapa custa horas. Cair numa luta custa seis. — O que sobrar, o vale ganha.]', 'sis');
  await fadeOut(12);
}

// ---------- PARTE A: os lugares ----------
async function antesEstrada7() {
  cena3(t => bgEstrada3(t, 'noite'), grupo7(96)); await fadeIn(10);
  await say('* Antes da primeira porta, um trecho de estrada de verdade. E no meio dela, uma barreira de lanças, de lanternas brancas acesas.');
  await say('Ordem do Chanceler! O ônibus do baú fica onde está até segunda ordem!', 'arauto7');
  await say('A segunda ordem sou eu.', 'rita');
  await say('[Lanceiros da Lanterna. Batem duro e caem devagar. — A Rita gosta deles. Eu não.]', 'sis');
  await fadeOut(8);
}
async function eventoPorta7() {
  cena3(t => bgVao7(t, true), []); await fadeIn(10);
  await say('* A primeira porta grande de verdade. Não é a Dobra de uma casa: é a do ônibus inteiro, sustentada, enquanto ele passa. O baú sente o peso nas dobradiças.');
  const r = await escolhaD20('* A porta range. Do outro lado, horas de estrada que ficam para trás.', [
    { curto: 'Segurar a porta', txt: 'Segurar a Dobra aberta até a última roda passar.', teste: { pericia: 'arcanismo', cd: 14, so: ['bau'] } },
    { curto: 'Empurrar o ônibus', txt: 'Todo mundo desce e empurra.', teste: { pericia: 'atletismo', cd: 13 } }], 'n');
  if (r.r && r.r.ok) { await say('* A porta aguenta. O 31 passa inteiro, e do outro lado a estrada já é outra: vocês estão três vales mais perto de casa.'); if (r.r.crit) { gastaHoras7(-2); await say('[Crítico: a porta abriu num lugar melhor. Duas horas a mais.]', 'sis'); } }
  else { gastaHoras7(4); await say('* A porta fecha cedo demais e morde o para-choque. Uma hora para desprender, três para achar outra porta.'); await say('[Quatro horas perdidas. Faltam ' + horas7() + '.]', 'sis'); }
  await fadeOut(8);
}
async function tesouroCarroca7() {
  cena3(t => bgVao7(t, false), grupo7(96)); await fadeIn(10);
  await say('* Uma carroça inteira, boiando no escuro, com a carga amarrada com corda boa. Alguém perdeu isso numa Dobra há muito tempo. Na tábua, um nome riscado e uma data que ninguém sabe ler.');
  await say('* Dentro: 2 frascos lacrados, uma tinta, uma pena de fênix meio careca e um saco de biscoito duro que a Rita come assim mesmo.');
  itens3().frasco = (itens3().frasco || 0) + 2; itens3().tinta = (itens3().tinta || 0) + 1; itens3().pluma = (itens3().pluma || 0) + 1; sfx('item');
  await say('[+2 frascos, +1 tinta, +1 pena. — E o biscoito tem duzentos anos. Rita.]', 'sis');
  await say('Duzentos anos e ainda crocante. Isso é que é biscoito.', 'rita');
  await fadeOut(8);
}
async function antesFaro7() {
  cena3(t => bgVao7(t, false), so7([...grupo7(96), { x: 200, y: 190, img: t => mastimArt7(Math.floor(t / 12), '') }, { x: 226, y: 184, img: t => cacadorArt(Math.floor(t / 20), '') }])); await fadeIn(10);
  await say('* Latidos no escuro. Cães compridos, cor de noite, saindo de portas que não estavam ali. Atrás deles, um homem de colete de couro, com uma coleira em cada mão.');
  await say('Ninguém anda no Vão sem a guilda saber, dobrador. — Faz dois anos que a gente aprendeu a farejar porta.', 'cacador');
  await say('[Mastins de Dobra. Eles PULAM por portas. — Se um deles estiver fraco, dá para engolir. Eu adoraria um cachorro.]', 'sis');
  await fadeOut(8);
}
async function noite1_7() {
  const S = rota6(ATALHO7);
  cena3(t => bgVao7(t, true), []); await fadeIn(14);
  const r = await escolhaD20('* O ' + '31' + ' para no escuro. Todo mundo está com sono. Faltam ' + horas7() + ' horas.', [
    { curto: 'Dormir (12 h)', txt: 'Dormir de verdade. Recupera 40% da vida.' }, { curto: 'Cochilar (4 h)', txt: 'Só fechar os olhos. Recupera 15%.' }], 'n');
  const curto = r.i === 1; gastaHoras7(curto ? 4 : 12);
  if (!G.flags.noite1_7) { G.flags.noite1_7 = true;
    cena3(t => bgVao7(t, true), [atorEu(118, 150), atorLume3(150, 146, 'frente')]);
    await say('* O Tiago dorme no banco do lado, a Rita no corredor, de botas. O baú sobe no teto do ônibus. A Lume vem atrás, e senta do lado. No Vão não tem céu. A única luz é ela.');
    await say('Eu nunca tive nada que fosse meu. — A lâmpada não era minha. Eu era da lâmpada.', 'lume');
    await say('E aí veio o vale. Uma janela que eu escolhi a cortina. Um rio que eu sei onde tem pedra. Uma Dona Fia que briga comigo porque eu não como direito.', 'lume');
    await say('* A chama dela fica pequena, azulada na ponta.');
    await say('Se eles queimarem o vale... — Não. Eu não vou terminar essa frase.', 'lume');
    await say('* O baú encosta a tampa no ombro dela. Ela não chora. Ela segura a alça com força, como quem segura um corrimão.');
    await say('Me promete uma coisa. Não é sobre o vale. — Promete que, o que for preciso fazer, você não vai fazer nada que te faça deixar de ser VOCÊ.', 'lume');
    const p = await escolhaD20('* No escuro, a chama dela espera.', [
      { curto: '"Prometo."', txt: '"Prometo."' },
      { curto: '"Eu sou o que guarda."', txt: '"Eu sou o que guarda. Isso não muda. — O resto pode mudar."' },
      { curto: '"Você me lembra."', txt: '"Se eu esquecer quem eu sou, você me lembra."' }], 'n');
    G.flags.c7Promessa = p.i;
    if (p.i === 0) await say('...Tá. — Eu vou cobrar. Eu sou ótima de cobrar. Pergunta para a Rita.', 'lume');
    else if (p.i === 1) await say('O resto pode mudar. — Tá bom. Mas a tampa fica. Eu gosto da tampa.', 'lume');
    else await say('* Ela ri, um riso pequeno. "Isso é jogar a responsabilidade pra mim." Depois, mais baixo: "Lembro. Todo dia, se precisar."');
    await say('[Registro: a primeira noite no Vão. Temperatura da tampa: morna. — Eu não vou comentar mais nada. Hoje não.]', 'sis');
    await fadeOut(12);
    await enquanto1_7();
    cena3(t => bgVao7(t, true), []); await fadeIn(8);
  }
  for (const m of partyPadrao3()) S.pv[m.id] = Math.min(m.mhp, (S.pv[m.id] != null ? S.pv[m.id] : m.mhp) + Math.round(m.mhp * (curto ? 0.15 : 0.4)));
  sfx('heal'); await say('[' + (curto ? 'Cochilo: 15% da vida.' : 'Descanso: 40% da vida.') + ' Faltam ' + horas7() + ' horas. Se cair mais à frente, a gente volta para cá.]', 'sis');
  await fadeOut(10);
}
async function enquanto1_7() {
  V.scene = 'card3'; await cartao3(['Enquanto isso, no vale.', '', 'Primeira noite.'], { n: 150 });
  cena3(t => bgCerco7(t, 'calmo'), so7([atGaia7(190, 182), atHor7(150, 180), atM7('zacarias', 104, 178), atM7('quirino', 66, 178, 'sentado'), atM7('fia', 30, 178)])); await fadeIn(14);
  await say('* O vale acorda com um dragão pousando na praça. As galinhas voam. O Quirino derruba o cachimbo. Das costas do dragão desce um mordomo, ajeitando as luvas.');
  await say('Bom dia. Ou boa noite. Eu sempre confundo quando viajo pelas horas dos outros. — O senhor da casa manda dizer que está chegando, e que ninguém se assuste.', 'amp');
  await say('E que vem um exército. Quinhentos. De lanterna branca. Em três noites. — Ele não mandou dizer essa parte, mas eu acho educado avisar.', 'amp');
  await say('* Silêncio na praça inteira.');
  await say('Portão de três camadas. Toras de pé, carroça deitada, saco de areia. Eu começo agora. — Severino, as cabras vão pro barracão. Josué, os barcos vão pro lado de lá do rio.', 'zacarias');
  if (M3.neide) await say('Todo mundo que não segura arma vai pra dentro do ônibus quando ele chegar. Eu faço a chamada. — Ninguém fica de fora da chamada. NINGUÉM.', 'neide');
  await say('Eu já vi um cerco. Eu tinha seis anos. — Na minha cidade, todo mundo correu pra um lado só. Aqui não. Aqui cada um vai saber o seu lugar.', 'quirino');
  await say('E quem não sabe o lugar vem falar comigo, que eu arrumo um. — Inclusive o senhor, mordomo. O senhor é bom de quê?', 'fia');
  await say('De horário, Dona Fia. Eu sou muito bom de horário.', 'amp');
  if (G.flags.c6Sael17 === 'vale') await say('* Na torre, um elfo de arco no ombro conta as lanternas no horizonte. O Sael, que veio para o vale e nunca mais voltou para a Orla. "Quinhentas. Eu contei duas vezes. Prefiro errar."');
  await fadeOut(12);
}
async function portaChave7() {
  cena3(t => { bgVao7(t, false); const x = W / 2 + 40; bx.fillStyle = '#4a3a2a'; bx.fillRect(x - 10, 132, 20, 54); bx.fillStyle = '#2a1a10'; bx.fillRect(x - 8, 134, 16, 52); bx.fillStyle = '#c8a040'; bx.fillRect(x + 3, 160, 3, 4); }, grupo7(90)); await fadeIn(10);
  await say('* No meio do escuro, uma porta. Todas as portas do Vão estão entreabertas. Esta está TRANCADA. Uma fechadura de latão, gasta, do tamanho de um dedo.');
  const temChave = !!(G.flags.rota6_vidro && (G.flags.rota6_vidro.feitos || []).includes('b2'));
  if (!temChave) { await say('[Falta a chave. — Eu tenho a impressão de que passei por uma chave sem porta em algum lugar. Na Floresta de Vidro, talvez.]', 'sis'); await say('* Vocês deixam a porta para trás. Ela fica lá, trancada, esperando alguém que tenha a chave certa.'); await fadeOut(8); return; }
  G.flags.c7Pagina = true;
  await say('[...A chave sem porta. A da fonte desafinada. — Eu disse que um dia alguém ia perguntar por ela.]', 'sis');
  sfx('door'); await say('* A chave entra. Gira. Do outro lado, um quarto pequeno, de navio: uma rede de dormir, uma mesa pregada no chão, uma luneta, e um relógio de bolso PARADO. O único lugar do mundo sem relógio andando.');
  await say('* Na mesa, presa debaixo da luneta, uma folha rasgada. A letra é a mesma da folha da Cisterna. É a página seguinte, a que tinha sido arrancada.');
  await say('[Eu leio. — "Guardei a prova onde o relógio dela não chega: aqui, onde nenhum relógio anda. Se você é a coisa que anda com portas, não abra a gaveta ainda. Só quando os SETE relógios estiverem parados ao mesmo tempo. Antes disso, ela vê. — A."]', 'sis');
  await say('Sete relógios parados. — Isso é uma charada ou uma lista de compras?', 'rita');
  await say('[As duas coisas. — A gaveta está aqui. Trancada por dentro. Eu não vou forçar. Ele pediu.]', 'sis');
  await say('* Na parede, pendurada, a luneta do Almirante. Leve, de latão, com uma âncora gravada. Vocês levam a luneta. A gaveta fica.');
  darEquip3('lunetaAlm7'); sfx('item'); await say('[GANHOU: A LUNETA DO ALMIRANTE (+2 VEL, +10 MAG, +6 RESIST).]', 'sis');
  await fadeOut(8);
}
EQ3.lunetaAlm7 = { nm: 'A Luneta do Almirante', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { spd: 2, mag: 10, mdef: 6 }, fx: [], d: 'Latão gasto, uma âncora gravada. Achada num quarto do Vão onde nenhum relógio anda. +2 VEL, +10 MAG, +6 RESIST.' };
async function antesBras7() {
  cena3(t => { bgVao7(t, false); for (let i = 0; i < 12; i++) { bx.strokeStyle = 'rgba(200,170,255,0.5)'; bx.beginPath(); bx.moveTo(i * W / 11, 40); bx.lineTo(W - i * W / 11, 196); bx.stroke(); } }, so7([...grupo7(90), { x: 206, y: 192, img: t => brasArt7(Math.floor(t / 22), '') }])); await fadeIn(10);
  await say('* No caminho, uma REDE. Fios violeta esticados de porta em porta, de cima a baixo, como teia. O 31 freia. No meio da rede, sentado numa caixa, um homem enorme come uma maçã.');
  await say('Brás Garrote. Mestre-caçador da guilda. Vinte e dois anos de cartaz. — Você é o maior cartaz que eu já vi, dobrador. Tem gente pagando o peso do ônibus em ouro.', 'bras7');
  await say('Quem paga?', 'me');
  await say('Quem paga, paga. A guilda não pergunta. — Mas paga com âmbar de verdade, cheiroso, e isso só tem num lugar.', 'bras7');
  await say('A gente não tem tempo pra isso.', 'lume');
  await say('Ninguém tem, moça. Por isso eu cobro por hora. — Rede de dobra: aqui dentro, quem eu pego, não dobra.', 'bras7');
  await sis19('Habilidade Avaliar', 'Brás Garrote. Puxa com o gancho, PRENDE com a Rede Grande (golpe preparado, área). Fraco a perfuração. Rende quando sangrar dois terços. — Proposta: não fiquem em fila.');
  await fadeOut(8);
}
async function depoisBras7() {
  G.flags.c7Bras = true;
  cena3(t => bgVao7(t, false), so7([...grupo7(90), { x: 206, y: 196, img: () => brasArt7(0, 'hit') }])); await fadeIn(10);
  await say('* O Brás cai sentado na caixa. A maçã rola. A rede afrouxa, fio por fio.');
  await say('Hm. — Vinte e dois anos. Primeira vez que eu perco por falta de tempo.', 'bras7');
  await say('Falta de tempo?', 'rita');
  await say('O meu contrato acaba na terceira noite. Depois disso, o vale é problema do exército. — Eu só tinha que segurar vocês até lá.', 'bras7');
  await say('* Ele tira a rede do ombro e joga no colo do baú.');
  await say('Leva. Uma rede que não segurou não me serve. — E dobrador: se um dia a guilda tiver que escolher entre o cartaz e você, eu sei para que lado eu corro.', 'bras7');
  darEquip3('redeDobra7'); sfx('item'); await say('[GANHOU: REDE DE DOBRA (+1 VEL, +8 DEF, +8 RESIST).]', 'sis');
  await fadeOut(8);
}
async function noite2_7() {
  const S = rota6(ATALHO7);
  cena3(t => bgVao7(t, true), []); await fadeIn(14);
  const r = await escolhaD20('* A segunda noite. A saída do Vão está perto: dá para sentir o vento de fora pelas frestas. Faltam ' + horas7() + ' horas.', [
    { curto: 'Dormir (12 h)', txt: 'Dormir de verdade. Recupera 40% da vida.' }, { curto: 'Cochilar (4 h)', txt: 'Só fechar os olhos. Recupera 15%.' }], 'n');
  const curto = r.i === 1; gastaHoras7(curto ? 4 : 12);
  if (!G.flags.noite2_7) { G.flags.noite2_7 = true;
    cena3(t => bgVao7(t, true), [atorEu(110, 150), atorLume3(146, 146, 'frente')]);
    await say('* De novo o teto do ônibus. De novo o escuro. A Lume está de pé, e não para quieta. Anda de uma ponta à outra, e volta.');
    await say('Eu não consigo ficar parada. Se eu ficar parada, eu penso.', 'lume');
    if (G.flags.coreto19) { await say('* E aí ela começa a cantarolar. A valsa do coreto. A do Seu Valdir e da Dona Marlene. Baixinho, desafinando de propósito no mesmo lugar onde a Dona Marlene desafina.'); await say('A gente não dançou no baile. Toda tarde tem baile e a gente nunca dançou. — Levanta.', 'lume'); }
    else { await say('* E aí ela começa a cantarolar uma música sem letra. Uma que ela inventou dentro da lâmpada, de tanto tempo sem ninguém.'); await say('Eu nunca dancei com ninguém. — Levanta.', 'lume'); }
    await say('Eu sou um baú.', 'me');
    await say('Você é um baú que dança. A partir de agora. — Levanta.', 'lume');
    await say('* O baú dança mal. Muito mal. Ele pisa nos pés dela três vezes e uma vez quase cai do ônibus. Ela finge que não percebe. No escuro do Vão, as portas soltas viram para olhar, como gente na beira de um salão.');
    await say('* Na terceira volta, ela para, com a testa encostada na tampa.');
    await say('Quando acabar, a gente dança no coreto. Na frente de todo mundo. Com a Rita olhando feio.', 'lume');
    await say('[Registro: dois pés pisados, um quase-acidente, nenhuma reclamação. — Eu marquei o compasso para vocês. Vocês não perceberam. Tudo bem.]', 'sis');
    await fadeOut(12);
    await enquanto2_7();
    cena3(t => bgVao7(t, true), []); await fadeIn(8);
  }
  for (const m of partyPadrao3()) S.pv[m.id] = Math.min(m.mhp, (S.pv[m.id] != null ? S.pv[m.id] : m.mhp) + Math.round(m.mhp * (curto ? 0.15 : 0.4)));
  sfx('heal'); await say('[' + (curto ? 'Cochilo: 15% da vida.' : 'Descanso: 40% da vida.') + ' Faltam ' + horas7() + ' horas.]', 'sis');
  await fadeOut(10);
}
async function enquanto2_7() {
  V.scene = 'card3'; await cartao3(['Enquanto isso, no vale.', '', 'Segunda noite.'], { n: 150 });
  cena3(t => bgCerco7(t, 'antes'), so7([atM7('osvaldo', 60, 178), atM7('juvenal', 100, 178), atM7('lurdinha', 134, 180), atM7('zacarias', 168, 178), atHor7(206, 180)])); await fadeIn(14);
  await say('* No morro do outro lado do rio, as lanternas brancas acendem. Uma. Dez. Cem. Uma fileira que vai até onde a vista não alcança, e nenhuma tremula.');
  await say('* E às seis da tarde, como toda tarde, o Seu Osvaldo sai de casa com a vara de acender.');
  await say('Seu Osvaldo! Apaga isso! Eles vão ver a gente!', 'juvenal');
  await say('Eles já viram, Juvenal. Eles sabem onde a gente mora. — Lampião não se esconde. Lampião é pra dizer: tem gente aqui.', 'osvaldo');
  await say('* Um por um, os lampiões do vale acendem. Do outro lado do rio, as lanternas brancas olham. Aqui, as amarelas olham de volta.');
  await say('* O Juvenal fica parado um tempo. Depois pega a lata de tinta e vai até o portão novo do Zacarias. E escreve, em letra grande, torta, com o sete virado do avesso: "ESTE VALE TEM DONO".');
  await say('Mestre Zacarias. Eu quero uma espada de verdade.', 'lurdinha');
  await say('Não. — Toma. Um escudo. Escudo é pra quem protege. Espada é pra quem ataca. Você é de proteger.', 'zacarias');
  await say('* A Lurdinha olha o escudo de tampa de barril, com uma alça de couro. Pinta um baú nele com o dedo, na tinta do Juvenal. E dorme abraçada com ele.');
  await say('* Na praça, o mordomo dá corda no relógio. Devagar. Como se fosse a coisa mais importante do mundo. Talvez seja.');
  await fadeOut(12);
}
async function antesPonte7() {
  cena3(t => bgEstrada3(t, 'noite'), grupo7(96)); await fadeIn(10);
  await say('* O Vão abre numa ponte de pedra. Do outro lado, a estrada do vale. Na ponte, soldados de lanterna branca, e um homem de manto cinza-claro, segurando uma gaiola de luz que não tremula.');
  await say('[Um ACENDEDOR da Coroa. Mago. Brasa e Luz. A Lanterna Branca dele é um golpe preparado que deixa o chão PEGANDO FOGO. — Quebre o escudo dele antes que feche.]', 'sis');
  await fadeOut(8);
}
async function cavaleiro7() {
  cena3(t => bgEstrada3(t, 'noite'), so7([...grupo7(90), atP7(RECRUTA7, 200, 184)])); await fadeIn(10);
  await say('* Um cavalo, vindo a galope, de lanterna apagada. Em cima, um rapaz de farda azul, novinho, que freia tão em cima do ônibus que quase cai.');
  if (G.flags.c6Candida17 === 'recado') {
    await say('Recruta Elias! Mensageiro da Chancelaria! — Eu não sou mensageiro. Eu sou da cozinha. Mas a Mestra-Escriba disse que era urgente e que ninguém ia desconfiar de um ajudante de cozinha.', 'recruta7');
    await say('* Ele entrega uma folha dobrada em quatro, com um carimbo só.');
    await say('[Eu leio. — "Item 1: a estrada da ponte tem só uma retaguarda. Item 2: o Marechal Brasão não gosta do que assinou. Item 3: eu também não. Recado recebido. Em uma via só. — C. V."]', 'sis');
    await say('A Cândida. — Ela mandou um RECADO de volta.', 'lume');
    await say('E um atalho. — A estrada de baixo, pela vereda do moinho velho. A retaguarda não vigia ela. Ela disse que vocês iam entender.', 'recruta7');
    gastaHoras7(-3); G.flags.c7Candida = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); sfx('item');
    await say('[+3 horas pelo atalho do moinho e +1 Inspiração. — Faltam ' + horas7() + '.]', 'sis');
    await say('Eu posso ir com vocês? Eu sei fazer sopa pra muita gente.', 'recruta7');
    await say('Vai pra casa, Elias. — E se perguntarem, você nunca viu um ônibus.', 'rita');
  } else {
    await say('Ordens! Ordens do Chanceler para o Marechal! Saiam da frente!', 'recruta7');
    const r = await escolhaD20('* O rapaz aperta uma bolsa de couro contra o peito. Ordens.', [
      { curto: 'Ler as ordens', txt: '"Deixa eu ver isso. Só ver."', teste: { pericia: 'persuasao', cd: 13 } },
      { curto: 'Deixar passar', txt: '(Sair da frente.)' }], 'n');
    if (r.r && r.r.ok) {
      await say('* Ele hesita, olha a tampa, olha os dentes, e entrega. A moça lê por cima do seu ombro.');
      await say('[" Trazer o Guardado e o dragão. O resto, inventariar. Assinado: Ilídio Vaz, Chanceler, pela Lanterna." — O RESTO. Eles chamam o vale de resto.]', 'sis');
      G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); await say('[+1 Inspiração. Eu fiquei com raiva. Raiva dá foco.]', 'sis');
    } else await say('* O cavalo passa. A lanterna apagada do rapaz balança. Ninguém fala por um tempo.');
  }
  await fadeOut(8);
}
async function antesRetaguarda7() {
  cena3(t => bgCerco7(t, 'antes'), grupo7(96)); await fadeIn(10);
  await say('* Do alto da estrada, pela primeira vez, o vale. A bandeira de baú no portão. Os lampiões amarelos do Osvaldo acesos. E, no morro do outro lado do rio, quinhentas lanternas brancas.');
  await say('* Entre o ônibus e o vale, a última linha: a retaguarda, de lanças viradas para o lado errado. Para vocês.');
  await say('É a terceira noite. — Eu estou vendo o relógio da praça daqui. Ele está andando. O ' + nomeHor7() + ' está dando corda nele.', 'lume');
  await say('[Última luta antes de casa. — Depois desta, eu não vou mais contar horas. Vou contar gente.]', 'sis');
  await fadeOut(8);
}

// ---------- PARTE B: O CERCO ----------
const folga7 = () => { const h = G.flags.c7Folga != null ? G.flags.c7Folga : 12; return h >= 16 ? 'cedo' : h >= 8 ? 'justo' : 'tarde'; };
async function cerco7() {
  const F = G.flags; F.c7S = F.c7S || 0;
  if (F.c7S < 1) { await noiteTres7(); F.c7S = 1; salvar3(); }
  if (F.c7S < 2) { await lutaPortao7(); F.c7S = 2; salvar3(); }
  if (F.c7S < 3) { await chegada31_7(); F.c7S = 3; salvar3(); }
  if (F.c7S < 4) { await lutaPraca7(); F.c7S = 4; salvar3(); }
  if (F.c7S < 5) { await lutaCinza7(); F.c7S = 5; salvar3(); }
  if (F.c7S < 6) { await custo7(); F.c7S = 6; salvar3(); }
  if (F.c7S < 7) { await alvorada7(); F.c7S = 7; salvar3(); }
}
async function noiteTres7() {
  G.humano3 = false;
  cena3(t => bgCerco7(t, 'antes'), so7([atHor7(70, 180), atGaia7(116, 186), atM7('zacarias', 30, 178), atP7(ARAUTO7, 196, 182), atCinza7(226, 182)])); await fadeIn(18);
  await say('* A terceira noite. Às seis, o Seu Osvaldo acendeu os lampiões. Às nove, as lanternas brancas desceram o morro. À meia-noite, elas estão do outro lado do portão.');
  await say('* Um homem de farda azul desenrola um papel comprido. A voz dele treme um pouco no começo e depois não treme mais, como quem decorou.');
  await say('Por ordem do Excelentíssimo Chanceler Ilídio Vaz, pela Lanterna! — Este vale sem lei esconde um GUARDADO, proibido pelo Juramento antigo, e um DRAGÃO ROUBADO do Ninho do Norte!', 'arauto7');
  await say('Os moradores que se entregarem serão realocados. Os bens serão inventariados. O dono do vale será... — será...', 'arauto7');
  await say('* Ele procura a palavra no papel. Não acha.');
  await say('O dono da casa não está. — Deixe recado. Eu anoto.', 'amp');
  await say('* O dragão levanta a cabeça atrás do mordomo, devagar, até ficar mais alto que o portão. Ele não ruge. Ele só respira, e o ar em volta fica quente como forno.');
  await say('* E ao lado do arauto, sem ter chegado, sem passo, sem pegada, tem alguém. Capa cinza que não reflete os lampiões. Máscara lisa.');
  await say('Boa noite. — Eu vim buscar o lote. De novo.', 'cinza');
  if (typeof temInv6 === 'function' && temInv6('buzina')) await say('* Na torre, o Osvaldo e a Rita tinham deixado a TROMPA DO VALE pronta. O Osvaldo sopra. O vale inteiro acorda de uma vez: galinhas, cabras, crianças, o rio. Todo mundo sabe o seu lugar.');
  else await say('* Na torre, o Vô Quirino bate numa panela com uma colher de pau. É o alarme mais feio do mundo. Funciona: o vale inteiro acorda e cada um corre para o seu lugar.');
  await say('* As capas cinzas jogam fogo na paliçada. As lanças avançam. O Zacarias encosta o ombro no portão de três camadas.');
  await say('Ninguém passa do meu portão! Eu levei uma SEMANA pra fazer esse portão!', 'zacarias');
  await say('[...Eu consigo sentir o vale daqui. Estamos chegando. — Aguentem. Só mais um pouco. Aguentem.]', 'sis');
  await fadeOut(14);
}
async function lutaPortao7() {
  const f = folga7(), fil = filhote3();
  await say('[O VALE SEGURA SOZINHO: o ' + nomeGaia7() + ', o ' + nomeHor7() + (G.flags.c6Sael17 === 'vale' ? ', o Sael' : '') + ', o Zacarias e a Lurdinha. Aguentem ' + (f === 'cedo' ? 4 : f === 'tarde' ? 6 : 5) + ' rodadas. Os moradores agem sozinhos: protejam eles.]', 'sis');
  await lutaVila3({ inimigos: ['lanceiro7', 'lanceiro7', 'batedor17', 'besteiro7', 'acendedor7'], seed: 7101, bioma: 'clareira', cerco7: true, hora: 0, obrigatoria: true, sobreviver: f === 'cedo' ? 4 : f === 'tarde' ? 6 : 5, tensao: 20,
    party: fil ? [fil] : [], bgPerda: t => bgCerco7(t, 'fogo'), c7: { horacio: true, sael: true, moradores: ['zacarias', 'lurdinha'], ondas: [['lanceiro7', 'vigia7', 'acendedor7', 'batedor17']], reforco: ['lanceiro7', 'besteiro7'], relogio: false } });
}
async function chegada31_7() {
  G.flags.c7Sep = false;
  cena3(t => bgCerco7(t, 'fogo'), so7([atHor7(70, 180), atGaia7(116, 186), atM7('zacarias', 34, 178), atM7('lurdinha', 150, 182)])); await fadeIn(12);
  await say('* O portão de três camadas está na última. O mordomo tem um rasgo no colete. O dragão sangra de um lado. O Zacarias não sente mais o ombro. A Lurdinha segura o escudo de tampa de barril com as duas mãos e chora sem parar de segurar.');
  await say('* E no fim da estrada, atrás das lanternas brancas, o ar DOBRA.');
  sfx('door'); shake(8);
  cena3(t => { bgCerco7(t, 'fogo'); const c = onibusArt5(true, 0), x = Math.round(Math.min(W / 2 - 72, -150 + t * 3)); bx.drawImage(c, x, 200 - c.height); luz3(x + 140, 188, 90, '#fff8d0', 0.5); }, []);
  await say('* Uma porta do tamanho de um ônibus se abre no meio da estrada. E de dentro dela, de faróis acesos, BUZINANDO, sai o 31.');
  await say('* Os faróis batem nas máscaras das capas cinzas e elas viram o rosto. As lanternas brancas, pela primeira vez, parecem pequenas. O ônibus passa por cima de duas barricadas e de um carrinho de mão da Coroa e para atravessado na frente do portão.');
  await say('CHEGOU! O BAÚ CHEGOU! — EU DISSE! EU DISSE QUE ELE VINHA!', 'lurdinha');
  cena3(t => bgCerco7(t, 'fogo'), so7([...grupo7(110), atHor7(176, 180), atGaia7(214, 188)])); await fadeIn(6);
  const f = folga7();
  await say(f === 'cedo' ? '* Vocês chegaram com o portão ainda de pé. O vale aguentou, e ainda tem fôlego.' : f === 'tarde' ? '* Vocês chegaram tarde. Duas casas queimam. O portão é um monte de tábuas. Mas todo mundo, TODO MUNDO, ainda está vivo.' : '* Vocês chegaram no limite. A paliçada queima de um lado. Mas o portão aguentou até agora.');
  await say('Mestre. — Bem na hora. Eu nunca duvidei. Eu verifiquei o relógio umas quarenta vezes, mas nunca duvidei.', 'amp');
  await say('* A Lume desce do ônibus. A chama dela está BRANCA. Ela olha para as casas queimando, para a Lurdinha chorando, para o portão. E não diz nada. A Rita gira a lança. O Tiago fica no banco do lado, com a mão na buzina.');
  if (M3.neide) await say('TODO MUNDO PRO ÔNIBUS! Em fila! — Cotinha, Dita, Marieta, as crianças na frente! Eu faço a chamada lá dentro!', 'neide');
  await say('* Os moradores correm para dentro do 31. A Dona Fia não vai: senta no degrau da porta com o pilão. O Josué também não: está com a rede de pesca no ombro. O Seu Osvaldo segura o lampião bem alto.');
  await say('Eu fico. Alguém tem que iluminar.', 'osvaldo');
  await sis19('Aviso', 'Inimigos na praça: muitos. Em ONDAS. — O 31 pode avançar uma vez por luta: técnica "O 31 Avança". Os faróis já estão cegando a primeira linha.');
  await fadeOut(10);
}
async function lutaPraca7() {
  const f = folga7(), W1 = ['lanceiro7', 'lanceiro7', 'acendedor7', 'batedor17', 'besteiro7'], W2 = ['vigia7', 'besteiro7', 'acendedor7', 'cantora17', 'lanceiro7'], W3 = ['lanceiro7', 'lanceiro7', 'escriba17', 'vigia7', 'acendedor7'];
  await lutaVila3({ inimigos: W1, seed: 7102, bioma: 'clareira', cerco7: true, hora: 1 * 60, obrigatoria: true, tensao: 25, bgPerda: t => bgCerco7(t, 'fogo'),
    c7: { horacio: true, sael: true, bus: true, moradores: ['fia', 'josue', 'osvaldo'], ondas: f === 'tarde' ? [W2, W3, ['lanceiro7', 'acendedor7', 'vigia7']] : f === 'cedo' ? [W2] : [W2, W3] } });
}
async function lutaCinza7() {
  cena3(t => bgCerco7(t, 'fogo'), so7([...grupo7(96), atHor7(150, 180), atCinza7(212, 182)])); await fadeIn(12);
  await say('* A praça é de vocês. As lanternas brancas recuam até a ponte. Fica só UM. Andando pelo meio do fogo sem se queimar, sem pressa, sem pegada.');
  await say('Eu não perco, dobrador. Você sabe. A gente já fez isso. — Pode bater. Eu adio.', 'cinza');
  await say('* O mordomo dá um passo à frente. Tira o relógio do bolso do colete. Abre a tampinha.');
  await say('O senhor adia há quanto tempo?', 'amp');
  await say('...Desde sempre.', 'cinza');
  await say('Então a conta está grande. — Eu trabalho com horas, meu senhor. Toda hora adiada chega. Toda. Eu nunca vi uma que não chegasse.', 'amp');
  await say('* Pela primeira vez, o Cinza não responde.');
  await sis19('Habilidade Avaliar', 'O Cinza. Não leva dano: ADIA. Cada golpe vira dívida. — Mas o relógio da praça bate a cada 3 rodadas, e o ' + nomeHor7() + ' pode COBRAR A HORA antes, com juros. Proposta: bater muito. Cobrar tudo de uma vez.');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['cinza7', 'vigia7', 'vigia7', 'vigia7'], seed: 7103, bioma: 'clareira', cerco7: true, hora: 2 * 60, obrigatoria: true, tensao: 25, bgPerda: t => bgCerco7(t, 'fogo'), c7: { horacio: true, sael: true, cinza: true, bus: false } });
  cena3(t => bgCerco7(t, 'fogo'), so7([...grupo7(96), atHor7(150, 180), atCinza7(212, 182)])); await fadeIn(10);
  await say('* O Cinza fica de pé. A máscara lisa tem uma rachadura, do alto até embaixo. Ele leva a mão até ela, devagar, como quem não sabe o que é uma rachadura.');
  await say('...Isso é... perder?', 'cinza');
  await say('É. Dói um pouco no começo. Depois você acostuma. — Eu perdi a minha primeira luta com oito anos. Pra minha mãe.', 'rita');
  await say('* A máscara cai em duas metades. Atrás dela não tem rosto. Tem cinza, só cinza, que o vento do incêndio começa a levar, fino, como quem sopra uma vela que já estava apagada há muito tempo.');
  await say('A luz vai acender outro. — Ela sempre acende outro.', 'cinza');
  await say('* E ele não está mais lá. Ficou a máscara partida no chão. O baú engole as duas metades. Elas não têm gosto de nada.');
  darEquip3('mascaraCinza7'); sfx('item'); await say('[GANHOU: MÁSCARA RACHADA (+90 PV, +6 DEF, +12 RESIST). — Pela primeira vez, ele perdeu. Eu registrei a data. Eu registrei a HORA.]', 'sis');
  G.flags.c7Cinza = true; await fadeOut(10);
}
async function custo7() {
  cena3(t => bgCerco7(t, 'fogo'), so7([...grupo7(96), atM7('fia', 160, 178), atM7('juvenal', 190, 178), atM7('quirino', 222, 190, 'sentado')])); await fadeIn(14);
  await say('* E aí, quando tudo parecia acabado, a última Lanterna Branca, de um Acendedor que fugia pela ponte, cai em cima da casa cinco. A casa do Zacarias. A casa do Vô Quirino.');
  await say('* O Juvenal entra no fogo antes de qualquer um. Sai com o Tonico debaixo de um braço e a Lurdinha debaixo do outro. A mão direita dele está preta de queimadura. Ele não solta as crianças.');
  await say('* O Vô Quirino sai por último. Andando. Devagar, de bengala, como sempre. Ele tinha ficado lá dentro segurando a porta do quarto das crianças com as costas. Ele senta no banco da praça. Sorri. E deita.');
  await say('Quirino. — Quirino, olha pra mim.', 'fia');
  await say('* A Dona Fia põe a mão no peito dele. Espera. Põe a orelha. Espera mais.');
  await say('* Ela não diz nada. Ela tira o xale e cobre os pés dele, porque ele sempre reclamava de pé frio.');
  await say('* A Lume cai de joelhos. A chama dela apaga até virar brasa. A Rita fica de costas para todo mundo, e os ombros dela tremem. O Tiago desliga o motor do 31. No silêncio, o único barulho é o relógio da praça.');
  await fadeOut(16);
  cena3(t => { bgCerco7(t, 'fogo'); bx.fillStyle = 'rgba(232,192,112,0.12)'; bx.fillRect(0, 0, W, H); }, so7([atorEu(96, 184), atorLume3(128, 182), atHor7(170, 180), atM7('quirino', 214, 190, 'sentado')])); await fadeIn(14);
  await say('* O mordomo para na frente do baú. Ele não está de luvas. É a primeira vez que alguém vê as mãos dele: são de areia, escorrendo devagar entre os dedos.');
  await say('Mestre. — Eu posso voltar uns minutos. Só os dele. Só o bastante para ele sair da casa um pouco antes.', 'amp');
  await say('Mas o tempo cobra. Ele sempre cobra. Eu fui feito para lembrar disso.', 'amp');
  await say('[...Ele tem razão. Voltar o tempo de alguém precisa de um pagamento que o tempo aceite. Areia de verdade. Ou uma coisa que nunca mais vai voltar.]', 'sis');
  await say('[Eu posso dar uma das lembranças que eu guardo. Mas essa iria embora de verdade. Do tempo não se guarda nada.]', 'sis');
  const r = await escolhaD20('* O relógio da praça faz tic. Tac.', [
    { curto: 'A areia do ' + nomeHor7() + '', txt: '"' + nomeHor7() + '. Use a sua areia." (Ele fica mais fraco para sempre.)' },
    { curto: 'Uma lembrança minha', txt: '"Pague com uma lembrança minha." (Uma lembrança do baú vai embora para sempre.)' }], 'n');
  if (r.i === 0) {
    G.flags.c7Preco = 'areia';
    await say('Com prazer, mestre. — É a coisa mais útil que eu fiz em trezentos anos.', 'amp');
    sfx('rune'); await say('* O mordomo abre as mãos. A areia que escorria entre os dedos para de cair. Sobe. Sobe como fumaça dourada, e entra no relógio da praça, que anda para TRÁS. Um minuto. Dois. Cinco.');
    await say('* No vidro de cima da ampulheta, dentro do peito dele, a areia baixa um dedo. E não volta mais.');
    await sis19('Registro', nomeHor7() + ' pagou com areia. Ele vai ficar um pouco mais fraco para sempre. Ele disse que não se importa. Eu acredito nele.');
  } else {
    G.flags.c7Preco = 'lembranca';
    await sis19('Procedimento', 'Selecionando lembrança. — A primeira noite no vale. O dia em que ele ainda não tinha nome, nem casa, nem fogueira. Só um baú, uma chama e um rio.');
    await say('[...Eu escolhi essa porque ela é sua, desta vida. As da Terra eu ainda estou guardando para você. — Me desculpa. Executando.]', 'sis');
    sfx('rune'); await say('* Uma luzinha âmbar sai da fechadura do baú, do tamanho de um vaga-lume. Ela sobe até o relógio da praça, entra no vidro, e o relógio anda para TRÁS. Um minuto. Dois. Cinco.');
    await say('* E a primeira noite no vale vai junto. O baú procura por ela e não acha. Tem um buraco do tamanho de uma noite, morno, onde ela estava.');
  }
  G.flags.c7Quirino = 'vivo';
  cena3(t => bgCerco7(t, 'fogo'), so7([...grupo7(96), atM7('fia', 160, 178), atM7('quirino', 196, 178), atM7('juvenal', 226, 178)])); await fadeIn(10);
  await say('* E o Vô Quirino sai da casa cinco um pouco antes. De bengala, devagar, tossindo, com o chapéu de palha chamuscado. Ele olha para a Dona Fia. Para o xale dela no braço. Para a cara de todo mundo.');
  await say('Que cara é essa, gente? Parece que alguém morreu.', 'quirino');
  await say('* A Dona Fia dá um tapa no braço dele. Depois outro. Depois abraça.');
  await say('A história acabou bem. — Por enquanto.', 'quirino');
  await say('* A mão do Juvenal, essa não volta. Está enfaixada até o cotovelo. Ele olha para ela e dá de ombros. "Eu pinto com a esquerda. O sete vai ficar mais torto." Ninguém nunca vai saber se ficou pior. Todo mundo vai jurar que ficou melhor.');
  await fadeOut(14);
}
async function alvorada7() {
  cena3(t => bgCerco7(t, 'alvorada'), so7([...grupo7(96), atHor7(160, 180), atGaia7(206, 188)])); await fadeIn(16);
  await say('* Amanhece. A fumaça sobe reta, que não tem vento. Ninguém dormiu. Do outro lado do rio, no morro, as lanternas brancas continuam acesas, mesmo de dia. Quatrocentas e tantas. Montando acampamento na ponte de pedra.');
  await say('* Lá de cima vem um toque de corneta. E uma voz, amplificada por alguma página de escriba, grande, educada, cansada.');
  await say('Ao vale. — Aqui fala o Marechal Aurélio Brasão, pela Lanterna. Recolham os seus feridos. Eu recolho os meus. — Ao pôr do sol, de novo.', 'marechal7');
  await say('* O vale inteiro olha para o baú.');
  await say('Eu vou até eles.', 'me');
  await say('A gente vai.', 'lume');
  await say('Eu vou. — Eu dirijo. — A gente VAI.', 'rita');
  await say('Eu dirijo. Do banco do lado.', 'tiago');
  if (G.flags.c7Preco === 'lembranca') {
    await say('* Antes de sair, a Lume puxa o baú para o lado do coreto, longe de todo mundo. Ela segura a tampa com as duas mãos.');
    await say('A primeira noite. A que foi embora. — Eu vou te contar. Eu lembro por você. Eu disse que lembrava.', 'lume');
    await say('Era frio. Não tinha casa nenhuma. Você fez uma fogueira com a tampa, sei lá como. E eu disse "aqui tem um rio bonito". E você disse "então aqui é casa".', 'lume');
    await say('* O baú ouve tudo. A lembrança não volta. Mas o buraco morno, onde ela estava, fica com a voz dela dentro.');
    await say('...Agora você tem ela de novo. Do meu jeito. — O meu jeito é melhor. Eu enfeitei um pouco.', 'lume');
  } else {
    await say('* Antes de sair, a Lume puxa o baú para o lado do coreto, longe de todo mundo. Ela segura a tampa com as duas mãos e encosta a testa nela.');
    await say('Eu achei que ia perder. Ontem. Eu achei que ia perder TUDO, de uma vez. — Eu não quero achar isso nunca mais.', 'lume');
    await say('* Ela fica assim até a chama dela voltar a ser laranja.');
  }
  await say('Vai lá e faz o que tiver que fazer. — Mas volta sendo você. Você prometeu.', 'lume');
  await sis19('Pergunta', 'Destino: o acampamento das lanternas, na ponte de pedra. Quatrocentas e oitenta e sete pessoas. — O que você pretende fazer com elas?');
  await say('Guardar.', 'me');
  await sis19('Resposta', '...Entendido. Eu vou começar a arrumar espaço.');
  await fadeOut(16);
}

// ---------- PARTE C: A RESPOSTA ----------
const ACAMP7 = { key: 'acamp7', titulo: 'O ACAMPAMENTO DAS LANTERNAS', bg: bgAtalhoRota7, inicio: 'S', fim: 'F', arena: { bioma: 'estrada', acamp7: true, hora: 4 * 60 },
  recuo: '[Recuamos até a última fogueira. Eles não perseguem: eles esperam. Vida pela metade.]',
  nos: {
    S: { tipo: 'inicio', x: 0.06, y: 0.50, liga: ['a1', 'a2'] },
    a1: { tipo: 'luta', nm: 'Os postos de vigia', x: 0.20, y: 0.30, liga: ['b1'], d: 'Besteiros nos postos de madeira. Eles veem o ônibus de longe.', luta: { inimigos: ['lanceiro7', 'lanceiro7', 'besteiro7', 'besteiro7', 'acendedor7'], tensao: 12 } },
    a2: { tipo: 'evento', nm: 'As tendas dos feridos', x: 0.20, y: 0.74, liga: ['b1', 'b2'], d: 'Uma tenda grande com uma cruz pintada. Gemidos lá dentro.', run: () => tendaFeridos7() },
    b1: { tipo: 'luta', nm: 'A linha de escudos', x: 0.38, y: 0.40, liga: ['c1'], d: 'Três lanceiros ombro a ombro e uma cantora atrás deles.', luta: { inimigos: ['lanceiro7', 'lanceiro7', 'lanceiro7', 'cantora17', 'besteiro7'], tensao: 12 } },
    b2: { tipo: 'evento', nm: 'O recruta da cozinha', x: 0.38, y: 0.82, liga: ['c1'], d: 'Um rapaz de farda descasca batatas sozinho atrás de uma carroça.', run: () => recruta7() },
    c1: { tipo: 'descanso', nm: 'A última fogueira', x: 0.54, y: 0.58, liga: ['d1'], d: 'Uma fogueira apagada às pressas. Dá para respirar aqui.', run: () => fogueira7() },
    d1: { tipo: 'elite', nm: 'Os Acendedores', x: 0.70, y: 0.34, liga: ['G'], d: 'ELITE: a tenda dos magos. Gaiolas de luz que não tremulam.', luta: { inimigos: ['acendedor7', 'acendedor7', 'escriba17', 'cantora17', 'lanceiro7', 'vigia7'], tensao: 15 } },
    G: { tipo: 'chefe', nm: 'A tenda do Marechal', x: 0.88, y: 0.56, liga: ['F'], d: 'CHEFE.', antes: () => antesMarechal7(), luta: { inimigos: ['marechal7', 'estandarte7', 'lanceiro7', 'lanceiro7', 'acendedor7'], tensao: 20, rende: { marechal7: 0.3 } }, depois: () => { G.flags.c7Marechal = true; } },
    F: { tipo: 'fim', x: 0.97, y: 0.9, liga: [] }
  } };
TRECHO7.acamp7 = { st: () => rota6(ACAMP7), nos: { b1: 'lanternas7', d1: 'lanternas7' } };
async function tendaFeridos7() {
  cena3(t => bgAcamp7(t), grupo7(96)); await fadeIn(10);
  await say('* Dentro da tenda, soldados de farda azul deitados em palha. Os que a Lurdinha acertou com a espada de pau. Os que o ônibus derrubou. Os que o dragão assustou tanto que caíram do barranco.');
  await say('* Um deles abre o olho, vê o baú, e tenta se arrastar para trás. Não consegue. Ele tem a idade do Tiago.');
  const r = await escolhaD20('* No canto, um curandeiro da Coroa, sozinho, sem frasco nenhum.', [
    { curto: 'Dar 2 frascos', txt: 'Deixar dois frascos de âmbar com o curandeiro.' }, { curto: 'Seguir em frente', txt: '(Sair da tenda.)' }], 'n');
  if (r.i === 0 && (itens3().frasco || 0) >= 2) { itens3().frasco -= 2; G.flags.c7Feridos = true; mudaRel6({ auren: 1 });
    await say('* O curandeiro olha para os frascos como quem olha para uma armadilha. Depois para a Lume. Depois aceita.');
    await say('A Dona Fia ia fazer a mesma coisa. Ela ia brigar comigo se eu não fizesse. — Ela briga até de longe.', 'lume');
    await say('[Registro: dois frascos a menos. — Eu não vou dizer que foi um erro tático. Eu ia dizer. Desisti.]', 'sis'); }
  else if (r.i === 0) await say('* Vocês não têm dois frascos sobrando. A Lume deixa o xale dela em cima do soldado mais novo, e saem.');
  else await say('* Vocês saem. O soldado mais novo fica olhando a tampa até ela sumir.');
  await fadeOut(8);
}
async function recruta7() {
  cena3(t => bgAcamp7(t), so7([...grupo7(90), atP7(RECRUTA7, 200, 184, 'sentado')])); await fadeIn(10);
  if (G.flags.c7Candida) await say('Vocês! — Eu falei que era da cozinha. Eu VOLTEI pra cozinha. Ninguém nem percebeu que eu saí.', 'recruta7');
  else await say('* Um rapaz de farda azul descasca batatas atrás de uma carroça. Ele vê o baú e a faca cai da mão dele.');
  await say('Eu comi pão de baú em Auren. Com dentinho. Toda semana. — Eu não quero brigar com o baú do pão.', 'recruta7');
  await say('* Ele aponta com o queixo para o meio do acampamento, onde um mastro alto segura uma bandeira azul e uma lanterna branca.');
  await say('O Estandarte. Enquanto a lanterna dele brilha, ninguém aqui consegue ter medo. É estranho. A gente FICA com medo, mas o medo não chega até a mão. — Se ela apagar...', 'recruta7');
  await say('Se ela apagar, vocês viram gente de novo.', 'rita');
  G.flags.c7Elias = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); sfx('item');
  await say('[+1 Inspiração. O ESTANDARTE: derrubar a lanterna primeiro. Ele é fraco a mordida e a Vão. — Obrigada, Elias.]', 'sis');
  await fadeOut(8);
}
async function fogueira7() {
  cena3(t => { bgAcamp7(t); luz3(W / 2, 186, 60, '#ff9040', 0.3); }, grupo7(110)); await fadeIn(12);
  if (!G.flags.fogueira7) { G.flags.fogueira7 = true;
    await say('* Uma fogueira que os soldados apagaram às pressas. A Lume acende de novo com um dedo. Ninguém comenta que é uma má ideia acender fogueira no meio do acampamento inimigo.');
    await say('* A Rita senta do lado do Tiago. Fica um tempo quieta. Depois, sem olhar para ele, encosta a cabeça no ombro dele.');
    await say('Se você contar isso pra alguém, eu te jogo do ônibus.', 'rita');
    await say('Eu não vou contar. — Eu vou entalhar. Um chaveirinho. De nós dois.', 'tiago');
    await say('...Faz a minha lança direito dessa vez.', 'rita');
    await say('* A Lume olha para os dois, depois para o baú, e sorri pela primeira vez desde a casa cinco.');
    await say('[Registro: ombro. — Eu sei que não é sobre vocês dois. Eu registrei mesmo assim. É o meu trabalho.]', 'sis'); }
  else await say('* A fogueira ainda está morna. A Rita finge que não se lembra de nada.');
  await descansoRota6(ACAMP7); await fadeOut(10);
}
async function antesMarechal7() {
  cena3(t => bgAcamp7(t), so7([...grupo7(90), atMar7(196, 196), { x: 232, y: 196, img: t => estandarteArt7(Math.floor(t / 10)) }])); await fadeIn(12);
  await say('* A tenda do Marechal não tem porta: tem dois guardas, que olham um para o outro e saem andando. Lá dentro, um homem grande, de armadura polida e capa branca, sentado numa mesa de mapas. O elmo está em cima do mapa do vale.');
  await say('* Ele tem cabelo grisalho cortado curto e cara de quem não dorme desde que assinou alguma coisa.');
  await say('O baú. — Você veio sozinho. Com a sua gente. Até a minha tenda. Isso é coragem, ou desprezo.', 'marechal7');
  await say('É recado.', 'me');
  await say('* O Marechal ri, sem alegria.');
  await say('Eu tenho trinta e um anos de farda. Eu nunca perdi uma praça. Ontem eu perdi uma para um carpinteiro, uma menina com tampa de barril, um mordomo e um ÔNIBUS.', 'marechal7');
  await say('Eu li a ordem dez vezes. "O resto, inventariar." — Eu não gostei. Eu assinei embaixo. Eu sou soldado.', 'marechal7');
  await say('* Ele levanta. Põe o elmo. Atrás dele, o Estandarte da Lanterna brilha, branco, sem tremular nunca.');
  await say('Então lute como soldado. Pela Lanterna.', 'marechal7');
  await sis19('Habilidade Avaliar', 'Marechal Aurélio Brasão: espada larga, avanço que derruba, e um mago também: Decreto de Sal, preparado, área. O ESTANDARTE dá GRITO aos soldados e cura o Marechal toda rodada. — Proposta: apagar a lanterna PRIMEIRO. Ele rende com menos de um terço da vida.');
  await fadeOut(10);
}

// ---------- O FEITO ----------
async function feito7() {
  G.humano3 = false;
  cena3(t => bgAcamp7(t), so7([...grupo7(96), atMar7(196, 196, 'hit')])); await fadeIn(14);
  await say('* O Marechal está de joelhos, com a espada fincada no chão para não cair. O Estandarte, caído, ainda brilha um pouco. Lá fora, o acampamento inteiro acordou. Quatrocentas e tantas lanças em volta da tenda.');
  await say('Faz. Faz o que você veio fazer. Mas os meninos não. — Os meninos só assinaram a lista.', 'marechal7');
  await say('* O baú sai da tenda. Do lado de fora, o acampamento inteiro: fileiras e fileiras de soldados, cavalos, carroças, quarenta e tantas tendas e uma lanterna branca em cada mastro.');
  await sis19('Habilidade Avaliar', 'Alvo: o acampamento inteiro. Quatrocentas e oitenta e sete pessoas. Duzentos e doze cavalos. Quarenta e uma carroças. Seiscentas e três lanternas.');
  await sis19('Aviso', 'O Vão nunca guardou tanta gente VIVA ao mesmo tempo. Nenhum recipiente guardou. — Exceto, talvez, os de antes. Os que fecharam os Sete.');
  await sis19('Proposta', 'Engolir em massa. Ninguém digerido. Nada quebrado. Depois, devolver tudo onde você quiser.');
  await sis19('Pergunta', 'Deseja executar?');
  const r = await escolhaD20('* A Lume segura a alça. Não para impedir. Para ir junto.', [
    { curto: 'Executar.', txt: '"Executar."' }, { curto: '"E ninguém se machuca."', txt: '"Executar. — E ninguém se machuca."' }], 'n');
  if (r.i === 1) await sis19('Resposta', 'Ninguém se machuca. Condição registrada. — Eu ia fazer assim de qualquer jeito. Mas é bom ouvir.');
  else await sis19('Resposta', 'Executando.');
  // a tampa maior que o céu
  sfx('door'); shake(14);
  cena3(t => { bgAcamp7(t); const k = Math.min(1, t / 160), R = 30 + k * Math.max(W, H); bx.fillStyle = `rgba(12,8,24,${0.2 + k * 0.8})`; bx.beginPath(); bx.ellipse(W / 2, 120, R, R * 0.55, 0, 0, 7); bx.fill();
    bx.strokeStyle = '#8a5a2a'; bx.lineWidth = 6; bx.beginPath(); bx.ellipse(W / 2, 120, R, R * 0.55, 0, 0, 7); bx.stroke(); bx.strokeStyle = '#e8b048'; bx.lineWidth = 2; bx.beginPath(); bx.ellipse(W / 2, 120, R - 3, R * 0.55 - 3, 0, 0, 7); bx.stroke(); bx.lineWidth = 1;
    for (let i = 0; i < 14; i++) { const yy = 200 - ((t * 0.6 + i * 23) % 190), xx = W / 2 + Math.sin(i * 2.3) * Math.min(R * 0.7, W * 0.4); txt('abcdefghijklmn'[i], xx, yy, { col: 'rgba(255,216,144,0.55)' }); }
    for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283 + t * 0.01, rr = R * 0.9 * (1 - ((t * 0.01 + i * 0.05) % 1)); bx.fillStyle = i % 3 ? '#fffcf0' : '#c890ff'; bx.fillRect(Math.round(W / 2 + Math.cos(a) * rr), Math.round(120 + Math.sin(a) * rr * 0.55), 2, 2); } }, []);
  await say('* A tampa abre. E abre. E não para de abrir. Ela fica maior que a tenda, maior que o acampamento, maior que o morro, até ser o céu inteiro, escuro, morno, com letras subindo devagar.');
  await say('* As lanternas brancas sobem primeiro, as seiscentas, como vaga-lumes voltando para casa. Depois as tendas, dobrando sozinhas. Depois as carroças. Os cavalos, que nem relincham. E por último, as pessoas: quatrocentas e oitenta e sete, de pé, sem cair, subindo devagar como quem é carregado no colo.');
  await say('* Ninguém grita. Lá dentro é quente e tem cheiro de madeira. Um soldado começa a rezar. Outro chama pela mãe. O Marechal não diz nada. Ele só tira o elmo.');
  sfx('rune'); await wait(40);
  cena3(t => { bgEstrada3(t, 'manha'); bx.fillStyle = 'rgba(40,30,20,0.2)'; bx.fillRect(0, 0, W, H); }, grupo7(110)); await fadeIn(20);
  await say('* E a tampa fecha. Onde era o acampamento, só tem capim amassado, buraco de estaca e quatrocentos pares de pegadas que terminam todas no mesmo lugar.');
  await sis19('Registro', 'Quatrocentas e oitenta e sete pessoas guardadas. Estado: vivas. Assustadas. Uma está rezando. Uma está chorando. Uma está pedindo sopa. — Duzentos e doze cavalos: calmos. Os cavalos entenderam antes.');
  await say('...Você está bem?', 'lume');
  await say('Estou pesado.', 'me');
  await say('* A Lume ri. Um riso cansado, de alívio, que vira choro no meio, e depois volta a ser riso.');
  await fadeOut(20);
  // a escadaria do Palácio
  cena3(t => bgPalacio7(t, false), grupo7(110)); await fadeIn(20);
  await say('* De manhã cedo, em Auren, a cidade das lanternas acorda com um ônibus estacionado na frente do Palácio. Em cima do capô, um baú.');
  await say('* O baú abre a tampa. E começa a devolver.');
  cena3(t => bgPalacio7(t, true), grupo7(110)); await fadeIn(6);
  await say('* Quatrocentos e oitenta e sete soldados da Coroa saem pela tampa, um atrás do outro, e sentam na escadaria do Palácio, piscando para o sol. Sem lança. Sem espada. Sem lanterna. Sem bota. Só de farda e de meia.');
  await say('* As armas ficaram lá dentro. O que está guardado não é digerido. Mas também não é devolvido se o dono não quiser.');
  await say('* Na sacada, um homem magro, de toga de Chanceler, com as duas mãos no parapeito. Ilídio Vaz. Lá embaixo, a cidade inteira juntando na praça. Os meninos do pão de baú, o bardo dos três metros, a padeira, as velhas da janela.');
  await say('* O Marechal Brasão sai por último. Ele desce do ônibus, olha a escadaria, os seus soldados de meia, a cidade inteira olhando. E faz uma coisa que ninguém espera: ele tira a capa branca, dobra em quatro e põe em cima do baú.');
  await say('Ninguém morreu. — Trinta e um anos. É a primeira vez que eu escrevo isso num relatório.', 'marechal7');
  const ops = [{ curto: '"Este vale tem dono."', txt: '"Este vale tem dono. — Da próxima vez, mandem uma carta."' }, { curto: '"O resto não é resto."', txt: '"O que vocês chamaram de resto tem nome. Todos eles."' }, { curto: '(Fechar a tampa)', txt: '(Não dizer nada. Fechar a tampa. Ir embora.)' }];
  const e = await escolhaD20('* O Chanceler espera, lá em cima. A cidade inteira espera.', ops, 'n'); G.flags.c7Recado = e.i;
  if (e.i === 0) await say('Este vale tem dono. — Da próxima vez, mandem uma carta.', 'me');
  else if (e.i === 1) await say('O que vocês chamaram de resto tem nome. — Osvaldo. Fia. Juvenal. Quirino. Lurdinha. Zacarias. Todos eles. Escrevam.', 'me');
  else await say('* O baú não diz nada. Fecha a tampa, devagar, com um clique pequeno. E o clique é ouvido na cidade inteira.');
  await say('* E lá no alto do Palácio, na janela onde a luz nunca apaga, onde ninguém que trabalha ali olha, a luz faz uma coisa que ninguém em Auren viu fazer, em duzentos anos.');
  await say('* Ela TREMULA.');
  await say('[...Eu vi. — Quarta vez que eu vejo a assinatura. E a primeira vez que ela tem medo.]', 'sis');
  await fadeOut(20);
  // o mundo ouve
  V.scene = 'card3';
  await cartao3(['No Salão dos Pilares, o Brann', 'ri tanto que o lustre cai.'], { n: 200 });
  await cartao3(['No Norte, o Kaarvo diz:', '"Eu mordi bem."'], { n: 180 });
  await cartao3(['Em Salgema, a Santa reza', 'pelos quatrocentos e oitenta e sete.', '', 'Em Fundo-de-Forja, o Martelo', 'bate uma vez na bigorna.'], { n: 240 });
  await cartao3(['Na Árvore-Mãe, a Sentinela', 'baixa o arco e sorri.', '', 'Em algum lugar, o Dobrador', 'fecha um livro e diz:', '"Até que enfim."'], { n: 260 });
  // de volta ao vale
  cena3(t => bgCerco7(t, 'alvorada'), so7([...grupo7(96), atHor7(150, 180), atM7('quirino', 178, 182, 'sentado'), atM7('lurdinha', 206, 182), atGaia7(236, 190)])); await fadeIn(16);
  await say('* No vale, o Zacarias já está serrando tábua para a casa cinco. O Juvenal pinta com a esquerda. O Vô Quirino conta a história do cerco para as crianças, e a cada vez o exército fica maior. Na terceira vez, eram dez mil.');
  await say('* A Lurdinha pendura o escudo de tampa de barril na porta de casa. Com o baú pintado de dedo.');
  await say('* De tarde, chega uma carta pelo correio de Auren, com cera dourada. É do Brann, com letra de quem escreve com garra: "O CONSELHO SE REÚNE. A CADEIRA ESTÁ ESPERANDO. TRAGA O ÔNIBUS."');
  await say('[Votos: o Brann, o Kaarvo, a Santa, o Martelo, a Sentinela. Cinco de oito. — Mas o mundo inteiro ouviu. E um FEITO que o mundo inteiro ouve... conta como voto. O Brann disse. A regra é dele.]', 'sis');
  await fadeOut(14);
  // o casal, no coreto
  cena3(t => { bgVale3(t, 'tarde'); if (typeof coretoArt19 === 'function' && G.flags.coreto19) { try { const c = coretoArt19(t, false); bx.drawImage(c, Math.round(W / 2 - c.width / 2), 196 - c.height); } catch (e) { } } }, [atorEu(110, 184), atorLume3(142, 180, 'frente')]); await fadeIn(16);
  await say('* No fim da tarde, tem baile no coreto. Ninguém achou que ia ter. A Dona Marlene disse que ia ter, e teve.');
  await say('* A Lume puxa o baú pela alça até o meio da praça. Na frente de todo mundo. A Rita olhando feio. O Tiago fingindo que não olha.');
  await say('Você prometeu. No escuro do Vão. — Na frente de todo mundo.', 'lume');
  await say('* O baú dança mal. Muito mal. Pisa no pé dela quatro vezes. O vale inteiro bate palma no compasso para ajudar, e erra o compasso de propósito para ele não ficar sozinho errando.');
  await say('* Na última volta, a Lume para. Segura a tampa com as duas mãos. E beija. Devagar. Na frente do vale inteiro, que assobia.');
  await say('Você voltou sendo você.', 'lume');
  await say('[Registro: promessa cumprida. — E beijo público número... não. Hoje eu não conto. Hoje eu só olho.]', 'sis');
  await fadeOut(20);
  G.flags.c7Fim = true; G.flags.c7Sep = false; G.flags.visto_cerco7 = true;
  if (G.flags.votos5 && !G.flags.votos5.includes('feito')) G.flags.votos5.push('feito');
  salvar3();
  await cartaoFim7();
}
async function cartaoFim7() {
  V.scene = 'card3';
  const p = cartao3(['FIM DO CAPÍTULO 7', 'O Cerco do Vale'], { n: 220 }); await fadeIn(20); await p;
  await cartao3(['Num quarto alto do Palácio,', 'uma luz que nunca apaga', 'aprende a tremular.'], { n: 300 });
  await cartao3(['Num Salão com oito cadeiras,', 'alguém tira as conchas', 'de cima da oitava.'], { n: 300 });
  await cartao3(['Capítulo 8 — A Oitava Cadeira', 'em produção.'], { n: 260 });
  await fadeOut(16);
}

// ---------- o capítulo inteiro (com pontos de volta) ----------
async function c7Cerco() {
  const F = G.flags;
  if (!F.c7Pt) { await abertura7(); F.c7Pt = 1; F.c7Horas = 72; salvar3(); }
  if (F.c7Pt === 1) { G.humano3 = false; await correRota6(ATALHO7); F.c7Folga = horas7(); F.c7Pt = 2; salvar3(); }
  if (F.c7Pt === 2) { await cerco7(); F.c7Pt = 3; salvar3(); await say('[O vale é seu até o pôr do sol. Descanse, troque o equipamento, fale com quem precisar. — Quando estiver pronto, o quadro de avisos leva até as lanternas.]', 'sis'); return 'saiu'; }
  if (F.c7Pt === 3) { G.humano3 = false; await correRota6(ACAMP7); F.c7Pt = 4; salvar3(); }
  if (F.c7Pt === 4) { await feito7(); F.c7Pt = 5; salvar3(); }
  return 'saiu';
}
HIST_EXTRA3.push(() => { const F = G.flags; if (!F.c6Vidro || F.c7Fim) return null; return { nm: F.c7Pt >= 3 ? 'As lanternas na ponte' : 'O Cerco do Vale', d: F.c7Pt >= 3 ? 'O acampamento das lanternas, na ponte de pedra. Antes do pôr do sol.' : F.c7Pt ? 'Continuar: o vale precisa de você.' : 'Quinhentas lanternas brancas na estrada do vale. Três noites.', run: c7Cerco }; });
// o diário: o Capítulo 7 de verdade
{ const i = PRINC7.findIndex(p => p.cap === 'Capítulo 7'); const c7 = { cap: 'Capítulo 7', tit: 'O Cerco do Vale', vis: () => fl7('c7Aviso17') || fl7('c6Vidro'), feita: () => fl7('c7Fim'),
  desc: 'Quinhentas lanternas brancas na estrada do vale. Três noites. Pelo Vão, de ônibus.', passos: [['Cortar caminho pelo Vão', () => (G.flags.c7Pt || 0) >= 2], ['Segurar o vale', () => (G.flags.c7S || 0) >= 4], ['O que é adiado, chega', () => fl7('c7Cinza')], ['Ir até as lanternas', () => fl7('c7Marechal')], ['Guardar', () => fl7('c7Fim')]] };
  if (i >= 0) PRINC7[i] = c7; else PRINC7.push(c7);
  PRINC7.push({ cap: 'Capítulo 8', tit: 'A Oitava Cadeira', vis: () => fl7('c7Fim'), feita: () => false, desc: 'O Conselho se reúne. A cadeira está esperando. (Em produção.)', passos: [['Ir ao Salão dos Pilares', () => false]] }); }
// o vale depois do cerco: cada um tem uma fala nova (uma vez)
const FALA7 = {
  zacarias: 'A casa cinco vai ficar melhor que antes. Janela maior. O Quirino pediu uma janela que dá para o coreto. Ele diz que é para ver o baile. É para ver a Dona Fia.',
  fia: 'Eu cobri os pés dele. Eu achei que era a última coisa. — Não me olha assim. Toma esse chá e não me olha assim.',
  quirino: 'Na primeira vez que eu contei, eram quinhentos. Hoje de manhã eram dez mil. Amanhã vai ter um dragão a mais. A história é minha, eu aumento.',
  juvenal: 'A esquerda é mais honesta. Ela não sabe fazer o sete bonito, então ela faz o sete do jeito que ele é.',
  osvaldo: 'Eles olharam para os nossos lampiões a noite inteira. Eu fiquei acordado para eles não apagarem. Nenhum apagou.',
  lurdinha: 'O Mestre Zacarias disse que eu sou de proteger. — Eu protegi. Eu bati num soldado com a espada de pau e ele pediu desculpa.',
  josue: 'A minha rede pegou um soldado da Coroa. Eu soltei. Peixe pequeno a gente devolve.',
  neide: 'Chamada do cerco: todo mundo presente. TODO MUNDO. Eu fiz a chamada quatro vezes. Eu vou fazer de novo amanhã.'
};
{ const _fm7 = falaMorador5; falaMorador5 = function (k) { if (G.flags.c7Fim && FALA7[k] && !(G.flags.f7v || {})[k]) { (G.flags.f7v = G.flags.f7v || {})[k] = 1; return FALA7[k]; } return _fm7.apply(this, arguments); }; }
// a "areia paga" do Horácio: o Guardado do Tempo sai da tampa um pouco mais fraco
{ const T = TEC3.chamarAmp; if (T) { const _r = T.run; T.run = async function (u) { const antes = new Set(AR.u); await _r.apply(this, arguments); if (G.flags.c7Preco === 'areia') { const g = AR.u.find(o => !antes.has(o) && o.guardado); if (g) { g.mhp = Math.round(g.mhp * 0.85); g.hp = Math.min(g.hp, g.mhp); } } }; } }
