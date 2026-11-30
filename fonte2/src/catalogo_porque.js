// ================= QUEM ESCREVE ISSO? (v125) =================
// Pergunta do usuário: "tem alguma explicação no jogo do porquê o Catálogo segue com o baú? afinal, ele foi o último chefe
// na masmorra, e no final diz 'se o Catálogo foi derrotado, quem escreveu isso?'". Cena OPCIONAL na base (a cama do baú,
// no Dormitório): o Catálogo explica o que dá para explicar na T2 — quando foi fechado, sobrou o registro do baú, o único
// que não fechava; o que restou dele ficou onde ainda havia página em branco: dentro do baú, e virou o "sistema" dele.
// O PORQUÊ fundo (ficha aberta, recipiente, quem fez dele um baú) continua SEGREDO da T3: aqui só a pista. A última fala
// aponta, sem dizer, que alguém lê junto (a moça). Plano do usuário: a moça de âmbar vai se FUNDIR com o Catálogo e
// assumir esse poder (ver bíblia).
const catPorqueOk = () => !!(G.flags && G.flags.c3Base);
async function cenaCatalogoPorque() {
  G.flags.catPorque = true;
  await say('Catálogo. Uma coisa que eu nunca perguntei.', 'me');
  await say('[Pergunte. Eu registro tudo mesmo.]', 'cat');
  await say('Lá embaixo, você foi o último chefe. A gente te venceu. Por que você ainda está aqui? Na minha cabeça. No meu... sistema?', 'me');
  await say('[...]', 'cat');
  await say('[Quando vocês me fecharam, o Catálogo da masmorra acabou. Cada ficha, cada linha, cada monstro com nome: fechado, arquivado, quieto.]', 'cat');
  await say('[Menos um registro. O seu. Esse eu nunca consegui fechar. Nem antes, nem depois.]', 'cat');
  await say('[O que sobrou de mim precisava de um lugar para continuar escrevendo. Só havia uma página em branco no mundo inteiro. Eu fiquei onde ela estava.]', 'cat');
  await say('Dentro dele.', 'lume');
  await say('[Afirmativo. Eu escrevo o que você vira. Eu leio o que vocês enfrentam. Eu conto quanto custa. É o que eu sei fazer. Agora eu faço isso para você, e não sobre você.]', 'cat');
  await say('Então você virou um poder dele. Tipo um... dom.', 'rita');
  await say('[Eu prefiro "funcionalidade".]', 'cat');
  await say('E no fim, lá embaixo, depois que você fechou, apareceu uma linha nova. "Um baú subiu para a superfície." Quem escreveu?', 'me');
  await say('[...Eu. Eu acho.]', 'cat');
  await say('[Às vezes eu vou escrever uma linha e ela já está escrita. Com a minha letra. Um pouco antes de mim.]', 'cat');
  if (G.flags.c8Fio || G.flags.c9Init) await say('{o}...{/}', 'eco8');
  await say('[Registro: "Por que o Catálogo continua com o baú?" Resposta PARCIAL arquivada. O resto eu ainda não sei ler.]', 'cat');
  save2();
}
{ const _cdC = camaDorm; camaDorm = async function (k) {
  if (k === 'bau' && catPorqueOk() && !G.flags.catPorque) {
    const c = await choose('* A sua cama de tampa. Deitado aqui, o colchete do Catálogo pisca no canto da sua visão, como sempre.', ['Descansar', 'Perguntar ao Catálogo por que ele continua aqui', 'Agora não'], 'n', 2);
    if (c === 1) return cenaCatalogoPorque();
    if (c !== 0) return;
  }
  return _cdC.apply(this, arguments);
}; }
DIARIO.push({ tipo: 'side', cap: 'A base', quem: 'o Catálogo', tit: 'Quem escreve isso?', vis: catPorqueOk, feita: () => !!G.flags.catPorque, recompensa: 'uma resposta (parcial)',
  desc: 'O Catálogo foi o último chefe da masmorra e foi vencido. Então por que ele continua falando na sua cabeça? Pergunte a ele com calma, deitado na sua cama de tampa, no Dormitório da base.',
  passos: [['Perguntar ao Catálogo (cama do baú, Dormitório)', () => !!G.flags.catPorque]] });
