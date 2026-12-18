// ================= T4 · CAPÍTULO 2 — a história (o reencontro, a Prova do Uivo, a pele velha) =================
// (os mapas, as patrulhas, os inimigos e o Caio aliado estão em t4_norte.js)
const atCaio4 = (x, y) => ({ x, y, img: t => escAm4('caio', 'cena', iaq('am_caio_frente', 0)) || fimH13(humano13('caioL').f[0]) });
const atKaarvo4 = (x, y) => ({ x, y, img: t => kaarvoArt(Math.floor(t / 20), '') });
WHO.fazendeiro4 = { name: () => 'Seu Brum', portrait: () => rosto4('fazendeiro'), voice: () => sfx('blipLow', 360), col: '#f0e0c8' };
COND4.caio4 = () => (G.flags.c2s4 || 0) >= 2;
Object.assign(FALA12, {
  fazendeiro4: () => [G.flags.tratado4 ? '* Seu Brum: "Desde o tratado, os lobos caçam do outro lado do riacho. Um deles até me ajudou a achar uma ovelha. Não conta pra ninguém que eu agradeci."' : '* Seu Brum, de espingarda de cano torto: "Os lobos de Kaarvo pegaram três ovelhas esse mês. Eu sei que eles têm fome. Eu também tenho."'],
  caio4: () => ['Mano. Tu é um BAÚ. Eu ainda não superei. Eu vou levar uns dez anos.', 'A Lume é muito melhor do que tu merece. Eu falei isso pra ela. Ela concordou.', 'Kaarvo me achou na neve, pelado, chorando, com rabo. Me deu um casaco e um nome de lobo. Eu disse que já tinha nome.'],
  kaarvo4: () => ['* Kaarvo te mede de cima, de lado, como lobo mede: "O filhote da rua. Ele fala de você desde que chegou. Eu achei que era lenda de bicho novo."'],
  alcateia4: () => ['* Um lobo-homem carrega lenha nas costas: "O Caio diz que o senhor era gente. A gente diz que o Caio era gente. Ninguém aqui liga para o que a gente era."', '* "A geleira cantou três noites. Na terceira, a minha irmã parou no meio do uivo. Ela ainda está lá. Parada."'],
  anciao4: () => ['* O ancião, de pelo branco: "O Sopro do Inverno trocou de pele antes da hora. Pele velha fica fria. Coisa fria atrai o que não respira."'],
  filhotes4: () => ['* Dois filhotes de lobo-gente te cheiram a tampa e espirram juntos. Depois correm, felizes, gritando "BAÚ! BAÚ!"']
});
Object.assign(NOME12, { fazendeiro: 'Falar com o Seu Brum', fazendeira: 'Falar com a fazendeira', caioL: 'Falar com o Caio', kaarvoM: 'Falar com Kaarvo', lobo1: 'Falar com o lobo', lobo2: 'Falar com a loba', lobo3: 'Falar com a loba', lobo4: 'Falar com o ancião', loboF: 'Falar com o filhote' });
Object.assign(FALA_BAL13, { lobo1: ['Hm.', 'Frio bom.'], lobo2: ['...'], loboF: ['Au!', 'Baú!'], caioL: ['Mano...', 'Tô de olho.'], fazendeiro: ['Malditos lobos.', 'Hmpf.'] });
// ---------- os lugares e as lutas do Norte ----------
function opsRegiao4(grupo) {
  const L = [{ k: 'fazenda', label: 'A Fazenda dos Brum', d: '' }, { k: 'circulo1', label: 'O Círculo de Calmaria', d: 'Uma luta só do baú. Opcional.' }, { k: 'uivo', label: 'A Pedra do Uivo', d: '' }, { k: 'toca', label: 'A Grande Toca', d: '' },
    { k: 'caio', label: 'Falar com o Caio', d: '' }, { k: 'geleira', label: 'A geleira', d: '' }, { k: 'saiGeleira', label: 'Sair da pele', d: '' }, { k: 'chefe2', label: 'O Norte Parado', d: '' }, { k: 'volta', label: 'Voltar para a Capital', d: '' }];
  for (const nm of GRUPO12[grupo] || []) for (const n of (CIDADES12[nm].npcs || [])) if (n.luta) L.push({ k: 'luta:' + n.id, label: (LUTA4[n.luta] || {}).nm || 'Patrulha', d: '' });
  return L;
}
async function usarRegiao4(k) {
  const F = G.flags;
  if (k.startsWith('luta:')) { await lutaPatrulha4(k.slice(5)); return true; }
  switch (k) {
    case 'volta': { const q = await choose('* Voltar para a Capital?', ['Voltar', 'Ficar'], 'n'); if (q === 0) { await fadeOut(14); irPara4('capital', 81, 42); } return true; }
    case 'fazenda': await say(pick4(FALA12.fazendeiro4())); return true;
    case 'caio': await say(pick4(FALA12.caio4()), 'caio'); return true;
    case 'toca': await say('* A Grande Toca de Kaarvo: um salão de troncos coberto de peles, com um fogo no meio que nunca apaga. Cheira a lobo, a fumaça e a respeito.'); return true;
    case 'uivo': await say(F.c2s4 >= 3 ? '* A Pedra do Uivo ainda tem a marca da sua tampa. Os filhotes vêm medir com a mão.' : '* A Pedra do Uivo: uma rocha alta em forma de dente. É ali que os lobos provam quem são.'); return true;
    case 'geleira': if ((F.c2s4 || 0) < 3) { await say('* O caminho para a geleira está fechado por dois lobos de guarda. "Só com a palavra de Kaarvo."'); return true; } await fadeOut(12); irPara4('geleira1', 24, 29); return true;
    case 'saiGeleira': await fadeOut(12); irPara4('alcateia', 25, 3); return true;
    case 'chefe2': await say('* O trono de gelo está vazio. Lá em cima, pela rachadura da pele, dá para ver o céu do Norte.'); return true;
    case 'circulo1': return circulo1_4();
    case 'viagem': return viagem4();
  }
  return false;
}
// tesouros e o Faro
Object.assign(FN12, {
  fonte4: async () => { for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; } salvar3(); sfx('heal'); await say('* A fonte quente solta vapor no frio. O grupo entra até o pescoço. O baú boia. Ninguém comenta. (Vida e PM cheios. Salvo.)'); },
  tesouro_n1: async () => tesouro4(53, 12, { frasco: 2 }, 250, 'Dois frascos e um saco de cobres da Coroa, de quando isso aqui era posto de fronteira.'),
  tesouro_g1: async () => tesouro4(40, 5, { pluma: 1, tinta: 2 }, 300, 'Preso no gelo há cem anos: uma pena dourada, duas tintas e cobres de uma moeda que não existe mais (o Armazém aceita).'),
  faro4: async () => { if (!G.flags.faro4) return say('* Uma parede de gelo fina. Do outro lado tem alguma coisa, mas o gelo não deixa ver. (Alguém com faro de lobo saberia.)'); return tesouro4(12, 10, { pluma: 1, frasco: 2 }, 500, 'O Caio fareja, rosna e bate na parede com o ombro. Ela cai. Atrás: o esconderijo de um caçador antigo.'); }
});
async function tesouro4(x, y, it, cob, txtT) { const k = 'tes4_' + x + '_' + y; if (G.flags[k]) return say('* Vazio. Você já pegou.'); G.flags[k] = 1; const I = itens3(); for (const [a, n] of Object.entries(it)) I[a] = (I[a] || 0) + n; G.cobres3 = (G.cobres3 || 0) + cob; sfx('item'); await say('* ' + txtT + ' (+' + Object.entries(it).map(([a, n]) => n + ' ' + ITEM3[a].nm).join(', ') + ', +' + cob + ' cobres)'); salvar3(); }
// a viagem: a Estação
async function viagem4() {
  const F = G.flags, ops = [{ label: 'O Norte', d: (F.c2s4 || 0) >= 1 ? 'Carroça até a fronteira, depois a pé pela Estrada do Norte.' : 'Só com carta de Pilar.', disabled: !((F.c2s4 || 0) >= 1) }, { label: 'Ficar', d: '' }];
  const i = await list({ x: -OXW() + Math.max(6, (W - 200) / 2), y: 60, w: 200, title: 'A Estação · destinos', items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true });
  if (i !== 0 || ops[0].disabled) return true;
  await fadeOut(14); cena3(t => bgNeve4(t), so7([atorEu(110, 186), atorLume3(80, 186), (F.c2s4 || 0) >= 1 ? atCaio4(150, 186) : null])); await fadeIn(14);
  await say(F.norteVisto4 ? '* De novo a carroça até a fronteira, e depois a neve.' : '* Três dias de carroça. A estrada sobe, a grama vira pedra, a pedra vira neve. Na fronteira, o cocheiro para: "Daqui pra frente é terra de lobo. Eu volto daqui."');
  F.norteVisto4 = true; await fadeOut(12); irPara4('norteEstrada', 31, 42); return true;
}

// ---------- a história do Cap. 2 ----------
{ const _h4 = histT4_4; histT4_4 = function () {
  const F = G.flags, s = F.c2s4 || 0;
  if ((F.c4s || 0) < 5) return _h4();
  if (s === 0) return { nm: 'O mensageiro', d: 'O mensageiro-lobo disse o seu nome. O nome da Terra.', onde: 'O Porto do Rio, no cais', ks: ['cais'], run: reencontroCaio4 };
  if (s === 1) return { nm: 'O Lobo Que Chama', d: 'Kaarvo chamou. A Estação manda carroça até a fronteira do Norte. Depois, a Estrada do Norte até a Alcateia.', onde: (REINO4.grupo === 'norte4' ? 'A Alcateia (norte da estrada)' : 'A Estação do Bonde (Bairro Novo)'), ks: ['toca', 'viagem'], run: async () => { if (REINO4.grupo !== 'norte4') return viagem4(); return chegadaAlcateia4(); } };
  if (s === 2) return { nm: 'A Prova do Uivo', d: 'Kaarvo espera na Pedra do Uivo. Lei dos lobos: um Pilar só pede ajuda a outro depois de lutar com ele sozinho.', onde: 'A Pedra do Uivo (meio da Alcateia)', ks: ['uivo'], run: provaUivo4 };
  if (s === 3) return { nm: 'A pele velha', d: 'A geleira em forma de dragão é a pele que o Sopro do Inverno largou. A alcateia parada está lá dentro.', onde: REINO4.grupo === 'norte4' ? 'A geleira (norte da Alcateia), até o coração' : 'O Norte', ks: ['chefe2'], run: chefe2_4 };
  return null; }; }

async function reencontroCaio4() {
  const F = G.flags; G.humano3 = false;   // v15: o reconhecimento é pela tampa e pelos dentes: o baú aparece de BAÚ
  cena3(t => bgPorto4(t, false), so7([atorEu(96, 186), atorLume3(62, 186), atCaio4(150, 186)])); await fadeIn(14);
  await say('...' + nomeTerra4() + '?', 'caio');
  await say('* O baú não responde. A tampa bate sozinha, duas vezes rápido, uma devagar. A Lume olha de um para o outro.', 'n');
  await say('...Caio?', 'me');
  await say('Não. Não, não, não. O ' + nomeTerra4() + ' morreu. Eu fui no enterro. Eu carreguei a alça da esquerda. Tu é um BAÚ. Um baú com DENTE.', 'caio');
  await say('* O mensageiro dá um passo para trás. Depois dois para a frente. As orelhas de lobo estão em pé.', 'n');
  await say('Então prova. — Por que o goleiro do Bairro nunca pega gripe?', 'caio');
  await say('...Porque ele não pega NADA.', 'me');
  await say('* O Caio senta no chão do cais. De uma vez, como quem perde o joelho. E começa a rir. E a chorar. As duas coisas, alto, com uivo no meio.', 'n');
  await say('É TU. Só tu ria dessa piada. Ninguém mais no mundo ria dessa piada horrível. SÓ TU.', 'caio');
  await say('[Registro: um amigo da Terra. O primeiro. — O coração dele bate rápido. O seu também bateria, se você tivesse um. A tampa está tremendo.]', 'sis');
  await say('Quatro anos, mano. Pra mim faz quatro anos. O trem entrou no túnel e eu acordei pelado na neve, com RABO. Kaarvo me achou. Me deu casaco e um nome de lobo. Eu disse que já tinha nome.', 'caio');
  await say('O trem? Que trem?', 'me');
  await say('O da festa. A gente tava indo pra tua cidade, por tua causa. Eu, o Duda, o Beto, o Rafa e o Nando. — Eu não sei onde eles caíram. Eu procurei. O Norte é grande.', 'caio');
  await say('* A Lume se ajoelha do lado do Caio e oferece um lenço. Ele aceita. Assoa o nariz de lobo com um barulho de trombone.', 'n');
  await say('Você é amigo dele. De antes.', 'lume');
  await say('Tu é a Lume? A dos boatos? A NAMORADA? Namorada mesmo?', 'caio');
  await say('Quase noiva. — Um porta-joias engoliu o pedido.', 'lume');
  await say('* O baú congela. A Lume nem olha para ele. Só sorri de canto, devolvendo o lenço.', 'n');
  await say('[...Ela sabe. Ela sempre soube. Registro: a gente é péssimo em segredo.]', 'sis');
  await say('* O Caio se levanta, enxuga a cara e lembra que é mensageiro. Tira a carta do casaco, amassada.', 'n');
  await say('"Baú do Vale. A geleira cantou. A pele velha do Inverno está oca, e a minha alcateia está parando, um por um, no meio do uivo. Venha ao Norte. — E traga o filhote da rua de volta. — Kaarvo."', 'caio');
  await say('E tem a briga da fronteira: os fazendeiros do lado de cá e os lobos do lado de lá. Kaarvo quer um tratado de caça. Ele disse que só assina com quem morder ele primeiro.', 'caio');
  await say('Isso é uma ameaça?', 'me');
  await say('Isso é educação de lobo.', 'caio');
  F.c2s4 = 1; await fadeOut(14); irPara4('capital', 81, 42);
}
async function chegadaAlcateia4() {
  const F = G.flags; G.humano3 = true;
  cena3(t => bgNeve4(t), so7([atorEu(96, 186), atorLume3(64, 186), atCaio4(130, 186), atKaarvo4(196, 190)])); await fadeIn(14);
  await say('* A Alcateia: cabanas de pele e madeira, fumaça das fontes quentes, filhotes correndo. E no meio da praça, maior que todo mundo, de manto de pele e pelo cinza-azulado, Kaarvo.', 'n');
  await say('O baú. — E o filhote da rua, inteiro. Bom.', 'kaarvo');
  await say('Eu trouxe ele de volta. Ele trouxe o baú. Tecnicamente quem trouxe fui eu.', 'caio');
  await say('Quieto. — Baú. Lá em cima, a pele velha do Sopro do Inverno. Ela canta de noite. Quem escuta o canto para. Já são onze dos meus. Parados no meio do uivo, dentro do gelo.', 'kaarvo');
  await say('Eu vou lá. Agora.', 'me');
  await say('Não vai. — Lei dos lobos, mais velha que a Coroa: um Pilar só pede ajuda a outro Pilar depois de lutar com ele. Sozinho. Na Pedra do Uivo.', 'kaarvo');
  await say('Ele luta sozinho desde sempre. Vocês todos adoram essa regra.', 'lume');
  await say('Ela é boa. — Ninguém morre. Ninguém come ninguém. Um morde, o outro morde de volta, e os dois ficam sabendo quem são.', 'kaarvo');
  F.c2s4 = 2; await fadeOut(12); irPara4('alcateia', 25, 17);
}
async function provaUivo4() {
  const F = G.flags; G.humano3 = false;
  cena3(t => bgNeve4(t), so7([atorEu(110, 186), atKaarvo4(190, 190), atorLume3(40, 188), atCaio4(64, 188)])); await fadeIn(12);
  await say('* A Alcateia inteira em volta da Pedra do Uivo. A Lume e o Caio na primeira fila. ' + nomeFil4() + ' sentado atrás deles, de asa fechada, com cara de quem não concorda.', 'n');
  await say('O seu dragão olha. Lobo não morde filhote dos outros. — Vem, baú. Me mostra o que guarda.', 'kaarvo');
  await say('[Kaarvo, de novo. Na T3 ele já mordeu você e gostou. Agora ele quer saber se você cresceu. — Ele é rápido, salta em linha reta e prepara a Mordida da Cadeira. Ninguém cura você aqui. Sangrar metade dele basta.]', 'sis');
  await fadeOut(10);
  const b = G.grupo3.find(m => m.id === 'bau'); b.hp = b.mhp; b.mp = b.mmp;
  await lutaVila3({ inimigos: ['kaarvo4'], seed: 4220, bioma: 'estrada', party: [b], neve4: true, obrigatoria: true, tensao: 20, hora: 600, rende: { kaarvo4: 0.5 }, bgPerda: t => bgNeve4(t) });
  cena3(t => bgNeve4(t), so7([atorEu(110, 186), atKaarvo4(190, 190), atorLume3(40, 188), atCaio4(64, 188)])); await fadeIn(12);
  await say('* Kaarvo levanta a mão. A Alcateia inteira uiva. Uma vez, junta, alto, de arrepiar até o gelo.', 'n');
  await say('Chega. — Você cresceu, baú. Na T... no ano passado você mordia para sobreviver. Hoje você mordeu para mostrar. É diferente.', 'kaarvo');
  await say('Isso foi um elogio de lobo. Eu ouvi três na vida. Todos pra mim. Brincadeira, nenhum.', 'caio');
  await pedido4('O tratado de caça: os lobos caçam nas terras do reino, perto da fronteira, e os fazendeiros perdem ovelha.', 'kaarvo', 'O meu povo tem fome no inverno. O seu povo tem ovelha. Eu proponho um riacho: do lado de lá, a caça é nossa; do lado de cá, ninguém morde nada.', [
    { curto: 'O riacho', txt: 'Assinar o limite do riacho, como Kaarvo pediu.', pol: { pil: 8, ord: -2 }, flag: { tratado4: 'riacho' }, depois: '* Kaarvo morde o papel no canto. É a assinatura dele. A Neide vai adorar.' },
    { curto: 'Pagar as ovelhas', txt: 'O Tesouro paga cada ovelha que os lobos pegarem. Caça livre.', pol: { tes: -10, pil: 5, fama: 4 }, flag: { tratado4: 'paga' }, depois: '* "O reino paga a fome dos meus." Kaarvo fica um tempo quieto. "Ninguém nunca pagou a fome de ninguém."' },
    { curto: 'Caça só com o reino', txt: 'Os lobos caçam junto com a Guilda da Tereza, nos dias marcados.', pol: { ord: 6, pil: 2, fama: -2 }, flag: { tratado4: 'guilda' }, depois: '* Kaarvo faz cara de lobo que comeu limão. Mas aceita. "A sua caçadora. Ela é boa?" "Ela já caçou a mim."' }]);
  await say('A pele velha é sua, baú. — E leve o filhote da rua. Ele tem faro. E tem medo, que é melhor que coragem lá dentro.', 'kaarvo');
  await say('Eu não tenho medo. — Tá, eu tenho. Mas eu vou.', 'caio');
  await say('[O Caio entra nas lutas da pele velha como aliado: você controla ele. MORDIDA DE GOLEIRO (derruba), UIVO DA RUA (o grupo ganha Grito) e FARO (todos os inimigos LIDOS e MARCADOS).]', 'sis');
  F.c2s4 = 3; await fadeOut(12); irPara4('alcateia', 25, 4);
}
// as lutas na pele velha trazem o Caio junto
{ const _lp4 = lutaPatrulha4; lutaPatrulha4 = async function (id) { const F = G.flags; if ((F.c2s4 || 0) >= 3 && (F.c2s4 || 0) < 4) { const _lv = lutaVila3; lutaVila3 = cfg => _lv(Object.assign({}, cfg, { ally4: ['caio'] })); try { return await _lp4.apply(this, arguments); } finally { lutaVila3 = _lv; } } return _lp4.apply(this, arguments); }; }
async function circulo1_4() {
  const F = G.flags; if (F.circ1_4) { await say('* O Círculo está apagado. Só a neve.'); return true; }
  const q = await choose('* Um círculo no chão, onde a neve não cai. Dentro dele, um caçador parado no meio do tiro, de arco esticado. Calmaria: só o baú entra.', ['Entrar (só o baú)', 'Deixar para depois'], 'n'); if (q !== 0) return true;
  const b = G.grupo3.find(m => m.id === 'bau'); b.hp = b.mhp; b.mp = b.mmp;
  const r = await lutaVila3({ inimigos: ['cacadorP4'], seed: 4230, bioma: 'estrada', party: [b], calmaria4: true, neve4: true, obrigatoria: false, tensao: 30, hora: 600, bgPerda: t => bgNeve4(t) });
  if (r === 'win') { F.circ1_4 = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 2); const I = itens3(); I.pluma = (I.pluma || 0) + 1; G.cobres3 = (G.cobres3 || 0) + 400;
    await say(F.salvos4 && b ? '* O caçador respira e cai sentado. "Eu estava mirando num cervo. Faz quanto tempo?" Ele te dá o arco de presente: não tem mais coragem de atirar em nada. (+2 Inspiração, +1 Pena, +400 cobres)' : '* O círculo se apaga. Fica só a neve e um arco caído. (+2 Inspiração, +1 Pena, +400 cobres)'); }
  return true;
}
async function chefe2_4() {
  const F = G.flags; G.humano3 = false;
  cena3(t => bgGeleira4(t), so7([atorEu(96, 190), atorLume3(64, 190), atCaio4(128, 190), { x: 196, y: 196, img: t => norteParadoArt4(Math.floor(t / 26), '') }])); await fadeIn(14);
  await say('* O coração da pele velha. Um salão de gelo em forma de costela de dragão. Em volta, os onze lobos da alcateia, parados no meio do uivo, de boca aberta, cobertos de gelo fino.', 'n');
  await say('* No trono de gelo, um cavaleiro de armadura branca, de lança na mão, com o rosto de quem nunca respirou. A neve em volta dele não cai: fica parada no ar.', 'n');
  await say('Um recipiente que não respira. — O Primeiro Fôlego mandou lembranças. Ele disse que você ia vir. Ele disse que você ia ser útil.', 'n');
  await say('[O NORTE PARADO. Um dos Quatro Ventos Parados. — A cada três rodadas ele solta o INVERNO PARADO: quem não estiver COLADO numa FONTE QUENTE fica parado uma rodada. As fontes estão no nosso lado do campo. Eu aviso uma rodada antes.]', 'sis');
  await say('Eu fico na fonte. Eu sou um lobo, não um picolé.', 'caio');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['norteParado4', 'batedor4', 'loboP4'], seed: 4240, bioma: 'pedreira', gelo4: true, fontes4: true, ally4: ['caio'], obrigatoria: true, tensao: 30, hora: 600, bgPerda: t => bgGeleira4(t) });
  cena3(t => bgGeleira4(t), so7([atorEu(96, 190), atorLume3(64, 190), atCaio4(128, 190), atKaarvo4(190, 194)])); await fadeIn(14);
  await say('* A armadura branca racha e cai em pedaços de gelo, vazia por dentro. Não tinha ninguém lá. Só o frio, de pé.', 'n');
  await say('* E em volta, os onze lobos. Parados. Vivos. Sem ar.', 'n');
  await say('[São Prendidos. — Você sabe o que fazer. Um por um.]', 'sis');
  await say('* O baú vai de lobo em lobo. Encosta a tampa. Sopra. Onze vezes. Na onze, a tampa está cansada de um jeito que madeira não devia ficar.', 'n');
  F.salvos4 = (F.salvos4 || 0) + 11;
  await say('* E onze uivos, um depois do outro, enchem a pele velha. Kaarvo chega correndo pela costela de gelo e para, e não consegue falar.', 'n');
  await say('...Obrigado não é palavra de lobo. — Eu vou ter que aprender uma.', 'kaarvo');
  await say('* O Caio cheira o ar e rosna baixo, olhando para cima, para a rachadura no teto da pele.', 'n');
  await say('Mano. Faro. — Eu sei achar coisa escondida agora. Eu vou te ensinar. Chama FARO DO LOBO. Tu cheira, eu traduzo.', 'caio');
  F.faro4 = true;
  await say('[PODER NOVO: FARO DO LOBO. Com o Caio por perto, paredes de gelo finas, rastros na neve e esconderijos aparecem. Volte aos lugares antigos: tem coisa guardada que ninguém achou.]', 'sis');
  // o gancho: a Gaiola no pico
  cena3(t => bgPico4(t), so7([atorEu(110, 196), atCaio4(140, 196), atorLume3(80, 196)])); await fadeIn(20);
  await say('* Do alto da pele velha, pela rachadura, dá para ver o Norte inteiro. E o pico mais alto. E no pico, pendurada no nada, uma GAIOLA. Fechada. Do tamanho de uma casa.', 'n');
  await say('* Em volta dela, o vento não sopra. Os pássaros desviam. As nuvens desviam.', 'n');
  await say('[...Um dos Sete. — A Gaiola. Ela segura os ventos. E alguém, lá dentro ou lá fora, está esperando que a gente olhe para ela.]', 'sis');
  await say('Mano. Tem mais gente do trem por aí. Eu sinto. Tem cheiro de Duda no vento que vem do Fundo-de-Forja. Cheiro de ferro e de gente mandona.', 'caio');
  F.c2s4 = 4; salvar3(); await fadeOut(30);
  V.scene = 'card3'; await cartao3(['Fim do Capítulo 2', '', 'Próximo:', 'A Forja Debaixo do Mundo'], { n: 220 });
  irPara4('alcateia', 25, 4); G.humano3 = true;
}
function bgGeleira4(t) { const g = bx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a3a5a'); g.addColorStop(1, '#6a9ac0'); bx.fillStyle = g; bx.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) { const x = i * W / 8; bx.fillStyle = 'rgba(200,232,250,0.35)'; bx.beginPath(); bx.moveTo(x - 30, 0); bx.quadraticCurveTo(x, 90, x + 30, 0); bx.fill(); }
  bx.fillStyle = '#a8d0e8'; bx.fillRect(0, 170, W, H - 170); for (let i = 0; i < 11; i++) { const x = 16 + i * (W - 32) / 10, y = 150 + (i % 2) * 10; bx.fillStyle = 'rgba(200,235,250,0.8)'; bx.fillRect(x - 8, y, 16, 22); bx.fillStyle = '#7a8a9a'; bx.fillRect(x - 5, y + 4, 10, 14); }
  for (let i = 0; i < 30; i++) { bx.fillStyle = 'rgba(240,250,255,0.7)'; bx.fillRect(hash(i, 1, 6) % W, hash(i, 2, 6) % 170, 1, 1); } vinheta3(0.45); }
function bgPico4(t) { ceu3(t, 'dia'); bx.fillStyle = '#c8d4e4'; bx.beginPath(); bx.moveTo(0, 170); bx.lineTo(W * 0.3, 120); bx.lineTo(W * 0.55, 30); bx.lineTo(W * 0.75, 110); bx.lineTo(W, 150); bx.lineTo(W, H); bx.lineTo(0, H); bx.fill();
  bx.fillStyle = '#f4f8fc'; bx.beginPath(); bx.moveTo(W * 0.48, 50); bx.lineTo(W * 0.55, 30); bx.lineTo(W * 0.62, 52); bx.fill();
  const gx = W * 0.55, gy = 18 + Math.sin(t / 40) * 2; bx.strokeStyle = '#3a3a4a'; bx.lineWidth = 2; bx.beginPath(); bx.moveTo(gx, gy - 14); bx.lineTo(gx, gy - 4); bx.stroke(); bx.beginPath(); bx.ellipse(gx, gy - 2, 12, 4, 0, Math.PI, 0); bx.stroke();
  for (let i = -10; i <= 10; i += 4) { bx.beginPath(); bx.moveTo(gx + i, gy - 2 + Math.abs(i) * 0.1); bx.lineTo(gx + i, gy + 16); bx.stroke(); } bx.beginPath(); bx.moveTo(gx - 12, gy + 16); bx.lineTo(gx + 12, gy + 16); bx.stroke(); bx.lineWidth = 1;
  bx.fillStyle = '#e8eef6'; bx.fillRect(0, 190, W, H - 190); vinheta3(0.3); }
