// ================= T3: O BAÚ SOZINHO (v14) =================
// Pedido do usuário: "adicionar momentos onde, devido a algo que aconteceu, o baú tem que lutar sozinho em certas lutas,
// mesmo em desvantagem numérica, para ser mais desafiador e enriquecer a história".
// Três momentos, cada um com motivo na história (o grupo é separado à força) e reencontro depois:
//  1. CAP. 3, A FEIRA NOTURNA: antes do leilão, a rede "Lote Fechado" puxa o baú para um beco; a Lume e a Rita ficam presas
//     do outro lado da multidão. O baú contra dois capangas e um cão de faro. (G.flags.solo3)
//  2. CAP. 4, O PASSO GELADO: no meio da travessia, a ponte de neve cede e o baú cai numa fenda. Lá embaixo, dois lobos-de-geada.
//     A vida continua não enchendo (é a travessia). (G.flags.solo4)
//  3. CAP. 5, A CISTERNA: um mostrador gigante PARA O TEMPO de todo mundo, menos o de quem guarda sem digerir. O baú aguenta
//     sozinho 5 rodadas até o relógio soltar os outros. (G.flags.solo5)
// O baú luta só ele (as criaturas engolidas podem sair da tampa: elas são parte dele). Perder no 1 repete (é obrigatória);
// no 2 e no 3 é recuo, como as outras lutas da travessia e da cisterna.
// inimigos das lutas sozinho um pouco mais fracos que os normais (são 3 contra 1)
{ const _a3 = arena3; arena3 = function (cfg) { const p = _a3.apply(this, arguments); if (AR && cfg && cfg.solo14) for (const u of AR.u) if (u.lado === 'e') { u.mhp = u.hp = Math.round(u.mhp * cfg.solo14); u.atkF = Math.round(u.atkF * (0.5 + cfg.solo14 / 2)); } return p; }; }
const soloParty14 = () => { const b = G.grupo3.find(m => m.id === 'bau'); return b ? [b] : partyPadrao3().slice(0, 1); };
async function avisoSolo14(txt) { await say('[SOZINHO. ' + txt + ' As criaturas que você engoliu podem sair da tampa: elas são parte de você.]', 'sis'); }

// ---------- 1. a feira noturna ----------
{ const _lv = lutaVila3; lutaVila3 = async function (cfg) {
  if (!(cfg && cfg.inimigos && cfg.inimigos[0] === 'leiloeiro' && !G.flags.solo3)) return _lv.apply(this, arguments);
  cena3(t => bgMercado3(t), [atorEu(100, 178), atorLume3(136, 176), atorSp('rita', 66, 176)]); await fadeIn(10);
  await say('LOTE FECHADO!', 'leiloeiro');
  sfx('crit'); shake(8);
  await say('* Uma rede pesada, com chumbo nas pontas, cai em cima de você. Antes que a tampa abra, alguém puxa a corda. Você é ARRASTADO pelo chão de pedra, por baixo das barracas, para dentro de um beco.');
  await say('BAÚ! — Sai da frente! SAI DA FRENTE!', 'lume');
  await say('* A multidão da feira fecha o caminho como uma porta. A Lume grita do outro lado. A Rita empurra três homens e não passa.');
  cena3(t => bgMercado3(t), [atorEu(110, 178)]); await fadeIn(8);
  await say('* No beco, dois capangas de broche dourado e um cão de faro que rosna baixo. Um deles corta a rede com uma faca de açougueiro.');
  await say('O chefe disse: o baú primeiro. Os amigos depois. — Sem a chaminha, você é só uma caixa, né?', 'cacador');
  await say('...Vem ver.', 'me');
  await avisoSolo14('A Lume e a Rita estão do outro lado da multidão. Dois capangas e um cão. Use as paredes do beco: quem fica de costas para você leva mais.');
  await _lv.call(this, { inimigos: ['capanga', 'capanga', 'cao'], seed: 3302, bioma: 'clareira', cidade: true, hora: hora3(), obrigatoria: true, tensao: 25, party: soloParty14(), solo14: 0.7 });
  G.flags.solo3 = true;
  cena3(t => bgMercado3(t), [atorEu(100, 178), atorLume3(136, 176), atorSp('rita', 66, 176)]); await fadeIn(10);
  await say('* Quando a Lume e a Rita entram no beco, os dois capangas estão sentados no chão, amarrados com a própria rede. O cão está deitado do seu lado, abanando o rabo.');
  await say('Você... sozinho? — Você não podia ter esperado a gente?!', 'lume');
  await say('Eles não esperaram.', 'me');
  await say('...Da próxima vez eu pego a corda antes. — Agora o do chapéu.', 'rita');
  for (const m of G.grupo3) m.hp = Math.max(m.hp, Math.round(m.mhp * 0.6));
  return _lv.apply(this, arguments);
}; }

// ---------- 2. o Passo Gelado ----------
{ const _rn = resolveNo3; resolveNo3 = async function (id, n) {
  const T = trav3();
  if (!(n && n.tipo === 'luta' && !G.flags.solo4 && T.feitos.length >= 3)) return _rn.apply(this, arguments);
  cena3(t => bgMontanha3(t), [atorEu(100, 176), atorLume3(136, 172), atorSp('rita', 66, 172)]); await fadeIn(12);
  await say('* Uma ponte de neve sobre uma fenda. O Brann passa primeiro, devagar. A Lume passa. A Rita passa.');
  await say('* Você é o mais pesado. Você sabia. A neve sabia também.');
  sfx('crit'); shake(10);
  await say('* A ponte cede. Você cai, bate numa parede de gelo, bate em outra, e para lá embaixo, de tampa para baixo, no escuro azul.');
  await say('BAÚ! — Brann, a corda! A CORDA!', 'lume');
  await say('Vai levar tempo, mímico! Aguenta aí!', 'brann');
  cena3(t => bgMontanha3(t, 'noite'), [atorEu(110, 176), { x: 186, y: 178, img: t => loboGeadaArt(Math.floor(t / 20), '') }]); await fadeIn(10);
  await say('* No fundo da fenda, você não está sozinho. Dois pares de olhos brancos. Uma toca de lobo. E você caiu bem na porta.');
  if (temOvo3() && !filhote3()) await say('[O ovo está dentro de você. Se você cair aqui, ele cai junto. — Não cai.]', 'sis');
  await avisoSolo14('Dois lobos-de-geada na toca deles. A vida não enche na travessia: cuidado com o frasco.');
  const r = await lutaTrav3({ inimigos: ['loboGeada', 'loboGeada'], party: soloParty14(), seed: 4404, tensao: 20, solo14: 0.85 });
  if (r !== 'win') return 'recuo';
  G.flags.solo4 = true;
  cena3(t => bgMontanha3(t), [atorEu(100, 176), atorLume3(136, 172), atorSp('rita', 66, 172)]); await fadeIn(12);
  await say('* A corda do Brann desce. Você sobe com ela nos dentes, e com uma pele de lobo, que a Rita vai querer.');
  await say('Você cheira a lobo. — E a sangue. É seu?', 'lume');
  await say('Não.', 'me');
  await say('...Mímico que cai em toca de lobo e sobe sozinho. — Os velhos do Ninho vão querer ouvir essa.', 'brann');
  const V3 = vila3(); V3.mat.couro = (V3.mat.couro || 0) + 3; await say('* +3 de couro (a Rita já sabe o que fazer).');
  return 'ok';
}; }

// ---------- 3. a Cisterna ----------
{ const _r5 = resolveNo5; resolveNo5 = async function (id, n) {
  if (!(n && n.tipo === 'luta' && !G.flags.solo5 && G.flags.tutCis5)) return _r5.apply(this, arguments);
  cena3(t => bgCisterna5(t), [atorEu(100, 178), atorLume3(136, 176), atorSp('rita', 66, 176)]); await fadeIn(12);
  await say('* Uma sala redonda. No chão, um mostrador de relógio do tamanho de uma praça. Quando vocês pisam no meio, o ponteiro grande dá um passo.');
  sfx('rune'); shake(4);
  await say('* E tudo PARA. A Lume com a boca aberta no meio de uma palavra. A Rita no meio de um passo. A poeira parada no ar.');
  await say('* Menos você. Dentro da tampa, as coisas guardadas continuam se mexendo. O tempo não entra onde nada é digerido.');
  await say('[O mostrador parou o tempo deles. O seu não. — Ele solta quando o ponteiro der a volta: CINCO rodadas. E os ponteiros não estão parados.]', 'sis');
  await avisoSolo14('Aguente 5 rodadas (não precisa vencer). Eles vão atrás dos parados também: fique entre eles e os seus.');
  const r = await lutaCis5({ inimigos: ['ponteiro', 'ponteiro', 'engrenagem'], party: soloParty14(), sobreviver: 5, seed: 5404, tensao: 25, solo14: 0.9 });
  if (r !== 'win') return 'recuo';
  G.flags.solo5 = true;
  cena3(t => bgCisterna5(t), [atorEu(100, 178), atorLume3(136, 176), atorSp('rita', 66, 176)]); await fadeIn(12);
  await say('* O ponteiro grande completa a volta. A Lume termina a palavra: "...CUIDADO!" e olha em volta. Os ponteiros estão no chão, quebrados.');
  await say('Quanto tempo eu fiquei...? — Por que você está todo arranhado?', 'lume');
  await say('Um minuto. Mais ou menos.', 'me');
  await say('[Cinco rodadas. Ele não vai contar que foram cinco rodadas. Eu conto: foram cinco.]', 'sis');
  return 'ok';
}; }
