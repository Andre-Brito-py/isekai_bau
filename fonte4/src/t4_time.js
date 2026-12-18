// ================= T4: o CAIO entra no time de vez =================
// Pedido do usuário: "pense em pelo menos um personagem para entrar no time". O Caio (Cap. 2) passa a ser membro do grupo
// depois da pele velha: Kaarvo manda o "filhote da rua andar com a rua dele". Ele fica escolhível na Formação, sobe de
// nível com o grupo, usa equipamento (o que a Rita veste, menos arma; arma própria: as Luvas de Goleiro) e tem técnicas
// próprias. O FARO DO LOBO passa a valer sempre (ele está junto).
// (Os outros amigos continuam aliados de capítulo; os cinco se reúnem com o baú na NOITE DOS SEIS, no começo do Cap. 6.)
const SPR_EXTRA3 = { caio: (t, s) => caioSpr4(t, s) };
PAPEL3.caio = { nome: () => 'Caio', ten: 14, des: 16, dom: 2, ps: 5, papel: 'Ex-goleiro, homem-lobo: derruba, fareja e anima o grupo.' };
ARMA3.caio = { nm: 'Garras', min: 1, max: 1, forma: 'unico', pow: 1.1 }; PASSOS3.caio = 5;
TEC3.caioMordP = Object.assign({}, TEC3.caioMord4, { quem: 'caio' }); TEC3.caioUivoP = Object.assign({}, TEC3.caioUivo4, { quem: 'caio' }); TEC3.caioFaroP = Object.assign({}, TEC3.caioFaro4, { quem: 'caio' });
TEC3.caioDefesaP = { quem: 'caio', nm: 'Defesa de Goleiro', ac: 2, pm: 0, rec: 3, alvo: 'ali', alc: [1, 1], lv: 108, d: 'Pula na frente de um aliado colado: por 1 rodada, o próximo golpe nele acerta o Caio (que leva metade). (Nível 108)', run: async (u, o) => { aplicarEst3(o, 'vela', 1, 100, true); aplicarEst3(u, 'contra', 1, 100, true); falaArena('Caio: "DEIXA QUE EU PEGO!" ...ele pega.'); } };
for (const e of Object.values(EQ3)) if (e.who && e.who.includes('rita') && e.slot !== 'arma' && !e.who.includes('caio')) e.who.push('caio');
Object.assign(EQ3, { luvasGoleiro4: { nm: 'Luvas de Goleiro', slot: 'arma', who: ['caio'], mod: { atk: 12, des: 3 }, fx: [], d: 'As luvas que ele usava na rua, remendadas com couro de lobo. Seguram qualquer coisa. Menos pênalti. +12 ATQ.' } });
function entraCaio4() {
  const G3 = G.grupo3; if (G3.some(m => m.id === 'caio')) return;
  const b = G3.find(m => m.id === 'bau'), R = G3.find(m => m.id === 'rita') || G3[0], lv = Math.max(100, (b && b.lv) || 100);
  const m = membroT3({ id: 'caio', lv, mhp: Math.round((R.mhp || 9000) * 0.98), mmp: 90, atk: Math.round((R.atkF || 200) * 1.02), mag: 60, def: Math.round((R.defF || 100) * 0.92), mdef: Math.round((R.defM || 70) * 0.9), spd: 18 });
  m.hp = m.mhp; m.mp = m.mmp; G3.push(m); try { darEquip3('luvasGoleiro4'); } catch (e) { }
}
{ const _r4c = reino4; reino4 = async function () {
  const F = G.flags;
  if ((F.c2s4 || 0) >= 4 && !F.caioTime4) { F.caioTime4 = true; G.humano3 = true;
    cena3(t => bgNacao10(t, F.c10Band), so7([atorEu(110, 186), atorLume3(80, 186), atCaio4(150, 186)])); await fadeIn(14);
    await say('* Um dia depois de voltar do Norte, o Caio aparece no portão da Casa do Baú com uma mochila de couro nas costas, uma carta com pegada de lobo e cara de quem ensaiou o que ia falar.', 'n');
    // v16 (pedido: "um amigo reconhece o baú em forma humana"): o Caio nunca tinha visto o baú DE GENTE
    await say('* O Caio para no meio do portão. Olha para você. Olha para a Lume. Olha para você de novo, de cima a baixo, devagar, como goleiro olha batedor.', 'n');
    await say('...Moça. Cadê ele? Cadê o baú? — E quem é esse cara de capa?', 'caio');
    await say('É ele. De dia ele fica de gente. — De noite ele volta a ser baú. Eu gosto dos dois. Não conta para ele que eu gosto mais de um.', 'lume');
    await say('* O Caio dá a volta em você. Fareja. Franze o nariz de lobo.', 'n');
    await say('Não é a tua cara. Nem um pouco. Tu era mais feio. — O cheiro é teu, mas cheiro engana. Prova.', 'caio');
    await say('* Ele tira da mochila uma bola de couro de lobo, costurada à mão, e rola no chão até o seu pé. Você não pensa. O corpo lembra antes de você: o passo curto, o pé torto, o chute.', 'n');
    await say('* A bola sobe, passa a meio metro do portão e some no telhado do vizinho.', 'n');
    await say('...PRA FORA. — Pra FORA, mano! Igualzinho! Tu ainda chuta com o bico! É TU!', 'caio');
    await say('* E então ele te abraça. Um abraço de lobo, apertado demais, que tira você do chão.', 'n');
    await say('De baú eu não conseguia te abraçar. Tu tinha dente. — Agora tu é só um cara magrelo de capa. Melhorou muito, viu.', 'caio');
    await say('Você está me esmagando.', 'me');
    await say('Tô. Vou continuar mais um pouco. Fica quieto.', 'caio');
    await say('Kaarvo me mandou. Ele disse: "o filhote da rua anda com a rua dele". — Eu acho que ele quis dizer que eu fico. Contigo. Na tua... nação. Se tu deixar.', 'caio');
    await say('Tu tá pedindo pra morar comigo?', 'me');
    await say('Eu tô pedindo pra ser do time. — A gente era o time da rua, mano. Eu era o goleiro. Tu era o cara que chutava pra fora. Falta goleiro nesse time aqui.', 'caio');
    await say('Ele pode dormir no quarto de hóspedes. O ' + nomeFil4() + ' dorme lá às vezes, mas ele divide.', 'lume');
    await say('[Registro: o primeiro amigo que fica. — Eu já fiz uma prateleira com o nome dele. Ele vai bagunçar. Eu vou arrumar. Eu estou animada com isso.]', 'sis');
    entraCaio4(); sfx('item');
    await say('[O CAIO ENTROU NO TIME. Ele aparece na Formação (no Grêmio, ou no menu): escolha quem luta. Garras, MORDIDA DE GOLEIRO, UIVO DA RUA, FARO e, no nível 108, DEFESA DE GOLEIRO. Ele usa as roupas que a Rita usa; as LUVAS DE GOLEIRO estão na bolsa: equipe na Forja do Reino.]', 'sis');
    salvar3(); await fadeOut(14); }
  return _r4c.apply(this, arguments); }; }

// v16: o DUDA e o baú DE GENTE (o Duda conheceu o baú de baú, na oficina dele; a primeira vez que vê de gente é na Capital)
{ const _r4d = reino4; reino4 = async function () {
  const F = G.flags;
  if ((F.c3s4 || 0) >= 4 && !F.dudaGente4 && fase3() !== 'noite' && fase3() !== 'madrugada' && (REINO4.grupo || 'reino4') === 'reino4') { F.dudaGente4 = 1; G.humano3 = true;
    cena3(t => bgNacao10(t, F.c10Band), so7([atorEu(110, 186), atorLume3(80, 186), atCaio4(150, 186), atDuda4(196, 188)])); await fadeIn(14);
    await say('* O Duda chega à Capital de carroça, com uma caixa de ferramentas maior que ele. Desce, olha a cidade, assobia. E aí olha para você.', 'n');
    await say('...Quem é o magrelo?', 'duda');
    await say('É ele, mano. De dia ele vira gente. Eu também levei um susto. Ele chuta pra fora do mesmo jeito.', 'caio');
    await say('* O Duda chega perto. Sobe num caixote para ficar da sua altura. Te olha como mecânico olha motor: o ombro, o joelho, o jeito de ficar de pé.', 'n');
    await say('Ombro direito mais baixo. Tu carregava a mochila de um lado só. Eu falava. Tu não ouvia. — Joelho esquerdo estala quando tu agacha. Agacha.', 'duda');
    await say('* Você agacha. O joelho estala.', 'n');
    await say('...É ele. Esse joelho eu conheço. Eu ia te levar no médico. Aí tu morreu antes. — Que falta de consideração.', 'duda');
    await say('* Ele desce do caixote, segura a sua mão com a mão de anão, que é toda calo, e aperta. Demora para soltar.', 'n');
    await say('De baú tu tinha dobradiça torta. De gente tu tem joelho torto. Tu é um projeto, mano. Eu vou passar a vida te consertando.', 'duda');
    await say('Eu deixo. — Ele não deixa ninguém consertar nada. Ele deixa você.', 'lume');
    await fadeOut(14); }
  return _r4d.apply(this, arguments); }; }
