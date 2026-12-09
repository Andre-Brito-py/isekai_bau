// ================= T3: A PRESENÇA DA LANTERNA NA AUDIÊNCIA (v14) =================
// Pedido do usuário: a Rainha de Auren é um dos PILARES (boato da T2); "ela tem que ser bem impressionante, já que é um dos
// grandes poderes do mundo". Na Audiência (Cap. 3) ela não sai de trás da cortina (como já era), mas agora a PRESSÃO dela
// se mostra: a luz chega mais perto, as tochas se dobram para ela, a chama da Lume encolhe, o baú ajoelha sem querer, o
// Catálogo não consegue ler. Depois some de uma vez. (Nada além disso é revelado aqui.)
{ const _say = say; let dentro = false; say = async function (text) {
  const r = await _say.apply(this, arguments);
  if (!dentro && !G.flags.presenca14 && String(text).indexOf('A luz atrás da cortina não. Nem uma vez.') >= 0) {
    dentro = true; G.flags.presenca14 = true;
    try {
      await _say('* Então a luz ACENDE. Não mais forte: mais PERTO. Como se o salão inteiro tivesse dado um passo para dentro dela.');
      sfx('rune'); shake(6);
      await _say('* As tochas das paredes se dobram na direção da cortina, como capim no vento. A chama na cabeça da Lume encolhe até virar um pavio.');
      await _say('* Os seus joelhos dobram. Você não mandou. A tampa treme sozinha, como dente batendo de frio.');
      shake(10); sfx('crit');
      await _say('[Eu tento ler. — Não dá. É como abrir o Catálogo de frente para o sol: tudo vira branco.]', 'sis');
      await _say('[Isso não é gente forte. Isso é um PILAR. Um dos poucos poderes que seguram o mundo de pé. — E isso foi ela olhando. Só olhando.]', 'sis');
      await _say('...Ela nem saiu de trás do pano.', 'lume');
      await _say('* E então, tão de repente quanto veio, a pressão some. As tochas voltam a tremular. Os seus joelhos voltam a ser seus. A luz atrás da cortina continua igual. Nem uma vez.');
    } finally { dentro = false; }
  }
  return r; }; }
