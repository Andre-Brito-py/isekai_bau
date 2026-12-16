// ================= T3 v39: O VALE FALA DA TAMPINHA; A LUME E A TAMPINHA EM CASA =================
// Pedido do usuário: "adicione falas sobre ela no mapa, e interações dela com a Lume em casa".
// - VALE: cada morador tem uma fala sobre ela (uma vez cada, na próxima conversa depois que ela nasceu; depois volta ao
//   normal). Lume, Rita, Otávio, Tiago, o mordomo e o Sabre também (falas próprias, uma vez cada, antes da conversa comum).
// - CASA: a Tampinha segue a rotina da LUME (fica do lado dela: lendo, na lareira, no fogão, na janela) e dorme na
//   cama-tampa; balõezinhos das duas quando estão perto; falar com a Lume alterna com conversas sobre a Tampinha;
//   duas cenas: "o travesseiro" (primeira vez em casa com as duas) e "a cantiga das três notas" (de noite, mais tarde).
const nT39 = () => nmTampa29();
// ---------- os moradores ----------
const FALA39 = {
  zacarias: () => 'Fiz uma rampinha de três degraus na porta da sua casa. Não pergunta pra quem. — Tá bom: pra ' + nT39() + '. Ela pula alto, mas cai de tampa.',
  fia: () => 'Benzi a ' + nT39() + '. Ela abriu a tampa e engoliu o raminho de arruda. Depois devolveu. Mais verde. — Nunca vi isso em sessenta anos de benzer.',
  quirino: () => 'Meu avô dizia que mímico novo nasce de coisa guardada com amor. Porta-joias de moça, caixa de carta de mãe. — Então ela nasceu de coisa boa, menino.',
  juvenal: () => 'Pintei uma plaquinha pra ' + nT39() + ': "CUIDADO: MORDE (DE LEVE)". Ela mordeu a placa. De leve.',
  osvaldo: () => 'A ' + nT39() + ' pula atrás do dragão de manhã e volta de tarde. Eu acerto o relógio por ela. Errou dois minutos ontem. Acho que foi o relógio.',
  lurdinha: () => 'Eu e a ' + nT39() + ' brincamos de esconde-esconde. Ela sempre ganha. Ela se esconde do lado das caixas da feira e vira caixa. — Não é justo e eu amo ela.',
  zelia: () => 'Ela entrou no meu cesto de roupa e saiu com uma meia. Era a única meia boa do Zacarias. Ele não sabe. Ela não devolve. Ficou assim.',
  afonso: () => 'Ela come? Não come. Mas fica do lado do fogão de boca aberta quando eu faço pastel. — Eu ponho um pastel dentro. Ele some. Não pergunto para onde.',
  cotinha: () => 'Fiz um paninho de crochê pra forrar a tampa dela. Ela usa de chapéu. Eu desisti de explicar e fiz outro, de chapéu mesmo.',
  dita: () => 'Ela pulou no meu colo na missa e ficou quietinha até o fim. Mais quieta que o Tonico. — Não conta pro Tonico.',
  josue: () => 'Dei uma pedrinha de rio pra ela. Ela guardou junto com as outras coisas dela. Agora toda vez que me vê ela abre a tampa pra mostrar que ainda tá lá.',
  marieta: () => 'Ela é igual ao seu baú, só que menor e com mais pressa. — Dá vontade de ter um. Eu tenho uma caixa de costura em casa. Tô olhando pra ela diferente.',
  tonico: () => 'Ela é minha irmã agora. Eu decidi. Ela não disse que não. — Ela não fala. Mas abriu a tampa, e isso é sim.',
  severino: () => 'Um baú pequeno pulando atrás de um dragão grande. Se meu avô visse isso, largava a enxada e ia ser bardo.'
};
{ const _fm39 = falaMorador5; falaMorador5 = function (k) {
  const F = G.flags; if (F.tampa29 && FALA39[k]) { const v = (F.f39v = F.f39v || {}); if (!v[k]) { v[k] = 1; return FALA39[k](); } }
  return _fm39.apply(this, arguments); }; }
// os de casa
const FALA39P = {
  lume: () => [['Você viu? Ela dorme dentro do MEU porta-joias. Com os meus brincos. — Eu não vou tirar ela de lá. Eu compro outro porta-joias. Eu compro outros brincos.', 'lume']],
  rita: () => [['A ' + nT39() + ' tentou morder a minha lança. Ficou com um dente torto. Agora ela me segue para eu arrumar. — Ferreira também conserta dente de baú, pelo jeito.', 'rita']],
  otavio: () => [['Mímico de segunda geração! Nascido de objeto de afeto, não de magia de masmorra! Isso não está em NENHUM livro! — Eu vou escrever o livro. Capítulo um: ela comeu a minha régua.', 'otavio']],
  tiago: () => [['Ela tem o mesmo jeito de olhar que você tinha no Vão, sabia? Pequeno, desconfiado, de tampa fechada. — Depois abre. Igual.', 'tiago']],
  amp: () => [['A senhorita ' + nT39() + ' pediu para segurar o meu relógio. Eu deixei. Ela devolveu um segundo mais tarde. — Um segundo que ela guardou. Eu não sabia que dava para fazer isso. Estou impressionado e um pouco ofendido.', 'amp']],
  sabre: () => [['Pequena demais para guardar portão. — Eu ensinei ela a rosnar. Ela faz "tec". Serve.', 'sabre']]
};
{ const _vf39 = vmFalar; vmFalar = async function (n) {
  const F = G.flags;
  if (n && F.tampa29 && FALA39P[n.k]) { const v = (F.f39p = F.f39p || {}); if (!v[n.k]) { v[n.k] = 1; n.dir = [Math.sign(VM.px - n.x) || 0, 0]; for (const [s, w] of FALA39P[n.k]()) await say(s, w); return; } }
  return _vf39.apply(this, arguments); }; }

// ---------- em casa: a Tampinha segue a rotina da Lume ----------
// troca a rotina da v38 (montada em npcs12): quando a Lume está em casa, ela fica do lado da Lume em cada parada
{ const _np39 = npcs12; npcs12 = function (d) {
  const L = _np39.apply(this, arguments);
  try { if (typeof CIDADES12 !== 'undefined' && d === CIDADES12.casaBau) { const t = L.find(n => n.p === 'tampa38'), lu = L.find(n => n.p === 'lume');
    if (t && lu) { t.rot = [[6, 6, 'olhar', 500, 'left'], [15, 12, 'olhar', 400, 'up'], [6, 12, 'olhar', 300, 'up'], [17, 4, 'olhar', 300, 'up'], [22, 15, 'dormir', 420, 'down']]; t.ri = 0; t.dupla39 = lu; lu.dupla39 = t; } } } catch (e) { }
  return L; }; }
const BAL39 = {
  lume: () => ['Vem cá, ' + nT39() + '.', 'Isso é meu brinco!', 'Devagar na escada!', 'Quem é a pequena?', 'Já pra cama-tampa.', 'Shhh, eu tô lendo.'],
  tampa38: () => ['tec!', 'tec tec!', '...!', 'Lu... me!', '*abre a tampa*', '*mostra a pedrinha*']
};
// balõezinhos: quando as duas estão perto, de vez em quando uma fala e a outra responde
{ const _na39 = typeof npcAnda12 === 'function' ? npcAnda12 : null; if (_na39) npcAnda12 = function (n) {
  const r = _na39.apply(this, arguments);
  try { const o = n.dupla39; if (o && n.p === 'lume' && !n.some && !o.some && Math.abs(n.px - o.px) + Math.abs(n.py - o.py) < 48 && (!n.bal || n.bal.t <= 0) && (!o.bal || o.bal.t <= 0) && Math.random() < 0.004) {
    const a = BAL39.lume(), b = BAL39.tampa38(), i = Math.floor(Math.random() * a.length); bal13(n, a[i], 80); setTimeout(() => { try { bal13(o, b[(i + Math.floor(Math.random() * 3)) % b.length], 120); } catch (e) { } }, 1500); } } catch (e) { }
  return r; }; }
// falar com a Lume em casa: de vez em quando a conversa é sobre ela
const LUME_TAMPA39 = () => [
  [['Ela me espera na escada quando eu chego. Todo dia. Abre a tampa, fecha a tampa. — É o jeito dela de dizer "oi". Eu respondo do mesmo jeito: abro a mão, fecho a mão.', 'lume']],
  [['Eu ensinei ela a não morder a cortina. Ela aprendeu a morder só o cantinho. — É um meio-termo. Eu aceito meio-termo de quem tem três dias de vida.', 'lume']],
  [['Sabe o que ela guarda lá dentro? Uma pedrinha, um botão, uma pena e um fio de cabelo meu. — Eu vi. Fingi que não vi. Não conta para ela que eu vi.', 'lume'], ['* A chama da Lume fica rosada um instante.']],
  [['Às vezes ela dorme do seu lado, às vezes do meu. Ela escolhe pelo frio. — Eu sou mais quente. Ela vem para mim no inverno. No verão, você ganha. Não fica com ciúme.', 'lume']],
  [['Ela é a primeira coisa que nasceu nessa casa. — ...Nossa casa tem uma criança de madeira e uma de fogo dormindo no telhado. Eu nunca achei que eu ia dizer isso de um jeito feliz.', 'lume']]
];
{ const _ca39 = casaAcao19; casaAcao19 = async function (k, comLume) {
  const F = G.flags;
  if (k === 'lume' && comLume && F.tampa29) { F.lt39 = (F.lt39 || 0) + 1; if (F.lt39 % 2 === 1) { const L = LUME_TAMPA39(), lst = L[((F.lt39 - 1) / 2) % L.length]; for (const [s, w] of lst) await say(s, w); return; } }
  return _ca39.apply(this, arguments); }; }

// ---------- duas cenas em casa ----------
async function travesseiro39() {
  cena3(t => bgCasaBau6(t), so7([atorEu(96, 178), atorLume3(146, 176), atTampa29(168, 184)])); await fadeIn(14);
  await say('* A Lume está sentada no chão, de pernas cruzadas, costurando. Uma coisa pequena, quadrada, de retalho vermelho com uma estrela amarela torta no meio.');
  await say('É um travesseiro. Para ela. — O porta-joias é duro por dentro. Ela dorme toda torta. Eu vi.', 'lume');
  await say('* ' + nT39() + ' assiste a costura inteira de tampa aberta, sem piscar, como se fosse a coisa mais importante que já aconteceu no mundo.');
  await say('* Quando a Lume termina, a ' + nT39() + ' engole o travesseiro inteiro. Fecha a tampa. Fica parada. Abre de novo.');
  await say('* O travesseiro está lá dentro. Arrumado. Com a estrela para cima.');
  await say('...Ela arrumou. Ela ARRUMOU o travesseiro. — Ela é sua filha, mesmo. Você também arruma tudo lá dentro.', 'lume');
  await say('[Eu arrumo tudo aqui dentro. — Ela aprendeu olhando. Ninguém ensinou. Eu não sei o que fazer com o que estou sentindo, então vou registrar: "travesseiro: aceito".]', 'sis');
  await fadeOut(12);
}
async function cantiga39() {
  cena3(t => { bgCasaBau6(t); bx.fillStyle = 'rgba(10,10,40,0.35)'; bx.fillRect(0, 0, W, H); luz3(150, 170, 50, '#ffb060', 0.5); }, so7([atorEu(96, 178), atorLume3(146, 176), atTampa29(170, 184, 'dorme')])); await fadeIn(16);
  await say('* Noite. A casa já dormiu, menos três: o baú, a Lume e a ' + nT39() + ', que não quer.');
  await say('* Ela pula da cama-tampa para o pé da escada, do pé da escada para o tapete, do tapete para o colo da Lume. Tec. Tec. Tec.');
  await say('Não quer dormir? — Tá. Eu sei uma coisa.', 'lume');
  await say('* A Lume canta baixinho. Três notas. Uma pausa. Três notas. A cantiga que o vale inteiro conhece e ninguém lembra de onde veio.');
  await say('* Na segunda volta, a tampa da ' + nT39() + ' para de bater. Na terceira, ela fecha devagar. Do lado de dentro, a pedrinha do tesouro dela acende um pouco, como lampião baixo.');
  await say('Dormiu. — Pega ela. Não, pega você. Não, eu pego. ...Ela tá quente. Ela tá muito quente. É normal mímico ser quente assim?', 'lume');
  await say('[Normal não é. — Mas eu também fico quente quando você canta. Talvez seja de família.]', 'sis');
  await fadeOut(14);
}
{ const _ec39 = entrarCasaBau6_; entrarCasaBau6_ = async function () {
  const F = G.flags;
  try { const comLume = typeof lumeEmCasa6 === 'function' && lumeEmCasa6();
    if (F.tampa29 && comLume) {
      F.casaT39 = (F.casaT39 || 0) + 1;
      if (!F.trav39) { F.trav39 = true; await travesseiro39(); salvar3(); }
      else if (!F.cant39 && F.casaT39 >= 3 && (fase3() === 'noite' || fase3() === 'madrugada')) { F.cant39 = true; await cantiga39(); salvar3(); }
    } } catch (e) { console.error(e); }
  return _ec39.apply(this, arguments); }; }
